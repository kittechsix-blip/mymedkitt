import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DEFAULT_CATEGORIES } from '../docs/data/categories.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { RHEUM_DX_PAGES as pages } from '../docs/data/new-content/rheum-dx.js';
import { TREE_REGISTRY } from './tree-registry.mjs';

test('Symptom guide connects all ten presentations with cited, indexed sections and valid routes', () => {
  const trees = new Set(DEFAULT_CATEGORIES.flatMap(c => c.decisionTrees.map(t => t.id)));
  const index = JSON.parse(readFileSync(new URL('../docs/data/search-answer-index.json',import.meta.url),'utf8')).info;
  const owner = JSON.parse(readFileSync(new URL('../docs/data/node-tree-map.json',import.meta.url),'utf8')).map;
  const hub = JSON.stringify(pages['rheum-dx-start']);
  assert.equal(Object.keys(pages).length, 11);
  for (const [id,page] of Object.entries(pages)) {
    assert.equal(INFO_PAGES[id],page);
    assert.ok(page.citations.length >= 3);
    assert.ok(index.some(r => r.p === id),id);
    if (id !== 'rheum-dx-start') assert.ok(hub.includes('#/info/' + id), id);
    for (const [,kind,ref] of JSON.stringify(page.sections).matchAll(/\]\(#\/(\w+)\/([^)]+)\)/g)) {
      if (kind === 'info') {
        assert.ok(INFO_PAGES[ref],ref);
        assert.doesNotMatch(JSON.stringify(INFO_PAGES[ref]), /#\/node\//,ref);
      } else {
        const [tree,node] = ref.split('/node/');
        assert.ok(kind === 'tree' && trees.has(tree) && TREE_REGISTRY[tree],ref);
        if (node) assert.equal(owner[node],tree,ref);
      }
    }
  }
});

test('Early disease and negative tests do not falsely close the differential', () => {
  for (const [key,re] of Object.entries({
    ra:/normal early films cannot exclude RA/, gca:/Do not wait for imaging or biopsy/,
    sle:/positive ANA alone/i, vasc:/Hemoptysis can be absent/, ssc:/95 to 120/,
    mono:/cannot exclude deep infection/, septic:/Crystals do not exclude coinfection/,
    gout:/at least two weeks/, iim:/Normal CK does not exclude/, aps:/normal aPTT cannot exclude APS/,
  })) assert.match(JSON.stringify(pages['rheum-dx-'+key]),re);
});
