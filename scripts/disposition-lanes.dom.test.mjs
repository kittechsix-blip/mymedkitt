// Disposition drawn as two lanes (r03): components/disposition-lanes.js on real Chromium against docs/. Run: node --test scripts/disposition-lanes.dom.test.mjs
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

// [tree, node, module export holding the nodes is found by scanning the module]
const CARDS = [
  ['adult-uti', 'uti-dispo-decision'], ['aub', 'aub-disposition'], ['chs', 'chs-disposition'], ['cluster-headache', 'cluster-dispo'],
  ['constipation', 'const-disposition'], ['optic-neuritis', 'on-dispo'], ['pnes', 'pnes-disposition'], ['pta-drainage', 'pta-disposition-decision'],
  ['trigeminal-neuralgia', 'tn-disposition'], ['xylazine-toxicity', 'xyl-dispo-assess'],
];

async function probe(page, tree, node) {
  await page.goto(base + `app.html#/tree/${tree}/node/${node}`);
  await page.waitForSelector('.decision-card--active');
  await page.waitForTimeout(400);
  return page.evaluate(async ([tree, node]) => {
    const m = await import(`./data/trees/${tree}.js`);
    const nodes = Object.values(m).find((v) => Array.isArray(v) && v.some((n) => n && n.id === node));
    const summary = nodes.find((n) => n.id === node).summary;
    const p = document.querySelector('.decision-card--active > p.card-summary.card-answer');
    const root = p?.querySelector('.r03');
    const head = root?.querySelector('.r03-head'), row = root?.querySelector('.r03-row');
    return {
      summary, text: p?.textContent ?? null, fired: !!root,
      layout: root?.dataset.layout ?? null, role: root?.getAttribute('role') ?? null,
      lanes: root ? [...root.querySelectorAll('.r03-lane')].map((l) => ({ cls: l.classList.contains('r03-lane--go') ? 'go' : 'stay', role: l.getAttribute('role'), label: document.getElementById(l.getAttribute('aria-labelledby') || '')?.textContent ?? null, ariaLabel: l.getAttribute('aria-label'), head: l.querySelector('.r03-head').textContent })) : [],
      headFs: head ? getComputedStyle(head).fontSize : null, rowFs: row ? getComputedStyle(row).fontSize : null,
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
    };
  }, [tree, node]);
}

for (const [tree, node] of CARDS.slice(0, 2).concat(CARDS.slice(3, 4))) {
  test(`${tree}/${node} at 390 px: two lanes, text byte-identical, head at row size, no horizontal scroll`, async () => {
    const { ctx, page, errs } = await open(390);
    const r = await probe(page, tree, node);
    assert.ok(r.fired, 'lanes drawn');
    assert.equal(r.text, r.summary);
    assert.equal(r.lanes.length, 2);
    assert.deepEqual(r.lanes.map((l) => l.cls).sort(), ['go', 'stay']);
    assert.equal(r.role, null);
    for (const l of r.lanes) { assert.equal(l.role, 'group'); assert.equal(l.label, l.head); assert.equal(l.ariaLabel, null); }
    assert.equal(r.headFs, r.rowFs);
    assert.ok(parseFloat(r.headFs) >= 19, r.headFs);
    assert.ok(r.sw <= r.cw, `scrollWidth ${r.sw} > ${r.cw}`);
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}

const FS22 = new Set(['adult-uti', 'aub', 'chs', 'pta-drainage', 'xylazine-toxicity']);

test('all 10 cards fire with identical text and no horizontal scroll (layouts logged)', async () => {
  const { ctx, page, errs } = await open(390);
  const out = [];
  for (const [tree, node] of CARDS) {
    const r = await probe(page, tree, node);
    out.push(`${tree}:${r.layout}`);
    assert.ok(r.fired, `${tree} should fire`);
    assert.equal(r.text, r.summary, tree);
    assert.equal(r.headFs, r.rowFs, tree);
    // heads at today's main-point size: 22px on plain answers, 20px on answers set one sentence per line
    assert.equal(r.headFs, FS22.has(tree) ? '22px' : '20px', tree);
    assert.ok(r.sw <= r.cw, `${tree} overflow`);
  }
  console.log(out.join(' '));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a disposition card that does not qualify is left alone', async () => {
  const { ctx, page } = await open(390);
  await page.goto(base + 'app.html#/tree/pericarditis/node/pericarditis-disposition');
  await page.waitForSelector('.decision-card--active');
  await page.waitForTimeout(400);
  assert.equal(await page.locator('.r03').count(), 0);
  await ctx.close();
});
