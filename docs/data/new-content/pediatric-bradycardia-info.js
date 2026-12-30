// A copy of the consult's citations, not an import (importing the consult file here adds a file to every first consult open).
const PEDIATRIC_BRADYCARDIA_CITATIONS = [
    { "num": 1, "text": "Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(suppl 2):S479-S537. doi:10.1161/CIR.0000000000001368" },
    { "num": 2, "text": "Shah MJ, Silka MJ, Silva JNA, et al. 2021 PACES expert consensus statement on the indications and management of cardiovascular implantable electronic devices in pediatric patients. Heart Rhythm. 2021;18:1888-1924. https://pmc.ncbi.nlm.nih.gov/articles/PMC8577100/" },
    { "num": 3, "text": "Strangio A, Ielapi J, Sabatino J, et al. Arrhythmias in pediatric age: a narrative review. Children (Basel). 2025;12(12):1580. doi:10.3390/children12121580" },
    { "num": 4, "text": "Pediatric ECGs and rhythm disturbances (normal awake and sleeping heart rates, adapted from the AHA PALS manual). Pediatric Emergency Medicine Reports. July 1, 1999. https://clinician.com/articles/50080-pediatric-ecgs-and-rhythm-disturbances" },
    { "num": 5, "text": "Huang Y, Deng J, Liu J, et al. Autoimmune congenital heart block: a case report and review of the literature related to pathogenesis and pregnancy management. Arthritis Res Ther. 2024;26(1):8. PMID 38167489." },
    { "num": 6, "text": "South Thames Retrieval Service / Evelina London. Paediatric Critical Care: Emergency Transcutaneous Pacing. Approved 8 July 2026. https://evelinalondon.nhs.uk/resources/our-services/hospital/south-thames-retrieval-service/critical-care-emergency-transcutaneous-pacing.pdf" },
];
const pick = (...nums) => PEDIATRIC_BRADYCARDIA_CITATIONS.filter((c) => nums.includes(c.num));
export const PEDIATRIC_BRADYCARDIA_INFO_PAGES = {
    'pediatric-bradycardia-steps': {
        id: 'pediatric-bradycardia-steps',
        title: 'Bradycardia in Infants & Children: Steps Summary',
        subtitle: 'Breathe, compress, drugs, pace, find the cause',
        sections: [
            { heading: '1 \u00B7 Check perfusion', body: 'Altered mental status, shock or hypotension. [1] Open [Start](#/node/pbr-start).' },
            { heading: '2 \u00B7 Airway and breathing', body: 'Oxygen, positive-pressure ventilation, monitor, IV or IO. [1] Open [Breathing](#/node/pbr-breathe).' },
            { heading: '3 \u00B7 CPR and drugs', body: 'Under 60 with poor perfusion despite ventilation: compressions, epinephrine; atropine for vagal cause or primary AV block. [1] Open [CPR](#/node/pbr-cpr).' },
            { heading: '4 \u00B7 Pace', body: 'Complete block or sinus node failure not responding: pads. Child pads, rate about 100/min and current up in 10 mA steps to capture with a pulse. [1][6] Open [Child settings](#/node/pbr-cpr) and [Emergency Pacing](#/tree/emergency-pacing) for technique.' },
            { heading: '5 \u00B7 ECG', body: 'Sinus, junctional, AV block, long QT with 2:1. [2] Open [ECG](#/node/pbr-ecg).' },
            { heading: '6 \u00B7 Cause', body: 'Hypoxia, poisons, brain pressure, temperature, potassium, heart, abuse. [1] Open [Causes](#/node/pbr-causes).' },
            { heading: '7 \u00B7 Disposition', body: 'ICU for drugs, pacing or high-grade block. Open [ICU](#/node/pbr-icu), [Admit](#/node/pbr-admit), [Discharge](#/node/pbr-home).' },
            { heading: 'Image credits', body: 'Congenital complete heart block in a newborn: Kotecha MK, Merchant K, Chan CJ, Choo JTL, et al., https://pmc.ncbi.nlm.nih.gov/articles/PMC10137427/ , CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), cropped.' },
        ],
        citations: pick(1, 2, 6),
    },
    'pediatric-bradycardia-stop': {
        id: 'pediatric-bradycardia-stop',
        title: 'Bradycardia in Infants & Children: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '\uD83D\uDED1 Do NOT reach for drugs before ventilating', body: 'Low oxygen is the usual fixable cause. [3] [Breathing](#/node/pbr-breathe)' },
            { heading: '\uD83D\uDED1 Do NOT wait for the pulse to disappear to start CPR', body: 'Under 60 with poor perfusion despite ventilation: compress. [1] [CPR](#/node/pbr-cpr)' },
            { heading: '\uD83D\uDED1 Do NOT give atropine for hypoxic bradycardia', body: 'It is for high vagal tone or primary AV block. [1] [CPR](#/node/pbr-cpr)' },
            { heading: '\uD83D\uDED1 Do NOT give less than 0.1 mg of atropine', body: '0.02 mg/kg, minimum 0.1 mg, maximum single 0.5 mg. [1] [CPR](#/node/pbr-cpr)' },
            { heading: '\uD83D\uDED1 Do NOT give epinephrine 1 mg/mL IV', body: 'Use 0.1 mg/mL: 0.1 mL/kg, max 10 mL. [1] [CPR](#/node/pbr-cpr)' },
            { heading: '\uD83D\uDED1 Do NOT use adult antidote doses in a child', body: 'Use the pediatric calcium-channel blocker doses and Poison Control. [Causes](#/node/pbr-causes)' },
            { heading: '\uD83D\uDED1 Do NOT decide on pacing from a single heart rate', body: 'Use the average rate, QRS, ectopy and function. [2] [Congenital block](#/node/pbr-congenital)' },
            { heading: '\uD83D\uDED1 Do NOT discharge an unexplained slow rate with symptoms', body: 'Fainting, poor feeding or new block needs monitoring. [Admit](#/node/pbr-admit)' },
        ],
        citations: pick(1, 2, 3),
    },
};
