// Pipe tables drawn as real tables by renderBodyText / drawPipeTables, on real Chromium against docs/. Run: node --test scripts/pipe-tables.dom.test.mjs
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



const DKA = '**2024 Consensus Criteria (ADA/EASD/JBDS):**\n\n| Severity | pH | HCO3 (mEq/L) | BOHB (mmol/L) | Altered Mental Status? |\n|----------|-----|-----|-----|-----|\n| **Mild** | 7.25-7.30 | 15-18 | 3-4 | No |\n| **Moderate** | 7.00-7.24 | 10-14 | 4-6 | Variable |\n| **Severe** | <7.00 | <10 | >6 | Often yes |\n\n**Severe DKA pathway:** pH <7.0 or HCO3 <10 requires ICU admission.';
const DKA_ROWS = [
  ['Severity', 'pH', 'HCO3 (mEq/L)', 'BOHB (mmol/L)', 'Altered Mental Status?'],
  ['Mild', '7.25-7.30', '15-18', '3-4', 'No'],
  ['Moderate', '7.00-7.24', '10-14', '4-6', 'Variable'],
  ['Severe', '<7.00', '<10', '>6', 'Often yes'],
];
const TWO = '| Pre-meal Glucose | Extra Dose |\n|-----------------|------------|\n| 150-199 | +1 U |\n| 200-249 | +2 U |\n| >350 | +5 U, notify MD |';
const TWO_ROWS = [['Pre-meal Glucose', 'Extra Dose'], ['150-199', '+1 U'], ['200-249', '+2 U'], ['>350', '+5 U, notify MD']];
const UNEVEN = '| Score | Recommendation |\n|---|---|\n| 0 | Discharge |\n| 1 |';
const ONECOL = '| Low-Risk Factor |\n|---|\n| Simple rear-end collision |';
const LONE = '| <30°C | WITHHOLD all vasopressors and antiarrhythmics |';
const RICH = '| Drug | Note |\n|---|---|\n| **Bold** drug | See [the label](#/tree/x) now |';

async function open(w = 390) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html');
  await page.waitForTimeout(500);
  await page.evaluate(async () => {
    const m = await import('./components/text-renderer.js');
    const pt = await import('./components/pipe-tables.js');
    window.__rb = m.renderBodyText; window.__dpt = pt.drawPipeTables;
    const host = document.createElement('div'); host.id = 'host'; host.style.cssText = 'padding:0 26px;max-width:100%';
    document.body.innerHTML = ''; document.body.appendChild(host);
  });
  return { ctx, page, errs };
}
const render = (page, text) => page.evaluate((t) => { const c = document.createElement('div'); document.getElementById('host').appendChild(c); window.__rb(c, t); window.__lastIdx = [...document.getElementById('host').children].indexOf(c); return c.outerHTML; }, text);
const rows = (page, sel = '.pipe-table') => page.evaluate((s) => [...document.querySelectorAll(s + ' tr')].map((tr) => [...tr.children].map((c) => c.textContent)), sel);

test('DKA 5-column and 2-column tables become real tables with exact cells', async () => {
  const { ctx, page, errs } = await open();
  await render(page, DKA);
  await render(page, TWO);
  const tbls = await page.$$eval('.pipe-table', (ts) => ts.map((t) => ({ rows: [...t.querySelectorAll('tr')].map((tr) => [...tr.children].map((c) => c.textContent)), cols: t.dataset.cols, label: t.querySelector('[role=region]').getAttribute('aria-label') })));
  assert.equal(tbls.length, 2);
  assert.deepEqual(tbls[0].rows, DKA_ROWS);
  assert.deepEqual(tbls[1].rows, TWO_ROWS);
  assert.equal(tbls[0].cols, '5');
  assert.equal(tbls[0].label, DKA_ROWS[0].join(', '));
  const left = await page.$$eval('#host p', (ps) => ps.map((p) => p.textContent));
  assert.ok(!left.some((t) => t.startsWith('|') || /^\|?\s*-{2,}/.test(t)), 'no pipe paragraphs left');
  assert.ok(left.some((t) => t.startsWith('Severe DKA pathway')), 'prose kept');
  assert.equal(await page.$$eval('.pipe-table tbody tr', (r) => r.length), 6, 'body rows');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('malformed tables, one column and a lone pipe line stay paragraphs exactly', async () => {
  const { ctx, page } = await open();
  for (const [text, lines] of [[UNEVEN, UNEVEN.split('\n')], [ONECOL, ONECOL.split('\n')], [LONE, [LONE]]]) {
    const html = await render(page, text);
    const ps = await page.evaluate((i) => [...document.getElementById('host').children[i].children].map((e) => e.tagName + ':' + e.textContent), await page.evaluate(() => window.__lastIdx));
    assert.deepEqual(ps, lines.map((l) => 'P:' + l.trim()), html);
  }
  assert.equal(await page.$$eval('.pipe-table', (t) => t.length), 0);
  await ctx.close();
});

test('bold and link nodes (the app\'s own link button) are moved into the cell', async () => {
  const { ctx, page } = await open();
  await render(page, RICH);
  const r = await page.evaluate(() => {
    const tds = [...document.querySelectorAll('.pipe-table tbody td')];
    return { strong: tds[0].querySelector('strong')?.textContent, a: tds[1].querySelector('a, button.body-inline-link')?.textContent, id: tds[1].querySelector('button.body-inline-link')?.getAttribute('data-link-id'), cells: tds.map((t) => t.textContent) };
  });
  assert.equal(r.strong, 'Bold');
  assert.equal(r.a, 'the label');
  assert.equal(r.id, 'x');
  assert.deepEqual(r.cells, ['Bold drug', 'See the label now']);
  await ctx.close();
});

test('5-column table at 390px: no horizontal overflow, grid mode', async () => {
  const { ctx, page } = await open(390);
  await render(page, DKA);
  await page.waitForFunction(() => document.querySelector('.pipe-table')?.dataset.mode);
  const m = await page.evaluate(() => ({ mode: document.querySelector('.pipe-table').dataset.mode, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, r: document.querySelector('.pipe-table').getBoundingClientRect() }));
  assert.equal(m.mode, 'grid');
  assert.ok(m.sw <= m.cw, `scrollWidth ${m.sw} > ${m.cw}`);
  assert.ok(m.r.left >= 0 && m.r.right <= m.cw);
  await ctx.close();
});

test('drawPipeTables is idempotent', async () => {
  const { ctx, page } = await open();
  await render(page, DKA);
  await page.waitForFunction(() => document.querySelector('.pipe-table')?.dataset.mode);
  const before = await page.evaluate(() => document.getElementById('host').innerHTML);
  await page.evaluate(() => { const h = document.getElementById('host'); window.__dpt(h); window.__dpt(h); window.__dpt(h.firstElementChild); });
  assert.equal(await page.evaluate(() => document.getElementById('host').innerHTML), before);
  assert.equal(await page.$$eval('.pipe-table', (t) => t.length), 1);
  await ctx.close();
});

test('a card rendered before it is attached (as decision cards are) still gets its table, laid out once attached', async () => {
  const { ctx, page } = await open(390);
  await page.evaluate((t) => { const c = document.createElement('div'); window.__rb(c, t); window.__detached = c; }, DKA);
  assert.equal(await page.evaluate(() => window.__detached.querySelectorAll('.pipe-table').length), 1, 'converted while detached');
  await page.evaluate(() => document.getElementById('host').appendChild(window.__detached));
  await page.waitForFunction(() => document.querySelector('.pipe-table')?.dataset.mode);
  assert.equal(await page.evaluate(() => document.querySelector('.pipe-table').dataset.mode), 'grid');
  assert.deepEqual(await rows(page), DKA_ROWS);
  await ctx.close();
});

test('a plate that bleeds into wide padding raises no window error (no ResizeObserver loop)', async () => {
  const { ctx, page } = await open(390);
  await page.evaluate(() => { window.__winErrs = []; window.addEventListener('error', (e) => window.__winErrs.push(String(e.message))); document.getElementById('host').style.padding = '0 60px'; });
  await render(page, DKA);
  await page.waitForFunction(() => document.querySelector('.pipe-table')?.dataset.mode);
  await page.waitForTimeout(400);
  const r = await page.evaluate(() => ({ bleed: parseFloat(document.querySelector('.pipe-table').style.getPropertyValue('--bleed')), errs: window.__winErrs }));
  assert.ok(r.bleed > 0, `expected a bleed, got ${r.bleed}`);
  assert.deepEqual(r.errs, []);
  await ctx.close();
});
