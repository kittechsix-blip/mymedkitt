// Info pages as framed sheets on real Chromium against docs/ served locally. Run: node --test scripts/info-sheet.dom.test.mjs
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

async function open(hash, viewport = { width: 390, height: 780 }) {
  const ctx = await browser.newContext({ viewport, serviceWorkers: 'block' });
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html' + hash);
  await page.waitForSelector('.info-modal-overlay', { state: 'attached' });
  await page.waitForTimeout(300);
  return { page, ctx, errs };
}

test('sheet: overlay tagged, strip chips match headings in order, chip jumps below the header, hash unchanged', async () => {
  const hash = '#/info/sedation-options-use-cases';
  const { page, ctx, errs } = await open(hash);
  const r = await page.evaluate(() => {
    const o = document.querySelector('.info-modal-overlay');
    const heads = [...o.querySelectorAll('.info-modal-body > .info-page-section > .info-page-section-heading')].map((h) => h.textContent);
    const nav = o.querySelector('nav[aria-label="On this page"]');
    const chips = nav ? [...nav.querySelectorAll('button.info-sheet-toc__chip')].map((b) => b.textContent) : [];
    return { sheet: o.classList.contains('info-sheet'), heads, chips, navFirst: nav && nav === o.querySelector('.info-modal-body').firstElementChild };
  });
  assert.ok(r.sheet);
  assert.ok(r.chips.length >= 3);
  assert.deepEqual(r.chips, r.heads);
  const idx = r.chips.length - 1;
  await page.locator('.info-sheet-toc__chip').nth(idx).click();
  await page.waitForTimeout(200);
  const j = await page.evaluate((i) => {
    const o = document.querySelector('.info-modal-overlay');
    const s = [...o.querySelectorAll('.info-modal-body > .info-page-section')].filter((x) => x.querySelector(':scope > .info-page-section-heading'))[i];
    const hb = o.querySelector('.modal-header').getBoundingClientRect().bottom;
    return { top: s.getBoundingClientRect().top, hb, hash: location.hash };
  }, idx);
  assert.equal(j.hash, hash);
  assert.ok(j.top >= j.hb - 2 && j.top <= j.hb + 40, `section top ${j.top} vs header bottom ${j.hb}`);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('markers: lead characters stay in textContent, selectable and not aria-hidden', async () => {
  const { page, ctx } = await open('#/info/sedation-options-use-cases');
  const r = await page.evaluate(() => {
    const ps = [...document.querySelectorAll('.info-modal-overlay p.info-sheet-li')];
    return ps.map((p) => {
      const mk = p.querySelector(':scope > .info-sheet-mk');
      return { ok: !!mk && p.firstChild === mk && p.textContent.startsWith(mk.textContent) && /^\s*([-•–]|\d{1,2}[.)])\s+$/.test(mk.textContent), hidden: mk && mk.hasAttribute('aria-hidden'), us: mk && getComputedStyle(mk).userSelect };
    });
  });
  assert.ok(r.length > 0, 'page has no list lines');
  for (const m of r) { assert.ok(m.ok); assert.ok(!m.hidden); assert.notEqual(m.us, 'none'); }
  await ctx.close();
});

test('stop page: sheet tag but no strip', async () => {
  const { page, ctx, errs } = await open('#/info/ards-stop');
  const r = await page.evaluate(() => {
    const o = document.querySelector('.info-modal-overlay');
    return { sheet: o.classList.contains('info-sheet'), nav: !!o.querySelector('nav[aria-label="On this page"]'), items: o.querySelectorAll('.info-page-stop-item').length };
  });
  assert.ok(r.sheet);
  assert.ok(r.items > 0, 'not a stop page');
  assert.equal(r.nav, false);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('no horizontal scroll at 375 wide', async () => {
  const { page, ctx, errs } = await open('#/info/sedation-options-use-cases', { width: 375, height: 740 });
  const r = await page.evaluate(() => {
    const b = document.querySelector('.info-modal-body');
    return { doc: document.documentElement.scrollWidth - document.documentElement.clientWidth, body: b.scrollWidth - b.clientWidth };
  });
  assert.ok(r.doc <= 0 && r.body <= 0, JSON.stringify(r));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('two-digit numbered markers leave a clear gap before the text', async () => {
  const { page, ctx, errs } = await open('#/info/thorac-steps');
  const r = await page.evaluate(() => {
    const out = [];
    for (const mk of document.querySelectorAll('.info-sheet .info-sheet-mk--n')) {
      const t = mk.nextSibling; if (!t || t.nodeType !== 3 || !t.data.trim()) continue;
      const range = document.createRange(); range.setStart(t, 0); range.setEnd(t, 1);
      const w = document.createRange(); w.selectNodeContents(mk);
      out.push({ mk: mk.textContent.trim(), gap: range.getBoundingClientRect().left - w.getBoundingClientRect().right });
    }
    return out;
  });
  assert.ok(r.some((x) => /^\d\d/.test(x.mk)), 'thorac-steps should carry a two-digit marker: ' + JSON.stringify(r.map((x) => x.mk)));
  for (const x of r) assert.ok(x.gap >= 4, `marker ${x.mk} gap ${x.gap}`);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a jumped-to section flashes green over its paper', async () => {
  const { page, ctx, errs } = await open('#/info/sedation-options-use-cases');
  const chips = page.locator('.info-sheet-toc__chip');
  await chips.nth(1).click();
  await page.waitForTimeout(450); // .cite-highlight fades in over 0.3s
  const bg = await page.evaluate(() => {
    const s = document.querySelector('.info-modal-body > .info-page-section.cite-highlight');
    return s ? getComputedStyle(s).backgroundColor : null;
  });
  assert.equal(bg, 'rgba(34, 139, 34, 0.15)');
  assert.deepEqual(errs, []);
  await ctx.close();
});
