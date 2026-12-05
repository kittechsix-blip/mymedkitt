import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ForwardMemory, forwardStateFor, sameStep } from '../src/services/forward-steps.ts';
import type { ForwardStep } from '../src/services/forward-steps.ts';

const opt = (nodeId: string, optionIndex: number, label: string): ForwardStep => ({ nodeId, kind: 'option', optionIndex, label });
const cont = (nodeId: string): ForwardStep => ({ nodeId, kind: 'continue' });
const inp = (nodeId: string, values: string[]): ForwardStep => ({ nodeId, kind: 'input', values });

test('peek returns the top only when it belongs to the current node', () => {
  const m = new ForwardMemory();
  assert.equal(m.peek('a'), null);
  m.push(opt('a', 0, 'Yes'));
  assert.deepEqual(m.peek('a'), opt('a', 0, 'Yes'));
  assert.equal(m.peek('b'), null);
  assert.equal(m.peek(null), null);
});

test('recordAdvance: the same option pops, a different option clears everything', () => {
  const m = new ForwardMemory();
  m.push(opt('b', 1, 'No')); m.push(opt('a', 0, 'Yes'));
  m.recordAdvance(opt('a', 0, 'Yes'), [], 'b');
  assert.equal(m.size, 1);
  assert.deepEqual(m.peek('b'), opt('b', 1, 'No'));
  const n = new ForwardMemory();
  n.push(opt('b', 1, 'No')); n.push(opt('a', 0, 'Yes'));
  n.recordAdvance(opt('a', 1, 'No'), [], 'x');
  assert.equal(n.size, 0);
  const l = new ForwardMemory();
  l.push(opt('a', 0, 'Yes'));
  l.recordAdvance(opt('a', 0, 'Maybe'), [], 'b');
  assert.equal(l.size, 0, 'same index, different label is a different step');
});

test('recordAdvance with auto-skipped cards pops the matching continue steps', () => {
  const m = new ForwardMemory();
  m.push(opt('c', 0, 'Yes')); m.push(cont('s2')); m.push(cont('s1')); m.push(opt('a', 0, 'Yes'));
  m.recordAdvance(opt('a', 0, 'Yes'), ['s1', 's2'], 'c');
  assert.equal(m.size, 1);
  assert.ok(m.peek('c'));
  const bad = new ForwardMemory();
  bad.push(cont('other')); bad.push(opt('a', 0, 'Yes'));
  bad.recordAdvance(opt('a', 0, 'Yes'), ['s1'], 'c');
  assert.equal(bad.size, 0);
});

test('recordAdvance clears a leftover top that is not the new current node', () => {
  const m = new ForwardMemory();
  m.push(opt('z', 0, 'Yes')); m.push(opt('a', 0, 'Yes'));
  m.recordAdvance(opt('a', 0, 'Yes'), [], 'b');
  assert.equal(m.size, 0);
});

test('input values compare as a set: order is irrelevant, different values differ', () => {
  assert.ok(sameStep(inp('i', ['x', 'y']), inp('i', ['y', 'x'])));
  assert.ok(!sameStep(inp('i', ['x']), inp('i', ['x', 'y'])));
  assert.ok(!sameStep(inp('i', ['x', 'y']), inp('i', ['x', 'z'])));
  const m = new ForwardMemory();
  m.push(opt('n', 0, 'Yes')); m.push(inp('i', ['x', 'y']));
  m.recordAdvance(inp('i', ['y', 'x']), [], 'n');
  assert.equal(m.size, 1);
  const k = new ForwardMemory();
  k.push(opt('n', 0, 'Yes')); k.push(inp('i', ['x', 'y']));
  k.recordAdvance(inp('i', ['x', 'z']), [], 'n');
  assert.equal(k.size, 0);
});

test('forwardStateFor covers every branch', () => {
  const q = { type: 'question', options: [{ label: 'Yes' }, { label: 'No' }] };
  assert.deepEqual(forwardStateFor(q, opt('q', 1, 'No')), { kind: 'redo', optionIndex: 1, label: 'No' });
  assert.deepEqual(forwardStateFor(q, null), { kind: 'blocked', reason: 'choose' });
  assert.deepEqual(forwardStateFor(q, opt('q', 1, 'Nope')), { kind: 'blocked', reason: 'choose' }, 'stale label never redoes');
  assert.deepEqual(forwardStateFor(q, opt('q', 5, 'No')), { kind: 'blocked', reason: 'choose' });
  const infoWithOptions = { type: 'info', next: 'n', options: [{ label: 'A' }] };
  assert.deepEqual(forwardStateFor(infoWithOptions, null), { kind: 'blocked', reason: 'choose' });
  assert.deepEqual(forwardStateFor({ type: 'info', next: 'n' }, cont('i')), { kind: 'continue' });
  assert.deepEqual(forwardStateFor({ type: 'info', next: 'n' }, null), { kind: 'continue' });
  assert.deepEqual(forwardStateFor({ type: 'input', next: 'n' }, inp('i', ['x'])), { kind: 'blocked', reason: 'confirm-input' });
  assert.deepEqual(forwardStateFor({ type: 'result' }, null), { kind: 'blocked', reason: 'end' });
  assert.deepEqual(forwardStateFor({ type: 'info' }, null), { kind: 'blocked', reason: 'end' });
  assert.deepEqual(forwardStateFor(null, null), { kind: 'blocked', reason: 'end' });
});

test('a safety-held card must be acknowledged unless Continue was already tapped on it', () => {
  const safe = { type: 'info', next: 'n' };
  assert.deepEqual(forwardStateFor(safe, null, true), { kind: 'blocked', reason: 'acknowledge' });
  assert.deepEqual(forwardStateFor(safe, cont('i'), true), { kind: 'continue' });
  assert.deepEqual(forwardStateFor(safe, null, false), { kind: 'continue' }, 'ordinary info card keeps Next = continue');
  assert.deepEqual(forwardStateFor({ type: 'info' }, null, true), { kind: 'blocked', reason: 'end' });
});
