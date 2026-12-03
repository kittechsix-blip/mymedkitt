import test from 'node:test';
import assert from 'node:assert/strict';
import { MG_FVC_NIF_CALCULATOR as calc } from '../docs/components/calculator.js';

const run = (fvc: number, nif: number) => calc.computeResult!({ fvc, nif });

test('FVC 20 is the intubation threshold; FVC 21 is not', () => {
  assert.equal(run(20, -50).value, 'INTUBATION THRESHOLD');
  assert.notEqual(run(21, -50).value, 'INTUBATION THRESHOLD');
  assert.equal(run(21, -50).value, 'Concerning - trend q2h');
});

test('NIF -40 is not high risk; NIF -39 is high risk (ICU)', () => {
  assert.equal(run(40, -40).value, 'Low');
  assert.equal(run(40, -39).value, 'HIGH RISK - ICU');
});
