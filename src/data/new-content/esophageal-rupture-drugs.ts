// myMedKitt: Esophageal perforation dosing rows added to existing drugs. Adult fixed doses only.

import type { DrugDose } from '../drug-store.js';

export const ADDITIONS_ESOPHAGEAL_RUPTURE: { drugId: string; dosing: DrugDose[]; indications?: string[] }[] = [
  { drugId: 'piperacillin-tazobactam', indications: ['Esophageal perforation'], dosing: [{ indication: 'Esophageal perforation', regimen: 'Adult, critically ill: **IV:** 4.5 g every 6 hours (WSES abdominal infection dose; no trial defines the regimen for the esophagus). Reduce later doses for creatinine clearance 40 mL/min or less; do not delay the first dose.' }] },
  { drugId: 'pantoprazole', indications: ['Esophageal perforation'], dosing: [{ indication: 'Esophageal perforation', regimen: 'Adult: **IV:** 40 mg once daily. This is the US label IV dose (for reflux disease); the esophageal guideline advises a proton pump inhibitor without naming a dose.' }] },
  { drugId: 'fluconazole', indications: ['Esophageal perforation, antifungal'], dosing: [{ indication: 'Esophageal perforation, antifungal', regimen: 'High-risk adult only, not critically ill, no recent azole: **Loading:** 800 mg IV. **Maintenance:** 400 mg daily (IDSA 2016). Critically ill: use an echinocandin. Check QT and interacting drugs.' }] },
];
