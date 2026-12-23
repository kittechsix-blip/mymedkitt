import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const HYPHEMA_CRITICAL_ACTIONS = [
  { text: 'Exclude an open globe before pressing on, measuring or scanning the eye', nodeId: 'hy-globe' },
  { text: 'Establish sickle cell status before acetazolamide or mannitol', nodeId: 'hy-sickle' },
  { text: 'Sickle disease or trait: no carbonic anhydrase inhibitor or hyperosmotic agent', nodeId: 'hy-iop-sickle' },
  { text: 'Rigid shield, head elevated, no aspirin or NSAIDs', nodeId: 'hy-care' },
];

export const HYPHEMA_NODES: DecisionNode[] = [
  // ── Module 1: Triage ──
  {
    id: 'hy-start',
    type: 'info',
    module: 1,
    title: 'Blood in the Anterior Chamber',
    body: '**Shield the eye, sit the patient up, and look for the worse injury.**\n\nAsk: mechanism, high-velocity fragment, anticoagulant or antiplatelet use, bleeding disorder, sickle cell disease or trait.\n\nNo trauma: consider anticoagulation, blood dyscrasia, leukemia, iris neovascularization, herpes zoster, prior eye surgery and, in a child, abuse. [1]',
    summary: 'Shield, sit up, exclude open globe, ask about sickle and anticoagulants.',
    safetyLevel: 'critical',
    citation: [1],
    next: 'hy-globe',
  },
  {
    id: 'hy-globe',
    type: 'question',
    module: 1,
    title: 'Possible Open Globe?',
    body: 'Peaked pupil, laceration, prolapsed tissue, 360° subconjunctival hemorrhage, flat or very deep chamber, or a high-velocity fragment.',
    summary: 'Decide before pressure, tonometry or ultrasound.',
    options: [
      { label: 'Yes or unsure', next: 'hy-open', urgency: 'critical' },
      { label: 'No', next: 'hy-grade' },
    ],
  },
  {
    id: 'hy-open',
    type: 'result',
    module: 1,
    title: 'Treat as Open Globe',
    body: 'Follow [Globe Rupture](#/tree/globe-rupture).',
    recommendation: 'Rigid shield, no drops, no tonometry, no ultrasound, nothing to eat or drink, antiemetic, CT orbits and emergency ophthalmology.',
    confidence: 'definitive',
    safetyLevel: 'critical',
    summary: 'Shield and emergency ophthalmology.',
  },
  // ── Module 2: Assess ──
  {
    id: 'hy-grade',
    type: 'info',
    module: 2,
    title: 'Grade and Examine',
    body: 'Grade with the [hyphema calculator](#/calculator/hyphema-calc) and record the height in millimetres with the patient upright. [2]\n\n**Record:** acuity each eye, pupils, pressure (globe intact), cornea for blood staining.\n\n**Look for the rest of the injury:** retinal tear or detachment, vitreous hemorrhage, commotio, lens injury, orbital fracture. [2] See [Retinal Detachment](#/tree/retinal-detachment) and [Ocular Trauma](#/tree/ocular-trauma).\n\nA small hyphema can still cause a dangerous pressure rise in sickle cell trait or disease. [2]',
    summary: 'Grade it, measure pressure, look for posterior injury.',
    citation: [2],
    next: 'hy-sickle',
  },
  {
    id: 'hy-sickle',
    type: 'question',
    module: 2,
    title: 'Sickle Cell Disease or Trait?',
    body: 'Screen Black [2], Mediterranean, Middle Eastern and Indian patients whose status is unknown. Confirm with hemoglobin electrophoresis.\n\nSickled cells clear poorly from the eye, and patients with trait often need procedures to control pressure. [3]',
    summary: 'Know sickle status before pressure drugs.',
    citation: [2, 3],
    options: [
      { label: 'Positive, or at risk and result not back', next: 'hy-iop-sickle', urgency: 'critical' },
      { label: 'Negative or not at risk', next: 'hy-iop-standard' },
    ],
  },
  // ── Module 3: Pressure ──
  {
    id: 'hy-iop-sickle',
    type: 'info',
    module: 3,
    title: 'Pressure Control With Sickle Cell',
    body: '**Topical first:** a beta blocker and an alpha agonist, if no contraindication. [2]\n\n**Avoid:**\n• Carbonic anhydrase inhibitors, including acetazolamide: they make the aqueous more acidic and increase sickling [2,4]\n• Mannitol and other hyperosmotic agents [1]\n• Hypoxia and acidosis\n\n**Pressure still high:** ophthalmology now. Surgery is considered much earlier than in other patients; thresholds are in [Hyphema Management](#/info/oct-hyphema-management).',
    summary: 'No acetazolamide or mannitol; topical drops and early ophthalmology.',
    safetyLevel: 'critical',
    citation: [1, 2, 4],
    next: 'hy-care',
  },
  {
    id: 'hy-iop-standard',
    type: 'info',
    module: 3,
    title: 'Pressure Control',
    body: '**Topical first:** a beta blocker and an alpha agonist. [2]\n\n**Still high:** with ophthalmology, add a systemic carbonic anhydrase inhibitor such as [acetazolamide](#/drug/acetazolamide/angle closure) or a hyperosmotic agent. [2]\n\n**Surgery** is considered for corneal blood staining, pressure uncontrolled despite maximum therapy, a large persistent clot or continued bleeding. [1,2] Thresholds are in [Hyphema Management](#/info/oct-hyphema-management).',
    summary: 'Drops first; acetazolamide or hyperosmotics with ophthalmology.',
    citation: [1, 2],
    next: 'hy-care',
  },
  // ── Module 4: Care and disposition ──
  {
    id: 'hy-care',
    type: 'info',
    module: 4,
    title: 'Prevent Rebleeding',
    body: '**Rigid shield (no patch pressure), head of bed elevated, quiet activity, no aspirin or NSAIDs.** [1,2]\n\nDiscuss any anticoagulant with its prescriber; see [Anticoagulant Reversal](#/tree/anticoag-reversal) if the bleeding is uncontrolled.\n\n**Cycloplegic and topical steroid** are commonly used; start with ophthalmology. [2]\n\n**Rebleeding** usually occurs within the first 5 days and is usually larger than the first bleed. [2] Reported rates range from 0% to 38%. [1]\n\n**Antifibrinolytics** (tranexamic or aminocaproic acid) reduce rebleeding but have not improved final vision. [5] Not routine; ophthalmology decides.',
    summary: 'Shield, head up, no NSAIDs; rebleeds cluster in the first 5 days.',
    safetyLevel: 'warning',
    citation: [1, 2, 5],
    next: 'hy-dispo',
  },
  {
    id: 'hy-dispo',
    type: 'question',
    module: 4,
    title: 'Home or Admit?',
    body: 'Close follow-up of acuity, pressure and the clot is required either way. [1,2]',
    summary: 'Admit or observe the high-risk patient.',
    citation: [1, 2],
    options: [
      { label: 'Sickle cell, bleeding disorder, anticoagulated, large hyphema, high pressure, other severe injury, child, or unreliable follow-up', next: 'hy-admit', urgency: 'urgent' },
      { label: 'Small, pressure normal, no risk factor, reliable', next: 'hy-home' },
    ],
  },
  {
    id: 'hy-admit',
    type: 'result',
    module: 4,
    title: 'Admit or Observe',
    body: 'Daily ophthalmology checks of acuity, pressure, clot height and cornea. A child with vision blocked by blood is at risk of amblyopia. [2]',
    recommendation: 'Admit or observe with ophthalmology. Assess a child for abuse when the story does not fit.',
    confidence: 'recommended',
    safetyLevel: 'warning',
    summary: 'Admit with daily ophthalmology checks.',
    citation: [1, 2],
  },
  {
    id: 'hy-home',
    type: 'result',
    module: 4,
    title: 'Discharge With Close Follow-up',
    body: '**Instructions:** wear the shield, sleep with the head raised, no strenuous activity, no eye rubbing, no aspirin or NSAIDs.\n\n**Return at once for:** worse vision, more blood, increasing pain, nausea or vomiting. [2]',
    recommendation: 'Discharge after speaking with ophthalmology, with a recheck the next day.',
    confidence: 'recommended',
    summary: 'Home with shield and next-day ophthalmology recheck.',
    citation: [1, 2],
  },
];

export const HYPHEMA_NODE_COUNT = HYPHEMA_NODES.length;

export const HYPHEMA_MODULE_LABELS = ['Triage', 'Assess', 'Pressure', 'Care & Disposition'];

export const HYPHEMA_CITATIONS: Citation[] = [
  { num: 1, text: 'Walton W, Von Hagen S, Grigorian R, Zarbin M. Management of traumatic hyphema. Surv Ophthalmol. 2002;47(4):297-334. PMID: 12161209.' },
  { num: 2, text: 'Schmuter G, Armstrong GW, Justin GA. 5 Pearls for Managing Hyphema. American Academy of Ophthalmology, 2024. https://www.aao.org/young-ophthalmologists/yo-info/article/yo-need-to-know-5-pearls-managing-hyphema' },
  { num: 3, text: 'Mir T, Iftikhar M, Seidel N, Trang M, Goldberg MF, Woreta FA. Clinical Characteristics and Outcomes of Hyphema in Patients with Sickle Cell Trait: 10-Year Experience at the Wilmer Eye Institute. Clin Ophthalmol. 2020;14:4165-4172. PMID: 33293789.' },
  { num: 4, text: 'Goldberg MF. Sickled erythrocytes, hyphema, and secondary glaucoma: V. The effect of vitamin C on erythrocyte sickling in aqueous humor. Ophthalmic Surg. 1979;10(4):70-77. PMID: 460817.' },
  { num: 5, text: 'Woreta FA, Lindsley KB, Gharaibeh A, et al. Medical interventions for traumatic hyphema. Cochrane Database Syst Rev. 2023;3:CD005431. PMID: 36912744. https://pmc.ncbi.nlm.nih.gov/articles/PMC10010597/' },
];
