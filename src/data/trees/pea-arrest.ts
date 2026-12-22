// MedKitt — PEA Arrest
// PEA Recognition + POCUS → No Cardiac Activity → QRS Width Analysis → Treatable Causes → CPR & Medications → ROSC / TOR
// EMCrit IBCC, AHA 2025 Part 9 ALS, PARAMEDIC-2 (NEJM 2018), RUSH Exam. 6 modules, ~22 nodes.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const PEA_ARREST_CRITICAL_ACTIONS = [
  { text: 'POCUS at first pulse check — cardiac activity present?', nodeId: 'pea-pocus' },
  { text: 'Wide complex PEA → NaHCO₃ 1-2 mEq/kg IV push immediately', nodeId: 'pea-wide' },
  { text: 'Suspected tension PTX in arrest → finger thoracostomy, 4th/5th ICS mid-axillary line, by trained clinician; needle fallback if delayed', nodeId: 'pea-tension' },
  { text: 'Pericardial effusion + RV collapse → emergent pericardiocentesis', nodeId: 'pea-tamponade' },
  { text: 'RV dilation + McConnell sign → tPA 50mg IV push', nodeId: 'pea-massive-pe' },
  { text: 'Collapsed IVC → 1-2L rapid IV bolus', nodeId: 'pea-hypovolemia' },
  { text: 'True PEA (PRES): Epi 1mg IV/IO q3-5 min, give EARLY (PEA is non-shockable → epi ASAP, AHA 2025 COR 2a). No formal dose cap, but higher cumulative doses linked to worse neuro outcomes — do not prolong futile resus. In pseudo-PEA (PREM) do NOT give 1mg epi - use titratable vasopressors (norepi, push-dose epi 5-20 mcg, vasopressin)', nodeId: 'pea-epi' },
  { text: 'No cardiac activity on POCUS after adequate resus = poor prognostic sign, never the sole reason to stop CPR (AHA 2025 COR 2b; RCUK 2025)', nodeId: 'pea-no-activity' },
];

export const PEA_ARREST_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: PEA RECOGNITION + POCUS
  // =====================================================================

  {
    id: 'pea-start',
    type: 'info',
    module: 1,
    title: 'PEA Arrest: Recognition',
    body: '[PEA Arrest Steps Summary](#/info/pea-steps-summary)\n\n**Pulseless Electrical Activity (PEA):** organized rhythm on the monitor with NO palpable pulse.\n\nPEA is NOT a single diagnosis — it is a presentation with a treatable cause.\n\n**Immediate actions:**\n• Begin high-quality CPR\n• Attach ETCO₂ immediately — target at least 10 mmHg, ideally 20 or higher\n• POCUS at first pulse check\n• Obtain IV/IO access\n• Identify and treat reversible causes',
    images: [
      { src: 'images/pea-arrest/pea-ecg.svg', alt: 'ECG rhythm strip showing organized QRS complexes with a flat arterial line, no palpable pulse (PEA)', caption: 'PEA rhythm — organized QRS complexes without a perfusing pulse. NOT shockable. Focus on CPR + identifying reversible causes (H\'s and T\'s). Original diagram, myMedKitt.' },
    ],
    citation: [1, 2, 5],
    next: 'pea-pocus',

    summary: 'Organized rhythm with no pulse; begin CPR, attach ETCO2, POCUS at first pulse check, identify reversible causes',
  },

  {
    id: 'pea-pocus',
    type: 'info',
    module: 1,
    title: 'RUSH Exam During Pulse Check',
    body: '[RUSH Exam in Arrest](#/info/pea-rush-protocol)\n\n**Perform RUSH exam during pulse check (<10 sec):**\n\n**Pump** (cardiac):\n• Cardiac activity present?\n• RV dilation (RV > LV)?\n• Pericardial effusion with RV diastolic collapse?\n\n**Lungs:**\n• Absent lung sliding → tension pneumothorax?\n\n**Tank** (volume):\n• IVC collapsed → hypovolemia?\n• IVC plethoric → obstructive cause?\n\n**Pipes:**\n• Abdominal aorta → AAA?\n\nPOCUS findings direct specific treatment — do not delay CPR for prolonged imaging.',
    citation: [3, 6, 11],
    next: 'pea-activity',

    summary: 'RUSH exam at pulse check: pump (cardiac motion, RV dilation, effusion), lungs (sliding), tank (IVC), pipes (aorta)',
  },

  {
    id: 'pea-activity',
    type: 'question',
    module: 1,
    title: 'Cardiac Activity on POCUS?',
    body: '**POCUS pulse check** at femoral or carotid artery (<5 sec) is more accurate than manual palpation for detecting a pulse.\n\nSimultaneously assess cardiac contractility on bedside echo.\n\n**PREM** = Pulseless Rhythm with Echocardiographic **Motion** (pseudo-PEA)\n**PRES** = Pulseless Rhythm with Echocardiographic **Standstill** (true PEA)',
    citation: [3, 4, 12, 13],
    options: [
      {
        label: 'PREM — cardiac motion present',
        description: 'Wall motion visible: pseudo-PEA / profound shock',
        next: 'pea-pseudopea',
      },
      {
        label: 'PRES — cardiac standstill',
        description: 'No wall motion: true PEA',
        next: 'pea-no-activity',
        urgency: 'critical',
      },
    ],

    summary: 'PREM (motion present) = pseudo-PEA/profound shock; PRES (standstill) = true PEA with poor prognosis',
  },

  // =====================================================================
  // MODULE 2: PREM (PSEUDO-PEA) vs PRES (TRUE PEA)
  // =====================================================================

  {
    id: 'pea-pseudopea',
    type: 'question',
    module: 2,
    title: 'PREM: Pseudo-PEA Assessment',
    body: '**PREM (cardiac motion present) = pseudo-PEA = profound shock state, NOT cardiac arrest.**\n\n**Weingart Chain of Survival — where is this patient?**\n1. Rhythm capable of perfusion? ✓ (organized rhythm)\n2. Rhythm causing cardiac contraction? ✓ (POCUS shows motion)\n3. Contraction generating a pulse? → **Assess now**\n4. Pulse generating sufficient BP to perfuse organs?\n\n**4 tools to assess for perfusion:**\n• **POCUS pulse** — femoral/carotid pulsation visible?\n• **Arterial line** — DBP >30-40 mmHg?\n• **SpO₂ waveform** — persistent plethysmographic waveform?\n• **ETCO₂** — persistent elevation >30-40 mmHg?\n\nAny sign of perfusion suggests pseudo-PEA → treat as **shock**, not arrest. Do not stop compressions on the ETCO₂ number alone; confirm at the rhythm and pulse check.',
    citation: [12, 13, 14],
    options: [
      {
        label: 'Signs of perfusion present',
        description: 'POCUS pulse, SpO₂ waveform, or art line DBP >30. ETCO₂ >30 supports it but is not enough alone',
        next: 'pea-shock-mgmt',
      },
      {
        label: 'No signs of perfusion despite motion',
        description: 'Cardiac activity but no evidence of output',
        next: 'pea-qrs-width',
        urgency: 'urgent',
      },
    ],

    summary: 'Check perfusion: POCUS pulse, arterial line, SpO2 waveform. ETCO2 >30-40 is not enough alone',
  },

  {
    id: 'pea-shock-mgmt',
    type: 'info',
    module: 2,
    title: 'Pseudo-PEA: Treat as Profound Shock',
    body: '**Stop chest compressions** — this patient has cardiac output. CPR during contractility may actually impair output.\n\n**Vasopressor strategy (choose one):**\n• [Norepinephrine](#/drug/norepinephrine/post-rosc) 10-50 mcg/min IV infusion — **first choice** if drip ready\n• **Push-dose epinephrine:** 5-20 mcg IV q1-5 min (10 mcg/mL dilution) — bridge while starting drip\n• [Vasopressin](#/drug/vasopressin/post-rosc) 0.03 units/min IV infusion (label range 0.01-0.07 units/min; no bolus dose is labeled) — adjunct to norepinephrine\n\n**⚠️ Do NOT give full-dose epi 1mg** — beta-adrenergic effects (tachycardia, increased O₂ demand) may be harmful in pseudo-PEA.\n\n**Simultaneously:**\n• **Volume** — wide-open IV fluids\n• Correct hypoxemia\n• Search for cause: POCUS (cardiac, lung, abdomen), ECG, blood gas electrolytes, EMS/collateral history\n• Target MAP ≥60 mmHg\n\n**If patient deteriorates to pulseless with no perfusion signs → resume CPR and standard ACLS.**',
    citation: [12, 13, 14],
    next: 'pea-qrs-width',

    summary: 'Stop CPR if perfusion present; norepinephrine or push-dose epi 5-20 mcg; do NOT give full-dose 1mg epi in pseudo-PEA',
    safetyLevel: 'critical',
  },

  {
    id: 'pea-no-activity',
    type: 'info',
    module: 2,
    title: 'PRES: True PEA — Cardiac Standstill',
    body: '**PRES (Pulseless Rhythm with Echocardiographic Standstill) = true PEA.**\n\nNo visible wall motion despite organized electrical activity — very poor prognosis.\n\n**Check for fine VF:**\n• Increase gain settings on monitor\n• Confirm lead placement\n• If fine VF identified → defibrillate\n\n**Rule out agonal rhythm** — wide, slow complexes with no mechanical activity is near-terminal.\n\n**Prolonged PRES** after adequate resuscitation is the strongest futility signal (EMCrit).\n\n**Continue:**\n• High-quality CPR\n• [Epinephrine](#/drug/epinephrine/cardiac arrest) 1mg IV/IO q3-5 min (standard ACLS — true PEA)\n• Aggressively search for reversible causes\n• Reassess for development of PREM (cardiac motion) each cycle\n\n[TOR Rules](#/info/ca-tor-rules)',
    citation: [1, 4, 8],
    next: 'pea-cpr',

    summary: 'No wall motion = very poor prognosis; check for fine VF; epi 1mg IV q3-5min; prolonged PRES is strongest futility signal',
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 3: WIDE VS. NARROW COMPLEX PEA
  // =====================================================================

  {
    id: 'pea-qrs-width',
    type: 'question',
    module: 3,
    title: 'QRS Width on Monitor?',
    body: 'QRS duration guides differential diagnosis and empiric treatment in PEA arrest.\n\n**Caveat:** Bergman 2016 challenged this approach in a small study (n=51). QRS width is an imperfect discriminator — use it as a **memory aid and first-move guide**, not a definitive diagnostic tool. Always integrate with POCUS findings and clinical context.\n\n[Wide vs. Narrow PEA](#/info/pea-wide-narrow)',
    citation: [1, 2, 15],
    options: [
      {
        label: 'Wide (>120ms)',
        description: 'Broad QRS complexes — sodium channel blockade pattern',
        next: 'pea-wide',
        urgency: 'critical',
      },
      {
        label: 'Narrow (≤120ms)',
        description: 'Normal or narrow QRS — obstructive or hypovolemic',
        next: 'pea-narrow',
        urgency: 'urgent',
      },
    ],

    summary: 'Wide QRS: think sodium channel blockade (hyperK, TCA); narrow QRS: think mechanical/RV problem (tamponade, tension PTX, PE)',
  },

  {
    id: 'pea-wide',
    type: 'info',
    module: 3,
    title: 'Wide Complex PEA',
    body: '**Wide complex PEA — think sodium channel blockade.**\n\n**Common causes:**\n• Hyperkalemia (peaked T waves, sine wave)\n• TCA overdose\n• Sodium channel blocker toxicity (flecainide, procainamide)\n• Severe metabolic acidosis\n• Hypermagnesemia\n\n**Empiric treatment — give immediately:**\n• NaHCO₃ 1-2 mEq/kg IV push\n• [Calcium Chloride](#/drug/calcium-chloride/hyperkalemia) 1 g IV (preferred in arrest, even peripherally) or [Calcium Gluconate](#/drug/calcium-gluconate/hyperkalemia) 3 g IV (equivalent to 1 g calcium chloride)\n• [Lipid Emulsion](#/drug/lipid-emulsion/tca toxicity) if TCA or lipophilic drug suspected\n\n[Wide vs. Narrow PEA](#/info/pea-wide-narrow)',
    citation: [1, 2, 10],
    calculatorLinks: [{ id: 'weight-dose', label: 'Weight-Based Calculator' }],
    next: 'pea-causes-wide',
    images: [{ src: 'images/cardiac-arrest/wide-pea-ecg.png', alt: 'Wide complex PEA ECG', caption: 'Wide QRS >120ms — sodium channel blockade pattern' }],

    summary: 'Empiric NaHCO3 1-2 mEq/kg IV push + calcium chloride 1 g IV (or calcium gluconate 3 g IV) immediately; lipid emulsion if TCA suspected',
    safetyLevel: 'critical',
  },

  {
    id: 'pea-narrow',
    type: 'info',
    module: 3,
    title: 'Narrow Complex PEA',
    body: '**Narrow complex PEA — think mechanical / RV problem (pseudo-PEA).**\n\nNarrow QRS = myocardium is electrically intact. The problem is mechanical obstruction to RV inflow or outflow.\n\n**Common causes:**\n• Cardiac tamponade\n• Tension pneumothorax\n• Mechanical hyperinflation / auto-PEEP\n• Massive pulmonary embolism\n• Profound hypovolemia\n\n**First-line treatment: wide-open IV fluids** — narrow-complex PEA is frequently fluid-responsive.\n\nPOCUS findings direct cause-specific intervention.\n\n**Note:** Calcium and bicarb are unlikely to help in narrow-complex PEA — save for wide QRS.\n\n[Wide vs. Narrow PEA](#/info/pea-wide-narrow)',
    citation: [1, 2, 11],
    next: 'pea-causes-narrow',

    summary: 'Myocardium electrically intact; mechanical obstruction to RV; first-line: wide-open IV fluids; calcium/bicarb unlikely to help',
  },

  // =====================================================================
  // MODULE 4: TREATABLE CAUSES — POCUS-GUIDED
  // =====================================================================

  {
    id: 'pea-causes-wide',
    type: 'question',
    module: 4,
    title: 'Reversible Cause Identified?',
    body: 'Which reversible cause of wide complex PEA is most likely?',
    citation: [1, 10],
    options: [
      {
        label: 'Hyperkalemia (peaked T, wide QRS)',
        description: 'Renal failure, rhabdomyolysis, crush injury',
        next: 'pea-hyperK',
        urgency: 'critical',
      },
      {
        label: 'TCA / Sodium channel blocker',
        description: 'Drug overdose with QRS widening',
        next: 'pea-tca',
        urgency: 'critical',
      },
      {
        label: 'Severe acidosis',
        description: 'DKA, sepsis, toxic ingestion',
        next: 'pea-acidosis',
      },
      {
        label: 'No clear cause — continue resuscitation',
        description: 'Empiric NaHCO₃ + calcium already given',
        next: 'pea-cpr',
      },
    ],

    summary: 'Identify hyperkalemia, TCA/Na channel blocker toxicity, or severe acidosis as reversible cause of wide complex PEA',
  },

  {
    id: 'pea-hyperK',
    type: 'info',
    module: 4,
    title: 'Hyperkalemia in Arrest',
    body: '**Hyperkalemia — membrane stabilization + potassium shifting:**\n\n**1. Calcium (membrane stabilizer):**\n• [Calcium Chloride](#/drug/calcium-chloride/hyperkalemia) 1 g IV (preferred in arrest, even peripherally)\n• [Calcium Gluconate](#/drug/calcium-gluconate/hyperkalemia) 3 g IV (equivalent to 1 g calcium chloride; safer in peripheral lines outside arrest)\n\n**2. Insulin + Dextrose (shift K⁺ intracellular):**\n• Regular insulin IV — dose by hypoglycemia risk\n  - **5 units** (or 0.1 units/kg, max 10) — eGFR <60, dialysis-dependent, pre-treatment glucose <150 mg/dL, weight <60 kg, or no diabetes\n  - **10 units** — normal renal function AND adequate glucose\n• D50 50 mL (25 g dextrose) IV with the insulin unless glucose >250 mg/dL\n• Check glucose at 30, 60, 120 and 240 min after the dose\n\n**3. Albuterol (shift K⁺):**\n• 10-20 mg nebulized (continuous)\n\n**4. NaHCO₃ (if acidotic):**\n• 50-100 mEq IV\n\n**Continue high-quality CPR throughout.**',
    citation: [5, 10],
    next: 'pea-cpr',

    summary: 'Calcium for membrane stabilization, then insulin+D50 and albuterol for K shift, NaHCO3 if acidotic',
    safetyLevel: 'critical',
  },

  {
    id: 'pea-tca',
    type: 'info',
    module: 4,
    title: 'TCA / Na Channel Blocker Toxicity',
    body: '**TCA/Na channel blocker toxicity in arrest:**\n\n**1. Sodium Bicarbonate:**\n• [Sodium Bicarbonate](#/drug/sodium-bicarbonate/tca toxicity) 1-2 mEq/kg IV push\n• Target pH 7.45-7.55\n• Repeat q5 min if QRS still wide\n\n**2. Lipid Emulsion (if refractory):**\n• [Lipid Emulsion](#/drug/lipid-emulsion/tca toxicity) 20% 1.5 mL/kg IV bolus\n• Follow with 0.25 mL/kg/min infusion\n\n**Do NOT use:**\n• Class IA/IC antiarrhythmics\n• Physostigmine in arrest\n\n**Continue CPR — prolonged resuscitation may be successful** in toxicologic arrests.',
    citation: [1, 5],
    calculatorLinks: [{ id: 'weight-dose', label: 'Weight-Based Calculator' }],
    next: 'pea-cpr',

    summary: 'NaHCO3 1-2 mEq/kg IV push, target pH 7.45-7.55; lipid emulsion 20% if refractory; prolonged resus may succeed in tox',
    safetyLevel: 'critical',
  },

  {
    id: 'pea-acidosis',
    type: 'info',
    module: 4,
    title: 'Severe Metabolic Acidosis',
    body: '**Severe metabolic acidosis in arrest:**\n\n**Treatment:**\n• NaHCO₃ 1 mEq/kg IV push\n• Address underlying cause (DKA, sepsis, toxic ingestion)\n• Ensure adequate ventilation — respiratory compensation is critical\n\n**Common causes:**\n• DKA / metabolic emergency\n• Lactic acidosis (sepsis, shock)\n• Toxic alcohol ingestion (methanol, ethylene glycol)\n• Salicylate toxicity\n\n**Note:** NaHCO₃ in arrest is most beneficial when acidosis or hyperkalemia is the likely cause.',
    citation: [5, 9],
    next: 'pea-cpr',

    summary: 'NaHCO3 1 mEq/kg IV push; address underlying cause (DKA, sepsis, toxic alcohol); ensure adequate ventilation',
  },

  {
    id: 'pea-causes-narrow',
    type: 'question',
    module: 4,
    title: 'POCUS Finding?',
    body: 'Which POCUS finding best matches the clinical picture?',
    citation: [3, 4, 11],
    options: [
      {
        label: 'Pericardial effusion + RV collapse',
        description: 'Cardiac tamponade',
        next: 'pea-tamponade',
        urgency: 'critical',
      },
      {
        label: 'Absent lung sliding',
        description: 'Tension pneumothorax',
        next: 'pea-tension',
        urgency: 'critical',
      },
      {
        label: 'RV dilation (RV > LV)',
        description: 'Massive pulmonary embolism',
        next: 'pea-massive-pe',
        urgency: 'critical',
      },
      {
        label: 'Collapsed IVC',
        description: 'Hypovolemia — hemorrhagic or distributive',
        next: 'pea-hypovolemia',
        urgency: 'urgent',
      },
      {
        label: 'Ventilated patient — hyperexpanded chest',
        description: 'Mechanical hyperinflation / auto-PEEP',
        next: 'pea-autopeep',
        urgency: 'urgent',
      },
      {
        label: 'No specific finding',
        description: 'Continue resuscitation, reassess next cycle',
        next: 'pea-cpr',
      },
    ],

    summary: 'POCUS-guided: tamponade, tension PTX, massive PE, hypovolemia, or auto-PEEP — each has specific intervention',
  },

  {
    id: 'pea-autopeep',
    type: 'info',
    module: 4,
    title: 'Mechanical Hyperinflation / Auto-PEEP',
    body: "**Mechanical hyperinflation (auto-PEEP) — RV inflow obstruction from air trapping.**\n\n**Clues:**\n• Ventilated patient (especially asthma, COPD)\n• Hyperexpanded chest, bilateral air entry\n• Progressive hypotension preceding arrest\n• Absent lung sliding may be BILATERAL (distinguish from tension PTX)\n\n**Immediate treatment:**\n• **Disconnect ventilator** — allow passive exhalation for 10-15 seconds\n• Manually compress chest to assist exhalation\n• Reduce respiratory rate and tidal volume\n• Increase expiratory time (I:E ratio 1:4 or 1:5)\n\n**If no improvement:**\n• If tension PTX is suspected, decompress immediately: finger thoracostomy by a trained clinician, or needle if open decompression would be delayed\n• Reduce PEEP to zero temporarily\n\n**Key concept:** External cardiac compression may worsen auto-PEEP — cannot compress a hyperinflated chest effectively. Fixing the ventilator problem may restore circulation.",
    citation: [2, 5],
    next: 'pea-cpr',

    summary: "Disconnect ventilator to relieve auto-PEEP; reduce RR and TV; if tension PTX is suspected, decompress without imaging delay",
  },

  {
    id: 'pea-tamponade',
    type: 'info',
    module: 4,
    title: 'Cardiac Tamponade',
    body: '**Tamponade: pericardial effusion + RV diastolic collapse → emergent pericardiocentesis.**\n\n**Procedure:**\n• Subxiphoid approach preferred in arrest\n• Ultrasound-guided if possible\n• Even small volume aspiration (20-30 mL) can restore cardiac output\n\n**Technique:**\n• 18g spinal needle or angiocath\n• Aim toward left shoulder\n• Aspirate while advancing under real-time POCUS guidance\n\n**Post-procedure:**\n• Leave catheter for continued drainage if needed\n• Cardiothoracic surgery consult\n\n**Do NOT delay** for formal echo or OR — this is a bedside procedure in arrest.',
    citation: [4, 5, 11],
    next: 'pea-cpr',

    summary: 'Emergent pericardiocentesis subxiphoid; even 20-30 mL aspiration can restore cardiac output; do not delay for formal echo',
    safetyLevel: 'critical',
  },

  {
    id: 'pea-tension',
    type: 'info',
    module: 4,
    title: 'Tension Pneumothorax',
    body: "Suspected tension pneumothorax with hemodynamic instability, severe respiratory compromise or arrest requires immediate decompression.\nDo NOT wait for CXR or CT. Do not delay decompression for intubation; manage airway and circulation in parallel.\nAbsent lung sliding alone is not diagnostic of tension pneumothorax; interpret POCUS with the clinical findings.\n\nFINGER THORACOSTOMY\nA trained clinician with immediately available equipment should perform finger thoracostomy.\nSite: 4th or 5th intercostal space, mid-axillary line, within the triangle of safety.\nEnter over the superior rib edge, bluntly open the pleura and confirm entry with a finger sweep.\nFollow promptly with a chest drain, especially in a spontaneously breathing patient; do not leave an open thoracostomy as definitive treatment.\n\nNEEDLE: FALLBACK IF FINGER THORACOSTOMY WOULD BE DELAYED\nDo not delay decompression while waiting for expertise or equipment. Use an appropriate large-bore decompression catheter at the lateral 4th or 5th intercostal space per local protocol, then proceed to thoracostomy and chest drain.\nReassess immediately; persistent tension requires prompt open decompression by a trained clinician.\n\n[Chest Tube procedure](#/tree/chest-tube)\n\nIn traumatic arrest with suspected chest injury, perform bilateral finger thoracostomies promptly with a trained team. [7]",
    citation: [5, 7, 17],
    next: 'pea-cpr',

    summary: "Tension pneumothorax: finger thoracostomy by trained clinician, lateral 4th/5th ICS, then chest drain; needle fallback if delayed",
    safetyLevel: 'critical',
  },

  {
    id: 'pea-massive-pe',
    type: 'info',
    module: 4,
    title: 'Massive Pulmonary Embolism',
    body: '**Massive PE: RV dilation + McConnell sign → thrombolytics in arrest.**\n\n**Treatment:**\n• [Alteplase](#/drug/alteplase/massive pe) 50 mg IV push (half systemic dose)\n• Continue CPR for **60-90 minutes** after lytic administration — do not stop early\n• Heparin bolus after alteplase if ROSC achieved\n\n**Alternative:**\n• Consider ECPR (extracorporeal CPR) if available and appropriate\n\n**Key points:**\n• McConnell sign = RV free wall akinesis with apical sparing\n• Thrombolytics in arrest are NOT contraindicated by CPR\n• Prolonged resuscitation justified after lytic therapy\n\n[PE Treatment](#/tree/pe-treatment)',
    citation: [5, 7, 9],
    next: 'pea-cpr',

    summary: 'Alteplase 50 mg IV push; continue CPR 60-90 min after lytic; thrombolytics NOT contraindicated by CPR',
    safetyLevel: 'critical',
  },

  {
    id: 'pea-hypovolemia',
    type: 'info',
    module: 4,
    title: 'Hypovolemia',
    body: '**Hypovolemia: collapsed IVC → rapid volume resuscitation.**\n\n**Immediate actions:**\n• Rapid 1-2L crystalloid IV bolus\n• IO access if IV access delayed\n• Identify and address bleeding source\n\n**If hemorrhagic:**\n• Activate massive transfusion protocol\n• Permissive hypotension target (SBP 80-90) once ROSC\n• TXA 1g IV if within 3 hours of injury\n\n**If non-hemorrhagic:**\n• Sepsis → broad-spectrum antibiotics\n• Anaphylaxis → [Epinephrine](#/drug/epinephrine/cardiac arrest) 1 mg IV/IO every 3-5 min per ACLS + rapid IV crystalloid (IM/autoinjector anaphylaxis dosing is not adequate in arrest)\n• Adrenal crisis → hydrocortisone 100 mg IV',
    citation: [5, 7],
    next: 'pea-cpr',

    summary: 'Rapid 1-2L crystalloid; if hemorrhagic: MTP + TXA; if sepsis: broad-spectrum abx; if anaphylaxis: IM epinephrine',
  },

  // =====================================================================
  // MODULE 5: CPR CYCLE + MEDICATIONS
  // =====================================================================

  {
    id: 'pea-cpr',
    type: 'info',
    module: 5,
    title: 'CPR Quality & Monitoring',
    body: '**CPR quality metrics:**\n• Rate 100-120/min, depth 2-2.4 inches\n• Full chest recoil between compressions\n• Minimize interruptions (<10 sec for pulse/rhythm checks)\n• Rotate compressor every 2 minutes\n\n**ETCO₂ monitoring:**\n• Target at least 10 mmHg, ideally 20 or higher\n• Intubated, not above 10 mmHg after 20 min of ALS: may be one part of the decision to stop, never the only reason\n• Not intubated: do not use any ETCO₂ cutoff to stop\n• Abrupt, sustained rise (typically 40 mmHg or higher): think ROSC. A rise over 10 may indicate it; no set cutoff. Do not stop compressions early; confirm at the next rhythm and pulse check\n\n**Rhythm check every 2 minutes:**\n• Assess rhythm + POCUS simultaneously\n• If VF/VT develops → defibrillate (PEA can degenerate or convert)',
    citation: [5, 7, 9, 18],
    next: 'pea-epi',

    summary: 'Rate 100-120, depth 2-2.4in; ETCO2 10+, ideally 20+. Never stop on ETCO2 alone. Abrupt sustained rise: think ROSC',
  },

  {
    id: 'pea-epi',
    type: 'info',
    module: 5,
    title: 'Epinephrine in PEA Arrest',
    body: '**[Epinephrine](#/drug/epinephrine/cardiac arrest) 1 mg IV/IO:**\n\n• Give **as soon as feasible** — PEA is non-shockable, so epi early (AHA 2025 Part 9, COR 2a)\n• Repeat every **3-5 minutes** (operationally, every second CPR cycle after the first dose)\n• **No formal cumulative-dose ceiling** in AHA 2025 — but observational data associate higher cumulative doses (esp. in PEA/asystole) with worse neurologically-intact survival. Give early, avoid prolonging futile resuscitation.\n\n**Administration:**\n• IV/IO push followed by 20 mL flush\n• Elevate extremity briefly after push\n\n**⚠️ Epinephrine harm in PEA:**\n• Beta-adrenergic effects (tachycardia, ↑ O₂ demand) may worsen ischemia\n• Higher total epi doses associated with worse neurologically intact survival (observational; PARAMEDIC-2 showed epi ↑ ROSC & 30-day survival but ↑ severe neuro disability — it did NOT set a dose cap)\n• Do NOT use high-dose epi or substitute vasopressin for epi (AHA 2025, COR 3: No Benefit)\n• In **pseudo-PEA (PREM)** — do NOT give 1mg epi. Use titratable vasopressors instead (norepi infusion, push-dose epi 5-20 mcg, or vasopressin)',
    citation: [1, 5, 7, 9, 16],
    next: 'pea-rosc-check',

    summary: 'Epi 1mg IV/IO q3-5min in true PEA, give early (non-shockable); no formal dose cap but higher cumulative dose = worse neuro; pseudo-PEA use titratable vasopressors',
    safetyLevel: 'warning',
  },

  // =====================================================================
  // MODULE 6: ROSC / TOR
  // =====================================================================

  {
    id: 'pea-rosc-check',
    type: 'question',
    module: 6,
    title: 'Rhythm/Pulse Check: ROSC?',
    body: 'At 2-minute rhythm check — is there return of spontaneous circulation?',
    citation: [5, 7],
    options: [
      {
        label: 'ROSC achieved',
        description: 'Palpable pulse, rising ETCO₂, organized rhythm',
        next: 'pea-rosc',
      },
      {
        label: 'No ROSC — continue',
        description: 'No pulse, continue CPR cycles',
        next: 'pea-continue',
        urgency: 'urgent',
      },
      {
        label: 'Consider TOR',
        description: 'Prolonged arrest, no reversible cause, poor prognostic signs',
        next: 'pea-tor',
        urgency: 'critical',
      },
    ],

    summary: 'At 2-minute check: assess for ROSC (pulse, rising ETCO2), continue CPR, or consider termination criteria',
  },

  {
    id: 'pea-rosc',
    type: 'result',
    module: 6,
    title: 'ROSC Achieved',
    body: '**ROSC → immediate post-cardiac arrest care.**\n\n**Priorities:**\n• 12-lead ECG immediately\n• Hemodynamic support — target MAP ≥65 mmHg\n• Avoid hyperoxia — titrate O₂ to SpO₂ 92-96%\n• Avoid hypotension and hyperthermia\n• Identify precipitating cause\n\n[Post-Cardiac Arrest Care](#/tree/post-rosc)',
    citation: [5, 7],
    recommendation: 'Immediate post-ROSC care: 12-lead ECG, hemodynamic support, identify cause.',
  },

  {
    id: 'pea-continue',
    type: 'info',
    module: 6,
    title: 'Continue Resuscitation',
    body: '**Continue CPR cycles.**\n\n**Each cycle — reassess:**\n• Re-evaluate reversible causes (Hs and Ts)\n• Repeat POCUS — has anything changed?\n• Consider whether new information changes management\n• Reassess ETCO₂ trend\n\n**Consider:**\n• Has the rhythm changed? (PEA → VF/VT → defibrillate)\n• New information from labs, history, or imaging?\n• Any untreated reversible cause?',
    citation: [5],
    next: 'pea-activity',

    summary: 'Re-evaluate reversible causes each cycle; repeat POCUS; check for rhythm change to VF/VT (defibrillate if so)',
  },

  {
    id: 'pea-tor',
    type: 'info',
    module: 6,
    title: 'Termination of Resuscitation',
    body: '**Consider TOR when ALL of the following are present:**\n\n• No ROSC after adequate resuscitation\n• No cardiac activity on POCUS (multiple checks)\n• Intubated: ETCO₂ not above 10 mmHg after 20 minutes of ALS (one part of the decision, never the only reason). Not intubated: use no ETCO₂ cutoff\n• No reversible cause identified or all reversible causes treated\n• Out-of-hospital arrest: EMS termination criteria met (supports the call; the rules were validated in the field, not the ED)\n\n**Factors favoring continued resuscitation:**\n• Toxicologic arrest (prolonged resus may succeed)\n• Hypothermia ("not dead until warm and dead")\n• Young patient with potentially reversible cause\n• Post-lytic therapy (continue 60-90 min)\n\n[TOR Rules](#/info/ca-tor-rules)',
    citation: [1, 5, 8, 18],
    next: 'pea-code-called',

    summary: 'TOR: no ROSC, no POCUS activity, no reversible cause. ETCO2 counts only if intubated. Continue for tox, hypothermia, post-lytic',
  },

  {
    id: 'pea-code-called',
    type: 'result',
    module: 6,
    title: 'Code Called',
    body: '**Document resuscitation details:**\n\n• Total arrest time and CPR duration\n• All ETCO₂ values throughout resuscitation\n• POCUS findings (cardiac activity, IVC, lungs)\n• All medications administered with times\n• All interventions (decompression, pericardiocentesis, etc.)\n• Rhythm progression\n• Reason for termination\n\n**Post-arrest:**\n• Family notification and support\n• Debrief with resuscitation team\n• Consider organ donation if appropriate',
    citation: [5, 7],
    recommendation: 'Document all interventions and reasoning for termination decision.',
  },
];

export const PEA_ARREST_MODULE_LABELS = [
  'PEA Recognition',
  'PREM vs PRES',
  'QRS Width Analysis',
  'Treatable Causes',
  'CPR & Medications',
  'ROSC / TOR',
];

export const PEA_ARREST_CITATIONS: Citation[] = [
  { num: 1, text: 'Farkas J. PEA Cardiac Arrest. EMCrit IBCC. https://emcrit.org/ibcc/pea/' },
  { num: 2, text: 'Littmann L et al. A Simplified Teaching Tool for PEA. Med Princ Pract. 2014;23(1):1-6.' },
  { num: 3, text: 'Breitkreutz R et al. Focused Echo in Life Support and Periresuscitation. Resuscitation. 2010;81(11):1431-1433.' },
  { num: 4, text: 'Driver BE et al. Identification of Treatable Causes of Cardiac Arrest by Ultrasound. Resuscitation. 2017;120:116-120.' },
  { num: 5, text: 'AHA Guidelines for CPR and ECC. Part 9: Adult Advanced Life Support. Circulation. 2025.' },
  { num: 6, text: 'Taming the SRU. RUSH Exam in Cardiac Arrest. tamingthesru.com.' },
  { num: 7, text: 'Soar J et al. ERC Guidelines 2021: Advanced Life Support. Resuscitation. 2021;161:115-151.' },
  { num: 8, text: 'First10EM. PEA Cardiac Arrest — What Works? first10em.com.' },
  { num: 9, text: 'Link MS et al. Part 7: Adult Advanced Cardiovascular Life Support. Circulation. 2015.' },
  { num: 10, text: 'Myerburg RJ et al. Electrolyte Derangements in Cardiac Arrest. Circulation. 2018.' },
  { num: 11, text: 'Perera P et al. The RUSH Exam: Rapid Ultrasound in Shock. Emerg Med Clin North Am. 2010;28(1):29-56.' },
  { num: 12, text: 'Helman A, Simard R, Weingart S. PEA Arrest, PseudoPEA and PREM. Emergency Medicine Cases. October 2019. https://emergencymedicinecases.com/pea-arrest-pseudopea-prem' },
  { num: 13, text: 'Paradis NA et al. Aortic pressure during human cardiac arrest: identification of pseudo-electromechanical dissociation. Chest. 1992;101:123-128.' },
  { num: 14, text: 'Weingart S. Pulseless Electrical Activity is Stupid. EMCrit. https://emcrit.org/emcrit/pea-is-stupid/' },
  { num: 15, text: 'Bergman R. Wide vs Narrow QRS Complex Approach to PEA Arrest. Resuscitation. 2016;109:e13.' },
  { num: 16, text: 'Perkins GD, Ji C, Deakin CD, et al. A Randomized Trial of Epinephrine in Out-of-Hospital Cardiac Arrest (PARAMEDIC-2). N Engl J Med. 2018;379(8):711-721. Epi improved 30-day survival (3.2% vs 2.4%) but increased severe neurologic disability; packs contained 10 doses — trial did NOT set a cumulative dose cap.' },
  { num: 17, text: "NICE NG39. Major trauma: assessment and initial management. Recommendations 1.3.4–1.3.6 and 1.4.1–1.4.2. https://www.nice.org.uk/guidance/ng39/chapter/recommendations ; Merck Manual Professional. Tension Pneumothorax. Updated October 2026. https://www.merckmanuals.com/professional/injuries-poisoning/thoracic-trauma/tension-pneumothorax" },
  { num: 18, text: 'Panchal AR et al. Part 3: Adult Basic and Advanced Life Support: 2020 AHA Guidelines for CPR and ECC. Circulation. 2020;142(16 Suppl 2):S366-S468. PMID: 33081529.' },
];
