import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EPS_NODES, EPS_CITATIONS } from '../docs/data/trees/extrapyramidal-symptoms.js';

test('EPS pathways, evidence and Home search coverage', () => {
  const index = JSON.parse(readFileSync(new URL('../docs/data/search-node-index.json', import.meta.url))).nodes;
  const nodes = new Map(EPS_NODES.map(n => [n.id, n]));
  const reached = new Set(['eps-start']);
  for (const id of reached) {
    const node = nodes.get(id);
    assert.ok(node?.body, id);
    assert.ok(index.some(n => n.id === id && n.treeId === 'extrapyramidal-symptoms'), id);
    assert.ok(node.citation?.length && node.citation.every(i => EPS_CITATIONS[i-1]?.num === i));
    node.options?.forEach(o => reached.add(o.next));
  }
  assert.equal(reached.size, EPS_NODES.length);
  assert.equal(EPS_CITATIONS.length, 27);
  assert.match(nodes.get('eps-rx-dystonia').body, /no response to IV benztropine at 10 minutes/);
  assert.match(nodes.get('eps-urgent').body, /Do not abruptly stop levodopa/);
  assert.match(nodes.get('eps-rx-akathisia').body, /14 days/);
  assert.match(nodes.get('eps-rx').body, /worsen classic tardive/);
});
