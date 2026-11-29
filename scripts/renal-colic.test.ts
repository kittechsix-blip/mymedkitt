import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  RENAL_COLIC_NODES as nodes,
  RENAL_COLIC_CITATIONS as citations,
  RENAL_COLIC_MODULE_LABELS as modules,
  RENAL_COLIC_CRITICAL_ACTIONS as critical,
} from '../src/data/trees/renal-colic.ts';
import { RENAL_COLIC_INFO_PAGES as pages } from '../src/data/new-content/renal-colic-info.ts';
import { CONSULT_TITLE_ALIASES } from '../src/services/search-synonyms.ts';
import { TREE_REGISTRY } from './tree-registry.mjs';
import { loadCorpus } from './search-corpus.ts';

const byId = new Map(nodes.map(node => [node.id, node]));
const edges = (node: typeof nodes[number]) => [...(node.next ? [node.next] : []), ...(node.options ?? []).map(option => option.next)];

test('renal colic graph has 32 reachable cited nodes, seven modules and a disposition from every node', () => {
  assert.equal(nodes.length, 32);
  assert.equal(byId.size, nodes.length);
  assert.equal(modules.length, 7);
  const visited = new Set<string>();
  const queue = ['renal-colic-start'];
  while (queue.length) {
    const id = queue.pop()!;
    if (visited.has(id)) continue;
    visited.add(id);
    const node = byId.get(id);
    assert.ok(node, id);
    queue.push(...edges(node));
  }
  assert.equal(visited.size, nodes.length);
  for (const node of nodes) {
    assert.ok(node.citation?.length, node.id);
    for (const num of node.citation ?? []) assert.ok(citations.some(c => c.num === num), `${node.id}: citation ${num}`);
    const seen = new Set<string>();
    const remaining = [node.id];
    let terminal = false;
    while (remaining.length) {
      const id = remaining.pop()!;
      if (seen.has(id)) continue;
      seen.add(id);
      const next = byId.get(id);
      assert.ok(next, id);
      if (next.type === 'result') terminal = true;
      remaining.push(...edges(next));
    }
    assert.ok(terminal, `${node.id}: no disposition`);
  }
  for (const action of critical) assert.ok(byId.has(action.nodeId));
});

test('renal colic source registry and title aliases identify the consult', () => {
  assert.deepEqual(TREE_REGISTRY['renal-colic'], { prefix: 'RENAL_COLIC', entryNodeId: 'renal-colic-start', categoryId: 'urology' });
  for (const alias of ['kidney stones', 'nephrolithiasis', 'ureterolithiasis']) assert.ok(CONSULT_TITLE_ALIASES['renal-colic'].includes(alias));
  assert.ok(pages['renal-colic-stop']);
});

test('renal colic compiled category, calculator and all seven tools resolve', async () => {
  const [{ getAllCategories }, { TOOLBAR_CONFIGS }, { INFO_PAGES }, { getCalculatorIds }] = await Promise.all([
    import('../docs/data/categories.js'), import('../docs/data/toolbar-configs.js'),
    import('../docs/data/info-pages.js'), import('../docs/components/calculator.js'),
  ]);
  const entry = getAllCategories().find(c => c.id === 'urology')?.decisionTrees.find(t => t.id === 'renal-colic');
  assert.ok(entry);
  assert.equal(entry.nodeCount, nodes.length);
  assert.equal(entry.entryNodeId, 'renal-colic-start');
  assert.equal(entry.categoryId, 'urology');
  const tools = TOOLBAR_CONFIGS['renal-colic'];
  assert.deepEqual(tools.map(t => t.label), ['Steps', 'Pain Rx', 'Admit?', 'MET', 'Procedures', 'Prevention', 'Complications']);
  for (const tool of tools) {
    if (tool.action === 'calculator') assert.ok(getCalculatorIds().includes(tool.target!));
    else assert.ok(INFO_PAGES[tool.target!], tool.target);
  }
  for (const id of Object.keys(pages)) assert.ok(INFO_PAGES[id], id);
});

test('renal colic compiled search index includes every consult node', () => {
  const index = JSON.parse(readFileSync(new URL('../docs/data/search-node-index.json', import.meta.url), 'utf8'));
  const indexed = index.nodes.filter((n: { treeId: string }) => n.treeId === 'renal-colic');
  assert.deepEqual(new Set(indexed.map((n: { id: string }) => n.id)), new Set(nodes.map(n => n.id)));
});

for (const query of ['renal colic', 'kidney stone pain', 'nephrolithiasis', 'ureterolithiasis', 'renal colic NSAID contraindications', 'refractory renal colic', 'infected obstructed stone', 'tamsulosin stone', 'when admit kidney stone', 'ureteroscopy', 'lithotripsy']) {
  test(`renal colic search resolves in top three: ${query}`, async () => {
    const { index } = await loadCorpus();
    const results = index.find(query, 3).results;
    assert.ok(results.some(result => result.doc.consultId === 'renal-colic' || result.doc.id.startsWith('renal-colic')), query);
  });
}

test('renal colic analgesia search does not lead to generic abdominal pain', async () => {
  const { index } = await loadCorpus();
  for (const query of ['renal colic NSAID contraindications', 'kidney stone pain', 'renal colic ketorolac']) {
    const first = index.find(query, 1).results[0];
    assert.ok(first, query);
    assert.notEqual(first.doc.consultId, 'abdominal-pain', query);
    assert.ok(first.doc.consultId === 'renal-colic' || first.doc.id.startsWith('renal-colic') || first.doc.id === 'ketorolac', query);
  }
});


test('modified consult citations are unique and renal analgesia cites NICE', async () => {
 const { ABDOMINAL_PAIN_HUB_CITATIONS: refs, ABDOMINAL_PAIN_HUB_NODES: hub } = await import('../src/data/trees/abdominal-pain-hub.ts');
 for (const list of [refs, citations]) assert.equal(new Set(list.map(c => c.num)).size, list.length);
 const source = refs.find(c => /NICE NG118/.test(c.text));
 assert.ok(source);
 assert.ok(hub.some(n => n.body?.includes('#/info/renal-colic-pain') && n.body.includes('[' + source.num + ']')));
});
