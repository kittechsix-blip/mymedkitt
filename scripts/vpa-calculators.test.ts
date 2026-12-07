import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateVpaCarnitine as dose, screenVpaExtrip as screen,
  VPA_L_CARNITINE_CALCULATOR as carnitine, VPA_EXTRIP_CALCULATOR as extrip,
} from '../src/data/vpa-calculators.ts';

test('carnitine: 70 kg gets 6 g load, 1050 mg q4h, 12,300 mg first 24 h', () => {
  assert.deepEqual(dose({ weightKg: 70 }), {
    loadMg: 6000, loadCapped: true, maintMg: 1050, firstDayMg: 12300,
    perrottMg: 3000, perrottCapped: true,
  });
});
test('carnitine: 40 kg is uncapped (4000 mg load, 600 mg q4h, 7600 first 24 h)', () => {
  assert.deepEqual(dose({ weightKg: 40 }), {
    loadMg: 4000, loadCapped: false, maintMg: 600, firstDayMg: 7600,
    perrottMg: 2000, perrottCapped: false,
  });
});
test('carnitine: 6 g load boundary at 60 kg is not flagged as capped', () => {
  const d = dose({ weightKg: 60 })!;
  assert.equal(d.loadMg, 6000);
  assert.equal(d.loadCapped, false);
});
test('carnitine: maintenance has no per-dose cap (150 kg gives 2250 mg q4h)', () => {
  assert.equal(dose({ weightKg: 150 })!.maintMg, 2250);
});
test('carnitine UI: 12 g flag appears above 12,000 mg first 24 h and not below', () => {
  assert.match(carnitine.computeResult({ weight: 70 }).description, /ABOVE 12 G\/24 H/);
  assert.match(carnitine.computeResult({ weight: 70 }).description, /FIRST 24 H TOTAL:\*\* 12,300 mg/);
  assert.doesNotMatch(carnitine.computeResult({ weight: 40 }).description, /ABOVE 12 G/);
});
test('carnitine: invalid weight gives no dose', () => {
  for (const w of [undefined, 0, -5, NaN, Infinity]) assert.equal(dose({ weightKg: w }), null);
  assert.equal(carnitine.computeResult({ weight: 0 }).value, 'Weight needed');
});
test('carnitine UI text carries load, q4h, cap and the Perrott alternative', () => {
  const r = carnitine.computeResult({ weight: 70 });
  assert.equal(r.value, '6,000 mg load');
  assert.match(r.description, /1,050 mg IV every 4 h/);
  assert.match(r.description, /PERROTT/);
});

test('extrip: level above 1300 mg/L is recommended; boundary 1300 is not', () => {
  assert.equal(screen({ level: 1301, unit: 'mg/L' }).verdict, 'recommended');
  assert.equal(screen({ level: 1300, unit: 'mg/L' }).verdict, 'suggested');
});
test('extrip: 900 mg/L boundary and the umol/L pair (6250 / 9000)', () => {
  assert.equal(screen({ level: 900, unit: 'mg/L' }).verdict, 'none');
  assert.equal(screen({ level: 901, unit: 'mg/L' }).verdict, 'suggested');
  assert.equal(screen({ level: 6250, unit: 'umol/L' }).verdict, 'none');
  assert.equal(screen({ level: 6251, unit: 'umol/L' }).verdict, 'suggested');
  assert.equal(screen({ level: 9000, unit: 'umol/L' }).verdict, 'suggested');
  assert.equal(screen({ level: 9001, unit: 'umol/L' }).verdict, 'recommended');
});
test('extrip: cerebral edema and shock are 1D; ventilated coma, ammonia, pH are 2D', () => {
  assert.equal(screen({ unit: 'mg/L', cerebralEdema: true }).verdict, 'recommended');
  assert.equal(screen({ unit: 'mg/L', shock: true }).verdict, 'recommended');
  for (const k of ['ventilatedComa', 'hyperammonemia', 'phLow'] as const) {
    assert.equal(screen({ unit: 'mg/L', [k]: true }).verdict, 'suggested', k);
  }
});
test('extrip: nothing entered gives none; blank, zero and negative level are ignored', () => {
  for (const level of [undefined, 0, -1, NaN]) assert.equal(screen({ level, unit: 'mg/L' }).verdict, 'none');
});
test('extrip: a level above 1300 is not double-reported as a 900 criterion', () => {
  const r = screen({ level: 1500, unit: 'mg/L', hyperammonemia: true });
  assert.deepEqual(r.recommended, ['VPA level above 1300 mg/L']);
  assert.deepEqual(r.suggested, ['Acute hyperammonemia']);
});
test('extrip UI: verdict strings, modality and stop criteria', () => {
  assert.equal(extrip.computeResult({ unit: 1, level: 1400 }).value, 'ECTR recommended');
  assert.equal(extrip.computeResult({ unit: 2, level: 7000 }).value, 'ECTR suggested');
  assert.equal(extrip.computeResult({ unit: 1, level: 500 }).value, 'No criterion met');
  const d = extrip.computeResult({ shock: 1 }).description;
  assert.match(d, /intermittent hemodialysis is preferred/);
  assert.match(d, /50 to 100 mg\/L/);
});
test('extrip UI: no input gives a neutral state, not a verdict', () => {
  const r = extrip.computeResult({ unit: 1 });
  assert.equal(r.value, 'Enter level or findings');
  assert.doesNotMatch(r.value, /ECTR|No criterion/);
  assert.equal(extrip.computeResult({ unit: 1, level: 0 }).value, 'Enter level or findings');
});
test('extrip UI: echoes the entered level and unit with the converted value', () => {
  const d = extrip.computeResult({ unit: 2, level: 7000 }).description;
  assert.match(d, /ENTERED:\*\* 7,000 umol\/L \(= 1,008 mg\/L/);
  assert.match(extrip.computeResult({ unit: 1, level: 1400 }).description, /ENTERED:\*\* 1,400 mg\/L \(= 9,722 umol\/L/);
});
