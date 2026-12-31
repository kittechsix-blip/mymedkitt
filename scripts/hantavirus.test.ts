import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadCorpus } from './search-corpus.ts';
import { CONSULT_TITLE_ALIASES } from '../src/services/search-synonyms.ts';

test('every common name for hantavirus pulmonary syndrome opens the consult first', async () => {
  const { index } = await loadCorpus();
  for (const q of ['hantavirus', 'hantavirus pulmonary syndrome', 'HPS', 'Sin Nombre virus', 'Andes virus', 'hantavirus treatment', 'rodent droppings fever short of breath']) {
    assert.equal(index.find(q, 3).results[0]?.doc.consultId, 'hantavirus-pulmonary-syndrome', q);
  }
  // Home lowercases what is typed before it looks for an exact other name; "HPS" is also a name for pyloric stenosis.
  assert.ok(CONSULT_TITLE_ALIASES['hantavirus-pulmonary-syndrome'].includes('hps'));
});
