// myMedKitt: Anemia drugs. Iron products, IM hydroxocobalamin for B12 deficiency and cyanocobalamin.
// IM hydroxocobalamin is its own entry so it is never confused with the 5 g IV cyanide antidote.
// Sources: DailyMed labels; Bedz & Forsyth, Aust Prescr 2026; BSG 2021; Powers, JAMA 2017.
const DM = 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=';
const BSG = 'Snook J, et al. BSG guidelines for the management of iron deficiency anaemia in adults. Gut. 2021;70:2030-2051. doi:10.1136/gutjnl-2021-325210';
const FERRIC_CARBOXYMALTOSE = {
    id: 'ferric-carboxymaltose',
    name: 'Ferric Carboxymaltose (Injectafer)',
    genericName: 'Ferric carboxymaltose',
    drugClass: 'Intravenous iron',
    route: 'IV',
    indications: ['Iron deficiency anemia'],
    dosing: [
        {
            indication: 'Iron deficiency anemia: adult 50 kg or more, single dose',
            regimen: '15 mg/kg (max 1000 mg) IV once per course. Infuse over at least 15 minutes, or push 1000 mg slowly over 15 minutes.',
            weightCalc: { dosePerKg: 15, unit: 'mg', maxDose: 1000 },
        },
        {
            indication: 'Iron deficiency anemia: 50 kg or more, two doses',
            regimen: '750 mg IV, then 750 mg at least 7 days later (1500 mg per course).',
        },
        {
            indication: 'Iron deficiency anemia: under 50 kg, age 1 year and older',
            regimen: '15 mg/kg (max 750 mg) IV, two doses at least 7 days apart.',
            weightCalc: { dosePerKg: 15, unit: 'mg', maxDose: 750 },
        },
    ],
    contraindications: ['Hypersensitivity to ferric carboxymaltose or any component'],
    cautions: [
        'Boxed warning: severe, prolonged symptomatic hypophosphatemia',
        'Correct low phosphate before giving; check it before a repeat course',
        'Hypertension after dosing',
        'Extravasation can leave long-lasting brown skin staining',
    ],
    monitoring: 'Observe at least 30 minutes and until clinically stable. Blood pressure. Phosphate before a repeat course.',
    notes: 'Heart failure has its own weight and hemoglobin dosing table in the label.',
    citations: [`Injectafer prescribing information. DailyMed. ${DM}517b4a19-45b3-4286-9f6a-ced4e10447de`],
};
const FERRIC_DERISOMALTOSE = {
    id: 'ferric-derisomaltose',
    name: 'Ferric Derisomaltose (Monoferric)',
    genericName: 'Ferric derisomaltose',
    drugClass: 'Intravenous iron',
    route: 'IV',
    indications: ['Iron deficiency anemia'],
    dosing: [
        {
            indication: 'Iron deficiency anemia: adult 50 kg or more',
            regimen: '1000 mg IV once over at least 20 minutes, diluted in 100 to 500 mL normal saline.',
        },
        {
            indication: 'Iron deficiency anemia: adult under 50 kg',
            regimen: '20 mg/kg (max 1000 mg) IV once over at least 20 minutes, actual body weight.',
            weightCalc: { dosePerKg: 20, unit: 'mg', maxDose: 1000 },
        },
    ],
    contraindications: ['Serious hypersensitivity to ferric derisomaltose or any component'],
    cautions: ['Serious and fatal hypersensitivity reactions reported', 'Do not give with iron overload', 'Extravasation can leave long-lasting brown skin staining'],
    monitoring: 'Observe at least 30 minutes and until clinically stable.',
    notes: 'Adults only. Labelled for oral iron intolerance or failure, and CKD not on hemodialysis.',
    citations: [`Monoferric prescribing information. DailyMed. ${DM}55859d2d-0456-4fa9-b41f-f535accc97db`],
};
const FERUMOXYTOL = {
    id: 'ferumoxytol',
    name: 'Ferumoxytol (Feraheme)',
    genericName: 'Ferumoxytol',
    drugClass: 'Intravenous iron',
    route: 'IV',
    indications: ['Iron deficiency anemia'],
    dosing: [
        {
            indication: 'Iron deficiency anemia: adult',
            regimen: '510 mg IV in 50 to 200 mL over at least 15 minutes, then 510 mg 3 to 8 days later. Patient reclined or semi-reclined.',
        },
    ],
    contraindications: ['Hypersensitivity to ferumoxytol', 'Allergic reaction to any intravenous iron'],
    cautions: [
        'Boxed warning: fatal and serious anaphylaxis',
        'Higher risk of anaphylaxis with multiple drug allergies',
        'Hypotension',
        'Can alter MRI studies',
    ],
    monitoring: 'Blood pressure and pulse during and for at least 30 minutes after each infusion.',
    citations: [`Feraheme prescribing information. DailyMed. ${DM}32b0e320-a739-11dc-a704-0002a5d5c51b`],
};
const IRON_SUCROSE = {
    id: 'iron-sucrose',
    name: 'Iron Sucrose (Venofer)',
    genericName: 'Iron sucrose',
    drugClass: 'Intravenous iron',
    route: 'IV',
    indications: ['Iron deficiency anemia in chronic kidney disease'],
    dosing: [
        {
            indication: 'Chronic kidney disease, not on dialysis: adult',
            regimen: '200 mg IV over 2 to 5 minutes, or in up to 100 mL normal saline over 15 minutes. Five doses over 14 days.',
        },
        {
            indication: 'Chronic kidney disease on hemodialysis: adult',
            regimen: '100 mg IV per consecutive dialysis session. Usual course 1000 mg.',
        },
        {
            indication: 'Chronic kidney disease on peritoneal dialysis: adult',
            regimen: '300 mg over 1.5 hours, 300 mg 14 days later, then 400 mg over 2.5 hours 14 days after that.',
        },
    ],
    contraindications: ['Hypersensitivity to iron sucrose'],
    cautions: ['Serious and fatal hypersensitivity reactions reported', 'Hypotension', 'Do not give with iron overload'],
    monitoring: 'Observe at least 30 minutes and until clinically stable. Blood pressure.',
    notes: 'Labelled only for chronic kidney disease.',
    citations: [`Venofer prescribing information. DailyMed. ${DM}626dc9e5-c6b4-4f9c-9bf4-774fd3ae619a`],
};
const FERROUS_SULFATE = {
    id: 'ferrous-sulfate',
    name: 'Ferrous Sulfate',
    genericName: 'Ferrous sulfate',
    drugClass: 'Oral iron',
    route: 'PO',
    indications: ['Iron deficiency anemia'],
    dosing: [
        {
            indication: 'Iron deficiency anemia: adult',
            regimen: 'One 325 mg tablet (65 mg elemental iron) once daily or on alternate days. Continue about 3 months after hemoglobin is normal.',
        },
        {
            indication: 'Iron deficiency anemia: child 9 to 48 months',
            regimen: '3 mg/kg elemental iron PO once daily. Studied for 12 weeks in nutritional iron deficiency.',
            weightCalc: { dosePerKg: 3, unit: 'mg' },
        },
    ],
    cautions: [
        'Accidental overdose is a leading cause of fatal poisoning in children under 6',
        'Separate from tetracyclines and some other antibiotics by 2 hours',
        'Constipation or diarrhea',
        'Tea, coffee, calcium and antacids reduce absorption',
    ],
    monitoring: 'Hemoglobin should rise 1 g/dL or more within 2 weeks.',
    notes: 'Check the label for elemental iron content: tablets and solutions differ.',
    citations: [
        BSG,
        `Ferrous sulfate tablet label. DailyMed. ${DM}4e88a847-397b-4ddb-83d7-42c9b963a0b7`,
        'Powers JM, et al. Effect of low-dose ferrous sulfate vs iron polysaccharide complex on hemoglobin concentration in young children with nutritional iron-deficiency anemia. JAMA. 2017;317:2297-2304. doi:10.1001/jama.2017.6846',
    ],
};
const HYDROXOCOBALAMIN_B12 = {
    id: 'hydroxocobalamin-b12',
    name: 'Hydroxocobalamin IM (Vitamin B12)',
    genericName: 'Hydroxocobalamin IM (vitamin B12)',
    drugClass: 'Vitamin B12',
    route: 'IM',
    indications: ['B12 deficiency'],
    dosing: [
        {
            indication: 'B12 deficiency: neurologic or symptomatic',
            regimen: '1000 mcg IM on alternate days until no further improvement, then 1000 mcg every 3 months. This is not the 5 g IV cyanide antidote.',
        },
    ],
    contraindications: ['Hypersensitivity to hydroxocobalamin, cobalt, benzyl alcohol or any component'],
    cautions: ['Intramuscular only', 'Anaphylaxis has been reported', 'Potassium can fall as severe megaloblastic anemia is treated'],
    monitoring: 'Potassium closely for the first 48 hours. Platelet count. Reticulocytes rise between days 3 and 10.',
    notes: 'The 1000 mcg regimen is from Australian Prescriber 2026. The US label regimen is lower (30 mcg daily for 5 to 10 days, then 100 to 200 mcg monthly) and says considerably higher doses may be needed with neurologic disease or critical illness.',
    citations: [
        'Bedz D, Forsyth C. Vitamin B12 deficiency: testing and treatment. Aust Prescr. 2026;49:55-60. doi:10.18773/austprescr.2026.012',
        `Hydroxocobalamin injection prescribing information. DailyMed. ${DM}a3087a39-f218-4f16-a1e7-17c39bb2eb69`,
    ],
};
const CYANOCOBALAMIN = {
    id: 'cyanocobalamin',
    name: 'Cyanocobalamin (Vitamin B12)',
    genericName: 'Cyanocobalamin',
    drugClass: 'Vitamin B12',
    route: 'IM / SC',
    indications: ['Pernicious anemia', 'B12 deficiency from malabsorption'],
    dosing: [
        {
            indication: 'Pernicious anemia: adult',
            regimen: '100 mcg IM or deep SC daily for 6 or 7 days, then on alternate days for 7 doses, then every 3 to 4 days for 2 to 3 weeks, then 100 mcg monthly for life.',
        },
    ],
    contraindications: ['Sensitivity to cobalt or vitamin B12'],
    cautions: [
        'Do not give IV: almost all is lost in the urine',
        'Low potassium and sudden death can follow intensive treatment of severe megaloblastic anemia',
        'Leber optic nerve atrophy: severe, rapid optic atrophy reported',
        'Intradermal test dose if sensitivity is suspected',
        'Some vials contain benzyl alcohol: not for premature infants',
    ],
    monitoring: 'Potassium closely for the first 48 hours. Hematocrit and reticulocytes on days 5 to 7.',
    citations: [`Cyanocobalamin injection prescribing information. DailyMed. ${DM}c6436212-9246-4e29-8540-9af992b667eb`],
};
export const DRUGS_ANEMIA_WORKUP = [
    FERRIC_CARBOXYMALTOSE, FERRIC_DERISOMALTOSE, FERUMOXYTOL, IRON_SUCROSE,
    FERROUS_SULFATE, HYDROXOCOBALAMIN_B12, CYANOCOBALAMIN,
];
