// myMedKitt: Herpes zoster drugs. New entry (famciclovir) and zoster dosing rows for existing entries.
// Doses and renal bands: US prescribing labels (valacyclovir 2021, famciclovir 2016, acyclovir tablets and injection, DailyMed).
// Brain or organ involvement dose: European S2k zoster guideline (Werner 2017).
const FAMCICLOVIR = {
    id: 'famciclovir',
    name: 'Famciclovir',
    genericName: 'Famciclovir',
    drugClass: 'Antiviral (prodrug of penciclovir)',
    route: 'PO',
    indications: ['Herpes zoster (adult)'],
    dosing: [
        {
            indication: 'Herpes zoster (adult)',
            regimen: '500 mg PO every 8 hours for 7 days. Start as early as possible; the label did not establish benefit when started more than 72 hours after rash onset. CrCl 40-59: 500 mg every 12 hours. CrCl 20-39: 500 mg every 24 hours. CrCl under 20: 250 mg every 24 hours. Hemodialysis: 250 mg after each session.',
        },
    ],
    contraindications: ['Hypersensitivity to famciclovir or penciclovir'],
    cautions: ['Lengthen the dosing interval in kidney impairment.'],
    monitoring: 'Creatinine clearance before dosing when kidney impairment is possible.',
    citations: ['FAMVIR (famciclovir) prescribing information. FDA label 020363s047, 2016.'],
};
export const DRUGS_HERPES_ZOSTER = [FAMCICLOVIR];
export const ADDITIONS_HERPES_ZOSTER = [
    {
        drugId: 'acyclovir',
        indications: ['Herpes zoster (adult oral)', 'Zoster, immunocompromised (IV)'],
        dosing: [
            {
                indication: 'Herpes zoster, adult oral',
                regimen: '800 mg PO every 4 hours, 5 times daily, for 7 to 10 days. CrCl 10-25: 800 mg every 8 hours. CrCl 0-10: 800 mg every 12 hours. Hemodialysis: extra dose after each session.',
            },
            {
                indication: 'Zoster immunocompromised, age 12 and up (IV)',
                regimen: '10 mg/kg IV over 1 hour every 8 hours for 7 days (label). Obese: use ideal body weight. CrCl 25-50: every 12 hours. CrCl 10-25: every 24 hours. CrCl 10 or less: half the dose every 24 hours. Keep hydrated.',
                weightCalc: { dosePerKg: 10, unit: 'mg', label: 'Per dose every 8 hours (use ideal body weight if obese)' },
            },
            {
                indication: 'Zoster immunocompromised, under 12 years (IV)',
                regimen: '20 mg/kg IV over 1 hour every 8 hours for 7 days (label). Do not exceed 20 mg/kg every 8 hours.',
                weightCalc: { dosePerKg: 20, unit: 'mg', label: 'Per dose every 8 hours, under 12 years' },
            },
            {
                indication: 'Zoster with brain or organ involvement (IV)',
                regimen: '10 mg/kg every 8 hours, escalated up to 15 mg/kg every 8 hours, for up to 21 days (European S2k guideline, 2017). Adjust the interval for kidney function.',
                weightCalc: { dosePerKg: 15, unit: 'mg', label: 'Upper dose per 8 hours' },
            },
        ],
    },
];
