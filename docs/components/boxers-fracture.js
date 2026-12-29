import { renderBodyText } from './text-renderer.js';
const findings = [
    "Open wound, tooth contact, threatened skin, perfusion or compartment concern?",
    "Adult, isolated, closed fifth neck injury confirmed on adequate films?",
    "Malrotation, tendon or nerve deficit, lag, blocked grip or prominent head in palm?",
    "Unstable, markedly shortened, failed reduction or lost alignment?",
    "Palmar angulation on a reliable view",
    "Delayed presentation, high-demand grip or follow-up concern?"
];
const checks = [
    "Wound and bite risk addressed",
    "Rotation and tendon exam documented",
    "Perfusion, sensation and skin rechecked",
    "Alignment confirmed and films reviewed as indicated",
    "Pain controlled and support tolerated",
    "Follow-up, activity limits and return precautions understood"
];
export function assessBoxer(a) {
    const [risk, fit, rotation, unstable, angle, context] = a;
    return risk === 'yes' ? 'Emergency hand evaluation now. Address wound, bite or threatened limb before routine reduction. [1,2]' :
        rotation === 'yes' || unstable === 'yes' ? 'Urgent hand assessment. Document rotation and neurovascular status. Protect alignment. Discuss correction or fixation now. [1,4,5]' :
            fit === 'no' ? 'Outside this pathway. Assess associated injury and obtain appropriate specialist advice. [4,5]' :
                angle === 'high' || context === 'yes' ? 'Discuss with hand surgery before disposition. One trial treated fractures up to 70° without reduction, so 70° is a reason to talk to hand surgery, not an automatic reason to reduce or operate. [4,6,7]' :
                    a.length !== 6 || a.includes('') ? 'Incomplete assessment. Check open injury, perfusion, function, alignment and films before selecting care.' :
                        angle === 'mid' ? 'Gray zone. Early motion with buddy support is evidence-based in selected stable, nonrotated injuries. Review function, measurement and local hand guidance before choosing. [1,6,7]' :
                            'Consider buddy support and early active motion. A gutter can provide protection or comfort. Confirm a safe discharge plan. [1,6,7]';
}
export function mountBoxerTool(card, id) {
    if (id !== 'boxer-decide' && id !== 'boxer-check')
        return;
    const panel = document.createElement('div');
    panel.className = 'boxer-tool';
    const deciding = id === 'boxer-decide';
    const output = document.createElement('div');
    output.className = 'boxer-tool__answer';
    output.setAttribute('role', 'status');
    const fields = (deciding ? findings : checks).map((question, index) => {
        const label = document.createElement('label');
        const field = deciding ? document.createElement('select') : document.createElement('input');
        if (field instanceof HTMLSelectElement) {
            field.add(new Option('Unknown / reassess', ''));
            const options = index === 4
                ? [['Below 45°', 'low'], ['45° to below 70°', 'mid'], ['70° or more', 'high']]
                : [['Yes', 'yes'], ['No', 'no']];
            options.forEach(([text, value]) => field.add(new Option(text, value)));
            label.append(question, field);
        }
        else {
            field.type = 'checkbox';
            label.append(field, question);
        }
        panel.append(label);
        return field;
    });
    function refresh() {
        const result = deciding ? assessBoxer(fields.map(f => f.value))
            : fields.filter(f => f instanceof HTMLInputElement && f.checked).length + ' of 6 reviewed';
        output.textContent = '';
        renderBodyText(output, deciding ? result.replace(/\[([\d,]+)\]/, (_, n) => n.split(',').map(x => `[${x}]`).join('')) : result + ' \u2022 Documentation aid only');
        output.classList.toggle('boxer-alert', /^(Emergency|Urgent)/.test(result));
        output.classList.toggle('boxer-ok', result.startsWith('Consider'));
    }
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'btn-secondary';
    reset.textContent = deciding ? 'Reset findings' : 'Reset checklist';
    reset.onclick = () => {
        for (const field of fields) {
            if (field instanceof HTMLSelectElement)
                field.selectedIndex = 0;
            else
                field.checked = false;
        }
        refresh();
    };
    const privacy = document.createElement('small');
    privacy.textContent = 'Responses stay on this page. No patient identifiers.';
    panel.append(output, reset, privacy);
    panel.onchange = refresh;
    refresh();
    card.querySelector('.decision-card__options')?.before(panel);
}
