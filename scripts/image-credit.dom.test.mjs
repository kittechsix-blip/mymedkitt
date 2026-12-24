// Image source and license links plus the clinical note (real Chromium against docs/). Run: node --test scripts/image-credit.dom.test.mjs
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { nodeRowFromDecisionNode } from './node-row.mjs';
import { BRUGADA_SYNDROME_NODES } from '../docs/data/trees/brugada-syndrome.js';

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

const NOTE = 'On this tracing, leads V5 and V6 are V1 and V2 recorded one rib space higher. These are not lateral changes.';

test('the Supabase row keeps the note and both links', () => {
  const row = nodeRowFromDecisionNode(BRUGADA_SYNDROME_NODES.find(n => n.id === 'brugada-ecg-patterns'), 'brugada-syndrome', 0);
  for (const i of [0, 1]) {
    assert.equal(row.images[i].note, NOTE);
    assert.match(row.images[i].sourceUrl, new RegExp(`^https://commons\\.wikimedia\\.org/wiki/File:Brugada_syndrome_type${i + 1}_`));
    assert.equal(row.images[i].licenseUrl, 'https://creativecommons.org/licenses/by-sa/3.0/');
  }
});

test('card and full-size view show the note and links; other images are unchanged', async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block', hasTouch: true, isMobile: true });
  await ctx.route(/supabase\.co/, r => r.abort()); // test this build's data, not the live rows
  await ctx.addInitScript(() => {
    localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true');
  });
  const page = await ctx.newPage();
  await page.goto(base + 'app.html#/tree/brugada-syndrome/node/brugada-ecg-patterns');
  await page.waitForSelector('.wizard-image-figure .image-credit-link');
  const figs = await page.$$eval('.wizard-image-figure', fs => fs.map(f => ({
    note: f.querySelector('.image-note')?.textContent ?? null,
    children: f.querySelector('figcaption').children.length,
    links: [...f.querySelectorAll('a')].map(a => ({ href: a.href, target: a.target, rel: a.rel, label: a.getAttribute('aria-label'), h: a.getBoundingClientRect().height, w: a.getBoundingClientRect().width })),
  })));
  assert.equal(figs.length, 3);
  for (const f of figs.slice(0, 2)) {
    assert.equal(f.note, NOTE);
    assert.equal(f.links.length, 2);
    for (const l of f.links) {
      assert.equal(l.target, '_blank'); assert.equal(l.rel, 'noopener noreferrer');
      assert.match(l.label, /for image: .*\(opens in a new tab\)$/);
      assert.ok(l.h >= 44 && l.w >= 44, `target ${l.w}x${l.h}`);
    }
  }
  assert.deepEqual(figs[2], { note: null, children: 0, links: [] });
  await page.locator('img.wizard-image').first().tap();
  const viewer = page.locator('.figure-viewer-caption');
  await viewer.waitFor();
  assert.equal(await viewer.locator('.image-note').textContent(), NOTE);
  assert.equal(await viewer.locator('a').count(), 2);
  for (const want of ['Source page', 'License terms']) {
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.textContent), want);
  }
  await ctx.close();
});

test('a link that is not https is refused', async () => {
  const page = await browser.newPage();
  await page.route(/supabase\.co/, r => r.abort());
  await page.goto(base + 'app.html');
  const out = await page.evaluate(async () => {
    const m = await import('/components/image-credit.js');
    return ['javascript:alert(1)', 'http://example.org/', 'data:text/html,x', '//example.org/', '/relative', 'https://', 7].map(bad => {
      const el = document.createElement('figcaption');
      m.fillImageCaption(el, '<b>c</b>', { sourceUrl: bad, licenseUrl: bad }, 'x');
      return { bad: String(bad), links: el.querySelectorAll('a').length, markup: el.querySelectorAll('b').length, has: m.hasImageCredit({ sourceUrl: bad }) };
    });
  });
  for (const r of out) assert.deepEqual([r.links, r.markup, r.has], [0, 0, false], r.bad);
  await page.close();
});

test('a picture opened from a text link shows its caption and links', async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block' });
  await ctx.route(/supabase\.co/, r => r.abort());
  const page = await ctx.newPage();
  await page.goto(base + 'app.html');
  const open = (id, text) => page.evaluate(async ([id, text]) => {
    const { handleInlineLinkClick } = await import('/components/text-renderer.js');
    document.querySelector('.image-lightbox-overlay')?.remove();
    const b = document.createElement('button');
    b.setAttribute('data-link-type', 'image'); b.setAttribute('data-link-id', id); b.textContent = text;
    handleInlineLinkClick({ target: b, preventDefault() {}, stopPropagation() {} });
    const c = document.querySelector('.image-lightbox-caption');
    return { text: c.querySelector('.image-credit-text')?.textContent ?? c.textContent, links: [...c.querySelectorAll('a')].map(a => a.href) };
  }, [id, text]);
  assert.deepEqual(await open('ugib/egd-endoscopy.jpg', 'link words'), {
    text: 'Duodenal ulcer with visible vessel (Forrest IIa). Jmarchn, Wikimedia Commons, CC BY-SA 3.0.',
    links: ['https://commons.wikimedia.org/wiki/File:Duodenal_ulcer.jpg', 'https://creativecommons.org/licenses/by-sa/3.0/'],
  });
  assert.deepEqual(await open('ugib/blakemore-placement.svg', 'link words'), { text: 'link words', links: [] });
  await ctx.close();
});
