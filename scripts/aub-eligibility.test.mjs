import { calculatorCompiled } from './refactor-proof/calculator-source.mjs';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

// Load only the shipped calculator definition, without booting the UI.
const js = calculatorCompiled();
const start = js.indexOf('const AUB_TREATMENT_CALCULATOR = {');
assert.ok(start >= 0);
const compute = runInNewContext(js.slice(start,js.indexOf('\n};',start)+3)+'\nAUB_TREATMENT_CALCULATOR.computeResult');
for (const hemodynamic of [1,2]) for (const severity of [1,2]) {
  test('AUB safety screen, hemodynamics '+hemodynamic+', severity '+severity,()=>{
    const base = {hemodynamic,'bleeding-severity':severity};
    for (const risk of ['vte-history','liver-disease','breast-cancer']) {
      const result=compute({...base,[risk]:1,coagulopathy:1});
      assert.match(result.value,hemodynamic===2?/Resuscitate/:/Gynecology review/);
      assert.doesNotMatch(result.description,/20 mg|Alyacen|1\.3 g/);
    }
    if(hemodynamic===1){
      assert.match(compute({...base,'migraine-aura':1}).description,/MPA 20 mg/);
      for(const coagulopathy of [0,1]){
        const {description}=compute({...base,coagulopathy});
        assert.match(description,/Alyacen 1\/35/);
        assert.match(description,/contraindicated with combined hormonal contraception/);
        assert.doesNotMatch(description,/add(ing)? TXA|TXA 1\.3/i);
      }
    }
  });
}

import { AUB_NODES } from '../docs/data/trees/aub.js';
import { TOOLBAR_CONFIGS } from '../docs/data/toolbar-configs.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';

const nodes = Object.fromEntries(AUB_NODES.map(n => [n.id, n]));
test('Stable postmenopausal bleeding exits the reproductive-age treatment pathway', () => {
  assert.deepEqual(nodes['aub-hemodynamic'].options.map(o => o.next),
    ['aub-pmb-unstable', 'aub-unstable', 'aub-pmb', 'aub-pregnancy']);
  assert.equal(TOOLBAR_CONFIGS.aub.find(i => i.id === 'unstable').target, 'aub-hemodynamic');
  const emergency = nodes['aub-pmb-unstable'];
  assert.equal(emergency.type, 'result');
  assert.match(emergency.body, /Avoid empiric estrogen/);
  assert.ok(!emergency.next && !emergency.treatment);
  assert.deepEqual(nodes['aub-imaging'].options.slice(0, 2).map(o => o.next),
    ['aub-pmb', 'aub-endometrial-sampling']);
  const pmb = nodes['aub-pmb'];
  assert.equal(pmb.type, 'result');
  assert.ok(!pmb.next);
  for (const phrase of ['both transvaginal ultrasound', '>4 mm', 'incompletely seen',
    '≤4 mm', 'single resolved episode', 'fully seen uniform', 'no strong cancer risk',
    'reliable prompt GYN access', 'return immediately', 'recurrent bleeding at any thickness'])
    assert.ok(pmb.body.includes(phrase), phrase);
});

test('Biopsy overlay covers measurement, morphology and risk before menopause', () => {
  const item = TOOLBAR_CONFIGS.aub.find(i => i.label === 'Biopsy');
  assert.equal(item.action, 'overlay');
  const guide = INFO_PAGES[item.target];
  const body = guide.sections.map(s => s.body).join('\n');
  for (const phrase of ['2 mm anterior + 3 mm posterior', 'Exclude the fluid',
    'feeding vessel', 'endometrial–myometrial junction', 'branching vessels',
    'Age ≥45', 'Age <45', 'persistent AUB', 'failed medical therapy', 'unopposed estrogen',
    'Incidental thickening without bleeding', 'tamoxifen', 'hysteroscopy'])
    assert.ok(body.includes(phrase), phrase);
  assert.match(nodes['aub-imaging'].body, /no validated stripe cutoff/);
  assert.match(nodes['aub-endometrial-sampling'].body, /exclude pregnancy before biopsy/);
});

test('shock overrides incomplete severity, risk factors and coagulopathy without automatic drug orders', () => {
  const risks = ['vte-history', 'migraine-aura', 'smoker', 'liver-disease', 'breast-cancer', 'coagulopathy'];
  for (const severity of [0, 1, 2]) {
    for (let mask = 0; mask < 2 ** risks.length; mask++) {
      const flags = Object.fromEntries(risks.map((key, i) => [key, (mask >> i) & 1]));
      const result = compute({ hemodynamic: 2, 'bleeding-severity': severity, ...flags });
      assert.match(result.value, /Resuscitate now/);
      assert.match(result.description, /emergency blood/);
      assert.match(result.description, /postmenopausal/);
      assert.match(result.description, /Avoid concurrent estrogen and TXA/);
      assert.doesNotMatch(result.description, /\d+\s*(?:mg|g)\b|Add TXA|Alyacen|Premarin/);
      if (flags.coagulopathy) assert.match(result.description, /hematology/);
    }
  }
});

test('AUB shock and admission have no standing medication orders and all Rapid sources resolve', async () => {
  const { AUB_NODES, AUB_CRITICAL_ACTIONS } = await import('../docs/data/trees/aub.js');
  const { RAPID_AUB } = await import('../docs/data/rapid/aub.js');
  const nodes = new Map(AUB_NODES.map(node => [node.id, node]));
  for (const id of ['aub-unstable', 'aub-admit']) {
    assert.equal(nodes.get(id).treatment, undefined);
    assert.match(nodes.get(id).body, /source|control/i);
  }
  assert.match(AUB_CRITICAL_ACTIONS[0].text, /MTP/);
  assert.doesNotMatch(JSON.stringify([AUB_NODES, AUB_CRITICAL_ACTIONS]), /Give concurrently with TXA|TXA 1g IV \+|26F Foley|Bakri balloon \(up to 300/i);
  assert.equal(RAPID_AUB.treeId, 'aub');
  assert.equal(RAPID_AUB.variants[0].tiles.length, 7);
  for (const tile of RAPID_AUB.variants[0].tiles) {
    assert.equal(nodes.get(tile.nodeIds[0])?.id, 'aub-rapid-' + tile.id);
  }
});

test('nonpregnant AUB IV TXA displays both dose and rate ceilings', async () => {
  const { AUB_NODES } = await import('../docs/data/trees/aub.js');
  const { RAPID_AUB } = await import('../docs/data/rapid/aub.js');
  const dose = RAPID_AUB.variants[0].tiles.find(tile => tile.id === 'aub').lines.find(line => line.text.includes('10 mg/kg')).text;
  const { ALL_DRUGS } = await import('../docs/data/drug-store.js');
  const txa = ALL_DRUGS.find(drug => drug.id === 'tranexamic-acid').dosing.find(d => d.indication === 'Abnormal Uterine Bleeding (AUB)');
  const store = readFileSync(new URL('../docs/components/drug-store.js', import.meta.url), 'utf8');
  const fn = store.match(/export function calcDose\([^]*?\n}/)[0].replace('export ', '');
  const calcDose = runInNewContext(fn + '\ncalcDose');
  assert.equal(calcDose(txa.weightCalc, 50).dose, 500);
  assert.equal(calcDose(txa.weightCalc, 80).dose, 600);
  for (const text of [dose, txa.regimen, AUB_NODES.find(node => node.id === 'aub-rx-txa').body]) {
    assert.match(text, /600 mg\/dose/);
    assert.match(text, /≤100 mg\/min/);
  }
});

test('All seven AUB Rapid destinations link to the sources displayed in the card', () => {
  const targets = AUB_NODES.filter(node => node.id.startsWith('aub-rapid-'));
  assert.equal(targets.length, 7);
  for (const node of targets) {
    const sources = node.body.split('**Sources** ').at(-1);
    assert.deepEqual(node.citation, JSON.parse(sources), node.id);
  }
});
