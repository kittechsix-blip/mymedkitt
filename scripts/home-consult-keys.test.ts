// Home Your consults: one block of up to six raised keys replaces the Recent and Most used shelves.
// Real Chromium against the compiled docs/. Run: node --test scripts/home-consult-keys.test.ts
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS = fileURLToPath(new URL('../docs/', import.meta.url));
const req = createRequire(import.meta.url);
let chromium: any;
for (const from of [null, process.env.PLAYWRIGHT_PATH, '/Users/kittechsix/Developer/myMedKitt/package.json']) {
  try { ({ chromium } = from ? createRequire(from.endsWith('.json') ? from : from + '/package.json')('playwright') : req('playwright')); break; } catch { /* next */ }
}
assert.ok(chromium, 'playwright not found');

const MIME: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
let server: http.Server, base: string, browser: any;
before(async () => {
  server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url!, 'http://x').pathname);
    if (p === '/sw.js') { rs.writeHead(404); return rs.end(); }
    const f = normalize(join(DOCS, p.endsWith('/') ? p + 'index.html' : p));
    if (!f.startsWith(DOCS)) { rs.writeHead(403); return rs.end(); }
    try { const b = await readFile(f); rs.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream' }); rs.end(b); }
    catch { rs.writeHead(404); rs.end(); }
  });
  await new Promise<void>(r => server.listen(0, '127.0.0.1', () => r()));
  base = `http://127.0.0.1:${(server.address() as any).port}/`;
  browser = await chromium.launch({ headless: true });
});
after(async () => { await browser?.close(); server?.close(); });

const TITLES: Record<string, string> = { dka: 'Diabetic Ketoacidosis', stroke: 'Acute Ischemic Stroke', anaphylaxis: 'Anaphylaxis Management', sepsis: 'Sepsis Management', 'pe-treatment': 'PE Treatment', 'status-epilepticus': 'Status Epilepticus', 'afib-rvr': 'A-Fib RVR' };

async function home(seed: boolean | 'blank', width = 390) {
  const ctx = await browser.newContext({ viewport: { width, height: 780 }, serviceWorkers: 'block' });
  await ctx.addInitScript((a: { seed: boolean | 'blank'; t: Record<string, string> }) => {
    localStorage.setItem('medkitt-legal-acknowledged', 'true');
    localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString());
    localStorage.setItem('medkitt-banner-dismissed', 'true');
    if (!a.seed) return;
    if (a.seed === 'blank') {
      localStorage.setItem('mymedkitt_recents', JSON.stringify([{ id: 'dka', title: '', timestamp: Date.now() }, { id: 'sepsis', title: '  ', timestamp: Date.now() }]));
      localStorage.setItem('mymedkitt_pins', JSON.stringify([{ id: 'stroke', title: '', pinnedAt: Date.now() }]));
      const c: Record<string, unknown> = {};
      for (const id of ['sepsis', 'anaphylaxis', 'afib-rvr']) c[id] = { n: 4, categoryId: 'emergency-medicine', last: Date.now() };
      localStorage.setItem('mymedkitt_open_counts', JSON.stringify(c));
      return;
    }
    const now = Date.now();
    const recent = [['dka', 'endocrine'], ['stroke', 'neurology'], ['anaphylaxis'], ['sepsis'], ['pe-treatment'], ['status-epilepticus']];
    localStorage.setItem('mymedkitt_recents', JSON.stringify(recent.map(([id, categoryId], i) => ({ id, title: a.t[id], ...(categoryId ? { categoryId } : {}), timestamp: now - i * 60000 }))));
    const counts: Record<string, unknown> = {};
    for (const [id, n] of [['dka', 9], ['sepsis', 7], ['anaphylaxis', 5], ['afib-rvr', 4]] as [string, number][]) counts[id] = { n, title: a.t[id], categoryId: 'emergency-medicine', last: now };
    localStorage.setItem('mymedkitt_open_counts', JSON.stringify(counts));
    localStorage.setItem('mymedkitt_pins', JSON.stringify(['stroke', 'afib-rvr'].map((id, i) => ({ id, title: a.t[id], categoryId: 'emergency-medicine', pinnedAt: now - i * 1000 }))));
  }, { seed, t: TITLES });
  const page = await ctx.newPage();
  const errs: string[] = [];
  page.on('pageerror', (e: unknown) => errs.push(String(e)));
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('.dashboard-categories .category-card-v2');
  return { page, ctx, errs };
}

const keyInfo = (page: any) => page.evaluate(() => [...document.querySelectorAll('.dashboard-consult-keys__key')].map(k => {
  const t = k.querySelector('.dashboard-consult-keys__title') as HTMLElement;
  return { text: t.textContent, aria: k.getAttribute('aria-label'), pinned: k.hasAttribute('data-pinned'), h: k.getBoundingClientRect().height, clipped: t.scrollWidth > t.clientWidth || t.scrollHeight > t.clientHeight + 1, href: k.getAttribute('href') };
}));

const toggleState = (page: any) => page.evaluate(() => ({
  n: document.querySelectorAll('.dashboard-consult-keys__key').length,
  hasLast: [...document.querySelectorAll('.dashboard-consult-keys__title')].some(t => t.textContent === 'Status Epilepticus'),
  text: document.querySelector('.dashboard-consult-keys__more')!.textContent,
  expanded: document.querySelector('.dashboard-consult-keys__more')!.getAttribute('aria-expanded'),
  focus: document.activeElement?.classList.contains('dashboard-consult-keys__more'),
}));

test('block: replaces the shelves, six keys, pinned first, whole titles', async () => {
  const { page, ctx, errs } = await home(true);
  const r = await page.evaluate(() => ({
    shelves: document.querySelectorAll('.dashboard-shelves, .dashboard-shelf').length,
    blocks: document.querySelectorAll('.dashboard > .dashboard-consult-keys').length,
    label: document.querySelector('.dashboard-consult-keys h2')?.textContent,
    more: document.querySelector('.dashboard-consult-keys__more')?.textContent,
    expanded: document.querySelector('.dashboard-consult-keys__more')?.getAttribute('aria-expanded'),
  }));
  assert.equal(r.shelves, 0);
  assert.equal(r.blocks, 1);
  assert.equal(r.label, 'Your consults');
  assert.equal(r.more, 'Show all 7');
  assert.equal(r.expanded, 'false');
  const keys = await keyInfo(page);
  assert.deepEqual(keys.map((k: any) => k.text), ['Acute Ischemic Stroke', 'A-Fib RVR', 'Diabetic Ketoacidosis', 'Anaphylaxis Management', 'Sepsis Management', 'PE Treatment']);
  assert.deepEqual(keys.map((k: any) => k.pinned), [true, true, false, false, false, false]);
  for (const k of keys) {
    assert.equal(k.aria, k.text + (k.pinned ? ', pinned' : ''));
    assert.ok(k.h >= 49.99, 'height ' + k.h); // sub-pixel float from layout; min-height is 50px
    assert.ok(!k.clipped, 'clipped ' + k.text);
  }
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('Show all: seven keys in place, focus stays on the toggle, Show fewer goes back', async () => {
  const { page, ctx } = await home(true);
  await page.click('.dashboard-consult-keys__more');
  assert.deepEqual(await toggleState(page), { n: 7, hasLast: true, text: 'Show fewer', expanded: 'true', focus: true });
  assert.ok((await keyInfo(page)).every((k: any) => !k.clipped));
  await page.click('.dashboard-consult-keys__more');
  assert.deepEqual(await toggleState(page), { n: 6, hasLast: false, text: 'Show all 7', expanded: 'false', focus: true });
  await ctx.close();
});

test('no horizontal page scroll at 390 and 320, titles not clipped', async () => {
  for (const w of [390, 320]) {
    const { page, ctx } = await home(true, w);
    await page.click('.dashboard-consult-keys__more');
    const sw = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    assert.ok(sw[0] <= sw[1], 'horizontal scroll at ' + w);
    assert.ok((await keyInfo(page)).every((k: any) => !k.clipped && k.h >= 49.99), 'clipped at ' + w);
    await ctx.close();
  }
});

test('tapping a key opens that consult', async () => {
  const { page, ctx } = await home(true);
  await page.click('.dashboard-consult-keys__key:has-text("Diabetic Ketoacidosis")');
  await page.waitForFunction(() => location.hash === '#/tree/dka');
  await ctx.close();
});

test('no history: no block at all', async () => {
  const { page, ctx } = await home(false);
  const n = await page.evaluate(() => document.querySelectorAll('.dashboard-consult-keys, .dashboard-shelves').length);
  assert.equal(n, 0);
  await ctx.close();
});

test('every saved title blank: no Your consults heading, no block', async () => {
  const { page, ctx, errs } = await home('blank');
  const n = await page.evaluate(() => document.querySelectorAll('.dashboard-consult-keys, .dashboard-consult-keys__label, .dashboard-shelves').length);
  assert.equal(n, 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});
