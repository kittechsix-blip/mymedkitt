// MedKitt: Acute Kidney Injury info pages: steps and stop. Citation numbers match ACUTE_KIDNEY_INJURY_CITATIONS.
// A copy of ACUTE_KIDNEY_INJURY_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const ACUTE_KIDNEY_INJURY_CITATIONS = [
    { "num": 1, "text": "KDIGO Acute Kidney Injury Work Group. KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012;2(1):1-138. https://kdigo.org/wp-content/uploads/2016/10/KDIGO-2012-AKI-Guideline-English.pdf" },
    { "num": 2, "text": "National Institute for Health and Care Excellence. Acute kidney injury: prevention, detection and management. NICE guideline NG148. 2019, updated 2024. https://www.nice.org.uk/guidance/ng148" },
    { "num": 3, "text": "Gaudry S, Hajage D, Schortgen F, et al. Initiation strategies for renal-replacement therapy in the intensive care unit. N Engl J Med. 2016;375(2):122-133. https://pubmed.ncbi.nlm.nih.gov/27181456/" },
    { "num": 4, "text": "STARRT-AKI Investigators. Timing of initiation of renal-replacement therapy in acute kidney injury. N Engl J Med. 2020;383(3):240-251. https://pubmed.ncbi.nlm.nih.gov/32668114/" },
    { "num": 5, "text": "Sitagliptin and metformin hydrochloride prescribing information, contraindications. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0098dec4-f0e5-45d5-8aa4-5d0faf9ab142" },
];
const pick = (...nums) => ACUTE_KIDNEY_INJURY_CITATIONS.filter((c) => nums.includes(c.num));
export const ACUTE_KIDNEY_INJURY_INFO_PAGES = {
    'acute-kidney-injury-steps': {
        id: 'acute-kidney-injury-steps',
        title: 'Acute Kidney Injury: Steps Summary',
        subtitle: 'Danger, cause, treatment, disposition',
        sections: [
            { heading: '1. Danger first', body: 'Potassium, ECG, lungs, shock, bladder scan. [Start](#/node/aki-start) and [emergencies](#/node/aki-emergency). [2]' },
            { heading: '2. Confirm and stage', body: 'Compare with baseline and urine output. [Stage](#/node/aki-confirm) with [KDIGO](#/calculator/aki-kdigo). [1]' },
            { heading: '3. Find the cause', body: '[Obstruction](#/node/aki-obstruction), [volume](#/node/aki-volume), [urine](#/node/aki-urine). [2]' },
            { heading: '4. Treat', body: '[Relieve obstruction](#/node/aki-obstructed), [replace volume](#/node/aki-fluids), [treat overload](#/node/aki-overload), [stop harmful drugs](#/node/aki-drugs). [1][2]' },
            { heading: '5. Decide', body: '[Dialysis](#/node/aki-dialysis), [special groups](#/node/aki-special), [admit or home](#/node/aki-dispo). [1][2]' },
        ],
        citations: pick(1, 2),
    },
    'acute-kidney-injury-stop': {
        id: 'acute-kidney-injury-stop',
        title: 'Acute Kidney Injury: Do NOT',
        subtitle: 'Common harms',
        sections: [
            { heading: '🛑 Do NOT finish the workup before checking potassium and an ECG', body: '[High potassium](#/node/aki-hyperk)' },
            { heading: '🛑 Do NOT miss a blocked bladder or kidney', body: 'An infected blocked kidney needs imaging and drainage without delay. [Obstruction](#/node/aki-obstruction)' },
            { heading: '🛑 Do NOT use diuretics to treat the kidney injury', body: 'Use them for overload or edema only. [Overload](#/node/aki-overload)' },
            { heading: '🛑 Do NOT give low-dose dopamine', body: 'It does not prevent or treat AKI. [Fluids](#/node/aki-fluids)' },
            { heading: '🛑 Do NOT leave NSAIDs, ACE inhibitors or ARBs running', body: 'Also review aminoglycosides, metformin and renal doses. [Drugs](#/node/aki-drugs)' },
            { heading: '🛑 Do NOT delay an emergency contrast scan over creatinine alone', body: 'Weigh the risk of waiting. [Contrast](#/node/aki-drugs)' },
            { heading: '🛑 Do NOT decide on dialysis from one urea or creatinine value', body: '[Dialysis](#/node/aki-dialysis)' },
            { heading: '🛑 Do NOT send home without a named repeat creatinine', body: '[Home](#/node/aki-home)' },
        ],
        citations: pick(1, 2),
    },
};
