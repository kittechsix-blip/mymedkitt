// Home recents parser. Compiled engine: docs/services/home-shelves.js.
// Run: node --test scripts/home-shelves.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseRecents } from '../docs/services/home-shelves.js';

const rec = (id: string, categoryId = 'cardio') => ({ id, title: id.toUpperCase(), categoryId });

test('garbage or empty storage gives no recents', () => {
  for (const raw of [null, undefined, 'x', 42, {}, [], [null, 1, { id: 3, title: 'a' }, { id: 'a' }]]) {
    assert.deepEqual(parseRecents(raw), []);
  }
});

test('parseRecents keeps valid entries, newest first, max 6', () => {
  const raw = Array.from({ length: 9 }, (_, i) => rec('c' + i));
  const out = parseRecents([null, ...raw]);
  assert.equal(out.length, 6);
  assert.equal(out[0].id, 'c0');
});
