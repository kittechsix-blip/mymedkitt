import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitRoute } from '../src/components/list-route.ts';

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

test('-> and ⇒ separators round-trip exactly', () => {
  const a = 'A->B->C';
  assert.equal(rejoin(splitRoute(a)!), a);
  const b = 'A ⇒ B ⇒ C';
  const r = splitRoute(b)!;
  assert.equal(r.pieces.length, 3);
  assert.equal(rejoin(r), b);
});

test('2-piece rows now split', () => {
  const text = 'Risk Stratification → Management';
  const r = splitRoute(text)!;
  assert.deepEqual(r.pieces, ['Risk Stratification', 'Management']);
  assert.equal(rejoin(r), text);
});

test('long pieces are no longer rejected', () => {
  const text = `A → ${'x'.repeat(80)} → C`;
  assert.equal(rejoin(splitRoute(text)!), text);
});

test('empty piece is rejected', () => {
  assert.equal(splitRoute('A → → C'), null);
  assert.equal(splitRoute('→ B'), null);
  assert.equal(splitRoute('A →'), null);
});

test('text without an arrow is untouched', () => {
  assert.equal(splitRoute('A · B · C'), null);
  assert.equal(splitRoute('Just a sentence'), null);
  assert.equal(splitRoute(''), null);
});

test('no number markup in the module', async () => {
  const { readFileSync } = await import('node:fs');
  const src = readFileSync(new URL('../src/components/list-route.ts', import.meta.url), 'utf8');
  assert.ok(!/list-route__n\b|list-route__stop|ResizeObserver/.test(src));
  assert.ok(src.includes('list-route__seg') && src.includes('list-route__arrow'));
});
