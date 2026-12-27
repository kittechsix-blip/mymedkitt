// Image lightbox Escape-to-close on real Chromium against docs/ served locally. Run: node --test scripts/image-lightbox-escape.dom.test.mjs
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

test('lightbox: Escape closes it, then Escape is no longer intercepted', async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html');
  await page.waitForTimeout(500);
  const open = () => page.evaluate(async () => {
    const { handleInlineLinkClick } = await import('/components/text-renderer.js');
    const btn = document.createElement('button');
    btn.setAttribute('data-link-type', 'image');
    btn.setAttribute('data-link-id', 'radiculopathies/tendon-reflex-exam.webp');
    btn.textContent = 'Enlarge reflex plate';
    document.body.appendChild(btn);
    handleInlineLinkClick({ target: btn, preventDefault() {}, stopPropagation() {} });
    btn.remove();
    return document.querySelectorAll('.image-lightbox-overlay').length;
  });
  assert.equal(await open(), 1);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.image-lightbox-overlay').count(), 0);
  // listener removed: Escape after close is not default-prevented
  const prevented = await page.evaluate(() => {
    const ev = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true, bubbles: true });
    document.dispatchEvent(ev);
    return ev.defaultPrevented;
  });
  assert.equal(prevented, false);
  // a second open/close cycle works and non-Escape keys leave it open
  assert.equal(await open(), 1);
  await page.keyboard.press('a');
  assert.equal(await page.locator('.image-lightbox-overlay').count(), 1);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.image-lightbox-overlay').count(), 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('lightbox over an info page: Escape closes only the lightbox, the info modal stays', async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/info/burns-escharotomy');
  await page.waitForSelector('.modal-overlay', { timeout: 8000 });
  const modals = () => page.locator('.modal-overlay').count();
  const before = await modals();
  assert.ok(before >= 1, 'info modal open');
  await page.evaluate(async () => {
    const { handleInlineLinkClick } = await import('/components/text-renderer.js');
    const btn = document.createElement('button');
    btn.setAttribute('data-link-type', 'image');
    btn.setAttribute('data-link-id', 'radiculopathies/tendon-reflex-exam.webp');
    document.body.appendChild(btn);
    handleInlineLinkClick({ target: btn, preventDefault() {}, stopPropagation() {} });
    btn.remove();
  });
  assert.equal(await page.locator('.image-lightbox-overlay').count(), 1);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.image-lightbox-overlay').count(), 0);
  assert.equal(await modals(), before, 'info modal still open after the lightbox Escape');
  assert.deepEqual(errs, []);
  await ctx.close();
});
