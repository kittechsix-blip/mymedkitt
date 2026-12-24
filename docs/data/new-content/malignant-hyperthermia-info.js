// A copy of MALIGNANT_HYPERTHERMIA_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const MALIGNANT_HYPERTHERMIA_CITATIONS = [
    { "num": 1, "text": "Malignant Hyperthermia Association of the United States (MHAUS). Emergency Treatment for an Acute MH Event. https://www.mhaus.org/healthcare-professionals/managing-a-crisis/" },
    { "num": 2, "text": "MHAUS. Frequently Asked Questions (healthcare professionals). https://www.mhaus.org/healthcare-professionals/frequently-asked-questions/" },
    { "num": 3, "text": "Larach MG, Gronert GA, Allen GC, Brandom BW, Lehman EB. Clinical presentation, treatment, and complications of malignant hyperthermia in North America from 1987 to 2006. Anesth Analg. 2010;110(2):498-507. https://pubmed.ncbi.nlm.nih.gov/20081135/" },
    { "num": 4, "text": "DANTRIUM Intravenous (dantrolene sodium for injection) prescribing information. Par Health. DailyMed set id 4df35098-8702-46be-ac67-30cfdf1aa570 (2026)." },
    { "num": 5, "text": "REVONTO (dantrolene sodium for injection) prescribing information. DailyMed set id 3edcfad5-00ad-7587-e063-6394a90addf3 (2025)." },
    { "num": 6, "text": "MHAUS. Masseter Muscle Rigidity: Definition, Relationship to Malignant Hyperthermia, and Management. https://www.mhaus.org/healthcare-professionals/mhaus-recommendations/masseter-muscle-rigidity-definition-relationship-to-malignant-hyperthermia-and-management/" },
    { "num": 7, "text": "MHAUS. Post Acute Phase Management in PACU or ICU; Post-MH Event Plan and Counseling; Dantrolene Administration After an MH Event. https://www.mhaus.org/healthcare-professionals/after-a-crisis/post-acute-phase/" },
    { "num": 8, "text": "Burkman JM, Posner KL, Domino KB. Analysis of the clinical variables associated with recrudescence after malignant hyperthermia reactions. Anesthesiology. 2007;106(5):901-906. https://pubmed.ncbi.nlm.nih.gov/17457120/" },
    { "num": 9, "text": "Gurrera RJ, Caroff SN, Cohen A, et al. An international consensus study of neuroleptic malignant syndrome diagnostic criteria using the Delphi method. J Clin Psychiatry. 2011;72(9):1222-1228. https://pubmed.ncbi.nlm.nih.gov/21733489/" },
    { "num": 10, "text": "Dunkley EJ, Isbister GK, Sibbritt D, Dawson AH, Whyte IM. The Hunter Serotonin Toxicity Criteria. QJM. 2003;96(9):635-642. https://pubmed.ncbi.nlm.nih.gov/12925718/" },
    { "num": 11, "text": "Larach MG, Brandom BW, Allen GC, Gronert GA, Lehman EB. Cardiac arrests and deaths associated with malignant hyperthermia in North America from 1987 to 2006. Anesthesiology. 2008;108(4):603-611. https://pubmed.ncbi.nlm.nih.gov/18362591/" },
    { "num": 12, "text": "Rüffert H, Bastian B, Bendixen D, et al. Consensus guidelines on perioperative management of malignant hyperthermia suspected or susceptible patients from the European Malignant Hyperthermia Group. Br J Anaesth. 2021;126(1):120-130. https://pubmed.ncbi.nlm.nih.gov/33131754/" },
    { "num": 13, "text": "RYANODEX (dantrolene sodium) for injectable suspension prescribing information. Eagle Pharmaceuticals. DailyMed set id 8f7b3ac0-604d-4c78-b545-5e0f8ea3d698 (2026)." },
];
const pick = (...nums) => MALIGNANT_HYPERTHERMIA_CITATIONS.filter((c) => nums.includes(c.num));
export const MALIGNANT_HYPERTHERMIA_INFO_PAGES = {
    'malignant-hyperthermia-steps': {
        id: 'malignant-hyperthermia-steps',
        title: 'Malignant Hyperthermia: Steps Summary',
        subtitle: 'Stop, dantrolene, cool, potassium, watch for relapse',
        sections: [
            { heading: '1 · Recognize', body: 'Rising CO2, fast pulse, rigidity or jaw spasm after succinylcholine or a volatile agent. Temperature can come late. [3] Open [Start](#/node/mh-start).' },
            { heading: '2 · Stop and call', body: 'Stop the trigger, get the dantrolene cart, call for help and the hotline 1-800-644-9737, hyperventilate with 100% oxygen. [1] Open [Stop the trigger](#/node/mh-stop).' },
            { heading: '3 · Dantrolene', body: 'Give it fast and repeat to effect; each 30-minute delay raised complications 1.6 times. [1][3] Open [Dantrolene](#/node/mh-dantrolene). Tool: [Dantrolene Dose](#/calculator/mh-dantrolene).' },
            { heading: '4 · Cool', body: 'Cool above 39 C or rising fast; stop below 38 C. [1] Open [Cooling](#/node/mh-cooling).' },
            { heading: '5 · Potassium, acid, rhythm', body: 'Blood gas and potassium. No calcium channel blocker. [1][4] Open [Potassium, acid and kidneys](#/node/mh-potassium).' },
            { heading: '6 · Relapse', body: 'Dantrolene 1 mg/kg every 4 to 6 hours for at least 24 hours. [7] Open [Relapse](#/node/mh-recur).' },
            { heading: '7 · Disposition', body: 'ICU at least 24 hours, then counsel and test the family. [7] Open [Disposition](#/node/mh-dispo).' },
        ],
        citations: pick(1, 3, 4, 7),
    },
    'malignant-hyperthermia-stop': {
        id: 'malignant-hyperthermia-stop',
        title: 'Malignant Hyperthermia: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT wait for a high temperature', body: 'Rising CO2, fast pulse and rigidity come first; temperature was the first to third sign in 63.5%. [Start](#/node/mh-start)' },
            { heading: '🛑 Do NOT keep giving the trigger', body: 'Stop volatile anesthetic and succinylcholine. If surgery must go on, use non-triggering drugs. [Stop the trigger](#/node/mh-stop)' },
            { heading: '🛑 Do NOT delay or under-dose dantrolene', body: 'Each 30-minute delay raised complications 1.6 times. Repeat until CO2, rigidity and heart rate settle. [Dantrolene](#/node/mh-dantrolene)' },
            { heading: '🛑 Do NOT mix dantrolene in saline or dextrose', body: 'Sterile water only. The 20 mg product will not dissolve in them. [Dantrolene](#/node/mh-dantrolene)' },
            { heading: '🛑 Do NOT give a calcium channel blocker', body: 'Collapse with marked hyperkalemia has been reported with dantrolene. Treat arrhythmias with other drugs. [Potassium and rhythm](#/node/mh-potassium)' },
            { heading: '🛑 Do NOT use cooling instead of dantrolene', body: 'Cooling does not treat the cause. [Cooling](#/node/mh-cooling)' },
            { heading: '🛑 Do NOT send the patient to the floor early', body: 'Relapse occurs in 20 to 25%, mostly within 16 hours. ICU at least 24 hours. [Relapse](#/node/mh-recur)' },
            { heading: '🛑 Do NOT brush off jaw spasm', body: 'It can be the first sign. Check gas, potassium and CK and watch. [Jaw spasm](#/node/mh-masseter)' },
        ],
        citations: pick(1, 3, 4, 6, 7, 8),
    },
};
