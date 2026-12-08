// Disposition drawn as two lanes (r03): the pure rule. Run: node --test scripts/disposition-lanes.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLanes, parseLanesWhy, flatten } from '../src/components/disposition-lanes.ts';

// [card, text, go head, stay head, pure layout]. The DOM draw also stacks when maxRow > 22 and the card has neither card-answer--lines nor --long (pta-drainage ends up stacked on the page; see the dom test).
const CASES: [string, string, string, string, 'side' | 'stack'][] = [
  ['adult-uti', 'Discharge if stable with close follow-up for culture results; admit if septic or unable to tolerate PO', 'Discharge if', 'admit if', 'stack'],
  ['aub', 'Admit if unstable/Hgb <7/failed outpatient/suspected malignancy; discharge if stable with GYN follow-up in 1-2 weeks', 'discharge if', 'Admit if', 'stack'],
  ['chs', 'Discharge if tolerating PO, adequate rehydration, electrolytes corrected; admit if refractory or AKI', 'Discharge if', 'admit if', 'side'],
  ['cluster-headache', 'Discharge if aborted + bridge + maintenance + neuro followup. Admit if refractory, SI, or no outpatient O₂.', 'Discharge if', 'Admit if', 'side'],
  ['constipation', 'Discharge: simple constipation treated. Admit: ACPO, ileus, refractory impaction, unstable.', 'Discharge:', 'Admit:', 'stack'],
  ['optic-neuritis', 'Admit for severe / NMOSD / MOG-AD or no outpatient infusion access. Discharge for typical MS-ON if logistics confirmed.', 'Discharge for', 'Admit for', 'stack'],
  ['pnes', 'Discharge if resolved, safe, and follow-up arranged. Admit if uncertain, recurrent, or unsafe.', 'Discharge if', 'Admit if', 'side'],
  ['pta-drainage', 'Discharge if tolerates PO, pain controlled, minimal bleeding; admit if airway concern or septic', 'Discharge if', 'admit if', 'side'],
  ['trigeminal-neuralgia', 'Discharge if controlled + follow-up. Admit for crisis, dehydration, SI, or HLA-pending in at-risk.', 'Discharge if', 'Admit for', 'side'],
  ['xylazine-toxicity', 'Discharge if stable 4-6h post-naloxone, HR >50, SBP >90, RR >12; admit if persistent depression or infected wounds', 'Discharge if', 'admit if', 'stack'],
];

for (const [card, text, goHead, stayHead, layout] of CASES) {
  test(`${card}: fires, round-trips, heads and layout`, () => {
    const p = parseLanes(text);
    assert.ok(p, 'should fire');
    assert.equal(flatten(p), text);
    assert.equal(p.lanes.length, 2);
    assert.deepEqual(p.lanes.map((l) => l.kind).sort(), ['go', 'stay']);
    assert.equal(p.lanes.find((l) => l.kind === 'go')!.head.trim(), goHead);
    assert.equal(p.lanes.find((l) => l.kind === 'stay')!.head.trim(), stayHead);
    assert.equal(p.layout, layout);
  });
}

test('declines: observe, brackets, single lane, three sentences', () => {
  const why = (t: string) => (parseLanesWhy(t) as { why?: string }).why;
  assert.match(why('Discharge if stable; admit if unstable, or observe 6h')!, /decline-word:observe/);
  assert.equal(why('Discharge if stable (Hgb >8); admit if unstable'), 'brackets');
  assert.equal(why('Discharge if stable with follow-up'), 'one-lane-only');
  assert.equal(why('Discharge if stable. Admit if unstable. Admit if septic.'), 'more-than-two-lanes');
  for (const t of ['Discharge if stable; admit if unstable, or observe 6h', 'Discharge if stable (Hgb >8); admit if unstable', 'Discharge if stable with follow-up', 'Discharge if stable. Admit if unstable. Admit if septic.']) assert.equal(parseLanes(t), null);
});
