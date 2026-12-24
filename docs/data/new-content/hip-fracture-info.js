// MedKitt: Hip Fracture info pages: steps and stop. Citation numbers match HIP_FRACTURE_CITATIONS.
// A copy of HIP_FRACTURE_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const HIP_FRACTURE_CITATIONS = [
    { "num": 1, "text": "National Institute for Health and Care Excellence. Hip fracture: management. Clinical guideline CG124. 2011, updated 2023. https://www.nice.org.uk/guidance/cg124" },
    { "num": 2, "text": "American Academy of Orthopaedic Surgeons. Management of Hip Fractures in Older Adults: Evidence-Based Clinical Practice Guideline. 2021. https://www.aaos.org/globalassets/quality-and-practice-resources/hip-fractures-in-the-elderly/hipfxcpg.pdf" },
    { "num": 3, "text": "National Institute for Health and Care Excellence. Delirium: prevention, diagnosis and management. Clinical guideline CG103. Updated 2023. https://www.nice.org.uk/guidance/cg103" },
    { "num": 4, "text": "Montero-Odasso M, van der Velde N, Martin FC, et al. World guidelines for falls prevention and management for older adults: a global initiative. Age Ageing. 2022;51(9):afac205. https://pubmed.ncbi.nlm.nih.gov/36178003/" },
    { "num": 5, "text": "Kellock TT, Khurana B, Mandell JC. Diagnostic performance of CT for occult proximal femoral fractures: a systematic review and meta-analysis. AJR Am J Roentgenol. 2019;213(6):1324-1330. https://pubmed.ncbi.nlm.nih.gov/31461322/" },
    { "num": 6, "text": "Foss NB, Kristensen BB, Bundgaard M, et al. Fascia iliaca compartment blockade for acute pain control in hip fracture patients: a randomized, placebo-controlled trial. Anesthesiology. 2007;106(4):773-778. https://pubmed.ncbi.nlm.nih.gov/17413915/" },
    { "num": 7, "text": "Morrison RS, Dickman E, Hwang U, et al. Regional nerve blocks improve pain and functional outcomes in hip fracture: a randomized controlled trial. J Am Geriatr Soc. 2016;64(12):2433-2439. https://pubmed.ncbi.nlm.nih.gov/27787895/" },
    { "num": 8, "text": "El-Boghdadly K, Pawa A, Chin KJ. Local anesthetic systemic toxicity: current perspectives. Local Reg Anesth. 2018;11:35-44. https://pubmed.ncbi.nlm.nih.gov/30122981/" },
    { "num": 9, "text": "Bupivacaine hydrochloride (Sensorcaine) prescribing information, dosage and administration. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e391f807-7699-6d82-e053-2a95a90ab641" },
    { "num": 10, "text": "Acetaminophen injection prescribing information, dosage and administration. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0f67c1bd-915b-4681-88dd-22f5154a80b3" },
    { "num": 11, "text": "Lott A, Haglin J, Belayneh R, et al. Surgical delay is not warranted for patients with hip fractures receiving non-warfarin anticoagulants. Orthopedics. 2019;42(3):e331-e335. https://pubmed.ncbi.nlm.nih.gov/30913296/" },
    { "num": 12, "text": "Verspoor FGM, Hannink G, Parry M, et al. The importance of awaiting biopsy results in solitary pathological proximal femoral fractures. Ann Surg Oncol. 2023;30(12):7882-7891. https://pubmed.ncbi.nlm.nih.gov/37505350/" },
    { "num": 13, "text": "Shane E, Burr D, Ebeling PR, et al. Atypical subtrochanteric and diaphyseal femoral fractures: report of a task force of the American Society for Bone and Mineral Research. J Bone Miner Res. 2010;25(11):2267-2294. https://pubmed.ncbi.nlm.nih.gov/20842676/" },
    { "num": 14, "text": "Ly TV, Swiontkowski MF. Management of femoral neck fractures in young adults. Indian J Orthop. 2008;42(1):3-12. https://pubmed.ncbi.nlm.nih.gov/19823648/" },
    { "num": 15, "text": "Bellelli G, Morandi A, Davis DH, et al. Validation of the 4AT, a new instrument for rapid delirium screening: a study in 234 hospitalised older people. Age Ageing. 2014;43(4):496-502. https://pubmed.ncbi.nlm.nih.gov/24590568/" },
];
const pick = (...nums) => HIP_FRACTURE_CITATIONS.filter((c) => nums.includes(c.num));
export const HIP_FRACTURE_INFO_PAGES = {
    'hip-fracture-steps': {
        id: 'hip-fracture-steps',
        title: 'Hip Fracture: Steps Summary',
        subtitle: 'Danger, diagnosis, pain, surgery',
        sections: [
            { heading: '1. Danger and cause of the fall', body: '[Start](#/node/hfx-start), then [why did they fall](#/node/hfx-why). [4]' },
            { heading: '2. Image', body: '[X-rays](#/node/hfx-films), then MRI if [normal but suspected](#/node/hfx-occult). Watch for [abnormal bone](#/node/hfx-patho). [1]' },
            { heading: '3. Classify', body: '[Fracture type](#/node/hfx-type). A [young or high-energy](#/node/hfx-young) fracture is major trauma. [1][14]' },
            { heading: '4. Pain', body: 'Acetaminophen, small opioid doses, [nerve block](#/node/hfx-block). [1][2]' },
            { heading: '5. Ready for surgery', body: '[Anticoagulants and delays](#/node/hfx-anticoag), [delirium](#/node/hfx-delirium). [1][3]' },
            { heading: '6. Disposition', body: '[Admit](#/node/hfx-admit) or [no fracture](#/node/hfx-excluded). [1]' },
        ],
        citations: pick(1, 2, 3, 4, 14),
    },
    'hip-fracture-stop': {
        id: 'hip-fracture-stop',
        title: 'Hip Fracture: Do NOT',
        subtitle: 'Common misses and harms',
        sections: [
            { heading: '🛑 Do NOT stop at a normal X-ray when they cannot walk', body: 'Get an MRI. [Normal X-ray](#/node/hfx-occult)' },
            { heading: '🛑 Do NOT call it a simple fall without asking why', body: 'Syncope, arrhythmia, infection, drugs and stroke cause falls. [Why](#/node/hfx-why)' },
            { heading: '🛑 Do NOT leave the pain untreated because of dementia', body: 'Treat on arrival and reassess. [Pain](#/node/hfx-block)' },
            { heading: '🛑 Do NOT exceed the local anesthetic maximum', body: 'Weigh the patient; small patients need less volume. [Block](#/node/hfx-block)' },
            { heading: '🛑 Do NOT routinely apply traction', body: 'It is not recommended before surgery. [Surgery preparation](#/node/hfx-anticoag)' },
            { heading: '🛑 Do NOT let correctable problems push back surgery', body: '[Surgery preparation](#/node/hfx-anticoag)' },
            { heading: '🛑 Do NOT assume a bone lesion is a metastasis', body: 'Call orthopedics before fixation. [Abnormal bone](#/node/hfx-patho)' },
            { heading: '🛑 Do NOT miss delirium in a quiet patient', body: 'Screen with the 4AT. [Delirium](#/node/hfx-delirium)' },
        ],
        citations: pick(1, 2, 4, 5, 9, 12),
    },
};
