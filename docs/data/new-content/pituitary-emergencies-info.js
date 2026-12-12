// myMedKitt: Pituitary Emergencies info pages (steps summary and image credits, stop page, steroid card, pituitary panel, post-op timeline, mimics, eye exam, AVP-D safety card).
// Citation numbers match the tree's PITUITARY_EMERGENCIES_CITATIONS. Secondary reviews, narrative reviews and a single cohort are labeled there.
// Two hydrocortisone regimens are printed by indication and never merged. Exam steps and differential lists carry no number.
import { PITUITARY_EMERGENCIES_CITATIONS } from '../trees/pituitary-emergencies.js';
const pick = (...nums) => PITUITARY_EMERGENCIES_CITATIONS.filter((c) => nums.includes(c.num));
export const PITUITARY_EMERGENCIES_INFO_PAGES = [
    {
        id: 'pit-summary',
        title: 'Pituitary Emergencies: Steps Summary',
        subtitle: 'Steroids first, MRI not CT, never omit desmopressin',
        sections: [
            { heading: '1 · Unstable or sudden headache with visual loss', body: 'Draw cortisol and the panel if it costs no delay, then hydrocortisone now. [1][6] [Unstable](#/node/pit-unstable) · [Pick the problem](#/node/pit-picker).' },
            { heading: '2 · Apoplexy', body: 'About 80% have no pituitary history. MRI is the test and a normal CT does not exclude it. [1] Steroids for instability, low consciousness or visual loss; refer to the joint neurosurgical and endocrine unit. [1] [Presentation](#/node/pit-ap-entry) · [Imaging and bloods](#/node/pit-ap-workup) · [Steroids](#/node/pit-ap-steroids) · [Vision](#/node/pit-ap-eyes) · [Surgery](#/node/pit-ap-surgery).' },
            { heading: '3 · Hypopituitary crisis', body: 'Adrenal crisis regimen, and steroids before levothyroxine. [2][3][6][8] [Sheehan](#/node/pit-hc-sheehan) · [Steroids](#/node/pit-hc-steroid) · [Thyroid](#/node/pit-hc-thyroid).' },
            { heading: '4 · Hypophysitis', body: 'Checkpoint inhibitors: assume cortisol deficiency if unwell; guidelines differ on holding therapy, oncology decides. [6][7] [Checkpoint](#/node/pit-hy-ici) · [Treatment](#/node/pit-hy-ici-treat) · [Other types](#/node/pit-hy-other).' },
            { heading: '5 · AVP deficiency', body: 'Never omit or delay desmopressin; free water; adipsic and confused patients are highest risk. [4] [Known](#/node/pit-avp-known) · [New polyuria](#/node/pit-avp-new).' },
            { heading: '6 · After pituitary surgery', body: 'Check sodium in any headache, nausea or seizure: delayed hyponatremia. [9][10] [Early polyuria](#/node/pit-po-early) · [Delayed hyponatremia](#/node/pit-po-hypona) · [Leak, infection, vision](#/node/pit-po-csf).' },
            { heading: '7 · Mass effect and disposition', body: 'Bitemporal field loss, prolactinoma on a dopamine agonist, incidental mass. [1][11][15] [Chiasm](#/node/pit-me-chiasm) · [Prolactinoma](#/node/pit-me-prl) · [Incidental mass](#/node/pit-me-inc) · [Disposition](#/node/pit-dispo).' },
            {
                heading: 'Image credits',
                body: 'Pituitary infarction with hemorrhage, MRI and CT (annotated): Hellerhoff, CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/, source https://commons.wikimedia.org/wiki/File:Hypophyseninfarkt_mit_Einblutung_44W_-_MR_CT_-_001_-_Annotation.jpg, resized.\n\nPituitary and optic chiasm, sagittal: Gray\'s Anatomy (1918) plate 1180, Henry Vandyke Carter, public domain, https://commons.wikimedia.org/wiki/File:Gray1180.png, not edited.\n\nBitemporal heteronymous hemianopia diagram: Mudsk, CC0 1.0, https://creativecommons.org/publicdomain/zero/1.0/, source https://commons.wikimedia.org/wiki/File:Bitemporal-heteronymous-hemianopia.svg, not edited.',
                image: {
                    src: 'images/pituitary-emergencies/pituitary-chiasm-sagittal.png',
                    alt: 'Sagittal anatomical drawing of the pituitary region with the optic chiasm above the anterior lobe of the hypophysis',
                    caption: 'The optic chiasm lies above the pituitary. Gray\'s Anatomy (1918), plate 1180, H. V. Carter, public domain, via Wikimedia Commons.',
                },
            },
        ],
        citations: pick(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16),
    },
    {
        id: 'pit-stop',
        title: 'Pituitary Emergencies: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '\u{1F6D1} Do NOT start levothyroxine before cortisol deficiency is excluded or treated', body: 'It can trigger an adrenal crisis. If in doubt, treat cortisol deficiency first. [6][8] [Steroids before thyroid](#/node/pit-hc-thyroid).' },
            { heading: '\u{1F6D1} Do NOT wait for the cortisol result to give hydrocortisone', body: 'Draw it if it costs no delay, then treat. Steroid replacement is potentially lifesaving in apoplexy with instability, low consciousness or visual loss. [1][6] [Unstable](#/node/pit-unstable).' },
            { heading: '\u{1F6D1} Do NOT accept a normal CT as excluding apoplexy', body: 'MRI is the investigation of choice and confirmed the diagnosis in over 90%. [1][13] [Imaging](#/node/pit-ap-workup).' },
            { heading: '\u{1F6D1} Do NOT mix up the two hydrocortisone regimens', body: 'Apoplexy and adrenal crisis have different printed regimens. [1][2][3] [Apoplexy](#/node/pit-ap-steroids) · [Adrenal crisis](#/node/pit-hc-steroid).' },
            { heading: '\u{1F6D1} Do NOT omit or delay desmopressin in known AVP deficiency', body: 'Omitted or delayed desmopressin carries a risk of severe harm or death. [4] [AVP-D safety](#/info/pit-avpd-safety).' },
            { heading: '\u{1F6D1} Do NOT restrict water in AVP deficiency', body: 'An oriented patient who can drink should have easy access to water. [4] [Known AVP-D](#/node/pit-avp-known).' },
            { heading: '\u{1F6D1} Do NOT let sodium overcorrect', body: 'Corrections in AVP-D are limited to 10 mmol/L per 24 h [4]; hyponatremia limits are in [Sodium](#/tree/sodium) and [Overcorrection](#/info/na-overcorrection).' },
            { heading: '\u{1F6D1} Do NOT give methylprednisolone for acute cortisol deficiency from hypophysitis', body: 'It is not appropriate for that. It may help pressure effects such as visual field loss. [6] [Hypophysitis steroids](#/node/pit-hy-ici-treat).' },
            { heading: '\u{1F6D1} Do NOT discharge a post-op pituitary patient with headache or nausea without a sodium', body: 'Delayed hyponatremia is common after surgery. [9][10] [Delayed hyponatremia](#/node/pit-po-hypona).' },
            { heading: '\u{1F6D1} Do NOT rely on a short Synacthen test soon after hypophysitis', body: 'It may be falsely reassuring within 6 to 12 weeks. [6] [Checkpoint work-up](#/node/pit-hy-ici).' },
        ],
        citations: pick(1, 2, 3, 4, 6, 8, 9, 10, 13),
    },
    {
        id: 'pit-steroid-card',
        title: 'Pituitary Steroid Quick Card',
        subtitle: 'Adult doses by indication. Two regimens, not one',
        sections: [
            { heading: 'Pituitary apoplexy (SfE 2016)', body: 'Give if: haemodynamic instability, altered consciousness, reduced visual acuity or severe visual field defects. [1]\n- Hydrocortisone 100 mg IM bolus, then 50 to 100 mg six-hourly IM, or\n- 100 to 200 mg IV bolus, then 2 to 4 mg per hour by continuous IV infusion [1]\n\nTool: [Apoplexy check](#/calculator/pit-apoplexy-check).' },
            { heading: 'Adrenal crisis, Arlt 2016', body: '- Hydrocortisone 100 mg bolus IV or IM\n- Then 200 mg per 24 h IV infusion, or 50 mg IV or IM every 6 h\n- Saline 0.9% 1000 mL in the first hour, then as required (usually 4 to 6 L in 24 h) [2]' },
            { heading: 'Adrenal crisis, Simpson 2020', body: '- Hydrocortisone 100 mg IV or IM injection\n- Then 200 mg per 24 h IV infusion in glucose 5%, or 50 mg 6-hourly IM (or IV)\n- Saline 0.9% 500 mL over 15 minutes, then replace deficits; 3 to 4 L in 24 h [3]\n\nThe two adrenal crisis sources differ on first volume and 24-hour volume. Both shown.' },
            { heading: 'Replacement after hypophysitis (not a crisis dose)', body: 'SfE 2018: hydrocortisone 10 mg on waking, 5 mg at lunchtime, 5 mg early evening, or prednisolone 3 to 5 mg once daily. [6] SITC 2021: 10 to 12 mg per m2 per day. [7] Taper after recovery (usually 48 to 72 h). [6]' },
            { heading: 'Checkpoint-inhibitor patient who is severely unwell', body: 'Assume acute cortisol deficiency until proven otherwise; treat until the cortisol result is back. [6] Methylprednisolone is not the treatment for the cortisol deficiency. [6]' },
            { heading: 'Pediatric and stress dosing', body: 'See [Adrenal Insufficiency](#/tree/adrenal-insufficiency) · [Steroid Equivalency](#/calculator/steroid-equivalency) · [Hydrocortisone](#/drug/hydrocortisone/adrenal crisis adult).' },
        ],
        citations: pick(1, 2, 3, 6, 7),
    },
    {
        id: 'pit-labs',
        title: 'Pituitary Panel and Central Versus Primary Pattern',
        subtitle: 'What to draw before steroids, and what a low value means',
        sections: [
            { heading: 'Urgent bloods (apoplexy) [1]', body: 'Urea and electrolytes, full blood count, renal and liver function, clotting profile.' },
            { heading: 'Endocrine bloods, for later analysis [1]', body: 'Random cortisol, TSH, free T4, prolactin, IGF1, LH, FSH, testosterone (men), estradiol (women). Draw before steroids if it costs no delay; never wait for results. [1][6]' },
            { heading: 'Cortisol thresholds (checkpoint-inhibitor guidance, UK units) [6]', body: '- Baseline cortisol over 450 nmol/L before steroids excludes cortisol deficiency\n- 09:00 cortisol under 200 or random under 100 nmol/L in a mild or asymptomatic patient: start oral hydrocortisone\n- Short Synacthen test may be falsely reassuring in the first 6 to 12 weeks after hypophysitis\n- Prior steroids (for example dexamethasone premedication) make cortisol and ACTH unreliable [7]\nThese thresholds are from a checkpoint-inhibitor guidance, not a general rule for every patient.' },
            { heading: 'Central thyroid pattern [8]', body: 'Low free T4 with a low or normal TSH points to central hypothyroidism. Do not read TSH alone. Steroid before thyroid hormone. [6][8]' },
            { heading: 'Hypophysitis work-up sequence [7]', body: 'Low TSH with normal or low free T4: test ACTH and morning cortisol. Low ACTH and low cortisol: test FSH, LH, TSH, free T4 and sex hormones.' },
            { heading: 'Incidental mass panel [15]', body: 'Evaluate for hypersecretion (prolactin, GH, ACTH) and for hypopituitarism, formal visual fields if the lesion abuts the nerves or chiasm, MRI. The guideline does not recommend routine plasma ACTH measurement.' },
            { heading: 'Primary adrenal insufficiency', body: 'Primary disease needs a mineralocorticoid once the glucocorticoid dose is under 50 mg hydrocortisone per 24 h (fludrocortisone 100 micrograms daily). [2] [Adrenal Insufficiency](#/tree/adrenal-insufficiency).' },
        ],
        citations: pick(1, 2, 6, 7, 8, 15),
    },
    {
        id: 'pit-postop-timeline',
        title: 'After Pituitary Surgery: Timeline',
        subtitle: 'What to expect and when',
        sections: [
            { heading: 'Day 0 to 5: early AVP deficiency', body: 'Polyuria is usually abrupt, within 12 to 27 hours. Most early cases resolve within 3 to 5 days. If it persists beyond 48 hours, regular desmopressin is prescribed. [9] [Early polyuria](#/node/pit-po-early).' },
            { heading: 'Biphasic and triphasic', body: 'Polyuria then antidiuresis (biphasic, 1.1%) or a final second polyuric phase after hyponatremia (triphasic, 3.4%). [9]' },
            { heading: 'Delayed hyponatremia: two windows, both shown', body: '- Single-centre cohort of 137 (nonfunctioning adenomas): 31 (22.6%) between post-op day 5 and 10. [10]\n- Narrative review of the wider literature: generally days 4 to 17, average days 8 to 9, sodium 111 to 129 mmol/L, up to 7.6% readmitted, nadir around day 7. [9]\nMost are mild and self-limiting (about 5 days). [9] [Delayed hyponatremia](#/node/pit-po-hypona).' },
            { heading: 'Weeks to months', body: 'Of those with AVP-D on discharge, 80% resolve within 3 months; persistent AVP-D (over 6 months) occurs in 0.9% to 10.1%. [9]' },
            { heading: 'Always', body: 'Fluid intake, urine output, thirst and daily electrolytes for all post-op pituitary patients. [9] CSF leak, meningitis, visual deterioration and bleeding: [Leak and others](#/node/pit-po-csf).' },
        ],
        citations: pick(9, 10, 11),
    },
    {
        id: 'pit-mimics',
        title: 'Apoplexy Mimics',
        subtitle: 'What else causes a sudden severe headache with visual or eye signs',
        sections: [
            { heading: 'Must be excluded first [1]', body: '- Subarachnoid hemorrhage: CT brain, with or without LP. [Subarachnoid Hemorrhage](#/tree/sah)\n- Meningitis: LP and clinical picture. [Meningitis](#/tree/meningitis)' },
            { heading: 'Also consider', body: '- Cavernous sinus thrombosis\n- Carotid dissection\n- Stroke or other brainstem and cranial nerve lesions\n- Other sellar or suprasellar mass, or hypophysitis ([Hypophysitis](#/node/pit-hy-entry))' },
            { heading: 'What points toward apoplexy', body: 'Severe headache, often with vomiting, bitemporal field loss or reduced acuity, third nerve palsy. About 80% have no pituitary history. [1] MRI is the test; CT may be normal. [1][13]' },
            { heading: 'Eye palsy or double vision only', body: '[Diplopia](#/tree/diplopia). Vision loss work-up: [Optic Neuropathy Hub](#/tree/optic-neuropathy-hub).' },
        ],
        citations: pick(1, 13),
    },
    {
        id: 'pit-eye-exam',
        title: 'Bedside Neuro-Ophthalmic Exam for Pituitary Disease',
        subtitle: 'Acuity, fields, pupils, eye movements',
        sections: [
            { heading: 'Why', body: 'The guidance asks for bedside assessment of visual acuity and fields, with further neuro-ophthalmic testing when stable. [1] Reduced acuity and field defects (most commonly bitemporal hemianopia) come from chiasm compression; third nerve palsy comes from cavernous sinus involvement. [1]' },
            {
                heading: 'Where the problem sits',
                image: {
                    src: 'images/pituitary-emergencies/pituitary-chiasm-sagittal.png',
                    alt: 'Sagittal anatomical drawing of the pituitary region with the optic chiasm above the anterior lobe of the hypophysis',
                    caption: 'The chiasm lies above the pituitary. Gray\'s Anatomy (1918), plate 1180, H. V. Carter, public domain, via Wikimedia Commons.',
                },
                body: 'Anything pressing up from the sella meets the chiasm first. That is why both temporal fields go. [1]',
            },
            {
                heading: 'Steps',
                body: '1. Acuity: each eye separately, with glasses, near card if no chart.\n2. Confrontation fields: each eye separately. A red target helps pick up temporal loss.\n3. Pupils: look for a relative afferent pupillary defect.\n4. Eye movements: third nerve (ptosis, eye down and out, with or without a dilated pupil).\nRecord what you find; formal fields and acuity need ophthalmology.',
            },
            {
                heading: 'What bitemporal loss looks like',
                image: {
                    src: 'images/pituitary-emergencies/bitemporal-hemianopia.svg',
                    alt: 'Two circular visual fields: the left eye with its left half shaded black and the right eye with its right half shaded black, representing loss of both temporal fields',
                    caption: 'Bitemporal hemianopia: each eye loses its temporal half field. Diagram: Mudsk, CC0 1.0, via Wikimedia Commons.',
                },
                body: 'Each eye loses the half of its field on the side nearest its own temple.',
            },
            { heading: 'Next', body: '[Apoplexy vision step](#/node/pit-ap-eyes) · [Chiasm compression](#/node/pit-me-chiasm) · [Diplopia](#/tree/diplopia) · [Optic Neuropathy Hub](#/tree/optic-neuropathy-hub).' },
        ],
        citations: pick(1),
    },
    {
        id: 'pit-avpd-safety',
        title: 'AVP Deficiency Safety Card',
        subtitle: 'Central diabetes insipidus in the ED and on the ward',
        sections: [
            { heading: 'The name', body: 'AVP deficiency (cranial diabetes insipidus) and AVP resistance (nephrogenic diabetes insipidus). The old name stays in brackets for several years. The change aims to avoid confusion with diabetes mellitus. [5]' },
            { heading: 'Never omit or delay desmopressin', body: 'Omitted or delayed desmopressin in cranial DI carries a risk of severe harm or death (NHS England Patient Safety Alert, cited in the guidance). Wards should have 24-hour access to it. [4] [Desmopressin](#/drug/desmopressin/central diabetes insipidus).' },
            { heading: 'Highest-risk patients', body: 'Frail or unwell; confused; reduced consciousness; nil by mouth or low intake; unable to self-administer; hypo- or hypernatremia; adipsia; communication or language difficulty; multiple transfers. [4]' },
            { heading: 'Water', body: 'Oriented, normal GCS, intact thirst, able to drink: easy bedside access to water and desmopressin as prescribed. Do not restrict water. [4]' },
            { heading: 'Impaired consciousness', body: 'Regular fluid status assessment, input and urine output, and sodium at least every 12 h until stable. [4]' },
            { heading: 'Doses as printed', body: 'Oral or sublingual 100 to 200 micrograms; intranasal 10 to 20 micrograms; IM or IV 1 to 2 micrograms. Known AVP-D with excessive dilute urine: IV or IM 1 to 2 micrograms with close observation. [4]' },
            { heading: 'Sodium monitoring', body: 'On IV fluids with regular desmopressin: at least every 24 h, to avoid hidden hyponatremia. During fluid resuscitation: every 4 h, no less than every 12 h until stable. Hypernatremia, symptomatic and developed within 48 h (acute): 5 mmol/L in the first hour (or until symptoms improve), limited to 10 mmol/L per 24 h. No or mild symptoms: no faster than 0.5 mmol/L per hour, limited to 10 mmol/L per 24 h. [4]' },
            { heading: 'Links', body: '[Sodium](#/tree/sodium) · [DDAVP clamp](#/info/na-ddavp-clamp) · [Overcorrection](#/info/na-overcorrection) · [Known AVP-D](#/node/pit-avp-known).' },
        ],
        citations: pick(4, 5),
    },
];
