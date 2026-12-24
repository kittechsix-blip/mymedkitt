// myMedKitt: incidental lung nodule follow-up (Fleischner Society 2017).
// Pure function plus a structural calculator definition (type-only imports avoid a registry cycle).
// Table wording follows the 2017 table as reproduced with permission by Masci GM et al., Radiol Med 2026.

export type NoduleType = 'solid' | 'ground-glass' | 'part-solid';

export interface NoduleInput {
  type?: NoduleType;
  count?: 'single' | 'multiple';
  /** Average of long and short axes, mm. 0 or undefined = not entered. */
  size?: number;
  /** Solid part of a part-solid nodule, mm. */
  solid?: number;
  risk?: 'low' | 'high';
  under35?: boolean;
  cancer?: boolean;
  immuno?: boolean;
  screening?: boolean;
}

export interface NoduleResult {
  status: 'excluded' | 'mass' | 'incomplete' | 'answer';
  /** Follow-up interval, or why there is none. */
  plan: string;
  /** Exclusions that apply, or fields still missing. */
  reasons: string[];
  note: string;
}

const pos = (v: number | undefined): v is number => typeof v === 'number' && Number.isFinite(v) && v > 0;

export function fleischner(input: NoduleInput): NoduleResult {
  const reasons: string[] = [];
  if (input.under35) reasons.push('Younger than 35');
  if (input.cancer) reasons.push('Known primary cancer');
  if (input.immuno) reasons.push('Immunosuppression');
  if (input.screening) reasons.push('Found on a lung cancer screening CT');
  if (reasons.length) return { status: 'excluded', plan: 'The Fleischner table does not apply', reasons, note: '' };

  const size = pos(input.size) ? Math.round(input.size) : undefined;
  if (size !== undefined && size > 30) return { status: 'mass', plan: 'Over 30 mm is a mass, not a nodule', reasons, note: '' };

  const missing: string[] = [];
  if (!input.type) missing.push('nodule type');
  if (!input.count) missing.push('single or multiple');
  if (size === undefined) missing.push('size');
  // Risk changes the answer for solid nodules, except a single one over 8 mm.
  if (input.type === 'solid' && !input.risk && !(input.count === 'single' && size !== undefined && size > 8)) missing.push('cancer risk');
  if (input.type === 'part-solid' && input.count === 'single' && size !== undefined && size >= 6) {
    if (!pos(input.solid)) missing.push('size of the solid part');
    else if (Math.round(input.solid) > size) missing.push('a solid part no larger than the whole nodule');
  }
  if (missing.length || size === undefined) return { status: 'incomplete', plan: 'Enter the missing items', reasons: missing, note: '' };

  const answer = (plan: string, note = ''): NoduleResult => ({ status: 'answer', plan, reasons, note });
  const multipleNote = 'Use the most suspicious nodule to guide follow-up.';

  if (input.type === 'solid') {
    const high = input.risk === 'high';
    if (size < 6) {
      return high
        ? answer('Optional CT at 12 months', input.count === 'multiple' ? multipleNote : 'Suspicious shape or upper lobe may justify the 12-month CT.')
        : answer('No routine follow-up', input.count === 'multiple' ? multipleNote : '');
    }
    if (input.count === 'multiple') {
      return answer(high ? 'CT at 3 to 6 months, then CT at 18 to 24 months' : 'CT at 3 to 6 months, then consider CT at 18 to 24 months', multipleNote);
    }
    if (size > 8) return answer('Consider CT at 3 months, PET/CT, or tissue sampling', 'Refer to pulmonology or a nodule clinic.');
    return answer(high ? 'CT at 6 to 12 months, then CT at 18 to 24 months' : 'CT at 6 to 12 months, then consider CT at 18 to 24 months');
  }

  if (input.count === 'multiple') {
    return size < 6
      ? answer('CT at 3 to 6 months. If stable, consider CT at 2 and 4 years', 'Pure ground-glass nodules under 6 mm are usually benign.')
      : answer('CT at 3 to 6 months, then manage by the most suspicious nodule', multipleNote);
  }

  if (size < 6) {
    return answer('No routine follow-up', input.type === 'ground-glass'
      ? 'For a suspicious one under 6 mm, consider follow-up at 2 and 4 years.'
      : 'A nodule cannot be called part-solid until it is 6 mm.');
  }
  if (input.type === 'ground-glass') {
    return answer('CT at 6 to 12 months to confirm it persists, then CT every 2 years until 5 years', 'A new solid part or growth: consider resection.');
  }
  return Math.round(input.solid as number) < 6
    ? answer('CT at 3 to 6 months to confirm it persists. If unchanged and the solid part stays under 6 mm, CT every year for 5 years')
    : answer('CT at 3 to 6 months to confirm it persists. A persistent solid part of 6 mm or more is highly suspicious', 'Refer for PET/CT, biopsy or resection.');
}

export const FLEISCHNER_NODULE_CALCULATOR = {
  id: 'fleischner-nodule',
  title: 'Lung Nodule Follow-Up (Fleischner)',
  subtitle: 'Incidental nodule on CT in an adult',
  description: 'For a nodule found by chance on CT. It does not apply under age 35, with a known cancer, with immunosuppression, or to lung cancer screening. Check those first.',
  fields: [
    { name: 'under35', label: 'Younger than 35', type: 'toggle' as const, points: 1 },
    { name: 'cancer', label: 'Known primary cancer', type: 'toggle' as const, points: 1 },
    { name: 'immuno', label: 'Immunosuppression', type: 'toggle' as const, points: 1 },
    { name: 'screening', label: 'Lung cancer screening CT', type: 'toggle' as const, points: 1 },
    { name: 'type', label: 'Nodule type', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Choose type', points: 0 },
        { label: 'Solid', points: 1 },
        { label: 'Pure ground glass', points: 2 },
        { label: 'Part solid', points: 3 },
      ] },
    { name: 'count', label: 'Number', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Choose single or multiple', points: 0 },
        { label: 'Single', points: 1 },
        { label: 'Multiple', points: 2 },
      ] },
    { name: 'size', label: 'Size of the nodule (most suspicious one)', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mm',
      description: 'Average of the long and short axes.' },
    { name: 'solid', label: 'Solid part (part-solid only)', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mm' },
    { name: 'risk', label: 'Cancer risk (solid nodules)', type: 'select' as const, points: 0, hideOptionPoints: true,
      description: 'High: older age, heavy smoking, irregular or spiculated edge, upper lobe.',
      selectOptions: [
        { label: 'Choose risk', points: 0 },
        { label: 'Low (under 5%)', points: 1 },
        { label: 'High', points: 2 },
      ] },
  ],
  results: [],
  thresholdNote: 'Solid nodules: under 6 mm, 6 to 8 mm, over 8 mm. Subsolid nodules: under 6 mm, or 6 mm and over. Sizes are the average of the long and short axes, rounded to the nearest millimeter.',
  citations: [
    'MacMahon H, Naidich DP, Goo JM, et al. Guidelines for management of incidental pulmonary nodules detected on CT images: from the Fleischner Society 2017. Radiology. 2017;284(1):228-243. PMID 28240562.',
    'Masci GM, Giuliani L, Romiti R, et al. Incidental pulmonary findings on CT in daily practice. Radiol Med. 2026;131(3):440-457. Table 2: the Fleischner 2017 table, adapted with permission. PMC12982265.',
    'Loverdos K, Fotiadis A, Kontogianni C, et al. Lung nodules: a comprehensive review on current approach and management. Ann Thorac Med. 2019;14(4):226-238. Low risk under 5% and high-risk features. PMC6784443.',
    'Ye Z, Li L, Zhang M, et al. Pulmonary nodules: classification, early diagnosis and management. Signal Transduct Target Ther. 2026;11. Guidelines may not suit patients under 35. PMC13661900.',
  ],
  computeResult(values: Record<string, number>) {
    const r = fleischner({
      type: ([undefined, 'solid', 'ground-glass', 'part-solid'] as const)[values.type || 0],
      count: ([undefined, 'single', 'multiple'] as const)[values.count || 0],
      size: values.size,
      solid: values.solid,
      risk: ([undefined, 'low', 'high'] as const)[values.risk || 0],
      under35: !!values.under35,
      cancer: !!values.cancer,
      immuno: !!values.immuno,
      screening: !!values.screening,
    });
    if (r.status === 'excluded') {
      return { value: 'Do not use', label: r.plan, colorVar: '--color-warning',
        description: `**WHY:** ${r.reasons.join(', ')}.\n\n**NEXT:** ask the treating specialist how to follow this nodule. Screening CTs follow the screening program. With immunosuppression, think of infection now.` };
    }
    if (r.status === 'mass') {
      return { value: 'Lung mass', label: r.plan, colorVar: '--color-danger',
        description: '**NEXT:** treat as lung cancer until tissue shows otherwise. Refer now on the suspected cancer pathway.' };
    }
    if (r.status === 'incomplete') {
      return { value: 'Incomplete', label: 'Nodule follow-up', colorVar: '--color-warning',
        description: `**STILL NEEDED:** ${r.reasons.join(', ')}.` };
    }
    const none = r.plan.startsWith('No routine');
    const suspicious = r.plan.includes('suspicious') || r.plan.includes('tissue sampling');
    return { value: none ? 'No follow-up' : suspicious ? 'Refer' : 'Follow-up CT', label: r.plan,
      colorVar: suspicious ? '--color-danger' : none ? '--color-success' : '--color-warning',
      description: `**PLAN:** ${r.plan}.${r.note ? `\n\n**NOTE:** ${r.note}` : ''}\n\n**BEFORE DISCHARGE:** tell the patient, write the interval in the discharge papers and name who orders the next CT.` };
  },
};
