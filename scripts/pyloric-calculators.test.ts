import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  psFluids, psPreopReady, hollidaySegarMlPerHr, PS_FLUIDS_CALCULATOR as fluids, PS_PREOP_CALCULATOR as preop,
} from '../src/data/pyloric-calculators.ts';

test('Holliday-Segar 4-2-1: 3.5 kg = 14, 10 kg = 40, 12 kg = 44, 25 kg = 65 mL/hr', () => {
  assert.equal(hollidaySegarMlPerHr(3.5), 14);
  assert.equal(hollidaySegarMlPerHr(10), 40);
  assert.equal(hollidaySegarMlPerHr(12), 44);
  assert.equal(hollidaySegarMlPerHr(25), 65);
});
test('both published boluses are returned, 10 and 20 mL/kg', () => {
  const r = psFluids(4);
  assert.equal(r.bolus10Ml, 40);
  assert.equal(r.bolus20Ml, 80);
});
test('1.5 times maintenance and the Glasgow 150 and 100 mL/kg/day rates', () => {
  const r = psFluids(4);
  assert.equal(r.maintenanceMlHr, 16);
  assert.equal(r.maintenance1_5xMlHr, 24);
  assert.equal(r.glasgow150MlHr, 25);
  assert.ok(Math.abs(r.glasgow100MlHr - 16.6667) < 0.001);
});
test('Dalton bolus count: chloride 97 gives two, 98 gives zero, 85 gives two, 84 gives three, blank gives null', () => {
  assert.equal(psFluids(4, 97).daltonBoluses, 2);
  assert.equal(psFluids(4, 98).daltonBoluses, 0);
  assert.equal(psFluids(4, 85).daltonBoluses, 2);
  assert.equal(psFluids(4, 84).daltonBoluses, 3);
  assert.equal(psFluids(4).daltonBoluses, null);
});
test('weight outside 1 to 15 kg or empty prints no volumes', () => {
  assert.equal(psFluids(0.5).valid, false);
  assert.equal(psFluids(16).valid, false);
  assert.equal(psFluids(undefined).valid, false);
  assert.match(fluids.computeResult({}).value, /Enter a weight/);
  const out = fluids.computeResult({ weight: 40 });
  assert.match(out.value, /Check the weight/);
  assert.doesNotMatch(out.description, /mL\/hr/);
});
test('fluid output shows both boluses with their sources and picks neither', () => {
  const out = fluids.computeResult({ weight: 4, chloride: 90 });
  assert.match(out.description, /10 mL\/kg = 40 mL[^\n]*Glasgow/);
  assert.match(out.description, /20 mL\/kg = 80 mL[^\n]*CHOC/);
  assert.match(out.description, /DOES NOT PICK A BOLUS/);
  assert.match(out.description, /two boluses of 20 mL\/kg/);
  assert.equal(out.value, '40 to 80 mL bolus');
});
test('fluid output lists every source fluid type and never says hyperchloremic', () => {
  const out = fluids.computeResult({ weight: 4 });
  assert.match(out.description, /D5 normal saline/);
  assert.match(out.description, /10 mmol KCl per 500 mL/);
  assert.match(out.description, /10 to 20 mEq\/L potassium/);
  assert.doesNotMatch(JSON.stringify([out, fluids]), /hyperchloremic/i);
});

test('Delphi boundaries: chloride 100 met, 99 not; bicarbonate 25 met, 26 not; potassium 3.5 met, 3.4 not', () => {
  const st = (i: Parameters<typeof psPreopReady>[0], n: number) => psPreopReady(i).targets[n].status;
  assert.equal(st({ chloride: 100 }, 0), 'met');
  assert.equal(st({ chloride: 99 }, 0), 'notMet');
  assert.equal(st({ bicarbonate: 25 }, 1), 'met');
  assert.equal(st({ bicarbonate: 26 }, 1), 'notMet');
  assert.equal(st({ potassium: 3.5 }, 2), 'met');
  assert.equal(st({ potassium: 3.4 }, 2), 'notMet');
});
test('glucose is compared in mmol/L: 72 mg/dL met, 70 mg/dL not', () => {
  assert.equal(psPreopReady({ glucoseMgDl: 72.1 }).targets[3].status, 'met');
  assert.equal(psPreopReady({ glucoseMgDl: 70 }).targets[3].status, 'notMet');
  assert.ok(Math.abs(psPreopReady({ glucoseMgDl: 90 }).glucoseMmol! - 4.9956) < 0.001);
});
test('unentered fields are not judged', () => {
  const r = psPreopReady({ chloride: 101 });
  assert.equal(r.metCount, 1);
  assert.equal(r.notEnteredCount, 3);
  assert.match(preop.computeResult({}).value, /Enter labs/);
});
test('bicarbonate 27 is outside Delphi (under 26) but within Glasgow (under 28), CHOC and OpenAnesthesia', () => {
  const r = psPreopReady({ bicarbonate: 27 });
  assert.equal(r.targets[1].status, 'notMet');
  const by = Object.fromEntries(r.bicarbContext.map((c) => [c.source, c.met]));
  assert.equal(by['NHS Greater Glasgow and Clyde'], true);
  assert.equal(by['CHOC care guideline 2024'], true);
  assert.equal(by['OpenAnesthesia 2024'], true);
});
test('bicarbonate 30 is within CHOC (30 or less) but not OpenAnesthesia (under 30) or Dalton', () => {
  const r = psPreopReady({ bicarbonate: 30 });
  const by = Object.fromEntries(r.bicarbContext.map((c) => [c.source, c.met]));
  assert.equal(by['CHOC care guideline 2024'], true);
  assert.equal(by['OpenAnesthesia 2024'], false);
  assert.equal(by['Dalton 2016 (definition of abnormal)'], false);
});
test('high potassium points to congenital adrenal hyperplasia', () => {
  assert.match(psPreopReady({ potassium: 5.5 }).notes.join(' '), /congenital adrenal hyperplasia/);
});
test('UI: output supports a decision and never declares the infant ready for surgery', () => {
  const all = preop.computeResult({ chloride: 102, bicarbonate: 22, potassium: 4, glucose: 80 });
  assert.equal(all.label, 'All four targets met');
  assert.equal(all.colorVar, '--color-success');
  assert.match(all.description, /DOES NOT MAKE ONE/);
  assert.doesNotMatch(all.description, /ready for (surgery|theatre|the OR)|cleared for/i);
  const some = preop.computeResult({ chloride: 95, bicarbonate: 33 });
  assert.equal(some.colorVar, '--color-warning');
  assert.match(some.value, /0 of 2/);
});
test('calculator definitions have no links in description or thresholdNote and no forbidden word', () => {
  for (const c of [fluids, preop]) {
    assert.doesNotMatch(c.description, /\]\(#/);
    assert.doesNotMatch(c.thresholdNote, /\]\(#/);
    assert.doesNotMatch(JSON.stringify(c.citations), /hyperchloremic/i);
  }
});
