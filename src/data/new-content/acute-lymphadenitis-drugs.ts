// myMedKitt: Cat-scratch disease dosing added to azithromycin.
// Source: IDSA 2014 skin and soft tissue infection guideline (Stevens 2014).

import type { DrugDose } from '../drug-store.js';

export const ADDITIONS_ACUTE_LYMPHADENITIS: { drugId: string; dosing: DrugDose[]; indications?: string[] }[] = [
  {
    drugId: 'azithromycin',
    indications: ['Cat-scratch disease'],
    dosing: [
      {
        indication: 'Cat-scratch disease',
        regimen: 'Over 45 kg: 500 mg PO on day 1, then 250 mg daily for 4 more days. Under 45 kg: 10 mg/kg on day 1, then 5 mg/kg daily for 4 more days (IDSA 2014). Once a day.',
        weightCalc: [
          { dosePerKg: 10, unit: 'mg', maxDose: 500, label: 'Day 1, once' },
          { dosePerKg: 5, unit: 'mg', maxDose: 250, label: 'Days 2 to 5, once daily' },
        ],
      },
    ],
  },
];
