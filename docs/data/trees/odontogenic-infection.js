// myMedKitt: Odontogenic Facial Infection (ENT). Airway first -> Which space -> Drain and image -> Antibiotics -> Disposition
// Facts come from the sources in ODONTOGENIC_INFECTION_CITATIONS only. Secondary reproductions are labeled in the text.
// Flynn severity points: only rows on which two secondary reproductions (Neal 2022 table, Iwata 2025 table) agree are used.
// Airway signs are cohort associations, not a validated rule. No millimetre cut-off for trismus is given because none is validated.
// ADA 2019 regimens were re-checked against the raw PMC page. Doses of IV drugs come from FDA labels; the drug CHOICE comes from the PEG guideline.
export const ODONTOGENIC_INFECTION_CRITICAL_ACTIONS = [
    { text: 'Muffled voice, drooling, raised floor of mouth, stridor or cannot swallow: treat as an airway patient, sit upright, senior airway operator and OMFS or ENT now', nodeId: 'odi-airway' },
    { text: 'Drain the pus and treat the tooth: source control is the treatment, antibiotics only support it', nodeId: 'odi-source' },
    { text: 'Tooth pain without swelling: no antibiotic, treat the pain and send to dental care', nodeId: 'odi-toothache' },
    { text: 'Eyelid swelling, bulging eye or painful eye movement with a dental or facial infection: emergency imaging and admission', nodeId: 'odi-upper' },
    { text: 'Trismus, floor of mouth, several spaces, toxic or cannot swallow: IV antibiotics, drainage in theatre, admit', nodeId: 'odi-abx-iv' },
];
export const ODONTOGENIC_INFECTION_NODES = [
    {
        id: 'odi-start',
        type: 'question',
        module: 1,
        title: 'Odontogenic Infection',
        body: `[Odontogenic Infection Steps](#/info/odi-steps) | [Stop: do not](#/info/odontogenic-infection-stop)

**ALSO SEARCHED AS:** dental abscess, facial swelling from a tooth, Ludwig angina, facial space infection, swollen cheek, trismus.

**LOOK AT THE AIRWAY BEFORE THE TOOTH.** Most swollen cheeks need a tooth treated or an abscess drained. A few have trismus, a raised floor of mouth and a muffled voice and can lose the airway [4][5].

**CHECK NOW:**
- Voice muffled, drooling, cannot swallow saliva, stridor
- Tongue pushed up, floor of mouth firm, under-chin swelling
- Cannot open the mouth (trismus)
- Fever, fast pulse or low BP: [sepsis](#/tree/sepsis)
- Eyelid swelling, bulging eye, double vision`,
        options: [
            { label: 'Any airway sign', description: 'Voice, drooling, floor of mouth, stridor, cannot swallow', next: 'odi-airway', urgency: 'critical' },
            { label: 'Eyelid swelling, bulging eye or eye-movement pain', description: 'Spread to the orbit or cavernous sinus', next: 'odi-upper', urgency: 'critical' },
            { label: 'Child under 18', description: 'The adult dental guideline does not cover children', next: 'odi-peds', urgency: 'urgent' },
            { label: 'Immunocompromised or diabetic', description: 'The adult dental guideline excludes immunocompromised adults', next: 'odi-immuno', urgency: 'urgent' },
            { label: 'Swelling, airway looks safe', description: 'Work out which space', next: 'odi-where' },
            { label: 'Toothache, no swelling', description: 'No antibiotic', next: 'odi-toothache' },
        ],
        citation: [4, 5],
        summary: 'Airway, floor of mouth, trismus, voice, swallowing and sepsis come before the tooth.',
        safetyLevel: 'critical',
    },
    {
        id: 'odi-airway',
        type: 'info',
        module: 1,
        title: 'Airway Threatened',
        body: `**TREAT AS AN AIRWAY PATIENT.** Sit the patient upright, give oxygen, monitor, and call the most experienced airway operator and OMFS or ENT now. Do not lie them flat or send them to CT unaccompanied [4][7].

**COHORTS:** floor-of-mouth and oropharyngeal oedema, fever and trismus predicted a complex course (ICU, tracheotomy) [12]; dysphagia raised tracheostomy risk (OR 6.9) [8]. Dyspnea and stridor did not predict difficult intubation, but only 12 and 4 patients had them [9]. No single sign clears the airway: [Airway Risk](#/calculator/odi-airway-risk).

**TRISMUS: plan for a hard airway.** The data do not settle it: one study of 361 calls it a predictor, but its own table points the other way and only 13 patients opened normally [9]. Opening rose after induction in 17 of 17 measured [8]. Do not count on that. Awake fibreoptic and video laryngoscopy were used [4][11]. No millimetre cut-off is validated.

**PLAN:** the airway operator picks the technique, with a front-of-neck plan and a surgeon ready to drain once the airway is secure. See [airway algorithm](#/tree/deep-neck-infection/node/dni-airway-algorithm), [Ludwig angina](#/tree/deep-neck-infection/node/dni-ludwig).`,
        next: 'odi-severe',
        citation: [4, 7, 8, 9, 11, 12],
        summary: 'Upright, monitored, senior airway operator and surgeon now; no single sign clears the airway.',
        safetyLevel: 'critical',
    },
    {
        id: 'odi-where',
        type: 'question',
        module: 2,
        title: 'Which Space',
        body: `**WHERE IS THE SWELLING?** The tooth gives the likely route and the exam gives the space. A lower molar can break through the inner jaw above the mylohyoid (sublingual space) or below it (submandibular space), or through the outer jaw (vestibule or buccal space) [4][25]. Upper teeth most often spread to the buccal space [30]. The [Space Finder](#/calculator/odi-space-finder) matches tooth and findings. No source maps every tooth, so the finding outranks the tooth.

**SPACES AND POINTS:** see [Spaces](#/info/odi-spaces). A higher count of involved spaces went with a harder airway and a more severe course in cohorts [6][31].`,
        options: [
            { label: 'Gum or vestibule swelling only, opens fully, no fever', description: 'Localized abscess', next: 'odi-local' },
            { label: 'Cheek, jaw-angle or under-jaw swelling, mouth opens partly', description: 'One or two spaces, airway safe', next: 'odi-moderate', urgency: 'urgent' },
            { label: 'Trismus, floor of mouth, neck swelling, trouble swallowing or toxic', description: 'Deep or several spaces', next: 'odi-severe', urgency: 'critical' },
            { label: 'No swelling, tooth pain only', description: 'No antibiotic', next: 'odi-toothache' },
        ],
        citation: [4, 6, 25, 30, 31],
        summary: 'Tooth gives the route, the exam gives the space; the finding outranks the tooth.',
    },
    {
        id: 'odi-toothache',
        type: 'info',
        module: 2,
        title: 'Tooth Pain Without Swelling',
        body: `**NO ANTIBIOTIC.** Irreversible pulpitis, with or without symptomatic apical periodontitis: do not prescribe, refer for dental treatment and monitor (strong recommendation, low certainty). Necrotic pulp with symptomatic apical periodontitis: suggest no antibiotic, with a delayed prescription only if dental care cannot be done (conditional, very low certainty) [1].

**WHY:** the panel found likely negligible benefit and probably large harms from antibiotics for these conditions in immunocompetent adults [1].

**DO:** treat the pain ([next](#/node/odi-pain)), arrange dental treatment, and give return triggers. Local anaesthetic infiltration for temporary relief is in [dental nerve blocks](#/tree/dental-nerve-blocks). The full toothache work-up is in [dental pain hub](#/tree/dental-pain-hub).`,
        next: 'odi-pain',
        citation: [1],
        summary: 'Pulpitis and apical periodontitis without swelling: no antibiotic; treat the pain and refer.',
    },
    {
        id: 'odi-local',
        type: 'question',
        module: 2,
        title: 'Localized Vestibular Abscess',
        body: `**DRAIN IT AND FIX THE TOOTH.** Incision and drainage is strongly recommended for abscesses (IDSA, high quality) [3]. Definitive dental treatment means root canal debridement, incision for drainage or extraction, ideally the same visit [1].

**NUMBING:** the inferior alveolar block fails in about 30 to 45% of endodontic cases even with correct technique, and infection is a listed cause of anaesthetic failure [28]. No source gave an infiltration technique for draining a vestibular abscess. See [dental nerve blocks](#/tree/dental-nerve-blocks/node/dnb-ianb).

**CULTURE:** not needed in a localized infection with source control [4].

**ASK:** fever, malaise, tender nodes or spread beyond the gum means it is not localized [1].`,
        options: [
            { label: 'Well, opens fully, no spread', description: 'Source control, no antibiotic', next: 'odi-source' },
            { label: 'Fever, malaise or spread beyond the gum', description: 'Treat as spreading infection', next: 'odi-moderate', urgency: 'urgent' },
        ],
        citation: [1, 3, 4, 28],
        summary: 'Drain and treat the tooth; antibiotics only when there is systemic involvement.',
    },
    {
        id: 'odi-moderate',
        type: 'info',
        module: 2,
        title: 'One or Two Spaces, Airway Safe',
        body: `**CHEEK, JAW ANGLE, UNDER-JAW OR TEMPLE SWELLING WITH SOME TRISMUS.** Buccal is the commonest single space; submandibular the commonest in multi-space disease [4]. Each extra involved space raised the odds of a severe course (OR 1.72 per space) [31].

**DO NOW:**
- Re-check voice, swallowing and floor of mouth, and repeat it
- IV access, glucose, labs and a sepsis screen ([sepsis](#/tree/sepsis))
- Diabetes raised the odds of a severe infection (OR 3.2) [26]
- Call OMFS, ENT or a dental surgeon today: this needs drainage and tooth treatment
- Contrast CT if a deep collection is suspected or the exam is unreliable

Flynn points for these spaces are in [Spaces](#/info/odi-spaces). The score is not a validated ED rule.`,
        next: 'odi-ct',
        citation: [4, 26, 31],
        summary: 'Spreading infection beyond the gum: same-day surgical review, drainage and tooth treatment.',
        safetyLevel: 'warning',
    },
    {
        id: 'odi-severe',
        type: 'info',
        module: 2,
        title: 'Deep or Several Spaces',
        body: `**TRISMUS, FLOOR OF MOUTH, NECK SWELLING, TROUBLE SWALLOWING, TOXIC OR CREPITUS.** Spread can reach the lateral pharyngeal, retropharyngeal and danger spaces, then the mediastinum [4].

**DO NOW:**
- [Airway](#/node/odi-airway) first, then IV access and a sepsis screen ([sepsis](#/tree/sepsis))
- Cultures: always warranted in severe infection and in the immunosuppressed [4]
- IV antibiotics ([IV choices](#/node/odi-abx-iv)) and an OMFS or ENT surgeon for drainage
- Gas or fascial enhancement on CT with a toxic patient: think [necrotizing fasciitis](#/tree/necrotizing-fasciitis/node/nf-head-neck) (about 1% of severe odontogenic infections, 30% mortality in diabetics) [4]
- Higher CRP and WBC went with a difficult airway [5]; more involved spaces on CT went with longer stay and ICU admission [15]

Complications and mortality in the sources: descending mediastinitis 25 to 40%, Ludwig angina now about 4 to 8% [4].`,
        next: 'odi-ct',
        citation: [4, 5, 15],
        summary: 'Airway, sepsis screen, cultures, IV antibiotics and surgical drainage.',
        safetyLevel: 'critical',
    },
    {
        id: 'odi-ct',
        type: 'info',
        module: 3,
        title: 'CT: When and What It Can Miss',
        body: `**NO VALIDATED RULE says who needs CT.** Hospital series use contrast CT when a deep space is suspected: trismus, floor-of-mouth or neck swelling, trouble swallowing, no response to treatment or an exam that cannot be trusted [15]. Scan only when the airway is protected and a clinician stays with the patient; if not, see [Airway](#/node/odi-airway).

**WHAT CT ADDS:** spaces involved, midline crossing (OR 3.3), extension to or below the hyoid (OR 2.4), a compromised airway (OR 5.6) for postoperative ventilation [7]. Gas on CT (27% of 321) went with a longer stay (5.9 versus 3.3 days) and more repeat drainage [38].

**WHAT CT CAN MISS:** pooled positive predictive value for abscess versus cellulitis was 0.83, but sensitivity and specificity are unreliable and rim, size and air overlap between the two [14]. In children CT versus surgery had sensitivity 68% and specificity 56% [29]. A scan read as cellulitis does not rule out pus: the exam and the course decide.`,
        next: 'odi-source',
        citation: [7, 14, 15, 29, 38],
        summary: 'CT after the airway is safe; it cannot rule pus in or out on its own.',
    },
    {
        id: 'odi-source',
        type: 'info',
        module: 3,
        title: 'Source Control',
        body: `**DRAIN THE PUS AND DEAL WITH THE TOOTH.** Source control is the main treatment and the main success factor; antibiotics support it [1][34].

- **Drainage:** intraoral when reachable. Under general anaesthesia when trismus blocks access, with neck incisions in some [9].
- **Tooth:** extract or treat the canal promptly. Waiting more than 3 days to extract went with mediastinitis in 3 of 3, ICU stay in 40% and more operations (68 patients) [13]. Early extraction went with a shorter stay (277 patients) [33].
- **Pus for culture** in any severe infection and in the immunosuppressed [4].
- **Dental follow-up:** the ADA says urgent, not a number of hours [1].

If the patient cannot get dental treatment today, the antibiotic question changes: see [antibiotics](#/node/odi-abx-q).`,
        next: 'odi-abx-q',
        citation: [1, 4, 9, 13, 33, 34],
        summary: 'Drain and treat the tooth early; delay of extraction beyond 3 days did worse.',
    },
    {
        id: 'odi-abx-q',
        type: 'question',
        module: 4,
        title: 'Does This Patient Need an Antibiotic',
        body: `**NOT ROUTINELY.** When definitive dental treatment is done the same day, do not add an antibiotic for a localized abscess (ADA 2019, strong, very low certainty) [1].

**PRESCRIBE** for systemic involvement: fever, malaise, tender nodes or fascial space spread. Oral amoxicillin or penicillin VK with urgent dental treatment [1]. If dental treatment is not available, the ADA suggests prescribing for a localized abscess with urgent referral (conditional) [1].

**IV** when the airway is at risk, several spaces, trismus, toxic or cannot swallow. Short courses after drainage are generally effective: 2 to 5 days in nine heterogeneous studies [34]. See the [Antibiotics](#/info/odi-antibiotics) page.`,
        options: [
            { label: 'Localized, treated today, no systemic signs', description: 'No antibiotic', next: 'odi-pain' },
            { label: 'Localized, no drainage or dental treatment available today', description: 'Prescribe with urgent referral', next: 'odi-abx-oral', urgency: 'urgent' },
            { label: 'Systemic signs, one space, swallows, reliable', description: 'Oral antibiotic and urgent dental care', next: 'odi-abx-oral', urgency: 'urgent' },
            { label: 'Trismus, floor of mouth, several spaces, toxic or cannot swallow', description: 'IV antibiotic and surgery', next: 'odi-abx-iv', urgency: 'critical' },
        ],
        citation: [1, 34],
        summary: 'No adjunct antibiotic after same-day drainage; oral for systemic signs; IV for deep disease.',
    },
    {
        id: 'odi-abx-oral',
        type: 'question',
        module: 4,
        title: 'Oral Antibiotic',
        body: `**ADULT, IMMUNOCOMPETENT** [1]:
- **[Amoxicillin](#/drug/amoxicillin/odontogenic oral)** 500 mg three times a day, 3 to 7 days (preferred), or **[penicillin VK](#/drug/penicillin-v-potassium/odontogenic oral)** 500 mg four times a day
- Allergy **without** anaphylaxis, angioedema or hives: **[cephalexin](#/drug/cephalexin/odontogenic oral)** 500 mg four times a day
- Allergy **with** anaphylaxis, angioedema or hives: **[clindamycin](#/drug/clindamycin/odontogenic oral)** 300 mg four times a day, or **[azithromycin](#/drug/azithromycin/odontogenic oral)** 500 mg day 1 then 250 mg daily for 4 days

About 10% report a penicillin allergy and under 1% are truly allergic: ask what happened [1]. Clindamycin carries a boxed warning for C. difficile colitis; resistance ran 11 to 52% across series [22][35].

**REVIEW IN 3 DAYS.** Stop 24 hours after symptoms resolve [1].`,
        options: [
            { label: 'Starting an antibiotic now', description: 'Treat pain, set return triggers', next: 'odi-pain' },
            { label: 'Already on one, no better or worse', description: 'Oral failure', next: 'odi-abx-fail', urgency: 'urgent' },
        ],
        citation: [1, 22, 35],
        summary: 'Amoxicillin 500 mg three times a day for 3 to 7 days; cephalexin or clindamycin for allergy.',
    },
    {
        id: 'odi-abx-fail',
        type: 'question',
        module: 4,
        title: 'Oral Antibiotic Failed',
        body: `**NO IMPROVEMENT OR WORSE.** First ask whether pus is undrained or a deeper space is involved: that needs a surgeon and imaging, not a broader pill [1].

**ADA STEP FOR A STABLE PATIENT** [1]:
- No allergy: **add [metronidazole](#/drug/metronidazole/odontogenic oral)** 500 mg three times a day for 7 days, or **switch to [amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/odontogenic oral)** 500/125 mg three times a day for 7 days
- Allergic (cephalexin, azithromycin or clindamycin failed): add metronidazole 500 mg three times a day for 7 days

Cephalexin has poorly described anaerobic activity: add metronidazole early if the response is slow [1]. If the course is worse, spreading, or the patient cannot swallow, the ADA says send for emergent evaluation [1].`,
        options: [
            { label: 'Stable, one space, swallows', description: 'Broaden orally and follow up', next: 'odi-pain' },
            { label: 'Worse, spreading, trismus or cannot swallow', description: 'IV antibiotic and surgery', next: 'odi-abx-iv', urgency: 'critical' },
        ],
        citation: [1],
        summary: 'Add metronidazole or switch to amoxicillin-clavulanate; deeper disease goes to IV and surgery.',
    },
    {
        id: 'odi-abx-iv',
        type: 'info',
        module: 4,
        title: 'IV Antibiotics',
        body: `**CHOICE:** the German PEG guideline names an aminopenicillin with a beta-lactamase inhibitor, or clindamycin [20]. Flynn's series gave IV penicillin, clindamycin if allergic, with prompt drainage; penicillin failed in 21% and 19% of isolates were penicillin-resistant [18].

- **[Ampicillin-sulbactam](#/drug/ampicillin-sulbactam/head and neck infection)** 3 g IV every 6 hours, over 15 to 30 minutes (label range 1.5 to 3 g) [21]
- Penicillin allergy: **[clindamycin](#/drug/clindamycin/odontogenic iv)** 600 mg IV every 8 hours (IDSA table; label 1,200 to 2,700 mg a day for more severe infection) [3][22]
- Add **[vancomycin](#/drug/vancomycin/sepsis mrsa coverage)** for MRSA risk with SIRS or impaired host defences (IDSA) [3]
- Metronidazole is used with a cephalosporin or penicillin in cavernous sinus disease: [metronidazole](#/drug/metronidazole/odontogenic iv) [23][27]

**Ludwig angina or deep neck disease:** use the regimen in [Ludwig angina](#/tree/deep-neck-infection/node/dni-ludwig), not clindamycin alone. Clindamycin resistance ran 11 to 52% [35]. Culture the pus. No adult IV-to-oral rule or IV duration found.`,
        next: 'odi-steroid',
        citation: [3, 18, 20, 21, 22, 23, 27, 35],
        summary: 'Ampicillin-sulbactam 3 g IV every 6 hours; clindamycin if allergic; culture the pus.',
        safetyLevel: 'warning',
    },
    {
        id: 'odi-steroid',
        type: 'info',
        module: 4,
        title: 'Steroids: What the Evidence Is',
        body: `**NOT ROUTINE. NO GRADED SUPPORT FOR AIRWAY EDEMA.**

- A 2026 meta-analysis of 15 comparative studies (3 randomized; only 5 odontogenic) found a hospital stay shorter by 1.6 days with steroids, low certainty, wide variability (I-squared 99%). Surgery, ICU and airway compromise were not significantly different [16].
- Cohorts inside it conflict: a UK cohort of 1,002 had more airway compromise and longer stay with steroids (likely confounded by severity); a US cohort of 240 found no benefit [16].
- Only RCT in ED periapical abscess (73 adults): one oral dose gave less pain at 12 hours, no difference at 24 to 72 hours [17].
- No source gave a graded dose for airway oedema in odontogenic infection.

Giving a steroid is a decision for the treating surgical and airway team. Do not give one in place of securing the airway or draining pus. No dose is stated here.`,
        next: 'odi-pain',
        citation: [16, 17],
        summary: 'Low-certainty benefit on stay only; confounded cohorts; no graded evidence for airway edema.',
    },
    {
        id: 'odi-pain',
        type: 'info',
        module: 4,
        title: 'Pain Control',
        body: `**ADA 2024 DENTAL PAIN GUIDELINE (adults, conditional, low certainty)** [2]:
- Start with an NSAID, alone or with acetaminophen: **[ibuprofen](#/drug/ibuprofen/dental pain)** 400 mg or **[naproxen sodium](#/drug/naproxen/dental pain)** 440 mg, with or without **[acetaminophen](#/drug/acetaminophen/dental pain)** 500 mg
- NSAID contraindicated: acetaminophen 1,000 mg alone
- Daily maximums: ibuprofen 2,400 mg, naproxen sodium 1,100 mg, acetaminophen 4,000 mg
- How often (drug labels, as needed) [39]: ibuprofen every 4 to 6 hours, naproxen sodium every 12 hours, acetaminophen every 6 hours
- Opioid only if the above fails or is contraindicated: lowest dose, fewest tablets, rarely beyond 3 days; no just-in-case opioids

**NUMBING:** short-acting 2% lidocaine with epinephrine or 4% articaine gives temporary relief; 0.5% bupivacaine or 4% articaine for longer relief (conditional, very low certainty). Infected tissue may not numb well [2][28].

Before an NSAID check kidney function, bleeding or ulcer history, anticoagulants and pregnancy. Avoid NSAIDs from about 20 weeks; use acetaminophen.`,
        next: 'odi-dispo',
        citation: [2, 28, 39],
        summary: 'NSAID with or without acetaminophen first; opioid only as a short last step.',
    },
    {
        id: 'odi-dispo',
        type: 'question',
        module: 5,
        title: 'Disposition',
        body: `**CHOOSE THE LEVEL OF CARE.** Admission signs in the series: dyspnea, stridor, dysphagia, trismus, crepitus, raised WBC or CRP, fever, several spaces, older age with disease [13][36][37].

ICU or airway-secured care: CT airway narrowing, midline crossing, hyoid-level extension, parapharyngeal or retropharyngeal collection, laryngeal oedema, dyspnea, high CRP, Flynn score of 5 or more [5][6][7][10]. The score is not a validated ED rule.`,
        options: [
            { label: 'Airway at risk or secured', description: 'ICU or monitored bed with surgeon', next: 'odi-dispo-icu', urgency: 'critical' },
            { label: 'Needs IV antibiotic or theatre', description: 'Admit under surgery', next: 'odi-dispo-admit', urgency: 'urgent' },
            { label: 'Systemic signs, oral antibiotic, dental follow-up', description: 'Home with antibiotic', next: 'odi-dispo-home-abx' },
            { label: 'Localized or toothache, no antibiotic', description: 'Home with dental care', next: 'odi-dispo-home' },
        ],
        citation: [5, 6, 7, 10, 13, 36, 37],
        summary: 'Level of care follows airway findings, spaces and ability to swallow.',
    },
    {
        id: 'odi-dispo-icu',
        type: 'result',
        module: 5,
        title: 'ICU or Monitored Airway Bed',
        body: `**ADMIT TO A BED WHERE THE AIRWAY CAN BE WATCHED AND SECURED.** Senior airway operator and OMFS or ENT stay involved. Drain in theatre once the airway is secured. IV antibiotics as in [IV choices](#/node/odi-abx-iv).

- Repeat voice, swallowing, floor of mouth and breathing often
- Do not give sedatives without an airway plan
- Pus for culture; sepsis care per [sepsis](#/tree/sepsis)`,
        recommendation: 'ICU or monitored airway bed with surgeon, airway operator and IV antibiotics.',
        confidence: 'recommended',
        citation: [4, 5, 7, 10],
        summary: 'Airway at risk: monitored bed, secure airway, drain in theatre.',
        safetyLevel: 'critical',
    },
    {
        id: 'odi-dispo-admit',
        type: 'result',
        module: 5,
        title: 'Admit for IV Antibiotics and Surgery',
        body: `**ADMIT UNDER OMFS OR ENT.** IV antibiotic, drainage and tooth treatment, culture, glucose control in diabetics.

- Review at least daily for new trismus, voice change or spread
- No adult IV-to-oral switch rule and no IV duration were found in the sources: the surgical team decides
- Source control is not delayed for the antibiotic`,
        recommendation: 'Admit for IV antibiotic, drainage and tooth treatment.',
        treatment: {
            firstLine: { drug: 'Ampicillin-sulbactam', dose: '3 g (2 g + 1 g)', route: 'IV over 15 to 30 minutes', frequency: 'every 6 hours', duration: 'Set by the surgical team; no adult IV duration was found in the sources', confidence: 'standard' },
            pcnAllergy: { drug: 'Clindamycin', dose: '600 mg', route: 'IV', frequency: 'every 8 hours', duration: 'Set by the surgical team', notes: 'Boxed warning for C. difficile colitis. Resistance 11 to 52% across series.', confidence: 'caution' },
            monitoring: 'Airway checks, temperature, renal function, glucose, culture results and CRP. Reassess at 48 hours.',
        },
        confidence: 'recommended',
        citation: [3, 18, 20, 21, 22, 35],
        summary: 'Admit under surgery with IV ampicillin-sulbactam or clindamycin and drainage.',
        safetyLevel: 'warning',
    },
    {
        id: 'odi-dispo-home-abx',
        type: 'result',
        module: 5,
        title: 'Home With an Oral Antibiotic',
        body: `**FOR A WELL ADULT WITH ONE SPACE, SYSTEMIC SIGNS, SWALLOWING AND A DENTAL PLAN.** Start the antibiotic, treat the pain, arrange urgent dental treatment and review in 3 days [1].

**RETURN NOW FOR:** muffled voice, drooling or trouble swallowing or breathing, can't open the mouth wider, swelling under the jaw, tongue or neck, fever, eye swelling or double vision, no better in 3 days [1][4].

Stop the antibiotic 24 hours after symptoms resolve [1].`,
        recommendation: 'Oral antibiotic, pain control, urgent dental treatment and review at 3 days.',
        treatment: {
            firstLine: { drug: 'Amoxicillin', dose: '500 mg', route: 'PO', frequency: 'three times a day', duration: '3 to 7 days; stop 24 hours after symptoms resolve', confidence: 'standard' },
            pcnAllergy: { drug: 'Cephalexin (allergy without anaphylaxis, angioedema or hives)', dose: '500 mg', route: 'PO', frequency: 'four times a day', duration: '3 to 7 days', confidence: 'standard' },
            otherOption: { drug: 'Clindamycin (allergy with anaphylaxis, angioedema or hives)', dose: '300 mg', route: 'PO', frequency: 'four times a day', duration: '3 to 7 days', notes: 'Azithromycin 500 mg day 1 then 250 mg daily for 4 days is the ADA alternative. Clindamycin carries a boxed warning for C. difficile colitis.', confidence: 'caution' },
            failure: { drug: 'Add metronidazole', dose: '500 mg', route: 'PO', frequency: 'three times a day', duration: '7 days (or switch to amoxicillin-clavulanate 500/125 mg three times a day for 7 days if not allergic)', confidence: 'standard' },
            monitoring: 'Review within 3 days by visit or phone. Worse or deeper-space concern: emergent evaluation.',
        },
        confidence: 'recommended',
        citation: [1, 4],
        summary: 'Amoxicillin 500 mg three times a day for 3 to 7 days with urgent dental care and 3-day review.',
    },
    {
        id: 'odi-dispo-home',
        type: 'result',
        module: 5,
        title: 'Home With Dental Care, No Antibiotic',
        body: `**LOCALIZED ABSCESS DRAINED, OR TOOTHACHE WITHOUT SWELLING.** Pain control, dental treatment and return triggers. No antibiotic [1].

**RETURN NOW FOR:** swelling that spreads to the cheek, jaw, under the chin or neck; fever; trouble opening the mouth, swallowing or breathing; muffled voice; eye swelling [1][4].

If dental care cannot be arranged, the ADA suggests a delayed prescription for pulp necrosis with symptomatic apical periodontitis, and a prescription with urgent referral for a localized abscess [1].`,
        recommendation: 'No antibiotic. Treat pain, arrange dental treatment and give return triggers.',
        confidence: 'recommended',
        citation: [1, 4],
        summary: 'No antibiotic when dental treatment is done; clear return triggers.',
    },
    {
        id: 'odi-upper',
        type: 'result',
        module: 2,
        title: 'Spread to the Orbit or Cavernous Sinus',
        body: `**EYELID SWELLING, BULGING EYE, PAINFUL OR LIMITED EYE MOVEMENT, DOUBLE VISION, HEADACHE OR DROWSINESS WITH A DENTAL OR FACIAL INFECTION.** Emergency. Orbital and periorbital oedema, chemosis, proptosis and ophthalmoplegia are the signs of cavernous sinus involvement [4].

- Spread is by the maxillary sinus and facial veins; odontogenic cases are under 10% of septic cavernous sinus thrombosis, most come from sinusitis [4]
- Admit, urgent contrast CT or MRI per [orbital cellulitis](#/tree/orbital-cellulitis/node/orbital-spa), [cavernous sinus thrombosis](#/tree/orbital-cellulitis/node/orbital-cst), [double vision](#/tree/diplopia/node/diplopia-cavernous) and [CVST](#/tree/cvst)
- Series regimen: a cephalosporin or penicillin plus metronidazole, antifungal cover if immunocompromised or poorly controlled diabetes [27]. The PEG guideline considers ceftriaxone plus metronidazole plus linezolid first choice for intracranial complications, 30 to 60 days with drainage [20]
- Source control of the tooth and sinus by OMFS and ENT`,
        recommendation: 'Emergency imaging, admission, IV antibiotics and drainage of the source with ophthalmology, ENT and neurosurgery.',
        confidence: 'recommended',
        citation: [4, 20, 27],
        summary: 'Eye signs with a dental or facial infection: emergency imaging, admission and specialist care.',
        safetyLevel: 'critical',
    },
    {
        id: 'odi-peds',
        type: 'result',
        module: 5,
        title: 'Child Under 18',
        body: `**THE ADA 2019 GUIDELINE DOES NOT COVER CHILDREN.** It also excludes immunocompromised adults [1]. Do not use its regimens or its "no antibiotic" rules for a child.

- A scoping review found oral amoxicillin the most recommended first line, then penicillin V; IV penicillin is the commonest inpatient drug; metronidazole is added for severe disease; evidence is low quality and no diagnostic criteria are validated [19]
- Duration: 3 to 5 days beyond resolution, usually 5 to 7 (AAPD, IAPD); UK 5 days [19]
- Allergy options vary by guideline (macrolide, clindamycin, oral cephalosporin); tetracyclines avoided under age 8 [19]
- In 120 drained children the canine fossa abscess was the commonest diagnosis (43%) and a primary upper molar the commonest source [32]
- Deep space, trismus, airway signs or not drinking: treat as above, admit, [children's soft tissue infection](#/tree/peds-ssti). CT versus surgery in children: sensitivity 68%, specificity 56% [29]
- Label doses: [amoxicillin](#/drug/amoxicillin/odontogenic pediatric), [ampicillin-sulbactam](#/drug/ampicillin-sulbactam/pediatric head and neck) [21][24]`,
        recommendation: 'Child: adult dental guideline does not apply. Drain, treat the source, pediatric dosing and a low threshold to admit.',
        confidence: 'consider',
        citation: [1, 19, 21, 24, 29, 32],
        summary: 'The adult guideline excludes children; evidence is low quality; deep disease is admitted.',
        safetyLevel: 'warning',
    },
    {
        id: 'odi-immuno',
        type: 'result',
        module: 5,
        title: 'Immunocompromised or Diabetic',
        body: `**Upper jaw or cheek swelling, numbness, pale or black tissue, or an eye sign:** treat as possible [mucormycosis](#/tree/mucormycosis) now. Look at the nose and palate and test cheek sensation. A bad tooth does not clear it.

**THE ADA 2019 GUIDELINE EXCLUDES IMMUNOCOMPROMISED ADULTS** (HIV with an AIDS-defining illness, cancer, transplant, immunosuppressant drugs) [1]. Do not use its "no antibiotic" rules.

- Culture every infection of this kind; atypical organisms are possible [4]
- Diabetes: OR 3.2 for a severe odontogenic infection, and higher Flynn scores (6.5 versus 4.8) [26]
- Cervical necrotizing fasciitis mortality 30% in diabetics: [necrotizing fasciitis](#/tree/necrotizing-fasciitis/node/nf-head-neck) [4]
- MRSA-active therapy for abscess with markedly impaired host defences or SIRS (IDSA strong, low): [vancomycin](#/drug/vancomycin/sepsis mrsa coverage) [3]
- Antifungal cover is considered in cavernous sinus disease with immunocompromise or poorly controlled diabetes [27]
- Low threshold for admission, IV antibiotics ([IV choices](#/node/odi-abx-iv)), CT and surgical drainage`,
        recommendation: 'Immunocompromised or diabetic: culture, low threshold to admit, IV antibiotic, imaging and early drainage.',
        confidence: 'consider',
        citation: [1, 3, 4, 26, 27],
        summary: 'The adult guideline excludes immunocompromised adults; culture, admit early and drain.',
        safetyLevel: 'warning',
    },
];
export const ODONTOGENIC_INFECTION_NODE_COUNT = ODONTOGENIC_INFECTION_NODES.length;
export const ODONTOGENIC_INFECTION_MODULE_LABELS = ['Airway First', 'Which Space', 'Drain and Image', 'Antibiotics', 'Disposition'];
export const ODONTOGENIC_INFECTION_CITATIONS = [
    { num: 1, text: 'Lockhart PB, Tampi MP, Abt E, et al. Evidence-based clinical practice guideline on antibiotic use for the urgent management of pulpal- and periapical-related dental pain and intraoral swelling: a report from the American Dental Association. J Am Dent Assoc. 2019;150(11):906-921. doi:10.1016/j.adaj.2019.08.020. PMID 31668170. https://pmc.ncbi.nlm.nih.gov/articles/PMC8270006/' },
    { num: 2, text: 'Carrasco-Labra A, Polk DE, Urquhart O, et al. Evidence-based clinical practice guideline for the pharmacologic management of acute dental pain in adolescents, adults, and older adults. J Am Dent Assoc. 2024;155(2). doi:10.1016/j.adaj.2023.10.009. PMID 38325969. https://pmc.ncbi.nlm.nih.gov/articles/PMC10919895/' },
    { num: 3, text: 'Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10-e52. doi:10.1093/cid/ciu296. PMID 24947530.' },
    { num: 4, text: 'Neal TW, Schlieve T. Complications of severe odontogenic infections: a review. Biology (Basel). 2022;11(12):1784. doi:10.3390/biology11121784. PMID 36552293. https://pmc.ncbi.nlm.nih.gov/articles/PMC9775288/ (secondary review; reproduces the Flynn severity score table).' },
    { num: 5, text: 'Iwata E, Inokuchi G, Kawakami M, et al. Predictive factors in difficult postoperative airway management of severe odontogenic deep neck infection. Odontology. 2025. doi:10.1007/s10266-024-01041-w. PMID 39673651. https://pmc.ncbi.nlm.nih.gov/articles/PMC12178960/ (reproduces the Flynn severity score table).' },
    { num: 6, text: 'Neal TW, Carr BR, Schlieve T. Are higher odontogenic infection severity scores associated with difficult intubations? Oral Maxillofac Surg. 2024. doi:10.1007/s10006-023-01168-0. PMID 37326786. (abstract read)' },
    { num: 7, text: 'Rautaporras N, Uittamo J, Furuholm J, Marinescu Gava M, Snall J. Deep odontogenic infections: computed tomography imaging-based spreading routes and risk for airway obstruction. J Stomatol Oral Maxillofac Surg. 2023. doi:10.1016/j.jormas.2023.101424. PMID 36781108. (abstract read)' },
    { num: 8, text: 'Hennocq Q, Plantin S, Salettes R, et al. Prognostic factors for tracheostomy in patients with cervicofacial cellulitis. J Stomatol Oral Maxillofac Surg. 2026. doi:10.1016/j.jormas.2026.102838. PMID 42128348.' },
    { num: 9, text: 'Sakkas A, Weiss C, Zink W, et al. Airway management of orofacial infections originating in the mandible. J Pers Med. 2023;13(6):950. doi:10.3390/jpm13060950. PMID 37373939. https://pmc.ncbi.nlm.nih.gov/articles/PMC10304000/' },
    { num: 10, text: 'Riekert M, Kreppel M, Zoller JE, Zirk M, Annecke T, Schick VC. Severe odontogenic deep neck space infections: risk factors for difficult airways and ICU admissions. Oral Maxillofac Surg. 2019. doi:10.1007/s10006-019-00770-5. PMID 31115831. (abstract read)' },
    { num: 11, text: 'Azem K, Kashkush A, Zribi B, et al. Airway management and outcomes in surgical drainage of severe odontogenic infections: a retrospective cohort study. Braz J Anesthesiol. 2026. doi:10.1016/j.bjane.2026.844756. PMID 42035916. https://pmc.ncbi.nlm.nih.gov/articles/PMC13202563/' },
    { num: 12, text: 'Pham Dang N, Delbet-Dupas C, Mulliez A, Devoize L, Dallel R, Barthelemy I. Five predictors affecting the prognosis of patients with severe odontogenic infections. Int J Environ Res Public Health. 2020;17(23):8917. doi:10.3390/ijerph17238917. PMID 33266250. https://pmc.ncbi.nlm.nih.gov/articles/PMC7730806/ (abstract read)' },
    { num: 13, text: 'Trevino-Gonzalez JL, Santos-Santillana KM, Cortes-Ponce JR, Gonzalez-Andrade B, Morales-Del-Angel JA. Role of early extraction of odontogenic focus in deep neck infections. Med Oral Patol Oral Cir Bucal. doi:10.4317/medoral.25536. PMID 36173714. https://pmc.ncbi.nlm.nih.gov/articles/PMC9805327/ (the paper has internal inconsistencies in some percentages)' },
    { num: 14, text: 'Hagelberg J, Pape B, Heikkinen J, Nurminen J, Mattila K, Hirvonen J. Diagnostic accuracy of contrast-enhanced CT for neck abscesses: a systematic review and meta-analysis of positive predictive value. PLoS One. 2022;17(10):e0276544. doi:10.1371/journal.pone.0276544. PMID 36288374. https://pmc.ncbi.nlm.nih.gov/articles/PMC9604924/' },
    { num: 15, text: 'da Silva RJ, Barbosa RAL, Okamura FK, Luz JGC. Computed tomography analysis of fascial space involvement demonstrates correlations with laboratory tests, length of hospital stays and admission to the intensive care unit in odontogenic infections. Braz J Otorhinolaryngol. 2022. doi:10.1016/j.bjorl.2022.04.003. PMID 35659711. https://pmc.ncbi.nlm.nih.gov/articles/PMC9756056/' },
    { num: 16, text: 'Hussain U, Abbas W, Rahman IU, et al. Clinical outcomes of adjunctive corticosteroid therapy versus standard treatment alone in patients with bacterial facial infections: a systematic review and meta-analysis. Clin Exp Dent Res. 2026. doi:10.1002/cre2.70377. PMID 42138606. https://pmc.ncbi.nlm.nih.gov/articles/PMC13178280/ (trial data inside it are secondary)' },
    { num: 17, text: 'Baumann GP, Robertson W, Guinn A, et al. The effects of dexamethasone on the time to pain resolution in dental periapical abscess. J Emerg Med. 2021. doi:10.1016/j.jemermed.2020.12.002. PMID 33483197. (abstract read)' },
    { num: 18, text: 'Flynn TR, Shanti RM, Levi MH, Adamo AK, Kraut RA, Trieger N. Severe odontogenic infections, part 1: prospective report. J Oral Maxillofac Surg. 2006;64(7). doi:10.1016/j.joms.2006.03.015. PMID 16781343. (abstract read)' },
    { num: 19, text: 'Welti R, Ravindra D, Teoh L, Sloan A, Burgner D, Silva M. The use of antibiotics in the management of odontogenic facial swellings in children and adolescents: a scoping review. J Dent. 2025. doi:10.1016/j.jdent.2024.105523. PMID 39708565.' },
    { num: 20, text: 'Olzowy B, Al-Nawas B, Havel M, Karbach J, Muller R. Calculated parenteral initial treatment of bacterial infections: infections in the ear, nose, throat and mouth and jaw area. GMS Infect Dis. 2020;8:Doc14. doi:10.3205/id000058. PMC7186809. (German PEG guideline; no milligram doses in the text read)' },
    { num: 21, text: 'UNASYN (ampicillin sodium and sulbactam sodium) prescribing information. Pfizer. FDA label via openFDA, set id 12eeb72a-403d-41be-bae4-4cb930862884, effective 2026-07-09. Adult dose: 1.5 to 3 g IV every 6 hours. Odontogenic infection is not a labeled indication.' },
    { num: 22, text: 'Cleocin Phosphate (clindamycin phosphate) injection prescribing information. FDA label via openFDA, set id 05a75685-0af5-407c-ac57-e380c882b49d, effective 2026-07-29. Adult 600 to 1,200 mg/day, more severe 1,200 to 2,700 mg/day, in 2 to 4 doses; boxed warning for C. difficile-associated diarrhea. Odontogenic infection is not a labeled indication.' },
    { num: 23, text: 'Metronidazole injection prescribing information. FDA label via openFDA, set id 49360d6f-c8b3-420e-af75-154cf7b05255, effective 2026-11-02. Anaerobic infection in adults: 15 mg/kg IV load then 7.5 mg/kg every 6 hours, maximum 4 g in 24 hours.' },
    { num: 24, text: 'Amoxicillin capsules prescribing information (Proficient Rx repackager label), DailyMed set id 66404ced-5ef4-4a31-9276-8c6f86add61c. Ear, nose, throat and skin: under 40 kg mild to moderate 25 mg/kg/day every 12 hours or 20 mg/kg/day every 8 hours, severe 45 or 40 mg/kg/day. Odontogenic infection is not a labeled indication.' },
    { num: 25, text: 'Iwata E, Obata K, Kikuta S, et al. The role of the mylohyoid line in the spread of mandibular odontogenic deep neck infection. Oral Dis. 2025. doi:10.1111/odi.70149. PMID 41261370. (abstract read)' },
    { num: 26, text: 'Bolos OC, Sorca BV, Rusu LC, Tapalaga G. Comparative assessment of the qSOFA, SII, dNLR, and OISS infection severity scores in diabetic versus non-diabetic patients with odontogenic infections. Biomedicines. 2024;12(12):2712. doi:10.3390/biomedicines12122712. PMID 39767619. (abstract read)' },
    { num: 27, text: 'van der Poel NA, Mourits MP, de Win MML, Coutinho JM, Dikkers FG. Prognosis of septic cavernous sinus thrombosis remarkably improved: a case series of 12 patients and literature review. Eur Arch Otorhinolaryngol. 2018. doi:10.1007/s00405-018-5062-9. PMID 29998385.' },
    { num: 28, text: 'Potocnik I, Bajrovic F. Failure of inferior alveolar nerve block in endodontics. Endod Dent Traumatol. 1999. doi:10.1111/j.1600-9657.1999.tb00782.x. PMID 10825834. (abstract read)' },
    { num: 29, text: 'Vural C, Gungor A, Comerci S. Accuracy of computerized tomography in deep neck infections in the pediatric population. Am J Otolaryngol. 2003. doi:10.1016/S0196-0709(03)00008-5. PMID 12761699. (abstract read; lateral and retropharyngeal infection in children)' },
    { num: 30, text: 'Moghimi M, Baart JA, Karagozoglu KH, Forouzanfar T. Spread of odontogenic infections: a retrospective analysis and review of the literature. Quintessence Int. 2013. doi:10.3290/j.qi.a29150. PMID 23479578. (abstract read)' },
    { num: 31, text: 'Bottini GB, Hitzl W, Gotzinger M, et al. Predictors of severe course in odontogenic cervicofacial infections: a prospective multicenter cohort study. J Clin Med. 2026;15(17):6930. doi:10.3390/jcm15176930. PMID 42739932. https://pmc.ncbi.nlm.nih.gov/articles/PMC13565852/ (abstract read)' },
    { num: 32, text: 'Doll C, Carl F, Neumann K, et al. Odontogenic abscess-related emergency hospital admissions: a retrospective data analysis of 120 children and young people requiring surgical drainage. Biomed Res Int. 2018. doi:10.1155/2018/3504727. PMID 30225250. https://pmc.ncbi.nlm.nih.gov/articles/PMC6129354/ (abstract read)' },
    { num: 33, text: 'Velhonoja J, Laaveri M, Soukka T, Irjala H, Kinnunen I. Deep neck space infections: an upward trend and changing characteristics. Eur Arch Otorhinolaryngol. 2020. doi:10.1007/s00405-019-05742-9. PMID 31797041. (abstract read)' },
    { num: 34, text: 'Alhudaithi AS, Almutairi FJ, Almansour AS, Aljeadi AA, Kolarkodi SH. Optimal duration of antibiotic therapy for space infections in the maxillofacial region: a systematic review. Craniomaxillofac Trauma Reconstr. 2025. doi:10.3390/cmtr18030031. PMID 40708609. (abstract and passage read). Source control as the primary success factor: Teoh L, Cheung MC, Dashper S, James R, McCullough MJ. Antibiotics (Basel). 2021;10(3):240. doi:10.3390/antibiotics10030240. PMID 33670844.' },
    { num: 35, text: 'Antibiotic resistance in severe odontogenic infection, clindamycin: Poeschl PW, et al. Oral Surg Oral Med Oral Pathol Oral Radiol Endod. 2010. doi:10.1016/j.tripleo.2009.12.039 (aerobes 18%, anaerobes 11%); Fischer M, et al. Clin Oral Investig. 2025. doi:10.1007/s00784-025-06687-6 (38.9%); Lenart M, et al. J Clin Med. 2026;15(12):4642. doi:10.3390/jcm15124642 (47 to 52%). Ranges differ by country and period.' },
    { num: 36, text: 'Park J, Lee JY, Hwang DS, et al. A retrospective analysis of risk factors of oromaxillofacial infection in patients presenting to a hospital emergency ward. Maxillofac Plast Reconstr Surg. 2019. doi:10.1186/s40902-019-0238-9. PMID 31815113. (abstract read; admission risk factors: elderly with disease, raised CRP, multiple spaces)' },
    { num: 37, text: 'Alotaibi N, Cloutier L, Khaldoun E, Bois E, Chirat M, Salvan D. Criteria for admission of odontogenic infections at high risk of deep neck space infection. Eur Ann Otorhinolaryngol Head Neck Dis. 2015. doi:10.1016/j.anorl.2015.08.007. PMID 26347337. (abstract read; admission signs: dyspnea, dysphagia, trismus, neck swelling, leukocytosis, CRP)' },
    { num: 38, text: 'Salmon A, Maddalozzo J, Moles SL, Weyh A, Callahan N. Presence of air in odontogenic infections: implications and outcomes. J Oral Maxillofac Surg. 2026. doi:10.1016/j.joms.2026.02.010. PMID 41791731. (abstract read)' },
    { num: 39, text: 'Dosing intervals from US drug labels: naproxen sodium tablets (DailyMed set id 0e7697ad-25c6-4405-9f9b-791633cb1ef7, effective 2025-11-18: every 12 hours, 1,100 mg a day after day 1); ibuprofen 400 mg every 4 to 6 hours; acetaminophen 1,000 mg every 6 hours.' },
];
