const questions = [
    ['Red flags or partial displacement?', 'No · completely out and clinically stable', 'Yes · pain, bleeding, sepsis or partly out', 'Uncertain'],
    ['Device to be replaced', 'Balloon G-tube · known size and length', 'GJ, PEG-J or J-tube', 'Fixed bumper, other or unknown'],
    ['Time since original tract creation', 'At least 12 weeks', '6 to under 12 weeks', '4 to under 6 weeks', 'Under 4 weeks', 'Unknown'],
    ['Healing and exchange history', 'Mature · prior easy exchange · no healing risks', 'First exchange or maturity uncertain', 'Ascites, malnutrition or impaired healing'],
    ['How long has the tube been out?', 'Under 2 hours', '2 to under 24 hours', '24 hours or longer', 'Unknown'],
    ['Tract and equipment', 'Patent, atraumatic, correct device ready', 'Narrowing, resistance or injury', 'Patent, atraumatic · replacement unavailable', 'Uncertain']
];
const procedure = '<article><h3>Before insertion <sup>[2–4]</sup></h3>Trained clinicians only. Confirm consent, device instructions and local privileges. Use a dedicated balloon gastrostomy tube matching the original French size. Use the correct measured shaft length for a button. Provide analgesia, clean the site, inspect the tract and verify balloon integrity per manufacturer. Empty the test balloon completely.</article>\n<article><h3>Place without force</h3><ol><li>Use water-soluble lubricant. Follow the established tract gently to the device-specific depth. The balloon must lie entirely in the stomach before inflation.</li><li><b>Stop for resistance, pain, bleeding, uncertain depth or direction.</b> Do not probe, dilate or inflate against resistance. Seek image-guided or endoscopic assistance.</li><li>Inflate through the balloon valve with the manufacturer-specified fluid and volume, typically sterile water. Never guess the fill volume. Stop for pain. Gently draw back to seat the balloon and position the retainer without compressing the skin.</li><li>Secure and record the new skin mark, tube size and balloon fill. Confirm placement before use.</li></ol></article>';
const evidence = '<details><summary>Why these cutoffs? [1, 2]</summary>ESGE advises against blind reinsertion before four weeks and allows balloon replacement in established tracts beyond four weeks. NSW guidance treats tracts under six weeks as immature and advises considering radiology at six to twelve weeks. This tool conservatively routes the first twelve weeks to a specialist. Age alone cannot prove maturity.</details>';
const temporary = '<article>In a confirmed mature, uncomplicated gastric tract only, local policy may allow a trained clinician to temporarily preserve patency with a suitable Foley. Secure externally against inward migration. Label for tract preservation only. Do not use for feeds, medication or flushes. Arrange prompt dedicated tube exchange. Never use this workaround for uncertain or immature tracts.</article>';
const confirmation = '<article><h3>Confirm before use <sup>[1–4]</sup></h3>Preferred definitive methods are water-soluble contrast imaging through the gastric tube or endoscopy. On a contrast study verify intragastric filling and no extravasation. Use radiology for uncertain position, difficult exchange, abnormal external length or concerning symptoms. For suspected perforation, involve surgery immediately.\n<p>In an uncomplicated mature exchange, follow a validated local confirmation protocol. An air bolus with auscultation, aspirate or easy flushing alone cannot exclude malposition.</p></article>';
const sessions = new WeakMap();
export function resetPegTool(owner) { sessions.delete(owner); }
export function evaluatePeg({ answers, finding }) {
    const adverse = finding === 'pain', uncertain = finding === 'unsure';
    const [r, d, a, h, t, p] = answers;
    const safe = !adverse && !uncertain && r === 1 && d === 1 && a === 1 && h === 1;
    const bridge = safe && t === 1 && p === 3;
    const ok = safe && p === 1 && (t === 1 || t === 2);
    const msg = bridge
        ? 'Urgently arrange a dedicated replacement. See Tube Out for temporary patency guidance.'
        : adverse
            ? 'Stop immediately. NPO. Assess for leak or bleeding and obtain urgent surgical review. Resuscitate if unstable.'
            : uncertain
                ? 'Hold tube use. No further manipulation. Obtain definitive confirmation with radiology or endoscopy.'
                : r > 1
                    ? 'Stop use. Do not advance or remove a partially displaced tube. Assess for injury now. If unstable or peritonitic, resuscitate and call surgery immediately.'
                    : d > 1
                        ? 'Specialist exchange. No blind gastric substitution for GJ, J or uncertain devices.'
                        : a > 1 || h > 1
                            ? 'Do not blindly cannulate. Urgently contact GI, IR or surgery for guided assessment. Do not insert a Foley.'
                            : t > 2 || p > 1
                                ? 'Do not probe or force the tract. Arrange urgent specialist assessment for access.'
                                : ok
                                    ? 'Established gastric tract. A trained clinician may consider bedside replacement under local policy. Stop for any resistance.'
                                    : 'Hold tube use. Complete all six checks before considering bedside replacement.';
    return { ok, bridge, msg };
}
export function mountPegTool(card, id, owner, jump) {
    if (id !== 'peg-out' && id !== 'peg-replace')
        return;
    const screen = sessions.get(owner) ?? { answers: questions.map(() => 0), finding: '' };
    sessions.set(owner, screen);
    const panel = document.createElement('div');
    panel.className = 'peg-tool';
    const status = document.createElement('aside');
    status.setAttribute('role', 'status');
    const content = document.createElement('div');
    const controls = document.createElement('div');
    const actions = document.createElement('div');
    const result = document.createElement('aside');
    panel.append(status, content, controls, result, actions);
    const body = card.querySelector('.decision-card__body');
    if (body)
        body.after(panel);
    else
        card.append(panel);
    function button(text, click) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = text;
        b.onclick = click;
        actions.append(b);
    }
    const selectors = [];
    function select(title, items, index, update) {
        const label = document.createElement('label');
        label.textContent = title;
        const field = document.createElement('select');
        for (const option of ['Select…', ...items])
            field.add(new Option(option));
        field.selectedIndex = index;
        field.onchange = () => { update(field.selectedIndex); refresh(); };
        selectors.push(field);
        label.append(field);
        controls.append(label);
    }
    if (id === 'peg-out') {
        questions.forEach(([title, ...items], i) => select(title, items, screen.answers[i], value => {
            screen.answers[i] = value;
            if (screen.finding === 'ok')
                screen.finding = '';
        }));
        controls.insertAdjacentHTML('beforeend', evidence);
    }
    else {
        const findings = ['', 'pain', 'unsure', 'ok'];
        select('Post-exchange assessment', ['Pain, bleeding or deterioration', 'Position uncertain or not checked', 'Position verified and asymptomatic'], findings.indexOf(screen.finding), i => {
            screen.finding = findings[i];
        });
    }
    function refresh() {
        const { ok, bridge, msg } = evaluatePeg(screen);
        status.textContent = msg;
        status.classList.toggle('peg-ready', ok);
        actions.replaceChildren();
        result.textContent = msg;
        if (id === 'peg-out') {
            content.innerHTML = bridge ? temporary : '';
            if (bridge)
                result.textContent = 'Review temporary patency guidance above.';
            button(ok ? 'Open replacement steps' : 'Review position and confirmation', () => jump('peg-replace'));
        }
        else {
            content.innerHTML = (ok ? procedure : '') + confirmation;
            if (ok)
                result.textContent = screen.finding === 'ok'
                    ? 'After clinician clearance, resume prescribed use under observation. Stop for pain, distension or leakage.'
                    : 'Hold tube use until position and clinical safety are established.';
            button('Review Tube Out checks', () => jump('peg-out'));
        }
        if (screen.finding === 'pain' || screen.answers[0] === 2)
            button('Emergency actions', () => jump('peg-urgent'));
        button('Reset tube assessment', () => {
            screen.answers.fill(0);
            screen.finding = '';
            selectors.forEach(s => { s.selectedIndex = 0; });
            refresh();
        });
    }
    refresh();
}
