import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { readFacts, formatFact, formatChips, factsToStrip, FACT_KEYS } from '../src/services/typed-facts.ts';

const doc = JSON.parse(fs.readFileSync(new URL('./typed-facts.presentations.json', import.meta.url), 'utf8'));
const cases: Array<{ group: string; q: string; facts: Array<{ key: string; value: number | string; unit: string }>; rule?: string; rest?: string }> = doc.cases;
const kn = (c: any) => (c.known ? { knownNames: new Set<string>(c.known) } : undefined);
const slim = (fs: any[]) => fs.map((f) => ({ key: f.key, value: f.value, unit: f.unit }));

test('the test set is big enough and has the four groups', () => {
  assert.ok(cases.length >= 150, 'at least 150 typed lines');
  for (const g of ['reads', 'collisions', 'out-of-range', 'bedside']) assert.ok(cases.some((c) => c.group === g), 'group ' + g);
});

test('every case reads exactly the expected facts (and rest, where given)', () => {
  for (const c of cases) {
    const r = readFacts(c.q, kn(c));
    assert.deepEqual(slim(r.facts), c.facts, `"${c.q}" [${c.rule ?? c.group}]`);
    if (c.rest !== undefined) assert.equal(r.rest, c.rest, `rest of "${c.q}"`);
  }
});

test('collisions read nothing and leave the query as the rest', () => {
  const col = cases.filter((c) => c.group === 'collisions');
  assert.ok(col.length >= 40);
  for (const c of col) {
    const r = readFacts(c.q, kn(c));
    assert.deepEqual(r.facts, [], `"${c.q}" must read nothing`);
    assert.equal(r.rest, c.q.replace(/\s+/g, ' ').trim());
  }
});

test('every locked rule has at least two cases', () => {
  const rules = ['age-needs-marker', 'mf-range', 'labelled-first', 'label-after-number', 'vitamin-and-dose-units', 'glucose-low-needs-unit',
    'kg-not-after-slash', 'bp-needs-diastolic', 'sex-words', 'pediatric-handoff', 'same-key-twice', 'range', 'label-required'];
  for (const rule of rules) assert.ok(cases.filter((c) => c.rule === rule).length >= 2, rule);
});

test('a fact span is exactly the typed text, never overlaps another, and every key is known', () => {
  for (const c of cases) {
    const { facts } = readFacts(c.q, kn(c));
    const seen: Array<[number, number]> = [];
    for (const f of facts) {
      assert.equal(c.q.slice(f.span[0], f.span[1]), f.text, c.q);
      assert.ok(FACT_KEYS.includes(f.key));
      if (f.key !== 'dbp') for (const s of seen) assert.ok(f.span[1] <= s[0] || f.span[0] >= s[1], 'overlap in ' + c.q);
      if (f.key !== 'dbp') seen.push(f.span);
    }
  }
});

test('the query is never changed: only rest differs, and rest holds every character that is not a fact', () => {
  const q = '68yo male k 6.8 what do i give';
  const r = readFacts(q);
  assert.equal(q, '68yo male k 6.8 what do i give');
  assert.equal(r.rest, 'what do i give');
});

test('age needs a marker: a bare leading integer is never an age', () => {
  assert.deepEqual(readFacts('68 weak dizzy').facts, []);
  assert.deepEqual(readFacts('90 chest pain').facts, []);
  assert.deepEqual(readFacts('68 y weak').facts, []);                         // a bare "68 y" is a duration, not an age
  assert.deepEqual(slim(readFacts('68yo weak').facts), [{ key: 'age', value: 68, unit: 'y' }]);
});

test('M/F form: 18-94 only; Fahrenheit never becomes an age', () => {
  assert.deepEqual(slim(readFacts('94F').facts), [{ key: 'age', value: 94, unit: 'y' }, { key: 'sex', value: 'female', unit: '' }]);
  assert.deepEqual(readFacts('95F').facts, []);
  assert.deepEqual(slim(readFacts('temp 100 f').facts), [{ key: 'temp', value: 100, unit: '°F' }]);
});

test('same key twice reads neither; a different key is unaffected', () => {
  assert.deepEqual(readFacts('k 6.8 k 5.1 na 118').facts, []);                // k twice reads neither, and na sits after digits
  assert.deepEqual(slim(readFacts('na 118 k 6.8 k 5.1').facts), []);
  assert.deepEqual(slim(readFacts('68yo na 118').facts), [{ key: 'age', value: 68, unit: 'y' }, { key: 'na', value: 118, unit: 'mEq/L' }]);
});

test('sbp and dbp format as one chip; chips carry their keys so a remove takes both', () => {
  const r = readFacts('bp 82/40 hr 140 80 kg 68M k 6.8');
  const chips = formatChips(r.facts);
  assert.deepEqual(chips.map((c) => c.label), ['68 y', 'M', '80 kg', 'K 6.8', 'HR 140', 'BP 82/40']);
  assert.deepEqual(chips.find((c) => c.label === 'BP 82/40')!.keys, ['sbp', 'dbp']);
  assert.equal(factsToStrip(r.facts), '68 y · M · 80 kg · K 6.8 · HR 140 · BP 82/40');
});

test('formatFact', () => {
  const one = (q: string) => formatFact(readFacts(q).facts[0]);
  assert.equal(one('68yo'), '68 y');
  assert.equal(one('6 mo old'), '6 mo');
  assert.equal(one('80 kg'), '80 kg');
  assert.equal(one('k 6.8'), 'K 6.8');
  assert.equal(one('sat 88'), 'SpO2 88%');
  assert.equal(one('temp 39.2'), 'Temp 39.2 °C');
  assert.equal(one('temp 101.4'), 'Temp 101.4 °F');
  assert.equal(one('sbp 82'), 'SBP 82');
});

test('readFacts never throws', () => {
  for (const bad of [undefined, null, 5, {}, [], '', ' ', '\u0000', 'k'.repeat(10000), '(((', '😀 k 6.8 😀']) {
    const r = readFacts(bad as any);
    assert.ok(Array.isArray(r.facts) && typeof r.rest === 'string');
  }
  assert.deepEqual(slim(readFacts('k 6.8 😀').facts), [{ key: 'k', value: 6.8, unit: 'mEq/L' }]);
});

test('long and hostile input stays fast', () => {
  const t0 = Date.now();
  readFacts('k '.repeat(5000) + '6.8');
  readFacts(('68 ' + 'y ').repeat(3000));
  readFacts(('k 6.8 ').repeat(3000));
  readFacts(('68yo m ').repeat(2000));
  assert.ok(Date.now() - t0 < 1500);
});

test('a lab value shows the digits as typed (trailing zero kept), value stays numeric', () => {
  const show = (q: string) => factsToStrip(readFacts(q).facts);
  assert.equal(show('k 4.0'), 'K 4.0');
  assert.equal(show('ph 7.10'), 'pH 7.10');
  assert.equal(show('cr 1.0'), 'Cr 1.0');
  assert.equal(show('temp 39.0'), 'Temp 39.0 °C');
  assert.equal(show('bp 120/80'), 'BP 120/80');
  assert.equal(show('na 128'), 'Na 128');
  assert.equal(show('k 6.8'), 'K 6.8');
  assert.equal(show('68yo male k 4.0'), '68 y · M · K 4.0');
  assert.equal(readFacts('k 4.0').facts[0].value, 4);
});

test('shown is ignored when it does not match the value', () => {
  assert.equal(formatFact({ key: 'k', value: 4, unit: 'mEq/L', shown: '9.0' }), 'K 4');
  assert.equal(formatFact({ key: 'k', value: 4, unit: 'mEq/L', shown: 'x' }), 'K 4');
  assert.equal(formatFact({ key: 'k', value: 4, unit: 'mEq/L' }), 'K 4');
});
