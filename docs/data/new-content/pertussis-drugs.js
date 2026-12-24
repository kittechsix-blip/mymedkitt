// myMedKitt: Pertussis drugs. New drug entry (clarithromycin) and pertussis dosing rows on existing drugs.
// Doses: CDC 2005 antimicrobial guidelines (Tiwari, MMWR RR-14). The same regimens are used for treatment and prophylaxis.
const CDC_2005 = 'Tiwari T, Murphy TV, Moran J. Recommended antimicrobial agents for the treatment and postexposure prophylaxis of pertussis: 2005 CDC guidelines. MMWR Recomm Rep. 2005;54(RR-14):1-16. https://www.cdc.gov/mmwr/preview/mmwrhtml/rr5414a1.htm';
const CLARITHROMYCIN = {
    id: 'clarithromycin',
    name: 'Clarithromycin',
    genericName: 'Clarithromycin',
    drugClass: 'Macrolide antibiotic',
    route: 'PO',
    indications: ['Pertussis treatment and prophylaxis'],
    dosing: [
        {
            indication: 'Pertussis, child 1 month and older',
            regimen: '15 mg/kg/day in 2 divided doses for 7 days. Max 1 g/day. Not under 1 month.',
            weightCalc: { dosePerKg: 15, unit: 'mg', dailyDivided: 2, maxDose: 500, label: 'Each dose, twice daily' },
        },
        {
            indication: 'Pertussis, adult',
            regimen: '500 mg PO twice daily for 7 days.',
        },
    ],
    contraindications: ['Hypersensitivity to any macrolide'],
    cautions: ['Reassess dose and interval in kidney impairment', 'Check for interacting and QT-prolonging drugs'],
    monitoring: 'Infants: vomiting or feeding intolerance.',
    citations: [CDC_2005],
};
export const DRUGS_PERTUSSIS = [CLARITHROMYCIN];
export const ADDITIONS_PERTUSSIS = [
    {
        drugId: 'azithromycin',
        indications: ['Pertussis treatment and prophylaxis'],
        dosing: [
            {
                indication: 'Pertussis, infant under 6 months',
                regimen: '10 mg/kg once daily for 5 days. Drug of choice under 1 month: watch for pyloric stenosis.',
                weightCalc: { dosePerKg: 10, unit: 'mg', maxDose: 500, label: 'Each daily dose, under 6 months' },
            },
            {
                indication: 'Pertussis, child 6 months and older',
                regimen: 'Day 1: 10 mg/kg (max 500 mg). Days 2 to 5: 5 mg/kg once daily (max 250 mg).',
                weightCalc: [
                    { dosePerKg: 10, unit: 'mg', maxDose: 500, label: 'Day 1' },
                    { dosePerKg: 5, unit: 'mg', maxDose: 250, label: 'Days 2 to 5, once daily' },
                ],
            },
            {
                indication: 'Pertussis, adult',
                regimen: '500 mg PO on day 1, then 250 mg daily on days 2 to 5.',
            },
        ],
    },
    {
        drugId: 'tmp-smx',
        indications: ['Pertussis (macrolide alternative)'],
        dosing: [
            {
                indication: 'Pertussis, child 2 months and older',
                regimen: 'Trimethoprim 8 mg/kg/day with sulfamethoxazole 40 mg/kg/day in 2 divided doses for 14 days. Adult dose is the ceiling (320 mg trimethoprim per day). Not under 2 months.',
                weightCalc: { dosePerKg: 8, unit: 'mg TMP', dailyDivided: 2, maxDose: 160, label: 'Trimethoprim each dose, twice daily' },
            },
            {
                indication: 'Pertussis, adult',
                regimen: '160/800 mg PO twice daily for 14 days. Not in pregnancy or breastfeeding.',
            },
        ],
    },
];
