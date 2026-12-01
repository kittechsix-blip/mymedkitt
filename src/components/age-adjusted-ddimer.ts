// Age-adjusted D-dimer calculator (PE rule-out). Pure compute is exported so it can be tested without the DOM.
// Sources: ADJUST-PE (Righini, JAMA 2014) and the 2026 AHA/ACC multisociety PE guideline, both already cited
// in ct-decision-support.ts [24][25]. Integrator registration: 'age-adjusted-ddimer' in CALCULATORS (calculator.ts).

import type { CalculatorDefinition } from './calculator.js';

/** Select values: 1 = ng/mL FEU, 2 = ug/mL FEU, 3 = ng/mL DDU, 4 = ug/mL DDU. */
export const DDIMER_UNITS: Record<number, { name: string; feu: boolean; toNgPerMl: number }> = {
  1: { name: 'ng/mL FEU', feu: true, toNgPerMl: 1 },
  2: { name: 'µg/mL FEU', feu: true, toNgPerMl: 1000 },
  3: { name: 'ng/mL DDU', feu: false, toNgPerMl: 1 },
  4: { name: 'µg/mL DDU', feu: false, toNgPerMl: 1000 },
};

export interface AgeAdjustedDdimer {
  /** Age-adjusted cutoff in ng/mL (FEU or DDU, per the chosen unit). */
  cutoffNg: number;
  /** Conventional (unadjusted) cutoff in ng/mL: 500 FEU or 250 DDU. */
  conventionalNg: number;
  /** D-dimer converted to ng/mL. */
  ddNg: number;
  /** True when the D-dimer is below the age-adjusted cutoff. */
  below: boolean;
  /** True when the D-dimer is below the age-adjusted cutoff but not the conventional one. */
  rescuedByAge: boolean;
}

const round6 = (n: number): number => Math.round(n * 1e6) / 1e6;
const fmt = (n: number): string => String(round6(n));

export function ageAdjustedDdimer(age: number, ddimer: number, unit: number): AgeAdjustedDdimer | null {
  const u = DDIMER_UNITS[unit];
  if (!u || !(age > 0) || !(ddimer > 0)) return null;
  const mult = u.feu ? 10 : 5;
  const conventionalNg = u.feu ? 500 : 250;
  const cutoffNg = age > 50 ? age * mult : conventionalNg;
  const ddNg = round6(ddimer * u.toNgPerMl);
  const below = ddNg < cutoffNg;
  return { cutoffNg, conventionalNg, ddNg, below, rescuedByAge: below && ddNg >= conventionalNg };
}

export const AGE_ADJUSTED_DDIMER_CALCULATOR: CalculatorDefinition = {
  id: 'age-adjusted-ddimer',
  title: 'Age-Adjusted D-dimer',
  subtitle: 'PE rule-out cutoff for age >50',
  description: 'Use ONLY in low or intermediate (PE-unlikely) pretest probability: Wells ≤4 or revised Geneva <11. In high probability, skip the D-dimer and go to CTPA. Enter the age, the D-dimer exactly as your lab reports it, and the lab\'s units. The calculator converts units and applies the age-adjusted cutoff (ADJUST-PE; 2026 AHA/ACC guideline Class 2a, LOE B-R). Pretest probability tools: [Wells PE](#/calculator/wells-pe), [Revised Geneva](#/calculator/revised-geneva), [PERC](#/calculator/perc-rule).',
  fields: [
    { name: 'age', label: 'Age', type: 'number', points: 0, unit: 'years' },
    {
      name: 'ddimer',
      label: 'Patient\'s D-dimer result',
      type: 'number',
      points: 0,
      valueIsPoints: true,
      description: 'Enter the number as printed on the lab report, in the units chosen below.',
    },
    {
      name: 'unit',
      label: 'Units the lab reports',
      type: 'select',
      points: 0,
      hideOptionPoints: true,
      description: 'FEU = fibrinogen equivalent units. DDU = D-dimer units. Check your lab\'s report.',
      selectOptions: [
        { label: 'ng/mL FEU (= µg/L FEU)', points: 1 },
        { label: 'µg/mL FEU (= mg/L FEU)', points: 2 },
        { label: 'ng/mL DDU', points: 3 },
        { label: 'µg/mL DDU', points: 4 },
      ],
    },
  ],
  results: [],
  thresholdNote: 'Age-adjusted cutoff: age × 10 ng/mL FEU for patients over 50 (500 ng/mL FEU at age 50 or younger). UNIT TRAP: age × 10 assumes FEU. For DDU assays the age-adjusted cutoff is age × 5 (conventional cutoff about 230-250 ng/mL DDU; the calculator uses 250), so confirm your assay\'s own DDU cutoff. Use only in low or intermediate pretest probability; in high probability go to CTPA. Not validated in pregnancy: use [Pregnancy-adapted YEARS](#/calculator/years-algorithm).',
  citations: [
    'Righini M, et al. Age-adjusted D-dimer cutoff levels to rule out pulmonary embolism: the ADJUST-PE study. JAMA. 2014;311(11):1117-1124. PMID: 24643601.',
    '2026 AHA/ACC/ACCP/ACEP/CHEST/SCAI/SHM/SIR/SVM/SVN Guideline for the Evaluation and Management of Acute Pulmonary Embolism in Adults. Circulation. 2026;153(12):e977-e1051. doi:10.1161/CIR.0000000000001415.',
  ],
  computeResult: (values: Record<string, number>) => {
    const age = values['age'] || 0;
    const dd = values['ddimer'] || 0;
    const unit = values['unit'] || 1;
    const u = DDIMER_UNITS[unit];
    const r = ageAdjustedDdimer(age, dd, unit);

    if (!r) {
      return {
        value: 'n/a',
        label: 'Enter age and D-dimer',
        description: `Enter the patient's age, the D-dimer result and the units your lab reports.\n\n**Cutoff rule (${u ? u.name : 'ng/mL FEU'}):**\n• Age over 50: age × ${u && !u.feu ? '5' : '10'} ng/mL\n• Age 50 or younger: ${u && !u.feu ? '250' : '500'} ng/mL`,
        colorVar: '--color-text-muted',
      };
    }

    const inUnit = (ng: number): string => `${fmt(ng / u.toNgPerMl)} ${u.name}`;
    const adjusted = age > 50;
    const cutoffLine = adjusted
      ? `**CUTOFF:** **${inUnit(r.cutoffNg)}** (age ${age} × ${u.feu ? 10 : 5} ng/mL); conventional cutoff ${inUnit(r.conventionalNg)}`
      : `**CUTOFF:** **${inUnit(r.cutoffNg)}** (age 50 or younger: no age adjustment)`;
    const ddLine = `**D-DIMER:** **${fmt(dd)} ${u.name}**${u.toNgPerMl === 1000 ? ` (= ${fmt(r.ddNg)} ng/mL)` : ''}`;
    const dduNote = u.feu ? '' : '\n\n**DDU ASSAY:** confirm your assay\'s own DDU cutoff (conventional about 230-250 ng/mL DDU); this calculator uses 250.';
    const compare = adjusted && r.rescuedByAge
      ? `\n\n**VS CONVENTIONAL CUTOFF:** this result is negative with the age-adjusted cutoff but would be positive at the conventional ${inUnit(r.conventionalNg)}. ADJUST-PE 3-month failure rate in this band 0.3%.`
      : '';
    const guard = '\n\n**ONLY VALID IF:**\n• Pretest probability is low or intermediate (PE unlikely): Wells ≤4 or revised Geneva <11\n• The patient is not pregnant (use [Pregnancy-adapted YEARS](#/calculator/years-algorithm))\n• The lab units above match the lab report';

    if (r.below) {
      return {
        value: `Cutoff ${inUnit(r.cutoffNg)}`,
        label: 'BELOW AGE-ADJUSTED CUTOFF',
        description: `${ddLine}\n${cutoffLine}${compare}\n\n**RESULT: PE EXCLUDED** in low or intermediate (PE-unlikely) probability:\n• No imaging needed${dduNote}${guard}`,
        colorVar: '--color-decision-active',
      };
    }

    return {
      value: `Cutoff ${inUnit(r.cutoffNg)}`,
      label: 'AT OR ABOVE CUTOFF',
      description: `${ddLine}\n${cutoffLine}\n\n**RESULT: PE NOT EXCLUDED**\n• Proceed to CTPA (or V/Q)${dduNote}${guard}`,
      colorVar: '--color-danger',
    };
  },
};
