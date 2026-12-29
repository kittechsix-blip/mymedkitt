// Drug window "Used in" block. Real Chromium against docs/.
// Run: node --test scripts/drug-used-in.dom.test.mjs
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

const NAMES = { rocuronium: 'Rocuronium (Zemuron)', epinephrine: 'Epinephrine' };
async function open(id, width = 390, height = 780, nameOverride) {
  const name = nameOverride ?? NAMES[id];
  const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block', hasTouch: width < 600, isMobile: width < 600 });
  // Test this build's consult text, not the live database. An empty reply sends the app to its own copy without a console error.
  await ctx.route(/supabase\.co/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '[]' }));
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/drugs');
  await page.waitForSelector('.drug-formulary .tree-card');
  await page.locator('.drug-plate-field input').fill(name);
  await page.locator(`.tree-card[aria-label^="${name} —"]`).first().click();
  await page.waitForSelector('.drug-window .modal-body');
  await page.waitForTimeout(500);
  return { page, ctx, errs };
}

test('rocuronium: first screen, Show all / Show fewer, key opens consult, Back returns', async () => {
  const { page, ctx, errs } = await open('rocuronium');
  const r = await page.evaluate(() => {
    const w = document.querySelector('.drug-window'); const panel = w.querySelector('.info-modal-panel');
    const bottom = Math.min(innerHeight, panel.getBoundingClientRect().bottom);
    const sec = w.querySelector('.drug-used-in');
    const vis = (el) => { const b = el.getBoundingClientRect(); return b.top >= 0 && b.bottom <= bottom + 1; };
    const keys = [...sec.querySelectorAll('.drug-used-in__key')].filter((k) => !k.hidden);
    const more = sec.querySelector('.drug-used-in__more');
    const card = w.querySelector('.info-page-drug-card');
    return {
      heading: sec.querySelector('h2').textContent, scroll: panel.scrollTop, where: sec.dataset.where,
      indic: [...w.querySelectorAll('.info-page-section-heading')].some((h) => h.textContent.trim() === 'Indications'),
      keys: keys.length, keysVis: keys.every(vis), more: more?.textContent, moreVis: more ? vis(more) : false, moreCtl: more?.getAttribute('aria-controls') === sec.querySelector('.drug-used-in__list').id,
      cardTop: card.getBoundingClientRect().top, cardVisible: card.getBoundingClientRect().top < bottom - 20, headerBottom: w.querySelector('.modal-header').getBoundingClientRect().bottom,
      titles: [...sec.querySelectorAll('.drug-used-in__key')].map((k) => k.textContent),
    };
  });
  assert.equal(r.heading, 'Used in'); assert.equal(r.scroll, 0); assert.ok(r.indic);
  assert.equal(r.where, 'under-indications');
  assert.equal(r.keys, 4); assert.ok(r.keysVis, 'keys on first screen'); assert.match(r.more, /^Show all \d+$/); assert.ok(r.moreVis, 'Show all on first screen'); assert.ok(r.moreCtl);
  assert.ok(r.cardVisible && r.cardTop > r.headerBottom, 'first dose card top visible ' + r.cardTop);
  const N = Number(/\d+/.exec(r.more)[0]); assert.equal(r.titles.length, N); assert.ok(N > 4);
  console.log('rocuronium keys:', r.titles.join(' | '), '| where:', r.where);
  await page.locator('.drug-window .drug-used-in__more').click();
  assert.equal(await page.locator('.drug-window .drug-used-in__key:visible').count(), N);
  assert.equal(await page.locator('.drug-window .drug-used-in__more').textContent(), 'Show fewer');
  assert.equal(await page.locator('.drug-window .drug-used-in__more').getAttribute('aria-expanded'), 'true');
  await page.locator('.drug-window .drug-used-in__more').click();
  assert.equal(await page.locator('.drug-window .drug-used-in__key:visible').count(), 4);
  assert.equal(await page.locator('.drug-window .drug-used-in__more').textContent(), `Show all ${N}`);
  const prev = await page.evaluate(() => location.hash);
  await page.locator('.drug-window .drug-used-in__key').first().tap();
  await page.waitForFunction(() => /^#\/tree\/[^/]+\/node\/[^/]+$/.test(location.hash));
  await page.waitForTimeout(800);
  assert.equal(await page.locator('.drug-window').count(), 0, 'window gone');
  const hash = await page.evaluate(() => location.hash);
  const text = (await page.evaluate(() => document.body.innerText)).toLowerCase();
  const html = (await page.evaluate(() => document.body.innerHTML)).toLowerCase();
  assert.ok(text.includes('rocuronium') || html.includes('#/drug/rocuronium'), 'landing card names rocuronium: ' + hash);
  await page.evaluate(() => history.back());
  await page.waitForFunction((p) => location.hash === p, prev);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('epinephrine: block sits after Dosing; Show all reveals every key', async () => {
  const { page, ctx, errs } = await open('epinephrine');
  const r = await page.evaluate(() => {
    const sec = document.querySelector('.drug-window .drug-used-in');
    const prev = sec.previousElementSibling.querySelector('.info-page-section-heading')?.textContent.trim();
    return { where: sec.dataset.where, prev, titles: [...sec.querySelectorAll('.drug-used-in__key')].map((k) => k.textContent) };
  });
  assert.equal(r.where, 'after-dosing'); assert.equal(r.prev, 'Dosing');
  console.log('epinephrine keys:', r.titles.join(' | '), '| where:', r.where);
  await page.locator('.drug-window .drug-used-in__more').click();
  assert.equal(await page.locator('.drug-window .drug-used-in__key:visible').count(), r.titles.length);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a drug with no entries has no block', async () => {
  const { DRUG_USAGE } = await import(new URL('../docs/services/drug-usage-index.js', import.meta.url));
  const { ALL_DRUGS } = await import(new URL('../docs/data/drug-store.js', import.meta.url));
  const none = ALL_DRUGS.find((d) => !DRUG_USAGE[d.id] && d.dosing?.length && !/[()]/.test(d.name));
  assert.ok(none, 'a drug without entries exists');
  const { page, ctx, errs } = await open(none.id, 390, 780, none.name);
  assert.equal(await page.locator('.drug-window .drug-used-in').count(), 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('1280 wide: no horizontal scroll, keys not clipped', async () => {
  const { page, ctx, errs } = await open('rocuronium', 1280, 800);
  await page.locator('.drug-window .drug-used-in__more').click();
  const r = await page.evaluate(() => {
    const panel = document.querySelector('.drug-window .info-modal-panel').getBoundingClientRect();
    const ks = [...document.querySelectorAll('.drug-window .drug-used-in__key, .drug-window .drug-used-in__more')].filter((k) => !k.hidden);
    return { sw: [document.documentElement.scrollWidth, innerWidth], clipped: ks.filter((k) => { const b = k.getBoundingClientRect(); return b.left < panel.left - 1 || b.right > panel.right + 1 || k.scrollWidth > k.clientWidth + 1; }).length, n: ks.length };
  });
  assert.ok(r.sw[0] <= r.sw[1], 'h-scroll ' + r.sw.join('/'));
  assert.equal(r.clipped, 0); assert.ok(r.n > 4);
  assert.deepEqual(errs, []);
  await ctx.close();
});
