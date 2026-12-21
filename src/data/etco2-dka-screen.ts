// myMedKitt: ETCO2 and DKA tool. Places one ETCO2 value against each study's own cut-off, side by side. It never names a diagnosis and never merges cut-offs.
// Every number is from the study's PubMed abstract (re-read 2026-12-21): Fearon 2002 (children), Soleimanpour 2013 (adults over 18), Bhattaram 2023,
// Kartal 2011, Peng and Manini 2024 (the abstracts do not state an age group), Hunter 2020 (no cut-off, so it is not placed).
// Zero means "not entered". Age group 0 means "not selected".
import type { CalculatorDefinition } from '../components/calculator.js';
import { ETCO2_CITATIONS } from './trees/etco2.js';

export type AgeGroup = 'adult' | 'child';
export type Position = 'below' | 'between' | 'above' | 'inside' | 'outside';
export interface StudyLine { study: string; group: string; position: Position; text: string }
export interface DkaScreenReport { entered: boolean; needsAge: boolean; lines: StudyLine[] }

const pos = (n?: number): n is number => typeof n === 'number' && Number.isFinite(n) && n > 0;

/** Child study: below 29 and 36 or more (Fearon 2002). */
function fearon(v: number): StudyLine {
  const base = { study: 'Fearon 2002', group: '42 children with suspected DKA' };
  if (v < 29) return { ...base, position: 'below', text: 'Below 29 torr. In that study this cut-off had sensitivity 0.83 and specificity 1.0 for DKA.' };
  if (v >= 36) return { ...base, position: 'above', text: '36 or more. In that study no child with 36 or more had DKA (sensitivity 1.0 for that rule-out).' };
  return { ...base, position: 'between', text: 'Between 29 and 36. Neither cut-off in that study applies.' };
}

/** Adult study: above 24.5 rules out DKA (Soleimanpour 2013). */
function soleimanpour(v: number): StudyLine {
  const base = { study: 'Soleimanpour 2013', group: '181 adults, glucose over 250 mg/dL' };
  if (v > 24.5) return { ...base, position: 'above', text: 'Above 24.5. In that study this ruled out DKA with sensitivity and specificity of 0.90.' };
  return { ...base, position: 'below', text: '24.5 or below. In that study values below 24.5 could not tell DKA from other conditions.' };
}

/** Bhattaram 2023: 24 or less rules in, above 26 rules out. */
function bhattaram(v: number): StudyLine {
  const base = { study: 'Bhattaram 2023', group: '123 patients, glucose over 250 and ketones 2+ (age group not stated in the abstract)' };
  if (v <= 24) return { ...base, position: 'below', text: '24 or less. In that study this ruled in DKA with sensitivity 93.0% and specificity 91.9%.' };
  if (v > 26) return { ...base, position: 'above', text: 'Above 26. In that study this ruled out DKA with sensitivity 98.8% and specificity 75.7%.' };
  return { ...base, position: 'between', text: 'Above 24 and up to 26. Neither cut-off in that study applies.' };
}

/** Kartal 2011: 25 or less (positive LR 2.7) and 36 or more (negative LR 0.05) for low bicarbonate. */
function kartal(v: number): StudyLine {
  const base = { study: 'Kartal 2011', group: '240 non-intubated ED patients; outcome was low bicarbonate, not DKA (age group not stated)' };
  if (v <= 25) return { ...base, position: 'below', text: '25 or less. Positive likelihood ratio 2.7 for low bicarbonate in that study.' };
  if (v >= 36) return { ...base, position: 'above', text: '36 or more. Negative likelihood ratio 0.05 for low bicarbonate in that study.' };
  return { ...base, position: 'between', text: 'Above 25 and below 36. Neither likelihood ratio in that study applies.' };
}

/** Peng and Manini 2024: below 32 for acidemia (positive LR 4.68, negative LR 0.34). */
function peng(v: number): StudyLine {
  const base = { study: 'Peng and Manini 2024', group: '100 triage patients; outcome was acidemia, not DKA (age group not stated)' };
  if (v < 32) return { ...base, position: 'below', text: 'Below 32. Positive likelihood ratio 4.68 for acidemia in that study (sensitivity 71.4%, specificity 84.7%).' };
  return { ...base, position: 'above', text: '32 or above. Negative likelihood ratio 0.34 for acidemia in that study.' };
}

export function dkaScreenReport(input: { age?: AgeGroup; etco2?: number }): DkaScreenReport {
  if (!pos(input.etco2)) return { entered: false, needsAge: false, lines: [] };
  if (!input.age) return { entered: true, needsAge: true, lines: [] };
  const v = input.etco2;
  const lines = input.age === 'child' ? [fearon(v)] : [soleimanpour(v)];
  lines.push(bhattaram(v), kartal(v), peng(v));
  return { entered: true, needsAge: false, lines };
}

const cite = (n: number) => ETCO2_CITATIONS.find(c => c.num === n)!.text;

export const ETCO2_DKA_SCREEN: CalculatorDefinition = {
  id: 'etco2-dka-screen',
  title: 'ETCO2 and DKA: what each study says',
  subtitle: 'One ETCO2 value placed against each study\'s own cut-off',
  description: 'Pick the age group and enter the ETCO2 in mmHg. The tool shows what each study\'s cut-off says about that value, side by side. It never merges the cut-offs and never says whether the patient has DKA. Confirm with a blood gas and ketones.',
  fields: [
    { name: 'age', label: 'Age group', type: 'select', points: 0, hideOptionPoints: true,
      selectOptions: [{ label: 'Not selected', points: 0 }, { label: 'Adult (18 or older)', points: 1 }, { label: 'Child', points: 2 }] },
    { name: 'etco2', label: 'ETCO2', type: 'number', points: 0, unit: 'mmHg', description: 'Leave 0 if not measured.' },
  ],
  results: [],
  thresholdNote: 'Cut-offs as each study states them: children below 29 (rule in) and 36 or more (rule out); adults above 24.5 (rule out); 24 or less (rule in) and above 26 (rule out); 25 or less and 36 or more for low bicarbonate; below 32 for acidemia. No study here uses 35.',
  citations: [cite(26), cite(27), cite(28), cite(29), cite(30), cite(31)],
  computeResult(values: Record<string, number>) {
    const age = values.age === 1 ? 'adult' : values.age === 2 ? 'child' : undefined;
    const r = dkaScreenReport({ age, etco2: values.etco2 });
    if (!r.entered || r.needsAge) {
      return { value: r.entered ? 'Pick an age group' : 'Enter ETCO2', label: 'ETCO2 and DKA', colorVar: '--color-warning',
        description: '**NO RESULT YET:**\n\n• Pick the age group and enter an ETCO2 above zero.' };
    }
    const body = r.lines.map(l => `**${l.study.toUpperCase()}** (${l.group}):\n• ${l.text}`).join('\n\n');
    const footer = '\n\n**READ THIS WITH CARE:**\n• This places one number against each study. It does not diagnose DKA.\n• Hyperventilation, shock and PE lower ETCO2 without acidosis.\n• Confirm with a blood gas and ketones.';
    return { value: `ETCO2 ${values.etco2} mmHg`, label: 'Placed against each study', colorVar: '--color-warning', description: body + footer };
  },
};
