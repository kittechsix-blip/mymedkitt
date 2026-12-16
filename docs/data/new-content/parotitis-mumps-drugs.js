// Parotitis and Mumps consult: adult dosing rows added to existing drugs. No new drug entries.
// The CHOICE of drug comes from the PEG guideline (Olzowy 2020) and Koch 2025. The MILLIGRAMS are the general adult FDA label dose of each drug (openFDA, read 2026-12-16).
// No guideline or trial gives a parotitis-specific dose, and none of these labels lists parotitis as an indication.
// Vancomycin uses the existing "Sepsis / MRSA coverage" row; ampicillin-sulbactam is defined centrally in facial-swelling-drugs.ts.
const NOTE = ' Dose is the general adult FDA label dose; no guideline gives a parotitis-specific dose. Choice per PEG guideline (Olzowy 2020) and Koch 2025.';
export const DRUGS_PAROTITIS_MUMPS = [];
export const ADDITIONS_PAROTITIS_MUMPS = [
    {
        drugId: 'ceftriaxone',
        indications: ['Suppurative parotitis (adult, with metronidazole)'],
        dosing: [{
                indication: 'Suppurative parotitis, adult (with metronidazole)',
                regimen: '1 to 2 g IV once daily (label range, depending on type and severity; maximum 4 g per day). Give with metronidazole for anaerobic cover. Do not mix or co-infuse with calcium-containing IV solutions.' + NOTE,
            }],
    },
    {
        drugId: 'levofloxacin',
        indications: ['Suppurative parotitis (adult, with metronidazole)'],
        dosing: [{
                indication: 'Suppurative parotitis, adult (with metronidazole)',
                regimen: '750 mg IV every 24 hours (label dose for complicated skin infection, CrCl 50 mL/min or more; adjust below 50). Give with metronidazole for anaerobic cover.' + NOTE,
            }],
    },
    {
        drugId: 'metronidazole',
        indications: ['Suppurative parotitis (adult, anaerobic cover)'],
        dosing: [{
                indication: 'Suppurative parotitis, adult (anaerobic cover)',
                regimen: 'Loading dose 15 mg/kg IV over one hour (about 1 g for 70 kg), then 7.5 mg/kg (about 500 mg) every 6 hours. Oral: 7.5 mg/kg every 6 hours. Maximum 4 g in 24 hours. Count the loading dose in the 4 g: above about 105 kg the load plus three doses passes it, so agree the dose with pharmacy.' + NOTE,
                weightCalc: [
                    { dosePerKg: 15, unit: 'mg', label: 'Loading dose, once' },
                    { dosePerKg: 7.5, unit: 'mg', maxDose: 1000, label: 'Maintenance, every 6 hours (4 g/24 h label maximum)' },
                ],
            }],
    },
    {
        drugId: 'clindamycin',
        indications: ['Suppurative parotitis (adult, penicillin allergy)'],
        dosing: [{
                indication: 'Suppurative parotitis, adult (penicillin allergy)',
                regimen: 'IV: 1200 to 2700 mg per day in 2, 3 or 4 equal doses (label, more severe infections; 600 to 1200 mg per day for serious infections). Oral: 150 to 300 mg every 6 hours, 300 to 450 mg every 6 hours for more severe infection. Boxed warning: Clostridioides difficile diarrhea.' + NOTE,
            }],
    },
    {
        drugId: 'linezolid',
        indications: ['Suppurative parotitis (adult, MRSA)'],
        dosing: [{
                indication: 'Suppurative parotitis, adult (MRSA)',
                regimen: '600 mg IV or oral every 12 hours (label dose for complicated skin infection, 10 to 14 days). Add when MRSA is known or suspected.' + NOTE,
            }],
    },
    {
        drugId: 'amoxicillin-clavulanate',
        indications: ['Suppurative parotitis (adult, oral)'],
        dosing: [{
                indication: 'Suppurative parotitis, adult (oral)',
                regimen: '875/125 mg PO every 12 hours (label: 500 or 875 mg every 12 hours, or 250 or 500 mg every 8 hours, amoxicillin component). The 875 mg tablet is not for CrCl below 30 mL/min. Take at the start of a meal.' + NOTE,
            }],
    },
    {
        drugId: 'cefuroxime',
        indications: ['Suppurative parotitis (adult, oral, with metronidazole)'],
        dosing: [{
                indication: 'Suppurative parotitis, adult (oral, with metronidazole)',
                regimen: 'Cefuroxime axetil 500 mg PO every 12 hours (label range for skin infection 250 or 500 mg every 12 hours). Give with oral metronidazole.' + NOTE,
            }],
    },
];
