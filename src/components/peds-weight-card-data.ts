// Pediatric weight card: the data side (pure, no DOM, no import of calculator.ts).
// A weight gives the whole card for one clinical condition. NOTHING CLINICAL IS TYPED HERE: every name, dose,
// mL, route, rule, max and note is read at runtime from the app's two existing sources:
//   1. the Colour Zone Tape engine (pedi-resus-engine.ts: resolvePatient, buildTabs, headerLine, PEDI_TAB_LABELS, PEDI_STOCK);
//   2. the Pediatric Dose Calculator ('peds-dose'), through the definition the caller passes in (its own computeResult).
// peds-dose keeps its drug table private inside computeResult, so rule, route, note and CAPPED are read from the
// description it returns by a strict parser that fails closed: an option that does not parse THROWS and is never drawn.
// Where the two sources disagree about the same drug, both rows are left out and the card says which (findConflicts).
import {
  PEDI_STOCK, PEDI_TABS, PEDI_TAB_LABELS, buildTabs, headerLine, resolvePatient, zoneFor,
} from './pedi-resus-engine.js';
import type { DoseLine, Patient, PediRow, PediTab } from './pedi-resus-engine.js';

// ---------------------------------------------------------------- types

export type CardKey = 'az' | 'airway' | 'rsi' | 'seizure' | 'arrest' | 'shock' | 'tubes' | 'abx' | 'sed' | 'resp' | 'other';
export type CardSource = 'zone-tape' | 'peds-dose';
export type CardLine = DoseLine;

export interface CardRow {
  /** 'zt:' + PediRow.id, or 'pd:' + the peds-dose option's points */
  id: string;
  source: CardSource;
  kind: 'drug' | 'size' | 'vital';
  name: string;
  indication?: string;
  route?: string;
  /** the source's own grouping label (zone tape tab label, or peds-dose group heading) */
  condition: string;
  lines: CardLine[];
  /** zone tape: the basis as the engine returns it. peds-dose: the text before ' ×' in its Dose line */
  rule: string;
  /** peds-dose only: the field's own maximum, as its CAPPED text reads at 9999 kg */
  max?: string;
  capLine?: string;
  concLine?: string;
  note?: string;
  /** peds-dose only: the app's own label for its note */
  notePrefix?: 'Note:';
}

export interface EquipmentPlate { id: string; name: string; value: string; basis: string }
export interface CardSection { plateTitle?: string; plates: EquipmentPlate[]; rowTitle?: string; rows: CardRow[]; notes: string[] }
export interface LeftOut { pedsName: string; pedsRule: string; zoneTapeNames: string[] }
export interface CardModel {
  weightKg: number;
  header: string;
  zone: { bgHex: string; textHex: string } | null;
  flags: string[];
  /** true when the patient is inside a colour zone (3 to 36 kg) */
  inZone: boolean;
  labels: Record<CardKey, string>;
  sections: Record<CardKey, CardSection>;
  leftOut: LeftOut[];
}

/** The part of the peds-dose definition the card reads. CalculatorDefinition satisfies it. */
export interface PedsDoseDef {
  title: string;
  thresholdNote: string;
  fields: { selectOptions?: { label: string; points: number }[] }[];
  computeResult?: (values: Record<string, number>) => { value: string; label: string; description: string };
}

// ---------------------------------------------------------------- keys

export const CARD_KEYS: readonly CardKey[] = ['az', 'airway', 'rsi', 'seizure', 'arrest', 'shock', 'tubes', 'abx', 'sed', 'resp', 'other'];
export const DEFAULT_KEY: CardKey = 'az';

/** The only label the card invents. Every other key label is the app's own (see cardKeyLabels). */
export const ALL_A_TO_Z_LABEL = 'All A to Z';

const TAB_KEYS: Partial<Record<CardKey, PediTab>> = { airway: 'airway', rsi: 'rsi', seizure: 'seizure', arrest: 'arrest', shock: 'shock', tubes: 'tubes', other: 'other' };
/** Keys that are peds-dose group headings. 'other' is also the zone tape tab of the same name. */
const GROUP_HEADINGS: Partial<Record<CardKey, string>> = { abx: 'Antibiotics', sed: 'Sedation/Analgesia', resp: 'Respiratory', other: 'Other' };
/** The peds-dose groups the zone tape already covers. Never drawn; they still take part in conflict detection. */
const UNDRAWN_GROUPS = ['Resuscitation', 'Seizures'];

const HEADING = /^--\s*(.+?)\s*--$/;
/** peds-dose group headings in the order the field lists them. */
function groupHeadings(def: PedsDoseDef): string[] {
  const opts = def.fields[1]?.selectOptions ?? [];
  const out: string[] = [];
  for (const o of opts) { const h = HEADING.exec(o.label); if (h) out.push(h[1]); }
  return out;
}

/** Key labels: six from the zone tape's tab labels, three (and the Other group) from peds-dose group headings. Throws if a heading is gone. */
export function cardKeyLabels(def: PedsDoseDef): Record<CardKey, string> {
  const heads = groupHeadings(def);
  const out = { az: ALL_A_TO_Z_LABEL } as Record<CardKey, string>;
  for (const k of CARD_KEYS) {
    if (k === 'az') continue;
    const tab = TAB_KEYS[k];
    if (tab) { out[k] = PEDI_TAB_LABELS[tab]; continue; }
    const g = GROUP_HEADINGS[k] as string;
    if (!heads.includes(g)) throw new Error(`peds-dose group heading missing: ${g}`);
    out[k] = g;
  }
  return out;
}

// ---------------------------------------------------------------- zone tape rows

function zoneTapeRow(r: PediRow): CardRow {
  const row: CardRow = {
    id: 'zt:' + r.id, source: 'zone-tape', kind: r.kind, name: r.name, condition: PEDI_TAB_LABELS[r.tab],
    lines: r.lines.map((l) => ({ ...l })), rule: r.basis,
  };
  if (r.indication !== undefined) row.indication = r.indication;
  if (r.route !== undefined) row.route = r.route;
  // The same strings the zone tape draws (pedi-resus-ui.ts: 'CAPPED AT MAX' and `mL at ${conc} (${PEDI_STOCK})`).
  if (r.capped) row.capLine = 'CAPPED AT MAX';
  if (r.conc) row.concLine = `mL at ${r.conc} (${PEDI_STOCK})`;
  if (r.notes) row.note = r.notes;
  return row;
}

/** Every zone tape row for the patient, per tab, exactly as the engine returns them. */
export function zoneTapeRows(p: Patient, tabs = buildTabs(p)): Record<PediTab, CardRow[]> {
  const out = {} as Record<PediTab, CardRow[]>;
  for (const t of PEDI_TABS) out[t] = tabs[t].rows.map(zoneTapeRow);
  return out;
}

// ---------------------------------------------------------------- peds-dose rows (strict, fails closed)

const MAX_KG_PROBE = 9999; // the weight field's own input max

function must(re: RegExp, text: string, what: string, label: string): string {
  const m = re.exec(text);
  if (!m) throw new Error(`peds-dose "${label}": cannot read ${what}`);
  return m[1];
}

/** Every drug in the Pediatric Dose Calculator at this weight, in the field's own order, each with its group heading. */
export function pedsDoseRows(def: PedsDoseDef, w: number): CardRow[] {
  if (!def.computeResult) throw new Error('peds-dose has no computeResult');
  const compute = def.computeResult;
  const rows: CardRow[] = [];
  let group: string | null = null;
  for (const o of def.fields[1]?.selectOptions ?? []) {
    const h = HEADING.exec(o.label);
    if (h) { group = h[1]; continue; }
    if (group === null) throw new Error(`peds-dose option before any group heading: ${o.label}`);
    const r = compute({ weight: w, drug: o.points });
    const d = r.description;
    const rule = must(/\*\*Dose:\*\* (.+?) ×/, d, 'rule', o.label);
    const route = must(/\*\*Route:\*\* (.+)/, d, 'route', o.label);
    const note = /\*\*Note:\*\* (.+)/.exec(d)?.[1];
    const cap = /\*\*CAPPED\*\* at max: (.+)/.exec(d)?.[1];
    const max = must(/\*\*CAPPED\*\* at max: (.+)/, compute({ weight: MAX_KG_PROBE, drug: o.points }).description, 'max', o.label);
    const row: CardRow = {
      id: 'pd:' + o.points, source: 'peds-dose', kind: 'drug', name: r.label, route, condition: group,
      lines: [{ dose: r.value }], rule, max,
    };
    if (cap !== undefined) row.capLine = 'CAPPED at max: ' + cap;
    if (note !== undefined) { row.note = note; row.notePrefix = 'Note:'; }
    rows.push(row);
  }
  if (rows.length === 0) throw new Error('peds-dose has no drugs');
  return rows;
}

// ---------------------------------------------------------------- conflicts (computed every time from the live rows)

const ROUTE_TOKENS = ['IV', 'IO', 'IM', 'IN', 'PR', 'PO', 'ETT', 'ODT'];
const routeSet = (s: string | undefined): Set<string> => new Set(String(s ?? '').toUpperCase().split(/[^A-Z]+/).filter((t) => ROUTE_TOKENS.includes(t)));
const firstWord = (s: string): string => (s.toLowerCase().match(/[a-z]+/) ?? [''])[0];
const PER_KG = /(\d+(?:\.\d+)?)(?:-(\d+(?:\.\d+)?))? ([A-Za-z ]+?)\/kg/g;
const MAX_OF = /max (\d+(?:\.\d+)?) ([A-Za-z ]+?)(?=[,)]|$)/g;

/**
 * A peds-dose row P and a zone tape drug row E are the same item when the first word of the name matches, the routes
 * overlap, and E's rule holds a per-kg amount in P's unit. They AGREE when P's per-kg value lies inside one of E's values
 * or ranges and E has no max, or one of E's maxes equals P's max. Otherwise P and every matching E are dropped.
 */
export function findConflicts(peds: CardRow[], zt: CardRow[]): { dropPeds: Set<string>; dropZt: Set<string>; leftOut: LeftOut[] } {
  const dropPeds = new Set<string>(); const dropZt = new Set<string>(); const leftOut: LeftOut[] = [];
  for (const P of peds) {
    const pr = /^(\d+(?:\.\d+)?) ([A-Za-z ]+?)\/kg/.exec(P.rule);
    if (!pr) continue;
    const k = parseFloat(pr[1]); const unit = pr[2].trim();
    const cands = zt.filter((E) => E.kind === 'drug' && firstWord(E.name) === firstWord(P.name)
      && [...routeSet(P.route)].some((t) => routeSet(E.route).has(t))
      && [...E.rule.matchAll(PER_KG)].some((m) => m[3].trim() === unit));
    if (!cands.length) continue;
    const ok = cands.some((E) => {
      const hit = [...E.rule.matchAll(PER_KG)].some((m) => m[3].trim() === unit && k >= parseFloat(m[1]) - 1e-9 && k <= parseFloat(m[2] ?? m[1]) + 1e-9);
      const emax = [...E.rule.matchAll(MAX_OF)].map((m) => m[1] + ' ' + m[2].trim());
      return hit && (emax.length === 0 || (P.max !== undefined && emax.includes(P.max)));
    });
    if (ok) continue;
    dropPeds.add(P.id);
    for (const E of cands) dropZt.add(E.id);
    leftOut.push({ pedsName: P.name, pedsRule: P.rule + (P.max ? ', max ' + P.max : ''), zoneTapeNames: cands.map((E) => `${E.name} ${E.route ?? ''}`.trim()) });
  }
  return { dropPeds, dropZt, leftOut };
}

/** The footer text for a card: it names the drugs, not only how many. Empty string when nothing was left out. */
export function leftOutText(leftOut: LeftOut[]): string {
  if (!leftOut.length) return '';
  const names: string[] = [];
  for (const l of leftOut) for (const n of l.zoneTapeNames) if (!names.includes(n)) names.push(n);
  const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0];
  return `${leftOut.length} drug${leftOut.length === 1 ? '' : 's'} left out because the app's two dose sources differ: ${list}.`;
}

// ---------------------------------------------------------------- the model

const toPlate = (r: CardRow): EquipmentPlate => ({ id: r.id, name: r.name, value: r.lines.map((l) => l.dose).join(' '), basis: r.rule });
const byName = (a: CardRow, b: CardRow): number =>
  a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }) || (a.indication ?? a.condition).localeCompare(b.indication ?? b.condition);

export function buildCardModel(w: number, def: PedsDoseDef): CardModel | null {
  const p = resolvePatient({ weightKg: w });
  if (!p) return null;
  const tabs = buildTabs(p);
  const ztByTab = zoneTapeRows(p, tabs);
  const allZt = PEDI_TABS.flatMap((t) => ztByTab[t]);
  const peds = pedsDoseRows(def, w);
  const { dropPeds, dropZt, leftOut } = findConflicts(peds, allZt);
  const zt = (t: PediTab): CardRow[] => ztByTab[t].filter((r) => !dropZt.has(r.id));
  const drawnPeds = peds.filter((r) => !UNDRAWN_GROUPS.includes(r.condition) && !dropPeds.has(r.id));
  const pedsIn = (g: string): CardRow[] => drawnPeds.filter((r) => r.condition === g);
  const note = def.thresholdNote;
  const sec = (s: Partial<CardSection>): CardSection => ({ plates: [], rows: [], notes: [], ...s });

  const sections = {} as Record<CardKey, CardSection>;
  sections.az = sec({ rows: [...PEDI_TABS.flatMap(zt), ...drawnPeds].sort(byName) });
  sections.airway = sec({ plates: zt('airway').map(toPlate), notes: tabs.airway.notes });
  sections.rsi = sec({ plateTitle: PEDI_TAB_LABELS.airway, plates: zt('airway').map(toPlate), rowTitle: PEDI_TAB_LABELS.rsi, rows: zt('rsi'), notes: [...tabs.rsi.notes, ...tabs.airway.notes] });
  sections.tubes = sec({ plates: zt('tubes').map(toPlate), notes: tabs.tubes.notes });
  for (const k of ['seizure', 'arrest', 'shock'] as const) sections[k] = sec({ rows: zt(k), notes: tabs[k].notes });
  for (const k of ['abx', 'sed', 'resp'] as const) sections[k] = sec({ rows: pedsIn(GROUP_HEADINGS[k] as string), notes: [note] });
  sections.other = sec({ rows: [...zt('other'), ...pedsIn('Other')], notes: [...tabs.other.notes, note] });

  return {
    weightKg: w, header: headerLine(p),
    zone: p.zone.kind === 'zone' ? { bgHex: p.zone.zone.bgHex, textHex: p.zone.zone.textHex } : null,
    flags: p.flags, inZone: p.zone.kind === 'zone', labels: cardKeyLabels(def), sections, leftOut,
  };
}

// ---------------------------------------------------------------- hash and Home query

const Q_WEIGHT = /^(\d{1,4}(?:\.\d{1,2})?)kg$/;

/** '#/calculator/peds-dose?q=10kg&tab=rsi'. A bad or missing q gives weightKg null; a bad tab gives the default key. */
export function parseCardHash(hash: string, maxKg = MAX_KG_PROBE): { weightKg: number | null; key: CardKey } {
  const i = hash.indexOf('?');
  const params = new URLSearchParams(i >= 0 ? hash.slice(i + 1) : '');
  const m = Q_WEIGHT.exec(params.get('q') ?? '');
  const w = m ? parseFloat(m[1]) : NaN;
  const tab = params.get('tab') ?? '';
  return { weightKg: w > 0 && w <= maxKg ? w : null, key: (CARD_KEYS as readonly string[]).includes(tab) ? (tab as CardKey) : DEFAULT_KEY };
}

/** The app's own deep-link convention (the one pedi-zone uses): route without the '#'. */
export function cardRoute(w: number, key: CardKey): string {
  return `/calculator/peds-dose?q=${w}kg&tab=${key}`;
}

export const QUERY_WORDS: Record<string, CardKey> = {
  rsi: 'rsi', airway: 'airway', seizure: 'seizure', seizures: 'seizure', arrest: 'arrest', shock: 'shock', fluid: 'shock', fluids: 'shock',
  tubes: 'tubes', lines: 'tubes', antibiotics: 'abx', sedation: 'sed', respiratory: 'resp', other: 'other',
};

const WEIGHT_CONDITION = /^\s*(\d{1,2}(?:\.\d{1,2})?)\s?kg\s+([a-z]+)\s*$/i;

/**
 * Home search: exactly '<weight> kg <one condition word>', kilograms and dot decimals only, weight first.
 * The weight must sit in a colour zone (the engine decides: 3 to 36 kg). Anything else returns null.
 */
export function parseWeightConditionQuery(q: string): { weightKg: number; key: CardKey } | null {
  const m = WEIGHT_CONDITION.exec(q);
  if (!m) return null;
  const key = QUERY_WORDS[m[2].toLowerCase()];
  const weightKg = parseFloat(m[1]);
  if (!key || !(weightKg > 0)) return null;
  const z = zoneFor({ weightKg });
  return z && z.kind === 'zone' ? { weightKg, key } : null;
}
