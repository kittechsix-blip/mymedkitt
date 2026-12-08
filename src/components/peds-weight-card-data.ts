// Pediatric weight card: the data side (pure, no DOM, no import of calculator.ts).
// A weight gives the whole card for one clinical condition. NOTHING CLINICAL IS TYPED HERE: every name, dose,
// mL, route, rule, max and note is read at runtime from the app's two existing sources:
//   1. the Colour Zone Tape engine (pedi-resus-engine.ts: resolvePatient, buildTabs, headerLine, PEDI_TAB_LABELS, PEDI_STOCK);
//   2. the Pediatric Dose Calculator ('peds-dose'), through the definition the caller passes in (its own computeResult).
// peds-dose keeps its drug table private inside computeResult, so rule, route, note and CAPPED are read from the
// description it returns by a strict parser that fails closed: an option that does not parse THROWS and is never drawn.
// Where the two sources disagree about the same drug, both rows are left out and the card says which (findConflicts).
import {
  PEDI_STOCK, PEDI_TABS, PEDI_TAB_LABELS, PEDI_ZONES, buildTabs, headerLine, resolvePatient, zoneFor,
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
  /** zone tape rows: the tab the row came from */
  tab?: PediTab;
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
  /** zone tape rows: the dose calculator's own note for the same item, shown attributed under this row */
  peerNotes?: { from: string; text: string }[];
}

export interface EquipmentPlate { id: string; name: string; value: string; basis: string; note?: string }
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
    id: 'zt:' + r.id, source: 'zone-tape', kind: r.kind, name: r.name, condition: PEDI_TAB_LABELS[r.tab], tab: r.tab,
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

// ---------------------------------------------------------------- pairing and conflicts (computed every time from the live rows)

/**
 * Which zone tape tabs a peds-dose group may be paired with (names only, no clinical values). A group that is not listed
 * here is never paired: a Sedation/Analgesia row is a different indication from an RSI row, so it can neither knock out
 * nor be knocked out by one.
 */
export const PAIR_SCOPE: Record<string, PediTab[]> = { Resuscitation: ['arrest', 'shock', 'other'], Seizures: ['seizure'], Other: ['other'] };

/**
 * Pairs the first-word match cannot find. NAMES (row ids) ONLY: it holds no dose, route, unit rule or note.
 * 'unit' lists a unit spelling the two sources write differently for the same thing.
 */
export const PAIR_TABLE: { peds: string; zt: string[]; unit?: [string, string] }[] = [
  { peds: 'pd:7', zt: ['zt:bolus'] },
  { peds: 'pd:8', zt: ['zt:prbc'] },
  { peds: 'pd:15', zt: ['zt:fosphenytoin'], unit: ['PE', 'mg PE'] },
];

const ROUTE_TOKENS = ['IV', 'IO', 'IM', 'IN', 'PR', 'PO', 'ETT', 'ODT'];
const routeSet = (s: string | undefined): Set<string> => new Set(String(s ?? '').toUpperCase().split(/[^A-Z]+/).filter((t) => ROUTE_TOKENS.includes(t)));
const firstWord = (s: string): string => (s.toLowerCase().match(/[a-z]+/) ?? [''])[0];
// a per-kg amount: '10-20 mL/kg', '20 mg PE/kg'. A rate ('/kg/min', '/kg/hr') is not a dose and is never paired.
const PER_KG = /(\d+(?:\.\d+)?)(?:-(\d+(?:\.\d+)?))? ([A-Za-z]+(?: PE)?)\/kg(?!\/)/g;
const MAX_OF = /max (\d+(?:\.\d+)?) ([A-Za-z]+(?: PE)?)/;

interface Seg { lo: number; hi: number; unit: string; max?: { v: number; unit: string } }
/** The zone tape's own rule text, split into per-kg segments, each with its OWN max (the max that follows it). */
function segments(rule: string): Seg[] {
  const ms = [...rule.matchAll(PER_KG)];
  return ms.map((m, i) => {
    const tail = rule.slice((m.index ?? 0) + m[0].length, i + 1 < ms.length ? ms[i + 1].index : undefined);
    const mx = MAX_OF.exec(tail);
    return { lo: parseFloat(m[1]), hi: parseFloat(m[2] ?? m[1]), unit: m[3], ...(mx ? { max: { v: parseFloat(mx[1]), unit: mx[2] } } : {}) };
  });
}
const decimals = (s: string): number => (s.split('.')[1] ?? '').length;
/** Same number once rounded: within one step of the more coarsely printed of the two (a .5 tie rounds either way) AND within 15%, so 0.06 and 0.1 are never the same dose. */
const near = (a: string, b: string): boolean => {
  const d = Math.abs(parseFloat(a) - parseFloat(b));
  const step = Math.pow(10, -Math.min(decimals(a), decimals(b)));
  return d <= step + 1e-9 && d <= 0.15 * Math.max(parseFloat(a), parseFloat(b)) + 1e-9;
};
const lte = (a: string, b: string): boolean => parseFloat(a) <= parseFloat(b) || near(a, b);
const unitsMatch = (a: string, b: string, alias?: [string, string]): boolean =>
  a === b || (!!alias && ((a === alias[0] && b === alias[1]) || (a === alias[1] && b === alias[0])));

/** Which of E's own per-kg segments hold P's per-kg amount (unit-matched)? Independent of weight. */
function matchSegments(P: CardRow, E: CardRow, alias?: [string, string]): number[] {
  const pr = /^(\d+(?:\.\d+)?) ([A-Za-z]+(?: PE)?)\/kg/.exec(P.rule);
  if (!pr) return [];
  const k = parseFloat(pr[1]);
  const out: number[] = [];
  segments(E.rule).forEach((g, i) => { if (unitsMatch(g.unit, pr[2], alias) && k >= g.lo - 1e-9 && k <= g.hi + 1e-9) out.push(i); });
  return out;
}
/** Do the two sources print the same dose at THIS weight (caps and minimums included)? Compared with the line of P's own segment. */
function doseMatches(P: CardRow, E: CardRow, segIdx: number[], alias?: [string, string]): boolean {
  const pm = /^(\d+(?:\.\d+)?) (.+)$/.exec(P.lines[0]?.dose ?? '');
  if (!pm) return false;
  // a minimum the calculator states in its own Note ("Min dose 0.1 mg") is part of what the clinician reads at this weight
  const mn = /\bmin(?:imum)?(?: dose)? (\d+(?:\.\d+)?) ([A-Za-z]+)\b/i.exec(P.note ?? '');
  const minApplies = !!mn && mn[2] === pm[2] && parseFloat(mn[1]) > parseFloat(pm[1]);
  const pv = minApplies && mn ? [pm[0], mn[1], pm[2]] : pm;
  const lines = E.lines.length === segments(E.rule).length ? segIdx.map((i) => E.lines[i]) : E.lines;
  return lines.some((l) => {
    const m = /^(\d+(?:\.\d+)?)(?:-(\d+(?:\.\d+)?))? (.+)$/.exec(l.dose);
    if (!m || !unitsMatch(m[3], pv[2], alias)) return false;
    const lo = m[1]; const hi = m[2] ?? m[1];
    // a capped dose must be the zone tape's own top end (same cap); an uncapped one must lie inside its range
    // a stated minimum is an exact figure, not a rounded one: it must equal what the tape prints
    if (minApplies) return Math.abs(parseFloat(lo) - parseFloat(pv[1])) <= 1e-9 && Math.abs(parseFloat(hi) - parseFloat(pv[1])) <= 1e-9;
    return P.capLine ? near(hi, pv[1]) : lte(lo, pv[1]) && lte(pv[1], hi);
  });
}

export interface PairReport {
  pedsId: string; pedsName: string; zoneTapeIds: string[]; how: 'table' | 'scope';
  /** agree: both sources say the same thing here; differ: left out and named */
  verdict: 'agree' | 'differ'; why?: 'per-kg rule' | 'dose at this weight';
}

/**
 * Pair every peds-dose row with its zone tape counterpart(s) and judge each pair on what the clinician would read:
 * the per-kg rule (P's amount inside E's own segment) and, when `atWeight` is true, the computed dose at the typed weight.
 * Pairs that differ are dropped on both sides and named. Rows with no counterpart are `unpaired` (the card draws them).
 */
export function findConflicts(peds: CardRow[], zt: CardRow[], atWeight = true): {
  dropPeds: Set<string>; dropZt: Set<string>; leftOut: LeftOut[]; agreed: { pedsId: string; zoneTapeIds: string[] }[]; unpaired: string[]; pairs: PairReport[];
} {
  const dropPeds = new Set<string>(); const dropZt = new Set<string>(); const leftOut: LeftOut[] = [];
  const agreed: { pedsId: string; zoneTapeIds: string[] }[] = []; const unpaired: string[] = []; const pairs: PairReport[] = [];
  for (const P of peds) {
    const entry = PAIR_TABLE.find((t) => t.peds === P.id);
    const pr = /^(\d+(?:\.\d+)?) ([A-Za-z]+(?: PE)?)\/kg/.exec(P.rule);
    let cands: CardRow[]; let how: 'table' | 'scope';
    if (entry) { cands = zt.filter((E) => entry.zt.includes(E.id)); how = 'table'; }
    else {
      const scope = PAIR_SCOPE[P.condition];
      how = 'scope';
      cands = !scope || !pr ? [] : zt.filter((E) => E.kind === 'drug' && E.tab !== undefined && scope.includes(E.tab)
        && firstWord(E.name) === firstWord(P.name) && [...routeSet(P.route)].some((t) => routeSet(E.route).has(t))
        && segments(E.rule).some((g) => g.unit === pr[2]));
    }
    if (!cands.length) { unpaired.push(P.id); continue; }
    const alias = entry?.unit;
    const rule = cands.filter((E) => matchSegments(P, E, alias).length > 0);
    const good = rule.filter((E) => !atWeight || doseMatches(P, E, matchSegments(P, E, alias), alias));
    if (good.length) {
      agreed.push({ pedsId: P.id, zoneTapeIds: good.map((E) => E.id) });
      pairs.push({ pedsId: P.id, pedsName: P.name, zoneTapeIds: good.map((E) => E.id), how, verdict: 'agree' });
      continue;
    }
    dropPeds.add(P.id);
    for (const E of cands) dropZt.add(E.id);
    leftOut.push({ pedsName: P.name, pedsRule: P.rule + (P.max ? ', max ' + P.max : ''), zoneTapeNames: cands.map((E) => `${E.name} ${E.route ?? ''}`.trim()) });
    pairs.push({ pedsId: P.id, pedsName: P.name, zoneTapeIds: cands.map((E) => E.id), how, verdict: 'differ', why: rule.length ? 'dose at this weight' : 'per-kg rule' });
  }
  return { dropPeds, dropZt, leftOut, agreed, unpaired, pairs };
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

const toPlate = (r: CardRow): EquipmentPlate => ({ id: r.id, name: r.name, value: r.lines.map((l) => l.dose).join(' '), basis: r.rule, ...(r.note ? { note: r.note } : {}) });
export const plateOf = toPlate;
const byName = (a: CardRow, b: CardRow): number =>
  a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }) || (a.indication ?? a.condition).localeCompare(b.indication ?? b.condition);

export function buildCardModel(w: number, def: PedsDoseDef): CardModel | null {
  const p = resolvePatient({ weightKg: w });
  if (!p) return null;
  const tabs = buildTabs(p);
  const ztByTab = zoneTapeRows(p, tabs);
  const allZt = PEDI_TABS.flatMap((t) => ztByTab[t]);
  const peds = pedsDoseRows(def, w);
  // Where the zone tape returns no drug rows (under 3 kg) read ITS per-kg rules from the first zone, so a drug whose two
  // sources disagree on the rule stays left out and named instead of reappearing because one source went silent.
  const silent = !allZt.some((r) => r.kind === 'drug');
  const refPatient = silent ? resolvePatient({ weightKg: PEDI_ZONES[0].midpoint }) : null;
  const refZt = refPatient ? PEDI_TABS.flatMap((t) => zoneTapeRows(refPatient)[t]) : allZt;
  const { dropPeds, dropZt, leftOut, agreed, unpaired } = findConflicts(peds, refZt, !silent);
  const unpairedSet = new Set(unpaired);

  // an agreeing pair keeps the zone tape row; the dose calculator's own note is shown under it, attributed (never silently lost)
  const peerNotes = new Map<string, { from: string; text: string }[]>();
  for (const a of agreed) {
    const P = peds.find((r) => r.id === a.pedsId) as CardRow;
    if (!P.note) continue;
    for (const id of a.zoneTapeIds) {
      const list = peerNotes.get(id) ?? [];
      if (!list.some((n) => n.text === P.note)) list.push({ from: def.title, text: P.note });
      peerNotes.set(id, list);
    }
  }
  const ztRow = (r: CardRow): CardRow => {
    const pn = peerNotes.get(r.id)?.filter((n) => n.text !== r.note);
    return pn && pn.length ? { ...r, peerNotes: pn } : r;
  };
  const zt = (t: PediTab): CardRow[] => ztByTab[t].filter((r) => !dropZt.has(r.id)).map(ztRow);
  // peds-dose rows with no zone tape counterpart are drawn (the Resuscitation/Seizures groups the zone tape covers are not drawn when it answers)
  const extras = peds.filter((r) => unpairedSet.has(r.id) && !dropPeds.has(r.id));
  const extrasIn = (g: string): CardRow[] => extras.filter((r) => r.condition === g);
  const note = def.thresholdNote;
  const sec = (s: Partial<CardSection>): CardSection => ({ plates: [], rows: [], notes: [], ...s });

  const sections = {} as Record<CardKey, CardSection>;
  sections.az = sec({ rows: [...PEDI_TABS.flatMap(zt), ...extras].sort(byName) });
  sections.airway = sec({ plates: zt('airway').map(toPlate), notes: tabs.airway.notes });
  sections.rsi = sec({ plateTitle: PEDI_TAB_LABELS.airway, plates: zt('airway').map(toPlate), rowTitle: PEDI_TAB_LABELS.rsi, rows: zt('rsi'), notes: [...tabs.rsi.notes, ...tabs.airway.notes] });
  sections.tubes = sec({ plates: zt('tubes').map(toPlate), notes: tabs.tubes.notes });
  sections.seizure = sec({ rows: [...zt('seizure'), ...extrasIn('Seizures')], notes: tabs.seizure.notes });
  for (const k of ['arrest', 'shock'] as const) sections[k] = sec({ rows: zt(k), notes: tabs[k].notes });
  for (const k of ['abx', 'sed', 'resp'] as const) sections[k] = sec({ rows: extrasIn(GROUP_HEADINGS[k] as string), notes: [note] });
  sections.other = sec({ rows: [...zt('other'), ...extrasIn('Other')], notes: [...tabs.other.notes, note] });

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
  const word = m[2].toLowerCase();
  const key = Object.prototype.hasOwnProperty.call(QUERY_WORDS, word) ? QUERY_WORDS[word] : undefined;
  const weightKg = parseFloat(m[1]);
  if (!key || !(weightKg > 0)) return null;
  const z = zoneFor({ weightKg });
  return z && z.kind === 'zone' ? { weightKg, key } : null;
}
