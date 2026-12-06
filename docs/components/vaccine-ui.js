import { VACCINE_CATALOG, VACCINE_RISKS, VACCINE_REVIEW_DATE, getVaccineRecommendations } from './vaccine-engine.js';
const CSS = `
.vax{max-width:780px;margin:auto;color:#242321;line-height:1.5;padding-bottom:24px;--vax-accent:#793b27;--vax-line:#d8c4af}
.vax *{box-sizing:border-box}.vax h2,.vax h3,.vax p{margin:0}.vax button,.vax input,.vax select{font:inherit}.vax button,.vax summary,.vax input,.vax select{touch-action:manipulation}.vax :focus-visible{outline:3px solid #793b27;outline-offset:3px}
.vax-hero{padding:20px;background:linear-gradient(125deg,#fffaf3,#eee0cf);border:1px solid var(--vax-line);border-radius:12px;margin-bottom:16px;box-shadow:0 5px 18px #39241312}.vax-eyebrow{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;color:#793b27}.vax-hero h2{font:600 28px/1.15 var(--font-serif,Georgia);margin:6px 0 10px}.vax-muted{color:#625b52;font-size:14px}.vax-tabs{display:flex;gap:8px;margin:16px 0}.vax-tab{flex:1;min-height:48px;border:1px solid var(--vax-line);border-radius:8px;padding:10px;background:#fffaf4;color:#50382a;font-weight:700!important;white-space:normal}.vax-tab[aria-pressed=true]{background:#793b27;color:white;border-color:#793b27;box-shadow:inset 0 1px 0 #ffffff30,0 3px 8px #301c1a22}
.vax-panel{padding:16px;border:1px solid var(--vax-line);background:#fffcf8;border-radius:10px}.vax-label{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:700;color:#44362b}.vax-fields{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0}.vax input[type=number],.vax input[type=search],.vax select{width:100%;min-width:0;min-height:48px;border:1px solid #b69d83;background:#fff;border-radius:6px;padding:10px;color:#242321}.vax input[type=search]{margin-bottom:12px}.vax-history{margin-bottom:16px}.vax-risk{border-top:1px solid var(--vax-line);margin-top:12px;padding-top:6px}.vax summary{min-height:48px;cursor:pointer}.vax-risk summary{padding:12px 0;font-weight:700;color:#793b27}.vax-riskgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 0 12px}.vax-check{display:flex;align-items:flex-start;gap:10px;min-height:48px;padding:10px;border:1px solid var(--vax-line);border-radius:6px;background:#fff;font-size:14px;cursor:pointer}.vax-check input{width:20px;height:20px;flex:none;accent-color:#793b27;margin-top:1px}.vax-check:has(input:checked){border-color:#793b27;background:#f6ebde}.vax-primary{display:block;width:100%;min-height:48px;border:0;border-radius:7px;background:#793b27;color:#fff;font-weight:700!important;padding:12px;margin-top:16px}.vax-reset{background:none;border:0;color:#793b27;text-decoration:underline;min-height:44px;padding:8px}.vax-actionrow{display:flex;justify-content:space-between;gap:12px;align-items:center}.vax-error{color:#9e2020;font-weight:700;margin-top:10px!important}.vax-notice{border-left:4px solid #9b6c24;background:#fff3da;padding:12px;margin:12px 0;border-radius:3px;font-size:14px}.vax-results{margin-top:20px}.vax-results>h3{font:600 23px/1.25 var(--font-serif,Georgia);margin-bottom:8px}.vax-count{font-size:14px;color:#625b52;margin:12px 0!important}.vax-card{background:#fffdf9;border:1px solid var(--vax-line);border-radius:9px;margin:10px 0;box-shadow:0 3px 9px #3924130a;overflow:hidden}.vax-card summary{padding:15px;list-style:none;display:block}.vax-card summary::-webkit-details-marker{display:none}.vax-cardhead{display:flex;gap:12px;align-items:center;justify-content:space-between}.vax-cardhead h3{font-size:18px;line-height:1.3;overflow-wrap:anywhere}.vax-expand{flex:none;font-size:22px;color:#793b27}.vax-card[open] .vax-expand{transform:rotate(45deg)}.vax-card summary p{font-size:14px;margin-top:8px}.vax-badge{display:inline-block;font-size:11px;line-height:1.3;font-weight:800;letter-spacing:.03em;text-transform:uppercase;padding:4px 7px;border-radius:4px;background:#e9eee6;color:#355137;margin-bottom:7px}.vax-badge-shared{background:#e8edf5;color:#344b72}.vax-badge-risk,.vax-badge-catch-up{background:#f6ead4;color:#75531d}.vax-badge-defer{background:#f9e7e4;color:#942c26}.vax-body{padding:0 15px 16px;border-top:1px solid #eee2d5}.vax-body h4{font-size:14px;margin:14px 0 4px;color:#793b27}.vax-body p{font-size:15px}.vax-body a{display:block;color:#793b27;text-decoration:underline;padding:8px 0;min-height:40px;overflow-wrap:anywhere}.vax-filters{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px}.vax-filter{min-height:44px;padding:8px 12px;border:1px solid var(--vax-line);border-radius:6px;background:#fff;color:#50382a;white-space:normal}.vax-filter[aria-pressed=true]{background:#793b27;color:#fff;border-color:#793b27}.vax-empty{padding:20px;border:1px dashed var(--vax-line);border-radius:8px;text-align:center}.vax-foot{margin-top:20px!important;font-size:12px;color:#625b52}.vax[hidden],.vax [hidden]{display:none!important}@media(max-width:420px){.vax-hero{padding:16px}.vax-panel{padding:12px}.vax-riskgrid{grid-template-columns:1fr}.vax-tab{padding:8px;font-size:14px!important}}
`;
const STATUS = { routine: 'Routine recommendation', 'catch-up': 'Review catch-up', risk: 'Risk-based recommendation', shared: 'Individual decision', defer: 'Do not give without review' };
const BANDS = [['all', 'All ages'], ['infant', 'Birth–11 months'], ['child', '1–10 years'], ['adolescent', '11–18 years'], ['adult', '19–64 years'], ['older', '65+ years']];
function el(tag, className = '', text = '') {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
}
function vaccineCard(vaccine, reason, status) {
    const card = el('details', 'vax-card');
    const summary = el('summary');
    if (status)
        summary.append(el('span', `vax-badge vax-badge-${status}`, STATUS[status] ?? status));
    else
        summary.append(el('span', 'vax-badge', vaccine.group));
    const heading = el('div', 'vax-cardhead');
    const plus = el('span', 'vax-expand', '+');
    plus.setAttribute('aria-hidden', 'true');
    heading.append(el('h3', '', vaccine.name), plus);
    summary.append(heading, el('p', '', reason ?? vaccine.summary));
    const body = el('div', 'vax-body');
    body.append(el('h4', '', 'Recommendation and schedule'), el('p', '', vaccine.schedule), el('h4', '', 'Before administration'), el('p', '', vaccine.cautions), el('h4', '', 'CDC sources'));
    for (const source of vaccine.sources) {
        const link = el('a', '', source.title);
        link.href = source.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        body.append(link);
    }
    card.append(summary, body);
    return card;
}
export function mountVaccine(container) {
    const root = el('section', 'vax');
    root.setAttribute('aria-label', 'Vaccine reference and recommendation tool');
    const style = el('style');
    style.textContent = CSS;
    root.append(style);
    const hero = el('header', 'vax-hero');
    hero.append(el('p', 'vax-eyebrow', 'Recommendation → record review → dose'), el('p', '', 'Check the vaccination record before deciding which dose is due.'));
    root.append(hero);
    const tabs = el('div', 'vax-tabs');
    tabs.setAttribute('aria-label', 'Vaccine view');
    const browseButton = el('button', 'vax-tab', 'Browse all vaccines');
    const patientButton = el('button', 'vax-tab', 'Check by age & risk');
    for (const b of [browseButton, patientButton])
        b.type = 'button';
    tabs.append(browseButton, patientButton);
    root.append(tabs);
    const browse = el('section');
    browse.setAttribute('aria-label', 'All vaccine recommendations');
    const searchLabel = el('label', 'vax-label', 'Find a vaccine');
    const search = el('input');
    search.type = 'search';
    search.placeholder = 'Name or disease, e.g. shingles';
    searchLabel.append(search);
    browse.append(searchLabel);
    const filters = el('div', 'vax-filters');
    filters.setAttribute('aria-label', 'Age group');
    const list = el('div');
    const count = el('p', 'vax-count');
    count.setAttribute('aria-live', 'polite');
    let band = 'all';
    const filterButtons = BANDS.map(([id, label]) => {
        const button = el('button', 'vax-filter', label);
        button.type = 'button';
        button.addEventListener('click', () => { band = id; renderBrowse(); });
        filters.append(button);
        return { id, button };
    });
    function renderBrowse() {
        const query = search.value.trim().toLowerCase();
        const matches = VACCINE_CATALOG.filter(v => (band === 'all' || v.ageBands.some(b => b === band)) && `${v.name} ${v.summary} ${v.schedule}`.toLowerCase().includes(query));
        filterButtons.forEach(({ id, button }) => button.setAttribute('aria-pressed', String(id === band)));
        count.textContent = `${matches.length} recommendations • Tap a card for schedule, precautions and sources.`;
        list.replaceChildren(...matches.map(v => vaccineCard(v)));
        if (!matches.length)
            list.append(el('p', 'vax-empty', 'No matching vaccines. Try another name or choose All ages.'));
    }
    search.addEventListener('input', renderBrowse);
    browse.append(filters, count, list);
    renderBrowse();
    const patient = el('section');
    patient.setAttribute('aria-label', 'Age and risk assessment');
    const form = el('form', 'vax-panel');
    form.append(el('h3', '', 'Who is in front of you?'), el('p', 'vax-muted', 'No names or dates of birth. Entries remain only in this open tool.'));
    const fields = el('div', 'vax-fields');
    const ageLabel = el('label', 'vax-label', 'Age');
    const age = el('input');
    age.type = 'number';
    age.min = '0';
    age.step = 'any';
    age.required = true;
    age.placeholder = 'Enter age';
    ageLabel.append(age);
    const unitLabel = el('label', 'vax-label', 'Age unit');
    const unit = el('select');
    for (const [value, label] of [['years', 'Years'], ['months', 'Months']]) {
        const o = el('option', '', label);
        o.value = value;
        unit.append(o);
    }
    unitLabel.append(unit);
    fields.append(ageLabel, unitLabel);
    form.append(fields);
    const historyLabel = el('label', 'vax-label vax-history', 'Vaccination record');
    const history = el('select');
    for (const [value, label] of [['unknown', 'Unknown or incomplete records'], ['available', 'Records available for review']]) {
        const o = el('option', '', label);
        o.value = value;
        history.append(o);
    }
    historyLabel.append(history);
    form.append(historyLabel);
    const risks = new Set();
    function riskCheck(id, label) {
        const wrapper = el('label', 'vax-check');
        const checkbox = el('input');
        checkbox.type = 'checkbox';
        checkbox.addEventListener('change', () => { if (checkbox.checked)
            risks.add(id);
        else
            risks.delete(id); clearResult(); });
        wrapper.append(checkbox, el('span', '', label));
        return wrapper;
    }
    const majorRisks = el('div', 'vax-riskgrid');
    for (const risk of VACCINE_RISKS.filter(r => r.id === 'pregnancy' || r.id === 'immunocompromised'))
        majorRisks.append(riskCheck(risk.id, risk.label));
    form.append(majorRisks);
    const moreRisks = el('details', 'vax-risk');
    moreRisks.append(el('summary', '', 'Other conditions, exposure & travel'));
    const riskGrid = el('div', 'vax-riskgrid');
    for (const risk of VACCINE_RISKS.filter(r => r.id !== 'pregnancy' && r.id !== 'immunocompromised'))
        riskGrid.append(riskCheck(risk.id, risk.label));
    moreRisks.append(riskGrid);
    form.append(moreRisks);
    const submit = el('button', 'vax-primary', 'Show recommendations');
    submit.type = 'submit';
    form.append(submit);
    const actionRow = el('div', 'vax-actionrow');
    const reset = el('button', 'vax-reset', 'Clear patient');
    reset.type = 'button';
    actionRow.append(el('p', 'vax-muted', 'Eligibility, not a dose order.'), reset);
    form.append(actionRow);
    const error = el('p', 'vax-error');
    error.setAttribute('role', 'alert');
    form.append(error);
    const results = el('section', 'vax-results');
    results.setAttribute('aria-label', 'Vaccine recommendations');
    results.tabIndex = -1;
    function clearResult() { results.replaceChildren(); error.textContent = ''; }
    [age, unit, history].forEach(input => input.addEventListener('input', clearResult));
    reset.addEventListener('click', () => { form.reset(); risks.clear(); moreRisks.open = false; clearResult(); age.focus(); });
    form.addEventListener('submit', event => {
        event.preventDefault();
        clearResult();
        const profile = { age: Number(age.value), ageUnit: unit.value, risks: [...risks], history: history.value };
        const result = getVaccineRecommendations(profile);
        if (!age.value || !result.valid) {
            error.textContent = result.error ?? 'Enter an age to continue.';
            return;
        }
        results.append(el('h3', '', `Recommendations for age ${age.value} ${unit.value}`), el('p', 'vax-muted', 'Review prior doses, minimum intervals, allergies and current clinical status before administering. This tool does not calculate an exact catch-up series.'));
        for (const notice of result.notices)
            results.append(el('p', 'vax-notice', notice));
        results.append(el('p', 'vax-count', `${result.recommendations.length} recommendations to review`));
        for (const recommendation of result.recommendations)
            results.append(vaccineCard(recommendation.vaccine, recommendation.reason, recommendation.status));
        if (!result.recommendations.length)
            results.append(el('p', 'vax-empty', 'No age- or risk-based recommendations returned. Review the full schedule and documented vaccine history.'));
        results.focus({ preventScroll: true });
        results.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
    patient.append(form, results);
    function show(mode) { browse.hidden = mode !== 'browse'; patient.hidden = mode !== 'patient'; browseButton.setAttribute('aria-pressed', String(mode === 'browse')); patientButton.setAttribute('aria-pressed', String(mode === 'patient')); }
    browseButton.addEventListener('click', () => show('browse'));
    patientButton.addEventListener('click', () => show('patient'));
    root.append(browse, patient, el('p', 'vax-foot', `CDC sources reviewed ${VACCINE_REVIEW_DATE}. Routine, catch-up, shared-decision and risk-based recommendations are distinct. Travel and outbreak recommendations require destination- and exposure-specific review.`));
    show('browse');
    container.append(root);
}
export const VACCINE_CALCULATOR = {
    id: 'vaccine', title: 'Vaccine', subtitle: 'CDC vaccines • all ages • catch-up • age/risk calculator',
    description: '',
    fields: [], results: [], thresholdNote: 'Clinical decision support. Verify current CDC guidance and product-specific eligibility. No patient information is stored.',
    citations: ['CDC. Child and Adolescent Immunization Schedule.', 'CDC. Adult Immunization Schedule.'],
    customRender: container => mountVaccine(container),
};
