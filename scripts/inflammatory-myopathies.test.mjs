import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TREE_REGISTRY } from './tree-registry.mjs';
import { DEFAULT_CATEGORIES } from '../docs/data/categories.js';
import { INFLAMMATORY_MYOPATHIES_NODES as nodes, INFLAMMATORY_MYOPATHIES_CITATIONS as refs } from '../docs/data/trees/inflammatory-myopathies.js';
import { getToolbarConfig } from '../docs/data/toolbar-configs.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { IIM_PAGES } from '../docs/data/new-content/iim-info.js';
import { IIM_DRUGS } from '../docs/data/new-content/iim-drugs.js';
import { findDrugIdByName, getDrug } from '../docs/data/drug-store.js';
import { CONSULT_TITLE_ALIASES } from '../docs/services/search-synonyms.js';

const read = path => readFileSync(new URL('../docs/' + path, import.meta.url), 'utf8');
const id = 'inflammatory-myopathies';
const byId = new Map(nodes.map(n => [n.id, n]));
const trees = DEFAULT_CATEGORIES.flatMap(c => c.decisionTrees);

test('IIM has one registered entry and all paths lead to cited endpoints', () => {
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

test('IIM tools, pharmacy hints and all internal links resolve', () => {
  const { tools, toolbarOverflow } = getToolbarConfig(id);
  assert.equal(toolbarOverflow, true);
  assert.equal(tools.length, 11);
  for (const t of tools) assert.ok(t.action === 'jump' ? byId.has(t.target) : INFO_PAGES[t.target], t.target);
  for (const p of Object.values(IIM_PAGES)) {
    assert.equal(INFO_PAGES[p.id], p);
    assert.ok(p.citations.length);
  }
  assert.equal(IIM_DRUGS.length, 4);
  for (const d of IIM_DRUGS) assert.equal(getDrug(d.id), d);
  for (const [, kind, target, hint] of JSON.stringify([nodes, IIM_PAGES]).matchAll(/\]\(#\/(\w+)\/([^/)]+)(?:\/([^)]+))?\)/g)) {
    const valid = { tree: trees.some(t => t.id === target), info: INFO_PAGES[target], node: byId.has(target),
      drug: hint && getDrug(target)?.dosing.some(d => d.indication.toLowerCase().includes(hint.replaceAll('-', ' '))) };
    assert.ok(valid[kind], target);
    if (kind === 'tree' && hint) assert.equal(JSON.parse(read('data/node-tree-map.json')).map[hint.replace(/^node\//,'')],target);
  }
});

test('IIM emergency branches, dosing limits, search and offline delivery', () => {
  for (const key of ['iim-breath','iim-swallow','iim-ici','iim-heart','iim-injury']) {
    assert.ok(byId.get('iim-start').options.some(o => o.next === key && o.urgency === 'critical'), key);
  }
  assert.match(byId.get('iim-vent').body,/Do not wait for desaturation/);
  assert.match(byId.get('iim-swallow').recommendation,/NPO/);
  assert.match(byId.get('iim-ild').body,/anti-MDA5/i);
  assert.match(byId.get('iim-ici').recommendation,/myocarditis and myasthenia/);
  assert.match(byId.get('iim-steroid').recommendation,/Do not abruptly stop/);
  assert.match(byId.get('iim-ibm').body,/no proven durable benefit/);
  assert.match(getDrug('methotrexate-iim').dosing[0].regimen,/ONCE WEEKLY/);
  assert.equal(findDrugIdByName('BabyBIG (Botulism Immune Globulin)', 'IV infusion'), undefined);
  const ivig=getDrug('octagam-iim').dosing[0];
  assert.equal(ivig.weightCalc.dosePerKg,0.4);
  assert.equal(ivig.weightCalc.unit,'g');
  assert.match(ivig.weightCalc.label,/One day/);
  for (const key of ['dermatomyositis','polymyositis','inclusion body myositis','antisynthetase syndrome']) assert.ok(CONSULT_TITLE_ALIASES[id].includes(key));
  const map = JSON.parse(read('data/node-tree-map.json')).map;
  const index = JSON.parse(read('data/search-node-index.json')).nodes.filter(n => n.treeId === id);
  for (const n of nodes) {
    assert.equal(map[n.id], id);
    assert.ok(index.some(row => row.id === n.id && row.title === n.title), n.id);
  }
  const release = JSON.parse(read('bundle/start.js').match(/window.__MK_RELEASE = (.*);/)[1]);
  const file = release.chunks['data/trees/inflammatory-myopathies.js'];
  assert.ok(file && read('bundle/' + file).includes('iim-start'));
  assert.ok(read('sw.js').split('const BUNDLE_ASSETS = [')[1].split('];')[0].includes('./bundle/' + file));
  assert.ok(read('data/search-answer-index.json').includes('iim-drugs'));
});
