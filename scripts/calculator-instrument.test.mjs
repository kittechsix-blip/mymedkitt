import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resultTone, splitScoreText } from '../docs/components/calculator.js';

test('resultTone reads only the colour variable', () => {
  assert.equal(resultTone('--color-danger'), 'red');
  assert.equal(resultTone('--color-critical'), 'red');
  assert.equal(resultTone('--color-success'), 'green');
  assert.equal(resultTone('--color-decision-active'), 'green');
  assert.equal(resultTone('--color-warning'), 'neutral');
  assert.equal(resultTone(undefined), 'neutral');
});

test('splitScoreText splits numeral from unit without changing characters', () => {
  const a = splitScoreText('32 mEq/L');
  assert.deepEqual(a, { num: '32', unit: ' mEq/L' });
  const b = splitScoreText('1.2–3.4 mL');
  assert.deepEqual(b, { num: '1.2–3.4', unit: ' mL' });
  const c = splitScoreText('-14 mEq/L');
  assert.deepEqual(c, { num: '-14', unit: ' mEq/L' });
  const d = splitScoreText('-76.4 kg');
  assert.deepEqual(d, { num: '-76.4', unit: ' kg' });
  for (const [t, p] of [['32 mEq/L', a], ['1.2–3.4 mL', b], ['-14 mEq/L', c], ['-76.4 kg', d]]) assert.equal(p.num + p.unit, t);
});

test('splitScoreText leaves bare numbers, symbols and long text alone', () => {
  assert.equal(splitScoreText('10'), null);
  assert.deepEqual(splitScoreText('--'), { long: true });
  assert.deepEqual(splitScoreText('HIGH SUSPICION'), { long: true });
  assert.deepEqual(splitScoreText('ANAPHYLAXIS'), { long: true });
  for (const t of ['1:500', '4 / 4', '0 \u2192 80 mg/day']) assert.deepEqual(splitScoreText(t), { long: true });
  assert.deepEqual(splitScoreText('x'.repeat(20)), { long: true });
});

test('obsidian block is the instrument band, not the RESULT caption', () => {
  const css = readFileSync(new URL('../src/views/style.css', import.meta.url), 'utf8');
  const start = css.indexOf('/* Shared calculator views:');
  const block = css.slice(start, css.indexOf('carry-caption__clear', start));
  assert.ok(start > 0);
  assert.ok(!block.includes("content: 'RESULT'"));
  assert.ok(block.includes('[data-touched][data-tone="red"]'));
});

test('overflow-anchor is scoped to the obsidian rule that has a calculator header', () => {
  const css = readFileSync(new URL('../src/views/style.css', import.meta.url), 'utf8');
  const sel = '.calculator-container--obsidian:has(> .calculator-header) {';
  const i = css.indexOf(sel);
  assert.ok(i > 0);
  const end = css.indexOf('}', i);
  assert.ok(css.slice(i, end).includes('overflow-anchor: none'));
  assert.equal(css.split('overflow-anchor: none').length - 1, 1);
});
