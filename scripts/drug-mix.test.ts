// Drug window infusion mix labels (r06): the pure rule. Run: node --test scripts/drug-mix.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { findRecipes, planMix } from '../src/components/drug-mix.ts';

const cells = (s: string): string[][] => planMix(s).map((g) => g.map((r) => [r.amt, r.vol + (r.dil ? r.sp + r.dil + (r.alt ?? '') : ''), r.brConc ?? r.eqConc ?? ''].join('|')));

test('bracketed strength: three cells', () => {
  const r = findRecipes('Mix 1 mg in 100 mL NS (10 mcg/mL) and run.');
  assert.equal(r.length, 1);
  assert.equal(r[0].amt, '1 mg'); assert.equal(r[0].vol, '100 mL'); assert.equal(r[0].dil, 'NS'); assert.equal(r[0].brConc, '10 mcg/mL');
});

test('"=" strength is taken as written', () => {
  const r = findRecipes('100 units in 100 mL NS = 1 U/mL.');
  assert.equal(r.length, 1); assert.equal(r[0].eqConc, '1 U/mL'); assert.equal(r[0].brConc, undefined);
});

test('no stated strength: two cells, nothing is computed', () => {
  const r = findRecipes('20 units in 1 L NS');
  assert.equal(r.length, 1); assert.equal(r[0].brConc ?? r[0].eqConc, undefined);
});

test('"(or LR)" stays with the Bag cell', () => {
  const r = findRecipes('20 units in 1L NS (or LR) over 4 h');
  assert.equal(r[0].dil, 'NS'); assert.equal(r[0].alt, ' (or LR)');
});

test('two recipes joined only by " or " are one stacked group', () => {
  const g = planMix('4 mg in 250 mL D5W (16 mcg/mL) or 8 mg in 250 mL (32 mcg/mL)');
  assert.equal(g.length, 1); assert.equal(g[0].length, 2);
  assert.equal(g[0][1].brConc, '32 mcg/mL');
});

test('recipes with other words between stay separate groups', () => {
  assert.equal(planMix('150 mEq in 1 L D5W, then 100 mEq in 1 L D5W').length, 2);
});

test('diluent list with slash', () => {
  assert.deepEqual(cells('150 mEq in 1 L D5W/sterile water'), [['150 mEq|1 L D5W/sterile water|']]);
});

test('not a bag: syringes, per-kg, tiny volumes, "IV" between amount and "in", preceded by letter or slash', () => {
  for (const s of ['0.1 mg/kg', '2 g diluted in 10 mL', '500 mg in 5 mL', '50 mg IV in 50 mL', '2,000 mg IV in 100 mL', 'x5 mg in 100 mL', '1 mg/5 mg in 100 mL', 'mg/kg in 250 mL', '1.5 mg in 49 mL NS', 'A1 mg in 250 mL NS']) {
    assert.equal(findRecipes(s).length, 0, s);
  }
});

test('thousands comma is a bag', () => {
  const r = findRecipes('10 mg in 1,000 mL NS');
  assert.equal(r.length, 1); assert.equal(r[0].vol, '1,000 mL');
});

test('ranges, comparators, partial units are not recipes', () => {
  for (const s of ['1–2 g in 100 mL NS', '1 to 2 mg in 250 mL NS', '4 or 8 mg in 250 mL', '≥4 mg in 250 mL', '20 units in 1 Liter NS', '5 mg in 250 mL/hr']) {
    assert.equal(findRecipes(s).length, 0, s);
  }
});

test('"= 16 mcg/mL/min" is not a stated strength', () => {
  const r = findRecipes('4 mg in 250 mL = 16 mcg/mL/min');
  assert.equal(r.length === 0 || (r[0].brConc ?? r[0].eqConc) === undefined, true);
});

test('bag rule: 50 mL is a bag', () => {
  assert.equal(findRecipes('50 mg in 50 mL saline').length, 1);
});
