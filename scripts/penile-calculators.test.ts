import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lidocainePlainMax, floorTo, PEN_LA_MAX_CALCULATOR as calc } from '../src/data/penile-calculators.ts';

test('70 kg: 4.5 mg/kg = 315 mg, so the 300 mg cap applies; 30 mL of 1%, 15 mL of 2%', () => {
  const r = lidocainePlainMax(70);
  assert.equal(r.mgByWeight, 315);
  assert.equal(r.maxMg, 300);
  assert.equal(r.capApplies, true);
  assert.equal(r.ml[0].ml, 30);
  assert.equal(r.ml[1].ml, 15);
});
test('60 kg: 270 mg, cap does not apply; 27 mL of 1%, 13.5 mL of 2%', () => {
  const r = lidocainePlainMax(60);
  assert.equal(r.maxMg, 270);
  assert.equal(r.capApplies, false);
  assert.equal(r.ml[0].ml, 27);
  assert.equal(r.ml[1].ml, 13.5);
});
test('boundary: 66.6 kg is under the cap, 66.7 kg is over it', () => {
  assert.equal(lidocainePlainMax(66.6).capApplies, false);
  assert.equal(lidocainePlainMax(66.7).capApplies, true);
});
test('mL comes from the unrounded mg (33.3 kg = 149.85 mg = 14.985 mL of 1%)', () => {
  const r = lidocainePlainMax(33.3);
  assert.ok(Math.abs(r.maxMg - 149.85) < 1e-9);
  assert.ok(Math.abs(r.ml[0].ml - 14.985) < 1e-9);
});
test('empty, zero, negative or out-of-range weight prints no volumes', () => {
  for (const w of [undefined, 0, -5, NaN, 0.5, 301]) assert.equal(lidocainePlainMax(w as number).valid, false);
  assert.match(calc.computeResult({}).value, /Enter a weight/);
  const out = calc.computeResult({ weight: 400 });
  assert.match(out.value, /Check the weight/);
  assert.doesNotMatch(out.description, /plain lidocaine \(/i);
});
test('output prints bupivacaine as label text only, with no mg/kg calculation', () => {
  const out = calc.computeResult({ weight: 80 });
  assert.match(out.description, /400 mg in 24 hours/);
  assert.match(out.description, /no mg\/kg dosing statement/);
  assert.doesNotMatch(out.description, /bupivacaine[^\n]*\d+(\.\d+)? mL/i);
});
test('output format: bold uppercase headers, bullets, blank lines, DOES NOT SET A DOSE', () => {
  const out = calc.computeResult({ weight: 80 });
  assert.match(out.description, /\*\*ADULT LABEL FIGURE: PLAIN LIDOCAINE/);
  assert.match(out.description, /• /);
  assert.match(out.description, /\n\n\*\*MAXIMUM VOLUME AT THE LABEL FIGURE/);
  assert.match(out.description, /DOES NOT SET A DOSE/);
  assert.equal(out.value, '300 mg plain lidocaine, adult label figure (more cautious figure 240 mg)');
  assert.equal(out.label, 'Adult label figure for 80 kg');
});
test('more cautious figure (3 mg/kg) is shown beside the label figure, mg and mL separate', () => {
  const r = lidocainePlainMax(70);
  assert.equal(r.cautiousMg, 210);
  assert.equal(r.cautiousMl[0].ml, 21);
  assert.equal(r.cautiousMl[1].ml, 10.5);
  const out = calc.computeResult({ weight: 70 });
  assert.match(out.description, /MORE CAUTIOUS FIGURE/);
  assert.match(out.description, /\*\*210 mg\*\* for 70 kg/);
  assert.match(out.description, /\*\*21 mL\*\* of 1%/);
  assert.match(out.value, /more cautious figure 210 mg/);
});
test('under 22 kg: label maximum is under 100 mg, danger line printed, no card volume printed', () => {
  const r = lidocainePlainMax(20);
  assert.equal(r.maxMg, 90);
  assert.equal(r.belowAdultBlock, true);
  const out = calc.computeResult({ weight: 20 });
  assert.match(out.description, /^\*\*DANGER: A STANDARD ADULT BLOCK VOLUME MAY EXCEED THIS PATIENT'S MAXIMUM/);
  assert.match(out.description, /pharmacy or anesthesia/);
  assert.equal(out.colorVar, '--color-danger');
  assert.doesNotMatch(out.description, /10 mL|FOR REFERENCE/);
});
test('adult weight prints no danger line and no unverified block volume', () => {
  assert.equal(lidocainePlainMax(70).belowAdultBlock, false);
  assert.doesNotMatch(calc.computeResult({ weight: 70 }).description, /DANGER|10 mL|FOR REFERENCE/);
});
test('displayed mg and mL round down, never up (33.3 kg: 149.85 mg shows 149 mg, 14.985 mL shows 14.9 mL)', () => {
  const out = calc.computeResult({ weight: 33.3 });
  assert.match(out.value, /^149 mg plain lidocaine/);
  assert.doesNotMatch(out.value, /^150 mg/);
  assert.match(out.description, /\*\*14\.9 mL\*\* of 1%/);
  assert.match(out.description, /\*\*7\.4 mL\*\* of 2%/);
  assert.match(out.description, /4\.5 mg\/kg gives \*\*149\.8 mg\*\*/);
  assert.equal(floorTo(29.999999999999996, 0), 30);
  assert.equal(floorTo(149.85, 0), 149);
});
test('definition has no links in description or thresholdNote and cites the labels', () => {
  assert.doesNotMatch(calc.description, /\]\(#/);
  assert.doesNotMatch(calc.thresholdNote, /\]\(#/);
  assert.equal(calc.citations.length, 4); // 3 FDA labels + the 2025 penile-block toxicity review quoted in the threshold note (2026-12-12)
});

test('120 kg: the more cautious figure never exceeds the label maximum (300 mg, 30 mL of 1%, 15 mL of 2%)', () => {
  const r = lidocainePlainMax(120);
  assert.equal(r.maxMg, 300);
  assert.equal(r.cautiousMg, 300);
  assert.equal(r.cautiousMl.find((m) => m.percent === 1)!.ml, 30);
  assert.equal(r.cautiousMl.find((m) => m.percent === 2)!.ml, 15);
  assert.ok(lidocainePlainMax(200).cautiousMg <= 300);
});
