import test from 'node:test';
import assert from 'node:assert/strict';
import { NM_INTUBATION_CALCULATOR as calc } from '../src/components/nm-intubation.ts';
import { readFileSync } from 'node:fs';

const run = (v: Record<string, number>) => calc.computeResult!({ condition: 1, ...v });
const COLOR_PRIMARY = '--color-primary';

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

test('NIF: |NIF| under 40 is tier 2 (either sign); -35 and -31 are tier 2; -40 and -45 are not', () => {
  assert.equal(run({ nif: -25 }).label, 'HIGH RISK, ICU NOW');
  assert.equal(run({ nif: 25 }).value, 'Tier 2');
  assert.equal(run({ nif: -35 }).value, 'Tier 2');
  assert.equal(run({ nif: 35 }).value, 'Tier 2');
  assert.equal(run({ nif: -31 }).value, 'Tier 2');
  assert.equal(run({ nif: -39 }).value, 'Tier 2');
  assert.match(run({ nif: -35 }).description, /NIF weaker than -40 cmH2O \(EAN\/PNS 2023: elective ventilation should be considered imminently; Lawn 2001 used -30\)/);
  assert.equal(run({ nif: -40 }).value, 'Tier 3');
  assert.equal(run({ nif: -45 }).value, 'Tier 3');
  assert.equal(calc.fields.find(f => f.name === 'nif')!.allowNegative, true);
});

test('tier 3 colour is primary; nothing measured says so, measured values do not', () => {
  const none = run({});
  assert.equal(none.colorVar, COLOR_PRIMARY);
  assert.match(none.description, /Nothing measured yet\. Enter FVC and NIF; the trend matters more than one value\./);
  const measured = run({ fvc: 40, nif: -60, mep: 80 });
  assert.equal(measured.value, 'Tier 3');
  assert.ok(!/Nothing measured yet/.test(measured.description));
});

test('FVC fell 50% or more in under 24 h: tier 1', () => {
  const r = run({ fvcHalf: 1 });
  assert.equal(r.value, 'Tier 1');
  assert.match(r.description, /FVC fall of 50% in under 24 h \(EAN\/PNS 2023: likely needs ventilation\)/);
});

test('no condition selected: prompt shown, no condition notes', () => {
  const d = calc.computeResult!({ condition: 0 }).description;
  assert.match(d, /\*\*CONDITION:\*\* Pick the condition above for GBS, MG or botulism notes\./);
  assert.ok(!/GUILLAIN-BARRE:\*\*|MYASTHENIC CRISIS:\*\*|BOTULISM:\*\*/.test(d));
  assert.equal(calc.fields[0].selectOptions![0].label, 'Select condition');
  assert.equal(calc.fields[0].selectOptions![0].points, 0);
  assert.match(calc.computeResult!({ condition: 2 }).description, /the larger 2008 series supports 45/);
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
