import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculatorDefinition} from '../docs/components/calculator.js';
import {INFO_PAGES} from '../docs/data/info-pages.js';
import {TOOLBAR_CONFIGS} from '../docs/data/toolbar-configs.js';
import {PSYCHOGENIC_POLYDIPSIA_NODES as nodes, PSYCHOGENIC_POLYDIPSIA_CITATIONS as refs, PSYCHOGENIC_POLYDIPSIA_CRITICAL_ACTIONS as actions} from '../docs/data/trees/psychogenic-polydipsia.js';
import {loadCorpus} from './search-corpus.ts';
const id='psychogenic-polydipsia';
test('Every branch and critical action resolves with references',()=>{
  const seen=new Set<string>();
  function visit(key:string){
    const node=nodes.find(n=>n.id===key);
    assert.ok(node,key);
    if(seen.has(key)) return;
    seen.add(key);
    assert.ok(node.citation.length && node.citation.every(i=>refs.some(r=>r.num===i)));
    if(node.options) node.options.forEach(o=>visit(o.next));
    else if(node.next) visit(node.next);
    else assert.equal(node.type,'result');
  }
  visit(id+'-start');
  assert.equal(seen.size,nodes.length);
  actions.forEach(a=>assert.ok(seen.has(a.nodeId)));
});
test('Five working tools and consistent rescue exclusions',()=>{
  const tools=TOOLBAR_CONFIGS[id];
  assert.deepEqual(tools.map(t=>t.label),['Steps','Lab Split','3% Saline','Na Trend','Rescue']);
  tools.forEach(t=>assert.ok(t.action==='calculator'?calculatorDefinition(t.target):INFO_PAGES[t.target]));
  for(const key of ['pp-rescue','na-overcorrection','na-lab-interpretation','na-ddavp-clamp','na-ods-risk'])
    assert.match(JSON.stringify(INFO_PAGES[key]),/No routine DDAVP clamp/);
  assert.match(JSON.stringify(INFO_PAGES['pp-saline']),/100 mL IV over 10 min/);
  assert.match(JSON.stringify(INFO_PAGES['pp-saline']),/three total/);
});
test('Both hubs link directly and water excess has no automatic medication',async()=>{
  for(const [file,key] of [['sodium','na-hypo-water-excess'],['altered-mental-status-hub','ams-metabolic']]){
    const m=await import('../docs/data/trees/'+file+'.js');
    const node=m[Object.keys(m).find(k=>k.endsWith('_NODES'))].find(n=>n.id===key);
    assert.ok(node.body.includes('#/tree/'+id));
    assert.ok(node.calculatorLinks.some(l=>l.kind==='tree'&&l.id===id));
    assert.equal(node.treatment,undefined);
  }
});
test('Paired specimens, solute, urine sodium boundaries and DI',()=>{
  const labs=(na=115,serum=260,urine=100,una=0,diet=0)=>calculatorDefinition('polydipsia-labs').computeResult({na,serum,urine,una,diet});
  assert.match(labs(135).description,/diabetes insipidus/);
  assert.match(labs(130,275).label,/unconfirmed/);
  assert.match(labs(130,274,0).label,/Hypotonic/);
  assert.match(labs().label,/water excess/);
  assert.match(labs(120,250,100,0,1).description,/Feeding/);
  assert.match(labs(120,250,101,1).description,/arterial/);
  assert.match(labs(120,250,101,2).description,/SIAD/);
  assert.match(labs(0).label,/Enter/);
});
test('Trend enforces risk, elapsed time and avoids reassurance',()=>{
  const trend=(first=110,last=118,hours=24,risk=0,flow=0)=>calculatorDefinition('polydipsia-trend').computeResult({first,last,hours,risk,flow});
  assert.match(trend().label,/Ceiling/);
  assert.match(trend(105,113,24,2).label,/Ceiling/);
  assert.match(trend(110,120,24,2).label,/Ceiling/);
  assert.match(trend(110,126,48).label,/Ceiling/);
  assert.match(trend(110,128,48,2).label,/Ceiling/);
  assert.match(trend(110,111,1,2,1).description,/Brisk/);
  assert.match(trend(110,109).label,/Falling/);
  assert.match(trend(110,118,49).label,/interval/);
  assert.match(trend(110,118,0).label,/Enter/);
  assert.match(trend(NaN).label,/Enter/);
});
test('Title, misspelling and water intoxication rank first',async()=>{
  const {index}=await loadCorpus();
  for(const q of ['psychogenic polydipsia','psychogenic polydypsia','water intoxication']){
    const hit=index.search(q,1).results[0].doc;
    assert.ok(hit.id===id||hit.id.startsWith(id+'/'),q+' '+hit.id);
  }
});
