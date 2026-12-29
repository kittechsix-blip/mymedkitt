// Result drawn against its range: components/result-range-bar.js on real Chromium against docs/. Run: node --test scripts/result-range-bar.dom.test.mjs
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { readRange } from '../docs/components/result-range-bar.js';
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

const LS = () => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); };

async function open(id, width = 390) {
  const ctx = await browser.newContext({ viewport: { width, height: 800 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(LS);
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/calculator/' + id);
  await page.waitForSelector('.calculator-description');
  await page.waitForTimeout(300);
  return { ctx, page, errs };
}


async function fill(page, vals) {
  const inputs = page.locator('.calculator-form input[type="number"], .calculator-form input[inputmode]');
  for (const [i, v] of vals.entries()) if (v != null) await inputs.nth(i).fill(String(v));
  await page.waitForTimeout(300);
}
const barOf = (page) => page.evaluate(() => {
  const b = document.querySelector('.calc-range-bar');
  if (!b) return null;
  const t = (s) => b.querySelector(s)?.textContent;
  return { zone: b.dataset.zone, hidden: b.getAttribute('aria-hidden'), pin: t('.calc-range-bar__pin'), below: t('.calc-range-bar__zone--below'), within: t('.calc-range-bar__zone--within'), above: t('.calc-range-bar__zone--above'), srcs: [...document.querySelectorAll('.calculator-result-risk > p.calc-range-src')].map((p) => p.textContent) };
});

for (const [pco2, zone] of [[22, 'below'], [26, 'within'], [40, 'above']]) {
  test(`winters HCO3 12 + pCO2 ${pco2}: pin in the ${zone} zone`, async () => {
    const { ctx, page, errs } = await open('winters-formula');
    await fill(page, [12, pco2]);
    const b = await barOf(page);
    assert.ok(b, 'bar present');
    assert.equal(b.zone, zone); assert.equal(b.hidden, 'true');
    assert.equal(b.pin, `${pco2} mmHg`); assert.equal(b.within, '24–28 mmHg');
    assert.equal(b.below, 'below'); assert.equal(b.above, 'above');
    assert.equal(b.srcs.length, 2, 'two source paragraphs kept: ' + b.srcs);
    assert.match(b.srcs[0], /EXPECTED RANGE: 24–28 mmHg/i);
    const sr = await page.evaluate(() => { const p = document.querySelector('p.calc-range-src'); const r = p.getBoundingClientRect(); return { w: r.width, h: r.height }; });
    assert.ok(sr.w <= 1 && sr.h <= 1, 'source paragraph visually hidden');
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(over <= 0, 'overflow ' + over);
    const pinBox = await page.evaluate(() => { const b = document.querySelector('.calc-range-bar'); const z = b.querySelector('.calc-range-bar__zone--' + b.dataset.zone).getBoundingClientRect(); const p = b.querySelector('.calc-range-bar__pin').getBoundingClientRect(); return p.left >= z.left - 1 && p.right <= z.right + 1 && p.bottom <= z.top + 1; });
    assert.ok(pinBox, 'pin sits above its zone');
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}

test('winters with no actual pCO2: no bar', async () => {
  const { ctx, page } = await open('winters-formula');
  await fill(page, [12]);
  assert.equal(await page.locator('.calc-range-bar').count(), 0);
  assert.equal(await page.locator('.calc-range-src').count(), 0);
  await ctx.close();
});

test('comp-rule-1 within range: bar present; updates rebuild, no duplicates', async () => {
  const { ctx, page, errs } = await open('comp-rule-1');
  await fill(page, [40, 24]); // expected 24, range 22-26
  const b = await barOf(page);
  assert.ok(b); assert.equal(b.zone, 'within'); assert.equal(b.pin, '24 mEq/L'); assert.equal(b.within, '22–26 mEq/L');
  await fill(page, [null, 30]);
  assert.equal(await page.locator('.calc-range-bar').count(), 1);
  assert.equal((await barOf(page)).zone, 'above');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('anion-gap and other calculators: no bar', async () => {
  for (const [id, vals] of [['anion-gap', [140, 100, 24]], ['map-calculator', [120, 80]]]) {
    const { ctx, page } = await open(id);
    await fill(page, vals);
    assert.equal(await page.locator('.calc-range-bar, .calc-range-src').count(), 0, id);
    await ctx.close();
  }
});

test('readRange: reads, and declines on mismatch / ambiguity / inversion', () => {
  const ok = readRange(['EXPECTED RANGE: 24–28 mmHg', 'ACTUAL PCO2: 22 mmHg']);
  assert.deepEqual(ok, { ok: true, lo: '24', hi: '28', v: '22', unit: 'mmHg', zone: 'below' });
  assert.equal(readRange(['Expected range: 22–26 mEq/L', 'Measured HCO3: 26 mEq/L']).zone, 'within');
  assert.equal(readRange(['Expected range: 22–26 mEq/L', 'Measured HCO3: 26.5 mEq/L']).zone, 'above');
  assert.equal(readRange(['Expected range: 22–26 mEq/L', 'Measured HCO3: 24 mmol/L']).reason, 'unit-mismatch');
  assert.equal(readRange(['Expected range: 22–26 mEq/L', 'Range: 1–2 mEq/L', 'Measured HCO3: 24 mEq/L']).ok, false);
  assert.equal(readRange(['Expected range: 26–22 mEq/L', 'Measured HCO3: 24 mEq/L']).reason, 'range-inverted');
  assert.equal(readRange(['Expected range: 22–26 mEq/L']).reason, 'no-value');
  assert.equal(readRange(['Enter bicarbonate.']).ok, false);
});

// Decimal values in the side zones: the pin must keep its whole text inside the bar.
for (const [w, hco3, zone] of [[390, 30.25, 'above'], [390, 18.5, 'below'], [320, 30.25, 'above'], [320, 18.5, 'below']]) {
  test(`comp-rule-1 HCO3 ${hco3} at ${w}px: pin unclipped in ${zone} zone`, async () => {
    const { ctx, page, errs } = await open('comp-rule-1', w);
    await fill(page, [40, hco3]); // pCO2 40 -> expected 24, range 22-26
    const r = await page.evaluate(() => {
      const bar = document.querySelector('.calc-range-bar'); const pin = bar.querySelector('.calc-range-bar__pin');
      const pb = pin.getBoundingClientRect(), bb = bar.getBoundingClientRect();
      return { zone: bar.dataset.zone, pin: pin.textContent, sw: pin.scrollWidth, cw: pin.clientWidth, inside: pb.left >= bb.left - 0.5 && pb.right <= bb.right + 0.5,
        over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        arrowOnLine: (() => { const z = bar.querySelector('.calc-range-bar__zone--' + bar.dataset.zone).getBoundingClientRect(); return z.width > 0; })() };
    });
    assert.equal(r.zone, zone); assert.equal(r.pin, `${hco3} mEq/L`);
    assert.ok(r.sw <= r.cw, `pin text clipped ${r.sw} > ${r.cw}`);
    assert.ok(r.inside, 'pin inside the bar');
    assert.ok(r.over <= 0, 'overflow ' + r.over);
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}

test('value equal to the top of the range is within, and the app agrees', async () => {
  const { ctx, page } = await open('comp-rule-1');
  await fill(page, [40, 26]);
  assert.equal((await barOf(page)).zone, 'within');
  assert.match(await page.locator('.calculator-result-label').first().textContent(), /Appropriate/i);
  await ctx.close();
});

test('comp-rule-6 capped: HCO3 50, pCO2 58 is above 53-57, capped note still visible', async () => {
  const { ctx, page } = await open('comp-rule-6');
  await fill(page, [50, 58]);
  const b = await barOf(page);
  assert.equal(b.zone, 'above'); assert.equal(b.within, '53–57 mmHg'); assert.equal(b.pin, '58 mmHg');
  const note = page.locator('.calculator-result-risk', { hasText: 'capped at physiological max' });
  assert.equal(await note.count(), 1);
  assert.ok(await note.first().isVisible());
  await ctx.close();
});
