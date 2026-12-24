// myMedKitt: Pregnancy liver disease drugs. New entry (DRUGS_) and a dosing row added to acyclovir (ADDITIONS_).
// Ursodiol dose: PITCHES trial (Chappell 2019). Label: DailyMed ursodiol capsules. Acyclovir: CDC 2021 Genital Herpes.
const URSODIOL = {
    id: 'ursodiol',
    name: 'Ursodiol (Ursodeoxycholic Acid)',
    genericName: 'Ursodiol',
    drugClass: 'Bile acid',
    route: 'PO',
    indications: ['Cholestasis of pregnancy'],
    dosing: [
        {
            indication: 'Cholestasis of pregnancy',
            regimen: '500 mg by mouth twice daily until birth (PITCHES trial starting dose). The trial allowed 500 to 2,000 mg a day. SMFM first-line drug for maternal symptoms. Off-label in pregnancy.',
        },
    ],
    contraindications: [
        'Allergy to bile acids',
        'Biliary obstruction, acute cholecystitis, cholangitis, gallstone pancreatitis or biliary-gastrointestinal fistula (label)',
    ],
    cautions: [
        'The US label says ursodiol is not recommended during pregnancy; obstetric guidelines use it off-label. Discuss this with the patient.',
        'Cholestyramine, colestipol and aluminum antacids reduce absorption.',
    ],
    monitoring: 'AST and ALT at the start and then with each bile acid check.',
    citations: [
        'Chappell LC, et al. Ursodeoxycholic acid versus placebo in women with intrahepatic cholestasis of pregnancy (PITCHES). Lancet. 2019;394:849-860. https://pubmed.ncbi.nlm.nih.gov/31378395/',
        'Society for Maternal-Fetal Medicine. Consult Series #53. Am J Obstet Gynecol. 2021;224(2):B2-B9. https://pubmed.ncbi.nlm.nih.gov/33197417/',
        'Ursodiol capsules prescribing information, DailyMed set id c9aa0223-3ea4-4cb7-b53b-f35e5a04cec7.',
    ],
};
export const DRUGS_PREGNANCY_LIVER_DISEASE = [URSODIOL];
export const ADDITIONS_PREGNANCY_LIVER_DISEASE = [
    {
        drugId: 'acyclovir',
        indications: ['Disseminated HSV with hepatitis (adult, including pregnancy)'],
        dosing: [
            {
                indication: 'Disseminated HSV hepatitis (adult, including pregnancy)',
                regimen: '5 to 10 mg/kg IV every 8 hours until clinical improvement, then oral antiviral to complete more than 10 days in total (CDC 2021). Start empirically in a pregnant woman with fever and unexplained severe hepatitis. Adjust for kidney function.',
                weightCalc: [
                    { dosePerKg: 5, unit: 'mg', label: 'Each dose, every 8 hours (low end)' },
                    { dosePerKg: 10, unit: 'mg', label: 'Each dose, every 8 hours (high end)' },
                ],
            },
        ],
    },
];
