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
    { "num": 7, "text": "Topjian AA, Raymond TT, Atkins D, et al. Part 4: Pediatric Basic and Advanced Life Support: 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2020;142(16_suppl_2):S469-S523. doi:10.1161/CIR.0000000000000901" },
    { "num": 8, "text": "Taboulet P, Baud FJ, Bismuth C, Vicaut E. Acute digitalis intoxication: is pacing still appropriate? J Toxicol Clin Toxicol. 1993;31(2):261-273. PMID: 8492339." },
];
const pick = (...nums) => BRADYCARDIA_HUB_CITATIONS.filter((c) => nums.includes(c.num));
export const BRADYCARDIA_HUB_INFO_PAGES = {
    'brdy-steps': {
        id: 'brdy-steps',
        title: 'Bradycardia Hub: Steps Summary',
        subtitle: 'Stability, ECG, cause, pacing, disposition',
        sections: [
            { body: '1. **Unstable?** Hypotension, shock, chest pain, heart failure or confusion: [treat now](#/node/brdy-unstable). No pulse: [Bradycardic Arrest](#/tree/bradycardic-arrest).\n2. **ECG and rhythm strip:** sinus, block, or wide and bizarre. [1]\n3. **Reversible causes:** potassium, drugs, ischemia, temperature, oxygen, thyroid, Lyme. [1]\n4. **Sort the differential:** [Five questions](#/node/brdy-ask), [differential](#/node/brdy-ddx).\n5. **Workup:** [Workup](#/node/brdy-workup).\n6. **Disposition:** monitored bed for symptoms or Mobitz II and higher block [1]; otherwise [observe or discharge](#/node/brdy-negative).' },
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
        citations: pick(1, 2, 3, 7),
    },
};
