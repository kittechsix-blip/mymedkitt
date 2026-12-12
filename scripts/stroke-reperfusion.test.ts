import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  reperfusion, renderReperfusion, STROKE_REPERFUSION_CALCULATOR as calc, STROKE_RX_REFERENCES,
  TIME, DEFICIT, MRS, AGE, NCCT, VESSEL, PC, ADV, ABS, REL, EVT_ACCESS,
  type ReperfusionInput,
} from '../src/data/stroke-reperfusion.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** A fully answered, IVT-eligible, 0-4.5 h, ICA/M1 baseline. Each test overrides what it varies. */
const base: ReperfusionInput = {
  time: TIME.w0to45, deficit: DEFICIT.disabling, nihss: 8, mrs: MRS.m01, ageGroup: AGE.under80, ncct: NCCT.aspects610,
  vessel: VESSEL.icaM1, pcAspects: PC.na, advanced: ADV.notDone, absCI: ABS.clear, relCI: REL.none, evtAccess: EVT_ACCESS.yes,
};
const run = (o: ReperfusionInput) => reperfusion({ ...base, ...o });

// ---------------------------------------------------------------- IVT

test('IVT 0-4.5 h, disabling at NIHSS 2, no absolute contraindication: ELIGIBLE COR 1, NCCT only', () => {
  const r = run({ nihss: 2, vessel: VESSEL.noLvo }).ivt;
  assert.equal(r.status, 'ELIGIBLE');
  assert.match(r.cor, /COR 1/);
  assert.match(r.reason, /NIHSS number does not decide/);
  assert.match(r.reason, /0\.25 mg\/kg \(maximum 25 mg\)/);
  assert.match(r.reason, /185\/110/);
  assert.match(r.imaging, /Non-contrast CT only/);
});
test('IVT 0-4.5 h with a relative contraindication: CONSIDER, individualized', () => {
  const r = run({ relCI: REL.present }).ivt;
  assert.equal(r.status, 'CONSIDER');
  assert.match(r.reason, /Individualize/);
});
test('IVT absolute contraindication, hemorrhage and clear hypodensity: NOT ELIGIBLE', () => {
  assert.equal(run({ absCI: ABS.present }).ivt.status, 'NOT ELIGIBLE');
  assert.equal(run({ ncct: NCCT.ich }).ivt.status, 'NOT ELIGIBLE');
  assert.equal(run({ ncct: NCCT.hypodensity }).ivt.status, 'NOT ELIGIBLE');
  assert.match(run({ absCI: ABS.present }).ivt.cor, /Table 8 absolute/);
});
test('IVT mild non-disabling deficit: NOT ELIGIBLE, COR 3 No Benefit, at both minor bands', () => {
  for (const d of [DEFICIT.minor03, DEFICIT.minor45]) {
    const r = run({ deficit: d }).ivt;
    assert.equal(r.status, 'NOT ELIGIBLE');
    assert.match(r.cor, /COR 3: No Benefit/);
  }
});
test('IVT 0-4.5 h, ASPECTS 3-5 is CONSIDER and ASPECTS 0-2 goes to neuro review (extensive early change)', () => {
  assert.equal(run({ ncct: NCCT.aspects35 }).ivt.status, 'CONSIDER');
  assert.equal(run({ ncct: NCCT.aspects02 }).ivt.status, 'DISCUSS WITH NEURO-IR');
});
test('IVT 4.5-9 h: perfusion mismatch CONSIDER COR 2a, no mismatch NOT ELIGIBLE, not done CONSIDER pending imaging', () => {
  for (const t of [TIME.w45to6, TIME.w6to9]) {
    const yes = run({ time: t, advanced: ADV.mismatch }).ivt;
    assert.equal(yes.status, 'CONSIDER');
    assert.match(yes.cor, /COR 2a/);
    assert.equal(run({ time: t, advanced: ADV.noMismatch }).ivt.status, 'NOT ELIGIBLE');
    const pend = run({ time: t, advanced: ADV.notDone }).ivt;
    assert.equal(pend.status, 'CONSIDER');
    assert.match(pend.reason, /perfusion/);
  }
});
test('IVT wake-up or unknown onset: DWI-FLAIR mismatch and perfusion mismatch CONSIDER COR 2a, none NOT ELIGIBLE', () => {
  const flair = run({ time: TIME.unknown, advanced: ADV.dwiFlair }).ivt;
  assert.equal(flair.status, 'CONSIDER');
  assert.match(flair.cor, /COR 2a/);
  assert.match(flair.imaging, /DWI-FLAIR/);
  assert.equal(run({ time: TIME.unknown, advanced: ADV.mismatch }).ivt.status, 'CONSIDER');
  assert.equal(run({ time: TIME.unknown, advanced: ADV.noMismatch }).ivt.status, 'NOT ELIGIBLE');
  assert.equal(run({ time: TIME.unknown, advanced: ADV.notDone }).ivt.status, 'CONSIDER');
});
test('IVT 9-24 h: TNK COR 2b only for LVO with mismatch and no EVT access (TRACE-III)', () => {
  const yes = run({ time: TIME.w9to24, advanced: ADV.mismatch, evtAccess: EVT_ACCESS.no }).ivt;
  assert.equal(yes.status, 'CONSIDER');
  assert.match(yes.cor, /COR 2b/);
  assert.equal(run({ time: TIME.w9to24, advanced: ADV.mismatch, evtAccess: EVT_ACCESS.yes }).ivt.status, 'NOT ELIGIBLE');
  assert.equal(run({ time: TIME.w9to24, advanced: ADV.mismatch, evtAccess: EVT_ACCESS.no, vessel: VESSEL.noLvo }).ivt.status, 'NOT ELIGIBLE');
  assert.equal(run({ time: TIME.w9to24, advanced: ADV.notDone, evtAccess: EVT_ACCESS.no }).ivt.status, 'CONSIDER');
});
test('IVT ASPECTS 0-2 is neuro review in every window, including 6-9 h with mismatch', () => {
  assert.equal(run({ time: TIME.w6to9, advanced: ADV.mismatch, ncct: NCCT.aspects02 }).ivt.status, 'DISCUSS WITH NEURO-IR');
  assert.equal(run({ time: TIME.unknown, advanced: ADV.dwiFlair, ncct: NCCT.aspects02 }).ivt.status, 'DISCUSS WITH NEURO-IR');
});
test('IVT non-disabling outside 0-4.5 h carries the extended-window wording', () => {
  const r = run({ time: TIME.w6to9, deficit: DEFICIT.minor03 }).ivt;
  assert.equal(r.status, 'NOT ELIGIBLE');
  assert.equal(r.cor, 'No extended-window recommendation for non-disabling deficits');
  assert.equal(r.source, 'Reference 1, Sec 4.6.1 rec 8 (0-4.5 h), Sec 4.6.3');
});
test('Antiplatelet never says aspirin within 48 h while IVT or EVT is unanswered', () => {
  const r = run({ time: TIME.w0to45, deficit: DEFICIT.disabling, nihss: 0, vessel: VESSEL.icaM1, absCI: ABS.present });
  assert.equal(r.evt.status, 'INCOMPLETE');
  assert.equal(r.ivt.status, 'NOT ELIGIBLE');
  assert.match(r.apt.reason, /Applies only if IVT or EVT is not given/);
});
test('IVT over 24 h: NOT ELIGIBLE, no recommendation', () => {
  const r = run({ time: TIME.over24 }).ivt;
  assert.equal(r.status, 'NOT ELIGIBLE');
  assert.match(r.cor, /No recommendation/);
});
test('IVT with a required field unanswered is INCOMPLETE, never a verdict', () => {
  for (const k of ['time', 'deficit', 'ncct', 'absCI'] as const) {
    assert.equal(run({ [k]: 0 }).ivt.status, 'INCOMPLETE', k);
  }
  const empty = reperfusion({});
  assert.deepEqual([empty.ivt.status, empty.evt.status, empty.apt.status], ['INCOMPLETE', 'INCOMPLETE', 'INCOMPLETE']);
});

// ---------------------------------------------------------------- EVT 0-6 h

test('EVT 0-6 h ICA/M1, NIHSS 6 or more, mRS 0-1, ASPECTS 3-10: ELIGIBLE COR 1, perfusion not required', () => {
  for (const a of [NCCT.aspects610, NCCT.aspects35]) {
    const r = run({ ncct: a }).evt;
    assert.equal(r.status, 'ELIGIBLE', String(a));
    assert.match(r.cor, /COR 1/);
    assert.match(r.imaging, /Perfusion is not required/);
  }
});
test('EVT 0-6 h ASPECTS 0-2: age under 80 and mRS 0-1 CONSIDER 2a; age 80 or over neuro-IR; age missing INCOMPLETE', () => {
  const ok = run({ ncct: NCCT.aspects02 }).evt;
  assert.equal(ok.status, 'CONSIDER');
  assert.match(ok.cor, /COR 2a/);
  assert.equal(run({ ncct: NCCT.aspects02, ageGroup: AGE.over80 }).evt.status, 'DISCUSS WITH NEURO-IR');
  assert.equal(run({ ncct: NCCT.aspects02, ageGroup: AGE.none }).evt.status, 'INCOMPLETE');
});
test('EVT NIHSS edges: 6 qualifies, 5 is below every threshold, 0 means not entered', () => {
  assert.equal(run({ nihss: 6 }).evt.status, 'ELIGIBLE');
  assert.equal(run({ nihss: 5 }).evt.status, 'DISCUSS WITH NEURO-IR');
  assert.equal(run({ nihss: 0 }).evt.status, 'INCOMPLETE');
});
test('EVT 0-6 h pre-stroke mRS 2 is COR 2a, mRS 3 or more is COR 2b (ASPECTS 6 or more)', () => {
  const two = run({ mrs: MRS.m2 }).evt;
  assert.equal(two.status, 'CONSIDER');
  assert.match(two.cor, /COR 2a/);
  const three = run({ mrs: MRS.m3plus }).evt;
  assert.equal(three.status, 'CONSIDER');
  assert.match(three.cor, /COR 2b/);
  assert.equal(run({ mrs: MRS.m2, ncct: NCCT.aspects35 }).evt.status, 'DISCUSS WITH NEURO-IR');
});

// ---------------------------------------------------------------- EVT 6-24 h

test('EVT 6-24 h ICA/M1: ASPECTS 6 or more ELIGIBLE COR 1 on CT plus CTA, perfusion optional', () => {
  for (const t of [TIME.w6to9, TIME.w9to24, TIME.unknown]) {
    const r = run({ time: t }).evt;
    assert.equal(r.status, 'ELIGIBLE', String(t));
    assert.match(r.reason, /perfusion is not required/);
    assert.match(r.imaging, /optional, COR 2a/);
  }
  assert.match(run({ time: TIME.w9to24, advanced: ADV.mismatch }).evt.reason, /supports EVT \(COR 2a/);
  assert.equal(run({ time: TIME.w9to24, mrs: MRS.m2 }).evt.status, 'DISCUSS WITH NEURO-IR');
});
test('EVT 6-24 h ASPECTS 3-5: age under 80 ELIGIBLE COR 1; age 80 or over neuro-IR, CONSIDER only with perfusion mismatch', () => {
  const ok = run({ time: TIME.w9to24, ncct: NCCT.aspects35 }).evt;
  assert.equal(ok.status, 'ELIGIBLE');
  assert.match(ok.cor, /COR 1/);
  assert.equal(run({ time: TIME.w9to24, ncct: NCCT.aspects35, ageGroup: AGE.over80 }).evt.status, 'DISCUSS WITH NEURO-IR');
  assert.equal(run({ time: TIME.w9to24, ncct: NCCT.aspects35, ageGroup: AGE.over80, advanced: ADV.mismatch }).evt.status, 'DISCUSS WITH NEURO-IR');
  assert.match(run({ time: TIME.w9to24, ncct: NCCT.aspects35, ageGroup: AGE.over80, advanced: ADV.mismatch }).evt.cor, /No treatment COR for age 80 or over/);
  assert.match(ok.cor, /if no significant mass effect/);
});
test('EVT 6-24 h ASPECTS 0-2 has no recommendation: neuro-IR', () => {
  assert.equal(run({ time: TIME.w9to24, ncct: NCCT.aspects02 }).evt.status, 'DISCUSS WITH NEURO-IR');
});
test('EVT DAWN tiers are labelled as secondary reviews wherever they are named', () => {
  assert.match(STROKE_RX_REFERENCES.find((r) => r.num === 9)!.text, /secondary reviews/);
  assert.match(STROKE_RX_REFERENCES.find((r) => r.num === 22)!.text, /Secondary review/);
  assert.match(calc.thresholdNote, /secondary reviews/);
});

// ---------------------------------------------------------------- EVT other vessels

test('EVT dominant M2: CONSIDER COR 2a within 6 h with ASPECTS 6 or more and mRS 0-1; beyond 6 h neuro-IR', () => {
  const r = run({ vessel: VESSEL.domM2 }).evt;
  assert.equal(r.status, 'CONSIDER');
  assert.match(r.cor, /COR 2a/);
  assert.equal(run({ vessel: VESSEL.domM2, time: TIME.w9to24 }).evt.status, 'DISCUSS WITH NEURO-IR');
  assert.equal(run({ vessel: VESSEL.domM2, ncct: NCCT.aspects35 }).evt.status, 'DISCUSS WITH NEURO-IR');
});
test('EVT non-dominant M2 or distal vessel: NOT ELIGIBLE COR 3, with the 2026 NEJM trial flagged for neuro-IR', () => {
  const r = run({ vessel: VESSEL.distal }).evt;
  assert.equal(r.status, 'NOT ELIGIBLE');
  assert.match(r.cor, /COR 3/);
  assert.match(r.reason, /42127389/);
  assert.match(r.reason, /discuss with neuro-IR/);
});
test('EVT basilar: NIHSS 10 or more with pc-ASPECTS 6 or more ELIGIBLE COR 1; NIHSS 6-9 CONSIDER 2b; pc-ASPECTS under 6 neuro-IR', () => {
  const b = { vessel: VESSEL.basilar, pcAspects: PC.pc6plus, time: TIME.w9to24 };
  const ten = run({ ...b, nihss: 10 }).evt;
  assert.equal(ten.status, 'ELIGIBLE');
  assert.match(ten.cor, /COR 1/);
  assert.equal(run({ ...b, nihss: 9 }).evt.status, 'CONSIDER');
  assert.match(run({ ...b, nihss: 9 }).evt.cor, /COR 2b/);
  assert.equal(run({ ...b, nihss: 12, pcAspects: PC.pcUnder6 }).evt.status, 'DISCUSS WITH NEURO-IR');
  assert.equal(run({ ...b, nihss: 12, pcAspects: PC.na }).evt.status, 'INCOMPLETE');
  assert.equal(run({ ...b, nihss: 12, mrs: MRS.m2 }).evt.status, 'DISCUSS WITH NEURO-IR');
});
test('EVT no LVO, CTA not read, hemorrhage and over 24 h', () => {
  assert.equal(run({ vessel: VESSEL.noLvo }).evt.status, 'NOT ELIGIBLE');
  const none = run({ vessel: VESSEL.none }).evt;
  assert.equal(none.status, 'INCOMPLETE');
  assert.match(none.reason, /CTA/);
  assert.equal(run({ ncct: NCCT.ich }).evt.status, 'NOT ELIGIBLE');
  assert.equal(run({ time: TIME.over24 }).evt.status, 'DISCUSS WITH NEURO-IR');
  assert.equal(run({ ncct: NCCT.hypodensity }).evt.status, 'DISCUSS WITH NEURO-IR');
});
test('Bridging: an IVT-eligible EVT candidate gets the give-IVT-without-delaying-EVT line', () => {
  const r = run({});
  assert.equal(r.ivt.status, 'ELIGIBLE');
  assert.equal(r.evt.status, 'ELIGIBLE');
  assert.match(r.evt.reason, /do not delay EVT/);
  assert.match(r.ivt.reason, /do not delay EVT/);
  assert.doesNotMatch(run({ absCI: ABS.present }).evt.reason, /do not delay EVT/);
});

// ---------------------------------------------------------------- Antiplatelet

test('Antiplatelet when IVT is given: NOT ELIGIBLE now, hold 24 h and repeat imaging', () => {
  const r = run({ vessel: VESSEL.noLvo }).apt;
  assert.equal(r.status, 'NOT ELIGIBLE');
  assert.match(r.reason, /hold antiplatelets for 24 hours/);
  assert.match(r.imaging, /repeat CT or MRI at 24 h/);
});
test('Antiplatelet when EVT-eligible and not IVT-eligible: aspirin is not a substitute', () => {
  const r = run({ absCI: ABS.present }).apt;
  assert.equal(r.status, 'NOT ELIGIBLE');
  assert.match(r.reason, /not a substitute/);
});
test('Antiplatelet minor stroke NIHSS 3 or less, no IVT: DAPT 21 days, COR 1', () => {
  for (const o of [{ deficit: DEFICIT.minor03, nihss: 0 }, { deficit: DEFICIT.disabling, nihss: 3 }]) {
    const r = run({ ...o, vessel: VESSEL.noLvo, absCI: ABS.present }).apt; // disabling NIHSS 3 with IVT contraindicated
    assert.equal(r.status, 'ELIGIBLE');
    assert.match(r.cor, /COR 1/);
    assert.match(r.reason, /DAPT/);
    assert.match(r.reason, /21 days/);
    assert.match(r.reason, /clopidogrel loading dose/);
  }
});
test('Antiplatelet NIHSS 4-5 or 24-72 h: INSPIRES CONSIDER COR 2a', () => {
  const r = run({ deficit: DEFICIT.minor45, nihss: 0, vessel: VESSEL.noLvo }).apt;
  assert.equal(r.status, 'CONSIDER');
  assert.match(r.cor, /COR 2a/);
  assert.match(r.reason, /INSPIRES/);
  assert.equal(run({ deficit: DEFICIT.minor03, nihss: 2, time: TIME.over24, vessel: VESSEL.noLvo }).apt.status, 'CONSIDER');
});
test('Antiplatelet NIHSS above 5 and no reperfusion: aspirin within 48 h COR 1', () => {
  const r = run({ nihss: 9, time: TIME.over24, vessel: VESSEL.noLvo }).apt;
  assert.equal(r.status, 'ELIGIBLE');
  assert.match(r.reason, /aspirin within 48 h/);
});
test('Antiplatelet with pending IVT decision says it applies only if IVT or EVT is not given', () => {
  const r = run({ relCI: REL.present, vessel: VESSEL.noLvo, nihss: 9 }).apt;
  assert.match(r.reason, /Applies only if IVT or EVT is not given/);
});
test('Antiplatelet hemorrhage: NOT ELIGIBLE', () => {
  assert.equal(run({ ncct: NCCT.ich }).apt.status, 'NOT ELIGIBLE');
});

// ---------------------------------------------------------------- Output and definition

test('Output has three lines, each with status, COR, reason, imaging and source, plus the supports-not-replaces line', () => {
  const out = calc.computeResult({
    time: TIME.w0to45, deficit: DEFICIT.disabling, nihss: 8, mrs: MRS.m01, ageGroup: AGE.under80, ncct: NCCT.aspects610,
    vessel: VESSEL.icaM1, pcAspects: PC.na, advanced: ADV.notDone, absCI: ABS.clear, relCI: REL.none, evtAccess: EVT_ACCESS.yes,
  });
  assert.match(out.description, /\*\*IVT: ELIGIBLE\*\* \(COR 1/);
  assert.match(out.description, /\*\*EVT: ELIGIBLE\*\* \(COR 1/);
  assert.match(out.description, /\*\*ANTIPLATELET: NOT ELIGIBLE\*\*/);
  assert.equal((out.description.match(/• Imaging needed:/g) ?? []).length, 3);
  assert.equal((out.description.match(/• Source:/g) ?? []).length, 3);
  assert.match(out.description, /SUPPORTS, IT DOES NOT REPLACE, STROKE NEUROLOGY AND NEURO-IR JUDGMENT/);
  assert.equal(out.colorVar, '--color-success');
});
test('Empty form judges nothing', () => {
  const out = calc.computeResult({});
  assert.equal(out.value, 'Answer the fields');
  assert.doesNotMatch(out.description, /: ELIGIBLE\*\*/);
  assert.match(out.description, /\*\*IVT: INCOMPLETE\*\*/);
});
test('Calculator description and thresholdNote are plain text with the supports-not-replaces wording', () => {
  assert.doesNotMatch(calc.description, /\*\*|•/);
  assert.doesNotMatch(calc.thresholdNote, /\*\*|•/);
  assert.match(calc.description, /supports, and does not replace, stroke neurology and neuro-IR judgment/);
  assert.match(calc.thresholdNote, /Table 8/);
  assert.match(calc.thresholdNote, /re-check/);
  for (const f of calc.fields) assert.doesNotMatch(f.description ?? '', /\*\*/, f.name);
});
test('Field options: every select starts with the unanswered or default option and codes are unique', () => {
  for (const f of calc.fields) {
    if (f.type !== 'select') continue;
    const pts = f.selectOptions!.map((o) => o.points);
    assert.equal(new Set(pts).size, pts.length, f.name);
    assert.equal(pts[0], 0, f.name);
  }
  assert.equal(calc.fields.find((f) => f.name === 'time')!.selectOptions!.length, 7);
});
test('Sweep: no crash, always a status, and no bold inside any bullet line, over 12,000 answer combinations', () => {
  const statuses = new Set(['ELIGIBLE', 'CONSIDER', 'NOT ELIGIBLE', 'DISCUSS WITH NEURO-IR', 'INCOMPLETE']);
  let combos = 0;
  for (let time = 0; time <= 6; time++) for (let deficit = 0; deficit <= 3; deficit++) for (let ncct = 0; ncct <= 5; ncct++)
    for (let vessel = 0; vessel <= 5; vessel++) for (let advanced = 0; advanced <= 3; advanced++) for (let absCI = 0; absCI <= 2; absCI++)
      for (const nihss of [0, 4, 8, 12]) for (const mrs of [0, 1, 3]) for (const ageGroup of [0, 2]) {
        const i: ReperfusionInput = { time, deficit, ncct, vessel, advanced, absCI, nihss, mrs, ageGroup, pcAspects: vessel === 5 ? 1 : 0, relCI: deficit % 2, evtAccess: time % 2 };
        const r = reperfusion(i);
        for (const l of [r.ivt, r.evt, r.apt]) {
          assert.ok(statuses.has(l.status));
          assert.ok(l.cor && l.reason && l.imaging && l.source);
        }
        for (const line of renderReperfusion(i).description.split('\n')) {
          if (line.startsWith('•')) assert.doesNotMatch(line, /\*\*/, line);
        }
        combos++;
      }
  assert.ok(combos > 12000);
});

// ---------------------------------------------------------------- Wiring (source text and compiled docs)

test('Calculator is registered, linked from stroke-start and stroke-timing, and the tree link lines are additive', () => {
  const calcSrc = fs.readFileSync(path.join(ROOT, 'src/components/calculator.ts'), 'utf8');
  assert.match(calcSrc, /'stroke-reperfusion': STROKE_REPERFUSION_CALCULATOR/);
  const tree = fs.readFileSync(path.join(ROOT, 'src/data/trees/stroke.ts'), 'utf8');
  assert.equal((tree.match(/#\/calculator\/stroke-reperfusion/g) ?? []).length, 2);
  assert.equal((tree.match(/#\/info\/stroke-eligibility-grid/g) ?? []).length, 2);
});
test('Stroke toolbar pins Who Gets What first and the grid second', async () => {
  const { TOOLBAR_CONFIGS } = await import('../docs/data/toolbar-configs.js');
  const t = TOOLBAR_CONFIGS['stroke'];
  assert.equal(t[0].target, 'stroke-reperfusion');
  assert.equal(t[0].action, 'calculator');
  assert.equal(t[0].pinned, true);
  assert.equal(t[1].target, 'stroke-eligibility-grid');
  assert.equal(t[1].action, 'overlay');
  assert.equal(t[1].pinned, true);
  assert.equal(t[2].target, 'nihss');
});
test('Info page stroke-eligibility-grid: three Table 8 tiers, re-check flag, DAWN secondary label, cited, no bold in bullets, no unverified items', async () => {
  const { INFO_PAGES } = await import('../docs/data/info-pages.js');
  const p = INFO_PAGES['stroke-eligibility-grid'];
  assert.ok(p);
  const headings = p.sections.map((s: { heading?: string }) => s.heading ?? '');
  for (const h of ['Absolute tPA contraindications: do not give IVT', 'Relative tPA contraindications: individualize, do not auto-stop', 'Benefit generally greater than risk']) assert.ok(headings.includes(h), h);
  const all = JSON.stringify(p);
  assert.match(all, /read from an image/);
  assert.match(all, /re-check/);
  assert.match(all, /secondary reviews/);
  assert.doesNotMatch(all, /LMWH|low-molecular|GI malignancy|no upper age/i);
  for (const s of p.sections) for (const line of String(s.body).split('\n')) {
    if (line.startsWith('•')) assert.doesNotMatch(line, /\*\*/, line);
  }
  const used = new Set<number>();
  for (const m of all.matchAll(/\[(\d+)\]/g)) used.add(Number(m[1]));
  const have = new Set(p.citations.map((c: { num: number }) => c.num));
  for (const u of used) assert.ok(have.has(u), `citation ${u} missing`);
  assert.ok(p.citations.length >= 20);
});
