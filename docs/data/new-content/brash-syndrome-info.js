// myMedKitt: BRASH Syndrome info pages: steps and stop.
// Citation numbers match BRASH_SYNDROME_CITATIONS.
// A copy of BRASH_SYNDROME_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const BRASH_SYNDROME_CITATIONS = [
    { "num": 1, "text": "Farkas JD, Long B, Koyfman A, Menson K. BRASH Syndrome: Bradycardia, Renal Failure, AV Blockade, Shock, and Hyperkalemia. J Emerg Med. 2020;59(2):216-223. https://doi.org/10.1016/j.jemermed.2020.05.001" },
    { "num": 2, "text": "Shah P, Gozun M, Keitoku K, et al. Clinical characteristics of BRASH syndrome: Systematic scoping review. Eur J Intern Med. 2022;103:57-61. https://doi.org/10.1016/j.ejim.2022.06.002" },
    { "num": 3, "text": "Majeed H, Khan U, Khan AM, et al. BRASH Syndrome: A Systematic Review of Reported Cases. Curr Probl Cardiol. 2023;48:101663. https://doi.org/10.1016/j.cpcardiol.2023.101663" },
    { "num": 4, "text": "Esteves M, Bragança R, Morais S. Bradycardia, Renal Dysfunction, Atrioventricular Node Blockade, Shock, and Hyperkalemia (BRASH) Syndrome: Clinical Features, Outcomes, and Therapeutic Implications. Cureus. 2026;18(1):e101875. https://pmc.ncbi.nlm.nih.gov/articles/PMC12916453/" },
    { "num": 5, "text": "UK Kidney Association. Clinical Practice Guidelines: Treatment of Acute Hyperkalaemia in Adults. Updated July 2026. https://www.ukkidney.org/sites/default/files/documents/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20UPDATED%20JULY%202026_0.pdf" },
];
const pick = (...nums) => BRASH_SYNDROME_CITATIONS.filter((c) => nums.includes(c.num));
export const BRASH_SYNDROME_INFO_PAGES = {
    'brash-syndrome-steps': {
        id: 'brash-syndrome-steps',
        title: 'BRASH Syndrome: Steps Summary',
        subtitle: 'Recognize, treat potassium and rate, protect kidneys',
        sections: [
            { heading: '1. Act now', body: 'Monitor, pads, ECG, potassium, creatinine, glucose. [1] Open [Start](#/node/brash-start).' },
            { heading: '2. Recognize', body: 'Bradycardia and shock on a nodal blocker with kidney injury; potassium may be only mildly high. [1][3] Open [Is this BRASH](#/node/brash-recognize).' },
            { heading: '3. Potassium', body: 'Calcium, insulin with glucose, beta-agonist, removal; stop the offending drugs. [1][5] Open [Potassium first](#/node/brash-potassium).' },
            { heading: '4. Rate and pressure', body: 'Atropine often fails; epinephrine infusion and pacing. [1][2] Open [Rate and blood pressure](#/node/brash-drips).' },
            { heading: '5. Volume and kidneys', body: 'Fluid if dry, diuresis if overloaded, hourly urine output. [1] Open [Volume and kidneys](#/node/brash-kidneys). Tool: [KDIGO](#/calculator/aki-kdigo).' },
            { heading: '6. Dialysis and disposition', body: 'Early nephrology when potassium does not respond; all patients admitted. [5] Open [Dialysis](#/node/brash-dialysis) and [Disposition](#/node/brash-dispo).' },
        ],
        citations: pick(1, 2, 3, 5),
    },
    'brash-syndrome-stop': {
        id: 'brash-syndrome-stop',
        title: 'BRASH Syndrome: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT dismiss a modest potassium', body: 'More than half of reported cases were under 6.5. [Is this BRASH](#/node/brash-recognize)' },
            { heading: '🛑 Do NOT wait for peaked T waves', body: 'They are often absent. [Is this BRASH](#/node/brash-recognize)' },
            { heading: '🛑 Do NOT treat only the heart rate', body: 'Potassium, rate, volume and kidneys are treated together. [Potassium first](#/node/brash-potassium)' },
            { heading: '🛑 Do NOT rely on atropine or pacing alone', body: 'Both can fail while potassium is high. [Rate and blood pressure](#/node/brash-drips)' },
            { heading: '🛑 Do NOT give fluid to an overloaded patient', body: 'Match fluid to volume status. [Volume and kidneys](#/node/brash-kidneys)' },
            { heading: '🛑 Do NOT leave the nodal blocker on the medication list', body: 'Hold it and review before any restart. [Monitored bed](#/node/brash-monitored)' },
            { heading: '🛑 Do NOT delay the nephrology call', body: 'Call when potassium or urine output does not respond. [Dialysis](#/node/brash-dialysis)' },
        ],
        citations: pick(1, 2, 3, 4, 5),
    },
};
