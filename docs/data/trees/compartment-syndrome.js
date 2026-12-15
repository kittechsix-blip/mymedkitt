// myMedKitt: Compartment Syndrome (Ortho). Recognize -> Exam -> Relieve now -> Measure -> Decide and operate -> Special sites -> Differential -> Disposition
// Evidence is limited to the sources in CITATIONS. Secondary and extract-only sources are labeled in their citation text.
// No drug doses are stated: none of the sources reviewed gives analgesic or oxygen doses. Drug cards hold the doses.
// Threshold wording: BOAST and Garner say delta-P below 30; McMillan, patient.info and the teaching line Andy supplied say 30 or less. The calculator flags 30 or less and shows the BOAST wording.
// Limb position is a documented source conflict (BOAST elevates; MSD procedure page and WikEM use heart level). See cs-position.
export const COMPARTMENT_SYNDROME_CRITICAL_ACTIONS = [
    { text: 'Palpable pulses and normal capillary refill do not exclude compartment syndrome: pulselessness is a late sign', nodeId: 'cs-pulses' },
    { text: 'Release every circumferential dressing, cast and splint down to skin and reassess within 30 minutes', nodeId: 'cs-relieve' },
    { text: 'Delta pressure (diastolic BP minus compartment pressure) of 30 mm Hg or less with a consistent exam: emergency fasciotomy', nodeId: 'cs-deltap' },
    { text: 'Consistent exam: do not delay the surgical call to measure a pressure', nodeId: 'cs-fasciotomy' },
    { text: 'Measure every compartment of the limb, close to the injury, and repeat: one normal or low reading does not decide', nodeId: 'cs-pitfalls' },
    { text: 'Cannot examine (obtunded, nerve block, young child): use repeated or continuous pressure measurement', nodeId: 'cs-unreliable' },
];
export const COMPARTMENT_SYNDROME_NODES = [
    {
        id: 'cs-start',
        type: 'question',
        module: 1,
        title: 'Compartment Syndrome',
        body: `[Compartment Syndrome Steps Summary](#/info/cs-summary)

**ALSO SEARCHED AS:** pain out of proportion leg, tense swollen limb, fasciotomy, compartment pressure measurement, delta P, Volkmann ischemia, tight cast.

**FIRST QUESTION:** is pressure inside a closed muscle compartment cutting off perfusion? Acute compartment syndrome is a surgical emergency, and early diagnosis and treatment is what prevents morbidity [1][6]. Reversible nerve injury can occur within 1 hour and muscle necrosis can appear after as little as 3 hours [6].

**TOOLS:** [Delta-P calculator](#/calculator/cs-delta-p), [Compartments and nerves](#/info/cs-compartments-map), [How to measure](#/info/cs-measure-technique), [Is it compartment syndrome?](#/info/cs-differential), [Causes and high-risk list](#/info/cs-causes), [Summary and image credits](#/info/cs-summary).`,
        options: [
            { label: 'Pain out of proportion, tense limb, or rising analgesia', description: 'Suspect it now', next: 'cs-signs', urgency: 'critical' },
            { label: 'High-risk injury or situation, no symptoms yet', description: 'Fracture, crush, tight cast, reperfusion, burn', next: 'cs-risk', urgency: 'urgent' },
            { label: 'Cannot examine reliably', description: 'Obtunded, intubated, nerve block or epidural, young child', next: 'cs-unreliable', urgency: 'urgent' },
            { label: 'Specific region or population', description: 'Forearm, hand or foot, thigh or gluteal, child, exertional', next: 'cs-where' },
            { label: 'Painful swollen limb, not sure what it is', description: 'DVT, infection, ischemia, rhabdomyolysis, fracture pain', next: 'cs-ddx' },
        ],
        citation: [1, 6],
        summary: 'Acute compartment syndrome is a surgical emergency; recognize it from the exam, not from the pulses.',
        safetyLevel: 'critical',
    },
    {
        id: 'cs-risk',
        type: 'info',
        module: 1,
        title: 'Who Is at High Risk',
        body: `**FRACTURE IS THE MOST COMMON CAUSE.** In a 164-patient series, fracture caused 69% and tibial shaft fracture alone 30% [3]. Another review puts about 40% of trauma-related cases after tibial shaft fracture, with an incidence of 1 to 10% in that fracture group, 23% from soft tissue injury alone and 18% from forearm fractures [6]. Closed tibial shaft fracture is about one-third of all cases and radius-ulna shaft fracture about 20% [4].

**WHO:** male sex and age under 35 for traumatic causes [3]. Proximal tibial and fibular fractures carry a higher rate than middle or distal ones [5]. Open fractures are not protected: an open fracture can still develop it [5].

**RISK BY INJURY TYPE:** combined arterial and venous injury 41.8%, open fracture 5.9%, closed fracture 2.2% in one large trauma review [5].

**AT-RISK PATIENTS NEED SERIAL EXAMS.** Hourly assessment with documentation, including when findings are absent, is the BOAST standard [1]. A trauma screening protocol checked at-risk patients every 4 hours for 48 hours [5].

Full list of causes: [Causes and high-risk list](#/info/cs-causes).`,
        next: 'cs-causes2',
        citation: [1, 3, 4, 5, 6],
        summary: 'Tibial shaft and forearm fractures lead; at-risk patients get hourly documented exams.',
    },
    {
        id: 'cs-causes2',
        type: 'info',
        module: 1,
        title: 'Causes Beyond Fracture',
        body: `**COMMON:** fractures, severe contusion or crush injury, and reperfusion injury after vascular injury and repair [7].

**LESS COMMON, EASY TO MISS:**
- Burns, including circumferential eschar [7]
- Tight casts, bandages and other rigid circumferential devices [7]; bivalving a cast lowers pressure by as much as 47% [6]
- Prolonged compression of a limb during coma or after drug overdose [7]
- [High-pressure injection injury of the hand](#/tree/high-pressure-injection) after a paint gun, grease gun or hydraulic leak requires immediate hand surgery consultation [15].
- Snakebite [7]; intravenous drug injection or infiltration [6][13]
- Severe or unaccustomed exertion [4][7]
- Anticoagulation or bleeding disorders such as hemophilia and leukemia [4][10]
- Surgical positioning, tourniquet time over 120 minutes and ill-fitting stockings [3]
- Nephrotic syndrome, viral myositis, hypothyroidism, diabetes, ruptured Baker cyst, group A streptococcal infection [4][5]

**NON-FRACTURE CASES ARE DELAYED.** Non-fracture causes can delay the diagnosis by up to 13 hours [3]. In children the median delay is 48 hours with muscle necrosis in 54% [13].

**RELATED CONSULTS:** [Burns](#/tree/burns), [Snake Envenomation](#/tree/snake-envenomation), [Rhabdomyolysis](#/tree/rhabdomyolysis), [Hemophilia](#/tree/hemophilia), [Vasopressor Extravasation](#/tree/vasopressor-extravasation), [Splinting](#/tree/splinting).`,
        next: 'cs-signs',
        calculatorLinks: [{ id: 'high-pressure-injection', kind: 'tree', label: 'High-pressure injection injury' }],
        citation: [3, 4, 5, 6, 7, 10, 13, 15],
        summary: 'Burns, tight casts, compression, snakebite, infiltration, exertion and bleeding disorders also cause it, often with delay.',
    },
    {
        id: 'cs-signs',
        type: 'info',
        module: 2,
        title: 'Pain Out of Proportion in the Leg or Arm: Presentation and the 6 Ps',
        body: `**THE EARLIEST SYMPTOM** is worsening pain out of proportion to the apparent injury [7]. Pain at rest and with passive stretch is almost always found in evolving cases [4]. Rising analgesic requirement should raise suspicion [3].

**WHAT EXAMINING FINDS:**
- Tense, swollen compartment on palpation [7]; palpation alone was only 54% sensitive in one study [3]
- Pain on passive stretch of the muscles in the compartment [7]
- Paresthesia is the first sign of nerve ischemia and nerves are more sensitive to ischemia than muscle [3][4]
- Compare serial exams: a change over time carries information a single exam does not [3]

**HOW MUCH TO TRUST PASSIVE STRETCH:** specificity 97% and negative predictive value 98%, but sensitivity only 19% and positive predictive value 14% [6]. A positive stretch test is worth acting on; a negative one does not clear the limb.

**THE 6 PS ARE LATE AND POOR.** Pain, paresthesia, pallor, pulselessness, paralysis and poikilothermia: all but pain and paresthesia usually appear after irreversible damage [3][5][6]. One review treats them as of historic significance, not a diagnostic algorithm [3]. The MSD Manual lists 5 Ps (no poikilothermia) [7]. Pallor and pulselessness mean necrosis [7].

**PAIN CAN BE ABSENT** late, with regional anesthesia, with sedation, and in rare painless cases [4][5]. Absence of pain does not rule it out [5].

**TIME:** irreversible ischemic change starts at about 8 hours [3]. A fasciotomy more than 8 hours after injury carries a significantly higher infection risk [5].`,
        next: 'cs-compartment-findings',
        citation: [3, 4, 5, 6, 7],
        summary: 'Pain out of proportion, stretch pain, tense swelling and paresthesia; the 6 Ps are late and insensitive.',
        safetyLevel: 'warning',
    },
    {
        id: 'cs-compartment-findings',
        type: 'info',
        module: 2,
        title: 'Where to Look: Compartments, Nerves, Movements',
        body: `**LOWER LEG, 4 COMPARTMENTS** [5][8]. Measure and examine all four, even though the anterior compartment is the one at highest risk [5].
- Anterior: deep peroneal nerve at risk [10][14]. Passive ankle plantar flexion and toe flexion worsen the pain [7]. Numbness in the first web space and toe extension weakness point to deep peroneal compression [13]
- Lateral: peroneal compartment, with the superficial peroneal nerve (deep and superficial peroneal nerves are both listed) [10][14]. Movement that raises the pressure reading: foot and ankle inversion [8]
- Deep posterior: posterior tibial nerve and vessels, peroneal artery [10]. Movement that raises the reading: toe extension and ankle eversion [8]. This is the most commonly missed compartment at fasciotomy [5]
- Superficial posterior: no major nerve or vessel listed [10]; the tibial nerve runs in the deep posterior compartment (see figure). Movement that raises the reading: foot dorsiflexion [8]

**FOREARM** [4][9][10]: volar compartment (most commonly involved; median and ulnar nerves, radial and ulnar arteries at risk), dorsal compartment (posterior interosseous nerve) and the mobile wad. Movement that raises the reading: finger and wrist extension for volar, wrist or finger flexion for dorsal, ulnar deviation for the mobile wad [9]. The forearm compartments are not fully independent as they are in the leg [4].

**GLUTEAL:** sciatic nerve palsy is the neurologic risk [10].

**NOT SOURCED HERE:** the sensory and motor findings of the lateral and posterior compartments, and the compartment anatomy of the hand, foot, thigh and arm, were not found in a source read for this consult, so they are not stated.

Cross-section figure and the full map: [Compartments and nerves](#/info/cs-compartments-map).`,
        images: [
            {
                src: 'images/compartment-syndrome/leg-compartments-gray440.svg',
                alt: 'Cross-section through the middle of the leg with four fascial compartments colored: anterior red, lateral blue, deep posterior green and superficial posterior purple, with labelled muscles, nerves and vessels',
                caption: 'Mid-leg cross-section with the four fascial compartments colored. Henry Vandyke Carter, Gray\'s Anatomy fig. 440, public domain, via Wikimedia Commons (File:Gray440 - Fascial compartments of leg.svg).',
            },
        ],
        next: 'cs-pulses',
        citation: [4, 5, 7, 8, 9, 10, 13, 14],
        summary: 'Four leg compartments and their nerves; examine all of them; the deep posterior is the one most often missed.',
    },
    {
        id: 'cs-pulses',
        type: 'info',
        module: 2,
        title: 'Palpable Pulses Do Not Exclude It',
        body: `**PULSES, CAPILLARY REFILL AND NORMAL PRESSURES DO NOT EXCLUDE COMPARTMENT SYNDROME** [8][9].

**WHY:** compartment pressure is usually not high enough to compress the arteries [4]. Capillary refill is often present even in well-developed cases without arterial injury [4]. Perfusion fails at the capillary level, long before pulses disappear [7]. Normal compartment pressure is about 8 mm Hg or less, and capillary perfusion slows and may stop once pressure exceeds normal capillary pressure, about 8 mm Hg [4][7].

**WHAT A MISSING PULSE MEANS:** pulselessness and pallor indicate necrosis, or a direct arterial injury [4][7]. Diagnosis and treatment should begin before pallor or pulselessness develops [7][8].

**TEACHING LINE:** calculate the delta pressure (diastolic BP minus compartment pressure). A value of 30 mm Hg or less with a consistent exam means the patient needs fasciotomy [6][10]. Use the [Delta-P calculator](#/calculator/cs-delta-p).

**IF THE PULSE IS TRULY ABSENT:** think arterial injury or acute limb ischemia as well, which can coexist: [Ischemic Limb consult](#/tree/ischemic-limb).`,
        next: 'cs-exam-verdict',
        citation: [3, 4, 6, 7, 8, 9, 10],
        summary: 'Compartment pressure rarely stops arterial flow; normal pulses and refill never exclude the diagnosis.',
        safetyLevel: 'critical',
    },
    {
        id: 'cs-unreliable',
        type: 'question',
        module: 2,
        title: 'Cannot Examine Reliably',
        body: `**WHO:** obtunded or intubated patients, patients with an epidural or nerve block, and young children cannot report the early symptom, which is pain [3][5]. The exam can still be done, but it then detects a later stage with a worse outlook [5].

**WHAT THE GUIDELINES SAY:**
- BOAST: hospitals need clear guidance for patients where clinical assessment is not possible, for example impaired consciousness or regional blockade [1]
- AAOS 2025 (consensus opinion): without a dependable exam, repeated or continuous intracompartmental pressure measurement is recommended until compartment syndrome is diagnosed or ruled out [2]
- Use pressure monitoring liberally in these patients [5]; continuous monitoring has been advocated in the obtunded patient [3]

**BLOCKS:** neuraxial anesthesia may complicate the diagnosis, so examine often or monitor pressure [2]. See [analgesia and blocks](#/node/cs-block).`,
        options: [
            { label: 'Adult or adolescent: release dressings and measure', description: 'Relieve first, then pressure monitoring', next: 'cs-relieve', urgency: 'urgent' },
            { label: 'Young child', description: 'Different signs and different baseline pressures', next: 'cs-peds', urgency: 'urgent' },
        ],
        citation: [1, 2, 3, 5],
        summary: 'When the exam is unreliable, measure compartment pressures repeatedly or continuously.',
        safetyLevel: 'critical',
    },
    {
        id: 'cs-exam-verdict',
        type: 'question',
        module: 2,
        title: 'What Does the Exam Show?',
        body: `Decide from the whole picture: mechanism, pain out of proportion, escalating analgesic need, stretch pain, tense compartment and paresthesia, repeated over time [3][6].

**STRONG PICTURE:** pain out of proportion plus stretch pain or a tense compartment. BOAST says immediate surgical decompression should follow a diagnosis [1].

**EQUIVOCAL OR INCOMPLETE:** BOAST says repeat the exam hourly, consider measuring every suspected compartment together with a blood pressure, and have a senior surgeon decide [1].

Every patient with symptoms or signs gets the same first step: [release what is squeezing the limb](#/node/cs-relieve) [1].`,
        options: [
            { label: 'Consistent exam: pain out of proportion plus stretch pain or tense compartment', description: 'Relieve now and call the surgeon', next: 'cs-relieve', urgency: 'critical' },
            { label: 'Equivocal or incomplete exam', description: 'Relieve, then measure and repeat', next: 'cs-relieve', urgency: 'urgent' },
            { label: 'Late presentation or missed diagnosis', description: 'Pulseless, paralysed, or long after injury', next: 'cs-late', urgency: 'critical' },
            { label: 'Exam normal, but high-risk limb', description: 'Serial checks', next: 'cs-serial' },
            { label: 'Something else more likely', description: 'Differential', next: 'cs-ddx' },
        ],
        citation: [1, 3, 6],
        summary: 'Pick the lane: consistent, equivocal, late, normal but at risk, or something else.',
        safetyLevel: 'critical',
    },
    {
        id: 'cs-relieve',
        type: 'info',
        module: 3,
        title: 'Release Everything That Squeezes the Limb',
        body: `**DO THIS FIRST, FOR EVERY PATIENT WITH SYMPTOMS OR SIGNS.** BOAST: release circumferential dressings so the skin is exposed, and reassess within 30 minutes [1].

**WHAT TO REMOVE:** constricting devices such as a cast, splint or tight bandage [7]. Splitting a plaster alone is not enough; remove the constricting dressings [10]. At one institution, patients with significant swelling or an injury linked to compartment syndrome get splints or bivalved casts [3]. Bivalving a cast lowered pressure by as much as 47% in one study [6]. See [Splinting](#/tree/splinting).

**IF THE DIAGNOSIS IS ALREADY CLEAR:** once the decision for fasciotomy is made, theatre arrangements are expedited, dressings are loosened or removed, and baseline bloods and a group and screen are sent [4].

**CALL THE SURGEON EARLY.** Diagnosis is often difficult, so consult orthopedic or general surgery early [8].`,
        next: 'cs-position',
        citation: [1, 3, 4, 6, 7, 8, 10],
        recommendation: 'Remove every circumferential dressing, cast and splint down to skin and reassess within 30 minutes; call the surgeon early.',
        confidence: 'recommended',
        summary: 'Expose the skin, remove constricting devices, reassess within 30 minutes, call the surgeon.',
        safetyLevel: 'critical',
    },
    {
        id: 'cs-position',
        type: 'info',
        module: 3,
        title: 'Limb Position: Sources Disagree',
        body: `**HEART LEVEL:** the MSD Manual measurement procedure places the affected limb at heart level [8][9]. WikEM advises heart level, noting that elevation may reduce arterial perfusion and a dependent limb worsens edema [11]. WikEM is a secondary source and gives no primary citation for this point.

**ELEVATION:** BOAST says release dressings and elevate the limb, then reassess within 30 minutes [1]. A review says to keep the leg elevated to increase venous return and decrease swelling while theatre is arranged [4]. The MSD treatment page does not mention limb position [7].

**DEFAULT IN THIS CONSULT:** keep the limb at heart level, not held high above it [8][11]. If your hospital protocol follows BOAST and elevates, the sources do not settle it; note it and follow the protocol.

The [Rhabdomyolysis consult](#/tree/rhabdomyolysis) also says not to elevate the limb.`,
        next: 'cs-support',
        citation: [1, 4, 7, 8, 9, 11],
        recommendation: 'Keep the limb at heart level; sources disagree on elevation.',
        confidence: 'consider',
        summary: 'Heart level by default; BOAST says elevate; sources conflict.',
        safetyLevel: 'warning',
    },
    {
        id: 'cs-support',
        type: 'info',
        module: 3,
        title: 'Keep Normotensive, Oxygen, Systemic Care',
        body: `**BLOOD PRESSURE:** correct hypotension [7]. In children the standard treatment is to maintain a normal blood pressure [13]. Delta pressure depends on the diastolic pressure, so a low blood pressure makes the number look worse: always record the blood pressure at the moment of the measurement [1].

**OXYGEN:** supplemental oxygen as needed [7].

**LABS:** CK, potassium and renal function; treat hyperkalemia and rhabdomyolysis as needed [7]. See [Rhabdomyolysis and myoglobinuria](#/node/cs-rhabdo).

**BASELINE BEFORE SURGERY:** baseline bloods and a group and screen [4].

No doses are given here: none of the sources reviewed states analgesic or oxygen doses. Use the app drug cards and local protocol.`,
        next: 'cs-block',
        citation: [1, 4, 7, 13],
        recommendation: 'Correct hypotension, give supplemental oxygen as needed, and check CK, potassium and renal function.',
        confidence: 'recommended',
        summary: 'Treat hypotension, oxygen as needed, check CK, potassium and creatinine.',
    },
    {
        id: 'cs-block',
        type: 'info',
        module: 3,
        title: 'Analgesia Without Masking',
        body: `**TREAT THE PAIN, AND WRITE IT DOWN.** The MSD Manual lists analgesia as an initial measure [7]. BOAST: record the dose and rate of administration of analgesics, particularly opiates, and document the level of pain and response to analgesia [1]. Escalating analgesic need is itself a warning sign [3].

**REGIONAL ANESTHESIA:**
- BOAST: use should follow joint decision making among patient, anesthetist and surgeon, with documented consent, and an agreed policy covering who monitors for compartment syndrome afterward [1]
- Monitoring after a block should be invasive monitoring or review by staff trained in regional anesthesia and the assessment of compartment syndrome [1]
- Long-acting blocks and dense motor and sensory blocks are ill-advised in at-risk patients; short-acting blocks or titrated catheter analgesia let pain be assessed [3]
- Neuraxial anesthesia may complicate the diagnosis; examine often or monitor pressure [2]
- A triple nerve block hid an anterior compartment pressure of 108 mm Hg for 48 hours in one case report [3]

**NEW PARESTHESIA OR PAIN AFTER A BLOCK:** do not assume it is the block: measure pressures [3].`,
        next: 'cs-measure-q',
        citation: [1, 2, 3, 7],
        recommendation: 'Treat pain, document analgesic dose and response, and avoid dense or long-acting blocks in at-risk limbs.',
        confidence: 'recommended',
        summary: 'Document analgesia; avoid dense long-acting blocks; escalating needs are a sign.',
    },
    {
        id: 'cs-measure-q',
        type: 'question',
        module: 4,
        title: 'Measure a Pressure?',
        body: `**CLEAR CLINICAL DIAGNOSIS:** BOAST says immediate surgical decompression follows a diagnosis [1]. One secondary source adds: do not delay fasciotomy to measure pressure when the picture is clear [11].

**EQUIVOCAL OR UNRELIABLE EXAM:** consider intracompartmental pressure measurement of all suspected compartments with a concurrent blood pressure, and review by a senior surgeon [1]. Pressure measurement is more sensitive and specific than the exam alone, but it is best used when clinical suspicion is raised, not as a screening tool [3][6]. The AAOS 2025 guideline gives moderate-strength support for pressure monitoring as an aid to diagnosis [2].

**NOT FOR AN ALERT PATIENT WITH NORMAL SENSATION AS FIRST LINE** [3].`,
        options: [
            { label: 'Clear clinical diagnosis', description: 'Go to the surgeon and fasciotomy', next: 'cs-fasciotomy', urgency: 'critical' },
            { label: 'Equivocal or unreliable exam: measure', description: 'Technique, sites, pitfalls', next: 'cs-technique', urgency: 'urgent' },
            { label: 'I already have a pressure and a diastolic BP', description: 'Delta-P', next: 'cs-deltap' },
        ],
        citation: [1, 2, 3, 6, 11],
        summary: 'Clear diagnosis: operate. Equivocal or unreliable exam: measure all suspected compartments.',
        safetyLevel: 'critical',
    },
    {
        id: 'cs-technique',
        type: 'info',
        module: 4,
        title: 'Technique: Handheld Device or Arterial Line Set-up',
        body: `**DEVICES:** a handheld monitor such as the Stryker system, a needle with an arterial-line transducer set-up, or the original Whitesides apparatus (IV tubing, three-way stopcock, syringe and manometer) [4][5]. One comparison found the arterial-line manometer most accurate, then the Stryker device, and side-port needles better than straight needles [4]. Models differ little in accuracy [3].

**STRYKER-TYPE STEPS** [5][8]:
- Baseline neurovascular exam first [8]
- Sterile gloves, drape and chlorhexidine; limb at heart level, needle perpendicular to the compartment [8]
- Zero the monitor to 00 and rezero before every measurement [8]
- Raise a small lidocaine wheal at the entry site only: injecting anesthetic into the deep tissue can falsely raise the reading [8]
- Insert the needle gently to the target depth, inject 0.3 mL sterile saline, wait for the display to equilibrate, record the pressure [5][8]. Volumes differ by device (0.1 mL for some), so follow the device instructions [3]
- Dress all needle sites and repeat the neurovascular exam [8]

**ARTERIAL-LINE ALTERNATIVE:** if the dedicated system is not available, a pressure-transducing system like an arterial line can be used [5].

**CONTINUOUS MONITORING:** a slit catheter connected to a transducer measures one compartment at a time; sensitivity 94% and specificity 98% in one series [5].

**CONTRAINDICATIONS:** none absolute. Relative: infection of the skin or deeper tissue at the needle site (use another site) and a bleeding diathesis [8].

Needle sites: [Measurement technique page](#/info/cs-measure-technique).`,
        next: 'cs-sites-leg',
        citation: [3, 4, 5, 8],
        summary: 'Zero, wheal only, 0.3 mL saline, record at equilibrium; arterial-line set-up if no dedicated device.',
    },
    {
        id: 'cs-sites-leg',
        type: 'info',
        module: 4,
        title: 'Needle Sites: Four Leg Compartments',
        body: `Landmarks are taken at the junction of the proximal and middle thirds of the leg [8]. Details from the MSD Manual procedure page [8]:
- Anterior (patient supine): enter about 1 cm lateral to the anterior tibial border, perpendicular to the skin. No fixed depth is given: advance until finger pressure over the compartment, or foot plantar flexion or dorsiflexion, raises the reading
- Lateral: enter just in front of the posterior border of the fibula, on the lateral leg, perpendicular to the skin toward the fibula, 1 to 1.5 cm deep; if the needle hits bone, withdraw 0.5 cm; confirm with foot and ankle inversion
- Deep posterior (supine): enter just behind the medial tibial border, perpendicular to the skin and angled toward the posterior border of the fibula, 2 to 4 cm deep; confirm with toe extension and ankle eversion
- Superficial posterior (prone): along a transverse line at the same level, 3 to 5 cm to either side of the midline, perpendicular to the skin toward the center of the leg, 2 to 4 cm deep; confirm with foot dorsiflexion

Measure all four compartments, not only the one thought to be at highest risk [5][8].`,
        images: [
            {
                src: 'images/compartment-syndrome/leg-needle-sites.svg',
                alt: 'Schematic leg cross-section with arrows showing needle entry directions into the anterior, lateral, deep posterior and superficial posterior compartments',
                caption: 'Needle entry directions for the four lower-leg compartments (schematic, not to scale). Original work, Kittech Six; sites and depths from the MSD Manual Professional procedure page.',
            },
        ],
        next: 'cs-sites-arm',
        citation: [5, 8],
        summary: 'Anterior 1 cm lateral to the tibial border; lateral 1 to 1.5 cm; deep posterior 2 to 4 cm; superficial posterior prone, 2 to 4 cm.',
    },
    {
        id: 'cs-sites-arm',
        type: 'info',
        module: 4,
        title: 'Needle Sites: Forearm',
        body: `Details from the MSD Manual forearm procedure page [9]. Limb at heart level, needle perpendicular to the compartment, same zeroing and wheal steps as the leg [9]:
- Volar (most commonly affected; supine, forearm supinated): find the palmaris longus tendon and enter just medial to it at the junction of the proximal and middle thirds of the forearm, toward the posterior border of the ulna, 1 to 2 cm deep; confirm with finger and wrist extension
- Dorsal (forearm pronated): palpate the posterior ulna at the same level and enter about 1 to 2 cm lateral to it, 1 to 2 cm deep; confirm with wrist or finger flexion
- Mobile wad (arm supinated): the most lateral part of the forearm at the same level, lateral to the radius, 1 to 1.5 cm deep; confirm with ulnar deviation of the wrist

Measure every possibly involved compartment [9]. Needle sites for the hand, foot, thigh, gluteal region and arm were not found in the sources read and are not given here.`,
        images: [
            {
                src: 'images/compartment-syndrome/forearm-section-gray417.png',
                alt: 'Cross-section of the forearm with labelled muscles, the radius and ulna, and the arteries and nerves',
                caption: 'Cross-section of the forearm. Henry Vandyke Carter, Gray\'s Anatomy fig. 417 (color version), public domain, via Wikimedia Commons (File:Gray417 color.PNG).',
            },
        ],
        next: 'cs-pitfalls',
        citation: [4, 9],
        summary: 'Volar beside the palmaris longus, dorsal beside the ulna, mobile wad over the radius; measure every compartment.',
    },
    {
        id: 'cs-pitfalls',
        type: 'info',
        module: 4,
        title: 'Pitfalls: Where, When and How Often',
        body: `**MEASURE WHERE IT MATTERS:** pressures differ by site: measure within 5 cm of the fracture [3][4]. One review adds that the reading zone should not communicate with the fracture itself [6]. Measure at the injury or the point of maximal tension [8].

**MEASURE EVERY COMPARTMENT** and repeat. Compartment syndrome is dynamic: a normal first pressure does not clear the limb [5][8].

**SINGLE READINGS MISLEAD.** In one series 35% of tibial fracture patients had a false-positive single reading under anesthesia [4][6]. A trend over time, or continuous monitoring, is more useful [6]. AAOS 2025 supports repeated or continuous monitoring [2].

**LOW BLOOD PRESSURE** lowers delta-P: record the diastolic at the time of the reading [1] and correct hypotension [7].

**ASYMPTOMATIC LOW DELTA-P HAPPENS.** In a study of 97 tibial shaft fractures, using delta-P under 30 mm Hg had 89% sensitivity but 65% specificity, and 45.4% would have had a fasciotomy; symptoms alone had 67% sensitivity and 89% specificity [3]. In another group, 8 of 19 asymptomatic patients had delta-P under 30 and never developed symptoms or deficits [3]. Use pressure to confirm suspicion, not as a screen [3][6].

**DEVICE ERRORS:** misplaced or obstructed needle, faulty or miscalibrated device, patient agitation, excess saline, or deep anesthetic injection [8]. The AAOS guideline calls the evidence for a single absolute cutoff inadequate [2].

**DO NOT ASSUME AN OPEN FRACTURE HAS DECOMPRESSED** itself [5].`,
        next: 'cs-deltap',
        citation: [1, 2, 3, 4, 5, 6, 7, 8],
        summary: 'Measure within 5 cm of the fracture, all compartments, repeatedly; single or asymptomatic low values mislead.',
        safetyLevel: 'warning',
    },
    {
        id: 'cs-deltap',
        type: 'question',
        module: 4,
        title: 'Delta Pressure: Diastolic BP Minus Compartment Pressure',
        body: `Use the [Delta-P calculator](#/calculator/cs-delta-p), or do the subtraction: delta-P = diastolic blood pressure minus compartment pressure [3][5].

**THRESHOLD:** delta-P of 30 mm Hg or less is used as the signal for fasciotomy [6][10]. BOAST words it as a difference of less than 30 mm Hg indicating increased risk, with the decision to decompress or keep monitoring made by a consultant orthopedic surgeon, and urgent decompression considered when the absolute pressure is above 40 mm Hg [1]. The older absolute thresholds are 30 mm Hg [5][7] and 45 mm Hg [4]; the AAOS 2025 guideline finds the evidence inadequate for a single absolute cutoff and supports a delta-P above 30 on repeated or continuous monitoring to help rule compartment syndrome out [2].

**CLINICAL CONTEXT DECIDES:** a delta-P of 30 or less with a consistent exam means the patient needs fasciotomy [6][10]. Patients with perfusion pressure above 30 tolerated isolated compartment pressures as high as 70 mm Hg without lasting deficit in one study [5].

**CHILDREN:** adult cutoffs are unreliable; resting pressures are higher [13]. See [children](#/node/cs-peds).`,
        options: [
            { label: 'Delta-P 30 or less, exam consistent', description: 'Emergency fasciotomy', next: 'cs-fasciotomy', urgency: 'critical' },
            { label: 'Delta-P 30 or less, exam not consistent', description: 'Do not decide on the number alone', next: 'cs-interpret', urgency: 'urgent' },
            { label: 'Delta-P above 30', description: 'Keep monitoring', next: 'cs-serial' },
        ],
        citation: [1, 2, 3, 4, 5, 6, 7, 10, 13],
        summary: 'Delta-P of 30 or less with a consistent exam means fasciotomy; the number alone is not enough.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'cs-delta-p', label: 'Delta-P calculator' }],
    },
    {
        id: 'cs-interpret',
        type: 'question',
        module: 4,
        title: 'Low Delta-P, Exam Not Consistent',
        body: `Do not decide on the number alone. Check first [3][6][8]:
- Was the blood pressure low when you measured?
- Was the needle in the right compartment, near the injury, and the device zeroed?
- Was it a single reading? A trend or continuous monitoring is more reliable [6]

BOAST: for inconclusive findings, repeat the exam hourly, consider measuring all suspected compartments with a concurrent blood pressure, and ask a senior surgeon with decision-making capacity to review [1]. The AAOS 2025 consensus for the obtunded patient is repeated or continuous monitoring until the diagnosis is made or ruled out [2].

**IF SYMPTOMS PROGRESS:** treat it as compartment syndrome [3].`,
        options: [
            { label: 'Recheck technique, blood pressure and site', description: 'Pitfalls', next: 'cs-pitfalls' },
            { label: 'Repeat or continuous monitoring with senior review', description: 'Serial care', next: 'cs-serial', urgency: 'urgent' },
            { label: 'Symptoms or signs are progressing', description: 'Fasciotomy', next: 'cs-fasciotomy', urgency: 'critical' },
        ],
        citation: [1, 2, 3, 6, 8],
        summary: 'Low delta-P without symptoms: recheck technique, monitor continuously, senior review.',
        safetyLevel: 'warning',
    },
    {
        id: 'cs-fasciotomy',
        type: 'result',
        module: 5,
        title: 'Compartment Syndrome: Who Needs Emergency Fasciotomy',
        body: `**URGENT FASCIOTOMY** is usually required unless pressure drops rapidly and symptoms resolve [7]. BOAST: immediate surgical decompression follows a diagnosis [1].

**NOW:**
- Call orthopedic or general surgery now; do not wait for a pressure when the exam is consistent [1][11]
- Make sure every circumferential dressing is off: [release](#/node/cs-relieve) [1]
- Keep the limb at heart level and the patient normotensive, with oxygen as needed [8][11]
- Send baseline bloods, CK and potassium; group and screen [4][7]
- Once the decision is made, theatre arrangements should be expedited [4]

**BEFORE IT IS TOO LATE:** treatment should begin before pallor or pulselessness [7]. Fasciotomy more than 8 hours after injury has more infection [5]; amputation after compartment syndrome is reported in 5.7 to 12.9% [5]. In one large series, 75% of amputations after compartment syndrome were associated with delayed treatment [5].

**SEE:** [What fasciotomy involves](#/node/cs-surgery).`,
        recommendation: 'Emergency fasciotomy of all involved compartments for a consistent exam, or delta-P of 30 mm Hg or less with a consistent exam.',
        confidence: 'definitive',
        citation: [1, 4, 5, 7, 8, 11],
        next: 'cs-surgery',
        summary: 'Consistent exam or delta-P of 30 or less with a consistent exam: call the surgeon, fasciotomy now.',
        safetyLevel: 'critical',
    },
    {
        id: 'cs-surgery',
        type: 'info',
        module: 5,
        title: 'What Fasciotomy Involves',
        body: `**LOWER LEG:** a two-incision, four-compartment decompression is recommended by BOAST [1]. The lateral incision opens the anterior and lateral compartments, and the medial incision the superficial and deep posterior compartments [5]. The deep posterior compartment is the one most often missed, and a missed compartment is a critical error [5]. Complete decompression matters more than the technique [2].

**ALL INVOLVED COMPARTMENTS** are opened and non-viable muscle is debrided, with the appearance and viability of each structure documented [1].

**AFTER:** discuss with a plastic surgeon within 24 hours and plan re-exploration within 72 hours, or earlier if clinically indicated [1]. Another review returns at 48 to 72 hours for relook [4]; a trauma review plans a second look within 24 hours [5]. Wounds are usually left open [7].

**FOREARM:** the volar compartment is most commonly involved and is decompressed first; dorsal and mobile wad pressures are then checked [4].

**FOOT:** there is no consensus on management; BOAST requires a documented justification of the plan [1].

**FRACTURE:** operative fixation (external or internal) is supported for initial stabilization of long bone fractures with compartment syndrome needing fasciotomy (limited evidence) [2].

**COMPLICATIONS:** nearly one-third have a wound complication; foot drop up to 18.2% [5]. Fasciotomy impairs the calf muscle pump long term [4]. Monitor CK, renal function and electrolytes after the operation [5][7].`,
        next: 'cs-rhabdo',
        citation: [1, 2, 4, 5, 7],
        summary: 'Two-incision four-compartment fasciotomy of the leg; plastics within 24 h; re-explore within 72 h.',
    },
    {
        id: 'cs-serial',
        type: 'result',
        module: 5,
        title: 'Not Excluded: Serial Care',
        body: `Compartment syndrome is dynamic: a normal pressure or exam now does not rule it out later [5][8].

**HOURLY:** BOAST says at-risk patients are assessed hourly, with documentation of findings (present or not), an interpretation and the rationale for management. Document time of exam, time and mechanism of injury, consciousness, neurovascular status, pain and response to analgesia [1].

**PRESSURES:** repeated or continuous measurement of all suspected compartments with a concurrent blood pressure; a delta-P above 30 supports ruling it out, but only on repeated or continuous monitoring [1][2].

**ESCALATE** at any new pain out of proportion, rising analgesic need, tense compartment, stretch pain or paresthesia [3][6]. Pressure of delta-P 30 or less with symptoms: [fasciotomy](#/node/cs-fasciotomy).

**AT HANDOFF:** examine together to give the next clinician a baseline [3].`,
        recommendation: 'Hourly documented exams, repeated or continuous pressures with a blood pressure, and a low threshold to operate.',
        confidence: 'recommended',
        citation: [1, 2, 3, 5, 6, 8],
        next: 'cs-dispo',
        summary: 'Hourly documented exams and continuous pressures; escalate at any change.',
        safetyLevel: 'warning',
    },
    {
        id: 'cs-late',
        type: 'result',
        module: 5,
        title: 'Late Presentation or Missed Diagnosis',
        body: `Patients with delayed presentation or diagnosis have a high risk of complications with surgery. BOAST: decision making should involve two consultants, and non-operative management is an option, accompanied by renal assessment and protection [1].

**AAOS 2025 (consensus opinion):** fasciotomy is not indicated in an adult with evidence of irreversible neuromuscular or vascular damage, and pressure monitoring and serum biomarkers do not help that decision. If fracture stabilization is needed, use external fixation or casting that does not violate the compartment [2].

**WHY:** opening a compartment will not reverse nerve damage or muscle necrosis but converts a closed wound to an open one that exposes necrotic muscle to infection [3]. In one study, fasciotomy 24 hours or more after diagnosis had increased morbidity and mortality [3].

**KIDNEYS:** rhabdomyolysis and acute kidney injury are the main systemic risks: [Rhabdomyolysis and myoglobinuria](#/node/cs-rhabdo) [5].

**THE CONSULTANT CALL:** two consultants decide, and an honest conversation with the patient or decision-maker about risks, benefits and alternatives is advised [1][3].`,
        recommendation: 'Two-consultant decision; non-operative management with renal protection is an option; fasciotomy is not indicated with irreversible damage.',
        confidence: 'consider',
        citation: [1, 2, 3, 5],
        next: 'cs-rhabdo',
        summary: 'Late or missed: two consultants decide; non-operative care with renal protection is an option.',
        safetyLevel: 'warning',
    },
    {
        id: 'cs-where',
        type: 'question',
        module: 6,
        title: 'Which Region or Population?',
        body: `The leg is the most common site, followed by forearm, arm, thigh, foot, gluteal region, hand and abdomen [4]. Pick the region for what is known and what is not [3][4][5].`,
        options: [
            { label: 'Forearm', description: 'Fractures, supracondylar humerus in children', next: 'cs-forearm' },
            { label: 'Hand or foot', description: 'Crush, calcaneus fracture', next: 'cs-handfoot' },
            { label: 'Thigh, gluteal or arm', description: 'Positioning, arthroplasty, blocks', next: 'cs-proximal' },
            { label: 'Child', description: 'Different signs and baseline pressures', next: 'cs-peds' },
            { label: 'Exertional', description: 'Acute or chronic exertional compartment syndrome', next: 'cs-exertional' },
        ],
        citation: [3, 4, 5],
        summary: 'Leg first, then forearm, arm, thigh, foot, gluteal and hand.',
    },
    {
        id: 'cs-forearm',
        type: 'info',
        module: 6,
        title: 'Forearm',
        body: `**FREQUENCY:** the second most common site [4][5]. Forearm fractures account for 18% of cases [6] and radius-ulna shaft fractures about 20% [4]. See [Distal Radius](#/tree/distal-radius) and [Wrist Injuries](#/tree/wrist-injuries).

**COMPARTMENTS:** volar (most commonly involved), dorsal and the mobile wad; one review also lists the pronator quadratus. The compartments are not as independent as in the leg [4]. Nerves at risk: median and ulnar in the volar compartment, posterior interosseous in the dorsal [10].

**EXAM:** movements that raise the pressure reading: finger and wrist extension for volar, wrist or finger flexion for dorsal, ulnar deviation for the mobile wad [9].

**MEASURE:** needle sites on the [measurement page](#/info/cs-measure-technique) [9].

**FASCIOTOMY:** volar decompression first, including the carpal tunnel region; the dorsal and mobile wad pressures are measured afterward and often fall once the volar compartment is released [4].

**CHILDREN:** supracondylar humerus fracture is the leading cause of upper extremity compartment syndrome in children; elbow flexion beyond 90 degrees in a cast adds risk [13].`,
        next: 'cs-measure-q',
        citation: [4, 5, 6, 9, 10, 13],
        summary: 'Volar compartment most affected; measure all; children with supracondylar fractures are at risk.',
    },
    {
        id: 'cs-handfoot',
        type: 'info',
        module: 6,
        title: 'Hand and Foot',
        body: `**HAND:** the hand can develop compartment syndrome [3][4]. The compartment anatomy, nerves and needle sites of the hand were not found in a source read for this consult, so they are not given. Measurement and decision support are limited; involve hand surgery.

**FOOT:** most often after crush injury, fall from height and motor vehicle crash [3]. It complicates up to 10% of calcaneus fractures [3]. The interosseous compartments are the most affected in the foot [4]. Foot injuries in road traffic crashes account for 6% of cases [4]. In children, crush is the most frequent cause and pain with passive toe movement is the sign to act on [13].

**NO CONSENSUS ON TREATMENT.** BOAST requires a documented justification of the plan [1]. One review recommends emergent three-incision fasciotomy at diagnosis; another group finds the sequelae of non-operative care often more acceptable to patients than the sequelae of fasciotomy [3]. Include the patient in the decision [3].

**NOT SOURCED:** the number and names of the foot compartments and their needle sites were not found in a source read, so they are not stated.`,
        next: 'cs-measure-q',
        citation: [1, 3, 4, 13],
        summary: 'Foot after crush or calcaneus fracture; no consensus; hand and foot anatomy details not sourced here.',
    },
    {
        id: 'cs-proximal',
        type: 'info',
        module: 6,
        title: 'Thigh, Gluteal and Arm',
        body: `**GLUTEAL:** reported after total hip arthroplasty (body habitus, prolonged positioning, including the down side), trauma, iatrogenic vascular injury, pelvic fractures, lateral decubitus or lithotomy positioning, overuse and epidural infusion with motor block [3]. A missed gluteal compartment syndrome can cause sciatic nerve palsy, rhabdomyolysis and renal failure [3][10]. The exam is hard, so measure liberally [3]. See [Pelvic Fracture](#/tree/pelvic-fracture).

**THIGH:** reported after femoral nerve block and in sports injuries without fracture [3][6]. In 30 soldiers with thigh compartment syndrome treated by fasciotomy, 4 had renal injury and 1 renal failure [3]. Children with femur fractures: skin traction wrapped too tightly or excessive traction weight can cause it, and Bryant traction can affect the uninjured leg [13].

**ARM:** the arm is a recognized site [4][5]. Its compartments and needle sites were not found in a source read for this consult and are not stated.

**LONG-ACTING BLOCKS** after hip or knee surgery can hide the pain: [analgesia and blocks](#/node/cs-block) [3].`,
        next: 'cs-measure-q',
        citation: [3, 4, 5, 6, 10, 13],
        summary: 'Gluteal after arthroplasty, positioning or blocks; measure liberally; thigh and arm anatomy not sourced here.',
    },
    {
        id: 'cs-peds',
        type: 'info',
        module: 6,
        title: 'Children',
        body: `**CAUSES:** tibial shaft fracture is the main cause of traumatic cases (over 40%); age over 14, higher BMI and comminuted fractures add risk [13]. Non-fracture causes include IV infiltration, tight casts, crush injuries and non-accidental trauma [13].

**SIGNS:** young children cannot tell you the pain, and pulselessness and paralysis are unreliable and absent early [13]. Look for the three A's: agitation, anxiety and rising analgesic requirement, along with pain out of proportion, tense swelling and pain on passive stretch [13].

**PRESSURES:** children's normal resting pressures are higher (13.3 to 16.6 mm Hg) than adults' (5.2 to 9.7 mm Hg) [13]. Adult thresholds are based on adult models, so applying them to children is unreliable and risks unnecessary operations; delta-P under 30 is the standard threshold, but some children are asymptomatic until delta-P is under 20, and a threshold under 40 is used with vascular injury [13].

**FLOATING ELBOW:** a displaced supracondylar fracture with a displaced ipsilateral forearm fracture carries a 33% risk, which calls for inpatient monitoring [13].

**TREATMENT:** immediate fasciotomy of all affected compartments, keep the blood pressure normal [13].`,
        next: 'cs-measure-q',
        citation: [13],
        summary: 'Children: look for agitation, anxiety and analgesia needs; adult pressure cutoffs are unreliable.',
        safetyLevel: 'warning',
    },
    {
        id: 'cs-exertional',
        type: 'info',
        module: 6,
        title: 'Exertional Compartment Syndrome',
        body: `**CHRONIC EXERTIONAL (CECS):** a reversible pressure rise with exercise, usually in runners and marching military, with pain that rapidly improves with rest and no permanent damage [12]. It is a different disease from the acute limb emergency [12]. Diagnosis with needle manometry: pre-exercise pressure of 15 mm Hg or more, 1-minute post-exercise pressure of 30 mm Hg or more, or 5-minute post-exercise pressure of 20 mm Hg or more (Pedowitz criteria) [12]. Treatment is non-operative first [12]. BOAST excludes it [1]. Differential: shin splints, stress fracture, DVT, claudication, radiculopathy [12].

**ACUTE EXERTIONAL:** severe or unaccustomed exertion can also cause an acute, limb-threatening compartment syndrome, and rhabdomyolysis can come with it [4][7]. It is often mistaken for a muscle strain or shin splints, delaying treatment [13]. Treat a tense, severely painful limb after exertion as acute compartment syndrome: [Rhabdomyolysis consult](#/tree/rhabdomyolysis).`,
        next: 'cs-rhabdo',
        citation: [1, 4, 7, 12, 13],
        summary: 'Chronic exertional is reversible and non-urgent; acute exertional is an emergency.',
    },
    {
        id: 'cs-ddx',
        type: 'question',
        module: 7,
        title: 'Is It Compartment Syndrome?',
        body: `Compartment syndrome is mimicked, and it also coexists with these. Pick the competitor [10][11]:
- Vascular: acute limb ischemia, DVT or phlegmasia
- Infection: necrotizing soft tissue infection, cellulitis
- Other: fracture pain, rhabdomyolysis without compartment syndrome, neuropraxia

Hub for a swollen leg: [Unilateral Leg Swelling Hub](#/tree/unilateral-leg-swelling-hub). Summary page: [Is it compartment syndrome?](#/info/cs-differential).`,
        options: [
            { label: 'Vascular: ischemia, DVT or phlegmasia', description: 'Pulses, color, temperature, swelling', next: 'cs-ddx-vasc' },
            { label: 'Infection: necrotizing infection or cellulitis', description: 'Fever, skin changes, crepitus', next: 'cs-ddx-infx' },
            { label: 'Fracture pain, rhabdomyolysis, nerve injury', description: 'Other mimics', next: 'cs-ddx-other' },
            { label: 'Pain out of proportion, tense, stretch pain', description: 'Back to the exam', next: 'cs-exam-verdict', urgency: 'critical' },
        ],
        citation: [10, 11],
        summary: 'Mimics: ischemia, DVT, necrotizing infection, cellulitis, fracture pain, rhabdomyolysis, neuropraxia.',
    },
    {
        id: 'cs-ddx-vasc',
        type: 'info',
        module: 7,
        title: 'Vascular Mimics and Companions',
        body: `**ACUTE LIMB ISCHEMIA:** pale, cold, pulseless limb after direct arterial injury or occlusion; a lost pulse and pallor can indicate a direct arterial injury [4]. Revascularization can itself cause compartment syndrome, and most revascularized limbs need fasciotomy [4]. Arterial plus venous injury has a 41.8% rate [5]. See [Ischemic Limb](#/tree/ischemic-limb).

**DVT AND PHLEGMASIA:** deep vein thrombosis is on the differential [10][11]; massive swelling with cyanosis and a threatened limb is a vascular emergency. See [DVT](#/tree/dvt) and the [Unilateral Leg Swelling Hub](#/tree/unilateral-leg-swelling-hub).

**HOW TO TELL:** compartment syndrome typically keeps palpable pulses and capillary refill early, with tense compartments and stretch pain [4][7]. Doppler ultrasound excludes occlusion or thrombus [10].

**IF IN DOUBT, MEASURE:** pressures settle the question when the exam does not [1].`,
        next: 'cs-exam-verdict',
        citation: [1, 4, 5, 7, 10, 11],
        summary: 'Ischemia loses pulses; compartment syndrome keeps them early; revascularization can cause it.',
    },
    {
        id: 'cs-ddx-infx',
        type: 'info',
        module: 7,
        title: 'Infection Mimics and Causes',
        body: `**NECROTIZING SOFT TISSUE INFECTION:** cellulitis or necrotizing fasciitis are on the differential [11]; group A streptococcal infection can itself trigger compartment syndrome [5]. See [Necrotizing Fasciitis](#/tree/necrotizing-fasciitis).

**CELLULITIS:** a swollen red limb with fever is not the same as a tense compartment with pain on stretch; see the [Unilateral Leg Swelling Hub](#/tree/unilateral-leg-swelling-hub). No adult cellulitis consult exists in the app.

**IN CHILDREN:** deep infection can cause non-fracture compartment syndrome; peroneal osteomyelitis with a deep posterior abscess was reported [13]. See [Pediatric Skin and Soft Tissue Infections](#/tree/peds-ssti).

**WHEN THE LIMB IS TENSE AND VERY PAINFUL:** do not accept cellulitis as the explanation without examining the compartments and, if needed, measuring pressures [11].`,
        next: 'cs-exam-verdict',
        citation: [5, 11, 13],
        summary: 'Necrotizing infection and cellulitis mimic it; strep infection can cause it.',
    },
    {
        id: 'cs-ddx-other',
        type: 'info',
        module: 7,
        title: 'Fracture Pain, Rhabdomyolysis and Nerve Injury',
        body: `**FRACTURE PAIN:** a fracture alone causes pain and similar findings, so findings are nonspecific [7]. What separates compartment syndrome is pain out of proportion, rising analgesic need and stretch pain beyond the fracture site. See [Ankle Fractures](#/tree/ankle-fractures) and [Splinting](#/tree/splinting).

**RHABDOMYOLYSIS WITHOUT COMPARTMENT SYNDROME:** muscle injury raises CK without a tense compartment [11]. Rhabdomyolysis can also cause compartment syndrome and follow it [5]. See [Rhabdomyolysis](#/tree/rhabdomyolysis).

**NEUROPRAXIA OR NERVE BLOCK EFFECT:** numbness after a block may be the block or a developing compartment syndrome: measure [3][11].

**EXTENSOR RETINACULUM SYNDROME (CHILDREN):** disproportionate ankle pain after a displaced distal tibial physeal fracture with great toe web space numbness, but normal anterior compartment pressures [13].`,
        next: 'cs-exam-verdict',
        citation: [3, 5, 7, 11, 13],
        summary: 'A fracture hurts, but not out of proportion; rhabdomyolysis can cause or follow it.',
    },
    {
        id: 'cs-rhabdo',
        type: 'info',
        module: 7,
        title: 'Rhabdomyolysis and Myoglobinuria',
        body: `**WHY IT MATTERS:** muscle necrosis from compartment syndrome releases myoglobin and potassium. Rhabdomyolysis was reported in 44.2% after acute compartment syndrome; of those, 14.4 to 39.1% developed acute kidney injury, and dialysis was needed in 44.4% of traumatic compartment-syndrome-related kidney injury in one series [5]. Rhabdomyolysis can also cause swelling and worsen compartment syndrome [5].

**WHAT TO DO:** monitor potassium and treat hyperkalemia and rhabdomyolysis as needed [7]. Follow CK after fasciotomy: failure to clear CK or concern for a missed compartment calls for immediate re-exploration [5]. In a sedated ventilated patient a CK above 2,000 U/L can be a warning sign [6]. Larger muscle groups raise the concern for kidney injury [3].

**FULL PROTOCOL:** fluids, potassium, kidney protection and disposition criteria are in the [Rhabdomyolysis consult](#/tree/rhabdomyolysis). This consult gives no fluid rates: none were found in the sources reviewed.`,
        next: 'cs-dispo',
        citation: [3, 5, 6, 7],
        recommendation: 'Monitor CK, potassium and creatinine; follow the Rhabdomyolysis consult for fluids and kidney protection.',
        confidence: 'recommended',
        summary: 'Rhabdomyolysis follows 44% of cases; follow CK, potassium and creatinine.',
    },
    {
        id: 'cs-dispo',
        type: 'result',
        module: 8,
        title: 'Disposition and Follow-up',
        body: `**SUSPECTED OR CONFIRMED:** involve orthopedic or surgical consultants early [8]. A suspected case needs observation by a team that can examine hourly and measure pressures [1].

**OPERATED:** plastics within 24 hours and re-exploration within 72 hours [1]. Monitor CK, renal function and electrolytes [5][7]. Patients should know the full course: staged debridement, negative pressure or shoelace closure, possible grafting, and longer stay (6 days longer in one tibial series) [3][4].

**AT-RISK, NOT YET DIAGNOSED:** hourly documented checks and a clear escalation plan; hand over with a shared exam [1][3].

**DISCHARGE:** no source reviewed defines discharge criteria or return-precaution wording for a limb at risk. BOAST expects hourly assessment of at-risk patients [1], which a discharge cannot provide; the orthopedic team and local protocol decide.

**FOLLOW-UP:** delayed or non-union is more frequent with compartment syndrome (55% versus 17.8% in one meta-analysis) [4].`,
        recommendation: 'Suspected or confirmed cases need hourly documented checks or surgery under orthopedic or surgical care.',
        confidence: 'recommended',
        citation: [1, 3, 4, 5, 7, 8],
        summary: 'Hourly documented checks or surgery; plastics within 24 h after fasciotomy; no source defines discharge criteria.',
        safetyLevel: 'warning',
    },
];
export const COMPARTMENT_SYNDROME_MODULE_LABELS = [
    'Recognize',
    'Exam',
    'Relieve Now',
    'Measure',
    'Decide and Operate',
    'Special Sites',
    'Differential',
    'Disposition',
];
export const COMPARTMENT_SYNDROME_CITATIONS = [
    { num: 1, text: 'British Orthopaedic Association / BAPRAS. BOAST: Diagnosis and Management of Compartment Syndrome of the Extremities. Revised July 2025. https://www.boa.ac.uk/standards-guidance/boasts/trauma-boasts.html. Full text read (one page).' },
    { num: 2, text: 'American Academy of Orthopaedic Surgeons. Management of Acute Compartment Syndrome Clinical Practice Guideline (adults, traumatized extremities). Published 18 November 2025. https://www.aaos.org/acscpg2025. Summary of recommendations and rationale read; individual studies not reviewed.' },
    { num: 3, text: 'Garner MR, Taylor SA, Gausden E, Lyden JP. Compartment syndrome: diagnosis, management, and unique concerns in the twenty-first century. HSS J. 2014;10(2):143-152. PMID 25050098. PMC4071472. Full text read.' },
    { num: 4, text: 'Raza H, Mahapatra A. Acute compartment syndrome in orthopedics: causes, diagnosis, and management. Adv Orthop. 2015;2015:543412. PMID 25688303. PMC4320895. Full text read.' },
    { num: 5, text: 'Cone J, Inaba K. Lower extremity compartment syndrome. Trauma Surg Acute Care Open. 2017;2(1):e000094. PMID 29766095. PMC5877908. Full text read.' },
    { num: 6, text: 'McMillan TE, Gardner WT, Schmidt AH, Johnstone AJ. Diagnosing acute compartment syndrome: where have we got to? Int Orthop. 2019;43(11):2429-2435. PMID 31468110. PMC6848051. Full text read.' },
    { num: 7, text: 'MSD Manual Professional Edition. Compartment Syndrome (Campagne D; reviewed by Birnbaumer DM; full review March 2025). Read through a web-fetch extract; numbers not checked against the original page.' },
    { num: 8, text: 'MSD Manual Professional Edition. How to Measure Compartment Pressure in the Lower Leg (Gupta P; full review July 2025, updated January 2026). Read through a web-fetch extract; landmarks and depths should be checked against the page.' },
    { num: 9, text: 'MSD Manual Professional Edition. How to Measure Compartment Pressure in a Forearm (Gupta P; July 2025). Read through a web-fetch extract; landmarks and depths should be checked against the page.' },
    { num: 10, text: 'Patient.info professional reference. Compartment syndrome (Vincent P; updated May 2025). Secondary source, read through a web-fetch extract.' },
    { num: 11, text: 'WikEM. Compartment syndrome. https://wikem.org/wiki/Compartment_syndrome. Secondary source, read through a web-fetch extract; its limb-position and pitfall statements carry no primary citation.' },
    { num: 12, text: 'Buerba RA, Fretes NF, Devana SK, Beck JJ. Chronic exertional compartment syndrome: current management strategies. Open Access J Sports Med. 2019;10:71-79. PMID 31213933. PMC6537460. Full text read.' },
    { num: 13, text: 'Candusso F, De Salvo S, Cabrioli C, Bari LJ, Facchi R, Lanari E, Natale M, Canavese F. Acute, chronic, and non-fracture-related compartment syndrome in children. A current concepts review. J Child Orthop. 2026;20:585. PMID 42698594. PMC13542002. doi 10.1177/18632521261485657. Full text read.' },
    { num: 14, text: 'Wikipedia. Fascial compartments of leg (nerve per compartment). Secondary source, read through a web-fetch extract.' },
    { num: 15, text: 'Amsdell and Hammert. High-pressure injection injuries in the hand. https://pubmed.ncbi.nlm.nih.gov/24076706/' },
];
export const COMPARTMENT_SYNDROME_NODE_COUNT = COMPARTMENT_SYNDROME_NODES.length;
