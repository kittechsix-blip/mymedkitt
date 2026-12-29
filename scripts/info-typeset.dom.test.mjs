// Reference-sheet typeset (components/info-typeset.js) on real Chromium against docs/. Run: node --test scripts/info-typeset.dom.test.mjs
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


async function open(id, width = 390) {
  const ctx = await browser.newContext({ viewport: { width, height: 800 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(LS);
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/info/' + id);
  await page.waitForSelector('.info-modal-body .info-page-section, .info-modal-body .info-page-stop-body');
  await page.waitForTimeout(300);
  return { ctx, page, errs };
}

const strip = (t) => t.replace(/[*_]/g, '').replace(/\s+/g, ' ').trim();

test('cord-tocolysis-guide: markers drawn, term list, sub-head, citations alive', async () => {
  const { ctx, page, errs } = await open('cord-tocolysis-guide');
  const r = await page.evaluate(() => {
    const body = document.querySelector('.info-modal-body');
    const w = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
    let raw = 0; for (let n = w.nextNode(); n; n = w.nextNode()) if (n.data.includes('**')) raw++;
    return {
      raw,
      strong: [...body.querySelectorAll('strong')].some((s) => s.textContent.includes('0.25 mg')),
      terms: [...body.querySelectorAll('.info-sheet-terms .info-sheet-term')].map((t) => t.textContent.trim()),
      subs: [...body.querySelectorAll('h3.info-sheet-sub')].map((h) => h.textContent.trim()),
    };
  });
  assert.equal(r.raw, 0, 'no raw ** left');
  assert.ok(r.strong, 'strong with 0.25 mg');
  for (const k of ['Onset:', 'Duration:', 'May repeat:']) assert.ok(r.terms.includes(k), k + ' in ' + JSON.stringify(r.terms));
  assert.ok(r.subs.includes('Watch for:'), JSON.stringify(r.subs));
  const cites = page.locator('.info-modal-body .cite-link');
  if (await cites.count()) { await cites.first().click(); await page.waitForTimeout(150); }
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('tricks-airway: source line italic, no sub-heads inside workshop cards', async () => {
  const { ctx, page, errs } = await open('tricks-airway');
  const r = await page.evaluate(() => {
    const src = document.querySelector('.workshop-card p.workshop-card__source');
    return {
      hasEm: !!src?.querySelector('em'),
      underscores: src ? src.textContent.includes('_') : null,
      subsInCard: document.querySelectorAll('.workshop-card h3.info-sheet-sub').length,
    };
  });
  assert.ok(r.hasEm, 'em in Source line');
  assert.equal(r.underscores, false);
  assert.equal(r.subsInCard, 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

for (const id of ['intuss-red-flags', 'tpe-cmv-dosing']) {
  test(id + ': opens clean and is typeset', async () => {
    const { ctx, page, errs } = await open(id);
    const r = await page.evaluate(() => {
      const b = document.querySelector('.info-modal-body');
      return { sub: b.querySelectorAll('h3.info-sheet-sub').length, terms: b.querySelectorAll('.info-sheet-terms').length, em: b.querySelectorAll('.info-sheet-e').length };
    });
    assert.ok(r.sub + r.terms + r.em >= 1, JSON.stringify(r));
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}

test('second typeset pass is a no-op on text (full preservation verified separately)', async () => {
  for (const id of ['cord-tocolysis-guide', 'tricks-airway', 'intuss-red-flags', 'tpe-cmv-dosing']) {
    const { ctx, page } = await open(id);
    // rebuild the same sheet without typesetting: the module is not exposed, so re-run it on a clone of a
    // freshly typeset copy is meaningless; instead assert typesetting is idempotent on text (second pass changes nothing)
    const r = await page.evaluate(async () => {
      const { typesetInfoSheet } = await import('./components/info-typeset.js');
      const b = document.querySelector('.info-modal-body');
      const t0 = b.textContent;
      typesetInfoSheet(b);
      return { same: b.textContent === t0 };
    });
    assert.ok(r.same, id + ': second pass changed text');
    await ctx.close();
  }
});

test('synthetic rules', async () => {
  const { ctx, page } = await open('cord-tocolysis-guide');
  const r = await page.evaluate(async () => {
    const { typesetInfoSheet } = await import('./components/info-typeset.js');
    const body = document.createElement('div'); body.className = 'info-modal-body';
    const sec = document.createElement('div'); sec.className = 'info-page-section';
    const lines = ['5 * 3 = 15', 'snake_case', 'HLA-B*5701', '**Onset:** 1 min', '**Duration:** 5 min', '**Watch for:**', 'Check the airway.', '**Do not give**', 'Anything by mouth.'];
    for (const l of lines) { const p = document.createElement('p'); p.className = 'info-page-text'; p.textContent = l; sec.appendChild(p); }
    body.appendChild(sec);
    const before = body.textContent;
    typesetInfoSheet(body);
    const ps = [...sec.children];
    return {
      before, after: body.textContent,
      plain: ps.slice(0, 3).map((p) => p.textContent),
      terms: [...body.querySelectorAll('.info-sheet-terms .info-sheet-term')].map((t) => t.textContent.trim()),
      subs: [...body.querySelectorAll('h3.info-sheet-sub')].map((h) => h.textContent),
      doNot: [...body.querySelectorAll('p')].some((p) => p.querySelector(':scope > strong')?.textContent === 'Do not give'),
    };
  });
  assert.deepEqual(r.plain, ['5 * 3 = 15', 'snake_case', 'HLA-B*5701']);
  assert.deepEqual(r.terms, ['Onset:', 'Duration:']);
  assert.deepEqual(r.subs, ['Watch for:']);
  assert.ok(r.doNot, 'warning bold line stays a bold line');
  assert.equal(strip(r.after), strip(r.before));
  await ctx.close();
});

test('del-vs-dementia: comparison section is two columns, stacks at 340, text intact', async () => {
  const probe = () => {
    const secs = [...document.querySelectorAll('.info-modal-body .info-page-section')];
    const cmp = secs.find((s) => s.querySelector('.info-page-section-heading')?.textContent.includes('Comparison'));
    const lis = cmp ? [...cmp.querySelectorAll(':scope > p.info-sheet-li')] : [];
    return {
      found: !!cmp, cls: !!cmp?.classList.contains('info-sheet-cmp'),
      second: secs[1] ? secs[1].classList.contains('info-sheet-cmp') : null,
      text: cmp?.textContent ?? '',
      a: lis[0] ? { t: lis[0].offsetTop, l: lis[0].offsetLeft } : null,
      b: lis[1] ? { t: lis[1].offsetTop, l: lis[1].offsetLeft } : null,
      hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    };
  };
  const wide = await open('del-vs-dementia', 390);
  const r = await wide.page.evaluate(probe);
  assert.ok(r.found, 'Comparison section found');
  assert.ok(r.cls, 'Comparison section has info-sheet-cmp');
  assert.equal(r.second, false, 'second section is not a comparison');
  assert.ok(r.text.includes('Delirium: Acute (hours to days)'), 'text intact');
  assert.equal(r.a.t, r.b.t, 'same row');
  assert.notEqual(r.a.l, r.b.l, 'different columns');
  assert.equal(r.hscroll, false, 'no horizontal scroll');
  assert.deepEqual(wide.errs, []);
  await wide.ctx.close();
  const narrow = await open('del-vs-dementia', 340);
  const n = await narrow.page.evaluate(probe);
  assert.ok(n.b.t > n.a.t, 'stacked at 340');
  await narrow.ctx.close();
});
