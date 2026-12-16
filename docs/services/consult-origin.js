let onScreen = null;
let justLeft = null;
const copy = (o) => (o ? { slotId: o.slotId, treeId: o.treeId } : null);
export const consultOnScreen = () => copy(onScreen);
export const consultJustLeft = () => copy(justLeft);
export const setConsultOnScreen = (o) => { onScreen = copy(o); };
// The calculator on screen that shows this consult's numbers: told when a drug window over it changes one, so it never says
// "From this consult" under a number the consult no longer holds. Set by renderCalculator, dropped when the screen is left.
let factsWatcher = null;
export const watchConsultFacts = (fn) => { factsWatcher = fn; };
export const consultFactsChanged = () => { factsWatcher?.(); };
export const setConsultJustLeft = (o) => { justLeft = copy(o); };
