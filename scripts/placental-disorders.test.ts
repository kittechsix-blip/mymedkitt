// Placental Disorders consult: structure, toolbar, pages, pictures and the links into it.
// Run after `tsc`: node --test scripts/placental-disorders.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { PLACENTAL_DISORDERS_NODES as nodes, PLACENTAL_DISORDERS_CITATIONS as refs, PLACENTAL_DISORDERS_CRITICAL_ACTIONS, PLACENTAL_DISORDERS_MODULE_LABELS } from '../docs/data/trees/placental-disorders.js';
import { TOOLBAR_CONFIGS, TOOLBAR_OVERFLOW } from '../docs/data/toolbar-configs.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';

const byId = new Map(nodes.map(n => [n.id, n]));
const pages = ['plac-steps', 'plac-stop', 'plac-compare', 'plac-us', 'plac-rh', 'plac-weeks', 'plac-timing', 'plac-exam', 'plac-index'];
const textOf = (n: any) => [n.body, n.recommendation ?? '', n.summary ?? ''].join('\n');
const all = [...nodes.map(textOf), ...pages.flatMap(p => INFO_PAGES[p].sections.map((s: any) => `${s.heading}\n${s.body}`))].join('\n');

test('Placenta: every card is reachable, node links resolve, result cards carry a visible link or a next step', () => {
  const seen = new Set<string>();
  const walk = (id: string) => {
    const n = byId.get(id)!;
    assert.ok(n, id);
    if (seen.has(id)) return;
    seen.add(id);
    for (const o of n.options ?? []) walk(o.next);
    for (const m of n.body.matchAll(/#\/node\/([a-z0-9-]+)/g)) walk(m[1]);
  };
  walk('plac-start');
  assert.equal(seen.size, nodes.length);
  for (const m of all.matchAll(/#\/node\/([a-z0-9-]+)/g)) assert.ok(byId.has(m[1]), m[1]);
  for (const n of nodes) {
    assert.ok(n.id.startsWith('plac-'), n.id);
    if (n.summary) assert.ok(n.summary.length <= 140, n.id);
    assert.ok(n.module >= 1 && n.module <= PLACENTAL_DISORDERS_MODULE_LABELS.length, n.id);
    for (const c of n.citation!) assert.ok(refs.some(r => r.num === c), n.id + ' ' + c);
    for (const m of textOf(n).matchAll(/\[(\d+)\]/g)) assert.ok(n.citation!.includes(+m[1]), n.id + ' cites [' + m[1] + ']');
  }
  for (const a of PLACENTAL_DISORDERS_CRITICAL_ACTIONS) assert.ok(byId.has(a.nodeId), a.nodeId);
  assert.doesNotMatch(all, /—/);
});

test('Placenta: toolbar in the planned order, every tool resolves, no Visual key', () => {
  const tools = TOOLBAR_CONFIGS['placental-disorders'];
  assert.ok(TOOLBAR_OVERFLOW.has('placental-disorders'));
  assert.deepEqual(tools.map(t => t.label), ['First Minutes', 'Compare', 'Abruption', 'Previa', 'Accreta', 'Vasa Previa', 'Retained', 'Ultrasound', 'Rh and KB', 'By Weeks', 'Delivery Timing', 'Placenta Exam', 'All Disorders', 'Steps', 'Stop']);
  for (const t of tools) {
    if (t.action === 'jump') assert.ok(byId.has(t.target!), t.target);
    else assert.ok(INFO_PAGES[t.target!], t.target);
  }
});

test('Placenta: the guideline conflicts are stated', () => {
  assert.match(byId.get('plac-unstable')!.body, /Speculum before the placenta is located: sources differ/);
  assert.match(byId.get('plac-abruption')!.body, /After trauma: sources differ/);
  assert.match(byId.get('plac-retained')!.body, /Time limits without bleeding: sources differ/);
});

test('Placenta: page citations are listed on the page', () => {
  for (const p of pages) for (const s of INFO_PAGES[p].sections) for (const m of s.body.matchAll(/\[(\d+)\]/g)) assert.ok(INFO_PAGES[p].citations.some((c: any) => c.num === +m[1]), p + ' [' + m[1] + ']');
});

test('Placenta: every picture is credited, licensed, in the manifest and in the atlas or exam credits', () => {
  const manifest = JSON.parse(readFileSync('docs/images/placental-disorders/MANIFEST.json', 'utf8'));
  const onCards = nodes.flatMap(n => n.images ?? []);
  const onPages = pages.flatMap(p => INFO_PAGES[p].sections.map((s: any) => s.image).filter(Boolean));
  const credits = ['plac-us', 'plac-exam'].map(p => INFO_PAGES[p].sections.find((s: any) => s.heading === 'Image Credits')!.body).join('\n');
  for (const i of [...onCards, ...onPages]) {
    assert.ok(existsSync('docs/' + i.src), i.src);
    assert.match(i.caption!, /Image: .*(CC|Public domain)/);
    assert.ok(i.sourceUrl && i.licenseUrl);
    assert.ok(manifest[i.src.split('/').pop()!], i.src);
    assert.ok(credits.includes(i.sourceUrl!), i.src);
    assert.equal((i as any).openable, undefined);
  }
  assert.equal(new Set([...onCards, ...onPages].map(i => i.src)).size, Object.keys(manifest).length);
});

test('Placenta: the worked Kleihauer-Betke example matches the app calculator', async () => {
  const { KB_DOSING_CALCULATOR } = await import('../docs/components/calculators/ob-gyn.js');
  const out = KB_DOSING_CALCULATOR.computeResult!({ 'kb-percent': 1.2, 'maternal-blood-vol': 5000 });
  assert.equal(out!.value, '3 vials');
  assert.match(INFO_PAGES['plac-rh'].sections[1].body, /3 vials = 900 mcg/);
});

test('Placenta: the other consults link in', async () => {
  const from: Record<string, string[]> = {
    'vaginal-bleeding-hub': ['vb-ddx', 'vb-late-pregnancy'],
    'abnormal-bleeding-bruising-hub': ['abb-ddx'],
    'pelvic-pain-female-hub': ['ppf-pregnant-bleeding'],
    'abdominal-pain-hub': ['ap-abruption-entry'],
    'pregnancy-trauma': ['preg-trauma-abruption'],
    'cord-emergencies': ['cord-vasa-known', 'cord-vasa-planned'],
    'pph': ['pph-tissue'],
    'htn-pregnancy': ['htnp-hellp'],
    'peripartum-infection': ['ppi-iai'],
    'pprom': ['pprom-emergency'],
    'rhogam-early-pregnancy': ['rhogam-trauma'],
    'first-trimester': ['ft-threatened'],
    'molar-pregnancy': ['molar-suspect'],
    'dic': ['dic-obstetric'],
  };
  for (const [tree, ids] of Object.entries(from)) {
    const m = await import(`../docs/data/trees/${tree}.js`);
    const list = Object.entries(m).find(([k]) => k.endsWith('_NODES'))![1] as any[];
    for (const id of ids) assert.match(list.find((n: any) => n.id === id).body, /#\/tree\/placental-disorders/, `${tree} ${id}`);
  }
  const hub = await import('../docs/data/trees/vaginal-bleeding-hub.js');
  const ddx = (Object.entries(hub).find(([k]) => k.endsWith('_NODES'))![1] as any[]).find(n => n.id === 'vb-ddx').body;
  for (const line of ddx.split('\n').filter((l: string) => /Placenta previa|Placental abruption/.test(l))) assert.doesNotMatch(line, /No consult yet/);
});

test('Placenta: the consult copy of citations and pictures matches the pages', async () => {
  const info = await import('../docs/data/new-content/placental-disorders-info.js');
  assert.deepEqual(refs, info.PLAC_CITATIONS);
  const onPages = ['plac-us', 'plac-exam'].flatMap(p => INFO_PAGES[p].sections.map((s: any) => s.image).filter(Boolean));
  for (const i of nodes.flatMap(n => n.images ?? [])) assert.deepEqual(i, onPages.find((x: any) => x.src === i.src), i.src);
});
