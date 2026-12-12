// myMedKitt: Penile Emergencies tools. Local anesthetic maximum dose for the penile block.
// Pure function plus a structural calculator definition (type-only imports avoid a registry cycle).
// Only plain lidocaine is calculated: the FDA label gives 4.5 mg/kg and 300 mg. The bupivacaine label read gives
// a 400 mg per 24 hours daily limit and NO mg/kg figure, so bupivacaine is printed as label text and never calculated.
// mg and mL are carried separately from the unrounded mg value (never rounded twice).
// Displayed maximum mg and mL are rounded DOWN, never up.

/** Lidocaine HCl injection WITHOUT epinephrine, adults: individual dose not above 4.5 mg/kg and in general total not above 300 mg (Hospira label). */
export const LIDOCAINE_PLAIN = { mgPerKg: 4.5, capMg: 300 } as const;

/** Lower maximum quoted without epinephrine in a 2025 systematic review of penile-block toxicity (secondary reference, Christie et al.). */
export const LIDOCAINE_CAUTIOUS_MG_PER_KG = 3;

/** Below this label maximum a standard adult block volume may exceed the patient's maximum. */
export const ADULT_BLOCK_MG_FLOOR = 100;

/** Concentrations shown. 1% = 10 mg/mL, 2% = 20 mg/mL (arithmetic from the percentage). */
export const LIDOCAINE_CONCENTRATIONS = [
  { percent: 1, mgPerMl: 10 },
  { percent: 2, mgPerMl: 20 },
] as const;

/** Entry range. Not a clinical limit; it only rejects typing errors. */
export const PEN_WEIGHT_ENTRY = { min: 1, max: 300 } as const;

const pos = (v: number | undefined): v is number => typeof v === 'number' && Number.isFinite(v) && v > 0;
const fmt = (n: number, d = 1) => n.toLocaleString('en-US', { maximumFractionDigits: d });
/** Round DOWN to d decimals (display only). The epsilon absorbs binary noise such as 29.999999999999996. */
export const floorTo = (n: number, d = 0) => {
  const f = 10 ** d;
  return Math.floor(n * f + 1e-9) / f;
};
const down = (n: number, d = 0) => floorTo(n, d).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: d });
const list = (items: string[]) => items.map((i) => `• ${i}`).join('\n');

export interface LidocaineMaxResult {
  valid: boolean;
  weightKg: number;
  /** Unrounded mg from 4.5 mg/kg. */
  mgByWeight: number;
  /** The lower of the weight figure and the 300 mg cap. */
  maxMg: number;
  capApplies: boolean;
  /** mL at each concentration, from the unrounded mg. */
  ml: { percent: number; mgPerMl: number; ml: number }[];
  /** Unrounded mg from the lower literature figure (3 mg/kg), no cap applied. */
  cautiousMg: number;
  cautiousMl: { percent: number; mgPerMl: number; ml: number }[];
  /** True when the label maximum is under the adult block floor. */
  belowAdultBlock: boolean;
}

export function lidocainePlainMax(weightKg?: number): LidocaineMaxResult {
  const w = pos(weightKg) && weightKg >= PEN_WEIGHT_ENTRY.min && weightKg <= PEN_WEIGHT_ENTRY.max ? weightKg : 0;
  const valid = w > 0;
  const byWeight = valid ? w * LIDOCAINE_PLAIN.mgPerKg : 0;
  const maxMg = valid ? Math.min(byWeight, LIDOCAINE_PLAIN.capMg) : 0;
  // The lower per-kg figure never exceeds the label maximum (300 mg cap).
  const cautiousMg = valid ? Math.min(w * LIDOCAINE_CAUTIOUS_MG_PER_KG, maxMg) : 0;
  return {
    valid,
    weightKg: w,
    mgByWeight: byWeight,
    maxMg,
    capApplies: valid && byWeight > LIDOCAINE_PLAIN.capMg,
    ml: LIDOCAINE_CONCENTRATIONS.map((c) => ({ percent: c.percent, mgPerMl: c.mgPerMl, ml: valid ? maxMg / c.mgPerMl : 0 })),
    cautiousMg,
    cautiousMl: LIDOCAINE_CONCENTRATIONS.map((c) => ({ percent: c.percent, mgPerMl: c.mgPerMl, ml: cautiousMg / c.mgPerMl })),
    belowAdultBlock: valid && maxMg < ADULT_BLOCK_MG_FLOOR,
  };
}

const FOOTER = '\n\n**THIS IS ARITHMETIC ON THE LABEL FIGURES. IT DOES NOT SET A DOSE FOR YOU.** The label figure is for adults. For children the lidocaine label says the maximum is determined by the child\'s age and weight, so confirm with pharmacy. Count every site and every earlier injection toward the same total. Use plain solution without epinephrine in the penis (end-artery territory).';

export const PEN_LA_MAX_CALCULATOR = {
  id: 'pen-la-max',
  title: 'Local Anesthetic Maximum Dose',
  subtitle: 'Plain lidocaine from the FDA label, with the bupivacaine label statement',
  description: 'Enter the weight in kilograms. The tool prints the label maximum for plain lidocaine (no epinephrine) as mg and as mL of 1% and 2%. Bupivacaine is shown as the label statement only, because the label gives no mg/kg figure.',
  fields: [
    { name: 'weight', label: 'Weight', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'kg',
      description: 'Measured or best-estimate weight in kilograms.' },
  ],
  results: [],
  thresholdNote: 'Lidocaine HCl injection without epinephrine: maximum individual dose 4.5 mg/kg, and in general the total does not exceed 300 mg (Hospira label, DailyMed). Bupivacaine plain: dosages are a guide for the average adult, may be repeated once every three hours, do not exceed 400 mg in 24 hours, and the maximum is individualized by size and physical status; the label has no mg/kg dosing statement (Eugia label, DailyMed). A 2025 systematic review of penile-block toxicity quotes lower maximums without epinephrine, lidocaine 3 mg/kg and bupivacaine 2 mg/kg, citing a secondary reference (Christie et al.); the lower figure is the more cautious. Both figures are shown. The label for the epinephrine product says to restrict epinephrine solutions in areas supplied by end arteries, including the penis.',
  citations: [
    'Lidocaine Hydrochloride Injection, USP (Hospira). DailyMed setid 3b2dd84e-cee8-4e58-d494-395a65a353a0. https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/3b2dd84e-cee8-4e58-d494-395a65a353a0.xml. Section 2.6: 4.5 mg/kg, in general 300 mg; end-artery warning.',
    'Bupivacaine Hydrochloride Injection (Eugia US LLC). DailyMed setid ffecf450-1f01-4721-8e10-251385852612. https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/ffecf450-1f01-4721-8e10-251385852612.xml. 400 mg in 24 hours; no mg/kg dosing statement.',
    'Bupivacaine Hydrochloride and Epinephrine Injection (Hospira). DailyMed setid bb44c7e1-d911-4788-908f-09b7b271969b. https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/bb44c7e1-d911-4788-908f-09b7b271969b.xml. End-artery warning (penis named).',
    'Local anesthetic systemic toxicity induced by penile nerve block: a systematic review. 2025. PMC12440524. https://pmc.ncbi.nlm.nih.gov/articles/PMC12440524. Quotes lidocaine 3 mg/kg and bupivacaine 2 mg/kg maximums without epinephrine, attributed to a secondary reference (Christie et al.).',
  ],
  computeResult(values: Record<string, number>) {
    const w = values.weight;
    if (!pos(w)) {
      return { value: 'Enter a weight', label: 'Local anesthetic maximum', colorVar: '--color-warning',
        description: '**NO WEIGHT YET**\n\nEnter the weight in kilograms. Nothing is calculated from an empty form.' };
    }
    const r = lidocainePlainMax(w);
    if (!r.valid) {
      return { value: 'Check the weight', label: 'Outside the entry range', colorVar: '--color-danger',
        description: `**WEIGHT ${fmt(w, 2)} KG IS OUTSIDE ${PEN_WEIGHT_ENTRY.min} TO ${PEN_WEIGHT_ENTRY.max} KG.**\n\nCheck the unit and the entry. No volumes are shown.` };
    }
    const ws = fmt(r.weightKg, 2);
    const capLine = r.capApplies
      ? `4.5 mg/kg gives ${down(r.mgByWeight, 1)} mg, which is above the 300 mg total, so the **300 mg** total applies`
      : `4.5 mg/kg gives **${down(r.mgByWeight, 1)} mg**, which is under the 300 mg total`;
    const mlRows = r.ml.map((m) => `**${down(m.ml, 1)} mL** of ${m.percent}% plain lidocaine (${m.mgPerMl} mg/mL)`);
    const cautiousRows = r.cautiousMl.map((m) => `**${down(m.ml, 1)} mL** of ${m.percent}% plain lidocaine (${m.mgPerMl} mg/mL)`);
    const danger = r.belowAdultBlock
      ? `**DANGER: A STANDARD ADULT BLOCK VOLUME MAY EXCEED THIS PATIENT'S MAXIMUM.** Reduce the volume and involve pharmacy or anesthesia before injecting.\n\n`
      : '';
    const bupi = list([
      'Dosages in the label table are a guide for the average adult, and may be repeated once every three hours',
      'Do not exceed a total daily dosage of **400 mg in 24 hours**',
      'The maximum is individualized after evaluating size and physical status',
      'This label has no mg/kg dosing statement, so no weight calculation is shown',
    ]);
    return {
      value: `${down(r.maxMg, 0)} mg plain lidocaine, adult label figure (more cautious figure ${down(r.cautiousMg, 0)} mg)`,
      label: `Adult label figure for ${ws} kg`,
      colorVar: r.belowAdultBlock ? '--color-danger' : '--color-warning',
      description: `${danger}**ADULT LABEL FIGURE: PLAIN LIDOCAINE (NO EPINEPHRINE) FOR ${ws} KG:**\n${list([capLine])}\n\n**MAXIMUM VOLUME AT THE LABEL FIGURE (FROM THE UNROUNDED MG):**\n${list(mlRows)}\n\n**MORE CAUTIOUS FIGURE (2025 SYSTEMATIC REVIEW, LIDOCAINE ${LIDOCAINE_CAUTIOUS_MG_PER_KG} MG/KG WITHOUT EPINEPHRINE):**\n${list([`**${down(r.cautiousMg, 0)} mg** for ${ws} kg`, ...cautiousRows])}\n\n**BUPIVACAINE PLAIN (LABEL STATEMENT, NOT CALCULATED):**\n${bupi}${FOOTER}`,
    };
  },
};
