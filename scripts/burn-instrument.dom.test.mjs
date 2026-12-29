// Burn tools as one instrument: TBSA map first, fluid fields frame, Back key and title docked into the tool plate. Real Chromium against docs/.
// Run: node --test scripts/burn-instrument.dom.test.mjs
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

async function open() {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('body', { state: 'attached' });
  return { page, ctx, errs };
}
async function gotoCalc(page, id, sel = '.bk-tool') {
  await page.evaluate((h) => { location.hash = h; }, `#/calculator/${id}`);
  await page.waitForSelector(sel);
}
async function paintStroke(page) {
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(400);
  const b = await (await page.$('canvas.bk-canvas')).boundingBox();
  await page.mouse.move(b.x + b.width * 0.5, b.y + b.height * 0.25);
  await page.mouse.down();
  for (let i = 0; i < 20; i++) await page.mouse.move(b.x + b.width * 0.5 + i * 2, b.y + b.height * 0.25 + i * 6);
  await page.mouse.up();
}

test('TBSA: map first, docked Back + title, brush keys, paint, sticky plate, view and age', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'tbsa-adult');

  const g = await page.evaluate(() => {
    const well = document.querySelector('.bk-well').getBoundingClientRect();
    const tab = document.querySelector('.tab-bar, nav.tab-bar, .bottom-nav, [class*="tab-bar"]');
    const tool = document.querySelector('.bk-tool');
    const hdr = document.querySelector('.main-content > .calculator-header');
    return {
      wellTop: well.top, wellBottom: well.bottom, vh: innerHeight, tabTop: tab ? tab.getBoundingClientRect().top : null,
      docked: tool.hasAttribute('data-docked'),
      backIn: !!document.querySelector('.bk-plate [data-slot=back] > button.calculator-plate-back'),
      titleIn: !!document.querySelector('.bk-plate [data-slot=title] > .calculator-title'),
      hdrPresent: !!hdr, hdrHidden: hdr ? getComputedStyle(hdr).display === 'none' && hdr.hidden : false,
      hdrSub: !!hdr?.querySelector('.calculator-subtitle'),
      backName: document.querySelector('.calculator-plate-back')?.getAttribute('aria-label'),
      backW: document.querySelector('.calculator-plate-back').getBoundingClientRect().width,
      title: document.querySelector('.bk-plate .calculator-title')?.textContent,
    };
  });
  assert.ok(g.docked);
  assert.ok(g.wellTop < g.vh, 'well top above the fold ' + g.wellTop);
  assert.ok(g.wellBottom <= (g.tabTop ?? g.vh) + 0.5, `whole well above the tab bar: ${g.wellBottom} vs ${g.tabTop}`);
  assert.ok(g.backIn && g.titleIn, 'Back key and title are in the tool plate');
  assert.ok(g.hdrPresent && g.hdrHidden && g.hdrSub, 'old header hidden but present');
  assert.equal(g.backName, 'Back');
  assert.equal(g.title, 'TBSA Calculator');
  assert.ok(g.backW >= 44 && g.backW < 60, 'square Back key ' + g.backW);
  assert.equal(await page.getByRole('button', { name: 'Back', exact: true }).count() >= 1, true);

  // brush keys drive the hidden select
  assert.equal(await page.inputValue('[data-brush]'), '12');
  assert.equal(await page.getAttribute('[data-brush-key="12"]', 'aria-pressed'), 'true');
  await page.click('[data-brush-key="6"]');
  assert.equal(await page.inputValue('[data-brush]'), '6');
  assert.equal(await page.getAttribute('[data-brush-key="6"]', 'aria-pressed'), 'true');
  assert.equal(await page.getAttribute('[data-brush-key="12"]', 'aria-pressed'), 'false');
  assert.equal(await page.getAttribute('[data-brush]', 'tabindex'), '-1');
  assert.equal(await page.getAttribute('[data-brush]', 'aria-hidden'), 'true');
  assert.equal(await page.getByRole('group', { name: 'Brush size' }).count(), 1);

  // paint changes the total
  assert.equal(await page.textContent('[data-total]'), '0% TBSA');
  await paintStroke(page);
  const painted = await page.textContent('[data-total]');
  assert.notEqual(painted, '0% TBSA');
  assert.match(painted, /% TBSA$/);

  // plate stays in view after scrolling
  await page.evaluate(() => { const m = document.querySelector('.main-content'); m.scrollTop = 400; window.scrollTo(0, 400); });
  await page.waitForTimeout(150);
  const plateTop = await page.evaluate(() => document.querySelector('.bk-plate').getBoundingClientRect().top);
  assert.ok(plateTop >= -1 && plateTop < 80, 'plate pinned, top ' + plateTop);
  await page.evaluate(() => { document.querySelector('.main-content').scrollTop = 0; window.scrollTo(0, 0); });

  // Front/Back still switches
  await page.click('[data-view="back"]');
  assert.equal(await page.getAttribute('[data-view="back"]', 'aria-pressed'), 'true');
  assert.equal(await page.getAttribute('[data-view="front"]', 'aria-pressed'), 'false');

  // Pediatric shows the age select
  assert.equal(await page.isVisible('[data-age]'), false);
  await page.click('[data-mode="peds"]');
  assert.equal(await page.isVisible('[data-age]'), true);

  const sw = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  assert.ok(sw[0] <= sw[1], 'horizontal scroll ' + sw.join('/'));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('Fluids: description in the fields frame, unit labels, formula keys, result on one line, TBSA arrives from the map', async () => {
  const { page, ctx, errs } = await open();
  // paint on the map first, then open the fluid page: the drawn TBSA arrives in the TBSA field
  await gotoCalc(page, 'tbsa-adult');
  await paintStroke(page);
  const drawn = (await page.textContent('[data-total]')).replace(/[^\d.]/g, '');
  assert.ok(Number(drawn) > 0, "drawn=" + JSON.stringify(drawn));
  await gotoCalc(page, 'burn-parkland', '[data-weight]');
  assert.equal(await page.inputValue('[data-tbsa]'), drawn);

  const f = await page.evaluate(() => {
    const frame = document.querySelector('.bk-fields');
    const hdr = document.querySelector('.main-content > .calculator-header');
    return {
      desc: frame.querySelector('.bk-note > .calculator-description')?.textContent,
      weight: document.querySelector('[data-weight]').closest('label').textContent,
      tbsa: document.querySelector('[data-tbsa]').closest('label').textContent,
      volume: document.querySelector('[data-volume-label]').textContent,
      unitVisible: getComputedStyle(document.querySelector('[data-weight]').closest('label').querySelector('.bk-unit')).display !== 'none',
      docked: document.querySelector('.bk-tool').hasAttribute('data-docked'),
      backIn: !!document.querySelector('.bk-plate [data-slot=back] > .calculator-plate-back'),
      titleIn: !!document.querySelector('.bk-plate [data-slot=title] > .calculator-title'),
      hdrHidden: !!hdr && hdr.hidden,
    };
  });
  assert.equal(f.desc, 'Uses the TBSA drawn in the burn tool. Review the selected protocol and actual fluid already given.');
  assert.equal(f.weight, 'Weight (kg)');
  assert.equal(f.tbsa, 'TBSA (%)');
  assert.equal(f.volume, 'Total resuscitation fluid already given since burn (mL)');
  assert.ok(f.unitVisible && f.docked && f.backIn && f.titleIn && f.hdrHidden);
  assert.equal(await page.getByLabel('Weight (kg)', { exact: true }).count(), 1);

  // formula keys
  assert.equal(await page.inputValue('[data-multiplier]'), '4');
  assert.equal(await page.getAttribute('[data-multiplier-key="4"]', 'aria-pressed'), 'true');
  await page.click('[data-multiplier-key="3"]');
  assert.equal(await page.inputValue('[data-multiplier]'), '3');
  assert.equal(await page.getAttribute('[data-multiplier-key="3"]', 'aria-pressed'), 'true');
  assert.equal(await page.getAttribute('[data-multiplier-key="4"]', 'aria-pressed'), 'false');
  assert.equal(await page.evaluate(() => document.querySelector('[data-multiplier-key] ')?.closest('label')), null);
  await page.click('[data-multiplier-key="4"]');

  // classic Parkland worked example
  await page.fill('[data-weight]', '82'); await page.fill('[data-tbsa]', '45'); await page.fill('[data-hours]', '3'); await page.fill('[data-volume]', '1500');
  const r = await page.evaluate(() => { const n = document.querySelector('[data-result] .bk-result'); const b = n.getBoundingClientRect(); return { text: n.textContent, h: b.height, lh: parseFloat(getComputedStyle(n).lineHeight), ws: getComputedStyle(n).whiteSpace }; });
  assert.equal(r.text, '1,176 mL/hr LR');
  assert.equal(r.ws, 'nowrap');
  assert.ok(r.h < r.lh * 2 + 24, `number line on one line: h=${r.h} lh=${r.lh}`);

  // Parkland-only fields respect [hidden]
  await page.click('[data-tab="rule-of-10"]');
  assert.equal(await page.isVisible('[data-hours]'), false);
  assert.equal(await page.isVisible('[data-multiplier-key="3"]'), false);
  await page.click('[data-tab="parkland"]');
  assert.equal(await page.isVisible('[data-hours]'), true);

  const sw = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  assert.ok(sw[0] <= sw[1], 'horizontal scroll ' + sw.join('/'));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a non-burn calculator keeps its normal header', async () => {
  const { page, ctx, errs } = await open();
  await gotoCalc(page, 'anion-gap', '.calculator-header--plate');
  const h = await page.evaluate(() => {
    const hdr = document.querySelector('.main-content > .calculator-header');
    return { visible: getComputedStyle(hdr).display !== 'none' && !hdr.hidden, back: !!hdr.querySelector('.calculator-plate-back'), docked: !!document.querySelector('[data-docked]') };
  });
  assert.ok(h.visible && h.back && !h.docked);
  assert.deepEqual(errs, []);
  await ctx.close();
});
