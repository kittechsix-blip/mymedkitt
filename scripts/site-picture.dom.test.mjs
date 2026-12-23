// Chest tube Insertion Site picture: components/site-picture.js on real Chromium against docs/, with the app's
// Content-Security-Policy enforced. Run: node --test scripts/site-picture.dom.test.mjs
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

const CARD = '.decision-card--active', PIC = `${CARD} .site-picture`, KEY = `${PIC} .dissect-picture__keys button`, SIDE = `${PIC} .site-picture__sides button`;
const NODE = 'tree/chest-tube/node/ctube-anatomy';
const LAYERS = ['skin', 'ribs', 'muscle', 'ics', 'lung', 'organ', 'dia'];
const files = (side) => LAYERS.map((l) => `p-${side}-${l}.webp`);
const RIGHT = 0, LEFT = 1;
const SHOWN = [['skin', 'ribs', 'muscle'], ['ribs', 'ics'], ['ribs', 'muscle', 'ics'], ['ribs', 'lung', 'organ', 'dia']];

// off = true replaces the drawing with a no-op, so the same card can be read as the app drew it before.
async function open(route = NODE, { off = false, width = 390, height = 780, missing = null, motion = 'reduce' } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block', reducedMotion: motion });
  await ctx.addInitScript(() => {
    localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true');
    window.__csp = []; document.addEventListener('securitypolicyviolation', (e) => window.__csp.push(e.violatedDirective + ' ' + e.blockedURI));
  });
  await ctx.route((u) => !u.href.startsWith(base), (r) => r.abort());
  if (off) await ctx.route('**/components/site-picture.js', (r) => r.fulfill({ contentType: 'text/javascript', body: 'export function drawSitePicture(){}' }));
  if (missing) await ctx.route('**/assets/chest-tube/' + missing, (r) => r.fulfill({ status: 404, body: '' }));
  const page = await ctx.newPage(); const errs = []; const got = {};
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('response', (r) => { if (r.url().includes('/assets/chest-tube/')) got[r.url().split('/').pop()] = r.status(); });
  await page.goto(base + 'app.html#/' + route);
  await page.waitForSelector(CARD, { timeout: 8000 });
  await page.waitForTimeout(400);
  return { ctx, page, errs, got };
}
const waitTitle = (page, t) => page.waitForFunction(([sel, want]) => document.querySelector(sel)?.textContent === want, [`${CARD} > .decision-card__title`, t], { timeout: 5000 });
const pressed = (page, sel) => page.locator(sel).evaluateAll((l) => l.map((e) => e.getAttribute('aria-pressed')));
const layers = (page) => page.locator(`${PIC} svg image`).evaluateAll((l) => l.map((e) => ({ name: e.dataset.l, file: e.getAttribute('href').split('/').pop(), opacity: Number(getComputedStyle(e).opacity) })));
// Where each visible word and each rib number sits, left to right and top to bottom, on screen.
const drawnAt = (page) => page.locator(`${PIC} svg[role="img"]`).evaluate((svg) => {
  const box = svg.getBoundingClientRect();
  const texts = [...svg.querySelectorAll('text')].filter((t) => t.getClientRects().length && getComputedStyle(t.closest('g') ?? t).display !== 'none').map((t) => {
    const r = t.getBoundingClientRect();
    return { t: t.textContent, x: r.x + r.width / 2, y: r.y + r.height / 2, inside: r.left >= box.left - 0.5 && r.right <= box.right + 0.5 && r.top >= box.top - 0.5 && r.bottom <= box.bottom + 0.5, px: parseFloat(getComputedStyle(t).fontSize) * svg.getScreenCTM().a };
  });
  const lines = [...svg.querySelectorAll('path, circle')].filter((e) => !e.closest('defs') && e.getClientRects().length).every((e) => { const r = e.getBoundingClientRect(); return r.left >= box.left - 1 && r.right <= box.right + 1 && r.top >= box.top - 1 && r.bottom <= box.bottom + 1; });
  const zone = svg.querySelector('[data-zone]'), m = zone.getScreenCTM(), n = zone.getTotalLength();
  const edge = Array.from({ length: 800 }, (_, k) => zone.getPointAtLength((n * k) / 800).matrixTransform(m));
  return { texts, lines, edge: edge.map((p) => [p.x, p.y]), mid: box.x + box.width / 2 };
});

test('the picture is on Insertion Site once, under the title, with the exact keys and credit', async () => {
  const off = await open(NODE, { off: true });
  const was = await off.page.locator(CARD).evaluate((c) => [...c.children].map((e) => e.className));
  await off.ctx.close();
  const { ctx, page, errs, got } = await open();
  assert.equal(await page.locator('.site-picture').count(), 1);
  const kids = await page.locator(CARD).evaluate((c) => [...c.children].map((e) => e.className));
  const at = kids.indexOf('dissect-picture site-picture');
  assert.match(kids[at - 1], /decision-card__title/, kids.join(' | '));
  assert.equal(kids[at + 1], was[at], kids.join(' | '));
  assert.deepEqual(kids.filter((_, n) => n !== at), was);
  assert.deepEqual(await page.locator(KEY).allTextContents(), ['Landmarks', 'Ribs', 'Muscle', 'Organs']);
  assert.deepEqual(await page.locator(SIDE).allTextContents(), ["Patient's right", "Patient's left"]);
  assert.deepEqual(await pressed(page, KEY), ['true', 'false', 'false', 'false']);
  assert.deepEqual(await pressed(page, SIDE), ['false', 'true']);
  assert.equal(await page.locator(`${PIC} [role="group"][aria-label="Anatomy shown"]`).count(), 1);
  assert.equal(await page.locator(`${PIC} [role="group"][aria-label="Side of the patient"]`).count(), 1);
  assert.equal(await page.locator(`${PIC} .dissect-picture__say`).getAttribute('aria-live'), 'polite');
  assert.equal(await page.locator(`${PIC} .dissect-picture__credit`).textContent(), 'Anatomy rendered from Z-Anatomy (CC BY-SA 4.0), built on BodyParts3D © DBCLS. Arm raised by moving the atlas model, so muscle shape in this position is approximate. Not yet reviewed.');
  const link = page.locator(`${PIC} .dissect-picture__credit a`);
  assert.deepEqual([await link.textContent(), await link.getAttribute('href'), await link.getAttribute('target'), await link.getAttribute('rel')], ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', '_blank', 'noopener']);
  assert.deepEqual(Object.keys(got).sort(), files('left').sort(), 'only the side on screen is requested');
  assert.ok(Object.values(got).every((s) => s === 200));
  const sizes = await page.locator(`${PIC} svg image`).evaluateAll((l) => Promise.all(l.map(async (e) => { const i = new Image(); i.src = e.getAttribute('href'); await i.decode(); return i.naturalWidth; })));
  assert.equal(sizes.length, 7); assert.ok(sizes.every((w) => w > 0), String(sizes));
  assert.deepEqual(await page.evaluate(() => window.__csp.filter((v) => !v.includes('http'))), []);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('not on two other chest tube cards', async () => {
  for (const [id, t] of [['ctube-tube-size', 'Tube Size Selection'], ['ctube-dissection', 'Blunt Dissection']]) {
    const { ctx, page, errs } = await open('tree/chest-tube/node/' + id);
    await waitTitle(page, t);
    assert.equal(await page.locator('.site-picture').count(), 0, id);
    assert.deepEqual(errs, []);
    await ctx.close();
  }
});

test('each key: caption from this card, pressed state, layers, on both sides', async () => {
  const { ctx, page, errs, got } = await open();
  const body = await page.evaluate(async () => (await import('./data/trees/chest-tube.js')).CHEST_TUBE_NODES.find((n) => n.id === 'ctube-anatomy').body);
  const says = [
    '4th or 5th intercostal space, mid-axillary line (within the safe triangle).',
    'Always insert over the SUPERIOR edge of the rib to minimize risk, but be aware the bundle position is variable.',
    'Anterior: lateral edge of pectoralis major. Posterior: anterior border of latissimus dorsi.',
    'Avoid: below 6th ICS (risk of intra-abdominal placement — liver on right, spleen on left)',
  ];
  for (let i = 0; i < 3; i++) for (const piece of says[i].split(/(?<=\.)\s+/)) assert.ok(body.includes(piece.replace(/\.$/, '')), `"${piece}" is not in the card`);
  const avoided = says[3].replace(/^Avoid: /, '');
  const underAvoid = body.split('\n\n').find((block) => block.startsWith('AVOID\n'));
  assert.ok(underAvoid.toLowerCase().includes('• ' + avoided.toLowerCase()), 'the organ line is a bullet under AVOID');
  for (const side of [LEFT, RIGHT]) {
    await page.locator(SIDE).nth(side).click();
    const name = side === LEFT ? 'left' : 'right';
    assert.deepEqual(await pressed(page, SIDE), [String(side === RIGHT), String(side === LEFT)]);
    assert.equal(await page.locator(`${PIC} svg[role="img"]`).getAttribute('aria-label'), `Patient's ${name} chest wall with the arm raised, showing the safe area between pectoralis major, latissimus dorsi, the axilla and the 5th intercostal space`);
    for (const i of [1, 2, 3, 0]) {
      await page.locator(KEY).nth(i).click();
      assert.deepEqual(await pressed(page, KEY), [0, 1, 2, 3].map((n) => String(n === i)));
      assert.equal(await page.locator(`${PIC} .dissect-picture__say`).textContent(), says[i]);
      const l = await layers(page);
      assert.deepEqual(l.map((x) => x.file), files(name), 'pictures are for the side pressed');
      assert.deepEqual(l.filter((x) => x.opacity > 0).map((x) => x.name).sort(), [...SHOWN[i]].sort(), `${name} key ${i}`);
      const words = (await drawnAt(page)).texts.map((t) => t.t);
      assert.equal(words.includes('Spleen'), i === 3 && side === LEFT, `${name} ${i} ${words}`);
      assert.equal(words.includes('Liver'), i === 3 && side === RIGHT, `${name} ${i} ${words}`);
      assert.equal(words.includes('Lung'), i === 3);
    }
  }
  assert.deepEqual(Object.keys(got).sort(), [...files('left'), ...files('right')].sort());
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('the right side mirrors the left; ribs count down; the green area ends between ribs 5 and 6', async () => {
  const { ctx, page, errs } = await open();
  const seen = {};
  for (const side of [LEFT, RIGHT]) {
    await page.locator(SIDE).nth(side).click();
    const d = await drawnAt(page);
    const ribs = d.texts.filter((t) => /^[1-6]$/.test(t.t));
    assert.deepEqual(ribs.map((r) => r.t), ['1', '2', '3', '4', '5', '6']);
    assert.ok(ribs.every((r, n) => !n || r.y > ribs[n - 1].y), 'ribs run top to bottom');
    const pec = d.texts.find((t) => t.t.includes('pectoralis')), lat = d.texts.find((t) => t.t.includes('latissimus'));
    // the front end of the green area is the end nearest the pectoralis label
    const xs = d.edge.map((p) => p[0]), front = side === LEFT ? Math.min(...xs) : Math.max(...xs);
    const low = Math.max(...d.edge.filter(([x]) => Math.abs(x - front) < 2).map((p) => p[1]));
    assert.ok(low > ribs[4].y && low < ribs[5].y, `front end ${low} between rib 5 ${ribs[4].y} and rib 6 ${ribs[5].y}`);
    seen[side] = { pec: pec.x - d.mid, lat: lat.x - d.mid, rib: ribs[0].x - d.mid };
  }
  // patient facing us: their midline is on our left for their left side, on our right for their right side
  assert.ok(seen[LEFT].pec < 0 && seen[LEFT].lat > 0 && seen[LEFT].rib < 0, JSON.stringify(seen[LEFT]));
  assert.ok(seen[RIGHT].pec > 0 && seen[RIGHT].lat < 0 && seen[RIGHT].rib > 0, JSON.stringify(seen[RIGHT]));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('on Organs, the Lung, Liver and Spleen labels each point at that organ', async () => {
  const { ctx, page, errs } = await open();
  await page.locator(KEY).nth(3).click();
  for (const side of [LEFT, RIGHT]) {
    await page.locator(SIDE).nth(side).click();
    const hits = await page.locator(`${PIC} svg[role="img"]`).evaluate(async (svg) => Promise.all([...svg.querySelectorAll('[data-organ]')].map(async (e) => {
      const i = new Image(); i.src = svg.querySelector(`image[data-l="${e.dataset.organ}"]`).getAttribute('href'); await i.decode();
      const c = document.createElement('canvas'); c.width = 900; c.height = 1000; const g = c.getContext('2d'); g.drawImage(i, 0, 0);
      const x = Number(e.getAttribute('cx') ?? e.getAttribute('x')), y = Number(e.getAttribute('cy') ?? e.getAttribute('y'));
      return [e.dataset.organ, g.getImageData(x, y, 1, 1).data[3] > 128];
    })));
    assert.deepEqual(hits, [['lung', true], ['organ', true]], side === LEFT ? 'left' : 'right');
  }
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('with motion on: quick taps settle on the last key and side, no errors', async () => {
  const { ctx, page, errs } = await open(NODE, { motion: 'no-preference' });
  assert.equal(await page.locator(`${PIC} svg image`).first().evaluate((e) => getComputedStyle(e).transitionDuration), '0.45s');
  for (const i of [3, 1, 0, 2]) await page.locator(KEY).nth(i).click();
  await page.locator(SIDE).nth(RIGHT).click();
  await page.locator(SIDE).nth(LEFT).click();
  await page.locator(SIDE).nth(RIGHT).click();
  for (const i of [0, 2, 1, 3]) await page.locator(KEY).nth(i).click();
  await page.waitForTimeout(900);
  assert.deepEqual(await pressed(page, KEY), ['false', 'false', 'false', 'true']);
  assert.deepEqual(Object.fromEntries((await layers(page)).map((l) => [l.name, l.opacity])), { skin: 0, ribs: 0.35, muscle: 0, ics: 0, lung: 1, organ: 1, dia: 0.55 });
  assert.equal(await page.locator(`${PIC} svg image`).count(), 7);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('the rest of the card is unchanged, and Continue and Back still work', async () => {
  const read = (page) => page.locator(CARD).evaluate((c) => { const x = c.cloneNode(true); x.querySelector('.site-picture')?.remove(); return { text: x.textContent, buttons: [...x.querySelectorAll('button')].map((b) => b.textContent) }; });
  const off = await open(NODE, { off: true });
  const was = await read(off.page);
  assert.equal(await off.page.locator('.site-picture').count(), 0);
  await off.ctx.close();
  const { ctx, page, errs } = await open();
  assert.deepEqual(await read(page), was);
  await page.locator(`${CARD} > button.btn-3d`).click();
  await waitTitle(page, 'Tube Size Selection');
  assert.equal(await page.locator('.site-picture').count(), 0);
  await page.goBack();
  await waitTitle(page, 'Insertion Site — Triangle of Safety');
  assert.equal(await page.locator('.site-picture').count(), 1);
  assert.deepEqual(await read(page), was);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a picture that cannot load takes the whole drawing away; the card stands', async () => {
  for (const [missing, side] of [['p-left-ribs.webp', null], ['p-right-lung.webp', RIGHT]]) {
    const { ctx, page, errs } = await open(NODE, { missing });
    if (side !== null) await page.locator(SIDE).nth(side).click();
    await page.waitForFunction(() => !document.querySelector('.site-picture'), null, { timeout: 4000 });
    await page.locator(`${CARD} > button.btn-3d`).click();
    await waitTitle(page, 'Tube Size Selection');
    assert.deepEqual(errs, []);
    await ctx.close();
  }
});

for (const width of [320, 390, 1280]) {
  test(`both sides at ${width}px: no sideways scroll, targets 44px, words unclipped, drawing labels inside and readable`, async () => {
    const { ctx, page, errs } = await open(NODE, { width });
    for (const side of [LEFT, RIGHT]) {
      await page.locator(SIDE).nth(side).click();
      for (let i = 0; i < 4; i++) {
        await page.locator(KEY).nth(i).click();
        await page.waitForTimeout(60);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'page scrolls sideways');
        const d = await drawnAt(page);
        for (const t of d.texts) { assert.ok(t.inside, `side ${side} key ${i}: "${t.t}" leaves the drawing`); assert.ok(t.px > 12 && t.px < 14, `${t.t} ${t.px}px`); }
        assert.ok(d.lines, `side ${side} key ${i}: a line leaves the drawing`);
      }
    }
    const buttons = await page.locator(`${KEY}, ${SIDE}`).evaluateAll((l) => l.map((e) => {
      const r = e.getBoundingClientRect(), range = document.createRange(); range.selectNodeContents(e);
      const w = range.getBoundingClientRect();
      return { t: e.textContent, w: r.width, h: r.height, gapL: w.left - r.left, gapR: r.right - w.right, past: r.right - e.closest('.site-picture').getBoundingClientRect().right };
    }));
    for (const b of buttons) { assert.ok(b.w >= 44 && b.h >= 44, JSON.stringify(b)); assert.ok(b.gapL >= 2.5 && b.gapR >= 2.5, JSON.stringify(b)); assert.ok(b.past <= 0, JSON.stringify(b)); }
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}
