// Calculator page as one instrument: plate head, Back key, Copy key, inputs unchanged. Real Chromium against docs/.
// Run: node --test scripts/calculator-plate.dom.test.mjs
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

async function open() {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('body', { state: 'attached' });
  return { page, ctx, errs };
}
async function gotoCalc(page, id) {
  await page.evaluate((h) => { location.hash = h; }, `#/calculator/${id}`);
  await page.waitForSelector('.calculator-header--plate');
}

test('anion gap: plate head, Back key, hidden logo band, Copy key, same result, no overflow', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'anion-gap');

  const head = await page.evaluate(() => {
    const h = document.querySelector('.calculator-header--plate');
    const b = h.firstElementChild;
    const hdr = document.querySelector('.app-header');
    return {
      backInside: b.matches('button.btn-text.calculator-plate-back'), name: b.getAttribute('aria-label'), text: b.textContent,
      chev: !!b.querySelector('svg.calculator-plate-back__chev[aria-hidden="true"]'),
      title: !!h.querySelector('.calculator-title'), strayBtn: !!document.querySelector('.main-content > button.btn-text'),
      appHeader: hdr ? getComputedStyle(hdr).display : 'none',
    };
  });
  assert.ok(head.backInside, 'Back key is the plate header first child');
  assert.equal(head.name, 'Back');
  assert.equal(head.text, 'Back');
  assert.ok(!head.text.includes('←'));
  assert.ok(head.chev && head.title);
  assert.ok(!head.strayBtn, 'no loose Back button outside the plate');
  assert.equal(head.appHeader, 'none');
  const role = await page.getByRole('button', { name: 'Back', exact: true }).count();
  assert.equal(role, 1);

  // inputs carry no ids: find each by its field label, read from the DOM
  const fields = await page.$$eval('.calculator-field', (els) => els.map((f, i) => ({ i, label: f.querySelector('.calculator-field-label')?.textContent || '', num: !!f.querySelector('.calculator-number-input') })));
  const pick = (re) => fields.find((f) => f.num && re.test(f.label));
  const na = pick(/sodium|\bNa\b/i), cl = pick(/chloride|\bCl\b/i), hco3 = pick(/bicarb|HCO/i);
  assert.ok(na && cl && hco3, 'Na/Cl/HCO3 fields found: ' + JSON.stringify(fields));
  for (const [f, v] of [[na, '140'], [cl, '100'], [hco3, '10']]) await page.locator('.calculator-field').nth(f.i).locator('.calculator-number-input').fill(v);
  await page.waitForFunction(() => /30/.test(document.querySelector('.calculator-score-display')?.textContent || ''));
  const res = await page.evaluate(() => document.querySelector('.calculator-score-display .calculator-score-number')?.textContent || document.querySelector('.calculator-score-display').textContent);
  assert.match(res, /30/);
  assert.match(res, /mEq\/L/);

  const copy = await page.evaluate(() => {
    const b = document.querySelector('.calculator-copy-btn');
    return { text: b.textContent, state: b.dataset.state, emoji: /[\u{1F300}-\u{1FAFF}✓⚠]/u.test(b.textContent), icon: !!b.querySelector('.calculator-copy-btn__icon[aria-hidden="true"]') };
  });
  assert.equal(copy.text, 'Copy Result');
  assert.equal(copy.state, 'copy');
  assert.ok(!copy.emoji && copy.icon);

  const sw = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth, document.querySelector('.main-content').scrollWidth, document.querySelector('.main-content').clientWidth]);
  assert.ok(sw[0] <= sw[1] && sw[2] <= sw[3], 'horizontal scroll: ' + sw.join('/'));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('Back key goes back to where we came from', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'anion-gap');
  await page.click('.calculator-plate-back');
  await page.waitForFunction(() => location.hash === '#/' || location.hash === '' );
  assert.ok(!(await page.$('.calculator-header--plate')));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('custom-render calculator (NIHSS) still gets a plate with a working Back key', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'nihss');
  const ok = await page.evaluate(() => {
    const b = document.querySelector('.calculator-header--plate > .calculator-plate-back');
    return !!b && b.getAttribute('aria-label') === 'Back' && b.textContent === 'Back';
  });
  assert.ok(ok);
  await page.click('.calculator-plate-back');
  await page.waitForFunction(() => location.hash === '#/' || location.hash === '');
  assert.deepEqual(errs, []);
  await ctx.close();
});

async function measure(page, w) {
  await page.setViewportSize({ width: w, height: 780 });
  await page.waitForTimeout(100);
  return page.evaluate(() => {
    const r = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return { l: b.left, w: b.width, c: b.left + b.width / 2 }; };
    const form = document.querySelector('.calculator-form') || document.querySelector('.nihss-fast-sheet');
    return { plate: r(document.querySelector('.calculator-header--plate')), score: r(document.querySelector('.calculator-score-display')), form: r(form), frame: r(document.querySelector('.calculator-form:has(> .calculator-field)')),
      scroll: [document.documentElement.scrollWidth, document.documentElement.clientWidth] };
  });
}

test('anion gap at 1280: 720 reading column, plate lined up with result and frame', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'anion-gap');
  const m = await measure(page, 1280);
  assert.ok(m.plate.w <= 720, 'plate width ' + m.plate.w);
  assert.ok(Math.abs(m.plate.w - m.score.w) <= 1 && Math.abs(m.plate.l - m.score.l) <= 1, 'plate/result ' + JSON.stringify(m));
  assert.ok(Math.abs(m.plate.w - m.frame.w) <= 1 && Math.abs(m.plate.l - m.frame.l) <= 1, 'plate/frame ' + JSON.stringify(m));
  assert.ok(m.scroll[0] <= m.scroll[1]);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('NIHSS: score card centred over its form at 390 and 1280, form not double-inset', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'nihss');
  for (const w of [390, 1280]) {
    const m = await measure(page, w);
    assert.ok(Math.abs(m.score.c - m.form.c) <= 2, `w${w} centre ${JSON.stringify(m)}`);
    assert.ok(Math.abs(m.plate.c - m.form.c) <= 2, `w${w} plate centre ${JSON.stringify(m)}`);
    if (w === 390) assert.ok(m.form.w >= 360, 'form width ' + m.form.w);
    assert.ok(m.scroll[0] <= m.scroll[1]);
  }
  assert.deepEqual(errs, []);
  await ctx.close();
});
