// myMedKitt: Pituitary Emergencies (Endocrine). First look -> Apoplexy -> Hypopituitary crisis -> Hypophysitis -> AVP deficiency -> After pituitary surgery -> Mass effect, prolactinoma and disposition
// Evidence is limited to the sources in PITUITARY_EMERGENCIES_CITATIONS. Secondary reviews, a single cohort and narrative reviews are labeled in their citation text and in the node.
// Two hydrocortisone regimens are printed, each labeled by indication: apoplexy (SfE 2016, [1]) and adrenal crisis (Arlt 2016 [2], Simpson 2020 [3]). They are not merged. Where Arlt and Simpson differ both are shown.
// Left out for lack of a verified source (no number printed): Pituitary Apoplexy Score points and cutoffs, pediatric hydrocortisone, Endocrine Society hypopituitarism doses (Fleseriu 2016),
// the hyponatremia hypertonic saline bolus, Sheehan acute hypotension/hyponatremia/hypoglycemia, apoplexy monitoring cadence and ICU-versus-ward criteria, CSF leak and meningitis incidence after surgery,
// post-operative steroid cover, high-dose steroid for checkpoint-inhibitor hypophysitis, IgG4 hypophysitis regimens, urine and serum osmolality cut-offs for new polyuria.
// Existing consults are linked, not rebuilt: adrenal-insufficiency, sodium, hypertonic-saline-protocol, thyroid, oncological-emergencies, optic-neuropathy-hub, diplopia, sah, meningitis, hypoglycemia.
export const PITUITARY_EMERGENCIES_CRITICAL_ACTIONS = [
    { text: 'Suspected adrenal crisis or apoplexy with instability, low GCS or visual loss: give hydrocortisone now; do not wait for the cortisol result', nodeId: 'pit-unstable' },
    { text: 'A normal CT does not exclude apoplexy: MRI is the investigation of choice', nodeId: 'pit-ap-workup' },
    { text: 'Never start levothyroxine before cortisol deficiency is excluded or treated: steroids first', nodeId: 'pit-hc-thyroid' },
    { text: 'Visual loss or falling consciousness in apoplexy: bedside acuity and fields, then urgent neurosurgical referral', nodeId: 'pit-ap-eyes' },
    { text: 'Known AVP deficiency: never omit or delay desmopressin, and keep water within reach', nodeId: 'pit-avp-known' },
    { text: 'Headache, nausea or seizure after pituitary surgery: check the sodium, delayed hyponatremia is common', nodeId: 'pit-po-hypona' },
];
export const PITUITARY_EMERGENCIES_NODES = [
    // ------------------------------------------------------------------ Module 1: First look
    {
        id: 'pit-start',
        type: 'question',
        module: 1,
        title: 'Pituitary Emergencies',
        body: `[Pituitary Emergencies Steps Summary](#/info/pit-summary)

**ALSO SEARCHED AS:** pituitary apoplexy, hypopituitarism, panhypopituitarism, secondary adrenal insufficiency, central hypothyroidism, hypophysitis, checkpoint inhibitor hypophysitis, diabetes insipidus, AVP deficiency, Sheehan syndrome, prolactinoma, after transsphenoidal surgery, delayed hyponatremia.

**FIRST QUESTION:** is the patient unstable (shock, hypoglycemia, low sodium, coma), or is there a sudden severe headache with visual loss or an eye movement palsy?

**ABOUT 80% OF APOPLEXY PATIENTS HAVE NO KNOWN PITUITARY HISTORY** [1]. Do not wait for the history.

**TOOLS:** [Apoplexy check](#/calculator/pit-apoplexy-check), [Steroid card](#/info/pit-steroid-card), [Pituitary panel](#/info/pit-labs), [AVP-D safety](#/info/pit-avpd-safety), [Post-op timeline](#/info/pit-postop-timeline), [Mimics](#/info/pit-mimics), [Eye exam](#/info/pit-eye-exam).`,
        options: [
            { label: 'Unstable: shock, hypoglycemia, low sodium or coma', description: 'Steroids and glucose first', next: 'pit-unstable', urgency: 'critical' },
            { label: 'Sudden severe headache with visual loss or eye palsy', description: 'Pituitary apoplexy until excluded', next: 'pit-ap-entry', urgency: 'critical' },
            { label: 'Stable: pick the pituitary problem', description: 'Known or suspected pituitary disease', next: 'pit-picker' },
        ],
        citation: [1],
        summary: 'Unstable or sudden headache with visual loss goes first; otherwise pick the pituitary problem.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'pit-apoplexy-check', label: 'Apoplexy check' }],
    },
    {
        id: 'pit-unstable',
        type: 'info',
        module: 1,
        title: 'Unstable With Possible Pituitary Disease',
        body: `**DRAW, THEN TREAT. DO NOT WAIT FOR RESULTS.** If it costs no delay, send a random cortisol and the rest of the [pituitary panel](#/info/pit-labs) before the first dose [1]. In a patient on checkpoint-inhibitor therapy who is severely unwell, assume acute cortisol deficiency until proven otherwise and treat with glucocorticoids until the cortisol result is back [6].

**HYDROCORTISONE NOW. TWO REGIMENS, PICK BY INDICATION (they are not the same):**
- Headache with visual loss, eye palsy, or low consciousness (suspected apoplexy): [apoplexy regimen](#/node/pit-ap-steroids) [1]
- Shock, vomiting, hypotension in known hypopituitarism or adrenal insufficiency: [adrenal crisis regimen](#/node/pit-hc-steroid) [2][3]
- First doses. Apoplexy [1]: 100 to 200 mg IV bolus (or 100 mg IM). Adrenal crisis [2][3]: 100 mg IV or IM.
- [Steroid card](#/info/pit-steroid-card) · Drug page: [Hydrocortisone](#/drug/hydrocortisone/adrenal crisis adult)

**GLUCOSE:** check it now. Low glucose: [Dextrose](#/drug/dextrose/hypoglycemia adult) and the [Hypoglycemia consult](#/tree/hypoglycemia).

**FLUIDS:** isotonic saline. Volumes differ by source and are shown on the adrenal crisis page [2][3].

**CHILD:** use [Adrenal Insufficiency](#/tree/adrenal-insufficiency) for pediatric steroid dosing.

**LOW SODIUM WITH SEIZURE OR COMA:** [Sodium](#/tree/sodium) and [Hypertonic Saline Protocol](#/tree/hypertonic-saline-protocol).`,
        citation: [1, 2, 3, 6],
        next: 'pit-picker',
        summary: 'Send cortisol and panel if no delay, give hydrocortisone by indication, check glucose, fluids.',
        safetyLevel: 'critical',
    },
    {
        id: 'pit-picker',
        type: 'question',
        module: 1,
        title: 'Which Pituitary Problem?',
        body: `Pick the closest fit. Each path ends in a disposition.

Steroids are given before thyroid hormone in every path [6][8].`,
        options: [
            { label: 'Sudden headache, visual loss or eye palsy', description: 'Pituitary apoplexy', next: 'pit-ap-entry', urgency: 'critical' },
            { label: 'Hypotension, vomiting, hypoglycemia or low sodium in known pituitary disease', description: 'Hypopituitary crisis', next: 'pit-hc-entry', urgency: 'critical' },
            { label: 'Headache or fatigue on checkpoint inhibitors, or suspected hypophysitis', description: 'Hypophysitis', next: 'pit-hy-entry', urgency: 'urgent' },
            { label: 'Polyuria, known diabetes insipidus, or desmopressin issue', description: 'AVP deficiency', next: 'pit-avp-entry', urgency: 'urgent' },
            { label: 'Recent pituitary surgery', description: 'Sodium, CSF leak, vision', next: 'pit-po-entry', urgency: 'urgent' },
            { label: 'Visual change, prolactinoma or an incidental pituitary mass', description: 'Mass effect and outpatient pathway', next: 'pit-me-entry' },
        ],
        citation: [6, 8],
        summary: 'Pick apoplexy, hypopituitary crisis, hypophysitis, AVP deficiency, post-op or mass effect.',
    },
    // ------------------------------------------------------------------ Module 2: Pituitary apoplexy
    {
        id: 'pit-ap-entry',
        type: 'info',
        module: 2,
        title: 'Apoplexy: Presentation and Triggers',
        body: `**PRESENTATION [1]:**
- Acute severe headache is the most common and earliest manifestation, often with nausea and vomiting
- Reduced visual acuity and field defects, most commonly bitemporal hemianopia, from chiasm compression
- Ocular palsy, most commonly third nerve, from cavernous sinus involvement
- About 80% have no previous pituitary history, so the diagnosis is often delayed

**HORMONAL:** acute ACTH (corticotroph) deficiency is the most urgent disturbance, reported in up to about 70% (a 2026 secondary review) [13].

**TRIGGERS [1]:** hypertension, major surgery especially coronary artery bypass grafting, dynamic pituitary testing, anticoagulation, coagulopathy, pregnancy, head trauma. A trigger is found in up to about 40% [13]. Anticoagulant causation is uncertain [13].

**MIMICS:** [subarachnoid hemorrhage](#/tree/sah) and [meningitis](#/tree/meningitis) must be excluded [1]. Full list: [Mimics table](#/info/pit-mimics).

**BEDSIDE:** acuity, fields, eye movements now: [Eye exam](#/info/pit-eye-exam).`,
        images: [
            {
                src: 'images/pituitary-emergencies/apoplexy-mri-ct.jpg',
                alt: 'Six-panel head imaging of a pituitary infarction with hemorrhage: T2 axial, T1 post-contrast axial and sagittal, T1 sagittal, FLAIR sagittal and a native CT sagittal reformat, each labeled with its sequence',
                caption: 'Pituitary infarction with hemorrhage and a fluid level in a cystic sellar lesion: T2, T1 post-contrast, T1, FLAIR and native CT (linear motion artifact at the pituitary). Image: Hellerhoff, CC BY-SA 4.0, via Wikimedia Commons (resized).',
            },
        ],
        citation: [1, 13],
        next: 'pit-ap-workup',
        summary: 'Sudden severe headache, vision loss, third nerve palsy; 80% have no known pituitary disease.',
        safetyLevel: 'critical',
    },
    {
        id: 'pit-ap-workup',
        type: 'info',
        module: 2,
        title: 'Apoplexy: Imaging and Bloods',
        body: `**IMAGING [1]:**
- CT brain (with or without LP) to exclude SAH and meningitis if not already done
- MRI is the investigation of choice and confirmed the diagnosis in over 90%
- Pituitary CT only if MRI is contraindicated or not possible
- CT is often the first scan and may show a sellar lesion or hemorrhage, but MRI is more sensitive [13]. **A normal CT does not exclude apoplexy.**

**URGENT BLOODS [1]:** urea and electrolytes, full blood count, renal and liver function, clotting profile.

**ENDOCRINE BLOODS, for later analysis, do not delay steroids [1]:** random cortisol, TSH, free T4, prolactin, IGF1, LH, FSH, testosterone (men), estradiol (women). See [Pituitary panel](#/info/pit-labs).

**FLUIDS AND ELECTROLYTES:** careful assessment of balance [1]. Sodium problems: [Sodium](#/tree/sodium).`,
        citation: [1, 13],
        next: 'pit-ap-steroids',
        summary: 'MRI is the test; CT may be normal; send urgent and endocrine bloods; do not delay steroids.',
        safetyLevel: 'critical',
    },
    {
        id: 'pit-ap-steroids',
        type: 'info',
        module: 2,
        title: 'Apoplexy: Empirical Hydrocortisone',
        body: `**GIVE EMPIRICAL STEROIDS IF [1]:** hemodynamic instability, altered consciousness, reduced visual acuity or severe visual field defects. Steroid replacement is potentially lifesaving in these patients.

**APOPLEXY REGIMEN, ADULT (Society for Endocrinology 2016) [1]:**
- Hydrocortisone 100 mg IM bolus, then 50 to 100 mg six-hourly IM, OR
- Hydrocortisone 100 to 200 mg IV bolus, then 2 to 4 mg per hour by continuous IV infusion

**THIS IS NOT THE ADRENAL CRISIS REGIMEN.** For adrenal crisis see [Hypopituitary crisis steroids](#/node/pit-hc-steroid). Do not merge the two.

**FLUIDS:** assess fluid and electrolyte balance carefully [1].

**TOOL:** the [Apoplexy check](#/calculator/pit-apoplexy-check) restates these indications from the guidance. Drug page: [Hydrocortisone](#/drug/hydrocortisone/adrenal crisis adult) (drug page shows the adrenal crisis regimen). Steroid equivalents: [Steroid Equivalency](#/calculator/steroid-equivalency).

**SCORE:** a Pituitary Apoplexy Score exists in the 2011 UK guideline and covers consciousness, visual acuity, visual fields and ocular paresis [13][16]. Its points and cutoffs are in the guideline itself.`,
        citation: [1, 13, 16],
        next: 'pit-ap-eyes',
        summary: 'Empirical hydrocortisone for instability, low GCS or visual loss: 100 mg IM or 100 to 200 mg IV, then infusion or divided doses.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'pit-apoplexy-check', label: 'Apoplexy check' }, { id: 'steroid-equivalency', label: 'Steroid equivalency' }],
    },
    {
        id: 'pit-ap-eyes',
        type: 'question',
        module: 2,
        title: 'Apoplexy: Vision and Consciousness',
        body: `**BEDSIDE ASSESSMENT OF VISUAL ACUITY AND FIELDS NOW** [1]. Further neuro-ophthalmic testing can wait until the patient is stable [1]. [Eye exam](#/info/pit-eye-exam). Formal fields and acuity with ophthalmology.

**REFER URGENTLY** to the joint neurosurgical and endocrine unit for definitive management [1].

**SURGERY SHOULD BE CONSIDERED IN [1]:** severely reduced visual acuity, severe and persistent visual field defects, or deteriorating level of consciousness.

Eye palsy alone: [Diplopia](#/tree/diplopia). Wider visual loss work-up: [Optic Neuropathy Hub](#/tree/optic-neuropathy-hub).`,
        options: [
            { label: 'Any surgical indication, or unsure', description: 'Severe or persistent visual loss, or deteriorating consciousness', next: 'pit-ap-surgery', urgency: 'critical' },
            { label: 'None of these: stable, mild or no visual deficit', description: 'Medical management with specialist input', next: 'pit-ap-conservative', urgency: 'urgent' },
        ],
        citation: [1],
        summary: 'Test acuity and fields at the bedside, refer to neurosurgery and endocrine, then split by surgical indications.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'pit-apoplexy-check', label: 'Apoplexy check' }],
    },
    {
        id: 'pit-ap-surgery',
        type: 'result',
        module: 2,
        title: 'Apoplexy With Surgical Indication',
        body: `**STABILISE MEDICALLY FIRST** with steroid replacement if needed, before surgical intervention [1].

**TIMING:** studies showed significantly greater improvement in visual acuity and field defects with early surgery, within 8 days [1]. A 2026 secondary review says elective surgery within the first week is reasonable [13]. The operating team decides the day.

**TRANSFER:** urgent to the joint neurosurgical and endocrine unit [1]. Send the endocrine bloods you drew.

**FOLLOW-UP AFTER ACUTE PHASE:** repeat pituitary and visual function assessment at 4 to 6 weeks, then 6 to 12 monthly [1].

**DISPOSITION:** transfer or admit to the neurosurgical and endocrine service. The accepting team sets the monitoring plan and level of care.`,
        recommendation: 'Hydrocortisone if indicated, MRI, urgent neurosurgical and endocrine referral; surgery is considered for severe visual loss or falling consciousness, with early surgery (within 8 days) linked to better visual outcome.',
        confidence: 'recommended',
        citation: [1, 13],
        summary: 'Medically stabilise, urgent transfer; early surgery within 8 days gave better vision in studies.',
        safetyLevel: 'critical',
    },
    {
        id: 'pit-ap-conservative',
        type: 'result',
        module: 2,
        title: 'Apoplexy Without Surgical Indication',
        body: `**CONSERVATIVE MANAGEMENT STILL NEEDS THE SPECIALIST UNIT.** Refer to the joint neurosurgical and endocrine unit [1]. Give empirical steroids if any steroid indication is present [1], and keep the endocrine bloods.

**WATCH FOR CHANGE:** deteriorating acuity, new field loss or falling consciousness moves the patient to the surgical branch [1]. Re-test at the bedside.

**FOLLOW-UP:** pituitary and visual function at 4 to 6 weeks, then 6 to 12 monthly [1].

**DISPOSITION:** admit under the neurosurgical and endocrine service. The accepting team sets the monitoring interval and level of care.`,
        recommendation: 'Specialist referral, steroids if indicated, repeated bedside vision checks, admission; escalate to the surgical pathway on any deterioration.',
        confidence: 'consider',
        citation: [1],
        summary: 'Refer, steroids if indicated, recheck vision and consciousness, admit; deterioration means surgery review.',
    },
    // ------------------------------------------------------------------ Module 3: Hypopituitary crisis
    {
        id: 'pit-hc-entry',
        type: 'question',
        module: 3,
        title: 'Hypopituitary Crisis',
        body: `Give hydrocortisone now ([adrenal crisis regimen](#/node/pit-hc-steroid)); do not wait for history.

**ACUTE SECONDARY ADRENAL INSUFFICIENCY, OFTEN WITH CENTRAL HYPOTHYROIDISM.** Treat the cortisol deficiency first [6][8].

**TRIGGER TO AVOID:** levothyroxine started before the cortisol deficiency is excluded or treated can precipitate adrenal crisis [6].

**THYROID PATTERN:** low free T4 with a low or normal TSH points to central hypothyroidism [8].

**ASK:** any severe postpartum hemorrhage in the history? Sheehan syndrome may present late [12].`,
        options: [
            { label: 'History of severe postpartum hemorrhage', description: 'Sheehan syndrome', next: 'pit-hc-sheehan' },
            { label: 'No such history', description: 'Go to steroids', next: 'pit-hc-steroid' },
        ],
        citation: [6, 8, 12],
        summary: 'Acute secondary adrenal insufficiency plus central hypothyroidism: steroids first; ask about postpartum hemorrhage.',
        safetyLevel: 'critical',
    },
    {
        id: 'pit-hc-sheehan',
        type: 'info',
        module: 3,
        title: 'Sheehan Syndrome',
        body: `**DIAGNOSIS** is by clinical picture plus a history of severe postpartum hemorrhage; hormone levels or stimulation tests can confirm [12].

**PRESENTATION VARIES** from failure to lactate and nonspecific symptoms such as fatigue, to severe adrenal crisis [12].

**TIMING:** symptoms usually become evident years after delivery, but can in rare cases develop acutely [12].

**NEXT:** the adrenal crisis regimen.`,
        citation: [12],
        next: 'pit-hc-steroid',
        summary: 'Postpartum hemorrhage history, failure to lactate, fatigue to adrenal crisis; often presents years later.',
    },
    {
        id: 'pit-hc-steroid',
        type: 'info',
        module: 3,
        title: 'Adrenal Crisis: Hydrocortisone and Fluids',
        body: `**ADRENAL CRISIS REGIMEN, ADULT.** Not the apoplexy regimen. For apoplexy see [Apoplexy steroids](#/node/pit-ap-steroids).

**ARLT 2016 (Society for Endocrinology) [2]:**
- Hydrocortisone 100 mg bolus IV or IM
- Then 200 mg per 24 h continuous IV infusion, or 50 mg IV or IM every 6 h
- Saline 0.9% 1000 mL IV rapidly in the first hour, then as required (usually 4 to 6 L in 24 h; watch for overload in renal impairment and the elderly)

**SIMPSON 2020 (Clinical Medicine) [3]:**
- Hydrocortisone 100 mg IV or IM injection
- Then 200 mg per 24 h continuous IV infusion in glucose 5%, or 50 mg 6-hourly IM (or IV)
- Saline 0.9% 500 mL bolus over 15 minutes, then replace electrolyte deficits; rehydrate 3 to 4 L in 24 h

**THE SOURCES DIFFER** on first fluid volume and 24-hour volume. Both are shown; neither is averaged.

**AFTER RECOVERY:** taper with endocrinology. Fludrocortisone (100 micrograms daily in primary insufficiency) starts once the daily dose is under 50 mg hydrocortisone [2].

**ALSO HAS DIABETES INSIPIDUS?** Take particular care [3].

**CHILD OR STRESS DOSING:** see [Adrenal Insufficiency](#/tree/adrenal-insufficiency), [Steroid card](#/info/pit-steroid-card). Drug page: [Hydrocortisone](#/drug/hydrocortisone/adrenal crisis adult).`,
        citation: [2, 3],
        next: 'pit-hc-thyroid',
        summary: 'Hydrocortisone 100 mg then 200 mg/24 h; Arlt and Simpson differ on fluid volumes, both shown.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'steroid-equivalency', label: 'Steroid equivalency' }],
    },
    {
        id: 'pit-hc-thyroid',
        type: 'info',
        module: 3,
        title: 'Central Hypothyroidism: Steroids Before Thyroid Hormone',
        body: `**NEVER START LEVOTHYROXINE UNTIL CORTISOL DEFICIENCY IS EXCLUDED OR TREATED. IT CAN TRIGGER AN ADRENAL CRISIS** [6]. If in doubt, treat for cortisol deficiency first [6].

**EUROPEAN THYROID ASSOCIATION 2018 [8]:** if coexistent central adrenal insufficiency cannot be ruled out or is not yet treated, thyroid replacement must be started after steroid therapy.

**RECOGNISE CENTRAL HYPOTHYROIDISM [8]:** low free T4 with low or normal TSH. Do not rely on TSH alone.

**MYXEDEMA COMA:** [Thyroid consult](#/tree/thyroid). Steroids still go first.

**POLYURIA AFTER STEROIDS:** glucocorticoid replacement can unmask AVP deficiency. If significant polyuria, polydipsia or hypernatremia follows, consider diabetes insipidus [6]: [AVP deficiency](#/node/pit-avp-entry).`,
        citation: [6, 8],
        next: 'pit-hc-dispo',
        summary: 'Steroids before levothyroxine; low free T4 with low or normal TSH is central; polyuria after steroids may be AVP deficiency.',
        safetyLevel: 'critical',
    },
    {
        id: 'pit-hc-dispo',
        type: 'result',
        module: 3,
        title: 'Hypopituitary Crisis: Disposition',
        body: `**TREAT FIRST:** hydrocortisone and fluids per the [adrenal crisis page](#/node/pit-hc-steroid), glucose and sodium checked.

**DISPOSITION:** admit. Monitored bed for shock, low sodium or an unstable glucose. Endocrinology involved before any taper or thyroid hormone [2][6].

**BEFORE DISCHARGE (later):** steroid sick-day advice and an emergency steroid card [6]. For stress dosing see [Adrenal Insufficiency](#/tree/adrenal-insufficiency).

**FIND THE CAUSE:** pituitary imaging and full pituitary evaluation by endocrinology.`,
        recommendation: 'Admit, complete steroid and fluid resuscitation, no thyroid hormone before steroids, endocrinology review, then sick-day rules and a steroid card.',
        confidence: 'recommended',
        citation: [2, 6],
        summary: 'Admit, steroids then thyroid, endocrinology, sick-day rules and steroid card.',
    },
    // ------------------------------------------------------------------ Module 4: Hypophysitis
    {
        id: 'pit-hy-entry',
        type: 'question',
        module: 4,
        title: 'Hypophysitis',
        body: `**HYPOPHYSITIS IS PITUITARY INFLAMMATION.** It can cause headache, mass effect and loss of pituitary hormones. The clinical picture ranges from none to fatal adrenal crisis [14].

**ARE THEY ON A CHECKPOINT INHIBITOR (for example ipilimumab, nivolumab, pembrolizumab)?**

Broader checkpoint toxicity: [Oncological Emergencies](#/tree/oncological-emergencies).`,
        options: [
            { label: 'Yes: checkpoint inhibitor therapy', description: 'Highest risk with anti-CTLA-4 and combinations', next: 'pit-hy-ici', urgency: 'urgent' },
            { label: 'No: lymphocytic, peripartum, IgG4 or other', description: 'Non-checkpoint hypophysitis', next: 'pit-hy-other' },
        ],
        citation: [14],
        summary: 'Ask about checkpoint inhibitor therapy first.',
    },
    {
        id: 'pit-hy-ici',
        type: 'info',
        module: 4,
        title: 'Checkpoint-Inhibitor Hypophysitis: Recognise and Work Up',
        body: `**HOW COMMON (SITC 2021) [7]:** hypophysitis in 1% on anti-PD-(L)1, 4% on anti-CTLA-4, 9% to 11% on combination therapy. Median 76 days from start to diagnosis (689 patients).

**WHAT IT LOOKS LIKE [7]:** most often secondary adrenal insufficiency from ACTH deficiency, less often TSH, FSH and LH deficiency.

**SEVERELY UNWELL ON A CHECKPOINT INHIBITOR:** assume acute cortisol deficiency until proven otherwise and treat with glucocorticoids until the cortisol result is back [6].

**WORK-UP:**
- Baseline cortisol before steroids; over 450 nmol/L excludes cortisol deficiency [6]
- 09:00 cortisol under 200 or random cortisol under 100 nmol/L in a mildly symptomatic or asymptomatic patient: start oral hydrocortisone [6]. (UK units; about 16, 7 and 3.6 microgram/dL, arithmetic at 27.6 nmol/L per microgram/dL)
- Low TSH with normal or low free T4: test ACTH and morning cortisol [7]. Low ACTH and low cortisol: test FSH, LH, TSH, free T4 and sex hormones [7]
- Steroids already given (for example dexamethasone premedication) make cortisol and ACTH unreliable [7]
- A short Synacthen test may be falsely reassuring within 6 to 12 weeks of the episode [6]
- Contrast MRI of the pituitary as soon as possible; headache, diplopia or cranial nerve palsy (CTCAE grade 3 to 4) needs urgent MRI [6]. Pituitary-protocol MRI separates hypophysitis from metastases [7]`,
        citation: [6, 7],
        next: 'pit-hy-ici-treat',
        summary: 'Anti-CTLA-4 and combinations carry most risk; assume cortisol deficiency if sick; MRI and cortisol.',
    },
    {
        id: 'pit-hy-ici-treat',
        type: 'info',
        module: 4,
        title: 'Checkpoint-Inhibitor Hypophysitis: Steroids and Therapy',
        body: `**CORTISOL DEFICIENCY:** treat with hydrocortisone, not methylprednisolone. Methylprednisolone is not appropriate treatment for acute cortisol deficiency from hypophysitis [6]. Acute regimen: [adrenal crisis page](#/node/pit-hc-steroid).

**MASS EFFECT:** methylprednisolone may help pressure effects such as optic chiasm compromise, visual field defects, cranial nerve palsies and some intractable headache [6]. Agree any high-dose steroid with endocrinology.

**REPLACEMENT AFTER RECOVERY:**
- SfE 2018: hydrocortisone 10 mg on waking, 5 mg at lunchtime and 5 mg early evening, or prednisolone 3 to 5 mg once daily [6]
- SITC 2021: hydrocortisone 10 to 12 mg per m2 per day [7]
- Taper of treatment-dose steroid can start after clinical recovery (usually 48 to 72 h) [6]

**THYROID:** steroid before thyroid hormone [6].

**THE GUIDELINES DIFFER ON IMMUNOTHERAPY. THIS IS AN ONCOLOGY DECISION:**
- SfE 2018: immunotherapy can be continued once the patient is clinically stable on appropriate endocrine replacement [6]
- SITC 2021: if symptoms of acute hypophysitis are observed, immunotherapy should be interrupted and corticosteroids administered [7]
The two fit together: interrupt during acute symptomatic hypophysitis, then continue once stable on hormone replacement. SITC also states immunotherapy should generally be continued as soon as patients are stable [7]. Call the treating oncologist.`,
        citation: [6, 7],
        next: 'pit-hy-dispo',
        summary: 'Hydrocortisone for deficiency, methylprednisolone only for pressure effects; hold-versus-continue differs by guideline: oncology decides.',
        safetyLevel: 'warning',
    },
    {
        id: 'pit-hy-other',
        type: 'info',
        module: 4,
        title: 'Lymphocytic, Peripartum and Other Hypophysitis',
        body: `**REVIEW EVIDENCE (a 2019 narrative review, not a guideline) [14]:**
- Milder forms: replace the missing hormones. More acute forms with mass effect need glucocorticoid, immunosuppressive therapy or surgery
- Lymphocytic hypophysitis has classically been described in pregnancy and the postpartum period. About 75% to 80% of the adenohypophysitis subtype are women, of whom 30% to 70% are late pregnancy or postpartum
- Glucocorticoids are first-line immunosuppression. For hypophysitis in general the review describes an initial high dose of prednisone 1 mg/kg/day (or equivalent), tapered over weeks to months. **This is the non-checkpoint figure. Do not apply it to checkpoint-inhibitor hypophysitis.**
- It does not seem to adversely affect pregnancy or fetal outcomes in general

**OTHER TYPES:** IgG4 and sarcoidosis hypophysitis are treated under endocrinology direction.

**ED ACTIONS:** cortisol deficiency first: [adrenal crisis page](#/node/pit-hc-steroid); MRI; endocrinology.`,
        citation: [14],
        next: 'pit-hy-dispo',
        summary: 'Replace hormones, glucocorticoids for mass effect; prednisone 1 mg/kg/day is the non-checkpoint review figure.',
    },
    {
        id: 'pit-hy-dispo',
        type: 'result',
        module: 4,
        title: 'Hypophysitis: Disposition',
        body: `**DISPOSITION:** admit if unwell, hypotensive, low sodium, visual symptoms, cranial nerve palsy or severe headache.

**CHECKPOINT INHIBITOR PATIENT:** call the treating oncologist the same day for the hold-or-continue decision [6][7].

**MILDLY SYMPTOMATIC, STABLE, CORTISOL LOW:** oral hydrocortisone, with urgent endocrinology follow-up [6].

**ALWAYS:** steroid sick-day advice and an emergency steroid card before discharge: [Adrenal Insufficiency](#/tree/adrenal-insufficiency). See [Disposition](#/node/pit-dispo).`,
        recommendation: 'Admit if unwell or with mass-effect signs; oncology decides immunotherapy; discharge only when stable on replacement with endocrine follow-up.',
        confidence: 'consider',
        citation: [6, 7],
        summary: 'Admit unwell or mass effect; oncology decides immunotherapy; stable on replacement can go with follow-up.',
    },
    // ------------------------------------------------------------------ Module 5: AVP deficiency
    {
        id: 'pit-avp-entry',
        type: 'question',
        module: 5,
        title: 'AVP Deficiency (Central Diabetes Insipidus)',
        body: `**NEW NAME:** the working group proposes "AVP deficiency (cranial diabetes insipidus)" and "AVP resistance (nephrogenic diabetes insipidus)" [5]. The old name is kept in brackets for several years while searches catch up [5].

**WHY IT MATTERS:** the name was changed to avoid confusion with diabetes mellitus [5]. In hospital, omitted or delayed desmopressin in cranial DI carries risk of severe harm or death (NHS England Patient Safety Alert cited in [4]).

Full safety card: [AVP-D safety](#/info/pit-avpd-safety). Sodium disorders: [Sodium](#/tree/sodium).`,
        options: [
            { label: 'Known AVP deficiency in the ED', description: 'Never omit desmopressin', next: 'pit-avp-known', urgency: 'critical' },
            { label: 'New polyuria or suspected AVP deficiency', description: 'Work-up and unmasking', next: 'pit-avp-new', urgency: 'urgent' },
        ],
        citation: [4, 5],
        summary: 'AVP deficiency is the new name for central DI; omitted desmopressin can kill.',
        safetyLevel: 'critical',
    },
    {
        id: 'pit-avp-known',
        type: 'info',
        module: 5,
        title: 'Known AVP Deficiency: Safety Rules',
        body: `**NEVER OMIT OR DELAY DESMOPRESSIN** [4]. Wards and equivalent areas should have 24-hour access to it [4]. Drug page: [Desmopressin](#/drug/desmopressin/central diabetes insipidus).

**HIGHEST RISK OF RAPID DETERIORATION [4]:** frail or unwell, confusion, reduced consciousness, nil by mouth or low intake, unable to self-administer, hypo- or hypernatremia, adipsia (no thirst), communication or language barriers, multiple transfers.

**ADIPSIA:** an intact thirst mechanism is what protects these patients, so adipsia with AVP-D is particularly vulnerable [4].

**ORIENTED, NORMAL GCS, ABLE TO DRINK:** easy access to water at the bedside and desmopressin as prescribed [4]. **Do not restrict water.**

**IMPAIRED CONSCIOUSNESS:** regular fluid status assessment, input and urine output, and sodium at least every 12 h until the patient manages their own intake or is stable [4].

**DESMOPRESSIN DOSES AS PRINTED [4]:** oral or sublingual 100 to 200 micrograms; intranasal 10 to 20 micrograms; IM or IV 1 to 2 micrograms. For known AVP-D with excessive, inappropriately dilute urine, IV or IM 1 to 2 micrograms with close clinical and biochemical observation [4].

**SODIUM MONITORING [4]:** at least every 24 h on maintenance IV fluids with regular desmopressin, to catch hidden hyponatremia. Every 4 h during fluid resuscitation, no less than every 12 h until stable.

**HYPERNATREMIA CORRECTION IN AVP-D [4]:** Symptomatic and developed within 48 h (acute): 5 mmol/L in the first hour (or until symptoms improve), limited to 10 mmol/L per 24 h. No or mild symptoms: no faster than 0.5 mmol/L per hour, limited to 10 mmol/L per 24 h [4]. Do not let it overshoot: [Sodium](#/tree/sodium).

**OVER-REPLACEMENT** causes hyponatremia: that is why sodium is checked on IV fluids [4].`,
        citation: [4],
        next: 'pit-avp-dispo',
        summary: 'Never omit desmopressin; free water; adipsic and confused patients highest risk; sodium monitoring intervals.',
        safetyLevel: 'critical',
    },
    {
        id: 'pit-avp-new',
        type: 'info',
        module: 5,
        title: 'New Polyuria: Suspected AVP Deficiency',
        body: `**PATTERN [4]:** excessive, inappropriately dilute urine output in a patient with known cranial DI is the trigger for injectable desmopressin 1 to 2 micrograms with close observation.

**NEW POLYURIA WITHOUT A DIAGNOSIS:** send sodium, glucose, urine and serum osmolality. DI work-up, the desmopressin clamp and overcorrection limits are in [Sodium](#/tree/sodium), [DDAVP clamp](#/info/na-ddavp-clamp) and [Overcorrection](#/info/na-overcorrection).

**UNMASKED BY STEROIDS:** if significant polyuria, polydipsia or hypernatremia follows glucocorticoid replacement, consider diabetes insipidus [6].

**ADRENAL INSUFFICIENCY WITH DI:** take particular care [3].

**LET THEM DRINK:** if awake and thirsty, free water access [4].

**ENDOCRINE:** pituitary MRI and a full pituitary panel: [Pituitary panel](#/info/pit-labs).`,
        citation: [3, 4, 6],
        next: 'pit-avp-dispo',
        summary: 'Dilute polyuria: injectable desmopressin if known cranial DI; new polyuria needs sodium and osmolality; steroids can unmask it.',
    },
    {
        id: 'pit-avp-dispo',
        type: 'result',
        module: 5,
        title: 'AVP Deficiency: Disposition',
        body: `**DISPOSITION:** hypernatremia in AVP deficiency is a medical emergency: level 2-3 (high-dependency) care or equivalent [4]. Otherwise admit if sodium is abnormal, the patient cannot drink, is confused or adipsic, or needs IV fluids. Sodium at least every 12 h until stable [4].

**DISCHARGE** only if oriented, drinking freely, sodium stable and desmopressin supply and technique confirmed.

**TELL THE RECEIVING TEAM:** this patient must not miss a desmopressin dose [4]. See [Disposition](#/node/pit-dispo).`,
        recommendation: 'Hypernatremia in AVP deficiency needs level 2-3 (high-dependency) care [4]; admit anyone who cannot drink freely or has abnormal sodium; hand over that desmopressin must never be omitted.',
        confidence: 'recommended',
        citation: [4],
        summary: 'Hypernatremia: level 2-3 care [4]; admit if sodium abnormal or cannot drink; never miss desmopressin.',
    },
    // ------------------------------------------------------------------ Module 6: After pituitary surgery
    {
        id: 'pit-po-entry',
        type: 'question',
        module: 6,
        title: 'After Pituitary Surgery',
        body: `**TRANSSPHENOIDAL SURGERY.** The timeline tool shows what is expected when: [Post-op timeline](#/info/pit-postop-timeline).

**ALL POST-OP PATIENTS** need close monitoring including fluid intake and urine output, thirst and daily electrolytes [9].

**WHAT IS THE PROBLEM?**`,
        options: [
            { label: 'Polyuria in the first days', description: 'Early AVP deficiency', next: 'pit-po-early' },
            { label: 'Headache, nausea, confusion or seizure days after surgery', description: 'Delayed hyponatremia until proven otherwise', next: 'pit-po-hypona', urgency: 'urgent' },
            { label: 'Clear nasal fluid, fever, neck stiffness, vision loss or bleeding', description: 'CSF leak, meningitis, hematoma, adrenal insufficiency', next: 'pit-po-csf', urgency: 'urgent' },
        ],
        citation: [9],
        summary: 'Pick polyuria, delayed hyponatremia, or leak, infection, vision and bleeding.',
    },
    {
        id: 'pit-po-early',
        type: 'info',
        module: 6,
        title: 'Early Polyuria and the Triphasic Response',
        body: `**EARLY AVP-D (narrative review, Brooks and Inder 2022) [9]:**
- Polyuria is usually abrupt, within 12 to 27 hours of surgery
- Most early cases are transient and resolve within 3 to 5 days
- If it persists beyond 48 hours, regular desmopressin is prescribed
- Of those with AVP-D on discharge, 80% resolve within 3 months
- Prolonged (2 weeks to 6 months) or persistent (over 6 months) AVP-D occurs in 0.9% to 10.1%

**BIPHASIC AND TRIPHASIC:** a polyuric phase followed by antidiuresis (biphasic, 1.1%), or a final second polyuric phase after hyponatremia (triphasic, 3.4%) [9].

**TREAT:** desmopressin safety rules: [Known AVP deficiency](#/node/pit-avp-known) [4]. Sodium daily [9].

**STEROID COVER AFTER SURGERY:** follow the operating team's plan; [Adrenal Insufficiency](#/tree/adrenal-insufficiency).`,
        citation: [4, 9],
        next: 'pit-po-dispo',
        summary: 'Abrupt polyuria 12 to 27 h after surgery, mostly gone in 3 to 5 days; triphasic in 3.4%.',
    },
    {
        id: 'pit-po-hypona',
        type: 'info',
        module: 6,
        title: 'Delayed Hyponatremia After Discharge',
        body: `**CHECK THE SODIUM IN ANY POST-OP PITUITARY PATIENT WITH HEADACHE, NAUSEA OR SEIZURE.**

**WHEN (two different windows, both shown):**
- Single-centre cohort, 137 patients with nonfunctioning adenoma: delayed hyponatremia in 31 (22.6%) between post-op day 5 and 10 [10]
- Wider literature (narrative review): generally between days 4 and 17, average days 8 to 9, sodium 111 to 129 mmol/L (average 119 to 120), up to 7.6% readmitted; nadir around day 7 [9]

**SYMPTOMS:** mild cases are often asymptomatic or have nonspecific nausea and vomiting; symptoms usually appear below 120 mEq/L [10]. Most are mild, self-limiting, resolving in about 5 days [9].

**MANAGEMENT (narrative review, no randomized trials in this setting) [9]:**
- Options: fluid restriction, oral urea, oral tolvaptan, 3% hypertonic saline for severely symptomatic cases
- Asymptomatic sodium 125 mmol/L or more: fluid restriction 500 to 1000 mL per 24 h with close sodium monitoring, outpatient if safe
- Sodium 125 to 129 mmol/L: restriction to 500 mL per 24 h, with or without urea
- Restriction should be at least 500 mL below the estimated 24-hour urine output

**SEVERE SYMPTOMS (seizure, coma):** [Hypertonic Saline Protocol](#/tree/hypertonic-saline-protocol) and [Sodium](#/tree/sodium). Limit overcorrection: [Overcorrection](#/info/na-overcorrection).

**ALSO CONSIDER** adrenal insufficiency, which can look the same. [Adrenal Insufficiency](#/tree/adrenal-insufficiency).`,
        citation: [9, 10],
        next: 'pit-po-dispo',
        summary: 'Delayed hyponatremia: days 5 to 10 in one cohort, days 4 to 17 in the literature; check sodium.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'adrogue-madias', label: 'Adrogue-Madias' }, { id: 'corrected-na', label: 'Corrected sodium' }],
    },
    {
        id: 'pit-po-csf',
        type: 'info',
        module: 6,
        title: 'CSF Leak, Meningitis, Bleeding and Vision',
        body: `**CSF LEAK (clear rhinorrhea, salty taste, postural headache).** Send beta-2 transferrin or beta-trace protein on the nasal fluid [11]. Neurosurgery same day.

**AVOID UNTIL NEUROSURGERY AGREES:** positive-pressure mask ventilation, blind nasogastric or nasal tubes, nasal packing, nose-blowing.

**MENINGITIS:** fever, neck stiffness, altered mental state after surgery: [Meningitis](#/tree/meningitis).

**VISUAL DETERIORATION:** new loss of acuity or fields after surgery may be hematoma. Test acuity and fields now ([Eye exam](#/info/pit-eye-exam)) and call neurosurgery for urgent re-imaging.

**EPISTAXIS:** apply local measures and tell neurosurgery, because of the surgical corridor.

**ADRENAL INSUFFICIENCY:** hypotension, vomiting, low sodium: [adrenal crisis page](#/node/pit-hc-steroid).`,
        citation: [11],
        next: 'pit-po-dispo',
        summary: 'Clear rhinorrhea: test nasal fluid and call neurosurgery; fever, vision loss or bleeding need same-day surgical contact.',
        safetyLevel: 'warning',
    },
    {
        id: 'pit-po-dispo',
        type: 'result',
        module: 6,
        title: 'After Pituitary Surgery: Disposition',
        body: `**DISPOSITION:** admit for a symptomatic or falling sodium, seizure, CSF leak, suspected meningitis, new visual loss, or persistent polyuria needing desmopressin.

**ALWAYS CALL THE OPERATING TEAM.** They know the corridor, the sella contents and the steroid plan.

**DISCHARGE** only with a normal or stable sodium, no leak, vision unchanged, desmopressin plan if used, and a steroid sick-day plan [9]. Daily electrolytes were advised for all post-op patients [9]. See [Disposition](#/node/pit-dispo).`,
        recommendation: 'Check sodium, call neurosurgery, admit for abnormal sodium, leak, infection or visual change.',
        confidence: 'consider',
        citation: [9],
        summary: 'Admit for abnormal sodium, leak, infection or visual change; always involve the operating team.',
    },
    // ------------------------------------------------------------------ Module 7: Mass effect, prolactinoma and disposition
    {
        id: 'pit-me-entry',
        type: 'question',
        module: 7,
        title: 'Mass Effect, Prolactinoma and Incidental Mass',
        body: `**WHICH PICTURE?** Sudden headache with visual loss goes to [Apoplexy](#/node/pit-ap-entry), not here.`,
        options: [
            { label: 'Subacute visual loss or field defect', description: 'Chiasm compression', next: 'pit-me-chiasm', urgency: 'urgent' },
            { label: 'Prolactinoma on dopamine agonist, or pregnant with a pituitary tumour', description: 'Leak, apoplexy, tumour growth', next: 'pit-me-prl', urgency: 'urgent' },
            { label: 'Incidental pituitary mass on imaging', description: 'What to send and who to tell', next: 'pit-me-inc' },
        ],
        citation: [1, 11, 15],
        summary: 'Pick visual loss, prolactinoma or pregnancy, or an incidental mass.',
    },
    {
        id: 'pit-me-chiasm',
        type: 'info',
        module: 7,
        title: 'Chiasm Compression and Visual Loss',
        body: `**BITEMPORAL FIELD LOSS** is the classic pattern from chiasm compression [1]. Test acuity and confrontation fields now: [Eye exam](#/info/pit-eye-exam). Formal fields with ophthalmology.

**ANY MASS ABUTTING THE OPTIC NERVES OR CHIASM** needs a formal visual field examination [15]. Referral for surgery applies to a field deficit due to the lesion, ophthalmoplegia or neurological compromise from compression, a lesion abutting or compressing the nerves or chiasm on MRI, and apoplexy with visual disturbance [15].

**CAVERNOUS SINUS AND CRANIAL NERVES:** third nerve palsy is the most common [1]. Diplopia work-up: [Diplopia](#/tree/diplopia). Vision loss work-up: [Optic Neuropathy Hub](#/tree/optic-neuropathy-hub).

**HYDROCEPHALUS:** a large suprasellar extension can obstruct CSF flow. New confusion or vomiting with headache needs urgent CT or MRI.

**MRI** of the pituitary. Hormone panel: [Pituitary panel](#/info/pit-labs).`,
        images: [
            {
                src: 'images/pituitary-emergencies/pituitary-chiasm-sagittal.png',
                alt: 'Sagittal anatomical drawing of the pituitary region labeled with the optic chiasm lying above the anterior lobe of the hypophysis, the posterior lobe, infundibulum, lamina terminalis, optic recess and basilar artery',
                caption: 'The optic chiasm lies just above the pituitary, so an expanding tumour or hemorrhage presses on it. Gray\'s Anatomy (1918), plate 1180, H. V. Carter, public domain, via Wikimedia Commons.',
            },
            {
                src: 'images/pituitary-emergencies/bitemporal-hemianopia.svg',
                alt: 'Two circular visual fields: the left eye with its left half shaded black and the right eye with its right half shaded black, representing loss of both temporal fields',
                caption: 'Bitemporal hemianopia: each eye loses its temporal half field. Diagram: Mudsk, CC0 1.0, via Wikimedia Commons.',
            },
        ],
        citation: [1, 15],
        next: 'pit-dispo',
        summary: 'Bitemporal field loss is chiasm compression; test fields, MRI, urgent referral.',
    },
    {
        id: 'pit-me-prl',
        type: 'info',
        module: 7,
        title: 'Prolactinoma: Dopamine Agonist and Pregnancy',
        body: `**PITUITARY SOCIETY 2023 CONSENSUS [11]:**
- **CSF rhinorrhea can rarely occur** in an invasive macroprolactinoma that shrinks on a dopamine agonist. If suspected, measure beta-2 transferrin or beta-trace protein in the nasal fluid; if confirmed, surgical repair is required (strong). In dopamine-agonist-induced CSF leak, operative repair is eventually required in 90% of patients with a CSF leak. Neurosurgery same day.
- **Apoplexy from rapid shrinkage** on a dopamine agonist can cause visual change; surgical repair is probably warranted (strong).
- **Pregnancy** is a risk factor for prolactinoma enlargement, especially macroprolactinoma, and more so without prior surgery. Apoplexy in pregnancy has been reported even with microprolactinoma, so image for concerning symptoms.

**HEADACHE OR VISUAL CHANGE IN PREGNANCY WITH A KNOWN PROLACTINOMA:** imaging is required for concerning symptoms [11]; get urgent specialist input.

**CABERGOLINE** is a dopamine agonist used for prolactinoma. Do not stop or start it from the ED without endocrinology.

**APOPLEXY ON THERAPY:** [Apoplexy](#/node/pit-ap-entry).`,
        citation: [11],
        next: 'pit-dispo',
        summary: 'On a dopamine agonist: CSF leak or apoplexy possible; in pregnancy, tumour growth can cause headache and visual change.',
    },
    {
        id: 'pit-me-inc',
        type: 'info',
        module: 7,
        title: 'Incidental Pituitary Mass on ED Imaging',
        body: `**SAME-DAY ACTION IF [15]:** a visual field deficit, ophthalmoplegia or neurological compromise from the lesion, a mass abutting or compressing the optic nerves or chiasm, or apoplexy with visual disturbance. Referral for surgery applies to these.

**OTHERWISE OUTPATIENT ENDOCRINOLOGY.** The guideline recommends for every incidentaloma, with or without symptoms [15]:
- Clinical and laboratory evaluation for hormone hypersecretion (prolactin, GH, ACTH)
- Evaluation for hypopituitarism
- Formal visual fields if it abuts the optic nerves or chiasm
- MRI if the lesion was found on CT

**IF SYMPTOMATIC OR UNWELL:** send the [pituitary panel](#/info/pit-labs) and treat cortisol deficiency first.

Field follow-up for lesions touching the chiasm is at 6 months and yearly [15].`,
        citation: [15],
        next: 'pit-dispo',
        summary: 'Visual deficit, nerve palsy or chiasm contact is same-day; otherwise outpatient endocrine with hormone and field testing.',
    },
    {
        id: 'pit-dispo',
        type: 'question',
        module: 7,
        title: 'Disposition',
        body: `**WHERE DOES THIS PATIENT GO?**

**ALWAYS BEFORE LEAVING:** steroid sick-day rules and an emergency steroid card for anyone with adrenal insufficiency [6]. Numeric stress doses: [Adrenal Insufficiency](#/tree/adrenal-insufficiency).`,
        options: [
            { label: 'ICU or monitored bed', description: 'Shock, falling consciousness, seizure, severe sodium disorder', next: 'pit-dispo-icu', urgency: 'critical' },
            { label: 'Admit to ward', description: 'Needs steroid, sodium or specialist care', next: 'pit-dispo-admit', urgency: 'urgent' },
            { label: 'Discharge', description: 'Stable, replaced, follow-up arranged', next: 'pit-dispo-home' },
        ],
        citation: [6],
        summary: 'Choose ICU, ward or discharge; steroid card for adrenal insufficiency.',
    },
    {
        id: 'pit-dispo-icu',
        type: 'result',
        module: 7,
        title: 'ICU or Monitored Bed',
        body: `**ICU OR MONITORED BED FOR:** shock not responding to steroids and fluids, deteriorating consciousness, seizure, or a severe sodium disorder needing hypertonic saline. Steroid regimens: [1][2][3].

**DISPOSITION:** ICU or step-down with neurosurgical and endocrine input.

**HAND OVER:** doses given and times, the cortisol drawn before steroids, sodium trend, and visual status.`,
        recommendation: 'Monitored bed with endocrine and neurosurgical input for shock, falling consciousness, seizure or severe sodium disorder.',
        confidence: 'consider',
        citation: [1, 2, 3],
        summary: 'Monitored bed for shock, falling consciousness, seizure or severe sodium disorder.',
        safetyLevel: 'critical',
    },
    {
        id: 'pit-dispo-admit',
        type: 'result',
        module: 7,
        title: 'Admit to Ward',
        body: `**ADMIT** for apoplexy without a surgical indication, hypophysitis, adrenal insufficiency on treatment, AVP deficiency with abnormal sodium, post-operative sodium or leak problems, or visual change awaiting imaging.

**ORDERS:** hydrocortisone as per the matching page, daily sodium [9], desmopressin never omitted [4], visual checks if apoplexy [1].

**DISPOSITION:** ward under endocrinology, neurosurgery or the operating team.`,
        recommendation: 'Admit with steroid, sodium and vision monitoring as the pituitary problem requires.',
        confidence: 'consider',
        citation: [1, 4, 9],
        summary: 'Admit with steroid, sodium, desmopressin and vision plans.',
    },
    {
        id: 'pit-dispo-home',
        type: 'result',
        module: 7,
        title: 'Discharge',
        body: `**ONLY IF:** stable, vision unchanged, sodium stable, on replacement with a clear plan, and follow-up arranged.

**BEFORE DISCHARGE:**
- Steroid sick-day rules and an emergency steroid card [6]
- Desmopressin supply and technique confirmed [4]
- Apoplexy follow-up: pituitary and visual function at 4 to 6 weeks [1]
- Incidental mass: outpatient endocrinology for hormone and visual field evaluation [15]

**RETURN IF:** vomiting, collapse, new headache, vision change, excessive thirst or urine, confusion or seizure.

**DISPOSITION:** discharge with the follow-up above.`,
        recommendation: 'Discharge only when stable on replacement, with sick-day rules, a steroid card and endocrine follow-up.',
        confidence: 'consider',
        citation: [1, 4, 6, 15],
        summary: 'Stable, replaced, sick-day rules, steroid card, follow-up booked.',
    },
];
export const PITUITARY_EMERGENCIES_MODULE_LABELS = [
    'First Look',
    'Pituitary Apoplexy',
    'Hypopituitary Crisis',
    'Hypophysitis',
    'AVP Deficiency',
    'After Pituitary Surgery',
    'Mass Effect, Prolactinoma and Disposition',
];
export const PITUITARY_EMERGENCIES_CITATIONS = [
    { num: 1, text: 'Baldeweg SE, Vanderpump M, Drake W, Reddy N, et al. Society for Endocrinology endocrine emergency guidance: emergency management of pituitary apoplexy in adult patients. Endocr Connect. 2016;5(5):G12-G15. doi:10.1530/EC-16-0057. PMID 27935817. PMC5314810.' },
    { num: 2, text: 'Arlt W; Society for Endocrinology Clinical Committee. Society for Endocrinology endocrine emergency guidance: emergency management of acute adrenal insufficiency (adrenal crisis) in adult patients. Endocr Connect. 2016;5(5):G1-G3. doi:10.1530/EC-16-0054. PMID 27935813. PMC5314805.' },
    { num: 3, text: 'Simpson H, Tomlinson J, Wass J, Dean J, Arlt W. Guidance for the prevention and emergency management of adult patients with adrenal insufficiency. Clin Med (Lond). 2020;20(4). doi:10.7861/clinmed.2019-0324. PMID 32675141. PMC7385786.' },
    { num: 4, text: 'Baldeweg SE, Ball S, Brooke A, Gleeson HK, Levy MJ, Prentice M, Wass J; Society for Endocrinology Clinical Committee. Society for Endocrinology clinical guidance: inpatient management of cranial diabetes insipidus. Endocr Connect. 2018;7(7):G8-G11. doi:10.1530/EC-18-0154. PMID 29930026. PMC6013691. Cites the NHS England Patient Safety Alert on omitted or delayed desmopressin.' },
    { num: 5, text: 'Arima H, Cheetham T, Christ-Crain M, et al.; Working Group for Renaming Diabetes Insipidus. Changing the name of diabetes insipidus. Endocr Connect. 2022;11(11):e220378. doi:10.1530/EC-22-0378. PMID 36228658. PMC9578068. Position statement.' },
    { num: 6, text: 'Higham CE, Olsson-Brown A, Carroll P, Cooksley H, et al. Society for Endocrinology endocrine emergency guidance: acute management of the endocrine complications of checkpoint inhibitor therapy. Endocr Connect. 2018;7(7):G1-G7. doi:10.1530/EC-18-0068. PMID 29930025. PMC6013692.' },
    { num: 7, text: 'Brahmer JR, Abu-Sbeih H, Ascierto PA, Brufsky J, et al. Society for Immunotherapy of Cancer (SITC) clinical practice guideline on immune checkpoint inhibitor-related adverse events. J Immunother Cancer. 2021;9:e002435. doi:10.1136/jitc-2021-002435. PMID 34172516. PMC8237720.' },
    { num: 8, text: 'Persani L, et al. 2018 European Thyroid Association (ETA) guidelines on the diagnosis and management of central hypothyroidism. Eur Thyroid J. 2018. doi:10.1159/000491388. PMID 30374425. PMC6198777.' },
    { num: 9, text: 'Brooks AJ, Inder WJ. Disorders of salt and water balance after pituitary surgery. J Clin Endocrinol Metab. 2022;108(1):198. doi:10.1210/clinem/dgac622. PMID 36300330. PMC9759173. Narrative review, not a guideline.' },
    { num: 10, text: 'Tanaka H, Nishimura F, Nakase K, et al. Impact of surgical factors on delayed hyponatremia in patients with nonfunctioning pituitary adenoma after endonasal endoscopic transsphenoidal procedure. Endocrine. 2022. doi:10.1007/s12020-022-03164-y. PMID 35984619. PMC9584842. Single-centre retrospective cohort, n=137.' },
    { num: 11, text: 'Petersenn S, Fleseriu M, Casanueva FF, et al.; Pituitary Society. Diagnosis and management of prolactin-secreting pituitary adenomas: a Pituitary Society international consensus statement. Nat Rev Endocrinol. 2023;19(12):722-740. doi:10.1038/s41574-023-00886-5. PMID 37670148.' },
    { num: 12, text: 'Karaca Z, et al. Sheehan syndrome. Nat Rev Dis Primers. 2016. doi:10.1038/nrdp.2016.92. PMID 28004764. https://www.nature.com/articles/nrdp201692. Review.' },
    { num: 13, text: 'Boyke AE, Begley S, Das A, et al. Pituitary apoplexy: evolving evidence and management. Pituitary. 2026. doi:10.1007/s11102-026-01801-7. PMC13823896. Secondary review, not a primary guideline.' },
    { num: 14, text: 'Hypophysitis: an update on the novel forms, diagnosis and management of disorders of pituitary inflammation. Best Pract Res Clin Endocrinol Metab. 2019. doi:10.1016/j.beem.2019.101371. PMID 31866206. PMC7078033. Narrative review, not a guideline.' },
    { num: 15, text: 'Freda PU, Beckers AM, Katznelson L, Molitch ME, et al. Pituitary incidentaloma: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2011;96(4):894-904. doi:10.1210/jc.2010-1048. PMID 21474686. PMC5393422.' },
    { num: 16, text: 'Rajasekaran S, Vanderpump M, Baldeweg S, et al. UK guidelines for the management of pituitary apoplexy. Clin Endocrinol (Oxf). 2011;74(1):9-20. doi:10.1111/j.1365-2265.2010.03913.x. PMID 21044119. Cited for the existence of the Pituitary Apoplexy Score, as described in reference 13.' },
];
export const PITUITARY_EMERGENCIES_NODE_COUNT = PITUITARY_EMERGENCIES_NODES.length;
