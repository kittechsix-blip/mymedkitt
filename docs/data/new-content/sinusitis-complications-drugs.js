// myMedKitt: Sinusitis and Complications drug additions. New drugs: none.
// Sinusitis doses are IDSA 2012. Intracranial doses are FDA label doses (openFDA, read 2026-12-16); where a label has no CNS dose the row says so and gives no milligrams.
// weightCalc.maxDose is per single dose; a cap appears only where a label states a daily cap (divided by the number of doses).
export const DRUGS_SINUSITIS_COMPLICATIONS = [];
export const ADDITIONS_SINUSITIS_COMPLICATIONS = [
    {
        drugId: 'amoxicillin-clavulanate',
        indications: ['Acute bacterial sinusitis (adult and child)'],
        dosing: [
            {
                indication: 'Acute sinusitis, adult (IDSA)',
                regimen: '875/125 mg PO every 12 hours, or 500/125 mg every 8 hours. High dose 2000/125 mg every 12 hours for local pneumococcal resistance of 10% or more, severe illness, age over 65, recent hospital stay or antibiotics, or immune suppression. IDSA duration 5 to 7 days (AAO-HNS 5 to 10).',
            },
            {
                indication: 'Acute sinusitis, child (IDSA)',
                regimen: '45 mg/kg/day (as amoxicillin) PO divided every 12 hours; high dose 90 mg/kg/day divided every 12 hours for daycare, age under 2, recent antibiotics or hospital, or high resistance. 40 kg or more: adult dose. Never above the adult dose (875 mg per dose standard, 2000 mg high dose). IDSA duration 10 to 14 days.',
                weightCalc: [
                    { dosePerKg: 45, unit: 'mg', dailyDivided: 2, maxDose: 875, label: 'Standard dose, amoxicillin component' },
                    { dosePerKg: 90, unit: 'mg', dailyDivided: 2, maxDose: 2000, label: 'High dose, amoxicillin component' },
                ],
            },
        ],
    },
    {
        drugId: 'doxycycline',
        indications: ['Acute bacterial sinusitis (adult, beta-lactam allergy)'],
        dosing: [
            {
                indication: 'Acute sinusitis, adult, beta-lactam allergy (IDSA)',
                regimen: '100 mg PO twice a day or 200 mg once a day. IDSA duration 5 to 7 days. Not for young children (tooth staining under age 8).',
            },
        ],
    },
    {
        drugId: 'levofloxacin',
        indications: ['Acute bacterial sinusitis (beta-lactam allergy)'],
        dosing: [
            {
                indication: 'Acute sinusitis, beta-lactam allergy: adult 500 mg daily, child with immediate reaction 10 to 20 mg/kg/day (IDSA)',
                regimen: 'Adult: 500 mg PO daily. Child, immediate (type I) reaction: 10 to 20 mg/kg/day PO every 12 to 24 hours. Never above the adult dose: 500 mg a day (250 mg per dose if split). Moxifloxacin 400 mg daily is the other adult option.',
                weightCalc: [
                    { dosePerKg: 10, unit: 'mg', maxDose: 500, label: 'Child low end, if given once daily' },
                    { dosePerKg: 20, unit: 'mg', maxDose: 500, label: 'Child high end, if given once daily' },
                ],
            },
        ],
    },
    {
        drugId: 'ceftriaxone',
        indications: ['Acute sinusitis, severe (IV)', 'Sinusitis complication: intracranial or Pott puffy tumor'],
        dosing: [
            {
                indication: 'Acute sinusitis, severe, hospital: adult (IDSA)',
                regimen: '1 to 2 g IV every 12 to 24 hours. Label: total daily dose not above 4 g. Give over 30 minutes.',
            },
            {
                indication: 'Acute sinusitis, severe, hospital: child (IDSA), and single dose when vomiting',
                regimen: '50 mg/kg/day IV divided every 12 hours. Label cap for a serious non-meningitis infection: total 2 g a day. Vomiting child: one dose of 50 mg/kg IV or IM, then oral therapy starting 24 hours later once vomiting resolves.',
                weightCalc: [
                    { dosePerKg: 50, unit: 'mg', dailyDivided: 2, maxDose: 1000, label: 'Each dose, every 12 hours' },
                    { dosePerKg: 50, unit: 'mg', maxDose: 2000, label: 'Single dose when vomiting' },
                ],
            },
            {
                indication: 'Sinusitis complication, intracranial or Pott puffy tumor: adult (ESCMID choice; meningitis dose)',
                regimen: 'Choice: third-generation cephalosporin plus metronidazole (ESCMID). 2 g IV every 12 hours: the adult meningitis dose (Raemy 2023), which is the label ceiling of 4 g a day. The label has no sinogenic empyema or abscess dose: confirm with infectious disease.',
            },
            {
                indication: 'Sinusitis complication, intracranial or Pott puffy tumor: child (ESCMID choice; label meningitis dose)',
                regimen: '100 mg/kg/day IV, once a day or divided every 12 hours, not above 4 g a day. Label initial dose 100 mg/kg, not above 4 g. The label dose is the meningitis dose; the label has no sinogenic empyema or abscess dose.',
                weightCalc: [
                    { dosePerKg: 100, unit: 'mg', dailyDivided: 2, maxDose: 2000, label: 'Each dose if divided every 12 hours' },
                    { dosePerKg: 100, unit: 'mg', maxDose: 4000, label: 'Once a day' },
                ],
            },
        ],
    },
    {
        drugId: 'cefotaxime',
        indications: ['Sinusitis complication: intracranial or Pott puffy tumor'],
        dosing: [
            {
                indication: 'Sinusitis complication, intracranial or Pott puffy tumor: adult (ESCMID choice; label dose)',
                regimen: 'Label: life-threatening infection 2 g IV every 4 hours, up to 12 g a day. The label has no CNS-specific dose: confirm with pharmacy or infectious disease.',
            },
            {
                indication: 'Sinusitis complication, intracranial or Pott puffy tumor: child under 50 kg (ESCMID choice; label dose)',
                regimen: '50 to 180 mg/kg/day IV in 4 to 6 equal doses, the higher doses for severe infection including meningitis. 50 kg or more: adult dose. Maximum 12 g a day.',
                weightCalc: { dosePerKg: 180, unit: 'mg', dailyDivided: 6, maxDose: 2000, label: 'Upper label range, split in 6 doses' },
            },
        ],
    },
    {
        drugId: 'metronidazole',
        indications: ['Sinusitis complication: intracranial or Pott puffy tumor'],
        dosing: [
            {
                indication: 'Sinusitis complication, intracranial or Pott puffy tumor: adult (ESCMID choice; label dose)',
                regimen: 'Label (CNS infection and brain abscess listed): load 15 mg/kg IV over 1 hour (about 1 g for 70 kg), then 7.5 mg/kg IV over 1 hour every 6 hours (about 500 mg for 70 kg), first maintenance dose 6 hours after the load. Not above 4 g in 24 hours. Above about 105 kg the load plus three doses passes 4 g in the first 24 hours: agree the dose with pharmacy.',
                weightCalc: [
                    { dosePerKg: 15, unit: 'mg', label: 'Loading dose' },
                    { dosePerKg: 7.5, unit: 'mg', maxDose: 1000, label: 'Maintenance dose every 6 hours' },
                ],
            },
            {
                indication: 'Sinusitis complication, intracranial or Pott puffy tumor: child',
                regimen: 'The label has no pediatric brain-infection dose. The Orbital Cellulitis consult uses 30 mg/kg/day IV divided every 6 to 8 hours, not above the adult dose. Confirm with pharmacy or infectious disease, but do not delay the first dose.',
                weightCalc: [
                    { dosePerKg: 30, unit: 'mg', dailyDivided: 4, maxDose: 1000, label: 'Every 6 hours (Orbital Cellulitis consult dose)' },
                    { dosePerKg: 30, unit: 'mg', dailyDivided: 3, maxDose: 1000, label: 'Every 8 hours (Orbital Cellulitis consult dose)' },
                ],
            },
        ],
    },
    {
        drugId: 'meropenem',
        indications: ['Sinusitis complication: intracranial or Pott puffy tumor (severe cephalosporin reaction)'],
        dosing: [
            {
                indication: 'Sinusitis complication, intracranial or Pott puffy tumor: child 3 months or older (label meningitis dose)',
                regimen: '40 mg/kg IV every 8 hours, maximum 2 g per dose (label). Over 50 kg: 2 g every 8 hours. Use for a severe cephalosporin reaction, with vancomycin and infectious disease.',
                weightCalc: { dosePerKg: 40, unit: 'mg', maxDose: 2000, label: 'Each dose, every 8 hours' },
            },
        ],
    },
    {
        drugId: 'linezolid',
        indications: ['Sinusitis complication: intracranial or Pott puffy tumor (MRSA cover, PEG)'],
        dosing: [
            {
                indication: 'Sinusitis complication, intracranial or Pott puffy tumor: adult and child (PEG adds linezolid)',
                regimen: 'The German PEG guideline adds linezolid to a cephalosporin and metronidazole for intracranial complications, 30 to 60 days. The FDA label has no CNS dose and has not evaluated courses beyond 28 days: dose with pharmacy or infectious disease.',
            },
        ],
    },
];
