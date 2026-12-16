// myMedKitt: Parotitis and Mumps (ENT / Infectious Disease). Sick or Contagious -> Is It the Parotid -> Bacterial -> Mumps and Viral -> Disposition
// Sources: CDC mumps pages (read word for word), the PEG guideline (Olzowy 2020) and Koch 2025 for the antibiotic CHOICE, and the FDA label of each drug for the milligrams.
// No guideline or trial gives a parotitis-specific dose. Not stated because no source supports it: seconds of parotid massage, immune globulin for exposure, supportive care for mumps.
// Facts and sources: research/facial-swelling/parotitis-evidence.md (ADDENDUM and ADDENDUM 2).
export const PAROTITIS_MUMPS_CRITICAL_ACTIONS = [
    { text: 'Mumps possible (both sides, outbreak, exposure): droplet precautions and a private room before the exam', nodeId: 'paro-start' },
    { text: 'Trismus, spreading face or neck swelling, or stridor: airway and sepsis first', nodeId: 'paro-danger' },
    { text: 'Pus at the duct in a sick patient: cultures, fluids and IV antibiotics now, image in parallel', nodeId: 'paro-severity' },
    { text: 'Mumps: swab by day since onset, isolate 5 days after onset, report, no antibiotics', nodeId: 'paro-mumps' },
    { text: 'Firm mass or facial weakness: expedited ENT, do not treat it as simple infection', nodeId: 'paro-mass' },
];
export const PAROTITIS_MUMPS_NODES = [
    {
        id: 'paro-start',
        type: 'question',
        module: 1,
        title: 'Parotitis and Mumps',
        body: `[Parotitis and Mumps Steps Summary](#/info/paro-steps) | [Stop: what not to do](#/info/parotitis-mumps-stop)

**ALSO SEARCHED AS:** swollen cheek, jaw angle swelling, mumps, sialadenitis, parotid abscess.

**MASK AND ISOLATE FIRST if mumps is possible** (both sides, outbreak, mumps contact, college or dorm): standard plus **droplet precautions**, private room, before the exam. [6][7]

**THEN LOOK FOR THE THREATS:** airway (trismus, floor of mouth, stridor), sepsis, facial weakness. A pus-filled gland can rarely cause airway obstruction, septic jugular thrombophlebitis, facial weakness or jaw osteomyelitis. [12]

**TOOLS:** Mumps Clock, Which Swelling, Gland Exam, Antibiotics.`,
        options: [
            { label: 'Airway, sepsis or trismus', description: 'Stridor, drooling, toxic, cannot open mouth, spreading swelling', next: 'paro-danger', urgency: 'critical' },
            { label: 'Facial weakness or a hard mass', description: 'Possible tumor, or a complication of infection', next: 'paro-mass', urgency: 'urgent' },
            { label: 'Stable: examine the swelling', description: 'Cheek or jaw-angle swelling, airway open', next: 'paro-parotid' },
        ],
        citation: [6, 7, 12],
        summary: 'Mask first if mumps is possible, then rule out airway, sepsis and facial weakness.',
        safetyLevel: 'critical',
    },
    {
        id: 'paro-danger',
        type: 'info',
        module: 1,
        title: 'Airway and Sepsis First',
        body: `**AIRWAY:** trismus, a raised floor of the mouth, drooling or stridor means a deep neck infection until proven otherwise. Open [Deep neck infection](#/tree/deep-neck-infection) and its [airway algorithm](#/tree/deep-neck-infection/node/dni-airway-algorithm). Do not lie the patient flat.

**SEPSIS:** fever with a toxic look, low blood pressure or confusion in a patient with a hot gland: open [Sepsis](#/tree/sepsis). A frail, dehydrated older adult can look only mildly ill.

**WHY IT MATTERS HERE:** airway obstruction, septic jugular thrombophlebitis, facial weakness and mandible osteomyelitis are the uncommon complications of a parotid abscess. [12]

When the airway is safe and the patient is resuscitating, continue to the exam.`,
        next: 'paro-parotid',
        citation: [12],
        summary: 'Airway and sepsis come before any parotid work-up.',
        safetyLevel: 'critical',
    },
    {
        id: 'paro-parotid',
        type: 'question',
        module: 2,
        title: 'Is It the Parotid?',
        body: `**LOOK AT THE JAW ANGLE.** Parotid swelling pushes the ear up and out, and the angle of the jaw below the ear is no longer visible or palpable. [1][2]

**SWOLLEN NECK NODES DO NOT** push the ear out or hide the jaw angle. [2]

Compare both sides from the front. Open [Gland Exam](#/info/paro-gland-exam) for a photo and scan.`,
        options: [
            { label: 'Ear pushed up and out, jaw angle hidden', description: 'Parotid swelling', next: 'paro-pattern' },
            { label: 'Jaw angle still seen and felt, ear not pushed out', description: 'Likely a node or another structure', next: 'paro-node' },
            { label: 'Cannot tell', description: 'Treat as parotid and keep going', next: 'paro-pattern' },
        ],
        citation: [1, 2],
        summary: 'Parotid: ear pushed up and out and the jaw angle is lost. Nodes do neither.',
    },
    {
        id: 'paro-node',
        type: 'result',
        module: 2,
        title: 'Not the Parotid: Think Node or Other Source',
        body: `The ear is not pushed out and the jaw angle is intact, which fits a **swollen node**, not parotid swelling. [2]

**NEXT:**
- Look in the mouth and at the teeth: a dental focus is a common source. [14] [Dental pain hub](#/tree/dental-pain-hub)
- Tender node with fever or neck stiffness or a floor-of-mouth change: [Deep neck infection](#/tree/deep-neck-infection)
- A node or mass that persists needs ENT.

If the gland itself seems involved after all, go back to [the parotid exam](#/node/paro-parotid).`,
        recommendation: 'Not parotid: examine the mouth and teeth, escalate for deep neck signs, ENT for a persistent mass',
        confidence: 'recommended',
        citation: [2, 14],
    },
    {
        id: 'paro-pattern',
        type: 'question',
        module: 2,
        title: 'Which Picture?',
        body: `Pick the picture that fits best. Open [Which Swelling](#/calculator/paro-which-swelling) to line up your findings side by side; it lists what fits each cause and does not name a diagnosis.

In children, sudden parotitis is usually viral and bilateral (about 90%), though not always on both sides at once. [20]`,
        options: [
            { label: 'One hot, tender gland; ill, dry or frail patient', description: 'Possible bacterial parotitis: look at the duct', next: 'paro-duct' },
            { label: 'Both sides, outbreak or mumps contact', description: 'Possible mumps or other virus', next: 'paro-mumps' },
            { label: 'Swelling comes and goes with meals', description: 'Possible stone', next: 'paro-stone' },
            { label: 'Firm mass, or facial weakness', description: 'Possible tumor', next: 'paro-mass' },
            { label: 'Both sides, weeks to months', description: 'Chronic bilateral enlargement', next: 'paro-chronic' },
            { label: 'Newborn', description: 'Neonatal suppurative parotitis', next: 'paro-newborn', urgency: 'urgent' },
        ],
        citation: [20],
        calculatorLinks: [{ id: 'paro-which-swelling', label: 'Which Swelling', kind: 'calculator' }],
        summary: 'Hot unilateral gland, both sides with exposure, meal-related, firm mass, chronic bilateral, or newborn.',
    },
    {
        id: 'paro-duct',
        type: 'question',
        module: 3,
        title: 'Milk the Duct',
        body: `Glove up. **Gently massage the gland toward the duct opening** on the inside of the cheek, beside the **upper second molar**, and watch for fluid. [12] Pus at the opening points to bacterial infection. [12][17]

**IF PUS:** swab it before the first antibiotic dose if that does not delay treatment. [14]

**ALSO LOOK** at the teeth and gums for a dental source. [14]`,
        options: [
            { label: 'Pus or cloudy fluid at the duct', description: 'Bacterial parotitis', next: 'paro-severity', urgency: 'urgent' },
            { label: 'No pus, and well', description: 'Drinking, no fever, no trismus', next: 'paro-nopus' },
            { label: 'No pus, but fever, toxic, trismus, spreading swelling or frail', description: 'Treat as bacterial: an undrained abscess may not drain at the duct', next: 'paro-severity', urgency: 'urgent' },
            { label: 'Both sides, outbreak or mumps contact', description: 'Think mumps instead', next: 'paro-mumps' },
        ],
        citation: [12, 14, 17],
        summary: 'Massage toward the duct beside the upper second molar and look for pus.',
    },
    {
        id: 'paro-nopus',
        type: 'result',
        module: 3,
        title: 'No Pus: Mild Sialadenitis',
        body: `**NO PUS AT THE DUCT DOES NOT CLEAR THE GLAND.** Treat as mild sialadenitis and keep looking.

- **Only for a well patient.** Fever, toxic look, trismus, spreading swelling, cannot drink or frail: treat as bacterial, [How sick](#/node/paro-severity).
- **Hydrate**, warm compress, gentle massage, and a sialogogue such as lemon drops or vitamin C lozenges. [15]
- Mild bacterial sialadenitis can be treated by mouth; serious disease needs IV drugs in hospital. [11] See [Sialolithiasis: acute bacterial sialadenitis](#/tree/sialolithiasis/node/sialo-infected).
- **Ultrasound** if the gland turns firm or fluctuant or does not settle: abscess is linked to a longer course (about 10 days) and fluctuance. [13][19]
- Still think of mumps if both sides swell or there was contact: [Mumps](#/node/paro-mumps).

**Return** for fever, pus, trouble opening the mouth, or facial weakness.`,
        recommendation: 'Hydrate, compress, massage, sialogogue; ultrasound if firm or not settling; return precautions',
        confidence: 'recommended',
        citation: [11, 13, 15, 19],
    },
    {
        id: 'paro-severity',
        type: 'question',
        module: 3,
        title: 'Bacterial Parotitis: How Sick?',
        body: `**PUS OR NOT:** reached with pus at the duct, or with no pus but a sick-looking patient. An abscess may not drain at the duct.

**SICK** = fever with a toxic look, sepsis signs, trismus, spreading face or neck swelling, cannot drink, or a frail, dehydrated older adult. [12][13][16]

**WHEN SICK, START NOW:** blood cultures, IV fluids, IV antibiotics (culture the pus first only if it costs no time), look for abscess, stop diuretics and anticholinergics where you can. [11][14][16] Dehydration, poor oral hygiene and duct obstruction are the usual set-up. [14][16]

**WELL** = drinking, no trismus, reliable follow-up.`,
        options: [
            { label: 'Sick', description: 'Sepsis steps now, image in parallel', next: 'paro-imaging', urgency: 'critical' },
            { label: 'Well', description: 'Drinking, no trismus', next: 'paro-imaging' },
        ],
        citation: [11, 12, 13, 14, 16],
        summary: 'Sick means sepsis steps and IV antibiotics now; well can go oral.',
        safetyLevel: 'critical',
    },
    {
        id: 'paro-imaging',
        type: 'question',
        module: 3,
        title: 'Image It',
        body: `**ULTRASOUND FIRST** for abscess; it is advised for any acute parotid swelling. [19] Use **contrast CT** when complications or deep spread are suspected. [12][13]

CT abscess = a low-density collection with a ring of enhancement. [14]

Look for a **stone**, a **mass** or a tumor at the same time. [14]

**ANSWER ONCE THE IMAGE IS BACK**, and pick the line that matches how sick the patient is.`,
        options: [
            { label: 'Abscess or collection', description: 'Drain it', next: 'paro-drain', urgency: 'critical' },
            { label: 'Stone in the duct', description: 'Obstruction', next: 'paro-stone' },
            { label: 'Solid mass', description: 'Possible tumor', next: 'paro-tumor' },
            { label: 'No abscess, sick patient', description: 'Admit, IV antibiotics', next: 'paro-abx-iv', urgency: 'urgent' },
            { label: 'No abscess, well patient', description: 'Oral antibiotics, close follow-up', next: 'paro-abx-oral' },
        ],
        citation: [12, 13, 14, 19],
        summary: 'Ultrasound first, contrast CT for complications; abscess means drainage.',
    },
    {
        id: 'paro-drain',
        type: 'info',
        module: 3,
        title: 'Abscess: Drain and Admit',
        body: `**CALL ENT or oral and maxillofacial surgery** for incision and drainage. It is the usual treatment, with a drain. [14] Ultrasound-guided needle aspiration was used only for small collections (about 1 cm or less with no residual pus). [14]

**CULTURE THE PUS.** Antibiotics follow. Open the next card for the choice. [14]

**LOOK FOR THE CAUSE:** dental focus and tumor. An underlying tumor was found in 12.9% of parotid abscesses overall (3 of 7 children), so send tissue and examine the teeth. [14]

**ADMIT** with IV antibiotics. [13]`,
        next: 'paro-abx-iv',
        citation: [13, 14],
        summary: 'Abscess: surgical drainage, culture, dental and tumor search, admit.',
        safetyLevel: 'warning',
    },
    {
        id: 'paro-newborn',
        type: 'result',
        module: 3,
        title: 'Newborn: Neonatal Suppurative Parotitis',
        body: `**ADMIT and do a full sepsis work-up.** [17]

- **Pus from the duct on gentle massage** is the key finding. [17]
- It is one-sided in about 77%, and fever is present in under half. [18]
- **Blood culture and a duct-pus culture** are essential; a lumbar puncture is advised. [17] Open [Meningitis](#/tree/meningitis).
- Start an antistaphylococcal drug plus a gram-negative drug; add vancomycin where MRSA is a risk. [17] Staphylococcus aureus is the commonest organism. [17][18]
- Improvement is usual within 48 hours and 7 to 10 days appears adequate. [17]

Neonatal doses are not stated here: use your pediatric pharmacy and ID service.`,
        recommendation: 'Admit, sepsis work-up with cultures and LP, antistaphylococcal plus gram-negative cover, neonatal dosing by pharmacy',
        confidence: 'recommended',
        citation: [17, 18],
        safetyLevel: 'critical',
    },
    {
        id: 'paro-mumps',
        type: 'question',
        module: 4,
        title: 'Mumps: Test by Day Since Swelling Began',
        body: `**FEATURES:** one or both glands, pain and tenderness; only one side in about 25%; swelling lasts about 5 days on average and most settle after 10. [2]

**SWAB:** massage the parotid, then swab the cheek around the duct as your lab's kit instructs. [3]
- **3 days or fewer** since swelling began: **swab** for rRT-PCR. [3]
- **More than 3 days:** **swab plus serum IgM**. [3]

A negative test does **not** exclude mumps in a vaccinated patient: in two-dose recipients IgM was found in only 13-50% and PCR was positive in 30-71%. [4] Other viruses also cause parotitis. [5]

**MUMPS IS VIRAL: give no antibiotics** unless the duct shows pus. Count the days with the [Mumps Clock](#/calculator/paro-mumps-clock).`,
        options: [
            { label: '3 days or fewer: swab', description: 'Buccal swab for rRT-PCR', next: 'paro-isolate' },
            { label: 'More than 3 days: swab plus serum IgM', description: 'Add serum IgM to the swab', next: 'paro-isolate' },
            { label: 'Pus at the duct or septic', description: 'Bacterial as well', next: 'paro-duct', urgency: 'urgent' },
        ],
        citation: [2, 3, 4, 5],
        calculatorLinks: [{ id: 'paro-mumps-clock', label: 'Mumps Clock', kind: 'calculator' }],
        summary: 'Swab alone up to day 3; swab plus IgM after day 3; no antibiotics.',
        safetyLevel: 'warning',
    },
    {
        id: 'paro-isolate',
        type: 'question',
        module: 4,
        title: 'Isolate and Report',
        body: `**ISOLATE until 5 days after the swelling began**: home or a private room, away from work and school. This holds while results are pending and even if the test is negative. [1][7]

**IN HOSPITAL:** standard plus droplet precautions for the 5 days. [6][7]

**REPORT** to the state or local health department: mumps is nationally notifiable. [1]

The [Mumps Clock](#/calculator/paro-mumps-clock) gives the date.`,
        options: [
            { label: 'Screen for complications', description: 'Testicle, brain, belly, hearing', next: 'paro-complic' },
            { label: 'Staff or household were exposed', description: 'Exposure advice', next: 'paro-exposure' },
            { label: 'No complications: plan discharge', description: 'Home isolation', next: 'paro-mumps-home' },
        ],
        citation: [1, 6, 7],
        calculatorLinks: [{ id: 'paro-mumps-clock', label: 'Mumps Clock', kind: 'calculator' }],
        summary: 'Isolate to day 5 after onset, droplet precautions, report.',
    },
    {
        id: 'paro-complic',
        type: 'question',
        module: 4,
        title: 'Mumps Complications',
        body: `Rates are higher without vaccination (unvaccinated vs vaccinated): **orchitis** 30% vs 6% of post-pubertal males; oophoritis 7% vs 1% or less; mastitis 30% vs 1% or less; **meningitis** under 1% to 10% vs 1% or less; encephalitis 1% or less; **pancreatitis** 4% vs under 1%; **hearing loss** 4% vs under 1%. [5]

Ask and examine: testicular pain or swelling, severe headache or stiff neck, belly pain, hearing change.`,
        options: [
            { label: 'Testicular pain or swelling', description: 'Orchitis', next: 'paro-orchitis', urgency: 'urgent' },
            { label: 'Headache, stiff neck, belly pain or hearing loss', description: 'Meningitis, pancreatitis, deafness', next: 'paro-mumps-severe', urgency: 'urgent' },
            { label: 'None', description: 'Plan discharge', next: 'paro-mumps-home' },
        ],
        citation: [5],
        summary: 'Orchitis is the common one; screen for brain, pancreas and hearing.',
    },
    {
        id: 'paro-orchitis',
        type: 'result',
        module: 4,
        title: 'Mumps Orchitis',
        body: `**ORCHITIS** affects about 30% of unvaccinated and 6% of vaccinated post-pubertal males. About half of those affected develop testicular atrophy; no study has shown increased sterility. [5][8]

**ACUTE SCROTAL PAIN:** do not assume mumps; rule out torsion. Open [Testicular torsion](#/tree/testicular-torsion).

Keep isolating to day 5 after onset (see [Mumps Clock](#/calculator/paro-mumps-clock)) and report the case. [1][7]`,
        recommendation: 'Mumps orchitis: exclude torsion, isolate, report',
        confidence: 'recommended',
        citation: [1, 5, 7, 8],
        calculatorLinks: [{ id: 'testicular-torsion', label: 'Testicular torsion', kind: 'tree' }],
    },
    {
        id: 'paro-mumps-severe',
        type: 'result',
        module: 4,
        title: 'Mumps With Brain, Pancreas or Hearing Involvement',
        body: `Treat the complication in its own consult and keep droplet precautions in hospital. [6]

- **Meningitis or encephalitis:** [Meningitis](#/tree/meningitis). Aseptic meningitis occurs in under 1% to 10% of unvaccinated and about 1% or less of vaccinated patients; encephalitis in 1% or less. [5]
- **Hearing loss:** up to 4% of unvaccinated, usually transient but can be permanent. [8] [Sudden hearing loss](#/tree/sudden-hearing-loss)
- **Pancreatitis:** up to 4% of unvaccinated, 1% or less of vaccinated. [5][8]

Isolate to day 5 after onset and report. [1][7]`,
        recommendation: 'Manage the complication, droplet precautions in hospital, isolate and report',
        confidence: 'recommended',
        citation: [1, 5, 6, 7, 8],
    },
    {
        id: 'paro-mumps-home',
        type: 'result',
        module: 5,
        title: 'Home Isolated, No Antibiotics',
        body: `**HOME**, isolated until 5 days after the swelling began (date from the [Mumps Clock](#/calculator/paro-mumps-clock)). [1][7]

- **No antibiotics:** mumps is viral.
- **Report** the case; mumps is nationally notifiable. [1]
- **Result pending or negative:** keep isolating; a negative test does not exclude mumps in a vaccinated patient. [4]
- **Contacts:** MMR is not post-exposure prophylaxis. [7][9]
- **Pregnancy:** mumps is generally not more severe in pregnancy; MMR is contraindicated in pregnancy. [1][9]

**RETURN FOR:** testicular pain, severe headache or stiff neck, belly pain, hearing change, or pus or fever (bacterial infection).`,
        recommendation: 'Home isolation to day 5 after onset, no antibiotics, report, return precautions',
        confidence: 'recommended',
        citation: [1, 4, 7, 9],
        calculatorLinks: [{ id: 'paro-mumps-clock', label: 'Mumps Clock', kind: 'calculator' }],
    },
    {
        id: 'paro-exposure',
        type: 'result',
        module: 4,
        title: 'Exposure: Staff and Contacts',
        body: `**NO POST-EXPOSURE PROPHYLAXIS.** MMR does not prevent mumps after exposure. [6][9]

**STAFF WITHOUT PRESUMPTIVE IMMUNITY:** off work from **day 10 after the first** unprotected exposure through **day 25 after the last**. Staff who get a first MMR after exposure follow the same window. [6][7] The [Mumps Clock](#/calculator/paro-mumps-clock) gives the dates.

**STAFF WITH IMMUNITY:** keep working; monitor daily from day 10 to day 25. [6]

**STAFF WITH MUMPS:** off work 5 days after parotitis onset. [6]

**OUTBREAK:** a third MMR dose is advised for people with two doses in a group the health department identifies as at risk; it is not a post-exposure measure. [10] Household contacts need not stay home. [7]

**PREGNANT CONTACT:** check immunity and call obstetrics. MMR is contraindicated in pregnancy. Mumps is generally not more severe in pregnancy; studies of first-trimester loss conflict. [1][9]`,
        recommendation: 'No PEP; exclude non-immune staff day 10 after first through day 25 after last exposure',
        confidence: 'definitive',
        citation: [1, 6, 7, 9, 10],
        calculatorLinks: [{ id: 'paro-mumps-clock', label: 'Mumps Clock', kind: 'calculator' }],
    },
    {
        id: 'paro-stone',
        type: 'result',
        module: 2,
        title: 'Meal-Related Swelling: Stone',
        body: `**RECURRENT SWELLING WITH MEALS** points to duct obstruction. Open [Sialolithiasis](#/tree/sialolithiasis) and its [duct exam](#/tree/sialolithiasis/node/sialo-exam).

- **Stone with fever, pus or a toxic look is an infected blocked gland:** IV antibiotics and ENT today, [Admit](#/node/paro-abx-iv). Milder infection: [Sialolithiasis, treat acute bacterial sialadenitis](#/tree/sialolithiasis/node/sialo-infected).
- Stones and duct obstruction are a recognised set-up for infection (12.8% of adults with a parotid abscess had stones). [14]
- If the gland is hot with pus at the duct, go to [Milk the duct](#/node/paro-duct).
- **Children** with recurrent non-obstructive swelling, usually from age 3 to 6, may have juvenile recurrent parotitis; it usually resolves by puberty. [24]`,
        recommendation: 'Meal-related swelling: follow the sialolithiasis consult; infected gland: milk the duct',
        confidence: 'recommended',
        citation: [14, 24],
        calculatorLinks: [{ id: 'sialolithiasis', label: 'Sialolithiasis', kind: 'tree' }],
    },
    {
        id: 'paro-mass',
        type: 'question',
        module: 2,
        title: 'Firm Mass or Facial Weakness',
        body: `**FACIAL WEAKNESS WITH A PAROTID MASS** is a red flag for tumor invading the nerve. [21] Facial weakness can also be a rare complication of a pus-filled gland. [12]

**DECIDE WHICH:** is the gland hot, tender and feverish, or is the mass firm and painless?

An isolated facial palsy with no parotid mass is a different consult: [Bell palsy](#/tree/bell-palsy).`,
        options: [
            { label: 'Hot, tender, feverish, or pus at the duct', description: 'Infection: look at the duct', next: 'paro-duct', urgency: 'urgent' },
            { label: 'Firm, painless or slowly growing mass', description: 'Possible tumor', next: 'paro-tumor' },
        ],
        citation: [12, 21],
        summary: 'Weakness with a mass is a tumor red flag; weakness with a hot gland may be abscess.',
    },
    {
        id: 'paro-tumor',
        type: 'result',
        module: 5,
        title: 'Possible Tumor: Expedited ENT',
        body: `**REFER TO ENT, expedited.** Do not label it infection and send the patient home.

- Facial nerve palsy with a parotid mass is a red flag for malignancy. [21]
- Image with ultrasound or contrast CT. [12][13]
- Tumor hides inside infection: an underlying tumor was found in 12.9% of parotid abscesses (3 of 7 children), so histology and a dental exam are advised after an abscess. [14]
- Sjogren syndrome carries a risk of parotid MALT lymphoma. [23]

A hot, tender gland with pus is [infection first](#/node/paro-duct).`,
        recommendation: 'Expedited ENT referral; image; histology after an abscess',
        confidence: 'recommended',
        citation: [12, 13, 14, 21, 23],
        safetyLevel: 'warning',
    },
    {
        id: 'paro-chronic',
        type: 'result',
        module: 5,
        title: 'Both Sides, Weeks to Months',
        body: `**NOT AN EMERGENCY, but find the cause.** Differential of bilateral parotid enlargement: mumps, **HIV**, TB, **Sjogren syndrome**, sarcoidosis, Kimura disease. [22]

- **Drugs**, tumors, immune disease and duct obstruction are non-infectious causes. [5]
- **IgG4-related disease** involves the salivary glands in 27-53% of cases and needs biopsy; serum IgG4 alone is unreliable. [22]
- Sjogren and HIV-related lymphoepithelial lesions carry lymphoma risk. [23]

**DISPOSITION:** outpatient work-up with ENT or rheumatology. Offer an HIV test: [HIV consult](#/tree/hiv). No threshold-based plan is sourced here.`,
        recommendation: 'Outpatient work-up (HIV, Sjogren, drugs, IgG4) with ENT or rheumatology',
        confidence: 'consider',
        citation: [5, 22, 23],
    },
    {
        id: 'paro-abx-iv',
        type: 'result',
        module: 5,
        title: 'Admit: IV Antibiotics and Fluids',
        body: `**ADMIT.** IV fluids, IV antibiotics, drain any abscess, culture result guides the narrowing. [11][13][14]

**CHOICE** comes from the PEG guideline and Koch 2025: [Ampicillin-sulbactam](#/drug/ampicillin-sulbactam/head and neck infection), or [ceftriaxone](#/drug/ceftriaxone/suppurative parotitis) or [levofloxacin](#/drug/levofloxacin/suppurative parotitis) plus [metronidazole](#/drug/metronidazole/suppurative parotitis). Penicillin allergy: [clindamycin](#/drug/clindamycin/suppurative parotitis). Add [vancomycin](#/drug/vancomycin/MRSA coverage) or [linezolid](#/drug/linezolid/suppurative parotitis) if MRSA is known or suspected. [11][12]

**DOSES** are the general adult FDA label doses. **No guideline or trial gives a parotitis-specific dose.** [25][26][27][28][29][30]

**DURATION:** not set by any guideline. Series used 10 to 14 days; mean 11.2 days. [13][14]`,
        recommendation: 'Admit, IV antibiotics with anaerobic cover, MRSA cover if suspected, drain abscess, narrow to culture',
        confidence: 'recommended',
        treatment: {
            firstLine: {
                drug: 'Ampicillin-sulbactam',
                dose: '3 g (ampicillin 2 g plus sulbactam 1 g) for severe infection; label range 1.5 to 3 g',
                route: 'IV',
                frequency: 'Every 6 hours, over 15 to 30 minutes',
                duration: '10 to 14 days in series; no guideline duration',
                notes: 'Label maximum sulbactam 4 g per day. CrCl 15 to 29 mL/min: every 12 hours. CrCl 5 to 14: every 24 hours. Does not cover MRSA.',
                confidence: 'standard',
            },
            alternative: {
                drug: 'Ceftriaxone plus metronidazole',
                dose: 'Ceftriaxone 1 to 2 g once daily (label range, higher end for severe infection); metronidazole 500 mg (7.5 mg/kg)',
                route: 'IV',
                frequency: 'Ceftriaxone every 24 hours; metronidazole every 6 hours',
                duration: '10 to 14 days in series; no guideline duration',
                notes: 'Label: metronidazole maximum 4 g in 24 hours; loading dose 15 mg/kg once. No calcium-containing IV solutions with ceftriaxone.',
            },
            otherOption: {
                drug: 'Levofloxacin plus metronidazole',
                dose: 'Levofloxacin 750 mg (label dose for complicated skin infection, CrCl 50 mL/min or more); metronidazole 500 mg (7.5 mg/kg)',
                route: 'IV',
                frequency: 'Levofloxacin every 24 hours; metronidazole every 6 hours',
                duration: '10 to 14 days in series; no guideline duration',
                notes: 'Adjust levofloxacin below CrCl 50 mL/min.',
                confidence: 'caution',
            },
            pcnAllergy: {
                drug: 'Clindamycin',
                dose: '1200 to 2700 mg per day (label range for more severe infection)',
                route: 'IV',
                frequency: 'In 2, 3 or 4 equal doses',
                duration: '10 to 14 days in series; no guideline duration',
                notes: 'PEG guideline lists clindamycin as the alternative. Boxed warning: Clostridioides difficile diarrhea.',
                confidence: 'caution',
            },
            mrsa: {
                drug: 'Vancomycin, or linezolid',
                dose: 'Vancomycin: see the drug card, Sepsis / MRSA coverage. Linezolid 600 mg',
                route: 'IV',
                frequency: 'Linezolid every 12 hours',
                duration: 'Per culture and response',
                notes: 'Add to the first-line drug when MRSA is known or suspected (Koch 2025).',
            },
            monitoring: 'Reassess gland, temperature and drinking daily. No improvement or new fluctuance: repeat ultrasound or contrast CT and call ENT. Narrow to culture. Renal function in older adults and with vancomycin. Stop diuretics and anticholinergics if possible.',
        },
        citation: [11, 12, 13, 14, 25, 26, 27, 28, 29, 30],
        safetyLevel: 'critical',
    },
    {
        id: 'paro-abx-oral',
        type: 'result',
        module: 5,
        title: 'Home on Oral Antibiotics',
        body: `**FOR A WELL PATIENT:** drinking, no trismus, no abscess on imaging, reliable follow-up. A dehydrated or frail patient is **not** this card: use [IV antibiotics](#/node/paro-abx-iv). Mild bacterial sialadenitis may be treated by mouth. [11]

**CHOICE** (PEG guideline, Koch 2025): [Amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/suppurative parotitis), or [cefuroxime](#/drug/cefuroxime/suppurative parotitis) plus [metronidazole](#/drug/metronidazole/suppurative parotitis). Penicillin allergy: [clindamycin](#/drug/clindamycin/suppurative parotitis). For MRSA: [linezolid](#/drug/linezolid/suppurative parotitis) or [TMP-SMX](#/drug/tmp-smx/MRSA SSTI). [11][12]

**DOSES** are the general adult FDA label doses; **no guideline gives a parotitis-specific dose.** [29][30][31][32]

**ALSO:** hydrate, warm compress, gentle massage, sialogogue (lemon drops). [15]

**RECHECK** in 24 to 48 hours; **return** for fever, pus, trismus, spreading swelling or facial weakness.`,
        recommendation: 'Oral antibiotic, hydration, massage, recheck in 24 to 48 hours with return precautions',
        confidence: 'recommended',
        treatment: {
            firstLine: {
                drug: 'Amoxicillin-clavulanate',
                dose: '875/125 mg (label: 500 or 875 mg every 12 hours, amoxicillin component)',
                route: 'PO',
                frequency: 'Every 12 hours',
                duration: 'No guideline duration; tailor to response',
                notes: 'The 875 mg tablet is not for CrCl below 30 mL/min. Take at the start of a meal.',
                confidence: 'standard',
            },
            alternative: {
                drug: 'Cefuroxime axetil plus metronidazole',
                dose: 'Cefuroxime 500 mg (label range for skin infection 250 or 500 mg); metronidazole 500 mg (7.5 mg/kg)',
                route: 'PO',
                frequency: 'Cefuroxime every 12 hours; metronidazole every 6 hours',
                duration: 'No guideline duration; tailor to response',
                notes: 'Label: metronidazole maximum 4 g in 24 hours.',
            },
            pcnAllergy: {
                drug: 'Clindamycin',
                dose: '150 to 300 mg (label, serious infection); 300 to 450 mg for more severe',
                route: 'PO',
                frequency: 'Every 6 hours',
                duration: 'No guideline duration; tailor to response',
                notes: 'PEG guideline lists clindamycin as the alternative. Boxed warning: Clostridioides difficile diarrhea.',
                confidence: 'caution',
            },
            mrsa: {
                drug: 'Linezolid, or TMP-SMX',
                dose: 'Linezolid 600 mg. TMP-SMX: see its drug card (MRSA skin infection)',
                route: 'PO',
                frequency: 'Linezolid every 12 hours',
                duration: 'Per culture and response',
                notes: 'Add when MRSA is known or suspected (Koch 2025).',
            },
            monitoring: 'Recheck in 24 to 48 hours. Worse, febrile, or cannot drink: admit for IV antibiotics. New fluctuance: ultrasound. Persistent swelling after treatment: ENT, because tumor can sit behind infection.',
        },
        citation: [11, 12, 15, 29, 30, 31, 32],
    },
];
export const PAROTITIS_MUMPS_NODE_COUNT = PAROTITIS_MUMPS_NODES.length;
export const PAROTITIS_MUMPS_MODULE_LABELS = [
    'Sick or Contagious',
    'Is It the Parotid',
    'Bacterial',
    'Mumps and Viral',
    'Disposition',
];
export const PAROTITIS_MUMPS_CITATIONS = [
    { num: 1, text: 'CDC. Clinical Overview of Mumps. 2025-01-17. https://www.cdc.gov/mumps/hcp/clinical-overview/index.html. Read word for word.' },
    { num: 2, text: 'CDC. Clinical Signs of Mumps. 2024-06-05. https://www.cdc.gov/mumps/hcp/clinical-signs/index.html. Read word for word.' },
    { num: 3, text: 'CDC. Mumps Specimen Collection. 2024-06-06. https://www.cdc.gov/mumps/php/laboratories/specimen-collection.html. Read word for word.' },
    { num: 4, text: 'CDC. Mumps Laboratory Testing. 2024-06-11. https://www.cdc.gov/mumps/php/laboratories/index.html. Read word for word.' },
    { num: 5, text: 'CDC. Manual for the Surveillance of Vaccine-Preventable Diseases, Chapter 9: Mumps. 2025-06-18. https://www.cdc.gov/surv-manual/php/table-of-contents/chapter-9-mumps.html.' },
    { num: 6, text: 'CDC. Infection Control in Healthcare Personnel: Mumps. 2024-04-05. https://www.cdc.gov/infection-control/hcp/healthcare-personnel-epidemiology-control/mumps.html. Read word for word.' },
    { num: 7, text: 'CDC. Strategies for the Control and Investigation of Mumps Outbreaks. https://www.cdc.gov/mumps/php/public-health-strategy/index.html. Read through a web extract, not verbatim.' },
    { num: 8, text: 'CDC. Epidemiology and Prevention of Vaccine-Preventable Diseases (Pink Book), Chapter 15: Mumps. https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-15-mumps.html. Read through a web extract, not verbatim.' },
    { num: 9, text: 'McLean HQ et al. Prevention of Measles, Rubella, Congenital Rubella Syndrome, and Mumps, 2013: ACIP. MMWR Recomm Rep. 2013;62(RR-04). https://www.cdc.gov/mmwr/preview/mmwrhtml/rr6204a1.htm. First half of the text read.' },
    { num: 10, text: 'Marin M et al. Recommendation of the ACIP for Use of a Third Dose of MMR Vaccine During Mumps Outbreaks. MMWR. 2018;67(1):33-38. https://www.cdc.gov/mmwr/volumes/67/wr/mm6701a7.htm.' },
    { num: 11, text: 'Olzowy B, Al-Nawas B, Havel M, Karbach J, Muller R. Calculated parenteral initial treatment of bacterial infections: infections in the ear, nose, throat and mouth and jaw area (PEG guideline). GMS Infect Dis. 2020;8:Doc14. doi:10.3205/id000058. PMC7186809. Full text read; no milligram doses.' },
    { num: 12, text: 'Koch MR, Cohen SA, Shah N. A parotid abscess with otorrhea, drainage via the fissure of Santorini. Ear Nose Throat J. 2025. doi:10.1177/01455613231186052. Case report with treatment review; full text read.' },
    { num: 13, text: 'Srivanitchapoom C, Yata K. Clinical characteristics that predict parotid abscess: an observational cohort study. Ann Med Surg. 2021. doi:10.1016/j.amsu.2021.102230. PMC7985271. 64 inpatients, 25 abscesses.' },
    { num: 14, text: 'Mayer M et al. Bi-institutional analysis of microbiological spectrum and therapeutic management of parotid abscesses. Head Face Med. 2024. doi:10.1186/s13005-024-00438-w. PMC11241904. 85 abscesses; full text passages read.' },
    { num: 15, text: 'Wilson KF, Meier JD, Ward PD. Salivary gland disorders. Am Fam Physician. 2014;89(11):882-888. PMID 25077394. Abstract read.' },
    { num: 16, text: 'Komagamine J, Osawa H. Acute suppurative parotitis following acute ischemic stroke. Cureus. 2022. doi:10.7759/cureus.21497. PMC8860495. Case report; risk factors.' },
    { num: 17, text: 'Gupta A, Kingdon T, McKernan A. Neonatal parotitis: a case report. Clin Pract Cases Emerg Med. 2021. doi:10.5811/cpcem.2021.3.51501. PMC8143810. Case report with literature review.' },
    { num: 18, text: 'Ismail EA et al. Neonatal suppurative parotitis over the last 4 decades. Pediatr Int. 2013. doi:10.1111/j.1442-200X.2012.03738.x. PMID 23039834. Abstract only.' },
    { num: 19, text: 'Thiede O, Stoll W, Schmal F. Clinical aspects of abscess development in parotitis. HNO. 2002. doi:10.1007/s001060100544. PMID 12063691. Abstract only.' },
    { num: 20, text: 'Chalard F et al. Imaging of parotid anomalies in infants and children. Insights Imaging. 2022. doi:10.1186/s13244-022-01166-y. PMID 35201515. Abstract and passage.' },
    { num: 21, text: 'Remok N et al. Facial nerve paralysis revealing adenosquamous carcinoma of the parotid gland. Cureus. 2026. doi:10.7759/cureus.108266. Case report; weak evidence for the red-flag statement.' },
    { num: 22, text: 'Watanabe M et al. Immunoglobulin G4-related parotitis. JMA J. 2024. doi:10.31662/jmaj.2023-0138. PMID 38314409. Passage on the differential of bilateral parotid enlargement.' },
    { num: 23, text: 'Povlow MR et al. Primary parotid MALT lymphoma in Sjogren syndrome. Cureus. 2021. doi:10.7759/cureus.15679. PMID 34277270. Abstract (case report).' },
    { num: 24, text: 'Papadopoulou-Alataki E et al. Juvenile recurrent parotitis: the role of sialendoscopy. Int J Otolaryngol. 2019. doi:10.1155/2019/7278907. PMID 31662845.' },
    { num: 25, text: 'UNASYN (ampicillin sodium and sulbactam sodium) prescribing information. Roerig (Pfizer). DailyMed set id 12eeb72a-403d-41be-bae4-4cb930862884. Dose source for ampicillin-sulbactam.' },
    { num: 26, text: 'Ceftriaxone sodium for injection, FDA label. openFDA set id 03283208-8616-4117-9d2b-aa8046017a4f, effective 2026-01-19. Adult dose 1 to 2 g once daily, maximum 4 g per day.' },
    { num: 27, text: 'Levofloxacin tablets, FDA label. openFDA set id 05d179f5-b200-8597-e063-6394a90a10cc, effective 2025-03-04. Complicated skin infection 750 mg every 24 hours.' },
    { num: 28, text: 'Metronidazole injection, FDA label. openFDA set id 49360d6f-c8b3-420e-af75-154cf7b05255, effective 2026-11-02. Anaerobic infection 7.5 mg/kg every 6 hours, maximum 4 g in 24 hours.' },
    { num: 29, text: 'Clindamycin, FDA labels. Cleocin Phosphate (IV or IM) openFDA set id 05a75685-0af5-407c-ac57-e380c882b49d, effective 2026-07-29; clindamycin hydrochloride capsules set id 07f5d841-9c58-4dd1-b0bc-e12553931c8e. Boxed warning: Clostridioides difficile diarrhea.' },
    { num: 30, text: 'Linezolid, FDA label. openFDA set id 16007ca5-7956-4414-af38-406a6623400e, effective 2026-10-23. Adults 600 mg IV or oral every 12 hours for complicated skin infection.' },
    { num: 31, text: 'AUGMENTIN (amoxicillin and clavulanate potassium), FDA label. openFDA set id 04a31a42-d79e-bbb4-e063-6394a90a63ee, effective 2026-10-26. Adults 500 or 875 mg every 12 hours.' },
    { num: 32, text: 'Cefuroxime axetil tablets, FDA label. openFDA set id 119c4d09-2324-498f-9318-1f8db49ad4b6, effective 2025-10-08. Skin infection 250 or 500 mg every 12 hours.' },
];
