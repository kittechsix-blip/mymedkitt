// MedKitt — Acute Proximal Muscle Weakness / Can't-Lift Front Door (Rule-In / Rule-Out Engine, type: 'hub')
//
// 5-Module rule-in/rule-out skeleton (matches dyspnea-hub / painless-scrotal-swelling-hub template
// codified in CLAUDE.md "Chief-Complaint Hub Template"):
//   1. Sick Check
//   2. Rule In / Rule Out — per-differential chains: entry -> gate(s) -> verdict
//      (excluded verdicts loop back to pmw-triage; confirmed verdicts link out to deep-dive)
//   3. Initial bundle / Reassess (NIF / vital-capacity respiratory-failure bundle)
//   4. Imaging / Labs
//   5. Disposition
//
// EBM-only citations. qSOFA (toxic mimic / sepsis screen) lives in the bottom toolbar.
// Distinct from generalized-weakness-hub (fatigue/malaise). Cord/myelopathy presentations route out to
// transverse-myelitis / cauda-equina (there is no bilateral-leg-weakness-hub in this repo).
// Consult gaps handled as plain-text result nodes: hypo/hyperkalemic periodic paralysis.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const PROXIMAL_WEAKNESS_HUB_NODES: DecisionNode[] = [
  // ============================================================
  // Module 1 — Sick Check
  // ============================================================
  {
    id: 'pmw-sick-check',
    type: 'info',
    module: 1,
    title: 'Acute Proximal Weakness — Sick Check First',
    body: '**True acute neuromuscular weakness is an airway/breathing emergency until proven otherwise.** The muscles that fail to lift an arm are the same ones (diaphragm, intercostals, bulbar muscles) that fail to breathe and protect the airway. Do not anchor on "just weak" — a patient can talk, look comfortable, and be minutes from respiratory arrest.\n\n**⚠️ 5 DO-NOT-MISS diagnoses**\n1. **Guillain-Barré syndrome (GBS)** — ascending, symmetric, areflexic weakness with progression to respiratory failure and autonomic instability.\n2. **Myasthenic crisis** — fatigable weakness, diplopia, ptosis, bulbar/respiratory failure; can be precipitated by infection or drugs.\n3. **Botulism** — descending, symmetric, bulbar-first weakness with dilated/fixed pupils, dry mouth, and no fever/sensory loss.\n4. **Tick paralysis** — ascending flaccid paralysis with areflexia that reverses when an attached tick is found and removed.\n5. **Periodic paralysis / severe dyskalemia** — flaccid weakness from hypo- or hyperkalemia; the ECG and potassium can be immediately lethal.\n\n*Also on this hub:* **Lambert-Eaton (LEMS)** — the classic *proximal* NMJ disease (legs > arms), strength **improves with use**, dry mouth, ~50-60% paraneoplastic (small cell lung cancer); and **spinal cord / cauda equina compression**, which masquerades as "can\'t lift."\n\n**First 60 seconds:** assess **airway/breathing** (single-breath count, respiratory rate, use of accessory muscles, secretions/swallow), get a **bedside NIF and vital capacity** early, check reflexes and the pattern (ascending vs descending), pupils, and a **stat potassium + ECG**. **Deteriorating respiratory mechanics → intubate; do NOT wait for a blood gas to declare failure.**\n\n**Single-breath count (no equipment needed):** patient takes a maximal breath and counts out loud at a normal cadence — **<20 is concerning, <10 signals imminent respiratory failure.**\n\n**⚠️ If you intubate: avoid succinylcholine.** Subacute denervation (GBS, botulism, tick paralysis, spinal cord injury, prolonged immobility/critical illness) up-regulates extrajunctional and α7 acetylcholine receptors across the whole muscle membrane; succinylcholine then depolarizes all of them and can cause **hyperkalemic cardiac arrest**. Risk is generally taken to begin ~**48-72 h** after the insult and to persist for months — and it has been reported in GBS *after* clinical recovery. **Use rocuronium.** (Myasthenia gravis is the exception — receptors are *down*-regulated, so MG patients are succinylcholine-*resistant* and markedly *sensitive* to non-depolarizers.)',
    citation: [1, 8, 11],
    next: 'pmw-triage',
    safetyLevel: 'critical',
  },

  // ============================================================
  // Module 2 — Rule In / Rule Out
  // ============================================================
  {
    id: 'pmw-triage',
    type: 'question',
    module: 2,
    title: 'Rule In / Rule Out — Pick the Diagnosis',
    body: 'Pattern is the key: ascending vs descending, reflexes, pupils, fatigability, exposure history, and potassium. For each diagnosis, use its exam, test or score to reach one of three answers: **ruled out**, **needs more testing**, or **confirmed: treat**. If it is ruled out, come back here and work the next one.\n\n**Two pattern traps worth naming up front:**\n- **Dry mouth is not specific to botulism.** LEMS also produces autonomic dryness. The separator is *direction and facilitation*: botulism **descends** and keeps getting weaker; LEMS is **proximal, legs > arms**, and strength/reflexes **augment after brief exercise**.\n- **Organophosphate / carbamate (and nerve-agent) poisoning is the mirror image of botulism** — miosis, wet secretions, bronchorrhea, fasciculations, bradycardia — and its **intermediate syndrome** produces proximal, neck-flexor, and respiratory weakness **24-96 h** after the cholinergic phase, sometimes after the patient looked better. Look at the pupils and the secretions before you commit to a diagnosis.',
    options: [
      { label: '🔴 Ascending, symmetric, areflexic ± back pain / progressing', description: 'Guillain-Barré syndrome', next: 'pmw-gbs-entry', urgency: 'critical' },
      { label: '🔴 Fatigable weakness, diplopia / ptosis / bulbar, worse late-day', description: 'Myasthenic crisis', next: 'pmw-mg-entry', urgency: 'critical' },
      { label: '🔴 Descending, bulbar-first, dilated pupils, dry mouth, afebrile', description: 'Botulism', next: 'pmw-botulism-entry', urgency: 'critical' },
      { label: 'Outdoor exposure, ascending flaccid, areflexia', description: 'Tick paralysis', next: 'pmw-tick-entry', urgency: 'urgent' },
      { label: 'Sudden flaccid weakness, abnormal K⁺ / ECG changes', description: 'Periodic paralysis / dyskalemia', next: 'pmw-periodic-entry', urgency: 'critical' },
      { label: 'Proximal legs > arms, strength IMPROVES with use, dry mouth', description: 'Lambert-Eaton (LEMS)', next: 'pmw-lems-entry', urgency: 'urgent' },
      { label: 'Proximal weakness with muscle pain / dark urine / systemic illness', description: 'Myopathic / systemic mimic', next: 'pmw-myopathy-entry', urgency: 'urgent' },
    ],
    citation: [1, 9],
    summary: 'Seven diagnoses, most dangerous first: GBS / myasthenic crisis / botulism / tick paralysis / periodic paralysis-dyskalemia / Lambert-Eaton / myopathic mimic.',
  },

  // -------------------- GUILLAIN-BARRÉ SYNDROME --------------------
  {
    id: 'pmw-gbs-entry',
    type: 'question',
    module: 2,
    title: 'Guillain-Barré — Ascending Areflexia',
    body: '**GBS is progressive, relatively symmetric weakness with hyporeflexia/areflexia**, often ascending from the legs, frequently after a preceding infection (Campylobacter, viral, recent vaccination). Watch for **respiratory failure and autonomic instability** (labile BP/HR, arrhythmias). Bedside markers of impending respiratory failure: falling **vital capacity (<20 mL/kg), NIF worse than −30 cmH₂O, MEP <40 cmH₂O**, and rapid progression. **Do NOT rely on SpO₂ — it drops late.**\n\n*Provenance of the "20/30/40 rule":* it comes from **Lawn et al., Arch Neurol 2001** — a single-centre retrospective GBS cohort (1976-1996). It is a **trigger to escalate and prepare**, not a stand-alone intubation order. The strongest bedside predictors of ventilation in that and subsequent work are **bulbar/facial weakness, neck-flexor weakness, rapid progression (<7 days onset-to-admission), and inability to lift the head off the bed** — a patient who cannot lift the head is using the same accessory muscles you are about to lose.\n\n**Risk-stratify with EGRIS** (Erasmus GBS Respiratory Insufficiency Score: onset-to-admission interval, facial/bulbar weakness, MRC sum score) — 0-2 ≈ 4%, 3-4 ≈ 24%, 5-7 ≈ 65% risk of ventilation within the first week. Full scoring lives in the [Guillain-Barré Syndrome](#/tree/guillain-barre) consult.',
    options: [
      { label: 'Ascending areflexic weakness ± progression / respiratory decline', description: 'Treat as GBS', next: 'pmw-gbs-verdict', urgency: 'critical' },
      { label: 'Reflexes intact, non-ascending, no progression', description: 'GBS unlikely \u2014 move on', next: 'pmw-gbs-excluded', urgency: 'routine' },
    ],
    citation: [2, 7, 10],
    summary: 'Ascending symmetric areflexia + progression = GBS; watch VC/NIF, autonomics; do not trust SpO2.',
    safetyLevel: 'critical',
  },
  {
    id: 'pmw-gbs-verdict',
    type: 'result',
    module: 2,
    title: 'GBS — Airway Watch + Immunotherapy',
    body: 'Open [Guillain-Barré Syndrome](#/tree/guillain-barre) for the full pathway.\n\n**Next steps:**\n- **Serial respiratory mechanics (VC + NIF) and continuous monitoring** — intubate early for a falling VC (<15–20 mL/kg), NIF worse than −30, bulbar failure, or rapid progression. Do not wait for hypoxia/hypercapnia.\n- **Monitor for autonomic instability** (arrhythmias, labile BP) — telemetry, cautious with vasoactive drugs.\n- **Immunotherapy: IVIG or plasma exchange** (equally effective; do NOT combine — sequential IVIG→PLEX adds no benefit). **Steroids do NOT help in GBS** (this is the single biggest contrast with CIDP, where steroids *do* work). Standard regimens per EAN/PNS 2023: **IVIG 0.4 g/kg/day × 5 days (2 g/kg total)** or **PLEX 12-15 L in 4-5 exchanges over 1-2 weeks**; treat patients who cannot walk unaided. Start IVIG within 2 weeks of weakness onset (reasonable at 2-4 weeks); PLEX can be started up to 4 weeks after onset.\n- Neurology admission (often ICU/step-down); LP (albuminocytologic dissociation) and nerve conduction studies support the diagnosis but do not delay supportive care. **A normal LP does not exclude GBS** — CSF protein is normal in a large minority in the first week and dissociation is time-dependent.\n- DVT prophylaxis, pain control (neuropathic), bladder/bowel care.\n\n**⚠️ Two airway traps specific to GBS:**\n- **Do NOT use succinylcholine.** Denervated muscle up-regulates extrajunctional/α7 acetylcholine receptors; succinylcholine can trigger **hyperkalemic cardiac arrest**, reported even after apparent clinical recovery. **Use rocuronium (e.g., 1.2 mg/kg for RSI).**\n- **NIV/BiPAP is generally NOT the answer in GBS.** Unlike myasthenic crisis, deteriorating GBS is poorly rescued by BiPAP (Wijdicks & Roy reported abrupt failure requiring emergency intubation), the trajectory is weeks-long rather than hours, and **bulbar weakness with a poor cough/gag makes NIV an aspiration hazard**. Intubate rather than temporize.',
    recommendation: 'Serial VC/NIF with early intubation, telemetry for autonomics, IVIG 0.4 g/kg/day x5 OR plasma exchange (not both, no steroids), neuro/ICU admission; rocuronium not succinylcholine; do not temporize with BiPAP.',
    citation: [2, 7, 8, 10],
    next: 'pmw-rescue',
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'pmw-gbs-excluded',
    type: 'result',
    module: 2,
    title: 'GBS — Unlikely',
    body: 'Intact reflexes, a non-ascending pattern, and no progression make GBS unlikely right now. **GBS evolves over hours to days** — preserved reflexes early do not fully exclude it, so if weakness ascends or respiratory mechanics decline, re-escalate and get neurology.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'GBS unlikely with intact reflexes/no progression; re-check reflexes + VC/NIF serially and escalate if it ascends.',
    citation: [2],
    next: 'pmw-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- MYASTHENIC CRISIS --------------------
  {
    id: 'pmw-mg-entry',
    type: 'question',
    module: 2,
    title: 'Myasthenia Gravis — Fatigability + Bulbar',
    body: '**Myasthenia gravis causes fatigable weakness that worsens with use and late in the day**, classically with **ptosis, diplopia, and bulbar symptoms** (dysarthria, dysphagia, nasal speech). **Myasthenic crisis** is respiratory failure from weakness, often triggered by infection, surgery, or drugs (aminoglycosides, fluoroquinolones, macrolides, beta-blockers — **including timolol eye drops** — and **IV magnesium**, which is a potent presynaptic blocker and a classic iatrogenic precipitant in obstetrics). **Immune checkpoint inhibitors** (nivolumab, pembrolizumab) are a modern cause of new-onset MG and MG crisis, sometimes with concurrent myocarditis and myositis — ask about recent oncology infusions. Bulbar weakness with a poor cough/swallow is an airway emergency. Distinguish from cholinergic crisis (over-treatment: miosis, SLUDGE, fasciculations).\n\n**Key separator from LEMS:** in MG, **reflexes are preserved** and strength gets **worse** with repetition. In LEMS, reflexes are depressed but **augment after brief exercise** and strength transiently **improves**.',
    options: [
      { label: 'Fatigable + bulbar/respiratory weakness ± known MG / trigger', description: 'Treat as myasthenic crisis', next: 'pmw-mg-verdict', urgency: 'critical' },
      { label: 'No fatigability, no bulbar/ocular signs', description: 'MG unlikely \u2014 move on', next: 'pmw-mg-excluded', urgency: 'routine' },
    ],
    citation: [3],
    summary: 'Fatigable ptosis/diplopia/bulbar weakness + trigger = myasthenic crisis; secure airway, avoid unsafe drugs, IVIG/PLEX.',
    safetyLevel: 'critical',
  },
  {
    id: 'pmw-mg-verdict',
    type: 'result',
    module: 2,
    title: 'Myasthenic Crisis — Airway + Immunotherapy',
    body: 'Open [Myasthenia Gravis](#/tree/myasthenia-gravis) for the full crisis pathway.\n\n**Next steps:**\n- **Serial VC/NIF; intubate early** for bulbar failure or declining mechanics — **avoid depolarizing/prolonged neuromuscular blockade pitfalls** (MG patients are resistant to succinylcholine, sensitive to non-depolarizers).\n- **Identify and remove the trigger** — treat infection, stop precipitating drugs (aminoglycosides, fluoroquinolones, beta-blockers, IV magnesium).\n- **Immunotherapy: IVIG or plasma exchange** for crisis — **IVIG 2 g/kg total, divided over 2-5 days** (commonly 0.4 g/kg/day × 5) or **PLEX ~5 exchanges**. PLEX tends to act faster (1-2 days vs 2-5 days) but is resource-heavy; the international consensus treats them as broadly equivalent for crisis.\n- **Steroids can transiently worsen weakness at initiation** (up to ~50% of patients) — start under neurology guidance with airway support available.\n- Neurology + ICU admission; continue/adjust anticholinesterase per specialist.\n\n**BiPAP has a real role here — unlike in GBS.** In myasthenic crisis a **BiPAP trial started *before* hypercapnia develops** can avert intubation and shorten ventilation. In the Mayo cohort the **only** predictor of BiPAP failure was a **PaCO₂ >45 mmHg at initiation**. So: consider BiPAP early if the patient is **not hypercapnic, has an intact cough/gag, and has no significant bulbar weakness**; **do NOT use it with severe bulbar dysfunction** (aspiration), and never let it delay intubation once criteria are met.\n\n**⚠️ Neuromuscular blocker note (MG is the mirror image of GBS):** MG patients are **resistant to succinylcholine** (fewer functional receptors — roughly 2-3× the usual dose would be needed) and **markedly sensitive to non-depolarizers** — rocuronium at roughly **1/3 to 1/2 the usual dose**, with **sugammadex available**. This receptor *down*-regulation means MG itself is not a hyperkalemia risk, but any MG patient who has also been immobile or ICU-bound for days carries the denervation risk and should still get rocuronium.',
    recommendation: 'Serial VC/NIF + early intubation (mind NMBA pitfalls), remove triggers/unsafe drugs, IVIG 2 g/kg over 2-5 d or plasma exchange, neuro/ICU; steroids only with airway backup; BiPAP trial reasonable if PaCO2 <45 and no bulbar weakness.',
    citation: [3, 8, 12],
    next: 'pmw-rescue',
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'pmw-mg-excluded',
    type: 'result',
    module: 2,
    title: 'Myasthenia — Unlikely',
    body: 'No fatigability and no ocular/bulbar involvement make myasthenia an unlikely driver. If fatigable ptosis/diplopia or bulbar symptoms appear, reassess for myasthenia and involve neurology.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'MG unlikely without fatigable/ocular/bulbar signs; reassess if fatigability or bulbar symptoms emerge.',
    citation: [3],
    next: 'pmw-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- BOTULISM --------------------
  {
    id: 'pmw-botulism-entry',
    type: 'question',
    module: 2,
    title: 'Botulism — Descending Paralysis',
    body: '**Botulism is a symmetric, DESCENDING flaccid paralysis that starts with the bulbar muscles** — the classic "4 Ds": diplopia, dysarthria, dysphagia, dysphonia — plus **dilated/fixed pupils, dry mouth, and ptosis**, with a **clear sensorium and no fever or sensory loss**. Sources: home-canned/improperly preserved food, wounds (including injection drug use), and infant botulism. **Descending paralysis + normal mental status + no sensory findings is botulism until proven otherwise.**',
    options: [
      { label: 'Descending bulbar-first weakness, dilated pupils, dry mouth, afebrile', description: 'Treat as botulism', next: 'pmw-botulism-verdict', urgency: 'critical' },
      { label: 'Ascending pattern / sensory loss / fever \u2014 not the picture', description: 'Botulism unlikely \u2014 move on', next: 'pmw-botulism-excluded', urgency: 'routine' },
    ],
    citation: [4],
    summary: 'Descending bulbar-first paralysis + dilated pupils + dry mouth + afebrile = botulism; antitoxin early, airway watch, call public health.',
    safetyLevel: 'critical',
  },
  {
    id: 'pmw-botulism-verdict',
    type: 'result',
    module: 2,
    title: 'Botulism — Antitoxin + Airway Support',
    body: 'Open [Botulism](#/tree/botulism) for the full pathway.\n\n**Next steps:**\n- **Give botulinum antitoxin as early as possible** — do NOT wait for confirmatory testing; antitoxin only halts *further* paralysis and cannot reverse what has already bound, so **every hour of delay is fixed deficit**.\n- **☎️ The phone call IS the treatment.** Antitoxin is not stocked in your pharmacy.\n  - **Non-infant (≥1 yr) — BAT / HBAT (heptavalent, equine, types A-G): 1 vial IV for adults.** Release is through your **state health department**; if unreachable, the **CDC Emergency Operations Center 770-488-7100 (24/7)**. Anaphylaxis is uncommon (<2% per CDC 2021); other allergic reactions, typically rash, occurred in 6 of 249 treated patients, and serum sickness is reported but its frequency is not well established. Have epinephrine and antihistamines at the bedside, do not skin test routinely, and infuse slowly per the package insert.\n  - **Infant (<1 yr) — BabyBIG (human-derived, types A and B): 50 mg/kg (1 mL/kg) IV as a single dose.** Obtained ONLY from the California Infant Botulism Treatment and Prevention Program: **510-231-7600 (24/7/365)**.\n- **Airway/respiratory support** — serial VC/NIF, intubate for respiratory failure; many patients need prolonged mechanical ventilation. **Avoid succinylcholine** — hyperkalemic cardiac arrest has been reported in wound botulism; use rocuronium.\n- **Notify public health immediately** (reportable; possible outbreak or bioterrorism); send specimens (serum, stool, wound, suspect food) *before* antitoxin where feasible.\n- Wound botulism → wound debridement + antibiotics (metronidazole or penicillin G; **avoid aminoglycosides and clindamycin**, which worsen the neuromuscular blockade).\n- **Do NOT give antibiotics for uncomplicated infant botulism** — bacterial lysis in the gut releases more toxin.\n- Supportive ICU care; recovery is slow as nerve terminals regenerate. Mortality is <5% with modern ICU care.',
    recommendation: 'Early antitoxin via public health — BAT/HBAT 1 vial IV (CDC EOC 770-488-7100) for age >=1 yr, BabyBIG 50 mg/kg for infants (CA IBTPP 510-231-7600) — plus aggressive airway support (rocuronium, not succinylcholine) and mandatory reporting; wound source -> debride, avoid aminoglycosides/clindamycin.',
    citation: [4, 8],
    next: 'pmw-rescue',
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'pmw-botulism-excluded',
    type: 'result',
    module: 2,
    title: 'Botulism — Unlikely',
    body: 'An ascending pattern, sensory involvement, or fever argues against botulism (which is descending, purely motor, and afebrile with a clear sensorium). Reconsider GBS/tick paralysis or an infectious cause.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Botulism unlikely if ascending/sensory/febrile; pivot back to GBS/tick/infectious causes.',
    citation: [4],
    next: 'pmw-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- TICK PARALYSIS --------------------
  {
    id: 'pmw-tick-entry',
    type: 'question',
    module: 2,
    title: 'Tick Paralysis — Exposure + Search',
    body: '**Tick paralysis is an ascending flaccid paralysis with areflexia that mimics GBS but reverses when the attached tick is removed.** It follows outdoor/wooded exposure, is toxin-mediated (no fever, normal sensation, normal CSF), and progresses over hours to days. **The diagnosis is made by finding and removing the tick** — search the entire scalp/hairline, ears, axillae, groin, and skin folds meticulously.',
    options: [
      { label: 'Outdoor exposure + ascending flaccid weakness \u2014 search & remove tick', description: 'Treat as tick paralysis', next: 'pmw-tick-verdict', urgency: 'urgent' },
      { label: 'No exposure / no tick found after thorough search', description: 'Tick paralysis unlikely \u2014 move on', next: 'pmw-tick-excluded', urgency: 'routine' },
    ],
    citation: [5],
    summary: 'Ascending flaccid paralysis + outdoor exposure → hunt for and remove the tick; recovery follows removal.',
    safetyLevel: 'warning',
  },
  {
    id: 'pmw-tick-verdict',
    type: 'result',
    module: 2,
    title: 'Tick Paralysis — Remove the Tick',
    body: 'Open [Tick Paralysis](#/tree/tick-paralysis) for the full pathway.\n\n**Next steps:**\n- **Find and completely remove the attached tick** (fine forceps, steady traction at the skin surface, remove mouthparts) — this is diagnostic and therapeutic; improvement usually begins within hours to a day.\n- **Support respiration** — serial VC/NIF; intubate if mechanics decline before improvement occurs.\n- **Search thoroughly** — there may be more than one tick; recheck the scalp/hairline and skin folds.\n- Observe for improvement after removal; if none, reconsider GBS/botulism.\n- Educate on tick-bite prevention.\n\n**Two things that trip people up:**\n- **Removal is not instantly curative.** With North American *Dermacentor* species, improvement usually begins within hours and recovery is typically complete in about 1 to 2 days, but it is not immediate. If weakness keeps progressing after removal, look for a second tick and reconsider GBS/botulism. Keep monitoring mechanics — do not discharge on the assumption that the forceps ended it.\n- **Species matters.** Australian *Ixodes holocyclus* paralysis is far more severe and characteristically **worsens after removal** (peaking 12-48 h), mandates admission, and may require tick antitoxin serum — call toxicology.\n\n**IVIG and plasma exchange do nothing here.** The treatment is the forceps. **CSF is normal** — that is the cleanest discriminator from GBS (with the caveat that GBS CSF is often normal in the first ~4 days too).\n\nIf the patient does deteriorate and needs an airway: **avoid succinylcholine** (denervation physiology) — use rocuronium.',
    recommendation: 'Remove the tick completely (diagnostic + therapeutic), support respiration until recovery, recheck for additional ticks; expect up to ~2 days of continued progression (North American) and worsening after removal (Australian Ixodes holocyclus). IVIG/PLEX have no role.',
    citation: [5, 8],
    next: 'pmw-rescue',
    safetyLevel: 'warning',
    confidence: 'definitive',
  },
  {
    id: 'pmw-tick-excluded',
    type: 'result',
    module: 2,
    title: 'Tick Paralysis — Unlikely',
    body: 'No exposure history and no tick found after a thorough head-to-toe search make tick paralysis unlikely. If ascending weakness continues, treat down the GBS pathway and involve neurology.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Tick paralysis unlikely with no tick after full search; default to GBS workup for ongoing ascending weakness.',
    citation: [5],
    next: 'pmw-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- PERIODIC PARALYSIS / DYSKALEMIA (consult gap: plain-text) --------------------
  {
    id: 'pmw-periodic-entry',
    type: 'question',
    module: 2,
    title: 'Periodic Paralysis / Dyskalemia — K⁺ + ECG',
    body: '**Sudden flaccid weakness with an abnormal potassium is immediately treatable and immediately dangerous.** Hypokalemic periodic paralysis (often after carbohydrate load, rest after exercise, or thyrotoxicosis — especially Asian men) and hyperkalemic periodic paralysis both present with episodic weakness sparing the respiratory muscles until severe. **Any acute weakness gets a stat potassium and ECG** — the arrhythmia risk from severe dyskalemia is what kills, not the weakness itself.',
    options: [
      { label: 'Flaccid weakness + abnormal K⁺ and/or ECG changes', description: 'Correct the potassium (careful)', next: 'pmw-periodic-verdict', urgency: 'critical' },
      { label: 'Normal potassium and ECG', description: 'Dyskalemia excluded \u2014 move on', next: 'pmw-periodic-excluded', urgency: 'routine' },
    ],
    citation: [6],
    summary: 'Acute weakness → stat K+ and ECG; correct hypo/hyperkalemia cautiously (rebound overshoot), treat thyrotoxicosis if present.',
    safetyLevel: 'critical',
  },
  {
    id: 'pmw-periodic-verdict',
    type: 'result',
    module: 2,
    title: 'Dyskalemic Paralysis — Correct Potassium Carefully',
    body: '**Periodic paralysis / severe dyskalemia** (no dedicated consult yet — manage here). Use the electrolyte pathways: [Potassium Disorders](#/tree/potassium).\n\n**Next steps:**\n- **Continuous ECG monitoring** — the arrhythmia is the lethal threat.\n- **Hypokalemic:** replace potassium **cautiously** — total-body potassium is often normal (it has shifted intracellularly), so aggressive replacement risks **rebound hyperkalemia** as the shift reverses. Small, monitored doses.\n- **Thyrotoxic periodic paralysis:** treat the hyperthyroidism ([Thyroid Emergencies](#/tree/thyroid)); **non-selective beta-blockade (propranolol)** blunts the shift and is often preferred over aggressive potassium.\n- **Hyperkalemic:** membrane stabilization (calcium), shift (insulin/glucose, beta-agonist), and elimination per the potassium pathway.\n- Identify triggers; neurology/endocrine referral for confirmed periodic paralysis.\n- (Consult gap for periodic paralysis — managed in-hub.)\n\n---\n\n**What "cautiously" actually means in hypokalemic / thyrotoxic periodic paralysis** *(published figures — confirm against your own institutional protocol):*\n- The hypokalaemia is a **shift, not a deficit**. Reported practice is **KCl ~10 mmol/h IV**, oral KCl preferred when there is no arrhythmia or respiratory compromise, and **rechecking the potassium after ≤50 mEq**. In one series, **rebound hyperkalaemia (K⁺ >5.0) occurred in roughly 40% of TPP patients who received ≥90 mEq in 24 h.**\n- **⚠️ Never dilute the potassium in dextrose, and avoid dextrose-containing maintenance fluids.** Glucose drives insulin-mediated intracellular potassium shift and can deepen the paralysis. **Use normal saline.** For the same reason, a carbohydrate load, rest after strenuous exercise, and exogenous catecholamines are classic triggers.\n- **Propranolol** reverses the shift at its source. Reported regimens: **3 mg/kg PO** (potassium and phosphate normalised within ~2 h with no rebound in the original report) or **~1 mg IV q10 min to a total of ~12 mg**. Continue until euthyroid.\n- **Think TPP in a young man of Asian or Hispanic descent** with abrupt painless proximal weakness, spared bulbar/respiratory muscles, and low K⁺ — the thyrotoxicosis is frequently subclinical and the patient may not know they are hyperthyroid. **Send a TSH.** Also look for concurrent **hypophosphataemia and hypomagnesaemia**, which co-shift.\n- **Hyperkalemic periodic paralysis** is the opposite: attacks after rest-following-exercise or a potassium load, often with myotonia (lid lag, grip myotonia); attacks are usually shorter, and carbohydrate or a beta-agonist aborts them.\n\n*Respiratory muscles are relatively spared in periodic paralysis until it is severe — but "relatively spared" is not "spared." Keep mechanics on the monitor.*',
    recommendation: 'ECG monitoring + cautious K+ correction (avoid rebound); thyrotoxic PP → beta-blocker + treat thyroid; hyperkalemic → stabilize/shift/eliminate. Never give K+ in dextrose. Send a TSH on any young adult with hypokalemic flaccid paralysis.',
    citation: [6, 13, 14],
    next: 'pmw-rescue',
    safetyLevel: 'critical',
    confidence: 'recommended',
  },
  {
    id: 'pmw-periodic-excluded',
    type: 'result',
    module: 2,
    title: 'Dyskalemia — Ruled Out',
    body: 'A normal potassium and a normal ECG exclude dyskalemic paralysis as the current driver. Keep it in mind for episodic recurrent weakness and recheck electrolytes if the picture changes.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Normal K+/ECG excludes dyskalemic paralysis now; recheck for episodic/recurrent weakness.',
    citation: [6],
    next: 'pmw-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- LAMBERT-EATON MYASTHENIC SYNDROME --------------------
  {
    id: 'pmw-lems-entry',
    type: 'question',
    module: 2,
    title: 'Lambert-Eaton (LEMS) — Facilitation',
    body: '**LEMS is the presynaptic mirror image of myasthenia gravis, and it is the single most on-topic diagnosis for a *proximal* weakness complaint.** Antibodies against P/Q-type voltage-gated calcium channels cut acetylcholine release, so the presentation is **proximal weakness, legs > arms, symmetric** — exactly "can\'t rise from a chair, can\'t lift overhead."\n\n**The triad:**\n1. **Proximal weakness (legs > arms)** with a waddling gait.\n2. **Autonomic dysfunction in 80-96%** — **dry mouth is the earliest and most common**, plus constipation, erectile dysfunction, impaired sweating.\n3. **Hypo- or areflexia that AUGMENTS after brief exercise** — the bedside hallmark. Check a reflex, have the patient contract that muscle hard for ~10 seconds, recheck: in LEMS the reflex reappears or strengthens (**post-exercise facilitation**). In MG it does not.\n\n**Hunt the cancer.** Roughly **50-60% are paraneoplastic and almost always small cell lung cancer**, often preceding the cancer diagnosis by months to years. Smoking history, age ≥50, and weight loss push this hard (DELTA-P score).\n\n**Why this matters in the ED even though you will not make the definitive diagnosis:** the drug-avoidance list is life-saving and counterintuitive.',
    options: [
      { label: 'Proximal legs > arms, dry mouth, reflexes augment after exercise', description: 'Treat as LEMS', next: 'pmw-lems-verdict', urgency: 'urgent' },
      { label: 'No facilitation, no autonomic features \u2014 not the picture', description: 'LEMS unlikely \u2014 move on', next: 'pmw-lems-excluded', urgency: 'routine' },
    ],
    citation: [9],
    summary: 'Proximal legs>arms weakness + dry mouth + post-exercise facilitation = LEMS; ~50-60% paraneoplastic (SCLC); avoid NMBAs, Mg, aminoglycosides, fluoroquinolones, CCBs, iodinated contrast.',
    safetyLevel: 'warning',
  },
  {
    id: 'pmw-lems-verdict',
    type: 'result',
    module: 2,
    title: 'LEMS — Avoid the Wrong Drugs, Hunt the Cancer',
    body: 'Open [Lambert-Eaton Myasthenic Syndrome](#/tree/lambert-eaton) for the full pathway.\n\n**⚠️ Highest ED-safety yield: drugs that can tip a LEMS patient into respiratory failure.**\n- **Neuromuscular blockers — BOTH depolarizing and non-depolarizing.** LEMS patients are exquisitely sensitive; prolonged paralysis is the rule. If you must intubate, plan for it and have sugammadex/prolonged ventilation available.\n- **IV magnesium** — competes with presynaptic calcium; a direct hit on the already-failing mechanism.\n- **Aminoglycosides and fluoroquinolones.**\n- **Calcium-channel blockers (verapamil, diltiazem)** — documented precipitants of respiratory failure.\n- **Iodinated IV contrast** has been reported to worsen weakness.\n\n**Workup and disposition:**\n- **Anti-P/Q-type VGCC antibodies** are positive in ~85-95% (send it; it will not return during the ED stay). **N-type VGCC antibody alone is not useful.** SOX1 antibodies (~64% in SCLC-LEMS, ~95% specific) support a paraneoplastic cause.\n- **CT chest is the ED-relevant cancer hunt**, escalating to FDG-PET/CT if negative, with surveillance imaging every 3-6 months for ≥2 years.\n- Repetitive nerve stimulation shows low resting CMAP with a **>60% (often >100%) increment at high frequency or post-exercise** — the electrophysiologic version of the bedside facilitation sign.\n- **Disposition:** stable patients go to outpatient neurology ± oncology. **Admit** for respiratory or bulbar compromise, or for decompensation after one of the precipitant drugs above.\n- Definitive symptomatic therapy is **amifampridine (3,4-DAP)**, started and titrated by neurology — not an ED initiation.',
    recommendation: 'Suspect LEMS: avoid NMBAs, IV magnesium, aminoglycosides, fluoroquinolones, calcium-channel blockers and iodinated contrast; send anti-P/Q VGCC, get CT chest to hunt small cell lung cancer; admit for respiratory/bulbar compromise, otherwise neurology + oncology follow-up.',
    citation: [9],
    next: 'pmw-rescue',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'pmw-lems-excluded',
    type: 'result',
    module: 2,
    title: 'Lambert-Eaton — Unlikely',
    body: 'No post-exercise facilitation and no autonomic dryness make LEMS unlikely as the driver. Keep it on the list for **subacute, smoking-associated proximal weakness that has been building over weeks to months** rather than hours — LEMS is usually a slower burn than the other branches on this hub, and it is frequently mislabelled as deconditioning, statin myopathy, or functional weakness before anyone checks for facilitation.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'LEMS unlikely without facilitation or autonomic features; reconsider for subacute smoking-associated proximal weakness building over weeks to months.',
    citation: [9],
    next: 'pmw-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- MYOPATHIC / SYSTEMIC MIMIC --------------------
  {
    id: 'pmw-myopathy-entry',
    type: 'question',
    module: 2,
    title: 'Myopathic / Systemic Mimic — Muscle + Systemic',
    body: '**Proximal weakness with muscle pain, tenderness, or dark urine points to a myopathic or systemic cause** rather than a neuromuscular-junction/nerve emergency. Consider **rhabdomyolysis** (myalgia, dark urine, high CK — renal and electrolyte risk), inflammatory myopathy (polymyositis/dermatomyositis), steroid or statin myopathy, thyroid myopathy, and severe electrolyte disturbance. Also remember an **acute stroke or spinal cord lesion** can masquerade as "can\'t lift" — check for UMN signs and a sensory level.',
    options: [
      { label: 'Myalgia / dark urine / high CK / systemic illness', description: 'Work up myopathy / rhabdo', next: 'pmw-myopathy-verdict', urgency: 'urgent' },
      { label: 'Focal deficit / UMN signs / sensory level \u2014 CNS or cord', description: 'Pivot to CNS/cord workup', next: 'pmw-myopathy-cns', urgency: 'urgent' },
    ],
    citation: [1],
    summary: 'Myalgia/dark urine/high CK → myopathy-rhabdo workup; focal/UMN/sensory-level → CNS or cord pathway.',
  },
  {
    id: 'pmw-myopathy-verdict',
    type: 'result',
    module: 2,
    title: 'Myopathy / Rhabdomyolysis — Workup + Protect the Kidneys',
    body: '**Myopathic proximal weakness** (manage here; use the deep-dive when rhabdo is confirmed):\n\n- **Check CK, potassium, calcium, phosphate, renal function, and urinalysis.** A markedly elevated CK with pigmenturia → [Rhabdomyolysis](#/tree/rhabdomyolysis) — aggressive IV fluids and monitor for hyperkalemia and AKI.\n- **Correct electrolyte disturbances** driving the weakness (potassium, calcium, phosphate, magnesium).\n- **Medication review:** statins, steroids, colchicine; stop the offender.\n- **Inflammatory myopathy** (proximal weakness, elevated CK, ± rash of dermatomyositis) → rheumatology/neurology referral, consider underlying malignancy.\n- **Thyroid myopathy** → check TSH.\n- Treat the underlying cause; supportive care and follow-up.\n\n**Anchors for the rhabdo end of this branch:** rhabdomyolysis is conventionally **CK >5× ULN (~1,000 U/L)**; the classic triad of myalgia, weakness and dark urine is present in **<10%**. Fluid is the treatment — **lactated Ringer\'s is preferred over normal saline**, titrated to a **urine output of 1-3 mL/kg/h**. **Bicarbonate urine alkalinisation has not been shown to prevent AKI, ARF or dialysis** and is not routine. Details in [Rhabdomyolysis](#/tree/rhabdomyolysis).\n\n**⚠️ The statin trap — do not assume stopping the drug fixes it.** Ordinary statin myalgia and statin rhabdomyolysis resolve on withdrawal. **Statin-associated immune-mediated necrotizing myopathy (anti-HMGCR IMNM) does not** — it is an autoimmune myopathy triggered by the statin that **progresses after the statin is stopped**, and it needs immunosuppression, not reassurance. Clues: **progressive proximal weakness with a persistently high or rising CK weeks to months after statin withdrawal** (New Zealand cohort of 91 patients: median presenting CK ~6,300-9,000 U/L), sometimes with dysphagia and respiratory involvement. With immunosuppression CK normalised in 54-79% depending on ethnicity, so a substantial minority have persistent disease. **If the CK does not fall after the statin is stopped, send anti-HMGCR antibodies and get neurology/rheumatology involved — do not keep calling it "statin myopathy."**',
    recommendation: 'CK + electrolytes + renal/UA; rhabdo → LR to UOP 1-3 mL/kg/h + watch K+/AKI (alkalinization not routine); stop myotoxic drugs; refer inflammatory/endocrine myopathy. If CK stays high or weakness progresses after stopping a statin, send anti-HMGCR — that is immune-mediated necrotizing myopathy, not simple statin myopathy.',
    citation: [1, 15, 16],
    next: 'pmw-disposition',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'pmw-myopathy-cns',
    type: 'result',
    module: 2,
    title: 'CNS / Cord Mimic — Do Not Miss a Central Lesion',
    body: '**Focal weakness, upper-motor-neuron signs (hyperreflexia, spasticity, Babinski), or a sensory level is NOT a myopathy — it is central.**\n\n- **Acute focal deficit → stroke pathway:** [Stroke](#/tree/stroke) — time-critical, get neuro imaging and consider reperfusion.\n- **Sensory level / bilateral leg weakness / bladder-bowel involvement → cord compression/myelopathy:** emergent MRI of the spine; steroids and neurosurgery if compressive. Use the deep-dive pathways: [Transverse Myelitis](#/tree/transverse-myelitis) for a non-compressive inflammatory cord lesion and [Cauda Equina Syndrome](#/tree/cauda-equina) for the lumbosacral/conus picture (saddle anaesthesia, urinary retention, bilateral radicular pain).\n- Do not let a "weakness" label delay time-critical CNS imaging and consultation.\n\n**⚠️ "Steroids if compressive" is not one rule — it depends on WHAT is compressing.**\n- **Malignant epidural spinal cord compression:** dexamethasone is standard *while* arranging MRI and urgent radiation-oncology/neurosurgery input, because the deficit is oedema-driven and steroid-responsive.\n- **Epidural abscess:** the priority is **blood cultures before antibiotics, prompt broad-spectrum antibiotics, and surgical decompression** — steroids are not the reflex move and can be harmful in undrained infection.\n- **Epidural haematoma:** the priority is **reversing the anticoagulant and emergent decompression** — steroids do nothing.\n- **Acute traumatic spinal cord injury:** high-dose methylprednisolone is **not** recommended as a standard of care.\n\n**In all four, the MRI and the specialist call are the time-critical steps — not the steroid.** Confirm the steroid decision with neurosurgery/oncology for the specific lesion in front of you.',
    recommendation: 'Focal/UMN/sensory-level weakness = central lesion: stroke pathway for acute focal deficit, emergent spine MRI for a cord syndrome; do not delay. Tailor steroids to the lesion — dexamethasone for malignant epidural compression, but abscess needs cultures/antibiotics/drainage and haematoma needs reversal/decompression.',
    citation: [1, 17],
    next: 'pmw-disposition',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // ============================================================
  // Module 3 — Initial Bundle / Reassess (respiratory-failure bundle)
  // ============================================================
  {
    id: 'pmw-rescue',
    type: 'info',
    module: 3,
    title: 'Initial Bundle — Respiratory-Failure Watch',
    body: '**The acute-neuromuscular-weakness bundle centers on breathing (scale to acuity):**\n- **Bedside respiratory mechanics up front and serially:** single-breath count, **forced vital capacity (FVC)** and **negative inspiratory force (NIF/MIP)**. Warning thresholds: **FVC <20 mL/kg, NIF worse than −30 cmH₂O, MEP <40 cmH₂O ("20/30/40 rule")**, rapid decline, or weak cough/poor swallow.\n- **Intubate on trending mechanics and bulbar failure — do NOT wait for hypoxia or hypercapnia; SpO₂ and ABG fail late.** Anticipate NMBA pitfalls in MG.\n- **Stat potassium + ECG** on every acute weakness; correct dyskalemia.\n- **Pattern exam:** ascending vs descending, reflexes, pupils, fatigability, sensory level, UMN signs.\n- **Labs:** CK, electrolytes (K/Ca/PO₄/Mg), renal function, TSH; medication review; consider LP/NCS/MRI per suspected cause.\n- Cardiac/telemetry monitoring for autonomic instability (GBS).\n\n---\n\n**Where the 20/30/40 rule comes from, and what it is actually for.** The thresholds derive from **Lawn et al., Arch Neurol 2001** — a single-centre retrospective cohort of 114 GBS patients (1976-1996), in which VC <20 mL/kg, MIP worse than −30 cmH₂O and MEP <40 cmH₂O predicted the need for ventilation. It is a **prompt to escalate, prepare, and repeat the measurement**, not a stand-alone order to intubate. Two caveats the number alone hides:\n- **It should not be the sole trigger.** The clinical predictors carry as much weight: **bulbar/facial weakness, neck-flexor weakness, rapid progression (short onset-to-admission interval), and an ineffective cough.** In the same literature the commonly quoted *intubation* trigger is a **VC below ~15 mL/kg or an absolute VC under ~1 L** — tighter than the 20 mL/kg *warning* threshold. Escalating care at 20 and intubating around 15 is the usual reading; confirm against your own institutional protocol.\n- **Effort and seal are confounders.** Bulbar/facial weakness causes a mouth leak that makes the VC look falsely low; a poorly coached patient makes it look falsely high. Measure it yourself, twice, and **trust the trend across serial measurements over any single value.**\n\n**Bedside surrogates when you have no spirometer:**\n- **Single-breath count** — maximal inspiration, count aloud at a normal conversational cadence: **<20 is concerning, <10 signals imminent respiratory failure.**\n- **Inability to lift the head off the bed** (neck-flexor weakness) — the neck flexors and the diaphragm fail together, so this is a proxy for the diaphragm you cannot see.\n- **Inability to count to 20 in one breath, a wet or absent cough, pooling secretions, staccato speech, or a rising respiratory rate with paradoxical abdominal motion.**\n\n**⚠️ Why the pulse oximeter and the blood gas betray you here.** This is a *pump* failure, not a *gas-exchange* failure. The lung parenchyma is normal, so oxygenation is preserved until the very end — and if the patient is on any supplemental oxygen, **SpO₂ can be 100% minutes before arrest**. CO₂ likewise stays normal while the patient compensates with tachypnoea; by the time the PaCO₂ is frankly elevated the respiratory muscles have already decompensated. **Hypercapnia in neuromuscular weakness is a preterminal finding, not an early warning.** Intubate on the trend in mechanics and on bulbar failure.\n\n**⚠️ Non-invasive ventilation is not a uniform answer — it diverges by diagnosis.**\n- **Myasthenic crisis:** a **BiPAP trial before hypercapnia develops** can avert intubation and shorten ventilation. The **only** predictor of BiPAP failure in the Mayo series was **PaCO₂ >45 mmHg at initiation**. Requires an intact cough/gag and no significant bulbar weakness.\n- **GBS:** NIV is generally **not** recommended. Deterioration is poorly rescued by BiPAP (abrupt failures requiring emergency intubation are reported), the trajectory is weeks not hours, and bulbar weakness with a poor cough makes NIV an aspiration hazard.\n- **In either, significant bulbar dysfunction is a contraindication**, and NIV must never be used to delay an intubation that already meets criteria.\n\n**⚠️ Airway drugs — avoid succinylcholine in this whole population.** Subacute denervation and prolonged immobility up-regulate extrajunctional and α7 acetylcholine receptors across the entire muscle membrane; succinylcholine depolarises all of them and can cause **hyperkalaemic cardiac arrest**. Risk is generally taken to begin around **48-72 h** after the insult and to persist for months. **Use rocuronium.** Dose notes by branch:\n- **GBS, botulism, tick paralysis, critical-illness weakness, spinal cord injury:** rocuronium at a full RSI dose (**~1.2 mg/kg**); succinylcholine contraindicated.\n- **Myasthenia gravis:** the mirror image — MG patients are **resistant** to succinylcholine and **markedly sensitive** to non-depolarisers; rocuronium at roughly **1/3 to 1/2** the usual dose, with **sugammadex** available.\n- **LEMS:** exquisitely sensitive to **both** classes; expect prolonged paralysis and plan for it.',
    citation: [1, 7, 8, 12],
    next: 'pmw-reassess',
  },
  {
    id: 'pmw-reassess',
    type: 'question',
    module: 3,
    title: 'Reassess After the Bundle',
    body: 'After bedside mechanics, the pattern exam, and initial labs/ECG — where does the patient stand?',
    options: [
      { label: 'Declining mechanics / bulbar failure / crisis / lethal K⁺', description: 'Escalate: intubate + ICU', next: 'pmw-imaging', urgency: 'critical' },
      { label: 'Stable mechanics, cause identified / treatable', description: 'Move to disposition', next: 'pmw-disposition', urgency: 'routine' },
    ],
    citation: [1],
    summary: 'Declining VC/NIF, bulbar failure, or lethal dyskalemia → intubate + ICU; stable + diagnosed → disposition.',
  },

  // ============================================================
  // Module 4 — Imaging / Labs
  // ============================================================
  {
    id: 'pmw-imaging',
    type: 'info',
    module: 4,
    title: 'Imaging / Diagnostics',
    body: '**Match the test to the suspected level of the lesion:**\n- **Lumbar puncture** — GBS (albuminocytologic dissociation: high protein, normal cell count; may be normal in the first days).\n- **Nerve conduction studies / EMG** — confirm GBS (demyelinating), botulism (incremental response), MG (decremental response/jitter); usually inpatient/specialist.\n- **MRI brain/spine** — when a CNS or cord lesion is possible (focal deficit, UMN signs, sensory level); emergent for suspected cord compression.\n- **ECG + potassium (and repeat)** — dyskalemic paralysis and autonomic/arrhythmia monitoring.\n- **CK, electrolytes, TSH, renal function, UA** — myopathy/rhabdomyolysis and metabolic causes.\n- **CT chest/abdomen** — thymoma in MG; occult malignancy in inflammatory myopathy (specialist-directed).\n- Bedside VC/NIF is the most important "imaging" of all — it dictates the airway decision.',
    citation: [1],
    next: 'pmw-disposition',
  },

  // ============================================================
  // Module 5 — Disposition
  // ============================================================
  {
    id: 'pmw-disposition',
    type: 'question',
    module: 5,
    title: 'Disposition',
    body: 'Where does this patient go?',
    options: [
      { label: 'GBS / myasthenic crisis / botulism / intubated / lethal K⁺', description: 'ICU / admit', next: 'pmw-dispo-admit', urgency: 'critical' },
      { label: 'Stable neuromuscular process needing monitoring / evolving', description: 'Admit to monitored bed', next: 'pmw-dispo-observe', urgency: 'urgent' },
      { label: 'Reversible cause corrected / benign myopathy', description: 'Discharge with follow-up', next: 'pmw-dispo-discharge', urgency: 'routine' },
    ],
    citation: [1],
    summary: 'ICU/admit crises and intubated/lethal-K patients; monitored bed for evolving processes; discharge corrected reversible causes.',
  },
  {
    id: 'pmw-dispo-admit',
    type: 'result',
    module: 5,
    title: 'ICU / Admit',
    body: '**ICU / admit** the neuromuscular emergency.\n\n- **GBS / myasthenic crisis / botulism** → ICU or step-down with continuous respiratory monitoring, immunotherapy/antitoxin, and airway management.\n- **Any intubated patient** → ICU; anticipate prolonged ventilation in botulism.\n- **Lethal dyskalemia** → monitored bed with continuous ECG until corrected and stable.\n- Neurology (and public health for botulism) involved; ongoing serial mechanics and supportive care.',
    recommendation: 'ICU/step-down for GBS/MG crisis/botulism/intubated/lethal-K; continuous respiratory + cardiac monitoring, immunotherapy/antitoxin, specialist involvement.',
    citation: [1],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'pmw-dispo-observe',
    type: 'result',
    module: 5,
    title: 'Admit to a Monitored Bed',
    body: '**Admission to a monitored bed** for the evolving or uncertain neuromuscular process — e.g., early GBS with stable mechanics, borderline myasthenia needing serial VC/NIF, or tick paralysis after removal awaiting improvement.\n\n- Serial respiratory mechanics and neuro exams; low threshold to escalate to the ICU.\n- Complete the diagnostic workup (LP/NCS/MRI) and involve neurology before disposition.\n- Do not discharge an evolving neuromuscular weakness home.',
    recommendation: 'Monitored-bed admission with serial mechanics/neuro exams and a low escalation threshold; complete workup with neurology.',
    citation: [1],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'pmw-dispo-discharge',
    type: 'result',
    module: 5,
    title: 'Discharge',
    body: '**Discharge** only when the cause is reversible and corrected and respiratory function is normal.\n\n- **Corrected dyskalemia** with a clear trigger, normal repeat ECG, and resolved weakness → discharge with electrolyte/endocrine follow-up and trigger counseling.\n- **Benign/stable myopathy** (e.g., statin myopathy after stopping the drug, mild self-limited myositis) → discharge with the appropriate outpatient workup and referral.\n- Provide explicit return precautions: any recurrence of weakness, shortness of breath, difficulty swallowing/speaking, or palpitations → return immediately.\n- Written return precautions and a named follow-up.\n\n**⚠️ Three discharge traps on this hub:**\n1. **"Statin myopathy after stopping the drug" is only benign if it is actually getting better.** **Anti-HMGCR immune-mediated necrotizing myopathy progresses after the statin is withdrawn**, with a persistently high or rising CK weeks to months later, and it needs immunosuppression. Any patient discharged with a statin-attributed myopathy needs a **named follow-up with a repeat CK**, and explicit instructions to return if weakness worsens or does not improve off the drug.\n2. **Thyrotoxic periodic paralysis recurs.** A corrected potassium is not a treated disease — **send a TSH before discharge** and arrange endocrine follow-up, because the attacks recur (and the repletion given for the last one can rebound) until the thyrotoxicosis is treated.\n3. **Do not discharge on a single normal set of respiratory mechanics.** GBS, myasthenia and tick paralysis all evolve over hours to days. If the trajectory is not yet clear, that is a monitored bed, not a discharge.',
    recommendation: 'Discharge only reversible, corrected causes with normal breathing; outpatient workup + strict neuromuscular/respiratory return precautions. Statin myopathy needs a repeat CK and named follow-up (anti-HMGCR IMNM progresses off the drug); send a TSH before discharging hypokalemic periodic paralysis.',
    citation: [1, 14, 16],
    confidence: 'recommended',
  },
];

export const PROXIMAL_WEAKNESS_HUB_CRITICAL_ACTIONS = [
  { text: 'Sick Check first — acute neuromuscular weakness is an airway/breathing emergency; get bedside VC/NIF early', nodeId: 'pmw-sick-check' },
  { text: 'Ascending symmetric areflexic weakness → GBS: serial VC/NIF with early intubation + IVIG or plasma exchange (no steroids)', nodeId: 'pmw-gbs-entry' },
  { text: 'Descending bulbar-first weakness + dilated pupils + afebrile → botulism: early antitoxin via public health + airway support', nodeId: 'pmw-botulism-entry' },
  { text: 'Acute flaccid weakness → stat potassium + ECG; correct dyskalemia cautiously (rebound overshoot)', nodeId: 'pmw-periodic-entry' },
  { text: 'Avoid succinylcholine in denervating weakness (GBS, botulism, tick paralysis, immobility >48-72 h) — hyperkalemic arrest; use rocuronium', nodeId: 'pmw-rescue' },
  { text: 'SpO2 and ABG fail late — intubate on trending VC/NIF and bulbar failure, not on gas exchange; hypercapnia is preterminal', nodeId: 'pmw-rescue' },
  { text: 'Proximal legs > arms with dry mouth and post-exercise facilitation → Lambert-Eaton: avoid NMBAs/Mg/CCBs and hunt small cell lung cancer', nodeId: 'pmw-lems-entry' },
];

export const PROXIMAL_WEAKNESS_HUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Khamees D, Meurer W. Approach to acute weakness. Emerg Med Clin North Am. 2021;39(1):173-180. PMID: 33218656.' },
  { num: 2, text: 'Leonhard SE, Mandarakas MR, Gondim FAA, et al. Diagnosis and management of Guillain-Barré syndrome in ten steps. Nat Rev Neurol. 2019;15(11):671-683. PMID: 31541214. Hughes RAC, Wijdicks EFM, Benson E, et al. Supportive care for patients with Guillain-Barré syndrome. Arch Neurol. 2005;62(8):1194-1198. PMID: 16087757.' },
  { num: 3, text: 'Narayanaswami P, Sanders DB, Wolfe G, et al. International Consensus Guidance for Management of Myasthenia Gravis: 2020 Update. Neurology. 2021;96(3):114-122. PMID: 33144515. (Supersedes Sanders DB, et al. Neurology. 2016;87(4):419-425, PMID 27358333.) Wendell LC, Levine JM. Myasthenic crisis. Neurohospitalist. 2011;1(1):16-22. PMID: 23983833.' },
  { num: 4, text: 'Rao AK, Sobel J, Chatham-Stephens K, Luquez C. Clinical Guidelines for Diagnosis and Treatment of Botulism, 2021. MMWR Recomm Rep. 2021;70(2):1-30. PMID: 33956777.' },
  { num: 5, text: 'Diaz JH. A comparative meta-analysis of tick paralysis in the United States and Australia. Clin Toxicol (Phila). 2015;53(9):874-883. PMID: 26359765. Edlow JA, McGillicuddy DC. Tick paralysis. Infect Dis Clin North Am. 2008;22(3):397-413. PMID: 18755381.' },
  { num: 6, text: 'Statland JM, Fontaine B, Hanna MG, et al. Review of the diagnosis and treatment of periodic paralysis. Muscle Nerve. 2018;57(4):522-530. PMID: 29125635. Weisberg LS. Management of severe hyperkalemia. Crit Care Med. 2008;36(12):3246-3251. PMID: 18936701.' },
  { num: 7, text: 'Lawn ND, Fletcher DD, Henderson RD, Wolter TD, Wijdicks EFM. Anticipating mechanical ventilation in Guillain-Barré syndrome. Arch Neurol. 2001;58(6):893-898. PMID: 11405803. (Original source of the "20/30/40 rule"; single-centre retrospective cohort, n=114, 1976-1996. A trigger to escalate and prepare, not a stand-alone intubation order.)' },
  { num: 8, text: 'Martyn JAJ, Richtsfeld M. Succinylcholine-induced hyperkalemia in acquired pathologic states: etiologic factors and molecular mechanisms. Anesthesiology. 2006;104(1):158-169. PMID: 16394702. (Extrajunctional and α7 acetylcholine-receptor up-regulation after denervation/immobility; basis for avoiding succinylcholine and for the myasthenia-gravis exception.)' },
  { num: 9, text: 'Kesner VG, Oh SJ, Dimachkie MM, Barohn RJ. Lambert-Eaton myasthenic syndrome. Neurol Clin. 2018;36(2):379-394. PMID: 29655456. Titulaer MJ, Lang B, Verschuuren JJGM. Lambert-Eaton myasthenic syndrome: from clinical characteristics to therapeutic strategies. Lancet Neurol. 2011;10(12):1098-1107. PMID: 22094130. Titulaer MJ, Maddison P, Sont JK, et al. Clinical Dutch-English LEMS tumour-association prediction score (DELTA-P) accurately predicts small-cell lung cancer in LEMS. J Clin Oncol. 2011;29(7):902-908. PMID: 21245427.' },
  { num: 10, text: 'van Doorn PA, Van den Bergh PYK, Hadden RDM, et al. European Academy of Neurology / Peripheral Nerve Society Guideline on diagnosis and treatment of Guillain-Barré syndrome. Eur J Neurol. 2023;30(12):3646-3674. PMID: 37814552. (Current standard: IVIG 0.4 g/kg/day × 5 days or plasma exchange; do not combine; corticosteroids are not recommended.)' },
  { num: 11, text: 'Khamees D, Meurer W. Approach to acute weakness. Emerg Med Clin North Am. 2021;39(1):173-180. PMID: 33218656.' },
  { num: 12, text: 'Seneviratne J, Mandrekar J, Wijdicks EFM, Rabinstein AA. Noninvasive ventilation in myasthenic crisis. Arch Neurol. 2008;65(1):54-58. PMID: 18195139. Rabinstein A, Wijdicks EFM. BiPAP in acute respiratory failure due to myasthenic crisis may prevent intubation. Neurology. 2002;59(10):1647-1649. PMID: 12451217. Wijdicks EFM, Roy TK. BiPAP in early Guillain-Barré syndrome may fail. Can J Neurol Sci. 2006;33(1):105-106. PMID: 16583732.' },
  { num: 13, text: 'Lin SH, Lin YF. Propranolol rapidly reverses paralysis, hypokalemia, and hypophosphatemia in thyrotoxic periodic paralysis. Am J Kidney Dis. 2001;37(3):620-623. PMID: 11228188. Cope TE, Samaraweera AP, Burn DJ. Thyrotoxic periodic paralysis: correct hypokalemia with caution. J Emerg Med. 2013;45(3):338-340. PMID: 23849367. Correia M, Darocki M, Hirashima ET. Changing management guidelines in thyrotoxic hypokalemic periodic paralysis. J Emerg Med. 2018;55(2):252-256. PMID: 29871829.' },
  { num: 14, text: 'Gulde A, Vidal L, Bruccoleri R. Thyrotoxic periodic paralysis: an under-recognized cause of paralysis in young Hispanic men. J Emerg Med. 2023;64(2):200-207. PMID: 36710091. Patel H, Wilches LV, Guerrero J. Thyrotoxic periodic paralysis: diversity in America. J Emerg Med. 2014;46(6):760-762. PMID: 24315723.' },
  { num: 15, text: 'Kodadek L, Carmichael SP 2nd, Seshadri A, Pathak A, Hoth J, Appelbaum R, Michetti CP, Gonzalez RP. Rhabdomyolysis: an American Association for the Surgery of Trauma Critical Care Committee Clinical Consensus Document. Trauma Surg Acute Care Open. 2022;7(1):e000836. PMID: 35136842. PMCID: PMC8804685. doi:10.1136/tsaco-2021-000836. Bosch X, Poch E, Grau JM. Rhabdomyolysis and acute kidney injury. N Engl J Med. 2009;361(1):62-72. PMID: 19571284. doi:10.1056/NEJMra0801327. Scharman EJ, Troutman WG. Prevention of kidney injury following rhabdomyolysis: a systematic review. Ann Pharmacother. 2013;47(1):90-105. PMID: 23324509. doi:10.1345/aph.1R215. Brown CV, Rhee P, Chan L, Evans K, Demetriades D, Velmahos GC. Preventing renal failure in patients with rhabdomyolysis: do bicarbonate and mannitol make a difference? J Trauma. 2004;56(6):1191-1196. PMID: 15211124. doi:10.1097/01.ta.0000130761.78627.10. (Primary source for "bicarbonate/mannitol are not routine": 2,083 trauma ICU admissions; among those with CK >5,000 U/L there was no difference in renal failure, dialysis or mortality with bicarbonate/mannitol.) Long B, Koyfman A, Gottlieb M. An evidence-based narrative review of the emergency department evaluation and management of rhabdomyolysis. Am J Emerg Med. 2019;37(3):518-523. PMID: 30630682. doi:10.1016/j.ajem.2018.12.061. (ED-scoped source for the CK >5x ULN diagnostic threshold and for the statement that bicarbonate, mannitol and loop diuretics lack strong outcome evidence. NOTE: Long et al. state a goal urine output of 300 mL/h; the 1-3 mL/kg/h target used on this node is the weight-indexed equivalent commonly quoted in the critical-care literature.)' },
  { num: 16, text: 'Anderson H, et al. Anti-HMGCR myopathy: observed ethnic differences in disease and disease outcomes. Rheumatology (Oxford). 2025;64(11):5629-5634. PMID: 40515650. Epelde F. Statin-associated muscle symptoms and myotoxicity: a clinically oriented narrative review. Medicina (Kaunas). 2026;62(6). PMID: 42356146. (Anti-HMGCR immune-mediated necrotizing myopathy progresses after statin withdrawal and requires immunosuppression.)' },
  { num: 17, text: 'Singer E, et al. Initial management and disposition of metastatic spinal cord compression in the emergency department. Ann Med. 2025;57(1):2568117. PMID: 41033840. Botterbush KS, et al. The use of corticosteroid treatment protocols in compressive epidural spinal metastases: current evidence. Spine (Phila Pa 1976). 2026 (Epub May 28). PMID: 42206376.' },
];

export const PROXIMAL_WEAKNESS_HUB_NODE_COUNT = PROXIMAL_WEAKNESS_HUB_NODES.length;

export const PROXIMAL_WEAKNESS_HUB_MODULE_LABELS = [
  'Sick Check',
  'Rule In / Rule Out',
  'Initial Bundle / Reassess',
  'Imaging / Labs',
  'Disposition',
];
