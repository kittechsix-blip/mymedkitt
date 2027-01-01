// The app bundle (scripts/build-bundle.mjs): built from the current code, same content as the separate files, few
// requests, works offline, and a page left open through a deploy keeps working. Run: node --test scripts/bundle.dom.test.mjs
import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkBundle } from './build-bundle.mjs';

const DOCS = fileURLToPath(new URL('../docs/', import.meta.url));
const REBUILD = 'Rebuild: node scripts/deploy-cache-sync.mjs (or bun scripts/build-bundle.mjs)';
const release = JSON.parse(/__MK_RELEASE = (\{.*\});/.exec(readFileSync(join(DOCS, 'bundle/start.js'), 'utf8'))[1]);

test('docs/bundle/ is built from the compiled files beside it', () => { assert.deepEqual(checkBundle(), [], REBUILD); });

test('every consult, info page, drug and category is identical in the bundle', async () => {
  globalThis.__MK_RELEASE = release;
  const plain = (v) => JSON.stringify(v, (_k, x) => (typeof x === 'function' ? '[fn]' : x instanceof RegExp ? String(x) : x instanceof Map ? [...x] : x instanceof Set ? [...x] : x));
  let trees = 0, pages = 0, drugs = 0, bytes = 0;
  for (const [src, file] of Object.entries(release.chunks)) {
    if (!src.startsWith('data/')) continue;
    const a = await import(pathToFileURL(join(DOCS, src)).href);
    const b = await import(pathToFileURL(join(DOCS, 'bundle', file)).href);
    assert.deepEqual(Object.keys(b).sort(), Object.keys(a).sort(), src);
    for (const k of Object.keys(a)) { const x = plain(a[k]); assert.equal(plain(b[k]), x, `${src} ${k}`); bytes += x?.length ?? 0; }
    if (src.startsWith('data/trees/')) trees++;
    if (a.INFO_PAGES) pages = Object.keys(a.INFO_PAGES).length;
    if (a.ALL_DRUGS) drugs = a.ALL_DRUGS.length;
  }
  // really looked
  assert.ok(trees > 400 && pages > 500 && drugs > 300 && bytes > 10e6, JSON.stringify({ trees, pages, drugs, bytes }));
});

const req = createRequire(import.meta.url);
let pw;
for (const from of [null, process.env.PLAYWRIGHT_PATH, '/Users/kittechsix/Developer/myMedKitt/package.json']) {
  try { pw = from ? createRequire(from.endsWith('.json') ? from : from + '/package.json')('playwright') : req('playwright'); break; } catch { /* next */ }
}
assert.ok(pw, 'playwright not found');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };
let server, base, browser, asked = [];
/** path -> body, null (404), GONE (the connection drops, like a dead server) or undefined (the real file) */
const GONE = Symbol('gone');
let override = () => undefined;
before(async () => {
  server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url, 'http://x').pathname); asked.push(p);
    const o = override(p);
    if (o === GONE) return rq.socket.destroy(); // setOffline does not cut a service worker's own fetches, so really fail them
    if (o === null) { rs.writeHead(404); return rs.end(); }
    try { const b = o ?? await readFile(normalize(join(DOCS, p.endsWith('/') ? p + 'index.html' : p))); rs.writeHead(200, { 'content-type': MIME[extname(p)] || 'application/octet-stream' }); rs.end(b); }
    catch { rs.writeHead(404); rs.end(); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/app.html`;
  browser = await (process.env.BUNDLE_ENGINE === 'webkit' ? pw.webkit : pw.chromium).launch();
});
after(async () => { await browser?.close(); server?.closeAllConnections?.(); server?.close(); });
beforeEach(() => { asked = []; override = () => undefined; });
async function open(sw = 'block') {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: sw });
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); });
  await ctx.route(/supabase\.co/, (r) => r.abort());
  const page = await ctx.newPage(); page.errs = []; page.on('pageerror', (e) => page.errs.push(e.message));
  return { ctx, page };
}
const CARD = '.decision-card--active';
const B = '?bundle=1#/tree/';

test('opening a consult asks for few files, all from the bundle', async () => {
  const { ctx, page } = await open();
  await page.goto(base + B + 'hip-pain-hub'); await page.waitForSelector(CARD); await page.waitForTimeout(500);
  // 66 = 65 plus the one specialty painting on the consult's first card (Pop-Out look)
  assert.ok(asked.length <= 66, `${asked.length} requests`);
  assert.deepEqual(asked.filter((p) => /^\/(app\.js|components|services|data\/.*\.js)/.test(p)), [], 'no separate module');
  assert.deepEqual(page.errs, []);
  await ctx.close();
});

test('plain-http preview loads the separate files; ?bundle=1 and https load the bundle', async () => {
  const { ctx, page } = await open();
  await page.goto(base + '#/tree/hip-pain-hub'); await page.waitForSelector(CARD);
  assert.ok(asked.includes('/app.js') && !asked.some((p) => /^\/bundle\/(?!start)/.test(p)));
  await ctx.close();
  const run = (loc) => { const added = []; const el = () => ({}); const d = { createElement: el, head: { appendChild: (e) => added.push(e) }, body: { appendChild: (e) => added.push(e) } };
    new Function('window', 'location', 'document', readFileSync(join(DOCS, 'bundle/start.js'), 'utf8'))({}, loc, d); return added.at(-1).src; };
  assert.equal(run({ protocol: 'https:', search: '' }), 'bundle/' + release.entry);
  assert.equal(run({ protocol: 'http:', search: '' }), 'app.js');
});

test('a shared info-page link: closing it leaves Home, not "Loading..."', async () => {
  for (const q of ['', '?bundle=1']) {
    const { ctx, page } = await open();
    await page.goto(base + q + '#/info/dka-stop');
    await page.waitForSelector('#main-content .dashboard', { state: 'attached' });
    assert.equal(await page.locator('#boot-loading').count(), 0);
    assert.ok(await page.locator('.info-modal-panel').isVisible(), 'the page itself is open');
    await page.keyboard.press('Escape'); await page.evaluate(() => document.querySelector('.info-modal-panel .modal-close, .info-modal-panel [aria-label^="Close"]')?.click());
    await page.waitForSelector('.info-modal-panel', { state: 'detached' });
    assert.ok(await page.locator('#main-content .dashboard').isVisible());
    await ctx.close();
  }
});

const ready = (page) => page.evaluate(async (n) => {
  for (let i = 0; i < 300; i++) {
    const c = await caches.open('medkitt-bundle-v1');
    if ((await c.keys()).length >= n && navigator.serviceWorker.controller) return true;
    await new Promise((r) => setTimeout(r, 200));
  }
  return false;
}, 1 + release.preload.length + Object.keys(release.chunks).length - 2);

// WebKit in Playwright does not run service workers.
const SW = { skip: process.env.BUNDLE_ENGINE === 'webkit', timeout: 180000 };

test('after one visit a consult never opened before opens with the server gone; the next launch asks for few files', SW, async () => {
  const { ctx, page } = await open('allow');
  await page.goto(base + B + 'hip-pain-hub'); await page.waitForSelector(CARD);
  assert.ok(await ready(page), 'app files saved');
  await page.waitForTimeout(1500); asked = [];
  await page.reload(); await page.waitForSelector(CARD); await page.waitForTimeout(500);
  assert.deepEqual(asked.filter((p) => /^\/bundle\/(?!start)/.test(p)), [], 'hashed files come from the device');
  assert.ok(asked.filter((p) => p.endsWith('.js')).length <= 8, asked.join(' '));
  override = () => GONE; // every request now fails
  await ctx.setOffline(true);
  const p2 = await ctx.newPage(); await p2.goto(base + B + 'dka'); await p2.waitForSelector(CARD, { timeout: 20000 });
  await ctx.close();
});

test('a newer start.js seen mid-visit is not saved alone: offline still opens the release this device has', SW, async () => {
  const { ctx, page } = await open('allow');
  await page.goto(base + B + 'hip-pain-hub'); await page.waitForSelector(CARD);
  assert.ok(await ready(page));
  await page.waitForTimeout(1500);
  const real = readFileSync(join(DOCS, 'bundle/start.js'), 'utf8'); let served = 0;
  override = (p) => (p === '/bundle/start.js' ? (served++, real + '\n// NEWER') : undefined);
  await page.reload(); await page.waitForSelector(CARD);
  assert.ok(served > 0, 'the newer one was used online');
  const saved = await page.evaluate(async () => (await (await caches.match('bundle/start.js')).text()));
  assert.ok(!saved.includes('// NEWER'));
  await ctx.close();
});

test('a page left open through a deploy can still open a consult it has not opened yet', SW, async () => {
  const { ctx, page } = await open('allow');
  await page.goto(base + B + 'hip-pain-hub'); await page.waitForSelector(CARD);
  assert.ok(await ready(page));
  // Next deploy: new cache name, dka.js renamed; the old name moves to the kept list.
  const old = release.chunks['data/trees/dka.js']; const next = old.replace(/-[a-z0-9]+\.js$/, '-zzzzzzzz.js');
  const swSrc = readFileSync(join(DOCS, 'sw.js'), 'utf8');
  const sw2 = swSrc.replace(/medkitt-v\d+/, 'medkitt-v999999').replace(`  './bundle/${old}',`, `  './bundle/${next}',`).replace('const BUNDLE_KEEP = [', `const BUNDLE_KEEP = [\n  './bundle/${old}',`);
  assert.notEqual(sw2, swSrc); assert.ok(sw2.includes(next) && sw2.includes(old));
  const start2 = readFileSync(join(DOCS, 'bundle/start.js'), 'utf8').replaceAll(old, next);
  const body = readFileSync(join(DOCS, 'bundle', old));
  override = (p) => (p === '/sw.js' ? sw2 : p === '/bundle/start.js' ? start2 : p === `/bundle/${next}` ? body : undefined);
  await page.locator(CARD).click({ position: { x: 16, y: 16 } }); // mid-case: the app must not reload by itself
  await page.evaluate(() => { window.__same = true; });
  asked = [];
  await page.evaluate(() => navigator.serviceWorker.getRegistration().then((r) => r.update()));
  assert.ok(await page.evaluate(async () => {
    for (let i = 0; i < 300; i++) {
      const k = await caches.keys();
      if (k.includes('medkitt-v999999') && k.filter((n) => /^medkitt-v\d/.test(n)).length === 1) return true;
      await new Promise((r) => setTimeout(r, 200));
    }
    return false;
  }), 'the new release took over');
  assert.deepEqual(asked.filter((p) => /^\/bundle\/(?!start)/.test(p)), [`/bundle/${next}`], 'the deploy downloads only the file that changed');
  assert.equal(await page.evaluate(() => window.__same), true, 'not reloaded mid-case');
  override = (p) => (p === `/bundle/${old}` ? null : undefined); // even if the host no longer had it
  await page.evaluate(() => { location.hash = '#/tree/dka'; });
  await page.waitForFunction(() => /ketoacidosis/i.test(document.querySelector('.decision-card--active')?.innerText || ''), null, { timeout: 15000 });
  await ctx.close();
});

// A phone with a complete release; the next release arrives while some files cannot be downloaded.
async function nextRelease({ lose }) {
  const { ctx, page } = await open('allow');
  await page.goto(base + B + 'hip-pain-hub'); await page.waitForSelector(CARD);
  assert.ok(await ready(page)); await page.reload(); await page.waitForSelector(CARD);
  const cur = /medkitt-v\d+/.exec(readFileSync(join(DOCS, 'sw.js'), 'utf8'))[0];
  const old = release.chunks['data/trees/dka.js'], next = old.replace(/-[a-z0-9]+\.js$/, '-zzzzzzzz.js');
  const sw2 = readFileSync(join(DOCS, 'sw.js'), 'utf8').replace(cur, 'medkitt-v999999').replace(`  './bundle/${old}',`, `  './bundle/${next}',`);
  const start2 = readFileSync(join(DOCS, 'bundle/start.js'), 'utf8').replaceAll(old, next), body = readFileSync(join(DOCS, 'bundle', old));
  const files = { '/sw.js': sw2, '/bundle/start.js': start2, [`/bundle/${next}`]: body };
  let lost = 0;
  override = (p) => { if (lose(p, next)) { lost++; return null; } return files[p]; };
  const state = await page.evaluate(async () => {
    const r = await navigator.serviceWorker.getRegistration(); await r.update().catch(() => {});
    const w = r.installing; if (w) await new Promise((res) => { w.onstatechange = () => { if (/activated|redundant/.test(w.state)) res(); }; if (/activated|redundant/.test(w.state)) res(); });
    return { state: w?.state, caches: await caches.keys() };
  }).catch(() => null);
  return { ctx, page, state, cur, lost: () => lost, files };
}
for (const [name, lose] of [['an app file', (p, next) => p === `/bundle/${next}`], ['start.js', (p) => p === '/bundle/start.js']]) {
  test(`an update that cannot save ${name} leaves the working offline copy in charge, and a later try succeeds`, SW, async () => {
    const r = await nextRelease({ lose });
    assert.ok(r.lost() >= 2, 'it was refused, twice');
    assert.equal(r.state.state, 'redundant'); assert.ok(r.state.caches.includes(r.cur));
    override = () => GONE; await r.ctx.setOffline(true);
    const p2 = await r.ctx.newPage(); await p2.goto(base + B + 'dka'); await p2.waitForSelector(CARD, { timeout: 20000 }); await p2.close();
    await r.page.locator(CARD).click({ position: { x: 16, y: 16 } }); // a touch first: reconnecting checks for the update, and a fresh untouched page would reload itself mid-click
    await r.ctx.setOffline(false); override = (p) => r.files[p];
    assert.ok(await r.page.evaluate(async () => { (await navigator.serviceWorker.getRegistration()).update(); for (let i = 0; i < 200; i++) { const k = await caches.keys(); if (k.includes('medkitt-v999999') && k.filter((n) => /^medkitt-v\d/.test(n)).length === 1) return true; await new Promise((s) => setTimeout(s, 200)); } return false; }));
    await r.ctx.close();
  });
}

test('Calciphylaxis atlas opens offline before the first lesion visit', SW, async () => {
  const { ctx, page } = await open('allow');
  try {
    await page.goto(base + B + 'hip-pain-hub');
    await page.waitForSelector(CARD);
    assert.ok(await ready(page));
    // Let the installed worker control a full launch before disconnecting.
    await page.reload();
    await page.waitForSelector(CARD);
    await page.waitForFunction(async () => (await Promise.all([
      'purpura', 'erythema', 'eschar'
    ].map(name => caches.match('./assets/calciphylaxis/' + name + '.png')))).every(Boolean));
    override = () => GONE;
    await ctx.setOffline(true);
    const offline = await ctx.newPage();
    await offline.goto(base + B + 'calciphylaxis/node/calciphylaxis-lesions');
    await offline.waitForSelector(CARD);
    const images = offline.locator('img[src*="assets/calciphylaxis/"]');
    assert.equal(await images.count(), 3);
    for (const img of await images.all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(el => el.decode());
      assert.ok(await img.evaluate(el => el.naturalWidth > 550));
    }
  } finally {
    await ctx.close();
  }
});
