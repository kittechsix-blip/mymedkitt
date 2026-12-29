// MedKitt — STEMI (ST-Elevation Myocardial Infarction) Management
// Recognition → ECG Pattern → Initial Therapies → Reperfusion → Complications → Disposition
// 6 modules: Recognition & ECG → ECG Patterns → Initial Therapies → Reperfusion → Complications → Disposition
// 23 nodes total.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const STEMI_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: RECOGNITION & ECG DIAGNOSIS
  // =====================================================================

  {
    id: 'stemi-start',
    type: 'info',
    module: 1,
    title: 'Suspect STEMI',
    body: '[STEMI Steps Summary](#/info/stemi-summary)\n\n**Obtain 12-lead ECG within 10 minutes of first medical contact.**\n\nClassic presentation: chest pain/pressure \u00B1 radiation to arms, jaw, or back, with diaphoresis, nausea/vomiting, or dyspnea.\n\n**High-risk features:**\n\u2022 Chest pain + diaphoresis = highest likelihood ratio for STEMI [1]\n\u2022 Radiation to both arms \u2014 96% specific (but only 11% sensitive) [2]\n\u2022 8.4% of ACS presents WITHOUT chest pain \u2014 dyspnea, diaphoresis, nausea, syncope most common [3]\n\n**STEMI is an ECG diagnosis.** Do NOT delay for troponin. A negative troponin does NOT rule out STEMI.',
    citation: [1, 2, 3, 4],
    images: [{ src: 'images/stemi/vascular-territories.png', alt: 'The 12 ECG leads in color blocks labeled with the coronary artery for each territory', caption: '12-lead ECG territories. Anterior V1 to V4: left anterior descending artery. Inferior II, III and aVF: right coronary artery in about 85 percent, otherwise left circumflex. Lateral I, aVL, V5 and V6: left circumflex. aVR has no territory. Posterior infarction shows as ST depression in V1 to V3. The picture colours V4 like the inferior leads and aVR like the anterior leads: read V4 as anterior (LAD).', uncapped: true }],
    next: 'stemi-ecg-pattern',

    summary: '12-lead ECG within 10 min — STEMI is an ECG diagnosis, do NOT wait for troponin; 8.4% ACS without chest pain',
    skippable: true,
  },

  {
    id: 'stemi-ecg-pattern',
    type: 'question',
    module: 1,
    title: 'ECG Pattern Assessment',
    body: '**STEMI criteria:** New J-point elevation in \u22652 contiguous leads:\n\u2022 \u22651 mm in all leads EXCEPT V2-V3\n\u2022 V2-V3: \u22652 mm in men \u226540y, \u22652.5 mm in men <40y, \u22651.5 mm in women\n\nAlso look for reciprocal changes \u2014 [PAILS Mnemonic](#/info/stemi-reciprocal)\n\nWhat does the 12-lead ECG show?',
    citation: [4, 5],
    options: [
      {
        label: 'Clear ST elevation meeting criteria',
        description: 'STE in \u22652 contiguous leads with reciprocal changes',
        next: 'stemi-confirmed',
        urgency: 'critical',
      },
      {
        label: 'ST depression V1-V3 (suspect posterior MI)',
        description: 'Anterior ST depression with upright T waves',
        next: 'stemi-posterior',
        urgency: 'urgent',
      },
      {
        label: 'LBBB or ventricular paced rhythm',
        description: 'Apply Sgarbossa criteria',
        next: 'stemi-lbbb',
      },
      {
        label: 'aVR elevation + diffuse ST depression',
        description: 'Concern for left main or triple vessel disease',
        next: 'stemi-avr',
        urgency: 'urgent',
      },
    ],

    summary: 'Apply STEMI criteria to 12-lead — STE in ≥2 contiguous leads, check V2-V3 sex/age thresholds, look for reciprocal changes',
  },

  // =====================================================================
  // MODULE 2: ECG PATTERN IDENTIFICATION
  // =====================================================================

  {
    id: 'stemi-confirmed',
    type: 'info',
    module: 2,
    title: 'STEMI Confirmed \u2014 Activate Cath Lab',
    body: '**Immediately activate cardiac catheterization laboratory.**\n\n**Identify territory by STE distribution:**\n\u2022 **Anterior:** V1-V4 \u2014 LAD occlusion\n\u2022 **Inferior:** II, III, aVF \u2014 RCA (85%) or LCx (15%)\n\u2022 **Lateral:** I, aVL, V5, V6 \u2014 LCx occlusion\n\u2022 **Posterior:** V7-V9 STE (\u00B1 V1-V3 ST depression) \u2014 LCx\n\n**If inferior STEMI:** Get right-sided leads to assess for RV involvement (\u2192 avoid nitrates, volume-dependent)\n\nSee [Vascular Territories](#/info/stemi-vascular-territories) | [Pericarditis vs STEMI](#/info/stemi-pericarditis-diff)\n\nStart initial therapies immediately while preparing for reperfusion.',
    citation: [4, 5, 6],
    images: [
      { src: 'images/stemi/inferior-stemi-commons.jpg', alt: 'Fifteen-lead ECG with ST elevation in leads II, III and aVF and reciprocal ST depression in aVL (and I), plus right-sided lead V4R and posterior leads V8 and V9 in the right column, consistent with inferior STEMI with right ventricular involvement', caption: 'Inferior STEMI: ST elevation in II, III, aVF with reciprocal ST depression in aVL (and I). Right column shows V4R, V8, V9; V4R is also elevated (RV involvement). Image: James Heilman, MD, Wikimedia Commons, CC BY-SA 3.0.' },
      { src: 'images/stemi/anterolateral-stemi-commons.jpg', alt: 'Twelve-lead ECG with marked ST elevation in leads V2 through V6, consistent with anterolateral STEMI', caption: 'Anterolateral STEMI: ST elevation V2\u2013V6 (V5\u2013V6 are the lateral leads). Image: James Heilman, MD, Wikimedia Commons, CC BY-SA 3.0.' },
    ],
    next: 'stemi-initial-tx',

    summary: 'Activate cath lab immediately — identify territory by STE distribution; inferior STEMI needs right-sided leads',
    safetyLevel: 'critical',
  },

  {
    id: 'stemi-posterior',
    type: 'question',
    module: 2,
    title: 'Evaluate for Posterior STEMI',
    body: 'ST depression in V1-V3 with upright T waves and prominent R wave suggests posterior (inferobasal) STEMI.\n\n**Obtain posterior leads V7, V8, V9:**\n\u2022 V7 \u2014 posterior axillary line at level of V6\n\u2022 V8 \u2014 tip of scapula\n\u2022 V9 \u2014 halfway between V8 and left paraspinal muscles\n\n**Diagnostic criteria:** STE \u22650.5 mm in any posterior lead (\u22651 mm in men <40y has higher specificity)\n\nPosterior STEMI accounts for ~3% of acute MIs and is frequently missed. Per ESC guidelines, manage as STEMI. [7][8]',
    citation: [4, 7, 8],
    images: [
      { src: 'images/stemi/posterior-leads.png', alt: 'View of the back with electrodes V7, V8 and V9 in a row between the left scapula and the spine', caption: 'Posterior lead placement, at the level of V6: V7 left posterior axillary line, V8 tip of the left scapula, V9 near the left paraspinal border. The picture sets all three too close to the spine: place them by these landmarks.', uncapped: true },
      { src: 'images/stemi/inferior-rv-stemi-v4r-commons.jpg', alt: 'Fifteen-lead ECG with ST elevation in II, III and aVF, ST depression in V2 and ST elevation in posterior leads V7 and V8, consistent with posterior extension of inferior STEMI', caption: 'Posterior extension of inferior STEMI: ST depression V2 with ST elevation in V7 and V8. Image: Andrewmeyerson, Wikimedia Commons, CC BY-SA 4.0.' },
    ],
    options: [
      {
        label: 'Yes \u2014 posterior leads show STE',
        description: 'Posterior STEMI confirmed',
        next: 'stemi-confirmed',
        urgency: 'critical',
      },
      {
        label: 'No STE on posterior leads',
        description: 'Continue workup with serial ECGs',
        next: 'stemi-serial',
      },
    ],

    summary: 'V1-V3 depression with upright T waves — obtain posterior leads V7-V9, STE ≥0.5 mm confirms posterior STEMI',
  },

  {
    id: 'stemi-lbbb',
    type: 'question',
    module: 2,
    title: 'LBBB / Paced Rhythm \u2014 Sgarbossa Criteria',
    body: 'In LBBB or ventricular pacing, standard STEMI criteria cannot be applied. Use [Sgarbossa Criteria](#/calculator/sgarbossa) to evaluate.\n\n**Sgarbossa Criteria (any ONE positive = STEMI):**\n\u2022 Concordant STE \u22651 mm in leads with positive QRS (5 pts)\n\u2022 Concordant ST depression \u22651 mm in V1-V3 (3 pts)\n\u2022 Discordant STE \u22655 mm in leads with negative QRS (2 pts)\n\n**Modified Sgarbossa (Smith criteria):**\n\u2022 Replace 3rd criterion with ST/S ratio < \u22120.25\n\u2022 Significantly more accurate than original 3rd criterion [9]\n\nScore \u22653 = 98% specificity for STEMI. [10]\n\nPer 2017 ESC guidelines: LBBB + ongoing ischemic symptoms \u2192 manage as STEMI regardless of whether LBBB is old or new. [8]',
    citation: [4, 8, 9, 10],
    calculatorLinks: [{ id: 'sgarbossa', label: 'Sgarbossa Criteria' }],
    images: [
      { src: 'images/stemi/sgarbossa-criteria.png', alt: 'Chalkboard drawing of three ECG beats showing Sgarbossa\'s criteria: concordant ST elevation, excessively discordant ST elevation of 5 mm or more, and concordant ST depression in V1 to V3', caption: 'Sgarbossa criteria in LBBB: concordant ST elevation of 1 mm or more (5 points), concordant ST depression of 1 mm or more in V1 to V3 (3 points), excessively discordant ST elevation of 5 mm or more (2 points). A score of 3 or more is highly specific for acute MI.', uncapped: true },
      { src: 'images/stemi/lbbb-discordant-ste-commons.jpg', alt: 'Twelve-lead ECG with left bundle branch block and about 8 mm of excessively discordant ST elevation in lead V2', caption: 'Real LBBB ECG: excessively discordant ST elevation in V2 (criterion 3). Image: Doc James, Wikimedia Commons, CC BY-SA 4.0. (ST/S about \u22120.4, Smith-positive)' },
    ],
    options: [
      {
        label: 'Sgarbossa positive \u2014 STEMI',
        next: 'stemi-confirmed',
        urgency: 'critical',
      },
      {
        label: 'Sgarbossa negative, high suspicion',
        description: 'Ongoing ischemic symptoms',
        next: 'stemi-serial',
        urgency: 'urgent',
      },
      {
        label: 'Sgarbossa negative, low suspicion',
        description: 'Consider NSTEMI workup',
        next: 'stemi-nstemi-workup',
      },
    ],

    summary: 'Apply Sgarbossa/modified Smith criteria in LBBB — score ≥3 = 98% specific; LBBB + ischemic symptoms = manage as STEMI',
  },

  {
    id: 'stemi-avr',
    type: 'question',
    module: 2,
    title: 'aVR Elevation \u2014 Left Main Concern',
    body: 'STE in aVR with \u22651 mm ST depression in multiple leads may suggest:\n\u2022 **Left main coronary artery** stenosis or occlusion\n\u2022 Triple vessel disease\n\u2022 Diffuse subendocardial ischemia\n\n**Important:** Only 10% of patients with this pattern have acute thrombotic coronary occlusion. [11] Clinical context is critical.\n\nAssess hemodynamic status \u2014 instability strongly favors emergent catheterization.',
    citation: [5, 11],
    options: [
      {
        label: 'Hemodynamically unstable',
        description: 'Emergent cath indicated',
        next: 'stemi-confirmed',
        urgency: 'critical',
      },
      {
        label: 'Hemodynamically stable',
        description: 'Consult cardiology, consider echo, serial ECGs',
        next: 'stemi-serial',
      },
    ],

    summary: 'aVR STE + diffuse depression — only 10% are acute thrombotic occlusion; hemodynamic instability favors emergent cath',
  },

  {
    id: 'stemi-serial',
    type: 'question',
    module: 2,
    title: 'Serial ECGs & Continued Monitoring',
    body: 'Obtain serial ECGs at **15- to 30-minute intervals** for the first 1\u20132 hours.\n\n\u2022 8% of all STEMIs are identified only on repeat ECG [12]\n\u2022 Dynamic ST changes are expected in evolving AMI\n\u2022 Use fixed electrode positions for comparison\n\n**Consider bedside echo:** RWMA present in 93% of AMI patients (but also in 43% without AMI \u2014 sensitive but not specific) [13]\n\n**STEMI is an ECG diagnosis.** Do NOT wait for troponin to make treatment decisions. [4]\n\nSee [STEMI Mimics](#/info/stemi-mimics)',
    citation: [4, 12, 13],
    options: [
      {
        label: 'Repeat ECG shows STEMI criteria',
        next: 'stemi-confirmed',
        urgency: 'critical',
      },
      {
        label: 'ECG unchanged, ongoing symptoms',
        description: 'Admit for observation, consult cardiology',
        next: 'stemi-nstemi-workup',
      },
      {
        label: 'Alternative diagnosis identified',
        description: 'Pericarditis, hyperkalemia, etc.',
        next: 'stemi-alt-dx',
      },
    ],

    summary: 'Serial ECGs q15-30 min — 8% of STEMIs identified only on repeat; bedside echo 93% sensitive for RWMA',
  },

  {
    id: 'stemi-nstemi-workup',
    type: 'result',
    module: 2,
    title: 'NSTEMI / ACS Workup',
    body: 'STEMI criteria not met but ACS remains on differential.\n\n\u2022 Serial troponins: high-sensitivity assay (preferred) at 0 and 1\u20132 h; conventional assay at 0 and 3\u20136 h [23]\n\u2022 Continuous cardiac monitoring\n\u2022 [Aspirin](#/drug/aspirin/acs) 162\u2013325 mg if not already given\n\u2022 Consider anticoagulation per NSTEMI protocol\n\u2022 Consult cardiology for risk stratification\n\nSee [NSTEMI Management](#/tree/nstemi) for full NSTEMI decision pathway.',
    recommendation: 'Manage as NSTEMI/ACS. Serial troponins, cardiology consult, risk stratification. See NSTEMI consult for detailed management.',
    confidence: 'recommended',
    citation: [4, 5, 23],
  },

  {
    id: 'stemi-alt-dx',
    type: 'result',
    module: 2,
    title: 'Alternative Diagnosis',
    body: 'ST elevation identified as non-ACS etiology.\n\n**Common STEMI mimics:**\n\u2022 Pericarditis \u2014 diffuse concave STE, PR depression, no reciprocal changes\n\u2022 Hyperkalemia \u2014 peaked T waves, wide QRS, pseudo-STEMI pattern\n\u2022 Left ventricular hypertrophy \u2014 strain pattern\n\u2022 Benign early repolarization\n\u2022 Takotsubo cardiomyopathy \u2014 apical ballooning\n\u2022 Brugada syndrome\n\nSee [Pericarditis vs STEMI](#/info/stemi-pericarditis-diff)\n\nManage underlying condition appropriately.',
    recommendation: 'Treat underlying condition. Maintain index of suspicion for ACS if clinical picture evolves.',
    confidence: 'recommended',
    citation: [5, 14],
  },

  // =====================================================================
  // MODULE 3: INITIAL THERAPIES
  // =====================================================================

  {
    id: 'stemi-initial-tx',
    type: 'info',
    module: 3,
    title: 'Initial Medical Therapy',
    body: 'Start simultaneously with cath lab activation:\n\n**Antiplatelet:**\n\u2022 [Aspirin](#/drug/aspirin/acs) 162\u2013325 mg chewed (if not given prehospital)\n\u2022 P2Y12 inhibitor loading \u2014 select agent next\n\n**Pain / Symptom management:**\n\u2022 [Nitroglycerin](#/drug/nitroglycerin/acs) 0.4 mg SL q5min \u00D7 3 (avoid if SBP <90, suspected RV infarct, or PDE-5 inhibitor use within 24\u201348h)\n\u2022 O\u2082 only if SpO\u2082 <90% \u2014 routine O\u2082 may INCREASE infarct size [15]\n\u2022 [Morphine](#/drug/morphine/acs) 4\u20138 mg IV only if refractory pain \u2014 may delay P2Y12 absorption and increase mortality [16][17]\n\n**Beta blocker:**\n\u2022 [Metoprolol](#/drug/metoprolol/acs) within 24h if no contraindications (do not need to start in ED)',
    citation: [5, 15, 16, 17, 23],
    treatment: {
      firstLine: {
        drug: 'Aspirin',
        dose: '162-325 mg',
        route: 'PO',
        frequency: 'Once (chewed)',
        duration: 'Single dose, then 81 mg daily',
        notes: 'Give immediately if not given prehospital',
      },
      alternative: {
        drug: 'Nitroglycerin',
        dose: '0.4 mg',
        route: 'Sublingual',
        frequency: 'q5min x 3 doses',
        duration: 'PRN chest pain',
        notes: 'Avoid if SBP <90, RV infarct, or PDE-5 inhibitor use within 24-48h',
      },
      monitoring: 'Continuous cardiac monitoring. BP before each nitroglycerin dose. Avoid morphine unless refractory pain.',
    },
    next: 'stemi-p2y12',

    summary: 'ASA 162-325 mg chewed, NTG SL (avoid if SBP<90/RV infarct/PDE5i), O2 only if SpO2<90, avoid morphine',
    safetyLevel: 'critical',
  },

  {
    id: 'stemi-p2y12',
    type: 'question',
    module: 3,
    title: 'P2Y12 Inhibitor Selection',
    body: 'Load with ONE P2Y12 inhibitor before or at time of PCI. Discuss with interventional cardiologist.\n\n**[Prasugrel](#/drug/prasugrel/acs)** 60 mg loading \u2192 10 mg daily\n\u2022 More potent platelet inhibition, lower ischemic events vs clopidogrel; ticagrelor and prasugrel are Class I equivalents (no preference) in 2025 ACC/AHA [18][23]\n\u2022 **CONTRAINDICATED:** prior stroke/TIA \u2014 basis: TRITON-TIMI 38 (n=13,608), where patients with prior stroke/TIA had net clinical harm with prasugrel [37]\n\u2022 **No benefit:** age >75y, weight <60 kg \u2014 basis: TRITON-TIMI 38 prespecified subgroups showing no net clinical benefit [37]\n\n**[Ticagrelor](#/drug/ticagrelor/acs)** 180 mg loading \u2192 90 mg BID\n\u2022 Fewer stent thromboses and lower death rate vs clopidogrel [19]\n\u2022 Higher stroke/ICH risk vs clopidogrel [19]\n\n**[Clopidogrel](#/drug/clopidogrel/acs)** dose depends on reperfusion strategy:\n\u2022 **Primary PCI:** 600 mg loading \u2192 75 mg daily\n\u2022 **With fibrinolysis:** 300 mg loading if age \u226475y (CLARITY-TIMI 28) [39]; age >75y: 75 mg with NO loading dose (COMMIT) [40] \u2192 75 mg daily. Do NOT give 600 mg with a fibrinolytic.\n\u2022 Variable metabolism (CYP2C19) [20]\n\u2022 Use if CI to prasugrel AND ticagrelor, or high bleeding risk [5][23]\n\n**2025 ACC/AHA update:** Ticagrelor AND prasugrel are now Class I without distinction in PCI-managed STEMI; clopidogrel is the recommended concurrent P2Y12 agent for fibrinolytic-managed STEMI. [5][23]',
    citation: [5, 18, 19, 20, 23, 37, 39, 40],
    treatment: {
      firstLine: {
        drug: 'Prasugrel',
        dose: '60 mg loading, then 10 mg',
        route: 'PO',
        frequency: 'Once for loading, then daily',
        duration: '12 months DAPT',
        notes: 'CONTRAINDICATED if prior stroke/TIA. No benefit if age >75y or weight <60 kg.',
      },
      alternative: {
        drug: 'Ticagrelor',
        dose: '180 mg loading, then 90 mg',
        route: 'PO',
        frequency: 'Once for loading, then BID',
        duration: '12 months DAPT',
        notes: 'Higher stroke/ICH risk vs clopidogrel. Fewer stent thromboses than clopidogrel.',
      },
      otherOption: {
        drug: 'Clopidogrel',
        dose: 'Primary PCI: 600 mg loading, then 75 mg | With fibrinolysis: 300 mg loading if age <=75y; age >75y 75 mg with NO loading dose, then 75 mg',
        route: 'PO',
        frequency: 'Once for loading, then daily',
        duration: '12 months DAPT',
        notes: 'Variable metabolism (CYP2C19). Use if CI to prasugrel AND ticagrelor, or high bleeding risk.',
      },
      monitoring: 'Monitor for bleeding complications. DAPT for 12 months post-PCI. Discuss with interventional cardiologist.',
    },
    options: [
      {
        label: 'Prasugrel or Ticagrelor (Class I, equivalent per 2025 ACC/AHA)',
        description: 'PCI-bound patients. Avoid prasugrel if prior stroke/TIA.',
        next: 'stemi-anticoag',
      },
      {
        label: 'Clopidogrel (for fibrinolysis OR if prasugrel/ticagrelor CI)',
        description: '2025 ACC/AHA: clopidogrel is the P2Y12 agent for fibrinolytic-managed STEMI. With a lytic: 300 mg load if age <=75y, 75 mg with no load if >75y. Never 600 mg with a lytic.',
        next: 'stemi-anticoag',
      },
    ],

    summary: 'Prasugrel and ticagrelor Class I equivalent for PCI (2025 ACC/AHA); clopidogrel for fibrinolysis or if others CI',
    safetyLevel: 'warning',
  },

  {
    id: 'stemi-anticoag',
    type: 'info',
    module: 3,
    title: 'Anticoagulation',
    body: '**For primary PCI:**\n\u2022 [UFH](#/drug/ufh/stemi) 70\u2013100 units/kg IV bolus (without GP IIb/IIIa) OR 50\u201370 units/kg (with GP IIb/IIIa)\n\u2022 [Bivalirudin](#/drug/bivalirudin/pci) 0.75 mg/kg IV bolus then 1.75 mg/kg/hr \u2014 preferred if high bleeding risk\n\n**For fibrinolytic therapy** (minimum 48 hours):\n\u2022 [UFH](#/drug/ufh/stemi) weight-based bolus + infusion\n\u2022 [Enoxaparin](#/drug/enoxaparin/stemi) \u2014 alternative (age-adjusted dosing)\n\u2022 [Fondaparinux](#/drug/fondaparinux/stemi) 2.5 mg SC daily \u2014 alternative\n\nSee [Anticoagulation Details](#/info/stemi-anticoag-detail)',
    citation: [5, 8, 23],
    treatment: {
      firstLine: {
        drug: 'Unfractionated Heparin (UFH)',
        dose: '70-100 units/kg IV bolus (without GP IIb/IIIa) OR 50-70 units/kg (with GP IIb/IIIa)',
        route: 'IV',
        frequency: 'Bolus for PCI',
        duration: 'During PCI procedure',
        notes: 'For primary PCI. ACT-guided dosing in cath lab.',
      },
      alternative: {
        drug: 'Bivalirudin',
        dose: '0.75 mg/kg IV bolus, then 1.75 mg/kg/hr',
        route: 'IV',
        frequency: 'Bolus then infusion',
        duration: 'During and post-PCI',
        notes: 'Preferred if high bleeding risk. Direct thrombin inhibitor.',
      },
      monitoring: 'ACT during PCI. Monitor for bleeding. For fibrinolysis: anticoagulation minimum 48 hours.',
    },
    next: 'stemi-reperfusion-q',

    summary: 'UFH 70-100 units/kg for PCI; bivalirudin if high bleeding risk; enoxaparin for fibrinolysis',
  },

  // =====================================================================
  // MODULE 4: REPERFUSION STRATEGY
  // =====================================================================

  {
    id: 'stemi-reperfusion-q',
    type: 'question',
    module: 4,
    title: 'Reperfusion Strategy',
    body: 'Primary PCI is preferred over fibrinolysis.\n\nSee [Reperfusion Decision Pathway](#/info/stemi-reperfusion-pathway)\n\n**Time targets:**\n\u2022 FMC-to-device \u226490 min at PCI-capable facility\n\u2022 FMC-to-device \u2264120 min for transfer patients\n\u2022 DIDO (door-in\u2013door-out) \u226430 min at referring hospital\n\u2022 Door-to-needle \u226430 min for fibrinolytics\n\nIs PCI available within target timeframes?',
    citation: [5, 8, 21],
    options: [
      {
        label: 'PCI available \u2014 FMC-to-device \u226490 min',
        description: 'At PCI-capable facility',
        next: 'stemi-pci',
      },
      {
        label: 'Transfer can achieve \u2264120 min',
        next: 'stemi-transfer',
      },
      {
        label: 'PCI NOT available within 120 min',
        description: 'Consider fibrinolytics',
        next: 'stemi-lytics',
        urgency: 'urgent',
      },
      {
        label: 'Cardiogenic shock or severe HF',
        description: 'Transfer immediately regardless of time',
        next: 'stemi-shock',
        urgency: 'critical',
      },
    ],

    summary: 'PCI preferred — FMC-to-device ≤90 min local, ≤120 min transfer; fibrinolytics if PCI not available within 120 min',
  },

  {
    id: 'stemi-pci',
    type: 'info',
    module: 4,
    title: 'Primary PCI',
    body: '**Goal: First medical contact-to-device \u226490 minutes.**\n\n\u2022 Indicated for symptom onset <12 hours [5][23]\n\u2022 Between 12\u201324 hours: reasonable if clinical or ECG evidence of ongoing ischemia [5][23]\n\u2022 >24 hours, asymptomatic, stable: PCI NOT recommended (no benefit) \u2014 basis is the OAT trial, which found no reduction in death, reinfarction, or class IV heart failure with late PCI of a persistently occluded infarct artery 3\u201328 days post-MI [32]\n\n**Advantages over fibrinolysis:**\n\u2022 Higher infarct artery patency rates\n\u2022 Lower rates of recurrent ischemia, reinfarction, ICH, and death [22]\n\n**Potential complications:** access site problems, contrast reactions, reperfusion arrhythmias, stent thrombosis.\n\n**Reperfusion arrhythmias** are common after successful PCI \u2014 assess next.',
    citation: [5, 22, 23, 32],
    next: 'stemi-complications',

    summary: 'Primary PCI for onset <12h; 12-24h if ongoing ischemia; >24h stable = PCI NOT recommended',
  },

  {
    id: 'stemi-transfer',
    type: 'info',
    module: 4,
    title: 'Transfer for PCI',
    body: '**Goal: Total FMC-to-device \u2264120 minutes. DIDO \u226430 minutes.**\n\n\u2022 Consider helicopter EMS to reduce transport time\n\u2022 Continue anticoagulation during transport\n\u2022 Prehospital cath lab activation reduces FMC-to-balloon time\n\u2022 Bypass non-PCI facilities if transport time <30 min to PCI center [5]\n\n**If transfer cannot achieve 120 min:** Switch to fibrinolytic strategy.\n\n**Cardiogenic shock or severe HF:** Transfer immediately regardless of time delay from MI onset. [5]',
    citation: [5, 21],
    next: 'stemi-complications',

    summary: 'DIDO ≤30 min; consider helicopter; switch to fibrinolysis if transfer cannot achieve 120 min',
  },

  {
    id: 'stemi-lytics',
    type: 'question',
    module: 4,
    title: 'Fibrinolytic Therapy',
    body: '**Door-to-needle \u226430 minutes.** Fibrin-specific agents preferred.\n\nCheck [Fibrinolytic Contraindications](#/info/stemi-lytic-contraindications)\n\n**Agents** (see [Fibrinolytic Dosing](#/info/stemi-lytic-agents)):\n\u2022 [Tenecteplase](#/drug/tenecteplase/stemi) \u2014 single weight-based IV bolus (preferred)\n\u2022 [Alteplase](#/drug/alteplase/stemi) \u2014 accelerated 90-min regimen\n\u2022 [Reteplase](#/drug/reteplase/stemi) \u2014 10 + 10 unit double bolus\n\n**Age >75 years:** Consider half-dose tenecteplase (reduced ICH risk) \u2014 basis: STREAM-1 amended its protocol to half-dose TNK in patients \u226575y after excess ICH [22] (pooled STREAM analysis: ICH 7.1% with full dose vs 0% with half dose in \u226575y [38]); STREAM-2 randomized patients \u226560y to half-dose TNK with preserved reperfusion efficacy [33]; ACEP Level C also supports dose reduction in the elderly [21]\n\n**After fibrinolysis:** Transfer to PCI center. Angiography within 3\u201324 hours (NOT within first 2\u20133 hours). [5][8][23]\n\nAny contraindications to fibrinolysis?',
    citation: [5, 8, 21, 22, 23, 33, 38],
    treatment: {
      firstLine: {
        drug: 'Tenecteplase',
        dose: 'Weight-based: <60kg: 30mg | 60-69kg: 35mg | 70-79kg: 40mg | 80-89kg: 45mg | >=90kg: 50mg',
        route: 'IV bolus',
        frequency: 'Single dose',
        duration: 'One-time administration',
        notes: 'Preferred fibrinolytic. Consider half-dose if age >75 years (reduced ICH risk).',
      },
      alternative: {
        drug: 'Alteplase',
        dose: '15 mg IV bolus, then 0.75 mg/kg over 30 min (max 50 mg), then 0.5 mg/kg over 60 min (max 35 mg)',
        route: 'IV',
        frequency: 'Accelerated 90-min regimen',
        duration: 'Total 90 minutes',
        notes: 'Total dose not to exceed 100 mg.',
      },
      monitoring: 'Continuous cardiac monitoring. Monitor for reperfusion signs: pain resolution, >50% ST resolution within 60-90 min, reperfusion arrhythmias. Watch for bleeding complications.',
    },
    options: [
      {
        label: 'No contraindications \u2014 give fibrinolytic',
        next: 'stemi-post-lytics',
      },
      {
        label: 'Absolute contraindication',
        description: 'Must transfer for PCI regardless of time',
        next: 'stemi-transfer',
        urgency: 'critical',
      },
      {
        label: 'Relative contraindication',
        description: 'Weigh risks vs benefits, consider transfer',
        next: 'stemi-transfer',
        urgency: 'urgent',
      },
    ],

    summary: 'Door-to-needle ≤30 min — tenecteplase preferred; half-dose if >75y; check contraindications first',
    safetyLevel: 'critical',
  },

  {
    id: 'stemi-post-lytics',
    type: 'info',
    module: 4,
    title: 'Post-Fibrinolysis Management',
    calculatorLinks: [{ id: 'post-lytic-bleed', label: 'Bleeding after tPA/TNK', kind: 'tree', slot: 'top', tone: 'critical' }],
    body: '**After administering fibrinolytic:**\n\n**1. Anticoagulation** (minimum 48 hours): [5][8][23]\n\u2022 [UFH](#/drug/ufh/stemi) weight-based bolus + infusion, OR\n\u2022 [Enoxaparin](#/drug/enoxaparin/stemi) (age-adjusted) \u2014 age-adjusted regimen and superiority over 48h UFH established in ExTRACT-TIMI 25 (n=20,506; death or nonfatal reinfarction 9.9% vs 12.0%, at the cost of more major bleeding) [34]\n\u2022 [Fondaparinux](#/drug/fondaparinux/stemi) 2.5 mg SC daily [5][8]\n\n**2. Transfer** to PCI-capable center for angiography: [5][8][23]\n\u2022 Within 3\u201324 hours (NOT within first 2\u20133 hours after lytics)\n\u2022 Rescue PCI if fibrinolysis fails (persistent symptoms/STE)\n\n**3. Monitor for reperfusion signs:**\n\u2022 Pain resolution\n\u2022 \u226550% ST-segment resolution within 60\u201390 min\n\u2022 Reperfusion arrhythmias (PVCs, AIVR)\n\n**AIVR** (accelerated idioventricular rhythm) \u2014 well-tolerated, self-limited. Do NOT treat with antidysrhythmics (may cause hemodynamic collapse). [24]',
    citation: [5, 8, 23, 24, 34],
    treatment: {
      firstLine: {
        drug: 'Enoxaparin',
        dose: '<75y: 30 mg IV bolus + 1 mg/kg SC q12h | >=75y: NO bolus, 0.75 mg/kg SC q12h | CrCl <30: 1 mg/kg SC q24h',
        route: 'IV bolus then SC',
        frequency: 'q12h (age-adjusted)',
        duration: 'Minimum 48 hours or until PCI',
        notes: 'Age-adjusted dosing critical. Alternative to UFH post-fibrinolysis.',
      },
      alternative: {
        drug: 'UFH',
        dose: '60 units/kg IV bolus (max 4000 units), then 12 units/kg/hr (max 1000 units/hr)',
        route: 'IV',
        frequency: 'Continuous infusion',
        duration: 'Minimum 48 hours or until PCI',
        notes: 'Target aPTT 1.5-2x control (50-70 seconds). Check aPTT at 3, 6, 12, 24h.',
      },
      monitoring: 'Anticoagulation minimum 48h. Transfer to PCI center within 3-24h (NOT within first 2-3h). Monitor reperfusion signs: pain resolution, >50% ST resolution, reperfusion arrhythmias.',
    },
    next: 'stemi-complications',

    summary: 'Anticoag ≥48h post-lytics; transfer for PCI in 3-24h (NOT within first 2-3h); AIVR is benign — do NOT treat',
    safetyLevel: 'warning',
  },

  // =====================================================================
  // MODULE 5: SPECIAL POPULATIONS & COMPLICATIONS
  // =====================================================================

  {
    id: 'stemi-complications',
    type: 'question',
    module: 5,
    title: 'Complications Assessment',
    body: 'Assess for STEMI complications:\n\u2022 **Cardiogenic shock** (5\u201310% of AMI) \u2014 hypotension, cool skin, AMS\n\u2022 **RV involvement** (33\u201350% of inferior STEMIs) \u2014 hypotension with clear lungs\n\u2022 **Reperfusion arrhythmias** \u2014 PVCs, VT, AIVR, AF, VF\n\u2022 **AV block** (7% with thrombolytics) [25]\n\u2022 **Mechanical complications** \u2014 VSD, papillary muscle rupture, free wall rupture',
    citation: [5, 25, 26],
    options: [
      {
        label: 'Cardiogenic shock',
        next: 'stemi-shock',
        urgency: 'critical',
      },
      {
        label: 'Suspected RV involvement',
        description: 'Inferior STEMI with hypotension',
        next: 'stemi-rv',
        urgency: 'urgent',
      },
      {
        label: 'Reperfusion arrhythmia',
        next: 'stemi-arrhythmia',
      },
      {
        label: 'No complications',
        next: 'stemi-special',
      },
    ],

    summary: 'Screen for cardiogenic shock, RV involvement, reperfusion arrhythmias, AV block, and mechanical complications',
  },

  {
    id: 'stemi-shock',
    type: 'result',
    module: 5,
    title: 'Cardiogenic Shock',
    body: 'Cardiogenic shock complicates 5\u201310% of AMI. [26]\n\n**Immediate management:**\n\u2022 **PCI regardless of time from MI onset** (Class I) \u2014 basis: the SHOCK trial (n=302) showed a survival benefit for early revascularization vs initial medical stabilization by 6 months, sustained at 6 years [5][23][35]\n\u2022 Volume resuscitation if no pulmonary edema [5][23]\n\u2022 Vasopressors to maintain coronary perfusion (norepinephrine preferred) \u2014 basis: the OptimaCC randomized trial found epinephrine produced similar arterial pressure and cardiac index to norepinephrine but a higher incidence of refractory shock [36]\n\u2022 Consider mechanical circulatory support (IABP, Impella, ECMO) [5][23]\n\n**Do NOT withhold vasopressors** for fear of worsening ischemia \u2014 the goal is coronary perfusion until revascularization.\n\nIf at non-PCI center: **transfer immediately regardless of time delay.** [5][23]',
    recommendation: 'Emergent PCI regardless of timing. Vasopressors for perfusion. Transfer immediately if not at PCI center. Consider mechanical support.',
    confidence: 'definitive',
    citation: [5, 23, 26, 35, 36],
  },

  {
    id: 'stemi-rv',
    type: 'info',
    module: 5,
    title: 'Right Ventricular Involvement',
    body: '33\u201350% of inferior STEMIs involve the right ventricle. [27]\n\n**Diagnosis \u2014 get right-sided leads:**\n\u2022 STE \u22651 mm in V4R is diagnostic\n\u2022 Place V1R-V6R as mirror image of standard precordial leads\n\n**Management \u2014 volume-dependent:**\n\u2022 **AVOID nitrates** (reduce preload \u2192 hemodynamic collapse)\n\u2022 **AVOID diuretics**\n\u2022 Volume resuscitation with NS boluses (250\u2013500 mL, reassess)\n\u2022 If hypotensive despite fluids: dobutamine or milrinone for RV support\n\u2022 Reperfusion via PCI remains the priority',
    citation: [5, 27],
    images: [
      { src: 'images/stemi/right-sided-leads.png', alt: 'Front of the chest over the rib cage with electrodes V1R to V6R placed as a mirror image of the standard precordial leads', caption: 'Right-sided precordial leads (V1R–V6R) mirror standard placement on the right chest. V4R (key lead) at the right midclavicular line, V5R at the right anterior axillary line and V6R at the right midaxillary line, fifth intercostal space. The picture draws V5R and V6R too high: keep them level with V4R.', uncapped: true },
      { src: 'images/stemi/inferior-rv-stemi-v4r-commons.jpg', alt: 'Fifteen-lead ECG with ST elevation in II, III and aVF and ST elevation in right-sided lead V4R, consistent with inferior STEMI with right ventricular involvement', caption: 'Inferior STEMI with RV involvement: ST elevation in II, III, aVF and in V4R (top right). V7 and V8 also elevated (posterior extension). Image: Andrewmeyerson, Wikimedia Commons, CC BY-SA 4.0.' },
    ],
    next: 'stemi-special',

    summary: 'RV infarct: STE ≥1 mm V4R — AVOID nitrates/diuretics; volume-dependent, dobutamine if refractory',
    safetyLevel: 'critical',
  },

  {
    id: 'stemi-arrhythmia',
    type: 'info',
    module: 5,
    title: 'Reperfusion Arrhythmias',
    body: 'Most common reperfusion arrhythmias: PVCs, VT, AIVR, AF, VF. [24]\n\n**AIVR (Accelerated Idioventricular Rhythm):**\n\u2022 Regular wide-complex rhythm, rate 50\u2013110 bpm\n\u2022 Usually a SIGN OF SUCCESSFUL REPERFUSION\n\u2022 Well-tolerated and self-limited\n\u2022 **Do NOT treat with antidysrhythmics** \u2014 may cause hemodynamic collapse\n\u2022 Resolves when sinus rate exceeds ventricular focus\n\n**VT/VF:** Defibrillate per ACLS protocol\n\n**AV block:** Incidence 7% with thrombolytic therapy. Manage bradycardia (atropine, transcutaneous pacing). [25]\n\n**Atrial fibrillation:** Rate control, see [A-Fib RVR](#/tree/afib-rvr) consult if needed.',
    citation: [24, 25],
    next: 'stemi-special',

    summary: 'AIVR is a sign of successful reperfusion — self-limited, do NOT treat with antidysrhythmics',
    safetyLevel: 'warning',
  },

  {
    id: 'stemi-special',
    type: 'info',
    module: 5,
    title: 'Special Populations',
    body: '**Women:**\n\u2022 Less likely to present with central chest pain [28]\n\u2022 Same risk factors and treatment as men\n\u2022 CV mortality has remained higher in women since 1980s\n\n**Elderly (>75 years):**\n\u2022 More atypical presentations (dyspnea, syncope, nausea)\n\u2022 Higher complication rate, more contraindications to reperfusion\n\u2022 Age alone is NOT a reason to withhold reperfusion [29]\n\u2022 Consider half-dose tenecteplase if fibrinolysis indicated\n\n**Cocaine-associated STEMI:**\n\u2022 PCI strongly preferred over fibrinolysis (higher ICH risk with lytics)\n\u2022 Benzodiazepines for chest pain, HR, and BP control\n\u2022 **Avoid pure beta-blockers** (propranolol, metoprolol, esmolol; unopposed alpha stimulation). Mixed alpha/beta agents such as [Labetalol](#/drug/labetalol/acs) and carvedilol: evidence conflicts, not first line [30]\n\n**Post-cardiac arrest with STEMI:**\n\u2022 Early cath for sustained ROSC with STEMI or new LBBB\n\u2022 2\u20133\u00D7 higher favorable survival with early cath lab access [31]\n\u2022 Consider ECMO for refractory VF/pVT',
    citation: [28, 29, 30, 31],
    next: 'stemi-dispo',

    summary: 'Women: more atypical presentations; elderly: half-dose lytics; cocaine: avoid pure beta-blockers, PCI preferred',
    skippable: true,
  },

  // =====================================================================
  // MODULE 6: DISPOSITION
  // =====================================================================

  {
    id: 'stemi-dispo',
    type: 'result',
    module: 6,
    title: 'Disposition \u2014 Admit ICU/CCU',
    body: '**All STEMI patients are admitted** after reperfusion (PCI or fibrinolysis).\n\n**In-hospital management** (guideline-directed medical therapy \u2014 basis: 2025 ACC/AHA ACS guideline and 2013 ACCF/AHA STEMI guideline): [5][23]\n\u2022 Continuous cardiac monitoring for reperfusion arrhythmias\n\u2022 [Metoprolol](#/drug/metoprolol/acs) within 24h if no CI (HR, BP permitting) [5][23]\n\u2022 [Atorvastatin](#/drug/atorvastatin/acs) 80 mg (start immediately) [5][23]\n\u2022 ACE inhibitor/ARB within 24h if EF \u226440%, HTN, or diabetes [5][23]\n\u2022 DAPT: [Aspirin](#/drug/aspirin/acs) 81 mg + P2Y12 inhibitor \u00D7 12 months [5][23]\n\n**Goals of care discussions** should be held for elderly patients and those with severe comorbidities. DNR/POLST/advance directives do NOT necessarily preclude intervention. [29]\n\n**Cardiac rehabilitation** referral before discharge (25% reduction in CV mortality). [5][23]',
    recommendation: 'Admit ICU/CCU. Start GDMT: beta-blocker, high-intensity statin, ACEi/ARB. Continue DAPT \u00D712 months. Cardiac rehab referral.',
    treatment: {
      firstLine: {
        drug: 'Atorvastatin',
        dose: '80 mg',
        route: 'PO',
        frequency: 'Daily',
        duration: 'Indefinite',
        notes: 'High-intensity statin. Start immediately. No need to wait for lipid panel.',
      },
      alternative: {
        drug: 'Metoprolol succinate',
        dose: '25-50 mg',
        route: 'PO',
        frequency: 'Daily',
        duration: 'Indefinite',
        notes: 'Start within 24h if HR and BP permit. Contraindications: HR <60, SBP <100, decompensated HF, AV block, severe reactive airway disease.',
      },
      monitoring: 'Continuous cardiac monitoring. Echo for EF assessment. DAPT (aspirin 81 mg + P2Y12 inhibitor) x 12 months. ACEi/ARB if EF <=40%, HTN, or DM. Cardiac rehab referral before discharge.',
    },
    confidence: 'definitive',
    citation: [5, 23, 29],
  },

];

export const STEMI_NODE_COUNT = STEMI_NODES.length;

// -------------------------------------------------------------------
// Module Labels (for progress indicator)
// -------------------------------------------------------------------

export const STEMI_MODULE_LABELS = [
  'Recognition & ECG',
  'ECG Patterns',
  'Initial Therapies',
  'Reperfusion Strategy',
  'Complications & Special',
  'Disposition',
];

// -------------------------------------------------------------------
// Evidence Citations
// -------------------------------------------------------------------

export const STEMI_CRITICAL_ACTIONS = [
  { text: '12-lead ECG within 10 minutes of first medical contact - STEMI is an ECG diagnosis', nodeId: 'stemi-start' },
  { text: 'Activate cath lab immediately for confirmed STEMI - goal FMC-to-device ≤90 min', nodeId: 'stemi-confirmed' },
  { text: 'Aspirin 162-325 mg chewed + P2Y12 inhibitor loading before/during PCI', nodeId: 'stemi-initial-tx' },
  { text: 'Check posterior leads V7-V9 if V1-V3 show ST depression with upright T waves', nodeId: 'stemi-posterior' },
  { text: 'Apply Sgarbossa criteria for STEMI diagnosis in LBBB or paced rhythm', nodeId: 'stemi-lbbb' },
  { text: 'Load P2Y12 inhibitor early — prasugrel 60 mg or ticagrelor 180 mg preferred over clopidogrel for PCI (avoid prasugrel if prior stroke/TIA, age ≥75, or <60 kg)', nodeId: 'stemi-p2y12' },
  { text: 'Do NOT give morphine unless refractory pain - delays P2Y12 absorption, increases mortality', nodeId: 'stemi-initial-tx' },
  { text: 'Fibrinolytics within 30 min if PCI not available within 120 min FMC-to-device', nodeId: 'stemi-lytics' },
  { text: 'Check right-sided leads for all inferior STEMIs - avoid nitrates if RV involvement', nodeId: 'stemi-rv' },
  { text: 'AIVR post-reperfusion is benign - do NOT treat with antidysrhythmics (may cause collapse)', nodeId: 'stemi-arrhythmia' },
];

export const STEMI_CITATIONS: Citation[] = [
  { num: 1, text: 'Gokhroo RK, Ranwa BL, Kishor K, et al. Sweating: a Specific Predictor of ST-Segment Elevation Myocardial Infarction Among the Symptoms of Acute Coronary Syndrome (SWIMI Study Group). Clin Cardiol. 2016;39(2):90-95. doi:10.1002/clc.22498. PMID: 26695479.' },
  { num: 2, text: 'Fanaroff AC, Rymer JA, Goldstein SA, Simel DL, Newby LK. Does This Patient with Chest Pain Have Acute Coronary Syndrome? The Rational Clinical Examination Systematic Review. JAMA. 2015;314(18):1955-1965. doi:10.1001/jama.2015.12735. PMID: 26547467.' },
  { num: 3, text: 'Brieger D, Eagle KA, Goodman SG, et al. Acute Coronary Syndromes Without Chest Pain, an Underdiagnosed and Undertreated High-Risk Group: Insights from the Global Registry of Acute Coronary Events (GRACE). Chest. 2004;126(2):461-469. doi:10.1378/chest.126.2.461. PMID: 15302732.' },
  { num: 4, text: 'Thygesen K, Alpert JS, Jaffe AS, et al. Fourth Universal Definition of Myocardial Infarction (2018). Eur Heart J. 2019;40(3):237-269. doi:10.1093/eurheartj/ehy462. PMID: 30165617.' },
  { num: 5, text: 'O\u2019Gara PT, Kushner FG, Ascheim DD, et al. 2013 ACCF/AHA Guideline for the Management of ST-Elevation Myocardial Infarction. Circulation. 2013;127(4):e362-e425. doi:10.1161/CIR.0b013e3182742cf6. PMID: 23247304.' },
  { num: 6, text: 'Hassen GW, Talebi S, Fernaine G, Kalantari H. Lead aVL on Electrocardiogram: Emerging as Important Lead in Early Diagnosis of Myocardial Infarction? Am J Emerg Med. 2014;32(7):785-788. doi:10.1016/j.ajem.2014.02.038. PMID: 24792939.' },
  { num: 7, text: 'Wong C-K, White HD. Patients with Circumflex Occlusions Miss Out on Reperfusion: How to Recognize and Manage Them. Curr Opin Cardiol. 2012;27(4):327-330. doi:10.1097/HCO.0b013e32835482b7. PMID: 22565144.' },
  { num: 8, text: 'Ibanez B, James S, Agewall S, et al. 2017 ESC Guidelines for the Management of Acute Myocardial Infarction in Patients Presenting with ST-Segment Elevation. Eur Heart J. 2018;39(2):119-177. doi:10.1093/eurheartj/ehx393. PMID: 28886621.' },
  { num: 9, text: 'Smith SW, Dodd KW, Henry TD, Dvorak DM, Pearce LA. Diagnosis of STEMI in the Presence of Left Bundle Branch Block with the ST-Elevation to S-Wave Ratio in a Modified Sgarbossa Rule. Ann Emerg Med. 2012;60(6):766-776. doi:10.1016/j.annemergmed.2012.07.119. PMID: 22939607.' },
  { num: 10, text: 'Tabas JA, Rodriguez RM, Seligman HK, Goldschlager NF. Electrocardiographic Criteria for Detecting Acute Myocardial Infarction in Patients with Left Bundle Branch Block: A Meta-Analysis. Ann Emerg Med. 2008;52(4):329-336. doi:10.1016/j.annemergmed.2007.12.006. PMID: 18342992.' },
  { num: 11, text: 'Harhash AA, Huang JJ, Reddy S, et al. aVR ST Segment Elevation: Acute STEMI or Not? Incidence of an Acute Coronary Occlusion. Am J Med. 2019;132(5):622-630. doi:10.1016/j.amjmed.2018.12.021. PMID: 30639554.' },
  { num: 12, text: 'Tanguay A, Lebon J, Lau L, H\u00E9bert D, B\u00E9gin F. Detection of STEMI Using Prehospital Serial 12-Lead Electrocardiograms. Prehosp Emerg Care. 2018;22(4):419-426. doi:10.1080/10903127.2017.1399185. PMID: 29336652.' },
  { num: 13, text: 'Sabia P, Afrookteh A, Touchstone DA, Keller MW, Esquivel L, Kaul S. Value of Regional Wall Motion Abnormality in the Emergency Room Diagnosis of Acute Myocardial Infarction: A Prospective Study Using Two-Dimensional Echocardiography. Circulation. 1991;84(3 Suppl):I85-I92. PMID: 1884510.' },
  { num: 14, text: 'Lange RA, Hillis LD. Acute Pericarditis. N Engl J Med. 2004;351(21):2195-2202. doi:10.1056/NEJMcp041997. PMID: 15548780.' },
  { num: 15, text: 'Hofmann R, James SK, Jernberg T, et al. Oxygen Therapy in Suspected Acute Myocardial Infarction (DETO2X-AMI). N Engl J Med. 2017;377(13):1240-1249. doi:10.1056/NEJMoa1706222. PMID: 28844200.' },
  { num: 16, text: 'Meine TJ, Roe MT, Chen AY, et al. Association of Intravenous Morphine Use and Outcomes in Acute Coronary Syndromes: Results from the CRUSADE Quality Improvement Initiative. Am Heart J. 2005;149(6):1043-1049. doi:10.1016/j.ahj.2005.02.010. PMID: 15976786.' },
  { num: 17, text: 'Kubica J, Adamski P, Ostrowska M, et al. Morphine Delays and Attenuates Ticagrelor Exposure and Action in Patients with Myocardial Infarction: The Randomized, Double-Blind, Placebo-Controlled IMPRESSION Trial. Eur Heart J. 2016;37(3):245-252. doi:10.1093/eurheartj/ehv547. PMID: 26491112.' },
  { num: 18, text: 'Olier I, Sirker A, Hildick-Smith DJR, et al. Association of Different Antiplatelet Therapies with Mortality After Primary Percutaneous Coronary Intervention. Heart. 2018;104(20):1683-1690. doi:10.1136/heartjnl-2017-312366. PMID: 29437885.' },
  { num: 19, text: 'Wallentin L, Becker RC, Budaj A, et al. Ticagrelor versus Clopidogrel in Patients with Acute Coronary Syndromes (PLATO). N Engl J Med. 2009;361(11):1045-1057. doi:10.1056/NEJMoa0904327. PMID: 19717846.' },
  { num: 20, text: 'Koski R, Kennedy B. Comparative Review of Oral P2Y(12) Inhibitors. P T. 2018;43(6):352-357. PMID: 29896034. PMCID: PMC5969212.' },
  { num: 21, text: 'Promes SB, Glauser JM, Smith MD, et al.; American College of Emergency Physicians Clinical Policies Subcommittee. Clinical Policy: Emergency Department Management of Patients Needing Reperfusion Therapy for Acute ST-Segment Elevation Myocardial Infarction. Ann Emerg Med. 2017;70(5):724-739. doi:10.1016/j.annemergmed.2017.09.035. PMID: 29065990.' },
  { num: 22, text: 'Armstrong PW, Gershlick AH, Goldstein P, et al. Fibrinolysis or Primary PCI in ST-Segment Elevation Myocardial Infarction (STREAM). N Engl J Med. 2013;368(15):1379-1387. doi:10.1056/NEJMoa1301092. PMID: 23473396.' },
  { num: 23, text: 'Rao SV, O\u2019Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients with Acute Coronary Syndromes. J Am Coll Cardiol. 2025;85(22):2135-2237. doi:10.1016/j.jacc.2024.11.009. PMID: 40013746. Copublished in Circulation. 2025;151(13):e771-e862.' },
  { num: 24, text: 'Gildea TH, Levis JT. ECG Diagnosis: Accelerated Idioventricular Rhythm. Perm J. 2018;22:17-173. doi:10.7812/TPP/17-173. PMID: 29616912. PMCID: PMC5882183.' },
  { num: 25, text: 'Meine TJ, Al-Khatib SM, Alexander JH, et al. Incidence, Predictors, and Outcomes of High-Degree Atrioventricular Block Complicating Acute Myocardial Infarction Treated with Thrombolytic Therapy. Am Heart J. 2005;149(4):670-674. doi:10.1016/j.ahj.2004.07.035. PMID: 15990751.' },
  { num: 26, text: 'Vahdatpour C, Collins D, Goldberg S. Cardiogenic Shock. J Am Heart Assoc. 2019;8(8):e011991. doi:10.1161/JAHA.119.011991. PMID: 30947630.' },
  { num: 27, text: 'Kinch JW, Ryan TJ. Right Ventricular Infarction. N Engl J Med. 1994;330(17):1211-1217. doi:10.1056/NEJM199404283301707. PMID: 8139631.' },
  { num: 28, text: 'Mehta LS, Beckie TM, DeVon HA, et al. Acute Myocardial Infarction in Women: A Scientific Statement from the American Heart Association. Circulation. 2016;133(9):916-947. doi:10.1161/CIR.0000000000000351. PMID: 26811316.' },
  { num: 29, text: 'Engberding N, Wenger NK. Acute Coronary Syndromes in the Elderly. F1000Res. 2017;6:1791. doi:10.12688/f1000research.11064.1. PMID: 29043079.' },
  { num: 30, text: 'McCord J, Jneid H, Hollander JE, et al. Management of Cocaine-Associated Chest Pain and Myocardial Infarction: A Scientific Statement from the American Heart Association. Circulation. 2008;117(14):1897-1907. doi:10.1161/CIRCULATIONAHA.107.188950. PMID: 18347214.' },
  { num: 31, text: 'Yannopoulos D, Bartos JA, Aufderheide TP, et al. The Evolving Role of the Cardiac Catheterization Laboratory in the Management of Patients with Out-of-Hospital Cardiac Arrest: A Scientific Statement from the American Heart Association. Circulation. 2019;139(12):e530-e552. doi:10.1161/CIR.0000000000000630. PMID: 30760026.' },
  { num: 32, text: 'Hochman JS, Lamas GA, Buller CE, et al.; Occluded Artery Trial (OAT) Investigators. Coronary Intervention for Persistent Occlusion After Myocardial Infarction. N Engl J Med. 2006;355(23):2395-2407. doi:10.1056/NEJMoa066139. PMID: 17105759.' },
  { num: 33, text: 'Van de Werf F, Risti\u0107 AD, Averkov OV, et al.; STREAM-2 Investigators. STREAM-2: Half-Dose Tenecteplase or Primary Percutaneous Coronary Intervention in Older Patients with ST-Segment-Elevation Myocardial Infarction: A Randomized, Open-Label Trial. Circulation. 2023;148(9):753-764. doi:10.1161/CIRCULATIONAHA.123.064521. PMID: 37439219.' },
  { num: 34, text: 'Antman EM, Morrow DA, McCabe CH, et al.; ExTRACT-TIMI 25 Investigators. Enoxaparin versus Unfractionated Heparin with Fibrinolysis for ST-Elevation Myocardial Infarction. N Engl J Med. 2006;354(14):1477-1488. doi:10.1056/NEJMoa060898. PMID: 16537665.' },
  { num: 35, text: 'Hochman JS, Sleeper LA, Webb JG, et al.; SHOCK Investigators. Early Revascularization in Acute Myocardial Infarction Complicated by Cardiogenic Shock. N Engl J Med. 1999;341(9):625-634. doi:10.1056/NEJM199908263410901. PMID: 10460813.' },
  { num: 36, text: 'Levy B, Clere-Jehl R, Legras A, et al. Epinephrine versus Norepinephrine for Cardiogenic Shock After Acute Myocardial Infarction (OptimaCC). J Am Coll Cardiol. 2018;72(2):173-182. doi:10.1016/j.jacc.2018.04.051. PMID: 29976291.' },
  { num: 37, text: 'Wiviott SD, Braunwald E, McCabe CH, et al.; TRITON-TIMI 38 Investigators. Prasugrel versus Clopidogrel in Patients with Acute Coronary Syndromes. N Engl J Med. 2007;357(20):2001-2015. doi:10.1056/NEJMoa0706482. PMID: 17982182.' },
  { num: 38, text: 'Bainey KR, Welsh RC, Zheng Y, et al. Pharmaco-Invasive Strategy With Half-Dose Tenecteplase in Patients With STEMI: Prespecified Pooled Analysis of Patients Aged \u226575 Years in STREAM-1 and 2. Circ Cardiovasc Interv. 2024;17(12):e014251. doi:10.1161/CIRCINTERVENTIONS.124.014251. PMID: 39689189.' },
  { num: 39, text: 'Sabatine MS, Cannon CP, Gibson CM, et al.; CLARITY-TIMI 28 Investigators. Addition of Clopidogrel to Aspirin and Fibrinolytic Therapy for Myocardial Infarction with ST-Segment Elevation. N Engl J Med. 2005;352(12):1179-1189. doi:10.1056/NEJMoa050522.' },
  { num: 40, text: 'Chen ZM, Jiang LX, Chen YP, et al.; COMMIT Collaborative Group. Addition of clopidogrel to aspirin in 45,852 patients with acute myocardial infarction: randomised placebo-controlled trial. Lancet. 2005;366(9497):1607-1621. doi:10.1016/S0140-6736(05)67660-X.' },
];

// -------------------------------------------------------------------
// Clinical Notes (for reference table)
// -------------------------------------------------------------------

export const STEMI_CLINICAL_NOTES: string[] = [
  'Chest pain + diaphoresis has the highest likelihood ratio and positive predictive value for STEMI among ACS symptoms.',
  'STEMI is an ECG diagnosis \u2014 do NOT wait for troponin results. A negative troponin does not rule out STEMI.',
  '8% of STEMIs are identified only on repeat ECG. Obtain serial ECGs q15-30 min if initial ECG is nondiagnostic but clinical suspicion remains high.',
  'Posterior STEMI (LCx occlusion) accounts for ~3% of acute MIs and is frequently missed. Obtain posterior leads V7-V9 when V1-V3 show ST depression with upright T waves.',
  'In LBBB: Sgarbossa score \u22653 has 98% specificity for STEMI. Modified Sgarbossa (ST/S ratio < -0.25) outperforms the original 3rd criterion.',
  'Routine oxygen in non-hypoxic STEMI patients provides no benefit and may increase infarct size. Administer O2 only if SpO2 <90%.',
  'Morphine delays absorption of P2Y12 inhibitors (ticagrelor, clopidogrel) and was associated with higher mortality in the observational CRUSADE registry. Use only for refractory pain.',
  'AIVR (accelerated idioventricular rhythm) after reperfusion is benign and self-limited. Treating with antidysrhythmics may cause hemodynamic collapse.',
  '33-50% of inferior STEMIs involve the right ventricle. Get right-sided leads. Avoid nitrates and diuretics \u2014 these patients are volume-dependent.',
  'Age alone is NOT a reason to withhold reperfusion therapy. Consider half-dose tenecteplase for patients >75 years to reduce ICH risk.',
  'Cocaine-associated STEMI: PCI preferred over fibrinolysis. Avoid pure beta-blockers (unopposed alpha). Use benzodiazepines for symptom control.',
  'Pericarditis mimics STEMI but shows diffuse concave STE without reciprocal changes, PR depression, and chest pain worsened by supine position.',
];
