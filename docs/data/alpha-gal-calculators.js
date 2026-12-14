import { ALPHA_GAL_SYNDROME_CITATIONS as refs } from './trees/alpha-gal-syndrome.js';
const sources = (...ids) => ids.map(id => refs[id - 1].text);
export function mealInterval(meal, onset, day) {
    const valid = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
    if (!valid.test(meal) || !valid.test(onset) || !['0', '1'].includes(day))
        return null;
    const minutes = (s) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));
    const delta = minutes(onset) - minutes(meal) + Number(day) * 1440;
    return delta >= 0 ? delta : null;
}
export const AGS_TIMELINE = {
    id: 'ags-timeline', title: 'Meal to symptoms', subtitle: 'Alpha-gal syndrome · Exposure history',
    description: 'Treat active anaphylaxis immediately. Confirm the meal date and earliest symptom.',
    fields: [], results: [], citations: sources(1, 3, 4),
    thresholdNote: 'Ask about prior tolerance, organ meat, broth, gelatin, alcohol, NSAIDs and exercise. Injected products may cause immediate reactions.',
    customRender(container) {
        const form = document.createElement('form');
        form.autocomplete = 'off';
        form.onsubmit = event => event.preventDefault();
        function field(text, element) {
            const label = document.createElement('label');
            label.className = 'calculator-field-label';
            label.textContent = text;
            element.className = 'calculator-number-input';
            element.style.cssText = 'display:block;width:100%;min-height:44px;margin:4px 0 14px;box-sizing:border-box';
            label.append(element);
            form.append(label);
        }
        const meal = document.createElement('input');
        const onset = document.createElement('input');
        meal.type = onset.type = 'time';
        const day = document.createElement('select');
        day.add(new Option('Select symptom day', ''));
        day.add(new Option('Same day', '0'));
        day.add(new Option('Next day', '1'));
        field('Meal time', meal);
        field('First symptom', onset);
        field('Symptom day', day);
        const out = document.createElement('output');
        out.setAttribute('aria-live', 'polite');
        out.style.cssText = 'display:block;padding:12px;background:var(--color-surface-card);line-height:1.5;margin-bottom:14px';
        function update() {
            const d = mealInterval(meal.value, onset.value, day.value);
            if (d === null) {
                out.textContent = 'Check both times and the symptom day.';
                return;
            }
            const duration = document.createElement('strong');
            duration.textContent = Math.floor(d / 60) + ' h ' + d % 60 + ' min';
            out.replaceChildren(duration, document.createElement('br'), d >= 120 && d <= 360
                ? 'Within the typical 2–6 hour window. Confirm exposure and consider alternatives.'
                : 'Outside the usual interval. Verify timing and evaluate other causes. Alpha-gal remains possible.');
        }
        form.oninput = form.onchange = update;
        const example = document.createElement('button');
        example.type = 'button';
        example.className = 'btn-text';
        example.textContent = 'Example · 7 PM to 1 AM';
        example.onclick = () => {
            meal.value = '19:00';
            onset.value = '01:00';
            day.value = '1';
            update();
        };
        const clear = document.createElement('button');
        clear.type = 'button';
        clear.className = 'btn-text';
        clear.textContent = 'Clear';
        clear.onclick = () => { form.reset(); update(); };
        form.append(out, example, clear);
        container.append(form);
        update();
    },
};
export const AGS_DISCHARGE = {
    id: 'ags-discharge', title: 'Discharge checklist', subtitle: 'Alpha-gal syndrome · Adult',
    description: "Continue monitored observation after resolution. Shock, severe respiratory involvement, repeated epinephrine, a late-night presentation or limited access to help favor prolonged observation or admission. Follow local policy. Ongoing instability, infusion or airway support requires critical care.",
    fields: [], results: [], citations: sources(1, 4, 5, 9),
    thresholdNote: 'Use only after sustained resolution and clinical assessment. This checklist does not determine discharge readiness.',
    customRender(container) {
        const form = document.createElement('form');
        form.autocomplete = 'off';
        const items = [
            "Provide epinephrine auto-injectors, ideally two available. Demonstrate use and verify teach-back.",
            "Give a written action plan. For recurrent anaphylaxis use epinephrine immediately and call EMS. Seek emergency care for recurrence.",
            "Avoid mammalian meat, organs, lard and meat-based stocks pending evaluation. Discuss cross-contact. Poultry and fish lack alpha-gal.",
            "Review gelatin and dairy tolerance individually. Flag the suspected allergy for pharmacy and procedural teams. Review cetuximab and mammalian-derived products before exposure. Do not stop essential medications without medical review.",
            "Arrange Allergy follow-up, IgE result review, tick prevention and dietary support. Use repellent, protective clothing and tick checks. New bites can renew sensitivity."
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
