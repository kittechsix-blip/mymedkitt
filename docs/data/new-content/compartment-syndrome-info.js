// myMedKitt: Compartment Syndrome info pages (summary and image credits, compartments and nerves map, pressure-measurement technique, differential, causes and high-risk list).
// Citation numbers match the tree's COMPARTMENT_SYNDROME_CITATIONS. Secondary and extract-only sources are labeled there.
// No drug or fluid doses are stated: none of the sources reviewed gives them. Drug cards hold the doses.
import { COMPARTMENT_SYNDROME_CITATIONS } from '../trees/compartment-syndrome.js';
const pick = (...nums) => COMPARTMENT_SYNDROME_CITATIONS.filter((c) => nums.includes(c.num));
export const COMPARTMENT_SYNDROME_INFO_PAGES = [
    {
        id: 'cs-summary',
        title: 'Compartment Syndrome: Steps Summary',
        subtitle: 'Recognize, release, measure, decide, operate',
        sections: [
            { heading: '1 · Recognize', body: 'Pain out of proportion to the injury and rising analgesic need are the earliest symptom. [3][7] Pain on passive stretch is highly specific (97%) but insensitive (19%). [6] Pulses and capillary refill are usually present: palpable pulses do not exclude it. [4][8] Open [Presentation](#/node/cs-signs).' },
            { heading: '2 · Release now', body: 'Release every circumferential dressing, cast and splint down to skin and reassess within 30 minutes. [1] Correct hypotension, give oxygen as needed, and call the surgeon early. [7][8] Limb position is disputed between sources: heart level by default here. [1][8][11] Open [Release](#/node/cs-relieve).' },
            { heading: '3 · Measure when the exam is unclear', body: 'Equivocal or unreliable exam: measure every suspected compartment with a concurrent blood pressure, within 5 cm of the fracture, and repeat. [1][3] Open [Measure](#/node/cs-measure-q) and the [technique page](#/info/cs-measure-technique).' },
            { heading: '4 · Delta-P', body: 'Delta-P = diastolic blood pressure minus compartment pressure. A value of 30 mm Hg or less with a consistent exam means the patient needs fasciotomy. [3][6] BOAST says less than 30 and considers urgent decompression above 40 mm Hg absolute. [1] Use the [Delta-P calculator](#/calculator/cs-delta-p).' },
            { heading: '5 · Operate', body: 'Immediate surgical decompression follows a diagnosis. [1] Two-incision, four-compartment fasciotomy for the lower leg. [1][5] Plastics within 24 hours, re-explore within 72 hours. [1] Open [Fasciotomy](#/node/cs-fasciotomy).' },
            { heading: '6 · Late or unclear', body: 'Delayed presentation or missed diagnosis: two consultants decide; non-operative care with renal protection is an option. [1] AAOS 2025: fasciotomy is not indicated with irreversible damage (consensus opinion). [2] Open [Late presentation](#/node/cs-late).' },
            { heading: 'Evidence note: thresholds disagree', body: 'BOAST: difference under 30 mm Hg; absolute above 40 mm Hg. [1] McMillan and patient.info: 30 or less; MSD: absolute above about 30. [6][7][10] AAOS 2025: a delta-P above 30 on repeated or continuous monitoring helps rule it out, and the evidence for one absolute cutoff is inadequate. [2] A low delta-P without symptoms is common and can lead to unneeded fasciotomy, so use pressure to confirm suspicion. [3][6]' },
            { heading: 'Evidence status', body: 'Read in full: BOAST 2025, AAOS 2025 recommendations and rationale, Garner 2014, Raza 2015, Cone and Inaba 2017, McMillan 2019, Buerba 2019, Candusso 2026. Read through web-fetch extracts: MSD Manual (compartment syndrome, leg and forearm measurement pages). Secondary sources: patient.info, WikEM, Wikipedia. Not read: StatPearls (blocked), Whitesides 1975 and McQueen 1996 originals (cited through reviews). Not found in any source read, so not stated: sensory and motor findings of the lateral and posterior leg compartments, hand and foot compartment anatomy, thigh and arm compartments, and any drug or fluid dose. [1][2][3][4][5][6][7][8][9][10][11][12][13][14]' },
            {
                heading: 'Image credits',
                body: 'Mid-leg cross-section with four compartments colored: Henry Vandyke Carter, Gray\'s Anatomy fig. 440, public domain, Wikimedia Commons (File:Gray440 - Fascial compartments of leg.svg).\n\nForearm cross-section: Henry Vandyke Carter, Gray\'s Anatomy fig. 417 (color version), public domain, Wikimedia Commons (File:Gray417 color.PNG).\n\nNeedle entry directions for the four lower-leg compartments: original work, Kittech Six; sites and depths from the MSD Manual Professional procedure page.',
            },
        ],
        citations: pick(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14),
    },
    {
        id: 'cs-compartments-map',
        title: 'Compartments and Nerves: Leg and Forearm',
        subtitle: 'Which compartment, which nerve, which movement',
        sections: [
            {
                heading: 'Lower leg: four compartments',
                image: {
                    src: 'images/compartment-syndrome/leg-compartments-gray440.svg',
                    alt: 'Cross-section through the middle of the leg with four fascial compartments colored: anterior red, lateral blue, deep posterior green and superficial posterior purple',
                    caption: 'Mid-leg cross-section, compartments colored: anterior red, lateral blue, deep posterior green, superficial posterior purple. Henry Vandyke Carter, Gray\'s Anatomy fig. 440, public domain, via Wikimedia Commons.',
                },
                body: 'The leg has four compartments: anterior, lateral, superficial posterior and deep posterior. [5][8] Examine and measure all four, even though the anterior compartment has the highest risk. [5]',
            },
            { heading: 'Anterior (red)', body: '**NERVE AT RISK:** deep peroneal nerve. [10][14]\n\n**EXAM:** passive ankle plantar flexion and toe flexion worsen the pain. [7] Numbness in the first web space and toe extension weakness point to deep peroneal compression. [13]\n\n**MEASURE:** about 1 cm lateral to the anterior tibial border, perpendicular; pressure rises with foot plantar flexion or dorsiflexion. [8]' },
            { heading: 'Lateral (blue)', body: '**NERVE AT RISK:** one source lists the deep and superficial peroneal nerves, another the superficial peroneal nerve. [10][14] The superficial peroneal nerve is at risk at fasciotomy. [4][5]\n\n**MEASURE:** just in front of the posterior border of the fibula, 1 to 1.5 cm toward the fibula; pressure rises with foot and ankle inversion. [8]' },
            { heading: 'Deep posterior (green)', body: '**NERVE AT RISK:** posterior tibial nerve and vessels, with the peroneal artery. [10]\n\n**MEASURE:** just behind the medial tibial border, angled toward the fibula, 2 to 4 cm; pressure rises with toe extension and ankle eversion. [8]\n\n**TRAP:** the compartment most commonly missed at fasciotomy. [5]' },
            { heading: 'Superficial posterior (purple)', body: '**NERVE AT RISK:** no major nerve or vessel listed [10]; the tibial nerve runs in the deep posterior compartment (see figure).\n\n**MEASURE:** patient prone, 3 to 5 cm either side of the midline, 2 to 4 cm deep; pressure rises with foot dorsiflexion. [8]' },
            {
                heading: 'Forearm',
                image: {
                    src: 'images/compartment-syndrome/forearm-section-gray417.png',
                    alt: 'Cross-section of the forearm with labelled muscles, the radius and ulna, and the arteries and nerves',
                    caption: 'Cross-section of the forearm. Henry Vandyke Carter, Gray\'s Anatomy fig. 417 (color version), public domain, via Wikimedia Commons.',
                },
                body: '**COMPARTMENTS:** volar (most commonly involved), dorsal and the mobile wad; a review also lists the pronator quadratus. They are not fully independent. [4]\n\n**STRUCTURES AT RISK:** volar: median and ulnar nerves, radial and ulnar arteries. Dorsal: posterior interosseous nerve. [10]\n\n**MEASURE:** volar just medial to the palmaris longus, 1 to 2 cm; dorsal about 1 to 2 cm lateral to the posterior ulna, 1 to 2 cm; mobile wad lateral to the radius, 1 to 1.5 cm. Pressure rises with finger and wrist extension (volar), wrist or finger flexion (dorsal) and ulnar deviation (mobile wad). [9]',
            },
            { heading: 'Other regions', body: '**GLUTEAL:** sciatic nerve palsy is the neurologic risk. [10]\n\n**FOOT:** interosseous compartments are the most affected. [4] **NOT SOURCED:** the number and names of the foot compartments, the hand compartments, and the thigh and arm compartments, and their nerves and needle sites, were not found in a source read, so they are not stated.' },
            { heading: 'Sensory and motor findings', body: 'Only the anterior compartment finding (first web space numbness, toe extension weakness, pain on passive toe flexion) was found in a source read. [7][13] Sensory and motor findings for the lateral and posterior compartments were not found, so they are not stated. In general, a sensory deficit follows the distribution of the nerves in the compartment. [10]' },
        ],
        citations: pick(4, 5, 7, 8, 9, 10, 13, 14),
    },
    {
        id: 'cs-measure-technique',
        title: 'How to Measure Compartment Pressure',
        subtitle: 'Device, needle sites, depths, thresholds, pitfalls',
        sections: [
            { heading: 'When', body: 'Equivocal or unreliable exam (obtunded, block, young child): measure all suspected compartments with a concurrent blood pressure. [1][2] Not as first line in an alert patient with normal sensation. [3] If the diagnosis is clear, do not delay the surgeon for a pressure. [1][11]' },
            { heading: 'Device', body: 'Handheld Stryker-type monitor, or a needle with an arterial-line transducer set-up, or the Whitesides apparatus. [4][5] Arterial-line manometer was most accurate in one comparison; side-port needles beat straight needles. [4] Models differ little. [3]' },
            { heading: 'Steps', body: 'Baseline neurovascular exam. Limb at heart level, sterile prep, needle perpendicular to the compartment. Zero the monitor to 00 and rezero before each reading. Small lidocaine wheal only: deep injection can falsely raise the pressure. Insert to the target depth, inject 0.3 mL sterile saline (volumes vary by device), wait for equilibrium, record. Dress the sites and repeat the neurovascular exam. [3][5][8]' },
            {
                heading: 'Needle sites: four lower-leg compartments',
                image: {
                    src: 'images/compartment-syndrome/leg-needle-sites.svg',
                    alt: 'Schematic leg cross-section with arrows showing needle entry directions into the anterior, lateral, deep posterior and superficial posterior compartments',
                    caption: 'Needle entry directions (schematic, not to scale). Original work, Kittech Six; sites and depths from the MSD Manual Professional procedure page.',
                },
                body: 'At the junction of the proximal and middle thirds of the leg. [8]\n\nAnterior: about 1 cm lateral to the anterior tibial border, perpendicular; advance until the reading rises with finger pressure or foot plantar flexion or dorsiflexion (no fixed depth given).\n\nLateral: just in front of the posterior fibular border, toward the fibula, 1 to 1.5 cm; withdraw 0.5 cm if bone is touched.\n\nDeep posterior: just behind the medial tibial border, angled toward the posterior border of the fibula, 2 to 4 cm.\n\nSuperficial posterior: prone, 3 to 5 cm either side of the midline, toward the center of the leg, 2 to 4 cm.',
            },
            { heading: 'Needle sites: forearm', body: 'Volar: just medial to the palmaris longus at the junction of the proximal and middle thirds, toward the posterior border of the ulna, 1 to 2 cm.\n\nDorsal: about 1 to 2 cm lateral to the posterior ulna at the same level, perpendicular, 1 to 2 cm.\n\nMobile wad: most lateral forearm, lateral to the radius, perpendicular, 1 to 1.5 cm. [9]' },
            { heading: 'Where and how often', body: 'Within 5 cm of the fracture, in a zone not communicating with it. [3][4][6] Every compartment. [5][8] Repeat: single readings are 35% false positive under anesthesia and a normal first reading does not clear the limb. [4][5][6] Continuous slit-catheter monitoring: sensitivity 94%, specificity 98% in one series. [5]' },
            { heading: 'Interpretation', body: 'Delta-P = diastolic blood pressure minus compartment pressure. 30 mm Hg or less with a consistent exam means fasciotomy. [3][6] BOAST: under 30; urgent decompression considered above 40 mm Hg absolute. [1] Older absolute thresholds: above 30 (MSD, Cone and Inaba) and 45. [4][5][7] AAOS 2025: delta-P above 30 on repeated or continuous monitoring helps rule it out; no adequate evidence for a single absolute cutoff. [2] Normal resting pressure is about 8 mm Hg. [4][7] [Delta-P calculator](#/calculator/cs-delta-p).' },
            { heading: 'Pitfalls', body: 'Low diastolic pressure (record it at the time and correct hypotension) [1][7]. Misplaced or obstructed needle, uncalibrated device, agitation, excess saline, deep anesthetic injection [8]. Asymptomatic low delta-P: 8 of 19 patients never developed symptoms in one study, and delta-P under 30 had 65% specificity in another. [3] Children: higher resting pressures, adult cutoffs unreliable. [13] Relative contraindications: infection at the needle site, bleeding diathesis. [8]' },
        ],
        citations: pick(1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13),
    },
    {
        id: 'cs-differential',
        title: 'Is It Compartment Syndrome?',
        subtitle: 'Mimics and companions, with the consult to open',
        sections: [
            { heading: 'Compartment syndrome favors', body: 'Pain out of proportion, rising analgesic need, pain on passive stretch, tense swollen compartment, paresthesia, early palpable pulses and normal capillary refill. [3][4][6][7]' },
            { heading: 'Acute limb ischemia', body: 'Pale, cold, pulseless limb; a lost pulse with pallor can mean direct arterial injury, and revascularization can itself cause compartment syndrome. [4][7] Open the [Ischemic Limb consult](#/tree/ischemic-limb).' },
            { heading: 'DVT and phlegmasia', body: 'DVT is on the differential; Doppler ultrasound excludes occlusion or thrombus. [10][11] Open the [DVT consult](#/tree/dvt) and the [Unilateral Leg Swelling Hub](#/tree/unilateral-leg-swelling-hub).' },
            { heading: 'Necrotizing soft tissue infection', body: 'On the differential, and group A streptococcal infection can trigger compartment syndrome. [5][11] Open the [Necrotizing Fasciitis consult](#/tree/necrotizing-fasciitis).' },
            { heading: 'Cellulitis', body: 'On the differential. [11] A swollen red limb with fever is different from a tense compartment with stretch pain. See the [Unilateral Leg Swelling Hub](#/tree/unilateral-leg-swelling-hub). There is no adult cellulitis consult in the app; children: [Pediatric Skin and Soft Tissue Infections](#/tree/peds-ssti).' },
            { heading: 'Fracture pain', body: 'A fracture alone causes pain and similar findings, so findings are nonspecific. [7] Pain out of proportion and rising analgesic need separate them. [3] Open [Ankle Fractures](#/tree/ankle-fractures) or [Splinting](#/tree/splinting).' },
            { heading: 'Rhabdomyolysis', body: 'Rhabdomyolysis without compartment syndrome raises CK without a tense compartment, and it can also cause or follow compartment syndrome. [5][11] Open the [Rhabdomyolysis consult](#/tree/rhabdomyolysis).' },
            { heading: 'Neuropraxia and nerve block effect', body: 'Numbness after a block may be the block or a developing compartment syndrome: measure pressures. [3][11]' },
            { heading: 'Extensor retinaculum syndrome (children)', body: 'After a displaced distal tibial physeal fracture: ankle pain, great toe web space numbness, toe extension weakness, with normal anterior compartment pressures. [13]' },
        ],
        citations: pick(3, 4, 5, 6, 7, 10, 11, 13),
    },
    {
        id: 'cs-causes',
        title: 'Causes and High-Risk List',
        subtitle: 'What to check for in every limb injury',
        sections: [
            { heading: 'Most common', body: 'Fracture: 69% of cases in one series, tibial shaft fracture 30%. [3] About 40% of trauma-related cases follow tibial shaft fracture, 23% soft tissue injury alone, 18% forearm fracture. [6] Closed tibial shaft fracture is about one-third of cases and radius-ulna shaft fracture about 20%. [4]' },
            { heading: 'Trauma and vascular', body: 'Crush injury and severe contusion. [7] Reperfusion after vascular injury and repair. [7] Combined arterial and venous injury 41.8%, open fracture 5.9%, closed fracture 2.2%. [5] Proximal tibial and fibular fractures carry a higher rate. [5]' },
            { heading: 'Constriction and compression', body: 'Tight casts, bandages, circumferential dressings and burn eschar. [7] Bivalving a cast lowers pressure by as much as 47%. [6] Prolonged compression during coma or overdose. [7] Positioning (lithotomy, lateral decubitus, traction table), tourniquet over 120 minutes, ill-fitting stockings. [3] Skin traction wrapped too tightly or with too much weight in children. [13]' },
            { heading: 'Envenomation, infiltration, injection', body: 'Snakebite. [7] IV drug injection. [6] IV fluid infiltration, especially in children. [13] See [Snake Envenomation](#/tree/snake-envenomation) and [Vasopressor Extravasation](#/tree/vasopressor-extravasation).' },
            { heading: 'Burns', body: 'Circumferential burns and eschar. [7] See [Burns](#/tree/burns).' },
            { heading: 'Exertional and metabolic', body: 'Severe or unaccustomed exertion. [4][7] Nephrotic syndrome, viral myositis, hypothyroidism, diabetes, ruptured Baker cyst. [4] Group A streptococcal infection. [5]' },
            { heading: 'Bleeding and anticoagulation', body: 'Bleeding disorders, including hemophilia and leukemia, and anticoagulation are risk factors, and trauma may be absent. [4][10] See [Hemophilia](#/tree/hemophilia).' },
            { heading: 'Who and where', body: 'Male sex and age under 35 for traumatic causes. [3] Leg, then forearm, arm, thigh, foot, gluteal region, hand and abdomen. [4]' },
            { heading: 'Hardest to diagnose', body: 'Obtunded patients, regional anesthesia or nerve blocks, young children, and non-fracture causes (delays up to 13 hours in adults, median 48 hours in children). [3][5][13]' },
        ],
        citations: pick(3, 4, 5, 6, 7, 10, 13),
    },
];
