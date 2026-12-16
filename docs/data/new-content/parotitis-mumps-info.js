// myMedKitt: Parotitis and Mumps info pages (steps summary, Stop, Gland Exam, Antibiotics).
// Citation numbers match the tree's PAROTITIS_MUMPS_CITATIONS. Doses are general adult FDA label doses; no guideline gives a parotitis-specific dose.
// Not stated because no source supports it: seconds of parotid massage, immune globulin for exposure, supportive care for mumps.
import { PAROTITIS_MUMPS_CITATIONS } from '../trees/parotitis-mumps.js';
const pick = (...nums) => PAROTITIS_MUMPS_CITATIONS.filter((c) => nums.includes(c.num));
export const PAROTITIS_MUMPS_INFO_PAGES = {
    'paro-steps': {
        id: 'paro-steps',
        title: 'Parotitis and Mumps: Steps Summary',
        subtitle: 'Mask, airway, parotid or not, pus or mumps, disposition',
        sections: [
            { heading: '1 · Mask and look for threats', body: 'Mumps possible: standard plus droplet precautions and a private room before the exam. [6][7] Then airway, sepsis, trismus, facial weakness. [12] Open [Start](#/node/paro-start) and [Airway and sepsis](#/node/paro-danger).' },
            { heading: '2 · Is it the parotid?', body: 'Parotid swelling pushes the ear up and out and hides the jaw angle; swollen nodes do not. [1][2] Open [Is it the parotid](#/node/paro-parotid) and the [Gland Exam](#/info/paro-gland-exam).' },
            { heading: '3 · Which picture?', body: 'Hot one-sided gland, both sides with exposure, meal-related, firm mass, chronic bilateral, newborn. Use the Which Swelling tool. Open [Which picture](#/node/paro-pattern).' },
            { heading: '4 · Milk the duct', body: 'Massage toward the duct beside the upper second molar and look for pus. [12] Open [Milk the duct](#/node/paro-duct).' },
            { heading: '5 · Pus: how sick, image, drain', body: 'Sick: cultures, fluids, IV antibiotics now. [11][14] Ultrasound for abscess, contrast CT if complications. [13][19] Abscess: ENT drainage and culture. [14] Open [How sick](#/node/paro-severity), [Image it](#/node/paro-imaging), [Drain](#/node/paro-drain).' },
            { heading: '6 · Antibiotics', body: 'Choice from the PEG guideline and Koch 2025; milligrams from the FDA label. [11][12] Open [Admit: IV](#/node/paro-abx-iv) or [Home on oral](#/node/paro-abx-oral).' },
            { heading: '7 · Mumps', body: 'Swab by day since onset: 3 or fewer days swab, more than 3 days swab plus serum IgM. [3] Isolate until 5 days after onset and report. [1][7] No antibiotics. Open [Mumps](#/node/paro-mumps), [Isolate](#/node/paro-isolate), [Exposure](#/node/paro-exposure).' },
            { heading: '8 · Other', body: 'Meal-related: [stone](#/node/paro-stone). Firm mass or facial weakness: [ENT](#/node/paro-mass). Chronic both sides: [work-up](#/node/paro-chronic). Newborn: [admit and work up](#/node/paro-newborn).' },
        ],
        citations: pick(1, 2, 3, 6, 7, 11, 12, 13, 14, 19),
    },
    'parotitis-mumps-stop': {
        id: 'parotitis-mumps-stop',
        title: 'Parotitis and Mumps: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT examine a possible mumps patient without droplet precautions', body: 'Both sides swollen, outbreak, contact: standard plus droplet precautions and a private room first. [6][7] [Start](#/node/paro-start).' },
            { heading: '🛑 Do NOT forget the airway', body: 'Trismus, a raised floor of mouth, drooling or stridor: deep neck infection until proven otherwise. [12] [Airway and sepsis](#/node/paro-danger).' },
            { heading: '🛑 Do NOT call a swollen node a parotid', body: 'Nodes do not push the ear up and out or hide the jaw angle. [2] [Is it the parotid](#/node/paro-parotid).' },
            { heading: '🛑 Do NOT skip the duct', body: 'Pus at the duct opening beside the upper second molar changes everything. Look before you call it viral. [12] [Milk the duct](#/node/paro-duct).' },
            { heading: '🛑 Do NOT send a frail, dehydrated older adult with pus home on tablets', body: 'Dehydration, diuretics and anticholinergics set this up, and serious disease needs IV drugs in hospital. [11][16] [How sick](#/node/paro-severity).' },
            { heading: '🛑 Do NOT miss the abscess', body: 'Ultrasound for any acute parotid swelling; an abscess needs drainage, not only antibiotics. [14][19] [Image it](#/node/paro-imaging).' },
            { heading: '🛑 Do NOT give antibiotics for mumps', body: 'Mumps is viral. Give none unless the duct shows pus. [Mumps](#/node/paro-mumps).' },
            { heading: '🛑 Do NOT lift isolation on a negative test', body: 'In vaccinated patients IgM was found in only 13-50% and PCR positive in 30-71% within 3 days. [4] Isolate until 5 days after onset. [1] [Isolate](#/node/paro-isolate).' },
            { heading: '🛑 Do NOT use MMR as post-exposure prophylaxis', body: 'It does not prevent mumps after exposure. [6][9] [Exposure](#/node/paro-exposure).' },
            { heading: '🛑 Do NOT treat facial weakness with a mass as simple infection', body: 'Tumor can sit behind infection. Expedited ENT. [14][21] [Mass or weakness](#/node/paro-mass).' },
        ],
        citations: pick(1, 2, 4, 6, 7, 9, 11, 12, 14, 16, 19, 21),
    },
    'paro-gland-exam': {
        id: 'paro-gland-exam',
        title: 'Gland Exam',
        subtitle: 'Parotid, jaw angle, ear, duct, facial nerve',
        sections: [
            {
                heading: 'Where the gland sits',
                body: 'The parotid lies in front of and below the ear and wraps over the jaw angle. When it swells it pushes the ear up and out and the jaw angle can no longer be seen or felt. [1][2]',
            },
            { heading: 'Look and feel', body: '**FROM THE FRONT:** compare both sides. **JAW ANGLE:** find it below the ear. Lost = parotid. Still felt = think node. [2] **EAR:** pushed up and out = parotid. [1]' },
            { heading: 'Duct', body: 'Glove up. **Massage the gland toward the duct opening** inside the cheek beside the upper second molar and look for pus. [12] No duration for the massage is given by any source read; stop when you have your answer.' },
            { heading: 'Facial nerve', body: 'Ask for raised brows, closed eyes, a smile, pursed lips. Weakness with a firm mass is a tumor red flag; with a hot gland it is a rare complication of abscess. [12][21] [Mass or weakness](#/node/paro-mass).' },
            { heading: 'Mouth', body: 'Check the teeth and gums for a dental focus. [14]' },
            {
                heading: 'Photo: mumps',
                image: { src: 'images/parotitis-mumps/mumps-child-cdc-phil130.jpg', alt: 'Child with diffuse swelling in front of and below the ear that hides the jaw angle', caption: 'Mumps. CDC / NIP / Barbara Rice, PHIL #130. Public domain.', openable: true },
                body: 'The swelling fills the space below the ear and hides the jaw angle.',
            },
            {
                heading: 'Scan: suppurative parotitis',
                image: { src: 'images/parotitis-mumps/parotitis-suppurative-ct-contrast.jpg', alt: 'Axial contrast CT with red arrows at an enlarged, enhancing left parotid gland', caption: 'Enlarged, enhancing left parotid (arrows). Komagamine J, Osawa H. Cureus 2022. PMC8860495. CC BY.', openable: true },
                body: 'One enlarged, enhancing gland. Use the scan to look for an abscess or a stone.',
            },
        ],
        citations: pick(1, 2, 12, 14, 21),
    },
    'paro-antibiotics': {
        id: 'paro-antibiotics',
        title: 'Antibiotics for Bacterial Parotitis',
        subtitle: 'Choice from guidelines, doses from the FDA label',
        sections: [
            { heading: 'Read this first', body: '**No guideline or trial gives a parotitis-specific dose.** The choice of drug comes from the PEG guideline (Olzowy 2020) and Koch 2025. The milligrams are each drug\'s general adult FDA label dose; none of these labels lists parotitis as an indication. [11][12] Duration is not set by any guideline: series used 10 to 14 days, mean 11.2 days. [13][14] Culture the pus first if it costs no time. [14]' },
            { heading: 'Severe: admit, IV', body: '[Ampicillin-sulbactam](#/drug/ampicillin-sulbactam/head and neck infection): 3 g IV every 6 hours for severe infection (label range 1.5 to 3 g; adjust for CrCl below 30). [25]\n\nOr [ceftriaxone](#/drug/ceftriaxone/suppurative parotitis) 1 to 2 g IV daily [26] **plus** [metronidazole](#/drug/metronidazole/suppurative parotitis) 500 mg (7.5 mg/kg) IV every 6 hours. [28]\n\nOr [levofloxacin](#/drug/levofloxacin/suppurative parotitis) 750 mg IV daily [27] plus metronidazole.\n\nAdd for MRSA: [vancomycin](#/drug/vancomycin/MRSA coverage) (see its card) or [linezolid](#/drug/linezolid/suppurative parotitis) 600 mg IV every 12 hours. [30]' },
            { heading: 'Penicillin allergy', body: 'The PEG guideline lists clindamycin. [11] [Clindamycin](#/drug/clindamycin/suppurative parotitis) IV 1200 to 2700 mg per day in 2 to 4 equal doses (label, more severe infection). Boxed warning: Clostridioides difficile diarrhea. [29]' },
            { heading: 'Less severe: oral', body: '[Amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/suppurative parotitis) 875/125 mg every 12 hours (label: 500 or 875 mg every 12 hours). [31]\n\nOr [cefuroxime](#/drug/cefuroxime/suppurative parotitis) axetil 500 mg every 12 hours (label range for skin infection 250 or 500 mg) **plus** oral metronidazole. [32][28]\n\nMRSA: [linezolid](#/drug/linezolid/suppurative parotitis) 600 mg every 12 hours [30] or [TMP-SMX](#/drug/tmp-smx/MRSA SSTI) (see its card). [12]' },
            { heading: 'Who is "severe"?', body: 'Fever with a toxic look, sepsis signs, trismus, spreading swelling, cannot drink, a frail dehydrated older adult, or an abscess. The sources describe the admitted patients as moderate to severe or needing drainage. [13] [How sick](#/node/paro-severity).' },
            { heading: 'Newborns', body: 'Doses are not given here. Antistaphylococcal plus gram-negative cover, vancomycin where MRSA is a risk; pediatric pharmacy and ID. [17] [Newborn](#/node/paro-newborn).' },
        ],
        citations: pick(11, 12, 13, 14, 17, 25, 26, 27, 28, 29, 30, 31, 32),
    },
};
