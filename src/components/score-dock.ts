// Criteria first, score docked: on a phone, a yes/no or pick-one score puts its questions first and docks one button
// at the bottom that mirrors the app's own result (figure, class label, risk label) and scrolls to the full result.
// Presentation only: the order comes from CSS; this module reads the result nodes' text and recomputes nothing.

export interface DockCalcLike {
  customRender?: unknown;
  image?: unknown;
  /** A long result (three paragraphs) that must never pin to the top of a wide screen: questions first and the dock at every width. */
  dockAlways?: boolean;
  fields: { type: string }[];
}

export function criteriaFirstEligible(calc: DockCalcLike, opts: { fastStroke: boolean; sticky: boolean }): boolean {
  if (calc.customRender || opts.fastStroke || (opts.sticky && !calc.dockAlways) || calc.image) return false;
  if (calc.fields.length < 2) return false;
  return calc.fields.every((f) => f.type === 'toggle' || f.type === 'select');
}

const txt = (e: Element | null): string => (e ? (e.textContent ?? '').replace(/\s+/g, ' ').trim() : '');

function mk(tag: string, cls: string, text?: string): HTMLElement {
  const e = document.createElement(tag);
  e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

export function mountScoreDock(container: HTMLElement, disp: HTMLElement): { sync(): void } {
  const bar = document.createElement('button');
  bar.type = 'button';
  bar.className = 'calculator-score-dock';
  const num = mk('span', 'calculator-score-dock__num');
  const lines = mk('span', 'calculator-score-dock__lines');
  const lab = mk('span', 'calculator-score-dock__lab');
  const risk = mk('span', 'calculator-score-dock__risk');
  const wait = mk('span', 'calculator-score-dock__wait', 'Nothing answered yet');
  lines.append(lab, risk, wait);
  const go = mk('span', 'calculator-score-dock__go');
  const chev = mk('span', 'calculator-score-dock__chev');
  chev.setAttribute('aria-hidden', 'true');
  go.append(mk('span', 'calculator-score-dock__go-t', 'Full result'), chev);
  bar.append(num, lines, go);

  const sync = (): void => {
    const n = disp.querySelector(':scope > .calculator-score-number');
    const badge = disp.querySelector(':scope > .calculator-risk-badge');
    const l = badge ? txt(badge.querySelector('.calculator-risk-class')) : txt(disp.querySelector(':scope > .calculator-result-label'));
    const r = badge ? txt(badge.querySelector('.calculator-risk-level')) : '';
    const figure = txt(n);
    num.textContent = figure;
    num.classList.toggle('calculator-score-dock__num--long', figure.length > 6);
    // a figure that is not a number (a code such as MS_DIT, a word such as LOW) is never shown as a numeral: the dock carries the app's own labels
    const isNum = /^[<>~\u2264\u2265]?\s?[-\u2212]?\d/.test(figure);
    num.toggleAttribute('data-word', !isNum);
    bar.toggleAttribute('data-only', !isNum && !l && !r); // nothing else to show: the figure itself, small, as the label line
    lab.textContent = l;
    risk.textContent = r;
    lab.hidden = !l;
    risk.hidden = !r;
    const touched = disp.dataset.touched === '1';
    bar.toggleAttribute('data-touched', touched);
    if (disp.dataset.tone) bar.dataset.tone = disp.dataset.tone;
    else delete bar.dataset.tone;
    wait.hidden = touched;
    // a band that is neither green nor red keeps the colour the app set on its label (amber, umber...)
    const acc = (badge instanceof HTMLElement && (badge.style.color || badge.style.borderColor))
      || (disp.querySelector(':scope > .calculator-result-label') as HTMLElement | null)?.style.color || '';
    if (acc) bar.style.setProperty('--acc', acc);
    else bar.style.removeProperty('--acc');
    bar.setAttribute('aria-label', touched ? `Full result: ${figure}, ${l}${r ? ', ' + r : ''}` : 'Full result: nothing answered yet');
  };
  sync();

  bar.addEventListener('click', () => {
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    disp.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });

  // chevron: which way the full result lies
  if (typeof IntersectionObserver === 'function') {
    const io = new IntersectionObserver(([e]) => {
      if (!bar.isConnected) { io.disconnect(); return; }
      const rb = e.rootBounds;
      const t = e.boundingClientRect;
      bar.dataset.dir = e.isIntersecting ? 'here' : (rb && t.bottom <= rb.top ? 'up' : 'down');
    }, { root: container, threshold: [0, 0.01, 0.5] });
    io.observe(disp);
  }

  container.appendChild(bar);
  return { sync };
}
