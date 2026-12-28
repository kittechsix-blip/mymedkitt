import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {BOXER_NODES,BOXER_CITATIONS} from '../docs/data/trees/boxers-fracture.js';
import {SPLINTING_NODES} from '../docs/data/trees/splinting.js';
import {assessBoxer} from '../docs/components/boxers-fracture.js';
import {TOOLBAR_CONFIGS} from '../docs/data/toolbar-configs.js';
import {BOXER_INFO_PAGES} from '../docs/data/boxers-fracture-info.js';
import {createHash} from 'node:crypto';
test('Boxer decision requires complete reassuring findings',()=>{
  const stable=['no','yes','no','no','low','no'];
  const change=(i,v)=>stable.map((value,index)=>i===index?v:value);
  assert.match(assessBoxer(stable),/^Consider buddy/);
  for(let i=0;i<6;i++) assert.match(assessBoxer(change(i,'')),/^Incomplete/);
  assert.match(assessBoxer(change(4,'mid')),/^Gray/);
  assert.match(assessBoxer(change(4,'high')),/^Discuss/);
  for(const i of [2,3]) assert.match(assessBoxer(change(i,'yes')),/^Urgent/);
  assert.match(assessBoxer(['yes','','yes','','','']),/^Emergency/);
  assert.match(assessBoxer(change(1,'no')),/^Outside/);
});
test('Each card reachable and indexed, credited images stored locally',()=>{
  const index=JSON.parse(fs.readFileSync('docs/data/search-node-index.json')).nodes;
  const seen=new Set(['boxer-exam']);
  for(const id of seen){
    const n=BOXER_NODES.find(x=>x.id===id);
    assert(n.body && n.citation.every(i=>BOXER_CITATIONS[i-1]?.num===i));
    assert(index.some(x=>x.id===id && x.treeId==='boxers-fracture'));
    for(const image of n.images??[]) assert(image.sourceUrl && image.licenseUrl && fs.existsSync('docs/'+image.src));
    n.options?.forEach(o=>seen.add(o.next));
  }
  assert.equal(seen.size,20);
  const [mine,theirs]=[BOXER_NODES.find(n=>n.id==='boxer-splint'),SPLINTING_NODES.find(n=>n.id==='splint-ulnar-gutter')].map(n=>n.images[0]);
  for(const k of ['src','alt','caption','sourceUrl','licenseUrl']) assert.equal(mine[k],theirs[k]);
  const manifest=JSON.parse(fs.readFileSync('docs/assets/boxers-fracture/MANIFEST.json'));
  for(const [name,m] of Object.entries(manifest)) assert.equal(createHash('sha256').update(fs.readFileSync('docs/assets/boxers-fracture/'+name)).digest('hex'),m.sha256);
});
test('Every card shows a way onward, and the five tools lead the toolbar',()=>{
  for(const id of ['boxers-fracture-steps','boxers-fracture-stop']) assert.deepEqual(BOXER_INFO_PAGES[id].citations,BOXER_CITATIONS);
  // result cards draw no Continue button, so each one needs a link in its own text
  for(const n of BOXER_NODES) assert(n.options?.length || n.body.includes('](#/'),n.id);
  assert.deepEqual(TOOLBAR_CONFIGS['boxers-fracture'].map(t=>t.label),['Exam','Films','Decide','Reduce','Splint','Stop','Steps']);
});
