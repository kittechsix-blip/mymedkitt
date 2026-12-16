// IU/kg doses open the calculator with the right rows and maximums. Real Chromium against docs/.
// Run: node --test scripts/iu-dose-keys.dom.test.mjs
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
for (const from of [null, '/Users/kittechsix/Developer/myMedKitt/package.json']) {
  try { ({ chromium } = from ? createRequire(from)('playwright') : req('playwright')); break; } catch { /* next */ }
}
assert.ok(chromium, 'playwright not found');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
let server, base, browser;
before(async () => {
  server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url, 'http://x').pathname);
    const f = normalize(join(DOCS, p));
    if (p === '/sw.js' || !f.startsWith(DOCS)) { rs.writeHead(404); return rs.end(); }
    try { const b = await readFile(f); rs.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream' }); rs.end(b); }
    catch { rs.writeHead(404); rs.end(); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ headless: true });
});
after(async () => { await browser?.close(); server?.close(); });

async function open(route) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block' });
  await ctx.route((u) => u.hostname !== '127.0.0.1', (r) => r.abort());
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); page.errs = []; page.on('pageerror', (e) => page.errs.push(String(e)));
  await page.goto(base + 'app.html#' + route);
  return { ctx, page };
}
async function rowsAt(scope, kg) {
  await scope.locator('.dose-calc-input').first().fill(String(kg));
  await scope.locator('.dose-calc-go-btn').first().click();
  return (await scope.locator('.dose-calc-result-row').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').replace(/,/g, ''));
}

// [tree, node, text on the key, index among keys with that text, weight, what each row must contain]
const CASES = [
  ['ich', 'ich-xa-rev', '50 IU/kg', 0, 80, [/4000 IU/]],
  ['ich', 'ich-xa-rev', '50 IU/kg', 0, 120, [/5000 IU/]],
  ['ich', 'ich-warfarin-rev', '25-50 IU/kg', 0, 120, [/INR 2.*2500 IU/, /INR 4.*3500 IU/, /INR >6.*5000 IU/]],
  ['ich', 'ich-dabi-rev', '50 IU/kg', 0, 120, [/PCC.*5000 IU/]],
  ['ich', 'ich-dabi-rev', '50 IU/kg', 1, 120, [/FEIBA.*6000 IU/]],
  ['blood-transfusions', 'bt-pcc', '35 IU/kg', 0, 80, [/2800 IU/]],
  ['teg', 'teg-tx-factors', '25\u201350 IU/kg', 0, 120, [/Low end.*3000 IU/, /High end.*5000 IU/]],
  ['rabies', 'rabies-full-pep', '20 IU/kg', 0, 70, [/1400 IU/]],
  ['mammalian-bite', 'mb-rabies-pep', '20 IU/kg', 0, 12.5, [/250 IU/]],
  ['calcium-disorders', 'ca-hyper-severe', '4 IU/kg', 0, 70, [/280 IU/]],
];
test('consult keys give the right dose, capped', async () => {
  for (const [tree, node, text, nth, kg, want] of CASES) {
    const { ctx, page } = await open(`/tree/${tree}/node/${node}`);
    const key = page.locator('button.dose-calc-link').filter({ hasText: new RegExp('^' + text + '$') }).nth(nth);
    await key.waitFor({ state: 'attached', timeout: 8000 }).catch(() => assert.fail(`${node}: no key ${text} #${nth}`));
    await key.evaluate((b) => { for (let d = b.closest('details'); d; d = d.parentElement?.closest('details')) d.open = true; });
    await key.evaluate((b) => b.click());
    const rows = await rowsAt(page.locator('.dose-popup-panel'), kg);
    assert.equal(rows.length, want.length, `${node}: ${JSON.stringify(rows)}`);
    want.forEach((re, i) => assert.match(rows[i], re, node));
    assert.deepEqual(page.errs, [], node);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), node + ' sideways scroll');
    await ctx.close();
  }
});

test('a conversion factor and a do-not-exceed limit are not keys', async () => {
  let o = await open('/tree/hemophilia/node/hemo-fviii-dosing');
  await o.page.getByText('raises level').first().waitFor({ state: 'attached' });
  assert.equal(await o.page.locator('.dose-calc-link', { hasText: 'IU/kg' }).count(), 0); await o.ctx.close();
  o = await open('/tree/rabies/node/rabies-full-pep');
  const line = o.page.locator('p', { hasText: 'Do NOT exceed' }).first(); await line.waitFor({ state: 'attached' });
  assert.equal(await line.locator('.dose-calc-link').count(), 0); await o.ctx.close();
});

test('drug windows: RIG and tiered PCC open their own calculator', async () => {
  for (const [id, text, kg, want] of [
    ['rabies-rig', '20 IU/kg', 70, [/1400 IU/]],
    ['pcc-4factor', '35 IU/kg', 120, [/INR 2.*2500 IU/, /INR 4.*3500 IU/, /INR >6.*5000 IU/]],
  ]) {
    const { ctx, page } = await open('/drugs');
    await page.waitForSelector('.drug-formulary .tree-card');
    await page.evaluate(async (i) => { (await import('/components/drug-store.js')).showDrugModal(i); }, id);
    const card = page.locator('.info-page-drug-dose, [data-indication]').filter({ has: page.getByRole('button', { name: `Calculate ${text} dose`, exact: true }) }).first();
    await card.getByRole('button', { name: `Calculate ${text} dose`, exact: true }).first().click();
    const rows = await rowsAt(card, kg);
    assert.equal(rows.length, want.length, JSON.stringify(rows)); want.forEach((re, i) => assert.match(rows[i], re, id));
    await ctx.close();
  }
});
