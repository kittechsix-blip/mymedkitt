// myMedKitt: Odontogenic Infection info pages: steps, stop, spaces and antibiotics.
// Citation numbers match ODONTOGENIC_INFECTION_CITATIONS. Flynn points use only rows on which two secondary reproductions agree.
import { ODONTOGENIC_INFECTION_CITATIONS } from '../trees/odontogenic-infection.js';
const pick = (...nums) => ODONTOGENIC_INFECTION_CITATIONS.filter((c) => nums.includes(c.num));
export const ODONTOGENIC_INFECTION_INFO_PAGES = {
    'odi-steps': {
        id: 'odi-steps',
        title: 'Odontogenic Infection: Steps Summary',
        subtitle: 'Airway, space, drain, antibiotic, disposition',
        sections: [
            { heading: '1 · Airway first', body: 'Voice, drooling, floor of mouth, trismus, swallowing, sepsis. Any airway sign: upright, monitored, senior airway operator and OMFS or ENT now. [4][5] Open [Start](#/node/odi-start) and [Airway](#/node/odi-airway). Tool: [Airway Risk](#/calculator/odi-airway-risk).' },
            { heading: '2 · Which space', body: 'The tooth gives the route, the exam gives the space. [4][25] Open [Which space](#/node/odi-where), [localized abscess](#/node/odi-local), [one or two spaces](#/node/odi-moderate) and [deep spaces](#/node/odi-severe). Tool: [Space Finder](#/calculator/odi-space-finder). Toothache without swelling: [no antibiotic](#/node/odi-toothache).' },
            { heading: '3 · Drain and image', body: 'CT only once the airway is safe; it cannot rule pus out. [14][15] Source control is the treatment. [1][34] Open [CT](#/node/odi-ct) and [Source control](#/node/odi-source).' },
            { heading: '4 · Antibiotic', body: 'None after same-day drainage of a localized abscess. Oral amoxicillin 500 mg three times a day for systemic signs. IV ampicillin-sulbactam for deep disease. [1][21] Open [Does this patient need one](#/node/odi-abx-q), [oral](#/node/odi-abx-oral), [oral failure](#/node/odi-abx-fail), [IV](#/node/odi-abx-iv) and [steroids](#/node/odi-steroid).' },
            { heading: '5 · Pain', body: 'NSAID with or without acetaminophen first. [2] Open [Pain control](#/node/odi-pain).' },
            { heading: '6 · Spread and special groups', body: 'Eye signs: [orbit and cavernous sinus](#/node/odi-upper). Children: [adult guideline does not apply](#/node/odi-peds). Immunocompromised or diabetic: [adult guideline excludes them](#/node/odi-immuno). [1]' },
            { heading: '7 · Disposition', body: 'Choose the level of care: [Disposition](#/node/odi-dispo), [ICU or monitored bed](#/node/odi-dispo-icu), [admit](#/node/odi-dispo-admit), [home with antibiotic](#/node/odi-dispo-home-abx), [home without antibiotic](#/node/odi-dispo-home).' },
        ],
        citations: pick(1, 2, 4, 5, 14, 15, 21, 25, 34),
    },
    'odontogenic-infection-stop': {
        id: 'odontogenic-infection-stop',
        title: 'Odontogenic Infection: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT lie the patient flat or send an airway patient to CT alone', body: 'Floor-of-mouth oedema, drooling, a muffled voice or stridor mean the airway can close. Sit upright, monitor and bring the senior airway operator first. [Airway](#/node/odi-airway)' },
            { heading: '🛑 Do NOT let one sign clear or condemn the airway', body: 'Dyspnea and stridor did not predict difficult intubation in 361 patients, but only 12 and 4 had them. Dysphagia raised tracheostomy risk. The data on trismus conflict: plan for a hard airway. No millimetre cut-off is validated. [Airway Risk](#/calculator/odi-airway-risk)' },
            { heading: '🛑 Do NOT prescribe an antibiotic for tooth pain without swelling', body: 'Pulpitis and apical periodontitis without swelling: no antibiotic, treat the pain, send to dental care. [Toothache](#/node/odi-toothache)' },
            { heading: '🛑 Do NOT use an antibiotic instead of drainage or tooth treatment', body: 'Source control is the main treatment. Extraction waited more than 3 days went with mediastinitis in 3 of 3 in one series. [Source control](#/node/odi-source)' },
            { heading: '🛑 Do NOT read a CT of "cellulitis" as no pus', body: 'Rim, size and air overlap between abscess and cellulitis, and sensitivity and specificity are unreliable. The exam and the course decide. [CT](#/node/odi-ct)' },
            { heading: '🛑 Do NOT apply the adult dental guideline to children or the immunocompromised', body: 'The ADA 2019 guideline covers immunocompetent adults only. [Children](#/node/odi-peds), [immunocompromised or diabetic](#/node/odi-immuno)' },
            { heading: '🛑 Do NOT give a routine steroid for airway oedema', body: 'The pooled benefit is a shorter stay of 1.6 days at low certainty; one cohort had more airway compromise with steroids. No graded evidence supports airway oedema as an indication. [Steroids](#/node/odi-steroid)' },
            { heading: '🛑 Do NOT dismiss eyelid swelling or eye pain with a dental infection', body: 'Orbital oedema, chemosis, proptosis or ophthalmoplegia means orbital or cavernous sinus spread. [Upper face](#/node/odi-upper)' },
            { heading: '🛑 Do NOT reach for clindamycin by default', body: 'It is for confirmed severe penicillin allergy. Resistance ran 11 to 52% across series and it carries a boxed warning for C. difficile colitis. Ask what the allergy was. [Oral antibiotic](#/node/odi-abx-oral)' },
        ],
        citations: pick(1, 4, 8, 9, 13, 14, 16, 22, 35),
    },
    'odi-spaces': {
        id: 'odi-spaces',
        title: 'Spaces of the Face and Jaw',
        subtitle: 'Flynn points as reproduced in two reviews',
        sections: [
            { heading: 'How to read the points', body: 'The Flynn Odontogenic Infection Severity Score adds the points of every space involved at presentation. [4][5] Only rows on which both reviews agree are shown here. A higher score meant more spaces and a harder airway in cohorts: 5 or more went with difficult intubation (OR 3.70; sensitivity 69%, specificity 63%, PPV 23%, NPV 93%) in a retrospective series of patients needing surgery. [6] It is not a validated ED rule. The original Flynn table was not available to check.' },
            { heading: 'LOW · 1 point', body: '**Vestibular, buccal, infraorbital (canine).** Buccal is the commonest single space. [4] Maxillary teeth spread most often to the buccal space. [30] In children the canine fossa abscess was the commonest diagnosis in one surgical series. [32]' },
            { heading: 'MODERATE · 2 points', body: '**Submandibular, submental, sublingual, pterygomandibular, submasseteric, superficial temporal.** A lower molar breaking through the inner jaw ABOVE the mylohyoid forms a sublingual abscess; BELOW it, a submandibular one. [4][25] Submandibular is the commonest space in multi-space disease. [4] Masticator spaces were involved in 78% of 37 severe cases. [18]' },
            { heading: 'SEVERE · 3 points', body: '**Lateral pharyngeal (parapharyngeal), retropharyngeal, pretracheal, danger space, mediastinum.** A lower third molar can spread directly to the pterygomandibular, lateral pharyngeal and retropharyngeal spaces, then the danger space and the mediastinum. [4] Descending mediastinitis mortality is now 25 to 40%. [4]' },
            { heading: 'Ludwig angina', body: 'Submental plus both submandibular plus both sublingual spaces: drooling, dysphonia, brawny neck oedema and a tongue pushed up and back. Lower molars are the usual source. [4] Pathway: [deep neck infection](#/tree/deep-neck-infection/node/dni-ludwig).' },
            { heading: 'Not used because the reviews disagree', body: 'Subperiosteal, deep temporal, infratemporal and intracranial points differ between the two reproductions of the Flynn table, so no point value is given for them. Surface landmarks for each space (for example, where a canine-space abscess shows on the face) were not found in any source, so none is stated.' },
            { heading: 'Use it', body: 'Open the [Space Finder](#/calculator/odi-space-finder) or return to [Which space](#/node/odi-where).' },
            {
                heading: 'Scan: masticator space abscess',
                image: { src: 'images/odontogenic-infection/masticator-abscess-ct.jpg', alt: 'Axial contrast CT of the jaw with a swollen left masseter and a rim-enhancing collection beside the mandible', caption: 'Masticator space abscess (green arrows) with a swollen masseter (yellow). Elmshiti HG, et al. Cureus 2026. doi:10.7759/cureus.114668. CC BY 4.0.', openable: true },
                body: 'Green arrows: rim-enhancing collection beside the jaw. Yellow: swollen masseter. Pink: deeper tissue around the throat. At the bedside this patient cannot open the mouth.',
            },
        ],
        citations: pick(4, 5, 6, 18, 25, 30, 32),
    },
    'odi-antibiotics': {
        id: 'odi-antibiotics',
        title: 'Odontogenic Infection: Antibiotics',
        subtitle: 'Adult oral, adult IV, failure, allergy, duration',
        sections: [
            { heading: 'When to give one', body: 'Not after same-day drainage or definitive dental treatment of a localized abscess (strong, very low certainty). Prescribe for systemic involvement: fever, malaise, fascial space or node spread. Prescribe with urgent referral when dental treatment is not available. [1] Source control comes first. [34]' },
            {
                heading: 'Oral, immunocompetent adult (ADA 2019)',
                body: 'Review within 3 days. Stop 24 hours after symptoms resolve. Children and immunocompromised adults are excluded. [1]',
                drugTable: [
                    { drug: 'Amoxicillin (preferred)', regimen: '500 mg PO three times daily for 3 to 7 days. [1]' },
                    { drug: 'Penicillin VK', regimen: '500 mg PO four times daily for 3 to 7 days. [1]' },
                    { drug: 'Cephalexin (allergy without anaphylaxis, angioedema or hives)', regimen: '500 mg PO four times daily for 3 to 7 days. Anaerobic activity is poorly described: add metronidazole early if slow. [1]' },
                    { drug: 'Clindamycin (allergy with anaphylaxis, angioedema or hives)', regimen: '300 mg PO four times daily for 3 to 7 days. Boxed warning for C. difficile colitis. [1][22]' },
                    { drug: 'Azithromycin (same allergy group)', regimen: '500 mg on day 1 then 250 mg daily for 4 more days. Higher resistance. [1]' },
                ],
            },
            {
                heading: 'Oral failure (ADA 2019)',
                body: 'First ask about undrained pus or a deeper space. Worse or deeper concern: emergent evaluation. [1]',
                drugTable: [
                    { drug: 'No allergy', regimen: 'Add metronidazole 500 mg PO three times daily for 7 days, OR switch to amoxicillin-clavulanate 500/125 mg PO three times daily for 7 days. [1]' },
                    { drug: 'Penicillin allergy', regimen: 'Add metronidazole 500 mg PO three times daily for 7 days. [1]' },
                ],
            },
            {
                heading: 'IV, hospitalised adult',
                body: 'Drug choice from the German PEG guideline (aminopenicillin with beta-lactamase inhibitor, or clindamycin). Milligrams from FDA labels and the IDSA table; the labels do not list odontogenic infection. No adult source gave an IV-to-oral switch rule or an IV duration. [20][21][22][3]',
                drugTable: [
                    { drug: 'Ampicillin-sulbactam', regimen: '3 g (2 g + 1 g) IV every 6 hours over 15 to 30 minutes; label range 1.5 to 3 g. Sulbactam maximum 4 g a day. [21]' },
                    { drug: 'Clindamycin (penicillin allergy)', regimen: '600 mg IV every 8 hours (IDSA table); label 1,200 to 2,700 mg a day in 2 to 4 doses for more severe infection. [3][22]' },
                    { drug: 'Vancomycin', regimen: 'Add for MRSA risk with SIRS or markedly impaired host defences (IDSA strong, low certainty). Dose by the Sepsis / MRSA card. [3]' },
                    { drug: 'Metronidazole', regimen: '15 mg/kg IV load (about 1 g), then 7.5 mg/kg every 6 hours; maximum 4 g in 24 hours. Used with a cephalosporin or penicillin in cavernous sinus disease. [23][27]' },
                ],
            },
            { heading: 'Duration', body: 'ADA 2019: 3 to 7 days, stop 24 hours after resolution. [1] Systematic reviews of drained infections: 2 to 5 days in nine heterogeneous studies. [34] The amoxicillin label says continue 48 to 72 hours after the patient is asymptomatic. [24]' },
            { heading: 'Resistance', body: 'Penicillin failure 21% and penicillin-resistant isolates 19% in Flynn\'s series. [18] Clindamycin resistance ranged about 11 to 52% across hospital series. [35] Culture the pus in severe infection. [4]' },
            { heading: 'Children and immunocompromised', body: 'Not covered by the ADA regimens. See [children](#/node/odi-peds) and [immunocompromised or diabetic](#/node/odi-immuno). [1][19]' },
        ],
        citations: pick(1, 3, 4, 18, 19, 20, 21, 22, 23, 24, 27, 34, 35),
    },
};
