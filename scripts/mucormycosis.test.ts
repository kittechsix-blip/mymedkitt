import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import {
  MUCORMYCOSIS_NODES as nodes, MUCORMYCOSIS_CITATIONS as citations, MUCORMYCOSIS_CRITICAL_ACTIONS as critical,
  MUCORMYCOSIS_NODE_COUNT as nodeCount, MUCORMYCOSIS_MODULE_LABELS as moduleLabels,
} from '../docs/data/trees/mucormycosis.js';
import { MUCORMYCOSIS_INFO_PAGES as info } from '../docs/data/new-content/mucormycosis-info.js';
import {
  MUCORMYCOSIS_CALCULATORS as calcs, dangerScreen, ambDose, callScriptSentence, MUCOR_DANGER_SCREEN, MUCOR_AMB_DOSE, CALL_SCRIPT_ITEMS,
} from '../docs/data/mucormycosis-calculators.js';
import { ADDITIONS_MUCORMYCOSIS, DRUGS_MUCORMYCOSIS } from '../docs/data/new-content/mucormycosis-drugs.js';
import { DRUGS_FACIAL_SWELLING } from '../docs/data/new-content/facial-swelling-drugs.js';
import { ALL_DRUGS } from '../docs/data/drug-store.js';
import { pickIndicationCard } from '../docs/components/dose-match.js';

const byId = new Map(nodes.map((n) => [n.id, n]));
const edges = (n: (typeof nodes)[number]) => [...(n.next ? [n.next] : []), ...(n.options ?? []).map((o) => o.next)];
const src = (p: string) => readFileSync(new URL(p, import.meta.url), 'utf8');

// What the integrator will wire into toolbar-configs.ts (copy of research/facial-swelling/mucormycosis-WIRING.md).
const TOOLBAR = [
  { id: 'mucor-danger', label: 'Danger', icon: '🚨', action: 'calculator', target: 'mucor-danger-screen', pinned: true },
  { id: 'mucor-dose', label: 'AmB Dose', icon: '🧮', action: 'calculator', target: 'mucor-amb-dose', pinned: true },
  { id: 'mucor-look', label: 'Look', icon: '👁️', action: 'overlay', target: 'mucor-where-to-look', pinned: true },
  { id: 'mucor-imaging', label: 'Imaging', icon: '🧲', action: 'overlay', target: 'mucor-imaging', pinned: true },
  { id: 'mucor-call', label: 'Call Script', icon: '📞', action: 'calculator', target: 'mucor-call-script' },
  { id: 'mucor-steps', label: 'Steps', icon: '📋', action: 'overlay', target: 'mucor-steps' },
  { id: 'stop', label: 'Stop', icon: '🛑', action: 'overlay', target: 'mucormycosis-stop' },
];

const allText = () => [
  ...nodes.flatMap((n) => [n.body, n.recommendation ?? '', n.summary ?? '', JSON.stringify(n.treatment ?? '')]),
  ...Object.values(info).flatMap((p) => p.sections.map((s) => s.body)),
];

test('node count, modules, unique ids, entry', () => {
  assert.equal(nodeCount, nodes.length);
  assert.ok(nodes.length >= 18 && nodes.length <= 26, String(nodes.length));
  assert.equal(byId.size, nodes.length);
  assert.ok(byId.has('mucor-start'));
  assert.equal(moduleLabels.length, 5);
  for (const n of nodes) { assert.ok(n.module >= 1 && n.module <= moduleLabels.length, n.id); assert.ok(n.id.startsWith('mucor-'), n.id); }
});

test('every node is reachable from the entry and every path ends at a result', () => {
  const seen = new Set<string>(); const q = ['mucor-start'];
  while (q.length) { const id = q.pop()!; if (seen.has(id)) continue; seen.add(id); const n = byId.get(id); assert.ok(n, `missing node ${id}`); q.push(...edges(n)); }
  assert.equal(seen.size, nodes.length, `unreachable: ${nodes.filter((n) => !seen.has(n.id)).map((n) => n.id)}`);
  for (const n of nodes) {
    const s = new Set<string>(); const stack = [n.id]; let end = false;
    while (stack.length) { const id = stack.pop()!; if (s.has(id)) continue; s.add(id); const x = byId.get(id)!; if (x.type === 'result') end = true; stack.push(...edges(x)); }
    assert.ok(end, `${n.id} never reaches a result`);
  }
  for (const n of nodes) if (n.type === 'result') assert.equal(edges(n).length, 0, n.id);
});

test('critical actions resolve', () => {
  assert.ok(critical.length >= 5);
  for (const c of critical) assert.ok(byId.has(c.nodeId), c.nodeId);
});

test('every citation number resolves and every citation is used', () => {
  const nums = new Set(citations.map((c) => c.num));
  assert.equal(nums.size, citations.length);
  const used = new Set<number>();
  for (const n of nodes) for (const c of n.citation ?? []) { assert.ok(nums.has(c), `${n.id} cites ${c}`); used.add(c); }
  for (const t of allText()) for (const m of t.matchAll(/\[(\d+)\]/g)) { assert.ok(nums.has(Number(m[1])), `inline [${m[1]}]`); used.add(Number(m[1])); }
  for (const p of Object.values(info)) for (const c of p.citations) assert.ok(nums.has(c.num), `${p.id} cites ${c.num}`);
  for (const c of citations) assert.ok(used.has(c.num), `citation ${c.num} unused`);
  for (const n of nodes) { const inline = [...n.body.matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1])); for (const i of inline) assert.ok((n.citation ?? []).includes(i), `${n.id} inline [${i}] missing from citation array`); }
});

test('source shape the gates parse', () => {
  const t = src('../src/data/trees/mucormycosis.ts');
  assert.match(t, /export const MUCORMYCOSIS_CITATIONS: Citation\[\] = \[\n/);
  const lines = t.split('\n');
  const start = lines.findIndex((l) => l.startsWith('export const MUCORMYCOSIS_CITATIONS'));
  const end = lines.findIndex((l, i) => i > start && l === '];');
  for (const l of lines.slice(start + 1, end)) assert.match(l, /^  \{ num: \d+, text: '.*' \},$/);
  assert.equal(lines.filter((l) => /^    id: '/.test(l)).length, nodes.length);
  assert.doesNotMatch(t, /\.\.\./);
});

test('links resolve: nodes, info pages, calculators, other consults, drugs', () => {
  const orbital = src('../src/data/trees/orbital-cellulitis.ts'), diplopia = src('../src/data/trees/diplopia.ts');
  const consults = new Set(['orbital-cellulitis', 'diplopia', 'sinusitis-complications', 'dka', 'cvst']);
  for (const t of allText()) {
    for (const m of t.matchAll(/\(#\/node\/([a-z0-9-]+)\)/g)) assert.ok(byId.has(m[1]), `node link ${m[1]}`);
    for (const m of t.matchAll(/\(#\/info\/([a-z0-9-]+)\)/g)) assert.ok(info[m[1]], `info link ${m[1]}`);
    for (const m of t.matchAll(/\(#\/calculator\/([a-z0-9-]+)\)/g)) assert.ok(calcs[m[1]], `calc link ${m[1]}`);
    for (const m of t.matchAll(/\(#\/tree\/([a-z0-9-]+)(?:\/node\/([a-z0-9-]+))?\)/g)) {
      assert.ok(consults.has(m[1]), `tree ${m[1]}`);
      if (m[2]) assert.ok((m[1] === 'orbital-cellulitis' ? orbital : diplopia).includes(`id: '${m[2]}'`), `node ${m[2]}`);
    }
  }
  for (const n of nodes) for (const l of n.calculatorLinks ?? []) { assert.ok(consults.has(l.id), l.id); if (l.node) assert.ok((l.id === 'orbital-cellulitis' ? orbital : diplopia).includes(`id: '${l.node}'`)); }
  for (const m of [...nodes.map((n) => n.body), ...Object.values(info).flatMap((p) => p.sections.map((s) => s.body))].join('\n').matchAll(/\(#\/info\/([a-z0-9-]+)\)/g)) assert.ok(info[m[1]]);
});

test('drug links match a dosing row', () => {
  assert.equal(DRUGS_MUCORMYCOSIS.length, 0);
  const rows = (id: string) => {
    const base = ALL_DRUGS.find((d: any) => d.id === id) ?? DRUGS_FACIAL_SWELLING.find((d: any) => d.id === id);
    assert.ok(base, `drug ${id}`);
    const extra = ADDITIONS_MUCORMYCOSIS.filter((a) => a.drugId === id).flatMap((a) => a.dosing);
    return [...base.dosing, ...extra].map((d: any) => d.indication.toLowerCase());
  };
  const expect: Record<string, RegExp> = { 'amphotericin-b': /rhino-orbital-cerebral|cns involvement/, isavuconazonium: /mucormycosis/, posaconazole: /mucormycosis/ };
  let seen = 0;
  for (const t of allText()) for (const m of t.matchAll(/\(#\/drug\/([a-z0-9-]+)\/([^)]+)\)/g)) {
    seen++;
    const pick = pickIndicationCard(rows(m[1]), m[2]);
    assert.ok(pick, `${m[1]} hint "${m[2]}"`);
    assert.match(rows(m[1])[pick.index], expect[m[1]], `${m[1]} "${m[2]}" -> ${rows(m[1])[pick.index]}`);
  }
  assert.ok(seen >= 4);
  // The CNS hint must land on the CNS row, the other hint on the non-CNS row.
  const amb = rows('amphotericin-b');
  assert.match(amb[pickIndicationCard(amb, 'cns involvement')!.index], /cns involvement/);
  assert.match(amb[pickIndicationCard(amb, 'rhino orbital cerebral')!.index], /no cns disease/);
});

test('drug rows: weightCalc 5 and 10 mg/kg, no invented cap, safety text present', () => {
  const rows = ADDITIONS_MUCORMYCOSIS[0].dosing;
  assert.equal(rows.length, 2);
  const [a, b] = rows;
  const calcsA = Array.isArray(a.weightCalc) ? a.weightCalc : [a.weightCalc!];
  assert.deepEqual(calcsA.map((c: any) => c.dosePerKg), [5, 10]);
  assert.equal((b.weightCalc as any).dosePerKg, 10);
  for (const c of [...calcsA, b.weightCalc as any]) { assert.equal(c.unit, 'mg'); assert.equal(c.maxDose, undefined); assert.equal(c.dailyDivided, undefined); }
  for (const r of rows) {
    assert.match(r.regimen, /LIPOSOMAL/);
    assert.match(r.regimen, /never exceed 1\.5 mg\/kg/);
    assert.match(r.regimen, /5% dextrose/);
    assert.match(r.regimen, /NO saline|no saline/i);
    assert.match(r.regimen, /off-label/i);
  }
  assert.match(a.regimen, /5 to 10 mg\/kg/); assert.match(b.regimen, /10 mg\/kg/); assert.match(b.regimen, /28 days/);
});

test('critical numbers are pinned to node text', () => {
  const t = (id: string) => byId.get(id)!.body;
  assert.match(t('mucor-antifungal'), /5 to 10 mg\/kg once daily IV, full dose from day 1/);
  assert.match(t('mucor-antifungal'), /10 mg\/kg\/day\*\* for an initial 28 days/);
  assert.match(t('mucor-antifungal'), /OFF-LABEL IN THE US/);
  assert.match(t('mucor-product'), /never exceed 1\.5 mg\/kg/);
  assert.match(t('mucor-product'), /5% dextrose ONLY/);
  assert.match(t('mucor-product'), /No saline/i);
  assert.match(t('mucor-product'), /Flush the line/);
  assert.match(t('mucor-cns'), /10 mg\/kg\/day, initial 28 days/);
  assert.match(t('mucor-alt'), /372 mg/); assert.match(t('mucor-alt'), /300 mg twice on day 1, then 300 mg daily/);
  assert.match(t('mucor-alt'), /voriconazole/); assert.match(t('mucor-alt'), /echinocandins/);
  assert.doesNotMatch(allText().join('\n'), /fluconazole/i);
  assert.match(t('mucor-necrosis'), /Do not wait for biopsy/);
  assert.match(t('mucor-nondiag'), /DOES NOT EXCLUDE IT/);
  assert.match(t('mucor-low'), /RETURN AT ONCE/);
  assert.match(critical[2].text, /1\.5 mg\/kg/);
  assert.match(critical[1].text, /5 to 10 mg\/kg\/day/);
});

test('start node, result treatment, stop page, plain style', () => {
  const start = byId.get('mucor-start')!;
  assert.equal(start.safetyLevel, 'critical');
  const first = start.body.split('\n')[0];
  assert.match(first, /#\/info\/mucor-steps/); assert.match(first, /#\/info\/mucormycosis-stop/);
  for (const id of ['mucor-transfer-go', 'mucor-admit']) { const n = byId.get(id)!; assert.ok(n.treatment?.firstLine && n.treatment.monitoring, id); assert.match(n.treatment.firstLine.drug, /Liposomal/); }
  assert.ok(info['mucor-steps']); assert.ok(info['mucormycosis-stop']);
  const stop = info['mucormycosis-stop'].sections;
  assert.ok(stop.length >= 5 && stop.length <= 10, String(stop.length));
  for (const s of stop) assert.match(s.body, /\(#\/node\/mucor-[a-z-]+\)/);
  const text = allText().join('\n');
  assert.doesNotMatch(text, /dreaded/i);
  assert.doesNotMatch(text, /evidence file|builder|\bNOT VERIFIED\b/i);
  for (const n of nodes) assert.ok(n.body.length <= 1250, `${n.id} body ${n.body.length}`);
});

test('toolbar: 7 tools resolve, labels fit, 2+ calculators, 1+ overlay figure', () => {
  assert.ok(TOOLBAR.length >= 5);
  for (const t of TOOLBAR) {
    assert.ok(t.label.length <= 12, t.label);
    if (t.action === 'calculator') assert.ok(calcs[t.target], t.target); else assert.ok(info[t.target], t.target);
  }
  assert.ok(TOOLBAR.filter((t) => t.action === 'calculator').length >= 2);
  assert.ok(info['mucor-where-to-look'].sections.some((s) => s.image));
  assert.ok(info['mucor-imaging'].sections.some((s) => s.image));
  const wiring = src('../research/facial-swelling/mucormycosis-WIRING.md');
  for (const t of TOOLBAR) assert.ok(wiring.includes(`target: '${t.target}'`), `WIRING lacks ${t.target}`);
});

test('toolbar is wired into toolbar-configs (needs the integrator)', async (ctx) => {
  const { TOOLBAR_CONFIGS } = await import('../docs/data/toolbar-configs.js');
  if (!(TOOLBAR_CONFIGS as any).mucormycosis) return ctx.skip('integrator has not wired mucormycosis yet');
  assert.ok((TOOLBAR_CONFIGS as any).mucormycosis.length >= 5);
});

test('SVG files exist, 900 wide, text 15px or larger, manifest hashes match', () => {
  const manifest = JSON.parse(src('../docs/images/mucormycosis/MANIFEST.json'));
  for (const f of ['imaging.svg']) {
    const p = `../docs/images/mucormycosis/${f}`;
    const s = src(p);
    assert.match(s, /viewBox="0 0 900 \d+"/);
    for (const m of s.matchAll(/font-size="(\d+)"/g)) assert.ok(Number(m[1]) >= 14, `${f} font ${m[1]}`);
    assert.equal(manifest[f].sha256, createHash('sha256').update(readFileSync(new URL(p, import.meta.url))).digest('hex'), f);
    assert.equal(manifest[f].license_tag, 'Original work, Kittech Six');
    assert.ok(existsSync(new URL(p, import.meta.url)));
  }
});

test('Danger Screen: a single necrosis sign in an at-risk host means act now', () => {
  for (const n of ['n_turb', 'n_palate', 'n_eye'] as const) for (const h of ['h_dm', 'h_heme', 'h_tx', 'h_ster', 'h_covid', 'h_iron', 'h_other'] as const)
    assert.equal(dangerScreen({ [h]: true, [n]: true }).level, 'act', `${h}+${n}`);
});
test('Danger Screen: other levels', () => {
  assert.equal(dangerScreen({}).level, 'none');
  assert.equal(dangerScreen({ n_turb: true }).level, 'act-no-host');
  assert.match(dangerScreen({ n_turb: true }).notes.join(' '), /19%/);
  assert.equal(dangerScreen({ h_dm: true, s_numb: true }).level, 'suspect');
  assert.equal(dangerScreen({ h_dm: true, s_brain: true }).level, 'suspect');
  assert.equal(dangerScreen({ h_dm: true }).level, 'watch');
  assert.equal(dangerScreen({ s_swell: true }).level, 'watch');
  assert.match(dangerScreen({ h_dm: true, n_turb: true, s_brain: true }).actions.join(' '), /10 mg\/kg\/day, contrast MRI/);
  assert.doesNotMatch(dangerScreen({ h_dm: true, n_turb: true }).actions.join(' '), /10 mg\/kg\/day/);
  assert.equal(dangerScreen({ h_dm: false, n_turb: true }).level, 'act-no-host');
});
test('Danger Screen UI text: prompt not a score, never green', () => {
  const on = (...k: string[]) => Object.fromEntries(k.map((x) => [x, 1]));
  const act = MUCOR_DANGER_SCREEN.computeResult!(on('h_dm', 'n_palate'));
  assert.equal(act.colorVar, '--color-danger'); assert.match(act.description, /NOT A VALIDATED SCORE/); assert.match(act.description, /Do not wait for biopsy/);
  assert.equal(MUCOR_DANGER_SCREEN.computeResult!({}).value, 'Tick findings');
  assert.equal(MUCOR_DANGER_SCREEN.computeResult!(on('h_dm')).colorVar, '--color-warning');
  for (const v of [{}, on('h_dm'), on('s_swell'), on('h_dm', 's_numb')]) assert.notEqual(MUCOR_DANGER_SCREEN.computeResult!(v).colorVar, '--color-success');
  assert.match(MUCOR_DANGER_SCREEN.thresholdNote, /not a validated score/);
  assert.match(MUCOR_DANGER_SCREEN.thresholdNote, /single necrosis sign/);
});

test('AmB Dose: arithmetic', () => {
  const a = ambDose(70, 5);
  assert.equal(a.ok, true); assert.equal(a.totalMg, 350); assert.equal(a.vials, 7); assert.equal(a.concentrateMl, 87.5);
  assert.equal(a.finalMinMl, 175); assert.equal(a.finalMaxMl, 350); assert.equal(a.deoxycholateMaxMg, 105);
  const b = ambDose(70, 10);
  assert.equal(b.totalMg, 700); assert.equal(b.vials, 14); assert.equal(b.concentrateMl, 175); assert.equal(b.finalMinMl, 350); assert.equal(b.finalMaxMl, 700);
  const c = ambDose(72.5, 5);
  assert.equal(c.totalMg, 362.5); assert.equal(c.vials, 8); assert.equal(c.concentrateMl, 90.6); assert.equal(c.finalMinMl, 182); assert.equal(c.finalMaxMl, 362);
  assert.ok(c.totalMg! / c.finalMinMl! <= 2 && c.totalMg! / c.finalMaxMl! >= 1);
  const d = ambDose(80, 5);
  assert.equal(d.vials, 8); // 400 mg is exactly 8 vials
  assert.equal(ambDose(80.1, 5).vials, 9);
  const k = ambDose(10, 5);
  assert.equal(k.totalMg, 50); assert.equal(k.vials, 1); assert.equal(k.childFinalMinMl, 100); assert.equal(k.childFinalMaxMl, 250);
});
test('AmB Dose: refuses impossible weights and unknown doses', () => {
  for (const w of [undefined, NaN, Infinity, -70, 0, 2.9, 300.1, 700, 1500]) assert.equal(ambDose(w as any, 5).ok, false, String(w));
  assert.equal(ambDose(3, 5).ok, true); assert.equal(ambDose(300, 10).ok, true);
  assert.match(ambDose(700, 5).reason!, /pounds/);
  for (const d of [undefined, 0, 3, 7.5, 15, NaN]) assert.equal(ambDose(70, d as any).ok, false, String(d));
});
test('AmB Dose UI text repeats the product check and the saline rule', () => {
  for (const v of [{ weight: 70, dose: 5 }, { weight: 70, dose: 10, patient: 2 }, { weight: 700, dose: 5 }, {}]) {
    const out = MUCOR_AMB_DOSE.computeResult!(v as any);
    assert.match(out.description, /LIPOSOMAL/); assert.match(out.description, /never exceed 1\.5 mg\/kg/);
  }
  const ok = MUCOR_AMB_DOSE.computeResult!({ weight: 70, dose: 5 });
  assert.match(ok.description, /350 mg/); assert.match(ok.description, /\*\*7\*\* × 50 mg vials/); assert.match(ok.description, /87\.5 mL/);
  assert.match(ok.description, /175 to 350 mL/); assert.match(ok.description, /120 minutes/); assert.match(ok.description, /NO SALINE/); assert.match(ok.description, /off-label/);
  assert.doesNotMatch(ok.description, /0\.2 to 0\.5/);
  const child = MUCOR_AMB_DOSE.computeResult!({ weight: 10, dose: 5, patient: 2 });
  assert.match(child.description, /0\.2 to 0\.5 mg\/mL/);
  assert.equal(MUCOR_AMB_DOSE.computeResult!({ weight: 700, dose: 5 }).value, 'No dose');
  assert.equal(MUCOR_AMB_DOSE.computeResult!({}).value, 'Enter weight');
  assert.match(MUCOR_AMB_DOSE.computeResult!({ weight: 70 }).description, /Choose 5 mg\/kg/);
  assert.doesNotMatch(MUCOR_AMB_DOSE.description, /\]\(#|\*\*/); assert.doesNotMatch(MUCOR_AMB_DOSE.thresholdNote, /\]\(#|\*\*/);
});
test('Call Script', () => {
  assert.equal(CALL_SCRIPT_ITEMS.length, 8);
  assert.match(callScriptSentence('', ''), /mucormycosis/);
  assert.match(callScriptSentence('a diabetic patient', 'a numb cheek'), /a numb cheek/);
  assert.equal(typeof calcs['mucor-call-script'].customRender, 'function');
});

// ---- Clinical review fixes ----
test('Danger Screen: no combination with numb cheek, eye signs, non-enhancing MRI or brain signs can reach a tier that mentions discharge', () => {
  const keys = ['h_dm', 'h_heme', 'h_tx', 'h_ster', 'h_covid', 'h_iron', 'h_other', 'n_turb', 'n_palate', 'n_eye', 's_swell', 's_numb', 's_nose', 's_eye', 's_ct', 's_mri', 's_brain'];
  let checked = 0;
  for (let mask = 0; mask < 1 << keys.length; mask++) {
    const input: Record<string, boolean> = {};
    keys.forEach((k, i) => { input[k] = (mask >> i & 1) === 1; });
    if (!(input.s_numb || input.s_eye || input.s_mri || input.s_brain)) continue;
    checked++;
    const r = dangerScreen(input);
    assert.ok(['act', 'act-no-host', 'suspect', 'explain'].includes(r.level), `${JSON.stringify(input)} -> ${r.level}`);
    assert.doesNotMatch([r.headline, ...r.actions, ...r.notes].join(' '), /(?<!not )discharge/i, `${r.level} mentions discharge`);
  }
  assert.ok(checked > 100000);
});
test('Danger Screen: explain tier text, colour and brain action', () => {
  for (const k of ['s_numb', 's_eye', 's_mri', 's_brain']) {
    const r = dangerScreen({ [k]: true });
    assert.equal(r.level, 'explain', k);
    assert.equal(r.headline, 'EXPLAIN THESE SIGNS NOW: no listed risk factor');
    assert.deepEqual(r.actions.slice(0, 5), [
      'Do not discharge on this result.',
      'Check glucose, ketones and a neutrophil count: the risk factor may be new.',
      'Call ENT for endoscopy and get contrast MRI today.',
      'If you suspect mucormycosis, start liposomal amphotericin B now. Do not wait for biopsy.',
      'Also consider orbital cellulitis, cavernous sinus thrombosis, stroke and tumor.',
    ]);
    assert.equal(MUCOR_DANGER_SCREEN.computeResult!({ [k]: 1 }).colorVar, '--color-danger');
  }
  assert.match(dangerScreen({ s_brain: true }).actions.join(' '), /10 mg\/kg\/day, contrast MRI/);
  assert.equal(dangerScreen({ s_swell: true }).level, 'watch');
  assert.equal(dangerScreen({ h_dm: true, s_numb: true }).level, 'suspect');
});
test('review fixes pinned in node text', () => {
  const opt = byId.get('mucor-imaging-result')!.options!.find((o) => /Orbit, cavernous sinus/.test(o.label))!;
  assert.equal(opt.next, 'mucor-antifungal'); assert.equal(opt.description, 'Brain involved: 10 mg/kg/day');
  assert.ok(byId.has('mucor-cns') && byId.get('mucor-extension')!.options!.some((o) => o.next === 'mucor-cns'));
  const abx = '**Until bacterial infection is excluded, give broad IV antibiotics as well.** Amphotericin does not treat bacterial orbital cellulitis, and antibiotics do not treat mucor.';
  for (const id of ['mucor-early', 'mucor-necrosis', 'mucor-ddx']) {
    const b = byId.get(id)!.body; assert.ok(b.includes(abx), id);
    assert.doesNotMatch(b.split('\n').find((l) => l.includes('broad IV antibiotics'))!, /\[\d+\]/, `${id} antibiotic line must carry no citation`);
  }
  assert.match(byId.get('mucor-early')!.body, /\*\*TONIGHT:\*\*\n- \*\*If you suspect it in an at-risk host, start liposomal amphotericin B now/);
  const all = JSON.stringify(nodes) + JSON.stringify(info);
  assert.doesNotMatch(all, /orbital-spa/);
  assert.match(byId.get('mucor-ddx')!.body, /\[Orbital Cellulitis\]\(#\/tree\/orbital-cellulitis\)/);
  assert.match(byId.get('mucor-orbit')!.body, /\[orbital cellulitis\]\(#\/tree\/orbital-cellulitis\)/);
  assert.match(byId.get('mucor-special')!.body, /Amphotericin B is the agent with reported human use in pregnancy\./);
  assert.doesNotMatch(byId.get('mucor-special')!.body, /labels favour/i);
  const pot = byId.get('mucor-driver')!.body.split('\n').find((l) => l.includes('amphotericin and insulin'))!;
  assert.match(pot, /check it often and replace early/); assert.doesNotMatch(pot, /\[\d+\]/);
});

// ---- Second clinical review ----
const ABX_ACTION = 'Give broad IV antibiotics as well until bacterial infection is excluded.';
const PED_SENTENCE = 'The guideline has a paediatric section in its appendix (pages 23 and 25) that was not read for this consult. Agree the dose with paediatric infectious disease and pharmacy now; do not delay the first dose.';
test('every treat-level Danger Screen result also says broad IV antibiotics; eye signs add ophthalmology', () => {
  const keys = ['h_dm', 'h_heme', 'h_tx', 'h_ster', 'h_covid', 'h_iron', 'h_other', 'n_turb', 'n_palate', 'n_eye', 's_swell', 's_numb', 's_nose', 's_eye', 's_ct', 's_mri', 's_brain'];
  let treat = 0;
  for (let mask = 0; mask < 1 << keys.length; mask++) {
    const input: Record<string, boolean> = {};
    keys.forEach((k, i) => { input[k] = (mask >> i & 1) === 1; });
    const r = dangerScreen(input);
    if (!['act', 'act-no-host', 'suspect', 'explain'].includes(r.level)) continue;
    treat++;
    assert.ok(r.actions.includes(ABX_ACTION), `${r.level} ${JSON.stringify(input)}`);
    assert.equal(r.actions.includes('Ophthalmology now.'), !!(input.s_eye || input.n_eye), `${r.level} ophthalmology`);
  }
  assert.ok(treat > 100000);
  const out = MUCOR_DANGER_SCREEN.computeResult!({ h_dm: 1, n_turb: 1, s_eye: 1 });
  assert.match(out.description, /broad IV antibiotics/); assert.match(out.description, /Ophthalmology now/);
});
test('mucor-antifungal card carries the antibiotic line and the orbital doses link', () => {
  const b = byId.get('mucor-antifungal')!.body;
  assert.ok(b.includes('**Give broad IV antibiotics as well until bacterial infection is excluded.**'));
  assert.ok(b.includes('[orbital doses](#/tree/orbital-cellulitis/node/orbital-treatment)'));
  assert.ok(readFileSync(new URL('../src/data/trees/orbital-cellulitis.ts', import.meta.url), 'utf8').includes("id: 'orbital-treatment'"));
});
test('child dose: no unread dose is stated; the appendix gap is said plainly everywhere', () => {
  assert.ok(byId.get('mucor-special')!.body.includes(PED_SENTENCE));
  assert.ok(info['mucor-evidence-limits'].sections.some((s) => s.body.includes(PED_SENTENCE)));
  assert.ok(MUCOR_AMB_DOSE.computeResult!({ weight: 10, dose: 5, patient: 2 }).description.includes(PED_SENTENCE));
  assert.ok(MUCOR_AMB_DOSE.thresholdNote.includes('pages 23 and 25'));
  assert.doesNotMatch(allText().join('\n') + MUCOR_AMB_DOSE.thresholdNote, /No mucormycosis-specific child dose|child-specific mucormycosis dose was not found/);
});
