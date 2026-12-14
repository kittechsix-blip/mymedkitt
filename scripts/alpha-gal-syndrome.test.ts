import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { ALPHA_GAL_SYNDROME_NODES as nodes, ALPHA_GAL_SYNDROME_CITATIONS as refs, ALPHA_GAL_SYNDROME_CRITICAL_ACTIONS as critical } from '../docs/data/trees/alpha-gal-syndrome.js';
import { ANAPHYLAXIS_NODES as anaph } from '../docs/data/trees/anaphylaxis.js';
import { mealInterval } from '../docs/data/alpha-gal-calculators.js';
import { calculatorDefinition } from '../docs/components/calculator.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { TOOLBAR_CONFIGS } from '../docs/data/toolbar-configs.js';
import { loadCorpus } from './search-corpus.ts';

const id = 'alpha-gal-syndrome';
test('AGS pathways end, all references and emergency links resolve', () => {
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
  assert.match(nodes[0].body,/0.5 mg IM/);
  assert.match(nodes[0].body,/#\/tree\/anaphylaxis/);
  assert.ok(anaph.find(n=>n.id==='anaph-diagnosis').body.includes('#/tree/'+id));
});
test('Five toolbar targets and six alternatives',()=>{
  const tools=TOOLBAR_CONFIGS[id];
  assert.deepEqual(tools.map(t=>t.label),['Steps','Timeline','Differential','Testing','Discharge']);
  tools.forEach(t=>assert.ok(t.action==='calculator'?calculatorDefinition(t.target).customRender:INFO_PAGES[t.target]));
  assert.equal(INFO_PAGES['ags-differential'].sections.length,7);
  assert.match(JSON.stringify(INFO_PAGES['ags-testing']),/asymptomatic sensitization/);
});
test('Timeline handles midnight, boundaries and missing or reversed inputs',()=>{
  assert.equal(mealInterval('19:00','01:00','1'),360);
  assert.equal(mealInterval('19:00','21:00','0'),120);
  assert.equal(mealInterval('23:59','00:00','1'),1);
  for(const [m,t,d] of [['','01:00','1'],['19:00','01:00','0'],['10:00','24:00','1'],['00:00','01:00','']])
    assert.equal(mealInterval(m,t,d),null);
});
test('Photo hashes, credit and cold-urticaria context',()=>{
  const manifest=JSON.parse(readFileSync('docs/images/'+id+'/MANIFEST.json','utf8'));
  const images=nodes.flatMap(n=>n.images||[]);
  assert.equal(images.length,2);
  images.forEach(i=>{
    const m=manifest[i.src.split('/').pop()];
    assert.equal(createHash('sha256').update(readFileSync('docs/'+i.src)).digest('hex'),m.sha256);
    assert.ok(i.caption.includes(m.author)&&i.caption.includes(m.license_tag));
    assert.ok(JSON.stringify(INFO_PAGES['ags-steps']).includes(m.source_url));
  });
  assert.match(images[1].caption,/Cold urticaria/);
});
test('Search by syndrome, food or tick',async()=>{
  const {index}=await loadCorpus();
  for(const q of ['alpha gal','alpha-gal syndrome','red meat allergy','lone star tick']){
    const hit=index.search(q,1).results[0].doc;
    assert.ok(hit.id===id||hit.id.startsWith(id+'/'),q+' '+hit.id);
  }
});
