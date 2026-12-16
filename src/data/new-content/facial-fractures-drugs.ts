// Facial Fractures consult: adult dosing rows added to existing drugs. No new drug entries.
// Both doses come from ONE source: the Orlando Regional Medical Center evidence-based guideline "Antibiotic administration in facial and skull fractures" (revised 24 Feb 2021, Level 3 on its own scale, institutional, not peer reviewed).
// SIS and AAST name no dose. SIS advises no antibiotics beyond 24 hours after surgery; AAST allows 24 hours or less for open mandible, contaminated and posterior-table frontal sinus fractures.
// ampicillin-sulbactam is defined centrally in facial-swelling-drugs.ts; this adds a row to it. Hints used in the tree: "open mandible fracture" and "operative facial fracture".

import type { DrugEntry, DrugDose } from '../drug-store.js';

const SOURCE = ' Institutional guideline (Orlando Regional Medical Center, 2021, Level 3, not peer reviewed). SIS recommends no antibiotics beyond 24 hours after surgery; AAST (expert opinion) allows 24 hours or less for open mandible fractures.';

export const DRUGS_FACIAL_FRACTURES: DrugEntry[] = [];

export const ADDITIONS_FACIAL_FRACTURES: { drugId: string; dosing: DrugDose[]; indications?: string[] }[] = [
  {
    drugId: 'ampicillin-sulbactam',
    indications: ['Open mandible fracture (adult, 24 hours after surgery)'],
    dosing: [{
      indication: 'Open mandible fracture, adult (24 hours after surgery)',
      regimen: '3 g IV every 6 hours for 24 hours after surgery. Open means the fracture communicates with the mouth or a tooth-bearing segment. Penicillin allergy: AAST names clindamycin, no dose given; per local protocol.' + SOURCE,
    }],
  },
  {
    drugId: 'cefazolin',
    indications: ['Operative facial fracture, other than open mandible (adult, 24 hours after surgery)'],
    dosing: [{
      indication: 'Operative facial fracture, adult, other than open mandible (24 hours after surgery)',
      regimen: '1 g IV every 8 hours for 24 hours after surgery. Contraindicated with IgE-mediated cephalosporin allergy.' + SOURCE,
    }],
  },
];
