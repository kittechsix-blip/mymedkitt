// myMedKitt: malignant hyperthermia dantrolene dose sheet. Weight in; dose, vials and mixing volume out for both US products.
// Dose per kg: MHAUS emergency treatment page (2.5 mg/kg) and the FDA labels (at least 1 mg/kg, cumulative 10 mg/kg).
// Vials: Dantrium and Revonto 20 mg mixed with 60 mL sterile water; Ryanodex 250 mg mixed with 5 mL (50 mg/mL).

export const MH_DANTROLENE_PRODUCTS = {
  twenty: { vialMg: 20, mixMl: 60 },
  ryanodex: { vialMg: 250, mixMl: 5 },
} as const;
export const MH_FIRST_DOSE_MHAUS = 2.5;
export const MH_FIRST_DOSE_LABEL_MIN = 1;
export const MH_CUMULATIVE_MAX = 10;
export const MH_MAINTENANCE = 1;
export const MH_WEIGHT_RANGE_KG = { min: 1, max: 300 } as const;

export interface MhProductSheet { vials: number; mixMl: number; giveMl: number; }
export interface MhDantroleneResult {
  valid: boolean;
  doseMg: number;
  cumulativeMaxMg: number;
  maintenanceMg: number;
  twenty: MhProductSheet;
  ryanodex: MhProductSheet;
}

// Rounds off floating-point noise only, so 20.000000001 mg is one vial and not two.
const vialsFor = (mg: number, vialMg: number) => Math.ceil(Math.round((mg / vialMg) * 1e9) / 1e9);

function sheet(mg: number, p: { vialMg: number; mixMl: number }): MhProductSheet {
  const vials = vialsFor(mg, p.vialMg);
  return { vials, mixMl: vials * p.mixMl, giveMl: (mg / p.vialMg) * p.mixMl };
}

export function mhDantrolene(weightKg: number, mgPerKg: number): MhDantroleneResult {
  const valid = Number.isFinite(weightKg) && weightKg >= MH_WEIGHT_RANGE_KG.min && weightKg <= MH_WEIGHT_RANGE_KG.max;
  const doseMg = weightKg * mgPerKg;
  return {
    valid,
    doseMg,
    cumulativeMaxMg: weightKg * MH_CUMULATIVE_MAX,
    maintenanceMg: weightKg * MH_MAINTENANCE,
    twenty: sheet(doseMg, MH_DANTROLENE_PRODUCTS.twenty),
    ryanodex: sheet(doseMg, MH_DANTROLENE_PRODUCTS.ryanodex),
  };
}

const n = (v: number) => v.toLocaleString('en-US', { maximumFractionDigits: 1 });
// Ryanodex volumes are small (1 kg at 1 mg/kg is 0.02 mL), so they print to 2 decimals.
const n2 = (v: number) => v.toLocaleString('en-US', { maximumFractionDigits: 2 });

export const MH_DANTROLENE_CALCULATOR = {
  id: 'mh-dantrolene',
  title: 'Dantrolene Dose',
  subtitle: 'Malignant hyperthermia: dose, vials and mixing',
  description: 'Enter the weight in kilograms. The dose is the same mg/kg in children and adults. Check every number before you draw it up.',
  fields: [
    { name: 'weight', label: 'Weight', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'kg' },
    { name: 'dose', label: 'First dose', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: '2.5 mg/kg (MHAUS)', points: 2.5 },
        { label: '1 mg/kg (FDA label minimum)', points: 1 },
      ] },
  ],
  results: [],
  thresholdNote: 'Repeat until CO2 falls, rigidity eases or the heart rate drops. More than 10 mg/kg with no response: look for another diagnosis. Mix with sterile water only and use within 6 hours.',
  citations: [
    'MHAUS. Emergency Treatment for an Acute MH Event. https://www.mhaus.org/healthcare-professionals/managing-a-crisis/ (2.5 mg/kg rapidly, repeat as needed; 20 mg vial in 60 mL; 250 mg vial in 5 mL.)',
    'DANTRIUM Intravenous prescribing information, Par Health, DailyMed 4df35098-8702-46be-ac67-30cfdf1aa570 (minimum 1 mg/kg, to 10 mg/kg cumulative; 20 mg in 60 mL sterile water; pediatric dose same as adult).',
    'RYANODEX prescribing information, Eagle Pharmaceuticals, DailyMed 8f7b3ac0-604d-4c78-b545-5e0f8ea3d698 (minimum 1 mg/kg, to 10 mg/kg; 250 mg in 5 mL sterile water, 50 mg/mL).',
    'REVONTO prescribing information, DailyMed 3edcfad5-00ad-7587-e063-6394a90addf3 (20 mg vial, 60 mL sterile water).',
  ],
  computeResult(values: Record<string, number>) {
    const w = values.weight;
    if (!w) {
      return { value: 'Enter a weight', label: 'Dantrolene', colorVar: '--color-warning',
        description: '**NO WEIGHT YET:** enter the weight in kilograms.' };
    }
    const perKg = values.dose || MH_FIRST_DOSE_MHAUS;
    const r = mhDantrolene(w, perKg);
    if (!r.valid) {
      return { value: 'Check the weight', label: 'No dose shown', colorVar: '--color-danger',
        description: `**CHECK THE WEIGHT:** this tool covers ${MH_WEIGHT_RANGE_KG.min} to ${MH_WEIGHT_RANGE_KG.max} kg. Check the entry and that it is in kilograms, not pounds.` };
    }
    return {
      value: `${n(r.doseMg)} mg`,
      label: `${perKg} mg/kg for ${n(w)} kg`,
      colorVar: '--color-danger',
      description: [
        `**DANTRIUM OR REVONTO (20 mg vial):** ${r.twenty.vials} ${r.twenty.vials === 1 ? 'vial' : 'vials'}. Add 60 mL sterile water to each vial (${n(r.twenty.mixMl)} mL of water in all) and shake until clear. Give ${n(r.twenty.giveMl)} mL of the mixed solution.`,
        `**RYANODEX (250 mg vial):** ${r.ryanodex.vials} ${r.ryanodex.vials === 1 ? 'vial' : 'vials'}. Add 5 mL sterile water to each vial (50 mg/mL, orange suspension) and shake. Give ${n2(r.ryanodex.giveMl)} mL.`,
        `**REPEAT:** as often as needed until CO2 falls, rigidity eases or the heart rate drops. Total dose to date up to **${n(r.cumulativeMaxMg)} mg** (10 mg/kg). Beyond that, look for another diagnosis.`,
        `**AFTER THE CRISIS:** ${n(r.maintenanceMg)} mg (1 mg/kg) every 4 to 6 hours for at least 24 hours (MHAUS).`,
        '**MIXING:** sterile water for injection only, no saline or dextrose. Use within 6 hours. Protect from light. Watch the IV site: the mixture burns tissue if it leaks.',
      ].join('\n\n'),
    };
  },
};
