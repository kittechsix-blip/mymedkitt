// Formula as a formula (k09): components/formula-fraction.js on real Chromium against docs/. Run: node --test scripts/formula-fraction.dom.test.mjs
import { calculatorCompiled } from './refactor-proof/calculator-source.mjs';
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

const CASES = [
  ['map-calculator', 'MAP = (SBP + 2×DBP) / 3', 'MAP', '(SBP + 2×DBP)', '3'],
  ['shock-index', 'Shock Index = Heart Rate / Systolic Blood Pressure', 'Shock Index', 'Heart Rate', 'Systolic Blood Pressure'],
  ['abi-il', 'ABI = ankle / brachial', 'ABI', 'ankle', 'brachial'],
];

for (const [id, formula, left, top, bottom] of CASES) {
  test(`${id}: reference formula is a stacked fraction, text unchanged`, async () => {
    const { ctx, page, errs } = await open(id);
    const r = await page.evaluate(() => {
      const d = document.querySelector('.calculator-description');
      const q = (s) => d.querySelector(s)?.textContent;
      return { text: d.textContent, left: q('.calc-equation__left'), top: q('.calc-fraction__top'), slash: q('.calc-fraction__slash'), bottom: q('.calc-fraction__bottom'), n: d.querySelectorAll('.calc-equation').length, html: d.innerHTML };
    });
    assert.equal(r.n, 1);
    assert.equal(r.left, left); assert.equal(r.top, top); assert.equal(r.bottom, bottom); assert.equal(r.slash, ' / ');
    assert.ok(r.text.includes(formula + '.'), 'original sentence intact: ' + r.text);
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}

test('description textContent is exactly the source string', async () => {
  const src = calculatorCompiled();
  const { ctx, page } = await open('map-calculator');
  const text = await page.evaluate(() => document.querySelector('.calculator-description').textContent);
  // the source string appears verbatim in the compiled calculator module
  const lit = text.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  assert.ok(src.includes(`description: '${lit}'`) || src.includes(`description: "${text}"`), 'compiled description literal matches DOM textContent');
  await ctx.close();
});

test('a formula calculator without a qualifying formula renders no fraction', async () => {
  for (const id of ['anion-gap', 'corrected-calcium']) {
    const { ctx, page } = await open(id);
    const n = await page.evaluate(() => document.querySelectorAll('.calc-equation, .calc-fraction').length);
    assert.equal(n, 0, id);
    assert.equal(await page.locator('.calculator-score-display--waiting').count(), 0, id);
    await ctx.close();
  }
});

test('MAP: waiting class on the empty state, gone with a result, worked line in mono', async () => {
  const { ctx, page } = await open('map-calculator');
  const disp = page.locator('.calculator-score-display');
  assert.equal((await page.locator('.calculator-score-number').first().textContent()).trim(), '--');
  assert.ok(await disp.evaluate((e) => e.classList.contains('calculator-score-display--waiting')), 'waiting when empty');
  const inputs = page.locator('.calculator-form input[type="number"], .calculator-form input[inputmode]');
  assert.ok(await inputs.count() >= 2, 'two inputs');
  await inputs.nth(0).fill('120'); await inputs.nth(1).fill('80');
  await page.waitForTimeout(300);
  assert.ok(await disp.evaluate((e) => !e.classList.contains('calculator-score-display--waiting')), 'waiting removed');
  const first = page.locator('.calculator-result-risk > p').first();
  assert.equal((await first.textContent()).trim(), 'MAP = (120 + 2×80) / 3 = 93.3 mmHg');
  assert.ok(await first.evaluate((e) => e.classList.contains('calc-worked-line')));
  assert.match(await first.evaluate((e) => getComputedStyle(e).fontFamily), /mono|Mono|Menlo|Courier/i);
  await ctx.close();
});

test('no horizontal scroll at 390px on the three calculators', async () => {
  for (const [id] of CASES) {
    const { ctx, page } = await open(id, 390);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(over <= 0, `${id} overflow ${over}`);
    await ctx.close();
  }
});
