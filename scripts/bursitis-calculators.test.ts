import { test } from 'node:test';
import assert from 'node:assert/strict';
import { interpretBursalFluid as read, BURSAL_FLUID_CALCULATOR as calc } from '../src/data/bursitis-calculators.ts';

test('empty form gives no verdict', () => {
  assert.equal(read({}).verdict, 'none');
  assert.match(calc.computeResult({}).value, /Enter fluid findings/);
});
test('purulent aspirate is direct evidence', () => {
  const r = read({ appearance: 'purulent' });
  assert.equal(r.verdict, 'direct');
  assert.deepEqual(r.septic, ['Purulent aspirate']);
});
test('positive Gram stain is direct evidence', () => {
  assert.equal(read({ gram: 'positive' }).verdict, 'direct');
});
test('WBC 3000 is not above the threshold, 3001 is', () => {
  assert.equal(read({ wbc: 3000 }).septic.length, 0);
  assert.equal(read({ wbc: 3001 }).septic.length, 1);
});
test('PMN 50 is not above the threshold, 51 is', () => {
  assert.equal(read({ pmnPct: 50 }).septic.length, 0);
  assert.equal(read({ pmnPct: 51 }).septic.length, 1);
});
test('glucose ratio is fluid over serum and flags below 0.5 only', () => {
  const low = read({ fluidGlucose: 40, serumGlucose: 100 });
  assert.equal(low.glucoseRatio, 0.4);
  assert.equal(low.septic.length, 1);
  assert.equal(read({ fluidGlucose: 50, serumGlucose: 100 }).septic.length, 0);
  assert.equal(read({ fluidGlucose: 50 }).glucoseRatio, null);
});
test('WBC under 500 is labelled noninflammatory, not septic', () => {
  const r = read({ wbc: 300 });
  assert.equal(r.verdict, 'noSeptic');
  assert.match(r.other[0], /under 500/);
});
test('negative Gram stain carries the 37% caveat', () => {
  assert.match(read({ gram: 'negative' }).notes.join(' '), /37%/);
});
test('crystals do not clear infection', () => {
  assert.match(read({ crystals: 'seen' }).notes.join(' '), /infection can coexist/);
});
test('UI: option points map to the right enums and the footer never claims a diagnosis', () => {
  const out = calc.computeResult({ appearance: 4, wbc: 5000, gram: 2 });
  assert.match(out.description, /Purulent aspirate/);
  assert.match(out.description, /DOES NOT MAKE ONE/);
  assert.equal(out.colorVar, '--color-danger');
});
test('UI: nothing septic gives success colour but keeps the caveat', () => {
  const out = calc.computeResult({ appearance: 1, wbc: 200 });
  assert.equal(out.colorVar, '--color-success');
  assert.match(out.description, /does not close the question/);
});
test('calculator definition has no links in description or thresholdNote', () => {
  assert.doesNotMatch(calc.description, /\]\(#/);
  assert.doesNotMatch(calc.thresholdNote, /\]\(#/);
});
