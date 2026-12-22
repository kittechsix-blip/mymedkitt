import test from 'node:test';
import assert from 'node:assert/strict';
import {INFO_PAGES} from '../docs/data/info-pages.js';
import {SYPHILIS_NODES} from '../docs/data/trees/syphilis.js';

const id = 'syph-pcn-desensitization';
const page = INFO_PAGES[id];
test('Pregnancy and penicillin allergy paths link directly to the protocol', () => {
  for (const key of ['syph-pregnancy', 'syph-treat-pregnancy', 'syph-pcn-allergy']) {
    assert.ok(SYPHILIS_NODES.find(n => n.id === key)?.body.includes('#/info/' + id), key);
  }
  for (const key of ['syph-treatment-table', 'syph-congenital']) {
    assert.ok(INFO_PAGES[key].sections.some(s => s.body?.includes('#/info/' + id)), key);
  }
  const text = page.sections.map(s => s.body).join(' ');
  for (const phrase of ['SJS/TEN', 'inpatient', 'IM epinephrine', '15 to 30 minutes', '30 minutes', 'temporary', 'do not repeat']) {
    assert.ok(text.includes(phrase), phrase);
  }
});

test('Oral penicillin V schedule matches CDC 2015 Table 1 including strength transitions', () => {
  const doses = [100,200,400,800,1600,3200,6400,12000,24000,48000,80000,160000,320000,640000];
  let i = 0, total = 0;
  for (const s of page.sections.filter(s => s.comparisonTable)) {
    const strength = Number(s.heading.match(/([\d,]+) units\/mL/)[1].replaceAll(',', ''));
    for (const {cells} of s.comparisonTable.rows) {
      assert.equal(strength, i < 7 ? 1000 : i < 10 ? 10000 : 80000);
      assert.equal(Number(cells.step), i + 1);
      assert.equal(Number(cells.dose.replaceAll(',', '')), doses[i]);
      assert.equal(Number(cells.volume) * strength, doses[i]);
      total += doses[i++];
    }
  }
  assert.equal(i, 14);
  assert.equal(total, 1296700);
});
