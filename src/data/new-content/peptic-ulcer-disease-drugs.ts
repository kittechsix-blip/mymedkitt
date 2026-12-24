// myMedKitt: Peptic ulcer and reflux dose rows added to famotidine. Doses: famotidine tablets US label (DailyMed).

import type { DrugDose } from '../drug-store.js';

export const ADDITIONS_PEPTIC_ULCER_DISEASE: { drugId: string; dosing: DrugDose[]; indications?: string[] }[] = [
  {
    drugId: 'famotidine',
    indications: ['GERD (symptomatic, nonerosive)', 'Peptic ulcer disease'],
    dosing: [
      {
        indication: 'GERD (symptomatic, nonerosive)',
        regimen: '20 mg PO twice daily for up to 6 weeks (40 kg or more, normal kidney function). Creatinine clearance 30 to 60: 20 mg once daily. Below 30: 20 mg every other day.',
      },
      {
        indication: 'Peptic ulcer disease',
        regimen: 'Duodenal ulcer: 40 mg PO once daily or 20 mg twice daily. Gastric ulcer: 40 mg once daily. Up to 8 weeks (40 kg or more, normal kidney function). Creatinine clearance 30 to 60: 20 mg once daily or 40 mg every other day. Below 30: 20 mg every other day.',
      },
    ],
  },
];
