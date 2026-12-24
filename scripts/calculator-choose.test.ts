import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MH_DANTROLENE_CALCULATOR as mh } from '../src/data/malignant-hyperthermia-calculators.ts';
import { MIRELS_CALCULATOR as mirels } from '../src/data/bone-metastasis-calculators.ts';
import { PEDS_DEHYDRATION_SCALE_CALCULATOR as cds } from '../src/data/peds-gastroenteritis-calculators.ts';

test('Ryanodex volume prints to 2 decimals: 1 kg at 1 mg/kg is 0.02 mL, never 0 mL', () => {
  const r = mh.computeResult({ weight: 1, dose: 1 });
  assert.match(r.description, /Give 0\.02 mL\./);
});
test('Mirels shows no score until all four items are chosen', () => {
  assert.equal(mirels.computeResult({ site: 0, pain: 0, lesion: 0, size: 0 }).value, '--');
  assert.equal(mirels.computeResult({ site: 3, pain: 3, lesion: 3, size: 0 }).value, '--');
  assert.equal(mirels.computeResult({ site: 1, pain: 1, lesion: 1, size: 1 }).value, '4');
  assert.equal(mirels.computeResult({ site: 3, pain: 2, lesion: 2, size: 2 }).label, 'High fracture risk');
});
test('Dehydration scale shows no score until all four signs are chosen', () => {
  assert.equal(cds.computeResult({ appearance: 0, eyes: 0, mucosa: 0, tears: 0 }).value, '--');
  assert.equal(cds.computeResult({ appearance: 1, eyes: 1, mucosa: 1, tears: 1 }).value, '0');
  assert.equal(cds.computeResult({ appearance: 3, eyes: 3, mucosa: 3, tears: 3 }).value, '8');
  assert.equal(cds.computeResult({ appearance: 2, eyes: 1, mucosa: 1, tears: 1 }).label, 'Some dehydration');
});
