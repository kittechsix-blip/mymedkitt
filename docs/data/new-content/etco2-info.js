// myMedKitt: End-Tidal CO2 info pages (steps, stop, atlas, arrest, tube, sedation, pitfalls).
// Citation numbers match ETCO2_CITATIONS in ../trees/etco2.ts. Only VERIFIED rows from /tmp/etco2/sources.md are used. Pending clinical sign-off.
import { ETCO2_CITATIONS } from '../trees/etco2.js';
/** Every [N] a page's text uses, so the page's reference list is exactly what its text cites. */
const usedCitations = (page) => {
    const used = new Set();
    for (const s of page.sections)
        for (const m of s.body.matchAll(/\[(\d+(?:\s*,\s*\d+)*)\](?!\()/g))
            m[1].split(',').forEach((n) => used.add(Number(n)));
    return ETCO2_CITATIONS.filter((c) => used.has(c.num));
};
const CREDIT_PLOS1 = 'Normal capnogram (Fig 1) and compression waves (Fig 2A, cropped to the capnogram row): Gutierrez JJ, Leturiondo M, Ruiz de Gauna S et al., "Enhancing ventilation detection during cardiopulmonary resuscitation by filtering chest compression artifact from the capnography waveform", PLoS One 2018;13(8):e0201565, https://doi.org/10.1371/journal.pone.0201565, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Changes: resized; Fig 2 cropped.';
const CREDIT_WILLIAMS = 'Neonatal pattern schematics (Figs 1 and 2): Williams EE, Dassios T, Harris C, Greenough A, "Capnography waveforms: basic interpretation in neonatal intensive care", Front Pediatr 2024;12:1396846, https://doi.org/10.3389/fped.2024.1396846, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Changes: none.';
const CREDIT_CHAU = 'Nasogastric tube capnograms (Fig 4): Chau JPC, Thompson DR, Fernandez R et al., Crit Care 2026, https://doi.org/10.1186/s13054-026-06246-9, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Changes: resized. These are nasogastric tubes, not endotracheal tubes.';
const CREDIT_SCHEM = 'Schematic traces: drawn for myMedKitt by scripts/etco2-traces.mjs from the sourced shape descriptions (Williams 2024; Hisamuddin 2009; Singh 2023; Kodali 2014; Roh 2024; PUMA 2022; AAGBI 2021). Not patient recordings. Heights and times are illustrative. Original work, Kittech Six.';
const RAW_PAGES = {
    'etco2-steps': {
        id: 'etco2-steps',
        title: 'End-Tidal CO2 Steps Summary',
        subtitle: 'Tube, arrest, sedation, ventilator, then the rest',
        citations: [],
        sections: [
            { heading: '1. Start: what are you using it for?', body: 'ETCO2 reflects ventilation, blood flow through the lungs and CO2 production. [25][46] Open the [first look](#/node/etco2-start).' },
            { heading: '2. Read the waveform', body: 'Phase III ends at the ETCO2. Match the shape to the atlas. [6][44] Open [the normal trace](#/node/etco2-normal), [the gap with PaCO2](#/node/etco2-gap) and [the atlas](#/node/etco2-patterns).' },
            { heading: '3. Check the tube', body: 'A flat trace after intubation is an esophageal tube until excluded. Sustained means seven breaths at the same or rising height, peak over 7.5 mmHg. [2][4] Open [no waveform](#/node/etco2-nowave) and [fading breaths](#/node/etco2-notsustained).' },
            { heading: '4. Cardiac arrest', body: 'Use the trace for CPR feedback. Never stop on one number. [1][6] Open [arrest](#/node/etco2-arrest), [CPR quality](#/node/etco2-cpr-quality) and [should we stop](#/node/etco2-prognosis).' },
            { heading: '5. Sedation and drowsy patients', body: 'A flat or climbing trace came before hypoxia in the trials. [17][18] Open [sedation](#/node/etco2-sed) and [what to do now](#/node/etco2-sed-act).' },
            { heading: '6. Ventilated patients', body: 'A flat trace is a tube or circuit problem until proven otherwise. Targets in head injury are 35 to 45 mmHg. [22][43] Open [ventilated patient](#/node/etco2-vent), [it went flat](#/node/etco2-lost) and [head injury](#/node/etco2-tbi).' },
            { heading: '7. Not intubated: uses and pitfalls', body: 'Each study has its own cut-off and none replaces a gas, a D-dimer or an exam. [27][34] Open [not intubated](#/node/etco2-nonintub), [DKA](#/node/etco2-dka), [PE](#/node/etco2-pe) and [troubleshooting](#/node/etco2-pitfalls-node).' },
        ],
    },
    'etco2-stop': {
        id: 'etco2-stop',
        title: 'End-Tidal CO2: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        citations: [],
        sections: [
            { heading: '🛑 Do NOT assume cardiac arrest explains a flat trace', body: 'With a tube in the trachea even an arrest gives a small waveform. A flat trace in arrest means exclude esophageal intubation. [2][4] [Flat trace in arrest](#/node/etco2-nowave-arrest).' },
            { heading: '🛑 Do NOT trust the chest exam to exclude an esophageal tube', body: 'PUMA says clinical examination should not be used to exclude it. The default response to a failed waveform is to remove the tube. [4] [No waveform, patient has a pulse](#/node/etco2-nowave-pulse).' },
            { heading: '🛑 Do NOT call one spike a waveform', body: 'Sustained means at least seven breaths of the same or rising height, peak over 7.5 mmHg above baseline. Stomach gas gives a spike that decays. [4][45] [Fading breaths](#/node/etco2-notsustained).' },
            { heading: '🛑 Do NOT stop a resuscitation on one ETCO2 number', body: 'ILCOR 2020 recommends against it. Levine and ILCOR disagree on the 10 mmHg line. [1][8] [Should we stop](#/node/etco2-prognosis).' },
            { heading: '🛑 Do NOT mistake a bicarbonate rise for a pulse', body: 'After sodium bicarbonate the median peak went from 21 to 41 mmHg within about 35 seconds and lasted a median 7 minutes. [12] [Return of circulation](#/node/etco2-rosc).' },
            { heading: '🛑 Do NOT wait for the oxygen level to fall in sedation', body: 'The capnography signal came a median 60 seconds before hypoxia. [18] [Flat or climbing trace in sedation](#/node/etco2-sed-act).' },
            { heading: '🛑 Do NOT let ETCO2 below 35 stand in a head injury', body: 'The Brain Trauma Foundation says avoid hyperventilation (ETCO2 below 35) unless treating signs of active herniation (30 to 35). The gap with PaCO2 is large and unreliable, so confirm with a gas. [22][23] [Head injury targets](#/node/etco2-tbi).' },
            { heading: '🛑 Do NOT use ETCO2 alone to rule out PE or to diagnose DKA', body: 'ETCO2 alone cannot reliably exclude PE, and a low value needs a gas and ketones for DKA, and a normal value does not rule it out when the patient is tiring. [27][34] [PE](#/node/etco2-pe) and [DKA](#/node/etco2-dka).' },
            { heading: '🛑 Do NOT merge the DKA cut-offs into one number', body: 'Children below 29 and 36 or more; adults above 24.5; above 26 in one ED study; no study here uses 35. [26][27][29] [DKA cut-offs by study](#/node/etco2-dka).' },
        ],
    },
    'etco2-atlas': {
        id: 'etco2-atlas',
        title: 'Waveform atlas',
        subtitle: 'Every pattern: what you see, what it fits, what to do',
        citations: [],
        sections: [
            {
                heading: 'Normal: phases 0, I, II and III',
                image: {
                    src: 'images/etco2/etco2-normal-phases.png',
                    alt: 'A capnogram of two breaths with phases 0, I, II and III labelled and a dotted ETCO2 line near 40 mmHg.',
                    caption: 'Image: Gutierrez JJ et al., PLoS One 2018, Fig 1, CC BY 4.0, resized.',
                },
                body: 'Flat baseline, steep upstroke, a plateau that slopes up slightly, ETCO2 at its end, then a sharp downstroke. [6][43][44] Open [the normal trace](#/node/etco2-normal).',
            },
            {
                heading: 'Flat line: no waveform',
                image: {
                    src: 'images/etco2/etco2-schem-not-in-trachea.svg',
                    alt: 'Three schematic capnograph screens: flat at zero, fading breaths under a 7.5 mmHg line, and a sustained trace.',
                    caption: 'Image: schematic traces drawn for myMedKitt from AAGBI 2021 and PUMA 2022. Not patient recordings.',
                },
                body: '**Fits:** esophageal tube, a dislodged, blocked or kinked tube, or a disconnected circuit. [2][4][43] **Do:** after intubation, treat as esophageal until excluded. [No waveform](#/node/etco2-nowave). On a ventilated patient: [it went flat](#/node/etco2-lost).',
            },
            {
                heading: 'Fading breaths or a single spike',
                body: '**Fits:** not sustained exhaled CO2: esophagus with stomach gas. The nasogastric tube example is under the tube page. [4][45] **Do:** count seven breaths. [Fading breaths](#/node/etco2-notsustained).',
            },
            {
                heading: 'Shark fin',
                image: {
                    src: 'images/etco2/etco2-neonatal-patterns-1.jpg',
                    alt: 'Four schematic capnogram traces A to D. C is five breaths whose plateau slopes steeply upward.',
                    caption: 'Panel C is the shark fin. A normal, B water in the circuit, D tube dislodged. Image: Williams EE et al., Front Pediatr 2024, Fig 1, CC BY 4.0, unmodified. Neonatal schematic; the shapes apply at any age.',
                },
                body: '**Fits:** uneven emptying of the lungs and increased expiratory resistance, including bronchospasm. [40][43] **Do:** treat the airway obstruction and watch whether the slope flattens. [Shark fin](#/node/etco2-p-shark).',
            },
            {
                heading: 'Normal against bronchospasm: the alpha angle',
                image: {
                    src: 'images/etco2/etco2-schem-alpha.svg',
                    alt: 'Two schematic screens. Top, normal: a near-vertical upstroke and an almost flat plateau, with an arc marking the alpha angle. Bottom, bronchospasm: a slurred upstroke climbing with no plateau, the shark fin.',
                    caption: 'Top: normal. Bottom: bronchospasm (shark fin). Image: schematic trace drawn for myMedKitt from Williams 2024 and Hisamuddin 2009. Not a patient recording, and not drawn to measure angles.',
                },
                body: 'Kodali 2014 gives an alpha angle of 108 degrees normal and 140 degrees in bronchospasm. The sources use different cut-offs, so do not use one angle as a rule. [6] In an ED asthma study the alpha angle improved with treatment. [41]',
            },
            {
                heading: 'Rising baseline: rebreathing',
                image: {
                    src: 'images/etco2/etco2-neonatal-patterns-2.jpg',
                    alt: 'Four schematic capnogram traces A to D. A shows each breath starting and ending higher, with a dashed arrow labelled rising baseline.',
                    caption: 'Panel A is rebreathing. B asynchrony, C hyperventilation, D hypoventilation. Image: Williams EE et al., Front Pediatr 2024, Fig 2, CC BY 4.0, unmodified. Neonatal schematic; the shapes apply at any age.',
                },
                body: '**Fits:** breathing back in exhaled gas from a breath that is too small or extra dead space in the apparatus. [43] **Do:** check the circuit and the breath size. [Rebreathing](#/node/etco2-p-rebreath).',
            },
            {
                heading: 'Dip in the plateau: breathing against the ventilator',
                image: {
                    src: 'images/etco2/etco2-schem-notch.svg',
                    alt: 'A schematic capnograph screen with four breaths; the middle two have a V-shaped dip in the last third of the plateau.',
                    caption: 'Image: schematic trace drawn for myMedKitt from Williams 2024. Not a patient recording.',
                },
                body: '**Fits:** the patient trying to breathe in during expiration, or flow too low to trigger the ventilator. [43] Sometimes called a curare cleft; our sources do not define that term. **Do:** check the flow and volume waveforms. [Dips](#/node/etco2-p-dips).',
            },
            {
                heading: 'Small regular dips at the heart rate: cardiogenic oscillations',
                image: {
                    src: 'images/etco2/etco2-schem-oscillations.svg',
                    alt: 'A schematic capnograph screen with three breaths; each plateau carries a row of small regular dips.',
                    caption: 'Image: schematic trace drawn for myMedKitt from the case in Singh 2023. Not a patient recording.',
                },
                body: '**Fits:** the heartbeat shaking the trace, reported in one patient with cardiomegaly and gone with PEEP 4 cmH2O. The reading may be inaccurate. [46] [Dips](#/node/etco2-p-dips).',
            },
            {
                heading: 'Height falling or rising across breaths',
                image: {
                    src: 'images/etco2/etco2-schem-fall.svg',
                    alt: 'A schematic capnograph screen with seven normal breaths, each a little lower than the one before.',
                    caption: 'Image: schematic trace drawn for myMedKitt. Direction only, from Kodali 2014. Not a patient recording.',
                },
                body: '**Fits:** falling blood flow through the lungs, or hyperventilation if the rate is fast. Rising height with a slow rate is hypoventilation. [6][43] [Height and rate changing](#/node/etco2-p-trend).',
            },
            {
                heading: 'Compression waves during CPR',
                image: {
                    src: 'images/etco2/etco2-cpr-artifact.png',
                    alt: 'Three panels of real capnograms recorded during CPR with waves from chest compressions in the plateau, in the baseline, and across both.',
                    caption: 'Types I, II and III. Image: Gutierrez JJ et al., PLoS One 2018, Fig 2A, CC BY 4.0, cropped.',
                },
                body: '**Fits:** chest compressions adding waves to the trace. [44] **Do:** use the height as CPR feedback. [CPR quality](#/node/etco2-cpr-quality).',
            },
            {
                heading: 'A step up that stays up',
                image: {
                    src: 'images/etco2/etco2-schem-rosc.svg',
                    alt: 'Two schematic screens: small breaths during compressions then a step up that stays up, and a bicarbonate rise that fades over minutes.',
                    caption: 'Image: schematic traces drawn for myMedKitt from Kodali 2014 and Roh 2024. Not patient recordings.',
                },
                body: '**Fits:** return of circulation if it stays up. Sodium bicarbonate gives a rise that fades over minutes. [6][12] [Return of circulation](#/node/etco2-rosc).',
            },
            {
                heading: 'Noisy trace',
                body: '**Fits:** water in the circuit or the sample line; it clears when the water is removed. [43] [Troubleshooting](#/node/etco2-pitfalls-node).',
            },
            {
                heading: 'Image Credits',
                body: `${CREDIT_PLOS1}\n\n${CREDIT_WILLIAMS}\n\n${CREDIT_SCHEM}`,
            },
        ],
    },
    'etco2-arrest': {
        id: 'etco2-arrest',
        title: 'ETCO2 in cardiac arrest: sourced numbers',
        subtitle: 'Tube, CPR quality, return of circulation, prognosis, drugs',
        citations: [],
        sections: [
            { heading: 'Confirm and monitor the tube', body: 'ILCOR 2020 recommends waveform capnography to confirm and continuously monitor the tube during CPR, in addition to clinical assessment (strong, low-quality evidence). [1] A flat trace in arrest still means exclude esophageal intubation. [4] [Flat trace in arrest](#/node/etco2-nowave-arrest).' },
            {
                heading: 'CPR quality',
                image: {
                    src: 'images/etco2/etco2-cpr-artifact.png',
                    alt: 'Three panels of real capnograms recorded during CPR with compression waves in the plateau, in the baseline, and across both.',
                    caption: 'Compression waves, types I to III. Image: Gutierrez JJ et al., PLoS One 2018, Fig 2A, CC BY 4.0, cropped.',
                },
                body: 'A 2014 review advises aiming for at least 20 mmHg. [6] Compressions add waves of three types to the trace. [44] [CPR quality](#/node/etco2-cpr-quality).',
            },
            {
                heading: 'Return of circulation',
                image: {
                    src: 'images/etco2/etco2-schem-rosc.svg',
                    alt: 'Two schematic screens: a step up that stays up, and a bicarbonate rise that fades.',
                    caption: 'Image: schematic traces drawn for myMedKitt from Kodali 2014 and Roh 2024. Not patient recordings.',
                },
                body: 'An abrupt and sustained rise. [6] Sodium bicarbonate raised the median peak from 21 to 41 mmHg and the rise lasted a median 420 seconds. [12] [Return of circulation](#/node/etco2-rosc).',
            },
            { heading: 'Prognosis: the sources disagree', body: '| Source | Says |\n|---|---|\n| Levine 1997 | 10 mmHg or less at 20 minutes: 100% for death in 150 patients; CPR may be terminated [8] |\n| ILCOR 2020 | Recommends against using ETCO2 cut-offs alone to stop [1] |\n| Paiva 2018 | Below 10 after 20 minutes: 0.5% likelihood of return; above 20 predicts better than the 10 cut-off [9] |\n\n[Should we stop](#/node/etco2-prognosis).' },
            { heading: 'Drugs', body: 'Epinephrine moved ETCO2 down by 0.3 torr on average in one study and by 4.15 mmHg in another, with wide variation. [10][11] Sodium bicarbonate raises it for minutes. [12] [Drugs](#/node/etco2-drugs). Longer list: [ETCO2 in Cardiac Arrest](#/info/ca-etco2-guide).' },
            { heading: 'Image Credits', body: `${CREDIT_PLOS1}\n\n${CREDIT_SCHEM}` },
        ],
    },
    'etco2-tube': {
        id: 'etco2-tube',
        title: 'Tube confirmation with ETCO2',
        subtitle: 'Sustained exhaled CO2, accuracy, and false positives',
        citations: [],
        sections: [
            { heading: 'Sustained exhaled CO2 (PUMA): all four', body: '1. The height rises in exhalation and falls in inspiration.\n2. The height stays the same or rises over at least seven breaths.\n3. The peak is more than 1 kPa (7.5 mmHg) above baseline.\n4. The reading makes clinical sense.\n\nIf these are not met, exclude esophageal intubation. The default response is to remove the tube and ventilate with 100% oxygen by facemask or supraglottic airway. [4] [No waveform](#/node/etco2-nowave).' },
            {
                heading: 'What a trace looks like in each case',
                image: {
                    src: 'images/etco2/etco2-schem-not-in-trachea.svg',
                    alt: 'Three schematic capnograph screens: flat at zero, fading breaths under a 7.5 mmHg line, and a sustained trace of equal height.',
                    caption: 'Image: schematic traces drawn for myMedKitt from AAGBI 2021 and PUMA 2022. Not patient recordings.',
                },
                body: 'Top: no waveform. Middle: fading, not sustained. Bottom: sustained. [2][4]',
            },
            { heading: 'Accuracy: the studies differ', body: '| Source | Says |\n|---|---|\n| Grmec 2002 | Sensitivity and specificity 100% outside arrest [13] |\n| Li 2001 meta-analysis | Sensitivity 93%, specificity 97% [14] |\n| Silvestri 2005 | Unrecognized misplaced tubes 0% with continuous ETCO2 against 23.3% without [15] |\n\n[How accurate is each test](#/node/etco2-confirm-accuracy).' },
            {
                heading: 'Stomach CO2 decays',
                image: {
                    src: 'images/etco2/etco2-ng-tube-stomach.png',
                    alt: 'Five line graphs of CO2 from nasogastric tubes: a repeating airway trace, a flat stomach trace, and three false positives that spike and decay.',
                    caption: 'Nasogastric tube data, not endotracheal tubes. Image: Chau JPC et al., Crit Care 2026, Fig 4, CC BY 4.0, resized.',
                },
                body: 'A false-positive reading of 47 mmHg decayed over the next seconds. [45] In pigs a carbonated drink in the stomach gave waveforms in 5 of 6 animals. [16] PUMA says even these false positives will not usually give sustained exhaled CO2. [4] [Fading breaths](#/node/etco2-notsustained).'
            },
            { heading: 'Image Credits', body: `${CREDIT_CHAU}\n\n${CREDIT_SCHEM}` },
        ],
    },
    'etco2-sedation': {
        id: 'etco2-sedation',
        title: 'ETCO2 in sedation',
        subtitle: 'What counts as depression, and how much warning it gave',
        citations: [],
        sections: [
            { heading: 'Definitions, side by side', body: '| Study | Respiratory depression was |\n|---|---|\n| Deitch 2010 | ETCO2 above 50 mmHg, or a 10% change from baseline, or loss of the waveform [18] |\n| Deitch 2008 | SpO2 93% or less, or ETCO2 50 mmHg or more, or a change of 10 mmHg or more from baseline, or loss of the waveform [19] |\n\nState which one you use. [Flat or climbing trace](#/node/etco2-sed-act).' },
            { heading: 'How much warning', body: 'In the 2010 trial the signal came before every hypoxic event, a median 60 seconds earlier (range 5 to 240). Sensitivity 100%, specificity 64%. [18] Burton: the ETCO2 change came first in 14 of 20 patients with a respiratory event. [17]' },
            { heading: 'Outcomes', body: 'Waugh 2011: depression 17.6 times more likely to be detected (95% CI 2.5 to 122.1). [20] Saunders 2017: fewer mild and severe desaturations and less assisted ventilation; no significant change in other outcomes. [21] [What the trials show](#/node/etco2-sed-evidence).' },
            { heading: 'Opioids', body: 'In healthy opioid users, 30 mg IV morphine raised the peak ETCO2 to 47.1 mmHg against 41.9 mmHg with placebo. These were not overdose patients. [50]' },
            { heading: 'Rescue', body: 'Use the sedation consult: [Procedural Sedation](#/tree/procedural-sedation) and [airway rescue](#/info/ps-airway). The Association of Anaesthetists advises capnography whenever verbal contact is lost. [2]' },
        ],
    },
    'etco2-pitfalls': {
        id: 'etco2-pitfalls',
        title: 'ETCO2 troubleshooting',
        subtitle: 'When the number or the trace looks wrong',
        citations: [],
        sections: [
            { heading: 'Mainstream and sidestream', body: 'Mainstream: sensor at the airway adapter, no delay, heated, little dead space. Sidestream: gas drawn through tubing to a remote analyzer, a slight delay, works in non-intubated patients, and the tubing can block with water or secretions. Filters and antigravity tubing help. [6][43][49]' },
            { heading: 'Water', body: 'Water in the circuit gives a noisy, non-smooth trace that clears when the water is removed. Droplets in a sidestream line distort the waveform. [43]' },
            { heading: 'Start-up', body: 'Many monitors need minutes to calibrate. Start the monitor at the first call for a code, and blow into the sample line to see about 35 mmHg. [6]' },
            { heading: 'Low blood flow', body: 'Color-change detectors may fail at low CO2. A small, repeating waveform still supports a tracheal tube. [2][6]' },
            { heading: 'Stomach CO2', body: 'A decaying spike, not a sustained trace. [4][45] [Fading breaths](#/node/etco2-notsustained).' },
            { heading: 'Heartbeat on the trace', body: 'Cardiogenic oscillations can make the reading inaccurate. [46] [Dips](#/node/etco2-p-dips).' },
        ],
    },
};
export const ETCO2_INFO_PAGES = Object.fromEntries(Object.entries(RAW_PAGES).map(([key, page]) => [key, { ...page, citations: usedCitations(page) }]));
