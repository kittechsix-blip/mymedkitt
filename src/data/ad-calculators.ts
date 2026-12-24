// myMedKitt: autonomic dysreflexia tools. A nitrate check against the last sildenafil-type dose, and the
// patient's pressure against the guideline thresholds. Pure functions plus structural calculator definitions
// (type-only imports avoid a registry cycle). Neither tool makes a diagnosis.

/** Hours inside which no nitrate is given. Sildenafil, vardenafil, tadalafil: 2020 SCI guideline. Avanafil: its label. */
export const AD_PDE5_DRUGS = [
  { code: 2, name: 'Sildenafil', hours: 24 },
  { code: 3, name: 'Vardenafil', hours: 24 },
  { code: 4, name: 'Tadalafil', hours: 48 },
  { code: 5, name: 'Avanafil', hours: 12 },
] as const;

export type NitrateStatus = 'not-asked' | 'none' | 'unknown' | 'need-hours' | 'out' | 'past';

/** drug: 0 not asked, 1 none, 2-5 as above, 6 unsure. A missing or zero time is treated as unknown. */
export function adNitrate(drug: number | undefined, hours: number | undefined): { status: NitrateStatus; name: string; window: number } {
  const d = drug || 0;
  if (d === 0) return { status: 'not-asked', name: '', window: 0 };
  if (d === 1) return { status: 'none', name: '', window: 0 };
  const found = AD_PDE5_DRUGS.find((p) => p.code === d);
  if (!found) return { status: 'unknown', name: '', window: 0 };
  const h = typeof hours === 'number' && Number.isFinite(hours) ? hours : 0;
  if (h <= 0) return { status: 'need-hours', name: found.name, window: found.hours };
  return { status: h < found.hours ? 'out' : 'past', name: found.name, window: found.hours };
}

const NO_NITRATE = '**GIVE INSTEAD:** captopril 25 mg under the tongue once (not in pregnancy or kidney failure), or immediate-release nifedipine 10 mg. No nitroglycerin in any form and no nitroprusside.';

export const AD_NITRATE_CALCULATOR = {
  id: 'ad-nitrate-check',
  title: 'Nitrate Check',
  subtitle: 'Last sildenafil-type dose',
  description: 'Ask before any nitrate: which drug, and how many hours ago.',
  fields: [
    { name: 'pde5', label: 'Which drug?', type: 'select' as const, points: 0, hideOptionPoints: true, selectOptions: [
      { label: 'Not asked yet', points: 0 },
      { label: 'None taken', points: 1 },
      { label: 'Sildenafil (Viagra, Revatio)', points: 2 },
      { label: 'Vardenafil (Levitra)', points: 3 },
      { label: 'Tadalafil (Cialis, Adcirca)', points: 4 },
      { label: 'Avanafil (Stendra)', points: 5 },
      { label: 'Unsure, or cannot ask', points: 6 },
    ] },
    { name: 'sinceDose', label: 'Hours since the last dose', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'h' },
  ],
  results: [],
  thresholdNote: 'Windows are minimums. Removing the trigger matters more than any drug.',
  citations: [
    'Consortium for Spinal Cord Medicine, 2020. PMID 34270391. No nitroglycerin ointment within 24 hours of sildenafil or vardenafil, or 48 hours of tadalafil.',
    'CIALIS prescribing information, FDA: at least 48 hours before a nitrate in a life-threatening situation.',
    'VIAGRA prescribing information, FDA: not known whether a nitrate is safe at 24 hours.',
    'Avanafil prescribing information, FDA: at least 12 hours, under close supervision.',
    'Queensland Spinal Cord Injuries Service: no nitrate for 4 days after tadalafil.',
  ],
  computeResult(values: Record<string, number>) {
    const r = adNitrate(values.pde5, values.sinceDose);
    if (r.status === 'not-asked') {
      return { value: 'Ask first', label: 'Which drug, and when?', colorVar: '--color-warning',
        description: '**NOT CHECKED:** choose the drug, or None taken. Ask the patient, caregiver and medication list.' };
    }
    if (r.status === 'none') {
      return { value: 'None reported', label: 'No sildenafil-type drug', colorVar: '--color-warning',
        description: '**NONE REPORTED:** confirm with the medication list and caregiver before any nitrate. Also avoid with severe anemia or raised intracranial pressure.\n\n**IF USED:** 2% nitroglycerin ointment 0.5 to 2 inches above the lesion.' };
    }
    if (r.status === 'unknown' || r.status === 'need-hours' || r.status === 'out') {
      const why = r.status === 'out'
        ? `**${r.name.toUpperCase()}:** ${values.sinceDose} h ago, inside the ${r.window} h window.`
        : r.status === 'need-hours'
          ? `**${r.name.toUpperCase()}:** time of the last dose not entered. Treat as inside the ${r.window} h window.`
          : '**UNSURE:** treat as recently taken.';
      return { value: 'No nitrates', label: r.status === 'out' ? `${r.name} inside ${r.window} h` : 'Time or drug unknown', colorVar: '--color-danger',
        description: `${why}\n\n${NO_NITRATE}` };
    }
    const caveat = r.name === 'Sildenafil'
      ? '**CAUTION:** the sildenafil label says safety at 24 h is unknown, and levels run higher with severe kidney disease or strong CYP3A4 inhibitors.'
      : r.name === 'Tadalafil'
        ? '**CAUTION:** Queensland avoids nitrates for 4 days (96 h) after tadalafil.'
        : r.name === 'Avanafil'
          ? '**CAUTION:** 12 h comes from the label for a life-threatening need. The dysreflexia guideline does not cover avanafil.'
          : '**CAUTION:** the window is a minimum.';
    return { value: 'Minimum passed', label: `${r.name} ${values.sinceDose} h ago`, colorVar: '--color-warning',
      description: `${caveat}\n\n**IF A NITRATE IS USED:** choose removable ointment, and check BP every 1 to 2 minutes. Captopril or immediate-release nifedipine avoids the question.` };
  },
};

export const AD_AGE_GROUPS = [
  { code: 0, label: 'Adult', rise: 20, drugAt: 150 },
  { code: 1, label: 'Adolescent (13–17)', rise: 20, drugAt: 140 },
  { code: 2, label: 'Child 6–12', rise: 15, drugAt: 130 },
  { code: 3, label: 'Under 6 years', rise: 15, drugAt: 120 },
] as const;

export interface AdPressure {
  valid: boolean;
  /** Current minus usual, when a usual value was entered */
  rise: number | null;
  riseMet: boolean | null;
  drugMet: boolean;
  group: (typeof AD_AGE_GROUPS)[number];
}

export function adPressure(age: number | undefined, usual: number | undefined, current: number | undefined): AdPressure {
  const group = AD_AGE_GROUPS.find((g) => g.code === (age || 0)) ?? AD_AGE_GROUPS[0];
  const c = typeof current === 'number' && Number.isFinite(current) ? current : 0;
  const u = typeof usual === 'number' && Number.isFinite(usual) ? usual : 0;
  const valid = c >= 40 && c <= 350 && (u === 0 || (u >= 40 && u <= 250));
  if (!valid) return { valid, rise: null, riseMet: null, drugMet: false, group };
  const rise = u > 0 ? Math.round(c - u) : null;
  return { valid, rise, riseMet: rise === null ? null : rise > group.rise, drugMet: c >= group.drugAt, group };
}

export const AD_PRESSURE_CALCULATOR = {
  id: 'ad-pressure',
  title: 'Usual and Current Pressure',
  subtitle: 'Systolic, against the guideline thresholds',
  description: 'For a patient with a spinal cord lesion. Use their own usual systolic pressure.',
  fields: [
    { name: 'ageGroup', label: 'Age group', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: AD_AGE_GROUPS.map((g) => ({ label: g.label, points: g.code })) },
    { name: 'usual', label: 'Usual systolic', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mmHg' },
    { name: 'current', label: 'Current systolic', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mmHg' },
  ],
  results: [],
  thresholdNote: 'A rise below the line does not clear a symptomatic patient. Recheck every 1 to 2 minutes.',
  citations: [
    'Consortium for Spinal Cord Medicine, 2020. PMID 34270391. Rise more than 20 mmHg (children more than 15); drug considered at 150 (adult), 140 (adolescent), 130 (6 to 12), 120 (under 5).',
    'Royal National Orthopaedic Hospital: 20 to 40 mmHg above baseline may be a sign; treat above 150.',
  ],
  computeResult(values: Record<string, number>) {
    if (!values.current) {
      return { value: 'Enter pressures', label: 'Systolic only', colorVar: '--color-warning',
        description: '**NO CURRENT PRESSURE YET.**' };
    }
    const r = adPressure(values.ageGroup, values.usual, values.current);
    if (!r.valid) {
      return { value: 'Check the entry', label: 'Outside the expected range', colorVar: '--color-danger',
        description: '**CHECK THE ENTRY:** enter systolic pressures in mmHg.' };
    }
    const rise = r.rise === null
      ? '**RISE:** usual pressure not entered. With a lesion at or above T6 an adult often runs about 90 to 110 systolic.'
      : r.riseMet
        ? `**RISE:** ${r.rise} mmHg above usual, more than the ${r.group.rise} mmHg line. This fits dysreflexia if the lesion and picture do.`
        : `**RISE:** ${r.rise} mmHg from usual, not more than the ${r.group.rise} mmHg line. Recheck, and look for other causes of the symptoms.`;
    const drug = r.drugMet
      ? `**DRUG THRESHOLD:** at or above ${r.group.drugAt}. Consider a rapid-onset, short-acting drug while you remove the trigger. Check for a sildenafil-type drug first.`
      : `**DRUG THRESHOLD:** below ${r.group.drugAt}. Remove the trigger and recheck.`;
    return {
      value: r.rise === null ? `Systolic ${values.current}` : `${r.rise >= 0 ? '+' : ''}${r.rise} mmHg`,
      label: `${r.group.label}: ${r.drugMet ? `at or above ${r.group.drugAt}` : `below ${r.group.drugAt}`}`,
      colorVar: r.drugMet ? '--color-danger' : '--color-warning',
      description: `${rise}\n\n${drug}`,
    };
  },
};
