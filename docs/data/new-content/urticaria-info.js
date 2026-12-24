// myMedKitt: Urticaria info pages: steps and stop. Citation numbers match URTICARIA_CITATIONS.
// A copy of URTICARIA_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const URTICARIA_CITATIONS = [
    { "num": 1, "text": "Zuberbier T, Abdul Latiff AH, Abuzakouk M, et al. The international EAACI/GA2LEN/EuroGuiDerm/APAAACI guideline for the definition, classification, diagnosis, and management of urticaria. Allergy. 2022;77(3):734-766. doi:10.1111/all.15090" },
    { "num": 2, "text": "Cardona V, Ansotegui IJ, Ebisawa M, et al. World Allergy Organization anaphylaxis guidance 2020. World Allergy Organ J. 2020;13(10):100472. https://pmc.ncbi.nlm.nih.gov/articles/PMC7607509/" },
    { "num": 3, "text": "Barniol C, Dehours E, Mallet J, et al. Levocetirizine and prednisone are not superior to levocetirizine alone for the treatment of acute urticaria: a randomized double-blind clinical trial. Ann Emerg Med. 2018;71(1):125-131. doi:10.1016/j.annemergmed.2017.03.006" },
    { "num": 4, "text": "Hu W, Zhu Y, Geng S, Cao Z, Peng B. Clinical profile of patients with urticarial vasculitis in China: a retrospective of 142 cases. J Inflamm Res. 2026;19:576374. doi:10.2147/JIR.S576374" },
    { "num": 5, "text": "Norton AE, Risma K, Ben-Shoshan M. Serum sickness-like reactions in children: is lifelong avoidance indicated? J Allergy Clin Immunol Pract. 2025;13(5):969-977. doi:10.1016/j.jaip.2025.01.041" },
    { "num": 6, "text": "Delli Colli L, Gabrielli S, Abrams EM, et al. Differentiating between beta-lactam-induced serum sickness-like reactions and viral exanthem in children using a graded oral challenge. J Allergy Clin Immunol Pract. 2021;9(2):916-921. doi:10.1016/j.jaip.2020.08.047" },
    { "num": 7, "text": "Cetirizine hydrochloride oral solution, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05324e41-ee3f-0e4b-e063-6294a90a102c" },
    { "num": 8, "text": "Loratadine tablets, over-the-counter drug label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0038bc38-c205-4d8d-ab78-1abbcd76829e" },
];
const pick = (...nums) => URTICARIA_CITATIONS.filter((c) => nums.includes(c.num));
export const URTICARIA_INFO_PAGES = {
    'urticaria-steps': {
        id: 'urticaria-steps',
        title: 'Urticaria: Steps Summary',
        subtitle: 'Anaphylaxis, mimics, antihistamine, discharge',
        sections: [
            { heading: '1 · Anaphylaxis first', body: 'Airway, breathing, blood pressure, severe gut symptoms. Any of these: [Anaphylaxis](#/tree/anaphylaxis). [2] Open [Start](#/node/urt-start).' },
            { heading: '2 · Look for a mimic', body: 'One spot over 24 hours, painful or non-blanching: [vasculitis](#/node/urt-vasculitis). Joint pain, blisters or mucosal sores: [drug reaction](#/node/urt-drug). [1][4] Open [Lesion check](#/node/urt-mimic).' },
            { heading: '3 · History', body: 'Drugs, food, infection, physical triggers. Usually no labs. [1] Open [History](#/node/urt-history).' },
            { heading: '4 · Treat', body: 'Second-generation H1 antihistamine daily, up to four times the dose if needed. Steroids are not routine. [1][3] Open [Treatment](#/node/urt-treat).' },
            { heading: '5 · Discharge', body: 'Return precautions; refer if over 6 weeks. [1] Open [Disposition](#/node/urt-dispo).' },
        ],
        citations: pick(1, 2, 3, 4),
    },
    'urticaria-stop': {
        id: 'urticaria-stop',
        title: 'Urticaria: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT give only an antihistamine for anaphylaxis', body: 'Epinephrine IM comes first. [Anaphylaxis or angioedema](#/node/urt-escalate)' },
            { heading: '🛑 Do NOT rule out anaphylaxis because the skin is clear', body: 'Hypotension, bronchospasm or laryngeal signs after a likely allergen count without hives. [Start](#/node/urt-start)' },
            { heading: '🛑 Do NOT treat swelling without wheals as hives', body: 'Bradykinin angioedema needs its own pathway. [Swelling alone](#/node/urt-escalate)' },
            { heading: '🛑 Do NOT reach for diphenhydramine or hydroxyzine first', body: 'They sedate and are anticholinergic. Use a second-generation drug. [Treatment](#/node/urt-treat)' },
            { heading: '🛑 Do NOT add prednisone to every case', body: 'It did not improve itch or relapse in an ED trial of adults. [Treatment](#/node/urt-treat)' },
            { heading: '🛑 Do NOT call a painful or bruising lesion simple urticaria', body: 'Think urticarial vasculitis and arrange biopsy. [Vasculitis](#/node/urt-vasculitis)' },
            { heading: '🛑 Do NOT write a lifelong drug allergy without follow-up testing', body: 'Refer a suspected serum sickness-like reaction to allergy. [Drug reaction](#/node/urt-drug)' },
        ],
        citations: pick(1, 2, 3, 4, 5, 6),
    },
};
