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
