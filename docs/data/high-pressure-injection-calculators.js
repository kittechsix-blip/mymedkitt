import { HIGH_PRESSURE_INJECTION_CITATIONS as refs } from './trees/high-pressure-injection.js';
const sources = (...ids) => ids.map(id => refs[id - 1].text);
const common = {
    subtitle: 'Hand injection · Call hand surgery now',
    fields: [], results: [],
};
function select(container, title, choices) {
    const label = document.createElement('label');
    label.className = 'calculator-field-label';
    label.textContent = title;
    const menu = document.createElement('select');
    menu.className = 'calculator-select-input';
    menu.style.cssText = 'display:block;width:100%;min-height:44px;margin:6px 0 14px;box-sizing:border-box';
    menu.autocomplete = 'off';
    choices.forEach(text => menu.add(new Option(text)));
    label.append(menu);
    container.append(label);
    return menu;
}
function output(container) {
    const out = document.createElement('output');
    out.setAttribute('aria-live', 'polite');
    out.style.cssText = 'display:block;padding:12px;line-height:1.5;background:var(--color-surface-card);margin-bottom:12px';
    container.append(out);
    return out;
}
export const products = [
    [
        "Oil-based paint or solvent",
        "Emergency exploration and debridement. Solvents and oil-based paints can cause severe chemical necrosis in addition to pressure injury. Do not wait for abnormal perfusion."
    ],
    [
        "Water-based paint",
        "Liquid paint still requires emergency hand evaluation for operative removal. Water-based formulations may be less cytotoxic than oil-based paint, but contain pigments and additives. Do not manage as clean water."
    ],
    [
        "Grease or hydraulic fluid",
        "Viscous grease can cause compression and later granuloma. Hydraulic products vary in toxicity. Urgent operative assessment is necessary even with little pain."
    ],
    [
        "Water or pressure washer",
        "Do not assume clean water. Assess pressure, contamination, additives and deep injury. Infection, compartment syndrome and amputation are reported. Only hand surgery should select monitored nonoperative care with serial exams."
    ],
    [
        "Compressed air only",
        "If isolated air is confirmed, perfusion is preserved and compartment syndrome is excluded, the hand team may select close observation with serial exams. Worsening pain or swelling requires immediate reassessment."
    ],
    [
        "Unknown or mixed product",
        "Assume a potentially destructive injection. Expedite operative evaluation and obtain the product details in parallel."
    ]
];
export const HPI_MATERIAL = {
    ...common, id: 'hpi-material', title: 'Injected material',
    description: 'Obtain the label or safety data sheet without delaying transfer. Record mechanism, time, volume and pressure if known.',
    citations: sources(1, 2, 4, 6, 8),
    thresholdNote: 'Escalate any deterioration, suspected ischemia or compartment syndrome immediately. Consult toxicology for unusual chemicals or systemic effects.',
    customRender(container) {
        const product = select(container, 'Product', products.map(([name]) => name));
        const out = output(container);
        const update = () => { out.textContent = products[product.selectedIndex][1]; };
        product.onchange = update;
        update();
    },
};
export function tetanusPlan(series, last, immune) {
    const vaccine = series === 'Unknown or incomplete'
        ? 'Give Tdap now for unknown or unvaccinated history. For a partial series give the next dose when due and complete catch-up.'
        : series !== 'Complete' ? 'Verify primary series. Use unknown if records are unavailable.'
            : last === 'Less than 5 years' ? 'No booster needed.'
                : last === '5 years or more' ? 'Give a tetanus booster now.'
                    : last === 'Unknown date' ? 'Verify timing urgently. If a dose within 5 years cannot be confirmed, give a booster.'
                        : 'Select the vaccine interval.';
    const tig = series === 'Unknown or incomplete' || immune === 'Yes'
        ? 'Give TIG 250 IU IM now.'
        : series === 'Complete' && immune === 'No' ? 'No TIG indicated.'
            : 'Verify immune status and vaccine history before excluding TIG.';
    return { vaccine, tig };
}
export const HPI_TETANUS = {
    ...common, id: 'hpi-tetanus', title: 'Tetanus prophylaxis',
    description: 'Adult puncture • Dirty or major wound. Verify primary series separately from booster timing. Do not delay hand surgery.',
    citations: sources(5, 11),
    thresholdNote: 'Use Tdap if never given or Tdap history unknown. Otherwise Td or Tdap when indicated. Follow minimum intervals. Give vaccine and tetanus immune globulin (TIG) at separate sites. Antibiotics do not prevent tetanus.',
    customRender(container) {
        const series = select(container, 'Primary series', ['Select history', 'Complete', 'Unknown or incomplete']);
        const last = select(container, 'Last tetanus vaccine', ['Select timing', 'Less than 5 years', '5 years or more', 'Unknown date']);
        const immune = select(container, 'HIV or severe immunodeficiency', ['Select status', 'No', 'Yes', 'Uncertain']);
        const out = output(container);
        function update() {
            last.disabled = series.value === 'Unknown or incomplete';
            const plan = tetanusPlan(series.value, last.value, immune.value);
            const strong = document.createElement('strong');
            strong.textContent = plan.vaccine;
            out.replaceChildren(strong, document.createElement('br'), plan.tig);
        }
        for (const menu of [series, last, immune])
            menu.onchange = update;
        update();
    },
};
export const HPI_TRANSFER = {
    ...common, id: 'hpi-transfer', title: 'Transfer checklist',
    description: "Example handoff • “Suspected high-pressure oil-based paint injection to the left index finger three hours ago. Increasing tightness and swelling. X-ray shows volar tracking to the proximal phalanx. Refill two seconds, sensation intact. Request immediate hand surgery evaluation for operative debridement.”",
    citations: sources(1, 2, 4),
    thresholdNote: 'Call first. Do not wait for checklist completion. Recontact the receiving surgeon for delays or deterioration.',
    customRender(container) {
        const form = document.createElement('form');
        form.autocomplete = 'off';
        const items = [
            "Hand surgeon contacted, receiving center and transport confirmed.",
            "Mechanism, time, dominant hand, digit, product and safety data sheet communicated.",
            "Serial perfusion, sensation, motion, swelling and proximal extent documented.",
            "IV access, systemic analgesia, antibiotics and tetanus decisions communicated with times.",
            "Rings off, loose dressing and splint, NPO status and last oral intake relayed.",
            "Available films sent. Repeat examination before departure and communicate changes."
        ];
        for (const text of items) {
            const label = document.createElement('label');
            label.style.cssText = 'display:flex;gap:12px;align-items:flex-start;padding:14px 0;border-bottom:1px solid var(--color-border);line-height:1.5';
            const box = document.createElement('input');
            box.type = 'checkbox';
            box.style.cssText = 'flex:none;width:22px;height:22px;margin:1px 0';
            label.append(box, text);
            form.append(label);
        }
        const clear = document.createElement('button');
        clear.type = 'reset';
        clear.className = 'btn-text';
        clear.textContent = 'Clear checklist';
        form.append(clear);
        container.append(form);
    },
};
