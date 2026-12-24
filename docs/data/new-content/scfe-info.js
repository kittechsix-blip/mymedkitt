// myMedKitt: SCFE and Perthes info pages: steps and stop. Citation numbers match SCFE_CITATIONS.
// A copy of SCFE_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const SCFE_CITATIONS = [
    { "num": 1, "text": "Loder RT, Richards BS, Shapiro PS, Reznick LR, Aronson DD. Acute slipped capital femoral epiphysis: the importance of physeal stability. J Bone Joint Surg Am. 1993;75(8):1134-1140. https://pubmed.ncbi.nlm.nih.gov/8354671/" },
    { "num": 2, "text": "Aronsson DD, Loder RT, Breur GJ, Weinstein SL. Slipped capital femoral epiphysis: current concepts. J Am Acad Orthop Surg. 2006;14(12):666-679. https://pubmed.ncbi.nlm.nih.gov/17077339/" },
    { "num": 3, "text": "Kocher MS, Bishop JA, Weed B, et al. Delay in diagnosis of slipped capital femoral epiphysis. Pediatrics. 2004;113(4):e322-e325. https://pubmed.ncbi.nlm.nih.gov/15060261/" },
    { "num": 4, "text": "Uvodich M, Schwend R, Stevanovic O, et al. Patterns of pain in adolescents with slipped capital femoral epiphysis. J Pediatr. 2019;206:184-189. https://pubmed.ncbi.nlm.nih.gov/30454962/" },
    { "num": 5, "text": "Pinkowsky GJ, Hennrikus WL. Klein line on the anteroposterior radiograph is not a sensitive diagnostic radiologic test for slipped capital femoral epiphysis. J Pediatr. 2013;162(4):804-807. https://pubmed.ncbi.nlm.nih.gov/23149177/" },
    { "num": 6, "text": "Green DW, Mogekwu N, Scher DM, et al. A modification of Klein's line to improve sensitivity of the anterior-posterior radiograph in slipped capital femoral epiphysis. J Pediatr Orthop. 2009;29(5):449-453. https://pubmed.ncbi.nlm.nih.gov/19568015/" },
    { "num": 7, "text": "Fischer-Colbrie ME, Louer CR, Bomar JD, et al. Predicting epiphyseal stability of slipped capital femoral epiphysis with preoperative CT imaging. J Child Orthop. 2020;14:68-75. https://pmc.ncbi.nlm.nih.gov/articles/PMC7043117/" },
    { "num": 8, "text": "Mahran MA, Baraka MM, Hefny HM. Slipped capital femoral epiphysis: a review of management in the hip impingement era. SICOT J. 2017;3:35. https://pmc.ncbi.nlm.nih.gov/articles/PMC5434664/" },
    { "num": 9, "text": "Ibrahim T, Ball M, Riaz M, Kenawey M. Avascular necrosis and time to surgery for unstable slipped capital femoral epiphysis: a systematic review and meta-analysis. J Pediatr Orthop. 2022;42(10):545-551. https://pubmed.ncbi.nlm.nih.gov/35941089/" },
    { "num": 10, "text": "Swarup I, Goodbody C, Goto R, Sankar WN, Fabricant PD. Risk factors for contralateral slipped capital femoral epiphysis: a meta-analysis of cohort and case-control studies. J Pediatr Orthop. 2020;40(6):e446-e453. https://pubmed.ncbi.nlm.nih.gov/32501913/" },
    { "num": 11, "text": "Loder RT, Greenfield ML. Clinical characteristics of children with atypical and idiopathic slipped capital femoral epiphysis: description of the age-weight test. J Pediatr Orthop. 2001;21(4):481-487. https://pubmed.ncbi.nlm.nih.gov/11433161/" },
    { "num": 12, "text": "Loder RT, Wittenberg B, DeSilva G. Slipped capital femoral epiphysis associated with endocrine disorders. J Pediatr Orthop. 1995;15(3):349-356. https://pubmed.ncbi.nlm.nih.gov/7790494/" },
    { "num": 13, "text": "Loder RT, Hensinger RN. Slipped capital femoral epiphysis associated with renal failure osteodystrophy. J Pediatr Orthop. 1997;17(2):205-211. https://pubmed.ncbi.nlm.nih.gov/9075097/" },
    { "num": 14, "text": "Braun S, Adolf S, Brenneis M, et al. Legg-Calvé-Perthes disease: surgical treatment options. Arch Orthop Trauma Surg. 2025;145:186. https://pmc.ncbi.nlm.nih.gov/articles/PMC11903597/" },
    { "num": 15, "text": "Laine JC, Novotny SA, Tis JE, et al. Demographics and clinical presentation of early-stage Legg-Calvé-Perthes disease: a prospective, multicenter, international study. J Am Acad Orthop Surg. 2021;29(2):e85-e91. https://pubmed.ncbi.nlm.nih.gov/32868700/" },
    { "num": 16, "text": "Herring JA, Kim HT, Browne R. Legg-Calvé-Perthes disease. Part II: prospective multicenter study of the effect of treatment on outcome. J Bone Joint Surg Am. 2004;86(10):2121-2134. https://pubmed.ncbi.nlm.nih.gov/15466720/" },
];
const pick = (...nums) => SCFE_CITATIONS.filter((c) => nums.includes(c.num));
export const SCFE_INFO_PAGES = {
    'scfe-steps': {
        id: 'scfe-steps',
        title: 'SCFE & Perthes Disease: Steps Summary',
        subtitle: 'Suspect, film both hips, stable or unstable, orthopedics',
        sections: [
            { heading: '1 · Suspect it', body: 'Groin, thigh or knee pain, or a limp. No weight on the leg while you work it up. [2][3][8] Open [Start](#/node/scfe-start).' },
            { heading: '2 · Film both hips', body: 'AP pelvis plus a lateral: frog-leg if the child can walk, cross-table if not. [2][5][7] Open [X-ray views](#/node/scfe-films).' },
            { heading: '3 · Stable or unstable', body: 'Unable to walk even with crutches means unstable. [1] Open [Can the child walk?](#/node/scfe-stability) and [unstable slip](#/node/scfe-unstable).' },
            { heading: '4 · Orthopedics', body: 'Same day, no ED reduction. [2][8] Open [Orthopedics](#/node/scfe-ortho).' },
            { heading: '5 · Other hip and cause', body: 'Film the other hip. Atypical age or low weight: look for endocrine or kidney disease. [10][11] Open [Cause](#/node/scfe-cause).' },
            { heading: '6 · Perthes', body: 'Young child, slow limp, early film may be normal. [14] Open [Perthes](#/node/scfe-perthes).' },
            { heading: '7 · Disposition', body: 'Admit every slip. [2] Open [Admit](#/node/scfe-dispo), [no slip seen](#/node/scfe-negative) and [Perthes referral](#/node/scfe-perthes-dispo).' },
        ],
        citations: pick(1, 2, 3, 5, 7, 8, 10, 11, 14),
    },
    'scfe-stop': {
        id: 'scfe-stop',
        title: 'SCFE & Perthes Disease: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT work up knee pain without examining the hip', body: 'Knee and distal thigh pain go with later diagnosis. [Start](#/node/scfe-start)' },
            { heading: '🛑 Do NOT let the child walk on a suspected slip', body: 'Wheelchair or stretcher until orthopedics has decided. [Start](#/node/scfe-start)' },
            { heading: '🛑 Do NOT clear the hip on the AP film alone', body: 'The classic Klein line misses most slips; the lateral view shows them. [X-ray views](#/node/scfe-films)' },
            { heading: '🛑 Do NOT force a frog-leg position in a child who cannot walk', body: 'Get a cross-table lateral. [X-ray views](#/node/scfe-films)' },
            { heading: '🛑 Do NOT try to reduce the slip in the ED', body: 'Reduction belongs to orthopedics in the operating room. [Orthopedics](#/node/scfe-ortho)' },
            { heading: '🛑 Do NOT forget the other hip', body: 'Slips can affect both sides, together or later. [Cause](#/node/scfe-cause)' },
            { heading: '🛑 Do NOT call a normal early film "no Perthes"', body: 'MRI shows the disease before the film does. [Perthes](#/node/scfe-perthes)' },
        ],
        citations: pick(2, 3, 5, 6, 7, 8, 10, 14),
    },
};
