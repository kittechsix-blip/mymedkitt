import { linkRheumTerms } from './rheum-terms.js';
// MedKitt — Drug Reference Component
// Searchable alphabetical drug list + detail modal overlay.
// Drug names in tree body text use [name](#/drug/id) to open the modal.
import { pickIndicationCard } from './dose-match.js';
import { localAnestheticVolume } from './la-combo-calculators.js';
import { getAllDrugs, getDrug } from '../services/drug-service.js';
import { labelPeriod } from '../services/stated-max.js';
import { router } from '../services/router.js';
import { buildShelfSummary } from './reference-table.js';
import { createIcon } from './tool-icons.js';
import { typesetDrugWindow } from './drug-typeset.js';
import { drawDoseSteps } from './drug-steps.js';
import { drawMonitoring } from './drug-monitoring.js';
import { drawMixLabels } from './drug-mix.js';
import { drawKinetics } from './drug-kinetics.js';
import { makeFigureFullSize } from './figure-viewer.js';
import { PEDI_ZONES, findZoneByLength, estimateWeightFromAge } from './pedi-resus-engine.js';
import { addToDosingList, isDoseInList } from '../services/dosing-list.js';
import { matchIndicationKeys, wideFlags } from './indication-keys.js';
import { buildUsedIn, placeUsedIn } from './drug-used-in.js';
import { trackDrugView } from '../services/kittmd-analytics.js';
import { getFreshPatientContext, getContextFieldTime, setPatientContext, formatEnteredTime } from '../services/patient-context.js';
import { consultOnScreen, watchConsultFacts } from '../services/consult-origin.js';
import { watchEntry, finishEntries, isUnsaved } from '../services/open-entry.js';
import { consultFactSource, inRange } from '../services/calc-carry.js';
import { usableForMark } from '../services/consult-facts.js';
import { consultCaption } from './calc-carry-ui.js';
/**
 * Pharmacy search. Name-prefix matches rank first (keeps "apix", "epi" instant);
 * for queries ≥ 2 chars, also substring-match generic name, drug class, and
 * indications so "factor xa" finds Apixaban/Andexanet via drugClass, and
 * "blood thinner" finds anticoagulants via class metadata.
 */
function rankedDrugSearch(drugs, query) {
    const q = query.toLowerCase();
    const namePrefix = [];
    const otherMatches = [];
    for (const drug of drugs) {
        const name = drug.name.toLowerCase();
        if (name.startsWith(q)) {
            namePrefix.push(drug);
            continue;
        }
        if (q.length < 2)
            continue;
        const generic = (drug.genericName || '').toLowerCase();
        const cls = (drug.drugClass || '').toLowerCase();
        const indHit = drug.indications.some(i => i.toLowerCase().includes(q));
        if (name.includes(q) || generic.includes(q) || cls.includes(q) || indHit) {
            otherMatches.push(drug);
        }
    }
    namePrefix.sort((a, b) => a.name.localeCompare(b.name));
    otherMatches.sort((a, b) => a.name.localeCompare(b.name));
    return [...namePrefix, ...otherMatches];
}
// -------------------------------------------------------------------
// Drug List View (Medical Drug Reference category page)
// -------------------------------------------------------------------
/** Render the drug reference list with search */
export function renderDrugList(container) {
    container.innerHTML = '';
    // Raised umber plate: back key, drawn pill key, title
    const plate = document.createElement('div');
    plate.className = 'category-view-header drug-plate';
    const backBtn = document.createElement('button');
    backBtn.className = 'btn-text drug-plate-back';
    backBtn.textContent = '\u2190 Categories';
    backBtn.addEventListener('click', () => router.navigate('/'));
    plate.appendChild(backBtn);
    const pillKey = document.createElement('span');
    pillKey.className = 'drug-plate-icon';
    pillKey.setAttribute('aria-hidden', 'true');
    pillKey.appendChild(createIcon('pill', 'plate-icon'));
    const name = document.createElement('h2');
    name.className = 'category-view-name';
    name.textContent = 'Drug Reference';
    plate.appendChild(pillKey);
    plate.appendChild(name);
    container.appendChild(plate);
    // Search field (pinned under the plate while the index scrolls)
    const searchWrap = document.createElement('div');
    searchWrap.className = 'calculator-search-wrap drug-plate-field';
    const mag = document.createElement('span');
    mag.className = 'drug-plate-mag';
    mag.setAttribute('aria-hidden', 'true');
    mag.appendChild(createIcon('search', 'plate-icon'));
    const searchInput = document.createElement('input');
    searchInput.type = 'search';
    searchInput.className = 'calculator-search-input';
    searchInput.placeholder = 'Search drugs\u2026';
    searchInput.setAttribute('aria-label', 'Search drugs');
    searchWrap.appendChild(mag);
    searchWrap.appendChild(searchInput);
    container.appendChild(searchWrap);
    // Drug list
    const list = document.createElement('div');
    list.className = 'tree-list drug-formulary';
    container.appendChild(list);
    const allDrugs = getAllDrugs();
    function renderList(filter) {
        list.innerHTML = '';
        const query = filter.toLowerCase().trim();
        const filtered = query
            ? rankedDrugSearch(allDrugs, query)
            : allDrugs;
        if (filtered.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'empty-state';
            const emptyText = document.createElement('p');
            emptyText.textContent = 'No drugs match your search.';
            empty.appendChild(emptyText);
            list.appendChild(empty);
            return;
        }
        let lastLetter = '';
        for (const drug of filtered) {
            if (!query) {
                const first = (drug.name.trim()[0] || '#').toUpperCase();
                const letter = /[A-Z]/.test(first) ? first : '#';
                if (letter !== lastLetter) {
                    const divider = document.createElement('div');
                    divider.className = 'drug-letter';
                    divider.setAttribute('aria-hidden', 'true');
                    divider.textContent = letter;
                    list.appendChild(divider);
                    lastLetter = letter;
                }
            }
            const card = document.createElement('button');
            card.className = 'tree-card';
            card.setAttribute('aria-label', `${drug.name} \u2014 ${drug.drugClass}`);
            card.addEventListener('click', () => showDrugModal(drug.id));
            const title = document.createElement('div');
            title.className = 'tree-card-title';
            title.textContent = drug.name;
            const subtitle = document.createElement('div');
            subtitle.className = 'tree-card-subtitle';
            subtitle.textContent = drug.drugClass;
            const routeEl = document.createElement('div');
            routeEl.className = 'tree-card-count';
            // same text; a line-break opportunity after each slash so a long route wraps between routes, not mid-word
            drug.route.split('/').forEach((part, i) => {
                if (i > 0)
                    routeEl.append('/', document.createElement('wbr'));
                routeEl.append(part);
            });
            card.appendChild(title);
            card.appendChild(subtitle);
            card.appendChild(routeEl);
            list.appendChild(card);
        }
    }
    searchInput.addEventListener('input', () => {
        renderList(searchInput.value);
        // keep the first result directly under the pinned field, not scrolled out of sight above it
        if (container.scrollTop > plate.offsetHeight)
            container.scrollTop = plate.offsetHeight;
    });
    renderList('');
}
// -------------------------------------------------------------------
// Drug Detail Modal
// -------------------------------------------------------------------
let overlayEl = null;
function destroyOverlay() {
    if (overlayEl) {
        finishEntries(); // a weight typed in the window is saved however it closes (the back gesture fires no change)
        const navHandler = overlayEl._navHandler;
        if (navHandler) {
            window.removeEventListener('hashchange', navHandler);
        }
        overlayEl.remove();
    }
    overlayEl = null;
}
/** Show a drug detail modal. Optional indicationHint scrolls to a matching dosing card. */
export function showDrugModal(drugId, indicationHint) {
    const drug = getDrug(drugId);
    if (!drug)
        return false;
    // Track drug view for KittMD analytics
    trackDrugView(drug.name, undefined, drugId);
    destroyOverlay();
    // Overlay
    overlayEl = document.createElement('div');
    overlayEl.className = 'modal-overlay info-modal-overlay drug-window active';
    overlayEl.addEventListener('click', (e) => {
        if (e.target === overlayEl)
            destroyOverlay();
    });
    // Close on any navigation. The overlay lives on document.body, outside the routed
    // view, so without this it survives every route change until the user taps the X
    // (FlowRider 2026-07-28).
    const navHandler = () => destroyOverlay();
    window.addEventListener('hashchange', navHandler);
    overlayEl._navHandler = navHandler;
    // Panel
    const panel = document.createElement('div');
    panel.className = 'modal-content info-modal-panel';
    // Header
    const header = document.createElement('div');
    header.className = 'modal-header';
    const titleWrap = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = drug.name;
    titleWrap.appendChild(title);
    const classEl = document.createElement('div');
    classEl.className = 'info-modal-subtitle';
    classEl.textContent = drug.drugClass;
    titleWrap.appendChild(classEl);
    const closeBtn = document.createElement('button');
    closeBtn.className = 'btn-text';
    closeBtn.textContent = '\u2715';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.addEventListener('click', destroyOverlay);
    header.appendChild(titleWrap);
    header.appendChild(closeBtn);
    panel.appendChild(header);
    // Body
    const body = document.createElement('div');
    body.className = 'modal-body info-modal-body';
    // Route badge
    const routeBadge = document.createElement('div');
    routeBadge.className = 'drug-route-badge';
    routeBadge.textContent = `Route: ${drug.route}`;
    body.appendChild(routeBadge);
    // Indications
    const indList = renderDrugSection(body, 'Indications', drug.indications);
    const doseCards = [];
    // Dosing
    if (drug.dosing.length > 0) {
        const dosingSection = document.createElement('div');
        dosingSection.className = 'info-page-section';
        const dosingH = document.createElement('h2');
        dosingH.className = 'info-page-section-heading';
        dosingH.textContent = 'Dosing';
        dosingSection.appendChild(dosingH);
        for (const dose of drug.dosing) {
            const card = document.createElement('div');
            card.className = 'info-page-drug-card';
            card.setAttribute('data-indication', dose.indication.toLowerCase());
            const indication = document.createElement('div');
            indication.className = 'info-page-drug-name';
            indication.textContent = dose.indication;
            card.appendChild(indication);
            // Build calculator panel (if weightCalc exists) before rendering regimen
            // so the inline links can reference it
            let calcPanel = null;
            if (dose.weightCalc) {
                const calcs = Array.isArray(dose.weightCalc) ? dose.weightCalc : [dose.weightCalc];
                // Extract route from indication (e.g., "Anaphylaxis — IM (first-line)" → "IM")
                // Look for common route patterns: IM, IV, IO, SC, SQ, PO, PR, ET, nebulized, topical
                const routeMatch = dose.indication.match(/\b(IM|IV|IO|SC|SQ|PO|PR|ET|nebulized|topical|IV\/IO|IM\/IV)\b/i);
                const specificRoute = routeMatch ? routeMatch[1].toUpperCase() : drug.route.split('/')[0];
                const drugCtx = {
                    name: drug.name,
                    route: specificRoute,
                    indication: dose.indication,
                };
                calcPanel = buildWeightCalcPanel(calcs, drugCtx);
                calcPanel.style.display = 'none';
            }
            const regimen = document.createElement('div');
            regimen.className = 'info-page-drug-regimen';
            if (drugId === 'potassium-phosphate' && dose.indication.startsWith('Severe hypophosphatemia')) {
                for (const part of dose.regimen.split(/(\d+\.\d+(?:–\d+\.\d+)? mmol\/kg)/)) {
                    if (!part.endsWith('mmol/kg')) {
                        regimen.append(part);
                        continue;
                    }
                    const link = document.createElement('a');
                    link.href = '#/calculator/iv-potassium-phosphate';
                    link.className = 'dose-calc-link';
                    link.textContent = part;
                    regimen.appendChild(link);
                }
            }
            else {
                renderRegimenWithCalcLinks(regimen, dose.regimen, calcPanel, dose.weightCalc);
            }
            card.appendChild(regimen);
            if (calcPanel) {
                card.appendChild(calcPanel);
            }
            // Pin-to-banner button — available on every dosing card
            const pinBtn = document.createElement('button');
            pinBtn.className = 'dose-pin-btn';
            const pinDoseText = dose.regimen.split('\n')[0].split('.')[0].trim();
            // Extract route from indication (same logic as calculator)
            const pinRouteMatch = dose.indication.match(/\b(IM|IV|IO|SC|SQ|PO|PR|ET|nebulized|topical|IV\/IO|IM\/IV)\b/i);
            const pinRoute = pinRouteMatch ? pinRouteMatch[1].toUpperCase() : drug.route.split('/')[0];
            const alreadyPinned = isDoseInList(drug.name, pinDoseText);
            pinBtn.textContent = alreadyPinned ? '\u2713 Pinned' : '+ Pin Dose';
            pinBtn.disabled = alreadyPinned;
            pinBtn.addEventListener('click', () => {
                addToDosingList({
                    drug: drug.name,
                    dose: pinDoseText,
                    route: pinRoute,
                    indication: dose.indication,
                });
                pinBtn.textContent = '\u2713 Pinned';
                pinBtn.disabled = true;
            });
            if (dose.indication !== 'If bleeding')
                card.appendChild(pinBtn); // a pointer to the reversal pages, not a dose to pin
            dosingSection.appendChild(card);
            doseCards.push(card);
        }
        body.appendChild(dosingSection);
    }
    // Contraindications
    if (drug.contraindications?.length) {
        renderDrugSection(body, 'Contraindications', drug.contraindications, 'drug-section-danger');
    }
    // Cautions
    if (drug.cautions?.length) {
        renderDrugSection(body, 'Cautions', drug.cautions, 'drug-section-warning');
    }
    // Monitoring
    if (drug.monitoring) {
        const monSection = document.createElement('div');
        monSection.className = 'info-page-section';
        const monH = document.createElement('h2');
        monH.className = 'info-page-section-heading';
        monH.textContent = 'Monitoring';
        monSection.appendChild(monH);
        const monP = document.createElement('p');
        monP.className = 'info-page-text';
        monP.textContent = drug.monitoring;
        monSection.appendChild(monP);
        body.appendChild(monSection);
    }
    // Notes
    if (drug.notes) {
        const notesSection = document.createElement('div');
        notesSection.className = 'info-page-section';
        const notesH = document.createElement('h2');
        notesH.className = 'info-page-section-heading';
        notesH.textContent = 'Clinical Notes';
        notesSection.appendChild(notesH);
        const notesP = document.createElement('p');
        notesP.className = 'info-page-text';
        notesP.textContent = drug.notes;
        notesSection.appendChild(notesP);
        body.appendChild(notesSection);
    }
    // Image
    if (drug.image) {
        const figure = document.createElement('figure');
        figure.style.margin = '1rem 0';
        const img = document.createElement('img');
        img.src = drug.image.src;
        img.alt = drug.image.alt;
        img.style.width = '100%';
        img.style.borderRadius = '8px';
        figure.appendChild(img);
        makeFigureFullSize(img, drug.image.caption || drug.image.alt);
        if (drug.image.caption) {
            const cap = document.createElement('figcaption');
            cap.style.fontSize = '0.75rem';
            cap.style.opacity = '0.7';
            cap.style.marginTop = '0.5rem';
            cap.textContent = drug.image.caption;
            figure.appendChild(cap);
        }
        body.appendChild(figure);
    }
    // Citations
    if (drug.citations.length > 0) {
        const citSection = document.createElement('details');
        citSection.className = 'info-page-citations';
        const citSummary = document.createElement('summary');
        buildShelfSummary(citSummary, drug.citations.length);
        citSection.appendChild(citSummary);
        const citList = document.createElement('ol');
        citList.className = 'calculator-citation-list';
        for (const cit of drug.citations) {
            const li = document.createElement('li');
            li.textContent = cit;
            citList.appendChild(li);
        }
        citSection.appendChild(citList);
        body.appendChild(citSection);
    }
    // Indication keys: an indication that names exactly one dose card becomes a button that scrolls to it
    const indKeys = [];
    const markHere = (card) => {
        doseCards.forEach((c) => c.classList.remove('dose-here'));
        indKeys.forEach((k) => {
            if (!k)
                return;
            k.classList.remove('drug-ind-key--here');
            k.removeAttribute('aria-current');
        });
        if (!card)
            return;
        card.classList.add('dose-here');
        const k = indKeys.find((key) => key && key.dataset.card === String(doseCards.indexOf(card)));
        if (k) {
            k.classList.add('drug-ind-key--here');
            k.setAttribute('aria-current', 'true');
        }
    };
    if (doseCards.length > 0) {
        const ps = [...indList.querySelectorAll(':scope > p.info-page-text')];
        const linkRe = /\[[^\]]*\]\(#\/[^)]*\)/;
        const map = matchIndicationKeys(drug.indications.map((t) => t.replace(/\[([^\]]*)\]\(#\/[^)]*\)/g, '$1')), drug.dosing.map((d) => d.indication));
        const wide = wideFlags(drug.indications.map((t) => t.replace(/\[([^\]]*)\]\(#\/[^)]*\)/g, '$1')));
        indList.parentElement?.classList.add('drug-ind-finder');
        indList.classList.add('drug-ind-keys');
        ps.forEach((p, i) => {
            if (wide[i])
                p.classList.add('drug-ind-wide');
            const cardIdx = map[i];
            if (cardIdx < 0 || linkRe.test(drug.indications[i])) {
                p.classList.add('drug-ind-plain');
                indKeys.push(null);
                return;
            }
            const key = document.createElement('button');
            key.type = 'button';
            key.className = 'info-page-text drug-ind-key' + (wide[i] ? ' drug-ind-wide' : '');
            key.dataset.card = String(cardIdx);
            key.setAttribute('aria-label', `Go to dose for ${p.textContent?.replace(/^\u2022\s*/, '').trim() ?? ''}`);
            while (p.firstChild)
                key.appendChild(p.firstChild);
            key.addEventListener('click', () => {
                const target = doseCards[cardIdx];
                markHere(target);
                const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                const top = header.getBoundingClientRect().bottom + 8;
                panel.scrollBy({ top: target.getBoundingClientRect().top - top, behavior: reduce ? 'auto' : 'smooth' });
            });
            p.replaceWith(key);
            indKeys.push(key);
        });
    }
    panel.appendChild(body);
    overlayEl.appendChild(panel);
    typesetDrugWindow(overlayEl, { hasDrug: (id) => !!getDrug(id), openDrug: (id, hint) => { showDrugModal(id, hint); } });
    drawDoseSteps(overlayEl); // after j05 (skips what it drew); the per-kg keys already sit in the regimen text, so they move with their dose
    drawMixLabels(overlayEl); // infusion mix recipes as IV bag labels; text unchanged
    drawKinetics(overlayEl); // onset / peak / duration written in a dose card as a flat strip of cells; text unchanged
    drawMonitoring(overlayEl); // Monitoring as a what / when sheet; text unchanged
    if (/-(ra|gca|pmr|sle|vasc|ssc|iim)$/.test(drugId) || drug.indications?.includes('Rheumatoid arthritis · adult specialist therapy'))
        linkRheumTerms(body, drugId);
    document.body.appendChild(overlayEl);
    // Used in: consults whose cards name this drug (index generated at build time)
    const usedIn = buildUsedIn(drugId, (treeId, nodeId) => {
        destroyOverlay();
        router.navigate(`/tree/${treeId}/node/${nodeId}`);
    });
    if (usedIn)
        placeUsedIn(usedIn, body, panel);
    // Auto-scroll to matching indication if hint provided
    if (indicationHint) {
        const cards = [...body.querySelectorAll('[data-indication]')];
        const picked = pickIndicationCard(cards.map(c => c.getAttribute('data-indication') ?? ''), indicationHint);
        const match = picked ? cards[picked.index] : undefined;
        if (match) {
            // Use setTimeout to ensure modal is fully rendered and laid out before scrolling
            setTimeout(() => {
                match.style.outline = '2px solid var(--color-primary)';
                match.style.outlineOffset = '4px';
                // Only an exact indication (the form Home search passes) is labelled "Matched your search";
                // a fuzzy or link hint keeps the plain outline and scroll.
                if (picked.exact) {
                    match.classList.add('dose-matched');
                    overlayEl?.classList.add('has-match');
                }
                markHere(match);
                match.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }
    }
    return true;
}
// -------------------------------------------------------------------
// Regimen Text with Inline Calc Links
// -------------------------------------------------------------------
/** Regex matching weight-based dosing patterns like 0.6 mg/kg, 50 mg/kg/day, 1.75 mg/kg/hr, mcg/kg/min */
const WEIGHT_DOSE_RE = /(\d+\.?\d*(?:\s*-\s*\d+\.?\d*)?)\s*(mg|mcg|units?)\/kg(?:\/(day|hr|min))?/g;
/** IU doses that open this card's own calculator: the first mention of each dose it has a row for, tiers included
 *  (the panel shows every tier with its label and maximum). A range, an escalation dose or a "do not exceed" line stays text. */
function iuCalcMatches(text, weightCalc) {
    const rows = (weightCalc ? [weightCalc].flat() : []).filter((w) => w.unit === 'IU').map((w) => w.dosePerKg);
    const seen = new Set();
    return [...text.matchAll(/(?<![\d.,\u2013-])(\d+(?:\.\d+)?) IU\/kg(?![\w/])/g)].filter((m) => {
        const n = Number(m[1]);
        if (!rows.includes(n) || seen.has(n) || /exceed\s*$/i.test(text.slice(0, m.index)))
            return false;
        seen.add(n);
        return true;
    });
}
/** Parse regimen text — weight-based patterns become tappable links that toggle the calc panel */
function renderRegimenWithCalcLinks(container, text, calcPanel, weightCalc) {
    if (!calcPanel) {
        // No calculator — render as plain text
        container.textContent = text;
        return;
    }
    let lastIndex = 0;
    // Extend only a leading, single IV dose that exactly matches this card's own calculator.
    // A range, infusion rate or prose mention cannot select a dose.
    const leading = /^(\d+(?:\.\d+)?) (mL|g)\/kg(?= IV\b)/.exec(text);
    const matchedLeading = leading && weightCalc && !Array.isArray(weightCalc) &&
        !weightCalc.dailyDivided && !weightCalc.localAnestheticPercents &&
        weightCalc.dosePerKg === Number(leading[1]) && weightCalc.unit === leading[2];
    const matches = [...text.matchAll(WEIGHT_DOSE_RE)];
    if (matchedLeading)
        matches.unshift(leading);
    matches.push(...iuCalcMatches(text, weightCalc));
    matches.sort((a, b) => a.index - b.index);
    for (const match of matches) {
        // Text before the match
        if (match.index > lastIndex) {
            container.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
        }
        // Clickable weight-based dose link
        const link = document.createElement('button');
        link.className = 'dose-calc-link';
        link.textContent = match[0];
        link.setAttribute('aria-label', `Calculate ${match[0]} dose`);
        link.addEventListener('click', (e) => {
            e.stopPropagation();
            const open = calcPanel.style.display !== 'none';
            calcPanel.style.display = open ? 'none' : 'block';
            // Scroll panel into view on open
            if (!open) {
                requestAnimationFrame(() => calcPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
            }
        });
        container.appendChild(link);
        lastIndex = match.index + match[0].length;
    }
    // Remaining text after last match
    if (lastIndex < text.length) {
        container.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
}
// -------------------------------------------------------------------
// Weight-Based Dose Calculator
// -------------------------------------------------------------------
/** Color zones and the age-to-weight estimate come from the Pedi Resus engine (one weight per age app-wide). */
const BROSELOW_ZONES = PEDI_ZONES;
/** Find which Broselow zone a patient length (cm) falls into */
function findBroselowZone(lengthCm) {
    return findZoneByLength(lengthCm);
}
/** Estimate pediatric weight from age: APLS 2011 (engine), age in months (infant) or years. */
function estimateWeight(ageValue, bracket) {
    return estimateWeightFromAge(bracket === 'infant' ? ageValue : ageValue * 12).kg;
}
/** Calculate per-dose amount for a single WeightCalc entry given a weight in kg.
 *  For dailyDivided drugs, divides daily total before applying maxDose cap. */
export function calcDose(wc, weightKg) {
    let rawTotal = weightKg * wc.dosePerKg;
    let dose = wc.dailyDivided ? rawTotal / wc.dailyDivided : rawTotal;
    const rawDose = dose;
    let capped = false;
    if (wc.maxDose && dose > wc.maxDose) {
        dose = wc.maxDose;
        capped = true;
    }
    let floored = false;
    if (wc.minDose && dose < wc.minDose) {
        dose = wc.minDose;
        floored = true;
    }
    return { dose, capped, floored, rawDose };
}
/** Format a number to a clean decimal string (remove trailing zeros) */
export function fmtNum(n) {
    return n % 1 === 0 ? String(n) : n.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
}
/** Fill a result value: same text as `prefix + num + suffix`, with the number and unit in one span. */
function setDoseValue(el, prefix, num, suffix) {
    const span = document.createElement('span');
    span.className = 'dose-calc-result-num';
    span.textContent = num;
    el.append(prefix, span, suffix);
}
/** " per day", " per hour", " per minute" or nothing, to follow the amount of a calculator row. */
export function periodSuffix(wc) {
    if (wc.dailyDivided)
        return '';
    const per = wc.per ?? labelPeriod(wc.label, wc.unit);
    return per ? ` per ${per}` : '';
}
export const DAILY_TOTAL_TEXT = 'Total for 24 hours. Divide only as written.';
export const NO_MAX_TEXT = 'No maximum applied. Check the maximum before giving.';
/** The warning under a dose that no maximum was applied to, with the line's own words when it mentions one. */
export function buildNoMaxNote(line) {
    const warn = document.createElement('div');
    warn.className = 'dose-calc-no-max';
    warn.textContent = NO_MAX_TEXT;
    if (!line)
        return [warn];
    const quote = document.createElement('div');
    quote.className = 'dose-calc-result-detail dose-calc-max-line';
    quote.textContent = `As written: ${line}`;
    return [warn, quote];
}
/** Build the dose result display for all WeightCalc entries */
function renderDoseResults(resultsEl, calcs, weightKg, weightSource, drugCtx) {
    resultsEl.innerHTML = '';
    delete resultsEl.dataset.known;
    resultsEl.style.display = 'block';
    const header = document.createElement('div');
    header.className = 'dose-calc-weight-summary';
    header.textContent = `Patient weight: ${fmtNum(weightKg)} kg ${weightSource}`;
    resultsEl.appendChild(header);
    for (const wc of calcs) {
        const row = document.createElement('div');
        row.className = 'dose-calc-result-row';
        const { dose, capped, floored, rawDose } = calcDose(wc, weightKg);
        const per = periodSuffix(wc);
        const doseStr = `${fmtNum(dose)} ${wc.unit}${per}`;
        // Label (if multiple calcs)
        if (wc.label) {
            const label = document.createElement('div');
            label.className = 'dose-calc-result-label';
            label.textContent = wc.label;
            row.appendChild(label);
        }
        // Main dose display
        const doseEl = document.createElement('div');
        doseEl.className = 'dose-calc-result-value';
        if (wc.dailyDivided) {
            setDoseValue(doseEl, 'Give ', doseStr, ' per dose');
            row.appendChild(doseEl);
            const detail = document.createElement('div');
            detail.className = 'dose-calc-result-detail';
            let detailText = `${fmtNum(wc.dosePerKg)} ${wc.unit}/kg/day \u00F7 ${wc.dailyDivided} = ${fmtNum(rawDose)} ${wc.unit}/dose`;
            if (capped)
                detailText += ` \u2192 capped at ${fmtNum(wc.maxDose)} ${wc.unit}/dose`;
            detail.textContent = detailText;
            if (capped)
                detail.classList.add('dose-calc-result-detail--cap');
            row.appendChild(detail);
            const dailyTotal = dose * wc.dailyDivided;
            const dailyNote = document.createElement('div');
            dailyNote.className = 'dose-calc-result-detail';
            dailyNote.textContent = `Daily total: ${fmtNum(dailyTotal)} ${wc.unit}/day`;
            row.appendChild(dailyNote);
            // Volume line for concentration-based drugs
            if (wc.concentration) {
                const volPerDose = dose / wc.concentration.amount;
                const volLine = document.createElement('div');
                volLine.className = 'dose-calc-result-volume';
                volLine.textContent = `\u2192 Draw up ${fmtNum(volPerDose)} mL of ${wc.concentration.displayName}`;
                row.appendChild(volLine);
            }
        }
        else {
            setDoseValue(doseEl, wc.localAnestheticPercents ? 'Dose ceiling: ' : 'Give ', `${fmtNum(dose)} ${wc.unit}`, per);
            row.appendChild(doseEl);
            if (per === ' per day') {
                const total = document.createElement('div');
                total.className = 'dose-calc-result-detail';
                total.textContent = DAILY_TOTAL_TEXT;
                row.appendChild(total);
            }
            const detail = document.createElement('div');
            detail.className = 'dose-calc-result-detail';
            const sum = `${fmtNum(wc.dosePerKg)} ${wc.unit}/kg \u00D7 ${fmtNum(weightKg)} kg = ${fmtNum(rawDose)} ${wc.unit}`;
            detail.textContent = capped ? `Maximum ${fmtNum(wc.maxDose)} ${wc.unit}${per} applied (${sum})`
                : floored ? `Minimum ${fmtNum(wc.minDose)} ${wc.unit}${per} applied (${sum})` : sum;
            if (capped || floored)
                detail.classList.add('dose-calc-result-detail--cap');
            row.appendChild(detail);
            if (wc.maxDose && !capped) {
                const under = document.createElement('div');
                under.className = 'dose-calc-result-detail';
                under.textContent = `Below the ${fmtNum(wc.maxDose)} ${wc.unit}${per} maximum.`;
                row.appendChild(under);
            }
            // Volume line for concentration-based drugs
            if (wc.concentration) {
                const vol = dose / wc.concentration.amount;
                const volLine = document.createElement('div');
                volLine.className = 'dose-calc-result-volume';
                volLine.textContent = `\u2192 Draw up ${fmtNum(vol)} mL${per} of ${wc.concentration.displayName}`;
                row.appendChild(volLine);
            }
        }
        // right under the number and its arithmetic, ahead of any volume to draw up
        if (!wc.maxDose && !wc.localAnestheticPercents) {
            const warn = buildNoMaxNote(wc.maxNotRead);
            const volume = row.querySelector(':scope > .dose-calc-result-volume');
            if (volume)
                volume.before(...warn);
            else
                row.append(...warn);
        }
        if (wc.localAnestheticPercents) {
            const strengthLabel = document.createElement('label');
            strengthLabel.className = 'dose-calc-result-detail';
            strengthLabel.textContent = 'Anesthetic strength (%)';
            const strength = document.createElement('select');
            strength.className = 'dose-calc-input dose-calc-input-wide';
            strength.setAttribute('aria-label', 'Anesthetic strength (%)');
            const blank = document.createElement('option');
            blank.value = '';
            blank.textContent = 'Select the strength on the vial';
            strength.appendChild(blank);
            for (const percent of wc.localAnestheticPercents) {
                const option = document.createElement('option');
                option.value = String(percent);
                option.textContent = `${percent}% (${percent * 10} mg/mL)`;
                strength.appendChild(option);
            }
            strengthLabel.appendChild(strength);
            row.appendChild(strengthLabel);
            const volume = document.createElement('div');
            volume.className = 'dose-calc-result-volume';
            volume.setAttribute('aria-live', 'polite');
            volume.textContent = 'Select a strength to see the volume ceiling in mL (cc).';
            row.appendChild(volume);
            strength.addEventListener('change', () => {
                const percent = Number(strength.value);
                const ml = localAnestheticVolume(dose, percent);
                volume.textContent = ml === null ? 'Select a strength to see the volume ceiling in mL (cc).' : `Volume ceiling: ${ml} mL (cc) at ${percent}% (${percent * 10} mg/mL)`;
            });
            const caution = document.createElement('div');
            caution.className = 'dose-calc-result-detail';
            caution.textContent = 'Ceiling, not a target dose. Use the smallest effective volume for the procedure. Count all local anesthetic already given; different agents have additive toxicity. Injectable solutions only. 1 mL = 1 cc. Volume rounded down to 0.01 mL.';
            row.appendChild(caution);
        }
        // Add to doses button (if drug context provided)
        if (drugCtx && !wc.localAnestheticPercents) {
            const addBtn = document.createElement('button');
            addBtn.className = 'dose-calc-add-btn';
            const alreadyAdded = isDoseInList(drugCtx.name, doseStr);
            addBtn.textContent = alreadyAdded ? '\u2713 Added' : '+ Add to Doses';
            addBtn.disabled = alreadyAdded;
            // Mark row as pinned if already in list
            if (alreadyAdded) {
                row.classList.add('dose-calc-result-row--pinned');
            }
            addBtn.addEventListener('click', () => {
                addToDosingList({
                    drug: drugCtx.name,
                    dose: doseStr,
                    route: drugCtx.route,
                    indication: wc.label || drugCtx.indication,
                    weight: weightKg,
                });
                addBtn.textContent = '\u2713 Added';
                addBtn.disabled = true;
                row.classList.add('dose-calc-result-row--pinned');
            });
            row.appendChild(addBtn);
        }
        resultsEl.appendChild(row);
    }
}
const WEIGHT_MIN_KG = 0.1;
const WEIGHT_MAX_KG = 300;
/** Build the full weight-based dose calculator panel */
export function buildWeightCalcPanel(calcs, drugCtx) {
    const panel = document.createElement('div');
    panel.className = 'dose-calc-panel';
    // Results area (shared by both pathways)
    const resultsEl = document.createElement('div');
    resultsEl.className = 'dose-calc-results';
    resultsEl.style.display = 'none';
    // --- Mode toggle: Known / Unknown ---
    const modeRow = document.createElement('div');
    modeRow.className = 'dose-calc-mode-row';
    const btnKnown = document.createElement('button');
    btnKnown.className = 'dose-calc-mode-btn active';
    btnKnown.textContent = 'Enter Weight';
    const btnBroselow = document.createElement('button');
    btnBroselow.className = 'dose-calc-mode-btn';
    btnBroselow.textContent = 'Broselow Tape';
    const btnUnknown = document.createElement('button');
    btnUnknown.className = 'dose-calc-mode-btn';
    btnUnknown.textContent = 'Estimate by Age';
    modeRow.appendChild(btnKnown);
    modeRow.appendChild(btnBroselow);
    modeRow.appendChild(btnUnknown);
    panel.appendChild(modeRow);
    // --- Known Weight Panel ---
    const knownPanel = document.createElement('div');
    knownPanel.className = 'dose-calc-input-section';
    const knownRow = document.createElement('div');
    knownRow.className = 'dose-calc-input-row';
    const knownInput = document.createElement('input');
    knownInput.type = 'number';
    knownInput.className = 'dose-calc-input';
    knownInput.placeholder = 'kg';
    knownInput.inputMode = 'decimal';
    knownInput.setAttribute('aria-label', 'Patient weight in kg');
    knownInput.min = String(WEIGHT_MIN_KG);
    knownInput.max = String(WEIGHT_MAX_KG);
    knownInput.step = 'any';
    const knownUnit = document.createElement('span');
    knownUnit.className = 'dose-calc-unit';
    knownUnit.textContent = 'kg';
    const knownCalcBtn = document.createElement('button');
    knownCalcBtn.className = 'dose-calc-go-btn';
    knownCalcBtn.textContent = 'Calculate';
    knownRow.appendChild(knownInput);
    knownRow.appendChild(knownUnit);
    knownRow.appendChild(knownCalcBtn);
    knownPanel.appendChild(knownRow);
    // Weight carry-over: NEVER pre-filled. A recent weight (<= 30 min) is offered as a chip the
    // clinician must tap; anything older is not offered at all (could be the previous patient).
    let carriedValue = false; // true while the input holds an accepted carried weight, untouched
    let carryChip = null;
    // With a consult on screen the weight is that consult's: patient-context (possibly another patient) is neither offered nor written here.
    const consult = consultOnScreen();
    const source = consult ? consultFactSource(consult, Date.now()) : null;
    const carried = source ? {} : getFreshPatientContext();
    if (carried.weight !== undefined && carried.weight >= WEIGHT_MIN_KG && carried.weight <= WEIGHT_MAX_KG) {
        const chipWeight = carried.weight;
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'weight-carry-chip';
        const enteredAt = getContextFieldTime('weight');
        chip.textContent = enteredAt !== undefined
            ? `Use ${chipWeight} kg \u00B7 entered ${formatEnteredTime(enteredAt)}`
            : `Use ${chipWeight} kg`;
        chip.addEventListener('click', () => {
            knownInput.value = String(chipWeight);
            carriedValue = true; // accepting a carried value must not renew its timestamp
            knownCalcBtn.click();
        });
        knownPanel.appendChild(chip);
        carryChip = chip;
    }
    // Typed weights are shared with calculators (same bounds as the input: 0.1-300 kg).
    const shareWeight = () => {
        const w = parseFloat(knownInput.value);
        if (source && knownInput.validity.badInput)
            return; // unreadable text is not an emptied box
        if (source && knownInput.value.trim() === '') {
            source.clear('weight');
            return;
        } // emptied inside a consult: the consult has no weight
        if (!(Number.isFinite(w) && w >= WEIGHT_MIN_KG && w <= WEIGHT_MAX_KG))
            return;
        if (!source) {
            setPatientContext({ weight: w });
            return;
        }
        // inside a consult: the consult's weight, only when it differs from the stored one (accepting the pre-fill does not renew its time)
        const cur = source.facts().weight;
        if (inRange('weight', 'kg', w) && (!cur || cur.value !== w)) {
            source.set('weight', { value: w, unit: 'kg', at: Date.now(), source: 'field' });
        }
    };
    // The consult's weight opens in the box, WITHOUT calculating.
    let consultCap = null;
    const dropKnownResult = () => {
        if (resultsEl.dataset.known) {
            resultsEl.innerHTML = '';
            resultsEl.style.display = 'none';
            delete resultsEl.dataset.known;
        }
    };
    const showConsultWeight = () => {
        const stored = source?.facts().weight;
        consultCap?.remove();
        consultCap = null;
        if (!source || !stored || typeof stored.value !== 'number' || stored.unit !== 'kg' || !usableForMark(stored, Date.now())
            || stored.value < WEIGHT_MIN_KG || stored.value > WEIGHT_MAX_KG) {
            knownInput.value = '';
            return;
        }
        knownInput.value = String(stored.value);
        consultCap = consultCaption(stored, Date.now(), 'Clear weight from this consult', () => {
            knownInput.value = '';
            consultCap?.remove();
            consultCap = null;
            dropKnownResult();
            source.clear('weight');
        });
        knownRow.after(consultCap);
    };
    if (source) {
        showConsultWeight();
        // One patient, one weight: a window has a panel for every dose. When the weight changes in any of them (or on the strip), this box
        // follows and a dose worked out from the old weight goes away.
        watchConsultFacts(() => {
            if (isUnsaved(knownInput) || !source.alive())
                return;
            const held = source.facts().weight;
            if (held && parseFloat(knownInput.value) === held.value)
                return;
            if (!held && knownInput.value === '')
                return;
            showConsultWeight();
            dropKnownResult();
        });
    }
    knownInput.addEventListener('input', () => {
        carriedValue = false;
        consultCap?.remove();
        consultCap = null; // typed over: no longer "from this consult"
        // A typed weight supersedes the offer: two different weights must never be in play.
        carryChip?.remove();
        carryChip = null;
    });
    if (source)
        watchEntry(knownInput, shareWeight); // inside a consult: saved when the entry is finished, also without a change event
    else
        knownInput.addEventListener('change', () => {
            if (!carriedValue)
                shareWeight();
        });
    knownCalcBtn.addEventListener('click', () => {
        const w = parseFloat(knownInput.value);
        if (!w || w <= 0)
            return;
        // inside a consult only an edited box is saved (the tap that got here did it): this never writes back a number nobody typed
        if (source)
            finishEntries();
        else if (!carriedValue)
            shareWeight();
        renderDoseResults(resultsEl, calcs, w, '', drugCtx);
        resultsEl.dataset.known = '1'; // from this box, not from a tape colour or an age
    });
    knownInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter')
            knownCalcBtn.click();
    });
    panel.appendChild(knownPanel);
    // --- Broselow Tape Panel ---
    const broselowPanel = document.createElement('div');
    broselowPanel.className = 'dose-calc-input-section';
    broselowPanel.style.display = 'none';
    const broselowContainer = document.createElement('div');
    broselowContainer.className = 'dose-calc-broselow-container';
    const broselowRows = [];
    for (const zone of BROSELOW_ZONES) {
        const row = document.createElement('button');
        row.className = 'dose-calc-broselow-row';
        row.style.background = zone.bgHex;
        row.style.color = zone.textHex;
        if (zone.color === 'White')
            row.style.border = '1px solid #ccc';
        const nameSpan = document.createElement('span');
        nameSpan.className = 'dose-calc-broselow-name';
        nameSpan.textContent = zone.color;
        const infoSpan = document.createElement('span');
        infoSpan.className = 'dose-calc-broselow-info';
        infoSpan.textContent = `${zone.weightMin}\u2013${zone.weightMax} kg (${fmtNum(zone.midpoint)} kg)`;
        row.appendChild(nameSpan);
        row.appendChild(infoSpan);
        row.addEventListener('click', () => {
            broselowRows.forEach(r => r.classList.remove('selected'));
            row.classList.add('selected');
            renderDoseResults(resultsEl, calcs, zone.midpoint, `(Broselow ${zone.color}, ${zone.weightMin}\u2013${zone.weightMax} kg)`, drugCtx);
        });
        broselowRows.push(row);
        broselowContainer.appendChild(row);
    }
    broselowPanel.appendChild(broselowContainer);
    // Length input toggle
    const lengthToggle = document.createElement('button');
    lengthToggle.className = 'dose-calc-broselow-length-toggle';
    lengthToggle.textContent = 'Know their length? Enter cm \u2192';
    const lengthSection = document.createElement('div');
    lengthSection.className = 'dose-calc-broselow-length-section';
    lengthSection.style.display = 'none';
    const lengthRow = document.createElement('div');
    lengthRow.className = 'dose-calc-input-row';
    const lengthInput = document.createElement('input');
    lengthInput.type = 'number';
    lengthInput.className = 'dose-calc-input';
    lengthInput.placeholder = 'cm';
    lengthInput.inputMode = 'decimal';
    lengthInput.setAttribute('aria-label', 'Patient length in cm');
    lengthInput.min = '30';
    lengthInput.max = '200';
    lengthInput.step = 'any';
    const lengthUnit = document.createElement('span');
    lengthUnit.className = 'dose-calc-unit';
    lengthUnit.textContent = 'cm';
    lengthRow.appendChild(lengthInput);
    lengthRow.appendChild(lengthUnit);
    const lengthMatch = document.createElement('div');
    lengthMatch.className = 'dose-calc-broselow-match';
    lengthSection.appendChild(lengthRow);
    lengthSection.appendChild(lengthMatch);
    lengthToggle.addEventListener('click', () => {
        const showing = lengthSection.style.display !== 'none';
        lengthSection.style.display = showing ? 'none' : 'block';
        lengthToggle.textContent = showing ? 'Know their length? Enter cm \u2192' : 'Hide length input';
        if (!showing)
            lengthInput.focus();
    });
    lengthInput.addEventListener('input', () => {
        const raw = parseFloat(lengthInput.value);
        if (isNaN(raw) || raw < 1) {
            lengthMatch.textContent = '';
            broselowRows.forEach(r => r.classList.remove('selected'));
            resultsEl.style.display = 'none';
            return;
        }
        const cm = Math.round(raw);
        const zone = findBroselowZone(cm);
        broselowRows.forEach(r => r.classList.remove('selected'));
        if (!zone) {
            lengthMatch.textContent = cm < 50 ? 'Below Broselow tape range (< 50 cm)' : 'Above Broselow tape range';
            resultsEl.style.display = 'none';
            return;
        }
        const idx = BROSELOW_ZONES.indexOf(zone);
        broselowRows[idx].classList.add('selected');
        lengthMatch.textContent = `\u2192 ${zone.color} zone`;
        renderDoseResults(resultsEl, calcs, zone.midpoint, `(Broselow ${zone.color} from ${fmtNum(cm)} cm)`, drugCtx);
        broselowRows[idx].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    broselowPanel.appendChild(lengthToggle);
    broselowPanel.appendChild(lengthSection);
    panel.appendChild(broselowPanel);
    // --- Unknown Weight (Pediatric) Panel ---
    const unknownPanel = document.createElement('div');
    unknownPanel.className = 'dose-calc-input-section';
    unknownPanel.style.display = 'none';
    const bracketLabel = document.createElement('div');
    bracketLabel.className = 'dose-calc-bracket-label';
    bracketLabel.textContent = 'Select age group:';
    unknownPanel.appendChild(bracketLabel);
    const bracketRow = document.createElement('div');
    bracketRow.className = 'dose-calc-bracket-row';
    const brackets = [
        { key: 'infant', label: '< 1 year', ageLabel: 'Age (months)', min: 0, max: 11 },
        { key: 'child', label: '1\u201310 years', ageLabel: 'Age (years)', min: 1, max: 10 },
        { key: 'adolescent', label: '> 10 years', ageLabel: 'Age (years)', min: 11, max: 18 },
    ];
    let activeBracket = null;
    const bracketBtns = [];
    // Age input row (hidden until bracket selected)
    const ageRow = document.createElement('div');
    ageRow.className = 'dose-calc-input-row';
    ageRow.style.display = 'none';
    const ageInput = document.createElement('input');
    ageInput.type = 'number';
    ageInput.className = 'dose-calc-input dose-calc-input-wide';
    ageInput.inputMode = 'numeric';
    ageInput.setAttribute('aria-label', 'Patient age');
    ageInput.step = '1';
    const ageCalcBtn = document.createElement('button');
    ageCalcBtn.className = 'dose-calc-go-btn';
    ageCalcBtn.textContent = 'Calculate';
    ageRow.appendChild(ageInput);
    ageRow.appendChild(ageCalcBtn);
    for (const b of brackets) {
        const btn = document.createElement('button');
        btn.className = 'dose-calc-bracket-btn';
        btn.textContent = b.label;
        btn.addEventListener('click', () => {
            activeBracket = b.key;
            bracketBtns.forEach(bb => bb.classList.remove('active'));
            btn.classList.add('active');
            ageInput.placeholder = b.key === 'infant' ? 'Age (in months)' : 'Age (in years)';
            ageInput.min = String(b.min);
            ageInput.max = String(b.max);
            ageInput.value = '';
            ageRow.style.display = 'flex';
            resultsEl.style.display = 'none';
            ageInput.focus();
        });
        bracketBtns.push(btn);
        bracketRow.appendChild(btn);
    }
    unknownPanel.appendChild(bracketRow);
    unknownPanel.appendChild(ageRow);
    function calcFromAge() {
        if (!activeBracket)
            return;
        const age = parseFloat(ageInput.value);
        if (isNaN(age) || age < 0)
            return;
        const weightKg = estimateWeight(age, activeBracket);
        const unitLabel = activeBracket === 'infant' ? 'mo' : 'yo';
        renderDoseResults(resultsEl, calcs, weightKg, `(estimated from ${fmtNum(age)} ${unitLabel})`, drugCtx);
    }
    ageCalcBtn.addEventListener('click', calcFromAge);
    ageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter')
            calcFromAge();
    });
    panel.appendChild(unknownPanel);
    // --- Mode toggle logic (3-way) ---
    function activateTab(active, activePanel) {
        [btnKnown, btnBroselow, btnUnknown].forEach(b => b.classList.remove('active'));
        [knownPanel, broselowPanel, unknownPanel].forEach(p => p.style.display = 'none');
        active.classList.add('active');
        activePanel.style.display = 'block';
        resultsEl.style.display = 'none';
    }
    btnKnown.addEventListener('click', () => activateTab(btnKnown, knownPanel));
    btnBroselow.addEventListener('click', () => activateTab(btnBroselow, broselowPanel));
    btnUnknown.addEventListener('click', () => activateTab(btnUnknown, unknownPanel));
    panel.appendChild(resultsEl);
    return panel;
}
// -------------------------------------------------------------------
// Helpers
// -------------------------------------------------------------------
function renderDrugSection(container, heading, items, extraClass) {
    const section = document.createElement('div');
    section.className = 'info-page-section';
    const h = document.createElement('h2');
    h.className = 'info-page-section-heading';
    h.textContent = heading;
    section.appendChild(h);
    const list = document.createElement('div');
    list.className = extraClass ?? '';
    for (const item of items) {
        const p = document.createElement('p');
        p.className = 'info-page-text';
        const mk = document.createElement('span');
        mk.className = 'drug-list-mk';
        mk.setAttribute('aria-hidden', 'true');
        mk.textContent = '\u2022 ';
        p.appendChild(mk);
        // [label](#/route) links render as anchors; everything else stays plain text
        const re = /\[([^\]]*)\]\((#\/(?:info|tree)\/[^)]*)\)/g;
        let last = 0;
        let m;
        while ((m = re.exec(item)) !== null) {
            p.append(item.slice(last, m.index));
            const a = document.createElement('a');
            a.href = m[2];
            a.textContent = m[1];
            p.appendChild(a);
            last = m.index + m[0].length;
        }
        p.append(item.slice(last));
        list.appendChild(p);
    }
    section.appendChild(list);
    container.appendChild(section);
    return list;
}
