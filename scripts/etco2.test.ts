import { calculatorSource } from './refactor-proof/calculator-source.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { ETCO2_NODES as nodes, ETCO2_CITATIONS as refs, ETCO2_CRITICAL_ACTIONS, ETCO2_MODULE_LABELS } from '../docs/data/trees/etco2.js';
import { ETCO2_INFO_PAGES } from '../docs/data/new-content/etco2-info.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { TOOLBAR_CONFIGS, TOOLBAR_OVERFLOW } from '../docs/data/toolbar-configs.js';
import { getAllCategories } from '../docs/data/categories.js';
import { CONSULT_TITLE_ALIASES, CLINICAL_SYNONYMS } from '../docs/services/search-synonyms.js';
import { CARDIAC_ARREST_NODES } from '../docs/data/trees/cardiac-arrest.js';
import { PROCEDURAL_SEDATION_NODES } from '../docs/data/trees/procedural-sedation.js';
import { DIFFICULT_AIRWAY_BOUGIE_NODES } from '../docs/data/trees/difficult-airway-bougie.js';
import { DKA_NODES } from '../docs/data/trees/dka.js';
import { POST_ROSC_NODES } from '../docs/data/trees/post-rosc.js';
import { keysFor } from '../src/services/question-search.ts';
import { loadCorpus } from './search-corpus.ts';

const id = 'etco2';
const byId = new Map(nodes.map(n => [n.id, n]));
const allText = [
  ...nodes.flatMap(n => [n.title, n.body, n.recommendation ?? '', n.summary ?? '', ...(n.options ?? []).map(o => o.label + ' ' + (o.description ?? ''))]),
  ...Object.values(ETCO2_INFO_PAGES).flatMap(p => [p.title, ...p.sections.map(s => (s.heading ?? '') + '\n' + s.body)]),
].join('\n');

test('ETCO2: every path from the start reaches a result, with no dead ends, loops or orphans', () => {
  const seen = new Set<string>();
  const walk = (key: string, path: string[]) => {
    assert.ok(!path.includes(key), 'loop at ' + key);
    const n = byId.get(key);
    assert.ok(n, 'missing node ' + key);
    seen.add(key);
    if (n.options?.length) n.options.forEach(o => walk(o.next, [...path, key]));
    else if (n.next) walk(n.next, [...path, key]);
    else assert.equal(n.type, 'result', 'dead end that is not a result: ' + key);
  };
  walk('etco2-start', []);
  assert.deepEqual(nodes.filter(n => !seen.has(n.id)).map(n => n.id), []);
});

test('ETCO2: 7 modules, every node cited, a short main point, results carry a recommendation and a safety level', () => {
  const nums = new Set(refs.map(r => r.num));
  assert.equal(ETCO2_MODULE_LABELS.length, 7);
  assert.equal(new Set(nodes.map(n => n.module)).size, ETCO2_MODULE_LABELS.length);
  assert.ok(nodes.length >= 25 && nodes.length <= 45, String(nodes.length));
  for (const n of nodes) {
    assert.ok(n.citation?.length, n.id + ' has no citation');
    assert.ok(n.citation.every(c => nums.has(c)), n.id + ' cites a missing reference');
    assert.ok(n.summary && n.summary.length < 140, n.id + ' summary ' + n.summary?.length);
    assert.ok(n.module >= 1 && n.module <= ETCO2_MODULE_LABELS.length);
    if (n.type === 'result') {
      assert.ok(n.recommendation, n.id + ' has no recommendation');
      assert.ok(n.safetyLevel, n.id + ' has no safetyLevel');
      assert.equal(n.options, undefined, n.id + ' result has options');
    }
    for (const m of (n.body + (n.recommendation ?? '')).matchAll(/\[(\d+(?:\s*,\s*\d+)*)\](?!\()/g)) for (const k of m[1].split(',')) assert.ok(nums.has(Number(k)), n.id + ' text cites [' + k + ']');
  }
});

test('ETCO2: every reference is used, the numbers do not repeat, and the node citation arrays cover what the text cites', () => {
  assert.equal(new Set(refs.map(r => r.num)).size, refs.length);
  const used = new Set<number>();
  for (const n of nodes) n.citation?.forEach(c => used.add(c));
  for (const p of Object.values(ETCO2_INFO_PAGES)) p.citations.forEach(c => used.add(c.num));
  assert.deepEqual(refs.filter(r => !used.has(r.num)).map(r => r.num), []);
  for (const n of nodes) {
    const inText = new Set<number>();
    for (const m of (n.body + (n.recommendation ?? '')).matchAll(/\[(\d+(?:\s*,\s*\d+)*)\](?!\()/g)) m[1].split(',').forEach(k => inText.add(Number(k)));
    for (const k of inText) assert.ok(n.citation!.includes(k), n.id + ' text cites [' + k + '] but its citation array does not');
  }
});

test('ETCO2: the start card offers the urgent entries with urgency tags and the steps link comes first', () => {
  const start = byId.get('etco2-start')!;
  assert.ok(start.body.startsWith('[End-Tidal CO2 Steps Summary](#/info/etco2-steps)'));
  assert.equal(start.options!.length, 7);
  const urgency = Object.fromEntries(start.options!.map(o => [o.next, o.urgency]));
  assert.equal(urgency['etco2-nowave'], 'critical');
  assert.equal(urgency['etco2-arrest'], 'critical');
  assert.equal(urgency['etco2-sudden'], 'urgent');
  assert.equal(urgency['etco2-sed'], 'urgent');
  assert.ok(start.options!.some(o => o.next === 'etco2-normal'));
});

test('ETCO2: critical actions resolve and the registered shape matches', () => {
  assert.ok(ETCO2_CRITICAL_ACTIONS.length >= 8);
  for (const a of ETCO2_CRITICAL_ACTIONS) assert.ok(byId.has(a.nodeId), a.nodeId);
  const cat = getAllCategories().find(c => c.id === 'critical-care')!;
  const meta = cat.decisionTrees.find(t => t.id === id)!;
  assert.equal(meta.nodeCount, nodes.length);
  assert.equal(meta.entryNodeId, 'etco2-start');
  assert.equal(meta.title, 'End-Tidal CO2 (Capnography)');
  assert.equal(meta.subtitle, 'Read the waveform, use it at the bedside');
});

test('ETCO2: toolbar has at least 8 tools, at most 5 pinned, and every one resolves', () => {
  const tools = TOOLBAR_CONFIGS[id];
  assert.ok(tools.length >= 8 && tools.length <= 20, String(tools.length));
  assert.ok(TOOLBAR_OVERFLOW.has(id));
  const pinned = tools.filter(t => t.pinned);
  assert.deepEqual(pinned.map(t => t.target), ['etco2-atlas', 'etco2-gap', 'etco2-arrest', 'etco2-tube', 'etco2-sedation']);
  assert.equal(new Set(tools.map(t => t.id)).size, tools.length);
  const calcSrc = calculatorSource();
  for (const t of tools) {
    if (t.action === 'overlay') assert.ok(INFO_PAGES[t.target!], 'overlay ' + t.target);
    if (t.action === 'jump') assert.ok(byId.has(t.target!), 'jump ' + t.target);
    if (t.action === 'calculator') assert.ok(calcSrc.includes("'" + t.target + "':"), 'calculator ' + t.target);
  }
  const targets = tools.map(t => t.target);
  for (const must of ['etco2-gap', 'etco2-dka-screen', 'ca-etco2-guide', 'winters-formula', 'rass', 'ards-pbw-tidal-volume', 'etco2-stop', 'etco2-steps']) assert.ok(targets.includes(must), must);
});

test('ETCO2: calculator and tree links on the cards all resolve', () => {
  const calcSrc = calculatorSource();
  const trees = new Set(getAllCategories().flatMap(c => c.decisionTrees.map(t => t.id)));
  for (const n of nodes) for (const l of n.calculatorLinks ?? []) {
    if (l.kind === 'tree') assert.ok(trees.has(l.id), n.id + ' tree link ' + l.id);
    else assert.ok(calcSrc.includes("'" + l.id + "':"), n.id + ' calculator link ' + l.id);
  }
  for (const n of nodes) for (const m of n.body.matchAll(/\]\(#\/tree\/([a-z0-9-]+)/g)) assert.ok(trees.has(m[1]), n.id + ' body link to tree ' + m[1]);
  for (const n of nodes) for (const m of n.body.matchAll(/\]\(#\/node\/([a-z0-9-]+)\)/g)) assert.ok(byId.has(m[1]), n.id + ' body link to node ' + m[1]);
  for (const n of nodes) for (const m of n.body.matchAll(/\]\(#\/info\/([a-z0-9-]+)\)/g)) assert.ok(INFO_PAGES[m[1]], n.id + ' body link to info ' + m[1]);
});

test('ETCO2: the seven info pages exist, cite what they use, and steps and stop follow the repo format', () => {
  const keys = ['etco2-steps', 'etco2-stop', 'etco2-atlas', 'etco2-arrest', 'etco2-tube', 'etco2-sedation', 'etco2-pitfalls'];
  for (const key of keys) {
    const page = ETCO2_INFO_PAGES[key];
    assert.ok(page && INFO_PAGES[key] === page, key);
    assert.ok(page.sections.length, key);
  }
  for (const key of ['etco2-atlas', 'etco2-arrest', 'etco2-tube', 'etco2-sedation', 'etco2-pitfalls']) assert.ok(ETCO2_INFO_PAGES[key].citations.length, key);
  const stop = ETCO2_INFO_PAGES['etco2-stop'];
  assert.ok(stop.sections.length >= 5 && stop.sections.length <= 10);
  for (const s of stop.sections) assert.match(s.body, /\(#\/node\/etco2-[a-z-]+\)/, s.heading);
  assert.deepEqual(ETCO2_INFO_PAGES['etco2-steps'].sections.map(s => s.heading!.match(/^\d+/)![0]), ['1', '2', '3', '4', '5', '6', '7']);
  for (const p of Object.values(ETCO2_INFO_PAGES)) for (const s of p.sections) for (const m of s.body.matchAll(/\]\(#\/node\/([a-z0-9-]+)\)/g)) assert.ok(byId.has(m[1]), 'link to ' + m[1]);
  assert.match(byId.get('etco2-arrest')!.body, /#\/info\/ca-etco2-guide/);
  assert.ok(INFO_PAGES['ca-etco2-guide']);
});

test('ETCO2: unverified items stay out', () => {
  assert.doesNotMatch(allText, /ski slope/i);
  assert.doesNotMatch(allText, /six-breath rule|6-breath rule/i);
  assert.doesNotMatch(allText, /No trace\s*=\s*wrong place/i);
  assert.doesNotMatch(allText, /ETCO2 (?:of )?<\s*26/);
  assert.doesNotMatch(allText, /EMCrit|UpToDate|IBCC/);
  assert.doesNotMatch(allText, /instrument|verdict|loops? back|walks? its|\bengine\b/i);
  assert.doesNotMatch(allText, /PaCO2 (target )?35 to 45/);
  assert.match(allText, /Often taught, but we found no source/);
  assert.doesNotMatch(allText, /not in our sources/i);
});

test('ETCO2: both sides of each conflict are on the page', () => {
  const body = (k: string) => byId.get(k)!.body;
  const gap = body('etco2-gap');
  assert.match(gap, /About 5 mmHg[\s\S]*3\.5 to 4\.6 mmHg/);
  assert.match(gap, /6\.8 mmHg in survivors, 15\.0 mmHg in deaths/);
  assert.match(body('etco2-normal'), /Phase 0 inspiration[\s\S]*Three phases[\s\S]*Four phases[\s\S]*Points A to E/);
  assert.match(body('etco2-normal'), /100 degrees[\s\S]*108 degrees[\s\S]*140 degrees/);
  const prog = body('etco2-prognosis');
  assert.match(prog, /Levine 1997[\s\S]*may reasonably be terminated/);
  assert.match(prog, /ILCOR 2020[\s\S]*Recommends against using ETCO2 cut-offs alone/);
  assert.match(prog, /Paiva 2018[\s\S]*0\.5%/);
  assert.match(body('etco2-drugs'), /0\.3 torr[\s\S]*4\.15/);
  assert.match(body('etco2-confirm-accuracy'), /100%[\s\S]*93%[\s\S]*97%/);
  assert.match(body('etco2-notsustained'), /six[\s\S]*at least seven/);
  assert.match(body('etco2-sed-act'), /10% change[\s\S]*10 mmHg/);
  assert.match(body('etco2-sed-act'), /above 50 mmHg[\s\S]*50 mmHg or more/);
  const dka = body('etco2-dka');
  for (const k of ['Below 29', '36 or more', '24.5', '24 or less', 'Above 26', '25 or less', 'Below 32']) assert.ok(dka.includes(k), k);
  assert.match(dka, /we found no source: a DKA cut-off of 35/);
  assert.match(body('etco2-pe'), /36 mmHg or more[\s\S]*above 34 mmHg/);
  const tr = body('etco2-trauma');
  for (const k of ['under 25', '27 or less', '30.2']) assert.ok(tr.includes(k), k);
  assert.match(body('etco2-tbi'), /35 and 45[\s\S]*35 to 40[\s\S]*30 to 35/);
  assert.match(body('etco2-nowave'), /seven breaths/);
  assert.match(body('etco2-nowave'), /7\.5 mmHg/);
});

test('ETCO2: the AHA wording on CPR quality, return of circulation and stopping is on the cards and cited', () => {
  assert.match(byId.get('etco2-cpr-quality')!.body, /at least 10 mmHg, and ideally 20 mmHg or higher[\s\S]*\[51\]/);
  assert.match(byId.get('etco2-rosc')!.body, /typically 40 mmHg or higher[\s\S]*drops the 40[\s\S]*\[51, 52\]/);
  assert.match(byId.get('etco2-prognosis')!.body, /\| AHA \|[^\n]*Class 2b[^\n]*Class 3: Harm[^\n]*\[51, 52\]/);
  assert.doesNotMatch(allText, /found no source: an AHA|proves return of circulation \(no primary source/);
  assert.doesNotMatch(byId.get('etco2-arrest')!.body, /may differ/);
});

test('ETCO2: every pooled-abstract number that came through a summarizing fetch was re-read on PubMed (spot pins)', () => {
  const dka = byId.get('etco2-dka')!.body;
  assert.match(dka, /0\.83 \(0\.52 to 0\.98\)/); // Fearon
  assert.match(dka, /sensitivity and specificity 0\.90/); // Soleimanpour
  assert.match(dka, /sensitivity 93\.0%, specificity 91\.9%/); // Bhattaram
  assert.match(dka, /negative likelihood ratio 0\.05/); // Kartal
  assert.match(byId.get('etco2-pe')!.body, /96\.6% \(92\.3 to 98\.5\)/); // Hemnes
  assert.match(byId.get('etco2-trauma')!.body, /3\.0 \(1\.1 to 7\.9\)/); // Bulger
  assert.match(byId.get('etco2-trauma')!.body, /72\.7% \(32 to 93\)/); // Wilson
  assert.match(byId.get('etco2-sepsis')!.body, /0\.73 \(0\.61 to 0\.84\)/); // Hunter 2013
  assert.match(byId.get('etco2-sepsis')!.body, /0\.73 \(0\.56 to 0\.85\)/); // McGillicuddy
});

test('ETCO2: images exist, are credited, the manifest covers each one, and every drawn trace says it is a schematic', () => {
  const manifest = JSON.parse(readFileSync('docs/images/etco2/MANIFEST.json', 'utf8'));
  const srcs = [
    ...nodes.flatMap(n => n.images ?? []),
    ...Object.values(ETCO2_INFO_PAGES).flatMap(p => p.sections.map(s => s.image).filter(Boolean)),
  ] as { src: string; alt: string; caption?: string }[];
  assert.ok(srcs.length >= 12);
  const files = new Set(srcs.map(i => i.src.split('/').pop()!));
  for (const img of srcs) {
    const name = img.src.split('/').pop()!;
    assert.ok(existsSync('docs/' + img.src), img.src);
    assert.ok(manifest[name], 'manifest ' + img.src);
    assert.ok(img.alt.length > 40 && img.caption, img.src);
    if (/\.svg$/.test(name)) assert.match(img.caption!, /Image: schematic trace/i, name);
    else assert.match(img.caption!, /Image: .+CC BY 4\.0/, name);
  }
  assert.deepEqual([...files].sort(), Object.keys(manifest).sort());
  assert.deepEqual(readdirSync('docs/images/etco2').filter(f => f !== 'MANIFEST.json').sort(), Object.keys(manifest).sort());
  for (const [name, m] of Object.entries(manifest) as [string, { sha256: string; license_tag: string; author: string }][]) {
    assert.equal(createHash('sha256').update(readFileSync('docs/images/etco2/' + name)).digest('hex'), m.sha256, name);
    assert.ok(m.author);
  }
  assert.ok(!existsSync('docs/images/etco2/Capnogrammen.jpg'));
  for (const k of ['etco2-atlas', 'etco2-arrest', 'etco2-tube']) assert.match(ETCO2_INFO_PAGES[k].sections.at(-1)!.heading!, /Image Credits/);
  assert.match(ETCO2_INFO_PAGES['etco2-atlas'].sections.at(-1)!.body, /Gutierrez[\s\S]*Williams[\s\S]*creativecommons\.org\/licenses\/by\/4\.0/);
  assert.match(ETCO2_INFO_PAGES['etco2-tube'].sections.at(-1)!.body, /Chau[\s\S]*creativecommons\.org\/licenses\/by\/4\.0/);
});

test('ETCO2: the five hooked consults gained a Related line and kept their start text', () => {
  const hooks: [string, { id: string; body: string }[], string][] = [
    ['ca-start', CARDIAC_ARREST_NODES, 'etco2-arrest'],
    ['ps-start', PROCEDURAL_SEDATION_NODES, 'etco2-sed'],
    ['dab-start', DIFFICULT_AIRWAY_BOUGIE_NODES, 'etco2-nowave'],
    ['dka-start', DKA_NODES, 'etco2-dka'],
    ['rosc-start', POST_ROSC_NODES, 'etco2-rosc'],
  ];
  for (const [nid, list, target] of hooks) {
    const n = list.find(x => x.id === nid)!;
    assert.match(n.body, new RegExp('\\n\\nRelated: \\[End-Tidal CO2: [^\\]]+\\]\\(#/tree/etco2/node/' + target + '\\)\\.$'), nid);
    assert.ok(byId.has(target), target);
  }
});

test('ETCO2: Home search finds the consult and the gold rows reach the top 3', async () => {
  for (const q of ['ETCO2', 'capnography', 'shark fin', 'curare cleft', 'waveform capnography', 'end-tidal CO2']) assert.ok(CONSULT_TITLE_ALIASES[id].some(a => a.toLowerCase() === q.toLowerCase()), q);
  for (const q of ['etco2 cardiac arrest', 'etco2 dka', 'alpha angle', 'sustained exhaled CO2']) assert.ok(CLINICAL_SYNONYMS[id].some(a => a.toLowerCase() === q.toLowerCase()), q);
  const { index } = await loadCorpus();
  const gold: [string, string[]][] = [
    ['etco2', ['tree:etco2']],
    ['capnography waveform', ['tree:etco2', 'info:etco2-atlas', 'node:etco2/etco2-patterns']],
    ['shark fin', ['node:etco2/etco2-p-shark', 'info:etco2-atlas', 'tree:etco2']],
    ['curare cleft', ['node:etco2/etco2-p-dips', 'info:etco2-atlas', 'tree:etco2']],
    ['etco2 cardiac arrest', ['node:etco2/etco2-arrest', 'node:etco2/etco2-cpr-quality', 'info:etco2-arrest', 'info:ca-etco2-guide']],
    ['etco2 dka', ['node:etco2/etco2-dka', 'calc:etco2-dka-screen', 'tree:etco2']],
  ];
  const find = (q: string, n = 3) => (index as unknown as { find(q: string, n: number): { results: { doc: Parameters<typeof keysFor>[0] }[] } }).find(q, n).results.flatMap(r => keysFor(r.doc));
  for (const q of ['capnography', 'capnogram', 'etco2']) assert.ok(find(q).some(k => k === 'tree:etco2'), q + ' (Home path): ' + find(q).join(', '));
  for (const [q, want] of gold) {
    const top3 = index.search(q, 3).results.flatMap(r => keysFor(r.doc));
    assert.ok(want.some(k => top3.includes(k)), q + ' -> ' + top3.join(', '));
  }
});
