// myMedKitt: Mucormycosis drug additions. New drugs: none (amphotericin-b exists; isavuconazonium and posaconazole are in facial-swelling-drugs.ts).
// The guideline dose is the dose shown; it is off-label in the US (AmBisome label has no mucormycosis indication).

import type { DrugEntry, DrugDose } from '../drug-store.js';

export const DRUGS_MUCORMYCOSIS: DrugEntry[] = [];

export const ADDITIONS_MUCORMYCOSIS: { drugId: string; dosing: DrugDose[]; indications?: string[] }[] = [
  {
    drugId: 'amphotericin-b',
    indications: ['Rhino-orbital-cerebral mucormycosis', 'Mucormycosis with CNS involvement'],
    dosing: [
      {
        indication: 'Rhino-orbital-cerebral mucormycosis (no CNS disease)',
        regimen: 'LIPOSOMAL only: 5 to 10 mg/kg IV once daily, full dose from day 1 (do not step up slowly). Guideline dose (ECMM/MSG-ERC 2019, A IIu); off-label in the US, because the AmBisome label has no mucormycosis indication. Start without waiting for biopsy. PRODUCT CHECK: conventional amphotericin B (deoxycholate) must never exceed 1.5 mg/kg; this dose of it can cause fatal cardiac arrest. Reconstitute with sterile water, dilute in 5% dextrose to 1 to 2 mg/mL; NO saline; flush the line with 5% dextrose. Infuse over about 120 minutes (about 60 if tolerated). Monitor potassium, magnesium and creatinine.',
        weightCalc: [
          { dosePerKg: 5, unit: 'mg', label: '5 mg/kg/day' },
          { dosePerKg: 10, unit: 'mg', label: '10 mg/kg/day (upper guideline dose)' },
        ],
      },
      {
        indication: 'Mucormycosis with CNS involvement',
        regimen: 'LIPOSOMAL only: 10 mg/kg IV once daily for an initial 28 days (guideline A III, based on animal data and 9 patients); off-label in the US. Doses above 10 mg/kg did not raise blood levels; 10 mg/kg brought substantial but mostly reversible creatinine rises. PRODUCT CHECK: conventional amphotericin B (deoxycholate) must never exceed 1.5 mg/kg. Dilute in 5% dextrose only (1 to 2 mg/mL), no saline, flush the line. Monitor potassium, magnesium and creatinine.',
        weightCalc: { dosePerKg: 10, unit: 'mg', label: '10 mg/kg/day' },
      },
    ],
  },
];
