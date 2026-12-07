// myMedKitt: valproate toxicity tools. L-carnitine dosing and EXTRIP dialysis screen.
// Pure functions plus structural calculator definitions (type-only imports avoid a registry cycle).

/** Loading dose, maintenance dose and caps as published; see citations on the definitions. */
export const VPA_CARNITINE = {
  loadMgPerKg: 100,
  loadMaxMg: 6000,
  maintMgPerKg: 15,
  maintDosesPer24h: 6,
  dailyCapMg: 12000,
  perrottMgPerKg: 50,
  perrottMaxMg: 3000,
} as const;

export interface VpaCarnitineDose {
  loadMg: number;
  loadCapped: boolean;
  /** One q4h maintenance dose (15 mg/kg, no per-dose cap). */
  maintMg: number;
  /** Load plus six q4h doses. */
  firstDayMg: number;
  /** Perrott alternative: one q8h dose (50 mg/kg, max 3 g). */
  perrottMg: number;
  perrottCapped: boolean;
}

const positiveFinite = (value: number | undefined): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value > 0;

export function calculateVpaCarnitine(input: { weightKg?: number }): VpaCarnitineDose | null {
  if (!positiveFinite(input.weightKg)) return null;
  const k = VPA_CARNITINE;
  const w = input.weightKg;
  const load = k.loadMgPerKg * w;
  const maint = k.maintMgPerKg * w;
  const loadMg = Math.min(load, k.loadMaxMg);
  const perrott = k.perrottMgPerKg * w;
  return {
    loadMg,
    loadCapped: load > k.loadMaxMg,
    maintMg: maint,
    firstDayMg: loadMg + maint * k.maintDosesPer24h,
    perrottMg: Math.min(perrott, k.perrottMaxMg),
    perrottCapped: perrott > k.perrottMaxMg,
  };
}

export interface VpaExtripInput {
  /** 0 or undefined = not entered */
  level?: number;
  unit: 'mg/L' | 'umol/L';
  cerebralEdema?: boolean;
  shock?: boolean;
  ventilatedComa?: boolean;
  hyperammonemia?: boolean;
  phLow?: boolean;
}

export interface VpaExtripResult {
  verdict: 'recommended' | 'suggested' | 'none';
  recommended: string[];
  suggested: string[];
}

/** EXTRIP 2015 (abstract): recommended 1D = level >1300 mg/L (9000 umol/L), cerebral edema, shock; suggested 2D = level >900 mg/L (6250 umol/L), coma or respiratory depression needing ventilation, acute hyperammonemia, pH <=7.10. */
export function screenVpaExtrip(input: VpaExtripInput): VpaExtripResult {
  const mg = input.unit === 'mg/L';
  const level = positiveFinite(input.level) ? input.level : 0;
  const recommended: string[] = [];
  const suggested: string[] = [];
  if (level > (mg ? 1300 : 9000)) recommended.push(`VPA level above ${mg ? '1300 mg/L' : '9000 umol/L'}`);
  if (input.cerebralEdema) recommended.push('Cerebral edema');
  if (input.shock) recommended.push('Shock');
  if (level > (mg ? 900 : 6250)) suggested.push(`VPA level above ${mg ? '900 mg/L' : '6250 umol/L'}`);
  if (input.ventilatedComa) suggested.push('Coma or respiratory depression requiring mechanical ventilation');
  if (input.hyperammonemia) suggested.push('Acute hyperammonemia');
  if (input.phLow) suggested.push('pH 7.10 or lower');
  // A level above 1300 also exceeds 900: report it once, under the stronger tier.
  const dedup = level > (mg ? 1300 : 9000) ? suggested.filter((s) => !s.startsWith('VPA level')) : suggested;
  return { verdict: recommended.length ? 'recommended' : dedup.length ? 'suggested' : 'none', recommended, suggested: dedup };
}

const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 1 });

export const VPA_L_CARNITINE_CALCULATOR = {
  id: 'vpa-l-carnitine',
  title: 'Valproate: L-Carnitine',
  subtitle: 'IV loading and maintenance dose',
  description: 'For symptomatic valproate toxicity with encephalopathy, hyperammonemia or hepatotoxicity. Enter weight to get the IV loading dose and q4h maintenance dose. All published regimens are empirical, based on case reports.',
  fields: [
    { name: 'weight', label: 'Weight', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'kg',
      description: 'Actual body weight in kilograms.' },
  ],
  results: [],
  thresholdNote: 'Continue until ammonia normalizes and the patient improves clinically. Sources describe regimens as empirical; confirm dosing with pharmacy and the poison center (1-800-222-1222).',
  citations: [
    'Gziut T, Thanacoody R. L-carnitine for valproic acid-induced toxicity. Br J Clin Pharmacol. 2025;91(3):636. doi:10.1111/bcp.16233 (CC BY 4.0). UK regimen: 100 mg/kg IV over 30-60 min (max 6 g), then 15 mg/kg IV every 4 h.',
    'University of Maryland EM Educational Pearls #2562, Valproic acid toxicity (Kim, 2014). 100 mg/kg (max 6 g) IV over 30 min, then 15 mg/kg IV every 4 h.',
    'CIUSSS de la Capitale-Nationale. Levocarnitine antidote monograph. 100 mg/kg direct IV (max 6 g), then 15 mg/kg every 4 h; maximum 12 g/24 h; adult and pediatric. https://www.ciusss-capitalenationale.gouv.qc.ca/en/antidotes/levocarnitine',
    'Perrott J, Murphy NG, Zed PJ. L-carnitine for acute valproic acid overdose: a systematic review of published cases. Ann Pharmacother. 2010;44(7-8):1287-1293. PMID 20587742 (abstract only). Alternative regimen.',
  ],
  computeResult(values: Record<string, number>) {
    const dose = calculateVpaCarnitine({ weightKg: values.weight });
    if (!dose) {
      return { value: 'Weight needed', label: 'Enter weight', colorVar: '--color-warning',
        description: '**WEIGHT REQUIRED**\n\nEnter a positive weight in kg. No dose is calculated from a missing or invalid weight.' };
    }
    return {
      value: `${fmt(dose.loadMg)} mg load`,
      label: 'L-carnitine IV loading dose',
      colorVar: '--color-danger',
      description:
        `**LOAD:** ${fmt(dose.loadMg)} mg IV over 30 to 60 min (100 mg/kg, maximum 6 g)${dose.loadCapped ? '. Limited by the 6 g maximum.' : '.'}`
        + `\n\n**MAINTENANCE:** ${fmt(dose.maintMg)} mg IV every 4 h (15 mg/kg).`
        + `\n\n**FIRST 24 H TOTAL:** ${fmt(dose.firstDayMg)} mg (load + six q4h doses). The Quebec monograph does not say whether the load counts toward its 12,000 mg/24 h maximum.`
        + (dose.firstDayMg > VPA_CARNITINE.dailyCapMg ? '\n\n**ABOVE 12 G/24 H:** exceeds the Quebec monograph 24 h maximum; confirm the regimen with toxicology or the poison center (1-800-222-1222).' : '')
        + `\n\n**ALTERNATIVE (PERROTT 2010, ABSTRACT ONLY):** 100 mg/kg once, then ${fmt(dose.perrottMg)} mg IV every 8 h (50 mg/kg, maximum 3 g per dose)${dose.perrottCapped ? '. Limited by the 3 g maximum.' : '.'}`
        + '\n\n**STOP WHEN:** ammonia is normal or falling and the patient is clinically improving; confirm with the poison center. L-carnitine is dialysable (Quebec).',
    };
  },
};

export const VPA_EXTRIP_CALCULATOR = {
  id: 'vpa-extrip',
  title: 'Valproate: EXTRIP Dialysis',
  subtitle: 'Extracorporeal treatment screen',
  description: 'EXTRIP 2015 criteria for valproate poisoning. Enter the highest measured level and turn on any finding that is present. One criterion is enough. Evidence quality is very low for all recommendations.',
  fields: [
    { name: 'unit', label: 'Level units', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: [{ label: 'mg/L (same as mcg/mL)', points: 1 }, { label: 'umol/L', points: 2 }] },
    { name: 'level', label: 'Highest VPA level', type: 'number' as const, points: 0, valueIsPoints: true,
      description: 'Leave blank if no level yet. Dilute the sample for very high levels (LITFL).' },
    { name: 'cerebralEdema', label: 'Cerebral edema', type: 'toggle' as const, points: 1 },
    { name: 'shock', label: 'Shock', type: 'toggle' as const, points: 1 },
    { name: 'ventilatedComa', label: 'Coma or respiratory depression requiring mechanical ventilation', type: 'toggle' as const, points: 1 },
    { name: 'hyperammonemia', label: 'Acute hyperammonemia', type: 'toggle' as const, points: 1 },
    { name: 'phLow', label: 'pH 7.10 or lower', type: 'toggle' as const, points: 1 },
  ],
  results: [],
  thresholdNote: 'EXTRIP numeric thresholds come from the published abstract. Not meeting a criterion does not replace toxicology advice; repeat the screen as levels and the clinical picture change.',
  citations: [
    'Ghannoum M, Laliberte M, Nolin TD, et al. Extracorporeal treatment for valproic acid poisoning: systematic review and recommendations from the EXTRIP workgroup. Clin Toxicol (Phila). 2015;53(5):454-465. PMID 25950372 (abstract only).',
  ],
  computeResult(values: Record<string, number>) {
    const unit = values.unit === 2 ? 'umol/L' : 'mg/L';
    const r = screenVpaExtrip({
      level: values.level,
      unit,
      cerebralEdema: values.cerebralEdema > 0,
      shock: values.shock > 0,
      ventilatedComa: values.ventilatedComa > 0,
      hyperammonemia: values.hyperammonemia > 0,
      phLow: values.phLow > 0,
    });
    const anyInput = positiveFinite(values.level) || [values.cerebralEdema, values.shock, values.ventilatedComa, values.hyperammonemia, values.phLow].some((v) => v > 0);
    if (!anyInput) {
      return { value: 'Enter level or findings', label: 'EXTRIP', colorVar: '--color-warning',
        description: '**NO INPUT YET**\n\nEnter the highest valproate level or turn on a clinical finding. No verdict is given until something is entered.' };
    }
    const entered = positiveFinite(values.level)
      ? `**ENTERED:** ${fmt(values.level)} ${unit} (= ${fmt(Math.round(values.level * (unit === 'mg/L' ? 6250 / 900 : 900 / 6250)))} ${unit === 'mg/L' ? 'umol/L' : 'mg/L'}, approximate, using EXTRIP's 900 mg/L = 6250 umol/L pairing)\n\n`
      : '';
    const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');
    const how = '\n\n**MODALITY:** intermittent hemodialysis is preferred (1D). If it is not available, intermittent hemoperfusion (1D) or CRRT (2D) is acceptable.'
      + '\n\n**STOP WHEN:** clinical improvement is apparent (1D) or the VPA level is 50 to 100 mg/L (350 to 700 umol/L) (2D).';
    if (r.verdict === 'recommended') {
      return { value: 'ECTR recommended', label: 'EXTRIP 1D', colorVar: '--color-danger',
        description: `${entered}**RECOMMENDED CRITERIA MET (1D):**\n${list(r.recommended)}`
          + (r.suggested.length ? `\n\n**ALSO MET (SUGGESTED, 2D):**\n${list(r.suggested)}` : '') + how };
    }
    if (r.verdict === 'suggested') {
      return { value: 'ECTR suggested', label: 'EXTRIP 2D', colorVar: '--color-warning',
        description: `${entered}**SUGGESTED CRITERIA MET (2D):**\n${list(r.suggested)}` + how };
    }
    return { value: 'No criterion met', label: 'EXTRIP', colorVar: '--color-success',
      description: entered + '**NO EXTRIP CRITERION MET** with the inputs given.\n\nRepeat the screen with serial levels (peaks can be delayed up to 18 h) and as the clinical picture changes. Discuss with the poison center: 1-800-222-1222.' };
  },
};
