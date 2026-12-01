// Open consults: pure slot store (src/services/open-consults.ts, compiled to docs/).
// Run: node --test scripts/open-consults.test.ts
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { TreeEngine } from '../docs/services/tree-engine.js';
import {
  OPEN_CONSULTS_KEY, MAX_OPEN, STALE_MS, EXPIRE_MS, SLOT_COLOURS,
  listOpen, getSlot, createSlot, saveSlot, closeSlot, releaseSlot, findOtherFor, findLegacy, clearLegacy,
  isStale, isEmptySlot, formatAge, colourName, newSlotId, isClosed, rebaseStart,
} from '../docs/services/open-consults.js';

const store = new Map<string, string>();
(globalThis as any).localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => { store.set(k, String(v)); },
  removeItem: (k: string) => { store.delete(k); },
};

const T0 = Date.parse('2026-12-01T12:00:00Z');
const MIN = 60_000;
const HOUR = 60 * MIN;
beforeEach(() => store.clear());

const disp = (waitingOn = 'Q', lastQuestion: string | null = null, lastAnswer: string | null = null) =>
  ({ title: 'T', waitingOn, lastQuestion, lastAnswer });
const sess = (treeId: string, node: string, history: string[] = [], answers: Record<string, string> = {}) =>
  ({ treeId, currentNodeId: node, history, answers, startedAt: T0 });
const raw = () => JSON.parse(store.get(OPEN_CONSULTS_KEY)!);

/** A started slot: entry node n0, then one answer (so it is non-empty). */
function startAnswered(treeId: string, now = T0, node = 'n2') {
  const s = createSlot(treeId, now)!;
  saveSlot(s.id, sess(treeId, 'n0'), disp(), now);
  saveSlot(s.id, sess(treeId, node, ['n0'], { n0: 'Yes' }), disp(), now);
  return s;
}
/** A started slot still at its entry node (empty). */
function startEmpty(treeId: string, now = T0) {
  const s = createSlot(treeId, now)!;
  saveSlot(s.id, sess(treeId, 'n0'), disp(), now);
  return s;
}

test('a new slot is empty and unlisted; saving by id fills it', () => {
  const s = createSlot('dka', T0)!;
  assert.ok(isEmptySlot(getSlot(s.id, T0)!));
  assert.equal(listOpen(T0).length, 0);
  saveSlot(s.id, sess('dka', 'n0'), disp(), T0);
  assert.equal(getSlot(s.id, T0)!.startNodeId, 'n0');
  assert.ok(isEmptySlot(getSlot(s.id, T0)!)); // still at its start node
  saveSlot(s.id, sess('dka', 'n2', ['n0'], { n0: 'A' }), disp('W', 'Q0', 'A'), T0 + 1);
  assert.equal(listOpen(T0 + 1)[0].id, s.id);
  assert.equal(raw().v, 1);
});

test('empty means: no history, no answers AND still at the start node; a jump makes it non-empty', () => {
  const s = startEmpty('dka');
  saveSlot(s.id, sess('dka', 'n9'), disp(), T0 + 1); // jumped: history and answers cleared, but elsewhere
  assert.equal(isEmptySlot(getSlot(s.id, T0 + 1)!), false);
  assert.equal(listOpen(T0 + 1).length, 1);
  releaseSlot(s.id, T0 + 2);
  assert.ok(getSlot(s.id, T0 + 2)); // not discarded
  saveSlot(s.id, sess('dka', 'n0'), disp(), T0 + 3); // reset back to the start node
  releaseSlot(s.id, T0 + 4);
  assert.equal(getSlot(s.id, T0 + 4), null); // now empty and discarded
});

test('saveSlot refuses a session for a different consult than the stored slot', () => {
  const s = startAnswered('dka');
  assert.equal(saveSlot(s.id, sess('stroke', 'z2', ['z1'], { z1: 'Y' }), disp(), T0 + 1), false);
  const after = getSlot(s.id, T0 + 1)!;
  assert.equal(after.session.treeId, 'dka');
  assert.deepEqual(after.session.answers, { n0: 'Yes' });
});

test('two slots for the same consult stay separate; each is written only by its own id', () => {
  const a = startAnswered('dka', T0);
  const b = startEmpty('dka', T0 + 1);
  saveSlot(b.id, sess('dka', 'x2', ['x0'], { x0: 'No' }), disp(), T0 + 2);
  saveSlot(a.id, sess('dka', 'n3', ['n0', 'n2'], { n0: 'Yes', n2: 'Y' }), disp(), T0 + 3); // a is saved after b: b untouched
  assert.deepEqual(getSlot(b.id, T0 + 3)!.session.answers, { x0: 'No' });
  assert.equal(getSlot(a.id, T0 + 3)!.session.history.length, 2);
  assert.equal(findOtherFor('dka', b.id, T0 + 3)!.id, a.id);
  assert.equal(findOtherFor('dka', null, T0 + 3)!.id, a.id); // newest touched first
  assert.equal(findOtherFor('stroke', null, T0 + 3), null);
});

test('a missing slot is re-created under the same id on save (nothing silently dropped)', () => {
  const id = newSlotId(T0);
  assert.equal(getSlot(id, T0), null);
  assert.equal(saveSlot(id, sess('dka', 'n2', ['n0'], { n0: 'Yes' }), disp(), T0), true);
  assert.deepEqual(getSlot(id, T0)!.session.answers, { n0: 'Yes' });
  // a discarded-empty slot comes back the same way
  const e = startEmpty('stroke', T0);
  releaseSlot(e.id, T0);
  assert.equal(getSlot(e.id, T0), null);
  assert.equal(saveSlot(e.id, sess('stroke', 'z1', ['z0'], { z0: 'Y' }), disp(), T0 + 1), true);
  assert.equal(getSlot(e.id, T0 + 1)!.session.treeId, 'stroke');
});

test('a slot closed on purpose is not resurrected by a late save from another tab', () => {
  const s = startAnswered('dka');
  closeSlot(s.id, T0 + 1);
  assert.equal(getSlot(s.id, T0 + 1), null);
  assert.equal(saveSlot(s.id, sess('dka', 'n3', ['n0', 'n2'], { n0: 'Y', n2: 'Y' }), disp(), T0 + 2), false);
  assert.equal(getSlot(s.id, T0 + 2), null);
  assert.equal(listOpen(T0 + 2).length, 0);
  assert.ok(raw().closed.includes(s.id));
});

test('cap is six non-empty slots; empty slots do not count', () => {
  for (let i = 0; i < MAX_OPEN; i++) startAnswered(`t${i}`);
  assert.equal(listOpen(T0).length, 6);
  assert.equal(createSlot('t7', T0), null);
  const ids = listOpen(T0).map(s => s.id);
  closeSlot(ids[0], T0);
  const e = createSlot('t8', T0)!; // empty: allowed, and does not count
  assert.ok(e);
  assert.ok(createSlot('t9', T0)); // five non-empty + empties: still room
  assert.equal(listOpen(T0).length, 5);
});

test('colours: first unused in fixed order, reused after close, none red or green', () => {
  const ids = [0, 1, 2].map(i => startAnswered(`t${i}`).id);
  assert.deepEqual(listOpen(T0).map(s => colourName(s)).sort(), ['Blue', 'Gold', 'Purple']);
  closeSlot(ids[1], T0);
  const n = createSlot('tx', T0)!;
  assert.equal(SLOT_COLOURS[n.colour].name, 'Purple');
  assert.deepEqual(SLOT_COLOURS.map(c => c.name), ['Blue', 'Purple', 'Gold', 'Cyan', 'Slate', 'Magenta']);
  assert.deepEqual(SLOT_COLOURS.map(c => c.hex), ['#2563EB', '#7C3AED', '#CA8A04', '#0891B2', '#475569', '#C026D3']);
});

test('listOpen drops empty slots; releaseSlot discards an empty one only', () => {
  const e = startEmpty('dka');
  const f = startAnswered('stroke');
  assert.equal(listOpen(T0).length, 1);
  assert.equal(getSlot(e.id, T0), null); // pruned by the listing
  releaseSlot(f.id, T0);
  assert.ok(getSlot(f.id, T0)); // non-empty survives release
});

test('listOpen keeps the empty slot a screen holds (keepId) but prunes other empties', () => {
  const held = startEmpty('dka');
  const other = startEmpty('stroke');
  startAnswered('pe');
  assert.equal(listOpen(T0, held.id).length, 1);
  assert.ok(getSlot(held.id, T0));
  assert.equal(getSlot(other.id, T0), null);
});

test('touchedAt moves only when position or answers change', () => {
  const s = createSlot('dka', T0)!;
  saveSlot(s.id, sess('dka', 'n1'), disp(), T0 + 1 * MIN);
  assert.equal(getSlot(s.id, T0)!.touchedAt, T0 + 1 * MIN);
  saveSlot(s.id, sess('dka', 'n1'), disp('Different title only'), T0 + 5 * MIN);
  assert.equal(getSlot(s.id, T0)!.touchedAt, T0 + 1 * MIN);
  assert.equal(getSlot(s.id, T0)!.waitingOn, 'Different title only');
  saveSlot(s.id, sess('dka', 'n2', ['n1'], { n1: 'A' }), disp(), T0 + 6 * MIN);
  assert.equal(getSlot(s.id, T0)!.touchedAt, T0 + 6 * MIN);
  saveSlot(s.id, sess('dka', 'n2', ['n1'], { n1: 'B' }), disp(), T0 + 7 * MIN);
  assert.equal(getSlot(s.id, T0)!.touchedAt, T0 + 7 * MIN);
});

test('list order: fresh newest first, then stale newest first; stale flag at 12 h', () => {
  const a = startAnswered('a', T0);
  const b = startAnswered('b', T0 + 1 * MIN);
  const c = startAnswered('c', T0 + 2 * MIN);
  const now = T0 + STALE_MS + 90 * 1000;
  assert.deepEqual(listOpen(now).map(s => s.id), [c.id, b.id, a.id]);
  const l = listOpen(now);
  assert.equal(isStale(l[0], now), false);
  assert.equal(isStale(l[1], now), true);
  assert.equal(isStale(l[2], now), true);
  assert.equal(isStale(l[0], l[0].touchedAt + STALE_MS), false);
  assert.equal(isStale(l[0], l[0].touchedAt + STALE_MS + 1), true);
});

test('24 h expiry applies when listing only; a save never expires the slot it holds', () => {
  const a = startAnswered('a', T0);
  startAnswered('b', T0 + 2 * HOUR);
  assert.equal(listOpen(T0 + EXPIRE_MS).length, 2); // exactly 24 h: kept
  assert.equal(listOpen(T0 + EXPIRE_MS + 1).length, 1); // a gone, persisted
  assert.equal(raw().slots.length, 1);
  // a tab left open overnight: the slot expired in storage; the next answer re-creates it, fresh
  assert.equal(saveSlot(a.id, sess('a', 'n3', ['n0', 'n2'], { n0: 'Y', n2: 'Y' }), disp(), T0 + 30 * HOUR), true);
  assert.equal(getSlot(a.id, T0 + 30 * HOUR)!.touchedAt, T0 + 30 * HOUR);
  // and an old stored slot is not expired by a save on it
  const c = startAnswered('c', T0);
  saveSlot(c.id, sess('c', 'n2', ['n0'], { n0: 'Yes' }), disp('other'), T0 + 30 * HOUR);
  assert.ok(getSlot(c.id, T0 + 30 * HOUR));
});

test('legacy em-tree-session migrates to one marked slot; the old key is removed; the mark resumes once', () => {
  store.set('em-tree-session', JSON.stringify(sess('dka', 'n2', ['n0'], { n0: 'Yes' })));
  const l = listOpen(T0);
  assert.equal(l.length, 1);
  assert.equal(l[0].session.treeId, 'dka');
  assert.equal(l[0].title, '');
  assert.equal(store.has('em-tree-session'), false);
  assert.equal(l[0].legacy, true);
  assert.equal(findLegacy('stroke', T0), null);
  const m = findLegacy('dka', T0)!;
  assert.equal(m.id, l[0].id);
  clearLegacy(m.id, T0);
  assert.equal(findLegacy('dka', T0), null); // taken once
  assert.ok(getSlot(m.id, T0)); // and the slot itself stays
  store.set('em-tree-session', JSON.stringify(sess('stroke', 'z2', ['z1'], { z1: 'Y' })));
  assert.equal(listOpen(T0).length, 1); // not migrated twice
});

test('legacy garbage is dropped without a slot; the old key is still removed', () => {
  store.set('em-tree-session', '{"treeId":"dka"}');
  assert.equal(listOpen(T0).length, 0);
  assert.equal(store.has('em-tree-session'), false);
});

test('corrupt or wrong-version storage falls back to empty without throwing', () => {
  store.set(OPEN_CONSULTS_KEY, '{not json');
  assert.deepEqual(listOpen(T0), []);
  store.set(OPEN_CONSULTS_KEY, JSON.stringify({ v: 2, slots: [{ id: 'x' }] }));
  assert.deepEqual(listOpen(T0), []);
  store.set(OPEN_CONSULTS_KEY, JSON.stringify({ v: 1, slots: [{ id: 'bad' }, 5, null] }));
  assert.deepEqual(listOpen(T0), []);
  assert.ok(createSlot('dka', T0));
});

test('formatAge wording', () => {
  assert.equal(formatAge(0), 'less than 1 min');
  assert.equal(formatAge(59_999), 'less than 1 min');
  assert.equal(formatAge(60_000), '1 min');
  assert.equal(formatAge(59 * MIN), '59 min');
  assert.equal(formatAge(HOUR), '1 h');
  assert.equal(formatAge(HOUR + 5 * MIN), '1 h 5 min');
  assert.equal(formatAge(26 * HOUR), '26 h');
});

test('upsert colour: a free colour among non-empty slots, else the oldest slot\'s (a seventh is allowed, never dropped)', () => {
  const ids = [0, 1, 2, 3, 4, 5].map(i => startAnswered(`t${i}`, T0 + i * MIN).id);
  const empty = createSlot('tz', T0 + 10 * MIN); // an empty slot holding no non-empty colour: capped create is null at six
  assert.equal(empty, null);
  const seventh = newSlotId(T0 + 11 * MIN);
  assert.equal(saveSlot(seventh, sess('late', 'x2', ['x0'], { x0: 'Y' }), disp(), T0 + 11 * MIN), true);
  assert.equal(listOpen(T0 + 11 * MIN).length, 7);
  assert.equal(getSlot(seventh, T0)!.colour, getSlot(ids[0], T0)!.colour); // oldest touched
  closeSlot(ids[3], T0 + 12 * MIN); // frees one colour
  const eighth = newSlotId(T0 + 13 * MIN);
  saveSlot(eighth, sess('late2', 'y2', ['y0'], { y0: 'Y' }), disp(), T0 + 13 * MIN);
  assert.equal(getSlot(eighth, T0)!.colour, 3);
});

test('rebaseStart: a landing-node lookup stays empty; a moved slot with answers is untouched', () => {
  const s = createSlot('dka', T0)!;
  saveSlot(s.id, sess('dka', 'entry'), disp(), T0);
  saveSlot(s.id, sess('dka', 'landing'), disp(), T0 + 1); // deep-link jump: looks non-empty
  assert.equal(isEmptySlot(getSlot(s.id, T0)!), false);
  rebaseStart(s.id, T0 + 2);
  assert.equal(isEmptySlot(getSlot(s.id, T0)!), true);
  assert.equal(listOpen(T0 + 3).length, 0);
  const t = startAnswered('stroke');
  rebaseStart(t.id, T0);
  assert.equal(isEmptySlot(getSlot(t.id, T0)!), false);
});

test('isClosed reports a slot closed on purpose, not one merely discarded', () => {
  const a = startAnswered('dka'); const b = startEmpty('stroke');
  closeSlot(a.id, T0); releaseSlot(b.id, T0);
  assert.equal(isClosed(a.id, T0), true);
  assert.equal(isClosed(b.id, T0), false);
});

test('engine: a saved node that no longer exists drops the slot and takes a new one through the capped path', () => {
  const node = { id: 'n0', title: 'T', type: 'info', body: '', module: 1 } as any;
  const gone = createSlot('dka', T0)!;
  saveSlot(gone.id, sess('dka', 'gone-node', ['n0'], { n0: 'Y' }), disp(), T0);
  const e1 = new TreeEngine([node]);
  e1.bindSlot(gone.id);
  assert.equal(e1.restoreSession('dka'), null);
  assert.notEqual(e1.getSlotId(), gone.id);
  assert.ok(e1.getSlotId());
  assert.equal(getSlot(gone.id, T0), null);
  assert.equal(isClosed(gone.id, T0), true);
  // six other slots are open: nothing is free for the replacement (no bypass of the cap)
  store.clear();
  for (let i = 0; i < MAX_OPEN; i++) startAnswered(`o${i}`);
  const g2 = newSlotId(T0 + 1);
  saveSlot(g2, sess('dka', 'gone-node', ['n0'], { n0: 'Y' }), disp(), T0 + 1); // upsert makes a seventh
  const e2 = new TreeEngine([node]);
  e2.bindSlot(g2);
  assert.equal(e2.restoreSession('dka'), null);
  assert.equal(e2.getSlotId(), null);
});
