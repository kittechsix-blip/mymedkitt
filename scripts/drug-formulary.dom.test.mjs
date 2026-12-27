// Pharmacy as a framed formulary (#/drugs) on real Chromium against docs/ served locally.
// Run: node --test scripts/drug-formulary.dom.test.mjs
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

async function open(hash, viewport = { width: 390, height: 780 }) {
  const ctx = await browser.newContext({ viewport, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html' + hash);
  await page.waitForSelector('.tree-list .tree-card', { state: 'attached' });
  return { page, ctx, errs };
}

test('Pharmacy: plate, dividers, search, modal, pinned field', async () => {
  const { page, ctx, errs } = await open('#/drugs');
  const r = await page.evaluate(() => {
    const plate = document.querySelector('.drug-plate');
    const letters = [...document.querySelectorAll('.drug-formulary > .drug-letter')];
    return {
      plate: !!plate, back: !!plate?.querySelector('button.btn-text'), title: plate?.querySelector('.category-view-name')?.textContent,
      hdr: getComputedStyle(document.querySelector('.app-header')).display,
      emoji: document.body.textContent.includes('\u{1F48A}'),
      letters: letters.map((l) => l.textContent), hidden: letters.every((l) => l.getAttribute('aria-hidden') === 'true'),
      firstIsLetter: document.querySelector('.drug-formulary').firstElementChild.classList.contains('drug-letter'),
    };
  });
  assert.ok(r.plate && r.back); assert.equal(r.title, 'Drug Reference');
  assert.equal(r.hdr, 'none'); assert.equal(r.emoji, false); assert.ok(r.hidden); assert.ok(r.firstIsLetter);
  assert.ok(r.letters.length > 5);
  if (r.letters.includes('#')) assert.equal(r.letters[0], '#');
  assert.ok(r.letters.includes('A'));
  const rest = r.letters.filter((l) => l !== '#'); assert.deepEqual(rest, [...rest].sort());
  assert.equal(r.letters.length, new Set(r.letters).size, 'one divider per letter');

  // pinned field after scrolling the list
  const top = await page.evaluate(async () => {
    const sc = document.querySelector('.main-content'); sc.scrollTop = 1200; await new Promise((x) => setTimeout(x, 100));
    return { scrolled: sc.scrollTop, top: document.querySelector('.drug-plate-field').getBoundingClientRect().top };
  });
  assert.ok(top.scrolled > 300, 'list scrolled'); assert.ok(Math.abs(top.top) <= 1.5, 'field pinned at top: ' + top.top);

  const noHscroll = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth && (() => { const m = document.querySelector('.main-content'); return m.scrollWidth <= m.clientWidth; })());
  assert.ok(noHscroll, 'no horizontal scroll');

  const input = page.locator('.drug-plate-field input');
  await input.fill('amiodarone');
  assert.equal(await page.locator('.drug-letter').count(), 0);
  assert.ok(await page.locator('.drug-formulary .tree-card', { hasText: /amiodarone/i }).count() >= 1);
  await input.fill('');
  assert.ok(await page.locator('.drug-letter').count() > 5);
  await input.fill('amiodarone');
  await page.locator('.drug-formulary .tree-card', { hasText: /amiodarone/i }).first().click();
  await page.waitForSelector('.modal-overlay, [role="dialog"], .drug-modal', { state: 'attached', timeout: 5000 });
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('Med-Calc is unchanged: no drug plate, app header not hidden by it', async () => {
  const { page, ctx, errs } = await open('#/calculators');
  const r = await page.evaluate(() => ({ plate: !!document.querySelector('.drug-plate'), hdr: getComputedStyle(document.querySelector('.app-header')).display, calc: !!document.querySelector('.calc-drawer-plate') }));
  assert.equal(r.plate, false); assert.ok(r.calc); assert.equal(r.hdr, 'none', 'calc drawer already hides the band');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('Typing after scrolling keeps the first result under the pinned field', async () => {
  const { page, ctx, errs } = await open('#/drugs');
  await page.evaluate(async () => { document.querySelector('.main-content').scrollTop = 1200; await new Promise((x) => setTimeout(x, 100)); });
  await page.locator('.drug-plate-field input').fill('ket');
  await page.waitForTimeout(100);
  const r = await page.evaluate(() => {
    const card = document.querySelector('.drug-formulary .tree-card').getBoundingClientRect();
    return { cardTop: card.top, cardBottom: card.bottom, fieldBottom: document.querySelector('.drug-plate-field').getBoundingClientRect().bottom, vh: innerHeight };
  });
  assert.ok(r.cardTop >= r.fieldBottom - 1, `first card hidden above field: ${JSON.stringify(r)}`);
  assert.ok(r.cardBottom <= r.vh, 'first card inside viewport');
  assert.deepEqual(errs, []);
  await ctx.close();
});
