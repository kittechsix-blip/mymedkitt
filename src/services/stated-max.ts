// Reads a maximum that the text states for the per-kg dose that was tapped.
// A wrong maximum is worse than none (it under-doses, or hides an overdose), so only one tight shape is read:
//   <dose> [route and timing words] [( , ;] max <number> <unit>
// on the same line, with nothing else between them. Everything else returns no maximum, and the pop-up says so.

export type StatedMax =
  | { max: number; unread?: undefined; why: string }
  | { max?: undefined; unread: boolean; why: string };

const NUM = '(?:\\d{1,3}(?:,\\d{3})+|\\d+)(?:\\.\\d+)?';
const AMT = '(?:mcg|mg|g|units?|U|mEq|mL)';

/** Words that may sit between a dose and its maximum: route and timing of that same dose. Anything else declines. */
const ROUTE = '(?:IV|IM|IO|IN|PO|PR|SC|SQ|SL|ODT|NG|intranasal(?:ly)?|nebuli[sz]ed|oral(?:ly)?|rectal(?:ly)?)(?:\\s?\\/\\s?(?:IV|IM|IO|PO|PR|ODT|NG|IN))*';
const SPAN = '\\d+(?:\\.\\d+)?(?:\\s?[-\u2013]\\s?\\d+(?:\\.\\d+)?)?';
const TIME = '(?:seconds?|sec|minutes?|mins?|hours?|hrs?|h)';
const WORD = [
  ROUTE, 'or', 'push', 'slow(?:ly)?', 'bolus', 'load(?:ing)?(?: dose)?', 'once(?: daily| weekly)?', 'daily', 'twice weekly',
  'BID', 'TID', 'QID', 'PRN', `q\\s?${SPAN}\\s?${TIME}`, `every ${SPAN}\\s?${TIME}`, `over ${SPAN}\\s?${TIME}`,
  `(?:for|[x\u00d7]) ?${SPAN} days?`, '[x\u00d7] ?1(?: dose)?', '(?:as a )?single dose', 'per dose', 'on day 1',
].join('|');
const MAXWORD = '(?:do not exceed|not to exceed|max(?:imum)?\\.?|up to|cap(?:ped)?(?: at)?)';
const SHAPE = new RegExp(
  `^(?:[ \\t]+(?:${WORD})(?![A-Za-z0-9]))*[ \\t]*([(,;])?[ \\t]*` +
  `(?:(?:min(?:imum)?(?: dose)? ${NUM} ?${AMT}|split between (?:the |both )?(?:nares|nostrils))[,;] ?)?` +
  `${MAXWORD}(?: (?:of|dose|single dose|single|per dose))*[ \\t]*[:=]?[ \\t]*` +
  `(${NUM})[ \\t]?(${AMT})(?![A-Za-z0-9]|[ \\t]*\\/[ \\t]*(?!dose|injection)|[ \\t]*[-\u2013][ \\t]*\\d)` +
  '(?:[ \\t]*\\/[ \\t]*(?:dose|injection)| per dose| per injection| per bolus| single dose| each(?: dose)?| total,? split between (?:the |both )?(?:nares|nostrils))?', 'i');

/** Inside the maximum's own brackets only these may follow it: a daily or total limit, a dose count, a rate, a repeat. */
const LIMIT_TAIL =
  `(?:[ \\t]*[,;][ \\t]*(?:and )?(?:(?:max(?:imum)?|total)[ :]*)?(?:${NUM}[ \\t]?${AMT}(?:[ \\t]*\\/[ \\t]*(?:day|24[ \\t]?h(?:ours?|rs?)?|course)| per day| daily| total| cumulative| in 24[ \\t]?h(?:ours?|rs?)?)` +
  `|\\d+ doses(?: total)?|rate (?:\u2264|<=?) ?${NUM} ?${AMT}\\/min|may repeat(?: once)?(?: (?:in|after) ${SPAN} ?${TIME})?))*`;
const BRACKET_END = new RegExp(`^${LIMIT_TAIL}[ \\t]*\\)`, 'i');
/** With no brackets the figure must end there; what follows a comma or dash must not qualify it. */
const QUALIFIES = '(?![ \\t]*(?:(?:or|and|for|in|unless|except|but|adults?|child(?:ren)?|peds|some)\\b|<|>|\u2264|\u2265|\\d))';
const BARE_END = new RegExp(
  `^(?:[ \\t]*\\[\\d+(?:, ?\\d+)*\\])*(?:[ \\t]*$|[ \\t]*\\)|\\.(?!\\d)|[ \\t]*\\||[ \\t]*\\(usual\\b|(?:[;,]|[ \\t]+[\u2014\u2013])${QUALIFIES})`, 'i');
/** After the closing bracket: words that turn the figure into a daily or total one. */
const NOT_SINGLE_AFTER = /^[ \t]*(?:\/|per day|a day|daily|total|cumulative|in 24|divided)/i;

/** A maximum is written somewhere on the line (shown to the clinician when none was applied). */
const MENTIONS_MAX = /\b(?:max(?:imum|imal)?|not to exceed|do not exceed|up to|cap(?:ped)?|ceiling)\b/i;

/** The words as drawn: links as their label, bold markers gone. `at` is the raw offset carried across. */
export function plainLine(raw: string, at = 0): { text: string; at: number } {
  let text = '';
  let mapped = -1;
  let i = 0;
  const mark = /\[([^\]]*)\]\([^)]*\)|\*\*/g;
  let m: RegExpExecArray | null;
  const take = (from: number, to: number, shownFrom: number): void => {
    if (mapped < 0 && at < to) mapped = text.length + Math.max(0, at - shownFrom);
    text += raw.slice(from, to);
  };
  while ((m = mark.exec(raw))) {
    take(i, m.index, i);
    if (m[1] !== undefined) take(m.index + 1, m.index + 1 + m[1].length, m.index + 1);
    i = m.index + m[0].length;
  }
  take(i, raw.length, i);
  return { text, at: mapped < 0 ? text.length : mapped };
}

const sameUnit = (u: string): string => (/^(u|units?)$/i.test(u) ? 'units' : u.toLowerCase());
const MASS: Record<string, number> = { mcg: 1, mg: 1000, g: 1_000_000 };

function convert(value: number, from: string, to: string): number | null {
  const a = sameUnit(from);
  const b = sameUnit(to);
  if (a === b) return value;
  return MASS[a] && MASS[b] ? (value * MASS[a]) / MASS[b] : null;
}

/** The dose token at the start of `rest` (same shape as the renderer's WEIGHT_DOSE_SOURCE). */
const DOSE = /^(\d+\.?\d*(?:\s*[-\u2013]\s*\d+\.?\d*)?)\s*(mg|mcg|units?|U|mL|mEq|g)\/kg(?:\/(day|hr?|min|dose))?/;

/** `raw` is the whole source line; `at` is where the tapped dose's number starts in it. */
export function statedMax(raw: string, at: number): StatedMax {
  const line = plainLine(raw, at);
  const T = line.text;
  const rest = T.slice(line.at);
  const unread = MENTIONS_MAX.test(T);
  const no = (why: string): StatedMax => ({ unread, why: unread ? why : 'no maximum written on the line' });

  const dose = DOSE.exec(rest);
  if (!dose) return no('dose not found on the line');
  const [token, , unit, per] = dose;
  if (per && per !== 'dose') return no(`the dose is a per-${per} figure`);

  // The sentence, clause or table cell the dose sits in.
  const before = T.slice(0, line.at).split(/\.\s+(?=[A-Z(])|[;|]/).pop() ?? '';
  // brackets already closed belong to an earlier dose
  const own = before.replace(/\([^()]*\)/g, '()');
  if (/\b(?:total|cumulative|daily|per day|a day|divided)\b|\/day|\/24|\u00f7/i.test(own)) return no('the dose reads as a daily or total figure');
  // "A + B (max)" may be a maximum for the pair, unless A already carried its own
  if (/(?<!\(\)[ \t]*)\+[^,()]{0,30}$/.test(own)) return no('the dose is one part of a combination');

  const after = rest.slice(token.length);
  const m = SHAPE.exec(after);
  if (!m) return no('the maximum is not written directly after this dose');
  const [shape, opener, num, maxUnit] = m;
  const tail = after.slice(shape.length);
  if (opener === '(') {
    const end = BRACKET_END.exec(tail);
    if (!end) return no('the maximum carries a condition');
    if (NOT_SINGLE_AFTER.test(tail.slice(end[0].length))) return no('the maximum is a daily or total figure');
  } else if (!BARE_END.test(tail)) return no('the maximum carries a condition');
  if (/\bdivided\b|\u00f7/i.test(tail.split(/\.\s|\||\bthen\b/)[0])) return no('the amount is divided into several doses');

  const max = convert(Number(num.replace(/,/g, '')), maxUnit, unit);
  if (max === null) return no('the maximum is in a different unit');
  const perKg = parseFloat(token);
  // A maximum reached below 3 kg or only above 250 kg is more likely a misread than a maximum.
  if (!(max >= perKg * 3 && max <= perKg * 250)) return no('the maximum does not fit this dose');
  return { max, why: 'stated directly after this dose' };
}
