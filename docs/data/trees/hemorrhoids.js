// myMedKitt: Hemorrhoids (Trauma/Surg). First look -> Identify the lesion -> Timing and pain -> Excision -> Conservative care -> Internal and prolapse -> Special situations -> Disposition
// Evidence notes (research log: sources.md in the build notes). Each citation says how much of the source was read.
// Antibiotics: no source reviewed recommends them for an uncomplicated thrombosed external hemorrhoid. The app says so as an absence of support, not as a proven harm.
// No local anesthetic maximum dose is stated here: none of the sources gives one. The app's lidocaine card and the Local Anesthetic Max Dose calculator hold it.
// Sources differ on wound closure after excision, on steroid duration and on the wording of "incision" versus "excision"; the nodes say so.
export const HEMORRHOIDS_MODULE_LABELS = [
    'First look',
    'Identify the lesion',
    'Timing and pain',
    'Excision',
    'Conservative care',
    'Internal and prolapse',
    'Special situations',
    'Disposition',
];
export const HEMORRHOIDS_CRITICAL_ACTIONS = [
    { text: 'Shock, sepsis, perineal necrosis or crepitus: escalate immediately; hemorrhoid procedures wait', nodeId: 'hemorrhoids-emergency' },
    { text: 'Progressive deep pain, warmth, induration or fluctuance can be an abscess: assess for drainage, not for excision', nodeId: 'hemorrhoids-abscess' },
    { text: 'Never reduce or band a thrombosed external hemorrhoid: external skin is pain-sensing', nodeId: 'hemorrhoids-timing' },
    { text: 'Excise (elliptical, whole plexus) rather than simply incise a thrombosed external hemorrhoid seen within 72 hours with severe pain', nodeId: 'hemorrhoids-excision' },
    { text: 'Do not stop at a visible hemorrhoid when red flags are present: bleeding with anemia, weight loss, bowel change, age or IBD needs a colonoscopy plan', nodeId: 'hemorrhoids-redflags' },
    { text: 'Painful, dusky, irreducible prolapsed tissue or necrosis: urgent surgical assessment, not forced reduction', nodeId: 'hemorrhoids-strangulated' },
];
export const HEMORRHOIDS_NODES = [
    // MODULE 1: FIRST LOOK
    {
        id: 'hemorrhoids-start',
        type: 'question',
        module: 1,
        title: 'Hemorrhoids and thrombosed external hemorrhoid',
        body: `[Hemorrhoids Steps Summary](#/info/hemorrhoids-summary)

**ALSO SEARCHED AS:** thrombosed external hemorrhoid management, perianal hematoma, piles, painful anal lump, hemorrhoid excision, hemorrhoid vs abscess, hemorrhoid banding, hemorrhoids in pregnancy.

**FIRST QUESTION:** is this an emergency, and is it really a hemorrhoid? A thrombosed external hemorrhoid causes sudden pain and a tense blue lump at the anal verge [2][11]. Hemorrhoids cause significant pain only when acutely thrombosed [9]. Sharp pain with each stool is more likely a fissure [9].

**TOOLS:** [72 h decision](#/calculator/hemorrhoids-72h), [Anatomy](#/info/hemorrhoids-anatomy), [Grades](#/info/hemorrhoids-grades), [Hemorrhoid or abscess](#/info/hemorrhoids-differential), [Excision procedure](#/info/hemorrhoids-excision), [Red flags](#/info/hemorrhoids-redflags), [Conservative care](#/info/hemorrhoids-conservative), [Aftercare](#/info/hemorrhoids-aftercare).`,
        summary: 'Exclude shock, sepsis and necrosis first; then separate a thrombosed external clot from abscess, fissure, prolapse and mimics.',
        calculatorLinks: [{ id: 'hemorrhoids-72h', label: '72 h decision' }],
        options: [
            { label: 'Major bleeding, shock, sepsis, necrosis or pain out of proportion', description: 'Escalate before any bedside procedure', next: 'hemorrhoids-emergency', urgency: 'critical' },
            { label: 'Stable adult', description: 'History and red flags, then examination', next: 'hemorrhoids-history' },
        ],
        citation: [2, 9, 11],
        safetyLevel: 'warning',
    },
    {
        id: 'hemorrhoids-emergency',
        type: 'result',
        module: 1,
        title: 'Escalate immediately',
        body: `Resuscitate and obtain emergency surgical input. For significant bleeding, open the [Anorectal Bleeding Hub](#/tree/anorectal-bleeding-hub) and do not assume hemorrhoids are the source [1].

**NECROTIZING INFECTION:** rapid progression, crepitus, perineal discoloration or pain out of proportion can mean perineal necrotizing fasciitis (Fournier gangrene). Open the [Necrotizing Fasciitis consult](#/tree/necrotizing-fasciitis). Symptoms are often absent or diminished in older, diabetic and immunosuppressed patients, so keep a high index of suspicion [1].

**BLEEDING VARICES:** in a patient with cirrhosis or portal hypertension, consider anorectal varices: early hepatology, hemoglobin above 7 g/dL and mean arterial pressure above 65 mmHg, and an endorectal compression tube as a bridge [1]. See [Cirrhosis and varices](#/node/hemorrhoids-portal).`,
        recommendation: 'Defer bedside hemorrhoid procedures. Treat shock and obtain immediate surgical evaluation for necrosis or sepsis.',
        confidence: 'recommended',
        citation: [1],
        safetyLevel: 'critical',
    },
    {
        id: 'hemorrhoids-history',
        type: 'question',
        module: 1,
        title: 'History and red flags',
        body: `**PAIN:** note the hour pain began. A thrombosis begins suddenly, usually within 12 to 24 hours, and peaks at 48 to 72 hours; the pain is constant, not pulsatile [11]. Progressive throbbing pain with fever points toward abscess [11].

**BLEEDING:** rare with a thrombosis unless the overlying skin ulcerates [2][11]. Internal hemorrhoids above the dentate line are painless [10], but painless bleeding should not be blamed on them until red flags are checked [1].

**ASK ABOUT:**
- Constipation, straining, prolonged toilet time, new diarrhea [9][11]
- Weight loss, fever, abdominal pain, change in bowel habit or caliber, family history of colorectal cancer or IBD [1][10]
- Pregnancy or recent delivery [2]
- Anticoagulant or antiplatelet drugs, cirrhosis, immunosuppression, diabetes [1][9]
- Anal intercourse, known Crohn disease, prior anorectal surgery [1]

**RED FLAGS:** anemia, weight loss, a change in bowel habits, IBD or portal hypertension change the plan even when a hemorrhoid is visible. See [Red flags](#/info/hemorrhoids-redflags).`,
        options: [
            { label: 'Red flag present', description: 'Anemia, weight loss, bowel change, IBD, cirrhosis, age with bleeding', next: 'hemorrhoids-redflags', urgency: 'urgent' },
            { label: 'No red flag', description: 'Examine the anus', next: 'hemorrhoids-exam' },
        ],
        citation: [1, 2, 9, 10, 11],
        summary: 'Time of onset and pattern of pain separate a thrombosis from an abscess; red flags redirect the work-up.',
        safetyLevel: 'warning',
    },
    {
        id: 'hemorrhoids-redflags',
        type: 'info',
        module: 1,
        title: 'Red flags: colonoscopy, anemia, IBD, portal hypertension',
        body: `**DO NOT STOP AT A VISIBLE HEMORRHOID.** Painless rectal bleeding should not be blindly attributed to hemorrhoids; colorectal cancer, IBD, other colitis, diverticular disease and angiodysplasia bleed too [1].

**WHO NEEDS A COLON EVALUATION:**
- WSES: colonoscopy when history, family history or exam raises concern for IBD or cancer; risk factors are anemia, atypical bleeding, a change in bowel habits, weight loss, and personal or family history of colorectal cancer or IBD [1]
- AAFP 2018: over 40 with rectal bleeding, a full colon evaluation unless a normal one in the past 10 years; under 40 only if red flags, family history or no response to treatment [10]
- AAFP 2025 summary of the ASCRS guideline: colonoscopy for no obvious source, abdominal pain, new or progressive constipation, or persistent hematochezia after hemorrhoid treatment [15]
- The app's [Anorectal Bleeding Hub](#/tree/anorectal-bleeding-hub) uses age 50 or older and notes that average-risk screening now starts at 45 [16]. The sources differ on the exact age; use the lower threshold when in doubt

**IBD:** symptomatic hemorrhoids occur in 3.3 to 20.7% of patients with IBD [1]. In active Crohn disease or ulcerative colitis, hemorrhoid procedures wait for remission [9]. See [IBD Flare](#/tree/ibd-flare).

**ANEMIA:** [Anemia Workup](#/tree/anemia-workup)

**PORTAL HYPERTENSION:** examine carefully so rectal varices are not confused with hemorrhoids [9]. See [Cirrhosis and varices](#/node/hemorrhoids-portal).

**ABSCESS OR FISTULA:** exclude undiagnosed Crohn disease in every anorectal abscess, especially when recurrent [1].

**IMAGING:** CT, MRI or endoanal ultrasound only when abscess, IBD or neoplasm is suspected [1].`,
        citation: [1, 9, 10, 15, 16],
        next: 'hemorrhoids-exam',
        summary: 'A visible hemorrhoid does not clear the colon: anemia, weight loss, bowel change, IBD or age with bleeding needs a colonoscopy plan.',
        safetyLevel: 'warning',
    },
    {
        id: 'hemorrhoids-exam',
        type: 'question',
        module: 2,
        title: 'What is the lesion?',
        body: `Inspect first with consent and a chaperone, in left lateral position with the buttocks gently parted. Perform digital rectal exam and anoscopy as tolerated; do not force a painful exam [1][11]. Sphincter tone is usually raised in an acute hemorrhoidal crisis [2].

**THROMBOSED EXTERNAL HEMORRHOID:** a single tense, tender blue-purple nodule at the verge under skin, well defined, 0.5 to 3 cm [11]. It is covered by anoderm, while complicated internal hemorrhoids are covered by mucosa [2].

**ABSCESS:** warmth, diffuse redness, induration or fluctuance, often with fever; a deep abscess may show little on the skin [1][11].

Anatomy and photographs: [Anatomy](#/info/hemorrhoids-anatomy). Side by side comparison: [Hemorrhoid or abscess](#/info/hemorrhoids-differential).`,
        images: [
            {
                src: 'images/hemorrhoids/thrombosed-external-nodule.jpg',
                alt: 'Photograph of the anal verge with a single smooth, tense, blue-purple oval nodule beside the anal opening and a ruler at the top left',
                caption: 'Thrombosed external hemorrhoid (perianal thrombosis). Photo: Ole Gebbensleben, York Hilger and Henning Rohde, CC BY 2.0, via Wikimedia Commons.',
            },
        ],
        options: [
            { label: 'Tense blue nodule at the verge, sudden onset', description: 'Thrombosed external hemorrhoid', next: 'hemorrhoids-timing' },
            { label: 'Warmth, redness, induration, fluctuance or deep pain', description: 'Possible perianal abscess', next: 'hemorrhoids-abscess', urgency: 'urgent' },
            { label: 'Prolapsing tissue or painless bright bleeding', description: 'Internal hemorrhoids or prolapse', next: 'hemorrhoids-internal' },
            { label: 'Linear tear, pain with stool', description: 'Fissure', next: 'hemorrhoids-fissure' },
            { label: 'Skin tag, warty growth, ulcer, hard or pigmented mass', description: 'Mimic or tumor', next: 'hemorrhoids-mimics', urgency: 'urgent' },
            { label: 'Unclear, mixed, extensive or necrotic', description: 'Reassess before any procedure', next: 'hemorrhoids-review', urgency: 'urgent' },
        ],
        citation: [1, 2, 11],
        summary: 'A single tense blue verge nodule with sudden pain is an external thrombosis; abscess, prolapse, fissure and tumor are different pathways.',
    },
    {
        id: 'hemorrhoids-mimics',
        type: 'result',
        module: 2,
        title: 'Mimics: skin tag, condyloma, polyp, cancer, melanoma',
        body: `**SKIN TAG:** soft, painless, pedunculated; a thrombosed sentinel tag sits at the posterior midline with a fissure and stabbing pain after stool [11]. A residual skin tag is expected after a thrombosis resolves [11].

**CONDYLOMA:** clustered warty growths, usually diagnosed clinically; anoscopy to check intra-anal extension [11].

**POLYP OR HYPERTROPHIED PAPILLA:** pink, painless, pedunculated, often with a chronic fissure [11].

**MALIGNANCY:** biopsy any ulcerated, indurated, pigmented or fixed lesion, or one that grows quickly [11]. A sudden bluish discoloration is thrombosis, whereas pigmented anal melanoma must be excluded when the color is not explained by a clot [2]. A palpable mass, bleeding with anemia or weight loss needs urgent referral and a colonoscopy plan: [Red flags](#/info/hemorrhoids-redflags).

**EVIDENCE NOTE:** these descriptions come from a narrative review whose algorithm is expert opinion and has not been prospectively validated [11].`,
        recommendation: 'Do not excise or treat as a hemorrhoid. Biopsy or refer atypical lesions and arrange colorectal follow-up.',
        confidence: 'recommended',
        citation: [2, 11],
        safetyLevel: 'warning',
    },
    {
        id: 'hemorrhoids-abscess',
        type: 'result',
        module: 2,
        title: 'Possible perianal or deep anorectal abscess',
        body: `**FEATURES:** perianal pain, swelling and fever; a deep abscess may cause pain referred to the perineum, low back or buttocks, or mimic an intra-abdominal problem, and may present with urinary retention [1]. Fluctuance, diffuse erythema and heat are the signs a thrombosis lacks [11]. Fever suggests infection rather than simple thrombosis [11]. Fever and fluctuance may be absent in older, diabetic or immunosuppressed patients [1].

**DO NOT EXCISE:** excision is for a clean external clot, not an infected collection.

**WORK-UP:** exam including DRE; check glucose and HbA1c for undiagnosed diabetes [1]. Imaging (CT, MRI or endoanal ultrasound) when concomitant abscess, IBD or neoplasm is suspected [1].

**TREAT:** prompt drainage evaluation by the surgical team. Antibiotics are suggested after drainage only with sepsis, surrounding soft tissue infection or an immune disturbance [1]. Exclude undiagnosed Crohn disease, especially if recurrent [1]. Look for necrotizing infection: [Necrotizing Fasciitis](#/tree/necrotizing-fasciitis).

**ANTIBIOTICS FOR HEMORRHOIDS:** [no antibiotics for an uncomplicated hemorrhoid](#/node/hemorrhoids-antibiotics).

Side by side: [Hemorrhoid or abscess](#/info/hemorrhoids-differential).`,
        recommendation: 'Evaluate for drainage now; involve surgery urgently for deep, complex or systemic infection. Antibiotics alone do not provide source control.',
        confidence: 'recommended',
        citation: [1, 11],
        next: 'hemorrhoids-dispo',
        safetyLevel: 'critical',
    },
    {
        id: 'hemorrhoids-antibiotics',
        type: 'info',
        module: 2,
        title: 'No antibiotics for an uncomplicated hemorrhoid',
        body: `**NO SOURCE SUPPORTS THEM:** none of the sources reviewed recommends antibiotics for an uncomplicated thrombosed external hemorrhoid, and none lists them among conservative treatments [1][2][10].

**WHERE THEY DO BELONG:** anorectal abscess with sepsis, surrounding soft tissue infection or an immune disturbance [1]; necrotizing infection, which needs surgery first [1]. For abscess, antibiotics follow drainage and never replace it [1].

**AFTER EXCISION:** infection is uncommon. Jongen found perianal abscess or fistula in 2.1% of 340 excisions [6]. Zuber applies topical antibiotic ointment to the wound [3]; no source tested whether that helps.

**FEVER IN A PATIENT WITH A THROMBOSIS:** fever suggests an infectious complication or another diagnosis rather than simple thrombosis [11]. Reassess for abscess.`,
        citation: [1, 2, 3, 6, 10, 11],
        next: 'hemorrhoids-exam',
        summary: 'No source recommends antibiotics for an uncomplicated thrombosed hemorrhoid; they belong with abscess plus sepsis, cellulitis or immunocompromise.',
    },
    {
        id: 'hemorrhoids-fissure',
        type: 'result',
        module: 2,
        title: 'Likely anal fissure',
        body: `A linear tear with sharp pain during and after defecation suggests a fissure [9]. Offer fiber, stool softening and warm sitz baths [1][9]. A fissure that is persistent, atypical, lateral or multiple needs evaluation for secondary disease such as Crohn disease [1]. Do not excise a hemorrhoid for fissure pain.

A thrombosed sentinel skin tag at the posterior midline with stabbing pain after stool belongs here too [11].`,
        recommendation: 'Avoid hemorrhoid excision. Treat constipation, and reassess if symptoms persist.',
        confidence: 'recommended',
        citation: [1, 9, 11],
        next: 'hemorrhoids-conservative',
    },
    // MODULE 3: TIMING AND PAIN
    {
        id: 'hemorrhoids-timing',
        type: 'question',
        module: 3,
        title: 'When did the pain start?',
        body: `A thrombosed external hemorrhoid is a clot in the external plexus below the dentate line, under pain-sensing skin [2][10]. **Do not reduce it. Do not band it.** Banding is only for internal hemorrhoids, which are painless above the dentate line [10]. No source reviewed recommends antibiotics for it: [no antibiotics](#/node/hemorrhoids-antibiotics).

**COUNT FROM THE START OF PAIN.** Surgery is favored when symptoms began within the previous 72 hours [2]. After that, the pain is already settling and the procedure may hurt more than it helps [3][11]. The 72 hour line is tradition: no study has tested the best time to start conservative care [2][7].

Pain peaks at 48 to 72 hours, then falls; by two weeks most patients are asymptomatic or have mild discomfort [11]. Use the [72 h decision tool](#/calculator/hemorrhoids-72h).`,
        calculatorLinks: [{ id: 'hemorrhoids-72h', label: '72 h decision' }],
        options: [
            { label: '72 hours or less, severe persistent pain', description: 'Consider elliptical excision under local', next: 'hemorrhoids-eligible' },
            { label: 'More than 72 hours, stable or improving', description: 'Conservative care', next: 'hemorrhoids-late' },
            { label: 'Tolerable or clearly improving at any time', description: 'Conservative care', next: 'hemorrhoids-conservative' },
            { label: 'Severe or worsening pain beyond 72 hours, or timing unclear', description: 'Reassess before any procedure', next: 'hemorrhoids-review', urgency: 'urgent' },
        ],
        citation: [2, 3, 7, 10, 11],
        summary: 'Severe pain within 72 hours: offer excision. Later or improving: conservative care. Never reduce or band an external clot.',
        safetyLevel: 'warning',
    },
    {
        id: 'hemorrhoids-late',
        type: 'result',
        module: 3,
        title: 'After 72 hours: conservative care',
        body: `Treat with stool softening, sitz baths and pain relief. Zuber states that beyond the first 72 hours the discomfort of excision often exceeds the relief [3]. Conservative care is first line when symptoms began more than 72 hours ago or the patient declines surgery, and the clot reabsorbs over about 2 to 4 weeks [11].

**WHAT TO EXPECT:** in a series of 619 patients with perianal thrombosis treated without surgery (sitz baths and oral analgesia), pain had largely resolved by 5 days and was gone by 10 days; recurrence after perianal thrombosis was 6.3% [8]. In a retrospective comparison, conservatively treated patients took a mean 24 days to resolve and 25.4% had a recurrence [4].

**RETURN FOR REASSESSMENT:** pain that is severe or worsening, fever, spreading redness, drainage, darkening skin or urinary retention [11].

[Conservative care](#/info/hemorrhoids-conservative) lists the options, with doses where a source gives them.`,
        recommendation: 'Offer conservative care after 72 hours; reassess promptly for worsening pain, fever, drainage or tissue darkening.',
        confidence: 'recommended',
        citation: [3, 4, 8, 11],
        next: 'hemorrhoids-conservative',
        safetyLevel: 'warning',
    },
    {
        id: 'hemorrhoids-review',
        type: 'result',
        module: 3,
        title: 'Reassess before intervention',
        body: `Re-examine for an occult abscess, ischemia, strangulated internal prolapse, bleeding with a red flag or another diagnosis [1][11]. Obtain urgent colorectal or general surgical assessment for severe persistent pain, unclear anatomy or extensive disease [1]. Necrosis or systemic illness needs emergency management: [Escalate](#/node/hemorrhoids-emergency). Imaging only if abscess, IBD or tumor is suspected [1].

Do not discharge on the clock alone: an elapsed 72 hours does not make severe pain safe to ignore.`,
        recommendation: 'Defer bedside excision pending reassessment. Do not discharge based on elapsed time alone.',
        confidence: 'recommended',
        citation: [1, 11],
        safetyLevel: 'warning',
        next: 'hemorrhoids-dispo',
    },
    // MODULE 4: EXCISION
    {
        id: 'hemorrhoids-eligible',
        type: 'question',
        module: 4,
        title: 'Can this be excised safely in the ED?',
        body: `WSES suggests choosing between conservative care and early excision on local expertise and patient preference (weak recommendation, low-quality evidence) [1]. ASCRS 2024 is relayed as suggesting that select patients may benefit from early surgical excision (weak, 2C); the guideline text itself was not available for review [14].

**CHECK:**
- A focal single external thrombosis, with no abscess, necrosis or mixed internal disease [1][11]
- Severe pain, onset within 72 hours [2][3]
- A trained operator, light, positioning, a chaperone and follow-up [3]
- Anticoagulant, antiplatelet or coagulopathy: [anticoagulated patient](#/node/hemorrhoids-anticoag)
- Pregnancy: [pregnancy and postpartum](#/node/hemorrhoids-pregnancy)
- Active IBD, immunosuppression or cirrhosis: specialist input first [9]

**COUNSEL:** [what the patient should hear](#/node/hemorrhoids-consent). Conservative care remains reasonable by preference [1][8].`,
        options: [
            { label: 'Eligible and consents to excision', description: 'Anesthesia, technique, hemostasis', next: 'hemorrhoids-consent' },
            { label: 'Anticoagulated or coagulopathic', description: 'Bleeding risk', next: 'hemorrhoids-anticoag' },
            { label: 'Pregnant or postpartum', description: 'Special situation', next: 'hemorrhoids-pregnancy' },
            { label: 'Active IBD or immunosuppressed', description: 'Specialist input before any procedure', next: 'hemorrhoids-ibd', urgency: 'urgent' },
            { label: 'Cirrhosis or portal hypertension', description: 'Varices versus hemorrhoids', next: 'hemorrhoids-portal', urgency: 'urgent' },
            { label: 'High risk, no trained operator, or patient prefers no procedure', description: 'Conservative care', next: 'hemorrhoids-conservative' },
        ],
        citation: [1, 2, 3, 8, 9, 11, 14],
        summary: 'Offer excision for a focal external clot with severe pain within 72 hours if a trained operator is available; conservative care is a valid choice.',
    },
    {
        id: 'hemorrhoids-anticoag',
        type: 'question',
        module: 4,
        title: 'Anticoagulated or coagulopathic patient',
        body: `**WHAT THE SOURCES SAY:** in older patients, who often take anticoagulants, conservative management is favored over surgery [2]. In cirrhosis, AGA calls platelets below 50,000 per uL or an INR above 2.0 significant coagulopathy [9]; that threshold was written for banding, not for ED excision.

**WHAT NO SOURCE SAYS:** no source reviewed gives a safe INR, platelet count or hold time for excision of a thrombosed external hemorrhoid, and none says whether to hold anticoagulants for it. Do not invent one.

**CLOPIDOGREL:** in a retrospective study of banding internal hemorrhoids, bleeding per band was 3.75% on clopidogrel versus 2.78% in controls (not significant); the authors support continuing clopidogrel around banding [13]. That does not transfer to an open wound at the verge.

**PRACTICAL APPROACH:** conservative care is the default. If excision is still wanted, involve the surgical team, and plan hemostasis (pressure, cautery) and follow-up [3]. For reversal questions: [Anticoagulant Reversal](#/tree/anticoag-reversal).`,
        options: [
            { label: 'Conservative care', description: 'Default for anticoagulated patients', next: 'hemorrhoids-conservative' },
            { label: 'Specialist input for excision', description: 'Surgical team decides', next: 'hemorrhoids-review' },
        ],
        citation: [2, 3, 9, 13],
        summary: 'No source gives a safe INR or hold time for excising a thrombosed external hemorrhoid; default to conservative care.',
        safetyLevel: 'warning',
    },
    {
        id: 'hemorrhoids-consent',
        type: 'info',
        module: 4,
        title: 'Consent: what excision buys and costs',
        body: `**BENEFITS (observational and one RCT):**
- Faster relief: in one retrospective series symptoms resolved in a mean 3.9 days after surgery versus 24 days with conservative care [4]
- Less pain by day 4 than incision or topical glyceryl trinitrate in a 150-patient randomized trial [5]
- Fewer recurrences: 6.3% versus 25.4% in the retrospective series [4]; at one year 5% after excision versus 21% with glyceryl trinitrate and 24% after incision in the randomized trial [2][5]
- Longer remission: a mean 25 months to recurrence after surgery versus 7.1 months without [4]

**COSTS AND RISKS:**
- A wound at the verge needing aftercare [3]
- Bleeding needing a procedure 0.3%, perianal abscess or fistula 2.1%, recurrence needing a procedure 6.5% in 340 office excisions [6]
- Late bleeding hours later if epinephrine was used and the wound was left open [3]
- Anal stenosis is rare but real [3]

**LIMITS OF THE DATA:** the series are retrospective, with patient choice affecting who got surgery [4]; the randomized trial is small [5]; a series of 619 patients treated without surgery, with data gathered prospectively, found good outcomes, and its authors saw no advantage for surgery [8]. Chan and Arthur conclude surgery may be superior but the data are scarce [7].`,
        citation: [2, 3, 4, 5, 6, 7, 8],
        next: 'hemorrhoids-excision',
        summary: 'Excision relieves pain sooner and recurs less often in the studies; the data are small and patient choice shaped them.',
    },
    {
        id: 'hemorrhoids-excision',
        type: 'question',
        module: 4,
        title: 'Elliptical excision under local anesthesia',
        body: `Open the [Excision procedure](#/info/hemorrhoids-excision) for the equipment list and steps.

**THE POINT:** remove the clot with the involved external plexus through a radial elliptical skin incision, in one piece, without cutting into the sphincter below [3]. A simple incision with clot evacuation has a significant rate of rethrombosis [3], is suggested against by WSES [1], and was worst for day-4 pain in the randomized trial [5].

**SOURCES DIFFER:** AGA's best practice advice describes surgical treatment as "incision and drainage" [9]. Zuber, WSES, the randomized trial and the 2026 narrative review describe excision of the clot with the plexus, and advise against simple incision [1][3][5][11]. This consult follows the excision position.

**STEPS:** [anesthesia](#/node/hemorrhoids-anesthesia), then [technique](#/node/hemorrhoids-technique).`,
        images: [
            {
                src: 'images/hemorrhoids/elliptical-excision.svg',
                alt: 'Three-panel schematic: a radial ellipse marked around a tense nodule with its long axis toward the anus; a cross-section removing the clot and plexus above the sphincter; and a comparison of elliptical excision against simple incision',
                caption: 'Elliptical excision, schematic. Original work, Kittech Six.',
            },
        ],
        options: [
            { label: 'Anesthesia first', description: 'Block, then technique', next: 'hemorrhoids-anesthesia' },
            { label: 'Unclear anatomy or uncontrolled pain', description: 'Stop and reassess', next: 'hemorrhoids-review', urgency: 'urgent' },
        ],
        citation: [1, 3, 5, 9, 11],
        summary: 'Radial ellipse, clot plus plexus in one piece, above the sphincter; not a simple incision.',
        safetyLevel: 'warning',
    },
    {
        id: 'hemorrhoids-anesthesia',
        type: 'info',
        module: 4,
        title: 'Local anesthesia for excision',
        body: `**ZUBER:** infiltrate the base of the hemorrhoid with at least 5 mL of 1% lidocaine through a 25-gauge, 1 1/4-inch needle (5 mL of 1% is 50 mg). Avoid multiple needle sticks in the anal tissues, because the puncture sites can bleed after the needle is withdrawn [3].

**JONGEN (340 office excisions):** a solution of mepivacaine 1%, epinephrine 0.0005% and sodium bicarbonate 8.4% [2][6]. Ninety-eight percent of patients were satisfied with the outpatient procedure, and 79% would accept local anesthesia again [2][6].

**2026 REVIEW:** lidocaine 1 to 2% with epinephrine 1:100,000, 3 to 5 mL in a fan at the base, not into the thrombus itself [11]. This is a narrative review; its dose range is not independently verified.

**EPINEPHRINE:** an unsutured wound can bleed late, up to several hours later, when the epinephrine wears off [3].

**DOSE LIMIT:** none of the sources gives a maximum dose for this procedure. Use the app's [lidocaine card](#/drug/lidocaine/local anesthesia) and the [Local Anesthetic Max Dose calculator](#/calculator/la-combo-max) [16].

**CONFIRM** that the area is numb before cutting.`,
        citation: [2, 3, 6, 11, 16],
        next: 'hemorrhoids-technique',
        summary: 'About 5 mL of 1% lidocaine at the base with few needle sticks; check the maximum dose in the app; epinephrine can cause late bleeding.',
        safetyLevel: 'warning',
        calculatorLinks: [{ id: 'la-combo-max', label: 'Local Anesthetic Max Dose' }],
    },
    {
        id: 'hemorrhoids-technique',
        type: 'info',
        module: 4,
        title: 'Technique: ellipse, plexus, hemostasis',
        body: `**POSITION:** left lateral (Sims) or prone jackknife, with a chaperone, light and a sterile or aseptic prep [3][11].

**INCISION:** a radial ellipse over the clot, long axis toward the anus. Zuber prefers a radial incision when removing the whole plexus; some physicians use a circumferential incision [3]. The 2026 review advises avoiding circumferential incisions because of stenosis risk if more than one lesion is excised, and describes 2 to 3 mm margins with a number 15 blade [11].

**REMOVE:** the clot and the entire diseased plexus in one piece [3]. Use blunt dissection with curved scissors and leave no organized clot behind; remnants cause recurrence [11]. Avoid cutting into the muscle of the sphincter below the vessels [3].

**HEMOSTASIS:** direct pressure, or electrocautery if needed [3]. The 2026 review adds 2 to 3 minutes of gauze compression, with bipolar cautery or 4-0 absorbable stitches if bleeding persists [11]. Extensive cautery can scar [3].

**CLOSURE (sources differ):** Zuber says closure is optional, either subcutaneous absorbable stitches or leaving the wound open [3]. The 2026 review says avoid primary closure because of the risk of an abscess in the dead space [11].

**DRESSING:** topical antibiotic ointment and gauze between the buttocks, with extra gauze to send home [3]. The review suggests petrolatum or antibiotic ointment [11].

**AFTERCARE:** stool softeners to protect the wound, then follow-up [3]. Full list: [Excision procedure](#/info/hemorrhoids-excision).`,
        citation: [3, 11],
        next: 'hemorrhoids-after',
        summary: 'Radial ellipse, whole plexus out, stay off the sphincter; pressure or cautery for bleeding; closure is optional.',
        safetyLevel: 'warning',
    },
    {
        id: 'hemorrhoids-after',
        type: 'question',
        module: 4,
        title: 'Before the patient leaves',
        body: `Confirm hemostasis with a few minutes of pressure and a repeat look [3][11]. Bleeding after excision is uncommon: 0.3% needed a procedure in one series [6], and the 2026 review quotes delayed bleeding at 24 to 72 hours in under 2% [11].

Check pain control, that the patient can void, and that follow-up is arranged [11].`,
        options: [
            { label: 'Hemostasis confirmed, pain controlled, can void', description: 'Aftercare and discharge', next: 'hemorrhoids-conservative' },
            { label: 'Persistent bleeding or instability', description: 'Escalate', next: 'hemorrhoids-emergency', urgency: 'critical' },
            { label: 'Uncontrolled pain, unclear anatomy', description: 'Reassess', next: 'hemorrhoids-review', urgency: 'urgent' },
        ],
        citation: [3, 6, 11],
        summary: 'Confirm hemostasis, pain control and voiding before discharge; escalate persistent bleeding.',
        safetyLevel: 'warning',
    },
    // MODULE 5: CONSERVATIVE CARE
    {
        id: 'hemorrhoids-conservative',
        type: 'result',
        module: 5,
        title: 'Conservative care and discharge instructions',
        body: `**FIRST LINE:** WSES recommends non-operative management with diet and lifestyle change: more fiber and water, and good toilet habits (strong recommendation, moderate-quality evidence) [1]. Avoid straining and prolonged time on the toilet [9][15].

**SITZ BATHS:** often advised; scientific data are limited [9]. The 2026 review gives warm water at 38 to 40 C for 10 to 15 minutes, three or four times a day [11].

**PAIN:** [analgesics](#/node/hemorrhoids-analgesia) and [topical options](#/node/hemorrhoids-topicals).

**STOOL:** fiber, fluids and a stool softener or osmotic laxative if constipated. See [Constipation](#/tree/constipation).

**NO ROUTINE ANTIBIOTICS:** [see why](#/node/hemorrhoids-antibiotics).

**WHAT TO EXPECT:** pain peaks at 48 to 72 hours and settles over days to a few weeks; the clot reabsorbs and may leave a painless skin tag [8][11].

Full handout: [Aftercare](#/info/hemorrhoids-aftercare) and the [Conservative care tool](#/info/hemorrhoids-conservative).`,
        recommendation: 'Fiber, fluids, avoid straining, sitz baths and analgesia; reassess promptly for worsening pain, fever, drainage or significant bleeding.',
        confidence: 'recommended',
        citation: [1, 8, 9, 11, 15],
        next: 'hemorrhoids-dispo',
    },
    {
        id: 'hemorrhoids-analgesia',
        type: 'info',
        module: 5,
        title: 'Oral pain relief',
        body: `**FIRST LINE (2026 narrative review):** ibuprofen 400 to 600 mg every 8 hours or naproxen 500 mg every 12 hours; acetaminophen 1 g every 8 hours if NSAIDs are contraindicated; avoid opioids because they cause constipation and worsen symptoms [11]. Drug cards: [Ibuprofen](#/drug/ibuprofen/MSK), [Naproxen](#/drug/naproxen/MSK), [Acetaminophen](#/drug/acetaminophen/analgesia).

**WSES:** no recommendation can be made on NSAIDs for complicated hemorrhoids from the literature [1]. In Alldinger's series, sitz baths and oral analgesia as needed were enough for most patients [8].

**CAUTION:** avoid NSAIDs with active bleeding, renal risk or anticoagulation; use the drug card contraindications.`,
        citation: [1, 8, 11],
        next: 'hemorrhoids-topicals',
        summary: 'NSAIDs or acetaminophen, avoid opioids (constipation); the evidence for dosing is a narrative review.',
    },
    {
        id: 'hemorrhoids-topicals',
        type: 'info',
        module: 5,
        title: 'Topical and oral adjuncts',
        body: `**NIFEDIPINE PLUS LIDOCAINE:** in a 98-patient randomized trial, 0.3% nifedipine with 1.5% lidocaine ointment every 12 hours for 2 weeks was compared with 1.5% lidocaine alone: resolution at 14 days was 92% versus 45.8%, with no systemic effects and slight local redness in 4% [1][2]. Nifedipine must be compounded by a pharmacy [10]. Chan and Arthur grade this Level IB evidence [7].

**GLYCERYL TRINITRATE:** 0.2% ointment performed worse than excision for pain in one trial [5]; AAFP lists a 0.4% ointment that decreases pain [10]. Headache is common with topical nitrates [1][2]. The two concentrations are not reconciled in the sources.

**STEROID CREAM:** WSES: no more than 7 days, because long use thins perianal skin [1]. AGA: topical corticosteroids little data, and no more than 2 weeks at a time [9]. The sources differ; use the shorter limit. Hydrocortisone or pramoxine are described as safe in late pregnancy [15].

**OTHER TOPICALS:** anesthetics, witch hazel and vasoactive agents have little data [9]. Prolonged use of anesthetic, steroid or antiseptic products can sensitize the skin [15].

**FLAVONOIDS:** WSES suggests them for symptom relief (weak, moderate-quality evidence) [1]. A randomized, triple-blind trial of diosmin, troxerutin and hesperidin in acute hemorrhoidal disease reduced pain, bleeding and itching [2].

**TOPICAL HEPARIN AND LMWH:** only one small study of topical heparin exists, so WSES makes no recommendation on topical antithrombotics [1]; there is no evidence of benefit from subcutaneous low molecular weight heparin [2].

**FIBER AND LAXATIVES:** a Cochrane review of 7 randomized trials favored fiber, mainly for bleeding [1]. The 2026 review gives psyllium 3 to 6 g and polyethylene glycol 17 g a day; that review is secondary [11].`,
        citation: [1, 2, 5, 7, 9, 10, 11, 15],
        next: 'hemorrhoids-dispo',
        summary: 'Nifedipine 0.3% plus lidocaine 1.5% twice daily for 14 days shortened resolution in one RCT; steroids short; fiber first.',
    },
    // MODULE 6: INTERNAL AND PROLAPSE
    {
        id: 'hemorrhoids-internal',
        type: 'question',
        module: 6,
        title: 'Internal hemorrhoids and prolapse',
        body: `Internal hemorrhoids arise above the dentate line, are viscerally innervated and painless, and present as bright bleeding or prolapse [10]. Grade by prolapse: [Grades](#/info/hemorrhoids-grades).

**CONCENTRIC FOLDS:** radial folds are hemorrhoids; concentric folds point to [full-thickness rectal prolapse](#/tree/rectal-prolapse-reduction) [11].

**PAINFUL AND IRREDUCIBLE:** a dusky, edematous, painful irreducible mass is a strangulated or incarcerated hemorrhoid: [Strangulated](#/node/hemorrhoids-strangulated).

**BLEEDING:** bleeding with a red flag is not "just hemorrhoids": [Red flags](#/info/hemorrhoids-redflags).`,
        options: [
            { label: 'Painless bleeding or reducible prolapse', description: 'Grade, fiber, office banding if needed', next: 'hemorrhoids-grade' },
            { label: 'Painful, dusky or irreducible', description: 'Strangulation or necrosis', next: 'hemorrhoids-strangulated', urgency: 'urgent' },
            { label: 'Concentric folds', description: 'Rectal prolapse', next: 'hemorrhoids-review' },
            { label: 'Bleeding with a red flag', description: 'Colonoscopy plan', next: 'hemorrhoids-redflags', urgency: 'urgent' },
        ],
        citation: [10, 11],
        summary: 'Internal hemorrhoids are painless; pain, dusky color or irreducibility changes the pathway.',
    },
    {
        id: 'hemorrhoids-strangulated',
        type: 'result',
        module: 6,
        title: 'Incarcerated or strangulated prolapsed internal hemorrhoids',
        body: `**WHAT IT IS:** an irreducible grade IV prolapse with swelling and thrombosis, dull constant pain, a sense of rectal fullness, a circumferential edematous mass with radial folds, and dark or violaceous color if necrosis is developing [11].

**VIABILITY FIRST:** do not force tissue that is dusky, ulcerated or necrotic [11].

**REDUCTION ATTEMPT (narrative review, expert opinion):** when symptoms are under 72 hours and there is no necrosis, a gentle manual reduction with analgesia or sedation, with granulated sugar or 20% hypertonic saline gauze for 15 to 20 minutes to reduce edema, is described as first line [11]. Failure after two adequate attempts means urgent surgery [11]. Sedation doses are not reproduced here: follow local sedation protocol. Related: [Rectal Prolapse Reduction](#/tree/rectal-prolapse-reduction).

**URGENT SURGERY:** necrosis, uncontrolled bleeding, failed reduction, refractory pain, or immunocompromise with perianal cellulitis [11].

**AFTER REDUCTION:** observation and stool softening; surgery is usually planned electively [11]. Over 72 hours the swelling often settles without surgery [11].

**WSES:** supports non-operative treatment with diet and lifestyle change for complicated hemorrhoids and makes no recommendation on office procedures in this setting [1].`,
        images: [
            {
                src: 'images/hemorrhoids/strangulated-grade4.jpg',
                alt: 'Photograph of large prolapsed pink edematous hemorrhoidal tissue with dark gray-black necrotic patches in the center',
                caption: 'Grade IV prolapsed hemorrhoids with necrosis and thrombosis. Photo: Dr. K.-H. Günther, Klinikum Main Spessart, CC BY 3.0, via Wikimedia Commons.',
            },
        ],
        recommendation: 'Check viability before any reduction attempt; reduce only viable tissue with analgesia; obtain urgent surgical evaluation for necrosis or failure.',
        confidence: 'consider',
        citation: [1, 11],
        next: 'hemorrhoids-surgery',
        safetyLevel: 'critical',
    },
    {
        id: 'hemorrhoids-grade',
        type: 'info',
        module: 6,
        title: 'Goligher grade and what each grade gets',
        body: `**GOLIGHER GRADES (prolapse):** I no prolapse; II prolapse on defecation, reduces by itself; III prolapse on defecation, needs manual reduction; IV prolapsed and irreducible [12]. A thrombosed external hemorrhoid or a skin tag should not be graded by this system [12]. Agreement between surgeons is only fair (kappa 0.376), weakest for grades II and III [12].

**TREATMENT BY GRADE:**
- All grades: fiber, fluids, avoid straining [9]
- Grades I to III with persistent symptoms: office rubber band ligation or infrared coagulation [9][10]
- Grade III failing banding, or with an external component: surgical consult [9]
- Grade IV: surgical hemorrhoidectomy [9]

Full table and images: [Grades tool](#/info/hemorrhoids-grades).`,
        citation: [9, 10, 12],
        next: 'hemorrhoids-banding',
        summary: 'Grade by prolapse; banding or infrared coagulation for I to III; surgery for grade IV and some grade III.',
    },
    {
        id: 'hemorrhoids-banding',
        type: 'info',
        module: 6,
        title: 'Office procedures: banding is for internal hemorrhoids only',
        body: `**NEVER BAND AN EXTERNAL HEMORRHOID.** External hemorrhoids lie below the dentate line under pain-sensing skin, so they cannot be banded; they are not reduced either [2][10]. Banding is for internal hemorrhoids above the dentate line, which are viscerally innervated [10].

**WHO:** persistent symptoms from grade I to III internal hemorrhoids after fiber and lifestyle change [9][10][15]. AGA: banding and infrared coagulation are safe, effective and easy in the office; banding has longer-term benefit for prolapse and recurrent bleeding [9].

**NOT AN ED PROCEDURE:** refer to the surgeon or gastroenterologist. WSES makes no recommendation on office procedures such as banding, sclerotherapy or infrared coagulation for complicated hemorrhoids [1].

**PATIENT COUNSELING:** AGA says patients should know of the small possibility of pelvic sepsis and present to the ED immediately for evaluation if indicated [9].

**COAGULOPATHY:** infrared coagulation is preferred over banding in significant coagulopathy [9]. Bleeding per band on clopidogrel did not differ from controls in one retrospective study [13].`,
        citation: [1, 2, 9, 10, 13, 15],
        next: 'hemorrhoids-surgery',
        summary: 'Banding is only for internal hemorrhoids above the dentate line; never band an external hemorrhoid; refer.',
        safetyLevel: 'warning',
    },
    {
        id: 'hemorrhoids-surgery',
        type: 'info',
        module: 6,
        title: 'Who needs surgery or a colorectal referral',
        body: `**SURGICAL OR COLORECTAL REFERRAL:**
- Grade III internal hemorrhoids that fail banding or have an external component [9]
- Grade IV internal hemorrhoids [9]
- Large skin tags that bother the patient (removable without a full hemorrhoidectomy if no significant hemorrhoids) [9]
- Recurrent thrombosis, which excision reduces but does not abolish [4][6]
- Persistent bleeding or prolapse despite medical care [9][15]
- Anemia, red flags or an uncertain source: [Red flags](#/info/hemorrhoids-redflags)

**URGENT:** necrosis, failed reduction of strangulated tissue, uncontrolled bleeding, abscess, or perianal sepsis [1][11].

**EMERGENCY HEMORRHOIDECTOMY:** in strangulated grade IV disease without necrosis, a meta-analysis of seven observational studies is quoted as showing it is safe and shortens recovery compared with delayed surgery [11]. WSES gives no recommendation on stapled hemorrhoidectomy in emergencies [1].`,
        citation: [1, 4, 6, 9, 11, 15],
        next: 'hemorrhoids-dispo',
        summary: 'Grade IV, grade III failing banding, recurrent thrombosis, persistent bleeding or any necrosis or sepsis.',
    },
    // MODULE 7: SPECIAL SITUATIONS
    {
        id: 'hemorrhoids-pregnancy',
        type: 'result',
        module: 7,
        title: 'Pregnancy and postpartum',
        body: `Hemorrhoids occur in up to two-thirds of women during pregnancy [9]. About 8% of pregnant women develop a thrombosed external hemorrhoid, mainly in the second and third trimesters; vaginal delivery, constipation, high birth weight and instrumental delivery add risk [2].

**FIRST LINE:** conservative: fiber, treatment of constipation, sitz baths and topical ointments [2][9]. Hydrocortisone or pramoxine foam is described as safe and effective in late pregnancy [15].

**SURGERY:** reserved for the postpartum period in general [2][9]. One retrospective review of 40 pregnant women (mean gestation 31.7 weeks) reported excision under local anesthesia in the outpatient setting with no spontaneous abortion or admission for preterm labor; recurrence was 32.5%, 10% of it during pregnancy [2]. That is a small retrospective series: involve obstetrics and the surgeon before excision.

**IF SYMPTOMS PERSIST POSTPARTUM:** banding or infrared coagulation can be considered [9].

**ALSO CONSIDER:** a pregnancy test when bleeding and the patient could be pregnant [1].`,
        recommendation: 'Conservative care in pregnancy; excision only with obstetric and surgical input; reserve procedures for postpartum.',
        confidence: 'recommended',
        citation: [1, 2, 9, 15],
        next: 'hemorrhoids-conservative',
    },
    {
        id: 'hemorrhoids-portal',
        type: 'result',
        module: 7,
        title: 'Cirrhosis, portal hypertension and rectal varices',
        body: `Examine carefully so hemorrhoids are not confused with rectal varices [9]. Hemorrhoids in cirrhosis can be treated with banding or infrared coagulation; concomitant portal hypertension should not change that approach, and infrared coagulation is preferred if platelets are below 50,000 per uL or INR above 2.0 [9].

**BLEEDING ANORECTAL VARICES:** early hepatology, resuscitation with a hemoglobin target above 7 g/dL and mean arterial pressure above 65 mmHg, correction of coagulopathy, optimal portal hypertension medication, and an endorectal compression tube as a bridge to stabilization or transfer [1].`,
        recommendation: 'Distinguish varices from hemorrhoids; bleeding varices need hepatology, resuscitation and surgical or endoscopic control.',
        confidence: 'recommended',
        citation: [1, 9],
        next: 'hemorrhoids-dispo',
        safetyLevel: 'warning',
    },
    {
        id: 'hemorrhoids-ibd',
        type: 'result',
        module: 7,
        title: 'IBD and immunosuppression',
        body: `Symptomatic hemorrhoids occur in 3.3 to 20.7% of patients with IBD [1]. In active Crohn disease or ulcerative colitis, hemorrhoid management should wait until complete remission [9]. A perianal abscess in a patient with Crohn disease needs surgical and GI input: about one third of Crohn patients develop an anorectal abscess [1]. Undiagnosed Crohn disease should be excluded in every anorectal abscess, especially if recurrent [1].

In older, diabetic and immunosuppressed patients anorectal sepsis can show diminished symptoms, so keep a low threshold to look for it [1]. See [IBD Flare](#/tree/ibd-flare) and [Necrotizing Fasciitis](#/tree/necrotizing-fasciitis).`,
        recommendation: 'Delay hemorrhoid procedures in active IBD; involve GI and surgery; keep a low threshold to look for abscess or necrotizing infection.',
        confidence: 'recommended',
        citation: [1, 9],
        next: 'hemorrhoids-dispo',
        safetyLevel: 'warning',
    },
    // MODULE 8: DISPOSITION
    {
        id: 'hemorrhoids-dispo',
        type: 'result',
        module: 8,
        title: 'Disposition and return precautions',
        body: `**DISCHARGE WHEN:** stable, pain controlled with oral medicine, no significant bleeding, able to void, and follow-up is reliable [1][11].

**FOLLOW-UP:** wound review after excision; Zuber advises a visit at about six weeks [3]. Colorectal referral for recurrence, persistent prolapse or bleeding [9]. A colonoscopy plan when a red flag is present [1][10].

**RETURN FOR:** heavy bleeding or fainting, worsening pain, fever, spreading redness, pus, darkening tissue, or inability to urinate [1][11]. After any office procedure also return for fever or severe pain because pelvic sepsis is a recognized, rare complication [9].

**PATIENT HANDOUT:** [Aftercare](#/info/hemorrhoids-aftercare).`,
        recommendation: 'Discharge only if stable with controlled pain, no significant bleeding, ability to void and reliable follow-up; give return precautions.',
        confidence: 'recommended',
        citation: [1, 3, 9, 10, 11],
    },
];
export const HEMORRHOIDS_CITATIONS = [
    { num: 1, text: 'Tarasconi A, et al. Anorectal emergencies: WSES-AAST guidelines. World J Emerg Surg. 2021;16:48. PMID 34530908. PMC8447593. doi:10.1186/s13017-021-00384-x. Full text read (open access).' },
    { num: 2, text: 'Picciariello A, et al. Management and treatment of external hemorrhoidal thrombosis. Front Surg. 2022;9:898850. PMID 35592120. PMC9110961. doi:10.3389/fsurg.2022.898850. Full text read (CC BY mini-review; no formal guideline exists).' },
    { num: 3, text: 'Zuber TJ. Hemorrhoidectomy for thrombosed external hemorrhoids. Am Fam Physician. 2002;65(8):1629-1632. https://www.aafp.org/pubs/afp/issues/2002/0415/p1629.html. Full text read; technique article, no recurrence data.' },
    { num: 4, text: 'Greenspon J, Williams SB, Young HA, Orkin BA. Thrombosed external hemorrhoids: outcome after conservative or surgical management. Dis Colon Rectum. 2004;47(9):1493-1498. PMID 15486746. doi:10.1007/s10350-004-0607-y. Abstract only; retrospective, 231 patients.' },
    { num: 5, text: 'Cavcic J, et al. Comparison of topically applied 0.2% glyceryl trinitrate ointment, incision and excision in the treatment of perianal thrombosis. Dig Liver Dis. 2001;33(4):335-340. PMID 11432512. doi:10.1016/s1590-8658(01)80088-8. Abstract only; randomized, 150 patients.' },
    { num: 6, text: 'Jongen J, Bach S, Stubinger SH, Bock JU. Excision of thrombosed external hemorrhoid under local anesthesia: a retrospective evaluation of 340 patients. Dis Colon Rectum. 2003;46(9):1226-1231. PMID 12972967. doi:10.1007/s10350-004-6719-6. Abstract only; anesthetic details read through Picciariello 2022.' },
    { num: 7, text: 'Chan KK, Arthur JD. External haemorrhoidal thrombosis: evidence for current management. Tech Coloproctol. 2013;17(1):21-25. PMID 23079956. doi:10.1007/s10151-012-0904-8. Abstract only.' },
    { num: 8, text: 'Alldinger I, Poschinski Z, Ganzera S, Helmes C. Perianal thrombosis: no need for surgery. Langenbecks Arch Surg. 2022;407(3):1251-1256. PMID 35064300. doi:10.1007/s00423-021-02415-2. Abstract only; 619 patients all treated without surgery.' },
    { num: 9, text: 'AGA Clinical Practice Update on Diagnosis and Treatment of Hemorrhoids: Expert Review. 2026. PMID 42067175. Abstract with all best practice advice statements read; no formal evidence ratings.' },
    { num: 10, text: 'Hemorrhoids: Diagnosis and Treatment Options. Am Fam Physician. 2018;97(3):172-179. https://www.aafp.org/pubs/afp/issues/2018/0201/p172.html. Read through a web-fetch extract of the page; tables not checked against the original.' },
    { num: 11, text: 'Vergara Torrente JA, et al. Benign lesions prolapsing through the anus: a differential diagnostic algorithm and evidence-based surgical management, a narrative review. Front Surg. 2026;13:1825956. PMID 42369632. PMC13294052. Full text read (CC BY). Expert-opinion algorithm; its own recurrence figures conflict with Jongen 2003 and are not used here.' },
    { num: 12, text: 'Dekker L, Han-Geurts IJM, Grossi U, Gallo G, Veldkamp R. Is the Goligher classification a valid tool in clinical practice and research for hemorrhoidal disease? Tech Coloproctol. 2022;26(5):387-392. PMID 35141793. PMC9018630. Full text read (CC BY).' },
    { num: 13, text: 'Hite N, et al. Clopidogrel bisulfate (Plavix) does not increase bleeding complications in patients undergoing rubber band ligation for symptomatic hemorrhoids. J Surg Res. 2018;229:230-233. PMID 29936995. Abstract only; retrospective, internal hemorrhoids only.' },
    { num: 14, text: 'Hawkins AT, et al. The American Society of Colon and Rectal Surgeons Clinical Practice Guidelines for the Management of Hemorrhoids. Dis Colon Rectum. 2024;67(5):614-623. PMID 38294832. doi:10.1097/DCR.0000000000003276. Guideline text and abstract were not available; its early-excision suggestion (weak, 2C) is relayed through a secondary summary and through reference 11. Not independently verified.' },
    { num: 15, text: 'Management of Hemorrhoids: Guidelines From the ASCRS (practice guideline summary). Am Fam Physician. 2025 Dec. https://www.aafp.org/pubs/afp/issues/2025/1200/practice-guidelines-hemorrhoids.html. Preview only; the remainder is paywalled.' },
    { num: 16, text: 'myMedKitt app pages: Local Anesthetic Max Dose calculator and lidocaine drug card; Anorectal Bleeding Hub (references 8, 19; red flag age statements).' },
];
export const HEMORRHOIDS_NODE_COUNT = HEMORRHOIDS_NODES.length;
