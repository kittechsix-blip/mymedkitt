// Card typeset (j04): components/card-typeset.js on real Chromium against docs/. Run: node --test scripts/card-typeset.dom.test.mjs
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




async function open() {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html');
  await page.waitForTimeout(500);
  await page.evaluate(async () => {
    const m = await import('./components/card-typeset.js');
    window.__tb = m.typesetBlock; window.__ti = m.typesetInline;
    const host = document.createElement('div'); host.id = 'host';
    document.body.innerHTML = ''; document.body.appendChild(host);
  });
  return { ctx, page, errs };
}

/** Build a container of <p> lines, typeset it, report the result. */
const run = (page, lines, cls = 'decision-card__body') => page.evaluate(([ls, c]) => {
  const el = document.createElement('div'); el.className = c;
  for (const l of ls) { const p = document.createElement('p'); p.textContent = l; el.appendChild(p); }
  document.getElementById('host').appendChild(el);
  const before = el.textContent;
  window.__tb(el);
  const after = el.textContent;
  const html1 = el.innerHTML;
  window.__tb(el);
  return {
    same: before === after, again: html1 === el.innerHTML,
    ps: [...el.children].map((p) => ({ cls: p.className, kind: p.dataset.tsKind || '', mk: p.querySelector(':scope > .chap-mk')?.textContent ?? null, sr: [...p.querySelectorAll('.ts-sr')].map((s) => s.textContent), text: p.textContent, em: p.querySelectorAll('em').length, del: p.querySelectorAll('del').length })),
    inputs: el.querySelectorAll('input').length,
    ts: el.hasAttribute('data-ts'),
  };
}, [lines, cls]);

test('dash, star and dot bullets get chap-li + chap-mk; -5 mEq and **bold** are not bullets', async () => {
  const { ctx, page, errs } = await open();
  const r = await run(page, ['- one', '* two', '• three', '-5 mEq/L bolus', '**Bold** start']);
  assert.ok(r.same && r.again && r.ts);
  for (let i = 0; i < 3; i++) { assert.ok(r.ps[i].cls.includes('chap-li'), 'p' + i); assert.ok(r.ps[i].mk); }
  assert.deepEqual(r.ps.slice(0, 3).map((p) => p.kind), ['dash', 'star', 'dot']);
  assert.equal(r.ps[3].cls, ''); assert.equal(r.ps[4].cls, '');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('- [ ] hides "[ ] " and makes no input', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['- [ ] check airway', '- [x] done already']);
  assert.ok(r.same);
  assert.equal(r.ps[0].kind, 'chk'); assert.deepEqual(r.ps[0].sr, ['[ ] ']);
  assert.equal(r.inputs, 0);
  assert.equal(r.ps[1].text, '- [x] done already'); // [x] never hidden (the app's own chapter pass may still draw its bullet)
  await ctx.close();
});

test('--- becomes ts-hr; # heads become chap-h; #11 blade is unchanged', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['---', '# Head', '#11 blade', 'plain']);
  assert.ok(r.same && r.again);
  assert.ok(r.ps[0].cls.includes('ts-hr'));
  assert.ok(r.ps[1].cls.includes('chap-h'));
  assert.equal(r.ps[2].cls, '');
  await ctx.close();
});

test('consecutive > lines are one plate; STOP makes it crit; >36-48h and > ULN unchanged', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['> First note', '> STOP the infusion', '> Last note', 'gap', '>36-48h', '> ULN']);
  assert.ok(r.same && r.again);
  const [a, b, c] = r.ps;
  for (const p of [a, b, c]) { assert.ok(p.cls.includes('ts-q')); assert.ok(p.cls.includes('ts-q--crit')); }
  assert.ok(!a.cls.includes('ts-q--next')); assert.ok(a.cls.includes('ts-q--more'));
  assert.ok(b.cls.includes('ts-q--next') && b.cls.includes('ts-q--more'));
  assert.ok(c.cls.includes('ts-q--next')); assert.ok(!c.cls.includes('ts-q--more'));
  assert.equal(r.ps[4].cls, ''); assert.equal(r.ps[5].cls, '');
  await ctx.close();
});

test('*Shigella* -> em, ~~propofol~~ -> del; HLA-B*1502 and 5*10 unchanged', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['Think *Shigella* here', 'Use ~~propofol~~ instead', 'HLA-B*1502 and 5*10 stay']);
  assert.ok(r.same && r.again);
  assert.equal(r.ps[0].em, 1); assert.equal(r.ps[1].del, 1);
  assert.equal(r.ps[2].em, 0); assert.equal(r.ps[2].del, 0);
  await ctx.close();
});

test('recommendation is bullets-only; typesetInline sets data-ts once', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['- act now', '# Not a head'], 'result-recommendation');
  assert.ok(r.same);
  assert.ok(r.ps[0].cls.includes('chap-li')); assert.equal(r.ps[1].cls, '');
  const i = await page.evaluate(() => {
    const p = document.createElement('p'); p.textContent = 'a *b* c';
    document.getElementById('host').appendChild(p);
    window.__ti(p); const h = p.innerHTML; window.__ti(p);
    return { h, same: h === p.innerHTML, t: p.textContent, ts: p.hasAttribute('data-ts') };
  });
  assert.ok(i.same && i.ts); assert.equal(i.t, 'a *b* c'); assert.ok(i.h.includes('<em'));
  await ctx.close();
});
