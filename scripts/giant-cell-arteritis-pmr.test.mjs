import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TREE_REGISTRY } from './tree-registry.mjs';
import { DEFAULT_CATEGORIES } from '../docs/data/categories.js';
import { GIANT_CELL_ARTERITIS_PMR_NODES as nodes, GIANT_CELL_ARTERITIS_PMR_CITATIONS as refs } from '../docs/data/trees/giant-cell-arteritis-pmr.js';
import { getToolbarConfig } from '../docs/data/toolbar-configs.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { GCA_PAGES } from '../docs/data/new-content/gca-info.js';
import { GCA_DRUGS } from '../docs/data/new-content/gca-drugs.js';
import { getDrug } from '../docs/data/drug-store.js';
import { CONSULT_TITLE_ALIASES } from '../docs/services/search-synonyms.js';

const read = path => readFileSync(new URL('../docs/' + path, import.meta.url), 'utf8');
const id = 'giant-cell-arteritis-pmr';
const byId = new Map(nodes.map(n => [n.id, n]));
const trees = DEFAULT_CATEGORIES.flatMap(c => c.decisionTrees);

test('GCA has one registered entry and all paths lead to cited endpoints', () => {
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

test('GCA tools, pharmacy hints and all internal links resolve', () => {
  const { tools, toolbarOverflow } = getToolbarConfig(id);
  assert.equal(toolbarOverflow, true);
  assert.equal(tools.length, 9);
  for (const t of tools) assert.ok(t.action === 'jump' ? byId.has(t.target) : INFO_PAGES[t.target], t.target);
  for (const p of Object.values(GCA_PAGES)) {
    assert.equal(INFO_PAGES[p.id], p);
    assert.ok(p.citations.length);
  }
  assert.equal(GCA_DRUGS.length, 5);
  for (const d of GCA_DRUGS) assert.equal(getDrug(d.id), d);
  for (const [, kind, target, hint] of JSON.stringify([nodes, GCA_PAGES]).matchAll(/\]\(#\/(\w+)\/([^/)]+)(?:\/([^)]+))?\)/g)) {
    const valid = { tree: trees.some(t => t.id === target), info: INFO_PAGES[target], node: byId.has(target),
      drug: hint && getDrug(target)?.dosing.some(d => d.indication.toLowerCase().includes(hint.replaceAll('-', ' '))) };
    assert.ok(valid[kind], target);
  }
});

test('GCA acuity, oral dose cap, search and offline delivery', () => {
  for (const start of ['gca-start', 'gca-cranial', 'gca-pmr', 'gca-relapse', 'gca-large']) {
    assert.ok(byId.get(start).options.some(o => o.next === 'gca-eye'), start);
  }
  assert.match(byId.get('gca-eye').body, /60–100 mg PO now/);
  assert.match(byId.get('gca-isolated').body, /inadequate for GCA/);
  const { dosePerKg, maxDose } = getDrug('prednisone-gca').dosing[0].weightCalc;
  assert.deepEqual([dosePerKg, maxDose], [1, 80]);
  for (const key of ['gca', 'pmr', 'temporal arteritis']) assert.ok(CONSULT_TITLE_ALIASES[id].includes(key));
  const map = JSON.parse(read('data/node-tree-map.json')).map;
  const index = JSON.parse(read('data/search-node-index.json')).nodes.filter(n => n.treeId === id);
  for (const n of nodes) {
    assert.equal(map[n.id], id);
    assert.ok(index.some(row => row.id === n.id && row.title === n.title), n.id);
  }
  const release = JSON.parse(read('bundle/start.js').match(/window.__MK_RELEASE = (.*);/)[1]);
  const file = release.chunks['data/trees/giant-cell-arteritis-pmr.js'];
  assert.ok(file && read('bundle/' + file).includes('gca-start'));
  assert.ok(read('sw.js').split('const BUNDLE_ASSETS = [')[1].split('];')[0].includes('./bundle/' + file));
  assert.ok(read('data/search-answer-index.json').includes('gca-doses'));
});
