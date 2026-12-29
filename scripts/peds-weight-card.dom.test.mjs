// Pediatric weight card in a real browser: layout above the bottom bar, keys, deep link, Home pin, nothing stored.
// Real Chromium against docs/ (run tsc first). Playwright is found exactly as the sibling DOM tests find it: node_modules, then
// PLAYWRIGHT_PATH, then the package.json of the checkout that has it installed (the third fallback every sibling test hard-codes).
// Run: node --test scripts/peds-weight-card.dom.test.mjs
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
assert.ok(chromium, 'playwright not found (install it, or set PLAYWRIGHT_PATH to a directory that has it)');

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
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ headless: true });
});
after(async () => { await browser?.close(); server?.close(); });

const CALC_ORDER = ['calculator-header', 'calculator-description', 'calculator-scroll-sentinel', 'calculator-score-display', 'calculator-form', 'calculator-threshold', 'calculator-citations'];
const IGNORED_ERR = /Service worker registration failed/; // serviceWorkers are blocked in these runs

async function open(width) {
  const ctx = await browser.newContext({ viewport: { width, height: 780 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !IGNORED_ERR.test(m.text())) errs.push(m.text()); });
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('body', { state: 'attached' });
  return { page, ctx, errs };
}
const goCalc = async (page, hash) => { await page.evaluate((h) => { location.hash = h; }, hash); await page.waitForSelector('.calculator-header--plate'); };
const order = (page) => page.evaluate(() => [...document.querySelector('.calculator-header--plate').parentElement.children].map((c) => c.className.split(' ')[0]));
const settle = (page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 900)))));
const toTop = (page) => page.evaluate(() => { window.scrollTo(0, 0); document.getElementById('main-content')?.scrollTo?.(0, 0); });
async function homeType(page, text) {
  await page.waitForSelector('.dashboard-hero-search__input'); await page.waitForTimeout(2500);
  await page.fill('.dashboard-hero-search__input', text);
  await page.waitForSelector('.dashboard-hero-search__result');
}

for (const width of [390, 375]) {
  test(`${width}: 10 kg RSI and Airway links: weight, 11 keys, band, ETT and depth plates sit above the bottom bar; one key lit; no overflow`, async () => {
    const { page, ctx, errs } = await open(width);
    for (const tab of ['rsi', 'airway']) {
      await goCalc(page, `#/calculator/peds-dose?q=10kg&tab=${tab}`);
      await page.waitForSelector(`.pwc__card[data-key="${tab}"]`); await settle(page); await toTop(page);
      const m = await page.evaluate(() => {
        const bar = document.getElementById('bottom-tab-bar').getBoundingClientRect().top;
        const r = (el) => el.getBoundingClientRect();
        const keys = [...document.querySelectorAll('.pwc__key')];
        const input = document.querySelector('input.calculator-number-input');
        return {
          bar, input: { v: input.value, bottom: r(input).bottom },
          keys: keys.length, minH: Math.min(...keys.map((k) => r(k).height)), rows: new Set(keys.map((k) => Math.round(r(k).top))).size, keyBottom: Math.max(...keys.map((k) => r(k).bottom)),
          lit: keys.filter((k) => k.getAttribute('aria-pressed') === 'true').map((k) => k.dataset.c), pressedAttr: keys.every((k) => ['true', 'false'].includes(k.getAttribute('aria-pressed'))),
          group: document.querySelector('.pwc__keys').getAttribute('aria-label'), role: document.querySelector('.pwc__keys').getAttribute('role'),
          band: r(document.querySelector('.pwc__band')).bottom,
          ett: r(document.querySelector('.pwc__plate[data-id="zt:ett"]')).bottom, depth: r(document.querySelector('.pwc__plate[data-id="zt:depth"]')).bottom,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
        };
      });
      assert.equal(m.input.v, '10'); assert.ok(m.input.bottom < m.bar);
      assert.equal(m.keys, 11); assert.ok(m.minH >= 44, `key height ${m.minH}`); assert.ok(m.rows <= 3, `key rows ${m.rows}`); assert.ok(m.keyBottom < m.bar);
      assert.deepEqual(m.lit, [tab]); assert.ok(m.pressedAttr);
      assert.equal(m.group, 'Clinical condition'); assert.equal(m.role, 'group');
      assert.ok(m.band < m.bar, `band ${m.band} vs bar ${m.bar}`);
      assert.ok(m.ett < m.bar, `ETT plate ${m.ett} vs bar ${m.bar} (${tab})`); assert.ok(m.depth < m.bar, `depth plate ${m.depth} vs bar ${m.bar} (${tab})`);
      assert.ok(m.overflow <= 0, `horizontal overflow ${m.overflow}`);
    }
    assert.deepEqual(errs, []); await ctx.close();
  });

  test(`${width}: description unchanged and after the citations; no weight gives today's DOM; the picker is unchanged`, async () => {
    const { page, ctx, errs } = await open(width);
    await goCalc(page, '#/calculator/peds-dose');
    assert.deepEqual(await order(page), CALC_ORDER, "no weight: today's child order");
    assert.equal(await page.locator('.pwc').count(), 0);
    const descBefore = await page.textContent('.calculator-description');
    const htmlBefore = await page.evaluate(() => document.querySelector('.calculator-header--plate').parentElement.innerHTML);

    await page.fill('input.calculator-number-input', '10'); await page.waitForSelector('.pwc__card');
    assert.equal(await page.textContent('.calculator-description'), descBefore, 'description text unchanged');
    const o = await order(page);
    assert.ok(o.indexOf('calculator-description') > o.indexOf('calculator-citations'), `description after citations: ${o}`);
    assert.equal(await page.evaluate(() => document.querySelector('.calculator-citations').nextElementSibling.className), 'calculator-description');
    assert.equal(await page.evaluate(() => document.querySelector('.pwc').previousElementSibling.className.includes('calculator-field')), true, 'card sits right after the weight field');

    for (const points of ['1', '32', '53', '43']) { // the picker: same computeResult as before
      await page.selectOption('select.calculator-select-input', points);
      const exp = await page.evaluate(async (pts) => { const m = await import('./components/calculator.js'); const r = m.calculatorDefinition('peds-dose').computeResult({ weight: 10, drug: Number(pts) }); return { v: r.value, l: r.label }; }, points);
      assert.equal(await page.textContent('#calc-score-display .calculator-score-number'), exp.v, `option ${points} value`);
      assert.equal(await page.textContent('#calc-score-display .calculator-result-label'), exp.l, `option ${points} label`);
    }
    await page.selectOption('select.calculator-select-input', '0');
    await page.fill('input.calculator-number-input', '');
    await page.waitForFunction(() => !document.querySelector('.pwc'));
    assert.deepEqual(await order(page), CALC_ORDER);
    const same = (h) => h.replace(' data-touched="1"', ''); // the app's own "touched" flag, set by any input, stays
    assert.equal(same(await page.evaluate(() => document.querySelector('.calculator-header--plate').parentElement.innerHTML)), same(htmlBefore), 'DOM identical to before');
    assert.deepEqual(errs, []); await ctx.close();
  });

  test(`${width}: key taps redraw the card, keep focus, never write the hash or push history; a new weight redraws`, async () => {
    const { page, ctx, errs } = await open(width);
    await goCalc(page, '#/calculator/peds-dose');
    await page.fill('input.calculator-number-input', '20'); await page.waitForSelector('.pwc__card[data-key="az"]');
    const hash0 = await page.evaluate(() => location.hash); const len0 = await page.evaluate(() => history.length);
    await page.click('.pwc__key[data-c="seizure"]'); await page.waitForSelector('.pwc__card[data-key="seizure"]');
    assert.equal(await page.evaluate(() => document.activeElement?.dataset?.c), 'seizure', 'focus stays on the tapped key');
    assert.equal(await page.evaluate(() => location.hash), hash0); assert.equal(await page.evaluate(() => history.length), len0);
    assert.equal(await page.locator('.pwc__key[aria-pressed="true"]').count(), 1);
    assert.match(await page.textContent('.pwc__head'), /^20 kg · BLUE$/);
    await page.fill('input.calculator-number-input', '3.5'); await page.waitForFunction(() => /3\.5 kg/.test(document.querySelector('.pwc__head')?.textContent ?? ''));
    assert.equal(await page.locator('.pwc__card[data-key="seizure"]').count(), 1, 'the key stays');
    assert.deepEqual(errs, []); await ctx.close();
  });

  test(`${width}: the 20 kg Seizure link, a capped row at 33 kg, 3.5 kg All A to Z, and a junk link`, async () => {
    const { page, ctx, errs } = await open(width);
    await goCalc(page, '#/calculator/peds-dose?q=20kg&tab=seizure'); await page.waitForSelector('.pwc__card[data-key="seizure"]'); await settle(page);
    assert.match(await page.textContent('.pwc__head'), /20 kg · BLUE/);
    assert.ok((await page.locator('.pwc__row').count()) >= 4);
    assert.match(await page.textContent('.pwc__left'), /^2 drugs left out because the app's two dose sources differ: Diazepam PR and Diphenhydramine IV\/IM\.$/);
    await goCalc(page, '#/calculator/peds-dose?q=33kg&tab=arrest'); await page.waitForSelector('.pwc__card[data-key="arrest"]');
    assert.ok((await page.locator('.pwc__capline', { hasText: 'CAPPED AT MAX' }).count()) >= 1);
    await goCalc(page, '#/calculator/peds-dose?q=3.5kg&tab=az'); await page.waitForSelector('.pwc__card[data-key="az"]');
    assert.match(await page.textContent('.pwc__head'), /3\.5 kg · GREY/);
    assert.ok((await page.locator('.pwc__row').count()) > 50);
    assert.equal(await page.locator('.pwc__table thead th').nth(1).textContent(), 'At 3.5 kg');
    assert.deepEqual(errs, []); await ctx.close();
    const fresh = await open(width); // a link with a bad weight is ignored (a fresh browser holds no carried weight)
    await goCalc(fresh.page, '#/calculator/peds-dose?q=banana&tab=rsi');
    await fresh.page.waitForSelector('input.calculator-number-input');
    assert.equal(await fresh.page.locator('.pwc').count(), 0);
    assert.equal(await fresh.page.inputValue('input.calculator-number-input'), '');
    assert.deepEqual(fresh.errs, []); await fresh.ctx.close();
  });

  test(`${width}: Home: 10kg RSI then Enter lands on the card, band near the top, 4 airway plates and the first RSI row in view; nothing stored`, async () => {
    const { page, ctx, errs } = await open(width);
    await homeType(page, '10kg RSI');
    await page.press('.dashboard-hero-search__input', 'Enter');
    await page.waitForSelector('.pwc__card'); await settle(page);
    assert.match(await page.evaluate(() => location.hash), /^#\/calculator\/peds-dose\?q=10kg&tab=rsi$/);
    const m = await page.evaluate(() => {
      const bar = document.getElementById('bottom-tab-bar').getBoundingClientRect().top;
      const r = (s) => document.querySelector(s).getBoundingClientRect();
      const plates = [...document.querySelectorAll('.pwc__plate')];
      return { bandTop: r('.pwc__band').top, plates: plates.length, platesBottom: Math.max(...plates.map((p) => p.getBoundingClientRect().bottom)), row: r('.pwc__row').bottom, rowId: document.querySelector('.pwc__row').dataset.id, bar, key: document.querySelector('.pwc__key[aria-pressed="true"]').dataset.c };
    });
    assert.ok(m.bandTop >= 28 && m.bandTop <= 80, `band top ${m.bandTop}`);
    assert.equal(m.plates, 4); assert.ok(m.platesBottom < m.bar); assert.equal(m.rowId, 'zt:ketamine'); assert.ok(m.row < m.bar, `first RSI row bottom ${m.row} vs bar ${m.bar}`);
    assert.equal(m.key, 'rsi');
    const stored = await page.evaluate(() => JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage)]));
    assert.ok(!/10\s?kg\s*rsi|\brsi\b/i.test(stored), 'what was typed is not stored: ' + stored.slice(0, 300));
    assert.deepEqual(errs, []); await ctx.close();
  });

  test(`${width}: Home: 10 kg ketamine still lands on the zone tape; 45 kg and 2 kg are not taken over`, async () => {
    const { page, ctx, errs } = await open(width);
    await homeType(page, '10 kg ketamine');
    await page.press('.dashboard-hero-search__input', 'Enter');
    await page.waitForFunction(() => location.hash.startsWith('#/calculator/'));
    assert.match(await page.evaluate(() => location.hash), /^#\/calculator\/pedi-zone\?q=10kg&tab=rsi$/);
    await page.evaluate(() => { location.hash = '#/'; });
    await page.waitForSelector('.dashboard-hero-search__input');
    const routes = await page.evaluate(async () => {
      const m = await import('./services/search-service.js'); m.buildSearchIndex();
      return Object.fromEntries(['10kg rsi', '45 kg rsi', '2 kg rsi', '36kg rsi', '37 kg rsi'].map((q) => [q, m.search(q).slice(0, 3).map((x) => x.route)]));
    });
    assert.equal(routes['10kg rsi'][0], '/calculator/peds-dose?q=10kg&tab=rsi');
    assert.ok(routes['10kg rsi'][1].startsWith('/calculator/pedi-zone'), 'the zone tape card stays as row 2');
    assert.equal(routes['36kg rsi'][0], '/calculator/peds-dose?q=36kg&tab=rsi');
    for (const q of ['45 kg rsi', '2 kg rsi', '37 kg rsi']) assert.ok(!routes[q].some((r) => r.startsWith('/calculator/peds-dose')), `${q} falls through: ${routes[q]}`);
    assert.deepEqual(errs, []); await ctx.close();
  });

  test(`${width}: the zone tape still draws CAPPED AT MAX and the mL at line`, async () => {
    const { page, ctx, errs } = await open(width);
    await goCalc(page, '#/calculator/pedi-zone?q=33kg&tab=arrest');
    await page.waitForSelector('.pz-cap');
    assert.equal(await page.locator('.pz-cap').first().textContent(), 'CAPPED AT MAX');
    assert.match(await page.locator('.pz-basis', { hasText: /^mL at / }).first().textContent(), /^mL at [\d.]+ [a-z]+\/mL \(common US stock; confirm your vial\)$/);
    assert.deepEqual(errs, []); await ctx.close();
  });
}

test('Clear on the carry caption, a carry prefill and a programmatic set: the card follows the box\'s real value', async () => {
  const { page, ctx, errs } = await open(390);
  await goCalc(page, '#/calculator/peds-dose?q=12kg&tab=rsi'); await page.waitForSelector('.pwc__card'); await settle(page);
  assert.match(await page.textContent('.pwc__head'), /12 kg · YELLOW/);
  // reopen: the weight comes back as a carried entry (with the Clear button), and the card is drawn for it
  await page.evaluate(() => { location.hash = '#/'; });
  await page.waitForSelector('.dashboard-hero-search__input');
  await goCalc(page, '#/calculator/peds-dose');
  await page.waitForSelector('.carry-caption__clear'); await page.waitForSelector('.pwc__card'); await settle(page);
  assert.equal(await page.inputValue('input.calculator-number-input'), '12');
  assert.match(await page.textContent('.pwc__head'), /12 kg · YELLOW/, 'carry prefill draws the card');
  await page.click('.carry-caption__clear'); await settle(page);
  assert.equal(await page.inputValue('input.calculator-number-input'), '');
  assert.equal(await page.locator('.pwc').count(), 0, 'no stale card over an empty box');
  assert.deepEqual(await order(page), CALC_ORDER, 'DOM order is the no-weight order');
  // a programmatic set follows too, both ways
  await page.evaluate(() => { document.querySelector('input.calculator-number-input').value = '20'; }); await settle(page);
  assert.match(await page.textContent('.pwc__head'), /20 kg · BLUE/);
  await page.evaluate(() => { document.querySelector('input.calculator-number-input').value = ''; }); await settle(page);
  assert.equal(await page.locator('.pwc').count(), 0);
  assert.deepEqual(await order(page), CALC_ORDER);
  assert.deepEqual(errs, []); await ctx.close();
});

for (const width of [320, 375, 390]) {
  test(`${width}: no dose range splits at its hyphen, no unit wraps from its number, nothing clipped, no sideways scroll, on every key`, async () => {
    const { page, ctx, errs } = await open(width);
    const bad = [];
    for (const w of [12.7, 14.3, 27.3, 9.99, 35.5]) for (const k of ['az', 'airway', 'rsi', 'seizure', 'arrest', 'shock', 'tubes', 'abx', 'sed', 'resp', 'other']) {
      await goCalc(page, `#/calculator/peds-dose?q=${w}kg&tab=${k}`); await page.waitForSelector(`.pwc__card[data-key="${k}"]`); await page.waitForTimeout(60);
      const heads = await page.$$eval('.pwc__table thead th', (t) => t.map((x) => x.textContent));
      if (width <= 430 && heads.length) {
        // stacked: one full-width bar with the typed weight only; the other heads stay in the DOM but are visually hidden
        const hb = await page.$$eval('.pwc__table thead th', (t) => t.map((x) => { const r = x.getBoundingClientRect(); return { w: r.width, h: r.height, line: parseFloat(getComputedStyle(x).lineHeight) }; }));
        const bar = await page.$eval('.pwc__table thead', (x) => x.getBoundingClientRect().width);
        const tbl = await page.$eval('.pwc__table', (x) => x.getBoundingClientRect().width);
        if (hb.filter((x) => x.w > 2).length !== 1 || hb[1].w < tbl - 1 || bar < tbl - 1 || hb[1].h > hb[1].line * 1.6 + 12) bad.push(`${w} ${k}: stacked head not one bar ${JSON.stringify(hb)}`);
      }
      if (heads.length) { if (heads[1] !== `At ${w} kg`) bad.push(`${w} ${k}: head ${heads[1]}`); if (heads.length > 2 && heads[2] !== 'Per kg and max') bad.push(`${w} ${k}: head ${heads[2]}`); }
      const r = await page.evaluate(() => {
        const card = document.querySelector('.pwc__card'); const cr = card.getBoundingClientRect(); const out = [];
        for (const t of card.querySelectorAll('.pwc__tok, .pwc__pval')) {
          const lines = t.getClientRects().length; const b = t.getBoundingClientRect(); const cell = t.closest('td, .pwc__plate').getBoundingClientRect();
          const fs = parseFloat(getComputedStyle(t).fontSize);
          if (lines > 1 || b.right > cell.right + 0.5 || b.right > cr.right + 0.5 || b.left < cr.left - 0.5 || fs < 12) out.push(`${t.textContent} lines=${lines} fs=${fs}`);
        }
        return { out, over: document.documentElement.scrollWidth - innerWidth, cardOver: card.scrollWidth - card.clientWidth };
      });
      if (r.out.length || r.over > 0 || r.cardOver > 0) bad.push(`${w} ${k}: ${r.out.slice(0, 3).join(' | ')} over=${r.over} cardOver=${r.cardOver}`);
    }
    assert.deepEqual(bad, []);
    assert.deepEqual(errs, []); await ctx.close();
  });
}

test('a size plate renders its own note when a row has one (synthetic row)', async () => {
  const { page, ctx, errs } = await open(375);
  const out = await page.evaluate(async () => {
    const m = await import('./components/peds-weight-card.js');
    const g = m.plateGrid([{ id: 'zt:x', name: 'ETT', value: '4.5 mm', basis: 'age/4 + 4', note: 'Cuffed: use half a size smaller.' }, { id: 'zt:y', name: 'Blade', value: '2', basis: 'Mac' }]);
    return { notes: [...g.querySelectorAll('.pwc__pnote')].map((n) => n.textContent), plates: g.querySelectorAll('.pwc__plate').length };
  });
  assert.deepEqual(out, { notes: ['Cuffed: use half a size smaller.'], plates: 2 });
  assert.deepEqual(errs, []); await ctx.close();
});

test('20 kg Seizure: the dose calculator\'s own notes show under the zone tape rows, attributed; Midazolam (IV) is drawn; 60 kg Shock leaves the bolus out', async () => {
  const { page, ctx, errs } = await open(390);
  await goCalc(page, '#/calculator/peds-dose?q=20kg&tab=seizure'); await page.waitForSelector('.pwc__card[data-key="seizure"]'); await settle(page);
  const peers = await page.locator('.pwc__peernote').allTextContents();
  assert.ok(peers.length >= 3, `peer notes: ${peers.length}`);
  assert.ok(peers.every((t) => t.startsWith('Pediatric Dose Calculator: ')), peers.join(' | '));
  assert.equal(await page.locator('.pwc__row[data-id="pd:12"]').count(), 1, 'Midazolam (IV) has no tape counterpart: drawn');
  await goCalc(page, '#/calculator/peds-dose?q=60kg&tab=az'); await page.waitForSelector('.pwc__card[data-key="az"]');
  assert.equal(await page.locator('.pwc__row[data-id="zt:bolus"]').count(), 0);
  assert.match(await page.textContent('.pwc__left'), /^4 drugs left out because the app's two dose sources differ: /);
  assert.deepEqual(errs, []); await ctx.close();
});
