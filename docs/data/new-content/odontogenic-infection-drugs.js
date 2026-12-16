// myMedKitt: Odontogenic infection drugs. New drug entries (DRUGS_) and dosing rows added to existing entries (ADDITIONS_).
// Oral adult doses: ADA 2019 guideline (Lockhart 2019), re-checked against the raw PMC page 2026-12-16.
// IV doses: FDA labels (clindamycin phosphate, metronidazole injection) and the IDSA 2014 table (clindamycin 600 mg q8h). Drug CHOICE: German PEG guideline (Olzowy 2020).
// ampicillin-sulbactam is entered centrally in facial-swelling-drugs.ts and is not redefined here.
// Analgesic doses: ADA 2024 dental pain guideline (Carrasco-Labra 2024). Dosing intervals: US drug labels.
const PENICILLIN_V = {
    id: 'penicillin-v-potassium',
    name: 'Penicillin V Potassium (dental infection)',
    genericName: 'Penicillin V potassium',
    drugClass: 'Natural penicillin (oral)',
    route: 'PO',
    indications: ['Odontogenic infection (adult, oral alternative to amoxicillin)'],
    dosing: [
        {
            indication: 'Odontogenic infection, adult oral',
            regimen: '500 mg PO four times daily for 3 to 7 days (ADA 2019 first-line alternative; amoxicillin is preferred). Review within 3 days and stop 24 hours after symptoms resolve. Immunocompetent adults only: the guideline does not cover children or immunocompromised adults.',
        },
    ],
    contraindications: ['History of anaphylaxis, angioedema or hives with a penicillin'],
    cautions: [
        'The US label has no odontogenic-abscess indication; dental care for the source must still be done.',
        'About 10% of patients report a penicillin allergy and under 1% are truly allergic: ask what happened.',
    ],
    monitoring: 'Review at 3 days. Worse, spreading, trismus or trouble swallowing: emergent evaluation.',
    citations: [
        'Lockhart PB, Tampi MP, Abt E, et al. Evidence-based clinical practice guideline on antibiotic use for the urgent management of pulpal- and periapical-related dental pain and intraoral swelling: a report from the American Dental Association. J Am Dent Assoc. 2019;150(11):906-921. doi:10.1016/j.adaj.2019.08.020',
        'Penicillin V potassium tablets prescribing information (Proficient Rx), DailyMed set id e73087af-d485-42e2-8821-51d906e3eeaf.',
    ],
};
export const DRUGS_ODONTOGENIC_INFECTION = [PENICILLIN_V];
const ADA_2019 = 'ADA 2019 guideline (Lockhart 2019)';
export const ADDITIONS_ODONTOGENIC_INFECTION = [
    {
        drugId: 'amoxicillin',
        indications: ['Odontogenic infection (adult oral)', 'Odontogenic infection (pediatric, label dosing)'],
        dosing: [
            {
                indication: 'Odontogenic infection, adult oral',
                regimen: `500 mg PO three times daily for 3 to 7 days (preferred first line, ${ADA_2019}). Review within 3 days; stop 24 hours after symptoms resolve. Immunocompetent adults only. Use with drainage or dental treatment, not instead of it.`,
            },
            {
                indication: 'Odontogenic infection, pediatric (label dosing)',
                regimen: 'The ADA 2019 guideline does not cover children. Label dosing for ear, nose, throat and skin infection, under 40 kg: mild to moderate 25 mg/kg/day every 12 hours or 20 mg/kg/day every 8 hours; severe 45 mg/kg/day every 12 hours or 40 mg/kg/day every 8 hours. 40 kg or more: adult dose. Pediatric evidence for odontogenic infection is low quality.',
                weightCalc: [
                    { dosePerKg: 20, unit: 'mg', dailyDivided: 3, maxDose: 250, label: 'Mild to moderate, every 8 hours (total 20 mg/kg/day)' },
                    { dosePerKg: 40, unit: 'mg', dailyDivided: 3, maxDose: 500, label: 'Severe, every 8 hours (total 40 mg/kg/day)' },
                ],
            },
        ],
    },
    {
        drugId: 'amoxicillin-clavulanate',
        indications: ['Odontogenic infection (adult oral, after first-line failure)'],
        dosing: [
            {
                indication: 'Odontogenic infection, adult oral (after first-line failure)',
                regimen: `500/125 mg PO three times daily for 7 days. ${ADA_2019}: switch to this when amoxicillin or penicillin VK fails in a patient without penicillin allergy. Review within 3 days. Worse or spreading: emergent evaluation.`,
            },
        ],
    },
    {
        drugId: 'cephalexin',
        indications: ['Odontogenic infection (adult oral, penicillin allergy without anaphylaxis)'],
        dosing: [
            {
                indication: 'Odontogenic infection, adult oral (penicillin allergy without anaphylaxis, angioedema or hives)',
                regimen: `500 mg PO four times daily for 3 to 7 days (${ADA_2019}). Anaerobic activity is not well described: add metronidazole 500 mg three times daily if the response is delayed. Not for a history of anaphylaxis, angioedema or hives with a penicillin.`,
            },
        ],
    },
    {
        drugId: 'clindamycin',
        indications: ['Odontogenic infection (adult oral)', 'Odontogenic infection (adult IV)'],
        dosing: [
            {
                indication: 'Odontogenic infection, adult oral (penicillin allergy with anaphylaxis, angioedema or hives)',
                regimen: `300 mg PO four times daily for 3 to 7 days (${ADA_2019}). Boxed warning: Clostridioides difficile colitis, which can be fatal; stop for significant diarrhea. Resistance in odontogenic isolates ranged about 11 to 52% across series. Azithromycin is the ADA alternative.`,
            },
            {
                indication: 'Odontogenic infection, adult IV (penicillin allergy)',
                regimen: '600 mg IV every 8 hours (IDSA 2014 table). FDA label for adults, IM or IV: serious infections 600 to 1,200 mg/day in 2, 3 or 4 equal doses; more severe infections 1,200 to 2,700 mg/day in 2, 3 or 4 equal doses; dilute for IV use; single IM injections over 600 mg are not recommended. Boxed warning: Clostridioides difficile colitis. Choice per the German PEG guideline; label has no odontogenic indication.',
            },
        ],
    },
    {
        drugId: 'azithromycin',
        indications: ['Odontogenic infection (adult oral, severe penicillin allergy)'],
        dosing: [
            {
                indication: 'Odontogenic infection, adult oral (penicillin allergy with anaphylaxis, angioedema or hives)',
                regimen: `500 mg PO on day 1, then 250 mg daily for 4 more days (${ADA_2019}). Resistance is higher than for other options (macrolide resistance 14% in Vienna aerobes; over 17% in German streptococci). Tell the patient to call if the infection worsens.`,
            },
        ],
    },
    {
        drugId: 'metronidazole',
        indications: ['Odontogenic infection (adult oral, add-on)', 'Odontogenic infection (adult IV)'],
        dosing: [
            {
                indication: 'Odontogenic infection, adult oral (add-on after first-line failure)',
                regimen: `500 mg PO three times daily for 7 days, added to the first-line antibiotic (${ADA_2019}). Also the add-on for a penicillin-allergic patient who fails cephalexin, clindamycin or azithromycin.`,
            },
            {
                indication: 'Odontogenic infection, adult IV (with a cephalosporin or penicillin)',
                regimen: 'FDA label, anaerobic infection in adults: 15 mg/kg IV over 1 hour (about 1 g for 70 kg), then 7.5 mg/kg IV over 1 hour every 6 hours (about 500 mg for 70 kg), first maintenance dose 6 hours after the load. Maximum 4 g in 24 hours. Count the loading dose in the 4 g: above about 105 kg the load plus three doses passes it, so agree the dose with pharmacy. Usual duration 7 to 10 days; IV may be changed to oral. Used with a cephalosporin or penicillin in the cavernous sinus thrombosis series.',
                weightCalc: [
                    { dosePerKg: 15, unit: 'mg', label: 'Loading dose over 1 hour' },
                    { dosePerKg: 7.5, unit: 'mg', maxDose: 1000, label: 'Maintenance every 6 hours' },
                ],
            },
        ],
    },
    {
        drugId: 'ibuprofen',
        indications: ['Dental pain (adult)'],
        dosing: [
            {
                indication: 'Dental pain, adult (ADA 2024)',
                regimen: '400 mg PO every 4 to 6 hours as needed (label interval), alone or with acetaminophen 500 mg, as first-line analgesia for acute dental pain (ADA 2024, conditional, low certainty). Maximum 2,400 mg a day. Before an NSAID check kidney function, bleeding or ulcer history, anticoagulants and pregnancy. Avoid NSAIDs from about 20 weeks; use acetaminophen.',
            },
        ],
    },
    {
        drugId: 'naproxen',
        indications: ['Dental pain (adult)'],
        dosing: [
            {
                indication: 'Dental pain, adult (ADA 2024)',
                regimen: 'Naproxen sodium 440 mg PO every 12 hours as needed (label interval), alone or with acetaminophen 500 mg, as an alternative first-line analgesic for acute dental pain (ADA 2024, conditional, low certainty). Maximum 1,100 mg a day of naproxen sodium. Before an NSAID check kidney function, bleeding or ulcer history, anticoagulants and pregnancy. Avoid NSAIDs from about 20 weeks; use acetaminophen.',
            },
        ],
    },
    {
        drugId: 'acetaminophen',
        indications: ['Dental pain (adult)'],
        dosing: [
            {
                indication: 'Dental pain, adult (ADA 2024)',
                regimen: '500 mg PO every 6 hours as needed with an NSAID, or 1,000 mg PO every 6 hours alone when an NSAID is contraindicated (ADA 2024, conditional, low certainty). Maximum 4,000 mg a day from all products.',
            },
        ],
    },
];
