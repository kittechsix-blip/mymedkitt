import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TETANUS_NODES, TETANUS_CRITICAL_ACTIONS } from '../docs/data/trees/tetanus.js';
import { getDrug } from '../docs/data/drug-store.js';
import { TET_MANAGEMENT_CALCULATOR, TET_SPATULA_CALCULATOR } from '../docs/components/calculators/infectious-disease.js';

const node = id => TETANUS_NODES.find(n => n.id === id);
const drug = getDrug('tetanus-immune-globulin');
test('Active tetanus has one consistent human TIG treatment dose', () => {
  const treatment = node('tet-tig-therapeutic');
  const { dose, route, frequency } = treatment.treatment.firstLine;
  assert.deepEqual([dose, route, frequency], ['500 IU', 'IM', 'Once']);
  for (const text of [
    TETANUS_CRITICAL_ACTIONS.find(a => a.nodeId === 'tet-active-treatment').text,
    node('tet-active-treatment').summary, node('tet-active-treatment').body,
    treatment.body, treatment.summary, node('tet-neonatal').body,
    drug.dosing.find(d => d.indication.startsWith('Treatment')).regimen,
    TET_MANAGEMENT_CALCULATOR.computeResult({ severity: 3 }).description,
    TET_SPATULA_CALCULATOR.computeResult({ 'test-result': 2 }).description,
  ]) {
    assert.match(text, /500 IU IM once/);
    assert.doesNotMatch(text, /3,?000|6,?000|\d+ (IU|units) intrathecal/);
  }
});
test('Wound prophylaxis stays separate', () => {
  for (const text of [node('tet-tig-admin').body, drug.dosing[0].regimen]) {
    assert.match(text, /250 IU IM once/);
    assert.doesNotMatch(text, /500 (units|IU)/);
  }
});
