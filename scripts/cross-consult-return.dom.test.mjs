// Way back after a cross-consult link (the return chip, Back on the first card, chained jumps, dismiss, reload) on real Chromium against docs/. Run: node --test scripts/cross-consult-return.dom.test.mjs
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS = fileURLToPath(new URL('../docs/', import.meta.url));
const SRC_CSS = fileURLToPath(new URL('../src/views/style.css', import.meta.url));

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
    // deploy copies src/views/style.css to docs/style.css verbatim; serve the source so this test sees current CSS before a deploy
    const f = p === '/style.css' ? SRC_CSS : normalize(join(DOCS, p.endsWith('/') ? p + 'index.html' : p));
    if (f !== SRC_CSS && !f.startsWith(DOCS)) { rs.writeHead(403); return rs.end(); }
    try { const b = await readFile(f); rs.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream' }); rs.end(b); }
    catch { rs.writeHead(404); rs.end(); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ headless: true });
});
after(async () => { await browser?.close(); server?.close(); });



const SEL = '.decision-card--active';
const OPTS = `${SEL} .decision-card__options .btn-3d`;
const CHIP = '.return-chip';
const A = 'hyperglycemia-ed'; // hg-start option 0 -> hg-crisis, whose body links to the dka consult
const LINK_TO_DKA = `${SEL} [data-link-type="tree"][data-link-id="dka"]`;
async function open(route) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block', hasTouch: true, isMobile: true });
  // Test this build's consult text, not the live database. An empty reply sends the app to its own copy without a console error.
  await ctx.route(/supabase\.co/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '[]' }));
  await ctx.addInitScript(() => {
    if (sessionStorage.getItem('test-seeded')) return; // keep storage across the reload test
    localStorage.clear(); sessionStorage.clear(); sessionStorage.setItem('test-seeded', '1');
    localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true');
  });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !/Service worker registration failed/.test(m.text())) errs.push(m.text()); });
  await page.goto(base + 'app.html#/tree/' + route);
  await page.waitForSelector(SEL, { timeout: 8000 });
  await page.waitForTimeout(300);
  return { ctx, page, errs };
}
const nodeId = (page) => page.locator(SEL).getAttribute('data-node-id');
const answered = (page) => page.locator('.decision-card--answered').count();
const settle = (page) => page.waitForTimeout(400);
const hash = (page) => page.evaluate(() => location.hash);
const answeredIds = (page) => page.locator('.decision-card--answered').evaluateAll((els) => els.map((e) => e.getAttribute('data-node-id') + '|' + e.textContent));

/** hyperglycemia-ed with one answer, on hg-crisis, then through its link into dka. */
async function jumpToDka() {
  const o = await open(A);
  assert.equal(await nodeId(o.page), 'hg-start');
  await o.page.locator(OPTS).first().click(); await settle(o.page);
  assert.equal(await nodeId(o.page), 'hg-crisis');
  const before = { node: await nodeId(o.page), answered: await answeredIds(o.page) };
  assert.equal(await o.page.locator(CHIP).count(), 0, 'no chip in a consult opened directly');
  await o.page.locator(LINK_TO_DKA).first().click(); await settle(o.page);
  assert.equal(await hash(o.page), '#/tree/dka');
  assert.equal(await nodeId(o.page), 'dka-start');
  return { ...o, before };
}

test('link into another consult shows the chip; the chip returns to the same card with the same answers', async () => {
  const { ctx, page, errs, before } = await jumpToDka();
  assert.equal(await page.locator(CHIP).count(), 1);
  assert.match(await page.locator(`${CHIP}__lead`).textContent(), /^Back to .*Hyperglyc/i);
  for (const sel of [`${CHIP}__go`, `${CHIP}__close`]) {
    const b = await page.locator(sel).boundingBox();
    assert.ok(b.width >= 44 && b.height >= 44, `${sel} ${b.width}x${b.height}`);
  }
  await page.locator(`${CHIP}__go`).click(); await settle(page);
  assert.equal(await hash(page), '#/tree/' + A);
  assert.equal(await nodeId(page), before.node);
  assert.deepEqual(await answeredIds(page), before.answered);
  assert.equal(await page.locator(CHIP).count(), 0, 'no chip pointing at the consult just left');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('Back on the first card of the linked consult returns too; after answers it steps cards first', async () => {
  const { ctx, page, errs, before } = await jumpToDka();
  await page.locator(OPTS).first().click(); await settle(page);
  assert.equal(await answered(page), 1);
  assert.equal(await page.locator(CHIP).count(), 1, 'chip stays while working in the linked consult');
  await page.locator('.card-nav__btn--prev').click(); await settle(page);
  assert.equal(await nodeId(page), 'dka-start');
  assert.equal(await hash(page), '#/tree/dka');
  await page.locator('.card-nav__btn--prev').click(); await settle(page);
  assert.equal(await hash(page), '#/tree/' + A);
  assert.equal(await nodeId(page), before.node);
  assert.deepEqual(await answeredIds(page), before.answered);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('browser Back from the linked consult still returns to the same card', async () => {
  const { ctx, page, errs, before } = await jumpToDka();
  await page.goBack(); await settle(page);
  assert.equal(await hash(page), '#/tree/' + A);
  assert.equal(await nodeId(page), before.node);
  assert.deepEqual(await answeredIds(page), before.answered);
  assert.equal(await page.locator(CHIP).count(), 0);
  await page.goForward(); await settle(page);
  assert.equal(await nodeId(page), 'dka-start');
  assert.equal(await page.locator(CHIP).count(), 1, 'Forward into the linked consult keeps its way back');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('chained jumps unwind one consult at a time', async () => {
  const { ctx, page, errs, before } = await jumpToDka();
  // dka-exclude links back out to hyperglycemia-ed: reach it the way a Steps Summary link does
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('medkitt-jump-node', { detail: 'dka-exclude' }))); await settle(page);
  assert.equal(await nodeId(page), 'dka-exclude');
  await page.locator(`${SEL} [data-link-type="tree"][data-link-id="${A}"]`).first().click(); await settle(page);
  assert.equal(await hash(page), '#/tree/' + A);
  assert.match(await page.locator(`${CHIP}__lead`).textContent(), /^Back to .*(DKA|Ketoacidosis)/i);
  await page.locator(`${CHIP}__go`).click(); await settle(page);
  assert.equal(await hash(page), '#/tree/dka');
  assert.equal(await nodeId(page), 'dka-exclude');
  assert.match(await page.locator(`${CHIP}__lead`).textContent(), /^Back to .*Hyperglyc/i, 'the first hop is still offered');
  await page.locator(`${CHIP}__go`).click(); await settle(page);
  assert.equal(await nodeId(page), before.node);
  assert.deepEqual(await answeredIds(page), before.answered);
  assert.equal(await page.locator(CHIP).count(), 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('dismiss removes the chip and Back on the first card no longer leaves; reload keeps an undismissed chip', async () => {
  const { ctx, page, errs } = await jumpToDka();
  await page.reload(); await page.waitForSelector(SEL); await settle(page);
  assert.equal(await page.locator(CHIP).count(), 1, 'chip survives a reload');
  await page.locator(`${CHIP}__close`).click(); await settle(page);
  assert.equal(await page.locator(CHIP).count(), 0);
  await page.locator('.card-nav__btn--prev').click({ force: true }); await settle(page);
  assert.equal(await hash(page), '#/tree/dka');
  await page.reload(); await page.waitForSelector(SEL); await settle(page);
  assert.equal(await page.locator(CHIP).count(), 0, 'a dismissed chip stays dismissed');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a consult picked from Home after leaving another consult gets no chip', async () => {
  const { ctx, page, errs } = await open(A);
  await page.locator(OPTS).first().click(); await settle(page);
  await page.evaluate(() => { location.hash = '#/'; }); await settle(page);
  await page.evaluate(() => { location.hash = '#/tree/dka'; });
  await page.waitForSelector(`${SEL}[data-node-id="dka-start"]`); await settle(page);
  assert.equal(await page.locator(CHIP).count(), 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('origin left with no answers (slot discarded): the chip reopens the card the link was on', async () => {
  const { ctx, page, errs } = await open(A + '/node/hg-crisis');
  assert.equal(await nodeId(page), 'hg-crisis');
  await page.locator(LINK_TO_DKA).first().click(); await settle(page);
  assert.equal(await nodeId(page), 'dka-start');
  await page.locator(`${CHIP}__go`).click(); await settle(page);
  assert.equal(await hash(page), '#/tree/' + A);
  assert.equal(await nodeId(page), 'hg-crisis');
  assert.deepEqual(errs, []);
  await ctx.close();
});
