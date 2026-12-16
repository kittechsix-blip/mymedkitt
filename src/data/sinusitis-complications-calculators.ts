// myMedKitt: Acute Sinusitis and Complications calculators.
// ABRS Check: the guideline criteria (IDSA 2012, AAP 2013), with danger signs short-circuiting to the complication branch.
// Antibiotics: guideline choice plus per-dose milligrams. IDSA doses for sinusitis; FDA label doses for the intracranial regimen.
// Where a label has no CNS dose the output says "dose with pharmacy or infectious disease" and gives no milligrams.
// Pure logic is exported so the tests can call it. DOM APIs only.

import type { CalculatorDefinition } from '../components/calculator.js';

// ---------------------------------------------------------------------------
// ABRS Check
// ---------------------------------------------------------------------------

export type DangerSign = 'eye' | 'forehead' | 'brain' | 'cavernous' | 'host';

export interface AbrsInput {
  daysIll?: number;
  improving?: boolean;
  fever39?: boolean;
  daysPurulentOrPain?: number;
  doubleSickening?: boolean;
  worsening?: boolean;
  danger?: DangerSign[];
  atRiskHost?: boolean;
}

export interface AbrsResult {
  verdict: 'danger' | 'meets' | 'not-meets' | 'incomplete' | 'host-risk';
  criteria: string[];
  nodeId: string;
  text: string;
}

export const DANGER_NODE: Record<DangerSign, string> = {
  host: 'sinus-host',
  brain: 'sinus-brain',
  forehead: 'sinus-pott',
  cavernous: 'sinus-cst',
  eye: 'sinus-eye',
};

export const DANGER_LABEL: Record<DangerSign, string> = {
  host: 'Diabetes or immune suppression with facial numbness, black or necrotic tissue, or eye signs',
  eye: 'Eye signs: proptosis, painful or limited eye movement, vision change, red swollen lid',
  forehead: 'Forehead or scalp swelling',
  brain: 'Severe headache, vomiting, photophobia, neck stiffness, confusion, seizure, or a focal deficit',
  cavernous: 'Double vision or eye-movement palsy, ptosis, or eye signs on both sides',
};

export const DANGER_ORDER: DangerSign[] = ['host', 'brain', 'forehead', 'cavernous', 'eye'];

export const MUCOR_PROMPT = '**Ketoacidosis, poorly controlled diabetes, neutropenia, transplant or long steroids:** do not use this pathway until ENT has looked or an MRI plan is made, even with no numbness. Open [Mucormycosis](#/tree/mucormycosis).';

export function abrsCheck(input: AbrsInput): AbrsResult {
  const danger = DANGER_ORDER.filter((d) => (input.danger ?? []).includes(d));
  if (danger.length > 0) {
    const first = danger[0];
    const nodeId = DANGER_NODE[first];
    const listed = danger.map((d) => `${DANGER_LABEL[d]} (${DANGER_NODE[d]})`).join('; ');
    return {
      verdict: 'danger',
      criteria: danger.map((d) => DANGER_LABEL[d]),
      nodeId,
      text: `**DANGER SIGN PRESENT.** Skip the bacterial-or-viral question: this is a possible complication of sinusitis. Signs ticked: ${listed}. Start with: ${DANGER_LABEL[first]}. Do not send this patient home on oral antibiotics.`,
    };
  }
  if (input.atRiskHost === true) {
    return {
      verdict: 'host-risk',
      criteria: [],
      nodeId: 'sinus-host',
      text: `${MUCOR_PROMPT}`,
    };
  }
  const criteria: string[] = [];
  const okNum = (n?: number) => (typeof n === 'number' && Number.isFinite(n) && n >= 0 ? n : undefined);
  const days = okNum(input.daysIll);
  const pusDays = okNum(input.daysPurulentOrPain);
  const improving = input.improving === true;
  if (typeof days === 'number' && days >= 10 && !improving) criteria.push('Persistent: 10 days or more without clear improvement');
  if (input.fever39 === true && pusDays !== undefined && pusDays >= 3) {
    criteria.push('Severe onset: fever 39 C or higher with purulent discharge or facial pain for 3 or more consecutive days at the start');
  }
  if (input.doubleSickening === true) criteria.push('Double sickening: new fever, headache or more discharge after an initial improvement');
  if (input.worsening === true) criteria.push('Worsening course (AAP, child)');
  if (criteria.length > 0) {
    return {
      verdict: 'meets',
      criteria,
      nodeId: 'sinus-ww',
      text: `**MEETS THE BACTERIAL CRITERIA.** ${criteria.join('; ')}. Decide between antibiotics and watchful waiting: the guidelines disagree. [Open the decision](#/node/sinus-ww). Imaging is not needed to make this diagnosis.\n\n${MUCOR_PROMPT}`,
    };
  }
  if (input.fever39 === true && pusDays === undefined) {
    return { verdict: 'incomplete', criteria: [], nodeId: 'sinus-bacterial', text: '**Enter how many days of purulent discharge or facial pain.**' };
  }
  if (typeof days !== 'number') {
    return { verdict: 'incomplete', criteria: [], nodeId: 'sinus-bacterial', text: '**Enter the number of days of illness.**' };
  }
  return {
    verdict: 'not-meets',
    criteria: [],
    nodeId: 'sinus-viral',
    text: `**Only if you have checked every danger sign above and none is present:** this does not meet the bacterial criteria. Treat as a viral illness: symptom relief, no antibiotic, no imaging. Give return precautions. [Open the viral plan](#/node/sinus-viral).\n\n${MUCOR_PROMPT}`,
  };
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, text?: string, css?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (css) e.style.cssText = css;
  return e;
}

function checkbox(container: HTMLElement, text: string, onChange: () => void): HTMLInputElement {
  const label = el('label', undefined, 'display:flex;gap:12px;align-items:flex-start;padding:10px 0;line-height:1.4;min-height:44px');
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.style.cssText = 'flex:none;width:22px;height:22px;margin:1px 0';
  box.onchange = onChange;
  label.append(box, text);
  container.append(label);
  return box;
}

function numberField(container: HTMLElement, title: string, onChange: () => void, max = 60): HTMLInputElement {
  const label = el('label', title);
  label.className = 'calculator-field-label';
  const input = document.createElement('input');
  input.type = 'number';
  input.inputMode = 'numeric';
  input.min = '0';
  input.max = String(max);
  input.autocomplete = 'off';
  input.className = 'calculator-number-input';
  input.style.cssText = 'display:block;width:100%;min-height:44px;margin:6px 0 14px;box-sizing:border-box';
  input.oninput = onChange;
  label.append(input);
  container.append(label);
  return input;
}

function selectField(container: HTMLElement, title: string, choices: string[], onChange: () => void): HTMLSelectElement {
  const label = el('label', title);
  label.className = 'calculator-field-label';
  const menu = document.createElement('select');
  menu.className = 'calculator-select-input';
  menu.style.cssText = 'display:block;width:100%;min-height:44px;margin:6px 0 14px;box-sizing:border-box';
  menu.autocomplete = 'off';
  choices.forEach((c) => menu.add(new Option(c)));
  menu.onchange = onChange;
  label.append(menu);
  container.append(label);
  return menu;
}

function outputBox(container: HTMLElement): HTMLElement {
  const out = document.createElement('output');
  out.setAttribute('aria-live', 'polite');
  out.style.cssText = 'display:block;padding:12px;line-height:1.5;background:var(--color-surface-card);margin:12px 0;white-space:pre-line';
  container.append(out);
  return out;
}

/** Plain rendering of **bold** only; no innerHTML. Links are shown as their text. */
function renderPlain(out: HTMLElement, text: string): void {
  out.replaceChildren();
  const cleaned = text.replace(/\[([^\]]+)\]\(#[^)]*\)/g, '$1');
  const parts = cleaned.split(/\*\*/);
  parts.forEach((part, i) => {
    if (part === '') return;
    if (i % 2 === 1) out.append(el('strong', part));
    else out.append(document.createTextNode(part));
  });
}

export const SINUS_ABRS_CALCULATOR: CalculatorDefinition = {
  id: 'sinus-abrs',
  title: 'ABRS Check',
  subtitle: 'Acute bacterial rhinosinusitis criteria',
  description: 'Tick any danger sign first: it skips the bacterial question and goes to the complication branch. Otherwise enter the days of illness and the course. Adult and child criteria (IDSA 2012, AAP 2013).',
  fields: [],
  results: [],
  thresholdNote: 'Bacterial criteria: 10 days or more without improvement, OR severe onset (fever 39 C or higher with purulent discharge or facial pain for 3 or more days), OR double sickening (AAP adds worsening course in children). The tool shows the branch; the clinician decides.',
  citations: [
    'Chow AW, Benninger MS, Brook I, et al. IDSA clinical practice guideline for acute bacterial rhinosinusitis in children and adults. Clin Infect Dis. 2012;54(8):e72-e112. doi:10.1093/cid/cir1043',
    'Wald ER, Applegate KE, Bordley C, et al. Clinical practice guideline for the diagnosis and management of acute bacterial sinusitis in children aged 1 to 18 years. Pediatrics. 2013;132(1):e262-e280. doi:10.1542/peds.2013-1071',
  ],
  customRender(container) {
    const keys = Object.keys(DANGER_LABEL) as DangerSign[];
    const boxes = new Map<DangerSign, HTMLInputElement>();
    const out = outputBox(container);
    let days: HTMLInputElement;
    let improving: HTMLInputElement;
    let fever: HTMLInputElement;
    let purulent: HTMLInputElement;
    let double: HTMLInputElement;
    let worsening: HTMLInputElement;
    let atRisk: HTMLInputElement;
    const update = () => {
      const picked = keys.filter((k) => boxes.get(k)?.checked);
      const raw = days.value.trim();
      const rawPus = purulent.value.trim();
      const result = abrsCheck({
        daysIll: raw === '' ? undefined : Number(raw),
        improving: improving.checked,
        fever39: fever.checked,
        daysPurulentOrPain: rawPus === '' ? undefined : Number(rawPus),
        doubleSickening: double.checked,
        worsening: worsening.checked,
        danger: picked,
        atRiskHost: atRisk.checked,
      });
      renderPlain(out, result.text);
    };
    container.append(el('strong', 'Danger signs'));
    keys.forEach((k) => boxes.set(k, checkbox(container, DANGER_LABEL[k], update)));
    atRisk = checkbox(container, 'Ketoacidosis, poorly controlled diabetes, neutropenia, transplant or long steroids (no numbness needed)', update);
    container.append(el('strong', 'Course of the illness', 'display:block;margin-top:12px'));
    days = numberField(container, 'Days of illness so far', update);
    improving = checkbox(container, 'Getting clearly better', update);
    fever = checkbox(container, 'Fever 39 C (102.2 F) or higher at the start', update);
    purulent = numberField(container, 'Consecutive days of purulent nose discharge or facial pain at the start', update);
    double = checkbox(container, 'Double sickening: was improving, then new fever, headache or more discharge', update);
    worsening = checkbox(container, 'Child: worsening course', update);
    container.append(out);
    update();
  },
};

// ---------------------------------------------------------------------------
// Antibiotics
// ---------------------------------------------------------------------------

export type Setting = 'outpatient' | 'hospital' | 'intracranial';
export type Age = 'adult' | 'child';
export type Allergy = 'none' | 'beta-lactam' | 'type-1';

export interface AbxInput {
  setting: Setting;
  age: Age;
  weightKg?: number;
  allergy: Allergy;
}

export interface AbxResult {
  ok: boolean;
  lines: string[];
  text: string;
}

const PHARMACY = 'dose with pharmacy or infectious disease';

const round = (n: number, step = 1) => Math.round(n / step) * step;
const mg = (n: number) => `${round(n)} mg`;

export const WEIGHT_MIN = 1;
export const WEIGHT_MAX = 250;

export function validWeight(w?: number): boolean {
  return typeof w === 'number' && Number.isFinite(w) && w >= WEIGHT_MIN && w <= WEIGHT_MAX;
}

/** ceftriaxone label child cap for serious non-meningitis infection: total 2 g/day (label L3). */
export function perDose(daily: number, divisions: number, cap?: number): number {
  const d = daily / divisions;
  return cap !== undefined ? Math.min(d, cap) : d;
}

/** Adult ceilings. A child dose is never above these. Sources: IDSA adult doses; labels for levofloxacin, clindamycin, cefixime, cefpodoxime, cefotaxime, ceftriaxone (see WIRING). */
export const ADULT_CEILING = {
  amoxStdPerDose: 875,
  amoxHighPerDose: 2000,
  levoPerDay: 500,
  levoPerDoseSplit: 250,
  clindamycinPerDose: 450,
  cefiximePerDose: 200,
  cefpodoximePerDose: 200,
  cefotaximePerDose: 2000,
  ceftriaxoneHospPerDose: 1000,
  ampSulPerDose: 3000,
  ceftriaxoneIcPerDay: 4000,
  ceftriaxoneIcPerDoseQ12: 2000,
  // Meropenem 2 g per dose: label. Metronidazole 1000 mg per dose: label 4 g/24 h over 4 doses.
  meropenemPerDose: 2000,
  metroPerDose: 1000,
  // Unsourced agree-with-pharmacy limits (2020 vancomycin guideline could not be read).
  vancChildPerDose: 900,
  vancAdultPerDose: 3000,
  vancAdultPerDay: 4500,
};

const cap = (n: number, ceiling: number) => Math.min(n, ceiling);

/** Every weight-based child dose in the tool, already capped at the adult dose. */
export function childDoses(kg: number) {
  const C = ADULT_CEILING;
  return {
    amoxStd: cap(perDose(45 * kg, 2), C.amoxStdPerDose),
    amoxHigh: cap(perDose(90 * kg, 2), C.amoxHighPerDose),
    levoDayLo: cap(10 * kg, C.levoPerDay),
    levoDayHi: cap(20 * kg, C.levoPerDay),
    levoDoseLo: cap(perDose(10 * kg, 2), C.levoPerDoseSplit),
    levoDoseHi: cap(perDose(20 * kg, 2), C.levoPerDoseSplit),
    clindaLo: cap(perDose(30 * kg, 3), C.clindamycinPerDose),
    clindaHi: cap(perDose(40 * kg, 3), C.clindamycinPerDose),
    cefixime: cap(perDose(8 * kg, 2), C.cefiximePerDose),
    cefpodoxime: cap(perDose(10 * kg, 2), C.cefpodoximePerDose),
    ceftriaxoneHosp: cap(perDose(50 * kg, 2), C.ceftriaxoneHospPerDose),
    cefotaximeLo: cap(perDose(100 * kg, 4), C.cefotaximePerDose),
    cefotaximeHi: cap(perDose(200 * kg, 4), C.cefotaximePerDose),
    ampSulLo: cap(perDose(200 * kg, 4), C.ampSulPerDose),
    ampSulHi: cap(perDose(400 * kg, 4), C.ampSulPerDose),
    ceftriaxoneIcDay: cap(100 * kg, C.ceftriaxoneIcPerDay),
    ceftriaxoneIcDose: cap(perDose(100 * kg, 2), C.ceftriaxoneIcPerDoseQ12),
    cefotaximeIc: cap(perDose(180 * kg, 6), C.cefotaximePerDose),
    vancChild: cap(15 * kg, C.vancChildPerDose),
    vancAdultLo: cap(15 * kg, C.vancAdultPerDose),
    vancAdultHi: cap(20 * kg, C.vancAdultPerDose),
    meropenemChild: cap(40 * kg, C.meropenemPerDose),
    metroChildQ8: cap(perDose(30 * kg, 3), C.metroPerDose),
    metroChildQ6: cap(perDose(30 * kg, 4), C.metroPerDose),
  };
}

/** Metronidazole load plus three maintenance doses passes the 4 g/24 h label limit above this weight. */
export const METRONIDAZOLE_WARN_KG = 105;
export const METRONIDAZOLE_WARNING = 'Above about 105 kg the load plus three doses passes 4 g in the first 24 hours: agree the dose with pharmacy.';
const NEVER = 'Never above the adult dose.';

export function antibioticPlan(input: AbxInput): AbxResult {
  const { setting, age, allergy } = input;
  const w = input.weightKg;
  const needsWeight = age === 'child' || (setting === 'intracranial');
  if (needsWeight && !validWeight(w)) {
    return { ok: false, lines: [], text: '**Enter a weight in kg (1 to 250).** The doses are per kg.' };
  }
  const kg = w as number;
  const lines: string[] = [];
  const out = (head: string) => ({ ok: true, lines, text: `${head}\n\n${lines.map((l) => `• ${l}`).join('\n')}` });
  const d = needsWeight ? childDoses(kg) : childDoses(1);

  if (setting === 'outpatient') {
    if (age === 'adult') {
      if (allergy === 'none') {
        lines.push('**Amoxicillin-clavulanate 875/125 mg PO twice a day** (or 500/125 mg three times a day). IDSA: 5 to 7 days (AAO-HNS: 5 to 10).');
        lines.push('High dose, **2000/125 mg PO twice a day**, if penicillin-nonsusceptible pneumococcus is 10% or more locally, severe illness, age over 65, recent hospital stay or antibiotics, or immunocompromise.');
      } else {
        lines.push('**Doxycycline 100 mg PO twice a day** (or 200 mg once a day), OR **levofloxacin 500 mg PO daily**, OR **moxifloxacin 400 mg PO daily**.');
      }
      lines.push('Do not use a macrolide or trimethoprim-sulfamethoxazole (about 30% pneumococcal resistance).');
      return out('**ADULT, OUTPATIENT ABRS:**');
    }
    // child
    if (allergy === 'none') {
      if (kg >= 40) {
        lines.push('**40 kg or more: adult dosing** (label): amoxicillin-clavulanate 875/125 mg PO twice a day, or 2000/125 mg twice a day for high-dose triggers.');
      } else {
        lines.push(`**Amoxicillin-clavulanate standard dose: 45 mg/kg/day as amoxicillin, split twice a day = ${mg(d.amoxStd)} per dose.** ${NEVER}`);
        lines.push(`High dose (IDSA): 90 mg/kg/day split twice a day = ${mg(d.amoxHigh)} per dose. Use for daycare, age under 2, recent antibiotics or hospital stay, or high pneumococcal resistance. ${NEVER}`);
      }
      lines.push('Duration: IDSA 10 to 14 days. Reassess at 72 hours.');
    } else if (allergy === 'type-1') {
      lines.push(`**Levofloxacin 10 to 20 mg/kg/day PO**, every 12 to 24 hours. Per day: ${mg(d.levoDayLo)} to ${mg(d.levoDayHi)} (never above 500 mg a day); if split twice a day, ${mg(d.levoDoseLo)} to ${mg(d.levoDoseHi)} per dose (never above 250 mg). ${NEVER}`);
      lines.push('Discuss with pediatric infectious disease. Doxycycline is not for young children.');
    } else {
      lines.push(`**Clindamycin 30 to 40 mg/kg/day PO split three times a day** = ${mg(d.clindaLo)} to ${mg(d.clindaHi)} per dose (never above 450 mg). ${NEVER}`);
      lines.push(`PLUS **cefixime 8 mg/kg/day PO split twice a day** (${mg(d.cefixime)} per dose, never above 200 mg) OR **cefpodoxime 10 mg/kg/day PO split twice a day** (${mg(d.cefpodoxime)} per dose, never above 200 mg). ${NEVER}`);
    }
    lines.push('Do not use a macrolide or trimethoprim-sulfamethoxazole.');
    return out('**CHILD, OUTPATIENT ABRS (IDSA):**');
  }

  if (setting === 'hospital') {
    if (age === 'adult') {
      if (allergy === 'none') {
        lines.push('**Ceftriaxone 1 to 2 g IV every 12 to 24 hours**, OR **cefotaxime 2 g IV every 4 to 6 hours**, OR **ampicillin-sulbactam 1.5 to 3 g IV every 6 hours**.');
      } else {
        lines.push('**Levofloxacin 500 mg IV daily** OR **moxifloxacin 400 mg IV daily** (IDSA list for severe disease needing hospital care).');
      }
      lines.push('Add MRSA coverage only if orbital or intracranial extension is suspected and the patient is severely ill (IDSA).');
      return out('**ADULT, HOSPITAL (SEVERE SINUSITIS):**');
    }
    if (allergy === 'none') {
      lines.push(`**Ceftriaxone 50 mg/kg/day IV split every 12 hours** = ${mg(d.ceftriaxoneHosp)} per dose (label: do not exceed 2 g a day for serious infection other than meningitis). ${NEVER}`);
      lines.push(`OR **cefotaxime 100 to 200 mg/kg/day IV split every 6 hours** = ${mg(d.cefotaximeLo)} to ${mg(d.cefotaximeHi)} per dose (never above 2000 mg per dose; label 12 g a day maximum). ${NEVER}`);
      lines.push(`OR **ampicillin-sulbactam 200 to 400 mg/kg/day IV split every 6 hours** = ${mg(d.ampSulLo)} to ${mg(d.ampSulHi)} per dose of the combined weight (never above 3000 mg per dose). ${NEVER}`);
    } else {
      lines.push(`**Levofloxacin 10 to 20 mg/kg/day IV**, every 12 to 24 hours (IDSA). Per day ${mg(d.levoDayLo)} to ${mg(d.levoDayHi)} (never above 500 mg a day; 250 mg per dose if split). ${NEVER}`);
    }
    lines.push('Add MRSA coverage only if orbital or intracranial extension is suspected and the child is severely ill (IDSA).');
    return out('**CHILD, HOSPITAL (SEVERE SINUSITIS):**');
  }

  // intracranial
  const head = '**INTRACRANIAL COMPLICATION OR POTT PUFFY TUMOR, IV:** choice from ESCMID (third-generation cephalosporin PLUS metronidazole); the German PEG guideline adds linezolid. Milligrams are FDA label doses, except adult ceftriaxone, which is the published meningitis dose.';
  const vancAdult = `**Very ill, meningitis signs, cavernous sinus thrombosis or MRSA risk: add vancomycin** 15 to 20 mg/kg = ${mg(d.vancAdultLo)} to ${mg(d.vancAdultHi)} IV every 8 to 12 hours. Single dose never above 3000 mg; above 4,500 mg a day, agree the dose with pharmacy first. Adjust for kidney function with pharmacy.`;
  const vancChild = `**Very ill, meningitis signs, cavernous sinus thrombosis or MRSA risk: add vancomycin** 15 mg/kg = ${mg(d.vancChild)} IV every 6 hours (never above 900 mg per dose). Adjust for kidney function with pharmacy.`;
  if (allergy === 'type-1') {
    lines.push('**Severe cephalosporin reaction:** ' + (age === 'adult' ? 'meropenem 2 g IV every 8 hours plus vancomycin' : `meropenem ${mg(d.meropenemChild)} IV every 8 hours (40 mg/kg, never above 2000 mg; label, age 3 months or older) plus vancomycin`) + ', with infectious disease on the phone. Do not delay the first dose.');
    lines.push(age === 'adult' ? vancAdult : vancChild);
    return out(head);
  }
  if (allergy === 'beta-lactam') {
    lines.push('**Penicillin allergy only:** ceftriaxone is usually acceptable because the side chain differs. **Severe cephalosporin reaction:** ' + (age === 'adult' ? 'meropenem 2 g IV every 8 hours plus vancomycin' : `meropenem ${mg(d.meropenemChild)} IV every 8 hours (40 mg/kg, never above 2000 mg) plus vancomycin`) + ', with infectious disease on the phone. Do not delay the first dose.');
  }
  if (age === 'adult') {
    lines.push('**Ceftriaxone 2 g IV every 12 hours** (adult meningitis dose; label ceiling 4 g a day). Confirm with infectious disease.');
    lines.push('OR **cefotaxime** (label): life-threatening infection 2 g IV every 4 hours, up to 12 g a day.');
    lines.push(`PLUS **metronidazole IV** (label, adults, CNS infection and brain abscess listed): load **${mg(15 * kg)}** (15 mg/kg) over 1 hour, then **${mg(7.5 * kg)}** (7.5 mg/kg) over 1 hour every 6 hours, first maintenance dose 6 hours after the load. Not above 4 g in 24 hours${7.5 * kg * 4 > 4000 ? ` (this weight reaches ${mg(7.5 * kg * 4)} a day: cap at 4 g, ${mg(1000)} per dose)` : ''}.${kg > METRONIDAZOLE_WARN_KG ? ' **' + METRONIDAZOLE_WARNING + '**' : ''}`);
    lines.push(vancAdult);
    lines.push('PEG adds **linezolid** for MRSA. The linezolid label has no CNS dose: **' + PHARMACY + '**.');
    lines.push('Duration: PEG 30 to 60 days; frontal osteomyelitis about 6 weeks; ESCMID brain abscess 6 to 8 weeks.');
    return out(head);
  }
  if (kg >= 50) {
    lines.push('**50 kg or more:** cefotaxime label uses the adult dose (2 g IV every 4 hours for life-threatening infection, 12 g a day maximum). Ceftriaxone label: meningitis 100 mg/kg/day, not above 4 g a day.');
  }
  lines.push(`**Ceftriaxone** (label, meningitis dose): 100 mg/kg/day, once a day or split every 12 hours, not above 4 g a day = **${mg(d.ceftriaxoneIcDay)} a day**, or ${mg(d.ceftriaxoneIcDose)} per dose if split twice a day. Label initial dose 100 mg/kg, not above 4 g. ${NEVER}`);
  lines.push(`OR **cefotaxime** (label, under 50 kg): 50 to 180 mg/kg/day split into 4 to 6 doses, the higher end for meningitis or severe infection. At 180 mg/kg/day split 6 ways = ${mg(d.cefotaximeIc)} per dose (never above 2000 mg). ${NEVER}`);
  lines.push(`PLUS **metronidazole:** the label has no pediatric brain-infection dose. The Orbital Cellulitis consult uses 30 mg/kg/day IV divided every 6 to 8 hours, not above the adult dose = ${mg(d.metroChildQ8)} every 8 hours or ${mg(d.metroChildQ6)} every 6 hours (never above 1000 mg per dose). Confirm with pharmacy or infectious disease, but do not delay the first dose. ${NEVER}`);
  lines.push(vancChild);
  lines.push('PEG adds **linezolid** for MRSA. The linezolid label has no CNS dose: **' + PHARMACY + '**.');
  lines.push('Duration: PEG 30 to 60 days; frontal osteomyelitis about 6 weeks.');
  return out(head);
}

export const SINUS_ANTIBIOTICS_CALCULATOR: CalculatorDefinition = {
  id: 'sinus-antibiotics',
  title: 'Antibiotics',
  subtitle: 'Sinusitis and complications: regimen and dose',
  description: 'Choose the setting, age and allergy. Child doses need a weight in kg. Doses for outpatient and hospital sinusitis are IDSA 2012; intracranial doses are FDA label doses, except adult ceftriaxone (published meningitis dose). Caps are shown only where a label states one.',
  fields: [],
  results: [],
  thresholdNote: 'Check renal function, allergy history and local resistance. Where this tool says "dose with pharmacy or infectious disease", the label has no dose for this infection and none is given here.',
  citations: [
    'Chow AW, et al. IDSA clinical practice guideline for acute bacterial rhinosinusitis in children and adults. Clin Infect Dis. 2012;54(8):e72-e112. doi:10.1093/cid/cir1043',
    'Bodilsen J, D\'Alessandris QG, Humphreys H, et al. ESCMID guideline on brain abscess. Clin Microbiol Infect. 2024;30(1):66-89. doi:10.1016/j.cmi.2023.08.016',
    'Olzowy B, Al-Nawas B, Havel M, Karbach J, Muller R. Calculated parenteral initial treatment of bacterial infections: ear, nose, throat and mouth and jaw area. GMS Infect Dis. 2020;8:Doc14. doi:10.3205/id000058',
    'Raemy S, et al. Penicillin-susceptible Streptococcus pneumoniae meningitis in adults: does the ceftriaxone dosing matter? Antibiotics (Basel). 2023;12(5):878. doi:10.3390/antibiotics12050878',
    'FDA labels read on openFDA 2026-12-16: ceftriaxone (Hospira), Claforan (SteriMax), metronidazole injection (Hospira), Zyvox (Pharmacia and Upjohn).',
  ],
  customRender(container) {
    const out = outputBox(container);
    let setting: HTMLSelectElement;
    let age: HTMLSelectElement;
    let allergy: HTMLSelectElement;
    let weight: HTMLInputElement;
    const settingKeys: Setting[] = ['outpatient', 'hospital', 'intracranial'];
    const allergyKeys: Allergy[] = ['none', 'beta-lactam', 'type-1'];
    const update = () => {
      const raw = weight.value.trim();
      const result = antibioticPlan({
        setting: settingKeys[setting.selectedIndex],
        age: age.selectedIndex === 0 ? 'adult' : 'child',
        weightKg: raw === '' ? undefined : Number(raw),
        allergy: allergyKeys[allergy.selectedIndex],
      });
      renderPlain(out, result.text);
    };
    setting = selectField(container, 'Setting', ['Outpatient sinusitis', 'Hospital: severe sinusitis (IV)', 'Intracranial complication or Pott puffy tumor (IV)'], update);
    age = selectField(container, 'Age', ['Adult', 'Child'], update);
    allergy = selectField(container, 'Allergy', ['None', 'Penicillin or beta-lactam allergy, not an immediate reaction', 'Immediate (type I) reaction or severe cephalosporin reaction'], update);
    weight = numberField(container, 'Weight in kg (needed for children and for the intracranial regimen)', update, WEIGHT_MAX);
    container.append(out);
    update();
  },
};

export const SINUSITIS_COMPLICATIONS_CALCULATORS: Record<string, CalculatorDefinition> = {
  'sinus-abrs': SINUS_ABRS_CALCULATOR,
  'sinus-antibiotics': SINUS_ANTIBIOTICS_CALCULATOR,
};
