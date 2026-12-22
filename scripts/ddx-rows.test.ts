// Differential rows that open on tap: the pure rules. Run: node --test scripts/ddx-rows.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { consultForName, planRow, rowsToOpenForLanding } from '../src/components/ddx-rows.ts';

const REST = ' — Clue: alpha finding · Rule out: beta test';

test('the exact shape plans: name, clue, rule-out, steps, links', () => {
  const p = planRow('Condition one', REST + ' · First steps: do x · Consult · Work it up', ['Consult', 'Work it up']);
  assert.ok(p);
  assert.equal(p!.segs.length, 5);
  assert.equal(p!.segs[0], 'Clue: alpha finding');
  assert.ok(planRow('C', REST + ' · No consult yet — first steps: do x', []));
  assert.ok(planRow('C', REST, []));
});

const DECLINES: [string, string, string, string[]][] = [
  ['no rule-out', 'C', ' — Clue: alpha finding', []],
  ['rule-out first', 'C', ' — Rule out: b · Clue: a', []],
  ['no clue label', 'C', ' — alpha · Rule out: b', []],
  ['plain dash', 'C', ' - Clue: a · Rule out: b', []],
  ['unknown trailing segment', 'C', REST + ' · Extra: z', []],
  ['link text that is not a link', 'C', REST + ' · Consult', []],
  ['steps after links', 'C', REST + ' · Consult · First steps: x', ['Consult']],
  ['two steps', 'C', REST + ' · First steps: x · First steps: y', []],
  ['empty clue', 'C', ' — Clue:  · Rule out: b', []],
  ['empty name', '', REST, []],
  ['padded name', ' C', REST, []],
];
for (const [label, name, rest, links] of DECLINES) {
  test('declines: ' + label, () => assert.equal(planRow(name, rest, links), null));
}

test('landing opens the row that holds the preview', () => {
  const rows = ['- Aaa one — Clue: red flag · Rule out: x', '- Bbb two — Clue: green · Rule out: troponin series'];
  assert.deepEqual(rowsToOpenForLanding(rows, 'troponin', 'troponin series'), [false, true]);
});
test('landing falls back to rows holding every asked word, then the best', () => {
  const rows = ['alpha beta', 'alpha gamma', 'delta'];
  assert.deepEqual(rowsToOpenForLanding(rows, 'alpha gamma'), [false, true, false]);
  assert.deepEqual(rowsToOpenForLanding(rows, 'alpha zeta'), [true, true, false]);
});
test('landing with nothing matched opens nothing', () => {
  assert.deepEqual(rowsToOpenForLanding(['a b c'], 'zzzz'), [false]);
  assert.deepEqual(rowsToOpenForLanding(['a b c'], ''), [false]);
});

test('the name links only when the line points to exactly one consult, and prefers the plain consult link', () => {
  assert.equal(consultForName(['hypoglycemia']), 0);
  assert.equal(consultForName(['sepsis/node/a', 'sepsis']), 1);
  assert.equal(consultForName(['hub/node/entry']), 0);
  assert.equal(consultForName([]), -1);
  assert.equal(consultForName(['stemi', 'dka']), -1);
});
