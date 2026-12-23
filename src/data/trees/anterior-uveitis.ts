import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const ANTERIOR_UVEITIS_CRITICAL_ACTIONS = [
  { text: 'Hypopyon, recent eye surgery or injection, or bacteremia: treat as endophthalmitis until excluded', nodeId: 'uv-dangers' },
  { text: 'No steroid drops until herpes and other infection are excluded by ophthalmology', nodeId: 'uv-treat' },
  { text: 'Test for syphilis when uveitis is recurrent, bilateral, posterior or unexplained', nodeId: 'uv-workup' },
];

export const ANTERIOR_UVEITIS_NODES: DecisionNode[] = [
  // ── Module 1: Recognize ──
  {
    id: 'uv-start',
    type: 'info',
    module: 1,
    title: 'Painful, Light-Sensitive Red Eye',
    body: '**Anterior uveitis (iritis):** deep aching pain, photophobia, blurred vision, redness around the limbus, and a small or irregular pupil.\n\n**Consensual photophobia:** light in the other eye hurts the affected one.\n\n**It is a diagnosis made at the slit lamp,** after the dangerous causes of a red eye are excluded.',
    summary: 'Confirm at the slit lamp after excluding infection, angle closure and trauma.',
    safetyLevel: 'warning',
    citation: [1],
    next: 'uv-dangers',
  },
  {
    id: 'uv-dangers',
    type: 'question',
    module: 1,
    title: 'Is This Something More Dangerous?',
    body: 'Check visual acuity each eye, cornea with fluorescein, anterior chamber and pressure (globe intact only). Take the first answer that applies.',
    summary: 'Exclude infection, glaucoma, corneal disease, trauma and posterior disease first.',
    options: [
      { label: 'Hypopyon, recent eye surgery or injection, or bacteremia or fungemia', next: 'uv-endophthalmitis', urgency: 'critical' },
      { label: 'Dendrite, corneal infiltrate, contact lens ulcer or zoster rash', next: 'uv-cornea', urgency: 'critical' },
      { label: 'High pressure, hazy cornea or mid-dilated pupil', next: 'uv-glaucoma', urgency: 'critical' },
      { label: 'Recent blunt or penetrating trauma', next: 'uv-trauma', urgency: 'urgent' },
      { label: 'Floaters, flashes or vision loss out of proportion', next: 'uv-posterior', urgency: 'urgent' },
      { label: 'None of these', next: 'uv-exam' },
    ],
  },
  {
    id: 'uv-endophthalmitis',
    type: 'result',
    module: 1,
    title: 'Treat as Endophthalmitis',
    body: 'Go to [Endophthalmitis](#/tree/endophthalmitis).',
    recommendation: 'Ophthalmology now. Do not label this iritis and do not give steroid drops.',
    confidence: 'definitive',
    safetyLevel: 'critical',
    summary: 'Ophthalmology now; no steroid drops.',
    citation: [2],
  },
  {
    id: 'uv-cornea',
    type: 'result',
    module: 1,
    title: 'Corneal Disease First',
    body: 'Go to [Acute Keratitis](#/tree/acute-keratitis). Uveitis can accompany herpetic or bacterial keratitis and needs antimicrobial treatment.',
    recommendation: 'Same-day ophthalmology. No steroid drops in the ED.',
    confidence: 'definitive',
    safetyLevel: 'critical',
    summary: 'Treat the cornea; no steroid drops.',
  },
  {
    id: 'uv-glaucoma',
    type: 'result',
    module: 1,
    title: 'Pressure Is High',
    body: 'Go to [Acute Angle-Closure Glaucoma](#/tree/aacg). Uveitis can also raise pressure; ophthalmology sorts the two.',
    recommendation: 'Emergency ophthalmology and pressure lowering.',
    confidence: 'definitive',
    safetyLevel: 'critical',
    summary: 'Lower pressure; emergency ophthalmology.',
  },
  {
    id: 'uv-trauma',
    type: 'result',
    module: 1,
    title: 'After Eye Trauma',
    body: 'Go to [Ocular Trauma](#/tree/ocular-trauma), which covers traumatic iritis. Look for blood in the anterior chamber ([Hyphema](#/tree/hyphema)) and exclude an open globe.',
    recommendation: 'Exclude open globe and hyphema before treating as traumatic iritis.',
    confidence: 'definitive',
    safetyLevel: 'warning',
    summary: 'Exclude open globe and hyphema first.',
  },
  {
    id: 'uv-posterior',
    type: 'result',
    module: 1,
    title: 'Inflammation Behind the Lens',
    body: 'Intermediate, posterior and panuveitis involve the vitreous, retina or choroid. [1] Consider retinal detachment ([Retinal Detachment](#/tree/retinal-detachment)), endophthalmitis, syphilis, toxoplasmosis and viral retinitis, especially with immunocompromise.',
    recommendation: 'Same-day ophthalmology for a dilated exam. Send syphilis and HIV testing.',
    confidence: 'recommended',
    safetyLevel: 'critical',
    summary: 'Same-day dilated exam.',
    citation: [1, 3],
  },
  // ── Module 2: Examine ──
  {
    id: 'uv-exam',
    type: 'info',
    module: 2,
    title: 'Grade the Anterior Chamber',
    body: 'Use a 1 mm by 1 mm slit beam. [1]\n\n| Cell grade | Cells in the field |\n|---|---|\n| 0 | <1 |\n| 0.5+ | 1–5 |\n| 1+ | 6–15 |\n| 2+ | 16–25 |\n| 3+ | 26–50 |\n| 4+ | >50 |\n\n| Flare grade | Appearance |\n|---|---|\n| 0 | None |\n| 1+ | Faint |\n| 2+ | Moderate, iris and lens details clear |\n| 3+ | Marked, iris and lens details hazy |\n| 4+ | Intense, fibrin |\n\nAlso record pressure, keratic precipitates and posterior synechiae.',
    summary: 'Record cell grade, flare and pressure.',
    citation: [1],
    next: 'uv-cause',
  },
  {
    id: 'uv-cause',
    type: 'question',
    module: 2,
    title: 'Does It Need a Workup for a Cause?',
    body: 'Ask about prior episodes, both eyes, back or joint pain, psoriasis, bowel symptoms, genital or skin lesions, cough, immune status and new drugs (bisphosphonate infusion can trigger it). [4]',
    summary: 'Recurrent, bilateral, severe or systemic features need testing.',
    citation: [4],
    options: [
      { label: 'First episode, one eye, mild, no systemic features', next: 'uv-treat' },
      { label: 'Recurrent, bilateral, severe, chronic or a child', next: 'uv-workup', urgency: 'urgent' },
      { label: 'Back or joint pain, psoriasis or bowel symptoms', next: 'uv-workup' },
    ],
  },
  // ── Module 3: Workup ──
  {
    id: 'uv-workup',
    type: 'info',
    module: 3,
    title: 'Testing for a Cause',
    body: '**Send, guided by history:**\n• Syphilis serology (treponemal and nontreponemal) and HIV\n• HLA-B27\n• Chest radiograph for sarcoidosis and tuberculosis\n• Urinalysis and creatinine before systemic therapy\n\n**Positive syphilis serology with ocular findings** is treated as neurosyphilis, even with normal CSF. [3] See [Neurosyphilis](#/tree/neurosyphilis).\n\n**Spondyloarthritis:** about 40% of patients with unexplained acute anterior uveitis had it undiagnosed. Refer to rheumatology with back pain, joint pain or psoriasis. [5]',
    summary: 'Syphilis, HIV, HLA-B27, chest film; refer back or joint symptoms.',
    citation: [3, 5],
    next: 'uv-treat',
  },
  // ── Module 4: Treat ──
  {
    id: 'uv-treat',
    type: 'result',
    module: 4,
    title: 'ED Treatment and Follow-up',
    body: '**Cycloplegic** for pain and to prevent synechiae: [cyclopentolate](#/drug/cyclopentolate/traumatic iritis) is one choice. Avoid if the anterior chamber is shallow.\n\n**Steroid drops** are the main treatment, but ophthalmology starts them: they can worsen herpetic or bacterial infection and raise pressure.\n\n**Return for:** worse vision, more pain, new floaters or flashes, nausea with eye pain.',
    recommendation: 'Discharge with a cycloplegic and prompt ophthalmology follow-up, same day if severe, pressure is raised, vision is reduced or the diagnosis is uncertain.',
    confidence: 'recommended',
    summary: 'Cycloplegic and ophthalmology follow-up; steroids are ophthalmology’s.',
    citation: [2, 4],
  },
];

export const ANTERIOR_UVEITIS_NODE_COUNT = ANTERIOR_UVEITIS_NODES.length;

export const ANTERIOR_UVEITIS_MODULE_LABELS = ['Recognize', 'Examine', 'Workup', 'Treat'];

export const ANTERIOR_UVEITIS_CITATIONS: Citation[] = [
  { num: 1, text: 'Jabs DA, Nussenblatt RB, Rosenbaum JT; SUN Working Group. Standardization of uveitis nomenclature for reporting clinical data. Results of the First International Workshop. Am J Ophthalmol. 2005;140(3):509-516. PMID: 16196117. https://pmc.ncbi.nlm.nih.gov/articles/PMC8935739/' },
  { num: 2, text: 'Durand ML. Bacterial and Fungal Endophthalmitis. Clin Microbiol Rev. 2017;30(3):597-613. PMID: 28356323. https://pmc.ncbi.nlm.nih.gov/articles/PMC5475221/' },
  { num: 3, text: 'Centers for Disease Control and Prevention. STI Treatment Guidelines 2021: Neurosyphilis, Ocular Syphilis, and Otosyphilis. https://www.cdc.gov/std/treatment-guidelines/neurosyphilis.htm' },
  { num: 4, text: 'Chao YJ, Hung JH, Lin CP, et al. Diagnosis, Treatment, and Prevention of Noninfectious Acute Anterior Uveitis with or without Human Leukocyte Antigen B27 in Adults: Expert Consensus in Taiwan. Ocul Immunol Inflamm. 2024;32(2):226-233. PMID: 36701640.' },
  { num: 5, text: 'Haroon M, O’Rourke M, Ramasamy P, Murphy CC, FitzGerald O. A novel evidence-based detection of undiagnosed spondyloarthritis in patients presenting with acute anterior uveitis: the DUET (Dublin Uveitis Evaluation Tool). Ann Rheum Dis. 2015;74(11):1990-1995. PMID: 24928841.' },
];
