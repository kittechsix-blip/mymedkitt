// An edited number box that belongs to a consult, not yet saved. The consult's number is never saved per keystroke ("8" on the way to
// "80" is not a weight), so something must say the entry is finished. The browser's change event is not enough: iOS Safari may never
// fire it when the screen is left with the keyboard up, and the consult would keep the old number. So an entry is finished at the first of:
// change, a tap anywhere else, a drug window closing, the consult or calculator screen being left (consult-flow leaveConsultScreen),
// the page being left.
// Each edit is saved once: after that the box no longer holds an unsaved entry and can never write again until it is edited again.
const unsaved = new Map<HTMLInputElement, () => void>();
let wired = false;

function finish(input: HTMLInputElement): void {
  const save = unsaved.get(input);
  if (!save) return;
  unsaved.delete(input); // first: a save can never run twice, nor be re-entered
  // Text the browser cannot read as a number ("80e") reads back as '': that is not an emptied box, so the stored number stays.
  if (input.validity?.badInput) return;
  save();
}

/** This box holds an edit that is not saved yet: nothing else may change it. */
export const isUnsaved = (input: HTMLInputElement): boolean => unsaved.has(input);

/** Save every edited box now. `except` is the box being tapped: it is still being edited. */
export function finishEntries(except?: EventTarget | null): void {
  for (const input of [...unsaved.keys()]) if (input !== except) finish(input);
}

/** `save` runs once per finished edit of this box, and reads the box itself. */
export function watchEntry(input: HTMLInputElement, save: () => void): void {
  if (!wired) {
    wired = true;
    document.addEventListener('click', (e) => finishEntries(e.target), true); // before the tapped control acts: it sees the new number
    window.addEventListener('pagehide', () => finishEntries());
  }
  input.addEventListener('input', () => { unsaved.set(input, save); });
  input.addEventListener('change', () => finish(input));
}
