// myMedKitt: pyloric stenosis tools. Fluid volume calculator and pre-operative readiness checker.
// Pure functions plus structural calculator definitions (type-only imports avoid a registry cycle).
// Neither tool decides anything. Sources disagree on the bolus (10 vs 20 mL/kg) and on the bicarbonate
// cut-off (under 26, under 28, up to 30), so both tools print every value with its source and pick none.

/** Bolus volumes per kg as published. Glasgow 10; CHOC 2024, Dalton 2016 and Saleem 2026 use 20. */
export const PS_BOLUS_ML_PER_KG = { glasgow: 10, twenty: 20 } as const;

/** Dalton 2016 (single centre, retrospective): boluses of 20 mL/kg an hour apart by presenting chloride. */
export const PS_DALTON = { twoBolusesChlorideAtOrBelow: 97, threeBolusesChlorideBelow: 85 } as const;

/** Delphi 2020 (van den Bunder) laboratory cut-offs before pyloromyotomy. Glucose is mmol/L in the source. */
export const PS_DELPHI = { chlorideAtLeast: 100, bicarbonateBelow: 26, potassiumAtLeast: 3.5, glucoseMmolAtLeast: 4.0 } as const;

/** Glucose mg/dL to mmol/L (glucose molar mass 180.16 g/mol). Arithmetic, not a source claim. */
export const MGDL_PER_MMOL_GLUCOSE = 18.016;

/** Infant range accepted by the fluid tool. Outside it the tool prints no volumes. */
export const PS_WEIGHT_RANGE_KG = { min: 1, max: 15 } as const;

const pos = (v: number | undefined): v is number => typeof v === 'number' && Number.isFinite(v) && v > 0;
const fmt = (n: number, d = 1) => n.toLocaleString('en-US', { maximumFractionDigits: d });
const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');

/** Holliday-Segar 4-2-1 hourly maintenance in mL/hr. */
export function hollidaySegarMlPerHr(kg: number): number {
  if (kg <= 10) return 4 * kg;
  if (kg <= 20) return 40 + 2 * (kg - 10);
  return 60 + (kg - 20);
}

export interface PsFluidsResult {
  valid: boolean;
  weightKg: number;
  bolus10Ml: number;
  bolus20Ml: number;
  maintenanceMlHr: number;
  maintenance1_5xMlHr: number;
  glasgow150MlHr: number;
  glasgow100MlHr: number;
  /** Number of 20 mL/kg boluses Dalton 2016 recommends for the chloride entered, or null if none entered. */
  daltonBoluses: 0 | 2 | 3 | null;
}

export function psFluids(weightKg?: number, chloride?: number): PsFluidsResult {
  const w = pos(weightKg) ? weightKg : 0;
  const valid = w >= PS_WEIGHT_RANGE_KG.min && w <= PS_WEIGHT_RANGE_KG.max;
  const hs = valid ? hollidaySegarMlPerHr(w) : 0;
  let dalton: PsFluidsResult['daltonBoluses'] = null;
  if (pos(chloride)) {
    dalton = chloride < PS_DALTON.threeBolusesChlorideBelow ? 3 : chloride <= PS_DALTON.twoBolusesChlorideAtOrBelow ? 2 : 0;
  }
  return {
    valid,
    weightKg: w,
    bolus10Ml: valid ? w * PS_BOLUS_ML_PER_KG.glasgow : 0,
    bolus20Ml: valid ? w * PS_BOLUS_ML_PER_KG.twenty : 0,
    maintenanceMlHr: hs,
    maintenance1_5xMlHr: hs * 1.5,
    glasgow150MlHr: valid ? (w * 150) / 24 : 0,
    glasgow100MlHr: valid ? (w * 100) / 24 : 0,
    daltonBoluses: dalton,
  };
}

export type PsStatus = 'met' | 'notMet' | 'notEntered';

export interface PsPreopTarget { label: string; status: PsStatus; value: string }

export interface PsPreopResult {
  targets: PsPreopTarget[];
  metCount: number;
  notMetCount: number;
  notEnteredCount: number;
  glucoseMmol: number | null;
  /** Other published bicarbonate cut-offs, evaluated for the bicarbonate entered. */
  bicarbContext: { source: string; rule: string; met: boolean }[];
  notes: string[];
}

export function psPreopReady(input: { chloride?: number; bicarbonate?: number; potassium?: number; glucoseMgDl?: number }): PsPreopResult {
  const d = PS_DELPHI;
  const targets: PsPreopTarget[] = [];
  const notes: string[] = [];
  const add = (label: string, entered: boolean, ok: boolean, value: string) =>
    targets.push({ label, status: !entered ? 'notEntered' : ok ? 'met' : 'notMet', value });

  const cl = pos(input.chloride), hco3 = pos(input.bicarbonate), k = pos(input.potassium), glu = pos(input.glucoseMgDl);
  add(`Chloride at least ${d.chlorideAtLeast} mmol/L`, cl, cl && input.chloride! >= d.chlorideAtLeast, cl ? `${fmt(input.chloride!)} mmol/L` : '');
  add(`Bicarbonate under ${d.bicarbonateBelow} mmol/L`, hco3, hco3 && input.bicarbonate! < d.bicarbonateBelow, hco3 ? `${fmt(input.bicarbonate!)} mmol/L` : '');
  add(`Potassium at least ${d.potassiumAtLeast} mmol/L`, k, k && input.potassium! >= d.potassiumAtLeast, k ? `${fmt(input.potassium!)} mmol/L` : '');
  const mmol = glu ? input.glucoseMgDl! / MGDL_PER_MMOL_GLUCOSE : null;
  add(`Glucose at least ${d.glucoseMmolAtLeast.toFixed(1)} mmol/L (about 72 mg/dL)`, glu, glu && mmol! >= d.glucoseMmolAtLeast, glu ? `${fmt(input.glucoseMgDl!, 0)} mg/dL = ${fmt(mmol!, 1)} mmol/L` : '');

  const bicarbContext = hco3
    ? [
        { source: 'NHS Greater Glasgow and Clyde', rule: 'under 28', met: input.bicarbonate! < 28 },
        { source: 'CHOC care guideline 2024', rule: '30 or less', met: input.bicarbonate! <= 30 },
        { source: 'OpenAnesthesia 2024', rule: 'under 30', met: input.bicarbonate! < 30 },
        { source: 'Dalton 2016 (definition of abnormal)', rule: 'abnormal at 30 or more', met: input.bicarbonate! < 30 },
      ]
    : [];

  if (k && input.potassium! > 5.2) {
    notes.push('Potassium above 5.2 mmol/L is abnormal by the Dalton 2016 definition. Hyponatremia, hyperkalemia and hypoglycemia in a neonate is congenital adrenal hyperplasia until proven otherwise (Penn Peds in Practice teaching page): open the red flags page.');
  }
  if (k && input.potassium! < 3.1) {
    notes.push('Potassium under 3.1 mmol/L is abnormal by the Dalton 2016 definition.');
  }
  if (hco3 && input.bicarbonate! < 26) {
    notes.push('For context, 62% of infants with pyloric stenosis had a normal serum CO2 at presentation in one emergency department series (Tutay 2013).');
  }

  const metCount = targets.filter((t) => t.status === 'met').length;
  const notMetCount = targets.filter((t) => t.status === 'notMet').length;
  return { targets, metCount, notMetCount, notEnteredCount: targets.length - metCount - notMetCount, glucoseMmol: mmol, bicarbContext, notes };
}

const FLUID_TYPES = [
  'CHOC 2024: D5 normal saline at 1.5 times maintenance',
  'Royal Children\'s Hospital Melbourne 2024: 0.9% sodium chloride with 5% glucose for deficit and maintenance; potassium added once urine output is adequate',
  'NHS Greater Glasgow and Clyde 2025: 0.9% sodium chloride with 5% dextrose and 10 mmol KCl per 500 mL',
  'Delphi 2020: isotonic crystalloid with 5% dextrose and 10 to 20 mEq/L potassium',
];

const FLUIDS_FOOTER = '\n\n**THIS IS ARITHMETIC ON PUBLISHED RATES. IT DOES NOT PICK A BOLUS OR A FLUID FOR YOU.** The sources disagree. Check urine output and repeat the electrolytes (open the pre-op readiness tool). Confirm every volume against your pharmacy and surgical team.';

export const PS_FLUIDS_CALCULATOR = {
  id: 'ps-fluids',
  title: 'Pyloric Stenosis Fluid Volumes',
  subtitle: 'Published bolus and maintenance rates for the weight entered',
  description: 'Enter the infant weight in kilograms. The tool prints the bolus volume at both published doses, the Holliday-Segar hourly rate, and the rates the cited protocols use. Chloride is optional and adds the Dalton 2016 bolus count. It gives volumes and does not choose between sources.',
  fields: [
    { name: 'weight', label: 'Weight', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'kg',
      description: 'Measured weight in kilograms (accepts 1 to 15).' },
    { name: 'chloride', label: 'Presenting chloride (optional)', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mmol/L',
      description: 'Adds the Dalton 2016 bolus count. Leave blank if not back.' },
  ],
  results: [],
  thresholdNote: 'Bolus: 10 mL/kg of 0.9% sodium chloride if clinically dehydrated (NHS Greater Glasgow and Clyde 2025); 20 mL/kg (CHOC 2024, Dalton 2016, Saleem 2026). Maintenance: Holliday-Segar 4-2-1 per the myMedKitt Pediatric Electrolyte Emergencies page; 1.5 times maintenance (CHOC 2024, Dalton 2016); 1.5 to 2 times maintenance (OpenAnesthesia 2024); 150 mL/kg/day until electrolytes correct, then 100 mL/kg/day (Glasgow). Dalton 2016 is a single-centre retrospective study: two 20 mL/kg boluses an hour apart if chloride is 97 or less, three if under 85.',
  citations: [
    'NHS Greater Glasgow and Clyde. Hypertrophic pyloric stenosis, RHC (1229). Paediatric guidelines. Reviewed 26 Aug 2025. https://www.clinicalguidelines.scot.nhs.uk/ggc-paediatric-guidelines/ggc-paediatric-guidelines/surgery/hypertrophic-pyloric-stenosis-rhc-1229/. 10 mL/kg bolus; 150 then 100 mL/kg/day.',
    'Children\'s Hospital of Orange County. Hypertrophic Pyloric Stenosis / Pyloromyotomy Care Guideline Incorporating ERAS Principles. Revised 15 May 2024. Not peer reviewed. D5 normal saline at 1.5 times maintenance; 20 mL/kg boluses.',
    'Dalton BG, Gonzalez KW, Boda SR, Thomas PG, Sherman AK, St Peter SD. Optimizing fluid resuscitation in hypertrophic pyloric stenosis. J Pediatr Surg. 2016;51(8):1279-1282. PMID 26876090 (abstract). Single-centre retrospective.',
    'Saleem MS, Mahmood U, Rehan M, Azmat CE. Chloride-guided bolus vs conventional fluid therapy for preoperative optimisation in IHPS. Ann R Coll Surg Engl. 2026;108:371-374. PMID 41556213 (abstract). Single-centre RCT, n=100, Pakistan.',
    'van den Bunder FAIM, Hall NJ, van Heurn LWE, Derikx JPM. A Delphi analysis to reach consensus on preoperative care in infants with hypertrophic pyloric stenosis. Eur J Pediatr Surg. 2020;30(6):497-504. PMID 31958865 (abstract).',
    'Royal Children\'s Hospital Melbourne. Pyloric stenosis clinical practice guideline. Updated March 2024. https://www.rch.org.au/clinicalguide/guideline_index/Pyloric_Stenosis/',
    'Rajeswaren V, Chatterjee D. Pyloric stenosis. OpenAnesthesia, IARS. Updated 20 June 2024. https://www.openanesthesia.org/pyloric_stenosis_fluid_therapy/',
    'myMedKitt Pediatric Electrolyte Emergencies consult, fluid page: Holliday-Segar 4-2-1 rule (AAP 2018 maintenance guidance).',
  ],
  computeResult(values: Record<string, number>) {
    const r = psFluids(values.weight, values.chloride);
    if (!pos(values.weight)) {
      return { value: 'Enter a weight', label: 'Pyloric stenosis fluids', colorVar: '--color-warning',
        description: '**NO WEIGHT YET**\n\nEnter the infant weight in kilograms. Nothing is calculated from an empty form.' };
    }
    if (!r.valid) {
      return { value: 'Check the weight', label: 'Outside the infant range', colorVar: '--color-danger',
        description: `**WEIGHT ${fmt(values.weight, 2)} KG IS OUTSIDE ${PS_WEIGHT_RANGE_KG.min} TO ${PS_WEIGHT_RANGE_KG.max} KG.**\n\nThis tool is for infants. Check the unit and the entry. No volumes are shown.` };
    }
    const w = fmt(r.weightKg, 2);
    const bolusBlock = `**BOLUS FOR ${w} KG (THE SOURCES DISAGREE, BOTH SHOWN):**\n${list([
      `10 mL/kg = ${fmt(r.bolus10Ml, 0)} mL of 0.9% sodium chloride, if clinically dehydrated (NHS Greater Glasgow and Clyde)`,
      `20 mL/kg = ${fmt(r.bolus20Ml, 0)} mL (CHOC; Dalton 2016; Saleem 2026)`,
    ])}`;
    let daltonBlock = '';
    if (r.daltonBoluses === 3) daltonBlock = `\n\n**DALTON 2016 FOR THE CHLORIDE ENTERED (under 85):** three boluses of 20 mL/kg (${fmt(r.bolus20Ml, 0)} mL each) an hour apart, then recheck labs. Single-centre retrospective data.`;
    else if (r.daltonBoluses === 2) daltonBlock = `\n\n**DALTON 2016 FOR THE CHLORIDE ENTERED (97 or less):** two boluses of 20 mL/kg (${fmt(r.bolus20Ml, 0)} mL each) an hour apart, then recheck labs. Single-centre retrospective data.`;
    else if (r.daltonBoluses === 0) daltonBlock = '\n\n**DALTON 2016:** the chloride entered is above 97, the level at which that study recommended repeat boluses before rechecking labs. Dalton reports chloride as the most sensitive and specific indicator of the need for multiple saline boluses.';
    const rateBlock = `\n\n**HOURLY RATE FOR ${w} KG:**\n${list([
      `Holliday-Segar maintenance: ${fmt(r.maintenanceMlHr)} mL/hr`,
      `1.5 times maintenance (CHOC; Dalton): ${fmt(r.maintenance1_5xMlHr)} mL/hr; OpenAnesthesia gives 1.5 to 2 times, so up to ${fmt(r.maintenanceMlHr * 2)} mL/hr`,
      `NHS Greater Glasgow and Clyde: 150 mL/kg/day = ${fmt(r.glasgow150MlHr)} mL/hr until electrolytes correct, then 100 mL/kg/day = ${fmt(r.glasgow100MlHr)} mL/hr`,
    ])}`;
    const typeBlock = `\n\n**FLUID TYPE AS EACH SOURCE WRITES IT:**\n${list(FLUID_TYPES)}`;
    return {
      value: `${fmt(r.bolus10Ml, 0)} to ${fmt(r.bolus20Ml, 0)} mL bolus`,
      label: `Published bolus range for ${w} kg`,
      colorVar: '--color-warning',
      description: `${bolusBlock}${daltonBlock}${rateBlock}${typeBlock}${FLUIDS_FOOTER}`,
    };
  },
};

const STATUS_LABEL: Record<PsStatus, string> = { met: 'MET', notMet: 'NOT MET', notEntered: 'not entered' };

const PREOP_FOOTER = '\n\n**THIS SUPPORTS A DECISION, IT DOES NOT MAKE ONE.** The Delphi panel also lists pH 7.45 or under, base excess 3.5 or under and sodium 132 or over, which are not entered here. When to operate is for the pediatric surgeon and anesthesiologist, and the sources ask that dehydration and alkalosis be corrected before surgery (OpenAnesthesia; Royal Children\'s Hospital Melbourne).';

export const PS_PREOP_CALCULATOR = {
  id: 'ps-preop-ready',
  title: 'Pre-op Readiness Check',
  subtitle: 'Which Delphi 2020 laboratory targets are met?',
  description: 'Enter the latest electrolytes and glucose. Each field is optional. The tool shows which of the four Delphi 2020 pre-operative targets are met and how the bicarbonate compares with the other published cut-offs. It supports the conversation with surgery and anesthesia and does not decide readiness.',
  fields: [
    { name: 'chloride', label: 'Chloride', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mmol/L' },
    { name: 'bicarbonate', label: 'Bicarbonate (serum CO2)', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mmol/L' },
    { name: 'potassium', label: 'Potassium', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mmol/L' },
    { name: 'glucose', label: 'Glucose', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mg/dL',
      description: 'Delphi gives glucose in mmol/L. The tool converts from mg/dL.' },
  ],
  results: [],
  thresholdNote: 'Delphi 2020 (33 then 29 pediatric surgeons, anesthetists and pediatricians): bicarbonate under 26, potassium 3.5 or over, chloride 100 or over, glucose 4.0 mmol/L or over, plus pH 7.45 or under, base excess 3.5 or under, sodium 132 or over. Other cut-offs for bicarbonate: NHS Greater Glasgow and Clyde under 28; CHOC 30 or less; OpenAnesthesia under 30; Dalton 2016 calls 30 or more abnormal. Glasgow gives chloride over 100 and potassium over 3.1; CHOC gives potassium 3 or over.',
  citations: [
    'van den Bunder FAIM, Hall NJ, van Heurn LWE, Derikx JPM. A Delphi analysis to reach consensus on preoperative care in infants with hypertrophic pyloric stenosis. Eur J Pediatr Surg. 2020;30(6):497-504. PMID 31958865 (abstract). Laboratory cut-offs before pyloromyotomy.',
    'Dalton BG, Gonzalez KW, Boda SR, Thomas PG, Sherman AK, St Peter SD. Optimizing fluid resuscitation in hypertrophic pyloric stenosis. J Pediatr Surg. 2016;51(8):1279-1282. PMID 26876090 (abstract). Definition of abnormal electrolytes.',
    'NHS Greater Glasgow and Clyde. Hypertrophic pyloric stenosis, RHC (1229). Reviewed 26 Aug 2025. Targets before theatre.',
    'Children\'s Hospital of Orange County. Hypertrophic Pyloric Stenosis / Pyloromyotomy Care Guideline. Revised 15 May 2024. Not peer reviewed. Targets.',
    'Rajeswaren V, Chatterjee D. Pyloric stenosis. OpenAnesthesia, IARS. Updated 20 June 2024. Chloride over 100 and bicarbonate under 30.',
    'Royal Children\'s Hospital Melbourne. Pyloric stenosis clinical practice guideline. Updated March 2024. Await normalisation of serum bicarbonate before surgery.',
    'Tutay GJ, Capraro G, Spirko B, Garb J, Smithline H. Electrolyte profile of pediatric patients with hypertrophic pyloric stenosis. Pediatr Emerg Care. 2013;29(4):465-468. PMID 23528507 (abstract).',
    'Penn Peds in Practice. Adrenal crisis. https://www.med.upenn.edu/pedsinpractice/adrenal-crisis. Teaching page, not primary data.',
  ],
  computeResult(values: Record<string, number>) {
    const r = psPreopReady({ chloride: values.chloride, bicarbonate: values.bicarbonate, potassium: values.potassium, glucoseMgDl: values.glucose });
    if (r.metCount + r.notMetCount === 0) {
      return { value: 'Enter labs', label: 'Pre-op readiness', colorVar: '--color-warning',
        description: '**NO INPUT YET**\n\nEnter any result. Nothing is judged from an empty form.' };
    }
    const rows = r.targets.map((t) => `${t.label}: ${STATUS_LABEL[t.status]}${t.value ? ` (${t.value})` : ''}`);
    const ctx = r.bicarbContext.length
      ? `\n\n**BICARBONATE AGAINST THE OTHER PUBLISHED CUT-OFFS (THEY DIFFER, ALL SHOWN):**\n${list(r.bicarbContext.map((c) => `${c.source}: ${c.rule}: ${c.met ? 'within' : 'outside'}`))}`
      : '';
    const notes = r.notes.length ? `\n\n**NOTES:**\n${list(r.notes)}` : '';
    const entered = r.metCount + r.notMetCount;
    const block = `**DELPHI 2020 TARGETS:**\n${list(rows)}`;
    if (r.notMetCount > 0) {
      return { value: `${r.metCount} of ${entered} entered targets met`, label: `${r.notMetCount} target${r.notMetCount > 1 ? 's' : ''} not met`, colorVar: '--color-warning',
        description: `${block}${ctx}${notes}\n\n**NEXT:** the infant is not at the Delphi laboratory targets yet. The cited protocols continue resuscitation and recheck the electrolytes (see the fluids tool for the published rates).${PREOP_FOOTER}` };
    }
    return { value: `${r.metCount} of ${entered} entered targets met`, label: r.notEnteredCount ? `${r.notEnteredCount} not entered` : 'All four targets met', colorVar: r.notEnteredCount ? '--color-warning' : '--color-success',
      description: `${block}${ctx}${notes}\n\n**NEXT:** ${r.notEnteredCount ? 'enter the missing results before relying on this.' : 'the Delphi laboratory targets are met. Discuss timing with surgery and anesthesia.'}${PREOP_FOOTER}` };
  },
};
