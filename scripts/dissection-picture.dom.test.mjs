// Chest tube Blunt Dissection picture: components/dissection-picture.js on real Chromium against docs/, with the
// app's Content-Security-Policy enforced. Run: node --test scripts/dissection-picture.dom.test.mjs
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

const CARD = '.decision-card--active', PIC = `${CARD} .dissect-picture`, KEY = `${PIC} .dissect-picture__keys button`;
const NODE = 'tree/chest-tube/node/ctube-dissection';
const FILES = ['finger.webp', 'kelly.webp', 'wall.webp'];

// off = true replaces the drawing with a no-op, so the same card can be read as the app drew it before.
async function open(route = NODE, { off = false, width = 390, height = 780, missing = null, motion = 'reduce' } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block', reducedMotion: motion });
  await ctx.addInitScript(() => {
    localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true');
    window.__csp = []; document.addEventListener('securitypolicyviolation', (e) => window.__csp.push(e.violatedDirective + ' ' + e.blockedURI));
  });
  await ctx.route((u) => !u.href.startsWith(base), (r) => r.abort());
  if (off) await ctx.route('**/components/dissection-picture.js', (r) => r.fulfill({ contentType: 'text/javascript', body: 'export function drawDissectionPicture(){}' }));
  if (missing) await ctx.route('**/assets/chest-tube/' + missing, (r) => r.fulfill({ status: 404, body: '' }));
  const page = await ctx.newPage(); const errs = []; const got = {};
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('response', (r) => { if (r.url().includes('/assets/chest-tube/')) got[r.url().split('/').pop()] = r.status(); });
  await page.goto(base + 'app.html#/' + route);
  await page.waitForSelector(CARD, { timeout: 8000 });
  await page.waitForTimeout(400);
  return { ctx, page, errs, got };
}
const title = (page) => page.locator(`${CARD} > .decision-card__title`).textContent();
const waitTitle = (page, t) => page.waitForFunction(([sel, want]) => document.querySelector(sel)?.textContent === want, [`${CARD} > .decision-card__title`, t], { timeout: 5000 });
const bodies = (page) => page.evaluate(async () => {
  const { CHEST_TUBE_NODES } = await import('./data/trees/chest-tube.js');
  return Object.fromEntries(CHEST_TUBE_NODES.filter((n) => /^ctube-(cut|dissection|finger-sweep)$/.test(n.id)).map((n) => [n.id, { body: n.body, summary: n.summary }]));
});

test('the picture is on Blunt Dissection once, between the title and the main point, with the exact credit', async () => {
  const { ctx, page, errs, got } = await open();
  assert.equal(await page.locator('.dissect-picture').count(), 1);
  const kids = await page.locator(CARD).evaluate((c) => [...c.children].map((e) => e.className));
  const at = kids.findIndex((k) => k === 'dissect-picture');
  assert.match(kids[at - 1], /decision-card__title/, kids.join(' | '));
  assert.match(kids[at + 1], /card-summary/, kids.join(' | '));
  assert.equal(await page.locator(`${PIC} .dissect-picture__credit`).textContent(), 'Original AI-generated illustration, Kittech Six. Not yet reviewed.');
  assert.deepEqual(await page.locator(KEY).allTextContents(), ['1 Cut', '2 Dissect', '3 Over rib', '4 Spread', '5 Sweep']);
  assert.equal(await page.locator(`${PIC} .dissect-picture__keys[role="group"][aria-label]`).count(), 1);
  assert.equal(await page.locator(`${PIC} svg[role="img"]`).getAttribute('aria-label'), 'Cross-section of the chest wall showing the clamp passing over the top of the rib into the pleural space');
  assert.equal(await page.locator(`${PIC} .dissect-picture__say`).getAttribute('aria-live'), 'polite');
  // the three pictures load and decode, under the app's own policy
  assert.deepEqual(Object.keys(got).sort(), FILES);
  assert.deepEqual(Object.values(got), [200, 200, 200]);
  const sizes = await page.locator(`${PIC} svg image`).evaluateAll((l) => Promise.all(l.map(async (e) => { const i = new Image(); i.src = e.getAttribute('href'); await i.decode(); return i.naturalWidth; })));
  assert.equal(sizes.length, 5); assert.ok(sizes.every((w) => w > 0), String(sizes));
  assert.deepEqual(await page.evaluate(() => window.__csp.filter((v) => v.includes('chest-tube'))), []);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('not on the Incision or Finger Sweep cards', async () => {
  for (const [id, t] of [['ctube-cut', 'The Incision'], ['ctube-finger-sweep', 'Finger Sweep & Safety Check']]) {
    const { ctx, page, errs } = await open('tree/chest-tube/node/' + id);
    await waitTitle(page, t);
    assert.equal(await page.locator('.dissect-picture').count(), 0, id);
    assert.deepEqual(errs, []);
    await ctx.close();
  }
});

test('each step: pressed state, caption from the card text, clamp, glove and jaws', async () => {
  const { ctx, page, errs } = await open();
  const b = await bodies(page);
  const from = ['ctube-cut', 'ctube-dissection', 'ctube-dissection', 'ctube-dissection', 'ctube-finger-sweep'];
  for (const i of [0, 1, 2, 3, 4, 0]) {
    await page.locator(KEY).nth(i).click();
    assert.deepEqual(await page.locator(KEY).evaluateAll((l) => l.map((e) => e.getAttribute('aria-pressed'))), [0, 1, 2, 3, 4].map((n) => String(n === i)));
    const say = await page.locator(`${PIC} .dissect-picture__say`).textContent();
    assert.ok(say.length > 30);
    for (const piece of say.split(/(?<=\.)\s+/)) assert.ok(b[from[i]].body.includes(piece.replace(/\.$/, '')), `step ${i + 1}: "${piece}" is not in the ${from[i]} card`);
    const s = await page.locator(`${PIC} svg[role="img"]`).evaluate((svg) => {
      const op = (q) => getComputedStyle(svg.querySelector(q)).opacity;
      return { clamp: op('[data-kelly]'), glove: op('[data-finger]'), jaws: ['a', 'b'].map((j) => svg.querySelector(`[data-jaw="${j}"]`).style.transform) };
    });
    assert.equal(s.clamp, i === 0 || i === 4 ? '0' : '1', 'clamp at step ' + (i + 1));
    assert.equal(s.glove, i === 4 ? '1' : '0', 'glove at step ' + (i + 1));
    assert.deepEqual(s.jaws, i === 3 ? ['rotate(-14deg)', 'rotate(12deg)'] : ['rotate(0deg)', 'rotate(0deg)'], 'jaws at step ' + (i + 1));
  }
  assert.deepEqual(errs, []);
  await ctx.close();
});

// Picture units are pixels of wall.webp: the lower rib runs from y=750 to y=1000 around x=465, the pleura is near x=565.
test('the clamp and its path go over the top of the rib, with the curve turned the right way', async () => {
  const { ctx, page, errs } = await open();
  const pose = () => page.locator(`${PIC} svg[role="img"]`).evaluate((svg) => {
    const m = svg.getScreenCTM().inverse().multiply(svg.querySelector('[data-kelly] image').getScreenCTM());
    const at = (x, y) => { const p = new DOMPoint(x, y).matrixTransform(m); return [p.x, p.y]; };
    const t = svg.querySelector('[data-track]'), n = t.getTotalLength();
    const path = Array.from({ length: 201 }, (_, k) => t.getPointAtLength((n * k) / 200)).map((p) => [p.x, p.y]);
    return { tip: at(895, 135), hinge: at(619, 211), turned: m.a * m.d - m.b * m.c < 0, path };
  });
  for (const i of [2, 3]) {
    await page.locator(KEY).nth(i).click();
    const p = await pose();
    assert.ok(p.turned, 'the clamp picture is turned over at step ' + (i + 1));
    assert.ok(p.tip[1] < 740, `tip above the rib at step ${i + 1}: ${p.tip}`);
    assert.ok(p.hinge[0] < 400 && p.hinge[1] > p.tip[1], `handle side is outside and below at step ${i + 1}: ${p.hinge}`);
    assert.ok(p.path[0][1] > 1000 && p.path[0][0] < 70, 'path starts at the skin, below the rib');
    assert.ok(p.path.at(-1)[0] > 565, 'path ends inside the pleura');
    const overRib = p.path.filter(([x]) => x > 415 && x < 515);
    assert.ok(overRib.length > 5 && overRib.every(([, y]) => y < 750 && y > 500), 'path passes over the top of the rib, clear of the bundle above');
  }
  assert.ok((await pose()).tip[0] > 565, 'the clamp is through the pleura at Spread');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('with motion on: quick taps settle on the last step, no errors', async () => {
  const { ctx, page, errs } = await open(NODE, { motion: 'no-preference' });
  for (const i of [3, 4, 0, 3, 4, 2, 3, 4]) await page.locator(KEY).nth(i).click();
  await page.waitForTimeout(1200);
  assert.equal(await page.locator(KEY).nth(4).getAttribute('aria-pressed'), 'true');
  const op = (q) => page.locator(`${PIC} ${q}`).evaluate((e) => getComputedStyle(e).opacity);
  assert.equal(await op('[data-kelly]'), '0');
  assert.equal(await op('[data-finger]'), '1');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('the rest of the card is unchanged, and Continue and Back still work', async () => {
  const read = (page) => page.locator(CARD).evaluate((c) => { const x = c.cloneNode(true); x.querySelector('.dissect-picture')?.remove(); return { text: x.textContent, summary: c.querySelector('.card-summary')?.textContent, details: c.querySelector('details.card-accordion')?.textContent }; });
  const off = await open(NODE, { off: true });
  const before_ = await read(off.page);
  assert.equal(await off.page.locator('.dissect-picture').count(), 0);
  await off.ctx.close();
  const { ctx, page, errs } = await open('tree/chest-tube/node/ctube-cut');
  await page.locator(`${CARD} > button.btn-3d`).click();
  await waitTitle(page, 'Blunt Dissection');
  assert.equal(await page.locator('.dissect-picture').count(), 1);
  const after_ = await read(page);
  assert.ok(after_.summary && after_.details);
  assert.deepEqual(after_, before_);
  await page.locator(`${CARD} > button.btn-3d`).click();
  await waitTitle(page, 'Finger Sweep & Safety Check');
  assert.equal(await page.locator('.dissect-picture').count(), 0);
  await page.goBack();
  await waitTitle(page, 'Blunt Dissection');
  assert.equal(await page.locator('.dissect-picture').count(), 1);
  assert.equal(await title(page), 'Blunt Dissection');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a picture that cannot load is taken away; the card text and Continue stand', async () => {
  const { ctx, page, errs } = await open(NODE, { missing: 'wall.webp' });
  await page.waitForFunction(() => !document.querySelector('.dissect-picture'), null, { timeout: 4000 });
  assert.equal(await page.locator(`${CARD} > .card-summary`).count(), 1);
  await page.locator(`${CARD} > button.btn-3d`).click();
  await waitTitle(page, 'Finger Sweep & Safety Check');
  assert.deepEqual(errs, []);
  await ctx.close();
});

for (const width of [320, 390, 1280]) {
  test(`no sideways scroll, keys at least 44px and their words unclipped at ${width}px`, async () => {
    const { ctx, page, errs } = await open(NODE, { width });
    for (let i = 0; i < 5; i++) {
      await page.locator(KEY).nth(i).click();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'page scrolls sideways');
    }
    const keys = await page.locator(KEY).evaluateAll((l) => l.map((e) => { const r = e.getBoundingClientRect(); return { t: e.textContent, w: r.width, h: r.height, clip: e.scrollWidth > e.clientWidth + 1, right: r.right, max: e.parentElement.getBoundingClientRect().right }; }));
    for (const k of keys) { assert.ok(k.w >= 44 && k.h >= 44, JSON.stringify(k)); assert.equal(k.clip, false, JSON.stringify(k)); assert.ok(k.right <= k.max + 0.5, JSON.stringify(k)); }
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}
