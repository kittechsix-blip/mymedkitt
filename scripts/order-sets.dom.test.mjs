// Order sets drawn as an order list (r02): components/order-sets.js on real Chromium against docs/. Run: node --test scripts/order-sets.dom.test.mjs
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
  return { ctx, page, errs };
}


const FIRED = [
  ['brain-herniation', 'hern-emergency', true], ['chd-peds', 'chd-resus'], ['delayed-sequence-intubation', 'dsi-setup'],
  ['hypotension-workup', 'shock-septic', true], ['hypothermia', 'hypo-transport-details'], ['laryngeal-trauma', 'larynx-observation'],
  ['medical-clearance-psych', 'mcp-full-workup'], ['misfits-peds', 'misfits-resus'], ['nat-screening', 'nat-comprehensive'],
  ['parkinson-ed', 'pd-dispo-icu', true], ['rv-assessment', 'rv-rsi-technique'], ['sepsis', 'sepsis-labs'],
];

async function probe(page, tree, node) {
  await page.goto(base + `app.html#/tree/${tree}/node/${node}`);
  await page.waitForSelector('.decision-card--active');
  await page.waitForTimeout(600);
  return page.evaluate(async ([tree, node]) => {
    const m = await import(`./data/trees/${tree}.js`);
    const nodes = Object.values(m).find((v) => Array.isArray(v) && v.some((n) => n && n.id === node));
    const summary = nodes.find((n) => n.id === node).summary;
    const p = document.querySelector('.decision-card--active > .card-summary.card-answer');
    const fs = p ? parseFloat(getComputedStyle(p).fontSize) : 0;
    const items = p ? [...p.querySelectorAll('.r02-item')] : [];
    const visible = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 2 && r.height > 2 && cs.clip !== 'rect(0px, 0px, 0px, 0px)'; };
    return {
      summary, text: p?.textContent ?? null, state: p?.dataset.r02 ?? null, paper: !!p?.classList.contains('r02-paper'),
      slabFs: fs, itemCount: items.length,
      itemFs: items.map((i) => parseFloat(getComputedStyle(i).fontSize)),
      overflow: items.map((i) => i.scrollWidth - i.clientWidth),
      itemBg: items.map((i) => getComputedStyle(i).backgroundImage + '|' + getComputedStyle(i).backgroundColor),
      sepVisible: [...(p?.querySelectorAll('.r02-sep') ?? [])].some(visible),
      headFs: p?.querySelector('.r02-head') ? parseFloat(getComputedStyle(p.querySelector('.r02-head')).fontSize) : 0,
      gridPresent: !!p?.querySelector('.r02-grid'),
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
    };
  }, [tree, node]);
}

for (const [tree, node, paper] of FIRED) {
  test(`${tree}/${node} at 390 px: order list, text byte-identical, tiles at slab size, no overflow${paper ? ', paper tiles filled' : ''}`, async () => {
    const { ctx, page, errs } = await open(390);
    const r = await probe(page, tree, node);
    assert.equal(r.state, 'fired');
    assert.equal(r.text, r.summary, 'textContent byte-identical to the node summary');
    assert.ok(r.itemCount >= 4, 'tiles drawn');
    assert.ok(!r.sepVisible, 'separators hidden');
    assert.ok(r.itemFs.every((f) => f >= r.slabFs - 0.01), 'tile font-size >= slab: ' + r.itemFs + ' vs ' + r.slabFs);
    assert.ok(r.headFs >= r.slabFs - 0.01, 'head font-size');
    assert.ok(r.overflow.every((o) => o <= 1), 'no tile overflows: ' + r.overflow);
    assert.ok(r.sw <= r.cw, 'no horizontal scroll');
    assert.equal(r.paper, !!paper, 'paper only on safety-banner cards');
    if (paper) assert.ok(r.itemBg.every((b) => b.includes('gradient') || !/rgba\(0, 0, 0, 0\)$/.test(b)), 'filled tiles: ' + r.itemBg[0]);
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}

test('sepsis/sepsis-labs at 1280 px', async () => {
  const { ctx, page, errs } = await open(1280);
  const r = await probe(page, 'sepsis', 'sepsis-labs');
  assert.equal(r.state, 'fired');
  assert.equal(r.text, r.summary);
  assert.ok(r.overflow.every((o) => o <= 1));
  assert.ok(r.itemFs.every((f) => f >= r.slabFs - 0.01));
  assert.ok(r.sw <= r.cw);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a dose-calc button inside a tile still opens its calculator', async () => {
  const { ctx, page, errs } = await open(390);
  await page.goto(base + 'app.html#/tree/misfits-peds/node/misfits-resus');
  await page.waitForSelector('.decision-card--active .r02-item');
  await page.waitForTimeout(400);
  const btn = page.locator('.decision-card--active .r02-item button').first();
  assert.ok(await btn.count() > 0, 'a button sits in a tile');
  await btn.click();
  await page.waitForSelector('.dose-popup-panel', { timeout: 3000 });
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('cards that are not order sets are untouched', async () => {
  const { ctx, page, errs } = await open(390);
  for (const [tree, node] of [['adult-uti', 'uti-dispo-decision'], ['aub', 'aub-disposition']]) {
    const r = await probe(page, tree, node);
    assert.ok(r.state === null || r.state.startsWith('declined'), `${node}: ${r.state}`);
    assert.equal(r.gridPresent, false);
    assert.equal(r.itemCount, 0);
    if (r.text !== null) assert.equal(r.text, r.summary);
  }
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('narrowing the window after load re-fits tiles: no tile overflows at 320', async () => {
  const { ctx, page, errs } = await open(844);
  for (const [tree, node] of [['sepsis', 'sepsis-labs'], ['medical-clearance-psych', 'mcp-full-workup'], ['brain-herniation', 'hern-emergency']]) {
    await page.setViewportSize({ width: 844, height: 800 });
    await page.goto(base + `app.html#/tree/${tree}/node/${node}`);
    await page.waitForSelector('.decision-card--active .r02-item');
    await page.waitForTimeout(500);
    await page.setViewportSize({ width: 320, height: 800 });
    await page.waitForTimeout(700);
    const r = await page.evaluate(() => {
      const items = [...document.querySelectorAll('.decision-card--active .r02-item')];
      return { over: items.map((i) => [i.textContent, i.scrollWidth - i.clientWidth]).filter(([, o]) => o > 1), sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
    });
    assert.deepEqual(r.over, [], `${node} overflowing tiles at 320`);
    assert.ok(r.sw <= r.cw, `${node} horizontal scroll`);
  }
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a failure inside the draw restores the slab and declines as error', async () => {
  const { ctx, page, errs } = await open(390);
  await page.goto(base + 'app.html#/tree/sepsis/node/sepsis-labs');
  await page.waitForSelector('.decision-card--active .r02-item');
  for (const mode of ['throw', 'mismatch']) {
    await page.evaluate(async (mode) => { (await import('./components/order-sets.js')).faultInjection.mode = mode; }, mode);
    await page.goto(base + 'app.html#/tree/medical-clearance-psych/node/mcp-full-workup');
    await page.waitForSelector('.decision-card--active .card-summary.card-answer');
    await page.waitForTimeout(500);
    const r = await page.evaluate(async () => {
      const m = await import('./data/trees/medical-clearance-psych.js');
      const nodes = Object.values(m).find((v) => Array.isArray(v) && v.some((n) => n && n.id === 'mcp-full-workup'));
      const p = document.querySelector('.decision-card--active .card-summary.card-answer');
      return { state: p.dataset.r02, text: p.textContent, summary: nodes.find((n) => n.id === 'mcp-full-workup').summary, marks: p.querySelectorAll('.r02-grid, .r02-item, .r02-head').length, cls: p.className };
    });
    assert.match(r.state, /^declined:(error|text-changed)$/, mode);
    assert.equal(r.text, r.summary, mode + ': text restored');
    assert.equal(r.marks, 0, mode + ': no r02 markup left');
    assert.ok(!/r02-orders/.test(r.cls));
  }
  await page.evaluate(async () => { (await import('./components/order-sets.js')).faultInjection.mode = null; });
  assert.deepEqual(errs, []);
  await ctx.close();
});
