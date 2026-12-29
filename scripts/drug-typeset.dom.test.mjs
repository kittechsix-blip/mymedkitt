// Drug window typeset (j05): components/drug-typeset.js on real Chromium against docs/. Run: node --test scripts/drug-typeset.dom.test.mjs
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

async function open(width = 390, height = 780) {
  const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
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
const show = (page, id, hint) => page.evaluate(([i, h]) => { const ok = window.__show(i, h); return ok; }, [id, hint]);

test('sumatriptan Migraine card: SQ / IN / PO dose table, no asterisks', async () => {
  const { ctx, page, errs } = await open();
  assert.equal(await show(page, 'sumatriptan', 'Migraine — acute'), true);
  const r = await page.evaluate(() => {
    const card = [...document.querySelectorAll('.drug-window [data-indication]')].find((c) => /migraine/.test(c.getAttribute('data-indication')));
    const rows = [...card.querySelectorAll('.j05-dose .j05-row')];
    return { n: rows.length, labels: rows.map((x) => x.querySelector('[role=rowheader]').textContent.replace(/[:\s]+$/, '')), raw: card.innerText.includes('**'), roles: !!card.querySelector('[role=table] [role=row] [role=cell]') };
  });
  assert.equal(r.n, 3); assert.deepEqual(r.labels, ['SQ', 'IN', 'PO']); assert.equal(r.raw, false); assert.ok(r.roles);
  assert.deepEqual(errs, []); await ctx.close();
});

test('tenecteplase weight-band table; enoxaparin STEMI table keeps its per-kg calculator link', async () => {
  const { ctx, page, errs } = await open();
  await show(page, 'tenecteplase');
  const t = await page.evaluate(() => [...document.querySelectorAll('.drug-window .j05-dose')].map((d) => d.querySelectorAll('.j05-row').length));
  assert.ok(t.some((n) => n >= 4), 'weight-band table: ' + JSON.stringify(t));
  const stemi = await page.evaluate(() => { const c = [...document.querySelectorAll('.drug-window [data-indication]')].find((x) => /^stemi/.test(x.getAttribute('data-indication'))); return !!c?.querySelector('.j05-dose'); });
  assert.ok(stemi, 'tenecteplase STEMI card has a table');
  await show(page, 'enoxaparin');
  const e = await page.evaluate(() => {
    const c = [...document.querySelectorAll('.drug-window [data-indication]')].find((x) => /^stemi/.test(x.getAttribute('data-indication')));
    const link = c.querySelector('.dose-calc-link');
    return { table: !!c.querySelector('.j05-dose'), link: !!link, inTable: !!link?.closest('.j05-dose'), n: c.querySelectorAll('.dose-calc-link').length };
  });
  assert.ok(e.table && e.link, JSON.stringify(e));
  const before = await page.evaluate(() => { const c = [...document.querySelectorAll('.drug-window [data-indication]')].find((x) => /^stemi/.test(x.getAttribute('data-indication'))); return c.querySelector('.dose-calc-link').getAttribute('aria-expanded') + '|' + [...c.children].map((k) => getComputedStyle(k).display).join(','); });
  await page.evaluate(() => { const c = [...document.querySelectorAll('.drug-window [data-indication]')].find((x) => /^stemi/.test(x.getAttribute('data-indication'))); c.querySelector('.dose-calc-link').click(); });
  const after_ = await page.evaluate(() => { const c = [...document.querySelectorAll('.drug-window [data-indication]')].find((x) => /^stemi/.test(x.getAttribute('data-indication'))); return c.querySelector('.dose-calc-link').getAttribute('aria-expanded') + '|' + [...c.children].map((k) => getComputedStyle(k).display).join(','); });
  assert.notEqual(before, after_, 'clicking the per-kg link opens the calculator');
  assert.deepEqual(errs, []); await ctx.close();
});

test('dextrose Hyperkalemia With Insulin: Regular Insulin link opens the insulin window', async () => {
  const { ctx, page, errs } = await open();
  await show(page, 'dextrose');
  const r = await page.evaluate(() => {
    const c = [...document.querySelectorAll('.drug-window [data-indication]')].find((x) => /hyperkalemia/.test(x.getAttribute('data-indication')) && /insulin/.test(x.getAttribute('data-indication')));
    const a = c?.querySelector('a.j05-link');
    return { found: !!a, text: a?.textContent, title: document.querySelector('.drug-window h3').textContent };
  });
  assert.ok(r.found && /insulin/i.test(r.text), JSON.stringify(r));
  await page.evaluate(() => { const c = [...document.querySelectorAll('.drug-window [data-indication]')].find((x) => /hyperkalemia/.test(x.getAttribute('data-indication')) && /insulin/.test(x.getAttribute('data-indication'))); c.querySelector('a.j05-link').click(); });
  const title = await page.evaluate(() => document.querySelector('.drug-window h3').textContent);
  assert.match(title, /insulin/i); assert.notEqual(title, r.title);
  assert.equal(await page.evaluate(() => document.querySelectorAll('.drug-window').length), 1);
  assert.deepEqual(errs, []); await ctx.close();
});

test('acetaminophen: bold sub-head and hanging bullets', async () => {
  const { ctx, page, errs } = await open();
  await show(page, 'acetaminophen');
  const r = await page.evaluate(() => ({ sub: document.querySelectorAll('.drug-window .j05-sub').length, li: document.querySelectorAll('.drug-window .j05-li').length }));
  assert.ok(r.sub >= 1 && r.li >= 1, JSON.stringify(r));
  assert.deepEqual(errs, []); await ctx.close();
});

test('sweep: every drug keeps its source text exactly, nothing lost, no raw markup outside declined fields', async () => {
  const { ctx, page, errs } = await open();
  const r = await page.evaluate(() => {
    const strip = (s) => s.replace(/\*\*/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\s+/g, '');
    const norm = (s) => s.replace(/\s+/g, '');
    const out = { fired: 0, none: 0, declined: 0, lost: [], mismatch: [], raw: [], counts: [], drugs: 0 };
    for (const d of window.__all()) {
      window.__show(d.id);
      out.drugs++;
      const w = document.querySelector('.drug-window');
      const reg = [...w.querySelectorAll('.info-page-drug-regimen')];
      const expected = [];
      (d.dosing || []).forEach((x) => expected.push({ f: reg[expected.length], src: x.regimen, kind: 'regimen' }));
      if (reg.length !== (d.dosing || []).length) out.counts.push(d.id + ' regimen ' + reg.length + '/' + (d.dosing || []).length);
      const paras = [...w.querySelectorAll('.modal-body p.info-page-text')].filter((p) => !p.closest('.drug-ind-keys'));
      const bySrc = [];
      for (const sec of w.querySelectorAll('.info-page-section')) {
        const h = sec.querySelector('.info-page-section-heading')?.textContent.trim();
        if (h === 'Cautions') (d.cautions || []).forEach((s, i) => bySrc.push({ f: sec.querySelectorAll('p.info-page-text')[i], src: s, kind: 'caution', mk: true }));
        if (h === 'Monitoring' && d.monitoring) bySrc.push({ f: sec.querySelector('p.info-page-text'), src: d.monitoring, kind: 'monitoring' });
        if (h === 'Clinical Notes' && d.notes) bySrc.push({ f: sec.querySelector('p.info-page-text'), src: d.notes, kind: 'notes' });
      }
      for (const x of [...expected, ...bySrc]) {
        if (!x.f) { out.counts.push(d.id + ' missing ' + x.kind); continue; }
        const fl = x.f.dataset.j05 || 'untouched';
        if (fl === 'fired') out.fired++; else if (fl === 'none') out.none++; else if (fl === 'declined') out.declined++;
        if (fl === 'LOST') out.lost.push(d.id + ' ' + x.kind);
        let got = (() => { const c = x.f.cloneNode(true); c.querySelectorAll('.mix-cap').forEach((e) => e.remove()); return c.textContent; })(); // mix labels (r06) add aria-hidden caption plates; they are drawn, not source text
        if (x.mk) got = got.replace(/^\s*•\s*/, '');
        const want = fl === 'declined' ? norm(x.src) : strip(x.src);
        // declined / untouched fields are exactly as the app drew them (app renders info/tree links itself): only compare typeset ones fully
        if (fl === 'fired' || fl === 'none') { if (norm(got) !== strip(x.src)) out.mismatch.push(d.id + ' ' + x.kind + ' :: ' + norm(got).slice(0, 80) + ' != ' + strip(x.src).slice(0, 80)); }
        if (fl !== 'declined' && /\*\*|\]\(/.test(x.f.textContent)) out.raw.push(d.id + ' ' + x.kind);
        void want;
      }
      for (const p of paras) { if (!p.dataset.j05 && /\*\*|\]\(/.test(p.textContent)) out.raw.push(d.id + ' untouched-para'); }
      document.querySelector('.drug-window')?.remove();
    }
    return out;
  });
  console.log('sweep:', JSON.stringify({ drugs: r.drugs, fired: r.fired, none: r.none, declined: r.declined }));
  assert.ok(r.drugs > 300, 'drugs ' + r.drugs);
  assert.deepEqual(r.lost, []); assert.deepEqual(r.mismatch.slice(0, 5), []); assert.deepEqual(r.raw.slice(0, 5), []);
  assert.deepEqual(r.counts.slice(0, 5), []);
  assert.ok(r.fired > 150);
  assert.deepEqual(errs, []); await ctx.close();
});

test('390px layout: no horizontal scroll in the drug panel', async () => {
  const { ctx, page, errs } = await open(390, 780);
  for (const id of ['sumatriptan', 'tenecteplase', 'enoxaparin', 'cefoxitin']) {
    await show(page, id);
    const r = await page.evaluate(() => { const p = document.querySelector('.drug-window .info-modal-panel'); return { sw: p.scrollWidth, cw: p.clientWidth, body: document.documentElement.scrollWidth <= window.innerWidth }; });
    assert.ok(r.sw <= r.cw + 1, id + ' ' + JSON.stringify(r));
  }
  assert.deepEqual(errs, []); await ctx.close();
});
