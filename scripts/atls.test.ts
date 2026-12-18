import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { ATLS_NODES as nodes, ATLS_CITATIONS as refs, ATLS_CRITICAL_ACTIONS, ATLS_MODULE_LABELS } from '../docs/data/trees/atls.js';
import { ATLS_INFO_PAGES } from '../docs/data/new-content/atls-info.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { TOOLBAR_CONFIGS, TOOLBAR_OVERFLOW } from '../docs/data/toolbar-configs.js';
import { getAllCategories } from '../docs/data/categories.js';
import { CONSULT_TITLE_ALIASES, CLINICAL_SYNONYMS } from '../docs/services/search-synonyms.js';
import { EAST_ROWS } from '../docs/data/atls-thoracotomy.js';
import { HEAD_TRAUMA_NODES } from '../docs/data/trees/head-trauma.js';
import { CHEST_TUBE_NODES } from '../docs/data/trees/chest-tube.js';
import { TRAUMATIC_ARREST_NODES } from '../docs/data/trees/traumatic-arrest.js';
import { MASSIVE_TRANSFUSION_NODES } from '../docs/data/trees/massive-transfusion.js';
import { CERVICAL_SPINE_NODES } from '../docs/data/trees/cervical-spine.js';
import { NEUROGENIC_SHOCK_NODES } from '../docs/data/trees/neurogenic-shock.js';
import { PELVIC_FRACTURE_NODES } from '../docs/data/trees/pelvic-fracture.js';
import { keysFor } from '../src/services/question-search.ts';
import { loadCorpus } from './search-corpus.ts';

const id = 'atls';
const byId = new Map(nodes.map(n => [n.id, n]));
const allText = [
  ...nodes.flatMap(n => [n.title, n.body, n.recommendation ?? '', n.summary ?? '', ...(n.options ?? []).map(o => o.label + ' ' + (o.description ?? ''))]),
  ...Object.values(ATLS_INFO_PAGES).flatMap(p => [p.title, ...p.sections.map(s => (s.heading ?? '') + '\n' + s.body)]),
].join('\n');

test('ATLS: every path from the start reaches a result, with no dead ends, loops or orphans', () => {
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
  walk('atls-start', []);
  assert.deepEqual(nodes.filter(n => !seen.has(n.id)).map(n => n.id), []);
});

test('ATLS: 9 modules, every node cited, a short main point, results carry a recommendation and a safety level', () => {
  const nums = new Set(refs.map(r => r.num));
  assert.equal(ATLS_MODULE_LABELS.length, 9);
  assert.equal(new Set(nodes.map(n => n.module)).size, ATLS_MODULE_LABELS.length);
  assert.ok(nodes.length >= 30 && nodes.length <= 45, String(nodes.length));
  for (const n of nodes) {
    assert.ok(n.citation?.length, n.id + ' has no citation');
    assert.ok(n.citation.every(c => nums.has(c)), n.id + ' cites a missing reference');
    assert.ok(n.summary && n.summary.length < 140, n.id + ' summary');
    assert.ok(n.module >= 1 && n.module <= ATLS_MODULE_LABELS.length);
    if (n.type === 'result') {
      assert.ok(n.recommendation, n.id + ' has no recommendation');
      assert.ok(n.safetyLevel, n.id + ' has no safetyLevel');
      assert.equal(n.options, undefined, n.id + ' result has options');
    }
    // every [N] in the text is a declared reference
    for (const m of (n.body + (n.recommendation ?? '')).matchAll(/\[(\d+(?:\s*,\s*\d+)*)\](?!\()/g)) for (const k of m[1].split(',')) assert.ok(nums.has(Number(k)), n.id + ' text cites [' + k + ']');
  }
  assert.ok(refs.every(r => r.text.length > 20));
});

test('ATLS: every reference is used somewhere, and the number list has no repeats', () => {
  assert.equal(new Set(refs.map(r => r.num)).size, refs.length);
  const used = new Set<number>();
  for (const n of nodes) n.citation?.forEach(c => used.add(c));
  for (const p of Object.values(ATLS_INFO_PAGES)) p.citations.forEach(c => used.add(c.num));
  assert.deepEqual(refs.filter(r => !used.has(r.num)).map(r => r.num), []);
});

test('ATLS: start offers the danger options with urgency tags, and the steps link comes first', () => {
  const start = byId.get('atls-start')!;
  assert.ok(start.body.startsWith('[ATLS: Trauma Survey Steps Summary](#/info/atls-steps)'));
  const urgency = Object.fromEntries(start.options!.map(o => [o.next, o.urgency]));
  assert.equal(urgency['atls-x'], 'critical');
  assert.equal(urgency['atls-a'], 'critical');
  assert.equal(urgency['atls-b'], 'critical');
  assert.equal(urgency['atls-c'], 'critical');
  assert.equal(urgency['atls-d'], 'urgent');
  assert.equal(urgency['atls-thoracotomy'], 'critical');
  assert.equal(urgency['atls-special'], 'urgent');
  assert.match(start.body, /#\/info\/atls-numbers/);
});

test('ATLS: critical actions resolve and the registered shape matches', () => {
  assert.ok(ATLS_CRITICAL_ACTIONS.length >= 8);
  for (const a of ATLS_CRITICAL_ACTIONS) assert.ok(byId.has(a.nodeId), a.nodeId);
  const cat = getAllCategories().find(c => c.id === 'trauma-surg')!;
  const meta = cat.decisionTrees.find(t => t.id === id)!;
  assert.equal(meta.nodeCount, nodes.length);
  assert.equal(meta.entryNodeId, 'atls-start');
  assert.equal(meta.title, 'ATLS: Trauma Survey');
  assert.equal(meta.subtitle, 'xABCDE, the numbers, who gets what');
});

test('ATLS: toolbar has at least 10 tools, at most 5 pinned, and every one resolves', () => {
  const tools = TOOLBAR_CONFIGS[id];
  assert.ok(tools.length >= 10 && tools.length <= 20, String(tools.length));
  assert.ok(TOOLBAR_OVERFLOW.has(id));
  const pinned = tools.filter(t => t.pinned);
  assert.ok(pinned.length >= 1 && pinned.length <= 5, 'pinned ' + pinned.length);
  assert.deepEqual(pinned.map(t => t.target), ['atls-numbers', 'atls-shock-class', 'ht-gcs', 'atls-thoracotomy', 'shock-index']);
  assert.equal(new Set(tools.map(t => t.id)).size, tools.length);
  const calcSrc = readFileSync('src/components/calculator.ts', 'utf8');
  for (const t of tools) {
    if (t.action === 'overlay') assert.ok(INFO_PAGES[t.target!], 'overlay ' + t.target);
    if (t.action === 'jump') assert.ok(byId.has(t.target!), 'jump ' + t.target);
    if (t.action === 'calculator') assert.ok(calcSrc.includes("'" + t.target + "':"), 'calculator ' + t.target);
  }
  const targets = tools.map(t => t.target);
  for (const must of ['atls-shock-class', 'revised-trauma-score', 'atls-thoracotomy', 'ht-gcs', 'shock-index', 'abc-score', 'cspine-nexus', 'cspine-ccr', 'tet-prophylaxis', 'wses-pelvic', 'broselow-weight', 'atls-stop']) assert.ok(targets.includes(must), must);
});

test('ATLS: the eight info pages exist, cite what they use, and steps and stop follow the repo format', () => {
  const keys = ['atls-steps', 'atls-stop', 'atls-rail', 'atls-numbers', 'atls-gustilo', 'atls-spinal-shock', 'atls-neck-vascular', 'atls-chest'];
  for (const key of keys) {
    const page = ATLS_INFO_PAGES[key];
    assert.ok(page && INFO_PAGES[key] === page, key);
    assert.ok(page.sections.length && page.citations.length || key === 'atls-rail', key);
  }
  const stop = ATLS_INFO_PAGES['atls-stop'];
  assert.ok(stop.sections.length >= 5 && stop.sections.length <= 10);
  for (const s of stop.sections) assert.match(s.body, /\(#\/node\/atls-[a-z-]+\)/, s.heading);
  assert.deepEqual(ATLS_INFO_PAGES['atls-steps'].sections.map(s => s.heading!.match(/^\d+/)![0]), ['1', '2', '3', '4', '5', '6', '7', '8']);
  for (const p of Object.values(ATLS_INFO_PAGES)) for (const s of p.sections) for (const m of s.body.matchAll(/\]\(#\/node\/([a-z0-9-]+)\)/g)) assert.ok(byId.has(m[1]), 'link to ' + m[1]);
});

test('ATLS: unverified items stay out', () => {
  assert.doesNotMatch(allText, /28 to 32 Fr/);
  assert.doesNotMatch(allText, /lethal diamond/i);
  assert.doesNotMatch(allText, /34 to 36|mild 34/i);
  assert.doesNotMatch(allText, /cefazolin 2 g|2 g q8h|gentamicin/i);
  assert.doesNotMatch(allText, /14 to 20 breaths|over 30 mL\/h|20 to 30 mL/);
  assert.doesNotMatch(allText, /AO Spine 2017|80 to 90 for/);
  assert.doesNotMatch(allText, /per ATLS 11/i);
  assert.doesNotMatch(allText, /TRISS\s*=/);
  assert.match(allText, /not in our sources/i);
});

test('ATLS: both sides of each conflict are on the page', () => {
  const body = (k: string) => byId.get(k)!.body;
  const tension = body('atls-tension');
  assert.match(tension, /4th or 5th intercostal space, anterior midaxillary line/);
  assert.match(tension, /2nd intercostal space, midclavicular line/);
  assert.match(tension, /32\.84%/);
  assert.match(body('atls-perm'), /80 to 90 mmHg/);
  assert.match(body('atls-perm'), /Systolic 90 mmHg/);
  assert.match(body('atls-perm'), /110/);
  assert.match(body('atls-mtp'), /calcium chloride 10% 20 mg\/kg/);
  assert.match(body('atls-mtp'), /Keep ionised calcium/);
  assert.match(body('atls-mtp'), /UK-REBOA/);
  assert.match(body('atls-mtp'), /Suggests REBOA be considered/);
  assert.match(body('atls-tube-size'), /10 to 14 Fr[\s\S]*Conditionally recommends pigtail/);
  assert.match(body('atls-thoracotomy'), /under 10[\s\S]*under 15[\s\S]*under 5/);
  assert.match(body('atls-thoracotomy'), /15 minutes of loss of signs of life/);
  assert.match(body('atls-class'), /Only 9\.3%/);
  assert.match(body('atls-class'), /31 to 40%/);
  assert.match(body('atls-class'), /30 to 40%/);
  assert.match(body('atls-sci-map'), /75 to 80[\s\S]*85 to 90/);
  assert.match(body('atls-geri'), /above 90[\s\S]*heart rate over systolic pressure/);
  assert.match(body('atls-efast'), /69%[\s\S]*90\.9%/);
  assert.match(body('atls-cspine'), /90\.7%[\s\S]*99\.4%/);
  assert.match(body('atls-limb'), /absolute pressure threshold of 30 mmHg[\s\S]*delta pressure threshold of 30 mmHg/);
});

test('ATLS: the thoracotomy tool and the thoracotomy cards print the same EAST numbers', () => {
  const text = ['atls-edt-blunt', 'atls-edt-torso', 'atls-edt-neck'].map(k => byId.get(k)!.body).join('\n');
  for (const row of Object.values(EAST_ROWS)) {
    assert.ok(text.includes(row.survival), row.survival);
    assert.ok(text.includes(row.neuroIntact), row.neuroIntact);
  }
});

test('ATLS: the TXA timing numbers are the CRASH-2 subgroup, not the whole-trial figure', () => {
  const txa = byId.get('atls-txa')!;
  assert.match(txa.body, /Within 1 hour \| 5\.3% vs 7\.7%/);
  assert.match(txa.body, /After 3 hours \| 4\.4% vs 3\.1% \(RR 1\.44/);
  assert.match(txa.body, /Do not quote it as the 3-hour result/);
  assert.equal(txa.treatment!.firstLine.dose, '1 g over 10 minutes, then 1 g over 8 hours');
  assert.ok(txa.treatment!.monitoring.length > 10);
});

test('ATLS: images exist, are credited, drawn labels are 13px or larger, and the manifest covers each one', () => {
  const manifest = JSON.parse(readFileSync('docs/images/atls/MANIFEST.json', 'utf8'));
  const srcs = [
    ...nodes.flatMap(n => n.images ?? []),
    ...Object.values(ATLS_INFO_PAGES).flatMap(p => p.sections.map(s => s.image).filter(Boolean)),
  ] as { src: string; alt: string; caption?: string }[];
  assert.ok(srcs.length >= 12);
  const files = new Set(srcs.map(i => i.src.split('/').pop()!));
  for (const img of srcs) {
    assert.ok(existsSync('docs/' + img.src), img.src);
    assert.ok(manifest[img.src.split('/').pop()!], 'manifest ' + img.src);
    assert.ok(img.alt.length > 40 && img.caption, img.src);
    if (/\.svg$/.test(img.src)) assert.match(img.caption!, /Original work, Kittech Six/);
    else assert.match(img.caption!, /Image: .+(CC BY|CC BY-SA) \d\.\d/);
  }
  assert.deepEqual([...files].sort(), Object.keys(manifest).sort());
  for (const f of Object.keys(manifest).filter(k => k.endsWith('.svg'))) {
    const svg = readFileSync('docs/images/atls/' + f, 'utf8');
    const sizes = [...svg.matchAll(/font-size="(\d+(?:\.\d+)?)"/g)].map(m => Number(m[1]));
    assert.ok(sizes.length >= 5 && Math.min(...sizes) >= 13, f + ' ' + Math.min(...sizes));
    assert.match(svg, /viewBox="0 0 300 /);
    assert.match(svg, /<desc id="d">/);
  }
  for (const k of ['atls-spinal-shock', 'atls-chest', 'atls-gustilo', 'atls-neck-vascular', 'atls-rail']) assert.match(ATLS_INFO_PAGES[k].sections.at(-1)!.heading!, /Image Credits/);
  assert.match(ATLS_INFO_PAGES['atls-spinal-shock'].sections.at(-1)!.body, /Rian Kabir[\s\S]*creativecommons\.org\/licenses\/by\/4\.0/);
});

test('ATLS: the seven hooked consults gained a Related line and kept their start text', () => {
  const hooks: [string, { id: string; body: string }[], string, string][] = [
    ['ht-start', HEAD_TRAUMA_NODES, '', 'atls-gcs'],
    ['ctube-start', CHEST_TUBE_NODES, '', 'atls-chest-tube'],
    ['ta-start', TRAUMATIC_ARREST_NODES, '', 'atls-thoracotomy'],
    ['mtp-start', MASSIVE_TRANSFUSION_NODES, '', 'atls-mtp'],
    ['cspine-start', CERVICAL_SPINE_NODES, '', 'atls-cspine'],
    ['neuro-shock-start', NEUROGENIC_SHOCK_NODES, '', 'atls-ns-vs-ss'],
    ['pelvic-start', PELVIC_FRACTURE_NODES, '', 'atls-pelvis'],
  ];
  for (const [nid, list, , target] of hooks) {
    const n = list.find(x => x.id === nid)!;
    assert.match(n.body, new RegExp('\\n\\nRelated: \\[ATLS: [^\\]]+\\]\\(#/tree/atls/node/' + target + '\\)\\.$'), nid);
    assert.ok(byId.has(target), target);
  }
});

test('ATLS: Home search finds the consult, one word reaches the cards, and the gold rows reach the top 3', async () => {
  for (const q of ['ATLS', 'xABCDE', 'primary survey', 'secondary survey', 'trauma activation', 'Gustilo']) assert.ok(CONSULT_TITLE_ALIASES[id].some(a => a.toLowerCase() === q.toLowerCase()), q);
  for (const q of ['neurogenic shock vs spinal shock', 'thoracotomy indications', 'chest tube size', 'neck zones', 'revised trauma score', 'hemorrhage class']) assert.ok(CLINICAL_SYNONYMS[id].some(a => a.toLowerCase() === q.toLowerCase()), q);
  const { index } = await loadCorpus();
  const find = (q: string, n = 3) => (index as unknown as { find(q: string, n: number): { results: { doc: Parameters<typeof keysFor>[0] }[] } }).find(q, n).results.flatMap(r => keysFor(r.doc));
  assert.ok(find('gustilo').some(k => k === 'info:atls-gustilo' || k === 'node:atls/atls-gustilo'), 'gustilo: ' + find('gustilo').join(', '));
  const gold: [string, string[]][] = [
    ['atls', ['tree:atls']],
    ['chest tube size', ['node:atls/atls-tube-size', 'info:atls-chest']],
    ['hemorrhage class', ['node:atls/atls-class', 'calc:atls-shock-class', 'info:atls-numbers']],
    ['neck zones', ['info:atls-neck-vascular', 'node:atls/atls-neck']],
    ['revised trauma score', ['calc:revised-trauma-score', 'node:atls/atls-scores']],
  ];
  for (const [q, want] of gold) {
    const top3 = index.search(q, 3).results.flatMap(r => keysFor(r.doc));
    assert.ok(want.some(k => top3.includes(k)), q + ' -> ' + top3.join(', '));
  }
  // the two queries that existing consults own by title: the ATLS pages still appear in the first twelve
  for (const [q, want] of [['neurogenic shock vs spinal shock', 'node:atls/atls-ns-vs-ss'], ['thoracotomy indications', 'node:atls/atls-thoracotomy']] as const) {
    const top = index.search(q, 12).results.flatMap(r => keysFor(r.doc));
    assert.ok(top.includes(want), q + ' -> ' + top.join(', '));
  }
});
