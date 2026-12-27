// Per-kg dose calculator sheet as an instrument (text-renderer showInlineDoseCalc + drug-store). Real Chromium against docs/.
// Run: node --test scripts/dose-sheet-instrument.dom.test.mjs
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile, readdir } from 'node:fs/promises';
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

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
let server, base, browser, page;
before(async () => {
  server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url, 'http://x').pathname);
    if (p === '/blank.html') { rs.writeHead(200, { 'content-type': 'text/html' }); return rs.end('<!doctype html><body></body>'); }
    const f = normalize(join(DOCS, p));
    if (!f.startsWith(DOCS)) { rs.writeHead(403); return rs.end(); }
    try { const b = await readFile(f); rs.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream' }); rs.end(b); }
    catch { rs.writeHead(404); rs.end(); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ headless: true });
  page = await browser.newPage();
  await noLiveDb(page);
  await page.goto(base + 'blank.html');
  await page.evaluate(async (b) => { window.__al = await import(b + 'components/answer-lines.js'); }, base);
  await page.evaluate(() => { document.body.innerHTML = '<p id="host" class="card-summary card-answer"></p>'; });
});
after(async () => { await browser?.close(); server?.close(); });


const open = async () => {
  await page.evaluate(() => {
    const p = document.getElementById('host');
    p.textContent = 'Start insulin 0.1 U/kg/hr and titrate.';
    window.__al.setAnswerLines(p, { noDoseCalc: false });
  });
  await page.locator('#host button.answer-plate--calc').click();
  await page.waitForSelector('.dose-popup-panel');
};
const close = () => page.evaluate(() => document.querySelector('.dose-popup-close')?.click());

test('title is split into spans, text unchanged', async () => {
  await open();
  const r = await page.evaluate(() => ({
    t: document.querySelector('.dose-popup-title').textContent,
    dose: document.querySelector('.dose-popup-title .dose-popup-dose')?.textContent,
    kick: document.querySelector('.dose-popup-title .dose-popup-kick')?.textContent,
    type: document.querySelector('.dose-popup-close').getAttribute('type'),
  }));
  assert.equal(r.t, 'Dose: 0.1 units/kg/hr');
  assert.equal(r.dose, '0.1 units/kg/hr');
  assert.equal(r.kick, 'Dose:');
  assert.equal(r.type, 'button');
  await close();
});

test('80 kg: answer text unchanged, number+unit in one span; 5000 shows a note, still calculates', async () => {
  await open();
  const input = page.locator('.dose-popup-panel input.dose-calc-input').first();
  await input.fill('80');
  await page.locator('.dose-popup-panel button.dose-calc-go-btn').first().click();
  const v = page.locator('.dose-popup-panel .dose-calc-result-value');
  assert.equal(await v.textContent(), 'Give 8 units per hour');
  assert.equal(await v.locator('.dose-calc-result-num').textContent(), '8 units');
  assert.equal(await page.locator('.dose-calc-range-note').count(), 0);

  await input.fill('5000');
  assert.equal(await page.locator('.dose-calc-range-note').textContent(), "Outside this field's limits: 0.1 to 300 kg");
  await page.locator('.dose-popup-panel button.dose-calc-go-btn').first().click();
  assert.equal(await v.textContent(), 'Give 500 units per hour');
  await input.fill('80');
  assert.equal(await page.locator('.dose-calc-range-note').count(), 0);
  await close();
});

test('carried weight chip: tag "From earlier entry", then "In use" after tap', async () => {
  await page.evaluate(async (b) => {
    const m = await import(b + 'services/patient-context.js');
    m.setPatientContext({ weight: 72 });
  }, base);
  await open();
  const chip = page.locator('.dose-popup-panel .weight-carry-chip');
  assert.equal(await chip.locator('.weight-carry-chip__tag').textContent(), 'From earlier entry');
  assert.equal(await chip.locator('.weight-carry-chip__tag').isVisible(), true);
  await chip.click();
  assert.equal(await page.locator('.dose-popup-panel .weight-carry-chip__tag').textContent(), 'In use');
  assert.equal(await page.locator('.dose-popup-panel .weight-carry-chip--used').count(), 1);
  // The key sits above the weight field, and stays there after a Broselow round trip.
  const above = () => page.evaluate(() => {
    const c = document.querySelector('.dose-popup-panel .weight-carry-chip').getBoundingClientRect();
    const r = document.querySelector('.dose-popup-panel .dose-calc-input-row').getBoundingClientRect();
    return c.bottom <= r.top;
  });
  assert.equal(await above(), true);
  await page.click('.dose-popup-panel .dose-calc-mode-btn:has-text("Broselow")');
  await page.click('.dose-popup-panel .dose-calc-mode-btn:has-text("Enter Weight")');
  assert.equal(await above(), true);
  await close();
  await page.evaluate(() => sessionStorage.clear());
});

test('close removes the popup, and reopening leaves exactly one', async () => {
  await open();
  await close();
  assert.equal(await page.locator('.dose-popup-panel').count(), 0);
  await open();
  await open();
  assert.equal(await page.locator('.dose-popup-panel').count(), 1);
  await close();
  assert.equal(await page.locator('.dose-popup-panel').count(), 0);
});

test('age-group key clears a limits note left by the previous group', async () => {
  await open();
  await page.click('.dose-popup-panel .dose-calc-mode-btn:has-text("Age")');
  const keys = page.locator('.dose-popup-panel .dose-calc-bracket-btn');
  await keys.first().click();
  const age = page.locator('.dose-popup-panel input[aria-label="Patient age"]');
  await age.fill('999');
  assert.equal(await page.locator('.dose-popup-panel .dose-calc-range-note').count(), 1);
  await keys.nth(1).click();
  assert.equal(await page.locator('.dose-popup-panel .dose-calc-range-note').count(), 0);
  await close();
});
