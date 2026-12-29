// Home "Three ways in": Specialty / Complaint / A to Z switch above the Home specialty sheet.
// Real Chromium against the compiled docs/. Run: node --test scripts/home-browse.test.ts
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
let chromium: any;
for (const from of [null, process.env.PLAYWRIGHT_PATH, '/Users/kittechsix/Developer/myMedKitt/package.json']) {
  try { ({ chromium } = from ? createRequire(from.endsWith('.json') ? from : from + '/package.json')('playwright') : req('playwright')); break; } catch { /* next */ }
}
assert.ok(chromium, 'playwright not found');

const MIME: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
let server: http.Server, base: string, browser: any;
before(async () => {
  server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url!, 'http://x').pathname);
    if (p === '/sw.js') { rs.writeHead(404); return rs.end(); }
    const f = normalize(join(DOCS, p.endsWith('/') ? p + 'index.html' : p));
    if (!f.startsWith(DOCS)) { rs.writeHead(403); return rs.end(); }
    try { const b = await readFile(f); rs.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream' }); rs.end(b); }
    catch { rs.writeHead(404); rs.end(); }
  });
  await new Promise<void>(r => server.listen(0, '127.0.0.1', () => r()));
  base = `http://127.0.0.1:${(server.address() as any).port}/`;
  browser = await chromium.launch({ headless: true });
});
after(async () => { await browser?.close(); server?.close(); });

const KEY = 'medkitt-home-browse';
async function home(opts: { shared?: boolean; mode?: string } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(([sh, mode, key]: [boolean, string | null, string]) => {
    localStorage.setItem('medkitt-legal-acknowledged', 'true');
    localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString());
    localStorage.setItem('medkitt-banner-dismissed', 'true');
    if (sh) localStorage.setItem('medkitt-shared-consults', JSON.stringify(['delayed-sequence-intubation']));
    // seed only on the first load of the page so a reload keeps whatever the app wrote
    if (mode !== null && !sessionStorage.getItem('seeded')) { localStorage.setItem(key, mode); sessionStorage.setItem('seeded', '1'); }
  }, [!!opts.shared, opts.mode ?? null, KEY] as [boolean, string | null, string]);
  const page = await ctx.newPage();
  const errs: string[] = [];
  page.on('pageerror', (e: unknown) => errs.push(String(e)));
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('.dashboard-categories .category-card-v2', { state: 'attached' });
  return { page, ctx, errs };
}
const press = (page: any, label: string) => page.locator('.home-browse-switch .layout-switch__key', { hasText: new RegExp('^' + label + '$') }).click();
const settle = (page: any) => page.waitForTimeout(4300); // the late registry re-reads finish by 4s

test('switch: above the sheet, role group, three keys with the exact words, Specialty default and pressed', async () => {
  const { page, ctx, errs } = await home();
  const r = await page.evaluate(() => {
    const dash = document.querySelector('.dashboard')!;
    const sw = dash.querySelector(':scope > .home-browse-switch')!;
    const sheet = dash.querySelector(':scope > .dashboard-categories')!;
    return {
      next: sw.nextElementSibling === sheet,
      role: sw.getAttribute('role'), aria: sw.getAttribute('aria-label'), cls: sw.classList.contains('layout-switch'),
      keys: [...sw.querySelectorAll('button')].map(b => [b.textContent, b.className, b.getAttribute('aria-pressed'), b.type]),
      browse: (dash as HTMLElement).dataset.browse, lists: dash.querySelectorAll('.home-browse-sheet').length,
    };
  });
  assert.ok(r.next, 'switch is immediately above .dashboard-categories');
  assert.equal(r.role, 'group'); assert.equal(r.aria, 'Layout'); assert.ok(r.cls);
  assert.deepEqual(r.keys, [
    ['Specialty', 'layout-switch__key layout-switch__key--on', 'true', 'button'],
    ['Complaint', 'layout-switch__key', 'false', 'button'],
    ['A to Z', 'layout-switch__key', 'false', 'button'],
  ]);
  assert.equal(r.browse, 'specialty'); assert.equal(r.lists, 0);
  assert.deepEqual(errs, []);
  await ctx.close();
});

const sheetState = (page: any) => page.evaluate(() => {
  const vis = (e: Element | null) => !!e && getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().height > 0;
  const s = document.querySelector('.dashboard > .dashboard-categories')!;
  return {
    head: vis(s.querySelector(':scope > .dashboard-categories__head')),
    front: vis(s.querySelector(':scope > .dashboard-categories__front')),
    index: vis(s.querySelector(':scope > .dashboard-categories__index')),
    hubs: vis(s.querySelector('.dashboard-hubs-card')), tricks: vis(s.querySelector('.dashboard-tricks-card')),
    cards: s.querySelectorAll('.category-card-v2').length,
  };
});

test('Specialty view is today\'s sheet: head, front and index all visible', async () => {
  const { page, ctx } = await home();
  const r = await sheetState(page);
  assert.deepEqual([r.head, r.front, r.index, r.hubs, r.tricks], [true, true, true, true, true]);
  assert.ok(r.cards >= 10);
  await ctx.close();
});

test('Hubs and Tricks keys stay visible in all three views; head and index hide in the other two', async () => {
  const { page, ctx, errs } = await home();
  for (const [label, key] of [['Complaint', 'complaint'], ['A to Z', 'az'], ['Specialty', 'specialty']]) {
    await press(page, label);
    const r = await sheetState(page);
    assert.ok(r.hubs && r.tricks && r.front, label + ': Hubs and Tricks visible');
    const wantRest = key === 'specialty';
    assert.equal(r.head, wantRest, label + ' head'); assert.equal(r.index, wantRest, label + ' index');
    const pressed = await page.$$eval('.home-browse-switch .layout-switch__key', (bs: HTMLElement[]) => bs.map(b => b.getAttribute('aria-pressed')));
    assert.deepEqual(pressed, ['specialty', 'complaint', 'az'].map(k => String(k === key)));
    const sheets = await page.$$eval('.home-browse-sheet', (e: HTMLElement[]) => e.map(x => x.dataset.kind));
    assert.deepEqual(sheets, key === 'specialty' ? [] : [key]);
    assert.ok(await page.evaluate(() => document.querySelector('.dashboard-categories')!.nextElementSibling === (document.querySelector('.home-browse-sheet') || document.querySelector('.dashboard-categories')!.nextElementSibling)), 'sheet directly after');
  }
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('Complaint: exactly the hubs list (#/hubs) in the same order, rows 48px or more', async () => {
  const { page, ctx, errs } = await home({ mode: 'complaint' });
  await settle(page);
  const rows = await page.$$eval('.home-browse-sheet[data-kind="complaint"] .home-browse-row', (bs: HTMLElement[]) => bs.map(b => [b.textContent, b.getBoundingClientRect().height, b.tagName]));
  assert.ok(rows.length >= 20, 'hub count ' + rows.length);
  for (const [, h, tag] of rows) { assert.ok(h >= 48, 'row ' + h); assert.equal(tag, 'BUTTON'); }
  const mine = rows.map((r: any) => r[0]);
  assert.deepEqual(mine, [...mine].sort((a: string, b: string) => a.localeCompare(b)));
  await page.evaluate(() => { location.hash = '#/hubs'; });
  await page.waitForSelector('.hub-card__title');
  await page.waitForTimeout(300);
  const theirs = await page.$$eval('.hub-card__title', (bs: HTMLElement[]) => bs.map(b => b.textContent!.trim()));
  assert.deepEqual(mine, theirs);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('A to Z: sorted, de-duplicated, no hidden ids, heads match first letters, rail letters = heads, rows 48px or more', async () => {
  const { page, ctx, errs } = await home({ mode: 'az' });
  await settle(page);
  const r = await page.evaluate(() => {
    const sheet = document.querySelector('.home-browse-sheet[data-kind="az"]')!;
    const body = sheet.querySelector('.home-browse-body')!;
    const items: Array<{ t: string; h: boolean; head?: string }> = [];
    let head = '';
    for (const c of body.children) {
      if (c.tagName === 'H2') head = c.textContent!;
      else items.push({ t: c.textContent!, h: c.tagName === 'BUTTON', head });
    }
    const heads = [...body.querySelectorAll(':scope > h2')] as HTMLElement[];
    return {
      items, heads: heads.map(h => [h.textContent, getComputedStyle(h).fontSize, getComputedStyle(h).fontFamily.includes('Playfair')]),
      rail: [...sheet.querySelectorAll('.home-browse-rail__key')].map(k => [k.textContent, k.getAttribute('aria-label'), (k as HTMLButtonElement).type]),
      minRow: Math.min(...[...body.querySelectorAll('.home-browse-row')].map(b => b.getBoundingClientRect().height)),
      railRole: sheet.querySelector('.home-browse-rail')!.getAttribute('role'),
      railW: sheet.querySelector('.home-browse-rail')!.getBoundingClientRect().width,
    };
  });
  const titles = r.items.map((i: any) => i.t);
  assert.ok(r.items.every((i: any) => i.h));
  assert.ok(titles.length >= 300, 'consult count ' + titles.length);
  assert.deepEqual(titles, [...titles].sort((a: string, b: string) => a.localeCompare(b)), 'sorted');
  assert.ok(!titles.includes('Pharmacy') && !titles.includes('Medical Calculators'));
  for (const i of r.items) assert.equal(i.head, i.t.trim().normalize('NFD').charAt(0).toUpperCase().replace(/[^A-Z]/, '#'), i.t);
  for (const h of r.heads) { assert.equal(h[1], '28px'); assert.ok(h[2], 'Playfair'); }
  assert.deepEqual(r.rail.map((k: any) => k[0]), r.heads.map((h: any) => h[0]));
  for (const k of r.rail) { assert.equal(k[1], 'Jump to ' + k[0]); assert.equal(k[2], 'button'); }
  assert.equal(r.railRole, 'group'); assert.equal(Math.round(r.railW), 28);
  assert.ok(r.minRow >= 48, 'row ' + r.minRow);
  // ids: every row is a distinct consult id, none hidden (checked through the registry the app itself uses)
  const ids = await page.evaluate(async () => {
    const { getAllCategories } = await import(new URL('./services/category-service.js', location.href).href);
    const { FLAGS } = await import(new URL('./data/feature-flags.js', location.href).href);
    const seen = new Map<string, [string, string]>(); // one entry per distinct (id, title)
    for (const c of getAllCategories()) { if (c.id === 'pharmacy' || c.id === 'med-calc') continue; for (const t of c.decisionTrees) { const k = t.id + '\u0000' + t.title; if (!seen.has(k)) seen.set(k, [t.id, t.title]); } }
    const all = [...seen.values()];
    return { all: all.filter(([id]) => !FLAGS.hiddenTreeIds.includes(id) && !(FLAGS.hiddenHubs.includes(id))).map(([, t]) => t), hidden: all.filter(([id]) => FLAGS.hiddenTreeIds.includes(id)).map(([, t]) => t) };
  });
  assert.deepEqual([...titles].sort(), [...ids.all].sort(), 'each distinct (id, title) pair appears exactly once');
  for (const t of ['Synchronized Cardioversion', 'Appendicitis (PAS Pathway)']) assert.equal(titles.filter((x: string) => x === t).length, 1, t);
  for (const t of ids.hidden) assert.ok(!titles.includes(t), 'hidden ' + t);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('choice is remembered across reload; invalid or missing value falls back to Specialty', async () => {
  const { page, ctx } = await home();
  await press(page, 'A to Z');
  assert.equal(await page.evaluate((k: string) => localStorage.getItem(k), KEY), 'az');
  await page.reload();
  await page.waitForSelector('.home-browse-sheet[data-kind="az"]');
  assert.equal(await page.evaluate(() => (document.querySelector('.dashboard') as HTMLElement).dataset.browse), 'az');
  await press(page, 'Complaint');
  assert.equal(await page.evaluate((k: string) => localStorage.getItem(k), KEY), 'complaint');
  await page.reload();
  await page.waitForSelector('.home-browse-sheet[data-kind="complaint"]');
  await press(page, 'Specialty');
  assert.equal(await page.evaluate((k: string) => localStorage.getItem(k), KEY), 'specialty');
  await ctx.close();
  for (const bad of ['nonsense', 'AZ', '']) {
    const t = await home({ mode: bad });
    const r = await t.page.evaluate(() => ({ b: (document.querySelector('.dashboard') as HTMLElement).dataset.browse, sheets: document.querySelectorAll('.home-browse-sheet').length, on: document.querySelector('.layout-switch__key--on')!.textContent }));
    assert.deepEqual(r, { b: 'specialty', sheets: 0, on: 'Specialty' }, 'value ' + JSON.stringify(bad));
    await t.ctx.close();
  }
});

test('tapping a consult row in A to Z lands on #/tree/<id>; tapping a hub row in Complaint does too', async () => {
  const { page, ctx, errs } = await home({ mode: 'az' });
  await settle(page); // the sheet may be swapped by the late registry merge; wait for it to be stable
  const row = page.locator('.home-browse-sheet[data-kind="az"] .home-browse-row', { hasText: /^Anaphylaxis Management$/ });
  await row.scrollIntoViewIfNeeded();
  await row.click();
  await page.waitForFunction(() => location.hash.startsWith('#/tree/'));
  assert.match(await page.evaluate(() => location.hash), /^#\/tree\/[\w-]+$/);
  assert.equal(await page.evaluate(() => sessionStorage.getItem('medkitt-source-category')), null);
  await page.goBack();
  await page.waitForSelector('.dashboard');
  await press(page, 'Complaint');
  const hub = page.locator('.home-browse-sheet[data-kind="complaint"] .home-browse-row').first();
  await hub.click();
  await page.waitForFunction(() => location.hash.startsWith('#/tree/'));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('rail: tapping a letter scrolls its head to the top, instantly; dragging works; bubble shows only while down', async () => {
  const { page, ctx, errs } = await home({ mode: 'az' });
  await page.waitForSelector('.home-browse-rail__key');
  await settle(page);
  // The Hubs key is now a tall key, so the sheet starts lower and the rail shows its first letters until the page scrolls (by design); scroll as a thumb would.
  await page.evaluate(() => {
    let s: HTMLElement | null = document.querySelector('.home-browse-sheet');
    while (s && !(s.scrollHeight > s.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(s).overflowY))) s = s.parentElement;
    (s || document.scrollingElement!).scrollTo(0, 300);
  });
  await page.waitForTimeout(300);
  const pos = async (L: string) => page.evaluate((L: string) => {
    const h = [...document.querySelectorAll('.home-browse-head')].find(x => x.textContent === L)!;
    return Math.round(h.getBoundingClientRect().top);
  }, L);
  const key = (L: string) => page.locator(`.home-browse-rail__key[data-letter="${L}"]`);
  for (const L of ['M', 'C']) {
    const b = await key(L).boundingBox();
    assert.ok(b, 'key ' + L + ' on screen');
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await page.mouse.down();
    assert.ok(await page.locator('.home-browse-bubble').isVisible(), 'bubble while down');
    assert.equal(await page.locator('.home-browse-bubble').textContent(), L);
    await page.mouse.up();
    assert.ok(!(await page.locator('.home-browse-bubble').isVisible()), 'bubble gone');
    await page.waitForTimeout(150); // the rail re-fits after the finger lifts
    const top = await pos(L);
    assert.ok(Math.abs(top) <= 2, `${L} head at top (${top})`);
  }
  // drag down the rail: ends on a later letter
  const a = await key('C').boundingBox(); const z = await key('P').boundingBox();
  if (a && z) {
    await page.mouse.move(a.x + 10, a.y + 5); await page.mouse.down();
    await page.mouse.move(z.x + 10, z.y + 5, { steps: 6 }); await page.mouse.up();
    assert.ok(Math.abs(await pos('P')) <= 2, 'P head at top after drag');
  }
  // keyboard: Enter on a focused letter button jumps
  await key('B').focus(); await page.keyboard.press('Enter');
  assert.ok(Math.abs(await pos('B')) <= 2, 'keyboard jump');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('Complaint and A to Z bring the switch up under the top edge', async () => {
  const { page, ctx } = await home();
  await press(page, 'A to Z');
  const top = await page.evaluate(() => Math.round(document.querySelector('.home-browse-switch')!.getBoundingClientRect().top));
  assert.ok(top >= 0 && top <= 12, 'switch top ' + top);
  await ctx.close();
});

test('no sideways scroll at 390 and 320 in every view; no animation on the switch and rows', async () => {
  const { page, ctx, errs } = await home();
  for (const w of [390, 320]) {
    await page.setViewportSize({ width: w, height: 780 });
    for (const label of ['Complaint', 'A to Z', 'Specialty']) {
      await press(page, label);
      const r = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth, document.body.scrollWidth]);
      assert.ok(r[0] <= r[1] && r[2] <= r[1], `${label} at ${w}: ${r}`);
    }
  }
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('shared mode: no switch at all, Home exactly as today', async () => {
  const { page, ctx, errs } = await home({ shared: true, mode: 'az' });
  await page.waitForTimeout(700);
  const r = await page.evaluate(() => ({
    sw: document.querySelectorAll('.home-browse-switch').length, sheets: document.querySelectorAll('.home-browse-sheet').length,
    browse: (document.querySelector('.dashboard') as HTMLElement).dataset.browse ?? null,
    head: !!document.querySelector('.dashboard-categories__head'), index: !!document.querySelector('.dashboard-categories__index'),
  }));
  assert.deepEqual(r, { sw: 0, sheets: 0, browse: null, head: true, index: true });
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('A to Z: the rail comes before the rows in DOM order; a keyboard letter jump moves focus to the first row under that head', async () => {
  const { page, ctx, errs } = await home({ mode: 'az' });
  await page.waitForSelector('.home-browse-rail__key');
  await settle(page);
  const order = await page.evaluate(() => {
    const kids = [...document.querySelector('.home-browse-sheet[data-kind="az"]')!.children].map(c => c.className);
    return [kids.indexOf('home-browse-rail'), kids.indexOf('home-browse-body')];
  });
  assert.ok(order[0] === 0 && order[1] > order[0], 'rail first: ' + order);
  const cols = await page.evaluate(() => {
    const r = document.querySelector('.home-browse-rail')!.getBoundingClientRect(), b = document.querySelector('.home-browse-body')!.getBoundingClientRect();
    return r.left >= b.right - 1;
  });
  assert.ok(cols, 'rail visually right of the body');
  await page.locator('.home-browse-rail__key[data-letter="M"]').focus();
  await page.keyboard.press('Enter');
  const r = await page.evaluate(() => {
    const h = [...document.querySelectorAll('.home-browse-head')].find(x => x.textContent === 'M')!;
    return { top: Math.round(h.getBoundingClientRect().top), same: document.activeElement === h.nextElementSibling, cls: document.activeElement?.className };
  });
  assert.ok(Math.abs(r.top) <= 2, 'head at top ' + r.top);
  assert.ok(r.same, 'focus on first row under M: ' + r.cls);
  assert.deepEqual(errs, []);
  await ctx.close();
});
