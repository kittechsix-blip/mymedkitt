// MedKitt — Globe Rupture / Open Globe Injury
// Sources: StatPearls, EB Medicine, WikEM, EyeWiki, OpenEvidence
// 5 modules: Recognition → Examination → ED Management → Imaging/IOFB → Disposition
// Ophthalmology consult #5

import type { DecisionNode } from '../../models/types.js';
import type { CriticalAction } from '../../services/tree-service.js';

export interface Citation {
  num: number;
  text: string;
}

export const GLOBE_RUPTURE_CRITICAL_ACTIONS: CriticalAction[] = [
  { text: 'Protect the eye with a rigid eye shield immediately', nodeId: 'globe-start' },
  { text: 'DO NOT manipulate the eye, remove foreign bodies, or check IOP', nodeId: 'globe-start' },
  { text: 'Give IV antibiotics (vancomycin 15 mg/kg + ceftazidime 50 mg/kg, max 2 g)', nodeId: 'globe-antibiotics' },
  { text: 'Update tetanus prophylaxis', nodeId: 'globe-tetanus' },
  { text: 'Give anti-emetics to prevent Valsalva-induced IOP spikes', nodeId: 'globe-protect' },
  { text: 'Obtain CT orbits (1-1.5mm thin cuts, no contrast) to confirm diagnosis', nodeId: 'globe-imaging' },
  { text: 'Immediate ophthalmology consult for surgical repair', nodeId: 'globe-consult' },
  { text: 'Keep patient NPO for emergent surgery', nodeId: 'globe-dispo' },
];

export const GLOBE_RUPTURE_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: RECOGNITION
  // =====================================================================

  {
    id: 'globe-start',
    type: 'info',
    module: 1,
    title: 'Open Globe Injury',
    body: '**Open Globe = Full-Thickness Injury to Cornea, Sclera, or Both**\n\nThis is an ophthalmic emergency requiring emergent surgical repair.\n\n**Types of Open Globe:**\n\n| Type | Definition |\n|------|------------|\n| **Penetrating** | Object enters eye, does NOT exit |\n| **Perforating** | Entrance AND exit wound |\n| **Rupture** | Blunt force causes wall to burst |\n| **IOFB** | Intraocular foreign body present |\n\n**Key Principle:**\nOnce suspected, PROTECT the eye and call ophthalmology. Do NOT manipulate the globe.\n\n**Time-Critical:**\n- Ideal surgical repair within 12-24 hours\n- Delay increases endophthalmitis risk\n- Delay increases sympathetic ophthalmia risk\n\n[OTS Calculator](#/calculator/globe-ots) [1][2]',
    images: [
      { src: 'images/globe-rupture/globe-rupture-clinical.jpg', alt: 'Clinical photograph of ruptured globe with prolapsed uveal tissue', caption: 'Open globe injury: prolapsed uveal tissue (dark pigmented material) through a full-thickness laceration — a hallmark sign. Requires emergent ophthalmology and metallic shield placement. CC BY 4.0 Wikimedia Commons.' },
    ],
    citation: [1, 2],
    calculatorLinks: [
      { id: 'globe-ots', label: 'OTS Calculator' },
    ],
    next: 'globe-mechanism',
    summary: 'Once suspected: PROTECT eye with rigid shield, do NOT manipulate, call ophthalmology immediately',
    safetyLevel: 'critical',
  },

  {
    id: 'globe-mechanism',
    type: 'question',
    module: 1,
    title: 'Mechanism of Injury',
    body: '**What is the mechanism?**\n\nHigh-risk mechanisms warrant high suspicion even if exam is equivocal.',
    citation: [1, 2],
    options: [
      {
        label: 'Penetrating Object',
        description: 'Nail, knife, glass, projectile, wire',
        next: 'globe-exam',
        urgency: 'critical',
      },
      {
        label: 'Metal-on-Metal',
        description: 'Hammering, grinding, chiseling — IOFB risk',
        next: 'globe-exam',
        urgency: 'critical',
      },
      {
        label: 'Blunt Force',
        description: 'Fist, ball, airbag, fall, MVA',
        next: 'globe-exam',
      },
      {
        label: 'High-Velocity Projectile',
        description: 'BB, paintball, gunshot, shrapnel',
        next: 'globe-exam',
        urgency: 'critical',
      },
      {
        label: 'Unknown/Other',
        description: 'Unclear history, pediatric',
        next: 'globe-exam',
      },
    ],
    summary: 'High-risk mechanisms: metal-on-metal, high-velocity projectile, penetrating objects warrant high suspicion',
  },

  // =====================================================================
  // MODULE 2: EXAMINATION
  // =====================================================================

  {
    id: 'globe-exam',
    type: 'info',
    module: 2,
    title: 'Clinical Examination',
    body: '**Exam ONLY if Globe Not Obviously Ruptured**\n\nIf you see obvious rupture (extruding contents, peaked pupil), STOP examining and shield immediately.\n\n**Key Findings:**\n\n| Finding | Significance |\n|---------|-------------|\n| **Teardrop pupil** | Iris drawn toward wound; PATHOGNOMONIC |\n| **Irregular pupil** | Iris prolapse |\n| **Shallow anterior chamber** | Aqueous leak (anterior rupture) |\n| **Deep anterior chamber** | Vitreous loss (posterior rupture) |\n| **Hyphema** | Blood in anterior chamber |\n| **Subconjunctival hemorrhage** | May MASK underlying scleral rupture |\n| **Uveal prolapse** | Dark tissue at wound |\n| **RAPD** | Poor prognostic sign |\n\n**Visual Acuity:**\nDocument VA as the "vital sign" of the eye. Critical for Ocular Trauma Score.\n\n[Exam Findings Tool](#/calculator/globe-exam) [1][2][3]',
    citation: [1, 2, 3],
    calculatorLinks: [
      { id: 'globe-exam', label: 'Exam Findings' },
    ],
    next: 'globe-teardrop',
    summary: 'If obvious rupture (extruding contents, peaked pupil), STOP examining and shield immediately',
    safetyLevel: 'critical',
  },

  {
    id: 'globe-teardrop',
    type: 'info',
    module: 2,
    title: 'Teardrop Pupil Explained',
    body: '**The Teardrop Pupil:**\n\nThe iris is drawn toward the corneal/scleral defect, causing:\n- Pupil stretches toward the wound\n- Pupil "points" at the injury site\n- Creates characteristic teardrop shape\n\n**Why This Happens:**\n- Aqueous humor leaking out\n- Pressure gradient pulls iris toward defect\n- Iris may prolapse through the wound\n\n**Clinical Pearl:**\nIn penetrating injury, the teardrop points toward the corneal laceration where contents are escaping.\n\n**Rupture Hotspots:**\nSclera is thinnest at rectus muscle insertions (equatorial zone). This is where blunt ruptures commonly occur.\n\n**If You See This:**\n- STOP examining\n- Shield immediately\n- Call ophthalmology [1][2]',
    citation: [1, 2],
    next: 'globe-seidel',
    summary: 'Teardrop pupil is pathognomonic — iris drawn toward wound site, stop exam and shield',
    skippable: true,
  },

  {
    id: 'globe-seidel',
    type: 'info',
    module: 2,
    title: 'Seidel Test',
    body: '**Seidel Test — Detecting Aqueous Leak**\n\n**Technique:**\n1. Apply concentrated fluorescein strip to suspected wound\n2. Examine under cobalt blue light (slit lamp or Wood\'s lamp)\n3. Watch for streaming pattern\n\n**Interpretation:**\n\n| Result | Appearance |\n|--------|------------|\n| **Positive** | Dark orange dye turns bright green as aqueous dilutes it; streaming |\n| **Negative** | Dye remains orange, no streaming |\n\n**⚠️ IMPORTANT:**\n- **CONTRAINDICATED** if globe obviously ruptured\n- Negative Seidel does NOT rule out open globe\n- Wound may be self-sealed\n- Posterior ruptures won\'t show positive Seidel\n\n**When to Do:**\n- Subtle presentation\n- No obvious rupture signs\n- Small suspected corneal laceration [1][3]',
    citation: [1, 3],
    next: 'globe-confirm-dx',
    summary: 'Seidel test: fluorescein streaming = aqueous leak — contraindicated if obvious rupture',
    skippable: true,
  },

  {
    id: 'globe-confirm-dx',
    type: 'question',
    module: 2,
    title: 'Confirm Open Globe',
    body: '**Is open globe confirmed or highly suspected?**\n\n**Definitive signs:**\n- Visible uveal tissue/vitreous prolapse\n- Teardrop/irregular pupil\n- Positive Seidel test\n- Obvious full-thickness wound\n\n**High suspicion:**\n- High-risk mechanism + any concerning finding\n- Significant VA loss with trauma',
    citation: [1, 2],
    options: [
      {
        label: 'Obvious Open Globe',
        description: 'Definitive findings present',
        next: 'globe-protect',
        urgency: 'critical',
      },
      {
        label: 'High Suspicion',
        description: 'High-risk mechanism, suggestive findings',
        next: 'globe-protect',
        urgency: 'critical',
      },
      {
        label: 'Low Suspicion',
        description: 'Minor trauma, normal exam',
        next: 'globe-closed-injury',
      },
    ],
    summary: 'If ANY doubt, treat as open globe until proven otherwise — CT orbits to confirm',
  },

  {
    id: 'globe-closed-injury',
    type: 'info',
    module: 2,
    title: 'Closed Globe Injury',
    body: '**If Low Suspicion for Open Globe:**\n\nConsider other traumatic ocular injuries:\n\n| Condition | Key Features |\n|-----------|-------------|\n| Corneal abrasion | Fluorescein uptake, pain, FB sensation |\n| Hyphema | Blood in AC, may need IOP monitoring |\n| Traumatic iritis | Ciliary flush, photophobia, cells/flare |\n| Vitreous hemorrhage | No fundus view, floaters |\n| Retinal detachment | Curtain vision loss, flashes, floaters |\n| Orbital fracture | Diplopia, enophthalmos, infraorbital numbness |\n\n**When Still Uncertain:**\n- CT orbits to evaluate\n- Ophthalmology consultation\n- Close follow-up\n\n**If ANY doubt, treat as open globe until proven otherwise.** [1][2]',
    citation: [1, 2],
    next: 'globe-protect',
    summary: 'Consider hyphema, corneal abrasion, retinal detachment, orbital fracture if low suspicion',
    skippable: true,
  },

  // =====================================================================
  // MODULE 3: ED MANAGEMENT
  // =====================================================================

  {
    id: 'globe-protect',
    type: 'info',
    module: 3,
    title: 'Immediate Protection',
    body: '**⚠️ PROTECT THE GLOBE ⚠️**\n\n**1. Rigid Eye Shield:**\n- Fox shield (commercial)\n- Cut Styrofoam cup works!\n- Tape to brow and cheek\n- **NO PRESSURE on the globe**\n\n**2. NO Pressure Patch:**\n- Unlike corneal abrasion, no soft patch\n- Any pressure risks extrusion\n\n**3. Position:**\n- Head of bed elevated 30°\n- Minimize eye movement\n- May patch BOTH eyes to limit consensual movement\n\n**4. Antiemetics (CRITICAL):**\n- Ondansetron 4-8 mg IV\n- Vomiting/retching raises IOP dramatically\n- Can extrude globe contents\n\n**5. NPO:**\n- Anticipate OR for repair\n- Keep patient fasting [1][2]',
    citation: [1, 2],
    treatment: {
      firstLine: {
        drug: 'Ondansetron',
        dose: '4-8 mg',
        route: 'IV',
        frequency: 'Once, repeat q6h PRN',
        duration: 'Until surgery',
        notes: 'Critical to prevent vomiting/Valsalva which raises IOP and risks globe extrusion',
      },
      alternative: {
        drug: 'Metoclopramide',
        dose: '10 mg',
        route: 'IV',
        frequency: 'Once, repeat q6h PRN',
        duration: 'Until surgery',
        notes: 'Second-line antiemetic; avoid if extrapyramidal symptoms concern',
      },
      monitoring: 'Monitor for nausea/vomiting; repeat dosing PRN to maintain IOP control',
    },
    next: 'globe-donot',
    summary: 'Rigid shield (Fox shield or cut cup), HOB 30 degrees, antiemetics to prevent IOP spikes',
    safetyLevel: 'critical',
  },

  {
    id: 'globe-donot',
    type: 'info',
    module: 3,
    title: 'What NOT To Do',
    body: '**CONTRAINDICATED in Open Globe:**\n\n| Action | Why |\n|--------|-----|\n| **Tonometry** | Pressure on globe |\n| **Forced lid retraction** | Pressure on globe |\n| **Eye patch** | Compression |\n| **Ocular ultrasound** | Probe pressure |\n| **MRI** | Metallic IOFB = catastrophe |\n| **Remove FB** | Do in OR under control |\n| **Fluorescein** (if obvious) | Delays care |\n\n**Anesthesia Concerns:**\n\n| Agent | Issue |\n|-------|-------|\n| [Succinylcholine](#/drug/succinylcholine/rsi) | Raises IOP up to 10 mmHg |\n| [Ketamine](#/drug/ketamine/rsi induction) | Extraocular muscle contraction, raises IOP |\n\n**If RSI needed:** Use rocuronium instead of succinylcholine.\n\n**Regional Anesthesia:**\n- Retrobulbar/peribulbar blocks CONTRAINDICATED\n- Injection pressure can expulse contents [1][4]',
    citation: [1, 4],
    next: 'globe-antibiotics',
    summary: 'NO tonometry, NO forced lid retraction, NO patch, NO ultrasound, NO MRI, NO succinylcholine',
    safetyLevel: 'critical',
  },

  {
    id: 'globe-antibiotics',
    type: 'info',
    module: 3,
    title: 'Endophthalmitis Prophylaxis',
    body: '**IV Antibiotics — Critical for Infection Prevention**\n\nEndophthalmitis after open globe injury: ~6.8% in one series (not specific to patients without prophylaxis)\nWith IV antibiotics + prompt surgery: <1%\n\n**First-Line Regimen:**\n\n| Drug | Dose | Coverage |\n|------|------|----------|\n| [Vancomycin](#/drug/vancomycin/mrsa coverage) | 15 mg/kg IV (max 1.5g) | MRSA, Gram+ |\n| **+ Ceftazidime** | 50 mg/kg IV (max 2g) | Gram-neg, Pseudomonas |\n\n**Alternative:**\n- Vancomycin + Cefepime 2g IV\n\n**PCN Allergy:**\n- Clindamycin 600mg IV + Gentamicin 5mg/kg IV\n\n**Oral Option (if IV not available):**\n- Levofloxacin 500mg PO daily × 7-10 days\n- Moxifloxacin 400mg PO daily (good vitreous penetration)\n\n**High-Risk for Worse Organisms:**\n- Rural/farm injury\n- Organic material (wood, vegetation)\n- IOFB present\n- Delayed presentation [1][2][5]\n\nEstablished infection: [Endophthalmitis](#/tree/endophthalmitis).',
    citation: [1, 2, 5],
    treatment: {
      firstLine: {
        drug: 'Vancomycin + Ceftazidime',
        dose: 'Vancomycin 15 mg/kg IV (max 1.5g) + Ceftazidime 50 mg/kg IV (max 2g)',
        route: 'IV',
        frequency: 'Vancomycin q12h (adjust for renal function); Ceftazidime q8h',
        duration: '48-72 hours or until post-op per ophthalmology',
        notes: 'Vancomycin covers MRSA/Gram+; Ceftazidime covers Gram-neg including Pseudomonas. Reduces endophthalmitis from 6.8% to <1%',
      },
      alternative: {
        drug: 'Vancomycin + Cefepime',
        dose: 'Vancomycin 15 mg/kg IV (max 1.5g) + Cefepime 2g IV',
        route: 'IV',
        frequency: 'Vancomycin q12h; Cefepime q8h',
        duration: '48-72 hours or until post-op per ophthalmology',
        notes: 'Alternative if Ceftazidime unavailable; similar coverage',
      },
      pcnAllergy: {
        drug: 'Clindamycin + Gentamicin',
        dose: 'Clindamycin 600 mg IV + Gentamicin 5 mg/kg IV',
        route: 'IV',
        frequency: 'Clindamycin q8h; Gentamicin q24h (or per pharmacy dosing)',
        duration: '48-72 hours or until post-op per ophthalmology',
        notes: 'For severe PCN/cephalosporin allergy. Monitor gentamicin levels and renal function',
      },
      monitoring: 'Renal function (especially with vancomycin/gentamicin), vancomycin AUC-guided monitoring per pharmacy if continued (target AUC/MIC 400-600; trough-only 15-20 mg/L targets are no longer recommended), signs of endophthalmitis (worsening pain, vision, hypopyon)',
    },
    next: 'globe-tetanus',
    summary: 'Vancomycin + ceftazidime IV — reduces endophthalmitis from 6.8% to <1%',
    safetyLevel: 'warning',
  },

  {
    id: 'globe-tetanus',
    type: 'info',
    module: 3,
    title: 'Tetanus & Pain',
    body: '**Tetanus Prophylaxis:**\n\n| History | Clean Minor | Contaminated |\n|---------|-------------|-------------|\n| <3 doses or unknown | Td/Tdap | Td/Tdap + TIG |\n| ≥3 doses, <5 years | None | None |\n| ≥3 doses, ≥5 years | Td/Tdap | Td/Tdap |\n\nConsider TIG for heavily contaminated wounds.\n\n**Pain Control:**\n- Adequate analgesia important\n- Avoid agents requiring straining (Valsalva)\n- IV opioids appropriate\n- Anxiolysis helps reduce eye movement\n\n**Summary of ED Management:**\n1. ✓ Rigid shield\n2. ✓ HOB 30°\n3. ✓ Antiemetics\n4. ✓ NPO\n5. ✓ IV Vanc + Ceftazidime\n6. ✓ Tetanus\n7. ✓ Analgesia\n8. → CT orbits\n9. → Call ophthalmology [1][2]',
    citation: [1, 2],
    treatment: {
      firstLine: {
        drug: 'Tdap (or Td)',
        dose: '0.5 mL',
        route: 'IM',
        frequency: 'Once',
        duration: 'Single dose',
        notes: 'Give if <3 doses, unknown history, or ≥5 years since last booster for contaminated wound',
      },
      alternative: {
        drug: 'Tdap + Tetanus Immune Globulin (TIG)',
        dose: 'Tdap 0.5 mL IM + TIG 250 units IM',
        route: 'IM (separate sites)',
        frequency: 'Once',
        duration: 'Single dose',
        notes: 'Add TIG for heavily contaminated wounds in patients with <3 doses or unknown tetanus history',
      },
      monitoring: 'Document tetanus history; no specific monitoring needed for vaccine',
    },
    next: 'globe-imaging',
    summary: 'Update tetanus, adequate IV analgesia, complete all 9 ED management steps before ophth consult',
  },

  // =====================================================================
  // MODULE 4: IMAGING & IOFB
  // =====================================================================

  {
    id: 'globe-imaging',
    type: 'info',
    module: 4,
    title: 'Imaging',
    body: '**CT Orbits — First-Line Imaging**\n\n**Protocol:**\n- Non-contrast\n- Thin cuts (1-1.5 mm)\n- Axial, coronal, sagittal reformats\n\n**CT Detects:**\n\n| Material | Detection |\n|----------|----------|\n| Metal | >0.06 mm |\n| Glass | >1.8 mm |\n| Stone | Good |\n\n**CT May Miss:**\n- Wood\n- Plastic\n- Small vegetable matter\n\n**MRI:**\n- **ABSOLUTELY CONTRAINDICATED** if any suspicion of metallic FB\n- Magnet can mobilize metal, destroy eye\n\n**Plain X-Ray:**\n- Obsolete, replaced by CT\n\n**Ultrasound:**\n- AVOID in open globe (probe pressure)\n- Can use post-repair to assess retina\n\nIOFB present in up to 40% of penetrating injuries. [1][2]',
    citation: [1, 2],
    next: 'globe-iofb',
    summary: 'CT orbits non-contrast thin cuts — MRI ABSOLUTELY CONTRAINDICATED if metallic FB suspected',
    safetyLevel: 'critical',
  },

  {
    id: 'globe-iofb',
    type: 'info',
    module: 4,
    title: 'Intraocular Foreign Body',
    body: '**IOFB — High-Risk for Complications**\n\n**Common Mechanisms:**\n- Metal-on-metal hammering\n- Grinding without eye protection\n- Explosion/blast\n- Lawn equipment (mowers, weed whackers)\n\n**Materials & Prognosis:**\n\n| Material | Toxicity | Notes |\n|----------|----------|-------|\n| Iron/Steel | High (siderosis) | Rust toxicity, retinal damage |\n| Copper | High (chalcosis) | Rapid inflammation |\n| Lead | Moderate | Encapsulates |\n| Glass | Inert | Can be observed if small |\n| Plastic | Inert | Usually tolerated |\n| Wood/Organic | HIGH | Infection, abscess risk |\n\n**Siderosis Bulbi:**\n- Iron IOFB causes progressive retinal/lens toxicity\n- Develops over weeks-months\n- All iron FBs must be removed\n\n**Chalcosis:**\n- Copper causes rapid sterile inflammation\n- Can mimic endophthalmitis\n- Urgent removal required [1][2]',
    citation: [1, 2],
    next: 'globe-ots',
    summary: 'Iron/copper IOFBs cause progressive retinal toxicity and must be removed — organic FBs = high infection risk',
    skippable: true,
    safetyLevel: 'warning',
  },

  {
    id: 'globe-ots',
    type: 'info',
    module: 4,
    title: 'Ocular Trauma Score',
    body: '**OTS — Predicting Visual Outcome**\n\n~80% accuracy for 6-month visual prognosis.\n\n**Step 1: Initial VA Raw Points**\n\n| Visual Acuity | Raw Points |\n|---------------|------------|\n| No light perception (NLP) | 60 |\n| LP/HM | 70 |\n| 1/200 to 19/200 | 80 |\n| 20/200 to 20/50 | 90 |\n| ≥20/40 | 100 |\n\n**Step 2: Subtract Points**\n\n| Finding | Subtract |\n|---------|----------|\n| Globe rupture | -23 |\n| Endophthalmitis | -17 |\n| Perforating injury | -14 |\n| Retinal detachment | -11 |\n| RAPD present | -10 |\n\n**Use:**\n- Counseling patients/families\n- NOT for primary enucleation decisions\n- 1-in-5 chance of being wrong\n\n[OTS Calculator](#/calculator/globe-ots) [1][6]',
    citation: [1, 6],
    calculatorLinks: [
      { id: 'globe-ots', label: 'OTS Calculator' },
    ],
    next: 'globe-ots-outcomes',
    summary: 'Ocular Trauma Score predicts 6-month visual outcome — 80% accuracy, not for enucleation decisions',
    skippable: true,
  },

  {
    id: 'globe-ots-outcomes',
    type: 'info',
    module: 4,
    title: 'OTS Outcome Categories',
    body: '**OTS Categories & Expected Outcomes:**\n\n| Score | OTS | NLP | LP/HM | 1/200-19/200 | 20/200-20/50 | ≥20/40 |\n|-------|-----|-----|-------|--------------|--------------|--------|\n| 0-44 | 1 | 73% | 17% | 7% | 2% | 1% |\n| 45-65 | 2 | 28% | 26% | 18% | 13% | 15% |\n| 66-80 | 3 | 2% | 11% | 15% | 28% | 44% |\n| 81-91 | 4 | 1% | 2% | 2% | 21% | 74% |\n| 92-100 | 5 | 0% | 1% | 2% | 5% | 92% |\n\n**Interpretation:**\n- OTS 1 (worst): 73% chance of NLP at 6 months\n- OTS 5 (best): 92% chance of 20/40 or better\n\n**Key Point:**\nEven OTS 1 has some chance of functional vision. Surgical repair should be attempted in virtually all cases. [1][6]',
    citation: [1, 6],
    next: 'globe-consult',
    summary: 'Even OTS 1 has some chance of functional vision — surgical repair should be attempted in almost all cases',
    skippable: true,
  },

  // =====================================================================
  // MODULE 5: DISPOSITION
  // =====================================================================

  {
    id: 'globe-consult',
    type: 'info',
    module: 5,
    title: 'Ophthalmology Consultation',
    body: '**EMERGENT Ophthalmology Consultation**\n\nCall immediately upon suspicion/diagnosis.\n\n**Timing of Repair:**\n- Ideal: Within 12-24 hours\n- Delay increases:\n  - Endophthalmitis risk\n  - Choroidal hemorrhage risk\n  - Sympathetic ophthalmia risk\n\n**What Ophthalmology Needs to Know:**\n- Mechanism of injury\n- Time of injury\n- Visual acuity (document!)\n- Exam findings\n- CT results\n- IOFB suspected?\n- Antibiotics given\n- Tetanus status\n\n**If No Ophthalmology Available:**\n- Transfer to facility with OR capability\n- Ensure shield in place\n- Continue antibiotics\n- Document all findings [1][2]',
    citation: [1, 2],
    next: 'globe-dispo',
    summary: 'Emergent ophthalmology — ideal repair within 12-24h, transfer if no OR capability',
  },

  {
    id: 'globe-dispo',
    type: 'info',
    module: 5,
    title: 'Disposition',
    body: '**ALL Open Globe Injuries Are Admitted**\n\n**Admission Requirements:**\n- OR for primary repair\n- IV antibiotics (typically 48-72 hours)\n- Ophthalmology team manages post-op\n\n**Surgical Goals:**\n1. Restore globe integrity\n2. Remove IOFB if present (92.9% removed at primary repair)\n3. Assess for additional injuries\n4. Prevent infection\n\n**Post-Operative:**\n- Activity restrictions\n- Topical and systemic antibiotics\n- Close ophthalmology follow-up\n- Watch for:\n  - Endophthalmitis\n  - Retinal detachment\n  - Sympathetic ophthalmia\n\n[Disposition Tool](#/calculator/globe-dispo) [1][2]',
    citation: [1, 2],
    calculatorLinks: [
      { id: 'globe-dispo', label: 'Disposition Tool' },
    ],
    next: 'globe-prognosis',
    summary: 'ALL open globe injuries are admitted for OR repair, IV antibiotics, and ophthalmology management',
  },

  {
    id: 'globe-prognosis',
    type: 'info',
    module: 5,
    title: 'Prognosis & Complications',
    body: '**Prognostic Factors:**\n\n| Good Prognosis | Poor Prognosis |\n|----------------|----------------|\n| Zone 1 injury (cornea only) | Zone 3 (posterior to pars plana) |\n| Good initial VA | NLP or LP only |\n| No RAPD | RAPD present |\n| No retinal detachment | Retinal detachment |\n| No endophthalmitis | Endophthalmitis |\n| Prompt repair | Delayed repair |\n\n**Complications:**\n\n| Early | Late |\n|-------|------|\n| Endophthalmitis | Sympathetic ophthalmia |\n| Choroidal hemorrhage | Phthisis bulbi |\n| Lens injury | Glaucoma |\n| Retinal detachment | Chronic pain |\n\n**Sympathetic Ophthalmia:**\n- Bilateral autoimmune uveitis\n- Uninjured eye affected\n- Rare but devastating\n- Usually develops weeks to months post-injury\n- Reason for prompt repair [1][2]',
    citation: [1, 2],
    options: [
      {
        label: 'Complete — Return to Start',
        next: 'globe-start',
      },
    ],
    summary: 'Zone 1 (cornea only) + good initial VA = best prognosis; sympathetic ophthalmia is rare but devastating',
    skippable: true,
  },

];

export const GLOBE_RUPTURE_MODULE_LABELS = [
  'Recognition',
  'Examination',
  'ED Management',
  'Imaging/IOFB',
  'Disposition',
];

export const GLOBE_RUPTURE_CITATIONS: Citation[] = [
  { num: 1, text: 'StatPearls. Globe Rupture. 2024.' },
  { num: 2, text: 'EB Medicine. Evaluation and Management of Ocular Injuries in the ED. 2024.' },
  { num: 3, text: 'WikEM. Globe Rupture. 2024.' },
  { num: 4, text: 'EyeWiki. Anesthesia for Ruptured Globe Repair. 2024.' },
  { num: 5, text: 'PMC. Endophthalmitis Prophylaxis in Open Globe Injuries. 2024.' },
  { num: 6, text: 'EyeWiki. Ocular Trauma Score. 2024.' },
];
