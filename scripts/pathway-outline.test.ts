import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildOutline } from '../src/services/pathway-outline.ts';
import type { DecisionNode } from '../src/models/types.ts';

const n = (id: string, module: number, extra: Partial<DecisionNode> = {}): DecisionNode =>
  ({ id, type: 'info', module, title: `T ${id}`, body: '', ...extra }) as DecisionNode;

test('groups consecutive nodes by module and starts a new section when the module changes', () => {
  const out = buildOutline([n('a', 1), n('b', 1), n('c', 2), n('d', 1)], ['One', 'Two']);
  assert.deepEqual(out.map(s => [s.module, s.items.map(i => i.id)]), [[1, ['a', 'b']], [2, ['c']], [1, ['d']]]);
});

test('label comes from moduleLabels[module - 1]; missing labels are null', () => {
  const out = buildOutline([n('a', 1), n('b', 2), n('c', 3), n('d', 0)], ['One', 'Two']);
  assert.deepEqual(out.map(s => s.label), ['One', 'Two', null, null]);
});

test('module defaults to 0 when absent', () => {
  const node = { id: 'x', type: 'info', title: 'X', body: '' } as unknown as DecisionNode;
  assert.equal(buildOutline([node], ['One'])[0].module, 0);
});

test('summary is null when absent or empty, kept verbatim when present', () => {
  const out = buildOutline([n('a', 1), n('b', 1, { summary: '' }), n('c', 1, { summary: 'Give **X** now.' })], []);
  assert.deepEqual(out[0].items.map(i => i.summary), [null, null, 'Give **X** now.']);
});

test('title falls back to the id', () => {
  const out = buildOutline([n('a', 1, { title: '' })], []);
  assert.equal(out[0].items[0].title, 'a');
});

test('safety maps critical and warning, anything else is null', () => {
  const out = buildOutline([n('a', 1, { safetyLevel: 'critical' }), n('b', 1, { safetyLevel: 'warning' }), n('c', 1)], []);
  assert.deepEqual(out[0].items.map(i => i.safety), ['critical', 'warning', null]);
});

test('node order is preserved and nothing is dropped', () => {
  const nodes = ['q', 'w', 'e', 'r'].map((id, i) => n(id, i % 2 ? 2 : 1));
  const flat = buildOutline(nodes, []).flatMap(s => s.items.map(i => i.id));
  assert.deepEqual(flat, ['q', 'w', 'e', 'r']);
});

test('a real consult (Brugada): every node appears once, in order', async () => {
  const { BRUGADA_SYNDROME_NODES } = await import('../src/data/trees/brugada-syndrome.ts');
  const out = buildOutline(BRUGADA_SYNDROME_NODES, []);
  assert.deepEqual(out.flatMap(s => s.items.map(i => i.id)), BRUGADA_SYNDROME_NODES.map((x: DecisionNode) => x.id));
});

test('kind maps question and result, everything else is info', () => {
  const out = buildOutline([
    n('a', 1, { type: 'question' }), n('b', 1, { type: 'result' }),
    n('c', 1, { type: 'info' }), n('d', 1, { type: 'input' }),
  ], []);
  assert.deepEqual(out[0].items.map(i => i.kind), ['question', 'result', 'info', 'info']);
});
