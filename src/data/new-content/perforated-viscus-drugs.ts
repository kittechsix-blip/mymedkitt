// myMedKitt: Perforated viscus dosing rows added to existing drugs. Adult fixed doses only.

import type { DrugDose } from '../drug-store.js';

export const ADDITIONS_PERFORATED_VISCUS: { drugId: string; dosing: DrugDose[]; indications?: string[] }[] = [
  { drugId: 'piperacillin-tazobactam', indications: ['Perforated viscus'], dosing: [{ indication: 'Perforated viscus', regimen: 'Adult, critically ill: **IV:** 4.5 g every 6 hours (WSES 2017). Label dose for abdominal infection: 3.375 g every 6 hours. Reduce later doses for creatinine clearance 40 mL/min or less; do not delay the first dose.' }] },
  { drugId: 'ceftriaxone', indications: ['Perforated viscus'], dosing: [{ indication: 'Perforated viscus', regimen: 'Adult, not critically ill: **IV:** 2 g every 24 hours, with metronidazole (WSES 2017).' }] },
  { drugId: 'metronidazole', indications: ['Perforated viscus'], dosing: [{ indication: 'Perforated viscus', regimen: 'Adult: **IV:** 500 mg every 6 hours, with ceftriaxone or ciprofloxacin (WSES 2017).' }] },
  { drugId: 'pantoprazole', indications: ['Perforated viscus'], dosing: [{ indication: 'Perforated viscus', regimen: 'Adult: **IV:** 40 mg once daily. This is the US label IV dose (for reflux disease); the ulcer perforation guideline advises a proton pump inhibitor without naming a dose.' }] },
  { drugId: 'fluconazole', indications: ['Perforated viscus, antifungal'], dosing: [{ indication: 'Perforated viscus, antifungal', regimen: 'High-risk adult only, not critically ill, no recent azole: **Loading:** 800 mg IV. **Maintenance:** 400 mg daily (IDSA 2016). Critically ill: use an echinocandin. Check QT and interacting drugs.' }] },
];
