// myMedKitt: Ischemic colitis: steps and stop pages.
// Citation numbers match ISCHEMIC_COLITIS_CITATIONS.
// A copy of ISCHEMIC_COLITIS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const ISCHEMIC_COLITIS_CITATIONS = [
    { "num": 1, "text": "Brandt LJ, Feuerstadt P, Longstreth GF, Boley SJ. ACG clinical guideline: epidemiology, risk factors, patterns of presentation, diagnosis, and management of colon ischemia. Am J Gastroenterol. 2015;110(1):18-44. https://acgcdn.gi.org/wp-content/uploads/2018/04/ACG-Colon-Ischemia-Guideline-Summary.pdf" },
    { "num": 2, "text": "Ten Heggeler LB, van Dam LJ, Bijlsma A, et al. Colon ischemia: right-sided colon involvement has a different presentation, etiology and worse outcome. Best Pract Res Clin Gastroenterol. 2017;31(1):111-117. https://pubmed.ncbi.nlm.nih.gov/28395782/" },
    { "num": 3, "text": "Lee JG, Park JH, Han DS, Lee HL, Park CH, Eun CS. The uncertain effect of antimicrobial therapy in the treatment of patients with ischemic colitis. J Clin Med. 2020;9(7):2182. https://pubmed.ncbi.nlm.nih.gov/32664298/" },
    { "num": 4, "text": "Kano Y, Kimura Y, Matsui H, Fushimi K, Yasunaga H. Patient characteristics, antibiotic use, and in-hospital outcomes in patients with ischaemic colitis: a nationwide retrospective cohort study. Colorectal Dis. 2026;28(2):e70385. https://pubmed.ncbi.nlm.nih.gov/41656491/" },
];
const pick = (...nums) => ISCHEMIC_COLITIS_CITATIONS.filter((c) => nums.includes(c.num));
export const ISCHEMIC_COLITIS_INFO_PAGES = {
    'ischemic-colitis-steps': {
        id: 'ischemic-colitis-steps',
        title: 'Ischemic Colitis: Steps Summary',
        subtitle: 'Recognize, image, grade, treat, admit',
        sections: [
            { heading: '1 · Recognize', body: 'Crampy pain, urgency, then blood within 24 hours. Pain out of proportion means think small bowel. [1] Open [Start](#/node/isc-start).' },
            { heading: '2 · Image', body: 'CT with IV and oral contrast; CT angiography for right-sided disease. [1] Open [CT](#/node/isc-ct).' },
            { heading: '3 · Test and scope', body: '[Blood and stool tests](#/node/isc-tests). [Colonoscopy](#/node/isc-colonoscopy) within 48 hours, never with peritonitis. [1]' },
            { heading: '4 · Grade', body: 'Count risk factors and severe findings. [1] Open [How bad](#/node/isc-severity).' },
            { heading: '5 · Treat', body: 'Severe: [surgery now](#/node/isc-surgery). All: [supportive care and antibiotics](#/node/isc-treat). [Special situations](#/node/isc-special). [1]' },
            { heading: '6 · Disposition', body: '[Where to](#/node/isc-dispo): [ICU](#/node/isc-icu) or [admit](#/node/isc-admit).' },
        ],
        citations: pick(1),
    },
    'ischemic-colitis-stop': {
        id: 'ischemic-colitis-stop',
        title: 'Ischemic Colitis: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT miss small bowel ischemia', body: 'Pain out of proportion, pain without bleeding or atrial fibrillation: CT angiography. [1] [CT](#/node/isc-ct)' },
            { heading: '🛑 Do NOT treat right-sided disease as routine', body: 'Isolated right colon ischemia has higher mortality and often a vessel problem. [1][2] [CT](#/node/isc-ct)' },
            { heading: '🛑 Do NOT scope a patient with peritonitis or gangrene', body: 'Call surgery instead. [1] [Colonoscopy](#/node/isc-colonoscopy)' },
            { heading: '🛑 Do NOT delay surgery for pneumatosis, portal venous gas or deterioration', body: 'These are indications for an operation. [1] [Surgery](#/node/isc-surgery)' },
            { heading: '🛑 Do NOT give steroids', body: 'Only for vasculitis as the cause. [1] [Treatment](#/node/isc-treat)' },
            { heading: '🛑 Do NOT continue the trigger drug', body: 'Review constipating and vasoconstricting drugs and stimulants. [1] [Treatment](#/node/isc-treat)' },
        ],
        citations: pick(1, 2),
    },
};
