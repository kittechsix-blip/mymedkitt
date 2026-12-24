// MedKitt: KDIGO acute kidney injury stage (KDIGO 2012, recommendations 2.1.1 and 2.1.2).
// Pure function plus a structural calculator definition. Creatinine in mg/dL, adults.

export type AkiWindow = '48h' | '7d' | 'longer' | 'unknown';
/** 0 = not low or not measured; 1 = under 0.5 for 6-12 h; 2 = under 0.5 for 12 h or more; 3 = under 0.3 for 24 h or anuria 12 h. */
export type AkiUrine = 0 | 1 | 2 | 3;

export interface KdigoInput {
  baseline?: number;
  current?: number;
  window?: AkiWindow;
  urine?: AkiUrine;
  dialysis?: boolean;
}

export interface KdigoResult {
  status: 'incomplete' | 'staged' | 'not-met';
  stage: 0 | 1 | 2 | 3;
  creatinineStage: 0 | 1 | 2 | 3;
  ratio: number | null;
  rise: number | null;
}

const pos = (v: number | undefined): v is number => typeof v === 'number' && Number.isFinite(v) && v > 0;
const round = (n: number) => Math.round(n * 10000) / 10000;

export function kdigoStage(input: KdigoInput): KdigoResult {
  const urine: AkiUrine = input.urine ?? 0;
  const window: AkiWindow = input.window ?? 'unknown';
  let ratio: number | null = null;
  let rise: number | null = null;
  let creatinineStage: 0 | 1 | 2 | 3 = 0;
  if (pos(input.baseline) && pos(input.current)) {
    ratio = round(input.current / input.baseline);
    rise = round(input.current - input.baseline);
    const acute = (window === '48h' && (rise >= 0.3 || ratio >= 1.5)) || (window === '7d' && ratio >= 1.5);
    if (acute) creatinineStage = ratio >= 3 || input.current >= 4 ? 3 : ratio >= 2 ? 2 : 1;
  }
  const stage = Math.max(creatinineStage, urine, input.dialysis ? 3 : 0) as 0 | 1 | 2 | 3;
  if (stage > 0) return { status: 'staged', stage, creatinineStage, ratio, rise };
  const haveCreatinine = ratio !== null && window !== 'unknown';
  return { status: haveCreatinine ? 'not-met' : 'incomplete', stage: 0, creatinineStage, ratio, rise };
}

const WINDOWS: AkiWindow[] = ['unknown', '48h', '7d', 'longer'];
const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });

export const AKI_KDIGO_CALCULATOR = {
  id: 'aki-kdigo',
  title: 'KDIGO AKI Stage',
  subtitle: 'Creatinine and urine output, adults',
  description: 'Enter the baseline and current creatinine, how fast it rose, and the urine output. The stage is the worse of the two.',
  fields: [
    { name: 'baseline', label: 'Baseline creatinine', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mg/dL' },
    { name: 'current', label: 'Current creatinine', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mg/dL' },
    {
      name: 'window', label: 'The rise happened', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Choose', points: 0 },
        { label: 'Within 48 hours', points: 1 },
        { label: 'Within 7 days (known or presumed)', points: 2 },
        { label: 'Over longer than 7 days', points: 3 },
      ],
    },
    {
      name: 'urine', label: 'Urine output', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Not low, or not measured', points: 0 },
        { label: 'Under 0.5 mL/kg/h for 6 to 12 hours', points: 1 },
        { label: 'Under 0.5 mL/kg/h for 12 hours or more', points: 2 },
        { label: 'Under 0.3 for 24 hours, or none for 12 hours', points: 3 },
      ],
    },
    { name: 'dialysis', label: 'Dialysis started for this injury', type: 'toggle' as const, points: 1 },
  ],
  results: [],
  thresholdNote: 'Creatinine of 4.0 mg/dL or more is stage 3 only if the AKI definition is also met. Under 18 years, eGFR under 35 is also stage 3 and is not calculated here.',
  citations: [
    'KDIGO Acute Kidney Injury Work Group. KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012;2(1):1-138. Recommendations 2.1.1 and 2.1.2.',
  ],
  computeResult(values: Record<string, number>) {
    const r = kdigoStage({
      baseline: values.baseline,
      current: values.current,
      window: WINDOWS[values.window ?? 0],
      urine: (values.urine ?? 0) as AkiUrine,
      dialysis: values.dialysis > 0,
    });
    const sum = r.ratio === null ? '' : `**CREATININE:** ${fmt(values.current)} / ${fmt(values.baseline)} = ${fmt(r.ratio)} times baseline. Change ${fmt(r.rise as number)} mg/dL.\n\n`;
    if (r.status === 'incomplete') {
      return { value: 'Need more', label: 'KDIGO stage', colorVar: '--color-warning',
        description: `${sum}**INCOMPLETE:** enter both creatinine values and how fast the rise happened, or the urine output. Without a baseline, do not call it normal.` };
    }
    if (r.status === 'not-met') {
      return { value: 'No AKI', label: 'Definition not met', colorVar: '--color-success',
        description: `${sum}**NEXT:** these numbers do not meet the KDIGO definition. Repeat creatinine and follow urine output if the illness continues. A slow rise may be kidney disease that still needs follow-up.` };
    }
    const next = r.stage === 3
      ? 'Admit and call nephrology within 24 hours. Check potassium, ECG and the need for dialysis now.'
      : r.stage === 2
        ? 'Admit. Find the cause, stop kidney-toxic drugs, follow urine output and repeat creatinine and potassium.'
        : 'Find and correct the cause, stop kidney-toxic drugs and repeat creatinine and potassium.';
    return { value: `Stage ${r.stage}`, label: 'KDIGO AKI', colorVar: r.stage === 1 ? '--color-warning' : '--color-danger',
      description: `${sum}**NEXT:** ${next}` };
  },
};
