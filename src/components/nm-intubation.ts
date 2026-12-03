// Neuromuscular respiratory failure: intubation decision tool (GBS, myasthenic crisis, botulism).
// No summed score: none is validated. Tiers come from the sources cited below (EAN/PNS 2023, Lawn 2001,
// CDC 2021, Godoy 2013). Pure compute is exported so it can be tested without the DOM.
// Registration: 'nm-intubation' in CALCULATORS (calculator.ts).

import type { CalculatorDefinition } from './calculator.js';

/** Select values for the condition field. */
export const NM_CONDITIONS: Record<number, string> = { 0: 'None selected', 1: 'Guillain-Barre', 2: 'Myasthenic crisis', 3: 'Botulism' };

export interface NmInput {
  condition: number;
  fvc: number; // mL/kg, 0 = not entered
  nif: number; // cmH2O, either sign, 0 = not entered
  mep: number; // cmH2O, 0 = not entered
  fvcFall: boolean;
  fvcHalf: boolean;
  gasAbnormal: boolean;
  airway: boolean; // cannot protect airway
  weakCough: boolean; // weak cough or bulbar weakness
  staccato: boolean;
  accessory: boolean;
  paradoxical: boolean;
  neckFlexor: boolean;
  sbc: boolean;
  rapid: boolean;
}

export interface NmAssessment {
  tier: 1 | 2 | 3;
  /** Reasons the tier was reached, in display order. */
  reasons: string[];
}

const mag = (n: number): number => Math.abs(n);

export function assessNm(i: NmInput): NmAssessment {
  const t1: string[] = [];
  if (i.fvc > 0 && i.fvc <= 20) t1.push(`FVC ${i.fvc} mL/kg (20 or less)`);
  if (i.fvcHalf) t1.push('FVC fall of 50% in under 24 h (EAN/PNS 2023: likely needs ventilation)');
  if (i.gasAbnormal) t1.push('hypoxemia or hypercapnia');
  if (i.airway) t1.push('cannot protect the airway or clear secretions');
  if (t1.length) return { tier: 1, reasons: t1 };

  const t2: string[] = [];
  if (i.nif !== 0 && mag(i.nif) < 40) t2.push('NIF weaker than -40 cmH2O (EAN/PNS 2023: elective ventilation should be considered imminently; Lawn 2001 used -30)');
  if (i.mep !== 0 && mag(i.mep) < 40) t2.push(`MEP ${i.mep} cmH2O (below 40)`);
  if (i.fvcFall) t2.push('FVC fall of more than 30% from baseline');
  if (i.weakCough) t2.push('weak cough or bulbar weakness');
  if (i.staccato) t2.push('staccato speech or breathless when talking');
  if (i.accessory) t2.push('accessory muscle use');
  if (i.paradoxical) t2.push('paradoxical (abdominal) breathing');
  if (i.neckFlexor) t2.push('neck flexor weakness');
  if (i.sbc) t2.push('single-breath count under 20');
  if (i.rapid) t2.push('rapid progression over hours');
  return t2.length ? { tier: 2, reasons: t2 } : { tier: 3, reasons: [] };
}

const CONDITION_NOTES: Record<number, string> = {
  0: '**CONDITION:** Pick the condition above for GBS, MG or botulism notes.',
  1: '**GUILLAIN-BARRE:** Check [EGRIS / mEGRIS](#/calculator/gbs-egris) at admission to estimate the risk of needing ventilation (mEGRIS: EAN/PNS 2023 advises using it). Noninvasive ventilation (BiPAP) is typically unsuccessful in GBS and can be dangerous (Rabinstein 2016). EAN/PNS 2023: check FVC 3 to 6 times a day, about every 4 hours while the patient is still declining.',
  2: '**MYASTHENIC CRISIS:** BiPAP may avoid intubation if there is no hypercapnia. A PaCO2 above 45 mmHg at BiPAP start (Seneviratne 2008) or above 50 mmHg (Rabinstein 2002) predicted BiPAP failure; the larger 2008 series supports 45. Hypercapnia usually appears before hypoxemia, and the threshold for intubation should be low (Godoy 2013).',
  3: '**BOTULISM:** The CDC 2021 guideline gives no botulism-specific FVC or NIF thresholds and borrows these GBS and MG values. Rapid progression over hours is highest risk. Airway compromise from cranial nerve weakness (pooled secretions, pharyngeal collapse) can come before diaphragm weakness.',
};

const PITFALLS =
  '**PITFALLS (ALL CONDITIONS):**\n• SpO2 and blood gases are late signs: hypoxia and hypercapnia may not develop until late respiratory failure (CDC 2021). Do not wait for them.\n• Facial weakness can prevent a mouthpiece seal: use a face mask device for spirometry (CDC 2021).\n• Values depend on effort and can fluctuate; serial measurements are more helpful than a single one (CDC 2021, Godoy 2013).';

const EVIDENCE =
  '**ABOUT THE NUMBERS:** FVC 20 mL/kg, NIF -30 cmH2O and MEP 40 cmH2O were associated with progression to respiratory failure in GBS (Lawn 2001, abstract). These threshold values have not been established through prospective studies (Godoy 2013). Treat them as warning markers alongside the bedside exam, not as a validated rule.';

export const NM_INTUBATION_CALCULATOR: CalculatorDefinition = {
  id: 'nm-intubation',
  title: 'Intubate? Neuromuscular Respiratory Failure',
  subtitle: 'GBS, myasthenic crisis, botulism: clinical + bedside tests',
  description: 'How a clinician decides to intubate in neuromuscular respiratory failure. Pick the condition, tick every clinical sign present, and enter the bedside measurements you have. There is no summed score because none is validated: the result is a tier that follows the cited sources. Serial measurements matter more than any single value.',
  fields: [
    {
      name: 'condition',
      label: 'Condition',
      type: 'select',
      points: 0,
      hideOptionPoints: true,
      description: 'Changes the condition-specific notes under the result.',
      selectOptions: [
        { label: 'Select condition', points: 0 },
        { label: 'Guillain-Barre syndrome', points: 1 },
        { label: 'Myasthenic crisis', points: 2 },
        { label: 'Botulism', points: 3 },
      ],
    },
    { name: 'airway', label: 'Cannot clear secretions or protect the airway', type: 'toggle', points: 1, description: 'Pooling of secretions, or bulbar dysfunction with confirmed aspiration.' },
    { name: 'weakCough', label: 'Weak cough or bulbar weakness', type: 'toggle', points: 1, description: 'Weak cough, dysphagia, nasal speech, jaw or tongue weakness.' },
    { name: 'staccato', label: 'Staccato speech or breathless when talking', type: 'toggle', points: 1 },
    { name: 'accessory', label: 'Accessory muscle use', type: 'toggle', points: 1 },
    { name: 'paradoxical', label: 'Paradoxical (abdominal) breathing', type: 'toggle', points: 1 },
    { name: 'neckFlexor', label: 'Neck flexor weakness', type: 'toggle', points: 1 },
    { name: 'sbc', label: 'Single-breath count under 20', type: 'toggle', points: 1, description: 'Cannot count out loud from 1 to 20 in one breath (EAN/PNS 2023 cue to escalate).' },
    { name: 'rapid', label: 'Rapid progression over hours', type: 'toggle', points: 1, description: 'Highest-risk pattern in botulism (CDC 2021).' },
    { name: 'fvc', label: 'FVC', type: 'number', points: 0, valueIsPoints: true, unit: 'mL/kg', description: 'Forced vital capacity per kg. Leave at 0 if not measured.' },
    { name: 'nif', label: 'NIF / MIP', type: 'number', points: 0, valueIsPoints: true, allowNegative: true, unit: 'cmH2O', description: 'Negative inspiratory force. Enter it as a negative number (for example -35) or as the magnitude (35): the tool compares the absolute value, and below 40 means weaker than -40. Leave at 0 if not measured.' },
    { name: 'mep', label: 'MEP', type: 'number', points: 0, valueIsPoints: true, unit: 'cmH2O', description: 'Maximum expiratory pressure. Leave at 0 if not measured.' },
    { name: 'fvcFall', label: 'FVC fell more than 30% from baseline', type: 'toggle', points: 1, description: 'Fall of more than 30% in 24 hours: EAN/PNS 2023 advises immediate ICU transfer.' },
    { name: 'fvcHalf', label: 'FVC fell 50% or more in under 24 h', type: 'toggle', points: 1, description: 'EAN/PNS 2023: likely needs ventilation.' },
    { name: 'gasAbnormal', label: 'Hypoxemia or hypercapnia', type: 'toggle', points: 1, description: 'Both are late signs. If present, treat as respiratory failure.' },
  ],
  results: [],
  thresholdNote: 'Tier 1: FVC 20 mL/kg or less, FVC fall of 50% or more in under 24 h, hypoxemia or hypercapnia, or cannot protect the airway. Tier 2: NIF weaker than -40 cmH2O (EAN/PNS 2023; Lawn 2001 used -30), MEP below 40 cmH2O, FVC fall over 30%, or any clinical sign. Tier 3: none of these. NIF is compared as an absolute value, so -35 and 35 are treated the same. Note: EAN/PNS 2023 states MIP below 40 and MEP below 30 (reversed from Lawn 2001); this tool uses the Lawn values. These thresholds have not been established through prospective studies.',
  citations: [
    'van Doorn PA, Van den Bergh PYK, Hadden RDM, et al. European Academy of Neurology/Peripheral Nerve Society Guideline on diagnosis and treatment of Guillain-Barre syndrome. Eur J Neurol. 2023;30(12):3646-3674. doi:10.1111/ene.16073. PMID: 37814552.',
    'Lawn ND, Fletcher DD, Henderson RD, Wolter TD, Wijdicks EFM. Anticipating mechanical ventilation in Guillain-Barre syndrome. Arch Neurol. 2001;58(6):893-898. doi:10.1001/archneur.58.6.893. PMID: 11405803.',
    'Rao AK, Sobel J, Chatham-Stephens K, Luquez C. Clinical Guidelines for Diagnosis and Treatment of Botulism, 2021. MMWR Recomm Rep. 2021;70(RR-2):1-30. doi:10.15585/mmwr.rr7002a1. PMID: 33956777.',
    'Godoy DA, Mello LJ, Masotti L, Di Napoli M. The myasthenic patient in crisis: an update of the management in Neurointensive Care Unit. Arq Neuropsiquiatr. 2013;71(9A):627-639. doi:10.1590/0004-282X20130108. PMID: 24141444.',
    'Walgaard C, Lingsma HF, Ruts L, et al. Prediction of respiratory insufficiency in Guillain-Barre syndrome. Ann Neurol. 2010;67(6):781-787. doi:10.1002/ana.21976. PMID: 20517939.',
    'Luijten LWG, Doets AY, Arends S, et al. Modified Erasmus GBS Respiratory Insufficiency Score (mEGRIS). J Neurol Neurosurg Psychiatry. 2023;94(4):300-308. doi:10.1136/jnnp-2022-329937. PMID: 36428088.',
    'Seneviratne J, Mandrekar J, Wijdicks EFM, Rabinstein AA. Noninvasive ventilation in myasthenic crisis. Arch Neurol. 2008;65(1):54-58. doi:10.1001/archneurol.2007.1. PMID: 18195139.',
    'Rabinstein A, Wijdicks EFM. BiPAP in acute respiratory failure due to myasthenic crisis may prevent intubation. Neurology. 2002;59(10):1647-1649. doi:10.1212/01.wnl.0000033797.79530.16. PMID: 12451217.',
    'Rabinstein AA. Noninvasive ventilation for neuromuscular respiratory failure: when to use and when to avoid. Curr Opin Crit Care. 2016;22(2):94-99. doi:10.1097/MCC.0000000000000284. PMID: 26872323.',
  ],
  computeResult: (values: Record<string, number>) => {
    const cond = NM_CONDITIONS[values['condition'] || 0] ? (values['condition'] || 0) : 0;
    const on = (k: string): boolean => (values[k] || 0) > 0;
    const a = assessNm({
      condition: cond,
      fvc: values['fvc'] || 0,
      nif: values['nif'] || 0,
      mep: values['mep'] || 0,
      fvcFall: on('fvcFall'),
      fvcHalf: on('fvcHalf'),
      gasAbnormal: on('gasAbnormal'),
      airway: on('airway'),
      weakCough: on('weakCough'),
      staccato: on('staccato'),
      accessory: on('accessory'),
      paradoxical: on('paradoxical'),
      neckFlexor: on('neckFlexor'),
      sbc: on('sbc'),
      rapid: on('rapid'),
    });
    const nothingMeasured = !(values['fvc'] || 0) && !(values['nif'] || 0) && !(values['mep'] || 0);
    const why = a.reasons.map(r => `• ${r}`).join('\n');
    const tail = `\n\n${CONDITION_NOTES[cond]}\n\n${PITFALLS}\n\n${EVIDENCE}`;

    if (a.tier === 1) {
      return {
        value: 'Tier 1',
        label: 'INTUBATION THRESHOLD REACHED',
        description: `**WHY:**\n${why}\n\n**PLAN:** Plan controlled intubation. FVC 20 mL/kg or less is the point at which EAN/PNS 2023 advises considering elective ventilation. Do not wait for blood gas changes: they are late (CDC 2021).${tail}`,
        colorVar: '--color-danger',
      };
    }
    if (a.tier === 2) {
      return {
        value: 'Tier 2',
        label: 'HIGH RISK, ICU NOW',
        description: `**WHY:**\n${why}\n\n**PLAN:** ICU-level monitoring with frequent serial FVC and NIF. FVC fall over 30% in 24 h: immediate ICU transfer; 50% fall in under 24 h: likely needs ventilation (EAN/PNS 2023). Re-score with every new measurement.${tail}`,
        colorVar: '--color-warning',
      };
    }
    return {
      value: 'Tier 3',
      label: 'NOT AT THRESHOLD',
      description: `**PLAN:** ${nothingMeasured ? 'Nothing measured yet. Enter FVC and NIF; the trend matters more than one value. ' : ''}No tick or measurement above is past a threshold. Keep serial FVC and NIF: the trend matters more than one value, and these conditions can deteriorate quickly. Re-score with every new measurement.${tail}`,
      colorVar: '--color-primary',
    };
  },
};
