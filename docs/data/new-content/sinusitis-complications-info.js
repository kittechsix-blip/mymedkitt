// myMedKitt: Sinusitis and Complications info pages (steps, Do NOT, danger map, imaging, label doses).
// Citation numbers match SINUSITIS_COMPLICATIONS_CITATIONS.
import { SINUSITIS_COMPLICATIONS_CITATIONS } from '../trees/sinusitis-complications.js';
const pick = (...nums) => SINUSITIS_COMPLICATIONS_CITATIONS.filter((c) => nums.includes(c.num));
export const SINUSITIS_COMPLICATIONS_INFO_PAGES = {
    'sinus-steps': {
        id: 'sinus-steps',
        title: 'Sinusitis and Complications: Steps Summary',
        subtitle: 'Danger first, then bacterial or viral, then treat',
        sections: [
            { heading: '1 · Danger first', body: 'Forehead or scalp swelling, eye signs, severe headache, confusion, seizure, double vision, or diabetes or immune suppression with numbness or black tissue means a complication. [7][8][21] Open [Danger signs](#/node/sinus-danger) and the [Danger Sites](#/info/sinus-danger-map). Forehead lump: [Pott puffy tumor](#/node/sinus-pott). Fungal red flags: [mucormycosis](#/node/sinus-host).' },
            { heading: '2 · Bacterial or viral', body: 'Bacterial if 10 days or more without improvement, severe onset (fever 39 C or higher with purulent discharge or facial pain for 3 or more days), or double sickening. [1][3] No scan for this decision. [1][2][3] Open [Is it bacterial](#/node/sinus-bacterial); viral gets relief only: [viral plan](#/node/sinus-viral).' },
            { heading: '3 · Antibiotic or watch', body: 'IDSA treats at diagnosis; AAO-HNS allows watchful waiting for adults; AAP allows 3 days of observation only for persistent, mild illness in children. [1][2][3] Open [the decision](#/node/sinus-ww).' },
            { heading: '4 · Pick the regimen', body: 'Amoxicillin-clavulanate first line; allergy: doxycycline or a respiratory fluoroquinolone (adult), levofloxacin or clindamycin plus cefixime or cefpodoxime (child). [1] Open [who](#/node/sinus-who) and the [Antibiotics calculator](#/calculator/sinus-antibiotics). Not better: [failed therapy](#/node/sinus-fail).' },
            { heading: '5 · Complication: image', body: 'Contrast CT is fast and the IDSA and AAP choice; MRI is better for intracranial disease and is ESCMID\'s test for brain abscess. A normal early CT does not close the question. [1][3][4][6][10] Open [Which scan](#/node/sinus-imaging).' },
            { heading: '6 · IV antibiotics and surgeons', body: 'Third-generation cephalosporin plus metronidazole (ESCMID); PEG adds linezolid. [4][5] Milligrams are FDA label doses. Drainage by ENT and neurosurgery is part of the treatment. [8] Open [IV antibiotics](#/node/sinus-ivabx) and [who to call](#/node/sinus-call).' },
            { heading: '7 · Hard calls', body: 'Lumbar puncture, steroids, anticoagulation and seizure prophylaxis each rest on weak evidence. [4][10][12][13] Open [the statements](#/node/sinus-lp). Then [disposition](#/node/sinus-dispo-neuro).' },
        ],
        citations: pick(1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 13, 21),
    },
    'sinusitis-complications-stop': {
        id: 'sinusitis-complications-stop',
        title: 'Sinusitis and Complications: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: 'Do NOT send home on oral antibiotics a patient with a danger sign', body: 'Forehead or scalp swelling, eye signs, severe headache, confusion, seizure or double vision is a complication until proven otherwise. [Danger signs](#/node/sinus-danger). [7][8]' },
            { heading: 'Do NOT treat a boggy forehead lump as a skin problem', body: 'Pott puffy tumor is frontal bone infection with a collection; intracranial spread occurs in about 7 of 10 children and 3 of 10 adults. [Pott puffy tumor](#/node/sinus-pott). [7][8][9]' },
            { heading: 'Do NOT treat a collection with antibiotics alone', body: 'Drainage is the cornerstone; antibiotic-only treatment fails. [Pott puffy tumor](#/node/sinus-pott). [8]' },
            { heading: 'Do NOT treat diabetes or immune suppression with numbness or black tissue as routine sinusitis', body: 'Go to the mucormycosis consult now. [Fungal red flags](#/node/sinus-host). [21]' },
            { heading: 'Do NOT be reassured by a normal early head CT', body: 'Early CT can be normal in subdural empyema; repeat it or get MRI. [Which scan](#/node/sinus-imaging). [10]' },
            { heading: 'Do NOT do a lumbar puncture before imaging', body: 'LP is described as hazardous with intracranial suppuration or mass effect, with herniation reported. [LP and other hard calls](#/node/sinus-lp). [10]' },
            { heading: 'Do NOT use a macrolide or trimethoprim-sulfamethoxazole for sinusitis', body: 'About 30% or more pneumococcal resistance. [Adult regimen](#/node/sinus-adult). [1]' },
            { heading: 'Do NOT give doxycycline to young children', body: 'Tooth staining under age 8. [Allergy regimens](#/node/sinus-allergy). [1]' },
            { heading: 'Do NOT use case-report doses for Pott puffy tumor or empyema', body: 'Use the FDA label dose, and where the label has no CNS dose, dose with pharmacy or infectious disease. [IV antibiotics](#/node/sinus-ivabx). [14][15][16][17]' },
            { heading: 'Do NOT start anticoagulation for cavernous sinus thrombosis on your own', body: 'The evidence is observational; decide with neurology, and weigh meningitis and septic embolism risk. [Cavernous sinus](#/node/sinus-cst). [11][12][13]' },
        ],
        citations: pick(1, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 21),
    },
    'sinus-danger-map': {
        id: 'sinus-danger-map',
        title: 'Danger Sites: Where Sinusitis Spreads',
        subtitle: 'Tap a site to open its node',
        sections: [
            { heading: '1 · Forehead swelling', body: 'Pott puffy tumor: frontal bone infection with a collection under the periosteum. [Open the node](#/node/sinus-pott). [7][8]' },
            { heading: '2 · Brain', body: 'Epidural or subdural pus, brain abscess, meningitis. [Open the node](#/node/sinus-brain). [7][9][10]' },
            { heading: '3 · Eye', body: 'Orbital cellulitis and abscess: orbital complications are 74 to 85% of complications. [Open the node](#/node/sinus-eye). [23]' },
            { heading: '4 · Cavernous sinus', body: 'Double vision, eye-movement palsy, ptosis, eye signs on both sides. [Open the node](#/node/sinus-cst). [11][24]' },
            { heading: '5 · Host at risk', body: 'Diabetes or immune suppression with facial numbness, black or necrotic tissue, or eye signs. [Open the node](#/node/sinus-host). [21]' },
        ],
        citations: pick(7, 9, 10, 11, 21, 23, 24),
    },
    'sinus-imaging-info': {
        id: 'sinus-imaging-info',
        title: 'Imaging: Which Study When',
        subtitle: 'No scan for simple sinusitis; contrast imaging for a complication',
        sections: [
            { heading: 'No scan', body: 'Do not image to separate bacterial from viral sinusitis, and do not image acute rhinosinusitis that meets the criteria unless a complication or another diagnosis is suspected. [1][2][3]' },
            { heading: 'Contrast CT: fast', body: 'IDSA prefers contrast CT (axial and coronal) over MRI for a suspected suppurative complication (weak, low). AAP: contrast CT of the sinuses whenever an orbital or CNS complication is suspected. CT shows sinus disease, bone destruction and subperiosteal abscess. [1][3][8]' },
            { heading: 'MRI with contrast: better for the brain', body: 'ACR 2021: MRI has better soft-tissue contrast and better identifies suspected intracranial or orbital complications. ESCMID: MRI for diagnosis of brain abscess (strong). Diffusion imaging shows restricted diffusion in abscess; MRI is superior for dural involvement and venous sinus thrombosis. [4][6][8]' },
            { heading: 'Cavernous sinus', body: 'A 12-patient series preferred contrast MRI and noted another group prefers contrast CT; neither was shown more sensitive. Imaging should show the cavernous sinus, especially with sphenoid sinusitis. [11]' },
            { heading: 'A normal early CT does not close the question', body: 'In subdural empyema the early CT can be normal; repeat CT or MRI as the picture dictates. [10]' },
            { heading: 'Pott puffy tumor in children', body: 'Contrast CT was the main study (47% of cases); CT plus MRI in 18%. [7]' },
            {
                heading: 'Scan: Pott puffy tumor',
                image: { src: 'images/sinusitis-complications/pott-ct-frontal-bone-erosion.jpg', alt: 'Axial CT of the forehead with an arrow at eroded frontal bone over an opacified frontal sinus', caption: 'Pott puffy tumor: frontal bone erosion (arrow) on CT. Joo MJ, Schapira KE. Cureus 2019. doi:10.7759/cureus.6351. CC BY.', openable: true },
                body: 'The arrow marks eroded frontal bone. This is a bone view: pus against the brain needs contrast imaging.',
            },
        ],
        citations: pick(1, 2, 3, 4, 6, 7, 8, 10, 11),
    },
    'sinus-label-doses': {
        id: 'sinus-label-doses',
        title: 'FDA Label Doses for the Intracranial Regimen',
        subtitle: 'The guidelines choose the drugs; these labels give the milligrams',
        sections: [
            { heading: 'Ceftriaxone [14]', body: '**Adult:** 1 to 2 g a day, once or divided every 12 hours; total not above 4 g a day. The label has no CNS-specific adult dose; this consult uses the published meningitis dose, **2 g every 12 hours** [25].\n\n**Child, meningitis:** initial 100 mg/kg (not above 4 g), then 100 mg/kg/day (not above 4 g a day), once a day or divided every 12 hours.\n\nGive over 30 minutes. Never with calcium-containing solutions in the same line.' },
            { heading: 'Cefotaxime [15]', body: '**Adult:** life-threatening infection 2 g IV every 4 hours, up to 12 g a day; moderate to severe 1 to 2 g every 8 hours.\n\n**Child 29 days to 12 years under 50 kg:** 50 to 180 mg/kg/day in 4 to 6 doses, the higher doses for severe infection including meningitis. 50 kg or more: adult dose.' },
            { heading: 'Metronidazole injection [16]', body: '**Adult** (CNS infection and brain abscess are listed): load 15 mg/kg over 1 hour (about 1 g for 70 kg), then 7.5 mg/kg over 1 hour every 6 hours (about 500 mg for 70 kg), first maintenance dose 6 hours after the load. Not above 4 g in 24 hours. Above about 105 kg the load plus three doses passes 4 g in the first 24 hours: agree the dose with pharmacy.\n\n**Child:** the label has no pediatric brain-infection dose. The Orbital Cellulitis consult uses 30 mg/kg/day IV divided every 6 to 8 hours, not above the adult dose. Confirm with pharmacy or infectious disease, but do not delay the first dose.' },
            { heading: 'Meropenem, severe cephalosporin reaction [26]', body: '**Child 3 months or older, meningitis:** 40 mg/kg IV every 8 hours, not above 2 g; over 50 kg 2 g every 8 hours. **Adult:** 2 g IV every 8 hours (app meningitis entry). Give with vancomycin and call infectious disease.' },
            { heading: 'Linezolid [17]', body: 'The label has no CNS indication and no CNS dose: dose with pharmacy or infectious disease. The label has not evaluated courses beyond 28 days; PEG lists linezolid for 30 to 60 days. [5]' },
            { heading: 'Guideline choice [4][5]', body: 'ESCMID: third-generation cephalosporin PLUS metronidazole (strong, moderate). PEG: ceftriaxone or cefotaxime PLUS metronidazole PLUS linezolid, 30 to 60 days; frontal osteomyelitis about 6 weeks. Case-report doses for Pott puffy tumor are not used.' },
        ],
        citations: pick(4, 5, 14, 15, 16, 17, 25, 26),
    },
};
