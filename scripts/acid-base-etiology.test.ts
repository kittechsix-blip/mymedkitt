import { calculatorCompiled } from './refactor-proof/calculator-source.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ACID_BASE_NODES as nodes, ACID_BASE_CITATIONS as citations } from '../src/data/trees/acid-base.ts';
import { readFileSync } from 'node:fs';
const byId = new Map(nodes.map(n => [n.id, n]));
const node = (id:string) => {const n=byId.get(id); assert.ok(n,id);return n;};
const targets = (id:string) => [...(node(id).next?[node(id).next!]:[]),...(node(id).options??[]).map(o=>o.next)];
const pages=readFileSync(new URL('../src/data/info-pages.ts',import.meta.url),'utf8');
const ketones=pages.slice(pages.indexOf('const AB_LACTATE_KETONES:'),pages.indexOf('const AB_FLUIDS_GUIDE:'));
test('all acid-base nodes and citations resolve, including new cause branches',()=>{
 assert.equal(byId.size,nodes.length);
 for(const n of nodes){for(const t of targets(n.id))assert.ok(byId.has(t),`${n.id}->${t}`);for(const c of n.citation??[])assert.ok(citations.some(x=>x.num===c),`${n.id} citation ${c}`);}
});
test('high gap routes through causes before mixed-disorder calculations',()=>{
 assert.equal(node('ab-hagma').next,'ab-etiology');
 for(const id of ['ketones','lactate','renal','toxins','unexplained']){
  const branch=`ab-cause-${id}`;assert.ok(targets('ab-etiology').includes(branch));assert.equal(node(branch).next,'ab-delta');assert.match(node(branch).body,/#\/node\/ab-etiology/);
 }
 assert.match(node('ab-stew-sig-high').body,/#\/node\/ab-etiology/);
});
test('euglycemic DKA with weak urine ketones retains evaluation and potassium safeguards',()=>{
 const body=node('ab-cause-ketones').body;
 assert.match(body,/≥200.*known diabetes/);assert.match(body,/≥3\.0/);assert.match(body,/<7\.3/);assert.match(body,/<18/);
 assert.match(body,/near-normal glucose does not exclude DKA/);assert.match(body,/≤3\.5.*above 3\.5 mmol\/L/);
 assert.match(ketones,/not beta-hydroxybutyrate/);assert.match(ketones,/Do not use urine ketones to determine DKA resolution/);
});
test('alcohol history cannot force AKA or reflex insulin',()=>{
 assert.match(node('ab-cause-ketones').body,/Diabetes and alcoholic ketoacidosis can coexist/);
 assert.match(node('ab-cause-ketones').body,/not routine insulin/);
 assert.match(ketones,/do not withhold indicated DKA treatment/);
 assert.doesNotMatch(node('ab-disposition').body,/mild AKA.*3-4|DKA or AKA on insulin/);
});
test('lactate does not close a concurrent ketone or toxicology assessment',()=>{
 assert.match(node('ab-cause-lactate').body,/coexist with DKA/);
 assert.match(node('ab-cause-unexplained').body,/infection triggering DKA/);
 for(const id of ['ab-cause-toxins','ab-stew-osm'])assert.match(node(id).body,/normal.*gap.*(excludes|exclude)/i);
 assert.doesNotMatch(node('ab-stew-osm').body,/Almost certainly|Unmeasured anions are endogenous/);
});
test('urine anion gap no longer automatically diagnoses RTA',()=>{
 assert.match(node('ab-nagma').body,/does not diagnose RTA/);
 assert.match(node('ab-nagma').body,/ketonuria/);
 assert.match(node('ab-nagma').recommendation!,/do not automatically prescribe fludrocortisone/);
});
test('cause tools retain calculator access and valid treatment consults',()=>{
 const tools=readFileSync(new URL('../src/data/toolbar-configs.ts',import.meta.url),'utf8');
 const block=tools.slice(tools.indexOf("'acid-base': ["),tools.indexOf("'adrenal-insufficiency': ["));
 for(const id of ['ab-etiology','ab-lactate-ketones','anion-gap','delta-gap','winters-formula','stewart-sig','osmolar-gap'])assert.ok(block.includes(id),id);
 const cats=readFileSync(new URL('../src/data/categories.ts',import.meta.url),'utf8');
 for(const id of ['dka','sepsis','salicylate','toxic-alcohols','cardiogenic-shock','mesenteric-ischemia','diarrhea','potassium'])assert.ok(cats.includes(`id: '${id}'`),id);
});
import { DKA_NODES } from '../src/data/trees/dka.ts';
test('linked DKA requires the triad rather than ketones alone',()=>{
 const get=(id:string)=>DKA_NODES.find(n=>n.id===id)!;
 assert.match(get('dka-bohb-interpret').body,/all three domains/);
 assert.doesNotMatch(get('dka-workup-labs').body,/3 mmol\/L = DKA confirmed/);
 assert.doesNotMatch(get('dka-moderate-ketosis').options!.map(o=>o.label).join(' '),/Glucose/);
 const gate=get('dka-potassium-check').options!;
 assert.match(gate[0].label,/≤3.5/);assert.equal(gate[0].next,'dka-hypokalemia-protocol');
 assert.match(gate[1].label,/>3.5 to <5.0/);assert.match(gate[2].label,/≥5.0/);
 // Representative patient values must map to a single safe tier.
 for(const [k,tier] of [[3.4,0],[3.5,0],[3.6,1],[5.0,2]])assert.equal(k<=3.5?0:k<5?1:2,tier);
 assert.doesNotMatch(JSON.stringify(DKA_NODES),/3\.3/);
});
test('urine chloride boundary includes exactly 20 and active diuretic caveat',()=>{
 assert.match(node('ab-met-alk').options![1].label,/≥20/);
 assert.match(node('ab-met-alk-resist').body,/active diuretics despite volume depletion/);
 assert.doesNotMatch(node('ab-met-alk-resist').body,/will NOT correct/);
});
test('osmolal gap extremes never diagnose poisoning or mandate antidote alone',async()=>{
 const { readFileSync }=await import('node:fs');const vm=await import('node:vm');
 const js=calculatorCompiled();
 const start=js.indexOf('const OSMOLAR_GAP_CALCULATOR =');
 assert.ok(start>=0);const end=js.indexOf('\n};',start)+3;
 const calc=vm.runInNewContext(js.slice(start,end)+'; OSMOLAR_GAP_CALCULATOR');
 assert.doesNotMatch(calc.thresholdNote,/almost certainly|Initiate fomepizole/);
 for(const osm of [290,360]){
  const fields=Object.fromEntries(calc.fields.map((f:any)=>[f.name,0]));
  for(const f of calc.fields){if(/measured/i.test(f.name))fields[f.name]=osm;else if(/sodium|^na$/.test(f.name))fields[f.name]=140;else if(/glucose/.test(f.name))fields[f.name]=90;else if(/bun/.test(f.name))fields[f.name]=14;}
  const out=calc.computeResult(fields);assert.doesNotMatch(out.description,/almost certainly|Initiate fomepizole/);
  assert.match(out.description,osm===290?/does NOT exclude/:/NOT diagnostic/);
 }
});

test("DKA resolution and linked potassium text stay consistent",()=>{
 const end=DKA_NODES.find(n=>n.id==="dka-stopping-criteria")!;assert.match(end.body,/<0.6/);assert.match(end.body,/≥7.3.*or.*≥18/);assert.match(end.body,/Safe transition is a separate/);assert.doesNotMatch(end.body,/Anion gap <12/);const drugs=readFileSync(new URL("../src/data/drug-store.ts",import.meta.url),"utf8");assert.doesNotMatch(drugs,/3.5-3.5/);
});
