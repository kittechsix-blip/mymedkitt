// A consult opened on a mid-consult card (#/tree/<id>/node/<nodeId>, the Home search route): Back, Next and the section pills work.
// Real Chromium against docs/. Run: node --test scripts/deeplink-nav.dom.test.mjs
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

const SEL = '.decision-card--active';
async function open(route) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', hasTouch: true, isMobile: true });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !/Service worker registration failed/.test(m.text())) errs.push(m.text()); });
  await page.goto(base + 'app.html#/tree/' + route);
  await page.waitForSelector(SEL, { timeout: 8000 });
  await page.waitForTimeout(500);
  return { ctx, page, errs };
}
const nodeId = (page) => page.locator(SEL).getAttribute('data-node-id');
const nowMod = (page) => page.locator('.section-rail__seg--now').getAttribute('data-mod');
const settle = (page) => page.waitForTimeout(400);

test('deep link: Back is on, steps to the card before, Next returns', async () => {
  const { ctx, page, errs } = await open('stemi/node/stemi-lbbb');
  assert.equal(await nodeId(page), 'stemi-lbbb');
  assert.equal(await page.locator('.card-nav__btn--prev').getAttribute('aria-disabled'), null, 'Back is not disabled');
  await page.locator('.card-nav__btn--prev').click(); await settle(page);
  assert.equal(await nodeId(page), 'stemi-ecg-pattern', 'the card that leads here');
  await page.locator('.card-nav__btn--next').click(); await settle(page);
  assert.equal(await nodeId(page), 'stemi-lbbb', 'Next re-applies the answer that led here');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('deep link: Back keeps going to the first card, then says so', async () => {
  const { ctx, page } = await open('stemi/node/stemi-lbbb');
  for (let i = 0; i < 6 && await page.locator('.card-nav__btn--prev').getAttribute('aria-disabled') === null; i++) {
    await page.locator('.card-nav__btn--prev').click(); await settle(page);
  }
  assert.equal(await nodeId(page), 'stemi-start');
  assert.equal(await page.locator('.card-nav__btn--prev').getAttribute('aria-disabled'), 'true');
  await ctx.close();
});

test('deep link: every pill is a button (22px high), earlier and later pills jump to their section', async () => {
  const { ctx, page } = await open('stemi/node/stemi-lbbb');
  const n = await page.locator('.section-rail__btn').count();
  assert.equal(n, await page.locator('.section-rail__seg').count(), 'one button per pill');
  assert.ok(n >= 3);
  const bb = await page.locator('.section-rail__btn').first().boundingBox();
  assert.ok(bb.height >= 20 && bb.height <= 24, `pill height ${bb.height}`);
  assert.equal(await nowMod(page), '2');
  await page.locator('.section-rail__btn').first().click(); await settle(page); // earlier
  assert.equal(await nowMod(page), '1');
  assert.equal(await nodeId(page), 'stemi-start');
  await page.locator('.section-rail__btn').nth(n - 1).click(); await settle(page); // later
  assert.equal(await nowMod(page), String(n));
  await page.locator('.section-rail__btn').nth(1).click(); await settle(page); // earlier again, from deep
  assert.equal(await nowMod(page), '2');
  assert.equal(await page.locator('.card-nav__btn--prev').getAttribute('aria-disabled'), null, 'Back still works after a pill jump');
  await ctx.close();
});

test('deep link: Start over still returns to the first card', async () => {
  const { ctx, page } = await open('dka/node/dka-potassium-check');
  await page.locator('.consult-flow-header__reset').click(); await settle(page);
  assert.equal(await nodeId(page), 'dka-start');
  assert.equal(await page.locator('.card-nav__btn--prev').getAttribute('aria-disabled'), 'true');
  await ctx.close();
});

test('a consult started at the first card: arrows and history behave as before; its pills work too', async () => {
  const { ctx, page } = await open('dka');
  assert.equal(await page.locator('.card-nav__btn--prev').getAttribute('aria-disabled'), 'true', 'no Back on the first card');
  await page.locator(`${SEL} .decision-card__options .btn-3d`).first().click(); await settle(page);
  const second = await nodeId(page);
  assert.notEqual(second, 'dka-start');
  await page.locator('.card-nav__btn--prev').click(); await settle(page);
  assert.equal(await nodeId(page), 'dka-start');
  await page.locator('.card-nav__btn--next').click(); await settle(page);
  assert.equal(await nodeId(page), second, 'Next re-applies the answer');
  const n = await page.locator('.section-rail__btn').count();
  await page.locator('.section-rail__btn').nth(n - 1).click(); await settle(page);
  assert.equal(await nowMod(page), String(n));
  await ctx.close();
});
