// myMedKitt: Revised Trauma Score. Champion 1989 (J Trauma 29:623-629, PMID 2657085, abstract read): the score uses GCS, systolic pressure and respiratory rate.
// Coded values and weights are from Xiang 2025 (BMC Emerg Med, PMC12801983, Table 2), a secondary open-access source:
//   GCS 13-15 = 4, 9-12 = 3, 6-8 = 2, 4-5 = 1, 3 = 0; SBP over 89 = 4, 76-89 = 3, 50-75 = 2, 1-49 = 1, 0 = 0; RR 10-29 = 4, over 29 = 3, 6-9 = 2, 1-5 = 1, 0 = 0.
//   RTS = 0.9368 (GCS code) + 0.7326 (SBP code) + 0.2908 (RR code). The maximum, 7.8408, follows by arithmetic.
// The triage RTS is the sum of the three coded values (Champion abstract), so it runs from 0 to 12.
// No cut-off for care is given: the tool describes severity and decides nothing.
import type { CalculatorDefinition } from '../components/calculator.js';
import { ATLS_CITATIONS } from './trees/atls.js';

export const RTS_WEIGHTS = { gcs: 0.9368, sbp: 0.7326, rr: 0.2908 } as const;

/** Coded value 0 to 4 for a whole GCS total of 3 to 15. */
export function gcsCode(gcs: number): number {
  if (!Number.isInteger(gcs) || gcs < 3 || gcs > 15) throw new RangeError('GCS must be a whole number from 3 to 15');
  if (gcs >= 13) return 4;
  if (gcs >= 9) return 3;
  if (gcs >= 6) return 2;
  if (gcs >= 4) return 1;
  return 0;
}

/** Coded value 0 to 4 for a systolic pressure in mmHg. */
export function sbpCode(sbp: number): number {
  if (!Number.isFinite(sbp) || sbp < 0) throw new RangeError('SBP must be 0 or more');
  if (sbp > 89) return 4;
  if (sbp >= 76) return 3;
  if (sbp >= 50) return 2;
  if (sbp >= 1) return 1;
  return 0;
}

/** Coded value 0 to 4 for a respiratory rate per minute. */
export function rrCode(rr: number): number {
  if (!Number.isFinite(rr) || rr < 0) throw new RangeError('Respiratory rate must be 0 or more');
  if (rr > 29) return 3;
  if (rr >= 10) return 4;
  if (rr >= 6) return 2;
  if (rr >= 1) return 1;
  return 0;
}

export interface RtsResult { gcsCode: number; sbpCode: number; rrCode: number; triage: number; weighted: number }

export function rtsFromCodes(g: number, s: number, r: number): RtsResult {
  for (const c of [g, s, r]) if (!Number.isInteger(c) || c < 0 || c > 4) throw new RangeError('Coded values run from 0 to 4');
  const weighted = Math.round((RTS_WEIGHTS.gcs * g + RTS_WEIGHTS.sbp * s + RTS_WEIGHTS.rr * r) * 10000) / 10000;
  return { gcsCode: g, sbpCode: s, rrCode: r, triage: g + s + r, weighted };
}

export function rtsFromReadings(gcs: number, sbp: number, rr: number): RtsResult {
  return rtsFromCodes(gcsCode(gcs), sbpCode(sbp), rrCode(rr));
}

const cite = (n: number) => ATLS_CITATIONS.find(c => c.num === n)!.text;

// Select points are code + 1, so that 0 can mean "not selected" while a coded value of 0 stays selectable.
const options = (rows: [string, number][]) => [{ label: 'Not selected', points: 0 }, ...rows.map(([label, code]) => ({ label, points: code + 1 }))];

export const REVISED_TRAUMA_SCORE: CalculatorDefinition = {
  id: 'revised-trauma-score',
  title: 'Revised Trauma Score',
  subtitle: 'GCS, systolic pressure and respiratory rate, coded 0 to 4 and weighted',
  description: 'Pick the band for each of the three readings. The tool shows the coded values, the triage RTS (the sum, 0 to 12) and the weighted RTS used for outcomes. It describes severity and does not decide care.',
  fields: [
    { name: 'gcs', label: 'Glasgow Coma Scale total', type: 'select', points: 0, hideOptionPoints: true,
      selectOptions: options([['13 to 15 (coded 4)', 4], ['9 to 12 (coded 3)', 3], ['6 to 8 (coded 2)', 2], ['4 to 5 (coded 1)', 1], ['3 (coded 0)', 0]]) },
    { name: 'sbp', label: 'Systolic blood pressure', type: 'select', points: 0, hideOptionPoints: true,
      selectOptions: options([['Over 89 mmHg (coded 4)', 4], ['76 to 89 mmHg (coded 3)', 3], ['50 to 75 mmHg (coded 2)', 2], ['1 to 49 mmHg (coded 1)', 1], ['0 mmHg (coded 0)', 0]]) },
    { name: 'rr', label: 'Respiratory rate', type: 'select', points: 0, hideOptionPoints: true,
      selectOptions: options([['10 to 29 per minute (coded 4)', 4], ['Over 29 per minute (coded 3)', 3], ['6 to 9 per minute (coded 2)', 2], ['1 to 5 per minute (coded 1)', 1], ['0, apnea (coded 0)', 0]]) },
  ],
  results: [],
  thresholdNote: 'Coded values: GCS 13-15 = 4, 9-12 = 3, 6-8 = 2, 4-5 = 1, 3 = 0. SBP over 89 = 4, 76-89 = 3, 50-75 = 2, 1-49 = 1, 0 = 0. RR 10-29 = 4, over 29 = 3, 6-9 = 2, 1-5 = 1, 0 = 0. Weighted RTS = 0.9368 x GCS code + 0.7326 x SBP code + 0.2908 x RR code; maximum 7.8408.',
  citations: [cite(66), cite(67)],
  computeResult(values: Record<string, number>) {
    const g = values.gcs, s = values.sbp, r = values.rr;
    if (!(g > 0) || !(s > 0) || !(r > 0)) {
      return { value: 'Select all three', label: 'Revised Trauma Score', colorVar: '--color-warning',
        description: '**NO SCORE YET:**\n\n• Pick a band in all three rows. Nothing is scored from a partly filled form.' };
    }
    const res = rtsFromCodes(g - 1, s - 1, r - 1);
    return {
      value: res.weighted.toFixed(4),
      label: `Weighted RTS. Triage RTS ${res.triage} of 12`,
      colorVar: '--color-warning',
      description: `**CODED VALUES:**\n• GCS ${res.gcsCode}, systolic pressure ${res.sbpCode}, respiratory rate ${res.rrCode}.\n\n**TRIAGE RTS:**\n• The sum of the coded values: **${res.triage}** (range 0 to 12).\n\n**WEIGHTED RTS:**\n• 0.9368 x ${res.gcsCode} + 0.7326 x ${res.sbpCode} + 0.2908 x ${res.rrCode} = **${res.weighted.toFixed(4)}** (maximum 7.8408).\n\n**READ THIS WITH CARE:**\n• The score describes injury severity. Our sources give no cut-off for care, and it does not decide where a patient goes.\n• The coded values and weights are from a 2025 open-access paper that reproduces the 1989 score; Champion 1989 itself was read as an abstract.`,
    };
  },
};
