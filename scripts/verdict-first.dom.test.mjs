// Verdict-first result cards (Recommendation right under the title / joined to the safety bar) on real Chromium against docs/. Run: node --test scripts/verdict-first.dom.test.mjs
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
  await page.waitForSelector(SEL, { timeout: 8000 });
  await page.waitForTimeout(300);
  return { ctx, page, errs };
}

const info = (page) => page.evaluate((sel) => {
  const c = document.querySelector(sel); const kids = [...c.children];
  const rec = kids.find((k) => k.matches('.result-recommendation'));
  const bannerIdx = kids.findIndex((k) => k.matches('.safety-banner'));
  const recIdx = kids.indexOf(rec);
  const bodyIdx = kids.findIndex((k) => k.matches('.decision-card__body'));
  const titleIdx = kids.findIndex((k) => k.matches('.decision-card__title, .decision-card__result-badge'));
  return {
    recIdx, bannerIdx, bodyIdx, titleIdx, pos: rec?.dataset.recPos ?? null, long: rec ? 'recLong' in rec.dataset : false,
    joined: bannerIdx >= 0 && kids[bannerIdx].classList.contains('safety-banner--joined'),
    top: rec?.getBoundingClientRect().top ?? -1, text: rec?.textContent ?? '',
    pFont: rec?.querySelector('p') ? getComputedStyle(rec.querySelector('p')).fontSize : null,
    noHScroll: document.documentElement.scrollWidth <= document.documentElement.clientWidth,
  };
}, SEL);

test('safety-bar result: recommendation is the bar body, on the first screen', async () => {
  const { ctx, page, errs } = await open('abdominal-pain-hub/node/ap-aaa-verdict');
  const r = await info(page);
  assert.ok(r.bannerIdx >= 0, 'has safety banner');
  assert.equal(r.recIdx, r.bannerIdx + 1);
  assert.equal(r.pos, 'bar'); assert.ok(r.joined);
  assert.ok(r.top < 780, 'recommendation top ' + r.top);
  assert.ok(r.noHScroll);
  assert.match(r.text, /^Recommendation/);
  assert.deepEqual(errs, []);
  await ctx.close();
});

for (const route of ['anaphylaxis/node/anaph-mild', 'dka/node/dka-icu-orders']) {
  test('no-bar result ' + route + ': recommendation leads, before the body', async () => {
    const { ctx, page, errs } = await open(route);
    const r = await info(page);
    assert.equal(r.bannerIdx, -1, 'no safety banner');
    assert.equal(r.pos, 'lead');
    assert.equal(r.recIdx, r.titleIdx + 1);
    if (r.bodyIdx >= 0) assert.ok(r.recIdx < r.bodyIdx);
    assert.match(r.text, /^Recommendation/);
    assert.ok(r.noHScroll);
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}

test('long recommendation gets 18px paragraphs', async () => {
  const { ctx, page, errs } = await open('corneal-fb-removal/node/cfb-open-globe');
  const r = await info(page);
  assert.ok(r.text.length > 420, 'length ' + r.text.length);
  assert.ok(r.long, 'data-rec-long present');
  assert.equal(r.pFont, '18px');
  assert.match(r.text, /^Recommendation/);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('amber Safety Consideration bar: recommendation joined, amber edge', async () => {
  const { ctx, page, errs } = await open('abdominal-pain-hub/node/ap-aaa-excluded');
  const r = await info(page);
  assert.equal(r.pos, 'bar');
  assert.equal(r.recIdx, r.bannerIdx + 1);
  const edge = await page.evaluate(() => getComputedStyle(document.querySelector('.decision-card--active > .result-recommendation')).borderLeftColor);
  assert.equal(edge, 'rgb(230, 126, 0)');
  assert.deepEqual(errs, []);
  await ctx.close();
});

// the cream bullet marker belongs to the umber slab; on the bar's paper wash it must take the bar's edge colour
for (const route of ['ear-fb/node/earfb-battery', 'penile-zipper-release/node/pzr-urology-now']) {
  test('bar recommendation with bullets: markers visible on the paper wash ' + route, async () => {
    const { ctx, page, errs } = await open(route);
    const m = await page.evaluate(() => {
      const rec = document.querySelector('.decision-card--active > .result-recommendation');
      const mk = [...rec.querySelectorAll(':scope > p.chap-li .chap-mk')];
      return { pos: rec.dataset.recPos, n: mk.length, bgs: [...new Set(mk.map((e) => getComputedStyle(e).backgroundColor))], wash: getComputedStyle(rec).backgroundColor };
    });
    assert.equal(m.pos, 'bar');
    assert.ok(m.n > 0, 'has bullet markers');
    for (const bg of m.bgs) { assert.notEqual(bg, 'rgb(255, 233, 210)'); assert.notEqual(bg, m.wash); }
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}
