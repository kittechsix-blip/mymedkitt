import { calculatorSource } from './refactor-proof/calculator-source.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gapReport, gapPlace, ETCO2_GAP } from '../docs/data/etco2-gap.js';
import { dkaScreenReport, ETCO2_DKA_SCREEN } from '../docs/data/etco2-dka-screen.js';

const text = (r: { lines: { heading: string; bullets: string[] }[] }) => r.lines.flatMap(l => [l.heading, ...l.bullets]).join('\n');

// ---------------------------------------------------------------- gap

test('gap: arithmetic and dead space fraction', () => {
  const r = gapReport({ paco2: 40, etco2: 30 });
  assert.equal(r.gap, 10);
  assert.equal(r.deadSpaceFraction, 0.25);
  assert.equal(gapReport({ paco2: 45, etco2: 40 }).deadSpaceFraction, 0.11);
  assert.equal(gapReport({ paco2: 38.5, etco2: 33.2 }).gap, 5.3);
});

test('gap: places the gap against the sourced values only (5, 6.8, 15.0), and marks the edges', () => {
  assert.equal(gapPlace(5), 'at-or-below-healthy');
  assert.equal(gapPlace(5.1), 'above-healthy');
  assert.equal(gapPlace(6.7), 'above-healthy');
  assert.equal(gapPlace(6.8), 'between-trauma-means');
  assert.equal(gapPlace(14.9), 'between-trauma-means');
  assert.equal(gapPlace(15), 'at-or-above-trauma-death-mean');
  assert.equal(gapPlace(-1), 'negative');
});

test('gap: a negative gap asks for a recheck and does not claim a dead space', () => {
  const r = gapReport({ paco2: 30, etco2: 34 });
  assert.equal(r.place, 'negative');
  assert.match(text(r), /ETCO2 is higher than PaCO2/);
  assert.match(text(r), /negative value is not meaningful/);
});

test('gap: nothing is computed from a partly filled form, and zero means not entered', () => {
  assert.equal(gapReport({ paco2: 40 }).entered, false);
  assert.equal(gapReport({ paco2: 40, etco2: 0 }).entered, false);
  assert.equal(gapReport({ paco2: 0, etco2: 30 }).entered, false);
  const out = ETCO2_GAP.computeResult!({ paco2: 40, etco2: 0 });
  assert.equal(out.value, 'Enter both');
  assert.match(out.description, /No waveform after intubation/);
});

test('gap: the text carries only sourced numbers, decides nothing, and follows the output format', () => {
  const t = text(gapReport({ paco2: 44, etco2: 30 }));
  assert.match(t, /about 5 mmHg in healthy people/);
  assert.match(t, /6\.8 mmHg in trauma survivors and 15\.0 mmHg in trauma deaths/);
  assert.match(t, /fraction under 0\.2 was counted as normal; the mean was 0\.31 with PE and 0\.06 without/);
  assert.doesNotMatch(t, /2 to 5 mmHg/);
  const out = ETCO2_GAP.computeResult!({ paco2: 44, etco2: 30 });
  assert.equal(out.value, 'Gap 14 mmHg');
  assert.match(out.description, /^\*\*GAP:\*\*\n• /);
  assert.match(out.description, /\n\n\*\*DEAD SPACE FRACTION:\*\*/);
  assert.match(out.description, /It does not say why the gap is that size/);
  assert.doesNotMatch(out.description, /diagnos(is|e) of|you have|the patient has/i);
  assert.equal(ETCO2_GAP.citations.length, 6);
});

// ---------------------------------------------------------------- DKA screen

test('DKA screen: a child at 28 sits below Fearon 29, a child at 36 sits at the 36 rule-out, 30 sits between', () => {
  assert.equal(dkaScreenReport({ age: 'child', etco2: 28 }).lines[0].position, 'below');
  assert.equal(dkaScreenReport({ age: 'child', etco2: 29 }).lines[0].position, 'between');
  assert.equal(dkaScreenReport({ age: 'child', etco2: 35.9 }).lines[0].position, 'between');
  assert.equal(dkaScreenReport({ age: 'child', etco2: 36 }).lines[0].position, 'above');
  assert.match(dkaScreenReport({ age: 'child', etco2: 28 }).lines[0].text, /sensitivity 0\.83 and specificity 1\.0/);
  assert.match(dkaScreenReport({ age: 'child', etco2: 40 }).lines[0].text, /no child with 36 or more had DKA/);
});

test('DKA screen: adult Soleimanpour cut-off is above 24.5, with 24.5 itself not ruling out', () => {
  assert.equal(dkaScreenReport({ age: 'adult', etco2: 24.5 }).lines[0].position, 'below');
  assert.equal(dkaScreenReport({ age: 'adult', etco2: 24.6 }).lines[0].position, 'above');
  assert.match(dkaScreenReport({ age: 'adult', etco2: 30 }).lines[0].text, /sensitivity and specificity of 0\.90/);
});

test('DKA screen: Bhattaram 24 or less rules in, above 26 rules out, and the band between is neither', () => {
  const pos = (v: number) => dkaScreenReport({ age: 'adult', etco2: v }).lines.find(l => l.study === 'Bhattaram 2023')!.position;
  assert.equal(pos(24), 'below');
  assert.equal(pos(24.1), 'between');
  assert.equal(pos(26), 'between');
  assert.equal(pos(26.1), 'above');
});

test('DKA screen: Kartal and Peng edges, and every study is shown side by side with no merged cut-off', () => {
  const r = dkaScreenReport({ age: 'adult', etco2: 30 });
  assert.deepEqual(r.lines.map(l => l.study), ['Soleimanpour 2013', 'Bhattaram 2023', 'Kartal 2011', 'Peng and Manini 2024']);
  const find = (v: number, s: string) => dkaScreenReport({ age: 'adult', etco2: v }).lines.find(l => l.study === s)!;
  assert.equal(find(25, 'Kartal 2011').position, 'below');
  assert.equal(find(25.1, 'Kartal 2011').position, 'between');
  assert.equal(find(36, 'Kartal 2011').position, 'above');
  assert.equal(find(31.9, 'Peng and Manini 2024').position, 'below');
  assert.equal(find(32, 'Peng and Manini 2024').position, 'above');
  assert.match(find(20, 'Kartal 2011').text, /Positive likelihood ratio 2\.7/);
  assert.match(find(40, 'Kartal 2011').text, /Negative likelihood ratio 0\.05/);
  assert.equal(dkaScreenReport({ age: 'child', etco2: 30 }).lines.length, 4);
  const names = dkaScreenReport({ age: 'child', etco2: 30 }).lines.map(l => l.study);
  assert.ok(names.includes('Fearon 2002') && !names.includes('Soleimanpour 2013'));
  for (const l of r.lines) assert.ok(l.group.length > 10);
});

test('DKA screen: age group and value are both required, and 35 is not a cut-off anywhere', () => {
  assert.equal(dkaScreenReport({ etco2: 30 }).needsAge, true);
  assert.equal(dkaScreenReport({ age: 'adult', etco2: 0 }).entered, false);
  const none = ETCO2_DKA_SCREEN.computeResult!({ age: 0, etco2: 30 });
  assert.equal(none.value, 'Pick an age group');
  const out = ETCO2_DKA_SCREEN.computeResult!({ age: 1, etco2: 22 });
  assert.equal(out.value, 'ETCO2 22 mmHg');
  assert.match(out.description, /^\*\*SOLEIMANPOUR 2013\*\*/);
  assert.match(out.description, /It does not diagnose DKA/);
  assert.match(out.description, /Confirm with a blood gas and ketones/);
  assert.doesNotMatch(readFileSync('src/data/etco2-dka-screen.ts', 'utf8').replace(/^\/\/.*$/gm, ''), /(<=?|>=?|<|>)\s*35\b/);
  assert.match(ETCO2_DKA_SCREEN.thresholdNote, /No study here uses 35/);
});

test('both calculators are registered, and the DKA tool is not offered as a docked score (it has a number field)', () => {
  const src = calculatorSource();
  assert.match(src, /'etco2-gap': ETCO2_GAP,/);
  assert.match(src, /'etco2-dka-screen': ETCO2_DKA_SCREEN,/);
  assert.ok(ETCO2_DKA_SCREEN.fields.some(f => f.type === 'number'));
  assert.ok(ETCO2_GAP.fields.every(f => f.type === 'number'));
});
