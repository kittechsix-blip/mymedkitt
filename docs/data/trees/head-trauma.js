// myMedKitt: Head Trauma (Trauma/Surg). First look -> Who needs CT -> Exam findings -> Herniation -> Moderate/severe TBI -> Special situations -> Disposition
// Evidence is limited to the sources in HEAD_TRAUMA_CITATIONS. Abstract-only, secondary and app-derived sources are labeled in their citation text.
// Osmotherapy follows Cook 2020: no hard cutoff for osmolar gap or osmolarity; 320 / gap 20-55 / Na 155-160 are "commonly used" or "may be reasonable".
// Doses for reversal agents, hypertonic saline and levetiracetam are copied from the app's audited consults and drug cards, not from a primary source read here.
// The Brain Herniation consult states some values differently (mannitol 0.5-1 g/kg, hold criteria, PaCO2 32-35); this consult does not edit it.
export const HEAD_TRAUMA_CRITICAL_ACTIONS = [
    { text: 'Blown pupil, posturing, Cushing response or a falling GCS: treat for herniation now, before the CT', nodeId: 'ht-herniation-now' },
    { text: 'Any Canadian CT Head Rule high-risk item or any New Orleans finding: obtain a head CT', nodeId: 'ht-ct-yes' },
    { text: 'On an anticoagulant or with a bleeding disorder: obtain a head CT even for a minor injury', nodeId: 'ht-anticoag-ct' },
    { text: 'Osmotherapy: hypertonic saline is suggested over mannitol in TBI; mannitol 0.25 to 1 g/kg; no hard osmolarity cutoff', nodeId: 'ht-osmo' },
    { text: 'Hyperventilation is a temporizing bridge only; no prolonged prophylactic hyperventilation to PaCO2 25 mm Hg or below', nodeId: 'ht-herniation-now' },
    { text: 'Avoid hypotension: SBP at least 100 (age 50 to 69) or at least 110 (age 15 to 49 or over 70)', nodeId: 'ht-targets' },
    { text: 'TXA within 3 hours: benefit shown in GCS 9 to 15, none shown in GCS 3 to 8', nodeId: 'ht-txa' },
    { text: 'Reverse the anticoagulant by agent; do not transfuse platelets for antiplatelet-associated bleeding', nodeId: 'ht-special' },
];
export const HEAD_TRAUMA_NODES = [
    // ------------------------------------------------------------------ Module 1: First look
    {
        id: 'ht-start',
        type: 'question',
        module: 1,
        title: 'Head Trauma',
        body: `[Head Trauma Steps Summary](#/info/ht-summary)

**ALSO SEARCHED AS:** head injury, traumatic brain injury, TBI, skull fracture, blown pupil, intracranial hemorrhage after trauma, concussion.

**FIRST LOOK:** score the GCS with the [GCS tool](#/calculator/ht-gcs) and check both pupils. Bands: mild 13 to 15, moderate 9 to 12, severe 3 to 8 [1][8].

**ACT BEFORE THE CT** if there is a unilateral dilated fixed pupil, posturing, a Cushing response (systolic hypertension with a wide pulse pressure, irregular respirations, bradycardia) or a falling GCS [9][18].

**TOOLS:** [New Orleans Criteria](#/calculator/ht-new-orleans), [Canadian CT Head Rule](#/calculator/canadian-ct-head), [Herniation syndromes](#/info/ht-herniation-syndromes), [Skull fracture signs](#/info/ht-skull-fracture-signs), [Reversal quick reference](#/info/ht-reversal-quickref), [BTF targets](#/info/ht-btf-targets).

Related: [ATLS: GCS grid, bands and GCS-P](#/tree/atls/node/atls-gcs).`,
        options: [
            { label: 'Herniation signs now', description: 'Blown pupil, posturing, Cushing response, falling GCS', next: 'ht-herniation-now', urgency: 'critical' },
            { label: 'GCS 12 or lower', description: 'Moderate or severe TBI', next: 'ht-severe', urgency: 'urgent' },
            { label: 'Adult, GCS 13 to 15', description: 'Who needs a CT?', next: 'ht-ct-q' },
            { label: 'Child under 18', description: 'PECARN', next: 'ht-peds' },
            { label: 'On an anticoagulant, antiplatelet or bleeding disorder', description: 'CT, then reversal if bleeding', next: 'ht-anticoag-ct', urgency: 'urgent' },
            { label: 'Exam findings', description: 'Pupils, basilar and depressed skull fracture signs', next: 'ht-exam' },
        ],
        citation: [1, 8, 9, 18],
        summary: 'Score the GCS and pupils first; herniation signs mean treat before the CT.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'ht-gcs', label: 'Glasgow Coma Scale' }],
    },
    // ------------------------------------------------------------------ Module 2: Who needs CT
    {
        id: 'ht-ct-q',
        type: 'question',
        module: 2,
        title: 'Adult Minor Head Injury: Who Needs a CT?',
        body: `Two validated rules cover adults with minor head injury. Pick one and apply it all the way through.

**CANADIAN CT HEAD RULE:** GCS 13 to 15 after head injury; five high-risk and two medium-risk items [1]. Fewer CTs: in the secondary comparison it sent 52% of a normal-GCS group to CT [3].

**NEW ORLEANS CRITERIA:** normal GCS (15) and a normal brief neurologic exam; seven findings [2]. More sensitive and less specific: it sent 88% of the same group to CT [3].

**RULES DO NOT COVER:** anticoagulated or bleeding-disorder patients ([CT first](#/node/ht-anticoag-ct)) and children ([PECARN](#/node/ht-peds)). Intoxication changes how far a negative rule can be trusted: [intoxicated patients](#/node/ht-intox).`,
        options: [
            { label: 'Canadian CT Head Rule', description: 'GCS 13 to 15', next: 'ht-cchr' },
            { label: 'New Orleans Criteria', description: 'GCS 15, normal brief neuro exam', next: 'ht-noc' },
            { label: 'Intoxicated', description: 'Alcohol or drugs on board', next: 'ht-intox' },
            { label: 'Anticoagulant or bleeding disorder', description: 'Rules do not apply', next: 'ht-anticoag-ct', urgency: 'urgent' },
        ],
        citation: [1, 2, 3],
        summary: 'Adult minor head injury: Canadian rule (fewer CTs) or New Orleans (more sensitive); neither covers anticoagulated patients or children.',
        calculatorLinks: [
            { id: 'canadian-ct-head', label: 'Canadian CT Head Rule' },
            { id: 'ht-new-orleans', label: 'New Orleans Criteria' },
        ],
    },
    {
        id: 'ht-cchr',
        type: 'question',
        module: 2,
        title: 'Canadian CT Head Rule',
        body: `Use the [Canadian CT Head Rule calculator](#/calculator/canadian-ct-head) or read the items here.

**WHO:** adults with minor head injury, GCS 13 to 15 [1]. The app's CT Decision Support consult adds: with witnessed loss of consciousness, definite amnesia or witnessed disorientation, within 24 hours. It lists as exclusions age under 16, GCS under 13, anticoagulation or a bleeding disorder, seizure before assessment and an obvious open skull fracture [19].

**HIGH-RISK ITEMS (any one = CT):**
- GCS under 15 at 2 hours after injury
- Suspected open or depressed skull fracture
- Any sign of basal skull fracture: hemotympanum, raccoon eyes, CSF otorrhea or rhinorrhea, Battle sign
- Vomiting 2 or more episodes
- Age 65 or older

**MEDIUM-RISK ITEMS (any one = CT recommended):**
- Amnesia 30 minutes or more before impact
- Dangerous mechanism: pedestrian struck, ejected from a vehicle, fall from 3 ft or more, or 5 or more stairs

**WORDING NOTE:** the abstract says vomiting "more than 2 episodes" and age "over 65"; a secondary table says "two or more" and "65 or older" [1][3]. The calculator uses the second wording.

**PERFORMANCE:** the high-risk items were 100% sensitive (95% CI 92 to 100) for neurological intervention and would send 32% of patients to CT. The medium-risk items were 98.4% sensitive (95% CI 96 to 99) and 49.6% specific for clinically important brain injury, and would send 54% to CT [1].`,
        options: [
            { label: 'Any high-risk item', description: 'CT required', next: 'ht-ct-yes', urgency: 'urgent' },
            { label: 'Medium-risk item only', description: 'CT recommended', next: 'ht-ct-yes' },
            { label: 'No item present', description: 'Rule negative', next: 'ht-ct-no' },
        ],
        citation: [1, 3, 19],
        summary: 'Five high-risk and two medium-risk items; high-risk 100% sensitive for neurological intervention.',
        safetyLevel: 'warning',
        calculatorLinks: [{ id: 'canadian-ct-head', label: 'Canadian CT Head Rule' }],
    },
    {
        id: 'ht-noc',
        type: 'question',
        module: 2,
        title: 'New Orleans Criteria',
        body: `Use the [New Orleans calculator](#/calculator/ht-new-orleans) or read the findings here.

**WHO:** adults with minor head injury, a normal GCS and a normal brief neurologic exam [2]. The secondary source describes GCS 15 after blunt head trauma within 24 hours with loss of consciousness, amnesia or witnessed disorientation [3].

**SEVEN FINDINGS (any one = CT):**
- Headache
- Vomiting
- Age over 60 years
- Drug or alcohol intoxication
- Deficit in short-term memory (persistent anterograde amnesia)
- Physical evidence of trauma above the clavicles
- Seizure

**PERFORMANCE:** every patient with a positive CT had at least one of the seven findings. In the second phase (909 patients) the seven findings together were 100% sensitive (95% CI 95 to 100%) [2]. In the normal-GCS comparison, both rules were 100% sensitive for neurosurgical intervention (8 of 8) and for clinically important brain injury (97 of 97) [3].

**COST:** more CTs than the Canadian rule: 88% versus 52% in that comparison [3].`,
        options: [
            { label: 'Any of the seven findings', description: 'CT indicated', next: 'ht-ct-yes', urgency: 'urgent' },
            { label: 'None, GCS 15, normal neuro exam', description: 'Rule negative', next: 'ht-ct-no' },
            { label: 'GCS 13 or 14, or abnormal neuro exam', description: 'Outside this rule: use the Canadian rule', next: 'ht-cchr' },
        ],
        citation: [2, 3],
        summary: 'Seven findings; any one means CT; more sensitive and less specific than the Canadian rule.',
        safetyLevel: 'warning',
        calculatorLinks: [{ id: 'ht-new-orleans', label: 'New Orleans Criteria' }],
    },
    {
        id: 'ht-intox',
        type: 'info',
        module: 2,
        title: 'Intoxicated Patient',
        body: `**NEW ORLEANS:** drug or alcohol intoxication is itself one of the seven findings, so an intoxicated patient meets the rule for CT [2].

**CANADIAN RULE:** it has no intoxication item [1][3]. A negative Canadian result in an intoxicated patient depends on a GCS you can trust. A GCS under 15 at 2 hours is a high-risk item [1].

**PRACTICAL POINT:** if the GCS stays below 15 you cannot use either rule to rule out injury. Reassess, and image. This is a reading of the two rules, not a separate validated recommendation.`,
        citation: [1, 2, 3],
        next: 'ht-noc',
        summary: 'Intoxication is a New Orleans CT trigger; the Canadian rule has no such item; a persistent GCS under 15 blocks both rules.',
    },
    {
        id: 'ht-ct-yes',
        type: 'result',
        module: 2,
        title: 'CT Head Indicated',
        body: `A high-risk Canadian item or any New Orleans finding means a head CT [1][2]. The Canadian high-risk items were 100% sensitive for neurological intervention [1]. A medium-risk Canadian item means CT is recommended [19].

**WHILE WAITING:** repeat the pupils and GCS. A change moves the patient to [Herniation signs](#/node/ht-herniation-now).

**IF ANTICOAGULATED:** do not wait for the INR before reversal when the CT shows bleeding: [Special situations](#/node/ht-special).`,
        recommendation: 'Obtain a head CT. Reassess pupils and GCS while waiting.',
        confidence: 'recommended',
        citation: [1, 2, 19],
        next: 'ht-dispo',
        summary: 'High-risk Canadian item or any New Orleans finding: head CT.',
        safetyLevel: 'warning',
    },
    {
        id: 'ht-ct-no',
        type: 'result',
        module: 2,
        title: 'Rule Negative: CT Not Required by the Rule',
        body: `A negative rule means CT can be omitted in a patient who fits the rule's population [1][2]. The Canadian high-risk items were 100% sensitive for neurological intervention, and the seven New Orleans findings were 100% sensitive for a positive CT in the validation phase [1][2].

**BEFORE YOU RELY ON IT:**
- The patient must fit the rule: GCS 13 to 15 for the Canadian rule, GCS 15 with a normal neuro exam for New Orleans [1][2]
- Anticoagulated or bleeding-disorder patients are outside the rules: [CT first](#/node/ht-anticoag-ct) [19]
- Intoxicated: [see above](#/node/ht-intox)
- Reassess the GCS. Under 15 at 2 hours is a Canadian high-risk item [1]

Rules support the decision not to image. They do not replace judgment.`,
        recommendation: 'The rule does not require a CT in an eligible patient. Reassess the GCS, and use judgment for anticoagulated or intoxicated patients.',
        confidence: 'consider',
        citation: [1, 2, 19],
        next: 'ht-dispo-mild',
        summary: 'Negative rule in an eligible patient: CT can be omitted; judgment still applies.',
    },
    {
        id: 'ht-anticoag-ct',
        type: 'result',
        module: 2,
        title: 'Anticoagulant or Bleeding Disorder: CT',
        body: `The Canadian CT Head Rule excludes anticoagulation and bleeding disorders, and the app's CT Decision Support consult says that on anticoagulants even a minor head injury warrants CT [19]. The New Orleans abstract does not address them [2].

**ORDER THE CT** and keep the patient under observation. Do not use a negative decision rule to skip imaging.

**ANTIPLATELET THERAPY:** none of the sources reviewed gives a CT rule for it. This is a judgment call.

**IF THE CT SHOWS BLEEDING:** reverse by agent now: [Special situations](#/node/ht-special). Full detail: [Anticoagulant Reversal consult](#/tree/anticoag-reversal) [15].`,
        recommendation: 'Obtain a head CT even for a minor head injury in an anticoagulated or bleeding-disorder patient.',
        confidence: 'recommended',
        citation: [2, 15, 19],
        next: 'ht-special',
        summary: 'Anticoagulated or bleeding disorder: head CT even for a minor injury; reverse if it shows bleeding.',
        safetyLevel: 'critical',
    },
    {
        id: 'ht-peds',
        type: 'question',
        module: 2,
        title: 'Child Under 18: PECARN',
        body: `Use the [PECARN calculator](#/calculator/pecarn-head-ct) and the [Pediatric Trauma consult](#/tree/peds-trauma) [4][21].

**UNDER 2 YEARS, LOW-RISK PREDICTORS (all needed):** normal mental status, no scalp hematoma except frontal, no loss of consciousness or loss of consciousness under 5 seconds, non-severe injury mechanism, no palpable skull fracture, acting normally according to the parents [4].

**2 YEARS AND OLDER, LOW-RISK PREDICTORS (all needed):** normal mental status, no loss of consciousness, no vomiting, non-severe injury mechanism, no signs of basilar skull fracture, no severe headache [4].

**NOT LOW RISK:** anything else, or GCS under 15.`,
        options: [
            { label: 'All low-risk predictors present', description: 'Very low risk of clinically important brain injury', next: 'ht-peds-low' },
            { label: 'Not low risk', description: 'Use the PECARN calculator and the Pediatric Trauma consult', next: 'ht-peds-notlow', urgency: 'urgent' },
            { label: 'Herniation signs', description: 'Treat before CT', next: 'ht-herniation-now', urgency: 'critical' },
            { label: 'GCS 12 or lower', description: 'BTF targets apply from age 15; younger children: Pediatric Trauma consult', next: 'ht-severe', urgency: 'urgent' },
        ],
        citation: [4, 21],
        summary: 'Children: PECARN low-risk predictors separate those who can skip CT from those who cannot.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'pecarn-head-ct', label: 'PECARN Head CT' },
            { id: 'peds-trauma', label: 'Pediatric Trauma consult', kind: 'tree' },
        ],
    },
    {
        id: 'ht-peds-low',
        type: 'result',
        module: 2,
        title: 'PECARN Low Risk',
        body: `**UNDER 2 YEARS:** negative predictive value for clinically important brain injury 1176 of 1176 (100.0%); sensitivity 25 of 25 [4].

**2 YEARS AND OLDER:** negative predictive value 3798 of 3800 (99.95%); sensitivity 61 of 63 (96.8%) [4].

**NEURO SURGERY:** neither rule missed a child who needed neurosurgery in the validation populations [4]. The authors concluded these children are at very low risk of clinically important brain injury and CT can routinely be obviated [4].

The authors' factors that tip a borderline child toward observation are not reproduced here: they were not in the text reviewed. Use the [PECARN calculator](#/calculator/pecarn-head-ct).`,
        recommendation: 'CT can routinely be omitted when every PECARN low-risk predictor is present (Kuppermann 2009).',
        confidence: 'recommended',
        citation: [4],
        next: 'ht-dispo-mild',
        summary: 'All PECARN low-risk predictors present: CT can routinely be omitted.',
    },
    {
        id: 'ht-peds-notlow',
        type: 'result',
        module: 2,
        title: 'Not Low Risk by PECARN',
        body: `A child who does not meet every low-risk predictor is outside the group the rule clears [4]. Use the [PECARN calculator](#/calculator/pecarn-head-ct) and the [Pediatric Trauma consult](#/tree/peds-trauma), which states the high-risk predictors and the weight-based approach [21].

For a child with GCS under 15, altered mental status, palpable skull fracture (under 2 years) or signs of basilar skull fracture (2 years and older), the Pediatric Trauma consult recommends CT [21].`,
        recommendation: 'Use PECARN and the Pediatric Trauma consult to decide between CT and observation.',
        confidence: 'recommended',
        citation: [4, 21],
        next: 'ht-dispo',
        summary: 'Not low risk: PECARN calculator and the Pediatric Trauma consult decide CT versus observation.',
        safetyLevel: 'warning',
    },
    // ------------------------------------------------------------------ Module 3: Exam findings
    {
        id: 'ht-exam',
        type: 'question',
        module: 3,
        title: 'Exam Findings in Head Trauma',
        body: `**GCS:** score eye, verbal and motor and report the three parts [5]. [GCS tool](#/calculator/ht-gcs).

**PUPILS:** compare size and reactivity. A unilateral dilated, fixed pupil means compression of the ipsilateral third cranial nerve [9].

**MOTOR:** contralateral hemiparesis points to compression of the ipsilateral cerebral peduncle. A false-localizing pattern exists (Kernohan notch): contralateral dilated pupil with ipsilateral hemiparesis [9]. Details: [Herniation syndromes](#/info/ht-herniation-syndromes).

**SKULL:** look at and feel the scalp. Explore lacerations for an open or depressed fracture. Open depressed fractures usually need an operation [11].

**BASE OF SKULL:** raccoon eyes, Battle sign, hemotympanum, CSF from the nose or ear [3][12].`,
        options: [
            { label: 'Signs of basal skull fracture', description: 'Raccoon eyes, Battle sign, hemotympanum, CSF leak', next: 'ht-basilar' },
            { label: 'Depressed or open skull fracture', description: 'Palpable step-off or exposed bone or brain', next: 'ht-depressed', urgency: 'urgent' },
            { label: 'Unequal pupils, posturing or falling GCS', description: 'Herniation signs', next: 'ht-herniation-now', urgency: 'critical' },
            { label: 'Exam done, decide on imaging', description: 'Who needs a CT?', next: 'ht-ct-q' },
        ],
        citation: [3, 5, 9, 11, 12],
        summary: 'GCS parts, pupils, motor side, scalp and skull, base-of-skull signs.',
        calculatorLinks: [{ id: 'ht-gcs', label: 'Glasgow Coma Scale' }],
    },
    {
        id: 'ht-basilar',
        type: 'info',
        module: 3,
        title: 'Basilar Skull Fracture Signs',
        body: `**SIGNS:** raccoon eyes (bruising around the eyes), Battle sign (bruising behind the ear), hemotympanum, and cerebrospinal fluid leaking from the nose (rhinorrhea) or ear (otorrhea) [3][12].

**WHY THEY MATTER:** any sign of basal skull fracture is a Canadian CT Head Rule high-risk item [1][3]. In children 2 years and older, no signs of basilar skull fracture is one of the PECARN low-risk predictors [4].

**CARE:** people with a fracture of the base of the skull are admitted. Bed rest and head elevation are needed until the CSF leak stops [12]. That source is a consumer-level reference.

**NOT STATED HERE:** the halo sign, how late the bruising appears, and antibiotic or vaccine questions were not verified in the sources reviewed.

More with photographs and drawings: [Skull fracture signs](#/info/ht-skull-fracture-signs).`,
        images: [
            {
                src: 'images/head-trauma/raccoon-eyes.jpg',
                alt: 'Black and white line drawing of a face with dark shading around both eyes',
                caption: 'Raccoon eyes (line drawing). Image: Another-anon-artist-234, CC0, via Wikimedia Commons.',
            },
            {
                src: 'images/head-trauma/battle-sign.png',
                alt: 'Diagram of the side of the head and ear with a purple bruise behind the ear labeled bruising behind the ear',
                caption: 'Battle sign: bruising behind the ear (diagram). Image: Hariadhi, CC BY-SA 4.0, via Wikimedia Commons.',
            },
        ],
        citation: [1, 3, 4, 12],
        next: 'ht-ct-q',
        summary: 'Raccoon eyes, Battle sign, hemotympanum, CSF leak: CT trigger; admit with bed rest and head elevation.',
        safetyLevel: 'warning',
    },
    {
        id: 'ht-depressed',
        type: 'result',
        module: 3,
        title: 'Depressed or Open Skull Fracture',
        body: `**OPERATE:** open (compound) fractures depressed more than the thickness of the cranium should have an operation to prevent infection. Early operation, elevation and debridement are recommended [11].

**NONOPERATIVE OPTION:** an open depressed fracture may be treated without surgery if there is no clinical or radiographic evidence of dural penetration, significant intracranial hematoma, depression greater than 1 cm, frontal sinus involvement, gross cosmetic deformity, wound infection, pneumocephalus or gross wound contamination. Nonoperative management of a closed (simple) depressed fracture is a treatment option [11].

**ANTIBIOTICS:** all management strategies for open depressed fractures should include antibiotics [11]. No agent or dose is given in the source reviewed; use the antibiotic drug cards and the neurosurgeon's advice.

Call neurosurgery: [Neurosurgery triggers](#/node/ht-neurosurg).`,
        recommendation: 'Call neurosurgery for an open depressed skull fracture; surgery is recommended when depression exceeds the thickness of the cranium, and antibiotics are part of care.',
        confidence: 'recommended',
        citation: [11],
        next: 'ht-neurosurg',
        summary: 'Open depressed fracture: early operation and antibiotics; some can be managed without surgery.',
        safetyLevel: 'critical',
    },
    // ------------------------------------------------------------------ Module 4: Herniation
    {
        id: 'ht-herniation-now',
        type: 'question',
        module: 4,
        title: 'Herniation Signs: Treat Before the CT',
        body: `**RECOGNIZE:** a unilateral dilated, fixed pupil (third nerve compression), contralateral hemiparesis, decerebrate posturing, a falling GCS [9]. The Cushing reflex (systolic hypertension with increased pulse pressure, irregular respirations, bradycardia) is a late finding [9][10].

**DO THESE IN PARALLEL** (Brain Herniation consult) [18]:
- Airway: intubate if GCS 8 or lower; avoid hypoxia and hypotension [18][6]
- Head of bed at 30 degrees and the head midline [18]
- Osmotherapy now: [choose the agent](#/node/ht-osmo)
- Call neurosurgery: [triggers](#/node/ht-neurosurg)
- CT as soon as the patient is safe to scan

**HYPERVENTILATION IS A BRIDGE ONLY:** BTF recommends it as a temporizing measure for raised ICP, advises avoiding it in the first 24 hours after injury when cerebral blood flow is often critically low, and does not recommend prolonged prophylactic hyperventilation to a PaCO2 of 25 mm Hg or below [6]. If used, monitor oxygen delivery (SjO2 or BtpO2) [6].

**LAST RESORT:** emergency burr hole: [Burr Hole consult](#/tree/burr-hole) [18].

**TOOLS:** [Mannitol dose](#/calculator/hern-mannitol-dose), [Hypertonic saline dose](#/calculator/hern-hts-dose).`,
        options: [
            { label: 'Choose osmotherapy', description: 'Hypertonic saline or mannitol', next: 'ht-osmo', urgency: 'critical' },
            { label: 'Which herniation syndrome?', description: 'Findings by syndrome', next: 'ht-syndromes' },
            { label: 'Neurosurgery and surgical triggers', description: 'Who needs the operating room', next: 'ht-neurosurg', urgency: 'critical' },
        ],
        citation: [6, 9, 10, 18],
        summary: 'Blown pupil, posturing, Cushing or falling GCS: airway, head up, osmotherapy, neurosurgery, brief hyperventilation only as a bridge.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'hern-mannitol-dose', label: 'Mannitol Dosing' },
            { id: 'hern-hts-dose', label: 'Hypertonic Saline Dosing' },
            { id: 'brain-herniation', label: 'Brain Herniation consult', kind: 'tree' },
        ],
    },
    {
        id: 'ht-syndromes',
        type: 'question',
        module: 4,
        title: 'Herniation Syndromes',
        body: `| Syndrome | What is compressed | Key findings |
|---|---|---|
| Uncal (transtentorial) | Ipsilateral third nerve and cerebral peduncle | Dilated fixed pupil on the same side, contralateral hemiparesis, falling consciousness |
| Central | Both temporal lobes through the tentorial notch | Pupils fixed in midposition, decerebrate posturing, then loss of brainstem reflexes |
| Subfalcine | Cingulate gyrus under the falx, anterior cerebral artery trapped | Contralateral leg weakness |
| Tonsillar | Cerebellar tonsils through the foramen magnum | Acute hydrocephalus, dysconjugate eye movements, nystagmus, abrupt respiratory and cardiac arrest |
| Upward | Brainstem from a posterior fossa mass | Nausea, vomiting, occipital headache, ataxia, then falling consciousness |

All rows from the Merck Manual review [9]. **CUSHING REFLEX:** systolic hypertension with increased pulse pressure, irregular respirations, bradycardia; a late finding [9][10].

Full page with the diagram and CT examples: [Herniation syndromes](#/info/ht-herniation-syndromes).`,
        images: [
            {
                src: 'images/head-trauma/herniation-types.png',
                alt: 'Coronal diagram of the brain with six numbered arrows showing types of herniation',
                caption: 'Six types of brain herniation: 1 uncal, 2 central (transtentorial), 3 cingulate (subfalcine), 4 transcalvarial, 5 upward, 6 tonsillar. Image: Delldot, CC BY-SA 3.0, via Wikimedia Commons.',
            },
        ],
        options: [
            { label: 'Unilateral blown pupil', description: 'Uncal herniation, Kernohan notch', next: 'ht-uncal' },
            { label: 'Cushing response or posterior fossa', description: 'Tonsillar herniation', next: 'ht-tonsillar' },
            { label: 'Bilateral midposition pupils, leg weakness, upward', description: 'Central, subfalcine, upward', next: 'ht-other-hern' },
            { label: 'Treat now', description: 'Osmotherapy', next: 'ht-osmo', urgency: 'critical' },
        ],
        citation: [9, 10],
        summary: 'Uncal, central, subfalcine, tonsillar and upward syndromes and their key findings.',
        safetyLevel: 'warning',
    },
    {
        id: 'ht-uncal',
        type: 'info',
        module: 4,
        title: 'Uncal (Transtentorial) Herniation',
        body: `**WHAT HAPPENS:** compression of the ipsilateral third cranial nerve gives a unilateral dilated, fixed pupil and oculomotor paresis. Compression of the ipsilateral cerebral peduncle gives contralateral hemiparesis [9]. Impaired consciousness, abnormal breathing and fixed, unequal pupils follow, with loss of the oculocephalic reflex and decerebrate posturing later [9].

**CLASSIC TRIAD:** ipsilateral blown pupil, contralateral hemiparesis, decreased consciousness [10].

**KERNOHAN NOTCH (FALSE LOCALIZING):** the contralateral peduncle is pressed against the tentorium, which gives a contralateral dilated pupil with ipsilateral hemiparesis [9]. Sources give different rates (about 5% in Merck, about 25% in WikEM) [9][10], so do not rely on a rate.

**NEXT:** treat now: [osmotherapy](#/node/ht-osmo).`,
        citation: [9, 10],
        next: 'ht-osmo',
        summary: 'Blown pupil on the lesion side, opposite weakness; Kernohan notch can reverse the weakness.',
        safetyLevel: 'critical',
    },
    {
        id: 'ht-tonsillar',
        type: 'info',
        module: 4,
        title: 'Tonsillar Herniation and the Cushing Reflex',
        body: `**WHAT HAPPENS:** the cerebellar tonsils are forced through the foramen magnum, compress the brainstem and obstruct CSF flow [9]. Findings: acute hydrocephalus (impaired consciousness, headache, vomiting, meningismus), dysconjugate eye movements, nystagmus, and later abrupt respiratory and cardiac arrest [9].

**CUSHING REFLEX:** systolic hypertension with increased pulse pressure, irregular respirations and bradycardia [9]. It is a late finding [10]; its absence does not exclude raised ICP.

**NEXT:** treat now: [osmotherapy](#/node/ht-osmo), and call neurosurgery: [triggers](#/node/ht-neurosurg). A posterior fossa lesion or hydrocephalus may need a surgical drain: [Brain Herniation consult](#/tree/brain-herniation) [18].`,
        citation: [9, 10, 18],
        next: 'ht-osmo',
        summary: 'Cushing reflex with posterior fossa signs: brainstem compression; arrest can be abrupt.',
        safetyLevel: 'critical',
    },
    {
        id: 'ht-other-hern',
        type: 'info',
        module: 4,
        title: 'Central, Subfalcine and Upward Herniation',
        body: `**CENTRAL:** both temporal lobes herniate through the tentorial notch from bilateral mass effects or diffuse brain edema. Pupils are fixed in midposition with decerebrate posturing; later all brainstem reflexes are lost and breathing stops [9].

**SUBFALCINE:** the cingulate gyrus is pushed under the falx by a mass high in a hemisphere. One or both anterior cerebral arteries can be trapped and infarct the paramedian cortex. Finding: contralateral leg paralysis [9].

**UPWARD:** an infratentorial mass such as a posterior fossa tumor or cerebellar hemorrhage compresses and kinks the brainstem. Early: nausea, vomiting, occipital headache, ataxia. Later: somnolence, breathing abnormalities, progressive loss of brainstem reflexes [9].

**NEXT:** [osmotherapy](#/node/ht-osmo) and [neurosurgery](#/node/ht-neurosurg).`,
        citation: [9],
        next: 'ht-osmo',
        summary: 'Central: midposition fixed pupils; subfalcine: contralateral leg weakness; upward: posterior fossa mass.',
    },
    {
        id: 'ht-osmo',
        type: 'question',
        module: 4,
        title: 'Osmotherapy: Hypertonic Saline or Mannitol',
        body: `**COOK 2020:** the panel suggests hypertonic sodium solutions over mannitol for the initial management of elevated ICP or cerebral edema in patients with TBI (conditional recommendation, low-quality evidence). It suggests that neither be used with the expectation of improving neurological outcomes [7].

**BTF 4TH EDITION:** mannitol is effective for raised ICP at 0.25 to 1 g/kg. Avoid arterial hypotension (systolic below 90). Before ICP monitoring, restrict mannitol to signs of transtentorial herniation or progressive neurologic deterioration not due to extracranial causes. The edition makes no hypertonic saline statement [6].

**HYPOTENSIVE OR HYPOVOLEMIC:** the app's drug cards prefer hypertonic saline, because mannitol diuresis can worsen perfusion [16].

**MONITOR:** intravascular volume, renal function and some measure of serum osmolarity closely when using mannitol [7].

**NO HARD CUTOFFS:** see the two agent pages for what Cook says about osmolarity, osmolar gap and sodium.`,
        options: [
            { label: 'Hypertonic saline', description: '3% by peripheral or central line; 23.4% by central line', next: 'ht-hts' },
            { label: 'Mannitol', description: '0.25 to 1 g/kg', next: 'ht-mannitol' },
        ],
        citation: [6, 7, 16],
        summary: 'Hypertonic saline is suggested over mannitol in TBI; mannitol 0.25 to 1 g/kg; neither is expected to improve neurological outcome.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'hern-mannitol-dose', label: 'Mannitol Dosing' },
            { id: 'hern-hts-dose', label: 'Hypertonic Saline Dosing' },
            { id: 'osmolar-gap', label: 'Osmolar Gap' },
        ],
    },
    {
        id: 'ht-hts',
        type: 'result',
        module: 4,
        title: 'Hypertonic Saline',
        body: `**DOSE (app drug card):** 3% NaCl 2 to 5 mL/kg IV bolus, often 150 to 250 mL, over 10 to 20 minutes; may repeat based on neurologic response and sodium and osmolality. 23.4% NaCl 30 mL IV over 10 to 20 minutes by central line, by protocol, for impending herniation [16]. The Cook guideline gives no dose for 3% saline [7]. Use the [Hypertonic Saline dose tool](#/calculator/hern-hts-dose) and the [Hypertonic Saline drug card](#/drug/hypertonic-saline/herniation).

**ACCESS:** the drug card says peripheral access is acceptable for 3% boluses and a central line is required by many protocols for 23.4% [16].

**SODIUM AND CHLORIDE (Cook 2020):** avoid severe hypernatremia and hyperchloremia because of the association with acute kidney injury (conditional recommendation, low-quality evidence). An upper serum sodium range of 155 to 160 mEq/L and a serum chloride range of 110 to 115 mEq/L may be reasonable [7]. These are not guideline cutoffs.

**MONITOR:** serum sodium every 2 hours during treatment, neurologic status and fluid balance [16]. Reassess pupils and motor response after the dose.`,
        recommendation: 'Hypertonic saline 3%, 2 to 5 mL/kg IV over 10 to 20 minutes (often 150 to 250 mL), is suggested over mannitol for initial osmotherapy in TBI; keep sodium at or below about 155 to 160 mEq/L.',
        confidence: 'recommended',
        citation: [7, 16],
        next: 'ht-neurosurg',
        summary: '3% saline 2 to 5 mL/kg over 10 to 20 min; 23.4% 30 mL by central line; sodium range 155 to 160 may be reasonable.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'hern-hts-dose', label: 'Hypertonic Saline Dosing' }],
    },
    {
        id: 'ht-mannitol',
        type: 'result',
        module: 4,
        title: 'Mannitol',
        body: `**DOSE:** 0.25 to 1 g/kg IV is effective for raised ICP (BTF 4th edition) [6]. Use the [Mannitol dose tool](#/calculator/hern-mannitol-dose) and the [Mannitol drug card](#/drug/mannitol/herniation); the card says to use an in-line filter [16].

**WHEN:** before ICP monitoring, restrict mannitol to signs of transtentorial herniation or progressive neurologic deterioration not attributable to extracranial causes. Avoid hypotension (systolic below 90) [6].

**KIDNEY RISK, NOT A HARD CUTOFF:** clinicians commonly use a serum osmolarity of 320 mOsm/kg or an osmolar gap of 20 to 55 mOsm/kg to estimate the risk of acute kidney injury with mannitol; both are indirect surrogates of the serum mannitol concentration [7]. Cook found insufficient evidence to recommend a cutoff for the osmolar gap, and recent studies show an osmolarity above 320 does not change the incidence of AKI [7]. Cook suggests using the osmolar gap rather than osmolarity thresholds to monitor AKI risk (conditional recommendation, very low-quality evidence) [7]. [Osmolar gap calculator](#/calculator/osmolar-gap).

**MONITOR:** intravascular volume, renal function and serum osmolarity [7].

Mannitol is not expected to improve neurological outcomes; hypertonic saline is suggested over it for initial therapy in TBI [7].`,
        recommendation: 'Mannitol 0.25 to 1 g/kg IV for signs of herniation or progressive deterioration; avoid hypotension; follow the osmolar gap and volume status rather than a fixed osmolarity cutoff.',
        confidence: 'recommended',
        citation: [6, 7, 16],
        next: 'ht-neurosurg',
        summary: 'Mannitol 0.25 to 1 g/kg; 320 mOsm and gap 20 to 55 are commonly used, not guideline cutoffs.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'hern-mannitol-dose', label: 'Mannitol Dosing' },
            { id: 'osmolar-gap', label: 'Osmolar Gap' },
        ],
    },
    {
        id: 'ht-neurosurg',
        type: 'result',
        module: 4,
        title: 'Neurosurgery: Who Needs the Operating Room',
        body: `**CALL NEUROSURGERY NOW FOR:**
- Herniation signs that do not respond to osmotherapy [18]
- An open depressed skull fracture, or depression over the thickness of the cranium [11]
- A surgical mass lesion on CT, such as an epidural or subdural hematoma with mass effect or midline shift [18]

The imaging and clinical thresholds (midline shift, hematoma thickness, decompressive craniectomy criteria) are in the [Brain Herniation consult](#/tree/brain-herniation). They are linked, not restated, so there is one source for them [18].

**NO NEUROSURGEON ON SITE:** arrange emergent transfer. An emergency burr hole is a last-resort bridge: [Burr Hole consult](#/tree/burr-hole) [18].`,
        images: [
            {
                src: 'images/head-trauma/edh-ct.jpg',
                alt: 'Two axial head CT images; left, a lens-shaped bright collection on the right side of the skull with scalp swelling; right, the same level in bone window',
                caption: 'Epidural hematoma on CT: brain window (image left is the patient right) and bone window showing a vault fracture. Image: Hellerhoff, CC BY-SA 3.0, via Wikimedia Commons.',
            },
            {
                src: 'images/head-trauma/sdh-ct.jpg',
                alt: 'Axial head CT with a crescent-shaped bright collection along the brain surface and the midline pushed across, with a compressed ventricle',
                caption: 'Traumatic subdural hemorrhage on CT with midline shift. Image: Glitzy queen00, public domain, via Wikimedia Commons.',
            },
        ],
        recommendation: 'Request emergent neurosurgical consultation for herniation signs, an open depressed skull fracture or a surgical mass lesion on CT; arrange transfer if none is on site.',
        confidence: 'recommended',
        citation: [11, 18],
        next: 'ht-dispo',
        summary: 'Neurosurgery for herniation, open depressed fracture or a surgical mass lesion; thresholds live in the Brain Herniation consult.',
        safetyLevel: 'critical',
    },
    // ------------------------------------------------------------------ Module 5: Moderate / severe TBI
    {
        id: 'ht-severe',
        type: 'question',
        module: 5,
        title: 'Moderate or Severe TBI (GCS 12 or Lower)',
        body: `**AIRWAY AND OXYGEN:** intubate for GCS 8 or lower and avoid hypoxia [18].

**BLOOD PRESSURE:** avoid hypotension. BTF suggests keeping systolic BP at least 100 mm Hg for ages 50 to 69, and at least 110 mm Hg for ages 15 to 49 or over 70 (Level III: may be considered) [6]. Other guidance: ACS TQIP 2026 recommends SBP 110 mm Hg in TBI; the 2023 European guideline recommends MAP 80 mm Hg or more in severe TBI (GCS 8 or lower) [22][23].

**IMAGING:** a GCS under 13 means CT regardless of any rule [19]. Think of the cervical spine: [Cervical Spine consult](#/tree/cervical-spine).

**ICP:** BTF recommends treating ICP above 22 mm Hg, and a CPP of 60 to 70 mm Hg [6].

**NOT RECOMMENDED:** steroids for outcome or ICP [6].

**CHECK NOW:** pupils and motor side. Any herniation sign: [treat before the CT](#/node/ht-herniation-now).`,
        options: [
            { label: 'Herniation signs', description: 'Treat now', next: 'ht-herniation-now', urgency: 'critical' },
            { label: 'Targets: BP, ICP, CPP, ventilation, sodium', description: 'BTF and Cook values', next: 'ht-targets' },
            { label: 'Tranexamic acid', description: 'CRASH-3, within 3 hours', next: 'ht-txa' },
            { label: 'Seizure prophylaxis', description: 'First 7 days', next: 'ht-seizure' },
            { label: 'Anticoagulated', description: 'Reversal by agent', next: 'ht-special', urgency: 'urgent' },
        ],
        citation: [6, 18, 19, 22, 23],
        summary: 'Airway, avoid hypotension and hypoxia, CT, check for herniation signs; steroids are not recommended.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'ht-gcs', label: 'Glasgow Coma Scale' }],
    },
    {
        id: 'ht-targets',
        type: 'info',
        module: 5,
        title: 'Targets: BP, ICP, CPP, Ventilation, Sodium',
        body: `**SYSTOLIC BP (Level III):** at least 100 mm Hg for ages 50 to 69, at least 110 mm Hg for ages 15 to 49 or over 70 may be considered to decrease mortality and improve outcomes [6].

**ICP (Level IIB):** treat above 22 mm Hg. Combine ICP values with the clinical picture and CT findings [6].

**CPP (Level IIB):** 60 to 70 mm Hg for survival and favorable outcome. Whether 60 or 70 is the minimum is unclear and may depend on autoregulation [6].

**VENTILATION (Level IIB):** prolonged prophylactic hyperventilation to a PaCO2 of 25 mm Hg or below is not recommended. Hyperventilation is recommended as a temporizing measure for raised ICP, should be avoided during the first 24 hours, and needs SjO2 or BtpO2 monitoring if used [6].

**SODIUM AND OSMOLARITY (Cook 2020):** an upper serum sodium range of 155 to 160 mEq/L and chloride 110 to 115 mEq/L may be reasonable; 320 mOsm/kg or a gap of 20 to 55 is commonly used for mannitol. None of these is a guideline cutoff [7].

**STEROIDS (Level I):** not recommended for outcome or for ICP [6].

Full page: [BTF targets](#/info/ht-btf-targets).`,
        citation: [6, 7],
        next: 'ht-txa',
        summary: 'SBP 100 or 110 by age, ICP above 22, CPP 60 to 70, no prolonged hyperventilation to PaCO2 25 or below, no steroids.',
    },
    {
        id: 'ht-txa',
        type: 'result',
        module: 5,
        title: 'Tranexamic Acid (CRASH-3)',
        body: `**WHO WAS STUDIED:** adults with TBI within 3 hours of injury, a GCS of 12 or lower or any intracranial bleeding on CT, and no major extracranial bleeding [8].

**DOSE IN THE TRIAL:** 1 g infused over 10 minutes, started immediately, then 1 g infused over 8 hours [8]. Drug card: [Tranexamic acid](#/drug/tranexamic-acid/ICH hemostasis) (drug card is the spontaneous ICH indication; use the CRASH-3 regimen above).

**RESULT, ALL PATIENTS WITHIN 3 HOURS:** head-injury-related death 18.5% with TXA versus 19.8% with placebo (RR 0.94, 95% CI 0.86 to 1.02). That is not significant [8].

**BENEFIT IN GCS 9 TO 15:** in mild-to-moderate head injury (GCS 9 to 15) the risk of head-injury death was lower with TXA (RR 0.78, 95% CI 0.64 to 0.95). This was a prespecified subgroup. Early treatment worked better than later treatment (p = 0.005) [8].

**NO BENEFIT IN SEVERE TBI (GCS 3 to 8):** RR 0.99 (95% CI 0.91 to 1.07); p for heterogeneity 0.030 [8].

**SAFETY:** vascular occlusive events RR 0.98 (0.74 to 1.28); seizures RR 1.09 (0.90 to 1.33) [8].

**WINDOW:** 3 hours from injury. Later treatment was less effective [8].`,
        recommendation: 'Consider TXA 1 g over 10 minutes then 1 g over 8 hours within 3 hours of injury in adults with GCS 9 to 15 and intracranial bleeding on CT; CRASH-3 showed no benefit in severe TBI (GCS 3 to 8).',
        confidence: 'consider',
        citation: [8],
        next: 'ht-seizure',
        summary: 'CRASH-3: TXA within 3 h helps in GCS 9 to 15 (subgroup), no benefit in GCS 3 to 8; overall result not significant.',
        safetyLevel: 'warning',
    },
    {
        id: 'ht-seizure',
        type: 'result',
        module: 5,
        title: 'Seizure Prophylaxis',
        body: `**BTF 4TH EDITION (Level IIA):** phenytoin is recommended to decrease early post-traumatic seizures (within 7 days) when the overall benefit is thought to outweigh the complications. Early seizures have not been associated with worse outcomes. Phenytoin or valproate is not recommended to prevent late seizures. There is insufficient evidence to recommend levetiracetam over phenytoin for efficacy or toxicity [6].

**NEUROCRITICAL CARE SOCIETY 2024 (as cited in the app's Burr Hole consult):** antiseizure medication or no antiseizure medication may be used (weak recommendation, low-quality evidence). If one is used, levetiracetam is suggested over phenytoin/fosphenytoin (weak recommendation, very low-quality evidence), for 7 days or less (weak recommendation, low-quality evidence) [17].

**DOSE:** not guideline-specified. 500 mg IV twice daily is a common starting dose, but pharmacokinetic data suggest over half of TBI patients are subtherapeutic on it, and 1000 mg IV twice daily is used at many centers. Confirm against your institutional protocol [17]. [Levetiracetam drug card](#/drug/levetiracetam) [16].`,
        recommendation: 'Early seizure prophylaxis for 7 days or less is reasonable in severe TBI; levetiracetam is suggested over phenytoin; the dose is set by institutional protocol.',
        confidence: 'consider',
        citation: [6, 16, 17],
        next: 'ht-special',
        summary: 'Seven days or less; levetiracetam suggested over phenytoin; no guideline dose.',
    },
    // ------------------------------------------------------------------ Module 6: Special situations
    {
        id: 'ht-special',
        type: 'question',
        module: 6,
        title: 'Special Situations: Anticoagulants and Bleeding Risk',
        body: `**WHEN:** when the CT shows intracranial bleeding on an anticoagulant, give the reversal agent by drug. Do not wait for the INR when the patient has an intracranial hemorrhage on warfarin [15]. Full detail: [Anticoagulant Reversal consult](#/tree/anticoag-reversal). Side-by-side table: [Reversal quick reference](#/info/ht-reversal-quickref).

**WHAT KIND OF EVIDENCE:** the platelet-transfusion trial (PATCH) and the andexanet trial (ANNEXA-I) enrolled spontaneous intracerebral hemorrhage, not traumatic injury [13][14]. The doses below are copied from the app's audited Anticoagulant Reversal consult [15].

**AGE:** age over 60 (New Orleans) and 65 or older (Canadian) are CT triggers [2][3]. BTF blood-pressure targets differ by age [6].

**INTOXICATED:** [see CT rules](#/node/ht-intox).`,
        options: [
            { label: 'Warfarin', description: 'Vitamin K and 4-factor PCC', next: 'ht-warfarin', urgency: 'critical' },
            { label: 'Dabigatran', description: 'Idarucizumab', next: 'ht-dabi', urgency: 'critical' },
            { label: 'Apixaban, rivaroxaban, edoxaban', description: 'Factor Xa inhibitors', next: 'ht-xa', urgency: 'critical' },
            { label: 'Heparin or enoxaparin', description: 'Protamine', next: 'ht-heparin', urgency: 'urgent' },
            { label: 'Aspirin, clopidogrel, ticagrelor, prasugrel', description: 'Antiplatelets', next: 'ht-antiplatelet', urgency: 'urgent' },
            { label: 'None of these', description: 'Disposition', next: 'ht-dispo' },
        ],
        citation: [2, 3, 6, 13, 14, 15],
        summary: 'Reverse by agent when the CT shows bleeding; reversal evidence is from spontaneous ICH and the app consult.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'anticoag-reversal', label: 'Anticoagulant Reversal consult', kind: 'tree' }],
    },
    {
        id: 'ht-warfarin',
        type: 'result',
        module: 6,
        title: 'Warfarin Reversal',
        body: `**TWO THERAPIES, BOTH NEEDED** (Anticoagulant Reversal consult) [15]:
- [Vitamin K](#/drug/vitamin-k/warfarin reversal) 10 mg IV over 30 minutes. It takes 6 to 12 hours to work and prevents INR rebound when the PCC wears off. IV only
- [4-factor PCC](#/drug/pcc-4factor/warfarin reversal), weight and INR based

**4F-PCC, INSTITUTIONAL WEIGHT-BASED PROTOCOL:**
- INR 1.3 to 2: 15 units/kg (maximum 1,500 units)
- INR 2 to 4: 25 units/kg (maximum 2,500 units)
- INR 4 to 6: 35 units/kg (maximum 3,500 units)
- INR over 6: 50 units/kg (maximum 5,000 units)

**FOR ICH:** give the PCC immediately without waiting for the INR. Follow the INR every 3 to 6 hours [15]. The fixed-dose option was tested without intracranial bleeding and is not for ICH [15].

Dose tool: [PCC dosing](#/calculator/pcc-dosing).`,
        recommendation: 'Vitamin K 10 mg IV plus 4-factor PCC by INR and weight (INR 2 to 4: 25 units/kg, max 2,500 units); give the PCC without waiting for the INR in intracranial hemorrhage.',
        confidence: 'recommended',
        citation: [15],
        next: 'ht-dispo',
        summary: 'Vitamin K 10 mg IV plus 4F-PCC by INR and weight; do not wait for the INR in ICH.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'pcc-dosing', label: 'PCC Dosing' }],
    },
    {
        id: 'ht-dabi',
        type: 'result',
        module: 6,
        title: 'Thrombin Inhibitor Head Bleed (Dabigatran)',
        body: `**FIRST:** [idarucizumab](#/drug/idarucizumab/dabigatran reversal) 5 g IV, given as two 2.5 g vials consecutively, one right after the other (two back-to-back infusions or bolus injections). It is a specific antibody fragment; onset is within minutes [15].

**IF UNAVAILABLE:** 4-factor PCC, 50 units/kg (maximum 5,000 units) IV, with hemodialysis as an option [15].

**MONITOR:** PTT or thrombin time at baseline, 2 to 4 hours after idarucizumab, and every 12 hours; watch for rebound after 12 hours [15].`,
        recommendation: 'Idarucizumab 5 g IV (two 2.5 g doses no more than 15 minutes apart) for dabigatran-associated bleeding.',
        confidence: 'recommended',
        citation: [15],
        next: 'ht-dispo',
        summary: 'Idarucizumab 5 g IV; 4F-PCC if unavailable.',
        safetyLevel: 'critical',
    },
    {
        id: 'ht-xa',
        type: 'result',
        module: 6,
        title: 'Factor Xa Inhibitor Reversal',
        body: `**4-FACTOR PCC FIRST IN THE US** (off-label for these drugs): 25 to 50 units/kg IV bolus; use the higher end, 50 units/kg, for life-threatening or intracranial bleeding. Maximum and repeat dosing follow institutional protocol [15]. [4-factor PCC card](#/drug/pcc-4factor/doac reversal). PCC does not change the anti-Xa level [15].

**ANDEXANET:** US commercial sales ended 22 December 2025 after an FDA safety communication, so it is not available in the US [15]. Where it is available outside the US, ANNEXA-I (Xa-associated intracerebral hemorrhage) showed better hemostatic efficacy than usual care but more thrombotic events (10.3% versus 5.6%) and ischemic stroke (6.5% versus 1.5%), with no appreciable difference in 30-day death [14][15]. That trial enrolled spontaneous ICH.

**IF INGESTED UNDER 2 HOURS AGO:** activated charcoal 50 g is listed in the Anticoagulant Reversal consult [15].`,
        recommendation: '4-factor PCC 25 to 50 units/kg IV (50 units/kg for intracranial bleeding) for apixaban, rivaroxaban or edoxaban-associated bleeding in the US.',
        confidence: 'recommended',
        citation: [14, 15],
        next: 'ht-dispo',
        summary: '4F-PCC 50 units/kg for intracranial bleeding; andexanet is not marketed in the US; ANNEXA-I thrombotic signal.',
        safetyLevel: 'critical',
    },
    {
        id: 'ht-heparin',
        type: 'result',
        module: 6,
        title: 'Heparin and Enoxaparin Reversal',
        body: `**UNFRACTIONATED HEPARIN:** stopping the infusion is enough in most cases. For severe bleeding such as ICH, [protamine](#/drug/protamine/heparin reversal) 1 mg per 100 units of heparin (time-adjusted; maximum 50 mg) over 15 minutes. Rapid infusion causes hypotension and anaphylactoid reactions [15].

**ENOXAPARIN:** protamine neutralizes only about 50% of the anti-Xa activity. Within 8 hours of the dose: 1 mg per 1 mg enoxaparin (maximum 50 mg). 8 to 12 hours: 0.5 mg per 1 mg. Over 12 hours: unlikely to help [15].

**FONDAPARINUX:** protamine is not effective; consider 4-factor PCC [15].

Dose tool: [Protamine dosing](#/calculator/protamine-dosing).`,
        recommendation: 'Protamine for heparin-associated intracranial bleeding: 1 mg per 100 units of heparin, time-adjusted, maximum 50 mg; for enoxaparin within 8 hours, 1 mg per 1 mg.',
        confidence: 'recommended',
        citation: [15],
        next: 'ht-dispo',
        summary: 'Protamine 1 mg per 100 units heparin (max 50 mg); enoxaparin only partly reversed.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'protamine-dosing', label: 'Protamine Dosing' }],
    },
    {
        id: 'ht-antiplatelet',
        type: 'result',
        module: 6,
        title: 'Antiplatelet-Associated Bleeding',
        body: `**DO NOT TRANSFUSE PLATELETS ROUTINELY.** In PATCH, platelet transfusion for antiplatelet-associated spontaneous intracerebral hemorrhage was followed by worse outcomes: death or dependence at 3 months, adjusted common odds ratio 2.05 (95% CI 1.18 to 3.56); in-hospital death 24% versus 17%. The authors concluded transfusion cannot be recommended for this indication [13]. PATCH enrolled spontaneous ICH, not trauma.

**DESMOPRESSIN:** the Anticoagulant Reversal consult lists [DDAVP](#/drug/desmopressin/antiplatelet reversal) 0.3 to 0.4 mcg/kg IV over 20 to 30 minutes as the first-line option, usually a single dose [15].

**TICAGRELOR:** it is reversible, so platelet transfusion will not work [15].

Full page: [Anticoagulant Reversal consult](#/tree/anticoag-reversal).`,
        recommendation: 'Avoid platelet transfusion for antiplatelet-associated intracranial bleeding (PATCH); desmopressin 0.3 to 0.4 mcg/kg IV over 20 to 30 minutes is the app consult option.',
        confidence: 'consider',
        citation: [13, 15],
        next: 'ht-dispo',
        summary: 'PATCH: platelets worsened outcome in antiplatelet ICH; desmopressin is the app consult option.',
        safetyLevel: 'warning',
    },
    // ------------------------------------------------------------------ Module 7: Disposition
    {
        id: 'ht-dispo',
        type: 'question',
        module: 7,
        title: 'Disposition',
        body: `Decide by the CT result and the exam.

**ADMIT, WITH NEUROSURGERY INPUT:** an intracranial lesion on CT, a skull-base or depressed fracture, a GCS that stays below 15, or any anticoagulated patient with bleeding.

**DISCHARGE PATHWAY:** a rule-negative or normal-CT patient who is back to GCS 15 [1][2].

No source reviewed gives discharge criteria after a normal CT, so use your institutional policy.`,
        options: [
            { label: 'Normal CT or rule negative, GCS 15', description: 'Discharge pathway', next: 'ht-dispo-mild' },
            { label: 'CT lesion, fracture, anticoagulated bleed, or GCS under 15', description: 'Admit', next: 'ht-admit', urgency: 'urgent' },
        ],
        citation: [1, 2, 11, 12, 15, 18],
        summary: 'Admit with neurosurgery input for lesions or fractures; discharge pathway only for a negative rule or CT and GCS 15.',
    },
    {
        id: 'ht-dispo-mild',
        type: 'result',
        module: 7,
        title: 'Discharge After Minor Head Injury',
        body: `**CRITERIA:** no source reviewed gives formal discharge criteria after a normal CT. Apply your institutional policy and judgment. A patient with a skull-base fracture is admitted [12].

**COUNSELING (app Concussion Checklist, Amsterdam 2022 consensus):** cognitive rest for the first 24 to 48 hours, normal sleep, no alcohol, no driving until symptom-free at rest [20].

**RETURN PRECAUTIONS:** worsening headache, repeated vomiting, weakness, seizure or confusion [20].

**MORE:** [Concussion Checklist](#/info/sports-concussion-checklist), [Sports Injuries consult](#/tree/sports-injuries).`,
        recommendation: 'Discharge only with return precautions: worsening headache, repeated vomiting, weakness, seizure, confusion.',
        confidence: 'consider',
        citation: [12, 20],
        summary: 'Discharge counseling and return precautions; no verified post-CT discharge criteria.',
    },
    {
        id: 'ht-admit',
        type: 'result',
        module: 7,
        title: 'Admit and Neurosurgery Input',
        body: `**ADMIT FOR:**
- An intracranial lesion on CT: neurosurgery decides on surgery: [triggers](#/node/ht-neurosurg) [18]
- A fracture of the base of the skull; bed rest and head elevation until any CSF leak stops [12]
- An open depressed skull fracture: operation and antibiotics [11]
- A bleed on an anticoagulant: reverse now, then monitor the coagulation labs the reversal page lists [15]
- A GCS that does not return to 15
- Intracranial bleeding on CT within 3 hours of injury: consider [tranexamic acid](#/node/ht-txa) [8]

**TRANSFER:** if no neurosurgeon is on site, arrange transfer; the [Brain Herniation consult](#/tree/brain-herniation) covers the burr hole bridge [18]. Children: [Pediatric Trauma consult](#/tree/peds-trauma) [21].

**WORSENING:** any new pupil change, posturing or GCS fall returns to [Herniation signs](#/node/ht-herniation-now).`,
        recommendation: 'Admit patients with an intracranial lesion, skull-base or depressed fracture, an anticoagulated bleed or a persistently abnormal GCS; involve neurosurgery or arrange transfer.',
        confidence: 'recommended',
        citation: [8, 11, 12, 15, 18, 21],
        summary: 'Admit for CT lesions, skull fractures, anticoagulated bleeds and persistent GCS under 15; neurosurgery or transfer.',
        safetyLevel: 'warning',
    },
];
export const HEAD_TRAUMA_MODULE_LABELS = [
    'First Look',
    'Who Needs CT',
    'Exam Findings',
    'Herniation',
    'Moderate and Severe TBI',
    'Special Situations',
    'Disposition',
];
export const HEAD_TRAUMA_CITATIONS = [
    { num: 1, text: 'Stiell IG, Wells GA, Vandemheen K, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391-1396. PMID 11356436. doi:10.1016/S0140-6736(00)04561-X. Abstract only; full text not reviewed.' },
    { num: 2, text: 'Haydel MJ, Preston CA, Mills TJ, Luber S, Blaudeau E, DeBlieux PM. Indications for computed tomography in patients with minor head injury. N Engl J Med. 2000;343(2):100-105. PMID 10891517. doi:10.1056/NEJM200007133430204. Abstract only; full text not reviewed.' },
    { num: 3, text: 'Stiell IG, Clement CM, Rowe BH, et al. Comparison of the Canadian CT Head Rule and the New Orleans Criteria in patients with minor head injury. JAMA. 2005;294(12):1511-1518. PMID 16189364.' },
    { num: 4, text: 'Kuppermann N, Holmes JF, Dayan PS, et al. Identification of children at very low risk of clinically-important brain injuries after head trauma: a prospective cohort study. Lancet. 2009;374(9696):1160-1170. PMID 19758692. doi:10.1016/S0140-6736(09)61558-0. Abstract fragments only; the full criteria lists were not reviewed.' },
    { num: 5, text: 'Teasdale G, Jennett B. Assessment of coma and impaired consciousness. A practical scale. Lancet. 1974;2(7872):81-84. PMID 4136544. Citation checked in Europe PMC; the paper was not reviewed.' },
    { num: 6, text: 'Carney N, Totten AM, O\'Reilly C, et al. Guidelines for the Management of Severe Traumatic Brain Injury, Fourth Edition. Neurosurgery. 2017;80(1):6-15. PMID 27654000. doi:10.1227/NEU.0000000000001432. Executive summary read in full (2016 online-first PDF).' },
    { num: 7, text: 'Cook AM, Morgan Jones G, Hawryluk GWJ, et al. Guidelines for the Acute Treatment of Cerebral Edema in Neurocritical Care Patients. Neurocrit Care. 2020;32:647-666. PMID 32227294. doi:10.1007/s12028-020-00959-7. PMC7272487. Full text read. The guideline gives no doses for 3% saline or mannitol and no hard cutoff for osmolar gap.' },
    { num: 8, text: 'CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3): a randomised, placebo-controlled trial. Lancet. 2019;394(10210):1713-1723. PMID 31623894. PMC6853170. Full text read.' },
    { num: 9, text: 'Schiff N. Brain Herniation. Merck Manual Professional Version. Full review Jul 2026; peer reviewed by Levin MC. https://www.merckmanuals.com/professional/neurologic-disorders/coma-and-impaired-consciousness/brain-herniation. Web page read in full.' },
    { num: 10, text: 'WikEM. Brain herniation syndromes. https://wikem.org/wiki/Brain_herniation_syndromes. Secondary wiki source; not peer reviewed.' },
    { num: 11, text: 'Bullock MR, Chesnut R, Ghajar J, et al. Surgical management of depressed cranial fractures. Neurosurgery. 2006;58(3 Suppl):S56-60. PMID 16540744. doi:10.1227/01.NEU.0000210367.14043.0E. Abstract only; full text not reviewed.' },
    { num: 12, text: 'Mao G. Skull Fracture. Merck Manual Consumer Version. Oct 2026. https://www.merckmanuals.com/home/injuries-and-poisoning/head-injuries/skull-fracture. Web page read; consumer-level source.' },
    { num: 13, text: 'Baharoglu MI, Cordonnier C, Al-Shahi Salman R, et al. Platelet transfusion versus standard care after acute stroke due to spontaneous cerebral haemorrhage associated with antiplatelet therapy (PATCH). Lancet. 2016;387(10038):2605-2613. PMID 27178479. doi:10.1016/S0140-6736(16)30392-0. Abstract only. Spontaneous ICH, not trauma.' },
    { num: 14, text: 'Connolly SJ, Sharma M, Cohen AT, et al. Andexanet for Factor Xa Inhibitor-Associated Acute Intracerebral Hemorrhage (ANNEXA-I). N Engl J Med. 2024;390(19):1745-1755. doi:10.1056/NEJMoa2313040. Figures as listed in the myMedKitt Anticoagulant Reversal consult. Spontaneous ICH, not trauma.' },
    { num: 15, text: 'myMedKitt Anticoagulant Reversal consult (anticoag-reversal): warfarin, dabigatran, Xa inhibitor, heparin, LMWH and antiplatelet reversal doses and the FDA Andexxa withdrawal (US sales ended 22 December 2025). Doses are copied from that audited consult; the primary guidelines were not reviewed for this consult.' },
    { num: 16, text: 'myMedKitt drug cards: Hypertonic Saline (3% and 23.4% dosing), Mannitol, Levetiracetam. Doses are copied from the app\'s drug cards; the card for hypertonic saline cites Cook 2020, which itself gives no dose.' },
    { num: 17, text: 'myMedKitt Burr Hole consult (burr-hole), seizure prophylaxis: Frontera JA, et al. Neurocrit Care. 2024;40(3):819-844 (levetiracetam suggested over phenytoin, weak recommendation, low-quality evidence, 7 days or less; dose not guideline-specified). Cited through the app consult; the guideline was not reviewed.' },
    { num: 18, text: 'myMedKitt Brain Herniation consult (brain-herniation): immediate actions, head position, airway, burr hole and surgical thresholds.' },
    { num: 19, text: 'myMedKitt CT Decision Support consult (ct-decision-support): Canadian CT Head Rule population and exclusions, anticoagulation and GCS under 13. Cites Stiell 2001; the exclusion list was not verified against the paper.' },
    { num: 20, text: 'myMedKitt Concussion Sideline Checklist (sports-concussion-checklist), discharge counseling. Based on Patricios JS, et al. Br J Sports Med. 2023;57(11):695-711 (Amsterdam 2022 consensus).' },
    { num: 21, text: 'myMedKitt Pediatric Trauma consult (peds-trauma): PECARN high-risk predictors by age group and pediatric head trauma pathway.' },
    { num: 22, text: 'American College of Surgeons Committee on Trauma. TQIP Best Practices Guidelines: Transfusion in Trauma. November 2026. https://www.facs.org/best-practices-guidelines/transfusion-in-trauma' },
    { num: 23, text: 'Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27(1):80. doi:10.1186/s13054-023-04327-7. PMID 36859355' },
];
export const HEAD_TRAUMA_NODE_COUNT = HEAD_TRAUMA_NODES.length;
