import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

/**
 * TESTICULAR TORSION (26 nodes / 5 modules / 10 citations)
 *
 * Module 1: Suspicion & TWIST risk stratification
 * Module 2: Imaging vs OR pathway
 * Module 3: Manual detorsion
 * Module 4: Pediatric / neonatal special pathways
 * Module 5: Atypical presentations & disposition
 */
export const TESTICULAR_TORSION_NODES: DecisionNode[] = [
  // =========================================================
  // MODULE 1 — Suspicion + TWIST
  // =========================================================
  {
    id: 'tt-start',
    type: 'question',
    module: 1,
    title: 'Acute scrotal pain — could this be testicular torsion?',
    body: 'Surgical detorsion within **6 hours of pain onset** preserves >90% testicular salvage. Survival is still ~79% at 7–12 hours, ~43% at 19–24 hours and ~24% at 25–48 hours, so late presenters still need emergent urology. **Time is testicle.**[1]\n\nFirst question: how long has the pain been there?',
    citation: [1],
    options: [
      { label: 'Acute (<24h), severe, sudden onset', next: 'tt-twist' },
      { label: 'Subacute, gradual, moderate', next: 'tt-atypical-entry' },
      { label: 'Pediatric / neonatal patient', next: 'tt-peds-entry' },
    ],
    skippable: false,
    safetyLevel: 'critical',
  },
  {
    id: 'tt-twist',
    type: 'question',
    module: 1,
    title: 'TWIST score — risk stratify before imaging',
    body: 'The TWIST (Testicular Workup for Ischemia and Suspected Torsion) score uses 5 findings to stratify torsion risk:[2]\n\n- Hard testis (2)\n- Swelling (2)\n- Nausea/vomiting (1)\n- Absent cremasteric reflex (1)\n- High-riding testis (1)\n\nTotal score → low (0–2), intermediate (3–4), high (5–7).\n\nUse the [TWIST Score calculator](#/calculator/tt-twist-score) to score this patient.',
    citation: [2],
    options: [
      { label: 'High risk (5–7)', next: 'tt-high-risk' },
      { label: 'Intermediate (3–4)', next: 'tt-intermediate-risk' },
      { label: 'Low risk (0–2)', next: 'tt-low-risk' },
    ],
    skippable: false,
    safetyLevel: 'critical',
  },
  {
    id: 'tt-high-risk',
    type: 'info',
    module: 1,
    title: 'High TWIST → straight to OR',
    body: '**TWIST 5–7: torsion confirmed in ~87% of high-risk children in pooled prospective studies (100% in the original derivation cohort).** Pediatric urology / urology consult NOW. [Imaging delays salvage](#/info/tt-imaging-delay) — do not wait for ultrasound if the surgeon is willing to operate on clinical findings.[2,3]\n\nWhile arranging OR:\n- IV access, NPO\n- Pain control: opioid (e.g. [morphine](#/drug/morphine/torsion-pain) 0.1 mg/kg IV)\n- Antiemetic\n- Consent / labs / type & screen per surgeon\n- **Manual detorsion** while waiting — see Module 3',
    citation: [2,3],
    next: 'tt-manual-decision',
    safetyLevel: 'critical',
  },
  {
    id: 'tt-intermediate-risk',
    type: 'info',
    module: 1,
    title: 'Intermediate TWIST → Doppler ultrasound',
    body: '**TWIST 3–4 is the imaging zone.** Order STAT Doppler ultrasound and call urology in parallel. Do not let imaging delay surgical consult.[2]\n\nBedside POCUS by ED-trained sonographer can reduce time to diagnosis by ~30 minutes versus radiology US.[4]',
    citation: [2,4],
    next: 'tt-imaging',
    safetyLevel: 'critical',
  },
  {
    id: 'tt-low-risk',
    type: 'info',
    module: 1,
    title: 'Low TWIST → torsion unlikely, find alternative',
    body: '**TWIST 0–2 has NPV ~96%.**[2] Consider epididymitis, orchitis, torsed appendix testis (blue dot sign), Henoch-Schönlein purpura, hernia, hydrocele, Fournier gangrene.\n\n**Caveat:** Low TWIST does NOT exclude torsion in classic clinical scenarios (sudden severe pain, vomiting, high-riding testis on a cooperative exam). When in doubt, get imaging.',
    citation: [2],
    next: 'tt-imaging',
    safetyLevel: 'warning',
  },

  // =========================================================
  // MODULE 2 — Imaging vs OR pathway
  // =========================================================
  {
    id: 'tt-imaging',
    type: 'question',
    module: 2,
    title: 'Doppler ultrasound results',
    body: 'Color Doppler ultrasound is the imaging modality of choice, but it cannot rule torsion out (sens 94%, spec 96% in the cited ED series; reported sensitivity ranges 63.6–100%).[5] **Persistent arterial flow does not exclude torsion:** in a series of 208 boys with surgically proven torsion, 24% had normal or increased flow.\n\nLook for:\n- **Whirlpool sign** of spermatic cord (pathognomonic)\n- Absent or markedly reduced intratesticular flow\n- Heterogeneous testicular parenchyma (later finding)\n- Reactive hydrocele',
    citation: [5],
    options: [
      { label: 'Absent flow / whirlpool sign', next: 'tt-confirmed' },
      { label: 'Decreased flow / equivocal', next: 'tt-equivocal' },
      { label: 'Normal flow, alternative dx visible', next: 'tt-alternative-dx' },
    ],
    skippable: false,
    safetyLevel: 'critical',
  },
  {
    id: 'tt-confirmed',
    type: 'info',
    module: 2,
    title: 'Torsion confirmed → OR',
    body: 'Page urology immediately, OR-bound. Continue analgesia. NPO confirmed. Consent process per surgeon.\n\n**Manual detorsion** can buy time if OR delay is anticipated — see Module 3. Document time of pain onset, time of presentation, time of imaging, and time of surgical contact in the chart — this is a high-litigation diagnosis.',
    citation: [1,3],
    next: 'tt-manual-decision',
    safetyLevel: 'critical',
  },
  {
    id: 'tt-equivocal',
    type: 'info',
    module: 2,
    title: 'Equivocal imaging → surgical exploration',
    body: '**Equivocal Doppler in a clinically suspicious patient is a surgical indication, not a discharge criterion.** False-negative US occurs in spontaneous detorsion, partial torsion, and torsion of an appendix.[5,6]\n\nCall urology, plan exploration. Can repeat imaging only if surgeon explicitly requests it.',
    citation: [5,6],
    next: 'tt-manual-decision',
    safetyLevel: 'critical',
  },
  {
    id: 'tt-alternative-dx',
    type: 'info',
    module: 2,
    title: 'Alternative diagnosis identified',
    body: 'Common alternatives:\n- **Epididymitis**: increased flow, gradual onset, dysuria, +cremasteric → [STI consult: epididymitis regimens](#/tree/sti-comprehensive/node/sti-epididymitis) for antibiotics (CDC 2021: ceftriaxone 500 mg IM once PLUS doxycycline 100 mg PO BID x 10 days when gonorrhea/chlamydia likely; levofloxacin 500 mg PO daily x 10 days when enteric organisms only). Adolescent/adult regimens; a prepubertal child needs urine culture and pediatric urology input instead\n- **Torsed appendix testis** — focal upper-pole tenderness, blue dot sign, supportive\n- **Orchitis** — viral (mumps), bacterial spread\n- **Fournier gangrene** — perineum erythema, crepitus, systemic toxicity → emergent surgical consult, broad antibiotics, debridement\n- **Incarcerated hernia** — bowel content in scrotum, palpable inguinal mass\n\nDocument the alternative dx and treatment plan. Discuss return precautions for new severe pain.',
    citation: [6],
    recommendation: 'Treat the alternative diagnosis and arrange follow-up.',
    confidence: 'recommended',
    safetyLevel: 'warning',
  },

  // =========================================================
  // MODULE 3 — Manual Detorsion
  // =========================================================
  {
    id: 'tt-manual-decision',
    type: 'question',
    module: 3,
    title: 'Attempt manual detorsion?',
    body: 'Manual detorsion is a temporizing maneuver. **It does not replace surgical exploration** — even successful detorsion still requires bilateral orchidopexy.[3]\n\n**Indications:** confirmed or strongly suspected torsion with delayed OR access (>30 min), patient cooperative.\n\n**Contraindications:** patient unwilling, severe agitation/non-cooperation, surgeon already in OR or arriving in <15 min.',
    citation: [3],
    options: [
      { label: 'Yes — attempt manual detorsion', next: 'tt-manual-technique' },
      { label: 'No — proceed straight to OR', next: 'tt-or-handoff' },
    ],
    skippable: true,
    safetyLevel: 'warning',
  },
  {
    id: 'tt-manual-technique',
    type: 'info',
    module: 3,
    title: 'Open Book technique',
    body: '**Standard "open book" maneuver — patient supine, examiner at the foot of the bed:**\n\n1. Adequate analgesia (opioid + spermatic cord block with 1% [lidocaine](#/drug/lidocaine/spermatic-cord-block) at the external ring: ~10 mL in adults and adult-sized adolescents; in children dose by weight, max 4.5 mg/kg of plain lidocaine = 0.45 mL/kg of 1%, never more than 10 mL).\n2. Visualize as if reading a book — testicles are the pages.\n3. Rotate the affected testicle **outward (laterally)** from the midline. Right testis → counterclockwise from your view; left testis → clockwise.\n4. May require 1–3 full 360° rotations (torsion can be 360–720°).\n5. **Endpoint:** sudden pain relief, testicle drops to a lower / more horizontal position, return of Doppler flow.\n6. **If pain worsens:** you may be detorsing in the wrong direction — try the opposite.\n\n[Detailed Open Book diagram](#/info/tt-open-book)',
    citation: [3],
    next: 'tt-manual-result',
    safetyLevel: 'warning',
  },
  {
    id: 'tt-manual-result',
    type: 'question',
    module: 3,
    title: 'Detorsion outcome',
    body: 'Did the maneuver work?',
    citation: [3],
    options: [
      { label: 'Pain relieved, flow returned', next: 'tt-manual-success' },
      { label: 'No improvement', next: 'tt-or-handoff' },
      { label: 'Pain worse', next: 'tt-manual-reverse' },
    ],
    skippable: false,
    safetyLevel: 'warning',
  },
  {
    id: 'tt-manual-success',
    type: 'info',
    module: 3,
    title: 'Successful detorsion — still go to OR',
    body: '**Even with full clinical and Doppler resolution, the patient still needs urgent bilateral orchidopexy.** In one series, residual torsion was found at surgery in 17 of 53 patients (32%) after manual detorsion (Sessions, J Urol 2003), so apparent success does not prove the cord is fully untwisted.\n\nDocument:\n- Time of detorsion\n- Direction of rotation that worked\n- Number of turns\n- Doppler before/after\n- Pain score before/after\n\nProceed to OR handoff.',
    citation: [3],
    next: 'tt-or-handoff',
    safetyLevel: 'critical',
  },
  {
    id: 'tt-manual-reverse',
    type: 'info',
    module: 3,
    title: 'Pain worsened — try reverse direction',
    body: 'Pain getting worse during the maneuver suggests you twisted the testicle further. **Reverse the direction** (medial rotation) for the same number of turns and reassess.\n\nIf still worse, stop. Move to OR.',
    citation: [3],
    next: 'tt-or-handoff',
    safetyLevel: 'warning',
  },
  {
    id: 'tt-or-handoff',
    type: 'info',
    module: 3,
    title: 'OR handoff checklist',
    body: '- IV access ×2\n- NPO confirmed (time of last PO)\n- Pain controlled\n- Antiemetic given\n- Consent process started\n- Type & screen, basic labs (CBC, BMP) per surgeon\n- Pediatric: parents in room, child-life if available\n- **Documented:** time of pain onset → time of presentation → time of US → time of surgical contact → time to OR\n\nCall surgeon at the door of the OR with vitals and any change.',
    citation: [1,3],
    next: 'tt-followup',
    safetyLevel: 'critical',
  },

  // =========================================================
  // MODULE 4 — Pediatric / Neonatal
  // =========================================================
  {
    id: 'tt-peds-entry',
    type: 'question',
    module: 4,
    title: 'Pediatric or neonatal patient',
    body: 'Age determines pathway:[7,8]\n\n- **Neonate (<30 days):** prenatal/perinatal extravaginal torsion; usually firm, painless mass with discoloration. Salvage is uncommon but not zero: about 9% overall in 268 operated cases, up to 21.7% when surgery was done as an emergency. Explore urgently and fix the contralateral side; bilateral torsion can present with unilateral signs.\n- **Pre-pubertal (1 month – 12 years):** intravaginal torsion, classic presentation may be obscured (kids underreport pain).\n- **Adolescent (12–18 years):** peak incidence; typical presentation.',
    citation: [7,8],
    options: [
      { label: 'Neonate (<30 days)', next: 'tt-neonatal' },
      { label: 'Pre-pubertal child', next: 'tt-prepubertal' },
      { label: 'Adolescent', next: 'tt-twist' },
    ],
    skippable: false,
    safetyLevel: 'critical',
  },
  {
    id: 'tt-neonatal',
    type: 'info',
    module: 4,
    title: 'Neonatal torsion — bilateral exploration',
    body: '**Presentation:** firm, non-tender, discolored hemiscrotum noted at birth or in first 30 days. Often missed at first newborn exam.\n\n**Workup:** scrotal Doppler US to confirm and rule out alternatives (incarcerated inguinal hernia, neonatal hydrocele, tumor).\n\n**Action:** **immediate pediatric urology consult** for bilateral exploration. Even though the affected side is rarely salvageable, contralateral orchidopexy prevents future loss.[7]\n\nHigh medicolegal risk — document exam at birth, time of recognition, and time of surgical contact.',
    citation: [7],
    next: 'tt-followup',
    safetyLevel: 'critical',
  },
  {
    id: 'tt-prepubertal',
    type: 'info',
    module: 4,
    title: 'Pre-pubertal torsion — high index of suspicion',
    body: '**Pediatric red flags:**\n- Sudden onset abdominal pain or vomiting **without** clear scrotal complaint — always check the testes.\n- Presentation often delayed because kids underreport.\n- Cremasteric reflex less reliable in young children.\n\n**Workup:** Doppler US AND parallel pediatric urology consult. Lower threshold for OR than adults.[8]\n\nContinue to TWIST scoring as a framework, but bias toward exploration.',
    citation: [8],
    next: 'tt-twist',
    safetyLevel: 'critical',
  },

  // =========================================================
  // MODULE 5 — Atypical / Disposition
  // =========================================================
  {
    id: 'tt-atypical-entry',
    type: 'question',
    module: 5,
    title: 'Subacute or atypical presentation',
    body: 'Atypical presentations to consider:[6,9]\n\n- **Intermittent torsion / detorsion** — recurrent acute pain that resolves spontaneously within minutes to hours. Surgical fixation indicated.\n- **Torsion of appendix testis** — focal upper-pole tenderness, blue dot sign, supportive care.\n- **Missed / late torsion (>24h)**: salvage is lower but not zero (~24% survive at 25–48 h, ~7% beyond 48 h). Still needs urology exploration; the testis is preserved unless unequivocally necrotic.\n- **Post-traumatic torsion** — torsion can be triggered by trauma; do not assume hematoma.',
    citation: [6,9],
    options: [
      { label: 'Recurrent intermittent pain', next: 'tt-intermittent' },
      { label: 'Late presentation (>24h)', next: 'tt-late' },
      { label: 'Possible appendix torsion', next: 'tt-appendix' },
      { label: 'Post-trauma scrotal pain', next: 'tt-trauma' },
    ],
    skippable: false,
    safetyLevel: 'warning',
  },
  {
    id: 'tt-intermittent',
    type: 'info',
    module: 5,
    title: 'Intermittent torsion-detorsion',
    body: '**Pattern:** episodes of acute scrotal pain that resolve spontaneously within minutes to hours. May have a "bell clapper" deformity.\n\n**Action:** even if the patient is pain-free at presentation, refer urology for elective bilateral orchidopexy. Each episode risks transition to complete torsion.[9]\n\nSafety-net: return immediately for sustained severe pain.',
    citation: [9],
    next: 'tt-followup',
    safetyLevel: 'warning',
  },
  {
    id: 'tt-late',
    type: 'info',
    module: 5,
    title: 'Late torsion (>24h) — orchiectomy likely',
    body: 'After 24h the testicle is rarely salvageable. Doppler usually shows no flow with a heterogeneous, enlarged testis.\n\n**Plan:** still consult urology — necrotic testis is a source of infection and can autoimmunize the contralateral testis ("sympathetic orchitis"). Orchiectomy + contralateral orchidopexy is the standard.[3]\n\nCounsel family on fertility implications and high probability of orchiectomy.',
    citation: [3],
    next: 'tt-followup',
    safetyLevel: 'warning',
  },
  {
    id: 'tt-appendix',
    type: 'info',
    module: 5,
    title: 'Torsion of testicular / epididymal appendix',
    body: '**Findings:** focal upper-pole tenderness, blue dot sign through scrotal skin, normal cremasteric reflex, normal Doppler flow.\n\n**Treatment:** supportive — NSAIDs, scrotal support, ice. Resolves in 5–10 days as the appendix necroses and resorbs.\n\n**Caveat:** if Doppler is at all equivocal or the exam is not classic, treat as torsion until proven otherwise.[6]',
    citation: [6],
    recommendation: 'Supportive care; close follow-up in 24–48h or sooner for worsening.',
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
  {
    id: 'tt-trauma',
    type: 'info',
    module: 5,
    title: 'Post-traumatic scrotal pain',
    body: '**Trauma can trigger torsion.** Do not assume scrotal pain after trauma is just hematoma.\n\nDoppler is essential to evaluate for:\n- Testicular rupture (loss of contour, intratesticular hematoma) — surgical emergency\n- Hematocele\n- Torsion (post-traumatic)\n\nIf Doppler findings unclear or rupture suspected → urology now.[6]',
    citation: [6],
    next: 'tt-or-handoff',
    safetyLevel: 'critical',
  },
  {
    id: 'tt-followup',
    type: 'info',
    module: 5,
    title: 'Disposition and follow-up',
    body: '**OR-bound patients:** admit to surgery; ED disposition complete.\n\n**Discharged patients (alternative dx, intermittent torsion pending elective surgery):**\n- Strict return precautions: any sudden severe pain → return to ED immediately.\n- Urology follow-up within 1–2 weeks for elective fixation if intermittent.\n- Pain control: NSAIDs ± short opioid course if severe.\n- Activity restrictions per urology preference.\n\n**Documentation pearls (high-litigation):**\n- Time of onset to time of evaluation to time of surgeon contact\n- TWIST score (or rationale for bypassing)\n- Doppler interpretation\n- If discharged: explicit return precautions, ability to follow up, parent/patient verbalized understanding',
    citation: [1,10],
    safetyLevel: 'warning',
  },
  {
    id: 'tt-pitfalls',
    type: 'info',
    module: 5,
    title: 'Pitfalls & medicolegal pearls',
    body: '**Top pitfalls in testicular torsion:**\n\n1. **Adolescent with abdominal pain alone** — ALWAYS exam the testes. Torsion frequently presents as periumbilical or LLQ pain.\n2. **Assuming epididymitis in a young patient** — sexual history negative, no dysuria, sudden onset → think torsion.\n3. **Trusting a normal Doppler in a high TWIST patient** — false-negative US is real (spontaneous detorsion, partial torsion). Clinical exam wins.\n4. **Delaying urology consult while waiting for imaging** — call early, image in parallel.\n5. **"Discharged because pain resolved"** — intermittent torsion rebounds. Refer urology before discharge.\n6. **Not documenting times** — torsion is the #1 urological malpractice diagnosis.[10]',
    citation: [10],
    safetyLevel: 'warning',
  },
  {
    id: 'tt-summary',
    type: 'info',
    module: 5,
    title: 'Summary card',
    body: '**Acute scrotal pain — testicular torsion:**\n\n- **Time is testicle:** <6h salvage >90%, <12h ~50%, >24h ~0%.\n- **TWIST 5–7 → OR.** TWIST 3–4 → US. TWIST 0–2 → search alternatives, but clinical concern still wins.\n- **Doppler:** absent flow / whirlpool = torsion. Equivocal in clinically suspicious patient = exploration.\n- **Manual detorsion** = "open book," outward rotation. Even if successful, still needs bilateral orchidopexy.\n- **Neonatal torsion:** salvage near zero, but bilateral exploration prevents future loss.\n- **Document time-stamps obsessively** — high-litigation diagnosis.',
    citation: [1,10],
    skippable: true,
    safetyLevel: 'warning',
  },
];

export const TESTICULAR_TORSION_MODULE_LABELS = [
  'Suspicion & Risk',
  'Imaging Pathway',
  'Manual Detorsion',
  'Pediatric Pathway',
  'Atypical Presentations',
];

export const TESTICULAR_TORSION_CITATIONS: Citation[] = [
  { num: 1, text: 'Mellick LB, Sinex JE, Gibson RW, Mears K. A systematic review of testicular survival times: implications for the timing of presentation in testicular torsion. Pediatr Emerg Care. 2019;35(12):821-825.' },
  { num: 2, text: 'Barbosa JA, Tiseo BC, Barayan GA, et al. Development and initial validation of a scoring system to diagnose testicular torsion in children (TWIST). J Urol. 2013;189(5):1859-1864.' },
  { num: 3, text: 'Sharp VJ, Kieran K, Arlen AM. Testicular torsion: diagnosis, evaluation, and management. Am Fam Physician. 2013;88(12):835-840.' },
  { num: 4, text: 'Blaivas M, Sierzenski P, Lambert M. Emergency evaluation of patients presenting with acute scrotum using bedside ultrasonography. Acad Emerg Med. 2001;8(1):90-93.' },
  { num: 5, text: 'Yagil Y, Naroditsky I, Milhem J, et al. Role of Doppler ultrasonography in the triage of acute scrotum in the emergency department. J Ultrasound Med. 2010;29(1):11-21.' },
  { num: 6, text: 'Ringdahl E, Teague L. Testicular torsion. Am Fam Physician. 2006;74(10):1739-1743.' },
  { num: 7, text: 'Yerkes EB, Robertson FM, Gitlin J, et al. Management of perinatal torsion: today, tomorrow or never? J Urol. 2005;174(4 Pt 2):1579-1582.' },
  { num: 8, text: 'Pogorelić Z, Mrklić I, Jurić I. Do not forget to include testicular torsion in differential diagnosis of lower abdominal pain in young patients. J Pediatr Urol. 2013;9(6 Pt B):1161-1165.' },
  { num: 9, text: 'Stillwell TJ, Kramer SA. Intermittent testicular torsion. Pediatrics. 1986;77(6):908-911.' },
  { num: 10, text: 'Gaither TW, Copp HL. State appellant cases for testicular torsion: case review from 1985 to 2015. J Pediatr Urol. 2016;12(5):291.e1-291.e5.' },
];

export const TESTICULAR_TORSION_NODE_COUNT = TESTICULAR_TORSION_NODES.length;

export const TESTICULAR_TORSION_CRITICAL_ACTIONS = [
  { text: 'Time-stamp every contact: pain onset → presentation → US → urology contact → OR.', nodeId: 'tt-or-handoff' },
  { text: 'TWIST 5–7 → OR; do not delay for imaging if surgeon is willing.', nodeId: 'tt-high-risk' },
  { text: 'Equivocal Doppler in clinically suspicious patient = surgical exploration, NOT discharge.', nodeId: 'tt-equivocal' },
  { text: 'Manual detorsion is temporizing; even successful detorsion requires bilateral orchidopexy.', nodeId: 'tt-manual-success' },
  { text: 'In adolescents with abdominal pain alone — exam the testes.', nodeId: 'tt-pitfalls' },
];
