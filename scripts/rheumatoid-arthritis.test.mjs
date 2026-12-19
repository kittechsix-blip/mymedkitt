import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TREE_REGISTRY } from './tree-registry.mjs';
import { DEFAULT_CATEGORIES } from '../docs/data/categories.js';
import { RHEUMATOID_ARTHRITIS_NODES as nodes, RHEUMATOID_ARTHRITIS_CITATIONS as refs } from '../docs/data/trees/rheumatoid-arthritis.js';
import { getToolbarConfig } from '../docs/data/toolbar-configs.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { RA_PAGES } from '../docs/data/new-content/ra-info.js';
import { RA_DRUGS } from '../docs/data/new-content/ra-drugs.js';
import { getDrug } from '../docs/data/drug-store.js';
import { CONSULT_TITLE_ALIASES } from '../docs/services/search-synonyms.js';

const read = path => readFileSync(new URL('../docs/' + path, import.meta.url), 'utf8');
const id = 'rheumatoid-arthritis';
const byId = new Map(nodes.map(n => [n.id, n]));
const trees = DEFAULT_CATEGORIES.flatMap(c => c.decisionTrees);

test('RA has one registered entry and all paths lead to cited endpoints', () => {
  const [meta] = trees.filter(t => t.id === id);
  assert.equal(trees.filter(t => t.id === id).length, 1);
  assert.equal(meta.categoryId, 'rheumatology');
  assert.equal(meta.entryNodeId, TREE_REGISTRY[id].entryNodeId);
  assert.equal(meta.nodeCount, nodes.length);
  assert.equal(byId.size, nodes.length);
  const reached = new Set();
  function walk(key, path = []) {
    assert.ok(!path.includes(key), 'cycle at ' + key);
    const node = byId.get(key);
    assert.ok(node, key);
    reached.add(key);
    assert.ok(node.citation?.length && node.citation.every(n => refs.some(r => r.num === n)), key);
    if (node.type === 'result') return assert.ok(node.recommendation, key);
    assert.ok(node.options?.length, key);
    for (const option of node.options) walk(option.next, [...path, key]);
  }
  walk(meta.entryNodeId);
  assert.equal(reached.size, nodes.length);
});

test('RA tools, pharmacy hints and all internal links resolve', () => {
  const { tools, toolbarOverflow } = getToolbarConfig(id);
  assert.equal(toolbarOverflow, true);
  assert.equal(tools.length, 10);
  for (const t of tools) assert.ok(t.action === 'jump' ? byId.has(t.target) : INFO_PAGES[t.target], t.target);
  for (const p of Object.values(RA_PAGES)) {
    assert.equal(INFO_PAGES[p.id], p);
    assert.ok(p.citations.length);
  }
  assert.equal(RA_DRUGS.length, 11);
  for (const d of RA_DRUGS) assert.equal(getDrug(d.id), d);
  for (const [, kind, target, hint] of JSON.stringify([nodes, RA_PAGES]).matchAll(/\]\(#\/(\w+)\/([^/)]+)(?:\/([^)]+))?\)/g)) {
    const valid = { tree: trees.some(t => t.id === target), info: INFO_PAGES[target], node: byId.has(target),
      drug: hint && getDrug(target)?.dosing.some(d => d.indication.toLowerCase().includes(hint.replaceAll('-', ' '))) };
    assert.ok(valid[kind], target);
  }
});

test('RA hot joint, toxicity and safe flare routing survive indexing and precache', () => {
  assert.match(byId.get('ra-tap').body, /crystals/);
  assert.match(byId.get('ra-mtx').body, /undetectable/);
  assert.ok(byId.get('ra-flare').options.some(o => o.next === 'ra-hot'));
  assert.ok(CONSULT_TITLE_ALIASES[id].includes('ra'));
  const map = JSON.parse(read('data/node-tree-map.json')).map;
  const index = JSON.parse(read('data/search-node-index.json')).nodes.filter(n => n.treeId === id);
  for (const n of nodes) {
    assert.equal(map[n.id], id);
    assert.ok(index.some(row => row.id === n.id && row.title === n.title), n.id);
  }
  const release = JSON.parse(read('bundle/start.js').match(/window.__MK_RELEASE = (.*);/)[1]);
  const file = release.chunks['data/trees/rheumatoid-arthritis.js'];
  assert.ok(file && read('bundle/' + file).includes('ra-start'));
  assert.ok(read('sw.js').split('const BUNDLE_ASSETS = [')[1].split('];')[0].includes('./bundle/' + file));
  assert.ok(read('data/search-answer-index.json').includes('ra-dmards'));
});
