import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pitApoplexyCheck, PIT_APOPLEXY_CHECK_CALCULATOR as calc } from '../src/data/pituitary-calculators.ts';

test('no input: nothing indicated, nothing entered', () => {
  const r = pitApoplexyCheck({});
  assert.equal(r.steroidIndicated, false);
  assert.equal(r.surgeryIndicated, false);
  assert.equal(r.anyEntered, false);
});
test('each of the four steroid indications alone triggers steroid and not surgery', () => {
  for (const k of ['haemodynamicInstability', 'alteredConsciousness', 'reducedAcuity', 'severeFieldDefect'] as const) {
    const r = pitApoplexyCheck({ [k]: true });
    assert.equal(r.steroidIndicated, true, k);
    assert.equal(r.surgeryIndicated, false, k);
    assert.equal(r.steroidReasons.length, 1);
  }
});
test('each surgery indication triggers surgery and implies its steroid indication', () => {
  const implied: Record<string, string> = {
    severelyReducedAcuity: 'Reduced visual acuity',
    severePersistentFieldDefect: 'Severe visual field defects',
    deterioratingConsciousness: 'Altered consciousness level',
  };
  for (const k of ['severelyReducedAcuity', 'severePersistentFieldDefect', 'deterioratingConsciousness'] as const) {
    const r = pitApoplexyCheck({ [k]: true });
    assert.equal(r.surgeryIndicated, true, k);
    assert.equal(r.steroidIndicated, true, k);
    assert.deepEqual(r.steroidReasons, [implied[k]], k);
  }
});
test('ticking both a surgery box and its milder box lists the steroid reason once', () => {
  const r = pitApoplexyCheck({ severelyReducedAcuity: true, reducedAcuity: true });
  assert.deepEqual(r.steroidReasons, ['Reduced visual acuity']);
});
test('surgery-only tick in the calculator output also gives the hydrocortisone indication', () => {
  for (const k of ['sevAcuity', 'persField', 'deter']) {
    const out = calc.computeResult({ [k]: 1 });
    assert.match(out.description, /INDICATED BY THE GUIDANCE/, k);
    assert.doesNotMatch(out.description, /NO STEROID INDICATION TICKED/, k);
    assert.equal(out.label, 'Steroid indicated', k);
  }
});
test('output with nothing ticked asks for a bedside check and does not judge', () => {
  const out = calc.computeResult({});
  assert.equal(out.value, 'Nothing ticked');
  assert.match(out.description, /NO INDICATION TICKED/);
  assert.doesNotMatch(out.description, /100 mg/);
});
test('steroid output prints the verified apoplexy regimen and separates it from adrenal crisis', () => {
  const out = calc.computeResult({ hemo: 1 });
  assert.match(out.description, /100 mg IM bolus, then 50 to 100 mg six-hourly IM/);
  assert.match(out.description, /100 to 200 mg IV bolus, then 2 to 4 mg per hour/);
  assert.match(out.description, /not the adrenal crisis regimen/);
  assert.match(out.description, /NOT MET ON THESE INPUTS/);
});
test('surgery output prints the 8-day timing and medical stabilisation first', () => {
  const out = calc.computeResult({ deter: 1, consc: 1 });
  assert.match(out.description, /MET/);
  assert.match(out.description, /within 8 days/);
  assert.match(out.description, /stabilise medically/);
  assert.equal(out.value, 'Surgery indications met');
});
test('output restates the guidance, never scores, and does not print Pituitary Apoplexy Score points', () => {
  const out = calc.computeResult({ hemo: 1, sevAcuity: 1 });
  assert.match(out.description, /DOES NOT REPLACE NEUROSURGICAL JUDGMENT/);
  assert.match(out.description, /not the Pituitary Apoplexy Score/);
  assert.doesNotMatch(out.description, /score of|points?:\s*\d/i);
  assert.equal(calc.results.length, 0);
});
test('calculator definition has a citation, no links, and the seven toggles', () => {
  assert.equal(calc.fields.length, 7);
  assert.ok(calc.fields.every((f) => f.type === 'toggle'));
  assert.equal(calc.citations.length, 1);
  assert.doesNotMatch(calc.description, /\]\(#/);
});
