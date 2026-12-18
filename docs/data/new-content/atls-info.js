// myMedKitt: ATLS: Trauma Survey info pages (steps, stop, rail, numbers, Gustilo, spinal shock, neck and limb vascular, chest).
// Citation numbers match ATLS_CITATIONS in ../trees/atls.ts. Only VERIFIED and FROM-APP rows from /tmp/atls/sources2.md are used. Pending clinical sign-off.
import { ATLS_CITATIONS } from '../trees/atls.js';
/** Every [N] a page's text uses, so the page's reference list is exactly what its text cites. */
const usedCitations = (page) => {
    const used = new Set();
    for (const s of page.sections)
        for (const m of s.body.matchAll(/\[(\d+(?:\s*,\s*\d+)*)\](?!\()/g))
            m[1].split(',').forEach((n) => used.add(Number(n)));
    return ATLS_CITATIONS.filter((c) => used.has(c.num));
};
const RAW_PAGES = {
    'atls-steps': {
        id: 'atls-steps',
        title: 'ATLS: Trauma Survey Steps Summary',
        subtitle: 'x, A, B, C, D, E, then the secondary survey',
        citations: [],
        sections: [
            { heading: '1. x: stop severe external bleeding', body: 'The 11th edition added the "x": rapid control of severe external bleeding. A tourniquet or packing with continuous pressure is a highest-level triage criterion. [1][63] Open [x](#/node/atls-x), then [massive transfusion](#/node/atls-mtp) and [TXA](#/node/atls-txa).' },
            { heading: '2. A: airway, with the cervical spine', body: 'Intubate for GCS 8 or lower, an unprotected airway or expected deterioration. NEXUS and the Canadian rule need an alert patient. [34] Open [A](#/node/atls-a) and the [cervical spine rules](#/node/atls-cspine).' },
            { heading: '3. B: breathing', body: 'Tension pneumothorax is a clinical diagnosis: decompress without waiting for imaging. The needle site differs by source. [22] Open [B](#/node/atls-b), [tension](#/node/atls-tension) and [chest tube](#/node/atls-chest-tube).' },
            { heading: '4. C: circulation', body: 'Look for the bleeding first. Class II can look normal. A negative FAST does not rule out injury. [2][28] Open [C](#/node/atls-c), the [class ladder](#/node/atls-class) and [who gets a thoracotomy](#/node/atls-thoracotomy). [31][32]' },
            { heading: '5. D: disability', body: 'Score the GCS as three parts, check the pupils, and rule out bleeding before calling low pressure neurogenic shock. [34] Open [D](#/node/atls-d) and [neurogenic shock vs spinal shock](#/node/atls-ns-vs-ss).' },
            { heading: '6. E: exposure and environment', body: 'Cold carried 40% mortality under 34 °C in one series. Warm to normothermia. [2] Open [E](#/node/atls-e).' },
            { heading: '7. Secondary survey', body: 'Grade open fractures, check tetanus, work up neck wounds, ischemic limbs and tense compartments. Open the [secondary survey](#/node/atls-secondary).' },
            { heading: '8. Special groups and triage', body: 'Older adults, children, pregnant and anticoagulated patients have their own numbers. [7][63] Open [special groups](#/node/atls-special).' },
        ],
    },
    'atls-stop': {
        id: 'atls-stop',
        title: 'ATLS: Trauma Survey: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        citations: [],
        sections: [
            { heading: '🛑 Do NOT wait for imaging to decompress a tension pneumothorax', body: 'It is a clinical diagnosis. The needle site differs between ATLS and ETC, and in radiologic data from 24 studies a needle failed to reach the pleural cavity in 32.84%. [22] [Tension pneumothorax](#/node/atls-tension).' },
            { heading: '🛑 Do NOT let a negative FAST rule out injury', body: 'Abdominal sensitivity was 0.68 in the Cochrane review, and eFAST pneumothorax sensitivity 69%. Verify with a reference test such as CT. [28][29] [FAST and eFAST](#/node/atls-efast).' },
            { heading: '🛑 Do NOT wait for a fast pulse or low pressure to call a bleed', body: 'In the ACS table class II shows no change in blood pressure. Beta-blockers blunt tachycardia in older adults. [2][6] [Hemorrhage class ladder](#/node/atls-class).' },
            { heading: '🛑 Do NOT quote the all-patient CRASH-2 TXA figure as the 3-hour result', body: 'Death from bleeding 4.9% vs 5.7% is the whole trial. After 3 hours the subgroup showed more bleeding deaths with TXA (4.4% vs 3.1%, RR 1.44). [14][15] [TXA](#/node/atls-txa).' },
            { heading: '🛑 Do NOT place the pelvic binder at the iliac crests', body: 'It goes around the greater trochanters. [53] [Pelvis](#/node/atls-pelvis).' },
            { heading: '🛑 Do NOT call low pressure neurogenic shock before ruling out bleeding', body: 'It is a diagnosis of exclusion: eFAST, pelvic film, chest film, exam and labs first. Spinal shock is lost reflexes, not low pressure. [72] [Neurogenic shock vs spinal shock](#/node/atls-ns-vs-ss).' },
            { heading: '🛑 Do NOT use one thoracotomy rule as the whole answer', body: 'EAST uses signs of life, WTA adds CPR minutes by mechanism (blunt 10, torso 15, neck or extremity 5), and ERC uses 15 minutes from loss of signs of life. [31][32] [Who gets a thoracotomy](#/node/atls-thoracotomy).' },
            { heading: '🛑 Do NOT use permissive hypotension in children or brain injury', body: 'ACS TQIP does not recommend it in children, and brain injury needs a higher target (systolic 110, or MAP 80 or more). [2][7] [Permissive hypotension](#/node/atls-perm).' },
            { heading: '🛑 Do NOT trust a normal heart rate in an older adult', body: 'A systolic pressure under 110 is a warning at 65 and older, and beta-blockers hide tachycardia. [6][8] [Older adults](#/node/atls-geri).' },
        ],
    },
    'atls-rail': {
        id: 'atls-rail',
        title: 'ATLS: The survey rail',
        subtitle: 'x, A, B, C, D, E and where each opens',
        citations: [],
        sections: [
            {
                heading: 'The order, drawn',
                image: {
                    src: 'images/atls/atls-rail.svg',
                    alt: 'Vertical rail of six stations: x stop severe external bleeding; A airway with the cervical spine; B breathing; C circulation; D disability; E exposure and environment. Below the rail, a station for the secondary survey and one for special groups and triage.',
                    caption: 'The xABCDE survey order. Original work, Kittech Six.',
                },
                body: 'The 11th edition of ATLS added the "x" in front of the mnemonic: rapid control of severe external bleeding. [1] Each station opens its card: [x](#/node/atls-x), [A](#/node/atls-a), [B](#/node/atls-b), [C](#/node/atls-c), [D](#/node/atls-d), [E](#/node/atls-e), then the [secondary survey](#/node/atls-secondary) and [special groups](#/node/atls-special).',
            },
            {
                heading: 'Who gets the trauma team',
                body: 'Any RED field triage criterion means the highest-level trauma center available. [63] [Field triage criteria](#/node/atls-triage).',
            },
            {
                heading: 'Image Credits',
                body: 'Survey rail: Original work, Kittech Six.',
            },
        ],
    },
    'atls-numbers': {
        id: 'atls-numbers',
        title: 'ATLS: Numbers to know',
        subtitle: 'Every key number, with its source',
        citations: [],
        sections: [
            {
                heading: 'Bleeding and transfusion',
                body: '| Number | What | Source |\n|---|---|---|\n| 3 or more units in 1 hour | Critical administration threshold for red cells | [12] |\n| ABC score 2 or more | 75% sensitive, 86% specific for massive transfusion | [11] |\n| 1:1:1 | Ideal ratio of red cells to plasma to platelets (ACS 2026) | [7] |\n| TXA 1 g over 10 min, then 1 g over 8 h | CRASH-2 dose; within 3 hours | [14][2] |\n| After 3 hours | Bleeding deaths 4.4% vs 3.1% with TXA (RR 1.44) | [15] |\n| Ionised calcium 1.1 to 1.3 mmol/L | European target to keep | [2] |',
            },
            {
                heading: 'Hemorrhage class (ACS table)',
                body: '| Class | Blood loss | Base deficit (mEq/L) | Blood products |\n|---|---|---|---|\n| I | under 15% | 0 to -2 | monitor |\n| II | 15 to 30% | -2 to -6 | possible |\n| III | 31 to 40% | -6 to -10 | yes |\n| IV | over 40% | -10 or worse | massive transfusion protocol |\n\nOnly 9.3% of patients could be assigned a class. [2][4] Mutschler base deficit classes: up to 2, over 2 to 6, over 6 to 10, over 10 mmol/L. [3]',
            },
            {
                heading: 'Shock index and pressure targets',
                body: '| Number | What | Source |\n|---|---|---|\n| 0.5 to 0.7 | Shock index, healthy adult | [2] |\n| 0.9 to 1.0 or more | Tied to transfusion and operation | [2] |\n| Over 1 | Predicts mortality at 65 and older | [8] |\n| 1.22, 1.0, 0.9 | SIPA, ages 4 to 6, 7 to 12, 13 to 16 | [9] |\n| Systolic 80 to 90 | Permissive target, Europe | [2] |\n| Systolic 90, TBI 110 | Permissive target, ACS 2026 | [7] |\n| Under 110 | Warning systolic pressure at 65 and older | [8][63] |\n| Under 70 + (2 x age) | Systolic floor ages 0 to 9 | [63] |',
            },
            {
                heading: 'Breathing',
                body: '| Number | What | Source |\n|---|---|---|\n| 4th or 5th space, anterior midaxillary line, 5 or 8 cm | ATLS needle site, as quoted | [22] |\n| 2nd space, midclavicular line, 14 or 16 gauge | ETC needle site, as quoted | [22] |\n| 32.84% | Needle failure to reach the pleura in radiologic studies | [22] |\n| Under 35 mm on CT | Observe a stable traumatic pneumothorax | [73] |\n| 10 to 14 Fr, 20 to 24 Fr | Pneumothorax tube sizes in the Chest Tube consult | [73] |\n| 28 to 36 Fr | Hemothorax tube sizes in the Chest Tube consult | [73] |\n| Over 1,500 mL, or over 200 mL/hr for 2 to 4 hours | Massive hemothorax thresholds in the Chest Tube consult | [73] |\n| Sensitivity 0.74, specificity 0.96 | FAST in blunt trauma | [28] |',
            },
            {
                heading: 'Thoracotomy',
                body: '| Mechanism | EAST 2015 survival, signs of life or none | WTA 2012 CPR limit |\n|---|---|---|\n| Blunt | 4.6% or 0.7% | under 10 minutes |\n| Penetrating thoracic | 21.3% or 8.3% | under 15 minutes (torso) |\n| Penetrating extrathoracic | 15.6% or 2.9% | under 5 minutes (neck or extremity) |\n\n[31][32] ERC: 15 minutes from loss of signs of life. [82]',
            },
            {
                heading: 'Disability',
                body: '| Number | What | Source |\n|---|---|---|\n| 3 to 15 | GCS range: mild 13-15, moderate 9-12, severe 3-8 | [33] |\n| 1 to 15 | GCS-P, the GCS minus 0, 1 or 2 for nonreacting pupils | [35] |\n| 8 or lower | Intubation trigger in the Head Trauma consult | [71] |\n| MAP 75 to 80 lower, 90 to 95 upper, 3 to 7 days | 2024 SCI guideline | [36] |\n| 99.0% and 12.9% | NEXUS sensitivity and specificity | [40] |\n| 100% and 42.5% | Canadian C-spine rule sensitivity and specificity | [41] |',
            },
            {
                heading: 'Exposure and secondary survey',
                body: '| Number | What | Source |\n|---|---|---|\n| Under 34, 33, 32 °C | Mortality 40%, 69%, 100% | [43] |\n| Gustilo under 1 cm, 1 to 10 cm | Type I and type II wounds | [46] |\n| TIG 250 units IM | For dirty or major wounds with unknown or incomplete history | [51] |\n| Delta pressure 30 mmHg | Compartment threshold, diastolic minus compartment | [55] |\n| Index under 0.90 | Arterial pressure index for arterial injury | [61] |\n| Greater trochanters | Pelvic binder position | [53] |',
            },
            {
                heading: 'Special groups and scores',
                body: '| Number | What | Source |\n|---|---|---|\n| 15 to 20 mL/kg | Pediatric blood aliquots, 20 kg or less | [7] |\n| 25 mg/kg, maximum 2 g | Pediatric TXA bolus (ACS 2026) | [7] |\n| 4 minutes | Resuscitative hysterotomy window | [64] |\n| 0.9368, 0.7326, 0.2908 | RTS weights for GCS, systolic pressure, respiratory rate | [67] |\n| 1 to 75 | Injury Severity Score range | [70] |',
            },
        ],
    },
    'atls-gustilo': {
        id: 'atls-gustilo',
        title: 'ATLS: Gustilo-Anderson open fractures',
        subtitle: 'The ladder and what the antibiotic-timing evidence shows',
        citations: [],
        sections: [
            {
                heading: 'The ladder',
                image: {
                    src: 'images/atls/atls-gustilo-ladder.svg',
                    alt: 'Ladder of five rungs. Type I: wound under 1 cm, low energy. Type II: wound 1 to 10 cm, no extensive soft-tissue damage. Type IIIA: adequate soft-tissue coverage, or high energy whatever the wound size. Type IIIB: extensive soft-tissue loss with bone exposure. Type IIIC: arterial injury needing repair. Sepsis in type III fractures: IIIA 4%, IIIB 52%, IIIC 42%.',
                    caption: 'Gustilo-Anderson ladder. Original work, Kittech Six.',
                },
                body: 'Wound sizes are from a 2025 review (secondary source); the type III subdivision is from the 1984 paper. [45][46] Grading before debridement can underestimate. [46]',
            },
            {
                heading: 'Antibiotic timing',
                body: '| Evidence | Finding |\n|---|---|\n| Meta-analysis, 24 studies, 16 poolable (5,283 patients) | "Delay was not significantly associated with infection" [48] |\n| Threshold review, 2026 | "A 60 min operational target does not establish a biological infection threshold" [49] |\n| Review, 223 publications | Most advised prophylactic systemic antibiotics, broad cover for 2 to 3 days in more severe injuries [47] |\n| Type III, 156 patients | Ceftriaxone alone against cefazolin plus an aminoglycoside: infection 12% vs 17% (P = 0.60) [50] |\n\nAntibiotic choice and doses from a guideline are not in our sources. The Laceration Repair consult says IV cefazolin within 1 hour. [83] Open the [Gustilo card](#/node/atls-gustilo).',
            },
            {
                heading: 'Image Credits',
                body: 'Gustilo ladder: Original work, Kittech Six.',
            },
        ],
    },
    'atls-spinal-shock': {
        id: 'atls-spinal-shock',
        title: 'ATLS: Neurogenic shock vs spinal shock, cord syndromes, ASIA',
        subtitle: 'The comparison, the drawing, the syndromes and the grades',
        citations: [],
        sections: [
            {
                heading: 'Neurogenic shock vs spinal shock',
                image: {
                    src: 'images/atls/atls-neurogenic-vs-spinal.svg',
                    alt: 'Two columns. Neurogenic shock: circulatory, injury at or above T6, slow heart rate, low blood pressure, warm dry skin, rule out hemorrhage first. Spinal shock: neurologic, transient loss of all cord function below the injury, flaccid paralysis, no reflexes, not a circulatory state, four phases over up to 12 months.',
                    caption: 'Neurogenic shock and spinal shock side by side. Original work, Kittech Six.',
                },
                body: 'Rows are from the Neurogenic Shock consult. Neurogenic shock is a diagnosis of exclusion. [72] Open the [comparison card](#/node/atls-ns-vs-ss).',
            },
            {
                heading: 'The cord syndromes',
                image: {
                    src: 'images/atls/kabir-spinal-cord-syndromes.jpg',
                    alt: 'Six spinal cord cross-sections beside body outlines, with the lesion shaded grey: anterior cord, posterior cord, hemicord, transverse cord, small central cord and large central cord. Colors mark the loss of proprioception and position sense (green), motor function (cyan), and pain and temperature (pink).',
                    caption: 'Spinal cord lesions and syndromes. Image: Rian Kabir, Wikimedia Commons (source StatPearls NBK559117), CC BY 4.0, unmodified.',
                    openable: true,
                },
                body: '| Syndrome | Findings |\n|---|---|\n| Central cord | Arms more affected than legs; the most common incomplete cervical cord injury [39] |\n| Anterior cord | Paralysis and loss of pain and temperature on both sides; light touch and proprioception preserved [38] |\n| Brown-Sequard | Same-side motor, vibration and proprioception loss; opposite-side pain and temperature loss from 1 to 2 levels below [38] |\n| Posterior cord | Loss of proprioception and position sense (per the Kabir figure) |',
            },
            {
                heading: 'ASIA impairment scale',
                body: '| Grade | Definition |\n|---|---|\n| A | No motor or sensory function preserved in sacral segments S4-S5 |\n| B | Sensory but not motor function preserved below the level, including S4-S5 |\n| C | More than half of key muscle functions below the level graded under 3 |\n| D | At least half of key muscle functions graded 3 or more |\n| E | Normal |\n\n[37]',
            },
            {
                heading: 'MAP goals',
                body: '2024 guideline: MAP at least 75 to 80 mmHg, not above 90 to 95, for 3 to 7 days (weak recommendation, very low quality evidence). The 2013 target, as the Neurogenic Shock consult states it, was 85 to 90 for 7 days. [36][72] Open the [MAP card](#/node/atls-sci-map).',
            },
            {
                heading: 'Image Credits',
                body: 'Neurogenic and spinal shock comparison: Original work, Kittech Six.\nSpinal cord lesions and syndromes: Rian Kabir, "Kabir Spinal Cord Lesions and Syndromes", Wikimedia Commons (source: StatPearls NBK559117), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), https://commons.wikimedia.org/wiki/File:Kabir_Spinal_Cord_Lesions_and_Syndromes.jpg. Unmodified.',
            },
        ],
    },
    'atls-neck-vascular': {
        id: 'atls-neck-vascular',
        title: 'ATLS: Neck zones, hard signs and limb vascular signs',
        subtitle: 'Zones I to III, the signs, the arterial pressure index',
        citations: [],
        sections: [
            {
                heading: 'Neck zones',
                image: {
                    src: 'images/atls/atls-neck-zones.svg',
                    alt: 'Side view of the neck with three bands. Zone I from the clavicle and sternal notch up to the cricoid cartilage. Zone II from the cricoid up to the angle of the mandible. Zone III from the angle of the mandible up to the skull base. The platysma is marked as the depth that defines a penetrating neck injury.',
                    caption: 'Neck zones I to III. Original work, Kittech Six.',
                },
                body: 'Zone I: clavicles and sternal notch to the cricoid. Zone II: cricoid to the angle of the mandible. Zone III: angle of the mandible to the skull base. [56] The current approach evaluates the neck as a unit, by signs and CT angiography. [58] Open the [neck card](#/node/atls-neck).',
            },
            {
                heading: 'Neck hard and soft signs',
                body: '| | Signs |\n|---|---|\n| Hard | Active bleeding, instability, expanding or pulsatile hematoma, bruit or thrill, hemoptysis, hematemesis, air bubbling [57] |\n| Soft | Stable hematoma, dysphagia or odynophagia, dysphonia, minor subcutaneous emphysema, minor hemoptysis, nerve injury [78] |',
            },
            {
                heading: 'Limb: hard signs and the arterial pressure index',
                body: 'Hard signs: pulsatile bleeding, an expanding or pulsatile hematoma, absent distal pulses, bruit or thrill. They indicate immediate surgical intervention. [60]\n\nArterial pressure index: Doppler pressure distal to the injury divided by the pressure in the uninjured arm. Under 0.90: sensitivity 87%, specificity 97% against arteriography. [61] Over 0.90: no major injury found in the second study. [62] Open the [limb card](#/node/atls-limb).',
            },
            {
                heading: 'Image Credits',
                body: 'Neck zones: Original work, Kittech Six.',
            },
        ],
    },
    'atls-chest': {
        id: 'atls-chest',
        title: 'ATLS: Needle sites, triangle of safety and chest tubes',
        subtitle: 'The two needle sites, the safe triangle, tube sizes, drainage system',
        citations: [],
        sections: [
            {
                heading: 'Needle sites and the triangle of safety',
                image: {
                    src: 'images/atls/atls-chest-sites.svg',
                    alt: 'Drawing of the right chest from the front and side. The triangle of safety is outlined: lateral border of pectoralis major in front, anterior border of latissimus dorsi behind, the line of the 5th intercostal space below and the base of the axilla above. Two needle sites are marked: the 2nd intercostal space on the midclavicular line, and the 4th or 5th intercostal space on the midaxillary line.',
                    caption: 'Triangle of safety and the two needle sites. Original work, Kittech Six.',
                },
                body: 'Triangle of safety: lateral border of pectoralis major in front, anterior border of latissimus dorsi behind, base of the axilla above, and the 5th intercostal space or the nipple-level line below. [24] The sources disagree on the needle site: ATLS 4th or 5th space, anterior midaxillary line (5 or 8 cm needle); ETC 2nd space, midclavicular line (14 or 16 gauge extra-long); the 2025 meta-analysis found a 7 cm needle suitable at either site on the right, and the 2nd space safer on the left. [22] See [Tension pneumothorax](#/node/atls-tension).',
            },
            {
                heading: 'Tube sizes',
                body: '| Source | Says |\n|---|---|\n| Chest Tube consult, pneumothorax | Pigtail 10 to 14 Fr; standard 20 to 24 Fr [73] |\n| Chest Tube consult, hemothorax | Large-bore 28 to 36 Fr [73] |\n| EAST 2021 | Conditionally recommends pigtail in stable hemothorax [25] |\n| 4-trial meta-analysis | No difference in failure or complications; underpowered [26] |\n\nSee [Chest tube size](#/node/atls-tube-size).',
            },
            {
                heading: 'A chest tube in place',
                image: {
                    src: 'images/atls/chest-tube-in-place.jpg',
                    alt: 'An intercostal chest tube leaving the skin of the chest wall, secured with skin sutures, with a paper ruler lying beside it for scale.',
                    caption: 'A chest tube secured at the skin with sutures. Image: C. H. Chen, S. Y. Lee et al., Wikimedia Commons (source StatPearls NBK459199), CC BY 2.5, unmodified.',
                },
                body: 'A tube is secured at the skin, then connected to a drainage system. The picture shows the skin end only.',
            },
            {
                heading: 'The drainage system, labelled',
                image: {
                    src: 'images/atls/chest-drainage-system-labelled.png',
                    alt: 'A chest drainage box seen from the front with labels: suction port, water seal chamber, dry suction regulator, suction monitor bellows, air leak monitor, patient pressure float ball, collection chamber, patient tube clamp, patient connector, swing out floor stand.',
                    caption: 'Labelled chest drainage system. Image: British Columbia Institute of Technology (BCIT), Wikimedia Commons, CC BY-SA 4.0, unmodified.',
                },
                body: 'Parts as labelled by the author. Other systems differ.',
            },
            {
                heading: 'Image Credits',
                body: 'Needle sites and triangle of safety: Original work, Kittech Six.\nChest tube in place: C. H. Chen, S. Y. Lee et al., "ChestTube.jpg", Wikimedia Commons (source: StatPearls NBK459199), CC BY 2.5 (https://creativecommons.org/licenses/by/2.5/), https://commons.wikimedia.org/wiki/File:ChestTube.jpg. Unmodified.\nChest drainage system: British Columbia Institute of Technology (BCIT), "Labelled chest tube drainage system", Wikimedia Commons (source: opentextbc.ca/clinicalskills), CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), https://commons.wikimedia.org/wiki/File:Labelled_chest_tube_drainage_system.png. Unmodified. ShareAlike covers the image and any edit of it.\nEFAST probe positions (in the eFAST card): Valerie M Armstrong, "EFAST View", Wikimedia Commons, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), https://commons.wikimedia.org/wiki/File:EFAST_View.png. Unmodified.',
            },
        ],
    },
};
export const ATLS_INFO_PAGES = Object.fromEntries(Object.entries(RAW_PAGES).map(([key, page]) => [key, { ...page, citations: usedCitations(page) }]));
