// myMedKitt: Facial Fractures tools. Jaw Rule and Orbit Check.
// Pure logic is exported so tests can call it. The calculators support a decision, they never make one. Nothing is stored or sent.
// Jaw Rule numbers: REDUCTION-I (Rozema 2022, n=280, CT/CBCT/OPT reference) and Alonso and Purcell 1995.
// Orbit Check sources: Kilgue 2025, Rohee-Traore 2026 (tense orbit), Burnstine 2003, Lin 2022, Saggese 2019 (entrapment), Allison 2020 (specific signs).

import type { CalculatorDefinition } from '../components/calculator.js';

// ---------------------------------------------------------------------------
// Jaw Rule
// ---------------------------------------------------------------------------

export type TongueBlade = 'notdone' | 'negative' | 'positive';

export interface JawInput {
  /** Pain on squeezing both angles of the jaw. */
  angular?: boolean;
  /** Pain on pushing up on the chin. */
  axial?: boolean;
  /** Bite that objectively does not meet. */
  malocclusion?: boolean;
  /** Tooth mobility, or missing or avulsed tooth. */
  tooth?: boolean;
  /** Palpable step-off along the jaw. */
  stepoff?: boolean;
  /** Numbness in the inferior alveolar nerve territory. */
  paresthesia?: boolean;
  /** Mouth opens only partly. */
  trismus?: boolean;
  /** Gum tear or bruise under the tongue. */
  intraoral?: boolean;
  tongueBlade?: TongueBlade;
  /** The examiner confirms every finding above was looked for and absent. */
  examDone?: boolean;
  child?: boolean;
}

export type JawVerdict = 'none' | 'likely' | 'positive' | 'clean-with-blade' | 'clean-no-blade' | 'incomplete';

export interface JawResult {
  verdict: JawVerdict;
  positives: string[];
}

export const TONGUE_BLADE_LINE =
  'Tongue blade (bite and twist): sensitivity 51.7% and specificity 95.0% in 280 patients with CT as the reference (REDUCTION-I); sensitivity 95.7% and specificity 63.5% in 1995 (Alonso and Purcell). The two studies disagree, so the tongue blade is never a stand-alone rule-out.';

export function jawRule(input: JawInput): JawResult {
  const positives: string[] = [];
  if (input.angular) positives.push('pain on squeezing the angles');
  if (input.axial) positives.push('pain on pushing up on the chin');
  if (input.malocclusion) positives.push('bite that does not meet');
  if (input.tooth) positives.push('loose or missing tooth');
  if (input.stepoff) positives.push('step-off');
  if (input.paresthesia) positives.push('lower-jaw numbness');
  if (input.trismus) positives.push('trismus (mouth opens only partly)');
  if (input.intraoral) positives.push('gum tear or bruise under the tongue');
  if (input.tongueBlade === 'positive') positives.push('positive tongue blade');
  if (positives.length === 0) {
    if (!input.examDone) return { verdict: 'none', positives };
    return { verdict: input.tongueBlade === 'negative' ? 'clean-with-blade' : 'clean-no-blade', positives };
  }
  const strong = input.stepoff || input.malocclusion || input.paresthesia;
  return { verdict: strong ? 'likely' : 'positive', positives };
}

const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');

export function jawRuleText(input: JawInput): { value: string; label: string; colorVar: string; description: string } {
  const r = jawRule(input);
  const kid = input.child
    ? '\n\n**CHILD:** in 29 children with jaw injuries, only 7 with fractures, angular pressure, chin pressure and the tongue blade each had 100% sensitivity; the interval for the aid was 56 to 100%. Too few to rule out (van der Zaag 2026).'
    : '';
  const airway = '\n\n**BOTH SIDES OF THE FRONT OF THE JAW BROKEN:** the tongue can fall back. Airway first.';
  const foot = '\n\nThis supports a decision, it does not make one. A rule-out never replaces judgment.';
  if (r.verdict === 'none') {
    return { value: 'Tick the findings', label: 'Jaw Rule', colorVar: '--color-warning',
      description: '**NO INPUT YET**\n\nTick each finding present. If you looked for every finding and found none, tick "Examined all: none present".' };
  }
  if (r.verdict === 'likely') {
    return { value: 'Fracture likely', label: 'High-yield finding present', colorVar: '--color-danger',
      description: `**FOUND:**\n${list(r.positives.map((p) => p))}\n\n**NEXT:** image. CT is preferred in the ED; panoramic or PA films can serve (REDUCTION-I). Step-off had specificity 99.5% and PPV 94.1%; a bite that does not meet had specificity 96.2% and PPV 95.5%; lower-jaw numbness had specificity 98.0%.\n\n${TONGUE_BLADE_LINE}${airway}${kid}${foot}` };
  }
  if (r.verdict === 'positive') {
    return { value: 'Cannot rule out', label: 'Rule-out failed', colorVar: '--color-danger',
      description: `**FOUND:**\n${list(r.positives)}\n\n**NEXT:** image. A finding is present, so the jaw is not cleared. The published rule-out figures belong to the five-finding aid only (angle pain, chin pressure, bite, teeth, tongue blade); trismus, gum tear and a bruise under the tongue are not part of it. Limited mouth opening alone: sensitivity 87.1% and specificity 83.9% (REDUCTION-I). Pain on angle squeeze had sensitivity 85.0% and chin pressure 84.7% alone.\n\n${TONGUE_BLADE_LINE}${airway}${kid}${foot}` };
  }
  if (r.verdict === 'clean-with-blade') {
    return { value: 'Unlikely, not excluded', label: 'All five absent', colorVar: '--color-success',
      description: `**ALL FIVE ABSENT** (angles, chin, bite, teeth, tongue blade): sensitivity 98.5%, specificity 34.6%, NPV 98.7%. It still missed 1 front-of-jaw fracture, and 26.4% of patients were true negatives (REDUCTION-I). These figures belong to the five-finding aid only; trismus, gum tear and a bruise under the tongue are not part of it.\n\n**NEXT:** a fracture is unlikely, not excluded. Image anyway if the history or the patient worries you.\n\n${TONGUE_BLADE_LINE}${kid}${foot}` };
  }
  return { value: 'Unlikely, not excluded', label: 'Four findings absent, blade not done', colorVar: '--color-success',
    description: `**FOUR FINDINGS ABSENT, TONGUE BLADE NOT DONE:** the aid without the tongue blade had NPV 98.0% and identified 34.3% as true negatives (REDUCTION-I). These figures belong to the five-finding aid only; trismus, gum tear and a bruise under the tongue are not part of it.\n\n**NEXT:** a fracture is unlikely, not excluded. Image if worried.\n\n${TONGUE_BLADE_LINE}${kid}${foot}` };
}

export const FFX_JAW_RULE: CalculatorDefinition = {
  id: 'ffx-jaw-rule',
  title: 'Jaw Rule',
  subtitle: 'Mandible findings and what a clean exam does not exclude',
  description: 'Tick what you find. The rule-out aid from a 280-patient prospective study needs every finding absent. A clean exam makes a fracture unlikely, not excluded.',
  fields: [
    { name: 'angular', label: 'Pain on squeezing both angles', type: 'toggle', points: 1 },
    { name: 'axial', label: 'Pain on pushing up on the chin', type: 'toggle', points: 1 },
    { name: 'malocclusion', label: 'Bite does not meet (objective)', type: 'toggle', points: 1 },
    { name: 'tooth', label: 'Loose, missing or avulsed tooth', type: 'toggle', points: 1 },
    { name: 'stepoff', label: 'Step-off felt along the jaw', type: 'toggle', points: 1 },
    { name: 'paresthesia', label: 'Numbness in the lower-jaw nerve territory', type: 'toggle', points: 1 },
    { name: 'trismus', label: 'Trismus (mouth opens only partly)', type: 'toggle', points: 1 },
    { name: 'intraoral', label: 'Gum tear or bruise under the tongue', type: 'toggle', points: 1 },
    { name: 'blade', label: 'Tongue blade test', type: 'select', points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Not done', points: 1 },
        { label: 'Negative: patient breaks the blade', points: 2 },
        { label: 'Positive: cannot break it, or pain', points: 3 },
      ] },
    { name: 'examDone', label: 'Examined all: none present', type: 'toggle', points: 1, description: 'Tick only if you looked for every finding above and found none.' },
    { name: 'child', label: 'Child', type: 'toggle', points: 1 },
  ],
  results: [],
  thresholdNote: 'REDUCTION-I (Rozema 2022): all of angular pain, chin pressure pain, malocclusion, tooth mobility and a negative tongue blade absent gave sensitivity 98.5% and NPV 98.7%, and missed 1 front-of-jaw fracture. Without the tongue blade NPV was 98.0%. The tongue blade alone: sensitivity 51.7% and specificity 95.0% there, 95.7% and 63.5% in 1995.',
  citations: [
    'Rozema R, El Moumni M, de Vries GT, et al. A clinical decision aid for patients with suspected midfacial and mandibular fractures (REDUCTION-I). Eur J Trauma Emerg Surg. 2022. doi:10.1007/s00068-022-01968-1. PMID 35430710.',
    'Alonso LL, Purcell TB. Accuracy of the tongue blade test in patients with suspected mandibular fracture. J Emerg Med. 1995. doi:10.1016/0736-4679(95)00006-v. PMID 7673618.',
    'van der Zaag PD, van Vliet B, Rozema R, et al. Pediatric maxillofacial injury: diagnostic accuracy of clinical parameters and decision aids. Pediatr Emerg Care. 2026. doi:10.1097/PEC.0000000000003765. PMID 43159225.',
  ],
  computeResult(values: Record<string, number>) {
    const blade: TongueBlade = values.blade === 3 ? 'positive' : values.blade === 2 ? 'negative' : 'notdone';
    return jawRuleText({
      angular: values.angular === 1, axial: values.axial === 1, malocclusion: values.malocclusion === 1,
      tooth: values.tooth === 1, stepoff: values.stepoff === 1, paresthesia: values.paresthesia === 1,
      trismus: values.trismus === 1, intraoral: values.intraoral === 1,
      tongueBlade: blade, examDone: values.examDone === 1, child: values.child === 1,
    });
  },
};

// ---------------------------------------------------------------------------
// Orbit Check
// ---------------------------------------------------------------------------

export interface OrbitInput {
  /** Possible open globe: teardrop pupil, flat eye, leaking or dark tissue. */
  openGlobe?: boolean;
  /** Hard (tense) globe or tense lids. */
  tense?: boolean;
  proptosis?: boolean;
  /** Vision reduced or lost. */
  vision?: boolean;
  /** Light reflex lost. */
  light?: boolean;
  /** Eye will not move in one or more directions. */
  gazeLimit?: boolean;
  /** Nausea, vomiting, slow pulse or fainting with eye movement. */
  ocr?: boolean;
  /** Child or teen, white eye, little bruising. */
  whiteChild?: boolean;
  /** Sunken eye (enophthalmos) or eye lower than the other (hypoglobus). */
  globePos?: boolean;
  diplopia?: boolean;
  subconj?: boolean;
  /** Numbness of the cheek (V2). */
  v2?: boolean;
  /** Only swelling or bruising, normal vision and eye movement. */
  bruiseOnly?: boolean;
}

export type OrbitTier = 'none' | 'openglobe' | 'decompress' | 'sight' | 'surgeon' | 'urgent' | 'outpatient';

export interface OrbitResult {
  tier: OrbitTier;
  reasons: string[];
  /** A surgeon call is also needed for entrapment or early sunken eye, even when a higher tier wins. */
  alsoSurgeon: boolean;
}

export function orbitCheck(i: OrbitInput): OrbitResult {
  const tense = !!(i.tense || i.proptosis);
  const nerve = !!(i.vision || i.light);
  const entrap = !!(i.ocr || i.globePos || (i.whiteChild && (i.gazeLimit || i.diplopia)));
  const reasons: string[] = [];
  if (i.openGlobe) reasons.push('possible open globe');
  if (i.tense) reasons.push('hard globe or tense lids');
  if (i.proptosis) reasons.push('bulging eye');
  if (i.vision) reasons.push('vision reduced or lost');
  if (i.light) reasons.push('light reflex lost');
  if (i.gazeLimit) reasons.push('eye will not move in one direction');
  if (i.ocr) reasons.push('nausea, vomiting, slow pulse or fainting with eye movement');
  if (i.whiteChild) reasons.push('child or teen with a white eye');
  if (i.globePos) reasons.push('sunken or low eye');
  if (i.diplopia) reasons.push('double vision');
  if (i.subconj) reasons.push('subconjunctival hemorrhage');
  if (i.v2) reasons.push('cheek numbness (V2)');
  let tier: OrbitTier;
  if (i.openGlobe) tier = 'openglobe';
  else if (tense && nerve) tier = 'decompress';
  else if (tense || nerve) tier = 'sight';
  else if (entrap) tier = 'surgeon';
  else if (i.gazeLimit || i.diplopia || i.subconj || i.v2 || i.whiteChild) tier = 'urgent';
  else if (i.bruiseOnly) tier = 'outpatient';
  else tier = 'none';
  return { tier, reasons, alsoSurgeon: tier !== 'surgeon' && entrap };
}

export function orbitCheckText(input: OrbitInput): { value: string; label: string; colorVar: string; description: string } {
  const r = orbitCheck(input);
  const tenseNerve = !!(input.openGlobe && (input.tense || input.proptosis) && (input.vision || input.light));
  const found = r.reasons.length ? `**FOUND:**\n${list(r.reasons)}\n\n` : '';
  const also = r.alsoSurgeon
    ? '\n\n**ALSO:** entrapment signs or an early sunken or low eye are present: call the orbital surgeon once the sight threat is dealt with. Immediate repair is advised for non-resolving oculocardiac reflex, white-eyed blowout and early enophthalmos or hypoglobus (Burnstine 2003).'
    : '';
  const foot = '\n\nSight threats win over everything else. This supports a decision, it does not make one. Steps and the full pathway: Facial Fractures consult.';
  const globe = '\n\n**OPEN GLOBE FIRST:** teardrop pupil, flat eye, or leaking or dark tissue: do not press the eye, check pressure or do forced duction. Shield it and call ophthalmology (Ocular Trauma).';
  switch (r.tier) {
    case 'openglobe':
      return { value: tenseNerve ? 'Tense orbit and possible open globe: ophthalmology now, decompress without globe pressure' : 'Shield the eye, ophthalmology now', label: 'Possible open globe', colorVar: '--color-danger',
        description: `${found}**NEXT:** do not press the eye, check pressure or do forced duction. Shield it, keep the patient still and call ophthalmology now.\n\nOrbit soft: do not cut. Orbit tense with vision or light reflex lost: an open globe is a relative, not absolute, contraindication. Call ophthalmology now, but do not let the call delay canthotomy and inferior cantholysis, done with no pressure on the globe. See [globe rupture](#/tree/lateral-canthotomy/node/lcc-rupture-caution) and Ocular Trauma.${also}${foot}` };
    case 'none':
      return { value: 'Tick what you find', label: 'Orbit Check', colorVar: '--color-warning',
        description: '**NO INPUT YET**\n\nTick every finding present. If there is only swelling or bruising with normal vision and eye movement, tick that.' };
    case 'decompress':
      return { value: 'Decompress now', label: 'Tense orbit with optic nerve signs', colorVar: '--color-danger',
        description: `${found}**NEXT:** lateral canthotomy and cantholysis at the bedside now. Do not wait for CT. The diagnosis is clinical (Kilgue 2025); with signs of optic nerve compromise, decompress before imaging (Rohee-Traore 2026). Call ophthalmology in parallel.\n\n**OPEN GLOBE FIRST:** a possible open globe is a relative, not absolute, contraindication: decompress with no pressure on the globe ([globe rupture](#/tree/lateral-canthotomy/node/lcc-rupture-caution)). Cannot report vision: use the pupil, lid tension and eye pressure (over 40 mm Hg, or over 30 with symptoms).\n\n**TIME:** many authors say within 2 hours, but it is not a strict cutoff: vision has returned after later decompression, so do it late too.${also}${foot}` };
    case 'sight':
      return { value: 'Sight threat: eye team now', label: 'Possible orbital compartment syndrome or optic injury', colorVar: '--color-danger',
        description: `${found}**NEXT:** call ophthalmology now and do not wait for CT. Tense orbit: decompress now (canthotomy and cantholysis) if vision or light reflex is lost, or eye pressure is over 40 mm Hg, or over 30 with symptoms. Vision loss is a late sign. Cannot report vision: use the pupil, lid tension and eye pressure. No pressure check if an open globe is possible. Re-test vision and light reflex repeatedly. Vision or light reflex lost without a tense orbit: see Ocular Trauma.${globe}${also}${foot}` };
    case 'surgeon':
      return { value: 'Call the surgeon now', label: 'Entrapment or early sunken eye', colorVar: '--color-danger',
        description: `${found}**NEXT:** immediate call to the orbital or facial surgeon. Most authors advise immediate surgery with a positive oculocardiac reflex or a trapdoor fracture (Lin 2022; Burnstine 2003). With entrapment, repair within 48 hours is generally agreed (Saggese 2019). A first CT can look normal. Image urgently; do not discharge.\n\n**IN A CHILD:** a white eye that will not move, with vomiting or a slow pulse, is a trapped muscle until shown otherwise.${foot}` };
    case 'urgent':
      return { value: 'Urgent CT and ophthalmology', label: 'Orbital fracture likely', colorVar: '--color-warning',
        description: `${found}**NEXT:** CT of the orbits and an ophthalmology review today. A white-eyed child needs eye movement tested and a trapped muscle excluded; a first CT can look normal. Change in globe position, reduced acuity, subconjunctival hemorrhage and V2 numbness are the most specific signs (Allison 2020). Repair for double vision with positive forced duction: within 2 weeks (Burnstine 2003; Hsu 2022). No nose blowing.${foot}` };
    default:
      return { value: 'Outpatient follow-up', label: 'No sight threat or entrapment found', colorVar: '--color-success',
        description: `**NEXT:** no sight threat or entrapment sign was ticked. This does not exclude a fracture: a decision aid missed 9 orbital fractures (REDUCTION-I). Repeat the vision and eye movement exam before discharge, no nose blowing, and arrange ophthalmology or facial surgery follow-up. Return for vision change, eye pain, bulging or a hard eye.${foot}` };
  }
}

export const FFX_ORBIT_CHECK: CalculatorDefinition = {
  id: 'ffx-orbit-check',
  title: 'Orbit Check',
  subtitle: 'Sight threats first, then entrapment, then the rest',
  description: 'Tick the findings. The result puts sight threats ahead of everything else: decompress now, call the surgeon for entrapment, urgent CT and ophthalmology, or outpatient follow-up.',
  fields: [
    { name: 'openGlobe', label: 'Possible open globe: teardrop pupil, flat eye, leaking or dark tissue', type: 'toggle', points: 1 },
    { name: 'tense', label: 'Hard globe or tense lids', type: 'toggle', points: 1 },
    { name: 'proptosis', label: 'Bulging eye (proptosis)', type: 'toggle', points: 1 },
    { name: 'vision', label: 'Vision reduced or lost', type: 'toggle', points: 1 },
    { name: 'light', label: 'Light reflex lost', type: 'toggle', points: 1 },
    { name: 'gazeLimit', label: 'Eye will not move in one direction', type: 'toggle', points: 1 },
    { name: 'ocr', label: 'Nausea, vomiting, slow pulse or fainting with eye movement', type: 'toggle', points: 1 },
    { name: 'whiteChild', label: 'Child or teen, white eye, little bruising', type: 'toggle', points: 1 },
    { name: 'globePos', label: 'Sunken eye or eye lower than the other', type: 'toggle', points: 1 },
    { name: 'diplopia', label: 'Double vision', type: 'toggle', points: 1 },
    { name: 'subconj', label: 'Subconjunctival hemorrhage', type: 'toggle', points: 1 },
    { name: 'v2', label: 'Cheek numbness (V2)', type: 'toggle', points: 1 },
    { name: 'bruiseOnly', label: 'Only swelling or bruising; vision and eye movement normal', type: 'toggle', points: 1 },
  ],
  results: [],
  thresholdNote: 'Tense orbit signs plus lost vision or light reflex: decompress without waiting for CT (Kilgue 2025; Rohee-Traore 2026). Non-resolving oculocardiac reflex, white-eyed blowout and early enophthalmos or hypoglobus: immediate repair group (Burnstine 2003). Most specific signs of an orbital fracture: change in globe position, reduced acuity, subconjunctival hemorrhage, V2 numbness (Allison 2020).',
  citations: [
    'Kilgue A, Pfeiffer C, et al. Decompression surgery of orbital compartment syndrome. J Clin Med. 2025. doi:10.3390/jcm14103453. PMID 40429448.',
    'Rohee-Traore A, Kun-Darbois JD. Orbital compartment syndrome: a time-critical emergency. J Stomatol Oral Maxillofac Surg. 2026. doi:10.1016/j.jormas.2026.103095. PMID 43110161.',
    'Burnstine MA. Clinical recommendations for repair of orbital facial fractures. Curr Opin Ophthalmol. 2003. doi:10.1097/00055735-200310000-00002. PMID 14502049.',
    'Lin CH, Lee SS, Lin IW, Su WJ. Is surgery needed for diplopia after blowout fractures? Plast Reconstr Surg Glob Open. 2022. doi:10.1097/GOX.0000000000004308. PMID 35558136.',
    'Saggese NP, Mohammadi E, Cardo VA. The white-eyed orbital blowout fracture. Cureus. 2019. doi:10.7759/cureus.4412. PMID 31245200.',
    'Allison JR, Kearns A, Banks RJ. Predicting orbital fractures in head injury. Emerg Radiol. 2020. doi:10.1007/s10140-019-01720-0. PMID 31471701.',
    'Hsu CR, Lee LC, Chen YH, Chien KH. Early intervention in orbital floor fractures. J Pers Med. 2022. doi:10.3390/jpm12050671. PMID 35629093.',
    'Rozema R, et al. REDUCTION-I. Eur J Trauma Emerg Surg. 2022. doi:10.1007/s00068-022-01968-1. PMID 35430710.',
  ],
  computeResult(values: Record<string, number>) {
    const b = (k: string) => values[k] === 1;
    return orbitCheckText({
      openGlobe: b('openGlobe'), tense: b('tense'), proptosis: b('proptosis'), vision: b('vision'), light: b('light'), gazeLimit: b('gazeLimit'),
      ocr: b('ocr'), whiteChild: b('whiteChild'), globePos: b('globePos'), diplopia: b('diplopia'),
      subconj: b('subconj'), v2: b('v2'), bruiseOnly: b('bruiseOnly'),
    });
  },
};

export const FACIAL_FRACTURES_CALCULATORS: Record<string, CalculatorDefinition> = {
  'ffx-jaw-rule': FFX_JAW_RULE,
  'ffx-orbit-check': FFX_ORBIT_CHECK,
};
