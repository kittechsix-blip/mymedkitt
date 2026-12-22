import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const HYPERCAPNIC_RESPIRATORY_FAILURE_NODES: DecisionNode[] = [
  // MODULE 1: BLOOD GAS
  {
    id: 'hypercapnic-respiratory-failure-start',
    type: 'question',
    module: 1,
    title: 'Controlled Oxygen and a Blood Gas Now',
    body: '**Give controlled oxygen to SpO\u2082 88\u201392% and get a blood gas now.** This target is for COPD or other risk factors for hypercapnic failure. [2] A patient in respiratory arrest, or about to arrest, needs ventilation first.\n\nDrowsiness or falling oxygen saturation can signal carbon dioxide retention.\n\nIs the patient in respiratory arrest or about to arrest?',
    citation: [1, 2],
    safetyLevel: 'critical',
    options: [
      {
        label: 'Respiratory arrest or about to arrest',
        next: 'hypercapnic-respiratory-failure-intubate',
        urgency: 'critical',
      },
      {
        label: 'Neither',
        description: 'Controlled oxygen and blood gas',
        next: 'hypercapnic-respiratory-failure-gas',
      },
    ],
  },
  {
    id: 'hypercapnic-respiratory-failure-gas',
    type: 'info',
    module: 1,
    title: 'Get a Blood Gas',
    body: 'A normal pulse oximetry reading does not remove the need for a blood gas.\n\n**Definition**\nAcute hypercapnic respiratory failure is conventionally pH <7.35 with PCO\u2082 >49 mm Hg (6.5 kPa).\n\n**Venous gas**\n\n| Venous value | How to use it |\n|---|---|\n| PCO\u2082 45 mm Hg | Potential ED screening cutoff: 100% sensitivity for hypercarbia in the derivation study |\n| PCO\u2082 to measure hypercapnia | Does not replace arterial: use an arterial sample |\n| pH in COPD exacerbation | Agrees well with arterial pH |',
    citation: [1, 2, 8, 9],
    next: 'hypercapnic-respiratory-failure-oxygen',
  },

  // MODULE 2: CONTROLLED OXYGEN
  {
    id: 'hypercapnic-respiratory-failure-oxygen',
    type: 'info',
    module: 2,
    title: 'Give Controlled Oxygen',
    body: 'In COPD or with other risk factors for hypercapnic failure, target SpO\u2082 88\u201392% while awaiting blood gas results.\n\n**Before blood gas results**\n\n| Device | Flow |\n|---|---|\n| 24% Venturi mask | 2\u20133 L/min |\n| Nasal cannula | 1\u20132 L/min |\n\n**Recheck**\nRepeat the blood gas after 30\u201360 min, or sooner if the patient deteriorates.\n\n**Weaning**\nDo not stop oxygen abruptly: sudden cessation can cause life-threatening rebound hypoxemia. Step it down.\n\nIn a randomized prehospital trial of presumed COPD exacerbation, mortality was 9% with high flow oxygen and 4% with titrated oxygen.',
    citation: [2, 10],
    safetyLevel: 'warning',
    next: 'hypercapnic-respiratory-failure-cause',
  },
  {
    id: 'hypercapnic-respiratory-failure-cause',
    type: 'question',
    module: 2,
    title: 'Which Cause Are You Working Up?',
    body: 'More than one may apply. Asthma changes the plan: maximal asthma treatment, the attending or ICU, and a BiPAP trial if the patient is alert and can protect the airway.',
    citation: [1, 5, 6, 14],
    options: [
      { label: 'COPD exacerbation', next: 'hypercapnic-respiratory-failure-copd' },
      { label: 'Asthma exacerbation', next: 'hypercapnic-respiratory-failure-asthma' },
      { label: 'Cardiogenic pulmonary edema', next: 'hypercapnic-respiratory-failure-edema' },
      { label: 'Obesity hypoventilation', next: 'hypercapnic-respiratory-failure-ohs' },
      { label: 'Neuromuscular or chest wall disease', next: 'hypercapnic-respiratory-failure-nmd' },
      { label: 'Opioid or sedative hypoventilation', next: 'hypercapnic-respiratory-failure-opioid' },
      { label: 'Cause not yet clear', next: 'hypercapnic-respiratory-failure-unclear' },
    ],
  },
  {
    id: 'hypercapnic-respiratory-failure-unclear',
    type: 'info',
    module: 2,
    title: 'Cause Not Yet Clear',
    body: 'Obtain a chest radiograph, but do not delay NIV for it in severe acidosis.\n\n| Cause | What to check |\n|---|---|\n| COPD | History of COPD, venous or arterial pH |\n| Asthma | History of asthma |\n| Pulmonary edema | Signs of acute cardiogenic edema |\n| Obesity hypoventilation | BMI, sleep-disordered breathing, awake daytime hypercapnia |\n| Neuromuscular or chest wall | Vital capacity, respiratory rate, bulbar function |\n| Opioid or sedative | Exposure history |',
    citation: [1, 5, 6, 8, 13, 14],
    next: 'hypercapnic-respiratory-failure-recheck',
  },

  // MODULE 5: COPD DRUG TREATMENT
  {
    id: 'hypercapnic-respiratory-failure-copd',
    type: 'info',
    module: 5,
    title: 'COPD Exacerbation: Drug Treatment',
    body: '| Drug | Dose | When |\n|---|---|---|\n| [Albuterol](#/drug/albuterol-neb) | 2.5 mg air-driven nebulizer | COPD exacerbation |\n| [Ipratropium](#/drug/ipratropium-neb) | 0.5 mg air-driven nebulizer | Add if the first albuterol dose was ineffective |\n| [Prednisone](#/drug/prednisone) | 40 mg daily for 5 days | Systemic steroid course |\n\nIf a nebulizer must be oxygen driven in known COPD, limit it to 6 min.\n\nA 5-day systemic steroid course was noninferior to a 14-day course.\n\n[COPD Exacerbation](#/tree/copd-exacerbation)',
    citation: [2, 4, 12],
    next: 'hypercapnic-respiratory-failure-recheck',
  },
  {
    id: 'hypercapnic-respiratory-failure-recheck',
    type: 'question',
    module: 2,
    title: 'Repeat Gas: Is NIV Indicated?',
    body: 'Start NIV when pH <7.35 and PCO\u2082 >49 mm Hg (6.5 kPa) persist or develop despite optimal medical therapy.\n\nStart NIV with targeted oxygen if respiratory acidosis lasts more than 30 min.\n\nSevere acidosis alone does not rule out a trial of NIV.',
    citation: [1, 2],
    options: [
      {
        label: 'Respiratory acidosis persists or develops',
        next: 'hypercapnic-respiratory-failure-niv-check',
        urgency: 'urgent',
      },
      {
        label: 'No respiratory acidosis',
        next: 'hypercapnic-respiratory-failure-no-acidosis',
      },
    ],
  },
  {
    id: 'hypercapnic-respiratory-failure-no-acidosis',
    type: 'result',
    module: 8,
    title: 'No Respiratory Acidosis Now',
    body: 'Repeat the blood gas after 30\u201360 min, or sooner if the patient deteriorates. Do not stop oxygen abruptly.\n\n[NIV contraindications](#/tree/hypercapnic-respiratory-failure/node/hypercapnic-respiratory-failure-niv-check) if acidosis develops.',
    citation: [1, 2],
    recommendation: 'Continue controlled oxygen and medical therapy. Start NIV if pH <7.35 with PCO\u2082 >49 mm Hg (6.5 kPa) develops despite optimal therapy.',
    confidence: 'recommended',
  },

  // MODULE 6: OBESITY, NEUROMUSCULAR AND OPIOID CAUSES
  {
    id: 'hypercapnic-respiratory-failure-ohs',
    type: 'info',
    module: 6,
    title: 'Obesity Hypoventilation',
    body: 'Suspect it when BMI is \u2265 30 kg/m\u00B2 with sleep-disordered breathing and awake daytime hypercapnia.\n\n**NIV**\nIn acute hypercapnic failure, start NIV using the same criteria as for a COPD exacerbation.\n\nHigh pressures are commonly needed, for example IPAP >30 and EPAP >8 cmH\u2082O.',
    citation: [1, 5],
    next: 'hypercapnic-respiratory-failure-recheck',
  },
  {
    id: 'hypercapnic-respiratory-failure-nmd',
    type: 'info',
    module: 6,
    title: 'Neuromuscular and Chest Wall Disease',
    body: 'NIV should almost always be trialed in the acutely unwell patient with hypercapnia.\n\nIn acute illness, consider NIV when vital capacity is known to be <1 L and respiratory rate is >20.\n\nBulbar dysfunction makes NIV failure more likely.\n\nDeterioration may be rapid or sudden: a step-down unit or ICU is more appropriate.\n\n**Guillain-Barr\u00E9 syndrome**\nVital capacity below 20 mL/kg was associated with progression to respiratory failure. [Guillain-Barr\u00E9](#/tree/guillain-barre)',
    citation: [1, 13],
    safetyLevel: 'warning',
    next: 'hypercapnic-respiratory-failure-niv-check',
  },
  {
    id: 'hypercapnic-respiratory-failure-opioid',
    type: 'question',
    module: 6,
    title: 'Opioid or Sedative Hypoventilation',
    body: 'In opioid toxicity, intravenous [naloxone](#/drug/naloxone/opioid toxicity) may need repeating every 2 to 3 minutes until breathing is satisfactory. Doses: [Opioid toxicity](#/tree/opioid-toxicity/node/opioid-toxicity-population)',
    citation: [6],
    options: [
      {
        label: 'Opioid toxicity, breathing now satisfactory',
        next: 'hypercapnic-respiratory-failure-opioid-monitor',
      },
      {
        label: 'Breathing still inadequate, or cause is not an opioid',
        next: 'hypercapnic-respiratory-failure-recheck',
        urgency: 'urgent',
      },
    ],
  },
  {
    id: 'hypercapnic-respiratory-failure-opioid-monitor',
    type: 'result',
    module: 8,
    title: 'Monitor for Recurrent Opioid Toxicity',
    body: 'Observation time: [Opioid toxicity](#/tree/opioid-toxicity/node/opioid-toxicity-exposure). It depends on the opioid and the route, and it is counted from the last naloxone dose or the end of the infusion. Long-acting and sustained-release opioids need longer.\n\nIf respiratory depression recurs or a naloxone infusion is needed: [admit](#/tree/opioid-toxicity/node/opioid-toxicity-admit)',
    citation: [6],
    recommendation: 'Keep monitoring breathing and consciousness for recurrent toxicity. Use the observation times in Opioid Toxicity before any discharge.',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // MODULE 7: ASTHMA AND PULMONARY EDEMA
  {
    id: 'hypercapnic-respiratory-failure-asthma',
    type: 'question',
    module: 7,
    title: 'Asthma With Hypercapnia: Get Help Now',
    body: '**Involve the attending or ICU now. Do not let BiPAP delay intubation.**\n\n**Start a BiPAP trial**\n\u2022 Alert patient who can protect the airway\n\u2022 Alongside maximal asthma treatment\n\u2022 Check [indications and contraindications](#/tree/asthma-exacerbation/node/asthma-bipap-indications) first\n\u2022 Set it up with the [asthma BiPAP settings](#/tree/asthma-exacerbation/node/asthma-bipap-settings)\n\u2022 Recheck the patient and a blood gas at 30\u201360 minutes\n\u2022 Stop and intubate for fatigue despite BiPAP, rapidly rising pCO2 with acidosis, severe hypoxemia, obtundation, or a patient who cannot tolerate BiPAP: [asthma intubation decision](#/tree/asthma-exacerbation/node/asthma-intubation-indications)\n\nThe BTS/ICS guideline advises against NIV for acute asthma with hypercapnia. [1]',
    citation: [1],
    safetyLevel: 'critical',
    options: [
      {
        label: 'Cannot protect the airway, or intubation needed',
        next: 'hypercapnic-respiratory-failure-intubate',
        urgency: 'critical',
      },
      {
        label: 'Alert and protecting the airway: BiPAP trial',
        next: 'hypercapnic-respiratory-failure-asthma-treat',
      },
    ],
  },
  {
    id: 'hypercapnic-respiratory-failure-asthma-treat',
    type: 'result',
    module: 7,
    title: 'Asthma: BiPAP Trial With Maximal Treatment',
    body: 'Treatment: [Asthma Exacerbation](#/tree/asthma-exacerbation). Start the BiPAP trial with the [asthma BiPAP settings](#/tree/asthma-exacerbation/node/asthma-bipap-settings).\n\nRecheck the patient and a blood gas at 30\u201360 minutes. Stop and intubate for fatigue despite BiPAP, rapidly rising pCO2 with acidosis, severe hypoxemia, obtundation, or a patient who cannot tolerate BiPAP: [asthma intubation decision](#/tree/asthma-exacerbation/node/asthma-intubation-indications).\n\nThe BTS/ICS guideline advises against NIV here. [1]',
    citation: [1],
    recommendation: 'Give maximal asthma treatment plus a BiPAP trial if alert and protecting the airway, with the attending or ICU involved. BiPAP never delays intubation: stop and intubate if worsening.',
    safetyLevel: 'critical',
    confidence: 'recommended',
  },
  {
    id: 'hypercapnic-respiratory-failure-edema',
    type: 'info',
    module: 7,
    title: 'Acute Cardiogenic Pulmonary Edema',
    body: 'Noninvasive ventilation improves respiratory distress and metabolic disturbance faster than standard oxygen.\n\n[CHF Exacerbation](#/tree/chf-exacerbation)',
    citation: [14],
    next: 'hypercapnic-respiratory-failure-niv-check',
  },

  // MODULE 3: NIV
  {
    id: 'hypercapnic-respiratory-failure-niv-check',
    type: 'question',
    module: 3,
    title: 'Any Contraindication to NIV?',
    body: '| Contraindication | Type |\n|---|---|\n| Fixed upper airway obstruction | Absolute |\n| Facial burns, trauma or surgery | Absolute |\n| Inability to protect the airway | Relative |\n\nAcute asthma: see [asthma with hypercapnia](#/node/hypercapnic-respiratory-failure-asthma) first. BiPAP trial if alert and protecting the airway; the BTS/ICS guideline advises against it. [1]',
    citation: [1, 3],
    safetyLevel: 'warning',
    options: [
      {
        label: 'Absolute contraindication',
        next: 'hypercapnic-respiratory-failure-intubate',
        urgency: 'critical',
      },
      {
        label: 'Cannot protect the airway',
        next: 'hypercapnic-respiratory-failure-niv-relative',
        urgency: 'urgent',
      },
      {
        label: 'Neither present',
        next: 'hypercapnic-respiratory-failure-niv-start',
      },
    ],
  },
  {
    id: 'hypercapnic-respiratory-failure-niv-relative',
    type: 'question',
    module: 3,
    title: 'Airway Not Protected: NIV or Intubation?',
    body: 'Inability to protect the airway is a relative contraindication to NIV.\n\nDepressed consciousness with GCS <8 is an indication for invasive ventilation.',
    citation: [1, 3],
    safetyLevel: 'warning',
    options: [
      {
        label: 'Invasive ventilation',
        next: 'hypercapnic-respiratory-failure-intubate',
        urgency: 'critical',
      },
      {
        label: 'NIV trial despite the relative contraindication',
        next: 'hypercapnic-respiratory-failure-niv-start',
      },
    ],
  },
  {
    id: 'hypercapnic-respiratory-failure-niv-start',
    type: 'info',
    module: 3,
    title: 'Start and Titrate NIV',
    body: '| Item | What to do |\n|---|---|\n| Interface | Full face mask should usually be first |\n| Pressure support | Titrate in 2\u20134 cmH\u2082O steps every 5\u201310 minutes |\n| Oxygen saturation | Monitor continuously |\n| Arterial gas | At 1 hour, and every 4\u20136 hours after that |\n| Chest radiograph | Obtain, but do not delay NIV for it in severe acidosis |\n\n**High-flow nasal cannula**\nDo not substitute it for NIV as first support in moderate hypercapnic COPD failure. It was not shown to be non-inferior and had more treatment failure; intubation was 14.2% vs 5.4% with NIV.\n\n**Why start early**\nIn COPD with mild to moderate acidosis, in-hospital mortality was 10% with early NIV and 20% with standard care.',
    citation: [1, 3, 7, 11],
    next: 'hypercapnic-respiratory-failure-niv-response',
  },
  {
    id: 'hypercapnic-respiratory-failure-niv-response',
    type: 'question',
    module: 3,
    title: 'Response to NIV at 1 Hour',
    body: 'Repeat the arterial gas 1 hour after starting NIV.\n\nOptimize NIV delivery before judging that acidosis has not responded.',
    citation: [1, 3],
    options: [
      {
        label: 'Improving',
        next: 'hypercapnic-respiratory-failure-disposition',
      },
      {
        label: 'No improvement after one hour',
        next: 'hypercapnic-respiratory-failure-escalate',
        urgency: 'urgent',
      },
      {
        label: 'Indication for invasive ventilation',
        next: 'hypercapnic-respiratory-failure-intubate',
        urgency: 'critical',
      },
    ],
  },

  // MODULE 4: NIV FAILURE AND INTUBATION
  {
    id: 'hypercapnic-respiratory-failure-escalate',
    type: 'question',
    module: 4,
    title: 'NIV Not Working: What Are the Goals of Care?',
    body: 'If there is no improvement after one hour, consider discussing with the ICU, unless goals of care limit treatment to NIV.\n\nConsider invasive ventilation when acidosis persists or worsens despite optimized NIV.',
    citation: [1, 3],
    safetyLevel: 'warning',
    options: [
      {
        label: 'Goals of care: NIV, no intubation',
        next: 'hypercapnic-respiratory-failure-ceiling',
      },
      {
        label: 'Invasive ventilation indicated',
        next: 'hypercapnic-respiratory-failure-intubate',
        urgency: 'critical',
      },
      {
        label: 'Escalation possible, not yet intubating',
        next: 'hypercapnic-respiratory-failure-icu',
        urgency: 'urgent',
      },
    ],
  },
  {
    id: 'hypercapnic-respiratory-failure-ceiling',
    type: 'result',
    module: 8,
    title: 'Goals of Care: NIV, No Intubation',
    body: 'Monitor oxygen saturation continuously and repeat the arterial gas every 4\u20136 hours.',
    citation: [1, 3],
    recommendation: 'Continue optimized NIV within the agreed goals of care.',
    confidence: 'consider',
  },
  {
    id: 'hypercapnic-respiratory-failure-icu',
    type: 'result',
    module: 8,
    title: 'Discuss With the ICU',
    body: 'Optimize NIV delivery and repeat the arterial gas.\n\n[Invasive ventilation indications](#/tree/hypercapnic-respiratory-failure/node/hypercapnic-respiratory-failure-intubate)',
    citation: [1, 3],
    recommendation: 'Discuss with the ICU now. Consider invasive ventilation if acidosis persists or worsens despite optimized NIV.',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'hypercapnic-respiratory-failure-intubate',
    type: 'question',
    module: 4,
    title: 'Is Invasive Ventilation Indicated?',
    body: '| Indication | Detail |\n|---|---|\n| Respiratory arrest, or about to arrest | Intubate unless there is rapid recovery |\n| pH on NIV | Persisting pH <7.15, or falling pH despite NIV |\n| Acidosis | Consider if persisting or worsening despite optimized NIV |\n| Consciousness | Depressed, GCS <8 |',
    citation: [1],
    safetyLevel: 'critical',
    options: [
      {
        label: 'Proceed with invasive ventilation',
        next: 'hypercapnic-respiratory-failure-ventilator',
        urgency: 'critical',
      },
      {
        label: 'Rapid recovery or no indication now: get a blood gas',
        next: 'hypercapnic-respiratory-failure-gas',
      },
    ],
  },
  {
    id: 'hypercapnic-respiratory-failure-ventilator',
    type: 'result',
    module: 4,
    title: 'Ventilator Settings in Obstructive Disease',
    body: '**These settings are only for obstructive disease (COPD, asthma).** They are not for neuromuscular disease, obesity hypoventilation, pulmonary edema or overdose: set the ventilator with the ICU. For ARDS, see [ARDS](#/tree/ards).\n\n| Setting | Target |\n|---|---|\n| I:E ratio | 1:3 or greater (long expiratory time) |\n| Rate | 10\u201315 breaths per minute |\n| pH with permissive hypercapnia | 7.2\u20137.25 |',
    citation: [1],
    recommendation: 'In obstructive disease, use a long expiratory time and a low rate. Permissive hypercapnia (pH 7.2\u20137.25) may be required to avoid high airway pressures.',
    safetyLevel: 'critical',
    confidence: 'recommended',
  },

  // MODULE 8: DISPOSITION
  {
    id: 'hypercapnic-respiratory-failure-disposition',
    type: 'question',
    module: 8,
    title: 'Improving on NIV: Disposition',
    body: 'Which of these applies to placement and discharge planning?',
    citation: [1, 5],
    options: [
      {
        label: 'Neuromuscular or chest wall disease',
        next: 'hypercapnic-respiratory-failure-dispo-nmd',
      },
      {
        label: 'Suspected obesity hypoventilation',
        next: 'hypercapnic-respiratory-failure-dispo-ohs',
      },
      {
        label: 'Neither',
        next: 'hypercapnic-respiratory-failure-dispo-niv',
      },
    ],
  },
  {
    id: 'hypercapnic-respiratory-failure-dispo-nmd',
    type: 'result',
    module: 8,
    title: 'Neuromuscular or Chest Wall Disease: Step-Down or ICU',
    body: 'Deterioration may be rapid or sudden. Bulbar dysfunction makes NIV failure more likely.',
    citation: [1],
    recommendation: 'Place in a step-down unit or ICU for therapy.',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'hypercapnic-respiratory-failure-dispo-ohs',
    type: 'result',
    module: 8,
    title: 'Suspected Obesity Hypoventilation',
    body: 'Monitor oxygen saturation continuously on NIV and repeat the arterial gas every 4\u20136 hours.\n\nHospitalized patients with respiratory failure and suspected obesity hypoventilation should be started on NIV therapy before discharge.',
    citation: [1, 3, 5],
    recommendation: 'A hospitalized patient with respiratory failure and suspected obesity hypoventilation should be started on NIV before discharge.',
    confidence: 'recommended',
  },
  {
    id: 'hypercapnic-respiratory-failure-dispo-niv',
    type: 'result',
    module: 8,
    title: 'Continue NIV With Monitoring',
    body: 'Monitor oxygen saturation continuously. Do not stop oxygen abruptly; step it down.\n\nIf acidosis persists or worsens, see [NIV failure](#/tree/hypercapnic-respiratory-failure/node/hypercapnic-respiratory-failure-escalate).',
    citation: [1, 2, 3],
    recommendation: 'Continue NIV with continuous oxygen saturation monitoring and repeat the arterial gas every 4\u20136 hours.',
    confidence: 'recommended',
  },
];

export const HYPERCAPNIC_RESPIRATORY_FAILURE_NODE_COUNT = HYPERCAPNIC_RESPIRATORY_FAILURE_NODES.length;

export const HYPERCAPNIC_RESPIRATORY_FAILURE_MODULE_LABELS = [
  'Blood Gas',
  'Oxygen',
  'NIV',
  'Intubation',
  'COPD Drugs',
  'Other Causes',
  'Asthma and Pulmonary Edema',
  'Disposition',
];

export const HYPERCAPNIC_RESPIRATORY_FAILURE_CRITICAL_ACTIONS = [
  {
    text: 'Get a blood gas; a normal SpO\u2082 does not remove the need.',
    nodeId: 'hypercapnic-respiratory-failure-gas',
  },
  {
    text: 'With hypercapnic risk, target SpO\u2082 88\u201392% until the gas is back.',
    nodeId: 'hypercapnic-respiratory-failure-oxygen',
  },
  {
    text: 'Start NIV for persisting respiratory acidosis after checking contraindications.',
    nodeId: 'hypercapnic-respiratory-failure-niv-check',
  },
  {
    text: 'Acute asthma with hypercapnia: BiPAP trial if alert and protecting the airway. Involve ICU; never delay intubation.',
    nodeId: 'hypercapnic-respiratory-failure-asthma',
  },
  {
    text: 'Persisting pH <7.15 or falling pH on NIV: invasive ventilation.',
    nodeId: 'hypercapnic-respiratory-failure-intubate',
  },
];

export const HYPERCAPNIC_RESPIRATORY_FAILURE_CITATIONS: Citation[] = [
  {
    num: 1,
    text: 'British Thoracic Society/Intensive Care Society Guideline for the ventilatory management of acute hypercapnic respiratory failure in adults (2016). https://pmc.ncbi.nlm.nih.gov/articles/PMC4800170/',
  },
  {
    num: 2,
    text: 'BTS Guideline for oxygen use in adults in healthcare and emergency settings (2017). https://pmc.ncbi.nlm.nih.gov/articles/PMC5531304/',
  },
  {
    num: 3,
    text: 'Non-Invasive Ventilation in Adults with Acute Hypercapnic Respiratory Failure (NHS Lanarkshire). https://rightdecisions.scot.nhs.uk/nhsl-guidelines/respiratory/non-invasive-ventilation-in-adults-with-acute-hypercapnic-respiratory-failure',
  },
  {
    num: 4,
    text: 'Clinical Guidelines for Operations: COPD (UK Ministry of Defence). https://cgo.mod.uk/clinical-guidelines-for-operations/treatment-guidelines/general-medicine/copd/',
  },
  {
    num: 5,
    text: 'Evaluation and Management of Obesity Hypoventilation Syndrome: An Official American Thoracic Society Clinical Practice Guideline (2019). https://pmc.ncbi.nlm.nih.gov/articles/PMC6680300/',
  },
  {
    num: 6,
    text: 'Reversing an adult opioid overdose with naloxone in the medical setting (NHS Specialist Pharmacy Service). https://www.sps.nhs.uk/articles/reversing-an-adult-opioid-overdose-with-naloxone-in-the-medical-setting/',
  },
  {
    num: 7,
    text: 'High flow nasal cannula oxygen therapy versus non-invasive ventilation for acute exacerbations of COPD with acute-moderate hypercapnic respiratory failure: a randomized controlled non-inferiority trial (2024). https://pmc.ncbi.nlm.nih.gov/articles/PMC11264824/',
  },
  {
    num: 8,
    text: 'Using venous blood gas analysis in the assessment of COPD exacerbations: a prospective cohort study (2016). https://pmc.ncbi.nlm.nih.gov/articles/PMC4789825/',
  },
  {
    num: 9,
    text: 'Venous pCO(2) and pH can be used to screen for significant hypercarbia in emergency patients with acute respiratory disease (2002). https://pubmed.ncbi.nlm.nih.gov/11809551/',
  },
  {
    num: 10,
    text: 'Effect of high flow oxygen on mortality in chronic obstructive pulmonary disease patients in prehospital setting: randomised controlled trial (2010). https://pubmed.ncbi.nlm.nih.gov/20959284/',
  },
  {
    num: 11,
    text: 'Early use of non-invasive ventilation for acute exacerbations of chronic obstructive pulmonary disease on general respiratory wards: a multicentre randomised controlled trial (2000). https://pubmed.ncbi.nlm.nih.gov/10859037/',
  },
  {
    num: 12,
    text: 'Short-term vs conventional glucocorticoid therapy in acute exacerbations of chronic obstructive pulmonary disease: the REDUCE randomized clinical trial (2013). https://pubmed.ncbi.nlm.nih.gov/23695200/',
  },
  {
    num: 13,
    text: 'Anticipating mechanical ventilation in Guillain-Barr\u00E9 syndrome (2001). https://pubmed.ncbi.nlm.nih.gov/11405803/',
  },
  {
    num: 14,
    text: 'Noninvasive ventilation in acute cardiogenic pulmonary edema (2008). https://pubmed.ncbi.nlm.nih.gov/18614781/',
  },
];
