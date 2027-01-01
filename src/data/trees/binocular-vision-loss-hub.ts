// MedKitt — Binocular Vision Loss Hub (loss, blur or field cut affecting both eyes)
//
// One eye only lives in monocular-vision-loss-hub. Seeing double lives in double-vision-hub.
// Keep the three apart. No doses: the consults hold the treatment.
//
// BASIS DISCLOSURE (FDA CDS Prong 4): nodes carry citation[] into BINOCULAR_VISION_LOSS_HUB_CITATIONS.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const BINOCULAR_VISION_LOSS_HUB_CRITICAL_ACTIONS = [
  { text: 'Sudden loss or field cut in both eyes: call the stroke team; a normal plain CT does not exclude stroke', nodeId: 'bvl-start' },
  { text: 'Age 50 or older with visual loss: think giant cell arteritis; normal ESR and CRP do not exclude it', nodeId: 'bvl-workup' },
  { text: 'Do not call sudden loss of vision in both eyes functional without imaging', nodeId: 'bvl-negative' },
];

const c = (id: string) => `[Consult](#/tree/${id})`;
const at = (id: string, node: string) => `[Consult](#/tree/${id}/node/${node})`;
const dx = (name: string, clue: string, ruleOut: string, link: string) => `- **${name}** \u2014 Clue: ${clue} \u00B7 Rule out: ${ruleOut} \u00B7 ${link}`;
const none = (name: string, clue: string, ruleOut: string, steps: string) => dx(name, clue, ruleOut, `No consult yet \u2014 first steps: ${steps}`);

const DDX_BODY = [
  'Grouped by what you find. Alphabetical within each group, not ranked. A patient can belong to more than one group.',
  '',
  '## Brain: field cut, confusion or normal pupils',
  dx('Eclampsia or severe preeclampsia', 'pregnant or recently delivered, headache, high blood pressure', 'blood pressure, platelets, liver and kidney tests', c('eclampsia')),
  dx('Pituitary apoplexy or chiasm compression', 'both outer (temporal) fields, sudden headache, eye movement palsy [11]', 'MRI of the pituitary; cortisol drawn before treatment', at('pituitary-emergencies', 'pit-ap-entry')),
  dx('PRES', 'headache, seizure, confusion, high blood pressure or immunosuppressant [5]', 'MRI; a normal CT does not exclude it [4]', c('pres')),
  dx('Stroke of the occipital lobes', 'sudden loss or same-side field cut in both eyes, pupils react, patient may deny blindness [2]', 'MRI with diffusion; CT angiogram', at('basilar-occlusion', 'bao-occipital')),
  dx('Venous sinus thrombosis', 'headache, seizure, pregnancy, estrogen, swollen discs', 'CT or MR venography [12]', c('cvst')),
  '',
  '## Optic nerves or swollen discs',
  dx('Drug-induced optic nerve damage', 'slow, painless; ethambutol, amiodarone, linezolid', 'drug list, color vision, discs', at('optic-neuropathy-hub', 'on-hub-drug')),
  dx('Giant cell arteritis', 'age 50 or older, headache, jaw pain with chewing, brief visual loss [6]', 'ESR, CRP and platelets; normal ESR and CRP do not exclude it [7]', at('giant-cell-arteritis-pmr', 'gca-eye')),
  dx('Methanol poisoning', 'blurred vision hours after drinking, fast breathing, acidosis [9]', 'blood gas, anion and osmolar gaps, methanol level', at('toxic-alcohols', 'tox-alc-methanol')),
  dx('Neuromyelitis optica', 'severe optic neuritis, hiccups or vomiting, cord signs', 'MRI and aquaporin-4 antibody', at('multiple-sclerosis', 'ms-nmosd-vs-ms')),
  dx('Nutritional or inherited optic nerve disease', 'gradual central blur, alcohol, poor diet, bariatric surgery, family history', 'B12, folate, color vision', at('optic-neuropathy-hub', 'on-hub-nutritional')),
  dx('Optic neuritis in both eyes', 'pain with eye movement, color loss', 'MRI of brain and orbits', c('optic-neuritis')),
  dx('Raised intracranial pressure (IIH)', 'headache, brief dimming, pulsing noise, swollen discs', 'venous imaging, then lumbar puncture opening pressure', c('iih')),
  '',
  '## Brief loss that has cleared',
  none('Fainting or low blood pressure', 'both eyes dim or grey out on standing, lightheaded [15]', 'orthostatic vital signs, ECG', 'ECG, orthostatic vital signs, and the syncope workup'),
  dx('Migraine aura', 'spreading shimmer or zigzags, then full recovery, same as before [15]', 'history and a normal exam; a first episode needs a workup', c('migraine')),
  dx('Occipital seizure', 'brief colored shapes or blindness, repeated, sometimes confusion', 'EEG and brain imaging', c('status-epilepticus')),
  dx('Posterior circulation TIA', 'sudden, minutes, vascular risk, dizziness or other brainstem signs [15]', 'CT angiogram of head and neck, MRI', at('basilar-occlusion', 'bao-occipital')),
  '',
  '## Red or painful eyes',
  dx('Acute angle closure in both eyes', 'pain, halos, mid-dilated pupils, new drug such as topiramate [14]', 'eye pressure in both eyes', at('aacg', 'aacg-bilateral')),
  dx('Chemical burn', 'splash or spray exposure', 'irrigate first, then pH', c('chemical-burn')),
  dx('Uveitis', 'ache, light sensitivity, redness around the cornea', 'slit lamp: cells and flare', c('anterior-uveitis')),
  dx('Welder or snow blindness (UV keratitis)', 'pain and tearing hours after welding, snow or tanning light', 'fluorescein: punctate staining, no infiltrate', at('acute-keratitis', 'acute-keratitis-uv')),
  '',
  '## Blurred vision with a systemic cause',
  dx('Hyperglycemia', 'blurred vision with thirst and frequent urination [16]', 'bedside glucose', c('hyperglycemia-ed')),
  dx('Hypertensive emergency', 'very high blood pressure, headache, retinal hemorrhages', 'blood pressure, fundus, creatinine', c('hypertensive-emergency-adult')),
  dx('Hypoglycemia', 'sweating, confusion, diabetes medicines', 'bedside glucose', c('hypoglycemia')),
  none('Functional vision loss', 'exam does not match the reported loss', 'only after a full exam and imaging', 'check pupils, optokinetic response and gait around objects; refer to eye clinic; do not confront the patient'),
].join('\n');

export const BINOCULAR_VISION_LOSS_HUB_NODES: DecisionNode[] = [
  {
    id: 'bvl-start',
    type: 'info',
    module: 1,
    title: 'Binocular Vision Loss — Sick Check',
    body: '[Binocular Vision Loss Steps Summary](#/info/bvl-steps)\n\n[Skip to the diagnosis list](#/node/bvl-triage)\n\nLoss, blur or a field cut affecting **both eyes**.\n\n**First minutes:**\n- Glucose, blood pressure and vital signs. Note the time last known well.\n- **Sudden loss or a new field cut:** call the stroke team now. [Stroke and field cut](#/node/bvl-brain)\n- Pregnant or postpartum with high blood pressure or headache: [Eclampsia](#/tree/eclampsia).\n- One eye only: [Monocular Vision Loss Hub](#/tree/monocular-vision-loss-hub). A same-side field cut is often reported as one eye, so test each eye alone.\n- Seeing two of things: [Double Vision Hub](#/tree/double-vision-hub).\n\n**⚠️ DO NOT MISS**\n1. **Posterior circulation stroke** — Clue: sudden loss in both eyes or a same-side field cut · Rule out: CT angiogram and MRI; a normal plain CT does not exclude it [1] · [Consult](#/tree/basilar-occlusion)\n2. **PRES and eclampsia** — Clue: headache, seizure, confusion, high blood pressure, pregnancy [5] · Rule out: blood pressure and MRI; a normal CT does not exclude PRES [4] · [Consult](#/tree/pres)\n3. **Pituitary apoplexy** — Clue: sudden headache, vomiting, outer field loss [11] · Rule out: MRI · [Consult](#/tree/pituitary-emergencies/node/pit-ap-entry)\n4. **Giant cell arteritis** — Clue: age 50 or older with headache or jaw claudication [6] · Rule out: ESR, CRP; normal markers do not exclude it [7] · [Consult](#/tree/giant-cell-arteritis-pmr/node/gca-eye)\n5. **Methanol poisoning** — Clue: blurred vision after drinking, acidosis [9] · Rule out: blood gas, gaps, methanol level · [Consult](#/tree/toxic-alcohols/node/tox-alc-methanol)\n6. **Raised intracranial pressure** — Clue: headache, brief dimming, swollen discs · Rule out: venous imaging, then opening pressure · [Consult](#/tree/iih)',
    citation: [1, 2, 4, 5, 6, 7, 9, 11],
    calculatorLinks: [{ kind: 'tree', id: 'binocular-vision-loss-hub', node: 'bvl-triage', label: 'Skip to the diagnosis list' }],
    safetyLevel: 'critical',
    next: 'bvl-ask',
  },
  {
    id: 'bvl-ask',
    images: [
      { src: 'images/vision/fields-binocular.jpg', alt: 'Visual field loss in both eyes by lesion site: chiasm, right brain, left brain, both occipital lobes.', caption: 'Field loss by site of the lesion' },
    ],
    type: 'info',
    module: 2,
    title: 'Binocular Vision Loss — Five Questions',
    body: 'Each answer points to a group in the differential. More than one group can apply.\n\n1. **Is it gone now?**\n- Fully cleared → **Brief loss that has cleared**\n\n2. **Test each eye alone. What is the field pattern?**\n- Same side missing in each eye → behind the chiasm: **Brain**\n- Both outer (temporal) halves → chiasm: **Brain** (pituitary)\n- Central or whole field in each eye → both optic nerves, both retinas or both occipital lobes [2][3]\n\n3. **Are the pupils and discs normal despite severe loss?**\n- Yes → think occipital: **Brain** [2]\n- Sluggish pupils, swollen or pale discs → **Optic nerves or swollen discs**\n\n4. **Are the eyes red or painful?**\n- Yes → **Red or painful eyes**\n\n5. **Blur with high or low glucose, or very high blood pressure?**\n- Yes → **Blurred vision with a systemic cause**',
    citation: [2, 3],
    next: 'bvl-ddx',
  },
  {
    id: 'bvl-ddx',
    type: 'info',
    module: 2,
    title: 'Binocular Vision Loss — Differential',
    body: DDX_BODY,
    citation: [1, 2, 4, 5, 6, 7, 9, 11, 12, 14, 15, 16],
    next: 'bvl-workup',
  },
  {
    id: 'bvl-workup',
    type: 'info',
    module: 2,
    title: 'Binocular Vision Loss — Workup',
    body: '**For everyone**\n- Visual acuity in each eye and visual fields by confrontation, each eye alone.\n- Pupils in light and dark, fundus or ocular ultrasound.\n- Glucose, blood pressure, full neurologic exam with gait.\n- Pregnancy test when possible.\n\n**By finding**\n\n| Finding | Add |\n|---|---|\n| Sudden loss or field cut | CT and CT angiogram of head and neck, MRI with diffusion |\n| Headache, seizure or confusion | MRI; venography if clot is possible |\n| Outer field loss | MRI of the pituitary, cortisol |\n| Swollen discs | MRI with venography, then opening pressure |\n| Age 50 or older | ESR, CRP and platelets |\n| Red or painful eyes | Eye pressure and slit lamp |\n| Possible methanol | Blood gas, anion and osmolar gaps, methanol level |\n\n**What results mean**\n- A normal plain CT does not exclude stroke: in one study CT found 26% of acute strokes and MRI 83% [1].\n- A normal CT does not exclude PRES: 37% of patients in one cancer series who had both scans had a normal CT [4].\n- Normal pupils and discs do not mean nothing is wrong: that is the picture of occipital injury [2].\n- Pupils can look symmetric when both optic nerves are equally damaged, so a normal swinging flashlight test does not clear the nerves.\n- Normal ESR and CRP do not exclude giant cell arteritis [7].\n- Nothing found: [negative workup](#/node/bvl-negative).',
    citation: [1, 2, 4, 7],
    next: 'bvl-triage',
  },
  {
    id: 'bvl-negative',
    type: 'result',
    module: 2,
    title: 'Negative Workup — Observe or Discharge',
    body: '**Observe or admit**\n- Vision not back to baseline and not explained.\n- Any unexplained sudden loss in both eyes, even if it has cleared.\n- Any new neurologic sign, swollen disc, or very high blood pressure.\n- Age 50 or older with possible giant cell arteritis.\n\n**Discharge only when**\n- Acuity, fields, pupils, discs and gait are normal or at baseline.\n- The episode has a benign explanation and the DO NOT MISS list is addressed.\n- The patient is not driving with reduced vision or a field cut.\n\n**Follow-up**\nBook ophthalmology or neurology before discharge, with a date.\n\n**Return precautions**\nReturn now for new or worse vision loss, a curtain or field cut, severe or sudden headache, seizure, confusion, weakness, slurred speech or eye pain.',
    recommendation: 'Discharge only with vision at baseline, a benign explanation and a booked follow-up.',
    citation: [2, 15],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'bvl-triage',
    type: 'question',
    module: 3,
    title: 'Binocular Vision Loss — What Fits Best?',
    body: 'Start with the most dangerous problem that fits. If it is ruled out, come back and take the next one.',
    options: [
      { label: 'Sudden loss or field cut', description: 'Stroke, pituitary, pupils and discs may be normal', next: 'bvl-brain', urgency: 'critical' },
      { label: 'Headache, seizure, pregnancy or very high blood pressure', description: 'PRES, eclampsia, venous clot', next: 'bvl-pressure', urgency: 'critical' },
      { label: 'Central blur, color loss or swollen discs', description: 'Optic nerves, methanol, giant cell arteritis', next: 'bvl-nerve', urgency: 'critical' },
      { label: 'Red or painful eyes', description: 'Angle closure, burn, keratitis, uveitis', next: 'bvl-red', urgency: 'urgent' },
      { label: 'It has cleared', description: 'TIA, migraine, seizure, low blood pressure', next: 'bvl-transient', urgency: 'urgent' },
      { label: 'Stable: pick a diagnosis', description: 'Full grouped differential', next: 'bvl-ddx' },
      { label: 'None of these fit, stable', description: 'Observe or discharge criteria', next: 'bvl-negative' },
    ],
    citation: [2, 3],
    safetyLevel: 'critical',
  },
  {
    id: 'bvl-brain',
    type: 'result',
    module: 3,
    title: 'Sudden Loss or Field Cut — Call the Stroke Team',
    body: '- Time last known well, glucose, blood pressure.\n- CT head, then CT angiogram of head and neck at the same visit. MRI with diffusion if the answer is still unclear.\n- A low [NIHSS](#/calculator/nihss) does not mean a small posterior stroke: the scale scores these strokes lower [13].\n- A patient who denies obvious blindness may have occipital injury on both sides (Anton syndrome) [2].\n- Outer (temporal) field loss with headache: [pituitary apoplexy](#/tree/pituitary-emergencies/node/pit-ap-entry).\n\nContinue in [Basilar & Posterior Circulation Stroke](#/tree/basilar-occlusion/node/bao-occipital). Thrombolysis eligibility is in [Stroke](#/tree/stroke).',
    recommendation: 'Treat sudden loss in both eyes as a posterior circulation stroke until vessel imaging and MRI say otherwise.',
    citation: [1, 2, 11, 13],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'bvl-ddx',
  },
  {
    id: 'bvl-pressure',
    type: 'result',
    module: 3,
    title: 'Headache, Seizure or High Blood Pressure — MRI and Pressure Control',
    body: '- **Pregnant or postpartum:** [Eclampsia](#/tree/eclampsia).\n- **Seizure, confusion or immunosuppressant:** [PRES](#/tree/pres). A normal CT does not exclude it [4].\n- **Very high blood pressure with retinal hemorrhage:** [Hypertensive Emergency](#/tree/hypertensive-emergency-adult).\n- **Swollen discs, estrogen or clot risk:** [Venous sinus thrombosis](#/tree/cvst).',
    recommendation: 'Treat the blood pressure and seizures in the matching consult and get an MRI; do not stop at a normal CT.',
    citation: [4, 5, 12],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'bvl-ddx',
  },
  {
    id: 'bvl-nerve',
    type: 'result',
    module: 3,
    title: 'Optic Nerves — Find the Cause Today',
    body: '- **Age 50 or older:** [giant cell arteritis](#/tree/giant-cell-arteritis-pmr/node/gca-eye). With visual loss, start steroids before the biopsy [8].\n- **Acidosis or drinking:** [methanol](#/tree/toxic-alcohols/node/tox-alc-methanol). New vision loss from methanol is a reason for dialysis [10].\n- **Swollen discs:** image the brain and veins before lumbar puncture. [IIH](#/tree/iih)\n- **Pain with eye movement:** [Optic Neuritis](#/tree/optic-neuritis).\n- **Gradual and painless:** check the drug list and nutrition. [Optic Neuropathy Hub](#/tree/optic-neuropathy-hub)',
    recommendation: 'Exclude giant cell arteritis, methanol and raised intracranial pressure before calling it a slow optic neuropathy.',
    citation: [8, 9, 10],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'bvl-ddx',
  },
  {
    id: 'bvl-red',
    type: 'result',
    module: 3,
    title: 'Red or Painful Eyes — Examine the Front of the Eye',
    body: '- **Chemical exposure:** irrigate before anything else. [Chemical Burn](#/tree/chemical-burn)\n- Acuity, then slit lamp with fluorescein, then eye pressure. No pressure check with a possible open globe.\n- **High pressure:** [Angle closure](#/tree/aacg/node/aacg-bilateral). Ask about topiramate and sulfa drugs [14].\n- **Punctate staining after welding or snow:** [UV keratitis](#/tree/acute-keratitis/node/acute-keratitis-uv).\n- **Cells and flare:** [Uveitis](#/tree/anterior-uveitis).',
    recommendation: 'Irrigate chemical exposures first; otherwise let slit lamp and eye pressure name the cause.',
    citation: [14],
    safetyLevel: 'warning',
    confidence: 'recommended',
    next: 'bvl-ddx',
  },
  {
    id: 'bvl-transient',
    type: 'result',
    module: 3,
    title: 'Vision Back to Normal — Do Not Dismiss It',
    body: '- Ask: how long, both eyes or one, shimmer or blackness, headache, weakness, fainting, position.\n- **Vascular risk or sudden black-out of both eyes:** treat as posterior circulation TIA: CT angiogram of head and neck, ECG, MRI [15].\n- **Seconds of dimming on standing or bending with swollen discs:** [IIH](#/tree/iih) and venous imaging.\n- **Typical spreading aura that the patient has had before:** [Migraine](#/tree/migraine).\n- **Age 50 or older:** ESR, CRP and platelets for giant cell arteritis.',
    recommendation: 'Brief loss in both eyes needs a vascular workup unless the history clearly fits something benign.',
    citation: [15, 7],
    safetyLevel: 'warning',
    confidence: 'recommended',
    next: 'bvl-ddx',
  },
];

export const BINOCULAR_VISION_LOSS_HUB_NODE_COUNT = BINOCULAR_VISION_LOSS_HUB_NODES.length;

export const BINOCULAR_VISION_LOSS_HUB_MODULE_LABELS = ['Sick Check', 'Ask and Differential', 'Next Step'];

export const BINOCULAR_VISION_LOSS_HUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Chalela JA, Kidwell CS, Nentwich LM, Luby M, Butman JA, Demchuk AM, et al. Magnetic resonance imaging and computed tomography in emergency assessment of patients with suspected acute stroke: a prospective comparison. Lancet. 2007;369(9558):293-298. PMID: 17258669. doi:10.1016/S0140-6736(07)60151-2' },
  { num: 2, text: 'Pula JH, Yuen CA. Eyes and stroke: the visual aspects of cerebrovascular disease. Stroke Vasc Neurol. 2017;2(4):210-220. PMID: 29507782. doi:10.1136/svn-2017-000079' },
  { num: 3, text: 'Spiegel SJ, Moss HE. Neuro-ophthalmic emergencies. Neurol Clin. 2021;39(2):631-647. PMID: 33896536. doi:10.1016/j.ncl.2021.01.004' },
  { num: 4, text: 'Singer S, Grommes C, Reiner AS, Rosenblum MK, DeAngelis LM. Posterior reversible encephalopathy syndrome in patients with cancer. Oncologist. 2015;20(7):806-811. PMID: 26032137. doi:10.1634/theoncologist.2014-0149' },
  { num: 5, text: 'Hinchey J, Chaves C, Appignani B, Breen J, Pao L, Wang A, et al. A reversible posterior leukoencephalopathy syndrome. N Engl J Med. 1996;334(8):494-500. PMID: 8559202. doi:10.1056/NEJM199602223340803' },
  { num: 6, text: 'Ponte C, Grayson PC, Robson JC, Suppiah R, Gribbons KB, Judge A, et al. 2022 American College of Rheumatology/EULAR classification criteria for giant cell arteritis. Ann Rheum Dis. 2022;81(12):1647-1653. PMID: 36351706. doi:10.1136/ard-2022-223480' },
  { num: 7, text: 'Kermani TA, Schmidt J, Crowson CS, Ytterberg SR, Hunder GG, Matteson EL, et al. Utility of erythrocyte sedimentation rate and C-reactive protein for the diagnosis of giant cell arteritis. Semin Arthritis Rheum. 2012;41(6):866-871. PMID: 22119103. doi:10.1016/j.semarthrit.2011.10.005' },
  { num: 8, text: 'Maz M, Chung SA, Abril A, et al. 2021 American College of Rheumatology/Vasculitis Foundation guideline for the management of giant cell arteritis and Takayasu arteritis. Arthritis Rheumatol. 2021;73(8):1349-1365. PMID: 34235884. doi:10.1002/art.41774' },
  { num: 9, text: 'Barceloux DG, Bond GR, Krenzelok EP, Cooper H, Vale JA. American Academy of Clinical Toxicology practice guidelines on the treatment of methanol poisoning. J Toxicol Clin Toxicol. 2002;40(4):415-446. PMID: 12216995. doi:10.1081/clt-120006745' },
  { num: 10, text: 'Roberts DM, Yates C, Megarbane B, Winchester JF, Maclaren R, Gosselin S, et al. Recommendations for the role of extracorporeal treatments in the management of acute methanol poisoning: a systematic review and consensus statement. Crit Care Med. 2015;43(2):461-472. PMID: 25493973. doi:10.1097/CCM.0000000000000708' },
  { num: 11, text: 'Rajasekaran S, Vanderpump M, Baldeweg S, Drake W, Reddy N, Lanyon M, et al. UK guidelines for the management of pituitary apoplexy. Clin Endocrinol (Oxf). 2011;74(1):9-20. PMID: 21044119. doi:10.1111/j.1365-2265.2010.03913.x' },
  { num: 12, text: 'Saposnik G, Bushnell C, Coutinho JM, Field TS, Furie KL, Galadanci N, et al. Diagnosis and Management of Cerebral Venous Thrombosis: A Scientific Statement From the American Heart Association. Stroke. 2024;55(3):e77-e90. PMID: 38284265. doi:10.1161/STR.0000000000000456' },
  { num: 13, text: 'Sato S, Toyoda K, Uehara T, Toratani N, Yokota C, Moriwaki H, et al. Baseline NIH Stroke Scale score predicting outcome in anterior and posterior circulation strokes. Neurology. 2008;70(24 Pt 2):2371-2377. PMID: 18434640. doi:10.1212/01.wnl.0000304346.14354.0b' },
  { num: 14, text: 'Murphy RM, Bakir B, O\'Brien C, Wiggs JL, Pasquale LR. Drug-induced bilateral secondary angle-closure glaucoma: a literature synthesis. J Glaucoma. 2016;25(2):e99-e105. PMID: 25943730. doi:10.1097/IJG.0000000000000270' },
  { num: 15, text: 'Heath Jeffery RC, Chen FK, Lueck CJ. Blackout: understanding transient vision loss. Aust J Gen Pract. 2021;50(3):136-140. PMID: 33634283. doi:10.31128/AJGP-03-20-5271' },
  { num: 16, text: 'National Institute of Diabetes and Digestive and Kidney Diseases. Symptoms and Causes of Diabetes. https://www.niddk.nih.gov/health-information/diabetes/overview/symptoms-causes' },
];
