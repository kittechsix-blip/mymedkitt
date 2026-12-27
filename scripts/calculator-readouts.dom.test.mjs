// Calculator result layouts against the compiled app, including re-render and clearing.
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

async function open(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true, serviceWorkers: 'block', ...opts });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('.dashboard-hero-search__input');
  await page.locator('.splash-overlay').waitFor({ state: 'hidden' });
  return { page, ctx, errs };
}
async function gotoCalc(page, id) {
  await page.evaluate((h) => { location.hash = h; }, `#/calculator/${id}`);
  await page.waitForSelector('.calculator-header--plate');
}

const examples = [
  ['co-half-life', [28], 'bar', 3],
  ['pdp-epi-quick', [], 'mix', 1],
  ['wells-pe', [], 'item', 2],
  ['nac-dosing', [70], 'bag', 3],
  ['corrected-na', [130, 550], 'sum', 3],
  ['epi-infusion', [10], 'pump', 1],
  ['steroid-equivalency', [40], 'equiv', 6],
  ['mtp-component', [6], 'supply', 2],
  ['bot-timeline', [4], 'date', 6],
  ['chf-bipap', [], 'settings', 1],
];

for (const width of [375, 390, 1280]) {
  test('calculator readouts at ' + width, async () => {
    const { page, ctx, errs } = await open({ viewport: { width, height: 780 }, isMobile: width < 500 });
    page.setDefaultTimeout(5000);
    try {
      for (const [id, values, part, count] of examples) {
        await gotoCalc(page, id);
        await page.waitForFunction(id => location.hash.endsWith(id), id);
        const inputs = page.locator('.calculator-number-input');
        for (const [j, v] of values.entries()) await inputs.nth(j).fill(String(v));
        const switches = page.locator('.calculator-toggle');
        if (id === 'wells-pe') {
          await switches.nth(0).click();
          await switches.nth(2).click();
        }
        const root = page.locator('[data-readout="' + id + '"]');
        const rows = root.locator('.calc-readout-' + part);
        await rows.first().waitFor();
        assert.equal(await rows.count(), count, id);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, id);
        assert.deepEqual(await root.evaluate(r => [...r.querySelectorAll('[class*="calc-readout-"]')]
          .filter(e => e.textContent && e.clientWidth && e.scrollWidth > e.clientWidth + 2).map(e => e.className)), [], id);
        assert.ok(await page.locator('.calculator-copy-btn').count(), id);
        if (process.env.READOUT_PROOF) {
          await root.screenshot({ path: process.env.READOUT_PROOF + '/' + id + '-' + width + '.png' });
        }
        if (id === 'wells-pe') {
          assert.deepEqual(await root.locator('.calc-readout-points').allTextContents(), ['+3', '+1.5']);
          await switches.nth(0).click();
          assert.equal(await rows.count(), 1);
          await switches.nth(2).click();
          assert.equal(await rows.count(), 0);
        } else if (values.length) {
          await inputs.first().fill(String(values[0] + 1));
          assert.equal(await rows.count(), count, id);
          await inputs.first().fill('');
          if (id === 'bot-timeline' || id === 'co-half-life') {
            // These calculators supply a default value on clear.
            assert.equal(await rows.count(), count, id);
          } else assert.equal(await rows.count(), 0, id);
        }
      }
      await gotoCalc(page, 'heart-score');
      assert.equal(await page.locator('[data-readout]').count(), 0);
      assert.deepEqual(errs, []);
    } finally { await ctx.close(); }
  });
}
