import { INFO_PAGES } from '../docs/data/info-pages.js';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import { MAOI_TYRAMINE_NODES as nodes, MAOI_TYRAMINE_CITATIONS as refs, MAOI_TYRAMINE_CRITICAL_ACTIONS as actions } from '../docs/data/trees/maoi-tyramine.js';
import { HTNE_NODES as hypertension } from '../docs/data/trees/hypertensive-emergency-adult.js';
import { TOOLBAR_CONFIGS } from '../docs/data/toolbar-configs.js';
import { MAOI_TOOLS } from '../docs/data/maoi-tyramine-calculators.js';
import { getAllCategories } from '../docs/data/categories.js';
import {loadCorpus} from './search-corpus.ts';

const id = 'maoi-tyramine';
const node = (suffix:string) => nodes.find(n=>n.id===id+'-'+suffix)!;
test('MAOI • Toxicology and all clinical paths are reachable with citations',()=>{
  const category = getAllCategories().find(c=>c.id==='toxicology')!;
  assert.equal(category.decisionTrees.find(t=>t.id===id)?.nodeCount,nodes.length);
  const seen=new Set<string>();
  function visit(key:string, path:string[]) {
    assert.ok(!path.includes(key));
    const n=nodes.find(item=>item.id===key);
    assert.ok(n,key);
    seen.add(key);
    assert.ok(n.citation.length && n.citation.every(i=>refs.some(r=>r.num===i)));
    if(n.options) n.options.forEach(o=>visit(o.next,[...path,key]));
    else if(n.next) visit(n.next,[...path,key]);
    else assert.equal(n.type,'result');
  }
  visit(id+'-start',[]);
  assert.equal(seen.size,nodes.length);
  actions.forEach(a=>assert.ok(seen.has(a.nodeId)));
  assert.deepEqual(TOOLBAR_CONFIGS[id].map(t=>t.target),Object.values(MAOI_TOOLS).map(t=>t.id));
});
test('MAOI • persistent crisis, timed observation and overdose stay distinct',()=>{
  assert.equal(INFO_PAGES[id+'-stop'].sections.length,4);
  assert.equal(node('case').options.length,5);
  assert.equal(node('bp').options.length,3);
  assert.match(node('answer-2').body,/Correct/);
  assert.match(node('alpha').body,/angina.*5 mg slowly IV.*No automatic repeat/s);
  assert.match(node('observe').body,/4 hours after symptoms fully resolve/);
  assert.match(node('overdose').body,/Hospitalize immediately.*24 to 48 hours/s);
  assert.doesNotMatch(node('overdose').body,/\b4 hours/);
  assert.equal(node('clues').calculatorLinks[0].node,'hyper-cooling');
  for(const [from,to] of [['start','exc-pheo'],['dispo','dispo']]){
    const key='hypertensive-emergency-adult-'+to;
    assert.equal(node(from).calculatorLinks[0].node,key);
    const host=hypertension.find(n=>n.id===key)!;
    if(from==='start') assert.ok(host.body.includes('#/tree/maoi-tyramine/node/maoi-tyramine-bp'));
    else assert.equal(host.calculatorLinks[0].node,node('dispo').id);
  }
});
test('MAOI • both missed queries rank Toxicology first and index both hypertension steps',async()=>{
  const {index,keys}=await loadCorpus();
  for(const q of ['MAOI hypertensive crisis drugs to avoid','MAOI crisis']){
    const hits=index.search(q,8).results.map(r=>r.doc.id);
    assert.ok(hits[0].split('/')[0]===id,q+' '+hits);
    for(const suffix of ['exc-pheo','dispo'])assert.ok(keys.has('node:hypertensive-emergency-adult/hypertensive-emergency-adult-'+suffix),q+' '+hits);
  }
});
