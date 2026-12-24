// myMedKitt: Heart Block & Slow Sinus Rhythm info pages: steps and stop.
// Citation numbers match HEART_BLOCK_CITATIONS.
// A copy of HEART_BLOCK_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const HEART_BLOCK_CITATIONS = [
    { "num": 1, "text": "Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay: Executive Summary. Circulation. 2019;140:e333-e381. https://doi.org/10.1161/CIR.0000000000000627" },
    { "num": 2, "text": "UK Kidney Association. Clinical Practice Guidelines: Treatment of Acute Hyperkalaemia in Adults. Updated July 2026. https://www.ukkidney.org/sites/default/files/documents/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20UPDATED%20JULY%202026_0.pdf" },
    { "num": 3, "text": "Lantos PM, Rumbaugh J, Bockenstedt LK, et al. Clinical Practice Guidelines by IDSA, AAN and ACR: 2020 Guidelines for the Prevention, Diagnosis and Treatment of Lyme Disease. Clin Infect Dis. 2021;72(1):e1-e48. https://www.idsociety.org/practice-guideline/lyme-disease/" },
];
const pick = (...nums) => HEART_BLOCK_CITATIONS.filter((c) => nums.includes(c.num));
export const HEART_BLOCK_INFO_PAGES = {
    'heart-block-steps': {
        id: 'heart-block-steps',
        title: 'Heart Block & Slow Sinus Rhythm: Steps Summary',
        subtitle: 'Stabilize, read the ECG, find the cause, disposition',
        sections: [
            { heading: '1. Stability', body: 'Monitor, pads for symptoms or high-grade block, 12-lead ECG, potassium and drug list. [1] Open [Start](#/node/hb-start).' },
            { heading: '2. Unstable', body: 'Atropine, then a beta-agonist infusion, then temporary pacing. [1] Open [Drugs and pacing](#/node/hb-drugs). Tool: [Pacing settings](#/calculator/pm-tcp-settings).' },
            { heading: '3. Name the rhythm', body: 'PR interval and the number of P waves that do not conduct. [1] Open [Which rhythm](#/node/hb-ecg).' },
            { heading: '4. Reversible cause', body: 'Drugs, potassium, ischemia, Lyme, thyroid, temperature, valve infection, recent valve procedure. [1] Open [Causes](#/node/hb-reversible) and [special situations](#/node/hb-special).' },
            { heading: '5. Pacemaker', body: 'Mobitz II, high-grade or complete block not from a reversible cause needs one. Sinus node disease and nodal block need one for symptoms. [1] Open [High grade](#/node/hb-high).' },
            { heading: '6. Disposition', body: 'ICU, monitored admission or home. [1][3] Open [Disposition](#/node/hb-dispo).' },
        ],
        citations: pick(1, 3),
    },
    'heart-block-stop': {
        id: 'heart-block-stop',
        title: 'Heart Block & Slow Sinus Rhythm: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT count on atropine for block below the AV node', body: 'It is recommended for block thought to be at the AV node. Have pads on and an infusion ready. [Drugs and pacing](#/node/hb-drugs)' },
            { heading: '🛑 Do NOT give atropine for sinus bradycardia after heart transplant', body: 'Without reinnervation it can cause harm. [Special situations](#/node/hb-special)' },
            { heading: '🛑 Do NOT pace a stable patient with minimal symptoms', body: 'Temporary pacing in that setting is harmful. [Drugs and pacing](#/node/hb-drugs)' },
            { heading: '🛑 Do NOT send home Mobitz II, high-grade or complete block', body: 'Acquired block of these types needs a pacemaker unless the cause reverses. [High grade](#/node/hb-high)' },
            { heading: '🛑 Do NOT call 2:1 block Mobitz I from one strip', body: 'It may be below the node. [2:1 block](#/node/hb-two-one)' },
            { heading: '🛑 Do NOT forget high potassium', body: 'Atropine and pacing may fail until it is treated. [Causes](#/node/hb-reversible)' },
            { heading: '🛑 Do NOT place a permanent pacemaker for Lyme block', body: 'Use temporary pacing; admit for a PR of 300 ms or more. [Special situations](#/node/hb-special)' },
        ],
        citations: pick(1, 2, 3),
    },
};
