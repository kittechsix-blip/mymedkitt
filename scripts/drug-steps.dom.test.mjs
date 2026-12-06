// Drug window dose steps (k01): components/drug-steps.js on real Chromium against docs/. Run: node --test scripts/drug-steps.dom.test.mjs
// Baseline = the same app with drug-steps.js swapped for a no-op, so "unchanged" is measured, not assumed.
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

async function open(width = 390, height = 780, { steps = true } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block' });
  // no outside network (Supabase etc.): the test reads only the bundled data
  await ctx.route((u) => !/^(127\.0\.0\.1|localhost)$/.test(u.hostname), (r) => r.abort());
  if (!steps) await ctx.route('**/components/drug-steps.js', (r) => r.fulfill({ contentType: 'text/javascript', body: 'export function drawDoseSteps() {}' }));
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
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
const show = (page, id, hint) => page.evaluate(([i, h]) => window.__show(i, h), [id, hint]);

const sweep = (page) => page.evaluate(() => {
  const out = [];
  for (const d of window.__all()) {
    window.__show(d.id);
    const w = document.querySelector('.drug-window');
    out.push({
      id: d.id,
      regs: [...w.querySelectorAll('.info-page-drug-regimen')].map((f) => ({ t: f.textContent, b: f.querySelectorAll('button').length, k: f.dataset.k01 || '', j: f.dataset.j05 || '', steps: f.querySelectorAll('.k01-step').length, st: [...f.querySelectorAll('.k01-step')].map((x) => x.textContent), tbl: f.querySelectorAll('.k01-tbl').length })),
      cardBtn: w.querySelectorAll('.info-page-drug-card button').length,
      text: w.textContent,
    });
    w.remove();
  }
  return out;
});

test('sweep: every dose card keeps its text and keys exactly; nothing LOST', async () => {
  const a = await open(390, 780, { steps: false });
  const base_ = await sweep(a.page); await a.ctx.close();
  const b = await open();
  const now = await sweep(b.page);
  const c = { drugs: now.length, fired: 0, declined: 0, skip: 0, lost: 0, other: 0, steps: 0, tables: 0 };
  assert.equal(now.length, base_.length); assert.ok(now.length > 300, 'drugs ' + now.length);
  const diff = [];
  now.forEach((d, i) => {
    const o = base_[i];
    assert.equal(d.id, o.id);
    if (d.text !== o.text) diff.push(d.id + ' window text');
    if (d.cardBtn !== o.cardBtn) diff.push(d.id + ' buttons');
    assert.equal(d.regs.length, o.regs.length, d.id);
    d.regs.forEach((r, j) => {
      if (r.t !== o.regs[j].t) diff.push(d.id + ' regimen ' + j + ' text');
      if (r.b !== o.regs[j].b) diff.push(d.id + ' regimen ' + j + ' keys');
      if (o.regs[j].k) diff.push(d.id + ' baseline already marked');
      if (r.k === 'fired') { c.fired++; c.steps += r.steps; c.tables += r.tbl; if (r.steps < 2 && r.tbl !== 1) diff.push(d.id + ' fired with no structure');
        r.st.forEach((x) => { if (/^\s*(?:then\s+)?(?:max(?:imum)?|target)\b/i.test(x) || /\b(?:options?|alternativ\w*|optional)\b|\sOR\s/i.test(x)) diff.push(d.id + ' step reads as a ceiling or an alternative: ' + x.slice(0, 40)); }); }
      else if (r.k === 'declined') c.declined++; else if (r.k === 'skip') c.skip++; else if (r.k === 'LOST') c.lost++; else c.other++;
    });
  });
  console.log('k01 sweep:', JSON.stringify(c));
  assert.deepEqual(diff.slice(0, 5), []); assert.equal(c.lost, 0); assert.equal(c.other, 0);
  assert.ok(c.fired > 50, 'fired ' + c.fired); assert.ok(c.tables >= 1);
  assert.deepEqual(b.errs, []); await b.ctx.close();
});

test('esmolol A-Fib rate control: numbered steps, per-kg keys stay with their dose and still open the calculator', async () => {
  const { ctx, page, errs } = await open();
  await show(page, 'esmolol', 'A-Fib rate control');
  const r = await page.evaluate(() => {
    const card = [...document.querySelectorAll('.drug-window [data-indication]')].find((c) => /a-fib rate/i.test(c.getAttribute('data-indication')));
    const f = card.querySelector('.info-page-drug-regimen');
    const keys = [...f.querySelectorAll('.dose-calc-link')];
    return { k: f.dataset.k01, steps: f.querySelectorAll('.k01-step').length, keys: keys.length, keysInSteps: keys.filter((k) => k.closest('.k01-step')).length, roles: f.querySelector('[role=list] > [role=listitem]') !== null, counter: getComputedStyle(f.querySelector('.k01-step'), '::before').content };
  });
  assert.equal(r.k, 'fired'); assert.ok(r.steps >= 2, JSON.stringify(r)); assert.ok(r.keys >= 1 && r.keysInSteps === r.keys, JSON.stringify(r)); assert.ok(r.roles);
  assert.match(r.counter, /1/);
  const open_ = () => page.evaluate(() => { const c = [...document.querySelectorAll('.drug-window [data-indication]')].find((x) => /a-fib rate/i.test(x.getAttribute('data-indication'))); return [...c.children].map((k) => getComputedStyle(k).display).join(','); });
  const before = await open_();
  await page.evaluate(() => { const c = [...document.querySelectorAll('.drug-window [data-indication]')].find((x) => /a-fib rate/i.test(x.getAttribute('data-indication'))); c.querySelector('.k01-step .dose-calc-link').click(); });
  assert.notEqual(before, await open_(), 'clicking the per-kg key opens the calculator');
  assert.deepEqual(errs, []); await ctx.close();
});

test('insulin lispro correction scale is a real table with rows', async () => {
  const { ctx, page, errs } = await open();
  await show(page, 'insulin-lispro');
  const r = await page.evaluate(() => {
    const t = document.querySelector('.drug-window .k01-tbl');
    return t && { rows: t.querySelectorAll('[role=row]').length, heads: t.querySelectorAll('[role=columnheader]').length, cells: t.querySelectorAll('[role=cell]').length, cols: t.style.getPropertyValue('--k01-cols') };
  });
  assert.ok(r, 'no .k01-tbl in insulin-lispro'); assert.ok(r.rows >= 3 && r.heads >= 2 && r.cells >= 2, JSON.stringify(r));
  assert.deepEqual(errs, []); await ctx.close();
});

test('390px: no horizontal scroll in the drug panel (steps and table drugs)', async () => {
  const { ctx, page, errs } = await open(390, 780);
  for (const id of ['esmolol', 'amiodarone', 'baclofen', 'tranexamic-acid', 'insulin-lispro']) {
    if (!(await show(page, id))) continue;
    const r = await page.evaluate(() => { const p = document.querySelector('.drug-window .info-modal-panel'); return { sw: p.scrollWidth, cw: p.clientWidth, doc: document.documentElement.scrollWidth <= window.innerWidth }; });
    assert.ok(r.sw <= r.cw + 1 && r.doc, id + ' ' + JSON.stringify(r));
  }
  assert.deepEqual(errs, []); await ctx.close();
});
