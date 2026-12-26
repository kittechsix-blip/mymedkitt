import { calculatorSource } from './refactor-proof/calculator-source.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { shockClassReport, mutschlerClass, atlsBaseDeficitColumn, ATLS_SHOCK_CLASS } from '../docs/data/atls-shock-class.js';
import { gcsCode, sbpCode, rrCode, rtsFromCodes, rtsFromReadings, REVISED_TRAUMA_SCORE } from '../docs/data/revised-trauma-score.js';
import { thoracotomyReport, WTA_LIMIT_MINUTES, ATLS_THORACOTOMY } from '../docs/data/atls-thoracotomy.js';

const lines = (r: { lines: { heading: string; bullets: string[] }[] }) => r.lines.flatMap(l => [l.heading, ...l.bullets]).join('\n');
const secs = (r: { sections: { heading: string; bullets: string[] }[] }) => r.sections.flatMap(l => [l.heading, ...l.bullets]).join('\n');

// ---------------------------------------------------------------- shock class

test('Mutschler base deficit classes: up to 2, over 2 to 6, over 6 to 10, over 10', () => {
  const got = [0.5, 2, 2.1, 6, 6.1, 10, 10.1, 25].map(mutschlerClass);
  assert.deepEqual(got, ['I', 'I', 'II', 'II', 'III', 'III', 'IV', 'IV']);
});

test('ACS table base deficit columns: the printed ranges share 2, 6 and 10, so those values are marked as borders', () => {
  assert.deepEqual(atlsBaseDeficitColumn(1), { columns: ['I'], border: false });
  assert.deepEqual(atlsBaseDeficitColumn(2), { columns: ['I', 'II'], border: true });
  assert.deepEqual(atlsBaseDeficitColumn(4), { columns: ['II'], border: false });
  assert.deepEqual(atlsBaseDeficitColumn(6), { columns: ['II', 'III'], border: true });
  assert.deepEqual(atlsBaseDeficitColumn(8), { columns: ['III'], border: false });
  assert.deepEqual(atlsBaseDeficitColumn(10), { columns: ['III', 'IV'], border: true });
  assert.deepEqual(atlsBaseDeficitColumn(12), { columns: ['IV'], border: false });
});

test('shock class: a base deficit of 4 is class II in both tables, with the ACS blood loss and products', () => {
  const r = shockClassReport({ bd: 4 });
  assert.equal(r.mutschler, 'II');
  const t = lines(r);
  assert.match(t, /ACS table: class II column \(base deficit -2 to -6 mEq\/L\)/);
  assert.match(t, /Mutschler: class II \(base deficit over 2 to 6 mmol\/L\)/);
  assert.match(t, /blood loss 15 to 30%; blood products possible/);
});

test('shock class: the border values show both tables disagreeing instead of picking one', () => {
  const r = shockClassReport({ bd: 6 });
  assert.equal(r.mutschler, 'II');
  assert.match(lines(r), /on the border of the class II and class III columns/);
  assert.match(lines(r), /blood loss 15 to 30%[\s\S]*blood loss 31 to 40%/);
});

test('shock class: heart rate bands are StatPearls numbers only', () => {
  assert.match(lines(shockClassReport({ hr: 121 })), /over 120 matches the class III and class IV columns/);
  assert.match(lines(shockClassReport({ hr: 120 })), /100 to 120 matches the class II column/);
  assert.match(lines(shockClassReport({ hr: 100 })), /100 to 120 matches the class II column/);
  assert.match(lines(shockClassReport({ hr: 99 })), /Below the lowest numeric band/);
});

test('shock class: pulse pressure under 25 is the only numeric band; systolic pressure has none and gives a shock index with its sources', () => {
  assert.match(lines(shockClassReport({ pp: 24 })), /under 25 mmHg is listed for class IV/);
  assert.match(lines(shockClassReport({ pp: 25 })), /gives a number only for class IV/);
  const r = shockClassReport({ hr: 120, sbp: 100 });
  assert.equal(r.shockIndex, 1.2);
  assert.match(lines(r), /Shock index \(heart rate divided by systolic pressure\): 1\.20/);
  assert.match(lines(r), /gives no number for systolic pressure/);
  assert.match(lines(shockClassReport({ gcs: 15 })), /no change in any class/);
  assert.match(lines(shockClassReport({ gcs: 12 })), /down in class III and class IV/);
});

test('shock class: nothing entered shows nothing, and the result never names the patient\'s class', () => {
  assert.equal(shockClassReport({}).entered, false);
  assert.equal(shockClassReport({ bd: 0, hr: 0 }).entered, false);
  const out = ATLS_SHOCK_CLASS.computeResult!({ bd: 8, hr: 130, sbp: 85, pp: 20, gcs: 13 });
  assert.match(out.description, /\*\*BASE DEFICIT:\*\*/);
  assert.match(out.description, /It does not say which class the patient is in/);
  assert.match(out.description, /9\.3%/);
  assert.doesNotMatch(out.value + out.label, /patient is in class/i);
  assert.equal(ATLS_SHOCK_CLASS.computeResult!({}).value, 'Enter readings');
  assert.equal(ATLS_SHOCK_CLASS.id, 'atls-shock-class');
  assert.ok(ATLS_SHOCK_CLASS.citations.length >= 4);
  assert.ok(ATLS_SHOCK_CLASS.fields.every(f => f.type === 'number'));
});

// ---------------------------------------------------------------- RTS

test('RTS coded values: GCS bands at every edge', () => {
  const got = [3, 4, 5, 6, 8, 9, 12, 13, 15].map(gcsCode);
  assert.deepEqual(got, [0, 1, 1, 2, 2, 3, 3, 4, 4]);
  assert.throws(() => gcsCode(2));
  assert.throws(() => gcsCode(16));
  assert.throws(() => gcsCode(12.5));
});

test('RTS coded values: systolic pressure and respiratory rate at every edge', () => {
  assert.deepEqual([0, 1, 49, 50, 75, 76, 89, 90, 200].map(sbpCode), [0, 1, 1, 2, 2, 3, 3, 4, 4]);
  assert.deepEqual([0, 1, 5, 6, 9, 10, 29, 30, 60].map(rrCode), [0, 1, 1, 2, 2, 4, 4, 3, 3]);
  assert.throws(() => sbpCode(-1));
  assert.throws(() => rrCode(-1));
});

test('RTS: weighted score uses 0.9368, 0.7326 and 0.2908; the triage score is the plain sum', () => {
  const best = rtsFromCodes(4, 4, 4);
  assert.equal(best.triage, 12);
  assert.equal(best.weighted, 7.8408);
  assert.equal(rtsFromCodes(0, 0, 0).weighted, 0);
  assert.equal(rtsFromCodes(3, 2, 1).weighted, Math.round((0.9368 * 3 + 0.7326 * 2 + 0.2908 * 1) * 10000) / 10000);
  assert.equal(rtsFromCodes(3, 2, 1).triage, 6);
  const r = rtsFromReadings(14, 120, 18);
  assert.deepEqual([r.gcsCode, r.sbpCode, r.rrCode], [4, 4, 4]);
  assert.throws(() => rtsFromCodes(5, 0, 0));
});

test('RTS calculator: select points are code + 1 so a coded value of 0 can be chosen, and 0 means not selected', () => {
  const f = Object.fromEntries(REVISED_TRAUMA_SCORE.fields.map(x => [x.name, x]));
  for (const k of ['gcs', 'sbp', 'rr']) {
    const pts = f[k].selectOptions!.map(o => o.points);
    assert.deepEqual(pts, [0, 5, 4, 3, 2, 1]);
  }
  const partial = REVISED_TRAUMA_SCORE.computeResult!({ gcs: 5, sbp: 0, rr: 5 });
  assert.equal(partial.value, 'Select all three');
  const full = REVISED_TRAUMA_SCORE.computeResult!({ gcs: 1, sbp: 1, rr: 1 });
  assert.equal(full.value, '0.0000');
  const top = REVISED_TRAUMA_SCORE.computeResult!({ gcs: 5, sbp: 5, rr: 5 });
  assert.equal(top.value, '7.8408');
  assert.match(top.label, /Triage RTS 12 of 12/);
  assert.match(top.description, /no cut-off for care/);
});

// ---------------------------------------------------------------- thoracotomy

test('thoracotomy: WTA limits are blunt 10, torso 15, neck or extremity 5, and the CPR time must be strictly under', () => {
  assert.deepEqual(WTA_LIMIT_MINUTES, { blunt: 10, chest: 15, abdomen: 15, neckExtremity: 5 });
  assert.match(secs(thoracotomyReport({ mechanism: 'blunt', minutes: 9 })), /9 minutes of prehospital CPR: under the 10-minute limit/);
  assert.match(secs(thoracotomyReport({ mechanism: 'blunt', minutes: 10 })), /10 minutes of prehospital CPR: not under the 10-minute limit/);
  assert.match(secs(thoracotomyReport({ mechanism: 'chest', minutes: 14 })), /under the 15-minute limit/);
  assert.match(secs(thoracotomyReport({ mechanism: 'abdomen', minutes: 15 })), /not under the 15-minute limit/);
  assert.match(secs(thoracotomyReport({ mechanism: 'neckExtremity', minutes: 4 })), /under the 5-minute limit/);
  assert.match(secs(thoracotomyReport({ mechanism: 'neckExtremity', minutes: 5 })), /not under the 5-minute limit/);
  assert.match(secs(thoracotomyReport({ mechanism: 'blunt' })), /CPR minutes not entered/);
});

test('thoracotomy: EAST rows follow mechanism and signs of life, with the strong recommendation only for a thoracic wound with signs of life', () => {
  const blunt = secs(thoracotomyReport({ mechanism: 'blunt', signs: 'absent' }));
  assert.match(blunt, /Blunt, no signs of life: survival 0\.7% \(7\/995\), neurologically intact 0\.1% \(1\/825\)\. EAST: Conditional against thoracotomy/);
  assert.doesNotMatch(blunt, /signs of life: survival 4\.6%/);
  assert.match(secs(thoracotomyReport({ mechanism: 'blunt', signs: 'present' })), /survival 4\.6% \(21\/454\)[\s\S]*Conditional for thoracotomy/);
  assert.match(secs(thoracotomyReport({ mechanism: 'chest', signs: 'present' })), /survival 21\.3% \(182\/853\)[\s\S]*Strong for thoracotomy/);
  assert.match(secs(thoracotomyReport({ mechanism: 'chest', signs: 'absent' })), /survival 8\.3% \(76\/920\)[\s\S]*Conditional for thoracotomy/);
  const neck = secs(thoracotomyReport({ mechanism: 'neckExtremity', signs: 'present' }));
  assert.match(neck, /survival 15\.6% \(25\/160\)/);
  assert.match(neck, /does not list the neck or the extremities separately/);
  assert.doesNotMatch(neck, /Strong for/);
});

test('thoracotomy: an abdominal wound shows both EAST groups and says why; unknown signs of life shows both rows', () => {
  const t = secs(thoracotomyReport({ mechanism: 'abdomen', signs: 'present' }));
  assert.match(t, /Penetrating thoracic, signs of life/);
  assert.match(t, /Penetrating extrathoracic, signs of life/);
  assert.match(t, /does not say which group an abdominal wound belongs to/);
  const both = secs(thoracotomyReport({ mechanism: 'blunt' }));
  assert.match(both, /signs of life: survival 4\.6%/);
  assert.match(both, /no signs of life: survival 0\.7%/);
  assert.match(both, /Signs of life not selected: both rows are shown/);
});

test('thoracotomy: the ERC window is shown but never compared with CPR minutes, and the result is never one verdict', () => {
  const t = secs(thoracotomyReport({ mechanism: 'blunt', minutes: 8 }));
  assert.match(t, /Within 15 minutes of loss of signs of life/);
  assert.match(t, /not compared with the minutes above/);
  assert.match(t, /not to apply the 15-minute window to blunt arrest/);
  assert.match(t, /asystole without tamponade means declare death/);
  assert.match(t, /above 70 mmHg/);
  assert.equal(thoracotomyReport({}).entered, false);
  const out = ATLS_THORACOTOMY.computeResult!({ mechanism: 2, signs: 1, minutes: 12 });
  assert.equal(out.value, 'EAST and WTA, side by side');
  assert.match(out.description, /does not pick one/);
  assert.match(out.description, /12 minutes of prehospital CPR: under the 15-minute limit/);
  assert.equal(ATLS_THORACOTOMY.computeResult!({ mechanism: 0, signs: 0, minutes: 0 }).value, 'Pick a mechanism');
});

// ---------------------------------------------------------------- registration

test('the three calculators are registered, linked from the consult, and cite sources', () => {
  const src = calculatorSource();
  for (const id of ['atls-shock-class', 'revised-trauma-score', 'atls-thoracotomy']) assert.ok(src.includes(`'${id}':`), id);
  for (const calc of [ATLS_SHOCK_CLASS, REVISED_TRAUMA_SCORE, ATLS_THORACOTOMY]) {
    assert.ok(calc.citations.length >= 2 && calc.citations.every(c => c.length > 30), calc.id);
    assert.ok(calc.description.length > 60 && /supports|decide|verdict/i.test(calc.description), calc.id);
    assert.ok(calc.thresholdNote.length > 40, calc.id);
  }
});

test('shock class: normal readings never turn the result card green', () => {
  assert.notEqual(ATLS_SHOCK_CLASS.computeResult!({ hr: 95, sbp: 120 }).colorVar, '--color-success');
});
