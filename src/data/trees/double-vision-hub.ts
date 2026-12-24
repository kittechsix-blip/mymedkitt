// MedKitt — Double Vision or Vision Loss in Both Eyes Hub (six-step chief-complaint hub)
//
// Sick check, sorting questions, grouped (never ranked) differential with a consult link on
// every line, workup, negative workup, then short next-step screens. No doses: the consults
// hold the treatment.
//
// BASIS DISCLOSURE (FDA CDS Prong 4): recommendation nodes carry citation[] into
// DOUBLE_VISION_HUB_CITATIONS. This hub does not analyze patient-specific images or signals.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const DOUBLE_VISION_HUB_CRITICAL_ACTIONS = [
  { text: 'Brainstem signs or sudden loss in both eyes: call the stroke team; a normal plain CT does not exclude stroke', nodeId: 'dblv-start' },
  { text: 'Third nerve palsy, whatever the pupil: CT angiogram of the head now', nodeId: 'dblv-pupil' },
  { text: 'Age 50 or older with new double vision or visual loss: think giant cell arteritis; normal ESR and CRP do not exclude it', nodeId: 'dblv-workup' },
  { text: 'Descending weakness with alert mentation: botulism; watch breathing and do not wait for tests to give antitoxin', nodeId: 'dblv-weak' },
  { text: 'Do not call sudden loss of vision in both eyes functional without imaging', nodeId: 'dblv-both' },
];

const c = (id: string) => `[Consult](#/tree/${id})`;
const at = (id: string, node: string) => `[Consult](#/tree/${id}/node/${node})`;
const dx = (name: string, clue: string, ruleOut: string, link: string) => `- **${name}** \u2014 Clue: ${clue} \u00B7 Rule out: ${ruleOut} \u00B7 ${link}`;
const none = (name: string, clue: string, ruleOut: string, steps: string) => dx(name, clue, ruleOut, `No consult yet \u2014 first steps: ${steps}`);

const DDX_BODY = [
  'Grouped by what you find. Alphabetical within each group, not ranked. A patient can belong to more than one group.',
  '',
  '## Vision loss in both eyes',
  dx('Drug-induced optic nerve damage', 'slow, painless, both eyes; ethambutol, amiodarone, linezolid', 'drug list, color vision, discs', at('optic-neuropathy-hub', 'on-hub-drug')),
  dx('Eclampsia or severe preeclampsia', 'pregnant or recently delivered, headache, high blood pressure', 'blood pressure, platelets, liver and kidney tests', c('eclampsia')),
  none('Functional vision loss', 'exam does not match the reported loss', 'only after a full exam and imaging', 'only after a full exam; normal pupils, optokinetic response and gait around objects; eye clinic, no confrontation'),
  dx('Giant cell arteritis', 'age 50 or older, headache, jaw pain with chewing, brief visual loss [5]', 'ESR, CRP and platelets; normal ESR and CRP do not exclude it [6]', at('giant-cell-arteritis-pmr', 'gca-eye')),
  dx('Hyperglycemia', 'blurred vision with thirst and frequent urination [22]', 'bedside glucose', c('hyperglycemia-ed')),
  dx('Hypertensive emergency', 'very high blood pressure, headache, retinal hemorrhages', 'blood pressure, fundus, creatinine', c('hypertensive-emergency-adult')),
  dx('Hypoglycemia', 'sweating, confusion, diabetes medicines', 'bedside glucose', c('hypoglycemia')),
  dx('Methanol poisoning', 'blurred vision hours after drinking, fast breathing, acidosis [11]', 'blood gas, anion and osmolar gaps, methanol level', at('toxic-alcohols', 'tox-alc-methanol')),
  dx('Migraine aura', 'spreading shimmer or zigzags, then recovery, same as before', 'history and a normal exam; first episode needs a workup', c('migraine')),
  dx('Neuromyelitis optica', 'severe optic neuritis, hiccups or vomiting, cord signs', 'MRI and aquaporin-4 antibody', at('multiple-sclerosis', 'ms-nmosd-vs-ms')),
  dx('Nutritional or inherited optic nerve disease', 'gradual central blur, alcohol, poor diet, bariatric surgery, family history', 'B12, folate, color vision', at('optic-neuropathy-hub', 'on-hub-nutritional')),
  dx('Optic neuritis in both eyes', 'pain with eye movement, color loss', 'MRI of brain and orbits', c('optic-neuritis')),
  dx('Pituitary apoplexy', 'sudden headache, vomiting, field loss, eye movement palsy [12]', 'MRI; cortisol drawn before treatment', at('pituitary-emergencies', 'pit-ap-entry')),
  dx('PRES', 'headache, seizure, confusion, high blood pressure or immunosuppressant [8]', 'MRI; a normal CT does not exclude it [7]', c('pres')),
  dx('Raised intracranial pressure (IIH)', 'headache, brief dimming, pulsing noise, swollen discs', 'venous imaging, then lumbar puncture opening pressure', c('iih')),
  dx('Stroke in both occipital lobes', 'sudden loss, pupils react, patient may deny blindness', 'MRI with diffusion; CT angiogram', at('basilar-occlusion', 'bao-occipital')),
  dx('Venous sinus thrombosis', 'headache, seizure, pregnancy, estrogen, swollen discs', 'CT or MR venography [13]', c('cvst')),
  '',
  '## Red or painful eyes',
  dx('Acute angle closure in both eyes', 'pain, halos, mid-dilated pupils, new drug such as topiramate', 'eye pressure in both eyes', at('aacg', 'aacg-bilateral')),
  dx('Chemical burn', 'splash or spray exposure', 'irrigate first, then pH', c('chemical-burn')),
  dx('Uveitis', 'ache, light sensitivity, redness around the cornea', 'slit lamp: cells and flare', c('anterior-uveitis')),
  dx('Welder or snow blindness (UV keratitis)', 'pain and tearing hours after welding, snow or tanning light', 'fluorescein: punctate staining, no infiltrate', at('acute-keratitis', 'acute-keratitis-uv')),
  '',
  '## Double with one eye open',
  dx('Cataract, dry eye or refractive cause', 'ghost image that stays with one eye covered', 'pinhole, slit lamp', at('diplopia', 'diplopia-monocular')),
  '',
  '## Double vision with weakness or drowsiness',
  none('Antiseizure drug toxicity', 'double vision, dizziness and unsteady walking on lamotrigine or a similar drug [18]', 'medication list and drug level', 'check the dose, new interacting drugs and drug levels; hold the dose and call the prescriber or poison center'),
  dx('Basilar or brainstem stroke', 'sudden onset, dizziness, slurred speech, unsteady gait, sleepiness', 'CT angiogram and MRI; a normal plain CT does not exclude it [1]', c('basilar-occlusion')),
  dx('Botulism', 'ptosis, trouble swallowing, weakness moving downward, alert [10]', 'clinical diagnosis; check breathing', c('botulism')),
  dx('Brain herniation', 'falling consciousness with a large pupil', 'CT head after airway and pressure steps', c('brain-herniation')),
  dx('Guillain-Barre (Miller Fisher)', 'unsteady, no reflexes, after a recent infection', 'reflexes, breathing tests, antibody to GQ1b', at('guillain-barre', 'gbs-variants')),
  dx('Internuclear ophthalmoplegia', 'one eye cannot turn inward; the other jerks', 'MRI of the brainstem', at('diplopia', 'diplopia-ino')),
  dx('Meningitis', 'fever, headache, stiff neck, new cranial nerve palsy [20]', 'blood cultures and lumbar puncture without delaying antibiotics', c('meningitis')),
  dx('Multiple sclerosis', 'young adult, earlier neurologic episodes', 'MRI of brain and cord', c('multiple-sclerosis')),
  dx('Myasthenia gravis', 'ptosis and double vision that worsen with use, normal pupils', 'fatigue testing, antibodies, breathing tests', c('myasthenia-gravis')),
  dx('Tick paralysis', 'unsteady, then weakness moving upward, with early eye muscle weakness [19]', 'search the whole skin and scalp for a tick', c('tick-paralysis')),
  dx('Wernicke encephalopathy', 'poor nutrition or alcohol use; eye signs, ataxia, confusion [9]', 'clinical diagnosis; treat on suspicion', c('wernicke-encephalopathy')),
  '',
  '## One eye does not move fully',
  dx('Carotid artery dissection', 'neck or face pain, small pupil with droopy lid', 'CT angiogram of head and neck', c('cervical-artery-dissection')),
  none('Carotid-cavernous fistula', 'pulsing, red, bulging eye, often after injury', 'CT angiogram', 'listen for a bruit, check eye pressure, CT angiogram, neurointervention and ophthalmology'),
  dx('Cavernous sinus thrombosis', 'headache, fever, bulging eye, several nerves, face or sinus infection', 'CT or MR venography', at('diplopia', 'diplopia-cavernous')),
  dx('Fourth nerve palsy', 'vertical double vision, head tilted away', 'three-step test, injury history', at('diplopia', 'diplopia-cn4-start')),
  dx('Mucormycosis', 'diabetes with ketoacidosis or immunosuppression, facial pain, black eschar', 'nasal and palate exam, imaging, biopsy', c('mucormycosis')),
  dx('Orbital cellulitis', 'fever, painful eye movement, proptosis', 'CT orbits with contrast', c('orbital-cellulitis')),
  dx('Orbital compartment syndrome', 'after a blow or a mass behind the eye: bulging eye, poor movement, falling vision, high pressure [17]', 'vision, pupils and eye pressure at once; urgent decompression [17]', c('lateral-canthotomy')),
  dx('Orbital fracture with a trapped muscle', 'blow to the eye, cannot look up, nausea', 'CT of the orbits', at('facial-fractures', 'ffx-orbit')),
  dx('Sixth nerve palsy, including raised brain pressure', 'eye cannot turn out, worse looking far', 'fundus, blood pressure, glucose, imaging', at('diplopia', 'diplopia-cn6-start')),
  dx('Subarachnoid hemorrhage', 'sudden severe headache peaking within an hour', 'CT head; a scan more than 6 hours after onset can miss it [21]', c('sah')),
  dx('Third nerve palsy with a small-vessel cause', 'older, diabetes or hypertension, pupil often normal', 'only after aneurysm is excluded; MRI [4]', at('diplopia', 'diplopia-cn3-microvascular')),
  dx('Third nerve palsy with an aneurysm', 'droopy lid, eye down and out, pain; pupil may be normal [3]', 'CT angiogram read by a neuroradiologist [2]', at('diplopia', 'diplopia-cn3-start')),
  dx('Thyroid eye disease', 'lid retraction and bulging eyes', 'TSH, color vision, pupils and cornea; falling vision or an exposed cornea needs same-day ophthalmology. The thyroid consult covers the hormones, not the eyes', c('thyroid')),
].join('\n');

export const DOUBLE_VISION_HUB_NODES: DecisionNode[] = [
  // ============================================================
  // Module 1 — Sick Check
  // ============================================================
  {
    id: 'dblv-start',
    type: 'info',
    module: 1,
    title: 'Double Vision or Loss in Both Eyes \u2014 Sick Check',
    body: '[Double Vision Steps Summary](#/info/dblv-steps)\n\n[Skip to the diagnosis list](#/node/dblv-triage)\n\n**First minutes:**\n- Vital signs, glucose and blood pressure. Note the time last known well.\n- **Sudden onset with dizziness, slurred speech, weakness, ataxia or sleepiness, or sudden loss in both eyes:** call the stroke team now. [Stroke signs](#/node/dblv-stroke)\n- **Trouble swallowing or breathing, or a weak voice or neck:** measure breathing strength and prepare for intubation. [Weakness](#/node/dblv-weak)\n- Poor nutrition or heavy alcohol use: treat for Wernicke before or with glucose.\n- Loss in one eye only: [Monocular Vision Loss Hub](#/tree/monocular-vision-loss-hub).\n\n**\u26A0\uFE0F DO NOT MISS**\n1. **Basilar or posterior circulation stroke** \u2014 Clue: dizziness, slurred speech, ataxia, sleepiness, both eyes \u00B7 Rule out: CT angiogram and MRI; a normal plain CT does not exclude it [1] \u00B7 [Consult](#/tree/basilar-occlusion)\n2. **Third nerve palsy from an aneurysm** \u2014 Clue: droopy lid, eye down and out, pain; the pupil may be normal [3] \u00B7 Rule out: CT angiogram; a normal plain CT does not exclude it [2] \u00B7 [Consult](#/tree/diplopia/node/diplopia-cn3-start)\n3. **Giant cell arteritis** \u2014 Clue: age 50 or older with headache, jaw claudication or visual loss [5] \u00B7 Rule out: ESR, CRP, then biopsy or ultrasound; normal markers do not exclude it [6] \u00B7 [Consult](#/tree/giant-cell-arteritis-pmr/node/gca-eye)\n4. **Methanol poisoning** \u2014 Clue: blurred vision after drinking, acidosis [11] \u00B7 Rule out: blood gas, gaps, methanol level \u00B7 [Consult](#/tree/toxic-alcohols/node/tox-alc-methanol)\n5. **Pituitary apoplexy** \u2014 Clue: sudden headache, vomiting, visual loss, eye movement palsy [12] \u00B7 Rule out: MRI \u00B7 [Consult](#/tree/pituitary-emergencies/node/pit-ap-entry)\n6. **PRES** \u2014 Clue: headache, seizure, confusion, high blood pressure or immunosuppressant [8] \u00B7 Rule out: MRI; a normal CT does not exclude it [7] \u00B7 [Consult](#/tree/pres)\n7. **Wernicke encephalopathy** \u2014 Clue: poor nutrition; eye signs, ataxia, confusion [9] \u00B7 Rule out: clinical diagnosis; treat on suspicion \u00B7 [Consult](#/tree/wernicke-encephalopathy)\n8. **Botulism** \u2014 Clue: ptosis, trouble swallowing, weakness moving downward in an alert patient [10] \u00B7 Rule out: clinical diagnosis; do not wait for toxin tests [10] \u00B7 [Consult](#/tree/botulism)\n9. **Cavernous sinus thrombosis** \u2014 Clue: headache, fever, bulging eye, more than one nerve \u00B7 Rule out: CT or MR venography \u00B7 [Consult](#/tree/diplopia/node/diplopia-cavernous)',
    citation: [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12],
    calculatorLinks: [{ kind: 'tree', id: 'double-vision-hub', node: 'dblv-triage', label: 'Skip to the diagnosis list' }],
    safetyLevel: 'critical',
    next: 'dblv-ask',
  },

  // ============================================================
  // Module 2 — Ask, Differential, Workup
  // ============================================================
  {
    id: 'dblv-ask',
    type: 'info',
    module: 2,
    title: 'Double Vision \u2014 Four Questions',
    body: '1. **Is this double vision, or loss of vision in both eyes?**\n- Loss or blur in both eyes, eyes look normal \u2192 **Vision loss in both eyes**\n- Red, painful or light-sensitive eyes \u2192 **Red or painful eyes**\n\n2. **Cover one eye: does the double vision go away?**\n- No, still double with one eye \u2192 **Double with one eye open**\n\n3. **Any drooping lids, weakness, slurred speech, unsteady walking or sleepiness?**\n- Yes \u2192 **Double vision with weakness or drowsiness**\n\n4. **Does one eye fail to move, or is there a big pupil, bulging eye, injury or severe headache?**\n- Yes \u2192 **One eye does not move fully**\n\nLoss in one eye only: [Monocular Vision Loss Hub](#/tree/monocular-vision-loss-hub).',
    citation: [3],
    next: 'dblv-ddx',
  },
  {
    id: 'dblv-ddx',
    type: 'info',
    module: 2,
    title: 'Double Vision \u2014 Differential',
    body: DDX_BODY,
    citation: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 19, 20, 21, 22],
    next: 'dblv-workup',
  },
  {
    id: 'dblv-workup',
    type: 'info',
    module: 2,
    title: 'Double Vision \u2014 Workup',
    body: '**For everyone**\n- Acuity in each eye and visual fields by confrontation.\n- Cover test, then eye movements in all directions. [Mono or both](#/calculator/diplopia-mono-vs-bino)\n- Pupils in light and dark, lids, fundus or ocular ultrasound.\n- Glucose, blood pressure, full neurologic exam with gait.\n\n**By group**\n\n| Finding | Add |\n|---|---|\n| Brainstem signs or neck pain | CT angiogram of head and neck, MRI with diffusion |\n| Third nerve palsy | CT angiogram of the head |\n| Swollen discs or cavernous signs | MRI with contrast and venous imaging |\n| Age 50 or older | ESR, CRP and platelets |\n| Isolated nerve palsy, any age | MRI [4][16] |\n| Red or painful eyes | Eye pressure and slit lamp |\n| Lid retraction, bulging eyes or symptoms of an overactive thyroid | TSH [23] |\n| Possible methanol | Blood gas, anion and osmolar gaps, methanol level |\n\n**What results mean**\n- A normal plain CT does not exclude stroke: in one study CT found 26% of acute strokes and MRI 83% [1].\n- A normal CT does not exclude PRES: 37% of patients in one cancer series who had both scans had a normal CT [7].\n- A normal plain CT does not exclude aneurysm [2].\n- A normal pupil does not exclude a compressive third nerve palsy, and a big pupil does not prove one [3].\n- Normal ESR and CRP do not exclude giant cell arteritis [6].\n- In patients 50 or older with an isolated nerve palsy, vascular risk factors do not exclude another cause [4].\n- Nothing found: [negative workup](#/node/dblv-negative).',
    citation: [1, 2, 3, 4, 6, 7, 16, 23],
    next: 'dblv-triage',
  },
  {
    id: 'dblv-negative',
    type: 'result',
    module: 2,
    title: 'Negative Workup \u2014 Observe or Discharge',
    body: '**Observe or admit**\n- Symptoms still present without an explanation, or changing over hours.\n- Any new neurologic sign, abnormal pupil, weak swallow or breathing, or swollen disc.\n- Sudden loss in both eyes that has not been explained, even if it has resolved.\n- Age 50 or older with possible giant cell arteritis.\n\n**Discharge only when**\n- Acuity, fields, pupils, eye movements and gait have been examined and fit a benign cause.\n- The diagnoses on the DO NOT MISS list have been addressed.\n- The patient does not drive while seeing double or with reduced vision.\n\n**Follow-up**\nBook ophthalmology or neurology before discharge, with a date.\n\n**Return precautions**\nReturn now for new or worse vision loss, double vision, a droopy lid or unequal pupils, severe or sudden headache, weakness, slurred speech, trouble swallowing or breathing, unsteady walking, or eye pain.',
    recommendation: 'Discharge only with a full eye and neurologic exam that fits a benign cause, no unexplained new deficit, and a booked follow-up.',
    citation: [3, 4, 6],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // ============================================================
  // Module 3 — Next Step
  // ============================================================
  {
    id: 'dblv-triage',
    type: 'question',
    module: 3,
    title: 'Double Vision \u2014 What Fits Best?',
    body: 'Take the most dangerous problem first. If it is ruled out, come back and take the next one.',
    options: [
      { label: 'Stroke signs', description: 'Sudden onset, dizziness, speech, gait or sleepiness', next: 'dblv-stroke', urgency: 'critical' },
      { label: 'Fluctuating or descending weakness', description: 'Lids, swallowing, voice, breathing', next: 'dblv-weak', urgency: 'critical' },
      { label: 'One eye does not move, or a big pupil', description: 'Nerve palsy, orbit or cavernous sinus', next: 'dblv-pupil', urgency: 'critical' },
      { label: 'Loss or blur in both eyes', description: 'Eyes look normal from outside', next: 'dblv-both', urgency: 'critical' },
      { label: 'Red or painful eyes', description: 'Pressure, burn, keratitis, uveitis', next: 'dblv-red', urgency: 'urgent' },
      { label: 'Stable: pick a diagnosis', description: 'Includes double vision with one eye open', next: 'dblv-ddx' },
      { label: 'None of these fit, stable', description: 'Well-appearing, no red flags: observe or discharge criteria', next: 'dblv-negative' },
    ],
    citation: [3],
    safetyLevel: 'critical',
  },
  {
    id: 'dblv-stroke',
    type: 'result',
    module: 3,
    title: 'Stroke Signs \u2014 Call the Stroke Team',
    body: '- Time last known well, glucose, blood pressure.\n- CT head, then CT angiogram of head and neck at the same visit. MRI with diffusion if the answer is still unclear.\n- A low [NIHSS](#/calculator/nihss) does not mean a small posterior stroke: the scale scores these strokes lower [14].\n- Test gait, eye movements and visual fields yourself.\n\nContinue in [Basilar & Posterior Circulation Stroke](#/tree/basilar-occlusion). Thrombolysis eligibility is in [Stroke](#/tree/stroke).',
    recommendation: 'Treat as posterior circulation stroke until vessel imaging and MRI say otherwise.',
    citation: [1, 14],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'dblv-ddx',
  },
  {
    id: 'dblv-pupil',
    type: 'result',
    module: 3,
    title: 'One Eye Does Not Move \u2014 Image for the Cause',
    body: '- **Third nerve pattern, any pupil:** CT angiogram of the head now. Tell the radiologist you suspect a posterior communicating artery aneurysm and ask for a neuroradiology read [2]. Positive: neurosurgery. [Aneurysm](#/tree/diplopia/node/diplopia-cn3-aneurysm)\n- **Fever, proptosis or several nerves:** [Cavernous sinus](#/tree/diplopia/node/diplopia-cavernous), [Orbital Cellulitis](#/tree/orbital-cellulitis), [Mucormycosis](#/tree/mucormycosis).\n- **After a blow:** [Orbital fracture](#/tree/facial-fractures/node/ffx-orbit).\n- **Isolated fourth or sixth nerve:** check fundus, blood pressure and glucose; MRI at any age [4][16].\n\n[Which nerve](#/calculator/diplopia-localize) \u00B7 [Third nerve risk](#/calculator/diplopia-cn3-risk)',
    recommendation: 'Do not call a third nerve palsy small-vessel disease until an aneurysm has been excluded.',
    citation: [2, 3, 4, 16],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'dblv-ddx',
  },
  {
    id: 'dblv-both',
    type: 'result',
    module: 3,
    title: 'Loss in Both Eyes \u2014 Look Beyond the Eyes',
    body: '- Glucose and blood pressure first. Check pupils, fields and discs.\n- Pupils that react despite severe loss can point to the brain: image for [occipital stroke](#/tree/basilar-occlusion/node/bao-occipital) and [PRES](#/tree/pres).\n- Pregnant or postpartum: [Eclampsia](#/tree/eclampsia).\n- Age 50 or older: [giant cell arteritis](#/tree/giant-cell-arteritis-pmr/node/gca-eye); treatment is in that consult.\n- Acidosis or drinking: [methanol](#/tree/toxic-alcohols/node/tox-alc-methanol). New vision loss from methanol is a reason for dialysis [15].\n- Sudden headache: [pituitary apoplexy](#/tree/pituitary-emergencies/node/pit-ap-entry).\n\nDo not call sudden loss in both eyes functional without imaging.',
    recommendation: 'Sudden loss of vision in both eyes needs brain imaging and a systemic cause search now.',
    citation: [5, 7, 8, 12, 15],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'dblv-ddx',
  },
  {
    id: 'dblv-weak',
    type: 'result',
    module: 3,
    title: 'Weakness or Drowsiness \u2014 Protect Breathing',
    body: '- Measure breathing strength, repeat it, and check swallow and cough. A normal oxygen saturation does not show weak breathing muscles early.\n- **Descending weakness, ptosis, alert patient:** [Botulism](#/tree/botulism). Call public health for antitoxin and do not wait for test results. Antitoxin stops progression but does not reverse paralysis, so give it on the clinical picture. [10]\n- **Fatigable ptosis:** [Myasthenia Gravis](#/tree/myasthenia-gravis).\n- **Ataxia and no reflexes:** [Miller Fisher](#/tree/guillain-barre/node/gbs-variants).\n- **Confusion with poor nutrition:** [Wernicke](#/tree/wernicke-encephalopathy).\n- **Falling consciousness:** [Brain Herniation](#/tree/brain-herniation).\n- Sudden onset: treat as [stroke](#/node/dblv-stroke).',
    recommendation: 'Watch breathing and swallowing while you name the cause; admit to a monitored bed.',
    citation: [9, 10],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'dblv-ddx',
  },
  {
    id: 'dblv-red',
    type: 'result',
    module: 3,
    title: 'Red or Painful Eyes \u2014 Examine the Front of the Eye',
    body: '- **Chemical exposure:** irrigate before anything else. [Chemical Burn](#/tree/chemical-burn)\n- Acuity, then slit lamp with fluorescein, then eye pressure. No pressure check with a possible open globe.\n- **High pressure:** [Angle closure](#/tree/aacg/node/aacg-bilateral).\n- **Punctate staining after welding or snow:** [UV keratitis](#/tree/acute-keratitis/node/acute-keratitis-uv).\n- **Cells and flare:** [Uveitis](#/tree/anterior-uveitis).\n- **Proptosis or limited movement:** [One eye does not move](#/node/dblv-pupil).',
    recommendation: 'Irrigate chemical exposures first; otherwise let slit lamp and pressure name the cause.',
    citation: [3],
    safetyLevel: 'warning',
    confidence: 'recommended',
    next: 'dblv-ddx',
  },
];

export const DOUBLE_VISION_HUB_NODE_COUNT = DOUBLE_VISION_HUB_NODES.length;

export const DOUBLE_VISION_HUB_MODULE_LABELS = ['Sick Check', 'Ask and Differential', 'Next Step'];

export const DOUBLE_VISION_HUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Chalela JA, Kidwell CS, Nentwich LM, Luby M, Butman JA, Demchuk AM, et al. Magnetic resonance imaging and computed tomography in emergency assessment of patients with suspected acute stroke: a prospective comparison. Lancet. 2007;369(9558):293-298. PMID: 17258669. doi:10.1016/S0140-6736(07)60151-2' },
  { num: 2, text: 'Elmalem VI, Hudgins PA, Bruce BB, Newman NJ, Biousse V. Underdiagnosis of posterior communicating artery aneurysm in noninvasive brain vascular studies. J Neuroophthalmol. 2011;31(2):103-109. PMID: 21150642. doi:10.1097/WNO.0b013e3181f8d985' },
  { num: 3, text: 'Fang C, Leavitt JA, Hodge DO, Holmes JM, Mohney BG, Chen JJ. Incidence and etiologies of acquired third nerve palsy using a population-based method. JAMA Ophthalmol. 2017;135(1):23-28. PMID: 27893002. doi:10.1001/jamaophthalmol.2016.4456' },
  { num: 4, text: 'Tamhankar MA, Biousse V, Ying GS, Prasad S, Subramanian PS, Lee MS, et al. Isolated third, fourth, and sixth cranial nerve palsies from presumed microvascular versus other causes: a prospective study. Ophthalmology. 2013;120(11):2264-2269. PMID: 23747163. doi:10.1016/j.ophtha.2013.04.009' },
  { num: 5, text: 'Ponte C, Grayson PC, Robson JC, Suppiah R, Gribbons KB, Judge A, et al. 2022 American College of Rheumatology/EULAR classification criteria for giant cell arteritis. Ann Rheum Dis. 2022;81(12):1647-1653. PMID: 36351706. doi:10.1136/ard-2022-223480' },
  { num: 6, text: 'Kermani TA, Schmidt J, Crowson CS, Ytterberg SR, Hunder GG, Matteson EL, et al. Utility of erythrocyte sedimentation rate and C-reactive protein for the diagnosis of giant cell arteritis. Semin Arthritis Rheum. 2012;41(6):866-871. PMID: 22119103. doi:10.1016/j.semarthrit.2011.10.005' },
  { num: 7, text: 'Singer S, Grommes C, Reiner AS, Rosenblum MK, DeAngelis LM. Posterior reversible encephalopathy syndrome in patients with cancer. Oncologist. 2015;20(7):806-811. PMID: 26032137. doi:10.1634/theoncologist.2014-0149' },
  { num: 8, text: 'Hinchey J, Chaves C, Appignani B, Breen J, Pao L, Wang A, et al. A reversible posterior leukoencephalopathy syndrome. N Engl J Med. 1996;334(8):494-500. PMID: 8559202. doi:10.1056/NEJM199602223340803' },
  { num: 9, text: 'Galvin R, Brathen G, Ivashynka A, Hillbom M, Tanasescu R, Leone MA. EFNS guidelines for diagnosis, therapy and prevention of Wernicke encephalopathy. Eur J Neurol. 2010;17(12):1408-1418. PMID: 20642790. doi:10.1111/j.1468-1331.2010.03153.x' },
  { num: 10, text: 'Rao AK, Sobel J, Chatham-Stephens K, Luquez C. Clinical Guidelines for Diagnosis and Treatment of Botulism, 2021. MMWR Recomm Rep. 2021;70(2):1-30. PMID: 33956777. doi:10.15585/mmwr.rr7002a1' },
  { num: 11, text: 'Barceloux DG, Bond GR, Krenzelok EP, Cooper H, Vale JA. American Academy of Clinical Toxicology practice guidelines on the treatment of methanol poisoning. J Toxicol Clin Toxicol. 2002;40(4):415-446. PMID: 12216995. doi:10.1081/clt-120006745' },
  { num: 12, text: 'Rajasekaran S, Vanderpump M, Baldeweg S, Drake W, Reddy N, Lanyon M, et al. UK guidelines for the management of pituitary apoplexy. Clin Endocrinol (Oxf). 2011;74(1):9-20. PMID: 21044119. doi:10.1111/j.1365-2265.2010.03913.x' },
  { num: 13, text: 'Saposnik G, Bushnell C, Coutinho JM, Field TS, Furie KL, Galadanci N, et al. Diagnosis and Management of Cerebral Venous Thrombosis: A Scientific Statement From the American Heart Association. Stroke. 2024;55(3):e77-e90. PMID: 38284265. doi:10.1161/STR.0000000000000456' },
  { num: 14, text: 'Sato S, Toyoda K, Uehara T, Toratani N, Yokota C, Moriwaki H, et al. Baseline NIH Stroke Scale score predicting outcome in anterior and posterior circulation strokes. Neurology. 2008;70(24 Pt 2):2371-2377. PMID: 18434640. doi:10.1212/01.wnl.0000304346.14354.0b' },
  { num: 15, text: 'Roberts DM, Yates C, Megarbane B, Winchester JF, Maclaren R, Gosselin S, et al. Recommendations for the role of extracorporeal treatments in the management of acute methanol poisoning: a systematic review and consensus statement. Crit Care Med. 2015;43(2):461-472. PMID: 25493973. doi:10.1097/CCM.0000000000000708' },
  { num: 16, text: 'Park KA, Oh SY, Min JH, Kim BJ, Kim Y. Cause of acquired onset of diplopia due to isolated third, fourth, and sixth cranial nerve palsies in patients aged 20 to 50 years in Korea: a high resolution magnetic resonance imaging study. J Neurol Sci. 2019;407:116546. PMID: 31669731.' },
  { num: 17, text: 'Zorn M, Liekfeld A, Bode-Hofmann M, Gabel-Pfisterer A. Orbital trauma. Klin Monbl Augenheilkd. 2021;238(12):1345-1360. PMID: 34798667.' },
  { num: 18, text: 'U.S. Food and Drug Administration. Lamotrigine (Lamictal) prescribing information. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=003663e5-c0c7-4fc1-a64d-313f2a5b10d2' },
  { num: 19, text: 'Grattan-Smith PJ, Morris JG, Johnston HM, et al. Clinical and neurophysiological features of tick paralysis. Brain. 1997;120(Pt 11):1975-1987. PMID: 9397015.' },
  { num: 20, text: 'Bijlsma MW, Brouwer MC, Kasanmoentalib ES, et al. Community-acquired bacterial meningitis in adults in the Netherlands, 2006-14: a prospective cohort study. Lancet Infect Dis. 2016;16(3):339-347. PMID: 26652862.' },
  { num: 21, text: 'Perry JJ, Stiell IG, Sivilotti ML, et al. Sensitivity of computed tomography performed within six hours of onset of headache for diagnosis of subarachnoid haemorrhage: prospective cohort study. BMJ. 2011;343:d4277. PMID: 21768192.' },
  { num: 22, text: 'National Institute of Diabetes and Digestive and Kidney Diseases. Symptoms and Causes of Diabetes. https://www.niddk.nih.gov/health-information/diabetes/overview/symptoms-causes' },
  { num: 23, text: 'National Institute for Health and Care Excellence. Thyroid disease: assessment and management (NG145). https://www.nice.org.uk/guidance/ng145' },
];
