/** Protamine calculator: every heparin type against every time choice. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PROTAMINE_DOSING_CALCULATOR as CALC } from '../docs/components/calculators/shared.js';

const options = (name: string) => CALC.fields.find((f) => f.name === name)!.selectOptions!;
const TYPES = options('heparin-type');
const TIMES = options('time-since');
const dose = (type: number, amount: number, time: string): string => {
  const points = TIMES.find((o) => o.label === time)!.points;
  return CALC.computeResult!({ 'heparin-type': TYPES[type].points, 'heparin-dose': amount, 'time-since': points }).value;
};

test('every time choice has its own value', () => {
  assert.equal(new Set(TIMES.map((o) => o.points)).size, TIMES.length);
});

// Columns: < 30 minutes, 30-60 minutes, 1-2 hours, 2-6 hours, 6-8 hours, 8-12 hours, > 12 hours
const TABLE: [string, number, number, string[]][] = [
  ['UFH bolus 5,000 units', 0, 5000, ['50 mg', '31.3 mg', '21.9 mg', '15.6 mg', '0 mg', '0 mg', '0 mg']],
  ['UFH infusion 2,000 units', 1, 2000, ['20 mg', '20 mg', '20 mg', '20 mg', '20 mg', '20 mg', '20 mg']],
  ['enoxaparin 40 mg', 2, 40, ['40 mg', '40 mg', '40 mg', '40 mg', '40 mg', '20 mg', '0 mg']],
  ['enoxaparin 100 mg', 2, 100, ['50 mg', '50 mg', '50 mg', '50 mg', '50 mg', '50 mg', '0 mg']],
];

for (const [name, type, amount, expected] of TABLE) {
  test(name, () => {
    assert.deepEqual(TIMES.map((o) => dose(type, amount, o.label)), expected);
  });
}
