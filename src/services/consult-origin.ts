// Which consult a calculator or drug window belongs to. Two facts, kept in memory only (nothing is stored):
//  - on screen: a consult screen holds its open-consult slot right now (set by consult-flow when it binds the slot), or a calculator
//    opened from that consult is showing (set by renderCalculator), so a drug window over either one belongs to that consult;
//  - just left: the consult screen that the last route change walked away from (set in leaveConsultScreen, null after any
//    other screen), so the route handler of a calculator can tell "opened from a consult" from "opened by link / Med-Calc".
export interface ConsultOrigin { slotId: string; treeId: string; }

let onScreen: ConsultOrigin | null = null;
let justLeft: ConsultOrigin | null = null;

const copy = (o: ConsultOrigin | null): ConsultOrigin | null => (o ? { slotId: o.slotId, treeId: o.treeId } : null);

export const consultOnScreen = (): ConsultOrigin | null => copy(onScreen);
export const consultJustLeft = (): ConsultOrigin | null => copy(justLeft);
export const setConsultOnScreen = (o: ConsultOrigin | null): void => { onScreen = copy(o); };

// Everything on screen that shows this consult's numbers (the bar, a calculator's boxes, every dose panel) is told when one changes, so
// no two of them can ever show, or dose from, different numbers for one patient. All are dropped when the screen is left.
const factsWatchers = new Set<() => void>();
export const watchConsultFacts = (fn: () => void): void => { factsWatchers.add(fn); };
export const unwatchConsultFacts = (): void => { factsWatchers.clear(); };
export const consultFactsChanged = (): void => { for (const fn of [...factsWatchers]) fn(); };

export const setConsultJustLeft = (o: ConsultOrigin | null): void => { justLeft = copy(o); };
