// myMedKitt: Eczema and Contact Dermatitis
// 4 modules: Danger Rash → Dangerous Causes → Treat → Disposition
// Drug eruptions belong to dress-syndrome and sjs-ten.
export const ECZEMA_CONTACT_DERMATITIS_CRITICAL_ACTIONS = [
    { text: 'Punched-out erosions or clustered blisters: systemic acyclovir now', nodeId: 'ecz-herpeticum' },
    { text: 'Herpes near the eye: ophthalmology the same day', nodeId: 'ecz-herpeticum' },
    { text: 'Red over most of the body: admit', nodeId: 'ecz-erythroderma' },
    { text: 'No potent steroid on the face, folds or infants', nodeId: 'ecz-topical' },
];
export const ECZEMA_CONTACT_DERMATITIS_NODES = [
    {
        id: 'ecz-start',
        type: 'info',
        module: 1,
        title: 'Eczema & Contact Dermatitis',
        body: `[Eczema & Contact Dermatitis Steps Summary](#/info/eczema-contact-dermatitis-steps)

**This pathway is for an itchy rash in a well patient.**

Look first for the three rashes that change the plan: eczema herpeticum, infected eczema and erythroderma.

**Go elsewhere**

• Fever, mucosal sores, skin pain or peeling after a new drug: [SJS/TEN](#/tree/sjs-ten)
• Fever, facial swelling, nodes or eosinophilia after a new drug: [DRESS](#/tree/dress-syndrome)
• Lip, tongue or throat swelling or hypotension: [Anaphylaxis](#/tree/anaphylaxis)`,
        citation: [1],
        next: 'ecz-danger',
        summary: 'Rule out the dangerous rashes before treating the itch',
    },
    {
        id: 'ecz-danger',
        type: 'question',
        module: 1,
        title: 'Is there a dangerous rash?',
        body: `| Look for | Think of |
|---|---|
| Rapidly worsening painful eczema; clustered blisters; round punched-out erosions, 1 to 3 mm; fever [1] | Eczema herpeticum |
| Weeping, pustules, crusts, fever, or eczema not responding to treatment [1] | Bacterial infection |
| Redness and scale over most of the body [10][11] | Erythroderma |`,
        citation: [1, 10, 11],
        options: [
            { label: 'Punched-out erosions or clustered blisters', next: 'ecz-herpeticum', urgency: 'critical' },
            { label: 'Redness over most of the body', next: 'ecz-erythroderma', urgency: 'critical' },
            { label: 'Weeping, crusting or pustules', next: 'ecz-infected', urgency: 'urgent' },
            { label: 'None of these', next: 'ecz-type' },
        ],
        summary: 'Painful, punched-out or widespread red skin is not simple eczema',
    },
    {
        id: 'ecz-herpeticum',
        type: 'result',
        module: 2,
        title: 'Eczema Herpeticum',
        body: `**Start systemic acyclovir immediately** [1]

• Do not wait for a swab result
• Child: same-day dermatology referral [1]
• Around the eyes: same-day ophthalmology and dermatology [1]
• Suspected bacterial infection too: add systemic antibiotics [1]
• Too ill to take tablets, severe or immunocompromised: IV and admit [4]
• Each day of delay in admitted children went with a longer stay [3]

**Dose** (adjust for kidney function)

| Patient | Acyclovir |
|---|---|
| Adult, oral [4] | 400 mg five times daily for 7 days |
| 12 years and up, IV for disseminated disease [5] | 10 mg/kg every 8 hours, max 750 mg |
| Child, oral [5] | 10 mg/kg (max 200 mg) five times daily for 7 to 14 days or until healed |

[Acyclovir](#/drug/acyclovir/eczema herpeticum), including pediatric IV doses.`,
        recommendation: 'Start systemic acyclovir now. Admit if widespread, ill, immunocompromised or unable to take tablets.',
        treatment: {
            firstLine: { drug: 'Acyclovir (adult, mild to moderate)', dose: '400 mg', route: 'PO', frequency: 'Five times daily', duration: '7 days', notes: 'Adjust for kidney function. Children: see the Acyclovir dose card.' },
            alternative: { drug: 'Acyclovir (severe or disseminated, 12 years and up)', dose: '10 mg/kg (max 750 mg)', route: 'IV', frequency: 'Every 8 hours', duration: 'Until improving, then oral', notes: 'Hydrate and check creatinine.' },
            monitoring: 'Creatinine and urine output on IV therapy. Watch the eyes. Recheck spread daily.',
        },
        images: [
            { src: 'images/eczema-contact-dermatitis/eczema-herpeticum-trunk.jpg', alt: 'Trunk and arms of a child covered in many small round erosions and crusts over red skin', caption: 'Eczema herpeticum, trunk and arms: a dense crop of uniform, punched-out erosions, all about the same size, over inflamed eczematous skin. Image: Lomelí-Valdez R et al., Front Pediatr 2025, CC BY 4.0.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12116442/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
        ],
        citation: [1, 3, 4, 5],
        confidence: 'recommended',
    },
    {
        id: 'ecz-infected',
        type: 'result',
        module: 2,
        title: 'Infected Eczema',
        body: `**Not systemically unwell** [2]

• Do not routinely give a topical or oral antibiotic
• Weeping and crusts can be a flare alone
• Treat the eczema: [Steroid by site](#/node/ecz-topical)
• Do not routinely swab on the first visit

**Systemically unwell** [2]

• Give an oral antibiotic active against Staphylococcus aureus, by local resistance; dosing under [Cellulitis](#/tree/cellulitis) or [Pediatric SSTI](#/tree/peds-ssti)
• Pain out of proportion or rapid spread: think sepsis or necrotizing infection and admit

If infected eczema fails antibiotics and a topical steroid, think herpes simplex. [1]`,
        recommendation: 'No routine antibiotic if the patient is well. Oral antibiotic if systemically unwell, and admit for sepsis or rapidly spreading infection.',
        citation: [1, 2],
        confidence: 'recommended',
    },
    {
        id: 'ecz-erythroderma',
        type: 'result',
        module: 2,
        title: 'Erythroderma',
        body: `Redness and scale over most of the body; published cut-offs run from more than 75% to more than 90% of body surface. [10][11] It can be life-threatening.

**Now**

• Temperature, heart rate, blood pressure, fluid status
• Electrolytes, kidney function, albumin, blood count with differential, blood cultures if febrile
• Fever, tachycardia, dehydration and electrolyte disturbance are recognized complications [10]

**Causes to ask about:** eczema, psoriasis, new drugs, lymphoma, dermatomyositis. [10][11] New drug: [DRESS](#/tree/dress-syndrome) or [SJS/TEN](#/tree/sjs-ten).`,
        recommendation: 'Admit with dermatology consultation. Resuscitate, look for infection and a drug cause, and do not discharge on a topical steroid alone.',
        citation: [10, 11],
        confidence: 'recommended',
    },
    {
        id: 'ecz-type',
        type: 'question',
        module: 3,
        title: 'What kind of dermatitis?',
        body: `**Sort by history and pattern** [6]

• Long history, flexures, atopy: atopic eczema
• Shaped like the exposure (hands, eyelids, under a watch or shoe, new product): contact dermatitis
• Linear streaks with blisters after outdoor work: poison ivy, oak or sumac

Burrows or itching in the household: [Scabies and Lice](#/tree/scabies-lice).`,
        citation: [6],
        options: [
            { label: 'Atopic eczema flare', next: 'ecz-topical' },
            { label: 'Irritant or allergic contact', next: 'ecz-contact' },
            { label: 'Poison ivy, oak or sumac', next: 'ecz-plant' },
        ],
        summary: 'The pattern usually names the cause',
    },
    {
        id: 'ecz-contact',
        type: 'info',
        module: 3,
        title: 'Contact Dermatitis',
        body: `**Remove the cause** [6]

• Ask about work, hobbies, gloves, soaps, cosmetics, nail products, metals and topical medicines, including neomycin and topical steroids
• Irritant: avoid wet work and harsh soaps; emollient and barrier
• Allergic or unexplained: refer for patch testing

Worse on a topical steroid: think of allergy to the steroid or its base. [6]`,
        citation: [6],
        next: 'ecz-topical',
        summary: 'Stop the exposure; refer for patch testing if unclear',
    },
    {
        id: 'ecz-plant',
        type: 'question',
        module: 3,
        title: 'Is the plant rash severe?',
        body: `**Early exposure** [8]

• Rinse the skin immediately with rubbing alcohol, poison plant wash or dishwashing soap and lots of water
• Scrub under the nails and wash contaminated clothing

**Severe** (trial definition): known exposure or past reaction plus more than 20% of body surface, or hands, feet, face or genitals, or two or more body areas. [7]

Area: [Rule of Nines and Lund-Browder](#/calculator/tbsa-adult).`,
        citation: [7, 8],
        options: [
            { label: 'Severe', next: 'ecz-plant-severe', urgency: 'urgent' },
            { label: 'Mild and limited', next: 'ecz-topical' },
        ],
        summary: 'Face, genitals or widespread rash needs a systemic steroid',
    },
    {
        id: 'ecz-plant-severe',
        type: 'result',
        module: 3,
        title: 'Severe Plant Dermatitis',
        body: `**Adult prednisone course, 15 days** [7]

| Days | Dose once daily |
|---|---|
| 1 to 5 | 40 mg |
| 6 and 7 | 30 mg |
| 8 and 9 | 20 mg |
| 10 and 11 | 10 mg |
| 12 to 15 | 5 mg |

A 5-day burst left more patients needing extra medicine than the 15-day course (55.6% vs 22.7%). [7] Courses of 2 to 3 weeks are advised to prevent return visits. [12]

Check diabetes, infection, pregnancy and prior steroid reactions first. Children: get a pediatric dose; none is given here.

[Prednisone](#/drug/prednisone/severe plant dermatitis)`,
        recommendation: 'Give a tapered oral steroid course of about two weeks or longer, not a short burst.',
        treatment: {
            firstLine: { drug: 'Prednisone', dose: '40 mg, then taper', route: 'PO', frequency: 'Once daily', duration: '15 days', notes: '40 mg for 5 days, then 30 mg x 2, 20 mg x 2, 10 mg x 2, 5 mg x 4.' },
            monitoring: 'Glucose in diabetics. Return for fever, pus or spreading redness.',
        },
        citation: [6, 7, 12],
        confidence: 'recommended',
    },
    {
        id: 'ecz-topical',
        type: 'info',
        module: 3,
        title: 'Topical Steroid by Site and Age',
        body: `**Children under 12 with atopic eczema** [1]

| Site or severity | Potency |
|---|---|
| Mild eczema | Mild |
| Moderate eczema | Moderate |
| Severe eczema | Potent |
| Face and neck | Mild; moderate only 3 to 5 days for a severe flare |
| Axillae and groin | Moderate or potent for 7 to 14 days only |
| Under 12 months | No potent steroid without dermatology |

No very potent steroid in children without dermatology. [1]

**Adults** [6]

• Face, eyelids, folds: low potency, such as [hydrocortisone](#/drug/hydrocortisone-topical/eczema face and folds) 1 to 2.5%
• Trunk and limbs: mid potency, such as [triamcinolone](#/drug/triamcinolone-topical/eczema trunk and limbs) 0.1% ointment
• Keep ointments and potent fluorinated steroids off thin skin

Apply once or twice daily. [1] Not controlled in 7 to 14 days: look for infection and reconsider the diagnosis. [1]

**How much:** one fingertip unit (tip of the index finger to the first crease) covers about 286 cm2. [9]

| Area (adult) | Fingertip units per application [9] |
|---|---|
| Face and neck | 2.5 |
| Front of trunk | 7 |
| Back of trunk | 7 |
| One arm and forearm | 3 |
| One hand | 1 |
| One leg and thigh | 6 |
| One foot | 2 |`,
        citation: [1, 6, 9],
        next: 'ecz-discharge',
        summary: 'Mild on the face and folds; stronger only on thick skin',
    },
    {
        id: 'ecz-discharge',
        type: 'result',
        module: 4,
        title: 'Discharge',
        body: `**Every patient**

• Plain unperfumed emollient every day, in large amounts (250 to 500 g a week for children) [1]
• Emollient or soap substitute instead of soap [1]
• For eczema flares, continue the steroid about 48 hours after clearing [1]
• Allergen avoidance and patch testing if contact allergy is likely [6]

**Return for** [1][2]

• Painful blisters or punched-out sores
• Fever, pus, spreading redness, severe pain or feeling unwell
• Redness spreading over the body

**Follow-up:** primary care in 1 to 2 weeks; dermatology if not controlled.`,
        recommendation: 'Discharge with a topical steroid matched to site and age, daily emollient, and clear return precautions.',
        citation: [1, 2, 6],
        confidence: 'recommended',
    },
];
export const ECZEMA_CONTACT_DERMATITIS_NODE_COUNT = ECZEMA_CONTACT_DERMATITIS_NODES.length;
export const ECZEMA_CONTACT_DERMATITIS_MODULE_LABELS = ['Danger Rash', 'Dangerous Causes', 'Treat', 'Disposition'];
export const ECZEMA_CONTACT_DERMATITIS_CITATIONS = [
    { num: 1, text: 'National Institute for Health and Care Excellence. Atopic eczema in under 12s: diagnosis and management. NICE guideline CG57. https://www.nice.org.uk/guidance/cg57/chapter/Recommendations' },
    { num: 2, text: 'National Institute for Health and Care Excellence. Secondary bacterial infection of eczema and other common skin conditions: antimicrobial prescribing. NICE guideline NG190. 2021. https://www.nice.org.uk/guidance/ng190/chapter/Recommendations' },
    { num: 3, text: 'Aronson PL, Yan AC, Mittal MK, Mohamad Z, Shah SS. Delayed acyclovir and outcomes of children hospitalized with eczema herpeticum. Pediatrics. 2011;128(6):1161-1167. https://pubmed.ncbi.nlm.nih.gov/22084327/' },
    { num: 4, text: 'NHS Greater Glasgow and Clyde. Management of eczema / dermatitis. Adult therapeutics handbook (accessed December 2026). https://handbook.ggcmedicines.org.uk/guidelines/dermatology/management-of-eczema-dermatitis/' },
    { num: 5, text: 'Perth Children\'s Hospital, Children\'s Antimicrobial Management Program. Aciclovir monograph (reviewed March 2026). https://pch.health.wa.gov.au/~/media/Files/Hospitals/PCH/General%20documents/Health%20professionals/ChAMP%20Monographs/Aciclovir.pdf' },
    { num: 6, text: 'Fonacier L, Bernstein DI, Pacheco K, et al. Contact dermatitis: a practice parameter, update 2015. J Allergy Clin Immunol Pract. 2015;3(3 Suppl):S1-S39. https://www.aaaai.org/Aaaai/media/MediaLibrary/PDF%20Documents/Practice%20and%20Parameters/Contact-dermatitis-2015.pdf' },
    { num: 7, text: 'Curtis G, Lewis AC. Treatment of severe poison ivy: a randomized, controlled trial of long versus short course oral prednisone. J Clin Med Res. 2014;6(6):429-434. https://pmc.ncbi.nlm.nih.gov/articles/PMC4169084/' },
    { num: 8, text: 'CDC, National Institute for Occupational Safety and Health. Poisonous plants and outdoor workers. https://www.cdc.gov/niosh/outdoor-workers/about/poisonous-plants.html' },
    { num: 9, text: 'Long CC, Finlay AY. The finger-tip unit: a new practical measure. Clin Exp Dermatol. 1991;16(6):444-447. https://pubmed.ncbi.nlm.nih.gov/1806320/' },
    { num: 10, text: 'Mastorino L, Leo F, Frigatti G, et al. Management of erythrodermic psoriasis with systemic therapies: a systematic review. Am J Clin Dermatol. 2025;26(6):877-893. https://pubmed.ncbi.nlm.nih.gov/40856907/' },
    { num: 11, text: 'Choubey S, Mruthyunjaya P, Raj C, Behera D, Ahmed S. Erythroderma as a presenting feature of dermatomyositis: case-based review. Rheumatol Int. 2025;45(7):164. https://pubmed.ncbi.nlm.nih.gov/40613922/' },
    { num: 12, text: 'Butt M, Flamm A, Marks JG, Flamm A. Poison ivy dermatitis treatment patterns and utilization: a retrospective claims-based analysis. West J Emerg Med. 2022;23(4):481-488. https://pmc.ncbi.nlm.nih.gov/articles/PMC9391006/' },
];
