// Class ladders as labelled rows (r01): components/class-ladders.js on real Chromium against docs/. Run: node --test scripts/class-ladders.dom.test.mjs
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
  ['pe-treatment', 'pe-crashing'], ['pe-treatment', 'pe-low-risk'], ['ischemic-limb', 'il-revasc'], ['pneumonia', 'pna-effusion-assess'],
  ['gallbladder', 'gb-cholecystitis-grade'], ['gallbladder', 'gb-cholangitis-severity'], ['post-tonsillectomy-bleed', 'pth-severity'],
  ['diabetes-management', 'dm-npo-management'], ['necrotizing-fasciitis', 'nf-type-classification'], ['chemical-burn', 'chemburn-dispo'],
  ['aortic-aneurysm', 'aortic-dissection-eval'],
];
// already drawn by a shipped renderer (answer lines, scales, ...): this renderer must leave them alone
const DECLINED = [['wellens-syndrome', 'wellens-ecg-patterns'], ['iron-od', 'iron-stages'], ['extensor-tendon', 'ext-zone-6-8'], ['laryngeal-trauma', 'larynx-management-by-grade']];

async function probe(page, tree, node) {
  await page.goto(base + `app.html#/tree/${tree}/node/${node}`);
  await page.waitForSelector('.decision-card--active');
  await page.waitForTimeout(500);
  return page.evaluate(async ([tree, node]) => {
    const m = await import(`./data/trees/${tree}.js`);
    const nodes = Object.values(m).find((v) => Array.isArray(v) && v.some((n) => n && n.id === node));
    const n = nodes.find((x) => x.id === node);
    const el = document.querySelector('.decision-card--active [data-r01]:not([data-r01="no"])');
    const root = el?.querySelector('.r01');
    const fs = (e) => (e ? getComputedStyle(e).fontSize : null);
    return {
      fired: !!root, text: el?.textContent ?? null, want: [n.summary, n.recommendation],
      rows: root ? root.querySelectorAll('.r01-row:not(.r01-row--tail)').length : 0,
      plates: root ? [...root.querySelectorAll('.r01-plate')].map((p) => p.textContent) : [],
      plateFs: root ? [...root.querySelectorAll('.r01-plate, .r01-id, .r01-q, .r01-d, .r01-lead')].map(fs) : [],
      wordFs: root ? [...root.querySelectorAll('.r01-words')].map(fs) : [], elFs: fs(el),
      shipped: !!document.querySelector('.decision-card--active :is(.answer-line, .rsi-scale, .rsi-chain, .k2-run, .r03, .chap-li, .chap-h, ol, ul, table, [data-step])'),
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
    };
  }, [tree, node]);
}

test('all 11 firing nodes draw: text byte-identical, plates at the words size, no horizontal scroll', async () => {
  const { ctx, page, errs } = await open(390);
  for (const [tree, node] of FIRED) {
    const r = await probe(page, tree, node);
    assert.ok(r.fired, `${node} should fire`);
    assert.ok(r.want.includes(r.text), `${node} text`);
    assert.ok(r.rows >= 2 && r.plates.length === r.rows, `${node} rows`);
    for (const f of [...r.plateFs, ...r.wordFs]) assert.equal(f, r.elFs, `${node} font size`);
    assert.ok(parseFloat(r.elFs) >= 19, `${node} ${r.elFs}`);
    assert.ok(r.sw <= r.cw, `${node} overflow`);
  }
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('lines another renderer already drew are not drawn here', async () => {
  const { ctx, page, errs } = await open(390);
  for (const [tree, node] of DECLINED) {
    const r = await probe(page, tree, node);
    assert.equal(r.fired, false, `${node} must stay with the shipped renderer`);
    assert.ok(r.shipped, `${node} carries a shipped renderer class`);
  }
  assert.deepEqual(errs, []);
  await ctx.close();
});

// the module itself, in the page: a cut inside an element declines; the draw is idempotent
test('a line with a link cut mid-element declines; a plain line draws once and only once', async () => {
  const { ctx, page, errs } = await open(390);
  await page.goto(base + 'app.html');
  const r = await page.evaluate(async () => {
    const { drawClassLadders } = await import('./components/class-ladders.js');
    const mkCard = (html) => { const c = document.createElement('div'); c.className = 'decision-card'; c.innerHTML = `<p class="card-answer">${html}</p>`; return c; };
    const bad = mkCard('Type I: see <a href="#/x">the; Type II: guide</a> now; Type III: other');
    const badText = bad.textContent; drawClassLadders(bad);
    const good = mkCard('Type I: a; Type II: b; Type III: <a href="#/x">c</a>');
    const goodText = good.textContent; drawClassLadders(good);
    const once = good.innerHTML; drawClassLadders(good); drawClassLadders(good);
    return { badDrawn: !!bad.querySelector('.r01'), badSame: bad.textContent === badText, goodDrawn: !!good.querySelector('.r01'), goodSame: good.textContent === goodText, idem: good.innerHTML === once, rows: good.querySelectorAll('.r01-row').length, linkKept: !!good.querySelector('.r01-words a') };
  });
  assert.deepEqual(r, { badDrawn: false, badSame: true, goodDrawn: true, goodSame: true, idem: true, rows: 3, linkKept: true });
  assert.deepEqual(errs, []);
  await ctx.close();
});

// a failure inside the live draw restores the original words AND the original element structure (a link, a dose plate)
test('forced throw / mismatch / false return restore text and structure exactly', async () => {
  const { ctx, page, errs } = await open(390);
  await page.goto(base + 'app.html');
  const r = await page.evaluate(async () => {
    const m = await import('./components/class-ladders.js');
    const out = {};
    for (const mode of ['throw', 'mismatch', 'false']) {
      const c = document.createElement('div'); c.className = 'decision-card';
      c.innerHTML = '<p class="card-answer">Type I: see <a href="#/x" class="body-inline-link">the guide</a> now; Type II: <button class="answer-plate answer-plate--calc dose-calc-link">5 mg</button> dose; Type III: other</p>';
      const before = c.innerHTML, text = c.textContent;
      m.faultInjection.mode = mode; m.drawClassLadders(c); m.faultInjection.mode = null;
      out[mode] = { html: c.innerHTML.replace(' data-r01="no"', '') === before, text: c.textContent === text, link: !!c.querySelector('a.body-inline-link'), plate: !!c.querySelector('button.answer-plate'), drawn: !!c.querySelector('.r01') };
    }
    return out;
  });
  for (const mode of ['throw', 'mismatch', 'false']) assert.deepEqual(r[mode], { html: true, text: true, link: true, plate: true, drawn: false }, mode);
  assert.deepEqual(errs, []);
  await ctx.close();
});

// a result card whose recommendation is joined to a safety bar takes the banner's colours, not the cream slab plate
test('result recommendation under a safety bar: plate is banner-coloured, not cream', async () => {
  const { ctx, page, errs } = await open(390);
  await page.goto(base + 'app.html');
  const r = await page.evaluate(async () => {
    const m = await import('./components/class-ladders.js');
    const out = {};
    for (const [kind, pos] of [['critical', 'bar'], ['warning', 'bar'], ['critical', 'lead']]) {
      const c = document.createElement('div'); c.className = 'decision-card decision-card--result decision-card--active';
      const b = pos === 'bar' ? `<div class="safety-banner safety-banner--${kind} safety-banner--joined">x</div>` : '';
      c.innerHTML = `${b}<div class="result-recommendation" data-rec-pos="${pos}"><p>Type I: a; Type II: b; Type III: c</p></div>`;
      document.querySelector('#app, body').append(c);
      m.drawClassLadders(c);
      const pl = c.querySelector('.r01-plate');
      out[kind + '/' + pos] = pl ? getComputedStyle(pl).color : null;
      c.remove();
    }
    return out;
  });
  assert.notEqual(r['critical/bar'], 'rgb(236, 235, 255)');
  assert.notEqual(r['warning/bar'], r['critical/bar']);
  assert.equal(r['critical/lead'], 'rgb(236, 235, 255)');
  assert.deepEqual(errs, []);
  await ctx.close();
});
