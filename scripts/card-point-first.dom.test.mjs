// Point-first question/info cards (title, main point, figure, choices, then the rest) on real Chromium against docs/. Run: node --test scripts/card-point-first.dom.test.mjs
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
// role of each direct child of the active card
const roles = (page) => page.evaluate((sel) => [...document.querySelector(sel).children].map((c) => {
  if (c.matches('.decision-card__title')) return 'title';
  if (c.matches('.safety-banner')) return 'banner';
  if (c.matches('.card-answer')) return 'point';
  if (c.matches('.wizard-images')) return 'figures';
  if (c.matches('.decision-card__options')) return 'options';
  if (c.matches('button.btn-3d')) return 'continue';
  if (c.matches('details.card-accordion')) return 'details';
  if (c.matches('.wizard-calc-links')) return 'calc';
  if (c.matches('.reference-citations-inline')) return 'refs';
  return 'other:' + c.className;
}), SEL);
const inOrder = (list, wanted) => { let i = -1; for (const w of wanted) { const j = list.indexOf(w, i + 1); assert.ok(j > i, `${w} out of order in ${list.join(',')}`); i = j; } };

test('question card with choices: point first, capped tappable figure, lightbox, option nav', async () => {
  const { ctx, page, errs } = await open('dka/node/dka-severity-assess');
  const r = await roles(page);
  assert.equal(r[0], 'title');
  inOrder(r, ['title', 'point', 'figures', 'options']);
  for (const later of ['details', 'calc', 'refs']) { const j = r.indexOf(later); if (j >= 0) assert.ok(j > r.indexOf('options'), `${later} after options`); }
  assert.ok(r.indexOf('details') > r.indexOf('options'), 'More Details present and after options');
  const card = page.locator(SEL);
  assert.ok(await card.evaluate((c) => c.classList.contains('decision-card--point-first') && c.classList.contains('decision-card--figure-capped')));
  const fig = page.locator(`${SEL} .wizard-image-figure > .wizard-image`).first();
  const m = await fig.evaluate((i) => { const s = getComputedStyle(i); return { h: i.getBoundingClientRect().height, fit: s.objectFit, role: i.getAttribute('role'), tab: i.getAttribute('tabindex'), label: i.getAttribute('aria-label') }; });
  assert.ok(m.h <= 172, 'figure height ' + m.h);
  assert.equal(m.fit, 'contain'); assert.equal(m.role, 'button'); assert.equal(m.tab, '0'); assert.match(m.label, /^Open full size image: /);
  const title = await page.locator(`${SEL} > .decision-card__title`).evaluate((t) => { const s = getComputedStyle(t); return { ff: s.fontFamily, fs: s.fontSize, lh: s.lineHeight, fw: s.fontWeight, bg: s.backgroundImage + s.backgroundColor, mb: s.marginBottom }; });
  assert.match(title.ff, /Playfair/); assert.equal(title.fs, '22px'); assert.equal(title.lh, '28px'); assert.equal(title.fw, '600'); assert.equal(title.mb, '10px');
  const pad = await page.locator(`${SEL} > .card-answer`).first().evaluate((e) => getComputedStyle(e).padding);
  assert.equal(pad, '12px 16px 14px');
  const caption = (await page.locator(`${SEL} .wizard-image-caption`).first().textContent()).trim();
  await fig.click();
  assert.equal(await page.locator('.image-lightbox-overlay').count(), 1);
  assert.equal((await page.locator('.image-lightbox-caption').textContent()).trim(), caption);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.image-lightbox-overlay').count(), 0);
  await fig.focus(); await page.keyboard.press('Enter');
  assert.equal(await page.locator('.image-lightbox-overlay').count(), 1);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.image-lightbox-overlay').count(), 0);
  // tapping an option still navigates to that option's node
  await page.locator(`${SEL} .decision-card__options > .btn-3d`).first().click();
  await page.waitForTimeout(400);
  await page.waitForFunction(() => /Insulin Route Selection/.test(document.querySelector('.decision-card--active .decision-card__title')?.textContent || ''), null, { timeout: 4000 });
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('info card with a Continue key is reordered but its figure is not capped', async () => {
  const { ctx, page, errs } = await open('echo-views/node/echo-views-start');
  const r = await roles(page);
  inOrder(r, ['title', 'figures', 'continue']);
  assert.ok(await page.locator(SEL).evaluate((c) => c.classList.contains('decision-card--point-first') && !c.classList.contains('decision-card--figure-capped')));
  assert.ok(r.indexOf('figures') < r.indexOf('continue'));
  const m = await page.locator(`${SEL} .wizard-image-figure > .wizard-image`).first().evaluate((i) => ({ role: i.getAttribute('role'), h: i.getBoundingClientRect().height }));
  assert.equal(m.role, 'button'); // an uncapped figure now opens the full-size figure viewer (figure-viewer.ts)
  assert.ok(m.h > 172, 'full-size figure ' + m.h);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('result card is not point-first', async () => {
  const { ctx, page, errs } = await open('dka/node/dka-exclude');
  assert.ok(await page.locator(SEL).evaluate((c) => c.classList.contains('decision-card--result') && !c.classList.contains('decision-card--point-first')));
  assert.deepEqual(errs, []);
  await ctx.close();
});
