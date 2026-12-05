// Forward memory in the consult controller: after stepping back, Next re-applies the exact answer given before.
// Compiled engine: docs/services/*.js (run `bunx tsc --skipLibCheck --noUnusedLocals false` first).
// Run: node --test scripts/consult-forward.test.ts
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { ConsultFlowController } from '../docs/services/consult-flow-controller.js';
import { createSlot } from '../docs/services/open-consults.js';

const store = new Map<string, string>();
(globalThis as any).localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => { store.set(k, String(v)); },
  removeItem: (k: string) => { store.delete(k); },
};
beforeEach(() => store.clear());

const q = (id: string, next: string): any => ({
  id, module: 1, type: 'question', title: id, body: id,
  options: [{ label: 'Yes', next }, { label: 'No', next }],
});
const skip = (id: string, next: string): any => ({ id, module: 1, type: 'info', title: id, body: id, next, skippable: true });
const input = (id: string, next: string): any => ({
  id, module: 1, type: 'input', title: id, body: id, next,
  inputs: [{ id: 'f', label: 'f', type: 'checkbox', options: ['x', 'y'] }],
});
const NODES: any[] = [
  q('a', 'b'), q('b', 'c'), q('c', 'd'), q('d', 'e'),
  { id: 'e', module: 2, type: 'result', title: 'e', body: 'e' },
  q('s0', 's1'), skip('s1', 's2'), skip('s2', 's3'), q('s3', 'e'),
  q('i0', 'i1'), input('i1', 'i2'), q('i2', 'e'),
];

function fresh(entry = 'a') {
  const ctl = new ConsultFlowController(NODES, 'T');
  ctl.startConsult('t', entry);
  return ctl;
}
const cur = (c: ConsultFlowController) => c.getCurrentNode()?.id;
const answers = (c: ConsultFlowController) => JSON.parse(JSON.stringify(c.getEngine().getSession()!.answers));

test('answer a=Yes, b=No, back twice: redo Yes, then redo No lands on c', () => {
  const c = fresh();
  c.selectOption(0); c.selectOption(1);
  assert.equal(cur(c), 'c');
  c.goBack(); c.goBack();
  assert.equal(cur(c), 'a');
  assert.deepEqual(c.forwardState(), { kind: 'redo', optionIndex: 0, label: 'Yes' });
  assert.equal(c.redo()?.id, 'b');
  assert.deepEqual(c.forwardState(), { kind: 'redo', optionIndex: 1, label: 'No' });
  assert.equal(c.redo()?.id, 'c');
  assert.deepEqual(c.forwardState(), { kind: 'blocked', reason: 'choose' });
  assert.equal(c.redo(), null);
  assert.deepEqual(answers(c), { a: 'Yes', b: 'No' });
});

test('choosing a different option after going back empties the memory', () => {
  const c = fresh();
  c.selectOption(0); c.selectOption(1);
  c.goBack(); c.goBack();
  c.selectOption(1); // a=No instead of Yes
  assert.equal(cur(c), 'b');
  assert.equal(c.peekForward(), null);
  assert.deepEqual(c.forwardState(), { kind: 'blocked', reason: 'choose' });
});

test('reset, jumpToNode, landOnNode and restoreSnapshot each empty the memory (and would fail without the clear)', () => {
  // After a back step the memory owns a step for node 'b' (the card the clinician is on), so peek() alone could not tell a clear from a mismatch.
  const back = () => {
    const c = new ConsultFlowController(NODES, 'T');
    c.getEngine().bindSlot(createSlot('t', Date.parse('2026-12-03T12:00:00Z'))!.id);
    c.startConsult('t', 'a');
    c.selectOption(0); c.selectOption(1); c.goBack(); // on b, remembered: b=No
    assert.equal(cur(c), 'b');
    assert.equal(c.forwardSize, 1);
    return c;
  };
  let c = back(); c.reset('b'); assert.equal(cur(c), 'b'); assert.equal(c.forwardSize, 0);
  c = back(); c.jumpToNode('b'); assert.equal(cur(c), 'b'); assert.equal(c.forwardSize, 0);
  c = back(); c.landOnNode('b'); assert.equal(cur(c), 'b'); assert.equal(c.forwardSize, 0);
  c = back();
  const snap = c.snapshotSession()!;
  assert.ok(c.restoreSnapshot('t', snap));
  assert.equal(c.forwardSize, 0);
  c = back(); c.startConsult('t', 'b'); assert.equal(c.forwardSize, 0);
});

test('a critical info card is not passed by Next until Continue was tapped on it; warning and ordinary cards continue', () => {
  const nodes: any[] = [
    q('a', 'sf'),
    { id: 'sf', module: 1, type: 'info', title: 'sf', body: 'sf', next: 'w', safetyLevel: 'critical' }, // NOT skippable
    { id: 'w', module: 1, type: 'info', title: 'w', body: 'w', next: 'o', safetyLevel: 'warning' },
    { id: 'o', module: 1, type: 'info', title: 'o', body: 'o', next: 'e' },
    { id: 'e', module: 2, type: 'result', title: 'e', body: 'e' },
  ];
  const c = new ConsultFlowController(nodes, 'T');
  c.startConsult('t', 'a');
  c.selectOption(0);
  assert.equal(cur(c), 'sf');
  assert.deepEqual(c.forwardState(), { kind: 'blocked', reason: 'acknowledge' });
  assert.equal(c.redo(), null, 'Next does nothing on a critical card');
  c.continueToNext();
  assert.equal(cur(c), 'w');
  assert.deepEqual(c.forwardState(), { kind: 'continue' }, 'warning-level card is not held');
  c.continueToNext();
  assert.equal(cur(c), 'o');
  assert.deepEqual(c.forwardState(), { kind: 'continue' }, 'ordinary info card is not held');
  c.goBack(); c.goBack();
  assert.equal(cur(c), 'sf');
  assert.deepEqual(c.forwardState(), { kind: 'continue' }, 'after Continue was tapped and the clinician stepped back, forward works again');
});

test('an auto-skipped info card in the path redoes cleanly', () => {
  const c = fresh('s0');
  c.selectOption(0); // s0 -> s1, s2 auto-skipped -> s3
  assert.equal(cur(c), 's3');
  c.goBack(); c.goBack(); c.goBack();
  assert.equal(cur(c), 's0');
  assert.deepEqual(c.forwardState(), { kind: 'redo', optionIndex: 0, label: 'Yes' });
  assert.equal(c.redo()?.id, 's3', 'one redo walks through both skipped cards');
  assert.equal(c.peekForward(), null);
  assert.equal(c.getCardStack().length, 3);
});

test('an input card asks for confirmation after going back; Continue with the same values keeps later steps', () => {
  const c = fresh('i0');
  c.selectOption(0);
  c.continueWithInput(['x', 'y']);
  c.selectOption(1); // i2 = No
  assert.equal(cur(c), 'e');
  const original = answers(c);
  c.goBack(); c.goBack(); // back on i1
  assert.equal(cur(c), 'i1');
  assert.deepEqual(c.forwardState(), { kind: 'blocked', reason: 'confirm-input' });
  assert.equal(c.redo(), null);
  c.continueWithInput(['y', 'x']);
  assert.equal(cur(c), 'i2');
  assert.deepEqual(c.forwardState(), { kind: 'redo', optionIndex: 1, label: 'No' });
  c.redo();
  assert.equal(cur(c), 'e');
  assert.equal(answers(c).i0, original.i0);
  assert.equal(answers(c).i2, original.i2);
});

test('redo reproduces the session answers of the original walk', () => {
  const c = fresh();
  c.selectOption(0); c.selectOption(1); c.selectOption(0);
  const original = answers(c);
  c.goBack(); c.goBack(); c.goBack();
  c.redo(); c.redo(); c.redo();
  assert.deepEqual(answers(c), original);
  assert.equal(cur(c), 'd');
});
