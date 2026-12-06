// Formula as a formula: on MAP, Shock Index and ABI the reference line in the description
// ("MAP = (SBP + 2×DBP) / 3.") is drawn as a stacked fraction. Presentation only: the original
// slash stays in the DOM as a visually hidden span, so textContent (copy/paste, screen readers)
// is exactly the original string. Only exact matches qualify; anything else renders as today.

const FRACTION_CALCS = new Set(['map-calculator', 'shock-index', 'abi-il']);
const FORMULA = /(?:MAP = \(SBP \+ 2×DBP\) \/ 3|Shock Index = Heart Rate \/ Systolic Blood Pressure|ABI = ankle \/ brachial)(?=\.(?:\s|$))/;
const WORKED = /^(?:MAP|ABI) = [\d(][\d×+().\s/]+ = [\d.]+(?: mmHg)?$/;

function part(className: string, value: string): HTMLSpanElement {
  const el = document.createElement('span');
  el.className = className;
  el.textContent = value;
  return el;
}

/** Fill `desc` with `text`; draws the stacked fraction when the calculator and string qualify. Returns whether a fraction was made. */
export function renderDescription(desc: HTMLElement, calcId: string, text: string): boolean {
  desc.textContent = text;
  if (!FRACTION_CALCS.has(calcId)) return false;
  const match = FORMULA.exec(text);
  if (!match) return false;
  const [left, right] = match[0].split(' = ');
  const [top, bottom] = right.split(' / ');
  const fraction = document.createElement('span');
  fraction.className = 'calc-fraction';
  fraction.append(part('calc-fraction__top', top), part('calc-fraction__slash', ' / '), part('calc-fraction__bottom', bottom));
  const equation = document.createElement('span');
  equation.className = 'calc-equation';
  equation.append(part('calc-equation__left', left), part('calc-equation__symbol', ' = '), fraction, '.');
  desc.replaceChildren(text.slice(0, match.index), equation, text.slice(match.index + match[0].length + 1));
  return true;
}

/** Called after the result panel is rebuilt: compact the empty state, set the worked line in mono. */
export function markFormulaResult(display: HTMLElement, value: string): void {
  const has = !!display.parentElement?.querySelector(':scope > .calculator-description .calc-equation');
  display.classList.toggle('calculator-score-display--waiting', has && value === '--');
  if (!has) return;
  const first = display.querySelector<HTMLElement>('.calculator-result-risk > p:first-child');
  if (first && WORKED.test(first.textContent ?? '')) first.classList.add('calc-worked-line');
}
