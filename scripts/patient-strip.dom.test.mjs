// The patient strip: numbers typed on Home for the consult a result opens, shown as removable keys in the open-consult bar (real Chromium against docs/). Run: node --test scripts/patient-strip.dom.test.mjs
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




const BAR = '.open-consult-bar';
const KEYS = '.patient-strip__val';
const now0 = () => Date.now();
const fact = (value, unit, at, extra = {}) => ({ value, unit, at, source: 'typed', ...extra });
function seedDoc(facts, startedAgo = 30000) {
  const t = Date.now();
  const slot = { id: 'cseed00t13', colour: 0, touchedAt: t, session: { treeId: 'potassium', currentNodeId: 'k-hyper-ecg', history: ['k-start'], answers: { 'k-start': 'Hyperkalemia (K+ > 5.5 mEq/L)' }, startedAt: t - startedAgo }, startNodeId: 'k-start', title: 'Potassium Disorders', waitingOn: 'Check ECG Immediately', lastQuestion: 'Potassium Level', lastAnswer: 'Hyperkalemia (K+ > 5.5 mEq/L)' };
  if (facts) slot.facts = facts;
  return { v: 1, slots: [slot], closed: [] };
}
const five = (at = Date.now()) => ({ age: fact(68, 'y', at), sex: fact('male', '', at), weight: fact(80, 'kg', at), k: fact(6.8, 'mEq/L', at, { shown: '6.8' }), sbp: fact(82, 'mmHg', at), dbp: fact(40, 'mmHg', at) });

async function home(doc) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block', hasTouch: true, isMobile: true });
  await noLiveDb(ctx);
  await ctx.addInitScript((d) => {
    if (sessionStorage.getItem('test-seeded')) return;
    sessionStorage.setItem('test-seeded', '1');
    localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true');
    if (d) localStorage.setItem('mymedkitt_open_consults', JSON.stringify(d));
  }, doc ?? null);
  const page = await ctx.newPage(); const errs = [], reqs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !/Service worker registration failed|sw\.js/.test(m.text())) errs.push(m.text()); });
  page.on('request', (r) => reqs.push(r.url() + ' ' + (r.postData() || '')));
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('.dashboard-hero-search__input');
  await page.waitForTimeout(2000);
  return { ctx, page, errs, reqs };
}
async function resume(page) {
  await page.locator('.open-consult-row').first().click();
  await page.waitForSelector('.consult-flow-header');
  await page.waitForTimeout(600);
}
const keys = (page) => page.locator(KEYS).allTextContents();
const barBox = async (page) => { await page.evaluate(() => document.getElementById('main-content')?.scrollTo(0, 0)); return page.locator(BAR).boundingBox(); };

test('a Home search tapped on a consult step puts the typed numbers on that new consult, and nothing is stored but the slot', async () => {
  const { ctx, page, errs, reqs } = await home();
  const q = '68yo 80kg k 6.8 hyperkalemia';
  await page.fill('.dashboard-hero-search__input', q);
  await page.waitForTimeout(900);
  await page.locator('.dashboard-hero-search__result', { hasText: 'Hyperkalemia Severity' }).tap();
  await page.waitForSelector('.consult-flow-header');
  await page.waitForTimeout(800);
  assert.deepEqual(await keys(page), ['68 y', '80 kg', 'K 6.8']);
  assert.equal(await page.locator(`${BAR} .open-consult-btn`).count(), 0, 'a consult with no answer yet has nothing to close');
  assert.equal(await page.locator('.patient-strip').getAttribute('aria-label'), 'Numbers typed for this consult');
  const dump = await page.evaluate(() => JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage)]));
  assert.ok(!dump.includes(q) && !dump.includes('rsi-b18-facts'), 'no typed question and no gallery key in storage');
  assert.ok(!reqs.some((r) => /6\.8|68yo|80kg/i.test(r)), 'no request carries a number or the question');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a calculator row, typed-not-sent and a consult opened later bring no numbers', async () => {
  const { ctx, page, errs } = await home();
  await page.fill('.dashboard-hero-search__input', '68yo 80kg k 6.8 hyperkalemia');
  await page.waitForTimeout(900);
  await page.locator('.dashboard-hero-search__result', { hasText: 'HD Hyperkalemia Protocol' }).first().tap();
  await page.waitForTimeout(800);
  await page.evaluate(() => { location.hash = '#/tree/potassium'; });
  await page.waitForSelector('.consult-flow-header');
  await page.waitForTimeout(600);
  assert.equal(await page.locator('.patient-strip').count(), 0);
  await page.evaluate(() => { location.hash = '#/'; });
  await page.waitForTimeout(500);
  await page.fill('.dashboard-hero-search__input', '68yo 80kg k 6.8 hyperkalemia'); // typed, never sent
  await page.evaluate(() => { location.hash = '#/tree/dka'; });
  await page.waitForSelector('.consult-flow-header');
  await page.waitForTimeout(600);
  assert.equal(await page.locator('.patient-strip').count(), 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('five numbers: BP is one key, the bar is 97.5 px, Remove is immediate, Undo restores the stored fact and its time, a second remove joins it', async () => {
  const { ctx, page, errs } = await home(seedDoc(five()));
  await resume(page);
  assert.deepEqual(await keys(page), ['68 y', 'M', '80 kg', 'K 6.8', 'BP 82/40']);
  assert.ok(Math.abs((await barBox(page)).height - 97.5) < 1.5, 'bar height ' + (await barBox(page)).height);
  assert.equal((await page.locator('.open-consult-btn').boundingBox()).height, 44, 'Close keeps its 44 px');
  assert.equal(await page.locator(`${BAR} input`).count(), 0, 'no input in the strip');
  assert.equal(await page.locator('.patient-strip__fact').first().getAttribute('aria-label'), 'Remove 68 y');
  const before = await page.evaluate(() => JSON.parse(localStorage.getItem('mymedkitt_open_consults')).slots[0].facts);
  await page.locator('.patient-strip__fact', { hasText: 'K 6.8' }).tap();
  assert.deepEqual(await keys(page), ['68 y', 'M', '80 kg', 'BP 82/40']);
  assert.equal(await page.locator('.patient-strip__undo').getAttribute('aria-label'), 'Undo remove K 6.8');
  await page.locator('.patient-strip__fact', { hasText: '80 kg' }).tap();
  assert.equal(await page.locator('.patient-strip__undo').getAttribute('aria-label'), 'Undo remove K 6.8, 80 kg');
  await page.locator('.patient-strip__undo').tap();
  assert.deepEqual(await keys(page), ['68 y', 'M', '80 kg', 'K 6.8', 'BP 82/40']);
  const after = await page.evaluate(() => JSON.parse(localStorage.getItem('mymedkitt_open_consults')).slots[0].facts);
  assert.deepEqual(after, before, 'the original stored facts, times included');
  await page.locator('.patient-strip__fact', { hasText: 'BP' }).tap();
  const bp = await page.evaluate(() => JSON.parse(localStorage.getItem('mymedkitt_open_consults')).slots[0].facts);
  assert.ok(!bp.sbp && !bp.dbp, 'BP removes both keys');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('Close this consult with numbers: the question spans, Yes close it clears the slot and its numbers', async () => {
  const { ctx, page, errs } = await home(seedDoc(five()));
  await resume(page);
  await page.locator(`${BAR} .open-consult-btn`, { hasText: 'Close this consult' }).tap();
  await page.evaluate(() => document.getElementById('main-content')?.scrollTo(0, 0));
  const [t, a, s] = await page.evaluate((sels) => sels.map((q) => { const r = document.querySelector(q).getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; }),
    ['.open-consult-bar__text', '.open-consult-bar__actions', '.patient-strip']);
  assert.ok(t.height > 0 && a.height > 0 && s.height > 0, 'the sentence, its buttons and the keys are all on screen');
  assert.ok(t.y < a.y && a.y + a.height <= s.y + 1, 'sentence, then its buttons, then the keys');
  await page.locator('.open-consult-btn--confirm').tap();
  await page.waitForTimeout(500);
  const doc = await page.evaluate(() => JSON.parse(localStorage.getItem('mymedkitt_open_consults')));
  assert.equal(doc.slots.length, 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('numbers typed over an hour ago say so once; past 6 h the line says old and the keys are dashed, still removable', async () => {
  const hour = 3600e3;
  const a = await home(seedDoc(five(Date.now() - 90 * 60000)));
  await resume(a.page);
  assert.equal(await a.page.locator('.patient-strip__agoline').textContent(), 'typed 1 h 30 min ago');
  assert.equal(await a.page.locator('.patient-strip__fact--stale').count(), 0);
  await a.ctx.close();
  const b = await home(seedDoc(five(Date.now() - 7 * hour - 60000)));
  await resume(b.page);
  assert.match(await b.page.locator('.patient-strip__agoline').textContent(), /^old, typed 7 h \d+ min ago$/);
  assert.equal(await b.page.locator('.patient-strip__fact--stale').count(), 5);
  assert.equal(await b.page.locator('.patient-strip__fact--stale').first().evaluate((e) => getComputedStyle(e).borderStyle), 'dashed');
  await b.page.locator('.patient-strip__fact', { hasText: 'K 6.8' }).tap();
  assert.equal(await b.page.locator('.patient-strip__fact').count(), 4);
  assert.deepEqual(b.errs, []);
  await b.ctx.close();
});

test('ten numbers wrap to as many rows as needed, none hidden, no sideways scroll', async () => {
  const at = Date.now();
  const f = { ...five(at), na: fact(128, 'mEq/L', at), cr: fact(2.4, 'mg/dL', at, { shown: '2.4' }), glucose: fact(95, 'mg/dL', at), hr: fact(110, 'bpm', at), spo2: fact(94, '%', at) };
  const { ctx, page } = await home(seedDoc(f));
  await resume(page);
  assert.equal(await page.locator('.patient-strip__fact').count(), 10);
  assert.ok(await page.evaluate(() => { const m = document.getElementById('main-content'); return m.scrollWidth <= m.clientWidth && document.documentElement.scrollWidth <= innerWidth; }));
  assert.ok(await page.locator('.patient-strip__fact').evaluateAll((els) => els.every((e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; })));
  await ctx.close();
});

test('with no numbers the bar is exactly today: one row, no strip, Close at 44 px', async () => {
  const { ctx, page } = await home(seedDoc(null));
  await resume(page);
  assert.equal(await page.locator('.patient-strip').count(), 0);
  assert.ok(!(await page.locator(BAR).getAttribute('class')).includes('--strip'));
  assert.equal((await barBox(page)).height, 47.5);
  assert.equal(await page.locator(`${BAR} > *`).count(), 2, 'tag and actions only');
  await ctx.close();
});

test('focus: Remove moves it to Undo, Undo moves it to the restored key', async () => {
  const { ctx, page, errs } = await home(seedDoc(five()));
  await resume(page);
  await page.locator('.patient-strip__fact', { hasText: 'K 6.8' }).focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement?.className), 'patient-strip__undo');
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Remove K 6.8');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('Undo expiry keeps focus inside the strip (first key) when it was there', async () => {
  const { ctx, page } = await home(seedDoc(five()));
  await resume(page);
  await page.locator('.patient-strip__fact', { hasText: 'K 6.8' }).focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(6600);
  assert.equal(await page.locator('.patient-strip__undo').count(), 0);
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Remove 68 y');
  await ctx.close();
});

test('the age line updates while the strip stays mounted (30 s clock), and a redraw does not steal focus', async () => {
  const at = Date.now() - 59 * 60000 - 30000;
  const { ctx, page } = await home(seedDoc(five(at)));
  await resume(page);
  assert.equal(await page.locator('.patient-strip__agoline').count(), 0, 'not yet an hour');
  await page.locator('.patient-strip__fact', { hasText: '80 kg' }).focus();
  await page.clock.install({ time: Date.now() });
  await page.clock.runFor(130000);
  assert.match(await page.locator('.patient-strip__agoline').textContent(), /^typed 1 h \d+ min ago$/);
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Remove 80 kg');
  await ctx.close();
});

test('a consult closed on another screen replaces the bar in place (not under the cards)', async () => {
  const { ctx, page } = await home(seedDoc(five()));
  await resume(page);
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('mymedkitt_open_consults')); d.closed.push(d.slots[0].id); d.slots = []; localStorage.setItem('mymedkitt_open_consults', JSON.stringify(d)); document.dispatchEvent(new Event('visibilitychange')); });
  await page.waitForTimeout(300);
  assert.equal(await page.locator('.open-consult-bar').count(), 1);
  assert.equal(await page.locator('.open-consult-bar--closed').count(), 1);
  assert.equal(await page.evaluate(() => document.querySelector('.open-consult-bar--closed').nextElementSibling?.classList.contains('consult-search')), true);
  await ctx.close();
});

// The 30 s redraw (and the one when the phone wakes) must leave keyboard and VoiceOver focus on the same button.
const focused = (page) => page.evaluate(() => { const e = document.activeElement; return e && e !== document.body ? (e.querySelector('.patient-strip__val')?.textContent ?? e.textContent) : 'BODY'; });
async function redraws(page) {
  // 65 s later by the clock, then the wake-up redraw (the 30 s timer calls the same function)
  await page.evaluate(() => { document.querySelector('.open-consult-bar').dataset.before = '1'; const real = Date.now; Date.now = () => real() + 65000; document.dispatchEvent(new Event('visibilitychange')); });
  assert.equal(await page.locator('.open-consult-bar[data-before]').count(), 0, 'the bar was redrawn');
}

test('a redraw keeps focus on Close this consult, Yes close it and Keep it open', async () => {
  for (const label of ['Close this consult', 'Yes, close it', 'Keep it open']) {
    const { ctx, page, errs } = await home(seedDoc(five()));
    await resume(page);
    if (label !== 'Close this consult') await page.locator(`${BAR} .open-consult-btn`, { hasText: 'Close this consult' }).tap();
    await page.locator(`${BAR} button`, { hasText: label }).focus();
    assert.equal(await focused(page), label);
    await redraws(page);
    assert.equal(await focused(page), label);
    assert.deepEqual(errs, []);
    await ctx.close();
  }
});

test('a redraw keeps focus on the button of the same-consult note', async () => {
  const { ctx, page, errs } = await home(seedDoc(five()));
  await page.fill('.dashboard-hero-search__input', '68yo 80kg k 6.8 hyperkalemia');
  await page.waitForTimeout(900);
  await page.locator('.dashboard-hero-search__result', { hasText: 'Hyperkalemia Severity' }).tap();
  await page.waitForSelector('.open-consult-note--other button');
  await page.waitForTimeout(600);
  assert.equal(await page.locator('.patient-strip').count(), 1);
  const go = page.locator('.open-consult-note--other button');
  const label = await go.textContent();
  await go.focus();
  await redraws(page);
  assert.equal(await focused(page), label);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a redraw keeps focus on a lone old number whose label changes with the clock', async () => {
  const at = Date.now();
  const { ctx, page } = await home(seedDoc({ ...five(at), k: fact(6.8, 'mEq/L', at - 90 * 60000, { shown: '6.8' }) }));
  await resume(page);
  const key = page.locator('.patient-strip__fact', { hasText: 'K 6.8' });
  const before = await key.getAttribute('aria-label');
  await key.focus();
  await redraws(page);
  assert.notEqual(await key.getAttribute('aria-label'), before, 'its age moved on');
  assert.equal(await focused(page), 'K 6.8');
  await ctx.close();
});

test('a redraw never takes focus from outside the bar', async () => {
  const { ctx, page } = await home(seedDoc(five()));
  await resume(page);
  await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => !x.closest('.open-consult-bar') && !x.closest('.open-consult-note--other') && x.offsetParent); b.dataset.mine = '1'; b.focus(); });
  await redraws(page);
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.mine), '1');
  await ctx.close();
});

// Back to a consult that was opened, not answered and left: the app discards the empty slot, its numbers wait for Back only.
async function sendHK(page, remove) {
  await page.fill('.dashboard-hero-search__input', '68yo 80kg k 6.8 hyperkalemia');
  await page.waitForTimeout(900);
  if (remove) await page.locator('.dashboard-hero-search__fact', { hasText: remove }).tap();
  await page.locator('.dashboard-hero-search__result', { hasText: 'Hyperkalemia Severity' }).tap();
  await page.waitForSelector('.consult-flow-header');
  await page.waitForTimeout(600);
}
const go = async (page, hash, sel) => { await page.evaluate((h) => { location.hash = h; }, hash); await page.waitForSelector(sel); await page.waitForTimeout(700); };

test('a chip removed on Home does not reach the strip', async () => {
  const { ctx, page, errs } = await home();
  await sendHK(page, '80 kg');
  assert.deepEqual(await keys(page), ['68 y', 'K 6.8']);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('Back from a calculator to the same unanswered consult keeps its numbers', async () => {
  const { ctx, page, errs } = await home();
  await sendHK(page);
  await page.evaluate(() => { location.hash = '#/calculators'; });
  await page.waitForFunction(() => !document.querySelector('.consult-flow-header'));
  await page.waitForTimeout(500);
  await page.goBack();
  await page.waitForSelector('.consult-flow-header');
  await page.waitForTimeout(700);
  assert.deepEqual(await keys(page), ['68 y', '80 kg', 'K 6.8']);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('the same consult opened fresh, after a calculator or after Home, is another patient and gets no numbers', async () => {
  for (const via of ['#/calculators', '#/']) {
    const { ctx, page, errs } = await home();
    await sendHK(page);
    await page.evaluate((h) => { location.hash = h; }, via);
    await page.waitForFunction(() => !document.querySelector('.consult-flow-header'));
    await page.waitForTimeout(500);
    assert.equal(await page.evaluate(() => Object.values(sessionStorage).some(v => /"k":/.test(v))), via !== '#/', 'nothing waits once Home is on screen');
    await go(page, '#/tree/potassium', '.consult-flow-header');
    assert.equal(await page.locator('.patient-strip').count(), 0, 'via ' + via);
    assert.deepEqual(errs, []);
    await ctx.close();
  }
});

// Two patients, same consult. A jump of several history entries must never put patient 2's waiting numbers on patient 1's entry.
const P1 = '30yo 55kg k 7.5 hyperkalemia';
async function sendText(page, q) {
  await page.fill('.dashboard-hero-search__input', q);
  await page.waitForTimeout(900);
  await page.locator('.dashboard-hero-search__result', { hasText: 'Hyperkalemia Severity' }).tap();
  await page.waitForSelector('.consult-flow-header');
  await page.waitForTimeout(600);
}
for (const [name, first, jump] of [
  ['with numbers, history.go(-3)', P1, () => history.go(-3)],
  ['with no numbers, history.go(-3)', 'hyperkalemia severity', () => history.go(-3)],
  ['with numbers, three Backs at once', P1, () => { history.back(); history.back(); history.back(); }],
]) {
  test(`a jump to another patient's visit to the same consult brings no numbers: patient 1 ${name}`, async () => {
    const { ctx, page, errs } = await home();
    await sendText(page, first);
    const entry1 = await page.evaluate(() => navigation.currentEntry.index);
    await go(page, '#/', '.dashboard-hero-search__input');
    await sendText(page, '68yo 80kg k 6.8 hyperkalemia');
    assert.deepEqual(await keys(page), ['68 y', '80 kg', 'K 6.8']);
    await page.evaluate(() => { location.hash = '#/calculators'; });
    await page.waitForTimeout(800);
    await page.evaluate(jump);
    await page.waitForSelector('.consult-flow-header');
    await page.waitForTimeout(1000);
    assert.equal(await page.evaluate(() => navigation.currentEntry.index), entry1, 'on patient 1 entry');
    assert.deepEqual(await keys(page), []);
    assert.ok(!(await page.evaluate(() => localStorage.getItem('mymedkitt_open_consults') || '')).includes('6.8'), 'nor saved on its slot');
    assert.deepEqual(errs, []);
    await ctx.close();
  });
}

test('Home opened in a second tab does not remove the numbers of an unanswered consult in the first', async () => {
  const { ctx, page, errs } = await home();
  await sendText(page, '68yo 80kg k 6.8 hyperkalemia');
  const two = await ctx.newPage();
  await two.goto(base + 'app.html#/');
  await two.waitForSelector('.dashboard-hero-search__input');
  await two.waitForTimeout(1500);
  assert.equal(await two.locator('.open-consult-row:not(.recent-answer-row)').count(), 0, 'an unanswered consult is still not listed');
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  assert.deepEqual(await keys(page), ['68 y', '80 kg', 'K 6.8']);
  await page.evaluate(() => { location.hash = '#/'; });
  await page.waitForTimeout(800);
  assert.ok(!(await page.evaluate(() => localStorage.getItem('mymedkitt_open_consults') || '')).includes('6.8'), 'leaving it still clears them');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('once the consult was closed on another screen the bar stops redrawing', async () => {
  const { ctx, page } = await home(seedDoc(five()));
  await resume(page);
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('mymedkitt_open_consults')); d.closed.push(d.slots[0].id); d.slots = []; localStorage.setItem('mymedkitt_open_consults', JSON.stringify(d)); document.dispatchEvent(new Event('visibilitychange')); });
  await page.evaluate(() => { document.querySelector('.open-consult-bar--closed').dataset.before = '1'; document.dispatchEvent(new Event('visibilitychange')); });
  assert.equal(await page.locator('.open-consult-bar--closed[data-before]').count(), 1);
  await ctx.close();
});
