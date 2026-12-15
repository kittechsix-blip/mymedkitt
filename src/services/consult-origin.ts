// Which consult a calculator or drug window belongs to. Two facts, kept in memory only (nothing is stored):
//  - on screen: a consult screen holds its open-consult slot right now (set by consult-flow when it binds the slot);
//  - just left: the consult screen that the last route change walked away from (set in leaveConsultScreen, null after any
//    other screen), so the route handler of a calculator can tell "opened from a consult" from "opened by link / Med-Calc".
export interface ConsultOrigin { slotId: string; treeId: string; }

let onScreen: ConsultOrigin | null = null;
let justLeft: ConsultOrigin | null = null;

const copy = (o: ConsultOrigin | null): ConsultOrigin | null => (o ? { slotId: o.slotId, treeId: o.treeId } : null);

export const consultOnScreen = (): ConsultOrigin | null => copy(onScreen);
export const consultJustLeft = (): ConsultOrigin | null => copy(justLeft);
export const setConsultOnScreen = (o: ConsultOrigin | null): void => { onScreen = copy(o); };
export const setConsultJustLeft = (o: ConsultOrigin | null): void => { justLeft = copy(o); };
