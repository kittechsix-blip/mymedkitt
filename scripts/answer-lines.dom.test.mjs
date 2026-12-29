// Card main point set one action per line + weight doses as calculator plates (src/components/answer-lines.ts). Real Chromium against docs/.
// Run: node --test scripts/answer-lines.dom.test.mjs
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile, readdir } from 'node:fs/promises';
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

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
let server, base, browser, page;
before(async () => {
  server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url, 'http://x').pathname);
    if (p === '/blank.html') { rs.writeHead(200, { 'content-type': 'text/html' }); return rs.end('<!doctype html><body></body>'); }
    const f = normalize(join(DOCS, p));
    if (!f.startsWith(DOCS)) { rs.writeHead(403); return rs.end(); }
    try { const b = await readFile(f); rs.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream' }); rs.end(b); }
    catch { rs.writeHead(404); rs.end(); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ headless: true });
  page = await browser.newPage();
  await noLiveDb(page);
  await page.goto(base + 'blank.html');
  await page.evaluate(async (b) => { window.__al = await import(b + 'components/answer-lines.js'); }, base);
});
after(async () => { await browser?.close(); server?.close(); });

/** Build a summary <p> (as decision-card does), run setAnswerLines, report what it did. */
const run = (summary, noDoseCalc = false) => page.evaluate(({ summary, noDoseCalc }) => {
  const p = document.createElement('p'); p.className = 'card-summary card-answer'; p.textContent = summary;
  document.body.append(p);
  window.__al.setAnswerLines(p, { noDoseCalc });
  const out = {
    same: p.textContent === summary,
    lines: [...p.querySelectorAll(':scope > .answer-line')].map((l) => l.textContent),
    cls: p.classList.contains('card-answer--lines'),
    plates: [...p.querySelectorAll('.answer-plate')].map((e) => ({ t: e.textContent, tag: e.tagName, calc: e.classList.contains('answer-plate--calc'), aria: e.getAttribute('aria-label') })),
    buttons: p.querySelectorAll('button').length,
  };
  p.remove();
  return out;
}, { summary, noDoseCalc });

/** summary text of a node id, from the compiled trees */
const nodeSummary = (id) => page.evaluate(async ({ base, id }) => {
  const m = await import(base + 'data/trees/dka.js');
  for (const v of Object.values(m)) if (Array.isArray(v)) { const hit = v.find((x) => x && x.id === id); if (hit) return hit.summary; }
  return null;
}, { base, id });

test('DKA insulin start: 3 lines, calc button + plain plate, text identical', async () => {
  const s = await nodeSummary('dka-insulin-start');
  assert.ok(s, 'node found');
  const r = await run(s);
  assert.equal(r.same, true);
  assert.equal(r.lines.length, 3);
  assert.equal(r.lines.join(''), s);
  assert.deepEqual(r.plates.map((p) => p.t), ['0.1 U/kg/hr', '50-70/hr']);
  assert.equal(r.plates[0].tag, 'BUTTON');
  assert.equal(r.plates[0].aria, 'Calculate 0.1 U/kg/hr dose');
  assert.equal(r.plates[1].tag, 'SPAN');
});

test('dose-calc plate click opens the calculator with the dose', async () => {
  const s = await nodeSummary('dka-insulin-start');
  await page.evaluate((s) => {
    const p = document.createElement('p'); p.id = 'clk'; p.className = 'card-summary card-answer'; p.textContent = s; document.body.append(p);
    window.__al.setAnswerLines(p, { noDoseCalc: false });
  }, s);
  await page.locator('#clk button.answer-plate--calc').click();
  await page.waitForSelector('.dose-popup-panel');
  assert.match(await page.locator('.dose-popup-title').innerText(), /0\.1 units\/kg\/hr/);
  await page.evaluate(() => { document.querySelector('.dose-popup-close')?.click(); document.getElementById('clk')?.remove(); });
});

test('SC insulin + basal summaries: every weight dose is a calc button', async () => {
  for (const [id, expect] of [['dka-sc-insulin-protocol', null], ['dka-basal-insulin', ['0.25 U/kg']]]) {
    const s = await nodeSummary(id);
    assert.ok(s, id);
    const r = await run(s);
    assert.equal(r.same, true);
    const w = r.plates.filter((p) => /\/kg/.test(p.t));
    assert.ok(w.length >= 1, id + ' has a weight dose');
    assert.ok(w.every((p) => p.tag === 'BUTTON' && p.calc), id + ' weight plates are buttons');
    if (expect) assert.deepEqual(w.map((p) => p.t), expect);
  }
  // the SC protocol sentence has three weight doses
  const r = await run('Lispro/aspart: 0.3 U/kg initial → 0.2 U/kg q2h (or 0.1 U/kg q1h). Same K+ rules as IV.');
  assert.deepEqual(r.plates.filter((p) => p.calc).map((p) => p.t), ['0.3 U/kg', '0.2 U/kg', '0.1 U/kg']);
  const r2 = await run('Give 1-2 mg/kg IV over 30 min. Repeat if needed.', false);
  assert.deepEqual(r2.plates.map((p) => p.t), ['1-2 mg/kg']);
  assert.equal(r2.plates[0].tag, 'BUTTON');
});

test('opted-out node: weight dose is a plain plate, no buttons', async () => {
  const s = await nodeSummary('dka-insulin-start');
  const r = await run(s, true);
  assert.equal(r.buttons, 0);
  assert.equal(r.same, true);
  assert.deepEqual(r.plates.map((p) => p.t), ['0.1 U/kg/hr', '50-70/hr']);
  assert.ok(r.plates.every((p) => p.tag === 'SPAN'));
});

test('weight doses are never crowd-capped; non-weight plates are (4+ -> none)', async () => {
  const r = await run('Give 5 mg/kg now, 1 mg/kg later, 2 mg/kg then, 3 mg/kg last, 4 mg/kg more. Done today ok.');
  assert.equal(r.plates.filter((p) => p.calc).length, 5);
  const r2 = await run('Give 5 mg then 10 mg then 20 mg then 40 mg to the patient.');
  assert.equal(r2.plates.length, 0);
  assert.equal(r2.same, true);
  const r3 = await run('Give 5 mg then 10 mg then 20 mg to the patient.');
  assert.equal(r3.plates.length, 3);
});

test('one sentence: no lines', async () => {
  const r = await run('Confirm triad: hyperglycemia plus ketonemia and acidosis.');
  assert.equal(r.lines.length, 0);
  assert.equal(r.cls, false);
});

test('abbreviation and number rules', async () => {
  assert.equal((await run('Give over 30 min. Repeat the dose if needed again.')).lines.length, 0);
  assert.equal((await run('Check the level, i.e. Give the antidote early if low.')).lines.length, 0);
  assert.equal((await run('Follow these steps: 1. Give the antidote early today.')).lines.length, 0);
  // IV/SC/PO end sentences, slash-rate ends sentences
  assert.equal((await run('Start insulin drip IV. Then watch glucose closely hourly.')).lines.length, 2);
  assert.equal((await run('Titrate to 50-70/hr. Watch the glucose closely now.')).lines.length, 2);
});

test('a piece under 3 words merges into its neighbour', async () => {
  const r = await run('Give the antidote now. Wait. Then recheck the level in an hour.');
  assert.equal(r.same, true);
  assert.ok(r.lines.every((l) => l.trim().split(/\s+/).length >= 3));
});

test('lists, tables, inputs and several paragraphs are left untouched', async () => {
  const kinds = await page.evaluate(() => {
    const out = {};
    const mk = (name, html) => {
      const d = document.createElement('div'); d.className = 'decision-card__body card-answer'; d.innerHTML = html; document.body.append(d);
      const before = d.innerHTML; window.__al.setAnswerLines(d, { noDoseCalc: false });
      out[name] = d.innerHTML === before; d.remove();
    };
    mk('list', '<p>Give this first. Then give that second one.</p><ul><li>one</li></ul>');
    mk('table', '<p>Give this first. Then give that second one.</p><table><tr><td>x</td></tr></table>');
    mk('input', '<p>Give this first. Then give that second one.</p><input>');
    mk('two-p', '<p>Give this first. Then give that.</p><p>Second paragraph here now.</p>');
    mk('step', '<p data-step>Give this first. Then give that second one.</p>');
    mk('button', '<p>Give this first. Then <button>give</button> that second one.</p>');
    return out;
  });
  for (const [k, v] of Object.entries(kinds)) assert.equal(v, true, k + ' untouched');
});

test('single-paragraph body (no-summary branch) keeps the paragraph and gets lines', async () => {
  const r = await page.evaluate(() => {
    const d = document.createElement('div'); d.className = 'decision-card__body card-answer';
    d.innerHTML = '<p>Start insulin drip IV. Then watch glucose closely hourly.</p>'; document.body.append(d);
    const t = d.textContent; window.__al.setAnswerLines(d, { noDoseCalc: false });
    const o = { p: d.querySelectorAll(':scope > p').length, lines: d.querySelectorAll('p > .answer-line').length, same: d.textContent === t };
    d.remove(); return o;
  });
  assert.deepEqual(r, { p: 1, lines: 2, same: true });
});

test('sweep: every tree node summary keeps textContent byte-identical', async () => {
  const files = (await readdir(join(DOCS, 'data/trees'))).filter((f) => f.endsWith('.js'));
  const res = await page.evaluate(async ({ base, files }) => {
    let n = 0, lined = 0, calc = 0; const bad = [];
    for (const f of files) {
      let m; try { m = await import(base + 'data/trees/' + f); } catch { continue; }
      for (const v of Object.values(m)) {
        if (!Array.isArray(v)) continue;
        for (const node of v) {
          if (!node || typeof node.summary !== 'string' || !node.summary) continue;
          const p = document.createElement('p'); p.className = 'card-summary card-answer'; p.textContent = node.summary;
          window.__al.setAnswerLines(p, { noDoseCalc: false });
          n++;
          if (p.textContent !== node.summary) bad.push(f + ':' + node.id);
          if (p.classList.contains('card-answer--lines')) lined++;
          calc += p.querySelectorAll('button.answer-plate--calc').length;
        }
      }
    }
    return { n, lined, calc, bad };
  }, { base, files });
  assert.ok(res.n > 500, 'swept ' + res.n);
  assert.deepEqual(res.bad, []);
  assert.ok(res.lined > 0 && res.calc > 0);
  console.log(`swept ${res.n} summaries, ${res.lined} set in lines, ${res.calc} calc plates`);
});

test('thresholds after a comparator are plain plates that include the comparator', async () => {
  for (const [s, plate] of [
    ['Intubate if FVC <20 mL/kg or falling fast.', '<20 mL/kg'],
    ['Goal UOP >=0.5mL/kg/hr for the next day.', '>=0.5mL/kg/hr'],
    ['Bolus if the deficit is >15 mL/kg at all.', '>15 mL/kg'],
    ['Titrate only while dose is >2 mcg/kg/min now.', '>2 mcg/kg/min'],
  ]) {
    const r = await run(s);
    assert.equal(r.same, true, s);
    assert.deepEqual(r.plates.map((p) => p.t), [plate], s);
    assert.equal(r.plates[0].tag, 'SPAN', s);
    assert.equal(r.buttons, 0, s);
  }
  // a dose with no comparator next to it stays a button
  const r = await run('Give 15 mL/kg now, then reassess in an hour.');
  assert.equal(r.plates[0].tag, 'BUTTON');
});

test('a plate covers the whole unit, calculator keeps the parsed dose', async () => {
  const r = await run('Give IVIG 0.4g/kg/d for 5 days. Then recheck the child.');
  assert.equal(r.same, true);
  assert.deepEqual(r.plates.map((p) => p.t), ['0.4g/kg/d']);
  assert.equal(r.plates[0].tag, 'BUTTON');
  assert.equal(r.plates[0].aria, 'Calculate 0.4g/kg/d dose');
  const r2 = await run('Give 40 mL/kg/24h as fluids. Then recheck the child.');
  assert.equal(r2.same, true);
  assert.deepEqual(r2.plates.map((p) => p.t), ['40 mL/kg/24h']);
  await page.evaluate(() => {
    const p = document.createElement('p'); p.id = 'full'; p.className = 'card-summary card-answer'; p.textContent = 'Give IVIG 0.4g/kg/d for 5 days. Then recheck.'; document.body.append(p);
    window.__al.setAnswerLines(p, { noDoseCalc: false });
  });
  await page.locator('#full button.answer-plate--calc').click();
  await page.waitForSelector('.dose-popup-panel');
  assert.match(await page.locator('.dose-popup-title').innerText(), /0\.4 g\/kg/);
  await page.evaluate(() => { document.querySelector('.dose-popup-close')?.click(); document.getElementById('full')?.remove(); });
});

test('with the real stylesheet: 44px hit area, cream plate with dark ink on the slab (summary and body branches)', async () => {
  await page.evaluate(async (b) => {
    window.__tr = await import(b + 'components/text-renderer.js');
    if (!document.getElementById('realcss')) {
      const l = document.createElement('link'); l.id = 'realcss'; l.rel = 'stylesheet'; l.href = b + 'style.css'; document.head.append(l);
      await new Promise((r) => { l.onload = r; l.onerror = r; });
    }
  }, base);
  const res = await page.evaluate(() => {
    const out = {};
    for (const branch of ['summary', 'body']) {
      const card = document.createElement('div'); card.className = 'decision-card decision-card--answer-first';
      card.style.cssText = 'position:relative;width:360px;margin:60px 20px';
      let ans;
      if (branch === 'summary') {
        ans = document.createElement('p'); ans.className = 'card-summary card-answer';
        ans.textContent = 'Start insulin 0.1 U/kg/hr IV now. Then watch glucose closely hourly.';
      } else {
        ans = document.createElement('div'); ans.className = 'decision-card__body card-answer';
        window.__tr.renderBodyText(ans, 'Start insulin 0.1 U/kg/hr IV now. Then watch glucose closely hourly.');
      }
      card.append(ans); document.body.append(card);
      window.__al.setAnswerLines(ans, { noDoseCalc: false });
      const b = ans.querySelector('button.answer-plate--calc');
      const cs = getComputedStyle(b); const r = b.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      out[branch] = {
        color: cs.color, bg: cs.backgroundImage, txt: b.textContent,
        up: document.elementFromPoint(cx, cy - 10) === b, down: document.elementFromPoint(cx, cy + 10) === b,
        far: document.elementFromPoint(cx, cy - 30) === b,
      };
      card.remove();
    }
    return out;
  });
  for (const k of ['summary', 'body']) {
    assert.equal(res[k].txt, '0.1 U/kg/hr', k);
    assert.equal(res[k].color, 'rgb(20, 20, 20)', k + ' dark ink');
    assert.match(res[k].bg, /gradient/, k + ' cream plate');
    assert.equal(res[k].up, true, k + ' hit 10px above');
    assert.equal(res[k].down, true, k + ' hit 10px below');
    assert.equal(res[k].far, false, k + ' 30px above is outside');
  }
});
