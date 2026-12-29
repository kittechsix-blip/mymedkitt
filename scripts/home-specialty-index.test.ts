// Home as a cabinet: the specialty buttons sit in one sheet (head row, Hubs + Tricks front row, two-column well of raised keys).
// Real Chromium against the compiled docs/. Run: node --test scripts/home-specialty-index.test.ts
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

async function home(shared: boolean) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript((sh: boolean) => {
    localStorage.setItem('medkitt-legal-acknowledged', 'true');
    localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString());
    localStorage.setItem('medkitt-banner-dismissed', 'true');
    if (sh) localStorage.setItem('medkitt-shared-consults', JSON.stringify(['delayed-sequence-intubation']));
  }, shared);
  const page = await ctx.newPage();
  const errs: string[] = [];
  page.on('pageerror', (e: unknown) => errs.push(String(e)));
  await page.goto(base + 'app.html#/');
  await page.waitForSelector('.dashboard-categories .category-card-v2');
  return { page, ctx, errs };
}

test('sheet: head, then Hubs and Tricks, then the index with every category in alphabetical order', async () => {
  const { page, ctx, errs } = await home(false);
  const r = await page.evaluate(() => {
    const sheet = document.querySelector('.dashboard > .dashboard-categories')!;
    const kids = [...sheet.children].map(c => c.className);
    const front = sheet.querySelector(':scope > .dashboard-categories__front')!;
    const index = sheet.querySelector(':scope > .dashboard-categories__index')!;
    const cards = [...index.querySelectorAll(':scope > .category-card-v2')];
    const names = cards.map(c => c.querySelector('.category-card-v2__name')!.textContent!);
    return {
      kids,
      title: sheet.querySelector('.dashboard-categories__head h2.dashboard-categories__title')?.textContent,
      note: sheet.querySelector('.dashboard-categories__head .dashboard-categories__note')?.textContent,
      front: [...front.children].map(c => c.className + '|' + (c.querySelector('.dashboard-hubs-card__title') ?? c).textContent),
      hubsSub: front.querySelector('.dashboard-hubs-card__sub')?.textContent,
      names, sorted: [...names].sort((a, b) => a.localeCompare(b)),
      stray: sheet.querySelectorAll(':scope > .category-card-v2').length,
      rows: (index as HTMLElement).style.getPropertyValue('--index-rows'),
      n: cards.length,
      hubsAria: front.children[0].getAttribute('aria-label'), tricksAria: front.children[1].getAttribute('aria-label'),
    };
  });
  assert.deepEqual(r.kids, ['dashboard-categories__head', 'dashboard-categories__front', 'dashboard-categories__index']);
  assert.equal(r.title, 'Specialties');
  assert.equal(r.note, 'Consults in each');
  assert.deepEqual(r.front, ['dashboard-hubs-card|Chief Complaint Hubs', 'dashboard-tricks-card|Tricks of the Trade']);
  assert.equal(r.hubsSub, 'Start from the complaint, land on the consult');
  assert.ok(r.hubsAria!.startsWith('Open Chief Complaint Hubs — ') && r.tricksAria!.startsWith('Open Tricks of the Trade — '));
  assert.ok(r.n >= 10);
  assert.equal(r.stray, 0);
  assert.deepEqual(r.names, r.sorted);
  assert.equal(r.rows, String(Math.ceil(r.n / 2)));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('count: figure span plus hidden word span; textContent and aria-label unchanged', async () => {
  const { page, ctx } = await home(false);
  const r = await page.evaluate(() => [...document.querySelectorAll('.dashboard-categories__index .category-card-v2')].map(c => {
    const count = c.querySelector('.category-card-v2__count')!;
    const [fig, word] = [...count.children] as HTMLElement[];
    const name = c.querySelector('.category-card-v2__name')!.textContent;
    const rect = word.getBoundingClientRect();
    return { text: count.textContent, fig: fig?.tagName === 'SPAN' && !fig.className ? fig.textContent : null, wordClass: word?.className, wordText: word?.textContent,
      kids: count.children.length, aria: c.getAttribute('aria-label'), name, hidden: rect.width <= 1 && rect.height <= 1 };
  }));
  assert.ok(r.length > 0);
  for (const x of r) {
    const n = Number(x.fig);
    assert.ok(Number.isInteger(n) && n >= 1, 'figure ' + x.fig);
    const expected = `${n} consult${n !== 1 ? 's' : ''}`;
    assert.equal(x.text, expected);
    assert.equal(x.kids, 2);
    assert.equal(x.wordClass, 'dashboard-categories__word');
    assert.equal(x.wordText, expected.slice(String(n).length));
    assert.equal(x.aria, `${x.name} - ${expected}`);
    assert.ok(x.hidden, 'word visually hidden');
  }
  await ctx.close();
});

test('layout: two columns flowing down, rows at least 44px, no sideways scroll', async () => {
  const { page, ctx } = await home(false);
  for (const w of [390, 320]) {
    await page.setViewportSize({ width: w, height: 780 });
    const r = await page.evaluate(() => {
      const cards = [...document.querySelectorAll('.dashboard-categories__index .category-card-v2')] as HTMLElement[];
      const rows = Number((document.querySelector('.dashboard-categories__index') as HTMLElement).style.getPropertyValue('--index-rows'));
      const lefts = new Set(cards.map(c => Math.round(c.getBoundingClientRect().left)));
      return { min: Math.min(...cards.map(c => c.getBoundingClientRect().height)), cols: lefts.size,
        firstRight: cards[rows].getBoundingClientRect().top === cards[0].getBoundingClientRect().top,
        colGap: cards[rows].getBoundingClientRect().left - cards[0].getBoundingClientRect().right,
        rowGap: cards[1].getBoundingClientRect().top - cards[0].getBoundingClientRect().bottom,
        sw: [document.documentElement.scrollWidth, window.innerWidth] };
    });
    assert.ok(r.min >= 44, 'row height ' + r.min);
    assert.equal(r.cols, 2);
    assert.ok(r.firstRight, 'second column starts at the top');
    assert.ok(r.colGap >= 7, 'column gap ' + r.colGap);
    assert.ok(r.rowGap >= 10, 'row gap ' + r.rowGap);
    assert.ok(r.sw[0] <= r.sw[1], 'horizontal scroll at ' + w);
  }
  await ctx.close();
});

test('no overprint: every name\'s text ends before its count and inside its own row (320, 360, 390)', async () => {
  const { page, ctx } = await home(false);
  for (const w of [320, 360, 390]) {
    await page.setViewportSize({ width: w, height: 780 });
    const bad = await page.evaluate(() => [...document.querySelectorAll('.dashboard-categories__index .category-card-v2')].flatMap(c => {
      const name = c.querySelector('.category-card-v2__name')!;
      const rg = document.createRange(); rg.selectNodeContents(name);
      const right = Math.max(...[...rg.getClientRects()].map(r => r.right));
      const cr = c.querySelector('.category-card-v2__count')!.getBoundingClientRect();
      const countLeft = cr.left;
      const nb = Math.max(...[...rg.getClientRects()].map(r => r.bottom));
      const rowRight = c.getBoundingClientRect().right;
      return (right <= cr.left + 0.01 || nb <= cr.top + 0.01) && right <= rowRight + 0.01 ? [] : [`${name.textContent} text ${right.toFixed(1)} count ${countLeft.toFixed(1)} row ${rowRight.toFixed(1)}`];
    }));
    assert.deepEqual(bad, [], 'overprint at ' + w);
  }
  await ctx.close();
});

test('shared mode: no Hubs or Tricks, so no front row; the index is still there', async () => {
  const { page, ctx, errs } = await home(true);
  const r = await page.evaluate(() => ({
    front: document.querySelectorAll('.dashboard-categories__front').length,
    hubs: document.querySelectorAll('.dashboard-hubs-card, .dashboard-tricks-card').length,
    head: !!document.querySelector('.dashboard-categories__head'),
    cards: document.querySelectorAll('.dashboard-categories__index .category-card-v2').length,
    rows: (document.querySelector('.dashboard-categories__index') as HTMLElement).style.getPropertyValue('--index-rows'),
  }));
  assert.equal(r.front, 0);
  assert.equal(r.hubs, 0);
  assert.ok(r.head && r.cards >= 1);
  assert.equal(r.rows, String(Math.ceil(r.cards / 2)));
  assert.deepEqual(errs, []);
  await ctx.close();
});
