// The bottom tool rail lights the key for the tool page that is open over the consult
// (reference page, calculator route, infographic), and puts the jump-tool light back on close.
// Real Chromium against docs/ served locally. Run: node --test scripts/tool-rail-current-tool.test.mjs
// playwright resolves from node_modules, PLAYWRIGHT_PATH, or the main checkout's install.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS = fileURLToPath(new URL('../docs/', import.meta.url));
const SHOTS = process.env.RAIL_SHOTS || '';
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

const VIEWS = [
  { name: 'phone', viewport: { width: 390, height: 780 }, isMobile: true, hasTouch: true },
  { name: 'desktop', viewport: { width: 1320, height: 900 }, isMobile: false, hasTouch: false },
];

async function open(view, tree) {
  const ctx = await browser.newContext({ viewport: view.viewport, isMobile: view.isMobile, hasTouch: view.hasTouch, serviceWorkers: 'block' });
  await ctx.addInitScript(() => {
    localStorage.setItem('medkitt-legal-acknowledged', 'true');
    localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString());
    localStorage.setItem('medkitt-banner-dismissed', 'true');
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base + 'app.html');
  await page.waitForTimeout(800);
  await page.evaluate(t => { location.hash = `#/tree/${t}`; }, tree);
  await page.waitForSelector('.contextual-toolbar');
  await page.waitForTimeout(500);
  return { ctx, page, errors };
}

/** labels of the lit rail keys */
const lit = page => page.evaluate(() => Array.from(document.querySelectorAll('.contextual-toolbar > button')).filter(b => b.classList.contains('contextual-toolbar__item--active') || b.getAttribute('aria-current') === 'true').map(b => `${b.textContent.trim()}|${b.classList.contains('contextual-toolbar__item--active')}|${b.getAttribute('aria-current')}`));
const rail = (page, label) => page.locator('.contextual-toolbar > button', { hasText: label }).first();
// a page covers the rail with its scrim, so a tool tapped "from" an open page is clicked on the element itself
const press = (page, label) => rail(page, label).evaluate(b => b.click());
const closeInfo = page => page.locator('.info-modal-overlay .modal-header button[aria-label="Close"]').click();
const shot = async (page, name) => { if (SHOTS) { await mkdir(SHOTS, { recursive: true }); await page.screenshot({ path: join(SHOTS, name) }); } };

for (const view of VIEWS) {
  test(`${view.name}: awake-intubation, Atomized (calculator route, rail stays up)`, async () => {
    const { ctx, page, errors } = await open(view, 'awake-intubation');
    assert.deepEqual(await lit(page), [], 'nothing lit before the tap');
    await rail(page, 'Atomized').click();
    await page.waitForSelector('.calculator-container, .calculator-header');
    assert.deepEqual(await lit(page), ['Atomized|true|true'], 'only Atomized is lit while its page is open');
    await shot(page, `${view.name}-atomized-open.png`);
    // a reference page opened from the calculator takes the light (one at a time)
    await press(page, 'EZ-Spray');
    await page.waitForSelector('.info-modal-overlay');
    assert.deepEqual(await lit(page), ['EZ-Spray|true|true']);
    await page.keyboard.press('Escape');
    await page.waitForSelector('.info-modal-overlay', { state: 'detached' });
    assert.deepEqual(await lit(page), ['Atomized|true|true'], 'closing the reference page returns to the calculator key');
    // another calculator tool: only the second is lit
    await press(page, 'Topical Prep');
    await page.waitForTimeout(300);
    assert.deepEqual(await lit(page), ['Topical Prep|true|true']);
    await page.goBack();
    await page.waitForTimeout(500);
    await page.goBack();
    await page.waitForTimeout(500);
    assert.deepEqual(await lit(page), [], 'Back out of the calculators clears it');
    assert.deepEqual(errors, []);
    await ctx.close();
  });

  test(`${view.name}: awake-intubation, EZ-Spray (reference page): close, Escape, Back, re-render`, async () => {
    const { ctx, page, errors } = await open(view, 'awake-intubation');
    await rail(page, 'EZ-Spray').click();
    await page.waitForSelector('.info-modal-overlay');
    assert.deepEqual(await lit(page), ['EZ-Spray|true|true']);
    await shot(page, `${view.name}-ezspray-open.png`);
    await closeInfo(page);
    assert.deepEqual(await lit(page), [], 'close control clears it');
    await rail(page, 'EZ-Spray').click();
    await page.mouse.click(2, 2); // scrim
    await page.waitForTimeout(200);
    if (await page.locator('.info-modal-overlay').count()) await page.keyboard.press('Escape');
    assert.deepEqual(await lit(page), [], 'scrim or Escape clears it');
    // Back: the reference page closes with the route change
    await page.evaluate(() => { location.hash = '#/'; });
    await page.waitForTimeout(500);
    await page.goBack();
    await page.waitForSelector('.contextual-toolbar');
    await page.waitForTimeout(400);
    await rail(page, 'EZ-Spray').click();
    await page.waitForSelector('.info-modal-overlay');
    await page.goBack();
    await page.waitForTimeout(500);
    assert.equal(await page.locator('.info-modal-overlay').count(), 0, 'Back closes the page');
    assert.deepEqual(await lit(page), [], 'and nothing stays lit');
    assert.deepEqual(errors, []);
    await ctx.close();
  });

  test(`${view.name}: dress-syndrome, overlays vs the jump-tool light; survives a rail re-render`, async () => {
    const { ctx, page, errors } = await open(view, 'dress-syndrome');
    await rail(page, 'Workup').click();
    await page.waitForTimeout(500);
    const before = await lit(page);
    assert.deepEqual(before, ['Workup|true|true'], 'jump tool for the open card');
    await rail(page, 'Steps').click();
    await page.waitForSelector('.info-modal-overlay');
    assert.deepEqual(await lit(page), ['Steps|true|true'], 'only the open tool, not the jump tool too');
    // the rail is rebuilt (a jump re-renders the consult) while the page is open
    await page.evaluate(() => window.dispatchEvent(new CustomEvent('medkitt-jump-node', { detail: 'dress-workup' })));
    await page.waitForTimeout(500);
    assert.deepEqual(await lit(page), ['Steps|true|true'], 're-render keeps it');
    // second overlay opened straight from the first
    await press(page, 'Culprits');
    await page.waitForTimeout(300);
    assert.deepEqual(await lit(page), ['Culprits|true|true'], 'only the second');
    await closeInfo(page);
    assert.deepEqual(await lit(page), before, 'close puts the jump-tool light back exactly');
    assert.deepEqual(errors, []);
    await ctx.close();
  });

  test(`${view.name}: lateral-canthotomy, a third consult with overlay tools`, async () => {
    const { ctx, page, errors } = await open(view, 'lateral-canthotomy');
    await rail(page, 'Landmarks').click();
    await page.waitForSelector('.info-modal-overlay');
    assert.deepEqual(await lit(page), ['Landmarks|true|true']);
    await page.keyboard.press('Escape');
    assert.deepEqual(await lit(page), []);
    assert.deepEqual(errors, []);
    await ctx.close();
  });

  test(`${view.name}: radiculopathies, infographic key`, async () => {
    const { ctx, page, errors } = await open(view, 'radiculopathies');
    await rail(page, 'Nerve Root').click();
    await page.waitForSelector('.infographic-overlay');
    assert.deepEqual(await lit(page), ['Nerve Root|true|true']);
    await shot(page, `${view.name}-infographic-open.png`);
    await page.locator('.infographic-panel__close').click();
    assert.deepEqual(await lit(page), [], 'closing the infographic clears it');
    await rail(page, 'Nerve Root').click();
    await page.waitForSelector('.infographic-overlay');
    await page.keyboard.press('Escape');
    assert.deepEqual(await lit(page), [], 'Escape clears it');
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

test('hop-killers: Visual and RSI Card are different infographic keys', async () => {
  const { ctx, page, errors } = await open(VIEWS[1], 'hop-killers');
  await rail(page, 'RSI Card').click();
  await page.waitForSelector('.infographic-overlay');
  assert.deepEqual(await lit(page), ['RSI Card|true|true']);
  await page.keyboard.press('Escape');
  assert.deepEqual(await lit(page), []);
  await rail(page, 'Visual').click();
  await page.waitForSelector('.infographic-overlay');
  assert.deepEqual(await lit(page), ['Visual|true|true']);
  await page.keyboard.press('Escape');
  assert.deepEqual(await lit(page), []);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('dvt: a calculator opened from the Tools drawer lights the Tools key', async () => {
  const { ctx, page, errors } = await open(VIEWS[0], 'dvt');
  assert.equal(await page.locator('[data-tools-drawer]').count(), 1, 'fixture: dvt has a Tools drawer');
  await page.locator('[data-tools-drawer]').click();
  await page.locator('.toolbar-tools-item', { hasText: 'Wells' }).click();
  await page.waitForTimeout(400);
  assert.deepEqual(await lit(page), ['Tools ▾|true|true']);
  await page.goBack();
  await page.waitForTimeout(500);
  assert.deepEqual(await lit(page), []);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('a key that starts off-screen is brought into view (clear of the fade), once; the page does not scroll', async () => {
  const { ctx, page } = await open(VIEWS[0], 'oncological-emergencies');
  const geo = () => page.evaluate(() => {
    const t = document.querySelector('.contextual-toolbar'), tb = t.getBoundingClientRect();
    const keys = Array.from(t.querySelectorAll('[data-tool-page^="info:"]'));
    const k = keys[keys.length - 1], b = k.getBoundingClientRect();
    return { page: k.getAttribute('data-tool-page'), left: b.left, right: b.right, boxL: tb.left, boxR: tb.right, sl: t.scrollLeft, y: scrollY };
  });
  const g0 = await geo();
  assert.ok(g0.right > g0.boxR, 'fixture: the last overlay key starts off-screen');
  const id = g0.page.slice(5);
  await page.evaluate(i => window.dispatchEvent(new CustomEvent('medkitt-info-open', { detail: i })), id);
  const g1 = await geo();
  assert.ok(g1.left >= g1.boxL && g1.right <= g1.boxR - 32, 'in view and clear of the 32px fade');
  assert.equal(g1.y, g0.y);
  // the user scrolls the rail back while the page is open: a later sync must not snap it
  await page.evaluate(() => { document.querySelector('.contextual-toolbar').scrollLeft = 0; });
  await page.evaluate(() => window.dispatchEvent(new Event('hashchange')));
  assert.equal((await geo()).sl, 0, 'no snap-back');
  await ctx.close();
});
