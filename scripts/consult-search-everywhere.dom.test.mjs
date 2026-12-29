// The consult Search field's second group: "Everywhere in myMedKitt" under this consult's own rows, Recent / Most used
// before anything is typed, and Exit returning once to the step a result was picked from. Real Chromium against docs/.
// Run: NODE_OPTIONS=--preserve-symlinks node --test scripts/consult-search-everywhere.dom.test.mjs
// Not covered: a query that has own rows and nothing app-wide (the app-wide search is fuzzy; none was found), the 'loading' /
// 'limited' status lines, iOS Safari.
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

const SEED = {
  mymedkitt_recents: [
    { id: 'dka', title: 'Diabetic Ketoacidosis', timestamp: 5000 },
    { id: 'anaphylaxis', title: 'Anaphylaxis', timestamp: 4000 },
    { id: 'aacg', title: 'Acute Angle Closure Glaucoma', timestamp: 3000 },
  ],
  mymedkitt_open_counts: {
    dka: { n: 9, title: 'Diabetic Ketoacidosis', last: 5000 },
    anaphylaxis: { n: 7, title: 'Anaphylaxis', last: 4000 },
    sepsis: { n: 3, title: 'Sepsis Seed', last: 2000 },
    'status-epilepticus': { n: 1, title: 'Status Epilepticus Seed', last: 1000 },
  },
};
const OPTS = '.decision-card--active .decision-card__options .btn-3d';
const RESULTS = '.consult-search__results';
const cardTitle = (page) => page.evaluate(() => document.querySelector('.decision-card--active h2, .decision-card--active h3')?.textContent?.trim() || '');
const hash = (page) => page.evaluate(() => location.hash);
const exitLabel = (page) => page.getAttribute('.consult-flow-header__exit', 'aria-label');

async function open(seed = true) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block', hasTouch: true, isMobile: true });
  // Test this build's consult text, not the live database: a consult waits for that reply with no time limit, so one slow reply timed this test out.
  await ctx.route(/supabase\.co/, (r) => r.abort());
  await ctx.addInitScript((s) => {
    localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true');
    if (s) for (const [k, v] of Object.entries(s)) if (localStorage.getItem(k) === null) localStorage.setItem(k, JSON.stringify(v));
  }, seed ? SEED : null);
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(base + 'app.html#/tree/dka');
  await page.waitForSelector('.consult-flow-header', { timeout: 15000 });
  await page.waitForSelector('.decision-card--active', { timeout: 15000 });
  await page.waitForTimeout(500);
  return { ctx, page, errs };
}
const type = async (page, q) => { await page.fill('.consult-search__input', q); await page.waitForTimeout(600); };
const heads = (page) => page.$$eval(`${RESULTS} .consult-search__group`, (l) => l.map((e) => e.textContent));

test('open and empty: Recent and Most used, this consult left out, nobody in both', async () => {
  const { ctx, page, errs } = await open();
  try {
    await page.tap('.consult-search__toggle'); await page.waitForTimeout(400);
    assert.deepEqual(await heads(page), ['Recent', 'Most used']);
    const lists = await page.$$eval(`${RESULTS} .consult-search__everywhere-list`, (ls) => ls.map((u) => ({ role: u.getAttribute('role'), rows: [...u.children].map((li) => ({ text: li.innerText.replace(/\n+/g, ' | '), role: li.getAttribute('role'), tab: li.tabIndex })) })));
    assert.equal(lists.length, 2);
    assert.ok(lists.every((l) => l.role === 'listbox' && l.rows.every((r) => r.role === 'option' && r.tab === 0)));
    const recent = lists[0].rows.map((r) => r.text); const used = lists[1].rows.map((r) => r.text);
    assert.ok(recent.every((t) => !t.includes('Diabetic Ketoacidosis')), 'the open consult is in Recent');
    assert.ok(used.every((t) => !t.includes('Diabetic Ketoacidosis')), 'the open consult is in Most used');
    assert.ok(recent[0].includes('Anaphylaxis') && recent[1].includes('Acute Angle Closure Glaucoma'), recent.join(' // '));
    assert.ok(used.every((t) => !t.includes('Anaphylaxis')), 'Most used repeats a Recent consult');
    assert.ok(used[0].includes('Sepsis Seed') && used[0].includes('Opened 3 times'), used.join(' // '));
    assert.ok(used[1].includes('Status Epilepticus Seed') && used[1].includes('Opened 1 time') && !used[1].includes('times'), used.join(' // '));
    assert.ok(recent[0].includes('Consult'), 'kind word missing');
    // typing back below two characters brings the lists back
    await type(page, 'magnesium'); assert.ok((await heads(page)).includes('Everywhere in myMedKitt'));
    await type(page, 'm'); assert.deepEqual(await heads(page), ['Recent', 'Most used']);
    assert.deepEqual(errs, []);
  } finally { await ctx.close(); }
});

test('open and empty with nothing to list: the box stays hidden', async () => {
  const { ctx, page } = await open(false);
  try {
    await page.evaluate(() => { localStorage.removeItem('mymedkitt_recents'); localStorage.removeItem('mymedkitt_open_counts'); });
    await page.tap('.consult-search__toggle'); await page.waitForTimeout(400);
    assert.equal(await page.$eval(RESULTS, (e) => getComputedStyle(e).display), 'none');
  } finally { await ctx.close(); }
});

test('typed query: own rows first, "In this consult" before them, "Everywhere in myMedKitt" after', async () => {
  const { ctx, page } = await open();
  try {
    await page.tap('.consult-search__toggle');
    await type(page, 'magnesium');
    const order = await page.$eval(RESULTS, (r) => [...r.children].map((c) => c.className.split(' ')[0]));
    assert.equal(order[0], 'consult-search__group');
    assert.equal(order.at(-1), 'consult-search__everywhere');
    assert.ok(order.slice(1, -1).length >= 1 && order.slice(1, -1).every((c) => c === 'consult-search__result-item' || c === 'consult-search__empty'), order.join(','));
    assert.deepEqual(await heads(page), ['In this consult', 'Everywhere in myMedKitt']);
    assert.ok((await page.$$(`${RESULTS} .consult-search__everywhere-list > li`)).length >= 1);
    assert.equal(await page.textContent(`${RESULTS} .consult-search__foot`), 'Exit or Back brings you back to this step.');
    assert.equal(await page.$(`${RESULTS} .dashboard-hero-search__result--lead`), null, 'no lead row');
    assert.equal(await page.$(`${RESULTS} .dashboard-hero-search__return`), null, 'no return key');
    assert.equal(await page.$(`${RESULTS} .rapid-search-key`), null, 'no RAPID key');
    const kb = await page.$eval(`${RESULTS} .consult-search__everywhere-list li`, (li) => { const b = li.querySelector('.dashboard-hero-search__badge'); return { w: Math.round(b.getBoundingClientRect().width), icon: !!b.querySelector('svg'), word: !!b.querySelector('.dashboard-hero-search__kind-word') }; });
    assert.deepEqual(kb, { w: 58, icon: true, word: true });
  } finally { await ctx.close(); }
});

test('nothing app-wide: the box is exactly today (no heads, no group)', async () => {
  // The app-wide search is fuzzy: no query that has own rows and no app-wide rows exists. "&&" gives today's "No matching nodes" and no group.
  const { ctx, page } = await open();
  try {
    await page.tap('.consult-search__toggle');
    await type(page, '&&');
    assert.deepEqual(await heads(page), []);
    assert.equal(await page.$(`${RESULTS} .consult-search__everywhere`), null);
    assert.equal(await page.$$eval(`${RESULTS} > *`, (l) => l.length), 1);
    assert.equal(await page.textContent(`${RESULTS} .consult-search__empty`), 'No matching nodes');
  } finally { await ctx.close(); }
});

test('another consult: Exit returns to the step once, then Exit is today\'s', async () => {
  const { ctx, page, errs } = await open();
  try {
    await page.locator(OPTS).first().click(); await page.waitForTimeout(700);
    const step = await cardTitle(page);
    const title = (await page.textContent('.consult-flow-header__title')).trim();
    assert.ok(step && title);
    const todays = await exitLabel(page);
    assert.ok(!todays.includes('where you were'));
    await page.tap('.consult-search__toggle');
    await type(page, 'magnesium loading dose');
    const row = page.locator(`${RESULTS} .consult-search__everywhere-list li`, { hasText: 'Eclampsia' }).first();
    await row.tap(); await page.waitForTimeout(900);
    assert.ok((await hash(page)).startsWith('#/tree/eclampsia'), await hash(page));
    assert.equal(await exitLabel(page), `Exit, return to ${title} where you were`);
    assert.equal(await page.textContent('.consult-flow-header__exit .consult-flow-header__btn-label'), 'Exit', 'visible key unchanged');
    await page.tap('.consult-flow-header__exit'); await page.waitForTimeout(900);
    assert.ok((await hash(page)).startsWith('#/tree/dka'), await hash(page));
    assert.equal(await cardTitle(page), step, 'not back on the same step');
    assert.equal(await exitLabel(page), todays);
    await page.tap('.consult-flow-header__exit'); await page.waitForTimeout(700);
    assert.ok(!(await hash(page)).startsWith('#/tree/'), 'second Exit should leave as today: ' + await hash(page));
    assert.deepEqual(errs, []);
  } finally { await ctx.close(); }
});

test('dismissing the "Back to" chip makes Exit today\'s again', async () => {
  const { ctx, page } = await open();
  try {
    await page.tap('.consult-search__toggle');
    await type(page, 'magnesium loading dose');
    await page.locator(`${RESULTS} .consult-search__everywhere-list li`, { hasText: 'Eclampsia' }).first().tap();
    await page.waitForTimeout(900);
    assert.ok((await exitLabel(page)).includes('where you were'));
    await page.tap('.return-chip__close'); await page.waitForTimeout(500);
    assert.ok(!(await exitLabel(page)).includes('where you were'), await exitLabel(page));
  } finally { await ctx.close(); }
});

test('after a detour, browser Back lands on DKA with Exit as today', async () => {
  const { ctx, page } = await open();
  try {
    await page.tap('.consult-search__toggle');
    await type(page, 'magnesium loading dose');
    await page.locator(`${RESULTS} .consult-search__everywhere-list li`, { hasText: 'Eclampsia' }).first().tap();
    await page.waitForTimeout(900);
    await page.goBack(); await page.waitForTimeout(900);
    assert.ok((await hash(page)).startsWith('#/tree/dka'), await hash(page));
    assert.ok(!(await exitLabel(page)).includes('where you were'), await exitLabel(page));
  } finally { await ctx.close(); }
});

test('a drug opens its window and leaves the consult and its search where they were', async () => {
  const { ctx, page } = await open();
  try {
    await page.tap('.consult-search__toggle');
    await type(page, 'magnesium loading dose');
    await page.locator(`${RESULTS} .consult-search__everywhere-list li`, { has: page.locator('.dashboard-hero-search__badge--drug') }).first().tap();
    await page.waitForTimeout(700);
    assert.ok((await hash(page)).startsWith('#/tree/dka'), await hash(page));
    assert.ok(await page.$('.drug-window.active'), 'no drug window');
    assert.ok(await page.$(`${RESULTS} .consult-search__everywhere-list`), 'the search closed under the window');
  } finally { await ctx.close(); }
});

test('nothing typed is stored', async () => {
  const { ctx, page } = await open();
  try {
    await page.tap('.consult-search__toggle');
    await type(page, 'xqzvtrk');
    await type(page, 'magnesium loading dose');
    await page.locator(`${RESULTS} .consult-search__everywhere-list li`, { hasText: 'Eclampsia' }).first().tap();
    await page.waitForTimeout(900);
    const dump = await page.evaluate(() => JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage)]));
    assert.ok(!dump.includes('xqzvtrk'), 'typed text is stored');
    assert.ok(!dump.includes('magnesium loading dose'), 'typed query is stored');
  } finally { await ctx.close(); }
});

test('a field left open does not open over the next consult', async () => {
  const { ctx, page } = await open();
  try {
    await page.tap('.consult-search__toggle'); await page.waitForTimeout(300);
    await page.evaluate(() => { location.hash = '#/tree/anaphylaxis'; });
    await page.waitForFunction(() => document.querySelector('.consult-flow-header__title')?.textContent?.includes('Anaphylaxis'), null, { timeout: 15000 });
    await page.waitForTimeout(500);
    assert.equal(await page.$('.consult-search--open'), null, 'the Search field opened by itself');
    assert.equal(await page.$(`${RESULTS} .consult-search__everywhere`), null, 'the Recent list painted over the card');
  } finally { await ctx.close(); }
});

test('after a detour the Recent list leaves out the consult Exit returns to', async () => {
  const { ctx, page } = await open();
  try {
    await page.locator(OPTS).first().click(); await page.waitForTimeout(700);
    await page.tap('.consult-search__toggle');
    await type(page, 'magnesium loading dose');
    await page.locator(`${RESULTS} .consult-search__everywhere-list li`, { hasText: 'Eclampsia' }).first().tap();
    await page.waitForTimeout(900);
    assert.ok((await hash(page)).startsWith('#/tree/eclampsia'));
    await page.tap('.consult-search__toggle'); await page.waitForTimeout(400);
    const text = await page.$$eval(`${RESULTS} .consult-search__everywhere-list li`, (l) => l.map((e) => e.innerText));
    assert.ok(text.length > 0, 'no Recent rows');
    assert.ok(text.every((t) => !t.includes('Diabetic Ketoacidosis')), text.join(' // '));
    // Escape on a row closes the field
    await page.focus(`${RESULTS} .consult-search__everywhere-list li`);
    await page.keyboard.press('Escape'); await page.waitForTimeout(200);
    assert.equal(await page.$('.consult-search--open'), null, 'Escape on a row did not close the field');
  } finally { await ctx.close(); }
});
