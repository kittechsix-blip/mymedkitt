import { MAOI_TYRAMINE_NODES as nodes, MAOI_TYRAMINE_CITATIONS as refs } from './trees/maoi-tyramine.js';
const step = (key) => nodes.find(n => n.id === 'maoi-tyramine-' + key);
const plain = (key) => step(key).body.split('**').join('');
const source = (...ids) => ids.map(id => refs[id - 1].text);
const common = {
    subtitle: 'Adult • MAOI–tyramine crisis', fields: [], results: [],
    thresholdNote: 'Monitor BP and reassess symptoms. US Poison Control 1-800-222-1222.',
};
function choices(container, rows) {
    container.classList.add('maoi-tool');
    const output = document.createElement('output');
    output.setAttribute('aria-live', 'polite');
    for (const [label, text] of rows) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.setAttribute('aria-pressed', 'false');
        button.onclick = () => {
            container.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
            output.textContent = text;
            button.after(output);
            button.scrollIntoView({ block: 'nearest' });
            if (output.getBoundingClientRect().bottom > window.innerHeight - 90)
                button.scrollIntoView({ block: 'start' });
        };
        container.append(button);
    }
}
export const MAOI_TOOLS = {
    crisis: {
        ...common, id: 'maoi-crisis', title: 'Crisis • Test yourself',
        description: plain('start'), citations: source(1, 2, 4, 5, 7, 8),
        customRender(container) {
            const prompt = document.createElement('p');
            prompt.textContent = plain('case');
            container.append(prompt);
            choices(container, step('case').options.map((o, i) => [o.label, step('answer-' + i).title + '\n' + plain('answer-' + i)]));
        },
    },
    bp: {
        ...common, id: 'maoi-bp', title: 'BP Rx • Select the trajectory',
        description: plain('bp'), citations: source(1, 3, 4, 5, 7, 9),
        customRender(container) {
            choices(container, step('bp').options.map(o => [o.label, plain(o.next.replace('maoi-tyramine-', ''))]));
        },
    },
    clues: {
        ...common, id: 'maoi-clues', title: 'Clues • Exposure and exam',
        description: 'Check the meal, recent doses and interacting drugs. Evaluate thunderclap headache independently.',
        citations: source(1, 2, 4, 7, 8),
        customRender(container) {
            const parts = plain('clues').split('\n');
            choices(container, [
                ['MAOI and dietary tyramine', parts[0] + '\n' + parts[1]],
                ['Serotonin toxicity', parts[2]],
                ['Stimulants or pheochromocytoma', parts[3]],
                ['Possible overdose', plain('overdose')],
            ]);
            const link = document.createElement('a');
            link.href = '#/tree/hyperthermia-hub/node/hyper-cooling';
            link.textContent = 'Hyperthermia Hub • Cooling Principles';
            container.append(link);
        },
    },
    dispo: {
        ...common, id: 'maoi-dispo', title: 'Disposition • Reassessment',
        description: plain('dispo'), citations: source(1, 3, 7, 9, 10, 11),
        customRender(container) {
            container.classList.add('maoi-tool');
            const form = document.createElement('form');
            form.autocomplete = 'off';
            const items = [
                'Isolated dietary reaction confirmed. Overdose and mixed toxicity excluded.',
                'Four symptom-free hours after complete resolution. Serial BP stable off IV treatment without recurrence.',
                'Acute organ injury and dangerous headache causes excluded.',
                'Prescriber plan, prompt BP follow-up and return precautions confirmed.',
            ];
            const status = document.createElement('output');
            status.setAttribute('aria-live', 'polite');
            function update() {
                const remaining = items.length - form.querySelectorAll(':checked').length;
                status.textContent = remaining ? remaining + ' checks pending. Continue monitored care.' :
                    'Review with Poison Control. Checklist completion alone does not authorize discharge.';
            }
            for (const item of items) {
                const label = document.createElement('label');
                const box = document.createElement('input');
                box.type = 'checkbox';
                box.onchange = update;
                label.append(box, item);
                form.append(label);
            }
            const reset = document.createElement('button');
            reset.type = 'reset';
            reset.textContent = 'Clear checklist';
            form.onreset = () => queueMicrotask(update);
            form.append(status, reset);
            container.append(form);
            update();
            for (const [title, key] of [['Overdose or co-ingestion', 'overdose'], ['Observation criteria', 'observe'], ['Aftercare', 'aftercare']]) {
                const detail = document.createElement('details');
                const summary = document.createElement('summary');
                summary.textContent = title;
                detail.append(summary, plain(key).replace(/\[Disposition checklist\].*?\)/, ''));
                container.append(detail);
            }
        },
    },
};
