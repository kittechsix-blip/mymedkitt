// Facial swelling release: shared drug entries used by the hub and its consults.
// Label facts read from the FDA label text (openFDA) on 2026-12-16; set ids in each citation.
const AMPICILLIN_SULBACTAM = {
    id: 'ampicillin-sulbactam',
    name: 'Ampicillin-Sulbactam (Unasyn)',
    genericName: 'Ampicillin sodium and sulbactam sodium',
    drugClass: 'Aminopenicillin with beta-lactamase inhibitor',
    route: 'IV',
    indications: ['Head and neck infection (odontogenic, deep facial space, suppurative parotitis)', 'Skin and skin structure infection (label)'],
    dosing: [
        {
            indication: 'Head and neck infection, adult (odontogenic, facial space, parotitis)',
            regimen: '1.5 to 3 g IV every 6 hours over 15 to 30 minutes. Use 3 g for severe infection. Maximum sulbactam 4 g per day. CrCl 15 to 29 mL/min: every 12 hours. CrCl 5 to 14: every 24 hours.',
        },
        {
            indication: 'Pediatric head and neck infection, 1 year or older',
            regimen: '300 mg/kg/day IV (ampicillin plus sulbactam) divided every 6 hours. 40 kg or more: adult dose. Maximum sulbactam 4 g per day.',
            weightCalc: { dosePerKg: 300, unit: 'mg', dailyDivided: 4, maxDose: 3000, label: 'Total Unasyn (ampicillin + sulbactam)' },
        },
    ],
    contraindications: [
        'Serious hypersensitivity (anaphylaxis, Stevens-Johnson syndrome) to ampicillin, sulbactam or another beta-lactam',
        'Previous cholestatic jaundice or liver dysfunction with ampicillin-sulbactam',
    ],
    cautions: [
        'Does not cover MRSA. Add vancomycin or linezolid when MRSA is likely.',
        'Reduce the frequency in renal impairment.',
        'Do not give in infectious mononucleosis (high rate of rash).',
    ],
    monitoring: 'Renal function, clinical response within 48 hours, and culture results.',
    notes: 'The label dose is the combined weight: 3 g is ampicillin 2 g plus sulbactam 1 g. Head and neck use follows the PEG guideline; the US label indication is skin, intra-abdominal and gynecologic infection.',
    citations: [
        'UNASYN (ampicillin sodium and sulbactam sodium) Prescribing Information. Roerig (Pfizer). Revised July 2026. DailyMed set id 12eeb72a-403d-41be-bae4-4cb930862884.',
        'Olzowy B, Al-Nawas B, Havel M, Karbach J, Muller R. Calculated parenteral initial treatment of bacterial infections: ear, nose, throat and mouth and jaw area. GMS Infect Dis. 2020;8:Doc14. doi:10.3205/id000058',
    ],
};
const ISAVUCONAZONIUM = {
    id: 'isavuconazonium',
    name: 'Isavuconazonium (Cresemba)',
    genericName: 'Isavuconazonium sulfate',
    drugClass: 'Triazole antifungal',
    route: 'IV/PO',
    indications: ['Invasive mucormycosis', 'Invasive aspergillosis'],
    dosing: [
        {
            indication: 'Mucormycosis, adult',
            regimen: 'Load: 372 mg IV or PO every 8 hours for 6 doses (48 hours). Then 372 mg once daily, starting 12 to 24 hours after the last loading dose. 372 mg isavuconazonium equals 200 mg isavuconazole. IV over at least 1 hour through an in-line filter.',
        },
        {
            indication: 'Mucormycosis, child 1 to under 3 years and under 18 kg',
            regimen: '15 mg/kg IV every 8 hours for 6 doses, then 15 mg/kg once daily. Maximum 372 mg per dose.',
            weightCalc: { dosePerKg: 15, unit: 'mg', maxDose: 372, label: 'Each dose' },
        },
        {
            indication: 'Mucormycosis, child 3 to under 18 years and under 37 kg',
            regimen: '10 mg/kg IV every 8 hours for 6 doses, then 10 mg/kg once daily. Maximum 372 mg per dose. 37 kg or more: 372 mg per dose.',
            weightCalc: { dosePerKg: 10, unit: 'mg', maxDose: 372, label: 'Each dose' },
        },
    ],
    contraindications: [
        'Familial short QT syndrome (this drug shortens QTc)',
        'Strong CYP3A4 inhibitors (ketoconazole, high-dose ritonavir)',
        'Strong CYP3A4 inducers (rifampin, carbamazepine, St. John’s wort, long-acting barbiturates)',
        'Known hypersensitivity to isavuconazole',
    ],
    cautions: [
        'Do not give as an IV bolus. Do not co-infuse with other drugs.',
        'Do not send through a pneumatic tube after dilution.',
    ],
    monitoring: 'Liver tests, ECG if other QT-shortening drugs, drug interactions.',
    notes: 'FDA-approved for invasive mucormycosis. Order by salt: the vial and capsule strengths are isavuconazonium sulfate, not isavuconazole.',
    citations: ['CRESEMBA (isavuconazonium sulfate) Prescribing Information. Astellas Pharma US. Revised April 2025. DailyMed set id 8f7f73b8-586a-4df0-935f-fecd4696c16c.'],
};
const POSACONAZOLE = {
    id: 'posaconazole',
    name: 'Posaconazole (Noxafil)',
    genericName: 'Posaconazole',
    drugClass: 'Triazole antifungal',
    route: 'IV/PO',
    indications: ['Mucormycosis (off-label; step-down or salvage)', 'Invasive aspergillosis (label)'],
    dosing: [
        {
            indication: 'Mucormycosis, adult (off-label)',
            regimen: 'Delayed-release tablet or IV: 300 mg twice on day 1, then 300 mg once daily. IV through a central line over about 90 minutes with an in-line filter. Oral suspension is not interchangeable with the tablet.',
        },
    ],
    contraindications: [
        'Hypersensitivity to posaconazole or another azole',
        'Sirolimus, pimozide, quinidine, ergot alkaloids, and statins cleared by CYP3A4',
        'Venetoclax at initiation and ramp-up in CLL or SLL',
    ],
    cautions: ['Prolongs QTc. Correct potassium, magnesium and calcium first.', 'Strong CYP3A4 inhibitor: check every interaction.'],
    monitoring: 'ECG, electrolytes, liver tests, trough level per infectious disease.',
    notes: 'Mucormycosis is not on the US label; the dose shown is the label dose for invasive aspergillosis, the same dose used for mucormycosis in the ECMM guideline.',
    citations: [
        'NOXAFIL (posaconazole) Prescribing Information. Merck Sharp & Dohme. Revised February 2026. DailyMed set id b073b082-7b57-4423-8c06-4fd4263d6f84.',
        'Cornely OA, Alastruey-Izquierdo A, Arenz D, et al. Global guideline for the diagnosis and management of mucormycosis. Lancet Infect Dis. 2019;19(12):e405-e421. doi:10.1016/S1473-3099(19)30312-3',
    ],
};
export const DRUGS_FACIAL_SWELLING = [AMPICILLIN_SULBACTAM, ISAVUCONAZONIUM, POSACONAZOLE];
export const ADDITIONS_FACIAL_SWELLING = [
    {
        drugId: 'cefazolin',
        dosing: [
            {
                indication: 'Facial cellulitis or complicated nasal furuncle (adult, IV)',
                regimen: '1 g IV every 8 hours (IDSA 2014, methicillin-susceptible skin infection). Reduce the dose in renal impairment. Does not cover MRSA.',
            },
        ],
    },
];
