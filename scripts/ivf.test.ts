import { calculatorSource } from './refactor-proof/calculator-source.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { IVF_NODES as nodes, IVF_CITATIONS as refs, IVF_CRITICAL_ACTIONS, IVF_MODULE_LABELS } from '../docs/data/trees/ivf.js';
import { IVF_INFO_PAGES } from '../docs/data/new-content/ivf-info.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { TOOLBAR_CONFIGS, TOOLBAR_OVERFLOW } from '../docs/data/toolbar-configs.js';
import { getAllCategories } from '../docs/data/categories.js';
import { CONSULT_TITLE_ALIASES } from '../docs/services/search-synonyms.js';
import { FIRST_TRIMESTER_NODES } from '../docs/data/trees/first-trimester.js';
import { OHSS_NODES } from '../docs/data/trees/ohss.js';
import { PELVIC_PAIN_FEMALE_HUB_NODES } from '../docs/data/trees/pelvic-pain-female-hub.js';
import { VAGINAL_BLEEDING_HUB_NODES } from '../docs/data/trees/vaginal-bleeding-hub.js';
import { keysFor } from '../src/services/question-search.ts';
import { loadCorpus } from './search-corpus.ts';

const id = 'ivf';
const byId = new Map(nodes.map(n => [n.id, n]));

test('IVF: every path from the start reaches a result, with no dead ends or orphans', () => {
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
  walk('ivf-start', []);
  assert.deepEqual(nodes.filter(n => !seen.has(n.id)).map(n => n.id), []);
});

test('IVF: every node is cited, has a short main point, and results carry a recommendation', () => {
  const nums = new Set(refs.map(r => r.num));
  for (const n of nodes) {
    assert.ok(n.citation?.length, n.id + ' has no citation');
    assert.ok(n.citation.every(c => nums.has(c)), n.id + ' cites a missing reference');
    assert.ok(n.summary && n.summary.length < 140, n.id + ' summary');
    if (n.type === 'result') {
      assert.ok(n.recommendation, n.id + ' has no recommendation');
      assert.equal(n.options, undefined, n.id + ' result has options');
    }
    assert.ok(n.module >= 1 && n.module <= IVF_MODULE_LABELS.length);
  }
  assert.equal(new Set(nodes.map(n => n.module)).size, IVF_MODULE_LABELS.length);
  assert.ok(refs.every(r => r.text.length > 20));
});

test('IVF: start offers the danger options with urgency tags and the five questions', () => {
  const start = byId.get('ivf-start')!;
  assert.match(start.body, /#\/info\/ivf-steps/);
  assert.match(start.body, /5 questions/);
  const urgency = Object.fromEntries(start.options!.map(o => [o.next, o.urgency]));
  assert.equal(urgency['ivf-hemoperitoneum'], 'critical');
  assert.equal(urgency['ivf-torsion'], 'critical');
  assert.equal(urgency['ivf-ohss'], 'urgent');
  assert.equal(urgency['ivf-vte'], 'urgent');
  assert.equal(urgency['ivf-early-preg'], 'urgent');
  assert.equal(urgency['ivf-retrieval-fever'], 'urgent');
});

test('IVF: critical actions resolve and the registered shape matches', () => {
  assert.ok(IVF_CRITICAL_ACTIONS.length >= 3);
  for (const a of IVF_CRITICAL_ACTIONS) assert.ok(byId.has(a.nodeId), a.nodeId);
  const obgyn = getAllCategories().find(c => c.id === 'ob-gyn')!;
  const meta = obgyn.decisionTrees.find(t => t.id === id)!;
  assert.equal(meta.nodeCount, nodes.length);
  assert.equal(meta.entryNodeId, 'ivf-start');
  assert.equal(meta.title, 'IVF Complications');
});

test('IVF: toolbar has 8 to 11 tools and every one resolves', () => {
  const tools = TOOLBAR_CONFIGS[id];
  assert.ok(tools.length >= 8 && tools.length <= 11, String(tools.length));
  assert.ok(TOOLBAR_OVERFLOW.has(id));
  assert.ok(tools.filter(t => t.pinned).length <= 5);
  const calcSrc = calculatorSource();
  for (const t of tools) {
    if (t.action === 'overlay') assert.ok(INFO_PAGES[t.target!], 'overlay ' + t.target);
    if (t.action === 'jump') assert.ok(byId.has(t.target!), 'jump ' + t.target);
    if (t.action === 'route') assert.ok(getAllCategories().some(c => c.decisionTrees.some(d => d.id === t.target)), 'route ' + t.target);
    if (t.action === 'calculator') assert.ok(calcSrc.includes("'" + t.target + "':"), 'calculator ' + t.target);
  }
  const targets = tools.map(t => t.target);
  for (const must of ['ivf-cycle-day', 'ohss-severity', 'ohss-vte', 'wells-pe', 'ohss', 'ivf-stop']) assert.ok(targets.includes(must), must);
});

test('IVF: steps, stop and the five other info pages exist and cite sources', () => {
  for (const key of ['ivf-steps', 'ivf-stop', 'ivf-timeline', 'ivf-history', 'ivf-meds', 'ivf-heterotopic', 'ivf-rei-call']) {
    const page = IVF_INFO_PAGES[key];
    assert.ok(page && INFO_PAGES[key] === page, key);
    assert.ok(page.sections.length && page.citations.length, key);
  }
  assert.ok(IVF_INFO_PAGES['ivf-stop'].sections.length >= 5 && IVF_INFO_PAGES['ivf-stop'].sections.length <= 10);
  assert.deepEqual(IVF_INFO_PAGES['ivf-steps'].sections.map(s => s.heading!.slice(0, 1)), ['1', '2', '3', '4', '5', '6', '7']);
});

test('IVF: the OHSS fluid plan is not stated here; the OHSS consult is the hand-off', () => {
  const all = [...nodes.flatMap(n => [n.body, n.recommendation ?? '', n.summary ?? '']), ...Object.values(IVF_INFO_PAGES).flatMap(p => p.sections.map(s => s.body))].join('\n');
  assert.doesNotMatch(all, /\bbolus\b/i);
  assert.doesNotMatch(all, /\bmL\/kg\b/);
  assert.doesNotMatch(all, /\b(1|2|1-2|1 to 2)\s*L\b/);
  assert.doesNotMatch(all, /\balbumin\b[^\n]{0,40}\b\d+\s*g\b/i);
  assert.match(byId.get('ivf-ohss')!.body, /no fluid plan/);
  assert.match(byId.get('ivf-ohss')!.body, /#\/tree\/ohss/);
});

test('IVF: unverified items stay out and both sides of a conflict show', () => {
  const all = nodes.map(n => n.body + n.recommendation).join('\n');
  assert.doesNotMatch(all, /7\.5%/);
  assert.doesNotMatch(all, /PB 193|Practice Bulletin 193/);
  assert.match(byId.get('ivf-ohss')!.body, /4 to 7 days after the trigger[^\n]*Within 7 days/);
  assert.match(byId.get('ivf-ohss')!.body, /9 or more days after[^\n]*10 or more days after/);
  const torsion = byId.get('ivf-torsion')!.body;
  assert.match(torsion, /93%/);
  assert.match(torsion, /61% of right and 27% of left/);
  assert.match(byId.get('ivf-sch')!.body, /Shi 2024[\s\S]*Du 2023/);
});

test('IVF: methotrexate is guarded and only the two existing drug cards are linked, with hints', () => {
  const links = [...nodes.flatMap(n => n.body.match(/\]\(#\/drug\/[^)]+\)/g) ?? []), ...Object.values(IVF_INFO_PAGES).flatMap(p => p.sections.flatMap(s => s.body.match(/\]\(#\/drug\/[^)]+\)/g) ?? []))];
  assert.ok(links.length >= 2);
  for (const l of links) assert.match(l, /#\/drug\/(enoxaparin|methotrexate)\/[A-Za-z ]+\)/, l);
  assert.match(byId.get('ivf-heterotopic')!.recommendation!, /Do not give methotrexate while a viable intrauterine pregnancy is present/);
});

test('IVF: images exist, are credited, and the manifest covers each one', () => {
  const manifest = JSON.parse(readFileSync('docs/images/ivf/MANIFEST.json', 'utf8'));
  const srcs = [
    ...nodes.flatMap(n => n.images ?? []),
    ...Object.values(IVF_INFO_PAGES).flatMap(p => p.sections.map(s => s.image).filter(Boolean)),
  ] as { src: string; alt: string; caption?: string }[];
  assert.ok(srcs.length >= 5);
  for (const img of srcs) {
    assert.ok(existsSync('docs/' + img.src), img.src);
    assert.ok(manifest[img.src.split('/').pop()!], 'manifest ' + img.src);
    assert.ok(img.alt.length > 20 && img.caption, img.src);
    if (/ohss-|steps-diagram/.test(img.src)) assert.match(img.caption!, /Image: .+(CC0|CC BY)/);
    else assert.match(img.caption!, /Original work, Kittech Six/);
  }
  assert.match(INFO_PAGES['ivf-timeline'].sections.at(-1)!.heading!, /Image Credits/);
  assert.match(INFO_PAGES['ivf-heterotopic'].sections.at(-1)!.heading!, /Image Credits/);
});

test('IVF: SVG labels are 13px or larger', () => {
  for (const f of ['ivf-timeline', 'ivf-when', 'ivf-heterotopic']) {
    const svg = readFileSync('docs/images/ivf/' + f + '.svg', 'utf8');
    const sizes = [...svg.matchAll(/font-size="(\d+(?:\.\d+)?)"/g)].map(m => Number(m[1]));
    assert.ok(sizes.length >= 2 && Math.min(...sizes) >= 13, f + ' ' + Math.min(...sizes));
    assert.match(svg, /viewBox="0 0 300 /);
  }
});

test('IVF: the four hooked consults gained a Related line and kept their text', () => {
  const hooks: [string, { id: string; body: string }[], string][] = [
    ['ppf-art-ohss', PELVIC_PAIN_FEMALE_HUB_NODES, 'Open [Ovarian Hyperstimulation Syndrome](#/tree/ohss) for the full pathway.'],
    ['vb-early-pregnancy', VAGINAL_BLEEDING_HUB_NODES, 'Open [First Trimester Emergencies](#/tree/first-trimester).'],
    ['ft-us-eval', FIRST_TRIMESTER_NODES, '**Bedside or formal transvaginal ultrasound**'],
    ['ohss-start', OHSS_NODES, '**Ovarian Hyperstimulation Syndrome (OHSS) is an iatrogenic complication'],
  ];
  for (const [nid, list, start] of hooks) {
    const n = list.find(x => x.id === nid)!;
    assert.ok(n.body.startsWith(start), nid);
    assert.match(n.body, /\n\nRelated: \[IVF Complications[^\]]*\]\(#\/tree\/ivf\)\.$/, nid);
  }
});

test('IVF: Home search finds the consult and the gold rows reach the top 3', async () => {
  for (const q of ['ivf', 'in vitro fertilization', 'fertility treatment', 'egg retrieval', 'embryo transfer', 'IUI', 'ART']) assert.ok(CONSULT_TITLE_ALIASES[id].some(a => a.toLowerCase() === q.toLowerCase()), q);
  const { index } = await loadCorpus();
  const gold: [string, string[]][] = [
    ['ivf', ['tree:ivf']],
    ['egg retrieval bleeding', ['tree:ivf', 'node:ivf/ivf-hemoperitoneum']],
    ['embryo transfer pain', ['tree:ivf', 'node:ivf/ivf-early-preg']],
    ['heterotopic pregnancy', ['info:ivf-heterotopic', 'node:ivf/ivf-heterotopic']],
    ['progesterone in oil', ['tree:ivf']],
    ['hcg trigger', ['node:ivf/ivf-hcg-false', 'tree:ivf']],
  ];
  for (const [q, want] of gold) {
    const top3 = index.search(q, 3).results.flatMap(r => keysFor(r.doc));
    assert.ok(want.some(k => top3.includes(k)), q + ' -> ' + top3.join(', '));
  }
});
