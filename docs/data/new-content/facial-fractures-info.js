// myMedKitt: Facial Fractures info pages (Steps, Stop, Face Map with sign table, Septum, Antibiotic sources).
// Citation numbers match the tree's FACIAL_FRACTURES_CITATIONS. Doses appear only where a guideline prints them and are labeled by source.
// Both figures are original schematics (Kittech Six). The septum figure follows the drainage described in a pediatric emergency medicine teaching text.
import { FACIAL_FRACTURES_CITATIONS } from '../trees/facial-fractures.js';
const pick = (...nums) => FACIAL_FRACTURES_CITATIONS.filter((c) => nums.includes(c.num));
export const FACIAL_FRACTURES_INFO_PAGES = {
    'ffx-steps': {
        id: 'ffx-steps',
        title: 'Facial Fractures: Steps Summary',
        subtitle: 'Life and sight first, then the bone',
        sections: [
            { heading: '1 · Airway and bleeding', body: 'Both sides of the front of the jaw broken: the tongue falls back. Lateral position, pull the jaw forward, high-volume suction, no head tilt if the neck is not cleared, no nasal tube. [1][4] Open [Airway](#/node/ffx-airway).' },
            { heading: '2 · Neck, brain, eyes', body: 'Neck injury goes with facial fracture in 0.8 to 12% across series. [7] Test vision, light reflex and eye movement. Open [Neck, brain and eyes](#/node/ffx-neck-brain).' },
            { heading: '3 · Sight threats', body: 'Tense orbit with lost vision or light reflex: canthotomy and cantholysis at the bedside, no CT first. [2][10] Child with a white eye that will not move, vomiting or a slow pulse: trapped muscle, surgeon now. [3][14] Use the [Orbit Check](#/calculator/ffx-orbit-check). Open [Tense orbit](#/node/ffx-ocs) and [Trapped muscle](#/node/ffx-webof).' },
            { heading: '4 · Which bone', body: 'Nose and septum, orbit, cheekbone and arch, midface (Le Fort), jaw, forehead, between the eyes. Use the [Face Map](#/info/ffx-face-map). Open [Which bone](#/node/ffx-region).' },
            { heading: '5 · Septum and jaw', body: 'Septal hematoma: look, press, drain within 24 hours with ENT. [18][17] Jaw: five findings, never the tongue blade alone. [28] Use the [Jaw Rule](#/calculator/ffx-jaw-rule). Open [Septum](#/node/ffx-septal) and [Jaw](#/node/ffx-mandible).' },
            { heading: '6 · Image', body: 'CT face when any finding or an unreliable exam; no rule fully excludes a fracture. [45][28][37] Open [Imaging](#/node/ffx-imaging).' },
            { heading: '7 · Leak, bleed, vessels', body: 'Clear nose drip: CSF leak. [41] Bleeding that will not stop: early reduction, embolization. [50][51] High-energy mechanism with mandible or Le Fort II/III: neck vessel screen. [52] Open [CSF](#/node/ffx-csf), [Bleeding](#/node/ffx-bleed), [Neck vessels](#/node/ffx-bcvi).' },
            { heading: '8 · Antibiotics and disposition', body: 'Closed non-operative: none. Operative or open: 24 hours or less. [32][26] Open [Antibiotics](#/node/ffx-antibiotics) and [Disposition](#/node/ffx-dispo).' },
            { heading: 'Where the numbers stop', body: 'Hours to cartilage loss, packing duration, days off nose blowing, and repair windows for zygoma, NOE and frontal sinus: per ENT, plastics or OMFS.' },
        ],
        citations: pick(1, 4, 7, 2, 10, 3, 14, 18, 17, 28, 45, 37, 41, 50, 51, 52, 32, 26),
    },
    'facial-fractures-stop': {
        id: 'facial-fractures-stop',
        title: 'Facial Fractures: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: 'Do NOT call the tongue blade test a rule-out', body: 'Sensitivity 51.7% and specificity 95.0% in the largest prospective study; 95.7% and 63.5% in 1995. The two profiles are nearly opposite. Use the five-finding rule. [28][39] [Jaw](#/node/ffx-mandible).' },
            { heading: 'Do NOT wait for CT in a tense orbit with lost vision', body: 'The diagnosis is clinical. Canthotomy and cantholysis first, imaging after. [2][10] [Tense orbit](#/node/ffx-ocs).' },
            { heading: 'Do NOT pass a nasal tube or a blind balloon through a broken midface or skull base', body: 'Tubes have entered the skull. Use an oral route or a surgical airway, and no blind nasal balloon. [1][5][6] [Airway](#/node/ffx-airway), [Bleeding](#/node/ffx-bleed-steps).' },
            { heading: 'Do NOT leave a broken front jaw flat and unwatched', body: 'Both sides of the front broken: the tongue falls back, and supine raises aspiration risk. Lateral position, jaw forward, suction. [1][4] [Airway](#/node/ffx-airway).' },
            { heading: 'Do NOT tilt the head or use the sniffing position with an uncleared neck', body: 'Neck injury goes with facial fracture in 0.8 to 12% of series. [1][7] [Neck, brain and eyes](#/node/ffx-neck-brain).' },
            { heading: 'Do NOT skip the septum', body: 'A new hematoma may not be bruised; palpate. A missed one costs cartilage. Needle aspiration is not enough. [17][19] [Septal hematoma](#/node/ffx-septal).' },
            { heading: 'Do NOT call a child with a white eye safe while the eye cannot move', body: 'Up-gaze limit, vomiting or a slow pulse is a trapped muscle even when the CT looks normal. [3][13] [Trapped muscle](#/node/ffx-webof).' },
            { heading: 'Do NOT clear the face from a normal exam', body: 'The midface aid missed 15 zygomatic, 12 nasal and 9 orbital fractures; the Wisconsin rule performed worse in outside validation. [28][27] [Who gets a CT](#/node/ffx-imaging).' },
            { heading: 'Do NOT give antibiotics for a closed fracture, a CSF leak, or beyond 24 hours after surgery', body: 'SIS and AAST both advise against it. [32][26] [Antibiotics](#/node/ffx-antibiotics).' },
        ],
        citations: pick(28, 39, 2, 10, 1, 5, 6, 4, 7, 17, 19, 3, 13, 27, 32, 26),
    },
    'ffx-face-map': {
        id: 'ffx-face-map',
        title: 'Face Map: Part by Part',
        subtitle: 'Front view with the sign for each part',
        sections: [
            {
                heading: 'Front view',
                image: {
                    src: 'images/facial-fractures/face-map.svg',
                    alt: 'Front view schematic of the facial skeleton with seven numbered parts: frontal bone, naso-orbito-ethmoid area, nasal bones, orbital floor, zygoma and arch, maxilla, and mandible, each with its clinical sign. The patient right side is on the viewer left.',
                    caption: 'Schematic, not a photograph. Patient right is on the viewer left. Original work, Kittech Six.',
                    openable: true,
                },
                body: 'Tap the figure to enlarge. Several parts often break together. A Le Fort fracture crosses the maxilla, nose and orbit.',
            },
            {
                heading: 'Sign table',
                body: 'Each row: the part, what you see or feel, and where to go.',
                comparisonTable: {
                    columns: [
                        { key: 'part', label: 'Part' },
                        { key: 'signs', label: 'What you see or feel' },
                        { key: 'go', label: 'Go to' },
                    ],
                    rows: [
                        { cells: { part: '1 Frontal', signs: 'Cut over the glabella or brow, depressed bone, forehead numbness, nosebleed, clear nose drip. [41]', go: '[Forehead](#/node/ffx-frontal)' } },
                        { cells: { part: '2 NOE (between the eyes)', signs: 'Rounded eye corners, central fragment moves on lateral lid traction, gap over 35 mm. [18]', go: '[NOE](#/node/ffx-noe)' } },
                        { cells: { part: '3 Nasal bones and septum', signs: 'External deformity; septal hematoma is a high-yield finding. [34] Press the septum. [17]', go: '[Septum](#/node/ffx-septal), [Nose](#/node/ffx-nasal)' } },
                        { cells: { part: '4 Orbital floor', signs: 'Change in globe position, reduced acuity, subconjunctival hemorrhage, V2 numbness. [27] Child: white eye, will not move, vomiting. [3]', go: '[Orbit](#/node/ffx-orbit), [Orbit Check](#/calculator/ffx-orbit-check)' } },
                        { cells: { part: '5 Zygoma and arch', signs: 'Flat cheek, step-off, infraorbital numbness. [34][35]', go: '[Cheekbone](#/node/ffx-zmc)' } },
                        { cells: { part: '6 Maxilla (midface)', signs: 'Pain moving the upper jaw, long face, bite off, loose teeth. [35][28]', go: '[Midface](#/node/ffx-midface)' } },
                        { cells: { part: '7 Mandible', signs: 'Pain on angle squeeze or chin push, bite off, loose tooth, step-off, lower-jaw numbness. [28]', go: '[Jaw](#/node/ffx-mandible), [Jaw Rule](#/calculator/ffx-jaw-rule)' } },
                    ],
                },
            },
            { heading: 'Image credit', body: 'Face Map figure: original work, Kittech Six. Signs from the cited papers.\n\nCT: Cerevisae, Wikimedia Commons, CC BY-SA 4.0. Jaw film: Coronation Dental Specialty Group, Wikimedia Commons, CC BY 3.0.' },
            {
                heading: 'Scan: cheekbone and sinus wall',
                image: { src: 'images/facial-fractures/zygomatic-arch-maxillary-wall-fracture-ct.jpg', alt: 'Axial bone CT labeled with a right zygomatic fracture, a right anterior maxillary sinus wall fracture and blood in the sinus', caption: 'Right zygomatic and maxillary sinus wall fractures. Cerevisae, Wikimedia Commons. CC BY-SA 4.0.', openable: true },
                body: 'Blood in the sinus after a blow to the face points to a wall fracture: trace every wall.',
            },
            {
                heading: 'Film: mandible body',
                image: { src: 'images/facial-fractures/mandible-body-fracture-panoramic.jpg', alt: 'Panoramic jaw film with an arrow at a fracture line through the right mandibular body', caption: 'Right mandibular body fracture (arrow). Coronation Dental Specialty Group, Wikimedia Commons. CC BY 3.0.', openable: true },
                body: 'The arrow marks the fracture line. The jaw is a ring: look for a second break.',
            },
        ],
        citations: pick(41, 18, 34, 17, 27, 3, 35, 28),
    },
    'ffx-septum': {
        id: 'ffx-septum',
        title: 'Septal Hematoma: Cross-Section',
        subtitle: 'What it looks like and where the incision goes',
        sections: [
            {
                heading: 'Cross-section through the nose',
                image: {
                    src: 'images/facial-fractures/septum.svg',
                    alt: 'Schematic cross-section of the nose showing the septal cartilage in the middle, blood collections on both sides between the cartilage and its lining, narrowed nasal passages, and a dashed incision line at the lowest point of one collection.',
                    caption: 'Schematic, not a photograph. Patient right is on the viewer left. Drainage as described in a pediatric emergency medicine teaching text. Original work, Kittech Six.',
                    openable: true,
                },
                body: 'Blood under the lining (mucoperichondrium) on both sides cuts off the blood supply to the cartilage. [19]',
            },
            { heading: 'How it is drained (with ENT)', body: 'A horizontal incision through the mucosa and perichondrium over the hematoma, or an L-shaped incision at its lowest, most dependent part. Superficial: do not cut the septal cartilage. Needle aspiration is not enough. Pack, give a broad-spectrum antibiotic and recheck at 24 hours with ENT. [17] Quilting sutures alone are another option. [20]' },
            { heading: 'Per ENT', body: 'Hours to cartilage loss, local anesthetic, packing duration and the antibiotic dose and duration: per ENT.' },
            { heading: 'Source', body: 'The technique above is from a pediatric emergency medicine teaching text, not a guideline; the 24-hour drainage target is from a midface trauma review. [17][18] Back to [Septal hematoma](#/node/ffx-septal-drain).' },
        ],
        citations: pick(19, 17, 20, 18),
    },
    'ffx-antibiotic-sources': {
        id: 'ffx-antibiotic-sources',
        title: 'Antibiotics in Facial Fractures: Who Says What',
        subtitle: 'SIS, AAST and one institutional guideline',
        sections: [
            {
                heading: 'Side by side',
                body: 'Adults. No study compared antibiotic types, so no best agent can be named. [26]',
                comparisonTable: {
                    columns: [
                        { key: 'src', label: 'Source' },
                        { key: 'closed', label: 'Closed, non-operative' },
                        { key: 'op', label: 'Operative or open' },
                    ],
                    rows: [
                        { cells: { src: 'SIS guideline 2021 (GRADE; grades not in the abstract) [32]', closed: 'Recommends against prophylactic antibiotics (upper face, midface, mandible).', op: 'Against antibiotics started more than 1 hour before surgery, and against antibiotics beyond 24 hours after surgery, mandible included. A dose within 1 hour of surgery is not what SIS advises against. No agent or dose. Open fracture waiting for theatre: agree the start time with the surgeon.' } },
                        { cells: { src: 'AAST consensus 2024 (expert opinion, not graded) [26]', closed: 'None for orbital, upper face, midface or mandible. None for CSF leak. None for nasal packing in traumatic epistaxis.', op: 'Open mandible (communicates with the mouth), contaminated, posterior-table frontal sinus: 24 hours or less. Clean operative: none after surgery. Agents named: cefazolin; ceftriaxone; ampicillin-sulbactam; clindamycin if penicillin allergic. No doses.' } },
                        { cells: { src: 'INSTITUTIONAL: Orlando Regional Medical Center, 2021, Level 3, not peer reviewed [49]', closed: 'No antibiotics for non-operative fractures. Skull fracture with or without CSF leak: none.', op: 'Open mandible: ampicillin-sulbactam 3 g IV every 6 hours for 24 hours after surgery. Other operative facial fractures: cefazolin 1 g IV every 8 hours for 24 hours after surgery.' } },
                    ],
                },
            },
            { heading: 'A conflict inside the institutional guideline', body: 'It has a Level 3 line recommending 3 to 5 days of antibiotics for non-operative sinus fractures. That line disagrees with SIS and AAST, and with the trial it cites, in which sinusitis occurred in 95% with antibiotics and 88% with saline. [49][32][26] No regimen is given here for closed fractures.' },
            { heading: 'Trials and reviews on duration', body: 'Cefazolin 1 g IV before surgery and 8 hours later: infection 9% with versus 42% without in 101 patients (79 mandible). [49] Scoping review of 16 studies: no study comparing up to 24 hours with longer found a difference; continue to 24 hours after closure at most in mandible fractures. [55]' },
            { heading: 'CSF leak and skull base', body: 'AAST: prophylaxis not recommended. [26] Cochrane, 5 trials: no support for prophylaxis in basilar skull fracture, with or without a leak. [48]' },
            { heading: 'Tetanus', body: 'Unknown or under 3 doses: vaccine, plus immune globulin unless the wound is clean and minor. 3 or more doses: no immune globulin (except HIV or severe immunodeficiency with a contaminated wound); booster if the last was more than 10 years ago (clean minor wound) or 5 or more years ago (other wounds). [54] See [Tetanus](#/tree/tetanus).' },
        ],
        citations: pick(32, 26, 49, 55, 48, 54),
    },
};
