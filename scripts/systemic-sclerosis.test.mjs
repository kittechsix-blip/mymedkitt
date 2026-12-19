import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TREE_REGISTRY } from './tree-registry.mjs';
import { DEFAULT_CATEGORIES } from '../docs/data/categories.js';
import { SYSTEMIC_SCLEROSIS_NODES as nodes, SYSTEMIC_SCLEROSIS_CITATIONS as refs } from '../docs/data/trees/systemic-sclerosis.js';
import { getToolbarConfig } from '../docs/data/toolbar-configs.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { SSC_PAGES } from '../docs/data/new-content/ssc-info.js';
import { SSC_DRUGS } from '../docs/data/new-content/ssc-drugs.js';
import { getDrug } from '../docs/data/drug-store.js';
import { CONSULT_TITLE_ALIASES } from '../docs/services/search-synonyms.js';

const read = path => readFileSync(new URL('../docs/' + path, import.meta.url), 'utf8');
const id = 'systemic-sclerosis';
const byId = new Map(nodes.map(n => [n.id, n]));
const trees = DEFAULT_CATEGORIES.flatMap(c => c.decisionTrees);

test('SSC has one registered entry and all paths lead to cited endpoints', () => {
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

test('SSC tools, pharmacy hints and all internal links resolve', () => {
  const { tools, toolbarOverflow } = getToolbarConfig(id);
  assert.equal(toolbarOverflow, true);
  assert.equal(tools.length, 10);
  for (const t of tools) assert.ok(t.action === 'jump' ? byId.has(t.target) : INFO_PAGES[t.target], t.target);
  for (const p of Object.values(SSC_PAGES)) {
    assert.equal(INFO_PAGES[p.id], p);
    assert.ok(p.citations.length);
  }
  assert.equal(SSC_DRUGS.length, 2);
  for (const d of SSC_DRUGS) assert.equal(getDrug(d.id), d);
  for (const [, kind, target, hint] of JSON.stringify([nodes, SSC_PAGES]).matchAll(/\]\(#\/(\w+)\/([^/)]+)(?:\/([^)]+))?\)/g)) {
    const valid = { tree: trees.some(t => t.id === target), info: INFO_PAGES[target], node: byId.has(target),
      drug: hint && getDrug(target)?.dosing.some(d => d.indication.toLowerCase().includes(hint.replaceAll('-', ' '))) };
    assert.ok(valid[kind], target);
  }
});

test('SSC emergency branches, dosing limits, search and offline delivery', () => {
  for (const key of ['ssc-unstable', 'ssc-renal', 'ssc-digits', 'ssc-chest']) {
    assert.ok(byId.get('ssc-start').options.some(o => o.next === key && o.urgency === 'critical'), key);
  }
  for (const key of ['ssc-normal', 'ssc-ob', 'ssc-tma', 'ssc-severe', 'ssc-ace']) {
    assert.ok(byId.get('ssc-renal').options.some(o => o.next === key && o.urgency === 'critical'), key);
  }
  assert.match(byId.get('ssc-renal').body, /95 to 120/);
  assert.match(byId.get('ssc-normal').recommendation, /shock first/);
  assert.match(byId.get('ssc-tma').body, /without waiting/);
  assert.match(byId.get('ssc-tma').body, /Do not delay emergency TTP treatment/);
  assert.match(getDrug('captopril-ssc').cautions[0], /severe hypotension during plasma exchange/);
  assert.match(byId.get('ssc-ob').body, /fetal toxicity/);
  assert.match(byId.get('ssc-pah').recommendation, /Never flush/);
  assert.match(byId.get('ssc-ischemia').body, /Never combine nitrates/);
  assert.match(getDrug('captopril-ssc').dosing[0].regimen, /6.25–12.5 mg PO once/);
  assert.match(getDrug('captopril-ssc').cautions[0], /36 hours/);
  assert.match(getDrug('nifedipine-er-ssc').dosing[0].regimen, /Do not substitute immediate-release/);
  for (const key of ['scleroderma', 'scleroderma renal crisis', 'crest syndrome']) assert.ok(CONSULT_TITLE_ALIASES[id].includes(key));
  const map = JSON.parse(read('data/node-tree-map.json')).map;
  const index = JSON.parse(read('data/search-node-index.json')).nodes.filter(n => n.treeId === id);
  for (const n of nodes) {
    assert.equal(map[n.id], id);
    assert.ok(index.some(row => row.id === n.id && row.title === n.title), n.id);
  }
  const release = JSON.parse(read('bundle/start.js').match(/window.__MK_RELEASE = (.*);/)[1]);
  const file = release.chunks['data/trees/systemic-sclerosis.js'];
  assert.ok(file && read('bundle/' + file).includes('ssc-start'));
  assert.ok(read('sw.js').split('const BUNDLE_ASSETS = [')[1].split('];')[0].includes('./bundle/' + file));
  assert.ok(read('data/search-answer-index.json').includes('ssc-drugs'));
});
