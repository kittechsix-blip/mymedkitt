import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  computeRenalColicDisposition as calculate,
  RENAL_COLIC_DISPOSITION_CALCULATOR as calculator,
  type RenalColicDispositionInput,
} from '../src/data/renal-colic-disposition.ts';

const baseline = { infection: 0, obstruction: 0, renal: 0, risk: 0, symptoms: 0, support: 0 };
const cases: { name: string; input: RenalColicDispositionInput; value: string; evidence: RegExp }[] = [
  { name: 'uncomplicated adult receives conditional outpatient guidance', input: baseline, value: 'Consider outpatient', evidence: /Only if.*clinician confirms/ },
  { name: 'infected obstruction requires drainage and antibiotics', input: { ...baseline, infection: 1 }, value: 'Emergency', evidence: /urgent drainage plus IV antibiotics/ },
  { name: 'infection with unknown obstruction is an emergency', input: { ...baseline, infection: 1, obstruction: -1 }, value: 'Emergency', evidence: /Establish obstruction urgently/ },
  { name: 'instability overrides excluded obstruction', input: { ...baseline, infection: 2, obstruction: 1 }, value: 'Emergency', evidence: /nonobstructing stone does not explain away instability/ },
  { name: 'AKI requires urgent assessment and NSAID caution', input: { ...baseline, renal: 1 }, value: 'Urgent', evidence: /Avoid routine NSAIDs/ },
  { name: 'anuria requires urgent assessment', input: { ...baseline, renal: 2 }, value: 'Urgent', evidence: /decompression/ },
  { name: 'bilateral obstruction requires urgent assessment', input: { ...baseline, risk: 2 }, value: 'Urgent', evidence: /bilateral obstruction/ },
  { name: 'infection despite excluded obstruction is not clearance', input: { ...baseline, infection: 1, obstruction: 1 }, value: 'Infection', evidence: /does not establish outpatient safety/ },
  { name: 'refractory symptoms require observation or admission', input: { ...baseline, symptoms: 1 }, value: 'Observe / admit', evidence: /Consult urology/ },
  { name: 'unworkable outpatient plan requires observation or admission', input: { ...baseline, support: 1 }, value: 'Observe / admit', evidence: /observation or admission/ },
  { name: 'solitary or transplant kidney requires specialist disposition', input: { ...baseline, risk: 1, obstruction: 1 }, value: 'Specialist', evidence: /not automatic admission/ },
  { name: 'pregnancy requires a separate pathway', input: { ...baseline, risk: 3 }, value: 'Specialist', evidence: /pregnancy or pediatric pathway/ },
  { name: 'children require a separate pathway', input: { ...baseline, risk: 4 }, value: 'Specialist', evidence: /Do not automatically apply the adult/ },
];
for (const scenario of cases) {
  test(scenario.name, () => {
    const result = calculate(scenario.input);
    assert.equal(result.value, scenario.value);
    assert.match(result.description, scenario.evidence);
  });
}

test('unknown defaults never imply discharge and known red flags override unknowns', () => {
  assert.equal(calculate({}).value, 'Incomplete');
  assert.equal(calculator.computeResult!({}).value, 'Incomplete');
  for (const key of Object.keys(baseline) as (keyof typeof baseline)[]) {
    for (const unknown of [-1, NaN, Infinity, 99, 0.5, undefined]) {
      assert.equal(calculate({ ...baseline, [key]: unknown }).value, 'Incomplete', `${key}=${unknown}`);
    }
  }
  for (const [input, expected] of [
    [{ infection: 2 }, 'Emergency'], [{ infection: 1 }, 'Emergency'],
    [{ renal: 1 }, 'Urgent'], [{ renal: 2 }, 'Urgent'], [{ risk: 2 }, 'Urgent'],
    [{ symptoms: 1 }, 'Observe / admit'], [{ support: 1 }, 'Observe / admit'],
    [{ risk: 1 }, 'Specialist'], [{ risk: 3 }, 'Specialist'], [{ risk: 4 }, 'Specialist'],
  ] as [RenalColicDispositionInput, string][]) {
    assert.equal(calculate(input).value, expected);
  }
  assert.equal(calculate({ infection: 1, obstruction: NaN }).value, 'Emergency');
  const combined = calculate({ infection: 1, obstruction: 1, renal: 1 });
  assert.equal(combined.value, 'Urgent');
  assert.match(combined.description, /Also assess and treat infection/);
});

test('every selectable combination preserves emergency priority and only two fully reassuring paths permit conditional outpatient care', () => {
  let combinations = 0;
  let outpatient = 0;
  for (const infection of [-1, 0, 1, 2])
  for (const obstruction of [-1, 0, 1])
  for (const renal of [-1, 0, 1, 2])
  for (const risk of [-1, 0, 1, 2, 3, 4])
  for (const symptoms of [-1, 0, 1])
  for (const support of [-1, 0, 1]) {
    const input = { infection, obstruction, renal, risk, symptoms, support };
    const result = calculate(input);
    combinations++;
    assert.ok(result.label && result.description && result.colorVar);
    if (infection === 2 || (infection === 1 && obstruction !== 1)) {
      assert.equal(result.value, 'Emergency');
      assert.equal(result.colorVar, '--color-danger');
    } else if (renal > 0 || risk === 2) {
      assert.equal(result.value, 'Urgent');
    }
    if (renal > 0) assert.match(result.description, /Avoid routine NSAIDs/);
    if (result.value === 'Consider outpatient') {
      outpatient++;
      assert.equal(infection, 0);
      assert.equal(renal, 0);
      assert.equal(risk, 0);
      assert.equal(symptoms, 0);
      assert.equal(support, 0);
      assert.notEqual(obstruction, -1);
      assert.match(result.description, /passage confirmation/);
    }
  }
  assert.equal(combinations, 2592);
  assert.equal(outpatient, 2);
});

test('undifferentiated instability triggers resuscitation without presuming infected obstruction', () => {
  for (const obstruction of [-1, 0, 1]) {
    const result = calculate({ ...baseline, infection: 2, obstruction });
    assert.equal(result.value, 'Emergency');
    assert.match(result.description, /Resuscitate and evaluate shock or instability immediately/);
    assert.match(result.description, /Do not assume a urinary source/);
    assert.doesNotMatch(result.description, /infected obstruction requires urgent drainage/);
    if (obstruction !== 1) assert.match(result.description, /If infected obstruction is suspected or confirmed/);
  }
});

test('UI selects start unknown and communicate clinical infection override', () => {
  assert.equal(calculator.id, 'renal-colic-disposition');
  assert.equal(calculator.fields.length, 6);
  for (const field of calculator.fields) {
    assert.equal(field.type, 'select');
    assert.equal(field.selectOptions![0].points, -1);
    assert.equal(field.hideOptionPoints, true);
  }
  assert.match(calculator.description!, /infection overrides an afebrile presentation/);
  assert.equal(calculator.citations.length, 2);
});
