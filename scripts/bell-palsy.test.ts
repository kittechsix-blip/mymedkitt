import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { BELL_PALSY_NODES as nodes, BELL_PALSY_CITATIONS as citations, BELL_PALSY_CRITICAL_ACTIONS as critical } from '../src/data/trees/bell-palsy.ts';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { TOOLBAR_CONFIGS } from '../docs/data/toolbar-configs.js';
import { ALL_DRUGS } from '../docs/data/drug-store.js';
import { getCalculatorIds } from '../docs/components/calculator.js';
import { loadCorpus } from './search-corpus.ts';
const map=new Map(nodes.map(n=>[n.id,n]));
const edges=(n:typeof nodes[number])=>[...(n.next?[n.next]:[]),...(n.options??[]).map(o=>o.next)];
test('Bell palsy graph: all branches reachable, cited and have disposition',()=>{
 assert.equal(map.size,nodes.length);
 const visited=new Set<string>(),q=['bell-palsy-start'];
 while(q.length){const id=q.pop()!;if(visited.has(id))continue;visited.add(id);const n=map.get(id);assert.ok(n,id);q.push(...edges(n));}
 assert.equal(visited.size,nodes.length);
 for(const n of nodes){
  assert.ok(n.citation?.length,n.id);
  for(const c of n.citation??[])assert.ok(citations.some(x=>x.num===c),n.id+' citation '+c);
  const seen=new Set<string>(),queue=[n.id];let terminal=false;
  while(queue.length){const id=queue.pop()!;if(seen.has(id))continue;seen.add(id);const x=map.get(id);assert.ok(x,id);if(x.type==='result')terminal=true;queue.push(...edges(x));}
  assert.ok(terminal,n.id+' lacks disposition');
 }
 for(const c of critical)assert.ok(map.has(c.nodeId));
});
test('Bell palsy five tools and Stop resolve',()=>{
 const tools=TOOLBAR_CONFIGS['bell-palsy'];assert.equal(tools.length,5);
 for(const t of tools){if(t.action==='calculator')assert.ok(getCalculatorIds().includes(t.target!));else assert.ok(INFO_PAGES[t.target!]);}
 assert.ok(INFO_PAGES['bell-palsy-stop']);
});
test('Bell drug links open disease-specific regimens',()=>{
 for(const id of ['prednisolone','valacyclovir']){
 const drug=ALL_DRUGS.find(d=>d.id===id)!;assert.ok(drug);
 const dose=drug.dosing.find(d=>/Bell palsy/i.test(d.indication));assert.ok(dose);
 assert.match(dose.regimen,/72 hours/);
 if(id==='valacyclovir'){assert.match(dose.regimen,/monotherapy/i);assert.match(dose.regimen,/renal/i);}
 else {assert.match(dose.regimen,/60 mg/);assert.match(dose.regimen,/diabetes/);}
 }
});
const {index}=await loadCorpus();
for(const query of ['Bell palsy steroid dose',"Bell's palsy",'Bells palsy','Bell palsy eye protection','Bell palsy prognosis','Bell palsy diabetes','bilateral facial palsy']){
 test('Bell palsy search rank one: '+query,()=>{
 const result=index.find(query,3).results[0];assert.ok(result);assert.match(JSON.stringify(result.doc),/bell-palsy/);
 });
}

test('Prognosis safety overrides and follow-up milestones',async()=>{
 const {computeBellPalsyPrognosis: calc}=await import('../docs/data/bell-palsy-prognosis.js');
 const base={severity:0,time:0,trajectory:0,eye:0};
 assert.equal(calc({...base,severity:-1}).value,'Incomplete');
 assert.equal(calc({...base,severity:2}).value,'Uncertain');
 assert.equal(calc({...base,time:2,trajectory:1}).value,'Refer');
 assert.match(calc({...base,time:1}).description,/Reassess absent improvement/);
 assert.equal(calc({...base,trajectory:2}).value,'Reassess');
 assert.equal(calc({...base,severity:-1,eye:2}).value,'Eye urgent');
 assert.equal(calc({...base,severity:-1,atypical:1}).value,'Reassess');
 assert.match(calc({...base,eye:2,atypical:1}).description,/Urgent eye assessment/);
 for(let severity=0;severity<3;severity++)for(let time=0;time<3;time++)for(let trajectory=0;trajectory<3;trajectory++)for(let eye=0;eye<3;eye++){
  const r=calc({severity,time,trajectory,eye});assert.ok(r.description&&r.label);
  if(eye===2)assert.equal(r.value,'Eye urgent');
 }
});

test('All Bell nodes are searchable, including steroid dose',()=>{
 const index=JSON.parse(readFileSync(new URL('../docs/data/search-node-index.json',import.meta.url),'utf8'));
 const indexed=index.nodes.filter((n:{treeId:string})=>n.treeId==='bell-palsy');
 assert.equal(indexed.length,nodes.length);
 assert.ok(indexed.some((n:{id:string})=>n.id==='bell-palsy-steroids'));
});
