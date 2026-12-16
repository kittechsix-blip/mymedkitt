import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import {
  FACIAL_FRACTURES_NODES as nodes, FACIAL_FRACTURES_CITATIONS as cites, FACIAL_FRACTURES_CRITICAL_ACTIONS as critical,
  FACIAL_FRACTURES_MODULE_LABELS as modules, FACIAL_FRACTURES_NODE_COUNT as count,
} from '../docs/data/trees/facial-fractures.js';
import { FACIAL_FRACTURES_INFO_PAGES as pages } from '../docs/data/new-content/facial-fractures-info.js';
import { ADDITIONS_FACIAL_FRACTURES as additions, DRUGS_FACIAL_FRACTURES as newDrugs } from '../docs/data/new-content/facial-fractures-drugs.js';
import {
  jawRule, jawRuleText, orbitCheck, orbitCheckText, TONGUE_BLADE_LINE, FACIAL_FRACTURES_CALCULATORS as calcs,
} from '../docs/data/facial-fractures-calculators.js';

const START = 'ffx-start';
const ids = new Set(nodes.map((n: any) => n.id));
const byId = new Map(nodes.map((n: any) => [n.id, n]));
const allText = JSON.stringify(nodes) + JSON.stringify(pages);
const read = (p: string) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

// ---------- structure ----------
test('node count, modules, required ids', () => {
  assert.equal(count, nodes.length);
  assert.ok(count >= 22 && count <= 30, `count ${count}`);
  assert.equal(modules.length, 5);
  for (const n of nodes) assert.ok(n.module >= 1 && n.module <= 5, n.id);
  assert.equal(nodes[0].id, START);
  assert.equal(new Set(ids).size, nodes.length, 'duplicate node ids');
  for (const id of ['ffx-septal', 'ffx-nasal', 'ffx-orbit', 'ffx-mandible', 'ffx-frontal']) assert.ok(ids.has(id), id);
});
function edges(n: any): string[] {
  return [...(n.options ?? []).map((o: any) => o.next), ...(n.next ? [n.next] : [])];
}
test('every edge resolves and every node is reachable from the start', () => {
  for (const n of nodes) for (const e of edges(n)) assert.ok(ids.has(e), `${n.id} -> ${e}`);
  const seen = new Set<string>([START]);
  const stack = [START];
  while (stack.length) for (const e of edges(byId.get(stack.pop()!))) if (!seen.has(e)) { seen.add(e); stack.push(e); }
  assert.deepEqual([...ids].filter((i) => !seen.has(i)), []);
});
test('every path ends: results are terminal and every node reaches a result', () => {
  for (const n of nodes as any[]) {
    if (n.type === 'result') assert.equal(edges(n).length, 0, `${n.id} result has edges`);
    else assert.ok(edges(n).length > 0, `${n.id} dead end`);
  }
  const results = new Set((nodes as any[]).filter((n) => n.type === 'result').map((n) => n.id));
  for (const n of nodes as any[]) {
    const seen = new Set<string>([n.id]); const st = [n.id]; let ok = results.has(n.id);
    while (st.length && !ok) for (const e of edges(byId.get(st.pop()!))) { if (results.has(e)) ok = true; if (!seen.has(e)) { seen.add(e); st.push(e); } }
    assert.ok(ok, `${n.id} cannot reach a result`);
  }
});
test('critical actions resolve', () => {
  assert.ok(critical.length >= 3 && critical.length <= 5);
  for (const c of critical) assert.ok(ids.has(c.nodeId), c.nodeId);
});
test('citations: format, every number resolves, every citation used', () => {
  const nums = new Set(cites.map((c: any) => c.num));
  assert.equal(nums.size, cites.length);
  const src = read('src/data/trees/facial-fractures.ts');
  assert.ok(src.includes('export const FACIAL_FRACTURES_CITATIONS: Citation[] = ['));
  assert.equal((src.match(/^  \{ num: \d+, text: '/gm) ?? []).length, cites.length, 'one line per citation');
  const used = new Set<number>();
  for (const n of nodes as any[]) for (const c of n.citation ?? []) { assert.ok(nums.has(c), `${n.id} cites ${c}`); used.add(c); }
  assert.deepEqual([...nums].filter((c) => !used.has(c)), []);
  for (const p of Object.values(pages) as any[]) for (const c of p.citations) assert.ok(nums.has(c.num));
  for (const n of nodes as any[]) for (const m of n.body.matchAll(/\[(\d+)\](?!\()/g)) assert.ok(nums.has(Number(m[1])), `${n.id} [${m[1]}]`);
  for (const p of Object.values(pages) as any[]) for (const s of p.sections) for (const m of JSON.stringify(s).matchAll(/\[(\d+)\](?!\()/g)) assert.ok(nums.has(Number(m[1])), `${p.id} [${m[1]}]`);
  for (const c of cites as any[]) assert.match(c.text, /doi|PMID|https?:\/\//i, `citation ${c.num} has no DOI/PMID/URL`);
  assert.ok(!/statpearls|uptodate|emcrit|wikem/i.test(JSON.stringify(cites)));
});
test('node ids are single-quoted on their own line (gates parse the source)', () => {
  const src = read('src/data/trees/facial-fractures.ts');
  assert.equal((src.match(/^    id: '[a-z0-9-]+',$/gm) ?? []).length, nodes.length);
});

// ---------- links ----------
test('node, info, calculator and tree links resolve', () => {
  const info = new Set(Object.keys(pages));
  for (const m of allText.matchAll(/#\/node\/([a-z0-9-]+)/g)) assert.ok(ids.has(m[1]), `node link ${m[1]}`);
  for (const m of allText.matchAll(/#\/info\/([a-z0-9-]+)/g)) assert.ok(info.has(m[1]), `info link ${m[1]}`);
  for (const m of allText.matchAll(/#\/calculator\/([a-z0-9-]+)/g)) assert.ok(calcs[m[1]], `calc link ${m[1]}`);
  for (const m of allText.matchAll(/#\/tree\/([a-z0-9-]+)(?:\/node\/([a-z0-9-]+))?/g)) {
    const src = existsSync(new URL('../src/data/trees/' + m[1] + '.ts', import.meta.url)) ? read('src/data/trees/' + m[1] + '.ts') : null;
    assert.ok(src, `tree ${m[1]} exists`);
    if (m[2]) assert.ok(src!.includes(`id: '${m[2]}'`), `${m[1]} has node ${m[2]}`);
  }
  for (const t of ['le-fort-fracture', 'lateral-canthotomy', 'ocular-trauma', 'epistaxis', 'head-trauma', 'neck-trauma', 'tetanus']) assert.ok(allText.includes(`#/tree/${t}`), `links ${t}`);
});
test('drug links carry an indication hint and the drug has a matching dosing row', () => {
  const hints = [...allText.matchAll(/#\/drug\/([a-z0-9-]+)(?:\/([^)\]]+))?/g)];
  assert.ok(hints.length >= 2);
  for (const m of hints) {
    assert.ok(m[2], `drug link ${m[1]} has no hint`);
    const add = additions.find((a: any) => a.drugId === m[1]);
    assert.ok(add, `no additions row for ${m[1]}`);
    const words = m[2].toLowerCase().split(/\s+/);
    assert.ok(add!.dosing.some((d: any) => words.every((w: string) => d.indication.toLowerCase().includes(w))), `no row matches hint "${m[2]}"`);
  }
  assert.deepEqual(newDrugs, []);
});
test('start node: Steps and Stop links in the first line; toolbar targets exist', () => {
  const first = (byId.get(START) as any).body.split('\n')[0];
  assert.ok(first.includes('#/info/ffx-steps') && first.includes('#/info/facial-fractures-stop'));
  for (const id of ['ffx-steps', 'facial-fractures-stop', 'ffx-face-map', 'ffx-septum']) assert.ok(pages[id], id);
  for (const id of ['ffx-jaw-rule', 'ffx-orbit-check']) assert.ok(calcs[id], id);
  for (const c of Object.values(calcs) as any[]) assert.ok(c.title.length <= 12 || c.title.length <= 20);
});
test('stop page: 5 to 10 items, each links to a node', () => {
  const s = pages['facial-fractures-stop'].sections;
  assert.ok(s.length >= 5 && s.length <= 10);
  for (const sec of s) assert.match(sec.body, /#\/node\/ffx-/, sec.heading);
});

// ---------- content rules ----------
test('banned words and process talk', () => {
  assert.ok(!/dreaded/i.test(allText));
  assert.ok(!/evidence file|builder|not found in|could not (find|verify)|unverified/i.test(allText));
  assert.ok(!/[\u{1F300}-\u{1FAFF}☀-➿]/u.test(allText), 'no emoji');
});
test('card bodies stay short', () => {
  for (const n of nodes as any[]) assert.ok(n.body.length <= 1500, `${n.id} ${n.body.length}`);
});
test('tongue blade: both studies in one short line, never a stand-alone rule-out', () => {
  const m = (byId.get('ffx-mandible') as any).body as string;
  assert.ok(m.includes('51.7%') && m.includes('95.0%') && m.includes('95.7%') && m.includes('63.5%'));
  assert.match(m, /never a stand-alone rule-out/i);
  assert.match(TONGUE_BLADE_LINE, /51\.7%.*95\.0%.*95\.7%.*63\.5%/);
  assert.match(TONGUE_BLADE_LINE, /never a stand-alone rule-out/);
  assert.match(pages['facial-fractures-stop'].sections[0].heading, /tongue blade/i);
});
test('no-number gaps say per ENT, plastics or OMFS and carry no hours or days', () => {
  const t = (id: string) => (byId.get(id) as any).body as string;
  assert.match(t('ffx-septal-drain'), /Hours to cartilage loss: per ENT/);
  assert.match(t('ffx-septal-drain'), /Packing duration and local anesthetic: per ENT/);
  assert.match(t('ffx-orbit'), /Days to avoid it: per ENT or ophthalmology/);
  assert.match(t('ffx-zmc'), /REPAIR WINDOW:\*\* per OMFS or plastics/);
  assert.match(t('ffx-noe'), /Repair window: per OMFS or plastics/);
  assert.match(t('ffx-frontal'), /Repair window: per ENT, plastics or neurosurgery/);
  assert.match(t('ffx-nasal'), /per ENT/);
});
test('antibiotics: SIS, AAST and the institutional guideline each stated; institutional labeled; no regimen for closed fractures', () => {
  const none = (byId.get('ffx-abx-none') as any).body as string;
  const op = (byId.get('ffx-abx-op') as any).body as string;
  assert.match(none, /SIS/); assert.match(none, /AAST/); assert.match(none, /INSTITUTIONAL/);
  assert.match(op, /SIS/); assert.match(op, /AAST/); assert.match(op, /INSTITUTIONAL/);
  assert.ok(!/\d\s*(g|mg)\b/.test(none), 'closed-fracture card has a dose');
  assert.ok(!(byId.get('ffx-abx-none') as any).treatment);
  assert.match(op, /3 g IV every 6 hours for 24 hours after surgery/);
  assert.match(op, /1 g IV every 8 hours for 24 hours after surgery/);
  const t = (byId.get('ffx-abx-op') as any).treatment;
  assert.ok(t.firstLine && t.alternative && t.pcnAllergy && t.monitoring);
  assert.match(t.pcnAllergy.dose, /Per local protocol/);
  const src = pages['ffx-antibiotic-sources'].sections[0].comparisonTable.rows;
  assert.ok(src[2].cells.src.startsWith('INSTITUTIONAL'));
});
test('drug rows pinned to the institutional guideline text', () => {
  const asb = additions.find((a: any) => a.drugId === 'ampicillin-sulbactam')!.dosing[0];
  const cfz = additions.find((a: any) => a.drugId === 'cefazolin')!.dosing[0];
  assert.match(asb.regimen, /^3 g IV every 6 hours for 24 hours after surgery/);
  assert.match(cfz.regimen, /^1 g IV every 8 hours for 24 hours after surgery/);
  assert.match(asb.regimen, /Institutional guideline/);
  assert.equal(asb.weightCalc, undefined);
});
test('critical numbers pinned to their text', () => {
  const t = (id: string) => (byId.get(id) as any).body as string;
  assert.match(t('ffx-septal-drain'), /within 24 hours/);
  assert.match(t('ffx-septal'), /53\.2%/); assert.match(t('ffx-septal'), /12\.5%/); assert.match(t('ffx-septal'), /14\.3%/); assert.match(t('ffx-septal'), /8\.2 days/);
  assert.match(t('ffx-nasal'), /3 to 10 days/);
  assert.match(t('ffx-webof'), /48 hours/); assert.match(t('ffx-webof'), /5\.3%/); assert.match(t('ffx-webof'), /38\.2%/);
  assert.match(t('ffx-ocs'), /105 minutes/); assert.match(t('ffx-ocs'), /2 hours/);
  assert.match(t("ffx-orbit"), /within 2 weeks/i);
  assert.match(t('ffx-noe'), /35 mm/);
  assert.match(t('ffx-mandible'), /98\.5%/); assert.match(t('ffx-mandible'), /98\.7%/);
  assert.match(t('ffx-mandible-clean'), /98\.0%/); assert.match(t('ffx-mandible-clean'), /26\.4%/); assert.match(t('ffx-mandible-clean'), /34\.3%/);
  assert.match(t('ffx-imaging'), /98\.2%/); assert.match(t('ffx-imaging'), /81%/); assert.match(t('ffx-imaging'), /89\.7%/); assert.match(t('ffx-imaging'), /83\.9%/);
  assert.match(t('ffx-csf'), /48 hours/); assert.match(t('ffx-csf'), /5 to 7 days/);
  assert.match(t('ffx-bcvi'), /24\.85%/); assert.match(t('ffx-bcvi'), /43\.58%/);
  assert.match(t('ffx-bleed-steps'), /39/);
});

// ---------- calculators ----------
test('jaw rule: boundaries', () => {
  assert.equal(jawRule({}).verdict, 'none');
  assert.equal(jawRule({ examDone: true }).verdict, 'clean-no-blade');
  assert.equal(jawRule({ examDone: true, tongueBlade: 'negative' }).verdict, 'clean-with-blade');
  assert.equal(jawRule({ examDone: true, tongueBlade: 'notdone' }).verdict, 'clean-no-blade');
  assert.equal(jawRule({ angular: true }).verdict, 'positive');
  assert.equal(jawRule({ axial: true }).verdict, 'positive');
  assert.equal(jawRule({ tooth: true }).verdict, 'positive');
  assert.equal(jawRule({ tongueBlade: 'positive' }).verdict, 'positive');
  assert.equal(jawRule({ malocclusion: true }).verdict, 'likely');
  assert.equal(jawRule({ stepoff: true }).verdict, 'likely');
  assert.equal(jawRule({ paresthesia: true }).verdict, 'likely');
  assert.equal(jawRule({ examDone: true, angular: true }).verdict, 'positive', 'a finding overrides the clean tick');
  assert.equal(jawRule({ tongueBlade: 'negative' }).verdict, 'none', 'a negative blade alone is not a clean exam');
});
test('jaw rule: text', () => {
  const clean = jawRuleText({ examDone: true, tongueBlade: 'negative' });
  assert.match(clean.description, /98\.7%/); assert.match(clean.description, /not excluded/); assert.match(clean.description, /never a stand-alone rule-out/);
  assert.match(jawRuleText({ examDone: true }).description, /98\.0%/);
  assert.match(jawRuleText({ stepoff: true }).description, /99\.5%/);
  const kid = jawRuleText({ angular: true, child: true }).description;
  assert.match(kid, /29 children with jaw injuries, only 7 with fractures/); assert.match(kid, /56 to 100%/); assert.match(kid, /Too few to rule out/); assert.ok(!/63 (imaged )?children/.test(kid));
  assert.match(jawRuleText({ angular: true }).description, /Airway first/);
  for (const r of [jawRuleText({}), clean, jawRuleText({ angular: true })]) assert.match(r.description, /\*\*[A-Z ]+/);
});
test('orbit check: sight threats win over everything', () => {
  assert.equal(orbitCheck({}).tier, 'none');
  assert.equal(orbitCheck({ tense: true, vision: true }).tier, 'decompress');
  assert.equal(orbitCheck({ proptosis: true, light: true }).tier, 'decompress');
  assert.equal(orbitCheck({ tense: true, vision: true, ocr: true, gazeLimit: true }).tier, 'decompress');
  assert.equal(orbitCheck({ tense: true, vision: true, ocr: true }).alsoSurgeon, true);
  assert.equal(orbitCheck({ tense: true }).tier, 'sight');
  assert.equal(orbitCheck({ vision: true }).tier, 'sight');
  assert.equal(orbitCheck({ tense: true, ocr: true }).tier, 'sight', 'sight threat beats entrapment');
  assert.equal(orbitCheck({ ocr: true }).tier, 'surgeon');
  assert.equal(orbitCheck({ gazeLimit: true, whiteChild: true }).tier, 'surgeon');
  assert.equal(orbitCheck({ globePos: true }).tier, 'surgeon');
  assert.equal(orbitCheck({ gazeLimit: true }).tier, 'urgent');
  assert.equal(orbitCheck({ whiteChild: true }).tier, 'urgent', 'white-eyed child alone is never no-input');
  assert.equal(orbitCheck({ whiteChild: true, diplopia: true }).tier, 'surgeon');
  assert.equal(orbitCheck({ whiteChild: true, bruiseOnly: true }).tier, 'urgent');
  assert.equal(orbitCheck({ openGlobe: true, tense: true, vision: true }).tier, 'openglobe');
  assert.equal(orbitCheck({ diplopia: true }).tier, 'urgent');
  assert.equal(orbitCheck({ subconj: true }).tier, 'urgent');
  assert.equal(orbitCheck({ v2: true }).tier, 'urgent');
  assert.equal(orbitCheck({ bruiseOnly: true }).tier, 'outpatient');
  assert.equal(orbitCheck({ bruiseOnly: true, diplopia: true }).tier, 'urgent');
  assert.equal(orbitCheck({ bruiseOnly: true, tense: true, vision: true }).tier, 'decompress');
});
test('orbit check: text leads with the action and keeps the caveats', () => {
  assert.equal(orbitCheckText({ tense: true, vision: true }).value, 'Decompress now');
  assert.match(orbitCheckText({ tense: true, vision: true }).description, /Do not wait for CT/);
  assert.equal(orbitCheckText({ ocr: true }).value, 'Call the surgeon now');
  assert.match(orbitCheckText({ ocr: true }).description, /48 hours/);
  assert.equal(orbitCheckText({ diplopia: true }).value, 'Urgent CT and ophthalmology');
  assert.equal(orbitCheckText({ bruiseOnly: true }).value, 'Outpatient follow-up');
  assert.match(orbitCheckText({ bruiseOnly: true }).description, /does not exclude a fracture/);
  assert.match(orbitCheckText({ tense: true }).description, /Sight threats win/);
});
test('calculator definitions are well formed and use computeResult', () => {
  for (const c of Object.values(calcs) as any[]) {
    assert.ok(c.id && c.title && c.fields.length && c.citations.length && c.thresholdNote && typeof c.computeResult === 'function');
    const names = c.fields.map((f: any) => f.name);
    assert.equal(new Set(names).size, names.length);
  }
  const jaw = calcs['ffx-jaw-rule'].computeResult({ angular: 0, examDone: 1, blade: 2 });
  assert.equal(jaw.value, 'Unlikely, not excluded');
  const orb = calcs['ffx-orbit-check'].computeResult({ tense: 1, vision: 1 });
  assert.equal(orb.value, 'Decompress now');
});

// ---------- images ----------
test('SVGs exist, are 900 wide, and the manifest hashes match', () => {
  const man = JSON.parse(read('docs/images/facial-fractures/MANIFEST.json'));
  for (const f of ['face-map.svg', 'septum.svg']) {
    const buf = readFileSync(new URL('../docs/images/facial-fractures/' + f, import.meta.url));
    assert.match(buf.toString(), /viewBox="0 0 900 /);
    assert.equal(createHash('sha256').update(buf).digest('hex'), man[f].sha256, f);
    assert.equal(man[f].license_tag, 'Original work, Kittech Six');
    assert.ok(allText.includes('images/facial-fractures/' + f));
    const sizes = [...buf.toString().matchAll(/font-size="(\d+)"/g)].map((m) => Number(m[1]));
    assert.ok(sizes.every((s) => s >= 15), `${f} text under 15 px`);
  }
  const map = readFileSync(new URL('../docs/images/facial-fractures/face-map.svg', import.meta.url), 'utf8');
  assert.match(map, /Patient's right is on the viewer's left/);
  for (const p of ['Frontal', 'Between the eyes', 'Nasal bones', 'Orbital floor', 'Zygoma and arch', 'maxilla', 'mandible']) assert.ok(map.includes(p), p);
});

// ---------- clinical review fixes ----------
test('orbit check: no combination with a danger finding returns no-input or outpatient', () => {
  const danger = ['openGlobe', 'tense', 'proptosis', 'vision', 'light', 'gazeLimit', 'ocr', 'whiteChild', 'globePos', 'diplopia', 'subconj', 'v2'] as const;
  const keys = [...danger, 'bruiseOnly'] as const;
  for (let m = 0; m < 1 << keys.length; m++) {
    const input: any = {}; keys.forEach((k, i) => { if (m & (1 << i)) input[k] = true; });
    const hasDanger = danger.some((k) => input[k]);
    const tier = orbitCheck(input).tier;
    if (hasDanger) assert.ok(tier !== 'none' && tier !== 'outpatient', JSON.stringify(input) + ' -> ' + tier);
    else assert.equal(tier, input.bruiseOnly ? 'outpatient' : 'none');
    const text = orbitCheckText(input);
    if (hasDanger) assert.ok(text.value !== 'Tick what you find' && text.value !== 'Outpatient follow-up', JSON.stringify(input));
  }
});
test('orbit check: open globe line in the decompress and sight text; calculator has the toggle', () => {
  assert.match(orbitCheckText({ tense: true, vision: true }).description, /OPEN GLOBE FIRST/);
  assert.match(orbitCheckText({ tense: true, vision: true }).description, /over 40 mm Hg, or over 30 with symptoms/);
  assert.match(orbitCheckText({ tense: true }).description, /OPEN GLOBE FIRST/);
  assert.match(orbitCheckText({ openGlobe: true }).description, /do not press the eye, check pressure or do forced duction/);
  assert.ok(calcs['ffx-orbit-check'].fields.some((f: any) => f.name === 'openGlobe'));
  assert.equal(calcs['ffx-orbit-check'].computeResult({ openGlobe: 1 }).value, 'Shield the eye, ophthalmology now');
  const lcc = read('src/data/trees/lateral-canthotomy.ts');
  assert.ok(lcc.includes('IOP >40') && lcc.includes('>30 with'), 'thresholds still match the canthotomy consult');
});
test('neck-brain: every eye finding has a place to go; abuse and reversal lines', () => {
  const n: any = byId.get('ffx-neck-brain');
  const other = n.options.find((o: any) => o.label === 'Any other eye finding');
  assert.ok(other); assert.equal(other.next, 'ffx-orbit'); assert.equal(other.urgency, 'critical');
  assert.match(other.description, /possible open globe/);
  assert.equal(n.options.find((o: any) => o.label === 'Eyes look safe').description, 'Vision, pupils, movement and pressure all normal');
  assert.match(n.body, /ASK ALONE:\*\* who did this, and is home safe\?/);
  assert.match(n.body, /safeguarding before discharge/);
  assert.match(n.body, /28\.2%.*\[\d+\]\. CT head, and decide on reversal\./);
  const orbit: any = byId.get('ffx-orbit');
  assert.match(orbit.body, /^\*\*OPEN GLOBE\?\*\* Teardrop pupil/);
  assert.match(orbit.body, /Tense orbit with vision intact: ophthalmology now; check eye pressure if the globe is intact/);
  assert.match((byId.get('ffx-ocs') as any).body, /Cannot report vision: use the pupil, lid tension and eye pressure/);
});
test('disposition: closed undisplaced goes to OMFS call; CT-negative home card; safe place to go', () => {
  const d: any = byId.get('ffx-dispo');
  const closed = d.options.find((o: any) => /Closed, undisplaced jaw, midface or forehead/.test(o.label));
  assert.equal(closed.next, 'ffx-dispo-admit');
  assert.match(closed.description, /call OMFS, plastics or ENT before any discharge/);
  assert.match((byId.get('ffx-dispo-admit') as any).body, /Closed and undisplaced|CLOSED AND UNDISPLACED/);
  const ct = d.options.find((o: any) => o.label === 'CT shows no fracture');
  assert.equal(ct.next, 'ffx-dispo-ct-clear');
  const r: any = byId.get('ffx-dispo-ct-clear');
  assert.equal(r.type, 'result'); assert.match(r.body, /RETURN NOW FOR/);
  for (const id of ['ffx-dispo-nose', 'ffx-dispo-outpt', 'ffx-dispo-ct-clear']) assert.match((byId.get(id) as any).body, /safe place to go/, id);
});
test('abx-op: not a dead end; SIS wording; theatre line', () => {
  const b = (byId.get('ffx-abx-op') as any).body as string;
  assert.match(b, /\*\*NEXT:\*\* \[Admit or transfer\]\(#\/node\/ffx-dispo-admit\)/);
  assert.match(b, /against antibiotics started more than 1 hour before surgery, and against antibiotics beyond 24 hours after surgery, mandible included\. A dose within 1 hour of surgery is not what SIS advises against/);
  assert.ok(!/pre-operative antibiotics for operative/.test(b));
  assert.match(b, /Open fracture waiting for theatre: agree the start time with the surgeon/);
  const row = pages['ffx-antibiotic-sources'].sections[0].comparisonTable.rows[0].cells.op;
  assert.match(row, /more than 1 hour before surgery/); assert.match(row, /agree the start time with the surgeon/);
  assert.ok(!/^Against pre-operative/.test(row));
});
test('tetanus text matches the ACIP table (clean minor, all other wounds, boosters)', () => {
  const n = (byId.get('ffx-abx-none') as any).body as string;
  const p = pages['ffx-antibiotic-sources'].sections.find((s: any) => s.heading === 'Tetanus').body as string;
  for (const t of [n, p]) {
    assert.match(t, /unknown or under 3 doses: vaccine, plus immune globulin unless the wound is clean and minor/i);
    assert.match(t, /3 or more doses: no immune globulin/);
    assert.match(t, /more than 10 years ago \(clean minor wound\) or 5 or more years ago \(other wounds\)/);
    assert.match(t, /HIV or severe immunodeficiency/);
  }
  assert.ok(existsSync(new URL('../src/data/trees/tetanus.ts', import.meta.url)));
});
test('children jaw data in the clean-jaw card', () => {
  const b = (byId.get('ffx-mandible-clean') as any).body as string;
  assert.match(b, /29 children with jaw injuries, only 7 with fractures/); assert.match(b, /56 to 100%/); assert.match(b, /Too few to rule out/);
  assert.ok(!/63 children/.test(b));
});
test('airway: front-of-neck kit, position; mandible test extras', () => {
  const a = (byId.get('ffx-airway') as any).body as string;
  assert.match(a, /Open the front-of-neck kit and mark the neck before the first attempt\. Cannot intubate and cannot oxygenate: cricothyrotomy\./);
  assert.match(a, /Awake with a cleared neck: let the patient sit forward\. Neck not cleared: log-roll\./);
  const m = (byId.get('ffx-mandible') as any).body as string;
  assert.match(m, /trismus, gum tear or bruise under the tongue/); assert.match(m, /Missing tooth: find it, chest film if not found/);
});
test('judgement text carries no citation number', () => {
  const a = (byId.get('ffx-airway') as any).body as string;
  for (const s of ['front-of-neck kit', 'sit forward', 'log-roll']) { const line = a.split('\n').find((l) => l.includes(s))!; for (const sent of line.split(/(?<=\.) /)) if (sent.includes(s)) assert.ok(!/\[\d+\]/.test(sent), sent); }
  assert.ok(!/\[\d+\]/.test(((byId.get('ffx-neck-brain') as any).body as string).split('\n').find((l) => l.includes('ASK ALONE'))!));
});

// ---------- second review ----------
const rupt = '#/tree/lateral-canthotomy/node/lcc-rupture-caution';
test('open globe never tells a tense, sight-threatened orbit to wait', () => {
  const t = orbitCheckText({ openGlobe: true, tense: true, vision: true });
  assert.equal(t.value, 'Tense orbit and possible open globe: ophthalmology now, decompress without globe pressure');
  assert.match(t.description, /Orbit soft: do not cut/i);
  assert.match(t.description, /relative, not absolute, contraindication/);
  assert.match(t.description, /do not let the call delay canthotomy and inferior cantholysis, done with no pressure on the globe/);
  assert.ok(t.description.includes(rupt));
  assert.ok(!/waits for the eye team/.test(t.description));
  assert.ok(!/main contraindication/.test(JSON.stringify(nodes) + t.description));
  assert.equal(orbitCheckText({ openGlobe: true }).value, 'Shield the eye, ophthalmology now');
  assert.equal(orbitCheckText({ openGlobe: true, proptosis: true, light: true }).value, t.value);
  const lcc = read('src/data/trees/lateral-canthotomy.ts');
  assert.ok(lcc.includes("id: 'lcc-rupture-caution'"));
  const ocs = (byId.get('ffx-ocs') as any).body as string;
  assert.ok(ocs.includes('soft orbit, shield and do not cut; tense orbit with vision threatened, decompress with no pressure on the globe'));
  assert.ok(ocs.includes(rupt));
});
test('pressure trigger for intact or unreportable vision', () => {
  const sight = orbitCheckText({ tense: true }).description;
  assert.match(sight, /decompress now \(canthotomy and cantholysis\) if vision or light reflex is lost, or eye pressure is over 40 mm Hg, or over 30 with symptoms/);
  assert.match(sight, /Vision loss is a late sign\. Cannot report vision: use the pupil, lid tension and eye pressure\. No pressure check if an open globe is possible\./);
  const o = (byId.get('ffx-orbit') as any).body as string;
  assert.ok(o.includes('Tense orbit with vision intact: ophthalmology now; check eye pressure if the globe is intact. Over 40 mm Hg, or over 30 with symptoms: [decompress](#/node/ffx-ocs). Otherwise re-test vision and pupils repeatedly.'));
  assert.ok(o.length <= 1300, `orbit ${o.length}`);
  assert.match(o, /Immediate|immediate for early sunken/);
});
test('Orbit Check text never says "after decompression" when none was advised', () => {
  for (let m = 0; m < 1 << 13; m++) {
    const keys = ['openGlobe','tense','proptosis','vision','light','gazeLimit','ocr','whiteChild','globePos','diplopia','subconj','v2','bruiseOnly'];
    const i: any = {}; keys.forEach((k, b) => { if (m & (1 << b)) i[k] = true; });
    const t = orbitCheckText(i);
    assert.ok(!/after decompression/.test(t.description), JSON.stringify(i));
    const r = orbitCheck(i);
    if (r.tier === 'decompress' || (i.openGlobe && (i.tense || i.proptosis) && (i.vision || i.light))) continue;
    if (r.alsoSurgeon) assert.ok(t.description.includes('once the sight threat is dealt with'), JSON.stringify(i));
  }
});
test('Jaw Rule: trismus, gum tear and bruise under the tongue are inputs and never return green', () => {
  for (const f of ['trismus', 'intraoral']) {
    for (const blade of ['notdone', 'negative'] as const) {
      const input: any = { examDone: true, tongueBlade: blade, [f]: true };
      const r = jawRule(input);
      assert.equal(r.verdict, 'positive', f);
      const t = jawRuleText(input);
      assert.equal(t.colorVar, '--color-danger');
      assert.match(t.description, /A finding is present, so the jaw is not cleared\./);
      assert.match(t.description, /five-finding aid only/);
      assert.match(t.description, /87\.1% and specificity 83\.9%/);
    }
  }
  const names = (calcs['ffx-jaw-rule'] as any).fields.map((f: any) => f.name);
  assert.ok(names.includes('trismus') && names.includes('intraoral'));
  assert.equal(calcs['ffx-jaw-rule'].computeResult({ trismus: 1, examDone: 1, blade: 2 }).colorVar, '--color-danger');
  assert.equal(calcs['ffx-jaw-rule'].computeResult({ intraoral: 1, examDone: 1 }).value, 'Cannot rule out');
  assert.match(jawRuleText({ examDone: true, tongueBlade: 'negative' }).description, /five-finding aid only/);
});
test('septum.svg: blood lies between cartilage and lifted lining', () => {
  const svg = read('docs/images/facial-fractures/septum.svg');
  assert.ok(!/<rect x="430" y="102" width="6"/.test(svg) && !/<rect x="464" y="102" width="6"/.test(svg), 'old unbroken lining rects');
  assert.ok(svg.includes('M433 102 V240 C394 250 380 300 384 352'));
  assert.ok(svg.includes('M467 102 V240 C506 250 520 300 516 352'));
  assert.ok(svg.includes('M436 240 C398 250 386 300 390 352') && svg.includes('M464 240 C502 250 514 300 510 352'));
  // lining paint comes after (over) the blood
  assert.ok(svg.indexOf('M433 102') > svg.indexOf('M436 240'));
  const man = JSON.parse(read('docs/images/facial-fractures/MANIFEST.json'));
  assert.match(man['septum.svg'].andy_approval_commit, /^Approved by Andy 2026-12-16/);
});
test('admit card: trapped muscle clock names the urgent exception', () => {
  assert.ok(((byId.get('ffx-dispo-admit') as any).body as string).includes('Trapped muscle: surgery within 48 hours [3], immediately if vomiting, slow pulse or fainting persists.'));
});
