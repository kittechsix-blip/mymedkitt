// myMedKitt: Neonatal Jaundice: one dosing row added to the existing IVIG entry.
// Source: AAP 2022 hyperbilirubinemia guideline (Kemper 2022), Key Action Statement 21.

import type { DrugDose } from '../drug-store.js';

export const ADDITIONS_NEONATAL_JAUNDICE: { drugId: string; dosing: DrugDose[]; indications?: string[] }[] = [
  {
    drugId: 'ivig',
    indications: ['Neonatal isoimmune hemolytic hyperbilirubinemia (escalation of care)'],
    dosing: [
      {
        indication: 'Neonatal isoimmune hemolytic hyperbilirubinemia (escalation of care)',
        regimen: '0.5-1 g/kg IV over 2 hours; may repeat in 12 hours. Only with a positive direct antiglobulin test and total bilirubin at or above the escalation level (AAP 2022, option). Benefit is unclear; observational studies link it to necrotizing enterocolitis. Phototherapy and escalation continue; it does not replace exchange transfusion.',
        weightCalc: [
          { dosePerKg: 0.5, unit: 'g', label: 'Low dose (0.5 g/kg)' },
          { dosePerKg: 1, unit: 'g', label: 'High dose (1 g/kg)' },
        ],
      },
    ],
  },
];
