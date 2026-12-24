// myMedKitt: Urticaria drugs. New entry (loratadine) and dosing rows added to existing entries.

import type { DrugEntry, DrugDose } from '../drug-store.js';

const ZUBERBIER = 'Zuberbier T, et al. The international EAACI/GA2LEN/EuroGuiDerm/APAAACI guideline for urticaria. Allergy. 2022;77(3):734-766. doi:10.1111/all.15090';

const LORATADINE: DrugEntry = {
  id: 'loratadine',
  name: 'Loratadine',
  genericName: 'Loratadine',
  drugClass: 'Second-generation H1 antihistamine',
  route: 'PO',
  indications: ['Urticaria'],
  dosing: [
    {
      indication: 'Urticaria',
      regimen: '10 mg PO once daily (age 6 years and older). Under 6 years: the label says to ask a doctor. Preferred antihistamine in pregnancy by the urticaria guideline. Increasing up to four times the standard dose is off-label.',
    },
  ],
  contraindications: ['Previous allergic reaction to loratadine'],
  cautions: ['Liver or kidney disease may need a different dose.'],
  monitoring: 'Wheal and itch control. Sleepiness at higher doses.',
  citations: [
    'Loratadine tablets, over-the-counter drug label. DailyMed set id 0038bc38-c205-4d8d-ab78-1abbcd76829e.',
    ZUBERBIER,
  ],
};

export const DRUGS_URTICARIA: DrugEntry[] = [LORATADINE];

export const ADDITIONS_URTICARIA: { drugId: string; dosing: DrugDose[]; indications?: string[] }[] = [
  {
    drugId: 'prednisone',
    indications: ['Urticaria (short course)'],
    dosing: [
      {
        indication: 'Urticaria, short course (adult)',
        regimen: 'Not routine. The urticaria guideline allows a short course, 10 days at most, and states no mg dose for acute urticaria. An ED trial tested 40 mg PO daily for 4 days with levocetirizine and found no added benefit (Barniol 2018).',
      },
    ],
  },
  {
    drugId: 'cetirizine',
    indications: ['Urticaria (child under 6 years)'],
    dosing: [
      {
        indication: 'Urticaria, child under 6 years',
        regimen: `**6 to 11 months:** 2.5 mg PO once daily
**12 to 23 months:** 2.5 mg PO once daily; may give 2.5 mg every 12 hours
**2 to 5 years:** 2.5 mg PO once daily; most 5 mg per day
Label dosing for chronic urticaria (cetirizine oral solution).`,
      },
    ],
  },
];
