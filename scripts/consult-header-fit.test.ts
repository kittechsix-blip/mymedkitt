// Consult header: titleNeedsOwnRow decides when the Cards/Outline switch drops under the title.
// Run: node --test scripts/consult-header-fit.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { titleNeedsOwnRow } from '../docs/components/consult-header-fit.js';

test('titleNeedsOwnRow: 2 and 3 lines stay beside the switch', () => {
  assert.equal(titleNeedsOwnRow(26 * 2, 26), false);
  assert.equal(titleNeedsOwnRow(26 * 3, 26), false);
});

test('titleNeedsOwnRow: 4 lines drop the switch under the title', () => {
  assert.equal(titleNeedsOwnRow(26 * 4, 26), true);
});

test('titleNeedsOwnRow: a bad line height falls back to 26', () => {
  assert.equal(titleNeedsOwnRow(26 * 4, 0), true);
  assert.equal(titleNeedsOwnRow(26 * 3, NaN), false);
});
