let onScreen = null;
let justLeft = null;
const copy = (o) => (o ? { slotId: o.slotId, treeId: o.treeId } : null);
export const consultOnScreen = () => copy(onScreen);
export const consultJustLeft = () => copy(justLeft);
export const setConsultOnScreen = (o) => { onScreen = copy(o); };
export const setConsultJustLeft = (o) => { justLeft = copy(o); };
