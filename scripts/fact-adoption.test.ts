// Typed facts: the adoption rule (src/services/fact-adoption.ts, compiled to docs/) and the `facts` field on open-consults slots.
// Run: node --test scripts/fact-adoption.test.ts
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

const mem = () => {
  const m = new Map<string, string>();
  return { m, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, String(v)); }, removeItem: (k: string) => { m.delete(k); } };
};
const ls = mem(); const ss = mem();
(globalThis as any).localStorage = ls;
(globalThis as any).sessionStorage = ss;

const { createAdoption, treeIdOf, factStore, rawSlotIds, PENDING_KEY, NAME_BAD_WORDS } = await import('../docs/services/fact-adoption.js');
const { readFacts } = await import('../docs/services/typed-facts.js');
const { createConsultFacts, localStorageAdapter, PENDING_MS } = await import('../docs/services/consult-facts.js');
const oc = await import('../docs/services/open-consults.js');

const T0 = 1_800_000_000_000, MIN = 60_000;
const HK = 'hyperkalemia';
const row = (type: string, route: string) => ({ type, route });
const keys = (m: object) => Object.keys(m).sort().join(',');

/** The adoption rule with the in-memory gallery store, the real reader, and slots tracked by the test. */
function world(names?: Set<string>) {
  const data = new Map<string, string>();
  const storage = { getItem: (k: string) => (data.has(k) ? data.get(k)! : null), setItem: (k: string, v: string) => { data.set(k, v); } };
  const store = createConsultFacts(localStorageAdapter('rsi-b18-facts', storage));
  const slots = new Set<string>();
  const isNewEmptySlot = async (id: string, before: string[]) => !!id && !before.includes(id) && slots.has(id);
  const a = createAdoption({ store, readFacts, isNewEmptySlot, ...(names ? { names } : {}) });
  return { store, a, slots, open: (id: string) => slots.add(id), pend: (now: number) => Object.keys(store.pendingFacts(now)) };
}

test('treeIdOf reads consult and node routes, nothing else', () => {
  assert.equal(treeIdOf(row('consult', '/tree/dka')), 'dka');
  assert.equal(treeIdOf('#/tree/dka/node/x'), 'dka');
  assert.equal(treeIdOf('/tree/dka'), 'dka');
  assert.equal(treeIdOf(row('drug', '/drugs')), null);
  assert.equal(treeIdOf(row('calculator', '/calculator/x')), null);
  assert.equal(treeIdOf(null), null);
  assert.equal(treeIdOf('/'), null);
});

test('the known-name stop words are the foundation list', () => {
  assert.ok(NAME_BAD_WORDS.includes('urine') && NAME_BAD_WORDS.includes('csf') && NAME_BAD_WORDS.length === 35);
});

test('typing never stores anything; a consult opened from a list afterwards gets no facts', async () => {
  const w = world();
  assert.equal(w.a.preview('68yo male k 6.8').length, 3);
  assert.equal(w.pend(T0).length, 0);
  w.a.routeChanged('/tree/dka', {}, T0); w.open('s1');
  assert.equal(keys(await w.a.consultOpened({ slotId: 's1', treeId: 'dka', idsBefore: [] }, T0)), '');
});

test('a drug row sets nothing pending and an unrelated consult later gets no facts', async () => {
  const w = world();
  assert.equal(w.a.homeSend('68yo male k 6.8', row('drug', '/drugs'), T0), null);
  assert.equal(w.pend(T0).length, 0);
  w.a.routeChanged('/drugs', {}, T0 + MIN); w.a.routeChanged('/tree/' + HK, {}, T0 + 2 * MIN); w.open('s1');
  assert.equal(keys(await w.a.consultOpened({ slotId: 's1', treeId: HK, idsBefore: [] }, T0 + 2 * MIN)), '');
});

test('a calculator row (or no row) clears what was pending', () => {
  const w = world();
  w.a.homeSend('k 6.8', row('consult', '/tree/' + HK), T0);
  assert.equal(w.pend(T0).length, 1);
  assert.equal(w.a.homeSend('k 6.8', row('calculator', '/calculator/anion-gap'), T0 + 1), null);
  assert.equal(w.pend(T0 + 1).length, 0);
  w.a.homeSend('k 6.8', row('consult', '/tree/' + HK), T0);
  w.a.homeSend('k 6.8', null, T0 + 1);
  assert.equal(w.pend(T0 + 1).length, 0);
});

test('a consult row tags pending; leaving Home by any other route clears it', () => {
  const w = world();
  assert.equal(w.a.homeSend('k 6.8', row('consult', '/tree/' + HK), T0), HK);
  assert.equal(w.store.pendingTree(T0), HK);
  w.a.routeChanged('/calculator/anion-gap', {}, T0 + MIN);
  assert.equal(w.pend(T0 + MIN).length, 0);
});

test('send then open: facts adopted into the new empty slot; the same consult from a list later gets none', async () => {
  const w = world();
  w.a.homeSend('68yo male k 6.8', row('consult', '/tree/' + HK), T0);
  w.a.routeChanged('/tree/' + HK, {}, T0 + 1000); w.open('s1');
  assert.equal(keys(await w.a.consultOpened({ slotId: 's1', treeId: HK, idsBefore: [] }, T0 + 1000)), 'age,k,sex');
  w.a.routeChanged('/tree/' + HK, {}, T0 + 2 * MIN); w.open('s2');
  assert.equal(keys(await w.a.consultOpened({ slotId: 's2', treeId: HK, idsBefore: ['s1'] }, T0 + 2 * MIN)), '');
  assert.equal(keys(w.store.getFacts('s1')), 'age,k,sex');
});

test('another consult than the tag, a resumed slot, and 10 minutes all adopt nothing', async () => {
  const w = world();
  w.a.homeSend('k 6.8', row('consult', '/tree/' + HK), T0);
  w.a.routeChanged('/tree/dka', {}, T0 + 1000); w.open('s1');
  assert.equal(keys(await w.a.consultOpened({ slotId: 's1', treeId: 'dka', idsBefore: [] }, T0 + 1000)), '');
  assert.equal(w.pend(T0 + 1000).length, 0);

  const r = world(); r.a.homeSend('k 6.8', row('consult', '/tree/dka'), T0); r.open('s1'); r.a.routeChanged('/tree/dka', {}, T0 + 1000);
  assert.equal(keys(await r.a.consultOpened({ slotId: 's1', treeId: 'dka', idsBefore: ['s1'] }, T0 + 1000)), '');
  assert.equal(r.pend(T0 + 1000).length, 0);

  const x = world(); x.a.homeSend('k 6.8', row('consult', '/tree/dka'), T0); x.open('s1'); x.a.routeChanged('/tree/dka', {}, T0 + PENDING_MS + 1);
  assert.equal(keys(await x.a.consultOpened({ slotId: 's1', treeId: 'dka', idsBefore: [] }, T0 + PENDING_MS + 1)), '');
});

test('a dismissed fact is not carried (the reader given to the rule filters it) and an empty read clears pending', async () => {
  const dropK = (q: string, o?: any) => { const r = readFacts(q, o); return { ...r, facts: r.facts.filter((f: any) => f.key !== 'k') }; };
  const data = new Map<string, string>();
  const store = createConsultFacts(localStorageAdapter('rsi-b18-facts', { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => { data.set(k, v); } }));
  const a = createAdoption({ store, readFacts: dropK, isNewEmptySlot: async () => true, names: new Set() });
  a.homeSend('68yo male k 6.8', row('consult', '/tree/' + HK), T0); a.routeChanged('/tree/' + HK, {}, T0);
  assert.equal(keys(await a.consultOpened({ slotId: 's1', treeId: HK, idsBefore: [] }, T0)), 'age,sex');

  const w = world();
  w.a.homeSend('k 6.8', row('consult', '/tree/' + HK), T0);
  assert.equal(w.pend(T0).length, 1);
  w.a.homeSend('hyperkalemia treatment', row('consult', '/tree/' + HK), T0 + 1);
  assert.equal(w.pend(T0 + 1).length, 0, 'a send that reads nothing clears the earlier pending facts');
});

test('Back round trip within 10 minutes keeps the facts; fresh open, Home, 11 minutes or another consult do not', async () => {
  const w = world();
  w.a.homeSend('68yo male k 6.8', row('consult', '/tree/' + HK), T0);
  w.a.routeChanged('/tree/' + HK, {}, T0 + 1000); w.open('s1');
  await w.a.consultOpened({ slotId: 's1', treeId: HK, idsBefore: [] }, T0 + 1000);
  w.slots.delete('s1'); w.a.slotReleased('s1', HK, T0 + 2000);
  w.a.routeChanged('/calculator/anion-gap', {}, T0 + 2000);
  w.a.routeChanged('/tree/' + HK, { back: true }, T0 + 3 * MIN); w.open('s2');
  assert.equal(keys(await w.a.consultOpened({ slotId: 's2', treeId: HK, idsBefore: [], back: true }, T0 + 3 * MIN)), 'age,k,sex');

  const released = async () => {
    const v = world();
    v.a.homeSend('k 6.8', row('consult', '/tree/' + HK), T0); v.a.routeChanged('/tree/' + HK, {}, T0); v.open('s1');
    await v.a.consultOpened({ slotId: 's1', treeId: HK, idsBefore: [] }, T0); v.slots.delete('s1'); v.a.slotReleased('s1', HK, T0 + 1000);
    return v;
  };
  const open2 = (v: any, tree: string, back: boolean, at: number) => { v.a.routeChanged('/tree/' + tree, { back }, at); v.open('s2'); return v.a.consultOpened({ slotId: 's2', treeId: tree, idsBefore: [], back }, at); };
  assert.equal(keys(await open2(await released(), HK, false, T0 + MIN)), '');
  { const v = await released(); v.a.routeChanged('/', {}, T0 + MIN); assert.equal(keys(await open2(v, HK, true, T0 + 2 * MIN)), ''); }
  assert.equal(keys(await open2(await released(), HK, true, T0 + 11 * MIN)), '');
  assert.equal(keys(await open2(await released(), 'dka', true, T0 + MIN)), '');
});

test('two patients: each slot keeps its own facts, and a resumed slot is not overwritten', async () => {
  const w = world();
  w.a.homeSend('68yo male k 6.8', row('consult', '/tree/' + HK), T0); w.a.routeChanged('/tree/' + HK, {}, T0); w.open('s1');
  await w.a.consultOpened({ slotId: 's1', treeId: HK, idsBefore: [] }, T0);
  w.a.homeSend('34 year old female k 5.0', row('consult', '/tree/' + HK), T0 + MIN); w.a.routeChanged('/tree/' + HK, {}, T0 + MIN); w.open('s2');
  await w.a.consultOpened({ slotId: 's2', treeId: HK, idsBefore: ['s1'] }, T0 + MIN);
  const p1 = w.store.getFacts('s1'), p2 = w.store.getFacts('s2');
  assert.ok(p1.k!.value === 6.8 && p1.age!.value === 68 && p2.k!.value === 5 && p2.age!.value === 34 && p2.sex!.value === 'female');
  w.a.homeSend('k 7.1', row('consult', '/tree/' + HK), T0 + 2 * MIN); w.a.routeChanged('/tree/' + HK, {}, T0 + 2 * MIN);
  const resumed = await w.a.consultOpened({ slotId: 's1', treeId: HK, idsBefore: ['s1', 's2'] }, T0 + 2 * MIN);
  assert.equal(resumed.k!.value, 6.8);
});

test('the known names reach the reader through preview and homeSend', () => {
  const w = world(new Set(['shock index', 'dka']));
  assert.equal(w.a.preview('shock index hr 120 sbp 90').length, 2);
  assert.equal(w.a.preview('urine na 100').length, 0);
  w.a.homeSend('dka ph 7.1', row('consult', '/tree/dka'), T0);
  assert.equal(w.pend(T0).join(), 'ph');
});

// ---- the production store: a `facts` field on the open-consults slot ----
const sess = (treeId: string, node: string, history: string[] = [], answers: Record<string, string> = {}) => ({ treeId, currentNodeId: node, history, answers, startedAt: T0 });
const disp = { title: 'T', waitingOn: 'Q', lastQuestion: null, lastAnswer: null };
const rawDoc = () => JSON.parse(ls.m.get(oc.OPEN_CONSULTS_KEY)!);
beforeEach(() => { ls.m.clear(); ss.m.clear(); });

test('open-consults keeps facts through cleanSlot and saveSlot and loses them on closeSlot', () => {
  const s = oc.createSlot(HK, T0)!;
  assert.ok(!('facts' in rawDoc().slots[0]), 'a blank slot has no facts field');
  oc.saveSlot(s.id, sess(HK, 'n0'), disp, T0);
  factStore.setFacts(s.id, readFacts('68yo male k 6.8').facts, T0);
  assert.equal(keys(rawDoc().slots[0].facts), 'age,k,sex');
  assert.equal(keys(oc.getSlot(s.id, T0)!.facts!), 'age,k,sex', 'cleanSlot keeps it');
  oc.saveSlot(s.id, sess(HK, 'n2', ['n0'], { n0: 'Yes' }), disp, T0 + 1);
  assert.equal(keys(oc.getSlot(s.id, T0 + 1)!.facts!), 'age,k,sex', 'saveSlot does not drop it');
  assert.equal(oc.listOpen(T0 + 2)[0].facts!.k!.value, 6.8);
  oc.closeSlot(s.id, T0 + 3);
  assert.equal(oc.getSlot(s.id, T0 + 3), null);
  assert.equal(factStore.getFacts(s.id) && Object.keys(factStore.getFacts(s.id)).length, 0, 'closing clears the facts with the slot');
});

test('cleanSlot drops a facts field that is not a plain object; consult-facts sanitizes the rest on read', () => {
  const s = oc.createSlot(HK, T0)!;
  for (const bad of ['text', 5, [1, 2], null]) {
    const d = rawDoc(); d.slots[0].facts = bad; ls.m.set(oc.OPEN_CONSULTS_KEY, JSON.stringify(d));
    assert.ok(!('facts' in oc.getSlot(s.id, T0)!), 'bad value ' + JSON.stringify(bad));
  }
  const d = rawDoc(); d.slots[0].facts = { k: { value: 6.8, unit: 'mEq/L', at: T0, source: 'typed', note: 'jane doe' }, junk: { value: 1 } }; ls.m.set(oc.OPEN_CONSULTS_KEY, JSON.stringify(d));
  assert.deepEqual(Object.keys(factStore.getFacts(s.id)), ['k']);
  assert.ok(!JSON.stringify(factStore.getFacts(s.id)).includes('jane'));
});

test('rawSlotIds lists empty slots too, without pruning them', () => {
  const a = oc.createSlot(HK, T0)!, b = oc.createSlot('dka', T0)!;
  assert.deepEqual(rawSlotIds().sort(), [a.id, b.id].sort());
  assert.equal(rawDoc().slots.length, 2);
});

test('end to end on the real store: send, open, adopt into the new empty slot; pending lives in sessionStorage and is cleared', async () => {
  const a = createAdoption({ store: factStore, readFacts, names: new Set() });
  const before = rawSlotIds();
  a.homeSend('68yo male k 6.8', row('consult', '/tree/' + HK), T0);
  assert.ok(ss.m.has(PENDING_KEY), 'pending is in sessionStorage');
  assert.ok(!ls.m.has(oc.OPEN_CONSULTS_KEY) || !JSON.stringify(rawDoc()).includes('6.8'), 'typing/sending stores nothing on a slot yet');
  a.routeChanged('/tree/' + HK, { back: false }, T0);
  const slot = oc.createSlot(HK, T0)!;
  oc.saveSlot(slot.id, sess(HK, 'n0'), disp, T0);
  const got = await a.consultOpened({ slotId: slot.id, treeId: HK, idsBefore: before }, T0);
  assert.equal(keys(got), 'age,k,sex');
  assert.equal(keys(rawDoc().slots[0].facts), 'age,k,sex');
  assert.ok(!ss.m.has(PENDING_KEY), 'pending is cleared after the one opening');
  assert.ok(!JSON.stringify(rawDoc()).includes('68yo'), 'the typed text is never stored');
  // a resumed slot (already there before the send) is never adopted into
  a.homeSend('k 5.0', row('consult', '/tree/' + HK), T0 + 1);
  a.routeChanged('/tree/' + HK, {}, T0 + 1);
  const again = await a.consultOpened({ slotId: slot.id, treeId: HK, idsBefore: rawSlotIds() }, T0 + 1);
  assert.equal(again.k!.value, 6.8);
});

test('unanswered slots left by a killed app never push two open patients onto one colour', () => {
  let t = T0;
  const live = (): number => { const s = oc.createSlot(HK, ++t)!; oc.saveSlot(s.id, sess(HK, 'n0'), disp, t); oc.saveSlot(s.id, sess(HK, 'n2', ['n0'], { n0: 'Yes' }), disp, t); return oc.getSlot(s.id, t)!.colour; };
  const colours = [live(), live()];
  for (let i = 0; i < 4; i++) { const s = oc.createSlot(HK, ++t)!; oc.saveSlot(s.id, sess(HK, 'n0'), disp, t); factStore.setFacts(s.id, readFacts('68yo male k 6.8').facts, t); }
  oc.listOpen(++t);
  assert.equal(rawDoc().slots.length, 6, 'the four unanswered ones are kept');
  assert.equal(oc.listOpen(t).length, 2, 'but not listed');
  for (let i = 0; i < 4; i++) colours.push(live());
  assert.equal(new Set(colours).size, 6, 'six open patients, six colours: ' + colours.join());
  assert.equal(oc.createSlot(HK, ++t), null, 'the limit counts answered consults only');
  assert.equal(oc.listOpen(T0 + 25 * 3600e3).length, 0);
  assert.equal(rawDoc().slots.length, 0, 'all of them are gone at 24 h');
});
