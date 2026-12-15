import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SEEN_STEPS_KEY, nodeText, hashText, hashNodes, diffSteps, beginVisit, seenRecord, markStepSeen, changedConsults, mapLimit,
} from '../src/services/changed-steps.ts';

class Mem {
  d = new Map<string, string>();
  getItem(k: string) { return this.d.has(k) ? this.d.get(k)! : null; }
  setItem(k: string, v: string) { this.d.set(k, v); }
}
function fresh() { const m = new Mem(); (globalThis as any).localStorage = m; return m; }
const rec = (m: Mem) => JSON.parse(m.getItem(SEEN_STEPS_KEY) || '{}');
const isUnseen = (t: string, id: string, h: string) => { const r = seenRecord(t); return !!r && r[id] !== h; };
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

test('mapLimit keeps at most 4 loads in flight and returns results in order', async () => {
  let flight = 0, peak = 0;
  const out = await mapLimit(Array.from({ length: 12 }, (_, i) => i), 4, async (i) => {
    flight++; peak = Math.max(peak, flight);
    await new Promise((r) => setTimeout(r, 2));
    flight--; return i * 2;
  });
  assert.equal(peak, 4);
  assert.deepEqual(out, Array.from({ length: 12 }, (_, i) => i * 2));
  let f2 = 0, p2 = 0;
  const m = fresh();
  m.setItem(SEEN_STEPS_KEY, JSON.stringify(Object.fromEntries(Array.from({ length: 10 }, (_, i) => ['t' + i, { a: 'old' }]))));
  await changedConsults(async () => { f2++; p2 = Math.max(p2, f2); await new Promise((r) => setTimeout(r, 2)); f2--; return nodes(); }, () => 'T');
  assert.ok(p2 <= 4 && p2 > 1);
});

test('a failed write drops the consult record so the plate cannot stick', () => {
  const m = fresh(); beginVisit('t', nodes());
  const n = nodes(); n[0].body = 'changed';
  const cur = beginVisit('t', n);
  let first = true;
  const set = m.setItem.bind(m);
  m.setItem = (k: string, v: string) => { if (first) { first = false; throw new Error('quota'); } set(k, v); };
  markStepSeen('t', 'a', cur.a);
  assert.equal('t' in rec(m), false);
});
