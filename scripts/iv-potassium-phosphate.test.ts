import test from 'node:test';
import assert from 'node:assert/strict';
import { IV_KPHOS } from '../src/components/iv-potassium-phosphate.ts';
import { loadCorpus } from './search-corpus.ts';
const plan = (overrides: Record<string,number> = {}) => IV_KPHOS.computeResult!({
  weight: 60, potassium: 3.5, egfr: 90, verified: 1, dose: 50, access: 1, ...overrides,
});
test('60 kg, severe adult replacement: locked regimens and sequential preparations', () => {
  for (const [dose, p] of [[44,26.4],[50,30],[60,36],[64,38.4]]) assert.equal(plan({dose}).value,p+' mmol P');
  assert.match(plan().label,/44 mEq K total.*6 h/);
  assert.match(plan().description,/2 equal bags.*5 mL concentrate.*250 mL FINAL.*83.3 mL.h.*5 mmol P.h/s);
  assert.match(plan({access:2}).description,/100 mL FINAL.*33.3 mL.h/s);
  assert.match(plan().description,/within 4 h/);
});
test('renal, potassium, missing fields and dose ceiling', () => {
  for (const v of [{weight:0},{weight:NaN},{potassium:4},{potassium:0},{egfr:29,dose:44},{egfr:59},{verified:0},{dose:51},{access:0}]) assert.equal(plan(v).value,'Hold');
  assert.equal(plan({egfr:30,dose:44}).value,'26.4 mmol P');
  assert.equal(plan({weight:100}).value,'45 mmol P');
  assert.match(plan({weight:100}).label,/66 mEq K total.*9 h/);
  assert.match(plan({weight:100}).description,/3 equal bags/);
});
test('Home retrieves adult IV dosing guidance', async () => {
  const {index}=await loadCorpus();
  for(const q of ["severe hypophosphatemia first line treatment","severe hypophosphatemia intravenous replacement dose","IV phosphate replacement dose","potassium phosphate IV dosing","hypophosphatemia IV replacement dose","severe hypophosphatemia dosing"]) {
    assert.equal(index.search(q,5).results[0].doc.id,'phosphorus-disorders/phos-hypo-severe',q);
  }
});

test('phosphate dosing and refeeding use distinct, unambiguous citations', async () => {
  const { PHOSPHORUS_DISORDERS_NODES: nodes, PHOSPHORUS_DISORDERS_CITATIONS: refs } =
    await import('../src/data/trees/phosphorus-disorders.ts');
  const sources = new Map(refs.map(ref => [ref.num, ref.text]));
  assert.equal(sources.size, refs.length);
  for (const id of ['phos-hypo-severe','phos-stop','phos-refeeding']) {
    const node = nodes.find(n => n.id === id)!;
    assert.match(node.citation!.map(n => sources.get(n)).join(' '), id === 'phos-refeeding' ? /ASPEN/ : /Vanderbilt/);
  }
});
