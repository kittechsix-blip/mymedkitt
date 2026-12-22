// myMedKitt — Contextual Toolbar
// Per-consult bottom bar replacing the global tab bar when inside a consult.
// Configurable tools per consult + ••• overflow → full-screen Decision Map.
import { getToolbarConfig } from '../data/toolbar-configs.js';
import { router } from '../services/router.js';
import { showInfoModal } from './info-page.js';
import { showDrugModal } from './drug-store.js';
import { FLAGS } from '../data/feature-flags.js';
import { logTelemetry } from '../services/kittmd-analytics.js';
import { createIcon, resolveToolIcon } from './tool-icons.js';
import { isToolForCard, toolPageKey, currentToolPage } from './rail-active.js';
import { brandInfographicDoc } from './infographic-brand.js';
let toolbarEl = null;
let railObserver = null;
let decisionMapEl = null;
let toolsSheetEl = null;
let infographicEl = null;
/** The reference page open over the consult (set by info-page's open/close events), or null. */
let openInfoId = null;
/** The consult id whose infographic is open, or null. */
let openInfographicTarget = null;
/** The key last lit for a tool page, so the rail only scrolls when the lit key changes. */
let lastLitPage = null;
/** Rail items that live in the Tools drawer: a page opened from there lights the Tools key. */
let drawerPageKeys = new Set();
/** How many items render inline before overflowing into the Tools drawer (when opted in). */
const TOOLBAR_VISIBLE_CAP = 5;
/** Check if a consult toolbar is currently active */
export function hasContextualToolbar() {
    return toolbarEl !== null;
}
/** Remove the contextual toolbar from the DOM */
export function removeContextualToolbar() {
    toolbarEl?.remove();
    toolbarEl = null;
    railObserver?.disconnect();
    railObserver = null;
    document.documentElement.style.removeProperty('--rail-h');
    drawerPageKeys = new Set();
    closeDecisionMap();
    closeToolsSheet();
    closeInfographic();
}
/** Narrowest a key may be, px. */
const KEY_MIN = 48;
/** Widest a key grows when they all fit, px. */
const KEY_MAX = 78;
/**
 * Size the keys so none is ever cut off. All fit: share the width. Otherwise a whole number of
 * equal keys fills the strip, swipes snap key to key, and More stays in the last place.
 */
function fitRail(toolbar, strip, cue, more) {
    const keys = [...Array.from(strip.children), more];
    const style = getComputedStyle(toolbar);
    const avail = toolbar.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const gap = parseFloat(style.columnGap) || 0;
    if (!(avail > 0))
        return;
    // the narrowest width at which no word of any label is broken
    for (const k of keys)
        k.style.width = 'min-content';
    const need = Math.ceil(Math.max(KEY_MIN, ...keys.map(k => {
        // ...and no label runs past two lines
        const label = k.lastElementChild;
        const twoLines = 2 * parseFloat(getComputedStyle(label).lineHeight) + 1;
        let w = Math.ceil(Math.max(KEY_MIN, k.getBoundingClientRect().width));
        k.style.width = `${w}px`;
        while (label.getBoundingClientRect().height > twoLines && w < avail / 2)
            k.style.width = `${w += 4}px`;
        return w;
    })));
    const n = keys.length;
    const fits = n * need + (n - 1) * gap <= avail;
    cue.hidden = fits;
    const CUE = 10;
    const shown = fits ? n : Math.max(2, Math.floor((avail - CUE - gap) / (need + gap)));
    const width = fits
        ? Math.min(Math.max(KEY_MAX, need), (avail - (n - 1) * gap) / n)
        : (avail - CUE - shown * gap) / shown;
    for (const k of keys)
        k.style.width = `${width}px`;
    strip.style.flex = fits ? '0 0 auto' : `0 0 ${(shown - 1) * width + (shown - 2) * gap}px`;
    setCue(strip, cue);
}
/** Point the arrow toward the keys that are still off screen. */
function setCue(strip, cue) {
    cue.classList.toggle('contextual-toolbar__cue--back', strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2);
}
/** Render the contextual toolbar for a consult */
export function renderContextualToolbar(consultId, controller, _entryNodeId, moduleLabels) {
    removeContextualToolbar();
    // Hide the global tab bar
    const globalTabBar = document.getElementById('bottom-tab-bar');
    if (globalTabBar)
        globalTabBar.style.display = 'none';
    const toolbar = document.createElement('div');
    toolbar.className = 'contextual-toolbar';
    toolbar.setAttribute('translate', 'no'); // Prevent browser auto-translation
    toolbar.setAttribute('data-consult', consultId); // lets a consult with many buttons opt into a compact layout in CSS
    const config = getToolbarConfig(consultId);
    // Split items into inline vs overflow per `toolbarOverflow` opt-in. Existing
    // toolbars (40+, including vertigo=6, oncological-emergencies=14, ocular-trauma=10)
    // are NOT in TOOLBAR_OVERFLOW so `useOverflow` stays false and they render
    // inline-everything exactly as before. Master kill switch:
    // `FLAGS.toolbarOverflowEnabled = false` forces fallback regardless of opt-in.
    const useOverflow = !!config.toolbarOverflow && FLAGS.toolbarOverflowEnabled;
    let inlineItems;
    let drawerItems;
    if (useOverflow) {
        const pinned = config.tools.filter(t => t.pinned);
        const unpinned = config.tools.filter(t => !t.pinned);
        const remaining = Math.max(0, TOOLBAR_VISIBLE_CAP - pinned.length);
        inlineItems = [...pinned, ...unpinned.slice(0, remaining)];
        drawerItems = unpinned.slice(remaining);
    }
    else {
        inlineItems = config.tools;
        drawerItems = [];
    }
    // Keys sit in a strip that swipes; More stays fixed beside it (see fitRail)
    const strip = document.createElement('div');
    strip.className = 'contextual-toolbar__strip';
    // Inline tool buttons (the one whose jump target is the open card is marked active)
    const openNodeId = controller.getCurrentNode()?.id ?? null;
    for (const item of inlineItems) {
        strip.appendChild(createToolbarButton(item, controller, openNodeId));
    }
    drawerPageKeys = new Set(drawerItems.map(toolPageKey).filter((k) => !!k));
    // Tools drawer button — only when there are overflow items (>5 with opt-in)
    if (drawerItems.length > 0) {
        const toolsBtn = document.createElement('button');
        toolsBtn.className = 'contextual-toolbar__item toolbar-tools-btn';
        toolsBtn.setAttribute('data-tools-drawer', '1');
        const toolsIcon = document.createElement('span');
        toolsIcon.className = 'contextual-toolbar__icon';
        toolsIcon.appendChild(createIcon('toolbox'));
        const toolsLabel = document.createElement('span');
        toolsLabel.textContent = 'Tools ▾'; // Tools ▾
        toolsBtn.appendChild(toolsIcon);
        toolsBtn.appendChild(toolsLabel);
        toolsBtn.addEventListener('click', () => {
            toggleToolsSheet(consultId, drawerItems, controller);
        });
        strip.appendChild(toolsBtn);
    }
    // Overflow (•••) button → opens Decision Map
    const overflowBtn = document.createElement('button');
    overflowBtn.className = 'contextual-toolbar__item';
    const overflowIcon = document.createElement('span');
    overflowIcon.className = 'contextual-toolbar__icon';
    overflowIcon.appendChild(createIcon('more'));
    const overflowLabel = document.createElement('span');
    overflowLabel.textContent = 'More';
    overflowBtn.appendChild(overflowIcon);
    overflowBtn.appendChild(overflowLabel);
    overflowBtn.addEventListener('click', () => {
        toggleDecisionMap(controller, moduleLabels || []);
    });
    const cue = document.createElement('span');
    cue.className = 'contextual-toolbar__cue';
    cue.setAttribute('aria-hidden', 'true');
    strip.addEventListener('scroll', () => setCue(strip, cue), { passive: true });
    toolbar.append(strip, cue, overflowBtn);
    document.body.appendChild(toolbar);
    toolbarEl = toolbar;
    // publish the rail height so the legal footer can sit fully above it
    const publishRailH = () => document.documentElement.style.setProperty('--rail-h', Math.round(toolbar.getBoundingClientRect().height) + 'px');
    let fittedWidth = -1;
    const refit = (force = false) => {
        if (toolbarEl !== toolbar || (!force && toolbar.clientWidth === fittedWidth))
            return;
        fittedWidth = toolbar.clientWidth;
        fitRail(toolbar, strip, cue, overflowBtn);
        publishRailH();
    };
    refit(true);
    document.fonts?.ready.then(() => refit(true));
    if (typeof ResizeObserver !== 'undefined') {
        railObserver = new ResizeObserver(() => { requestAnimationFrame(() => { refit(); publishRailH(); }); });
        railObserver.observe(toolbar);
    }
    syncToolPageKey();
}
// -------------------------------------------------------------------
// Which tool's page is open: its key is lit (replaces the jump-tool-for-this-card light while it is open)
// -------------------------------------------------------------------
function setKeyActive(btn, on) {
    btn.classList.toggle('contextual-toolbar__item--active', on);
    if (on)
        btn.setAttribute('aria-current', 'true');
    else
        btn.removeAttribute('aria-current');
}
/** Light the key for the open tool page (one at a time); with none open, put back the jump-tool light. */
function syncToolPageKey() {
    if (!toolbarEl)
        return;
    const page = currentToolPage(openInfoId, openInfographicTarget, window.location.hash);
    const keys = Array.from(toolbarEl.querySelectorAll('button.contextual-toolbar__item'));
    let lit = null;
    if (page) {
        lit = keys.find(k => k.getAttribute('data-tool-page') === page) ?? null;
        if (!lit && drawerPageKeys.has(page))
            lit = keys.find(k => k.hasAttribute('data-tools-drawer')) ?? null;
    }
    for (const k of keys) {
        setKeyActive(k, lit ? k === lit : k.getAttribute('data-jump-active') === '1');
    }
    if (lit && page !== lastLitPage) {
        // bring it into view inside the strip only (never scrolls the page); More is always in view
        const strip = lit.parentElement;
        if (strip?.classList.contains('contextual-toolbar__strip')) {
            const box = strip.getBoundingClientRect();
            const r = lit.getBoundingClientRect();
            if (r.left < box.left - 1)
                strip.scrollLeft -= box.left - r.left;
            else if (r.right > box.right + 1)
                strip.scrollLeft += r.right - box.right;
        }
    }
    lastLitPage = lit ? page : null;
}
window.addEventListener('medkitt-info-open', (e) => { openInfoId = e.detail ?? null; syncToolPageKey(); });
window.addEventListener('medkitt-info-close', (e) => {
    if (openInfoId === e.detail)
        openInfoId = null;
    syncToolPageKey();
});
// A calculator is a route: the rail stays up under it, so follow the hash
window.addEventListener('hashchange', syncToolPageKey);
/** Build a toolbar/drawer button for a single ToolbarItem. */
function createToolbarButton(item, controller, openNodeId) {
    const btn = document.createElement('button');
    btn.className = 'contextual-toolbar__item';
    const pageKey = toolPageKey(item);
    if (pageKey)
        btn.setAttribute('data-tool-page', pageKey);
    if (isToolForCard(item, openNodeId)) {
        btn.setAttribute('data-jump-active', '1');
        btn.classList.add('contextual-toolbar__item--active');
        btn.setAttribute('aria-current', 'true');
    }
    const icon = document.createElement('span');
    icon.className = 'contextual-toolbar__icon';
    const resolved = resolveToolIcon(item);
    icon.appendChild(createIcon(resolved.name, 'tool-icon', resolved.danger));
    const label = document.createElement('span');
    // short hyphenated terms (A-E, X-ray) stay on one line
    for (const part of item.label.split(/(\s+)/)) {
        if (part.includes('-') && part.length <= 8) {
            const whole = document.createElement('span');
            whole.style.whiteSpace = 'nowrap';
            whole.textContent = part;
            label.appendChild(whole);
        }
        else
            label.append(part);
    }
    btn.appendChild(icon);
    btn.appendChild(label);
    btn.addEventListener('click', () => {
        dispatchToolbarAction(item, controller);
    });
    return btn;
}
/**
 * Dispatch a toolbar item's action. `route` is gated by `FLAGS.routeActionEnabled`
 * — when off, route taps log via telemetry rather than failing silently.
 */
function dispatchToolbarAction(item, controller) {
    if (item.action === 'calculator' && item.target) {
        router.navigate(`/calculator/${item.target}`);
    }
    else if (item.action === 'overlay' && item.target) {
        // See text-renderer.ts — dead overlay targets were silent no-ops.
        if (!showInfoModal(item.target)) {
            console.error(`[dead-link] toolbar overlay "${item.target}" not found — button "${item.label}" is a no-op`);
        }
    }
    else if (item.action === 'jump' && item.target) {
        controller.jumpToNode(item.target);
        window.dispatchEvent(new CustomEvent('medkitt-jump-node', { detail: item.target }));
    }
    else if (item.action === 'route' && item.target) {
        if (FLAGS.routeActionEnabled) {
            window.location.hash = `#/tree/${item.target}`;
        }
        else {
            logTelemetry('route_action_disabled', { target_tree_id: item.target });
        }
    }
    else if (item.action === 'infographic' && item.target) {
        openInfographicOverlay(item.target);
    }
}
// -------------------------------------------------------------------
// Interactive Infographic — full-screen iframe overlay
// -------------------------------------------------------------------
let infographicEscHandler = null;
/** Close and remove the infographic overlay. */
function closeInfographic() {
    // Detach the navigation guard (no-op when it was never attached).
    window.removeEventListener('hashchange', closeInfographic);
    if (infographicEscHandler) {
        document.removeEventListener('keydown', infographicEscHandler);
        infographicEscHandler = null;
    }
    if (infographicEl) {
        infographicEl.remove();
        infographicEl = null;
        openInfographicTarget = null;
        syncToolPageKey();
    }
}
/**
 * Route a link tapped INSIDE the infographic iframe through the app's normal
 * handlers. The iframe is same-origin, so we intercept its anchor clicks here
 * (they render with target="_top", which would otherwise blow the whole app
 * away to the raw infographic file). Internal `#/type/id` links dispatch to the
 * same modal/route the app uses everywhere; external links open in a new tab.
 */
function handleInfographicLink(e) {
    const anchor = e.target?.closest('a');
    if (!anchor)
        return;
    const href = anchor.getAttribute('href') || '';
    // In-iframe citation anchors (#cite-...) scroll within the infographic — leave them.
    if (href.startsWith('#cite') || href === '#' || href === '')
        return;
    if (/^https?:\/\//i.test(href)) {
        e.preventDefault();
        window.open(href, '_blank', 'noopener,noreferrer');
        return;
    }
    if (href.startsWith('#/')) {
        e.preventDefault();
        const parts = href.replace(/^#\//, '').split('/');
        const linkType = parts[0];
        const linkId = parts.slice(1).join('/');
        if (!linkId)
            return;
        closeInfographic();
        if (linkType === 'drug') {
            const slash = linkId.indexOf('/');
            if (slash !== -1)
                showDrugModal(linkId.slice(0, slash), linkId.slice(slash + 1));
            else
                showDrugModal(linkId);
        }
        else if (linkType === 'calculator') {
            router.navigate(`/calculator/${linkId}`);
        }
        else if (linkType === 'tree') {
            router.navigate(`/tree/${linkId}`);
        }
        else if (linkType === 'info') {
            if (!showInfoModal(linkId)) {
                console.error(`[dead-link] info page "${linkId}" not found — overlay link is a no-op`);
            }
        }
        else {
            // Unknown internal type — fall back to a hash route rather than silently dropping.
            window.location.hash = href;
        }
    }
}
/** Open the consult's interactive infographic in a full-screen iframe overlay. */
function openInfographicOverlay(consultId) {
    // Toggle: tapping again while open closes it.
    if (infographicEl) {
        closeInfographic();
        return;
    }
    const overlay = document.createElement('div');
    overlay.className = 'infographic-overlay';
    overlay.addEventListener('click', e => {
        if (e.target === overlay)
            closeInfographic();
    });
    const panel = document.createElement('div');
    panel.className = 'infographic-panel';
    const header = document.createElement('div');
    header.className = 'infographic-panel__header';
    const title = document.createElement('span');
    title.className = 'infographic-panel__title';
    title.textContent = 'Interactive Infographic';
    const closeBtn = document.createElement('button');
    closeBtn.className = 'infographic-panel__close';
    closeBtn.textContent = '✕'; // ✕
    closeBtn.setAttribute('aria-label', 'Close infographic');
    closeBtn.addEventListener('click', closeInfographic);
    header.appendChild(title);
    header.appendChild(closeBtn);
    const frame = document.createElement('iframe');
    frame.className = 'infographic-frame';
    frame.setAttribute('title', 'Interactive infographic');
    frame.setAttribute('loading', 'lazy');
    frame.src = `infographics/${consultId}.html`;
    frame.addEventListener('load', () => {
        try {
            const doc = frame.contentDocument;
            if (!doc)
                return;
            // Use the infographic's own <title> for the overlay header.
            if (doc.title)
                title.textContent = doc.title;
            brandInfographicDoc(doc);
            // Same-origin: intercept internal/external link taps at capture phase.
            doc.addEventListener('click', handleInfographicLink, true);
        }
        catch {
            /* cross-origin guard — should never trip for same-origin infographics */
        }
    });
    panel.appendChild(header);
    panel.appendChild(frame);
    overlay.appendChild(panel);
    document.body.appendChild(overlay);
    // Brand the figure as early as its document allows (avoids a flash of plain blue); bounded poll.
    let brandTries = 0;
    const brandEarly = () => {
        if (infographicEl !== overlay || ++brandTries > 120)
            return;
        let done = false;
        try {
            done = brandInfographicDoc(frame.contentDocument);
        }
        catch {
            done = false;
        }
        if (!done)
            requestAnimationFrame(brandEarly);
    };
    requestAnimationFrame(brandEarly);
    // Close on any navigation — body-level overlay, outside the routed view
    // (FlowRider 2026-07-28).
    window.addEventListener('hashchange', closeInfographic);
    infographicEl = overlay;
    openInfographicTarget = consultId;
    syncToolPageKey();
    infographicEscHandler = (e) => {
        if (e.key === 'Escape')
            closeInfographic();
    };
    document.addEventListener('keydown', infographicEscHandler);
}
// -------------------------------------------------------------------
// Tools drawer — bottom sheet, separate from the Decision Map
// -------------------------------------------------------------------
function closeToolsSheet() {
    // Detach the navigation guard (no-op when it was never attached).
    window.removeEventListener('hashchange', closeToolsSheet);
    if (toolsSheetEl) {
        toolsSheetEl.remove();
        toolsSheetEl = null;
    }
}
function toggleToolsSheet(consultId, items, controller) {
    if (toolsSheetEl) {
        closeToolsSheet();
        return;
    }
    const overlay = document.createElement('div');
    overlay.className = 'toolbar-tools-overlay';
    overlay.addEventListener('click', e => {
        if (e.target === overlay)
            closeToolsSheet();
    });
    const sheet = document.createElement('div');
    sheet.className = 'toolbar-tools-sheet';
    sheet.setAttribute('data-consult-id', consultId);
    const header = document.createElement('div');
    header.className = 'toolbar-tools-sheet__header';
    const title = document.createElement('span');
    title.className = 'toolbar-tools-sheet__title';
    title.textContent = 'Tools';
    const closeBtn = document.createElement('button');
    closeBtn.className = 'toolbar-tools-sheet__close';
    closeBtn.textContent = '✕'; // ✕
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.addEventListener('click', closeToolsSheet);
    header.appendChild(title);
    header.appendChild(closeBtn);
    sheet.appendChild(header);
    const list = document.createElement('div');
    list.className = 'toolbar-tools-sheet__list';
    for (const item of items) {
        const row = document.createElement('button');
        row.className = 'toolbar-tools-item';
        const icon = document.createElement('span');
        icon.className = 'toolbar-tools-item__icon';
        const resolved = resolveToolIcon(item);
        icon.appendChild(createIcon(resolved.name, 'tool-icon', resolved.danger));
        const label = document.createElement('span');
        label.className = 'toolbar-tools-item__label';
        label.textContent = item.label;
        row.appendChild(icon);
        row.appendChild(label);
        row.addEventListener('click', () => {
            closeToolsSheet();
            dispatchToolbarAction(item, controller);
        });
        list.appendChild(row);
    }
    sheet.appendChild(list);
    overlay.appendChild(sheet);
    document.body.appendChild(overlay);
    // Close on any navigation — body-level overlay, outside the routed view
    // (FlowRider 2026-07-28).
    window.addEventListener('hashchange', closeToolsSheet);
    toolsSheetEl = overlay;
}
/** Collect ALL nodes grouped by module with real label names */
function collectAllNodesByModule(controller, moduleLabels) {
    const engine = controller.getEngine();
    const allNodes = engine.getAllNodes();
    // Group by module number (preserving insertion order within each group)
    const groups = new Map();
    for (const node of allNodes) {
        const list = groups.get(node.module) || [];
        list.push({ nodeId: node.id, title: node.title, type: node.type });
        groups.set(node.module, list);
    }
    // Sort module numbers, map to real labels
    const sortedModules = Array.from(groups.keys()).sort((a, b) => a - b);
    return sortedModules.map(mod => ({
        module: mod,
        label: moduleLabels[mod - 1] || `Module ${mod}`,
        nodes: groups.get(mod) || [],
    }));
}
/** Close and remove the Decision Map overlay */
function closeDecisionMap() {
    // Detach the navigation guard (no-op when it was never attached).
    window.removeEventListener('hashchange', closeDecisionMap);
    if (decisionMapEl) {
        decisionMapEl.remove();
        decisionMapEl = null;
    }
}
const SVG_NS = 'http://www.w3.org/2000/svg';
/** Drawn kind marks for the Decision Map (18x18 viewBox). */
export const DECISION_MAP_MARKS = {
    question: 'M9 16V9.5M9 9.5L4.5 4M9 9.5L13.5 4M4.5 4h0M13.5 4h0',
    info: 'M5 2.5h6l3 3v10H5zM11 2.5v3h3M7.5 9h4.5M7.5 11.5h4.5M7.5 14h3',
    result: 'M5 16V2.5M5 3h9l-2 3.2L14 9.5H5',
};
export function buildKindMark(kind, pathD) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 18 18');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', pathD);
    svg.appendChild(path);
    if (kind === 'question') {
        for (const [cx, cy] of [[4.5, 4], [13.5, 4], [9, 16]]) {
            const dot = document.createElementNS(SVG_NS, 'circle');
            dot.setAttribute('cx', String(cx));
            dot.setAttribute('cy', String(cy));
            dot.setAttribute('r', '1.6');
            dot.setAttribute('class', 'dot');
            svg.appendChild(dot);
        }
    }
    return svg;
}
/** Toggle the full-screen Decision Map */
function toggleDecisionMap(controller, moduleLabels) {
    if (decisionMapEl) {
        closeDecisionMap();
        return;
    }
    const engine = controller.getEngine();
    const session = engine.getSession();
    if (!session)
        return;
    const currentNodeId = session.currentNodeId;
    const visitedIds = new Set(session.history);
    visitedIds.add(currentNodeId);
    const moduleGroups = collectAllNodesByModule(controller, moduleLabels);
    // Full-screen overlay
    const overlay = document.createElement('div');
    overlay.className = 'decision-map-overlay';
    const map = document.createElement('div');
    map.className = 'decision-map';
    // Header
    const header = document.createElement('div');
    header.className = 'decision-map__header';
    const title = document.createElement('span');
    title.textContent = 'Decision Map';
    header.appendChild(title);
    const closeBtn = document.createElement('button');
    closeBtn.className = 'decision-map__close';
    closeBtn.textContent = '\u2715';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.addEventListener('click', closeDecisionMap);
    header.appendChild(closeBtn);
    map.appendChild(header);
    // Scrollable content
    const scroller = document.createElement('div');
    scroller.className = 'decision-map__scroller';
    for (const group of moduleGroups) {
        const section = document.createElement('div');
        section.className = 'decision-map__section';
        // Section header (tappable to collapse/expand)
        const sectionHeader = document.createElement('button');
        sectionHeader.className = 'decision-map__section-header';
        const chevron = document.createElement('span');
        chevron.className = 'decision-map__chevron';
        chevron.textContent = '\u25BE'; // ▾ expanded
        const sectionLabel = document.createElement('span');
        sectionLabel.className = 'decision-map__section-label';
        sectionLabel.textContent = group.label;
        const sectionCount = document.createElement('span');
        sectionCount.className = 'decision-map__section-count';
        sectionCount.textContent = `${group.nodes.length}`;
        sectionHeader.appendChild(chevron);
        sectionHeader.appendChild(sectionLabel);
        sectionHeader.appendChild(sectionCount);
        sectionHeader.addEventListener('click', () => {
            section.classList.toggle('decision-map__section--collapsed');
            chevron.textContent = section.classList.contains('decision-map__section--collapsed') ? '\u25B8' : '\u25BE';
        });
        section.appendChild(sectionHeader);
        // Section body (node list)
        const sectionBody = document.createElement('div');
        sectionBody.className = 'decision-map__section-body';
        for (const node of group.nodes) {
            const nodeBtn = document.createElement('button');
            const isCurrent = node.nodeId === currentNodeId;
            const isVisited = visitedIds.has(node.nodeId);
            nodeBtn.className = 'decision-map__node';
            if (isCurrent)
                nodeBtn.classList.add('decision-map__node--current');
            // State indicator
            const indicator = document.createElement('span');
            indicator.className = 'decision-map__indicator';
            if (isCurrent) {
                indicator.classList.add('decision-map__indicator--current');
                indicator.textContent = '\u25CF'; // ● filled
            }
            else if (isVisited) {
                indicator.classList.add('decision-map__indicator--visited');
                indicator.textContent = '\u25CF'; // ● filled
            }
            else {
                indicator.classList.add('decision-map__indicator--unvisited');
                indicator.textContent = '\u25CB'; // ○ empty
            }
            // Node title
            const nodeTitle = document.createElement('span');
            nodeTitle.className = 'decision-map__node-title';
            nodeTitle.textContent = node.title;
            // Node type badge
            const typeBadge = document.createElement('span');
            typeBadge.className = 'decision-map__node-type';
            const kind = String(node.type).trim().toLowerCase();
            const markPath = Object.prototype.hasOwnProperty.call(DECISION_MAP_MARKS, kind) ? DECISION_MAP_MARKS[kind] : undefined;
            if (markPath) {
                typeBadge.classList.add('decision-map__node-type--mark', `decision-map__node-type--${kind}`);
                typeBadge.appendChild(buildKindMark(kind, markPath));
                const word = document.createElement('span');
                word.className = 'decision-map__node-type-word';
                word.textContent = node.type;
                typeBadge.appendChild(word);
            }
            else {
                typeBadge.textContent = node.type;
            }
            nodeBtn.appendChild(indicator);
            nodeBtn.appendChild(nodeTitle);
            nodeBtn.appendChild(typeBadge);
            nodeBtn.addEventListener('click', () => {
                closeDecisionMap();
                // Dispatch event — consult-flow listener handles jumpToNode + renderFlow + scroll
                window.dispatchEvent(new CustomEvent('medkitt-jump-node', { detail: node.nodeId }));
            });
            sectionBody.appendChild(nodeBtn);
        }
        section.appendChild(sectionBody);
        scroller.appendChild(section);
    }
    map.appendChild(scroller);
    overlay.appendChild(map);
    document.body.appendChild(overlay);
    // Close on any navigation — body-level overlay, outside the routed view
    // (FlowRider 2026-07-28).
    window.addEventListener('hashchange', closeDecisionMap);
    decisionMapEl = overlay;
    // Auto-scroll to current node
    requestAnimationFrame(() => {
        const currentItem = overlay.querySelector('.decision-map__node--current');
        if (currentItem) {
            currentItem.scrollIntoView({ block: 'center', behavior: 'smooth' });
        }
    });
}
