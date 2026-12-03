// A node-route landing must never erase a session's answers or history (landOnNode), while the
// Steps Summary jump (jumpToNode) still resets. Compiled engine: docs/services/*.js.
// Run: node --test scripts/landing-keeps-answers.test.ts
// LAND_MODE=jump re-runs the landing tests against the old destructive call (proves they go red).
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { TreeEngine } from '../docs/services/tree-engine.js';
import { ConsultFlowController } from '../docs/services/consult-flow-controller.js';
import { MAX_OPEN, createSlot, saveSlot, getSlot, findOtherFor, listOpen } from '../docs/services/open-consults.js';

const store = new Map<string, string>();
(globalThis as any).localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => { store.set(k, String(v)); },
  removeItem: (k: string) => { store.delete(k); },
};
beforeEach(() => store.clear());

const NOW = Date.parse('2026-12-03T12:00:00Z');
const q = (id: string, next: string): any => ({
  id, module: 1, type: 'question', title: id, body: id,
  options: [{ label: 'Yes', next }, { label: 'No', next }],
});
const NODES: any[] = [q('a', 'b'), q('b', 'c'), q('c', 'd'), q('d', 'e'), { id: 'e', module: 2, type: 'result', title: 'e', body: 'e' }, q('x', 'e')];

function land(ctl: ConsultFlowController, id: string) {
  return process.env.LAND_MODE === 'jump' ? ctl.jumpToNode(id) : ctl.landOnNode(id);
}
/** An in-progress slot for `dka`: answered a, b; now on c. */
function seed() {
  const slot = createSlot('dka', NOW)!;
  const ctl = new ConsultFlowController(NODES, 'DKA');
  ctl.getEngine().bindSlot(slot.id);
  ctl.startConsult('dka', 'a');
  ctl.selectOption(0); ctl.selectOption(1);
  return { slot, ctl };
}
const stored = (id: string) => getSlot(id, NOW)!.session;

test('six open (createSlot null, findOtherFor returns the slot): landing keeps answers and history', () => {
  const { slot } = seed();
  for (let i = 0; i < MAX_OPEN - 1; i++) {
    const s = createSlot(`other${i}`, NOW)!;
    saveSlot(s.id, { treeId: `other${i}`, currentNodeId: 'n1', history: ['n0'], answers: { n0: 'Y' }, startedAt: NOW }, { title: 't', waitingOn: '', lastQuestion: null, lastAnswer: null }, NOW);
  }
  assert.equal(listOpen(NOW).length, MAX_OPEN);
  assert.equal(createSlot('dka', NOW), null);
  const found = findOtherFor('dka', null, NOW)!;
  assert.equal(found.id, slot.id);
  const ctl = new ConsultFlowController(NODES, 'DKA');
  ctl.getEngine().bindSlot(found.id);
  assert.ok(ctl.restoreSession('dka'));
  land(ctl, 'x');
  const s = stored(found.id);
  assert.deepEqual(s.answers, { a: 'Yes', b: 'No' });
  assert.deepEqual(s.history.slice(0, 2), ['a', 'b']);
  assert.equal(s.currentNodeId, 'x');
});

test('in-consult node route re-using the slot keeps answers; Back returns to where the clinician was, then walks the old path', () => {
  const { slot, ctl } = seed();
  land(ctl, 'e');
  assert.deepEqual(stored(slot.id).answers, { a: 'Yes', b: 'No' });
  assert.equal(ctl.getCurrentNode()!.id, 'e');
  assert.equal(ctl.getCardStack().length, ctl.getEngine().getSession()!.history.length);
  assert.equal(ctl.getEngine().getAnswerHistory().length, 2); // pills still show
  ctl.goBack();
  assert.equal(ctl.getCurrentNode()!.id, 'c');
  ctl.goBack();
  assert.equal(ctl.getCurrentNode()!.id, 'b');
  assert.equal(stored(slot.id).answers.a, 'Yes');
  assert.equal(ctl.getCardStack().length, ctl.getEngine().getSession()!.history.length);
});

test('landing then answering continues from the landed card without corrupting the record', () => {
  const { slot, ctl } = seed();
  land(ctl, 'x');
  ctl.selectOption(0);
  const s = stored(slot.id);
  assert.equal(s.answers.x, 'Yes');
  assert.equal(s.answers.a, 'Yes');
  assert.equal(s.currentNodeId, 'e');
  assert.equal(new Set(s.history).size, s.history.length);
});

test('landing on a card already on the answered path does not duplicate it and keeps its answer, even through Back', () => {
  const { slot, ctl } = seed();
  land(ctl, 'a');
  const s = stored(slot.id);
  assert.equal(s.history.filter((h) => h === 'a').length, 1);
  assert.deepEqual(s.answers, { a: 'Yes', b: 'No' });
  assert.equal(s.currentNodeId, 'a');
  ctl.goBack(); // pops the card the clinician left, never a's own answer
  assert.equal(stored(slot.id).answers.a, 'Yes');
  assert.equal(ctl.getCardStack().length, ctl.getEngine().getSession()!.history.length);
});

test('landing on the current card is a no-op', () => {
  const { slot, ctl } = seed();
  const before = JSON.stringify(stored(slot.id));
  land(ctl, 'c');
  assert.equal(JSON.stringify(stored(slot.id)), before);
});

test('a fresh slot (nothing answered) lands exactly as before', () => {
  const slot = createSlot('dka', NOW)!;
  const ctl = new ConsultFlowController(NODES, 'DKA');
  ctl.getEngine().bindSlot(slot.id);
  ctl.startConsult('dka', 'a');
  ctl.landOnNode('d');
  const s = stored(slot.id);
  assert.deepEqual(s.history, []);
  assert.deepEqual(s.answers, {});
  assert.equal(s.currentNodeId, 'd');
});

test('Restart still clears everything after a landing', () => {
  const { slot, ctl } = seed();
  land(ctl, 'x');
  ctl.reset('a');
  const s = stored(slot.id);
  assert.deepEqual(s.answers, {});
  assert.deepEqual(s.history, []);
  assert.equal(s.currentNodeId, 'a');
});

test('Steps Summary jump (jumpToNode) is unchanged: it still resets history and answers', () => {
  const { slot, ctl } = seed();
  ctl.jumpToNode('e');
  const s = stored(slot.id);
  assert.deepEqual(s.answers, {});
  assert.deepEqual(s.history, []);
  assert.equal(s.currentNodeId, 'e');
});

test('reload keeps a landing (restore rebuilds the same stack)', () => {
  const { slot, ctl } = seed();
  land(ctl, 'x');
  const again = new ConsultFlowController(NODES, 'DKA');
  again.getEngine().bindSlot(slot.id);
  assert.ok(again.restoreSession('dka'));
  assert.equal(again.getCurrentNode()!.id, 'x');
  assert.equal(again.getCardStack().length, again.getEngine().getSession()!.history.length);
});

test('an answer withdrawn with Back does not come back as an answered step after a landing', () => {
  const { slot, ctl } = seed(); // answered a, b; on c
  ctl.goBack(); // on b again: its answer is withdrawn (the value lingers until the next step)
  assert.equal(ctl.getCurrentNode()!.id, 'b');
  land(ctl, 'x');
  const s = stored(slot.id);
  assert.deepEqual(s.answers, { a: 'Yes' });
  assert.deepEqual(s.history, ['a', 'b']);
  assert.deepEqual(ctl.getEngine().getAnswerHistory().map((h) => h.nodeId), ['a']);
  const row = getSlot(slot.id, NOW)!;
  assert.equal(row.lastQuestion, 'a'); // the Home row never reads "b: No"
  assert.equal(row.lastAnswer, 'Yes');
  const live = ctl.getCardStack().map((c) => [c.nodeId, c.selectedLabel]);
  const again = new ConsultFlowController(NODES, 'DKA');
  again.getEngine().bindSlot(slot.id);
  assert.ok(again.restoreSession('dka'));
  assert.deepEqual(again.getCardStack().map((c) => [c.nodeId, c.selectedLabel]), live); // same stack before and after reload
  assert.deepEqual(live, [['a', 'Yes'], ['b', undefined]]);
});
