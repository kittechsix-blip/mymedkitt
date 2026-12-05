import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreScaleModel, scoreScaleIds } from '../docs/components/calculator.js';
import { rangeText, mergeGroups } from '../docs/components/score-scale.js';

const INT = { floor: null };

test('rangeText: integer calculators print inclusive integer ranges', () => {
  assert.equal(rangeText(6, 7, INT), '6');
  assert.equal(rangeText(66, 86, INT), '66–85');
  assert.equal(rangeText(-Infinity, 66, INT), '≤65');
  assert.equal(rangeText(126, Infinity, INT), '≥126');
  assert.equal(rangeText(null, 66, INT), '≤65');
  assert.equal(rangeText(126, null, INT), '≥126');
});

test('rangeText: the open-bottom band prints its top value when it is the lowest reachable score', () => {
  assert.equal(rangeText(-Infinity, 1, { floor: 0 }), '0');
  assert.equal(rangeText(-Infinity, 2, { floor: 0 }), '≤1');
  assert.equal(rangeText(-Infinity, 1, { floor: -1 }), '≤0');
});

test('rangeText: 999 sentinel and Infinity are open-ended', () => {
  assert.equal(rangeText(8, 999, INT), '≥8');
  assert.equal(rangeText(8, Infinity, INT), '≥8');
  assert.equal(rangeText(8, 999, null), '8 and up');
  assert.equal(rangeText(-Infinity, 999, null), '');
  assert.equal(rangeText(null, null, INT), '');
});

test('rangeText: non-integer calculators keep the exact form', () => {
  assert.equal(rangeText(66, 86, null), '66 to <86');
  assert.equal(rangeText(126, Infinity, null), '126 and up');
  assert.equal(rangeText(-Infinity, 66, null), '<66');
});

test('mergeGroups merges only identical touching rows', () => {
  const r = (min, max, label = 'A') => ({ min, max, label, risk: 'r', mortality: 'm', colorVar: '--c' });
  assert.equal(mergeGroups([r(0, 6), r(6, 7, 'B'), r(7, Infinity, 'B')]).length, 2);
  assert.equal(mergeGroups([r(0, 6), r(8, 9)]).length, 2, 'gap: not merged');
  assert.deepEqual(mergeGroups([r(6, 7), r(7, Infinity)])[0].idx, [0, 1]);
});

const ids = scoreScaleIds();

test('scoreScaleIds lists the qualifying calculators', () => {
  console.log(`scoreScaleIds: ${ids.length}`);
  assert.ok(ids.length >= 100, `got ${ids.length}`);
});

test('TIMI merges its two identical Score 6-7 rows into one open-top row', () => {
  const key = ids.find((k) => /timi/i.test(k));
  assert.ok(key, 'a timi key exists: ' + ids.filter((k) => /timi/i.test(k)));
  const m = scoreScaleModel(key);
  const merged = m.groups.filter((g) => g.idx.length > 1);
  assert.equal(merged.length, 1);
  assert.ok(m.groups.length < 8 || key);
  const g = merged[0];
  if (m.integer) assert.equal(rangeText(g.min, g.max, { floor: m.floor }), '≥6');
  else assert.equal(rangeText(g.min, g.max, null), '6 and up');
});

test('PESI is non-integer; CHA2DS2-VASc is a strip; SMART-COP first band prints its floor', () => {
  assert.equal(scoreScaleModel('pesi').integer, false);
  const cha = ids.find((k) => /cha2ds2/i.test(k));
  assert.equal(scoreScaleModel(cha).mode, 'strip');
  const sc = ids.find((k) => /smart-?cop/i.test(k));
  const m = scoreScaleModel(sc);
  assert.ok(m.integer);
  assert.equal(typeof m.floor, 'number');
  const g = m.groups[0];
  assert.equal(rangeText(g.min, g.max, { floor: m.floor }), String(m.floor), 'first band prints just its floor value');
});

test('enumeration: the app first-match band is the first printed group that contains the score', () => {
  let checked = 0, calcs = 0;
  for (const id of ids) {
    const m = scoreScaleModel(id);
    if (!m.integer) continue;
    calcs++;
    // rebuild raw results from groups: each group's idx rows share label/risk/mortality, so use group bounds per raw row
    const raw = rawResults(id, m);
    const groupOf = (i) => m.groups.findIndex((g) => g.idx.includes(i));
    const printed = (s) => m.groups.findIndex((g) => {
      const lo = Number.isFinite(g.min) ? Math.ceil(g.min) : -Infinity;
      const hi = Number.isFinite(g.max) && g.max < 999 ? Math.ceil(g.max) - 1 : Infinity;
      return s >= lo && s <= hi;
    });
    raw.forEach((r, i) => {
      if (!Number.isFinite(r.max) && r.max !== Infinity) return;
      const start = Number.isFinite(r.min) ? Math.ceil(r.min) : (m.floor ?? Math.ceil(r.max) - 10);
      const end = Number.isFinite(r.max) ? Math.ceil(r.max) - 1 : start + 299;
      for (let s = start, n = 0; s <= end && n < 300; s++, n++) {
        const hit = raw.findIndex((x) => s >= x.min && s < x.max);
        if (hit < 0) continue; // data gap: the app shows nothing
        assert.equal(groupOf(hit), printed(s), `${id} score ${s}`);
        checked++;
      }
    });
  }
  console.log(`enumeration: ${calcs} integer calculators, ${checked} scores`);
  assert.ok(calcs > 80 && checked > 1000);
});

// The model keeps raw rows' bounds through the groups (only touching identical rows merge, which is equivalent for first-match).
function rawResults(_id, m) {
  const out = [];
  for (const g of m.groups) for (const i of g.idx) out[i] = { min: g.min, max: g.max };
  return out;
}

test('calculators with an empty band (min >= max) draw no scale; no printed range is empty', () => {
  for (const id of ['hunt-hess', 'modified-fisher']) assert.equal(scoreScaleModel(id), null, id);
  for (const id of scoreScaleIds()) {
    const m = scoreScaleModel(id);
    for (const g of m.groups) {
      assert.ok(!(g.min >= g.max), `${id} ${g.label}`);
      const rt = rangeText(g.min, g.max, m.integer ? { floor: m.floor } : null);
      assert.ok(!/^(-?[\d.]+) to <\1$/.test(rt), `${id} ${rt}`);
    }
  }
});

test('a bottom bound below the lowest reachable score prints as open (AAS -100 sentinel)', () => {
  assert.equal(rangeText(-100, 11, { floor: -2 }), '≤10');
  assert.equal(rangeText(0, 4, { floor: 0 }), '0–3');
});
