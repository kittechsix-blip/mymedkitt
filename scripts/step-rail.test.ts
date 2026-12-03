// Steps drawn as a numbered rail (src/components/step-rail.ts, compiled to docs/). Pure run detection only; no DOM here.
// Run: node --test scripts/step-rail.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stepRunIndexes } from '../docs/components/step-rail.js';

test('1,2,3 is drawn', () => assert.deepEqual(stepRunIndexes([1, 2, 3]), [[0, 1, 2]]));
test('1,2 is not drawn', () => assert.deepEqual(stepRunIndexes([1, 2]), []));
test('2,3,4 is not drawn', () => assert.deepEqual(stepRunIndexes([2, 3, 4]), []));
test('1,2,4 is not drawn', () => assert.deepEqual(stepRunIndexes([1, 2, 4]), []));
test('1,2,text,3,4,5 is not drawn', () => assert.deepEqual(stepRunIndexes([1, 2, null, 3, 4, 5]), []));
test('1,2,3,1,2,3 is two runs', () => assert.deepEqual(stepRunIndexes([1, 2, 3, 1, 2, 3]), [[0, 1, 2], [3, 4, 5]]));
test('bullets (no number) are not drawn', () => assert.deepEqual(stepRunIndexes([null, null, null, null]), []));
test('a run after prose is found; a stray 1 inside a short run restarts', () => {
  assert.deepEqual(stepRunIndexes([null, 1, 2, 3, 4]), [[1, 2, 3, 4]]);
  assert.deepEqual(stepRunIndexes([1, 2, 1, 2, 3]), [[2, 3, 4]]);
});
test('1,2,3,text,4,5 (steps split by sub-lines) is not drawn as a 3-step list', () =>
  assert.deepEqual(stepRunIndexes([1, 2, 3, null, null, 4, 5]), []));
test('1,2,3 then prose with no step 4 is drawn', () => assert.deepEqual(stepRunIndexes([1, 2, 3, null, null]), [[0, 1, 2]]));
test('a bold-led step 4 after 1,2,3 keeps the list plain', () =>
  assert.deepEqual(stepRunIndexes([1, 2, 3, null], [1, 2, 3, 4]), []));
test('a later list starting at 1 does not cancel an earlier one', () =>
  assert.deepEqual(stepRunIndexes([1, 2, 3, null, 1, 2, 4]), [[0, 1, 2]]));
