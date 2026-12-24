// myMedKitt: Basilar and posterior circulation stroke info pages: steps and stop.
// Citation numbers match BASILAR_OCCLUSION_CITATIONS.
// A copy of BASILAR_OCCLUSION_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const BASILAR_OCCLUSION_CITATIONS = [
    { "num": 1, "text": "Tao C, Nogueira RG, Zhu Y, et al. Trial of endovascular treatment of acute basilar-artery occlusion. N Engl J Med. 2022;387(15):1361-1372. https://pubmed.ncbi.nlm.nih.gov/36239644/" },
    { "num": 2, "text": "Jovin TG, Li C, Wu L, et al. Trial of thrombectomy 6 to 24 hours after stroke due to basilar-artery occlusion. N Engl J Med. 2022;387(15):1373-1384. https://pubmed.ncbi.nlm.nih.gov/36239645/" },
    { "num": 3, "text": "Liu X, Dai Q, Ye R, et al. Endovascular treatment versus standard medical treatment for vertebrobasilar artery occlusion (BEST). Lancet Neurol. 2020;19(2):115-122. https://pubmed.ncbi.nlm.nih.gov/31831388/" },
    { "num": 4, "text": "Langezaal LCM, van der Hoeven EJRJ, Mont'Alverne FJA, et al. Endovascular therapy for stroke due to basilar-artery occlusion. N Engl J Med. 2021;384(20):1910-1920. https://pubmed.ncbi.nlm.nih.gov/34010530/" },
    { "num": 5, "text": "Strbian D, Tsivgoulis G, Ospel J, et al. European Stroke Organisation (ESO) and European Society for Minimally Invasive Neurological Therapy (ESMINT) guideline on acute management of basilar artery occlusion. 2024. https://pubmed.ncbi.nlm.nih.gov/39043395/" },
    { "num": 6, "text": "Searls DE, Pazdera L, Korbel E, et al. Symptoms and signs of posterior circulation ischemia in the New England Medical Center Posterior Circulation Registry. Arch Neurol. 2012;69(3):346-351. https://pubmed.ncbi.nlm.nih.gov/22083796/" },
    { "num": 7, "text": "Martin-Schild S, Albright KC, Tanksley J, et al. Zero on the NIHSS does not equal the absence of stroke. Ann Emerg Med. 2011;57(1):42-45. https://pubmed.ncbi.nlm.nih.gov/20828876/" },
    { "num": 8, "text": "Zhang D, Chen Y, Hao Y, et al. Acute basilar artery occlusion presenting with convulsive movements: a systematic review. Front Neurol. 2021;12:803618. https://pubmed.ncbi.nlm.nih.gov/35069431/" },
    { "num": 9, "text": "Ernst M, Romero JM, Buhk JH, et al. Sensitivity of hyperdense basilar artery sign on non-enhanced computed tomography. PLoS One. 2015;10(10):e0141096. https://pubmed.ncbi.nlm.nih.gov/26479718/" },
    { "num": 10, "text": "Kattah JC, Talkad AV, Wang DZ, et al. HINTS to diagnose stroke in the acute vestibular syndrome. Stroke. 2009;40(11):3504-3510. https://pubmed.ncbi.nlm.nih.gov/19762709/" },
    { "num": 11, "text": "Wijdicks EF, Sheth KN, Carter BS, et al. Recommendations for the management of cerebral and cerebellar infarction with swelling: a statement from the American Heart Association/American Stroke Association. Stroke. 2014;45(4):1222-1238. https://pubmed.ncbi.nlm.nih.gov/24481970/" },
    { "num": 12, "text": "Strbian D, Ahmed N, Wahlgren N, et al. Intravenous thrombolysis in ischemic stroke patients with isolated homonymous hemianopia: analysis of SITS-ISTR. Stroke. 2012;43(10):2695-2698. https://pubmed.ncbi.nlm.nih.gov/22811459/" },
    { "num": 13, "text": "Schonewille WJ, Wijman CA, Michel P, et al. Treatment and outcomes of acute basilar artery occlusion in the Basilar Artery International Cooperation Study (BASICS): a prospective registry study. Lancet Neurol. 2009;8(8):724-730. https://pubmed.ncbi.nlm.nih.gov/19577962/" },
    { "num": 14, "text": "Alemseged F, Rocco A, Arba F, et al. Posterior National Institutes of Health Stroke Scale improves prognostic accuracy in posterior circulation stroke. Stroke. 2022;53(4):1247-1255. https://pubmed.ncbi.nlm.nih.gov/34905944/" },
    { "num": 15, "text": "Patterson JR, Grabois M. Locked-in syndrome: a review of 139 cases. Stroke. 1986;17(4):758-764. https://pubmed.ncbi.nlm.nih.gov/3738962/" },
];
const pick = (...nums) => BASILAR_OCCLUSION_CITATIONS.filter((c) => nums.includes(c.num));
export const BASILAR_OCCLUSION_INFO_PAGES = {
    'basilar-occlusion-steps': {
        id: 'basilar-occlusion-steps',
        title: 'Basilar Stroke: Steps Summary',
        subtitle: 'Recognize, angiogram, reperfuse, watch for decline',
        sections: [
            { heading: '1 · Recognize', body: 'Coma, double vision, hemianopia, crossed signs, jerking, or dizziness with another brainstem sign. A low NIHSS does not exclude it. [7][14] Open [Start](#/node/bao-start).' },
            { heading: '2 · Image', body: 'CT, then CT angiogram head and neck. [NIHSS](#/calculator/nihss). Open [Imaging](#/node/bao-imaging) and [What it shows](#/node/bao-result).' },
            { heading: '3 · Thrombolysis', body: 'Eligibility in the stroke consult. Open [Thrombolysis](#/node/bao-ivt).' },
            { heading: '4 · Clot removal', body: 'Up to 24 hours, strongest for NIHSS 10 or more. [1][2][5] Open [Severity](#/node/bao-evt), [send](#/node/bao-evt-yes) and [mild or extensive](#/node/bao-evt-select).' },
            { heading: '5 · Airway and look-alikes', body: 'Locked-in state and seizure-like movements. Open [Airway](#/node/bao-airway).' },
            { heading: '6 · Other territories', body: '[Occipital stroke](#/node/bao-occipital) and [cerebellar swelling](#/node/bao-cerebellar). [11][12]' },
            { heading: '7 · Disposition', body: 'Open [Disposition](#/node/bao-dispo), [transfer](#/node/bao-transfer), [ICU](#/node/bao-icu) and [stroke unit](#/node/bao-admit).' },
        ],
        citations: pick(1, 2, 5, 7, 11, 12, 14),
    },
    'basilar-occlusion-stop': {
        id: 'basilar-occlusion-stop',
        title: 'Basilar Stroke: Do NOT',
        subtitle: 'Pitfalls',
        sections: [
            { heading: '🛑 Do NOT exclude stroke on a low or zero NIHSS', body: 'Test gait, cough and swallow. [Start](#/node/bao-start)' },
            { heading: '🛑 Do NOT stop at a normal CT', body: 'Get the CT angiogram. [Imaging](#/node/bao-imaging)' },
            { heading: '🛑 Do NOT trust an early normal MRI over the exam', body: 'Early diffusion MRI misses some posterior strokes. [Imaging](#/node/bao-imaging)' },
            { heading: '🛑 Do NOT treat jerking as seizure without looking at the basilar artery', body: 'Sudden coma with convulsive movements needs a CT angiogram. [Airway and coma](#/node/bao-airway)' },
            { heading: '🛑 Do NOT call a locked-in patient comatose', body: 'Ask for vertical gaze and blinking. [Airway and coma](#/node/bao-airway)' },
            { heading: '🛑 Do NOT wait to see if thrombolysis works before calling for clot removal', body: '[Clot removal](#/node/bao-evt-yes)' },
            { heading: '🛑 Do NOT place a ventricular drain alone for a swollen cerebellum', body: 'Pair it with suboccipital decompression. [Cerebellar stroke](#/node/bao-cerebellar)' },
            { heading: '🛑 Do NOT dismiss hemianopia as a minor deficit', body: 'It can be disabling. [Occipital stroke](#/node/bao-occipital)' },
        ],
        citations: pick(5, 7, 8, 10, 11, 12, 14),
    },
};
