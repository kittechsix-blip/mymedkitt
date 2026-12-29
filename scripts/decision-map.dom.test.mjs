// Decision Map as a framed index: plate head, lit current key, drawn kind marks with the words kept for screen readers. Real Chromium against docs/.
// Run: node --test scripts/decision-map.dom.test.mjs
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

async function openMap() {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/tree/dka');
  const more = page.locator('.contextual-toolbar > button.contextual-toolbar__item:last-child').first();
  await more.waitFor({ state: 'visible', timeout: 15000 });
  await more.click();
  await page.waitForSelector('.decision-map-overlay', { state: 'visible' });
  return { page, ctx, errs };
}

test('decision map: framed index, one lit key, drawn marks keep their words, tap lands on the card', async () => {
  const { page, ctx, errs } = await openMap();

  const head = await page.evaluate(() => {
    const h = document.querySelector('.decision-map__header');
    return { font: getComputedStyle(h).fontFamily, text: h.textContent };
  });
  assert.ok(/Garamond/i.test(head.font), 'header is serif: ' + head.font);
  assert.ok(head.text.includes('Decision Map'));

  assert.equal(await page.locator('.decision-map__node--current').count(), 1, 'exactly one current key');
  const cur = await page.evaluate(() => getComputedStyle(document.querySelector('.decision-map__node--current')).color);
  assert.equal(cur, 'rgb(255, 255, 255)', 'current key has white type');

  const badges = await page.evaluate(() => [...document.querySelectorAll('.decision-map__node-type')].map((b) => {
    const kind = b.textContent.trim().toLowerCase();
    const word = b.querySelector('.decision-map__node-type-word');
    const r = word ? word.getBoundingClientRect() : null;
    return {
      kind, text: b.textContent.trim(), marked: b.classList.contains('decision-map__node-type--mark'),
      svgs: b.querySelectorAll('svg[aria-hidden="true"]').length, allSvgs: b.querySelectorAll('svg').length,
      wordW: r ? r.width : null, wordH: r ? r.height : null,
    };
  }));
  assert.ok(badges.length > 0, 'badges present');
  for (const b of badges) {
    assert.ok(b.text.length > 0, 'no empty badge');
    if (['question', 'info', 'result'].includes(b.kind)) {
      assert.ok(b.marked, 'marked: ' + b.kind);
      assert.equal(b.svgs, 1, 'exactly one aria-hidden svg: ' + b.kind);
      assert.equal(b.allSvgs, 1);
      assert.ok(b.wordW !== null && b.wordW <= 1 && b.wordH <= 1, 'word visually hidden: ' + b.kind);
    } else {
      assert.ok(!b.marked && b.allSvgs === 0, 'unknown kind keeps the text badge: ' + b.kind);
    }
  }
  assert.ok(badges.some((b) => b.kind === 'question') && badges.some((b) => b.kind === 'info' || b.kind === 'result'));

  await page.locator('.decision-map__node', { hasText: 'DKA Severity Classification' }).first().click();
  await page.waitForSelector('.decision-map-overlay', { state: 'detached' });
  await page.getByText('DKA Severity Classification').first().waitFor({ state: 'visible', timeout: 5000 });

  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth) <= 390, 'no horizontal overflow');
  assert.deepEqual(errs, []);
  await ctx.close();
});
