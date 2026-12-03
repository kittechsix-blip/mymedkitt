/**
 * Gate for the answer-line emphasis: the pieces must always join back to the exact input (no digit,
 * unit, < > >= <= sign may be dropped, added or reordered), and the known dose / threshold shapes
 * must be picked out.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitDoses } from '../src/components/answer-emphasis.ts';

const join = (t: string) => splitDoses(t).map((p) => p.text).join('');
const doses = (t: string) => splitDoses(t).filter((p) => p.dose).map((p) => p.text);

test('pieces always join back to the exact text', () => {
  const samples = [
    'Idarucizumab 5g IV for dabigatran reversal — immediate effect, one-time dose',
    'Keep SpO2 <75% and MAP >65 mmHg; ≥0.3 U/kg q5min x 3 doses',
    'Na ≤ 130 mEq/L or >= 2.5 mg/dL',
    'No numbers here at all',
    '',
    '<', '>', '5', 'q', '<<5>>g',
  ];
  for (const s of samples) assert.equal(join(s), s);
});

test('doses and thresholds are picked out', () => {
  assert.deepEqual(doses('Idarucizumab 5g IV'), ['5g']);
  assert.deepEqual(doses('give 0.3 U/kg then q5min'), ['0.3 U/kg', 'q5min']);
  assert.deepEqual(doses('SpO2 <75% now'), ['<75%']);
  assert.deepEqual(doses('pH <7.3 and K >=5.5'), ['<7.3', '>=5.5']);
  assert.deepEqual(doses('3 doses of 2.5 g'), ['3 doses', '2.5 g']);
});

test('numbers without a unit or sign, and names with digits, are left alone', () => {
  assert.deepEqual(doses('HCO3 and B12 and Class 2b and 3 IM'), []);
});
