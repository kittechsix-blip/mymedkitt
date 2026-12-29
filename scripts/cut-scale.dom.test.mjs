// Cut points as a scale (j02): components/cut-scale.js on real Chromium against docs/. Run: node --test scripts/cut-scale.dom.test.mjs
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
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html');
  await page.waitForTimeout(500);
  await page.evaluate(async () => {
    const m = await import('./components/cut-scale.js');
    const t = await import('./components/card-typeset.js');
    window.__draw = m.drawCutScales; window.__tb = t.typesetBlock;
  });
  return { ctx, page, errs };
}

/** Build a NOT-attached .decision-card holding the given lines, optionally typeset, draw, report. `lines` entries are text or {html}. */
const run = (page, lines, { typeset = false, tag = 'p', cls = 'decision-card__body' } = {}) => page.evaluate(([ls, ts, tg, c]) => {
  const card = document.createElement('div'); card.className = 'decision-card';
  const el = document.createElement('div'); el.className = c; card.appendChild(el);
  for (const l of ls) { const p = document.createElement(tg); if (typeof l === 'string') p.textContent = l; else p.innerHTML = l.html; el.appendChild(p); }
  if (ts) window.__tb(el);
  const before = card.textContent;
  const htmlBefore = card.innerHTML;
  window.__draw(card);
  const after = card.textContent;
  const html1 = card.innerHTML;
  window.__draw(card);
  return {
    same: before === after, again: html1 === card.innerHTML, untouched: htmlBefore === html1,
    scales: card.querySelectorAll('.rsi-scale').length,
    strips: card.querySelectorAll('.rsi-scale--strip').length,
    ladders: card.querySelectorAll('.rsi-scale--ladder').length,
    cells: card.querySelectorAll('.rsi-scale--strip > .rsi-seg').length,
    cuts: [...card.querySelectorAll('.rsi-cut')].map((x) => x.textContent),
    rungs: card.querySelectorAll('.rsi-rung').length,
    hidden: [...card.querySelectorAll('.rsi-hide')].map((x) => x.textContent),
    buttons: card.querySelectorAll('button').length,
  };
}, [lines, typeset, tag, cls]);

test('asthma PEF line: 4-cell strip, text identical, separators kept (hidden)', async () => {
  const { ctx, page, errs } = await open();
  const r = await run(page, ['PEF ≥70% = discharge, 50-69% = observe, <50% = admit, <25% = ICU — prior intubation/ICU favors admission']);
  assert.ok(r.same && r.again);
  assert.equal(r.strips, 1); assert.equal(r.cells, 4);
  assert.deepEqual(r.cuts, ['≥70%', '50-69%', '<50%', '<25%']);
  assert.ok(r.hidden.includes(' = ') && r.hidden.includes(', '));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('DKA severity summary line draws (word + bracket form), text identical', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['Classify by pH/HCO3/BOHB: mild (7.25-7.30), moderate (7.00-7.24), severe (<7.00). ']);
  assert.ok(r.same && r.again);
  assert.equal(r.scales, 1); assert.deepEqual(r.cuts, ['(7.25-7.30)', '(7.00-7.24)', '(<7.00)']);
  await ctx.close();
});

test('a run of 3 "K 3.3-5.2: ..." style lines becomes one ladder', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['K <3.0: severe, replace IV with monitoring', 'K 3.0-3.5: moderate, replace orally', 'K 3.6-5.2: normal, no action']);
  assert.ok(r.same && r.again);
  assert.equal(r.ladders, 1); assert.equal(r.rungs, 3); assert.equal(r.scales, 1);
  await ctx.close();
});

test('two such lines are not a run: left exactly as drawn', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['K <3.0: severe, replace IV with monitoring', 'K 3.0-3.5: moderate, replace orally']);
  assert.ok(r.untouched); assert.equal(r.scales, 0);
  await ctx.close();
});

test('weight dose, dose link, time schedule: untouched', async () => {
  const { ctx, page } = await open();
  const w = await run(page, ['Load 0.1 mg/kg IV, then 0.05 mg/kg: >50 kg = 10 mg, <50 kg = 5 mg']);
  assert.ok(w.untouched, 'weight dose'); assert.equal(w.scales, 0);
  const d = await run(page, [{ html: 'PEF ≥70% = discharge, <50% = admit, then <button class="dose-calc-link">0.1 U/kg/hr</button> insulin' }]);
  assert.ok(d.untouched, 'dose link'); assert.equal(d.scales, 0); assert.equal(d.buttons, 1);
  const t = await run(page, ['Albuterol q 15 min x3, then q 1 h; ipratropium q 20 min x3']);
  assert.ok(t.untouched, 'time schedule'); assert.equal(t.scales, 0);
  await ctx.close();
});

test('"- " bullet run after card typeset still draws a ladder with identical textContent', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['- <50%: Medical management', '- 50-69%: Consider CEA/CAS', '- >=70%: CEA/CAS recommended'], { typeset: true });
  assert.ok(r.same && r.again);
  assert.equal(r.ladders, 1); assert.equal(r.rungs, 3);
  assert.ok(r.hidden.includes('- '), 'bullet marker kept in the DOM, hidden');
  await ctx.close();
});

test('a typeset line with *italic* inside a meaning still draws; text identical', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['• <10%: Severe deficiency, *TTP* confirmed', '• 10-20%: Possible TTP, repeat testing', '• >20%: Unlikely TTP'], { typeset: true });
  assert.ok(r.same && r.again); assert.equal(r.rungs, 3);
  await ctx.close();
});

/** Run drawCutScales with Element.replaceChildren stubbed by `stub(orig, nth, args)`; the stub is removed before the restore can matter. */
const forced = (page, lines, mode) => page.evaluate(([ls, m]) => {
  const card = document.createElement('div'); card.className = 'decision-card';
  const el = document.createElement('div'); el.className = 'decision-card__body'; card.appendChild(el);
  for (const l of ls) { const p = document.createElement('p'); p.innerHTML = l; el.appendChild(p); }
  const htmlBefore = card.innerHTML, before = card.textContent;
  const orig = Element.prototype.replaceChildren; let n = 0;
  Element.prototype.replaceChildren = function (...a) {
    n++;
    if (m === 'throw' && n === 2) { Element.prototype.replaceChildren = orig; throw new Error('forced'); }
    if (m === 'mismatch' && a.some((x) => x.classList?.contains('rsi-scale'))) { Element.prototype.replaceChildren = orig; a[0].append('X'); }
    return orig.apply(this, a);
  };
  try { window.__draw(card); } finally { Element.prototype.replaceChildren = orig; }
  return { same: card.textContent === before, html: card.innerHTML === htmlBefore, scales: card.querySelectorAll('.rsi-scale, [data-rsi-j02]').length };
}, [lines, mode]);

test('restore path: a throw midway through a run leaves the original lines, text and no half-filled wrapper', async () => {
  const { ctx, page } = await open();
  const r = await forced(page, ['• <10%: Severe, <strong>TTP</strong> confirmed', '• 10-20%: Possible TTP, repeat testing', '• >20%: Unlikely TTP'], 'throw');
  assert.ok(r.same, 'textContent'); assert.equal(r.scales, 0);
  await ctx.close();
});

test('restore path: text that would differ puts the original nodes back (inline strip)', async () => {
  const { ctx, page } = await open();
  const r = await forced(page, ['PEF ≥70% = discharge, 50-69% = observe, <50% = admit, <25% = <em>ICU</em> now'], 'mismatch');
  assert.ok(r.same, 'textContent'); assert.equal(r.scales, 0);
  await ctx.close();
});

test('feet / inches are not a band meaning ("> 5" over "ft for age")', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['Use the rule if height > 5 ft for age >= 2 years, < 5 ft for age < 2 years']);
  assert.ok(r.untouched);
  await ctx.close();
});
