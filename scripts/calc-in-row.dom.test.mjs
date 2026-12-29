// The calculator answers in the Home search row (real Chromium against docs/). Run: node --test scripts/calc-in-row.dom.test.mjs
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





async function open(width = 390) {
  const ctx = await browser.newContext({ viewport: { width, height: 780 }, serviceWorkers: 'block', hasTouch: true, isMobile: true });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => {
    localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true');
  });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !/Service worker registration failed|sw\.js/.test(m.text())) errs.push(m.text()); });
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('.dashboard-hero-search__input');
  await page.waitForTimeout(2000);
  return { ctx, page, errs };
}
async function type(page, q) {
  await page.fill('.dashboard-hero-search__input', q);
  await page.waitForSelector('.dashboard-hero-search__result', { timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(700);
}
const plates = (page) => page.locator('.dashboard-hero-search__result .calc-in-row');
const chipsOf = (root) => root.evaluate((r) => [...r.querySelectorAll('.calc-in-row__chip')].map((c) => [c.querySelector('.calc-in-row__chip-name')?.textContent, c.querySelector('.calc-in-row__chip-val')?.textContent ?? null, c.classList.contains('calc-in-row__chip--empty')]));
const noScroll = (page) => page.evaluate(() => document.scrollingElement.scrollWidth <= window.innerWidth);

test('a full shock index shows both inputs and the calculator\'s own number in the lead row', async () => {
  const { ctx, page, errs } = await open();
  await type(page, 'shock index hr 120 sbp 90');
  const lead = page.locator('.dashboard-hero-search__result--lead .calc-in-row');
  assert.equal(await lead.count(), 1);
  assert.equal(await lead.getAttribute('data-state'), 'result');
  assert.deepEqual(await chipsOf(lead), [['Heart Rate', '120 bpm', false], ['Systolic Blood Pressure', '90 mmHg', false]]);
  assert.equal(await lead.locator('.calc-in-row__num').textContent(), '1.33');
  assert.ok(await noScroll(page));
  await lead.click();
  await page.waitForTimeout(500);
  assert.match(page.url(), /#\/calculator\/shock-index/);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a partial shock index shows a dashed empty chip and no number', async () => {
  const { ctx, page, errs } = await open();
  await type(page, 'shock index hr 120');
  const lead = page.locator('.dashboard-hero-search__result--lead .calc-in-row');
  assert.equal(await lead.getAttribute('data-state'), 'partial');
  assert.deepEqual(await chipsOf(lead), [['Heart Rate', '120 bpm', false], ['Systolic Blood Pressure', null, true]]);
  assert.equal(await lead.locator('.calc-in-row__chip--empty').getAttribute('aria-label'), null);
  assert.equal((await lead.locator('.calc-in-row__chip--empty').textContent()).trim().endsWith(', not supplied'), true);
  assert.equal(await lead.locator('.calc-in-row__chip--empty .calc-in-row__sr').evaluate((e) => { const b = e.getBoundingClientRect(); return b.width <= 1 && b.height <= 1; }), true);
  assert.equal(await lead.locator('.calc-in-row__num').count(), 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('removing the SBP chip turns the lead plate partial with no number', async () => {
  const { ctx, page, errs } = await open();
  await type(page, 'shock index hr 120 sbp 90');
  await page.locator('.dashboard-hero-search__fact').nth(1).click();
  await page.waitForTimeout(700);
  const lead = page.locator('.dashboard-hero-search__result--lead .calc-in-row');
  assert.equal(await lead.getAttribute('data-state'), 'partial');
  assert.equal(await lead.locator('.calc-in-row__num').count(), 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('tapping the plate opens the calculator with no input pre-filled', async () => {
  const { ctx, page, errs } = await open();
  await type(page, 'shock index hr 120 sbp 90');
  await page.locator('.dashboard-hero-search__result--lead .calc-in-row').click();
  await page.waitForTimeout(700);
  assert.equal(new URL(page.url()).hash, '#/calculator/shock-index');
  const vals = await page.evaluate(() => [...document.querySelectorAll('input')].filter((i) => i.type === 'number' || i.inputMode === 'decimal' || i.inputMode === 'numeric').map((i) => i.value));
  assert.deepEqual(vals.filter((v) => v !== ''), []);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a temperature typed in F gets no plate', async () => {
  const { ctx, page, errs } = await open();
  await type(page, 'hypothermia key temperatures temp 95 F');
  assert.equal(await plates(page).count(), 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a dose calculator shows the typed weight and no number; another wording shows nothing', async () => {
  const { ctx, page, errs } = await open();
  await type(page, 'nac iv dosing calculator 80 kg');
  const row = page.locator('.dashboard-hero-search__result[data-calc-id="nac-dosing"] .calc-in-row');
  assert.equal(await row.count(), 1);
  assert.deepEqual(await chipsOf(row), [['Patient Weight', '80 kg', false]]);
  assert.equal(await row.getAttribute('data-state'), 'chips');
  assert.equal(await row.locator('.calc-in-row__num').count(), 0);
  await type(page, 'nac dosing 80 kg');
  assert.equal(await plates(page).count(), 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('corrected sodium shows its number, at 390 and at 320 with no sideways scroll', async () => {
  for (const w of [390, 320]) {
    const { ctx, page, errs } = await open(w);
    await type(page, 'corrected sodium na 128 glucose 600 mg/dl');
    const row = page.locator('.dashboard-hero-search__result[data-calc-id="corrected-na"] .calc-in-row');
    assert.equal(await row.count(), 1, 'plate at ' + w);
    assert.match(await row.locator('.calc-in-row__num').textContent(), /\d/);
    assert.ok(await noScroll(page), 'no horizontal scroll at ' + w);
    assert.deepEqual(errs, []);
    await ctx.close();
  }
});

test('a query with no digits has no plate', async () => {
  const { ctx, page } = await open();
  await type(page, 'shock index calculator');
  assert.equal(await page.locator('.dashboard-hero-search__result').count() > 0, true);
  assert.equal(await plates(page).count(), 0);
  await ctx.close();
});

test('every calculator in the table still matches the real definition', async () => {
  const { ctx, page, errs } = await open();
  const bad = await page.evaluate(async () => {
    const calc = await import('./components/calculator.js');
    const { CALC_FACT_MAP } = await import('./services/calc-in-row.js');
    const out = [];
    for (const [id, spec] of Object.entries(CALC_FACT_MAP)) {
      const d = calc.calculatorDefinition(id);
      const ok = d && typeof d.computeResult === 'function' && d.fields.length === spec.length
        && spec.every(([name, , factUnit], i) => d.fields[i].name === name && d.fields[i].type === 'number' && d.fields[i].valueIsPoints === true
          && d.fields[i].unit === ({ '/min': 'bpm' }[factUnit] ?? factUnit));
      if (!ok) out.push(id);
    }
    return out;
  });
  assert.deepEqual(bad, [], 'calculator definitions changed; update CALC_FACT_MAP');
  assert.deepEqual(errs, []);
  await ctx.close();
});
