// NIHSS / Stroke Syndrome / Extubation as one scoring instrument: item-code span, progress slots. Real Chromium against docs/.
// Run: node --test scripts/nihss-instrument.dom.test.mjs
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
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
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

test('NIHSS: 15 progress slots, code span on titles, tapping lights one slot, Reset clears', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'nihss');
  await page.waitForSelector('.nihss-fast-item');
  const q = (sel) => page.evaluate((s) => document.querySelectorAll(s).length, sel);
  assert.equal(await q('.nihss-row-progress .nihss-row-slot'), 15);
  assert.equal(await q('.nihss-row-progress .nihss-row-slot.is-on'), 0);
  const t = await page.evaluate(() => { const h = document.querySelector('.nihss-fast-title'); return { text: h.textContent, code: h.querySelector('.nihss-fast-code')?.textContent }; });
  assert.equal(t.text, '1A / CONSCIOUSNESS');
  assert.equal(t.code, '1A');

  const first = page.locator('.nihss-fast-item').first().locator('.nihss-row-option').first();
  await first.click();
  const lit = await page.evaluate(() => ({
    on: [...document.querySelectorAll('.nihss-row-slot')].map((s, i) => (s.classList.contains('is-on') ? i : -1)).filter((i) => i >= 0),
    active: document.querySelector('.nihss-fast-item .nihss-row-option').classList.contains('active'),
    now: document.querySelector('.nihss-row-progress').getAttribute('aria-valuenow'),
  }));
  assert.deepEqual(lit.on, [0]);
  assert.ok(lit.active);
  assert.equal(lit.now, '1');

  await page.click('.nihss-fast-reset');
  assert.equal(await q('.nihss-row-slot.is-on'), 0);
  assert.equal(await page.evaluate(() => document.querySelector('.nihss-row-progress').getAttribute('aria-valuenow')), '0');
  assert.deepEqual(errs, []);
  await ctx.close();
});

for (const id of ['stroke-syndrome-calculator', 'extubation-readiness-checklist']) {
  test(`${id}: titles carry the code span`, async () => {
    const { page, ctx, errs } = await open();
    await gotoCalc(page, id);
    await page.waitForSelector('.nihss-fast-title');
    const t = await page.evaluate(() => { const h = document.querySelector('.nihss-fast-title'); return { text: h.textContent, code: h.querySelector('.nihss-fast-code')?.textContent, sep: h.querySelector('.nihss-fast-sep')?.textContent, name: h.querySelector('.nihss-fast-name')?.textContent }; });
    assert.ok(t.code, 'first title has a code span: ' + JSON.stringify(t));
    assert.equal(t.code + t.sep + t.name, t.text);
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}
