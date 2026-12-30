import { ivfEvents, fundalLandmarks, scanComparison, obLifetime, fields, clearOB, gtpal, readOB, saveOB, gestation, localDate } from '../services/ob-patient.js';
export function el(tag, text = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
}
export function button(text, click) {
    const b = el('button', text);
    b.type = 'button';
    b.onclick = click;
    return b;
}
const labels = ['Gravida', 'Para-Term', 'Para-Preterm', 'Para-Abortions', 'Para-Living'];
export function datingParts(d) {
    const ga = gestation(d);
    const age = ga.weeks + 'w ' + ga.days + 'd';
    const due = new Date(ga.due + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    if (d.source === 'estimate') {
        if (d.mode === 'fundus')
            return { age: '≈' + ga.weeks + 'w', due: '', source: 'Fundus at ' + fundalLandmarks[d.landmark].label.toLowerCase(), estimate: true };
        return { age: '≈' + age, due, source: 'Stated GA', estimate: true };
    }
    const source = d.source === 'ivf' ? 'IVF · ' + ivfEvents[d.event].label :
        d.source === 'us' ? (d.mode === 'crl' ? 'U/S · CRL' : 'U/S · Report') :
            d.source === 'lmp' ? 'LMP' : 'Established EDC';
    return { age, due, source, estimate: false };
}
export function describeDating(d) {
    const { age, due, source, estimate } = datingParts(d);
    if (estimate)
        return 'Estimate ' + age + (due ? ' · Approx. EDC ' + due : '') + ' · ' + source;
    return age + ' · EDC ' + due + ' · ' + source;
}
/** Scan-to-LMP comparison, and the warning before an established date is replaced. */
export function datingNotes(d, saved) {
    const notes = [];
    if (d.source === 'us' && d.lmp)
        notes.push(scanComparison(d));
    if (saved && (saved.source === 'edd' || saved.source === 'ivf') && (saved.source !== d.source || saved.date !== d.date || (saved.source === 'ivf' && d.source === 'ivf' && saved.event !== d.event)))
        notes.push('Saving replaces the prior dating. Confirm the established EDC before changing it.');
    return notes;
}
export function countInput(value) {
    const n = el('input');
    n.type = 'number';
    n.inputMode = 'numeric';
    n.min = '0';
    n.max = '99';
    n.placeholder = '?';
    n.value = String(value ?? '');
    return n;
}
/** A blank box is an unknown count, never zero. */
export function readCounts(inputs) {
    const history = {};
    fields.forEach((k, i) => { history[k] = inputs[i].value === '' && !inputs[i].validity.badInput ? null : inputs[i].valueAsNumber; });
    return history;
}
/** The counting and dating notes with their sources, closed until opened. */
export function countingNotes(title) {
    const details = el('details');
    const source = el('a', 'Merck Manual · Obstetric history and dating');
    source.href = 'https://www.merckmanuals.com/professional/gynecology-and-obstetrics/approach-to-the-pregnant-woman-and-prenatal-care/evaluation-of-the-obstetric-patient';
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    details.append(el('summary', title), el('p', 'Count a twin pregnancy once for Gravida and once for term (≥37 weeks) or preterm (20 to <37 weeks), including stillbirths. Count each living child separately. Abortions includes miscarriages, induced abortions, ectopic and molar pregnancies before 20 weeks.'), source);
    const dates = el('a', 'ACOG · Estimating the due date');
    dates.href = 'https://publications.smfm.org/publications/239-acog-committee-opinion-700-methods-for-estimating-the/';
    const definitions = el('a', 'Obstetric definitions');
    definitions.href = 'https://ecqi.healthit.gov/ecqm/hosp-inpt/2024/cms0334v5';
    const crlSource = el('a', 'Robinson–Fleming · Crown-rump length');
    crlSource.href = 'https://pubmed.ncbi.nlm.nih.gov/1182090/';
    const fundalSource = el('a', 'Fundal landmarks · Skilled birth attendance, p. 33');
    fundalSource.href = 'https://nhm.gov.in/images/pdf/programmes/maternal-health/guidelines/sba_guidelines_for_skilled_attendance_at_birth.pdf#page=33';
    for (const link of [dates, definitions, crlSource, fundalSource]) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        details.append(el('br'), link);
    }
    return details;
}
function field(name, input) {
    const label = el('label', name);
    label.append(input);
    return label;
}
/** `calculator`: the six ways of dating in one row with LMP picked, and the caller draws the result. */
export function datingEditor(saved, calculator) {
    const root = el('div');
    root.className = 'ob-dating';
    const panel = el('div');
    const preview = el('output');
    preview.setAttribute('aria-live', 'polite');
    let ready = false;
    let method = saved?.source ?? (calculator ? 'lmp' : undefined);
    const scan = saved?.source === 'us' ? saved : undefined;
    const ivf = saved?.source === 'ivf' ? saved : undefined;
    const estimate = saved?.source === 'estimate' ? saved : undefined;
    let usMode = scan?.mode ?? 'report';
    let estimateMode = estimate?.mode ?? 'stated';
    let anchor = estimate?.date ?? localDate();
    function dateInput(value = '', future = false) {
        const input = el('input');
        input.type = 'date';
        input.value = value;
        if (!future)
            input.max = localDate();
        return input;
    }
    const period = dateInput(saved?.source === 'lmp' ? saved.date : scan?.lmp);
    const edc = dateInput(saved?.source === 'edd' ? saved.date : '', true);
    const scanDate = dateInput(scan?.date);
    const eventDate = dateInput(ivf?.date);
    const event = el('select');
    event.append(new Option('Select IVF event', ''));
    for (const [key, value] of Object.entries(ivfEvents))
        event.append(new Option(value.label, key));
    event.value = ivf?.event ?? '';
    const landmark = el('select');
    landmark.append(new Option('Select fundal level', ''));
    for (const [key, value] of Object.entries(fundalLandmarks))
        landmark.append(new Option(value.label + ' · ≈' + value.weeks + 'w', key));
    landmark.value = estimate?.mode === 'fundus' ? estimate.landmark : '';
    function numberInput(min, max, value) {
        const input = el('input');
        input.type = 'number';
        input.inputMode = 'numeric';
        input.min = String(min);
        input.max = String(max);
        input.value = String(value ?? '');
        return input;
    }
    const crl = numberInput(10, 84, scan?.mode === 'crl' ? scan.mm : undefined);
    crl.step = 'any';
    crl.inputMode = 'decimal';
    function ageFields(age) {
        const row = el('div');
        row.className = 'ob-age';
        const weeks = numberInput(0, 44, age?.weeks);
        const days = numberInput(0, 6, age?.days);
        days.placeholder = '0';
        row.append(field('Weeks', weeks), field('Days', days));
        return { row, read: () => ({ weeks: weeks.valueAsNumber, days: days.value === '' ? 0 : days.valueAsNumber }) };
    }
    const reported = ageFields(scan?.mode === 'report' ? scan : undefined);
    const stated = ageFields(estimate?.mode === 'stated' ? estimate : undefined);
    function read() {
        switch (method) {
            case undefined: return undefined;
            case 'lmp': return { source: method, date: period.value };
            case 'edd': return { source: method, date: edc.value };
            case 'ivf': return { source: method, date: eventDate.value, event: event.value };
            case 'us': {
                const common = { source: method, date: scanDate.value, lmp: period.value || undefined };
                return usMode === 'report' ? { ...common, mode: usMode, ...reported.read() } : { ...common, mode: usMode, mm: crl.valueAsNumber };
            }
            case 'estimate':
                return estimateMode === 'stated' ? { source: method, date: anchor, mode: estimateMode, ...stated.read() } :
                    { source: method, date: anchor, mode: estimateMode, landmark: landmark.value };
        }
    }
    const hasInput = () => Array.from(panel.querySelectorAll('input,select')).some(input => input.value || input.validity?.badInput);
    function refresh() {
        preview.textContent = '';
        try {
            const d = read();
            if (!d)
                return;
            preview.append(el('strong', describeDating(d)));
            for (const note of datingNotes(d, saved))
                preview.append(el('small', note));
        }
        catch (error) {
            if (hasInput())
                preview.textContent = error.message;
        }
        finally {
            if (ready)
                calculator?.onChange();
        }
    }
    function choices(label, values, active, select) {
        const row = el('div');
        row.className = 'ob-choices';
        row.setAttribute('role', 'group');
        row.setAttribute('aria-label', label);
        for (const [key, text] of values) {
            const control = button(text, () => {
                select(key);
                for (const b of row.querySelectorAll('button'))
                    b.setAttribute('aria-pressed', String(b === control));
                draw();
                if (!control.isConnected)
                    panel.querySelector('button[aria-pressed=true]')?.focus();
            });
            control.setAttribute('aria-pressed', String(key === active));
            row.append(control);
        }
        return row;
    }
    const methods = choices('Dating method', calculator ? [['lmp', 'LMP'], ['stated', 'GA today'], ['edd', 'EDC'], ['us', 'U/S'], ['ivf', 'IVF'], ['fundus', 'Fundus']]
        : [['lmp', 'LMP'], ['us', 'U/S'], ['edd', 'EDC'], ['ivf', 'IVF'], ['estimate', 'Estimate']], calculator && method === 'estimate' ? estimateMode : method, key => {
        if (key === 'stated' || key === 'fundus') {
            method = 'estimate';
            estimateMode = key;
        }
        else
            method = key;
    });
    const clear = button('Clear dating', () => {
        method = undefined;
        for (const input of [period, edc, scanDate, eventDate, event, crl, landmark,
            ...reported.row.querySelectorAll('input'), ...stated.row.querySelectorAll('input')]) {
            input.value = '';
        }
        usMode = 'report';
        estimateMode = 'stated';
        anchor = localDate();
        for (const b of methods.querySelectorAll('button'))
            b.setAttribute('aria-pressed', 'false');
        draw();
        methods.querySelector('button')?.focus();
    });
    function draw() {
        panel.replaceChildren();
        clear.hidden = !method;
        switch (method) {
            case 'lmp':
                panel.append(field('First day of last menstrual period', period), el('small', 'Assumes regular 28-day cycles. Use EDC if a due date is established.'));
                break;
            case 'edd':
                panel.append(field('Established due date (EDC / EDD)', edc));
                break;
            case 'ivf':
                panel.append(field('IVF event', event), field('Transfer or retrieval date', eventDate), el('small', 'Day-5 transfer + 261 days · Day-3 + 263 · Retrieval + 266. For a frozen embryo, use transfer date and embryo age.'));
                break;
            case 'us':
                panel.append(field('Ultrasound date', scanDate), choices('Ultrasound input', [['report', 'GA at scan'], ['crl', 'CRL (mm)']], usMode, key => { usMode = key; }), usMode === 'report' ? reported.row : field('Crown-rump length (10–84 mm)', crl), field('LMP for comparison (optional)', period), el('small', 'Use the earliest reliable scan. Enter an established ultrasound due date under EDC.'));
                break;
            case 'estimate':
                if (!calculator)
                    panel.append(choices('Estimate from', [['stated', 'Stated GA'], ['fundus', 'Fundal level']], estimateMode, key => { estimateMode = key; }));
                panel.append(estimateMode === 'stated' ? el('strong', 'Gestational age today') : el('strong', 'Fundal landmark'), estimateMode === 'stated' ? stated.row : field('Fundus at', landmark), el('small', 'Approximate only. Confirm dating with records or ultrasound.' +
                    (calculator && estimateMode === 'stated' ? '' : ' Fundal level does not establish a due date.')));
                break;
            default: panel.append(el('small', 'Choose a dating method or leave dates unknown.'));
        }
        refresh();
    }
    panel.oninput = () => {
        if (method === 'estimate')
            anchor = localDate();
        refresh();
    };
    panel.onchange = refresh;
    const heading = el('div');
    heading.className = 'ob-row';
    heading.append(el('strong', 'Pregnancy dating'), clear);
    if (calculator)
        root.append(methods, panel);
    else
        root.append(heading, methods, panel, preview);
    draw();
    ready = true;
    return { root, read, hasInput };
}
function calculatorLink() {
    const link = el('a', 'Open calculator');
    link.className = 'ob-calc-link';
    link.href = '#/calculator/ob-calculator';
    return link;
}
export function obPanel() {
    const box = el('section');
    box.className = 'ob-history';
    box.setAttribute('aria-label', 'Current OB history');
    let draftUntil = Infinity;
    let last = readOB();
    let day = localDate();
    function render(focus = false) {
        draftUntil = Infinity;
        last = readOB();
        day = localDate();
        const top = el('div');
        top.className = 'ob-row';
        const edit = button(last ? 'Edit history' : 'Add OB history', editor);
        const title = el('strong', last ? 'Current OB history' : 'OB history & dating');
        top.append(title, edit);
        box.replaceChildren(top);
        if (last) {
            const summary = el('div');
            summary.className = 'ob-summary';
            summary.append(el('strong', gtpal(last.history)));
            let status = last.status === 'pregnant' ? 'Pregnant · dates unknown' :
                last.status === 'not-pregnant' ? 'Not currently pregnant' : 'Pregnancy status unknown';
            if (last.dating) {
                try {
                    status = describeDating(last.dating);
                }
                catch {
                    status = 'Review pregnancy dates';
                }
            }
            summary.append(el('span', status));
            const bottom = el('div');
            bottom.className = 'ob-row';
            bottom.append(el('small', 'Shared across OB consults · Verify patient'), button('Clear OB history', () => {
                clearOB();
                render(true);
            }));
            box.append(summary, bottom);
        }
        if (focus)
            edit.focus();
    }
    function editor() {
        if (last !== readOB()) {
            render(true);
            return;
        }
        draftUntil = Date.now() + obLifetime;
        const form = el('form');
        form.autocomplete = 'off';
        const status = el('select');
        status.append(new Option('Unknown', 'unknown'), new Option('Pregnant', 'pregnant'), new Option('Not currently pregnant', 'not-pregnant'));
        status.value = last?.status ?? 'unknown';
        const grid = el('div');
        grid.className = 'ob-counts';
        const inputs = fields.map((k, i) => {
            const n = countInput(last?.history[k]);
            grid.append(field(labels[i], n));
            return n;
        });
        const dating = datingEditor(last?.dating);
        const update = () => {
            dating.root.hidden = status.value !== 'pregnant';
            for (const input of dating.root.querySelectorAll('input,select'))
                input.disabled = dating.root.hidden;
        };
        status.onchange = update;
        update();
        const error = el('div');
        form.addEventListener('input', () => { error.textContent = ''; });
        form.addEventListener('click', () => { error.textContent = ''; });
        error.setAttribute('role', 'alert');
        const actions = el('div');
        actions.className = 'ob-row';
        const save = el('button', 'Save OB history');
        save.type = 'submit';
        actions.append(button('Cancel', () => render(true)), save);
        const details = countingNotes('Counting, dating and sources');
        const head = el('div');
        head.className = 'ob-row';
        head.append(el('strong', 'OB history & dating'), calculatorLink());
        form.append(head, field('Current pregnancy', status), dating.root, el('small', 'Include the current pregnancy in Gravida. Leave unknown counts blank.'), grid, details, el('small', 'Shared in this tab for 30 minutes or until reload. Clear before switching patients. Consult answers are separate.'), error, actions);
        form.onsubmit = event => {
            event.preventDefault();
            if (Date.now() >= draftUntil || last !== readOB()) {
                render(true);
                box.append(el('small', 'History expired. Enter the current history again.'));
                return;
            }
            const history = readCounts(inputs);
            try {
                saveOB({ history, status: status.value, dating: status.value === 'pregnant' ? dating.read() : undefined });
                render(true);
            }
            catch (e) {
                error.textContent = e.message;
            }
        };
        box.replaceChildren(form);
        status.focus();
    }
    render();
    const refresh = () => {
        if (!box.isConnected) {
            window.clearInterval(timer);
            window.removeEventListener('pageshow', refresh);
            document.removeEventListener('visibilitychange', refresh);
            return;
        }
        if (Date.now() >= draftUntil || readOB() !== last || (day !== localDate() && !box.querySelector('form')))
            render();
    };
    const timer = window.setInterval(refresh, 10000);
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', refresh);
    return box;
}
