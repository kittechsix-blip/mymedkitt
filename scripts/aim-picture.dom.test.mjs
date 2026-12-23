// Chest tube Tube Insertion picture: components/aim-picture.js on real Chromium against docs/, with the app's
// Content-Security-Policy enforced. Run: node --test scripts/aim-picture.dom.test.mjs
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

const CARD = '.decision-card--active', PIC = `${CARD} .aim-picture`, KEY = `${PIC} .dissect-picture__keys button`;
const NODE = 'tree/chest-tube/node/ctube-tube-insert';
const FILES = ['aim-bone.webp', 'aim-dia.webp', 'aim-liver.webp', 'aim-lung.webp'];
const SAYS = [
  'Direct the tube POSTERIORLY and APICALLY for pneumothorax (air rises anteriorly)',
  'Direct POSTERIORLY and INFERIORLY for hemothorax (fluid layers dependently)',
];
const CREDIT = 'Anatomy rendered from Z-Anatomy (CC BY-SA 4.0), built on BodyParts3D © DBCLS. Arm shown down in the atlas.';
const AIR = 0, BLOOD = 1;

// off = true replaces the drawing with a no-op, so the same card can be read as the app drew it before.
async function open(route = NODE, { off = false, width = 390, height = 780, missing = null, motion = 'reduce' } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block', reducedMotion: motion });
  await ctx.addInitScript(() => {
    localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true');
    window.__csp = []; document.addEventListener('securitypolicyviolation', (e) => window.__csp.push(e.violatedDirective + ' ' + e.blockedURI));
  });
  await ctx.route((u) => !u.href.startsWith(base), (r) => r.abort());
  if (off) await ctx.route('**/components/aim-picture.js', (r) => r.fulfill({ contentType: 'text/javascript', body: 'export function drawAimPicture(){}' }));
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

// What is on screen in the drawing: which tube, which words, air or blood.
const seen = (page) => page.locator(`${PIC} svg[role="img"]`).evaluate((svg) => {
  const on = (e) => e.getClientRects().length > 0;
  return {
    tubes: [...svg.querySelectorAll('[data-t]')].filter(on).map((e) => e.dataset.t),
    words: [...svg.querySelectorAll('text')].filter(on).map((e) => e.textContent).sort(),
    air: on(svg.querySelector('[data-air]')), blood: on(svg.querySelector('[data-blood]')),
  };
});
const WANT = [
  { tubes: ['0'], words: ['Apex', 'Back', 'Front', 'Posterior'], air: true, blood: false },
  { tubes: ['1'], words: ['Back', 'Front', 'Posterior, inferior'], air: false, blood: true },
];

test('the picture is on Tube Insertion once, between Continue and More Details, with the exact keys and credit', async () => {
  const off = await open(NODE, { off: true });
  const was = await off.page.locator(CARD).evaluate((c) => [...c.children].map((e) => e.className));
  await off.ctx.close();
  const { ctx, page, errs, got } = await open();
  assert.equal(await page.locator('.aim-picture').count(), 1);
  const around = await page.locator(PIC).evaluate((p) => {
    const a = p.previousElementSibling, b = p.nextElementSibling, r = p.getBoundingClientRect();
    return { prev: [a.tagName, a.textContent], next: [b.tagName, b.className], above: r.top - a.getBoundingClientRect().bottom, below: b.getBoundingClientRect().top - r.bottom };
  });
  assert.deepEqual(around.prev, ['BUTTON', 'Continue →']);
  assert.deepEqual(around.next, ['DETAILS', 'card-accordion']);
  assert.ok(around.above >= 12 && around.above <= 24 && around.below >= 12 && around.below <= 24, JSON.stringify(around));
  const kids = await page.locator(CARD).evaluate((c) => [...c.children].map((e) => e.className));
  assert.deepEqual(kids.filter((k) => k !== 'dissect-picture aim-picture'), was);
  assert.deepEqual(await page.locator(KEY).allTextContents(), ['Air (pneumothorax)', 'Blood (hemothorax)']);
  assert.deepEqual(await pressed(page, KEY), ['true', 'false']);
  assert.equal(await page.locator(`${PIC} [role="group"][aria-label="Air or blood"]`).count(), 1);
  assert.equal(await page.locator(`${PIC} svg[role="img"]`).getAttribute('aria-label'), 'Right lateral chest showing where the chest tube is aimed for air and for blood');
  assert.equal(await page.locator(`${PIC} .dissect-picture__say`).getAttribute('aria-live'), 'polite');
  assert.equal(await page.locator(`${PIC} .dissect-picture__credit`).textContent(), CREDIT);
  const link = page.locator(`${PIC} .dissect-picture__credit a`);
  assert.deepEqual([await link.textContent(), await link.getAttribute('href'), await link.getAttribute('target'), await link.getAttribute('rel')], ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', '_blank', 'noopener']);
  assert.deepEqual(Object.keys(got).sort(), FILES);
  assert.ok(Object.values(got).every((s) => s === 200));
  const sizes = await page.locator(`${PIC} svg image`).evaluateAll((l) => Promise.all(l.map(async (e) => { const i = new Image(); i.src = e.getAttribute('href'); await i.decode(); return i.naturalWidth; })));
  assert.equal(sizes.length, 5); assert.ok(sizes.every((w) => w > 0), String(sizes));
  assert.deepEqual(await page.evaluate(() => window.__csp.filter((v) => !v.includes('http'))), []);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('not on two other chest tube cards', async () => {
  for (const [id, t] of [['ctube-finger-sweep', 'Finger Sweep'], ['ctube-confirm', 'Confirm Placement']]) {
    const { ctx, page, errs } = await open('tree/chest-tube/node/' + id);
    assert.ok((await page.locator(`${CARD} > .decision-card__title`).textContent()).includes(t));
    assert.equal(await page.locator('.aim-picture').count(), 0, id);
    assert.deepEqual(errs, []);
    await ctx.close();
  }
});

test('each key: caption from this card, pressed state, tube, labels, air or blood; still with reduced motion', async () => {
  const { ctx, page, errs } = await open();
  const body = await page.evaluate(async () => (await import('./data/trees/chest-tube.js')).CHEST_TUBE_NODES.find((n) => n.id === 'ctube-tube-insert').body);
  for (const say of SAYS) assert.ok(body.includes(say), `"${say}" is not in the card`);
  for (const i of [AIR, BLOOD, AIR]) {
    await page.locator(KEY).nth(i).click();
    assert.deepEqual(await pressed(page, KEY), [String(i === AIR), String(i === BLOOD)]);
    assert.equal(await page.locator(`${PIC} .dissect-picture__say`).textContent(), SAYS[i]);
    assert.deepEqual(await seen(page), WANT[i]);
    assert.equal(await page.locator(`${PIC} svg`).evaluate((s) => s.getAnimations({ subtree: true }).length), 0);
  }
  assert.equal(await page.locator(`${PIC} svg animate`).count(), 0, 'bubbles stand still');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('geometry: both tubes leave the entry point toward the back; air ends well above it, blood well below', async () => {
  const { ctx, page, errs } = await open();
  const tubes = await page.locator(`${PIC} svg[role="img"]`).evaluate((svg) => [...svg.querySelectorAll('[data-t]')].map((g) => [...g.querySelectorAll('path')].map((p) => {
    const a = p.getPointAtLength(0), b = p.getPointAtLength(p.getTotalLength());
    return { from: [Math.round(a.x), Math.round(a.y)], to: [b.x, b.y] };
  })));
  assert.equal(tubes.length, 2);
  for (const paths of tubes) {
    assert.equal(paths.length, 3);
    for (const p of paths) {
      assert.deepEqual(p.from, [446, 514]);
      assert.ok(p.to[0] < 446 - 20, `posterior is left: ${p.to}`);
    }
  }
  for (const p of tubes[AIR]) assert.ok(p.to[1] < 514 - 200, `air goes to the apex: ${p.to}`);
  for (const p of tubes[BLOOD]) assert.ok(p.to[1] > 514 + 100, `blood goes down: ${p.to}`);
  const back = await page.locator(`${PIC} svg text`).evaluateAll((l) => Object.fromEntries(l.map((t) => [t.textContent, Number(t.getAttribute('x'))])));
  assert.ok(back.Back < 446 && back.Front > 446, 'back is on the left');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('with motion on: the tube is drawn, bubbles move, quick taps leave the last tube fully drawn', async () => {
  const { ctx, page, errs } = await open(NODE, { motion: 'no-preference' });
  assert.equal(await page.locator(`${PIC} svg animate`).count(), 5);
  await page.locator(KEY).nth(BLOOD).click();
  assert.equal(await page.locator(`${PIC} svg`).evaluate((s) => s.getAnimations({ subtree: true }).length), 3);
  for (const i of [AIR, BLOOD, AIR, BLOOD, AIR]) await page.locator(KEY).nth(i).click();
  assert.equal(await page.locator(`${PIC} svg`).evaluate((s) => s.getAnimations({ subtree: true }).length), 3, 'earlier drawings are cancelled');
  await page.waitForTimeout(1700);
  assert.deepEqual(await seen(page), WANT[AIR]);
  const drawn = await page.locator(`${PIC} [data-t="0"] path`).evaluateAll((l) => l.map((p) => ({ off: parseFloat(getComputedStyle(p).strokeDashoffset), dash: parseFloat(getComputedStyle(p).strokeDasharray), len: p.getTotalLength() })));
  assert.ok(drawn.every((d) => d.off === 0 && d.dash >= d.len - 1), JSON.stringify(drawn));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('the rest of the card is unchanged, and Continue and Back still work', async () => {
  const read = (page) => page.locator(CARD).evaluate((c) => { const x = c.cloneNode(true); x.querySelector('.aim-picture')?.remove(); return { text: x.textContent, buttons: [...x.querySelectorAll('button')].map((b) => b.textContent) }; });
  const off = await open(NODE, { off: true });
  const was = await read(off.page);
  assert.equal(await off.page.locator('.aim-picture').count(), 0);
  await off.ctx.close();
  const { ctx, page, errs } = await open();
  assert.deepEqual(await read(page), was);
  await page.locator(`${CARD} > button.btn-3d`).click();
  await page.waitForFunction((sel) => document.querySelector(sel)?.textContent.includes('Confirm Placement'), `${CARD} > .decision-card__title`);
  assert.equal(await page.locator('.aim-picture').count(), 0);
  await page.goBack();
  await waitTitle(page, 'Tube Insertion');
  assert.equal(await page.locator('.aim-picture').count(), 1);
  assert.deepEqual(await read(page), was);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a picture that cannot load takes the whole drawing away; the card stands', async () => {
  for (const missing of FILES) {
    const { ctx, page, errs } = await open(NODE, { missing });
    await page.waitForFunction(() => !document.querySelector('.aim-picture'), null, { timeout: 4000 });
    assert.equal(await page.locator(`${CARD} > button.btn-3d`).count(), 1);
    assert.equal(await page.locator(`${CARD} > details.card-accordion`).count(), 1);
    assert.deepEqual(errs, []);
    await ctx.close();
  }
});

for (const width of [320, 390, 1280]) {
  test(`${width}px: no sideways scroll, keys 44px, drawing labels inside, readable and apart`, async () => {
    const { ctx, page, errs } = await open(NODE, { width });
    for (const i of [AIR, BLOOD]) {
      await page.locator(KEY).nth(i).click();
      await page.waitForTimeout(60);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'page scrolls sideways');
      const texts = await page.locator(`${PIC} svg[role="img"]`).evaluate((svg) => {
        const box = svg.getBoundingClientRect();
        return [...svg.querySelectorAll('text')].filter((t) => t.getClientRects().length).map((t) => {
          const r = t.getBoundingClientRect();
          return { t: t.textContent, l: r.left, r: r.right, top: r.top, b: r.bottom, inside: r.left >= box.left - 0.5 && r.right <= box.right + 0.5 && r.top >= box.top - 0.5 && r.bottom <= box.bottom + 0.5, px: parseFloat(getComputedStyle(t).fontSize) * svg.getScreenCTM().a };
        });
      });
      for (const t of texts) { assert.ok(t.inside, `"${t.t}" leaves the drawing`); assert.ok(t.px > 12 && t.px < 14, `${t.t} ${t.px}px`); }
      texts.forEach((a, n) => texts.slice(n + 1).forEach((b) => assert.ok(a.r <= b.l || b.r <= a.l || a.b <= b.top || b.b <= a.top, `"${a.t}" overlaps "${b.t}"`)));
    }
    const buttons = await page.locator(KEY).evaluateAll((l) => l.map((e) => {
      const r = e.getBoundingClientRect(), range = document.createRange(); range.selectNodeContents(e);
      const w = range.getBoundingClientRect();
      return { t: e.textContent, w: r.width, h: r.height, gapL: w.left - r.left, gapR: r.right - w.right, past: r.right - e.closest('.aim-picture').getBoundingClientRect().right };
    }));
    for (const b of buttons) { assert.ok(b.w >= 44 && b.h >= 44, JSON.stringify(b)); assert.ok(b.gapL >= 2.5 && b.gapR >= 2.5, JSON.stringify(b)); assert.ok(b.past <= 0, JSON.stringify(b)); }
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}

// The atlas pictures face one way: spine and scapula left (Back), costal cartilage right (Front).
test('no layer is mirrored, the lung is down only on Air, air sits front and top, blood back and bottom', async () => {
  const { ctx, page, errs } = await open();
  for (const i of [0, 1]) {
    await page.locator(KEY).nth(i).click();
    const d = await page.locator(`${PIC} svg[role="img"]`).evaluate(async (svg) => {
      const inv = svg.getScreenCTM().inverse(), shown = (e) => e.getClientRects().length > 0;
      const images = [...svg.querySelectorAll('image')].filter(shown).map((e) => { const m = inv.multiply(e.getScreenCTM()); return { href: e.getAttribute('href').split('/').pop(), a: m.a, b: m.b, d: m.d }; });
      const mid = (q) => { const e = svg.querySelector(q); if (!shown(e)) return null; const r = e.getBoundingClientRect(), p = new DOMPoint(r.x + r.width / 2, r.y + r.height / 2).matrixTransform(inv); return [p.x, p.y]; };
      const im = new Image(); im.src = svg.querySelector('image[href*="aim-bone"]').getAttribute('href'); await im.decode();
      const c = document.createElement('canvas'); c.width = 900; c.height = 1100; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
      // costal cartilage is the only blue-grey part of the bone layer
      const px = g.getImageData(0, 0, 900, 1100).data; let sum = 0, n = 0;
      for (let k = 0; k < px.length; k += 4) if (px[k + 3] > 200 && px[k + 2] > px[k] + 8) { sum += (k / 4) % 900; n++; }
      return { images, air: mid('[data-air] ellipse'), blood: mid('[data-blood]'), cartilage: n > 500 ? sum / n : null };
    });
    assert.deepEqual(d.images.map((m) => m.href).sort(), ['aim-bone.webp', 'aim-dia.webp', 'aim-liver.webp', 'aim-lung.webp']);
    for (const m of d.images) {
      const want = m.href === 'aim-lung.webp' && i === 0 ? 0.78 : 1;
      assert.ok(Math.abs(m.a - want) < 0.01 && Math.abs(m.d - want) < 0.01 && Math.abs(m.b) < 0.01, `key ${i}: ${JSON.stringify(m)}`);
    }
    assert.ok(d.cartilage > 520, `costal cartilage is on the front (right) side: ${d.cartilage}`);
    if (i === 0) { assert.ok(d.air[0] > 446 && d.air[1] < 514, String(d.air)); assert.equal(d.blood, null); }
    else { assert.ok(d.blood[0] < 446 && d.blood[1] > 514, String(d.blood)); assert.equal(d.air, null); }
  }
  assert.deepEqual(errs, []);
  await ctx.close();
});
