// myMedKitt: Acute Sinusitis and Complications (ENT). Danger first -> Is it bacterial -> Treat -> Complications -> Disposition.
// Two patients: the many with ten days of face pain who need no scan and often no antibiotic, and the teenager with a boggy forehead lump who needs a contrast scan, IV antibiotics, ENT and neurosurgery tonight.
// Guideline choice and label dose are cited separately. Doses for the intracranial regimen are FDA label doses (citations 14-17); where a label has no CNS dose the text says so and gives no milligrams.
// Pott puffy tumor case-report doses are not used anywhere.
export const SINUSITIS_COMPLICATIONS_CRITICAL_ACTIONS = [
    { text: 'Boggy forehead swelling with headache or fever: contrast imaging, IV antibiotics, ENT and neurosurgery tonight; antibiotics alone do not cure a collection', nodeId: 'sinus-pott' },
    { text: 'Any danger sign (eye signs, severe headache, confusion, seizure, double vision, forehead swelling): do not send home on oral antibiotics', nodeId: 'sinus-danger' },
    { text: 'Diabetes or immune suppression with facial numbness, black or necrotic tissue or eye signs: go to the mucormycosis consult now', nodeId: 'sinus-host' },
    { text: 'A normal early head CT does not close the question when the patient looks intracranial: repeat the CT or get MRI', nodeId: 'sinus-imaging' },
    { text: 'Intracranial infection: third-generation cephalosporin plus metronidazole, with drainage by neurosurgery and ENT', nodeId: 'sinus-ivabx' },
    { text: 'Lumbar puncture is described as hazardous with intracranial suppuration or mass effect: image first', nodeId: 'sinus-lp' },
];
export const SINUSITIS_COMPLICATIONS_NODES = [
    {
        id: 'sinus-start',
        type: 'question',
        module: 1,
        title: 'Sinusitis and Complications',
        body: `[Sinusitis Steps Summary](#/info/sinus-steps) | [Do NOT](#/info/sinusitis-complications-stop)

**ALSO SEARCHED AS:** face pain, sinus infection, frontal sinusitis, Pott puffy tumor, forehead swelling, sinus brain abscess, cavernous sinus thrombosis.

**TWO DIFFERENT PATIENTS.** Most have days of face pain and congestion: no scan, and often no antibiotic [1][2][3]. A few have a complication: a **boggy forehead lump, eye signs, severe headache or confusion** need a contrast scan, IV antibiotics and surgeons tonight [7][8].

**TOOLS:** [ABRS Check](#/calculator/sinus-abrs), [Danger Sites](#/info/sinus-danger-map), [Antibiotics](#/calculator/sinus-antibiotics), [Imaging](#/info/sinus-imaging-info).`,
        options: [
            { label: 'Forehead or scalp swelling, boggy lump', description: 'Pott puffy tumor until proven otherwise', next: 'sinus-pott', urgency: 'critical' },
            { label: 'Any other danger sign', description: 'Eye, brain, numbness, double vision, very ill', next: 'sinus-danger', urgency: 'critical' },
            { label: 'Already on antibiotics and not better', description: 'Failed therapy', next: 'sinus-fail', urgency: 'urgent' },
            { label: 'Face pain or congestion, no danger sign', description: 'Bacterial or viral?', next: 'sinus-bacterial' },
        ],
        citation: [1, 2, 3, 7, 8],
        summary: 'Most sinusitis needs no scan; a forehead lump, eye signs or neurologic signs are a complication until proven otherwise.',
        safetyLevel: 'critical',
    },
    {
        id: 'sinus-danger',
        type: 'question',
        module: 1,
        title: 'Danger Signs: Which One?',
        body: `**ANY of these means a complication, not simple sinusitis.** Pick the one that fits; the most urgent comes first.

- **Host at risk:** diabetes or immune suppression with facial numbness, black or necrotic tissue, or eye signs [21]
- **Brain:** severe headache, vomiting, photophobia, neck stiffness, confusion, seizure, focal deficit [8][9]
- **Forehead:** boggy swelling of the forehead or scalp [7][8]
- **Cavernous sinus:** double vision, eye-movement palsy, ptosis, eye signs on both sides [11]
- **Eye:** proptosis, painful or limited eye movement, vision change, red swollen lid [5][23]

A normal temperature or normal head CT does not remove a danger sign. See the [Danger Sites](#/info/sinus-danger-map).`,
        options: [
            { label: 'Diabetes or immune suppression with numbness, black tissue or eye signs', description: 'Possible mucormycosis', next: 'sinus-host', urgency: 'critical' },
            { label: 'Brain signs', description: 'Headache, vomiting, confusion, seizure, deficit', next: 'sinus-brain', urgency: 'critical' },
            { label: 'Forehead swelling', description: 'Pott puffy tumor', next: 'sinus-pott', urgency: 'critical' },
            { label: 'Cavernous sinus signs', description: 'Double vision, ptosis, both eyes', next: 'sinus-cst', urgency: 'critical' },
            { label: 'Eye signs', description: 'Proptosis, painful eye movement, vision change', next: 'sinus-eye', urgency: 'critical' },
            { label: 'None of these', description: 'Back to bacterial or viral', next: 'sinus-bacterial' },
        ],
        citation: [5, 7, 8, 9, 11, 21, 23],
        summary: 'Five danger signs route to the complication branch; none of them is cleared by a normal temperature or CT.',
        safetyLevel: 'critical',
    },
    {
        id: 'sinus-host',
        type: 'result',
        module: 1,
        title: 'Possible Invasive Fungal Sinusitis',
        body: `**DO NOT treat as routine sinusitis.** Diabetes (often uncontrolled), leukemia or neutropenia, or steroid use, PLUS any of: **facial numbness, facial swelling, a necrotic or black turbinate or palate, eye signs, mental status change** [21].

**NOW:** open the [Mucormycosis consult](#/tree/mucormycosis/node/mucor-start). Mental status change at presentation predicted spread to the orbit and brain and death in one series [21].

Call ENT and infectious disease at once. If a complication of ordinary sinusitis is also possible, use the [Danger Sites](#/info/sinus-danger-map).`,
        recommendation: 'Leave this consult for the mucormycosis consult now; call ENT and infectious disease.',
        confidence: 'recommended',
        calculatorLinks: [{ id: 'mucormycosis', kind: 'tree', node: 'mucor-start', label: 'Mucormycosis consult' }],
        citation: [21],
        summary: 'Diabetes or immune suppression with numbness, necrosis or eye signs: mucormycosis consult now.',
        safetyLevel: 'critical',
    },
    {
        id: 'sinus-bacterial',
        type: 'question',
        module: 2,
        title: 'Is It Bacterial?',
        body: `**ABRS IS A CLINICAL DIAGNOSIS.** Any ONE of these [1][3]:
- **10 days or more** with no clear improvement
- **Severe onset:** fever **39 C (102.2 F) or higher** AND purulent discharge or facial pain for **3 or more days** at the start (IDSA says 3 to 4)
- **Double sickening:** getting better, then new fever, headache or more discharge
- Child: a **worsening course** also counts (AAP)

**No scan** to decide bacterial versus viral [1][2][3]. Use the [ABRS Check](#/calculator/sinus-abrs).

**Ketoacidosis, poorly controlled diabetes, neutropenia, transplant or long steroids:** do not use this pathway until ENT has looked or an MRI plan is made, even with no numbness. Open [Mucormycosis](#/tree/mucormycosis).`,
        options: [
            { label: 'Meets at least one criterion', description: 'Probably bacterial', next: 'sinus-ww' },
            { label: 'None of these', description: 'Under 10 days and improving: probably viral', next: 'sinus-viral' },
            { label: 'A danger sign appeared', description: 'Complication branch', next: 'sinus-danger', urgency: 'critical' },
        ],
        citation: [1, 2, 3],
        summary: 'Bacterial if 10 days without improvement, severe onset or double sickening; no imaging for this decision.',
    },
    {
        id: 'sinus-viral',
        type: 'result',
        module: 2,
        title: 'Viral: Symptom Relief, No Antibiotic',
        body: `**NO ANTIBIOTIC and NO IMAGING** for an illness that does not meet the bacterial criteria [1][2][3].

**RELIEF:** analgesics, saline irrigation, and an intranasal steroid are options [1][2]. **Decongestants and antihistamines:** little benefit; IDSA advises against them in bacterial sinusitis [1].

**Ketoacidosis, poorly controlled diabetes, neutropenia, transplant or long steroids:** do not use this pathway until ENT has looked or an MRI plan is made, even with no numbness. Open [Mucormycosis](#/tree/mucormycosis).

**RETURN SOON IF:** new fever or double sickening, no better by 10 days, or ANY danger sign: swelling of the forehead or eyelid, eye pain or double vision, severe headache, vomiting, confusion, neck stiffness [7][8].`,
        recommendation: 'Treat as viral; no antibiotic, no scan; give the danger-sign return precautions.',
        confidence: 'recommended',
        citation: [1, 2, 3, 7, 8],
        summary: 'Viral sinusitis: relief only, no antibiotic or imaging, clear return precautions.',
    },
    {
        id: 'sinus-ww',
        type: 'question',
        module: 3,
        title: 'Antibiotic or Watchful Waiting?',
        body: `**THE GUIDELINES DISAGREE.**
- **IDSA 2012:** start an antibiotic once ABRS is diagnosed, not watchful waiting (strong) [1]
- **AAO-HNS 2015 (adults):** either offer watchful waiting OR start an antibiotic for uncomplicated ABRS [2]
- **AAP 2013 (children):** treat severe onset or worsening course. Persistent illness only: treat OR observe 3 more days [3]

**Favor treating now** with severe onset, a worsening course, age under 2 or over 65, immune suppression, diabetes or no reliable follow-up.`,
        options: [
            { label: 'Give an antibiotic now', description: 'Choose the regimen', next: 'sinus-who' },
            { label: 'Watchful waiting', description: 'Reassess on a set day', next: 'sinus-wait' },
        ],
        citation: [1, 2, 3],
        summary: 'IDSA treats at diagnosis; AAO-HNS allows watchful waiting; AAP allows 3 days only for persistent, mild illness.',
    },
    {
        id: 'sinus-wait',
        type: 'result',
        module: 3,
        title: 'Watchful Waiting Plan',
        body: `**WHO:** adult with uncomplicated ABRS (AAO-HNS), or a child with persistent illness that is not severe and not worsening (AAP). **Not** for severe onset or a worsening course [2][3].

**WHEN TO REASSESS:** child, **72 hours**; adult, if worse at any time or **not improved by 7 days** [2][3].

**THEN:** worse or no better means start an antibiotic ([choose one](#/node/sinus-who)). Give relief measures and the danger-sign return precautions ([viral plan](#/node/sinus-viral)).`,
        recommendation: 'Watchful waiting with a fixed reassessment (child 72 hours; adult 7 days or sooner if worse), then an antibiotic if not improving.',
        confidence: 'recommended',
        citation: [2, 3],
        summary: 'Reassess child at 72 hours and adult at 7 days or sooner; start an antibiotic if worse.',
    },
    {
        id: 'sinus-who',
        type: 'question',
        module: 3,
        title: 'Which Antibiotic?',
        body: `**PICK THE PATIENT.** The [Antibiotics calculator](#/calculator/sinus-antibiotics) gives the milligrams for a weight.

- Amoxicillin-clavulanate is the first choice in both ages (IDSA: strong for children, weak for adults) [1]
- A macrolide or trimethoprim-sulfamethoxazole is **not** an empiric choice: about 30% pneumococcal resistance [1]`,
        options: [
            { label: 'Adult, no allergy', description: 'Oral', next: 'sinus-adult' },
            { label: 'Child, no allergy', description: 'Oral, by weight', next: 'sinus-child' },
            { label: 'Penicillin or beta-lactam allergy', description: 'Adult or child', next: 'sinus-allergy' },
            { label: 'Vomiting, toxic, or needs the hospital', description: 'IV regimen', next: 'sinus-severe', urgency: 'urgent' },
        ],
        citation: [1],
        summary: 'Amoxicillin-clavulanate first line; avoid macrolides and trimethoprim-sulfamethoxazole.',
    },
    {
        id: 'sinus-adult',
        type: 'result',
        module: 3,
        title: 'Adult: Oral Antibiotic',
        body: `**FIRST LINE:** [Amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/acute sinusitis) **875/125 mg PO twice a day** (or 500/125 mg three times a day) [1].

**HIGH DOSE 2000/125 mg twice a day** if penicillin-nonsusceptible pneumococcus is 10% or more locally, severe illness, age over 65, recent hospital stay or antibiotics, or immune suppression [1].

**DURATION:** IDSA 5 to 7 days; AAO-HNS 5 to 10 days [1][2].

**ALLERGY:** [doxycycline](#/drug/doxycycline/acute sinusitis) 100 mg twice a day, or [levofloxacin](#/drug/levofloxacin/acute sinusitis) 500 mg daily, or moxifloxacin 400 mg daily [1].

**ADD:** saline irrigation; intranasal steroid if allergic rhinitis [1]. **Not** a macrolide or trimethoprim-sulfamethoxazole.`,
        recommendation: 'Amoxicillin-clavulanate for 5 to 7 days; reassess at 3 to 5 days if not better.',
        confidence: 'recommended',
        treatment: {
            firstLine: { drug: 'Amoxicillin-clavulanate', dose: '875/125 mg (or 500/125 mg three times a day)', route: 'PO', frequency: 'Every 12 hours', duration: '5 to 7 days (IDSA)', notes: 'High dose 2000/125 mg every 12 hours for resistance risk, severe illness, age over 65, recent antibiotics or hospital, immune suppression.' },
            pcnAllergy: { drug: 'Doxycycline, or levofloxacin, or moxifloxacin', dose: 'Doxycycline 100 mg twice a day (or 200 mg daily); levofloxacin 500 mg daily; moxifloxacin 400 mg daily', route: 'PO', frequency: 'See dose', duration: '5 to 7 days (IDSA)' },
            monitoring: 'Reassess if worse in 48 to 72 hours or not improved after 3 to 5 days of treatment. Any danger sign: go to the complication branch.',
        },
        citation: [1, 2],
        summary: 'Amoxicillin-clavulanate 875/125 mg twice a day for 5 to 7 days; doxycycline or a respiratory fluoroquinolone for allergy.',
    },
    {
        id: 'sinus-child',
        type: 'result',
        module: 3,
        title: 'Child: Oral Antibiotic',
        body: `**FIRST LINE:** [Amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/acute sinusitis) **45 mg/kg/day** (as amoxicillin) **PO split twice a day**. High dose **90 mg/kg/day** for daycare, age under 2, recent antibiotics or hospital, or high resistance [1].

**40 kg or more:** adult dosing [22]. **Never above the adult dose** (amoxicillin 875 mg per dose standard, 2000 mg high dose). **DURATION:** IDSA 10 to 14 days [1]. Reassess at 72 hours [3].

**VOMITING:** one dose of [ceftriaxone](#/drug/ceftriaxone/acute sinusitis child) 50 mg/kg IV or IM, then oral therapy 24 hours later once vomiting stops [1].

**ALLERGY:** see [allergy regimens](#/node/sinus-allergy). Doxycycline is not for young children.`,
        recommendation: 'Amoxicillin-clavulanate 45 mg/kg/day divided twice a day (90 if high-dose triggers) for 10 to 14 days.',
        confidence: 'recommended',
        treatment: {
            firstLine: { drug: 'Amoxicillin-clavulanate', dose: '45 mg/kg/day as amoxicillin (high dose 90 mg/kg/day)', route: 'PO', frequency: 'Divided every 12 hours', duration: '10 to 14 days (IDSA)', notes: '40 kg or more: adult dosing (label).' },
            pcnAllergy: { drug: 'Levofloxacin (immediate reaction), or clindamycin plus cefixime or cefpodoxime (non-immediate)', dose: 'Levofloxacin 10 to 20 mg/kg/day; clindamycin 30 to 40 mg/kg/day in 3 doses plus cefixime 8 mg/kg/day or cefpodoxime 10 mg/kg/day in 2 doses', route: 'PO', frequency: 'See dose', duration: '10 to 14 days (IDSA)' },
            monitoring: 'Reassess at 72 hours. Worse, or any danger sign: go to the complication branch. Use the Antibiotics calculator for the weight-based milligrams.',
        },
        citation: [1, 3, 22],
        summary: 'Amoxicillin-clavulanate 45 mg/kg/day in 2 doses (90 if high risk), 10 to 14 days; reassess at 72 hours.',
    },
    {
        id: 'sinus-allergy',
        type: 'result',
        module: 3,
        title: 'Penicillin or Beta-lactam Allergy',
        body: `**ADULT:** [doxycycline](#/drug/doxycycline/acute sinusitis) 100 mg PO twice a day (or 200 mg daily), OR [levofloxacin](#/drug/levofloxacin/acute sinusitis) 500 mg daily, OR moxifloxacin 400 mg daily (strong, moderate) [1].

**CHILD, immediate (type I) reaction:** levofloxacin 10 to 20 mg/kg/day PO every 12 to 24 hours [1].
**CHILD, non-immediate reaction:** clindamycin 30 to 40 mg/kg/day PO in 3 doses PLUS cefixime 8 mg/kg/day or cefpodoxime 10 mg/kg/day PO in 2 doses [1].

**NEVER ABOVE THE ADULT DOSE:** levofloxacin 500 mg a day (250 mg per dose if split); clindamycin 450 mg, cefixime 200 mg, cefpodoxime 200 mg per dose.

**AVOID:** macrolides and trimethoprim-sulfamethoxazole (30% or more resistance); doxycycline under age 8 [1]. Milligrams for a weight: [Antibiotics calculator](#/calculator/sinus-antibiotics).`,
        recommendation: 'Adult: doxycycline or a respiratory fluoroquinolone. Child: levofloxacin, or clindamycin plus an oral cephalosporin if the reaction was not immediate.',
        confidence: 'recommended',
        treatment: {
            firstLine: { drug: 'Doxycycline (adult)', dose: '100 mg twice a day or 200 mg once a day', route: 'PO', frequency: 'Daily or twice a day', duration: '5 to 7 days (IDSA)' },
            pcnAllergy: { drug: 'Levofloxacin (adult or child with an immediate reaction)', dose: 'Adult 500 mg daily; child 10 to 20 mg/kg/day', route: 'PO', frequency: 'Every 12 to 24 hours (child)', duration: 'Adult 5 to 7 days; child 10 to 14 days (IDSA)' },
            monitoring: 'Reassess at 3 to 5 days. Fluoroquinolone and doxycycline cautions apply. Any danger sign: complication branch.',
        },
        citation: [1],
        summary: 'Adult doxycycline or fluoroquinolone; child levofloxacin or clindamycin plus cefixime or cefpodoxime; no macrolides.',
    },
    {
        id: 'sinus-severe',
        type: 'result',
        module: 3,
        title: 'Severe or Vomiting: IV Regimen',
        body: `**ADULT, IV (IDSA):** [ceftriaxone](#/drug/ceftriaxone/acute sinusitis) 1 to 2 g every 12 to 24 hours, OR cefotaxime 2 g every 4 to 6 hours, OR [ampicillin-sulbactam](#/drug/ampicillin-sulbactam/head and neck infection) 1.5 to 3 g every 6 hours [1].

**CHILD, IV (IDSA):** ceftriaxone 50 mg/kg/day every 12 hours (label: not above 2 g a day); cefotaxime 100 to 200 mg/kg/day every 6 hours; ampicillin-sulbactam 200 to 400 mg/kg/day every 6 hours [1][14].

**Never above the adult dose** (ceftriaxone 1 g per dose, cefotaxime 2 g, ampicillin-sulbactam 3 g, levofloxacin 500 mg a day).

**MRSA cover** only for a severely ill patient with suspected orbital or intracranial extension [1].

**LOOK FOR A COMPLICATION:** [danger signs](#/node/sinus-danger).`,
        recommendation: 'IV third-generation cephalosporin or ampicillin-sulbactam; look for a complication and consult ENT.',
        confidence: 'recommended',
        treatment: {
            firstLine: { drug: 'Ceftriaxone', dose: 'Adult 1 to 2 g; child 50 mg/kg/day (label: not above 2 g a day)', route: 'IV', frequency: 'Adult every 12 to 24 hours; child every 12 hours', duration: 'Per ENT and clinical response (IDSA gives no IV course length)' },
            alternative: { drug: 'Ampicillin-sulbactam', dose: 'Adult 1.5 to 3 g; child 200 to 400 mg/kg/day', route: 'IV', frequency: 'Every 6 hours', duration: 'Per ENT and clinical response' },
            pcnAllergy: { drug: 'Levofloxacin or moxifloxacin', dose: 'Adult levofloxacin 500 mg or moxifloxacin 400 mg daily; child levofloxacin 10 to 20 mg/kg/day', route: 'IV', frequency: 'Daily (child every 12 to 24 hours)', duration: 'Per ENT and clinical response' },
            monitoring: 'Reassess at 48 to 72 hours; renal function; any new danger sign sends the patient down the complication branch.',
        },
        citation: [1, 14],
        summary: 'IV ceftriaxone, cefotaxime or ampicillin-sulbactam; MRSA cover only with suspected orbital or intracranial extension.',
    },
    {
        id: 'sinus-fail',
        type: 'question',
        module: 3,
        title: 'Not Better on Antibiotics',
        body: `**Ketoacidosis, poorly controlled diabetes, neutropenia, transplant or long steroids and failing antibiotics:** treat as possible [mucormycosis](#/tree/mucormycosis) now, even with no numbness. ENT endoscopy and contrast MRI today.

**WHEN TO RECHECK:** worse within 48 to 72 hours, or not improved after 3 to 5 days of treatment (IDSA); child, 72 hours (AAP); adult, 7 days (AAO-HNS) [1][2][3].

**AT THE RECHECK:** confirm the diagnosis, think of another cause, and look for a complication: eye, forehead, brain, cavernous sinus [2].

**ASK FIRST:** any new danger sign?`,
        options: [
            { label: 'New danger sign', description: 'Complication branch', next: 'sinus-danger', urgency: 'critical' },
            { label: 'Failing, no danger sign', description: 'Next steps', next: 'sinus-failrx' },
        ],
        citation: [1, 2, 3],
        summary: 'Recheck at 48 to 72 hours to 7 days; confirm the diagnosis and look for a complication.',
    },
    {
        id: 'sinus-failrx',
        type: 'result',
        module: 3,
        title: 'Failing Therapy, No Danger Sign',
        body: `**Ketoacidosis, poorly controlled diabetes, neutropenia, transplant or long steroids and failing antibiotics:** treat as possible [mucormycosis](#/tree/mucormycosis) now, even with no numbness. ENT endoscopy and contrast MRI today.

**REFER:** IDSA says refer patients who worsen on extended therapy, who are seriously ill or immune compromised, or who have recurrent episodes [1]. Call ENT.

**IMAGE only if a complication is suspected:** contrast CT [3]. A scan does not choose the antibiotic.

**CHOOSE THE NEXT REGIMEN WITH ENT OR INFECTIOUS DISEASE.** Hospital-level IV options are in [Severe or vomiting](#/node/sinus-severe). If numbness or necrosis appears in a diabetic or immune-compromised patient, open [mucormycosis](#/tree/mucormycosis/node/mucor-start).`,
        recommendation: 'Refer to ENT, image only for a suspected complication, and choose the next regimen with ENT or infectious disease.',
        confidence: 'recommended',
        citation: [1, 3],
        summary: 'Refer; image only if a complication is suspected; choose the next regimen with ENT or ID.',
    },
    {
        id: 'sinus-eye',
        type: 'info',
        module: 4,
        title: 'Eye: Orbital Complication',
        body: `**MOST COMMON COMPLICATION:** orbital complications are 74 to 85% of complications of acute sinusitis [23].

**NOW:** contrast CT of the orbits and sinuses (IDSA, AAP) [1][3]. Open [Orbital Cellulitis](#/tree/orbital-cellulitis). Double vision or eye signs on both sides: think cavernous sinus ([Diplopia](#/tree/diplopia/node/diplopia-cavernous), [CST](#/node/sinus-cst)).

**Diabetes, ketoacidosis or immune suppression:** treat as possible [mucormycosis](#/tree/mucormycosis) at the same time. Look at the nose and palate and test cheek sensation now.

**TREATMENT (PEG):** IV amoxicillin-clavulanate or ampicillin-sulbactam, or ceftriaxone plus clindamycin, about 3 weeks [5].

**SURGERY MARKERS in children:** age over 9 with a large subperiosteal abscess, impaired vision, ophthalmoplegia, proptosis, hemodynamic compromise, or no improvement in 48 to 72 hours [20]. **Steroids:** one retrospective child series linked them to fewer surgeries; the role remains debated [18].`,
        next: 'sinus-imaging',
        citation: [1, 3, 5, 18, 20, 23],
        summary: 'Eye signs: contrast CT, IV antibiotics about 3 weeks, ophthalmology and ENT; open the orbital cellulitis consult.',
        safetyLevel: 'critical',
    },
    {
        id: 'sinus-pott',
        type: 'question',
        module: 4,
        title: 'Forehead Swelling: Pott Puffy Tumor',
        body: `**BOGGY FOREHEAD OR SCALP SWELLING + headache or fever = Pott puffy tumor until proven otherwise.** It is frontal bone infection with a pus collection under the periosteum, mostly in teenagers, also adults [7][8].

**INTRACRANIAL SPREAD IS COMMON:** 71% of children and 30 to 38% of adults [7][8][9]. The lump may follow sinus symptoms by 1 to 2 weeks [8].

**TONIGHT:** contrast imaging, IV antibiotics, ENT and neurosurgery. **Drainage is the cornerstone; antibiotics alone fail** [8].

Look for **brain signs**: confusion, seizure, vomiting, photophobia, focal deficit, neck stiffness.

**Very ill, or meningitis or cavernous sinus thrombosis possible: cultures and [IV antibiotics](#/node/sinus-ivabx) before the scan.**`,
        options: [
            { label: 'Brain signs present', description: 'Confusion, seizure, vomiting, deficit, neck stiffness', next: 'sinus-brain', urgency: 'critical' },
            { label: 'Eye signs present', description: 'Proptosis, vision change, palsy', next: 'sinus-eye', urgency: 'critical' },
            { label: 'No brain or eye signs yet', description: 'Still image and treat tonight', next: 'sinus-imaging', urgency: 'urgent' },
        ],
        citation: [7, 8, 9],
        summary: 'Boggy forehead lump with headache or fever: contrast imaging, IV antibiotics, ENT and neurosurgery tonight.',
        safetyLevel: 'critical',
    },
    {
        id: 'sinus-brain',
        type: 'info',
        module: 4,
        title: 'Brain: Epidural, Subdural, Abscess',
        body: `**Very ill, or meningitis or cavernous sinus thrombosis possible: cultures and [IV antibiotics](#/node/sinus-ivabx) before the scan.**

**SIGNS:** vomiting, photophobia, altered mental status, seizure, focal deficit, meningeal signs [8][9]. A frontal abscess can be silent: an older review quoted by Sideris found 78% without focal neurologic findings [9].

**WHAT IT IS:** epidural abscess is the most common (adults 55%, children 43%), then subdural empyema; also sagittal sinus thrombosis, brain abscess, meningitis [7][9].

**ESCMID (brain abscess):** MRI to diagnose (strong); aspiration or excision whenever feasible; third-generation cephalosporin PLUS metronidazole; 6 to 8 weeks [4]. Antibiotics may wait for aspiration only without severe disease and with surgery inside about 24 hours [4]. Empyema is an extension of that scope; antibiotics are no substitute for drainage [10].

**SEVERE IMMUNE SUPPRESSION:** ESCMID adds trimethoprim-sulfamethoxazole and voriconazole; voriconazole does not cover Mucorales, so call infectious disease [4].

**MRSA risk or very ill:** add [vancomycin](#/drug/vancomycin/meningitic adult); doses on the [IV antibiotics](#/node/sinus-ivabx) card.`,
        next: 'sinus-imaging',
        citation: [4, 7, 8, 9, 10],
        summary: 'Intracranial spread: MRI, drainage, third-generation cephalosporin plus metronidazole; antibiotics alone are not enough.',
        safetyLevel: 'critical',
    },
    {
        id: 'sinus-cst',
        type: 'info',
        module: 4,
        title: 'Cavernous Sinus Thrombosis',
        body: `**SUSPECT** with double vision, ptosis, eye-movement palsy or proptosis, especially if it crosses to the other eye [24]. Open [Diplopia: cavernous sinus](#/tree/diplopia/node/diplopia-cavernous), [Orbital cellulitis: CST](#/tree/orbital-cellulitis/node/orbital-cst) and [CVST](#/tree/cvst).

**IMAGING:** a 12-patient series prefers contrast MRI; another group prefers contrast CT; no sensitivity data [11]. See [Imaging](#/info/sinus-imaging-info).

**ANTIBIOTICS:** cephalosporin or penicillin plus metronidazole; an antifungal for immune suppression or poorly controlled diabetes [11][13].

**ANTICOAGULATION:** observational data only: mortality 3.3% with versus 18% without, no randomized trial [12]. Decide with neurology; withheld in one series for meningitis or high septic embolism risk [11][13].

**Very ill, or meningitis or cavernous sinus thrombosis possible: cultures and [IV antibiotics](#/node/sinus-ivabx) before the scan.**

**MRSA risk or very ill:** add [vancomycin](#/drug/vancomycin/meningitic adult); doses on the [IV antibiotics](#/node/sinus-ivabx) card.`,
        next: 'sinus-imaging',
        citation: [11, 12, 13, 24],
        summary: 'Cavernous sinus thrombosis: contrast MRI or CT, IV antibiotics, anticoagulation decided with neurology on observational evidence.',
        safetyLevel: 'critical',
    },
    {
        id: 'sinus-imaging',
        type: 'question',
        module: 4,
        title: 'Which Scan?',
        body: `**CONTRAST CT** (axial and coronal): fast, and the IDSA and AAP choice for a suspected complication [1][3].

**MRI WITH CONTRAST:** better soft tissue; ACR 2021 says it better identifies intracranial and orbital complications, and ESCMID recommends MRI to diagnose brain abscess (strong) [4][6].

**A NORMAL EARLY CT DOES NOT CLOSE THE QUESTION:** in subdural empyema the early CT may be normal; repeat the CT or get MRI as the picture dictates [10].

Cavernous sinus: the sources split between MRI and CT [11]. Full table: [Imaging](#/info/sinus-imaging-info).`,
        options: [
            { label: 'Contrast CT now', description: 'Unstable, or MRI not fast', next: 'sinus-ivabx', urgency: 'urgent' },
            { label: 'MRI or MRV with contrast', description: 'Stable, brain or venous sinus suspected', next: 'sinus-ivabx', urgency: 'urgent' },
            { label: 'CT normal but still looks intracranial', description: 'Repeat CT or MRI', next: 'sinus-ivabx', urgency: 'urgent' },
        ],
        citation: [1, 3, 4, 6, 10, 11],
        summary: 'Contrast CT is fast and the guideline pick; MRI is better for intracranial disease; a normal early CT does not exclude it.',
    },
    {
        id: 'sinus-ivabx',
        type: 'info',
        module: 4,
        title: 'IV Antibiotics: Intracranial or Pott',
        body: `**START NOW if the patient is sick.** Do not wait for the surgeon.

**GIVE BOTH:** [ceftriaxone](#/drug/ceftriaxone/intracranial sinusitis), adult **2 g every 12 hours** (meningitis dose) [25], or [cefotaxime](#/drug/cefotaxime/intracranial sinusitis), PLUS [metronidazole](#/drug/metronidazole/intracranial sinusitis) (ESCMID, strong) [4]. Weight-based: [Antibiotics calculator](#/calculator/sinus-antibiotics).

**Very ill, meningitis signs, cavernous sinus thrombosis or MRSA risk: add [vancomycin](#/drug/vancomycin/meningitic adult).** Adult 15 to 20 mg/kg IV every 8 to 12 hours (single dose not above 3,000 mg; above 4,500 mg a day agree with pharmacy first); [child](#/drug/vancomycin/meningitic pediatric) 15 mg/kg every 6 hours, not above 900 mg per dose. Adjust for kidney function.

**Penicillin allergy only:** ceftriaxone is usually acceptable because the side chain differs. **Severe cephalosporin reaction:** [meropenem](#/drug/meropenem/bacterial meningitis) 2 g IV every 8 hours (adult; [child 3 months or older](#/drug/meropenem/intracranial sinusitis child) 40 mg/kg, not above 2 g) [26] plus vancomycin, with infectious disease on the phone. Do not delay the first dose.

**Child metronidazole:** the label has no pediatric brain-infection dose. The Orbital Cellulitis consult uses 30 mg/kg/day IV divided every 6 to 8 hours, not above the adult dose. Confirm with pharmacy or infectious disease, but do not delay the first dose. [Linezolid](#/drug/linezolid/intracranial sinusitis) (PEG, MRSA) [5]: no brain-infection label dose, **dose with pharmacy or infectious disease**.

**DURATION:** 30 to 60 days (PEG); frontal osteomyelitis about 6 weeks; brain abscess 6 to 8 weeks (ESCMID) [4][5]. Doses: FDA labels [14][15][16][17], [table](#/info/sinus-label-doses).`,
        next: 'sinus-call',
        treatment: {
            firstLine: { drug: 'Ceftriaxone (or cefotaxime) PLUS metronidazole', dose: 'Adult ceftriaxone 2 g every 12 hours (meningitis dose); adult cefotaxime label 2 g every 4 hours for life-threatening infection (12 g a day maximum); metronidazole adult 15 mg/kg load then 7.5 mg/kg. Child ceftriaxone 100 mg/kg/day (not above 4 g a day); child metronidazole 30 mg/kg/day divided every 6 to 8 hours (Orbital Cellulitis consult), not above the adult dose, confirm with pharmacy or infectious disease', route: 'IV', frequency: 'Ceftriaxone every 12 hours; cefotaxime every 4 hours; metronidazole every 6 hours (adult; child per pharmacy)', duration: '30 to 60 days (PEG); about 6 weeks for frontal osteomyelitis', notes: 'Meningitis dosing applied to empyema, abscess and Pott puffy tumor. Confirm with infectious disease.' },
            alternative: { drug: 'Add linezolid for MRSA (PEG)', dose: 'No CNS dose on the label: dose with pharmacy or infectious disease', route: 'IV', frequency: 'Per pharmacy or infectious disease', duration: 'Per pharmacy or infectious disease' },
            pcnAllergy: { drug: 'Penicillin allergy only: ceftriaxone is usually acceptable (side chain differs). Severe cephalosporin reaction: meropenem plus vancomycin', dose: 'Meropenem 2 g (adult), 40 mg/kg not above 2 g (child 3 months or older); vancomycin adult 15 to 20 mg/kg, child 15 mg/kg (child not above 900 mg per dose)', route: 'IV', frequency: 'Meropenem every 8 hours; vancomycin adult every 8 to 12 hours, child every 6 hours', duration: 'Per infectious disease', notes: 'Infectious disease on the phone. Do not delay the first dose. Adjust vancomycin for kidney function with pharmacy.' },
            monitoring: 'Neuro checks, cultures from drainage, renal function, repeat imaging as the picture changes. Worse 48 hours after IV antibiotics means drainage now.',
        },
        citation: [1, 4, 5, 14, 15, 16, 17, 25, 26],
        summary: 'Third-generation cephalosporin plus metronidazole (ESCMID), PEG adds linezolid; label doses; drainage is part of treatment.',
        safetyLevel: 'critical',
    },
    {
        id: 'sinus-call',
        type: 'info',
        module: 5,
        title: 'Who to Call',
        body: `**TONIGHT:**
- **ENT:** sinus and frontal bone drainage (endoscopic surgery has largely replaced the bone flap) [7][8]
- **Neurosurgery:** any epidural, subdural or brain collection, or neurologic signs [7][8][10]
- **Ophthalmology:** eye signs, vision change, orbital collection [5]
- **Infectious disease:** regimen, duration (weeks), culture plan [7][8]
- **Neurology:** cavernous sinus or venous thrombosis, anticoagulation [12][13]

Reviews call joint ENT and neurosurgical care essential; joint drainage was linked to faster recovery [7]. Tell them: the scan result, neuro exam, antibiotics given, and the time.`,
        next: 'sinus-lp',
        citation: [5, 7, 8, 10, 12, 13],
        summary: 'ENT, neurosurgery, ophthalmology, infectious disease and neurology as the findings dictate.',
    },
    {
        id: 'sinus-lp',
        type: 'question',
        module: 4,
        title: 'LP, Steroids, Anticoagulation, Seizures',
        body: `**LUMBAR PUNCTURE:** image first. Described as hazardous with intracranial suppuration or mass effect, with herniation after LP reported (case reports, weak) [10]. One 7-child series did 4 LPs without harm [19]. No graded recommendation either way.

**STEROIDS:** ESCMID: glucocorticoid for severe symptoms from perifocal edema or impending herniation (strong, low) [4]. No source for Pott tumor, empyema or CST. Children's orbital data are retrospective [18].

**ANTICOAGULATION (CST):** observational only, no randomized trial [12][13]. Decide with neurology.

**SEIZURE PROPHYLAXIS:** ESCMID does not recommend it for brain abscess (conditional, very low) [4]; one pediatric review recommends it for all intracranial sinus complications (opinion) [7]. Treat a seizure; the sources disagree on prophylaxis.`,
        options: [
            { label: 'Intracranial collection, abscess, empyema or CST', description: 'ICU or neurosurgical center', next: 'sinus-dispo-neuro', urgency: 'critical' },
            { label: 'Pott tumor or orbital, nothing intracranial on imaging', description: 'Admit for IV and drainage', next: 'sinus-dispo-admit', urgency: 'urgent' },
        ],
        citation: [4, 7, 10, 12, 13, 18, 19],
        summary: 'Image before LP; steroids only for edema or herniation (ESCMID); anticoagulation and seizure prophylaxis are weakly supported.',
    },
    {
        id: 'sinus-dispo-neuro',
        type: 'result',
        module: 5,
        title: 'Disposition: Intracranial Complication',
        body: `**ADMIT to a monitored or ICU bed at a center with neurosurgery and ENT.** Transfer now if neurosurgery is not available; send images and give the first antibiotic dose before transfer.

**EXPECT:** drainage, IV antibiotics for weeks, repeat imaging [4][5][7]. Hospital stay in adults averaged 23 days [8]. Mortality was 1.6% in the adult review [8].

Keep neuro checks frequent; any decline is a reason to rescan.`,
        recommendation: 'Admit to ICU or monitored bed with neurosurgery and ENT; transfer if not available.',
        confidence: 'recommended',
        citation: [4, 5, 7, 8],
        summary: 'Admit to a center with neurosurgery and ENT; transfer if absent.',
        safetyLevel: 'critical',
    },
    {
        id: 'sinus-dispo-admit',
        type: 'result',
        module: 5,
        title: 'Disposition: Pott Tumor or Orbital, No Intracranial Finding',
        body: `**ADMIT** for IV antibiotics and drainage by ENT. Pott puffy tumor needed surgery in 87% of adults, with about 2 months of antibiotics on average (mean 61 days) [8].

**EXPECT:** surveillance CT or MRI after treatment; adults stayed 23 days on average [7][8].

**Orbital disease:** ophthalmology, with vision and pupils rechecked on a schedule.

Re-examine for brain or eye signs at each check: intracranial spread is common and can follow the first scan [7][8][10].`,
        recommendation: 'Admit for IV antibiotics and ENT drainage with repeat neurologic exams and surveillance imaging.',
        confidence: 'recommended',
        citation: [7, 8, 10],
        summary: 'Admit for IV antibiotics, ENT drainage and surveillance imaging.',
    },
];
export const SINUSITIS_COMPLICATIONS_MODULE_LABELS = [
    'Danger First',
    'Is It Bacterial',
    'Treat',
    'Complications',
    'Disposition',
];
export const SINUSITIS_COMPLICATIONS_CITATIONS = [
    { num: 1, text: 'Chow AW, Benninger MS, Brook I, et al. IDSA clinical practice guideline for acute bacterial rhinosinusitis in children and adults. Clin Infect Dis. 2012;54(8):e72-e112. doi:10.1093/cid/cir1043. PMID 22438350.' },
    { num: 2, text: 'Rosenfeld RM, Piccirillo JF, Chandrasekhar SS, et al. Clinical practice guideline (update): adult sinusitis. Otolaryngol Head Neck Surg. 2015;152(2 Suppl):S1-S39. doi:10.1177/0194599815572097. PMID 25832968. Abstract read.' },
    { num: 3, text: 'Wald ER, Applegate KE, Bordley C, et al. Clinical practice guideline for the diagnosis and management of acute bacterial sinusitis in children aged 1 to 18 years. Pediatrics. 2013;132(1):e262-e280. doi:10.1542/peds.2013-1071. PMID 23796742. Abstract read.' },
    { num: 4, text: 'Bodilsen J, D\'Alessandris QG, Humphreys H, et al. ESCMID guideline on diagnosis and treatment of brain abscess in children and adults. Clin Microbiol Infect. 2024;30(1):66-89. doi:10.1016/j.cmi.2023.08.016. PMID 37648062. Abstract read.' },
    { num: 5, text: 'Olzowy B, Al-Nawas B, Havel M, Karbach J, Muller R. Calculated parenteral initial treatment of bacterial infections: infections in the ear, nose, throat and mouth and jaw area. GMS Infect Dis. 2020;8:Doc14. doi:10.3205/id000058. PMC7186809.' },
    { num: 6, text: 'Hagiwara M, Policeni B, Juliano AF, et al. ACR Appropriateness Criteria Sinonasal Disease: 2021 update. J Am Coll Radiol. 2022;19(5S):S175-S193. doi:10.1016/j.jacr.2022.02.011. PMID 35550800. Abstract read.' },
    { num: 7, text: 'Daloiso A, Mondello T, Boaria F, et al. Pott\'s puffy tumor in young age: a systematic review and our experience. J Clin Med. 2024;13(21):6428. doi:10.3390/jcm13216428. PMC11546441.' },
    { num: 8, text: 'Kokot K, Fercho JM, Duszynski K, et al. Pott\'s puffy tumor in the adult population: systematic review and meta-analysis of case reports. J Clin Med. 2025;14(12):4062. doi:10.3390/jcm14124062. PMC12194702.' },
    { num: 9, text: 'Sideris G, Davoutis E, Panagoulis E, et al. A systematic review of intracranial complications in adults with Pott puffy tumor over four decades. Brain Sci. 2023;13(4):587. doi:10.3390/brainsci13040587. PMC10137007.' },
    { num: 10, text: 'Martines F, Salvago P, Ferrara S, et al. Parietal subdural empyema as complication of acute odontogenic sinusitis: a case report. J Med Case Rep. 2014;8:282. doi:10.1186/1752-1947-8-282. PMC4145834. Case report; lumbar puncture statements are second-hand.' },
    { num: 11, text: 'van der Poel NA, Mourits MP, de Win MML, Coutinho JM, Dikkers FG. Prognosis of septic cavernous sinus thrombosis remarkably improved: a case series of 12 patients and literature review. Eur Arch Otorhinolaryngol. 2018;275:2387-2395. doi:10.1007/s00405-018-5062-9. PMC6096574.' },
    { num: 12, text: 'Akarapas C, Wiwatkunupakarn N, Sithirungson S, Chaiyasate S. Anticoagulation for cavernous sinus thrombosis: a systematic review and individual patient data meta-analysis. Eur Arch Otorhinolaryngol. 2025. doi:10.1007/s00405-024-08992-4. PMID 39312001. Abstract read.' },
    { num: 13, text: 'Franco-Moreno A, Bustamante-Fermosel A, Torres-Macho J, Comeche-Fernandez B. Therapeutic management of septic venous thrombosis: a narrative review. Infect Dis Rep. 2026;18(2):31. doi:10.3390/idr18020031. PMC13116947. Narrative review, not a guideline.' },
    { num: 14, text: 'Ceftriaxone for injection, Hospira. FDA label (openFDA), DailyMed set id 03283208-8616-4117-9d2b-aa8046017a4f, effective 2026-01-19. https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=03283208-8616-4117-9d2b-aa8046017a4f' },
    { num: 15, text: 'CLAFORAN (cefotaxime), SteriMax. FDA label (openFDA), DailyMed set id 434fb630-c8d6-4583-b3ee-8e4ba6552c3d, effective 2026-08-14. https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=434fb630-c8d6-4583-b3ee-8e4ba6552c3d' },
    { num: 16, text: 'Metronidazole injection, Hospira. FDA label (openFDA), DailyMed set id 49360d6f-c8b3-420e-af75-154cf7b05255, effective 2026-11-02. https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=49360d6f-c8b3-420e-af75-154cf7b05255' },
    { num: 17, text: 'ZYVOX (linezolid), Pharmacia and Upjohn. FDA label (openFDA), DailyMed set id 3e5e9975-6f36-42e4-ab46-0e75dda83592, effective 2026-11-25. https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=3e5e9975-6f36-42e4-ab46-0e75dda83592' },
    { num: 18, text: 'Wei K, Buzi A, Phung C, Yu Y, Rizzi MD, Binenbaum G. Safety and efficacy of systemic corticosteroids in children with orbital complications of acute sinusitis. Otolaryngol Head Neck Surg. 2026. doi:10.1002/ohn.70091. PMID 41582702. Single-centre retrospective; abstract read.' },
    { num: 19, text: 'Ong YK, Tan HKK. Suppurative intracranial complications of sinusitis in children. Int J Pediatr Otorhinolaryngol. 2002. doi:10.1016/s0165-5876(02)00209-4. PMID 12363422. Abstract read.' },
    { num: 20, text: 'Cantone E, Piro E, De Corso E, et al. Clinical markers of need for surgery in orbital complication of acute rhinosinusitis in children: overview and systematic review. J Pers Med. 2022;12(9):1527. doi:10.3390/jpm12091527. PMC9504785.' },
    { num: 21, text: 'Deutsch PG, Whittaker J, Prasad S. Invasive and non-invasive fungal rhinosinusitis: a review and update of the evidence. Medicina. 2019;55(7):319. doi:10.3390/medicina55070319. PMC6681352. Mental status change and spread: Huang YF et al. 2021, doi:10.1155/2021/9987871.' },
    { num: 22, text: 'Amoxicillin and clavulanate potassium tablet, film coated. FDA label (DailyMed), set id c8030539-314f-437d-abe7-415d6e58add7. https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=c8030539-314f-437d-abe7-415d6e58add7' },
    { num: 23, text: 'Wong SJ, Levi J. Management of pediatric orbital cellulitis: a systematic review. Int J Pediatr Otorhinolaryngol. 2018. doi:10.1016/j.ijporl.2018.05.006. PMID 29859573. Abstract read.' },
    { num: 24, text: 'Mekhitarian Neto L, Pignatari S, Mitsuda S, Fava AS, Stamm A. Acute sinusitis in children: a retrospective study of orbital complications. Braz J Otorhinolaryngol. 2007. doi:10.1016/s1808-8694(15)31126-5. PMID 17505603. PMC9443602. Chandler group V (cavernous sinus thrombosis) can cross to the other side and be bilateral.' },
    { num: 25, text: 'Raemy S, Casanova C, Baldan R, et al. Penicillin-susceptible Streptococcus pneumoniae meningitis in adults: does the ceftriaxone dosing matter? Antibiotics (Basel). 2023;12(5):878. doi:10.3390/antibiotics12050878. PMC10215215. States the recommended empiric adult meningitis dose, 2 g every 12 hours.' },
    { num: 26, text: 'Meropenem for injection, Sandoz. FDA label (openFDA), DailyMed set id 0d37e43b-ff8d-495d-b9af-4fd5fce53d56, effective 2025-11-14. https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=0d37e43b-ff8d-495d-b9af-4fd5fce53d56' },
];
export const SINUSITIS_COMPLICATIONS_NODE_COUNT = SINUSITIS_COMPLICATIONS_NODES.length;
