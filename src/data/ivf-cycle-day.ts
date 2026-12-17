// myMedKitt: IVF cycle day. Counts days from the entered dates and lays the sourced OHSS windows side by side.
// It supports the history and decides nothing. Every window and figure comes from the IVF consult citations.
import type { CalculatorDefinition } from '../components/calculator.js';
import { IVF_CITATIONS } from './trees/ivf.js';

export type OhssWindow = 'before' | 'early' | 'between' | 'late';

export interface CycleInput { today?: string; trigger?: string; retrieval?: string; transfer?: string }
export interface CycleSection { heading: string; lines: string[] }
export interface CycleReport { error?: string; warnings: string[]; sections: CycleSection[] }

const DAY_MS = 86400000;

/** Strict YYYY-MM-DD to a whole UTC day number. Returns null for anything that is not a real calendar date. */
export function parseDay(value?: string): number | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split('-').map(Number);
  const t = Date.UTC(y, m - 1, d);
  const back = new Date(t);
  if (back.getUTCFullYear() !== y || back.getUTCMonth() !== m - 1 || back.getUTCDate() !== d) return null;
  return t / DAY_MS;
}

/** ASRM 2024: early OHSS 4 to 7 days after the trigger, late OHSS 9 or more days. Day 8 sits between. */
export function asrmWindow(days: number): OhssWindow {
  if (days < 4) return 'before';
  if (days <= 7) return 'early';
  if (days === 8) return 'between';
  return 'late';
}

/** RCOG 2026: early OHSS within 7 days of the hCG injection, late OHSS 10 or more days. Day 8 and 9 sit between. */
export function rcogWindow(days: number): OhssWindow {
  if (days <= 7) return 'early';
  if (days <= 9) return 'between';
  return 'late';
}

const plural = (n: number) => (n === 1 ? 'day' : 'days');

function asrmLine(days: number): string {
  switch (asrmWindow(days)) {
    case 'before': return 'ASRM 2024: before the early window (4 to 7 days after the trigger).';
    case 'early': return 'ASRM 2024: inside the early window (4 to 7 days after the trigger).';
    case 'between': return 'ASRM 2024: between the early window (4 to 7 days) and the late window (9 or more days).';
    default: return 'ASRM 2024: inside the late window (9 or more days). Late OHSS comes with the rising hCG of pregnancy and is more severe.';
  }
}

function rcogLine(days: number): string {
  switch (rcogWindow(days)) {
    case 'early': return 'RCOG 2026: inside the early window (within 7 days of the hCG injection).';
    case 'between': return 'RCOG 2026: between the early window (within 7 days) and the late window (10 or more days).';
    default: return 'RCOG 2026: inside the late window (10 or more days). Late OHSS tends to be more prolonged and severe.';
  }
}

export function cycleReport(input: CycleInput): CycleReport {
  const warnings: string[] = [];
  const fail = (error: string): CycleReport => ({ error, warnings, sections: [] });
  const today = parseDay(input.today);
  if (today === null) return fail("Enter today's date.");
  const named: [string, string | undefined][] = [['trigger', input.trigger], ['retrieval', input.retrieval], ['transfer', input.transfer]];
  const days: Record<string, number | null> = { trigger: null, retrieval: null, transfer: null };
  for (const [name, raw] of named) {
    if (!raw) continue;
    const d = parseDay(raw);
    if (d === null) return fail('Check the ' + name + ' date.');
    if (d > today) return fail('The ' + name + ' date is after today.');
    days[name] = today - d;
  }
  if (days.trigger === null && days.retrieval === null && days.transfer === null) return fail('Enter at least one date.');

  const t = parseDay(input.trigger), r = parseDay(input.retrieval), x = parseDay(input.transfer);
  if (t !== null && r !== null && r < t) warnings.push('Retrieval is entered before the trigger. Check the dates.');
  if (r !== null && x !== null && x < r) warnings.push('Transfer is entered before retrieval. Check the dates.');
  if (t !== null && x !== null && x < t) warnings.push('Transfer is entered before the trigger. Check the dates.');

  const sections: CycleSection[] = [];

  if (days.trigger !== null) {
    const n = days.trigger;
    const lines = ['Day ' + n + ' after the trigger.', asrmLine(n), rcogLine(n)];
    if (n === 8 || n === 9) lines.push('Day 8 to 9 sits between the two sets of labels. Go by days since the trigger.');
    sections.push({ heading: 'OHSS windows, counted from the trigger', lines });
  } else {
    sections.push({ heading: 'OHSS windows, counted from the trigger', lines: ['The windows count from the trigger, not from retrieval or transfer. Enter the trigger date.'] });
  }

  if (days.retrieval !== null) {
    const n = days.retrieval;
    sections.push({
      heading: 'Retrieval',
      lines: n === 0
        ? ['Retrieved today. Bleeding typically shows within 12 hours (92% of symptomatic cases in a 25-case series). Ask the hour.']
        : [n + ' ' + plural(n) + ' since retrieval. Past the usual 12-hour bleeding window; one late case came at 4 days.'],
    });
  }

  if (days.transfer !== null) {
    const n = days.transfer;
    sections.push({
      heading: 'Transfer',
      lines: [n + ' ' + plural(n) + ' since transfer. Our sources give no day window for ectopic or heterotopic pregnancy, or for the beta-hCG test. Timing is per the fertility clinic.'],
    });
  }

  sections.push({
    heading: 'No day window in the sources',
    lines: ['Torsion, pelvic infection and clots. RCOG: a clot can present several weeks after OHSS seems to have resolved.'],
  });

  return { warnings, sections };
}

const cite = (n: number) => IVF_CITATIONS.find(c => c.num === n)!.text;

export const IVF_CYCLE_DAY: CalculatorDefinition = {
  id: 'ivf-cycle-day',
  title: 'IVF cycle day',
  subtitle: 'Days since trigger, retrieval and transfer. OHSS windows, ASRM beside RCOG',
  description: 'Enter the dates she gives you. The tool counts days and shows the OHSS windows from ASRM and RCOG side by side. It supports your history and does not decide.',
  fields: [],
  results: [],
  citations: [cite(1), cite(2), cite(12), cite(20), cite(21)],
  thresholdNote: 'OHSS windows count from the trigger. Day 8 to 9 sits between the ASRM and RCOG labels. Go by days since the trigger and name the scheme you used when you call the fertility clinic.',
  customRender(container) {
    const form = document.createElement('form');
    form.autocomplete = 'off';
    form.onsubmit = event => event.preventDefault();
    const inputs: Record<string, HTMLInputElement> = {};
    const add = (key: string, text: string) => {
      const label = document.createElement('label');
      label.className = 'calculator-field-label';
      label.textContent = text;
      const el = document.createElement('input');
      el.type = 'date';
      el.className = 'calculator-number-input';
      el.style.cssText = 'display:block;width:100%;min-height:44px;margin:4px 0 14px;box-sizing:border-box';
      label.append(el);
      form.append(label);
      inputs[key] = el;
    };
    add('trigger', 'Trigger date (hCG or GnRH agonist). Windows are defined for hCG triggers.');
    add('retrieval', 'Retrieval date');
    add('transfer', 'Transfer date');
    add('today', 'Today');
    const pad = (n: number) => String(n).padStart(2, '0');
    const now = new Date();
    const todayStr = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
    inputs.today.value = todayStr;
    inputs.today.max = todayStr;

    const out = document.createElement('output');
    out.setAttribute('aria-live', 'polite');
    out.style.cssText = 'display:block;padding:12px;background:var(--color-surface-card);line-height:1.5;margin-bottom:14px';

    const update = () => {
      const report = cycleReport({
        today: inputs.today.value, trigger: inputs.trigger.value, retrieval: inputs.retrieval.value, transfer: inputs.transfer.value,
      });
      if (report.error) { out.textContent = report.error; return; }
      const parts: Node[] = [];
      for (const w of report.warnings) {
        const p = document.createElement('p');
        p.style.margin = '0 0 8px';
        const s = document.createElement('strong');
        s.textContent = w;
        p.append(s);
        parts.push(p);
      }
      for (const sec of report.sections) {
        const h = document.createElement('p');
        h.style.cssText = 'margin:10px 0 4px';
        const hs = document.createElement('strong');
        hs.textContent = sec.heading.toUpperCase() + ':';
        h.append(hs);
        parts.push(h);
        for (const line of sec.lines) {
          const p = document.createElement('p');
          p.style.margin = '0 0 4px';
          p.textContent = line;
          parts.push(p);
        }
      }
      out.replaceChildren(...parts);
    };
    form.oninput = form.onchange = update;
    form.append(out);
    container.append(form);
    update();
  },
};
