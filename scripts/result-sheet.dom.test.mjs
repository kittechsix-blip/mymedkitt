// Sectioned result sheet (k10): components/result-sheet.js on real Chromium against docs/. Run: node --test scripts/result-sheet.dom.test.mjs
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

const LS = () => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); };

async function open(id, width = 390) {
  const ctx = await browser.newContext({ viewport: { width, height: 800 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(LS);
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/calculator/' + id);
  await page.waitForSelector('.calculator-description');
  await page.waitForTimeout(300);
  return { ctx, page, errs };
}


const snap = (page) => page.evaluate(() => {
  const r = document.querySelector('.calculator-result-risk');
  const labeled = [...r.querySelectorAll(':scope > p.result-sheet__field')];
  const s = labeled[0]?.querySelector('strong');
  return {
    sheet: r.classList.contains('result-sheet'), n: labeled.length,
    headings: r.querySelectorAll(':scope > p.result-sheet__heading').length,
    // every heading is a standalone label; every field starts with a strong ending in ':'
    headingsStandalone: [...r.querySelectorAll(':scope > p.result-sheet__heading')].every((p) => p.childNodes.length === 1),
    fieldsLabeled: labeled.every((p) => p.firstChild.tagName === 'STRONG' && p.firstChild.textContent.trimEnd().endsWith(':')),
    strongDisplay: s && getComputedStyle(s).display, strongTransform: s && getComputedStyle(s).textTransform,
    text: r.textContent, onlyP: [...r.children].every((c) => c.tagName === 'P'),
    tags: [...new Set([...r.querySelectorAll('*')].map((e) => e.tagName))].sort().join(','),
    title: r.querySelector(':scope > p:first-child')?.className,
  };
});

test('hypo-rewarming: result is a sectioned sheet, nothing added', async () => {
  const { ctx, page, errs } = await open('hypo-rewarming');
  const a = await snap(page);
  assert.ok(a.sheet, 'result-sheet on risk');
  assert.ok(a.n >= 2, 'fields ' + a.n);
  assert.ok(a.headings >= 1, 'a standalone heading exists');
  assert.ok(a.headingsStandalone && a.fieldsLabeled);
  assert.equal(a.strongDisplay, 'inline');
  assert.equal(a.strongTransform, 'none');
  assert.equal(a.title, '', 'unlabeled title paragraph untouched');
  assert.ok(a.onlyP);
  assert.ok(/^MILD HYPOTHERMIA/.test(a.text) && a.text.includes('Rate: 0.5-2°C/hour'), a.text.slice(0, 80));
  assert.ok(await page.locator('.calculator-copy-btn').count() >= 1, 'copy button kept');
  // classes add no markup beyond p/strong (and links/breaks the source already had)
  assert.ok(a.tags.split(',').every((t) => ['P', 'STRONG', 'A', 'BR', 'EM'].includes(t)), a.tags);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('hypo-rewarming: changing a select re-renders sections, still marked', async () => {
  const { ctx, page } = await open('hypo-rewarming');
  const before = await snap(page);
  await page.locator('select.calculator-select-input').first().selectOption('2');
  await page.waitForTimeout(300);
  const after = await snap(page);
  assert.notEqual(after.text, before.text, 'result changed');
  assert.ok(after.sheet && after.n >= 2 && after.fieldsLabeled && after.onlyP);
  await ctx.close();
});

test('a calculator with a number field does not get result-sheet', async () => {
  const { ctx, page } = await open('map-calculator');
  const inputs = page.locator('.calculator-form input[type="number"], .calculator-form input[inputmode]');
  await inputs.nth(0).fill('120'); await inputs.nth(1).fill('80');
  await page.waitForTimeout(300);
  assert.equal(await page.locator('.calculator-result-risk').count(), 1);
  assert.equal(await page.locator('.result-sheet, .result-sheet__field').count(), 0);
  await ctx.close();
});

test('markResultSheet rule: number field, non-paragraph child, and the labelled-only marking', async () => {
  const { ctx, page } = await open('hypo-rewarming');
  const r = await page.evaluate(async () => {
    const { markResultSheet } = await import('./components/result-sheet.js');
    const make = (extra = '') => { const d = document.createElement('div'); d.innerHTML = '<p><strong>TITLE</strong></p><p><strong>A:</strong> x</p><p><strong>B:</strong></p>' + extra; return d; };
    const num = make(); const tbl = make('<table></table>'); const ok = make(); const one = document.createElement('div');
    one.innerHTML = '<p><strong>A:</strong> x</p><p>plain</p>';
    return {
      num: markResultSheet(num, [{ type: 'select' }, { type: 'number' }]) || num.className.includes('result-sheet'),
      tbl: markResultSheet(tbl, [{ type: 'select' }]),
      one: markResultSheet(one, [{ type: 'toggle' }]),
      empty: markResultSheet(make(), []),
      ok: markResultSheet(ok, [{ type: 'select' }, { type: 'toggle' }]),
      okClasses: [...ok.children].map((p) => p.className),
    };
  });
  assert.equal(r.num, false); assert.equal(r.tbl, false); assert.equal(r.one, false); assert.equal(r.empty, false);
  assert.equal(r.ok, true);
  assert.deepEqual(r.okClasses, ['', 'result-sheet__field', 'result-sheet__field result-sheet__heading']);
  await ctx.close();
});
