// Next-step keys: which result sentences name a step. Run: node --test scripts/next-step-keys.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { MAP, keysFor } from '../src/components/next-step-keys.ts';

const ids = (calc: string, text: string, label = '') => keysFor(calc, text, label).keys.map((k) => `${k.kind}:${k.id}`);

test('Wells PE unlikely names age-adjusted D-dimer then PERC', () => {
  assert.deepEqual(ids('wells-pe', 'Proceed to D-dimer (age-adjusted if over 50); PERC first if gestalt also low.'), ['calculator:age-adjusted-ddimer', 'calculator:perc-rule']);
});
test('Wells PE likely: negated sentence gives no key', () => {
  assert.deepEqual(ids('wells-pe', 'Do NOT use PERC or D-dimer to rule out.'), []);
});
test('hypo-resus-criteria: negated band label blocks the HOPE key', () => {
  assert.deepEqual(ids('hypo-resus-criteria', 'If K+ is 10-12 ... calculate HOPE score before deciding.', 'Resuscitation NOT Indicated'), []);
});
test('differentiator: conditional Ottawa SAH and Triptan Eligibility see-also give no key', () => {
  assert.deepEqual(ids('cluster-migraine-tension-differentiator', '• If thunderclap or sudden onset → Ottawa SAH Rule + workup.'), []);
  assert.deepEqual(ids('cluster-migraine-tension-differentiator', '• Triptan only if no CV CI (see Triptan Eligibility).'), []);
});
test('a mapped phrase outside its calcs gives no key', () => {
  assert.deepEqual(ids('curb-65', 'Proceed to D-dimer.'), []);
});
test('tia-dot-score: workup consult plus both scores', () => {
  assert.deepEqual(ids('tia-dot-score', '- Proceed with full TIA workup\n- Use ABCD2 or Canadian TIA Score'), ['tree:tia-workup', 'calculator:tia-abcd2', 'calculator:tia-canadian-score']);
});
test('every expectBlocked entry has a target', () => {
  const blocked = MAP.filter((e) => e.expectBlocked);
  assert.ok(blocked.length > 0);
  for (const e of blocked) assert.ok(e.targets.length > 0, String(e.phrase));
});
