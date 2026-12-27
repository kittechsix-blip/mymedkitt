// Consult header has no Share key; Home has no Share/Install/Claude-skill row; remaining header keys work. Run: node --test scripts/navtrim.dom.test.mjs
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { noLiveDb } from './lib/no-live-db.mjs';

const DOCS = fileURLToPath(new URL('../docs/', import.meta.url));
const SRC_CSS = fileURLToPath(new URL('../src/views/style.css', import.meta.url));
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
    const f = p === '/style.css' ? SRC_CSS : normalize(join(DOCS, p.endsWith('/') ? p + 'index.html' : p));
    if (f !== SRC_CSS && !f.startsWith(DOCS)) { rs.writeHead(403); return rs.end(); }
    try { const b = await readFile(f); rs.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream' }); rs.end(b); }
    catch { rs.writeHead(404); rs.end(); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ headless: true });
});
after(async () => { await browser?.close(); server?.close(); });

async function open(hash) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', hasTouch: true, isMobile: true });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage();
  await page.goto(base + 'app.html' + hash);
  return { ctx, page };
}

test('390x844 consult header: no Share key, other keys present, fit on one row, Home works', async () => {
  const { ctx, page } = await open('#/tree/dka');
  await page.waitForSelector('.decision-card--active', { timeout: 8000 });
  await page.waitForTimeout(300);
  assert.equal(await page.locator('.consult-flow-header__share, .consult-flow-header [aria-label="Share consult link"]').count(), 0);
  for (const sel of ['__exit', '__reset', '__pin', '__home']) assert.equal(await page.locator('.consult-flow-header .consult-flow-header' + sel).count(), 1, sel);
  assert.equal(await page.locator('.consult-flow-header .consult-search__toggle').count(), 1);
  const rects = await page.$$eval('.consult-flow-header > :is(.consult-flow-header__exit,.consult-flow-header__reset,.consult-flow-header__pin,.consult-search__toggle,.critical-actions-btn,.consult-flow-header__home)', els => els.map(e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, r: r.right }; }));
  assert.ok(rects.length >= 5);
  assert.ok(rects.every(r => r.r <= 390.5 && r.x >= -0.5 && r.w >= 44), JSON.stringify(rects));
  assert.ok(Math.max(...rects.map(r => r.y)) - Math.min(...rects.map(r => r.y)) < 2, 'keys share one row');
  // Pin toggles, Home navigates
  const pin = page.locator('.consult-flow-header__pin');
  const before = await pin.getAttribute('aria-pressed'); await pin.click();
  assert.notEqual(await pin.getAttribute('aria-pressed'), before);
  await page.locator('.consult-flow-header__home').click();
  await page.waitForSelector('.dashboard', { timeout: 8000 });
  await ctx.close();
});

test('390x844 Home: no Share/Install/Claude-skill row; disclaimer and bottom tab bar stay', async () => {
  const { ctx, page } = await open('#/');
  await page.waitForSelector('.dashboard', { timeout: 8000 });
  assert.equal(await page.locator('.dashboard-share-card').count(), 0);
  const text = await page.locator('.dashboard').innerText();
  assert.ok(!/Share & Install|Get the Claude Skill/i.test(text));
  assert.ok(await page.locator('.dashboard-disclaimer').isVisible());
  assert.ok(await page.locator('#bottom-tab-bar').isVisible());
  await ctx.close();
});
