// myMedKitt: Esophageal Rupture info pages (steps, stop). Citation numbers match ESOPHAGEAL_RUPTURE_CITATIONS.
// A copy of ESOPHAGEAL_RUPTURE_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const ESOPHAGEAL_RUPTURE_CITATIONS = [
    { "num": 1, "text": "Chirica M, Kelly MD, Siboni S, et al. Esophageal emergencies: WSES guidelines. World J Emerg Surg. 2019;14:26. https://pmc.ncbi.nlm.nih.gov/articles/PMC6544956/" },
    { "num": 2, "text": "Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47:1181-1247. https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/" },
    { "num": 3, "text": "Sartelli M, Chichom-Mefire A, Labricciosa FM, et al. The management of intra-abdominal infections from a global perspective: 2017 WSES guidelines. World J Emerg Surg. 2017;12:29. https://pmc.ncbi.nlm.nih.gov/articles/PMC5504840/" },
    { "num": 4, "text": "Pantoprazole sodium for injection, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=014f9762-6948-46b7-8659-5c89f35ad8bf" },
    { "num": 5, "text": "Pappas PG, Kauffman CA, Andes DR, et al. Clinical practice guideline for the management of candidiasis: 2016 update by IDSA. Clin Infect Dis. 2016;62:e1-e50. https://www.idsociety.org/practice-guideline/candidiasis/" },
];
const pick = (...nums) => ESOPHAGEAL_RUPTURE_CITATIONS.filter((c) => nums.includes(c.num));
export const ESOPHAGEAL_RUPTURE_INFO_PAGES = {
    'esophageal-rupture-steps': {
        id: 'esophageal-rupture-steps',
        title: 'Esophageal Rupture: Steps Summary',
        subtitle: 'Suspect, treat, scan, drain, surgeon',
        sections: [
            { heading: '1 · Suspect', body: 'Pain after vomiting, a procedure or a swallowed object. [1] Open [Start](#/node/esr-start).' },
            { heading: '2 · Treat at once', body: 'Nothing by mouth, antibiotics, proton pump inhibitor, fluids. [1][2] Open [First orders](#/node/esr-resus).' },
            { heading: '3 · Confirm', body: 'CT with water-soluble contrast swallow. [1] Open [CT](#/node/esr-imaging) and [still unsure](#/node/esr-doubt).' },
            { heading: '4 · Antibiotics and drainage', body: 'Open [Antibiotics](#/node/esr-antibiotics) and [Drainage](#/node/esr-drain).' },
            { heading: '5 · Surgeon or transfer', body: 'Early care matters most. [1] Open [Which care](#/node/esr-surgery), [operate](#/node/esr-operate), [nonoperative](#/node/esr-nonop), [seen at endoscopy](#/node/esr-endoscopic).' },
        ],
        citations: pick(1, 2),
    },
    'esophageal-rupture-stop': {
        id: 'esophageal-rupture-stop',
        title: 'Esophageal Rupture: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT wait for a classic picture', body: 'There is no specific presentation and more than half are diagnosed late. [1] [Start](#/node/esr-start)' },
            { heading: '🛑 Do NOT exclude it on a plain chest film', body: 'Get CT with contrast swallow. [1] [CT](#/node/esr-imaging)' },
            { heading: '🛑 Do NOT let the patient eat or drink', body: 'Only the contrast for the study, with a safe airway. [1] [First orders](#/node/esr-resus)' },
            { heading: '🛑 Do NOT pass a stomach tube blindly', body: 'Place it with endoscopy. [1] [First orders](#/node/esr-resus)' },
            { heading: '🛑 Do NOT start with endoscopy when CT can answer', body: 'It can enlarge the hole. [1] [Still unsure](#/node/esr-doubt)' },
            { heading: '🛑 Do NOT treat without surgery unless every criterion is met', body: 'Early, contained, no sepsis, expert team. [1] [Which care](#/node/esr-surgery)' },
            { heading: '🛑 Do NOT delay transfer to finish the workup', body: 'Mortality rises after 24 hours. [1] [Operate or transfer](#/node/esr-operate)' },
        ],
        citations: pick(1),
    },
};
