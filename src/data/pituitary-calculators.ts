// myMedKitt: pituitary tools. Apoplexy guidance check (restates the Society for Endocrinology 2016 apoplexy guidance).
// Pure function plus a structural calculator definition (type-only imports avoid a registry cycle).
// It is NOT the Pituitary Apoplexy Score: that score's point table was not verified and is not reproduced.
// Nothing here is scored. Yes/no inputs map to the guidance's own indication lists.

export interface PitApoplexyInput {
  /** Steroid indications (SfE 2016) */
  haemodynamicInstability?: boolean;
  alteredConsciousness?: boolean;
  reducedAcuity?: boolean;
  severeFieldDefect?: boolean;
  /** Surgery indications (SfE 2016) */
  severelyReducedAcuity?: boolean;
  severePersistentFieldDefect?: boolean;
  deterioratingConsciousness?: boolean;
}

export interface PitApoplexyResult {
  steroidIndicated: boolean;
  steroidReasons: string[];
  surgeryIndicated: boolean;
  surgeryReasons: string[];
  anyEntered: boolean;
}

export function pitApoplexyCheck(i: PitApoplexyInput): PitApoplexyResult {
  const steroidReasons: string[] = [];
  if (i.haemodynamicInstability) steroidReasons.push('Haemodynamic instability');
  // A surgery indication always implies its milder steroid indication.
  if (i.alteredConsciousness || i.deterioratingConsciousness) steroidReasons.push('Altered consciousness level');
  if (i.reducedAcuity || i.severelyReducedAcuity) steroidReasons.push('Reduced visual acuity');
  if (i.severeFieldDefect || i.severePersistentFieldDefect) steroidReasons.push('Severe visual field defects');
  const surgeryReasons: string[] = [];
  if (i.severelyReducedAcuity) surgeryReasons.push('Severely reduced visual acuity');
  if (i.severePersistentFieldDefect) surgeryReasons.push('Severe and persistent visual field defects');
  if (i.deterioratingConsciousness) surgeryReasons.push('Deteriorating level of consciousness');
  return {
    steroidIndicated: steroidReasons.length > 0,
    steroidReasons,
    surgeryIndicated: surgeryReasons.length > 0,
    surgeryReasons,
    anyEntered: steroidReasons.length + surgeryReasons.length > 0,
  };
}

const list = (items: string[]) => items.map((i) => `• ${i}`).join('\n');

const FOOTER = '\n\n**THIS RESTATES THE GUIDANCE. IT DOES NOT REPLACE NEUROSURGICAL JUDGMENT.** It is not the Pituitary Apoplexy Score. Send the endocrine bloods before steroids if it costs no delay, and refer urgently to the joint neurosurgical and endocrine unit.';

const REGIMEN = '**APOPLEXY HYDROCORTISONE, ADULT (SfE 2016):**\n• 100 mg IM bolus, then 50 to 100 mg six-hourly IM, OR\n• 100 to 200 mg IV bolus, then 2 to 4 mg per hour by continuous IV infusion\n• This is not the adrenal crisis regimen (100 mg, then 200 mg per 24 h): do not merge them.';

const TIMING = '**TIMING (SfE 2016):** stabilise medically with steroid replacement, if needed, before surgery. Studies showed significantly greater improvement in visual acuity and field defects with early surgery (within 8 days).';

export const PIT_APOPLEXY_CHECK_CALCULATOR = {
  id: 'pit-apoplexy-check',
  title: 'Apoplexy Guidance Check',
  subtitle: 'Society for Endocrinology 2016: steroid and surgery indications',
  description: 'Tick what is present. The tool restates the Society for Endocrinology 2016 emergency guidance for pituitary apoplexy: whether empirical hydrocortisone is indicated, the regimen it lists, whether its surgical-referral indications are met, and its timing statement. It is not a score and it does not replace neurosurgical judgment.',
  fields: [
    { name: 'hemo', label: 'Haemodynamic instability', type: 'toggle' as const, points: 1, description: 'Steroid indication in the guidance.' },
    { name: 'consc', label: 'Altered consciousness level', type: 'toggle' as const, points: 1, description: 'Steroid indication in the guidance.' },
    { name: 'acuity', label: 'Reduced visual acuity', type: 'toggle' as const, points: 1, description: 'Steroid indication in the guidance. Test at the bedside.' },
    { name: 'field', label: 'Severe visual field defects', type: 'toggle' as const, points: 1, description: 'Steroid indication in the guidance.' },
    { name: 'sevAcuity', label: 'Severely reduced visual acuity', type: 'toggle' as const, points: 1, description: 'Surgery should be considered in the guidance.' },
    { name: 'persField', label: 'Severe and persistent visual field defects', type: 'toggle' as const, points: 1, description: 'Surgery should be considered in the guidance.' },
    { name: 'deter', label: 'Deteriorating level of consciousness', type: 'toggle' as const, points: 1, description: 'Surgery should be considered in the guidance.' },
  ],
  results: [],
  thresholdNote: 'Society for Endocrinology 2016: empirical steroid for haemodynamic instability, altered consciousness, reduced visual acuity or severe visual field defects. Surgery considered for severely reduced visual acuity, severe and persistent field defects, or deteriorating consciousness. Early surgery (within 8 days) showed greater visual improvement in studies. Apoplexy hydrocortisone: 100 mg IM then 50 to 100 mg six-hourly IM, or 100 to 200 mg IV then 2 to 4 mg per hour.',
  citations: [
    'Baldeweg SE, Vanderpump M, Drake W, Reddy N, et al. Society for Endocrinology endocrine emergency guidance: emergency management of pituitary apoplexy in adult patients. Endocr Connect. 2016;5(5):G12-G15. doi:10.1530/EC-16-0057. PMID 27935817. PMC5314810.',
  ],
  computeResult(values: Record<string, number>) {
    const r = pitApoplexyCheck({
      haemodynamicInstability: !!values.hemo,
      alteredConsciousness: !!values.consc,
      reducedAcuity: !!values.acuity,
      severeFieldDefect: !!values.field,
      severelyReducedAcuity: !!values.sevAcuity,
      severePersistentFieldDefect: !!values.persField,
      deterioratingConsciousness: !!values.deter,
    });
    if (!r.anyEntered) {
      return {
        value: 'Nothing ticked',
        label: 'No guidance indication entered',
        colorVar: '--color-warning',
        description: `**NO INDICATION TICKED.**\n\nTest visual acuity and fields at the bedside and check the level of consciousness, then tick what is present. Absence of a ticked box is not a finding. Endocrine bloods are still drawn for later analysis and the patient is referred to the specialist unit.${FOOTER}`,
      };
    }
    const steroid = r.steroidIndicated
      ? `**EMPIRICAL HYDROCORTISONE: INDICATED BY THE GUIDANCE.** Steroid replacement is potentially lifesaving in these patients.\n\n**REASONS TICKED:**\n${list(r.steroidReasons)}\n\n${REGIMEN}`
      : '**EMPIRICAL HYDROCORTISONE: NO STEROID INDICATION TICKED.** Reassess if haemodynamics, consciousness or vision change.';
    const surgery = r.surgeryIndicated
      ? `**SURGICAL-REFERRAL INDICATIONS: MET.** Surgery should be considered.\n\n**REASONS TICKED:**\n${list(r.surgeryReasons)}\n\n${TIMING}`
      : '**SURGICAL-REFERRAL INDICATIONS: NOT MET ON THESE INPUTS.** Repeat the bedside vision and consciousness check; a change moves the patient to the surgical pathway.';
    return {
      value: r.surgeryIndicated ? 'Surgery indications met' : r.steroidIndicated ? 'Steroid indicated' : 'No indication ticked',
      label: r.steroidIndicated ? 'Steroid indicated' : 'No steroid indication ticked',
      colorVar: r.surgeryIndicated ? '--color-danger' : '--color-warning',
      description: `${steroid}\n\n${surgery}${FOOTER}`,
    };
  },
};
