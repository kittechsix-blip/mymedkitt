// Startup survives lost files (docs/boot-guard.js, src/app.ts boot(), docs/sw.js). Real Chromium against docs/ with a
// server that fails chosen files. Run: node --test scripts/boot-guard.dom.test.mjs
import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS = fileURLToPath(new URL(process.env.BOOT_DOCS || '../docs/', import.meta.url));
const req = createRequire(import.meta.url);
let chromium;
for (const from of [null, process.env.PLAYWRIGHT_PATH, '/Users/kittechsix/Developer/myMedKitt/package.json']) {
  try { ({ chromium } = from ? createRequire(from.endsWith('.json') ? from : from + '/package.json')('playwright') : req('playwright')); break; } catch { /* next */ }
}
assert.ok(chromium, 'playwright not found');

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
let server, base, browser;
/** Return true to fail this request. */
let shouldFail = () => false;
let failed = 0, active = 0, peak = 0, swOn = false;
before(async () => {
  server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url, 'http://x').pathname);
    if (p === '/sw.js' && !swOn) { rs.writeHead(404); return rs.end(); }
    if (shouldFail(p)) { failed++; rs.writeHead(429); return rs.end('slow down'); }
    const f = normalize(join(DOCS, p.endsWith('/') ? p + 'index.html' : p));
    if (!f.startsWith(DOCS)) { rs.writeHead(403); return rs.end(); }
    active++; peak = Math.max(peak, active);
    try { const b = await readFile(f); rs.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream' }); rs.end(b); }
    catch { rs.writeHead(404); rs.end(); }
    finally { active--; }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ headless: true });
});
after(async () => { await browser?.close(); server?.closeAllConnections?.(); server?.close(); });
beforeEach(() => { shouldFail = () => false; failed = 0; swOn = false; });

async function open({ sw = 'block', ack = true } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: sw });
  if (ack) await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); });
  await ctx.route(/supabase\.co/, (r) => r.abort());
  return { ctx, page: await ctx.newPage() };
}
const failTimes = (path, n) => (p) => p === path && n-- > 0;
const CARD = '.decision-card--active';
const LINK = 'app.html#/tree/hip-pain-hub';

for (const [name, path] of [['a file app.js imports', '/components/rapid-card.js'], ['app.js itself', '/app.js'], ['a data file loaded on demand', '/data/info-pages.js'], ['a file behind a data file', '/data/stop-pages.js']]) {
  test(`one lost file recovers by itself: ${name}`, async () => {
    const { ctx, page } = await open();
    shouldFail = failTimes(path, 1);
    await page.goto(base + LINK);
    await page.waitForSelector(CARD, { timeout: 15000 });
    assert.equal(failed, 1, 'the file really was refused');
    assert.ok(page.url().endsWith('#/tree/hip-pain-hub'), 'still on the consult that was linked');
    assert.equal(await page.evaluate(() => sessionStorage.getItem('medkitt-boot-retries')), null, 'count cleared');
    await ctx.close();
  });
}

for (const path of ['/bundle/start.js', '/bundle/(entry)', '/bundle/(info pages)']) {
  test(`bundle: one lost file recovers by itself: ${path}`, async () => {
    const rel = JSON.parse(/__MK_RELEASE = (\{.*\});/.exec(await readFile(join(DOCS, 'bundle/start.js'), 'utf8'))[1]);
    const p = path.replace('(entry)', rel.entry).replace('(info pages)', rel.chunks['data/info-pages.js']);
    const { ctx, page } = await open();
    shouldFail = failTimes(p, 1);
    await page.goto(base + LINK.replace('#', '?bundle=1#'));
    await page.waitForSelector(CARD, { timeout: 15000 });
    assert.equal(failed, 1, 'the file really was refused');
    await ctx.close();
  });
}

test('a file that never arrives ends on a message, not a loop; Try again works once it is back', async () => {
  const { ctx, page } = await open();
  let loads = 0; page.on('load', () => loads++);
  shouldFail = (p) => p === '/data/info-pages.js';
  await page.goto(base + LINK);
  await page.waitForSelector('.boot-failed', { timeout: 20000 });
  assert.match(await page.locator('.boot-failed').innerText(), /did not finish loading/);
  assert.ok(!(await page.locator('#main-content').innerText()).includes('Loading...'));
  const at = loads; assert.equal(at, 3, 'first open plus two automatic reloads');
  await page.waitForTimeout(6000);
  assert.equal(loads, at, 'stopped reloading');
  const box = await page.locator('.boot-failed button').boundingBox();
  assert.ok(box.height >= 44 && box.x >= 0 && box.x + box.width <= 390, JSON.stringify(box));
  shouldFail = () => false;
  await page.locator('.boot-failed button').click();
  await page.waitForSelector(CARD, { timeout: 15000 });
  await ctx.close();
});

test('first visit: never reloads while the legal boxes are being ticked', async () => {
  const { ctx, page } = await open({ ack: false });
  let loads = 0; page.on('load', () => loads++);
  shouldFail = failTimes('/data/info-pages.js', 1);
  // The page's own clock is held still until the tick has landed. The guard reloads one second after the refusal,
  // and Playwright needs about 0.9 s to settle on the animated checkbox, so on a real clock a busy machine lost
  // that race (two loads). The refusal still happens at page open, as on a real first visit.
  await page.clock.install({ time: 0 });
  await page.clock.pauseAt(1000);
  await page.goto(base + LINK);
  // A stopped clock also stops requestAnimationFrame, which Playwright's "has it stopped moving" wait relies on, so
  // wait for the box to be on screen and press it directly.
  const box = page.locator('.legal-checkbox-item').first();
  await box.waitFor({ state: 'visible' });
  // the loading screen fades out on the page's own clock; step it until that screen is gone, so the press lands on the box
  for (let ms = 0; ms < 900 && await page.locator('.splash-overlay').count(); ms += 50) await page.clock.runFor(50);
  assert.equal(await page.locator('.splash-overlay').count(), 0, 'the loading screen is gone before the tick');
  await box.click({ force: true });
  assert.ok(await page.locator('#ack-1').isChecked(), 'the first box is ticked');
  assert.equal(await page.locator('.legal-splash-hidden').count(), 0, 'the legal screen is showing');
  assert.equal(await page.locator('.boot-failed').count(), 0, 'not the "did not finish loading" screen');
  assert.ok(!(await page.locator('#main-content').innerText()).includes('Still loading'), 'not the 20 s slow screen');
  await page.clock.runFor(3500); // the guard's 1 s reload and its 500 ms re-checks all come due while the box is ticked
  await page.waitForTimeout(500); // a reload that was started by those timers has time to show as a second load
  assert.equal(failed, 1); assert.equal(loads, 1, 'held');
  await page.locator('#splash-check-all').click();
  await page.locator('#splash-acknowledge').click();
  await page.clock.runFor(1000); // the guard's next 500 ms re-check: it reloads now
  await page.waitForLoadState('load');
  await page.clock.resume(); // the reloaded page needs a running clock to draw
  await page.waitForSelector(CARD, { timeout: 15000 });
  assert.equal(loads, 2);
  await ctx.close();
});

test('service worker: saves files a few at a time, and opens from saved copies when the host answers 429', async () => {
  swOn = true;
  const { ctx, page } = await open({ sw: 'allow' });
  await page.goto(base + 'app.html?bundle=1');
  await page.waitForSelector('.dashboard', { timeout: 20000 });
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null, null, { timeout: 60000 });
  const saved = await page.evaluate(async () => { let n = 0; for (const k of await caches.keys()) if (!/lazy/.test(k)) n += (await (await caches.open(k)).keys()).length; return n; });
  assert.ok(saved > 600, `saved=${saved}`);
  await page.reload(); await page.waitForSelector('.dashboard'); // a visit the worker saw, so this address is saved
  shouldFail = () => true;
  await page.goto('about:blank');
  await page.goto(base + LINK.replace('#', '?bundle=1#'));
  await page.waitForSelector(CARD, { timeout: 15000 });
  assert.ok(failed > 5, `host refused ${failed}`);
  await ctx.close();
});

test('service worker installs through a pool, not all at once', async () => {
  const sw = await readFile(join(DOCS, 'sw.js'), 'utf8');
  const start = await readFile(join(DOCS, 'bundle/start.js'), 'utf8');
  const listeners = {}; let running = 0, top = 0, calls = 0; const flaky = new Set(), asked = new Set();
  const cache = { keys: async () => [], match: async () => ({ text: async () => start }), add: async (r) => { const a = r.url || r; calls++; asked.add(a); running++; top = Math.max(top, running); await new Promise((r) => setImmediate(r)); running--; if (a === './boot-guard.js' && !flaky.has(a)) { flaky.add(a); throw new Error('429'); } } };
  const self = { registration: { scope: 'http://x/' }, location: { origin: 'http://x' }, addEventListener: (n, f) => { listeners[n] = f; }, skipWaiting() {} };
  new Function('self', 'caches', 'fetch', 'Request', 'setTimeout', sw)(self, { open: async () => cache }, null, function (url) { this.url = url; }, (f) => setImmediate(f));
  let done; listeners.install({ waitUntil: (p) => { done = p; } }); await done;
  assert.ok(calls > 600, `calls=${calls}`); assert.ok(top <= 8, `top=${top}`);
  assert.equal(calls, asked.size + 1, 'the one refused file was asked for again');
});
