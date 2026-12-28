// MedKitt — Lumbar Puncture
// Comprehensive LP consult: Indications → Pre-procedure Assessment → Technique → Opening Pressure → CSF Analysis → Complications
// Sources: Roberts & Hedges Clinical Procedures in Emergency Medicine, NYSORA Regional Anesthesia
// 8 modules: Indications → Pre-procedure → Positioning/Equipment → Midline Technique → Paramedian Technique → Opening Pressure → CSF Analysis → Complications
// 45 nodes total

import type { DecisionNode } from '../../models/types.js';

interface Citation {
  num: number;
  text: string;
}

export const LUMBAR_PUNCTURE_CRITICAL_ACTIONS = [
  { text: 'CT BEFORE LP if: age >60, immunocompromised, CNS disease, seizure, altered mental status, focal deficits, or papilledema', nodeId: 'lp-ct-criteria' },
  { text: 'Coag thresholds: PLT >40,000 (safe), INR <1.5 — spinal hematoma is RARE even with mild coagulopathy', nodeId: 'lp-coag-check' },
  { text: 'Use ATRAUMATIC (pencil-point) needles — PDPH 4% vs 15-30% with cutting needles', nodeId: 'lp-needle-selection' },
  { text: 'Opening pressure MUST be measured in LATERAL DECUBITUS with legs extended — sitting position is INACCURATE', nodeId: 'lp-op-technique' },
  { text: 'Paramedian approach has 30-40% higher first-attempt success than midline; consider for elderly, degenerative spine or failed midline', nodeId: 'lp-paramedian-start' },
  { text: 'Xanthochromia with BILIRUBIN = definitive SAH (requires >9-10h to develop) — RBC clearing alone is UNRELIABLE', nodeId: 'lp-traumatic-vs-sah' },
  { text: 'PDPH treatment: Conservative first → Epidural blood patch (15-20 mL) is definitive (75-95% effective)', nodeId: 'lp-pdph-management' },
  { text: 'DO NOT delay antibiotics for CT or LP in suspected bacterial meningitis — give empiric abx FIRST', nodeId: 'lp-ct-criteria' },
] as const;

export const LUMBAR_PUNCTURE_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: INDICATIONS
  // =====================================================================

  {
    id: 'lp-start',
    type: 'info',
    module: 1,
    title: 'Lumbar Puncture — Indications',
    body: '[LP Quick Procedure Guide](#/info/lp-midline-steps) | [LP Do NOT — Contraindications](#/info/lp-stop)\n\nLumbar puncture is a bedside procedure to obtain cerebrospinal fluid (CSF) for diagnosis or to measure/reduce intracranial pressure.\n\n**DIAGNOSTIC Indications:**\n• **Infectious:** Bacterial/viral/TB/fungal meningitis, encephalitis, neurosyphilis\n• **Vascular:** SAH (CT-negative but high clinical suspicion)\n• **Inflammatory:** MS (oligoclonal bands), GBS (albuminocytologic dissociation), autoimmune encephalitis\n• **Neoplastic:** Leptomeningeal carcinomatosis, CNS lymphoma\n• **Other:** Idiopathic intracranial hypertension (IIH), normal pressure hydrocephalus (NPH)\n\n**THERAPEUTIC Indications:**\n• **IIH:** High-volume tap (30-50 mL) for immediate symptom relief\n• **NPH:** "Tap test" — remove 40-50 mL, assess gait/cognition improvement\n• **Intrathecal medications:** Chemotherapy, antibiotics, baclofen\n\n**Conus medullaris ends at L1** — LP performed at **L3-L4 or L4-L5** interspace to avoid cord injury. [1][2]',
    citation: [1, 2],
    images: [{ src: 'images/lumbar-puncture/lp-midline-anatomy.png', alt: 'Lumbar puncture in the lateral recumbent and sitting positions, with an inset of the needle between the spinous processes', caption: 'Lumbar puncture in the lateral recumbent and sitting positions; the inset shows the needle passing between the spinous processes. (BruceBlaus / Blausen Medical, CC BY 3.0, Wikimedia Commons)' }],
    calculatorLinks: [
      { id: 'lp-lab-interpreter', label: 'CSF Lab Interpreter' },
      { id: 'lp-ct-criteria-calc', label: 'CT Before LP Criteria' },
    ],
    next: 'lp-indication-type',
    summary: 'LP indications: suspected meningitis, SAH workup, IIH diagnosis — do NOT delay abx for LP',
    safetyLevel: 'critical',
  },

  {
    id: 'lp-indication-type',
    type: 'question',
    module: 1,
    title: 'LP Indication',
    body: 'What is the primary indication for LP?\n\nThis determines urgency and whether imaging is needed first.',
    options: [
      { label: 'Suspected meningitis/encephalitis', description: 'Fever, headache, neck stiffness, altered mental status', next: 'lp-meningitis-urgency', urgency: 'urgent' },
      { label: 'CT-negative SAH workup', description: 'Thunderclap headache, CT head negative, LP for xanthochromia', next: 'lp-sah-workup' },
      { label: 'Pseudotumor / IIH', description: 'Headache, papilledema, suspected elevated ICP', next: 'lp-iih-indication' },
      { label: 'Other diagnostic', description: 'MS, GBS, NPH tap test, neoplastic workup', next: 'lp-ct-criteria' },
    ],
    summary: 'Determine LP indication to guide urgency, CT need, and CSF testing priorities',
  },

  {
    id: 'lp-meningitis-urgency',
    type: 'info',
    module: 1,
    title: 'Meningitis — Time-Critical Management',
    body: '**BACTERIAL MENINGITIS IS A TIME-CRITICAL EMERGENCY**\n\n⚠️ **DO NOT delay antibiotics for CT or LP**\n\n**Order of operations:**\n1. Blood cultures × 2\n2. **Empiric antibiotics IMMEDIATELY** (within 60 minutes of presentation)\n3. CT head (if indicated — see criteria)\n4. LP (when safe)\n5. Adjust antibiotics based on CSF results\n\n**Empiric Antibiotics (adults):**\n• [Ceftriaxone](#/drug/ceftriaxone/meningitis) 2g IV q12h\n• PLUS [Vancomycin](#/drug/vancomycin/meningitic adult) 15-20 mg/kg IV q8-12h\n• PLUS [Dexamethasone](#/drug/dexamethasone/meningitis) 0.15 mg/kg IV q6h × 4 days (give 15-20 min BEFORE or with first antibiotic dose)\n\n**Add [Ampicillin](#/drug/ampicillin/meningitis) 2g IV q4h if:**\n• Age >50 years\n• Immunocompromised\n• Alcoholism\n(covers Listeria monocytogenes)\n\n**Door-to-antibiotic <60 minutes** reduces mortality. [3][4]',
    citation: [3, 4],
    treatment: {
      firstLine: {
        drug: 'Ceftriaxone + Vancomycin + Dexamethasone',
        dose: 'Ceftriaxone 2g, Vancomycin 15-20 mg/kg, Dexa 0.15 mg/kg',
        route: 'IV',
        frequency: 'Ceftriaxone q12h, Vanc q8-12h, Dexa q6h',
        duration: 'Until CSF results available; adjust based on culture',
        notes: 'Give dexamethasone 15-20 min BEFORE or WITH first antibiotic dose. Add Ampicillin if age >50, immunocompromised, or alcoholism.',
        confidence: 'critical',
      },
      monitoring: 'Blood cultures, CSF cultures, glucose. Adjust abx based on Gram stain and sensitivities.',
    },
    next: 'lp-ct-criteria',
    summary: 'Suspected meningitis: give antibiotics FIRST, then CT if needed, then LP — never delay abx for LP',
    safetyLevel: 'critical',
  },

  {
    id: 'lp-sah-workup',
    type: 'info',
    module: 1,
    title: 'SAH Workup — CT-Negative',
    body: '**LP for SAH when CT head is NEGATIVE but clinical suspicion remains high**\n\n**When is LP indicated?**\n• Thunderclap headache (peak intensity <1 minute)\n• "Worst headache of life"\n• CT head negative or non-diagnostic\n• Timing: LP most useful **>12 hours** after headache onset (allows xanthochromia to develop)\n\n**CT Sensitivity for SAH:**\n| Time from headache | CT sensitivity |\n|-------------------|----------------|\n| <6 hours | 98-100% |\n| 6-12 hours | 95-98% |\n| 12-24 hours | 93% |\n| 2-5 days | 75-85% |\n| >5 days | <50% |\n\n**Modern approach (per AHA):**\n• High-resolution CT + experienced neuroradiologist within 6 hours = near 100% sensitive\n• Some centers skip LP if CT negative <6 hours\n• Clinical judgment required — if ANY doubt, do the LP\n\n**LP Timing for Xanthochromia:**\n• **Bilirubin (definitive SAH):** Requires >9-10 hours post-hemorrhage\n• **Oxyhemoglobin:** Detectable at 2-4 hours but can occur with traumatic tap\n• **Ideal LP timing:** 12+ hours after headache onset [5][6]',
    citation: [5, 6],
    next: 'lp-ct-criteria',
    summary: 'SAH workup: LP only if CT negative and <6h from onset (CTA may replace LP in modern practice)',
  },

  {
    id: 'lp-iih-indication',
    type: 'info',
    module: 1,
    title: 'IIH / Pseudotumor Cerebri',
    body: '**Idiopathic Intracranial Hypertension (IIH)**\n\nLP is both DIAGNOSTIC and THERAPEUTIC in IIH.\n\n**Diagnostic Criteria (Modified Dandy):**\n1. Signs/symptoms of elevated ICP (headache, papilledema, pulsatile tinnitus, visual obscurations)\n2. No localizing neurological signs (except VI nerve palsy)\n3. Normal neuroimaging (MRI preferred; venous imaging to exclude CVST)\n4. **Opening pressure ≥25 cm H₂O** (adults), ≥28 cm H₂O (children)\n5. Normal CSF composition\n\n**Therapeutic LP in IIH:**\n• High-volume tap: Remove **30-50 mL CSF**\n• Target closing pressure: 10-15 cm H₂O\n• Provides IMMEDIATE symptom relief (headache, vision)\n• Temporary measure — recurs without medical management (acetazolamide) or shunting\n\n**MUST exclude mass lesion before LP in suspected IIH**\n\nProceed to pre-procedure assessment. [7]',
    citation: [7],
    next: 'lp-ct-criteria',
    summary: 'IIH: measure opening pressure in lateral decubitus — elevated if >25 cmH2O in adults',
    skippable: true,
  },

  // =====================================================================
  // MODULE 2: PRE-PROCEDURE ASSESSMENT
  // =====================================================================

  {
    id: 'lp-ct-criteria',
    type: 'info',
    module: 2,
    title: 'CT Head BEFORE LP — Who Needs It?',
    body: '**IDSA/ACEP Criteria — CT indicated if ANY of the following:** [3][8]\n\n| Criterion | Rationale |\n|-----------|----------|\n| **Age >60 years** | Higher risk of mass lesion |\n| **Immunocompromised** | HIV, transplant, immunosuppressive Rx, malignancy |\n| **History of CNS disease** | Prior stroke, mass, focal infection, shunt |\n| **New-onset seizure** | Within past week |\n| **Altered mental status** | GCS <15 |\n| **Focal neurological deficit** | New focal findings on exam |\n| **Papilledema** | On fundoscopic exam |\n\n**If NONE of these criteria are present:**\n• LP can proceed WITHOUT CT (97% negative predictive value)\n• Do NOT delay antibiotics while awaiting imaging\n\n**Important caveats:**\n• A **normal CT does NOT guarantee safety** — clinical judgment essential\n• CT sensitivity for mass/shift is excellent, but some pathology can be missed\n• If clinical concern for elevated ICP despite normal CT, proceed with extreme caution\n\n**DO NOT delay antibiotics for CT in suspected bacterial meningitis** [3][8]',
    citation: [3, 8],
    calculatorLinks: [
      { id: 'lp-ct-criteria-calc', label: 'CT Before LP Calculator' },
    ],
    next: 'lp-ct-decision',
    summary: 'CT before LP if: immunocompromised, CNS disease, new seizure, papilledema, focal deficit, GCS <15',
    safetyLevel: 'warning',
  },

  {
    id: 'lp-ct-decision',
    type: 'question',
    module: 2,
    title: 'CT Before LP?',
    body: 'Does the patient meet ANY criteria requiring CT head before LP?\n\n**CT indicated if:**\n• Age >60\n• Immunocompromised\n• History of CNS disease\n• New seizure (past week)\n• Altered mental status (GCS <15)\n• Focal neurological deficit\n• Papilledema',
    options: [
      { label: 'CT indicated', description: 'One or more criteria present — obtain CT first', next: 'lp-ct-obtain' },
      { label: 'CT NOT required', description: 'No criteria present — safe to proceed with LP', next: 'lp-coag-check' },
      { label: 'Unsure / borderline', description: 'Clinical judgment favors imaging', next: 'lp-ct-obtain' },
    ],
    summary: 'No CT criteria met: proceed directly to LP — do not delay for unnecessary imaging',
  },

  {
    id: 'lp-ct-obtain',
    type: 'info',
    module: 2,
    title: 'CT Head — Proceed with Imaging',
    body: '**Order CT Head WITHOUT Contrast**\n\n**Look for:**\n• Mass lesion with midline shift\n• Obstructive hydrocephalus\n• Loss of basal cisterns\n• Posterior fossa mass\n• Cerebral edema\n• SAH (if indicated)\n\n**Absolute contraindications to LP on CT:**\n• Significant midline shift (>5mm)\n• Loss of suprachiasmatic or quadrigeminal cisterns\n• Posterior fossa mass\n• Obstructive hydrocephalus\n\n**If CT shows any of the above:**\n• **DO NOT perform LP** — risk of herniation\n• Neurosurgery consult\n• Empiric treatment based on clinical syndrome\n\n**If CT is NORMAL or shows only diffuse edema:**\n• LP can proceed with caution\n• Clinical judgment still required\n• Consider smaller gauge needle, minimal CSF removal\n\n⚠️ **Remember: CT should NOT delay empiric antibiotics in suspected bacterial meningitis** [3][8]',
    citation: [3, 8],
    next: 'lp-coag-check',
    summary: 'Give antibiotics BEFORE CT — CT is to rule out mass effect/herniation risk, not to diagnose meningitis',
    safetyLevel: 'critical',
  },

  {
    id: 'lp-coag-check',
    type: 'info',
    module: 2,
    title: 'Coagulation Assessment',
    body: '**Coagulation Thresholds for LP** [9][10]\n\n| Parameter | Traditional | Evidence-Based |\n|-----------|------------|----------------|\n| **Platelets** | >50,000/mm³ | **>40,000 safe**; >20,000 per 2025 AABB |\n| **INR** | <1.5 | <1.4 per ASRA |\n| **PTT** | <40 sec | <39 sec |\n\n**Key evidence:**\n• Study of 900 LPs: PLT <50,000 did NOT show higher adverse events\n• Pediatric study (199 children, PLT ~20,000): NO epidural hematomas\n• Spinal hematoma remains **extremely rare** even with mild-moderate coagulopathy\n\n**Anticoagulant Management:**\n\n| Agent | Wait Time |\n|-------|----------|\n| Warfarin | Hold 5 days; target INR <1.4 |\n| Dabigatran | 72h (96-120h if CrCl <50) |\n| Rivaroxaban/Apixaban | 72h |\n| UFH | 4-6 hours; check aPTT |\n| LMWH (therapeutic) | 24 hours |\n| LMWH (prophylactic) | 12 hours |\n| Aspirin alone | No delay required |\n| Clopidogrel | Hold 5-7 days if possible |\n\n**In suspected bacterial meningitis:** Risk-benefit may favor LP even with mild coagulopathy — discuss with attending. [9][10]',
    citation: [9, 10],
    next: 'lp-coag-decision',
    summary: 'Check INR and platelets — INR >1.5 or platelets <50K are relative contraindications',
  },

  {
    id: 'lp-coag-decision',
    type: 'question',
    module: 2,
    title: 'Coagulation Status',
    body: 'Is the patient\'s coagulation acceptable for LP?\n\n**Safe thresholds:**\n• Platelets >40,000/mm³\n• INR <1.5\n• No active anticoagulation (or appropriately held)\n\n**Consider reversal or delay if:**\n• Platelets <40,000\n• INR ≥1.5\n• DOAC within 72 hours',
    options: [
      { label: 'Coagulation acceptable', description: 'PLT >40k, INR <1.5, no active anticoagulation', next: 'lp-consent-prep' },
      { label: 'Mild coagulopathy', description: 'PLT 20-40k or INR 1.5-2.0 — proceed with caution', next: 'lp-coag-mild', urgency: 'urgent' },
      { label: 'Severe coagulopathy', description: 'PLT <20k, INR >2.0, active anticoagulation', next: 'lp-coag-severe', urgency: 'critical' },
    ],
    summary: 'Determine if coagulopathy needs correction before LP vs proceeding with caution',
  },

  {
    id: 'lp-coag-mild',
    type: 'info',
    module: 2,
    title: 'Mild Coagulopathy — Proceed with Caution',
    body: '**PLT 20,000-40,000 or INR 1.5-2.0**\n\n**Risk-benefit assessment:**\n• Spinal hematoma is rare even in this range\n• Suspected bacterial meningitis: benefit likely outweighs risk\n• Elective LP: consider correction first\n\n**Risk reduction strategies:**\n• Use smallest gauge needle practical (22-25G)\n• Single attempt if possible (avoid multiple passes)\n• Atraumatic (pencil-point) needle preferred\n• Avoid antiplatelet/anticoagulant post-procedure for 24h\n\n**Platelet transfusion thresholds:**\n• AABB 2025: PLT >20,000 may be sufficient for diagnostic LP\n• Traditional: Transfuse to >50,000 if time allows\n• In meningitis: Do NOT delay LP for platelet transfusion\n\n**Post-procedure monitoring:**\n• Monitor for back pain, leg weakness, urinary retention\n• Low threshold for MRI spine if symptoms develop',
    citation: [9, 10],
    next: 'lp-consent-prep',
    summary: 'Mild coagulopathy (INR 1.5-2, plt 20-40k): proceed with smallest needle, apply pressure after',
    skippable: true,
  },

  {
    id: 'lp-coag-severe',
    type: 'info',
    module: 2,
    title: 'Severe Coagulopathy — High Risk',
    body: '**PLT <20,000, INR >2.0, or Active Anticoagulation**\n\n**Options:**\n\n1. **Correct coagulopathy first (if time allows):**\n   • Platelet transfusion (target >50,000)\n   • Vitamin K + PCC for warfarin (FFP slower)\n   • Idarucizumab for dabigatran\n   • 4F-PCC for Factor Xa inhibitors (andexanet alfa no longer marketed in the US)\n   • Wait for DOAC clearance (72h+)\n\n2. **Proceed despite risk (bacterial meningitis):**\n   • Discuss with attending\n   • Document risk-benefit discussion\n   • Use smallest needle, single attempt\n   • Close monitoring post-procedure\n\n3. **Empiric treatment without LP:**\n   • Treat based on clinical syndrome\n   • Blood cultures often yield organism\n   • LP when coagulation corrected\n\n**⚠️ In suspected bacterial meningitis:**\n• Mortality from untreated meningitis >> risk of spinal hematoma\n• Err on the side of treatment\n• Some experts proceed regardless of coagulation status [9][10]',
    citation: [9, 10],
    next: 'lp-consent-prep',
    summary: 'Severe coagulopathy: correct before LP — vit K + PCC for warfarin, platelets for thrombocytopenia, hold/reverse anticoagulants',
    safetyLevel: 'warning',
  },

  {
    id: 'lp-consent-prep',
    type: 'info',
    module: 2,
    title: 'Consent & Preparation',
    body: '**Informed Consent — Discuss:**\n• Indication for procedure\n• Alternative options\n• Risks: PDPH (10-30%), back pain (35%), bleeding, infection, nerve injury, herniation (rare)\n• Benefits: Diagnosis and/or treatment\n\n**Equipment Checklist:**\n☐ LP tray (commercially prepared or assembled)\n☐ Sterile gloves, drapes, prep solution\n☐ **Spinal needle** (22-25G atraumatic preferred)\n☐ Local anesthetic (1% lidocaine, 25G needle for infiltration)\n☐ Manometer with 3-way stopcock (for opening pressure)\n☐ Collection tubes (4 tubes, labeled 1-4)\n☐ Sterile gauze, bandage\n☐ Face mask (operator and assistant)\n\n**Standard LP Collection:**\n• Tube 1: Cell count and differential (1-2 mL)\n• Tube 2: Protein, glucose (1-2 mL)\n• Tube 3: Gram stain, culture, other (2-3 mL)\n• Tube 4: Cell count (1-2 mL) — compare to tube 1 for traumatic tap\n• Additional: Cryptococcal Ag, oligoclonal bands, cytology as indicated',
    next: 'lp-position-choice',
    summary: 'Consent, position, and prepare equipment — atraumatic needle reduces post-LP headache by 50%',
  },

  // =====================================================================
  // MODULE 3: POSITIONING & EQUIPMENT
  // =====================================================================

  {
    id: 'lp-position-choice',
    type: 'question',
    module: 3,
    title: 'Patient Positioning',
    body: '**Choose patient position based on clinical needs:**\n\n**Lateral Decubitus:**\n✓ REQUIRED for accurate opening pressure measurement\n✓ Standard for most diagnostic LPs\n✓ Patient lies on side, knees to chest, neck flexed\n\n**Sitting Position:**\n✓ Wider interspinous spaces — higher success rate\n✓ Better for obese patients\n✗ CANNOT accurately measure opening pressure\n✗ Opening pressure falsely elevated in sitting\n\n**Prone (Fluoroscopy):**\n• Used for fluoroscopy-guided procedures\n• Opening pressure 32% higher than lateral\n\nWhich position will you use?',
    options: [
      { label: 'Lateral decubitus', description: 'Standard position — required for opening pressure', next: 'lp-lateral-position' },
      { label: 'Sitting', description: 'For difficult landmarks, obesity — cannot measure OP accurately', next: 'lp-sitting-position' },
    ],
    summary: 'Lateral decubitus for opening pressure measurement; sitting for easier access in obese patients',
  },

  {
    id: 'lp-lateral-position',
    type: 'info',
    module: 3,
    title: 'Lateral Decubitus Positioning',
    body: '**Lateral Decubitus Position — Setup:** [1][2]\n\n1. Patient lies on side (traditionally left lateral)\n2. **Spine parallel** to bed edge, perpendicular to floor\n3. Knees drawn toward chest (fetal position)\n4. Neck flexed (chin toward chest)\n5. **Ensure spine is NOT rotated** — shoulders and hips stacked\n6. Place pillow between knees for comfort\n7. Assistant holds position steady\n\n**For Opening Pressure Measurement:**\n• Patient MUST be relaxed (no straining)\n• **Legs extended** (not flexed to chest) — reduces intra-abdominal pressure\n• Head in neutral position\n• Bed completely flat\n• Measure BEFORE withdrawing CSF\n\n**Common errors:**\n• Spine rotation (misaligns interspinous spaces)\n• Over-flexion causing airway compromise\n• Patient straining (falsely elevates OP)\n• Head-up bed position (falsely elevates OP)',
    citation: [1, 2],
    next: 'lp-needle-selection',
    summary: 'Lateral decubitus: fetal position, line up shoulders and hips — back at edge of bed, perpendicular',
    skippable: true,
  },

  {
    id: 'lp-sitting-position',
    type: 'info',
    module: 3,
    title: 'Sitting Position',
    body: '**Sitting Position — Setup:** [1][2]\n\n1. Patient sits on bed edge, feet supported on stool\n2. Leans forward over bedside table with pillow\n3. "Cat stretch" — arches lower back outward\n4. Head flexed, chin to chest\n5. Arms resting on table or pillow\n\n**Advantages:**\n• Wider interspinous spaces (gravity-assisted)\n• Higher first-attempt success rate\n• Better for obese patients (landmarks more palpable)\n• Patient often more comfortable\n\n**Disadvantages:**\n• **CANNOT accurately measure opening pressure**\n• Venous pooling may cause syncope in some patients\n• Requires patient cooperation\n\n⚠️ **If opening pressure measurement is needed:**\n• Must use lateral decubitus position\n• Or: obtain CSF in sitting, then reposition for manometry (less reliable)',
    citation: [1, 2],
    next: 'lp-needle-selection',
    summary: 'Sitting: patient hunched forward hugging pillow — easier landmark identification but no OP measurement',
    skippable: true,
  },

  {
    id: 'lp-needle-selection',
    type: 'info',
    module: 3,
    title: 'Spinal Needle Selection',
    body: '**Needle Types:** [1][11]\n\n| Type | Tip | PDPH Rate | Notes |\n|------|-----|-----------|-------|\n| **Quincke** | Cutting/beveled | 15-30% | Tactile "dura click"; easier insertion |\n| **Whitacre** | Pencil-point (blunt) | ~4% | Atraumatic; side port; spreads fibers |\n| **Sprotte** | Pencil-point | ~4% | Atraumatic; larger side port |\n\n**⚠️ USE ATRAUMATIC (pencil-point) NEEDLES when available**\n• Dramatically reduces PDPH (4% vs 15-30%)\n• Whitacre or Sprotte preferred\n\n**Gauge Selection:**\n\n| Gauge | PDPH Risk | Use |\n|-------|-----------|-----|\n| 20G | Higher | Therapeutic drainage, fluoroscopy |\n| **22G** | Moderate | **Standard diagnostic LP** |\n| 25G | Lower | If skill allows; diagnostic |\n| 27G | Lowest (~1.7%) | Obstetric anesthesia |\n\n**Length:**\n• Standard: 3.5 inches (8.9 cm) — most patients\n• Long: 5-6 inches — **obese patients**\n\n**Depth to subarachnoid space:**\n• Normal BMI: ~44 mm\n• Overweight: ~51 mm\n• Obese: ~64 mm\n\n**Bevel Orientation (Quincke):**\n• Position bevel **PARALLEL** to longitudinal dural fibers (perpendicular to spine)\n• Reduces PDPH by spreading rather than cutting fibers [1][11]',
    citation: [1, 11],
    next: 'lp-landmark-id',
    summary: 'Use atraumatic (Sprotte/Whitacre) needle 22G — reduces PDPH from 12% to 6% vs cutting needle',
    safetyLevel: 'warning',
  },

  {
    id: 'lp-landmark-id',
    type: 'info',
    module: 3,
    title: 'Landmark Identification',
    body: '**Surface Landmarks:** [1][2]\n\n**Tuffier\'s Line (Intercristal Line):**\n• Line connecting superior aspects of **iliac crests**\n• Crosses spine at **L4 vertebral body** or **L4-L5 interspace**\n• Palpate spinous processes to confirm level\n\n⚠️ **Landmark accuracy is poor in ~30% of patients**\n• Consider ultrasound for difficult landmarks\n• Obese patients: landmarks palpable in only 32%\n\n**Target Interspaces:**\n• **L3-L4** (preferred) or **L4-L5**\n• Below conus medullaris (ends at L1 in adults)\n• Cauda equina (mobile nerve roots) — lower injury risk\n\n**Palpation Technique:**\n1. Place hand over iliac crest, thumb toward spine\n2. Find intercristal line (L4 level)\n3. Palpate spinous processes above and below\n4. Identify interspinous space (soft depression)\n5. Mark insertion point with skin indentation or marker\n\n**If landmarks unclear:**\n• Consider **ultrasound guidance** (87% vs 50% first-attempt success)\n• Consider **paramedian approach** (avoids midline structures)\n• Consider sitting position (opens interspaces)',
    citation: [1, 2],
    next: 'lp-approach-choice',
    summary: 'Tuffier line (iliac crests) = L4 spinous process — enter at L3-4 or L4-5 interspace',
  },

  {
    id: 'lp-approach-choice',
    type: 'question',
    module: 3,
    title: 'LP Approach Selection',
    body: '**Choose your approach:** [1][2][12]\n\n**MIDLINE Approach:**\n• Standard technique\n• Needle through interspinous ligaments\n• Requires good spine flexion\n\n**PARAMEDIAN Approach:**\n• **30-40% higher first-attempt success** than midline\n• Avoids supraspinous/interspinous ligaments\n• Does NOT require full spine flexion\n• Better for: elderly (calcified ligaments), kyphosis/scoliosis, failed midline\n• Lower PDPH incidence\n\n**Consider PARAMEDIAN if:**\n• Failed midline attempts\n• Calcified ligaments (age >50)\n• Severe degenerative changes\n• Cannot flex spine adequately\n• Kyphosis or scoliosis\n\nPredicted difficult anatomy (obesity, nonpalpable landmarks) or prior failed attempts: [Ultrasound-guided technique](#/info/lp-ultrasound) to mark midline, level, and depth.\n\nWhich approach will you use?',
    options: [
      { label: 'Midline approach', description: 'Standard technique — through interspinous space', next: 'lp-midline-start' },
      { label: 'Paramedian approach', description: '30-40% higher success — avoids ligaments. Opens 3-step visual guide.', next: 'lp-paramedian-steps' },
    ],
    summary: 'Midline approach is standard; paramedian for elderly or difficult anatomy (calcified ligaments)',
  },

  // =====================================================================
  // MODULE 4: MIDLINE TECHNIQUE
  // =====================================================================

  {
    id: 'lp-midline-start',
    type: 'info',
    module: 4,
    title: 'Midline Approach — Technique',
    body: '[Midline LP Step-by-Step Guide](#/info/lp-midline-steps)\n\n**Preparation:**\n1. Position patient (lateral decubitus or sitting)\n2. Identify landmarks, mark insertion site\n3. Sterile prep — wide area with chlorhexidine or povidone-iodine\n4. Drape with sterile fenestrated drape\n5. Don sterile gloves\n\n**Local Anesthesia:**\n1. Raise skin wheal with **1% lidocaine** using 25G needle\n2. Infiltrate deeper tissues along planned needle path\n3. Use up to 5-10 mL lidocaine\n4. Wait 1-2 minutes for effect\n\n**Layers traversed (midline):**\n1. Skin\n2. Subcutaneous tissue\n3. **Supraspinous ligament**\n4. **Interspinous ligament**\n5. **Ligamentum flavum** (distinct "pop")\n6. Epidural space\n7. **Dura mater** (second "pop")\n8. Arachnoid mater\n9. **Subarachnoid space** (CSF) ✓ [1][2]',
    images: [{ src: 'images/lumbar-puncture/lp-midline-anatomy.png', alt: 'Lumbar puncture midline approach showing needle trajectory through interspinous space into subarachnoid space', caption: 'Midline approach: Needle enters through interspinous ligaments, traverses ligamentum flavum and dura to reach subarachnoid space containing CSF. (BruceBlaus / Blausen Medical, CC BY 3.0, Wikimedia Commons)' }],
    citation: [1, 2],
    next: 'lp-midline-insertion',
    summary: 'Midline: anesthetize skin and subcutaneous tissue, then advance needle with stylet',
    skippable: true,
  },

  {
    id: 'lp-midline-insertion',
    type: 'info',
    module: 4,
    title: 'Midline — Needle Insertion',
    body: '**Needle Insertion:** [1][2]\n\n1. **Entry point:** Midway between spinous processes, at superior aspect of inferior spinous process\n2. **Angle:** Direct needle **15 degrees cephalad** (toward umbilicus)\n3. **Bevel orientation:** Parallel to longitudinal dural fibers (Quincke)\n4. **Advance slowly** — feel for resistance changes\n\n**Tactile Feedback:**\n• Initial increased resistance: ligaments\n• **"Pop" or "give":** Ligamentum flavum → epidural space\n• **Second "pop":** Dura → subarachnoid space\n• With pencil-point needles: "give" may be subtle\n\n**Depth Estimates:**\n• Normal BMI: 4-5 cm (1.5-2 inches)\n• Overweight: 5-6 cm\n• Obese: 6-8+ cm\n\n**If bone encountered:**\n• Withdraw to subcutaneous tissue\n• Redirect more cephalad or caudad\n• Ensure midline position (not lateral)\n• Consider paramedian approach if multiple failures',
    citation: [1, 2],
    next: 'lp-csf-obtained',
    summary: 'Advance toward umbilicus with slight cephalad angle — feel pop through ligamentum flavum and dura',
    skippable: true,
  },

  // =====================================================================
  // MODULE 5: PARAMEDIAN TECHNIQUE
  // =====================================================================

  {
    id: 'lp-paramedian-start',
    type: 'info',
    module: 5,
    title: 'Paramedian Approach — Technique',
    body: "**Why paramedian?** [2][12][16]\n• Midline route crosses the supraspinous and interspinous ligaments, which are frequently ossified, with osteophytes, in elderly patients and those with spine pathology\n• Paramedian route passes through paraspinal soft tissue and reaches the interlaminar window lateral to those ligaments\n• **30-40% higher first-attempt success** than midline in trial data [12]\n• Does not require full spinal flexion; works in lateral decubitus or sitting\n• L5-S1 is usually the largest interlaminar space and often the most accessible in older patients [16]\n\n**Best for:**\n• Age >50 or known degenerative spine disease\n• Failed midline attempts\n• Kyphosis or scoliosis\n• Limited ability to flex\n\n**Use caution:** severe obesity (longer, less predictable path).\n\n**Layers traversed (paramedian):**\n1. Skin\n2. Subcutaneous tissue\n3. Paraspinal muscles\n4. Ligamentum flavum\n5. Epidural space\n6. Dura mater\n7. Subarachnoid space\n\n**Needle feel differs from midline:** there is no ligamentous loss of resistance. Often the only distinct give is the dural puncture. [16]",
    citation: [2, 12, 16],
    next: 'lp-paramedian-insertion',
    summary: "Paramedian: target L4-L5 or L5-S1; enter 2 cm lateral and 2 cm caudal; aim 30-45° cephalomedial",
    skippable: true,
  },

  {
    id: 'lp-paramedian-steps',
    type: 'info',
    module: 5,
    title: 'Paramedian LP — Step-by-Step Guide',
    body: "[Why and when](#/node/lp-paramedian-start) | [Insertion detail and troubleshooting](#/node/lp-paramedian-insertion)\n\n**Technique per Hadzic (NYSORA).** [16]\n\n---\n\n**STEP 1: LOCATE THE TARGET INTERSPACE**\n• Straighten the patient first; correct any lean if scoliosis is present\n• Keep one hand on the **iliac crest** and your thumb on the **midline spinous processes** throughout\n• Intercristal (Tuffier) line crosses at about **L4-L5** in most, not all, patients\n• Whatever palpation suggests, stay in the **lower third of the lumbar spine**: target **L4-L5 or L5-S1**. L5-S1 is usually the largest interlaminar space\n\n---\n\n**STEP 2: MARK THE ENTRY POINT**\nFrom the center of the target interspace:\n• **2 cm lateral** to midline\n• **2 cm caudal**\n• Infiltrate local anesthetic into skin, subcutaneous tissue and paraspinal muscle along the planned track\n\n---\n\n**STEP 3: TRAJECTORY AND CONFIRMATION**\n• Direct the needle **30-45° cephalad and medially**, toward the interspace\n• **Expect no ligamentous loss of resistance.** The needle crosses soft tissue only; the first distinct give is usually the dura\n• Advance in small steps and check the hub for CSF frequently\n• Bone (lamina): withdraw to subcutaneous tissue, redirect more cephalad and walk off the superior lamina edge",
    citation: [12, 16],
    images: [
      { src: 'images/lumbar-puncture/lp-paramedian-step1-landmarks.svg', alt: 'Step 1: landmarks. Hand on iliac crest, thumb on midline; intercristal line near L4-L5; target L4-L5 or L5-S1', caption: 'Step 1: Hand on the iliac crest, thumb on the midline. The intercristal line crosses near L4-L5; stay in the lower lumbar spine (L4-L5 or L5-S1).' },
      { src: 'images/lumbar-puncture/lp-paramedian-entry-photo.jpg', alt: 'Skeleton model of the lower lumbar spine and pelvis with the entry point marked 2 cm lateral and 2 cm caudal', caption: 'Step 2: Entry point 2 cm lateral to midline and 2 cm caudal to the center of the target interspace.' },
      { src: 'images/lumbar-puncture/lp-paramedian-step3-trajectory.svg', alt: 'Step 3: needle trajectory 30-45 degrees cephalad and medial into the interlaminar window, posterior and sagittal views', caption: 'Step 3: Trajectory 30-45° cephalad and medial. Soft tissue only; the first distinct give is usually the dura.' },
    ],
    next: 'lp-paramedian-insertion',
    summary: "Paramedian 3-step: L4-L5 or L5-S1 → entry 2 cm lateral + 2 cm caudal → 30-45° cephalomedial, no ligament LOR",
    skippable: true,
  },

  {
    id: 'lp-paramedian-insertion',
    type: 'info',
    module: 5,
    title: 'Paramedian — Needle Insertion',
    body: "**Entry point:** [16]\n• **2 cm lateral and 2 cm caudal** to the center of the target interspace (L4-L5 or L5-S1)\n• Iliac crest hand and midline thumb stay on the landmarks until the needle is placed\n\n**Needle trajectory:**\n1. Introduce through the anesthetized skin wheal\n2. Angle **30-45° cephalad and medially**, toward the interlaminar window\n3. The track crosses paraspinal muscle, then ligamentum flavum, then dura\n\n**Depth:** typically 4-8 cm; the oblique track is longer than midline\n\n**Tactile feedback:**\n• No supraspinous or interspinous ligament pops\n• Ligamentum flavum is often subtle; the **dural puncture may be the only distinct loss of resistance** [16]\n• Withdraw the stylet frequently once near expected depth\n\n**If bone (lamina) is contacted:**\n• Note depth (lamina sits just superficial to the interlaminar window)\n• Withdraw to subcutaneous tissue\n• Redirect more cephalad and walk off the superior edge of the lamina\n• If repeated contact, adjust the medial angle; consider ultrasound to mark the interlaminar window\n\n**Opening pressure:** measure in lateral decubitus with legs extended after CSF return.",
    citation: [2, 12, 16],
    next: 'lp-csf-obtained',
    summary: 'Paramedian avoids supraspinous and interspinous ligaments — useful in elderly with calcification',
    skippable: true,
  },

  // =====================================================================
  // MODULE 6: OPENING PRESSURE & CSF COLLECTION
  // =====================================================================

  {
    id: 'lp-csf-obtained',
    type: 'question',
    module: 6,
    title: 'CSF Obtained',
    body: '**CSF Flow:**\n\nOnce CSF flows:\n1. Remove stylet\n2. Observe CSF appearance (clear, cloudy, bloody)\n3. Allow CSF to drip passively\n\n**If no CSF flow:**\n• Rotate needle 90° (bevel may be against nerve root)\n• Advance 1-2 mm\n• Replace stylet, advance, then remove\n• Aspirate gently (may cause nerve root injury)\n\n**Opening Pressure Measurement:**\nDo you need to measure opening pressure?',
    options: [
      { label: 'Yes — measure opening pressure', description: 'IIH, SAH, meningitis — OP is diagnostic', next: 'lp-op-technique' },
      { label: 'No — collect CSF only', description: 'MS workup, GBS, etc. — OP not critical', next: 'lp-csf-collection' },
    ],
    summary: 'CSF obtained: measure opening pressure first, then collect tubes in order (1-4)',
  },

  {
    id: 'lp-op-technique',
    type: 'info',
    module: 6,
    title: 'Opening Pressure Measurement',
    body: '[How to Measure Opening Pressure](#/info/lp-op-guide)\n\n**Technique:** [1][13]\n\n1. **BEFORE** withdrawing any CSF\n2. Attach **3-way stopcock** to needle hub\n3. Connect **manometer column** (marked in cm H₂O)\n4. Open stopcock to allow CSF to rise in column\n\n**Patient Requirements for Accurate OP:**\n• **Lateral decubitus position** (NOT sitting)\n• Patient completely **relaxed** (no straining, no Valsalva)\n• **Legs extended** (not flexed to chest) — reduces intra-abdominal pressure\n• Head in **neutral position**\n• Bed completely **flat**\n\n**Reading:**\n• Wait for fluid column to stop oscillating with respirations\n• Read at meniscus\n• Normal: **6-25 cm H₂O** (adults), <28 cm H₂O (children)\n\n**Factors that FALSELY ELEVATE OP:**\n• Patient straining/Valsalva\n• Knees flexed to chest\n• Anxiety, crying\n• Head-up bed position\n• Sitting position\n• Obesity\n• Prone position (+32%) [1][13]',
    citation: [1, 13],
    calculatorLinks: [
      { id: 'lp-op-interpreter', label: 'Opening Pressure Interpreter' },
    ],
    next: 'lp-op-interpretation',
    summary: 'Opening pressure: patient relaxed in lateral decubitus, legs extended after needle placed',
    skippable: true,
  },

  {
    id: 'lp-op-interpretation',
    type: 'info',
    module: 6,
    title: 'Opening Pressure — Interpretation',
    body: '**Normal Opening Pressure:** [1][13]\n\n| Population | Normal Range |\n|------------|-------------|\n| Adults | 6-25 cm H₂O |\n| Children | <28 cm H₂O |\n| Population mean | ~18 cm H₂O |\n\n**Elevated OP (>25 cm H₂O):**\n• Idiopathic intracranial hypertension (IIH)\n• Meningitis (bacterial, fungal, TB)\n• SAH (elevated in ~60%)\n• Cerebral venous sinus thrombosis\n• Mass lesion/tumor\n• Hydrocephalus\n• Hypertensive/hepatic encephalopathy\n\n**Low OP (<6 cm H₂O):**\n• CSF leak (post-LP, traumatic, spontaneous)\n• Dehydration/hypovolemia\n• Intracranial hypotension syndrome\n\n**Therapeutic Drainage (IIH):**\n• Remove 30-50 mL CSF\n• Target closing pressure: 10-15 cm H₂O\n• Provides immediate symptom relief [1][13]',
    citation: [1, 13],
    next: 'lp-csf-collection',
    summary: 'Normal OP: 6-25 cmH2O in adults. >25 cmH2O elevated (IIH, meningitis). <6 cmH2O suggests CSF leak',
    skippable: true,
  },

  {
    id: 'lp-csf-collection',
    type: 'info',
    module: 6,
    title: 'CSF Collection',
    body: '**Standard Collection:**\n\n| Tube | Contents | Volume | Tests |\n|------|----------|--------|-------|\n| **1** | First CSF | 1-2 mL | Cell count, differential |\n| **2** | | 1-2 mL | Protein, glucose |\n| **3** | | 2-3 mL | Gram stain, culture, PCR |\n| **4** | Last CSF | 1-2 mL | Cell count (compare to tube 1) |\n\n**Additional tests as indicated:**\n• Cryptococcal antigen (fungal meningitis)\n• Oligoclonal bands, IgG index (MS)\n• Cytology (leptomeningeal carcinomatosis)\n• VDRL (neurosyphilis)\n• AFB smear/culture (TB meningitis)\n• Adenosine deaminase (ADA) — TB\n• Viral PCR panel (HSV, enterovirus)\n\n**Routine Collection Volume:**\n• Diagnostic LP: 8-15 mL total\n• CSF regenerates ~20 mL/hour\n• Safe to remove up to 30-40 mL (adults)\n\n**Closing the Procedure:**\n1. **Replace stylet** before withdrawing needle (reduces PDPH)\n2. Withdraw needle smoothly\n3. Apply pressure with sterile gauze\n4. Small bandage over site\n5. Patient may lie flat or ambulante (bed rest NOT proven to prevent PDPH)',
    next: 'lp-csf-analysis-intro',
    summary: 'Tube 1: cell count + diff. Tube 2: glucose + protein. Tube 3: special studies. Tube 4: repeat cell count',
  },

  // =====================================================================
  // MODULE 7: CSF ANALYSIS
  // =====================================================================

  {
    id: 'lp-csf-analysis-intro',
    type: 'info',
    module: 7,
    title: 'CSF Analysis — Interpretation',
    body: '[CSF Lab Interpreter Tool](#/calculator/lp-lab-interpreter)\n\n**Normal CSF Values (Adults):**\n\n| Parameter | Normal |\n|-----------|---------|\n| Appearance | Clear, colorless |\n| WBC | 0-5 cells/µL |\n| RBC | 0 cells/µL |\n| Protein | 15-45 mg/dL |\n| Glucose | 40-85 mg/dL |\n| CSF:Serum glucose | >0.6 |\n| Lactate | <25 mg/dL |\n\n**Rapid Assessment:**\n• **Clear CSF:** Likely viral or early bacterial\n• **Cloudy/turbid:** WBC >200/µL — bacterial until proven otherwise\n• **Xanthochromic (yellow):** SAH or old blood\n• **Bloody:** Traumatic tap vs SAH\n\n**High-Certainty Bacterial Meningitis (>99% specificity):**\nAny ONE of:\n• Glucose <34 mg/dL\n• Protein >220 mg/dL\n• WBC >2,000/µL\n• Neutrophils >1,180/µL [4][14]',
    citation: [4, 14],
    calculatorLinks: [
      { id: 'lp-lab-interpreter', label: 'CSF Lab Interpreter' },
    ],
    next: 'lp-csf-patterns',
    summary: 'CSF interpretation: WBC count, protein, glucose, Gram stain — pattern differentiates bacterial vs viral',
  },

  {
    id: 'lp-csf-patterns',
    type: 'info',
    module: 7,
    title: 'CSF Patterns by Disease',
    body: '**CSF Patterns:** [4][14]\n\n| Condition | WBC | Type | Protein | Glucose |\n|-----------|-----|------|---------|--------|\n| **Bacterial** | 100-10,000+ | PMN | 100-500+ | <40 (low) |\n| **Viral** | 5-1000 | Lymph | Normal-150 | Normal |\n| **TB** | 100-500 | Lymph | 100-500 | <45 (low) |\n| **Fungal** | 20-500 | Lymph | 50-500 | Low |\n| **SAH** | Variable | RBC+WBC | Elevated | Normal |\n| **GBS** | 0-10 | — | 45-200+ | Normal |\n| **MS** | 0-50 | Lymph | Normal-100 | Normal |\n\n**Bacterial Meningitis Clues:**\n• CSF:blood glucose ratio <0.36\n• Lactate >35 mg/dL\n• Gram stain positive in 60-90%\n\n**TB Meningitis Clues:**\n• ADA >10 IU/L\n• Lymphocyte predominance\n• Low glucose (ratio <0.5)\n• AFB smear often negative (20-40% sensitive)\n\n**GBS (Albuminocytologic Dissociation):**\n• Elevated protein with normal or near-normal WBC\n• Classic finding, though not always present early [4][14]',
    citation: [4, 14],
    next: 'lp-traumatic-vs-sah',
    summary: 'Bacterial: high WBC (PMNs), low glucose, high protein. Viral: lymphocytes, normal glucose, mild protein elevation',
    safetyLevel: 'warning',
  },

  {
    id: 'lp-traumatic-vs-sah',
    type: 'info',
    module: 7,
    title: 'Traumatic Tap vs True SAH',
    body: '**Distinguishing Traumatic LP from SAH:** [5][6]\n\n**Classic Teaching (Tube 1 vs Tube 4):**\n• Traumatic tap: RBC decreases tube 1 → tube 4\n• True SAH: RBC count remains constant\n\n⚠️ **Reality: RBC clearing is UNRELIABLE**\n• Clearing to zero/near-zero = strong evidence for traumatic tap\n• Partial clearing (25% reduction) occurs in BOTH traumatic tap AND SAH\n• Stable RBC count = concerning for SAH\n\n**XANTHOCHROMIA is the KEY:**\n\n| Finding | Interpretation |\n|---------|---------------|\n| **Bilirubin present** | DEFINITIVE SAH (requires >9-10h to develop) |\n| Oxyhemoglobin only | Non-specific (occurs 2-4h post-bleed or traumatic) |\n| No xanthochromia | SAH unlikely if LP >12h after headache |\n\n**Best Approach:**\n• <2000 RBC/µL + NO xanthochromia = SAH excluded (100% sensitive)\n• <5 RBC in final tube = SAH clearly excluded\n• Xanthochromia present (LP >12h post-headache) = SAH confirmed\n• Erythrophagocytosis or hemosiderin macrophages = SAH\n\n**CSF Correction Formulas (Traumatic Tap):**\n• Corrected WBC = Observed WBC − (Blood WBC × CSF RBC / Blood RBC)\n• Simplified: Subtract 1 WBC per 500-1000 RBC\n• Protein: Subtract 1 mg/dL per 1000 RBC [5][6]',
    citation: [5, 6],
    next: 'lp-complications-intro',
    summary: 'Traumatic tap: RBCs decrease tube 1 to 4. SAH: RBCs same all tubes + xanthochromia after 12h',
    safetyLevel: 'warning',
  },

  // =====================================================================
  // MODULE 8: COMPLICATIONS & POST-PROCEDURE
  // =====================================================================

  {
    id: 'lp-complications-intro',
    type: 'question',
    module: 8,
    title: 'Post-Procedure',
    body: '**Post-LP Care:**\n\n• **Bed rest:** NOT proven to prevent PDPH — patient may ambulate\n• **Hydration:** Encourage fluids (not proven but generally recommended)\n• **Analgesia:** PRN for back discomfort\n• **Activity:** Resume normal activity\n\n**Return precautions — Seek care for:**\n• Severe headache (especially positional)\n• Back pain with leg weakness\n• Numbness or tingling in legs\n• Urinary retention or incontinence\n• Fever\n\n**Expected:**\n• Mild back soreness (35%) — transient\n• Small amount of local bleeding\n\nDid any complications occur?',
    options: [
      { label: 'No complications', description: 'Successful LP, routine post-procedure care', next: 'lp-disposition' },
      { label: 'Post-dural puncture headache (PDPH)', description: 'Positional headache, worse upright', next: 'lp-pdph-management' },
      { label: 'Failed LP', description: 'Unable to obtain CSF', next: 'lp-failed' },
      { label: 'Other complication', description: 'Bleeding, nerve symptoms, infection concern', next: 'lp-other-complications' },
    ],
    summary: 'Post-LP complications: headache (most common), infection, bleeding, nerve injury, herniation (rare)',
  },

  {
    id: 'lp-pdph-management',
    type: 'info',
    module: 8,
    title: 'Post-Dural Puncture Headache (PDPH)',
    body: '**PDPH Characteristics:** [11][15]\n• Bilateral frontal or occipital headache\n• **POSITIONAL:** Worse upright, better supine\n• Onset: Usually within 5 days of LP\n• Associated: Nausea, neck stiffness, photophobia, tinnitus\n\n**Incidence:**\n• Cutting needles (Quincke): 15-30%\n• Atraumatic needles (Whitacre): ~4%\n• Risk factors: Female, young (18-40), low BMI, pregnancy, history of headaches\n\n**Treatment:**\n\n**1. Conservative (first-line):**\n• Bed rest (symptom relief)\n• Hydration\n• **Caffeine** 300-500 mg PO (or caffeine sodium benzoate 500 mg IV)\n• Analgesics (NSAIDs, acetaminophen)\n• Usually resolves in 1-2 weeks\n\n**2. Pharmacologic (adjuncts):**\n• Pregabalin\n• Hydrocortisone\n• Aminophylline IV\n\n**3. Epidural Blood Patch (definitive):**\n• Gold standard for severe/refractory PDPH\n• Inject **15-20 mL autologous blood** into epidural space\n• Success rate: **75-95%**\n• 20-30% require second patch\n• Usually performed by anesthesia [11][15]',
    citation: [11, 15],
    next: 'lp-disposition',
    summary: 'Post-dural puncture headache: positional (worse upright), caffeine, analgesics — blood patch if refractory',
  },

  {
    id: 'lp-failed',
    type: 'info',
    module: 8,
    title: 'Failed LP — Next Steps',
    body: '**Failed LP — Options:**\n\n**1. Reassess technique:**\n• Confirm landmarks (consider US; see [Ultrasound-guided technique](#/info/lp-ultrasound))\n• Try different interspace (L3-L4 vs L4-L5)\n• Optimize positioning (more flexion)\n• Try sitting position if in lateral\n\n**2. Try PARAMEDIAN approach:**\n• 30-40% higher success than midline\n• Especially useful if calcified ligaments\n\n**3. Ultrasound guidance** ([technique](#/info/lp-ultrasound)):\n• Mark midline, level, and depth\n• First-attempt success: 87% (US) vs 50% (landmark)\n• Especially useful in obese patients\n\n**4. Fluoroscopy-guided LP:**\n• Performed by interventional radiology\n• Gold standard for difficult anatomy\n• Indicated after failed bedside attempts\n\n**5. Alternative diagnosis:**\n• If meningitis suspected: Treat empirically, try LP later\n• Blood cultures may yield organism\n• Consider empiric treatment based on clinical syndrome\n\n**Maximum attempts:**\n• No strict rule, but multiple attempts increase PDPH risk\n• Consider stopping after 3-4 failed attempts\n• Consult IR or anesthesia for assistance [1]',
    citation: [1],
    next: 'lp-disposition',
    summary: 'Failed LP: reposition, try one level up/down, use ultrasound guidance, or paramedian approach',
  },

  {
    id: 'lp-other-complications',
    type: 'info',
    module: 8,
    title: 'LP Complications',
    body: '**Rare but Serious Complications:** [1][9]\n\n**Epidural/Spinal Hematoma:**\n• Incidence: 0.20-0.23% (very rare)\n• Symptoms: Back pain, progressive weakness, sensory changes, urinary retention\n• Diagnosis: **MRI spine URGENT**\n• Treatment: Emergent neurosurgery consult, surgical decompression if deficit\n\n**Brain Herniation:**\n• Risk: Mass lesion, elevated ICP\n• Prevention: Follow CT criteria\n• Signs: Rapid deterioration, pupil changes, posturing\n• Management: Emergent neurosurgery, ICP management\n\n**Infection (Iatrogenic Meningitis):**\n• Usually from operator\'s oral flora (streptococci)\n• Prevention: Sterile technique, face mask\n• If suspected: Re-LP, cultures, empiric antibiotics\n\n**Nerve Root Irritation:**\n• Radicular pain/paresthesias during procedure\n• Usually transient\n• Withdraw needle slightly, redirect\n\n**Subdural Hematoma (Rare):**\n• Can occur with significant CSF leak\n• Presents with headache, altered mental status\n• CT head diagnostic [1][9]',
    citation: [1, 9],
    next: 'lp-disposition',
    summary: 'Epidural hematoma, infection, nerve root injury — all rare but require awareness and documentation',
    skippable: true,
  },

  {
    id: 'lp-disposition',
    type: 'result',
    module: 8,
    title: 'LP Complete — Disposition',
    body: '**Post-LP Disposition:**\n\n**Based on CSF Results:**\n• **Bacterial meningitis:** ICU admission, IV antibiotics, dexamethasone\n• **Viral meningitis:** Usually supportive care, may discharge stable patients\n• **SAH confirmed:** Neurosurgery consult, angiography, ICU\n• **IIH:** Neurology follow-up, acetazolamide, weight loss counseling\n• **MS/GBS workup:** Neurology admission for further evaluation\n\n**Discharge Instructions (Uncomplicated LP):**\n• Return for: Severe headache (positional), leg weakness, numbness, urinary issues, fever\n• May resume normal activity\n• Hydration encouraged\n• Mild back soreness expected (35%)\n\n**PDPH Management if Develops:**\n• Conservative: Caffeine, rest, hydration\n• If severe/persistent (>48h): Consider epidural blood patch\n\n**Follow-up:**\n• CSF culture results: 24-72 hours\n• Cytology: 2-3 days\n• Subspecialty follow-up as indicated',
    recommendation: 'LP complete. Disposition based on clinical indication and CSF results. Educate patient on return precautions including positional headache, leg weakness, and urinary symptoms.',
    summary: 'Disposition based on indication and CSF results — admit meningitis, discharge SAH rule-out if negative',
  },

];

export const LUMBAR_PUNCTURE_MODULE_LABELS = [
  'Indications',
  'Pre-procedure',
  'Positioning & Equipment',
  'Midline Technique',
  'Paramedian Technique',
  'Opening Pressure',
  'CSF Analysis',
  'Complications',
];

export const LUMBAR_PUNCTURE_CITATIONS: Citation[] = [
  { num: 1, text: 'Roberts JR, et al. Roberts and Hedges\' Clinical Procedures in Emergency Medicine and Acute Care. 7th ed. Elsevier; 2019. Chapter 60: Lumbar Puncture.' },
  { num: 2, text: 'Hadzic A, et al. NYSORA Textbook of Regional Anesthesia and Acute Pain Management. 2nd ed. McGraw-Hill; 2017. Chapter: Spinal Anesthesia.' },
  { num: 3, text: 'Tunkel AR, et al. Practice Guidelines for Bacterial Meningitis. IDSA/ACEP. Clin Infect Dis. 2004;39(9):1267-1284.' },
  { num: 4, text: 'van de Beek D, et al. Clinical features and prognostic factors in adults with bacterial meningitis. N Engl J Med. 2004;351(18):1849-1859.' },
  { num: 5, text: 'Perry JJ, et al. Differentiation between traumatic tap and subarachnoid hemorrhage: prospective cohort study. BMJ. 2015;350:h568.' },
  { num: 6, text: 'Edlow JA, Caplan LR. Avoiding pitfalls in the diagnosis of subarachnoid hemorrhage. N Engl J Med. 2000;342(1):29-36.' },
  { num: 7, text: 'Friedman DI, et al. Revised diagnostic criteria for idiopathic intracranial hypertension (IIH). Neurology. 2013;81(13):1159-1165.' },
  { num: 8, text: 'Hasbun R, et al. Computed tomography of the head before lumbar puncture in adults with suspected meningitis. N Engl J Med. 2001;345(24):1727-1733.' },
  { num: 9, text: 'Horlocker TT, et al. Regional Anesthesia in the Patient Receiving Antithrombotic or Thrombolytic Therapy: ASRA Guidelines. Reg Anesth Pain Med. 2021;46:28-51.' },
  { num: 10, text: 'Estcourt LJ, et al. Platelet transfusion thresholds for lumbar puncture. AABB Transfusion Guidelines. 2025.' },
  { num: 11, text: 'Arevalo-Rodriguez I, et al. Needle gauge and tip designs for preventing PDPH: Cochrane Review. Cochrane Database Syst Rev. 2017;4:CD007858.' },
  { num: 12, text: 'Seeberger MD, et al. Paramedian approach for spinal anesthesia: a prospective randomized trial. Anesth Analg. 2002;95(2):379-382.' },
  { num: 13, text: 'Lee SCM, et al. Opening pressure measurement in lumbar puncture: systematic review. J Neurol. 2019;266(12):3095-3106.' },
  { num: 14, text: 'Spanos A, et al. Differential diagnosis of bacterial meningitis: a meta-analysis. JAMA. 1989;262(19):2700-2707.' },
  { num: 15, text: 'Gaiser RR. Post-dural puncture headache: A clinical review. Anesthesiology. 2017;126:1000-1017.' },
  { num: 16, text: 'Hadzic A. Become a superstar in the OR with the paramedian technique (video). NYSORA. https://nysora.com/general/become-a-superstar-in-the-or-with-the-paramedian-technique/' },
];
