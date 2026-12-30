// A copy of CHOLINERGIC_TOXICITY_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const CHOLINERGIC_TOXICITY_CITATIONS = [
    { "num": 1, "text": "Eddleston M, Buckley NA, Eyer P, Dawson AH. Management of acute organophosphorus pesticide poisoning. Lancet. 2008;371(9612):597-607. https://pmc.ncbi.nlm.nih.gov/articles/PMC2493390/" },
    { "num": 2, "text": "Eddleston M, Eyer P, Worek F, et al. Pralidoxime in acute organophosphorus insecticide poisoning: a randomised controlled trial. PLoS Med. 2009;6(6):e1000104. https://pmc.ncbi.nlm.nih.gov/articles/PMC2696321/" },
    { "num": 3, "text": "Eddleston M, Mohamed F, Davies JO, et al. Respiratory failure in acute organophosphorus pesticide self-poisoning. QJM. 2006;99(8):513-522. https://pmc.ncbi.nlm.nih.gov/articles/PMC1525210/" },
    { "num": 4, "text": "PROTOPAM Chloride (pralidoxime chloride) for injection prescribing information. Baxter Healthcare. DailyMed set id 2741d8fd-51c2-46be-880b-99f2b20a6137." },
    { "num": 5, "text": "Agency for Toxic Substances and Disease Registry. Medical Management Guidelines for Nerve Agents: Tabun (GA), Sarin (GB), Soman (GD) and VX (archived CDC web page). https://wwwn.cdc.gov/TSP/MMG/MMGDetails.aspx?mmgid=523&toxid=93" },
    { "num": 6, "text": "Lurie Y, Wasser SP, Taha M, et al. Mushroom poisoning from species of genus Inocybe (fiber head mushroom): a case series with exact species identification. Clin Toxicol (Phila). 2009;47(6):562-565. https://pubmed.ncbi.nlm.nih.gov/19566380/" },
    { "num": 7, "text": "Roberts DM, Aaron CK. Management of acute organophosphorus pesticide poisoning. BMJ. 2007;334(7594):629-634. https://pmc.ncbi.nlm.nih.gov/articles/PMC1832029/" },
    { "num": 8, "text": "Hulse EJ, Davies JO, Simpson AJ, Sciuto AM, Eddleston M. Respiratory complications of organophosphorus nerve agent and insecticide poisoning. Implications for respiratory and critical care. Am J Respir Crit Care Med. 2014;190(12):1342-1354. https://pmc.ncbi.nlm.nih.gov/articles/PMC4299648/ (table as corrected, 2019;200(7):946-948, PMC6916087)." },
    { "num": 9, "text": "Candiotti K. A primer on nerve agents: what the emergency responder, anesthesiologist, and intensivist needs to know. Can J Anaesth. 2017;64(10):1059-1070. doi:10.1007/s12630-017-0920-2. https://link.springer.com/article/10.1007/s12630-017-0920-2" },
];
const pick = (...nums) => CHOLINERGIC_TOXICITY_CITATIONS.filter((c) => nums.includes(c.num));
export const CHOLINERGIC_TOXICITY_INFO_PAGES = {
    'cholinergic-toxicity-steps': {
        id: 'cholinergic-toxicity-steps',
        title: 'Organophosphate & Cholinergic Toxicity: Steps Summary',
        subtitle: 'Protect staff, airway, atropine, pralidoxime, watch',
        sections: [
            { heading: '1 · Protect and recognize', body: 'Gown and gloves; wet lungs, vomiting, diarrhea, sweating, small pupils, slow pulse, twitching, weakness. Do not wait for a cholinesterase level. [1][5] Open [Start](#/node/chol-start).' },
            { heading: '2 · Decontaminate', body: 'Clothes off and bagged, skin and hair washed, no induced vomiting. [1][5] Open [Decontaminate](#/node/chol-decon).' },
            { heading: '3 · Airway and seizures', body: 'Intubate early; rocuronium rather than succinylcholine; benzodiazepine for seizures. [1][4][8] Open [Airway](#/node/chol-airway).' },
            { heading: '4 · Atropine', body: 'Until the chest is dry, not until the pupils are big. [1] Open [Atropine](#/node/chol-atropine).' },
            { heading: '5 · Pralidoxime', body: 'After atropine, by infusion, not for carbamates. The trial evidence is weak. [2][4] Open [Pralidoxime](#/node/chol-oxime).' },
            { heading: '6 · Watch', body: 'Neck flexion and tidal volume every 4 hours for late respiratory failure. [1][3] Open [Weakness after the first day](#/node/chol-intermediate).' },
            { heading: '7 · Disposition', body: 'ICU if atropine or an oxime was needed; observe 48 to 72 hours. Pesticide exposure with no signs: observe 6 to 12 hours. [4][7] Open [Disposition](#/node/chol-dispo).' },
        ],
        citations: pick(1, 2, 3, 4, 5, 7, 8),
    },
    'cholinergic-toxicity-stop': {
        id: 'cholinergic-toxicity-stop',
        title: 'Organophosphate & Cholinergic Toxicity: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT treat staff exposure as unlikely', body: 'Contaminated skin and clothing can expose rescuers. Gown, gloves, ventilation. [Decontaminate](#/node/chol-decon)' },
            { heading: '🛑 Do NOT wait for a cholinesterase level', body: 'It is rarely back in time to change treatment. [Tests](#/node/chol-workup)' },
            { heading: '🛑 Do NOT stop atropine because the pupils are big or the pulse is fast', body: 'The target is a dry chest. Big pupils with agitation mean too much atropine. [Atropine](#/node/chol-atropine)' },
            { heading: '🛑 Do NOT give pralidoxime instead of atropine', body: 'Atropine first. Never push pralidoxime. [Pralidoxime](#/node/chol-oxime)' },
            { heading: '🛑 Do NOT give pralidoxime for a known carbamate', body: 'The label says it is not indicated and may increase carbaryl toxicity. [Pralidoxime](#/node/chol-oxime)' },
            { heading: '🛑 Do NOT use succinylcholine', body: 'Paralysis can be prolonged. Use a non-depolarizing drug such as rocuronium. [4][8] [Airway](#/node/chol-airway)' },
            { heading: '🛑 Do NOT give morphine, theophylline or phenothiazines', body: 'The label says to avoid them. [Airway](#/node/chol-airway)' },
            { heading: '🛑 Do NOT induce vomiting or lavage an unstable patient', body: 'Stabilize first. [Decontaminate](#/node/chol-decon)' },
            { heading: '🛑 Do NOT discharge early', body: 'Weakness can appear after 24 hours and crises can return for days. Observe 48 to 72 hours. [Weakness after the first day](#/node/chol-intermediate)' },
        ],
        citations: pick(1, 3, 4, 5, 8),
    },
};
