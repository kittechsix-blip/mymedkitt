// Home shelf model: Recent + Most used / Pinned. Compiled engine: docs/services/home-shelves.js.
// Run: node --test scripts/home-shelves.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildShelves, parseRecents } from '../docs/services/home-shelves.js';

const spec = (id: string) => ({ cardio: 'Cardiology', neuro: 'Neurology' } as Record<string, string>)[id] ?? '';
const rec = (id: string, categoryId = 'cardio') => ({ id, title: id.toUpperCase(), categoryId });
const used = (id: string, n: number) => ({ id, title: id.toUpperCase(), categoryId: 'neuro', n });

test('garbage or empty storage gives no shelves', () => {
  for (const raw of [null, undefined, 'x', 42, {}, [], [null, 1, { id: 3, title: 'a' }, { id: 'a' }]]) {
    assert.deepEqual(buildShelves(parseRecents(raw), [], [], spec), []);
  }
});

test('parseRecents keeps valid entries, newest first, max 6', () => {
  const raw = Array.from({ length: 9 }, (_, i) => rec('c' + i));
  const out = parseRecents([null, ...raw]);
  assert.equal(out.length, 6);
  assert.equal(out[0].id, 'c0');
});

test('recents show even if also pinned or most used', () => {
  const shelves = buildShelves([rec('a'), rec('b')], [{ id: 'a', title: 'A' }], [used('b', 5)], spec);
  assert.equal(shelves[0].kind, 'recent');
  assert.deepEqual(shelves[0].keys.map(k => k.id), ['a', 'b']);
  assert.equal(shelves[0].keys[0].pinned, true);
  assert.equal(shelves[0].keys[1].pinned, false);
});

test('most used keeps order with opens plates', () => {
  const [s] = buildShelves([], [], [used('x', 18), used('y', 1)], spec);
  assert.equal(s.label, 'Most used');
  assert.deepEqual(s.keys.map(k => [k.id, k.plate]), [['x', '18 opens'], ['y', '1 open']]);
});

test('pinned-not-ranked are appended starred with empty plate', () => {
  const [s] = buildShelves([], [{ id: 'x', title: 'X' }, { id: 'p', title: 'P' }], [used('x', 4)], spec);
  assert.deepEqual(s.keys.map(k => [k.id, k.pinned, k.plate]), [['x', true, '4 opens'], ['p', true, '']]);
});

test('no ranked list but pins gives a Pinned shelf', () => {
  const shelves = buildShelves([], [{ id: 'p', title: 'P' }], [], spec);
  assert.equal(shelves.length, 1);
  assert.equal(shelves[0].label, 'Pinned');
  assert.equal(shelves[0].kind, 'used');
});

test('recent plate is the specialty name; unknown gives empty', () => {
  const [s] = buildShelves([rec('a', 'cardio'), rec('b', 'nope')], [], [], spec);
  assert.deepEqual(s.keys.map(k => k.plate), ['Cardiology', '']);
});
