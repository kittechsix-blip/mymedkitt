import { obLifetime, fields, clearOB, gtpal, readOB, saveOB, gestation, localDate } from '../services/ob-patient.js';
function el(tag, text = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
}
function button(text, click) {
    const b = el('button', text);
    b.type = 'button';
    b.onclick = click;
    return b;
}
const labels = ['Gravida', 'Para-Term', 'Para-Preterm', 'Para-Abortions', 'Para-Living'];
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
                    const ga = gestation(last.dating);
                    status = ga.weeks + 'w ' + ga.days + 'd · Due ' +
                        new Date(ga.due + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
                        (last.dating.source === 'lmp' ? ' · By last period' : ' · By due date');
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
        const field = (name, input) => {
            const label = el('label', name);
            label.append(input);
            return label;
        };
        const grid = el('div');
        grid.className = 'ob-counts';
        const inputs = fields.map((k, i) => {
            const n = el('input');
            n.type = 'number';
            n.inputMode = 'numeric';
            n.min = '0';
            n.max = '99';
            n.placeholder = '?';
            n.value = String(last?.history[k] ?? '');
            grid.append(field(labels[i], n));
            return n;
        });
        const method = el('select');
        method.append(new Option('Dates unknown', ''), new Option('Established due date', 'edd'), new Option('First day of last period', 'lmp'));
        method.value = last?.dating?.source ?? '';
        const date = el('input');
        date.type = 'date';
        date.value = last?.dating?.date ?? '';
        const dateLabel = field('Date', date);
        const preview = el('output');
        const dating = el('div');
        dating.append(field('Pregnancy dating', method), dateLabel, preview, el('small', 'Last-period dating assumes regular 28-day cycles. This estimate does not change an established due date.'));
        function update() {
            dating.hidden = status.value !== 'pregnant';
            dateLabel.hidden = !method.value;
            date.required = !dating.hidden && !dateLabel.hidden;
            date.disabled = !date.required;
            preview.textContent = '';
            if (date.required && date.value) {
                try {
                    const ga = gestation({ source: method.value === 'edd' ? 'edd' : 'lmp', date: date.value });
                    preview.textContent = ga.weeks + ' weeks ' + ga.days + ' days · Due ' + ga.due;
                }
                catch {
                    preview.textContent = 'Review date and method.';
                }
            }
        }
        method.onchange = () => { date.value = ''; update(); };
        status.onchange = update;
        date.oninput = update;
        update();
        const error = el('div');
        error.setAttribute('role', 'alert');
        const actions = el('div');
        actions.className = 'ob-row';
        const save = el('button', 'Save OB history');
        save.type = 'submit';
        actions.append(button('Cancel', () => render(true)), save);
        const details = el('details');
        const source = el('a', 'Merck Manual · Obstetric history and dating');
        source.href = 'https://www.merckmanuals.com/professional/gynecology-and-obstetrics/approach-to-the-pregnant-woman-and-prenatal-care/evaluation-of-the-obstetric-patient';
        source.target = '_blank';
        source.rel = 'noopener noreferrer';
        details.append(el('summary', 'How to count twins and losses'), el('p', 'Count a twin pregnancy once for Gravida and once for term (≥37 weeks) or preterm (20 to <37 weeks), including stillbirths. Count each living child separately. Abortions includes miscarriages, induced abortions, ectopic and molar pregnancies before 20 weeks.'), source);
        const dates = el('a', 'ACOG · Estimating the due date');
        dates.href = 'https://publications.smfm.org/publications/239-acog-committee-opinion-700-methods-for-estimating-the/';
        const definitions = el('a', 'Obstetric definitions');
        definitions.href = 'https://ecqi.healthit.gov/ecqm/hosp-inpt/2024/cms0334v5';
        for (const link of [dates, definitions]) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            details.append(el('br'), link);
        }
        form.append(el('strong', 'OB history & dating'), field('Current pregnancy', status), dating, el('small', 'Include the current pregnancy in Gravida. Leave unknown counts blank.'), grid, details, el('small', 'Shared in this tab for 30 minutes or until reload. Clear before switching patients. Consult answers are separate.'), error, actions);
        form.onsubmit = event => {
            event.preventDefault();
            if (Date.now() >= draftUntil || last !== readOB()) {
                render(true);
                box.append(el('small', 'History expired. Enter the current history again.'));
                return;
            }
            const history = {};
            fields.forEach((k, i) => { history[k] = inputs[i].value === '' ? null : inputs[i].valueAsNumber; });
            try {
                saveOB({ history, status: status.value, dating: date.required ?
                        { source: method.value === 'edd' ? 'edd' : 'lmp', date: date.value } : undefined });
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
