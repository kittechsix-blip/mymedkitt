import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shouldReloadOnSignal, FRESH_LAUNCH_MS } from '../src/services/update-decision.ts';

test('early, no interaction, case route: reload', () => {
  assert.equal(shouldReloadOnSignal({ msSinceLoad: 3000, interacted: false, caseContext: true }), true);
});
test('early but user already interacted, case route: chip only', () => {
  assert.equal(shouldReloadOnSignal({ msSinceLoad: 3000, interacted: true, caseContext: true }), false);
});
test('late, case route: chip only', () => {
  assert.equal(shouldReloadOnSignal({ msSinceLoad: FRESH_LAUNCH_MS + 1, interacted: false, caseContext: true }), false);
});
test('non-case route: reload (early, late, interacted)', () => {
  for (const [ms, i] of [[1000, false], [1000, true], [60000, true]] as const) {
    assert.equal(shouldReloadOnSignal({ msSinceLoad: ms, interacted: i, caseContext: false }), true);
  }
});
