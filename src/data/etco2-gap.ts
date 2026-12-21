// myMedKitt: ETCO2 and PaCO2 gap tool. Does the arithmetic and sets the entered gap beside the values the sources state. It decides nothing.
// Sources (all in ETCO2_CITATIONS): gap about 5 mmHg in healthy people (Kodali 2014, ref 6); median about 6 mmHg (0.8 kPa) in serious head injury on admission
// (Sardesai 2024, ref 23); 6.8 mmHg in survivors and 15.0 mmHg in deaths in a trauma meta-analysis (Al-Aomar 2025, ref 39); dead space fraction
// (PaCO2 - ETCO2) / PaCO2 is the simplified Enghoff form (Lecompte-Osorio 2021, ref 25); fraction under 0.2 counted as normal, 0.31 with PE and 0.06 without
// (Kline 1997, ref 32). A negative gap was reported as a clue in a malignant hyperthermia case report (Lin 2014, ref 48).
// Zero or blank means "not entered".
import type { CalculatorDefinition } from '../components/calculator.js';
import { ETCO2_CITATIONS } from './trees/etco2.js';

export interface GapInput { paco2?: number; etco2?: number }
export type GapPlace = 'negative' | 'at-or-below-healthy' | 'above-healthy' | 'between-trauma-means' | 'at-or-above-trauma-death-mean';
export interface GapReport {
  entered: boolean;
  gap?: number;
  deadSpaceFraction?: number;
  place?: GapPlace;
  lines: { heading: string; bullets: string[] }[];
}

const pos = (n?: number): n is number => typeof n === 'number' && Number.isFinite(n) && n > 0;
const round1 = (n: number) => Math.round(n * 10) / 10;
const round2 = (n: number) => Math.round(n * 100) / 100;

/** Where a gap in mmHg sits against the values the sources state (6, 6.8 and 15.0 are the sourced numbers; 5 is the 2014 review's healthy value). */
export function gapPlace(gap: number): GapPlace {
  if (gap < 0) return 'negative';
  if (gap <= 5) return 'at-or-below-healthy';
  if (gap < 6.8) return 'above-healthy';
  if (gap < 15) return 'between-trauma-means';
  return 'at-or-above-trauma-death-mean';
}

export function gapReport(input: GapInput): GapReport {
  if (!pos(input.paco2) || !pos(input.etco2)) return { entered: false, lines: [] };
  const gap = round1(input.paco2 - input.etco2);
  const dsf = round2((input.paco2 - input.etco2) / input.paco2);
  const place = gapPlace(gap);
  const lines: GapReport['lines'] = [];

  const gapBullets = [`PaCO2 ${input.paco2} minus ETCO2 ${input.etco2} = ${gap} mmHg.`];
  if (place === 'negative') {
    gapBullets.push('ETCO2 is higher than PaCO2. Check that the gas and the reading were taken at the same time and that the sensor works. A negative gap has been reported once, in a malignant hyperthermia case report.');
  } else {
    gapBullets.push('Values in the sources: about 5 mmHg in healthy people (2014 review); a median of about 6 mmHg in serious head injury on admission; 6.8 mmHg in trauma survivors and 15.0 mmHg in trauma deaths (meta-analysis).');
    gapBullets.push({
      'at-or-below-healthy': 'Your gap is at or below the 5 mmHg quoted for healthy people.',
      'above-healthy': 'Your gap is above the 5 mmHg quoted for healthy people and below the 6.8 mmHg quoted for trauma survivors.',
      'between-trauma-means': 'Your gap is between the trauma survivor value (6.8 mmHg) and the trauma death value (15.0 mmHg).',
      'at-or-above-trauma-death-mean': 'Your gap is at or above the 15.0 mmHg quoted for trauma deaths.',
    }[place]);
  }
  lines.push({ heading: 'Gap', bullets: gapBullets });

  if (place === 'negative') {
    lines.push({ heading: 'Dead space fraction', bullets: [`(PaCO2 minus ETCO2) divided by PaCO2 = ${dsf}. A negative value is not meaningful: recheck the readings first.`] });
  } else {
    lines.push({ heading: 'Dead space fraction', bullets: [
      `(PaCO2 minus ETCO2) divided by PaCO2 = ${dsf.toFixed(2)}. This is the simplified Enghoff form of the Bohr equation. True dead space needs expired gas collected over minutes.`,
      'In one ED study of possible PE a fraction under 0.2 was counted as normal; the mean was 0.31 with PE and 0.06 without. In ARDS a wider arterial to end-tidal difference was linked to death.',
    ] });
  }
  return { entered: true, gap, deadSpaceFraction: dsf, place, lines };
}

const cite = (n: number) => ETCO2_CITATIONS.find(c => c.num === n)!.text;

export const ETCO2_GAP: CalculatorDefinition = {
  id: 'etco2-gap',
  title: 'ETCO2 and PaCO2: the gap and dead space',
  subtitle: 'Gap in mmHg and dead space fraction, set beside the values in the sources',
  description: 'Enter an arterial PaCO2 and the ETCO2 read at the same time, both in mmHg. If your gas reports kPa, multiply by 7.5. The tool gives the gap and the dead space fraction and sets them beside the values the sources state. It supports your judgment and does not name a cause.',
  fields: [
    { name: 'paco2', label: 'PaCO2 from the arterial gas', type: 'number', points: 0, unit: 'mmHg', description: 'Leave 0 if not known.' },
    { name: 'etco2', label: 'ETCO2 at the same time', type: 'number', points: 0, unit: 'mmHg', description: 'A monitor reading of 0 means no CO2 is detected: open No waveform after intubation.' },
  ],
  results: [],
  thresholdNote: 'Sourced gap values: about 5 mmHg in healthy people; median about 6 mmHg in serious head injury; 6.8 mmHg in trauma survivors and 15.0 mmHg in trauma deaths. Dead space fraction = (PaCO2 - ETCO2) / PaCO2. The gap is larger and varies more in head injury, trauma and ARDS.',
  citations: [cite(6), cite(23), cite(25), cite(32), cite(39), cite(48)],
  computeResult(values: Record<string, number>) {
    const r = gapReport({ paco2: values.paco2, etco2: values.etco2 });
    if (!r.entered) {
      return { value: 'Enter both', label: 'ETCO2 and PaCO2 gap', colorVar: '--color-warning',
        description: '**NO RESULT YET:**\n\n• Enter the PaCO2 and the ETCO2, both above zero.\n• If the monitor reads 0 there is no trace: open No waveform after intubation.' };
    }
    const sections = r.lines.map(l => `**${l.heading.toUpperCase()}:**\n${l.bullets.map(b => `• ${b}`).join('\n')}`).join('\n\n');
    const footer = '\n\n**READ THIS WITH CARE:**\n• This marks where numbers fall. It does not say why the gap is that size.\n• The gap is larger and varies more in head injury and trauma, so trend it in the same patient.';
    return {
      value: `Gap ${r.gap} mmHg`,
      label: r.place === 'negative' ? 'ETCO2 is higher than PaCO2' : `Dead space fraction ${r.deadSpaceFraction!.toFixed(2)}`,
      colorVar: '--color-warning',
      description: sections + footer,
    };
  },
};
