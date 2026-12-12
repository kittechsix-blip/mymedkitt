// Criteria first, result docked: questions lead, one bar mirrors the result. Real Chromium against docs/.
// Run: node --test scripts/score-dock.dom.test.mjs
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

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

async function open(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true, serviceWorkers: 'block', ...opts });
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('body', { state: 'attached' });
  return { page, ctx, errs };
}
async function gotoCalc(page, id) {
  await page.evaluate((h) => { location.hash = h; }, `#/calculator/${id}`);
  await page.waitForSelector('.calculator-header--plate');
}
const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();

test('eligible set size', async () => {
  const { criteriaFirstIds } = await import('../docs/components/calculator.js');
  assert.equal(criteriaFirstIds().length, 350); // brief said 340; every one of the 346 was checked in Chromium to get a dock under the prototype's own DOM rule; +2 for ht-new-orleans and ht-gcs (head-trauma, 2026-12-09); +1 for pit-apoplexy-check (all toggles, checked in Chromium to get a dock, 2026-12-12; pen-la-max has a number field so it correctly gets no dock)
});

test('curb-65 on a phone: questions first, dock waits, taps drive it, click scrolls to the result', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'curb-65');
  await page.waitForSelector('.calculator-score-dock');
  const tops = await page.evaluate(() => ({
    f: document.querySelector('.calculator-field').getBoundingClientRect().top,
    s: document.querySelector('.calculator-score-display').getBoundingClientRect().top,
    d: document.querySelector('.calculator-description').getBoundingClientRect().top,
  }));
  assert.ok(tops.f < tops.s && tops.f < tops.d, JSON.stringify(tops));
  const dock = page.locator('.calculator-score-dock');
  assert.ok(await dock.isVisible());
  const t0 = norm(await dock.innerText());
  assert.match(t0, /Nothing answered yet/);
  assert.ok(!/Low Risk/i.test(t0), t0);
  assert.equal(await dock.getAttribute('aria-label'), 'Full result: nothing answered yet');

  for (const re of [/confusion/i, /urea/i, /respiratory rate/i]) {
    await page.locator('.calculator-field', { hasText: re }).first().locator('.calculator-toggle-slider').tap();
  }
  await page.waitForFunction(() => document.querySelector('.calculator-score-dock')?.hasAttribute('data-touched'));
  const m = await page.evaluate(() => {
    const d = document.querySelector('.calculator-score-dock'); const disp = document.querySelector('.calculator-score-display');
    const t = (e) => (e ? e.textContent.replace(/\s+/g, ' ').trim() : '');
    return { num: t(d.querySelector('.calculator-score-dock__num')), tone: d.dataset.tone, cls: t(d.querySelector('.calculator-score-dock__lab')), risk: t(d.querySelector('.calculator-score-dock__risk')),
      dcls: t(disp.querySelector('.calculator-risk-class')) || t(disp.querySelector('.calculator-result-label')), drisk: t(disp.querySelector('.calculator-risk-level')) };
  });
  assert.equal(m.num, '3');
  assert.equal(m.tone, 'red');
  assert.equal(m.cls, m.dcls);
  assert.equal(m.risk, m.drisk);

  await dock.click();
  await page.waitForFunction(() => { const r = document.querySelector('.calculator-score-display').getBoundingClientRect(); return r.top >= 0 && r.top < innerHeight; });
  const sw = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth, document.querySelector('main').scrollWidth, document.querySelector('main').clientWidth]);
  assert.ok(sw[0] <= sw[1] && sw[2] <= sw[3], 'horizontal scroll: ' + sw.join('/'));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('number-field calculator (anion gap) has no dock and no criteria-first class', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'anion-gap');
  const r = await page.evaluate(() => ({ dock: !!document.querySelector('.calculator-score-dock'), cls: document.querySelector('main').classList.contains('calculator-container--criteria-first') }));
  assert.deepEqual(r, { dock: false, cls: false });
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('leaving a docked calculator for home leaves no dock and no reordering', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'curb-65');
  await page.waitForSelector('.calculator-score-dock');
  await page.evaluate(() => { location.hash = '#/'; });
  await page.waitForFunction(() => !document.querySelector('.calculator-header--plate'));
  const r = await page.evaluate(() => {
    const main = document.querySelector('main');
    return { dock: !!document.querySelector('.calculator-score-dock'), display: getComputedStyle(main).display, scoped: main.matches('.calculator-container--criteria-first:has(> .calculator-score-dock)') };
  });
  assert.equal(r.dock, false);
  assert.notEqual(r.display, 'flex');
  assert.equal(r.scoped, false);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('desktop 1280x800 non-touch: curb-65 keeps its sticky score, no dock', async () => {
  const { page, ctx, errs } = await open({ viewport: { width: 1280, height: 800 }, hasTouch: false, isMobile: false });
  await gotoCalc(page, 'curb-65');
  await page.waitForSelector('.calculator-score-display');
  const r = await page.evaluate(() => ({ dock: !!document.querySelector('.calculator-score-dock'), cls: document.querySelector('main').classList.contains('calculator-container--criteria-first') }));
  assert.deepEqual(r, { dock: false, cls: false });
  assert.deepEqual(errs, []);
  await ctx.close();
});

const tapField = (page, re) => page.locator('.calculator-field', { hasText: re }).first().locator('.calculator-toggle-slider').tap();
const dockState = (page) => page.evaluate(() => {
  const d = document.querySelector('.calculator-score-dock'); const cs = getComputedStyle(d); const q = (c) => d.querySelector('.calculator-score-dock__' + c);
  return { bg: cs.backgroundColor, bt: cs.borderTopWidth, btc: cs.borderTopColor, num: q('num').textContent.trim(), numDisplay: getComputedStyle(q('num')).display, lab: q('lab').textContent.trim(), labVisible: getComputedStyle(q('lab')).display !== 'none', risk: q('risk').textContent.trim(), text: d.innerText.replace(/\s+/g, ' ').trim() };
});

test('curb-65 amber band: white plate, 6px edge in the band colour; on then off shows 0 / Low Risk on the plate', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'curb-65');
  await page.waitForSelector('.calculator-score-dock');
  await tapField(page, /confusion/i); await tapField(page, /urea/i);
  await page.waitForFunction(() => document.querySelector('.calculator-score-dock__num')?.textContent.trim() === '2');
  await page.waitForTimeout(300); // background transition
  const s = await dockState(page);
  assert.equal(s.num, '2'); assert.equal(s.risk, 'Moderate Risk');
  assert.equal(s.bg, 'rgb(255, 255, 255)'); assert.equal(s.bt, '6px');
  assert.notEqual(s.btc, 'rgb(217, 195, 172)');
  await tapField(page, /confusion/i); await tapField(page, /urea/i);
  await page.waitForFunction(() => document.querySelector('.calculator-score-dock__num')?.textContent.trim() === '0');
  await page.waitForTimeout(300);
  const z = await dockState(page);
  assert.equal(z.num, '0'); assert.match(z.text, /Low Risk/); assert.equal(z.bg, 'rgb(255, 255, 255)');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('ms-mcdonald: a word figure is never shown large, before or after a tap', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'ms-mcdonald');
  await page.waitForSelector('.calculator-score-dock');
  let s = await dockState(page);
  assert.equal(s.numDisplay, 'none');
  await page.locator('.calculator-field').first().locator('.calculator-toggle-slider, select').first().tap().catch(() => {});
  const sel = page.locator('.calculator-field select').first();
  if (await sel.count()) await sel.selectOption({ index: 1 });
  await page.waitForFunction(() => document.querySelector('.calculator-score-dock')?.hasAttribute('data-touched'));
  s = await dockState(page);
  assert.ok(/[A-Za-z_]/.test(s.num) && !/^[<>~≤≥]?\s?[-−]?\d/.test(s.num), 'word figure after tap: ' + s.num);
  assert.equal(s.numDisplay, 'none');
  assert.ok(s.labVisible && s.lab.length > 0, 'label visible: ' + JSON.stringify(s));
  assert.deepEqual(errs, []);
  await ctx.close();
});
