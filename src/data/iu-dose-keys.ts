// Which "<n> IU/kg" doses on consult cards open the weight calculator, and exactly what it shows.
// IU doses are listed one by one, not matched by unit like mg/kg, because the text alone is not safe to calculate from:
// 4-factor PCC has a maximum dose and INR tiers the sentence does not carry, and "1 IU/kg raises level ~2%" is not a dose.
// An IU dose that is not listed stays plain text. If a card's dose is edited, its key disappears instead of showing the old number.
// PCC tiers and maximums, and the RIG dose, mirror drug-store.ts (scripts/iu-dose-keys.test.ts holds them equal).
// Keyed on node id in code, not a node field, for the same reason as dose-calc-optout.ts.

import type { WeightCalc } from './drug-store.js';

export interface IuDoseKey {
  dose: string;        // the number as written, en dash or hyphen alike: "50" or "25-50"
  line?: string;       // the line must contain this text (two products on one card)
  calcs: WeightCalc[];
}

const iu = (dosePerKg: number, label?: string, maxDose?: number): WeightCalc =>
  ({ dosePerKg, unit: 'IU', ...(maxDose ? { maxDose } : {}), label: label ?? `${dosePerKg} IU/kg` });

const PCC_25 = iu(25, 'INR 2\u20133.9', 2500);
const PCC_35 = iu(35, 'INR 4\u20136', 3500);
const PCC_50 = iu(50, 'INR >6', 5000);
const PCC_BY_INR: IuDoseKey = { dose: '25-50', calcs: [PCC_25, PCC_35, PCC_50] };
const RIG: IuDoseKey[] = [{ dose: '20', calcs: [iu(20)] }];
const CALCITONIN: IuDoseKey[] = [{ dose: '4', calcs: [iu(4)] }];

export const IU_DOSE_KEYS: Readonly<Record<string, readonly IuDoseKey[]>> = {
  'ich-warfarin-rev': [PCC_BY_INR],
  'ich-dabi-rev': [
    { dose: '50', line: '4-Factor PCC', calcs: [iu(50, '4-Factor PCC', 5000)] },
    { dose: '50', line: 'FEIBA', calcs: [iu(50, 'Activated PCC (FEIBA)')] },
  ],
  'ich-xa-rev': [{ dose: '50', calcs: [iu(50, '4-Factor PCC', 5000)] }],
  'bt-pcc': [
    { dose: '25', calcs: [PCC_25] },
    { dose: '35', calcs: [PCC_35] },
    { dose: '50', calcs: [PCC_50] },
    PCC_BY_INR,
  ],
  'bt-quick-reference': [PCC_BY_INR],
  'teg-tx-factors': [{ dose: '25-50', calcs: [iu(25, 'Low end', 5000), iu(50, 'High end', 5000)] }],
  'rabies-full-pep': RIG,
  'rabies-immunocomp-pep': RIG,
  'mb-rabies-pep': RIG,
  'ti-rabies': RIG,
  'ca-hyper-severe': CALCITONIN,
  'onc-hyperca-treat': CALCITONIN,
  'pee-hyper-ca': CALCITONIN,
  'coag-deep-tissue-bleeding-pattern': [
    { dose: '50', line: 'factor VIII', calcs: [iu(50, 'Factor VIII')] },
    { dose: '100', line: 'factor IX', calcs: [iu(100, 'Factor IX')] },
  ],
  'dic-antithrombin-tm': [{ dose: '30', calcs: [iu(30, '30 IU/kg/day')] }],
};

/** An IU dose as written. Capture group 1 = the number or range. */
export const IU_DOSE_SOURCE = '(?<![\\d.,])(\\d+(?:\\.\\d+)?(?:\\s*[-\u2013]\\s*\\d+(?:\\.\\d+)?)?)\\s*IU\\/kg(?:\\/day)?(?![\\w/])';

// A limit or the evidence note repeats the number but is not the order.
const NOT_THE_ORDER = /^\s*\*\*Basis for|exceed/i;

/** The calculator rows for an IU dose on this card, or null to leave it as plain text. `line` is the whole line it sits in. */
export function iuDoseCalcs(nodeId: string | undefined, dose: string, line: string): WeightCalc[] | null {
  const keys = nodeId ? IU_DOSE_KEYS[nodeId] : undefined;
  if (!keys || NOT_THE_ORDER.test(line)) return null;
  const want = dose.replace(/\s/g, '').replace('\u2013', '-');
  return keys.find((k) => k.dose === want && (!k.line || line.includes(k.line)))?.calcs ?? null;
}
