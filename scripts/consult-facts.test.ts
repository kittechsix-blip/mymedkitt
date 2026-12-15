import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { readFacts, factsToStrip, FACT_KEYS } from '../src/services/typed-facts.ts';
import {
  createConsultFacts, localStorageAdapter, slotFieldAdapter, typedAgo, usableForMark, KNOWN_KEYS, GALLERY_KEY,
  PENDING_MS, type FactsAdapter, type SlotDoc, type Pending,
} from '../src/services/consult-facts.ts';

const T0 = 1_800_000_000_000;
const MIN = 60_000, HOUR = 60 * MIN;

// ---- two in-memory backends ----
class SpyStorage {
  data = new Map<string, string>(); writes: Array<[string, string]> = [];
  getItem(k: string) { return this.data.has(k) ? this.data.get(k)! : null; }
  setItem(k: string, v: string) { this.writes.push([k, v]); this.data.set(k, v); }
}
function galleryBackend() {
  const storage = new SpyStorage();
  return { name: 'gallery key', storage, doc: null as any, adapter: localStorageAdapter(GALLERY_KEY, storage), addSlot(_id: string) {}, closeSlot(_id: string) {} };
}
/** Shaped like open-consults: slot objects with their own fields, plus a facts field our adapter owns. */
function productionBackend() {
  const doc: SlotDoc = { slots: [] };
  let pending: Pending | null = null;
  const adapter = slotFieldAdapter({
    load: () => JSON.parse(JSON.stringify(doc)), save: (d) => { doc.slots = JSON.parse(JSON.stringify(d.slots)); },
    loadPending: () => (pending ? JSON.parse(JSON.stringify(pending)) : null), savePending: (p) => { pending = p ? JSON.parse(JSON.stringify(p)) : null; },
  });
  const b = {
    name: 'production slot field', storage: null as any, doc, adapter,
    addSlot(id: string) { doc.slots.push({ id, treeId: 'x', session: { history: [], answers: {} }, touchedAt: 1 }); },
    closeSlot(id: string) { doc.slots = doc.slots.filter((s) => s.id !== id); },
  };
  return b;
}
const backends = [galleryBackend, productionBackend];

for (const make of backends) {
  const label = make().name;
  const fresh = () => { const b = make(); b.addSlot('a'); b.addSlot('b'); return { b, cf: createConsultFacts(b.adapter) }; };

  test(`[${label}] set, get, merge: the newer value wins`, () => {
    const { cf } = fresh();
    cf.setFacts('a', readFacts('68M k 6.8').facts, T0);
    let m = cf.getFacts('a');
    assert.equal(m.k!.value, 6.8); assert.equal(m.age!.value, 68); assert.equal(m.sex!.value, 'male');
    assert.equal(m.k!.unit, 'mEq/L'); assert.equal(m.k!.source, 'typed');
    cf.setFacts('a', readFacts('k 5.9').facts, T0 + MIN);
    assert.equal(cf.getFacts('a').k!.value, 5.9);
    cf.setFacts('a', { k: { value: 7.7, unit: 'mEq/L', at: T0 - HOUR, source: 'field' } }, T0 + 2 * MIN); // older map entry loses
    assert.equal(cf.getFacts('a').k!.value, 5.9);
    cf.setFacts('a', { cr: { value: 2.1, unit: 'mg/dL', at: T0 + 3 * MIN, source: 'field' } }, T0 + 3 * MIN);
    m = cf.getFacts('a'); assert.equal(m.cr!.source, 'field'); assert.equal(m.age!.value, 68);
  });

  test(`[${label}] clearFact and clearFacts (Close)`, () => {
    const { cf } = fresh();
    cf.setFacts('a', readFacts('68M k 6.8').facts, T0);
    cf.clearFact('a', 'k');
    assert.equal(cf.getFacts('a').k, undefined); assert.equal(cf.getFacts('a').age!.value, 68);
    cf.clearFacts('a');
    assert.deepEqual(cf.getFacts('a'), {});
    cf.clearFacts('nope'); cf.clearFact('nope', 'k'); // no throw
  });

  test(`[${label}] pending: replaced by each Home query, an empty read clears it, expires after 10 min`, () => {
    const { cf } = fresh();
    cf.setPending(readFacts('68M k 6.8').facts, T0);
    assert.equal(cf.pendingFacts(T0 + MIN).k!.value, 6.8);
    cf.setPending(readFacts('na 118').facts, T0 + 2 * MIN);
    assert.equal(cf.pendingFacts(T0 + 3 * MIN).k, undefined); assert.equal(cf.pendingFacts(T0 + 3 * MIN).na!.value, 118);
    assert.deepEqual(cf.pendingFacts(T0 + 2 * MIN + PENDING_MS + 1), {});
    cf.setPending(readFacts('hyperkalemia').facts, T0 + 4 * MIN);
    assert.deepEqual(cf.pendingFacts(T0 + 4 * MIN), {});
  });

  test(`[${label}] adopt into a slot created in this navigation, once`, () => {
    const { cf } = fresh();
    cf.setPending(readFacts('68M k 6.8').facts, T0);
    const got = cf.adoptPending('a', T0 + MIN, { createdHere: true, treeId: 'hyperkalemia' });
    assert.equal(got.k!.value, 6.8);
    assert.deepEqual(cf.pendingFacts(T0 + MIN), {}, 'pending is consumed');
    assert.equal(cf.getFacts('a').age!.value, 68);
    assert.deepEqual(cf.getFacts('b'), {}, 'another slot gets nothing');
  });

  test(`[${label}] six-slot fallback: the app resumed another patient's slot, so nothing is adopted and the chips stay on Home`, () => {
    const { cf } = fresh();
    cf.setFacts('a', readFacts('90F k 4.1').facts, T0 - HOUR);       // the resumed slot is another patient
    cf.setPending(readFacts('68M k 6.8').facts, T0);
    const got = cf.adoptPending('a', T0 + MIN, { createdHere: false, treeId: 'hyperkalemia' });
    assert.equal(got.k!.value, 4.1, 'the other patient is untouched');
    assert.equal(got.age!.value, 90);
    assert.equal(cf.pendingFacts(T0 + MIN).k!.value, 6.8, 'pending stays unadopted');
    // a slot that already holds facts is never adopted into, even if the caller says it is new
    const got2 = cf.adoptPending('a', T0 + MIN, { createdHere: true, treeId: 'hyperkalemia' });
    assert.equal(got2.k!.value, 4.1);
    assert.equal(cf.pendingFacts(T0 + MIN).k!.value, 6.8);
  });

  test(`[${label}] an adapter that says the slot is not empty blocks adoption`, () => {
    const b = make(); b.addSlot('a');
    const guarded: FactsAdapter = { ...b.adapter, slotIsEmpty: () => false };
    const cf = createConsultFacts(guarded);
    cf.setPending(readFacts('k 6.8').facts, T0);
    assert.deepEqual(cf.adoptPending('a', T0, { createdHere: true, treeId: 't' }), {});
    assert.equal(cf.pendingFacts(T0).k!.value, 6.8);
  });

  test(`[${label}] empty-slot round trip: released facts return to pending and re-adopt only into the same tree within 10 min`, () => {
    const { cf } = fresh();
    cf.setPending(readFacts('68M k 6.8').facts, T0);
    cf.adoptPending('a', T0 + MIN, { createdHere: true, treeId: 'hyperkalemia' });
    cf.releaseSlot('a', T0 + 2 * MIN, 'hyperkalemia');              // the user backed out; the empty slot was discarded
    assert.deepEqual(cf.getFacts('a'), {});
    assert.equal(cf.pendingFacts(T0 + 3 * MIN).k!.value, 6.8);
    assert.deepEqual(cf.adoptPending('b', T0 + 3 * MIN, { createdHere: true, treeId: 'dka' }), {}, 'a different consult does not take them');
    assert.equal(cf.pendingFacts(T0 + 3 * MIN).k!.value, 6.8);
    assert.equal(cf.adoptPending('b', T0 + 4 * MIN, { createdHere: true, treeId: 'hyperkalemia' }).k!.value, 6.8, 'the same consult does');
    assert.deepEqual(cf.pendingFacts(T0 + 4 * MIN), {});
  });

  test(`[${label}] a released round trip after 10 minutes is not adopted`, () => {
    const { cf } = fresh();
    cf.setFacts('a', readFacts('k 6.8').facts, T0);
    cf.releaseSlot('a', T0, 'hyperkalemia');
    assert.deepEqual(cf.adoptPending('b', T0 + PENDING_MS + MIN, { createdHere: true, treeId: 'hyperkalemia' }), {});
  });

  test(`[${label}] the same consult open in two slots keeps two patients apart`, () => {
    const { cf } = fresh();
    cf.setFacts('a', readFacts('68M k 6.8').facts, T0);
    cf.setFacts('b', readFacts('30F k 3.1').facts, T0);
    assert.equal(cf.getFacts('a').k!.value, 6.8); assert.equal(cf.getFacts('b').k!.value, 3.1);
    cf.clearFacts('a');
    assert.equal(cf.getFacts('b').k!.value, 3.1);
    cf.releaseSlot('b', T0 + MIN, 'hyperkalemia');
    assert.deepEqual(cf.getFacts('a'), {});
  });

  test(`[${label}] staleness is per fact, from its own time`, () => {
    const { cf } = fresh();
    cf.setFacts('a', readFacts('k 6.8').facts, T0);
    cf.setFacts('a', readFacts('cr 2.1').facts, T0 + 5 * HOUR);
    const m = cf.getFacts('a');
    assert.equal(typedAgo(m.k!, T0 + 30 * MIN), null);
    assert.equal(typedAgo(m.k!, T0 + 2 * HOUR), 'typed 2 h ago');
    assert.equal(typedAgo(m.k!, T0 + 2 * HOUR + 5 * MIN), 'typed 2 h 5 min ago');
    assert.equal(usableForMark(m.k!, T0 + 5 * HOUR + MIN), true);
    assert.equal(usableForMark(m.k!, T0 + 6 * HOUR + MIN), false, 'older than 6 h is never used for a mark');
    assert.equal(usableForMark(m.cr!, T0 + 6 * HOUR + MIN), true, 'a newer fact in the same slot still is');
  });

  test(`[${label}] a stored fact keeps value, unit, time, source and the typed number only: no typed text, no span`, () => {
    const { cf, b } = fresh();
    cf.setFacts('a', readFacts('68M k 6.8 what do i give').facts, T0);
    const k = cf.getFacts('a').k as any;
    assert.deepEqual(Object.keys(k).sort(), ['at', 'shown', 'source', 'unit', 'value']); // shown = the typed number token only ("6.8"), never the query
    const all = b.storage ? JSON.stringify([...b.storage.data.values()]) : JSON.stringify(b.doc);
    for (const bad of ['what do i give', '"text"', '"span"', '6.8 what']) assert.ok(!all.includes(bad), bad);
  });

  test(`[${label}] garbage in storage reads as empty and never throws`, () => {
    const b = make();
    if (b.storage) b.storage.data.set(GALLERY_KEY, '{not json');
    const cf = createConsultFacts(b.adapter);
    assert.deepEqual(cf.getFacts('a'), {}); assert.deepEqual(cf.pendingFacts(T0), {});
    cf.setFacts('a', readFacts('k 6.8').facts, T0); // may be kept (gallery) or dropped (no such slot in production), never throws
  });
}

test('[gallery key] gc drops facts of slots that no longer exist', () => {
  const b = galleryBackend(); const cf = createConsultFacts(b.adapter);
  cf.setFacts('a', readFacts('k 6.8').facts, T0); cf.setFacts('gone', readFacts('k 4.1').facts, T0);
  cf.gc(['a']);
  assert.equal(cf.getFacts('a').k!.value, 6.8); assert.deepEqual(cf.getFacts('gone'), {});
});

test('[gallery key] the stored shape is { slots: {id: {key: fact}}, pending } under rsi-b18-facts', () => {
  const b = galleryBackend(); const cf = createConsultFacts(b.adapter);
  cf.setFacts('a', readFacts('k 6.8').facts, T0); cf.setPending(readFacts('na 118').facts, T0);
  const raw = JSON.parse(b.storage.data.get('rsi-b18-facts')!);
  assert.deepEqual(Object.keys(raw).sort(), ['pending', 'slots']);
  assert.equal(raw.slots.a.k.value, 6.8); assert.equal(raw.pending.facts.na.value, 118);
});

test('[production slot field] Close removes the facts with the slot, and facts never change the slot itself', () => {
  const b = productionBackend(); b.addSlot('a');
  const before = JSON.stringify(b.doc.slots[0]);
  const cf = createConsultFacts(b.adapter);
  cf.setFacts('a', readFacts('68M k 6.8').facts, T0);
  const slot = b.doc.slots[0] as any;
  assert.equal(slot.facts.k.value, 6.8);
  assert.equal(slot.treeId, 'x'); assert.equal(slot.touchedAt, 1);                       // the app's own fields are untouched
  const { facts, ...others } = slot; assert.equal(JSON.stringify(others), before);    // so a slot with facts is exactly as empty as before
  b.closeSlot('a');
  assert.deepEqual(cf.getFacts('a'), {});
  assert.equal(b.doc.slots.length, 0);
});

test('[production slot field] a write keeps fields another writer added since our read', () => {
  const b = productionBackend(); b.addSlot('a');
  const cf = createConsultFacts(b.adapter);
  (b.doc.slots[0] as any).lastAnswer = 'Yes';
  cf.setFacts('a', readFacts('k 6.8').facts, T0);
  assert.equal((b.doc.slots[0] as any).lastAnswer, 'Yes');
});

test('no query text and no fact is written to any storage key other than the facts key, or sent anywhere', () => {
  const spy = new SpyStorage();
  const g: any = globalThis; const oldFetch = g.fetch;
  let sent = 0; g.fetch = () => { sent++; return Promise.resolve(); };
  const q = 'jane doe 68yo male k 6.8 what do i give';          // synthetic
  const r = readFacts(q);
  const cf = createConsultFacts(localStorageAdapter(GALLERY_KEY, spy));
  cf.setPending(r.facts, T0); cf.adoptPending('s1', T0, { createdHere: true, treeId: 't' });
  cf.setFacts('s1', r.facts, T0); cf.releaseSlot('s1', T0, 't'); cf.clearPending(); cf.gc([]);
  g.fetch = oldFetch;
  assert.equal(sent, 0, 'nothing is sent');
  assert.deepEqual([...new Set(spy.writes.map((w) => w[0]))], [GALLERY_KEY], 'only the facts key is written');
  for (const [, v] of spy.writes) for (const bad of ['jane', 'doe', 'what do i give', '68yo']) assert.ok(!v.includes(bad), bad + ' leaked');
  // static gate: the two source files cannot reach analytics, the network or another store at all
  for (const f of ['typed-facts.ts', 'consult-facts.ts']) {
    const src = fs.readFileSync(new URL('../src/services/' + f, import.meta.url), 'utf8');
    for (const bad of ['kittmd', 'sendBeacon', 'fetch(', 'XMLHttpRequest', 'sessionStorage', 'document.', 'window.', 'console.']) assert.ok(!src.includes(bad), f + ' mentions ' + bad);
    assert.ok(!/^import\s(?!type)/m.test(src), f + ' has a runtime import');
  }
});

for (const make of backends) {
  const label = make().name;
  test(`[${label}] editPending: sets or removes one key, keeps its time, empties to null, never invents a pending`, () => {
    const b = make(); b.addSlot('a');
    const cf = createConsultFacts(b.adapter);
    cf.editPending('weight', { value: 90, unit: 'kg', at: T0, source: 'field' });
    assert.deepEqual(cf.pendingFacts(T0), {}, 'no pending: nothing is created');
    cf.setPending(readFacts('68yo 80kg').facts, T0, 'nac');
    cf.editPending('weight', { value: 90, unit: 'kg', at: T0 + 5 * MIN, source: 'field' });
    let m = cf.pendingFacts(T0 + 6 * MIN);
    assert.equal(m.weight!.value, 90); assert.equal(m.weight!.source, 'field'); assert.equal(m.age!.value, 68);
    assert.equal(cf.pendingTree(T0 + 6 * MIN), 'nac');
    assert.deepEqual(cf.pendingFacts(T0 + PENDING_MS + 1), {}, 'the edit did not renew pending.at');
    cf.editPending('weight', null);
    m = cf.pendingFacts(T0 + 6 * MIN); assert.equal(m.weight, undefined); assert.equal(m.age!.value, 68);
    cf.editPending('age', null); cf.editPending('sex', null);
    assert.deepEqual(cf.pendingFacts(T0 + 6 * MIN), {});
    assert.equal(cf.pendingTree(T0 + 6 * MIN), null, 'empty pending is gone');
  });
}

test('the two files agree on the key list', () => {
  assert.deepEqual([...KNOWN_KEYS].sort(), [...FACT_KEYS].sort());
});

test('a stored and restored fact displays the digits as typed', () => {
  const b = galleryBackend(); b.addSlot('a');
  const cf = createConsultFacts(b.adapter);
  cf.setFacts('a', readFacts('k 4.0 ph 7.10').facts, T0);
  const again = createConsultFacts(localStorageAdapter(GALLERY_KEY, b.storage));
  assert.equal(factsToStrip(again.list(again.getFacts('a'))), 'K 4.0 · pH 7.10');
  // an old stored fact with no shown field falls back to the number
  const old = { k: { value: 4, unit: 'mEq/L', at: T0, source: 'typed' as const } };
  assert.equal(factsToStrip(cf.list(old)), 'K 4');
});
