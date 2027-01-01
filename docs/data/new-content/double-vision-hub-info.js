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
    { "num": 7, "text": "Lagrèze WA, Lischka T, Eckstein A, Oeverhaus M, Dieterich M, Strupp M. The differential diagnosis of diplopia. Dtsch Arztebl Int. 2026;123(13):367-373. PMID: 41668318. doi:10.3238/arztebl.m2026.0006" },
    { "num": 8, "text": "Margolin E, Lam CTY. Approach to a patient with diplopia in the emergency department. J Emerg Med. 2018;54(6):799-806. PMID: 29426788. doi:10.1016/j.jemermed.2017.12.045" },
    { "num": 9, "text": "Galvin R, Brathen G, Ivashynka A, Hillbom M, Tanasescu R, Leone MA. EFNS guidelines for diagnosis, therapy and prevention of Wernicke encephalopathy. Eur J Neurol. 2010;17(12):1408-1418. PMID: 20642790. doi:10.1111/j.1468-1331.2010.03153.x" },
    { "num": 10, "text": "Rao AK, Sobel J, Chatham-Stephens K, Luquez C. Clinical Guidelines for Diagnosis and Treatment of Botulism, 2021. MMWR Recomm Rep. 2021;70(2):1-30. PMID: 33956777. doi:10.15585/mmwr.rr7002a1" },
    { "num": 11, "text": "Rajasekaran S, Vanderpump M, Baldeweg S, Drake W, Reddy N, Lanyon M, et al. UK guidelines for the management of pituitary apoplexy. Clin Endocrinol (Oxf). 2011;74(1):9-20. PMID: 21044119. doi:10.1111/j.1365-2265.2010.03913.x" },
    { "num": 12, "text": "Saposnik G, Bushnell C, Coutinho JM, Field TS, Furie KL, Galadanci N, et al. Diagnosis and Management of Cerebral Venous Thrombosis: A Scientific Statement From the American Heart Association. Stroke. 2024;55(3):e77-e90. PMID: 38284265. doi:10.1161/STR.0000000000000456" },
    { "num": 13, "text": "Sato S, Toyoda K, Uehara T, Toratani N, Yokota C, Moriwaki H, et al. Baseline NIH Stroke Scale score predicting outcome in anterior and posterior circulation strokes. Neurology. 2008;70(24 Pt 2):2371-2377. PMID: 18434640. doi:10.1212/01.wnl.0000304346.14354.0b" },
    { "num": 14, "text": "Park KA, Oh SY, Min JH, Kim BJ, Kim Y. Cause of acquired onset of diplopia due to isolated third, fourth, and sixth cranial nerve palsies in patients aged 20 to 50 years in Korea: a high resolution magnetic resonance imaging study. J Neurol Sci. 2019;407:116546. PMID: 31669731." },
    { "num": 15, "text": "Zorn M, Liekfeld A, Bode-Hofmann M, Gabel-Pfisterer A. Orbital trauma. Klin Monbl Augenheilkd. 2021;238(12):1345-1360. PMID: 34798667." },
    { "num": 16, "text": "U.S. Food and Drug Administration. Lamotrigine (Lamictal) prescribing information. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=003663e5-c0c7-4fc1-a64d-313f2a5b10d2" },
    { "num": 17, "text": "Grattan-Smith PJ, Morris JG, Johnston HM, et al. Clinical and neurophysiological features of tick paralysis. Brain. 1997;120(Pt 11):1975-1987. PMID: 9397015." },
    { "num": 18, "text": "Bijlsma MW, Brouwer MC, Kasanmoentalib ES, et al. Community-acquired bacterial meningitis in adults in the Netherlands, 2006-14: a prospective cohort study. Lancet Infect Dis. 2016;16(3):339-347. PMID: 26652862." },
    { "num": 19, "text": "Perry JJ, Stiell IG, Sivilotti ML, et al. Sensitivity of computed tomography performed within six hours of onset of headache for diagnosis of subarachnoid haemorrhage: prospective cohort study. BMJ. 2011;343:d4277. PMID: 21768192." },
    { "num": 20, "text": "National Institute for Health and Care Excellence. Thyroid disease: assessment and management (NG145). https://www.nice.org.uk/guidance/ng145" },
];
const pick = (...nums) => DOUBLE_VISION_HUB_CITATIONS.filter((c) => nums.includes(c.num));
export const DOUBLE_VISION_HUB_INFO_PAGES = {
    'dblv-steps': {
        id: 'dblv-steps',
        title: 'Double Vision: Steps Summary',
        subtitle: 'Sick check, sort, diagnose, image, disposition',
        sections: [
            { heading: '1 · Sick check', body: 'Cover each eye, glucose, blood pressure, stroke signs, breathing and swallowing. [Start](#/node/dblv-start)' },
            { heading: '2 · Sort', body: 'Monocular or binocular, then brainstem signs, weakness, nerve pattern, orbit, headache. [Questions](#/node/dblv-ask)' },
            { heading: '3 · Differential', body: 'Grouped by findings. [Differential](#/node/dblv-ddx)' },
            { heading: '4 · Workup', body: 'Eye and neurologic exam for all, then imaging and labs by finding. [Workup](#/node/dblv-workup)' },
            { heading: '5 · Act', body: '[Monocular](#/node/dblv-mono), [stroke signs](#/node/dblv-stroke), [nerve palsy](#/node/dblv-pupil), [orbit](#/node/dblv-orbit), [weakness](#/node/dblv-weak).' },
            { heading: '6 · Disposition', body: 'Observe, admit or discharge with follow-up. [Negative workup](#/node/dblv-negative)' },
        ],
        citations: pick(1, 2, 3, 7),
    },
    'dblv-stop': {
        id: 'dblv-stop',
        title: 'Double Vision: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT skip covering each eye', body: 'It separates a problem in one eye from eyes that are out of line. [Sick check](#/node/dblv-start)' },
            { heading: '🛑 Do NOT clear stroke with a plain CT', body: 'MRI finds far more acute strokes than plain CT. [1] [Stroke signs](#/node/dblv-stroke)' },
            { heading: '🛑 Do NOT clear an aneurysm because the pupil is normal', body: 'Compressive third nerve palsy can spare the pupil. [3] [Nerve palsy](#/node/dblv-pupil)' },
            { heading: '🛑 Do NOT clear an aneurysm with a plain CT', body: 'Get CT angiography and ask for a neuroradiology read. [2] [Nerve palsy](#/node/dblv-pupil)' },
            { heading: '🛑 Do NOT assume diabetes explains a nerve palsy', body: 'Other causes were found in patients 50 or older who had vascular risk factors. [4] [Workup](#/node/dblv-workup)' },
            { heading: '🛑 Do NOT exclude giant cell arteritis on a normal ESR and CRP', body: 'Some biopsy-positive patients have both normal. [6] [Workup](#/node/dblv-workup)' },
            { heading: '🛑 Do NOT wait for toxin tests in suspected botulism', body: 'Antitoxin stops progression but does not reverse paralysis, so give it on the clinical picture. [10] [Weakness](#/node/dblv-weak)' },
            { heading: '🛑 Do NOT trust the oxygen saturation in a weak patient', body: 'Measure breathing strength and repeat it. [Weakness](#/node/dblv-weak)' },
        ],
        citations: pick(1, 2, 3, 4, 6, 10),
    },
};
