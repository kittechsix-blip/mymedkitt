// Drug window Monitoring sheet (r07): components/drug-monitoring.js on real Chromium against docs/. Run: node --test scripts/drug-monitoring.dom.test.mjs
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

async function open(width = 390, height = 780) {
  const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html');
  await page.waitForTimeout(500);
  await page.evaluate(async () => {
    const ds = await import('./services/drug-service.js');
    await ds.initDrugs();
    const m = await import('./components/drug-store.js');
    window.__show = m.showDrugModal; window.__all = ds.getAllDrugs;
  });
  return { ctx, page, errs };
}
const show = (page, id) => page.evaluate((i) => window.__show(i), id);
const SRC = (page, id) => page.evaluate((i) => window.__all().find((d) => d.id === i).monitoring, id);
const sheet = (page) => page.evaluate(() => {
  const h = [...document.querySelectorAll('.drug-window .info-page-section-heading')].find((x) => x.textContent === 'Monitoring');
  const p = h?.parentElement.querySelector(':scope > p.info-page-text');
  if (!p) return null;
  const head = p.querySelector(':scope > .mon-head');
  const body = [...p.children].filter((c) => c !== head);
  const r = p.getBoundingClientRect();
  return {
    mon: p.dataset.mon, text: body.map((c) => c.textContent).join(''), role: p.getAttribute('role'), two: p.classList.contains('mon-sheet--two'),
    heads: head ? [...head.querySelectorAll('[role=columnheader]')].map((c) => c.textContent) : [],
    whens: [...p.querySelectorAll('.mon-when')].map((c) => c.textContent.trim()),
    cells: p.querySelectorAll('.mon-what[role=cell]').length, rows: p.querySelectorAll('.mon-row[role=row]').length,
    overflow: p.scrollWidth > p.clientWidth + 1 || r.right > innerWidth + 1, pseudo: getComputedStyle(p, '::before').content,
  };
});

test('sodium bicarbonate: fires with a right column, body text equals the source', async () => {
  const { ctx, page, errs } = await open();
  assert.equal(await show(page, 'sodium-bicarbonate'), true);
  const s = await sheet(page);
  assert.equal(s.mon, 'fired'); assert.equal(s.role, 'table'); assert.ok(s.two);
  assert.equal(s.text, await SRC(page, 'sodium-bicarbonate'));
  assert.ok(s.whens.some((w) => /^q1-2h/.test(w)), JSON.stringify(s.whens));
  assert.equal(s.cells, s.rows); assert.ok(s.rows >= 4);
  assert.deepEqual(errs, []); await ctx.close();
});

test('header is real text (not CSS content)', async () => {
  const { ctx, page, errs } = await open();
  await show(page, 'sodium-bicarbonate');
  const s = await sheet(page);
  assert.deepEqual(s.heads, ['What to check', 'When or target']);
  assert.ok(s.pseudo === 'none' || s.pseudo === 'normal', 'no ::before content: ' + s.pseudo);
  await show(page, 'norepinephrine');
  const n = await sheet(page);
  assert.ok(n.heads[0] === 'What to check');
  assert.deepEqual(errs, []); await ctx.close();
});

test('norepinephrine shows the MAP target in the right column', async () => {
  const { ctx, page, errs } = await open();
  await show(page, 'norepinephrine');
  const s = await sheet(page);
  assert.equal(s.mon, 'fired'); assert.ok(s.whens.some((w) => w.startsWith('\u226565 mmHg')), JSON.stringify(s.whens));
  assert.equal(s.text, await SRC(page, 'norepinephrine'));
  assert.deepEqual(errs, []); await ctx.close();
});

test('ufh, insulin regular, deferoxamine render without breaking and keep their text', async () => {
  const { ctx, page, errs } = await open();
  for (const id of ['ufh', 'insulin-regular', 'deferoxamine']) {
    assert.equal(await show(page, id), true, id);
    const s = await sheet(page);
    assert.ok(s && (s.mon === 'fired' || s.mon === 'declined'), id + ' ' + JSON.stringify(s));
    if (s.mon === 'fired') assert.equal(s.text, await SRC(page, id), id);
    else assert.equal(await page.evaluate(() => [...document.querySelectorAll('.drug-window .info-page-section-heading')].find((x) => x.textContent === 'Monitoring').parentElement.querySelector('p').textContent), await SRC(page, id));
  }
  assert.deepEqual(errs, []); await ctx.close();
});

test('no horizontal overflow of the sheet at 390 wide, every drug opened', async () => {
  const { ctx, page, errs } = await open(390, 780);
  const ids = await page.evaluate(() => window.__all().filter((d) => d.monitoring).map((d) => d.id));
  assert.ok(ids.length > 100);
  const bad = [];
  for (const id of ids) {
    await show(page, id);
    const s = await sheet(page);
    if (!s) { bad.push(id + ' none'); continue; }
    if (s.overflow) bad.push(id + ' overflow');
    if (s.mon === 'fired' && s.text !== await SRC(page, id)) bad.push(id + ' text');
    await page.evaluate(() => document.querySelectorAll('.drug-window, .drug-overlay').forEach((o) => (o.closest('.modal-overlay, .drug-overlay') || o).remove()));
  }
  assert.deepEqual(bad, []); assert.deepEqual(errs, []); await ctx.close();
});
