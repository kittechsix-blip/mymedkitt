// RAPID drug tile dose steps (k03): components/rapid-dose-steps.js on real Chromium against docs/. Run: node --test scripts/rapid-dose-steps.dom.test.mjs
// Baseline = the drug's own regimen paragraph read from the drug data, so "words unchanged" is measured, not assumed.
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


async function open(hash, width = 390, height = 780) {
  const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block', hasTouch: true, isMobile: true });
  await ctx.route((u) => !/^(127\.0\.0\.1|localhost)$/.test(u.hostname), (r) => r.abort());
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); localStorage.setItem('medkitt-banner-dismissed', 'true'); });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base + 'app.html' + hash);
  await page.waitForTimeout(800);
  return { ctx, page, errs };
}
const norm = (s) => s.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim(); // renderRich draws **bold** without the asterisks

// For the open tile: every p.rapid-regimen against the drug data paragraph it was built from.
const readTile = (page, treeId, tileId) => page.evaluate(async ([tid, id]) => {
  const ds = await import('./services/drug-service.js');
  await ds.initDrugs();
  const { RAPID_STRIPS } = await import('./data/rapid/index.js');
  let tile;
  for (const s of Object.values(RAPID_STRIPS)) if (s.treeId === tid) for (const v of s.variants) for (const t of v.tiles) if (t.layout === 'drug' && t.id === id) tile = t;
  const exp = document.getElementById('rapid-exp-' + id);
  if (!exp) return null;
  const drug = ds.getDrug(tile.drug.id);
  const dose = drug.dosing.find((d) => d.indication === tile.drug.indication);
  const paras = dose.regimen.split(/\n\s*\n/).filter((x) => x.trim() !== '').map((x) => x.trim());
  const ps = [...exp.querySelectorAll('p.rapid-regimen')];
  return {
    paras, got: ps.map((p) => p.textContent), k: ps.map((p) => p.dataset.k03 || ''),
    steps: ps.map((p) => [...p.querySelectorAll('.k03-step')].map((x) => x.textContent)),
    roles: ps.map((p) => p.querySelector('[role=list] > [role=listitem]') !== null),
    overflow: document.documentElement.scrollWidth > window.innerWidth,
  };
}, [treeId, tileId]);

const tapTile = async (page, id) => { await page.tap(`.rapid-tile[data-tile-id="${id}"]`); await page.waitForTimeout(200); };

test('beta-blocker OD high-dose insulin: 2 steps, words unchanged', async () => {
  const { ctx, page, errs } = await open('#/tree/beta-blocker-od/rapid');
  await tapTile(page, 'hiet');
  const r = await readTile(page, 'beta-blocker-od', 'hiet');
  const i = r.k.indexOf('steps');
  assert.ok(i >= 0, JSON.stringify(r.k));
  assert.equal(r.steps[i].length, 2);
  assert.ok(r.roles[i]);
  r.got.forEach((g, j) => assert.equal(norm(g), norm(r.paras[j])));
  assert.equal(r.overflow, false);
  assert.deepEqual(errs, []); await ctx.close();
});

for (const [name, hash, tile] of [['eclampsia magnesium', '#/tree/eclampsia/rapid', 'magnesium'], ['anaphylaxis epinephrine infusion', '#/tree/anaphylaxis/rapid', 'iv-epi-infusion']]) {
  test(name + ': steps shown, words unchanged', async () => {
    const { ctx, page, errs } = await open(hash);
    await tapTile(page, tile);
    const r = await readTile(page, hash.split('/')[2], tile);
    assert.ok(r.k.includes('steps'), JSON.stringify(r.k));
    r.got.forEach((g, j) => assert.equal(norm(g), norm(r.paras[j])));
    assert.ok(r.steps.flat().length >= 2);
    assert.deepEqual(errs, []); await ctx.close();
  });
}

test('sweep: every RAPID card and drug tile keeps its words, no overflow at 390, no optional step', async () => {
  const boot = await open('#/');
  const strips = await boot.page.evaluate(async () => { const { RAPID_STRIPS } = await import('./data/rapid/index.js'); return Object.values(RAPID_STRIPS).map((s) => [s.treeId, s.variants.map((v) => v.tiles.filter((t) => t.layout === 'drug').map((t) => t.id))]); });
  await boot.ctx.close();
  const c = { cards: 0, tiles: 0, paras: 0, steps: 0, declined: 0, none: 0, notLive: [] }; const fired = [];
  for (const [treeId, variants] of strips) {
    if (!variants.some((v) => v.length)) continue;
    const { ctx, page, errs } = await open('#/tree/' + treeId + '/rapid');
    if (!(await page.$('.rapid-tile'))) { c.notLive.push(treeId); await ctx.close(); continue; } // unapproved strip: the app shows no RAPID card
    c.cards++;
    for (const [vi, tiles] of variants.entries()) {
     if (vi > 0) { await page.evaluate((i) => document.querySelector(`[data-variant-idx="${i}"]`)?.click(), vi); await page.waitForTimeout(150); }
     for (const id of tiles) {
      await page.evaluate((i) => document.querySelector(`.rapid-tile[data-tile-id="${i}"]`)?.click(), id);
      await page.waitForTimeout(80);
      const r = await readTile(page, treeId, id);
      c.tiles++;
      r.got.forEach((g, j) => {
        c.paras++;
        assert.equal(norm(g), norm(r.paras[j]), treeId + '/' + id + ' paragraph ' + j);
        if (r.k[j] === 'steps') { c.steps++; assert.ok(!/\boptional\b/i.test(g), treeId + '/' + id + ' optional'); assert.ok(r.roles[j]); fired.push(treeId + '/' + id + ': ' + r.steps[j].map((x) => '[' + norm(x).slice(0, 60) + ']').join(' ')); }
        else if (r.k[j] === 'declined') c.declined++; else c.none++;
      });
      assert.equal(r.overflow, false, treeId + '/' + id + ' overflows at 390');
     }
    }
    assert.deepEqual(errs, [], treeId); await ctx.close();
  }
  console.log('k03 sweep:', JSON.stringify(c)); console.log(fired.join('\n'));
  assert.ok(c.tiles > 20 && c.steps >= 3, JSON.stringify(c));
});

test('fixtures: typesetter declines or leaves doubtful paragraphs untouched, and draws the clean ones', async () => {
  const { ctx, page, errs } = await open('#/');
  const r = await page.evaluate(async () => {
    const { typesetRapidRegimen } = await import('./components/rapid-dose-steps.js');
    const build = (html) => { const p = document.createElement('p'); p.className = 'rapid-regimen'; p.innerHTML = html; document.body.appendChild(p); return p; };
    const run = (html) => {
      const p = build(html); const nodes = [...p.childNodes]; const inner = p.innerHTML; const text = p.textContent;
      const res = typesetRapidRegimen(p);
      return { res, sameNodes: nodes.length === p.childNodes.length && nodes.every((n, i) => n === p.childNodes[i]), sameHtml: p.innerHTML === inner, sameText: p.textContent === text,
        steps: [...p.querySelectorAll('.k03-step')].map((x) => x.textContent.trim()) };
    };
    return {
      a: run('Give <strong>4 g</strong> IV over 15 min, then 2 g/hr infusion for 24 hours.'),
      b: run('Give 4 g IV over 15 minutes<span class="rapid-num">, then</span> 2 g/hr infusion for 24 hours.'),
      c: run('Loading: 4 g IV. Maintenance: 2 g/hr. Bolus optional.'),
      d: run('150 mg IV over 10 min. Then 1 mg/min × 6h, then 0.5 mg/min × 18h (max 2.2 g/24h).'),
      e: run('Give <span class="rapid-num">4 g</span> IV over 15 minutes, then <span class="rapid-num">2 g/hr</span> infusion for 24 hours.'),
    };
  });
  for (const k of ['a', 'b', 'c']) {
    assert.ok(['declined', 'none'].includes(r[k].res), k + ' ' + r[k].res);
    assert.ok(r[k].sameNodes && r[k].sameHtml, k + ' nodes/html changed');
  }
  assert.equal(r.b.res, 'declined'); assert.equal(r.c.res, 'none');
  assert.equal(r.d.res, 'steps'); assert.equal(r.d.steps.length, 2); assert.ok(r.d.sameText);
  assert.equal(r.d.steps[1], 'Then 1 mg/min × 6h, then 0.5 mg/min × 18h (max 2.2 g/24h).');
  assert.equal(r.e.res, 'steps'); assert.ok(r.e.sameText);
  assert.deepEqual(errs, []); await ctx.close();
});

// Exercise the opening screen, so a working direct Rapid URL cannot mask a missing key.
test('AUB opens Rapid from the first screen using the Aortic Dissection key', async () => {
  const { RAPID_APPROVALS } = await import('../docs/data/rapid/approvals.js');
  const aub = RAPID_APPROVALS.aub ? '#/tree/aub' : '?rapid-preview=1#/tree/aub';
  let reference;
  for (const route of ['#/tree/aortic-dissection', aub]) {
    const { ctx, page, errs } = await open(route, 375, 812);
    try {
      const key = page.locator('.rapid-key');
      await key.waitFor({ state: 'visible', timeout: 5000 });
      const { x, y, width, height } = await key.boundingBox();
      assert.ok(y >= 0 && y + height < 406, 'Rapid must be in the top half of the first screen');
      if (route === aub) {
        assert.deepEqual({ x, width, height }, reference);
        await key.tap();
        await page.locator('#rapid-title').waitFor({ timeout: 5000 });
        assert.match(await page.locator('#rapid-title').innerText(), /Abnormal Uterine Bleeding/i);
        assert.equal(await page.locator('[id^="rapid-tile-"]').count(), 7);
      } else {
        reference = { x, width, height };
      }
      assert.deepEqual(errs, []);
    } finally {
      await ctx.close();
    }
  }
});
