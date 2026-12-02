// Recent answers: pure list logic (src/services/recent-answers.ts, compiled to docs/).
// Run: node --test scripts/recent-answers.test.ts
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  RECENT_ANSWERS_KEY, MAX_RECENT, RECENT_TTL_MS,
  entryFromResult, normalizeRecent, addRecent, getRecent, recordRecent, saveRecent, clearRecent, routeFor, entryKey,
} from '../docs/services/recent-answers.js';

const store = new Map<string, string>();
(globalThis as any).localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => { store.set(k, String(v)); },
  removeItem: (k: string) => { store.delete(k); },
};

const T0 = Date.parse('2026-12-02T12:00:00Z');
const MIN = 60_000;
const HOUR = 60 * MIN;
beforeEach(() => store.clear());

const node = (id: string, title = `Card ${id}`) =>
  ({ type: 'node', label: title, sublabel: 'In: Some Consult', route: `/tree/ich/node/${id}` });

test('key follows the repo naming', () => {
  assert.equal(RECENT_ANSWERS_KEY, 'mymedkitt_recent_answers');
});

test('result kinds: card, consult, drug, calculator are kept; the rest are not', () => {
  assert.deepEqual(entryFromResult(node('n1'), T0), { k: 'node', id: 'ich', node: 'n1', title: 'Card n1', at: T0 });
  assert.equal(entryFromResult({ type: 'consult', label: 'DKA', sublabel: 's', route: '/tree/dka' }, T0)!.k, 'tree');
  assert.equal(entryFromResult({ type: 'calculator', label: 'Wells', route: '/calculator/wells' }, T0)!.k, 'calc');
  const d = entryFromResult({ type: 'drug', label: 'Heparin', route: '/drugs', drugId: 'heparin', indication: 'ACS' }, T0)!;
  assert.deepEqual([d.k, d.id, d.ind], ['drug', 'heparin', 'ACS']);
  for (const r of [
    { type: 'category', label: 'Cardiology', route: '/category/cardiology' },
    { type: 'trick', label: 'T', route: '/tricks/ortho/trick/x' },
    { type: 'info', label: 'I', route: '/info/foo' },
    { type: 'consult', label: 'Pediatric numbers', route: '/tree/pedi?age=2', zone: { bgHex: '#fff', textHex: '#000' } },
    { type: 'node', label: 'x', route: '/tree/ich/node/odse-drug-cisplatin' }, // virtual drug-consult card
    { type: 'consult', label: '', route: '/tree/dka' },
  ]) assert.equal(entryFromResult(r, T0), null, r.route);
});

test('newest first, de-duplicated, capped', () => {
  let list: ReturnType<typeof addRecent> = [];
  for (let i = 0; i < 7; i++) list = addRecent(list, entryFromResult(node(`n${i}`), T0 + i * MIN)!, T0 + i * MIN);
  assert.equal(list.length, MAX_RECENT);
  assert.deepEqual(list.map(e => e.node), ['n6', 'n5', 'n4', 'n3', 'n2']);
  list = addRecent(list, entryFromResult(node('n3'), T0 + 10 * MIN)!, T0 + 10 * MIN);
  assert.deepEqual(list.map(e => e.node), ['n3', 'n6', 'n5', 'n4', 'n2']); // same card twice = one row, moved to the top
  assert.equal(new Set(list.map(entryKey)).size, list.length);
});

test('entries expire after 12 hours', () => {
  recordRecent(node('old'), T0);
  recordRecent(node('new'), T0 + 11 * HOUR);
  assert.deepEqual(getRecent(T0 + 11 * HOUR + MIN).map(e => e.node), ['new', 'old']);
  assert.deepEqual(getRecent(T0 + RECENT_TTL_MS + MIN).map(e => e.node), ['new']);
  assert.deepEqual(getRecent(T0 + 24 * HOUR), []);
  assert.equal(store.has(RECENT_ANSWERS_KEY), false); // an empty result removes the key
});

test('corrupt, old-shape or hostile storage is discarded silently', () => {
  for (const bad of ['not json{', '[]', '{"v":2,"items":[]}', '[{"route":"/tree/ich","title":"x","sub":"y"}]', '"str"', '42', '{"v":1,"items":"x"}', 'null']) {
    store.set(RECENT_ANSWERS_KEY, bad);
    assert.deepEqual(getRecent(T0), [], bad);
  }
  // a good entry among junk survives; junk is dropped
  store.set(RECENT_ANSWERS_KEY, JSON.stringify({ v: 1, items: [
    { k: 'tree', id: 'dka', title: 'DKA', at: T0 },
    { k: 'tree', id: '<script>', title: 'x', at: T0 },
    { k: 'node', id: 'ich', title: 'no node id', at: T0 },
    { k: 'zzz', id: 'a', title: 'x', at: T0 },
    { k: 'tree', id: 'b', title: 'x', at: 'now' },
    null, 5, 'x',
  ] }));
  assert.deepEqual(getRecent(T0).map(e => e.id), ['dka']);
});

test('storage is cleaned on read: corrupt removed, expired and junk pruned, old entries with parent still read', () => {
  store.set(RECENT_ANSWERS_KEY, 'not json{');
  assert.deepEqual(getRecent(T0), []);
  assert.equal(store.has(RECENT_ANSWERS_KEY), false);
  store.set(RECENT_ANSWERS_KEY, JSON.stringify({ v: 1, items: [
    { k: 'node', id: 'ich', node: 'n1', title: 'Fresh', parent: 'In: X', at: T0 },
    { k: 'tree', id: 'old', title: 'Old', at: T0 - 13 * HOUR },
    { k: 'zzz' },
  ] }));
  const list = getRecent(T0);
  assert.deepEqual(list.map(e => e.title), ['Fresh']);
  assert.equal('parent' in list[0], false);
  assert.deepEqual(JSON.parse(store.get(RECENT_ANSWERS_KEY)!).items.map((e: any) => e.title), ['Fresh']); // pruned in storage
});

test('a timestamp from the future is not trusted', () => {
  store.set(RECENT_ANSWERS_KEY, JSON.stringify({ v: 1, items: [{ k: 'tree', id: 'dka', title: 'DKA', at: T0 + 30 * HOUR }] }));
  assert.deepEqual(getRecent(T0), []);
});

test('privacy shape: only the allowed fields, and nothing from the query or a preview', () => {
  // A search result as the app builds it: the preview holds sentences that echo the question.
  const typed = 'how do I reverse dabigatran in my bleeding patient';
  const r = { ...node('ich-dabi-rev', 'Dabigatran Reversal'), preview: typed, query: typed, score: 3 } as any;
  recordRecent(r, T0);
  const raw = store.get(RECENT_ANSWERS_KEY)!;
  const items = JSON.parse(raw).items;
  assert.equal(items.length, 1);
  const allowed = new Set(['k', 'id', 'node', 'title', 'ind', 'at']);
  for (const key of Object.keys(items[0])) assert.ok(allowed.has(key), key);
  for (const w of ['reverse', 'bleeding', 'patient', 'preview', 'query', 'score']) assert.equal(raw.includes(w), false, w);
  assert.equal(JSON.parse(raw).v, 1);
});

test('clear empties the list; saveRecent drops rows removed since', () => {
  recordRecent(node('a'), T0);
  recordRecent(node('b'), T0 + MIN);
  saveRecent(getRecent(T0 + MIN).filter(e => e.node !== 'a'), T0 + MIN);
  assert.deepEqual(getRecent(T0 + MIN).map(e => e.node), ['b']);
  clearRecent();
  assert.deepEqual(getRecent(T0 + MIN), []);
  assert.equal(store.has(RECENT_ANSWERS_KEY), false);
});

test('routes: a card opens through the search-landing node route; drugs have no route', () => {
  assert.equal(routeFor(entryFromResult(node('n1'), T0)!), '/tree/ich/node/n1');
  assert.equal(routeFor(entryFromResult({ type: 'consult', label: 'DKA', route: '/tree/dka' }, T0)!), '/tree/dka');
  assert.equal(routeFor(entryFromResult({ type: 'drug', label: 'Heparin', route: '/drugs', drugId: 'heparin' }, T0)!), null);
});

test('stored out of order still reads newest first', () => {
  const items = [
    { k: 'tree', id: 'a', title: 'A', at: T0 },
    { k: 'tree', id: 'b', title: 'B', at: T0 + MIN },
  ];
  assert.deepEqual(normalizeRecent({ v: 1, items }, T0 + 2 * MIN).map(e => e.id), ['b', 'a']);
});
