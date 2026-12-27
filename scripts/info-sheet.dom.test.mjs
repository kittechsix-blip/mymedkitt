// Info pages as framed sheets on real Chromium against docs/ served locally. Run: node --test scripts/info-sheet.dom.test.mjs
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

async function open(hash, viewport = { width: 390, height: 780 }) {
  const ctx = await browser.newContext({ viewport, serviceWorkers: 'block' });
  await noLiveDb(ctx);
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html' + hash);
  await page.waitForSelector('.info-modal-overlay', { state: 'attached' });
  await page.waitForTimeout(300);
  return { page, ctx, errs };
}

test('sheet: overlay tagged, strip chips match headings in order, chip jumps below the header, hash unchanged', async () => {
  const hash = '#/info/sedation-options-use-cases';
  const { page, ctx, errs } = await open(hash);
  const r = await page.evaluate(() => {
    const o = document.querySelector('.info-modal-overlay');
    const heads = [...o.querySelectorAll('.info-modal-body > .info-page-section > .info-page-section-heading')].map((h) => h.textContent);
    const nav = o.querySelector('nav[aria-label="On this page"]');
    const chips = nav ? [...nav.querySelectorAll('button.info-sheet-toc__chip')].map((b) => b.textContent) : [];
    return { sheet: o.classList.contains('info-sheet'), heads, chips, navFirst: nav && nav === o.querySelector('.info-modal-body').firstElementChild };
  });
  assert.ok(r.sheet);
  assert.ok(r.chips.length >= 3);
  assert.deepEqual(r.chips, r.heads);
  const idx = r.chips.length - 1;
  await page.locator('.info-sheet-toc__chip').nth(idx).click();
  await page.waitForTimeout(200);
  const j = await page.evaluate((i) => {
    const o = document.querySelector('.info-modal-overlay');
    const s = [...o.querySelectorAll('.info-modal-body > .info-page-section')].filter((x) => x.querySelector(':scope > .info-page-section-heading'))[i];
    const hb = o.querySelector('.modal-header').getBoundingClientRect().bottom;
    return { top: s.getBoundingClientRect().top, hb, hash: location.hash };
  }, idx);
  assert.equal(j.hash, hash);
  assert.ok(j.top >= j.hb - 2 && j.top <= j.hb + 40, `section top ${j.top} vs header bottom ${j.hb}`);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('markers: lead characters stay in textContent, selectable and not aria-hidden', async () => {
  const { page, ctx } = await open('#/info/sedation-options-use-cases');
  const r = await page.evaluate(() => {
    const ps = [...document.querySelectorAll('.info-modal-overlay p.info-sheet-li')];
    return ps.map((p) => {
      const mk = p.querySelector(':scope > .info-sheet-mk');
      return { ok: !!mk && p.firstChild === mk && p.textContent.startsWith(mk.textContent) && /^\s*([-•–]|\d{1,2}[.)])\s+$/.test(mk.textContent), hidden: mk && mk.hasAttribute('aria-hidden'), us: mk && getComputedStyle(mk).userSelect };
    });
  });
  assert.ok(r.length > 0, 'page has no list lines');
  for (const m of r) { assert.ok(m.ok); assert.ok(!m.hidden); assert.notEqual(m.us, 'none'); }
  await ctx.close();
});

test('stop page: sheet tag but no strip', async () => {
  const { page, ctx, errs } = await open('#/info/ards-stop');
  const r = await page.evaluate(() => {
    const o = document.querySelector('.info-modal-overlay');
    return { sheet: o.classList.contains('info-sheet'), nav: !!o.querySelector('nav[aria-label="On this page"]'), items: o.querySelectorAll('.info-page-stop-item').length };
  });
  assert.ok(r.sheet);
  assert.ok(r.items > 0, 'not a stop page');
  assert.equal(r.nav, false);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('no horizontal scroll at 375 wide', async () => {
  const { page, ctx, errs } = await open('#/info/sedation-options-use-cases', { width: 375, height: 740 });
  const r = await page.evaluate(() => {
    const b = document.querySelector('.info-modal-body');
    return { doc: document.documentElement.scrollWidth - document.documentElement.clientWidth, body: b.scrollWidth - b.clientWidth };
  });
  assert.ok(r.doc <= 0 && r.body <= 0, JSON.stringify(r));
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('two-digit numbered markers leave a clear gap before the text', async () => {
  const { page, ctx, errs } = await open('#/info/thorac-steps');
  const r = await page.evaluate(() => {
    const out = [];
    for (const mk of document.querySelectorAll('.info-sheet .info-sheet-mk--n')) {
      const t = mk.nextSibling; if (!t || t.nodeType !== 3 || !t.data.trim()) continue;
      const range = document.createRange(); range.setStart(t, 0); range.setEnd(t, 1);
      const w = document.createRange(); w.selectNodeContents(mk);
      out.push({ mk: mk.textContent.trim(), gap: range.getBoundingClientRect().left - w.getBoundingClientRect().right });
    }
    return out;
  });
  assert.ok(r.some((x) => /^\d\d/.test(x.mk)), 'thorac-steps should carry a two-digit marker: ' + JSON.stringify(r.map((x) => x.mk)));
  for (const x of r) assert.ok(x.gap >= 4, `marker ${x.mk} gap ${x.gap}`);
  assert.deepEqual(errs, []);
  await ctx.close();
});

test('a jumped-to section flashes green over its paper', async () => {
  const { page, ctx, errs } = await open('#/info/sedation-options-use-cases');
  const chips = page.locator('.info-sheet-toc__chip');
  await chips.nth(1).click();
  await page.waitForTimeout(450); // .cite-highlight fades in over 0.3s
  const bg = await page.evaluate(() => {
    const s = document.querySelector('.info-modal-body > .info-page-section.cite-highlight');
    return s ? getComputedStyle(s).backgroundColor : null;
  });
  assert.equal(bg, 'rgba(34, 139, 34, 0.15)');
  assert.deepEqual(errs, []);
  await ctx.close();
});

// dressTrickCard: workshop-card classes on a Tricks of the Trade section, built the way info-page.ts builds it.
async function dressInPage(lineSets) {
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  await noLiveDb(ctx);
  const page = await ctx.newPage();
  await page.goto(base + 'app.html');
  const out = await page.evaluate(async (sets) => {
    const { dressTrickCard, markListLine } = await import('/components/info-sheet.js');
    const res = [];
    for (const lines of sets) {
      const sec = document.createElement('div'); sec.className = 'info-page-section';
      const h = document.createElement('h2'); h.className = 'info-page-section-heading'; h.textContent = 'Trick'; sec.appendChild(h);
      for (const [label, rest] of lines) {
        const p = document.createElement('p'); p.className = 'info-page-text';
        if (label) { const b = document.createElement('strong'); b.textContent = label; p.appendChild(b); p.appendChild(document.createTextNode(rest)); }
        else p.appendChild(document.createTextNode(rest));
        markListLine(p); sec.appendChild(p);
      }
      document.body.appendChild(sec);
      const before = sec.textContent;
      dressTrickCard(sec);
      const once = sec.querySelectorAll('svg').length;
      dressTrickCard(sec);
      const ps = [...sec.querySelectorAll(':scope > p')];
      res.push({
        cls: sec.className, same: sec.textContent === before, twice: sec.querySelectorAll('svg').length, once,
        pcls: ps.map((p) => p.className),
        ns: [...sec.querySelectorAll('.info-sheet-mk--n')].map((m) => m.dataset.n),
        last: ps.map((p) => p.hasAttribute('data-last')),
        svgHidden: [...sec.querySelectorAll('svg')].map((s) => s.getAttribute('aria-hidden')),
        svgInSource: !!sec.querySelector('p.workshop-card__source > svg.workshop-card__book'),
      });
    }
    return res;
  }, lineSets);
  await ctx.close();
  return out;
}

test('dressTrickCard: classes, step numbers, last step, one aria-hidden svg, text unchanged, idempotent', async () => {
  const [full, dental] = await dressInPage([
    [['Accomplishes:', ' a thing'], ['How to:', ''], [null, '1. a'], [null, '2. b'], ['Equipment:', ' x'], [null, '_Source: y_']],
    [['How to:', ' do it in one run-in paragraph.'], [null, '_Source: z_']],
  ]);
  assert.ok(full.cls.includes('workshop-card'));
  assert.deepEqual(full.pcls.map((c) => c.replace('info-page-text', '').replace('info-sheet-li', '').trim()),
    ['workshop-card__lead', 'workshop-card__how', 'workshop-card__step', 'workshop-card__step', 'workshop-card__equip', 'workshop-card__source']);
  assert.deepEqual(full.ns, ['1', '2']);
  assert.deepEqual(full.last, [false, false, false, true, false, false]);
  assert.equal(full.once, 1); assert.equal(full.twice, 1);
  assert.deepEqual(full.svgHidden, ['true']);
  assert.ok(full.svgInSource);
  assert.ok(full.same, 'textContent unchanged');
  assert.ok(dental.pcls[0].includes('workshop-card__how'));
  assert.ok(!dental.pcls.some((c) => c.includes('workshop-card__step')));
  assert.ok(!dental.last.some(Boolean));
  assert.ok(dental.same);
});

test('workshop cards only on Tricks of the Trade sheets; "Do NOT use if:" gets its label plate', async () => {
  const other = await open('#/info/sedation-options-use-cases');
  assert.equal(await other.page.locator('.workshop-card').count(), 0, 'a non-tricks info page must not be dressed');
  assert.deepEqual(other.errs, []);
  await other.ctx.close();
  const tk = await open('#/info/tricks-urology');
  const r = await tk.page.evaluate(() => ({
    cards: document.querySelectorAll('.info-sheet .workshop-card').length,
    avoid: [...document.querySelectorAll('.workshop-card__avoid > strong:first-child')].map((s) => s.textContent.trim()),
  }));
  assert.ok(r.cards > 0, 'tricks sheet should carry workshop cards');
  assert.ok(r.avoid.includes('Do NOT use if:'), JSON.stringify(r.avoid));
  assert.deepEqual(tk.errs, []);
  await tk.ctx.close();
});

test('route map: numbered Steps sections become stations; text unchanged; other pages untouched', async () => {
  const { page, ctx, errs } = await open('#/info/renal-colic-steps');
  const r = await page.evaluate(() => {
    const st = [...document.querySelectorAll('.info-sheet .info-route-station')];
    const h = st.map((s) => s.querySelector(':scope > .info-page-section-heading'));
    const cs = getComputedStyle(h[0]);
    return {
      n: st.length, first: document.querySelectorAll('.info-sheet .info-route-station--first').length,
      last: document.querySelectorAll('.info-sheet .info-route-station--last').length,
      heads: h.map((x) => x.textContent.trim()), route: document.querySelector('.info-modal-body').classList.contains('info-route'),
      bg: cs.backgroundImage, color: cs.color,
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
    };
  });
  assert.ok(r.n >= 2, JSON.stringify(r));
  assert.equal(r.first, 1); assert.equal(r.last, 1);
  r.heads.forEach((t, i) => { assert.match(t, /^\d{2} · /); assert.equal(Number(t.slice(0, 2)), i + 1); });
  assert.ok(r.route);
  assert.ok(r.bg.includes('linear-gradient'), r.bg);
  assert.equal(r.color, 'rgb(255, 255, 255)');
  assert.ok(r.sw <= r.cw, 'no horizontal scroll');
  assert.deepEqual(errs, []);
  await ctx.close();
  const other = await open('#/info/sedation-options-use-cases');
  assert.equal(await other.page.locator('.info-route-station').count(), 0);
  assert.deepEqual(other.errs, []);
  await other.ctx.close();
});

test('markRouteStations: only a 1, 2, 3... run; restarts, gaps, unheaded and table sections end a run; idempotent', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  await noLiveDb(ctx);
  const page = await ctx.newPage();
  await page.goto(base + 'app.html');
  const r = await page.evaluate(async () => {
    const { markRouteStations } = await import('/components/info-sheet.js');
    const make = (spec) => spec.map((t) => {
      const s = document.createElement('div'); s.className = 'info-page-section';
      if (t !== null) { const h = document.createElement('h2'); h.className = 'info-page-section-heading'; h.textContent = t.replace('+table', ''); s.appendChild(h); }
      if (t && t.endsWith('+table')) { const w = document.createElement('div'); w.className = 'info-page-comparison-wrap'; s.appendChild(w); }
      return s;
    });
    const tag = (secs) => secs.map((s) => (s.classList.contains('info-route-station') ? (s.classList.contains('info-route-station--first') ? 'F' : s.classList.contains('info-route-station--last') ? 'L' : 'S') : '-')).join('');
    const a = make(['Intro', '01 · A', '02 · B', '03 · C', 'Notes', '1. X', '2) Y']);
    const ra = markRouteStations(a); const ta = tag(a); markRouteStations(a); const ta2 = tag(a);
    const b = make(['01 · A', '03 · C']); const rb = markRouteStations(b);
    const c = make(['01 · A', null, '02 · B']); const rc = markRouteStations(c);
    const d = make(['01 · A', '02 · B+table', '03 · C']); const rd = markRouteStations(d);
    const e = make(['01 · A', '01 · A2', '02 · B']); const re = markRouteStations(e); const te = tag(e);
    return { ra, ta, ta2, rb, rc, rd, re, te };
  });
  assert.equal(r.ra, true); assert.equal(r.ta, '-FSL-FL'); assert.equal(r.ta2, r.ta);
  assert.equal(r.rb, false); assert.equal(r.rc, false); assert.equal(r.rd, false);
  assert.equal(r.re, true); assert.equal(r.te, '-FL');
  await ctx.close();
});
