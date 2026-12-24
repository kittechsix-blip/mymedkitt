// myMedKitt: Heart block drugs. Dosing row added to the existing isoproterenol entry.
// Dose: 2018 ACC/AHA/HRS bradycardia guideline, Table 8.

import type { DrugDose } from '../drug-store.js';

export const ADDITIONS_HEART_BLOCK: { drugId: string; dosing: DrugDose[]; indications?: string[] }[] = [
  {
    drugId: 'isoproterenol',
    indications: ['Symptomatic bradycardia or AV block (adult)'],
    dosing: [
      {
        indication: 'Symptomatic bradycardia or AV block (adult)',
        regimen: 'Bolus 20-60 mcg IV, followed by doses of 10-20 mcg, or infusion of 1-20 mcg/min titrated to heart rate. Use when coronary ischemia is unlikely. Watch for ischemic chest pain (2018 ACC/AHA/HRS).',
      },
    ],
  },
];
