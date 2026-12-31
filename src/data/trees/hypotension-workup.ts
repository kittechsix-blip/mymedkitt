// MedKitt — Hypotensive Patient / Undifferentiated Shock
// Initial Assessment → POCUS → Shock Classification → Fluid Responsiveness → Vasopressors → Source Control
// 6 modules: Initial Assessment → POCUS Protocol → Shock Classification → Fluid Responsiveness → Vasopressor Selection → Source Control & Disposition
// 22 nodes total.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const HYPOTENSION_WORKUP_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: INITIAL ASSESSMENT
  // =====================================================================

  {
    id: 'hypotension-start',
    type: 'info',
    module: 1,
    title: 'Undifferentiated Hypotension — Initial Assessment',
    body: '**Shock definitions:**\n• **Absolute hypotension:** SBP <90 mmHg or MAP <65 mmHg\n• **Relative hypotension:** SBP drop >40 mmHg from baseline\n• **Shock Index (SI):** HR/SBP — >1.0 suggests significant instability\n\n**Each hour at MAP <65 increases mortality by ~5%.**\n\n**Immediate actions:**\n1. Two large-bore IVs (18G or larger)\n2. Continuous monitoring\n3. ECG immediately\n4. Labs: CBC, CMP, lactate, VBG, troponin, coags\n5. Blood cultures if infection suspected\n6. Type and screen\n7. Foley for UOP monitoring',
    citation: [1, 2],
    calculatorLinks: [
      { id: 'shock-index', label: 'Shock Index' },
      { id: 'map-calculator', label: 'MAP Calculator' },
    ],
    next: 'hypotension-pocus',

    summary: 'MAP <65 or SBP <90; shock index >1 = unstable; each hour at MAP <65 = 5% mortality increase',
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 2: POCUS PROTOCOL
  // =====================================================================

  {
    id: 'hypotension-pocus',
    type: 'info',
    module: 2,
    title: 'RUSH Exam — Bedside POCUS',
    body: '**RUSH (Rapid Ultrasound in Shock) — HI-MAP:**\n\n**H — Heart:**\n• EF (hyperdynamic vs depressed)\n• Pericardial effusion / tamponade\n• RV dilatation (D-sign) → PE\n• Wall motion abnormalities → MI\n\n**I — IVC:**\n• <2 cm + >50% collapse → hypovolemic\n• >2 cm + minimal collapse → cardiogenic/obstructive\n\n**M — Morrison\'s / FAST:**\n• Free fluid → hemorrhage, rupture\n\n**A — Aorta:**\n• AAA (>3 cm), dissection flap\n\n**P — Pneumothorax:**\n• Absent lung slide → tension PTX\n\n**Complete RUSH exam in 2-5 minutes.** Improves diagnostic accuracy from 60% to 85%.',
    citation: [3, 4],
    calculatorLinks: [
      { id: 'rush-exam', label: 'RUSH Exam Guide', kind: 'info' },
    ],
    next: 'hypotension-pocus-findings',

    summary: 'RUSH = Heart (EF, effusion, RV), IVC (volume), FAST, Aorta, Pneumothorax; 2-5 min, improves dx accuracy to 85%',
  },

  {
    id: 'hypotension-pocus-findings',
    type: 'question',
    module: 2,
    title: 'POCUS Findings',
    body: '**What does RUSH exam show?**\n\nMatch findings to shock type:\n\n• **Hyperdynamic LV + collapsed IVC** → Distributive (sepsis, anaphylaxis)\n• **Depressed LV + dilated IVC** → Cardiogenic\n• **Collapsed LV + collapsed IVC + free fluid** → Hypovolemic\n• **RV dilated + D-sign + dilated IVC** → Obstructive (PE)\n• **Pericardial effusion + collapsed RV** → Tamponade\n• **Absent lung slide** → Tension pneumothorax',
    citation: [3, 4],
    options: [
      {
        label: 'Distributive Pattern',
        description: 'Hyperdynamic LV, collapsed IVC, no effusion',
        next: 'shock-distributive',
      },
      {
        label: 'Cardiogenic Pattern',
        description: 'Depressed LV, dilated IVC, possible effusion',
        next: 'shock-cardiogenic',
        urgency: 'critical',
      },
      {
        label: 'Hypovolemic Pattern',
        description: 'Collapsed LV and IVC, possible free fluid',
        next: 'shock-hypovolemic',
        urgency: 'urgent',
      },
      {
        label: 'Obstructive Pattern',
        description: 'RV strain, tamponade, tension PTX',
        next: 'shock-obstructive',
        urgency: 'critical',
      },
    ],

    summary: 'Match POCUS to shock type: distributive (hyperdynamic), cardiogenic (depressed LV), hypovolemic (collapsed), obstructive (RV/tamponade)',
  },

  // =====================================================================
  // MODULE 3: SHOCK CLASSIFICATION
  // =====================================================================

  {
    id: 'shock-distributive',
    type: 'question',
    module: 3,
    title: 'Distributive Shock',
    body: '**Distributive shock** = vasodilation with relative hypovolemia despite normal circulating volume.\n\n**Subtypes:**\n• **Septic** (most common) — infection source, fever, elevated lactate\n• **Anaphylactic** — allergen exposure, urticaria, angioedema\n• **Neurogenic** — spinal cord injury, warm skin, bradycardia\n• **Adrenal crisis** — refractory shock, chronic steroid use\n\n**POCUS pattern:**\n• Hyperdynamic LV (EF often >70%)\n• Small/collapsing IVC\n• No pericardial effusion\n\n**What is the likely etiology?**',
    citation: [1, 5],
    options: [
      {
        label: 'Septic Shock',
        description: 'Suspected or confirmed infection',
        next: 'shock-septic',
        urgency: 'critical',
      },
      {
        label: 'Anaphylaxis',
        description: 'Allergen exposure, urticaria, angioedema',
        next: 'shock-anaphylaxis',
        urgency: 'critical',
      },
      {
        label: 'Neurogenic',
        description: 'Spinal cord injury, warm extremities, bradycardia',
        next: 'shock-neurogenic',
      },
      {
        label: 'Adrenal Crisis',
        description: 'Chronic steroid use, refractory to pressors',
        next: 'shock-adrenal',
        urgency: 'urgent',
      },
    ],

    summary: 'Distributive = vasodilation; sepsis most common; anaphylaxis, neurogenic, adrenal are alternatives',
  },

  {
    id: 'shock-septic',
    type: 'info',
    module: 3,
    title: 'Septic Shock — Hour-1 Bundle',
    body: '**Sepsis-3 definition:** Suspected infection + acute rise in SOFA ≥2 points from baseline. qSOFA is a prompt only, not the definition, and should not be the sole screen (SSC 2026: NEWS, NEWS2, MEWS or SIRS over qSOFA).\n**Septic shock:** Sepsis + vasopressors required for MAP ≥65 + lactate >2 despite fluids.\n\n**Hour-1 Bundle (do ALL within 1 hour):**\n\n1. **Measure lactate** — repeat if >2 mmol/L\n2. **Blood cultures** before antibiotics\n3. **Broad-spectrum antibiotics** — each hour delay increases mortality\n4. **30 mL/kg crystalloid** for hypotension or lactate ≥4\n5. **Vasopressors** if hypotensive during/after fluids → MAP ≥65\n\n**Antibiotic selection by source:**\n• Unknown: [Vancomycin](#/drug/vancomycin/sepsis) + [Piperacillin-tazobactam](#/drug/piperacillin-tazobactam/sepsis)\n• Intra-abdominal: Pip-tazo or meropenem (each covers anaerobes; no added metronidazole)\n• Pneumonia: Ceftriaxone + azithromycin or respiratory FQ\n• Urosepsis: Ceftriaxone or FQ',
    citation: [5, 6],
    treatment: {
      firstLine: {
        drug: 'Crystalloid (LR or NS)',
        dose: '30 mL/kg',
        route: 'IV',
        frequency: 'Bolus over 3 hours',
        duration: 'Initial resuscitation',
        notes: 'Balanced crystalloid (LR) preferred over NS. Reassess fluid responsiveness frequently.',
      },
      alternative: {
        drug: 'Norepinephrine',
        dose: '0.01-0.05 mcg/kg/min, titrate to MAP ≥65',
        route: 'IV',
        frequency: 'Continuous',
        duration: 'Until shock resolved',
        notes: 'Start peripherally if needed — do not delay for central line.',
      },
      monitoring: 'MAP target ≥65 mmHg. Lactate q2-4h. UOP ≥0.5 mL/kg/hr. CRT.',
    },
    next: 'hypotension-vasopressors',

    summary: 'Hour-1: lactate, cultures, antibiotics, 30mL/kg crystalloid, vasopressors for MAP ≥65',
    safetyLevel: 'critical',
  },

  {
    id: 'shock-anaphylaxis',
    type: 'info',
    module: 3,
    title: 'Anaphylactic Shock',
    body: '**Anaphylaxis requires IMMEDIATE epinephrine.**\n\n**[Epinephrine](#/drug/epinephrine/anaphylaxis) IM:**\n• Adults: **0.3-0.5 mg IM** (1:1000) anterolateral thigh\n• Repeat q5-15 min if needed\n\n**Epinephrine IV (refractory/cardiac arrest):**\n• 0.1-0.5 mg IV (1:10,000)\n• Epinephrine infusion: 1-10 mcg/min\n\n**Additional treatments:**\n• **Aggressive IV fluids** — 1-2 L crystalloid (may need 4-8 L)\n• [Diphenhydramine](#/drug/diphenhydramine/anaphylaxis) 50 mg IV\n• [Methylprednisolone](#/drug/methylprednisolone/anaphylaxis) 125 mg IV\n• Albuterol for bronchospasm\n• Glucagon 1-5 mg IV if on beta-blocker\n\n**CRITICAL:** Do NOT rely on antihistamines/steroids — EPINEPHRINE IS THE TREATMENT.',
    citation: [1],
    treatment: {
      firstLine: {
        drug: 'Epinephrine',
        dose: '0.3-0.5 mg (0.3-0.5 mL of 1:1000)',
        route: 'IM',
        frequency: 'Every 5-15 minutes PRN',
        duration: 'Until response',
        notes: 'Anterolateral thigh. May repeat. IV epi 0.1-0.5 mg for refractory cases.',
      },
      monitoring: 'BP, HR, respiratory status. Watch for biphasic reaction (observe 4-6 hours minimum).',
    },
    next: 'hypotension-disposition',

    summary: 'Epinephrine 0.3-0.5 mg IM FIRST; aggressive fluids; may need IV epi infusion; observe 4-6h for biphasic',
    safetyLevel: 'critical',
  },

  {
    id: 'shock-neurogenic',
    type: 'info',
    module: 3,
    title: 'Neurogenic Shock',
    body: '**Neurogenic shock** = loss of sympathetic tone from spinal cord injury (usually T6 and above).\n\n**Classic triad:**\n• Hypotension\n• Bradycardia (unlike other shock types)\n• Warm, dry skin (peripheral vasodilation)\n\n**Management:**\n\n**1. Volume resuscitation:**\n• Cautious fluids — may worsen spinal cord edema\n• 1-2 L crystalloid, reassess\n\n**2. Vasopressors:**\n• [Norepinephrine](#/drug/norepinephrine/shock) preferred (alpha > beta)\n• Target MAP ≥85-90 mmHg for spinal cord perfusion\n\n**3. Bradycardia:**\n• [Atropine](#/drug/atropine/bradycardia) 1 mg IV\n• Temporary pacing if refractory\n\n**4. Spinal precautions** — do NOT move without immobilization',
    citation: [1],
    treatment: {
      firstLine: {
        drug: 'Norepinephrine',
        dose: '0.05-0.3 mcg/kg/min',
        route: 'IV',
        frequency: 'Continuous',
        duration: 'Until resolved',
        notes: 'Target MAP ≥85-90 mmHg for spinal cord perfusion. Alpha-agonist preferred.',
      },
      alternative: {
        drug: 'Atropine',
        dose: '1 mg',
        route: 'IV',
        frequency: 'Every 3-5 min, max 3 mg',
        duration: 'For symptomatic bradycardia',
        notes: 'Fixed 1 mg push per current AHA ACLS dosing (replaces older 0.5 mg incremental regimen). May need transcutaneous pacing if refractory.',
      },
      monitoring: 'MAP target 85-90 mmHg. Heart rate. Neurologic exam.',
    },
    next: 'hypotension-disposition',

    summary: 'Bradycardia + hypotension + warm skin; MAP target 85-90 for cord perfusion; norepinephrine + atropine',
    safetyLevel: 'warning',
  },

  {
    id: 'shock-adrenal',
    type: 'info',
    module: 3,
    title: 'Adrenal Crisis',
    body: '**Consider adrenal crisis if shock refractory to fluids and vasopressors.**\n\n**Risk factors:**\n• Chronic steroid use (≥pred 5 mg/day × 3 weeks)\n• Known adrenal insufficiency\n• Recent steroid taper\n• Pituitary disease\n\n**Classic features:**\n• Hypotension refractory to pressors\n• Hyponatremia, hyperkalemia\n• Hypoglycemia\n\n**Treatment:**\n• [Hydrocortisone](#/drug/hydrocortisone/adrenal-crisis) **100 mg IV** immediately\n• Then 200 mg/24h (continuous or 50 mg q6h)\n• Aggressive IV fluids (NS preferred)\n• D50 if hypoglycemic\n\n**Draw cortisol/ACTH before steroids if possible — but do NOT delay treatment.**',
    citation: [1, 7],
    treatment: {
      firstLine: {
        drug: 'Hydrocortisone',
        dose: '100 mg',
        route: 'IV',
        frequency: 'Bolus, then 200 mg/24h',
        duration: 'Until crisis resolved, then taper',
        notes: 'Draw cortisol/ACTH before if possible. Do NOT delay treatment.',
      },
      monitoring: 'Hemodynamics (should improve 1-2h). Glucose. Electrolytes.',
    },
    next: 'hypotension-disposition',

    summary: 'Refractory shock + steroids hx → hydrocortisone 100mg IV stat; expect improvement in 1-2h',
    safetyLevel: 'critical',
  },

  {
    id: 'shock-cardiogenic',
    type: 'info',
    module: 3,
    title: 'Cardiogenic Shock',
    body: '**Cardiogenic shock** = pump failure with inadequate cardiac output.\n\n**Causes:**\n• Acute MI (most common)\n• Acute decompensated heart failure\n• Myocarditis, cardiomyopathy\n• Severe valvular disease\n• Arrhythmias\n\n**POCUS findings:**\n• Depressed LV function (EF <40%)\n• Dilated IVC with minimal respiratory variation\n• Possible pericardial effusion\n• Pulmonary B-lines (edema)\n\n**Management:**\n\n**1. Treat underlying cause:**\n• STEMI → emergent PCI\n• Arrhythmia → cardioversion/pacing\n\n**2. Vasopressor/inotrope:**\n• [Norepinephrine](#/drug/norepinephrine/cardiogenic) first-line (maintains coronary perfusion)\n• Add [dobutamine](#/drug/dobutamine/cardiogenic) if low output\n\n**3. AVOID aggressive fluids** — worsens pulmonary edema\n\n**4. Consider mechanical support:** IABP, Impella, ECMO',
    citation: [1, 8],
    treatment: {
      firstLine: {
        drug: 'Norepinephrine',
        dose: '0.01-0.5 mcg/kg/min',
        route: 'IV',
        frequency: 'Continuous',
        duration: 'Until stabilized',
        notes: 'Maintains coronary perfusion pressure. Add dobutamine for inotropy if needed.',
      },
      alternative: {
        drug: 'Dobutamine',
        dose: '2-20 mcg/kg/min',
        route: 'IV',
        frequency: 'Continuous',
        duration: 'Until stabilized',
        notes: 'Inotrope for low cardiac output. May cause hypotension (vasodilation) — combine with NE.',
      },
      monitoring: 'Continuous BP. Echo for EF. Lactate. UOP. ECG for arrhythmias.',
    },
    next: 'hypotension-vasopressors',

    summary: 'Pump failure; norepinephrine first-line; add dobutamine for low output; AVOID aggressive fluids; consider cath/MCS',
    safetyLevel: 'critical',
  },

  {
    id: 'shock-hypovolemic',
    type: 'question',
    module: 3,
    title: 'Hypovolemic Shock',
    body: '**Hypovolemic shock** = inadequate intravascular volume.\n\n**Subtypes:**\n• **Hemorrhagic** — trauma, GI bleed, ruptured AAA, ectopic\n• **Non-hemorrhagic** — dehydration, burns, third-spacing\n\n**POCUS findings:**\n• Hyperdynamic, small LV ("kissing ventricles")\n• Collapsed IVC with >50% respiratory variation\n• Free fluid (hemorrhage) or dry FAST\n\n**What is the etiology?**',
    citation: [1],
    options: [
      {
        label: 'Hemorrhagic',
        description: 'Trauma, GI bleed, ruptured AAA, ectopic pregnancy',
        next: 'shock-hemorrhagic',
        urgency: 'critical',
      },
      {
        label: 'Non-Hemorrhagic',
        description: 'Dehydration, burns, DKA, third-spacing',
        next: 'shock-nonhemorrhagic',
        urgency: 'urgent',
      },
    ],

    summary: 'Collapsed IVC + hyperdynamic LV; hemorrhagic (blood products) vs non-hemorrhagic (crystalloid)',
  },

  {
    id: 'shock-hemorrhagic',
    type: 'info',
    module: 3,
    title: 'Hemorrhagic Shock',
    body: '**Hemorrhagic shock requires source control + blood products.**\n\n**Massive Transfusion Protocol (MTP):**\n• Activate if shock index >1 + ongoing bleeding\n• Target **1:1:1 ratio** (pRBC : FFP : platelets)\n\n**Tranexamic Acid (TXA):**\n• [TXA](#/drug/tranexamic-acid/hemorrhage) 1 g IV over 10 min within 3 hours of injury\n• Then 1 g over 8 hours\n\n**Source control:**\n• Trauma → OR, IR, damage control surgery\n• GI bleed → endoscopy, IR embolization\n• Ruptured AAA → emergent vascular surgery\n• Ectopic → emergent OB/GYN\n\n**Permissive hypotension (trauma):**\n• Target SBP 80-90 mmHg until surgical control\n• Exception: TBI — maintain SBP >100',
    citation: [1, 9],
    treatment: {
      firstLine: {
        drug: 'Packed RBCs + FFP + Platelets',
        dose: '1:1:1 ratio',
        route: 'IV',
        frequency: 'Per MTP',
        duration: 'Until hemorrhage controlled',
        notes: 'Activate MTP if shock index >1 with ongoing bleeding.',
      },
      alternative: {
        drug: 'Tranexamic Acid',
        dose: '1 g IV over 10 min, then 1 g over 8h',
        route: 'IV',
        frequency: 'See dosing',
        duration: 'Single dosing',
        notes: 'Give as early as possible and within 3 hours of injury. Do not start after 3 hours: late treatment increased death due to bleeding in CRASH-2 (RR 1.44, 95% CI 1.12-1.84).',
      },
      monitoring: 'Serial Hgb. Coags (TEG if available). Lactate. Source control confirmation.',
    },
    next: 'hypotension-disposition',

    summary: 'MTP 1:1:1 ratio; TXA 1g within 3h; permissive hypotension (SBP 80-90) until source control; TBI exception',
    safetyLevel: 'critical',
  },

  {
    id: 'shock-nonhemorrhagic',
    type: 'info',
    module: 3,
    title: 'Non-Hemorrhagic Hypovolemic Shock',
    body: '**Non-hemorrhagic hypovolemia** — treat underlying cause + volume resuscitation.\n\n**Common causes:**\n• Severe dehydration (vomiting, diarrhea)\n• DKA / HHS\n• Burns (third-spacing)\n• Pancreatitis\n\n**Volume resuscitation:**\n• **Crystalloid:** LR preferred (avoid hyperchloremic acidosis)\n• **Initial bolus:** 20-30 mL/kg over 1-3 hours\n• **Reassess** after each bolus — clinical exam, IVC, UOP\n\n**DKA/HHS:**\n• NS 1-2 L bolus, then 250-500 mL/hr\n• Insulin and electrolyte replacement per protocol\n\n**Burns:**\n• Adults ≥20% TBSA: start LR at 2 mL/kg × %TBSA over 24h (half in first 8h from time of burn), then titrate to UOP 0.5 mL/kg/hr (ABA 2023; replaces Parkland 4 mL/kg starting rate)',
    citation: [1],
    treatment: {
      firstLine: {
        drug: 'Lactated Ringer\'s',
        dose: '20-30 mL/kg',
        route: 'IV',
        frequency: 'Bolus over 1-3 hours',
        duration: 'Until euvolemic',
        notes: 'Reassess after each bolus. Avoid over-resuscitation.',
      },
      monitoring: 'UOP ≥0.5 mL/kg/hr. IVC filling. Lactate clearance. Clinical exam.',
    },
    next: 'hypotension-fluid-responsiveness',

    summary: 'Crystalloid (LR) 20-30 mL/kg bolus; reassess after each bolus; treat underlying cause (DKA, burns, etc.)',
  },

  {
    id: 'shock-obstructive',
    type: 'question',
    module: 3,
    title: 'Obstructive Shock',
    body: '**Obstructive shock** = mechanical obstruction to blood flow.\n\n**Types:**\n• **Cardiac tamponade** — Beck\'s triad, electrical alternans, dilated IVC\n• **Tension pneumothorax** — absent breath sounds, tracheal deviation, absent lung slide\n• **Massive PE** — RV dilation, D-sign, elevated troponin\n\n**What is the obstruction?**',
    citation: [1],
    options: [
      {
        label: 'Cardiac Tamponade',
        description: 'Pericardial effusion, JVD, muffled heart sounds',
        next: 'shock-tamponade',
        urgency: 'critical',
      },
      {
        label: 'Tension Pneumothorax',
        description: 'Absent breath sounds, tracheal deviation',
        next: 'shock-tension-ptx',
        urgency: 'critical',
      },
      {
        label: 'Massive Pulmonary Embolism',
        description: 'RV strain on echo, elevated troponin, risk factors',
        next: 'shock-pe',
        urgency: 'critical',
      },
    ],

    summary: 'Obstructive = mechanical obstruction; tamponade, tension PTX, or massive PE — all require immediate intervention',
    safetyLevel: 'critical',
  },

  {
    id: 'shock-tamponade',
    type: 'info',
    module: 3,
    title: 'Cardiac Tamponade',
    body: '**Cardiac tamponade = pericardiocentesis or surgical drainage.**\n\n**Diagnosis:**\n• Beck\'s triad: hypotension, JVD, muffled heart sounds\n• Pulsus paradoxus >10 mmHg\n• Electrical alternans on ECG\n• Echo: pericardial effusion + RV diastolic collapse\n\n**Treatment:**\n\n**1. Pericardiocentesis:**\n• Emergent bedside under echo guidance\n• Subxiphoid approach\n• Even small drainage can dramatically improve hemodynamics\n\n**2. Temporizing measures:**\n• IV fluids (increase preload)\n• Avoid intubation if possible (positive pressure worsens)\n• [Norepinephrine](#/drug/norepinephrine/shock) for BP support\n\n**3. Definitive:**\n• Cardiothoracic surgery for pericardial window\n• Treat underlying cause (malignancy, uremia, trauma)',
    citation: [1, 10],
    next: 'hypotension-disposition',

    summary: 'Echo-guided pericardiocentesis emergent; IV fluids to increase preload; avoid intubation; CT surgery for window',
    safetyLevel: 'critical',
  },

  {
    id: 'shock-tension-ptx',
    type: 'info',
    module: 3,
    title: 'Tension Pneumothorax',
    body: "Suspected tension pneumothorax with hemodynamic instability, severe respiratory compromise or arrest requires immediate decompression.\nDo NOT wait for CXR or CT. Do not delay decompression for intubation; manage airway and circulation in parallel.\nAbsent lung sliding alone is not diagnostic of tension pneumothorax; interpret POCUS with the clinical findings.\n\nFINGER THORACOSTOMY\nA trained clinician with immediately available equipment should perform finger thoracostomy.\nSite: 4th or 5th intercostal space, mid-axillary line, within the triangle of safety.\nEnter over the superior rib edge, bluntly open the pleura and confirm entry with a finger sweep.\nFollow promptly with a chest drain, especially in a spontaneously breathing patient; do not leave an open thoracostomy as definitive treatment.\n\nNEEDLE: FALLBACK IF FINGER THORACOSTOMY WOULD BE DELAYED\nDo not delay decompression while waiting for expertise or equipment. Use an appropriate large-bore decompression catheter at the lateral 4th or 5th intercostal space per local protocol, then proceed to thoracostomy and chest drain.\nReassess immediately; persistent tension requires prompt open decompression by a trained clinician.\n\n[Chest Tube procedure](#/tree/chest-tube)",
    citation: [1, 9, 14],
    next: 'hypotension-disposition',

    summary: "Tension pneumothorax: finger thoracostomy by trained clinician, lateral 4th/5th ICS, then chest drain; needle fallback if delayed",
    safetyLevel: 'critical',
  },

  {
    id: 'shock-pe',
    type: 'info',
    module: 3,
    title: 'Massive Pulmonary Embolism',
    body: '**Massive PE = thrombolysis + anticoagulation.**\n\n**See full [PE Treatment Consult](#/tree/pe-treatment) for complete pathway.**\n\n**Key points for shock from PE:**\n\n**AVOID:**\n• Intubation (positive pressure worsens RV)\n• Aggressive fluid loading (RV already dilated)\n\n**DO:**\n• High-flow O2 (pulmonary vasodilator)\n• [Norepinephrine](#/drug/norepinephrine/pe) for BP support\n• Activate PERT (Class 1 recommendation)\n\n**Thrombolysis:**\n• [Alteplase](#/drug/alteplase/pulmonary) 100 mg IV over 2h (standard)\n• 50 mg bolus for cardiac arrest\n• UFH without bolus if lysis imminent\n\n**If thrombolysis contraindicated:**\n• Mechanical thrombectomy (catheter option that avoids lytic; PEERLESS compared it with CDT in intermediate-risk PE only, with no mortality difference)\n• VA-ECMO as bridge\n• Surgical embolectomy',
    citation: [1, 11],
    next: 'hypotension-disposition',

    summary: 'AVOID intubation + fluids; norepinephrine + high-flow O2; alteplase 100mg or 50mg if arrest; activate PERT',
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 4: FLUID RESPONSIVENESS
  // =====================================================================

  {
    id: 'hypotension-fluid-responsiveness',
    type: 'info',
    module: 4,
    title: 'Fluid Responsiveness Assessment',
    body: '**Fluid responsiveness ≠ fluid need.** Just because stroke volume will increase doesn\'t mean fluids are indicated.\n\n**Passive Leg Raise (PLR) — Most Reliable:**\n• 45° head-up → lower torso to flat + raise legs 45°\n• **>10-15% increase in VTI/CO = fluid responder**\n• Sensitivity 89%, Specificity 91%\n• Works in spontaneous breathing and arrhythmias\n\n**IVC Assessment:**\n• IVC <2 cm + >50% collapse → likely fluid responsive\n• IVC >2 cm + <50% collapse → likely fluid-full\n• **Caveat:** Pooled sens/spec only 71%/75%\n\n**VTI (Velocity-Time Integral):**\n• VTI <18 cm suggests low stroke volume\n• Measure at LVOT, calculate change with PLR\n\n**KEY:** After initial resuscitation, use clinical endpoints (UOP, CRT, lactate) rather than chasing normal IVC/VTI.',
    citation: [4, 12],
    calculatorLinks: [
      { id: 'vti-calculator', label: 'VTI Calculator' },
    ],
    next: 'hypotension-vasopressors',

    summary: 'PLR best (>10-15% VTI increase = responder); IVC collapsibility limited accuracy; fluid responsiveness ≠ need',
  },

  // =====================================================================
  // MODULE 5: VASOPRESSOR SELECTION
  // =====================================================================

  {
    id: 'hypotension-vasopressors',
    type: 'info',
    module: 5,
    title: 'Vasopressor Selection',
    body: '**First-line: [Norepinephrine](#/drug/norepinephrine/shock)**\n• Start: 0.01-0.05 mcg/kg/min\n• Titrate: every 2-5 min to MAP ≥65\n• Max: ~0.5-1 mcg/kg/min (consider adding second agent)\n• **Can start peripherally** — do NOT delay for central line\n\n**Second-line options:**\n\n**[Vasopressin](#/drug/vasopressin/shock):**\n• Fixed dose: 0.03-0.04 U/min (no titration)\n• Add when NE >0.25-0.5 mcg/kg/min\n• "Decatecholaminization" strategy\n\n**[Epinephrine](#/drug/epinephrine/shock):**\n• 0.01-0.2 mcg/kg/min\n• Low output + bradycardia\n• Causes tachycardia, lactic acidosis at high doses\n\n**[Phenylephrine](#/drug/phenylephrine/shock):**\n• 0.5-1.4 mcg/kg/min\n• Pure alpha — no inotropy\n• Tachycardia with preserved CO',
    citation: [1, 5, 13],
    calculatorLinks: [
      { id: 'vasopressor-equivalence', label: 'Vasopressor Equivalence' },
    ],
    treatment: {
      firstLine: {
        drug: 'Norepinephrine',
        dose: '0.01-0.5 mcg/kg/min',
        route: 'IV',
        frequency: 'Continuous, titrate q2-5 min',
        duration: 'Until shock resolved',
        notes: 'Can start peripherally. Target MAP ≥65 (or 75-85 if chronic HTN).',
      },
      alternative: {
        drug: 'Vasopressin',
        dose: '0.03-0.04 U/min fixed',
        route: 'IV',
        frequency: 'Continuous (no titration)',
        duration: 'Until shock resolved',
        notes: 'Add when NE >0.25-0.5 mcg/kg/min. Non-catecholamine vasopressor.',
      },
      monitoring: 'MAP q5 min until stable. Lactate q2-4h. UOP ≥0.5 mL/kg/hr. CRT.',
    },
    next: 'hypotension-source-control',

    summary: 'Norepinephrine first-line; add vasopressin at high NE doses; can start peripherally; target MAP ≥65',
  },

  // =====================================================================
  // MODULE 6: SOURCE CONTROL & DISPOSITION
  // =====================================================================

  {
    id: 'hypotension-source-control',
    type: 'info',
    module: 6,
    title: 'Source Control',
    body: '**Source control as early as possible, ideally within 6 hours of diagnosis, is critical for septic shock.**\n\n**Source control priorities:**\n• **Drainage:** abscess (percutaneous or surgical), empyema, biliary\n• **Debridement:** necrotizing fasciitis, gas gangrene\n• **Device removal:** infected lines, hardware, grafts\n• **Definitive surgery:** perforated viscus, bowel ischemia\n\n**Percutaneous drainage preferred when feasible** — lower morbidity than surgery.\n\n**Imaging for source:**\n• CT abdomen/pelvis for intra-abdominal\n• CT chest for pulmonary/pleural\n• Echo for endocarditis\n• MRI for epidural abscess, osteomyelitis',
    citation: [5, 6],
    next: 'hypotension-disposition',

    summary: 'Source control ideally within 6 hr: drainage, debridement, device removal, surgery; percutaneous preferred when possible',
  },

  {
    id: 'hypotension-disposition',
    type: 'question',
    module: 6,
    title: 'Disposition',
    body: 'Final disposition based on shock etiology and treatment response.',
    citation: [1],
    options: [
      {
        label: 'ICU Admission',
        description: 'Vasopressor-dependent, ongoing resuscitation, mechanical ventilation',
        next: 'hypotension-dispo-icu',
        urgency: 'critical',
      },
      {
        label: 'Operating Room',
        description: 'Surgical emergency (hemorrhage, perforation, necrotizing infection)',
        next: 'hypotension-dispo-or',
        urgency: 'critical',
      },
      {
        label: 'Cath Lab / IR',
        description: 'STEMI, massive PE, hemorrhage requiring embolization',
        next: 'hypotension-dispo-cath',
        urgency: 'critical',
      },
    ],

    summary: 'Shock patients require ICU; OR for surgical emergencies; cath lab for STEMI/PE/hemorrhage',
  },

  {
    id: 'hypotension-dispo-icu',
    type: 'result',
    module: 6,
    title: 'ICU Admission',
    body: '**All patients with shock require ICU admission.**\n\n**ICU requirements:**\n• Continuous hemodynamic monitoring\n• Central venous access (if not already)\n• Arterial line for continuous BP\n• Ventilator management if intubated\n• Vasopressor titration\n• Serial lactate monitoring\n• Source control coordination\n\n**Targets:**\n• MAP ≥65 mmHg (higher if chronic HTN)\n• UOP ≥0.5 mL/kg/hr\n• Lactate clearance ≥10% every 2-4h\n• CRT <2 seconds\n• Mental status improvement',
    recommendation: 'Admit to ICU. Central line and arterial line. Vasopressor titration. Serial lactate. Source control ideally within 6 hours.',
    citation: [1, 5, 6],
  },

  {
    id: 'hypotension-dispo-or',
    type: 'result',
    module: 6,
    title: 'Emergent Operating Room',
    body: '**Surgical emergencies in shock:**\n• Hemorrhagic shock requiring damage control surgery\n• Perforated viscus with peritonitis\n• Necrotizing fasciitis\n• Bowel ischemia/necrosis\n• Ruptured AAA\n• Ruptured ectopic pregnancy\n\n**Pre-operative optimization:**\n• Massive transfusion protocol if hemorrhagic\n• Broad-spectrum antibiotics\n• Vasopressors to maintain perfusion\n• Permissive hypotension if hemorrhagic (until surgical control)\n\n**Communication:**\n• Direct handoff to anesthesia and surgery\n• Blood products to OR\n• Family update',
    recommendation: 'Emergent OR. MTP if hemorrhagic. Maintain BP with pressors during transport. Direct handoff to surgical team.',
    citation: [1, 9],
  },

  {
    id: 'hypotension-dispo-cath',
    type: 'result',
    module: 6,
    title: 'Cath Lab or IR',
    body: '**Cath lab / IR for:**\n\n**Cardiology:**\n• STEMI with cardiogenic shock → emergent PCI\n• Massive PE → catheter-directed therapy or thrombectomy\n\n**Interventional Radiology:**\n• GI hemorrhage for embolization\n• Pelvic hemorrhage\n• Ruptured hepatic adenoma\n• Abscess drainage\n\n**Transport considerations:**\n• Vasopressors must continue during transport\n• Resuscitation team accompanies patient\n• Blood products available\n• Airway equipment ready',
    recommendation: 'Emergent cath lab or IR. Continue vasopressors during transport. Resuscitation team accompanies. Blood products available.',
    citation: [1, 8],
  },

];

export const HYPOTENSION_WORKUP_MODULE_LABELS = [
  'Initial Assessment',
  'POCUS Protocol',
  'Shock Classification',
  'Fluid Responsiveness',
  'Vasopressor Selection',
  'Source Control & Disposition',
];

export const HYPOTENSION_WORKUP_CRITICAL_ACTIONS = [
  { text: 'Each hour at MAP <65 increases mortality by ~5%', nodeId: 'hypotension-start' },
  { text: 'RUSH exam in 2-5 minutes: Heart, IVC, FAST, Aorta, Pneumothorax', nodeId: 'hypotension-pocus' },
  { text: 'Sepsis Hour-1 bundle: lactate, cultures, antibiotics, 30 mL/kg crystalloid, vasopressors', nodeId: 'shock-septic' },
  { text: 'Norepinephrine is the first-line vasopressor for septic and most undifferentiated shock (can start peripherally). Exceptions: anaphylaxis = IM epinephrine first; hemorrhagic = blood products and source control', nodeId: 'hypotension-vasopressors' },
  { text: 'PLR with >10-15% VTI increase predicts fluid responsiveness (sens 89%, spec 91%)', nodeId: 'hypotension-fluid-responsiveness' },
  { text: 'Suspected tension PTX: finger thoracostomy, 4th/5th ICS mid-axillary line, by trained clinician; needle fallback if delayed', nodeId: 'shock-tension-ptx' },
  { text: 'Adrenal crisis: hydrocortisone 100 mg IV if refractory shock + steroid history', nodeId: 'shock-adrenal' },
  { text: 'Source control ideally within 6 hours of diagnosis is critical for septic shock', nodeId: 'hypotension-source-control' },
];

export const HYPOTENSION_WORKUP_CITATIONS: Citation[] = [
  { num: 1, text: 'Richards JB, Wilcox SR. Diagnosis and Management of Shock in the Emergency Department. Emerg Med Pract. 2014;16(3):1-22.' },
  { num: 2, text: 'Holler JG, Jensen HK, Henriksen DP, et al. Shock Index as a Predictor of Mortality in the Emergency Department. Ann Emerg Med. 2016;68(4):S15.' },
  { num: 3, text: 'Perera P, Mailhot T, Riley D, Mandavia D. The RUSH Exam: Rapid Ultrasound in Shock. Emerg Med Clin North Am. 2010;28(1):29-56.' },
  { num: 4, text: 'Monnet X, Marik P, Teboul JL. Passive leg raising for predicting fluid responsiveness: a systematic review and meta-analysis. Intensive Care Med. 2016;42(12):1935-1947.' },
  { num: 5, text: 'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: International Guidelines 2021. Crit Care Med. 2021;49(11):e1063-e1143.' },
  { num: 6, text: 'Prescott HC, Antonelli M, Alhazzani W, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026. Crit Care Med. 2026;54(4):725-812.' },
  { num: 7, text: 'Rushworth RL, Torpy DJ, Falhammar H. Adrenal Crisis. N Engl J Med. 2019;381(9):852-861.' },
  { num: 8, text: 'van Diepen S, Katz JN, Albert NM, et al. Contemporary Management of Cardiogenic Shock. Circulation. 2017;136(16):e265-e298.' },
  { num: 9, text: 'ATLS Subcommittee. Advanced Trauma Life Support (ATLS). 10th ed. American College of Surgeons; 2018.' },
  { num: 10, text: 'Schulz-Menger J, et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. Eur Heart J. 2025;46(40):3952-4041. doi:10.1093/eurheartj/ehaf192' },
  { num: 11, text: 'Creager MA, et al. 2026 AHA/ACC/ACCP/ACEP/CHEST/SCAI/SHM/SIR/SVM/SVN Guideline for the Evaluation and Management of Acute Pulmonary Embolism in Adults. Circulation. 2026;153(12):e977-e1051.' },
  { num: 12, text: 'Monnet X, Marik PE, Teboul JL. Prediction of Fluid Responsiveness. Crit Care Med. 2016;44(5):994-1002.' },
  { num: 13, text: 'Scheeren TWL, Bakker J, Kaufmann T, et al. Current Thinking About Norepinephrine in Septic Shock. J Crit Care. 2021;66:153-157.' },
  { num: 14, text: "NICE NG39. Major trauma: assessment and initial management. Recommendations 1.3.4–1.3.6 and 1.4.1–1.4.2. https://www.nice.org.uk/guidance/ng39/chapter/recommendations ; Merck Manual Professional. Tension Pneumothorax. Updated October 2026. https://www.merckmanuals.com/professional/injuries-poisoning/thoracic-trauma/tension-pneumothorax" },
];
