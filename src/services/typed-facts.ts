// typed-facts: reads numbers a clinician typed in a search query (age, sex, weight, labs, vitals).
// Pure, dependency-free, no DOM, no storage, erasable TypeScript only (types, interfaces, `import type`).
// It never picks a diagnosis and never changes the query: it only reports what it read and where.

export type FactKey = 'age' | 'sex' | 'weight' | 'k' | 'na' | 'cr' | 'glucose' | 'hgb' | 'inr' | 'lactate'
  | 'ph' | 'hr' | 'sbp' | 'dbp' | 'spo2' | 'temp';

export interface Fact {
  key: FactKey;
  value: number | 'male' | 'female';
  unit: string;            // shown on the chip: 'y' | 'mo' | 'kg' | 'mEq/L' | 'mg/dL' | ... ; '' for sex, inr, ph
  text: string;            // the exact substring typed
  shown?: string;          // labs and vitals only: the numeric token exactly as typed ("4.0"), for display; value stays numeric
  span: [number, number];  // offsets in the query
}
export interface ReadResult { facts: Fact[]; rest: string; }   // rest = query with fact substrings removed
/** The part of a fact the formatter needs; a stored fact plus its key fits. */
export interface FactLike { key: FactKey; value: number | 'male' | 'female'; unit: string; shown?: string; }
export interface Chip { label: string; keys: FactKey[]; }

export const FACT_KEYS: FactKey[] = ['age', 'sex', 'weight', 'k', 'na', 'cr', 'glucose', 'hgb', 'inr', 'lactate',
  'ph', 'hr', 'sbp', 'dbp', 'spo2', 'temp'];

/** Deliberately wide physiologic limits, not clinical cut-offs. A value outside is NOT read. */
export const RANGES: Record<string, [number, number]> = {
  k: [1.0, 9.9], na: [90, 190], cr: [0.1, 25], glucose: [10, 2000], hgb: [1.5, 25], inr: [0.5, 20],
  lactate: [0.1, 30], ph: [6.5, 7.8], hr: [10, 300], sbp: [30, 300], dbp: [10, 200], spo2: [30, 100],
  tempC: [25, 45], tempF: [77, 113], weight: [0.4, 350], ageY: [0.1, 120], ageMo: [1, 60], ageWk: [1, 52], ageDay: [1, 60],
};

const UNITS: Record<FactKey, string> = {
  age: 'y', sex: '', weight: 'kg', k: 'mEq/L', na: 'mEq/L', cr: 'mg/dL', glucose: 'mg/dL', hgb: 'g/dL', inr: '',
  lactate: 'mmol/L', ph: '', hr: '/min', sbp: 'mmHg', dbp: 'mmHg', spo2: '%', temp: '°C',
};

const CHIP_LABEL: Record<string, string> = {
  k: 'K', na: 'Na', cr: 'Cr', glucose: 'Glucose', hgb: 'Hgb', inr: 'INR', lactate: 'Lactate', ph: 'pH', hr: 'HR',
  sbp: 'SBP', dbp: 'DBP', spo2: 'SpO2', temp: 'Temp',
};

interface LabSpec { key: FactKey; labels: string; units: string[]; }
// Labels are regex sources, matched case-insensitively. A lab or vital NEEDS one of these next to its number.
const LABS: LabSpec[] = [
  { key: 'k', labels: 'k\\+?|potassium', units: ['meq/l', 'mmol/l'] },
  { key: 'na', labels: 'na\\+?|sodium', units: ['meq/l', 'mmol/l'] },
  { key: 'cr', labels: 'cr|creat|creatinine', units: ['mg/dl'] },
  { key: 'glucose', labels: 'glucose|glu|bg|fsbg', units: ['mg/dl'] },
  { key: 'hgb', labels: 'hgb|hb|hemoglobin|haemoglobin', units: ['g/dl'] },
  { key: 'inr', labels: 'inr', units: [] },
  { key: 'lactate', labels: 'lactate|lactic\\s+acid', units: ['mmol/l'] },
  { key: 'ph', labels: 'ph', units: [] },
  { key: 'hr', labels: 'hr|heart\\s+rate|pulse', units: ['bpm', '/min'] },
  { key: 'sbp', labels: 'sbp', units: ['mmhg'] },
  { key: 'dbp', labels: 'dbp', units: ['mmhg'] },
  { key: 'spo2', labels: 'spo2|sao2|o2\\s?sats?|sats?', units: ['%'] },
  { key: 'temp', labels: 'temp|temperature', units: ['c', 'f', '°c', '°f', 'celsius', 'fahrenheit'] },
];

// A token right after a number that means "this is a dose, a length, a duration or another unit": not a lab.
const NONLAB = new Set(['mg', 'mcg', 'ug', 'g', 'unit', 'units', 'u', 'ml', 'cc', 'meq', 'mmol', 'umol', 'µmol', 'cm', 'mm',
  'inch', 'inches', 'min', 'mins', 'minute', 'minutes', 'h', 'hr', 'hrs', 'hour', 'hours', 'd', 'day', 'days', 'wk', 'wks',
  'week', 'weeks', 'sec', 'secs', 'second', 'seconds', 'mo', 'mos', 'month', 'months', 'y', 'yr', 'yrs', 'year', 'years',
  'kg', 'lb', 'lbs', '%']);
const UNIT_DENOM = new Set(['dl', 'l', 'ml', 'min', 'kg', 'hr', 'h', 'm2', 'day', 'd', 'mmhg']);

// Words after a bare unit-less "<n> <letter>" that mean it is not an age + sex.
const MF_NEXT_BAD = new Set(['lead', 'gauge', 'ga', 'g', 'fr', 'french', 'percent', 'mg', 'mcg', 'ml', 'l', 'units', 'unit', 'u',
  'meq', 'mmol', 'hour', 'hours', 'hr', 'hrs', 'h', 'min', 'mins', 'minute', 'minutes', 'day', 'days', 'week', 'weeks', 'fu',
  'pam', 'd', 'w', 'x', 'cm', 'mm', 'm', 'kg', 'foley', 'ng', 'tube', 'catheter', 'cath', 'pigtail', 'drain', 'ago', 'long']);
// Words before "<n> years|months" that mean a duration, not an age (only when no explicit "old"/"yo").
const DUR_PREV = new Set(['for', 'x', 'last', 'past', 'over', 'in', 'within', 'every', 'next', 'per', 'q', 'after', 'since',
  'about', 'approx', 'approximately', 'another', 'this', 'these', 'those', 'than']);

interface Cand { key: FactKey; value: number | 'male' | 'female'; unit: string; start: number; end: number; group: number; prio: number; afterNum?: number; shown?: string; needNext?: boolean; needsAge?: boolean; bad?: boolean; }

const num = (s: string): number => parseFloat(s);
const inRange = (v: number, r: [number, number]): boolean => v >= r[0] && v <= r[1];
const wordBefore = (q: string, i: number): string => (/([A-Za-z][A-Za-z'-]*)\s*$/.exec(q.slice(0, i)) || [])[1]?.toLowerCase() ?? '';
const wordAfter = (q: string, i: number): string => (/^\s*([A-Za-z][A-Za-z'-]*)/.exec(q.slice(i)) || [])[1]?.toLowerCase() ?? '';
const wordsAfter = (q: string, i: number, n: number): string[] => {
  const out: string[] = []; const re = /\s*([A-Za-z][A-Za-z'-]*)/y; re.lastIndex = i;
  for (let k = 0; k < n; k++) { const m = re.exec(q); if (!m) break; out.push(m[1].toLowerCase()); }
  return out;
};

/** What follows a labelled number that makes it a range, a trend, a goal or a list: not a single current value. */
const WORDED = /^\s*(?:or|vs|versus|higher|lower|more|less|above|below|older|younger|under|over|max|min|cutoff|normal)(?![A-Za-z0-9])/i;
function notSingleValue(q: string, numEnd: number, ne: number): boolean {
  if (/^s(?![A-Za-z0-9])/.test(q.slice(numEnd))) return true;                               // 70s
  const rem = q.slice(ne);
  if (/^\s*(?:-|\u2013|\u2014|->|\u2192|=>|>=|<=|>|<|\u2265|\u2264)/.test(rem)) return true;                          // range or trend arrow
  if (/^\s*(?:to|now|then|goal|target|baseline)(?![A-Za-z0-9])/i.test(rem)) return true;    // trend or goal words
  if (/^\+/.test(rem) || WORDED.test(rem)) return true;                                                        // k 6.5+, k 5.0 or less
  if (/^\s+\d+(?:\.\d+)?(?![\d.])(?![A-Za-z%\u00b0\/:])(?!\s*[A-Za-z%\u00b0])/.test(rem)) return true; // a second bare number
  return false;
}

/** The number just before position i belongs to a word before it ("gcs 3 bp 70/40"): then the label after it is not that number's unit. */
function numberHasOwnWord(q: string, i: number): boolean {
  const m = /(\S+)\s*$/.exec(q.slice(0, i));
  if (!m || !/\d$/.test(m[1])) return false;
  const w = wordBefore(q, m.index);
  return w !== '' && !DUR_PREV.has(w);
}

/** "hr" right after a number is a unit ("6 hr"), unless a number follows it: then it is the next label ("k 6.8 hr 140"). */
const hrIsNextLabel = (tok: string, after: string): boolean => tok === 'hr' && /^\s*(?:[:=]\s*|of\s+)?\d/i.test(after);

function unitIsh(tok: string): boolean {
  const parts = tok.split('/');
  if (parts.length > 1) return UNIT_DENOM.has(parts[1]) || NONLAB.has(parts[0]);
  return NONLAB.has(tok);
}

// ---- labelled values (labs and vitals) ----
// A labelled value that is NOT read still owns its text, so a plain rule cannot read part of it ("temp 39 f" is not 39 F).
function scanLabelled(q: string, out: Cand[], gid: { n: number }, blocks: Array<[number, number]>): void {
  for (const spec of LABS) {
    const re = new RegExp('(?<![A-Za-z0-9_/.+\\-])(' + spec.labels + ')(?![A-Za-z0-9_])', 'gi');
    let m: RegExpExecArray | null;
    while ((m = re.exec(q))) {
      const s = m.index, e = s + m[0].length;
      const plus = m[0].endsWith('+');
      const sep = (plus ? /^(?:\s*[:=]\s*|\s+of\s+|\s*)/ : /^(?:\s*[:=]\s*|\s+of\s+|\s+)/).exec(q.slice(e));
      if (!sep) continue;
      const ns = e + sep[0].length;
      const nm = /^(\d+(?:\.\d+)?)(?![\d])(?!\.\d)(?!,\d)/.exec(q.slice(ns));
      if (!nm) continue;
      let ne = ns + nm[0].length;
      const numEnd = ne;
      const val = num(nm[1]);
      // a letter stuck to the number ("12o", "60o", "5.o") is a malformed value: the number is not cut short, and the whole run reads nothing
      const stuck = /^(?:[A-Za-z\u00b5]+(?:\/[A-Za-z0-9]+)?|\.[A-Za-z])/.exec(q.slice(numEnd));
      if (stuck && !spec.units.includes(stuck[0].toLowerCase()) && !(stuck[0].startsWith('/'))) {
        out.push({ key: spec.key, value: val, unit: '', start: s, end: numEnd + stuck[0].length, group: gid.n++, prio: 1, bad: true });
        continue;
      }
      // what follows the number: a unit of this key (part of the span), another unit (not a lab), or a plain word.
      let explicit = '';
      const tail = /^[ ]*(°?[A-Za-zµ%°]+(?:\/[A-Za-z0-9]+)?|\/[A-Za-z0-9]+)/.exec(q.slice(ne));
      if (q[ne] === '/' && !(spec.key === 'hr' && /^\/min\b/i.test(q.slice(ne)))) {
        if (/^\/\d/.test(q.slice(ne))) { blocks.push([s, ne]); continue; }
      }
      if (tail) {
        const t = tail[1].toLowerCase();
        if (spec.units.includes(t)) { explicit = t; ne += tail[0].length; }
        else if (hrIsNextLabel(t, q.slice(ne + tail[0].length))) { /* the next fact's label */ }
        else if (unitIsh(t) || (t.startsWith('/') && t.length > 1 && UNIT_DENOM.has(t.slice(1)))) { blocks.push([s, ne]); continue; }
      }
      if (notSingleValue(q, numEnd, ne)) { blocks.push([s, ne]); continue; }
      if (spec.key === 'hr' && /^\s*(?:holter|hours?|hrs)(?![A-Za-z])/i.test(q.slice(ne))) { blocks.push([s, ne]); continue; }
      // only "hr" doubles as a unit ("4 hr 30 min"): it is dropped unless the number before it is itself part of an accepted fact
      const p = q.slice(0, s).search(/\S\s*$/);
      const afterNum = p >= 0 && /\d/.test(q[p]) && (spec.key === 'hr' || !numberHasOwnWord(q, s)) ? p : undefined;
      const v = val; let unit = UNITS[spec.key];
      if (spec.key === 'temp') {
        const isF = explicit === 'f' || explicit === '°f' || explicit === 'fahrenheit';
        const isC = explicit === 'c' || explicit === '°c' || explicit === 'celsius';
        if (isF || (!isC && inRange(v, RANGES.tempF))) {
          if (!inRange(v, RANGES.tempF)) { blocks.push([s, ne]); continue; }
          unit = '°F';
        } else {
          if (!inRange(v, RANGES.tempC)) { blocks.push([s, ne]); continue; }
          unit = '°C';
        }
      } else {
        if (!inRange(v, RANGES[spec.key])) { blocks.push([s, ne]); continue; }
        if (spec.key === 'glucose' && v < 40.0001 && explicit !== 'mg/dl') { blocks.push([s, ne]); continue; }
      }
      out.push({ key: spec.key, value: v, unit, start: s, end: ne, group: gid.n++, prio: 1, afterNum, shown: nm[1] });
    }
  }
  // blood pressure: "bp 82/40" reads sbp and dbp; "bp 180" reads nothing
  const bre = /(?<![A-Za-z0-9_/.+\-])(bp|b\/p|blood\s+pressure)(?![A-Za-z0-9_])/gi;
  let m: RegExpExecArray | null;
  while ((m = bre.exec(q))) {
    const s = m.index, e = s + m[0].length;
    const sep = /^(?:\s*[:=]\s*|\s+of\s+|\s+)/.exec(q.slice(e));
    if (!sep) continue;
    const ns = e + sep[0].length;
    const nm = /^(\d{2,3})\s?\/\s?(\d{2,3})(?![\d.\/])(?!,\d)/.exec(q.slice(ns));
    if (!nm) continue;
    let ne = ns + nm[0].length;
    const stuckBp = /^(?:[A-Za-z]+|\.[A-Za-z])/.exec(q.slice(ne));
    if (stuckBp && stuckBp[0].toLowerCase() !== 'mmhg') { out.push({ key: 'sbp', value: num(nm[1]), unit: '', start: s, end: ne + stuckBp[0].length, group: gid.n++, prio: 1, bad: true }); continue; }
    if (notSingleValue(q, ne, ne)) { blocks.push([s, ne]); continue; }
    const tail = /^[ ]*([A-Za-z]+)/.exec(q.slice(ne));
    if (tail) { const t = tail[1].toLowerCase(); if (t === 'mmhg') ne += tail[0].length; else if (hrIsNextLabel(t, q.slice(ne + tail[0].length))) { /* next label */ } else if (unitIsh(t)) continue; }
    const p = q.slice(0, s).search(/\S\s*$/);
    const afterNum = p >= 0 && /\d/.test(q[p]) && !numberHasOwnWord(q, s) ? p : undefined;
    const sb = num(nm[1]), db = num(nm[2]);
    if (!inRange(sb, RANGES.sbp) || !inRange(db, RANGES.dbp)) { blocks.push([s, ne]); continue; }
    const g = gid.n++;
    out.push({ key: 'sbp', value: sb, unit: 'mmHg', start: s, end: ne, group: g, prio: 1, afterNum, shown: nm[1] });
    out.push({ key: 'dbp', value: db, unit: 'mmHg', start: s, end: ne, group: g, prio: 1, afterNum, shown: nm[2] });
  }
}

// ---- weight, age, sex ----
// An age needs a strong marker (68yo, 68 y/o, 68 year old, 6 mo old, 68M). A bare "2 y" or "30 years" is a duration: never read.
function scanPlain(q: string, out: Cand[], gid: { n: number }): void {
  let m: RegExpExecArray | null;
  // weight: "<n> kg", never "mg/kg", "/kg", "kg/m2", "per 10 kg", "-5 kg"
  const wre = /(?<![A-Za-z0-9_.,\-+−])(\d+(?:\.\d+)?)\s?kgs?(?![A-Za-z0-9_])/gi;
  while ((m = wre.exec(q))) {
    const s = m.index, e = s + m[0].length;
    if (q[e] === '+' || WORDED.test(q.slice(e))) continue;                                              // 65yo or older, 80 kg or less
    if (/(?:\/|\bper)\s*$/i.test(q.slice(0, s))) continue;
    if (/(?:wt|weight|weighs)\s*[:=]?\s*$/i.test(q.slice(0, s))) continue;                                      // the label form below reads it
    if (/^\s?\//.test(q.slice(e))) continue;
    if (/^\s*(?:weight\s+)?(?:loss|gain)(?![A-Za-z])/i.test(q.slice(e))) continue;                           // 10 kg weight loss
    const v = num(m[1]);
    if (!inRange(v, RANGES.weight)) continue;
    out.push({ key: 'weight', value: v, unit: 'kg', start: s, end: e, group: gid.n++, prio: 2 });
  }
  // weight after its label: "wt 80", "weight 80 kg", "weighs 80 kg"
  const lre = /(?<![A-Za-z0-9_\/.\-])(wt|weight|weighs)\s*[:=]?\s*(\d+(?:\.\d+)?)(\s?kgs?)(?![A-Za-z0-9_\/.])/gi;
  while ((m = lre.exec(q))) {
    const s = m.index, e = s + m[0].length;
    if (q[e] === '+' || WORDED.test(q.slice(e))) continue;                                              // 65yo or older, 80 kg or less
    if (/^\s*(?:loss|gain)(?![A-Za-z])/i.test(q.slice(e))) continue;
    if (!m[3] && /^\s*(?:[A-Za-z%°]+\b)/.test(q.slice(e)) && unitIsh(wordAfter(q, e))) continue;      // "weight 80 lb"
    const v = num(m[2]);
    if (!inRange(v, RANGES.weight)) continue;
    if (out.some((c) => c.key === 'weight' && c.start < e && s < c.end)) continue;
    out.push({ key: 'weight', value: v, unit: 'kg', start: s, end: e, group: gid.n++, prio: 2 });
  }
  // age with a strong marker: 68yo, 68 yo, 68 y/o, 68 year old, 68 yr old, 68 y old, 68-year-old, 68yom
  const yre = /(?<![A-Za-z0-9_.\/\-])(\d{1,3}(?:\.\d)?)\s?-?\s?(y\/o|y\.o\.?|yo|yrs?|years?|y)(?:[\s-]?old)?/gi;
  while ((m = yre.exec(q))) {
    const s = m.index, e = s + m[0].length;
    if (q[e] === '+' || WORDED.test(q.slice(e))) continue;                                              // 65yo or older, 80 kg or less
    const sx = /^\s?([mf])(?![A-Za-z0-9_])/i.exec(q.slice(e));
    if (!sx && /^[A-Za-z0-9_]/.test(q.slice(e))) continue;
    const strong = /^(y\/o|y\.o\.?|yo)$/i.test(m[2]) || /old/i.test(m[0]);
    if (!strong) continue;
    const v = num(m[1]);
    if (!inRange(v, RANGES.ageY)) continue;
    const g = gid.n++;
    out.push({ key: 'age', value: v, unit: 'y', start: s, end: e, group: g, prio: 2 });
    if (sx) out.push({ key: 'sex', value: sx[1].toLowerCase() === 'm' ? 'male' : 'female', unit: '', start: e + sx[0].length - 1, end: e + sx[0].length, group: gid.n++, prio: 2 });
  }
  // "68 male", "68 woman", "68 y f", "68 yrs male": a full sex word right after the number (or after y/yr/yrs/years) makes it an age
  const are = /(?<![A-Za-z0-9_.\/\-,])(\d{2})(?:\s?(?:y|yrs?|years?))?\s+(male|female|man|woman|m|f)(?![A-Za-z0-9_\/.])/gi;
  while ((m = are.exec(q))) {
    const s0 = m.index, e0 = s0 + m[0].length;
    if (q[e0] === '+' || WORDED.test(q.slice(e0))) continue;
    const v = num(m[1]);
    if (v < 18 || v > 94) continue;
    const hasUnit = /^\d{2}\s?(?:y|yrs?|years?)\s/i.test(m[0]);
    const word = m[2].toLowerCase();
    if (word.length === 1 && !hasUnit) continue;                                                     // "45 F abdominal pain": a spaced letter alone is not enough
    if (out.some((c) => c.key === 'age' && c.start < e0 && s0 < c.end)) continue;
    const sexStart = e0 - m[2].length;
    const g = gid.n++;
    out.push({ key: 'age', value: v, unit: 'y', start: s0, end: sexStart - (/\s$/.test(q.slice(s0, sexStart)) ? q.slice(s0, sexStart).match(/\s+$/)![0].length : 0), group: g, prio: 2 });
    out.push({ key: 'sex', value: word === 'male' || word === 'man' || word === 'm' ? 'male' : 'female', unit: '', start: sexStart, end: e0, group: g, prio: 2 });
  }
  // infants: 6 months old, 3 mo old, 4 weeks old, 10 days old ("old" is required; "3 months" alone is a duration)
  const mre = /(?<![A-Za-z0-9_.\/\-])(\d{1,2})\s?-?(mo|mos|mth|mths|months?|wks?|weeks?|days?)[\s-]old(?![A-Za-z0-9_])/gi;
  while ((m = mre.exec(q))) {
    const s = m.index, e = s + m[0].length;
    if (q[e] === '+' || WORDED.test(q.slice(e))) continue;                                              // 65yo or older, 80 kg or less
    const v = num(m[1]), u = m[2].toLowerCase();
    const unit = u.startsWith('w') ? 'wk' : u.startsWith('d') ? 'd' : 'mo';
    if (!inRange(v, unit === 'mo' ? RANGES.ageMo : unit === 'wk' ? RANGES.ageWk : RANGES.ageDay)) continue;
    out.push({ key: 'age', value: v, unit, start: s, end: e, group: gid.n++, prio: 2 });
  }
  // age + sex in one token: 68M (attached) or 68 m (spaced; read only when another fact follows). 18-94 only.
  const sre = /(?<![A-Za-z0-9_.\/\-,])(\d{2})(\s?)([mf])(?![A-Za-z0-9_\/]|\.\d|-\w)/gi;
  while ((m = sre.exec(q))) {
    const s = m.index, e = s + m[0].length;
    if (q[e] === '+' || WORDED.test(q.slice(e))) continue;                                              // 65yo or older, 80 kg or less
    const v = num(m[1]);
    if (v < 18 || v > 94) continue;
    if (/^\s*old(?![A-Za-z])/i.test(q.slice(e))) continue;                                                  // "18 m old" is months
    const next = wordsAfter(q, e, 2);
    if (next.length && MF_NEXT_BAD.has(next[0])) continue;
    if (m[3].toLowerCase() === 'f' && (next[0] === 'tube' || (next[0] === 'chest' && next[1] === 'tube'))) continue;
    const attached = m[2] === '';
    if (attached && TUBE_WORDS.test(q)) continue;                                                           // 28F thoracostomy, 36F chest tube
    const g = gid.n++;
    out.push({ key: 'age', value: v, unit: 'y', start: s, end: s + m[1].length, group: g, prio: 2, needNext: !attached });
    out.push({ key: 'sex', value: m[3].toLowerCase() === 'm' ? 'male' : 'female', unit: '', start: e - 1, end: e, group: g, prio: 2, needNext: !attached });
  }
  // sex as a word: read only directly beside an accepted age (checked later)
  const xre = /(?<![A-Za-z0-9_])(male|female|man|woman|boy|girl)(?![A-Za-z0-9_])/gi;
  while ((m = xre.exec(q))) {
    const w = m[1].toLowerCase();
    out.push({ key: 'sex', value: w === 'male' || w === 'man' || w === 'boy' ? 'male' : 'female', unit: '', start: m.index, end: m.index + m[0].length, group: gid.n++, prio: 2, needsAge: true });
  }
}

function clean(s: string): string {
  return s.replace(/\s+/g, ' ').replace(/\s+([,;.])/g, '$1').replace(/([,;])(\s*[,;])+/g, '$1').replace(/^[\s,;:]+|[\s,;:]+$/g, '');
}

// ---- the grammar: read only what is in a recognised position ----
const GAP = /^[\s,]*(?:(?:and|with)[\s,]+)?$/i;                       // what may sit between two facts of a run
const START = /^\s*(?:(?:pt|patient)[\s:,]+)?(?:gcs\s*\d+[\s,]*)?$/i;  // what may sit before a run at the start of the query
const REST_WORDS = new Set(['yesterday', 'ago', 'previously', 'prior', 'last', 'initial', 'baseline', 'goal', 'target', 'repeat', 'threshold',
  'morning', 'earlier', 'before', 'hemolyzed', 'old']);
const WEIGHT_REST = new Set(['over', 'dry', 'weight', 'loss', 'gain', 'lost', 'gained', 'ibw', 'ideal', 'adjusted', 'lean', 'above', 'below']);
const DOSE_WORD = /^\s*(?:iv|po|im|meq|mg|mcg|units?|ml|l)(?![A-Za-z0-9])/i;
const TUBE_WORDS = /(?<![A-Za-z0-9])(?:thoracostomy|chest\s+tube|tube|catheter|foley|french|fr|ng|ett)(?![A-Za-z0-9])/i;
const norm = (s: string): string => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[\s]+/g, ' ').replace(/^[\s,;:.\-]+|[\s,;:.\-]+$/g, '');

function read(query: string, known?: ReadonlySet<string>): ReadResult {
  const q = query;
  const gid = { n: 0 };
  const cands: Cand[] = [];
  const blocks: Array<[number, number]> = [];
  scanLabelled(q, cands, gid, blocks);
  // left to right; a labelled span is never overlapped by a plain one
  const labelled = cands.slice().sort((a, b) => a.start - b.start);
  const plain: Cand[] = [];
  scanPlain(q, plain, gid);
  const accepted: Cand[] = [];
  const overlaps = (c: Cand) => accepted.some((a) => a.group !== c.group && c.start < a.end && a.start < c.end)
    || (c.prio === 2 && blocks.some(([a, b]) => c.start < b && a < c.end));
  // a label that follows a number is a unit ("4 hr 30 min"), unless that number is itself inside a fact already accepted
  const dead = new Set<number>();
  for (const c of labelled) {
    if (dead.has(c.group)) continue;
    if (c.afterNum !== undefined && !accepted.some((a) => a.start <= c.afterNum! && c.afterNum! < a.end)) { dead.add(c.group); continue; }
    if (!overlaps(c)) accepted.push(c);
  }
  for (const c of plain.sort((a, b) => a.start - b.start || a.group - b.group)) if (!overlaps(c)) accepted.push(c);
  // groups whose partner was overlapped are dropped (68M: age and sex stand or fall together)
  const needs = new Map<number, number>();
  for (const c of cands.concat(plain)) needs.set(c.group, (needs.get(c.group) || 0) + 1);
  const have = new Map<number, number>();
  for (const c of accepted) have.set(c.group, (have.get(c.group) || 0) + 1);
  let keep = accepted.filter((c) => have.get(c.group) === needs.get(c.group));
  // the same key twice: read neither (and the whole group it came from)
  const count = new Map<FactKey, number>();
  for (const c of keep) count.set(c.key, (count.get(c.key) || 0) + 1);
  const bad = new Set(keep.filter((c) => (count.get(c.key) || 0) > 1).map((c) => c.group));
  keep = keep.filter((c) => !bad.has(c.group));
  // a blood pressure whose systolic is not above its diastolic is not read
  const sbp = keep.find((c) => c.key === 'sbp'), dbp = keep.find((c) => c.key === 'dbp');
  if (sbp && dbp && (sbp.value as number) <= (dbp.value as number)) keep = keep.filter((c) => c.key !== 'sbp' && c.key !== 'dbp');
  keep.sort((a, b) => a.start - b.start || (a.key === 'sbp' ? -1 : 1));

  keep = applyGrammar(q, keep, known);

  const facts: Fact[] = keep.map((c) => ({ key: c.key, value: c.value, unit: c.unit, text: q.slice(c.start, c.end), span: [c.start, c.end], ...(c.shown !== undefined ? { shown: c.shown } : {}) }));
  const spans = [...new Set(keep.map((c) => c.start + ':' + c.end))].map((s) => s.split(':').map(Number)).sort((a, b) => a[0] - b[0]);
  let rest = '', at = 0;
  for (const [a, b] of spans) { rest += q.slice(at, a) + ' '; at = b; }
  rest += q.slice(at);
  return { facts, rest: clean(rest) };
}

/** Keep only the first run of facts, and only when it sits in a recognised position and nothing after it contradicts it. */
function applyGrammar(q: string, keep: Cand[], known?: ReadonlySet<string>): Cand[] {
  const dropGroups = (list: Cand[], drop: Set<number>) => list.filter((c) => !drop.has(c.group));
  // a sex word reads only directly beside an accepted age
  const ages = keep.filter((c) => c.key === 'age');
  let d = new Set<number>();
  for (const c of keep) {
    if (!c.needsAge) continue;
    const beside = ages.some((a) => (a.end <= c.start && GAP.test(q.slice(a.end, c.start))) || (c.end <= a.start && GAP.test(q.slice(c.end, a.start))));
    if (!beside) d.add(c.group);
  }
  keep = dropGroups(keep, d);
  // a spaced "68 m" reads only when the next token starts another fact
  d = new Set<number>();
  for (const c of keep) {
    if (!c.needNext || c.key !== 'sex') continue;
    const nxt = keep.filter((o) => o.group !== c.group && o.start >= c.end).sort((a, b) => a.start - b.start)[0];
    if (!nxt || !GAP.test(q.slice(c.end, nxt.start))) d.add(c.group);
  }
  keep = dropGroups(keep, d);
  if (!keep.length) return [];
  // the first run: facts joined by spaces, commas, "and", "with"
  const run: Cand[] = [keep[0]];
  let end = keep[0].end;
  for (const c of keep.slice(1)) {
    if (c.start < end || GAP.test(q.slice(end, c.start))) { run.push(c); end = Math.max(end, c.end); } else break;
  }
  if (run.some((c) => c.bad)) return [];                       // a malformed member ("12o") makes the whole run unreadable
  const start = run[0].start;
  const before = q.slice(0, start);
  if (!START.test(before) && !(known && known.has(norm(before)))) return [];
  const rest = q.slice(end);
  const tokens = rest.toLowerCase().match(/[a-z]+/g) || [];
  const tainted = /\d/.test(rest) || tokens.some((w) => REST_WORDS.has(w));
  const weightTainted = tokens.some((w) => WEIGHT_REST.has(w));
  let out = run.filter((c) => c.key === 'age' || c.key === 'sex' || (!tainted && !(c.key === 'weight' && weightTainted)));
  if (DOSE_WORD.test(rest)) {                                   // "k 10 iv": the last fact is a dose, not a lab
    const last = out.filter((c) => c.key !== 'age' && c.key !== 'sex').pop();
    if (last) out = dropGroups(out, new Set([last.group]));
  }
  return out;
}

/** Never throws: on any internal error (or a non-string) it reads nothing and returns the query untouched. */
export function readFacts(query: string, opts?: { knownNames?: ReadonlySet<string> }): ReadResult {
  try {
    if (typeof query !== 'string') return { facts: [], rest: '' };
    return read(query, opts && opts.knownNames);
  } catch {
    return { facts: [], rest: typeof query === 'string' ? query : '' };
  }
}

const ORDER: FactKey[] = ['age', 'sex', 'weight', 'k', 'na', 'cr', 'glucose', 'hgb', 'inr', 'lactate', 'ph', 'hr', 'sbp', 'dbp', 'spo2', 'temp'];
const fmtNum = (n: number): string => String(n);
/** The digits as typed when they are a plain number that equals the value; otherwise the number itself. */
const showNum = (f: FactLike): string => (typeof f.shown === 'string' && /^\d+(?:\.\d+)?$/.test(f.shown) && Number(f.shown) === f.value) ? f.shown : fmtNum(f.value as number);

/** One chip per fact, sbp and dbp read together become one "BP 82/40" chip. Order: age, sex, weight, labs, vitals. */
export function formatChips(facts: FactLike[]): Chip[] {
  const by = new Map<FactKey, FactLike>();
  for (const f of facts) by.set(f.key, f);
  const out: Chip[] = [];
  for (const key of ORDER) {
    const f = by.get(key);
    if (!f) continue;
    if (key === 'dbp' && by.has('sbp')) continue;
    if (key === 'sbp' && by.has('dbp')) { out.push({ label: 'BP ' + showNum(f) + '/' + showNum(by.get('dbp')!), keys: ['sbp', 'dbp'] }); continue; }
    out.push({ label: formatFact(f), keys: [key] });
  }
  return out;
}

/** "68 y", "6 mo", "M", "80 kg", "K 6.8", "SpO2 88%", "Temp 39.2 °C". A lone sbp or dbp reads "SBP 82" / "DBP 40". */
export function formatFact(f: FactLike): string {
  switch (f.key) {
    case 'age': return fmtNum(f.value as number) + ' ' + (f.unit === 'mo' || f.unit === 'wk' || f.unit === 'd' ? f.unit : 'y');
    case 'sex': return f.value === 'male' ? 'M' : 'F';
    case 'weight': return fmtNum(f.value as number) + ' kg';
    case 'spo2': return 'SpO2 ' + showNum(f) + '%';
    case 'temp': return 'Temp ' + showNum(f) + ' ' + (f.unit || '°C');
    default: return (CHIP_LABEL[f.key] || f.key) + ' ' + showNum(f);
  }
}

/** "68 y · M · 80 kg · K 6.8" */
export function factsToStrip(facts: FactLike[]): string {
  return formatChips(facts).map((c) => c.label).join(' · ');
}
