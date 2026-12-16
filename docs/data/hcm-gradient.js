import { HCM_CITATIONS } from './trees/hypertrophic-cardiomyopathy.js';
export function gradientResult(raw, isolated) {
    const s = raw.trim();
    if (!s)
        return 'Enter a measured velocity.';
    if (!/^\d+(\.\d{1,2})?$/.test(s) || Number(s) <= 0 || Number(s) > 8)
        return 'Check the velocity and units. Enter a value above 0 through 8 m/s, up to two decimal places.';
    if (!isolated)
        return 'Confirm LVOT alignment and exclude mitral regurgitation contamination.';
    const pressure = 4 * Number(s) ** 2;
    const band = pressure >= 50 ? 'At least 50 mmHg. Assess symptoms and loading conditions.'
        : pressure >= 30 ? 'Obstructive range, below 50 mmHg.'
            : 'Below 30 mmHg at this measurement. Latent obstruction remains possible.';
    return pressure.toFixed(2) + ' mmHg · ' + band;
}
export const hcmGradient = {
    id: 'hcm-gradient', title: 'LVOT gradient', subtitle: 'Adult HCM • Peak instantaneous gradient = 4v²',
    description: 'Use aligned continuous-wave Doppler after localizing LVOT acceleration. Exclude MR and serial stenoses. Never provoke in shock.',
    fields: [], results: [], citations: [HCM_CITATIONS[0].text, HCM_CITATIONS[2].text],
    thresholdNote: 'Record rest or provocation. A gradient of 50 mmHg or more can support advanced therapy evaluation in selected symptomatic patients. Septal thickness alone cannot determine the gradient.',
    customRender(container) {
        const field = document.createElement('label');
        field.textContent = 'Peak LVOT velocity (m/s)';
        const input = document.createElement('input');
        input.inputMode = 'decimal';
        input.autocomplete = 'off';
        input.placeholder = 'e.g. 3.5';
        input.style.cssText = 'display:block;width:100%;padding:12px;font:inherit;margin:8px 0';
        field.append(input);
        const label = document.createElement('label');
        const confirm = document.createElement('input');
        confirm.type = 'checkbox';
        confirm.style.cssText = 'width:22px;height:22px;vertical-align:middle';
        label.append(confirm, ' Isolated, well-aligned LVOT signal');
        const output = document.createElement('output');
        output.setAttribute('aria-live', 'polite');
        output.style.cssText = 'display:block;margin:16px 0;font-weight:650';
        const update = () => { output.textContent = gradientResult(input.value, confirm.checked); };
        input.oninput = update;
        confirm.onchange = update;
        container.append(field, label, output);
        update();
    },
};
