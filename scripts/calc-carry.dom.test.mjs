// Calculators and the drug window arrive filled (real Chromium against docs/). Run: node --test scripts/calc-carry.dom.test.mjs
// A calculator opened FROM a consult takes that consult's typed numbers ("From this consult" + Clear); with no consult it is today's screen.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { noLiveDb } from './lib/no-live-db.mjs';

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
    // deploy copies src/views/style.css to docs/style.css verbatim; serve the source so this test sees current CSS before a deploy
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

const PC_KEY = 'medkitt-patient-context';
const PENDING_KEY = 'mymedkitt_facts_pending';
const SLOTS_KEY = 'mymedkitt_open_consults';
const fact = (value, unit, at, extra = {}) => ({ value, unit, at, source: 'typed', ...extra });
/** An open potassium consult that has an answer (so it is never discarded) holding these facts, typed 5 minutes ago. */
function seedDoc(facts) {
  const t = Date.now();
  const slot = { id: 'cseed00t07', colour: 0, touchedAt: t, session: { treeId: 'potassium', currentNodeId: 'k-hyper-ecg', history: ['k-start'], answers: { 'k-start': 'Hyperkalemia (K+ > 5.5 mEq/L)' }, startedAt: t - 30000 }, startNodeId: 'k-start', title: 'Potassium Disorders', waitingOn: 'Check ECG Immediately', lastQuestion: 'Potassium Level', lastAnswer: 'Hyperkalemia (K+ > 5.5 mEq/L)' };
  if (facts) slot.facts = facts;
  return { v: 1, slots: [slot], closed: [] };
}
const at5 = () => Date.now() - 5 * 60000;

async function home({ doc, pc } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block', hasTouch: true, isMobile: true });
  await noLiveDb(ctx);
  await ctx.addInitScript((d) => {
    if (sessionStorage.getItem('test-seeded')) return;
    sessionStorage.setItem('test-seeded', '1');
    localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true');
    if (d) localStorage.setItem('mymedkitt_open_consults', JSON.stringify(d));
  }, doc ?? null);
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !/Service worker registration failed|sw\.js/.test(m.text())) errs.push(m.text()); });
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('.dashboard-hero-search__input');
  await page.waitForTimeout(1500);
  if (pc) await page.evaluate(([k, w]) => sessionStorage.setItem(k, JSON.stringify({ weight: w, updatedAt: Date.now(), stamps: { weight: Date.now() } })), [PC_KEY, pc]);
  return { ctx, page, errs };
}
async function resume(page) {
  await page.locator('.open-consult-row').first().click();
  await page.waitForSelector('.consult-flow-header');
  await page.waitForTimeout(500);
}
const toCalc = async (page, id) => {
  await page.evaluate((h) => { location.hash = h; }, '#/calculator/' + id);
  await page.waitForSelector('.calculator-header');
  await page.waitForTimeout(250);
};
const pcRaw = (page) => page.evaluate((k) => sessionStorage.getItem(k), PC_KEY);
const pendingFacts = (page) => page.evaluate((k) => { const p = JSON.parse(sessionStorage.getItem(k) || 'null'); return p ? p.facts : null; }, PENDING_KEY);
const slotFacts = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || '{"slots":[]}').slots[0]?.facts ?? {}, SLOTS_KEY);
const events = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('kittmd_events') || '[]').map((e) => e.type));
const stripKeys = (page) => page.locator('.patient-strip__val').allTextContents();
const calcState = (page) => page.evaluate(() => {
  const d = document.getElementById('calc-score-display');
  const plate = document.querySelector('.calc-carry-plate');
  return {
    inputs: [...document.querySelectorAll('.calculator-number-input')].map((i) => i.value),
    consultCaps: [...document.querySelectorAll('.carry-caption--consult')].map((c) => c.firstElementChild.textContent),
    earlierCaps: [...document.querySelectorAll('.carry-caption:not(.carry-caption--consult)')].map((c) => c.firstElementChild.textContent),
    plateHead: plate ? plate.querySelector('.calc-carry-plate__head').textContent : null,
    plateCells: plate ? [...plate.querySelectorAll('.calc-carry-plate__cell')].map((c) => [c.firstElementChild.textContent, c.lastElementChild.textContent]) : [],
    plateBeforeDisplay: plate ? plate.nextElementSibling === d : null,
    plateCount: document.querySelectorAll('.calc-carry-plate').length,
    score: d ? (d.querySelector('.calculator-score-number')?.textContent ?? '') : null,
    touched: d ? d.dataset.touched : null,
    displayHtml: d ? d.outerHTML : null,
    nextSteps: document.querySelectorAll('.calculator-next-steps').length,
    bodyText: document.body.innerText,
  };
});

test('(a) real path: a Home search, the consult, NAC Dosing: weight 80 from this consult, never the 62 of another patient', async () => {
  const { ctx, page, errs } = await home({ pc: 62 });
  const before62 = await pcRaw(page);
  assert.ok(before62.includes('62'));
  await page.fill('.dashboard-hero-search__input', '68yo male 80kg acetaminophen overdose');
  await page.waitForTimeout(900);
  await page.locator('.dashboard-hero-search__result').first().tap();
  await page.waitForSelector('.consult-flow-header');
  await page.waitForTimeout(800);
  assert.deepEqual(await stripKeys(page), ['68 y', 'M', '80 kg']);
  await page.locator('button', { hasText: 'NAC Dosing' }).last().tap(); // the consult's own tool key
  await page.waitForSelector('.calculator-form');
  await page.waitForTimeout(500);
  let s = await calcState(page);
  assert.equal(page.url().split('#')[1], '/calculator/nac-dosing');
  assert.deepEqual(s.inputs, ['80']);
  assert.deepEqual(s.consultCaps, ['From this consult']);
  assert.deepEqual(s.earlierCaps, []); assert.ok(!/From earlier entry/.test(s.bodyText));
  assert.equal(s.plateHead, 'From this consult'); assert.deepEqual(s.plateCells, [['Patient Weight', '80 kg']]); assert.equal(s.plateBeforeDisplay, true);
  assert.ok(/80 kg/.test(s.displayHtml) && s.score && !/^--/.test(s.score), 'the calculator\'s own answer is showing: ' + s.score);
  assert.equal(s.touched, undefined, 'band untouched'); assert.equal(s.nextSteps, 0);
  assert.equal(await pcRaw(page), before62, 'patient-context untouched');
  assert.ok(!(await events(page)).includes('calc_submit'), 'filling is not a use');
  // typing 90: the consult's weight changes (source field), patient-context does not
  await page.locator('.calculator-number-input').fill('90');
  await page.locator('.calculator-number-input').blur();
  assert.equal((await pendingFacts(page)).weight.value, 90); assert.equal((await pendingFacts(page)).weight.source, 'field'); assert.equal((await pendingFacts(page)).weight.unit, 'kg');
  assert.equal(await pcRaw(page), before62);
  s = await calcState(page);
  assert.deepEqual(s.consultCaps, []); assert.equal(s.plateCount, 0, 'typed over: no caption, no plate');
  assert.ok((await events(page)).includes('calc_submit'), 'a real touch logs as today');
  // Back: the consult, with the new weight; reopening still fills
  await page.goBack();
  await page.waitForSelector('.consult-flow-header');
  await page.waitForTimeout(800);
  assert.deepEqual(await stripKeys(page), ['68 y', 'M', '90 kg']);
  await page.locator('button', { hasText: 'NAC Dosing' }).last().tap();
  await page.waitForSelector('.calculator-form');
  await page.waitForTimeout(500);
  s = await calcState(page);
  assert.deepEqual(s.inputs, ['90']); assert.deepEqual(s.consultCaps, ['From this consult']);
  // Clear: the box is empty and the consult no longer has a weight
  await page.locator('.carry-caption--consult .carry-caption__clear').tap();
  s = await calcState(page);
  assert.deepEqual(s.inputs, ['']); assert.deepEqual(s.consultCaps, []); assert.equal(s.plateCount, 0);
  assert.equal((await pendingFacts(page)).weight, undefined); assert.equal((await pendingFacts(page)).age.value, 68);
  assert.equal(await pcRaw(page), before62);
  await page.goBack();
  await page.waitForSelector('.consult-flow-header');
  await page.waitForTimeout(800);
  assert.deepEqual(await stripKeys(page), ['68 y', 'M']);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('(b) shock index from a consult with hr 118 and sbp 86: both boxes filled, the plate lists both, the answer 1.37 is showing', async () => {
  const { ctx, page, errs } = await home({ doc: seedDoc({ hr: fact(118, '/min', at5()), sbp: fact(86, 'mmHg', at5()) }) });
  await resume(page);
  await toCalc(page, 'shock-index');
  let s = await calcState(page);
  assert.deepEqual(s.inputs, ['118', '86']);
  assert.deepEqual(s.consultCaps, ['From this consult', 'From this consult']);
  assert.equal(s.plateHead, 'From this consult');
  assert.deepEqual(s.plateCells, [['Heart Rate', '118 bpm'], ['Systolic Blood Pressure', '86 mmHg']]);
  assert.equal(s.plateBeforeDisplay, true); assert.equal(s.plateCount, 1);
  assert.equal(s.score, '1.37'); assert.equal(s.touched, undefined); assert.equal(s.nextSteps, 0);
  assert.ok(!(await events(page)).includes('calc_submit'));
  // geometry: Clear keys are 44 px, a value is never split from its unit
  for (const sel of ['.calc-carry-plate__clear', '.carry-caption--consult .carry-caption__clear']) {
    assert.ok((await page.locator(sel).first().boundingBox()).height >= 44, sel);
  }
  const v = await page.locator('.calc-carry-plate__v').first().evaluate((e) => ({ ws: getComputedStyle(e).whiteSpace, h: e.getBoundingClientRect().height, lh: parseFloat(getComputedStyle(e).lineHeight) }));
  assert.equal(v.ws, 'nowrap'); assert.ok(v.h < v.lh * 1.6, 'one line');
  assert.equal(await page.locator('.calc-carry-plate__clear').getAttribute('aria-label'), 'Clear every number carried from this consult');
  assert.equal(await page.locator('.carry-caption--consult .carry-caption__clear').first().getAttribute('aria-label'), 'Clear Heart Rate from this consult');
  // one box Clear: that box and that fact only; the plate keeps the other line
  await page.locator('.carry-caption--consult .carry-caption__clear').first().tap();
  s = await calcState(page);
  assert.deepEqual(s.inputs, ['', '86']); assert.deepEqual(s.plateCells, [['Systolic Blood Pressure', '86 mmHg']]);
  assert.equal((await slotFacts(page)).hr, undefined); assert.equal((await slotFacts(page)).sbp.value, 86);
  assert.equal(s.touched, '1', 'Clear is a touch: the field callback ran');
  // the plate's Clear: every carried box, every fact, no plate
  await page.locator('.calc-carry-plate__clear').tap();
  s = await calcState(page);
  assert.deepEqual(s.inputs, ['', '']); assert.equal(s.plateCount, 0); assert.deepEqual(s.consultCaps, []);
  assert.deepEqual(await slotFacts(page), {});
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('(b2) typing into a mapped box writes the consult fact (valid in-range only), filled or not; a typed-over box loses its caption', async () => {
  const { ctx, page, errs } = await home({ doc: seedDoc({ hr: fact(118, '/min', Date.now() - 2 * 3600000) }) });
  await resume(page);
  await toCalc(page, 'shock-index');
  let s = await calcState(page);
  assert.deepEqual(s.consultCaps, ['From this consult · typed 2 h ago']); assert.equal(s.plateHead, 'From this consult · typed 2 h ago');
  assert.deepEqual(s.inputs, ['118', '']);
  await page.locator('.calculator-number-input').nth(1).fill('90'); // unfilled mapped box
  await page.locator('.calculator-number-input').nth(1).blur();
  let f = await slotFacts(page);
  assert.equal(f.sbp.value, 90); assert.equal(f.sbp.unit, 'mmHg'); assert.equal(f.sbp.source, 'field'); assert.ok(Date.now() - f.sbp.at < 10000);
  assert.equal(f.hr.value, 118, 'the other fact keeps its time'); assert.ok(Date.now() - f.hr.at > 3600000);
  await page.locator('.calculator-number-input').nth(1).fill('9999'); // out of range: nothing written
  await page.locator('.calculator-number-input').nth(1).blur();
  assert.equal((await slotFacts(page)).sbp.value, 90);
  await page.locator('.calculator-number-input').first().fill('120'); // typed over the filled box
  await page.locator('.calculator-number-input').first().blur();
  s = await calcState(page);
  assert.deepEqual(s.consultCaps, []); assert.equal(s.plateCount, 0);
  assert.equal((await slotFacts(page)).hr.value, 120);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('(c) a partly carried calculator: boxes filled and captioned, the answer area exactly the app\'s own empty state, the next touch computes with 80', async () => {
  const { ctx, page, errs } = await home({ doc: seedDoc({ weight: fact(80, 'kg', at5()) }) });
  await resume(page);
  for (const id of ['pcc-dosing', 'factor-dosing']) {
    const submits = async () => (await events(page)).filter((e) => e === 'calc_submit').length;
    const n0 = await submits();
    await toCalc(page, id);
    const mine = await calcState(page);
    assert.equal(mine.inputs[0], '80', id); assert.deepEqual(mine.consultCaps, ['From this consult'], id); assert.equal(mine.plateCount, 1, id);
    assert.equal(mine.touched, undefined, id); assert.equal(mine.nextSteps, 0, id);
    assert.equal(await submits(), n0, id + ': filling is not a use');
    // the same calculator from Med-Calc: no consult, no patient-context
    await page.evaluate(() => { location.hash = '#/'; });
    await page.waitForSelector('.dashboard-hero-search__input');
    await toCalc(page, id);
    const plain = await calcState(page);
    assert.equal(plain.inputs[0], '', id); assert.equal(plain.plateCount, 0);
    assert.equal(mine.displayHtml, plain.displayHtml, id + ': the answer area is drawn exactly as with empty boxes');
    // back in the consult, touch another control: it computes with the carried 80
    await page.evaluate(() => { location.hash = '#/'; });
    await page.waitForSelector('.open-consult-row');
    await resume(page);
    await toCalc(page, id);
    assert.equal((await calcState(page)).inputs[0], '80', id + ' (consult reopened)');
    if (id === 'pcc-dosing') {
      await page.locator('select.calculator-select-input').first().selectOption({ index: 1 });
      const t = await page.locator('#calc-score-display').innerText();
      assert.ok(/80 kg/.test(t), 'computed with 80: ' + t);
      assert.equal((await calcState(page)).touched, '1');
      assert.ok((await events(page)).includes('calc_submit'), 'a real touch logs');
    }
    await page.evaluate(() => { location.hash = '#/'; });
    await page.waitForSelector('.open-consult-row');
    await resume(page);
  }
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('(d) Med-Calc (no consult) is today: the earlier 62 kg with "From earlier entry", typing writes patient-context', async () => {
  const { ctx, page, errs } = await home({ pc: 62 });
  await toCalc(page, 'nac-dosing');
  let s = await calcState(page);
  assert.deepEqual(s.inputs, ['62']); assert.equal(s.earlierCaps.length, 1); assert.ok(/^From earlier entry/.test(s.earlierCaps[0]));
  assert.deepEqual(s.consultCaps, []); assert.equal(s.plateCount, 0);
  assert.ok((await events(page)).includes('calc_submit'), 'today the first draw is logged');
  await page.locator('.calculator-number-input').fill('70');
  assert.equal(JSON.parse(await pcRaw(page)).weight, 70);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('(e) the drug window inside a consult: the consult weight opens in the box, no "Use 62 kg" chip, no results until Calculate', async () => {
  const { ctx, page, errs } = await home({ doc: seedDoc({ weight: fact(80, 'kg', at5()) }), pc: 62 });
  await resume(page);
  const pc0 = await pcRaw(page);
  const w0 = (await slotFacts(page)).weight;
  await page.locator('button:has-text("Search")').first().tap();
  await page.locator('.consult-search__input').fill('epinephrine');
  await page.waitForTimeout(900);
  await page.locator('.dashboard-hero-search__result', { hasText: 'Epinephrine' }).first().tap();
  await page.waitForSelector('.drug-window .modal-body');
  await page.waitForTimeout(500);
  await page.locator('.drug-window .dose-calc-link').first().tap();
  const panel = page.locator('.dose-calc-panel:visible').first();
  await panel.waitFor();
  assert.equal(await panel.locator('input.dose-calc-input').first().inputValue(), '80');
  assert.equal(await page.locator('.weight-carry-chip').count(), 0, 'no chip from another patient');
  assert.equal(await panel.locator('.carry-caption--consult > span').first().textContent(), 'From this consult');
  assert.equal(await panel.locator('.dose-calc-results').evaluate((e) => getComputedStyle(e).display), 'none', 'nothing calculated yet');
  // the caption sits after the input row
  assert.equal(await panel.evaluate((p) => { const r = p.querySelector('.dose-calc-input-row'); return r.nextElementSibling?.classList.contains('carry-caption--consult'); }), true);
  // accepting the pre-fill and calculating: results, no patient-context write, the stored weight is not renewed
  await panel.locator('.dose-calc-go-btn').first().tap();
  await panel.locator('.dose-calc-results').waitFor({ state: 'visible' });
  assert.equal(await pcRaw(page), pc0);
  assert.deepEqual((await slotFacts(page)).weight, w0, 'same value, same time');
  // a different weight is the consult\'s new weight (source field), patient-context still 62
  await panel.locator('input.dose-calc-input').first().fill('90');
  await panel.locator('input.dose-calc-input').first().blur();
  assert.equal(await panel.locator('.carry-caption--consult').count(), 0, 'typed over');
  await panel.locator('.dose-calc-go-btn').first().tap();
  const w1 = (await slotFacts(page)).weight;
  assert.equal(w1.value, 90); assert.equal(w1.source, 'field'); assert.equal(w1.unit, 'kg');
  assert.equal(await pcRaw(page), pc0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('(e2) the drug window\'s Clear empties the box and removes the consult weight', async () => {
  const { ctx, page, errs } = await home({ doc: seedDoc({ weight: fact(80, 'kg', at5()), age: fact(68, 'y', at5()) }), pc: 62 });
  await resume(page);
  await page.locator('button:has-text("Search")').first().tap();
  await page.locator('.consult-search__input').fill('epinephrine');
  await page.waitForTimeout(900);
  await page.locator('.dashboard-hero-search__result', { hasText: 'Epinephrine' }).first().tap();
  await page.waitForSelector('.drug-window .modal-body');
  await page.locator('.drug-window .dose-calc-link').first().tap();
  const panel = page.locator('.dose-calc-panel:visible').first();
  await panel.waitFor();
  const clear = panel.locator('.carry-caption--consult .carry-caption__clear');
  assert.equal(await clear.getAttribute('aria-label'), 'Clear weight from this consult');
  await clear.tap();
  assert.equal(await panel.locator('input.dose-calc-input').first().inputValue(), '');
  assert.equal(await panel.locator('.carry-caption--consult').count(), 0);
  const f = await slotFacts(page);
  assert.equal(f.weight, undefined); assert.equal(f.age.value, 68);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('(e3) the drug window with no consult on screen is today: the "Use 62 kg" chip, an empty box, patient-context written by typing', async () => {
  const { ctx, page, errs } = await home({ pc: 62 });
  await page.evaluate(() => { location.hash = '#/drugs'; });
  await page.waitForSelector('.drug-formulary .tree-card');
  await page.locator('.drug-plate-field input').fill('Epinephrine');
  await page.locator('.tree-card[aria-label^="Epinephrine —"]').first().click();
  await page.waitForSelector('.drug-window .modal-body');
  await page.locator('.drug-window .dose-calc-link').first().click();
  const panel = page.locator('.dose-calc-panel:visible').first();
  await panel.waitFor();
  assert.equal(await panel.locator('input.dose-calc-input').first().inputValue(), '');
  assert.ok(/^Use 62 kg/.test(await panel.locator('.weight-carry-chip').first().innerText()));
  assert.equal(await panel.locator('.carry-caption--consult').count(), 0);
  await panel.locator('input.dose-calc-input').first().fill('75');
  await panel.locator('.dose-calc-go-btn').first().click();
  assert.equal(JSON.parse(await pcRaw(page)).weight, 75);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('(g) the consult number changes on commit, never per keystroke: 80 -> "8" never stores 8; empty on blur removes the fact', async () => {
  const { ctx, page, errs } = await home({ doc: seedDoc({ weight: fact(80, 'kg', at5()) }) });
  await resume(page);
  await toCalc(page, 'nac-dosing');
  const box = page.locator('.calculator-number-input');
  const w0 = (await slotFacts(page)).weight;
  await box.click();
  await page.keyboard.press('End'); await page.keyboard.press('Backspace'); // "8", no change event yet
  assert.equal(await box.inputValue(), '8');
  assert.deepEqual((await slotFacts(page)).weight, w0, 'the stored weight is still 80, same time');
  assert.equal((await calcState(page)).consultCaps.length, 0, 'typed over: caption gone at once');
  // select all, 9, 0, blur: 90 stored; "9" on the way was never stored
  await page.keyboard.press('Control+A'); await page.keyboard.press('Meta+A');
  await page.keyboard.type('9');
  assert.deepEqual((await slotFacts(page)).weight, w0);
  await page.keyboard.type('0');
  await box.blur();
  assert.equal((await slotFacts(page)).weight.value, 90); assert.equal((await slotFacts(page)).weight.source, 'field');
  // out of range on commit: the stored fact stays
  await box.fill('9999'); await box.blur();
  assert.equal((await slotFacts(page)).weight.value, 90);
  // emptied on commit: the fact is removed
  await box.click(); await page.keyboard.press('Control+A'); await page.keyboard.press('Meta+A'); await page.keyboard.press('Backspace');
  assert.equal((await slotFacts(page)).weight.value, 90, 'not before the commit');
  await box.blur();
  assert.equal((await slotFacts(page)).weight, undefined);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('(g2) the drug window weight box: per-keystroke never stores; emptied on change removes the consult weight', async () => {
  const { ctx, page, errs } = await home({ doc: seedDoc({ weight: fact(80, 'kg', at5()) }) });
  await resume(page);
  await page.locator('button:has-text("Search")').first().tap();
  await page.locator('.consult-search__input').fill('epinephrine');
  await page.waitForTimeout(900);
  await page.locator('.dashboard-hero-search__result', { hasText: 'Epinephrine' }).first().tap();
  await page.waitForSelector('.drug-window .modal-body');
  await page.locator('.drug-window .dose-calc-link').first().tap();
  const panel = page.locator('.dose-calc-panel:visible').first();
  await panel.waitFor();
  const box = panel.locator('input.dose-calc-input').first();
  const w0 = (await slotFacts(page)).weight;
  await box.click(); await page.keyboard.press('End'); await page.keyboard.press('Backspace');
  assert.equal(await box.inputValue(), '8');
  assert.deepEqual((await slotFacts(page)).weight, w0);
  await page.keyboard.press('Control+A'); await page.keyboard.press('Meta+A'); await page.keyboard.press('Backspace');
  await box.blur();
  assert.equal((await slotFacts(page)).weight, undefined);
  assert.deepEqual(errs, []);
  await ctx.close();
});

// The 44 prototype calculators plus IV potassium phosphate, filled with {age 68 y, weight 80 kg, hr 118, sbp 86, dbp 52, na 138, glucose 400, temp 33 C}.
// 'iron-deficit' (anemia consult, 2027-01-01) takes the weight already typed in the consult.
const PROTOTYPE_FILLED = ['iron-deficit', 'adrogue-madias', 'aortic-anti-impulse', 'artesunate-dosing', 'aub-treatment', 'bicarb-dose', 'bipap-titration', 'bsa', 'corrected-na', 'crcl-cockcroft-gault', 'dig-fab-dosing', 'dnb-last-lipid', 'dnb-volume-tracker', 'esmolol-calc', 'factor-dosing', 'fnb-last-lipid', 'fnb-volume-tracker', 'frostbite-iloprost-rate', 'fwd', 'half-dose-alteplase', 'hg-basal-start', 'hg-plan-builder', 'hop-hypoxic-intubation', 'hop-metabolic-intubation', 'hypo-key-temps', 'hypo-treatment', 'iv-potassium-phosphate', 'kawasaki-doses', 'lmwh-dosing', 'map-calculator', 'mening-abx', 'methb-blue-dosing', 'nac-dosing', 'pcc-dosing', 'peds-blood-volume', 'peds-dka-fluid-calc', 'pen-la-max', 'pesi', 'primaquine-safety', 'ps-fluids', 'shock-index', 'tdd-estimator', 'uti-crcl', 'vkdb-doses', 'vpa-l-carnitine', 'weight-dose', 'mh-dantrolene'];
const NEVER_FILLED = ['hop-acidotic-intubation', 'dobutamine-calc', 'norepi-calc', 'dnb-la-max-dose', 'fnb-la-max-dose', 'la-combo-max', 'peds-dose'];

test('(f) every registered calculator opened from a consult: never "From earlier entry", no page errors, the filled set is the prototype\'s', async () => {
  const t = at5();
  const { ctx, page, errs } = await home({ doc: seedDoc({ age: fact(68, 'y', t), weight: fact(80, 'kg', t), hr: fact(118, '/min', t), sbp: fact(86, 'mmHg', t), dbp: fact(52, 'mmHg', t), na: fact(138, 'mEq/L', t), glucose: fact(400, 'mg/dL', t), temp: fact(33, '°C', t) }), pc: 62 });
  await resume(page);
  const pc0 = await pcRaw(page);
  const ids = await page.evaluate(async () => (await import('./components/calculator.js')).getCalculatorIds());
  assert.ok(ids.length > 500, 'calculators found: ' + ids.length);
  const filled = [], earlier = [], full = [];
  for (const id of ids) {
    await page.evaluate((h) => { location.hash = h; }, '#/calculator/' + id);
    await page.waitForFunction((h) => location.hash === h && !document.querySelector('.consult-flow-header') && !!document.querySelector('.calculator-header, .empty-state'), '#/calculator/' + id);
    const r = await page.evaluate(() => ({
      consult: document.querySelectorAll('.carry-caption--consult').length,
      earlier: document.querySelectorAll('.carry-caption:not(.carry-caption--consult)').length,
      plate: document.querySelectorAll('.calc-carry-plate').length,
      untouched: document.getElementById('calc-score-display')?.dataset.touched === undefined,
    }));
    if (id === 'iv-potassium-phosphate') {
      assert.equal(r.consult, 1, 'only consult weight carries into phosphate');
      assert.deepEqual(await page.locator('.calculator-number-input').evaluateAll(inputs => inputs.map(input => input.value)), ['80', '', '']);
      assert.match(await page.locator('#calc-score-display').innerText(), /Hold/i);
    }
    if (r.consult) filled.push(id);
    if (r.earlier) earlier.push(id);
    assert.ok(r.untouched, id + ' arrives untouched');
    assert.ok(r.plate === (r.consult ? 1 : 0), id + ' plate count');
    await page.goBack(); // Back to the same consult slot (a typed link would start a new one)
    await page.waitForSelector('.consult-flow-header');
  }
  assert.deepEqual(earlier, [], 'no "From earlier entry" inside a consult');
  assert.equal(await pcRaw(page), pc0, 'patient-context untouched by 600 calculators');
  assert.deepEqual(await slotFacts(page).then((f) => Object.keys(f).sort()), ['age', 'dbp', 'glucose', 'hr', 'na', 'sbp', 'temp', 'weight'], 'filling wrote nothing');
  for (const id of NEVER_FILLED) assert.ok(!filled.includes(id), id + ' must not be filled');
  const onlyHere = filled.filter((x) => !PROTOTYPE_FILLED.includes(x));
  const onlyThere = PROTOTYPE_FILLED.filter((x) => !filled.includes(x));
  console.log(`# filled ${filled.length}; only here: [${onlyHere}]; only in prototype: [${onlyThere}]`);
  assert.deepEqual({ onlyHere, onlyThere }, { onlyHere: [], onlyThere: [] });
  assert.deepEqual(errs, []);
  await ctx.close();
});
