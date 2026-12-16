import { INFO_PAGES } from '../docs/data/info-pages.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { DRUG_PACKER_STUFFER_NODES as nodes, DRUG_PACKER_STUFFER_CITATIONS as refs, DRUG_PACKER_STUFFER_CRITICAL_ACTIONS as CRITICAL_ACTIONS } from '../docs/data/trees/drug-packer-stuffer.js';
import { TOOLBAR_CONFIGS } from '../docs/data/toolbar-configs.js';
import { getAllCategories } from '../docs/data/categories.js';
import { loadCorpus } from './search-corpus.ts';

const id = 'drug-packer-stuffer';
const node = (key:string) => nodes.find(n => n.id === id+'-'+key)!;

test('EM • every node reachable, no dead ends, toolbar targets resolve', () => {
  const em = getAllCategories().find(c => c.id === 'emergency-medicine')!;
  assert.equal(em.decisionTrees.find(t => t.id === id)?.nodeCount,nodes.length);
  assert.equal(new Set(nodes.map(n => n.id)).size,nodes.length);
  const seen = new Set<string>();
  function walk(key:string) {
    if(seen.has(key)) return;
    const n = nodes.find(item => item.id === key)!;
    assert.ok(n,key);
    seen.add(key);
    assert.ok(n.citation!.length && n.citation!.every(i => refs.some(r => r.num === i)),key);
    assert.ok(n.summary,key+' summary');
    if(n.options) { assert.ok(n.options.length>=2,key); n.options.forEach(o => walk(o.next)); }
    else if(n.next) walk(n.next);
    else assert.equal(n.type,'result',key+' is a dead end');
  }
  walk(node('start').id);
  assert.equal(seen.size,nodes.length);
  const labels = TOOLBAR_CONFIGS[id].map(t => t.label);
  assert.deepEqual(labels,['Steps','Stop','Imaging','Pre-transfer','Teaching Case']);
  for(const t of TOOLBAR_CONFIGS[id]) {
    if(t.action==='overlay') assert.ok(INFO_PAGES[t.target],t.target);
  }
  assert.ok(TOOLBAR_CONFIGS[id].some(t => t.action==='calculator' && t.target==='packet-clearance'));
  for(const a of CRITICAL_ACTIONS) assert.ok(nodes.some(n => n.id===a.nodeId),a.nodeId);
  assert.ok(CRITICAL_ACTIONS.length>=5 && CRITICAL_ACTIONS.length<=7);
  assert.ok(!refs.some(r => r.num===22));
});
test('Entry options carry urgency and reach the right paths', () => {
  const o = node('start').options!;
  assert.equal(node('start').safetyLevel,'critical');
  assert.deepEqual(o.map(x => x.urgency),['critical','urgent','urgent','urgent','urgent',undefined]);
  assert.equal(o[0].next,'drug-packer-stuffer-tox');
  assert.match(node('start').body,/1-800-222-1222/);
  assert.match(node('start').body,/#\/info\/drug-packer-stuffer-steps/);
});
test('Severe cocaine toxicity • surgical escalation and key numbers', () => {
  assert.match(node('tox').body,/requires immediate operative removal/);
  assert.match(nodes.find(n => n.id==='dps-surgery')!.recommendation!,/emergent operative removal/);
  assert.match(nodes.find(n => n.id==='dps-opioid')!.body,/0\.4–2 mg IV, repeating every 2–3 minutes/);
  assert.match(nodes.find(n => n.id==='dps-seizure')!.body,/4 mg IV over 2 minutes/);
  assert.match(nodes.find(n => n.id==='dps-charcoal')!.body,/50 g/);
  assert.equal(nodes.find(n => n.id==='dps-capacity')!.options!.length,4);
  assert.match(nodes.find(n => n.id==='dps-packer-clear')!.body,/14 of 138/);
  assert.match(nodes.find(n => n.id==='dps-stuffer-obs')!.body,/12 monitored hours/);
  assert.match(nodes.find(n => n.id==='dps-resolved')!.body,/does not apply/);
  assert.match(nodes.find(n => n.id==='dps-wbi')!.body,/Never use mineral oil/);
  const surgery = nodes.find(n => n.id==='dps-surgery')!;
  assert.equal(surgery.type,'result');
  assert.equal(surgery.safetyLevel,'critical');
});
test('Teaching case lives in an info page with D the only correct answer', () => {
  const sec = INFO_PAGES[id+'-case'].sections;
  assert.equal(sec.filter(s => /Correct\./.test(s.body)).map(s => s.heading).join(),'D · Emergent surgical removal');
  assert.ok(!nodes.some(n => /case[0-4]?$/.test(n.id)));
});
test('Three attributed radiology figures ship with an Image Credits list', () => {
  const imgs = nodes.find(n => n.id==='dps-packer-ct')!.images!;
  assert.equal(imgs.length,3);
  for(const img of imgs) {
    assert.ok(existsSync('docs/'+img.src));
    assert.match(img.caption!,/CC BY 4.0/);
  }
  const page = INFO_PAGES[id+'-imaging'];
  assert.equal(page.sections.filter(s => s.image).length,3);
  for(const s of page.sections.filter(s => s.image)) assert.ok(existsSync('docs/'+s.image!.src));
  assert.ok(page.sections.some(s => s.heading==='Image Credits' && /CC BY 4\.0/.test(s.body)));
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
  for (const text of [nodes.find(n => n.id==='dps-wbi')!.body, nodes.find(n => n.id==='dps-wbi-run')!.body, stop.body, steps.body]) {
    assert.match(text, /Hold whole-bowel irrigation .*gastric bypass.*surgically altered GI anatomy.*toxicology and surgical review/i);
  }
  for (const key of ['dps-wbi','dps-wbi-run']) assert.ok(nodes.find(n => n.id===key)!.citation!.includes(1));
  for (const page of [stop,steps]) assert.match(page.body, /surgical review\. \[1\]/);
  const stable = nodes.find(n => n.id==='dps-wbi-run')!.body;
  assert.ok(stable.indexOf('gastric bypass') < stable.indexOf('Consider PEG'));
});
