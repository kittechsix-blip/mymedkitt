import test from 'node:test';
import assert from 'node:assert/strict';
import { ageAdjustedDdimer, AGE_ADJUSTED_DDIMER_CALCULATOR as calc } from '../src/components/age-adjusted-ddimer.ts';

const FEU_NG = 1, FEU_UG = 2, DDU_NG = 3, DDU_UG = 4;

test('age 72, 650 ng/mL FEU: negative age-adjusted (cutoff 720), would be positive at 500', () => {
  const r = ageAdjustedDdimer(72, 650, FEU_NG)!;
  assert.equal(r.cutoffNg, 720); assert.equal(r.below, true); assert.equal(r.rescuedByAge, true);
  const out = calc.computeResult!({ age: 72, ddimer: 650, unit: FEU_NG });
  assert.equal(out.label, 'BELOW AGE-ADJUSTED CUTOFF');
  assert.match(out.description, /would be positive at the conventional 500 ng\/mL FEU/);
});

test('age 72, 0.65 ug/mL FEU: converted, negative, cutoff shown as 0.72 ug/mL FEU', () => {
  const r = ageAdjustedDdimer(72, 0.65, FEU_UG)!;
  assert.equal(r.ddNg, 650); assert.equal(r.cutoffNg, 720); assert.equal(r.below, true);
  const out = calc.computeResult!({ age: 72, ddimer: 0.65, unit: FEU_UG });
  assert.match(out.description, /0\.72 µg\/mL FEU/);
});

test('age 45, 600 ng/mL FEU: positive (cutoff 500, no age adjustment)', () => {
  const r = ageAdjustedDdimer(45, 600, FEU_NG)!;
  assert.equal(r.cutoffNg, 500); assert.equal(r.below, false);
  assert.equal(calc.computeResult!({ age: 45, ddimer: 600, unit: FEU_NG }).label, 'AT OR ABOVE CUTOFF');
});

test('age 72, 400 ng/mL DDU: positive (cutoff 360)', () => {
  const r = ageAdjustedDdimer(72, 400, DDU_NG)!;
  assert.equal(r.cutoffNg, 360); assert.equal(r.below, false);
  assert.equal(ageAdjustedDdimer(72, 0.4, DDU_UG)!.below, false);
  assert.equal(ageAdjustedDdimer(72, 350, DDU_NG)!.below, true);
});

test('age exactly 50 uses 500; age 51 uses 510; value equal to cutoff is positive', () => {
  assert.equal(ageAdjustedDdimer(50, 499, FEU_NG)!.cutoffNg, 500);
  assert.equal(ageAdjustedDdimer(50, 499, FEU_NG)!.below, true);
  assert.equal(ageAdjustedDdimer(50, 500, FEU_NG)!.below, false);
  assert.equal(ageAdjustedDdimer(51, 505, FEU_NG)!.cutoffNg, 510);
  assert.equal(ageAdjustedDdimer(72, 720, FEU_NG)!.below, false);
  assert.equal(ageAdjustedDdimer(72, 0.72, FEU_UG)!.below, false);
});

test('headline is the cutoff; 0.3% failure rate appears only in the age-rescued band', () => {
  const rescued = calc.computeResult!({ age: 72, ddimer: 650, unit: FEU_NG });
  assert.equal(rescued.value, 'Cutoff 720 ng/mL FEU');
  assert.match(rescued.description, /ADJUST-PE 3-month failure rate in this band 0\.3%/);
  const low = calc.computeResult!({ age: 72, ddimer: 300, unit: FEU_NG });
  assert.equal(low.label, 'BELOW AGE-ADJUSTED CUTOFF');
  assert.ok(!/0\.3%/.test(low.description));
  assert.ok(!/0\.3%/.test(calc.computeResult!({ age: 40, ddimer: 300, unit: FEU_NG }).description));
  assert.equal(calc.computeResult!({ age: 72, ddimer: 0.9, unit: FEU_UG }).value, 'Cutoff 0.72 µg/mL FEU');
});

test('missing or invalid inputs give no result', () => {
  assert.equal(ageAdjustedDdimer(0, 500, FEU_NG), null);
  assert.equal(ageAdjustedDdimer(60, 0, FEU_NG), null);
  assert.equal(calc.computeResult!({ age: 60, ddimer: 0, unit: FEU_NG }).label, 'Enter age and D-dimer');
});

test('description and thresholdNote render as plain text: no markdown links', () => {
  assert.ok(!calc.description.includes('](#'));
  assert.ok(!calc.thresholdNote.includes('](#'));
  for (const f of calc.fields) assert.ok(!(f.description ?? '').includes('](#'));
});

test('no em dashes in user-facing text', () => {
  const text = JSON.stringify([calc.description, calc.thresholdNote, calc.fields, calc.citations,
    calc.computeResult!({ age: 72, ddimer: 650, unit: FEU_NG }), calc.computeResult!({ age: 72, ddimer: 900, unit: DDU_NG })]);
  assert.ok(!text.includes(String.fromCharCode(0x2014)));
});
