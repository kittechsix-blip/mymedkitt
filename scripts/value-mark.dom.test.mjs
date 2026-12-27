// Value marks: the "your patient" plate drawn on a number-band decision step (real Chromium against docs/). Run: node --test scripts/value-mark.dom.test.mjs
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





const fact = (value, unit, at, extra = {}) => ({ value, unit, at, source: 'typed', ...extra });
const SPECS = {
  dig: { treeId: 'digoxin-toxicity', start: 'dig-start', node: 'dig-risk-strat', title: 'Digoxin Toxicity' },
  na: { treeId: 'sodium', start: 'na-start', node: 'na-start', title: 'Sodium Disorders', answers: { 'na-seed': 'seeded so the slot is listed' } },
  sev: { treeId: 'potassium', start: 'k-start', node: 'k-hyper-severity', title: 'Potassium Disorders', history: ['k-start', 'k-hyper-ecg'] },
  hop: { treeId: 'hop-killers', start: 'hop-start', node: 'hop-acidosis-intro', title: 'HOP Killers', history: [] },
};
function seedDoc(spec, facts) {
  const t = Date.now();
  const hist = spec.history ?? [spec.start];
  const slot = { id: 'cseed00t03', colour: 0, touchedAt: t, session: { treeId: spec.treeId, currentNodeId: spec.node, history: hist.filter((h) => h !== spec.node), answers: spec.answers ?? {}, startedAt: t - 30000 }, startNodeId: spec.start, title: spec.title };
  if (facts) slot.facts = facts;
  return { v: 1, slots: [slot], closed: [] };
}
async function open(spec, facts, viewport = { width: 390, height: 780 }) {
  const ctx = await browser.newContext({ viewport, serviceWorkers: 'block', hasTouch: viewport.width < 600, isMobile: viewport.width < 600 });
  await noLiveDb(ctx);
  await ctx.addInitScript((d) => {
    if (sessionStorage.getItem('test-seeded')) return;
    sessionStorage.setItem('test-seeded', '1');
    localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true');
    localStorage.setItem('mymedkitt_open_consults', JSON.stringify(d));
  }, seedDoc(spec, facts));
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !/Service worker registration failed|sw\.js/.test(m.text())) errs.push(m.text()); });
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('.dashboard-hero-search__input');
  await page.waitForTimeout(1500);
  await page.locator('.open-consult-row').first().click();
  await page.waitForSelector(`.decision-card--active[data-node-id="${spec.node}"]`);
  await page.waitForTimeout(600);
  return { ctx, page, errs };
}
const snap = (page, node) => page.evaluate((node) => {
  const card = document.querySelector(`.decision-card--active[data-node-id="${node}"]`);
  const btns = Array.from(card.querySelectorAll(':scope > .decision-card__options > .btn-3d'));
  const plates = Array.from(card.querySelectorAll('[data-rsi-t03]'));
  return {
    html: btns.map((b) => b.outerHTML),
    plates: plates.map((p) => p.textContent.replace(/\s+/g, ' ').trim()),
    before: plates.map((p) => (p.nextElementSibling ? btns.indexOf(p.nextElementSibling) : -2)),
    lit: card.querySelectorAll('.rsi-t03-lit').length,
    sw: document.documentElement.scrollWidth, iw: innerWidth,
  };
}, node);
const NOW = () => Date.now();

test('K 5.2 on Digoxin Risk Stratification: one plate before the K+ 5.0-5.5 key, every key byte-identical to the no-number copy', async () => {
  const plain = await open(SPECS.dig, null); const base0 = await snap(plain.page, 'dig-risk-strat'); await plain.ctx.close();
  assert.deepEqual(base0.plates, [], 'no number, no plate');
  const { ctx, page, errs } = await open(SPECS.dig, { k: fact(5.2, 'mEq/L', NOW(), { shown: '5.2' }) });
  const s = await snap(page, 'dig-risk-strat');
  assert.deepEqual(s.plates, ['your patient: K 5.2 mEq/L']);
  assert.deepEqual(s.before, [1]);
  assert.match(await page.locator('.rsi-t03').evaluate((p) => p.nextElementSibling.textContent), /5\.0-5\.5/);
  assert.deepEqual(s.html, base0.html, 'option buttons unchanged');
  assert.equal(await page.locator('.rsi-t03').getAttribute('role'), 'note');
  assert.equal(await page.locator('.rsi-t03 button, .rsi-t03 a, .rsi-t03 input').count(), 0);
  assert.ok(s.sw <= s.iw, 'no sideways scroll');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('K 6.1, K 4.0 and the shared edges 5.0 / 5.5 land on exactly one key; an aged number says so', async () => {
  for (const [v, idx] of [[4.0, 0], [5.0, 1], [5.5, 1], [6.1, 2]]) {
    const { ctx, page } = await open(SPECS.dig, { k: fact(v, 'mEq/L', NOW(), { shown: String(v.toFixed(1)) }) });
    assert.deepEqual((await snap(page, 'dig-risk-strat')).before, [idx], 'K ' + v);
    await ctx.close();
  }
  const { ctx, page } = await open(SPECS.dig, { k: fact(5.2, 'mEq/L', NOW() - 2 * 3600e3, { shown: '5.2' }) });
  assert.deepEqual((await snap(page, 'dig-risk-strat')).plates, ['your patient: K 5.2 mEq/L typed 2 h ago']);
  await ctx.close();
});

test('Na 128 puts the plate before Hyponatremia; Na 140 and a 7 h old K draw nothing', async () => {
  const a = await open(SPECS.na, { na: fact(128, 'mEq/L', NOW(), { shown: '128' }) });
  const s = await snap(a.page, 'na-start'); assert.deepEqual(s.plates, ['your patient: Na 128 mEq/L']); assert.deepEqual(s.before, [0]); await a.ctx.close();
  const b = await open(SPECS.na, { na: fact(140, 'mEq/L', NOW(), { shown: '140' }) });
  assert.deepEqual((await snap(b.page, 'na-start')).plates, []); await b.ctx.close();
  const c = await open(SPECS.dig, { k: fact(5.2, 'mEq/L', NOW() - 7 * 3600e3, { shown: '5.2' }) });
  assert.deepEqual((await snap(c.page, 'dig-risk-strat')).plates, [], 'older than 6 h'); await c.ctx.close();
  const d = await open(SPECS.dig, { k: fact(5.2, 'mmol/L', NOW(), { shown: '5.2' }) });
  assert.deepEqual((await snap(d.page, 'dig-risk-strat')).plates, [], 'unit differs'); await d.ctx.close();
});

test('Potassium Hyperkalemia Severity never shows a plate, even with K 6.8', async () => {
  const { ctx, page } = await open(SPECS.sev, { k: fact(6.8, 'mEq/L', NOW(), { shown: '6.8' }) });
  assert.deepEqual((await snap(page, 'k-hyper-severity')).plates, []);
  await ctx.close();
});

// A content edit can turn any step into clean number ranges. Rewrites this step's keys that way, then makes the app redraw its marks.
const CLEAN = ['K+ ≤ 6.5 mEq/L', 'K+ > 6.5 mEq/L'];
async function rewriteAsRanges(page, node) {
  await page.evaluate(({ node, CLEAN }) => {
    const btns = Array.from(document.querySelectorAll(`.decision-card--active[data-node-id="${node}"] > .decision-card__options > .btn-3d`));
    btns.forEach((b, i) => {
      if (i >= CLEAN.length) { b.remove(); return; }
      b.querySelector('.option-label').textContent = CLEAN[i];
      const d = b.querySelector('.decision-card__option-desc'); if (d) d.textContent = '';
    });
  }, { node, CLEAN });
  await page.locator('.patient-strip__fact', { hasText: 'K 6.8' }).tap();
  await page.waitForTimeout(200);
  await page.locator('.patient-strip__undo').tap();
  await page.waitForTimeout(200);
}
test('a step that is not on the approved list never shows a plate, even when its keys become clean number ranges', async () => {
  const facts = () => ({ k: fact(6.8, 'mEq/L', NOW(), { shown: '6.8' }), age: fact(68, 'y', NOW()) });
  // the same rewrite on an approved step does draw: proves the rewrite is readable and the redraw ran
  const ok = await open(SPECS.dig, facts()); await rewriteAsRanges(ok.page, 'dig-risk-strat');
  assert.deepEqual((await snap(ok.page, 'dig-risk-strat')).before, [1]); await ok.ctx.close();
  const no = await open(SPECS.sev, facts()); await rewriteAsRanges(no.page, 'k-hyper-severity');
  assert.deepEqual((await snap(no.page, 'k-hyper-severity')).plates, []); await no.ctx.close();
});

test('removing K from the patient strip removes the plate; Undo brings it back; the cards are not rebuilt', async () => {
  const { ctx, page, errs } = await open(SPECS.dig, { k: fact(5.2, 'mEq/L', NOW(), { shown: '5.2' }), age: fact(68, 'y', NOW()) });
  await page.evaluate(() => { document.querySelector('.decision-card--active[data-node-id="dig-risk-strat"]').__mark = 1; });
  assert.equal(await page.locator('.rsi-t03').count(), 1);
  await page.locator('.patient-strip__fact', { hasText: 'K 5.2' }).tap();
  await page.waitForTimeout(200);
  assert.equal(await page.locator('.rsi-t03').count(), 0);
  assert.equal(await page.evaluate(() => document.querySelector('.decision-card--active[data-node-id="dig-risk-strat"]').__mark), 1, 'same card element');
  await page.locator('.patient-strip__undo').tap();
  await page.waitForTimeout(200);
  assert.equal(await page.locator('.rsi-t03').count(), 1);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('HOP Killers pH scale: pH 7.1 lights the 7.1-7.2 band, pH 7.2 draws nothing', async () => {
  const a = await open(SPECS.hop, { ph: fact(7.1, '', NOW(), { shown: '7.10' }) });
  const s = await snap(a.page, 'hop-acidosis-intro');
  assert.equal(s.plates.length, 1); assert.match(s.plates[0], /^your patient: pH 7\.1/);
  assert.equal(s.lit, 2, 'cut and label of one band');
  assert.match(await a.page.locator('.rsi-cut.rsi-t03-lit').first().textContent(), /7\.1/);
  assert.equal(await a.page.locator('.rsi-lab.rsi-t03-lit').count(), 1);
  assert.ok(await a.page.locator('.rsi-t03--scale').count() === 1);
  await a.ctx.close();
  const b = await open(SPECS.hop, { ph: fact(7.2, '', NOW(), { shown: '7.20' }) });
  const t = await snap(b.page, 'hop-acidosis-intro'); assert.equal(t.plates.length, 0); assert.equal(t.lit, 0); await b.ctx.close();
});

test('desktop 1280x900: the plate sits above its key, no sideways scroll', async () => {
  const { ctx, page, errs } = await open(SPECS.dig, { k: fact(5.2, 'mEq/L', NOW(), { shown: '5.2' }) }, { width: 1280, height: 900 });
  const s = await snap(page, 'dig-risk-strat');
  assert.deepEqual(s.before, [1]); assert.ok(s.sw <= s.iw);
  assert.deepEqual(errs, []);
  await ctx.close();
});
