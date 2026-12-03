// "Matched your search" is only for an exact indication (src/components/dose-match.ts, compiled to docs/).
// Run: node --test scripts/dose-match.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickIndicationCard } from '../docs/components/dose-match.js';
import { ALL_DRUGS } from '../docs/data/drug-store.js';

const inds = (id: string) => (ALL_DRUGS as any[]).find((d) => d.id === id).dosing.map((x: any) => x.indication.toLowerCase());

test('an exact indication (what Home search passes) is labelled, on its own card', () => {
  let checked = 0;
  for (const d of ALL_DRUGS as any[]) {
    const list: string[] = d.dosing.map((x: any) => x.indication.toLowerCase());
    list.forEach((ind, i) => {
      const p = pickIndicationCard(list, d.dosing[i].indication);
      assert.ok(p, `${d.id}: ${ind}`);
      if (p!.index === i) { assert.equal(p!.exact, true, `${d.id}: ${ind}`); checked++; }
      else assert.equal(p!.exact, list[p!.index] === ind, `${d.id}: ${ind} lands on another card; labelled only if that card has the identical indication`);
    });
  }
  assert.ok(checked > 1000, `checked=${checked}`);
});

test('a fuzzy hint, a card-link hint and a multi-match hint are never labelled', () => {
  for (const [id, hint] of [['ceftriaxone', 'meningitis'], ['ceftriaxone', 'pediatric fever'], ['ampicillin', 'Meningitic (0-7 days)'], ['norepinephrine', 'septic shock']] as const) {
    const p = pickIndicationCard(inds(id), hint);
    assert.ok(p, `${id}/${hint}`);
    assert.equal(p!.exact, false, `${id}/${hint}`);
  }
  assert.equal(pickIndicationCard(inds('ceftriaxone'), 'no such indication xyz'), null);
});

test('the label never depends on a dash rewrite: only the raw hint equal to the indication counts', () => {
  const list = ['acs / nstemi', 'stemi', 'septic-shock'];
  assert.equal(pickIndicationCard(list, 'stemi')!.exact, true);
  assert.equal(pickIndicationCard(list, 'septic shock')!.exact, false);
  assert.equal(pickIndicationCard(list, 'septic-shock')!.exact, true);
});
