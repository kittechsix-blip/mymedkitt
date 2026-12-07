// Open consults: browser verification (Playwright, headless Chromium, 390x780 mobile).
// Usage: node scripts/verify/open-consults.mjs --base http://127.0.0.1:8743 [--shots <dir>]
// Serve docs/ with a static server that answers 404 for /sw.js (no service worker, no stale cache).
// playwright resolves from the repo's node_modules, or from PLAYWRIGHT_PATH (a directory containing the package).
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';

const arg = (n) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : undefined; };
const BASE = (arg('--base') || '').replace(/\/$/, '');
const SHOTS = arg('--shots');
if (!BASE) { console.error('missing --base <url>'); process.exit(2); }
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); }
catch { ({ chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright')); }

const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const KEY = 'mymedkitt_open_consults';
const DKA_PATH = ['Confirmed DKA', 'Mild DKA', 'IV Insulin Required', null, 'No Infection Red Flags', 'New Diabetes Diagnosis or Unknown Cause', null, 'Glucose >300 mg/dL', null];
const POTASSIUM_TITLE = 'Serum Potassium Level';

let failures = 0;
function check(cond, msg) {
  if (cond) console.log(`  ok   ${msg}`);
  else { failures++; console.log(`  FAIL ${msg}`); }
}

const browser = await chromium.launch({ headless: true });
const consoleErrors = [];

async function newContext(width = 390, seed) {
  const ctx = await browser.newContext({ viewport: { width, height: 780 }, userAgent: UA, isMobile: true, hasTouch: true });
  await ctx.addInitScript((seedJson) => {
    try {
      localStorage.setItem('medkitt-legal-acknowledged', 'true');
      localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString());
      localStorage.setItem('medkitt-banner-dismissed', 'true');
      if (seedJson && !sessionStorage.getItem('__seeded')) {
        sessionStorage.setItem('__seeded', '1');
        for (const [k, v] of Object.entries(JSON.parse(seedJson))) localStorage.setItem(k, v);
      }
    } catch { /* ignore */ }
  }, seed ? JSON.stringify(seed) : null);
  return ctx;
}

async function pageIn(ctx) {
  const page = await ctx.newPage();
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const t = m.text();
    const loc = m.location()?.url || '';
    if (/sw\.js/.test(t) || /sw\.js/.test(loc)) return;
    if (/bad HTTP response code \(404\).*fetching the script/.test(t)) return; // the service-worker script (/sw.js) is deliberately absent
    if (/Failed to load resource.*404/.test(t) && !loc) return; // sw.js request has no location in some builds
    consoleErrors.push(`${t} @ ${loc}`);
  });
  page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${e.message}`));
  return page;
}

const newPage = async (width, seed) => pageIn(await newContext(width, seed));

const store = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), KEY);
const activeTitle = (page) => page.locator('.decision-card--active .decision-card__title').last().innerText();

async function openHome(page) {
  await page.goto(`${BASE}/app.html#/`);
  await page.waitForSelector('.dashboard');
}
async function openTree(page, id) {
  await page.evaluate((h) => { window.location.hash = h; }, `#/tree/${id}`);
  await page.waitForSelector('.consult-flow-header');
  await page.waitForSelector('.decision-card--active');
}
async function clickOption(page, label) {
  const active = page.locator('.decision-card--active').last();
  // null = "Continue" if the card has one (smart skip may already have advanced past an info card)
  const btn = label === null ? active.locator('.btn-3d', { hasText: 'Continue' }) : active.locator('.btn-3d', { hasText: label });
  if (label === null && (await btn.count()) === 0) return;
  await btn.first().click();
  await page.waitForTimeout(120);
}
async function answerPath(page, path) { for (const l of path) await clickOption(page, l); }
async function firstButton(page) {
  await page.locator('.decision-card--active').last().locator('.btn-3d').first().click();
  await page.waitForTimeout(120);
}
async function goHome(page) {
  await page.locator('.consult-flow-header__home').click();
  await page.waitForSelector('.dashboard');
}
const rows = (page) => page.locator('.open-consult-row');

async function makeDkaAndStroke(page) {
  await openHome(page);
  await openTree(page, 'dka');
  await answerPath(page, DKA_PATH);
  check((await activeTitle(page)).includes(POTASSIUM_TITLE), 'DKA answered through to the potassium question');
  await goHome(page);
  await openTree(page, 'stroke');
  await firstButton(page);
  await firstButton(page);
  await goHome(page);
}

try {
  console.log('(a) DKA to potassium, Home, stroke two cards, Home, tap DKA row');
  {
    const page = await newPage();
    await makeDkaAndStroke(page);
    check(await rows(page).count() === 2, 'two rows on Home');
    check((await page.locator('.open-consult-row').first().getAttribute('aria-label')) === null, 'row has no aria-label override (a screen reader reads every line)');
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/home-two-rows.png` });
    const dka = page.locator('.open-consult-row', { has: page.locator('.open-consult-row__title', { hasText: /Diabetic Ketoacidosis|DKA/ }) }).first();
    const rowText = await dka.innerText();
    check(/Waiting on: Serum Potassium Level/.test(rowText) && /started .* ago/.test(rowText) && /last touched .* ago/.test(rowText), 'DKA row shows waiting-on, started and last touched');
    check(/Blue|Purple/.test(rowText) && /Current Glucose Level/.test(rowText), 'row text carries the colour name and the last answer');
    await dka.click();
    await page.waitForSelector('.decision-card--active');
    await page.waitForTimeout(300);
    check((await activeTitle(page)).includes(POTASSIUM_TITLE), 'potassium question is the active card');
    check(await page.locator('.answered-pill').count() >= 5, 'earlier answers shown as answered');
    check((await page.locator('.open-consult-note--resume').innerText()).startsWith('You were here. Last answer:'), '"You were here" note present');
    check(await page.locator('.open-consult-bar').count() === 1, 'open-consult bar present under header');
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/resumed-consult.png` });

    console.log('(b) reload on the consult page resumes the same slot');
    const before = await store(page);
    await page.reload();
    await page.waitForSelector('.decision-card--active');
    await page.waitForTimeout(300);
    const after = await store(page);
    check(after.slots.length === before.slots.length && after.slots.map((x) => x.id).sort().join() === before.slots.map((x) => x.id).sort().join(), 'same slot, no new slot after reload');
    check((await activeTitle(page)).includes(POTASSIUM_TITLE), 'still on the potassium question after reload');
    check(await page.locator('.open-consult-note--resume').count() === 0, 'no "You were here" note after a reload');

    console.log('(c) opening DKA again from Home creates a second slot; Go to it lands on the first');
    await goHome(page);
    const recent = page.locator('.dashboard-consult-keys__key', { hasText: /Ketoacidosis|DKA/ }).first();
    if (await recent.count()) await recent.click();
    if (!/#\/tree\/dka$/.test(page.url())) await openTree(page, 'dka');
    await page.waitForSelector('.open-consult-note--other');
    check((await activeTitle(page)).includes('Suspected Diabetic Ketoacidosis'), 'a fresh DKA consult started at its first card');
    const noteText = await page.locator('.open-consult-note--other').innerText();
    check(/^Another .* consult is open: \w+, waiting on: Serum Potassium Level \u2014 Critical Gate\./.test(noteText), `same-consult note reads correctly (${noteText.replace(/\n/g, ' ')})`);
    const mid = await store(page);
    check(mid.slots.length === 3 && mid.slots.filter((s) => s.session.treeId === 'dka').length === 2, 'two separate DKA slots exist');
    await page.locator('.open-consult-note--other button', { hasText: 'Go to it' }).click();
    await page.waitForTimeout(300);
    check((await activeTitle(page)).includes(POTASSIUM_TITLE), 'Go to it lands on the potassium question');
    check(await page.locator('.open-consult-note--other').count() === 0, 'note gone after Go to it');
    const afterGo = await store(page);
    check(afterGo.slots.length === 2, 'the empty new slot was discarded');

    console.log('(e) close with confirmation removes the row');
    await page.locator('.open-consult-bar button', { hasText: 'Close this consult' }).click();
    check((await page.locator('.open-consult-bar').innerText()).includes('Close this consult for good?'), 'confirmation asked inline');
    await page.locator('.open-consult-bar button', { hasText: 'Keep it open' }).click();
    check(await page.locator('.open-consult-bar button', { hasText: 'Close this consult' }).count() === 1, 'Keep it open dismisses the question');
    await page.locator('.open-consult-bar button', { hasText: 'Close this consult' }).click();
    await page.locator('.open-consult-bar button', { hasText: 'Yes, close it' }).click();
    await page.waitForSelector('.dashboard');
    check(await rows(page).count() === 1, 'one row left after closing');
    check(!(await rows(page).first().innerText()).includes('Serum Potassium'), 'the closed DKA row is the one that went');

    console.log('(h) 375px width: no horizontal scroll on Home with rows');
    await page.setViewportSize({ width: 375, height: 780 });
    await page.waitForTimeout(200);
    const scroll = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, c: document.documentElement.clientWidth, m: document.getElementById('main-content')?.scrollWidth, mc: document.getElementById('main-content')?.clientWidth }));
    check(scroll.w <= scroll.c && (scroll.m ?? 0) <= (scroll.mc ?? 0), `no horizontal scroll at 375px (${JSON.stringify(scroll)})`);
    const h = await rows(page).first().evaluate((el) => el.getBoundingClientRect().height);
    check(h >= 44, `row is at least 44px tall (${Math.round(h)})`);
    await page.context().close();
  }

  console.log('(k) consult -> calculators -> history.back() resumes the same slot, answers intact');
  console.log('(j) category list starts a NEW slot; Home still lists the first DKA row at potassium');
  {
    const page = await newPage();
    await openHome(page);
    await openTree(page, 'dka');
    await answerPath(page, DKA_PATH);
    check((await activeTitle(page)).includes(POTASSIUM_TITLE), 'DKA answered to the potassium question');
    const first = await store(page);
    await page.evaluate(() => { window.location.hash = '#/calculators'; });
    await page.waitForFunction(() => !document.querySelector('.consult-flow-header'));
    await page.waitForTimeout(200);
    await page.goBack();
    await page.waitForSelector('.decision-card--active');
    await page.waitForTimeout(300);
    check((await activeTitle(page)).includes(POTASSIUM_TITLE), '(k) potassium question is the active card after back from calculators');
    check(await page.locator('.answered-pill').count() >= 5, '(k) answered cards still shown');
    const back = await store(page);
    check(back.slots[0].id === first.slots[0].id && back.slots.length === 1, '(k) same slot, no new slot');

    await page.evaluate(() => { window.location.hash = '#/category/nephro-rheum-endo'; });
    await page.waitForSelector('.specialty-view__list');
    await page.locator('.specialty-view__list .btn-3d', { hasText: /^\s*Diabetic Ketoacidosis/ }).first().click();
    await page.waitForSelector('.open-consult-note--other');
    check((await activeTitle(page)).includes('Suspected Diabetic Ketoacidosis'), '(j) tapping the consult in the category list starts at the first card');
    const note = await page.locator('.open-consult-note--other').innerText();
    check(/^Another .* consult is open: \w+, waiting on: Serum Potassium Level/.test(note), `(j) "Another ... consult is open" note shown (${note.replace(/\n/g, ' ')})`);
    const two = await store(page);
    check(two.slots.length === 2 && two.slots.some((x) => x.id !== first.slots[0].id), '(j) a new slot was created');
    await goHome(page);
    check(await rows(page).count() === 1, '(j) Home lists one row (the empty new slot is not listed)');
    check(/Waiting on: Serum Potassium Level/.test(await rows(page).first().innerText()), '(j) the first DKA row is still at the potassium question');
    const rowSlot = await rows(page).first().getAttribute('data-slot-id');
    check(rowSlot === first.slots[0].id, '(j) it is the first slot');
    await page.context().close();
  }

  console.log('(l) two tabs in one browser context keep their own slots');
  {
    const ctx = await newContext();
    const A = await pageIn(ctx);
    await A.goto(`${BASE}/app.html#/`); await A.waitForSelector('.dashboard');
    await openTree(A, 'dka'); await firstButton(A); await firstButton(A);
    const B = await pageIn(ctx);
    await B.goto(`${BASE}/app.html#/`); await B.waitForSelector('.dashboard');
    await openTree(B, 'stroke'); await firstButton(B); await firstButton(B);
    await firstButton(A);
    const st = await store(A);
    const dka = st.slots.filter((x) => x.session.treeId === 'dka');
    const stroke = st.slots.filter((x) => x.session.treeId === 'stroke');
    check(st.slots.length === 2 && dka.length === 1 && stroke.length === 1, 'exactly two slots, one per consult');
    check(dka[0].session.history.length === 3 && /Ketoacidosis/.test(dka[0].title), 'DKA slot has its own 3 steps and its own title');
    check(stroke[0].session.history.length === 2 && /Stroke/.test(stroke[0].title), 'stroke slot has its own 2 steps and its own title');
    await A.reload(); await A.waitForSelector('.consult-flow-header'); await A.waitForTimeout(300);
    await B.reload(); await B.waitForSelector('.consult-flow-header'); await B.waitForTimeout(300);
    check(/Diabetic/.test(await A.locator('.consult-flow-header__title-text').innerText()) && await A.locator('.answered-pill').count() >= 3, 'tab A reload resumes DKA');
    check(/Stroke/.test(await B.locator('.consult-flow-header__title-text').innerText()) && await B.locator('.answered-pill').count() >= 2, 'tab B reload resumes stroke');
    await ctx.close();
  }

  console.log('(m) legacy session + direct load of the consult page resumes it');
  {
    const legacy = { treeId: 'dka', currentNodeId: 'dka-severity-assess', history: ['dka-start'], answers: { 'dka-start': 'Confirmed DKA' }, startedAt: Date.now() - 60000 };
    const page = await newPage(390, { 'em-tree-session': JSON.stringify(legacy) });
    await page.goto(`${BASE}/app.html#/tree/dka`);
    await page.waitForSelector('.decision-card--active');
    await page.waitForTimeout(300);
    check((await activeTitle(page)).includes('DKA Severity Classification'), 'resumed at the saved card');
    check(await page.locator('.answered-pill').count() === 1, 'its answered card is shown');
    check(await page.locator('.open-consult-note--other').count() === 0, 'no "Another ... consult is open" note');
    await goHome(page);
    const st = await store(page);
    check(st.slots.length === 1 && await rows(page).count() === 1, 'Home shows one row, no second slot');
    check(!/No answers yet/.test(await rows(page).first().innerText()), 'the row does not say "No answers yet"');
    await page.context().close();
  }

  console.log('(n) deep link to a node: answers survive a reload, hash is the plain consult hash');
  {
    const page = await newPage();
    await openHome(page);
    await page.evaluate(() => { window.location.hash = '#/tree/dka/node/dka-severity-assess'; });
    await page.waitForSelector('.decision-card--active');
    await page.waitForTimeout(300);
    check((await activeTitle(page)).includes('DKA Severity Classification'), 'deep link landed on the node');
    check(await page.evaluate(() => location.hash) === '#/tree/dka', 'hash replaced with #/tree/dka after the jump');
    await firstButton(page); await firstButton(page);
    const before = (await store(page)).slots[0].session.history.length;
    await page.reload();
    await page.waitForSelector('.decision-card--active');
    await page.waitForTimeout(400);
    check(await page.locator('.answered-pill').count() >= 2, 'answers intact after reload');
    check((await store(page)).slots[0].session.history.length === before && before >= 2, 'stored history unchanged by the reload');
    await page.context().close();
  }

  console.log('(o) a jump keeps the slot: answer three, jump, Home, still listed');
  {
    const page = await newPage();
    await openHome(page);
    await openTree(page, 'dka');
    await answerPath(page, DKA_PATH.slice(0, 3));
    await page.evaluate(() => window.dispatchEvent(new CustomEvent('medkitt-jump-node', { detail: 'dka-risk-factors' })));
    await page.waitForTimeout(250);
    check(await page.locator('.open-consult-bar').count() === 1, 'bar with Close is shown after the jump');
    await goHome(page);
    check(await rows(page).count() === 1, 'row still listed after Home');
    check(/Waiting on: Special Populations/.test(await rows(page).first().innerText()), 'row waits on the jumped-to node');
    await page.context().close();
  }

  console.log('(p) Reset then Home: no Undo toast left on Home');
  {
    const page = await newPage();
    await openHome(page);
    await openTree(page, 'dka');
    await answerPath(page, DKA_PATH.slice(0, 3));
    await page.locator('.consult-flow-header__reset').click();
    await page.waitForTimeout(200);
    check(await page.getByText('Undo', { exact: true }).count() === 1, 'Undo toast shown after Reset');
    await goHome(page);
    await page.waitForTimeout(200);
    check(await page.getByText('Undo', { exact: true }).count() === 0, 'no Undo toast on Home');
    await page.context().close();
  }

  console.log('(q) consult with answers, Home, browser Back: same slot, answers intact');
  {
    const page = await newPage();
    await openHome(page);
    await openTree(page, 'dka');
    await answerPath(page, DKA_PATH.slice(0, 3));
    const first = await store(page);
    const n = first.slots[0].session.history.length;
    await goHome(page);
    await page.goBack();
    await page.waitForSelector('.decision-card--active');
    await page.waitForTimeout(400);
    const st = await store(page);
    check(st.slots.length === 1 && st.slots[0].id === first.slots[0].id, 'same slot, no second slot');
    check(st.slots[0].session.history.length === n && await page.locator('.answered-pill').count() >= 3, 'answers intact');
    check(await page.locator('.open-consult-note--other').count() === 0, 'no "Another ... consult is open" note');
    await page.context().close();
  }

  console.log('(r) six open: opening one of the six again resumes it, no cap message');
  {
    const page = await newPage();
    await openHome(page);
    for (const id of ['dka', 'stroke', 'peds-asthma-exacerbation', 'sepsis', 'status-epilepticus', 'anaphylaxis']) {
      await openTree(page, id); await firstButton(page); await firstButton(page); await goHome(page);
    }
    const before = await store(page);
    await page.evaluate(() => { window.location.hash = '#/tree/dka'; });
    await page.waitForSelector('.decision-card--active');
    await page.waitForTimeout(400);
    check(page.url().endsWith('#/tree/dka'), 'stayed on the consult page');
    check(await page.locator('.answered-pill').count() >= 2, 'the existing DKA slot was resumed with its answers');
    const after = await store(page);
    check(after.slots.length === 6 && after.slots.map((x) => x.id).sort().join() === before.slots.map((x) => x.id).sort().join(), 'no slot created');
    await goHome(page);
    await page.waitForTimeout(300);
    check((await page.locator('.open-consult-cap-message').innerText()) === '', 'no cap message on Home');
    await page.context().close();
  }

  console.log('(s) category -> consult -> category by hash -> same consult is a NEW slot; browser Back/Forward');
  {
    const page = await newPage();
    await openHome(page);
    const CAT = '#/category/nephro-rheum-endo';
    const tapDka = async () => {
      await page.waitForSelector('.specialty-view__list');
      await page.locator('.specialty-view__list .btn-3d', { hasText: /^\s*Diabetic Ketoacidosis/ }).first().click();
      await page.waitForSelector('.decision-card--active');
      await page.waitForTimeout(250);
    };
    await page.evaluate((h) => { window.location.hash = h; }, CAT);
    await tapDka();
    await firstButton(page); await firstButton(page);
    const s1 = (await store(page)).slots[0].id;
    await page.evaluate((h) => { window.location.hash = h; }, CAT);
    await tapDka();
    const st = await store(page);
    check(st.slots.length === 2 && !!st.slots.find((x) => x.id !== s1), 'tapping the same consult again from the category list starts a NEW slot');
    check(await page.locator('.open-consult-note--other').count() === 1 && await page.locator('.answered-pill').count() === 0, 'it starts at the first card with the "Another ..." note');
    await page.goBack(); // the new consult is at its first card: Back leaves it for the category list
    await page.waitForSelector('.specialty-view__list');
    await page.waitForTimeout(250);
    check((await store(page)).slots.length === 1, 'the empty new slot was discarded on leaving');
    await page.goBack(); // back to the answered consult entry
    await page.waitForSelector('.decision-card--active');
    await page.waitForTimeout(400);
    const back = await store(page);
    check(back.slots.length === 1 && back.slots[0].id === s1 && await page.locator('.answered-pill').count() >= 2, 'browser Back to the first consult resumes its slot with answers');
    await page.goForward();
    await page.waitForSelector('.specialty-view__list');
    await page.goForward(); // the entry of the discarded slot: a fresh slot, never the old one
    await page.waitForSelector('.decision-card--active');
    await page.waitForTimeout(400);
    const fwd = await store(page);
    check(fwd.slots.some((x) => x.id === s1 && x.session.history.length >= 2), 'Forward leaves the first slot untouched');
    await page.context().close();
  }

  console.log('(t) six look-and-leave deep-link lookups leave no rows and do not fill the cap');
  {
    const page = await newPage();
    await openHome(page);
    for (const n of ['dka-severity-assess', 'dka-risk-factors', 'dka-workup-labs', 'dka-exclude', 'dka-moderate-ketosis', 'dka-bohb-interpret']) {
      await page.evaluate((h) => { window.location.hash = h; }, `#/tree/dka/node/${n}`);
      await page.waitForSelector('.decision-card--active');
      await page.waitForTimeout(200);
      await goHome(page);
    }
    check(await rows(page).count() === 0, 'Home shows no rows after six lookups');
    check(((await store(page))?.slots ?? []).length === 0, 'no slots kept');
    await page.evaluate(() => { window.location.hash = '#/tree/sepsis'; });
    await page.waitForSelector('.decision-card--active');
    check(page.url().endsWith('#/tree/sepsis'), 'a seventh consult opens normally');
    await goHome(page);
    await page.waitForTimeout(300);
    check((await page.locator('.open-consult-cap-message').innerText()) === '', 'no cap message');
    await page.context().close();
  }

  console.log('(u) a link to another node of the consult you are in does not fork a second slot');
  {
    for (const hash of ['#/tree/dka/node/dka-risk-factors', '#/node/dka-risk-factors']) {
      const page = await newPage();
      await openHome(page);
      await openTree(page, 'dka');
      await firstButton(page); await firstButton(page);
      await page.evaluate((h) => { window.location.hash = h; }, hash);
      await page.waitForTimeout(700);
      await page.waitForSelector('.decision-card--active');
      await goHome(page);
      check(await rows(page).count() === 1, `Home shows ONE DKA row after ${hash}`);
      check(((await store(page))?.slots ?? []).length === 1, `one slot after ${hash}`);
      await page.context().close();
    }
  }

  console.log('(v) a saved position whose node no longer exists: new slot, stamped with its real id');
  {
    const seed = { mymedkitt_open_consults: JSON.stringify({ v: 1, closed: [], slots: [{
      id: 'cseedgone', colour: 0, touchedAt: Date.now(), startNodeId: 'dka-start', title: 'Diabetic Ketoacidosis',
      waitingOn: 'x', lastQuestion: 'q', lastAnswer: 'a',
      session: { treeId: 'dka', currentNodeId: 'no-such-node', history: ['dka-start'], answers: { 'dka-start': 'Confirmed DKA' }, startedAt: Date.now() - 60000 } }] }) };
    const page = await newPage(390, seed);
    await openHome(page);
    check(await rows(page).count() === 1, 'the seeded slot is listed');
    await rows(page).first().click();
    await page.waitForSelector('.decision-card--active');
    await page.waitForTimeout(300);
    check((await activeTitle(page)).includes('Suspected Diabetic Ketoacidosis'), 'consult started fresh at its first card');
    const st = await store(page);
    const mk = await page.evaluate(() => history.state && history.state.mkSlot);
    check(!st.slots.some((x) => x.id === 'cseedgone') && st.slots.length === 1 && st.slots[0].id === mk, 'old slot dropped; history.state names the slot the engine really holds');
    await firstButton(page);
    await page.reload();
    await page.waitForSelector('.decision-card--active');
    await page.waitForTimeout(300);
    check(await page.locator('.answered-pill').count() === 1 && (await store(page)).slots.length === 1, 'a reload resumes that slot');
    await page.context().close();
  }

  console.log('(w) a slot closed on another screen: the bar says so, Start it again makes a new slot');
  {
    const ctx = await newContext();
    const A = await pageIn(ctx);
    await A.goto(`${BASE}/app.html#/`); await A.waitForSelector('.dashboard');
    await openTree(A, 'dka'); await firstButton(A); await firstButton(A);
    const closedId = (await store(A)).slots[0].id;
    const B = await pageIn(ctx);
    await B.goto(`${BASE}/app.html#/`); await B.waitForSelector('.dashboard');
    await B.locator('.open-consult-row').first().click();
    await B.waitForSelector('.decision-card--active');
    await B.locator('.open-consult-bar button', { hasText: 'Close this consult' }).click();
    await B.locator('.open-consult-bar button', { hasText: 'Yes, close it' }).click();
    await B.waitForSelector('.dashboard');
    await firstButton(A); // answer on the screen whose slot was closed
    check((await A.locator('.open-consult-bar--closed').innerText()).includes('This consult was closed on another screen.'), 'the closed line is shown in the bar\'s place');
    check(((await store(A))?.slots ?? []).every((x) => x.id !== closedId), 'the closed slot was not resurrected');
    await A.locator('.open-consult-bar button', { hasText: 'Start it again' }).click();
    await A.waitForTimeout(250);
    check((await activeTitle(A)).includes('Suspected Diabetic Ketoacidosis') && await A.locator('.answered-pill').count() === 0, 'Start it again begins at the first card');
    await firstButton(A);
    const st = await store(A);
    check(st.slots.length === 1 && st.slots[0].id !== closedId && st.slots[0].session.history.length === 1, 'answers now land in a new slot');
    check(await A.locator('.open-consult-bar--closed').count() === 0, 'the closed line is gone');
    await ctx.close();
  }

  console.log('(d) opening a consult and leaving without answering leaves no row');
  {
    const page = await newPage();
    await openHome(page);
    await openTree(page, 'dka');
    await goHome(page);
    check(await rows(page).count() === 0, 'no rows');
    check(await page.locator('.dashboard-open-consults').count() === 0, 'no Open consults section');
    const st = await store(page);
    check(!st || st.slots.length === 0, 'no slot kept in storage');
    await page.context().close();
  }

  console.log('(f) six open, a seventh shows the message on Home and creates nothing');
  {
    const page = await newPage();
    await openHome(page);
    for (const id of ['dka', 'stroke', 'peds-asthma-exacerbation', 'sepsis', 'status-epilepticus', 'anaphylaxis']) {
      await openTree(page, id);
      await firstButton(page);
      await firstButton(page);
      await goHome(page);
    }
    const six = await rows(page).count();
    check(six === 6, `six rows (${six})`);
    const before = JSON.stringify((await store(page)).slots.map((s) => s.id).sort());
    await page.evaluate(() => { window.location.hash = '#/tree/pe-treatment'; });
    await page.waitForFunction(() => (document.querySelector('.open-consult-cap-message')?.textContent || '').length > 0);
    check((await page.locator('.open-consult-cap-message').innerText()) === 'Six consults are open. Close one first.', 'message shown on Home');
    check((await page.locator('.open-consult-cap-message').getAttribute('aria-live')) === 'polite', 'message sits in a live region that existed before its text');
    check((await page.locator('.open-consult-cap-message').getAttribute('role')) === 'status', 'message has role=status');
    check(page.url().endsWith('#/'), 'navigated Home');
    check(JSON.stringify((await store(page)).slots.map((s) => s.id).sort()) === before, 'nothing created');
    await openHome(page); // re-render Home: message shows once
    await page.evaluate(() => { window.location.hash = '#/calculators'; });
    await page.waitForTimeout(150);
    await page.evaluate(() => { window.location.hash = '#/'; });
    await page.waitForSelector('.dashboard');
    await page.waitForTimeout(300);
    check((await page.locator('.open-consult-cap-message').innerText()) === '', 'message is shown once');
    await page.context().close();
  }

  console.log('(g) legacy em-tree-session migrates to a row and the legacy key is gone');
  {
    const legacy = { treeId: 'dka', currentNodeId: 'dka-severity-assess', history: ['dka-start'], answers: { 'dka-start': 'Confirmed DKA' }, startedAt: Date.now() - 5 * 60000 };
    const page = await newPage(390, { 'em-tree-session': JSON.stringify(legacy) });
    await openHome(page);
    check(await rows(page).count() === 1, 'one row from the legacy session');
    const legacyRow = await rows(page).first().innerText();
    check(!/No answers yet/.test(legacyRow) && /Diabetic Ketoacidosis/.test(legacyRow), `legacy row shows the consult title and never "No answers yet" (${legacyRow.replace(/\n/g, ' / ')})`);
    check(await page.evaluate(() => localStorage.getItem('em-tree-session')) === null, 'legacy key removed');
    await rows(page).first().click();
    await page.waitForSelector('.decision-card--active');
    await page.waitForTimeout(300);
    check((await activeTitle(page)).includes('DKA Severity Classification'), 'legacy row opens at the saved card');
    check(await page.locator('.answered-pill').count() === 1, 'legacy answer is shown');
    const st = await store(page);
    check(st.slots[0].title !== '' && st.slots[0].waitingOn !== '', 'display strings filled on first restore');
    check(await page.evaluate(() => localStorage.getItem('em-tree-session')) === null, 'nothing wrote the legacy key back');
    await page.context().close();
  }

  console.log('(x) header logo goes Home and keeps the consult; a row can be closed from Home');
  {
    const page = await newPage();
    await openHome(page);
    await openTree(page, 'dka');
    await answerPath(page, DKA_PATH.slice(0, 3));
    const pillsBefore = await page.locator('.answered-pill').count();
    await page.locator('.app-header a.logo').click();
    await page.waitForSelector('.dashboard');
    check(await rows(page).count() === 1, 'logo: one row on Home');
    const row = await rows(page).first().innerText();
    check(!/No answers yet/.test(row), `logo: row carries the answers (${row.replace(/\n/g, ' / ')})`);
    await rows(page).first().click();
    await page.waitForSelector('.decision-card--active');
    await page.waitForTimeout(300);
    check(pillsBefore >= 3 && await page.locator('.answered-pill').count() === pillsBefore, 'logo: answers intact on return');
    await goHome(page);
    await openTree(page, 'stroke');
    await firstButton(page);
    await goHome(page);
    check(await rows(page).count() === 2, 'two rows before closing');
    const item = page.locator('.open-consult-item').filter({ hasText: 'Diabetic Ketoacidosis' });
    await item.locator('.open-consult-close').click();
    check(await item.locator('.open-consult-confirm').isVisible(), 'close asks first');
    check((await store(page)).slots.length === 2, 'nothing removed before confirming');
    await item.locator('button', { hasText: 'Keep it open' }).click();
    check(await item.locator('.open-consult-confirm').isHidden() && await rows(page).count() === 2, 'Keep it open leaves the row');
    await item.locator('.open-consult-close').click();
    await item.locator('button', { hasText: 'Close it' }).click();
    check(await rows(page).count() === 1, 'row gone after confirming');
    const st = await store(page);
    check(st.slots.length === 1 && st.slots[0].session.treeId === 'stroke' && st.closed.length === 1, 'store holds only the other consult; id recorded as closed');
    await page.locator('.open-consult-close').click();
    await page.locator('.open-consult-confirm button', { hasText: 'Close it' }).click();
    check(await page.locator('.dashboard-open-consults').count() === 0, 'section disappears with the last row');
    await page.reload();
    await page.waitForSelector('.dashboard');
    check(await rows(page).count() === 0, 'still closed after reload');
    await page.context().close();
  }
} catch (err) {
  failures++;
  console.log('  FAIL script error:', err && err.stack ? err.stack : err);
}

console.log('(i) console errors');
check(consoleErrors.length === 0, `no console errors other than /sw.js${consoleErrors.length ? ': ' + consoleErrors.join(' | ') : ''}`);

await browser.close();
console.log(failures === 0 ? '\nALL PASSED' : `\n${failures} FAILED`);
process.exit(failures === 0 ? 0 : 1);
