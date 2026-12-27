// References shelf: real-markup summary key, umber lit entry (never green), lit state persists until close. Real Chromium against docs/.
// Run: node --test scripts/reference-shelf.dom.test.mjs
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

async function open(hash) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html' + hash);
  await page.waitForSelector('details.reference-citations-inline');
  return { page, ctx, errs };
}

test('References key is real markup, tapped entry stays lit umber, one lit at a time, closes clean', async () => {
  const { page, ctx, errs } = await open('#/tree/dka/node/dka-insulin-start');
  const sum = await page.evaluate(() => {
    const s = document.querySelector('details.reference-citations-inline > summary');
    return { text: s.textContent, book: !!s.querySelector('svg.ref-shelf-book[aria-hidden="true"]'), count: !!s.querySelector('.ref-shelf-count'), h: s.getBoundingClientRect().height };
  });
  assert.match(sum.text, /^References \(\d+\)$/);
  assert.ok(sum.book && sum.count);
  assert.ok(sum.h <= 48, 'summary height ' + sum.h);

  const nums = await page.$$eval('.cite-link', (els) => els.map((e) => e.textContent.replace(/\D/g, '')));
  assert.ok(nums.length >= 1, 'node has cite links');
  await page.locator('.cite-link').first().click();
  const lit = (n) => page.evaluate((n) => { const e = document.querySelector(`.reference-citations-inline [data-cite-num="${n}"]`); return e ? e.classList.contains('reference-citation-item--lit') : null; }, n);
  assert.equal(await page.evaluate(() => document.querySelector('details.reference-citations-inline').open), true);
  assert.equal(await lit(nums[0]), true);
  await page.waitForTimeout(2000);
  assert.equal(await lit(nums[0]), true, 'still lit after 2 s');
  const bg = await page.evaluate((n) => getComputedStyle(document.querySelector(`.reference-citations-inline [data-cite-num="${n}"]`)).backgroundImage, nums[0]);
  assert.ok(!bg.includes('rgba(34, 139, 34'), 'not green: ' + bg);

  const idx = nums.findIndex((n) => n !== nums[0]);
  if (idx >= 0) {
    await page.locator('.cite-link').nth(idx).click();
    assert.equal(await lit(nums[idx]), true);
    assert.equal(await page.locator('.reference-citation-item--lit').count(), 1, 'only one lit');
  }

  await page.evaluate(() => { const d = document.querySelector('details.reference-citations-inline'); d.open = false; });
  await page.waitForFunction(() => !document.querySelector('.reference-citation-item--lit'));

  const sw = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  assert.ok(sw[0] <= sw[1], 'horizontal scroll ' + sw.join('/'));
  assert.deepEqual(errs, []);
  await ctx.close();
});
