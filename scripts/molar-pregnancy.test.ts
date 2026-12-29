// Molar Pregnancy consult: structure, toolbar, pages, pictures and the links into it.
// Run after `tsc`: node --test scripts/molar-pregnancy.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { MOLAR_PREGNANCY_NODES as nodes, MOLAR_PREGNANCY_CITATIONS as refs, MOLAR_PREGNANCY_CRITICAL_ACTIONS, MOLAR_PREGNANCY_MODULE_LABELS } from '../docs/data/trees/molar-pregnancy.js';
import { TOOLBAR_CONFIGS } from '../docs/data/toolbar-configs.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';

const byId = new Map(nodes.map(n => [n.id, n]));
const pages = ['molar-steps', 'molar-stop', 'molar-hcg', 'molar-us'];
const textOf = (n: any) => [n.body, n.recommendation ?? '', n.summary ?? ''].join('\n');
const all = [...nodes.map(textOf), ...pages.flatMap(p => INFO_PAGES[p].sections.map((s: any) => `${s.heading}\n${s.body}`))].join('\n');

test('Molar: 8 cards, all reachable, links resolve, result cards carry a visible link', () => {
  assert.equal(nodes.length, 8);
  const seen = new Set<string>();
  const walk = (id: string) => {
    const n = byId.get(id)!;
    assert.ok(n, id);
    if (seen.has(id)) return;
    seen.add(id);
    for (const o of n.options ?? []) walk(o.next);
    if (n.next) walk(n.next);
    for (const m of n.body.matchAll(/#\/node\/([a-z0-9-]+)/g)) walk(m[1]);
  };
  walk('molar-start');
  assert.equal(seen.size, nodes.length);
  assert.match(byId.get('molar-emergency')!.body, /#\/node\/molar-workup/);
  assert.match(byId.get('molar-dispo')!.body, /#\/node\/molar-after/);
  for (const n of nodes) {
    if (n.summary) assert.ok(n.summary.length <= 140, n.id);
    assert.ok(n.module >= 1 && n.module <= MOLAR_PREGNANCY_MODULE_LABELS.length, n.id);
    for (const c of n.citation!) assert.ok(refs.some(r => r.num === c), n.id + ' ' + c);
  }
  for (const a of MOLAR_PREGNANCY_CRITICAL_ACTIONS) assert.ok(byId.has(a.nodeId), a.nodeId);
  assert.doesNotMatch(all, /—/);
});

test('Molar: toolbar in the planned order, every tool resolves, no Visual key', () => {
  const tools = TOOLBAR_CONFIGS['molar-pregnancy'];
  assert.deepEqual(tools.map(t => t.label), ['Clues', 'hCG', 'Ultrasound', 'Emergencies', 'Rh', 'After a Mole', 'Steps', 'Stop']);
  for (const t of tools) {
    if (t.action === 'jump') assert.ok(byId.has(t.target!), t.target);
    else assert.ok(INFO_PAGES[t.target!], t.target);
  }
});

test('Molar: the guideline conflicts are stated', () => {
  assert.match(byId.get('molar-workup')!.body, /sources differ/i);
  assert.match(byId.get('molar-rh')!.body, /RCOG says it is not needed once a complete mole is proven/);
});

test('Molar: page citations are the consult citations', () => {
  for (const p of pages) for (const c of INFO_PAGES[p].citations) assert.equal(c.text, refs.find(r => r.num === c.num)!.text, p + ' ' + c.num);
  for (const p of pages) for (const s of INFO_PAGES[p].sections) for (const m of s.body.matchAll(/\[(\d+)\]/g)) assert.ok(INFO_PAGES[p].citations.some((c: any) => c.num === +m[1]), p + ' [' + m[1] + ']');
});

test('Molar: three credited pictures with a manifest', () => {
  const imgs = INFO_PAGES['molar-us'].sections.map((s: any) => s.image).filter(Boolean);
  assert.equal(imgs.length, 3);
  const manifest = JSON.parse(readFileSync('docs/images/molar-pregnancy/MANIFEST.json', 'utf8'));
  for (const i of imgs) {
    assert.ok(existsSync('docs/' + i.src), i.src);
    assert.match(i.caption, /Image: .*CC/);
    assert.ok(i.sourceUrl && i.licenseUrl);
    assert.ok(manifest[i.src.split('/').pop()], i.src);
  }
  assert.ok(INFO_PAGES['molar-us'].sections.some((s: any) => s.heading === 'Image Credits'));
});

test('Molar: the other consults link in', async () => {
  const from: Record<string, string[]> = {
    'vaginal-bleeding-hub': ['vb-ddx', 'vb-early-pregnancy'],
    'first-trimester': ['ft-stable-branch', 'ft-us-eval', 'ft-no-iup-high', 'ft-miscarriage-type'],
    'htn-pregnancy': ['htnp-classify'], 'eclampsia': ['eclampsia-preeclampsia'], 'hyperemesis': ['hg-recognition'],
    'pelvic-pain-female-hub': ['ppf-pregnant-bleeding'], 'thyroid': ['thyroid-storm-confirm'], 'ovarian-torsion': ['ovt-pregnant'],
    'rhogam-early-pregnancy': ['rhogam-molar'], 'ivf': ['ivf-early-preg'], 'aub': ['aub-pregnant-exit'],
  };
  for (const [tree, ids] of Object.entries(from)) {
    const m = await import(`../docs/data/trees/${tree}.js`);
    const list = m[tree.toUpperCase().replaceAll('-', '_') + '_NODES'];
    for (const id of ids) assert.match(list.find((n: any) => n.id === id).body, /#\/tree\/molar-pregnancy\)/, id);
  }
});
