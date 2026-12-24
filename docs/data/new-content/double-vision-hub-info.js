// myMedKitt: Double Vision Hub info pages (steps, stop).
// Citation numbers match DOUBLE_VISION_HUB_CITATIONS.
// A copy of DOUBLE_VISION_HUB_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const DOUBLE_VISION_HUB_CITATIONS = [
    { "num": 1, "text": "Chalela JA, Kidwell CS, Nentwich LM, Luby M, Butman JA, Demchuk AM, et al. Magnetic resonance imaging and computed tomography in emergency assessment of patients with suspected acute stroke: a prospective comparison. Lancet. 2007;369(9558):293-298. PMID: 17258669. doi:10.1016/S0140-6736(07)60151-2" },
    { "num": 2, "text": "Elmalem VI, Hudgins PA, Bruce BB, Newman NJ, Biousse V. Underdiagnosis of posterior communicating artery aneurysm in noninvasive brain vascular studies. J Neuroophthalmol. 2011;31(2):103-109. PMID: 21150642. doi:10.1097/WNO.0b013e3181f8d985" },
    { "num": 3, "text": "Fang C, Leavitt JA, Hodge DO, Holmes JM, Mohney BG, Chen JJ. Incidence and etiologies of acquired third nerve palsy using a population-based method. JAMA Ophthalmol. 2017;135(1):23-28. PMID: 27893002. doi:10.1001/jamaophthalmol.2016.4456" },
    { "num": 4, "text": "Tamhankar MA, Biousse V, Ying GS, Prasad S, Subramanian PS, Lee MS, et al. Isolated third, fourth, and sixth cranial nerve palsies from presumed microvascular versus other causes: a prospective study. Ophthalmology. 2013;120(11):2264-2269. PMID: 23747163. doi:10.1016/j.ophtha.2013.04.009" },
    { "num": 5, "text": "Ponte C, Grayson PC, Robson JC, Suppiah R, Gribbons KB, Judge A, et al. 2022 American College of Rheumatology/EULAR classification criteria for giant cell arteritis. Ann Rheum Dis. 2022;81(12):1647-1653. PMID: 36351706. doi:10.1136/ard-2022-223480" },
    { "num": 6, "text": "Kermani TA, Schmidt J, Crowson CS, Ytterberg SR, Hunder GG, Matteson EL, et al. Utility of erythrocyte sedimentation rate and C-reactive protein for the diagnosis of giant cell arteritis. Semin Arthritis Rheum. 2012;41(6):866-871. PMID: 22119103. doi:10.1016/j.semarthrit.2011.10.005" },
    { "num": 7, "text": "Singer S, Grommes C, Reiner AS, Rosenblum MK, DeAngelis LM. Posterior reversible encephalopathy syndrome in patients with cancer. Oncologist. 2015;20(7):806-811. PMID: 26032137. doi:10.1634/theoncologist.2014-0149" },
    { "num": 8, "text": "Hinchey J, Chaves C, Appignani B, Breen J, Pao L, Wang A, et al. A reversible posterior leukoencephalopathy syndrome. N Engl J Med. 1996;334(8):494-500. PMID: 8559202. doi:10.1056/NEJM199602223340803" },
    { "num": 9, "text": "Galvin R, Brathen G, Ivashynka A, Hillbom M, Tanasescu R, Leone MA. EFNS guidelines for diagnosis, therapy and prevention of Wernicke encephalopathy. Eur J Neurol. 2010;17(12):1408-1418. PMID: 20642790. doi:10.1111/j.1468-1331.2010.03153.x" },
    { "num": 10, "text": "Rao AK, Sobel J, Chatham-Stephens K, Luquez C. Clinical Guidelines for Diagnosis and Treatment of Botulism, 2021. MMWR Recomm Rep. 2021;70(2):1-30. PMID: 33956777. doi:10.15585/mmwr.rr7002a1" },
    { "num": 11, "text": "Barceloux DG, Bond GR, Krenzelok EP, Cooper H, Vale JA. American Academy of Clinical Toxicology practice guidelines on the treatment of methanol poisoning. J Toxicol Clin Toxicol. 2002;40(4):415-446. PMID: 12216995. doi:10.1081/clt-120006745" },
    { "num": 12, "text": "Rajasekaran S, Vanderpump M, Baldeweg S, Drake W, Reddy N, Lanyon M, et al. UK guidelines for the management of pituitary apoplexy. Clin Endocrinol (Oxf). 2011;74(1):9-20. PMID: 21044119. doi:10.1111/j.1365-2265.2010.03913.x" },
    { "num": 13, "text": "Saposnik G, Bushnell C, Coutinho JM, Field TS, Furie KL, Galadanci N, et al. Diagnosis and Management of Cerebral Venous Thrombosis: A Scientific Statement From the American Heart Association. Stroke. 2024;55(3):e77-e90. PMID: 38284265. doi:10.1161/STR.0000000000000456" },
    { "num": 14, "text": "Sato S, Toyoda K, Uehara T, Toratani N, Yokota C, Moriwaki H, et al. Baseline NIH Stroke Scale score predicting outcome in anterior and posterior circulation strokes. Neurology. 2008;70(24 Pt 2):2371-2377. PMID: 18434640. doi:10.1212/01.wnl.0000304346.14354.0b" },
    { "num": 15, "text": "Roberts DM, Yates C, Megarbane B, Winchester JF, Maclaren R, Gosselin S, et al. Recommendations for the role of extracorporeal treatments in the management of acute methanol poisoning: a systematic review and consensus statement. Crit Care Med. 2015;43(2):461-472. PMID: 25493973. doi:10.1097/CCM.0000000000000708" },
    { "num": 16, "text": "Park KA, Oh SY, Min JH, Kim BJ, Kim Y. Cause of acquired onset of diplopia due to isolated third, fourth, and sixth cranial nerve palsies in patients aged 20 to 50 years in Korea: a high resolution magnetic resonance imaging study. J Neurol Sci. 2019;407:116546. PMID: 31669731." },
    { "num": 17, "text": "Zorn M, Liekfeld A, Bode-Hofmann M, Gabel-Pfisterer A. Orbital trauma. Klin Monbl Augenheilkd. 2021;238(12):1345-1360. PMID: 34798667." },
    { "num": 18, "text": "U.S. Food and Drug Administration. Lamotrigine (Lamictal) prescribing information. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=003663e5-c0c7-4fc1-a64d-313f2a5b10d2" },
    { "num": 19, "text": "Grattan-Smith PJ, Morris JG, Johnston HM, et al. Clinical and neurophysiological features of tick paralysis. Brain. 1997;120(Pt 11):1975-1987. PMID: 9397015." },
    { "num": 20, "text": "Bijlsma MW, Brouwer MC, Kasanmoentalib ES, et al. Community-acquired bacterial meningitis in adults in the Netherlands, 2006-14: a prospective cohort study. Lancet Infect Dis. 2016;16(3):339-347. PMID: 26652862." },
    { "num": 21, "text": "Perry JJ, Stiell IG, Sivilotti ML, et al. Sensitivity of computed tomography performed within six hours of onset of headache for diagnosis of subarachnoid haemorrhage: prospective cohort study. BMJ. 2011;343:d4277. PMID: 21768192." },
    { "num": 22, "text": "National Institute of Diabetes and Digestive and Kidney Diseases. Symptoms and Causes of Diabetes. https://www.niddk.nih.gov/health-information/diabetes/overview/symptoms-causes" },
    { "num": 23, "text": "National Institute for Health and Care Excellence. Thyroid disease: assessment and management (NG145). https://www.nice.org.uk/guidance/ng145" },
];
const pick = (...nums) => DOUBLE_VISION_HUB_CITATIONS.filter((c) => nums.includes(c.num));
export const DOUBLE_VISION_HUB_INFO_PAGES = {
    'dblv-steps': {
        id: 'dblv-steps',
        title: 'Double Vision: Steps Summary',
        subtitle: 'Sick check, sort, diagnose, image, disposition',
        sections: [
            { heading: '1 · Sick check', body: 'Glucose, blood pressure, last known well, stroke signs, breathing and swallowing. [Start](#/node/dblv-start)' },
            { heading: '2 · Sort', body: 'Both eyes or one, red or quiet, double with one eye covered or not, weakness. [Questions](#/node/dblv-ask)' },
            { heading: '3 · Differential', body: 'Grouped by findings. [Differential](#/node/dblv-ddx)' },
            { heading: '4 · Workup', body: 'Eye and neurologic exam for all, then imaging and labs by finding. [Workup](#/node/dblv-workup)' },
            { heading: '5 · Act', body: '[Stroke signs](#/node/dblv-stroke), [eye does not move](#/node/dblv-pupil), [both eyes](#/node/dblv-both), [weakness](#/node/dblv-weak), [red eyes](#/node/dblv-red).' },
            { heading: '6 · Disposition', body: 'Observe, admit or discharge with follow-up. [Negative workup](#/node/dblv-negative)' },
        ],
        citations: pick(1, 2, 3, 10),
    },
    'dblv-stop': {
        id: 'dblv-stop',
        title: 'Double Vision: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT clear stroke with a plain CT', body: 'MRI finds far more acute strokes than plain CT. [1] [Stroke signs](#/node/dblv-stroke)' },
            { heading: '🛑 Do NOT clear an aneurysm because the pupil is normal', body: 'Compressive third nerve palsy can spare the pupil. [3] [Eye does not move](#/node/dblv-pupil)' },
            { heading: '🛑 Do NOT clear an aneurysm with a plain CT', body: 'Get CT angiography and ask for a neuroradiology read. [2] [Eye does not move](#/node/dblv-pupil)' },
            { heading: '🛑 Do NOT assume diabetes explains a nerve palsy', body: 'Other causes were found in patients 50 or older who had vascular risk factors. [4] [Workup](#/node/dblv-workup)' },
            { heading: '🛑 Do NOT exclude giant cell arteritis on a normal ESR and CRP', body: 'Some biopsy-positive patients have both normal. [6] [Both eyes](#/node/dblv-both)' },
            { heading: '🛑 Do NOT call loss in both eyes functional without imaging', body: 'Stroke and PRES can leave the eyes looking normal. [Both eyes](#/node/dblv-both)' },
            { heading: '🛑 Do NOT wait for toxin tests in suspected botulism', body: 'Antitoxin stops progression but does not reverse paralysis, so give it on the clinical picture. [10] [Weakness](#/node/dblv-weak)' },
            { heading: '🛑 Do NOT trust the oxygen saturation in a weak patient', body: 'Measure breathing strength and repeat it. [Weakness](#/node/dblv-weak)' },
        ],
        citations: pick(1, 2, 3, 4, 6, 10),
    },
};
