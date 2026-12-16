import { SYNCOPE_NODES } from '../docs/data/trees/syncope.js';
import { gradientResult } from '../docs/data/hcm-gradient.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { HCM_NODES as nodes, HCM_CITATIONS as refs } from '../docs/data/trees/hypertrophic-cardiomyopathy.js';
import { TOOLBAR_CONFIGS } from '../docs/data/toolbar-configs.js';
import { getAllCategories } from '../docs/data/categories.js';
import { CONSULT_TITLE_ALIASES } from '../docs/services/search-synonyms.js';
import { loadCorpus } from './search-corpus.ts';

const id = 'hypertrophic-cardiomyopathy';
const node = (key:string) => nodes.find(n => n.id === 'hcm-'+key)!;

test('Cardiology • all paths terminate and all five tools point to cited nodes', () => {
  const em = getAllCategories().find(c => c.id === 'cardiology')!;
  assert.equal(em.decisionTrees.find(t => t.id === id)?.nodeCount,nodes.length);
  const seen = new Set<string>();
  function walk(key:string,path:string[]) {
    assert.ok(!path.includes(key));
    const n = nodes.find(item => item.id === key)!;
    assert.ok(n,key);
    seen.add(key);
    assert.ok(n.citation.length && n.citation.every(i => refs.some(r => r.num === i)));
    if(n.options) n.options.forEach(o => walk(o.next,[...path,key]));
    else if(n.next) walk(n.next,[...path,key]);
    else assert.equal(n.type,'result');
  }
  walk(node('start').id,[]);
  assert.equal(seen.size,nodes.length);
  assert.deepEqual(TOOLBAR_CONFIGS[id].map(t => t.label),['Shock','ECG','Echo','Rhythm','Dispo']);
  TOOLBAR_CONFIGS[id].forEach(t => assert.ok(seen.has(t.target)));
});
test('Obstructive shock and the basketball case', () => {
  assert.equal(nodes.length,24);
  assert.match(node('start').body,/phenylephrine/i);
  assert.equal(node('case').options.length,5);
  node('case').options.forEach((o,i) => assert.equal(nodes.find(n => n.id===o.next)!.body.startsWith('Correct.'),i===4));
  for(const suffix of ['-steps','-stop']) assert.ok(INFO_PAGES[id+suffix].sections.length);
});
test('Syncope hub links open the ECG atlas and shock pathway', () => {
  assert.equal(getAllCategories().flatMap(c=>c.decisionTrees).find(t=>t.id==='syncope')?.type,'hub');
  for(const [from,to] of [['sync-ecg','hcm-ecg'],['sync-cardiac-suspect','hcm-start']])
    assert.ok(SYNCOPE_NODES.find(n=>n.id===from)?.calculatorLinks.some(l=>l.kind==='tree' && l.id===id && l.node===to));
});
test('Three ECG examples and two echo figures ship with credits', () => {
  for(const key of ['ecg','echo','measure']) {
    assert.equal(node(key).images.length,key==='ecg'?3:1);
    for(const img of node(key).images) {
      assert.ok(existsSync('docs/'+img.src));
      assert.match(img.caption,/© .+ CC BY [34].0/);
    }
  }
});
test('LVOT gradient requires a valid isolated signal', () => {
  assert.match(gradientResult('3',false),/^Confirm/);
  for(const v of ['0','-1','300','3.222','NaN','3x','']) assert.doesNotMatch(gradientResult(v,true),/mmHg/);
  assert.match(gradientResult('3',true),/^36.00 mmHg.*Obstructive/);
  assert.match(gradientResult('4',true),/^64.00 mmHg.*At least/);
});
test('Home aliases and full-name search lead to HCM', async () => {
  for (const q of ['hcm','hocm']) assert.ok(CONSULT_TITLE_ALIASES[id].includes(q));
  const {index}=await loadCorpus();
  assert.equal(index.search('hypertrophic cardiomyopathy',8).results[0]?.doc.id,id);
});
