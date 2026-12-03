export function isToolForCard(item, nodeId) {
    return item.action === 'jump' && !!nodeId && item.target === nodeId;
}
/** What a tool page is, as one comparable string: 'info:<page>', 'calculator:<id>', 'infographic'. */
export function toolPageKey(item) {
    if (item.action === 'overlay' && item.target)
        return `info:${item.target}`;
    if (item.action === 'calculator' && item.target)
        return `calculator:${item.target}`;
    if (item.action === 'infographic' && item.target)
        return 'infographic';
    return null;
}
/** The calculator id in a location hash ('#/calculator/<id>?q=..'), or null. */
export function calculatorIdFromHash(hash) {
    const m = /^#\/calculator\/([^?]+)/.exec(hash);
    return m ? decodeURIComponent(m[1]) : null;
}
/** The page that is open over the consult now. The topmost wins: reference page, then infographic, then calculator. */
export function currentToolPage(infoId, infographicOpen, hash) {
    if (infoId)
        return `info:${infoId}`;
    if (infographicOpen)
        return 'infographic';
    const calc = calculatorIdFromHash(hash);
    return calc ? `calculator:${calc}` : null;
}
