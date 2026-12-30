// myMedKitt: clonidine and guanfacine overdose dosing added to naloxone.
// Sources: naloxone injection prescribing information (Baxter); Seger & Loden 2018 (PMID 29544366);
// nicardipine injection prescribing information.

import type { DrugDose } from '../drug-store.js';

export const ADDITIONS_CLONIDINE_TOXICITY: { drugId: string; dosing: DrugDose[]; indications?: string[] }[] = [
  {
    drugId: 'naloxone',
    indications: ['Clonidine or guanfacine overdose'],
    dosing: [
      {
        indication: 'Clonidine or guanfacine overdose',
        regimen: '**Adult:** 0.4-2 mg IV, repeat every 2-3 minutes. No response after 10 mg: question the diagnosis.\n**Child:** 0.1 mg/kg IV (max 2 mg).\n**Child still sleepy:** one poison center study gave 10 mg IV bolus. Weak evidence; discuss with Poison Control.\nResponse is variable. Keep supporting breathing and watch blood pressure.',
        weightCalc: { dosePerKg: 0.1, unit: 'mg', maxDose: 2, label: 'Child, clonidine or guanfacine' },
      },
    ],
  },
  {
    drugId: 'nicardipine',
    indications: ['Clonidine or guanfacine overdose: severe hypertension'],
    dosing: [
      {
        indication: 'Clonidine or guanfacine overdose: severe hypertension',
        regimen: 'Only for organ injury. Short infusion; stop as the pressure settles, because low blood pressure can follow.\n**Adult:** 5 mg/h IV, increase by 2.5 mg/h every 5-15 minutes, max 15 mg/h.\n**Child:** one reported toddler with guanfacine overdose was started at 0.5 mcg/kg/min on Poison Control advice. Discuss with Poison Control or the pediatric ICU. (Assali DR, et al. Cureus. 2025;17(6):e85261.)',
      },
    ],
  },
];
