// Wells PE calculator: two-level rule (<=4 unlikely, >4 likely), plus PE screening tools in toolbars.
// The calculator registry is not exported, so the result bands are read from the source block and
// matched with the same rule the renderer uses (score >= min && score < max).
import { calculatorSource } from './refactor-proof/calculator-source.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TOOLBAR_CONFIGS, TOOLBAR_OVERFLOW } from '../docs/data/toolbar-configs.js';
import { getCalculatorIds } from '../docs/components/calculator.js';

const src = calculatorSource();
const block = src.slice(src.indexOf('const WELLS_PE_CALCULATOR'), src.indexOf('const PERC_RULE_CALCULATOR'));
const results: { min: number; max: number; label: string; mortality: string }[] =
  new Function(`return ${block.slice(block.indexOf('results: [') + 9, block.indexOf('thresholdNote') ).trim().replace(/,\s*$/, '')}`)();
const band = (score: number) => results.find(r => score >= r.min && score < r.max);

test('Wells PE has exactly two bands', () => {
  assert.equal(results.length, 2);
  assert.ok(!/Moderate Risk/.test(block));
});

test('boundaries: 0 and 4 unlikely, 4.5 and 12.5 likely', () => {
  assert.equal(band(0)!.label, 'PE Unlikely');
  assert.equal(band(4)!.label, 'PE Unlikely');
  assert.equal(band(4.5)!.label, 'PE Likely');
  assert.equal(band(12.5)!.label, 'PE Likely');
});

test('likely band sends to CTPA and bars PERC/D-dimer rule-out', () => {
  assert.match(band(4.5)!.mortality, /directly to CTPA/);
  assert.match(band(4.5)!.mortality, /Do NOT use PERC or D-dimer/);
});

test('pe-treatment and ct-decision-support toolbars carry the screening calculators and use the drawer', () => {
  const ids = new Set(getCalculatorIds());
  for (const [consult, need] of [['pe-treatment', ['wells-pe', 'revised-geneva', 'perc-rule', 'age-adjusted-ddimer']], ['ct-decision-support', ['wells-pe', 'revised-geneva', 'perc-rule', 'age-adjusted-ddimer']]] as const) {
    const tools = TOOLBAR_CONFIGS[consult];
    for (const t of need) {
      const item = tools.find((x: any) => x.target === t);
      assert.ok(item, `${consult} missing ${t}`);
      assert.equal(item.action, 'calculator');
      assert.ok(ids.has(t));
    }
    assert.ok(TOOLBAR_OVERFLOW.has(consult));
  }
  assert.deepEqual(TOOLBAR_CONFIGS['pe-treatment'].slice(0, 5).map((x: any) => x.id), ['pe-risk-category', 'lysis-rx', 'pe-resus', 'pesi', 'spesi']);
});
