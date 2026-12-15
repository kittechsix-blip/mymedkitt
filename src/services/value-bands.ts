// myMedKitt — value bands: the pure reader behind "your patient" marks. No DOM, no storage, no imports.
// Ported from batch-18 idea t03 (rules.js). A band is only ever read from text a clinician already sees; nothing is worked out,
// filled in or chosen. Erasable TypeScript only (node --test runs this file directly).

export interface Band { lo: number; hi: number; loIncl: boolean; hiIncl: boolean; unit: string; name: string; }
export interface BandAt { band: Band; optIndex: number; field: number; }
export interface OptionText { label?: string; description?: string; }
// The only places a mark may be drawn: step id -> the one lab it may show there. Approved by Andy, 2026-12-15. Reading cleanly as
// number ranges is not enough: a content edit (Supabase included) must never put a mark on a step nobody reviewed. Add one only with
// Andy's yes.
export const MARK_STEPS: ReadonlyMap<string, string> = new Map([['dig-risk-strat', 'k'], ['na-start', 'na'], ['ab-trad-ph', 'ph']]);
export const MARK_SCALES: ReadonlyMap<string, string> = new Map([['hop-acidosis-intro', 'ph']]);

export type OptionRead = { ok: true; key: string; unit: string; bands: BandAt[] } | { ok: false; why: string };

// (a) fixed alias table: a phrase names exactly one FactKey. Anything not listed is not an analyte here.
export const ALIASES: Array<[string, RegExp]> = [
  ['k', /\b(?:K\+?|potassium)(?![A-Za-z])/g],
  ['na', /\b(?:Na\+?|sodium)(?![A-Za-z])/g],
  ['cr', /\b(?:Cr|creatinine|creat)(?![A-Za-z])/g],
  ['glucose', /\b(?:glucose|BG|blood sugar)(?![A-Za-z])/g],
  ['hgb', /\b(?:Hgb|Hb|hemoglobin|haemoglobin)(?![A-Za-z])/g],
  ['inr', /\bINR(?![A-Za-z])/g],
  ['lactate', /\b(?:lactate|lactic acid)(?![A-Za-z])/g],
  ['ph', /\bpH(?![A-Za-z])/g],
  ['hr', /\b(?:HR|heart rate)(?![A-Za-z])/g],
  ['sbp', /\b(?:SBP|systolic (?:BP|blood pressure))(?![A-Za-z])/g],
  ['dbp', /\b(?:DBP|diastolic (?:BP|blood pressure))(?![A-Za-z])/g],
  ['spo2', /\b(?:SpO2|SaO2|O2 sat(?:uration)?s?)(?![A-Za-z0-9])/g],
  ['temp', /\b(?:temperature|temp)(?![A-Za-z])/g],
];
// A word before the analyte that makes it a DIFFERENT quantity than the one the patient's typed fact is (urine Na, CSF glucose,
// corrected Na, delta pH...). Any of these anywhere in the title or the option text declines the step.
export const QUALIFIERS = /(?:^|[^A-Za-z])(?:urine|urinary|u|csf|pleural|ascitic|peritoneal|synovial|fluid|gastric|stool|dialysate|cord|corrected|delta|anion|free|ionized|ionised|total|initial|peak|nadir|target|goal|trend|drop|rise|change|rate|per|difference|gap|ratio|index|clearance|excretion|fractional|osmolality|osm|fe)(?![A-Za-z])/i;
/** The distinct FactKeys named in a text, via the alias table. */
export function analytesIn(text: string): string[] {
  const out = new Set<string>();
  for (const [key, re] of ALIASES) { re.lastIndex = 0; if (re.test(text)) out.add(key); }
  return [...out];
}

// (e) the unit a clause may carry, per FactKey. '' means the fact has no unit and the text must carry none.
const UNIT_OK: Record<string, string[]> = {
  k: ['mEq/L'], na: ['mEq/L'], cr: ['mg/dL'], glucose: ['mg/dL'], hgb: ['g/dL'], inr: [''], lactate: ['mmol/L'], ph: [''],
  hr: ['bpm', '/min'], sbp: ['mmHg'], dbp: ['mmHg'], spo2: ['%'], temp: ['°C', '°F'],
};
const FACT_UNIT_EQ: Record<string, Record<string, string>> = { hr: { bpm: '/min', '/min': '/min' } };
/** Does a unit written in the text equal the fact's own unit? (text unit '' means none written) */
export function unitEquals(key: string, textUnit: string, factUnit: string): boolean {
  const t = (FACT_UNIT_EQ[key] && FACT_UNIT_EQ[key][textUnit]) || textUnit;
  const f = (FACT_UNIT_EQ[key] && FACT_UNIT_EQ[key][factUnit]) || factUnit;
  return (UNIT_OK[key] || []).includes(textUnit) && t === f;
}

// (d) words that make an option a criterion this tool cannot read. Deliberately long: a decline costs nothing.
export const NON_NUMERIC = new RegExp('(?:^|[^A-Za-z])(?:or|and|with|without|regardless|ecg|ekg|any|no|not|but|if|unless|only|plus|either|both|also|' +
  'stable|unstable|rapid|rapidly|ongoing|persistent|worsening|rising|falling|chronic|history|signs?|findings?|changes?|present|absent|' +
  'symptom\\w*|asymptomatic|confus\\w*|seiz\\w*|syncope|pain|dyspnea|dizz\\w*|vomit\\w*|weakness|' +
  'shock|hypotens\\w*|bradycard\\w*|tachycard\\w*|arrhythm\\w*|pregnan\\w*|renal|dialysis|diabet\\w*|failure|ingestion|exposure|' +
  'trauma|infection|unknown|unreliable|known|suspected|[Ss]till|than|regardless|requires?|needs?)(?![A-Za-z])', 'i');
// A description is the band's meaning or consequence, not its criterion: connectives there are fine; criterion words are not.
export const CRITERION_IN_DESCRIPTION = /(?:^|[^A-Za-z])(?:regardless|ecg|ekg|any|without|stable|unstable|rapid|rapidly|ongoing|persistent|worsening|rising|falling|chronic|history|signs?|findings?|changes?|present|absent|symptom\w*|asymptomatic|confus\w*|seiz\w*|syncope|dyspnea|dizz\w*|vomit\w*|weakness|shock|hypotens\w*|bradycard\w*|tachycard\w*|arrhythm\w*|pregnan\w*|dialysis|if|unless|only|except|provided|when|while|despite|unknown|unreliable|suspected)(?![A-Za-z])/i;
// "/" and "&" and ";" and "," inside a field also join criteria
const JOINERS = /[\/&;,]|→|->|\s\+\s/;

const CMP = '(?:≥|≤|>=|<=|>|<)';
const NUM = '\\d+(?:\\.\\d+)?';
const UNITRE = '(?:mEq\\/L|mmol\\/L|mg\\/dL|g\\/dL|mmHg|bpm|\\/min|%|°C|°F)';
const PREFIX = '(?:(?:serum|plasma|blood|venous|arterial)\\s+)?';
// the WHOLE field must be one clause: [analyte] (cmp n | n-n) [unit]
const ANY_ALIAS = ALIASES.map(([, re]) => re.source).join('|');
const CLAUSE = new RegExp(`^\\s*(?:${PREFIX}(?:${ANY_ALIAS})\\s*)?(?:(${CMP})\\s?(${NUM})|(${NUM})\\s?[-–]\\s?(${NUM}))\\s?(${UNITRE})?\\s*$`, 'i');

const NAME = /^[A-Za-z][A-Za-z\- ]{0,40}$/;
function clauseToBand(m: RegExpExecArray): Omit<Band, 'name'> | null {
  const unit = m[5] || '';
  if (m[1]) {
    const v = parseFloat(m[2]); const op = m[1].replace('>=', '≥').replace('<=', '≤');
    if (op === '≥') return { lo: v, hi: Infinity, loIncl: true, hiIncl: false, unit };
    if (op === '>') return { lo: v, hi: Infinity, loIncl: false, hiIncl: false, unit };
    if (op === '≤') return { lo: -Infinity, hi: v, loIncl: false, hiIncl: true, unit };
    return { lo: -Infinity, hi: v, loIncl: false, hiIncl: false, unit };
  }
  const a = parseFloat(m[3]), b = parseFloat(m[4]);
  if (!(b > a)) return null;
  return { lo: a, hi: b, loIncl: true, hiIncl: true, unit };
}
/**
 * Parse one field that is exactly one numeric clause, in one of three written forms:
 *   "K+ ≥6.5 mEq/L"              (the whole field)
 *   "Hyponatremia (Na+ < 135 mEq/L)"   (a band name, then the clause in one pair of brackets)
 *   "pH < 7.35 (Acidemia)"       (the clause, then a band name in one pair of brackets)
 * Returns {lo, hi, loIncl, hiIncl, unit, name} or null. The name carries no digits.
 */
export function parseClause(field: string | null | undefined): Band | null {
  const f = (field || '').trim();
  let m = CLAUSE.exec(f);
  if (m) { const b = clauseToBand(m); return b && { ...b, name: '' }; }
  const lead = /^([^()]+?)\s*\(([^()]+)\)$/.exec(f);
  if (lead) {
    const [, outer, inner] = lead;
    if (NAME.test(outer.trim()) && (m = CLAUSE.exec(inner))) { const b = clauseToBand(m); return b && { ...b, name: outer.trim() }; }
    if (NAME.test(inner.trim()) && (m = CLAUSE.exec(outer))) { const b = clauseToBand(m); return b && { ...b, name: inner.trim() }; }
  }
  return null;
}
export const inBand = (b: Band, v: number): boolean => (v > b.lo || (b.loIncl && v === b.lo)) && (v < b.hi || (b.hiIncl && v === b.hi));

/**
 * Static reading of one option set (title + options). Returns {ok:true, key, unit, bands:[{band, optIndex, field}]} or {ok:false, why}.
 * Every option must be one band of the SAME analyte; no band label may carry a non-numeric criterion; no option is a catch-all.
 */
export function readOptionSet(options: OptionText[], title = ''): OptionRead {
  if (!Array.isArray(options) || options.length < 2) return { ok: false, why: 'no-option-set' };
  if (QUALIFIERS.test(title)) return { ok: false, why: 'a-qualified-analyte' };
  let key: string | null = null; const bands: BandAt[] = [];
  for (let i = 0; i < options.length; i++) {
    const o = options[i]; const fields = [o.label || '', o.description || ''];
    const full = fields.join(' ');
    if (QUALIFIERS.test(full)) return { ok: false, why: 'a-qualified-analyte' };
    const keys = analytesIn(full);
    if (keys.length === 0) return { ok: false, why: 'a-no-analyte' };
    if (keys.length > 1) return { ok: false, why: 'a-two-analytes' };
    if (key && key !== keys[0]) return { ok: false, why: 'a-differs' };
    key = keys[0];
    const hits = fields.map((f) => parseClause(f));
    const n = hits.filter(Boolean).length;
    if (n === 0) return { ok: false, why: /\d/.test(full) ? 'b-clause-not-whole' : 'b-no-number' };
    if (n > 1) return { ok: false, why: 'b-two-clauses' };
    const at = hits[0] ? 0 : 1;
    const other = fields[1 - at];
    // (d) the band label never carries a criterion; a description (the band's meaning) never carries a criterion word or a number
    const labelNoUnits = fields[0].replace(/mEq\/L|mmol\/L|mg\/dL|g\/dL|\/min/g, '');
    if (at === 0 && (NON_NUMERIC.test(labelNoUnits) || JOINERS.test(labelNoUnits))) return { ok: false, why: 'd-non-numeric-criterion' };
    if (at === 1 && (NON_NUMERIC.test(other) || JOINERS.test(other.replace(/\//g, ' ')))) return { ok: false, why: 'd-non-numeric-criterion' };
    if (CRITERION_IN_DESCRIPTION.test(fields[1])) return { ok: false, why: 'd-non-numeric-criterion' };
    if (/\d/.test(other)) return { ok: false, why: 'b-extra-number' };
    if (at === 1 && !other.trim()) { /* name-less band is fine */ }
    bands.push({ band: hits[at]!, optIndex: i, field: at });
  }
  const units = new Set(bands.map((b) => b.band.unit));
  if (units.size !== 1) return { ok: false, why: 'e-mixed-units' };
  const unit = [...units][0];
  if (!(UNIT_OK[key as string] || []).includes(unit)) return { ok: false, why: unit ? 'e-unit-differs' : 'e-unit-absent' };
  // bands may touch at one point (5.5-6.5 next to >6.5) but must not overlap over a span
  for (let i = 0; i < bands.length; i++) for (let j = i + 1; j < bands.length; j++) {
    const a = bands[i].band, b = bands[j].band;
    if (Math.max(a.lo, b.lo) < Math.min(a.hi, b.hi)) return { ok: false, why: 'c-bands-overlap' };
  }
  return { ok: true, key: key as string, unit, bands };
}
/** (c) the value falls in exactly one band: returns the option index or -1. */
export function bandFor(bands: BandAt[], v: number): number {
  const hit = bands.filter((b) => inBand(b.band, v));
  return hit.length === 1 ? hit[0].optIndex : -1;
}

/**
 * Static reading of one DRAWN cut scale (the app's own .rsi-scale). Input is plain text only:
 *   lead  : the words before the scale on the same line (inline) or the one short line right above it (a run of rungs)
 *   segs  : [{cut, label}] in the order drawn
 *   tail  : the words after the scale on the same line
 * Same conditions as a decision step: (a) the lead names one analyte; (b) every cut is one whole numeric clause; (d) no label,
 * lead or tail carries a non-numeric criterion; (e) one unit, equal to the fact's unit (none for INR and pH); bands do not overlap.
 */
export function readScaleText({ lead = '', segs = [], tail = '' }: { lead?: string; segs?: Array<{ cut: string; label: string }>; tail?: string }): OptionRead {
  if (segs.length < 2) return { ok: false, why: 'no-scale' };
  const around = lead + ' ' + tail;
  if (QUALIFIERS.test(around)) return { ok: false, why: 'a-qualified-analyte' };
  const keys = analytesIn(lead);
  if (keys.length === 0) return { ok: false, why: 'a-no-analyte' };
  if (keys.length > 1) return { ok: false, why: 'a-two-analytes' };
  const key = keys[0];
  if (analytesIn(tail).length) return { ok: false, why: 'a-two-analytes' };
  if (CRITERION_IN_DESCRIPTION.test(around) || /\d/.test(tail)) return { ok: false, why: 'd-non-numeric-criterion' };
  const bands = [];
  for (let i = 0; i < segs.length; i++) {
    const { cut, label } = segs[i];
    if (QUALIFIERS.test(label)) return { ok: false, why: 'a-qualified-analyte' };
    const b = parseClause(cut);
    if (!b) return { ok: false, why: 'b-clause-not-whole' };
    const lab = label.replace(/mEq\/L|mmol\/L|mg\/dL|g\/dL|\/min/g, '');
    if (/\d/.test(label)) return { ok: false, why: 'b-extra-number' };
    if (NON_NUMERIC.test(lab) || JOINERS.test(lab) || CRITERION_IN_DESCRIPTION.test(lab)) return { ok: false, why: 'd-non-numeric-criterion' };
    bands.push({ band: b, optIndex: i, field: 0 });
  }
  const units = new Set(bands.map((x) => x.band.unit));
  if (units.size !== 1) return { ok: false, why: 'e-mixed-units' };
  const unit = [...units][0];
  if (!(UNIT_OK[key] || []).includes(unit)) return { ok: false, why: unit ? 'e-unit-differs' : 'e-unit-absent' };
  for (let i = 0; i < bands.length; i++) for (let j = i + 1; j < bands.length; j++) {
    const a = bands[i].band, b = bands[j].band;
    if (Math.max(a.lo, b.lo) < Math.min(a.hi, b.hi)) return { ok: false, why: 'c-bands-overlap' };
  }
  return { ok: true, key, unit, bands };
}
