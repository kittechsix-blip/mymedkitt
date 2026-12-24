// myMedKitt: dantrolene drug entry for malignant hyperthermia (new entry; no entry existed).
// Sources: MHAUS emergency treatment and post-acute pages; FDA labels for Dantrium IV, Revonto and Ryanodex (opened 2026-12-24).
// mg/kg values are per dose, never per day, so no dailyDivided.

import type { DrugEntry } from '../drug-store.js';

const DANTROLENE: DrugEntry = {
  id: 'dantrolene',
  name: 'Dantrolene (Dantrium IV, Revonto, Ryanodex)',
  genericName: 'Dantrolene sodium',
  drugClass: 'Skeletal muscle relaxant (ryanodine receptor antagonist)',
  route: 'IV',
  indications: ['Malignant hyperthermia crisis', 'Malignant hyperthermia, after the crisis'],
  dosing: [
    {
      indication: 'Malignant hyperthermia crisis',
      regimen: '**MHAUS:** 2.5 mg/kg IV rapidly through a large-bore IV. Repeat as often as needed until end-tidal CO2 falls, rigidity eases or the heart rate drops. More than 10 mg/kg may be needed for persistent rigidity; if more than 10 mg/kg does not help, consider another diagnosis.\n\n**FDA labels (Dantrium IV, Ryanodex):** at least 1 mg/kg by rapid IV push, continued until symptoms settle or a cumulative 10 mg/kg is reached. Children get the same mg/kg dose as adults.\n\n**Dantrium and Revonto (20 mg vial):** add 60 mL sterile water for injection to each vial and shake until clear. Not compatible with saline or dextrose. Use within 6 hours. Each vial carries 3 g mannitol.\n\n**Ryanodex (250 mg vial):** add 5 mL sterile water (50 mg/mL, orange suspension). Use within 6 hours. Do not dilute or move to another container.\n\nVials and volumes by weight: [Dantrolene Dose](#/calculator/mh-dantrolene)',
      weightCalc: [
        { dosePerKg: 2.5, unit: 'mg', label: 'MHAUS first dose (2.5 mg/kg)' },
        { dosePerKg: 1, unit: 'mg', label: 'FDA label minimum first dose (1 mg/kg)' },
        { dosePerKg: 10, unit: 'mg', label: 'Cumulative ceiling on the label (10 mg/kg)' },
      ],
    },
    {
      indication: 'Malignant hyperthermia, after the crisis',
      regimen: '1 mg/kg IV every 4 to 6 hours for at least 24 hours and sometimes longer, watching for relapse (MHAUS). Stop, or space to every 8 or 12 hours, when all hold: stable for 24 hours, core temperature below 38 C, CK falling, no myoglobinuria, rigidity gone. Bolus or infusion: no evidence either is better.',
      weightCalc: { dosePerKg: 1, unit: 'mg', label: 'Maintenance dose (1 mg/kg per dose)' },
    },
  ],
  contraindications: [],
  cautions: [
    'Do not combine with a calcium channel blocker such as verapamil in an MH crisis: cardiovascular collapse with marked hyperkalemia has been reported.',
    'The high pH of the mixture causes tissue death if it leaks out of the vein. Use a large vein and watch the site; thrombophlebitis occurs.',
    'Muscle weakness, trouble swallowing and drowsiness can last up to 48 hours: assist walking and do not allow driving.',
    'Pulmonary edema has been reported with the volume and mannitol of the 20 mg product. Ryanodex has too little mannitol to keep up urine output, so give a diuretic for myoglobinuria.',
    'Breastfeeding is not recommended during treatment with Ryanodex and for 3 days after.',
  ],
  monitoring: 'Core temperature, end-tidal CO2, heart rate, ECG. Potassium, pH, lactate and CK every 8 hours until stable. Urine output and color. Watch the IV site.',
  notes: 'Dantrolene stops calcium release from the sarcoplasmic reticulum. Before dantrolene the mortality of an MH crisis was about 50% (Dantrium label). Dantrolene doses for neuroleptic malignant syndrome are in that consult and are not repeated here.',
  citations: [
    'MHAUS. Emergency Treatment for an Acute MH Event. https://www.mhaus.org/healthcare-professionals/managing-a-crisis/',
    'MHAUS. Post Acute Phase Management in PACU or ICU; Dantrolene Administration After an MH Event. https://www.mhaus.org/healthcare-professionals/after-a-crisis/post-acute-phase/',
    'DANTRIUM Intravenous prescribing information. Par Health. DailyMed set id 4df35098-8702-46be-ac67-30cfdf1aa570.',
    'RYANODEX prescribing information. Eagle Pharmaceuticals. DailyMed set id 8f7b3ac0-604d-4c78-b545-5e0f8ea3d698.',
    'REVONTO prescribing information. DailyMed set id 3edcfad5-00ad-7587-e063-6394a90addf3.',
  ],
};

export const DRUGS_MALIGNANT_HYPERTHERMIA: DrugEntry[] = [DANTROLENE];
export const ADDITIONS_MALIGNANT_HYPERTHERMIA: { drugId: string; dosing: import('../drug-store.js').DrugDose[]; indications?: string[] }[] = [];
