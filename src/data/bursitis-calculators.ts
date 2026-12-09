// myMedKitt: bursitis tools. Bursal fluid interpreter.
// Pure function plus a structural calculator definition (type-only imports avoid a registry cycle).
// The function reports which published septic-pattern findings an aspirate shows. It does not
// diagnose: a count of findings is not a validated score, and no aggregate cut-off is published.

/** Septic-pattern thresholds from Baumbach 2014 (abstract): glucose ratio <50 %, WBC >3,000 cells/uL, PMN >50 %. */
export const BURSAL_THRESHOLDS = {
  glucoseRatioBelow: 0.5,
  wbcAbove: 3000,
  pmnAbovePct: 50,
  /** StatPearls Bursitis: under 500/mm3 is consistent with noninfectious, noncrystalline bursitis. */
  wbcNonInflammatoryBelow: 500,
} as const;

export type BursalAppearance = 'clear' | 'hemorrhagic' | 'cloudy' | 'purulent';
export type BursalGram = 'notDone' | 'negative' | 'positive';
export type BursalCrystals = 'notDone' | 'none' | 'seen';

export interface BursalFluidInput {
  /** Cells per microliter (same as per mm3). 0 or undefined = not entered. */
  wbc?: number;
  /** Percent polymorphonuclear cells, 0 to 100. 0 or undefined = not entered. */
  pmnPct?: number;
  fluidGlucose?: number;
  serumGlucose?: number;
  appearance?: BursalAppearance;
  gram?: BursalGram;
  crystals?: BursalCrystals;
}

export interface BursalFluidResult {
  verdict: 'none' | 'direct' | 'someSeptic' | 'noSeptic';
  /** Septic-pattern findings that are present, in display order. */
  septic: string[];
  /** Findings entered that are not septic-pattern. */
  other: string[];
  notes: string[];
  glucoseRatio: number | null;
  entered: number;
}

const pos = (v: number | undefined): v is number => typeof v === 'number' && Number.isFinite(v) && v > 0;
const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });

export function interpretBursalFluid(input: BursalFluidInput): BursalFluidResult {
  const k = BURSAL_THRESHOLDS;
  const septic: string[] = [];
  const other: string[] = [];
  const notes: string[] = [];
  let entered = 0;
  let direct = false;

  if (input.appearance) {
    entered++;
    if (input.appearance === 'purulent') { septic.push('Purulent aspirate'); direct = true; }
    else if (input.appearance === 'cloudy') { notes.push('Cloudy fluid: more likely septic than clear fluid (Khodaee 2017), but Baumbach lists purulent, not cloudy.'); other.push('Cloudy appearance'); }
    else if (input.appearance === 'hemorrhagic') other.push('Hemorrhagic appearance (trauma, anticoagulation or coagulopathy fit this pattern)');
    else other.push('Clear or serosanguineous appearance');
  }
  if (pos(input.wbc)) {
    entered++;
    if (input.wbc > k.wbcAbove) septic.push(`WBC ${fmt(input.wbc)} per uL (above ${fmt(k.wbcAbove)})`);
    else if (input.wbc < k.wbcNonInflammatoryBelow) other.push(`WBC ${fmt(input.wbc)} per uL (under 500: consistent with noninfectious, noncrystalline bursitis)`);
    else other.push(`WBC ${fmt(input.wbc)} per uL (not above ${fmt(k.wbcAbove)})`);
    notes.push('WBC ranges overlap between causes: septic 1,000 to 450,000; crystal under 20,000; rheumatoid under 60,000 (Khodaee 2017). A count alone does not sort septic from inflammatory.');
  }
  if (pos(input.pmnPct)) {
    entered++;
    if (input.pmnPct > k.pmnAbovePct) septic.push(`PMN ${fmt(input.pmnPct)}% (above ${k.pmnAbovePct}%)`);
    else other.push(`PMN ${fmt(input.pmnPct)}% (not above ${k.pmnAbovePct}%)`);
  }
  let ratio: number | null = null;
  if (pos(input.fluidGlucose) && pos(input.serumGlucose)) {
    entered++;
    ratio = input.fluidGlucose / input.serumGlucose;
    if (ratio < k.glucoseRatioBelow) septic.push(`Fluid to serum glucose ratio ${fmt(ratio)} (below ${k.glucoseRatioBelow})`);
    else other.push(`Fluid to serum glucose ratio ${fmt(ratio)} (not below ${k.glucoseRatioBelow})`);
  } else if (pos(input.fluidGlucose) || pos(input.serumGlucose)) {
    notes.push('Glucose ratio needs both the fluid glucose and a same-time serum glucose.');
  }
  if (input.gram === 'positive') { entered++; septic.push('Gram stain positive'); direct = true; }
  else if (input.gram === 'negative') {
    entered++;
    other.push('Gram stain negative');
    notes.push('A negative Gram stain does not exclude septic bursitis: in one surgical cohort the Gram stain was positive in only 37% (El Zein 2024). Culture decides.');
  } else if (input.gram === 'notDone') notes.push('Gram stain not done or pending. Send it with the culture.');
  if (input.crystals === 'seen') {
    entered++;
    other.push('Crystals seen');
    notes.push('Crystals support gout or pseudogout, but infection can coexist (myMedKitt Joint Arthrocentesis fluid page). Do not stop the septic work-up on crystals alone.');
  } else if (input.crystals === 'none') { entered++; other.push('No crystals seen'); }

  let verdict: BursalFluidResult['verdict'] = 'none';
  if (entered > 0) verdict = direct ? 'direct' : septic.length ? 'someSeptic' : 'noSeptic';
  return { verdict, septic, other, notes, glucoseRatio: ratio, entered };
}

const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');
const noteBlock = (notes: string[]) => (notes.length ? `\n\n**NOTES:**\n${list([...new Set(notes)])}` : '');
const footer = '\n\n**THIS SUPPORTS A DIAGNOSIS, IT DOES NOT MAKE ONE.** The culture, the exam and the course decide. Aspirate before antibiotics, and send cell count, Gram stain, culture, glucose and crystals (Khodaee 2017).';

export const BURSAL_FLUID_CALCULATOR = {
  id: 'bursitis-fluid',
  title: 'Bursal Fluid Interpreter',
  subtitle: 'Which septic-pattern findings does the aspirate show?',
  description: 'Enter what the lab and the bedside gave you. Each field is optional. The tool lists the septic-pattern findings from Baumbach 2014 that are present. It is not a validated score and gives no diagnosis.',
  fields: [
    { name: 'appearance', label: 'Appearance', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Clear or serosanguineous', points: 1 },
        { label: 'Hemorrhagic', points: 2 },
        { label: 'Cloudy', points: 3 },
        { label: 'Purulent', points: 4 },
      ] },
    { name: 'wbc', label: 'Fluid WBC', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'cells/uL',
      description: 'Same as per mm3. Leave blank if not back.' },
    { name: 'pmn', label: 'Fluid PMN', type: 'number' as const, points: 0, valueIsPoints: true, unit: '%',
      description: 'Percent polymorphonuclear cells.' },
    { name: 'fluidGlucose', label: 'Fluid glucose', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mg/dL' },
    { name: 'serumGlucose', label: 'Serum glucose (same time)', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mg/dL' },
    { name: 'gram', label: 'Gram stain', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Not done or pending', points: 1 },
        { label: 'Negative', points: 2 },
        { label: 'Positive', points: 3 },
      ] },
    { name: 'crystals', label: 'Crystals', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Not done or pending', points: 1 },
        { label: 'None seen', points: 2 },
        { label: 'Seen', points: 3 },
      ] },
  ],
  results: [],
  thresholdNote: 'Thresholds: purulent aspirate, fluid to serum glucose ratio under 0.5, WBC over 3,000 per uL, PMN over 50%, positive Gram stain or culture (Baumbach 2014, abstract only). Khodaee 2017 eTable A gives overlapping WBC ranges and no single septic cut-off. Culture is not entered here; a positive culture confirms infection.',
  citations: [
    'Baumbach SF, Lobo CM, Badyine I, Mutschler W, Kanz KG. Prepatellar and olecranon bursitis: literature review and development of a treatment algorithm. Arch Orthop Trauma Surg. 2014;134(3):359-370. PMID 24305696 (abstract only). Septic-pattern findings and thresholds.',
    'Khodaee M. Common superficial bursitis. Am Fam Physician. 2017;95(4):224-231. PMID 28290630. eTable A: bursal fluid findings by cause; fluid to serum glucose ratio below 0.5 in septic bursitis.',
    'Williams CH, Jamal Z, Sternard BT. Bursitis. StatPearls. Last update 24 July 2023. NBK513340. WBC under 500/mm3 is consistent with noninfectious, noncrystalline bursitis.',
    'El Zein S, et al. Optimal antibiotics duration following surgical management of septic olecranon bursitis: a 12-year retrospective analysis. J Bone Jt Infect. 2024;9:107. doi:10.5194/jbji-9-107-2024. Gram stain positive in 37% of 79 cases.',
  ],
  computeResult(values: Record<string, number>) {
    const appearance = ([undefined, 'clear', 'hemorrhagic', 'cloudy', 'purulent'] as const)[values.appearance] as BursalAppearance | undefined;
    const gram = ([undefined, 'notDone', 'negative', 'positive'] as const)[values.gram] as BursalGram | undefined;
    const crystals = ([undefined, 'notDone', 'none', 'seen'] as const)[values.crystals] as BursalCrystals | undefined;
    const r = interpretBursalFluid({
      wbc: values.wbc, pmnPct: values.pmn, fluidGlucose: values.fluidGlucose, serumGlucose: values.serumGlucose,
      appearance, gram, crystals,
    });
    if (r.verdict === 'none') {
      return { value: 'Enter fluid findings', label: 'Bursal fluid', colorVar: '--color-warning',
        description: '**NO INPUT YET**\n\nEnter any finding from the aspirate. Nothing is interpreted from an empty form.' };
    }
    const sepBlock = r.septic.length ? `**SEPTIC-PATTERN FINDINGS PRESENT (${r.septic.length}):**\n${list(r.septic)}` : '**NO SEPTIC-PATTERN FINDING AMONG THOSE ENTERED.**';
    const othBlock = r.other.length ? `\n\n**OTHER FINDINGS ENTERED:**\n${list(r.other)}` : '';
    if (r.verdict === 'direct') {
      return { value: `${r.septic.length} septic-pattern finding${r.septic.length > 1 ? 's' : ''}`, label: 'Purulent or Gram-positive: direct evidence of infection', colorVar: '--color-danger',
        description: `${sepBlock}${othBlock}${noteBlock(r.notes)}\n\n**NEXT:** treat as septic bursitis and start antibiotics now (after the fluid is sent). Keep the culture going and open the Antibiotics tool in the toolbar.${footer}` };
    }
    if (r.verdict === 'someSeptic') {
      return { value: `${r.septic.length} septic-pattern finding${r.septic.length > 1 ? 's' : ''}`, label: 'Septic bursitis not excluded', colorVar: '--color-warning',
        description: `${sepBlock}${othBlock}${noteBlock(r.notes)}\n\n**NEXT:** no direct evidence yet (not purulent, Gram stain not positive). Weigh the exam and the culture. When septic bursitis is strongly suspected, Khodaee advises starting antibiotics while the culture is pending.${footer}` };
    }
    return { value: 'No septic-pattern finding', label: 'Among the findings entered', colorVar: '--color-success',
      description: `${sepBlock}${othBlock}${noteBlock(r.notes)}\n\n**NEXT:** this does not close the question while a culture is pending or the exam still looks infected.${footer}` };
  },
};
