// myMedKitt: pediatric bradycardia epinephrine dose.
// Source: 2025 AHA/AAP PALS, Figure 6 (doi:10.1161/CIR.0000000000001368); repeat interval from Strangio 2025 (doi:10.3390/children12121580).

import type { DrugDose } from '../drug-store.js';

export const ADDITIONS_PEDIATRIC_BRADYCARDIA: { drugId: string; dosing: DrugDose[]; indications?: string[] }[] = [
  {
    drugId: 'epinephrine',
    indications: ['Pediatric bradycardia with poor perfusion'],
    dosing: [
      {
        indication: 'Pediatric bradycardia with poor perfusion',
        regimen: '**IV/IO:** 0.01 mg/kg of 0.1 mg/mL (0.1 mL/kg), max 1 mg (10 mL).\nRepeat every 3-5 minutes if needed.\nAfter oxygen and ventilation; start CPR if heart rate is under 60.\nDo not give 1 mg/mL undiluted IV.',
        weightCalc: { dosePerKg: 0.01, unit: 'mg', maxDose: 1, label: 'Child, IV/IO', concentration: { amount: 0.1, perMl: 1, displayName: '0.1 mg/mL' } },
      },
    ],
  },
];
