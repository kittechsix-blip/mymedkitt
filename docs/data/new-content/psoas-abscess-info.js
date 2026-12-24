// myMedKitt: Psoas Abscess & Pyomyositis info pages (Steps, Stop).
// Citation numbers match PSOAS_ABSCESS_CITATIONS.
// A copy of PSOAS_ABSCESS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const PSOAS_ABSCESS_CITATIONS = [
    { "num": 1, "text": "Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America (Pyomyositis). Clin Infect Dis. 2014;59(2):147-159. https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/" },
    { "num": 2, "text": "Lee YC, Li JJ, Hsiao CH, Yen CC. Clinical characteristics and in-hospital outcomes in patients with iliopsoas abscess: a multicenter study. J Clin Med. 2023;12(8):2760. https://pubmed.ncbi.nlm.nih.gov/37109097/" },
    { "num": 3, "text": "Sato T, Kudo D, Kushimoto S. Epidemiological features and outcomes of patients with psoas abscess: a retrospective cohort study. Ann Med Surg (Lond). 2021;62:114-118. https://pubmed.ncbi.nlm.nih.gov/33520205/" },
    { "num": 4, "text": "Wong OF, Ho PL, Lam SK. Retrospective review of clinical presentations, microbiology, and outcomes of patients with psoas abscess. Hong Kong Med J. 2013;19(5):416-423. https://pubmed.ncbi.nlm.nih.gov/23603777/" },
    { "num": 5, "text": "Thai KL, Pham NH, Nguyen TT, Tran-Ngoc N, et al. Clinical characteristics and factors associated with in-hospital mortality in psoas abscess: a retrospective cohort study from Vietnam. BMC Infect Dis. 2026;26. https://pubmed.ncbi.nlm.nih.gov/42001027/" },
    { "num": 6, "text": "Shoji H, Ohashi M, Yajiri Y, et al. Indication for drainage for a hematogenous iliopsoas abscess: analysis of patients initially treated without drainage. J Orthop Sci. 2021;26(6):1130-1134. https://pubmed.ncbi.nlm.nih.gov/33317896/" },
    { "num": 7, "text": "Berbari EF, Kanj SS, Kowalski TJ, et al. 2015 Infectious Diseases Society of America clinical practice guidelines for the diagnosis and treatment of native vertebral osteomyelitis in adults. Clin Infect Dis. 2015;61(6):e26-e46. https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis/" },
    { "num": 8, "text": "Thakral A, Prasad D, Katyal S, Kumar A. Characteristics and outcomes of psoas abscess: experience from a tertiary care center in North India. Cureus. 2022;14(1):e21358. https://pubmed.ncbi.nlm.nih.gov/35198272/" },
    { "num": 9, "text": "Vij N, Ranade AS, Kang P, Belthur MV. Primary bacterial pyomyositis in children: a systematic review. J Pediatr Orthop. 2021;41(9):e849-e854. https://pubmed.ncbi.nlm.nih.gov/34411048/" },
];
const pick = (...nums) => PSOAS_ABSCESS_CITATIONS.filter((c) => nums.includes(c.num));
export const PSOAS_ABSCESS_INFO_PAGES = {
    'psoas-abscess-steps': {
        id: 'psoas-abscess-steps',
        title: 'Psoas Abscess & Pyomyositis: Steps Summary',
        subtitle: 'Cultures, imaging, antibiotics, drainage, source',
        sections: [
            { heading: '1 · Suspect it', body: 'Fever with back, flank, hip or deep muscle pain; the psoas sign is often negative. [2][5] Open [Start](#/node/psoas-start).' },
            { heading: '2 · Rule out the emergencies', body: 'Necrotizing infection, cord compression, bleeding into the muscle. [1][7] Open [Urgent problems](#/node/psoas-triage).' },
            { heading: '3 · Image', body: 'CT with contrast for psoas, MRI for muscle and spine. [1][3] Open [CT or MRI](#/node/psoas-imaging).' },
            { heading: '4 · Antibiotics', body: 'Blood cultures, then vancomycin; add gram-negative cover when indicated. [1][7] Open [Antibiotics](#/node/psoas-abx).' },
            { heading: '5 · Drain', body: 'Radiology or surgery; culture the pus. [1][2] Open [Drain](#/node/psoas-drain).' },
            { heading: '6 · Source', body: 'Spine, bowel, kidney, heart valve, hip, tuberculosis. [2][7][8] Open [Find the source](#/node/psoas-source).' },
            { heading: '7 · Admit', body: 'ICU for shock; infectious disease and drainage team. [2] Open [Admit](#/node/psoas-dispo).' },
        ],
        citations: pick(1, 2, 3, 5, 7, 8),
    },
    'psoas-abscess-stop': {
        id: 'psoas-abscess-stop',
        title: 'Psoas Abscess & Pyomyositis: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT rule it out on a negative psoas sign or no fever', body: 'Both are often absent. [Start](#/node/psoas-start)' },
            { heading: '🛑 Do NOT wait for imaging when the exam says necrotizing infection', body: 'Call surgery. [Necrotizing infection](#/node/psoas-nsti)' },
            { heading: '🛑 Do NOT miss a neurologic deficit', body: 'Image the spine as an emergency. [Spine](#/node/psoas-spine)' },
            { heading: '🛑 Do NOT give antibiotics before drawing blood cultures', body: 'Cultures often name the organism. [Antibiotics](#/node/psoas-abx)' },
            { heading: '🛑 Do NOT treat pus with antibiotics alone by default', body: 'Ask radiology or surgery about drainage. [Drain](#/node/psoas-drain)' },
            { heading: '🛑 Do NOT stop at the abscess', body: 'Most spread from the spine, bowel or urinary tract. [Find the source](#/node/psoas-source)' },
            { heading: '🛑 Do NOT call a muscle mass an abscess in an anticoagulated patient without thinking of blood', body: 'Reverse and replace as indicated. [Bleeding](#/node/psoas-bleed)' },
        ],
        citations: pick(1, 2, 5, 7),
    },
};
