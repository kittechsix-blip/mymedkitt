import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import {
  SINUSITIS_COMPLICATIONS_NODES as nodes,
  SINUSITIS_COMPLICATIONS_CITATIONS as cites,
  SINUSITIS_COMPLICATIONS_CRITICAL_ACTIONS as critical,
  SINUSITIS_COMPLICATIONS_NODE_COUNT as count,
  SINUSITIS_COMPLICATIONS_MODULE_LABELS as labels,
} from '../docs/data/trees/sinusitis-complications.js';
import { SINUSITIS_COMPLICATIONS_INFO_PAGES as pages } from '../docs/data/new-content/sinusitis-complications-info.js';
import { ADDITIONS_SINUSITIS_COMPLICATIONS as additions, DRUGS_SINUSITIS_COMPLICATIONS as newDrugs } from '../docs/data/new-content/sinusitis-complications-drugs.js';
import { SINUSITIS_COMPLICATIONS_CALCULATORS as calcs, abrsCheck, antibioticPlan, validWeight, DANGER_NODE, DANGER_ORDER, childDoses, ADULT_CEILING, METRONIDAZOLE_WARNING } from '../docs/data/sinusitis-complications-calculators.js';
import { getDrug } from '../docs/data/drug-store.js';

const ids = new Set(nodes.map((n: any) => n.id));
const byId = new Map(nodes.map((n: any) => [n.id, n]));
const text = (n: any) => [n.body, n.recommendation, n.summary].join('\n');
const links = (s: string) => [...s.matchAll(/\]\(#\/([^)]+)\)/g)].map((m) => m[1]);

// The toolbar the integrator wires (kept here so the tests can resolve it before wiring).
const TOOLBAR = [
  { id: 'abrs', label: 'ABRS Check', action: 'calculator', target: 'sinus-abrs' },
  { id: 'map', label: 'Danger Sites', action: 'overlay', target: 'sinus-danger-map' },
  { id: 'abx', label: 'Antibiotics', action: 'calculator', target: 'sinus-antibiotics' },
  { id: 'imaging', label: 'Imaging', action: 'overlay', target: 'sinus-imaging-info' },
  { id: 'steps', label: 'Steps', action: 'overlay', target: 'sinus-steps' },
  { id: 'stop', label: 'Stop', action: 'overlay', target: 'sinusitis-complications-stop' },
];

test('required entry and pott ids exist; node count is in range', () => {
  assert.ok(ids.has('sinus-start'));
  assert.ok(ids.has('sinus-pott'));
  assert.equal(count, nodes.length);
  assert.ok(count >= 20 && count <= 26, String(count));
  assert.equal(new Set(nodes.map((n: any) => n.id)).size, nodes.length, 'unique ids');
  assert.equal(labels.length, 5);
});

test('every node id uses the sinus- prefix and every module is labelled', () => {
  for (const n of nodes as any[]) {
    assert.match(n.id, /^sinus-/);
    assert.ok(n.module >= 1 && n.module <= labels.length, n.id);
  }
});

test('every node is reachable from sinus-start and every path ends', () => {
  const seen = new Set<string>();
  const stack = ['sinus-start'];
  while (stack.length) {
    const id = stack.pop() as string;
    if (seen.has(id)) continue;
    seen.add(id);
    const n: any = byId.get(id);
    assert.ok(n, `missing node ${id}`);
    const out: string[] = [];
    if (n.next) out.push(n.next);
    for (const o of n.options ?? []) out.push(o.next);
    for (const l of links(n.body)) if (l.startsWith('node/')) out.push(l.slice(5));
    for (const t of out) { assert.ok(ids.has(t), `${id} -> ${t} missing`); stack.push(t); }
    if (n.type === 'result') assert.ok(!n.next && !(n.options && n.options.length), `${id} result must end`);
    else assert.ok(n.next || (n.options && n.options.length), `${id} must continue`);
  }
  for (const id of ids) assert.ok(seen.has(id as string), `${id} unreachable`);
});

test('critical actions resolve', () => {
  assert.ok(critical.length >= 3);
  for (const c of critical) assert.ok(ids.has(c.nodeId), c.nodeId);
});

test('start node: steps and stop links come first; hub-style entries present', () => {
  const start: any = byId.get('sinus-start');
  assert.match(start.body.split('\n')[0], /#\/info\/sinus-steps/);
  assert.match(start.body.split('\n')[0], /#\/info\/sinusitis-complications-stop/);
  assert.equal(start.safetyLevel, 'critical');
  assert.ok(start.options.some((o: any) => o.next === 'sinus-pott'));
});

test('citations: every cited number resolves and every citation is used', () => {
  const nums = new Set(cites.map((c: any) => c.num));
  const used = new Set<number>();
  for (const n of nodes as any[]) for (const c of n.citation ?? []) { assert.ok(nums.has(c), `${n.id} cites ${c}`); used.add(c); }
  for (const n of nodes as any[]) for (const m of text(n).matchAll(/\[(\d+)\]/g)) { assert.ok(nums.has(Number(m[1])), `${n.id} body [${m[1]}]`); }
  for (const p of Object.values(pages) as any[]) for (const s of p.sections) for (const m of s.body.matchAll(/\[(\d+)\]/g)) used.add(Number(m[1]));
  for (const c of cites as any[]) assert.ok(used.has(c.num), `citation ${c.num} unused`);
  for (const c of cites as any[]) assert.match(c.text, /doi|https?:\/\/|PMC|PMID/i, `citation ${c.num} lacks a locator`);
});

test('forbidden words and process talk stay out of clinical text', () => {
  for (const n of nodes as any[]) {
    const t = text(n);
    assert.doesNotMatch(t, /dreaded/i, n.id);
    assert.doesNotMatch(t, /evidence file|builder|could not verify|not verified/i, n.id);
  }
});

test('card bodies are short enough to read in ten seconds', () => {
  for (const n of nodes as any[]) assert.ok(n.body.length <= (n.id === 'sinus-ivabx' ? 1800 : 1700), `${n.id} body ${n.body.length}`);
});

test('internal node links and info links resolve', () => {
  const all = [...nodes.map(text), ...Object.values(pages).flatMap((p: any) => p.sections.map((s: any) => s.body))];
  for (const t of all) for (const l of links(t)) {
    if (l.startsWith('node/')) assert.ok(ids.has(l.slice(5)), l);
    if (l.startsWith('info/')) assert.ok(pages[l.slice(5)], l);
    if (l.startsWith('calculator/')) assert.ok(calcs[l.slice(11)], l);
  }
});

test('links to other consults use the known ids', () => {
  const known = ['orbital-cellulitis', 'mucormycosis', 'orbital-cellulitis/node/orbital-spa', 'orbital-cellulitis/node/orbital-cst', 'diplopia/node/diplopia-cavernous', 'mucormycosis/node/mucor-start', 'cvst'];
  const found = new Set<string>();
  for (const n of nodes as any[]) for (const l of links(text(n))) if (l.startsWith('tree/')) found.add(l.slice(5));
  for (const f of found) assert.ok(known.includes(f), f);
  assert.ok(found.has('mucormycosis/node/mucor-start'));
});

test('toolbar: 6 tools, 2 calculators, 1 overlay page, labels 12 chars or fewer, all resolve', () => {
  assert.equal(TOOLBAR.length, 6);
  assert.ok(TOOLBAR.filter((t) => t.action === 'calculator').length >= 2);
  for (const t of TOOLBAR) {
    assert.ok(t.label.length <= 12, t.label);
    if (t.action === 'calculator') assert.ok(calcs[t.target], t.target);
    else assert.ok(pages[t.target], t.target);
  }
  assert.ok(pages['sinusitis-complications-stop'] && pages['sinus-steps']);
});

test('stop page: 5 to 10 items, each links to an existing node', () => {
  const stop: any = pages['sinusitis-complications-stop'];
  assert.ok(stop.sections.length >= 5 && stop.sections.length <= 10);
  for (const s of stop.sections) {
    const l = links(s.body).filter((x) => x.startsWith('node/'));
    assert.ok(l.length >= 1, s.heading);
    for (const x of l) assert.ok(ids.has(x.slice(5)), x);
  }
});

test('danger map names every site and maps it to an existing node', () => {
  const map: any = pages['sinus-danger-map'];
  const all = map.sections.map((s: any) => s.body).join('\n');
  for (const n of ['sinus-pott', 'sinus-brain', 'sinus-eye', 'sinus-cst', 'sinus-host']) assert.match(all, new RegExp(`#/node/${n}\\)`));
  assert.ok(existsSync('docs/images/sinusitis-complications/MANIFEST.json'));
});

// ---- ABRS check boundaries ----
test('ABRS: 10 days without improvement meets, 9 days does not', () => {
  assert.equal(abrsCheck({ daysIll: 10, improving: false }).verdict, 'meets');
  assert.equal(abrsCheck({ daysIll: 9, improving: false }).verdict, 'not-meets');
  assert.equal(abrsCheck({ daysIll: 12, improving: true }).verdict, 'not-meets');
});
test('ABRS: severe onset needs fever 39 and 3 consecutive days', () => {
  assert.equal(abrsCheck({ daysIll: 4, fever39: true, daysPurulentOrPain: 3 }).verdict, 'meets');
  assert.equal(abrsCheck({ daysIll: 4, fever39: true, daysPurulentOrPain: 2 }).verdict, 'not-meets');
  assert.equal(abrsCheck({ daysIll: 4, fever39: false, daysPurulentOrPain: 5 }).verdict, 'not-meets');
  assert.match(abrsCheck({ daysIll: 4, fever39: true, daysPurulentOrPain: 3 }).criteria[0], /Severe onset/);
});
test('ABRS: double sickening and child worsening each meet', () => {
  assert.equal(abrsCheck({ daysIll: 7, doubleSickening: true }).verdict, 'meets');
  assert.equal(abrsCheck({ daysIll: 7, worsening: true }).verdict, 'meets');
});
test('ABRS: danger signs short-circuit to the complication branch, most urgent first', () => {
  const r = abrsCheck({ daysIll: 12, improving: false, danger: ['eye', 'brain'] });
  assert.equal(r.verdict, 'danger');
  assert.equal(r.nodeId, 'sinus-brain');
  assert.equal(abrsCheck({ danger: ['forehead'] }).nodeId, 'sinus-pott');
  assert.equal(abrsCheck({ danger: ['host'] }).nodeId, 'sinus-host');
  for (const v of Object.values(DANGER_NODE)) assert.ok(ids.has(v as string), String(v));
  assert.match(r.text, /Do not send this patient home on oral antibiotics/);
});
test('ABRS: no days entered is incomplete, not viral', () => {
  assert.equal(abrsCheck({}).verdict, 'incomplete');
});

// ---- Antibiotic plan ----
test('weight validation', () => {
  assert.equal(validWeight(undefined), false);
  assert.equal(validWeight(0), false);
  assert.equal(validWeight(1), true);
  assert.equal(validWeight(250), true);
  assert.equal(validWeight(251), false);
  assert.equal(antibioticPlan({ setting: 'outpatient', age: 'child', allergy: 'none' }).ok, false);
});
test('adult outpatient: IDSA doses; no weight needed', () => {
  const r = antibioticPlan({ setting: 'outpatient', age: 'adult', allergy: 'none' });
  assert.ok(r.ok);
  assert.match(r.text, /875\/125 mg PO twice a day/);
  assert.match(r.text, /2000\/125 mg PO twice a day/);
  assert.match(r.text, /5 to 7 days/);
  const a = antibioticPlan({ setting: 'outpatient', age: 'adult', allergy: 'beta-lactam' });
  assert.match(a.text, /Doxycycline 100 mg/);
  assert.match(a.text, /levofloxacin 500 mg/);
});
test('child outpatient amox-clav is 45 and 90 mg/kg/day split in 2; 40 kg and over uses adult dosing', () => {
  const r = antibioticPlan({ setting: 'outpatient', age: 'child', weightKg: 20, allergy: 'none' });
  assert.match(r.text, /450 mg per dose/);
  assert.match(r.text, /900 mg per dose/);
  const big = antibioticPlan({ setting: 'outpatient', age: 'child', weightKg: 40, allergy: 'none' });
  assert.match(big.text, /adult dosing/);
  const small = antibioticPlan({ setting: 'outpatient', age: 'child', weightKg: 39, allergy: 'none' });
  assert.match(small.text, /877 mg|878 mg|\d+ mg per dose/);
});
test('child allergy regimens', () => {
  const t1 = antibioticPlan({ setting: 'outpatient', age: 'child', weightKg: 20, allergy: 'type-1' });
  assert.match(t1.text, /200 mg to 400 mg/);
  const nt = antibioticPlan({ setting: 'outpatient', age: 'child', weightKg: 30, allergy: 'beta-lactam' });
  assert.match(nt.text, /300 mg to 400 mg per dose/);
  assert.match(nt.text, /120 mg per dose/);
  assert.match(nt.text, /150 mg per dose/);
});
test('hospital child ceftriaxone 50 mg/kg/day q12h, label cap 2 g/day', () => {
  const r = antibioticPlan({ setting: 'hospital', age: 'child', weightKg: 20, allergy: 'none' });
  assert.match(r.text, /500 mg per dose/);
  const heavy = antibioticPlan({ setting: 'hospital', age: 'child', weightKg: 60, allergy: 'none' });
  assert.match(heavy.text, /1000 mg per dose/, 'cap 1000 mg per dose');
});
test('intracranial adult: metronidazole from label; ceftriaxone at the meningitis dose; linezolid defers to pharmacy', () => {
  const r = antibioticPlan({ setting: 'intracranial', age: 'adult', weightKg: 70, allergy: 'none' });
  assert.match(r.text, /1050 mg\*\* \(15 mg\/kg\)/);
  assert.match(r.text, /525 mg\*\* \(7\.5 mg\/kg\)/);
  assert.match(r.text, /Ceftriaxone 2 g IV every 12 hours/);
  assert.doesNotMatch(r.text, /1 to 2 g a day/);
  assert.match(r.text, /dose with pharmacy or infectious disease/);
  assert.match(r.text, /30 to 60 days/);
  const heavy = antibioticPlan({ setting: 'intracranial', age: 'adult', weightKg: 150, allergy: 'none' });
  assert.match(heavy.text, /cap at 4 g/);
});
test('intracranial child: ceftriaxone 100 mg/kg/day cap 4 g; metronidazole and linezolid defer', () => {
  const r = antibioticPlan({ setting: 'intracranial', age: 'child', weightKg: 20, allergy: 'none' });
  assert.match(r.text, /2000 mg a day/);
  assert.match(r.text, /1000 mg per dose if split twice/);
  const heavy = antibioticPlan({ setting: 'intracranial', age: 'child', weightKg: 60, allergy: 'none' });
  assert.match(heavy.text, /4000 mg a day/);
  assert.match(heavy.text, /2000 mg per dose if split twice/);
  const lines = r.lines.join(' ');
  assert.match(lines, /metronidazole:\*\* the label has no pediatric brain-infection dose/);
  assert.doesNotMatch(lines, /linezolid[^.]*\d+ mg/i);
});
test('intracranial allergy: penicillin allergy keeps ceftriaxone; severe cephalosporin reaction goes to meropenem plus vancomycin', () => {
  const r = antibioticPlan({ setting: 'intracranial', age: 'adult', weightKg: 70, allergy: 'beta-lactam' });
  assert.match(r.text, /ceftriaxone is usually acceptable because the side chain differs/);
  assert.match(r.text, /meropenem 2 g IV every 8 hours plus vancomycin/);
  assert.match(r.text, /Do not delay the first dose/);
  const t1 = antibioticPlan({ setting: 'intracranial', age: 'adult', weightKg: 70, allergy: 'type-1' });
  assert.match(t1.text, /meropenem 2 g IV every 8 hours plus vancomycin/);
  const kid = antibioticPlan({ setting: 'intracranial', age: 'child', weightKg: 20, allergy: 'type-1' });
  assert.match(kid.text, /meropenem 800 mg IV every 8 hours \(40 mg\/kg, never above 2000 mg/);
  const ivabx = text(byId.get('sinus-ivabx'));
  assert.match(ivabx, /Penicillin allergy only/);
  assert.match(ivabx, /meropenem\]\(#\/drug\/meropenem\/bacterial meningitis\) 2 g IV every 8 hours/);
  assert.doesNotMatch(JSON.stringify((byId.get('sinus-ivabx') as any).treatment.pcnAllergy), /No guideline alternative/);
});

// ---- Clinically critical numbers pinned to text ----
test('critical numbers are pinned to their node text', () => {
  const t = (id: string) => text(byId.get(id));
  assert.match(t('sinus-bacterial'), /10 days or more/);
  assert.match(t('sinus-bacterial'), /39 C \(102\.2 F\) or higher/);
  assert.match(t('sinus-bacterial'), /3 or more days/);
  assert.match(t('sinus-adult'), /875\/125 mg PO twice a day/);
  assert.match(t('sinus-adult'), /2000\/125 mg twice a day/);
  assert.match(t('sinus-adult'), /5 to 7 days/);
  assert.match(t('sinus-child'), /45 mg\/kg\/day/);
  assert.match(t('sinus-child'), /90 mg\/kg\/day/);
  assert.match(t('sinus-child'), /10 to 14 days/);
  assert.match(t('sinus-pott'), /71% of children and 30 to 38% of adults/);
  assert.match(t('sinus-brain'), /6 to 8 weeks/);
  assert.match(t('sinus-ivabx'), /30 to 60 days/);
  assert.match(t('sinus-ivabx'), /dose with pharmacy or infectious disease/);
  assert.match(t('sinus-cst'), /3\.3% with versus 18% without/);
  assert.match(t('sinus-imaging'), /normal early CT does not close the question/i);
  assert.match(t('sinus-ww'), /THE GUIDELINES DISAGREE/);
  assert.doesNotMatch(nodes.map(text).join('\n'), /vancomycin\s+\d|ceftazidime|2 g\/day, then 6 weeks/i, 'no case-report doses');
});

// ---- Drugs ----
test('drug links carry hints that match a dosing row; additions weightCalc obey the cap rule', () => {
  const rows = new Map<string, string[]>();
  const add = (id: string, ind: string) => rows.set(id, [...(rows.get(id) ?? []), ind.toLowerCase()]);
  for (const a of additions) for (const d of a.dosing) add(a.drugId, d.indication);
  for (const id of new Set(additions.map((a: any) => a.drugId))) {
    const base: any = getDrug(id as string);
    assert.ok(base, `drug ${id} must exist`);
    for (const d of base.dosing) add(id as string, d.indication);
  }
  for (const m of [...nodes.map((n: any) => n.body), ...Object.values(pages).flatMap((p: any) => p.sections.map((s: any) => s.body))].join('\n').matchAll(/\]\(#\/drug\/([a-z-]+)\//g)) {
    const id = m[1];
    if (!rows.has(id) || !(rows.get(id) as string[]).some((r) => r.includes('x-base-loaded'))) {
      const base: any = getDrug(id);
      if (base) { for (const d of base.dosing) add(id, d.indication); add(id, 'x-base-loaded'); }
    }
  }
  const bodies = [...nodes.map((n: any) => n.body), ...Object.values(pages).flatMap((p: any) => p.sections.map((s: any) => s.body))].join('\n');
  for (const m of bodies.matchAll(/\]\(#\/drug\/([a-z-]+)\/([^)]+)\)/g)) {
    const [, id, hint] = m;
    const words = hint.toLowerCase().split(/\s+/);
    const own = (rows.get(id) ?? []);
    if (id === 'ampicillin-sulbactam') continue; // central entry, hint "head and neck infection"
    assert.ok(own.some((r) => words.every((w) => r.includes(w))), `${id}/${hint} has no matching dosing row`);
  }
  assert.equal(newDrugs.length, 0);
  for (const a of additions) for (const d of a.dosing) {
    const wc = d.weightCalc ? (Array.isArray(d.weightCalc) ? d.weightCalc : [d.weightCalc]) : [];
    for (const w of wc as any[]) assert.ok(w.dosePerKg > 0 && w.unit);
  }
  const ceftriaxone: any = additions.find((a: any) => a.drugId === 'ceftriaxone');
  const kid = ceftriaxone.dosing.find((d: any) => /intracranial.*child/.test(d.indication));
  assert.equal(kid.weightCalc[0].maxDose, 2000, 'cap per dose = 4 g/day over 2 doses');
  assert.equal(kid.weightCalc[1].maxDose, 4000);
  const metro: any = additions.find((a: any) => a.drugId === 'metronidazole');
  assert.equal(metro.dosing[0].weightCalc[1].maxDose, 1000, '4 g/24 h over 4 doses');
});

test('treatment blocks exist on drug-giving result nodes', () => {
  for (const id of ['sinus-adult', 'sinus-child', 'sinus-allergy', 'sinus-severe']) {
    const n: any = byId.get(id);
    assert.equal(n.type, 'result');
    assert.ok(n.treatment?.firstLine && n.treatment.monitoring, id);
  }
  assert.ok((byId.get('sinus-ivabx') as any).treatment.firstLine);
});


// ===================== Review round 2 =====================
const MUC = /Ketoacidosis, poorly controlled diabetes, neutropenia, transplant or long steroids:\*\* do not use this pathway until ENT has looked or an MRI plan is made, even with no numbness\. Open \[Mucormycosis\]\(#\/tree\/mucormycosis\)/;
const VANC = /add \[vancomycin\]\(#\/drug\/vancomycin\/meningitic adult\)\.\*\* Adult 15 to 20 mg\/kg IV every 8 to 12 hours/;
const PRE = /Very ill, or meningitis or cavernous sinus thrombosis possible: cultures and \[IV antibiotics\]\(#\/node\/sinus-ivabx\) before the scan/;

test('1: no child dose ever exceeds its adult dose, 3 to 120 kg, and every line says so', () => {
  const C = ADULT_CEILING;
  for (let kg = 3; kg <= 120; kg++) {
    const d: any = childDoses(kg);
    assert.ok(d.amoxStd <= 875 && d.amoxHigh <= 2000, `amox ${kg}`);
    assert.ok(d.levoDayLo <= 500 && d.levoDayHi <= 500 && d.levoDoseLo <= 250 && d.levoDoseHi <= 250, `levo ${kg}`);
    assert.ok(d.clindaLo <= 450 && d.clindaHi <= 450, `clinda ${kg}`);
    assert.ok(d.cefixime <= 200 && d.cefpodoxime <= 200, `oral ceph ${kg}`);
    assert.ok(d.cefotaximeLo <= 2000 && d.cefotaximeHi <= 2000 && d.cefotaximeIc <= 2000, `cefotaxime ${kg}`);
    assert.ok(d.ceftriaxoneHosp <= 1000 && d.ampSulHi <= 3000, `iv ${kg}`);
    assert.ok(d.ceftriaxoneIcDay <= 4000 && d.ceftriaxoneIcDose <= 2000, `ceftriaxone ic ${kg}`);
    for (const setting of ['outpatient', 'hospital', 'intracranial'] as const) for (const allergy of ['none', 'beta-lactam', 'type-1'] as const) {
      const r = antibioticPlan({ setting, age: 'child', weightKg: kg, allergy });
      for (const l of r.lines) for (const m of l.matchAll(/(\d+) mg per dose/g)) assert.ok(Number(m[1]) <= 3000, `${setting}/${allergy}/${kg}: ${l}`);
    }
  }
  assert.equal(Object.keys(C).length >= 10, true);
  const old = antibioticPlan({ setting: 'outpatient', age: 'child', weightKg: 70, allergy: 'type-1' });
  assert.match(old.text, /500 mg to 500 mg \(never above 500 mg a day\)/, '70 kg child levofloxacin never above 500 mg a day');
  assert.doesNotMatch(old.text, /1400 mg|700 mg/);
  const nt = antibioticPlan({ setting: 'outpatient', age: 'child', weightKg: 70, allergy: 'beta-lactam' });
  assert.match(nt.text, /450 mg per dose/); assert.match(nt.text, /200 mg per dose, never above 200 mg/);
  assert.doesNotMatch(nt.text, /933|280 mg per dose|350 mg per dose/);
  const hosp = antibioticPlan({ setting: 'hospital', age: 'child', weightKg: 80, allergy: 'none' });
  assert.doesNotMatch(hosp.text, /4000 mg per dose/);
  assert.match(hosp.text, /2000 mg per dose/);
  const std = antibioticPlan({ setting: 'outpatient', age: 'child', weightKg: 39, allergy: 'none' });
  assert.match(std.text, /875 mg per dose/, '39 kg standard amoxicillin is capped at the adult 875');
  for (const [setting, allergy] of [['outpatient', 'none'], ['outpatient', 'type-1'], ['outpatient', 'beta-lactam'], ['hospital', 'none'], ['hospital', 'type-1']] as const) {
    const r = antibioticPlan({ setting, age: 'child', weightKg: 20, allergy });
    assert.ok(r.lines.some((l) => l.includes('Never above the adult dose.')), `${setting}/${allergy}`);
  }
  for (const id of ['sinus-child', 'sinus-allergy', 'sinus-severe']) assert.match(text(byId.get(id)), /[Nn]ever above the adult dose|NEVER ABOVE THE ADULT DOSE/, id);
});
test('1b: drug-row weightCalcs carry the adult ceilings', () => {
  const levo: any = additions.find((a: any) => a.drugId === 'levofloxacin');
  for (const w of levo.dosing[0].weightCalc) assert.equal(w.maxDose, 500);
  const amox: any = additions.find((a: any) => a.drugId === 'amoxicillin-clavulanate');
  const wc = amox.dosing[1].weightCalc;
  assert.equal(wc[0].maxDose, 875); assert.equal(wc[1].maxDose, 2000);
});

test('2: danger order puts the host first and lists every ticked sign', () => {
  assert.deepEqual(DANGER_ORDER, ['host', 'brain', 'forehead', 'cavernous', 'eye']);
  const r = abrsCheck({ danger: ['eye', 'brain', 'host'] });
  assert.equal(r.nodeId, 'sinus-host');
  assert.equal(r.criteria.length, 3);
  for (const n of ['sinus-host', 'sinus-brain', 'sinus-eye']) assert.match(r.text, new RegExp(n));
  assert.equal(abrsCheck({ danger: ['eye', 'forehead'] }).nodeId, 'sinus-pott');
  assert.equal((byId.get('sinus-danger') as any).options[0].next, 'sinus-host');
  assert.match(text(byId.get('sinus-danger')).split('\n').find((l) => l.startsWith('- ')) as string, /Host at risk/);
  assert.match(text(byId.get('sinus-eye')), /Diabetes, ketoacidosis or immune suppression:\*\* treat as possible \[mucormycosis\]\(#\/tree\/mucormycosis\) at the same time\. Look at the nose and palate and test cheek sensation now\./);
});

test('3: vancomycin is added for very ill, meningitis, CST or MRSA risk, with the store numbers', () => {
  assert.match(text(byId.get('sinus-ivabx')), VANC);
  for (const id of ['sinus-cst', 'sinus-brain']) assert.match(text(byId.get(id)), /MRSA risk or very ill.*vancomycin.*#\/node\/sinus-ivabx/s, id);
  const v: any = getDrug('vancomycin');
  const adult = v.dosing.find((d: any) => /meningitic \(adult\)/i.test(d.indication));
  const ped = v.dosing.find((d: any) => /meningitic \(pediatric\)/i.test(d.indication));
  assert.match(adult.regimen, /15-20 mg\/kg IV q8-12h/);
  assert.match(ped.regimen, /15 mg\/kg IV q6h/);
  const a = antibioticPlan({ setting: 'intracranial', age: 'adult', weightKg: 70, allergy: 'none' });
  assert.match(a.text, /vancomycin\*\* 15 to 20 mg\/kg = 1050 mg to 1400 mg IV every 8 to 12 hours/);
  assert.match(a.text, /kidney function with pharmacy/);
  const c = antibioticPlan({ setting: 'intracranial', age: 'child', weightKg: 20, allergy: 'none' });
  assert.match(c.text, /vancomycin\*\* 15 mg\/kg = 300 mg IV every 6 hours/);
  const m: any = getDrug('meropenem');
  assert.match(m.dosing.find((d: any) => d.indication === 'Bacterial Meningitis').regimen, /^2 g IV q8h/);
});

test('5: brain, pott and cst say cultures and IV antibiotics before the scan when very ill', () => {
  for (const id of ['sinus-brain', 'sinus-pott', 'sinus-cst']) assert.match(text(byId.get(id)), PRE, id);
});

test('6: mucormycosis prompt in bacterial, viral and the ABRS check', () => {
  assert.match(text(byId.get('sinus-bacterial')), MUC);
  assert.match(text(byId.get('sinus-viral')), MUC);
  assert.match(abrsCheck({ daysIll: 12 }).text, /do not use this pathway until ENT has looked/);
  assert.match(abrsCheck({ daysIll: 3 }).text, /do not use this pathway until ENT has looked/);
  const r = abrsCheck({ daysIll: 3, atRiskHost: true });
  assert.equal(r.verdict, 'host-risk'); assert.equal(r.nodeId, 'sinus-host');
});

test('7: fever ticked with the day count blank is incomplete; not-met text starts with the danger-sign check', () => {
  const r = abrsCheck({ daysIll: 4, fever39: true });
  assert.equal(r.verdict, 'incomplete');
  assert.match(r.text, /Enter how many days of purulent discharge or facial pain/);
  assert.match(abrsCheck({ daysIll: 4 }).text, /^\*\*Only if you have checked every danger sign above and none is present:\*\*/);
  assert.equal(abrsCheck({ daysIll: 12, fever39: true }).verdict, 'meets', 'another criterion still decides');
});

test('8: metronidazole load warning from above 105 kg in calculator, drug row and info page', () => {
  assert.doesNotMatch(antibioticPlan({ setting: 'intracranial', age: 'adult', weightKg: 105, allergy: 'none' }).text, /Above about 105 kg/);
  assert.match(antibioticPlan({ setting: 'intracranial', age: 'adult', weightKg: 106, allergy: 'none' }).text, /Above about 105 kg the load plus three doses passes 4 g in the first 24 hours: agree the dose with pharmacy/);
  assert.match(METRONIDAZOLE_WARNING, /105 kg/);
  const metro: any = additions.find((a: any) => a.drugId === 'metronidazole');
  assert.match(metro.dosing[0].regimen, /Above about 105 kg/);
  assert.match((pages['sinus-label-doses'] as any).sections.map((s: any) => s.body).join(' '), /Above about 105 kg/);
});

test('9, 10, 11, 12, 13: orbital link, option label, viral wording, disposition, 71% figure', () => {
  assert.match(text(byId.get('sinus-eye')), /\[Orbital Cellulitis\]\(#\/tree\/orbital-cellulitis\)/);
  assert.doesNotMatch(text(byId.get('sinus-eye')), /orbital-cellulitis\/node\/orbital-spa/);
  assert.ok((byId.get('sinus-bacterial') as any).options.some((o: any) => o.label === 'None of these'));
  assert.match(text(byId.get('sinus-viral')), /Decongestants and antihistamines:\*\* little benefit; IDSA advises against them in bacterial sinusitis/);
  assert.match(text(byId.get('sinus-dispo-admit')), /Orbital disease:\*\* ophthalmology, with vision and pupils rechecked on a schedule/);
  assert.match(text(byId.get('sinus-pott')), /71% of children/); // Daloiso 2024 full text: "131 (71.19%) out of the patients"
});

// ===================== Review round 3 =====================
test('R3-1: failing-therapy nodes carry the mucormycosis prompt for high-risk hosts', () => {
  const P = /Ketoacidosis, poorly controlled diabetes, neutropenia, transplant or long steroids and failing antibiotics:\*\* treat as possible \[mucormycosis\]\(#\/tree\/mucormycosis\) now, even with no numbness\. ENT endoscopy and contrast MRI today\./;
  for (const id of ['sinus-fail', 'sinus-failrx']) {
    const b = (byId.get(id) as any).body as string;
    assert.match(b, P, id);
    assert.ok(b.indexOf('Ketoacidosis') < 5, `${id} prompt is at the top`);
  }
});

test('R3-2: child meropenem is the label dose, min(40 x kg, 2000), 3 to 200 kg', () => {
  for (let kg = 3; kg <= 200; kg++) {
    const r = antibioticPlan({ setting: 'intracranial', age: 'child', weightKg: kg, allergy: 'type-1' });
    assert.match(r.text, new RegExp(`meropenem ${Math.min(40 * kg, 2000)} mg IV every 8 hours`), String(kg));
    assert.equal(childDoses(kg).meropenemChild, Math.min(40 * kg, 2000));
  }
  assert.doesNotMatch(antibioticPlan({ setting: 'intracranial', age: 'child', weightKg: 20, allergy: 'type-1' }).text, /meropenem dose for a child/);
  const m: any = additions.find((a: any) => a.drugId === 'meropenem');
  const row = m.dosing[0];
  assert.deepEqual(row.weightCalc, { dosePerKg: 40, unit: 'mg', maxDose: 2000, label: 'Each dose, every 8 hours' });
  assert.equal('dailyDivided' in row.weightCalc, false);
  assert.match(text(byId.get('sinus-ivabx')), /meropenem\/intracranial sinusitis child\) 40 mg\/kg, not above 2 g\) \[26\]/);
  assert.match(JSON.stringify((byId.get('sinus-ivabx') as any).treatment.pcnAllergy), /40 mg\/kg not above 2 g/);
  assert.ok(cites.some((c: any) => c.num === 26 && /0d37e43b/.test(c.text)));
  // the hint lands on that row and on no other meropenem row
  const base: any = getDrug('meropenem');
  const all = [...new Set([...base.dosing.map((d: any) => d.indication), row.indication])].map((x: string) => (x as string).toLowerCase());
  assert.equal(all.filter((r: string) => ['intracranial', 'sinusitis', 'child'].every((w) => r.includes(w))).length, 1);
});

test('R3-3: child metronidazole is shown with the adult ceiling and the consult attribution; 3 to 200 kg', () => {
  const want = 'The label has no pediatric brain-infection dose. The Orbital Cellulitis consult uses 30 mg/kg/day IV divided every 6 to 8 hours, not above the adult dose. Confirm with pharmacy or infectious disease, but do not delay the first dose.';
  assert.match(text(byId.get('sinus-ivabx')).replace(/\s+/g, ' '), /Child metronidazole:\*\* the label has no pediatric brain-infection dose\. The Orbital Cellulitis consult uses 30 mg\/kg\/day IV divided every 6 to 8 hours, not above the adult dose\. Confirm with pharmacy or infectious disease, but do not delay the first dose/);
  const metro: any = additions.find((a: any) => a.drugId === 'metronidazole');
  assert.ok(metro.dosing[1].regimen.includes(want));
  assert.equal(metro.dosing[1].weightCalc[0].dosePerKg, 30); assert.equal(metro.dosing[1].weightCalc[0].dailyDivided, 4); assert.equal(metro.dosing[1].weightCalc[0].maxDose, 1000);
  assert.ok(JSON.stringify(pages['sinus-label-doses']).includes(want.replace('The label', 'the label')));
  for (let kg = 3; kg <= 200; kg++) {
    const d: any = childDoses(kg);
    assert.equal(d.metroChildQ8, Math.min(10 * kg, 1000)); assert.equal(d.metroChildQ6, Math.min(7.5 * kg, 1000));
    assert.ok(d.metroChildQ8 <= 1000 && d.metroChildQ6 <= 1000);
  }
  assert.match(antibioticPlan({ setting: 'intracranial', age: 'child', weightKg: 20, allergy: 'none' }).text, /200 mg every 8 hours or 150 mg every 6 hours/);
  assert.match(antibioticPlan({ setting: 'intracranial', age: 'child', weightKg: 150, allergy: 'none' }).text, /1000 mg every 8 hours or 1000 mg every 6 hours/);
});

test('R3-4: vancomycin has ceilings at every weight, 3 to 200 kg', () => {
  const C = ADULT_CEILING;
  assert.equal(C.vancChildPerDose, 900); assert.equal(C.vancAdultPerDose, 3000); assert.equal(C.vancAdultPerDay, 4500);
  for (let kg = 3; kg <= 200; kg++) {
    const d: any = childDoses(kg);
    assert.ok(d.vancChild <= 900 && d.vancAdultHi <= 3000 && d.vancAdultLo <= 3000, String(kg));
  }
  assert.match(antibioticPlan({ setting: 'intracranial', age: 'child', weightKg: 100, allergy: 'none' }).text, /vancomycin\*\* 15 mg\/kg = 900 mg IV every 6 hours \(never above 900 mg per dose\)/);
  const adult = antibioticPlan({ setting: 'intracranial', age: 'adult', weightKg: 150, allergy: 'none' }).text;
  assert.match(adult, /2250 mg to 3000 mg IV every 8 to 12 hours/);
  assert.match(adult, /above 4,500 mg a day, agree the dose with pharmacy first/);
  const iv = text(byId.get('sinus-ivabx'));
  assert.match(iv, /single dose not above 3,000 mg; above 4,500 mg a day agree with pharmacy first/);
  assert.match(iv, /not above 900 mg per dose/);
});

test('R3-5: ABRS brain sign names vomiting and photophobia; negative counts are incomplete; vomiting link hits the child row', () => {
  const abrs = calcs['sinus-abrs'];
  assert.ok(abrs);
  const r = abrsCheck({ danger: ['brain'] });
  assert.match(r.text, /vomiting, photophobia/);
  assert.equal(abrsCheck({ daysIll: -3 }).verdict, 'incomplete');
  assert.equal(abrsCheck({ daysIll: 5, fever39: true, daysPurulentOrPain: -1 }).verdict, 'incomplete');
  assert.equal(abrsCheck({ daysIll: Number.NaN }).verdict, 'incomplete');
  assert.match(text(byId.get('sinus-child')), /ceftriaxone\]\(#\/drug\/ceftriaxone\/acute sinusitis child\)/);
  const rows = (additions.find((a: any) => a.drugId === 'ceftriaxone') as any).dosing.map((d: any) => d.indication.toLowerCase());
  const hit = rows.filter((x: string) => ['acute', 'sinusitis', 'child'].every((w) => x.includes(w)));
  assert.equal(hit.length, 1);
  assert.match(hit[0], /child/);
});
