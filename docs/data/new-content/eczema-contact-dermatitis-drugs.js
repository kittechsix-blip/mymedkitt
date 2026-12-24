// myMedKitt: Eczema and contact dermatitis drugs. New topical steroid entries (DRUGS_) and dosing rows on existing drugs (ADDITIONS_).
// Acyclovir: NHS Greater Glasgow and Clyde (adult oral), Perth Children's Hospital (child oral and IV). Prednisone: Curtis and Lewis 2014.
// Topical potency class: AAAAI/ACAAI contact dermatitis practice parameter 2015, Appendix J. Frequency: NICE CG57.
const PARAMETER_2015 = 'Fonacier L, et al. Contact dermatitis: a practice parameter, update 2015. J Allergy Clin Immunol Pract. 2015;3(3 Suppl):S1-S39.';
const NICE_CG57 = 'NICE guideline CG57. Atopic eczema in under 12s: diagnosis and management.';
const TRIAMCINOLONE_TOPICAL = {
    id: 'triamcinolone-topical',
    name: 'Triamcinolone (topical 0.1%)',
    genericName: 'Triamcinolone acetonide ointment or cream',
    drugClass: 'Topical corticosteroid, mid potency (class 4 ointment)',
    route: 'Topical',
    indications: ['Eczema or contact dermatitis, trunk and limbs'],
    dosing: [
        {
            indication: 'Eczema on trunk and limbs',
            regimen: '0.1% ointment, thin layer once or twice daily to affected skin. One fingertip unit covers about 286 cm2. Recheck if not controlled in 7 to 14 days.',
        },
    ],
    contraindications: ['Untreated skin infection at the site, including herpes simplex'],
    cautions: ['Keep off face, eyelids and skin folds', 'Skin atrophy with prolonged use', 'In children under 12 months, no potent steroid without dermatology'],
    monitoring: 'Skin response at 7 to 14 days. Look for thinning, infection or allergy to the preparation.',
    citations: [PARAMETER_2015, NICE_CG57],
};
const HYDROCORTISONE_TOPICAL = {
    id: 'hydrocortisone-topical',
    name: 'Hydrocortisone (topical 1 to 2.5%)',
    genericName: 'Hydrocortisone cream or ointment',
    drugClass: 'Topical corticosteroid, least potent (class 7)',
    route: 'Topical',
    indications: ['Eczema or contact dermatitis, face and folds'],
    dosing: [
        {
            indication: 'Eczema on face and folds',
            regimen: '1% to 2.5%, thin layer once or twice daily to affected skin. Recheck if not controlled in 7 to 14 days.',
        },
    ],
    contraindications: ['Untreated skin infection at the site, including herpes simplex'],
    cautions: ['Near the eyes, keep courses short', 'Worsening may mean allergy to the preparation'],
    monitoring: 'Skin response at 7 to 14 days.',
    citations: [PARAMETER_2015, NICE_CG57],
};
export const DRUGS_ECZEMA_CONTACT_DERMATITIS = [TRIAMCINOLONE_TOPICAL, HYDROCORTISONE_TOPICAL];
export const ADDITIONS_ECZEMA_CONTACT_DERMATITIS = [
    {
        drugId: 'acyclovir',
        indications: ['Eczema herpeticum'],
        dosing: [
            {
                indication: 'Eczema herpeticum, adult oral',
                regimen: '400 mg PO five times daily for 7 days (NHS Greater Glasgow and Clyde). Higher dose or IV if severe or immunocompromised. Adjust for kidney function.',
            },
            {
                indication: 'Eczema herpeticum, child oral',
                regimen: '10 mg/kg PO (max 200 mg) five times daily for 7 to 14 days or until all lesions heal (Perth Children\'s Hospital). Adjust for kidney function.',
                weightCalc: { dosePerKg: 10, unit: 'mg', maxDose: 200, label: 'Each oral dose, five times daily' },
            },
            {
                indication: 'Eczema herpeticum, severe: IV',
                regimen: 'Perth Children\'s Hospital IV doses, every 8 hours, max 750 mg per dose: 10 mg/kg for severe mucocutaneous herpes (3 months to 18 years); 20 mg/kg for disseminated disease under 12 years; 10 mg/kg for disseminated disease 12 years and up. Pick with infectious disease. Adjust for kidney function and keep hydrated.',
                weightCalc: [
                    { dosePerKg: 10, unit: 'mg', maxDose: 750, label: 'Severe mucocutaneous, or 12 years and up: each dose, every 8 hours' },
                    { dosePerKg: 20, unit: 'mg', maxDose: 750, label: 'Disseminated, under 12 years: each dose, every 8 hours' },
                ],
            },
        ],
    },
    {
        drugId: 'prednisone',
        indications: ['Severe plant dermatitis (poison ivy, oak, sumac)'],
        dosing: [
            {
                indication: 'Severe plant dermatitis, adult',
                regimen: '40 mg PO once daily for 5 days, then 30 mg for 2 days, 20 mg for 2 days, 10 mg for 2 days, then 5 mg for 4 days: 15 days in all (Curtis and Lewis 2014). No pediatric dose is given here.',
            },
        ],
    },
];
