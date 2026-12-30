import { button, countInput, countingNotes, datingEditor, datingNotes, datingParts, el, readCounts } from './ob-patient.js';
import { clearOB, fields, obLifetime, parity, readOB, saveOB, validateOB } from '../services/ob-patient.js';
const countNames = ['Gravida', 'Term', 'Preterm', 'Abortions', 'Living'];
export function mountOB(container) {
    const box = el('div');
    box.className = 'obc';
    container.append(box);
    let last = readOB();
    let draftUntil = Infinity;
    let stale = () => false;
    function render(message = '') {
        last = readOB();
        draftUntil = Infinity;
        const saved = last;
        const note = el('p', message || (saved ? 'Filled from the OB history saved in this tab. Check that this is your patient.' : ''));
        note.className = 'obc-note';
        note.setAttribute('role', 'status');
        const result = el('output');
        result.className = 'obc-result';
        result.setAttribute('aria-live', 'polite');
        const notPregnant = el('input');
        notPregnant.type = 'checkbox';
        notPregnant.checked = saved?.status === 'not-pregnant';
        const dating = datingEditor(saved?.dating, { onChange: () => update() });
        dating.root.classList.add('obc-dating');
        const counts = el('div');
        counts.className = 'obc-counts';
        const inputs = fields.map((key, i) => {
            const input = countInput(saved?.history[key]);
            input.setAttribute('aria-label', countNames[i]);
            input.onfocus = () => input.select();
            const step = (by) => {
                if (stale())
                    return;
                const now = input.value === '' ? null : input.valueAsNumber;
                // From "?": plus is 1, minus is 0. Minus again from 0 goes back to "?".
                const next = now === null || !Number.isFinite(now) ? Math.max(by, 0) : now + by;
                input.value = next < 0 ? '' : String(Math.min(next, 99));
                changed();
            };
            const column = el('div');
            column.className = 'obc-count';
            const up = button('+', () => step(1));
            up.setAttribute('aria-label', 'Add one, ' + countNames[i]);
            const down = button('−', () => step(-1));
            down.setAttribute('aria-label', 'Subtract one, ' + countNames[i]);
            column.append(el('span', countNames[i]), up, input, down);
            counts.append(column);
            return input;
        });
        const status = (dates) => notPregnant.checked ? 'not-pregnant' : !dates && saved?.status === 'unknown' ? 'unknown' : 'pregnant';
        /** The dates as typed: none, usable, or the reason they are not. */
        function dates() {
            if (notPregnant.checked)
                return {};
            try {
                const value = dating.read();
                if (!value)
                    return {};
                datingParts(value);
                return { value };
            }
            catch (error) {
                return dating.hasInput() ? { error: error.message } : {};
            }
        }
        function update() {
            dating.root.hidden = notPregnant.checked;
            const { value, error } = dates();
            const history = readCounts(inputs);
            const age = el('div');
            age.className = 'obc-age';
            if (value) {
                const parts = datingParts(value);
                age.append(el('strong', parts.age), el('span', parts.due ? (parts.estimate ? 'Approx. due ' : 'Due ') + parts.due : 'No due date from fundal level'), el('small', parts.estimate ? 'Estimate · ' + parts.source : parts.source));
            }
            else {
                age.append(el('strong', '?'), el('span', notPregnant.checked ? 'Not currently pregnant' : 'Gestational age'), el('small', notPregnant.checked ? '' : 'Enter a date or GA'));
            }
            const gp = el('div');
            gp.className = 'obc-gp';
            if (fields.every(key => history[key] === null)) {
                gp.classList.add('obc-gp-empty');
                gp.append(el('strong', 'G and P'), el('small', 'Add counts below'));
            }
            else {
                const letters = el('div');
                letters.className = 'obc-letters';
                letters.append(...fields.slice(1).map((key, i) => el('small', countNames[i + 1] + ' ' + (history[key] ?? '?'))));
                gp.append(el('strong', parity(history)), letters);
            }
            result.replaceChildren(age, gp);
            const problems = error ? [error] : [];
            try {
                if (fields.some(key => history[key] !== null))
                    validateOB({ history, status: status(value) });
            }
            catch (e) {
                problems.push(e.message);
            }
            for (const text of problems) {
                const p = el('p', text);
                p.className = 'obc-error';
                result.append(p);
            }
            for (const text of value ? datingNotes(value, saved?.dating) : []) {
                const p = el('p', text);
                p.className = 'obc-caution';
                result.append(p);
            }
            result.append(note);
        }
        function changed() {
            if (draftUntil === Infinity)
                draftUntil = Date.now() + obLifetime;
            note.textContent = saved ? 'Changed here. Tap Use in OB consults to update the saved history.' : '';
            update();
        }
        stale = () => {
            if (Date.now() < draftUntil && readOB() === last)
                return false;
            render('Cleared: the OB history expired or changed. Check the patient and enter it again.');
            return true;
        };
        const use = button('Use in OB consults', () => {
            if (stale())
                return;
            const { value, error } = dates();
            const history = readCounts(inputs);
            try {
                if (error)
                    throw new Error(error);
                if (!value && !notPregnant.checked && fields.every(key => history[key] === null))
                    throw new Error('Enter a date or a count first.');
                saveOB({ history, status: status(value), dating: value });
                render('Saved for the OB consults for 30 minutes.');
            }
            catch (e) {
                note.textContent = e.message;
            }
        });
        use.className = 'obc-use';
        const clear = button('Clear', () => {
            clearOB();
            render('Cleared, including the OB consult history.');
        });
        const actions = el('div');
        actions.className = 'obc-actions';
        actions.append(use, clear);
        const toggle = el('label');
        toggle.className = 'obc-toggle';
        toggle.append(notPregnant, el('span', 'Not pregnant now'));
        const how = countingNotes('How to count');
        how.className = 'obc-how';
        how.append(el('p', 'Include the current pregnancy in Gravida. Leave unknown counts blank. LMP dating assumes regular 28-day cycles. A history saved for the OB consults stays in this tab for 30 minutes or until reload.'));
        box.replaceChildren(result, dating.root, counts, actions, toggle, how);
        // Typing and picking anywhere on the screen; the dating buttons report through onChange.
        box.oninput = box.onchange = () => { if (!stale())
            changed(); };
        box.onclick = event => {
            if (event.target.closest('.ob-choices button')) {
                if (!stale())
                    changed();
            }
        };
        update();
    }
    render();
    const check = () => {
        if (!box.isConnected) {
            window.clearInterval(timer);
            window.removeEventListener('pageshow', check);
            document.removeEventListener('visibilitychange', check);
            return;
        }
        stale();
    };
    const timer = window.setInterval(check, 10000);
    window.addEventListener('pageshow', check);
    document.addEventListener('visibilitychange', check);
}
export const OB_CALCULATOR = {
    id: 'ob-calculator',
    title: 'OB Calculator',
    subtitle: 'Gravida, para, gestational age and due date',
    description: '',
    fields: [],
    results: [],
    thresholdNote: '',
    citations: [
        'ACOG Committee Opinion No. 700: Methods for Estimating the Due Date. Obstet Gynecol. 2017;129(5):e150-e154.',
        'Robinson HP, Fleming JE. A critical evaluation of sonar crown-rump length measurements. Br J Obstet Gynaecol. 1975;82(9):702-710.',
        'Merck Manual Professional. Evaluation of the obstetric patient.',
    ],
    customRender: mountOB,
};
