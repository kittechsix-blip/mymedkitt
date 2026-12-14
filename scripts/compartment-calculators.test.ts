import { test } from 'node:test';
import assert from 'node:assert/strict';
import { interpretDeltaP as read, deltaP, CS_DELTA_P_CALCULATOR as calc } from '../src/data/compartment-calculators.ts';

test('delta-P is diastolic minus compartment pressure', () => {
  assert.equal(deltaP(70, 40), 30);
  assert.equal(deltaP(80, 25), 55);
});
test('empty form gives no verdict', () => {
  assert.equal(read({}).verdict, 'none');
  assert.match(calc.computeResult({}).value, /Enter pressures/);
});
test('one pressure only is incomplete', () => {
  assert.equal(read({ dbp: 70 }).verdict, 'incomplete');
  assert.equal(read({ icp: 40 }).verdict, 'incomplete');
});
test('boundary: delta-P 30 meets the threshold, 31 does not', () => {
  assert.equal(read({ dbp: 70, icp: 40 }).meetsThreshold, true);
  assert.equal(read({ dbp: 70, icp: 39 }).meetsThreshold, false);
  assert.equal(read({ dbp: 70, icp: 40 }).deltaP, 30);
  assert.equal(read({ dbp: 70, icp: 39 }).deltaP, 31);
});
test('delta-P exactly 30 carries the BOAST wording note', () => {
  assert.match(read({ dbp: 70, icp: 40 }).notes.join(' '), /less than 30/);
});
test('consistent exam at or under 30 means act', () => {
  assert.equal(read({ dbp: 70, icp: 40, exam: 'consistent' }).verdict, 'act');
  assert.equal(read({ dbp: 70, icp: 39, exam: 'consistent' }).verdict, 'above');
});
test('equivocal or unexaminable at or under 30 goes to the senior surgeon', () => {
  assert.equal(read({ dbp: 70, icp: 45, exam: 'equivocal' }).verdict, 'senior');
  assert.equal(read({ dbp: 70, icp: 45, exam: 'cannot' }).verdict, 'senior');
  assert.equal(read({ dbp: 70, icp: 45 }).verdict, 'senior');
});
test('reassuring exam with low delta-P is a caution, not an order', () => {
  assert.equal(read({ dbp: 70, icp: 45, exam: 'reassuring' }).verdict, 'caution');
});
test('absolute pressure notes at 30, 31, 40 and 41', () => {
  assert.match(read({ dbp: 90, icp: 30 }).absoluteNotes[0], /not above 30/);
  assert.match(read({ dbp: 90, icp: 31 }).absoluteNotes[0], /older 30/);
  assert.match(read({ dbp: 90, icp: 40 }).absoluteNotes[0], /older 30/);
  assert.match(read({ dbp: 90, icp: 41 }).absoluteNotes[0], /BOAST/);
});
test('negative delta-P is flagged', () => {
  assert.match(read({ dbp: 60, icp: 70 }).notes.join(' '), /negative/);
});
test('child note appears', () => {
  assert.match(read({ dbp: 60, icp: 20, age: 'child' }).notes.join(' '), /Child/);
});
test('UI: option points map to the right enums and the footer never claims a diagnosis', () => {
  const out = calc.computeResult({ dbp: 70, icp: 40, exam: 1, age: 1 });
  assert.match(out.description, /DELTA-P = 70 - 40 = 30 mm Hg/);
  assert.match(out.description, /DOES NOT MAKE ONE/);
  assert.match(out.description, /Palpable pulses do not exclude/);
  assert.equal(out.colorVar, '--color-danger');
});
test('UI: delta-P above 30 gives success colour but says one reading does not clear the limb', () => {
  const out = calc.computeResult({ dbp: 80, icp: 20, exam: 4 });
  assert.equal(out.colorVar, '--color-success');
  assert.match(out.description, /One reading does not clear the limb/);
});
test('calculator definition is plain text: no links or bold markers in description or thresholdNote', () => {
  assert.doesNotMatch(calc.description, /\]\(#|\*\*/);
  assert.doesNotMatch(calc.thresholdNote, /\]\(#|\*\*/);
});
