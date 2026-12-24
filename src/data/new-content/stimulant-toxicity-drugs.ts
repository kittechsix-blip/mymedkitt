// myMedKitt: Stimulant Toxicity: one dosing row added to the existing sodium bicarbonate entry.
// Source: 2025 AHA CPR and ECC guidelines, Part 10, Table 4.

import type { DrugDose } from '../drug-store.js';

export const ADDITIONS_STIMULANT_TOXICITY: { drugId: string; dosing: DrugDose[]; indications?: string[] }[] = [
  {
    drugId: 'sodium-bicarbonate',
    indications: ['Cocaine toxicity with wide QRS'],
    dosing: [
      {
        indication: 'Cocaine toxicity: wide QRS or wide-complex tachycardia',
        regimen: '**Adult:** 50-150 mEq IV\n**Child:** 1-3 mEq/kg IV, not above the adult dose\n**Infusion:** 150 mEq/L solution at 1-3 mL/kg/hr\nWatch for high sodium, alkalemia, low potassium and low chloride.',
        weightCalc: [
          { dosePerKg: 1, unit: 'mEq', maxDose: 150, label: 'Child, low end (1 mEq/kg)' },
          { dosePerKg: 3, unit: 'mEq', maxDose: 150, label: 'Child, high end (3 mEq/kg)' },
        ],
      },
    ],
  },
];
