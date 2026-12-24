// myMedKitt: Stimulant Toxicity info pages (steps, stop). Citation numbers match STIMULANT_TOXICITY_CITATIONS.
// A copy of STIMULANT_TOXICITY_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const STIMULANT_TOXICITY_CITATIONS = [
    { "num": 1, "text": "Cao D, Arens AM, Chow SL, et al. Part 10: Adult and Pediatric Special Circumstances of Resuscitation: 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care (Toxicology: Cocaine; Sympathomimetics; Hyperthermia; Table 4). Circulation. 2025. https://doi.org/10.1161/CIR.0000000000001380" },
    { "num": 2, "text": "Baumann BM, Perrone J, Hornig SE, Shofer FS, Hollander JE. Randomized, double-blind, placebo-controlled trial of diazepam, nitroglycerin, or both for treatment of patients with potential cocaine-associated acute coronary syndromes. Acad Emerg Med. 2000;7(8):878-885. https://pubmed.ncbi.nlm.nih.gov/10958127/" },
    { "num": 3, "text": "Weber JE, Shofer FS, Larkin GL, Kalaria AS, Hollander JE. Validation of a brief observation period for patients with cocaine-associated chest pain. N Engl J Med. 2003;348(6):510-517. https://pubmed.ncbi.nlm.nih.gov/12571258/" },
    { "num": 4, "text": "Rosenson J, Smollin C, Sporer KA, Blanc P, Olson KR. Patterns of ecstasy-associated hyponatremia in California. Ann Emerg Med. 2007;49(2):164-171. https://pubmed.ncbi.nlm.nih.gov/17084942/" },
];
const pick = (...nums) => STIMULANT_TOXICITY_CITATIONS.filter((c) => nums.includes(c.num));
export const STIMULANT_TOXICITY_INFO_PAGES = {
    'stimulant-toxicity-steps': {
        id: 'stimulant-toxicity-steps',
        title: 'Stimulant Toxicity: Steps Summary',
        subtitle: 'Heat, heart, sodium, then disposition',
        sections: [
            { heading: '1 · First minutes', body: 'Temperature, glucose, monitor, ECG. Trauma and packets. Open [Start](#/node/stm-start) and [Most dangerous problem](#/node/stm-triage). Violent: [Severe Agitation](#/tree/excited-delirium).' },
            { heading: '2 · Sedate and cool', body: 'Benzodiazepine first. Ice water immersion at 40 °C or higher. [1] Open [Sedate](#/node/stm-sedation) and [Cool](#/node/stm-cooling).' },
            { heading: '3 · Heart and pressure', body: 'Sodium bicarbonate for wide QRS; no acute beta-blocker. [1] Open [Wide QRS](#/node/stm-wide-qrs), [Chest pain](#/node/stm-chest-pain) and [Hypertension](#/node/stm-htn).' },
            { heading: '4 · Sodium', body: 'Confusion after MDMA: check sodium. [4] Open [Low sodium](#/node/stm-sodium).' },
            { heading: '5 · Look for injury', body: 'ECG, chemistries, CK, troponin as indicated. [1] Open [Workup](#/node/stm-workup).' },
            { heading: '6 · Disposition', body: 'Open [Where to](#/node/stm-dispo), [ICU](#/node/stm-icu), [chest pain observation](#/node/stm-obs), [psychiatry](#/node/stm-psych) and [discharge](#/node/stm-home).' },
        ],
        citations: pick(1, 4),
    },
    'stimulant-toxicity-stop': {
        id: 'stimulant-toxicity-stop',
        title: 'Stimulant Toxicity: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT restrain without sedating', body: 'Sustained restraint without effective sedation is associated with death. [1] [Sedate](#/node/stm-sedation)' },
            { heading: '🛑 Do NOT miss the temperature', body: 'Get a core temperature. At 40 °C or higher, cool at once. [1] [Cool](#/node/stm-cooling)' },
            { heading: '🛑 Do NOT rely on cooling blankets or ice packs when you can immerse', body: 'Immersion and evaporative methods cool faster. [1] [Cool](#/node/stm-cooling)' },
            { heading: '🛑 Do NOT give a beta-blocker for acute cocaine toxicity', body: 'Not supported by evidence, and coronary constriction and arrest have been reported. [1] [Chest pain](#/node/stm-chest-pain)' },
            { heading: '🛑 Do NOT ignore a widening QRS', body: 'Treat with sodium bicarbonate. [1] [Wide QRS](#/node/stm-wide-qrs)' },
            { heading: '🛑 Do NOT push free water after MDMA', body: 'Check sodium first. [4] [Low sodium](#/node/stm-sodium)' },
            { heading: '🛑 Do NOT blame the drug for a focal deficit or coma that persists', body: 'Image and look for another cause. [Workup](#/node/stm-workup)' },
            { heading: '🛑 Do NOT discharge cocaine chest pain on a single troponin', body: 'The studied pathway was 9 to 12 hours with serial testing. [3] [Observation](#/node/stm-obs)' },
        ],
        citations: pick(1, 3, 4),
    },
};
