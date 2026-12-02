/**
 * Gate for the Home "which consult?" chooser rule (src/services/search-tie.ts, pure).
 *   - every gold question: no chooser (Enter stays one action)
 *   - the demonstration question offers the two consults named by the app's own data
 *   - edges: zero / one result, same consult, drug vs consult, score gap, missing names
 *   - wiring (source-level): dashboard.ts asks findTie only in the open-now path and the held-ready path
 * The scripts/search-heldout.ts set is never read here.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { routeFor } from '../src/services/question-search.ts';
import type { SearchResult } from '../src/services/search-service.ts';
import { findTie, keyTerms, MAX_SCORE_GAP } from '../src/services/search-tie.ts';
import { loadCorpus } from './search-corpus.ts';
import { GOLD } from './search-gold.ts';

const node = (label: string, tree: string, consult: string, score?: number, nodeId = 'n1'): SearchResult =>
  ({ type: 'node', label, sublabel: `In: ${consult}`, route: `/tree/${tree}/node/${nodeId}`, score });

const A = node('Dabigatran Reversal', 'ich', 'Intracerebral Hemorrhage', -0.542);
const B = node('Dabigatran (Pradaxa) Reversal', 'anticoag-reversal', 'Anticoagulant Reversal', -0.536);

test('keyTerms drops bracketed text, case, stop words and order', () => {
  assert.equal(keyTerms('Dabigatran (Pradaxa) Reversal'), 'dabigatran reversal');
  assert.equal(keyTerms('Reversal of the Dabigatran'), 'dabigatran reversal');
  assert.equal(keyTerms(undefined), '');
});

test('a same-titled card in two consults is a tie with both consult names, engine order kept', () => {
  const t = findTie([A, B, node('Other', 'x', 'X')]);
  assert.ok(t);
  assert.deepEqual(t.map((c) => c.consult), ['Intracerebral Hemorrhage', 'Anticoagulant Reversal']);
  assert.equal(t[0].result, A);
  assert.equal(t[1].result, B);
});

test('edges: zero, one, same consult, drug vs consult, other titles, score gap, missing names', () => {
  assert.equal(findTie([]), null);
  assert.equal(findTie([A]), null);
  assert.equal(findTie([A, node('Dabigatran Reversal', 'ich', 'Intracerebral Hemorrhage', -0.54, 'n2')]), null, 'same consult');
  const drug: SearchResult = { type: 'drug', label: 'Dabigatran Reversal', sublabel: 'In: Anticoagulants', route: '/drugs', drugId: 'd' };
  const consult: SearchResult = { type: 'consult', label: 'Dabigatran Reversal', sublabel: 'In: Heme', route: '/tree/heme' };
  assert.equal(findTie([A, drug]), null, 'drug');
  assert.equal(findTie([drug, A]), null, 'drug first');
  assert.equal(findTie([A, consult]), null, 'consult card');
  assert.equal(findTie([A, node('Idarucizumab Dose', 'anticoag-reversal', 'Anticoagulant Reversal', -0.536)]), null, 'different title');
  assert.equal(findTie([A, node('Dabigatran Reversal', 'anticoag-reversal', 'Anticoagulant Reversal', -0.542 + MAX_SCORE_GAP + 0.01)]), null, 'score gap too wide');
  assert.ok(findTie([A, node('Dabigatran Reversal', 'anticoag-reversal', 'Anticoagulant Reversal', -0.542 + MAX_SCORE_GAP - 0.001)]), 'inside the gap');
  assert.ok(findTie([node('Dabigatran Reversal', 'a', 'Alpha'), node('Dabigatran Reversal', 'b', 'Beta')]), 'missing scores: titles decide');
  assert.equal(findTie([A, { ...B, sublabel: '' }]), null, 'no consult name, no honest label');
  assert.equal(findTie([A, { ...B, sublabel: 'Heme' }]), null, 'sublabel is not an "In:" name');
  assert.equal(findTie([A, node('Dabigatran Reversal', 'anticoag-reversal', 'intracerebral hemorrhage', -0.536)]), null, 'two trees with one name cannot be told apart');
  assert.equal(findTie([A, { ...B, label: '(Pradaxa)' }]), null, 'empty key terms');
});

const { index } = await loadCorpus();
const asResults = (q: string): SearchResult[] =>
  index.search(q, 12).results.map((r) => ({
    type: (r.doc.kind === 'calc' ? 'calculator' : r.doc.kind) as SearchResult['type'],
    label: r.doc.title, sublabel: r.doc.subtitle, route: routeFor(r.doc), score: r.score,
  }));

test('every gold question: no chooser, Enter stays one action', () => {
  const hits = GOLD.filter((g) => findTie(asResults(g.q)));
  assert.deepEqual(hits.map((g) => g.q), []);
  assert.ok(GOLD.length >= 60);
});

test('demonstration question offers the two consults from the app data', () => {
  const t = findTie(asResults('how do I reverse dabigatran'));
  assert.ok(t);
  assert.deepEqual(t.map((c) => [c.consult, c.result.label]), [
    ['Intracerebral Hemorrhage', 'Dabigatran Reversal'],
    ['Anticoagulant Reversal', 'Dabigatran (Pradaxa) Reversal'],
  ]);
  assert.equal(t[0].result.route, '/tree/ich/node/ich-dabi-rev');
});

for (const file of ['src/components/dashboard.ts', 'docs/components/dashboard.js']) {
  test(`${file}: the chooser is only offered where Enter would open (open-now, held-then-ready), never on limited`, () => {
    const src = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
    assert.equal(src.match(/\bfindTie\(/g)?.length, 1, 'findTie is called in exactly one place');
    const fn = src.indexOf('offerChoice');
    assert.ok(fn > 0);
    const enter = src.slice(src.indexOf("ev.key === 'Enter'"), src.indexOf("ev.key === 'Escape'"));
    assert.match(enter.slice(enter.indexOf("'open-now'"), enter.indexOf("'hold'")), /offerChoice\(/);
    assert.doesNotMatch(enter.slice(enter.indexOf("'hold'")), /offerChoice\(/);
    const ready = src.slice(src.indexOf("if (state === 'ready')"), src.indexOf("else if (state === 'limited')"));
    assert.match(ready, /offerChoice\(/, 'a held Enter that becomes ready may offer it');
    const limited = src.slice(src.indexOf("else if (state === 'limited')"), src.indexOf('disposeDashboardSearch = () =>'));
    assert.doesNotMatch(limited, /offerChoice\(/);
  });
}
