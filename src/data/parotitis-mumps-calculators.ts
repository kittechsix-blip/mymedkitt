// myMedKitt: Parotitis and Mumps tools. "Mumps Clock" (dates) and "Which Swelling" (findings side by side).
// Pure functions are exported so tests can call them. DOM APIs only, nothing is stored or sent.
// Mumps Clock rules (CDC, read word for word): isolate until 5 days after parotitis onset; 3 or fewer days since onset = buccal swab, more than 3 days = swab plus serum IgM;
// exposed staff without presumptive immunity are off work from day 10 after the FIRST exposure through day 25 after the LAST exposure (exposure date = day 0).
// Which Swelling never names a diagnosis: it lists which ticked findings fit each cause. Sources are in PAROTITIS_MUMPS_CITATIONS.

import type { CalculatorDefinition } from '../components/calculator.js';
import { PAROTITIS_MUMPS_CITATIONS as refs } from './trees/parotitis-mumps.js';

const sources = (...ids: number[]) => ids.map(id => refs[id - 1].text);

// ---------- dates ----------

const DAY_MS = 86400000;

/** Parse 'YYYY-MM-DD' as a real calendar date. Returns UTC midnight in ms, or null when empty or not a real date. */
export function parseDay(text: string | undefined | null): number | null {
  if (!text) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text.trim());
  if (!m) return null;
  const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
  const t = Date.UTC(y, mo - 1, d);
  const back = new Date(t);
  if (back.getUTCFullYear() !== y || back.getUTCMonth() !== mo - 1 || back.getUTCDate() !== d) return null;
  return t;
}

export function addDays(day: number, n: number): number {
  return day + n * DAY_MS;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function formatDay(day: number): string {
  const d = new Date(day);
  return `${WEEKDAYS[d.getUTCDay()]} ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

export function todayLocal(now: Date = new Date()): number {
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
}

export const ISOLATION_DAYS_AFTER_ONSET = 5;
export const SWAB_ONLY_MAX_DAYS = 3;
export const EXCLUDE_FROM_DAY = 10;
export const EXCLUDE_THROUGH_DAY = 25;

export interface MumpsClockInput {
  /** Date swelling began, 'YYYY-MM-DD'. */
  onset?: string;
  /** Staff: first unprotected exposure, 'YYYY-MM-DD'. */
  firstExposure?: string;
  /** Staff: last unprotected exposure, 'YYYY-MM-DD'. Same date as the first for a single exposure. */
  lastExposure?: string;
  /** Today as 'YYYY-MM-DD'. Defaults to the device date. */
  today?: string;
}

export interface MumpsClockResult {
  errors: string[];
  daysSinceOnset: number | null;
  isolateThrough: number | null;
  /** 'swab' = 3 or fewer days; 'swab-igm' = more than 3 days. */
  test: 'swab' | 'swab-igm' | null;
  /** Isolation already over today. */
  isolationOver: boolean;
  excludeFrom: number | null;
  excludeThrough: number | null;
}

export function mumpsClock(input: MumpsClockInput): MumpsClockResult {
  const errors: string[] = [];
  const today = input.today ? parseDay(input.today) : todayLocal();
  const res: MumpsClockResult = {
    errors, daysSinceOnset: null, isolateThrough: null, test: null,
    isolationOver: false, excludeFrom: null, excludeThrough: null,
  };
  if (today === null) { errors.push('Today\'s date is not a real date.'); return res; }

  const check = (label: string, text: string | undefined): number | null => {
    if (!text) return null;
    const day = parseDay(text);
    if (day === null) { errors.push(`${label}: not a real date.`); return null; }
    if (day > today) { errors.push(`${label}: that date is in the future.`); return null; }
    return day;
  };

  const onset = check('Date swelling began', input.onset);
  if (onset !== null) {
    res.daysSinceOnset = Math.round((today - onset) / DAY_MS);
    res.isolateThrough = addDays(onset, ISOLATION_DAYS_AFTER_ONSET);
    res.test = res.daysSinceOnset <= SWAB_ONLY_MAX_DAYS ? 'swab' : 'swab-igm';
    res.isolationOver = today > res.isolateThrough;
  }

  const first = check('First exposure', input.firstExposure);
  const last = check('Last exposure', input.lastExposure);
  const gave1 = !!input.firstExposure, gave2 = !!input.lastExposure;
  if (gave1 !== gave2) errors.push('Staff exposure: enter both the first and the last exposure date (the same date if there was one exposure).');
  if (first !== null && last !== null) {
    if (last < first) errors.push('The last exposure cannot be before the first exposure.');
    else {
      res.excludeFrom = addDays(first, EXCLUDE_FROM_DAY);
      res.excludeThrough = addDays(last, EXCLUDE_THROUGH_DAY);
    }
  }
  return res;
}

export function mumpsClockText(r: MumpsClockResult): string[] {
  const lines: string[] = [];
  for (const e of r.errors) lines.push(`Check: ${e}`);
  if (r.isolateThrough !== null && r.daysSinceOnset !== null) {
    lines.push(r.isolationOver
      ? `Isolation: the 5-day period ended ${formatDay(r.isolateThrough)}. It was counted from the day swelling began.`
      : `Isolate through ${formatDay(r.isolateThrough)} (5 days after the swelling began). Applies even while results are pending or if the test is negative.`);
    const n = r.daysSinceOnset;
    lines.push(r.test === 'swab'
      ? `Test today: buccal swab for rRT-PCR (day ${n} since onset, 3 or fewer days).`
      : `Test today: buccal swab for rRT-PCR plus serum IgM (day ${n} since onset, more than 3 days). A negative test does not exclude mumps in a vaccinated patient.`);
  }
  if (r.excludeFrom !== null && r.excludeThrough !== null) {
    lines.push(`Staff without presumptive immunity: off work from ${formatDay(r.excludeFrom)} (day 10 after the first exposure) through ${formatDay(r.excludeThrough)} (day 25 after the last exposure). Staff with presumptive immunity keep working and are monitored daily from day 10 to day 25.`);
  }
  if (lines.length === 0) lines.push('Enter the date the swelling began. Staff: add the first and last exposure dates.');
  return lines;
}

function dateField(container: HTMLElement, title: string, hint: string) {
  const label = document.createElement('label');
  label.className = 'calculator-field-label';
  label.textContent = title;
  const input = document.createElement('input');
  input.type = 'date';
  input.autocomplete = 'off';
  input.style.cssText = 'display:block;width:100%;min-height:44px;margin:6px 0 4px;box-sizing:border-box';
  label.append(input);
  const note = document.createElement('div');
  note.textContent = hint;
  note.style.cssText = 'font-size:14px;color:var(--color-text-secondary);margin-bottom:14px';
  container.append(label, note);
  return input;
}

function outputBox(container: HTMLElement) {
  const out = document.createElement('output');
  out.setAttribute('aria-live', 'polite');
  out.style.cssText = 'display:block;padding:12px;line-height:1.5;background:var(--color-surface-card);margin-bottom:12px';
  container.append(out);
  return out;
}

function fillLines(out: HTMLElement, lines: string[]) {
  out.replaceChildren(...lines.map(text => {
    const p = document.createElement('p');
    p.style.margin = '0 0 10px';
    const colon = text.indexOf(':');
    if (colon > 0 && colon < 40) {
      const b = document.createElement('strong');
      b.textContent = text.slice(0, colon + 1);
      p.append(b, text.slice(colon + 1));
    } else p.textContent = text;
    return p;
  }));
}

export const PAROTITIS_MUMPS_CLOCK: CalculatorDefinition = {
  id: 'paro-mumps-clock',
  title: 'Mumps Clock',
  subtitle: 'Isolation, test and staff exclusion dates',
  description: 'Enter the date the swelling began. It gives the last day of isolation and which tests to send today. For staff exposure, add the first and last exposure dates. Dates are counted with the exposure or onset day as day 0. Nothing is stored.',
  fields: [], results: [],
  thresholdNote: 'Isolate until 5 days after the swelling began. 3 or fewer days since onset: buccal swab. More than 3 days: swab plus serum IgM. Staff without presumptive immunity: off work from day 10 after the first exposure through day 25 after the last (CDC).',
  citations: sources(1, 3, 4, 6, 7),
  customRender(container) {
    const onset = dateField(container, 'Date the swelling began', 'First day of parotid swelling, or first symptom if no swelling.');
    const first = dateField(container, 'Staff exposure: first exposure date (optional)', 'Day 0 for the day-10 start.');
    const last = dateField(container, 'Staff exposure: last exposure date (optional)', 'Day 0 for the day-25 end. Same date as the first if there was one exposure.');
    const today = todayLocal();
    const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
    for (const el of [onset, first, last]) el.max = iso(today);
    const out = outputBox(container);
    const update = () => fillLines(out, mumpsClockText(mumpsClock({
      onset: onset.value, firstExposure: first.value, lastExposure: last.value, today: iso(todayLocal()),
    })));
    for (const el of [onset, first, last]) el.oninput = update;
    update();
  },
};

// ---------- Which Swelling ----------

export type CauseId = 'bacterial' | 'mumps' | 'stone' | 'tumor' | 'node';

export const CAUSES: { id: CauseId; label: string }[] = [
  { id: 'bacterial', label: 'Bacterial parotitis' },
  { id: 'mumps', label: 'Mumps or other virus' },
  { id: 'stone', label: 'Stone or duct blockage' },
  { id: 'tumor', label: 'Tumor' },
  { id: 'node', label: 'Swollen node' },
];

export interface SwellingFinding {
  id: string;
  label: string;
  fits: CauseId[];
  /** Shown instead of a column when the finding fits none of the five causes. */
  note?: string;
}

export const FINDINGS: SwellingFinding[] = [
  { id: 'ear-out', label: 'Ear pushed up and out, jaw angle hidden', fits: ['bacterial', 'mumps', 'stone', 'tumor'] },
  { id: 'angle-seen', label: 'Jaw angle still seen and felt, ear not pushed out', fits: ['node'] },
  { id: 'pus', label: 'Pus or cloudy fluid at the duct opening', fits: ['bacterial'] },
  { id: 'hot-one-side', label: 'One side only, hot, red, firm and tender', fits: ['bacterial'] },
  { id: 'fluctuant', label: 'Fluctuant swelling, or a course of about 10 days', fits: ['bacterial'] },
  { id: 'trismus', label: 'Trouble opening the mouth', fits: ['bacterial'] },
  { id: 'dry', label: 'Dehydrated, poor oral hygiene, or on diuretics or anticholinergics', fits: ['bacterial'] },
  { id: 'both-sides', label: 'Both sides swollen', fits: ['mumps'] },
  { id: 'outbreak', label: 'Outbreak, mumps contact, or college or dorm setting', fits: ['mumps'] },
  { id: 'testis', label: 'Testicular pain or swelling', fits: ['mumps'] },
  { id: 'meals', label: 'Swelling or pain comes and goes with meals', fits: ['stone'] },
  { id: 'firm-mass', label: 'Firm mass without heat', fits: ['tumor'] },
  { id: 'weak', label: 'Facial weakness', fits: ['tumor', 'bacterial'] },
  { id: 'chronic-both', label: 'Both sides, weeks to months', fits: [], note: 'Fits none of the five columns: see "Both Sides, Weeks to Months" (HIV, Sjogren, drugs, IgG4).' },
];

export interface WhichSwellingResult {
  columns: Record<CauseId, string[]>;
  ticked: number;
  notes: string[];
}

export function whichSwelling(tickedIds: string[]): WhichSwellingResult {
  const columns: Record<CauseId, string[]> = { bacterial: [], mumps: [], stone: [], tumor: [], node: [] };
  const notes: string[] = [];
  let ticked = 0;
  for (const f of FINDINGS) {
    if (!tickedIds.includes(f.id)) continue;
    ticked++;
    for (const c of f.fits) columns[c].push(f.label);
    if (f.note) notes.push(f.note);
  }
  return { columns, ticked, notes };
}

export const WHICH_SWELLING_FOOTER = 'This lists which findings fit each cause. It does not make a diagnosis, and a finding listed under several causes does not separate them. Ear pushed up and out fits any parotid cause. Facial weakness fits tumor and also a rare complication of bacterial parotitis. The clinician decides.';

export const PAROTITIS_WHICH_SWELLING: CalculatorDefinition = {
  id: 'paro-which-swelling',
  title: 'Which Swelling',
  subtitle: 'Findings side by side, no diagnosis',
  description: 'Tick what you find. The columns show which findings fit each cause. Nothing is stored.',
  fields: [], results: [],
  thresholdNote: WHICH_SWELLING_FOOTER,
  citations: sources(1, 2, 12, 13, 14, 21),
  customRender(container) {
    const form = document.createElement('form');
    form.autocomplete = 'off';
    const boxes: { id: string; box: HTMLInputElement }[] = [];
    for (const f of FINDINGS) {
      const label = document.createElement('label');
      label.style.cssText = 'display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--color-border);line-height:1.4;min-height:44px';
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.style.cssText = 'flex:none;width:22px;height:22px;margin:1px 0';
      label.append(box, f.label);
      form.append(label);
      boxes.push({ id: f.id, box });
    }
    container.append(form);
    const out = outputBox(container);
    out.style.marginTop = '14px';
    const update = () => {
      const r = whichSwelling(boxes.filter(b => b.box.checked).map(b => b.id));
      const frag: HTMLElement[] = [];
      if (r.ticked === 0) {
        const p = document.createElement('p');
        p.textContent = 'Tick the findings you have.';
        frag.push(p);
      } else {
        for (const c of CAUSES) {
          const col = document.createElement('div');
          col.style.cssText = 'padding:8px 0;border-bottom:1px solid var(--color-border)';
          const h = document.createElement('strong');
          h.textContent = `${c.label}: ${r.columns[c.id].length} of ${r.ticked} ticked`;
          col.append(h);
          const ul = document.createElement('ul');
          ul.style.cssText = 'margin:4px 0 0;padding-left:20px';
          for (const t of r.columns[c.id]) { const li = document.createElement('li'); li.textContent = t; ul.append(li); }
          if (r.columns[c.id].length) col.append(ul);
          frag.push(col);
        }
        for (const n of r.notes) { const p = document.createElement('p'); p.textContent = n; frag.push(p); }
      }
      const foot = document.createElement('p');
      foot.style.cssText = 'margin:10px 0 0;font-weight:600';
      foot.textContent = WHICH_SWELLING_FOOTER;
      frag.push(foot);
      out.replaceChildren(...frag);
    };
    form.addEventListener('change', update);
    form.addEventListener('reset', () => setTimeout(update, 0));
    update();
  },
};

export const PAROTITIS_MUMPS_CALCULATORS: Record<string, CalculatorDefinition> = {
  'paro-mumps-clock': PAROTITIS_MUMPS_CLOCK,
  'paro-which-swelling': PAROTITIS_WHICH_SWELLING,
};
