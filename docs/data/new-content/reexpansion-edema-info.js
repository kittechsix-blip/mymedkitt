// myMedKitt: Re-expansion pulmonary edema (one shared info page, opened from toolbar buttons and links).
export const REEXPANSION_EDEMA_PAGE_ID = 'reexpansion-pulmonary-edema';
export const REEXPANSION_EDEMA_INFO_PAGES = {
    [REEXPANSION_EDEMA_PAGE_ID]: {
        id: REEXPANSION_EDEMA_PAGE_ID,
        title: 'Re-expansion Pulmonary Edema',
        subtitle: 'After a lung is re-expanded or a large pleural effusion is drained',
        sections: [
            {
                heading: 'Sick now',
                body: '• **SpO2 falling on a nonrebreather after drainage:** start CPAP or BiPAP now, with the chest tube open and working, someone at the bedside and the ICU called. Check the tube and repeat the film at the same time, not first. [1][2]\n• **Intubate and use PEEP** if it fails: tiring, CO2 rising, no improvement. [2][4]',
            },
            {
                heading: 'Think of it',
                body: '• **New cough, frothy sputum, breathlessness or falling SpO2** after a collapsed lung is re-expanded or a large effusion is drained. [2][5]\n• Usually within 1 to 2 hours, nearly all by 24. [1][2] Delay up to 48 hours has been reported. [3]\n• **The first chest film can be normal.** Repeat it. [2]\n• Opacity is usually on the drained side. It can be on the other side or both. [4]',
            },
            {
                heading: 'On the film',
                image: {
                    src: 'images/reexpansion-pulmonary-edema/reexpansion-before-after.jpg',
                    alt: 'Two frontal chest films. Top: large left pneumothorax with the left lung collapsed against the mediastinum. Bottom: chest tube in the left chest and the left lung now mostly opaque with edema, with some air left at the apex.',
                    caption: 'Top: large left pneumothorax. Bottom: 6 hours after the chest tube went in, tube in place and the left lung now opaque with edema. Image: Cusumano G, La Via L, Terminella A, Sorbello M. J Clin Med 2024;13:2667, Figure 4, CC BY 4.0, cropped.',
                    sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11084297/',
                    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
                },
                body: '',
            },
            {
                heading: 'Check the tube',
                body: '• Open, swinging or draining, and well placed. Repeat the chest film. [1]\n• A drain that stops swinging is usually blocked. [1]\n• Exclude tension or recurrent pneumothorax, hemothorax and a blocked tube. [1][8]\n• Then consider pulmonary embolism, heart failure and aspiration. [2][9][10]',
            },
            {
                heading: 'Treat',
                body: '• Full set of vital signs and an ABCDE assessment. Oxygen to the target saturation. [1]\n• **Effusion drain:** clamp it or stop aspirating. **Pneumothorax drain:** leave it open. Never clamp a bubbling tube; it can cause tension. [1]\n• Then **CPAP, noninvasive ventilation or high-flow nasal oxygen**, with someone at the bedside watching. Involve the ICU. [1][2]\n• After a pneumothorax, use positive pressure **only with an open, working chest tube**. It can worsen a pneumothorax or cause tension. [1]\n• **Worse on positive pressure** (hypotension, rising pressures, tracheal shift, tidaling stops): take the mask off, suspect tension, check the tube for a kink, clamp or block, and [decompress](#/tree/pneumothorax/node/needle-decompression) if needed. Extra care with a small-bore pigtail or bullous lungs. [1][2]\n• CPAP 10 cm H2O comes from case reports. [2]\n• Also intubate if the airway is not protected. [2][4]\n• **Hypotension:** fluid is lost into the lung. Give fluid, then vasopressors if needed (case reports only). [5][6]\n\n[NIV: CPAP or BiPAP](#/tree/oxygen-delivery/node/o2-niv-selection)\n[High-flow nasal oxygen setup](#/tree/hfnc/node/hfnc-setup)\n[Care after intubation](#/tree/delayed-sequence-intubation/node/dsi-post-intubation)\n[Lung-protective ventilator settings](#/tree/ards/node/ards-vent-set)',
            },
            {
                heading: 'Do not',
                body: '• **Do not clamp a bubbling chest tube.** [1]\n• **Diuretics:** never in place of ventilatory support. Not evidence based, and can worsen hypovolemia. [1][5]\n• No reason to add suction or a second tube if the lung is up and the tube works. (Our reasoning; not in any guideline.)',
            },
            {
                heading: 'Prevent it',
                body: '**Pneumothorax**\n• Start on water seal, with no routine suction at first drainage. [1]\n• Higher risk with a large collapse or days of symptoms. [3]\n• Water seal does not prevent every case. [5] One series found prompt suction did not change how often it happened. [7]\n\n**Pleural effusion**\n• Remove at most 1.5 L of **fluid** at one time. Larger volumes only with expert monitoring. [1]\n• Stop for persistent cough, chest tightness, pain or worse breathlessness. [1]\n• Use a syringe or gravity, not vacuum bottles or wall suction. [1]\n• The risk rises with the volume drained. [6]\n• This limit is for fluid. The 2.5 L stopping point for needle aspiration of a pneumothorax is for air.',
            },
            {
                heading: 'Watch after drainage',
                body: '| Procedure | Vital signs |\n|---|---|\n| Chest drain | At the end and at 15 min, then every 30 min for 1 hour, then every 4 hours if admitted |\n| Pleural aspiration | At the end; no more unless admitted |\n\nBritish Thoracic Society observation times. [1]\n\n• Chest film within a few hours of drain insertion to check position. [1]',
            },
            {
                heading: 'How strong is the evidence',
                body: 'The evidence for treatment is mostly case reports and small series. No trial of noninvasive ventilation for this was found. [2]',
            },
            {
                heading: 'Image Credits',
                body: 'Chest films: Cusumano G, La Via L, Terminella A, Sorbello M. J Clin Med 2024;13:2667, Figure 4, [source](https://pmc.ncbi.nlm.nih.gov/articles/PMC11084297/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cropped.',
            },
        ],
        citations: [
            { num: 1, text: 'Asciak R, Bedawi EO, Bhatnagar R, et al. British Thoracic Society Clinical Statement on pleural procedures. Thorax. 2023;78(Suppl 3):s43-s68.' },
            { num: 2, text: 'Cusumano G, La Via L, Terminella A, Sorbello M. Re-expansion pulmonary edema as a life-threatening complication in massive, long-standing pneumothorax: a case series and literature review. J Clin Med. 2024;13(9):2667.' },
            { num: 3, text: 'Willim HA, Munthe EL, Vanto Y, Sani AA. Risk factors for re-expansion pulmonary edema following chest tube drainage in patients with spontaneous pneumothorax: a systematic review and meta-analysis. J Cardiovasc Thorac Res. 2024;16(1):1-7.' },
            { num: 4, text: 'Meeker JW, Jaeger AL, Tillis WP. An uncommon complication of a common clinical scenario: exploring reexpansion pulmonary edema with a case report and literature review. J Community Hosp Intern Med Perspect. 2016;6(3):32257.' },
            { num: 5, text: 'Song IH. Severe re-expansion pulmonary edema after chest tube insertion for the treatment of spontaneous pneumothorax: a case report. Medicine (Baltimore). 2021;100(50):e28259.' },
            { num: 6, text: 'Goh KJ, Lim MT, Chua BLW, et al. Incidence and risk factors for re-expansion pulmonary oedema following medical thoracoscopy. BMJ Open Respir Res. 2025;12(1):e003716.' },
            { num: 7, text: 'Morioka H, Takada K, Matsumoto S, et al. Re-expansion pulmonary edema: evaluation of risk factors in 173 episodes of spontaneous pneumothorax. Respir Investig. 2013 (abstract).' },
            { num: 8, text: 'Sunkari SHB, A A, Kumar V, Chauhan M. The paradox of relief: recognizing and managing re-expansion pulmonary edema following traumatic hemothorax. Cureus. 2025;17(10):e95061.' },
            { num: 9, text: 'Zielinski M, Dziemianowicz K. Fatal presumed re-expansion pulmonary edema following suction-assisted drainage of a complete spontaneous pneumothorax: a case report. Cureus. 2026;18(6):e111433.' },
            { num: 10, text: 'Shadmehr MB. Re-expansion pulmonary oedema (letter). Interact Cardiovasc Thorac Surg. 2022;35(2):ivac170.' },
        ],
    },
};
