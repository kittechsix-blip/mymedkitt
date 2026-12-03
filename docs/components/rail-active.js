export function isToolForCard(item, nodeId) {
    return item.action === 'jump' && !!nodeId && item.target === nodeId;
}
