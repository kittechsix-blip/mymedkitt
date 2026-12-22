// myMedKitt — WingMan skill-surface: safety-critical gates + required-disambiguation
// registry + cross-consult references. (Additive; no change to existing clinical data.)
//
// This is the myMedKitt analog of my-vertigo-app's skill-gates.ts, adapted for the
// COORDINATOR shape (many consults, one skill). It encodes the WingMan doctrine
// (kittech-wingman/STANDARDS.md rules 16–23):
//
//   • SKILL_GATES — point-of-use forcing-function questions for "looks-benign/
//     looks-central-but-context-flips-it" traps. Wording lives here once; skill
//     templates reference by id ({{gate:<id>}}), never restate.
//   • REQUIRED_DISAMBIGUATIONS — node IDs (within a named tree) whose teaching MUST
//     reach the skill, keyed independently of any per-node flag → deletion fails the
//     build coverage check.
//   • CROSS_REFERENCES — known multi-consult interactions (Coordinator rule 14). This
//     is NEW clinical IP (not a single artifact in the app) → physician sign-off.
//
// ⚠️ SIGN-OFF REQUIRED (Andy, EM physician): every `prompt`, `note`, and the seed
// selection below is clinician-facing. Each is drafted as a faithful synthesis of
// existing app content (cited source nodes), asserts no NEW rule, and carries a
// `signedOff` flag. Do not ship a gate/cross-ref with signedOff:false to production.
//
// SIGN-OFF LOG (Andy Kitlowski, EM physician):
//   2026-05-29 — APPROVED: negative-ncct-does-not-exclude-sah,
//     negative-ct-does-not-exclude-posterior-stroke,
//     normal-score-imaging-does-not-exclude-nsti, normal-lactate-does-not-exclude-ami,
//     negative-troponin-does-not-exclude-stemi, stability-does-not-differentiate-vt-svt,
//     normal-pvr-does-not-exclude-ces, and cross-reference seizure-hyponatremia.
//   2026-05-29 — APPROVED (next tier): low-twist-does-not-exclude-testicular-torsion,
//     normal-doppler-does-not-exclude-ovarian-torsion, indeterminate-us-does-not-exclude-ectopic,
//     normal-cxr-does-not-exclude-airway-fb, normal-imaging-does-not-exclude-shunt-malfunction,
//     crystals-do-not-exclude-septic-arthritis, normal-urate-does-not-exclude-gout,
//     normal-cxr-does-not-exclude-dissection, normal-disc-does-not-exclude-optic-neuritis.
//   GATE SET COMPLETE for this scaffold: 16 gates + 1 cross-reference, all signed.
//   2026-07-18 — SHIP APPROVED (Andy, via conversation): promote fresh 351-consult
//     build to docs/skill/ (served Jun-23 build was missing 17 consults incl.
//     toxic-alcohols and carried superseded torsades Mg dosing + EXTRIP thresholds).
//     Gate set unchanged (16/16 byte-identical served vs fresh). The 17 newly
//     carried consults + 46 changed consults ship under the existing universal
//     gates. DEEP GATE-COVERAGE REVIEW of the 43 consults added/changed since
//     2026-05-29 sign-off is DUE ≤2026-07-25 (Bedside Proof plan, WS1) —
//     risk-tier first: torsion, limb-ischemia, hemoptysis, palpitations hubs.

export interface SkillGate {
  id: string;
  ruleId: string;
  /** Forcing-function question + the at-a-glance rule. Clinician-facing. */
  prompt: string;
  appliesWhen: string;
  doesNotApplyWhen: string;
  /** Canonical source of this gate's substance. */
  sourceTreeId: string;
  sourceNodeIds: string[];
  /** Consult ids whose generated reference must carry this gate inline (point-of-use). */
  appliesToConsults: string[];
  citations?: number[];
  signedOff?: boolean;
}

export const SKILL_GATES: Record<string, SkillGate> = {
  // Generalizes the "a negative test is falsely reassuring in the wrong context"
  // class to the coordinator level. Seed #1: SAH.
  "negative-ncct-does-not-exclude-sah": {
    id: "negative-ncct-does-not-exclude-sah",
    ruleId: "negative-ct-rules-out-sah",
    prompt:
      "Before treating a negative non-contrast head CT as ruling out subarachnoid hemorrhage, FIRST establish: (1) how long after headache ONSET was the CT, and (2) what is the pretest probability? A negative NCCT effectively excludes SAH ONLY when performed within ~6 hours of onset, read by a qualified reader, in a low-pretest-probability patient. Beyond ~6 hours, or with high pretest probability (thunderclap, peak within 1 minute, exertional onset, neck pain/stiffness), a negative CT does NOT exclude SAH — pursue LP (xanthochromia) or CTA. Do not discharge a thunderclap headache on a late or low-yield negative CT alone.",
    appliesWhen: "NCCT within ~6h of onset, qualified reader, low pretest probability.",
    doesNotApplyWhen: "CT >6h from onset, OR high pretest probability — LP/CTA required despite a negative CT.",
    sourceTreeId: "sah",
    // sah-ottawa carries the high-pretest descriptors; sah-ct the sensitivity window.
    sourceNodeIds: ["sah-early-neg", "sah-lp", "sah-ottawa", "sah-ct"],
    appliesToConsults: ["sah", "headache-hub"],
    signedOff: true,
  },
  // Seed #2: posterior-circulation stroke masquerading as peripheral vertigo (the
  // myMedKitt vertigo consult's central analog of the vertigo-app gate).
  "negative-ct-does-not-exclude-posterior-stroke": {
    id: "negative-ct-does-not-exclude-posterior-stroke",
    ruleId: "negative-ct-rules-out-posterior-stroke",
    prompt:
      "In a patient with acute vestibular syndrome (continuous vertigo), do NOT use a negative early CT (or even early MRI) to exclude posterior-circulation stroke. The decisive bedside data are the HINTS exam findings: any central HINTS finding — or a NORMAL head-impulse test in a patient with continuous spontaneous vertigo — points CENTRAL and warrants a stroke workup even when imaging is negative. Early DWI-MRI is falsely negative in a meaningful fraction of posterior strokes. Route on the exam, not on the early scan.",
    appliesWhen: "HINTS performed correctly in a patient with continuous vertigo + spontaneous nystagmus at rest.",
    doesNotApplyWhen: "Never rely on a negative early CT/MRI to discharge AVS — a central HINTS finding or normal head-impulse = central.",
    sourceTreeId: "vertigo",
    // vert-hints-check carries the "HINTS without spontaneous nystagmus is INVALID/DANGEROUS" guardrail.
    sourceNodeIds: ["vert-hints-central", "vert-hints-check"],
    appliesToConsults: ["vertigo", "dizziness-hub"],
    signedOff: true,
  },

  // ── Batch 2 (PENDING SIGN-OFF) — the top-5 "normal-result-is-falsely-reassuring"
  //    traps the verification surfaced. Each is a faithful synthesis of the cited
  //    source node; no new clinical claim. ───────────────────────────────────────

  "normal-score-imaging-does-not-exclude-nsti": {
    id: "normal-score-imaging-does-not-exclude-nsti",
    ruleId: "normal-lrinec-or-ct-rules-out-nsti",
    prompt:
      "Necrotizing soft-tissue infection is a CLINICAL/SURGICAL diagnosis. A normal or low LRINEC score does NOT rule out NSTI (it is an adjunct only, with a meaningful false-negative rate), and a normal CT does NOT exclude EARLY NSTI. If the exam is concerning — pain out of proportion, rapid progression, systemic toxicity, skin changes — do NOT let a reassuring score or scan delay surgical consultation and exploration. The decision to operate is driven by clinical suspicion, not by a score or imaging.",
    appliesWhen: "Score/imaging interpreted alongside a low-suspicion exam.",
    doesNotApplyWhen: "Concerning exam — a normal LRINEC or CT must NOT defer surgical consult/exploration.",
    sourceTreeId: "necrotizing-fasciitis",
    sourceNodeIds: ["nf-soft-signs", "nf-lrinec", "nf-imaging"],
    appliesToConsults: ["necrotizing-fasciitis", "peds-ssti", "painless-scrotal-swelling-hub", "unilateral-leg-swelling-hub", "hip-pain-hub"],
    signedOff: true,
  },
  "normal-lactate-does-not-exclude-ami": {
    id: "normal-lactate-does-not-exclude-ami",
    ruleId: "normal-lactate-rules-out-mesenteric-ischemia",
    prompt:
      "In suspected acute mesenteric ischemia, a normal lactate does NOT rule out AMI — lactate rises LATE, once transmural necrosis has occurred, so a normal value early is common and falsely reassuring. With pain out of proportion to exam and arterial risk factors, treat as AMI until proven otherwise: do not delay CT angiography or surgical/IR consultation while waiting on a 'reassuring' lactate.",
    appliesWhen: "Lactate interpreted late, with necrosis already present.",
    doesNotApplyWhen: "Early presentation — a normal lactate cannot exclude AMI; image and consult on clinical suspicion.",
    sourceTreeId: "mesenteric-ischemia",
    sourceNodeIds: ["ami-labs", "ami-start"],
    appliesToConsults: ["mesenteric-ischemia", "abdominal-pain-hub"],
    signedOff: true,
  },
  "negative-troponin-does-not-exclude-stemi": {
    id: "negative-troponin-does-not-exclude-stemi",
    ruleId: "negative-troponin-rules-out-stemi",
    prompt:
      "STEMI is an ECG diagnosis, not a troponin diagnosis. A negative troponin does NOT rule out STEMI — troponin can be normal early in an evolving infarct, and a STEMI on the ECG mandates immediate reperfusion regardless of the troponin value. Do not wait for or be reassured by an early negative troponin in a patient with ischemic symptoms and ST elevation; activate the cath lab / reperfusion pathway on the ECG.",
    appliesWhen: "Serial troponins interpreted in the full clinical + ECG context.",
    doesNotApplyWhen: "An early negative troponin must NOT delay reperfusion when the ECG shows STEMI.",
    sourceTreeId: "stemi",
    sourceNodeIds: ["stemi-start"],
    appliesToConsults: ["stemi", "chest-pain-hub"],
    signedOff: true,
  },
  "stability-does-not-differentiate-vt-svt": {
    id: "stability-does-not-differentiate-vt-svt",
    ruleId: "stability-means-svt",
    prompt:
      "Hemodynamic stability does NOT differentiate VT from SVT — patients can be awake and talking in sustained VT. A wide, regular complex tachycardia is VT until proven otherwise (pre-test probability of VT is high and rises with age, structural heart disease, and prior MI). Do not treat a stable wide-complex tachycardia as SVT (e.g., reflexive AV-nodal blockers) on the basis of stability; default to the VT pathway unless you have specific evidence otherwise.",
    appliesWhen: "Narrowing the differential with diagnostic ECG criteria (AV dissociation, fusion/capture beats).",
    doesNotApplyWhen: "Stability alone — it tells you nothing about VT vs SVT; treat wide+regular as VT until proven otherwise.",
    sourceTreeId: "wide-complex-tachycardia",
    sourceNodeIds: ["wct-start", "wct-pathognomonic"],
    appliesToConsults: ["wide-complex-tachycardia", "ventricular-tachycardia", "svt", "palpitations-hub"],
    signedOff: true,
  },
  "normal-pvr-does-not-exclude-ces": {
    id: "normal-pvr-does-not-exclude-ces",
    ruleId: "normal-pvr-rules-out-cauda-equina",
    prompt:
      "A low/normal post-void residual does NOT exclude cauda equina syndrome — about half of CES-Incomplete (CES-I) cases have a PVR <200 mL. PVR is helpful when POSITIVE (high volume raises CES odds), much less reliable when negative. Do not use a low PVR alone to rule out CES if there are bilateral symptoms, saddle anesthesia, bowel symptoms, or an absent bulbocavernosus reflex — proceed to urgent MRI on clinical suspicion.",
    appliesWhen: "An elevated PVR is being used to raise CES suspicion.",
    doesNotApplyWhen: "A low PVR with red-flag symptoms must NOT exclude CES — image urgently.",
    sourceTreeId: "cauda-equina",
    sourceNodeIds: ["ces-pvr", "ces-negative-mri"],
    appliesToConsults: ["cauda-equina", "low-back-pain", "back-pain-hub"],
    signedOff: true,
  },

  // ── Batch 3 (PENDING SIGN-OFF) — next tier of "normal-result-is-falsely-reassuring"
  //    traps, each a faithful synthesis of the cited source node. ──────────────────

  "low-twist-does-not-exclude-testicular-torsion": {
    id: "low-twist-does-not-exclude-testicular-torsion",
    ruleId: "low-twist-or-flow-rules-out-testicular-torsion",
    prompt:
      "A low TWIST score does NOT exclude testicular torsion in a classic scenario (sudden severe pain, vomiting, high-riding testis). Doppler flow can be preserved or intermittent — torsion that has detorsed shows flow, and 'pain resolved' is the classic reason a torsion is wrongly discharged (intermittent torsion rebounds). With a convincing history, obtain urgent urology consult / surgical exploration; do not let a low score or present flow defer it.",
    appliesWhen: "Risk score / Doppler interpreted alongside an equivocal history.",
    doesNotApplyWhen: "Classic history — a low TWIST or present/intermittent flow must NOT exclude torsion.",
    sourceTreeId: "testicular-torsion",
    sourceNodeIds: ["tt-low-risk", "tt-pitfalls", "tt-atypical-entry"],
    appliesToConsults: ["testicular-torsion", "painless-scrotal-swelling-hub"],
    signedOff: true,
  },
  "normal-doppler-does-not-exclude-ovarian-torsion": {
    id: "normal-doppler-does-not-exclude-ovarian-torsion",
    ruleId: "normal-doppler-rules-out-ovarian-torsion",
    prompt:
      "Pelvic ultrasound with Doppler is first-line for ovarian torsion, but normal arterial/venous flow does not rule out torsion — the ovary has dual blood supply and flow is often preserved early, so a 'normal Doppler' is falsely reassuring. With acute, severe, often intermittent pelvic pain (especially with an enlarged ovary or mass), pursue gynecology consult / surgical evaluation on clinical suspicion, not on Doppler alone.",
    appliesWhen: "Doppler interpreted with a low-suspicion presentation.",
    doesNotApplyWhen: "Convincing presentation — preserved flow must NOT exclude torsion.",
    sourceTreeId: "pelvic-pain-female-hub",
    sourceNodeIds: ["ppf-torsion"],
    appliesToConsults: ["pelvic-pain-female-hub", "abdominal-pain-hub"],
    signedOff: true,
  },
  "indeterminate-us-does-not-exclude-ectopic": {
    id: "indeterminate-us-does-not-exclude-ectopic",
    ruleId: "indeterminate-us-rules-out-ectopic",
    prompt:
      "In a pregnant patient with pain or bleeding, an indeterminate ultrasound (no definite intrauterine pregnancy) does NOT exclude ectopic pregnancy — it is a pregnancy of unknown location until proven intrauterine. Do not discharge as 'reassured' on an indeterminate scan; arrange the appropriate β-hCG trend + ultrasound follow-up and gynecology pathway, and treat instability as a possible ruptured ectopic regardless of the scan.",
    appliesWhen: "A definite intrauterine pregnancy is visualized.",
    doesNotApplyWhen: "Indeterminate/empty-uterus scan — does NOT exclude ectopic; treat as PUL.",
    sourceTreeId: "pelvic-pain-female-hub",
    sourceNodeIds: ["ppf-pregnant-bleeding"],
    appliesToConsults: ["pelvic-pain-female-hub", "first-trimester", "vaginal-bleeding-hub"],
    signedOff: true,
  },
  "normal-cxr-does-not-exclude-airway-fb": {
    id: "normal-cxr-does-not-exclude-airway-fb",
    ruleId: "normal-cxr-rules-out-airway-fb",
    prompt:
      "In a child with concern for an aspirated/airway foreign body, a normal chest X-ray does NOT exclude airway FB — most aspirated objects (food, plastic) are radiolucent, and early films can be normal. With a suggestive history (witnessed choking, sudden cough/wheeze, focal findings), pursue the airway-FB pathway (bronchoscopy evaluation) regardless of a normal radiograph.",
    appliesWhen: "Imaging interpreted with a low-suspicion, well-appearing history.",
    doesNotApplyWhen: "Suggestive history — a normal CXR must NOT exclude airway FB.",
    sourceTreeId: "peds-foreign-body",
    sourceNodeIds: ["peds-fb-start", "peds-fb-airway-imaging"],
    appliesToConsults: ["peds-foreign-body"],
    signedOff: true,
  },
  "normal-imaging-does-not-exclude-shunt-malfunction": {
    id: "normal-imaging-does-not-exclude-shunt-malfunction",
    ruleId: "normal-imaging-rules-out-shunt-malfunction",
    prompt:
      "In a VP-shunt patient, normal ventricular size on CT does NOT exclude shunt malfunction — ventricles may not enlarge (slit-ventricle syndrome, non-compliant ventricles), and a normal-feeling shunt does not exclude obstruction. With symptoms of raised ICP (headache, vomiting, lethargy, vision change), pursue the malfunction pathway (shunt series, neurosurgery) on clinical grounds even when imaging looks normal.",
    appliesWhen: "Imaging interpreted with a reassuring clinical picture and a known compliant baseline.",
    doesNotApplyWhen: "ICP symptoms — normal ventricular size / normal-feeling shunt must NOT exclude malfunction.",
    sourceTreeId: "vp-shunt",
    sourceNodeIds: ["vps-imaging", "vps-physical-exam", "vps-summary"],
    appliesToConsults: ["vp-shunt"],
    signedOff: true,
  },
  "crystals-do-not-exclude-septic-arthritis": {
    id: "crystals-do-not-exclude-septic-arthritis",
    ruleId: "crystals-rule-out-septic-arthritis",
    prompt:
      "Finding crystals on joint aspiration does NOT exclude a concurrent septic joint — gout/CPPD and infection can coexist (dual diagnosis), and a septic joint is limb-threatening. Do not stop at 'it's just gout' when crystals are present: if the synovial cell count, clinical picture, or risk factors suggest infection, send/await culture and treat empirically for septic arthritis. Crystals are not protective.",
    appliesWhen: "Crystals interpreted with a low-infection-risk picture and reassuring cell count.",
    doesNotApplyWhen: "Any infection concern — crystals do NOT exclude a septic joint; treat empirically.",
    sourceTreeId: "gout",
    sourceNodeIds: ["gout-when-aspirate", "gout-septic-concern"],
    appliesToConsults: ["gout", "approach-to-arthritis", "septic-arthritis", "acute-monoarthritis-hub"],
    signedOff: true,
  },
  "normal-urate-does-not-exclude-gout": {
    id: "normal-urate-does-not-exclude-gout",
    ruleId: "normal-urate-rules-out-gout",
    prompt:
      "A normal serum uric acid does NOT exclude acute gout — urate can be NORMAL during an acute flare in up to ~40% of cases (it often drops during the attack). Do not rule out gout on a normal urate; diagnose on the clinical picture and, where needed, arthrocentesis with crystal analysis (and remember crystals don't exclude infection).",
    appliesWhen: "Urate interpreted between flares for chronic management.",
    doesNotApplyWhen: "During an acute flare — a normal urate must NOT exclude gout.",
    sourceTreeId: "gout",
    sourceNodeIds: ["gout-serum-urate"],
    appliesToConsults: ["gout", "approach-to-arthritis", "acute-monoarthritis-hub"],
    signedOff: true,
  },
  "normal-cxr-does-not-exclude-dissection": {
    id: "normal-cxr-does-not-exclude-dissection",
    ruleId: "normal-cxr-rules-out-aortic-dissection",
    prompt:
      "A normal chest X-ray does NOT rule out aortic dissection — a substantial fraction have a normal mediastinum on CXR. With a compelling story (tearing/migrating pain, pulse or BP differential, neuro deficit + pain, malperfusion), pursue CT angiography on clinical suspicion; do not be reassured by a normal CXR (or a normal D-dimer used in isolation).",
    appliesWhen: "CXR interpreted with a low-risk story and ADD-RS low.",
    doesNotApplyWhen: "Compelling story / high-risk features — a normal CXR must NOT exclude dissection.",
    sourceTreeId: "aortic-dissection",
    sourceNodeIds: ["dissect-immediate-workup", "dissect-imaging"],
    appliesToConsults: ["aortic-dissection", "chest-pain-hub"],
    signedOff: true,
  },
  "normal-disc-does-not-exclude-optic-neuritis": {
    id: "normal-disc-does-not-exclude-optic-neuritis",
    ruleId: "normal-disc-rules-out-optic-neuritis",
    prompt:
      "A normal optic disc on fundoscopy does NOT rule out optic neuritis — two-thirds are retrobulbar (the disc looks normal; 'the patient sees nothing and the doctor sees nothing'). With subacute monocular vision loss, pain on eye movement, a relative afferent pupillary defect, or dyschromatopsia, pursue the ON pathway (MRI orbits with gad/fat-sat, neuro/ophtho) even with a normal-appearing disc.",
    appliesWhen: "Disc exam interpreted with a non-suggestive presentation.",
    doesNotApplyWhen: "Suggestive features (RAPD, painful EOM, dyschromatopsia) — a normal disc must NOT exclude ON.",
    sourceTreeId: "optic-neuritis",
    sourceNodeIds: ["on-confirm", "on-mri"],
    appliesToConsults: ["optic-neuritis", "optic-neuropathy-hub", "monocular-vision-loss-hub"],
    signedOff: true,
  },

  // ── 2026-07-18 deep gate-review (Andy-signed, 47-consult post-signoff surface) ──
  "no-reduction-if-strangulation-concern": {
    id: "no-reduction-if-strangulation-concern",
    ruleId: "incarcerated-hernia-should-always-be-reduced",
    prompt:
      "Before attempting taxis (manual reduction) of an incarcerated inguinoscrotal hernia, FIRST ask: is there ANY concern for strangulation — severe tenderness, skin changes/discoloration, or systemic toxicity? A single gentle taxis attempt is reasonable ONLY for an incarcerated hernia WITHOUT signs of strangulation. If strangulation is suspected, do NOT attempt reduction — reducing dead bowel back into the abdomen is dangerous; go to emergent general-surgery consult, and work up suspected bowel ischemia (pain out of proportion, acidosis, peritonism) on the mesenteric-ischemia pathway.",
    appliesWhen: "Incarcerated hernia with NO signs of strangulation — a single gentle taxis attempt is reasonable.",
    doesNotApplyWhen: "Any concern for strangulation (severe tenderness, skin changes, systemic toxicity) — do NOT attempt reduction; emergent surgery.",
    sourceTreeId: "painless-scrotal-swelling-hub",
    sourceNodeIds: ["psm-hernia-entry", "psm-hernia-verdict"],
    appliesToConsults: ["painless-scrotal-swelling-hub"],
    citations: [1],
    signedOff: true,
  },
  "palpable-pulses-do-not-exclude-limb-ischemia": {
    id: "palpable-pulses-do-not-exclude-limb-ischemia",
    ruleId: "palpable-pulse-rules-out-limb-ischemia",
    prompt:
      "A palpable proximal pulse does NOT exclude acute limb ischemia, and acute leg paralysis does NOT guarantee a neurologic cause. A saddle embolus at the aortic bifurcation can leave the femoral pulses palpable while the limb is threatened distally, and it can itself cause paraplegia via cauda equina ischemia — so an apparently 'pure neuro' leg (cord/cauda equina) may actually be vascular. Before anchoring on either a reassuring proximal pulse OR a neurologic diagnosis, assess distal perfusion and pedal arterial/venous Doppler signals and hunt the vascular cause when the story fits.",
    appliesWhen: "Perfusion and Doppler assessed distal to the suspected occlusion, and a vascular cause is considered for acute leg paralysis.",
    doesNotApplyWhen: "A palpable proximal (femoral) pulse or an apparent neuro cause must NOT exclude ALI — check distal Doppler/perfusion first.",
    sourceTreeId: "ischemic-limb",
    sourceNodeIds: ["il-embolic-thrombotic", "il-mimics", "il-start"],
    appliesToConsults: ["ischemic-limb", "cauda-equina", "low-back-pain", "back-pain-hub", "generalized-weakness-hub"],
    citations: [3, 16],
    signedOff: true,
  },
  "audible-doppler-or-mottling-do-not-classify-rutherford-alone": {
    id: "audible-doppler-or-mottling-do-not-classify-rutherford-alone",
    ruleId: "audible-doppler-or-mottling-classifies-rutherford-alone",
    prompt:
      "Do NOT assign a Rutherford category from a single finding. The category is set by the motor AND sensory exam together with BOTH the arterial and venous Doppler signals — an audible pedal signal may be VENOUS (present in IIa and IIb), so 'a signal is audible' does not mean the limb is viable (Category I). Likewise, reticular skin mottling that still BLANCHES is salvageable, whereas fixed, non-blanching staining marks an irreversible (Category III) limb. Classify on the full exam plus both Doppler signals plus blanching, never on one data point.",
    appliesWhen: "Rutherford category assigned from the full motor/sensory exam plus both arterial and venous Doppler and skin blanching.",
    doesNotApplyWhen: "A single audible signal or the mere presence of mottling must NOT set the Rutherford category alone.",
    sourceTreeId: "ischemic-limb",
    sourceNodeIds: ["il-rutherford", "il-cat3", "il-cat2b", "il-embolic-thrombotic", "il-acute-chronic"],
    appliesToConsults: ["ischemic-limb"],
    citations: [1, 3, 6, 9],
    signedOff: true,
  },
  "compartment-syndrome-is-clinical-diagnosis": {
    id: "compartment-syndrome-is-clinical-diagnosis",
    ruleId: "absolute-compartment-pressure-rules-out-compartment-syndrome",
    prompt:
      "Post-reperfusion compartment syndrome is primarily a CLINICAL diagnosis (pain out of proportion, pain on passive stretch) — do not wait for, or be reassured by, an absolute compartment pressure. When pressures are measured, use the DELTA pressure (diastolic BP minus compartment pressure): a delta <30 mmHg is more reliable than an absolute compartment pressure >30 mmHg, and after prolonged ischemia clinicians apply an even lower threshold. Fasciotomy is the treatment for clinically evident compartment syndrome; a 'normal-looking' absolute number does not exclude it.",
    appliesWhen: "Delta pressure (diastolic BP minus compartment pressure) interpreted alongside the clinical exam.",
    doesNotApplyWhen: "A reassuring absolute compartment pressure must NOT exclude a clinically evident compartment syndrome.",
    sourceTreeId: "ischemic-limb",
    sourceNodeIds: ["il-reperfusion"],
    appliesToConsults: ["ischemic-limb"],
    citations: [5, 18],
    signedOff: true,
  },
  "normal-cxr-does-not-exclude-serious-cause-hemoptysis": {
    id: "normal-cxr-does-not-exclude-serious-cause-hemoptysis",
    ruleId: "normal-cxr-rules-out-serious-cause-hemoptysis",
    prompt:
      "In a patient with hemoptysis, a normal chest X-ray does NOT exclude a serious cause — malignancy, bronchiectasis, AVM, aspergilloma, and early infection can all bleed with a normal or near-normal film. Do not treat a normal CXR as clearance: obtain CT chest (or CT angiography) for anything beyond simple bronchitis, and specifically for smokers 40 or older, weight loss, recurrent bleeding, or a suspected mass. Malignancy can present with a single small bleed and a normal X-ray — complete the outpatient workup even after the bleeding stops.",
    appliesWhen: "CXR interpreted in a young, low-risk patient with clear acute bronchitis and no red flags.",
    doesNotApplyWhen: "Smoker 40 or older, weight loss, recurrent bleeding, or a suspected mass — a normal CXR must NOT defer CT chest/workup.",
    sourceTreeId: "hemoptysis-hub",
    sourceNodeIds: ["hmp-imaging", "hmp-exc-infection", "hmp-dispo-discharge", "hmp-rescue"],
    appliesToConsults: ["hemoptysis-hub"],
    citations: [1, 2, 6],
    signedOff: true,
  },
  "hemoptysis-does-not-preclude-anticoagulating-pe": {
    id: "hemoptysis-does-not-preclude-anticoagulating-pe",
    ruleId: "hemoptysis-precludes-anticoagulating-pe",
    prompt:
      "In a confirmed PE presenting with hemoptysis, minor infarct-related hemoptysis does NOT automatically preclude anticoagulation — the infarct bleeding is usually self-limited, and a confirmed PE still needs treatment. The calculus FLIPS with massive/brisk hemoptysis: there, anticoagulation is relatively contraindicated — treat the bleeding first, weigh clot burden versus bleeding, consider an IVC filter, and involve pulmonary/hematology. Decide on the VOLUME and rate of the bleeding, not on the mere presence of hemoptysis.",
    appliesWhen: "Minor, self-limited infarct-related hemoptysis with a confirmed PE.",
    doesNotApplyWhen: "Massive/brisk hemoptysis — anticoagulation is relatively contraindicated; treat the bleed first, consider IVC filter, involve pulm/heme.",
    sourceTreeId: "hemoptysis-hub",
    sourceNodeIds: ["hmp-exc-pe"],
    appliesToConsults: ["hemoptysis-hub"],
    citations: [5],
    signedOff: true,
  },
  "frothy-does-not-exclude-true-hemoptysis": {
    id: "frothy-does-not-exclude-true-hemoptysis",
    ruleId: "frothy-edema-excludes-true-hemoptysis",
    prompt:
      "When hemoptysis looks cardiogenic — pink, frothy sputum with orthopnea, PND, and edema — treat the pump, but do NOT let the frothy-edema picture close the door on true hemoptysis. Frothy pink edema fluid is not the same as bronchial hemorrhage, yet mitral stenosis and severe pulmonary venous hypertension can cause frank bleeding; keep true hemoptysis on the differential if the bleeding is frank or recurrent. New AF + hemoptysis + a diastolic murmur points to mitral stenosis — get an echo.",
    appliesWhen: "A clearly cardiogenic pulmonary-edema picture with pink frothy secretions.",
    doesNotApplyWhen: "Frank or recurrent bleeding — keep true hemoptysis on the differential (e.g., mitral stenosis) even when edema is present.",
    sourceTreeId: "hemoptysis-hub",
    sourceNodeIds: ["hmp-exc-cardiac"],
    appliesToConsults: ["hemoptysis-hub"],
    citations: [1],
    signedOff: true,
  },
  "no-cardioversion-of-unknown-duration-af": {
    id: "no-cardioversion-of-unknown-duration-af",
    ruleId: "unknown-duration-af-safe-to-cardiovert",
    prompt:
      "Before electrically or chemically cardioverting atrial fibrillation, FIRST establish the duration of the current episode. AF of onset under 48 hours differs from AF of unknown or 48-hour-or-longer duration, which changes cardioversion safety. Do NOT cardiovert AF of unknown or >=48 h duration without first addressing thromboembolic (stroke) risk — therapeutic anticoagulation and/or a TEE to exclude atrial thrombus — because unguided cardioversion can dislodge a clot and cause an embolic stroke. The ONE exception is hemodynamic instability driven by the arrhythmia, where immediate synchronized cardioversion takes priority; instability is not license to electively cardiovert an unknown-duration AF.",
    appliesWhen: "Stable AF with a clearly documented onset <48h, OR after thromboembolic risk has been addressed (therapeutic anticoagulation / TEE excluding thrombus).",
    doesNotApplyWhen: "Unstable patient whose instability is caused by the arrhythmia — immediate synchronized cardioversion takes priority over the duration/anticoagulation question.",
    sourceTreeId: "palpitations-hub",
    sourceNodeIds: ["palp-exc-af"],
    appliesToConsults: ["palpitations-hub"],
    citations: [5],
    signedOff: true,
  },
  "normal-interictal-ecg-does-not-exclude-dangerous-arrhythmia": {
    id: "normal-interictal-ecg-does-not-exclude-dangerous-arrhythmia",
    ruleId: "normal-interictal-ecg-rules-out-dangerous-arrhythmia",
    prompt:
      "In a patient with palpitations, a normal ECG obtained when the patient is asymptomatic (between episodes) does NOT exclude a dangerous paroxysmal arrhythmia — the diagnostic rhythm is usually intermittent, so the single highest-yield action is to capture a 12-lead and rhythm strip WHILE the patient is symptomatic. Do not let a normal interictal ECG reassure you past the red-flag history: syncope with the palpitations, exertional palpitations, family history of sudden cardiac death, or known structural heart disease each mandate continuous monitoring and cardiology workup regardless of a normal tracing. Discharge only when the ECG is normal AND there are no red flags.",
    appliesWhen: "A rhythm was captured during symptoms, OR a normal ECG in a patient with NO red-flag history (no syncope, not exertional, no family SCD, no structural heart disease).",
    doesNotApplyWhen: "Red-flag history (syncope with palpitations, exertional palpitations, family SCD, structural heart disease) or an abnormal substrate — a normal interictal ECG must NOT defer monitoring/cardiology workup.",
    sourceTreeId: "palpitations-hub",
    sourceNodeIds: ["palp-start", "palp-rescue", "palp-rescue-reassess", "palp-dispo-discharge"],
    appliesToConsults: ["palpitations-hub"],
    citations: [1, 2],
    signedOff: true,
  },
  "corrected-glucose-does-not-clear-sulfonylurea-hypoglycemia": {
    id: "corrected-glucose-does-not-clear-sulfonylurea-hypoglycemia",
    ruleId: "dextrose-bolus-corrects-sulfonylurea-hypoglycemia",
    prompt:
      "When a dextrose bolus corrects the glucose and stops a hypoglycemic seizure, do NOT treat the episode as resolved if the cause is a sulfonylurea or long-acting insulin — these rebound. A single bolus is not definitive: recheck glucose at 15 minutes, start a dextrose infusion if the cause persists, add octreotide for sulfonylurea, and admit to treat the source. Give thiamine before or with dextrose in alcoholic/malnourished patients; never delay dextrose for hypoglycemia.",
    appliesWhen: "Hypoglycemia from a short-acting cause fully corrected, patient at baseline, low rebound risk.",
    doesNotApplyWhen: "Sulfonylurea or long-acting insulin — a single dextrose bolus is not definitive; dextrose infusion + admission (octreotide for sulfonylurea) required.",
    sourceTreeId: "seizure-hub",
    sourceNodeIds: ["sz-exc-hypoglycemia"],
    appliesToConsults: ["seizure-hub"],
    signedOff: true,
  },
  "pnes-features-do-not-exclude-true-seizure": {
    id: "pnes-features-do-not-exclude-true-seizure",
    ruleId: "pnes-features-exclude-true-seizure",
    prompt:
      "Non-physiologic features (forced eye closure, pelvic thrusting, asynchronous movements, retained awareness, no postictal phase) SUGGEST but never PROVE PNES — and a normal lactate is suggestive, not diagnostic. Before labeling any event psychogenic, check a glucose and exclude true seizure and status; frontal-lobe epilepsy can mimic PNES, and the definitive diagnosis is video-EEG, not the ED exam. The cost of a missed real seizure is far higher than a missed PNES.",
    appliesWhen: "Suggestive features interpreted only after glucose checked and true seizure/status excluded.",
    doesNotApplyWhen: "Never label PNES on features (or a normal lactate) alone — check glucose and exclude true seizure/status first.",
    sourceTreeId: "seizure-hub",
    sourceNodeIds: ["sz-exc-pnes", "sz-exclusions"],
    appliesToConsults: ["seizure-hub", "pnes", "status-epilepticus"],
    signedOff: true,
  },
  "postictal-state-does-not-explain-persistent-deficit": {
    id: "postictal-state-does-not-explain-persistent-deficit",
    ruleId: "postictal-state-explains-persistent-deficit",
    prompt:
      "A persistent focal deficit or failure to return to baseline after a seizure is NOT 'just postictal Todd's paralysis' until you have imaged and excluded a structural/infectious cause and non-convulsive status. Do not attribute an ongoing deficit or persistent altered mentation to the postictal state: get an emergent non-contrast CT head, get an EEG to rule out non-convulsive status, and re-enter the time-critical exclusions. Admit anyone who does not return to baseline.",
    appliesWhen: "Deficit clearly resolving and patient returning to baseline — a brief, self-limited Todd's paralysis.",
    doesNotApplyWhen: "Persistent focal deficit or persistent altered mentation — image, EEG for non-convulsive status; do NOT call it postictal.",
    sourceTreeId: "seizure-hub",
    sourceNodeIds: ["sz-exc-structural", "sz-rescue-reassess", "sz-dispo-admit"],
    appliesToConsults: ["seizure-hub", "status-epilepticus"],
    signedOff: true,
  },
  "withdrawal-label-does-not-defer-imaging": {
    id: "withdrawal-label-does-not-defer-imaging",
    ruleId: "withdrawal-label-defers-imaging",
    prompt:
      "Do NOT anchor on 'alcohol withdrawal' and defer imaging. A drinker with a first-ever seizure or any focal features still needs a CT — attributing every seizure in a drinker to withdrawal misses subdural (from a fall), CNS infection, hyponatremia, and hypoglycemia. Withdrawal seizures are typically 1-2 brief generalized fits 6-48 h after the last drink; phenytoin does not prevent them, and thiamine goes in before or with dextrose (never delay dextrose for hypoglycemia).",
    appliesWhen: "Typical withdrawal seizure — known pattern, non-focal, prior identical fits, no first-ever or focal red flag.",
    doesNotApplyWhen: "First-ever seizure or focal features in a drinker — image; do NOT anchor on withdrawal.",
    sourceTreeId: "seizure-hub",
    sourceNodeIds: ["sz-exc-etoh"],
    appliesToConsults: ["seizure-hub"],
    signedOff: true,
  },
  "normal-osmolar-gap-does-not-exclude-toxic-alcohol": {
    id: "normal-osmolar-gap-does-not-exclude-toxic-alcohol",
    ruleId: "normal-osmolar-gap-rules-out-toxic-alcohol",
    prompt:
      "Before treating a normal (or 'not-elevated') osmolar gap as ruling out toxic-alcohol ingestion, FIRST establish the TIME since ingestion. The osmolar gap is elevated EARLY, when the parent alcohol is still present, but FALLS toward normal LATE as the parent is metabolized to its toxic acids — so a normal osmolar gap can coexist with a rising anion-gap metabolic acidosis. A normal osmolar gap does NOT exclude methanol or ethylene glycol toxicity in a late presentation; use the inverse relationship between osmolar and anion gap to judge timing, and treat/consult on clinical suspicion, levels, and the anion gap rather than on a reassuring osmolar gap alone.",
    appliesWhen: "Early presentation with the parent alcohol still present — an elevated osmolar gap is being used to raise suspicion.",
    doesNotApplyWhen: "Late presentation — the osmolar gap may be normal despite ongoing toxicity; a rising anion-gap acidosis is the clue, and a normal osmolar gap must NOT exclude toxic alcohol.",
    sourceTreeId: "toxic-alcohols",
    sourceNodeIds: ["tox-alc-workup", "tox-alc-identify"],
    appliesToConsults: ["toxic-alcohols"],
    citations: [1, 2],
    signedOff: true,
  },
  "negative-ddimer-does-not-exclude-pe-high-probability": {
    id: "negative-ddimer-does-not-exclude-pe-high-probability",
    ruleId: "negative-ddimer-rules-out-pe",
    prompt:
      "Before using a D-dimer (or PERC) to rule out pulmonary embolism, FIRST establish the pretest probability with a validated score (Wells). D-dimer and PERC are valid ONLY in LOW/unlikely pretest probability (Wells 4 or less). In HIGH/likely pretest probability (Wells >4), a negative D-dimer does NOT exclude PE and PERC does not apply -- go straight to CTPA and do not order or be reassured by a D-dimer. Anchor the lane on pretest probability, not on the D-dimer.",
    appliesWhen: "LOW/unlikely pretest probability (Wells 4 or less) -- PERC or age-adjusted D-dimer may rule out PE with no further imaging.",
    doesNotApplyWhen: "HIGH/likely pretest probability (Wells >4) -- a negative D-dimer must NOT exclude PE and PERC does not apply; go directly to CTPA.",
    sourceTreeId: "chest-pain-hub",
    sourceNodeIds: ["cp-pe-entry", "cp-pe-perc", "cp-pe-verdict"],
    appliesToConsults: ["chest-pain-hub"],
    citations: [4, 5, 6],
    signedOff: true,
  },
  "diffuse-ste-does-not-mean-benign-pericarditis": {
    id: "diffuse-ste-does-not-mean-benign-pericarditis",
    ruleId: "diffuse-ste-means-benign-pericarditis",
    prompt:
      "Diffuse ST elevation is NOT automatically benign pericarditis. Before labeling widespread STE as pericarditis, FIRST exclude STEMI/OMI (regional STE with reciprocal change, de Winter, Wellens, new LBBB) and pericardial tamponade -- both can mimic or coexist. Pericarditis is a clinical diagnosis (at least 2 of: pleuritic positional pain, friction rub, widespread STE/PR depression, new/worsening effusion); do not anchor on the ECG alone. A troponin rise with LV dysfunction points to myocarditis (admit); hypotension/JVD/pulsus points to tamponade.",
    appliesWhen: "Widespread STE meeting at least 2 pericarditis features AFTER STEMI and tamponade have been excluded.",
    doesNotApplyWhen: "Diffuse STE alone -- it does NOT confirm benign pericarditis; exclude STEMI, tamponade, and myocarditis first.",
    sourceTreeId: "chest-pain-hub",
    sourceNodeIds: ["cp-peri-entry", "cp-peri-verdict", "cp-acs-entry"],
    appliesToConsults: ["chest-pain-hub", "pericarditis"],
    citations: [1, 13, 14],
    signedOff: true,
  },
  "negative-ddimer-does-not-exclude-high-prob-pe": {
    id: "negative-ddimer-does-not-exclude-high-prob-pe",
    ruleId: "negative-ddimer-rules-out-high-prob-pe",
    prompt:
      "Before using a negative/normal D-dimer to rule out pulmonary embolism, FIRST fix the pretest probability tier. D-dimer is only a valid rule-out in LOW (PERC-ineligible, age-adjusted cutoff) or INTERMEDIATE probability. In HIGH pretest probability (Wells >4 or revised Geneva >=11), a negative D-dimer does NOT rule out PE and only delays diagnosis - go straight to CTPA (or V/Q if contrast-contraindicated). Do not order or be reassured by a D-dimer in the wrong tier; anchor the workup on a validated score, not gestalt.",
    appliesWhen: "Low or intermediate pretest probability (Wells <=4 or Geneva low/intermediate) - age-adjusted D-dimer (or PERC in low prob) is the correct rule-out.",
    doesNotApplyWhen: "High pretest probability (Wells >4 or Geneva >=11) - a negative D-dimer must NOT rule out PE; go straight to CTPA.",
    sourceTreeId: "dyspnea-hub",
    sourceNodeIds: ["dysp-pe-entry", "dysp-pe-perc", "dysp-pe-ddimer", "dysp-pe-highprob"],
    appliesToConsults: ["dyspnea-hub", "chest-pain-hub", "pe-treatment"],
    signedOff: true,
  },
  "normal-spo2-does-not-exclude-co-methemoglobinemia": {
    id: "normal-spo2-does-not-exclude-co-methemoglobinemia",
    ruleId: "normal-spo2-rules-out-co-methemoglobinemia",
    prompt:
      "A normal SpO2 on standard pulse oximetry does NOT exclude carbon monoxide poisoning or methemoglobinemia - standard oximetry misleads in both and can read normal despite dangerous dyshemoglobinemia. When saturation, cyanosis, and PaO2 do not agree, or with a suggestive exposure (fire/smoke/generator; dapsone/nitrate/topical anesthetic; chocolate-colored blood), use co-oximetry to measure COHb/MetHb rather than trusting the pulse ox. A normal pulse ox does not exclude CO poisoning.",
    appliesWhen: "Co-oximetry obtained when saturation/cyanosis/PaO2 disagree or exposure is plausible.",
    doesNotApplyWhen: "A normal standard SpO2 must NOT exclude CO or methemoglobinemia - obtain co-oximetry.",
    sourceTreeId: "dyspnea-hub",
    sourceNodeIds: ["dysp-start", "dysp-tox-entry", "dysp-tox-verdict"],
    appliesToConsults: ["dyspnea-hub", "co-toxicity", "methemoglobinemia"],
    signedOff: true,
  },
  "scape-wheeze-can-be-cardiac-asthma": {
    id: "scape-wheeze-can-be-cardiac-asthma",
    ruleId: "wheeze-means-asthma-not-cardiac",
    prompt:
      "Not all that wheezes is asthma/COPD - acute cardiogenic pulmonary edema (SCAPE) can present with wheeze ('cardiac asthma'). Diffuse bilateral B-lines on lung POCUS + hypertension + acute distress push toward cardiogenic edema, which is treated with NIV and high-dose nitrates (and upright positioning), not just bronchodilator nebulizers. Before committing a wheezing, hypertensive, distressed patient to the obstructive-airways pathway, check for B-lines - treating SCAPE as asthma delays the NIV/nitrates that actually rescue it.",
    appliesWhen: "Wheeze with an obstructive picture - A-line pattern / no B-lines, normotensive, or known asthma/COPD.",
    doesNotApplyWhen: "Wheeze with diffuse B-lines + hypertension + acute distress - this is SCAPE; treat with NIV/nitrates, not just nebulizers.",
    sourceTreeId: "dyspnea-hub",
    sourceNodeIds: ["dysp-scape-entry", "dysp-scape-verdict"],
    appliesToConsults: ["dyspnea-hub"],
    signedOff: true,
  },
  "ottawa-sah-rule-only-clears-eligible-patients": {
    id: "ottawa-sah-rule-only-clears-eligible-patients",
    ruleId: "negative-ottawa-rule-clears-any-thunderclap",
    prompt:
      "Before treating a negative Ottawa SAH Rule as ruling out subarachnoid hemorrhage, FIRST confirm the patient is ELIGIBLE for the rule: alert, >=15 yo, new SEVERE non-traumatic headache peaking within 1 hour, with NO focal deficit, no known aneurysm/SAH/brain tumor, and not a chronic-recurrent same-character headache. The rule is 100% sensitive only within that eligible population. If your patient falls OUTSIDE those criteria, a negative rule does NOT clear them — image on clinical grounds. Do not let a 'rule-negative' label discharge an ineligible thunderclap headache.",
    appliesWhen: "Alert patient >=15 yo with a new severe headache peaking within 1 h, no focal deficit / no known aneurysm-SAH-tumor / not chronic-recurrent, and a negative Ottawa SAH Rule.",
    doesNotApplyWhen: "Patient outside the eligibility criteria — a negative Ottawa rule does NOT clear them; image on clinical grounds.",
    sourceTreeId: "headache-hub",
    sourceNodeIds: ["hh-sah-excluded", "hh-sah-entry"],
    appliesToConsults: ["headache-hub"],
    citations: [5, 6],
    signedOff: true,
  },
  "atypical-aura-is-not-migraine": {
    id: "atypical-aura-is-not-migraine",
    ruleId: "reversible-symptoms-mean-benign-migraine-aura",
    prompt:
      "Only a fully reversible, TYPICAL aura (visual scintillations or a sensory march over 5-60 min, then resolution) in an established migraineur with NO new features can be attributed to migraine without emergent imaging. A first-ever aura, aura lasting >60 min, motor weakness (hemiplegic migraine mimics stroke), or any residual deficit is NOT benign migraine aura — do NOT clear it; image and treat as the rule-in branch. Do not anchor on a migraine history when the aura is atypical.",
    appliesWhen: "Fully reversible typical aura (scintillations / sensory march over 5-60 min) in an established migraineur with no new features.",
    doesNotApplyWhen: "First-ever aura, aura >60 min, motor weakness, or any residual deficit — do NOT attribute to migraine; image and treat as the rule-in branch.",
    sourceTreeId: "headache-hub",
    sourceNodeIds: ["hh-neuro-excluded", "hh-neuro-entry"],
    appliesToConsults: ["headache-hub"],
    citations: [7],
    signedOff: true,
  },
  "normal-cohgb-does-not-exclude-co-after-oxygen": {
    id: "normal-cohgb-does-not-exclude-co-after-oxygen",
    ruleId: "normal-cohgb-rules-out-co-poisoning",
    prompt:
      "A normal-range carboxyhemoglobin does NOT exclude CO poisoning when the level was drawn after the patient was placed on oxygen or removed from the source — 100% O2 cuts CO-Hgb half-life from ~5 h on room air to ~80 min, so the level can normalize within hours. Correlate the co-oximetry value with exposure history and timing; treat on the clinical picture and exposure, not a late 'reassuring' number. And remember standard pulse oximetry reads CO-Hgb as oxyhemoglobin — SpO2 is falsely normal and cannot rule CO in or out.",
    appliesWhen: "Co-oximetry drawn early, before oxygen or removal from the source, in the appropriate clinical context.",
    doesNotApplyWhen: "Level drawn after oxygen or hours away from the source — a normal CO-Hgb does NOT exclude CO; correlate with exposure history and timing.",
    sourceTreeId: "headache-hub",
    sourceNodeIds: ["hh-co-entry", "hh-co-excluded", "hh-co-verdict"],
    appliesToConsults: ["headache-hub", "co-toxicity"],
    citations: [9],
    signedOff: true,
  },
  "normal-esr-does-not-exclude-gca": {
    id: "normal-esr-does-not-exclude-gca",
    ruleId: "normal-esr-rules-out-gca",
    prompt:
      "A normal ESR does NOT exclude giant cell arteritis — up to ~5% of GCA has a normal ESR, and CRP is more sensitive, so check BOTH. In an age >=50 patient with new headache plus jaw claudication, scalp tenderness, PMR symptoms, or visual change, start empiric high-dose steroid and arrange temporal artery biopsy even when the ESR is normal. Do not clear GCA on a single normal inflammatory marker.",
    appliesWhen: "Both ESR and CRP checked and normal in a patient without GCA features.",
    doesNotApplyWhen: "GCA features present — a normal ESR alone does NOT exclude GCA; CRP is more sensitive, check both and treat empirically.",
    sourceTreeId: "headache-hub",
    sourceNodeIds: ["hh-gca-verdict", "hh-gca-excluded"],
    appliesToConsults: ["headache-hub"],
    citations: [7],
    signedOff: true,
  },
  "normal-ddimer-or-ncct-does-not-exclude-cvst": {
    id: "normal-ddimer-or-ncct-does-not-exclude-cvst",
    ruleId: "normal-ddimer-or-ncct-rules-out-cvst",
    prompt:
      "Neither a normal D-dimer nor a normal non-contrast CT excludes cerebral venous sinus thrombosis — a plain NCCT is insensitive (a dense-vein/cord sign is suggestive, but its absence does not exclude), and a normal D-dimer only lowers, not eliminates, the probability in a high-suspicion patient. With a hypercoagulable context (postpartum, OCP + smoking, thrombophilia, malignancy) or a raised-ICP picture (papilledema, seizure, atypical focal deficit), obtain dedicated venous imaging — MRV or CT venogram — despite a normal D-dimer or NCCT.",
    appliesWhen: "Low-suspicion patient with a normal exam and no hypercoagulable risk, where D-dimer is used to lower probability.",
    doesNotApplyWhen: "Hypercoag context or raised-ICP signs — a normal D-dimer or NCCT does NOT exclude CVST; obtain MRV or CT venogram.",
    sourceTreeId: "headache-hub",
    sourceNodeIds: ["hh-cvst-entry", "hh-cvst-excluded", "hh-cvst-verdict"],
    appliesToConsults: ["headache-hub"],
    citations: [7],
    signedOff: true,
  },
  "kernig-brudzinski-absence-does-not-exclude-meningitis": {
    id: "kernig-brudzinski-absence-does-not-exclude-meningitis",
    ruleId: "absent-kernig-brudzinski-rules-out-meningitis",
    prompt:
      "Absent Kernig and Brudzinski signs do NOT exclude bacterial meningitis — both are insensitive. With fever + headache plus any of neck stiffness/meningismus, altered mental status, photophobia, petechial rash, seizure, or an immunocompromised host, suspect meningitis and give empiric antibiotics (with dexamethasone) within 60 minutes of suspicion. Do not let a negative Kernig/Brudzinski exam defer or delay empiric treatment, and do not wait for imaging or LP to give the first dose.",
    appliesWhen: "Interpreting meningeal signs as one part of the full clinical picture.",
    doesNotApplyWhen: "Absent Kernig/Brudzinski used to rule out meningitis — they are insensitive; treat empirically on the broader picture.",
    sourceTreeId: "headache-hub",
    sourceNodeIds: ["hh-mening-entry", "hh-mening-verdict"],
    appliesToConsults: ["headache-hub"],
    citations: [7],
    signedOff: true,
  },
  "normal-aorta-us-does-not-exclude-dissection": {
    id: "normal-aorta-us-does-not-exclude-dissection",
    ruleId: "normal-aorta-us-rules-out-dissection",
    prompt:
      "A normal bedside aorta ultrasound makes AAA unlikely but does NOT exclude aortic dissection — POCUS is ~98% sensitive for aneurysm PRESENCE, not for dissection, and the aortic diameter can be entirely normal in dissection. Before clearing the aorta on a normal POCUS, make sure dissection is not the story: tearing/migrating pain, an inter-arm BP or pulse differential, a neuro deficit with pain, or a widened mediastinum needs CTA regardless of aortic diameter. Do not let a normal aorta US defer the dissection workup.",
    appliesWhen: "POCUS interpreted for AAA presence in a patient without dissection features.",
    doesNotApplyWhen: "Tearing/migrating pain, pulse/BP differential, neuro deficit + pain, or widened mediastinum — a normal aorta US must NOT exclude dissection; obtain CTA.",
    sourceTreeId: "abdominal-pain-hub",
    sourceNodeIds: ["ap-aaa-entry", "ap-aaa-excluded"],
    appliesToConsults: ["abdominal-pain-hub", "aortic-aneurysm"],
    citations: [4],
    signedOff: true,
  },
  "us-non-visualization-does-not-exclude-appendicitis": {
    id: "us-non-visualization-does-not-exclude-appendicitis",
    ruleId: "us-non-visualization-rules-out-appendicitis",
    prompt:
      "On ultrasound for appendicitis, NON-VISUALIZATION of the appendix is NOT a negative study — a US that fails to see the appendix has not ruled appendicitis out. If clinical suspicion persists after a non-diagnostic US, escalate rather than reassure: CT (older/obese/equivocal), MRI without gadolinium in pregnancy, serial exam/observation, or surgical consult. Do not treat 'appendix not visualized' as 'no appendicitis.'",
    appliesWhen: "A fully visualized appendix (clearly normal or clearly inflamed) is seen on US.",
    doesNotApplyWhen: "Appendix not visualized with persistent suspicion — non-visualization does NOT exclude appendicitis; escalate imaging/observation.",
    sourceTreeId: "abdominal-pain-hub",
    sourceNodeIds: ["ap-appy-excluded", "ap-appy-verdict", "ap-imaging"],
    appliesToConsults: ["abdominal-pain-hub", "adult-appendicitis", "peds-appendicitis"],
    citations: [9, 13],
    signedOff: true,
  },
  "preserved-vision-does-not-exclude-ocs": {
    id: "preserved-vision-does-not-exclude-ocs",
    ruleId: "preserved-vision-rules-out-ocs",
    prompt:
      "In suspected orbital compartment syndrome, do NOT use preserved or still-measurable visual acuity to exclude OCS — vision loss is a LATE sign, present in fewer than half of cases. A patient with relative proptosis, a tense/tight orbit, and an RAPD has OCS until proven otherwise even if acuity is still measurable. OCS is a CLINICAL diagnosis: decompress on the exam (proptosis + tense orbit + RAPD), not on the presence or absence of blindness — and do not wait for CT, tonometry, or ophthalmology when the picture is obvious.",
    appliesWhen: "Visual acuity interpreted alongside the full OCS exam (proptosis, orbital tension, RAPD).",
    doesNotApplyWhen: "Measurable/normal vision must NOT exclude OCS when proptosis, a tense orbit, or an RAPD is present — decompress on clinical grounds.",
    sourceTreeId: "lateral-canthotomy",
    sourceNodeIds: ["lcc-recognize", "lcc-start", "lcc-decide"],
    appliesToConsults: ["lateral-canthotomy"],
    signedOff: true,
  },
  "globe-rupture-is-relative-contraindication": {
    id: "globe-rupture-is-relative-contraindication",
    ruleId: "globe-rupture-is-absolute-contraindication",
    prompt:
      "In suspected globe rupture with possible concurrent OCS, remember that globe rupture is a RELATIVE — not absolute — contraindication to lateral canthotomy. If the globe is soft/decompressed by the rupture itself (low IOP, enophthalmos) and NOT tense, do not cut: protect it with a rigid shield (no patch, no pressure), give antiemetics/analgesia/antibiotics, keep NPO, and get emergent ophthalmology. But if the orbit IS tense and vision is threatened, an untreated OCS blinds just as surely — proceed with canthotomy and inferior cantholysis while scrupulously avoiding ANY pressure on the globe (lift tissue outward, keep instruments directed away from the globe). Never measure IOP if you suspect rupture. When genuinely uncertain, involve ophthalmology emergently, but do not let the consult delay decompression of a tense, vision-threatened orbit.",
    appliesWhen: "Rupture likely AND the orbit is not tense (low IOP, enophthalmos) — shield and protect, do not cut.",
    doesNotApplyWhen: "Tense, vision-threatened orbit — a suspected rupture must NOT withhold decompression; canthotomy/cantholysis proceed with strict avoidance of globe pressure.",
    sourceTreeId: "lateral-canthotomy",
    sourceNodeIds: ["lcc-rupture-check", "lcc-rupture-caution", "lcc-decide"],
    appliesToConsults: ["lateral-canthotomy"],
    signedOff: true,
  },
  "quietness-after-sedation-is-not-safety": {
    id: "quietness-after-sedation-is-not-safety",
    ruleId: "quietness-after-sedation-equals-safety",
    prompt:
      "After sedation quiets a hyperactive-delirium patient, do NOT treat quietness as safety. A newly calm, sedated patient can be hypoventilating, hypoglycemic, hyperthermic, or hypoperfused — sedation and restraint stop the struggle, not the underlying physiology. Before you step back, actively check ventilation (SpO2/ETCO2), glucose, core temperature, and perfusion, and keep continuous monitoring. Restraints and sedation are a bridge to monitoring, not the endpoint.",
    appliesWhen: "A sedated/restrained patient is being reassessed with active monitoring of ventilation, glucose, temperature, and perfusion.",
    doesNotApplyWhen: "Never let a quiet, sedated patient defer the ventilation/glucose/temperature/perfusion check — quietness is not proof of safety.",
    sourceTreeId: "excited-delirium",
    sourceNodeIds: ["exdel-restraints", "exdel-post-sedation"],
    appliesToConsults: ["excited-delirium"],
    citations: [1, 2, 3],
    signedOff: true,
  },
  "sedation-control-does-not-equal-medical-clearance": {
    id: "sedation-control-does-not-equal-medical-clearance",
    ruleId: "sedation-control-equals-medical-clearance",
    prompt:
      "Controlling agitation with sedation is NOT medical clearance. A hyperactive-delirium patient who is now calm remains in a high-risk physiologic state until proven otherwise — this is not a psychiatric clearance problem. Do not label the event 'excited delirium' and stop the diagnostic workup: exclude and treat hyperthermia, acidosis, rhabdomyolysis, hypoglycemia, hypoxia, tox, infection, and occult trauma first. The psychiatric pathway is appropriate only after the dangerous medical physiology is resolved or excluded.",
    appliesWhen: "The medical workup (physiology, labs, complications) is complete and dangerous medical causes are resolved or excluded.",
    doesNotApplyWhen: "A newly sedated/quiet patient — sedation control alone does NOT clear the patient for a psychiatric-only pathway.",
    sourceTreeId: "excited-delirium",
    sourceNodeIds: ["exdel-psych", "exdel-disposition", "exdel-true-resus", "exdel-restraints", "exdel-admit"],
    appliesToConsults: ["excited-delirium", "organic-vs-psych"],
    citations: [1, 2, 3, 4],
    signedOff: true,
  },
  "antipyretics-do-not-treat-hyperthermia-syndromes": {
    id: "antipyretics-do-not-treat-hyperthermia-syndromes",
    ruleId: "antipyretics-treat-hyperthermia-syndromes",
    prompt:
      "In heat stroke and exertional/stimulant (sympathomimetic) hyperthermia, do NOT use acetaminophen or NSAIDs as primary therapy — this is not fever from a hypothalamic set-point shift, so antipyretics do not fix the mechanism. The treatment is stopping muscle activity with sedation plus rapid active external cooling (evaporative spray + fans, ice packs, immersion for life-threatening temperatures). Antipyretic thinking belongs to infectious fever, not to heat/exertional/stimulant hyperthermia.",
    appliesWhen: "Hyperthermia from heat illness or exertional/stimulant (sympathomimetic) physiology — sedate and cool actively.",
    doesNotApplyWhen: "Antipyretics remain appropriate for true infectious fever; this gate is specific to heat/exertional/stimulant hyperthermia syndromes.",
    sourceTreeId: "excited-delirium",
    sourceNodeIds: ["exdel-stimulant", "exdel-cooling"],
    appliesToConsults: ["excited-delirium"],
    citations: [5, 6, 9],
    signedOff: true,
  },
  "negative-single-us-does-not-end-dvt-workup": {
    id: "negative-single-us-does-not-end-dvt-workup",
    ruleId: "negative-single-us-rules-out-dvt",
    prompt:
      "A single negative compression ultrasound does NOT end the DVT workup when clinical suspicion remains high. A low Wells score with a negative high-sensitivity D-dimer (or a negative ultrasound) excludes DVT with a high negative predictive value — but if the initial ultrasound was negative and pretest suspicion is high, arrange a repeat ultrasound in ~1 week to catch a propagating calf-vein thrombus. Do not discharge a high-suspicion swollen leg on one negative scan alone; combine Wells + D-dimer + serial imaging.",
    appliesWhen: "Low Wells + negative high-sensitivity D-dimer, or a negative ultrasound in a low-suspicion patient.",
    doesNotApplyWhen: "High clinical suspicion with a single negative ultrasound — arrange a repeat US in ~1 week rather than excluding DVT.",
    sourceTreeId: "unilateral-leg-swelling-hub",
    sourceNodeIds: ["uls-dvt-entry", "uls-dvt-excluded"],
    appliesToConsults: ["unilateral-leg-swelling-hub"],
    citations: [6],
    signedOff: true,
  },
  "intact-pulses-do-not-exclude-compartment-syndrome": {
    id: "intact-pulses-do-not-exclude-compartment-syndrome",
    ruleId: "intact-pulses-rule-out-compartment-syndrome",
    prompt:
      "Intact pulses do NOT exclude acute compartment syndrome — pulselessness is a LATE finding, and a tense compartment abolishes pulses only after irreversible muscle and nerve damage has begun. Diagnose on the clinical picture: a tense, swollen compartment with pain out of proportion and pain on passive stretch (paresthesia is an early nerve sign), especially after fracture, crush, reperfusion, or a tight cast. Do not wait for pulselessness; measure compartment pressures if the diagnosis is uncertain (delta pressure <30 mmHg) and obtain emergent fasciotomy on a convincing exam. Serial exams are essential in an at-risk limb.",
    appliesWhen: "Serial exams / compartment-pressure measurement guiding the diagnosis in an at-risk limb.",
    doesNotApplyWhen: "Palpable pulses alone — they do NOT exclude compartment syndrome; pulselessness is a late sign.",
    sourceTreeId: "unilateral-leg-swelling-hub",
    sourceNodeIds: ["uls-compartment-entry", "uls-ischemia-excluded", "uls-compartment-excluded"],
    appliesToConsults: ["unilateral-leg-swelling-hub"],
    citations: [2, 5],
    signedOff: true,
  },
  "benign-eruption-does-not-exclude-sjs-ten": {
    id: "benign-eruption-does-not-exclude-sjs-ten",
    ruleId: "benign-eruption-rules-out-sjs-ten",
    prompt:
      "Before dismissing a rash as a benign viral/drug exanthem or erythema multiforme, ask: does the skin HURT out of proportion (pain often PRECEDES the rash), are there dusky/atypical targets, are 2 or more mucosal sites involved, is Nikolsky or Asboe-Hansen positive, and was a high-risk drug started in the prior 4-8 weeks? A benign-LOOKING eruption does NOT exclude early SJS/TEN. Early SJS/TEN is routinely mistaken for a viral exanthem or erythema multiforme, and the window to change outcome is exactly when it looks benign. Skin pain out of proportion is the best early discriminator. When any of these features is present, treat as SJS/TEN until proven otherwise: stop the culprit drug now and pursue the SJS/TEN pathway rather than discharging as a viral rash.",
    appliesWhen: "A benign eruption judged with a genuinely reassuring exam — no skin pain out of proportion, no mucosal involvement, Nikolsky-negative typical acral targets (EM/viral).",
    doesNotApplyWhen: "Skin pain out of proportion (or preceding the rash), painful/dusky skin, ≥2 mucosal sites, Nikolsky/Asboe-Hansen positive, or a new high-risk drug — a benign-looking eruption must NOT exclude early SJS/TEN.",
    sourceTreeId: "sjs-ten",
    sourceNodeIds: ["sjs-ten-start", "sjs-ten-exam", "sjs-ten-classify"],
    appliesToConsults: ["sjs-ten"],
    citations: [1, 3, 7, 10],
    signedOff: true,
  },
  "normal-xray-does-not-exclude-early-avn": {
    id: "normal-xray-does-not-exclude-early-avn",
    ruleId: "normal-xray-rules-out-avn",
    prompt:
      "A normal plain X-ray does NOT exclude early avascular necrosis (osteonecrosis) of the femoral head. Plain films are often normal early — before subchondral collapse or the crescent sign — and MRI is the most sensitive test. In a patient with insidious groin pain worse on weight-bearing AND an AVN risk factor (corticosteroids, alcohol, sickle cell disease, SLE, trauma, prior fracture), a normal radiograph is falsely reassuring: arrange MRI or orthopedic follow-up when suspicion persists. Route on risk factors and the pain pattern, not on the plain film.",
    appliesWhen: "A normal X-ray interpreted in a patient with no AVN risk factors and a mechanical pain pattern.",
    doesNotApplyWhen: "AVN risk factors present (steroids, alcohol, sickle cell, SLE) with persistent groin pain — a normal X-ray must NOT exclude early AVN; MRI is most sensitive.",
    sourceTreeId: "hip-pain-hub",
    sourceNodeIds: ["hip-avn-entry", "hip-avn-verdict", "hip-avn-excluded"],
    appliesToConsults: ["hip-pain-hub"],
    signedOff: true,
  },
  "low-kocher-does-not-exclude-septic-hip": {
    id: "low-kocher-does-not-exclude-septic-hip",
    ruleId: "low-kocher-rules-out-septic-hip",
    prompt:
      "A low Kocher score does NOT exclude septic arthritis of the hip. Kocher (fever >38.5, non-weight-bearing, ESR >40, WBC >12k) risk-stratifies, but synovial fluid analysis is the gold standard, and transient synovitis remains a diagnosis of exclusion. If the child (or adult) cannot bear weight, has any inflammatory-marker elevation, or a painful, guarded hip, do not clear the joint on a low score alone — proceed to image-guided arthrocentesis and orthopedic input. Fever + inability to bear weight = septic hip until synovial fluid says otherwise.",
    appliesWhen: "Kocher interpreted in an afebrile, weight-bearing patient with benign synovial fluid.",
    doesNotApplyWhen: "Cannot bear weight, fever, or elevated markers — a low Kocher must NOT exclude a septic hip; aspirate and get ortho.",
    sourceTreeId: "hip-pain-hub",
    sourceNodeIds: ["hip-septic-entry", "hip-septic-excluded", "hip-peds-entry", "hip-peds-excluded"],
    appliesToConsults: ["hip-pain-hub", "septic-arthritis", "pediatric-arthritis"],
    signedOff: true,
  },
  "normal-xray-does-not-exclude-occult-hip-fracture": {
    id: "normal-xray-does-not-exclude-occult-hip-fracture",
    ruleId: "normal-xray-rules-out-occult-hip-fracture",
    prompt:
      "A normal X-ray does NOT rule out an occult / insufficiency hip fracture in an elderly or osteoporotic patient who cannot bear weight after minimal or no trauma. Plain films are often normal or subtle; MRI (most sensitive, detects a fracture within hours) or CT when MRI is unavailable is required. Do not clear a hip on plain films alone when the patient cannot walk — keep them non-weight-bearing, because an occult fracture can displace if they keep weight-bearing, and get orthopedic input.",
    appliesWhen: "Plain films interpreted in a patient who bears weight well with a benign exam.",
    doesNotApplyWhen: "Cannot bear weight with a normal or equivocal film — a normal X-ray must NOT exclude occult fracture; obtain MRI or CT.",
    sourceTreeId: "hip-pain-hub",
    sourceNodeIds: ["hip-occult-entry", "hip-occult-verdict", "hip-imaging"],
    appliesToConsults: ["hip-pain-hub"],
    signedOff: true,
  },
  "normal-exam-or-film-does-not-exclude-epiglottitis": {
    id: "normal-exam-or-film-does-not-exclude-epiglottitis",
    ruleId: "normal-exam-or-film-rules-out-epiglottitis",
    prompt:
      "In a patient with severe odynophagia/dysphagia out of proportion to the visible exam, a normal-looking throat and a normal lateral neck X-ray do NOT exclude epiglottitis/supraglottitis — adult epiglottitis is easy to miss because the pharynx often looks unremarkable, and a normal film does not rule it out. With a muffled voice, drooling, or a preference to sit forward, treat as a threatened airway: minimize stimulation, sit the patient up, and involve ENT + anesthesia early rather than discharging on a reassuring exam or film.",
    appliesWhen: "Throat exam / lateral neck film interpreted in a patient with low airway concern and no red flags.",
    doesNotApplyWhen: "Odynophagia out of proportion, muffled voice, drooling, or tripod posture — a normal exam/film must NOT exclude epiglottitis; treat as a threatened airway.",
    sourceTreeId: "sore-throat-hub",
    sourceNodeIds: ["st-exc-epiglottitis", "st-imaging", "st-dispo-discharge"],
    appliesToConsults: ["sore-throat-hub"],
    citations: [4],
    signedOff: true,
  },
  "standard-allergy-meds-failing-does-not-exclude-airway-threat": {
    id: "standard-allergy-meds-failing-does-not-exclude-airway-threat",
    ruleId: "allergy-meds-response-rules-out-airway-threat",
    prompt:
      "In angioedema, a poor or absent response to standard allergy medications (epinephrine, antihistamines, corticosteroids) does NOT mean the airway is safe — bradykinin-mediated angioedema (ACE-inhibitor or hereditary) does not reliably respond to these drugs, yet the swelling can still progress to obstruct the airway. Do not be falsely reassured when allergy meds 'fail': stop the ACE inhibitor, consider targeted therapy (C1-esterase inhibitor, icatibant) for HAE, and let the airway plan — not the drug response — protect the patient.",
    appliesWhen: "Histaminergic/allergic angioedema with urticaria that responds to epinephrine/antihistamines/steroids.",
    doesNotApplyWhen: "Bradykinin-mediated (ACE-inhibitor/hereditary) angioedema — failure of standard allergy meds must NOT reassure; secure the airway plan.",
    sourceTreeId: "sore-throat-hub",
    sourceNodeIds: ["st-exc-angioedema", "st-dispo-admit"],
    appliesToConsults: ["sore-throat-hub"],
    citations: [7],
    signedOff: true,
  },
  "normal-interictal-exam-does-not-exclude-posterior-tia": {
    id: "normal-interictal-exam-does-not-exclude-posterior-tia",
    ruleId: "normal-interictal-exam-rules-out-posterior-tia",
    prompt:
      "In a patient with a RESOLVED spell of dizziness/vertigo, a normal inter-ictal (between-episode) exam does NOT exclude a posterior-circulation TIA — transient posterior circulation ischemia often leaves a completely normal exam once symptoms resolve. Do not let symptom resolution or a reassuring interval exam erase a high-risk history (vascular risk factors, diplopia/dysarthria/ataxia, sudden spontaneous onset). Risk-stratify and pursue the TIA/stroke pathway on the history, not on the normal interval exam.",
    appliesWhen: "Genuinely low-risk spontaneous episodic history with no vascular risk and no posterior/central features.",
    doesNotApplyWhen: "Resolved spell with vascular risk or posterior features — a normal interval exam must NOT exclude posterior TIA.",
    sourceTreeId: "dizziness-hub",
    sourceNodeIds: ["diz-spontaneous-episodic"],
    appliesToConsults: ["dizziness-hub"],
    citations: [1, 2, 5],
    signedOff: true,
  },
  "intact-reflexes-do-not-exclude-gbs": {
    id: "intact-reflexes-do-not-exclude-gbs",
    ruleId: "intact-reflexes-rule-out-gbs",
    prompt:
      "Intact or preserved reflexes early do NOT exclude Guillain-Barré syndrome. GBS evolves over hours to days, and reflexes can still be present at the first look, so a normal reflex exam alone does not rule it out. With ascending, relatively symmetric, or progressing weakness, re-check reflexes AND bedside respiratory mechanics serially and involve neurology. Track breathing on serial vital capacity and NIF (VC <20 mL/kg, NIF worse than −30 cmH₂O, MEP <40) — do NOT rely on SpO₂, which drops late. Route on the evolving pattern and respiratory trend, not on early reflexes.",
    appliesWhen: "Reflexes interpreted serially alongside the evolving pattern and respiratory mechanics.",
    doesNotApplyWhen: "Ascending or progressing weakness — early preserved reflexes must NOT exclude GBS; recheck reflexes + VC/NIF and escalate.",
    sourceTreeId: "proximal-weakness-hub",
    sourceNodeIds: ["pmw-gbs-excluded", "pmw-gbs-entry", "pmw-sick-check"],
    appliesToConsults: ["proximal-weakness-hub"],
    signedOff: true,
  },
  "focal-or-umn-weakness-is-central-not-myopathy": {
    id: "focal-or-umn-weakness-is-central-not-myopathy",
    ruleId: "focal-umn-weakness-is-a-myopathy",
    prompt:
      "Focal weakness, upper-motor-neuron signs (hyperreflexia, spasticity, Babinski), or a sensory level is NOT a myopathy — it is a central lesion until proven otherwise. Do not let a 'weakness' label anchor you on muscle/metabolic causes: an acute focal deficit is a stroke (time-critical — neuro imaging, consider reperfusion), and a sensory level with bilateral leg weakness or bladder/bowel involvement is cord compression/myelopathy (emergent spine MRI, neurosurgery if compressive). Route focal/UMN/sensory-level weakness to the CNS/cord pathway; do not let the weakness label delay time-critical imaging and consultation.",
    appliesWhen: "Proximal weakness with myalgia/dark urine/high CK and NO focal, UMN, or sensory-level findings.",
    doesNotApplyWhen: "Any focal deficit, UMN sign, or sensory level — that is central (stroke/cord), not myopathy; image urgently.",
    sourceTreeId: "proximal-weakness-hub",
    sourceNodeIds: ["pmw-myopathy-cns", "pmw-myopathy-entry"],
    appliesToConsults: ["proximal-weakness-hub"],
    signedOff: true,
  },
  "normal-lithium-level-does-not-exclude-toxicity": {
    id: "normal-lithium-level-does-not-exclude-toxicity",
    ruleId: "normal-lithium-level-rules-out-toxicity",
    prompt:
      "A normal, therapeutic, or only-moderate serum lithium level does NOT exclude serious lithium toxicity. Lithium distributes into the CNS slowly and correlates poorly with a single serum number, so a patient can be very sick at a level that looks reassuring — especially in chronic or acute-on-chronic toxicity, where neurotoxicity can be severe at lower levels than acute overdose. Treat the patient, not the number: severe neuro/cardiac toxicity (decreased LOC, seizure, life-threatening dysrhythmia) warrants hemodialysis regardless of the lithium level, and a therapeutic level remains compatible with toxicity in sensitive or chronic patients. Use levels as risk anchors alongside exposure pattern, renal function, neuro exam, and serial trend — never as a stand-alone reason to discharge.",
    appliesWhen: "Level interpreted alongside exposure pattern, renal function, neuro exam, and serial trend.",
    doesNotApplyWhen: "A normal/therapeutic level with neuro findings or chronic/acute-on-chronic toxicity must NOT exclude serious toxicity — treat the patient, not the number; severe neuro/cardiac toxicity warrants HD regardless of level.",
    sourceTreeId: "lithium-toxicity",
    sourceNodeIds: ["lith-start", "lith-levels", "lith-chronic", "lith-hd-recommended", "lith-hd-screen"],
    appliesToConsults: ["lithium-toxicity"],
    signedOff: true,
  },
  "sustained-release-level-can-rise-do-not-discharge-early": {
    id: "sustained-release-level-can-rise-do-not-discharge-early",
    ruleId: "single-early-level-clears-sr-lithium-ingestion",
    prompt:
      "Do NOT discharge an acute lithium ingestion on a single early level. Sustained-release / extended-release tablets and large ingestions can have delayed, prolonged, or RISING levels, and CNS toxicity can lag the serum number as lithium continues to absorb and distribute over time. A lithium level that is reassuring early can climb hours later — obtain serial levels q4–6h until clearly falling, and escalate if levels rise or plateau or a sustained-release ingestion produces delayed absorption. Discharge only when the level is falling on serial checks with no sustained-release delayed-absorption concern.",
    appliesWhen: "Serial levels are trended and a sustained-release / large ingestion has been excluded or has clearly peaked and is falling.",
    doesNotApplyWhen: "A single early level in a sustained-release or large acute ingestion must NOT clear the patient — levels can rise; serial q4–6h trend to a clearly falling level is required.",
    sourceTreeId: "lithium-toxicity",
    sourceNodeIds: ["lith-acute", "lith-levels", "lith-no-hd-monitor", "lith-discharge"],
    appliesToConsults: ["lithium-toxicity"],
    signedOff: true,
  },
  "soft-food-history-does-not-exclude-dangerous-object": {
    id: "soft-food-history-does-not-exclude-dangerous-object",
    ruleId: "soft-food-history-rules-out-dangerous-object",
    prompt:
      "A convincing 'steakhouse syndrome' soft-food history does NOT exclude a dangerous true foreign body lodged with the food. A button battery in the esophagus causes liquefactive necrosis within hours and is a same-hour emergency; sharp/pointed objects, long (>5-6 cm) objects, and multiple magnets also need urgent, object-specific endoscopy. If anything in the history or exam raises a battery, sharp bone, or magnet, route to the GI Foreign Body pathway on suspicion — do not let the soft-food story defer the battery/sharp/magnet protocol.",
    appliesWhen: "History and exam confirm a soft food bolus (meat/bread) with no hard or dangerous object.",
    doesNotApplyWhen: "Any suspicion of button battery / sharp bone / magnet / true foreign body — route to the GI Foreign Body pathway regardless of the soft-food story.",
    sourceTreeId: "esophageal-food-bolus",
    sourceNodeIds: ["efb-object-check", "efb-foreign-body"],
    appliesToConsults: ["esophageal-food-bolus"],
    citations: [1, 2],
    signedOff: true,
  },
  "normal-coags-do-not-exclude-ttp": {
    id: "normal-coags-do-not-exclude-ttp",
    ruleId: "normal-coags-rule-out-ttp",
    prompt:
      "In suspected TTP/TMA, normal coagulation studies do NOT exclude the diagnosis — unlike DIC, PT/INR, aPTT, and fibrinogen are often NORMAL in TTP/TMA. Do not use a normal coag panel to downgrade a thrombocytopenia-plus-MAHA picture (schistocytes, high LDH, low haptoglobin, indirect bilirubin, renal injury, neuro symptoms) to something benign or to 'rule out' a dangerous consumptive process. With MAHA + thrombocytopenia, treat as TTP/TMA until proven otherwise: call hematology urgently, send ADAMTS13 before plasma exposure if feasible, and do not delay plasma exchange for results.",
    appliesWhen: "Thrombocytopenia + MAHA (schistocytes / hemolysis markers) — coags interpreted in that context.",
    doesNotApplyWhen: "No MAHA / no hemolysis picture — a coag panel is not being used to exclude TTP/TMA.",
    sourceTreeId: "thrombocytopenia",
    sourceNodeIds: ["thrombo-danger-screen", "thrombo-ttp-tma"],
    appliesToConsults: ["thrombocytopenia"],
    citations: [3, 4],
    signedOff: true,
  },
  "cord-infarct-tempo-differs-from-tm": {
    id: "cord-infarct-tempo-differs-from-tm",
    ruleId: "acute-myelopathy-is-inflammatory-give-steroids",
    prompt:
      "Before treating an acute myelopathy as transverse myelitis and starting high-dose IV steroids, FIRST weigh the tempo and the MRI pattern against spinal cord infarct. Cord infarct (anterior spinal artery) is hyperacute — maximal at onset or nadir <12 h — versus TM's climb over hours to 21 days. Infarct favors an anterior cord syndrome (motor + spinothalamic loss, dorsal columns spared), owl-eye DWI restriction, and absent enhancement early. Speed-to-nadir and lack of enhancement are the separators: do NOT high-dose steroid an infarct. When the picture is hyperacute and anterior-cord with no enhancement, treat as infarct, not inflammation.",
    appliesWhen: "Climb over hours to days with intrinsic cord T2 signal and gadolinium enhancement — the inflammatory TM pattern.",
    doesNotApplyWhen: "Hyperacute onset (nadir <12 h), anterior cord syndrome, absent enhancement — treat as cord infarct, not TM; do not high-dose steroid.",
    sourceTreeId: "transverse-myelitis",
    sourceNodeIds: ["tm-differential", "tm-criteria-node", "tm-treatment", "tm-mri-gate"],
    appliesToConsults: ["transverse-myelitis"],
    citations: [9, 10],
    signedOff: true,
  },
  "normal-spo2-does-not-exclude-neuromuscular-respiratory-failure": {
    id: "normal-spo2-does-not-exclude-neuromuscular-respiratory-failure",
    ruleId: "normal-spo2-rules-out-neuromuscular-respiratory-failure",
    prompt:
      "In neuromuscular respiratory weakness (e.g., tick paralysis), a normal SpO2 does NOT exclude impending respiratory failure — pulse oximetry is a late, poor indicator of neuromuscular respiratory strength, and oxygen saturation falls only after the patient has already fatigued and hypoventilated. Track what fails first: work of breathing, bulbar function (weak cough, dysphagia, pooling secretions, dysarthria), single-breath count, and vital capacity / bedside mechanics. Do not be reassured by a normal SpO2; support ventilation and intubate for impending failure on the trend, not the saturation.",
    appliesWhen: "SpO2 read alongside serial bedside respiratory mechanics (work of breathing, bulbar function, single-breath count, vital capacity).",
    doesNotApplyWhen: "A normal SpO2 alone must NOT reassure — it desaturates late in neuromuscular weakness; monitor mechanics and support ventilation on the trend.",
    sourceTreeId: "tick-paralysis",
    sourceNodeIds: ["tp-monitor", "tp-presentation"],
    appliesToConsults: ["tick-paralysis"],
    citations: [1, 2, 5],
    signedOff: true,
  },
  "tick-removal-does-not-immediately-halt-progression": {
    id: "tick-removal-does-not-immediately-halt-progression",
    ruleId: "tick-removal-immediately-halts-progression",
    prompt:
      "Removing the tick is the definitive treatment, but it does NOT immediately halt progression. In North American (Dermacentor) disease, paralysis can keep worsening for up to ~2 days after removal; in Australian Ixodes holocyclus disease, paralysis characteristically WORSENS after removal, peaking in the first 12-48 h. Do not discharge a patient simply because the tick is out — continue respiratory and bulbar monitoring, and admit any I. holocyclus exposure for mandatory observation.",
    appliesWhen: "Post-removal monitoring is ongoing and the neurologic/respiratory trend is clearly improving.",
    doesNotApplyWhen: "Do not treat removal as immediate cure — North American disease can progress up to ~2 days and Australian I. holocyclus worsens after removal; keep monitoring / admit.",
    sourceTreeId: "tick-paralysis",
    sourceNodeIds: ["tp-remove", "tp-geography", "tp-disposition"],
    appliesToConsults: ["tick-paralysis"],
    citations: [1, 5, 7],
    signedOff: true,
  },
  "normal-spo2-does-not-exclude-neuromuscular-resp-failure": {
    id: "normal-spo2-does-not-exclude-neuromuscular-resp-failure",
    ruleId: "normal-spo2-rules-out-neuromuscular-respiratory-failure",
    prompt:
      "In a patient with a neuromuscular-junction disorder (LEMS, myasthenia gravis), a normal pulse oximetry / SpO2 does NOT exclude impending neuromuscular respiratory failure — SpO2 is a poor and LATE indicator of respiratory-muscle strength and drops only after the patient is already decompensating. Trend ventilatory mechanics instead: FVC, NIF, and the bedside single-breath count (unable to reach 20 is concerning), plus bulbar safety (cough, secretion handling, swallow). Frank respiratory failure is less common than in MG but does occur — and is often iatrogenic — so watch the mechanics and do not let a reassuring oxygen saturation defer escalation.",
    appliesWhen: "Ventilatory mechanics (FVC/NIF, single-breath count) are being trended alongside the SpO2.",
    doesNotApplyWhen: "Never use a normal SpO2 to exclude neuromuscular respiratory failure — it is a late indicator; trend FVC/NIF and bulbar safety.",
    sourceTreeId: "lambert-eaton",
    sourceNodeIds: ["lems-resp"],
    appliesToConsults: ["lambert-eaton", "myasthenia-gravis"],
    citations: [1, 10],
    signedOff: true,
  },
  "hyperemesis-gravidarum-is-a-diagnosis-of-exclusion": {
    id: "hyperemesis-gravidarum-is-a-diagnosis-of-exclusion",
    ruleId: "pregnancy-vomiting-is-automatically-hg",
    prompt:
      "Before labeling persistent vomiting in pregnancy as hyperemesis gravidarum, FIRST confirm it is NOT attributable to another cause AND that objective markers are present. HG is a diagnosis of exclusion: it requires persistent vomiting plus objective severity — weight loss >5% of prepregnancy weight, large ketonuria, or electrolyte/thyroid/liver derangement — that separates it from ordinary nausea/vomiting of pregnancy (NVP). Rule out molar/multiple gestation, thyrotoxicosis, DKA, pyelonephritis, hepatitis, and pancreatitis before you settle on HG. Do not anchor on HG in a reproductive-age vomiting patient without excluding these mimics.",
    appliesWhen: "Objective markers present (>5% weight loss / large ketonuria / electrolyte-thyroid-liver derangement) AND organic and pregnancy-specific mimics actively excluded — HG can be diagnosed.",
    doesNotApplyWhen: "Before molar/multiple gestation, thyrotoxicosis, DKA, pyelonephritis, hepatitis, and pancreatitis are excluded, or when vomiting is attributable to another cause — do NOT label it HG.",
    sourceTreeId: "hyperemesis",
    sourceNodeIds: ["hg-recognition", "hyperemesis-triage"],
    appliesToConsults: ["hyperemesis"],
    citations: [4],
    signedOff: true,
  },
  "negative-redflag-screen-does-not-exclude-organic-vomiting-cause": {
    id: "negative-redflag-screen-does-not-exclude-organic-vomiting-cause",
    ruleId: "negative-redflag-screen-rules-out-organic-vomiting-cause",
    prompt:
      "A negative red-flag screen does NOT by itself exclude an organic cause of vomiting — cyclic vomiting syndrome, cannabinoid hyperemesis, and functional vomiting are diagnoses of exclusion you reach only AFTER stabilizing and ruling out the can't-miss causes. Vomiting can be the presenting sign of DKA, raised ICP, or adrenal crisis, so don't anchor on a GI/functional cause when no red flag is obvious. Even with no red flags, complete the baseline workup (βhCG in every reproductive-age woman, CMP with Ca, VBG + ketones + lactate, lipase, and an ECG for QTc) before committing a patient to a recurrent-vomiting syndrome pathway.",
    appliesWhen: "Red-flag screen negative AND baseline workup completed with organic causes actively excluded — the recurrent-vomiting syndrome pathway is appropriate.",
    doesNotApplyWhen: "A negative red-flag screen alone — it does not exclude DKA, raised ICP, adrenal crisis, or obstruction; stabilize and complete the workup before assigning a functional/recurrent-vomiting diagnosis.",
    sourceTreeId: "hyperemesis",
    sourceNodeIds: ["hyperemesis-start", "hyperemesis-redflags", "hyperemesis-workup", "hyperemesis-triage"],
    appliesToConsults: ["hyperemesis"],
    citations: [1, 3],
    signedOff: true,
  },
  "normal-bun-cr-does-not-exclude-ugib": {
    id: "normal-bun-cr-does-not-exclude-ugib",
    ruleId: "normal-bun-cr-rules-out-ugib",
    prompt:
      "In bright-red blood per rectum, a normal BUN:creatinine ratio does NOT exclude an upper-GI source. A brisk UGIB can present as maroon stool or even BRBPR, and roughly 10-15% of severe 'lower' bleeds are actually a brisk upper source — the BUN:Cr ratio (>30 points upper) is a CLUE, not a rule-out. In any severe or unexplained bleed, keep the upper source on the list: hematemesis, coffee-ground emesis, melena, known varices/ulcer/NSAID use, or hemodynamic instability out of proportion to visible rectal blood should drive NG lavage / urgent upper endoscopy regardless of a 'normal' ratio. A negative NG lavage does not rule out a post-pyloric source.",
    appliesWhen: "Isolated BRBPR with no upper features and a normal BUN:creatinine ratio in a stable patient — an upper source is unlikely as the driver.",
    doesNotApplyWhen: "Severe or unexplained bleed, or any upper feature (hematemesis, melena, BUN:Cr >30, varices/ulcer/NSAID risk, instability out of proportion) — a normal ratio must NOT exclude an upper source.",
    sourceTreeId: "anorectal-bleeding-hub",
    sourceNodeIds: ["arb-ugib-entry", "arb-ugib-excluded", "arb-lgib-entry"],
    appliesToConsults: ["anorectal-bleeding-hub"],
    citations: [3, 4],
    signedOff: true,
  },
  "visible-benign-source-does-not-exclude-colorectal-malignancy": {
    id: "visible-benign-source-does-not-exclude-colorectal-malignancy",
    ruleId: "visible-benign-source-rules-out-colorectal-malignancy",
    prompt:
      "Finding a benign anorectal source (hemorrhoids, fissure, prolapse) does NOT exclude colorectal malignancy — the two can coexist, and benign anorectal disease is a diagnosis of exclusion in anyone age 50 or older or with alarm features. Do not clear new rectal bleeding as 'just hemorrhoids' when red flags are present: age 50 or older, unintentional weight loss, iron-deficiency anemia, a change in bowel caliber/habits, a palpable rectal mass, or a family history of colorectal cancer. Document a colonoscopy plan even when an obvious benign source is visible.",
    appliesWhen: "Young, well patient, no alarm features, and clearly benign-appearing bleeding (bright red on tissue only).",
    doesNotApplyWhen: "Age 50 or older, or any alarm feature (weight loss, anemia, altered bowel caliber/habits, mass, CRC family history) — a visible benign source must NOT defer the colonoscopy plan.",
    sourceTreeId: "anorectal-bleeding-hub",
    sourceNodeIds: ["arb-malig-entry", "arb-benign-entry", "arb-benign-excluded", "arb-dispo-discharge"],
    appliesToConsults: ["anorectal-bleeding-hub"],
    citations: [6, 8],
    signedOff: true,
  },
  "synovial-fluid-does-not-exclude-septic-arthritis": {
    id: "synovial-fluid-does-not-exclude-septic-arthritis",
    ruleId: "normal-synovial-fluid-rules-out-septic-arthritis",
    prompt:
      "In suspected septic arthritis, do NOT let a 'reassuring' synovial fluid analysis exclude infection: NO synovial WBC cutoff rules out a septic joint (it can occur at counts below the classic ~50,000/mm3), and Gram stain is positive in only about 30-50% of cases. Culture is the arbiter — a low cell count with a negative Gram stain does NOT exclude septic arthritis. Do not discharge, defer drainage, or withhold empiric antibiotics on an early or normal-appearing tap alone in a septic-appearing joint; treat and await cultures, and re-aspirate under ultrasound if the tap was dry or inconclusive.",
    appliesWhen: "Synovial cell count / Gram stain interpreted alongside a benign, systemically-well picture with reliable culture follow-up.",
    doesNotApplyWhen: "Septic-appearing joint or infection not excluded — a low WBC / negative Gram stain must NOT rule out septic arthritis; culture is the arbiter.",
    sourceTreeId: "acute-monoarthritis-hub",
    sourceNodeIds: ["mono-exc-septic", "mono-imaging", "mono-rescue-reassess", "mono-dispo-discharge"],
    appliesToConsults: ["acute-monoarthritis-hub", "septic-arthritis"],
    signedOff: true,
  },
  "normal-esr-crp-does-not-exclude-gca": {
    id: "normal-esr-crp-does-not-exclude-gca",
    ruleId: "normal-esr-crp-rules-out-gca",
    prompt:
      "Before treating a normal ESR/CRP as ruling out giant cell arteritis, ask: is the clinical story high-risk (age >50 with new temporal/scalp/jaw pain, jaw claudication, visual symptoms, PMR, or constitutional symptoms)? Normal inflammatory markers reduce the likelihood of GCA but do NOT fully exclude it when suspicion is meaningful. Do not withhold empiric glucocorticoids or urgent rheumatology/ophthalmology follow-up on the basis of normal ESR/CRP when vision is at risk — treat on clinical suspicion, not on the labs alone.",
    appliesWhen: "ESR/CRP interpreted alongside a low-risk clinical story.",
    doesNotApplyWhen: "High-risk story (age >50 with temporal/jaw/visual/PMR features) — normal ESR/CRP must NOT exclude GCA; start steroids on suspicion.",
    sourceTreeId: "unilateral-facial-pain-hub",
    sourceNodeIds: ["ufp-gca", "ufp-testing-imaging"],
    appliesToConsults: ["unilateral-facial-pain-hub", "headache-hub"],
    citations: [7],
    signedOff: true,
  },
  "normal-facial-dental-exam-does-not-exclude-dissection": {
    id: "normal-facial-dental-exam-does-not-exclude-dissection",
    ruleId: "normal-facial-dental-exam-rules-out-dissection",
    prompt:
      "A normal facial or dental exam does NOT exclude cervical artery (carotid/vertebral) dissection or another neurovascular cause of unilateral facial pain. When the history has neurologic or vascular structure — unilateral face/head/neck pain, partial Horner syndrome, transient monocular vision loss, TIA/stroke symptoms, posterior headache/neck pain, or recent neck trauma/manipulation — pursue CTA head/neck on clinical suspicion. Do not let a reassuring facial/dental exam close the case when the story points vascular.",
    appliesWhen: "Exam interpreted alongside a history without neurologic or vascular features.",
    doesNotApplyWhen: "History with neurovascular structure (Horner, TIA/stroke symptoms, neck pain/trauma) — a normal facial/dental exam must NOT close the case; image with CTA.",
    sourceTreeId: "unilateral-facial-pain-hub",
    sourceNodeIds: ["ufp-neurovascular", "ufp-testing-imaging"],
    appliesToConsults: ["unilateral-facial-pain-hub"],
    citations: [4, 5, 6],
    signedOff: true,
  },
  "absent-rash-does-not-exclude-zoster": {
    id: "absent-rash-does-not-exclude-zoster",
    ruleId: "absent-rash-rules-out-zoster",
    prompt:
      "Absence of a rash does NOT exclude herpes zoster — pre-eruptive (zoster sine herpete) disease can mimic trigeminal neuralgia or dental pain before any vesicles appear. With dermatomal burning or allodynia, V1 distribution, or ear/eye involvement and no rash yet, keep zoster on the differential: recheck the skin and eye, give return precautions, and treat/refer for HZO risk when the pattern fits rather than waiting for lesions to erupt.",
    appliesWhen: "Dermatomal pain evaluated once vesicles are clearly present.",
    doesNotApplyWhen: "Dermatomal burning/allodynia with no rash yet — absent vesicles must NOT exclude zoster; recheck and give return precautions.",
    sourceTreeId: "unilateral-facial-pain-hub",
    sourceNodeIds: ["ufp-zoster"],
    appliesToConsults: ["unilateral-facial-pain-hub"],
    citations: [10],
    signedOff: true,
  },
  "high-risk-drug-recon-before-clearing-itchy-eruption": {
    id: "high-risk-drug-recon-before-clearing-itchy-eruption",
    ruleId: "no-fever-mucosal-organ-signs-rules-out-dress-sjs-ten",
    prompt:
      "Before clearing itching or an itchy eruption as benign, reconcile every new medication started in the last 2-8 weeks. The ABSENCE of fever, facial edema, mucosal involvement, skin pain/Nikolsky sign, or organ dysfunction does NOT exclude EARLY DRESS or SJS-TEN — these severe cutaneous adverse reactions evolve over days, and DRESS characteristically begins 2-8 weeks after a culprit drug (allopurinol, aromatic anticonvulsants, sulfonamides, vancomycin). Do not let a currently reassuring exam clear a patient on a new high-risk drug: document the drug history and give strict return precautions — any fever, facial swelling, mucosal erosions, or skin pain means stop the drug and escalate immediately.",
    appliesWhen: "No new high-risk drug in the last 2-8 weeks, and the eruption is stable with a clear benign cause.",
    doesNotApplyWhen: "New high-risk drug in the last 2-8 weeks or an evolving eruption — absence of fever/mucosal/organ signs must NOT clear EARLY DRESS/SJS-TEN; reconcile meds and give strict return precautions.",
    sourceTreeId: "generalized-pruritus-hub",
    sourceNodeIds: ["prur-dress-entry", "prur-dress-excluded", "prur-sick-check", "prur-triage", "prur-urticaria-verdict"],
    appliesToConsults: ["generalized-pruritus-hub"],
    citations: [3],
    signedOff: true,
  },
  "screen-for-lewy-before-antipsychotics": {
    id: "screen-for-lewy-before-antipsychotics",
    ruleId: "antipsychotics-safe-in-all-dementia-agitation",
    prompt:
      "Before giving an antipsychotic to an agitated dementia patient, FIRST screen for Lewy body dementia or Parkinson disease dementia — fluctuating cognition and alertness, recurrent formed visual hallucinations, REM sleep behavior disorder, parkinsonism, or marked antipsychotic sensitivity. In these patients, high-potency dopamine blockers such as haloperidol and risperidone can precipitate severe neuroleptic sensitivity reactions. Favor nonpharmacologic de-escalation first; if medication is unavoidable for safety, use the lowest-risk, lowest-dose option with careful monitoring. The Lewy/Parkinson pattern changes the agitation plan — do not reach for a standard antipsychotic without screening for it.",
    appliesWhen: "Antipsychotic considered for agitation after the Lewy/Parkinson pattern has been screened for and is absent.",
    doesNotApplyWhen: "Lewy body/Parkinson clues present — avoid or use extreme caution with high-potency dopamine blockers; screen before any antipsychotic.",
    sourceTreeId: "dementia",
    sourceNodeIds: ["dementia-lewy-body", "dementia-differential", "dementia-type-patterns", "dementia-agitation-bridge"],
    appliesToConsults: ["dementia", "dementia-agitation"],
    citations: [2, 5, 7],
    signedOff: true,
  },
  "dementia-red-flags-require-ed-imaging": {
    id: "dementia-red-flags-require-ed-imaging",
    ruleId: "dementia-imaging-always-outpatient",
    prompt:
      "In a patient with cognitive decline, do NOT default to outpatient MRI when ED red flags are present — ED urgency for imaging depends on red flags. Acute neurologic deficit, severe headache, seizure, head trauma or fall, anticoagulation, rapid decline, cancer/immunosuppression, fever/meningismus, papilledema, a new gait disorder or urinary symptoms with ventriculomegaly concern (NPH), or a young-onset/atypical/focal/rapidly progressive course all warrant urgent ED CT and workup for a time-sensitive mimic. Outpatient MRI is preferred only for the stable chronic syndrome without red flags.",
    appliesWhen: "Stable chronic cognitive decline without red flags — outpatient MRI/referral is appropriate.",
    doesNotApplyWhen: "Any ED red flag (focal deficit, trauma/anticoagulation, rapid or atypical course, NPH triad, fever/meningismus, papilledema) — image urgently in the ED.",
    sourceTreeId: "dementia",
    sourceNodeIds: ["dementia-imaging", "dementia-acute-mimics"],
    appliesToConsults: ["dementia"],
    citations: [1, 2],
    signedOff: true,
  },
  "normal-b12-does-not-exclude-scd": {
    id: "normal-b12-does-not-exclude-scd",
    ruleId: "normal-b12-or-cbc-rules-out-scd",
    prompt:
      "A normal serum B12 and/or a normal CBC do NOT exclude subacute combined degeneration (SCD). Neurologic disease can appear before — or without — any anemia or macrocytosis, so a normal hematocrit and normal MCV do not clear B12 in a compatible myelopathy; the 200-400 pg/mL B12 gray zone misses roughly half of subclinical deficiency, and nitrous oxide ('whippets') causes SCD with a NORMAL measured B12. When the picture fits — dorsal-column sensory loss (vibration/proprioception) plus corticospinal UMN signs — do NOT rule out B12 on a normal level or normal CBC; send MMA + homocysteine (both elevated in true deficiency, MMA most specific) and replace B12 early, because delayed treatment leaves permanent deficits.",
    appliesWhen: "A clearly LOW serum B12, or a normal B12 with confirmatory normal MMA/homocysteine, in a low-suspicion picture.",
    doesNotApplyWhen: "Compatible myelopathy (dorsal-column loss + UMN signs), gray-zone B12, or suspected nitrous oxide — a normal B12 or normal CBC must NOT exclude SCD; send MMA + homocysteine and treat.",
    sourceTreeId: "b12-deficiency",
    sourceNodeIds: ["b12-presentation", "b12-diagnosis", "b12-traps", "b12-treatment"],
    appliesToConsults: ["b12-deficiency"],
    citations: [3, 10, 4, 5],
    signedOff: true,
  },
  "culprit-outlasts-antidote-in-dystonia": {
    id: "culprit-outlasts-antidote-in-dystonia",
    ruleId: "resolution-after-anticholinergic-means-safe-discharge",
    prompt:
      "Symptom resolution after a single dose of parenteral anticholinergic is NOT proof of safe discharge in acute dystonic reaction. The culprit dopamine blocker — especially long-acting/depot antipsychotics or repeated antiemetic dosing — typically OUTLASTS IV/IM diphenhydramine or benztropine, so dystonia can recur once the antidote wears off. Continue an oral anticholinergic 24-72 h after ED reversal, and observe rather than discharge on resolution alone: airway/respiratory involvement generally merits 12-24 h of monitoring after resolution, and depot/long-acting culprits or in-ED recurrence warrant observation/admission.",
    appliesWhen: "All discharge criteria met — classic reaction fully resolved, airway safe, short-acting culprit stopped, oral anticholinergic course and reliable follow-up arranged.",
    doesNotApplyWhen: "Airway involvement, long-acting/depot antipsychotic, recurrent symptoms in ED, or need for repeated parenteral dosing — resolution alone does NOT justify discharge; observe/admit and continue oral anticholinergic.",
    sourceTreeId: "dystonic-reaction",
    sourceNodeIds: ["adr-relapse-prevention", "adr-observe-admit", "adr-discharge", "adr-disposition"],
    appliesToConsults: ["dystonic-reaction"],
    citations: [1, 2, 4, 5],
    signedOff: true,
  },
  "buccolingual-dystonia-vs-angioedema": {
    id: "buccolingual-dystonia-vs-angioedema",
    ruleId: "tongue-swelling-sensation-means-buccolingual-dystonia",
    prompt:
      "A 'swollen tongue' sensation can be buccolingual dystonia (the tongue feels swollen but is not truly edematous) OR true angioedema/anaphylaxis — and the two are managed oppositely. Before anchoring on dystonia and giving an anticholinergic, screen for true allergy: visible progressive swelling of lips/tongue/uvula, urticaria, flushing, wheeze, hypotension, or ACE-inhibitor / hereditary-angioedema history. If anaphylaxis is possible, give EPINEPHRINE FIRST — diphenhydramine does not treat shock or bronchospasm. Rhythmic jaw/tongue posturing without true edema, with rapid response to anticholinergic, favors dystonia.",
    appliesWhen: "Tongue-feels-swollen with rhythmic jaw/tongue posturing, no true edema, and no allergic features — treat down the dystonia pathway.",
    doesNotApplyWhen: "Visible progressive swelling of lips/tongue/uvula, urticaria/flushing/wheeze/hypotension, or ACE-inhibitor / hereditary-angioedema history — treat as angioedema/anaphylaxis; epinephrine first.",
    sourceTreeId: "dystonic-reaction",
    sourceNodeIds: ["adr-allergy-mimic", "adr-exam", "adr-differential"],
    appliesToConsults: ["dystonic-reaction"],
    citations: [1, 2, 4],
    signedOff: true,
  },
  "sulcus-check-does-not-exclude-intussusception": {
    id: "sulcus-check-does-not-exclude-intussusception",
    ruleId: "child-circumferential-protrusion-is-simple-prolapse",
    prompt:
      "Before treating a child's circumferential rectal protrusion as simple mucosal prolapse, FIRST check for a sulcus: does a finger pass into a groove alongside the mass? Pediatric rectal prolapse is usually benign and mucosal, but a finger that passes into a sulcus alongside the mass points to intussusception presenting at the anus, NOT simple prolapse — a normal-looking circumferential protrusion does not exclude it. If the finger enters a sulcus, evaluate for intussusception rather than reducing it as routine prolapse.",
    appliesWhen: "A child's circumferential rectal protrusion evaluated with the finger-in-sulcus check.",
    doesNotApplyWhen: "A finger that passes into a sulcus alongside the mass — that is intussusception presenting at the anus, not simple prolapse; evaluate for intussusception.",
    sourceTreeId: "rectal-prolapse-reduction",
    sourceNodeIds: ["rpr-confirm", "rpr-peds"],
    appliesToConsults: ["rectal-prolapse-reduction"],
    citations: [6, 10],
    signedOff: true,
  },
  "absence-of-fever-does-not-exclude-cns-infection": {
    id: "absence-of-fever-does-not-exclude-cns-infection",
    ruleId: "absence-of-fever-rules-out-cns-infection",
    prompt:
      "The absence of fever does NOT exclude CNS infection (meningitis/encephalitis) in a patient with new behavior change — the classic triad is often incomplete, and the elderly and immunocompromised can present atypically, even afebrile. Do not use a normal temperature to rule out meningoencephalitis; keep a low threshold and reassess. If headache, meningismus, encephalopathic/behavioral change, or seizures are present, treat empirically (antibiotics +/- acyclovir + dexamethasone) without waiting on the LP or CT.",
    appliesWhen: "Temperature/meningismus interpreted alongside a well-appearing, immunocompetent, low-suspicion picture.",
    doesNotApplyWhen: "Elderly/immunocompromised or any encephalopathic feature — an afebrile presentation must NOT exclude CNS infection; keep a low threshold and reassess.",
    sourceTreeId: "behavior-change-hub",
    sourceNodeIds: ["beh-cns-entry", "beh-cns-excluded"],
    appliesToConsults: ["behavior-change-hub"],
    citations: [3],
    signedOff: true,
  },
  "persistent-altered-behavior-keep-ncse-on-differential": {
    id: "persistent-altered-behavior-keep-ncse-on-differential",
    ruleId: "no-convulsion-rules-out-ncse",
    prompt:
      "Persistent or fluctuating altered behavior/awareness with no obvious convulsion can be nonconvulsive status epilepticus (NCSE) — the seizure is ongoing without a visible convulsion, and prolonged or unexplained confusion (post-ictal >30-60 min) should raise it. Do not close the medical workup on unexplained prolonged confusion: keep NCSE on the differential and get an EEG (the diagnostic test), and treat as status if confirmed (benzodiazepine first-line, then a second-line anticonvulsant).",
    appliesWhen: "A clearly resolving post-ictal state or an alternative process fully explains the picture.",
    doesNotApplyWhen: "Prolonged or unexplained fluctuating confusion — the absence of a visible convulsion must NOT exclude NCSE; get an EEG.",
    sourceTreeId: "behavior-change-hub",
    sourceNodeIds: ["beh-seizure-entry", "beh-seizure-excluded"],
    appliesToConsults: ["behavior-change-hub"],
    citations: [4],
    signedOff: true,
  },
};

/**
 * Disambiguations that MUST appear in every build. Keyed by (treeId, nodeId) — the
 * canonical source. The build asserts each node's body is emitted; deleting a gate
 * does NOT remove the requirement (this registry does), so a drop fails the build.
 */
export const REQUIRED_DISAMBIGUATIONS: Array<{
  treeId: string;
  nodeId: string;
  gate: string;
  reason: string;
  /** A load-bearing phrase that MUST survive into the emitted skill. The build
   *  fails if it's absent — so the coverage check bites on safety-content drift,
   *  not merely on "the file failed to render." Pick the clinically decisive clause. */
  mustContainPhrase: string;
}> = [
  {
    treeId: "sah",
    nodeId: "sah-early-neg",
    gate: "negative-ncct-does-not-exclude-sah",
    reason: "A late or low-yield negative CT misroutes thunderclap headache to discharge instead of LP/CTA.",
    mustContainPhrase: "may not be 100%",
  },
  {
    treeId: "vertigo",
    nodeId: "vert-hints-central",
    gate: "negative-ct-does-not-exclude-posterior-stroke",
    reason: "A negative early scan misroutes a central AVS (posterior stroke) to a benign-peripheral disposition.",
    mustContainPhrase: "posterior circulation stroke until proven otherwise",
  },
  // ── Batch 2 (pending sign-off) ──
  {
    treeId: "necrotizing-fasciitis",
    nodeId: "nf-soft-signs",
    gate: "normal-score-imaging-does-not-exclude-nsti",
    reason: "A reassuring LRINEC/CT defers surgical exploration in early NSTI — a limb/life-threatening delay.",
    mustContainPhrase: "LRINEC score does NOT rule out NSTI",
  },
  {
    treeId: "mesenteric-ischemia",
    nodeId: "ami-labs",
    gate: "normal-lactate-does-not-exclude-ami",
    reason: "A normal early lactate falsely reassures and delays CTA/consult in AMI (lactate rises late).",
    mustContainPhrase: "Normal lactate does NOT rule out AMI",
  },
  {
    treeId: "stemi",
    nodeId: "stemi-start",
    gate: "negative-troponin-does-not-exclude-stemi",
    reason: "Waiting on/ trusting an early negative troponin delays reperfusion in an ECG-diagnosed STEMI.",
    mustContainPhrase: "negative troponin does NOT rule out STEMI",
  },
  {
    treeId: "wide-complex-tachycardia",
    nodeId: "wct-start",
    gate: "stability-does-not-differentiate-vt-svt",
    reason: "Treating a stable wide-complex tachycardia as SVT (AV-nodal blockers) can be catastrophic in VT.",
    mustContainPhrase: "Hemodynamic stability does NOT differentiate VT from SVT",
  },
  {
    treeId: "cauda-equina",
    nodeId: "ces-pvr",
    gate: "normal-pvr-does-not-exclude-ces",
    reason: "A low PVR used alone to exclude CES misses ~half of CES-Incomplete cases.",
    mustContainPhrase: "Do NOT use low PVR alone to exclude CES",
  },
  // ── Batch 3 (pending sign-off) ──
  {
    treeId: "testicular-torsion",
    nodeId: "tt-low-risk",
    gate: "low-twist-does-not-exclude-testicular-torsion",
    reason: "A low score / present flow discharges a torsion; intermittent torsion rebounds → testis loss.",
    mustContainPhrase: "Low TWIST does NOT exclude torsion",
  },
  {
    treeId: "pelvic-pain-female-hub",
    nodeId: "ppf-torsion",
    gate: "normal-doppler-does-not-exclude-ovarian-torsion",
    reason: "Preserved Doppler flow falsely reassures and delays surgery in ovarian torsion.",
    mustContainPhrase: "normal arterial/venous flow does not rule out torsion",
  },
  {
    treeId: "pelvic-pain-female-hub",
    nodeId: "ppf-pregnant-bleeding",
    gate: "indeterminate-us-does-not-exclude-ectopic",
    reason: "An indeterminate scan discharged as reassured misses a ruptured ectopic.",
    mustContainPhrase: "indeterminate ultrasound does not exclude ectopic pregnancy",
  },
  {
    treeId: "peds-foreign-body",
    nodeId: "peds-fb-start",
    gate: "normal-cxr-does-not-exclude-airway-fb",
    reason: "Radiolucent airway FB with a normal CXR is discharged → delayed obstruction/pneumonia.",
    mustContainPhrase: "normal chest X-ray does NOT exclude airway FB",
  },
  {
    treeId: "vp-shunt",
    nodeId: "vps-imaging",
    gate: "normal-imaging-does-not-exclude-shunt-malfunction",
    reason: "Normal ventricle size discharges a shunt malfunction → raised ICP / herniation.",
    mustContainPhrase: "normal ventricular size does NOT exclude malfunction",
  },
  {
    treeId: "gout",
    nodeId: "gout-when-aspirate",
    gate: "crystals-do-not-exclude-septic-arthritis",
    reason: "Stopping at 'just gout' when crystals are present misses a coexisting septic joint.",
    mustContainPhrase: "Crystals do NOT exclude infection",
  },
  {
    treeId: "gout",
    nodeId: "gout-serum-urate",
    gate: "normal-urate-does-not-exclude-gout",
    reason: "A normal urate during a flare wrongly excludes gout.",
    mustContainPhrase: "Urate can be NORMAL during acute flare",
  },
  {
    treeId: "aortic-dissection",
    nodeId: "dissect-immediate-workup",
    gate: "normal-cxr-does-not-exclude-dissection",
    reason: "A normal CXR discharges a dissection; a normal mediastinum is common.",
    mustContainPhrase: "Normal CXR does NOT rule out dissection",
  },
  {
    treeId: "optic-neuritis",
    nodeId: "on-confirm",
    gate: "normal-disc-does-not-exclude-optic-neuritis",
    reason: "Two-thirds of ON is retrobulbar; a normal disc wrongly excludes it.",
    mustContainPhrase: "normal disc does NOT rule out ON",
  },
  // ── 2026-07-18 deep gate-review disambiguations (Andy-signed) ──
  {
    treeId: "painless-scrotal-swelling-hub",
    nodeId: "psm-torsion-excluded",
    gate: "low-twist-does-not-exclude-testicular-torsion",
    reason: "A normal lie/cremasteric/Doppler labels torsion 'unlikely,' but intermittent (detorsed) torsion shows preserved flow and is the classic cause of recurrent painless swelling that rebounds — the excluded verdict must still carry the recurrence/orchidopexy counseling to the skill.",
    mustContainPhrase: "Intermittent torsion can still be the cause of recurrent painless swelling",
  },
  {
    treeId: "painless-scrotal-swelling-hub",
    nodeId: "psm-fournier-excluded",
    gate: "normal-score-imaging-does-not-exclude-nsti",
    reason: "A benign early exam (no toxicity, benign skin, localized swelling) does not exclude Fournier gangrene — it evolves fast, so the excluded verdict must carry the re-examine-and-escalate trigger to the skill.",
    mustContainPhrase: "if toxicity, crepitus, spreading erythema, or skin necrosis appears on reassessment",
  },
  {
    treeId: "painless-scrotal-swelling-hub",
    nodeId: "psm-hernia-verdict",
    gate: "no-reduction-if-strangulation-concern",
    reason: "A single gentle taxis is reasonable only without strangulation signs; reducing strangulated (dead) bowel is dangerous, so the 'do not reduce if any concern for strangulation' rule must survive into the skill.",
    mustContainPhrase: "Do NOT attempt reduction if there is any concern for strangulation",
  },
  {
    treeId: "ischemic-limb",
    nodeId: "il-embolic-thrombotic",
    gate: "palpable-pulses-do-not-exclude-limb-ischemia",
    reason: "A palpable femoral pulse (saddle embolus) or an apparent neuro cause of leg paralysis misroutes a threatened limb away from the vascular pathway.",
    mustContainPhrase: "femoral pulses may persist, can cause paraplegia",
  },
  {
    treeId: "ischemic-limb",
    nodeId: "il-rutherford",
    gate: "audible-doppler-or-mottling-do-not-classify-rutherford-alone",
    reason: "Classifying Rutherford category from a single audible signal or the presence of mottling mis-triages urgency (viable vs immediate vs irreversible).",
    mustContainPhrase: "the motor/sensory exam and venous signal separate them",
  },
  {
    treeId: "ischemic-limb",
    nodeId: "il-reperfusion",
    gate: "compartment-syndrome-is-clinical-diagnosis",
    reason: "Waiting on or trusting an absolute compartment pressure delays fasciotomy in post-reperfusion compartment syndrome, which is a clinical diagnosis with a delta-P threshold.",
    mustContainPhrase: "pain out of proportion, pain on passive stretch",
  },
  {
    treeId: "hemoptysis-hub",
    nodeId: "hmp-imaging",
    gate: "normal-cxr-does-not-exclude-serious-cause-hemoptysis",
    reason: "A normal CXR treated as 'cleared' misses malignancy/bronchiectasis/AVM and skips the CT workup that beyond-bronchitis hemoptysis needs.",
    mustContainPhrase: "A normal CXR does NOT exclude a serious cause",
  },
  {
    treeId: "hemoptysis-hub",
    nodeId: "hmp-exc-pe",
    gate: "hemoptysis-does-not-preclude-anticoagulating-pe",
    reason: "Withholding anticoagulation for minor infarct hemoptysis leaves a confirmed PE untreated; forgetting that massive bleeding flips it risks anticoagulating into a lethal pulmonary bleed.",
    mustContainPhrase: "Minor infarct-related hemoptysis does NOT automatically preclude anticoagulating a confirmed PE",
  },
  {
    treeId: "hemoptysis-hub",
    nodeId: "hmp-exc-cardiac",
    gate: "frothy-does-not-exclude-true-hemoptysis",
    reason: "Dismissing frothy sputum as pure cardiogenic edema misses mitral stenosis / true hemoptysis when the bleeding is frank or recurrent.",
    mustContainPhrase: "keep true hemoptysis on the differential if bleeding is frank or recurrent",
  },
  {
    treeId: "palpitations-hub",
    nodeId: "palp-exc-af",
    gate: "no-cardioversion-of-unknown-duration-af",
    reason: "Cardioverting AF of unknown/>=48h duration without addressing thromboembolic risk can dislodge an atrial thrombus and cause an embolic stroke; the only exception is arrhythmia-driven instability.",
    mustContainPhrase: "without addressing thromboembolic risk unless the patient is unstable",
  },
  {
    treeId: "seizure-hub",
    nodeId: "sz-exc-hypoglycemia",
    gate: "corrected-glucose-does-not-clear-sulfonylurea-hypoglycemia",
    reason: "A single dextrose bolus that stops the seizure falsely reassures; sulfonylurea/long-acting insulin rebound without a dextrose infusion + admission.",
    mustContainPhrase: "A single dextrose bolus is not definitive for sulfonylurea or long-acting insulin",
  },
  {
    treeId: "seizure-hub",
    nodeId: "sz-exc-pnes",
    gate: "pnes-features-do-not-exclude-true-seizure",
    reason: "Non-physiologic features and a normal lactate get an event labeled PNES, missing a true seizure/status and hypoglycemia.",
    mustContainPhrase: "Never label PNES without checking glucose and excluding true status",
  },
  {
    treeId: "seizure-hub",
    nodeId: "sz-exc-structural",
    gate: "postictal-state-does-not-explain-persistent-deficit",
    reason: "A persistent deficit dismissed as postictal Todd's paralysis misses a structural/infectious cause and non-convulsive status.",
    mustContainPhrase: "a persistent focal deficit or failure to return to baseline",
  },
  {
    treeId: "seizure-hub",
    nodeId: "sz-exc-etoh",
    gate: "withdrawal-label-does-not-defer-imaging",
    reason: "Anchoring on 'withdrawal' defers imaging in a drinker with a first-ever or focal seizure (subdural, CNS infection, metabolic).",
    mustContainPhrase: "First seizure or focal features in a drinker still gets imaging",
  },
  {
    treeId: "toxic-alcohols",
    nodeId: "tox-alc-workup",
    gate: "normal-osmolar-gap-does-not-exclude-toxic-alcohol",
    reason: "A normal osmolar gap late in presentation falsely reassures and delays fomepizole/dialysis while the anion-gap acidosis rises as parent alcohol converts to toxic acids.",
    mustContainPhrase: "between osmolar and anion gap helps with timing",
  },
  {
    treeId: "chest-pain-hub",
    nodeId: "cp-pe-perc",
    gate: "negative-ddimer-does-not-exclude-pe-high-probability",
    reason: "Applying PERC or a negative D-dimer in a PE-likely (Wells >4) patient falsely rules out PE; PERC is valid only in low pretest probability and high-probability patients go straight to CTPA.",
    mustContainPhrase: "All 8 criteria must be negative to rule out PE with no testing",
  },
  {
    treeId: "chest-pain-hub",
    nodeId: "cp-peri-verdict",
    gate: "diffuse-ste-does-not-mean-benign-pericarditis",
    reason: "Labeling diffuse STE as benign pericarditis without excluding STEMI and tamponade misses an occlusion MI or tamponade masquerading as pericarditis.",
    mustContainPhrase: "diffuse STE is not automatically benign",
  },
  {
    treeId: "dyspnea-hub",
    nodeId: "dysp-pe-highprob",
    gate: "negative-ddimer-does-not-exclude-high-prob-pe",
    reason: "Applying D-dimer in the wrong (high) pretest-probability tier lets a negative result falsely rule out PE and delays CTPA.",
    mustContainPhrase: "and only delays diagnosis. Go straight to CTPA",
  },
  {
    treeId: "dyspnea-hub",
    nodeId: "dysp-tox-verdict",
    gate: "normal-spo2-does-not-exclude-co-methemoglobinemia",
    reason: "A normal pulse ox falsely reassures and misses CO poisoning / methemoglobinemia, which require co-oximetry to detect.",
    mustContainPhrase: "a normal pulse ox does not exclude CO poisoning",
  },
  {
    treeId: "dyspnea-hub",
    nodeId: "dysp-scape-verdict",
    gate: "scape-wheeze-can-be-cardiac-asthma",
    reason: "Treating SCAPE wheeze as asthma with nebulizers alone delays the NIV/nitrates that rescue cardiogenic pulmonary edema.",
    mustContainPhrase: "Diffuse B-lines + hypertension + acute distress push toward NIV/nitrates, not just nebulizers",
  },
  {
    treeId: "headache-hub",
    nodeId: "hh-sah-excluded",
    gate: "ottawa-sah-rule-only-clears-eligible-patients",
    reason: "A negative Ottawa SAH Rule read as reassuring in an ineligible patient (outside the alert/>=15/peak<1h/no-focal-deficit criteria) misroutes a possible SAH to discharge instead of imaging on clinical grounds.",
    mustContainPhrase: "the rule does not clear them",
  },
  {
    treeId: "headache-hub",
    nodeId: "hh-neuro-excluded",
    gate: "atypical-aura-is-not-migraine",
    reason: "Anchoring on a migraine history and clearing an atypical aura (first-ever, >60 min, motor weakness, or residual deficit) misses stroke and other structural pathology.",
    mustContainPhrase: "First-ever aura, aura lasting >60 min, motor weakness",
  },
  {
    treeId: "headache-hub",
    nodeId: "hh-mening-entry",
    gate: "kernig-brudzinski-absence-does-not-exclude-meningitis",
    reason: "Using absent Kernig/Brudzinski to exclude meningitis defers/delays empiric antibiotics in a time-critical CNS infection.",
    mustContainPhrase: "Kernig/Brudzinski are insensitive",
  },
  {
    treeId: "abdominal-pain-hub",
    nodeId: "ap-aaa-excluded",
    gate: "normal-aorta-us-does-not-exclude-dissection",
    reason: "A normal aorta POCUS clears AAA but leaves dissection open; discharging on the normal aorta misses a dissection whose aortic diameter is normal.",
    mustContainPhrase: "needs CTA regardless of aortic diameter",
  },
  {
    treeId: "abdominal-pain-hub",
    nodeId: "ap-female-verdict",
    gate: "normal-doppler-does-not-exclude-ovarian-torsion",
    reason: "A negative/normal pelvic Doppler falsely reassures and delays surgery in ovarian torsion; clinical concern overrides a negative US, especially intermittent torsion.",
    mustContainPhrase: "clinical concern overrides a negative US",
  },
  {
    treeId: "abdominal-pain-hub",
    nodeId: "ap-appy-excluded",
    gate: "us-non-visualization-does-not-exclude-appendicitis",
    reason: "Reading a US that did not see the appendix as 'negative' discharges an appendicitis; non-visualization is a non-diagnostic study, not a rule-out.",
    mustContainPhrase: "US non-visualization of the appendix is NOT a negative study",
  },
  {
    treeId: "lateral-canthotomy",
    nodeId: "lcc-rupture-caution",
    gate: "globe-rupture-is-relative-contraindication",
    reason: "Treating a suspected globe rupture as an absolute contraindication withholds decompression from a tense, vision-threatened orbit — an untreated OCS blinds just as surely as extruding a ruptured globe.",
    mustContainPhrase: "not absolute, contraindication in practice",
  },
  {
    treeId: "excited-delirium",
    nodeId: "exdel-restraints",
    gate: "quietness-after-sedation-is-not-safety",
    reason: "A quiet, sedated/restrained patient treated as 'safe' hides hypoventilation, hypoglycemia, hyperthermia, or hypoperfusion — the killers persist after the struggle stops.",
    mustContainPhrase: "Treat quietness as safety without checking ventilation, glucose, temperature, and perfusion",
  },
  {
    treeId: "excited-delirium",
    nodeId: "exdel-cooling",
    gate: "antipyretics-do-not-treat-hyperthermia-syndromes",
    reason: "Reaching for acetaminophen/NSAIDs instead of active cooling delays life-saving treatment of heat/stimulant hyperthermia.",
    mustContainPhrase: "Do not use acetaminophen/NSAIDs as primary therapy",
  },
  {
    treeId: "unilateral-leg-swelling-hub",
    nodeId: "uls-dvt-excluded",
    gate: "negative-single-us-does-not-end-dvt-workup",
    reason: "A single negative ultrasound treated as 'DVT excluded' misses a propagating calf-vein thrombus in a high-suspicion leg; the node mandates a repeat US in ~1 week when suspicion remains high.",
    mustContainPhrase: "arrange a repeat ultrasound in ~1 week",
  },
  {
    treeId: "sjs-ten",
    nodeId: "sjs-ten-start",
    gate: "benign-eruption-does-not-exclude-sjs-ten",
    reason: "Treating an early SJS/TEN as a benign viral exanthem or erythema multiforme misroutes it to discharge exactly during the window when stopping the culprit drug changes mortality.",
    mustContainPhrase: "routinely mistaken for a viral exanthem or erythema multiforme",
  },
  {
    treeId: "hip-pain-hub",
    nodeId: "hip-avn-excluded",
    gate: "normal-xray-does-not-exclude-early-avn",
    reason: "A normal X-ray in a patient with AVN risk factors wrongly excludes early femoral-head osteonecrosis; MRI is the sensitive test and misdiagnosis here leads to avoidable collapse.",
    mustContainPhrase: "a normal X-ray does not exclude AVN",
  },
  {
    treeId: "hip-pain-hub",
    nodeId: "hip-occult-verdict",
    gate: "normal-xray-does-not-exclude-occult-hip-fracture",
    reason: "A normal X-ray discharges an occult hip fracture in a patient who cannot bear weight; the fracture can displace and needs MRI/CT plus orthopedic fixation.",
    mustContainPhrase: "A normal X-ray does NOT rule out a hip fracture",
  },
  {
    treeId: "sore-throat-hub",
    nodeId: "st-exc-epiglottitis",
    gate: "normal-exam-or-film-does-not-exclude-epiglottitis",
    reason: "A normal-looking throat or a reassuring neck film discharges an epiglottitis that can progress to sudden complete airway obstruction.",
    mustContainPhrase: "the throat can look unremarkable",
  },
  {
    treeId: "sore-throat-hub",
    nodeId: "st-exc-angioedema",
    gate: "standard-allergy-meds-failing-does-not-exclude-airway-threat",
    reason: "A poor response to allergy meds in bradykinin-mediated angioedema falsely reassures while the airway is still threatened.",
    mustContainPhrase: "does NOT reliably respond to epinephrine/steroids/antihistamines",
  },
  {
    treeId: "dizziness-hub",
    nodeId: "diz-spontaneous-episodic",
    gate: "normal-interictal-exam-does-not-exclude-posterior-tia",
    reason: "A resolved spell with a normal interval exam misroutes a posterior-circulation TIA to a benign episodic disposition.",
    mustContainPhrase: "may have a normal exam after symptoms resolve",
  },
  {
    treeId: "proximal-weakness-hub",
    nodeId: "pmw-gbs-excluded",
    gate: "intact-reflexes-do-not-exclude-gbs",
    reason: "Early intact/preserved reflexes used to exclude GBS misroutes an evolving GBS to a benign disposition before respiratory mechanics decline.",
    mustContainPhrase: "preserved reflexes early do not fully exclude it",
  },
  {
    treeId: "proximal-weakness-hub",
    nodeId: "pmw-myopathy-cns",
    gate: "focal-or-umn-weakness-is-central-not-myopathy",
    reason: "Anchoring on a myopathy label for focal/UMN/sensory-level weakness misses a stroke or cord compression that needs time-critical imaging.",
    mustContainPhrase: "or a sensory level is NOT a myopathy",
  },
  {
    treeId: "lithium-toxicity",
    nodeId: "lith-levels",
    gate: "normal-lithium-level-does-not-exclude-toxicity",
    reason: "Treating a normal/therapeutic or only-moderate level as ruling out toxicity misroutes chronic/acute-on-chronic neurotoxicity to discharge; severe toxicity can exist at reassuring levels.",
    mustContainPhrase: "Toxicity still possible in sensitive/chronic patients",
  },
  {
    treeId: "lithium-toxicity",
    nodeId: "lith-acute",
    gate: "sustained-release-level-can-rise-do-not-discharge-early",
    reason: "Discharging an acute (especially sustained-release) ingestion on a single early level misses delayed, prolonged, or rising levels and late CNS toxicity.",
    mustContainPhrase: "Sustained-release tablets and large ingestions can have delayed, prolonged, or rising levels",
  },
  {
    treeId: "esophageal-food-bolus",
    nodeId: "efb-foreign-body",
    gate: "soft-food-history-does-not-exclude-dangerous-object",
    reason: "A soft-food/steakhouse history can hide a button battery or sharp object stuck with the food; a missed esophageal button battery causes liquefactive necrosis within hours and is a same-hour emergency.",
    mustContainPhrase: "button battery in the esophagus can cause liquefactive necrosis within hours",
  },
  {
    treeId: "thrombocytopenia",
    nodeId: "thrombo-danger-screen",
    gate: "normal-coags-do-not-exclude-ttp",
    reason: "A normal coag panel falsely reassures against TTP/TMA (whose coags are often normal), delaying hematology and plasma exchange in a MAHA + thrombocytopenia patient.",
    mustContainPhrase: "neuro symptoms. Coags often normal",
  },
  {
    treeId: "transverse-myelitis",
    nodeId: "tm-differential",
    gate: "cord-infarct-tempo-differs-from-tm",
    reason: "Treating a hyperacute, anterior-cord, non-enhancing infarct as inflammatory TM leads to useless high-dose steroids and delays stroke-directed care.",
    mustContainPhrase: "do NOT high-dose steroid an infarct",
  },
  {
    treeId: "tick-paralysis",
    nodeId: "tp-remove",
    gate: "tick-removal-does-not-immediately-halt-progression",
    reason: "A clinician who discharges the moment the tick is out misses continued progression (up to ~2 days in North American Dermacentor disease; worsening after removal in Australian I. holocyclus).",
    mustContainPhrase: "paralysis may continue to progress for",
  },
  {
    treeId: "lambert-eaton",
    nodeId: "lems-resp",
    gate: "normal-spo2-does-not-exclude-neuromuscular-resp-failure",
    reason: "A normal SpO2 falsely reassures and delays escalation in evolving neuromuscular respiratory failure; SpO2 is a late indicator of respiratory-muscle strength, so mechanics (FVC/NIF, single-breath count) must drive the decision.",
    mustContainPhrase: "do not be reassured by a normal SpO2",
  },
  {
    treeId: "hyperemesis",
    nodeId: "hg-recognition",
    gate: "hyperemesis-gravidarum-is-a-diagnosis-of-exclusion",
    reason: "Labeling persistent pregnancy vomiting as HG without excluding other causes misses molar/multiple gestation, thyrotoxicosis, DKA, pyelonephritis, hepatitis, and pancreatitis.",
    mustContainPhrase: "persistent vomiting NOT attributable to another cause",
  },
  {
    treeId: "anorectal-bleeding-hub",
    nodeId: "arb-ugib-excluded",
    gate: "normal-bun-cr-does-not-exclude-ugib",
    reason: "A normal BUN:Cr ratio treated as a rule-out lets a brisk upper source masquerading as BRBPR be discharged down the 'lower bleed unlikely' path.",
    mustContainPhrase: "the ratio is a clue, not a rule-out",
  },
  {
    treeId: "anorectal-bleeding-hub",
    nodeId: "arb-benign-excluded",
    gate: "visible-benign-source-does-not-exclude-colorectal-malignancy",
    reason: "Clearing new rectal bleeding as 'just hemorrhoids' when a benign source is visible misses a coexisting colorectal cancer in age 50+ / alarm-feature patients.",
    mustContainPhrase: "the two can coexist with a cancer",
  },
  {
    treeId: "acute-monoarthritis-hub",
    nodeId: "mono-exc-septic",
    gate: "synovial-fluid-does-not-exclude-septic-arthritis",
    reason: "A low synovial WBC / negative Gram stain used to exclude infection discharges a septic joint (no cutoff excludes it) → irreversible cartilage loss.",
    mustContainPhrase: "septic arthritis can occur at lower counts",
  },
  {
    treeId: "unilateral-facial-pain-hub",
    nodeId: "ufp-gca",
    gate: "normal-esr-crp-does-not-exclude-gca",
    reason: "A normal ESR/CRP wrongly excludes GCA in a high-risk story, delaying vision-saving steroids.",
    mustContainPhrase: "Normal inflammatory markers reduce likelihood but do not fully exclude GCA",
  },
  {
    treeId: "unilateral-facial-pain-hub",
    nodeId: "ufp-neurovascular",
    gate: "normal-facial-dental-exam-does-not-exclude-dissection",
    reason: "A reassuring facial/dental exam closes a dissection/neurovascular case the history should have imaged with CTA.",
    mustContainPhrase: "Do not let a normal facial or dental exam close the case",
  },
  {
    treeId: "unilateral-facial-pain-hub",
    nodeId: "ufp-zoster",
    gate: "absent-rash-does-not-exclude-zoster",
    reason: "Pre-eruptive zoster with no rash is mislabeled trigeminal neuralgia or dental pain and missed.",
    mustContainPhrase: "Pre-eruptive zoster can mimic trigeminal neuralgia or dental pain",
  },
  {
    treeId: "generalized-pruritus-hub",
    nodeId: "prur-dress-excluded",
    gate: "high-risk-drug-recon-before-clearing-itchy-eruption",
    reason: "A patient cleared as 'severe drug eruption unlikely' on the absence of systemic signs can have EARLY DRESS/SJS-TEN that evolves over days; the medication-reconciliation and return-precaution teaching must survive into the skill or the falsely-reassuring clearing goes unchecked.",
    mustContainPhrase: "if a patient on a new high-risk drug develops fever",
  },
  {
    treeId: "dementia",
    nodeId: "dementia-lewy-body",
    gate: "screen-for-lewy-before-antipsychotics",
    reason: "Giving a standard high-potency antipsychotic (haloperidol/risperidone) to an unscreened Lewy body/Parkinson dementia patient risks a severe neuroleptic sensitivity reaction.",
    mustContainPhrase: "high-potency dopamine blockers such as haloperidol and risperidone",
  },
  {
    treeId: "dementia",
    nodeId: "dementia-imaging",
    gate: "dementia-red-flags-require-ed-imaging",
    reason: "Defaulting a red-flag cognitive-decline presentation to outpatient MRI delays urgent ED CT and workup for a time-sensitive mimic.",
    mustContainPhrase: "ED urgency depends on red flags",
  },
  {
    treeId: "b12-deficiency",
    nodeId: "b12-presentation",
    gate: "normal-b12-does-not-exclude-scd",
    reason: "A normal CBC/MCV or a gray-zone B12 wrongly clears SCD, delaying MMA/homocysteine and early B12 replacement while neurologic damage becomes permanent.",
    mustContainPhrase: "neuro disease can occur with a NORMAL hematocrit and normal MCV",
  },
  {
    treeId: "dystonic-reaction",
    nodeId: "adr-observe-admit",
    gate: "culprit-outlasts-antidote-in-dystonia",
    reason: "Discharging on symptom resolution alone misses recurrence when the culprit dopamine blocker outlasts the parenteral anticholinergic (esp. depot/long-acting or repeated antiemetic dosing).",
    mustContainPhrase: "airway/respiratory symptoms generally merit 12-24 h monitoring after resolution",
  },
  {
    treeId: "dystonic-reaction",
    nodeId: "adr-allergy-mimic",
    gate: "buccolingual-dystonia-vs-angioedema",
    reason: "Anchoring a swollen-tongue sensation as buccolingual dystonia and giving diphenhydramine can miss true angioedema/anaphylaxis, which needs epinephrine first.",
    mustContainPhrase: "epinephrine first. Diphenhydramine does not treat shock or bronchospasm",
  },
  {
    treeId: "rectal-prolapse-reduction",
    nodeId: "rpr-peds",
    gate: "sulcus-check-does-not-exclude-intussusception",
    reason: "A child's circumferential protrusion assumed to be simple mucosal prolapse misses intussusception presenting at the anus — the finger-in-sulcus sign is the bedside discriminator.",
    mustContainPhrase: "If a finger passes into a sulcus alongside the mass, consider",
  },
  {
    treeId: "behavior-change-hub",
    nodeId: "beh-cns-excluded",
    gate: "absence-of-fever-does-not-exclude-cns-infection",
    reason: "An afebrile elder/immunocompromised patient with CNS infection can be misrouted off the CNS-infection branch to another differential when 'no fever' is treated as exclusionary.",
    mustContainPhrase: "the elderly and immunocompromised can present atypically",
  },
  {
    treeId: "behavior-change-hub",
    nodeId: "beh-seizure-excluded",
    gate: "persistent-altered-behavior-keep-ncse-on-differential",
    reason: "Excluding the seizure branch because there is no visible convulsion misses NCSE in a patient with prolonged unexplained confusion who needs an EEG.",
    mustContainPhrase: "keep NCSE on the list and get an EEG",
  },
];

/**
 * Known multi-consult interactions the coordinator must surface when both contexts
 * are in play (STANDARDS rule 14). NEW clinical IP — PENDING SIGN-OFF.
 */
export const CROSS_REFERENCES: Array<{
  id: string;
  consults: string[];
  interaction: string;
  note: string;
  signedOff?: boolean;
}> = [
  {
    id: "seizure-hyponatremia",
    consults: ["status-epilepticus", "sodium", "seizure-hub"],
    interaction: "Seizure driven by (or co-existing with) hyponatremia",
    note:
      "Hyponatremia is a reversible cause of seizure/status — check sodium early in any seizure workup. If hyponatremia is the driver, the seizure may be refractory to benzodiazepines/antiseizure meds until sodium is corrected, and acute symptomatic hyponatremic seizures warrant hypertonic saline. BUT respect the correction-rate ceiling (osmotic demyelination / ODS risk) once the seizure is controlled — the emergent bolus for active seizures is the exception, not license to overcorrect. Coordinate the status-epilepticus and sodium pathways together.",
    signedOff: true,
  },
];

export function getGate(id: string): SkillGate {
  const g = SKILL_GATES[id];
  if (!g) throw new Error(`Unknown skill gate: ${id}`);
  return g;
}
