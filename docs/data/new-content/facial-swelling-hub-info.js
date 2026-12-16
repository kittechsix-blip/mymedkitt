// myMedKitt: Facial Swelling Hub info pages (steps, stop, differential by location, imaging by question).
// Citation numbers match FACIAL_SWELLING_HUB_CITATIONS.
import { FACIAL_SWELLING_HUB_CITATIONS } from '../trees/facial-swelling-hub.js';
const pick = (...nums) => FACIAL_SWELLING_HUB_CITATIONS.filter((c) => nums.includes(c.num));
export const FACIAL_SWELLING_HUB_INFO_PAGES = {
    'fs-steps': {
        id: 'fs-steps',
        title: 'Facial Swelling: Steps Summary',
        subtitle: 'Sick check, location, verdict',
        sections: [
            { heading: '1. Airway and anaphylaxis', body: 'Voice change, drooling, stridor, raised tongue: upright, airway team, plan before any scan. Hives, wheeze, vomiting or low blood pressure: [epinephrine IM now](#/node/fs-anaphylaxis-verdict). [1][3]' },
            { heading: '2. Host', body: 'Glucose on every facial infection. Diabetes, ketoacidosis, neutropenia, transplant or steroids: [mucor check](#/node/fs-mucor-entry) before anything else. Look at the turbinates and palate. Test cheek sensation. [4][5]' },
            { heading: '3. Eye', body: 'Lift the lid. Acuity, pupils, color vision, movement, proptosis. Pain with movement, limited movement or proptosis is [orbital](#/node/fs-orbital-verdict) until imaged. [6]' },
            { heading: '4. Location', body: 'Open the [location list](#/node/fs-triage) or the Face Map in the toolbar.' },
            { heading: '5. Nothing fits', body: 'Run the [default bundle](#/node/fs-rescue), mark the edge, [recheck](#/node/fs-reassess), then [image](#/node/fs-imaging).' },
            { heading: '6. Disposition', body: 'Voice, swallow, vision, eye movement, cheek sensation, palate and turbinates, mouth opening. All seven before [home](#/node/fs-dispo-home).' },
        ],
        citations: pick(1, 3, 4, 5, 6),
    },
    'facial-swelling-hub-stop': {
        id: 'facial-swelling-hub-stop',
        title: 'Stop: Facial Swelling Pitfalls',
        subtitle: 'Nine ways this goes wrong',
        sections: [
            { heading: '1. Calling it sinusitis in a diabetic', body: 'Facial pain, numbness or an eye sign in diabetes is mucor until the nose and palate are seen. [Mucor check](#/node/fs-mucor-entry). [4]' },
            { heading: '2. Waiting for black tissue', body: 'Early mucosa can be pale or swollen. No eschar does not clear the patient. [High-risk host, clean exam](#/node/fs-mucor-watch). [7]' },
            { heading: '3. Waiting for biopsy', body: 'Treatment starts on suspicion. [Act now](#/node/fs-mucor-verdict). [4]' },
            { heading: '4. Laying a threatened airway flat for CT', body: 'Airway plan first. [Deep neck infection](#/node/fs-deepneck-verdict). [1]' },
            { heading: '5. Not lifting the lid', body: 'A swollen-shut eye is an unexamined eye. [Around the eye](#/node/fs-eye-entry). [6]' },
            { heading: '6. Draining a forehead lump', body: 'A doughy forehead may be Pott puffy tumor with pus inside the skull. Image first. [Forehead](#/node/fs-pott-verdict). [17]' },
            { heading: '7. Missing the septum', body: 'Press both sides after any nasal injury. [Septal hematoma](#/node/fs-septal-verdict). [18]' },
            { heading: '8. Repeating allergy drugs for angioedema without hives', body: 'Bradykinin swelling often does not respond. Watch the airway, not the drug list. [Angioedema](#/node/fs-angioedema-verdict). [2]' },
            { heading: '9. Calling puffy eyes an allergy', body: 'Dip the urine, check the blood pressure, look at the neck veins. [Whole face](#/node/fs-diffuse-entry). [31][33]' },
        ],
        citations: pick(1, 2, 4, 6, 7, 17, 18, 31, 33),
    },
    'fs-ddx': {
        id: 'fs-ddx',
        title: 'Facial Swelling: Differential by Location',
        subtitle: "Can't miss first, then common",
        image: {
            src: 'images/facial-swelling-hub/differential-by-location.svg',
            alt: 'Front view of a face with nine labeled regions, each naming its most dangerous cause: forehead, Pott puffy tumor; eye, orbital cellulitis; nose, mucormycosis or septal abscess; cheek, mucormycosis or necrotizing infection; lips and tongue, anaphylaxis or angioedema; parotid, suppurative parotitis; jaw, Ludwig angina; ear, mastoiditis; whole face, anaphylaxis or superior vena cava syndrome',
            caption: 'The cause you cannot miss at each site. Original work, Kittech Six.',
            openable: true,
        },
        sections: [
            { heading: 'Any location, high-risk host', body: "**Can't miss:** [mucormycosis](#/tree/mucormycosis). Diabetes, ketoacidosis, neutropenia, transplant, steroids. [4][5]" },
            { heading: 'Forehead', body: "**Can't miss:** [Pott puffy tumor](#/tree/sinusitis-complications/node/sinus-pott), [frontal sinus fracture](#/tree/facial-fractures/node/ffx-frontal).\n\n**Common:** hematoma, cellulitis or abscess. [17][37]" },
            { heading: 'Around the eye', body: "**Can't miss:** [orbital cellulitis](#/tree/orbital-cellulitis), mucormycosis, [cavernous sinus thrombosis](#/tree/diplopia/node/diplopia-cavernous), [orbital compartment syndrome](#/tree/lateral-canthotomy).\n\n**Common:** preseptal cellulitis, [dacryocystitis](#/node/fs-dacryo-verdict), allergy, orbital fracture. [6][10][14][15]" },
            { heading: 'Nose and central face', body: "**Can't miss:** mucormycosis, [septal hematoma or abscess](#/tree/facial-fractures/node/ffx-septal), cavernous sinus thrombosis.\n\n**Common:** [nasal fracture](#/tree/facial-fractures/node/ffx-nasal), [furuncle or cellulitis](#/node/fs-skin-verdict). [10][18]" },
            { heading: 'Cheek and upper lip', body: "**Can't miss:** mucormycosis, [necrotizing infection](#/tree/necrotizing-fasciitis/node/nf-head-neck), midface fracture.\n\n**Common:** [dental space infection](#/tree/odontogenic-infection), cellulitis or erysipelas, [sinusitis](#/tree/sinusitis-complications). [9][19]" },
            { heading: 'Lips and tongue', body: "**Can't miss:** [anaphylaxis](#/tree/anaphylaxis), [angioedema](#/tree/angioedema), [Ludwig angina](#/tree/deep-neck-infection/node/dni-ludwig).\n\n**Common:** lip infection, dental abscess, injury. [1][2][3]" },
            { heading: 'In front of the ear and jaw angle', body: "**Can't miss:** [suppurative parotitis or abscess](#/tree/parotitis-mumps), deep space infection, parotid tumor.\n\n**Common:** mumps and other viral parotitis, [salivary stone](#/tree/sialolithiasis), [mandible fracture](#/tree/facial-fractures/node/ffx-mandible). [23][24]" },
            { heading: 'Lower jaw and under the chin', body: "**Can't miss:** Ludwig angina, [deep neck infection](#/tree/deep-neck-infection), unstable mandible fracture.\n\n**Common:** dental abscess, submandibular stone, [lymph node](#/tree/lymphadenopathy-hub). [1][9][26]" },
            { heading: 'Ear and behind it', body: "**Can't miss:** [mastoiditis](#/tree/ear-infection/node/ear-mastoid-assess), [necrotizing otitis externa](#/tree/ear-infection/node/ear-moe-workup).\n\n**Common:** [auricular hematoma](#/tree/auricular-hematoma-drainage), [perichondritis](#/tree/auricular-hematoma-drainage/node/ahd-perichondritis). [27][28][29][30]" },
            { heading: 'Whole face or both sides', body: "**Can't miss:** anaphylaxis, angioedema, [superior vena cava syndrome](#/tree/oncological-emergencies/node/onc-svc-recognize), [preeclampsia](#/tree/htn-pregnancy), [DRESS](#/tree/dress-syndrome), [myxedema](#/tree/thyroid).\n\n**Common:** contact dermatitis, [kidney cause](#/node/fs-renal-verdict). [31][32][33][34][35][36]" },
            {
                heading: 'Photo: facial erysipelas',
                image: { src: 'images/facial-swelling-hub/facial-erysipelas-cdc-phil2874.jpg', alt: 'Bright red, shiny, raised swelling with a sharp edge over the cheek and nose', caption: 'Facial erysipelas. CDC / Dr. Thomas F. Sellers, Emory University, PHIL #2874. Public domain.', openable: true },
                body: 'Bright, raised, sharp-edged and hot. Black, numb or pain out of proportion is not this.',
            },
        ],
        citations: pick(1, 2, 3, 4, 5, 6, 9, 10, 14, 15, 17, 18, 19, 23, 24, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37),
    },
    'fs-imaging-guide': {
        id: 'fs-imaging-guide',
        title: 'Imaging by Question',
        subtitle: 'Pick the test by what you fear',
        sections: [
            { heading: 'Deep infection or abscess', body: '**Contrast CT of face and neck.** Airway safe first. In pooled studies a CT call of neck abscess was right 83% of the time, so some "abscesses" are cellulitis. [38]' },
            { heading: 'Suspected mucormycosis', body: '**Contrast MRI** of sinuses, orbits and brain, with CT for bone. In one series of 17 cases and 6 controls, MRI sensitivity was 85 to 86% and CT 57 to 69%. Neither clears a high-risk patient alone: endoscopy does the rest. Never delay treatment for a scan. [4][8]' },
            { heading: 'Orbital or intracranial spread from a sinus', body: '**Contrast CT** is the IDSA and AAP first choice. ACR notes MRI shows intracranial and orbital complications better. Fast CT first, MRI when brain spread is the question. [11][12][21]' },
            { heading: 'Cavernous sinus', body: '**MRI with MR venography**, or contrast CT venography if MRI will take too long. [13]' },
            { heading: 'Facial injury', body: '**CT face without contrast** for suspected frontal, midface or jaw fracture. A simple nasal fracture is a clinical diagnosis. [37]' },
            { heading: 'Parotid or salivary gland', body: '**Ultrasound or contrast CT** for abscess. [24]' },
            { heading: 'Mastoid', body: '**Contrast CT.** MRI is better for intracranial infection. [27]' },
            { heading: 'No scan needed', body: 'Uncomplicated sinusitis, simple preseptal cellulitis with a fully normal eye exam, simple nasal fracture, contact dermatitis. [11][21]' },
        ],
        citations: pick(4, 8, 11, 12, 13, 21, 24, 27, 37, 38),
    },
};
