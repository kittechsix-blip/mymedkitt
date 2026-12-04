// myMedKitt — Section rail model (pure, no DOM).
// One slot per distinct section (module >= 1) of a consult, sorted by number.
// A slot is 'done' only if an answered card of that section is on the path; never derived from the number alone.
/** Returns null when the current node's section has no slot (module 0 / missing / unknown node). */
export function buildSectionRail(nodes, moduleLabels, currentNodeId, answeredNodeIds) {
    const modOf = new Map();
    const mods = new Set();
    for (const node of nodes) {
        if (typeof node.module === 'number') {
            modOf.set(node.id, node.module);
            if (node.module >= 1)
                mods.add(node.module);
        }
    }
    const nowMod = modOf.get(currentNodeId);
    if (nowMod === undefined || !mods.has(nowMod))
        return null;
    const done = new Set();
    for (const id of answeredNodeIds) {
        const m = modOf.get(id);
        if (m !== undefined && m >= 1)
            done.add(m);
    }
    const slots = [...mods].sort((a, b) => a - b).map((mod) => ({
        mod,
        label: moduleLabels[mod - 1] ?? '',
        state: mod === nowMod ? 'now' : done.has(mod) ? 'done' : 'todo',
    }));
    return { slots };
}
