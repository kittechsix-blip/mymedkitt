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
assert.ok(chromium, 'playwright not found (install it, or set PLAYWRIGHT_PATH to a directory that has it)');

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
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ headless: true });
});
after(async () => { await browser?.close(); server?.close(); });

test('HOPE mobile sign, conversion, invalidation and recovery', async () => {
  const page = await browser.newPage({ viewport: {width: 360, height: 800}, hasTouch: true });
  await noLiveDb(page);
  await page.addInitScript(() => localStorage.setItem('medkitt-legal-acknowledged','true'));
  await page.goto(base+'app.html#/calculator/hypo-hope-score');
  const t = page.locator('#hope-core-temp');
  await t.waitFor();
  const press = name => page.getByRole('button',{name,exact:true}).tap();
  const sign = () => press('Toggle negative temperature');
  const score = () => page.locator('.calculator-score-display .calculator-score-number').first().textContent();
  const fields = page.locator('.calculator-form input[type=number]');
  for (const [i,v] of ['40','4','60'].entries()) await fields.nth(i).fill(v);
  await t.fill('25');
  const expected = await score();
  assert.match(expected,/\d+%/);
  for(let i=0;i<3;i++){
    await press('°F');
    assert.equal(await t.inputValue(),'77');
    assert.equal(await score(),expected);
    await press('°C');
    assert.equal(await t.inputValue(),'25');
  }
  await t.fill('');
  await sign();
  await page.keyboard.insertText('5');
  assert.equal(await t.inputValue(),'-5');
  assert.doesNotMatch(await score(),/%/);
  assert.match(await page.locator('#hope-temp-hint').textContent(),/23°F/);
  await press('°F');
  assert.equal(await t.inputValue(),'23');
  assert.doesNotMatch(await score(),/%/);
  await press('°C');
  await sign();
  assert.equal(await t.inputValue(),'5');
  await t.fill('25,5');
  await press('°F');
  assert.equal(await t.inputValue(),'77.9');
  if(process.env.HOPE_SCREEN) {
    await t.evaluate(el=>el.scrollIntoView({block:'center'}));
    await page.screenshot({path:process.env.HOPE_SCREEN});
  }
  for(const raw of ['32','95','-5','77x','', '−2.5']) {
    await t.fill(raw);
    assert.doesNotMatch(await score(),/%/);
  }
  await t.fill('77');
  assert.equal(await score(),expected);
  assert.equal(await fields.first().inputValue(),'40');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.close();
});
