// myMedKitt: Binocular Vision Loss Hub info pages (steps, stop).
// Citation numbers match BINOCULAR_VISION_LOSS_HUB_CITATIONS.
// A copy of BINOCULAR_VISION_LOSS_HUB_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const BINOCULAR_VISION_LOSS_HUB_CITATIONS = [
    { "num": 1, "text": "Chalela JA, Kidwell CS, Nentwich LM, Luby M, Butman JA, Demchuk AM, et al. Magnetic resonance imaging and computed tomography in emergency assessment of patients with suspected acute stroke: a prospective comparison. Lancet. 2007;369(9558):293-298. PMID: 17258669. doi:10.1016/S0140-6736(07)60151-2" },
    { "num": 2, "text": "Pula JH, Yuen CA. Eyes and stroke: the visual aspects of cerebrovascular disease. Stroke Vasc Neurol. 2017;2(4):210-220. PMID: 29507782. doi:10.1136/svn-2017-000079" },
    { "num": 3, "text": "Spiegel SJ, Moss HE. Neuro-ophthalmic emergencies. Neurol Clin. 2021;39(2):631-647. PMID: 33896536. doi:10.1016/j.ncl.2021.01.004" },
    { "num": 4, "text": "Singer S, Grommes C, Reiner AS, Rosenblum MK, DeAngelis LM. Posterior reversible encephalopathy syndrome in patients with cancer. Oncologist. 2015;20(7):806-811. PMID: 26032137. doi:10.1634/theoncologist.2014-0149" },
    { "num": 5, "text": "Hinchey J, Chaves C, Appignani B, Breen J, Pao L, Wang A, et al. A reversible posterior leukoencephalopathy syndrome. N Engl J Med. 1996;334(8):494-500. PMID: 8559202. doi:10.1056/NEJM199602223340803" },
    { "num": 6, "text": "Ponte C, Grayson PC, Robson JC, Suppiah R, Gribbons KB, Judge A, et al. 2022 American College of Rheumatology/EULAR classification criteria for giant cell arteritis. Ann Rheum Dis. 2022;81(12):1647-1653. PMID: 36351706. doi:10.1136/ard-2022-223480" },
    { "num": 7, "text": "Kermani TA, Schmidt J, Crowson CS, Ytterberg SR, Hunder GG, Matteson EL, et al. Utility of erythrocyte sedimentation rate and C-reactive protein for the diagnosis of giant cell arteritis. Semin Arthritis Rheum. 2012;41(6):866-871. PMID: 22119103. doi:10.1016/j.semarthrit.2011.10.005" },
    { "num": 8, "text": "Maz M, Chung SA, Abril A, et al. 2021 American College of Rheumatology/Vasculitis Foundation guideline for the management of giant cell arteritis and Takayasu arteritis. Arthritis Rheumatol. 2021;73(8):1349-1365. PMID: 34235884. doi:10.1002/art.41774" },
    { "num": 9, "text": "Barceloux DG, Bond GR, Krenzelok EP, Cooper H, Vale JA. American Academy of Clinical Toxicology practice guidelines on the treatment of methanol poisoning. J Toxicol Clin Toxicol. 2002;40(4):415-446. PMID: 12216995. doi:10.1081/clt-120006745" },
    { "num": 10, "text": "Roberts DM, Yates C, Megarbane B, Winchester JF, Maclaren R, Gosselin S, et al. Recommendations for the role of extracorporeal treatments in the management of acute methanol poisoning: a systematic review and consensus statement. Crit Care Med. 2015;43(2):461-472. PMID: 25493973. doi:10.1097/CCM.0000000000000708" },
    { "num": 11, "text": "Rajasekaran S, Vanderpump M, Baldeweg S, Drake W, Reddy N, Lanyon M, et al. UK guidelines for the management of pituitary apoplexy. Clin Endocrinol (Oxf). 2011;74(1):9-20. PMID: 21044119. doi:10.1111/j.1365-2265.2010.03913.x" },
    { "num": 12, "text": "Saposnik G, Bushnell C, Coutinho JM, Field TS, Furie KL, Galadanci N, et al. Diagnosis and Management of Cerebral Venous Thrombosis: A Scientific Statement From the American Heart Association. Stroke. 2024;55(3):e77-e90. PMID: 38284265. doi:10.1161/STR.0000000000000456" },
    { "num": 13, "text": "Sato S, Toyoda K, Uehara T, Toratani N, Yokota C, Moriwaki H, et al. Baseline NIH Stroke Scale score predicting outcome in anterior and posterior circulation strokes. Neurology. 2008;70(24 Pt 2):2371-2377. PMID: 18434640. doi:10.1212/01.wnl.0000304346.14354.0b" },
    { "num": 14, "text": "Murphy RM, Bakir B, O'Brien C, Wiggs JL, Pasquale LR. Drug-induced bilateral secondary angle-closure glaucoma: a literature synthesis. J Glaucoma. 2016;25(2):e99-e105. PMID: 25943730. doi:10.1097/IJG.0000000000000270" },
    { "num": 15, "text": "Heath Jeffery RC, Chen FK, Lueck CJ. Blackout: understanding transient vision loss. Aust J Gen Pract. 2021;50(3):136-140. PMID: 33634283. doi:10.31128/AJGP-03-20-5271" },
    { "num": 16, "text": "National Institute of Diabetes and Digestive and Kidney Diseases. Symptoms and Causes of Diabetes. https://www.niddk.nih.gov/health-information/diabetes/overview/symptoms-causes" },
];
const pick = (...nums) => BINOCULAR_VISION_LOSS_HUB_CITATIONS.filter((c) => nums.includes(c.num));
export const BINOCULAR_VISION_LOSS_HUB_INFO_PAGES = {
    'bvl-steps': {
        id: 'bvl-steps',
        title: 'Binocular Vision Loss: Steps Summary',
        subtitle: 'Sick check, sort, diagnose, image, disposition',
        sections: [
            { heading: '1 · Sick check', body: 'Glucose, blood pressure, last known well, pregnancy, stroke signs. [Start](#/node/bvl-start)' },
            { heading: '2 · Sort', body: 'Cleared or not, field pattern, pupils and discs, red or quiet. [Questions](#/node/bvl-ask)' },
            { heading: '3 · Differential', body: 'Grouped by findings. [Differential](#/node/bvl-ddx)' },
            { heading: '4 · Workup', body: 'Eye and neurologic exam for all, then imaging and labs by finding. [Workup](#/node/bvl-workup)' },
            { heading: '5 · Act', body: '[Sudden loss](#/node/bvl-brain), [headache or pressure](#/node/bvl-pressure), [optic nerves](#/node/bvl-nerve), [red eyes](#/node/bvl-red), [cleared](#/node/bvl-transient).' },
            { heading: '6 · Disposition', body: 'Observe, admit or discharge with follow-up. [Negative workup](#/node/bvl-negative)' },
        ],
        citations: pick(1, 2, 4, 7),
    },
    'bvl-stop': {
        id: 'bvl-stop',
        title: 'Binocular Vision Loss: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT clear stroke with a plain CT', body: 'MRI finds far more acute strokes than plain CT. [1] [Sudden loss](#/node/bvl-brain)' },
            { heading: '🛑 Do NOT be reassured by normal pupils and discs', body: 'Occipital injury leaves both normal. [2] [Sudden loss](#/node/bvl-brain)' },
            { heading: '🛑 Do NOT accept one eye without testing each', body: 'A same-side field cut is often reported as one eye. [Sick check](#/node/bvl-start)' },
            { heading: '🛑 Do NOT exclude PRES on a normal CT', body: 'Get the MRI. [4] [Pressure](#/node/bvl-pressure)' },
            { heading: '🛑 Do NOT exclude giant cell arteritis on a normal ESR and CRP', body: 'Some biopsy-positive patients have both normal. [7] [Optic nerves](#/node/bvl-nerve)' },
            { heading: '🛑 Do NOT call loss in both eyes functional without imaging', body: 'Stroke and PRES can leave the eyes looking normal. [Negative workup](#/node/bvl-negative)' },
        ],
        citations: pick(1, 2, 4, 7),
    },
};
