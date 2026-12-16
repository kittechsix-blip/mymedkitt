// myMedKitt: odontogenic infection tools. Space Finder and Airway Risk.
// Pure functions are exported so tests can call them. Nothing is stored or sent. DOM APIs only.
// Neither tool picks the diagnosis: they show a branch and the reasoning, and the clinician decides.
// Flynn points use only the rows on which two secondary reproductions (Neal 2022 table, Iwata 2025 table) agree.
// A higher score meant more spaces and a harder airway in cohorts. It is not a validated ED rule.

import type { CalculatorDefinition } from '../components/calculator.js';

export type Arch = 'upper' | 'lower';
export type ToothGroup = 'front' | 'premolar' | 'molar';
export type SpaceTier = 'low' | 'moderate' | 'severe';

export type SpaceFinding = 'gum' | 'cheek' | 'underjaw' | 'floor' | 'trismus' | 'voice' | 'neck' | 'eye';

export const SPACE_FINDINGS: { id: SpaceFinding; label: string }[] = [
  { id: 'gum', label: 'Swelling of the gum or vestibule only' },
  { id: 'cheek', label: 'Cheek swelling over the jaw' },
  { id: 'underjaw', label: 'Swelling under the jaw or chin' },
  { id: 'floor', label: 'Floor of mouth swollen or raised, tongue pushed up' },
  { id: 'trismus', label: 'Trismus (mouth opens only partly)' },
  { id: 'voice', label: 'Muffled voice, drooling or trouble swallowing' },
  { id: 'neck', label: 'Neck swelling, firmness or crepitus' },
  { id: 'eye', label: 'Eyelid swelling, bulging eye or painful eye movement' },
];

/** Flynn points, rows on which both reproductions agree. */
export const FLYNN_POINTS: Record<string, number> = {
  'vestibular': 1, 'infraorbital (canine)': 1, 'buccal': 1,
  'submandibular': 2, 'submental': 2, 'sublingual': 2, 'pterygomandibular': 2, 'submasseteric': 2, 'superficial temporal': 2,
  'lateral pharyngeal (parapharyngeal)': 3, 'retropharyngeal': 3, 'pretracheal': 3, 'danger space': 3, 'mediastinum': 3,
};

export const tierOfPoints = (points: number): SpaceTier => (points >= 3 ? 'severe' : points === 2 ? 'moderate' : 'low');

export interface SpaceFinderInput { arch: Arch; tooth: ToothGroup; findings: SpaceFinding[] }
export interface SpaceHit { space: string; points: number; tier: SpaceTier; why: string }
export interface SpaceFinderResult {
  hits: SpaceHit[];
  tier: SpaceTier | 'none';
  airwayFlag: boolean;
  upperFace: boolean;
  nodeId: string;
  notes: string[];
  action: string;
}

export function findSpaces(input: SpaceFinderInput): SpaceFinderResult {
  const f = new Set(input.findings);
  const hits: SpaceHit[] = [];
  const notes: string[] = [];
  const add = (space: string, why: string) => hits.push({ space, points: FLYNN_POINTS[space], tier: tierOfPoints(FLYNN_POINTS[space]), why });

  if (f.has('gum')) add('vestibular', 'Gum or vestibule swelling is the vestibular space.');
  if (f.has('cheek')) {
    add('buccal', input.arch === 'upper'
      ? 'Maxillary teeth most often spread to the buccal space.'
      : 'A lower molar can break through the outer jaw into the vestibular or buccal space, depending on where the buccinator attaches.');
    if (input.arch === 'upper') notes.push('Maxillary infection is also described in the canine space (secondary source). No source gives a surface landmark for it, so the exam decides.');
  }
  if (f.has('underjaw')) {
    add('submandibular', input.arch === 'lower'
      ? 'A lower molar that breaks through the inner jaw below the mylohyoid drains to the submandibular space.'
      : 'Under-jaw swelling is the submandibular space. Lower molars are the usual source in the sources, so look again for a lower source or spread.');
  }
  if (f.has('floor')) {
    add('sublingual', input.arch === 'lower'
      ? 'A lower molar that breaks through the inner jaw above the mylohyoid drains to the sublingual space.'
      : 'Floor of mouth swelling is the sublingual space. Lower teeth are the usual source in the sources, so look again for a lower source.');
  }
  if (f.has('trismus')) {
    add('pterygomandibular', 'Trismus points to the masticator spaces (pterygomandibular, submasseteric), which were involved in most severe cases in one series. It is not specific to one space.');
    if (input.arch === 'lower' && input.tooth === 'molar') notes.push('A lower third molar can spread directly to the pterygomandibular, lateral pharyngeal and retropharyngeal spaces.');
  }
  if (f.has('floor') && f.has('underjaw')) notes.push('Sublingual plus submandibular (plus submental) is the pattern of Ludwig angina. Treat it as an airway problem.');
  if (f.has('voice') || f.has('neck')) {
    add('lateral pharyngeal (parapharyngeal)', 'Voice change, trouble swallowing or neck swelling can mean spread to the deep neck spaces. This is a possibility to confirm, not a finding.');
  }
  if (input.tooth === 'front' || input.tooth === 'premolar') {
    notes.push('No source maps ' + input.arch + ' front teeth or premolars to a space. The findings above decide, not the tooth.');
  }

  const maxPoints = hits.reduce((m, h) => Math.max(m, h.points), 0);
  const airwayFlag = f.has('floor') || f.has('voice') || f.has('neck');
  const upperFace = f.has('eye');
  let tier: SpaceFinderResult['tier'] = hits.length ? tierOfPoints(maxPoints) : 'none';
  if (airwayFlag) tier = 'severe';

  let nodeId = 'odi-where';
  let action = 'Choose at least one finding.';
  const spreading = 'Spreading infection. No airway sign was ticked, which does not clear the airway: check voice, swallowing and floor of mouth now and again. Call OMFS, ENT or a dental surgeon today for drainage and tooth treatment, and consider contrast CT.';
  if (airwayFlag) {
    // The airway is always first, even when eye findings are also present.
    nodeId = 'odi-airway';
    action = 'Treat as an airway patient. Sit upright, monitor, and call a senior airway operator and OMFS or ENT now. Scan only once the airway is protected.';
    if (upperFace) action += ' Eye findings are also present: once the airway is safe, emergency imaging for orbital or cavernous sinus spread.';
  } else if (upperFace) {
    nodeId = 'odi-upper';
    action = 'Eye findings with a dental or facial infection: emergency imaging and admission for orbital or cavernous sinus spread.';
  } else if (f.has('trismus')) {
    nodeId = 'odi-severe';
    action = spreading + ' Trismus sends you down the deep-space pathway.';
  } else if (f.has('cheek') || f.has('underjaw') || tier === 'moderate') {
    nodeId = 'odi-moderate';
    action = spreading;
  } else if (tier === 'low') {
    nodeId = 'odi-local';
    action = 'Drain it and treat the tooth. Add an antibiotic only for systemic involvement.';
  }
  if (f.has('trismus') && !airwayFlag && upperFace) action += ' Trismus is also present: plan for a hard airway. Check voice, swallowing and floor of mouth, and tell the senior airway operator and OMFS or ENT before the scan.';
  return { hits, tier, airwayFlag, upperFace, nodeId, notes, action };
}

const TIER_LABEL: Record<SpaceTier, string> = { low: 'LOW (1 point)', moderate: 'MODERATE (2 points)', severe: 'SEVERE (3 points)' };

export function formatSpaceResult(input: SpaceFinderInput, r: SpaceFinderResult): string {
  if (!input.findings.length) return 'Choose at least one finding.';
  const lines: string[] = [];
  lines.push('NEXT STEP: ' + r.action);
  lines.push('');
  lines.push('RISK TIER: ' + (r.tier === 'none' ? 'not set' : r.tier.toUpperCase()) + (r.airwayFlag ? ' (airway finding present)' : ''));
  if (r.hits.length) {
    lines.push('');
    lines.push('SPACES THAT FIT THESE FINDINGS:');
    r.hits.forEach(h => lines.push('- ' + h.space + ', ' + TIER_LABEL[h.tier] + '. ' + h.why));
  }
  if (r.notes.length) {
    lines.push('');
    lines.push('NOTES:');
    r.notes.forEach(n => lines.push('- ' + n));
  }
  lines.push('');
  lines.push('POINTS ARE THE FLYNN SEVERITY SCORE as reproduced in two reviews. More spaces and a harder airway went together in cohorts; it is not a validated ED rule. This tool shows a likely route and does not pick the diagnosis.');
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// Airway Risk
// ---------------------------------------------------------------------------

export type AirwayClass = 'threat' | 'risk';
export interface AirwayFinding { id: string; label: string; cls: AirwayClass; predicted: string }

export const AIRWAY_FINDINGS: AirwayFinding[] = [
  { id: 'stridor', label: 'Stridor or shortness of breath', cls: 'threat',
    predicted: 'Dyspnea was an ICU risk factor (AUC 0.897 model, 499 patients). Dyspnea and stridor did not predict difficult intubation in 361 mandibular infections, but only 12 and 4 patients had them.' },
  { id: 'voice', label: 'Muffled voice, drooling or cannot swallow saliva', cls: 'threat',
    predicted: 'Drooling and dysphonia are the features of Ludwig angina in the review. Dysphagia raised tracheostomy risk (OR 6.9, 55 patients).' },
  { id: 'floor', label: 'Tongue pushed up or floor of mouth swollen and firm', cls: 'threat',
    predicted: 'Floor-of-mouth oedema predicted a complex course: repeat operations, ICU or tracheotomy (p=0.004, 653 patients).' },
  { id: 'oro', label: 'Swollen pharynx, uvula or soft palate', cls: 'risk',
    predicted: 'Oropharyngeal oedema predicted a complex course (p=0.008, 653 patients). Arytenoid oedema was a risk factor for a difficult postoperative airway (64 patients).' },
  { id: 'trismus', label: 'Trismus', cls: 'risk',
    predicted: 'Plan for a hard airway. One study of 361 calls restricted opening a predictor of difficult intubation, but its own table points the other way and only 13 patients opened normally. It predicted a complex course (p=0.018) and the choice of awake fibreoptic intubation (OR 6.7). Opening rose after induction in 17 of 17 measured, so do not count on it. No validated millimetre cut-off.' },
  { id: 'dysphagia', label: 'Painful or difficult swallowing', cls: 'risk',
    predicted: 'Raised tracheostomy risk (OR 6.9, 95% CI 1.6 to 58). Did not predict difficult intubation in 361 mandibular infections.' },
  { id: 'fever', label: 'Fever', cls: 'risk', predicted: 'Predicted a complex course (p=0.04, 653 patients).' },
  { id: 'crepitus', label: 'Crepitus in the neck or face', cls: 'risk',
    predicted: 'A listed hospital-admission sign. Gas or fascial enhancement on CT with a toxic patient raises necrotizing infection.' },
  { id: 'labs', label: 'Markedly raised CRP or white count', cls: 'risk',
    predicted: 'Difficult-airway group medians were CRP 25.8 versus 15.6 mg/dL and WBC 20.8 versus 14.1 x10^3/uL (7 difficult, 64 patients). High CRP drove difficult airway in a 499-patient model.' },
  { id: 'ctairway', label: 'CT: narrowed airway', cls: 'risk', predicted: 'Odds ratio 5.6 (2.9 to 10.9) for postoperative ventilation in 262 patients.' },
  { id: 'ctmid', label: 'CT: infection crosses the midline', cls: 'risk', predicted: 'Odds ratio 3.3 (1.2 to 8.8) for postoperative ventilation.' },
  { id: 'cthyoid', label: 'CT: extends to or below the hyoid', cls: 'risk', predicted: 'Odds ratio 2.4 (1.2 to 5.1) for postoperative ventilation.' },
  { id: 'ctdeep', label: 'CT: parapharyngeal or retropharyngeal collection', cls: 'risk',
    predicted: 'Parapharyngeal 57% versus 16% and retropharyngeal 29% versus 0% in the difficult postoperative airway group (64 patients).' },
  { id: 'flynn5', label: 'Flynn score 5 or more (spaces on exam and CT)', cls: 'risk',
    predicted: 'Difficult intubation OR 3.70 (1.19 to 11.45): sensitivity 69%, specificity 63%, PPV 23%, NPV 93%. Retrospective, patients needing surgery.' },
];

export interface AirwayRiskResult {
  verdict: 'none' | 'risk' | 'threat';
  threatCount: number;
  riskCount: number;
  action: string;
  nodeId: string;
}

export function airwayRisk(ids: string[]): AirwayRiskResult {
  const set = new Set(ids);
  const picked = AIRWAY_FINDINGS.filter(f => set.has(f.id));
  const threatCount = picked.filter(f => f.cls === 'threat').length;
  const riskCount = picked.filter(f => f.cls === 'risk').length;
  if (threatCount > 0) {
    return { verdict: 'threat', threatCount, riskCount, nodeId: 'odi-airway',
      action: 'Treat as an airway patient now. Sit upright, give oxygen, monitor, and call the most experienced airway operator and OMFS or ENT. Do not lie flat or send to CT unaccompanied.' };
  }
  if (riskCount > 0) {
    return { verdict: 'risk', threatCount, riskCount, nodeId: 'odi-severe',
      action: 'Airway at risk. No threat sign ticked, which does not clear it. Tell the senior airway operator and the surgeon early, use a monitored bed, repeat voice and swallowing checks, and plan drainage. Any threat sign moves you to the airway pathway.' };
  }
  return { verdict: 'none', threatCount, riskCount, nodeId: 'odi-where',
    action: 'None of these findings ticked. That does not clear the airway: repeat the exam, because the airway can change within hours.' };
}

export function formatAirwayResult(ids: string[]): string {
  const r = airwayRisk(ids);
  const set = new Set(ids);
  const picked = AIRWAY_FINDINGS.filter(f => set.has(f.id));
  const lines: string[] = [];
  lines.push('ACTION: ' + r.action);
  lines.push('');
  lines.push('LEVEL: ' + (r.verdict === 'threat' ? 'AIRWAY THREATENED' : r.verdict === 'risk' ? 'AIRWAY AT RISK' : 'NO LISTED FINDING') + '. ' + r.threatCount + ' threat sign' + (r.threatCount === 1 ? '' : 's') + ', ' + r.riskCount + ' risk finding' + (r.riskCount === 1 ? '' : 's') + '. The counts are not a score.');
  if (picked.length) {
    lines.push('');
    lines.push('WHAT EACH TICKED FINDING PREDICTED IN COHORTS:');
    picked.forEach(f => lines.push('- ' + f.label + ': ' + f.predicted));
  }
  lines.push('');
  lines.push('THIS IS NOT A VALIDATED RULE. The findings come from retrospective cohorts of hospitalised patients. No single sign, and no number of signs, clears the airway.');
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// Calculator definitions (custom render, DOM APIs only)
// ---------------------------------------------------------------------------

const common = {
  subtitle: 'Odontogenic infection',
  fields: [] as CalculatorDefinition['fields'],
  results: [] as CalculatorDefinition['results'],
};

function selectBox(container: HTMLElement, title: string, choices: { value: string; text: string }[]): HTMLSelectElement {
  const label = document.createElement('label');
  label.className = 'calculator-field-label';
  label.textContent = title;
  const menu = document.createElement('select');
  menu.className = 'calculator-select-input';
  menu.style.cssText = 'display:block;width:100%;min-height:44px;margin:6px 0 14px;box-sizing:border-box';
  menu.autocomplete = 'off';
  choices.forEach(c => menu.add(new Option(c.text, c.value)));
  label.append(menu);
  container.append(label);
  return menu;
}

function checkRow(container: HTMLElement, id: string, text: string, onChange: () => void): HTMLInputElement {
  const row = document.createElement('label');
  row.style.cssText = 'display:flex;gap:10px;align-items:center;min-height:44px;margin:2px 0';
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.value = id;
  box.style.cssText = 'width:22px;height:22px;flex:none';
  box.onchange = onChange;
  const span = document.createElement('span');
  span.textContent = text;
  row.append(box, span);
  container.append(row);
  return box;
}

function outputBox(container: HTMLElement): HTMLOutputElement {
  const out = document.createElement('output');
  out.setAttribute('aria-live', 'polite');
  out.style.cssText = 'display:block;padding:12px;line-height:1.5;white-space:pre-wrap;background:var(--color-surface-card);margin:12px 0';
  container.append(out);
  return out;
}

export const ODI_SPACE_FINDER: CalculatorDefinition = {
  ...common,
  id: 'odi-space-finder',
  title: 'Space Finder',
  description: 'Pick the arch, the tooth group and what you find. The tool shows the spaces that fit, their Flynn points and the next step. No source maps every tooth, so for front teeth and premolars the findings decide.',
  citations: [
    'Neal TW, Schlieve T. Complications of severe odontogenic infections: a review. Biology (Basel). 2022;11(12):1784. doi:10.3390/biology11121784',
    'Iwata E, et al. Predictive factors in difficult postoperative airway management of severe odontogenic deep neck infection. Odontology. 2025. doi:10.1007/s10266-024-01041-w',
    'Iwata E, et al. The role of the mylohyoid line in the spread of mandibular odontogenic deep neck infection. Oral Dis. 2025. doi:10.1111/odi.70149',
    'Moghimi M, et al. Spread of odontogenic infections. Quintessence Int. 2013. doi:10.3290/j.qi.a29150',
  ],
  thresholdNote: 'Points are the Flynn severity score as reproduced in two reviews (only rows on which both agree). A higher score meant more spaces and a harder airway in cohorts. It is not a validated ED rule.',
  customRender(container) {
    const arch = selectBox(container, 'Source tooth: arch', [{ value: 'lower', text: 'Lower (mandible)' }, { value: 'upper', text: 'Upper (maxilla)' }]);
    const tooth = selectBox(container, 'Source tooth: group', [{ value: 'molar', text: 'Molar' }, { value: 'premolar', text: 'Premolar' }, { value: 'front', text: 'Front tooth (incisor or canine)' }]);
    const heading = document.createElement('p');
    heading.textContent = 'Findings';
    heading.style.fontWeight = '600';
    container.append(heading);
    const boxes = SPACE_FINDINGS.map(f => checkRow(container, f.id, f.label, update));
    const out = outputBox(container);
    function update() {
      const input: SpaceFinderInput = {
        arch: arch.value as Arch,
        tooth: tooth.value as ToothGroup,
        findings: boxes.filter(b => b.checked).map(b => b.value as SpaceFinding),
      };
      out.textContent = formatSpaceResult(input, findSpaces(input));
    }
    arch.onchange = update;
    tooth.onchange = update;
    update();
  },
};

export const ODI_AIRWAY_RISK: CalculatorDefinition = {
  ...common,
  id: 'odi-airway-risk',
  title: 'Airway Risk',
  description: 'Tick what you find. The tool shows what each finding predicted in hospital cohorts and the action. It is not a validated rule: no single sign and no count of signs clears the airway.',
  citations: [
    'Pham Dang N, et al. Five predictors affecting the prognosis of patients with severe odontogenic infections. Int J Environ Res Public Health. 2020;17(23):8917. doi:10.3390/ijerph17238917',
    'Sakkas A, et al. Airway management of orofacial infections originating in the mandible. J Pers Med. 2023;13(6):950. doi:10.3390/jpm13060950',
    'Hennocq Q, et al. Prognostic factors for tracheostomy in patients with cervicofacial cellulitis. J Stomatol Oral Maxillofac Surg. 2026. doi:10.1016/j.jormas.2026.102838',
    'Rautaporras N, et al. Deep odontogenic infections: CT imaging-based spreading routes and risk for airway obstruction. J Stomatol Oral Maxillofac Surg. 2023. doi:10.1016/j.jormas.2023.101424',
    'Iwata E, et al. Predictive factors in difficult postoperative airway management of severe odontogenic deep neck infection. Odontology. 2025. doi:10.1007/s10266-024-01041-w',
    'Neal TW, Carr BR, Schlieve T. Are higher odontogenic infection severity scores associated with difficult intubations? Oral Maxillofac Surg. 2024. doi:10.1007/s10006-023-01168-0',
    'Riekert M, et al. Severe odontogenic deep neck space infections: risk factors for difficult airways and ICU admissions. Oral Maxillofac Surg. 2019. doi:10.1007/s10006-019-00770-5',
  ],
  thresholdNote: 'Cohort associations from retrospective series of hospitalised patients. Not a validated rule. Trismus has no validated millimetre cut-off.',
  customRender(container) {
    const intro = document.createElement('p');
    intro.textContent = 'Threat signs';
    intro.style.fontWeight = '600';
    container.append(intro);
    const boxes: HTMLInputElement[] = [];
    const rows = (cls: AirwayClass) => AIRWAY_FINDINGS.filter(f => f.cls === cls).forEach(f => boxes.push(checkRow(container, f.id, f.label, update)));
    rows('threat');
    const second = document.createElement('p');
    second.textContent = 'Risk findings';
    second.style.cssText = 'font-weight:600;margin-top:14px';
    container.append(second);
    rows('risk');
    const out = outputBox(container);
    function update() { out.textContent = formatAirwayResult(boxes.filter(b => b.checked).map(b => b.value)); }
    update();
  },
};

export const ODONTOGENIC_INFECTION_CALCULATORS: Record<string, CalculatorDefinition> = {
  'odi-space-finder': ODI_SPACE_FINDER,
  'odi-airway-risk': ODI_AIRWAY_RISK,
};
