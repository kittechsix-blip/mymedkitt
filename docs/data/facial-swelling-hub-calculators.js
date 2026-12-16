// Facial Swelling Hub: the Face Map (tap where it is swollen, see that region's differential)
// and the mucormycosis danger screen. Nothing typed or tapped here is stored or sent.
// The map never picks or ranks a diagnosis for a patient: every region shows its full list, can't-miss first.
const T = '#/tree/';
export const FACE_REGIONS = [
    {
        id: 'forehead', label: 'Forehead',
        look: 'Press the frontal bone. Doughy, tender swelling over the sinus is bone infection until imaged.',
        danger: [
            { name: 'Pott puffy tumor', clue: 'Doughy frontal swelling, headache, fever, recent sinusitis or head injury', href: T + 'sinusitis-complications/node/sinus-pott' },
            { name: 'Frontal sinus fracture', clue: 'Blow to the forehead, step-off, clear rhinorrhea', href: T + 'facial-fractures/node/ffx-frontal' },
        ],
        common: [
            { name: 'Scalp or forehead hematoma', clue: 'Injury, boggy, no fever', href: T + 'head-trauma' },
            { name: 'Cellulitis or abscess', clue: 'Skin entry point, warm, spreading edge', href: T + 'facial-swelling-hub/node/fs-skin-verdict' },
        ],
        hubNode: 'fs-forehead-entry',
    },
    {
        id: 'eye', label: 'Around the eye',
        look: 'Lift the lid. Check acuity, pupils, color vision, eye movements and proptosis. Then look in the nose and at the palate.',
        danger: [
            { name: 'Orbital cellulitis or abscess', clue: 'Painful or limited eye movement, proptosis, vision change', href: T + 'orbital-cellulitis' },
            { name: 'Mucormycosis', clue: 'Diabetes, ketoacidosis or immunocompromise, numb cheek, black tissue', href: T + 'mucormycosis' },
            { name: 'Cavernous sinus thrombosis', clue: 'Sixth nerve palsy, both eyes, severe headache', href: T + 'diplopia/node/diplopia-cavernous' },
            { name: 'Orbital compartment syndrome', clue: 'Injury or surgery, tense orbit, falling vision', href: T + 'lateral-canthotomy' },
        ],
        common: [
            { name: 'Preseptal cellulitis', clue: 'Lid only. Eye moves freely, vision normal', href: T + 'orbital-cellulitis/node/preseptal-pathway' },
            { name: 'Dacryocystitis', clue: 'Tender lump below the inner corner of the eye', href: T + 'facial-swelling-hub/node/fs-dacryo-verdict' },
            { name: 'Allergic or contact swelling', clue: 'Itch, both lids, no fever, normal eye', href: T + 'facial-swelling-hub/node/fs-diffuse-entry' },
            { name: 'Orbital floor fracture', clue: 'Injury, double vision looking up, numb cheek', href: T + 'facial-fractures/node/ffx-orbit' },
        ],
        hubNode: 'fs-eye-entry',
    },
    {
        id: 'nose', label: 'Nose and central face',
        look: 'Look inside with a light. Press the septum: soft and bulging on one or both sides needs drainage.',
        danger: [
            { name: 'Mucormycosis', clue: 'Black or pale, numb turbinate or palate in a patient at risk', href: T + 'mucormycosis' },
            { name: 'Septal hematoma or abscess', clue: 'Boggy septum after injury, blocked nose, rising pain', href: T + 'facial-fractures/node/ffx-septal' },
            { name: 'Cavernous sinus thrombosis', clue: 'Nasal furuncle or sinusitis, then eye signs or headache', href: T + 'diplopia/node/diplopia-cavernous' },
        ],
        common: [
            { name: 'Nasal fracture', clue: 'Injury, deformity, epistaxis', href: T + 'facial-fractures/node/ffx-nasal' },
            { name: 'Nasal furuncle or facial cellulitis', clue: 'Tender pustule at the nostril, spreading redness', href: T + 'facial-swelling-hub/node/fs-skin-verdict' },
        ],
        hubNode: 'fs-nose-entry',
    },
    {
        id: 'cheek', label: 'Cheek and upper lip',
        look: 'Tap each upper tooth and feel the gum line inside the lip. Test feeling on the cheek below the eye.',
        danger: [
            { name: 'Mucormycosis', clue: 'Numb cheek, facial pain out of proportion, diabetes or immunocompromise', href: T + 'mucormycosis' },
            { name: 'Necrotizing infection', clue: 'Pain beyond the redness, bullae, crepitus, shock', href: T + 'necrotizing-fasciitis/node/nf-head-neck' },
            { name: 'Midface fracture', clue: 'Injury, flat cheek, numbness, double vision, teeth do not meet', href: T + 'facial-fractures' },
        ],
        common: [
            { name: 'Dental abscess into the canine or buccal space', clue: 'Tender upper tooth, lost crease beside the nose', href: T + 'odontogenic-infection' },
            { name: 'Cellulitis or erysipelas', clue: 'Hot, red, sharp edge, no dental source', href: T + 'facial-swelling-hub/node/fs-skin-verdict' },
            { name: 'Acute sinusitis', clue: 'Purulent discharge, pain leaning forward. Cheek swelling is not routine', href: T + 'sinusitis-complications' },
        ],
        hubNode: 'fs-cheek-entry',
    },
    {
        id: 'lips', label: 'Lips and tongue',
        look: 'Listen to the voice. Look at the tongue and uvula. Ask about ACE inhibitors, tPA, family history, hives.',
        danger: [
            { name: 'Anaphylaxis', clue: 'Hives, wheeze, vomiting, low blood pressure', href: T + 'anaphylaxis' },
            { name: 'Angioedema', clue: 'No itch or hives, ACE inhibitor or family history', href: T + 'angioedema' },
            { name: 'Ludwig angina', clue: 'Tongue pushed up, hard floor of mouth, fever', href: T + 'deep-neck-infection/node/dni-ludwig' },
        ],
        common: [
            { name: 'Lip infection or dental abscess', clue: 'One-sided, tender, tooth or skin source', href: T + 'odontogenic-infection' },
            { name: 'Lip or dental injury', clue: 'Injury, laceration, loose tooth', href: T + 'dental-trauma' },
        ],
        hubNode: 'fs-airway-entry',
    },
    {
        id: 'parotid', label: 'In front of the ear and jaw angle',
        look: 'Does the swelling lift the earlobe or hide the jaw angle? Massage the gland and watch the duct beside the upper molars for pus. Test the facial nerve.',
        danger: [
            { name: 'Suppurative parotitis or abscess', clue: 'Pus from the duct, fever, frail, dehydrated or newborn', href: T + 'parotitis-mumps' },
            { name: 'Masticator space infection', clue: 'Cannot open the mouth, recent lower molar problem', href: T + 'odontogenic-infection' },
            { name: 'Parotid tumor', clue: 'Firm lump over weeks, facial weakness', href: T + 'parotitis-mumps' },
        ],
        common: [
            { name: 'Mumps or other viral parotitis', clue: 'Days of fever and aches, one or both sides, outbreak or exposure', href: T + 'parotitis-mumps' },
            { name: 'Salivary stone', clue: 'Swells with meals, settles after', href: T + 'sialolithiasis' },
            { name: 'Mandible fracture', clue: 'Injury, bite feels wrong', href: T + 'facial-fractures/node/ffx-mandible' },
        ],
        hubNode: 'fs-parotid-entry',
    },
    {
        id: 'jaw', label: 'Lower jaw and under the chin',
        look: 'Measure mouth opening. Feel the floor of the mouth. Watch them swallow and lie them back only if they tolerate it.',
        danger: [
            { name: 'Ludwig angina', clue: 'Both sides, woody, tongue raised, drooling', href: T + 'deep-neck-infection/node/dni-ludwig' },
            { name: 'Deep neck infection', clue: 'Trismus, stiff neck, muffled voice, dysphagia', href: T + 'deep-neck-infection' },
            { name: 'Unstable mandible fracture', clue: 'Injury on both sides, tongue falls back', href: T + 'facial-fractures/node/ffx-mandible' },
        ],
        common: [
            { name: 'Dental abscess', clue: 'Tender lower tooth, swelling along the jaw', href: T + 'odontogenic-infection' },
            { name: 'Submandibular gland stone or infection', clue: 'Swells with meals, tender gland, pus at the duct', href: T + 'sialolithiasis' },
            { name: 'Lymph node', clue: 'Mobile, tender, local source', href: T + 'lymphadenopathy-hub' },
        ],
        hubNode: 'fs-jaw-entry',
    },
    {
        id: 'ear', label: 'Ear and behind it',
        look: 'Is the ear pushed out and down? Press the mastoid. Look in the canal.',
        danger: [
            { name: 'Mastoiditis', clue: 'Ear pushed forward, tender behind it, recent otitis media', href: T + 'ear-infection/node/ear-mastoid-assess' },
            { name: 'Necrotizing otitis externa', clue: 'Diabetes or immunocompromise, deep pain at night, granulation in the canal', href: T + 'ear-infection/node/ear-moe-workup' },
        ],
        common: [
            { name: 'Auricular hematoma', clue: 'Injury, smooth swelling that hides the folds', href: T + 'auricular-hematoma-drainage' },
            { name: 'Perichondritis', clue: 'Red painful ear that spares the lobe', href: T + 'auricular-hematoma-drainage/node/ahd-perichondritis' },
        ],
        hubNode: 'fs-ear-entry',
    },
    {
        id: 'whole', label: 'Whole face or both sides',
        look: 'Raise the arms, look at the neck veins, check the urine for protein and the blood pressure. Review new drugs.',
        danger: [
            { name: 'Anaphylaxis', clue: 'Minutes to hours, hives, breathing or blood pressure change', href: T + 'anaphylaxis' },
            { name: 'Angioedema', clue: 'Hours, no itch, ACE inhibitor or family history', href: T + 'angioedema' },
            { name: 'Superior vena cava syndrome', clue: 'Worse lying down, full neck veins, cancer or central line', href: T + 'oncological-emergencies/node/onc-svc-recognize' },
            { name: 'DRESS', clue: 'New drug weeks ago, fever, rash, nodes', href: T + 'dress-syndrome' },
            { name: 'Severe preeclampsia', clue: 'Pregnant or recently delivered, high blood pressure, headache', href: T + 'htn-pregnancy' },
            { name: 'Myxedema', clue: 'Slow, cold, low heart rate, dry skin', href: T + 'thyroid' },
        ],
        common: [
            { name: 'Contact or allergic reaction', clue: 'Itch, new product, skin scaling or weeping', href: T + 'facial-swelling-hub/node/fs-diffuse-entry' },
            { name: 'Kidney cause', clue: 'Puffy eyes in the morning, leg swelling, protein in the urine', href: T + 'facial-swelling-hub/node/fs-renal-verdict' },
        ],
        hubNode: 'fs-diffuse-entry',
    },
];
// ---------------------------------------------------------------- drawing
const NS = 'http://www.w3.org/2000/svg';
const HEAD = 'M200 24 C118 24 74 84 74 170 C74 214 82 252 92 288 C104 336 150 392 200 392 C250 392 296 336 308 288 C318 252 326 214 326 170 C326 84 282 24 200 24 Z';
/** Both sides of the face share one region, so the map never has to guess laterality. */
const SHAPES = {
    forehead: [['path', { d: 'M104 118 C116 62 158 42 200 42 C242 42 284 62 296 118 C264 106 136 106 104 118 Z' }]],
    eye: [['ellipse', { cx: '145', cy: '164', rx: '40', ry: '27' }], ['ellipse', { cx: '255', cy: '164', rx: '40', ry: '27' }]],
    nose: [['path', { d: 'M189 150 L211 150 L227 232 C222 250 178 250 173 232 Z' }]],
    cheek: [['path', { d: 'M110 200 L170 200 L164 248 C158 262 150 268 142 270 C124 262 112 238 110 200 Z' }], ['path', { d: 'M290 200 L230 200 L236 248 C242 262 250 268 258 270 C276 262 288 238 290 200 Z' }]],
    lips: [['ellipse', { cx: '200', cy: '288', rx: '44', ry: '20' }]],
    parotid: [['path', { d: 'M80 206 L102 206 C104 244 116 270 134 284 L124 320 C100 296 84 256 80 206 Z' }], ['path', { d: 'M320 206 L298 206 C296 244 284 270 266 284 L276 320 C300 296 316 256 320 206 Z' }]],
    jaw: [['path', { d: 'M134 326 C160 318 240 318 266 326 C250 362 224 384 200 384 C176 384 150 362 134 326 Z' }], ['path', { d: 'M158 396 L242 396 L246 432 L154 432 Z' }]],
    ear: [['path', { d: 'M70 158 C48 146 42 178 50 204 C56 224 68 228 74 218 Z' }], ['path', { d: 'M330 158 C352 146 358 178 350 204 C344 224 332 228 326 218 Z' }]],
};
function svg(tag, attrs) {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs))
        el.setAttribute(k, v);
    return el;
}
function add(parent, tag, text, css = '') {
    const el = document.createElement(tag);
    el.textContent = text;
    if (css)
        el.style.cssText = css;
    parent.append(el);
    return el;
}
const IDLE = '#F6EBDD';
const PICKED = '#8A3324';
function renderFaceMap(container) {
    add(container, 'p', 'Tap where it is swollen.', 'font-weight:600;margin:0 0 8px;font-size:17px');
    const face = svg('svg', { viewBox: '30 10 340 432', role: 'img', 'aria-label': 'Front view of a face. Each region can also be chosen from the buttons below.' });
    face.style.cssText = 'display:block;width:100%;max-width:330px;margin:0 auto;touch-action:manipulation';
    face.append(svg('path', { d: 'M152 380 L150 440 L250 440 L248 380 Z', fill: '#FFFDF9', stroke: '#8A3324', 'stroke-width': '1.5' }));
    face.append(svg('path', { d: HEAD, fill: '#FFFDF9', stroke: '#8A3324', 'stroke-width': '2' }));
    const groups = new Map();
    for (const [id, shapes] of Object.entries(SHAPES)) {
        const g = svg('g', { fill: IDLE, stroke: '#8A3324', 'stroke-width': '1.5', 'data-region': id });
        g.style.cursor = 'pointer';
        for (const [tag, attrs] of shapes)
            g.append(svg(tag, attrs));
        groups.set(id, g);
        face.append(g);
    }
    // Landmarks sit above the regions and never take the tap.
    const marks = svg('g', { fill: 'none', stroke: '#5E2418', 'stroke-width': '2', 'stroke-linecap': 'round', 'pointer-events': 'none' });
    for (const d of ['M122 166 Q145 150 168 166 Q145 180 122 166 Z', 'M232 166 Q255 150 278 166 Q255 180 232 166 Z', 'M112 130 Q142 116 172 130', 'M228 130 Q258 116 288 130', 'M186 236 Q200 246 214 236', 'M166 288 Q200 280 234 288', 'M176 296 Q200 306 224 296'])
        marks.append(svg('path', { d }));
    marks.append(svg('circle', { cx: '145', cy: '166', r: '6', fill: '#5E2418' }), svg('circle', { cx: '255', cy: '166', r: '6', fill: '#5E2418' }));
    face.append(marks);
    container.append(face);
    const keys = document.createElement('div');
    keys.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:14px 0 18px';
    container.append(keys);
    const out = document.createElement('section');
    out.setAttribute('aria-live', 'polite');
    container.append(out);
    const buttons = new Map();
    const pick = (id, scroll) => {
        const region = FACE_REGIONS.find(r => r.id === id);
        if (!region)
            return;
        for (const [key, g] of groups)
            g.setAttribute('fill', key === id ? PICKED : IDLE);
        for (const [key, b] of buttons) {
            const on = key === id;
            b.setAttribute('aria-pressed', String(on));
            b.style.background = on ? PICKED : '#FFFFFF';
            b.style.color = on ? '#FFFFFF' : '#141414';
        }
        renderRegion(out, region);
        if (scroll)
            out.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    };
    for (const region of FACE_REGIONS) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = region.label;
        b.setAttribute('aria-pressed', 'false');
        b.dataset.regionKey = region.id;
        b.style.cssText = 'min-height:48px;padding:8px 10px;border:1.5px solid #8A3324;border-radius:4px;background:#FFFFFF;color:#141414;font:600 15px/1.25 var(--font-sans);text-align:center';
        b.addEventListener('click', () => pick(region.id, true));
        buttons.set(region.id, b);
        keys.append(b);
    }
    face.addEventListener('click', (e) => {
        const hit = e.target.closest('[data-region]');
        if (hit)
            pick(hit.getAttribute('data-region') ?? '', true);
    });
}
function renderRegion(out, region) {
    out.replaceChildren();
    add(out, 'h2', region.label, 'margin:0 0 6px;font-size:22px');
    add(out, 'p', region.look, 'margin:0 0 14px;line-height:1.5;font-size:16px');
    const list = (title, items, color) => {
        add(out, 'h3', title, `margin:14px 0 4px;font-size:17px;color:${color}`);
        for (const item of items) {
            const a = document.createElement('a');
            a.href = item.href;
            a.style.cssText = 'display:block;min-height:48px;padding:10px 0;border-bottom:1px solid #E7D6C4;text-decoration:none;color:#141414;line-height:1.4';
            const name = add(a, 'strong', item.name, 'display:block;font-size:16px;color:#8A3324;text-decoration:underline;text-underline-offset:3px');
            name.dataset.ddx = item.name;
            add(a, 'span', item.clue, 'font-size:15px');
            out.append(a);
        }
    };
    list("Can't miss", region.danger, '#8B1A1A');
    list('Common', region.common, '#141414');
    const go = document.createElement('a');
    go.href = T + 'facial-swelling-hub/node/' + region.hubNode;
    go.textContent = 'Rule these in or out';
    go.className = 'btn-primary';
    go.style.cssText = 'display:flex;align-items:center;justify-content:center;min-height:48px;margin:18px 0 6px;padding:0 16px;border-radius:4px;background:#8A3324;color:#FFFFFF;font:600 16px/1 var(--font-sans);text-decoration:none';
    out.append(go);
}
export const MUCOR_HOST = [
    { id: 'dm', label: 'Diabetes, or a high glucose today' },
    { id: 'dka', label: 'Ketoacidosis or other metabolic acidosis' },
    { id: 'neutropenia', label: 'Neutropenia, leukemia or chemotherapy' },
    { id: 'transplant', label: 'Organ or stem cell transplant' },
    { id: 'steroid', label: 'Prolonged or high-dose steroids' },
    { id: 'iron', label: 'Iron overload' },
    { id: 'covid', label: 'Recent severe COVID-19' },
    { id: 'other', label: 'Major burns, dirty penetrating wound, IV drug use or malnutrition' },
];
export const MUCOR_TISSUE = [
    { id: 'black', label: 'Black or dusky turbinate, palate or skin' },
    { id: 'pale', label: 'Pale or numb nasal lining' },
    { id: 'numb', label: 'Numb or tingling cheek' },
    { id: 'eye', label: 'Ptosis, limited eye movement, proptosis or vision loss' },
    { id: 'nerve', label: 'Facial weakness or another cranial nerve palsy' },
    { id: 'mind', label: 'New confusion' },
];
export const MUCOR_SOFT = [
    { id: 'pain', label: 'Facial pain or headache' },
    { id: 'swelling', label: 'Facial or eyelid swelling' },
    { id: 'discharge', label: 'Bloody or dark nasal discharge' },
    { id: 'failed', label: '"Sinusitis" getting worse on antibiotics' },
];
/** Plain branch logic, not a score. Any tissue or nerve sign in a high-risk host means act. */
export function mucorTier(host, tissue, soft) {
    if (host > 0 && tissue > 0)
        return 'act';
    if (tissue > 0)
        return 'urgent';
    if (host > 0 && soft > 0)
        return 'look';
    if (host > 0)
        return 'host';
    return 'none';
}
export const MUCOR_TEXT = {
    act: {
        title: 'Treat as mucormycosis now',
        body: 'Liposomal amphotericin B and ENT now. Do not wait for biopsy or a perfect scan. Give broad IV antibiotics as well until bacterial infection is excluded. Any eye sign: ophthalmology now. Correct the acidosis.',
        href: T + 'mucormycosis', link: 'Open Mucormycosis',
    },
    urgent: {
        title: 'Explain this sign now',
        body: 'Check glucose, ketones and a neutrophil count: diabetes may be new. Call ENT for endoscopy and get imaging. Also consider orbital infection, cavernous sinus thrombosis, stroke and tumor. Black or dead tissue: call ENT and infectious disease now, and if you suspect invasive fungal disease start liposomal amphotericin B without waiting for biopsy. Give broad IV antibiotics as well until bacterial infection is excluded. Any eye sign: ophthalmology now.',
        href: T + 'facial-swelling-hub/node/fs-mucor-entry', link: 'Open the mucor check',
    },
    look: {
        title: 'Not cleared yet',
        body: 'ENT endoscopy and imaging today. Look again at the nose, palate, cheek sensation and eye before any discharge. A missing eschar does not rule it out.',
        href: T + 'facial-swelling-hub/node/fs-mucor-watch', link: 'Open the next steps',
    },
    host: {
        title: 'High-risk host, nothing ticked',
        body: 'Examine the nose, palate, cheek sensation and eye, and write down what you saw. Then sort by location.',
        href: T + 'facial-swelling-hub/node/fs-triage', link: 'Back to the location list',
    },
    none: {
        title: 'No high-risk host or tissue sign ticked',
        body: 'This list cannot rule mucormycosis out. Check a glucose, then sort by location.',
        href: T + 'facial-swelling-hub/node/fs-triage', link: 'Back to the location list',
    },
};
function renderMucorScreen(container) {
    add(container, 'p', 'Tick what is true. This is a prompt, not a validated score.', 'margin:0 0 10px;font-size:16px;line-height:1.5');
    const picked = { host: new Set(), tissue: new Set(), soft: new Set() };
    const out = document.createElement('section');
    out.setAttribute('aria-live', 'polite');
    const update = () => {
        const tier = mucorTier(picked.host.size, picked.tissue.size, picked.soft.size);
        const text = MUCOR_TEXT[tier];
        const danger = tier === 'act' || tier === 'urgent' || tier === 'look';
        out.replaceChildren();
        out.dataset.tier = tier;
        out.style.cssText = `margin:18px 0 6px;padding:14px;border-radius:4px;border:1.5px solid ${danger ? '#B22222' : '#E7D6C4'};background:${danger ? '#FFF5F5' : '#FFFDF9'}`;
        add(out, 'h3', text.title, `margin:0 0 6px;font-size:19px;color:${danger ? '#8B1A1A' : '#141414'}`);
        add(out, 'p', text.body, 'margin:0 0 12px;font-size:16px;line-height:1.5;color:#141414');
        const a = document.createElement('a');
        a.href = text.href;
        a.textContent = text.link;
        a.style.cssText = 'display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:4px;background:#8A3324;color:#FFFFFF;font:600 16px/1 var(--font-sans);text-decoration:none';
        out.append(a);
    };
    const group = (title, items, set) => {
        const box = document.createElement('fieldset');
        box.style.cssText = 'border:0;margin:0 0 12px;padding:0';
        add(box, 'legend', title, 'font-weight:600;font-size:17px;padding:0;margin:0 0 4px');
        for (const item of items) {
            const label = document.createElement('label');
            label.style.cssText = 'display:flex;gap:12px;align-items:center;min-height:48px;border-bottom:1px solid #E7D6C4;font-size:16px;line-height:1.35;cursor:pointer';
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.dataset.finding = item.id;
            input.style.cssText = 'width:22px;height:22px;flex:none;accent-color:#8A3324';
            input.addEventListener('change', () => { if (input.checked)
                set.add(item.id);
            else
                set.delete(item.id); update(); });
            label.append(input);
            add(label, 'span', item.label);
            box.append(label);
        }
        container.append(box);
    };
    group('The patient', MUCOR_HOST, picked.host);
    group('Tissue, nerve and eye signs', MUCOR_TISSUE, picked.tissue);
    group('Other symptoms', MUCOR_SOFT, picked.soft);
    container.append(out);
    update();
}
const CITES = [
    'Reynolds SC, Chow AW. Life-threatening infections of the peripharyngeal and deep fascial spaces. Infect Dis Clin North Am. 2007;21(2):557-576.',
    'Cornely OA, et al. Global guideline for mucormycosis. Lancet Infect Dis. 2019;19(12):e405-e421.',
    'Tsirouki T, et al. Orbital cellulitis. Surv Ophthalmol. 2018;63(4):534-553.',
    'Full reference list: Facial Swelling Hub, References.',
];
export const FACIAL_SWELLING_HUB_CALCULATORS = {
    'fs-face-map': {
        id: 'fs-face-map',
        title: 'Face Map',
        subtitle: 'Where is it swollen?',
        description: 'Tap a region to see what can hurt the patient there, what is common, and where to go next.',
        fields: [],
        results: [],
        thresholdNote: 'A location list, not a diagnosis. One patient can have two causes.',
        citations: CITES,
        customRender: (container) => renderFaceMap(container),
    },
    'fs-mucor-screen': {
        id: 'fs-mucor-screen',
        title: 'Mucor Screen',
        subtitle: 'High-risk host plus tissue, nerve or eye signs',
        description: 'A bedside prompt for rhino-orbital-cerebral mucormycosis.',
        fields: [],
        results: [],
        thresholdNote: 'No validated bedside score exists. A clean list never rules mucormycosis out.',
        citations: [
            'Cornely OA, et al. Global guideline for the diagnosis and management of mucormycosis. Lancet Infect Dis. 2019;19(12):e405-e421. doi:10.1016/S1473-3099(19)30312-3',
            'CDC. Clinical Overview of Mucormycosis. https://www.cdc.gov/mucormycosis/hcp/clinical-overview/index.html',
            'Voruz F, et al. The importance of MRI in the early diagnosis of acute invasive fungal rhinosinusitis. Diagnostics. 2025;15(3):311. doi:10.3390/diagnostics15030311',
        ],
        customRender: (container) => renderMucorScreen(container),
    },
};
