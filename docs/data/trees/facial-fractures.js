// myMedKitt: Facial Fractures (Trauma/Surg, cross-listed ENT). Life and sight first -> which bone -> image -> fix and cover -> disposition.
// Le Fort classes, Le Fort airway and bleeding, lateral canthotomy steps, ocular trauma and dental trauma live in their own consults and are linked, not repeated.
// Where the sources give no number (hours to cartilage loss, packing duration, days off nose blowing, repair window for zygoma, NOE and frontal sinus) the card says per ENT, plastics or OMFS and gives no number.
export const FACIAL_FRACTURES_CRITICAL_ACTIONS = [
    { text: 'Tense orbit with lost vision or light reflex: lateral canthotomy and cantholysis now, do not wait for CT', nodeId: 'ffx-ocs' },
    { text: 'Both sides of the front of the jaw broken: the tongue can fall back; lateral position, pull the jaw forward, suction ready', nodeId: 'ffx-airway' },
    { text: 'Look at and press the septum in every nose injury: a hematoma is drained within 24 hours with ENT', nodeId: 'ffx-septal' },
    { text: 'Child with a white eye that will not move up or down, vomiting or a slow pulse: trapped muscle, call the surgeon now', nodeId: 'ffx-webof' },
    { text: 'The tongue blade test is never a stand-alone rule-out for a jaw fracture', nodeId: 'ffx-mandible' },
];
export const FACIAL_FRACTURES_NODES = [
    {
        id: 'ffx-start',
        type: 'question',
        module: 1,
        title: 'Facial Fractures',
        body: `[Facial Fractures Steps Summary](#/info/ffx-steps) | [Stop: what not to do](#/info/facial-fractures-stop)

**ALSO SEARCHED AS:** broken jaw, broken nose, blowout fracture, cheekbone fracture, orbital floor fracture, septal hematoma, facial trauma.

**FIRST:** airway, bleeding, neck, brain, eyes. Then the bone.

Face injury makes the airway hard: expect difficult mask ventilation and intubation, a full stomach and an uncleared neck [1]. Both sides of the front of the jaw broken lets the tongue fall back [1]. A tense orbit or a child with a trapped eye muscle is a sight emergency [2][3].

**TOOLS:** [Jaw Rule](#/calculator/ffx-jaw-rule), [Orbit Check](#/calculator/ffx-orbit-check), [Face Map](#/info/ffx-face-map), [Septum](#/info/ffx-septum).`,
        options: [
            { label: 'Airway threatened or heavy bleeding', description: 'Blood, tongue falling back, stridor, loose jaw or midface', next: 'ffx-airway', urgency: 'critical' },
            { label: 'Airway and bleeding under control', description: 'Next: neck, brain, eyes', next: 'ffx-neck-brain' },
        ],
        citation: [1, 2, 3],
        summary: 'Airway, bleeding, neck, brain and eyes come before any fracture work.',
        safetyLevel: 'critical',
    },
    {
        id: 'ffx-airway',
        type: 'info',
        module: 1,
        title: 'Airway and Bleeding With a Broken Face',
        body: `**TONGUE:** both sides of the front of the jaw broken lets the tongue fall back and block the throat [1]. A maxilla pushed back and down can block the nasopharynx [1].

**HEAVY BLEEDING:** lateral position, pull the jaw forward so blood drains out, high-volume suction ready; suction-assisted laryngoscopy for a blood-filled airway [1]. Supine raises vomiting and aspiration risk [4]. Awake with a cleared neck: let the patient sit forward. Neck not cleared: log-roll.

**NECK NOT CLEARED:** no head tilt, no sniffing position [1][4].

**ADJUNCTS:** an oral airway can trigger vomiting and laryngospasm and can push the tongue back [1][4]. Bag-mask is hazardous with Le Fort II, III or NOE fractures [4].

**TUBE:** orotracheal RSI with in-line stabilization is preferred when the mouth opens [1]. **No nasal tube of any kind** with midface or skull-base fracture [1][5][6]. Open the front-of-neck kit and mark the neck before the first attempt. Cannot intubate and cannot oxygenate: cricothyrotomy. Avulsive injury or collapsed larynx: surgical airway [4]. Le Fort airway steps: [Le Fort airway](#/tree/le-fort-fracture/node/lefort-airway-decision). Bleeding that will not stop: [bleeding](#/node/ffx-bleed).`,
        next: 'ffx-neck-brain',
        citation: [1, 4, 5, 6],
        summary: 'Tongue falls back with bilateral front-of-jaw fractures; lateral position, jaw forward, suction; no nasal tubes.',
        safetyLevel: 'critical',
    },
    {
        id: 'ffx-neck-brain',
        type: 'question',
        module: 1,
        title: 'Neck, Brain and Eyes',
        body: `**NECK:** keep in-line stabilization until cleared. Neck injury goes with facial fracture in 0.8 to 12% across series [7]. Forehead (3.12%) and panfacial (2.52%) fractures rated highest in one series [7]; mandible (OR 4.4) and maxillary (OR 3.3) fractures raised the odds in another [8].

**BRAIN:** [Head Trauma](#/tree/head-trauma). Age 65 or older on an anticoagulant or antiplatelet: intracranial bleed 28.2% and orbital bleed 9.0% in one series [9]. CT head, and decide on reversal.

**ASK ALONE:** who did this, and is home safe? Child, partner or elder injury, or a story that does not fit: safeguarding before discharge.

**EYES NOW:** test vision, pupils and eye movement, then choose.`,
        options: [
            { label: 'Tense orbit: hard or bulging eye, vision or light reflex lost', description: 'Sight threat', next: 'ffx-ocs', urgency: 'critical' },
            { label: 'Child or teen: white eye, will not look up or down, vomiting or slow pulse', description: 'Trapped muscle', next: 'ffx-webof', urgency: 'critical' },
            { label: 'Any other eye finding', description: 'Tense orbit with vision intact, reduced vision, odd pupil, eye will not move, possible open globe', next: 'ffx-orbit', urgency: 'critical' },
            { label: 'Eyes look safe', description: 'Vision, pupils, movement and pressure all normal', next: 'ffx-region' },
        ],
        citation: [7, 8, 9],
        summary: 'Clear the neck, check the brain, then test the eyes before choosing the bone.',
        safetyLevel: 'critical',
    },
    {
        id: 'ffx-ocs',
        type: 'info',
        module: 1,
        title: 'Tense Orbit: Decompress Now',
        body: `**SIGNS:** impaired vision, eye will not move, double vision, hard globe, pain, bulging eye, lost light reflex. The diagnosis is clinical [2]. [Orbit Check](#/calculator/ffx-orbit-check).

**DO NOT WAIT FOR CT.** With signs of optic nerve compromise, do bedside lateral canthotomy with cantholysis first [2][10]. Look for an open globe first: soft orbit, shield and do not cut; tense orbit with vision threatened, decompress with no pressure on the globe ([globe rupture](#/tree/lateral-canthotomy/node/lcc-rupture-caution)). Cannot report vision: use the pupil, lid tension and eye pressure (over 40 mm Hg, or over 30 with symptoms). Steps: [Lateral Canthotomy and Cantholysis](#/tree/lateral-canthotomy). Call ophthalmology in parallel.

**TIME:** many authors say within 2 hours; irreversible nerve damage appeared after 105 minutes of ischemia in animals [2]. It is not a strict cutoff: vision has returned after later decompression, so do it late too [10].

**RISK:** under 1% of orbital trauma overall [2]; 9.0% in older patients on anticoagulants or antiplatelets [9].

**NOSE BLOWING** can raise orbital pressure: one patient lost light perception after repeated blowing and recovered 20/20 after drainage [11].

Drops, acetazolamide, mannitol and steroids are named in the literature with no dose or efficacy data [2]: they never replace decompression.`,
        next: 'ffx-region',
        citation: [2, 10, 9, 11],
        summary: 'Tense orbit with optic nerve signs: canthotomy and cantholysis at the bedside, CT after.',
        safetyLevel: 'critical',
    },
    {
        id: 'ffx-webof',
        type: 'info',
        module: 1,
        title: 'Child With a Trapped Eye Muscle (White-Eyed Blowout)',
        body: `**LOOK FOR:** a child or teen after a blow to the eye, white eye with little bruising, eye will not move up or down, double vision, nausea or vomiting, slow pulse or fainting (oculocardiac reflex) [3][12].

**CT CAN LOOK NORMAL.** Few outer or imaging signs; one case had a first CT read as no entrapment and improved at once with emergency surgery [3][13].

**ACT:** call the eye or facial surgeon now. Most authors advise immediate surgery with a positive oculocardiac reflex or a trapdoor fracture [14][15]. With entrapment, repair within 48 hours is generally agreed [3]. Diplopia after surgery: 5.3% if repaired within 10 days, 38.2% after [16].

[Orbit Check](#/calculator/ffx-orbit-check). Eye-trauma detail: [Pediatric white-eyed blowout](#/tree/ocular-trauma/node/oct-peds-webof).`,
        next: 'ffx-region',
        citation: [3, 12, 13, 14, 15, 16],
        summary: 'White eye, no up-gaze, vomiting or slow pulse in a child: trapped muscle, surgeon now.',
        safetyLevel: 'critical',
    },
    {
        id: 'ffx-region',
        type: 'question',
        module: 2,
        title: 'Which Bone?',
        body: `Pick the area with the most findings, then come back for the others: several can break together. [Face Map](#/info/ffx-face-map) shows each part with its sign.`,
        options: [
            { label: 'Nose or septum', description: 'Deformity, nosebleed, blocked nose', next: 'ffx-septal' },
            { label: 'Eye socket (orbit)', description: 'Eye position, double vision, cheek numbness', next: 'ffx-orbit' },
            { label: 'Cheekbone or arch', description: 'Flat cheek, step-off, numb cheek', next: 'ffx-zmc' },
            { label: 'Upper jaw or whole midface', description: 'Long face, bite off, mobile upper jaw', next: 'ffx-midface' },
            { label: 'Lower jaw', description: 'Bite off, pain on pressing, loose teeth', next: 'ffx-mandible' },
            { label: 'Forehead', description: 'Depressed bone, glabella cut, clear nose drip', next: 'ffx-frontal' },
            { label: 'Between the eyes (NOE)', description: 'Rounded corners of the eyes, wide gap', next: 'ffx-noe' },
            { label: 'Not sure which', description: 'Use the decision aids', next: 'ffx-imaging' },
        ],
        summary: 'Choose the area with the most findings; return for the rest.',
    },
    {
        id: 'ffx-septal',
        type: 'question',
        module: 2,
        title: 'Septal Hematoma: Look and Press',
        body: `**EVERY NOSE INJURY, ADULT OR CHILD:** look at the septum with a speculum and press it. A new hematoma may not be bruised, so palpation is needed [17]. In children even a minor blow does it: hematoma or abscess in 53.2% after low-grade injury, a septal fracture in only 12.5% [18].

**WHY:** blood under the lining cuts off the cartilage blood supply, and the cartilage can die: saddle nose or perforation in 14.3% in one review [19]. It is missed: mean time to diagnosis 8.2 days [19].

**SWOLLEN NOSE HIDING THE EXAM:** repeat after local decongestion [18]. Picture: [Septum](#/info/ffx-septum).`,
        options: [
            { label: 'Blood collection under the septal lining', description: 'Septal hematoma', next: 'ffx-septal-drain', urgency: 'critical' },
            { label: 'No hematoma', description: 'Septum flat and firm', next: 'ffx-nasal' },
        ],
        citation: [17, 18, 19],
        summary: 'Speculum and palpate the septum in every nose injury; a hematoma is a surgical emergency.',
        safetyLevel: 'critical',
    },
    {
        id: 'ffx-septal-drain',
        type: 'info',
        module: 2,
        title: 'Septal Hematoma: Drain Within 24 Hours With ENT',
        body: `**URGENT:** drain within 24 hours; it is a surgical emergency [18]. Call ENT. Hours to cartilage loss: per ENT.

**TECHNIQUE (pediatric teaching text, with ENT):** horizontal incision through the mucosa and perichondrium over the hematoma, or an L-shaped incision at the lowest, most dependent part. Superficial: do not cut the septal cartilage. Needle aspiration is not enough and it refills [17]. Picture: [Septum](#/info/ffx-septum).

**AFTER:** pack so it does not refill [17]; quilting sutures alone are another option [20]. Re-collection 3.6% across 17 studies [21]. Recheck at 24 hours with ENT [17]. Packing duration and local anesthetic: per ENT.

**ANTIBIOTIC:** the drug differs by source: TMP-SMX or doxycycline [19]; penicillin or clindamycin [18]; clindamycin first [22]. None gives a dose or duration. Choose with ENT; culture if infection is suspected [19].`,
        next: 'ffx-nasal',
        citation: [18, 17, 20, 21, 19, 22],
        summary: 'Drain within 24 hours: superficial incision at the lowest point, pack, recheck at 24 hours with ENT.',
        safetyLevel: 'critical',
    },
    {
        id: 'ffx-nasal',
        type: 'info',
        module: 2,
        title: 'Nasal Fracture',
        body: `**CLINICAL DIAGNOSIS.** A simple nasal fracture does not need imaging; films change nothing and are not for children [23][24]. One author reports about half of lateral films falsely negative; CT is for classifying complex fractures [18]. A septal hematoma is found by speculum and palpation, not CT [17].

**REDUCTION:** closed reduction once swelling settles, ideally 3 to 10 days after injury; grossly displaced, open fractures and septal hematomas are the exceptions [23][25]. Closed only if the axis is simply deviated, the fracture is fresh and fragments do not overlap; septal fractures need open reduction; revision 9 to 50% [18]. Booking: per ENT.

**PACKING:** the literature ranges from 1 to 14 days: per ENT [18]. Nosebleed: [Epistaxis](#/tree/epistaxis).

**ANTIBIOTICS:** none for traumatic epistaxis packing [26].`,
        next: 'ffx-imaging',
        citation: [23, 24, 18, 17, 25, 26],
        summary: 'Clinical diagnosis; reduce at 3 to 10 days once swelling settles; septal hematoma first.',
    },
    {
        id: 'ffx-orbit',
        type: 'info',
        module: 2,
        title: 'Eye Socket and Orbital Floor',
        body: `**OPEN GLOBE?** Teardrop pupil, flat eye, or leaking or dark tissue: do not press the eye, check pressure or do forced duction. Shield it and call ophthalmology: [Ocular Trauma](#/tree/ocular-trauma). Tense orbit with vision intact: ophthalmology now; check eye pressure if the globe is intact. Over 40 mm Hg, or over 30 with symptoms: [decompress](#/node/ffx-ocs). Otherwise re-test vision and pupils repeatedly.

**FINDINGS:** most specific for an orbital fracture: change in globe position, reduced acuity, subconjunctival hemorrhage, V2 numbness [27]. A normal exam does not exclude it: one decision aid missed 9 orbital fractures [28]. Ask about double vision; a positive forced duction test supports entrapment [15].

**FIRST:** [Orbit Check](#/calculator/ffx-orbit-check). Trapped muscle: [trapdoor](#/node/ffx-webof).

**REPAIR TIMING:** immediate for early sunken or low eye, non-resolving oculocardiac reflex or white-eyed blowout [15]. Within 2 weeks for double vision with positive forced duction [15][29]. Decision: ophthalmology, oculoplastics or OMFS.

**NO NOSE BLOWING:** air can enter the orbit [30][31][11]. Days to avoid it: per ENT or ophthalmology.

**ANTIBIOTICS:** none for a closed orbital fracture not going to surgery [32][26][33].`,
        next: 'ffx-imaging',
        citation: [27, 28, 15, 29, 18, 30, 31, 11, 32, 26, 33],
        summary: 'Check eye position, acuity and V2; repair within 2 weeks for double vision with positive forced duction; no nose blowing.',
    },
    {
        id: 'ffx-zmc',
        type: 'info',
        module: 2,
        title: 'Cheekbone and Arch (ZMC)',
        body: `**FINDINGS:** flat cheek (malar flattening), palpable step-off and change in globe position have high predictive value [34]; also pain or deformity over the zygoma and infraorbital numbness [35]. A displaced fracture widens the orbit and can sink the eye [36].

**NO FINDING DOES NOT EXCLUDE:** the midface decision aid missed 15 of 134 zygomatic fractures [28].

**CT FACE** [35][37]. Eye check first: [Orbit Check](#/calculator/ffx-orbit-check).

**REPAIR WINDOW:** per OMFS or plastics. One center averaged 7 to 9 days to surgery with good results (practice, not advice) [38]; midface fractures generally within 2 weeks [18].

**ANTIBIOTICS:** none for a closed fracture not going to surgery [32][26].`,
        next: 'ffx-imaging',
        citation: [34, 35, 36, 28, 37, 38, 18, 32, 26],
        summary: 'Flat cheek, step-off and numbness point to it; a normal exam does not exclude; repair window per OMFS.',
    },
    {
        id: 'ffx-midface',
        type: 'info',
        module: 2,
        title: 'Upper Jaw and Midface (Le Fort)',
        body: `**SUSPECT:** pain when the upper jaw is moved, elongated face, bite that does not meet, infraorbital numbness, loose teeth [35][28].

**AIRWAY:** a maxilla pushed back and down can block the airway; bag-mask is hazardous with Le Fort II, III or NOE; no nasal tube [1][4][5].

**CLASSES, BLEEDING, CSF, DISPOSITION:** [Le Fort Fracture](#/tree/le-fort-fracture).

**MIDFACE DECISION AID:** none of 6 findings (periorbital hematoma, nosebleed, limited eye movement, infraorbital numbness, step-off, tooth mobility) gave sensitivity 89.7% and NPV 83.9%; it missed one Le Fort I and one Le Fort II [28]. A normal exam does not exclude.`,
        next: 'ffx-imaging',
        citation: [35, 28, 1, 4, 5],
        summary: 'Mobile upper jaw, long face, bite off: link to Le Fort; no nasal tubes.',
    },
    {
        id: 'ffx-mandible',
        type: 'question',
        module: 2,
        title: 'Lower Jaw: What Do You Find?',
        body: `**TEST:** pain on squeezing the angles, pain on pushing up on the chin, bite that does not meet, loose or missing tooth, step-off, numbness in the lower-jaw nerve territory, trismus, gum tear or bruise under the tongue. Missing tooth: find it, chest film if not found. [Jaw Rule](#/calculator/ffx-jaw-rule).

**TONGUE BLADE (bite and twist):** sensitivity 51.7% and specificity 95.0% in 280 patients with CT as the reference [28]; sensitivity 95.7% and specificity 63.5% in 1995 [39]. Never a stand-alone rule-out.

**ALL FIVE ABSENT** (angles, chin, bite, teeth, tongue blade): sensitivity 98.5%, NPV 98.7%, still missed one front-of-jaw fracture [28].

**BOTH SIDES OF THE FRONT BROKEN:** [airway first](#/node/ffx-airway).`,
        options: [
            { label: 'Any finding present', description: 'Including trismus, gum tear or bruise under the tongue', next: 'ffx-imaging' },
            { label: 'Every finding absent', description: 'Exam clean', next: 'ffx-mandible-clean' },
        ],
        citation: [28, 39],
        summary: 'Five-finding rule-out; the tongue blade test alone is never enough.',
        safetyLevel: 'warning',
    },
    {
        id: 'ffx-mandible-clean',
        type: 'result',
        module: 5,
        title: 'Jaw Exam Clean: Fracture Unlikely, Not Excluded',
        body: `All findings absent: the rule-out aid had NPV 98.7% (with the tongue blade) and 98.0% (without it); 26.4% and 34.3% of patients were true negatives [28]. It still missed 1 front-of-jaw fracture.

**CHILDREN:** in 29 children with jaw injuries, only 7 with fractures, angular pressure, chin pressure and the tongue blade each had 100% sensitivity; the aid's interval was 56 to 100%. Too few to rule out [40].

**IF THE STORY OR THE PATIENT WORRIES YOU:** image anyway. CT is preferred in the ED; panoramic or PA films can serve [28].

**RETURN FOR:** a bite that does not meet, a loose tooth, pain on pressing the jaw, or numbness of the lower jaw: these are the findings of the rule. Follow-up: per OMFS or ED protocol.`,
        recommendation: 'A clean five-finding jaw exam makes a fracture unlikely, not excluded; image if worried.',
        confidence: 'recommended',
        citation: [28, 40],
        summary: 'Clean jaw exam: NPV about 98%, one front-of-jaw fracture missed; image if worried.',
    },
    {
        id: 'ffx-frontal',
        type: 'question',
        module: 2,
        title: 'Forehead and Frontal Sinus',
        body: `**RED FLAGS:** laceration over the glabella or brow ridge, major swelling, visible depression of the frontal bone, forehead numbness, nosebleed, clear nose drip. Orbit and NOE fractures often come with it [41]. Forehead fractures had the highest neck-injury rate in one series (3.12%) [7].

**WHY IT MATTERS:** meningitis and brain abscess [42], later mucocele and chronic infection: long follow-up is essential [41].

**WHAT DECIDES CARE:** anterior table, posterior table and the drainage channel [41]. Posterior table: mild 0 to 4 mm, moderate 4 to 6, severe over 6 mm with air in the skull; anterior table fixation if depth over 4 mm [41][43]. Repair window: per ENT, plastics or neurosurgery.`,
        options: [
            { label: 'Clear fluid from the nose, or air inside the skull', description: 'CSF leak possible', next: 'ffx-csf', urgency: 'urgent' },
            { label: 'Neither', description: 'Image', next: 'ffx-imaging' },
        ],
        citation: [41, 7, 42, 43],
        summary: 'Forehead: look for depression, glabella cut and clear nose drip; CSF leak and posterior table decide care.',
    },
    {
        id: 'ffx-noe',
        type: 'info',
        module: 2,
        title: 'Between the Eyes (NOE)',
        body: `**RECOGNIZE:** rounded eye corners ("cow's eye") are the first sign of a displaced fracture. Pull the eyelid toward the temple and see whether the central fragment moves; a gap between the inner corners over 35 mm means the canthal ligament may be torn or displaced [18].

**ALSO:** CSF leak, double vision, blocked nose [18]. Types I to III follow the corner ligament attachment; type III is comminuted through it [36]. Tearing (epiphora) is a typical adult complication after repair [44].

**CT IS ESSENTIAL** [18]. The midface decision aid caught all 17 NOE fractures in its study [28].

**TREATMENT:** conservative only if fragments are fixed and not displaced; all others need open repair [18]. Repair window: per OMFS or plastics.

**AIRWAY:** bag-mask is hazardous [4].`,
        next: 'ffx-imaging',
        citation: [18, 36, 44, 28, 4],
        summary: 'Rounded corners, mobile central fragment, gap over 35 mm: CT and OMFS or plastics.',
    },
    {
        id: 'ffx-imaging',
        type: 'question',
        module: 3,
        title: 'Who Gets a CT?',
        body: `**CT FACE IS THE STUDY.** Plain films are low value: in 281,421 adults 25.6% had films first and 5.5% of those needed CT within 7 days [37].

**THE RULES DISAGREE:** Wisconsin criteria (any of step-off or instability, bite off, missing tooth, periorbital swelling or bruise, GCS under 14): sensitivity 98.2% originally [45]; 81% with NPV 60% on outside validation [27]; not reproduced in another study [46]; specificity only 22 to 41% [47].

**REDUCTION-I MIDFACE AID:** sensitivity 89.7%, NPV 83.9%; missed fractures included 15 zygomatic, 12 nasal and 9 orbital [28]. Children (63): sensitivity 95%, NPV 89% [40].

A normal exam does not exclude a fracture, and one finding does not prove one [47]. Head and neck CT: [Head Trauma](#/tree/head-trauma).`,
        options: [
            { label: 'CT face: any finding, or exam unreliable', description: 'Image, then the next checks', next: 'ffx-csf' },
            { label: 'Isolated simple nose injury, septum checked', description: 'No imaging needed', next: 'ffx-dispo' },
        ],
        citation: [37, 45, 27, 46, 47, 28, 40],
        summary: 'CT face when findings or an unreliable exam; no rule fully excludes a fracture.',
    },
    {
        id: 'ffx-csf',
        type: 'info',
        module: 4,
        title: 'Clear Fluid From the Nose (CSF Leak)',
        body: `**ASK AND LOOK:** any clear nose drip after forehead or face injury needs a CSF check [41]. Tests: [Le Fort CSF page](#/tree/le-fort-fracture/node/lefort-csf).

**TIMING:** flow usually starts within 48 hours; 95% show within 3 months [18]. Frontal sinus leak: skull-base precautions and observe 5 to 7 days, most close, persistent leak needs repair [41]. Elsewhere conservative care for 7 to 14 days, closing on its own in 50% and 38% in two series [18]. Neurosurgery and OMFS or ENT decide.

**NASAL TUBE** may be contraindicated with a leak: more intracranial infection and it can worsen the injury [6].

**NO ANTIBIOTICS TO PREVENT MENINGITIS:** AAST says not recommended for CSF leak [26]; a Cochrane review of 5 trials found no benefit in basilar skull fracture [48]; the institutional guideline agrees [49].`,
        next: 'ffx-bleed',
        citation: [41, 18, 6, 26, 48, 49],
        summary: 'Clear nose drip is CSF until shown otherwise; no nasal tubes; no prophylactic antibiotics.',
        safetyLevel: 'warning',
    },
    {
        id: 'ffx-bleed',
        type: 'question',
        module: 4,
        title: 'Is Bleeding Still Going?',
        body: `Life-threatening facial bleeding is about 1% of trauma. In a review of 40 articles, anterior and posterior nasal packing with conservative care was the first attempt in 23 [50]. Pressure, packing and cautery first: [Epistaxis](#/tree/epistaxis).`,
        options: [
            { label: 'Still bleeding after pressure and packing', description: 'Escalate', next: 'ffx-bleed-steps', urgency: 'critical' },
            { label: 'Controlled', description: 'Continue', next: 'ffx-bcvi' },
        ],
        citation: [50],
        summary: 'Pressure and packing first; escalate if bleeding persists.',
        safetyLevel: 'warning',
    },
    {
        id: 'ffx-bleed-steps',
        type: 'info',
        module: 4,
        title: 'Bleeding That Will Not Stop',
        body: `**CALL EARLY:** trauma, OMFS or ENT, and interventional radiology.

**WHAT THE LITERATURE PLACES NEXT:** temporary reduction of the fracture early in the algorithm (8 Level III studies); embolization called the most reliable (20 articles); ligation (13); internal maxillary artery the usual source [50].

**IN MAJOR ACTIVE VESSEL BLEEDING** local pressure, anterior and posterior packing and balloon were ineffective in one series of 39; angiography with embolization controlled all 39 with no procedure complications; 17 died of brain injury or shock [51].

**NOT BLIND:** no balloon or packing pushed blindly through the nose with skull-base fracture or CSF leak: [Le Fort bleeding](#/tree/le-fort-fracture/node/lefort-hemorrhage-control).

**AIRWAY** first: [airway](#/node/ffx-airway).

**TRANEXAMIC ACID:** no facial-fracture ED study; IV dose and role: per trauma team.`,
        next: 'ffx-bcvi',
        citation: [50, 51],
        summary: 'Persistent bleeding: early fracture reduction, embolization, not blind balloons.',
        safetyLevel: 'critical',
    },
    {
        id: 'ffx-bcvi',
        type: 'info',
        module: 4,
        title: 'Neck Vessel Injury Screen',
        body: `**RISK FACTORS (with a high-energy mechanism):** Le Fort II or III, mandible fracture, complex skull or basilar fracture, cervical spine fracture or ligament injury at any level, GCS under 6 with brain injury, among others [52].

**SIGNS:** arterial bleeding from neck, nose or mouth; neck bruit under age 50; expanding neck hematoma; focal deficit; exam that does not match the CT [52].

**CT ANGIOGRAM:** the Scandinavian guideline (strong recommendation) uses the expanded Denver criteria; a comparison found the expanded set had lower specificity (24.85% vs 43.58%) and PPV about 3% [52][53]. If positive: antithrombotic as soon as safe, at least 3 months, repeat angiogram at 7 days and 3 months [52]. Trauma and neurosurgery decide. [Neck Trauma](#/tree/neck-trauma).`,
        next: 'ffx-antibiotics',
        citation: [52, 53],
        summary: 'Mandible or Le Fort II/III with a high-energy mechanism: CT angiogram per the BCVI screen.',
        safetyLevel: 'warning',
    },
    {
        id: 'ffx-antibiotics',
        type: 'question',
        module: 4,
        title: 'Antibiotics: Which Fracture?',
        body: `No study compared antibiotic types, so no best agent can be named [26]. Full comparison: [Antibiotic sources](#/info/ffx-antibiotic-sources).`,
        options: [
            { label: 'Closed fracture, not going to surgery', description: 'Includes CSF leak', next: 'ffx-abx-none' },
            { label: 'Going to surgery, or open or contaminated', description: 'Open mandible, posterior-table frontal sinus', next: 'ffx-abx-op' },
        ],
        citation: [26],
        summary: 'Closed non-operative: none. Operative or open: 24 hours or less.',
    },
    {
        id: 'ffx-abx-none',
        type: 'info',
        module: 4,
        title: 'Closed, Non-Operative: No Antibiotics',
        body: `**SIS (adults):** recommends against prophylactic antibiotics in non-operative upper face, midface or mandibular fractures [32].

**AAST (expert opinion, not graded):** none for closed non-operative orbital, upper face, midface or mandibular fractures, and none for CSF leak [26].

**INSTITUTIONAL guideline (Orlando Regional Medical Center, not peer reviewed, Level 3):** no antibiotics for non-operative facial fractures [49].

Children: no statement; ask the surgical team.

**TETANUS:** unknown or under 3 doses: vaccine, plus immune globulin unless the wound is clean and minor. 3 or more doses: no immune globulin (except HIV or severe immunodeficiency with a contaminated wound); booster if the last was more than 10 years ago (clean minor wound) or 5 or more years ago (other wounds) [54]. [Tetanus](#/tree/tetanus).`,
        next: 'ffx-dispo',
        citation: [32, 26, 49, 54],
        summary: 'SIS and AAST: no antibiotics for closed non-operative fractures; institutional guideline agrees.',
    },
    {
        id: 'ffx-abx-op',
        type: 'result',
        module: 4,
        title: 'Operative or Open Fracture: Short Cover Only',
        body: `**SIS (adults):** against antibiotics started more than 1 hour before surgery, and against antibiotics beyond 24 hours after surgery, mandible included. A dose within 1 hour of surgery is not what SIS advises against [32].

**AAST (expert opinion):** open mandible fracture (communicates with the mouth), contaminated fracture or posterior-table frontal sinus fracture: 24 hours or less; clean operative fracture: none after surgery. Agents named: cefazolin, ceftriaxone, ampicillin-sulbactam, clindamycin if penicillin allergic. No doses given [26].

**INSTITUTIONAL guideline (Orlando, not peer reviewed, Level 3):** open mandible: [Ampicillin-sulbactam](#/drug/ampicillin-sulbactam/open mandible fracture) 3 g IV every 6 hours for 24 hours after surgery. Other operative facial fractures: [Cefazolin](#/drug/cefazolin/operative facial fracture) 1 g IV every 8 hours for 24 hours after surgery [49].

Longer courses did not lower infection in trials of mandible fractures [55]. Open fracture waiting for theatre: agree the start time with the surgeon. Tetanus: [Tetanus](#/tree/tetanus) [54].

**NEXT:** [Admit or transfer](#/node/ffx-dispo-admit).`,
        recommendation: 'Operative or open facial fracture: at most 24 hours of cover; no antibiotics after that without documented infection.',
        confidence: 'recommended',
        treatment: {
            firstLine: { drug: 'Ampicillin-sulbactam (open mandible fracture)', dose: '3 g', route: 'IV', frequency: 'every 6 hours', duration: '24 hours after surgery', notes: 'Institutional guideline, Level 3, not peer reviewed' },
            alternative: { drug: 'Cefazolin (other operative facial fractures)', dose: '1 g', route: 'IV', frequency: 'every 8 hours', duration: '24 hours after surgery', notes: 'Institutional guideline, Level 3, not peer reviewed' },
            pcnAllergy: { drug: 'Clindamycin', dose: 'Per local protocol', route: 'IV', frequency: 'Per local protocol', duration: '24 hours or less', notes: 'Named by AAST for penicillin allergy; no dose given in the source' },
            monitoring: 'Wound and fracture site for infection. No antibiotics beyond 24 hours after fixation without documented infection (AAST, SIS).',
        },
        citation: [32, 26, 49, 55, 54],
        summary: 'Operative or open: 24 hours or less; SIS none beyond 24 hours after surgery.',
    },
    {
        id: 'ffx-dispo',
        type: 'question',
        module: 5,
        title: 'Disposition',
        body: `Pick the closest picture. The surgical team decides when in doubt.`,
        options: [
            { label: 'Sight, airway, brain, vessel or bleeding threat; open or displaced fracture; CSF leak', description: 'Admit or transfer', next: 'ffx-dispo-admit', urgency: 'critical' },
            { label: 'Closed, undisplaced jaw, midface or forehead fracture', description: 'Closed and undisplaced: call OMFS, plastics or ENT before any discharge.', next: 'ffx-dispo-admit', urgency: 'urgent' },
            { label: 'Isolated nose injury, septum checked, nothing else', description: 'Home with ENT', next: 'ffx-dispo-nose' },
            { label: 'Closed orbit or cheekbone fracture, sight and eye movement safe', description: 'Home with follow-up', next: 'ffx-dispo-outpt' },
            { label: 'CT shows no fracture', description: 'Exam and CT both reassuring', next: 'ffx-dispo-ct-clear' },
        ],
        summary: 'Admit threats and complex fractures; isolated nose or closed orbit and cheek can go home with follow-up.',
    },
    {
        id: 'ffx-dispo-admit',
        type: 'result',
        module: 5,
        title: 'Admit or Transfer to the Surgical Service',
        body: `**WHO:** a sight, airway, brain or neck-vessel threat; bleeding that needed more than packing; an open or displaced fracture; a CSF leak; a trapped eye muscle. Le Fort fractures are mostly admitted: [Le Fort disposition](#/tree/le-fort-fracture/node/lefort-disposition).

**CLOSED AND UNDISPLACED:** call OMFS, plastics or ENT before any discharge.

**CALL:** OMFS, plastics or ENT; ophthalmology for any orbital finding; neurosurgery for CSF leak or skull base.

**CLOCKS TO HAND OVER:** tense orbit: decompression now [2]. Trapped muscle: surgery within 48 hours [3], immediately if vomiting, slow pulse or fainting persists. Septal hematoma: drained and rechecked at 24 hours [17]. Neck-vessel injury: antithrombotic decision with trauma [52]. Repair window for jaw, cheekbone, NOE and frontal sinus: per the surgeon.

No guideline defines which facial fractures can go home from the ED beyond the two home pathways below.`,
        recommendation: 'Admit or transfer threats and complex fractures to the surgical service.',
        confidence: 'recommended',
        citation: [2, 3, 17, 52],
        summary: 'Admit threats and complex fractures; hand over the clocks.',
        safetyLevel: 'warning',
    },
    {
        id: 'ffx-dispo-nose',
        type: 'result',
        module: 5,
        title: 'Home: Isolated Nasal Fracture',
        body: `**CRITERIA:** septum examined with no hematoma, no eye findings, no clear fluid, bleeding controlled, a safe place to go.

**FOLLOW-UP:** ENT for reduction, ideally 3 to 10 days after injury once swelling settles [23][25]. Packing, if placed: removal per ENT.

**RETURN NOW FOR:** new blocked nose or swelling inside the nose after the visit (in a review of septal hematoma and abscess: obstruction 60.3%, pain 30.0%, swelling 20.4%, fever 13.9%) [19]; any eye pain, bulging, hard eye or vision loss [2]; clear fluid from the nose [41]; nosebleed that will not stop [50].

These triggers are built from the symptom lists in the cited reviews; no guideline gives a written discharge list. Antibiotics: none [26]. Tetanus: [Tetanus](#/tree/tetanus).`,
        recommendation: 'Home with ENT reduction at 3 to 10 days and written return triggers.',
        confidence: 'recommended',
        citation: [23, 25, 19, 2, 41, 50, 26],
        summary: 'Home with ENT in 3 to 10 days; return for blocked nose, eye symptoms, clear fluid or bleeding.',
    },
    {
        id: 'ffx-dispo-outpt',
        type: 'result',
        module: 5,
        title: 'Home: Closed Orbit or Cheekbone Fracture',
        body: `**CRITERIA:** vision, light reflex and eye movement normal on a repeat exam; no tense orbit, no trapped muscle, no CSF leak, a safe place to go.

**FOLLOW-UP:** ophthalmology, oculoplastics or OMFS inside the repair window: within 2 weeks if double vision with positive forced duction [15][29]; 7 to 10 days is called optimal once swelling settles [18]. No nose blowing; days: per ENT or ophthalmology. No antibiotics [32][26].

**RETURN NOW FOR:** loss or change in vision, eye pain, bulging or a hard eye [2]; swelling that grows or crackles after nose blowing [30][31]; eye that will not move, double vision, vomiting [3]; clear fluid from the nose [41].

These triggers are built from the cited case series and reviews; no guideline gives a written discharge list.`,
        recommendation: 'Home with eye or facial surgical follow-up inside the repair window and written return triggers.',
        confidence: 'recommended',
        citation: [15, 29, 18, 32, 26, 2, 30, 31, 3, 41],
        summary: 'Home with follow-up within 2 weeks; return for vision change, eye pain, growing swelling or vomiting.',
    },
    {
        id: 'ffx-dispo-ct-clear',
        type: 'result',
        module: 5,
        title: 'Home: CT Shows No Fracture',
        body: `**CRITERIA:** CT face shows no fracture, vision and eye movement normal, septum looked at and pressed, neck cleared as needed, bleeding controlled, a safe place to go.

**A NEGATIVE CT** does not remove the septal check or the eye exam: repeat both before discharge. Soft-tissue injury still needs its own care.

**RETURN NOW FOR:** eye pain, bulging, hard eye, vision loss or double vision [2]; new blocked nose or swelling inside the nose [19]; clear fluid from the nose [41]; a bite that does not meet or a loose tooth [28]; nosebleed that will not stop [50]; worsening headache, vomiting or drowsiness.

These triggers are built from the symptom lists in the cited papers; no guideline gives a written discharge list.`,
        recommendation: 'Home with written return triggers once the exam and CT are both reassuring.',
        confidence: 'recommended',
        citation: [2, 19, 41, 28, 50],
        summary: 'No fracture on CT and a reassuring exam: home with return triggers and a safe place to go.',
    },
];
export const FACIAL_FRACTURES_MODULE_LABELS = [
    'Life and Sight First',
    'Which Bone',
    'Image',
    'Fix and Cover',
    'Disposition',
];
export const FACIAL_FRACTURES_CITATIONS = [
    { num: 1, text: 'Saini S, Singhal S, Prakash S. Airway management in maxillofacial trauma. J Anaesthesiol Clin Pharmacol. 2021;37:319. doi:10.4103/joacp.JOACP_315_19. PMID 34759538. PMC8562439.' },
    { num: 2, text: 'Kilgue A, Pfeiffer C, et al. Decompression surgery of orbital compartment syndrome. J Clin Med. 2025. doi:10.3390/jcm14103453. PMID 40429448. PMC12112626.' },
    { num: 3, text: 'Saggese NP, Mohammadi E, Cardo VA. The white-eyed orbital blowout fracture. Cureus. 2019. doi:10.7759/cureus.4412. PMID 31245200. PMC6559398.' },
    { num: 4, text: 'Jose A, Nagori SA, Agarwal B, Bhutia O. Management of maxillofacial trauma in emergency: an update of challenges and controversies. J Emerg Trauma Shock. 2016. doi:10.4103/0974-2700.179456. PMID 27162439. PMC4843570.' },
    { num: 5, text: 'Marlow TJ, Goltra DD, Schabel SI. Intracranial placement of a nasotracheal tube after facial fracture: a rare complication. J Emerg Med. 1997. doi:10.1016/s0736-4679(96)00356-3. PMID 9144060.' },
    { num: 6, text: 'Kuroiwa M, et al. Elective surgical cricothyroidotomy for maxillofacial fracture fixation: case report. J Anesth. 2015. doi:10.1186/s40981-015-0021-6. PMID 29497648.' },
    { num: 7, text: 'Bicsak A, Sarge R, et al. Fracture heat map of the facial skull and cervical spine injuries. Sci Rep. 2021. doi:10.1038/s41598-021-91543-2. PMID 34099849. PMC8184887.' },
    { num: 8, text: 'Jarab F, Bataineh A. Pattern of facial fractures and association with cervical spine injury, Jordan. 2022. doi:10.1155/2022/4107382. PMID 35989870. PMC9356895.' },
    { num: 9, text: 'Bettschen D, et al. Maxillofacial trauma in elderly patients on oral anticoagulant or antithrombotic medication: Swiss retrospective study. BMC Emerg Med. 2024. doi:10.1186/s12873-024-01039-1. PMID 39020294. PMC11256473.' },
    { num: 10, text: 'Rohee-Traore A, Kun-Darbois JD. Orbital compartment syndrome: a time-critical emergency. J Stomatol Oral Maxillofac Surg. 2026. doi:10.1016/j.jormas.2026.103095. PMID 43110161.' },
    { num: 11, text: 'Lo C, Jordan DR. 20/20 to NLP due to blowing the nose and orbital emphysema: case report. Case Rep Ophthalmol. 2026. doi:10.1159/000549287. PMID 41613368. PMC12851609.' },
    { num: 12, text: 'Basnet A, et al. Comprehensive management of pediatric orbital fractures: case series. Cureus. 2024. doi:10.7759/cureus.57915. PMID 38725748. PMC11081518.' },
    { num: 13, text: 'Yamada N, Kato Y. Gaze-evoked vomiting after minor orbital trauma: white-eyed blowout fracture. Clin Pract Cases Emerg Med. 2026. doi:10.5811/cpcem.65614. PMID 43014393. PMC13754467. Case report.' },
    { num: 14, text: 'Lin CH, Lee SS, Lin IW, Su WJ. Is surgery needed for diplopia after blowout fractures? Plast Reconstr Surg Glob Open. 2022. doi:10.1097/GOX.0000000000004308. PMID 35558136. PMC9084434.' },
    { num: 15, text: 'Burnstine MA. Clinical recommendations for repair of orbital facial fractures. Curr Opin Ophthalmol. 2003. doi:10.1097/00055735-200310000-00002. PMID 14502049.' },
    { num: 16, text: 'Chen YH, Tsai YJ, Tzeng IS. Factors influencing surgical outcomes in orbital trapdoor fracture. Sci Rep. 2021. doi:10.1038/s41598-021-96920-5. PMID 34475434. PMC8413308.' },
    { num: 17, text: 'Waseem M, Barata I, Chao J, Foster J, eds. Prepare for the Pediatric Emergency Medicine Board Examination. Springer; 2020. ENT chapter. doi:10.1007/978-3-030-28372-8_18. PMC7243981. Pediatric emergency medicine teaching text, not a guideline.' },
    { num: 18, text: 'Kuhnel T, Reichert T, et al. Trauma of the midface. GMS Curr Top Otorhinolaryngol Head Neck Surg. 2015. doi:10.3205/cto000121. PMID 26770280. PMC4702055.' },
    { num: 19, text: 'Nanu DP, Adelsberg D, Nguyen SA, et al. Unmasking nasal septal hematoma and abscess: systematic review and meta-analysis. OTO Open. 2024. doi:10.1002/oto2.174. PMID 39381799. PMC11460746.' },
    { num: 20, text: 'Ahmed S, Ashfaq M, Shabbir A. Modified quilting sutures: a new technique for hematoma and abscess of nasal septum. J Coll Physicians Surg Pak. 2016. PMID 27353995.' },
    { num: 21, text: 'Jackson R, Jia W, Edafe O. Evaluation of the management of nasal septal haematoma and abscess: systematic review. J Laryngol Otol. 2025. doi:10.1017/S0022215124001610. PMID 39434415.' },
    { num: 22, text: 'Ginsburg CM. Nasal septal hematoma. Pediatr Rev. 1998;19:142. doi:10.1542/pir.19-4-142. PMID 9557069.' },
    { num: 23, text: 'Schuering JHC, et al. A swollen, deformed nose: diagnosis, treatment and ENT referral of nasal fractures. 2026. PMID 41642099.' },
    { num: 24, text: 'Kopacheva-Barsova G, Arsova S. The impact of nasal trauma in childhood on nose development. Open Access Maced J Med Sci. 2016. doi:10.3889/oamjms.2016.081. PMID 27703565. PMC5042625.' },
    { num: 25, text: 'Rubinstein B, Strong EB. Management of nasal fractures. Arch Fam Med. 2000. doi:10.1001/archfami.9.8.738. PMID 10927714.' },
    { num: 26, text: 'Appelbaum RD, Farrell MS, Gelbard RB, et al. Antibiotic prophylaxis in injury: AAST Critical Care Committee clinical consensus document. Trauma Surg Acute Care Open. 2024;9:e001304. doi:10.1136/tsaco-2023-001304. PMID 38835634. PMC11149135. Expert opinion, not graded.' },
    { num: 27, text: 'Allison JR, Kearns A, Banks RJ. Predicting orbital fractures in head injury. Emerg Radiol. 2020. doi:10.1007/s10140-019-01720-0. PMID 31471701. PMC6971135.' },
    { num: 28, text: 'Rozema R, El Moumni M, de Vries GT, et al. A clinical decision aid for patients with suspected midfacial and mandibular fractures (REDUCTION-I): prospective multicentre cohort. Eur J Trauma Emerg Surg. 2022. doi:10.1007/s00068-022-01968-1. PMID 35430710. PMC9532332.' },
    { num: 29, text: 'Hsu CR, Lee LC, Chen YH, Chien KH. Early intervention in orbital floor fractures. J Pers Med. 2022. doi:10.3390/jpm12050671. PMID 35629093. PMC9144115.' },
    { num: 30, text: 'Ng QX, Lim XC, Chong JC, Hanafi H. Traumatic orbital emphysema following blunt trauma and nose blowing. Cureus. 2023. doi:10.7759/cureus.48584. PMID 38084184. PMC10710530. Case report.' },
    { num: 31, text: 'Komro JJ, Williams PJ, Lin DJ. Orbital defect and emphysema after nose blowing: case report and literature review. Cureus. 2022. doi:10.7759/cureus.32958. PMID 36712780. PMC9875749.' },
    { num: 32, text: 'Forrester JD, Wolff CJ, Choi J, et al. Surgical Infection Society guidelines for antibiotic use in patients with traumatic facial fractures. Surg Infect. 2021. doi:10.1089/sur.2020.107. PMID 32598227. Abstract read in full; guideline text not read.' },
    { num: 33, text: 'Pessino K, Cook T, et al. Excluding antibiotics in management of nonoperative orbital and zygomatic fractures. Ann Plast Surg. 2021. doi:10.1097/SAP.0000000000002572. PMID 33141770.' },
    { num: 34, text: 'Rozema R, Doff MHJ, et al. Diagnostic accuracy of physical examination findings for midfacial and mandibular fractures. Injury. 2021. doi:10.1016/j.injury.2021.05.037. PMID 34103150.' },
    { num: 35, text: 'Parsons MS, Policeni B, et al. ACR Appropriateness Criteria: Imaging of Facial Trauma Following Primary Survey. J Am Coll Radiol. 2022. doi:10.1016/j.jacr.2022.02.013. PMID 35550806. Abstract read; ratings table not read.' },
    { num: 36, text: 'Gomez Rosello E, et al. Facial fractures: classification and highlights for a useful report. Insights Imaging. 2020. doi:10.1186/s13244-020-00847-w. PMID 32193796. PMC7082488.' },
    { num: 37, text: 'Wong GC, Song Y, Sampson RD, et al. Initial imaging for adults with maxillofacial trauma in a national claims database. JAMA Netw Open. 2026. doi:10.1001/jamanetworkopen.2025.58293. PMID 41701496. PMC12914484.' },
    { num: 38, text: 'Kim MJ, Lee JS, Lim H. Proactive surgical management of unilateral ZMC fractures in major trauma patients. J Craniofac Surg. 2025. doi:10.1097/SCS.0000000000011081. PMID 39784948.' },
    { num: 39, text: 'Alonso LL, Purcell TB. Accuracy of the tongue blade test in patients with suspected mandibular fracture. J Emerg Med. 1995. doi:10.1016/0736-4679(95)00006-v. PMID 7673618.' },
    { num: 40, text: 'van der Zaag PD, van Vliet B, Rozema R, et al. Pediatric maxillofacial injury: diagnostic accuracy of clinical parameters and decision aids. Pediatr Emerg Care. 2026. doi:10.1097/PEC.0000000000003765. PMID 43159225.' },
    { num: 41, text: 'Hsieh TY, Timbang MR, Strong EB. Current concepts in frontal sinus fracture management. Craniomaxillofac Trauma Reconstr. 2026. doi:10.3390/cmtr19020021. PMID 42029432. PMC13108220.' },
    { num: 42, text: 'Kim I, et al. Management of frontal sinus trauma: retrospective study. Maxillofac Plast Reconstr Surg. 2024. doi:10.1186/s40902-024-00414-z. PMID 38233722. PMC10794673.' },
    { num: 43, text: 'Maurer M, et al. Surgical treatment of frontal sinus fractures: 116 cases. J Craniomaxillofac Surg. 2025. doi:10.1016/j.jcms.2025.10.011. PMID 41168062.' },
    { num: 44, text: 'Goh EZ, Bullis S, et al. Surgical management of naso-orbito-ethmoid fractures: systematic review. Oral Surg Oral Med Oral Pathol Oral Radiol. 2024. doi:10.1016/j.oooo.2024.02.021. PMID 38697897.' },
    { num: 45, text: 'Sitzman TJ, Hanson SE, Alsheik NH, et al. Clinical criteria for obtaining maxillofacial CT scans in trauma patients. Plast Reconstr Surg. 2011;127(3):1270-1278. doi:10.1097/PRS.0b013e3182043ad8. PMID 21364427.' },
    { num: 46, text: 'Harrington AW, Pei KY, Assi R, Davis KA. External validation of the University of Wisconsin clinical criteria for maxillofacial CT in trauma. J Craniofac Surg. 2018. doi:10.1097/SCS.0000000000004240. PMID 29309356.' },
    { num: 47, text: 'Rozema R, et al. Diagnostic accuracy of physical examination findings for midfacial fractures: systematic review and meta-analysis. Clin Oral Investig. 2022. doi:10.1007/s00784-022-04423-y. PMID 35298710. PMC8979892.' },
    { num: 48, text: 'Ratilal BO, Costa J, Pappamikail L, Sampaio C. Antibiotic prophylaxis for preventing meningitis in patients with basilar skull fractures. Cochrane Database Syst Rev. 2015;(4):CD004884. doi:10.1002/14651858.CD004884.pub4. PMID 25918919.' },
    { num: 49, text: 'Dircksen K, Cheatham ML. Antibiotic administration in facial and skull fractures. Evidence-based medicine guideline, Orlando Regional Medical Center. SurgicalCriticalCare.net; revised 24 February 2021. https://www.surgicalcriticalcare.net/Guidelines/Antibiotics in Facial Fractures 2021.pdf. INSTITUTIONAL guideline, not peer reviewed.' },
    { num: 50, text: 'Khanna S, Dagum AB. A critical review of the literature and an evidence-based approach for life-threatening hemorrhage in maxillofacial surgery. Ann Plast Surg. 2012. doi:10.1097/SAP.0b013e31824a2171. PMID 22964670.' },
    { num: 51, text: 'Dar PMUD, Gupta P, Kaul RP, Kumar A. Haemorrhage control beyond ATLS in life threatening maxillofacial trauma, level I centre. Br J Oral Maxillofac Surg. 2021. doi:10.1016/j.bjoms.2020.09.012. PMID 34092410.' },
    { num: 52, text: 'Brommeland T, Helseth E, et al. Best practice guidelines for blunt cerebrovascular injury (BCVI). Scand J Trauma Resusc Emerg Med. 2018. doi:10.1186/s13049-018-0559-1. PMID 30373641. PMC6206718.' },
    { num: 53, text: 'Wagner MJ, et al. Comparing the Denver criteria sets for blunt trauma, Edmonton. Br J Radiol. 2023. doi:10.1259/bjr.20221116. PMID 37191023. PMC10392660.' },
    { num: 54, text: 'Liang JL, Tiwari T, et al. Prevention of pertussis, tetanus, and diphtheria with vaccines in the United States: ACIP recommendations. MMWR Recomm Rep. 2018;67(2). doi:10.15585/mmwr.rr6702a1. PMID 29702631. PMC5919600.' },
    { num: 55, text: 'Goormans F, Coropciuc R, et al. Systemic antibiotic prophylaxis in maxillofacial trauma: scoping review. Antibiotics. 2022. doi:10.3390/antibiotics11040483. PMID 35453234. PMC9027173.' },
];
export const FACIAL_FRACTURES_NODE_COUNT = FACIAL_FRACTURES_NODES.length;
