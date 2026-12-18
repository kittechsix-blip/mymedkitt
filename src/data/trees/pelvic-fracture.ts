// MedKitt — Pelvic Fracture Management
// High-energy mechanism → assessment → hemodynamic stabilization → classification → urogenital evaluation → definitive management
// 5 modules: Assessment → Hemodynamic → Classification → Urogenital → Definitive Management
// 40 nodes total.

import type { DecisionNode } from '../../models/types.js';

interface Citation {
  num: number;
  text: string;
}

export const PELVIC_FRACTURE_CRITICAL_ACTIONS = [
  { text: 'Apply pelvic binder immediately at level of greater trochanters (NOT iliac crests)', nodeId: 'pelvic-unstable' },
  { text: 'TXA 1g IV load within 3h of injury, then 1g over 8h - mortality benefit', nodeId: 'pelvic-unstable' },
  { text: 'FAST positive + unstable → OR for laparotomy (NOT angiography)', nodeId: 'pelvic-fast-positive' },
  { text: 'Do NOT rock pelvis to assess stability - may dislodge clots and worsen bleeding', nodeId: 'pelvic-start' },
  { text: 'Retrograde urethrogram BEFORE Foley if blood at meatus, high-riding prostate, or scrotal hematoma', nodeId: 'pelvic-urethral-injury' },
  { text: 'Intraperitoneal bladder rupture requires surgical repair - extraperitoneal can be managed with Foley', nodeId: 'pelvic-intraperitoneal-bladder' },
  { text: '90% of pelvic hemorrhage is venous (binder + resuscitation), 10% arterial (needs angio)', nodeId: 'pelvic-fast-negative' },
  { text: 'REBOA Zone 3 buys time but target <30 min, max 60 min occlusion - bridge to PPP or angio (2025 update)', nodeId: 'pelvic-reboa' },
];

export const PELVIC_FRACTURE_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: INITIAL ASSESSMENT
  // =====================================================================

  {
    id: 'pelvic-start',
    type: 'info',
    module: 1,
    title: 'Pelvic Fracture Management',
    body: '[Pelvic Fracture Steps Summary](#/info/pelvic-summary) — quick reference for trauma resuscitation.\n\n**High-energy pelvic fractures are potentially life-threatening injuries** with mortality rates of 5-16% (up to 50% in hemodynamically unstable patients). [1][2]\n\n**Immediate priorities:**\n• Primary survey (ATLS)\n• Establish two large-bore IVs\n• Type and crossmatch\n• Activate massive transfusion protocol if unstable\n• **Do NOT rock the pelvis** — may dislodge clots and worsen bleeding\n\n**Key mechanism patterns:**\n• MVC with lateral impact → lateral compression (LC)\n• MVC with frontal impact → anterior-posterior compression (APC)\n• Fall from height → vertical shear (VS)\n• Motorcycle/pedestrian → combined mechanism\n\nRelated: [ATLS: binder position and Young-Burgess classes](#/tree/atls/node/atls-pelvis).',
    citation: [1, 2, 3],
    next: 'pelvic-exam',

    summary: 'Mortality 5-16% (50% if unstable); do NOT rock pelvis; activate MTP if unstable; mechanism predicts fracture pattern',
  },

  {
    id: 'pelvic-exam',
    type: 'info',
    module: 1,
    title: 'Physical Examination',
    body: '**Pelvic instability assessment** (perform ONCE — repeated exam disrupts clots):\n• Gentle AP compression at iliac crests\n• Gentle lateral compression\n• Leg length discrepancy\n• Rotational deformity\n\n**Signs of urethral injury** (evaluate BEFORE Foley placement):\n• Blood at urethral meatus\n• High-riding or boggy prostate on DRE\n• Scrotal or perineal hematoma/ecchymosis\n• Inability to void\n\n**Other findings:**\n• Perineal laceration → open fracture until proven otherwise\n• Destot sign — scrotal/labial hematoma\n• Roux sign — decreased distance from greater trochanter to pubic spine\n• Earle sign — palpable fracture line on rectal exam\n\n[Urethral Injury Risk Calculator](#/calculator/urethral-injury-risk)',
    citation: [1, 3, 4],
    calculatorLinks: [{ id: 'urethral-injury-risk', label: 'Urethral Injury Risk' }],
    next: 'pelvic-imaging',

    summary: 'Assess stability ONCE (do not repeat); check for urethral injury BEFORE Foley; perineal laceration = open fracture',
  },

  {
    id: 'pelvic-imaging',
    type: 'info',
    module: 1,
    title: 'Initial Imaging',
    summary: 'AP pelvis in trauma series; FAST for hemoperitoneum; CT with contrast is gold standard for stable patients; symphysis >2.5cm = unstable',
    body: '**AP Pelvis X-ray:**\n• Part of trauma series (chest, pelvis, C-spine)\n• Identifies gross instability, pubic symphysis diastasis, sacral fractures\n• Pubic symphysis >2.5 cm = significant instability\n\n**FAST Exam:**\n• Evaluates for free fluid (hemoperitoneum)\n• Positive FAST in unstable patient → OR for laparotomy\n• Negative FAST does NOT rule out pelvic hemorrhage (retroperitoneal)\n\n**CT Pelvis with IV Contrast:**\n• Gold standard for fracture characterization\n• Identifies arterial contrast blush (active hemorrhage)\n• Defines injury pattern for classification\n• CT cystogram if bladder injury suspected\n\n**Indications for CT:**\n• All hemodynamically stable patients with pelvic fracture on X-ray\n• Unstable patients — only if can be stabilized for transport',
    images: [{ src: 'images/pelvic-fracture/pelvis-fracture-xray.jpg', alt: 'AP pelvis radiograph showing fracture of the left inferior pubic ramus and left acetabular wall', caption: 'AP pelvic X-ray — pubic ramus and acetabular wall fracture. Part of mandatory trauma series in any hemodynamically unstable trauma patient. (CC BY-SA 4.0, Cerevisae)' }],
    citation: [1, 2, 5],
    next: 'pelvic-hemodynamics',
  },

  // =====================================================================
  // MODULE 2: HEMODYNAMIC ASSESSMENT & STABILIZATION
  // =====================================================================

  {
    id: 'pelvic-hemodynamics',
    type: 'question',
    module: 2,
    title: 'Hemodynamic Status',
    body: 'Assess hemodynamic stability to guide management pathway.\n\n**Stable:** SBP >90 mmHg, HR <100, responsive to initial crystalloid\n\n**Transient responder:** Initial response to fluids but recurrent hypotension\n\n**Unstable:** SBP <90 mmHg despite resuscitation, HR >120, signs of shock\n\n[WSES Pelvic Trauma Grade Calculator](#/calculator/wses-pelvic)',
    citation: [2, 6],
    calculatorLinks: [{ id: 'wses-pelvic', label: 'WSES Grade' }],
    options: [
      {
        label: 'Hemodynamically stable',
        description: 'SBP >90, responsive to fluids',
        next: 'pelvic-stable-workup',
      },
      {
        label: 'Transient responder',
        description: 'Responds then deteriorates',
        next: 'pelvic-transient',
        urgency: 'urgent',
      },
      {
        label: 'Hemodynamically unstable',
        description: 'SBP <90 despite resuscitation',
        next: 'pelvic-unstable',
        urgency: 'critical',
      },
    ],

    summary: 'Classify stable, transient responder, or unstable; hemodynamic status drives entire management pathway',
  },

  {
    id: 'pelvic-unstable',
    type: 'info',
    module: 2,
    title: 'Unstable Patient — Immediate Actions',
    body: '**CRITICAL: Apply pelvic binder immediately if not already done.**\n\n**Pelvic Binder Indications:**\n• Hemodynamic instability with pelvic fracture\n• Clinical or radiographic evidence of pelvic instability\n• APC (open book) or VS injury patterns\n• Any unstable patient with high-energy mechanism\n\n**Binder Placement:**\n• Position at level of greater trochanters (NOT iliac crests)\n• Tighten until pelvis is reduced to anatomic position\n• Do not over-tighten in LC injuries (may worsen displacement)\n\n**Contraindications (relative):**\n• Isolated LC fractures with medial displacement\n• Open pelvic wounds at binder site\n\n**MTP Activation Criteria:**\n• Unstable pelvic fracture + shock\n• Predicted need for >10 units pRBCs\n• ABC Score ≥2\n\n[Tranexamic Acid](#/drug/tranexamic-acid/trauma) 1 g IV over 10 min, then 1 g over 8 hours if <3h from injury.',
    citation: [1, 2, 6],
    treatment: {
      firstLine: {
        drug: 'Tranexamic Acid',
        dose: '1 g IV load, then 1 g over 8h',
        route: 'IV',
        frequency: 'Load then infusion',
        duration: 'If <3h from injury',
        notes: 'CRASH-2: Mortality benefit when given within 3h',
      },
      monitoring: 'Continuous BP, HR. Serial lactate. ABG. Hgb q2-4h. TEG/ROTEM if available.',
    },
    next: 'pelvic-unstable-source',

    summary: 'Apply pelvic binder at greater trochanters immediately; TXA 1g IV if <3h from injury; activate MTP',
    safetyLevel: 'critical',
  },

  {
    id: 'pelvic-unstable-source',
    type: 'question',
    module: 2,
    title: 'Identify Hemorrhage Source',
    body: '**FAST exam result determines next step:**\n\n**Positive FAST** (free intraperitoneal fluid):\n• Likely intra-abdominal hemorrhage source\n• May have concurrent pelvic bleeding\n\n**Negative FAST:**\n• Hemorrhage likely retroperitoneal (pelvic source)\n• 90% of pelvic hemorrhage is venous\n• 10% arterial — requires angioembolization\n\n[Pelvic Hemorrhage Source Calculator](#/calculator/pelvic-hemorrhage-source)',
    citation: [2, 6],
    calculatorLinks: [{ id: 'pelvic-hemorrhage-source', label: 'Hemorrhage Source' }],
    options: [
      {
        label: 'FAST Positive',
        description: 'Free intraperitoneal fluid present',
        next: 'pelvic-fast-positive',
        urgency: 'critical',
      },
      {
        label: 'FAST Negative',
        description: 'No free fluid — pelvic source',
        next: 'pelvic-fast-negative',
        urgency: 'critical',
      },
    ],

    summary: 'FAST positive = likely intra-abdominal source; FAST negative = retroperitoneal pelvic hemorrhage (90% venous, 10% arterial)',
  },

  {
    id: 'pelvic-fast-positive',
    type: 'result',
    module: 2,
    title: 'FAST Positive — Emergent Laparotomy',
    body: '**Unstable patient with FAST positive → OR for laparotomy.**\n\n**Intraoperatively:**\n• Control intra-abdominal hemorrhage first\n• Damage control surgery principles\n• Consider preperitoneal pelvic packing if pelvic bleeding continues\n• External fixation can be applied in OR\n\n**Sequence if concurrent pelvic and abdominal hemorrhage:**\n1. Laparotomy for abdominal hemorrhage control\n2. Preperitoneal packing (extraperitoneal approach)\n3. Pelvic external fixation\n4. Angioembolization if arterial bleeding persists\n\n**Do NOT delay laparotomy for angiography in FAST+ unstable patients.**',
    recommendation: 'Emergent laparotomy. Consider preperitoneal packing and external fixation intraoperatively. Angioembolization post-op if arterial bleeding persists.',
    confidence: 'definitive',
    citation: [2, 6],
    treatment: {
      firstLine: {
        drug: 'Massive Transfusion Protocol',
        dose: '1:1:1 ratio pRBC:FFP:Platelets',
        route: 'IV',
        frequency: 'Continuous',
        duration: 'Until hemorrhage controlled',
        notes: 'Target: Hgb >7, Plt >50k, Fibrinogen >150, INR <1.5',
      },
      monitoring: 'Intraoperative: TEG/ROTEM, serial ABG/lactate. Post-op: ICU, serial Hgb, consider repeat imaging.',
    },
  },

  {
    id: 'pelvic-fast-negative',
    type: 'question',
    module: 2,
    title: 'FAST Negative — Pelvic Hemorrhage',
    body: '**Hemorrhage source is likely pelvic (retroperitoneal).**\n\n**Management depends on injury pattern and available resources:**\n\n**Venous bleeding (90% of cases):**\n• Responds to pelvic binder + resuscitation\n• Preperitoneal packing if refractory\n\n**Arterial bleeding (10%):**\n• Identified by contrast blush on CT (if obtained)\n• Requires angioembolization\n\n**Decision point: Does patient respond to binder + resuscitation?**',
    citation: [2, 6],
    options: [
      {
        label: 'Responds to binder + MTP',
        description: 'Hemodynamics improving',
        next: 'pelvic-binder-response',
        urgency: 'urgent',
      },
      {
        label: 'Refractory to initial measures',
        description: 'Ongoing shock despite binder/MTP',
        next: 'pelvic-refractory',
        urgency: 'critical',
      },
    ],
  },

  {
    id: 'pelvic-binder-response',
    type: 'info',
    module: 2,
    title: 'Responding to Resuscitation',
    body: '**Continue current management:**\n• Maintain pelvic binder\n• Continue MTP until targets met\n• Obtain CT pelvis with IV contrast when stable\n\n**CT findings guide next steps:**\n• No contrast blush → continue supportive care\n• Contrast blush → angioembolization\n\n**Resuscitation targets:**\n• SBP >90 mmHg (permissive hypotension in trauma)\n• Hgb >7-8 g/dL\n• Platelets >50,000\n• INR <1.5\n• Fibrinogen >150-200 mg/dL\n• Lactate trending down',
    citation: [2, 6],
    next: 'pelvic-classification-decision',
  },

  {
    id: 'pelvic-refractory',
    type: 'question',
    module: 2,
    title: 'Refractory Hemorrhage',
    body: '**Options for refractory pelvic hemorrhage:**\n\n**Preperitoneal Pelvic Packing (PPP):**\n• Rapidly controls venous bleeding\n• Can be performed bedside or in OR\n• Effective within 20-30 minutes\n• Packs placed in space of Retzius\n\n**Angioembolization:**\n• Targets arterial bleeding (contrast blush on CT)\n• Requires angiography suite availability\n• May take 1-2 hours to complete\n• 80-100% success for arterial hemorrhage\n\n**REBOA (Resuscitative Endovascular Balloon Occlusion of Aorta):**\n• Zone 3 placement (infrarenal)\n• Bridge to definitive hemorrhage control\n• Target <30 min, max 60 min total occlusion (2025 AAOS update)\n• Requires trained personnel\n\n**Decision based on suspected source and resources:**',
    citation: [2, 6, 7],
    options: [
      {
        label: 'Preperitoneal packing',
        description: 'Venous bleeding suspected, OR available',
        next: 'pelvic-ppp',
        urgency: 'critical',
      },
      {
        label: 'Angioembolization',
        description: 'Arterial blush on CT, IR available',
        next: 'pelvic-angio',
        urgency: 'critical',
      },
      {
        label: 'REBOA',
        description: 'Bridge while preparing definitive control',
        next: 'pelvic-reboa',
        urgency: 'critical',
      },
    ],
  },

  {
    id: 'pelvic-ppp',
    type: 'result',
    module: 2,
    title: 'Preperitoneal Pelvic Packing',
    body: '**Procedure:**\n• Midline or Pfannenstiel incision\n• Stay extraperitoneal (do NOT enter peritoneum)\n• Pack space of Retzius with laparotomy pads\n• 3 packs per side, directed toward SI joints\n• Apply external fixation if available\n• Close fascia loosely, leave skin open\n\n**Expected outcomes:**\n• 80-90% hemostasis for venous bleeding\n• Mean blood loss reduction: 50%\n• Pack removal in 24-48 hours\n\n**If bleeding continues after PPP:**\n• Arterial source likely — proceed to angioembolization\n• Re-pack if venous oozing persists',
    recommendation: 'Emergent preperitoneal packing. Consider external fixation. Proceed to angioembolization if arterial bleeding persists.',
    confidence: 'definitive',
    citation: [2, 6],
    treatment: {
      firstLine: {
        drug: 'Massive Transfusion Protocol',
        dose: '1:1:1 ratio',
        route: 'IV',
        frequency: 'Continuous',
        duration: 'Until hemostasis',
      },
      monitoring: 'Serial Hgb, lactate, ABG. Remove packs in 24-48h. Consider repeat CT before pack removal.',
    },
  },

  {
    id: 'pelvic-angio',
    type: 'result',
    module: 2,
    title: 'Angioembolization',
    body: '**Indications:**\n• Contrast blush on CT angiography\n• Ongoing hemorrhage despite binder + resuscitation\n• Hemodynamically stable enough for transport\n\n**Technique:**\n• Selective internal iliac artery embolization\n• Bilateral embolization if diffuse bleeding\n• Coils or gelfoam depending on vessel size\n\n**Success rate:** 80-100% for arterial hemorrhage\n\n**Complications:**\n• Gluteal necrosis (rare with selective embolization)\n• Impotence (bilateral internal iliac)\n• Re-bleeding (5-10%)\n\n**Post-procedure:**\n• ICU admission\n• Maintain pelvic binder\n• Serial Hgb monitoring\n• Consider repeat angiography if ongoing hemorrhage',
    recommendation: 'Emergent angioembolization for arterial pelvic hemorrhage. Continue MTP during procedure.',
    confidence: 'definitive',
    citation: [2, 6, 7],
    treatment: {
      firstLine: {
        drug: 'Massive Transfusion Protocol',
        dose: '1:1:1 ratio',
        route: 'IV',
        frequency: 'During procedure',
        duration: 'Until hemostasis',
      },
      monitoring: 'Post-embolization: ICU, serial Hgb q4h x 24h, repeat CT if concern for re-bleeding.',
    },
  },

  {
    id: 'pelvic-reboa',
    type: 'result',
    module: 2,
    title: 'REBOA Placement',
    body: '**Zone 3 REBOA for pelvic hemorrhage:**\n\n**Placement:**\n• Common femoral artery access (7-12 Fr sheath)\n• Advance balloon to Zone 3 (infrarenal aorta, above bifurcation)\n• Confirm position with portable X-ray\n• Inflate balloon to occlude aorta\n\n**Physiology:**\n• Increases central perfusion pressure\n• Reduces distal hemorrhage\n• Buys time for definitive control\n\n**Limitations:**\n• Target inflation <30 min, max 60 min total (2025 AAOS update)\n• Requires trained personnel\n• Limb ischemia risk\n• Does NOT stop hemorrhage — only temporizes\n\n**Bridge to:**\n• Preperitoneal packing\n• Angioembolization\n• OR for external fixation\n\nPartial REBOA (pREBOA) allows longer inflation times with lower ischemic burden.',
    recommendation: 'Zone 3 REBOA as bridge to definitive hemorrhage control. Target <30 min, max 60 min total occlusion (per 2025 AAOS hemorrhage control update). Proceed urgently to PPP or angioembolization.',
    confidence: 'recommended',
    citation: [6, 7],
    treatment: {
      firstLine: {
        drug: 'MTP + REBOA',
        dose: 'Continue resuscitation',
        route: 'IV',
        frequency: 'Continuous',
        duration: 'Bridge therapy',
        notes: 'Target <30 min, max 60 min total occlusion (per 2025 AAOS hemorrhage control update). Consider partial REBOA for longer duration.',
      },
      monitoring: 'Bilateral lower extremity pulses. Lactate (expect rise with occlusion). Prepare definitive intervention.',
    },
  },

  {
    id: 'pelvic-transient',
    type: 'info',
    module: 2,
    title: 'Transient Responder',
    body: '**Initial response then recurrent hypotension suggests ongoing hemorrhage.**\n\n**Immediate actions:**\n• Apply/tighten pelvic binder\n• Activate MTP if not already done\n• [TXA](#/drug/tranexamic-acid/trauma) if <3h from injury\n• Obtain CT if brief stability window allows\n\n**Close monitoring required:**\n• May convert to stable or unstable category\n• Serial reassessment q15-30 min\n• Low threshold for intervention\n\n**If deteriorates → treat as hemodynamically unstable.**',
    citation: [2, 6],
    treatment: {
      firstLine: {
        drug: 'Tranexamic Acid',
        dose: '1 g IV load, then 1 g over 8h',
        route: 'IV',
        frequency: 'Load then infusion',
        duration: 'If <3h from injury',
      },
      monitoring: 'Continuous BP, HR. Serial lactate q1-2h. Repeat FAST if deteriorates. Low threshold for definitive intervention.',
    },
    next: 'pelvic-hemodynamics',
  },

  {
    id: 'pelvic-stable-workup',
    type: 'info',
    module: 2,
    title: 'Hemodynamically Stable — Complete Workup',
    body: '**Proceed with comprehensive imaging:**\n• CT pelvis with IV contrast (arterial and delayed phases)\n• CT abdomen if indicated\n• CT cystogram if bladder injury suspected\n\n**Assess for associated injuries:**\n• Bladder injury: 5-10% of pelvic fractures\n• Urethral injury: 5-25% in males\n• Rectal injury: 1-5%\n• Lumbosacral plexus injury: variable\n\n**Classification guides management:**\n• Young-Burgess classification (mechanism-based)\n• Tile classification (stability-based)\n• WSES grading (hemodynamics + injury pattern)',
    citation: [1, 2, 5],
    next: 'pelvic-classification-decision',
  },

  // =====================================================================
  // MODULE 3: CLASSIFICATION & DECISION MAKING
  // =====================================================================

  {
    id: 'pelvic-classification-decision',
    type: 'question',
    module: 3,
    title: 'Fracture Classification',
    body: '**Choose classification system:**\n\n**Young-Burgess** — mechanism-based, predicts bleeding risk:\n• LC (Lateral Compression)\n• APC (Anterior-Posterior Compression)\n• VS (Vertical Shear)\n• CM (Combined Mechanism)\n\n**Tile** — stability-based, guides surgical decision:\n• Type A: Stable\n• Type B: Rotationally unstable, vertically stable\n• Type C: Rotationally and vertically unstable\n\n[Young-Burgess Calculator](#/calculator/young-burgess)\n[Tile Classification Calculator](#/calculator/tile-classification)',
    citation: [1, 3, 5],
    calculatorLinks: [
      { id: 'young-burgess', label: 'Young-Burgess Classification' },
      { id: 'tile-classification', label: 'Tile Classification' },
    ],
    options: [
      {
        label: 'LC — Lateral Compression',
        description: 'Transverse pubic rami fractures, internal rotation',
        next: 'pelvic-lc',
      },
      {
        label: 'APC — Open Book',
        description: 'Pubic symphysis diastasis, external rotation',
        next: 'pelvic-apc',
      },
      {
        label: 'VS — Vertical Shear',
        description: 'Vertical displacement, highest bleeding risk',
        next: 'pelvic-vs',
        urgency: 'urgent',
      },
      {
        label: 'CM — Combined Mechanism',
        description: 'Mixed pattern',
        next: 'pelvic-cm',
        urgency: 'urgent',
      },
    ],

    summary: 'Young-Burgess (mechanism-based) and Tile (stability-based) guide management; LC/APC/VS/CM each have distinct bleeding profiles',
  },

  {
    id: 'pelvic-lc',
    type: 'info',
    module: 3,
    title: 'Lateral Compression (LC) Injuries',
    body: '**Mechanism:** Side impact (T-bone MVC, fall onto side)\n\n**LC-I:**\n• Transverse pubic rami fractures\n• Sacral compression (anterior) fracture\n• Stable — often non-operative\n\n**LC-II:**\n• LC-I + posterior iliac wing fracture (crescent fracture)\n• Rotationally unstable\n• May require fixation\n\n**LC-III:**\n• LC-I or LC-II ipsilateral\n• Contralateral APC (windswept pelvis)\n• Highly unstable — operative\n\n**Bleeding risk:** Lower than APC/VS (pelvic volume decreases)\n\n**Caution with pelvic binder:** May worsen displacement in pure LC injuries. Use with caution or leave loose.',
    citation: [1, 3, 5],
    next: 'pelvic-classification-management',

    summary: 'LC: side impact, lower bleeding risk; caution with binder (may worsen LC); LC-III windswept = highly unstable',
  },

  {
    id: 'pelvic-apc',
    type: 'info',
    module: 3,
    title: 'Anterior-Posterior Compression (APC) Injuries',
    body: '**Mechanism:** Frontal impact (head-on MVC, crush injury)\n\n**APC-I:**\n• Pubic symphysis diastasis <2.5 cm\n• Anterior SI ligaments intact\n• Stable — often non-operative\n\n**APC-II:**\n• Symphysis diastasis >2.5 cm\n• Anterior SI ligaments torn, posterior intact\n• "Open book" — rotationally unstable\n• Requires fixation\n• 2.5 cm is a traditional, approximate cut-off: a 2025 review found no exact value separates stable from unstable lesions [11]\n\n**APC-III:**\n• Complete SI disruption (anterior + posterior)\n• Rotationally and vertically unstable\n• High bleeding risk — operative emergency\n\n**Bleeding risk:** HIGH — pelvic volume increases, venous plexus disrupted\n\n**Pelvic binder:** HIGHLY EFFECTIVE — reduces pelvic volume, tamponades bleeding.',
    citation: [1, 3, 5, 11],
    next: 'pelvic-classification-management',

    summary: 'APC: frontal impact, open book; HIGH bleeding risk; pelvic binder HIGHLY effective; APC-III = complete SI disruption',
  },

  {
    id: 'pelvic-vs',
    type: 'info',
    module: 3,
    title: 'Vertical Shear (VS) Injuries',
    body: '**Mechanism:** Axial load (fall from height, motorcycle ejection)\n\n**Characteristics:**\n• Vertical displacement of hemipelvis\n• Complete disruption of all pelvic ligaments\n• Highest bleeding risk of all patterns\n• Associated with L5 transverse process fractures\n\n**Findings:**\n• Leg length discrepancy (affected side shortened)\n• Hemipelvis displaced cranially\n• Often involves sacral fractures\n\n**Management:**\n• Always operative\n• May require traction in addition to binder\n• High incidence of associated injuries\n\n**Pelvic binder:** Helps but may not fully reduce — consider longitudinal traction.',
    citation: [1, 3, 5],
    next: 'pelvic-classification-management',

    summary: 'VS: axial load, highest bleeding risk, complete ligament disruption; always operative; may need traction plus binder',
    safetyLevel: 'warning',
  },

  {
    id: 'pelvic-cm',
    type: 'info',
    module: 3,
    title: 'Combined Mechanism (CM) Injuries',
    body: '**Mixed patterns combining LC, APC, and/or VS elements.**\n\n**Common combinations:**\n• LC + VS (lateral impact with axial load)\n• APC + VS (frontal with axial)\n• Bilateral injuries with different patterns\n\n**Characteristics:**\n• Complex, unpredictable bleeding patterns\n• Often require individualized surgical approach\n• High associated injury rate\n\n**Management principles:**\n• Treat as unstable\n• Early orthopedic consultation\n• May require staged procedures\n• Liberal use of preperitoneal packing if refractory',
    citation: [1, 3],
    next: 'pelvic-classification-management',
  },

  {
    id: 'pelvic-classification-management',
    type: 'question',
    module: 3,
    title: 'Management Based on Classification',
    body: '**Tile Classification guides operative decision:**\n\n**Type A (Stable):**\n• LC-I, isolated rami fractures\n• Weight-bearing as tolerated\n• Rarely requires surgery\n\n**Type B (Rotationally Unstable):**\n• APC-II, LC-II\n• External fixation or ORIF\n• Internal rotation injuries may not need binder\n\n**Type C (Completely Unstable):**\n• APC-III, VS, LC-III\n• Definitive ORIF required\n• May need staged approach\n\n**What is the injury stability?**',
    citation: [1, 3, 5],
    options: [
      {
        label: 'Stable (Tile A)',
        description: 'No operative intervention needed',
        next: 'pelvic-stable-management',
      },
      {
        label: 'Rotationally unstable (Tile B)',
        description: 'Consider fixation',
        next: 'pelvic-tile-b',
      },
      {
        label: 'Completely unstable (Tile C)',
        description: 'Operative fixation required',
        next: 'pelvic-tile-c',
        urgency: 'urgent',
      },
    ],
  },

  {
    id: 'pelvic-stable-management',
    type: 'result',
    module: 3,
    title: 'Stable Fracture Management',
    body: '**Tile A / Mechanically stable fractures:**\n\n**Treatment:**\n• Weight-bearing as tolerated with assistive device\n• Pain control (multimodal analgesia)\n• DVT prophylaxis\n• Physical therapy\n\n**Typical patterns:**\n• Isolated pubic rami fractures\n• Avulsion fractures\n• Transverse sacral fractures without displacement\n\n**Follow-up:**\n• Orthopedic follow-up in 1-2 weeks\n• Repeat imaging only if symptoms worsen\n• Expected healing: 6-12 weeks\n\n**Discharge criteria:**\n• Ambulatory with assistive device\n• Pain controlled with oral medications\n• No urologic injury\n• Reliable follow-up',
    recommendation: 'Conservative management with weight-bearing as tolerated. Multimodal analgesia. DVT prophylaxis. Orthopedic follow-up.',
    confidence: 'definitive',
    citation: [1, 3],
    treatment: {
      firstLine: {
        drug: 'Multimodal Analgesia',
        dose: 'Acetaminophen 1g + NSAID + PRN opioid',
        route: 'PO',
        frequency: 'Scheduled + PRN',
        duration: 'Until pain controlled',
        notes: 'NSAID if no renal injury. Opioid PRN for breakthrough.',
      },
      monitoring: 'Mobility assessment. DVT prophylaxis (LMWH or mechanical). Pain control adequacy.',
    },
  },

  {
    id: 'pelvic-tile-b',
    type: 'result',
    module: 3,
    title: 'Rotationally Unstable (Tile B)',
    body: '**Rotationally unstable, vertically stable fractures:**\n\n**Surgical options:**\n• Symphyseal plating (APC-II with >2.5 cm diastasis)\n• Percutaneous SI screw fixation\n• External fixation (temporary or definitive)\n\n**Indications for surgery:**\n• Symphysis diastasis >2.5 cm\n• Sacral fracture with displacement\n• Associated acetabular fracture\n• Open fracture\n\n**Timing:**\n• Damage control: external fixation acutely\n• Definitive ORIF: when patient stabilized (typically 5-14 days)\n\n**Non-operative candidates:**\n• Minimally displaced (<2.5 cm)\n• Non-ambulatory baseline\n• High surgical risk',
    recommendation: 'Orthopedic consultation for surgical planning. External fixation if acute stabilization needed. Definitive ORIF when patient stable.',
    confidence: 'recommended',
    citation: [1, 3, 5],
    treatment: {
      firstLine: {
        drug: 'DVT Prophylaxis',
        dose: 'Enoxaparin 40 mg SQ daily OR mechanical',
        route: 'SQ',
        frequency: 'Daily',
        duration: 'Until ambulatory',
        notes: 'Mechanical only if active bleeding. Start chemical when hemostasis achieved.',
      },
      monitoring: 'Serial imaging if non-operative. Neurovascular exam. Mobility progression.',
    },
  },

  {
    id: 'pelvic-tile-c',
    type: 'result',
    module: 3,
    title: 'Completely Unstable (Tile C)',
    body: '**Rotationally AND vertically unstable — requires operative fixation.**\n\n**Acute management:**\n• Pelvic binder (maintain)\n• Skeletal traction if vertical shear component\n• External fixation as bridge\n\n**Definitive surgical options:**\n• Anterior symphyseal plating\n• Posterior SI screw fixation\n• Posterior tension band plating\n• Spinopelvic fixation (for highly comminuted sacral fractures)\n\n**Staged approach typical:**\n1. Damage control: binder, traction, external fixation\n2. Hemorrhage control: PPP, angioembolization\n3. Definitive ORIF: when physiology normalized (typically day 5-14)\n\n**Associated injuries common:**\n• Lumbosacral plexus (motor/sensory deficits)\n• Morel-Lavallée lesion (degloving)\n• Open fractures',
    recommendation: 'Emergent orthopedic consultation. Damage control stabilization acutely. Definitive ORIF when patient stable.',
    confidence: 'definitive',
    citation: [1, 3, 5],
    treatment: {
      firstLine: {
        drug: 'Damage Control Resuscitation',
        dose: 'MTP targets, DVT prophylaxis when stable',
        route: 'IV',
        frequency: 'Continuous',
        duration: 'Until definitive fixation',
      },
      monitoring: 'ICU admission. Serial exams for compartment syndrome. Neurovascular assessment. Wound care for degloving.',
    },
  },

  // =====================================================================
  // MODULE 4: UROGENITAL INJURY EVALUATION
  // =====================================================================

  {
    id: 'pelvic-urogenital',
    type: 'question',
    module: 4,
    title: 'Urogenital Injury Assessment',
    body: '**Evaluate for urethral and bladder injury before Foley placement.**\n\n**Signs of urethral injury (evaluate BEFORE Foley):**\n• Blood at urethral meatus\n• High-riding prostate on DRE (males)\n• Scrotal hematoma/ecchymosis\n• Perineal hematoma (butterfly pattern)\n• Inability to void\n• Pelvic fracture pattern (symphysis diastasis, pubic rami)\n\n[Urethral Injury Risk Calculator](#/calculator/urethral-injury-risk)\n\n**Are signs of urethral injury present?**',
    citation: [4, 8],
    calculatorLinks: [{ id: 'urethral-injury-risk', label: 'Urethral Injury Risk' }],
    options: [
      {
        label: 'Yes — urethral injury suspected',
        description: 'Blood at meatus, high-riding prostate, scrotal hematoma',
        next: 'pelvic-urethral-injury',
        urgency: 'urgent',
      },
      {
        label: 'No signs of urethral injury',
        description: 'Foley placement safe',
        next: 'pelvic-foley-safe',
      },
    ],

    summary: 'Evaluate BEFORE Foley: blood at meatus, high-riding prostate, scrotal/perineal hematoma, inability to void',
    safetyLevel: 'warning',
  },

  {
    id: 'pelvic-foley-safe',
    type: 'info',
    module: 4,
    title: 'Foley Placement Safe',
    body: '**No signs of urethral injury — proceed with Foley catheterization.**\n\n**After Foley placement:**\n• Note gross hematuria (bladder injury indicator)\n• Monitor urine output\n• If gross hematuria → CT cystogram\n\n**Bladder injury evaluation:**\n• Occurs in 5-10% of pelvic fractures\n• Higher risk with pubic rami fractures, symphysis diastasis\n• CT cystogram is gold standard',
    citation: [4, 8],
    next: 'pelvic-bladder-eval',
  },

  {
    id: 'pelvic-urethral-injury',
    type: 'info',
    module: 4,
    title: 'Urethral Injury Suspected',
    body: '**DO NOT attempt blind Foley placement.**\n\n**Retrograde Urethrogram (RUG) Indications:**\n• Blood at urethral meatus\n• High-riding prostate\n• Scrotal/perineal hematoma\n• Unable to void with full bladder\n\n[RUG Procedure Guide](#/info/pelvic-rug-procedure)\n\n**RUG Interpretation:**\n• Normal → proceed with gentle Foley attempt\n• Extravasation → suprapubic catheter\n• Partial tear → may attempt gentle single Foley attempt by experienced provider\n• Complete disruption → suprapubic catheter\n\n**Male urethral anatomy:**\n• Anterior (bulbar, penile) — below UG diaphragm\n• Posterior (membranous, prostatic) — above UG diaphragm\n• Pelvic fractures typically cause posterior urethral injuries',
    citation: [4, 8],
    next: 'pelvic-rug-decision',

    summary: 'Do NOT attempt blind Foley; RUG first if urethral signs present; complete disruption requires suprapubic catheter',
    safetyLevel: 'critical',
  },

  {
    id: 'pelvic-rug-decision',
    type: 'question',
    module: 4,
    title: 'RUG Result',
    body: '**What does the retrograde urethrogram show?**\n\n**Normal RUG findings:**\n• Contrast fills entire urethra\n• No extravasation\n• Contrast enters bladder\n\n**Abnormal findings:**\n• Extravasation at bulbar urethra → anterior injury\n• Extravasation at membranous urethra → posterior injury (pelvic fracture-related)\n• Complete disruption — no contrast reaches bladder',
    citation: [4, 8],
    options: [
      {
        label: 'Normal RUG',
        description: 'No extravasation — Foley safe',
        next: 'pelvic-rug-normal',
      },
      {
        label: 'Partial urethral tear',
        description: 'Extravasation with some contrast reaching bladder',
        next: 'pelvic-partial-tear',
        urgency: 'urgent',
      },
      {
        label: 'Complete urethral disruption',
        description: 'No contrast reaches bladder',
        next: 'pelvic-complete-disruption',
        urgency: 'urgent',
      },
    ],
  },

  {
    id: 'pelvic-rug-normal',
    type: 'info',
    module: 4,
    title: 'Normal RUG — Proceed with Foley',
    body: '**RUG shows intact urethra.**\n\n**Proceed with gentle Foley placement:**\n• Single attempt only\n• If resistance encountered → do not force\n• Use appropriate size catheter (16-18 Fr typical)\n• Consider coudé tip if prostatic enlargement\n\n**After successful Foley:**\n• Evaluate for bladder injury if gross hematuria\n• CT cystogram if hematuria present',
    citation: [4, 8],
    next: 'pelvic-bladder-eval',
  },

  {
    id: 'pelvic-partial-tear',
    type: 'result',
    module: 4,
    title: 'Partial Urethral Tear',
    body: '**Extravasation with some contrast reaching bladder = partial tear.**\n\n**Options:**\n\n**Option 1 — Single gentle Foley attempt:**\n• By experienced provider only\n• If passes easily → leave in place for 2-3 weeks\n• If any resistance → abort and place suprapubic\n\n**Option 2 — Suprapubic catheter:**\n• Safer option\n• Allows urethra to heal\n• Requires imaging guidance or surgical placement\n\n**Urology consultation required.**\n\n**Long-term management:**\n• Repeat imaging at 2-3 weeks\n• May require delayed urethroplasty\n• Stricture risk: 50-70%',
    recommendation: 'Urology consultation. Consider single gentle Foley attempt by experienced provider OR suprapubic catheter. Follow-up imaging.',
    confidence: 'recommended',
    citation: [4, 8],
    treatment: {
      firstLine: {
        drug: 'Suprapubic Catheter',
        dose: 'N/A — procedural',
        route: 'Surgical/percutaneous',
        frequency: 'Placement',
        duration: '2-3 weeks minimum',
        notes: 'Preferred for complete tears. Consider for partial tears if Foley attempt fails.',
      },
      monitoring: 'Urology follow-up. Repeat imaging at 2-3 weeks. Monitor for stricture development.',
    },
  },

  {
    id: 'pelvic-complete-disruption',
    type: 'result',
    module: 4,
    title: 'Complete Urethral Disruption',
    body: '**No contrast reaches bladder = complete urethral tear.**\n\n**DO NOT attempt Foley — place suprapubic catheter.**\n\n**Suprapubic catheter placement:**\n• Ultrasound-guided percutaneous (if bladder distended)\n• Open surgical placement (if bladder not visible)\n• Place above pubic symphysis in midline\n\n**Management:**\n• Urology consultation (emergent)\n• Suprapubic catheter decompresses bladder\n• Definitive repair delayed 3-6 months\n• Primary realignment controversial — higher incontinence/impotence rates\n\n**Long-term outcomes:**\n• Stricture rate: nearly 100% without surgery\n• Impotence rate: 20-60%\n• Incontinence rate: 5-20%',
    recommendation: 'Emergent suprapubic catheter. Do NOT attempt urethral catheterization. Urology consultation. Delayed urethroplasty in 3-6 months.',
    confidence: 'definitive',
    citation: [4, 8],
    treatment: {
      firstLine: {
        drug: 'Suprapubic Catheter',
        dose: 'N/A — procedural',
        route: 'Percutaneous or open',
        frequency: 'Placement',
        duration: '3-6 months until urethroplasty',
      },
      monitoring: 'Urology follow-up. Suprapubic catheter care. Delayed urethroplasty planning.',
    },
  },

  {
    id: 'pelvic-bladder-eval',
    type: 'question',
    module: 4,
    title: 'Bladder Injury Evaluation',
    body: '**Assess for bladder injury:**\n\n**Risk factors:**\n• Pubic rami fractures (bone fragments can lacerate bladder)\n• Symphysis diastasis\n• Gross hematuria on Foley placement\n\n**CT Cystogram technique:**\n• Retrograde fill bladder with 300-350 mL dilute contrast\n• CT with filled bladder\n• Post-void images\n\n**Is gross hematuria present?**',
    citation: [4, 8],
    options: [
      {
        label: 'Gross hematuria present',
        description: 'CT cystogram indicated',
        next: 'pelvic-cystogram',
      },
      {
        label: 'Clear urine',
        description: 'Bladder injury unlikely',
        next: 'pelvic-no-bladder-injury',
      },
    ],
  },

  {
    id: 'pelvic-cystogram',
    type: 'question',
    module: 4,
    title: 'CT Cystogram Results',
    body: '**CT cystogram findings:**\n\n**Intraperitoneal bladder rupture:**\n• Contrast in paracolic gutters, around bowel loops\n• Usually at bladder dome (weakest point)\n• **Requires surgical repair**\n\n**Extraperitoneal bladder rupture:**\n• Contrast in perivesical space (flame-shaped)\n• Usually at bladder base/neck\n• **Usually managed non-operatively**\n\n**What does the cystogram show?**',
    citation: [4, 8],
    options: [
      {
        label: 'Intraperitoneal rupture',
        description: 'Contrast in peritoneal cavity',
        next: 'pelvic-intraperitoneal-bladder',
        urgency: 'urgent',
      },
      {
        label: 'Extraperitoneal rupture',
        description: 'Contrast in perivesical space only',
        next: 'pelvic-extraperitoneal-bladder',
      },
      {
        label: 'Normal cystogram',
        description: 'No extravasation',
        next: 'pelvic-no-bladder-injury',
      },
    ],
  },

  {
    id: 'pelvic-intraperitoneal-bladder',
    type: 'result',
    module: 4,
    title: 'Intraperitoneal Bladder Rupture',
    body: '**Contrast in peritoneal cavity — requires surgical repair.**\n\n**Mechanism:**\n• Blunt trauma to distended bladder\n• Rupture at dome (weakest point)\n• Urine leaks into peritoneal cavity → chemical peritonitis\n\n**Surgical repair:**\n• Primary closure in 2-3 layers\n• Can often be done laparoscopically\n• Foley drainage for 7-14 days post-op\n\n**Complications of delayed/missed diagnosis:**\n• Peritonitis\n• Sepsis\n• Electrolyte abnormalities (urea reabsorption)\n\n**If associated with pelvic fracture requiring ORIF:**\n• Bladder repair at same operation\n• Coordinate with orthopedic surgery',
    recommendation: 'Emergent surgical repair of intraperitoneal bladder rupture. Urology consultation. Foley drainage 7-14 days post-op.',
    confidence: 'definitive',
    citation: [4, 8],
    treatment: {
      firstLine: {
        drug: 'Surgical Repair',
        dose: 'N/A — procedural',
        route: 'Laparotomy or laparoscopic',
        frequency: 'Emergent',
        duration: 'Single procedure',
      },
      monitoring: 'Post-op Foley x 7-14 days. Cystogram before catheter removal. Monitor for infection.',
    },
  },

  {
    id: 'pelvic-extraperitoneal-bladder',
    type: 'result',
    module: 4,
    title: 'Extraperitoneal Bladder Rupture',
    body: '**Contrast in perivesical space — usually managed non-operatively.**\n\n**Non-operative management:**\n• Foley catheter drainage for 10-14 days\n• Antibiotics if concerned for infection\n• Repeat cystogram before catheter removal\n\n**Indications for surgical repair:**\n• Bladder neck injury\n• Bone fragments in bladder\n• Concomitant vaginal or rectal injury\n• Planned pelvic ORIF (repair at same time)\n• Failure of non-operative management\n\n**If going to OR for pelvic ORIF anyway:**\n• Repair extraperitoneal bladder injury at same operation\n• Reduces catheter time and complications',
    recommendation: 'Non-operative management with Foley drainage x 10-14 days. Surgical repair if bladder neck involved, bone fragments present, or at time of pelvic ORIF.',
    confidence: 'definitive',
    citation: [4, 8],
    treatment: {
      firstLine: {
        drug: 'Foley Catheter Drainage',
        dose: 'N/A — procedural',
        route: 'Urethral',
        frequency: 'Continuous drainage',
        duration: '10-14 days',
        notes: 'Repeat cystogram before removal. Antibiotics if infection concern.',
      },
      monitoring: 'Cystogram at 10-14 days. Remove Foley if no leak. Monitor for UTI.',
    },
  },

  {
    id: 'pelvic-no-bladder-injury',
    type: 'info',
    module: 4,
    title: 'No Bladder Injury',
    body: '**No evidence of bladder injury.**\n\n**Continue standard pelvic fracture management:**\n• Foley to gravity drainage\n• Monitor urine output\n• Pain control\n• DVT prophylaxis\n\n**Proceed to definitive fracture management planning.**',
    citation: [4, 8],
    next: 'pelvic-definitive-summary',
  },

  // =====================================================================
  // MODULE 5: DEFINITIVE MANAGEMENT
  // =====================================================================

  {
    id: 'pelvic-definitive-summary',
    type: 'question',
    module: 5,
    title: 'Definitive Management Summary',
    body: '**Management pathway determined by:**\n• Hemodynamic status (WSES Grade)\n• Fracture stability (Tile classification)\n• Associated injuries (bladder, urethra, rectum)\n\n**Key decision points:**\n• OR vs conservative\n• Timing of definitive fixation\n• Need for additional interventions\n\n**What is the primary management pathway?**',
    citation: [1, 2, 3],
    options: [
      {
        label: 'Conservative (non-operative)',
        description: 'Stable fracture, no associated injuries requiring OR',
        next: 'pelvic-conservative-final',
      },
      {
        label: 'Operative fixation needed',
        description: 'Unstable fracture or associated injuries',
        next: 'pelvic-operative-final',
      },
      {
        label: 'Damage control completed',
        description: 'Post-PPP/angio, planning staged ORIF',
        next: 'pelvic-damage-control-final',
      },
    ],
  },

  {
    id: 'pelvic-conservative-final',
    type: 'result',
    module: 5,
    title: 'Conservative Management',
    body: '**Stable pelvic fracture — non-operative treatment.**\n\n**Inpatient management:**\n• Weight-bearing as tolerated with assistive device\n• Multimodal pain control\n• DVT prophylaxis (LMWH preferred, mechanical if bleeding)\n• Physical therapy evaluation\n• Bowel regimen (opioids + immobility = constipation)\n\n**Discharge criteria:**\n• Ambulatory with assistive device\n• Pain controlled with oral medications\n• Stable hemoglobin\n• No urologic complications\n• Reliable follow-up\n\n**Follow-up:**\n• Orthopedics in 1-2 weeks\n• Repeat X-ray at follow-up\n• Expect healing in 6-12 weeks',
    recommendation: 'Weight-bearing as tolerated. Multimodal analgesia. DVT prophylaxis. Orthopedic follow-up in 1-2 weeks.',
    confidence: 'definitive',
    citation: [1, 3],
    treatment: {
      firstLine: {
        drug: 'Enoxaparin',
        dose: '40 mg SQ daily',
        route: 'SQ',
        frequency: 'Daily',
        duration: 'Until ambulatory or 4 weeks',
        notes: 'Start when hemostasis achieved. Mechanical prophylaxis if active bleeding.',
      },
      alternative: {
        drug: 'Multimodal Analgesia',
        dose: 'Acetaminophen 1g q6h + Ibuprofen 400-600mg q6h + PRN oxycodone',
        route: 'PO',
        frequency: 'Scheduled + PRN',
        duration: 'Until pain controlled',
        notes: 'Avoid NSAIDs if renal injury. Bowel regimen with opioids.',
      },
      monitoring: 'Daily hemoglobin x 2 days. Mobility assessment. Pain control adequacy. DVT prophylaxis compliance.',
    },
  },

  {
    id: 'pelvic-operative-final',
    type: 'result',
    module: 5,
    title: 'Operative Management',
    body: '**Unstable pelvic fracture requiring surgical fixation.**\n\n**Timing considerations:**\n• Damage control (acute): External fixation, traction\n• Definitive ORIF: When patient optimized (typically day 5-14)\n\n**Surgical approaches:**\n• Anterior: Pfannenstiel, ilioinguinal, Stoppa\n• Posterior: Prone positioning, percutaneous SI screws\n• Combined: For complex injuries\n\n**Fixation options:**\n• Symphyseal plating (APC injuries)\n• SI screw fixation (posterior ring)\n• Anterior external fixation (temporary)\n• Posterior tension band plating (vertical shear)\n\n**Post-operative care:**\n• ICU admission for unstable patients\n• DVT prophylaxis (start 24-48h post-op)\n• Early mobilization when fixation allows\n• PT/OT evaluation',
    recommendation: 'Orthopedic surgical fixation. Timing based on patient stability. Post-op DVT prophylaxis and early mobilization.',
    confidence: 'definitive',
    citation: [1, 3, 5],
    treatment: {
      firstLine: {
        drug: 'Enoxaparin',
        dose: '40 mg SQ daily',
        route: 'SQ',
        frequency: 'Daily',
        duration: '4 weeks minimum',
        notes: 'Start 24-48h post-op when hemostasis confirmed.',
      },
      monitoring: 'Post-op X-ray. Serial hemoglobin. Wound checks. Neurovascular exam. Mobilization progression.',
    },
  },

  {
    id: 'pelvic-damage-control-final',
    type: 'result',
    module: 5,
    title: 'Post-Damage Control — Staged ORIF',
    body: '**Damage control completed — planning staged definitive fixation.**\n\n**Current interventions in place:**\n• Pelvic binder or external fixation\n• ± Preperitoneal packing (remove in 24-48h)\n• ± Post-angioembolization\n\n**Optimization goals before ORIF:**\n• Lactate normalizing\n• Temperature >36°C\n• pH >7.2\n• INR <1.5\n• Platelets >50,000\n• No active hemorrhage\n\n**Typical ORIF timing: Day 5-14**\n\n**If preperitoneal packs in place:**\n• Remove in OR at 24-48 hours\n• Can perform definitive fixation at pack removal if patient optimized\n• Consider repeat angiography if ongoing hemorrhage after pack removal',
    recommendation: 'ICU optimization. Remove preperitoneal packs at 24-48h. Definitive ORIF when physiology normalized (typically day 5-14).',
    confidence: 'definitive',
    citation: [2, 6],
    treatment: {
      firstLine: {
        drug: 'ICU Resuscitation',
        dose: 'MTP targets, temperature, pH goals',
        route: 'IV',
        frequency: 'Continuous',
        duration: 'Until optimized for ORIF',
      },
      monitoring: 'Daily labs: lactate, ABG, CBC, coags. Temperature. Hemodynamic trends. Coordinate with orthopedics for ORIF timing.',
    },
  },

];

export const PELVIC_FRACTURE_NODE_COUNT = PELVIC_FRACTURE_NODES.length;

// -------------------------------------------------------------------
// Module Labels (for progress indicator)
// -------------------------------------------------------------------

export const PELVIC_FRACTURE_MODULE_LABELS = [
  'Initial Assessment',
  'Hemodynamic Management',
  'Classification',
  'Urogenital Injury',
  'Definitive Management',
];

// -------------------------------------------------------------------
// Evidence Citations
// -------------------------------------------------------------------

export const PELVIC_FRACTURE_CITATIONS: Citation[] = [
  { num: 1, text: 'Tran TLN, et al. Western Trauma Association Critical Decisions in Trauma: Management of Pelvic Fracture with Hemodynamic Instability 2016 Updates. J Trauma Acute Care Surg. 2016;81(6):1171-1174.' },
  { num: 2, text: 'Coccolini F, et al. Pelvic Trauma: WSES Classification and Guidelines. World J Emerg Surg. 2017;12:5.' },
  { num: 3, text: 'Costantini TW, et al. EAST Guidelines: Pelvic Fracture Hemorrhage. J Trauma Acute Care Surg. 2016;80(2):384-392.' },
  { num: 4, text: 'Morey AF, et al. AUA Urotrauma Guidelines. J Urol. 2021;205(1):30-35.' },
  { num: 5, text: 'ACS TQIP Best Practices Guidelines: Pelvic Fracture Management. American College of Surgeons. 2020.' },
  { num: 6, text: 'Farrell MS, et al. REBOA for Pelvic Fractures: A Systematic Review. J Trauma Acute Care Surg. 2020;88(5):712-720.' },
  { num: 7, text: 'Tesoriero RB, et al. Angioembolization for Pelvic Fracture Hemorrhage: Outcomes and Predictors. J Trauma Acute Care Surg. 2017;82(5):835-842.' },
  { num: 8, text: 'Kitrey ND, et al. EAU Guidelines on Urological Trauma. Eur Urol. 2020;78(5):725-734.' },
  { num: 9, text: 'Farrell JJ, et al. IBCC Chapter: Pelvic Trauma. Internet Book of Critical Care. 2023.' },
  { num: 10, text: 'American College of Surgeons. ATLS Student Course Manual. 10th ed. 2018.' },
  { num: 11, text: 'Gänsslen A, Lindahl J, Krappinger D, Lindtner RA, Staresinic M. The myth of 2.5 cm symphyseal diastasis. Arch Orthop Trauma Surg. 2025;145(1):306. doi:10.1007/s00402-025-05904-x. PMID 40397156' },
];

// -------------------------------------------------------------------
// Clinical Notes
// -------------------------------------------------------------------

export const PELVIC_FRACTURE_CLINICAL_NOTES: string[] = [
  '90% of pelvic hemorrhage is venous — responds to binder and resuscitation. Only 10% is arterial requiring angioembolization.',
  'Pelvic binder placement: at level of greater trochanters, NOT iliac crests.',
  'Do NOT rock the pelvis to assess stability — may dislodge clots. Perform gentle compression ONCE only.',
  'FAST negative does NOT rule out pelvic hemorrhage — bleeding is retroperitoneal.',
  'Blood at meatus, high-riding prostate, scrotal hematoma = do NOT attempt Foley until RUG performed.',
  'Extraperitoneal bladder rupture usually heals with Foley drainage alone. Intraperitoneal requires surgical repair.',
  'TXA benefit in trauma is time-dependent — give within 3 hours of injury or not at all.',
];
