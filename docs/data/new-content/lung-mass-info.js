// myMedKitt: Lung Cancer and Lung Nodule info pages: steps and stop.
// Citation numbers match LUNG_MASS_CITATIONS.
// A copy of LUNG_MASS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const LUNG_MASS_CITATIONS = [
    { "num": 1, "text": "National Institute for Health and Care Excellence. Suspected cancer: recognition and referral. NG12, lung cancer recommendations. https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer" },
    { "num": 2, "text": "Ost DE, Jim Yeung SC, Tanoue LT, Gould MK. Clinical and organizational factors in the initial evaluation of patients with lung cancer: ACCP evidence-based clinical practice guidelines, 3rd ed. Chest. 2013;143(5 Suppl):e121S-e141S. https://pubmed.ncbi.nlm.nih.gov/23649435/" },
    { "num": 3, "text": "Rivera MP, Mehta AC, Wahidi MM. Establishing the diagnosis of lung cancer: ACCP evidence-based clinical practice guidelines, 3rd ed. Chest. 2013;143(5 Suppl):e142S-e165S. https://pubmed.ncbi.nlm.nih.gov/23649436/" },
    { "num": 4, "text": "National Institute for Health and Care Excellence. Lung cancer: diagnosis and management. NG122. https://www.nice.org.uk/guidance/ng122/chapter/Diagnosis-and-staging" },
    { "num": 5, "text": "MacMahon H, Naidich DP, Goo JM, et al. Guidelines for management of incidental pulmonary nodules detected on CT images: from the Fleischner Society 2017. Radiology. 2017;284(1):228-243. https://pubmed.ncbi.nlm.nih.gov/28240562/" },
    { "num": 6, "text": "Masci GM, Giuliani L, Romiti R, et al. Incidental pulmonary findings on CT in daily practice: the nodule and the interstitial lung abnormalities. Radiol Med. 2026;131(3):440-457 (Table 2, Fleischner 2017, adapted with permission). https://pmc.ncbi.nlm.nih.gov/articles/PMC12982265/" },
    { "num": 7, "text": "Loverdos K, Fotiadis A, Kontogianni C, et al. Lung nodules: a comprehensive review on current approach and management. Ann Thorac Med. 2019;14(4):226-238. https://pmc.ncbi.nlm.nih.gov/articles/PMC6784443/" },
    { "num": 8, "text": "Ye Z, Li L, Zhang M, et al. Pulmonary nodules: classification, biomarkers, signaling pathways, diseases, early diagnosis and management. Signal Transduct Target Ther. 2026;11. https://pmc.ncbi.nlm.nih.gov/articles/PMC13661900/" },
    { "num": 9, "text": "Bagga B, Fansiwala K, Thomas S, et al. Outcomes of incidental lung nodules with structured recommendations and electronic tracking. J Am Coll Radiol. 2022;19(3):407-414. https://pubmed.ncbi.nlm.nih.gov/34896068/" },
    { "num": 10, "text": "Baile WF, Buckman R, Lenzi R, et al. SPIKES: a six-step protocol for delivering bad news: application to the patient with cancer. Oncologist. 2000;5(4):302-311. https://academic.oup.com/oncolo/article/5/4/302/6386019" },
    { "num": 11, "text": "Mahmood K, Frazer-Green L, Gonzalez AV, et al. Management of central airway obstruction: an American College of Chest Physicians clinical practice guideline. Chest. 2025;167(1):283-295. https://pubmed.ncbi.nlm.nih.gov/39029785/" },
];
const pick = (...nums) => LUNG_MASS_CITATIONS.filter((c) => nums.includes(c.num));
export const LUNG_MASS_INFO_PAGES = {
    'lung-mass-steps': {
        id: 'lung-mass-steps',
        title: 'Lung Cancer & Lung Nodule: Steps Summary',
        subtitle: 'Emergencies, mass or nodule, workup, follow-up',
        sections: [
            { heading: '1 · Emergencies first', body: 'Bleeding, airway, SVC, cord, calcium, sodium, brain. [2][11] Open [Emergencies](#/node/lmass-emergency).' },
            { heading: '2 · Mass or nodule', body: 'Up to 3 cm is a nodule; larger is a mass. [7] Open [What did you find](#/node/lmass-route).' },
            { heading: '3 · Workup', body: 'Blood count, chemistry, calcium, liver tests and contrast CT of chest, liver, adrenals and lower neck. [2][4] Open [What to order](#/node/lmass-workup).' },
            { heading: '4 · Nodule follow-up', body: 'Check the exclusions, then size, number and risk. [5][6] Open [Table](#/node/lmass-nodule) or [Nodule Follow-Up](#/calculator/fleischner-nodule).' },
            { heading: '5 · Refer and tell', body: 'Suspected cancer pathway with a named clinic. [1] Open [Refer](#/node/lmass-refer), [Telling the patient](#/node/lmass-tell) and [Make follow-up happen](#/node/lmass-arrange).' },
        ],
        citations: pick(1, 2, 4, 5, 6, 7, 11),
    },
    'lung-mass-stop': {
        id: 'lung-mass-stop',
        title: 'Lung Cancer & Lung Nodule: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT work up a mass before you look for an emergency', body: 'Bleeding, stridor, face swelling, leg weakness, confusion and seizure change what happens today. [Emergencies](#/node/lmass-emergency)' },
            { heading: '🛑 Do NOT let a normal calcium or sodium go unchecked', body: 'Order both, with a blood count and liver tests, in anyone with a new mass. [What to order](#/node/lmass-workup)' },
            { heading: '🛑 Do NOT biopsy before the staging CT', body: 'The contrast CT of chest, liver, adrenals and lower neck comes first. [What to order](#/node/lmass-workup)' },
            { heading: '🛑 Do NOT use the nodule table outside its group', body: 'Not for screening CTs, immunosuppression, known cancer or patients under 35. [Nodule follow-up](#/node/lmass-nodule)' },
            { heading: '🛑 Do NOT call a lesion over 3 cm a nodule', body: 'It is a mass. Refer it as suspected cancer. [What did you find](#/node/lmass-route)' },
            { heading: '🛑 Do NOT leave the nodule only in the CT report', body: 'Tell the patient, write the interval and name who orders the next scan. [Make follow-up happen](#/node/lmass-arrange)' },
            { heading: '🛑 Do NOT tell the patient it is nothing, or that it is cancer', body: 'Say what is seen, what is not known and what happens next. [Telling the patient](#/node/lmass-tell)' },
        ],
        citations: pick(1, 2, 4, 6, 7, 8, 9, 10),
    },
};
