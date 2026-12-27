// Arrow chains as a sequence (j03): components/arrow-chains.js on real Chromium against docs/. Run: node --test scripts/arrow-chains.dom.test.mjs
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






const LS = () => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); };

async function open(width = 390, hash = '') {
  const ctx = await browser.newContext({ viewport: { width, height: 800 }, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(LS);
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html' + hash);
  await page.waitForTimeout(500);
  await page.evaluate(async () => {
    const m = await import('./components/arrow-chains.js');
    window.__draw = m.drawArrowChains; window.__analyze = m.analyzeText;
  });
  return { ctx, page, errs };
}

/** Build a card holding the given lines, attach it (so the layout can be measured), draw, report. `lines` entries are text or {html}. */
const run = (page, lines, { attach = true } = {}) => page.evaluate(async ([ls, att]) => {
  const card = document.createElement('div'); card.className = 'decision-card';
  const el = document.createElement('div'); el.className = 'decision-card__body'; card.appendChild(el);
  for (const l of ls) { const p = document.createElement('p'); if (typeof l === 'string') p.textContent = l; else p.innerHTML = l.html; el.appendChild(p); }
  if (att) { card.style.cssText = 'width:340px'; document.getElementById('main-content').prepend(card); }
  window.__clicks = [];
  const before = card.textContent, htmlBefore = card.innerHTML;
  const st = window.__draw(card);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const after = card.textContent, html1 = card.innerHTML;
  window.__draw(card);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return {
    same: before === after, again: html1 === card.innerHTML, untouched: htmlBefore === html1, stats: st,
    chains: [...card.querySelectorAll('.rsi-chain')].map((c) => ({ steps: c.children.length, v: c.classList.contains('rsi-chain--v'), h: c.classList.contains('rsi-chain--h'), text: c.textContent })),
    plates: card.querySelectorAll('.rsi-chain .answer-plate').length,
    id: (card.id = 'j03-card'),
  };
}, [lines, attach]);

test('analyzeText: rule and constants', async () => {
  const { ctx, page } = await open();
  const r = await page.evaluate(() => {
    const a = window.__analyze;
    return {
      three: a('Rhythm control stepwise: IV Mg → amiodarone → DC cardioversion; favored for NOAF').chains.length,
      oneArrow: a('A → B').chains.length,
      ascii: a('A -> B -> C').chains.length,
      bracket: a('Do (A → B → C) now'),
      list: a('if X → do Y, if Z → do W → done'),
      long: a('first thing ' + 'x'.repeat(50) + ' → B → C'),
      lead: (() => { const S = '• Aspirate → Inject → Reassess'; const c = a(S).chains[0]; return c && S.slice(c.segs[0][0], c.segs[0][1]); })(),
      label: (() => { const S = 'Escalate: epi → methylene blue → vasopressin'; const c = a(S).chains[0]; return c && S.slice(c.segs[0][0], c.segs[0][1]); })(),
    };
  });
  assert.equal(r.three, 1); assert.equal(r.oneArrow, 0); assert.equal(r.ascii, 1);
  assert.deepEqual([r.bracket.chains.length, r.bracket.declined[0]], [0, 'bracket']);
  assert.deepEqual([r.list.chains.length, r.list.declined[0]], [0, 'list']);
  assert.deepEqual([r.long.chains.length, r.long.declined[0]], [0, 'long']);
  assert.equal(r.lead, 'Aspirate'); assert.equal(r.label, 'epi');
  await ctx.close();
});

test('refractory anaphylaxis card at 390 px: a four-step vertical run, text identical', async () => {
  const { ctx, page, errs } = await open(390, '#/tree/anaphylaxis/node/anaph-refractory');
  await page.waitForSelector('.decision-card--active .rsi-chain');
  await page.waitForTimeout(600);
  const r = await page.evaluate(() => {
    const c = document.querySelector('.decision-card--active .rsi-chain');
    const slab = c.closest('.card-answer');
    return { v: c.classList.contains('rsi-chain--v'), steps: c.querySelectorAll('.rsi-ch__step').length, arrows: [...c.querySelectorAll('.rsi-ch__arrow')].map((a) => a.textContent),
      text: slab.textContent.replace(/\s+/g, ' '), sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
  });
  assert.ok(r.v, 'vertical'); assert.equal(r.steps, 4); assert.deepEqual(r.arrows, ['→', '→', '→']);
  assert.ok(r.text.includes('Maximize epi + fluids → methylene blue → vasopressin → VA-ECMO; re-evaluate diagnosis if not responding'));
  assert.ok(r.sw <= r.cw, 'no horizontal scroll');
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('WCT "100J → 200J → 360J": one row, dose plates intact', async () => {
  const { ctx, page } = await open(390, '#/tree/wide-complex-tachycardia/node/wct-unstable-tx');
  await page.waitForSelector('.decision-card--active .rsi-chain');
  await page.waitForTimeout(600);
  const r = await page.evaluate(() => {
    const c = document.querySelector('.decision-card--active .card-answer .rsi-chain');
    return { h: c.classList.contains('rsi-chain--h'), plates: [...c.querySelectorAll('.answer-plate')].map((p) => p.textContent), text: c.textContent };
  });
  assert.ok(r.h, 'horizontal'); assert.deepEqual(r.plates, ['100J', '200J', '360J']);
  assert.equal(r.text, '100J → 200J → 360J.');
  await ctx.close();
});

test('declined clauses are left exactly as drawn (bracket, list, long piece, one arrow)', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['Do (A → B → C) now', 'If X → do Y, if Z → do W → done', 'first ' + 'x'.repeat(50) + ' → B → C', 'Only one → arrow here']);
  assert.ok(r.untouched); assert.equal(r.chains.length, 0);
  await ctx.close();
});

test('a link and a dose button inside a step are the same nodes, text identical', async () => {
  const { ctx, page } = await open();
  const r = await page.evaluate(async () => {
    const card = document.createElement('div'); card.className = 'decision-card'; card.style.width = '340px';
    const p = document.createElement('p');
    p.innerHTML = 'Give <a href="#/drug/x" class="body-inline-link">epi</a> → then <button class="dose-calc-link">0.3 mg</button> IM → reassess';
    card.append(p); document.getElementById('main-content').prepend(card);
    const a = p.querySelector('a'), btn = p.querySelector('button');
    const before = card.textContent;
    window.__draw(card);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const same = before === card.textContent;
    card.id = 'j03-link';
    return { same, chains: card.querySelectorAll('.rsi-chain').length, sameNodes: p.querySelector('a') === a && p.querySelector('button') === btn, inChain: !!card.querySelector('.rsi-chain a') && !!card.querySelector('.rsi-chain button') };
  });
  assert.ok(r.same); assert.equal(r.chains, 1); assert.ok(r.sameNodes && r.inChain);
  await ctx.close();
});

test('clicking a button inside a step fires its own handler', async () => {
  const { ctx, page } = await open();
  const got = await page.evaluate(async () => {
    const card = document.createElement('div'); card.className = 'decision-card'; card.style.width = '340px'; card.id = 'j03-click';
    const p = document.createElement('p');
    p.innerHTML = 'Load <button class="dose-calc-link" id="j03-btn">5 mg</button> → hold → <a href="#/x" id="j03-a" class="body-inline-link">recheck</a> → stop';
    card.append(p); document.getElementById('main-content').prepend(card);
    window.__got = [];
    document.getElementById('j03-btn').addEventListener('click', () => window.__got.push('btn'));
    document.getElementById('j03-a').addEventListener('click', (e) => { e.preventDefault(); window.__got.push('a'); });
    window.__draw(card);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return card.querySelectorAll('.rsi-chain').length;
  });
  assert.equal(got, 1);
  await page.click('#j03-btn'); await page.click('#j03-a');
  assert.deepEqual(await page.evaluate(() => window.__got), ['btn', 'a']);
  await ctx.close();
});

test('idempotent: a second draw changes nothing; a bullet line (typeset marker) keeps its marker out of the chain', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['Escalate: epi + fluids → methylene blue → vasopressin → VA-ECMO; re-evaluate if not responding', { html: '<span class="chap-mk" aria-hidden="true">• </span>Aspirate → Inject → Wait → Reassess' }]);
  assert.ok(r.same && r.again); assert.equal(r.chains.length, 2);
  assert.deepEqual(r.chains.map((c) => c.steps), [4, 4]);
  assert.ok(!r.chains[1].text.includes('•'), 'marker stays outside the chain');
  assert.equal(r.stats.error, 0);
  await ctx.close();
});

test('two rules in one run of text: a sentence end inside the ladder declines (ct-pe-ddimer)', async () => {
  const { ctx, page } = await open();
  const r = await run(page, ['0 items → cutoff 1000 µg/L FEU. ≥1 item → cutoff 500 µg/L FEU.', 'Cutoff 0.5 → 1.0 → 2.0 mg/L now']);
  assert.equal(r.chains.length, 1, 'decimals do not split; only the decimal line draws');
  assert.ok(/0\.5 → 1\.0 → 2\.0/.test(r.chains[0].text));
  const a = await page.evaluate(() => ({ s: window.__analyze('0 items → cutoff 1000 FEU. ≥1 item → cutoff 500 FEU.'), t: window.__analyze('A → B → C. D → E → F').chains.length, ab: window.__analyze('Use e.g. a → b → c now').chains.length }));
  assert.equal(a.s.chains.length, 0); assert.equal(a.t, 2); assert.equal(a.ab, 0, 'backstop: ". " inside a step declines');
  await ctx.close();
});

test('an emphasis run inside a longer sentence declines; a lone emphasis block or a SPAN host still draws (hh-co-verdict)', async () => {
  const { ctx, page } = await open();
  const emb = await run(page, [{ html: 'Half-life is <strong>~4-5 h on room air → ~60-90 min on O2 → ~20-30 min on HBO</strong>.' }]);
  assert.ok(emb.untouched); assert.equal(emb.chains.length, 0);
  const lone = await run(page, [{ html: '<strong>epi → fluids → pressor → ECMO</strong>' }]);
  assert.equal(lone.chains.length, 1);
  const span = await run(page, [{ html: 'Ladder: <span class="answer-line">Oxytocin → Methergine → Hemabate → Miso.</span>' }]);
  assert.equal(span.chains.length, 1); assert.ok(span.same);
  await ctx.close();
});

test('resize re-measures: a chain that fits at 1280 goes vertical at 320 and back', async () => {
  const { ctx, page } = await open(1280);
  await run(page, ['Ladder: first thing here → second thing here → third thing here → fourth thing here']);
  const wide = await page.evaluate(() => document.querySelector('#j03-card .rsi-chain').className);
  await page.setViewportSize({ width: 320, height: 800 });
  await page.evaluate(() => { document.querySelector('#j03-card').style.width = '280px'; });
  await page.waitForTimeout(400);
  const narrow = await page.evaluate(() => document.querySelector('#j03-card .rsi-chain').className);
  assert.ok(/rsi-chain--v/.test(narrow), narrow);
  assert.ok(/rsi-chain--h/.test(wide) || /rsi-chain--v/.test(wide));
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.evaluate(() => { document.querySelector('#j03-card').style.width = '1000px'; });
  await page.waitForTimeout(400);
  assert.ok(/rsi-chain--h/.test(await page.evaluate(() => document.querySelector('#j03-card .rsi-chain').className)), 'back to one row');
  await ctx.close();
});
