// Card navigation (Back/Next row, swipe, arrow keys, forward memory, Exit / Start over) on real Chromium against docs/. Run: node --test scripts/card-nav.dom.test.mjs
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
const ROUTE = 'dka'; // dka-start: option 0 "Confirmed DKA" -> dka-severity-assess
async function open(w = 390, h = 780, route = ROUTE) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', hasTouch: true, isMobile: true });
  // Test this build's consult text, not the live database: a consult waits for that reply with no time limit, so one slow reply timed this test out.
  // An empty reply, not a refused one: a refused call logs console errors, which this file checks for.
  await ctx.route(/supabase\.co/, (r) => r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, contentType: 'application/json', body: '[]' }));
  await ctx.addInitScript(() => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  // the service worker is blocked on purpose, so its registration failure is expected
  page.on('console', (m) => { if (m.type() === 'error' && !/Service worker registration failed/.test(m.text())) errs.push(m.text()); });
  await page.goto(base + 'app.html#/tree/' + route);
  await page.waitForSelector(SEL, { timeout: 8000 });
  await page.waitForTimeout(300);
  return { ctx, page, errs };
}
const nodeId = (page) => page.locator(SEL).getAttribute('data-node-id');
const answered = (page) => page.locator('.decision-card--answered').count();
const settle = (page) => page.waitForTimeout(350);
const box = (page, sel) => page.locator(sel).first().boundingBox();
const hit = (a, b) => a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;

async function swipe(page, from, to, { steps = 8, settleMs = 350 } = {}) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from.x, y: from.y }] });
  for (let i = 1; i <= steps; i++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from.x + ((to.x - from.x) * i) / steps, y: from.y + ((to.y - from.y) * i) / steps }] });
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  if (settleMs) await page.waitForTimeout(settleMs);
}

for (const w of [320, 390]) {
  test(`layout at ${w}px: arrows >= 44px, clear of title and options; header row shared; title still first`, async () => {
    const { ctx, page, errs } = await open(w);
    const prev = await box(page, '.card-nav__btn--prev');
    const next = await box(page, '.card-nav__btn--next');
    for (const b of [prev, next]) { assert.ok(b.width >= 44 && b.height >= 44, `arrow ${b.width}x${b.height}`); }
    const title = await box(page, `${SEL} > .decision-card__title`);
    assert.ok(!hit(prev, title) && !hit(next, title), 'arrows clear of the title');
    const n = await page.locator(OPTS).count();
    for (let i = 0; i < n; i++) {
      const ob = await page.locator(OPTS).nth(i).boundingBox();
      assert.ok(!hit(prev, ob) && !hit(next, ob), `arrows clear of option ${i}`);
    }
    const tops = await Promise.all(['exit', 'reset', 'home'].map(async (k) => (await box(page, `.consult-flow-header__${k}`)).y));
    assert.ok(Math.max(...tops) - Math.min(...tops) <= 2, 'exit/reset/home on one row: ' + tops);
    assert.equal(await page.locator(SEL).evaluate((c) => c.firstElementChild.className.includes('decision-card__title')), true);
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}

test('tap option then prev steps back; browser back does the same', async () => {
  const { ctx, page, errs } = await open();
  const first = await nodeId(page);
  await page.locator(OPTS).first().click(); await settle(page);
  assert.notEqual(await nodeId(page), first);
  assert.equal(await answered(page), 1);
  await page.locator('.card-nav__btn--prev').click(); await settle(page);
  assert.equal(await nodeId(page), first);
  assert.equal(await answered(page), 0);
  await page.locator(OPTS).first().click(); await settle(page);
  await page.goBack(); await settle(page);
  assert.equal(await nodeId(page), first);
  assert.equal(await answered(page), 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('prev then next re-applies the answer; "Last answer" tag shows before the tap', async () => {
  const { ctx, page } = await open();
  await page.locator(OPTS).first().click(); await settle(page); // dka-start -> dka-severity-assess
  const severity = await nodeId(page);
  await page.locator(OPTS).nth(1).click(); await settle(page); // a non-first answer, to prove the index is remembered
  const after = await nodeId(page);
  assert.notEqual(after, severity);
  await page.locator('.card-nav__btn--prev').click(); await settle(page);
  assert.equal(await nodeId(page), severity);
  const tag = page.locator(`${OPTS}.btn-3d--remembered .btn-3d__remembered`);
  assert.equal(await tag.count(), 1);
  assert.ok(await tag.isVisible());
  assert.equal((await tag.textContent()).trim(), 'Last answer');
  assert.equal(await page.locator(`${OPTS}.btn-3d--remembered`).evaluate((b) => [...b.parentElement.children].indexOf(b)), 1);
  assert.equal(await page.locator('.card-nav__btn--next').getAttribute('aria-disabled'), null);
  assert.match(await page.locator('.card-nav__btn--next').getAttribute('aria-label'), /re-apply your answer/);
  await page.locator('.card-nav__btn--next').click(); await settle(page);
  assert.equal(await nodeId(page), after);
  await ctx.close();
});

test('on the first card prev shows the hint and stays on the consult', async () => {
  const { ctx, page } = await open();
  const hash = await page.evaluate(() => location.hash);
  await page.locator('.card-nav__btn--prev').click({ force: true }); // aria-disabled buttons stay tappable
  assert.match(await page.locator('.card-nav__hint').textContent(), /First card\. Use Exit to leave\./);
  assert.equal(await page.evaluate(() => location.hash), hash);
  await page.locator('.card-nav__btn--next').click({ force: true });
  assert.match(await page.locator('.card-nav__hint').textContent(), /Choose an answer to continue/);
  await ctx.close();
});

test('ArrowLeft / ArrowRight navigate and are ignored while an input is focused', async () => {
  const { ctx, page } = await open();
  const first = await nodeId(page);
  await page.locator(OPTS).first().click(); await settle(page);
  const second = await nodeId(page);
  await page.keyboard.press('ArrowLeft'); await settle(page);
  assert.equal(await nodeId(page), first);
  await page.keyboard.press('ArrowRight'); await settle(page);
  assert.equal(await nodeId(page), second);
  // ignored while typing
  await page.evaluate(() => { const i = document.createElement('input'); i.id = 'kb-probe'; document.body.appendChild(i); i.focus(); });
  await page.keyboard.press('ArrowLeft'); await settle(page);
  assert.equal(await nodeId(page), second);
  await page.evaluate(() => document.getElementById('kb-probe').remove());
  await ctx.close();
});

test('touch: swipe right steps back; vertical drag does nothing; a swipe on an option button never selects it', async () => {
  const { ctx, page } = await open();
  const first = await nodeId(page);
  await page.locator(OPTS).first().click(); await settle(page);
  const second = await nodeId(page);
  const cb = await box(page, SEL);
  const y = Math.max(cb.y + 40, 200);
  await swipe(page, { x: 100, y }, { x: 200, y });
  assert.equal(await nodeId(page), first, 'swipe right = back');

  // vertical drag with a little drift
  await swipe(page, { x: 150, y: 300 }, { x: 170, y: 500 });
  assert.equal(await nodeId(page), first, 'vertical drag leaves the card alone');
  assert.equal(await answered(page), 0);

  // swipe left re-applies the remembered answer
  const cb2 = await box(page, SEL);
  await swipe(page, { x: 250, y: Math.max(cb2.y + 40, 200) }, { x: 130, y: Math.max(cb2.y + 40, 200) });
  assert.equal(await nodeId(page), second, 'swipe left = forward (redo)');

  // a swipe that starts on an option button never selects it (back on the first card a right swipe is blocked, which still counts as a horizontal lock)
  await page.locator('.card-nav__btn--prev').click(); await settle(page);
  assert.equal(await nodeId(page), first);
  await page.locator(OPTS).first().scrollIntoViewIfNeeded(); // touch points must be on screen
  const ob = await page.locator(OPTS).first().boundingBox();
  await swipe(page, { x: ob.x + 40, y: ob.y + ob.height / 2 }, { x: ob.x + 150, y: ob.y + ob.height / 2 }, { settleMs: 0 });
  assert.equal(await nodeId(page), first, 'the swipe did not pick the option');
  // CDP touch swipes produce no click of their own, so send the click a finger lift would: inside the swallow window it must be eaten
  await page.evaluate((sel) => document.querySelector(sel).click(), OPTS);
  await settle(page);
  assert.equal(await nodeId(page), first, 'the click right after a swipe is swallowed');
  assert.equal(await answered(page), 0);
  // control: the same synthetic click with no swipe before it selects the option
  await page.evaluate((sel) => document.querySelector(sel).click(), OPTS);
  await settle(page);
  assert.notEqual(await nodeId(page), first, 'without a swipe the same click advances');
  await ctx.close();
});

test('Start over then Undo restores the cards', async () => {
  const { ctx, page } = await open();
  assert.equal(await page.locator('.consult-flow-header__reset').isDisabled(), true);
  await page.locator(OPTS).first().click(); await settle(page);
  const second = await nodeId(page);
  assert.equal(await page.locator('.consult-flow-header__reset').isDisabled(), false);
  await page.locator('.consult-flow-header__reset').click(); await settle(page);
  assert.equal(await answered(page), 0);
  await page.getByRole('button', { name: 'Undo' }).click(); await settle(page);
  assert.equal(await answered(page), 1);
  assert.equal(await nodeId(page), second);
  await ctx.close();
});

test('Exit leaves the consult route', async () => {
  const { ctx, page, errs } = await open();
  await page.locator(OPTS).first().click(); await settle(page);
  await page.locator('.consult-flow-header__exit').click(); await settle(page);
  assert.ok(!(await page.evaluate(() => location.hash)).startsWith('#/tree/'));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a critical safety card is not passed by swipe or Next; its own Continue advances', async () => {
  // aacg-treatment-start: info, safetyLevel 'critical', not skippable, has next
  const { ctx, page } = await open(390, 780, 'aacg/node/aacg-treatment-start');
  assert.equal(await nodeId(page), 'aacg-treatment-start');
  await page.locator(SEL).scrollIntoViewIfNeeded();
  const cb = await box(page, SEL);
  const y = Math.min(Math.max(cb.y + 40, 120), 600);
  await swipe(page, { x: 250, y }, { x: 120, y });
  assert.equal(await nodeId(page), 'aacg-treatment-start', 'swipe left does not pass a critical card');
  await page.locator('.card-nav__btn--next').click({ force: true });
  assert.equal(await nodeId(page), 'aacg-treatment-start', 'Next does not pass it either');
  assert.match(await page.locator('.card-nav__hint').textContent(), /Tap Continue to acknowledge/);
  await page.locator(`${SEL} > button.btn-3d`).first().click(); await settle(page);
  assert.notEqual(await nodeId(page), 'aacg-treatment-start', 'the card\'s own Continue advances');
  await ctx.close();
});

test('pager: the place between the keys matches the header, keys are >= 44px, the off key explains itself and hides the place', async () => {
  const { ctx, page, errs } = await open(390, 780, 'pe-treatment');
  await page.locator(OPTS).first().click(); await settle(page);
  const header = await page.evaluate(() => {
    const p = document.querySelector('.consult-flow-header__progress');
    const t = (p?.querySelector('.section-rail__sr') ?? p)?.textContent ?? '';
    return t.replace(/\s+/g, ' ').trim();
  });
  assert.match(header, /Section \d+ of \d+/);
  const place = page.locator('.card-nav__place');
  assert.equal((await place.textContent()).trim(), header);
  assert.equal(await place.getAttribute('role'), null);
  for (const sel of ['.card-nav__btn--prev', '.card-nav__btn--next']) {
    const b = await box(page, sel);
    assert.ok(b.height >= 44 && b.width >= 44, `${sel} ${b.width}x${b.height}`);
  }
  assert.equal(await page.locator('.card-nav__btn--next').getAttribute('aria-disabled'), 'true');
  assert.equal(await place.evaluate((e) => getComputedStyle(e).visibility), 'visible');
  await page.locator('.card-nav__btn--next').click({ force: true });
  assert.match(await page.locator('.card-nav__hint').textContent(), /\S/);
  assert.equal(await place.evaluate((e) => getComputedStyle(e).visibility), 'hidden');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('320px phone: the pager row stays one key tall while the longest hint shows (no mid-word wrap)', async () => {
  const { ctx, page } = await open(320, 780, 'anaphylaxis');
  const before = (await box(page, '.card-nav')).height;
  await page.locator('.card-nav__btn--next').click({ force: true });
  assert.match(await page.locator('.card-nav__hint').textContent(), /Tap Continue to acknowledge/);
  const after = (await box(page, '.card-nav')).height;
  assert.equal(before, 48);
  assert.equal(after, before, `pager row grew to ${after}px while the hint showed`);
  await ctx.close();
});
