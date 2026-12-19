// myMedKitt: Bursitis (Ortho). Recognize -> Workup -> Aspiration -> Fluid -> Septic care -> Aseptic care and steroid -> Surgery and referral -> Disposition
// Evidence is limited to the sources in CITATIONS. Abstract-only and secondary-read sources are labeled in their citation text.
// Aspirate-first is the standard path (Khodaee 2017). Beyde 2022 is shown as an evidence note, not as a competing directive.
// No bursitis-specific antibiotic doses are stated: none of the sources reviewed gives them. Doses live on the app's drug cards.
export const BURSITIS_CRITICAL_ACTIONS = [
    { text: 'Suspected septic bursitis: aspirate the bursa before antibiotics and send cell count, Gram stain, culture, glucose and crystals', nodeId: 'bur-aspirate' },
    { text: 'Think septic arthritis first: the full-motion discriminator is commonly taught but no study has validated it', nodeId: 'bur-redflags' },
    { text: 'Do not inject a steroid into a bursa when infection is possible or the overlying skin is inflamed or broken', nodeId: 'bur-no-steroid' },
    { text: 'Do not pass a joint needle through cellulitis or an infected bursa', nodeId: 'bur-joint' },
    { text: 'Systemic signs or immunocompromise: admit for IV antibiotics and blood cultures', nodeId: 'bur-sick' },
    { text: 'Septic bursitis that fails antibiotics, recurs, has an acutely ill patient or a possible foreign body: consider surgery (drainage or bursectomy)', nodeId: 'bur-surgery' },
];
export const BURSITIS_NODES = [
    {
        id: 'bur-start',
        type: 'question',
        module: 1,
        title: 'Bursitis',
        body: `[Bursitis Steps Summary](#/info/bursitis-summary)

**ALSO SEARCHED AS:** olecranon bursitis, prepatellar bursitis, housemaid's knee, septic bursitis, trochanteric bursitis, GTPS, pes anserine bursitis.

**FIRST QUESTION:** is the bursa infected, and is it really the bursa and not the joint? Up to half of olecranon bursitis cases seen in the ED are septic [4]. Septic bursitis, septic arthritis and cellulitis can look alike and are managed differently [1][8].

**TOOLS:** [Sites atlas](#/info/bursitis-sites), [Fluid interpreter](#/calculator/bursitis-fluid), [Antibiotics](#/info/bursitis-antibiotics), [Aspiration](#/info/bursitis-aspiration), [Steroid checklist](#/info/bursitis-steroid), [Surgery and referral](#/info/bursitis-surgery).`,
        options: [
            { label: 'Hot, red, painful or febrile', description: 'Possible septic bursitis, skin break or systemic signs', next: 'bur-redflags', urgency: 'urgent' },
            { label: 'Swelling with little or no pain', description: 'Chronic or microtraumatic, no warmth, no fever', next: 'bur-site' },
            { label: 'Deep pain', description: 'Lateral hip, shoulder, medial knee, buttock, groin or heel', next: 'bur-deep' },
            { label: 'Swelling after a shearing fall or blow', description: 'Closed degloving injury (Morel-Lavallee lesion)', next: 'bur-ml' },
        ],
        citation: [1, 4, 8],
        summary: 'First decide bursa versus joint and septic versus aseptic; aspirate before antibiotics when infection is suspected.',
        safetyLevel: 'warning',
    },
    {
        id: 'bur-redflags',
        type: 'question',
        module: 1,
        title: 'Red Flags and Septic Arthritis Exclusion',
        body: `**CONDITIONS MISTAKEN FOR BURSITIS:** joint effusion, septic and inflammatory arthritis, cellulitis and Morel-Lavallee lesions [1].

**SYSTEMIC FLAGS:** fever or other signs of systemic infection, or immunocompromise such as diabetes, chronic kidney disease, alcoholism, HIV or rheumatologic disease [1][8]. A patient with fever and a swollen bursa has septic bursitis until proven otherwise, and no fever does not rule it out [1].

**BEDSIDE JOINT CLUES, COMMONLY TAUGHT:**
- Bursitis: swelling confined to the bursa, with discomfort only from tension on the bursa at maximal flexion [4]
- Septic arthritis: substantial pain throughout the range of motion [4]
- Knee bursitis does not usually produce a joint effusion [8]

**HONEST LIMIT:** no study has tested how reliably the physical exam separates septic bursitis from septic arthritis [4]. Septic bursitis can itself cause pain, tenderness and decreased motion [1], and septic arthritis occasionally coexists with a septic olecranon bursa [13].

**WHEN IN DOUBT ABOUT THE JOINT:** work up the joint first with the [Septic Arthritis consult](#/tree/septic-arthritis).`,
        options: [
            { label: 'Systemically ill or immunocompromised', description: 'Fever, systemic signs, diabetes, CKD, alcoholism, HIV', next: 'bur-sick', urgency: 'critical' },
            { label: 'Joint involvement possible', description: 'Pain through the whole arc of motion, effusion, or cannot tell', next: 'bur-joint', urgency: 'critical' },
            { label: 'Swelling confined to the bursa, joint moves fully', description: 'Continue with the bursa work-up', next: 'bur-site', urgency: 'urgent' },
        ],
        citation: [1, 4, 8, 13],
        summary: 'Exclude systemic illness and septic arthritis first; the full-motion discriminator is taught but unvalidated.',
        safetyLevel: 'critical',
    },
    {
        id: 'bur-sick',
        type: 'result',
        module: 1,
        title: 'Systemic Signs or Immunocompromised: Admit',
        body: `Patients with systemic signs of infection, or who are immunocompromised, should always be hospitalized and started on intravenous antibiotics [1].

**SEND:** blood cultures, especially when immunocompromised, plus CBC with differential, CRP, ESR and a glucose [1].

**FLUID:** aspirate the bursa before antibiotics when that can be done promptly [1]. The app's arthrocentesis page says not to delay antibiotics for a dangerous infection while waiting for a tap that cannot be done [14]; apply the same judgment here for a septic-appearing patient.

**NEXT:** [Empiric antibiotics](#/info/bursitis-antibiotics) and early orthopedic input: [Surgery and referral](#/info/bursitis-surgery).`,
        recommendation: 'Admit for IV antibiotics and blood cultures; aspirate the bursa first if that does not delay treatment.',
        confidence: 'recommended',
        citation: [1, 14],
        next: 'bur-aspirate',
        summary: 'Systemic signs or immunocompromise: admit, IV antibiotics, blood cultures.',
        safetyLevel: 'critical',
    },
    {
        id: 'bur-joint',
        type: 'result',
        module: 1,
        title: 'Joint Possibly Involved: Joint First',
        body: `Treat the joint question first. A joint effusion or septic arthritis can be mistaken for bursitis [1]. Open the [Septic Arthritis consult](#/tree/septic-arthritis) and, for the tap, the [Joint Arthrocentesis consult](#/tree/joint-arthrocentesis).

**ROUTE:** the app's arthrocentesis page says to avoid passing a needle through overlying cellulitis or abscess when another route or an image-guided approach is possible [14]. Do not tap the joint through an infected bursa or cellulitis. No source reviewed addresses an infected bursa specifically; this applies the cellulitis rule.

**KEEP IN MIND:** the bursa itself may need fluid analysis too: [Aspiration](#/info/bursitis-aspiration).`,
        recommendation: 'Evaluate for septic arthritis first; do not route a joint needle through an infected bursa or cellulitis.',
        confidence: 'recommended',
        citation: [1, 14],
        summary: 'Joint question first; never tap a joint through cellulitis or an infected bursa.',
        safetyLevel: 'critical',
    },
    {
        id: 'bur-site',
        type: 'question',
        module: 2,
        title: 'Which Bursa?',
        body: `Superficial bursitis is mostly olecranon and prepatellar. Less common are the superficial infrapatellar and subcutaneous calcaneal bursae [1]. Chronic microtrauma is the most common cause [1].

Location, cause and key exam finding for every site: [Sites atlas](#/info/bursitis-sites).`,
        images: [
            {
                src: 'images/bursitis/olecranon-bursitis.jpg',
                alt: 'Photograph of an elbow held flexed with a rounded, mildly pink swelling over the point of the olecranon',
                caption: 'Olecranon bursitis. Photo: NJC123, public domain, via Wikimedia Commons.',
            },
            {
                src: 'images/bursitis/prepatellar-acute.jpg',
                alt: 'Photograph of two knees seen from the front; one knee has a red, swollen area over the kneecap',
                caption: 'Acute prepatellar bursitis with redness and swelling; the cause is not stated by the source. Photo: Olaf Schmale, CC BY-SA 4.0, via Wikimedia Commons.',
            },
        ],
        options: [
            { label: 'Olecranon (elbow)', description: 'Back of the elbow', next: 'bur-workup' },
            { label: 'Prepatellar or infrapatellar (knee)', description: 'Front of the knee', next: 'bur-workup' },
            { label: 'Heel (subcutaneous calcaneal)', description: 'Footwear or Haglund deformity', next: 'bur-workup' },
            { label: 'Deep bursa', description: 'Hip, shoulder, medial knee, buttock, groin', next: 'bur-deep' },
        ],
        citation: [1],
        summary: 'Olecranon and prepatellar make up most superficial bursitis; microtrauma is the commonest cause.',
    },
    {
        id: 'bur-workup',
        type: 'info',
        module: 2,
        title: 'Workup: History, Exam, Labs, Imaging',
        body: `**HISTORY:** a recent attempt to aspirate the bursa, skin trauma near the bursa, and immunocompromising conditions such as diabetes or rheumatologic disorders point toward septic bursitis [1]. Ask about kneeling, leaning on the elbows and dialysis access [1].

**EXAM:** fever, warmth, erythema, skin break, surrounding edema and joint motion [1]. A skin temperature more than 2.2 C higher over the bursa than over the other side predicted septic bursitis with sensitivity 100% and specificity 94% in one study; an infrared thermometer can measure it [1][16]. Baumbach lists fever above 37.8 C, that temperature difference and skin lesions as findings suggesting septic bursitis [2].

**BLOOD:** CBC with differential, CRP and ESR, and a glucose, because diabetes raises infection risk. Blood cultures when immunocompromised. Normal counts and markers do not rule out septic bursitis, especially early [1]. In one surgical cohort most patients did not have a raised WBC (median 9.2 x 10^9/L) [5].

**IMAGING:**
- Plain film when there is recent trauma, a foreign body, calcification or a bony abnormality [1]
- Ultrasound shows the bursa when cellulitis edema hides it, and color Doppler shows inflammation; a negative Doppler strongly lowers the chance of inflammatory bursitis [1]
- MRI when aspiration was unsuccessful and septic bursitis is a concern; absent enhancement means septic bursitis is not present [1]

**DIFFERENTIAL:** joint effusion, septic or inflammatory arthritis, cellulitis, gout and Morel-Lavallee lesion [1][8].`,
        citation: [1, 2, 5, 8, 16],
        next: 'bur-septic-q',
        summary: 'History, a temperature difference over 2.2 C, CBC/CRP/ESR/glucose, and ultrasound or MRI as needed.',
    },
    {
        id: 'bur-septic-q',
        type: 'question',
        module: 2,
        title: 'Septic or Aseptic?',
        body: `**POINTS TOWARD SEPTIC:** recent aspiration, skin trauma near the bursa, diabetes or other immunocompromise, fever, and warmth, erythema and surrounding edema [1]. Pain, tenderness and decreased motion also occur in acute traumatic bursitis, so they do not separate the two [1].

**POINTS TOWARD ASEPTIC, NONINFLAMMATORY:** no acute trauma, pain, tenderness, fever or warmth, with full range of motion [1].

**LIMIT OF THE EXAM:** telling aseptic from septic bursitis usually requires examining the aspirated fluid [3].`,
        options: [
            { label: 'Septic suspected, or unsure', description: 'Go to the aspiration decision', next: 'bur-aspirate', urgency: 'urgent' },
            { label: 'Clearly aseptic', description: 'Painless, no warmth, no fever, full motion', next: 'bur-aseptic' },
            { label: 'Acute trauma with bleeding into the bursa', description: 'Hemorrhagic bursitis', next: 'bur-aseptic' },
            { label: 'Gout, rheumatoid or other flare suspected', description: 'Aspirate first: crystal bursitis can look septic', next: 'bur-aspirate' },
        ],
        citation: [1, 3],
        summary: 'Exam clues help, but separating septic from aseptic bursitis usually needs the fluid.',
        safetyLevel: 'warning',
    },
    {
        id: 'bur-deep',
        type: 'question',
        module: 2,
        title: 'Deep Bursae: Hip, Shoulder, Knee, Buttock, Heel',
        body: `**PATTERN:** trochanteric, pes anserine, subacromial, iliopsoas, ischial and retrocalcaneal bursitis are diagnosed mainly clinically, with imaging when the diagnosis is uncertain [8]. Deep bursitis, even when acute, may show no tenderness over the overlying tissue and no skin change [8].

**SITE TRAPS:**
- Lateral hip: greater trochanteric pain syndrome covers trochanteric bursitis, external coxa saltans and abductor tendinopathy [11]. IT band syndrome is tender more distally than the trochanteric bursa [8]
- Medial knee: pes anserine and MCL bursitis can look like MCL strain, meniscal injury or tibial plateau fracture [8]
- Buttock: ischial bursitis can be mistaken for sciatica, and the pain is worse sitting [8]
- Groin: iliopsoas bursitis can look like arthritis, labral tear, synovitis or avascular necrosis of the femoral head [8]
- Shoulder: subacromial bursitis overlaps rotator cuff tear and impingement [8]
- Heel: retrocalcaneal bursitis can look like Achilles tendinitis, enthesopathy, bone spur pain or plantar fasciitis [8]

**IMAGING:** ultrasound or MRI for deeper bursae; plain film if trauma, a foreign body or fracture is a concern [8].

**IF THE PICTURE IS NOT MECHANICAL:** fever, a hot swollen joint or systemic illness: go back to [red flags](#/node/bur-redflags). Lateral hip pain with red flags: [Hip Pain Hub](#/tree/hip-pain-hub).`,
        options: [
            { label: 'Fever, hot joint, or systemically ill', description: 'Back to red flags', next: 'bur-redflags', urgency: 'critical' },
            { label: 'Mechanical pattern', description: 'Conservative care', next: 'bur-aseptic' },
        ],
        citation: [8, 11],
        summary: 'Deep bursitis is a clinical diagnosis with many mimics; imaging helps when unsure.',
    },
    {
        id: 'bur-aspirate',
        type: 'question',
        module: 3,
        title: 'Aspirate the Bursa?',
        body: `**STANDARD PATH:** when septic bursitis is suspected, or the cause is still uncertain after history, exam, labs and imaging, aspirate the bursa under sterile conditions [1]. Do it before antibiotics, because antibiotics lower the chance of growing the organism [1]. Aspiration also improves symptoms and reduces bacterial load [1]. Send cell count, Gram stain, culture, glucose and crystals [1]. Technique: [Aspiration tool](#/info/bursitis-aspiration).

**DO NOT ASPIRATE:** a clearly aseptic, noninflammatory bursa with full range of motion, because aspiration can cause iatrogenic septic bursitis [1]. Aspiration of microtraumatic bursitis is generally not recommended for the same reason [1].

**CAN ASPIRATE:** a large acute hemorrhagic bursa that interferes with daily activity, where it may shorten symptoms [1].

**EVIDENCE NOTE:** one ED cohort treated select patients with empiric antibiotics and no aspiration. Read it before deciding: [Beyde 2022](#/node/bur-beyde).`,
        options: [
            { label: 'Aspirate now', description: 'Technique, then fluid interpretation', next: 'bur-technique', urgency: 'urgent' },
            { label: 'Cannot aspirate safely, or the tap failed', description: 'Imaging and the evidence note', next: 'bur-no-aspirate' },
            { label: 'Aspiration not needed', description: 'Clearly aseptic, noninflammatory', next: 'bur-aseptic' },
        ],
        citation: [1, 4],
        summary: 'Aspirate before antibiotics when septic bursitis is suspected; do not aspirate a clearly aseptic bursa.',
        safetyLevel: 'critical',
    },
    {
        id: 'bur-beyde',
        type: 'info',
        module: 3,
        title: 'Evidence Note: Antibiotics Without Aspiration',
        body: `**WHAT BEYDE FOUND:** in ED patients with suspected septic olecranon bursitis who received empiric antibiotics without bursal aspiration, 118 of 134 patients with follow-up (88.1%, 95% CI 81.1% to 92.8%) had uncomplicated resolution, 8 (6.0%) later had a bursal aspiration and 9 (6.7%) were later admitted for inpatient antibiotics [4]. The authors conclude this may be a reasonable initial approach in select patients [4].

**WHY THE PATH ABOVE STANDS:** this is observational, limited to the olecranon and to select patients [4]. Khodaee's recommendation to aspirate and analyse the fluid is a consensus-level (C) recommendation [1]. Beyde raises the point that aspiration is widely recommended with thin evidence and may add risks such as chronic fistula, infection and later bursectomy [4]. Management varies between centers and controlled trials are needed [3].

**WHAT YOU GIVE UP WITHOUT FLUID:** the culture and sensitivities used to tailor antibiotics [1].

**PHYSICAL EXAM CAVEAT:** Beyde states that no study has examined how reliably the exam separates septic bursitis from septic arthritis, even though the preserved-motion discriminator is commonly taught [4].`,
        citation: [1, 3, 4],
        next: 'bur-aspirate',
        summary: 'Observational ED data: 88% resolved on empiric antibiotics without aspiration; aspirate-first remains the standard.',
    },
    {
        id: 'bur-technique',
        type: 'info',
        module: 3,
        title: 'Aspiration Technique',
        body: `**SETUP:** sterile conditions and a large-bore 18- to 22-gauge needle [1]. Ultrasound helps place the needle and avoid adjacent cellulitis [1].

**Z-TRACK:** pull the overlying skin horizontally, advance the needle, then release so the skin hole and the bursal hole no longer line up. This limits leakage of bursal fluid and entry of skin bacteria [1]. At the olecranon, the app's zigzag trick enters posterolaterally 1 to 2 cm from the most fluctuant point and avoids the medial side because of the ulnar nerve [15]. See [Zigzag tract](#/info/tricks-procedures).

**KEEP OUT OF THE JOINT:** do not pass a joint needle through cellulitis or an infected bursa [14].

**SEND:** cell count, Gram stain, culture, glucose and crystals [1]. Interpret with the [Fluid interpreter](#/calculator/bursitis-fluid).

**AFTER:** a compressive bandage may reduce reaccumulation [1]. Do not inject antibiotics into the bursa [1]. A chronic draining sinus after needle aspiration is a recognized complication [13].

**ANTICOAGULATED PATIENTS:** one small study found aspiration safe on therapeutic anticoagulation [1].`,
        images: [
            {
                src: 'images/bursitis/z-track-aspiration.svg',
                alt: 'Three-step schematic: skin pulled sideways, needle advanced into the bursa, skin released so the skin hole and bursa hole are offset',
                caption: 'Z-track aspiration, schematic. Original work, Kittech Six.',
            },
        ],
        citation: [1, 13, 14, 15],
        next: 'bur-fluid',
        summary: '18 to 22 gauge, sterile, Z-track, before antibiotics; send five studies; compress afterward.',
        safetyLevel: 'critical',
    },
    {
        id: 'bur-no-aspirate',
        type: 'info',
        module: 3,
        title: 'No Fluid: Imaging and Next Steps',
        body: `**IF ASPIRATION FAILED:** when septic bursitis is a concern and the tap was unsuccessful, obtain an MRI; absent enhancement means septic bursitis is not present [1]. Ultrasound can help a second attempt [1].

**IF ANTIBIOTICS START WITHOUT FLUID:** you give up culture and sensitivities [1]. Beyde's cohort did this in select ED patients [4]; see the [evidence note](#/node/bur-beyde). Mild to moderate, immunocompetent patients treated as outpatients were reevaluated daily [1].`,
        citation: [1, 4],
        next: 'bur-septic-rx',
        summary: 'No fluid: MRI if a septic bursa is still a concern, and understand what antibiotics alone cost you.',
    },
    {
        id: 'bur-fluid',
        type: 'question',
        module: 4,
        title: 'Interpret the Fluid',
        body: `[Fluid interpreter](#/calculator/bursitis-fluid) lists which septic-pattern findings are present. It supports a diagnosis; it does not make one.

**SEPTIC PATTERN (Baumbach):** purulent aspirate, fluid to serum glucose ratio under 50%, WBC over 3,000 per uL, PMN over 50%, positive Gram stain, positive culture [2]. Khodaee's septic column gives WBC 1,000 to 450,000, positive Gram stain, glucose ratio under 0.5 and positive culture [1].

**OTHER CAUSES (Khodaee):** traumatic WBC under 10,000; microtraumatic under 1,500; crystal under 20,000 with crystals seen; rheumatoid under 60,000; glucose ratio 0.5 or higher in all of these [1]. Under 500 per mm3 is consistent with noninfectious, noncrystalline bursitis [8].

**LIMITS:** ranges overlap, and the Gram stain was positive in only 37% of one surgical cohort [5]. The culture decides.`,
        options: [
            { label: 'Septic pattern', description: 'Purulent, positive Gram stain, or several septic findings', next: 'bur-septic-rx', urgency: 'critical' },
            { label: 'Crystals seen', description: 'Gout or pseudogout; infection can coexist', next: 'bur-crystal' },
            { label: 'Noninflammatory or hemorrhagic', description: 'Low WBC, clear or bloody, ratio 0.5 or higher', next: 'bur-aseptic' },
            { label: 'Equivocal or pending', description: 'Some findings, negative Gram stain, culture not back', next: 'bur-equivocal', urgency: 'urgent' },
        ],
        citation: [1, 2, 5, 8],
        summary: 'Septic pattern: purulent, Gram-positive, WBC over 3,000, PMN over 50%, glucose ratio under 0.5; culture decides.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'bursitis-fluid', label: 'Bursal Fluid Interpreter' }],
    },
    {
        id: 'bur-equivocal',
        type: 'info',
        module: 4,
        title: 'Equivocal Fluid',
        body: `A negative Gram stain does not exclude septic bursitis, and WBC ranges overlap between causes [1][5]. When septic bursitis is strongly suspected or confirmed, start antibiotics while the culture is pending [1]. Reassess often: outpatients were reevaluated daily [1]. If the fluid is infected, StatPearls advises an infectious disease and orthopedic consult [8].`,
        citation: [1, 5, 8],
        next: 'bur-septic-rx',
        summary: 'Gram-negative or borderline fluid does not clear infection; treat on suspicion and follow the culture.',
    },
    {
        id: 'bur-crystal',
        type: 'info',
        module: 4,
        title: 'Crystal or Inflammatory Bursitis',
        body: `**WHAT IT IS:** gout, rarely pseudogout, and rheumatoid arthritis can cause chronic inflammatory bursitis, most often at the olecranon and prepatellar bursae [1]. Acute gouty bursitis is red, swollen and inflamed, and can look septic [1].

**TREAT THE CAUSE:** treating the underlying condition is the most important step in preventing recurrence [1]. See [Gout](#/tree/gout) and [Approach to Arthritis](#/tree/approach-to-arthritis).

**FLARE:** for an acute flare of gout or rheumatoid arthritis, Khodaee recommends an attempt to aspirate and possibly inject steroid, extrapolated from intra-articular gout studies; no studies exist for intrabursal injection in aseptic inflammatory bursitis [1].

**CAUTION:** crystals do not exclude infection [14]. Use the [Steroid checklist](#/info/bursitis-steroid) before injecting.`,
        citation: [1, 14],
        next: 'bur-steroid-q',
        summary: 'Treat the underlying gout or rheumatoid disease; crystals do not exclude infection.',
    },
    {
        id: 'bur-septic-rx',
        type: 'info',
        module: 5,
        title: 'Septic Bursitis: Empiric Antibiotics',
        body: `**FLUID FIRST:** send the studies before the first dose [1].

**FIRST LINE:** a first-generation cephalosporin or a penicillinase-resistant penicillin, covering Staphylococcus and Streptococcus [1]. S. aureus causes 80% to 85% of septic olecranon and prepatellar bursitis [1].

**ALLERGY:** clindamycin or trimethoprim-sulfamethoxazole [1].

**MRSA LIKELY:** intravenous vancomycin [1]. MRSA was 26% of S. aureus isolates (15 of 58) in one US surgical cohort [5].

**DOSES:** none of the sources reviewed gives bursitis-specific doses, so none are stated here. Use the app's drug cards: [Cephalexin](#/drug/cephalexin/cellulitis), [Cefazolin](#/drug/cefazolin/MSSA), [Nafcillin](#/drug/nafcillin/MSSA cellulitis) (the card steps down to oral dicloxacillin or cephalexin), [Clindamycin](#/drug/clindamycin/skin soft tissue), [TMP-SMX](#/drug/tmp-smx/mrsa ssti), [Vancomycin](#/drug/vancomycin/mrsa coverage).

**TAILOR:** adjust to culture and sensitivities [1]. Never give antibiotics into the bursa [1].

**DURATION:** the optimum is not defined; 10 to 14 days is commonly recommended [1].

Full page: [Empiric antibiotics tool](#/info/bursitis-antibiotics).`,
        citation: [1, 5],
        next: 'bur-route',
        summary: 'Anti-staphylococcal coverage: first-generation cephalosporin or penicillinase-resistant penicillin; vancomycin if MRSA likely.',
        safetyLevel: 'critical',
    },
    {
        id: 'bur-route',
        type: 'question',
        module: 5,
        title: 'Oral Outpatient or IV Admit?',
        body: `**OUTPATIENT:** mild to moderate severity in an immunocompetent patient can start oral antibiotics and be reevaluated daily [1].

**CAUTION:** treatment failures with oral antibiotics alone have been reported in 39% to 50% of cases, so starting IV antibiotics in all patients is also reasonable [1]. In a multicentre series, 41% were started on IV antibiotics [6].

**ADMIT:** systemic signs of infection or immunocompromise always mean hospitalization with IV antibiotics [1]. StatPearls also admits when whole-joint involvement is suspected or the patient is unstable [8].`,
        options: [
            { label: 'Mild to moderate, immunocompetent, daily recheck possible', description: 'Oral antibiotics as an outpatient', next: 'bur-outpatient' },
            { label: 'Systemic signs, immunocompromised, or high risk of oral failure', description: 'Admit for IV antibiotics', next: 'bur-admit', urgency: 'urgent' },
        ],
        citation: [1, 6, 8],
        summary: 'Mild, immunocompetent: oral with daily recheck. Systemic signs or immunocompromise: admit for IV.',
        safetyLevel: 'warning',
    },
    {
        id: 'bur-outpatient',
        type: 'result',
        module: 5,
        title: 'Outpatient Oral Antibiotics',
        body: `Start oral anti-staphylococcal therapy from the [antibiotics page](#/info/bursitis-antibiotics), tailored to the culture [1]. Reevaluate daily [1].

**DURATION:** 10 to 14 days is commonly recommended, though no optimum is defined [1]. In a multicentre series, failures were more frequent when therapy lasted under 14 days (P = 0.02) [6].

**ESCALATE:** if the bursa is not improving, or oral therapy fails, admit for IV antibiotics and involve orthopedics [1]. See [Surgery and referral](#/info/bursitis-surgery).`,
        recommendation: 'Oral anti-staphylococcal antibiotics, daily reevaluation, 10 to 14 days commonly used; escalate if not improving.',
        confidence: 'recommended',
        citation: [1, 6],
        next: 'bur-surgery-q',
        summary: 'Oral antibiotics, daily recheck, 10 to 14 days; failures are commoner under 14 days.',
    },
    {
        id: 'bur-admit',
        type: 'result',
        module: 5,
        title: 'Admit: IV Antibiotics',
        body: `Start IV antibiotics, with vancomycin when MRSA is likely [1]. Tailor to the culture [1]. Total duration is commonly 10 to 14 days [1].

**AFTER SURGERY:** duration is unsettled. Khodaee notes a short antibiotic course is typically added to bursectomy [1]. One retrospective cohort of bursectomy patients linked a median 21 days of postoperative antibiotics with fewer failures and calls for a randomized trial [5].

**ORTHOPEDICS:** ask early if the patient is acutely ill, or the bursa fails to respond: [Surgery and referral](#/info/bursitis-surgery).`,
        recommendation: 'IV anti-staphylococcal antibiotics tailored to culture; involve orthopedics if not improving or acutely ill.',
        confidence: 'recommended',
        citation: [1, 5],
        next: 'bur-surgery-q',
        summary: 'IV antibiotics (vancomycin if MRSA likely), tailor to culture; duration after surgery is unsettled.',
        safetyLevel: 'warning',
    },
    {
        id: 'bur-aseptic',
        type: 'question',
        module: 6,
        title: 'Aseptic Bursitis: Conservative Care',
        body: `**ACUTE TRAUMATIC OR HEMORRHAGIC:** once fracture and other mimics are excluded, ice, elevation, relative rest and analgesics [1]. Aspiration may shorten symptoms when a large hemorrhagic bursa interferes with daily activity [1].

**CHRONIC MICROTRAUMATIC:** ice, elevation, activity modification, padding, compression wraps and over-the-counter analgesics [1]. Aspiration is generally not recommended because of iatrogenic septic bursitis [1].

**ANALGESIA:** NSAIDs or acetaminophen are first-line [8]. Drug cards: [Ibuprofen](#/drug/ibuprofen/MSK), [Naproxen](#/drug/naproxen/MSK), [Acetaminophen](#/drug/acetaminophen/analgesia).

**DEEP BURSAE:** rest, ice, compression and elevation; ergonomic advice; foam donut for ischial bursitis; footwear that relieves pressure near the Achilles; range-of-motion work for the subacromial bursa, where immobilization can lead to atrophy and frozen shoulder [8].

**EXPECT:** most bursitis heals by itself, and noninfectious cases usually settle within a few weeks [8]. Patients who keep the trigger recur [8].

**BACK TO SEPTIC WORK-UP IF:** fever, new warmth or redness, or a skin break appears [1]. If a culture was sent, follow it: a positive culture reclassifies the bursa as septic [1].`,
        options: [
            { label: 'Considering a steroid injection', description: 'Rule out infection first', next: 'bur-steroid-q', urgency: 'urgent' },
            { label: 'No injection', description: 'Conservative care; check surgery criteria', next: 'bur-surgery-q' },
        ],
        citation: [1, 8],
        summary: 'Ice, elevation, padding, compression and analgesics; most aseptic bursitis settles within weeks.',
    },
    {
        id: 'bur-steroid-q',
        type: 'question',
        module: 6,
        title: 'Steroid Injection: Is Infection Excluded?',
        body: `**STOP RULE:** infection is an absolute contraindication to joint and soft tissue injection; the list includes local cellulitis, septic arthritis, bacteremia and a joint prosthesis [9]. Infection at the injection site is an absolute contraindication [10]. These rules cover therapeutic injection, not diagnostic aspiration [9].

**EVIDENCE IS WEAK:** Khodaee found no high-quality evidence of benefit for intrabursal steroid for microtraumatic bursitis, and a recent study suggests none [1]. For confirmed aseptic bursitis, Baumbach says injection may be performed [2].

Full list: [Steroid checklist](#/info/bursitis-steroid).`,
        options: [
            { label: 'Infection possible, or skin is red, warm or broken', description: 'Do not inject', next: 'bur-no-steroid', urgency: 'critical' },
            { label: 'Infection excluded', description: 'Fluid reviewed and not septic; skin intact', next: 'bur-steroid-checklist' },
            { label: 'No injection', description: 'Go to surgery criteria', next: 'bur-surgery-q' },
        ],
        citation: [1, 2, 9, 10],
        summary: 'Infection or overlying cellulitis is an absolute contraindication to injection.',
        safetyLevel: 'critical',
    },
    {
        id: 'bur-no-steroid',
        type: 'result',
        module: 6,
        title: 'Do Not Inject',
        body: `Infection and local cellulitis are absolute contraindications to therapeutic injection [9][10]. A bursa that might be septic should be aspirated and analysed, not injected [1]. Skin atrophy and septic olecranon bursitis are described after bursal corticosteroid injection [13].`,
        recommendation: 'Do not inject a steroid into a bursa when infection is possible or the overlying skin is inflamed or broken.',
        confidence: 'definitive',
        citation: [1, 9, 10, 13],
        next: 'bur-aspirate',
        summary: 'Infection or cellulitis: no steroid injection. Aspirate and analyse instead.',
        safetyLevel: 'critical',
    },
    {
        id: 'bur-steroid-checklist',
        type: 'info',
        module: 6,
        title: 'Steroid Injection: Only After Infection Is Excluded',
        body: `**Before injecting:** infection ruled out and skin intact [2][9][10].

**BENEFIT:** weak. Khodaee advises against routine intrabursal steroid for aseptic microtraumatic bursitis because of skin atrophy, depigmentation and infection risk [1]. StatPearls does not recommend injection into superficial bursae (iatrogenic septic bursitis, tendon injury, skin atrophy, draining sinus) and allows steroid with or without local anesthetic for deeper bursae [8]. Aaron's review says a local steroid may be used for prepatellar and olecranon bursitis [7]; the sources differ.

**MASKING:** pain relief can delay another diagnosis, such as a rotator cuff tear [8].

**FREQUENCY:** the sources differ: a maximum of four injections a year with about four to six weeks between them [9], or no more often than every three months [10].

**ANTICOAGULATION:** a relative contraindication [9][10].

**DOSES:** none of the bursitis sources reviewed gives a bursal dose, so none is stated. Procedure reference: [Tendon Sheath Injection](#/tree/tendon-sheath-injection).`,
        citation: [1, 2, 7, 8, 9, 10],
        next: 'bur-surgery-q',
        summary: 'Weak evidence; only with infection excluded and skin intact; sources differ on frequency.',
    },
    {
        id: 'bur-surgery-q',
        type: 'question',
        module: 7,
        title: 'Who Needs Surgery or Orthopedic Referral?',
        body: `Full criteria: [Surgery and referral](#/info/bursitis-surgery).

**SEPTIC:** surgery (incision and drainage, or bursectomy) is for bursitis that does not respond to antibiotics, or is persistent or recurrent, particularly if the patient is acutely ill or a foreign body is a concern [1]. The evidence did not support immediate bursectomy for septic bursitis [2], and practice varies between institutions [1][3].

**ASEPTIC:** persistent or recurrent bursitis, or a bursa so large it interferes with function, should be referred for surgery [1]. Surgery is the last resort after conservative care fails [8].

**CLOSED DEGLOVING INJURY:** Morel-Lavallee lesions are managed by surgeons [12].`,
        options: [
            { label: 'Septic: failing antibiotics, recurrent, acutely ill, or foreign body', description: 'Orthopedic consult for drainage or bursectomy', next: 'bur-surgery', urgency: 'critical' },
            { label: 'Aseptic: failed conservative care or function limited', description: 'Surgical referral', next: 'bur-surgery-chronic' },
            { label: 'Closed degloving or shear injury suspected', description: 'Morel-Lavallee lesion', next: 'bur-ml', urgency: 'urgent' },
            { label: 'None of these', description: 'Disposition and follow-up', next: 'bur-dispo' },
        ],
        citation: [1, 2, 3, 8, 12],
        summary: 'Surgery for septic bursitis that fails antibiotics, recurs, or comes with an acutely ill patient or foreign body.',
        safetyLevel: 'warning',
    },
    {
        id: 'bur-surgery',
        type: 'result',
        module: 7,
        title: 'Orthopedic Consult: Drainage or Bursectomy',
        body: `It may be appropriate to proceed directly to surgery, either incision and drainage or bursectomy, when septic bursitis is not responsive to antibiotics, or is persistent or recurrent, particularly if the patient is acutely ill or there is concern for a foreign body in the bursa [1]. A short antibiotic course is typically added to bursectomy [1].

**CONTEXT:** Baumbach advises restricting surgery to severe, refractory or chronic or recurrent septic cases [2]. In a multicentre series 26% were treated surgically and success was equivalent in the surgical and non-surgical groups [6].

**JOINT:** septic arthritis occasionally coexists with a septic olecranon bursa [13]. If the joint is involved, use the [Septic Arthritis consult](#/tree/septic-arthritis).`,
        recommendation: 'Consider orthopedic consult for drainage or bursectomy when septic bursitis fails antibiotics, is persistent or recurrent, the patient is acutely ill, or a foreign body is possible.',
        confidence: 'recommended',
        citation: [1, 2, 6, 13],
        next: 'bur-dispo',
        summary: 'Drainage or bursectomy for septic bursitis failing antibiotics, recurrent, acutely ill, or foreign body.',
        safetyLevel: 'critical',
    },
    {
        id: 'bur-surgery-chronic',
        type: 'result',
        module: 7,
        title: 'Chronic Aseptic Bursitis: Surgical Referral',
        body: `Persistent or recurrent bursitis, or significant enlargement that interferes with function, should be referred for surgery [1]. Options are open or endoscopic bursectomy, sometimes with partial excision of the underlying bone [1].

**RISKS:** open surgery can cause delayed healing, scar or fistula formation, infection including septic arthritis, and hypersensitive skin. Endoscopic bursectomy has lower complication rates [1].

**HIP:** for lateral hip pain from greater trochanteric pain syndrome, open and endoscopic options exist when nonsurgical treatment fails [11].

**FIRST:** treat the underlying cause, such as gout or rheumatoid disease [1], and remove the pressure trigger [8].`,
        recommendation: 'Refer chronic or recurrent aseptic bursitis that fails conservative care, or limits function, for surgical evaluation.',
        confidence: 'consider',
        citation: [1, 8, 11],
        next: 'bur-dispo',
        summary: 'Refer recurrent or function-limiting aseptic bursitis for bursectomy; endoscopic has fewer complications.',
    },
    {
        id: 'bur-ml',
        type: 'result',
        module: 7,
        title: 'Suspected Morel-Lavallee Lesion',
        body: `A Morel-Lavallee lesion is a closed degloving injury from violent soft tissue shear that separates the subdermal fat from the underlying fascia. It occurs most often in the peritrochanteric region, and patients may have polytrauma [12]. The resulting hematoma has a high rate of acute bacterial colonization and chronic recurrence [12]. Conservative treatment works best when managed acutely, but diagnosis is often delayed or missed, and there is no universally accepted treatment algorithm [12]. Khodaee lists it among the conditions mistaken for bursitis [1].

Do not manage it as simple bursitis. The authors state that diagnosis and treatment depend on a surgeon's understanding of the lesion [12].`,
        recommendation: 'Do not treat as simple bursitis; involve orthopedics early.',
        confidence: 'recommended',
        citation: [1, 12],
        next: 'bur-dispo',
        summary: 'Closed degloving lesion with high colonization and recurrence; early orthopedic involvement.',
        safetyLevel: 'warning',
    },
    {
        id: 'bur-dispo',
        type: 'result',
        module: 8,
        title: 'Disposition and Follow-up',
        body: `**SEPTIC, OUTPATIENT:** reevaluate daily while on oral antibiotics [1]. Follow the culture and tailor therapy [1]. Return for fever, spreading redness, worsening pain or loss of motion, which can mean treatment failure or a joint problem [1][13].

**SEPTIC, ADMITTED:** IV antibiotics, culture-directed therapy, orthopedics if not improving [1].

**ASEPTIC:** padding, ergonomic changes and avoiding the pressure or kneeling trigger [8]. Recurrence is common when the trigger continues [8]. Dialysis patients can develop olecranon bursitis in the access arm, possibly from leaning on the chair arm [1].

**UNDERLYING DISEASE:** treat gout or rheumatoid disease to prevent recurrence [1].

**AFTER ASPIRATION:** compressive bandage [1].`,
        recommendation: 'Daily reevaluation for outpatient septic bursitis, admission for systemic illness, and trigger control to prevent recurrence.',
        confidence: 'recommended',
        citation: [1, 8, 13],
        summary: 'Recheck septic outpatients daily; control the pressure trigger and the underlying disease to prevent recurrence.',
    },
];
export const BURSITIS_MODULE_LABELS = [
    'Recognize',
    'Workup',
    'Aspiration',
    'Fluid',
    'Septic Care',
    'Aseptic and Steroid',
    'Surgery and Referral',
    'Disposition',
];
export const BURSITIS_CITATIONS = [
    { num: 1, text: 'Khodaee M. Common superficial bursitis. Am Fam Physician. 2017;95(4):224-231. PMID 28290630. https://www.aafp.org/pubs/afp/issues/2017/0215/p224.html. Full text read.' },
    { num: 2, text: 'Baumbach SF, Lobo CM, Badyine I, Mutschler W, Kanz KG. Prepatellar and olecranon bursitis: literature review and development of a treatment algorithm. Arch Orthop Trauma Surg. 2014;134(3):359-370. PMID 24305696. doi:10.1007/s00402-013-1882-7. Abstract only; full text not reviewed.' },
    { num: 3, text: 'Lormeau C, Cormier G, Sigaux J, Arvieux C, Semerano L. Management of septic bursitis. Joint Bone Spine. 2019;86(5):583-588. PMID 31615686. doi:10.1016/j.jbspin.2018.10.006. Abstract only; full text not reviewed.' },
    { num: 4, text: 'Beyde A, et al. Efficacy of empiric antibiotic management of septic olecranon bursitis without bursal aspiration in emergency department patients. Acad Emerg Med. 2022;29(1). PMID 34698411. PMC8766900. doi:10.1111/acem.14406. Full text read. Observational study.' },
    { num: 5, text: 'El Zein S, et al. Optimal antibiotics duration following surgical management of septic olecranon bursitis: a 12-year retrospective analysis. J Bone Jt Infect. 2024;9:107. PMID 38779581. PMC11110802. doi:10.5194/jbji-9-107-2024. Full text read. Retrospective, surgical patients only.' },
    { num: 6, text: 'Charret L, et al. Clinical characteristics and management of olecranon and prepatellar septic bursitis in a multicentre study. J Antimicrob Chemother. 2021. PMID 34293150. doi:10.1093/jac/dkab265. Abstract only; full text not reviewed.' },
    { num: 7, text: 'Aaron DL, Patel A, Kayiaros S, Calfee R. Four common types of bursitis: diagnosis and management. J Am Acad Orthop Surg. 2011;19(6):359-367. PMID 21628647. doi:10.5435/00124635-201106000-00006. Abstract only; full text not reviewed.' },
    { num: 8, text: 'Williams CH, Jamal Z, Sternard BT. Bursitis. StatPearls [Internet]. Treasure Island (FL): StatPearls Publishing; last update 24 July 2023. NBK513340. PMID 30020712. Full text read through a mirror copy.' },
    { num: 9, text: 'Cardone DA, Tallia AF. Joint and soft tissue injection. Am Fam Physician. 2002;66(2):283-289. PMID 12152964. https://www.aafp.org/pubs/afp/issues/2002/0715/p283.html. Read through a web-fetch extract of the page; tables not checked against the original.' },
    { num: 10, text: 'Creech-Organ JA, Szybist SE, Yurgil JL. Joint and soft tissue injections. Am Fam Physician. 2023;108(2):151-158. https://www.aafp.org/pubs/afp/issues/2023/0800/joint-soft-tissue-injections.html. Read through a web-fetch extract of the page.' },
    { num: 11, text: 'Redmond JM, Chen AW, Domb BG. Greater trochanteric pain syndrome. J Am Acad Orthop Surg. 2016;24(4):231-240. PMID 26990713. doi:10.5435/JAAOS-D-14-00406. Abstract only; full text not reviewed.' },
    { num: 12, text: 'Greenhill D, Haydel C, Rehman S. Management of the Morel-Lavallee lesion. Orthop Clin North Am. 2016;47(1):115-125. PMID 26614926. doi:10.1016/j.ocl.2015.08.012. Abstract only; full text not reviewed.' },
    { num: 13, text: 'AAPM&R. Olecranon bursitis. PM&R KnowledgeNow. https://now.aapmr.org/olecranon-bursitis/. Full page read.' },
    { num: 14, text: 'myMedKitt Joint Arthrocentesis consult: Contraindication Screen and Fluid Interpretation pages (based on Horowitz DL, Katzap E, Horowitz S, Barilla-LaBarca ML. Approach to septic arthritis. Am Fam Physician. 2011;84(6):653-660).' },
    { num: 15, text: 'myMedKitt Tricks of the Trade, Procedures: Zigzag Posterolateral Tract for Olecranon Bursa Aspiration (cites Merck Manual Professional and StatPearls Olecranon Bursa Aspiration).' },
    { num: 16, text: 'Smith DL, McAfee JH, Lucas LM, Kumar KL, Romney DM. Septic and nonseptic olecranon bursitis: utility of the surface temperature probe in the early differentiation of septic and nonseptic cases. Arch Intern Med. 1989;149(7):1581-1585. Cited through Khodaee 2017 (ref 24); original not reviewed.' },
];
export const BURSITIS_NODE_COUNT = BURSITIS_NODES.length;
