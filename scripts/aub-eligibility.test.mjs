import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

// Load only the shipped calculator definition, without booting the UI.
const js = readFileSync(new URL('../docs/components/calculator.js', import.meta.url),'utf8');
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
