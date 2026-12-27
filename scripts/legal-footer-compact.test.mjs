// Legal footer: one running paragraph (same words, short), 44px link hit areas, and on a consult it sits above the tool rail.
// Real Chromium against docs/ served locally. Run: node --test scripts/legal-footer-compact.test.mjs
// playwright resolves from node_modules, PLAYWRIGHT_PATH, or the main checkout's install.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile, mkdir } from 'node:fs/promises';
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


const APP = await readFile(join(DOCS, 'app.html'), 'utf8');
const footerHtml = APP.match(/<footer class="legal-footer">([\s\S]*?)<\/footer>/)[1];
const decode = s => s.replace(/&amp;/g, '&');
const expectedText = decode(footerHtml.replace(/<[^>]+>/g, '')); // textContent of the original markup

async function open() {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await noLiveDb(ctx);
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
  return { ctx, page, errors };
}

test('legal footer: compact on Home, above the rail on a consult, rail height published then removed', async () => {
  const { ctx, page, errors } = await open();
  await page.evaluate(() => { location.hash = '#/'; });
  await page.waitForTimeout(400);
  const home = await page.evaluate(() => {
    const f = document.querySelector('footer.legal-footer');
    return {
      text: f.textContent,
      h: f.getBoundingClientRect().height,
      links: Array.from(f.querySelectorAll('a')).map(a => a.getBoundingClientRect().height),
      hscroll: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });
  console.log('home footer height', home.h, 'link heights', home.links);
  const { dataVersion } = JSON.parse(/__MK_RELEASE = (\{.*\});/.exec(await readFile(join(DOCS, 'bundle/start.js'), 'utf8'))[1]);
  assert.equal(home.text, expectedText.replace('Terms of Service', 'Terms of Service · Build ' + dataVersion), 'every word kept and active build shown');
  assert.ok(home.h <= 60, `footer height ${home.h} <= 60`);
  assert.equal(home.links.length, 2);
  for (const h of home.links) assert.ok(h >= 44, `link hit box ${h} >= 44`);
  assert.equal(home.hscroll, 0, 'no horizontal scroll');
  assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue('--rail-h')), '', 'no rail height on Home');

  await page.evaluate(() => { location.hash = '#/tree/dka'; });
  await page.waitForSelector('.contextual-toolbar');
  await page.waitForTimeout(500);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(300);
  const c = await page.evaluate(() => {
    const f = document.querySelector('footer.legal-footer');
    const rail = document.querySelector('body > .contextual-toolbar').getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(f);
    const lines = Array.from(range.getClientRects()).filter(r => r.width > 0 && r.height > 0);
    const linkRects = Array.from(f.querySelectorAll('a')).map(a => { const r = document.createRange(); r.selectNodeContents(a); return r.getBoundingClientRect(); });
    return {
      prop: document.documentElement.style.getPropertyValue('--rail-h'),
      railH: rail.height, railTop: rail.top,
      maxBottom: Math.max(...lines.map(r => r.bottom)),
      linkBottoms: linkRects.map(r => r.bottom),
      n: lines.length,
    };
  });
  assert.equal(c.prop, Math.round(c.railH) + 'px', '--rail-h equals the rail height');
  assert.ok(c.n > 0);
  assert.ok(c.maxBottom <= c.railTop + 0.5, `footer text bottom ${c.maxBottom} <= rail top ${c.railTop}`);
  for (const b of c.linkBottoms) assert.ok(b <= c.railTop + 0.5, `link bottom ${b} <= rail top ${c.railTop}`);

  await page.evaluate(() => { location.hash = '#/'; });
  await page.waitForTimeout(600);
  assert.equal(await page.locator('body > .contextual-toolbar').count(), 0);
  assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue('--rail-h')), '', '--rail-h removed after leaving the consult');
  assert.deepEqual(errors, []);
  await ctx.close();
});

for (const [w, minHit] of [[320, 44], [390, 44], [1280, 0]]) {
  test(`Home at ${w}: no vertical scroll, link boxes inside the footer${minHit ? ', hit boxes >= 44px' : ''}`, async () => {
    const { ctx, page, errors } = await open();
    await page.setViewportSize({ width: w, height: 780 });
    await page.evaluate(() => { location.hash = '#/'; });
    await page.waitForTimeout(500);
    const m = await page.evaluate(() => {
      const f = document.querySelector('footer.legal-footer').getBoundingClientRect();
      return {
        sh: document.documentElement.scrollHeight, ih: innerHeight,
        links: Array.from(document.querySelectorAll('footer.legal-footer a')).map(a => { const r = a.getBoundingClientRect(); return { h: r.height, inside: r.top >= f.top - 0.01 && r.bottom <= f.bottom + 0.01 }; }),
      };
    });
    assert.ok(m.sh <= m.ih, `scrollHeight ${m.sh} <= innerHeight ${m.ih}`);
    assert.equal(m.links.length, 2);
    for (const l of m.links) {
      assert.ok(l.inside, 'link box lies within the footer');
      if (minHit) assert.ok(l.h >= minHit - 0.01, `link hit box ${l.h} >= ${minHit}`);
    }
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}
