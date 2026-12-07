import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shouldReloadOnSignal, FRESH_LAUNCH_MS, isResume } from '../src/services/update-decision.ts';

test('early, no interaction, case route: reload', () => {
  assert.equal(shouldReloadOnSignal({ msSinceFreshStart: 3000, interacted: false, caseContext: true }), true);
});
test('early but user already interacted, case route: chip only', () => {
  assert.equal(shouldReloadOnSignal({ msSinceFreshStart: 3000, interacted: true, caseContext: true }), false);
});
test('late, case route: chip only', () => {
  assert.equal(shouldReloadOnSignal({ msSinceFreshStart: FRESH_LAUNCH_MS + 1, interacted: false, caseContext: true }), false);
});
test('non-case route: reload (early, late, interacted)', () => {
  for (const [ms, i] of [[1000, false], [1000, true], [60000, true]] as const) {
    assert.equal(shouldReloadOnSignal({ msSinceFreshStart: ms, interacted: i, caseContext: false }), true);
  }
});

// App-level: freshStart moves to the resume moment only when hidden >= RESUME_AFTER_HIDDEN_MS.
test('resume after 45 s hidden, signal at 5 s, no interaction: reload', () => {
  assert.equal(isResume(45_000), true);
  assert.equal(shouldReloadOnSignal({ msSinceFreshStart: 5000, interacted: false, caseContext: true }), true);
});
test('resume after 10 s hidden: no new window, normal rules (chip on a case route)', () => {
  assert.equal(isResume(10_000), false);
  assert.equal(shouldReloadOnSignal({ msSinceFreshStart: 10 * 60_000, interacted: false, caseContext: true }), false);
});
