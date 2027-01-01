// Anemia Workup: calculator branches, drug rows, consult wiring, info page citations and every incoming link.
// Run after tsc: node --test scripts/anemia-workup.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';

const calc = await import('../docs/components/anemia-calculators.js') as any;
const tree = await import('../docs/data/trees/anemia-workup.js') as any;
const { ANEMIA_WORKUP_INFO_PAGES: pages } = await import('../docs/data/new-content/anemia-workup-info.js') as any;
const { getDrug, findDrugIdByName } = await import('../docs/data/drug-store.js') as any;
const { calcDose } = await import('../docs/components/drug-store.js') as any;
const { CONSULT_TITLE_ALIASES } = await import('../docs/services/search-synonyms.js') as any;

const { tsat, ckdRange, hfRange, ironCall, mentzer, transfusionCall, ironDeficit, TRANSFUSION_GROUPS } = calc;
const iron = (v: Record<string, number>) => calc.IRON_STUDIES_CALCULATOR.computeResult(v);

test('TSAT and bad iron input', () => {
  assert.equal(tsat(50, 250), 20);
  for (const [a, b] of [[0, 250], [50, 0], [300, 250], [-5, 250], [NaN, 250]]) assert.equal(tsat(a, b), null);
  assert.equal(ironCall({ ferritin: -1 }), 'invalid');
  assert.equal(ironCall({ ferritin: 20, iron: 400, tibc: 300 }), 'invalid');
  assert.equal(ironCall({ ferritin: NaN }), 'invalid');
  assert.equal(ironCall({}), 'no-values');
  assert.equal(ironCall({ iron: 20, tibc: 400 }), 'send');
});

test('ferritin boundaries', () => {
  for (const f of [1, 14.9, 15, 29.9, 30, 44.9]) assert.equal(ironCall({ ferritin: f }), 'deficient', String(f));
  assert.equal(ironCall({ ferritin: 45 }), 'not-shown');
  assert.equal(ironCall({ ferritin: 45, inflammation: true }), 'possible');
  assert.equal(ironCall({ ferritin: 100, inflammation: true }), 'possible');
  assert.equal(ironCall({ ferritin: 101, inflammation: true }), 'not-shown');
  assert.equal(ironCall({ ferritin: 150 }), 'not-shown');
  assert.equal(ironCall({ ferritin: 151 }), 'unlikely');
  assert.equal(ironCall({ ferritin: 200, iron: 19, tibc: 100 }), 'restricted');
  assert.equal(ironCall({ ferritin: 200, iron: 20, tibc: 100 }), 'unlikely');
});

test('CKD and heart failure ranges', () => {
  assert.equal(ckdRange(99, 39), 'yes');
  assert.equal(ckdRange(99, 40), 'no');
  assert.equal(ckdRange(100, 24), 'yes');
  assert.equal(ckdRange(100, 25), 'no');
  assert.equal(ckdRange(299, 24), 'yes');
  assert.equal(ckdRange(300, 10), 'no');
  assert.equal(ckdRange(99, null), 'need');
  assert.equal(ckdRange(undefined, 10), 'need');
  assert.equal(hfRange(99, null), 'yes');
  assert.equal(hfRange(100, 19.9), 'yes');
  assert.equal(hfRange(100, 20), 'no');
  assert.equal(hfRange(300, 5), 'no');
  assert.equal(hfRange(100, null), 'need');
  assert.equal(hfRange(undefined, null), 'need');
  assert.equal(ironCall({ ferritin: 60, ckd: true }), 'send');
  assert.equal(ironCall({ ferritin: 60, hf: true }), 'treat-range');
  assert.equal(ironCall({ ferritin: 200, iron: 22, tibc: 100, ckd: true }), 'treat-range');
  assert.equal(ironCall({ ferritin: 320, ckd: true, hf: true }), 'unlikely');
});

test('iron studies output never says diagnosis and never rounds TSAT across 20', () => {
  assert.equal(iron({ ferritin: 0, iron: 0, tibc: 0 }).value, '--');
  assert.equal(iron({ ferritin: 10, iron: 20, tibc: 450 }).value, 'Fits iron deficiency');
  const r = iron({ ferritin: 200, iron: 1996, tibc: 10000 });
  assert.match(r.description, /Result 19\.9%/);
  assert.match(iron({ ferritin: 60, ckd: 1 }).description, /Send serum iron and TIBC/);
  assert.match(iron({ iron: 20, tibc: 400 }).description, /Send ferritin/);
  for (const v of [{ ferritin: 10 }, { ferritin: 200 }, { ferritin: 60, hf: 1, inflammation: 1 }]) assert.doesNotMatch(iron(v).description, /diagnos/i);
});

test('Mentzer index', () => {
  assert.equal(mentzer(65, 6), 65 / 6);
  for (const [m, r] of [[0, 5], [70, 0], [39, 5], [181, 5], [70, 0.4], [70, 11], [NaN, 5], [-70, 5]]) assert.equal(mentzer(m, r), null, `${m} ${r}`);
  const run = (mcv: number, rbc: number) => calc.MENTZER_CALCULATOR.computeResult({ mcv, rbc });
  assert.match(run(65, 5).label, /13 or more/);
  assert.match(run(64.9, 5).label, /Under 13/);
  assert.equal(run(64.9, 5).value, '12.98');
  assert.equal(run(0, 5).value, '--');
  assert.equal(run(500, 5).label, 'Check the numbers');
});

test('transfusion thresholds: every group, at and just below', () => {
  const want: Record<string, number | null> = {
    'Stable hospitalized adult': 7, 'Cardiac surgery': 7.5, 'Orthopedic surgery or existing heart disease': 8,
    'Hematology or oncology patient': 7, 'Critically ill child, hemodynamically stable': 7,
    'Acute myocardial infarction': 10, 'Upper GI bleed': 7, 'Acute brain injury': null, 'Pregnancy': null,
  };
  assert.deepEqual(Object.fromEntries(TRANSFUSION_GROUPS.slice(1).map((g: any) => [g.label, g.threshold])), want);
  TRANSFUSION_GROUPS.forEach((g: any, i: number) => {
    if (!i) return;
    if (g.threshold === null) return assert.equal(transfusionCall(i, 8, false), 'individualize');
    assert.equal(transfusionCall(i, g.threshold - 0.1, false), 'below', g.label);
    assert.equal(transfusionCall(i, g.threshold, false), 'not-below', g.label);
    assert.equal(transfusionCall(i, 15, true), 'number-does-not-decide', g.label);
  });
  assert.equal(transfusionCall(0, 6, false), 'incomplete');
  assert.equal(transfusionCall(1, 0, false), 'incomplete');
  assert.equal(transfusionCall(99, 6, false), 'incomplete');
  assert.equal(transfusionCall(1, -1, false), 'invalid');
  assert.equal(transfusionCall(1, 26, false), 'invalid');
  assert.equal(transfusionCall(0, 0, true), 'number-does-not-decide');
  for (const v of [{ group: 1, hb: 6 }, { group: 8, hb: 8 }, { group: 0 }, { unstable: 1 }, { group: 1, hb: 30 }]) {
    assert.ok(calc.TRANSFUSION_THRESHOLD_CALCULATOR.computeResult(v).value);
  }
});

test('iron deficit (Ganzoni)', () => {
  assert.deepEqual(ironDeficit(70, 7, 0), { mg: 1844 });
  assert.deepEqual(ironDeficit(70, 7, 15), { mg: 1844 });
  assert.deepEqual(ironDeficit(70, 7, 13), { mg: 1508 });
  assert.equal(ironDeficit(0, 7, 0), 'incomplete');
  assert.equal(ironDeficit(70, 0, 0), 'incomplete');
  assert.equal(ironDeficit(-1, 7, 0), 'invalid');
  assert.equal(ironDeficit(351, 7, 0), 'invalid');
  assert.equal(ironDeficit(70, 26, 0), 'invalid');
  assert.equal(ironDeficit(70, 7, 7.9), 'invalid');
  assert.equal(ironDeficit(70, 7, 19), 'invalid');
  assert.equal(ironDeficit(70, 15, 0), 'at-target');
  assert.equal(calc.IRON_DEFICIT_CALCULATOR.computeResult({ weight: 70, hb: 7, target: 0 }).value, '1844 mg');
  for (const v of [{}, { weight: 70, hb: 16 }, { weight: 999, hb: 7 }]) assert.equal(calc.IRON_DEFICIT_CALCULATOR.computeResult(v).value, '--');
});

test('drug rows: weight doses, caps and names', () => {
  const dose = (id: string, i: number, kg: number) => calcDose(getDrug(id).dosing[i].weightCalc, kg).dose;
  assert.equal(dose('ferric-carboxymaltose', 0, 60), 900);
  assert.equal(dose('ferric-carboxymaltose', 0, 90), 1000);
  assert.equal(dose('ferric-carboxymaltose', 2, 40), 600);
  assert.equal(dose('ferric-derisomaltose', 1, 40), 800);
  assert.equal(dose('ferrous-sulfate', 1, 10), 30);
  assert.equal(findDrugIdByName('Ferrous sulfate'), 'ferrous-sulfate');
  assert.equal(findDrugIdByName('Ferric carboxymaltose'), 'ferric-carboxymaltose');
  assert.equal(findDrugIdByName('Hydroxocobalamin IM (vitamin B12)'), 'hydroxocobalamin-b12');
  assert.equal(findDrugIdByName('Hydroxocobalamin'), 'hydroxocobalamin', 'the cyanide antidote keeps its plain name');
});

const nodes = tree.ANEMIA_WORKUP_NODES;
const ids = new Set(nodes.map((n: any) => n.id));
const nums = new Set(tree.ANEMIA_WORKUP_CITATIONS.map((c: any) => c.num));

test('consult wiring: links, citations, summaries, pictures, reachability', () => {
  assert.equal(ids.size, nodes.length);
  const reached = new Set(['anemia-start']);
  for (const n of nodes) {
    for (const nx of [n.next, ...(n.options ?? []).map((o: any) => o.next)].filter(Boolean)) { assert.ok(ids.has(nx), `${n.id} -> ${nx}`); reached.add(nx); }
    for (const m of JSON.stringify(n).matchAll(/#\/node\/([a-z0-9-]+)/g)) { assert.ok(ids.has(m[1]), `${n.id} links ${m[1]}`); reached.add(m[1]); }
    for (const m of JSON.stringify(n).matchAll(/#\/drug\/([a-z0-9-]+)/g)) assert.ok(getDrug(m[1]), m[1]);
    for (const c of n.citation ?? []) assert.ok(nums.has(c), `${n.id} [${c}]`);
    for (const m of `${n.body} ${n.recommendation ?? ''} ${JSON.stringify(n.treatment ?? {})}`.matchAll(/\[(\d+)\]/g)) assert.ok(n.citation?.includes(Number(m[1])), `${n.id} body [${m[1]}] not in citation list`);
    for (const i of n.images ?? []) assert.ok(existsSync(new URL(`../docs/${i.src}`, import.meta.url)), i.src);
    assert.ok((n.summary?.length ?? 0) < 140, `${n.id} summary`);
    assert.ok(n.module >= 1 && n.module <= tree.ANEMIA_WORKUP_MODULE_LABELS.length);
  }
  assert.deepEqual([...ids].filter((i) => !reached.has(i)), []);
  for (const a of tree.ANEMIA_WORKUP_CRITICAL_ACTIONS) assert.ok(ids.has(a.nodeId), a.nodeId);
  for (const m of JSON.stringify(pages).matchAll(/#\/node\/([a-z0-9-]+)/g)) assert.ok(ids.has(m[1]), m[1]);
});

test('info pages carry the consult citations unchanged', () => {
  const byNum = new Map(tree.ANEMIA_WORKUP_CITATIONS.map((c: any) => [c.num, c.text]));
  for (const p of Object.values(pages) as any[]) for (const c of p.citations) assert.equal(c.text, byNum.get(c.num), `${p.id} [${c.num}]`);
});

test('every incoming link from another consult opens a real node, at most one per card and two cards per consult', async () => {
  const dir = new URL('../docs/data/trees/', import.meta.url);
  let seen = 0;
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.js') || file === 'anemia-workup.js') continue;
    const mod = await import(new URL(file, dir).href) as any;
    const cards: string[] = [];
    for (const [key, value] of Object.entries(mod)) {
      if (!key.endsWith('_NODES') || !Array.isArray(value)) continue;
      for (const n of value as any[]) {
        const found = [...JSON.stringify(n).matchAll(/#\/tree\/anemia-workup(?:\/node\/([a-z0-9-]+))?/g)];
        if (!found.length) continue;
        assert.equal(found.length, 1, `${file} ${n.id}`);
        if (found[0][1]) assert.ok(ids.has(found[0][1]), `${file} ${n.id} -> ${found[0][1]}`);
        cards.push(n.id);
      }
    }
    assert.ok(cards.length <= 2, `${file}: ${cards}`);
    seen += cards.length;
  }
  assert.equal(seen, 31);
});

test('the search names are registered', () => {
  for (const a of ['anemia', 'low H&H', 'Ganzoni', 'TSAT']) assert.ok(CONSULT_TITLE_ALIASES['anemia-workup'].includes(a), a);
});

test('pictures: the tree equals captions.json and every copied file is used and credited', async () => {
  const { readFileSync } = await import('node:fs');
  const cap = JSON.parse(readFileSync(new URL('./fixtures/anemia-workup.captions.json', import.meta.url), 'utf8'));
  const used = new Set<string>();
  for (const n of nodes) for (const i of n.images ?? []) {
    const f = i.src.replace('images/anemia-workup/', '');
    if (f === i.src) continue;
    used.add(f);
    for (const k of ['alt', 'caption', 'note', 'sourceUrl', 'licenseUrl']) assert.equal(i[k], cap[f][k], `${f} ${k}`);
  }
  assert.deepEqual([...used].sort(), Object.keys(cap).sort());
  const credits = pages['anemia-workup-steps'].sections.find((s: any) => s.heading === 'Image Credits').body;
  for (const f of used) assert.ok(credits.includes(cap[f].creditLine), f);
});
