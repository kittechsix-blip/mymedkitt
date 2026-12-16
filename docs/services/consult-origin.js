let onScreen = null;
let justLeft = null;
const copy = (o) => (o ? { slotId: o.slotId, treeId: o.treeId } : null);
export const consultOnScreen = () => copy(onScreen);
export const consultJustLeft = () => copy(justLeft);
export const setConsultOnScreen = (o) => { onScreen = copy(o); };
// Everything on screen that shows this consult's numbers (the bar, a calculator's boxes, every dose panel) is told when one changes, so
// no two of them can ever show, or dose from, different numbers for one patient. All are dropped when the screen is left.
const factsWatchers = new Set();
export const watchConsultFacts = (fn) => { factsWatchers.add(fn); };
export const unwatchConsultFacts = () => { factsWatchers.clear(); };
export const consultFactsChanged = () => { for (const fn of [...factsWatchers])
    fn(); };
export const setConsultJustLeft = (o) => { justLeft = copy(o); };
