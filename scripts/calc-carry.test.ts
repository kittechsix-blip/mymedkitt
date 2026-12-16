// Calculators arrive filled: the pure rules (src/services/calc-carry.ts, compiled to docs/). Run: node --test scripts/calc-carry.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';

const mem = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, String(v)); }, removeItem: (k: string) => { m.delete(k); } };
};
(globalThis as any).localStorage = mem();
(globalThis as any).sessionStorage = mem();

const { carryPlan, mappedField, typedFact, carryCaptionText, carryPlateHead, consultFactSource, OTHER_WEIGHT } = await import('../docs/services/calc-carry.js');
const { createConsultFacts, localStorageAdapter } = await import('../docs/services/consult-facts.js');
const { readFacts } = await import('../docs/services/typed-facts.js');
const { CALC_FACT_MAP } = await import('../docs/services/calc-in-row.js');

const T0 = 1_800_000_000_000, MIN = 60_000, HOUR = 60 * MIN;
const fact = (value: number, unit: string, at = T0 - 5 * MIN, source: 'typed' | 'field' = 'typed') => ({ value, unit, at, source });
const num = (name: string, label: string, unit: string, extra: Record<string, unknown> = {}) => ({ name, label, type: 'number', unit, valueIsPoints: true, ...extra });
const toggle = (name: string, label: string) => ({ name, label, type: 'toggle', points: 1 });

const SHOCK = [num('hr', 'Heart Rate', 'bpm'), num('sbp', 'Systolic Blood Pressure', 'mmHg')];

test('a mapped calculator fills each box whose fact has the map unit', () => {
  const p = carryPlan('shock-index', SHOCK, { hr: fact(118, '/min'), sbp: fact(86, 'mmHg') }, T0);
  assert.deepEqual(Object.keys(p.fills).sort(), ['hr', 'sbp']);
  assert.equal(p.fills.hr.value, 118); assert.equal(p.fills.sbp.key, 'sbp');
  assert.equal(p.allCarried, true);
});

test('the table is the one in calc-in-row (reused, not copied): every row maps to its own fact key and unit', () => {
  for (const [id, rows] of Object.entries(CALC_FACT_MAP)) {
    for (const [name, key, unit] of rows) {
      const m = mappedField(id, num(name, name, 'x'));
      assert.deepEqual(m, { key, unit }, id + ':' + name);
    }
  }
});

test('a box named weight (kg) or age (years) takes the weight / age fact in any calculator', () => {
  const f = [num('weight', 'Weight', 'kg'), num('age', 'Age', 'years')];
  const p = carryPlan('anything-else', f, { weight: fact(80, 'kg'), age: fact(68, 'y') }, T0);
  assert.equal(p.fills.weight.value, 80); assert.equal(p.fills.age.value, 68);
  assert.equal(p.allCarried, true);
  // wrong box unit: not the app's rule
  assert.equal(mappedField('x', num('weight', 'Weight', 'lb')), null);
  assert.equal(mappedField('x', num('age', 'Age', 'months')), null);
  // age typed in months is another unit
  assert.deepEqual(carryPlan('x', [f[1]], { age: fact(18, 'mo') }, T0).fills, {});
});

test('a fact in another unit is not filled (°F temperature into a °C box, mg/dL into mEq/L)', () => {
  const hypo = [num('temp', 'Core Temperature', '°C')];
  assert.deepEqual(carryPlan('hypo-key-temps', hypo, { temp: fact(95, '°F') }, T0).fills, {});
  assert.equal(carryPlan('hypo-key-temps', hypo, { temp: fact(33, '°C') }, T0).fills.temp.value, 33);
  const na = [num('measured-na', 'Measured Na', 'mEq/L'), num('glucose', 'Glucose', 'mg/dL')];
  assert.equal(Object.keys(carryPlan('corrected-na', na, { na: fact(138, 'mmol/L'), glucose: fact(400, 'mg/dL') }, T0).fills).join(), 'glucose');
});

test('older than 6 h is not used; 6 h exactly still is', () => {
  const w = [num('weight', 'Weight', 'kg')];
  assert.deepEqual(carryPlan('nac-dosing', w, { weight: fact(80, 'kg', T0 - 6 * HOUR - 1) }, T0).fills, {});
  assert.equal(carryPlan('nac-dosing', w, { weight: fact(80, 'kg', T0 - 6 * HOUR) }, T0).fills.weight.value, 80);
});

test('out of range and non-positive values are not filled', () => {
  const w = [num('weight', 'Weight', 'kg')];
  for (const v of [0, -3, 0.3, 351, NaN]) assert.deepEqual(carryPlan('nac-dosing', w, { weight: fact(v, 'kg') }, T0).fills, {}, String(v));
  assert.equal(carryPlan('nac-dosing', w, { weight: fact(0.4, 'kg') }, T0).fills.weight.value, 0.4);
  assert.deepEqual(carryPlan('x', [num('age', 'Age', 'years')], { age: fact(130, 'y') }, T0).fills, {});
  assert.deepEqual(carryPlan('hypo-key-temps', [num('temp', 'Temp', '°C')], { temp: fact(20, '°C') }, T0).fills, {});
  // a fact whose value is text (sex) is never a number
  assert.deepEqual(carryPlan('x', [num('age', 'Age', 'years')], { age: { value: 'male' as any, unit: 'y', at: T0, source: 'typed' } }, T0).fills, {});
});

test('a weight box that is not the patient weight is never filled', () => {
  for (const label of ['Ideal Body Weight', 'Adjusted weight', 'Lean body mass', 'Dry weight', 'Predicted body weight', 'IBW', 'PBW']) {
    assert.equal(OTHER_WEIGHT.test(label), true, label);
    assert.deepEqual(carryPlan('x', [num('weight', label, 'kg')], { weight: fact(80, 'kg') }, T0).fills, {}, label);
  }
  assert.deepEqual(carryPlan('x', [num('weight', 'Weight', 'kg', { description: 'Use the ideal body weight' })], { weight: fact(80, 'kg') }, T0).fills, {}, 'description counts');
  assert.equal(carryPlan('x', [num('weight', 'Body weight', 'kg')], { weight: fact(80, 'kg') }, T0).fills.weight.value, 80);
  assert.equal(OTHER_WEIGHT.test('Weight in drywall'), false, 'whole words only');
});

test('a box that is not a points/number-formula box is not filled', () => {
  const p = carryPlan('x', [num('weight', 'Weight', 'kg', { valueIsPoints: false })], { weight: fact(80, 'kg') }, T0);
  assert.deepEqual(p.fills, {}); assert.deepEqual(p.mapped, {});
});

test('peds-dose is never filled', () => {
  const p = carryPlan('peds-dose', [num('weight', 'Weight', 'kg')], { weight: fact(80, 'kg') }, T0);
  assert.deepEqual(p.fills, {}); assert.deepEqual(p.mapped, {}); assert.equal(p.allCarried, false);
});

test('allCarried is true only when every field of the calculator is filled', () => {
  const both = { hr: fact(118, '/min'), sbp: fact(86, 'mmHg') };
  assert.equal(carryPlan('shock-index', SHOCK, both, T0).allCarried, true);
  assert.equal(carryPlan('shock-index', SHOCK, { hr: both.hr }, T0).allCarried, false);
  // a calculator with a toggle can never be fully carried
  assert.equal(carryPlan('nac-dosing', [num('weight', 'Weight', 'kg'), toggle('x', 'Something')], { weight: fact(80, 'kg') }, T0).allCarried, false);
  assert.equal(carryPlan('nac-dosing', [], {}, T0).allCarried, false, 'no fields');
});

test('mapped lists the boxes typing writes to, filled or not', () => {
  const p = carryPlan('shock-index', SHOCK, {}, T0);
  assert.deepEqual(p.mapped, { hr: { key: 'hr', unit: '/min' }, sbp: { key: 'sbp', unit: 'mmHg' } });
  assert.deepEqual(p.fills, {});
});

test('typedFact: a valid in-range number becomes a field fact in the map unit; anything else is nothing', () => {
  const m = { key: 'weight' as const, unit: 'kg' };
  assert.deepEqual(typedFact(m, '90', T0), { value: 90, unit: 'kg', at: T0, source: 'field' });
  for (const t of ['', '0', '-1', 'abc', '1000', '0.1']) assert.equal(typedFact(m, t, T0), null, t);
  assert.equal(typedFact({ key: 'age', unit: 'y' }, '68', T0)!.unit, 'y');
  assert.equal(typedFact({ key: 'temp', unit: '°C' }, '33.5', T0)!.value, 33.5);
});

test('caption text: with and without "typed N ago"', () => {
  assert.equal(carryCaptionText(fact(80, 'kg', T0 - 5 * MIN), T0), 'From this consult');
  assert.equal(carryCaptionText(fact(80, 'kg', T0 - HOUR), T0), 'From this consult', 'exactly 1 h is not older than 1 h');
  assert.equal(carryCaptionText(fact(80, 'kg', T0 - 2 * HOUR), T0), 'From this consult · typed 2 h ago');
  assert.equal(carryCaptionText(fact(80, 'kg', T0 - 150 * MIN), T0), 'From this consult · typed 2 h 30 min ago');
});

test('plate head uses the OLDEST carried fact', () => {
  assert.equal(carryPlateHead([fact(1, 'x', T0 - 10 * MIN), fact(2, 'x', T0 - 3 * HOUR)], T0), 'From this consult · typed 3 h ago');
  assert.equal(carryPlateHead([fact(1, 'x', T0 - 10 * MIN)], T0), 'From this consult');
  assert.equal(carryPlateHead([], T0), '');
});

// ---- where the consult's facts live ----
function world(slots: string[]) {
  const data = new Map<string, string>();
  const storage = { getItem: (k: string) => (data.has(k) ? data.get(k)! : null), setItem: (k: string, v: string) => { data.set(k, v); } };
  const store = createConsultFacts(localStorageAdapter('k', storage));
  const alive = new Set(slots);
  const w = { store, alive, let: null as { slotId: string; treeId: string; at: number } | null,
    /** The app lets an empty slot go: its facts wait for Back. */
    release(slotId: string, treeId: string) { store.releaseSlot(slotId, T0, treeId); alive.delete(slotId); w.let = { slotId, treeId, at: T0 }; },
    deps: { slotExists: (id: string) => alive.has(id), store, waiting: (now: number) => (w.let && now - w.let.at <= 10 * MIN ? w.let : null), currentSlot: (id: string) => w.renamed[id] ?? id },
    renamed: {} as Record<string, string> };
  return w;
}
const W = (v: number) => ({ weight: fact(v, 'kg') });

test('source: a slot that still exists is read, written and cleared through the slot', () => {
  const w = world(['s1']);
  w.store.setFacts('s1', W(80), T0);
  w.store.setPending([], T0, 'nac'); // an unrelated pending must not matter
  const src = consultFactSource({ slotId: 's1', treeId: 'nac' }, T0, w.deps);
  assert.equal(src.kind, 'slot'); assert.equal(src.facts().weight!.value, 80);
  src.set('weight', { value: 90, unit: 'kg', at: T0 + MIN, source: 'field' });
  assert.equal(w.store.getFacts('s1').weight!.value, 90); assert.equal(w.store.getFacts('s1').weight!.source, 'field');
  src.clear('weight');
  assert.deepEqual(w.store.getFacts('s1'), {});
});

test('source: a released slot reads pending, but only for the same consult and only while it holds facts', () => {
  const w = world(['s1']);
  w.store.setFacts('s1', { ...W(80), age: fact(68, 'y') }, T0);
  w.release('s1', 'nac');
  const origin = { slotId: 's1', treeId: 'nac' };
  const src = consultFactSource(origin, T0 + MIN, w.deps);
  assert.equal(src.kind, 'pending'); assert.equal(src.facts().weight!.value, 80);
  src.set('weight', { value: 90, unit: 'kg', at: T0 + 2 * MIN, source: 'field' });
  assert.equal(w.store.pendingFacts(T0 + 3 * MIN).weight!.value, 90);
  src.clear('weight');
  assert.equal(w.store.pendingFacts(T0 + 3 * MIN).weight, undefined);
  assert.equal(w.store.pendingFacts(T0 + 3 * MIN).age!.value, 68, 'the other facts stay');
  // another consult's pending is not this one's
  assert.equal(consultFactSource({ slotId: 's1', treeId: 'dka' }, T0 + MIN, w.deps).kind, 'none');
  // a 10 minute old pending is nothing
  assert.equal(consultFactSource(origin, T0 + 11 * MIN, w.deps).kind, 'none');
});

test('source: nothing to read means nothing is written (no pending is invented)', () => {
  const w = world([]);
  const src = consultFactSource({ slotId: 'gone', treeId: 'nac' }, T0, w.deps);
  assert.equal(src.kind, 'none'); assert.deepEqual(src.facts(), {});
  src.set('weight', { value: 90, unit: 'kg', at: T0, source: 'field' }); src.clear('weight');
  assert.deepEqual(w.store.pendingFacts(T0), {}); assert.deepEqual(w.store.getFacts('gone'), {});
  // pending with no facts left is not a source either
  // numbers waiting with no let-go slot behind them (a Home search on its way to a consult) are nobody's here
  w.store.setPending(readFacts('80kg').facts, T0, 'nac');
  assert.equal(consultFactSource({ slotId: 'gone', treeId: 'nac' }, T0, w.deps).kind, 'none');
});

test('source: pending belongs to the slot that was let go, not to every visit of the same consult', () => {
  const w = world(['s2']);
  w.store.setFacts('s2', W(55), T0); w.release('s2', 'nac'); // patient 2, same consult as patient 1 (s1)
  assert.equal(consultFactSource({ slotId: 's1', treeId: 'nac' }, T0 + MIN, w.deps).kind, 'none');
  assert.equal(consultFactSource({ slotId: 's2', treeId: 'nac' }, T0 + MIN, w.deps).facts().weight!.value, 55);
  w.renamed['s0'] = 's2'; // an earlier id of the same visit
  assert.equal(consultFactSource({ slotId: 's0', treeId: 'nac' }, T0 + MIN, w.deps).facts().weight!.value, 55);
});

test('source: the last waiting number cleared, then another typed: it is stored, with the original waiting time', () => {
  const w = world(['s1']);
  w.store.setFacts('s1', W(80), T0); w.release('s1', 'nac');
  const src = consultFactSource({ slotId: 's1', treeId: 'nac' }, T0, w.deps);
  src.clear('weight');
  assert.deepEqual(src.facts(), {}); assert.equal(src.alive(), true, 'empty, but still this consult');
  assert.equal(src.set('weight', { value: 20, unit: 'kg', at: T0, source: 'field' }), true);
  assert.equal(src.facts().weight!.value, 20); assert.equal(w.store.pendingTree(T0), 'nac');
  assert.deepEqual(w.store.pendingFacts(T0 + 11 * MIN), {}, 'the wait was not extended');
});

test('source: a consult that is gone stores nothing, says so, and is not "no number"', () => {
  const w = world(['s1']);
  w.store.setFacts('s1', W(80), T0);
  const src = consultFactSource({ slotId: 's1', treeId: 'nac' }, T0, w.deps);
  w.alive.delete('s1'); // closed in another tab
  assert.equal(src.alive(), false);
  assert.equal(src.set('weight', { value: 20, unit: 'kg', at: T0, source: 'field' }), false);
  w.let = { slotId: 's9', treeId: 'nac', at: T0 };
  const other = consultFactSource({ slotId: 's9', treeId: 'nac' }, T0, w.deps);
  w.let = null; // dropped: Home
  assert.equal(other.alive(), false); assert.equal(other.set('weight', { value: 20, unit: 'kg', at: T0, source: 'field' }), false);
  assert.equal(w.store.pendingTree(T0), null, 'no pending is invented');
});
