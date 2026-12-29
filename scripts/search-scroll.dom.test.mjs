// Consult Search key on the sticky plate: opening search from a scrolled page must put the field and its first
// result below the plate, never behind it. Real Chromium against docs/. Run: node --test scripts/search-scroll.dom.test.mjs
// Proves: field top >= plate bottom, field is the topmost element at its centre, first result is on screen after typing,
// on Cards and Outline, at 390 and 320, on dka and a RAPID consult. Does not prove: iOS Safari keyboard / visual-viewport behaviour.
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

const SHOTS = process.env.SEARCH_SHOTS_DIR || '';
async function open(w, id) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 780 }, serviceWorkers: 'block', hasTouch: true, isMobile: true, deviceScaleFactor: SHOTS ? 2 : 1 });
  // Test this build's consult text, not the live database: a consult waits for that reply with no time limit, so one slow reply timed this test out.
  await ctx.route(/supabase\.co/, (r) => r.abort());
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage();
  await page.goto(base + 'app.html#/tree/' + id);
  await page.waitForSelector('.consult-flow-header', { timeout: 15000 });
  await page.waitForSelector('.decision-card--active', { timeout: 15000 });
  await page.waitForTimeout(500);
  return { ctx, page };
}
const probe = (page) => page.evaluate(() => {
  const input = document.querySelector('.consult-search__input'); const f = input.getBoundingClientRect();
  const hdr = document.querySelector('.consult-flow-header').getBoundingClientRect();
  const at = document.elementFromPoint(f.left + f.width / 2, f.top + f.height / 2);
  const r = document.querySelector('.consult-search__result-item'); const rr = r && r.getBoundingClientRect();
  return { inputTop: Math.round(f.top), hdrBottom: Math.round(hdr.bottom), onTop: at === input, resultTop: rr ? Math.round(rr.top) : null, resultBottom: rr ? Math.round(rr.bottom) : null, vh: innerHeight, main: Math.round(document.getElementById('main-content').scrollTop) };
});

const rows = [];
for (const w of [390, 320]) for (const id of ['dka', 'anaphylaxis']) for (const mode of ['cards', 'outline']) {
  for (const y of mode === 'cards' ? [30, 60, 120, 400] : [0]) {
    test(`search opens below the plate: ${id} @${w} ${mode}${mode === 'cards' ? ` scrolled ${y}px` : ''}`, async () => {
      const { ctx, page } = await open(w, id);
      try {
        if (mode === 'outline') { await page.tap('.layout-switch__key:nth-child(2)'); await page.waitForTimeout(600); }
        else { await page.evaluate((v) => { document.getElementById('main-content').scrollTop = v; }, y); await page.waitForTimeout(250); }
        const before = await page.evaluate(() => Math.round(document.getElementById('main-content').scrollTop));
        await page.tap('.consult-search__toggle'); await page.waitForTimeout(700);
        const a = await probe(page);
        await page.keyboard.type('epi', { delay: 30 }); await page.waitForTimeout(600);
        const z = await probe(page);
        if (SHOTS && ((y === 60 && id === 'dka' && w === 390) || (mode === 'outline' && id === 'dka' && w === 390))) await page.screenshot({ path: `${SHOTS}/${mode === 'outline' ? 'search-outline-dka-390' : 'search-scrolled60-dka-390'}.png` });
        rows.push({ id, w, mode, y, before, a, z });
        assert.ok(a.inputTop >= a.hdrBottom, `field top ${a.inputTop} is under the plate (bottom ${a.hdrBottom}); page was at ${before}`);
        assert.ok(a.onTop, 'the field is covered by something at its centre');
        assert.ok(z.inputTop >= z.hdrBottom && z.onTop, 'field still clear of the plate after typing');
        assert.ok(z.resultTop !== null, 'no result after typing');
        assert.ok(z.resultTop >= z.hdrBottom && z.resultTop < z.vh, `first result at ${z.resultTop} is hidden (plate bottom ${z.hdrBottom}, viewport ${z.vh})`);
      } finally { await ctx.close(); }
    });
  }
}
after(() => { if (process.env.SEARCH_TABLE) console.log(JSON.stringify(rows)); });
