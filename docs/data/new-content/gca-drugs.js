export const GCA_SOURCES = [
    'ACR/Vasculitis Foundation 2021. GCA and Takayasu arteritis. https://doi.org/10.1002/art.41774',
    'BSR 2020. Diagnosis and treatment of GCA. https://academic.oup.com/rheumatology/article/59/3/e1/5714024',
    'EULAR 2025 recommendations for PMR and primary large vessel vasculitis, published 2026. https://pubmed.ncbi.nlm.nih.gov/42481270/',
    'EULAR 2023 imaging update. https://ard.bmj.com/content/83/6/741',
    'BSR 2026 treatment of PMR. https://academic.oup.com/rheumatology/article/65/10/keag502/8914455',
    'EULAR/ACR PMR management. https://ard.bmj.com/content/74/10/1799',
    'Prescribing for polymyalgia rheumatica. PMC5828929',
    'DailyMed. Solu-Medrol. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0cb0ba76-067f-46c4-a5d8-b585d5ecafe3',
    'DailyMed. Actemra. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2e5365ff-cb2a-4b16-b2c7-e35c6bf2de13',
    'DailyMed. Kevzara. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=827bc01c-d379-4266-a18c-c7f904b76af3',
    'European Headache Federation. GCA with cranial ischemia. PMC7079499',
    'ESE / Endocrine Society. Glucocorticoid-induced adrenal insufficiency. https://academic.oup.com/jcem/article/109/7/1657/7667842',
    'AHA. Management of central retinal artery occlusion. https://doi.org/10.1161/STR.0000000000000366',
];
const steroid = {
    drugClass: 'Glucocorticoid',
    cautions: ['Hyperglycemia, hypertension, fluid retention, infection, delirium, mania and GI bleeding. Prolonged use raises fracture, ocular and adrenal suppression risks.'],
    monitoring: 'BP, glucose, mental status, electrolytes and infection. Arrange bone protection and a supervised taper. Never abruptly stop prolonged therapy.',
};
const il6 = {
    drugClass: 'IL-6 receptor inhibitor', route: 'SC',
    cautions: ['Specialist therapy only. Avoid initiation in active infection. Serious infection may occur with low CRP. Neutropenia, thrombocytopenia, transaminitis, hyperlipidemia, injection reactions and GI perforation.'],
    monitoring: 'TB and hepatitis assessment, CBC, platelets, liver tests and lipids. Interrupt for serious infection. New abdominal pain needs urgent evaluation.',
};
// Dedicated indications keep cached generic drug records from masking these schedules.
export const GCA_DRUGS = [
    {
        ...steroid, id: 'methylprednisolone-gca', name: 'Methylprednisolone (Solu-Medrol · GCA)',
        genericName: 'Methylprednisolone sodium succinate', route: 'IV',
        indications: ['GCA with threatened vision'],
        dosing: [{ indication: 'GCA with threatened vision · adult',
                regimen: '500–1,000 mg IV infusion now, then every 24 hours for 3 total doses as one guideline-supported course. ACR defines pulses as 3–5 days. Transition to high-dose oral therapy with the specialist. Use sodium succinate, never acetate. Avoid rapid IV push due to arrhythmia and arrest risk. Follow institutional pulse infusion protocol.' }],
        citations: [GCA_SOURCES[0], GCA_SOURCES[1], GCA_SOURCES[7]],
    },
    {
        ...steroid, id: 'prednisone-gca', name: 'Prednisone (GCA and PMR)', genericName: 'Prednisone', route: 'PO',
        indications: ['GCA without acute ischemia', 'Confirmed isolated PMR'],
        dosing: [
            { indication: 'GCA without acute ischemia · adult',
                regimen: 'ACR high dose 1 mg/kg PO once daily, maximum 80 mg/day. EULAR uses 40–60 mg/day. Choose one protocol with rheumatology. Give the first dose immediately with strong suspicion. Continue until supervised taper.',
                weightCalc: { dosePerKg: 1, unit: 'mg', maxDose: 80, label: 'Adult GCA · ACR daily dose only' } },
            { indication: 'Isolated PMR · adult',
                regimen: 'After confirmation, 15 mg PO once each morning is a common start. Exclude GCA and infection first. Reassess within 1–2 weeks and taper under supervision after control. Never use this regimen for suspected GCA.' },
        ],
        citations: [GCA_SOURCES[0], GCA_SOURCES[2], GCA_SOURCES[4], GCA_SOURCES[5]],
    },
    {
        ...steroid, id: 'prednisolone-gca', name: 'Prednisolone (GCA · IV unavailable)', genericName: 'Prednisolone', route: 'PO',
        indications: ['GCA with visual loss when IV delayed'],
        dosing: [{ indication: 'GCA with visual loss · IV unavailable',
                regimen: 'If swallowing safely, 60–100 mg PO immediately when IV pulse cannot start promptly. BSR permits once daily for up to 3 days if IV remains unavailable. Transfer now. Document timing and coordinate transition to avoid duplicate doses.' }],
        citations: [GCA_SOURCES[1]],
    },
    {
        ...il6, id: 'tocilizumab-gca', name: 'Tocilizumab (Actemra · GCA)', genericName: 'Tocilizumab',
        indications: ['Adult GCA'], dosing: [{ indication: 'Adult GCA · steroid sparing',
                regimen: '162 mg SC weekly with a glucocorticoid taper. Every other week may be selected based on clinical factors. May continue alone after taper. Does not replace emergency steroids.' }],
        citations: [GCA_SOURCES[8]],
    },
    {
        ...il6, id: 'sarilumab-pmr', name: 'Sarilumab (Kevzara · PMR)', genericName: 'Sarilumab',
        indications: ['Adult PMR'], dosing: [{ indication: 'Adult PMR · steroid sparing',
                regimen: '200 mg SC every 2 weeks with a glucocorticoid taper for inadequate steroid response or inability to tolerate taper. May continue alone after taper.' }],
        citations: [GCA_SOURCES[9]],
    },
];
