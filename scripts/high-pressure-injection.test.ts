import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { HIGH_PRESSURE_INJECTION_NODES as nodes, HIGH_PRESSURE_INJECTION_CITATIONS as refs, HIGH_PRESSURE_INJECTION_CRITICAL_ACTIONS as critical } from '../docs/data/trees/high-pressure-injection.js';
import { COMPARTMENT_SYNDROME_NODES as cs } from '../docs/data/trees/compartment-syndrome.js';
import { products, tetanusPlan } from '../docs/data/high-pressure-injection-calculators.js';
import { calculatorDefinition } from '../docs/components/calculator.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { TOOLBAR_CONFIGS } from '../docs/data/toolbar-configs.js';
import { loadCorpus } from './search-corpus.ts';

const id = 'high-pressure-injection';
test('Hand injection • every path ends, critical actions resolve and case includes all five answers', () => {
  const visited = new Set<string>();
  function visit(key:string, path:string[]) {
    assert.ok(!path.includes(key));
    const n = nodes.find(x=>x.id===key);
    assert.ok(n,key);
    visited.add(key);
    assert.ok(n.citation.length && n.citation.every(i=>refs.some(r=>r.num===i)));
    if (n.options) n.options.forEach(o=>visit(o.next,[...path,key]));
    else if (n.next) visit(n.next,[...path,key]);
    else assert.equal(n.type,'result');
  }
  visit(id+'-start',[]);
  assert.equal(visited.size,nodes.length);
  critical.forEach(c=>assert.ok(visited.has(c.nodeId)));
  assert.equal(nodes.find(n=>n.id==='hpi-case').options.length,5);
  assert.match(nodes[0].body,/wide operative exploration and debridement/);
  assert.match(nodes[0].body,/digital blocks, ice, solvent/);
  assert.match(nodes[0].body,/IV antibiotics/);
  assert.ok(nodes.some(n=>n.body.includes('#/tree/compartment-syndrome')));
  assert.ok(cs.find(n=>n.id==='cs-causes2').body.includes('#/tree/'+id));
});
test('Five toolbar targets and six distinct product pathways',()=>{
  const tools=TOOLBAR_CONFIGS[id];
  assert.deepEqual(tools.map(t=>t.label),['Steps','Material','Images','Tetanus','Transfer']);
  tools.forEach(t=>assert.ok(t.action==='calculator'?calculatorDefinition(t.target).customRender:INFO_PAGES[t.target]));
  assert.equal(new Set(products.map(x=>x[1])).size,6);
  assert.match(products[0][1],/debridement/);
  assert.match(products[3][1],/amputation/);
  assert.match(products[4][1],/serial exams/);
});
test('Dirty wound series, 5-year threshold, immune risk and unknown status',()=>{
  const plan=(last:string,risk='No')=>tetanusPlan('Complete',last,risk);
  assert.match(plan('Less than 5 years').vaccine,/No booster/);
  assert.match(plan('Less than 5 years').tig,/No TIG/);
  assert.match(plan('5 years or more').vaccine,/booster now/);
  assert.match(plan('Less than 5 years','Yes').tig,/250 IU IM/);
  assert.match(plan('Unknown date','Uncertain').tig,/Verify/);
  assert.match(tetanusPlan('Unknown or incomplete','','No').tig,/250 IU IM/);
  assert.match(tetanusPlan('Unknown or incomplete','','No').vaccine,/Tdap now/);
});
test('Both approved atlas images have intact hashes, zoom and credit',()=>{
  const manifest=JSON.parse(readFileSync('docs/images/'+id+'/MANIFEST.json','utf8'));
  const images=INFO_PAGES['hpi-images'].sections.flatMap(n=>n.image?[n.image]:[]);
  assert.equal(images.length,2);
  images.forEach(i=>{
    const m=manifest[i.src.split('/').pop()];
    assert.equal(createHash('sha256').update(readFileSync('docs/'+i.src)).digest('hex'),m.sha256);
    assert.ok(i.openable&&i.caption.includes(m.author)&&i.caption.includes('CC BY 4.0'));
  });
  assert.match(images[1].caption,/lime-based/);
});
test('First hit for the missed search and occupational aliases',async()=>{
  const {index}=await loadCorpus();
  for(const q of ['high pressure injection injury management','paint gun','grease gun','injection injury','hydraulic injection']){
    const hit=index.search(q,1).results[0].doc;
    assert.ok(hit.id===id||hit.id.startsWith(id+'/'),q+' '+hit.id);
  }
});
