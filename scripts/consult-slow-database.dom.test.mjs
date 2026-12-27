// Weak wifi: a consult that is read from the database first must still open when the database is slow or silent.
// Real Chromium against docs/. Every database request is answered inside this test; nothing reaches the live one.
// Run: node --test scripts/consult-slow-database.dom.test.mjs
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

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

const DB = 'DATABASE COPY';
const ROWS = {
  decision_nodes: [{ id: 'stemi-start', tree_id: 'stemi', type: 'info', module: 1, title: DB, body: 'Text from the database.', sort_order: 0 }],
  tree_citations: [{ tree_id: 'stemi', num: 1, text: 'Database reference.' }],
  decision_trees: [{ id: 'stemi', title: 'STEMI', subtitle: '', version: '1', node_count: 1, entry_node_id: 'stemi-start', module_labels: ['Start'] }],
};

// delay(table): milliseconds before the reply, or null for a request that is never answered.
async function start(delay) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  const net = { delay };
  await ctx.route(/supabase\.co/, async (route) => {
    const table = new URL(route.request().url()).pathname.split('/').pop();
    const ms = net.delay(table);
    if (ms === null) return;
    await new Promise(r => setTimeout(r, ms));
    await route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(ROWS[table] ?? []) }).catch(() => {});
  });
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  return { ctx, net, page: await ctx.newPage() };
}
const card = (page) => page.locator('.decision-card--active');
/** Open the consult and return how long the first card took. */
async function open(page, reload = false) {
  const t = Date.now();
  if (reload) await page.reload(); else await page.goto(base + 'app.html#/tree/stemi');
  await card(page).waitFor({ timeout: 12000 });
  return Date.now() - t;
}
const bundledTitle = (page) => page.evaluate(async () => (await import('./data/trees/stemi.js')).STEMI_NODES[0].title);
async function assertBundled(page) {
  const text = await card(page).textContent();
  assert.ok(!text.includes(DB), 'database text on screen');
  assert.ok(text.includes(await bundledTitle(page)), `expected the app's own first card, got: ${text.slice(0, 120)}`);
}
const assertAboutFourSeconds = (ms) => assert.ok(ms >= 3500 && ms < 7000, `consult showed after ${ms} ms, expected about 4000`);

test('no reply, first open: the app\'s own copy shows after about 4 s', async () => {
  const { ctx, page } = await start(() => null);
  try { assertAboutFourSeconds(await open(page)); await assertBundled(page); } finally { await ctx.close(); }
});

test('no reply, opened before (saved copy on the device): still about 4 s in total, not 4 s twice', async () => {
  const { ctx, net, page } = await start(() => 0);
  try {
    await open(page);
    await page.waitForTimeout(500); // the copy is being saved
    const saved = await page.evaluate(() => new Promise((done) => {
      const rq = indexedDB.open('medkitt-cache');
      rq.onsuccess = () => { const all = rq.result.transaction('decision_nodes').objectStore('decision_nodes').getAll(); all.onsuccess = () => done(all.result.length); };
    }));
    assert.equal(saved, 1, 'the first open saved a copy');
    net.delay = () => null;
    assertAboutFourSeconds(await open(page, true));
    await assertBundled(page);
  } finally { await ctx.close(); }
});

test('reply at 14 s: the app\'s own copy shows first and the late reply leaves the screen alone', async () => {
  const { ctx, page } = await start(() => 14000);
  try {
    assertAboutFourSeconds(await open(page));
    await assertBundled(page);
    const before = await card(page).textContent();
    await page.waitForTimeout(12000);
    assert.equal(await card(page).textContent(), before);
  } finally { await ctx.close(); }
});

test('references never arrive: no half database, half missing consult', async () => {
  const { ctx, page } = await start((table) => table === 'tree_citations' ? null : 0);
  try { assertAboutFourSeconds(await open(page)); await assertBundled(page); } finally { await ctx.close(); }
});

test('normal fast reply: the database text is used', async () => {
  const { ctx, page } = await start(() => 50);
  try {
    assert.ok(await open(page) < 3500);
    assert.ok((await card(page).textContent()).includes(DB));
  } finally { await ctx.close(); }
});
