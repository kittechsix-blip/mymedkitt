// Drug window kinetics strip (r08): the pure rule. Run: node --test scripts/drug-kinetics.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { findRun } from '../src/components/drug-kinetics.ts';

const cells = (s: string, first = true): string[] | null => {
  const r = findRun(s, first);
  return r && r.map((c) => s.slice(c.label[0], c.unit[1]));
};

const FIRES: Array<[string, string, string[]]> = [
  ['albuterol-neb', 'Onset 30 minutes. Peak 90-120 minutes. Duration 2-4 hours.', ['Onset 30 minutes', 'Peak 90-120 minutes', 'Duration 2-4 hours']],
  ['desmopressin', 'Onset ~30-60 min; duration ~4-8 hr.', ['Onset ~30-60 min', 'duration ~4-8 hr']],
  ['diphenhydramine', 'Onset 5-15 min. Duration 4-6 hours.', ['Onset 5-15 min', 'Duration 4-6 hours']],
  ['etomidate', 'Onset 15-45 seconds. Duration 5-15 minutes.', ['Onset 15-45 seconds', 'Duration 5-15 minutes']],
  ['fentanyl', 'Onset 2-3 min. Duration 30-60 min.', ['Onset 2-3 min', 'Duration 30-60 min']],
  ['ketamine', 'Onset 30-60 seconds. Duration 10-20 minutes.', ['Onset 30-60 seconds', 'Duration 10-20 minutes']],
  ['ketorolac', 'Onset 10-15 min. Duration 4-6 hours.', ['Onset 10-15 min', 'Duration 4-6 hours']],
  ['propofol', 'Onset 15-45 seconds. Duration 5-10 minutes.', ['Onset 15-45 seconds', 'Duration 5-10 minutes']],
  ['rocuronium', 'Onset 60-90 seconds. Duration 40-60 minutes.', ['Onset 60-90 seconds', 'Duration 40-60 minutes']],
  ['succinylcholine', 'Onset 30-60 seconds. Duration 3-8 minutes.', ['Onset 30-60 seconds', 'Duration 3-8 minutes']],
  ['terbutaline', 'Onset 5 minutes. Peak effect 30-60 minutes. Duration 3-6 hours.', ['Onset 5 minutes', 'Peak effect 30-60 minutes', 'Duration 3-6 hours']],
  ['terbutaline', 'Onset 1-5 minutes. Duration 15-30 minutes.', ['Onset 1-5 minutes', 'Duration 15-30 minutes']],
];

for (const [name, s, want] of FIRES) {
  test('fires: ' + name + ' ' + s, () => {
    const got = cells(s);
    assert.ok(got, 'no run');
    if (want.length) assert.deepEqual(got, want);
    assert.ok(got.length >= 2);
  });
}

test('desmopressin: qualifier ~ kept, lower-case duration, semicolon adjacency', () => {
  const s = 'Onset ~30-60 min; duration ~4-8 hr.';
  const r = findRun(s)!;
  assert.equal(r.length, 2);
  assert.deepEqual(r.map((c) => c.key), ['onset', 'duration']);
  assert.equal(s.slice(...r[0].q!), '~');
  assert.equal(s.slice(...r[1].num), '4-8');
});

test('text before and after the run is left out of the run', () => {
  const s = 'Give 1-2 mg/kg IV. Onset 30-60 seconds. Duration 10-20 minutes. Safe first-line agent.';
  const r = findRun(s)!;
  assert.equal(r.length, 2);
  assert.equal(s.slice(0, r[0].start), 'Give 1-2 mg/kg IV. ');
  assert.equal(s.slice(r[1].end), ' Safe first-line agent.');
});

test('bracketed times decline', () => assert.equal(findRun('Onset (30-60 seconds). Duration (10-20 minutes).'), null));
test('route tags decline', () => assert.equal(findRun('Onset 5 min IV. Duration 30 min IV.'), null));
test('one cell declines', () => assert.equal(findRun('Onset 30-60 seconds.'), null));
test("'(...)' after the value declines the cell", () => assert.equal(findRun('Onset 30 seconds (IV). Duration 10 minutes.'), null));
test("'onset within minutes' has no number and declines", () => assert.equal(findRun('Onset within minutes. Duration 10-20 minutes.'), null));
test('duplicate labels do not make a run', () => assert.equal(findRun('Onset 5 min. Onset 10 min.'), null));
test('non-adjacent cells decline', () => assert.equal(findRun('Onset 5 min. Give with food. Duration 4 hours.'), null));
test('index 0 is not a sentence start in a later text node', () => {
  assert.equal(findRun('Onset 5 min. Duration 4 hours.', false), null);
  assert.ok(findRun('Onset 5 min. Duration 4 hours.', true));
});
test('en dash range and decimals are one number', () => {
  const s = 'Onset 0.5–1 min. Duration 2 hours.';
  const r = findRun(s)!;
  assert.equal(s.slice(...r[0].num), '0.5–1');
});
