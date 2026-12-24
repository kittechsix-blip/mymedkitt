// myMedKitt: Lymph node infection info pages: steps and stop.
// Citation numbers match ACUTE_LYMPHADENITIS_CITATIONS.
// A copy of ACUTE_LYMPHADENITIS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const ACUTE_LYMPHADENITIS_CITATIONS = [
    { "num": 1, "text": "Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10-e52. https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/" },
    { "num": 2, "text": "Bass JW, Freitas BC, Freitas AD, et al. Prospective randomized double blind placebo-controlled evaluation of azithromycin for treatment of cat-scratch disease. Pediatr Infect Dis J. 1998;17(6):447-452. https://pubmed.ncbi.nlm.nih.gov/9655532/" },
    { "num": 3, "text": "Wu J, Ge L, Wang X, Jin Y. Role of point-of-care ultrasound in the diagnosis of an abscess in paediatric skin and soft tissue infections: a systematic review and meta-analysis. Med Ultrason. 2022;24(3):339-347. https://pubmed.ncbi.nlm.nih.gov/34379709/" },
    { "num": 4, "text": "Baek MY, Park KH, We JH, Park SE. Needle aspiration as therapeutic management for suppurative cervical lymphadenitis in children. Korean J Pediatr. 2010;53(8):801-804. https://pubmed.ncbi.nlm.nih.gov/21189978/" },
    { "num": 5, "text": "Kwon M, Seo JH, Cho KJ, et al. Suggested protocol for managing acute suppurative cervical lymphadenitis in children to reduce unnecessary surgical interventions. Ann Otol Rhinol Laryngol. 2016;125(12):953-958. https://pubmed.ncbi.nlm.nih.gov/27553593/" },
    { "num": 6, "text": "Redaelli de Zinis LO, Bazzana T, Migliorati S, et al. Complete surgical excision of cervicofacial nontuberculous mycobacterial lymphadenitis in children. Children (Basel). 2026;13(11):1480. https://pubmed.ncbi.nlm.nih.gov/43089613/" },
    { "num": 7, "text": "Roohani C, Evans AS, Chorney SR, Liu CC. Observation-only management of cervicofacial nontuberculous mycobacterial lymphadenitis in children. Laryngoscope. 2026;136(2):977-982. https://pubmed.ncbi.nlm.nih.gov/40787804/" },
    { "num": 8, "text": "Mandell DL, Wald ER, Michaels MG, Dohar JE. Management of nontuberculous mycobacterial cervical lymphadenitis. Arch Otolaryngol Head Neck Surg. 2003;129(3):341-344. https://pubmed.ncbi.nlm.nih.gov/12622546/" },
    { "num": 9, "text": "Lindeboom JA, Kuijper EJ, Bruijnesteijn van Coppenraet ES, et al. Surgical excision versus antibiotic treatment for nontuberculous mycobacterial cervicofacial lymphadenitis in children: a multicenter, randomized, controlled trial. Clin Infect Dis. 2007;44(8):1057-1064. https://pubmed.ncbi.nlm.nih.gov/17366449/" },
    { "num": 10, "text": "Lindeboom JA. Conservative wait-and-see therapy versus antibiotic treatment for nontuberculous mycobacterial cervicofacial lymphadenitis in children. Clin Infect Dis. 2011;52(2):180-184. https://pubmed.ncbi.nlm.nih.gov/21288841/" },
    { "num": 11, "text": "Pynnonen MA, Gillespie MB, Roman B, et al. Clinical practice guideline: evaluation of the neck mass in adults. Otolaryngol Head Neck Surg. 2017;157(2 Suppl):S1-S30. https://pubmed.ncbi.nlm.nih.gov/28891406/" },
    { "num": 12, "text": "Cheson BD, Fisher RI, Barrington SF, et al. Recommendations for initial evaluation, staging, and response assessment of Hodgkin and non-Hodgkin lymphoma: the Lugano classification. J Clin Oncol. 2014;32(27):3059-3068. https://pmc.ncbi.nlm.nih.gov/articles/PMC4979083/" },
];
const pick = (...nums) => ACUTE_LYMPHADENITIS_CITATIONS.filter((c) => nums.includes(c.num));
export const ACUTE_LYMPHADENITIS_INFO_PAGES = {
    'acute-lymphadenitis-steps': {
        id: 'acute-lymphadenitis-steps',
        title: 'Lymph Node Infection: Steps Summary',
        subtitle: 'Danger, type, pus, antibiotic, disposition',
        sections: [
            { heading: '1 · Danger first', body: 'Airway, deep neck spread, sepsis, necrotizing infection. [1] Open [Start](#/node/lnad-start).' },
            { heading: '2 · Which kind', body: 'Hot node, red streak, cat scratch, slow painless node in a child, or a node that does not settle. Open [What are you looking at](#/node/lnad-type), [red streak](#/node/lnad-streak) and [persistent node](#/node/lnad-persist).' },
            { heading: '3 · Look for pus', body: 'Ultrasound, then incision or needle. [1][3][4] Open [Ultrasound](#/node/lnad-drain) and [Drain or needle](#/node/lnad-pus).' },
            { heading: '4 · Antibiotic', body: 'Streptococci and S. aureus, MRSA cover for risks. [1] Open [Antibiotics](#/node/lnad-abx), [cat scratch](#/node/lnad-cat) and [mycobacteria](#/node/lnad-ntm).' },
            { heading: '5 · Disposition', body: 'Open [Home or admit](#/node/lnad-dispo), [home](#/node/lnad-home) and [admit](#/node/lnad-admit).' },
        ],
        citations: pick(1, 3, 4),
    },
    'acute-lymphadenitis-stop': {
        id: 'acute-lymphadenitis-stop',
        title: 'Lymph Node Infection: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT miss a threatened airway', body: 'Drooling, stridor, muffled voice or trismus is not a simple node. [Start](#/node/lnad-start)' },
            { heading: '🛑 Do NOT cut a neck swelling blind', body: 'Scan it first and know where the vessels and nerves are. [Ultrasound](#/node/lnad-drain)' },
            { heading: '🛑 Do NOT incise a slow purple node in a child', body: 'Simple incision of a mycobacterial node was followed by prolonged discharge and scarring. [8] [Mycobacteria](#/node/lnad-ntm)' },
            { heading: '🛑 Do NOT rely on needle aspiration for a skin abscess', body: 'It worked in 25% in a trial of skin abscesses. [1] [Drain or needle](#/node/lnad-pus)' },
            { heading: '🛑 Do NOT forget MRSA risks', body: 'Penetrating trauma, known MRSA, injection drug use and SIRS change the cover. [1] [Antibiotics](#/node/lnad-abx)' },
            { heading: '🛑 Do NOT keep repeating antibiotics for a node that stays', body: 'It needs a tissue diagnosis. [11][12] [Persistent node](#/node/lnad-persist)' },
            { heading: '🛑 Do NOT accept a needle aspirate as ruling out lymphoma', body: 'Fine needle aspiration is not enough for a first diagnosis. [12] [Persistent node](#/node/lnad-persist)' },
        ],
        citations: pick(1, 8, 11, 12),
    },
};
