// Treatment as one order sheet on real Chromium against docs/. Run: node --test scripts/order-sheet.dom.test.mjs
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


const SEL = '.decision-card--active';
async function open(route, w = 390, h = 780) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/tree/' + route);
  await page.waitForSelector(SEL + ' .order-sheet', { timeout: 8000 });
  await page.waitForTimeout(300);
  return { ctx, page, errs };
}

// The node's treatment, loaded from the built data module the app itself uses.
const treatmentOf = (page, mod, exportName, id) => page.evaluate(async ([m, e, i]) => {
  const mod = await import(new URL('data/trees/' + m + '.js', location.href).href);
  return mod[e].find((n) => n.id === i).treatment;
}, [mod, exportName, id]);

const N = (s) => s.replace(/\s+/g, ' ').trim();

test('anaph-mild: one open order sheet, every string from the data', async () => {
  const { ctx, page, errs } = await open('anaphylaxis/node/anaph-mild');
  const tr = await treatmentOf(page, 'anaphylaxis', 'ANAPHYLAXIS_NODES', 'anaph-mild');
  const r = await page.evaluate(() => {
    const sec = document.querySelector('.decision-card--active .treatment-section');
    const sheets = sec.querySelectorAll('.order-sheet');
    const mon = sec.querySelector('.order-sheet__monitor');
    const cs = mon && getComputedStyle(mon);
    return {
      sheets: sheets.length,
      sheetsInDoc: document.querySelectorAll('.decision-card--active .order-sheet').length,
      summary: sec.querySelectorAll('.dosing-summary').length,
      details: sec.querySelectorAll('details').length,
      heading: sec.querySelector('h2.treatment-heading')?.textContent,
      tags: [...sec.querySelectorAll('.order-sheet__tag')].map((t) => t.textContent),
      orders: [...sec.querySelectorAll('.order-sheet__order')].map((o) => ({
        name: o.querySelector('.drug-regimen-name').textContent,
        link: !!o.querySelector('.drug-regimen-name button.body-inline-link[data-link-type="drug"][data-link-id]'),
        labels: [...o.querySelectorAll('.order-sheet__label')].map((l) => l.textContent),
        dose: o.querySelector('.order-sheet__dose .order-sheet__value').textContent,
        cells: [...o.querySelectorAll('.order-sheet__cell .order-sheet__value')].map((v) => v.textContent),
        notes: o.querySelector('.drug-regimen-notes')?.textContent ?? null,
        aria: o.getAttribute('aria-label'),
      })),
      monLabel: sec.querySelector('.order-sheet__monitor-label')?.textContent,
      monText: sec.querySelector('.treatment-monitoring')?.textContent,
      monVisible: !!mon && cs.display !== 'none' && cs.visibility !== 'hidden' && mon.getBoundingClientRect().height > 0,
      noHScroll: document.documentElement.scrollWidth <= window.innerWidth,
    };
  });
  assert.equal(r.sheets, 1); assert.equal(r.sheetsInDoc, 1);
  assert.equal(r.summary, 0); assert.equal(r.details, 0);
  assert.equal(r.heading, 'Treatment');
  assert.deepEqual(r.tags, ['1st', 'Alternative regimen']);
  const want = [tr.firstLine, tr.alternative];
  assert.equal(r.orders.length, want.length);
  want.forEach((d, i) => {
    const o = r.orders[i];
    assert.equal(o.name, d.drug); assert.ok(o.link, 'drug name is a drug-window link');
    assert.deepEqual(o.labels, ['Dose', 'Route', 'Frequency', 'Duration']);
    assert.equal(o.dose, d.dose);
    assert.deepEqual(o.cells, [d.route, d.frequency, d.duration]);
    assert.equal(N(o.notes), N(d.notes));
    assert.equal(o.aria, `${i ? 'Alternative regimen' : '1st'}: ${d.drug}`);
  });
  assert.equal(r.monLabel, 'Follow-up monitoring');
  assert.equal(N(r.monText), N(tr.monitoring));
  assert.ok(r.monVisible, 'monitoring visible with no click');
  assert.ok(r.noHScroll, 'no horizontal scroll');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('clicking the drug name opens the drug window', async () => {
  const { ctx, page, errs } = await open('anaphylaxis/node/anaph-mild');
  const link = page.locator('.order-sheet .drug-regimen-name button.body-inline-link').first();
  assert.ok(await link.count(), 'first drug has a link');
  const box = await link.boundingBox();
  assert.ok(box.height >= 20, 'link is a usable target');
  await link.click();
  await page.waitForSelector('.drug-window .modal-body', { timeout: 5000 });
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('pipe dose: stacked tiers, textContent byte-identical, no visible bar', async () => {
  const { ctx, page, errs } = await open('anticoag-reversal/node/acr-inr-tiers');
  const tr = await treatmentOf(page, 'anticoag-reversal', 'ANTICOAG_REVERSAL_NODES', 'acr-inr-tiers');
  const r = await page.evaluate(() => {
    const well = document.querySelector('.decision-card--active .order-sheet__dose .order-sheet__value');
    const visibleBar = [];
    const w = document.createTreeWalker(document.querySelector('.decision-card--active .order-sheet'), NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      if (!n.textContent.includes('|')) continue;
      const el = n.parentElement;
      if (getComputedStyle(el).display !== 'none' && el.getClientRects().length) visibleBar.push(n.textContent);
    }
    const tiers = [...well.querySelectorAll('.order-sheet__tier')];
    return { text: well.textContent, tiers: tiers.length, block: tiers.every((t) => getComputedStyle(t).display === 'block'), visibleBar };
  });
  assert.ok(r.tiers >= 2, 'tiers stacked');
  assert.ok(r.block);
  assert.equal(r.text, tr.firstLine.dose);
  assert.deepEqual(r.visibleBar, []);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('confidence tints the dose well only where the data carries it', async () => {
  const { ctx, page, errs } = await open('lyme-disease/node/lyme-carditis-severe');
  const tr = await treatmentOf(page, 'lyme-disease', 'LYME_DISEASE_NODES', 'lyme-carditis-severe');
  assert.equal(tr.firstLine.confidence, 'critical');
  assert.equal(tr.alternative.confidence, undefined);
  const wells = await page.evaluate(() => [...document.querySelectorAll('.decision-card--active .order-sheet__dose')].map((d) => ({ conf: d.getAttribute('data-confidence'), bg: getComputedStyle(d).backgroundColor })));
  assert.equal(wells.length, 2);
  assert.equal(wells[0].conf, 'critical');
  assert.equal(wells[0].bg, 'rgba(178, 34, 34, 0.12)');
  assert.equal(wells[1].conf, null);
  assert.equal(wells[1].bg, 'rgb(255, 255, 255)');
  assert.deepEqual(errs, []);
  await ctx.close();
});
