// myMedKitt: Peptic ulcer, gastritis and reflux Steps and Stop pages. Citation numbers match PEPTIC_ULCER_DISEASE_CITATIONS.
// A copy of PEPTIC_ULCER_DISEASE_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const PEPTIC_ULCER_DISEASE_CITATIONS = [
    { "num": 1, "text": "Moayyedi P, Lacy BE, Andrews CN, et al. ACG and CAG clinical guideline: management of dyspepsia. Am J Gastroenterol. 2017;112(7):988-1013. https://pubmed.ncbi.nlm.nih.gov/28631728/" },
    { "num": 2, "text": "Katz PO, Dunbar KB, Schnoll-Sussman FH, et al. ACG clinical guideline for the diagnosis and management of gastroesophageal reflux disease. Am J Gastroenterol. 2022;117(1):27-56. https://pmc.ncbi.nlm.nih.gov/articles/PMC8754510/" },
    { "num": 3, "text": "Tarasconi A, Coccolini F, Biffl WL, et al. Perforated and bleeding peptic ulcer: WSES guidelines. World J Emerg Surg. 2020;15:3. https://pmc.ncbi.nlm.nih.gov/articles/PMC6947898/" },
    { "num": 4, "text": "Ibuprofen tablets US prescribing information, gastrointestinal risk of NSAIDs. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1c28af16-7246-4e4c-a1be-939655c37242" },
    { "num": 5, "text": "Omeprazole delayed-release capsules US prescribing information. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4b1a6f05-ae3e-4f29-bc2d-8e9f51e5fe3e" },
    { "num": 6, "text": "Famotidine tablets US prescribing information. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cdd5dfb7-4efb-4235-8023-5ce145c09038" },
];
const pick = (...nums) => PEPTIC_ULCER_DISEASE_CITATIONS.filter((c) => nums.includes(c.num));
export const PEPTIC_ULCER_DISEASE_INFO_PAGES = {
    'peptic-ulcer-disease-steps': {
        id: 'peptic-ulcer-disease-steps',
        title: 'Peptic Ulcer, Gastritis & Reflux: Steps Summary',
        subtitle: 'Exclude danger, find the cause, treat, follow up',
        sections: [
            { heading: '1 · Dangerous causes', body: 'Heart, aorta, perforation, pancreas, gallbladder. Open [Start](#/node/pud-start).' },
            { heading: '2 · Bleeding or perforation', body: 'Open [Check](#/node/pud-danger), [Perforation](#/node/pud-perf) or [Bleeding](#/node/pud-gib).' },
            { heading: '3 · Alarm signs', body: 'Age 60 or older with new dyspepsia, trouble swallowing, weight loss or bleeding: endoscopy. [1][2] Open [Alarm signs](#/node/pud-alarm) and [Endoscopy](#/node/pud-scope).' },
            { heading: '4 · Cause', body: 'Open [NSAIDs](#/node/pud-nsaid), [Reflux](#/node/pud-gerd) or [H. pylori test and treat](#/node/pud-hp).' },
            { heading: '5 · Acid suppression', body: 'PPI first. Open [Doses](#/node/pud-acid).' },
            { heading: '6 · Discharge', body: 'Follow-up and return precautions. Open [Discharge plan](#/node/pud-home).' },
        ],
        citations: pick(1, 2),
    },
    'peptic-ulcer-disease-stop': {
        id: 'peptic-ulcer-disease-stop',
        title: 'Peptic Ulcer, Gastritis & Reflux: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT call epigastric pain reflux without thinking about the heart', body: 'Chest pain needs a heart workup first, and relief with an antacid proves nothing. [2] [Start](#/node/pud-start)' },
            { heading: '🛑 Do NOT let a normal film exclude perforation', body: 'CT is the test; add water-soluble contrast if suspicion stays high. [3] [Perforation](#/node/pud-perf)' },
            { heading: '🛑 Do NOT send bleeding home on a PPI', body: 'Black stool or vomiting blood needs the bleeding workup. [Bleeding](#/node/pud-gib)' },
            { heading: '🛑 Do NOT treat new dyspepsia at 60 or older without endoscopy', body: 'Refer. [1] [Alarm signs](#/node/pud-alarm)' },
            { heading: '🛑 Do NOT keep the NSAID going without a plan', body: 'Stop it, or cover it with a PPI. [3][4] [NSAIDs](#/node/pud-nsaid)' },
            { heading: '🛑 Do NOT trust a negative H. pylori test taken on a PPI', body: 'Check the testing rules. [H. pylori test and treat](#/node/pud-hp)' },
        ],
        citations: pick(1, 2, 3, 4),
    },
};
