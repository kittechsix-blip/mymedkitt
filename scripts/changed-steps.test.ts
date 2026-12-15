import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SEEN_STEPS_KEY, nodeText, hashText, hashNodes, diffSteps, beginVisit, isUnseen, markStepSeen, changedConsults,
} from '../src/services/changed-steps.ts';

class Mem {
  d = new Map<string, string>();
  getItem(k: string) { return this.d.has(k) ? this.d.get(k)! : null; }
  setItem(k: string, v: string) { this.d.set(k, v); }
}
function fresh() { const m = new Mem(); (globalThis as any).localStorage = m; return m; }
const rec = (m: Mem) => JSON.parse(m.getItem(SEEN_STEPS_KEY) || '{}');
const nodes = (): any[] => [
  { id: 'a', title: 'A', body: 'one two', next: 'b', treatment: { drug: 'x', dose: '5 mg', id: 'q' } },
  { id: 'b', title: 'B', options: [{ label: 'Yes', next: 'a' }] },
];

test('first open writes the record and shows nothing', () => {
  const m = fresh();
  const cur = beginVisit('t', nodes());
  assert.deepEqual(rec(m).t, cur);
  assert.equal(isUnseen('t', 'a', cur.a), false);
});

test('changed, new and removed steps are counted', () => {
  const m = fresh(); beginVisit('t', nodes());
  const n = nodes(); n[0].body = 'changed'; n.push({ id: 'c', title: 'C' });
  const d = diffSteps(n.filter((x) => x.id !== 'b'), rec(m).t);
  assert.deepEqual(d.changed.sort(), ['a', 'c']);
  assert.deepEqual(d.removed, ['b']);
});

test('removed steps are dropped from the record on open; changed keep old entry', () => {
  const m = fresh(); beginVisit('t', nodes());
  const n = nodes().filter((x) => x.id !== 'b'); n[0].body = 'changed';
  const old = rec(m).t.a;
  const cur = beginVisit('t', n);
  assert.equal('b' in rec(m).t, false);
  assert.equal(rec(m).t.a, old);
  assert.equal(isUnseen('t', 'a', cur.a), true);
});

test('whitespace, treatment key order and routing are not changes', () => {
  const base = nodes();
  const alt = nodes();
  alt[0].body = '  one\n  two ';
  alt[0].treatment = { dose: '5   mg', id: 'zz', drug: 'x' };
  alt[0].next = 'other'; alt[1].options[0].next = 'zzz';
  assert.deepEqual(hashNodes(alt), hashNodes(base));
  assert.equal(hashText(nodeText(base[0])), hashNodes(base).a);
  alt[0].treatment.dose = '6 mg';
  assert.notEqual(hashNodes(alt).a, hashNodes(base).a);
});

test('markStepSeen clears the step', () => {
  fresh(); beginVisit('t', nodes());
  const n = nodes(); n[0].body = 'changed';
  const cur = beginVisit('t', n);
  assert.equal(isUnseen('t', 'a', cur.a), true);
  markStepSeen('t', 'a', cur.a);
  assert.equal(isUnseen('t', 'a', cur.a), false);
});

test('corrupt storage does not throw', async () => {
  const m = fresh();
  m.setItem(SEEN_STEPS_KEY, '{nope');
  assert.doesNotThrow(() => beginVisit('t', nodes()));
  m.setItem(SEEN_STEPS_KEY, '[1]');
  assert.doesNotThrow(() => beginVisit('t', nodes()));
  m.setItem(SEEN_STEPS_KEY, JSON.stringify({ t: 'bad' }));
  assert.deepEqual(await changedConsults(async () => nodes(), () => 'T'), []);
  beginVisit('t', nodes());
  assert.equal(typeof rec(m).t, 'object');
  (globalThis as any).localStorage = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  assert.doesNotThrow(() => { beginVisit('t', nodes()); markStepSeen('t', 'a', 'h'); isUnseen('t', 'a', 'h'); });
});

test('changedConsults sorts by count then recency; skips null and untitled', async () => {
  const m = fresh();
  const mk = (ids: string[]) => Object.fromEntries(ids.map((i) => [i, 'old']));
  m.setItem(SEEN_STEPS_KEY, JSON.stringify({
    one: mk(['a']), two: mk(['a', 'b']), recent: mk(['a']), gone: mk(['a']), untitled: mk(['a']), same: hashNodes([{ id: 'a', title: 'A' }]),
  }));
  m.setItem('mymedkitt_open_counts', JSON.stringify({ recent: { last: 50 }, one: { last: 10 } }));
  const load = async (id: string) => id === 'gone' ? null
    : id === 'same' ? [{ id: 'a', title: 'A' }]
    : id === 'two' ? [{ id: 'a', title: 'A' }, { id: 'b', title: 'B' }] : [{ id: 'a', title: 'A' }];
  const rows = await changedConsults(load, (id) => id === 'untitled' ? null : id.toUpperCase());
  assert.deepEqual(rows.map((r) => r.treeId), ['two', 'recent', 'one']);
  assert.equal(rows[0].count, 2); assert.equal(rows[0].first, 'a');
});
