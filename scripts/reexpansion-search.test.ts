/** Home search order for the Re-expansion Pulmonary Edema page: the real ranker over docs/, then the app's own ordering step. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routeFor } from '../src/services/question-search.ts';
import { reexpansionPin } from '../src/services/reexpansion-search-pin.ts';
import { loadCorpus } from './search-corpus.ts';

const PAGE = '/info/reexpansion-pulmonary-edema';
const { index } = await loadCorpus();
const routes = (q: string) => reexpansionPin(q, index.search(q, 40).results.map((r) => ({
  type: 'info' as const, label: r.doc.title, sublabel: '', route: routeFor(r.doc),
}))).map((r) => r.route);

test('asked by name or by symptom after drainage, the page opens first', () => {
  for (const q of [
    're-expansion pulmonary edema', 'reexpansion pulmonary edema', 'reexpansion pulmonary edema first line treatment',
    'cough after chest tube', 'hypoxia after chest tube', 'frothy sputum after chest tube',
    'pulmonary edema after thoracentesis', 'pulmonary edema after chest tube', 'RPE chest tube',
  ]) assert.equal(routes(q)[0], PAGE, q);
});

test('a plain pulmonary edema, SCAPE, chest tube or pneumothorax search keeps its first result', () => {
  assert.equal(routes('pulmonary edema')[0], '/tree/hypercapnic-respiratory-failure/node/hypercapnic-respiratory-failure-edema');
  for (const q of ['SCAPE', 'chest tube', 'tension pneumothorax', 'frothy sputum', 'pneumothorax', 'water seal or suction pneumothorax']) assert.ok(!routes(q)[0]?.startsWith(PAGE), q);
});

test('drainage limit is in the top three, and suction versus water seal still opens the chest tube card', () => {
  assert.ok(routes('how much pleural fluid can I drain').slice(0, 3).some((r) => r.startsWith(PAGE)));
  assert.equal(routes('water seal or suction pneumothorax')[0], '/tree/chest-tube/node/ctube-suction');
});
