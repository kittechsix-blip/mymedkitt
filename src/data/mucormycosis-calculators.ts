// myMedKitt: Mucormycosis tools. Danger Screen (a prompt, not a validated score), AmB Dose (liposomal amphotericin B), Call Script checklist.
// Pure logic is exported so tests can call it. Nothing is stored or sent. DOM APIs only.
// Sources: ECMM/MSG-ERC 2019 guideline (dose and grades), AmBisome prescribing information (vial, reconstitution, dilution, infusion time),
// amphotericin B deoxycholate label (1.5 mg/kg ceiling), CDC clinical overview (necrosis signs).

import type { CalculatorDefinition } from '../components/calculator.js';

// ---------------------------------------------------------------------------
// Danger Screen
// ---------------------------------------------------------------------------

export const HOST_KEYS = ['h_dm', 'h_heme', 'h_tx', 'h_ster', 'h_covid', 'h_iron', 'h_other'] as const;
export const NECROSIS_KEYS = ['n_turb', 'n_palate', 'n_eye'] as const;
export const SUSPICIOUS_KEYS = ['s_swell', 's_numb', 's_nose', 's_eye', 's_ct', 's_mri'] as const;
export const BRAIN_KEY = 's_brain';

export type DangerInput = Partial<Record<(typeof HOST_KEYS)[number] | (typeof NECROSIS_KEYS)[number] | (typeof SUSPICIOUS_KEYS)[number] | typeof BRAIN_KEY, boolean>>;
export type DangerLevel = 'none' | 'act' | 'act-no-host' | 'suspect' | 'explain' | 'watch';

export interface DangerResult {
  level: DangerLevel;
  hosts: number;
  necrosis: number;
  suspicious: number;
  brain: boolean;
  headline: string;
  actions: string[];
  notes: string[];
}

const EXPLAIN_KEYS = ['s_numb', 's_eye', 's_mri', 's_brain'] as const;
const count = (input: DangerInput, keys: readonly string[]) => keys.filter((k) => (input as Record<string, boolean | undefined>)[k] === true).length;

/** A prompt, not a validated score. Any single necrosis sign in an at-risk host means act now. */
export function dangerScreen(input: DangerInput): DangerResult {
  const hosts = count(input, HOST_KEYS);
  const necrosis = count(input, NECROSIS_KEYS);
  const suspicious = count(input, SUSPICIOUS_KEYS);
  const brain = input[BRAIN_KEY] === true;
  const base = { hosts, necrosis, suspicious, brain };
  const notes: string[] = [];
  const ABX = 'Give broad IV antibiotics as well until bacterial infection is excluded.';
  const eye = input.s_eye === true || input.n_eye === true;
  const extra = [ABX, ...(eye ? ['Ophthalmology now.'] : [])];
  const brainAction = brain ? ['Brain or several cranial nerves involved: liposomal amphotericin B 10 mg/kg/day, contrast MRI, ICU and skull-base surgery involved.'] : [];

  if (necrosis > 0 && hosts > 0) {
    return { ...base, level: 'act', headline: 'ACT NOW: necrosis in an at-risk patient',
      actions: [
        'Start liposomal amphotericin B 5 to 10 mg/kg once daily now. Do not wait for biopsy or MRI.',
        'Call ENT to the bedside to scope, biopsy and debride tonight.',
        'Treat the driver: glucose and DKA, steroids, neutropenia.',
        'Contrast MRI once treatment is running.',
        ...extra,
        ...brainAction,
      ], notes };
  }
  if (necrosis > 0) {
    notes.push('No listed risk factor was ticked. 19% of 929 reported cases had no underlying condition, so do not stand down.');
    return { ...base, level: 'act-no-host', headline: 'ACT NOW: necrosis seen, no listed risk factor',
      actions: [
        'Call ENT and infectious diseases now for scope, targeted biopsy and a treatment decision.',
        'Look again for a risk factor: new diabetes, recent steroids, a blood count showing neutropenia.',
        'If invasive fungal disease is suspected, start liposomal amphotericin B without waiting for biopsy.',
        ...extra,
        ...brainAction,
      ], notes };
  }
  if (hosts > 0 && (suspicious > 0 || brain)) {
    notes.push('A normal CT does not exclude it. Facial numbness is an early nerve sign.');
    return { ...base, level: 'suspect', headline: 'SUSPECT IT: at-risk patient with suspicious signs',
      actions: [
        'ENT scope with targeted biopsy and contrast MRI tonight.',
        'If you suspect mucormycosis, start liposomal amphotericin B now. Do not wait for scope, MRI or biopsy.',
        'Treat the driver: glucose and DKA, steroids, neutropenia.',
        'Re-examine nose, palate and eye for black tissue and repeat if anything changes.',
        ...extra,
        ...brainAction,
      ], notes };
  }
  if (hosts === 0 && (brain || EXPLAIN_KEYS.some((k) => (input as Record<string, boolean | undefined>)[k] === true))) {
    notes.push('No listed risk factor was ticked. 2.1% of 10,335 reported patients had no underlying disease, so a risk factor is not required.');
    return { ...base, level: 'explain', headline: 'EXPLAIN THESE SIGNS NOW: no listed risk factor',
      actions: [
        'Do not discharge on this result.',
        'Check glucose, ketones and a neutrophil count: the risk factor may be new.',
        'Call ENT for endoscopy and get contrast MRI today.',
        'If you suspect mucormycosis, start liposomal amphotericin B now. Do not wait for biopsy.',
        'Also consider orbital cellulitis, cavernous sinus thrombosis, stroke and tumor.',
        ...extra,
        ...brainAction,
      ], notes };
  }
  if (hosts > 0 || suspicious > 0 || brain) {
    notes.push(hosts > 0 ? 'Risk factor without signs: examine the nose, palate, cheek sensation and eye movement now.' : 'Signs without a listed risk factor: 2.1% of 10,335 reported patients had no underlying disease, so a risk factor is not required.');
    return { ...base, level: 'watch', headline: 'EXAMINE AND DECIDE: no prompt to treat from these answers',
      actions: ['Do the bedside exam: nose, hard palate, cheek sensation, eye movement.', 'Give explicit return triggers if you discharge.'], notes };
  }
  return { ...base, level: 'none', headline: 'Tick what the patient has', actions: [], notes: [] };
}

export const MUCOR_DANGER_SCREEN: CalculatorDefinition = {
  id: 'mucor-danger-screen',
  title: 'Danger Screen',
  subtitle: 'Mucormycosis: risk host plus signs',
  description: 'Tick the risk factors and the signs you can see. The tool turns them into plain action text. It is a prompt to think, not a validated score. Any single necrosis sign in an at-risk host means act now.',
  fields: [
    { name: 'h_dm', label: 'Diabetes, especially DKA or high glucose', type: 'toggle', points: 1 },
    { name: 'h_heme', label: 'Blood cancer, chemotherapy or neutropenia', type: 'toggle', points: 1 },
    { name: 'h_tx', label: 'Organ or stem-cell transplant', type: 'toggle', points: 1 },
    { name: 'h_ster', label: 'Prolonged steroids or other immunosuppression', type: 'toggle', points: 1 },
    { name: 'h_covid', label: 'Recent severe COVID-19', type: 'toggle', points: 1 },
    { name: 'h_iron', label: 'Iron overload or deferoxamine', type: 'toggle', points: 1 },
    { name: 'h_other', label: 'Burns, trauma, IV drug use, malnutrition or prematurity', type: 'toggle', points: 1 },
    { name: 'n_turb', label: 'Black, grey or dusky turbinate, or eschar in the nose', type: 'toggle', points: 1 },
    { name: 'n_palate', label: 'Black or necrotic ulcer on the hard palate', type: 'toggle', points: 1 },
    { name: 'n_eye', label: 'Black pus or discharge from the eye', type: 'toggle', points: 1 },
    { name: 's_swell', label: 'One-sided facial swelling or pain', type: 'toggle', points: 1 },
    { name: 's_numb', label: 'Cheek, lip or facial numbness', type: 'toggle', points: 1 },
    { name: 's_nose', label: 'Nasal blockage, bloody or foul discharge, pale or swollen mucosa', type: 'toggle', points: 1 },
    { name: 's_eye', label: 'Droopy lid, bulging eye, limited eye movement or reduced vision', type: 'toggle', points: 1 },
    { name: 's_ct', label: 'Sinus opacification or thickening on CT', type: 'toggle', points: 1 },
    { name: 's_mri', label: 'Non-enhancing mucosa on contrast MRI', type: 'toggle', points: 1 },
    { name: 's_brain', label: 'Confusion, seizure or several cranial nerve palsies', type: 'toggle', points: 1 },
  ],
  results: [],
  thresholdNote: 'This is a prompt, not a validated score. It was not derived or tested on patients. Any single necrosis sign (black or dusky turbinate, necrotic palate, black eye discharge) in an at-risk host means act now (CDC; ECMM/MSG-ERC 2019). Absent black tissue does not exclude disease: early mucosa can look pale, and early CT is non-specific.',
  citations: [
    'Cornely OA, et al. Global guideline for the diagnosis and management of mucormycosis. Lancet Infect Dis. 2019;19(12):e405-e421. Immediate treatment of suspected disease in an immunocompromised patient is strongly recommended.',
    'Centers for Disease Control and Prevention. Clinical Overview of Mucormycosis. Necrotic black lesions of the hard palate or nasal turbinate and black pus from the eye are diagnostic signs.',
    'Voruz F, et al. The importance of MRI in the early diagnosis of acute invasive fungal rhinosinusitis. Diagnostics. 2025;15(3):311.',
    'Roden MM, et al. Epidemiology and outcome of zygomycosis: a review of 929 reported cases. Clin Infect Dis. 2005;41(5):634-653. 19% had no underlying condition.',
  ],
  computeResult(values: Record<string, number>) {
    const input: DangerInput = {};
    for (const k of [...HOST_KEYS, ...NECROSIS_KEYS, ...SUSPICIOUS_KEYS, BRAIN_KEY]) (input as Record<string, boolean>)[k] = (values[k] ?? 0) > 0;
    const r = dangerScreen(input);
    if (r.level === 'none') {
      return { value: 'Tick findings', label: 'Danger Screen', colorVar: '--color-warning',
        description: '**NO INPUT YET**\n\nTick the risk factors and signs you can see. Nothing is calculated from an empty form.' };
    }
    const colorVar = r.level === 'watch' ? '--color-warning' : '--color-danger';
    const bullets = r.actions.map((a) => `• ${a}`).join('\n');
    const notes = r.notes.length ? `\n\n**NOTES:**\n${r.notes.map((n) => `• ${n}`).join('\n')}` : '';
    const counts = `Risk factors ticked: ${r.hosts}. Necrosis signs: ${r.necrosis}. Other signs: ${r.suspicious + (r.brain ? 1 : 0)}.`;
    return { value: r.level === 'act' || r.level === 'act-no-host' ? 'Act now' : r.level === 'suspect' ? 'Suspect it' : r.level === 'explain' ? 'Explain signs' : 'Examine', label: r.headline, colorVar,
      description: `**WHAT TO DO:**\n${bullets}${notes}\n\n**COUNTS:** ${counts}\n\n**THIS IS A PROMPT, NOT A VALIDATED SCORE.** It does not make the diagnosis and cannot clear a patient. Tissue and the clinical picture decide.` };
  },
};

// ---------------------------------------------------------------------------
// AmB Dose
// ---------------------------------------------------------------------------

export const AMB_MIN_WEIGHT_KG = 3;
export const AMB_MAX_WEIGHT_KG = 300;
/** AmBisome vial strength and reconstituted concentration (label: 12 mL sterile water per 50 mg vial gives 4 mg/mL). */
export const AMB_VIAL_MG = 50;
export const AMB_RECON_MG_PER_ML = 4;
/** Label: dilute in 5% dextrose to 1 to 2 mg/mL; 0.2 to 0.5 mg/mL may suit infants and small children. */
export const AMB_FINAL_MIN_MG_ML = 1;
export const AMB_FINAL_MAX_MG_ML = 2;
export const AMB_CHILD_FINAL_MIN_MG_ML = 0.2;
export const AMB_CHILD_FINAL_MAX_MG_ML = 0.5;
export const AMB_DEOXYCHOLATE_MAX_MG_KG = 1.5;
export const AMB_INFUSION_MIN = 120;
export const AMB_INFUSION_FAST_MIN = 60;

export interface AmbDoseResult {
  ok: boolean;
  reason?: string;
  weightKg?: number;
  mgPerKg?: number;
  totalMg?: number;
  vials?: number;
  concentrateMl?: number;
  finalMinMl?: number;
  finalMaxMl?: number;
  childFinalMinMl?: number;
  childFinalMaxMl?: number;
  deoxycholateMaxMg?: number;
}

const round1 = (n: number) => Math.round(n * 10) / 10;
const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 1 });

/** Liposomal amphotericin B: guideline dose 5 or 10 mg/kg once daily. Refuses weights outside 3 to 300 kg and any dose other than 5 or 10. */
export function ambDose(weightKg: number | undefined, mgPerKg: number | undefined): AmbDoseResult {
  if (weightKg === undefined || !Number.isFinite(weightKg) || weightKg <= 0) return { ok: false, reason: 'Enter the weight in kg.' };
  if (weightKg < AMB_MIN_WEIGHT_KG || weightKg > AMB_MAX_WEIGHT_KG) {
    return { ok: false, reason: `${fmt(weightKg)} kg is outside the range this tool accepts (${AMB_MIN_WEIGHT_KG} to ${AMB_MAX_WEIGHT_KG} kg). Check the weight and the unit (kg, not pounds). Do not dose from this tool until it makes sense.` };
  }
  if (mgPerKg !== 5 && mgPerKg !== 10) return { ok: false, reason: 'Choose 5 mg/kg (no brain involvement) or 10 mg/kg (brain involved).' };
  const totalMg = round1(weightKg * mgPerKg);
  return {
    ok: true, weightKg, mgPerKg, totalMg,
    vials: Math.ceil(totalMg / AMB_VIAL_MG - 1e-9),
    concentrateMl: round1(totalMg / AMB_RECON_MG_PER_ML),
    finalMinMl: Math.ceil(totalMg / AMB_FINAL_MAX_MG_ML - 1e-9),
    finalMaxMl: Math.floor(totalMg / AMB_FINAL_MIN_MG_ML + 1e-9),
    childFinalMinMl: Math.ceil(totalMg / AMB_CHILD_FINAL_MAX_MG_ML - 1e-9),
    childFinalMaxMl: Math.floor(totalMg / AMB_CHILD_FINAL_MIN_MG_ML + 1e-9),
    deoxycholateMaxMg: round1(weightKg * AMB_DEOXYCHOLATE_MAX_MG_KG),
  };
}

const PRODUCT_CHECK = '**PRODUCT CHECK (REPEAT IT):**\n• The vial must say **LIPOSOMAL** amphotericin B (AmBisome).\n• **Conventional amphotericin B (deoxycholate) must never exceed 1.5 mg/kg**: this dose of it can cause fatal cardiac arrest.\n• Read the product name, mg and mg/kg with a second person.';

export const MUCOR_AMB_DOSE: CalculatorDefinition = {
  id: 'mucor-amb-dose',
  title: 'AmB Dose',
  subtitle: 'Liposomal amphotericin B, mucormycosis',
  description: 'Enter weight in kg and choose 5 or 10 mg/kg. The tool gives total mg, vials, concentrate to draw up, the 5% dextrose final volume and the infusion time. Guideline dosing; off-label in the US. Pharmacy confirms.',
  fields: [
    { name: 'weight', label: 'Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg', description: 'Actual weight in kilograms. The sources do not say actual or adjusted weight: confirm with pharmacy.' },
    { name: 'dose', label: 'Dose', type: 'select', points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: '5 mg/kg/day: rhino-orbital, no brain involvement', points: 5 },
        { label: '10 mg/kg/day: brain involved', points: 10 },
      ] },
    { name: 'patient', label: 'Patient', type: 'select', points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Adult or adolescent', points: 1 },
        { label: 'Infant or small child (weaker dilution)', points: 2 },
      ] },
  ],
  results: [],
  thresholdNote: 'Guideline dose (ECMM/MSG-ERC 2019): liposomal amphotericin B 5 to 10 mg/kg/day for all sites (A IIu), 10 mg/kg/day for brain involvement for an initial 28 days (A III), full dose from day 1. Off-label in the US: the AmBisome label has no mucormycosis indication and gives 3 to 5 mg/kg/day for other invasive fungal infections. The guideline has a paediatric section in its appendix (pages 23 and 25) that was not read for this consult. Not interchangeable mg for mg with other amphotericin B products.',
  citations: [
    'Cornely OA, et al. Global guideline for the diagnosis and management of mucormycosis. Lancet Infect Dis. 2019;19(12):e405-e421. doi:10.1016/S1473-3099(19)30312-3',
    'AmBisome (amphotericin B) liposome for injection. Astellas Pharma US. Prescribing information: 50 mg vial; 12 mL sterile water gives 4 mg/mL; dilute in 5% dextrose to 1 to 2 mg/mL (0.2 to 0.5 mg/mL for infants and small children); infuse over about 120 minutes, about 60 if tolerated; no saline.',
    'Amphotericin B for injection USP (deoxycholate). X-Gen Pharmaceuticals. Boxed warning: never exceed 1.5 mg/kg; verify product name and dose.',
  ],
  computeResult(values: Record<string, number>) {
    const r = ambDose(values.weight, values.dose);
    if (!r.ok) {
      const none = !values.weight && !values.dose;
      return { value: none ? 'Enter weight' : 'No dose', label: 'AmB Dose', colorVar: '--color-warning',
        description: `**${none ? 'NO INPUT YET' : 'CANNOT CALCULATE'}**\n\n${r.reason}\n\n${PRODUCT_CHECK}` };
    }
    const child = values.patient === 2;
    const finalBag = `**FINAL BAG:** total volume **${fmt(r.finalMinMl!)} to ${fmt(r.finalMaxMl!)} mL** of **5% dextrose** (1 to 2 mg/mL).${child ? `\n• Infant or small child: the label allows 0.2 to 0.5 mg/mL, which is **${fmt(r.childFinalMinMl!)} to ${fmt(r.childFinalMaxMl!)} mL**. The guideline has a paediatric section in its appendix (pages 23 and 25) that was not read for this consult. Agree the dose with paediatric infectious disease and pharmacy now; do not delay the first dose.` : ''}`;
    return {
      value: `${fmt(r.totalMg!)} mg`, label: `Liposomal amphotericin B ${r.mgPerKg} mg/kg once daily`, colorVar: '--color-danger',
      description: [
        PRODUCT_CHECK,
        `**DOSE:** **${fmt(r.totalMg!)} mg** IV once daily (${r.mgPerKg} mg/kg × ${fmt(r.weightKg!)} kg). Full dose from day 1. ${r.mgPerKg === 10 ? 'This is the brain-involvement dose (initial 28 days).' : 'Use 10 mg/kg/day if the brain is involved.'}`,
        `**VIALS:** **${r.vials}** × 50 mg vials. Add 12 mL sterile water to each (not saline), shake 30 seconds: 4 mg/mL. Discard partly used vials.`,
        `**DRAW UP:** **${fmt(r.concentrateMl!)} mL** of the 4 mg/mL concentrate, pushed through the 5 micron filter supplied (one filter per vial) into the bag.`,
        finalBag,
        `**RUN:** about **${AMB_INFUSION_MIN} minutes** by controlled infusion device; about ${AMB_INFUSION_FAST_MIN} minutes if tolerated. An in-line filter, if used, must be 1.0 micron or larger.`,
        '**NO SALINE:** reconstitute with sterile water and dilute in 5% dextrose only, nothing else in the bag. Flush an existing line with 5% dextrose, or use a separate line.',
        '**MONITOR:** potassium, magnesium, creatinine, liver tests and blood counts. Anaphylaxis is reported with all amphotericin B products: stop the infusion and do not re-challenge.',
        '**BASIS:** guideline dose for mucormycosis; off-label in the US. A pharmacist should check the arithmetic and the product.',
      ].join('\n\n'),
    };
  },
};

// ---------------------------------------------------------------------------
// Call Script checklist
// ---------------------------------------------------------------------------

export const CALL_SCRIPT_ITEMS = [
  'ENT or skull-base surgeon called: endoscopy, targeted biopsy and debridement tonight.',
  'Infectious diseases called: drug, dose and duration agreed.',
  'Ophthalmology called if any eye sign; vision and eye movement documented.',
  'Radiology called: contrast MRI of orbits, sinuses and brain tonight.',
  'Pathology told to expect tissue: frozen section, fungal stains, culture without homogenising.',
  'Liposomal amphotericin B started or ordered (mg and mg/kg written; product checked twice).',
  'Driver treated: glucose and DKA, steroids reduced if feasible, neutropenia flagged to haematology.',
  'Receiving team told the time of the first dose and any change in vision or eye movement.',
];

export function callScriptSentence(host: string, finding: string): string {
  const h = host.trim() || 'an at-risk host';
  const f = finding.trim() || 'suspicious facial or eye findings';
  return `Suspected invasive rhino-orbital-cerebral mucormycosis in ${h}, with ${f}. Liposomal amphotericin B started or ordered. Requesting ENT endoscopy, biopsy and debridement tonight, and infectious diseases input.`;
}

export const MUCOR_CALL_SCRIPT: CalculatorDefinition = {
  id: 'mucor-call-script',
  title: 'Call Script',
  subtitle: 'Mucormycosis: calls to make',
  description: 'Say: "Suspected invasive mucormycosis in an at-risk patient, black or numb on exam, liposomal amphotericin B started, need ENT endoscopy and debridement tonight." Tick each call as it is made. Nothing is stored.',
  fields: [], results: [],
  thresholdNote: 'Call first. Do not wait for the checklist. The guideline asks for a multidisciplinary team (infectious diseases, ENT or skull-base surgery, ophthalmology, radiology, pathology, ICU or endocrine) and referral to the highest level of care if it is not available.',
  citations: [
    'Cornely OA, et al. Global guideline for the diagnosis and management of mucormycosis. Lancet Infect Dis. 2019;19(12):e405-e421.',
    'Voruz F, et al. The importance of MRI in the early diagnosis of acute invasive fungal rhinosinusitis. Diagnostics. 2025;15(3):311.',
  ],
  customRender(container) {
    const form = document.createElement('form');
    form.autocomplete = 'off';
    for (const text of CALL_SCRIPT_ITEMS) {
      const label = document.createElement('label');
      label.style.cssText = 'display:flex;gap:12px;align-items:flex-start;padding:14px 0;border-bottom:1px solid var(--color-border);line-height:1.5';
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.style.cssText = 'flex:none;width:22px;height:22px;margin:1px 0';
      label.append(box, text);
      form.append(label);
    }
    const clear = document.createElement('button');
    clear.type = 'reset';
    clear.className = 'btn-text';
    clear.textContent = 'Clear checklist';
    form.append(clear);
    container.append(form);
  },
};

export const MUCORMYCOSIS_CALCULATORS: Record<string, CalculatorDefinition> = {
  [MUCOR_DANGER_SCREEN.id]: MUCOR_DANGER_SCREEN,
  [MUCOR_AMB_DOSE.id]: MUCOR_AMB_DOSE,
  [MUCOR_CALL_SCRIPT.id]: MUCOR_CALL_SCRIPT,
};
