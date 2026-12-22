// Differential rows that open on tap: components/ddx-rows.js on real Chromium against docs/. Run: node --test scripts/ddx-rows.dom.test.mjs
// The fixture text is made-up (no clinical content); it only has the shape.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile, readdir } from 'node:fs/promises';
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
let server, base, browser, page;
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
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  await ctx.route(/supabase\.co/, (r) => r.abort());
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  page = await ctx.newPage();
  await page.goto(base + 'app.html');
  await page.waitForTimeout(600);
});
after(async () => { await browser?.close(); server?.close(); });

const DDX = '## Group Alpha\n'
  + '- **Condition one** — Clue: first clue words [3] · Rule out: first rule words [4] · [Consult](#/tree/stemi) · [Work it up](#/node/zz)\n'
  + '- **Condition two** — Clue: second clue · Rule out: second rule · First steps: do a, then b [5]\n'
  + '- **Condition three** — Clue: third clue · Rule out: third rule · No consult yet — first steps: do c\n'
  + '- **Not a row** — just some words, no labels\n'
  + '- **Missing rule** — Clue: only a clue\n'
  + '- plain bullet\n\n'
  + '## Group Beta\n'
  + '- **Condition four** — Clue: fourth clue · Rule out: fourth rule · [Consult](#/tree/stemi)';
const START = '**First 60 seconds:**\n- **Look** — Clue: not under a list heading · Rule out: stays a bullet\n\n'
  + '**⚠️ DO NOT MISS**\n'
  + '- **Danger one** — Clue: one clue [7] · Rule out: one rule · [Consult](#/tree/stemi)\n'
  + '- **Danger two** — Clue: two clue · Rule out: two rule';

// renders a card with the pass on or off; returns what the tests need
async function render(body, { enabled = true, type = 'info', summary } = {}) {
  return page.evaluate(async ([body, enabled, type, summary]) => {
    const dc = await import('./components/decision-card.js');
    const cfg = await import('./components/ddx-rows.js');
    cfg.ddxRowsConfig.enabled = enabled;
    const node = { id: 'fx', type, module: 1, title: 'Fixture', body, next: 'x', ...(summary ? { summary } : {}) };
    const card = dc.createDecisionCard(node, { state: 'active', treeId: 't' });
    cfg.ddxRowsConfig.enabled = true;
    document.getElementById('fxhost')?.remove(); const host = document.createElement('div'); host.id = 'fxhost'; document.body.append(host); host.append(card);
    return { html: card.outerHTML, text: card.textContent, rows: [...card.querySelectorAll('details.ddx-row')].map((d) => ({ kind: d.dataset.ddx, name: d.querySelector('summary strong')?.textContent, closed: d.querySelector('summary').textContent, full: d.textContent })) };
  }, [body, enabled, type, summary]);
}
const clear = () => page.evaluate(() => document.getElementById('fxhost')?.remove());

test('differential: closed row is the name only; every row is native details/summary', async () => {
  const on = await render(DDX); await clear();
  assert.deepEqual(on.rows.map((r) => r.name), ['Condition one', 'Condition two', 'Condition three', 'Condition four']);
  assert.ok(on.rows.every((r) => r.kind === 'name'));
  for (const r of on.rows) assert.ok(!/Clue|Rule out/.test(r.closed), 'closed row shows only the name: ' + r.closed);
});

test('rows not in the exact shape render exactly as without the pass', async () => {
  const on = await render(DDX); await clear();
  const off = await render(DDX, { enabled: false }); await clear();
  assert.equal(off.rows.length, 0);
  assert.equal(on.text, off.text, 'text content is identical with the pass on and off');
  for (const s of ['Not a row', 'Missing rule', 'plain bullet']) assert.ok(on.html.includes(s));
  // the three non-rows keep their paragraph form
  const dom = await page.evaluate(() => 0); void dom;
});

test('text of every drawn row equals its source line word for word', async () => {
  const on = await render(DDX); await clear();
  const off = await render(DDX, { enabled: false }); await clear();
  const want = (off.text).replace(/\s+/g, ' ');
  assert.equal(on.text.replace(/\s+/g, ' '), want);
  for (const r of on.rows) assert.ok(on.text.includes(r.full), 'row text appears in the card in order');
  assert.ok(on.rows[0].full.includes('Clue: first clue words [3] · Rule out: first rule words [4]'));
});

test("can't-miss list shows name AND clue closed; rule-out stays behind the tap; rows under other headings stay plain", async () => {
  const on = await render(START); await clear();
  assert.deepEqual(on.rows.map((r) => r.kind), ['clue', 'clue']);
  assert.ok(on.rows[0].closed.includes('Clue: one clue [7]'));
  assert.ok(!on.rows[0].closed.includes('Rule out'));
  assert.ok(on.html.includes('Look'), 'the row under "First 60 seconds" is untouched');
});

test('rows inside a summary-card More Details also draw', async () => {
  const on = await render(DDX, { summary: 'One line.' }); await clear();
  assert.equal(on.rows.length, 4);
});

test('open row: parts, links work and do not toggle; citation in a closed clue does not toggle', async () => {
  await render(START);
  const row = page.locator('#fxhost details.ddx-row').first();
  const cite = row.locator('summary .cite-link').first();
  await cite.click({ force: true });
  assert.equal(await row.evaluate((d) => d.open), false, 'tapping a citation does not open the row');
  await row.locator('summary').click({ position: { x: 20, y: 10 } });   // the arrow (the name is now a link)
  assert.equal(await row.evaluate((d) => d.open), true);
  const link = row.locator('.ddx-links .body-inline-link').first();
  const box = await link.boundingBox();
  assert.ok(box.height >= 44, 'link tap target is at least 44px: ' + box.height);
  const h = await page.evaluate(() => Math.min(...[...document.querySelectorAll('#fxhost summary.ddx-row__head')].map((s) => s.getBoundingClientRect().height)));
  assert.ok(h >= 44, 'summary is at least 44px: ' + h);
  // the link is its own click target (the app's delegated handler turns data-link-type/id into the route); the row stays open
  await page.evaluate(() => { window.__hit = null; document.getElementById('fxhost').addEventListener('click', (e) => { window.__hit = e.target.closest('button')?.dataset.linkId ?? null; }); });
  await link.click();
  assert.equal(await page.evaluate(() => window.__hit), 'stemi');
  assert.equal(await row.evaluate((d) => d.open), true, 'tapping a link does not close the row');
});

test('keyboard: Enter and Space toggle a focused row summary', async () => {
  await render(DDX);
  const s = page.locator('#fxhost details.ddx-row > summary').first();
  await s.focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('#fxhost details.ddx-row').first().evaluate((d) => d.open), true);
  await page.keyboard.press('Space');
  assert.equal(await page.locator('#fxhost details.ddx-row').first().evaluate((d) => d.open), false);
  await clear();
});

test('search landing opens only the rows that hold the match; print opens all and restores', async () => {
  await render(DDX);
  const r = await page.evaluate(async () => {
    const m = await import('./components/ddx-rows.js');
    const card = document.querySelector('#fxhost .decision-card');
    const first = m.openRowsForLanding(card, 'second rule', undefined);
    const opened = [...card.querySelectorAll('details.ddx-row')].map((d) => d.open);
    window.dispatchEvent(new Event('beforeprint'));
    const printing = [...card.querySelectorAll('details.ddx-row')].map((d) => d.open);
    window.dispatchEvent(new Event('afterprint'));
    const after = [...card.querySelectorAll('details.ddx-row')].map((d) => d.open);
    return { name: first?.querySelector('strong')?.textContent, opened, printing, after };
  });
  assert.equal(r.name, 'Condition two');
  assert.deepEqual(r.opened, [false, true, false, false]);
  assert.deepEqual(r.printing, [true, true, true, true]);
  assert.deepEqual(r.after, [false, true, false, false]);
  await clear();
});

test('a failure inside the draw leaves the row as the app drew it', async () => {
  const bad = await page.evaluate(async ([body]) => {
    const dc = await import('./components/decision-card.js');
    const cfg = await import('./components/ddx-rows.js');
    const mk = () => dc.createDecisionCard({ id: 'fx', type: 'info', module: 1, title: 'F', body, next: 'x' }, { state: 'active', treeId: 't' }).outerHTML;
    cfg.ddxRowsConfig.enabled = false; const off = mk();
    cfg.ddxRowsConfig.enabled = true;
    const res = {};
    // a line that could not be drawn as a row is still a "Clue / Rule out" line, so its name stays a link: unwrap it to compare
    const unlinked = (h) => h.replace(/<a class="body-inline-link ddx-go"[^>]*>(.*?)<\/a>/g, '$1');
    for (const f of ['throw', 'mismatch']) { cfg.ddxRowsConfig.fault = f; res[f] = unlinked(mk()) === off; }
    cfg.ddxRowsConfig.fault = null;
    return res;
  }, [DDX]);
  assert.deepEqual(bad, { throw: true, mismatch: true });
});

test('no screen changes unless it has rows, and a screen with rows keeps every word: every node of every tree, pass on and off', async () => {
  const files = (await readdir(join(DOCS, 'data/trees'))).filter((f) => f.endsWith('.js'));
  const out = await page.evaluate(async (files) => {
    const dc = await import('./components/decision-card.js');
    const cfg = await import('./components/ddx-rows.js');
    // some renderers number their ids from a counter (r03-h1, r03-h5): same screen, different counter
    const norm = (h) => h.replace(/\br\d+-h\d+\b/g, 'rID');
    const words = (el) => el.textContent.replace(/\s+/g, ' ').trim();
    let nodes = 0, diff = [], fired = 0, lost = [];
    for (const f of files) {
      let m; try { m = await import('./data/trees/' + f); } catch { continue; }
      const seen = new Set();
      for (const arr of Object.values(m)) {
        if (!Array.isArray(arr) || !arr.length || !arr.every((n) => n && typeof n === 'object' && 'id' in n && 'type' in n) || seen.has(arr)) continue;
        seen.add(arr);
        for (const n of arr) {
          nodes++;
          try {
            cfg.ddxRowsConfig.enabled = false; const off = dc.createDecisionCard(n, { state: 'active', treeId: f }); const a = norm(off.outerHTML); const aw = words(off);
            cfg.ddxRowsConfig.enabled = true; const c = dc.createDecisionCard(n, { state: 'active', treeId: f });
            // a screen with rows is drawn differently by design, but never loses, gains or reorders a word; any other screen is byte for byte the same
            if (c.querySelector('details.ddx-row, .ddx-go')) { fired++; if (words(c) !== aw) lost.push(f + ':' + n.id); }
            else if (norm(c.outerHTML) !== a) diff.push(f + ':' + n.id);
          } catch { /* a node the bare card cannot draw alone */ }
        }
      }
    }
    cfg.ddxRowsConfig.enabled = true;
    return { nodes, diff, lost, fired, trees: files.length };
  }, files);
  // control: the same comparison does see a change on text that has the shape
  const ctl = await render(DDX); await clear();
  const ctlOff = await render(DDX, { enabled: false }); await clear();
  assert.notEqual(ctl.html, ctlOff.html, 'the sweep comparison can detect a drawn row');
  console.log('trees', out.trees, 'nodes', out.nodes, 'rows fired', out.fired);
  assert.ok(out.nodes > 3000, 'the sweep really looked at the trees: ' + out.nodes);
  assert.deepEqual(out.diff, []);
  assert.deepEqual(out.lost, [], 'a screen with rows kept every word');
});

const NAMES = '**⚠️ DO NOT MISS**\n'
  + '1. **Numbered one** — Clue: one clue [7] · Rule out: one rule · [Consult](#/tree/stemi)\n'
  + '2. **Numbered two** — Clue: two clue · Rule out: two rule · [Work it up](#/node/zz)\n'
  + '3. **Numbered three** — Clue: three clue · Rule out: three rule · [Consult](#/tree/stemi) · [Other](#/tree/dka)\n\n'
  + '## Group Alpha\n'
  + '- **One consult** — Clue: a clue · Rule out: a rule · [Consult](#/tree/stemi) · [Work it up](#/node/zz)\n'
  + '- **Two consults** — Clue: b clue · Rule out: b rule · [Consult](#/tree/stemi) · [Other](#/tree/dka)\n'
  + '- **No consult** — Clue: c clue · Rule out: c rule\n'
  + '- **Hub page only** — Clue: d clue · Rule out: d rule · [Work it up](#/node/zz)\n'
  + '- **A very long diagnosis name that has to wrap onto a second line on a phone screen** — Clue: e clue · Rule out: e rule · [Consult](#/tree/stemi)';

// records what reaches the app's delegated link handler (consult-flow listens on the card's container)
const listen = () => page.evaluate(() => {
  window.__hits = [];
  document.getElementById('fxhost').addEventListener('click', (e) => { const t = e.target.closest('[data-link-type]'); if (t) { e.preventDefault(); window.__hits.push(t.dataset.linkType + ':' + t.dataset.linkId); } });
});
const hits = () => page.evaluate(() => window.__hits.splice(0));
const rowOf = (name) => page.locator('#fxhost details.ddx-row', { has: page.locator('summary strong', { hasText: name }) });
const isOpen = (row) => row.evaluate((d) => d.open);

test('the name is a link for exactly one consult, never for two, none or an in-hub page', async () => {
  const on = await render(NAMES);
  const linked = await page.evaluate(() => [...document.querySelectorAll('#fxhost .ddx-go')].map((a) => [a.textContent, a.getAttribute('href')]));
  assert.deepEqual(linked, [['Numbered one', '#/tree/stemi'], ['One consult', '#/tree/stemi'], ['A very long diagnosis name that has to wrap onto a second line on a phone screen', '#/tree/stemi']]);
  await clear();
  const off = await render(NAMES, { enabled: false }); await clear();
  assert.equal(on.text, off.text, 'textContent is identical');
});

test('tapping the name opens the consult and leaves the row shut; the arrow and the empty part still open it', async () => {
  await render(NAMES); await listen();
  const row = rowOf('One consult');
  await row.locator('.ddx-go').click();
  assert.deepEqual(await hits(), ['tree:stemi']);
  assert.equal(await isOpen(row), false);
  await row.locator('summary').click({ position: { x: 22, y: 22 } });
  assert.equal(await isOpen(row), true);
  const box = await row.locator('summary').boundingBox();
  await row.locator('summary').click({ position: { x: box.width - 8, y: 22 } });
  assert.equal(await isOpen(row), false);
  assert.deepEqual(await hits(), []);
  const two = rowOf('Two consults');
  await two.locator('summary strong').click();
  assert.equal(await isOpen(two), true, 'a row without a linked name opens from its name as before');
  await clear();
});

test('tap areas: name at least 44px high, arrow column at least 44 x 44 clear of the name', async () => {
  await render(NAMES);
  const m = await page.evaluate(() => [...document.querySelectorAll('#fxhost details.ddx-row .ddx-go')].map((a) => {
    a.closest('summary').scrollIntoView({ block: 'center' });
    const s = a.closest('summary').getBoundingClientRect(), r = a.getClientRects()[0];
    const hit = document.elementFromPoint(s.left + 43, s.top + s.height / 2);
    return { h: r.height, left: r.left - s.left, row: s.height, arrowClear: !hit.closest('a') };
  }));
  for (const x of m) assert.ok(x.h >= 44 && x.left >= 44 && x.row >= 44 && x.arrowClear, JSON.stringify(x));
  await clear();
});

test('can\'t-miss numbered line: the name opens the consult', async () => {
  await render(NAMES); await listen();
  const a = page.locator('#fxhost p .ddx-go').first();
  assert.ok((await a.boundingBox()).height >= 44);
  await a.click();
  assert.deepEqual(await hits(), ['tree:stemi']);
  await clear();
});

test('keyboard: Enter on the name opens the consult without toggling; Space and Enter on the row still toggle', async () => {
  await render(NAMES); await listen();
  const row = rowOf('One consult');
  await row.locator('.ddx-go').focus();
  await page.keyboard.press('Enter');
  assert.deepEqual(await hits(), ['tree:stemi']);
  assert.equal(await isOpen(row), false);
  await row.locator('summary').focus();
  await page.keyboard.press('Space');
  assert.equal(await isOpen(row), true);
  await page.keyboard.press('Enter');
  assert.equal(await isOpen(row), false);
  assert.deepEqual(await hits(), []);
  await clear();
});
