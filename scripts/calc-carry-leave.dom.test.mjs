// Leaving with the keyboard up: an edited box is saved to its consult without any help from the browser's change event, in Chromium AND in
// WebKit (Safari's engine), against docs/. iOS Safari may never fire change when Back is tapped mid-entry, so every test that says so
// swallows the event. Run: node --test scripts/calc-carry-leave.dom.test.mjs
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS = fileURLToPath(new URL('../docs/', import.meta.url));
const SRC_CSS = fileURLToPath(new URL('../src/views/style.css', import.meta.url));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };

/** The first Playwright here that can start this engine. None is a failure, never a skip: WebKit is the point of this file. */
async function launch(engine) {
  const errors = [];
  for (const from of [process.env.PLAYWRIGHT_PATH && process.env.PLAYWRIGHT_PATH + '/package.json', import.meta.url, '/Users/kittechsix/Developer/myMedKitt/package.json']) {
    if (!from) continue;
    try { return await createRequire(from)('playwright')[engine].launch({ headless: true }); } catch (e) { errors.push(String(e.message).split('\n')[0]); }
  }
  throw new Error(`${engine} could not start (run "playwright install ${engine}"): ${errors.join(' | ')}`);
}

let server, base; const browsers = {};
before(async () => {
  server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url, 'http://x').pathname);
    if (p === '/sw.js') { rs.writeHead(404); return rs.end(); }
    const f = p === '/style.css' ? SRC_CSS : normalize(join(DOCS, p.endsWith('/') ? p + 'index.html' : p));
    if (f !== SRC_CSS && !f.startsWith(DOCS)) { rs.writeHead(403); return rs.end(); }
    try { const b = await readFile(f); rs.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream' }); rs.end(b); }
    catch { rs.writeHead(404); rs.end(); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = process.env.LIVE_BASE || `http://127.0.0.1:${server.address().port}/`;
  for (const e of ['chromium', 'webkit']) browsers[e] = await launch(e);
});
after(async () => { for (const b of Object.values(browsers)) await b.close(); server?.close(); });

const PC_KEY = 'medkitt-patient-context';
const at5 = () => Date.now() - 5 * 60000;
const fact = (value, unit, at = at5()) => ({ value, unit, at, source: 'typed' });
const slot = (id, colour, facts, touchedAt) => ({ id, colour, touchedAt, session: { treeId: 'potassium', currentNodeId: 'k-hyper-ecg', history: ['k-start'], answers: { 'k-start': 'Hyperkalemia (K+ > 5.5 mEq/L)' }, startedAt: touchedAt - 30000 }, startNodeId: 'k-start', title: 'Potassium Disorders', waitingOn: 'Check ECG Immediately', lastQuestion: 'Potassium Level', lastAnswer: 'Hyperkalemia (K+ > 5.5 mEq/L)', facts });

async function home(engine, { slots, noChange = true } = {}) {
  const ctx = await browsers[engine].newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block', hasTouch: true, isMobile: true });
  // Test this build's consult text, not the live database: a consult waits for that reply with no time limit, so one slow reply timed this test out.
  await ctx.route(/supabase\.co/, (r) => r.abort());
  await ctx.addInitScript(({ d, noChange }) => {
    if (noChange) window.addEventListener('change', (e) => { if (e.target.type === 'number') e.stopImmediatePropagation(); }, true);
    if (sessionStorage.getItem('test-seeded')) return;
    sessionStorage.setItem('test-seeded', '1');
    localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true');
    if (d) localStorage.setItem('mymedkitt_open_consults', JSON.stringify(d));
  }, { d: slots ? { v: 1, slots, closed: [] } : null, noChange });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('.dashboard-hero-search__input');
  await page.waitForTimeout(1500);
  await page.evaluate((k) => sessionStorage.setItem(k, JSON.stringify({ weight: 62, updatedAt: Date.now(), stamps: { weight: Date.now() } })), PC_KEY);
  return { ctx, page, errs };
}
const resume = async (page, n = 0) => { await page.locator('.open-consult-row').nth(n).click(); await page.waitForSelector('.consult-flow-header'); await page.waitForTimeout(500); };
const toCalc = async (page, id) => { await page.evaluate((h) => { location.hash = h; }, '#/calculator/' + id); await page.waitForSelector('.calculator-header'); await page.waitForTimeout(250); };
const factsOf = (page, id) => page.evaluate((id) => JSON.parse(localStorage.getItem('mymedkitt_open_consults')).slots.find((s) => s.id === id)?.facts ?? {}, id);
const strip = (page) => page.locator('.patient-strip__val').allTextContents();
const pc = (page) => page.evaluate((k) => JSON.parse(sessionStorage.getItem(k)).weight, PC_KEY);
const box = (page) => page.locator('.calculator-number-input').first();
/** Replace what is in the box with real keys and leave the caret in it: the keyboard is still up. */
const retype = async (page, loc, text) => {
  await loc.focus(); await loc.evaluate((i) => i.select()); await page.keyboard.press('Backspace'); await page.keyboard.type(text);
  assert.equal(await loc.evaluate((i) => document.activeElement === i), true, 'still being typed in');
};
const back = async (page) => { await page.evaluate(() => history.back()); await page.waitForSelector('.consult-flow-header'); await page.waitForTimeout(700); };

for (const engine of ['chromium', 'webkit']) {
  for (const noChange of [true, false]) {
    test(`${engine}${noChange ? ', change never fires' : ''}: 80 corrected to 90, Back with the keyboard up: the consult and the next calculator have 90`, async () => {
      const { ctx, page, errs } = await home(engine, { slots: [slot('cseed00t07', 0, { weight: fact(80, 'kg') }, Date.now())], noChange });
      await resume(page); await toCalc(page, 'nac-dosing');
      assert.equal(await box(page).inputValue(), '80');
      await retype(page, box(page), '90');
      await back(page);
      const f = (await factsOf(page, 'cseed00t07')).weight;
      assert.equal(f.value, 90); assert.equal(f.source, 'field');
      assert.deepEqual(await strip(page), ['90 kg']);
      await toCalc(page, 'nac-dosing');
      assert.equal(await box(page).inputValue(), '90');
      assert.equal(await page.locator('.carry-caption--consult').count(), 1);
      assert.equal(await pc(page), 62); assert.deepEqual(errs, []);
      await ctx.close();
    });
  }

  test(`${engine}: the same from a consult with no answer yet (its numbers are waiting for Back)`, async () => {
    const { ctx, page, errs } = await home(engine);
    await page.fill('.dashboard-hero-search__input', '68yo male 80kg acetaminophen overdose');
    await page.waitForTimeout(900);
    await page.locator('.dashboard-hero-search__result').first().tap();
    await page.waitForSelector('.consult-flow-header'); await page.waitForTimeout(800);
    await page.locator('button', { hasText: 'NAC Dosing' }).last().tap();
    await page.waitForSelector('.calculator-form'); await page.waitForTimeout(400);
    await retype(page, box(page), '90');
    await back(page);
    assert.deepEqual(await strip(page), ['68 y', 'M', '90 kg']);
    assert.deepEqual(errs, []);
    await ctx.close();
  });

  test(`${engine}: left for Home and another patient, the edit stays with its own consult`, async () => {
    const t = Date.now();
    const { ctx, page, errs } = await home(engine, { slots: [slot('cpatient01', 0, { weight: fact(80, 'kg') }, t), slot('cpatient02', 1, { weight: fact(55, 'kg') }, t - 60000)] });
    await resume(page, 0); await toCalc(page, 'nac-dosing');
    const mine = (await box(page).inputValue()) === '80' ? ['cpatient01', 'cpatient02', 55, '55 kg'] : ['cpatient02', 'cpatient01', 80, '80 kg'];
    await retype(page, box(page), '90');
    await page.evaluate(() => { location.hash = '#/'; });
    await page.waitForSelector('.open-consult-row'); await page.waitForTimeout(400);
    assert.equal((await factsOf(page, mine[0])).weight.value, 90);
    assert.equal((await factsOf(page, mine[1])).weight.value, mine[2], 'the other patient is untouched');
    for (const n of [0, 1]) {
      await resume(page, n); await toCalc(page, 'nac-dosing');
      await page.evaluate(() => { location.hash = '#/'; }); await page.waitForSelector('.open-consult-row'); await page.waitForTimeout(300);
    }
    assert.equal((await factsOf(page, mine[0])).weight.value, 90); assert.equal((await factsOf(page, mine[1])).weight.value, mine[2]);
    assert.equal(await pc(page), 62); assert.deepEqual(errs, []);
    await ctx.close();
  });

  test(`${engine}: text that is not a number leaves the consult's weight alone; an emptied box removes it`, async () => {
    for (const noChange of [true, false]) {
      const { ctx, page, errs } = await home(engine, { slots: [slot('cseed00t07', 0, { weight: fact(80, 'kg') }, Date.now())], noChange });
      await resume(page); await toCalc(page, 'nac-dosing');
      await retype(page, box(page), '80e');
      assert.deepEqual(await box(page).evaluate((i) => [i.value, i.validity.badInput]), ['', true], 'the browser cannot read it');
      await back(page);
      assert.equal((await factsOf(page, 'cseed00t07')).weight.value, 80);
      await toCalc(page, 'nac-dosing');
      await retype(page, box(page), '');
      await back(page);
      assert.equal((await factsOf(page, 'cseed00t07')).weight, undefined);
      assert.deepEqual(errs, []);
      await ctx.close();
    }
  });

  test(`${engine}: the page reloaded with the keyboard up keeps the correction`, async () => {
    const { ctx, page } = await home(engine, { slots: [slot('cseed00t07', 0, { weight: fact(80, 'kg') }, Date.now())] });
    await resume(page); await toCalc(page, 'nac-dosing');
    await retype(page, box(page), '90');
    await page.reload(); await page.waitForSelector('.calculator-header');
    assert.equal((await factsOf(page, 'cseed00t07')).weight.value, 90);
    await ctx.close();
  });

  test(`${engine}: a drug window opened from a calculator's answer has this consult's weight, never another patient's`, async () => {
    const { ctx, page, errs } = await home(engine, { slots: [slot('cseed00t07', 0, { weight: fact(80, 'kg') }, Date.now())] });
    await resume(page); await toCalc(page, 'lmwh-dosing');
    const openWindow = async () => {
      await page.locator('#calc-score-display').getByText('Enoxaparin', { exact: true }).first().click();
      await page.waitForSelector('.drug-window .modal-body');
      await page.locator('.drug-window .dose-calc-link').first().click();
      const panel = page.locator('.drug-window .dose-calc-panel:visible').first(); await panel.waitFor();
      return panel;
    };
    await page.locator('select.calculator-select-input').first().selectOption({ index: 1 });
    assert.equal(await page.locator('.calculator-field .carry-caption--consult').count(), 1);
    let panel = await openWindow();
    assert.equal(await panel.locator('input.dose-calc-input').first().inputValue(), '80');
    assert.equal(await page.locator('.weight-carry-chip').count(), 0, 'no "Use 62 kg"');
    // changed in the window: the calculator underneath, and its answer, follow
    await retype(page, panel.locator('input.dose-calc-input').first(), '95');
    await page.locator('.drug-window [aria-label="Close"]').first().click();
    await page.waitForSelector('.drug-window', { state: 'detached' });
    assert.equal((await factsOf(page, 'cseed00t07')).weight.value, 95);
    assert.equal(await box(page).inputValue(), '95');
    assert.equal(await page.locator('.calculator-field .carry-caption--consult').count(), 1);
    assert.match(await page.locator('.calc-carry-plate__v').innerText(), /95 kg/);
    assert.match(await page.locator('#calc-score-display').innerText(), /95 kg/); assert.doesNotMatch(await page.locator('#calc-score-display').innerText(), /80 kg/);
    // typed in the calculator and the link tapped straight away: the window has the new number
    await retype(page, box(page), '90');
    panel = await openWindow();
    assert.equal(await panel.locator('input.dose-calc-input').first().inputValue(), '90');
    assert.equal(await pc(page), 62, 'the remembered weight of another patient is neither offered nor changed');
    assert.deepEqual(errs, []);
    await ctx.close();
  });

  const epi = async (page) => { // a drug window over the consult, its first two dose panels open
    await page.locator('button:has-text("Search")').first().tap();
    await page.locator('.consult-search__input').fill('epinephrine');
    await page.waitForTimeout(900);
    await page.locator('.dashboard-hero-search__result', { hasText: 'Epinephrine' }).first().tap();
    await page.waitForSelector('.drug-window .modal-body');
    const cards = page.locator('.drug-window .info-page-drug-card').filter({ has: page.locator('.dose-calc-panel') });
    const panels = [];
    for (const n of [0, 1]) { await cards.nth(n).locator('.dose-calc-link').first().click(); panels.push(cards.nth(n).locator('.dose-calc-panel')); await panels[n].locator('input.dose-calc-input').first().waitFor(); }
    return panels.map((p) => ({ p, box: p.locator('input.dose-calc-input').first(), go: p.locator('.dose-calc-go-btn').first(), out: p.locator('.dose-calc-results'), cap: p.locator('.carry-caption--consult') }));
  };

  test(`${engine}: two dose panels never hold two weights: a correction in one reaches the other, old doses go, an untouched Calculate writes nothing`, async () => {
    const { ctx, page, errs } = await home(engine, { slots: [slot('cseed00t07', 0, { weight: fact(80, 'kg') }, Date.now())] });
    await resume(page);
    const [a, b] = await epi(page);
    await b.go.click(); assert.match(await b.out.innerText(), /80 kg/);
    await retype(page, a.box, '20'); await a.go.click();
    assert.match(await a.out.innerText(), /weight: 20 kg/);
    assert.equal(await b.box.inputValue(), '20'); assert.equal(await b.cap.count(), 1);
    assert.equal(await b.out.evaluate((e) => getComputedStyle(e).display), 'none', 'the dose for 80 kg is gone');
    const w = (await factsOf(page, 'cseed00t07')).weight; assert.equal(w.value, 20);
    await b.go.click(); assert.match(await b.out.innerText(), /weight: 20 kg/);
    assert.deepEqual((await factsOf(page, 'cseed00t07')).weight, w, 'calculating did not write');
    // Clear in one empties both, and Calculate there brings nothing back
    await b.cap.locator('button').click();
    assert.deepEqual([await a.box.inputValue(), await b.box.inputValue()], ['', '']);
    for (const x of [a, b]) { assert.equal(await x.out.evaluate((e) => getComputedStyle(e).display), 'none'); await x.go.click(); }
    assert.equal((await factsOf(page, 'cseed00t07')).weight, undefined);
    assert.equal(await pc(page), 62); assert.deepEqual(errs, []);
    await ctx.close();
  });

  for (const how of ['the back gesture', 'Escape', 'its own key']) {
    test(`${engine}: a weight typed in a drug window is kept when ${how} closes it; the strip follows at once; remove and Undo keep the new one`, async () => {
      const { ctx, page, errs } = await home(engine, { slots: [slot('cseed00t07', 0, { weight: fact(80, 'kg') }, Date.now())] });
      await resume(page);
      const [a] = await epi(page);
      await page.waitForTimeout(300);
      await retype(page, a.box, '20');
      if (how === 'the back gesture') await page.evaluate(() => history.back());
      else if (how === 'Escape') await page.keyboard.press('Escape');
      else await page.locator('.drug-window [aria-label="Close"]').first().click();
      if (how === 'Escape' && await page.locator('.drug-window').count()) await page.evaluate(() => history.back()); // the window has no Escape of its own
      await page.waitForSelector('.drug-window', { state: 'detached' });
      assert.equal((await factsOf(page, 'cseed00t07')).weight.value, 20);
      assert.deepEqual(await strip(page), ['20 kg']);
      await page.waitForTimeout(400);
      await page.locator('.patient-strip__fact').first().click();
      assert.equal((await factsOf(page, 'cseed00t07')).weight, undefined);
      await page.locator('.patient-strip__undo').click();
      assert.equal((await factsOf(page, 'cseed00t07')).weight.value, 20);
      assert.deepEqual(await strip(page), ['20 kg']);
      assert.deepEqual(errs, []);
      await ctx.close();
    });
  }

  test(`${engine}: Back to a calculator that came from the consult finds the consult again, not another patient's weight`, async () => {
    const t = Date.now();
    const { ctx, page, errs } = await home(engine, { slots: [slot('cpatient01', 0, { weight: fact(80, 'kg') }, t), slot('cpatient02', 1, { weight: fact(55, 'kg') }, t - 60000)] });
    await resume(page, 0); await toCalc(page, 'nac-dosing');
    const [me, other] = (await box(page).inputValue()) === '80' ? ['cpatient01', 'cpatient02'] : ['cpatient02', 'cpatient01'];
    const theirs = (await factsOf(page, other)).weight.value;
    await retype(page, box(page), '90');
    const goBack = async (n) => { await page.evaluate((n) => history.go(n), n); await page.waitForFunction(() => location.hash === '#/calculator/nac-dosing'); await page.waitForTimeout(500); };
    await toCalc(page, 'shock-index');
    await goBack(-1);
    assert.equal(await box(page).inputValue(), '90'); assert.equal(await page.locator('.carry-caption--consult').count(), 1);
    assert.equal(await page.getByText('From earlier entry').count(), 0);
    await retype(page, box(page), '91'); // typed here: the consult's, not the remembered weight
    // and straight back from the OTHER patient's consult
    await page.evaluate(() => { location.hash = '#/'; }); await page.waitForSelector('.open-consult-row'); await page.waitForTimeout(300);
    assert.equal((await factsOf(page, me)).weight.value, 91); assert.equal(await pc(page), 62);
    const rows = page.locator('.open-consult-row');
    for (const n of [0, 1]) { await rows.nth(n).click(); await page.waitForSelector('.consult-flow-header'); await page.waitForTimeout(400); if ((await strip(page))[0] === theirs + ' kg') break; await page.evaluate(() => { location.hash = '#/'; }); await page.waitForSelector('.open-consult-row'); await page.waitForTimeout(300); }
    assert.deepEqual(await strip(page), [theirs + ' kg']);
    for (let i = 0; i < 12 && !(await page.evaluate(() => location.hash === '#/calculator/nac-dosing')); i++) { await page.evaluate(() => history.back()); await page.waitForTimeout(500); }
    assert.equal(await page.evaluate(() => location.hash), '#/calculator/nac-dosing');
    assert.equal(await box(page).inputValue(), '91', 'this entry is the first patient\'s');
    assert.equal((await factsOf(page, other)).weight.value, theirs);
    // Med-Calc, with no consult behind it, is still today's screen
    await page.evaluate(() => { location.hash = '#/'; }); await page.waitForSelector('.open-consult-row');
    await toCalc(page, 'nac-dosing');
    assert.equal(await box(page).inputValue(), '62');
    assert.deepEqual(errs, []);
    await ctx.close();
  });

  const search = async (page, q, want) => { // Home search into a consult with no answer yet: its numbers will wait for Back
    await page.fill('.dashboard-hero-search__input', q); await page.waitForTimeout(900);
    await page.locator('.dashboard-hero-search__result').first().tap();
    await page.waitForSelector('.consult-flow-header'); await page.waitForTimeout(800);
    assert.deepEqual(await strip(page), want);
  };
  const boxes = (page) => page.locator('.calculator-number-input').evaluateAll((a) => a.map((i) => i.value));

  test(`${engine}: an unanswered consult, its last number cleared: what is typed next stays in the box and reaches the consult`, async () => {
    const { ctx, page, errs } = await home(engine);
    await search(page, 'hr 118 sbp 86 potassium', ['HR 118', 'SBP 86']);
    await toCalc(page, 'shock-index');
    assert.deepEqual(await boxes(page), ['118', '86']);
    await page.locator('.calc-carry-plate__clear').click();
    assert.deepEqual(await boxes(page), ['', '']);
    const n = page.locator('.calculator-number-input');
    await retype(page, n.nth(0), '120'); await n.nth(1).click(); await retype(page, n.nth(1), '90');
    await page.locator('.calculator-header').click();
    assert.deepEqual(await boxes(page), ['120', '90']);
    assert.equal((await page.locator('#calc-score-display .calculator-score-number').innerText()).trim(), '1.33');
    await back(page);
    assert.deepEqual(await strip(page), ['HR 120', 'SBP 90']);
    assert.deepEqual(errs, []);
    await ctx.close();
  });

  test(`${engine}: the same in a drug window over a calculator: Clear, type 20, Calculate doses on 20`, async () => {
    const { ctx, page, errs } = await home(engine);
    await search(page, '80 kg acetaminophen overdose', ['80 kg']);
    await toCalc(page, 'lmwh-dosing');
    await page.locator('select.calculator-select-input').first().selectOption({ index: 1 });
    await page.locator('#calc-score-display').getByText('Enoxaparin', { exact: true }).first().click();
    await page.waitForSelector('.drug-window .modal-body');
    await page.locator('.drug-window .dose-calc-link').first().click();
    const panel = page.locator('.drug-window .dose-calc-panel:visible').first(); const w = panel.locator('input.dose-calc-input').first(); await w.waitFor();
    await panel.locator('.carry-caption__clear').first().click();
    assert.equal(await w.inputValue(), ''); assert.deepEqual(await boxes(page), ['']);
    await retype(page, w, '20'); await panel.locator('.dose-calc-go-btn').first().click();
    assert.equal(await w.inputValue(), '20'); assert.match(await panel.locator('.dose-calc-results').innerText(), /weight: 20 kg/);
    assert.deepEqual(await boxes(page), ['20'], 'the calculator underneath follows');
    assert.equal(await pc(page), 62); assert.deepEqual(errs, []);
    await ctx.close();
  });

  test(`${engine}: the consult closed in another tab: boxes keep what they hold, nothing is stored for anyone`, async () => {
    const { ctx, page, errs } = await home(engine, { slots: [slot('cseed00t07', 0, { hr: fact(118, '/min'), sbp: fact(86, 'mmHg') }, Date.now())] });
    await resume(page); await toCalc(page, 'shock-index');
    await page.evaluate(() => localStorage.setItem('mymedkitt_open_consults', JSON.stringify({ v: 1, slots: [], closed: [] })));
    const n = page.locator('.calculator-number-input');
    await retype(page, n.nth(0), '120'); await page.locator('.calculator-header').click();
    await retype(page, n.nth(1), '90'); await page.locator('.calculator-header').click();
    assert.deepEqual(await boxes(page), ['120', '90']);
    assert.equal((await page.locator('#calc-score-display .calculator-score-number').innerText()).trim(), '1.33');
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('mymedkitt_open_consults')).slots.length), 0);
    assert.equal(await page.evaluate(() => sessionStorage.getItem('mymedkitt_facts_pending')), null);
    assert.equal(await pc(page), 62); assert.deepEqual(errs, []);
    await ctx.close();
  });

  test(`${engine}: the dose sheet opened from a card's text keeps a typed weight when the back gesture closes it`, async () => {
    const { ctx, page, errs } = await home(engine, { slots: [slot('cseed00t07', 0, { weight: fact(80, 'kg') }, Date.now())] });
    await resume(page);
    await page.evaluate(async () => { // a dose link drawn by the app's own renderer
      const m = await import('./components/text-renderer.js'); const d = document.createElement('div'); d.id = 'dose-line';
      document.querySelector('.card-stack-container').prepend(d); m.renderBodyText(d, 'Give 0.5 mg/kg IV now');
    });
    await page.locator('#dose-line button').first().click();
    const w = page.locator('.dose-popup-panel input.dose-calc-input').first(); await w.waitFor(); await page.waitForTimeout(600);
    assert.equal(await w.inputValue(), '80');
    await retype(page, w, '20');
    await page.evaluate(() => history.back()); await page.waitForSelector('.dose-popup-panel', { state: 'detached' });
    assert.equal((await factsOf(page, 'cseed00t07')).weight.value, 20); assert.deepEqual(await strip(page), ['20 kg']);
    assert.deepEqual(errs, []);
    await ctx.close();
  });

  test(`${engine}: Back to an unanswered consult and Forward to its calculator: still its numbers, and a correction still reaches it`, async () => {
    const { ctx, page, errs } = await home(engine);
    await search(page, '80 kg acetaminophen overdose', ['80 kg']);
    await toCalc(page, 'nac-dosing');
    for (const kg of ['90', '91']) { // twice: the visit gets a new id each time
      await back(page);
      await page.evaluate(() => history.forward()); await page.waitForSelector('.calculator-header'); await page.waitForTimeout(400);
      assert.equal(await box(page).inputValue(), kg === '90' ? '80' : '90');
      await retype(page, box(page), kg);
    }
    await back(page);
    assert.deepEqual(await strip(page), ['91 kg']);
    assert.equal(await pc(page), 62); assert.deepEqual(errs, []);
    await ctx.close();
  });

  test(`${engine}: six consults open, so Back resumes ANOTHER patient's: Forward never takes that patient's number, nor writes to them`, async () => {
    const t = Date.now();
    const { ctx, page, errs } = await home(engine, { slots: [0, 1, 2, 3, 4].map((c) => slot('cp' + c, c, { weight: fact(50 + c, 'kg') }, t - 60000 * (c + 1))) });
    await search(page, '80 kg acetaminophen overdose', ['80 kg']);
    await toCalc(page, 'nac-dosing');
    await page.evaluate(async () => { // another tab opens the sixth: the same consult, another patient, a step in but nothing answered
      const KEY = 'mymedkitt_open_consults'; const tree = history.state.mkCalcConsult.treeId;
      const c = await (await import('./services/tree-service.js')).getTreeConfig(tree);
      const d = JSON.parse(localStorage.getItem(KEY)); const o = JSON.parse(JSON.stringify(d.slots[0]));
      Object.assign(o, { id: 'cother0001', colour: 5, startNodeId: c.entryNodeId, facts: { weight: { value: 55, unit: 'kg', at: Date.now(), source: 'typed' } } });
      Object.assign(o.session, { treeId: tree, currentNodeId: c.nodes.find((n) => n.id !== c.entryNodeId).id, history: [], answers: {} });
      d.slots.push(o); localStorage.setItem(KEY, JSON.stringify(d));
    });
    await back(page);
    assert.deepEqual(await strip(page), ['55 kg'], 'the app resumed the other patient (the case under test)');
    await page.evaluate(() => history.forward()); await page.waitForSelector('.calculator-header'); await page.waitForTimeout(400);
    assert.deepEqual(await boxes(page), ['']); assert.equal(await page.locator('.carry-caption').count(), 0);
    await retype(page, box(page), '80'); await page.locator('.calculator-header').click();
    assert.equal((await factsOf(page, 'cother0001')).weight?.value ?? 55, 55);
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}
