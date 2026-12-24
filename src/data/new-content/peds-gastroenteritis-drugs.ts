// myMedKitt: Gastroenteritis in children: one dosing row added to ondansetron.
// Doses: Canadian Paediatric Society practice point on oral ondansetron.

import type { DrugDose } from '../drug-store.js';

export const ADDITIONS_PEDS_GASTROENTERITIS: { drugId: string; dosing: DrugDose[]; indications?: string[] }[] = [
  {
    drugId: 'ondansetron',
    dosing: [
      {
        indication: 'Pediatric gastroenteritis, single oral dose (6 months and older)',
        regimen: '0.15 mg/kg PO once, max 8 mg. By weight: 8 to 15 kg 2 mg, 15 to 30 kg 4 mg, over 30 kg 6 to 8 mg. Start oral rehydration 15 to 30 minutes later. Not routine when moderate to severe diarrhea is the main problem (Canadian Paediatric Society).',
        weightCalc: { dosePerKg: 0.15, unit: 'mg', maxDose: 8 },
      },
    ],
  },
];
