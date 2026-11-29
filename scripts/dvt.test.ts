import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DVT_NODES as nodes, DVT_CITATIONS as citations } from '../src/data/trees/dvt.ts';
const byId = new Map(nodes.map(n=>[n.id,n]));
const targets = (id:string) => {const n=byId.get(id)!;return [...(n.next?[n.next]:[]),...(n.options??[]).map(o=>o.next)];};
test('DVT paths resolve and every node can reach a disposition',()=>{
 assert.equal(byId.size,nodes.length);
 for(const n of nodes){
  for(const c of n.citation??[])assert.ok(citations.some(x=>x.num===c),`${n.id}: citation ${c}`);
  for(const id of targets(n.id))assert.ok(byId.has(id),`${n.id} -> ${id}`);
  const seen=new Set<string>(),todo=[n.id];let result=false;
  while(todo.length){const id=todo.pop()!;if(seen.has(id))continue;seen.add(id);if(byId.get(id)!.type==='result')result=true;todo.push(...targets(id));}
  assert.ok(result,n.id);
 }
});
test('unsafe proximal DVT has filter and no-intervention exits without automatic anticoagulation',()=>{
 assert.ok(targets('dvt-ac-safety').includes('dvt-ivc'));
 assert.ok(targets('dvt-ivc').includes('dvt-no-options'));
 assert.ok(targets('dvt-no-options').includes('dvt-dispo-admit'));
 const end=byId.get('dvt-dispo-admit')!;
 assert.match(end.recommendation!,/only when safe/);
 assert.doesNotMatch(end.body,/Start anticoagulation immediately|24-48/);
});
test('direct proximal route keeps limb-threat override and compartment assessment',()=>{
 assert.equal(byId.get('dvt-proximal')!.next,'dvt-ac-safety');
 assert.ok(targets('dvt-ac-safety').includes('dvt-high-risk'));
 assert.match(byId.get('dvt-high-risk')!.body,/compartment syndrome/);
 assert.match(byId.get('dvt-high-risk')!.body,/Preserved pulses/);
});
test('isolated calf pathway allows surveillance and gates anticoagulant selection',()=>{
 assert.ok(targets('dvt-calf').includes('dvt-calf-surveillance'));
 assert.ok(targets('dvt-calf').includes('dvt-calf-ac-safety'));
 assert.ok(targets('dvt-calf-ac-safety').includes('dvt-calf-surveillance'));
 assert.match(byId.get('dvt-calf-surveillance')!.body,/weekly.*2 weeks/i);
});
