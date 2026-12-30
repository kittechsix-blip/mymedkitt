import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gestation, parity, validateOB, type Dating } from '../src/services/ob-patient.ts';

const h = (G: number | null, T: number | null, P: number | null, A: number | null, L: number | null) => ({ G, T, P, A, L });

test('parity is written as charted: unknown is "?", zero is 0, two digits are hyphenated', () => {
  assert.equal(parity(h(3, 1, 0, 1, 1)), 'G3 P1011');
  assert.equal(parity(h(3, null, 0, null, 1)), 'G3 P?0?1');
  assert.equal(parity(h(null, null, null, null, null)), 'G? P????');
  assert.equal(parity(h(1, 0, 0, 0, 0)), 'G1 P0000');
  assert.equal(parity(h(12, 10, 0, 1, 9)), 'G12 P10-0-1-9');
});

test('a prior twin delivery counts once as term and twice as living', () => {
  validateOB({ history: h(2, 1, 0, 0, 2), status: 'pregnant' });
  assert.equal(parity(h(2, 1, 0, 0, 2)), 'G2 P1002');
});

test('LMP, EDC, U/S, IVF and GA today agree on one pregnancy across a leap day and the clock change', () => {
  const today = '2024-03-13';
  const expected = { weeks: 9, days: 0, due: '2024-10-16' };
  const inputs: Dating[] = [
    { source: 'lmp', date: '2024-01-10' },
    { source: 'edd', date: '2024-10-16' },
    { source: 'us', mode: 'report', date: '2024-02-28', weeks: 7, days: 0 },
    { source: 'ivf', event: 'day5', date: '2024-01-29' },
    { source: 'estimate', mode: 'stated', date: today, weeks: 9, days: 0 },
  ];
  for (const input of inputs) assert.deepEqual(gestation(input, today), expected, input.source);
});

test('future event dates are rejected', () => {
  for (const d of [{ source: 'lmp', date: '2026-01-02' }, { source: 'ivf', event: 'day3', date: '2026-01-02' }] as Dating[])
    assert.throws(() => gestation(d, '2026-01-01'), /future/);
});
