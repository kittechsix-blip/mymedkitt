/**
 * Gate for the Home search waiting state. A search must never rank or navigate on a partially built
 * index (two lazy files + the question index), and an Enter pressed meanwhile is carried out once,
 * on the final ranking. Pure logic only (src/services/search-ready.ts): no browser needed.
 * The wiring (search-service.ts settles/builds, dashboard.ts waits) is covered by the browser matrix
 * recorded with the fix, not here.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSearchReadiness, createPendingEnter } from '../src/services/search-ready.ts';

test('not ready until both files are final AND the question index is built', () => {
  const r = createSearchReadiness();
  assert.equal(r.isReady(), false);
  r.settle('node');
  assert.equal(r.isReady(), false);
  r.settle('answer');
  assert.equal(r.filesSettled(), true);
  assert.equal(r.isReady(), false, 'files alone are not enough: the question index is built after them');
  r.built();
  assert.equal(r.isReady(), true);
});

test('a built index without both files settled is not ready', () => {
  const r = createSearchReadiness();
  r.settle('node');
  r.built();
  assert.equal(r.isReady(), false);
});

test('waiting callbacks fire once, only when ready; immediately if already ready', () => {
  const r = createSearchReadiness();
  let n = 0;
  r.onReady(() => n++);
  r.settle('node'); r.settle('answer');
  assert.equal(n, 0);
  r.built();
  assert.equal(n, 1);
  r.built();
  assert.equal(n, 1, 'fires once');
  r.onReady(() => n++);
  assert.equal(n, 2, 'already ready: runs at once');
});

test('a cancelled wait never fires; new data after a build makes it not ready again', () => {
  const r = createSearchReadiness();
  let n = 0;
  const cancel = r.onReady(() => n++);
  cancel();
  r.settle('node'); r.settle('answer'); r.built();
  assert.equal(n, 0);
  r.invalidate();
  assert.equal(r.isReady(), false);
});

test('a failed file counts as final (search must not wait forever offline)', () => {
  const r = createSearchReadiness();
  r.settle('node'); r.settle('answer'); // both failed: settled all the same
  r.built();
  assert.equal(r.isReady(), true);
});

test('Enter pressed early is carried out once, for the same text, while still on Home', () => {
  const e = createPendingEnter();
  e.remember('k 6.8 what do i give');
  assert.equal(e.isPending(), true);
  assert.equal(e.take('k 6.8 what do i give', true), true);
  assert.equal(e.take('k 6.8 what do i give', true), false, 'never twice');
});

test('Enter is dropped when the text changed or the user left Home', () => {
  const a = createPendingEnter();
  a.remember('dka');
  assert.equal(a.take('dka fluids', true), false);
  assert.equal(a.isPending(), false);
  const b = createPendingEnter();
  b.remember('dka');
  assert.equal(b.take('dka', false), false);
  const c = createPendingEnter();
  c.remember('dka');
  c.drop();
  assert.equal(c.take('dka', true), false);
});

test('no Enter pending means nothing is carried out', () => {
  assert.equal(createPendingEnter().take('anything', true), false);
});
