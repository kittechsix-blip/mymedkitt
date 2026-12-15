// myMedKitt: Penile Emergencies (Urology). First look -> Paraphimosis -> Phimosis and foreskin/glans infection -> Fracture and blunt trauma ->
// Amputation, lacerations and bites -> Strangulation and foreign bodies -> Vascular, device and bleeding problems -> Prostatitis and disposition
// Evidence is limited to the sources in PENILE_EMERGENCIES_CITATIONS. Abstract-only, single-case-report and retrospective-cohort sources are labeled in their citation text and in the node.
// Left out for lack of a verified source (no number or regimen printed): balanitis regimens by cause, bite antibiotic and tetanus, hair-thread tourniquet technique,
// post-circumcision bleeding steps, prosthesis infection presentation and empiric antibiotic, hyaluronidase dose for paraphimosis, pediatric block volumes, a bupivacaine mg/kg limit,
// diabetes-screening and biopsy triggers, urethral foreign body antibiotic.
// Existing consults are linked, not rebuilt: priapism, penile-zipper-release, sti-comprehensive, syphilis, necrotizing-fasciitis, urinary-retention, vkdb.
export const PENILE_EMERGENCIES_CRITICAL_ACTIONS = [
    { text: 'Check the glans first: dusky, cold or numb means a time-critical ischemic problem', nodeId: 'pen-ischemia' },
    { text: 'Reduce paraphimosis now; dorsal slit if the ladder fails', nodeId: 'pen-para-compress' },
    { text: 'A clinical penile fracture goes to urology for exploration; do not wait for imaging when the history is classic', nodeId: 'pen-fx-repair' },
    { text: 'Blood at the meatus, gross hematuria or cannot void: evaluate the urethra before any catheter', nodeId: 'pen-urethral' },
    { text: 'Amputated part: saline gauze, sterile bag, iced water, never direct on ice, and transfer for reimplantation', nodeId: 'pen-amp-part' },
    { text: 'A toxic patient with spreading redness or crepitus has necrotizing infection until excluded', nodeId: 'pen-necrotizing' },
    { text: 'Always put the foreskin back over the glans after a catheter or exam', nodeId: 'pen-para-after' },
];
export const PENILE_EMERGENCIES_NODES = [
    // ------------------------------------------------------------------ Module 1: First look
    {
        id: 'pen-start',
        type: 'question',
        module: 1,
        title: 'Penile Emergencies',
        body: `[Penile Emergencies Steps Summary](#/info/pen-summary)

**ALSO SEARCHED AS:** paraphimosis, penile fracture, ring on penis, penile strangulation, hair tourniquet, balanitis, balanoposthitis, phimosis, penile amputation, Mondor disease, penile prosthesis, bleeding after circumcision, acute prostatitis.

**FIRST 60 SECONDS:**
- Look at the glans. Dusky, cold or numb is time-critical.
- Toxic, with spreading redness, crepitus or skin change: necrotizing infection until excluded.
- Cannot void, or blood at the meatus: urethral injury until excluded.
- Bleeding that will not stop, or a detached part.
- Prolonged erection: priapism.

**PAIN CONTROL EARLY:** extreme pain may need a penile nerve block, a topical analgesic or oral narcotics before any manipulation [1]. Open the [penile block card](#/info/pen-block). Use plain solution only. Maximum dose: [local anesthetic calculator](#/calculator/pen-la-max).

**TOOLS:** [Paraphimosis ladder](#/info/pen-paraphimosis-ladder), [Dorsal slit](#/info/pen-dorsal-slit), [Ring removal](#/info/pen-ring-removal), [Fracture check](#/info/pen-fracture-check), [Infection regimens](#/info/pen-abx), [Amputated part card](#/info/pen-amputation-card), [Do NOT](#/info/pen-stop).`,
        options: [
            { label: 'Dusky, cold or numb glans', description: 'Find and relieve the cause now', next: 'pen-ischemia', urgency: 'critical' },
            { label: 'Toxic, spreading redness or crepitus', description: 'Necrotizing infection until excluded', next: 'pen-necrotizing', urgency: 'critical' },
            { label: 'Prolonged erection', description: 'Priapism', next: 'pen-priapism', urgency: 'critical' },
            { label: 'Cannot void or blood at the meatus', description: 'Urethral injury until excluded', next: 'pen-urethral', urgency: 'critical' },
            { label: 'Amputated part or active bleeding', description: 'Control bleeding, keep the part correctly', next: 'pen-amp-part', urgency: 'critical' },
            { label: 'None of these: choose the problem', description: 'Paraphimosis, foreskin, trauma, constriction, prostatitis and more', next: 'pen-picker' },
        ],
        citation: [1],
        summary: 'Check the glans, rule out necrotizing infection, urethral injury, hemorrhage and priapism, give analgesia early, then pick the problem.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'pen-la-max', label: 'Local anesthetic maximum' }],
    },
    {
        id: 'pen-picker',
        type: 'question',
        module: 1,
        title: 'Which Problem?',
        body: `Pick the closest match. Each path starts with what to do first.`,
        options: [
            { label: 'Foreskin stuck behind the glans', description: 'Paraphimosis', next: 'pen-para-recognize', urgency: 'urgent' },
            { label: 'Foreskin will not retract, or red, swollen foreskin, glans or shaft', description: 'Phimosis, balanitis, cellulitis', next: 'pen-phim-entry' },
            { label: 'Blunt injury, snap or pop, swelling or bruising', description: 'Possible penile fracture', next: 'pen-fx-entry', urgency: 'urgent' },
            { label: 'Amputation or detached part', description: 'Hemorrhage control and the part', next: 'pen-amp-part', urgency: 'critical' },
            { label: 'Laceration, degloving or penetrating wound', description: 'Wound assessment', next: 'pen-lac', urgency: 'urgent' },
            { label: 'Animal or human bite', description: 'Wound care, rabies, infection', next: 'pen-bite' },
            { label: 'Ring, thread or object around the penis or in the urethra', description: 'Strangulation, hair tourniquet, foreign body', next: 'pen-strang-entry', urgency: 'urgent' },
            { label: 'Cord-like vein, prosthesis problem, or bleeding after circumcision', description: 'Mondor disease, device, bleeding', next: 'pen-vasc-entry' },
            { label: 'Fever with perineal pain or voiding symptoms', description: 'Acute prostatitis', next: 'pen-pros-work', urgency: 'urgent' },
        ],
        summary: 'Nine problems, each with its own path.',
    },
    {
        id: 'pen-ischemia',
        type: 'question',
        module: 1,
        title: 'Dusky, Cold or Numb Glans',
        body: `**THIS IS TIME-CRITICAL.** Find the cause and relieve it now. In penile strangulation, injury ranges from mild edema to gangrene, necrosis or sepsis, depending on the timing of recognition and extrication [6].

**LOOK FOR:** a foreskin trapped behind the glans, a ring or thread around the shaft, a bending injury with swelling, a prolonged erection.

Call urology while you work.`,
        options: [
            { label: 'Foreskin trapped behind the glans', next: 'pen-para-recognize', urgency: 'critical' },
            { label: 'Ring, thread or object around the penis', next: 'pen-strang-entry', urgency: 'critical' },
            { label: 'Swelling after a bending or blunt injury', next: 'pen-fx-entry', urgency: 'critical' },
            { label: 'Prolonged erection', next: 'pen-priapism', urgency: 'critical' },
            { label: 'Cause unclear or glans not recovering', description: 'Urology now', next: 'pen-dispo-urology', urgency: 'critical' },
        ],
        citation: [6],
        summary: 'Dusky, cold or numb glans: find and relieve the cause now and call urology.',
        safetyLevel: 'critical',
    },
    {
        id: 'pen-necrotizing',
        type: 'result',
        module: 1,
        title: 'Toxic With Spreading Redness or Crepitus',
        body: `**TREAT AS NECROTIZING SOFT-TISSUE INFECTION UNTIL EXCLUDED.** Open [Necrotizing Fasciitis](#/tree/necrotizing-fasciitis) for the full pathway, including Fournier gangrene [28].

**NOW:** resuscitate, broad-spectrum antibiotics by your local protocol, and call surgery and urology for exploration.

**DISPOSITION:** emergent surgical evaluation, then admission.`,
        recommendation: 'Treat a toxic patient with spreading redness, crepitus or skin change as necrotizing infection: use the necrotizing fasciitis consult, give antibiotics per local protocol, and get surgery now.',
        confidence: 'recommended',
        citation: [28],
        summary: 'Toxic with spreading redness or crepitus: necrotizing infection until excluded; surgery now.',
        safetyLevel: 'critical',
    },
    {
        id: 'pen-priapism',
        type: 'result',
        module: 1,
        title: 'Prolonged Erection (Priapism)',
        body: `**USE THE PRIORITY CONSULT:** [Priapism](#/tree/priapism) holds aspiration, phenylephrine and the block [26]. The penile block card here uses the same technique and volumes.

**ANESTHETIC:** plain solution only. The penis is supplied by end arteries, and the lidocaine label warns to restrict epinephrine solutions there [15].

**DISPOSITION:** urology now if the erection persists.`,
        recommendation: 'Go to the priapism consult. Use plain local anesthetic for the block and involve urology.',
        confidence: 'recommended',
        citation: [15, 26],
        summary: 'Prolonged erection: priapism consult; plain anesthetic only; urology.',
        safetyLevel: 'critical',
    },
    {
        id: 'pen-urethral',
        type: 'result',
        module: 1,
        title: 'Cannot Void or Blood at the Meatus',
        body: `**EVALUATE FOR URETHRAL INJURY FIRST.** The AUA standard: perform evaluation for a concomitant urethral injury in penile fracture or penetrating trauma with blood at the urethral meatus, gross hematuria, or inability to void [4].

**NO BLIND CATHETER.** Get the urethral study first (retrograde urethrogram is the usual study). The urethral and catheter steps are in [Urinary Retention](#/tree/urinary-retention) [29].

**EAU:** if a urethral injury is suspected, manage per its urethral trauma section; flexible cystoscopy can be done during surgical exploration of a fracture to rule out urethral injury [5].

**DISPOSITION:** urology now.`,
        recommendation: 'With blood at the meatus, gross hematuria or inability to void after penile trauma, evaluate for urethral injury before any catheter and call urology.',
        confidence: 'definitive',
        citation: [4, 5, 29],
        summary: 'Blood at the meatus, hematuria or cannot void: urethral evaluation before any catheter; urology.',
        safetyLevel: 'critical',
    },
    // ------------------------------------------------------------------ Module 2: Paraphimosis
    {
        id: 'pen-para-recognize',
        type: 'info',
        module: 2,
        title: 'Paraphimosis: Recognise and Prepare',
        body: `**RECOGNISE:** the foreskin has been retracted and cannot be brought back down over the glans [3]. It becomes trapped behind the coronal sulcus [20]. The EAU calls it a medical emergency requiring urgent treatment [3]. It often follows a catheter or exam when the foreskin is left retracted [3].

**CHECK THE GLANS.** A dusky, cold or numb glans, or ulceration, means call urology now and move down the ladder without delay.

**ANALGESIA FIRST:** the [penile block card](#/info/pen-block). In infants and children a topical anesthetic such as 2% lidocaine gel or EMLA, applied for several minutes to an hour before manipulation, is effective [1].

**LADDER, IN ORDER:** compress and reduce, then edema adjuncts (sugar, hyaluronidase, puncture), then aspiration, then dorsal slit [1]. One-page version: [Paraphimosis ladder](#/info/pen-paraphimosis-ladder).`,
        images: [
            {
                src: 'images/penile-emergencies/Paraphimosis.jpg',
                alt: 'Clinical photograph of paraphimosis: the foreskin is retracted behind a swollen, red glans and forms a constricting ring, marked by a blue arrow',
                caption: 'Paraphimosis of four days duration in a 45-year-old diabetic patient; the arrow marks the constricting ring. Photo: Drvgaikwad, CC BY 3.0, via Wikimedia Commons (resized).',
            },
        ],
        citation: [1, 3, 20],
        next: 'pen-para-compress',
        summary: 'Retracted foreskin trapped behind the glans is an emergency; analgesia first, then the ladder.',
        safetyLevel: 'critical',
    },
    {
        id: 'pen-para-compress',
        type: 'question',
        module: 2,
        title: 'Rung 1: Compress, Then Reduce',
        body: `**COMPRESS TO REMOVE EDEMA [1]:**
- Wrap the penis in plastic with ice packs applied intermittently until the swelling subsides.
- Then wrap a compressive elastic dressing circumferentially from the glans to the base. Leave it in place five to seven minutes and check the penis periodically.
- Or circle a gloved hand around the distal penis and apply circumferential pressure to disperse the edema.

**THEN REDUCE:** bring the foreskin forward over the glans.

Is it reduced?`,
        options: [
            { label: 'Reduced', description: 'Foreskin back over the glans', next: 'pen-para-after' },
            { label: 'Not reduced', description: 'Go to rung 2', next: 'pen-para-adjunct' },
        ],
        citation: [1],
        summary: 'Compression wrap five to seven minutes or manual circumferential pressure, then reduce.',
        safetyLevel: 'critical',
    },
    {
        id: 'pen-para-adjunct',
        type: 'question',
        module: 2,
        title: 'Rung 2: Edema Adjuncts',
        body: `Choe's review describes these options and does not compare them [1]. Choose by what you have and what you can do:

- **Granulated sugar** spread generously on the edematous foreskin and glans (osmotic).
- **Hyaluronidase** injected into the edematous foreskin is effective in resolving edema and letting the foreskin reduce [1]. Dose and technique: ask pharmacy.
- **Puncture:** a hypodermic needle used to puncture the edematous foreskin directly.

Try to reduce again after the edema falls.`,
        options: [
            { label: 'Reduced', next: 'pen-para-after' },
            { label: 'Not reduced', description: 'Go to rung 3', next: 'pen-para-aspirate' },
        ],
        citation: [1],
        summary: 'Sugar, hyaluronidase or puncture to cut edema, then reduce again.',
        safetyLevel: 'critical',
    },
    {
        id: 'pen-para-aspirate',
        type: 'question',
        module: 2,
        title: 'Rung 3: Blood Aspiration',
        body: `**TECHNIQUE [1]:** tie off the base of the penis temporarily with a rubber tourniquet. Insert an **18-gauge needle** into the penis and aspirate corporal blood to reduce the swelling.

The source says these techniques should be done only by a physician experienced in them [1]. Remove the tourniquet when done. If you have not done this, call urology.

Try to reduce again.`,
        options: [
            { label: 'Reduced', next: 'pen-para-after' },
            { label: 'Not reduced', description: 'Go to rung 4, dorsal slit', next: 'pen-para-slit', urgency: 'urgent' },
        ],
        citation: [1],
        summary: 'Rubber tourniquet at the base, 18-gauge needle, aspirate corporal blood; experienced operator.',
        safetyLevel: 'critical',
    },
    {
        id: 'pen-para-slit',
        type: 'info',
        module: 2,
        title: 'Rung 4: Dorsal Slit',
        body: `**LOCAL ANESTHETIC FIRST**, by an experienced physician [1]. Steps from Choe [1]:
1. Apply two straight hemostats to crush the foreskin at the 12 o'clock position, perpendicular to the corona.
2. After two minutes, sharply incise the foreskin between the hemostats, releasing the constricting band.
3. Approximate the incisions with 4-0 absorbable suture.

Kit and steps on one page: [Dorsal slit](#/info/pen-dorsal-slit). If you do not do this procedure, call urology now.`,
        citation: [1],
        next: 'pen-para-after',
        summary: 'Crush at 12 o\'clock for two minutes, incise between the hemostats, close with 4-0 absorbable suture.',
        safetyLevel: 'critical',
    },
    {
        id: 'pen-para-after',
        type: 'result',
        module: 2,
        title: 'After Reduction or Slit',
        body: `**CHECK:** the foreskin is over the glans and the glans color is normal.

**URGENT UROLOGY CONSULTATION** for prompt evaluation and treatment is advised whenever paraphimosis is suspected [1]. Circumcision, a definitive therapy, should be done later to prevent recurrence, whatever the method of reduction [1].

**EVERY CATHETER:** reduce the foreskin back down over the glans afterwards to prevent paraphimosis [3].

**DISPOSITION:** discharge with urology follow-up if reduced and the glans is healthy. Urology now if the glans looks ischemic, or it did not reduce. Return for pain, color change or inability to void.`,
        recommendation: 'After reduction, confirm the foreskin is forward, arrange urology follow-up for later circumcision, and always replace the foreskin after any catheter.',
        confidence: 'recommended',
        citation: [1, 3],
        summary: 'Foreskin forward, glans healthy, urology follow-up for circumcision; always replace it after a catheter.',
        safetyLevel: 'critical',
    },
    // ------------------------------------------------------------------ Module 3: Phimosis and foreskin/glans infection
    {
        id: 'pen-phim-entry',
        type: 'question',
        module: 3,
        title: 'Foreskin or Glans Problem',
        body: `**NEVER FORCE A NARROW FORESKIN BACK.** Forced retraction may cause scar formation and secondary pathological phimosis [3].

**PHYSIOLOGIC OR PATHOLOGIC:** physiologic phimosis and adhesions need no treatment unless there are accompanying urogenital abnormalities. Physiologic phimosis is most likely to resolve over time; pathologic may not [3]. Physiologic phimosis usually resolves by age 16; pathologic phimosis may need circumcision [20].`,
        images: [
            {
                src: 'images/penile-emergencies/PhimosisGrades.jpg',
                alt: 'Line drawing of five penises labeled Grade 0, Grade 1, Grade 2, Grade 3 and Grades 4 and 5, showing progressively tighter foreskin covering more of the glans',
                caption: 'Kikiros classification of phimosis severity. Figure: George M, Gibson J, Khan A, Modgil V, Pearce I, Stasinou T, CC BY 4.0, via Wikimedia Commons (resized).',
            },
        ],
        options: [
            { label: 'Cannot retract, passing urine', description: 'Phimosis, topical steroid', next: 'pen-phim-steroid' },
            { label: 'Cannot retract and cannot void, or foreskin ballooning', next: 'pen-phim-urgent', urgency: 'urgent' },
            { label: 'Red, swollen or discharging foreskin or glans', description: 'Balanitis, balanoposthitis', next: 'pen-bal-cause' },
            { label: 'Red, swollen shaft or skin', description: 'Cellulitis', next: 'pen-cellulitis', urgency: 'urgent' },
            { label: 'White, scarred, ulcerated or non-healing patch', next: 'pen-lesion' },
        ],
        citation: [3, 20],
        summary: 'Never force retraction; physiologic phimosis needs no treatment; urgent if obstructed; then by finding.',
    },
    {
        id: 'pen-phim-urgent',
        type: 'result',
        module: 3,
        title: 'Phimosis With Obstruction',
        body: `**THIS IS A RETENTION PROBLEM.** Do not force the foreskin [3]. Use [Urinary Retention](#/tree/urinary-retention) for the catheter and suprapubic routes [29].

**URGENT UROLOGY:** the dorsal slit and the suprapubic route are what you and urology will weigh.

**DISPOSITION:** urology now.`,
        recommendation: 'Phimosis with inability to void is retention: do not force the foreskin, use the retention consult and call urology.',
        confidence: 'consider',
        citation: [3, 29],
        summary: 'Cannot void through a tight foreskin: do not force; retention consult; urology.',
        safetyLevel: 'warning',
    },
    {
        id: 'pen-phim-steroid',
        type: 'result',
        module: 3,
        title: 'Phimosis: Topical Steroid',
        body: `**FOR PRIMARY PATHOLOGICAL PHIMOSIS, THE EAU REGIMEN [3]:** a topical corticoid 0.05 to 0.1%, twice a day for four to eight weeks, success rate above 80%. Apply directly onto the narrow ring under gentle retraction. After the course, continue daily retraction to prevent recurrence.

**TRIAL EVIDENCE IS WEAKER (Cochrane 2024, boys) [2]:** complete resolution at four to eight weeks RR 2.73 (95% CI 1.79 to 4.16), 10 trials, 834 boys, **low-certainty**. With 252 resolutions per 1000 in controls, that is 436 more per 1000 (95% CI 199 more to 796 more). Few or no adverse effects; effect on retractability scores uncertain.

The EAU figure and the Cochrane figure are different measures. Read the Cochrane figure as the conservative one.

**AGENTS IN THE TRIALS [2]:** clobetasol 0.05% once daily; betamethasone 0.1% twice daily; beclomethasone 0.05% twice daily for 6 weeks; betamethasone 0.05% for 4 weeks. No single regimen is named as standard.

The regimen and success figures come from pediatric trials and guidance. Confirm the product with pharmacy.

**DISPOSITION:** discharge with primary care or urology follow-up. Return if he cannot pass urine.`,
        recommendation: 'For a boy with pathological phimosis who is passing urine, a topical corticoid 0.05 to 0.1% twice daily for four to eight weeks is the EAU regimen; the Cochrane evidence is low-certainty.',
        confidence: 'consider',
        citation: [2, 3],
        summary: 'EAU: topical corticoid 0.05 to 0.1% twice daily for 4 to 8 weeks; Cochrane RR 2.73, low-certainty.',
    },
    {
        id: 'pen-bal-cause',
        type: 'question',
        module: 3,
        title: 'Balanitis and Balanoposthitis',
        body: `**DEFINITION:** erythema and swelling of the glans (balanitis) and/or foreskin (posthitis), with discharge of pus. Do not confuse it with focal irritation from retained droplets of urine [3].

**BASHH 2026 (abstract) [21]:** causes include candidal, bacterial and STI infection, and common inflammatory dermatoses (lichen sclerosus, psoriasis, eczema, Zoon balanitis), plus premalignant and malignant conditions. It aims to reduce unnecessary empirical antimicrobials and to find patients who need dermatology, urology or penile cancer specialist input earlier.

**ALSO:** check a glucose (a first presentation of diabetes, or an SGLT2 inhibitor).`,
        images: [
            {
                src: 'images/penile-emergencies/Severe_balanoposthitis.jpg',
                alt: 'Clinical photograph of an uncircumcised glans with foreskin retracted, showing redness of the glans and coronal sulcus',
                caption: 'Balanoposthitis with redness of the glans and coronal sulcus. Photo: MFN24, CC0 1.0, via Wikimedia Commons (resized).',
            },
        ],
        options: [
            { label: 'Looks infective, or unclear', next: 'pen-bal-treat' },
            { label: 'Urethral discharge, ulcer or sexual exposure', description: 'STI-related', next: 'pen-bal-sti' },
            { label: 'Looks like a skin disease, or a lesion that is not healing', next: 'pen-lesion' },
        ],
        citation: [3, 21],
        summary: 'Balanoposthitis is infective or inflammatory; check glucose; avoid reflex antimicrobials.',
    },
    {
        id: 'pen-bal-treat',
        type: 'result',
        module: 3,
        title: 'Foreskin, Glans or Shaft Infection: Treatment',
        body: `**CHOOSE BY CAUSE** (candidal, anaerobic or aerobic including group A streptococcal balanoposthitis, or shaft cellulitis) using your local antibiogram and pharmacy. BASHH advises against unnecessary empirical antimicrobials [21].

**DO:** check a glucose, swab if discharge or pus, and review the [infection regimen picker](#/info/pen-abx).

**DISPOSITION:** discharge with follow-up in a few days. Return for spreading redness, fever, or if he cannot void. Persistent or recurrent: dermatology or urology.`,
        recommendation: 'Choose the antimicrobial by cause and local antibiogram. Check glucose and arrange follow-up.',
        confidence: 'consider',
        citation: [21],
        summary: 'Choose by cause with local antibiogram; check glucose; follow-up.',
    },
    {
        id: 'pen-bal-sti',
        type: 'result',
        module: 3,
        title: 'Possible STI',
        body: `**USE [STI Comprehensive](#/tree/sti-comprehensive)** for urethritis, discharge, genital ulcers, herpes, chancroid and epididymitis regimens. A painless ulcer or chancre: [Syphilis](#/tree/syphilis) [27].

**DISPOSITION:** per the STI consult; partner treatment and testing are there.`,
        recommendation: 'Treat a suspected STI with the STI consult regimens.',
        confidence: 'recommended',
        citation: [27],
        summary: 'Suspected STI: STI Comprehensive and Syphilis consults.',
    },
    {
        id: 'pen-cellulitis',
        type: 'question',
        module: 3,
        title: 'Shaft Redness and Swelling',
        body: `**FIRST DECIDE: IS THIS NECROTIZING?** Toxic appearance, rapidly spreading redness, crepitus or skin change means necrotizing infection until excluded [28].

Otherwise it is cellulitis of the shaft or skin.`,
        options: [
            { label: 'Toxic, rapidly spreading, crepitus or skin change', next: 'pen-necrotizing', urgency: 'critical' },
            { label: 'Localized and well', description: 'Cellulitis', next: 'pen-bal-treat' },
        ],
        citation: [28],
        summary: 'Toxic or crepitus: necrotizing pathway; otherwise cellulitis.',
        safetyLevel: 'warning',
    },
    {
        id: 'pen-lesion',
        type: 'result',
        module: 3,
        title: 'White, Scarred or Non-Healing Lesion',
        body: `**DO NOT KEEP TREATING EMPIRICALLY.** Lichen sclerosus and premalignant or malignant lesions are named in the BASHH 2026 abstract, which promotes earlier dermatology, urology or penile cancer specialist input and clarifies indications for biopsy [21].

**REFER** a lesion that persists, scars, whitens or ulcerates for biopsy and specialist review.

**DISPOSITION:** urgent outpatient referral.`,
        recommendation: 'Refer a persistent, scarred, white or ulcerated lesion for specialist review and biopsy instead of repeated empirical treatment.',
        confidence: 'consider',
        citation: [21],
        summary: 'Persistent or scarring lesion: refer for biopsy and specialist input.',
    },
    // ------------------------------------------------------------------ Module 4: Fracture and blunt trauma
    {
        id: 'pen-fx-entry',
        type: 'question',
        module: 4,
        title: 'Penile Fracture: History and Findings',
        body: `**SUSPECT FRACTURE** with penile ecchymosis, swelling, a cracking or snapping sound during intercourse or manipulation, and immediate detumescence (AUA standard) [4]. The history is usually: forceful bending of the erect penis, an audible pop or snap, rapid detumescence, ecchymosis [4].

**DO NOT WAIT FOR IMAGING WHEN CLASSIC.** The diagnosis is usually confirmed clinically [4]. Rupture of the tunica albuginea is the lesion [5]. [Fracture and mimics page](#/info/pen-fracture-check).`,
        images: [
            {
                src: 'images/penile-emergencies/Penile_fracture_resembling_an_eggplant.jpg',
                alt: 'Clinical photograph of a markedly swollen, purple penis resembling an eggplant, in a man with penile fracture',
                caption: 'Penile fracture: markedly swollen, purple, painful penis resembling an eggplant (28-year-old man). Photo: Yan C et al., Int Braz J Urol 2019;45(1):183-186, CC BY 4.0, via Wikimedia Commons.',
            },
        ],
        options: [
            { label: 'Classic history and findings', description: 'Fracture until proven otherwise', next: 'pen-fx-urethra', urgency: 'critical' },
            { label: 'Equivocal, or swelling after another injury', next: 'pen-fx-equivocal' },
        ],
        citation: [4, 5],
        summary: 'Snap or pop, immediate detumescence, swelling and bruising: clinical diagnosis; do not wait for imaging.',
        safetyLevel: 'critical',
    },
    {
        id: 'pen-fx-equivocal',
        type: 'question',
        module: 4,
        title: 'Equivocal: Imaging and Mimics',
        body: `**IMAGE ONLY WHEN EQUIVOCAL.** The AUA says clinicians may perform ultrasound in equivocal cases (expert opinion); ultrasound or MRI may clarify [4]. The EAU states MRI is superior to ultrasound for diagnosing fracture [5].

**ROLLING SIGN:** a firm, immobile hematoma that is palpable as the penile skin is rolled over it [38]. If Buck's fascia is intact, the clot over the fracture site may be felt as a discrete swelling over which the skin can be rolled [37].

**MIMICS:** rupture of the dorsal artery and veins is the most common mimic, and it is usually indistinguishable from corporal rupture except by cavernosography [38]. A presumed fracture without rapid detumescence, or without the classic snap sound, is more likely to have a negative exploration [38]. If you cannot tell, urology decides.`,
        options: [
            { label: 'Imaging or exam supports fracture', next: 'pen-fx-urethra', urgency: 'critical' },
            { label: 'Imaging excludes fracture and the injury is minor', next: 'pen-dispo-discharge' },
            { label: 'Cannot tell', description: 'Urology decides', next: 'pen-dispo-urology', urgency: 'urgent' },
        ],
        citation: [4, 5, 37, 38],
        summary: 'Ultrasound or MRI only if equivocal; rolling sign; dorsal vessel mimic; if unsure, urology.',
    },
    {
        id: 'pen-fx-urethra',
        type: 'question',
        module: 4,
        title: 'Urethral Injury Check',
        body: `**BLOOD AT THE MEATUS, GROSS HEMATURIA OR INABILITY TO VOID?** The AUA says evaluate for concomitant urethral injury when present [4].

The EAU reports a urethral injury in approximately 15% of fractures (range 1 to 38% by cause), and lesions of the corpus spongiosum or urethra in 10 to 22% [5].`,
        options: [
            { label: 'Yes, any of these', description: 'Urethral evaluation before a catheter', next: 'pen-urethral', urgency: 'critical' },
            { label: 'No', next: 'pen-fx-repair' },
        ],
        citation: [4, 5],
        summary: 'Blood at the meatus, hematuria or cannot void: urethral evaluation; EAU reports urethral injury in about 15%.',
        safetyLevel: 'critical',
    },
    {
        id: 'pen-fx-repair',
        type: 'result',
        module: 4,
        title: 'Penile Fracture: Urology for Exploration',
        body: `**PROMPT SURGICAL EXPLORATION AND REPAIR** for acute signs and symptoms of penile fracture (AUA standard, Grade B). It is associated with a lower risk of erectile dysfunction and penile curvature [4].

**TIMING:** the EAU concluded, from a systematic review, that immediate repair should be done within 24 hours of presentation. A delayed presentation should not prevent exploration [5].

**NOT CONSERVATIVE CARE.** Call urology now. Document the history, time of injury and exam, and get consent for surgery with urology.

**DISPOSITION:** urology now. Do not send a classic fracture home for outpatient follow-up.`,
        recommendation: 'Penile fracture: urology for prompt surgical exploration and repair, within 24 hours of presentation per the EAU; late presentation still warrants exploration.',
        confidence: 'definitive',
        citation: [4, 5],
        summary: 'Prompt exploration and repair; EAU within 24 hours; late presentation still explored; no conservative care.',
        safetyLevel: 'critical',
    },
    // ------------------------------------------------------------------ Module 5: Amputation, lacerations and bites
    {
        id: 'pen-amp-part',
        type: 'result',
        module: 5,
        title: 'Amputation or Active Hemorrhage',
        body: `**STOP THE BLEEDING:** a pressure dressing or tourniquet around the penile stump prevents excessive blood loss [5]. Resuscitate as needed.

**THE PART:** wash with sterile saline, wrap in saline-soaked gauze, place in a sterile bag and immerse in iced water. **Never in direct contact with ice** [5]. Full card: [Amputated part](#/info/pen-amputation-card).

**REIMPLANTATION:** should be considered for all patients and done within 24 hours of amputation [5]. The AUA standard is prompt replantation [4]. Call urology and the replantation center now and transfer.

**SELF-INFLICTED:** psychiatric evaluation after stabilisation.

**DISPOSITION:** emergent transfer to a center that replants.`,
        recommendation: 'Control hemorrhage, keep the part saline-wrapped in a bag in iced water without direct ice contact, and transfer for reimplantation within 24 hours of amputation.',
        confidence: 'definitive',
        citation: [4, 5],
        summary: 'Pressure or tourniquet at the stump; part in saline gauze, bag, iced water; replant within 24 hours.',
        safetyLevel: 'critical',
    },
    {
        id: 'pen-lac',
        type: 'result',
        module: 5,
        title: 'Laceration, Degloving or Penetrating Wound',
        body: `**LOOK DEEP:** blood at the meatus, gross hematuria or inability to void after penile trauma needs urethral evaluation [4], see [urethral injury](#/node/pen-urethral). Involvement of the tunica, urethra or a degloving injury is a urology problem.

**PENETRATING INJURY:** consider peri- and postoperative antibiotics according to local guidelines [5].

**SUPERFICIAL ONLY:** wound care and repair by your usual technique.

**DISPOSITION:** urology for deep, urethral, degloved or penetrating wounds; discharge with wound follow-up if truly superficial.`,
        recommendation: 'Evaluate for deep and urethral injury; penetrating wounds get antibiotics per local guideline; urology for anything deep.',
        confidence: 'consider',
        citation: [4, 5],
        summary: 'Check for urethral and deep injury; penetrating wounds: antibiotics per local guideline; urology if deep.',
        safetyLevel: 'warning',
    },
    {
        id: 'pen-bite',
        type: 'result',
        module: 5,
        title: 'Animal or Human Bite',
        body: `**WOUND:** local wound management depends on the extent of tissue destruction [5]. Examine, clean and irrigate with warm water or normal saline solution [32].

**ANIMAL BITE, ANTIBIOTIC:** routine prophylaxis for dog and cat bites is controversial. Patients at increased risk of infection should receive antibiotic prophylaxis; genitalia is a listed high-risk bite location, as are puncture wounds and cat bites that penetrate the skin. For bites that have not broken the skin or drawn blood, prophylaxis is not warranted [32]. Where used it should cover the common pathogens in animal bites, including Staphylococcus, Pasteurella, Streptococcus, Capnocytophaga, Moraxella, Corynebacterium, Neisseria and anaerobes [32].
- **Adult first line:** amoxicillin-clavulanate 875 mg/125 mg every 12 hours [32]. Alternative: clindamycin 300 mg three times per day plus ciprofloxacin 500 mg twice per day [32].
- **Child first line:** amoxicillin/clavulanate 45 mg per kg per day divided every 12 hours. Alternative: clindamycin 10 to 25 mg per kg per day divided every six to eight hours, plus trimethoprim/sulfamethoxazole 8 to 10 mg per kg per day of the trimethoprim component divided every 12 hours [32].
- Local resistance patterns also apply [5].

**HUMAN BITE, ANTIBIOTIC:** in a systematic review summarized by AFP, prophylactic antibiotics gave a significant reduction in infections after human bites but not after cat or dog bites [33]. Agree the agent and dose with pharmacy or your local protocol.

**RABIES:** assess the need for rabies postexposure prophylaxis in each animal bite [32]. Bites that do not break the skin generally do not require it [32]. Unknown or escaped animal: prophylaxis may be indicated; consult a public health official for rabies risk assessment [32]. Where it is given: human rabies immune globulin 20 IU per kg around and into the wound, any remaining volume intramuscularly at a site distant from the vaccine, plus 1.0 mL of vaccine as a vaccine series, schedule per public health, intramuscularly in the deltoid (adults and older children) or outer thigh (younger children) [32].

**TETANUS:** assess the need for tetanus vaccination in each animal bite [32]. Three or more prior doses: vaccine only if more than 10 years since the last dose for a clean minor wound, or five years or longer for any other wound. Unknown or fewer than three doses: vaccine yes; immune globulin yes for wounds other than clean minor [32]. A bite is not a clean minor wound (the table lists wounds contaminated with saliva, puncture wounds, tearing and avulsions under all other wounds): use the five-year rule, and give immune globulin if fewer than three doses or unknown [32].

**HUMAN BITE:** hepatitis B vaccine or immunoglobulin and/or HIV post-exposure prophylaxis should be offered [5].

**DISPOSITION:** urology if tissue loss or a deep wound; otherwise wound follow-up.`,
        recommendation: 'Clean and irrigate; give amoxicillin-clavulanate prophylaxis for a high-risk animal bite such as the genitalia; assess rabies and tetanus; consider prophylaxis after a human bite and offer hepatitis B and HIV prophylaxis.',
        confidence: 'consider',
        citation: [5, 32, 33],
        summary: 'Irrigate; amoxicillin-clavulanate prophylaxis for genital animal bites; rabies and tetanus review; hepatitis B and HIV offer after human bites.',
    },
    // ------------------------------------------------------------------ Module 6: Strangulation and foreign bodies
    {
        id: 'pen-strang-entry',
        type: 'question',
        module: 6,
        title: 'Ring, Thread or Foreign Body',
        body: `**METAL RINGS** were 36% of the strangulation agents in one review of 100, and 50% of incidents were attributed to sexual activity [6].

**ZIPPER:** use [Zipper Entrapment](#/tree/penile-zipper-release) [30].`,
        options: [
            { label: 'Ring or rigid object around the penis', next: 'pen-strang-grade', urgency: 'urgent' },
            { label: 'Hair or thread tourniquet', description: 'Infant or circumcised boy', next: 'pen-hair', urgency: 'urgent' },
            { label: 'Object inside the urethra', next: 'pen-fb' },
        ],
        citation: [6, 30],
        summary: 'Rings, threads and urethral objects; zipper has its own consult.',
    },
    {
        id: 'pen-strang-grade',
        type: 'question',
        module: 6,
        title: 'Strangulation: Grade It',
        body: `**BHAT GRADES [6][8]:**
- **Grade I:** edema of the distal penis. No evidence of skin ulceration or urethral injury.
- **Grade II:** injury to skin and constriction of corpus spongiosum, but no evidence of urethral injury. Distal penile edema with decreased penile sensation.
- **Grade III:** injury to skin and urethra, but no urethral fistula. Loss of distal penile sensation.
- **Grade IV:** complete division of corpus spongiosum leading to urethral fistula and constriction of corpus cavernosum with loss of distal penile sensation.
- **Grade V:** gangrene, necrosis, or complete amputation of the distal penis.

Silberstein grouped these as low grade (I to III) and high grade (IV and V), the latter likely requiring surgical intervention [7].`,
        options: [
            { label: 'Low grade (I to III)', next: 'pen-strang-ladder' },
            { label: 'High grade (IV or V)', description: 'Urology now', next: 'pen-dispo-urology', urgency: 'critical' },
        ],
        citation: [6, 7, 8],
        summary: 'Bhat grades I to V; high grade (IV to V) likely needs surgery.',
        safetyLevel: 'warning',
    },
    {
        id: 'pen-strang-ladder',
        type: 'question',
        module: 6,
        title: 'Ring Removal Ladder',
        body: `Analgesia or a [penile block](#/info/pen-block) first. Full page: [Ring removal](#/info/pen-ring-removal).

**1. DECOMPRESS:** insert an 18-gauge needle into the glans and aspirate corporal blood [7][8]. In one report about 10 mL drained and allowed the distal ring to come off [8] (single case report).

**2. STRING METHOD WITH ASPIRATION:** pass thread between the dorsal penile surface and the ring with mosquito forceps, secure the proximal end, wrap the distal thread circumferentially around the edematous penis to compress it, keep draining through the needle, then unwind the proximal thread gradually so the ring advances distally and comes off [7]. This is a **single case report** (rigid metal ring, low grade). In another report the silk-thread string method **failed** with four stainless steel rings [8].

**3. CUT:** ring cutter, bolt cutter, angle grinder and scissors have been used [6]. Ring cutters were ineffective on hard stainless steel [8]. Shield the skin and keep the metal cool while cutting.

**4. STILL STUCK:** the multi-ring case needed general anesthesia, corporal aspiration, temporary base compression and partial cutting of a ring [8].`,
        options: [
            { label: 'Removed', next: 'pen-strang-after' },
            { label: 'Not removed', description: 'Urology and the operating room', next: 'pen-dispo-urology', urgency: 'critical' },
        ],
        citation: [6, 7, 8],
        summary: 'Aspirate the glans, string method (one success, one failure reported), cutting tools, then urology.',
        safetyLevel: 'warning',
    },
    {
        id: 'pen-strang-after',
        type: 'result',
        module: 6,
        title: 'After Removal',
        body: `**CHECK:** skin for ulceration, sensation of the distal penis, and the urethra. If he cannot void or there is blood at the meatus, go to [urethral injury](#/node/pen-urethral).

**FOLLOW-UP MATTERS.** The review of post-extrication follow-up lists sequelae including circumcision, partial penectomy, urethroplasty and skin graft [6].

**DISPOSITION:** urology follow-up. Agree disposition with urology for grade II or higher, or reduced sensation.`,
        recommendation: 'After ring removal, check skin, sensation and the urethra, and arrange urology follow-up.',
        confidence: 'recommended',
        citation: [6],
        summary: 'After removal check skin, sensation and urethra; urology follow-up.',
    },
    {
        id: 'pen-hair',
        type: 'result',
        module: 6,
        title: 'Hair or Thread Tourniquet',
        body: `**CASE REPORT WITH LITERATURE REVIEW [34].** Infants may only be irritable, cry a lot or grab at the genitalia. Delay can lead to urethral injury and penile necrosis; complications range from penile edema to penile amputation [34]. An emergency medicine review notes that several techniques exist for removing hair tourniquets (abstract only) [25].

**LOOK:** good light and a hand-held magnifying glass or loupes. Probe the lateral aspects of the penis, particularly at any depression (hour-glass deformity) or sharp demarcation [34].

**MECHANICAL REMOVAL:** a blunt narrow metal probe isolates hair strands. Once the hair is retracted away from tissue, cut the strands with scissors. Several strands may be involved [34]. Urgent referral for examination under anesthesia is warranted if mechanical removal is not easy [34].

**DEPILATORY CREAM (calcium thioglycolate):** apply to the affected area and wash off gently after several minutes [34]. Do not use on mucosal surfaces, and it will not treat strangulation by thread or fabric [34]. It is a well-tolerated first step, but seek urgent urologic consultation if all hair strands are not clearly removed [34].

**THEN:**
- Check that the skin is intact and, in boys, that there is no urethral fistula, and that the glans color returns.
- Ask about safeguarding only if the pattern of injuries fits.

**DISPOSITION:** urology if the thread cannot be found or skin or urethra is cut through; otherwise discharge with follow-up.`,
        recommendation: 'Find and remove the hair or thread under magnification, check skin and urethra, and call urology if it cannot be removed or tissue is divided.',
        confidence: 'consider',
        citation: [25, 34],
        summary: 'Magnification, probe and cut strands or use depilatory cream on hair only; urology if not easily removed.',
        safetyLevel: 'warning',
    },
    {
        id: 'pen-fb',
        type: 'result',
        module: 6,
        title: 'Urethral Foreign Body',
        body: `**IMAGE IT:** ultrasound and a plain film (KUB) confirmed a 9 cm rod in one case report [22].

**NO BLIND EXTRACTION.** Early cystoscopic removal is supported by the literature, to reduce infection, stricture and tissue damage [22]. This rests on a **single case report** plus its discussion.

**ANTIBIOTIC:** per your local protocol and urology advice.

**PSYCHIATRIC EVALUATION:** the case report calls psychiatric follow-up crucial for treating the behavior and preventing recurrence [22]. Offer it where relevant.

**DISPOSITION:** urology.`,
        recommendation: 'Image, do not extract blindly, and refer to urology for early cystoscopic removal; offer psychiatric evaluation where relevant.',
        confidence: 'consider',
        citation: [22],
        summary: 'Image, no blind extraction, urology for cystoscopic removal (single case report); psychiatric offer.',
        safetyLevel: 'warning',
    },
    // ------------------------------------------------------------------ Module 7: Vascular, device and bleeding problems
    {
        id: 'pen-vasc-entry',
        type: 'question',
        module: 7,
        title: 'Vein, Device or Bleeding',
        body: `**PRIAPISM** is a separate emergency: [Priapism](#/tree/priapism) [26].`,
        options: [
            { label: 'Tender cord-like vein on the dorsal penis', description: 'Mondor disease', next: 'pen-mondor' },
            { label: 'Penile prosthesis problem', next: 'pen-prosth' },
            { label: 'Bleeding after circumcision, or a frenulum tear', next: 'pen-circ-bleed' },
            { label: 'Prolonged erection', next: 'pen-priapism', urgency: 'critical' },
        ],
        citation: [26],
        summary: 'Mondor disease, prosthesis, bleeding; priapism has its own consult.',
    },
    {
        id: 'pen-mondor',
        type: 'result',
        module: 7,
        title: 'Mondor Disease (Dorsal Vein Thrombosis)',
        body: `**WHAT IT IS:** rare, benign, usually self-limiting thrombosis of the superficial dorsal penile vein [12].

**CONFIRM WITH DUPLEX:** absence of color flow and non-compressibility of the dorsal penile vein [12][13].

**MANAGEMENT (scoping review, 5 studies) [11]:** most cases resolve spontaneously within 4 to 8 weeks without sequelae. Conservative care (sexual abstinence, NSAIDs, topical heparinoids) was effective in most. Anticoagulation is controversial: consider it only with proven thrombophilia or recurrent disease. Surgery was rarely needed. No chronic erectile dysfunction.

**DISPOSITION:** discharge with outpatient urology follow-up.`,
        recommendation: 'Confirm with duplex, treat conservatively, expect resolution in 4 to 8 weeks, and reserve anticoagulation for thrombophilia or recurrence.',
        confidence: 'consider',
        citation: [11, 12, 13],
        summary: 'Duplex: no flow, non-compressible vein; conservative care; resolves in 4 to 8 weeks.',
    },
    {
        id: 'pen-prosth',
        type: 'result',
        module: 7,
        title: 'Penile Prosthesis Problem',
        body: `**CALL UROLOGY (THE IMPLANTING SERVICE).** Do not needle or aspirate near a prosthesis yourself.

**INFECTION:** the EAU states prosthetic infection requires removal of the prosthesis and antibiotic administration. Removal with immediate salvage and replacement using a wash-out protocol succeeded in more than 80% of cases in published series [14]. In spinal cord injury, up to 16% in series had prosthesis infection [14].

**ALSO:** erosion and a stuck inflated device are urology problems.

**DISPOSITION:** urology now.`,
        recommendation: 'Prosthesis infection, erosion or a stuck device needs the implanting urology service; do not needle the area.',
        confidence: 'consider',
        citation: [14],
        summary: 'Prosthesis problems go to urology; infection needs explant or salvage; do not needle the area.',
        safetyLevel: 'warning',
    },
    {
        id: 'pen-circ-bleed',
        type: 'result',
        module: 7,
        title: 'Bleeding After Circumcision or Frenulum Tear',
        body: `**STEPS:** control bleeding with direct pressure and look for the bleeding point.

**HOW COMMON:** hematoma and minor bleeding after circumcision vary from 1 to 5% in one retrospective adult cohort [23]. That cohort treated bleeding disorders and anticoagulant use as relative contraindications.

**NEONATE:** infants who are vitamin K deficient may have prolonged bleeding. Bleeding after circumcision commonly occurs in the first week of life but can occur up to eight weeks [35]. [VKDB](#/tree/vkdb) [31]. Check what the baby received.

**BLEEDING DISORDER:** bleeding dyscrasias such as hemophilia are a contraindication to circumcision [35]. Early factor VIII and IX testing should be considered in unexplained post-procedural or post-circumcision bleeding, even when family history or routine screening is inconclusive [36].

**ADULT:** ask about anticoagulants and bleeding disorders.

**DISPOSITION:** urology or the surgeon who did the circumcision if bleeding persists after pressure.`,
        recommendation: 'Control with direct pressure, look for a bleeding disorder (consider early factor VIII and IX testing) or anticoagulant, use the VKDB consult in a neonate, and call urology if bleeding persists.',
        confidence: 'consider',
        citation: [23, 31, 35, 36],
        summary: 'Direct pressure; vitamin K deficiency and hemophilia (early factor VIII and IX testing); urology if persistent.',
    },
    // ------------------------------------------------------------------ Module 8: Prostatitis and disposition
    {
        id: 'pen-pros-work',
        type: 'question',
        module: 8,
        title: 'Acute Bacterial Prostatitis: Work-up',
        body: `**SUSPECT** with acute irritative (dysuria, frequency, urgency) or obstructive (hesitancy, incomplete voiding, straining, weak stream) voiding symptoms, with suprapubic, rectal or perineal pain. Fever, chills, nausea, emesis and malaise commonly occur: check for sepsis [9].

**EXAM:** abdomen for a distended bladder and costovertebral angle tenderness, genitalia, and a digital rectal exam. Do the rectal exam gently, because vigorous prostatic massage can induce bacteremia and sepsis. The prostate is often tender, enlarged or boggy [9].

**NO PROSTATIC MASSAGE** (Evidence C) [9].

**WORK-UP:**
- Midstream urine culture to guide antibiotics [9].
- Blood cultures if temperature is above 101.1 F (38.4 C) [9].
- STI testing by risk; see [STI Comprehensive](#/tree/sti-comprehensive) [27].
- Post-void residual if he has voiding symptoms.

**ADMIT IF ANY [9] (table 4):** failed outpatient management; cannot tolerate oral intake; resistance risk factors; recent fluoroquinolone use; recent transurethral or transrectal prostatic manipulation; systemically ill or septic; urinary retention. Most patients are treated as outpatients; fewer than one in six need hospitalization [9].`,
        options: [
            { label: 'Septic, or any admission criterion', next: 'pen-pros-inpt', urgency: 'urgent' },
            { label: 'None of these', description: 'Outpatient', next: 'pen-pros-outpt' },
            { label: 'Cannot void, or fever persists after antibiotics', next: 'pen-pros-comp', urgency: 'urgent' },
        ],
        citation: [9, 27],
        summary: 'No massage; culture, blood cultures above 38.4 C; admit on any table 4 criterion.',
        safetyLevel: 'warning',
    },
    {
        id: 'pen-pros-outpt',
        type: 'result',
        module: 8,
        title: 'Prostatitis: Outpatient Antibiotics',
        body: `**AFP 2016 TABLE 5 [9]:**
- Men younger than 35 years who are sexually active, and men older than 35 years with high-risk sexual behavior, should get a regimen that covers N. gonorrhoeae and C. trachomatis [9].
- **Group A** (table note: covers N. gonorrhoeae and C. trachomatis as well as other common pathogens): [ceftriaxone](#/drug/ceftriaxone/prostatitis) 500 mg IM once (1 g if 150 kg or more), CDC 2021 [24]; the 2016 table printed 250 mg [9]. Or **cefixime** 400 mg orally single dose. Then [doxycycline](#/drug/doxycycline/prostatitis) 100 mg orally twice daily for 10 days [9].
- **Group B** primary: [Ciprofloxacin](#/drug/ciprofloxacin/prostatitis) 500 mg orally twice daily for 10 to 14 days, or [levofloxacin](#/drug/levofloxacin/prostatitis) 500 to 750 mg orally daily for 10 to 14 days. Alternative: [TMP-SMX](#/drug/tmp-smx/prostatitis) 160/800 mg orally twice daily for 10 to 14 days. Extend treatment by 2 weeks if still symptomatic [9].

**DURATION:** mild infection typically 10 to 14 days, with a two-week extension if still symptomatic; severe infection four weeks [9].

Use your local antibiogram and the STI risk; recent fluoroquinolone use is an admission criterion [9].

**DISPOSITION:** discharge with the culture result followed up, and return for fever, retention or worsening pain.`,
        recommendation: 'Outpatient: a table 5 regimen of ceftriaxone-then-doxycycline or a fluoroquinolone or TMP-SMX, tailored to culture, STI risk and local antibiogram.',
        confidence: 'consider',
        citation: [9, 24],
        summary: 'Ceftriaxone then doxycycline, or ciprofloxacin, TMP-SMX or levofloxacin for 10 to 14 days (AFP 2016).',
    },
    {
        id: 'pen-pros-inpt',
        type: 'result',
        module: 8,
        title: 'Prostatitis: Admitted or Septic',
        body: `**AFP 2016 [9]:**
- Risk factors for antibiotic resistance: IV broad-spectrum regimen [9].
- **Group C** regimens: [ciprofloxacin](#/drug/ciprofloxacin/prostatitis) 400 mg IV every 12 hours; or levofloxacin 500 to 750 mg IV every 24 hours; or [ceftriaxone](#/drug/ceftriaxone/prostatitis) 1 to 2 g IV every 24 hours plus levofloxacin 500 to 750 mg IV every 24 hours; or [piperacillin-tazobactam](#/drug/piperacillin-tazobactam/prostatitis) 3.375 g IV every 6 hours.
- Continue until afebrile, then the Group B oral regimen (ciprofloxacin 500 mg twice daily, TMP-SMX 160/800 mg twice daily, or levofloxacin 500 to 750 mg daily) for an additional 2 to 4 weeks.
- **Group D** primary: piperacillin-tazobactam 3.375 g IV every 6 hours plus an aminoglycoside ([gentamicin](#/drug/gentamicin/prostatitis) 7 mg/kg IV every 24 hours or amikacin 15 mg/kg IV every 24 hours). In the table's rows for transurethral manipulation and fluoroquinolone exposure, the aminoglycoside is added if the patient is clinically unstable.

Blood and urine cultures first. If fever persists beyond 36 hours, see [complications](#/node/pen-pros-comp).

**DISPOSITION:** admit.`,
        recommendation: 'Admit; IV ciprofloxacin, levofloxacin, piperacillin-tazobactam or ceftriaxone plus levofloxacin, or piperacillin-tazobactam plus an aminoglycoside, then oral therapy for 2 to 4 weeks (AFP 2016).',
        confidence: 'consider',
        citation: [9],
        summary: 'IV fluoroquinolone or ceftriaxone regimens, or pip-tazo plus aminoglycoside; then oral 2 to 4 weeks.',
    },
    {
        id: 'pen-pros-comp',
        type: 'info',
        module: 8,
        title: 'Retention and Possible Abscess',
        body: `**RETENTION:** about 10% of men with acute bacterial prostatitis have urinary retention, managed by urethral or suprapubic catheterisation. Recent evidence suggests suprapubic catheterisation can reduce the risk of chronic bacterial prostatitis. The EAU does not say always suprapubic [10]. Routes: [Urinary Retention](#/tree/urinary-retention) [29].

**ABSCESS:** febrile patients should become afebrile within 36 hours of starting antibiotics. Fever lasting longer than 36 hours needs imaging (transrectal ultrasound, CT or MRI) to rule out prostatic abscess [9].

**NO PROSTATE BIOPSY:** it risks inducing septicemia [9].`,
        citation: [9, 10, 29],
        next: 'pen-dispo-admit',
        summary: 'Retention: urethral or suprapubic catheter; fever beyond 36 hours: image for abscess.',
        safetyLevel: 'warning',
    },
    {
        id: 'pen-dispo-urology',
        type: 'result',
        module: 8,
        title: 'Disposition: Urology Now',
        body: `**CALL UROLOGY NOW FOR:**
- A glans that is ischemic or not recovering [6]
- Paraphimosis not reduced by the ladder [1]
- A clinical penile fracture [4][5]
- Urethral injury or blood at the meatus [4]
- An amputated part (also arrange transfer) [5]
- High-grade strangulation or a ring that will not come off [7][8]
- A urethral foreign body [22], a prosthesis problem [14]
- Phimosis with obstruction [3]

**DISPOSITION:** urology now, then admit or operate per urology.`,
        recommendation: 'Contact urology now for an ischemic glans, failed reduction, fracture, urethral injury, amputation, high-grade strangulation, foreign body, prosthesis problem or obstructed phimosis.',
        confidence: 'definitive',
        citation: [1, 3, 4, 5, 6, 7, 8, 14, 22],
        summary: 'Urology now for ischemia, failed reduction, fracture, urethral injury, amputation, high-grade strangulation.',
        safetyLevel: 'critical',
    },
    {
        id: 'pen-dispo-admit',
        type: 'result',
        module: 8,
        title: 'Disposition: Admit',
        body: `**ADMIT FOR:**
- Prostatitis meeting any table 4 criterion, including retention and fever beyond 36 hours [9]
- Necrotizing infection [28]
- Strangulation with skin or urethral injury, or reduced sensation [6]
- Postoperative care after repair or reimplantation per urology

**DISPOSITION:** admission.`,
        recommendation: 'Admit prostatitis with any admission criterion, necrotizing infection, injured strangulation and postoperative patients.',
        confidence: 'recommended',
        citation: [6, 9, 28],
        summary: 'Admit: prostatitis with admission criteria, necrotizing infection, injured strangulation, postoperative.',
    },
    {
        id: 'pen-dispo-discharge',
        type: 'result',
        module: 8,
        title: 'Disposition: Discharge With Return Precautions',
        body: `**DISPOSITION:** discharge.

**DISCHARGE ONLY WHEN:** the glans is healthy, he is passing urine, there is no ongoing bleeding, and follow-up is arranged (urology for later circumcision after paraphimosis [1]).

**RETURN FOR:**
- Dusky, cold or numb glans, or a foreskin that will not come forward
- Inability to pass urine, or blood at the meatus
- Fever, spreading redness or new swelling
- Bleeding that restarts

A classic penile fracture is never discharged for outpatient follow-up.`,
        recommendation: 'Discharge only with a healthy glans, normal voiding, no bleeding and arranged follow-up; give return precautions.',
        confidence: 'recommended',
        citation: [1],
        summary: 'Discharge only with a healthy glans, normal voiding, no bleeding, follow-up and return precautions.',
    },
];
export const PENILE_EMERGENCIES_MODULE_LABELS = [
    'First Look',
    'Paraphimosis',
    'Phimosis and Foreskin Infection',
    'Fracture and Blunt Trauma',
    'Amputation, Lacerations and Bites',
    'Strangulation and Foreign Bodies',
    'Vascular, Device and Bleeding',
    'Prostatitis and Disposition',
];
export const PENILE_EMERGENCIES_CITATIONS = [
    { num: 1, text: 'Choe JM. Paraphimosis: current treatment options. Am Fam Physician. 2000 Dec 15;62(12):2623-6, 2628. PMID 11142469. https://www.aafp.org/pubs/afp/issues/2000/1215/p2623.html. Narrative review; the methods are not compared.' },
    { num: 2, text: 'Moreno G, Ramirez C, Corbalan J, Penaloza B, Morel Marambio M, Pantoja T. Topical corticosteroids for treating phimosis in boys. Cochrane Database Syst Rev. 2024;1:CD008973. doi:10.1002/14651858.CD008973.pub3. PMC10809033. https://pmc.ncbi.nlm.nih.gov/articles/PMC10809033/. Boys; low-certainty evidence.' },
    { num: 3, text: 'European Association of Urology. EAU Guidelines on Paediatric Urology 2026, Phimosis chapter. https://uroweb.org/guidelines/paediatric-urology/chapter/phimosis-and-other-abnormalities-of-the-penile-skin. Pediatric guideline.' },
    { num: 4, text: 'Brandes S, Coburn M, Armenakas N, et al. American Urological Association Urotrauma Guideline (amended 2020). https://www.auanet.org/documents/Guidelines/PDF/clinical-guidance/Urotrauma.PDF.' },
    { num: 5, text: 'European Association of Urology. EAU Guidelines on Urological Trauma, urogenital trauma chapter. https://uroweb.org/guidelines/urological-trauma/chapter/urogenital-trauma-guidelines.' },
    { num: 6, text: 'Campbell KJ, Kwenda EP, Bozorgmehri S, Terry RS, Yeung LL. Penile Strangulation: Analysis of Postextrication Follow-Up, Sequelae, and a Review of Literature. Am J Mens Health. 2024. doi:10.1177/15579883231223366. PMID 38293721. PMC10832435.' },
    { num: 7, text: 'Kato A, Mitsui Y, Yamabe F, Nakajima K, Otsuka S, Sato H. Successful Release of Penile Strangulation Caused by Rigid Constriction Device Using a Modified String Method: A Case Report. Clin Case Rep. 2026;14(1):e73169. doi:10.1002/ccr3.73169. PMC13376337. https://pmc.ncbi.nlm.nih.gov/articles/PMC13376337/. Single case report, low-grade strangulation. Also reports the Silberstein low-grade and high-grade grouping.' },
    { num: 8, text: 'Miyauchi Y, Sugihara T, Hirata D, Kishino H, Watanabe R, Kurokawa M, Hoshina H, Takaoka E, Ando S, Fujimura T. Penile Strangulation by Four Stainless Steel Rings Requiring Multiple Approaches for Removal: A Case Report. IJU Case Rep. 2026;9(6):e70265. doi:10.1002/iju5.70265. PMC13615404. https://pmc.ncbi.nlm.nih.gov/articles/PMC13615404/. Single case report (62-year-old man). Source of the Bhat grade table wording (grades I to IV) and of the failed silk-thread string method.' },
    { num: 9, text: 'Coker TJ, Dierfeldt DM. Acute Bacterial Prostatitis: Diagnosis and Management. Am Fam Physician. 2016;93(2):114-120. https://www.aafp.org/pubs/afp/issues/2016/0115/p114.html. Published before the 2021 CDC gonorrhea regimen.' },
    { num: 10, text: 'European Association of Urology. EAU Guidelines on Urological Infections 2026, section 3.11.5 Drainage and surgery. https://d56bochluxqnz.cloudfront.net/documents/full-guideline/EAU-Guidelines-on-Urological-Infections-2026_2026-05-18-101552_yupb.pdf.' },
    { num: 11, text: 'Papaveri A, et al. Management of penile Mondor\'s disease: insights from a scoping review. Sex Med Rev. 2026;14(1):qeaf080. doi:10.1093/sxmrev/qeaf080. Abstract only. Five studies.' },
    { num: 12, text: 'Karaoz F. Penile Mondor\'s Disease Following Blunt Penile Trauma: A Case Report and Literature Review. Urol Int. 2026. doi:10.1159/uin/aewag078. Abstract only. Case report.' },
    { num: 13, text: 'Sharma A, Bhayana A, Malik A. \uc74c\uacbd \uc751\uae09 \uc0c1\ud669-\ucd08\uc74c\ud30c \uc601\uc0c1\uc758 \uc2a4\ud399\ud2b8\ub7fc \uc774\ud574. J Korean Soc Radiol. 2025;86(2):236-248. doi:10.3348/jksr.2024.0025. PMID 40201611. Abstract only (English portion).' },
    { num: 14, text: 'European Association of Urology. EAU Guidelines on Sexual and Reproductive Health 2026, penile prosthesis section. https://d56bochluxqnz.cloudfront.net/documents/full-guideline/EAU-Guidelines-on-Sexual-and-Reproductive-Health-2026.pdf.' },
    { num: 15, text: 'Lidocaine Hydrochloride Injection, USP (Hospira). DailyMed setid 3b2dd84e-cee8-4e58-d494-395a65a353a0. https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/3b2dd84e-cee8-4e58-d494-395a65a353a0.xml. FDA label; section 2.6 maximum dose and the end-artery warning (penis named).' },
    { num: 16, text: 'Bupivacaine Hydrochloride Injection (Eugia US LLC). DailyMed setid ffecf450-1f01-4721-8e10-251385852612. https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/ffecf450-1f01-4721-8e10-251385852612.xml. FDA label; 400 mg in 24 hours; no mg/kg dosing statement.' },
    { num: 17, text: 'Bupivacaine Hydrochloride and Epinephrine Injection (Hospira). DailyMed setid bb44c7e1-d911-4788-908f-09b7b271969b. https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/bb44c7e1-d911-4788-908f-09b7b271969b.xml. FDA label; end-artery warning for the epinephrine product (penis named).' },
    { num: 18, text: 'Bivalacqua TJ, Allen BK, Brock GB, et al. The Diagnosis and Management of Recurrent Ischemic Priapism, Priapism in Sickle Cell Patients, and Non-Ischemic Priapism: An AUA/SMSNA Guideline. J Urol. 2022;208(1):43-52. Cited by the myMedKitt priapism consult for its penile block.' },
    { num: 19, text: 'Burnett AL, Sharlip ID. Standard Operating Procedures for Priapism. J Sex Med. 2013;10(1):180-94. Cited by the myMedKitt priapism consult for its penile block.' },
    { num: 20, text: 'Silverberg B, et al. Male Sexual Disorders: Penile Disorders. Am Fam Physician / FP Essent. 2025;552:13-20. PMID 40377951. Abstract only.' },
    { num: 21, text: 'British Association for Sexual Health and HIV. Guideline on balanoposthitis (2025 update). doi:10.1177/09564624261452757. PMID 42216889. Abstract only.' },
    { num: 22, text: 'Albaddai N, Farei A, Al-Sakkaf A, Alsaqaf W, Shamsan A. Urethral foreign bodies: a hidden consequence of autoerotic behavior: a case report. J Med Case Rep. 2026;20:281. doi:10.1186/s13256-026-06044-5. PMC13196205. https://pmc.ncbi.nlm.nih.gov/articles/PMC13196205/. Single case report with discussion (24-year-old man).' },
    { num: 23, text: 'Rub R, Lidawi G, Masoud A, Avidor Y, Majdoub M. Efficiency and Patient Satisfaction of Local Anesthesia Use in Surgical Circumcision in Adults: A Retrospective Cohort Study. Biomed Res Int. 2026;2026:6079986. doi:10.1155/bmri/6079986. PMC13239028. https://pmc.ncbi.nlm.nih.gov/articles/PMC13239028/. Single-institution retrospective cohort, 39 cases, 2015 to 2020.' },
    { num: 24, text: 'Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187. doi:10.15585/mmwr.rr7004a1. PMC8344968. Gonorrhea ceftriaxone dosing.' },
    { num: 25, text: 'Grady M, Scarboro C. Procedural Prowess. Emerg Med Clin North Am. 2025;43(4):605-619. doi:10.1016/j.emc.2025.06.010. PMID 41106871. Abstract only.' },
    { num: 26, text: 'myMedKitt Priapism consult (internal app content; its own sources are listed in that consult).' },
    { num: 27, text: 'myMedKitt STI Comprehensive and Syphilis consults (internal app content; their own sources are listed there).' },
    { num: 28, text: 'myMedKitt Necrotizing Fasciitis consult (internal app content; its own sources are listed in that consult).' },
    { num: 29, text: 'myMedKitt Urinary Retention consult (internal app content; its own sources are listed in that consult).' },
    { num: 30, text: 'myMedKitt Penile Zipper Entrapment consult (internal app content; its own sources are listed in that consult).' },
    { num: 31, text: 'myMedKitt VKDB consult (internal app content; its own sources are listed in that consult).' },
    { num: 32, text: 'Ortiz DD, Lezcano FO. Dog and Cat Bites: Rapid Evidence Review. Am Fam Physician. 2023;108(5):501-505. https://www.aafp.org/pubs/afp/issues/2023/1100/dog-cat-bites.html. Rapid evidence review with graded recommendations.' },
    { num: 33, text: 'Sadovsky R. Efficacy of Antibiotic Prophylaxis for Mammalian Bites. Am Fam Physician. 2005;72(2):333-337. https://www.aafp.org/afp/2005/0715/p333.html. AFP summary of a systematic review (Turner TW, Ann Emerg Med 2004;44:274-6).' },
    { num: 34, text: 'Rawls WF, White JT, Mohamed A, Peppas D, Rosenberg E. Case Report: Penile Strangulation Secondary to Hair Tourniquet. Front Pediatr. 2020;8:477. doi:10.3389/fped.2020.00477. https://www.frontiersin.org/articles/10.3389/fped.2020.00477/full. Case report with literature review.' },
    { num: 35, text: 'Omole F, Smith W, Carter-Wicker K. Newborn Circumcision Techniques. Am Fam Physician. 2020;101(11):680-685. https://www.aafp.org/afp/2020/0601/p680.html. Review.' },
    { num: 36, text: 'Bashir BA, Mohamed HM, Othman S, Mohamed GA, Ibrahim SR. Developmental hemostasis and coagulation disorders in neonates and infants: diagnostic challenges and modern clinical management. J Pediatr (Rio J). 2026;103:101641. doi:10.1016/j.jped.2026.101641. PMC13838545. Narrative review.' },
    { num: 37, text: 'Persaud S, Persaud M, Naraynsingh V. Fracture of the Penis: A Review. EMJ Urol. 2019;7(1):83-88. doi:10.33590/emjurol/10313106. https://www.emjreviews.com/urology/article/fracture-of-the-penis-a-review/. Narrative review.' },
    { num: 38, text: 'Jack GS, Garraway I, Reznichek R, Rajfer J. Current Treatment Options for Penile Fractures. Rev Urol. 2004;6. PMC1472832. https://pmc.ncbi.nlm.nih.gov/articles/PMC1472832. Narrative review.' },
    { num: 39, text: 'Park M, Lee SH, Sohn JT. Local anesthetic systemic toxicity induced by penile nerve block: a systematic review. Medicine (Baltimore). 2025;104(37):e44582. doi:10.1097/MD.0000000000044582. PMC12440524. https://pmc.ncbi.nlm.nih.gov/articles/PMC12440524. Systematic review of 19 patients in 11 case reports; its maximum-dose statement is attributed to a secondary reference (Christie LE, Picard J, Weinberg GL, Local anaesthetic systemic toxicity).' },
];
export const PENILE_EMERGENCIES_NODE_COUNT = PENILE_EMERGENCIES_NODES.length;
