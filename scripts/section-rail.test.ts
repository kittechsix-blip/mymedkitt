import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildSectionRail } from '../src/services/section-rail.ts';
import type { DecisionNode } from '../src/models/types.ts';

const n = (id: string, module: number): DecisionNode =>
  ({ id, type: 'info', module, title: `T ${id}`, body: '' }) as DecisionNode;

test('slots are sorted ascending by module number', () => {
  const r = buildSectionRail([n('c', 3), n('a', 1), n('b', 2), n('a2', 1)], ['A', 'B', 'C'], 'a', [])!;
  assert.deepEqual(r.slots.map(s => s.mod), [1, 2, 3]);
});

test('gaps keep the real numbers (1,2,3,4,6 -> five slots)', () => {
  const nodes = [n('a', 1), n('b', 2), n('c', 3), n('d', 4), n('f', 6)];
  const r = buildSectionRail(nodes, ['1', '2', '3', '4', '5', '6'], 'a', [])!;
  assert.deepEqual(r.slots.map(s => s.mod), [1, 2, 3, 4, 6]);
  assert.equal(r.slots[4].label, '6');
});

test('current module 0 or unknown node -> null', () => {
  assert.equal(buildSectionRail([n('z', 0), n('a', 1)], ['A'], 'z', []), null);
  assert.equal(buildSectionRail([n('a', 1)], ['A'], 'nope', []), null);
});

test('done comes only from answered nodes: a mid-consult landing leaves earlier slots todo', () => {
  const nodes = [n('a', 1), n('b', 2), n('c', 3)];
  const landing = buildSectionRail(nodes, ['A', 'B', 'C'], 'c', [])!;
  assert.deepEqual(landing.slots.map(s => s.state), ['todo', 'todo', 'now']);
  const walked = buildSectionRail(nodes, ['A', 'B', 'C'], 'c', ['a', 'b'])!;
  assert.deepEqual(walked.slots.map(s => s.state), ['done', 'done', 'now']);
});

test('answered module 0 nodes and unknown ids are ignored; current is never done', () => {
  const r = buildSectionRail([n('z', 0), n('a', 1), n('b', 2)], ['A', 'B'], 'b', ['z', 'ghost', 'b'])!;
  assert.deepEqual(r.slots.map(s => s.state), ['todo', 'now']);
});

test('an empty label in an aligned list is an empty string', () => {
  const r = buildSectionRail([n('a', 1), n('b', 2)], ['A', ''], 'a', [])!;
  assert.deepEqual(r.slots.map(s => s.label), ['A', '']);
});

test('labels not numbered like the sections are not shown (never a neighbour\'s name)', () => {
  const nodes = [n('z', 0), n('a', 1), n('b', 2)];
  // module-0 style list: label 0 = "Intro" would otherwise land on section 1
  assert.deepEqual(buildSectionRail(nodes, ['Intro', 'A', 'B'], 'a', [])!.slots.map(s => s.label), ['', '']);
  // leading blank entry
  assert.deepEqual(buildSectionRail([n('a', 1), n('b', 2)], ['', 'A', 'B'], 'b', [])!.slots.map(s => s.label), ['', '']);
  // too short
  assert.deepEqual(buildSectionRail([n('a', 1), n('b', 2)], ['A'], 'a', [])!.slots.map(s => s.label), ['', '']);
});

test('Back (answered removed) un-fills', () => {
  const nodes = [n('a', 1), n('b', 2)];
  assert.equal(buildSectionRail(nodes, ['A', 'B'], 'b', ['a'])!.slots[0].state, 'done');
  assert.equal(buildSectionRail(nodes, ['A', 'B'], 'a', [])!.slots[0].state, 'now');
  assert.equal(buildSectionRail(nodes, ['A', 'B'], 'b', [])!.slots[0].state, 'todo');
});
