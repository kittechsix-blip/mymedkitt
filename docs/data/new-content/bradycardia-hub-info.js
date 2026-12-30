// myMedKitt: Bradycardia Hub info pages (steps, stop). Citation numbers match BRADYCARDIA_HUB_CITATIONS.
// A copy of BRADYCARDIA_HUB_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const BRADYCARDIA_HUB_CITATIONS = [
    { "num": 1, "text": "Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay: Executive Summary. Circulation. 2019;140:e333-e381. doi:10.1161/CIR.0000000000000627." },
    { "num": 2, "text": "Farkas JD, Long B, Koyfman A, Menson K. BRASH syndrome: bradycardia, renal failure, AV blockade, shock, and hyperkalemia. J Emerg Med. 2020;59(2):216-223. PMID 32565167." },
    { "num": 3, "text": "Majeed H, Khan U, Khan AM, et al. BRASH syndrome: a systematic review of reported cases. Curr Probl Cardiol. 2023;48(6):101663. PMID 36842470." },
    { "num": 4, "text": "Vaid RA, Shakeri S, Conners GP. Pediatric clonidine toxicity: a review. Pediatr Emerg Care. 2025;41(12):969-975. PMID 41292070." },
    { "num": 5, "text": "Duong C, Lovett C, Downes MA, Isbister GK. Reality of clonidine poisoning in children and adolescents. J Paediatr Child Health. 2023;59(6):827-832. PMID 37036115." },
    { "num": 6, "text": "Huang Y, Deng J, Liu J, et al. Autoimmune congenital heart block: a case report and review of the literature related to pathogenesis and pregnancy management. Arthritis Res Ther. 2024;26(1):8. PMID 38167489." },
    { "num": 7, "text": "Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(suppl 2):S479-S537. doi:10.1161/CIR.0000000000001368" },
    { "num": 8, "text": "Taboulet P, Baud FJ, Bismuth C, Vicaut E. Acute digitalis intoxication: is pacing still appropriate? J Toxicol Clin Toxicol. 1993;31(2):261-273. PMID: 8492339." },
    { "num": 9, "text": "Da Costa D, Brady WJ, Edhouse J. Bradycardias and atrioventricular conduction block. BMJ. 2002;324(7336):535-538. doi:10.1136/bmj.324.7336.535. https://pmc.ncbi.nlm.nih.gov/articles/PMC1122450/" },
    { "num": 10, "text": "Kim GS, Uhm JS, Kim TH, et al. Junctional bradycardia is a potential risk factor of stroke. BMC Neurol. 2016;16:113. doi:10.1186/s12883-016-0645-9. https://pmc.ncbi.nlm.nih.gov/articles/PMC4959053/" },
];
const pick = (...nums) => BRADYCARDIA_HUB_CITATIONS.filter((c) => nums.includes(c.num));
export const BRADYCARDIA_HUB_INFO_PAGES = {
    'brdy-steps': {
        id: 'brdy-steps',
        title: 'Bradycardia Hub: Steps Summary',
        subtitle: 'Stability, ECG, cause, pacing, disposition',
        sections: [
            { body: '1. **Unstable?** Hypotension, shock, chest pain, heart failure or confusion: [treat now](#/node/brdy-unstable). No pulse: [Bradycardic Arrest](#/tree/bradycardic-arrest).\n2. **ECG and rhythm strip:** sinus, block, or wide and bizarre. [1]\n3. **Reversible causes:** potassium, drugs, ischemia, temperature, oxygen, thyroid, Lyme. [1]\n4. **Sort the differential:** [Five questions](#/node/brdy-ask), [differential](#/node/brdy-ddx).\n5. **Workup:** [Workup](#/node/brdy-workup).\n6. **Disposition:** monitored bed for symptoms or Mobitz II and higher block [1]; otherwise [observe or discharge](#/node/brdy-negative).' },
            { heading: 'Image credits', body: 'Sinus bradycardia 12-lead ECG: Ewingdo, https://commons.wikimedia.org/wiki/File:ECG_Sinus_Bradycardia_49_bpm.jpg , CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), unchanged.\n\nJunctional rhythm ECG: Dhaval Desai, MD, MPH, https://commons.wikimedia.org/wiki/File:ECG_of_Junctional_Rhythm.png , CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), converted to JPEG.\n\nMobitz I rhythm strips: Michael Rosengarten BEng, MD.McGill, https://commons.wikimedia.org/wiki/File:E267_(CardioNetworks_ECGpedia).jpg , CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/), resized.\n\n2:1 block and Mobitz II rhythm strips: Michael Rosengarten BEng, MD.McGill, https://commons.wikimedia.org/wiki/File:E000738_(CardioNetworks_ECGpedia).jpg , CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/), resized.\n\nComplete heart block 12-lead ECG: Michael Rosengarten BEng, MD.McGill, https://commons.wikimedia.org/wiki/File:E312_(CardioNetworks_ECGpedia).jpg , CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/), resized, compressed.\n\nHyperkalemia with BRASH ECG: Diribe N, Le J, https://pmc.ncbi.nlm.nih.gov/articles/PMC6682249/ , CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), unchanged.\n\nDigoxin effect ECG: James Heilman, MD, https://commons.wikimedia.org/wiki/File:DigToxCrop.jpg , CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/), unchanged.' },
        ],
        citations: pick(1),
    },
    'brdy-stop': {
        id: 'brdy-stop',
        title: 'Bradycardia Hub: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT wait on atropine when the patient is unstable', body: 'Below the AV node it may not work. Start an infusion and pace. Digoxin toxicity is the exception: antibody fragments before pacing. [Treat now](#/node/brdy-unstable) [1][8]' },
            { heading: '🛑 Do NOT give atropine to a heart transplant without reinnervation', body: 'Guideline: harm. [Treat now](#/node/brdy-unstable) [1]' },
            { heading: '🛑 Do NOT dismiss a mildly high potassium', body: 'With an AV nodal blocker and kidney injury it can cause profound bradycardia. [Potassium or BRASH](#/node/brdy-potassium) [2][3]' },
            { heading: '🛑 Do NOT discharge Mobitz II or complete block because the patient feels well', body: 'These need monitoring and a pacemaker decision. [Workup](#/node/brdy-workup) [1]' },
            { heading: '🛑 Do NOT commit to a permanent pacemaker before treating a reversible cause', body: 'Lyme carditis and drug toxicity get temporary support first. [Differential](#/node/brdy-ddx) [1]' },
            { heading: '🛑 Do NOT push atropine in a hypoxic child instead of ventilating', body: 'Fix the airway and breathing first. [Child](#/node/brdy-child) [7]' },
        ],
        citations: pick(1, 2, 3, 7, 8),
    },
};
