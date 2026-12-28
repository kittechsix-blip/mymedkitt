/**
 * The first oral dose after IV rate control (AFib with RVR).
 * Pins the routing (no low or unknown EF path reaches a card offering diltiazem without the EF question),
 * and that the bedside searches open the new card or the matching drug row first.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { keysFor } from '../src/services/question-search.ts';
import { loadCorpus } from './search-corpus.ts';
import { AFIB_RVR_NODES } from '../docs/data/trees/afib-rvr.js';

const node = (id: string) => AFIB_RVR_NODES.find((n: { id: string }) => n.id === id)!;
const yes = (id: string) => node(id).options!.find((o: { label: string }) => o.label.startsWith('Yes'))!.next;

test('every rate-controlled answer reaches the oral dose step', () => {
  assert.equal(yes('afib-hfref-controlled'), 'afib-oral-hfref');
  // these two are shared by known, preserved and unknown EF, so they ask before any card
  assert.equal(yes('afib-rate-controlled'), 'afib-oral-ef');
  assert.equal(yes('afib-refractory-reassess'), 'afib-oral-ef');
  assert.deepEqual(node('afib-oral-ef').options!.map((o: { next: string }) => o.next), ['afib-oral-preserved', 'afib-oral-hfref']);
  for (const id of ['afib-oral-preserved', 'afib-oral-hfref']) {
    assert.deepEqual(node(id).options!.map((o: { next: string }) => o.next), ['afib-onset-assessment', 'afib-cha2ds2vasc']);
  }
});

test('only the EF question leads to the card with oral diltiazem', () => {
  const into = AFIB_RVR_NODES.filter((n: { next?: string; options?: { next: string }[] }) =>
    n.next === 'afib-oral-preserved' || n.options?.some((o) => o.next === 'afib-oral-preserved'));
  assert.deepEqual(into.map((n: { id: string }) => n.id), ['afib-oral-ef']);
  assert.doesNotMatch(node('afib-oral-hfref').body!, /Diltiazem (immediate|extended)/);
});

test('bedside searches open the oral dose card or the matching drug row first', async () => {
  const { index } = await loadCorpus();
  const card = /^node:afib-rvr\/afib-oral-/;
  for (const [q, drug] of [
    ['oral load after IV diltiazem', 'diltiazem'], ['diltiazem IV to PO', 'diltiazem'], ['diltiazem drip to oral', 'diltiazem'],
    ['metoprolol IV to PO', 'metoprolol'], ['afib oral dose after rate control', ''], ['oral diltiazem afib', 'diltiazem'], ['afib rvr PO', ''],
  ]) {
    const top = index.search(q, 3).results[0];
    const onCard = keysFor(top.doc).some((k: string) => card.test(k));
    const onRow = top.doc.kind === 'drug' && top.doc.drugId === drug && /IV to PO/.test(top.indication ?? '');
    assert.ok(onCard || onRow, `${q} -> ${keysFor(top.doc)[0]} ${top.indication ?? ''}`);
  }
});
