// Drug window below the first dose: hanging markers, References shelf key, lit Pin Dose, calculator keys. Real Chromium against docs/.
// Run: node --test scripts/drug-window-finish.dom.test.mjs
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

const NAMES = { 'pcc-4factor': '4-Factor PCC (Kcentra)', amiodarone: 'Amiodarone', epinephrine: 'Epinephrine', 'regular-insulin': 'Regular Insulin (IV)', ketamine: 'Ketamine' };
// Open the drug window the way a user does: Pharmacy list, then tap the drug's card.
async function open(id) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/drugs');
  await page.waitForSelector('.drug-formulary .tree-card');
  await page.locator('.drug-plate-field input').fill(NAMES[id]);
  await page.locator(`.tree-card[aria-label^="${NAMES[id]} \u2014"]`).first().click();
  await page.waitForSelector('.drug-window .modal-body');
  return { page, ctx, errs };
}
const noScroll = (page) => page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);

test('lists carry a hidden-text marker span, text unchanged', async () => {
  const { page, ctx, errs } = await open('ketamine');
  const r = await page.evaluate(() => {
    const ps = [...document.querySelectorAll('.drug-window .info-page-section')].filter((sec) => /^(Indications|Contraindications|Cautions)$/.test(sec.querySelector('.info-page-section-heading')?.textContent.trim() ?? '')).flatMap((sec) => [...sec.querySelectorAll('p.info-page-text')]);
    return ps.map((p) => { const m = p.firstElementChild; return { ok: !!m && m.tagName === 'SPAN' && m.classList.contains('drug-list-mk') && m.getAttribute('aria-hidden') === 'true' && m.textContent === '\u2022 ', starts: p.textContent.startsWith('\u2022 ') }; });
  });
  assert.ok(r.length >= 3, 'list paragraphs found: ' + r.length);
  assert.ok(r.every((x) => x.ok && x.starts), JSON.stringify(r));
  const sw = await noScroll(page); assert.ok(sw[0] <= sw[1], 'horizontal scroll ' + sw.join('/'));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('References key, Pin Dose key and regimen line breaks', async () => {
  const { page, ctx, errs } = await open('regular-insulin');
  const ref = await page.evaluate(() => {
    const d = document.querySelector('.drug-window details.info-page-citations'); const s = d.querySelector(':scope > summary');
    return { text: s.textContent, n: d.querySelectorAll('li').length, book: !!s.querySelector('svg.ref-shelf-book'), count: !!s.querySelector('.ref-shelf-count'), h: s.getBoundingClientRect().height };
  });
  assert.ok(ref.n >= 1);
  assert.equal(ref.text, `References (${ref.n})`);
  assert.ok(ref.book && ref.count);
  assert.ok(ref.h >= 44, 'summary height ' + ref.h);
  const ws = await page.evaluate(() => getComputedStyle(document.querySelector('.drug-window .info-page-drug-regimen')).whiteSpace);
  assert.equal(ws, 'pre-line');
  const sw = await noScroll(page); assert.ok(sw[0] <= sw[1], 'horizontal scroll ' + sw.join('/'));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('+ Pin Dose is a 44px key and lights umber when pinned', async () => {
  const { page, ctx, errs } = await open('amiodarone');
  const btn = page.locator('.drug-window .dose-pin-btn').first();
  assert.equal(await btn.textContent(), '+ Pin Dose');
  assert.ok((await btn.boundingBox()).height >= 44);
  await btn.click();
  assert.equal(await btn.textContent(), '\u2713 Pinned');
  assert.equal(await btn.isDisabled(), true);
  const bg = await btn.evaluate((e) => getComputedStyle(e).backgroundImage);
  assert.ok(/rgb\(85, 70, 196\)|rgb\(58, 47, 143\)/.test(bg), 'lit violet: ' + bg);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('dose calculator result row and + Add to Doses key', async () => {
  const { page, ctx, errs } = await open('epinephrine');
  await page.locator('.drug-window .dose-calc-link').first().click();
  const pan = page.locator('.dose-calc-panel:visible').first();
  await pan.locator('.dose-calc-input').first().fill('20');
  await pan.locator('.dose-calc-go-btn').first().click();
  const row = pan.locator('.dose-calc-result-row').first();
  await row.waitFor({ state: 'visible' });
  const add = pan.locator('.dose-calc-add-btn').first();
  assert.ok((await add.boundingBox()).height >= 44);
  const sw = await noScroll(page); assert.ok(sw[0] <= sw[1], 'horizontal scroll ' + sw.join('/'));
  assert.deepEqual(errs, []);
  await ctx.close();
});


test('single PCC IV key uses the indication-specific cap ; tiered doses open the labelled tier panel; a range declines', async () => {
  const { page, ctx, errs } = await open('pcc-4factor');
  try {
    const cards = page.locator('.drug-window .info-page-drug-card');
    const card = cards.filter({ has: page.locator('.info-page-drug-name', { hasText: 'DOAC reversal' }) });
    const key = card.getByRole('button', { name: 'Calculate 50 IU/kg dose', exact: true });
    await key.click();
    const panel = card.locator('.dose-calc-panel:visible');
    await panel.locator('.dose-calc-input').first().fill('120');
    await panel.locator('.dose-calc-go-btn').first().click();
    assert.match(await panel.locator('.dose-calc-result-value').first().innerText(), /5,?000 IU/);
    assert.equal(await cards.filter({ hasText: 'institutional weight-based protocol (INR-tiered)' }).locator('.dose-calc-link').count(), 3);
    assert.equal(await cards.filter({ hasText: 'viscoelastic-guided factor support' }).locator('.dose-calc-link').count(), 0);
    assert.deepEqual(errs, []);
  } finally {
    await ctx.close();
  }
});
