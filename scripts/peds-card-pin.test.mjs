// Home search pin for the pediatric weight card ('10kg RSI'). Pure: imports the compiled docs/ twins (run tsc first).
// Run: node --test scripts/peds-card-pin.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { calculatorDefinition } from '../docs/components/calculator.js';
import { parseWeightConditionQuery, QUERY_WORDS } from '../docs/components/peds-weight-card-data.js';
import { pedsCardPin } from '../docs/services/peds-card-pin.js';
import { GOLD } from './search-gold.ts';
import { loadInput } from './search-corpus.ts';

const def = calculatorDefinition('peds-dose');
const pin = (q) => pedsCardPin(q, def);

test('accepts weight, kg, one condition word', () => {
  for (const q of ['10kg RSI', '10 kg seizure', '15kg airway', '3.5 kg shock', '20 kg fluids', '36kg tubes', '  10kg   rsi  ', '10KG Antibiotics', '12.25 kg lines']) {
    const r = pin(q);
    assert.ok(r, q);
    assert.equal(r.type, 'calculator'); assert.equal(r.score, 0); assert.equal(r.sublabel, 'Pediatric Dose Calculator');
    assert.ok(r.zone && /^#/.test(r.zone.bgHex), q);
    assert.ok(!r.route.includes('#') && r.route.startsWith('/calculator/peds-dose?q='), r.route);
  }
});

test('exact route, label and zone for 10kg RSI (and the other keys read the app\'s own labels)', () => {
  assert.deepEqual(pin('10kg RSI'), {
    type: 'calculator', label: '10 kg · PURPLE · RSI', sublabel: 'Pediatric Dose Calculator',
    route: '/calculator/peds-dose?q=10kg&tab=rsi', zone: { bgHex: '#7B2D8E', textHex: '#fff' }, score: 0,
  });
  assert.equal(pin('3.5 kg shock').label, '3.5 kg · GREY · Shock, Fluids & Vitals');
  assert.equal(pin('3.5 kg shock').route, '/calculator/peds-dose?q=3.5kg&tab=shock');
  assert.equal(pin('20 kg fluids').route, '/calculator/peds-dose?q=20kg&tab=shock');
  assert.equal(pin('20 kg antibiotics').label, '20 kg · BLUE · Antibiotics');
  assert.equal(pin('15kg airway').zone.bgHex, '#FFFFFF');
  assert.equal(pin('36kg tubes').label, '36 kg · GREEN · Tubes & Lines');
  for (const w of Object.keys(QUERY_WORDS)) assert.ok(pin(`10kg ${w}`), w);
});

test('rejects everything else', () => {
  for (const q of [
    '10 mg rsi', '10kg', 'rsi', '100kg rsi', '37 kg rsi', '2 kg rsi', '2.99 kg rsi', '36.01 kg rsi', '10 lb rsi', '10kg rsi dose', 'rsi 10kg', '10kgrsi',
    '10 kg ketamine', '3,5 kg shock', '20 kg defib', 'age 2 yo ET tube', '0 kg rsi', '-5 kg rsi', '10kg rsi.', '10 kgs rsi', '10kg 5', '', ' ', 'kg rsi',
    '10kg <b>', '10kg rsi; drop', '1e1 kg rsi',
    // Object.prototype names are not condition words
    '10kg constructor', '10kg toString', '10kg __proto__', '10kg hasOwnProperty', '10kg valueOf', '10 kg prototype',
  ]) assert.equal(pin(q), null, JSON.stringify(q));
});

test('the weight bound comes from the engine: 3 to 36 kg only', () => {
  assert.ok(pin('3kg rsi')); assert.ok(pin('36kg rsi'));
  assert.equal(parseWeightConditionQuery('37 kg rsi'), null);
  assert.equal(parseWeightConditionQuery('99kg rsi'), null);
  assert.equal(parseWeightConditionQuery('2.9 kg rsi'), null);
});

test('null for every gold query, every bedside query and every consult, calculator and drug title', async () => {
  const bedside = JSON.parse(readFileSync(new URL('./search-bedside.json', import.meta.url), 'utf8')).questions.map((x) => x.q);
  const input = await loadInput();
  const titles = [...input.consults.map((c) => c.title), ...input.calcs.map((c) => c.title), ...input.drugs.map((d) => d.name ?? d.title ?? '')].filter(Boolean);
  const all = [...GOLD.map((g) => g.q), ...bedside, ...titles];
  assert.ok(GOLD.length > 20 && bedside.length > 0 && input.consults.length > 300, `really looked: ${GOLD.length}/${bedside.length}/${input.consults.length}`);
  const hit = all.filter((q) => pin(q) !== null);
  assert.deepEqual(hit, []);
});
