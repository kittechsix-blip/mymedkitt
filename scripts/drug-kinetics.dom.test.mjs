// Drug window kinetics strip (r08): components/drug-kinetics.js on real Chromium against docs/. Run: node --test scripts/drug-kinetics.dom.test.mjs
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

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

// off = true replaces drawKinetics with a no-op, so the same window can be read as the app drew it before this module
async function open({ off = false, width = 390, height = 780 } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block' });
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  await ctx.route((u) => !u.href.startsWith(base), (r) => r.abort()); // bundled data only: both runs must read the same drug text
  if (off) await ctx.route('**/components/drug-kinetics.js', (r) => r.fulfill({ contentType: 'text/javascript', body: 'export function drawKinetics(){}; export function findRun(){return null}; export const CELL=/x/;' }));
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html');
  await page.waitForTimeout(500);
  await page.evaluate(async () => {
    const ds = await import('./services/drug-service.js');
    await ds.initDrugs();
    const m = await import('./components/drug-store.js');
    window.__show = m.showDrugModal; window.__all = ds.getAllDrugs;
  });
  return { ctx, page, errs };
}

// Reads every drug window: per dose field, its textContent, state and (when drawn) the strip's cells.
async function sweep(page, width) {
  return page.evaluate((w) => {
    const out = [];
    for (const d of window.__all()) {
      window.__show(d.id);
      const win = document.querySelector('.drug-window');
      const cards = [...win.querySelectorAll('.info-page-drug-card')];
      const row = { id: d.id, texts: [], strips: [], overflow: [], hscroll: document.documentElement.scrollWidth > innerWidth + 1 };
      for (const c of cards) {
        const f = c.querySelector('.info-page-drug-regimen');
        if (!f) continue;
        row.texts.push(f.textContent);
        const st = f.querySelector('.r08-strip');
        if (st) {
          const ind = (c.querySelector('.info-page-drug-name')?.textContent || '').trim();
          const lbl = [...st.querySelectorAll('.r08-lbl')].map((x) => x.textContent);
          row.strips.push({ ind, n: lbl.length, labels: lbl, state: f.dataset.r08, interactive: !!st.querySelector('button, a, [tabindex]'), pointer: getComputedStyle(st).cursor === 'pointer' });
          const sr = st.getBoundingClientRect(), cr = c.getBoundingClientRect();
          if (sr.left < cr.left - 0.5 || sr.right > cr.right + 0.5 || st.scrollWidth > st.clientWidth + 1) row.overflow.push(ind);
        }
      }
      out.push(row);
      document.querySelectorAll('.drug-window, .drug-overlay').forEach((o) => (o.closest('.modal-overlay, .drug-overlay') || o).remove());
    }
    return out;
  }, width);
}

const EXPECT = [
  ['albuterol-neb', 'Hyperkalemia', ['Onset', 'Peak', 'Duration']],
  ['desmopressin', 'Uremic bleeding / platelet dysfunction', ['Onset', 'duration']],
  ['diphenhydramine', 'Acute dystonia (antipsychotic-induced)', ['Onset', 'Duration']],
  ['etomidate', 'Procedural sedation', ['Onset', 'Duration']],
  ['etomidate', 'RSI induction', ['Onset', 'Duration']],
  ['fentanyl', 'SCD pain crisis IV', ['Onset', 'Duration']],
  ['ketamine', 'RSI induction', ['Onset', 'Duration']],
  ['ketorolac', 'SCD pain crisis', ['Onset', 'Duration']],
  ['propofol', 'RSI induction', ['Onset', 'Duration']],
  ['rocuronium', 'RSI — rapid sequence intubation', ['Onset', 'Duration']],
  ['succinylcholine', 'RSI — rapid sequence intubation', ['Onset', 'Duration']],
  ['terbutaline', 'Hyperkalemia', ['Onset', 'Peak effect', 'Duration']],
  ['terbutaline', 'Tocolysis (Cord Prolapse / Shoulder Dystocia / Zavanelli)', ['Onset', 'Duration']],
];

const cache = {};
async function run(key, opts) {
  if (cache[key]) return cache[key];
  const { page, ctx, errs } = await open(opts);
  const res = await sweep(page, opts.width);
  await ctx.close();
  return (cache[key] = { res, errs });
}

test('every drug window: the fired set is exactly the 13 expected cards', async () => {
  const { res, errs } = await run('on390', { width: 390 });
  assert.ok(res.length >= 390, 'drugs opened: ' + res.length);
  const got = res.flatMap((d) => d.strips.map((s) => [d.id, s.ind, s.labels]));
  console.log('fired:', got.map((g) => g[0] + ' | ' + g[1] + ' | ' + g[2].join('/')).join('\n       '));
  const norm = (a) => a.map((x) => JSON.stringify([x[0], x[1].replace(/\s+/g, ' '), x[2]])).sort();
  assert.deepEqual(norm(got), norm(EXPECT));
  for (const d of res) for (const s of d.strips) { assert.equal(s.state, 'fired'); assert.equal(s.interactive, false); assert.equal(s.pointer, false); }
  assert.deepEqual(errs, []);
});

test('textContent of every dose field is identical with the module off and on, across all drugs', async () => {
  const { res: on } = await run('on390', { width: 390 });
  const { res: off, errs } = await run('off390', { width: 390, off: true });
  assert.equal(on.length, off.length);
  assert.equal(off.flatMap((d) => d.strips).length, 0, 'off run drew a strip');
  let fields = 0;
  for (let i = 0; i < on.length; i++) {
    assert.equal(on[i].id, off[i].id);
    assert.deepEqual([...on[i].texts].sort(), [...off[i].texts].sort(), on[i].id); // the app does not always order a drug's dose cards the same way twice
    fields += on[i].texts.length;
  }
  console.log('dose fields compared:', fields);
  assert.deepEqual(errs, []);
});

test('ketamine "Burns - procedural sedation" is declined (onset in brackets)', async () => {
  const { page, ctx } = await open();
  assert.equal(await page.evaluate(() => window.__show('ketamine')), true);
  const r = await page.evaluate(() => [...document.querySelectorAll('.drug-window .info-page-drug-card')].map((c) => ({ ind: c.querySelector('.info-page-drug-name')?.textContent.trim(), st: c.querySelector('.info-page-drug-regimen')?.dataset.r08, strip: !!c.querySelector('.r08-strip') })));
  const burns = r.find((x) => /^Burns/.test(x.ind));
  assert.ok(burns, JSON.stringify(r));
  assert.equal(burns.strip, false); assert.equal(burns.st, 'declined');
  assert.equal(r.find((x) => /RSI induction/.test(x.ind)).strip, true);
  await ctx.close();
});

for (const width of [320, 390, 1280]) {
  test(`no strip overflows its card and the page does not scroll sideways at ${width}px`, async () => {
    const { res, errs } = await run('on' + width, { width });
    assert.equal(res.flatMap((d) => d.strips).length, 13);
    for (const d of res) { assert.deepEqual(d.overflow, [], d.id); assert.equal(d.hscroll, false, d.id + ' page scrolls sideways'); }
    assert.deepEqual(errs, []);
  });
}

// Per-cell layout and text, on every strip at 320, 360 and 390
const CELLS = {
  'albuterol-neb|Hyperkalemia': ['Onset|30|minutes', 'Peak|90-120|minutes', 'Duration|2-4|hours'],
  'desmopressin|Uremic bleeding / platelet dysfunction': ['Onset|~30-60|min', 'duration|~4-8|hr'],
  'diphenhydramine|Acute dystonia (antipsychotic-induced)': ['Onset|5-15|min', 'Duration|4-6|hours'],
  'etomidate|Procedural sedation': ['Onset|15-45|seconds', 'Duration|5-15|minutes'],
  'etomidate|RSI induction': ['Onset|15-45|seconds', 'Duration|5-15|minutes'],
  'fentanyl|SCD pain crisis IV': ['Onset|2-3|min', 'Duration|30-60|min'],
  'ketamine|RSI induction': ['Onset|30-60|seconds', 'Duration|10-20|minutes'],
  'ketorolac|SCD pain crisis': ['Onset|10-15|min', 'Duration|4-6|hours'],
  'propofol|RSI induction': ['Onset|15-45|seconds', 'Duration|5-10|minutes'],
  'rocuronium|RSI — rapid sequence intubation': ['Onset|60-90|seconds', 'Duration|40-60|minutes'],
  'succinylcholine|RSI — rapid sequence intubation': ['Onset|3·|', 'Duration|3-8|minutes'],
  'terbutaline|Hyperkalemia': ['Onset|5|minutes', 'Peak effect|30-60|minutes', 'Duration|3-6|hours'],
  'terbutaline|Tocolysis (Cord Prolapse / Shoulder Dystocia / Zavanelli)': ['Onset|1-5|minutes', 'Duration|15-30|minutes'],
};
CELLS['succinylcholine|RSI — rapid sequence intubation'] = ['Onset|30-60|seconds', 'Duration|3-8|minutes'];

async function cellSweep(page) {
  return page.evaluate(() => {
    const out = [];
    const oneLine = (el) => { // every word of the element's own text sits on one line box
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const bad = [];
      while (w.nextNode()) { const t = w.currentNode;
        for (const m of t.nodeValue.matchAll(/\S+/g)) { const r = document.createRange(); r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length);
          if (new Set([...r.getClientRects()].map((q) => Math.round(q.top))).size > 1) bad.push(m[0]); } }
      return bad;
    };
    for (const d of window.__all()) {
      window.__show(d.id);
      for (const c of document.querySelectorAll('.drug-window .info-page-drug-card')) {
        const st = c.querySelector('.r08-strip'); if (!st) continue;
        const ind = (c.querySelector('.info-page-drug-name')?.textContent || '').trim().replace(/\s+/g, ' ');
        const cells = [...st.querySelectorAll('.r08-cell')];
        const rec = { key: d.id + '|' + ind, cells: [], hid: [], broke: [], cross: [] };
        cells.forEach((cell, i) => {
          const vis = (sel) => [...cell.querySelectorAll(sel)].map((e) => e.textContent).join('');
          const lbl = cell.querySelector('.r08-lbl').textContent, n = cell.querySelector('.r08-n'), u = cell.querySelector('.r08-u');
          const q = cell.querySelector('.r08-q'); 
          rec.cells.push([lbl, (q ? q.textContent : '') + n.textContent, u.textContent].join('|'));
          const val = cell.querySelector('.r08-val'), cs = getComputedStyle(val), cr = cell.getBoundingClientRect(), nr = n.getBoundingClientRect();
          const maxRight = cr.right - parseFloat(cs.paddingRight);
          if (nr.right > maxRight + 0.5 || nr.left < cr.left - 0.5) rec.cross.push(lbl + ' ' + n.textContent + ' right ' + nr.right.toFixed(1) + ' > ' + maxRight.toFixed(1));
          const nx = cells[i + 1]; if (nx && nr.right > nx.getBoundingClientRect().left + 0.5) rec.cross.push(n.textContent + ' overlaps next cell');
          rec.broke.push(...oneLine(cell.querySelector('.r08-lbl')), ...oneLine(u));
        });
        for (const h of st.querySelectorAll('.r08-hid')) { const r = h.getBoundingClientRect(); rec.hid.push([h.textContent, r.width, r.height]); }
        out.push(rec);
      }
      document.querySelectorAll('.drug-window, .drug-overlay').forEach((o) => (o.closest('.modal-overlay, .drug-overlay') || o).remove());
    }
    return out;
  });
}

for (const width of [320, 360, 390]) {
  test(`every cell at ${width}px: number inside its cell, no mid-word break, hidden separators empty, visible text as expected`, async () => {
    const { page, ctx, errs } = await open({ width });
    const recs = await cellSweep(page);
    await ctx.close();
    assert.equal(recs.length, 13);
    for (const r of recs) {
      const want = CELLS[r.key.replace(/\s+/g, ' ')];
      assert.ok(want, 'unexpected strip ' + r.key);
      assert.deepEqual(r.cells, want, r.key);
      assert.deepEqual(r.cross, [], r.key);
      assert.deepEqual(r.broke, [], r.key + ' word broken');
      for (const [t, w, h] of r.hid) { assert.match(t, /^[\s:.;]*$/, r.key + ' hid text'); assert.equal(w, 0, r.key); assert.equal(h, 0, r.key); }
    }
    assert.deepEqual(errs, []);
  });
}
