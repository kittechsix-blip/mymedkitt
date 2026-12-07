import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateVpaCarnitine as dose, screenVpaExtrip as screen,
  VPA_L_CARNITINE_CALCULATOR as carnitine, VPA_EXTRIP_CALCULATOR as extrip,
} from '../src/data/vpa-calculators.ts';

test('carnitine: 70 kg gets 7000 mg load limited to 6 g, 1050 mg q4h', () => {
  assert.deepEqual(dose({ weightKg: 70 }), {
    loadMg: 6000, loadCapped: true, maintMg: 1050, maintCapped: false, maintDailyMg: 6300,
    perrottMg: 3000, perrottCapped: true,
  });
});
test('carnitine: 40 kg is uncapped (4000 mg load, 600 mg q4h, 2000 mg Perrott)', () => {
  assert.deepEqual(dose({ weightKg: 40 }), {
    loadMg: 4000, loadCapped: false, maintMg: 600, maintCapped: false, maintDailyMg: 3600,
    perrottMg: 2000, perrottCapped: false,
  });
});
test('carnitine: 6 g load boundary at 60 kg is not flagged as capped', () => {
  const d = dose({ weightKg: 60 })!;
  assert.equal(d.loadMg, 6000);
  assert.equal(d.loadCapped, false);
});
test('carnitine: 12 g/24 h maintenance cap binds above 133.3 kg (2000 mg per q4h dose)', () => {
  assert.equal(dose({ weightKg: 133 })!.maintCapped, false);
  const d = dose({ weightKg: 150 })!;
  assert.equal(d.maintMg, 2000);
  assert.equal(d.maintDailyMg, 12000);
  assert.equal(d.maintCapped, true);
});
test('carnitine: invalid weight gives no dose', () => {
  for (const w of [undefined, 0, -5, NaN, Infinity]) assert.equal(dose({ weightKg: w }), null);
  assert.equal(carnitine.computeResult({ weight: 0 }).value, 'Weight needed');
});
test('carnitine UI text carries load, q4h, cap and the Perrott alternative', () => {
  const r = carnitine.computeResult({ weight: 70 });
  assert.equal(r.value, '6,000 mg load');
  assert.match(r.description, /1,050 mg IV every 4 h/);
  assert.match(r.description, /12,000 mg\/24 h/);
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
  assert.equal(extrip.computeResult({}).value, 'No criterion met');
  const d = extrip.computeResult({ shock: 1 }).description;
  assert.match(d, /intermittent hemodialysis is preferred/);
  assert.match(d, /50 to 100 mg\/L/);
});
