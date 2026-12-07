// Home shelf model: Recent + Most used / Pinned. Compiled engine: docs/services/home-shelves.js.
// Run: node --test scripts/home-shelves.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildShelves, parseRecents, consultKeys, CONSULT_KEYS_SHOWN } from '../docs/services/home-shelves.js';

const rec = (id: string, categoryId = 'cardio') => ({ id, title: id.toUpperCase(), categoryId });
const used = (id: string, n: number) => ({ id, title: id.toUpperCase(), categoryId: 'neuro', n });

test('garbage or empty storage gives no shelves', () => {
  for (const raw of [null, undefined, 'x', 42, {}, [], [null, 1, { id: 3, title: 'a' }, { id: 'a' }]]) {
    assert.deepEqual(buildShelves(parseRecents(raw), [], []), []);
  }
});

test('parseRecents keeps valid entries, newest first, max 6', () => {
  const raw = Array.from({ length: 9 }, (_, i) => rec('c' + i));
  const out = parseRecents([null, ...raw]);
  assert.equal(out.length, 6);
  assert.equal(out[0].id, 'c0');
});

test('recents show even if also pinned or most used', () => {
  const shelves = buildShelves([rec('a'), rec('b')], [{ id: 'a', title: 'A' }], [used('b', 5)]);
  assert.deepEqual(shelves[0].keys.map(k => k.id), ['a', 'b']);
  assert.equal(shelves[0].keys[0].pinned, true);
  assert.equal(shelves[0].keys[1].pinned, false);
});

test('most used keeps rank order', () => {
  const [s] = buildShelves([], [], [used('x', 18), used('y', 1)]);
  assert.deepEqual(s.keys.map(k => k.id), ['x', 'y']);
});

test('pinned-not-ranked are appended pinned', () => {
  const [s] = buildShelves([], [{ id: 'x', title: 'X' }, { id: 'p', title: 'P' }], [used('x', 4)]);
  assert.deepEqual(s.keys.map(k => [k.id, k.pinned]), [['x', true], ['p', true]]);
});

test('pins with no ranked list still give one shelf', () => {
  const shelves = buildShelves([], [{ id: 'p', title: 'P' }], []);
  assert.equal(shelves.length, 1);
  assert.deepEqual(consultKeys(shelves), [{ id: 'p', title: 'P', pinned: true }]);
});

test('consultKeys skips entries with an empty title', () => {
  const keys = consultKeys(buildShelves([{ id: 'a', title: '' }, rec('b')], [], []));
  assert.deepEqual(keys.map(k => k.id), ['b']);
});

test('consultKeys: empty shelves give no keys; shown count is 6', () => {
  assert.deepEqual(consultKeys([]), []);
  assert.equal(CONSULT_KEYS_SHOWN, 6);
});

test('consultKeys: folds duplicates by id (pinned if any copy is) and puts pinned first, stable', () => {
  const shelves = buildShelves(
    [rec('a'), rec('b'), rec('c'), rec('d')],
    [{ id: 'd', title: 'D' }, { id: 'z', title: 'Z' }],
    [used('b', 9), used('e', 4), used('d', 3)],
  );
  const keys = consultKeys(shelves);
  assert.deepEqual(keys.map(k => k.id), ['d', 'z', 'a', 'b', 'c', 'e']);
  assert.deepEqual(keys.map(k => k.pinned), [true, true, false, false, false, false]);
  assert.equal(new Set(keys.map(k => k.id)).size, keys.length);
  assert.deepEqual(Object.keys(keys[0]).sort(), ['id', 'pinned', 'title']);
});

test('consultKeys: every title blank or whitespace gives no keys (Home shows no empty block)', () => {
  const keys = consultKeys(buildShelves([{ id: 'a', title: '' }, { id: 'b', title: '   ' }], [{ id: 'c', title: ' ' }], [{ id: 'd', title: '', categoryId: 'x', n: 2 }]));
  assert.deepEqual(keys, []);
});

test('consultKeys: a non-string title (corrupt storage) is skipped, not thrown on', () => {
  const keys = consultKeys(buildShelves([], [], [{ id: 'a', n: 3 } as any, { id: 'b', title: 42, n: 3 } as any, { id: 'c', title: 'C', n: 3 }]));
  assert.deepEqual(keys, [{ id: 'c', title: 'C', pinned: false }]);
});
