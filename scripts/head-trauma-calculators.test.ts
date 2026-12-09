import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateNewOrleans as noc, NEW_ORLEANS_CALCULATOR as nocCalc,
  computeGcs, gcsBand, GCS_CALCULATOR as gcsCalc,
} from '../src/data/head-trauma-calculators.ts';

test('New Orleans: no finding gives no CT by the rule', () => {
  assert.equal(noc({}).verdict, 'noFinding');
});
test('New Orleans: each of the seven findings alone triggers CT', () => {
  for (const k of ['headache', 'vomiting', 'age', 'intox', 'memory', 'trauma', 'seizure'] as const) {
    const r = noc({ [k]: true });
    assert.equal(r.verdict, 'ct', k);
    assert.equal(r.present.length, 1, k);
  }
});
test('New Orleans: several findings are all listed', () => {
  assert.equal(noc({ headache: true, intox: true, age: true }).present.length, 3);
});
test('New Orleans: outside the population the rule does not apply, even with no findings', () => {
  assert.equal(noc({ outsidePopulation: true }).verdict, 'notApplicable');
  assert.equal(noc({ outsidePopulation: true, headache: true }).verdict, 'notApplicable');
});
test('New Orleans UI: toggles map to the right verdicts and colours', () => {
  const ct = nocCalc.computeResult({ vomiting: 1 });
  assert.equal(ct.value, 'CT indicated');
  assert.equal(ct.colorVar, '--color-danger');
  const none = nocCalc.computeResult({});
  assert.equal(none.colorVar, '--color-success');
  assert.match(none.description, /does not replace judgment/);
  assert.match(none.description, /Anticoagulated/);
  assert.equal(nocCalc.computeResult({ outsidePopulation: 1 }).value, 'Rule does not apply');
});
test('New Orleans: definition has seven finding toggles plus the population toggle, no links', () => {
  assert.equal(nocCalc.fields.length, 8);
  assert.doesNotMatch(nocCalc.description, /\]\(#/);
  assert.doesNotMatch(nocCalc.thresholdNote, /\]\(#/);
  assert.doesNotMatch(nocCalc.thresholdNote, /\*\*/);
});

test('GCS: band edges 15/13 mild, 12/9 moderate, 8/3 severe', () => {
  assert.equal(gcsBand(15), 'mild');
  assert.equal(gcsBand(13), 'mild');
  assert.equal(gcsBand(12), 'moderate');
  assert.equal(gcsBand(9), 'moderate');
  assert.equal(gcsBand(8), 'severe');
  assert.equal(gcsBand(3), 'severe');
});
test('GCS: totals are E plus V plus M', () => {
  assert.equal(computeGcs({ eye: 4, verbal: 5, motor: 6 }).total, 15);
  assert.equal(computeGcs({ eye: 1, verbal: 1, motor: 1 }).total, 3);
  const r = computeGcs({ eye: 2, verbal: 3, motor: 4 });
  assert.equal(r.total, 9);
  assert.equal(r.band, 'moderate');
  assert.equal(r.text, 'E2 V3 M4');
});
test('GCS: a missing component gives no score', () => {
  assert.equal(computeGcs({}).status, 'incomplete');
  assert.equal(computeGcs({ eye: 4, verbal: 5 }).status, 'incomplete');
  assert.equal(computeGcs({ eye: 0, verbal: 5, motor: 6 }).status, 'incomplete');
  assert.equal(computeGcs({ eye: 5, verbal: 5, motor: 6 }).status, 'incomplete');
});
test('GCS: untestable verbal gives no total and no band', () => {
  const r = computeGcs({ eye: 2, verbal: 6, motor: 5 });
  assert.equal(r.status, 'verbalUntestable');
  assert.equal(r.total, null);
  assert.equal(r.band, null);
  assert.equal(r.text, 'E2 VT M5');
});
test('GCS UI: severe, mild and incomplete outputs', () => {
  const sev = gcsCalc.computeResult({ eye: 1, verbal: 2, motor: 3 });
  assert.equal(sev.value, '6');
  assert.equal(sev.colorVar, '--color-danger');
  assert.match(sev.description, /herniation signs/);
  const mild = gcsCalc.computeResult({ eye: 4, verbal: 5, motor: 6 });
  assert.equal(mild.colorVar, '--color-success');
  assert.equal(gcsCalc.computeResult({ eye: 4, verbal: 0, motor: 6 }).value, 'Select E, V and M');
  assert.equal(gcsCalc.computeResult({ eye: 3, verbal: 6, motor: 5 }).value, 'E3 VT M5');
});
test('GCS: selects start on "Not selected" and the definition has no links', () => {
  for (const f of gcsCalc.fields) assert.equal(f.selectOptions[0].points, 0);
  assert.doesNotMatch(gcsCalc.description, /\]\(#/);
  assert.doesNotMatch(gcsCalc.thresholdNote, /\]\(#/);
});
