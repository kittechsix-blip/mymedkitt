// Every figure opens full size: the figure viewer on card, info-page and drug-window figures (real Chromium against docs/). Run: node --test scripts/figure-viewer.dom.test.mjs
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
    // deploy copies src/views/style.css to docs/style.css verbatim; serve the source so this test sees current CSS before a deploy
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





const NRP = '#/tree/neonatal-resus/node/nrp-algorithm-ref';
async function openPage(hash) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block', hasTouch: true, isMobile: true });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => {
    localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true');
  });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html' + hash);
  return { ctx, page, errs };
}
const FIG = '.wizard-image-figure > img.wizard-image';
const VIEWER = '.image-lightbox-overlay.figure-viewer';
async function nrp() {
  const r = await openPage(NRP);
  await r.page.waitForSelector(FIG);
  await r.page.waitForTimeout(800);
  return r;
}

test('(a) NRP figure: decorated, taps open the viewer, caption verbatim, double-tap zoom, Close returns focus', async () => {
  const { ctx, page, errs } = await nrp();
  const d = await page.evaluate((sel) => {
    const img = document.querySelector(sel); const fig = img.parentElement; const cs = getComputedStyle(fig);
    const content = fig.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    return { role: img.getAttribute('role'), full: img.hasAttribute('data-full-size'), label: img.getAttribute('aria-label'), alt: img.alt, w: img.getBoundingClientRect().width, content, cap: fig.querySelector('figcaption')?.textContent, sw: [document.documentElement.scrollWidth, window.innerWidth] };
  }, FIG);
  assert.equal(d.role, 'button'); assert.ok(d.full);
  assert.equal(d.label, 'Open full size image: ' + d.alt);
  assert.ok(Math.abs(d.w - d.content) <= 1, `img width ${d.w} vs figure content ${d.content}`);
  assert.ok(d.sw[0] <= d.sw[1], 'horizontal scroll ' + d.sw.join('/'));
  await page.locator(FIG).first().scrollIntoViewIfNeeded();
  await page.locator(FIG).first().tap();
  await page.waitForSelector(VIEWER);
  const v = await page.evaluate(() => { const o = document.querySelector('.figure-viewer'); return { cap: o.querySelector('.figure-viewer-caption').textContent, focus: document.activeElement?.className, dlg: o.getAttribute('role'), modal: o.getAttribute('aria-modal'), label: o.getAttribute('aria-label'), closeH: o.querySelector('.figure-viewer-close').getBoundingClientRect().height, zoom: o.dataset.zoom, hint: o.querySelector('.figure-viewer-hint').textContent }; });
  assert.equal(v.cap, d.cap); assert.equal(v.focus, 'figure-viewer-close');
  assert.equal(v.dlg, 'dialog'); assert.equal(v.modal, 'true'); assert.equal(v.label, 'Figure, full size');
  assert.equal(v.closeH, 48); assert.equal(v.zoom, '1.00'); assert.equal(v.hint, 'Pinch or double-tap to zoom');
  const box = await page.locator('.figure-viewer-stage').boundingBox();
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.touchscreen.tap(x, y); await page.waitForTimeout(80); await page.touchscreen.tap(x, y);
  await page.waitForFunction(() => document.querySelector('.figure-viewer')?.dataset.zoom === '3.00');
  await page.locator('.figure-viewer-close').click();
  assert.equal(await page.locator('.image-lightbox-overlay').count(), 0);
  assert.ok(await page.evaluate((sel) => document.activeElement === document.querySelector(sel), FIG), 'focus back on figure');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('(b) Back closes the viewer and stays on the same card', async () => {
  const { ctx, page } = await nrp();
  const hash = await page.evaluate(() => location.hash);
  await page.locator(FIG).first().click();
  await page.waitForSelector(VIEWER);
  await page.goBack();
  await page.waitForFunction(() => !document.querySelector('.image-lightbox-overlay'));
  await page.waitForTimeout(400);
  assert.equal(await page.evaluate(() => location.hash), hash);
  assert.ok(await page.locator(FIG).count() > 0, 'card still showing');
  await ctx.close();
});

test('(c) Escape closes the viewer; Enter and Space open it from the keyboard', async () => {
  const { ctx, page } = await nrp();
  await page.locator(FIG).first().focus();
  await page.keyboard.press('Enter');
  await page.waitForSelector(VIEWER);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.image-lightbox-overlay').count(), 0);
  await page.locator(FIG).first().focus();
  await page.keyboard.press(' ');
  await page.waitForSelector(VIEWER);
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement?.className), 'figure-viewer-close');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.image-lightbox-overlay').count(), 0);
  await ctx.close();
});

test('(d) a figure that already opens the old lightbox is left alone', async () => {
  const { ctx, page } = await openPage('#/tree/aacg/node/aacg-presentation');
  await page.waitForSelector(FIG);
  await page.waitForTimeout(500);
  assert.equal(await page.evaluate((s) => document.querySelector(s).hasAttribute('data-full-size'), FIG), false);
  await page.locator(FIG).first().click();
  await page.waitForSelector('.image-lightbox-overlay');
  assert.equal(await page.locator('.image-lightbox-overlay.figure-viewer').count(), 0);
  await ctx.close();
});

test('(e) drug window: Back closes only the viewer, then the drug window', async () => {
  const { ctx, page } = await openPage('#/drugs');
  await page.waitForSelector('.drug-formulary .tree-card');
  await page.locator('.drug-plate-field input').fill('Phenylephrine');
  await page.locator('.tree-card[aria-label^="Phenylephrine —"]').first().click();
  await page.waitForSelector('.drug-window .modal-body');
  const fig = page.locator('.drug-window figure > img[data-full-size]');
  await fig.scrollIntoViewIfNeeded();
  await fig.click();
  await page.waitForSelector(VIEWER);
  await page.goBack();
  await page.waitForFunction(() => !document.querySelector('.figure-viewer'));
  await page.waitForTimeout(400);
  assert.equal(await page.locator('.drug-window').count(), 1, 'drug window still open');
  await page.goBack();
  await page.waitForFunction(() => !document.querySelector('.drug-window'));
  await ctx.close();
});
