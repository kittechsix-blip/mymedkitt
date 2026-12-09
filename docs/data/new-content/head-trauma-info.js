// myMedKitt: Head Trauma info pages (steps summary and image credits, herniation syndromes, skull fracture signs, reversal quick reference, BTF targets).
// Citation numbers match the tree's HEAD_TRAUMA_CITATIONS. Abstract-only, secondary and app-derived sources are labeled there.
// Doses for reversal agents are copied from the app's Anticoagulant Reversal consult; osmotherapy follows Cook 2020 (no hard cutoffs).
import { HEAD_TRAUMA_CITATIONS } from '../trees/head-trauma.js';
const pick = (...nums) => HEAD_TRAUMA_CITATIONS.filter((c) => nums.includes(c.num));
export const HEAD_TRAUMA_INFO_PAGES = [
    {
        id: 'ht-summary',
        title: 'Head Trauma: Steps Summary',
        subtitle: 'Who needs CT, herniation, reversal, osmotherapy',
        sections: [
            { heading: '1 · First look', body: 'Score the GCS and check both pupils. Bands: mild 13 to 15, moderate 9 to 12, severe 3 to 8. [1][8] A blown pupil, posturing, Cushing response or falling GCS means treat for herniation before the CT. [9][18] Open [First look](#/node/ht-start).' },
            { heading: '2 · Who needs a CT', body: 'Adults with minor head injury: Canadian CT Head Rule (five high-risk items, two medium-risk) or New Orleans Criteria (seven findings, more sensitive). [1][2] Anticoagulated or bleeding-disorder patients get a CT. [19] Children: PECARN. [4] Open [Who needs CT](#/node/ht-ct-q).' },
            { heading: '3 · Exam findings', body: 'Raccoon eyes, Battle sign, hemotympanum and CSF leak mean basal skull fracture. [3][12] Open depressed fractures usually need an operation and antibiotics. [11] Open [Exam findings](#/node/ht-exam).' },
            { heading: '4 · Herniation and osmotherapy', body: 'Head of bed 30 degrees, airway, osmotherapy, neurosurgery. [18] Hypertonic saline is suggested over mannitol in TBI; mannitol 0.25 to 1 g/kg; no hard osmolarity or osmolar gap cutoff. [6][7] Hyperventilation is a bridge only. [6] Open [Herniation signs](#/node/ht-herniation-now).' },
            { heading: '5 · Moderate and severe TBI', body: 'Avoid hypotension and hypoxia: SBP at least 100 (age 50 to 69) or at least 110 (age 15 to 49 or over 70). [6] TXA within 3 hours: benefit in GCS 9 to 15, none shown in GCS 3 to 8. [8] Seizure prophylaxis 7 days or less. [6][17] Open [Moderate and severe TBI](#/node/ht-severe).' },
            { heading: '6 · Special situations', body: 'Reverse by agent when the CT shows bleeding. Do not transfuse platelets for antiplatelet-associated bleeding. [13][15] Open [Special situations](#/node/ht-special).' },
            { heading: '7 · Disposition', body: 'Admit for lesions, skull fractures and anticoagulated bleeds. Return precautions for discharge. [12][20] Open [Disposition](#/node/ht-dispo).' },
            {
                heading: 'Evidence status',
                body: 'Read in full: Cook 2020, CRASH-3, BTF 4th edition executive summary, Merck Manual herniation review, AAFP Ebell 2006. Abstract only: Canadian CT Head Rule, New Orleans, PECARN, Bullock 2006, PATCH. Doses for reversal agents, hypertonic saline and levetiracetam are copied from the app\'s audited consults and drug cards. [1][2][3][4][6][7][8][9][13][15][16][17]',
            },
            {
                heading: 'Image credits',
                body: 'Raccoon eyes line drawing: Another-anon-artist-234, CC0, Wikimedia Commons (File:Raccoon-eyes.jpg).\n\nBattle sign diagram: Hariadhi, CC BY-SA 4.0, Wikimedia Commons (File:Battle_sign_hariadhi.svg). Rasterized by Commons.\n\nEpidural hematoma CT: Hellerhoff, CC BY-SA 3.0, Wikimedia Commons (File:Epidurale_Blutung_-_CT_-_WT-KF.jpg).\n\nSubdural hematoma CT: Glitzy queen00, public domain, Wikimedia Commons (File:Trauma_subdural.jpg).\n\nSix types of brain herniation: User:Delldot, CC BY-SA 3.0, Wikimedia Commons (File:Brain_herniation_types.svg). Rasterized by Commons.',
            },
        ],
        citations: pick(1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 15, 16, 17, 18, 19, 20),
    },
    {
        id: 'ht-herniation-syndromes',
        title: 'Herniation Syndromes',
        subtitle: 'What is compressed and what you see',
        sections: [
            {
                heading: 'Six types in one picture',
                image: {
                    src: 'images/head-trauma/herniation-types.png',
                    alt: 'Coronal diagram of the brain with six numbered arrows showing types of herniation',
                    caption: '1 uncal, 2 central (transtentorial), 3 cingulate (subfalcine), 4 transcalvarial, 5 upward, 6 tonsillar. Image: Delldot, CC BY-SA 3.0, via Wikimedia Commons.',
                },
                body: 'Supratentorial: uncal, central, subfalcine, transcalvarial. Infratentorial: upward and tonsillar. Findings below are from the Merck Manual review. [9]',
            },
            { heading: 'Uncal (transtentorial)', body: '**COMPRESSED:** the ipsilateral third cranial nerve and cerebral peduncle.\n\n**FINDINGS:** unilateral dilated, fixed pupil with oculomotor paresis; contralateral hemiparesis; then impaired consciousness, abnormal breathing, fixed unequal pupils and decerebrate posturing. [9]\n\n**KERNOHAN NOTCH:** the contralateral peduncle is pressed on the tentorium, giving a contralateral dilated pupil and ipsilateral hemiparesis. Sources differ on how often (about 5% in Merck, about 25% in WikEM). [9][10]' },
            { heading: 'Central', body: '**COMPRESSED:** both temporal lobes through the tentorial notch, from bilateral mass effects or diffuse edema.\n\n**FINDINGS:** pupils fixed in midposition, decerebrate posturing; later loss of all brainstem reflexes and cessation of respiration. [9]' },
            { heading: 'Subfalcine', body: '**COMPRESSED:** the cingulate gyrus under the falx; one or both anterior cerebral arteries can be trapped and infarct the paramedian cortex.\n\n**FINDING:** contralateral leg paralysis. [9]' },
            { heading: 'Tonsillar and the Cushing reflex', body: '**COMPRESSED:** the cerebellar tonsils through the foramen magnum, compressing the brainstem and obstructing CSF flow.\n\n**FINDINGS:** acute hydrocephalus (impaired consciousness, headache, vomiting, meningismus), dysconjugate eye movements, nystagmus; later abrupt respiratory and cardiac arrest. [9]\n\n**CUSHING REFLEX:** systolic hypertension with increased pulse pressure, irregular respirations and bradycardia. A late finding. [9][10]' },
            { heading: 'Upward', body: '**CAUSE:** an infratentorial mass such as a posterior fossa tumor or cerebellar hemorrhage compresses and kinks the brainstem.\n\n**FINDINGS:** early nausea, vomiting, occipital headache, ataxia; later somnolence, breathing abnormalities and progressive loss of brainstem reflexes. [9]' },
            {
                heading: 'Mass lesions on CT',
                image: {
                    src: 'images/head-trauma/edh-ct.jpg',
                    alt: 'Two axial head CT images; left, a lens-shaped bright collection on the right side of the skull with scalp swelling; right, the same level in bone window',
                    caption: 'Epidural hematoma: brain window (image left is the patient right) and bone window showing a vault fracture. Image: Hellerhoff, CC BY-SA 3.0, via Wikimedia Commons.',
                },
                body: 'Epidural and subdural hematomas can cause midline shift and herniation. Surgical thresholds are in the [Brain Herniation consult](#/tree/brain-herniation). [18]',
            },
            {
                image: {
                    src: 'images/head-trauma/sdh-ct.jpg',
                    alt: 'Axial head CT with a crescent-shaped bright collection along the brain surface and the midline pushed across, with a compressed ventricle',
                    caption: 'Traumatic subdural hemorrhage with midline shift. Image: Glitzy queen00, public domain, via Wikimedia Commons.',
                },
                body: 'Treat herniation signs now: [Herniation signs](#/node/ht-herniation-now).',
            },
        ],
        citations: pick(9, 10, 18),
    },
    {
        id: 'ht-skull-fracture-signs',
        title: 'Skull Fracture Signs',
        subtitle: 'Basilar, depressed and open fractures',
        sections: [
            {
                heading: 'Raccoon eyes',
                image: {
                    src: 'images/head-trauma/raccoon-eyes.jpg',
                    alt: 'Black and white line drawing of a face with dark shading around both eyes',
                    caption: 'Raccoon eyes (line drawing). Image: Another-anon-artist-234, CC0, via Wikimedia Commons.',
                },
                body: 'Bruising around the eyes is a sign of basal skull fracture. [12] It is part of the Canadian CT Head Rule item "any sign of basal skull fracture". [3]',
            },
            {
                heading: 'Battle sign',
                image: {
                    src: 'images/head-trauma/battle-sign.png',
                    alt: 'Diagram of the side of the head and ear with a purple bruise behind the ear labeled bruising behind the ear',
                    caption: 'Battle sign: bruising behind the ear (diagram). Image: Hariadhi, CC BY-SA 4.0, via Wikimedia Commons.',
                },
                body: 'Bruising behind the ear. [12]',
            },
            { heading: 'Other basal skull fracture signs', body: '**HEMOTYMPANUM:** blood behind the eardrum. [3]\n\n**CSF LEAK:** cerebrospinal fluid from the nose (rhinorrhea) or ear (otorrhea). [12]\n\n**WHY IT MATTERS:** any sign is a Canadian high-risk item; in children 2 and older no signs of basilar fracture is a PECARN low-risk predictor. [1][3][4]\n\n**CARE:** admit; bed rest and head elevation until the leak stops. [12] That source is consumer level.\n\n**NOT STATED:** the halo sign, how late bruising appears and antibiotic or vaccine questions were not verified in the sources reviewed.' },
            { heading: 'Depressed and open fractures', body: '**OPERATE:** open (compound) fractures depressed more than the thickness of the cranium should have an operation to prevent infection. Early operation, elevation and debridement are recommended. [11]\n\n**NONOPERATIVE OPTION:** an open depressed fracture may be managed without surgery if there is no clinical or radiographic evidence of dural penetration, significant intracranial hematoma, depression greater than 1 cm, frontal sinus involvement, gross cosmetic deformity, wound infection, pneumocephalus or gross wound contamination. A closed (simple) depressed fracture may be managed nonoperatively. [11]\n\n**ANTIBIOTICS:** all management strategies for open depressed fractures should include antibiotics. [11]' },
        ],
        citations: pick(1, 3, 4, 11, 12),
    },
    {
        id: 'ht-reversal-quickref',
        title: 'Reversal Quick Reference',
        subtitle: 'Anticoagulant and antiplatelet reversal in head trauma',
        sections: [
            { heading: 'How to read this page', body: 'Doses are copied from the app\'s Anticoagulant Reversal consult. [15] PATCH and ANNEXA-I enrolled spontaneous intracerebral hemorrhage, not trauma. [13][14] Full detail: [Anticoagulant Reversal consult](#/tree/anticoag-reversal).' },
            { heading: 'Warfarin', body: '[Vitamin K](#/drug/vitamin-k/warfarin reversal) 10 mg IV over 30 minutes PLUS [4-factor PCC](#/drug/pcc-4factor/warfarin reversal) by INR and weight: INR 1.3 to 2: 15 units/kg (max 1,500); INR 2 to 4: 25 units/kg (max 2,500); INR 4 to 6: 35 units/kg (max 3,500); INR over 6: 50 units/kg (max 5,000). For ICH give the PCC without waiting for the INR. [15] Tool: [PCC dosing](#/calculator/pcc-dosing).' },
            { heading: 'Dabigatran', body: '[Idarucizumab](#/drug/idarucizumab/dabigatran reversal) 5 g IV (two 2.5 g doses no more than 15 minutes apart). If unavailable: 4-factor PCC 50 units/kg (max 5,000 units). [15]' },
            { heading: 'Apixaban, rivaroxaban, edoxaban', body: '4-factor PCC 25 to 50 units/kg IV; 50 units/kg for intracranial bleeding (off-label). Andexanet is not marketed in the US (sales ended 22 December 2025). ANNEXA-I: thrombotic events 10.3% versus 5.6%, ischemic stroke 6.5% versus 1.5%. [14][15]' },
            { heading: 'Heparin and enoxaparin', body: '[Protamine](#/drug/protamine/heparin reversal) 1 mg per 100 units of heparin (time-adjusted, max 50 mg) over 15 minutes. Enoxaparin within 8 hours: 1 mg per 1 mg (max 50 mg); 8 to 12 hours: 0.5 mg per 1 mg; protamine neutralizes only about 50%. Fondaparinux: protamine not effective, consider PCC. [15] Tool: [Protamine dosing](#/calculator/protamine-dosing).' },
            { heading: 'Antiplatelets', body: 'Do not transfuse platelets routinely: in PATCH, adjusted common odds ratio for death or dependence 2.05 (95% CI 1.18 to 3.56). [13] [Desmopressin](#/drug/desmopressin/antiplatelet reversal) 0.3 to 0.4 mcg/kg IV over 20 to 30 minutes is the app consult option. Ticagrelor is reversible, so platelets will not work. [15]' },
        ],
        citations: pick(13, 14, 15),
    },
    {
        id: 'ht-btf-targets',
        title: 'BTF and Cook Targets',
        subtitle: 'BP, ICP, CPP, ventilation, osmotherapy, TXA',
        sections: [
            { heading: 'Brain Trauma Foundation, 4th edition', body: '**SYSTOLIC BP (Level III):** at least 100 mm Hg for ages 50 to 69; at least 110 mm Hg for ages 15 to 49 or over 70 may be considered. [6]\n\n**ICP (Level IIB):** treat above 22 mm Hg. [6]\n\n**CPP (Level IIB):** 60 to 70 mm Hg. [6]\n\n**VENTILATION (Level IIB):** prolonged prophylactic hyperventilation to PaCO2 25 mm Hg or below is not recommended; hyperventilation is a temporizing measure, avoided in the first 24 hours; monitor SjO2 or BtpO2 if used. [6]\n\n**MANNITOL:** effective at 0.25 to 1 g/kg; avoid systolic BP below 90; before ICP monitoring restrict to signs of transtentorial herniation or progressive deterioration. [6]\n\n**STEROIDS (Level I):** not recommended. [6]\n\n**SEIZURE PROPHYLAXIS (Level IIA):** phenytoin is recommended to decrease early seizures (within 7 days); not recommended for late seizures; insufficient evidence for levetiracetam versus phenytoin. [6]' },
            { heading: 'Cook 2020: osmotherapy', body: '**AGENT:** hypertonic sodium solutions are suggested over mannitol for the initial management of raised ICP in TBI (conditional, low-quality evidence). Neither should be used with the expectation of improving neurological outcome. [7]\n\n**OSMOLAR GAP:** insufficient evidence to recommend a cutoff. Clinicians commonly use a serum osmolarity of 320 mOsm/kg or a gap of 20 to 55 as surrogates of mannitol concentration. Osmolarity above 320 did not change AKI incidence in recent studies. The panel suggests using the gap over osmolarity thresholds. [7]\n\n**SODIUM:** avoid severe hypernatremia and hyperchloremia. An upper serum sodium range of 155 to 160 mEq/L and chloride 110 to 115 mEq/L may be reasonable. [7]\n\nCook gives no dose for 3% saline or mannitol; doses on the agent pages come from the app\'s drug cards and BTF. [7][16]' },
            { heading: 'CRASH-3: tranexamic acid', body: 'Adults within 3 hours, GCS 12 or lower or CT bleeding, no major extracranial bleeding: 1 g over 10 minutes then 1 g over 8 hours. All patients: death 18.5% versus 19.8% (RR 0.94, 0.86 to 1.02). GCS 9 to 15: RR 0.78 (0.64 to 0.95). GCS 3 to 8: RR 0.99 (0.91 to 1.07). [8]' },
        ],
        citations: pick(6, 7, 8, 16),
    },
];
