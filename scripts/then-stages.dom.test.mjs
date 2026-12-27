// Staged courses as stage blocks (k02): components/then-stages.js on real Chromium against docs/. Run: node --test scripts/then-stages.dom.test.mjs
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


async function open(width = 390) {
  const ctx = await browser.newContext({ viewport: { width, height: 800 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(LS);
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html');
  await page.waitForTimeout(500);
  await page.evaluate(async () => {
    const m = await import('./components/then-stages.js');
    window.__draw = m.drawThenStages; window.__analyze = m.analyzeStages;
  });
  return { ctx, page, errs };
}

/** Build a card holding the given lines, attach it, draw, report. `lines` entries are text or {html}. */
const run = (page, lines) => page.evaluate(async (ls) => {
  const card = document.createElement('div'); card.className = 'decision-card';
  const el = document.createElement('div'); el.className = 'decision-card__body'; card.appendChild(el);
  for (const l of ls) { const p = document.createElement('p'); if (typeof l === 'string') p.textContent = l; else p.innerHTML = l.html; el.appendChild(p); }
  card.style.cssText = 'width:340px'; document.getElementById('main-content').prepend(card);
  const before = card.textContent, htmlBefore = card.innerHTML;
  const st = window.__draw(card);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const after = card.textContent, html1 = card.innerHTML;
  const st2 = window.__draw(card);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return {
    same: before === after, again: html1 === card.innerHTML, untouched: htmlBefore === html1, stats: st, stats2: st2,
    runs: [...card.querySelectorAll('.k2-run')].map((c) => ({ stages: c.querySelectorAll('.k2-cell').length, durs: [...c.querySelectorAll('.k2-dur')].map((d) => d.textContent.trim()), joins: [...c.querySelectorAll('.k2-join')].map((d) => d.textContent.trim()), text: c.textContent })),
    or: card.querySelectorAll('.k2-or').length,
  };
}, lines);

test('apixaban "10 mg BID x7d, then 5 mg BID" fires as 2 stages with the x7d tag', async () => {
  const { ctx, page, errs } = await open();
  const r = await run(page, ['Apixaban 10 mg BID x7d, then 5 mg BID']);
  assert.equal(r.runs.length, 1); assert.equal(r.runs[0].stages, 2);
  assert.deepEqual(r.runs[0].durs, ['x7d']); assert.deepEqual(r.runs[0].joins, ['then']);
  assert.ok(r.same && r.again); assert.equal(r.stats.fired, 1); assert.equal(r.stats2.fired, 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('rivaroxaban "15 mg BID x21d, then 20 mg daily" fires', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['Rivaroxaban 15 mg BID x21d, then 20 mg daily with food']);
  assert.equal(r.runs.length, 1); assert.deepEqual(r.runs[0].durs, ['x21d']);
  assert.ok(r.same);
  await ctx.close();
});

test('declines: "then reassess" (no quantity), piece over 64 chars; a 2-arrow line is left alone', async () => {
  const { ctx, page } = await open();
  const a = await page.evaluate(() => ({ nq: window.__analyze('Give 5 mg now, then reassess'), long: window.__analyze('Give ' + 'very long drug name '.repeat(4) + '5 mg then 10 mg'), two: window.__analyze('5 mg → 10 mg → 20 mg'), one: window.__analyze('5 mg → 10 mg') }));
  assert.equal(a.nq.runs.length, 0); assert.equal(a.nq.declined[0], 'no-quantity');
  assert.equal(a.long.runs.length, 0); assert.equal(a.long.declined[0], 'long');
  assert.equal(a.two.runs.length, 0); assert.equal(a.two.clauses, 0);
  assert.equal(a.one.runs.length, 1);
  const r = await run(page, ['Give 5 mg now, then reassess', 'Load 1 g → 2 g → 3 g']);
  assert.ok(r.untouched); assert.equal(r.runs.length, 0);
  await ctx.close();
});

test('", or" between two runs gives a .k2-or divider; text identical', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['Give 5 mg x2d then 10 mg x3d, or 4 mg x2d then 8 mg x3d']);
  assert.equal(r.runs.length, 2); assert.equal(r.or, 1); assert.ok(r.same && r.again);
  await ctx.close();
});

test('a link and a button inside a stage are the same nodes and still clickable', async () => {
  const { ctx, page } = await open();
  const r = await page.evaluate(async () => {
    const card = document.createElement('div'); card.className = 'decision-card'; card.style.width = '340px';
    const p = document.createElement('p');
    p.innerHTML = 'Give <button class="dose-calc-link" id="k2-btn">5 mg</button> x2d, then <a href="#/x" class="body-inline-link">10 mg</a> daily';
    card.append(p); document.getElementById('main-content').prepend(card);
    const btn = p.querySelector('button'), a = p.querySelector('a');
    window.__got = []; btn.addEventListener('click', () => window.__got.push('btn'));
    const before = card.textContent;
    window.__draw(card);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return { same: before === card.textContent, runs: card.querySelectorAll('.k2-run').length, nodes: p.querySelector('button') === btn && p.querySelector('a') === a };
  });
  assert.ok(r.same && r.nodes); assert.equal(r.runs, 1);
  await page.click('#k2-btn'); assert.deepEqual(await page.evaluate(() => window.__got), ['btn']);
  await ctx.close();
});

test('pe-outpatient-tx at 390 px: slab and More Details draw, text unchanged, no horizontal scroll', async () => {
  const { ctx, page, errs } = await open(390);
  await page.goto(base + 'app.html#/tree/pe-treatment/node/pe-outpatient-tx');
  await page.waitForSelector('.decision-card--active .k2-run');
  await page.waitForTimeout(500);
  const r = await page.evaluate(() => ({ n: document.querySelectorAll('.decision-card--active .k2-run').length, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  assert.ok(r.n >= 2); assert.ok(r.sw <= r.cw); assert.deepEqual(errs, []);
  await ctx.close();
});

test('review fixes 1: arrow as mapping / rule / condition / level declines; plain staged arrow still draws', async () => {
  const { ctx, page } = await open();
  const a = await page.evaluate(() => {
    const n = (t) => { const r = window.__analyze(t); return [r.runs.length, r.declined[0] || '']; };
    return {
      iff: n('If seizing > 5 min → give 10 mg IM'), eq: n('Rule: 10 mg = 5 mL → 20 mg'), ex: n('• Example: 200 mL/hr NS → becomes 100 mL/hr NS'),
      weight: n('Weight 70 kg → give 5 mg'), noDose: n('Give 5 mg → recheck in clinic'), level: n('• 10 mg/kg → ~15 μg/mL (low therapeutic)'),
      two: n('• 10 mg/kg → 5 mg\n'), q: n('C-SSRS Q2 → Q6 now'), ok: n('Prasugrel 60 mg loading → 10 mg daily'),
    };
  });
  for (const k of ['iff', 'eq', 'ex', 'weight', 'noDose', 'level', 'q']) assert.equal(a[k][0], 0, k);
  assert.equal(a.ok[0], 1);
  const r = await run(page, ['Salicylate 10 mg → 5 mg', 'Heparin 5 mg → 10 mg']); // two lines, one run each: both draw
  assert.equal(r.runs.length, 2);
  const m = await page.evaluate(() => window.__analyze('Heparin 5 mg → 10 mg; Insulin 2 U → 4 U')); // one block, two arrow runs: left alone
  assert.equal(m.runs.length, 0); assert.equal(m.declined[0], 'multi-arrow');
  await ctx.close();
});

test('review fixes 2: "A, B, then C" is not drawn as "B then C"', async () => {
  const { ctx, page } = await open();
  const a = await page.evaluate(() => ['PTT at baseline, 2-4h post-idarucizumab, then q12h.', 'Recheck K at baseline, 2h after insulin, then q4h', 'Secukinumab (≥30 kg) — 300 mg SC weekly × 5, then every 4 weeks'].map((t) => window.__analyze(t).runs.length));
  assert.deepEqual(a, [0, 0, 0]);
  await ctx.close();
});

test('review fixes 3: a last stage cut with its timing or a further stage still to come declines', async () => {
  const { ctx, page } = await open();
  const a = await page.evaluate(() => ['Give 5 mg x2d then 10 mg x3d (BID) for 4 days', 'Give 5 mg then 10 mg, 3 days', 'Give 5 mg then 10 mg (x3d)'].map((t) => window.__analyze(t).runs.length));
  assert.deepEqual(a, [0, 0, 0]);
  const ok = await page.evaluate(() => window.__analyze('Rivaroxaban 15 mg BID x21d then 20 mg daily (with food)').runs.length);
  assert.equal(ok, 1);
  await ctx.close();
});

test('review fixes 4: a sentence break inside a piece declines', async () => {
  const { ctx, page } = await open();
  const a = await page.evaluate(() => window.__analyze('NS acceptable. 500-1000 mL bolus, then 250 mL/hr'));
  assert.equal(a.runs.length, 0); assert.equal(a.declined[0], 'sentence');
  await ctx.close();
});

test('review fixes 5/6: no duration tag with a top-level OR; unclosed "(" in the lead declines; whitespace joiners are not aria-hidden', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['Ceftriaxone 1g IV in ED, then FQ PO at home OR cefpodoxime 200 mg BID x 10d', 'Rate (start 5 mg/h then 10 mg/h', 'Apixaban 10 mg x7d then 5 mg']);
  assert.equal(r.runs.length, 2); assert.deepEqual(r.runs[0].durs, []);
  const sr = await page.evaluate(() => [...document.querySelectorAll('.k2-sr')].map((e) => [e.textContent, e.getAttribute('aria-hidden')]));
  for (const [t, h] of sr) assert.equal(h === 'true', t.trim() !== '', JSON.stringify(t));
  await ctx.close();
});
