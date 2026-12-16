import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import {
  FACIAL_SWELLING_HUB_NODES as raw, FACIAL_SWELLING_HUB_CITATIONS as cites, FACIAL_SWELLING_HUB_CRITICAL_ACTIONS as critical,
  FACIAL_SWELLING_HUB_MODULE_LABELS as modules,
} from '../docs/data/trees/facial-swelling-hub.js';
import { FACIAL_SWELLING_HUB_INFO_PAGES as pages } from '../docs/data/new-content/facial-swelling-hub-info.js';
import { FACE_REGIONS, FACIAL_SWELLING_HUB_CALCULATORS as calcs, MUCOR_TEXT, mucorTier } from '../docs/data/facial-swelling-hub-calculators.js';
import { ALL_DRUGS } from '../docs/data/drug-store.js';

const nodes = raw as any[];
const byId = new Map(nodes.map(n => [n.id, n]));
const everything = JSON.stringify(nodes) + JSON.stringify(pages) + JSON.stringify(FACE_REGIONS) + JSON.stringify(MUCOR_TEXT);
const edges = (n: any): string[] => [...(n.options ?? []).map((o: any) => o.next), ...(n.next ? [n.next] : [])];
const tree = (id: string) => readFileSync(new URL(`../src/data/trees/${id}.ts`, import.meta.url), 'utf8');

test('five hub modules, unique ids, every edge resolves, every node reachable', () => {
  assert.deepEqual(modules, ['Sick Check', 'Rule In / Rule Out', 'Rescue / Reassess', 'Imaging', 'Disposition']);
  assert.equal(byId.size, nodes.length);
  const seen = new Set(['fs-start']); const stack = ['fs-start'];
  while (stack.length) for (const e of edges(byId.get(stack.pop()!))) { assert.ok(byId.has(e), e); if (!seen.has(e)) { seen.add(e); stack.push(e); } }
  assert.deepEqual(nodes.map(n => n.id).filter(i => !seen.has(i)), []);
  for (const n of nodes) if (n.type !== 'result') assert.ok(edges(n).length, `${n.id} is a dead end`);
});

test('every module is used', () => {
  assert.deepEqual([...new Set(nodes.map(n => n.module))].sort(), [1, 2, 3, 4, 5]);
});

test('every region of the face map links to nodes that exist, and lists a danger and a common cause', () => {
  assert.equal(FACE_REGIONS.length, 9);
  for (const r of FACE_REGIONS as any[]) {
    assert.ok(byId.has(r.hubNode), r.hubNode);
    assert.ok(r.danger.length && r.common.length, r.id);
  }
});

test('every consult, node, drug, info page and image link resolves', () => {
  let links = 0;
  for (const m of everything.matchAll(/#\/tree\/([a-z0-9-]+)(?:\/node\/([a-z0-9-]+))?/g)) {
    links++;
    const src = tree(m[1]);
    if (m[2]) assert.ok(src.includes(`id: '${m[2]}'`), `${m[1]} has no node ${m[2]}`);
  }
  assert.ok(links > 60, `only ${links} links checked`);
  for (const m of everything.matchAll(/#\/node\/([a-z0-9-]+)/g)) assert.ok(byId.has(m[1]), m[1]);
  for (const m of everything.matchAll(/#\/info\/([a-z0-9-]+)/g)) assert.ok((pages as any)[m[1]], m[1]);
  for (const m of everything.matchAll(/#\/drug\/([a-z0-9-]+)\/([a-z0-9-]+)/g)) {
    const drug = (ALL_DRUGS as any[]).find(d => d.id === m[1]);
    assert.ok(drug, `no drug ${m[1]}`);
    assert.ok(drug.dosing.some((d: any) => d.indication.toLowerCase().includes(m[2].replace(/-/g, ' '))), `${m[1]} has no row for ${m[2]}`);
  }
  for (const p of Object.values(pages) as any[]) if (p.image) assert.ok(existsSync(new URL(`../docs/${p.image.src}`, import.meta.url)), p.image.src);
});

test('citations: every number resolves, every entry is used, none is tertiary', () => {
  const nums = new Set(cites.map((c: any) => c.num)); const used = new Set<number>();
  for (const n of nodes) {
    for (const c of n.citation ?? []) { assert.ok(nums.has(c), `${n.id} cites ${c}`); used.add(c); }
    for (const m of n.body.matchAll(/\[(\d+(?:,\d+)*)\](?!\()/g)) for (const c of m[1].split(',')) assert.ok((n.citation ?? []).includes(Number(c)), `${n.id} shows [${c}] without citing it`);
  }
  assert.deepEqual([...nums].filter(n => !used.has(n as number)), []);
  for (const c of cites as any[]) assert.doesNotMatch(c.text, /StatPearls|UpToDate|EMCrit|IBCC|WikEM/i);
});

test('critical actions resolve', () => {
  assert.ok(critical.length >= 3 && critical.length <= 5);
  for (const c of critical as any[]) assert.ok(byId.has(c.nodeId), c.nodeId);
});

test('mucor screen: any tissue sign in a high-risk host acts; a clean list never clears', () => {
  assert.equal(mucorTier(1, 1, 0), 'act');
  assert.equal(mucorTier(1, 1, 3), 'act');
  assert.equal(mucorTier(0, 1, 0), 'urgent');
  assert.equal(mucorTier(1, 0, 1), 'look');
  assert.equal(mucorTier(1, 0, 0), 'host');
  assert.equal(mucorTier(0, 0, 2), 'none');
  assert.match(MUCOR_TEXT.none.body, /cannot rule mucormycosis out/);
  assert.match(MUCOR_TEXT.act.body, /Do not wait for biopsy/);
});

test('the numbers a clinician acts on are pinned', () => {
  const mucor = byId.get('fs-mucor-verdict');
  assert.equal(mucor.treatment.firstLine.dose, '5 to 10 mg/kg (10 mg/kg if the brain is involved)');
  assert.match(mucor.treatment.firstLine.notes, /Liposomal product only/);
  const skin = byId.get('fs-skin-verdict');
  assert.match(skin.body, /500 mg PO four times daily for 5 days/);
  assert.match(skin.body, /1 g IV every 8 hours/);
  assert.match(byId.get('fs-preeclampsia-verdict').body, /160 systolic or 110 diastolic/);
  assert.ok(!/dreaded/i.test(everything));
});

test('toolbar: at least five working tools', async () => {
  const { getToolbarConfig } = await import('../docs/data/toolbar-configs.js') as any;
  const cfg = getToolbarConfig('facial-swelling-hub');
  assert.ok(cfg.tools.length >= 5);
  for (const t of cfg.tools) {
    if (t.action === 'calculator') assert.ok((calcs as any)[t.target], t.target);
    if (t.action === 'overlay' && t.target in pages === false) assert.fail(`no page ${t.target}`);
    assert.ok(t.label.length <= 12, t.label);
  }
});

test('injury: open globe and trapped muscle each have their own way out, and the globe is checked before canthotomy', () => {
  const opts = byId.get('fs-trauma-entry').options.map((o: any) => o.next);
  for (const id of ['fs-globe-verdict', 'fs-trapped-verdict', 'fs-ocs-verdict', 'fs-septal-verdict']) assert.ok(opts.includes(id), id);
  assert.match(byId.get('fs-ocs-verdict').body, /ruptured globe first/);
});

test('an eye infection in a diabetic names mucor', () => {
  assert.match(byId.get('fs-orbital-verdict').body, /mucormycosis/);
});

test('second review: mucor cards also give antibacterial cover and ophthalmology, and dead tissue without a known host still mentions amphotericin', async () => {
  const v = byId.get('fs-mucor-verdict');
  assert.match(v.body, /Broad IV antibiotics as well/); assert.match(v.body, /ophthalmology now/);
  const { MUCOR_TEXT, MUCOR_HOST, mucorTier } = await import('../docs/data/facial-swelling-hub-calculators.js') as any;
  assert.match(MUCOR_TEXT.act.body, /broad IV antibiotics/);
  assert.match(MUCOR_TEXT[mucorTier(0, 1, 0)].body, /start liposomal amphotericin B/);
  assert.ok(MUCOR_HOST.some((h: any) => h.id === 'covid'));
});

test('six-step hub standard (2026-12-16): sick check, cannot-miss with tests, sorting questions, then location; one-tap skip', () => {
  assert.equal(byId.get('fs-start').next, 'fs-cantmiss'); assert.equal(byId.get('fs-cantmiss').next, 'fs-history'); assert.equal(byId.get('fs-history').next, 'fs-triage');
  for (const id of ['fs-start', 'fs-cantmiss', 'fs-history']) assert.match(byId.get(id).body, /Skip to the location list\]\(#\/node\/fs-triage\)/, id);
  for (const m of byId.get('fs-cantmiss').body.matchAll(/#\/node\/([a-z-]+)/g)) assert.ok(byId.get(m[1]), m[1]);
  assert.match(byId.get('fs-rescue').body, /What they mean/);
});

test('final sign-off fixes: pressure triggers, trapped muscle called now, eye signs always reach ophthalmology, dental consult names mucor', async () => {
  assert.match(byId.get('fs-ocs-verdict').body, /over 40 mm Hg, or over 30 with symptoms/);
  assert.match(byId.get('fs-trapped-verdict').body, /Call the orbital surgeon now/);
  const { MUCOR_TEXT } = await import('../docs/data/facial-swelling-hub-calculators.js') as any;
  assert.match(MUCOR_TEXT.urgent.body, /broad IV antibiotics.*ophthalmology now/);
  const m = (await import('../docs/data/trees/mucormycosis.js') as any).MUCORMYCOSIS_NODES;
  for (const id of ['mucor-necrosis', 'mucor-early', 'mucor-antifungal']) assert.match(m.find((n: any) => n.id === id).body, /ophthalmology now/i, id);
  const o = (await import('../docs/data/trees/odontogenic-infection.js') as any).ODONTOGENIC_INFECTION_NODES;
  assert.match(o.find((n: any) => n.id === 'odi-immuno').body, /#\/tree\/mucormycosis/);
});

test('drawings Andy rejected 2026-12-16 never come back', async () => {
  const { readFileSync, existsSync } = await import('node:fs');
  for (const [c, f] of [['mucormycosis', 'where-to-look.svg'], ['sinusitis-complications', 'danger-map.svg'], ['odontogenic-infection', 'odi-spaces.svg'], ['parotitis-mumps', 'parotid-side-view.svg']]) {
    assert.ok(!existsSync(`docs/images/${c}/${f}`), f);
    assert.ok(!readFileSync(`docs/data/new-content/${c}-info.js`, 'utf8').includes(f), f);
  }
});
