/** After a second-line drug, a still-fast patient with EF 40% or lower can get back to the low-EF options, including cardioversion. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AFIB_RVR_NODES } from '../docs/data/trees/afib-rvr.js';

type Node = { id: string; body?: string; next?: string; options?: { label: string; next: string }[]; treatment?: Record<string, { drug?: string }> };
const node = (id: string) => (AFIB_RVR_NODES as Node[]).find((n) => n.id === id)!;
const exits = (id: string) => node(id).next ? [node(id).next!] : (node(id).options ?? []).map((o) => o.next);

test('the low-EF answer at reassessment reaches the low-EF menu and cardioversion', () => {
  const options = node('afib-refractory-reassess').options!;
  assert.deepEqual(options.map((o) => o.next), ['afib-oral-ef', 'afib-refractory', 'afib-hfref-refractory']);
  assert.equal(options[2].label, 'No, and EF 40% or lower');
  assert.ok(exits('afib-hfref-refractory').includes('afib-hfref-cardioversion'));
});

test('no card on the low-EF path offers diltiazem or verapamil', () => {
  // the path runs from the low-EF menu back to reassessment
  const seen = new Set<string>();
  const queue = ['afib-hfref-refractory'];
  while (queue.length) {
    const id = queue.pop()!;
    if (seen.has(id) || id === 'afib-refractory-reassess') continue;
    seen.add(id);
    queue.push(...exits(id));
  }
  assert.deepEqual([...seen].sort(), ['afib-hfref-cardioversion', 'afib-hfref-refractory', 'afib-refractory-amio', 'afib-refractory-dig', 'afib-refractory-mg']);
  for (const id of seen) {
    const n = node(id);
    for (const line of Object.values(n.treatment ?? {})) assert.doesNotMatch(line?.drug ?? '', /diltiazem|verapamil/i, id);
    for (const o of n.options ?? []) assert.doesNotMatch(o.label, /diltiazem|verapamil/i, id);
    assert.doesNotMatch(n.body ?? '', /#\/drug\/(diltiazem|verapamil)|(diltiazem|verapamil)\)?\s+[\d.]+\s*(mg|mcg)/i, id);
  }
});
