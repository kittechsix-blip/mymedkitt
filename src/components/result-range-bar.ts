// Result drawn against its range: on Winter's formula and compensation rules 1-6, when the result prints exactly one
// "Expected range: a–b unit" line and exactly one "Actual/Measured …: v unit" line in the same unit, a bar draws the
// value against the range. Presentation only: the two source paragraphs stay in the DOM (visually hidden), the bar is aria-hidden.
// No arithmetic beyond the comparison of the printed value with the printed range.

const BAR_IDS = new Set(['winters-formula', 'comp-rule-1', 'comp-rule-2', 'comp-rule-3', 'comp-rule-4', 'comp-rule-5', 'comp-rule-6']);

const NUM = '(\\d+(?:\\.\\d+)?)';
const DASH = '\\s*[\\u2013\\u2014-]\\s*';
const RANGE_P = new RegExp('^(?:expected\\s+range|range)\\s*:\\s*' + NUM + DASH + NUM + '\\s*(\\S+)$', 'i');
const VALUE_P = new RegExp('^(?:actual|measured)\\b[^:]{0,30}:\\s*' + NUM + '\\s*(\\S+)$', 'i');

const clean = (s: string): string => String(s || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();

export type RangeRead =
  | { ok: true; lo: string; hi: string; v: string; unit: string; zone: 'below' | 'within' | 'above' }
  | { ok: false; reason: string };

/** Reads a printed range and a printed value (same unit) from the result paragraphs. Declines on anything unsure. */
export function readRange(paras: string[]): RangeRead {
  const P = (paras || []).map(clean).filter(Boolean);
  const rs = P.map(t => RANGE_P.exec(t)).filter((m): m is RegExpExecArray => !!m);
  const vs = P.map(t => VALUE_P.exec(t)).filter((m): m is RegExpExecArray => !!m);
  const rangeWords = P.filter(t => /\brange\b\s*:/i.test(t)).length;
  if (!rs.length && !vs.length) return { ok: false, reason: 'none' };
  if (rs.length !== 1 || rangeWords !== 1) return { ok: false, reason: 'range-ambiguous' };
  if (vs.length !== 1) return { ok: false, reason: vs.length ? 'value-ambiguous' : 'no-value' };
  const [, lo, hi, u1] = rs[0];
  const [, v, u2] = vs[0];
  if (u1 !== u2) return { ok: false, reason: 'unit-mismatch' };
  if (+lo > +hi) return { ok: false, reason: 'range-inverted' };
  const zone = +v < +lo ? 'below' : +v > +hi ? 'above' : 'within';
  return { ok: true, lo, hi, v, unit: u1, zone };
}

function span(cls: string, text: string): HTMLSpanElement {
  const s = document.createElement('span');
  s.className = cls;
  s.textContent = text;
  return s;
}

/** A zone: the word sits in an inner span so it can paint over the marker line. */
function zone(mod: string, text: string): HTMLSpanElement {
  const z = span(`calc-range-bar__zone calc-range-bar__zone--${mod}`, '');
  z.append(span('calc-range-bar__label', text));
  return z;
}

/** Draws the range bar above the result sentence on the seven range calculators. Display is rebuilt on every update. */
export function markRangeBar(display: HTMLElement, calcId: string): void {
  if (!BAR_IDS.has(calcId)) return;
  const risk = display.querySelector<HTMLElement>(':scope > .calculator-result-risk');
  if (!risk) return;
  const paras = Array.from(risk.querySelectorAll<HTMLElement>(':scope > p'));
  const r = readRange(paras.map(p => p.textContent ?? ''));
  if (!r.ok) return;
  for (const p of paras) {
    const t = clean(p.textContent ?? '');
    if (RANGE_P.test(t) || VALUE_P.test(t)) p.classList.add('calc-range-src');
  }
  const slot = span('calc-range-bar__slot', '');
  slot.append(span('calc-range-bar__pin', `${r.v} ${r.unit}`));
  const bar = document.createElement('div');
  bar.className = 'calc-range-bar';
  bar.dataset.zone = r.zone;
  bar.setAttribute('aria-hidden', 'true');
  bar.append(
    slot,
    zone('below', 'below'),
    zone('within', `${r.lo}–${r.hi} ${r.unit}`),
    zone('above', 'above'),
  );
  risk.before(bar);
}
