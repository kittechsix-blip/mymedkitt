/** Bleeding After tPA / TNK: the questions Andy types on shift must open this consult or its dose table. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { keysFor } from '../src/services/question-search.ts';
import { loadCorpus } from './search-corpus.ts';

const { index } = await loadCorpus();
const top = (q: string, n: number): string[][] => index.search(q, n).results.map((r) => keysFor(r.doc));
const ours = (keys: string[]): boolean => keys.some((k) => /^(tree|node|info|sec):post-lytic-bleed/.test(k));

const FIRST = ['ICH after TNK', 'post tPA bleed', 'post thrombolysis ICH', 'tPA reversal', 'TNK reversal', 'alteplase bleeding reversal', 'bleeding after thrombolysis', 'symptomatic ICH after alteplase', 'hemorrhagic conversion', 'post thrombolysis hemorrhage dosing', 'lytic reversal', 'headache after tPA', 'neuro change after TNK', 'bleeding after lytics for PE', 'post thrombolysis ICB', 'ICB after TNK', 'brain bleed after tPA', 'TNK bleed dose'];

test('post-lytic bleeding questions open the consult or its dose table first', () => {
  const misses = FIRST.filter((q) => !ours(top(q, 1)[0] ?? []));
  assert.deepEqual(misses, []);
});

test('reversal drug dose questions have the consult in the first two', () => {
  const misses = ['cryoprecipitate dose tPA', 'TXA dose after tPA', 'aminocaproic acid dose tPA'].filter((q) => !top(q, 2).some(ours));
  assert.deepEqual(misses, []);
});

test('neighbouring questions keep their first result', () => {
  assert.ok(top('tPA angioedema', 1)[0].includes('node:angioedema/angio-tpa'));
  for (const q of ['TXA dose', 'cryoprecipitate', 'ICH', 'PE']) assert.ok(!ours(top(q, 1)[0] ?? []), q);
});

test('the info pages cite the same sources as the consult', async () => {
  const { POST_LYTIC_BLEED_CITATIONS } = await import('../docs/data/trees/post-lytic-bleed.js');
  const { INFO_PAGES } = await import('../docs/data/info-pages.js');
  const pages = ['doses', 'steps', 'stop'].map((p) => (INFO_PAGES as Record<string, { citations: { num: number; text: string }[] }>)['post-lytic-bleed-' + p]);
  for (const page of pages) {
    for (const c of page.citations) assert.equal(c.text, POST_LYTIC_BLEED_CITATIONS.find((x: { num: number }) => x.num === c.num)?.text, `citation ${c.num}`);
  }
});
