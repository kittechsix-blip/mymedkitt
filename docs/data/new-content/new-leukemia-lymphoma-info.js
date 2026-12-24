// myMedKitt: New leukemia or lymphoma info pages: steps and stop.
// Citation numbers match NEW_LEUKEMIA_LYMPHOMA_CITATIONS.
// A copy of NEW_LEUKEMIA_LYMPHOMA_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const NEW_LEUKEMIA_LYMPHOMA_CITATIONS = [
    { "num": 1, "text": "Sanz MA, Fenaux P, Tallman MS, et al. Management of acute promyelocytic leukemia: updated recommendations from an expert panel of the European LeukemiaNet. Blood. 2019;133(15):1630-1643. https://pmc.ncbi.nlm.nih.gov/articles/PMC6509567/" },
    { "num": 2, "text": "Arber DA, Borowitz MJ, Cessna M, et al. Initial diagnostic workup of acute leukemia: guideline from the College of American Pathologists and the American Society of Hematology. Arch Pathol Lab Med. 2017;141(10):1342-1393. https://pubmed.ncbi.nlm.nih.gov/28225303/" },
    { "num": 3, "text": "Metcalf RA, Nahirniak S, Guyatt G, et al. Platelet transfusion: 2025 AABB and ICTMG international clinical practice guidelines. JAMA. 2025;334(7):606-617. https://pubmed.ncbi.nlm.nih.gov/40440268/" },
    { "num": 4, "text": "Musick JO, Williams EK, Fibben KS, et al. Redefining hyperviscosity in acute leukemia: potential implications for red cell transfusions in the microvasculature. Am J Hematol. 2024;99(6):1103-1107. https://pubmed.ncbi.nlm.nih.gov/38572662/" },
    { "num": 5, "text": "Anghelescu DL, Burgoyne LL, Liu T, et al. Clinical and diagnostic imaging findings predict anesthetic complications in children presenting with malignant mediastinal masses. Paediatr Anaesth. 2007;17(11):1090-1098. https://pubmed.ncbi.nlm.nih.gov/17897276/" },
    { "num": 6, "text": "Borenstein SH, Gerstle T, Malkin D, Thorner P, Filler RM. The effects of prebiopsy corticosteroid treatment on the diagnosis of mediastinal lymphoma. J Pediatr Surg. 2000;35(6):973-976. https://pubmed.ncbi.nlm.nih.gov/10873047/" },
    { "num": 7, "text": "Pynnonen MA, Gillespie MB, Roman B, et al. Clinical practice guideline: evaluation of the neck mass in adults. Otolaryngol Head Neck Surg. 2017;157(2 Suppl):S1-S30. https://pubmed.ncbi.nlm.nih.gov/28891406/" },
    { "num": 8, "text": "Cheson BD, Fisher RI, Barrington SF, et al. Recommendations for initial evaluation, staging, and response assessment of Hodgkin and non-Hodgkin lymphoma: the Lugano classification. J Clin Oncol. 2014;32(27):3059-3068. https://pmc.ncbi.nlm.nih.gov/articles/PMC4979083/" },
    { "num": 9, "text": "Madireddy S, Pou S, Mandi K, et al. Prebiopsy steroids and diagnostic yield in patients with diffuse large B-cell lymphoma. JAMA Netw Open. 2025;8(12):e2548617. https://pubmed.ncbi.nlm.nih.gov/41379445/" },
    { "num": 10, "text": "Clarke RT, Van den Bruel A, Bankhead C, et al. Clinical presentation of childhood leukaemia: a systematic review and meta-analysis. Arch Dis Child. 2016;101(10):894-901. https://pubmed.ncbi.nlm.nih.gov/27647842/" },
];
const pick = (...nums) => NEW_LEUKEMIA_LYMPHOMA_CITATIONS.filter((c) => nums.includes(c.num));
export const NEW_LEUKEMIA_LYMPHOMA_INFO_PAGES = {
    'new-leukemia-lymphoma-steps': {
        id: 'new-leukemia-lymphoma-steps',
        title: 'New Leukemia or Lymphoma: Steps Summary',
        subtitle: 'Emergencies, tests, APL, tissue, disposition',
        sections: [
            { heading: '1 · Emergencies first', body: 'Bleeding, chest mass, fever, leukostasis, cord compression. Open [Start](#/node/leuk-start).' },
            { heading: '2 · Tests today', body: 'Smear, clotting, tumor lysis labs, chest film. [2] Open [Same-day tests](#/node/leuk-smear) and [the picture](#/node/leuk-picture).' },
            { heading: '3 · APL', body: 'ATRA on suspicion, correct fibrinogen and platelets, no invasive procedures. [1] Open [APL](#/node/leuk-apl).' },
            { heading: '4 · Support', body: 'Open [blasts](#/node/leuk-blasts), [transfusion](#/node/leuk-transfuse) and [chest mass](#/node/leuk-mediastinal).' },
            { heading: '5 · Tissue', body: 'Excisional biopsy, no steroids before it. [6][8] Open [Nodes](#/node/leuk-nodes) and [children](#/node/leuk-child).' },
            { heading: '6 · Disposition', body: 'Open [Where to](#/node/leuk-dispo), [ICU](#/node/leuk-icu), [admit](#/node/leuk-admit) and [home](#/node/leuk-home).' },
        ],
        citations: pick(1, 2, 6, 8),
    },
    'new-leukemia-lymphoma-stop': {
        id: 'new-leukemia-lymphoma-stop',
        title: 'New Leukemia or Lymphoma: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT wait for genetics to start ATRA', body: 'Start when APL is suspected. [1] [APL](#/node/leuk-apl)' },
            { heading: '🛑 Do NOT place a central line or tap the spine in suspected APL', body: 'Avoid invasive procedures and leukapheresis. [1] [APL](#/node/leuk-apl)' },
            { heading: '🛑 Do NOT lie flat or sedate before looking at the chest', body: 'Orthopnea and upper body swelling predicted anesthesia complications. [5] [Chest mass](#/node/leuk-mediastinal)' },
            { heading: '🛑 Do NOT give steroids before the biopsy unless hematology asks', body: 'They delayed or impaired the diagnosis in some children with mediastinal lymphoma. [6] [Nodes](#/node/leuk-nodes)' },
            { heading: '🛑 Do NOT order red cells with a very high white count without talking to hematology', body: 'Raising the hematocrit may worsen leukostasis. [4] [Transfusion](#/node/leuk-transfuse)' },
            { heading: '🛑 Do NOT accept a needle aspirate for lymphoma', body: 'Ask for excisional or core biopsy. [8] [Nodes](#/node/leuk-nodes)' },
            { heading: '🛑 Do NOT call limb pain in a child benign without a blood count', body: 'Limb pain was present in 43% of children with leukemia. [10] [Children](#/node/leuk-child)' },
            { heading: '🛑 Do NOT send home a patient with blasts', body: 'Admit or transfer. [Where to](#/node/leuk-dispo)' },
        ],
        citations: pick(1, 4, 5, 6, 8, 10),
    },
};
