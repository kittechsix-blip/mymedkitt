import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitRoute, MAX_PIECE } from '../src/components/list-route.ts';

function rejoin(r: { pieces: string[]; seps: string[] }): string {
  return r.pieces.map((p, i) => p + (r.seps[i] ?? '')).join('');
}

test('4-piece arrow chain splits and re-joins exactly', () => {
  const text = 'Stability → Rate Control → Refractory → Anticoagulation';
  const r = splitRoute(text)!;
  assert.deepEqual(r.pieces, ['Stability', 'Rate Control', 'Refractory', 'Anticoagulation']);
  assert.equal(r.seps.length, 3);
  assert.equal(rejoin(r), text);
});

test('-> and ⇒ separators', () => {
  const a = 'A->B->C';
  assert.equal(rejoin(splitRoute(a)!), a);
  const b = 'A ⇒ B ⇒ C';
  const r = splitRoute(b)!;
  assert.equal(r.pieces.length, 3);
  assert.equal(rejoin(r), b);
});

test('declines when not a 3+ piece route', () => {
  assert.equal(splitRoute('Risk Stratification → Management'), null);
  assert.equal(splitRoute('A · B · C'), null);
  assert.equal(splitRoute(''), null);
});

test('declines on long or empty pieces', () => {
  assert.equal(splitRoute(`A → ${'x'.repeat(MAX_PIECE + 1)} → C`), null);
  assert.notEqual(splitRoute(`A → ${'x'.repeat(MAX_PIECE)} → C`), null);
  assert.equal(splitRoute('A → → C'), null);
});
