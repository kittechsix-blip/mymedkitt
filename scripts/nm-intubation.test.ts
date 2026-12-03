import test from 'node:test';
import assert from 'node:assert/strict';
import { NM_INTUBATION_CALCULATOR as calc } from '../src/components/nm-intubation.ts';
import { readFileSync } from 'node:fs';

const run = (v: Record<string, number>) => calc.computeResult!({ condition: 1, ...v });

test('nothing entered: tier 3, not at threshold', () => {
  const r = run({});
  assert.equal(r.value, 'Tier 3');
  assert.equal(r.label, 'NOT AT THRESHOLD');
});

test('FVC 18 mL/kg: tier 1; FVC 20 is included, 21 is not', () => {
  assert.equal(run({ fvc: 18 }).label, 'INTUBATION THRESHOLD REACHED');
  assert.equal(run({ fvc: 20 }).value, 'Tier 1');
  assert.equal(run({ fvc: 21 }).value, 'Tier 3');
});

test('NIF -25 alone: tier 2; magnitude 25 gives the same; -30 and -45 do not trigger', () => {
  assert.equal(run({ nif: -25 }).label, 'HIGH RISK, ICU NOW');
  assert.equal(run({ nif: 25 }).value, 'Tier 2');
  assert.equal(run({ nif: -30 }).value, 'Tier 3');
  assert.equal(run({ nif: 30 }).value, 'Tier 3');
  assert.equal(run({ nif: -45 }).value, 'Tier 3');
});

test('MEP below 40, FVC fall, and any clinical sign each give tier 2', () => {
  assert.equal(run({ mep: 35 }).value, 'Tier 2');
  assert.equal(run({ mep: 40 }).value, 'Tier 3');
  for (const k of ['fvcFall', 'weakCough', 'staccato', 'accessory', 'paradoxical', 'neckFlexor', 'sbc', 'rapid']) {
    assert.equal(run({ [k]: 1 }).value, 'Tier 2', k);
  }
});

test('hypoxemia/hypercapnia or cannot protect airway: tier 1 even with other tier 2 findings', () => {
  assert.equal(run({ gasAbnormal: 1 }).value, 'Tier 1');
  assert.equal(run({ airway: 1, nif: -25 }).value, 'Tier 1');
});

test('condition notes switch with the selected condition', () => {
  assert.match(calc.computeResult!({ condition: 1 }).description, /GUILLAIN-BARRE:\*\* Check \[EGRIS/);
  assert.match(calc.computeResult!({ condition: 2 }).description, /MYASTHENIC CRISIS:\*\* BiPAP may avoid intubation/);
  assert.match(calc.computeResult!({ condition: 3 }).description, /BOTULISM:\*\* The CDC 2021 guideline gives no botulism-specific/);
  const d = calc.computeResult!({ condition: 3 }).description;
  assert.ok(!/GUILLAIN-BARRE:\*\*/.test(d) && !/MYASTHENIC CRISIS:\*\*/.test(d));
});

test('NIF field description says either sign is accepted', () => {
  const f = calc.fields.find(x => x.name === 'nif')!;
  assert.match(f.description!, /negative number.*magnitude.*absolute value/);
});

test('no em dashes; no markdown links in description, thresholdNote or field descriptions; no bold inside bullets', () => {
  const plain = [calc.description, calc.thresholdNote, ...calc.fields.map(f => f.description || '')];
  for (const t of plain) { assert.ok(!t.includes('](#')); assert.ok(!t.includes('**')); }
  const out = [1, 2, 3].flatMap(c => [{}, { fvc: 10 }, { nif: -20 }].map(v => calc.computeResult!({ condition: c, ...v }).description));
  const all = [JSON.stringify(calc), ...out].join('\n');
  assert.ok(!all.includes('—') && !all.includes('–'));
  for (const d of out) for (const line of d.split('\n')) if (line.startsWith('•')) assert.ok(!line.includes('**'), line);
});

test('toolbars: GBS retargeted, MG and botulism added (source text)', () => {
  const src = readFileSync(new URL('../src/data/toolbar-configs.ts', import.meta.url), 'utf8');
  const block = (key: string) => src.slice(src.indexOf(`'${key}': [`)).split('\n  ],')[0];
  const item = "action: 'calculator', target: 'nm-intubation' }";
  assert.match(block('guillain-barre'), new RegExp("id: 'gbs-intubation', label: 'Intubate\\?'.*" + item));
  assert.match(block('myasthenia-gravis'), new RegExp("id: 'mg-intubate', label: 'Intubate\\?'.*" + item));
  assert.match(block('botulism'), new RegExp("id: 'bot-intubate', label: 'Intubate\\?'.*" + item));
});
