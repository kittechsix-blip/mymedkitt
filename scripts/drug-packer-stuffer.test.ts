import { INFO_PAGES } from '../docs/data/info-pages.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { DRUG_PACKER_STUFFER_NODES as nodes, DRUG_PACKER_STUFFER_CITATIONS as refs } from '../docs/data/trees/drug-packer-stuffer.js';
import { TOOLBAR_CONFIGS } from '../docs/data/toolbar-configs.js';
import { getAllCategories } from '../docs/data/categories.js';
import { loadCorpus } from './search-corpus.ts';

const id = 'drug-packer-stuffer';
const node = (key:string) => nodes.find(n => n.id === id+'-'+key)!;

test('EM • all paths terminate and all five tools point to cited nodes', () => {
  const em = getAllCategories().find(c => c.id === 'emergency-medicine')!;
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
  assert.deepEqual(TOOLBAR_CONFIGS[id].map(t => t.label),['Triage','Resus','Imaging','Consent','Dispo']);
  TOOLBAR_CONFIGS[id].forEach(t => assert.ok(seen.has(t.target)));
});
test('Severe cocaine toxicity • surgical escalation, D alone correct', () => {
  assert.match(node('start').body,/emergent operative removal/);
  assert.equal(node('case').options.length,5);
  node('case').options.forEach((o,i) => assert.equal(nodes.find(n => n.id===o.next)!.body.startsWith('Correct.'),i===3));
  assert.match(node('wbi3').body,/Do not start/);
  assert.equal(node('capacity').options.length,4);
  assert.match(node('setting1').body,/14 of 138/);
  assert.match(node('setting2').body,/12 monitored hours/);
  assert.match(node('setting3').body,/does not apply/);
});
test('Three attributed radiology figures ship', () => {
  assert.equal(node('atlas').images.length,3);
  for(const img of node('atlas').images) {
    assert.ok(existsSync('docs/'+img.src));
    assert.match(img.caption,/CC BY 4.0/);
  }
});
test('Consult ranks first for all requested terms', async () => {
  const {index}=await loadCorpus();
  for(const q of ['packer','stuffer','drug mule']) {
    const hits=index.search(q,8).results.map(r=>r.doc.id);
    assert.equal(hits[0].split('/')[0],id,q+' '+hits);
  }
});

test('Surgically altered GI anatomy • hold irrigation before PEG instructions', () => {
  const stop = INFO_PAGES[id+'-stop'].sections.find(s => s.heading === 'Stop unsafe irrigation')!;
  const steps = INFO_PAGES[id+'-steps'].sections.find(s => s.heading === '3 · Identify the exposure')!;
  for (const text of [node('wbi').body, node('wbi1').body, stop.body, steps.body]) {
    assert.match(text, /Hold whole-bowel irrigation .*gastric bypass.*surgically altered GI anatomy.*toxicology and surgical review/i);
  }
  for (const key of ['wbi','wbi1']) assert.ok(node(key).citation.includes(1));
  for (const page of [stop,steps]) assert.match(page.body, /surgical review\. \[1\]/);
  const stable = node('wbi1').body;
  assert.ok(stable.indexOf('gastric bypass') < stable.indexOf('Consider PEG'));
});
