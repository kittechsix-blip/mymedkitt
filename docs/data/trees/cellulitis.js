// Cellulitis and Skin Abscess (adult). Children: peds-ssti.
// 4 modules: Sort -> Abscess -> Cellulitis -> Treatment
export const CELLULITIS_CRITICAL_ACTIONS = [
    { text: 'Pain out of proportion, bullae, crepitus or rapid spread: treat as necrotizing infection and call surgery', nodeId: 'cel-start' },
    { text: 'Abscess: incision and drainage is the treatment', nodeId: 'cel-abscess' },
    { text: 'Uncomplicated cellulitis: cover streptococci for 5 days', nodeId: 'cel-strep' },
];
export const CELLULITIS_NODES = [
    {
        id: 'cel-start',
        type: 'question',
        module: 1,
        title: 'Cellulitis and Skin Abscess',
        body: `**First exclude a necrotizing infection:** pain out of proportion, bullae, skin necrosis, crepitus, woody induration, rapid spread or systemic toxicity.

**Pus or no pus:** use bedside ultrasound when the exam is unclear.

**Think of other diagnoses**
• [Deep Vein Thrombosis](#/tree/dvt)
• [Septic Arthritis](#/tree/septic-arthritis), [Bursitis](#/tree/bursitis), [Gout](#/tree/gout)
• [Diabetic Foot Infections](#/tree/diabetic-foot-wounds), [Hand Infections](#/tree/hand-infections)
• Around the eye: [Orbital vs Preseptal Cellulitis](#/tree/orbital-cellulitis)

Child: [Pediatric Skin and Soft Tissue Infections](#/tree/peds-ssti)`,
        citation: [1],
        options: [
            { label: 'Any sign of necrotizing infection', next: 'cel-nsti', urgency: 'critical' },
            { label: 'Abscess (pus)', next: 'cel-abscess' },
            { label: 'Cellulitis or erysipelas without pus', next: 'cel-nonpurulent' },
        ],
        summary: 'Exclude necrotizing infection first, then decide: is there pus?',
    },
    {
        id: 'cel-nsti',
        type: 'result',
        module: 4,
        title: 'Possible Necrotizing Infection',
        body: `• Call surgery now; do not wait for imaging or a score [1]
• Broad IV antibiotics and resuscitation
• A low LRINEC score does not rule it out

Open [Necrotizing Fasciitis](#/tree/necrotizing-fasciitis).`,
        recommendation: 'Emergency surgical consult and broad-spectrum IV antibiotics.',
        confidence: 'definitive',
        citation: [1],
        calculatorLinks: [{ id: 'lrinec', label: 'LRINEC Score' }],
        safetyLevel: 'critical',
    },
    {
        id: 'cel-abscess',
        type: 'question',
        module: 2,
        title: 'Drain the Abscess',
        body: `**Incision and drainage** is the treatment for abscesses, carbuncles and large furuncles [1].

**After drainage, antibiotics improve cure**, including for abscesses 5 cm or smaller [2][3].

**SIRS** [1]: temperature above 38°C or below 36°C, respiratory rate above 24, heart rate above 90, or white count above 12,000 or below 4,000 per µL.`,
        citation: [1, 2, 3],
        options: [
            { label: 'SIRS with hypotension, severely immunocompromised, or failed antibiotics', next: 'cel-severe', urgency: 'urgent' },
            { label: 'Otherwise: drain and treat as outpatient', next: 'cel-abscess-oral' },
        ],
        summary: 'Incise and drain. Adding an MRSA-active oral antibiotic improves cure.',
    },
    {
        id: 'cel-abscess-oral',
        type: 'result',
        module: 4,
        title: 'Drained Abscess: Discharge',
        body: `• [TMP-SMX](#/drug/tmp-smx/mrsa ssti): the 2 double-strength tablets twice daily regimen was tested for 7 days [3]
• [Clindamycin](#/drug/clindamycin/skin): similar cure rate, more side effects [2]
• [Doxycycline](#/drug/doxycycline/cellulitis) is another MRSA option [1]
• Recheck in 48 to 72 hours

Recurrent groin or axillary abscesses: [Hidradenitis Suppurativa](#/tree/hidradenitis-suppurativa)`,
        recommendation: 'Discharge after drainage with an oral MRSA-active antibiotic and a wound check.',
        treatment: {
            firstLine: { drug: 'TMP-SMX', dose: '1 to 2 double-strength tablets', route: 'PO', frequency: 'Twice daily', duration: '5 to 10 days' },
            alternative: { drug: 'Doxycycline', dose: '100 mg', route: 'PO', frequency: 'Twice daily', duration: '5 to 10 days' },
            otherOption: { drug: 'Clindamycin', dose: '300 to 450 mg', route: 'PO', frequency: 'Four times daily', duration: '5 to 10 days' },
            monitoring: 'Wound check in 48 to 72 hours. Return for fever, spreading redness or worsening pain.',
        },
        confidence: 'recommended',
        citation: [1, 2, 3],
    },
    {
        id: 'cel-nonpurulent',
        type: 'question',
        module: 3,
        title: 'Cellulitis Without Pus',
        body: `**Mark the border** and record the time.

Blood cultures and skin swabs are not routine. Get blood cultures for chemotherapy, neutropenia, severe immunodeficiency, immersion injury or animal bite [1].

**MRSA coverage** for penetrating trauma, MRSA elsewhere, nasal colonization, injection drug use or SIRS [1].

Animal or human bite: [Mammalian Bite](#/tree/mammalian-bite)`,
        citation: [1],
        options: [
            { label: 'SIRS, confusion, hypotension, deep infection, immunocompromised or failed outpatient therapy', next: 'cel-severe', urgency: 'urgent' },
            { label: 'Well, with an MRSA risk factor', next: 'cel-mrsa' },
            { label: 'Well, no MRSA risk factor', next: 'cel-strep' },
        ],
        summary: 'Cover streptococci. Add MRSA only for a specific risk factor.',
    },
    {
        id: 'cel-strep',
        type: 'result',
        module: 4,
        title: 'Uncomplicated Cellulitis',
        body: `• Treat for 5 days; extend if not improved [1]
• Elevate the limb and treat edema [1]
• Examine between the toes and treat tinea or fissures [1]
• Recheck in 48 to 72 hours

Drug cards: [Cephalexin](#/drug/cephalexin/cellulitis), [Clindamycin](#/drug/clindamycin/skin)`,
        recommendation: 'Discharge on an oral antistreptococcal antibiotic for 5 days with the border marked.',
        treatment: {
            firstLine: { drug: 'Cephalexin', dose: '500 mg', route: 'PO', frequency: 'Four times daily', duration: '5 days' },
            pcnAllergy: { drug: 'Clindamycin', dose: '300 to 450 mg', route: 'PO', frequency: 'Four times daily', duration: '5 days' },
            monitoring: 'Return for spread beyond the marked border, fever, bullae or worsening pain.',
        },
        confidence: 'definitive',
        citation: [1],
    },
    {
        id: 'cel-mrsa',
        type: 'result',
        module: 4,
        title: 'Cellulitis With MRSA Risk',
        body: `• Cover **both** streptococci and MRSA [1]
• Either clindamycin alone, or cephalexin **plus** TMP-SMX or doxycycline
• Do not use TMP-SMX or doxycycline alone; streptococcal coverage is unreliable
• Recheck in 48 to 72 hours

Drug cards: [Clindamycin](#/drug/clindamycin/skin), [Cephalexin](#/drug/cephalexin/cellulitis), [TMP-SMX](#/drug/tmp-smx/mrsa ssti)`,
        recommendation: 'Discharge on clindamycin, or cephalexin plus TMP-SMX, for at least 5 days.',
        treatment: {
            firstLine: { drug: 'Cephalexin plus TMP-SMX', dose: 'Cephalexin 500 mg; TMP-SMX 1 to 2 double-strength tablets', route: 'PO', frequency: 'Cephalexin four times daily; TMP-SMX twice daily', duration: '5 days, longer if not improved' },
            alternative: { drug: 'Clindamycin', dose: '300 to 450 mg', route: 'PO', frequency: 'Four times daily', duration: '5 days, longer if not improved' },
            monitoring: 'Return for spread beyond the marked border, fever, bullae or worsening pain.',
        },
        confidence: 'recommended',
        citation: [1],
    },
    {
        id: 'cel-severe',
        type: 'result',
        module: 4,
        title: 'Severe or High-Risk Infection: Admit',
        body: `• Blood cultures, then IV antibiotics
• Drain any pus and send it for culture
• **Severe, or deep infection possible:** vancomycin plus piperacillin-tazobactam or meropenem, and a surgical consult [1]
• **Stable, no pus, no MRSA risk:** [cefazolin](#/drug/cefazolin/nonpurulent cellulitis) 1 g IV every 8 hours [1]
• Septic: [Sepsis Management](#/tree/sepsis)

Drug cards: [Vancomycin](#/drug/vancomycin/sepsis), [Piperacillin-tazobactam](#/drug/piperacillin-tazobactam/sepsis empiric), [Meropenem](#/drug/meropenem/sepsis empiric)`,
        recommendation: 'Admit on IV antibiotics matched to severity and MRSA risk.',
        treatment: {
            firstLine: { drug: 'Vancomycin plus piperacillin-tazobactam', dose: 'Vancomycin weight-based; piperacillin-tazobactam 4.5 g', route: 'IV', frequency: 'See drug cards', duration: 'Narrow to cultures', notes: 'For severe infection. Meropenem replaces piperacillin-tazobactam if needed.' },
            monitoring: 'Recheck the marked border, vital signs and pain every few hours.',
        },
        confidence: 'recommended',
        citation: [1],
        safetyLevel: 'warning',
    },
];
export const CELLULITIS_NODE_COUNT = CELLULITIS_NODES.length;
export const CELLULITIS_MODULE_LABELS = [
    'Sort',
    'Abscess',
    'Cellulitis',
    'Treatment',
];
export const CELLULITIS_CITATIONS = [
    { num: 1, text: 'Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10-e52.' },
    { num: 2, text: 'Daum RS, Miller LG, Immergluck L, et al. A placebo-controlled trial of antibiotics for smaller skin abscesses. N Engl J Med. 2017;376(26):2545-2555.' },
    { num: 3, text: 'Talan DA, Mower WR, Krishnadasan A, et al. Trimethoprim-sulfamethoxazole versus placebo for uncomplicated skin abscess. N Engl J Med. 2016;374(9):823-832.' },
];
