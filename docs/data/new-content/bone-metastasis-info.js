// myMedKitt: bone metastasis info pages: steps and stop. Citation numbers match BONE_METASTASIS_CITATIONS.
// A copy of BONE_METASTASIS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const BONE_METASTASIS_CITATIONS = [
    { "num": 1, "text": "Mirels H. Metastatic disease in long bones. A proposed scoring system for diagnosing impending pathologic fractures. Clin Orthop Relat Res. 1989;(249):256-264. https://pubmed.ncbi.nlm.nih.gov/2684463/" },
    { "num": 2, "text": "Kimura T, Torigoe T, Watanabe T, et al. Discrepancy between X-ray and CT assessment in the Mirels score for long bone metastasis. BMC Musculoskelet Disord. 2025;27:24. https://pmc.ncbi.nlm.nih.gov/articles/PMC12797479/" },
    { "num": 3, "text": "Damron TA, Morgan H, Prakash D, et al. Critical evaluation of Mirels' rating system for impending pathologic fractures. Clin Orthop Relat Res. 2003;(415 Suppl):S201-S207. https://pubmed.ncbi.nlm.nih.gov/14600611/" },
    { "num": 4, "text": "Hoban KA, Downie S, Adamson DJA, et al. Mirels' score for upper limb metastatic lesions: do we need a different cutoff for recommending prophylactic fixation? JSES Int. 2022;6:675-681. https://pmc.ncbi.nlm.nih.gov/articles/PMC9264023/" },
    { "num": 5, "text": "van der Linden YM, Kroon HM, Dijkstra SP, et al. Simple radiographic parameter predicts fracturing in metastatic femoral bone lesions: results from a randomised trial. Radiother Oncol. 2003;69(1):21-31. https://pubmed.ncbi.nlm.nih.gov/14597353/" },
    { "num": 6, "text": "Alcorn S, Cortés ÁA, Bradfield L, et al. External beam radiation therapy for palliation of symptomatic bone metastases: an ASTRO clinical practice guideline. Pract Radiat Oncol. 2024;14(5):377-397. https://pubmed.ncbi.nlm.nih.gov/38788923/" },
    { "num": 7, "text": "Gonzalez MR, Bryce-Alberti M, Pretell-Mazzini J. Management of long bones metastatic disease: concepts that we all know but not always remember. Orthop Res Rev. 2022;14:393-406. https://pmc.ncbi.nlm.nih.gov/articles/PMC9661996/" },
    { "num": 8, "text": "Verspoor FGM, Hannink G, Parry M, et al. The importance of awaiting biopsy results in solitary pathological proximal femoral fractures. Ann Surg Oncol. 2023;30(12):7882-7891. https://pubmed.ncbi.nlm.nih.gov/37505350/" },
    { "num": 9, "text": "Rougraff BT, Kneisl JS, Simon MA. Skeletal metastases of unknown origin. A prospective study of a diagnostic strategy. J Bone Joint Surg Am. 1993;75(9):1276-1281. https://pubmed.ncbi.nlm.nih.gov/8408149/" },
    { "num": 10, "text": "Gerrand C, Amary F, Anwar HA, et al. UK guidelines for the management of bone sarcomas. Br J Cancer. 2025;132:32-48. https://pmc.ncbi.nlm.nih.gov/articles/PMC11723950/" },
    { "num": 11, "text": "Singer E, Elsayem A, Nassif T, et al. Initial management and disposition of metastatic spinal cord compression in the emergency department: a review of the literature. Ann Med. 2025;57:2568117. https://pmc.ncbi.nlm.nih.gov/articles/PMC12490351/" },
];
const pick = (...nums) => BONE_METASTASIS_CITATIONS.filter((c) => nums.includes(c.num));
export const BONE_METASTASIS_INFO_PAGES = {
    'bone-metastasis-steps': {
        id: 'bone-metastasis-steps',
        title: 'Bone Metastasis & Pathologic Fracture: Steps Summary',
        subtitle: 'Cord, films, calcium, stage, fracture risk, disposition',
        sections: [
            { heading: '1 · Cord and pain', body: 'Weakness, numbness or bladder or bowel change means cord compression until proven otherwise. [11] Open [Start](#/node/bmet-start).' },
            { heading: '2 · Films and labs', body: 'Two views with the joints above and below; calcium. [7] Open [Films and labs](#/node/bmet-films) and [what you found](#/node/bmet-source).' },
            { heading: '3 · Broken bone', body: 'Splint, orthopedics, no unbiopsied single lesion fixed. [8] Open [Pathologic fracture](#/node/bmet-broken).' },
            { heading: '4 · New or single lesion', body: 'Stage, then biopsy, then fix. [9][10] Open [New lesion](#/node/bmet-unknown).' },
            { heading: '5 · Fracture risk', body: 'Mirels score for long bones. [1] Open [Will it break?](#/node/bmet-risk) and [Surgery or radiation](#/node/bmet-plan).' },
            { heading: '6 · Disposition', body: 'Open [Where to](#/node/bmet-dispo), [Admit](#/node/bmet-admit) and [Discharge](#/node/bmet-home).' },
        ],
        citations: pick(1, 7, 8, 9, 10, 11),
    },
    'bone-metastasis-stop': {
        id: 'bone-metastasis-stop',
        title: 'Bone Metastasis & Pathologic Fracture: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT send home new weakness or bladder change with back pain', body: 'It needs cord compression work-up now. [Start](#/node/bmet-start)' },
            { heading: '🛑 Do NOT let a normal film end the work-up of persistent bone pain', body: 'Persistent pain or a mass needs MRI. [Films and labs](#/node/bmet-films)' },
            { heading: '🛑 Do NOT forget the calcium', body: 'High calcium can cause kidney failure and arrhythmia. [Films and labs](#/node/bmet-films)' },
            { heading: '🛑 Do NOT call a single lesion a metastasis', body: 'It may be a sarcoma, even with a past cancer. [New lesion](#/node/bmet-unknown)' },
            { heading: '🛑 Do NOT let it be nailed before staging and biopsy', body: 'Surgery through a sarcoma can cost the limb. [New lesion](#/node/bmet-unknown)' },
            { heading: '🛑 Do NOT trust a low Mirels score in a painful arm', body: 'The score performs poorly in the upper limb. [Will it break?](#/node/bmet-risk)' },
            { heading: '🛑 Do NOT send a threatened bone to radiation first', body: 'Score 8 or more: orthopedics sees it before radiation. [Surgery or radiation](#/node/bmet-plan)' },
        ],
        citations: pick(1, 4, 7, 8, 10, 11),
    },
};
