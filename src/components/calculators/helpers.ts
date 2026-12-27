// Screen helpers used by calculators in more than one file. The registry (CALCULATORS) stays in ../calculator.ts.


// Splits "1A / CONSCIOUSNESS" into code / separator / name spans; textContent stays identical to the input.
export function setFastTitle(el: HTMLElement, text: string): void {
  const m = /^(\S+) \/ (.+)$/.exec(text);
  if (!m) {
    el.textContent = text;
    return;
  }
  el.textContent = '';
  const parts: Array<[string, string]> = [['nihss-fast-code', m[1]], ['nihss-fast-sep', ' / '], ['nihss-fast-name', m[2]]];
  for (const [cls, t] of parts) {
    const span = document.createElement('span');
    span.className = cls;
    span.textContent = t;
    el.appendChild(span);
  }
}

// -------------------------------------------------------------------
// BurnKitt TBSA and Fluids — identical engine/UI, ported by sync-burn-tools.mjs.
// Existing calculator IDs are retained so consult links and other tools stay intact.
// Burn tools: dock the page's Back key and title into the tool's own plate (and, for fluids, the description into the fields frame).
// The page header stays in the DOM, hidden, so its subtitle and the app-header rule that keys off it keep working. Idempotent; no-op if anything is missing.
export function dockBurnChrome(form: HTMLElement, withNote = false): void {
  const tool = form.querySelector<HTMLElement>('.bk-tool');
  const page = form.parentElement;
  const header = page?.querySelector<HTMLElement>(':scope > .calculator-header');
  if (!tool || !page || !header || tool.hasAttribute('data-docked')) return;
  const back = header.querySelector<HTMLElement>('.calculator-plate-back');
  const title = header.querySelector<HTMLElement>('.calculator-title');
  const backSlot = tool.querySelector<HTMLElement>('[data-slot="back"]');
  const titleSlot = tool.querySelector<HTMLElement>('[data-slot="title"]');
  if (!back || !title || !backSlot || !titleSlot) return;
  backSlot.append(back);
  titleSlot.append(title);
  header.hidden = true;
  if (withNote) {
    const desc = page.querySelector<HTMLElement>(':scope > .calculator-description');
    const noteSlot = tool.querySelector<HTMLElement>('[data-slot="note"]');
    if (desc && noteSlot) noteSlot.append(desc);
  }
  tool.setAttribute('data-docked', '');
}
