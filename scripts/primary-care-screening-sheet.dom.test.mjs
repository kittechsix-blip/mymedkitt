// Primary Care Screening as an intake sheet and worklist: framed sections, intro after the panel, count strip with slots. Real Chromium against docs/.
// Run: node --test scripts/primary-care-screening-sheet.dom.test.mjs
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { noLiveDb } from './lib/no-live-db.mjs';

const DOCS = fileURLToPath(new URL('../docs/', import.meta.url));

const req = createRequire(import.meta.url);
let chromium;
for (const from of [null, process.env.PLAYWRIGHT_PATH, '/Users/kittechsix/Developer/myMedKitt/package.json']) {
  try { ({ chromium } = from ? createRequire(from.endsWith('.json') ? from : from + '/package.json')('playwright') : req('playwright')); break; } catch { /* next */ }
}
assert.ok(chromium, 'playwright not found');

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
let server, base, browser;
before(async () => {
  server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url, 'http://x').pathname);
    if (p === '/sw.js') { rs.writeHead(404); return rs.end(); }
    const f = normalize(join(DOCS, p.endsWith('/') ? p + 'index.html' : p));
    if (!f.startsWith(DOCS)) { rs.writeHead(403); return rs.end(); }
    try { const b = await readFile(f); rs.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream' }); rs.end(b); }
    catch { rs.writeHead(404); rs.end(); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ headless: true });
});
after(async () => { await browser?.close(); server?.close(); });

async function open() {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('body', { state: 'attached' });
  return { page, ctx, errs };
}

test('intake sheet frames, intro placement, count strip, where pills, folded cards', async () => {
  const { page, ctx, errs } = await open();
  await page.evaluate(() => { location.hash = '#/calculator/primary-care-screening'; });
  await page.waitForSelector('.pcs-panel');

  const first = await page.evaluate(() => {
    const panel = document.querySelector('.pcs-panel');
    const frames = [...panel.querySelectorAll(':scope > .pcs-fs')];
    const intro = document.querySelector('.pcs-intro');
    const root = document.querySelector('.pcs');
    return {
      frames: frames.length,
      labsInFrames: [...panel.querySelectorAll('.pcs-lab')].every((l) => l.parentElement.classList.contains('pcs-fs')),
      firstLab: frames[0]?.firstElementChild?.textContent,
      clear: !!panel.querySelector(':scope > .pcs-src'),
      introAfterPanel: !!intro && intro.previousElementSibling === panel && intro.parentElement === root,
      introText: intro?.textContent || '',
      introCount: document.querySelectorAll('.calculator-description').length,
      scroll: [document.documentElement.scrollWidth, document.documentElement.clientWidth],
      lab: getComputedStyle(panel.querySelector('.pcs-lab')).textTransform,
    };
  });
  assert.ok(first.frames >= 3, 'frames: ' + first.frames);
  assert.ok(first.labsInFrames);
  assert.equal(first.firstLab, 'Age and sex');
  assert.ok(first.clear, 'Clear all stays outside the frames');
  assert.ok(first.introAfterPanel, 'intro sits directly after the panel');
  assert.match(first.introText, /^Adult-only prevention eligibility for discharge planning\./);
  assert.match(first.introText, /Use Vaccine for the complete lifespan immunization review\.$/);
  assert.equal(first.introCount, 1);
  assert.equal(first.lab, 'none');
  assert.ok(first.scroll[0] <= first.scroll[1], 'horizontal scroll');

  await page.fill('.pcs-age input', '52');
  await page.getByRole('button', { name: 'Male', exact: true }).tap();
  await page.getByRole('button', { name: 'Smokes now', exact: true }).tap();
  await page.getByRole('button', { name: 'Diabetes' }).first().tap();
  await page.waitForSelector('.pcs-prog-top .pcs-read');

  const strip = await page.evaluate(() => {
    const read = document.querySelector('.pcs-prog-top .pcs-read');
    const bar = document.querySelector('.pcs-bar');
    const sum = document.querySelector('.pcs-sum');
    return {
      text: read.textContent, slots: bar.querySelectorAll('.pcs-slot').length, on: bar.querySelectorAll('.pcs-slot.pcs-on').length,
      slotsClass: bar.classList.contains('pcs-slots'), fill: !!bar.querySelector('i'),
      hintAfterSum: sum.nextElementSibling?.classList.contains('pcs-hint') && /^Tick the box when/.test(sum.nextElementSibling.textContent),
      hintInProg: !!document.querySelector('.pcs-prog .pcs-hint'),
      panelFrames: document.querySelector('.pcs-panel').querySelectorAll(':scope > .pcs-fs').length,
      introStill: document.querySelector('.pcs-panel').nextElementSibling?.classList.contains('pcs-intro'),
    };
  });
  const m = /^0 of (\d+) done$/.exec(strip.text);
  assert.ok(m, 'read: ' + strip.text);
  const M = Number(m[1]);
  assert.ok(M > 0 && M <= 36);
  assert.equal(strip.slots, M);
  assert.equal(strip.on, 0);
  assert.ok(strip.slotsClass && !strip.fill);
  assert.ok(strip.hintAfterSum && !strip.hintInProg);
  assert.ok(strip.introStill, 'intro survives panel re-render');

  await page.locator('.pcs-check').first().tap();
  await page.waitForFunction((n) => document.querySelector('.pcs-prog-top .pcs-read')?.textContent === `1 of ${n} done`, M);
  assert.equal(await page.locator('.pcs-bar .pcs-slot.pcs-on').count(), 1);

  const pills = await page.evaluate(() => [...document.querySelectorAll('.pcs-card .pcs-pill.pcs-where')].map((p) => ({ t: p.textContent, c: [...p.classList].filter((c) => /^pcs-where-/.test(c)) })));
  assert.ok(pills.length > 0, 'where pills present');
  const MAP = { 'Consider in ED': 'pcs-where-today', 'ED if appropriate': 'pcs-where-either', 'Outpatient follow-up': 'pcs-where-refer' };
  for (const p of pills) assert.deepEqual(p.c, [MAP[p.t]], JSON.stringify(p));

  const more = await page.evaluate(() => {
    const d = document.querySelector('.pcs-more');
    if (!d) return null;
    d.open = true;
    return [...d.querySelectorAll('.pcs-card > summary')].map((s) => getComputedStyle(s).display);
  });
  if (more) { assert.ok(more.length > 0); for (const d of more) assert.equal(d, 'block'); }

  const sw = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  assert.ok(sw[0] <= sw[1], 'horizontal scroll after entry');
  assert.deepEqual(errs, []);
  await ctx.close();
});
