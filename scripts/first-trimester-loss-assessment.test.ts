import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  computeFirstTrimesterLossAssessment as calculate,
  FIRST_TRIMESTER_LOSS_ASSESSMENT_CALCULATOR as calculator,
  type FirstTrimesterLossAssessmentInput,
} from '../src/data/first-trimester-loss-assessment.ts';

const baseline = { stability: 0, infection: 0, location: 1, scan: 1, tissue: 0 };
const cases: { name: string; input: FirstTrimesterLossAssessmentInput; value: string; evidence: RegExp }[] = [
  { name: 'confirmed retained nonviable IUP is missed loss', input: baseline, value: 'Missed loss', evidence: /expectant, medication and suction-aspiration/ },
  { name: 'partial passage with retained tissue is incomplete loss', input: { ...baseline, tissue: 1 }, value: 'Incomplete loss', evidence: /patient preference/ },
  { name: 'confirmed completion after prior IUP does not require retained-sac loss criteria', input: { ...baseline, tissue: 2, scan: -1 }, value: 'Complete loss reported', evidence: /generally unnecessary/ },
  { name: 'reported viable IUP overrides conflicting completion', input: { ...baseline, tissue: 2, scan: 2 }, value: 'Viable IUP reported', evidence: /reconcile the conflicting/ },
  { name: 'uncertain viability blocks loss treatment', input: { ...baseline, scan: 0 }, value: 'Diagnosis not confirmed', evidence: /Do not initiate treatment/ },
  { name: 'unknown scan prevents inferred miscarriage', input: { ...baseline, scan: -1 }, value: 'Diagnosis not confirmed', evidence: /hCG trends alone/ },
  { name: 'unknown tissue status prevents classification', input: { ...baseline, tissue: -1 }, value: 'Classification incomplete', evidence: /passage\/completion is unknown/ },
  { name: 'PUL cannot be treated as complete miscarriage', input: { ...baseline, location: 0, tissue: 2 }, value: 'Location unresolved', evidence: /Do not select miscarriage treatment/ },
  { name: 'unknown location cannot be treated as miscarriage despite reported definitive loss', input: { ...baseline, location: -1 }, value: 'Location unresolved', evidence: /serial quantitative hCG/ },
  { name: 'unstable patient is an emergency despite unknown data', input: { stability: 1 }, value: 'Emergency', evidence: /uterine evacuation is not its treatment/ },
  { name: 'infection concern triggers urgent assessment even with missing data', input: { infection: 1 }, value: 'Urgent infection assessment', evidence: /antibiotics and prompt evacuation\/source control/ },
  { name: 'identified ectopic overrides loss labels', input: { ...baseline, location: 2 }, value: 'Ectopic pathway', evidence: /does not treat ectopic/ },
  { name: 'unassessed stability cannot support options', input: { ...baseline, stability: -1 }, value: 'Incomplete', evidence: /Missing findings are not reassuring/ },
  { name: 'unassessed infection cannot support options', input: { ...baseline, infection: -1 }, value: 'Incomplete', evidence: /Missing findings are not reassuring/ },
];
for (const scenario of cases) test(scenario.name, () => {
  const result = calculate(scenario.input);
  assert.equal(result.value, scenario.value);
  assert.match(result.description, scenario.evidence);
});

test('invalid inputs cannot produce a missed-loss treatment classification', () => {
  assert.equal(calculator.computeResult!({}).value, 'Location unresolved');
  for (const key of Object.keys(baseline) as (keyof typeof baseline)[]) {
    for (const invalid of [-1, undefined, NaN, Infinity, 99, 0.5]) {
      const result = calculate({ ...baseline, [key]: invalid });
      assert.notEqual(result.value, 'Missed loss', `${key}=${invalid}`);
      assert.notEqual(result.value, 'Incomplete loss', `${key}=${invalid}`);
    }
  }
});

test('all selectable combinations preserve emergency and diagnostic priority', () => {
  let combinations = 0;
  for (const stability of [-1, 0, 1])
  for (const infection of [-1, 0, 1])
  for (const location of [-1, 0, 1, 2])
  for (const scan of [-1, 0, 1, 2])
  for (const tissue of [-1, 0, 1, 2]) {
    combinations++;
    const result = calculate({ stability, infection, location, scan, tissue });
    assert.ok(result.value && result.label && result.description);
    if (stability === 1) assert.equal(result.value, 'Emergency');
    else if (infection === 1) assert.equal(result.value, 'Urgent infection assessment');
    else if (location === 2) assert.equal(result.value, 'Ectopic pathway');
    else if (location < 1) assert.equal(result.value, 'Location unresolved');
    else if (stability === -1 || infection === -1) assert.equal(result.value, 'Incomplete');
    else if (scan === 2) assert.equal(result.value, 'Viable IUP reported');
    if (['Missed loss', 'Incomplete loss'].includes(result.value)) {
      assert.equal(stability, 0);
      assert.equal(infection, 0);
      assert.equal(location, 1);
      assert.equal(scan, 1);
      assert.ok(tissue === 0 || tissue === 1);
    }
    if (result.value === 'Complete loss reported') {
      assert.equal(stability, 0);
      assert.equal(infection, 0);
      assert.equal(location, 1);
      assert.equal(tissue, 2);
      assert.notEqual(scan, 2);
    }
  }
  assert.equal(combinations, 576);
});

test('UI has no default reassurance or numeric diagnostic thresholds', () => {
  assert.equal(calculator.id, 'ft-loss-assessment');
  assert.equal(calculator.fields.length, 5);
  for (const field of calculator.fields) {
    assert.equal(field.type, 'select');
    assert.equal(field.selectOptions![0].points, -1);
    assert.equal(field.hideOptionPoints, true);
  }
  assert.match(calculator.description!, /not a validated diagnostic tool/);
  assert.match(calculator.thresholdNote!, /independently verified/);
  assert.match(calculator.fields.find(f => f.name === 'tissue')!.selectOptions![3].label, /previously documented IUP/);
});
