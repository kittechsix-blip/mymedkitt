// Drug window infusion mix labels (r06): components/drug-mix.js on real Chromium against docs/. Run: node --test scripts/drug-mix.dom.test.mjs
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

// off = true replaces drawMixLabels with a no-op, so the same window can be read as the app drew it before this module
async function open({ off = false, width = 390, height = 780 } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block' });
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  // Compare both renderers against the same bundled regimens. A background
  // Supabase refresh can otherwise change the input between the two sweeps.
  await ctx.route(url => url.origin !== new URL(base).origin, route => route.abort());
  if (off) await ctx.route('**/components/drug-mix.js', (r) => r.fulfill({ contentType: 'text/javascript', body: 'export function drawMixLabels(){}; export function findRecipes(){return []}; export function planMix(){return []}; export function textWithoutCaps(n){return n.textContent}' }));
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

// Reads every drug window: per regimen, its text without caption plates and (when labelled) the labels' cell texts.
async function sweep(page) {
  return page.evaluate(() => {
    const noCaps = (root) => { let o = ''; const w = (n) => { if (n.nodeType === 3) o += n.nodeValue; else if (n.nodeType === 1 && !n.classList.contains('mix-cap')) n.childNodes.forEach(w); }; root.childNodes.forEach(w); return o; };
    const vis = (root) => { let o = ''; const w = (n) => { if (n.nodeType === 3) o += n.nodeValue; else if (n.nodeType === 1 && !n.classList.contains('mix-cap') && !n.classList.contains('mix-hid')) n.childNodes.forEach(w); }; root.childNodes.forEach(w); return o.trim(); };
    const out = [];
    for (const d of window.__all()) {
      window.__show(d.id);
      const win = document.querySelector('.drug-window');
      const regs = [...win.querySelectorAll('.info-page-drug-regimen')];
      out.push({
        id: d.id,
        cards: regs.length,
        texts: regs.map((r) => noCaps(r)),
        state: regs.map((r) => r.dataset.mix || null),
        labs: regs.flatMap((r) => [...r.querySelectorAll('.mix-lab')].map((l) => ({
          cells: [...l.querySelectorAll(':scope > .mix-c')].map((c) => vis(c)),
          caps: [...l.querySelectorAll(':scope > .mix-c > .mix-cap')].map((c) => c.textContent),
        }))),
      });
      document.querySelectorAll('.drug-window, .drug-overlay').forEach((o) => (o.closest('.modal-overlay, .drug-overlay') || o).remove());
    }
    return out;
  });
}

const EXPECT = {
  epinephrine: [['1 mg', '100 mL NS', '10 mcg/mL'], ['1 mg', '250 mL NS', '4 mcg/mL']],
  norepinephrine: [['4 mg', '250 mL D5W', '16 mcg/mL'], ['8 mg', '250 mL', '32 mcg/mL']],
  oxytocin: [['20 units', '1L NS (or LR)'], ['20 units', '1 L NS']],
  papaverine: [['50 mg', '50 mL saline'], ['150 mg', '50 mL']],
  'regular-insulin': [['100 units', '100 mL NS', '1 U/mL']],
  'sodium-bicarbonate': [['150 mEq', '1 L D5W/sterile water'], ['150 mEq', '1 L D5W/sterile water']],
};

let cache;
async function both() {
  if (cache) return cache;
  const a = await open({ off: true }), b = await open();
  cache = { off: await sweep(a.page), on: await sweep(b.page), errs: [...a.errs, ...b.errs] };
  await a.ctx.close(); await b.ctx.close();
  return cache;
}

test('every drug window: exactly 6 drugs, 11 labels, expected cells', async () => {
  const { on } = await both();
  assert.equal(on.length >= 390, true, 'drugs opened: ' + on.length);
  const got = on.filter((d) => d.labs.length);
  const ids = got.map((d) => d.id).sort();
  console.log('labelled drugs:', ids.join(', '));
  assert.equal(got.length, 6, ids.join(','));
  assert.equal(got.reduce((n, d) => n + d.labs.length, 0), 11);
  assert.equal(got.reduce((n, d) => n + d.cards, 0), 37); // +2: two sodium-bicarbonate cocaine wide-QRS cards; +1: the pediatric bradycardia epinephrine card (no mix line)
  for (const d of got) {
    const key = Object.keys(EXPECT).find((k) => d.id === k);
    assert.ok(key, 'unexpected drug ' + d.id);
    console.log(d.id, JSON.stringify(d.labs.map((l) => l.cells)));
    assert.deepEqual(d.labs.map((l) => l.cells), EXPECT[key], d.id);
    for (const l of d.labs) assert.deepEqual(l.caps, ['Drug', 'Bag', 'Strength'].slice(0, l.cells.length));
  }
});

test('text of every regimen (without caption plates) equals what the app drew before; nothing LOST', async () => {
  const { on, off, errs } = await both();
  assert.equal(on.length, off.length);
  for (let i = 0; i < on.length; i++) {
    assert.equal(on[i].id, off[i].id);
    assert.deepEqual([...on[i].texts].sort(), [...off[i].texts].sort(), on[i].id); // the app does not always order a drug's dose cards the same way twice
    assert.ok(!on[i].state.includes('LOST'), on[i].id + ' LOST');
  }
  assert.deepEqual(errs, []);
});

async function openDrug(page, id) { assert.equal(await page.evaluate((i) => window.__show(i), id), true); }

test('oxytocin PPH: "(or LR)" is inside the Bag cell', async () => {
  const { page, ctx } = await open();
  await openDrug(page, 'oxytocin');
  const bags = await page.evaluate(() => [...document.querySelectorAll('.drug-window .mix-bag')].map((c) => [...c.childNodes].filter((n) => !(n.nodeType === 1 && (n.classList.contains('mix-cap') || n.classList.contains('mix-hid')))).map((n) => n.textContent).join('').trim()));
  assert.ok(bags.includes('1L NS (or LR)'), JSON.stringify(bags));
  await ctx.close();
});

test('no stray full stop opens the line after a label (insulin DKA, epinephrine anaphylaxis)', async () => {
  const { page, ctx } = await open();
  for (const id of ['regular-insulin', 'epinephrine']) {
    await openDrug(page, id);
    const r = await page.evaluate(() => {
      const out = [];
      for (const set of document.querySelectorAll('.drug-window .mix-set')) {
        let n = set.nextSibling, hidden = [], first = '';
        while (n) {
          if (n.nodeType === 1 && n.classList.contains('mix-hid')) { hidden.push(n.textContent); n = n.nextSibling; continue; }
          first = (n.textContent || '').trimStart().charAt(0); break;
        }
        out.push({ hidden, first });
      }
      return out;
    });
    assert.ok(r.length, id);
    for (const x of r) assert.notEqual(x.first, '.', id + ' ' + JSON.stringify(x));
    if (id === 'regular-insulin') assert.ok(r.some((x) => x.hidden.some((h) => h.includes('.'))), 'stop is in a .mix-hid span: ' + JSON.stringify(r));
    await page.evaluate(() => document.querySelectorAll('.drug-window').forEach((o) => (o.closest('.modal-overlay') || o).remove()));
  }
  await ctx.close();
});

test('labels are flat: not buttons, no pointer, caption plates are aria-hidden and unselectable; norepinephrine keeps its "or"', async () => {
  const { page, ctx } = await open();
  await openDrug(page, 'norepinephrine');
  const r = await page.evaluate(() => {
    const labs = [...document.querySelectorAll('.drug-window .mix-lab')];
    const cap = document.querySelector('.drug-window .mix-cap');
    return {
      n: labs.length,
      btn: labs.some((l) => l.matches('button') || l.closest('button') || l.querySelector('button')),
      pointer: labs.some((l) => [l, ...l.querySelectorAll('*')].some((e) => getComputedStyle(e).cursor === 'pointer')),
      roles: labs.map((l) => [l.getAttribute('role'), l.getAttribute('aria-label')]),
      ors: [...document.querySelectorAll('.drug-window .mix-or')].map((o) => o.textContent.trim()),
      capHidden: cap.getAttribute('aria-hidden'), capSel: getComputedStyle(cap).userSelect, capBg: getComputedStyle(cap).backgroundColor, capH: Math.round(cap.getBoundingClientRect().height),
      overflow: [...document.querySelectorAll('.drug-window .mix-lab')].some((l) => l.getBoundingClientRect().right > innerWidth + 1),
    };
  });
  assert.equal(r.n, 2); assert.equal(r.btn, false); assert.equal(r.pointer, false);
  assert.deepEqual(r.roles, [['group', 'Infusion mix'], ['group', 'Infusion mix']]);
  assert.deepEqual(r.ors, ['or']);
  assert.equal(r.capHidden, 'true'); assert.equal(r.capSel, 'none'); assert.equal(r.capBg, 'rgb(243, 232, 217)'); assert.ok(r.capH > 0);
  assert.equal(r.overflow, false);
  await ctx.close();
});

// widths: no label past its regimen field; at 390 and 1280 every label is one row of cells; at 320 no digit run splits across lines
for (const width of [320, 375, 390, 1280]) {
  test(`labels fit and numbers stay whole at ${width}px`, async () => {
    const { page, ctx } = await open({ width });
    const res = await page.evaluate(async () => {
      const out = { labs: 0, wide: [], rows: [], split: [] };
      for (const d of window.__all()) {
        window.__show(d.id);
        for (const lab of document.querySelectorAll('.drug-window .mix-lab')) {
          out.labs++;
          const field = lab.closest('.info-page-drug-regimen');
          if (lab.getBoundingClientRect().width > field.getBoundingClientRect().width + 0.5) out.wide.push(d.id);
          const cs = [...lab.querySelectorAll(':scope > .mix-c')];
          out.rows.push(new Set(cs.map((c) => Math.round(c.getBoundingClientRect().top))).size);
          for (const c of cs) {
            const w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement.closest('.mix-cap, .mix-hid') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
            while (w.nextNode()) {
              const t = w.currentNode, v = t.nodeValue;
              for (const m of v.matchAll(/\d[\d.,]*/g)) {
                const r = document.createRange(); r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length);
                const tops = new Set([...r.getClientRects()].map((q) => Math.round(q.top)));
                if (tops.size > 1) out.split.push(d.id + ':' + m[0]);
              }
            }
          }
        }
        document.querySelectorAll('.drug-window, .drug-overlay').forEach((o) => (o.closest('.modal-overlay, .drug-overlay') || o).remove());
      }
      return out;
    });
    assert.equal(res.labs, 11);
    assert.deepEqual(res.wide, []);
    assert.deepEqual(res.split, []);
    if (width >= 390) assert.deepEqual(res.rows.filter((n) => n !== 1), [], 'single row of cells');
    await ctx.close();
  });
}
