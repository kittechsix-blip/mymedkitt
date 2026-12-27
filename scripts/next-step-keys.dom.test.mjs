// Next-step keys under a calculator result. Real Chromium against docs/.
// Run: node --test scripts/next-step-keys.dom.test.mjs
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

async function open(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true, serviceWorkers: 'block', ...opts });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('body', { state: 'attached' });
  return { page, ctx, errs };
}
async function gotoCalc(page, id) {
  await page.evaluate((h) => { location.hash = h; }, `#/calculator/${id}`);
  await page.waitForSelector('.calculator-header--plate');
}
const flip = (page, re, tap = true) => {
  const sl = page.locator('.calculator-field', { hasText: re }).first().locator('.calculator-toggle-slider');
  return tap ? sl.tap() : sl.click();
};
const navCount = (page) => page.locator('.calculator-next-steps').count();

test('every map target resolves', async () => {
  const { MAP } = await import('../docs/components/next-step-keys.js');
  const { getCalculatorIds } = await import('../docs/components/calculator.js');
  const calcs = new Set(getCalculatorIds());
  for (const e of MAP) for (const [kind, id] of e.targets) {
    if (kind === 'calculator') assert.ok(calcs.has(id), `calculator ${id} missing`);
  }
  // consult targets resolve in the browser, against the category list
  const { page, ctx } = await open();
  const trees = [...new Set(MAP.flatMap((e) => e.targets).filter(([k]) => k === 'tree').map(([, id]) => id))];
  const found = await page.evaluate(async (want) => {
    const m = await import('./services/category-service.js');
    const all = m.getAllCategories().flatMap((c) => c.decisionTrees).map((t) => t.id);
    return want.filter((id) => all.includes(id));
  }, trees);
  assert.deepEqual(found.sort(), trees.sort());
  await ctx.close();
});

test('Wells PE: no key untouched; unlikely gives two keys; likely gives none', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'wells-pe');
  assert.equal(await navCount(page), 0);
  await flip(page, /Clinical signs\/symptoms of DVT/i);
  await page.waitForSelector('.calculator-next-steps');
  const info = await page.evaluate(() => {
    const d = document.getElementById('calc-score-display'); const n = document.querySelector('.calculator-next-steps');
    return {
      sibling: d.nextElementSibling === n,
      hrefs: [...n.querySelectorAll('a')].map((a) => a.getAttribute('href')),
      head: n.querySelector('.calculator-next-steps__head')?.textContent,
      gap: n.getBoundingClientRect().top - d.getBoundingClientRect().bottom,
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
    };
  });
  assert.ok(info.sibling);
  assert.deepEqual(info.hrefs, ['#/calculator/age-adjusted-ddimer', '#/calculator/perc-rule']);
  assert.equal(info.head, 'Next');
  assert.ok(info.gap >= 0 && info.gap <= 20, 'gap ' + info.gap);
  assert.ok(info.sw <= info.cw, `h-scroll ${info.sw} > ${info.cw}`);
  await flip(page, /PE is #1 diagnosis/i); // 6 points: PE Likely
  await page.waitForFunction(() => /PE Likely/.test(document.getElementById('calc-score-display').textContent));
  assert.equal(await navCount(page), 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('PERC: one toggle gives one full-width key with subtitle; all ticked gives none', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'perc-rule');
  await flip(page, /Age < 50/i);
  await page.waitForSelector('.calculator-next-steps');
  const k = await page.evaluate(() => {
    const n = document.querySelector('.calculator-next-steps'); const a = n.querySelector('a'); const sub = a.querySelector('.calculator-next-key__sub');
    return { count: n.querySelectorAll('a').length, text: a.querySelector('.calculator-next-key__label').textContent.replace(/\s+/g, ' ').trim(),
      subVisible: !!sub && sub.getBoundingClientRect().height > 0, subText: sub?.textContent, aw: a.getBoundingClientRect().width, nw: n.getBoundingClientRect().width };
  });
  assert.equal(k.count, 1);
  assert.equal(k.text, 'Next: Age-Adjusted D-dimer');
  assert.ok(k.subVisible && k.subText);
  assert.ok(k.aw >= k.nw - 2, `not full width ${k.aw}/${k.nw}`);
  for (const re of [/No hemoptysis/i, /Heart rate < 100/i, /SpO/i, /No estrogen/i, /No prior DVT/i, /No unilateral leg/i, /No surgery/i]) await flip(page, re);
  await page.waitForFunction(() => /PERC Negative/.test(document.getElementById('calc-score-display').textContent));
  assert.equal(await navCount(page), 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('tapping the D-dimer key opens that calculator', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'perc-rule');
  await flip(page, /Age < 50/i);
  await page.waitForSelector('.calculator-next-key');
  await page.locator('.calculator-next-key').first().tap();
  await page.waitForFunction(() => location.hash === '#/calculator/age-adjusted-ddimer');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('desktop 1280: Wells PE shows the key row', async () => {
  const { page, ctx, errs } = await open({ viewport: { width: 1280, height: 900 }, hasTouch: false, isMobile: false });
  await gotoCalc(page, 'wells-pe');
  await flip(page, /Clinical signs\/symptoms of DVT/i, false);
  await page.waitForSelector('.calculator-next-steps--row');
  const r = await page.evaluate(() => {
    const d = document.getElementById('calc-score-display'); const n = document.querySelector('.calculator-next-steps');
    const keys = [...n.querySelectorAll('a')].map((a) => a.getBoundingClientRect());
    return { n: keys.length, sameRow: Math.abs(keys[0].top - keys[1].top) < 2, gap: n.getBoundingClientRect().top - d.getBoundingClientRect().bottom, sib: d.nextElementSibling === n };
  });
  assert.equal(r.n, 2); assert.ok(r.sameRow); assert.ok(r.sib);
  assert.ok(r.gap >= 0 && r.gap <= 20, 'gap ' + r.gap);
  assert.deepEqual(errs, []);
  await ctx.close();
});
