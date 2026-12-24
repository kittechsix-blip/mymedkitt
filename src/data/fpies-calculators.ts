// myMedKitt: FPIES tools. Weight-based bolus and ondansetron volumes, and the consensus criteria checklist.
// Pure functions plus structural calculator definitions (type-only imports avoid a registry cycle).
// Neither tool makes a diagnosis. Doses come only from the sources cited in each definition.

/** Weights the dose tool accepts. Outside this range it prints no doses. */
export const FPIES_WEIGHT_RANGE_KG = { min: 2.5, max: 70 } as const;
/** 10 (French 2026), 10 to 20 (CPS), 20 (2017 consensus). */
export const FPIES_BOLUS_ML_PER_KG = { low: 10, high: 20 } as const;
/** maxMg is the lower published ceiling (French 2026; top CPS band). The 2017 consensus allows 16 mg. */
export const FPIES_ONDANSETRON = { mgPerKg: 0.15, maxMg: 8, consensusMaxMg: 16 } as const;
/** maxMg is the lower published ceiling (French 2026). CPS and the 2017 review give 60 to 80 mg. */
export const FPIES_METHYLPRED = { mgPerKg: 1, maxMg: 60 } as const;

/** Round down, so a shown dose never exceeds the per-kg dose or the maximum. */
export function roundDown(n: number, decimals: number): number {
  const f = 10 ** decimals;
  return Math.floor(n * f + 1e-7) / f;
}

export interface FpiesDoses {
  valid: boolean;
  bolusLowMl: number;
  bolusHighMl: number;
  ondansetronMg: number;
  ondansetronCapped: boolean;
  methylprednisoloneMg: number;
}

export function fpiesDoses(weightKg: number | undefined): FpiesDoses {
  const w = typeof weightKg === 'number' && Number.isFinite(weightKg) ? weightKg : 0;
  if (w < FPIES_WEIGHT_RANGE_KG.min || w > FPIES_WEIGHT_RANGE_KG.max) {
    return { valid: false, bolusLowMl: 0, bolusHighMl: 0, ondansetronMg: 0, ondansetronCapped: false, methylprednisoloneMg: 0 };
  }
  const rawOnd = w * FPIES_ONDANSETRON.mgPerKg;
  return {
    valid: true,
    bolusLowMl: roundDown(w * FPIES_BOLUS_ML_PER_KG.low, 0),
    bolusHighMl: roundDown(w * FPIES_BOLUS_ML_PER_KG.high, 0),
    ondansetronMg: roundDown(Math.min(rawOnd, FPIES_ONDANSETRON.maxMg), 1),
    ondansetronCapped: rawOnd > FPIES_ONDANSETRON.maxMg,
    methylprednisoloneMg: roundDown(Math.min(w * FPIES_METHYLPRED.mgPerKg, FPIES_METHYLPRED.maxMg), 1),
  };
}

export const FPIES_DOSES_CALCULATOR = {
  id: 'fpies-doses',
  title: 'Bolus and Ondansetron by Weight',
  subtitle: 'FPIES reaction',
  description: 'Enter the weight in kilograms. For a reaction in a child; check every dose before giving it.',
  fields: [
    { name: 'weight', label: 'Weight', type: 'number' as const, points: 0, unit: 'kg' },
    { name: 'underSix', label: 'Under 6 months old', type: 'toggle' as const, points: 1 },
    { name: 'qt', label: 'Long QT or heart disease', type: 'toggle' as const, points: 1 },
  ],
  results: [],
  thresholdNote: 'Reassess after every bolus. If sepsis is possible, give cultures and antibiotics as well.',
  citations: [
    'Leonard SA, et al. Food protein-induced enterocolitis syndrome: a review of the new guidelines. World Allergy Organ J. 2018;11:4. PMID 29441147. (2017 consensus: 20 mL/kg; ondansetron 0.15 mg/kg, max 16 mg, from 6 months.)',
    'Canadian Paediatric Society. Non-IgE-mediated food allergy practice point. https://cps.ca/en/documents/position/non-ige-mediated-food-allergy-evaluation-and-management (10 to 20 mL/kg; 2, 4 or 8 mg by weight.)',
    'Jubin V, et al. Pediatr Allergy Immunol. 2026;37:e70402. PMID 42473072. (10 mL/kg; ondansetron max 8 mg; methylprednisolone 1 mg/kg, max 60 mg.)',
  ],
  computeResult(values: Record<string, number>) {
    const w = values.weight;
    if (!w) {
      return { value: 'Enter a weight', label: 'FPIES doses', colorVar: '--color-warning',
        description: '**NO WEIGHT YET:** enter the weight in kilograms.' };
    }
    const d = fpiesDoses(w);
    if (!d.valid) {
      return { value: 'Check the weight', label: 'No doses shown', colorVar: '--color-danger',
        description: `**CHECK THE WEIGHT:** this tool covers ${FPIES_WEIGHT_RANGE_KG.min} to ${FPIES_WEIGHT_RANGE_KG.max} kg. Check the entry and that it is in kilograms, not pounds.` };
    }
    let ond: string;
    let value = `Bolus ${d.bolusLowMl} to ${d.bolusHighMl} mL`;
    if (values.underSix) {
      ond = '**ONDANSETRON:** no dose. The consensus guideline gives it from 6 months of age. Treat with fluid.';
    } else if (values.qt) {
      ond = '**ONDANSETRON:** no dose shown. Avoid in congenital long QT. With other heart disease or QT risk, decide with an ECG and electrolytes.';
    } else {
      ond = `**ONDANSETRON:** ${d.ondansetronMg} mg IV or IM, one dose (0.15 mg per kg${d.ondansetronCapped ? ', held at the 8 mg maximum; the 2017 consensus allows up to 16 mg' : ', maximum 8 mg'}).`;
      value += ` · Ondansetron ${d.ondansetronMg} mg`;
    }
    return {
      value,
      label: `For ${w} kg`,
      colorVar: '--color-warning',
      description: [
        `**FLUID BOLUS:** ${d.bolusLowMl} mL (10 mL/kg) to ${d.bolusHighMl} mL (20 mL/kg) of normal saline or balanced crystalloid. Reassess, then repeat as needed.`,
        ond,
        `**SEVERE REACTION ONLY:** methylprednisolone ${d.methylprednisoloneMg} mg IV (1 mg per kg, maximum 60 mg; the 2017 consensus and the Canadian Paediatric Society allow up to 80 mg) may be considered. No study shows it works.`,
        '**NOT FIRST-LINE:** IM epinephrine and antihistamines, unless there are hives, swelling, wheeze or stridor (treat as anaphylaxis).',
      ].join('\n\n'),
    };
  },
};

/** The nine supporting features of the 2017 consensus. */
export const FPIES_MINOR_CRITERIA = [
  { name: 'sameFood', label: 'Another episode after the same food' },
  { name: 'otherFood', label: 'Vomiting 1 to 4 hours after a different food' },
  { name: 'lethargy', label: 'Extreme lethargy' },
  { name: 'pallor', label: 'Marked pallor' },
  { name: 'edVisit', label: 'Needed an emergency visit' },
  { name: 'ivFluid', label: 'Needed IV fluid' },
  { name: 'diarrhea', label: 'Diarrhea within 24 hours' },
  { name: 'hypotension', label: 'Hypotension' },
  { name: 'hypothermia', label: 'Hypothermia' },
] as const;

export function fpiesCriteria(values: Record<string, number>): { major: boolean; minor: number; met: boolean } {
  const major = !!values.major;
  const minor = FPIES_MINOR_CRITERIA.filter((c) => !!values[c.name]).length;
  return { major, minor, met: major && minor >= 3 };
}

export const FPIES_CRITERIA_CALCULATOR = {
  id: 'fpies-criteria',
  title: 'Diagnostic Criteria Checklist',
  subtitle: 'FPIES, 2017 international consensus',
  description: 'A checklist of the history. It does not exclude sepsis, surgery or anaphylaxis.',
  fields: [
    { name: 'major', label: 'Vomiting 1 to 4 hours after the food, with no skin or airway signs', type: 'toggle' as const, points: 1, description: 'Required' },
    ...FPIES_MINOR_CRITERIA.map((c) => ({ name: c.name, label: c.label, type: 'toggle' as const, points: 1 })),
  ],
  results: [],
  thresholdNote: 'Required feature plus 3 or more of the other 9.',
  citations: [
    'Nowak-Węgrzyn A, et al. International consensus guidelines for FPIES. J Allergy Clin Immunol. 2017;139(4):1111-1126. PMID 28167094.',
    'Leonard SA, et al. World Allergy Organ J. 2018;11:4. PMID 29441147. (Criteria table.)',
  ],
  computeResult(values: Record<string, number>) {
    const r = fpiesCriteria(values);
    const count = `${r.minor} of 9 supporting`;
    if (!r.major) {
      return { value: count, label: 'Required feature not checked', colorVar: '--color-warning',
        description: '**REQUIRED FEATURE:** without vomiting 1 to 4 hours after the food and no skin or airway signs, the acute criteria cannot be met. Look for another cause.' };
    }
    if (!r.met) {
      return { value: count, label: 'Criteria not met (needs 3)', colorVar: '--color-warning',
        description: '**NOT MET:** fewer than 3 supporting features. FPIES is still possible, especially early or after ondansetron. Keep other causes open and refer to an allergist.' };
    }
    return { value: count, label: 'Consensus criteria met', colorVar: '--color-warning',
      description: '**CRITERIA MET:** the history fits acute FPIES. This does not exclude sepsis, intussusception or volvulus.\n\n**ONE EPISODE ONLY:** the allergist may need a supervised food challenge to confirm it.' };
  },
};
