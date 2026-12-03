import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitNumericRuns } from '../src/components/comparison-numbers.ts';

const SAMPLES = [
  '', 'no digits', 'IV 30-60 sec; IM 3-5 min', '0.5-1 mg/kg IV; redose 0.25-0.5 mg/kg',
  '0.1–0.2 mg/kg', 'D5W 500 mL', 'NS 1,000 mL', 'SpO2 < 90%', 'q4-6h', '12', ' 5 ', '1-2-3', '3.', 'a1b2 c3',
];

test('round trip is identity and no empty pieces', () => {
  for (const s of SAMPLES) {
    const pieces = splitNumericRuns(s);
    assert.equal(pieces.map((p) => p.text).join(''), s);
    assert.ok(pieces.every((p) => p.text.length > 0), `empty piece in ${JSON.stringify(s)}`);
  }
});

test('ranges are single num pieces', () => {
  for (const r of ['30-60', '0.25-0.5', '1–2']) {
    assert.deepEqual(splitNumericRuns(`x ${r} y`).filter((p) => p.num), [{ text: r, num: true }]);
  }
});

test('digits inside D5W and SpO2 are not num', () => {
  assert.equal(splitNumericRuns('D5W').some((p) => p.num), false);
  assert.equal(splitNumericRuns('SpO2').some((p) => p.num), false);
});

test('500 in D5W 500 mL is num', () => {
  assert.deepEqual(splitNumericRuns('D5W 500 mL').filter((p) => p.num).map((p) => p.text), ['500']);
});
