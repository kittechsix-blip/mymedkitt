import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const RETINAL_DETACHMENT_CRITICAL_ACTIONS = [
  { text: 'Possible open globe: rigid shield and no ocular ultrasound or pressure', nodeId: 'rd-globe' },
  { text: 'Curtain or field loss with good central vision: retina surgeon now', nodeId: 'rd-macula-on' },
  { text: 'Vitreous hemorrhage that hides the retina is a detachment until excluded', nodeId: 'rd-vh' },
  { text: 'A negative ED ultrasound does not exclude a tear or detachment', nodeId: 'rd-us' },
];

export const RETINAL_DETACHMENT_NODES: DecisionNode[] = [
  // ── Module 1: Triage ──
  {
    id: 'rd-start',
    type: 'info',
    module: 1,
    title: 'Flashes, Floaters or a Curtain',
    body: '[Retinal Detachment Steps Summary](#/info/retinal-detachment-steps)\n\n**Painless new flashes, floaters, a curtain or field loss need a same-day retina exam.** [2]\n\n**Check before anything else:**\n• Visual acuity, each eye\n• Confrontation fields\n• Relative afferent pupillary defect\n\n**Ask:** trauma, high myopia, prior eye surgery or injection, prior detachment, family history. [1]\n\nSudden loss without flashes or floaters: think [Central Retinal Artery Occlusion](#/tree/crao) or [Stroke](#/tree/stroke). Sort it in [Monocular Vision Loss](#/tree/monocular-vision-loss-hub).',
    summary: 'New flashes, floaters or curtain: acuity, fields, pupils, then same-day retina exam.',
    safetyLevel: 'critical',
    citation: [1, 2],
    next: 'rd-globe',
  },
  {
    id: 'rd-globe',
    type: 'question',
    module: 1,
    title: 'Trauma With a Possible Open Globe?',
    body: 'Peaked pupil, laceration, prolapsed tissue, flat anterior chamber or a high-velocity fragment. If any is possible, do not press on the eye and do not scan it.',
    summary: 'Exclude open globe before ultrasound or pressure.',
    options: [
      { label: 'Yes, open globe possible', next: 'rd-globe-result', urgency: 'critical' },
      { label: 'No', next: 'rd-symptoms' },
    ],
  },
  {
    id: 'rd-globe-result',
    type: 'result',
    module: 1,
    title: 'Possible Open Globe',
    body: 'Follow [Globe Rupture](#/tree/globe-rupture). Vision symptoms after penetrating injury may include detachment, but that is for the surgeon to find.',
    recommendation: 'Rigid shield, no tonometry, no ultrasound, nothing to eat or drink, CT orbits and emergency ophthalmology.',
    confidence: 'definitive',
    safetyLevel: 'critical',
    summary: 'Shield, no pressure, emergency ophthalmology.',
  },
  // ── Module 2: History and exam ──
  {
    id: 'rd-symptoms',
    type: 'question',
    module: 2,
    title: 'What Does the Patient See?',
    body: '**Curtain or field loss:** detachment until proven otherwise.\n**Flashes and floaters:** most often posterior vitreous detachment, but a retinal tear must be found. [2]\n**Sudden haze or shower of dots:** vitreous hemorrhage.',
    summary: 'Curtain, flashes and floaters, or sudden haze?',
    citation: [2],
    options: [
      { label: 'Curtain, shadow or field loss', next: 'rd-macula', urgency: 'critical' },
      { label: 'Flashes or floaters, no field loss', next: 'rd-tear-risk', urgency: 'urgent' },
      { label: 'Sudden haze, dense floaters or poor view of the retina', next: 'rd-vh', urgency: 'urgent' },
    ],
  },
  {
    id: 'rd-macula',
    type: 'question',
    module: 2,
    title: 'Is Central Vision Still Good?',
    body: 'Good central acuity suggests the macula is still attached. That eye has the most to lose, so it is the most urgent.\n\nPoor central acuity suggests the macula has detached. It still needs the retina surgeon the same day.\n\nYou can add a bedside [ocular ultrasound](#/node/rd-us) without delaying the call.',
    summary: 'Good central vision with a curtain is the most urgent case.',
    options: [
      { label: 'Central vision good', description: 'Macula likely attached', next: 'rd-macula-on', urgency: 'critical' },
      { label: 'Central vision reduced or lost', description: 'Macula likely detached', next: 'rd-macula-off', urgency: 'urgent' },
    ],
  },
  {
    id: 'rd-tear-risk',
    type: 'result',
    module: 2,
    title: 'Flashes and Floaters: Risk of Retinal Tear',
    body: 'Among referred patients with acute floaters or flashes from vitreous detachment, 14% had a retinal tear. [2]\n\n| Finding | What it means |\n|---|---|\n| Reduced vision | Strongest symptom for a tear (LR 5.0) |\n| Vitreous hemorrhage on slit lamp | Strongly raises risk (LR 10) |\n| Vitreous pigment absent | Lowers risk (LR 0.23) |\n| 10 or more new floaters after a normal first exam | Raises risk sharply |\n\nOf patients first diagnosed as uncomplicated vitreous detachment, 3.4% had a tear within 6 weeks. [2]\n\nNo tear found: [return advice and recheck intervals](#/node/rd-followup).',
    recommendation: 'Same-day ophthalmology for a dilated peripheral retina exam. A normal undilated ED exam does not exclude a tear.',
    confidence: 'definitive',
    safetyLevel: 'warning',
    summary: 'Same-day dilated retina exam; 14% have a tear.',
    citation: [2],
    calculatorLinks: [{ id: 'ocular-pocus', label: 'Ocular POCUS', kind: 'tree' }],
  },
  // ── Module 3: Ultrasound ──
  {
    id: 'rd-us',
    type: 'info',
    module: 3,
    title: 'Bedside Ocular Ultrasound',
    body: 'Only when the globe is intact. Full technique in [Ocular POCUS](#/tree/ocular-pocus).\n\n| Finding | Appearance |\n|---|---|\n| Retinal detachment | Thick membrane tethered at the optic disc |\n| Vitreous detachment | Thin membrane that keeps swirling after the eye stops |\n| Vitreous hemorrhage | Moving echoes within the vitreous |\n\nPooled sensitivity 94.2% and specificity 96.3% for detachment. [3] In a study of emergency physicians with mixed experience, sensitivity was 75%. [4] **A negative scan does not exclude it.**',
    summary: 'Ultrasound helps rule in; a negative scan does not rule out.',
    citation: [3, 4],
    next: 'rd-symptoms',
  },
  // ── Module 4: Act ──
  {
    id: 'rd-macula-on',
    type: 'result',
    module: 4,
    title: 'Detachment With Macula Attached',
    body: 'Central vision can still be saved. Keep the patient at rest and do not let this wait for a clinic slot.\n\nPositioning and patching are the surgeon’s call.',
    recommendation: 'Call the retina surgeon now. Transfer if none is available. The surgeon sets the timing of repair.',
    confidence: 'recommended',
    safetyLevel: 'critical',
    summary: 'Retina surgeon now; do not defer to clinic.',
    citation: [5],
  },
  {
    id: 'rd-macula-off',
    type: 'result',
    module: 4,
    title: 'Detachment With Macula Off',
    body: 'Central vision is already involved. Repair is still time-sensitive: outcomes worsen the longer the macula is detached. [5]\n\nIf the loss was sudden and painless with a normal ultrasound, reconsider [Central Retinal Artery Occlusion](#/tree/crao).',
    recommendation: 'Same-day discussion with the retina surgeon, who sets the timing of repair.',
    confidence: 'recommended',
    safetyLevel: 'warning',
    summary: 'Same-day retina discussion.',
    citation: [5],
  },
  {
    id: 'rd-vh',
    type: 'result',
    module: 4,
    title: 'Vitreous Hemorrhage',
    body: '**If the retina cannot be seen, assume a tear or detachment until B-scan or a retina exam shows otherwise.** [1]\n\n**Causes:** proliferative diabetic retinopathy, retinal tear, vitreous detachment, vein occlusion, macular degeneration, trauma. Subarachnoid hemorrhage with vision loss can bleed into the eye.\n\n**Check:** glucose, blood pressure, CBC and coagulation if on anticoagulants or bleeding elsewhere. Do not stop anticoagulation for the eye alone without discussing the indication.\n\nFor trauma see [Ocular Trauma](#/tree/ocular-trauma).',
    recommendation: 'Same-day ophthalmology. B-scan for any obscured retina. Discharge only once ophthalmology has addressed the retina and arranged close follow-up.',
    confidence: 'recommended',
    safetyLevel: 'warning',
    summary: 'Hidden retina means detachment until excluded; same-day ophthalmology.',
    citation: [1, 2],
  },
  // ── Module 5: Follow-up ──
  {
    id: 'rd-followup',
    type: 'info',
    module: 5,
    title: 'After Ophthalmology Finds No Tear',
    body: '**Follow-up intervals from the American Academy of Ophthalmology:** [1]\n\n| Finding | Recheck |\n|---|---|\n| Symptomatic vitreous detachment, no break or high-risk feature | 4–6 weeks |\n| No break but some vitreous or retinal hemorrhage | 1–2 weeks |\n| Vitreous hemorrhage | Weekly until resolved |\n\n**Return the same day for:** more floaters, new flashes, a curtain or field loss, or worse vision. [1]',
    summary: 'Return the same day for more floaters, new flashes, curtain or worse vision.',
    citation: [1],
  },
];

export const RETINAL_DETACHMENT_NODE_COUNT = RETINAL_DETACHMENT_NODES.length;

export const RETINAL_DETACHMENT_MODULE_LABELS = ['Triage', 'History & Exam', 'Ultrasound', 'Act', 'Follow-up'];

export const RETINAL_DETACHMENT_CITATIONS: Citation[] = [
  { num: 1, text: 'American Academy of Ophthalmology. Summary Benchmarks for Preferred Practice Pattern Guidelines, 2024: Posterior Vitreous Detachment, Retinal Breaks and Lattice Degeneration. https://www.aao.org/Assets/6adc45e7-6709-4075-a6e9-cd8c350929c9/638748982174000000/ppp-summary-benchmarks-24-full-set-p' },
  { num: 2, text: 'Hollands H, Johnson D, Brox AC, Almeida D, Simel DL, Sharma S. Acute-onset floaters and flashes: is this patient at risk for retinal detachment? JAMA. 2009;302(20):2243-2249. PMID: 19934426.' },
  { num: 3, text: 'Gottlieb M, Holladay D, Peksa GD. Point-of-Care Ocular Ultrasound for the Diagnosis of Retinal Detachment: A Systematic Review and Meta-Analysis. Acad Emerg Med. 2019;26(8):931-939. PMID: 30636351.' },
  { num: 4, text: 'Kim DJ, Francispragasam M, Docherty G, et al. Test Characteristics of Point-of-care Ultrasound for the Diagnosis of Retinal Detachment in the Emergency Department. Acad Emerg Med. 2019;26(1):16-22. PMID: 29774966.' },
  { num: 5, text: 'Kikushima W, Imai A, Miyahara T, Kurokawa T, Murata T. Urgent Vitrectomy/Phacovitrectomy for Bullous Macula-Off Retinal Detachment: Implications for Optimal Timing of Surgery. Asia Pac J Ophthalmol. 2014;3(1):36-40. PMID: 26107306.' },
];
