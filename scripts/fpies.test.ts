import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fpiesDoses, fpiesCriteria, roundDown, FPIES_DOSES_CALCULATOR as doses, FPIES_CRITERIA_CALCULATOR as criteria,
} from '../src/data/fpies-calculators.ts';
import { FPIES_NODES, FPIES_CRITICAL_ACTIONS, FPIES_CITATIONS } from '../src/data/trees/fpies.ts';

test('8 kg infant: 80 to 160 mL bolus, ondansetron 1.2 mg, methylprednisolone 8 mg', () => {
  const d = fpiesDoses(8);
  assert.equal(d.bolusLowMl, 80);
  assert.equal(d.bolusHighMl, 160);
  assert.equal(d.ondansetronMg, 1.2);
  assert.equal(d.ondansetronCapped, false);
  assert.equal(d.methylprednisoloneMg, 8);
  assert.match(doses.computeResult({ weight: 8 }).value, /80 to 160 mL · Ondansetron 1\.2 mg/);
});
test('ondansetron is held at 8 mg and methylprednisolone at 60 mg', () => {
  assert.equal(fpiesDoses(53).ondansetronMg, 7.9);
  assert.equal(fpiesDoses(54).ondansetronMg, 8);
  assert.equal(fpiesDoses(54).ondansetronCapped, true);
  assert.equal(fpiesDoses(70).ondansetronMg, 8);
  assert.equal(fpiesDoses(70).methylprednisoloneMg, 60);
  assert.match(doses.computeResult({ weight: 70 }).description, /held at the 8 mg maximum/);
});
test('doses round down and never exceed the per-kg amount', () => {
  assert.equal(roundDown(1.2000000000000002, 1), 1.2);
  assert.equal(fpiesDoses(7.3).ondansetronMg, 1); // 1.095
  assert.equal(fpiesDoses(7.35).bolusHighMl, 147);
  for (let w = 2.5; w <= 70; w += 0.1) {
    const d = fpiesDoses(w);
    assert.ok(d.ondansetronMg <= w * 0.15 + 1e-6 && d.ondansetronMg <= 8);
    assert.ok(d.bolusHighMl <= w * 20 + 1e-6);
  }
});
test('impossible weights print no doses', () => {
  for (const w of [-8, 0.5, 2.4, 71, 800, Number.NaN, Infinity]) assert.equal(fpiesDoses(w).valid, false, String(w));
  assert.equal(fpiesDoses(undefined).valid, false);
  assert.match(doses.computeResult({ weight: 0 }).value, /Enter a weight/);
  const out = doses.computeResult({ weight: 176 });
  assert.match(out.value, /Check the weight/);
  assert.doesNotMatch(out.description, /\d+ (mg|mL)\b/);
});
test('no ondansetron dose under 6 months or with long QT or heart disease', () => {
  for (const flags of [{ underSix: 1 }, { qt: 1 }]) {
    const out = doses.computeResult({ weight: 8, ...flags });
    assert.doesNotMatch(out.value, /Ondansetron/);
    assert.doesNotMatch(out.description, /1\.2 mg/);
    assert.match(out.description, /160 mL/);
  }
});
test('criteria need the required feature and three others, and never name a diagnosis', () => {
  const caseValues = { major: 1, sameFood: 1, lethargy: 1, pallor: 1, edVisit: 1, ivFluid: 1 };
  assert.deepEqual(fpiesCriteria(caseValues), { major: true, minor: 5, met: true });
  assert.equal(fpiesCriteria({ major: 1, lethargy: 1, pallor: 1 }).met, false);
  assert.equal(fpiesCriteria({ lethargy: 1, pallor: 1, edVisit: 1, ivFluid: 1 }).met, false);
  for (const v of [caseValues, {}, { major: 1 }]) {
    const out = criteria.computeResult(v);
    assert.doesNotMatch(`${out.label} ${out.description}`, /diagnosis of FPIES|this is FPIES|confirms FPIES/i);
  }
  assert.match(criteria.computeResult(caseValues).description, /does not exclude sepsis/);
});

const byId = new Map(FPIES_NODES.map((n) => [n.id, n]));
test('first screen offers bilious, sepsis, anaphylaxis, sick and well paths', () => {
  const next = byId.get('fpies-start').options.map((o) => o.next);
  assert.deepEqual(next, ['fpies-bilious', 'fpies-sepsis', 'fpies-anaphylaxis', 'fpies-severe', 'fpies-well', 'fpies-chronic']);
  assert.equal(byId.get('fpies-severe').next, 'fpies-sepsis-check');
});
test('every link between screens resolves and every screen is reachable', () => {
  const seen = new Set();
  const walk = (id) => {
    if (seen.has(id)) return;
    const n = byId.get(id);
    assert.ok(n, `missing screen ${id}`);
    seen.add(id);
    for (const o of n.options ?? []) walk(o.next);
    if (n.next) walk(n.next);
  };
  walk('fpies-start');
  assert.equal(seen.size, FPIES_NODES.length);
  assert.ok(FPIES_NODES.length >= 10 && FPIES_NODES.length <= 14);
  for (const a of FPIES_CRITICAL_ACTIONS) assert.ok(byId.has(a.nodeId));
  const nums = new Set(FPIES_CITATIONS.map((c) => c.num));
  for (const n of FPIES_NODES) for (const c of n.citation ?? []) assert.ok(nums.has(c), `${n.id} [${c}]`);
});

// The general per-kg key applies no maximum (10.5 mg of ondansetron at 70 kg), so capped drugs are never written as "mg/kg".
test('no capped drug dose is written so that it becomes an uncapped per-kg key', () => {
  assert.doesNotMatch(JSON.stringify(FPIES_NODES), /\d ?mg\/kg/);
  assert.doesNotMatch(doses.computeResult({ weight: 70 }).description, /\d ?mg\/kg/);
});
