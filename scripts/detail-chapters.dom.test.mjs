// More Details as chapters: markChapters on real Chromium against docs/ served locally.
// Text is unchanged, steps keep their rail spacing, a second run is a no-op. Run: node --test scripts/detail-chapters.dom.test.mjs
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

async function open(hash, viewport = { width: 390, height: 780 }) {
  const ctx = await browser.newContext({ viewport, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html' + hash); await page.waitForSelector(hash === '#/' ? 'body' : 'details.card-accordion', { state: 'attached' });
  return { page, ctx, errs };
}

test('markChapters: classes only, text unchanged, steps untouched, idempotent', async () => {
  const { page, ctx } = await open('#/');
  const r = await page.evaluate(async () => {
    const { markChapters } = await import('./components/detail-chapters.js');
    const c = document.createElement('div'); c.className = 'card-accordion__content';
    c.innerHTML = ['<p><strong>Dosing:</strong></p>', '<p><strong>Option A:</strong></p>', '<p>• first <strong>0.1 U/kg</strong></p>', '<p>- second</p>',
      '<p><strong>Timing:</strong> Usually 12-24 hours</p>', '<p>Give <strong>Dosing:</strong> twice</p>', '<p data-step="1">1. a step</p>', '<p><strong>Do NOT stop insulin.</strong></p>'].join('');
    const before = c.textContent; markChapters(c); const html1 = c.innerHTML; markChapters(c);
    const cls = [...c.children].map((p) => p.className);
    return { before, after: c.textContent, same: html1 === c.innerHTML, cls, mk: c.querySelectorAll('.chap-mk[aria-hidden="true"]').length };
  });
  assert.equal(r.after, r.before);
  assert.ok(r.same, 'second run changed the DOM');
  assert.deepEqual(r.cls, ['chap-h', 'chap-h2', 'chap-li', 'chap-li', 'chap-kv', '', '', '']);
  assert.equal(r.mk, 2);
  await ctx.close();
});

test('More Details on a real card: chapters set, step rail spacing unchanged', async () => {
  const { page, ctx, errs } = await open('#/tree/acute-agitation/node/agit-deescalate');
  const r = await page.evaluate(() => {
    const c = document.querySelector('details.card-accordion .card-accordion__content');
    const steps = [...c.querySelectorAll(':scope > p[data-step]')];
    const m = () => steps.map((p) => getComputedStyle(p).marginBottom).join();
    const withCh = m(); c.removeAttribute('data-chapters'); const without = m(); c.setAttribute('data-chapters', '');
    return { marked: c.hasAttribute('data-chapters'), steps: steps.length, withCh, without, stepCls: steps.filter((p) => /chap-/.test(p.className)).length };
  });
  assert.ok(r.marked);
  assert.ok(r.steps > 0, 'card has no step run; pick another');
  assert.equal(r.withCh, r.without);
  assert.equal(r.stepCls, 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});
