// Anemia calculators (2026-12-31): iron studies, Mentzer index, transfusion threshold, iron deficit.
// Pure logic is exported for tests. Inputs are ephemeral and never persisted. An empty number field reads as 0.

import type { CalculatorDefinition } from './calculator.js';

const BSG = 'Snook J, et al. British Society of Gastroenterology guidelines for the management of iron deficiency anaemia in adults. Gut. 2021;70:2030-2051. doi:10.1136/gutjnl-2021-325210';
const AGA = 'Rockey DC, et al. AGA technical review on gastrointestinal evaluation of iron deficiency anemia. Gastroenterology. 2020;159:1097-1119. doi:10.1053/j.gastro.2020.06.045';
const MERCK_IDA = 'Merck Manual Professional. Iron Deficiency Anemia. https://www.merckmanuals.com/professional/hematology-and-oncology/anemias-caused-by-deficient-erythropoiesis/iron-deficiency-anemia';
const KDIGO = 'KDIGO 2026 Clinical Practice Guideline for the Management of Anemia in Chronic Kidney Disease. Kidney Int. 2026;109(1S):S1-S99. https://kdigo.org/wp-content/uploads/2026/04/KDIGO-2026-Anemia-in-CKD-Guideline.pdf';
const HEART = 'Graham FJ, et al. Treating iron deficiency in patients with heart failure: what, why, when, how, where and who. Heart. 2024;110:1201-1207. doi:10.1136/heartjnl-2022-322030';
const MENTZER = 'Althumairi A, et al. Diagnostic test performance of the Mentzer index in evaluating Saudi children with microcytosis. Front Med. 2024;11:1361805. doi:10.3389/fmed.2024.1361805';
const AABB = 'Carson JL, et al. Red blood cell transfusion: 2023 AABB international guidelines. JAMA. 2023;330:1892-1902. doi:10.1001/jama.2023.12914';
const AABB_AMI = 'Pagano MB, et al. Red cell transfusion in acute myocardial infarction: AABB international clinical practice guidelines. Ann Intern Med. 2025;178:1469-1477. doi:10.7326/annals-25-00706';
const MINT = 'Carson JL, et al. Restrictive or liberal transfusion strategy in myocardial infarction and anemia. N Engl J Med. 2023;389:2446-2456. doi:10.1056/NEJMoa2307983';
const VILLANUEVA = 'Villanueva C, et al. Transfusion strategies for acute upper gastrointestinal bleeding. N Engl J Med. 2013;368:11-21. doi:10.1056/NEJMoa1211801';
const HEMOTION = 'Turgeon AF, et al. Liberal or restrictive transfusion strategy in patients with traumatic brain injury. N Engl J Med. 2024;391:722-735. doi:10.1056/NEJMoa2404360';
const TRAIN = 'Taccone FS, et al. Restrictive vs liberal transfusion strategy in patients with acute brain injury: the TRAIN randomized clinical trial. JAMA. 2024;332:1623-1633. doi:10.1001/jama.2024.20424';
const SAHARA = 'English SW, et al. Liberal or restrictive transfusion strategy in aneurysmal subarachnoid hemorrhage. N Engl J Med. 2025;392:1079-1088. doi:10.1056/NEJMoa2410962';
const MSD_PREG = 'MSD Manual Professional. Anemia in Pregnancy. https://www.msdmanuals.com/professional/gynecology-and-obstetrics/pregnancy-complicated-by-disease/anemia-in-pregnancy';
const GANZONI = 'Koch TA, Myers J, Goodnough LT. Intravenous iron therapy in patients with iron deficiency anemia: dosing considerations. Anemia. 2015;2015:763576. doi:10.1155/2015/763576';
const INFED = 'INFeD (iron dextran injection) prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=99bf34be-cb8a-46d1-9637-5544dc2da287';

const given = (n: number | undefined): n is number => typeof n === 'number' && Number.isFinite(n) && n > 0;
const bad = (n: number | undefined) => typeof n === 'number' && (!Number.isFinite(n) || n < 0);
const MUTED = '--color-text-muted';
const invalid = (why: string) => ({ value: '--', label: 'Check the numbers', description: why, colorVar: MUTED });

// ---------------------------------------------------------------------------
// Iron studies
// ---------------------------------------------------------------------------

export interface IronInput { ferritin?: number; iron?: number; tibc?: number; inflammation?: boolean; ckd?: boolean; hf?: boolean; }
export type IronCall = 'invalid' | 'no-values' | 'deficient' | 'treat-range' | 'possible' | 'restricted' | 'send' | 'unlikely' | 'not-shown';

/** TSAT in percent, or null if it cannot be worked out. */
export function tsat(iron?: number, tibc?: number): number | null {
  if (!given(iron) || !given(tibc) || iron > tibc) return null;
  return (iron / tibc) * 100;
}

/** yes / no / need (cannot be told without the missing value). */
export function ckdRange(ferritin: number | undefined, sat: number | null): 'yes' | 'no' | 'need' {
  if (!given(ferritin)) return 'need';
  if (ferritin >= 300) return 'no';
  if (sat === null) return 'need';
  return sat < (ferritin < 100 ? 40 : 25) ? 'yes' : 'no';
}

export function hfRange(ferritin: number | undefined, sat: number | null): 'yes' | 'no' | 'need' {
  if (!given(ferritin)) return 'need';
  if (ferritin < 100) return 'yes';
  if (ferritin >= 300) return 'no';
  if (sat === null) return 'need';
  return sat < 20 ? 'yes' : 'no';
}

export function ironCall(i: IronInput): IronCall {
  if (bad(i.ferritin) || bad(i.iron) || bad(i.tibc)) return 'invalid';
  if (given(i.iron) && given(i.tibc) && i.iron > i.tibc) return 'invalid';
  const sat = tsat(i.iron, i.tibc);
  const f = i.ferritin;
  if (!given(f)) return sat === null ? 'no-values' : 'send';
  if (f < 45) return 'deficient';
  const ckd = i.ckd ? ckdRange(f, sat) : 'no';
  const hf = i.hf ? hfRange(f, sat) : 'no';
  if (ckd === 'yes' || hf === 'yes') return 'treat-range';
  if (i.inflammation && f <= 100) return 'possible';
  if (ckd === 'need' || hf === 'need') return 'send';
  if (sat !== null && sat < 20) return 'restricted';
  if (f > 150) return 'unlikely';
  return 'not-shown';
}

/** A whole number for display that never rounds across a cut-off (19.9 must not read as 20). */
const pct = (n: number) => (Math.floor(n * 10) / 10).toFixed(1).replace(/\.0$/, '');

function ferritinLine(f: number): string {
  if (f < 15) return '• Under 15 ng/mL: fits absent iron stores (specificity 99%). (BSG 2021)';
  if (f < 30) return '• Under 30 ng/mL: fits low iron stores. (BSG 2021)';
  if (f < 45) return '• Under 45 ng/mL: fits iron deficiency (sensitivity 85%, specificity 92%). (AGA 2020)';
  if (f <= 100) return '• 45 to 100 ng/mL: can still be iron deficiency if there is inflammation. (Merck Manual)';
  if (f <= 150) return '• Over 100 ng/mL: ferritin does not show absolute iron deficiency. (BSG 2021)';
  return '• Over 150 ng/mL: absolute iron deficiency is unlikely. (BSG 2021)';
}

export const IRON_STUDIES_CALCULATOR: CalculatorDefinition = {
  id: 'anemia-iron-studies',
  title: 'Iron Studies',
  subtitle: 'Do the numbers fit iron deficiency?',
  description: 'Enter ferritin, serum iron and TIBC. Leave a box empty if it was not sent. TSAT = iron / TIBC x 100.',
  fields: [
    { name: 'ferritin', label: 'Ferritin', type: 'number', points: 0, valueIsPoints: true, unit: 'ng/mL' },
    { name: 'iron', label: 'Serum iron', type: 'number', points: 0, valueIsPoints: true, unit: 'mcg/dL' },
    { name: 'tibc', label: 'TIBC', type: 'number', points: 0, valueIsPoints: true, unit: 'mcg/dL' },
    { name: 'inflammation', label: 'Inflammation or chronic inflammatory disease', type: 'toggle', points: 1 },
    { name: 'ckd', label: 'CKD, not on hemodialysis', type: 'toggle', points: 1 },
    { name: 'hf', label: 'Heart failure', type: 'toggle', points: 1 },
  ],
  results: [],
  thresholdNote: 'After a transfusion, serum iron and TSAT can read high for 24 to 36 hours.',
  citations: [BSG, AGA, MERCK_IDA, KDIGO, HEART],
  computeResult: (v) => {
    const i: IronInput = { ferritin: v['ferritin'], iron: v['iron'], tibc: v['tibc'], inflammation: !!v['inflammation'], ckd: !!v['ckd'], hf: !!v['hf'] };
    const call = ironCall(i);
    if (call === 'invalid') return invalid('Values cannot be negative, and serum iron cannot exceed TIBC.');
    if (call === 'no-values') return { value: '--', label: 'Enter ferritin', description: 'Send ferritin, serum iron and TIBC.', colorVar: MUTED };
    const sat = tsat(i.iron, i.tibc);
    const parts: string[] = [];
    if (given(i.ferritin)) parts.push(`**FERRITIN:**\n• Result ${i.ferritin} ng/mL.\n${ferritinLine(i.ferritin)}`);
    if (sat !== null) parts.push(`**TSAT:**\n• Result ${pct(sat)}%.\n• ${sat < 20 ? 'Under 20%: iron-restricted.' : '20% or more.'} (BSG 2021)`);
    if (i.ckd) {
      const r = ckdRange(i.ferritin, sat);
      parts.push(`**CKD, NOT ON HEMODIALYSIS:**\n• ${r === 'yes' ? 'In the KDIGO range to treat with iron.' : r === 'no' ? 'Not in the KDIGO range to treat with iron.' : 'Send ferritin, iron and TIBC to tell.'}\n• Range: ferritin under 100 with TSAT under 40%, or 100 to 299 with TSAT under 25%. (KDIGO 2026)`);
    }
    if (i.hf) {
      const r = hfRange(i.ferritin, sat);
      parts.push(`**HEART FAILURE:**\n• ${r === 'yes' ? 'Fits the usual heart failure definition of iron deficiency.' : r === 'no' ? 'Does not fit the usual heart failure definition.' : 'Send ferritin, iron and TIBC to tell.'}\n• Definition: ferritin under 100, or 100 to 299 with TSAT under 20%. TSAT under 20% predicts response to IV iron better than ferritin. (Heart 2024)`);
    }
    const next: string[] = [];
    if (!given(i.ferritin)) next.push('Send ferritin.');
    else if (sat === null) next.push('Send serum iron and TIBC.');
    if (call === 'deficient' || call === 'treat-range') next.push('Find the source of iron loss and replace iron.');
    else if (call === 'possible' || call === 'restricted' || call === 'not-shown') next.push('Absolute iron deficiency is not shown by these numbers alone. Look for inflammation, CKD, heart failure and other causes.');
    else if (call === 'unlikely') next.push('Look for another cause of the anemia.');
    if (next.length) parts.push(`**NEXT:**\n${next.map((n) => `• ${n}`).join('\n')}`);
    const head: Record<string, [string, string, string]> = {
      deficient: ['Fits iron deficiency', 'Ferritin under 45 ng/mL', '--color-warning'],
      'treat-range': ['Fits iron deficiency', i.ckd && ckdRange(i.ferritin, sat) === 'yes' ? 'In the range to treat in CKD' : 'Fits the heart failure definition', '--color-warning'],
      possible: ['Iron deficiency possible', 'Ferritin up to 100 with inflammation', '--color-warning'],
      restricted: ['Iron-restricted', 'TSAT under 20%', '--color-warning'],
      send: ['Incomplete', given(i.ferritin) ? 'Send iron and TIBC' : 'Send ferritin', MUTED],
      unlikely: ['Absolute deficiency unlikely', 'Ferritin over 150 ng/mL', '--color-primary'],
      'not-shown': ['Iron deficiency not shown', 'Ferritin 45 ng/mL or more', '--color-primary'],
    };
    const [value, label, colorVar] = head[call];
    return { value, label, description: parts.join('\n\n'), colorVar };
  },
};

// ---------------------------------------------------------------------------
// Mentzer index
// ---------------------------------------------------------------------------

/** MCV (fL) divided by RBC count (x10^6/uL); null outside plausible lab ranges. */
export function mentzer(mcv?: number, rbc?: number): number | null {
  if (!given(mcv) || !given(rbc) || mcv < 40 || mcv > 180 || rbc < 0.5 || rbc > 10) return null;
  return mcv / rbc;
}

export const MENTZER_CALCULATOR: CalculatorDefinition = {
  id: 'mentzer-index',
  title: 'Mentzer Index',
  subtitle: 'Microcytosis: thalassemia trait or not?',
  description: 'MCV divided by the red cell count. For microcytic anemia only.',
  fields: [
    { name: 'mcv', label: 'MCV', type: 'number', points: 0, valueIsPoints: true, unit: 'fL' },
    { name: 'rbc', label: 'RBC count', type: 'number', points: 0, valueIsPoints: true, unit: 'x10^6/uL' },
  ],
  results: [],
  thresholdNote: 'In children the sensitivity was 74% and specificity 63% for beta-thalassemia trait. It does not replace ferritin or hemoglobin electrophoresis.',
  citations: [MENTZER],
  computeResult: (v) => {
    const m = mentzer(v['mcv'], v['rbc']);
    if (m === null) {
      return given(v['mcv']) && given(v['rbc'])
        ? invalid('MCV is in fL (40 to 180) and RBC count in millions per microliter (0.5 to 10).')
        : { value: '--', label: 'Enter MCV and RBC count', description: 'Both values from the same CBC.', colorVar: MUTED };
    }
    const shown = m < 13 && m >= 12.95 ? m.toFixed(2) : m.toFixed(1);
    const low = m < 13;
    return {
      value: shown,
      label: low ? 'Under 13: thalassemia trait more likely; ferritin decides' : '13 or more: favors iron deficiency over trait',
      description: `**NEXT:**\n• Send ferritin either way.\n• ${low ? 'Send hemoglobin electrophoresis. Do not give iron unless ferritin is low.' : 'If ferritin is normal and the microcytosis is unexplained, send hemoglobin electrophoresis.'}`,
      colorVar: low ? '--color-warning' : '--color-primary',
    };
  },
};

// ---------------------------------------------------------------------------
// Transfusion threshold
// ---------------------------------------------------------------------------

export interface TransfusionGroup { label: string; threshold: number | null; basis: string; }

export const TRANSFUSION_GROUPS: TransfusionGroup[] = [
  { label: 'Choose the patient', threshold: null, basis: '' },
  { label: 'Stable hospitalized adult', threshold: 7, basis: 'AABB 2023: restrictive, 7 g/dL.' },
  { label: 'Cardiac surgery', threshold: 7.5, basis: 'AABB 2023: 7.5 g/dL may be chosen.' },
  { label: 'Orthopedic surgery or existing heart disease', threshold: 8, basis: 'AABB 2023: 8 g/dL may be chosen.' },
  { label: 'Hematology or oncology patient', threshold: 7, basis: 'AABB 2023: 7 g/dL (conditional).' },
  { label: 'Critically ill child, hemodynamically stable', threshold: 7, basis: 'AABB 2023: 7 g/dL. Excludes hemoglobinopathy, cyanotic heart disease and severe hypoxemia.' },
  { label: 'Acute myocardial infarction', threshold: 10, basis: 'AABB 2025: liberal, under 10 g/dL (conditional, low certainty).' },
  { label: 'Upper GI bleed', threshold: 7, basis: 'Villanueva 2013: 7 g/dL did better than 9. Massive exsanguinating bleeding was excluded.' },
  { label: 'Acute brain injury', threshold: null, basis: 'Individualize. TRAIN favored transfusing under 9 g/dL. HEMOTION (10 vs 7) and SAHaRA (10 vs 8) showed no significant benefit.' },
  { label: 'Pregnancy', threshold: null, basis: 'MSD Manual: under 6 g/dL, or severe symptoms or fetal indications. Stable iron deficiency: IV iron.' },
];

export type TransfusionCall = 'invalid' | 'incomplete' | 'number-does-not-decide' | 'below' | 'not-below' | 'individualize';

export function transfusionCall(group: number, hb: number | undefined, unstable: boolean): TransfusionCall {
  if (unstable) return 'number-does-not-decide';
  if (bad(hb) || (given(hb) && hb > 25)) return 'invalid';
  const g = TRANSFUSION_GROUPS[group];
  if (!g || group === 0 || !given(hb)) return 'incomplete';
  if (g.threshold === null) return 'individualize';
  return hb < g.threshold ? 'below' : 'not-below';
}

export const TRANSFUSION_THRESHOLD_CALCULATOR: CalculatorDefinition = {
  id: 'anemia-transfusion-threshold',
  title: 'Transfusion Threshold',
  subtitle: 'Where is this hemoglobin against the threshold?',
  description: 'Red cells only. Symptoms and bleeding come before the number.',
  fields: [
    { name: 'unstable', label: 'Bleeding, unstable or symptomatic', type: 'toggle', points: 1 },
    { name: 'group', label: 'Patient', type: 'select', points: 0, hideOptionPoints: true, selectOptions: TRANSFUSION_GROUPS.map((g, i) => ({ label: g.label, points: i })) },
    { name: 'hb', label: 'Hemoglobin', type: 'number', points: 0, valueIsPoints: true, unit: 'g/dL' },
  ],
  results: [],
  thresholdNote: 'Give one unit, then recheck. Do not transfuse stable iron deficiency by reflex.',
  citations: [AABB, AABB_AMI, MINT, VILLANUEVA, HEMOTION, TRAIN, SAHARA, MSD_PREG],
  computeResult: (v) => {
    const group = v['group'] ?? 0;
    const hb = v['hb'];
    const call = transfusionCall(group, hb, !!v['unstable']);
    const g = TRANSFUSION_GROUPS[group] ?? TRANSFUSION_GROUPS[0];
    const basis = g.basis ? `**SOURCE:**\n• ${g.basis}\n\n` : '';
    if (call === 'number-does-not-decide') return { value: 'Treat the patient', label: 'The number does not decide', description: `${basis}**NOW:**\n• Transfuse for bleeding, instability or symptoms of anemia, whatever the hemoglobin.\n• Hemoglobin can be near normal early in major bleeding.`, colorVar: '--color-danger' };
    if (call === 'invalid') return invalid('Hemoglobin is in g/dL.');
    if (call === 'incomplete') return { value: '--', label: 'Choose the patient and enter hemoglobin', description: 'If bleeding, unstable or symptomatic, turn that switch on.', colorVar: MUTED };
    if (call === 'individualize') return { value: 'Individualize', label: `Hemoglobin ${hb} g/dL`, description: `${basis}**NEXT:**\n• Decide with the obstetric, neurosurgical or neurocritical care team.`, colorVar: '--color-warning' };
    if (call === 'below') return { value: `Below ${g.threshold}`, label: `Hemoglobin ${hb} g/dL is under the threshold`, description: `${basis}**NEXT:**\n• Transfuse one unit (child under 20 kg: dose by weight), then recheck.`, colorVar: '--color-danger' };
    return { value: `Not below ${g.threshold}`, label: `Hemoglobin ${hb} g/dL is not under the threshold`, description: `${basis}**NEXT:**\n• No transfusion for the number alone. Reassess symptoms, bleeding and the trend.`, colorVar: '--color-primary' };
  },
};

// ---------------------------------------------------------------------------
// Iron deficit (Ganzoni)
// ---------------------------------------------------------------------------

export type Deficit = { mg: number } | 'invalid' | 'incomplete' | 'at-target';

/** weight kg x (target Hb - Hb, g/dL) x 2.4 + 500 mg. An empty target means 15. */
export function ironDeficit(weight?: number, hb?: number, target?: number): Deficit {
  if (bad(weight) || bad(hb) || bad(target)) return 'invalid';
  if (!given(weight) || !given(hb)) return 'incomplete';
  const t = given(target) ? target : 15;
  if (weight > 350 || hb > 25 || t < 8 || t > 18) return 'invalid';
  if (hb >= t) return 'at-target';
  return { mg: Math.round(weight * (t - hb) * 2.4 + 500) };
}

export const IRON_DEFICIT_CALCULATOR: CalculatorDefinition = {
  id: 'iron-deficit',
  title: 'Iron Deficit (Ganzoni)',
  subtitle: 'Total iron needed, adults',
  description: 'Weight x (target Hb - Hb) x 2.4 + 500 mg of stores. Adults only. Product doses follow their own labels.',
  fields: [
    { name: 'weight', label: 'Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg' },
    { name: 'hb', label: 'Hemoglobin', type: 'number', points: 0, valueIsPoints: true, unit: 'g/dL' },
    { name: 'target', label: 'Target hemoglobin (empty = 15)', type: 'number', points: 0, valueIsPoints: true, unit: 'g/dL' },
  ],
  results: [],
  thresholdNote: 'The source paper uses actual body weight. The iron dextran (INFeD) label uses lean body weight and its own formula.',
  citations: [GANZONI, INFED],
  computeResult: (v) => {
    const d = ironDeficit(v['weight'], v['hb'], v['target']);
    if (d === 'invalid') return invalid('Weight in kg (up to 350), hemoglobin and target in g/dL (target 8 to 18).');
    if (d === 'incomplete') return { value: '--', label: 'Enter weight and hemoglobin', description: 'Adults only.', colorVar: MUTED };
    if (d === 'at-target') return { value: '--', label: 'Hemoglobin is at or above the target', description: 'There is no hemoglobin deficit to calculate.', colorVar: MUTED };
    const t = given(v['target']) ? v['target'] : 15;
    return {
      value: `${d.mg} mg`,
      label: 'Total iron deficit',
      description: `**SUM:**\n• ${v['weight']} kg x (${t} - ${v['hb']}) x 2.4 + 500 = ${d.mg} mg\n\n**NEXT:**\n• Give it as the chosen product label allows. It may take more than one visit.`,
      colorVar: '--color-primary',
    };
  },
};
