// myMedKitt: Superficial vein thrombosis dose rows added to existing drug entries.
// Fondaparinux: CALISTO (Decousus 2010) and the FDA label. Rivaroxaban: SURPRISE (Beyer-Westendorf 2017), off-label.

import type { DrugDose } from '../drug-store.js';

export const ADDITIONS_SUPERFICIAL_VEIN_THROMBOSIS: { drugId: string; dosing: DrugDose[]; indications?: string[] }[] = [
  {
    drugId: 'fondaparinux',
    indications: ['Superficial vein thrombosis of the leg'],
    dosing: [
      {
        indication: 'Superficial vein thrombosis of the leg',
        regimen: '2.5 mg SC once daily for 45 days, for a clot 5 cm or longer and 3 cm or more from a deep vein (ESVS 2021; CALISTO). Contraindicated with creatinine clearance under 30 mL/min, active major bleeding, bacterial endocarditis, and at this dose under 50 kg (US label).',
      },
    ],
  },
  {
    drugId: 'rivaroxaban',
    indications: ['Superficial vein thrombosis of the leg'],
    dosing: [
      {
        indication: 'Superficial vein thrombosis of the leg',
        regimen: '10 mg PO once daily for 45 days (off-label; SURPRISE 2017: non-inferior to fondaparinux in higher-risk clots above the knee). Not for a clot within 3 cm of the saphenofemoral junction, or with significant kidney or liver impairment (excluded from the trial).',
      },
    ],
  },
];
