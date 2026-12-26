// myMedKitt: Autonomic Dysreflexia (Neurology)
//
// Order of care follows the Consortium for Spinal Cord Medicine 2020 guideline:
// sit up and loosen, bladder, then bowel, then everything else, with a
// removable or short-acting drug when the systolic pressure stays high.
// Where other services differ (UK, Queensland, FDA labels) both are shown.
//
// Result cards draw no Continue button, so each one carries its own link to
// the next step in the body.
export const AUTONOMIC_DYSREFLEXIA_CRITICAL_ACTIONS = [
    { text: 'Sit fully upright, lower the legs, loosen everything tight, and recheck BP every 1 to 2 minutes', nodeId: 'ad-start' },
    { text: 'Bladder first: unkink or irrigate the catheter and replace it if blocked, or catheterize', nodeId: 'ad-cath-check' },
    { text: 'No nitrate after a recent sildenafil-type drug: ask which one and when', nodeId: 'ad-drug' },
    { text: 'Systolic still 150 or higher in an adult: rapid-onset, short-acting drug', nodeId: 'ad-recheck' },
    { text: 'After the trigger is removed, watch for hypotension and recurrence for at least 2 hours', nodeId: 'ad-resolved' },
];
export const AUTONOMIC_DYSREFLEXIA_NODES = [
    // ------------------------------------------------------------------ Module 1: First minutes
    {
        id: 'ad-start',
        type: 'info',
        module: 1,
        title: 'Sit Up and Loosen, Then Bladder',
        summary: 'Immediate: sit fully upright, lower the legs, loosen everything tight, check BP every 1–2 min',
        body: `**Think of it when**
• Spinal cord lesion at or above T6 (it can occur below) [1][4][11]
• Sudden headache, flushing or sweating above the lesion, stuffy nose, blurred vision or anxiety [1]
• Systolic BP more than 20 mmHg above **their usual** pressure. Usual is often about 90–110, so 130 may already be high [1][4]
• Heart rate may be slow or fast [1]

**Do now**
1. Sit fully upright and lower the legs [1]
2. Remove abdominal binder, stockings, leg straps, shoes, tight clothing [1]
3. BP and pulse every 1–2 minutes until stable [1]. UK and Queensland services use every 2–5 [3][4]
4. Ask the patient or caregiver: usual BP, likely cause, and last sildenafil, vardenafil, tadalafil or avanafil [1][3]
5. Ask about midodrine, ephedrine, pseudoephedrine, fludrocortisone or droxidopa [1]
6. Go to the bladder [1]

**More**
• [Recognition and complications](#/node/ad-recognize)
• [Pregnant, in labor or breastfeeding](#/node/ad-pregnancy)
• [Child or adolescent](#/node/ad-child)
• [Systolic 150 or higher and no trigger fixed yet: drug choice](#/node/ad-drug)`,
        citation: [1, 3, 4, 11],
        next: 'ad-bladder',
        safetyLevel: 'critical',
    },
    {
        id: 'ad-recognize',
        type: 'info',
        module: 1,
        title: 'Recognition and Complications',
        summary: 'A silent episode is still an emergency: trust the pressure against their usual one.',
        body: `| Above the lesion | Below the lesion |
|---|---|
| Pounding headache | Pale, cool skin [4] |
| Flushing and sweating of face, neck, shoulders | Gooseflesh |
| Stuffy nose, blurred vision or spots | Sometimes flushing or sweating [1] |
| Anxiety | The trigger itself, often painless [1] |

• Slow or fast heart rate, atrial fibrillation, premature ventricular beats, AV block [1]
• May have few or no symptoms, especially with limited speech or cognition [1]
• Injury level: at or above T6 is the usual rule. In one self-report study symptoms occurred in 77% at or above T6 and 38% below [11]
• Time since injury: most first episodes are 3–6 months after injury; early episodes do occur (about 6% in the first month above T6) [12]
• More common with complete lesions [1][13]
• Not only trauma: multiple sclerosis and neuromyelitis optica cord lesions can cause it [27][28]

**Complications** [1][9][23]
• Intracranial or retinal hemorrhage, retinal detachment
• Seizure, posterior reversible encephalopathy
• Arrhythmia, myocardial ischemia, heart failure
• Pulmonary complications, death

In 32 published life-threatening cases, most were neurologic and 7 patients died [9].`,
        citation: [1, 4, 9, 11, 12, 13, 23, 27, 28],
        next: 'ad-bladder',
    },
    {
        id: 'ad-pregnancy',
        type: 'info',
        module: 1,
        title: 'Pregnancy, Labor and Postpartum',
        summary: 'In labor, pressure that rises with contractions and settles between them suggests dysreflexia.',
        body: `| | Dysreflexia | Preeclampsia |
|---|---|---|
| Timing | Rises with contractions, settles between [1] | Stays high [1] |
| Onset | Any stage, including postpartum [1] | Usually after 20 weeks [1] |
| Urine protein | Not expected with normal kidneys [1] | Usually present [1] |

Both can be present. Headache, clonus and edema occur in both [1]. If unsure, treat severe pressure and call obstetrics: [Pregnancy Hypertension](#/tree/htn-pregnancy).

**Labor**
• Epidural or spinal anesthesia early, extending to T10, even if she feels no pain [1][14]
• Anesthesia for cesarean delivery as well [14]
• Fetal monitoring; lateral tilt or upright, not flat [1]
• Labor may be painless or felt as spasm, referred pain or dysreflexia, especially at or above T10 [1][14]
• Dysreflexia can still occur with neuraxial analgesia: keep monitoring [32]

**After delivery:** breastfeeding, engorgement and mastitis can trigger it [1]

**Drugs** [1][21]
• Avoid captopril: fetal injury in the second and third trimesters
• IV hydralazine is the recommended agent for severe preeclampsia pressure (systolic over 160); follow the obstetric protocol
• Avoid clonidine while breastfeeding`,
        citation: [1, 14, 21, 32],
        next: 'ad-bladder',
    },
    {
        id: 'ad-child',
        type: 'info',
        module: 1,
        title: 'Children and Adolescents',
        summary: 'A young child may only be irritable. Compare the pressure with the child’s own usual value.',
        body: `| Age | Rise over | Drug at |
|---|---|---|
| 5 and under | 15 | 120 |
| 6–12 | 15 | 130 |
| Teen | 20 | 140 |

Rise: systolic mmHg above usual that suggests dysreflexia. Drug at: systolic at which to consider one [1].

The guideline's bands skip age 5; use the lower value [1][3].

• Headache is uncommon at 5 and under. Facial flushing is the most common sign [13]
• Heart rate is more often fast than slow [13]
• Triggers are mostly urinary, then bowel [13]
• Irrigate a catheter with 5–10 mL under age 2 [1]
• Use a cuff that fits the child

**Drugs:** no verified pediatric dose is given here. Call pediatrics or the spinal cord injury service with the pressure, the weight and the last sildenafil-type dose.`,
        citation: [1, 3, 13],
        next: 'ad-bladder',
    },
    // ------------------------------------------------------------------ Module 2: Bladder
    {
        id: 'ad-bladder',
        type: 'question',
        module: 2,
        title: 'Bladder First: How Is It Drained?',
        summary: 'Drain the bladder before checking the bowel, getting a CT or giving repeated drugs.',
        body: `Bladder distention is the most common cause [1]. A recent catheterization does not exclude it [3].

Do not press on the bladder or tap over the pubis [1].

If systolic is 150 or higher, nitroglycerin ointment may go on while you set up, only if [no sildenafil-type drug](#/node/ad-drug). Do not delay drainage for it. Other drugs are generally held until the bladder is drained, since the pressure should fall with it [1].`,
        options: [
            { label: 'Urethral or suprapubic catheter in place', description: 'Check the whole system', next: 'ad-cath-check', urgency: 'critical' },
            { label: 'No indwelling catheter', description: 'Voids or uses intermittent catheterization: catheterize now', next: 'ad-cath-place', urgency: 'critical' },
        ],
        citation: [1, 3],
        safetyLevel: 'critical',
    },
    {
        id: 'ad-cath-check',
        type: 'question',
        module: 2,
        title: 'Check the Catheter, End to End',
        summary: 'Unkink and empty first. If still no flow, irrigate gently with 10–15 mL of warm saline.',
        body: `1. Follow the tubing from the patient to the bag: kinks, folds, clamps, anything it is pinned under [1]
2. Bag overfull, leg bag strap too tight, or bag above the bladder [1]
3. Catheter in the right place [1]
4. No fault and pressure still high: gently irrigate with 10–15 mL normal saline at body temperature (5–10 mL under age 2) [1]
5. Fluid does not drain back: stop. Do not flush again; it adds to the distention [1]

• No large volumes and no cold fluid [1]
• Lidocaine solution, if on hand, is an option for the irrigation [1]
• Low output or a catheter that feels cool suggests obstruction [3]. A firm lower abdomen adds to the suspicion (bedside judgment)
• A bladder scan can mislead with a catheter in place [3]`,
        options: [
            { label: 'Draining freely now', description: 'Recheck the pressure', next: 'ad-recheck' },
            { label: 'No drainage: blocked or out of place', description: 'Replace it now', next: 'ad-cath-change', urgency: 'critical' },
        ],
        citation: [1, 3],
        safetyLevel: 'critical',
    },
    {
        id: 'ad-cath-change',
        type: 'question',
        module: 2,
        title: 'Blocked: Replace the Catheter',
        summary: 'Replace a blocked catheter now, with lidocaine jelly first if it is in the room.',
        body: `1. Systolic 150 or higher: consider [a drug](#/node/ad-drug) before the change [1]
2. Lidocaine 2% jelly into the urethra or suprapubic tract; wait 3–5 minutes if the pressure allows [1]
3. Remove and replace the catheter [1]
4. No urine from the new catheter: jelly may be plugging it. Flush 5 mL of air, sterile water or saline [1]
5. Watch the BP while the bladder drains [1]

• Male with a history of difficult catheterization: coudé catheter with the tip up, or urology [1]
• Very full bladder: Queensland drains 500 mL, then 250 mL every 10–15 minutes, to avoid hypotension [3]. The 2020 guideline does not ask for slow drainage; it asks for BP monitoring [1]`,
        options: [
            { label: 'Urine draining', description: 'Recheck the pressure', next: 'ad-recheck' },
            { label: 'Cannot remove or cannot replace it', description: 'Urology and a drug', next: 'ad-urology', urgency: 'critical' },
        ],
        citation: [1, 3],
        safetyLevel: 'critical',
    },
    {
        id: 'ad-cath-place',
        type: 'info',
        module: 2,
        title: 'No Catheter: Catheterize Now',
        summary: 'Catheterize now. Lidocaine jelly first and wait about 5 minutes if it is in the room.',
        body: `1. Systolic 150 or higher: consider [a drug](#/node/ad-drug) before passing the catheter [1]
2. Instill lidocaine 2% jelly into the urethra; wait about 5 minutes if possible (the 2001 guideline said 2) [1][2]
3. Pass the catheter and leave it until the cause is clear
4. Watch the BP while the bladder drains [1]

• No Credé maneuver and no suprapubic tapping [1]
• Difficult male catheterization: coudé catheter or urology [1]
• No urine but jelly used: flush 5 mL to clear the eyes of the catheter [1]
• Cannot pass it: [urology and a drug](#/node/ad-urology)`,
        citation: [1, 2],
        next: 'ad-recheck',
        safetyLevel: 'critical',
    },
    {
        id: 'ad-urology',
        type: 'result',
        module: 2,
        title: 'Catheter Will Not Pass or Come Out',
        summary: 'Do not pull or force. Treat the pressure and call urology now.',
        body: `• An encrusted catheter pulled by force worsens the episode and can lodge in the urethra [1]
• Instill more lidocaine jelly [1]
• Start or increase the blood pressure drug: [check the sildenafil-type history first](#/node/ad-drug) [1]
• Recheck BP every 1–2 minutes [1]

**Next:** [Recheck the pressure once the bladder is drained](#/node/ad-recheck)`,
        recommendation: 'Emergency urology consultation and drug treatment of the pressure. Do not force the catheter.',
        citation: [1],
        confidence: 'recommended',
        safetyLevel: 'critical',
    },
    {
        id: 'ad-recheck',
        type: 'question',
        module: 2,
        title: 'Bladder Drained: Recheck the Pressure',
        summary: 'Adult still at 150 systolic or higher: give a drug, then look at the bowel.',
        body: `**Drug threshold, systolic** [1]

| Patient | Consider a drug at |
|---|---|
| Adult | 150 or higher |
| Adolescent | 140 or higher |
| 6–12 years | 130 or higher |
| Under 6 years | 120 or higher |

The guideline states that no study defines the dangerous level [1]. A UK service treats above 150 [4].

Check the patient’s own numbers with [the pressure tool](#/calculator/ad-pressure).`,
        options: [
            { label: 'At or above the drug threshold', description: 'Choose a drug', next: 'ad-drug', urgency: 'critical' },
            { label: 'Below the threshold but still above usual', description: 'Look at the bowel', next: 'ad-bowel', urgency: 'urgent' },
            { label: 'Back near their usual pressure', description: 'Watch for rebound', next: 'ad-resolved' },
        ],
        citation: [1, 4],
        calculatorLinks: [{ id: 'ad-pressure', label: 'Usual and current pressure' }],
    },
    // ------------------------------------------------------------------ Module 3: BP drug
    {
        id: 'ad-drug',
        type: 'question',
        module: 3,
        title: 'Before Any Nitrate: Sildenafil-Type Drug?',
        summary: 'Ask which drug and how many hours ago. Inside the window, no nitrate.',
        body: `| Drug | No nitrate within |
|---|---|
| Sildenafil (Viagra) | 24 hours [1] |
| Vardenafil (Levitra) | 24 hours [1] |
| Tadalafil (Cialis) | 48 hours [1][15] |
| Avanafil (Stendra) | 12 hours, from its label; not in the guideline [17] |

• The window is a minimum, not a guarantee. Sildenafil’s label says safety at 24 hours is unknown, with higher levels in severe kidney disease or with strong CYP3A4 inhibitors [16]
• Queensland avoids nitrates for 4 days after tadalafil [3]
• Unsure or cannot ask: treat as taken
• Nitroprusside is also a nitric oxide donor: same rule [2]

Enter the drug and hours in [the nitrate check](#/calculator/ad-nitrate-check).`,
        options: [
            { label: 'Taken inside the window, or unsure', description: 'No nitrate of any kind', next: 'ad-no-nitrate', urgency: 'critical' },
            { label: 'None, or clearly outside the window', description: 'Nitroglycerin ointment', next: 'ad-nitrate' },
        ],
        citation: [1, 2, 3, 15, 16, 17],
        calculatorLinks: [{ id: 'ad-nitrate-check', label: 'Nitrate check: drug and hours' }],
        safetyLevel: 'critical',
    },
    {
        id: 'ad-nitrate',
        type: 'result',
        module: 3,
        title: 'Nitroglycerin Ointment',
        summary: 'Paste above the lesion; wipe it off once the trigger is gone and pressure falls.',
        body: `• Put it on clean, dry, hairless skin above the lesion: chest or back [1][2]. Some use the forehead [31]
• Works in about 9–11 minutes, full effect 14–20 minutes in one spinal cord injury unit [5]; the guideline lists 15–30 minutes [1]
• Avoid with severe anemia or raised intracranial pressure (suspected hemorrhage) [1]
• Wipe off when systolic is less than 20 above their usual [1]

**No ointment:** nitroglycerin spray 400 mcg, 1 spray every 5–10 minutes, at most 3 in 30 minutes [1]. UK: 1–2 sprays, repeat every 20–30 minutes [4]. Queensland: 1 spray or a 5 mg patch [3].

[Nitroglycerin](#/drug/nitroglycerin/dysreflexia)

**Next**
• [Bladder not yet drained](#/node/ad-bladder)
• [Bladder drained: check the bowel](#/node/ad-bowel)
• [Pressure has settled](#/node/ad-resolved)
• [Still high after the drug](#/node/ad-refractory)`,
        recommendation: '2% nitroglycerin ointment above the lesion, only with no recent sildenafil-type drug. Keep looking for the trigger.',
        treatment: {
            firstLine: {
                drug: 'Nitroglycerin 2% ointment',
                dose: '0.5 to 2 inches (1.25 to 5 cm)',
                route: 'Topical, above the lesion',
                frequency: 'One application, then reassess',
                duration: 'Wipe off when BP is near usual',
                notes: 'Adult dose. The guideline gives no pediatric dose: for a child or adolescent, call pediatrics or the spinal cord injury service. The guideline gives no repeat interval. It acts for up to 7 hours if left on.',
            },
            alternative: {
                drug: 'Captopril, if nitroglycerin is unavailable',
                dose: '25 mg',
                route: 'Sublingual',
                frequency: 'Once',
                duration: '2 to 6 hours',
            },
            monitoring: 'BP and pulse every 1 to 2 minutes until stable, then watch for hypotension every 2 to 5 minutes.',
        },
        citation: [1, 2, 3, 4, 5, 31],
        confidence: 'recommended',
        safetyLevel: 'warning',
    },
    {
        id: 'ad-no-nitrate',
        type: 'result',
        module: 3,
        title: 'No Nitrate: Captopril or Nifedipine',
        summary: 'No nitroglycerin and no nitroprusside. Use captopril or immediate-release nifedipine.',
        body: `| Drug | Onset | Lasts | Avoid with |
|---|---|---|---|
| Captopril 25 mg SL | Within 15 min | 2–6 h | Kidney failure, pregnancy |
| Nifedipine IR 10 mg | About 20 min oral | 8 h | Angina, coronary disease, older age, liver disease |
| Hydralazine 10–20 mg oral | 20–30 min | 2–4 h, up to 12 | Coronary disease, stroke, heart failure, kidney failure |
| Clonidine 0.1–0.2 mg oral | 30–60 min | Not stated | Stroke history, recent MI, severe kidney or heart failure |

Figures from the guideline table [1]; pregnancy from the captopril label [21].

**Nifedipine route:** swallow it whole. Sublingual is not recommended: unreliable, with no gain in bioavailability [1]. Outside dysreflexia, immediate-release nifedipine can drop the pressure uncontrollably [2].

**Captopril evidence:** controlled 4 of 5 first episodes in a small study, which used nifedipine 5 mg as rescue at 30 minutes [7].

**Avoid beta blockers:** none is in the guideline [1]; the heart rate is often already slow, and labetalol is contraindicated in severe bradycardia or heart block [19]. The drive is unopposed vasoconstriction below the lesion, which a beta blocker does not treat.

[Nifedipine](#/drug/nifedipine-ir/dysreflexia) · [Hydralazine](#/drug/hydralazine/dysreflexia) · [Clonidine](#/drug/clonidine/dysreflexia)

**Next**
• [Bladder not yet drained](#/node/ad-bladder)
• [Bladder drained: check the bowel](#/node/ad-bowel)
• [Pressure has settled](#/node/ad-resolved)
• [Still high after the drug](#/node/ad-refractory)`,
        recommendation: 'Recent sildenafil-type drug or unsure: no nitrate. Give one rapid-onset, short-acting alternative and keep looking for the trigger.',
        treatment: {
            firstLine: {
                drug: 'Captopril',
                dose: '25 mg',
                route: 'Sublingual',
                frequency: 'Once',
                duration: '2 to 6 hours',
                notes: 'Not in pregnancy or kidney failure.',
            },
            alternative: {
                drug: 'Nifedipine immediate-release',
                dose: '10 mg',
                route: 'Oral, swallowed whole',
                frequency: 'Once, then reassess',
                duration: 'Up to 8 hours',
            },
            monitoring: 'BP and pulse every 1 to 2 minutes until stable. These cannot be wiped off: expect possible hypotension once the trigger is gone.',
        },
        citation: [1, 2, 7, 19, 21],
        confidence: 'recommended',
        safetyLevel: 'critical',
    },
    // ------------------------------------------------------------------ Module 4: Bowel and other causes
    {
        id: 'ad-bowel',
        type: 'question',
        module: 4,
        title: 'Bowel Second',
        summary: 'Get systolic under 150 first: rectal examination can push the pressure higher.',
        body: `Fecal impaction is the second most common cause [1].

1. Systolic 150 or higher: [treat the pressure](#/node/ad-drug) before laying them down [1]
2. Instill lidocaine 2% jelly generously into the rectum [1]
3. Wait 3–5 minutes (the guideline text also says 4–6; 2001 said 2) [1][2]
4. Gentle, lubricated gloved finger: remove stool if present [1]
5. Pressure climbs or stool will not come: stop. Treat the pressure, add jelly, try again after about 20 minutes [1]
6. Once systolic is under 150: full bowel program [1]

• Lidocaine evidence is mixed [30]; in a small trial of home bowel care it made dysreflexia worse [29]`,
        options: [
            { label: 'Stool cleared and pressure falling', description: 'Watch for rebound', next: 'ad-resolved' },
            { label: 'No stool, or pressure still high', description: 'Search skin to toes', next: 'ad-other', urgency: 'urgent' },
            { label: 'Pressure climbing during the examination', description: 'Stop and treat the pressure', next: 'ad-drug', urgency: 'critical' },
        ],
        citation: [1, 2, 29, 30],
    },
    {
        id: 'ad-other',
        type: 'question',
        module: 4,
        title: 'Search Skin to Toes',
        summary: 'Undress and roll the patient: they may not feel a fracture, sore or acute abdomen.',
        body: `| Where | Look for |
|---|---|
| Skin and feet | Pressure injury, burn, frostbite, blister, ingrown toenail, bite, tight shoe, sitting on an object |
| Limbs | Fracture, dislocation, DVT, heterotopic bone |
| Abdomen | Appendicitis, gallstones, gastritis or ulcer, hemorrhoids, fissure |
| Urine | Infection, bladder or kidney stone |
| Male | Epididymitis, scrotal compression or torsion, priapism, prostatitis |
| Female | Pregnancy (including ectopic), labor, menstruation, vaginitis, mastitis |
| Chest and cord | Pulmonary embolism, syrinx |
| Recent | Procedure, sexual activity, electrical stimulation, stimulants, deliberate self-induced episode in athletes |

Triggers from the guideline list [1][3].

• A positive urine culture is common and may not be the cause: keep looking [1]
• Order tests by findings: urinalysis, limb radiographs, abdominal ultrasound or CT, pregnancy test`,
        options: [
            { label: 'Trigger found and fixed, pressure settling', description: 'Watch for rebound', next: 'ad-resolved' },
            { label: 'No trigger, or pressure not controlled', description: 'Escalate', next: 'ad-refractory', urgency: 'critical' },
        ],
        citation: [1, 3],
    },
    {
        id: 'ad-refractory',
        type: 'result',
        module: 4,
        title: 'Not Controlled or No Cause Found',
        summary: 'Admit, titrate an IV drug, image for complications and keep looking.',
        body: `• Check the bladder again: a new catheter can block too
• Spinal cord injury specialist, ICU, arterial line if on an infusion

**IV choices:** the 2020 guideline names none. The 2001 edition supported a monitored nitroprusside drip [2], only with no sildenafil-type drug. A nicardipine infusion (5 mg/h, increase by 2.5 mg/h every 5–15 minutes, maximum 15 mg/h; not with advanced aortic stenosis) is standard elsewhere but unstudied in dysreflexia [20]. Stop it as soon as the trigger is removed. [Nicardipine](#/drug/nicardipine/dysreflexia)

**Head CT now (bedside judgment; the guideline gives no imaging rule) for** new deficit, confusion or reduced alertness, seizure, vision loss, or headache that stays after the pressure is down. Normal CT with these: MRI for posterior reversible encephalopathy [23][24].

**Also check (bedside judgment):** ECG and troponin, lungs for edema, fundi. Heart, lung and eye complications are reported [1][9].

• [Look-alikes](#/info/ad-lookalikes)

**Next**
• [Admit](#/node/ad-admit)
• [Pressure has now settled](#/node/ad-resolved)`,
        recommendation: 'Admit to a monitored bed, control the pressure with a titratable or short-acting drug, image for complications and reconsider the diagnosis.',
        citation: [1, 2, 9, 20, 23, 24],
        confidence: 'recommended',
        safetyLevel: 'critical',
    },
    // ------------------------------------------------------------------ Module 5: After
    {
        id: 'ad-resolved',
        type: 'question',
        module: 5,
        title: 'Trigger Gone: Watch for Rebound',
        summary: 'Pressure can fall fast and low once the trigger is gone. Watch at least 2 hours.',
        body: `• BP every 2–5 minutes until stable [1]
• Wipe off nitroglycerin ointment when systolic is less than 20 above usual [1]
• Watch at least 2 hours for recurrence or hypotension [1][2]. Queensland watches at least 4 [3]
• Longer after nifedipine, hydralazine or clonidine, which can act for hours [1]
• Recurrence means the trigger is still there, or a second one`,
        options: [
            { label: 'Low pressure with symptoms', description: 'Treat the hypotension', next: 'ad-hypotension', urgency: 'critical' },
            { label: 'Stable, cause found and fixed, no complication', description: 'Discharge', next: 'ad-discharge' },
            { label: 'Cause unknown, poor response, recurrence or complication', description: 'Admit', next: 'ad-admit', urgency: 'urgent' },
        ],
        citation: [1, 2, 3],
    },
    {
        id: 'ad-hypotension',
        type: 'result',
        module: 5,
        title: 'Rebound Hypotension',
        summary: 'Lay flat, raise the legs, wipe off the paste.',
        body: `1. Lay them flat and raise the legs [1]
2. Wipe off all nitroglycerin ointment or remove the patch [1][3]
3. IV fluid if needed [1]
4. Severe and persistent: norepinephrine in a monitored setting [1]

• Compare with their usual pressure: 90–110 systolic may be normal for them [1]
• A recent sildenafil-type drug with a nitrate can cause a sudden severe drop [1]

[Norepinephrine](#/drug/norepinephrine/dysreflexia)

**Next:** [Keep watching for rebound](#/node/ad-resolved)`,
        recommendation: 'Lay flat with legs raised and remove the nitrate. Fluids, then norepinephrine if severe.',
        citation: [1, 3],
        confidence: 'recommended',
        safetyLevel: 'critical',
    },
    {
        id: 'ad-admit',
        type: 'result',
        module: 5,
        title: 'Admit',
        summary: 'Admit for an unknown cause, poor response, recurrence or a complication.',
        body: `**Admit if** [1]
• Poor response to treatment
• Cause not identified

**Also admit** (bedside judgment)
• Recurrence during observation
• Neurologic, cardiac or eye complication
• IV infusion needed, or persistent hypotension
• Trigger that needs surgery or urology, or a pregnant patient not cleared by obstetrics

**ICU:** infusion, hemorrhage, seizure, pulmonary edema or arrhythmia.

**Next:** [Teaching and wallet card for when they go home](#/info/ad-wallet)`,
        recommendation: 'Admit with BP monitoring; ICU for infusions or end-organ injury.',
        citation: [1],
        confidence: 'recommended',
        safetyLevel: 'warning',
    },
    {
        id: 'ad-discharge',
        type: 'result',
        module: 5,
        title: 'Discharge',
        summary: 'Home with the cause fixed, a wallet card and a way to check BP.',
        body: `**Before they leave** [1]
• Pressure and pulse at their usual values, no symptoms
• Observed at least 2 hours (Queensland: 4) [3]
• Tell patient and caregiver what triggered it and how to prevent it
• Home BP cuff, and their usual BP written down
• Written plan and [wallet card](#/info/ad-wallet); consider a medical alert bracelet
• Return at once if it comes back
• Follow-up with the spinal cord injury service or urology; recurrent episodes need a full evaluation
• Catheter change schedule and bowel program reviewed

**Record:** symptoms, BP and pulse readings, treatment and response, trigger [1].`,
        recommendation: 'Discharge the patient whose trigger is fixed and who is stable at their usual pressure, with a written plan and return advice.',
        citation: [1, 3],
        confidence: 'recommended',
    },
];
export const AUTONOMIC_DYSREFLEXIA_NODE_COUNT = AUTONOMIC_DYSREFLEXIA_NODES.length;
export const AUTONOMIC_DYSREFLEXIA_MODULE_LABELS = ['First Minutes', 'Bladder', 'BP Drug', 'Bowel and Other', 'After'];
export const AUTONOMIC_DYSREFLEXIA_CITATIONS = [
    { num: 1, text: 'Consortium for Spinal Cord Medicine. Evaluation and Management of Autonomic Dysreflexia and Other Autonomic Dysfunctions: Preventing the Highs and Lows. Paralyzed Veterans of America, 2020. J Spinal Cord Med. 2021;44:631-683. PMID 34270391. Full text read.' },
    { num: 2, text: 'Consortium for Spinal Cord Medicine. Acute Management of Autonomic Dysreflexia, 2nd ed. Paralyzed Veterans of America, 2001. Full text read; replaced by reference 1.' },
    { num: 3, text: 'Queensland Spinal Cord Injuries Service. Autonomic Dysreflexia facilitator resource kit. Clinical Skills Development Service. Full text read.' },
    { num: 4, text: 'Royal National Orthopaedic Hospital, London Spinal Cord Injury Centre. Autonomic Dysreflexia. https://www.rnoh.nhs.uk/services/spinal-cord-injury-centre/clinical-resources-advice/autonomic-dysreflexia' },
    { num: 5, text: 'Solinsky R, et al. Pharmacodynamics and effectiveness of topical nitroglycerin during autonomic dysreflexia. Spinal Cord. 2017;55:911-914. PMID 28585557. Abstract.' },
    { num: 6, text: 'Solinsky R, et al. Safety of a nursing driven protocol for autonomic dysreflexia. J Spinal Cord Med. 2016;39:713-719. PMID 26838482. Abstract.' },
    { num: 7, text: 'Esmail Z, et al. Evaluation of captopril for the management of hypertension in autonomic dysreflexia: a pilot study. Arch Phys Med Rehabil. 2002;83:604-608. PMID 11994798.' },
    { num: 8, text: 'Krassioukov A, et al. Systematic review of the management of autonomic dysreflexia. Arch Phys Med Rehabil. 2009;90:682-695. PMID 19345787. Abstract.' },
    { num: 9, text: 'Wan D, Krassioukov AV. Life-threatening outcomes associated with autonomic dysreflexia. J Spinal Cord Med. 2014;37:2-10. PMID 24090418. Abstract.' },
    { num: 10, text: 'Hirsch A, Krassioukov AV. Death and life-threatening sequelae associated with autonomic dysreflexia revisited. J Spinal Cord Med. 2026. PMID 41770214. Abstract.' },
    { num: 11, text: 'Solinsky R, et al. The fallibility of the T6 neurological level of injury for determining autonomic dysreflexia risk. PM R. 2026. PMID 42948862. Abstract.' },
    { num: 12, text: 'Eldahan KC, Rabchevsky AG. Autonomic dysreflexia after spinal cord injury. Auton Neurosci. 2018;209:59-70. PMID 28506502. PMC5677594.' },
    { num: 13, text: 'Hickey KJ, et al. Prevalence and etiology of autonomic dysreflexia in children with spinal cord injuries. J Spinal Cord Med. 2004;27 Suppl 1:S54-S60. PMID 15503704. Abstract.' },
    { num: 14, text: 'ACOG Committee Opinion 808: Obstetric management of patients with spinal cord injuries. Obstet Gynecol. 2020;135:e230-e236. PMID 32332418. Abstract.' },
    { num: 15, text: 'CIALIS (tadalafil) prescribing information, FDA. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bcd8f8ab-81a2-4891-83db-24a0b0e25895' },
    { num: 16, text: 'VIAGRA (sildenafil) prescribing information, FDA.' },
    { num: 17, text: 'Avanafil prescribing information, FDA.' },
    { num: 18, text: 'Baclofen injection (intrathecal) prescribing information, FDA.' },
    { num: 19, text: 'Labetalol hydrochloride injection prescribing information, FDA.' },
    { num: 20, text: 'Nicardipine hydrochloride injection prescribing information, FDA.' },
    { num: 21, text: 'Captopril prescribing information, FDA (boxed warning: fetal toxicity).' },
    { num: 22, text: 'Pasquina PF, et al. Beta blockade in the treatment of autonomic dysreflexia: a case report and review. Arch Phys Med Rehabil. 1998;79:582-584. PMID 9596403. Abstract.' },
    { num: 23, text: 'Hubbard ME, et al. Posterior reversible encephalopathy syndrome secondary to autonomic dysreflexia. J Spinal Cord Med. 2021;44:606-612. PMID 31140946. Abstract.' },
    { num: 24, text: 'Fugate JE, Rabinstein AA. Posterior reversible encephalopathy syndrome. Lancet Neurol. 2015;14:914-925. PMID 26184985. Abstract.' },
    { num: 25, text: 'Lenders JW, et al. Pheochromocytoma and paraganglioma: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2014;99:1915-1942. PMID 24893135. Abstract.' },
    { num: 26, text: 'Dunkley EJ, et al. The Hunter Serotonin Toxicity Criteria. QJM. 2003;96:635-642. PMID 12925718. Abstract.' },
    { num: 27, text: 'Bateman AM, Goldish GD. Autonomic dysreflexia in multiple sclerosis. J Spinal Cord Med. 2002;25:40-42. PMID 11939465. Abstract.' },
    { num: 28, text: 'Furlan JC. Autonomic dysreflexia following acute myelitis due to neuromyelitis optica. Mult Scler Relat Disord. 2018;23:1-3. PMID 29689472. Abstract.' },
    { num: 29, text: 'Lucci VM, et al. Lidocaine lubricant during bowel care after spinal cord injury: randomised trial. Spinal Cord. 2020;58:430-440. PMID 31767947. Abstract.' },
    { num: 30, text: 'Gray K, et al. Local analgesics to reduce autonomic dysreflexia: a systematic review. Spinal Cord. 2023;61:1-7. PMID 35962043. Abstract.' },
    { num: 31, text: 'Solinsky R. Autonomic dysreflexia: current pharmacologic management. PM R. 2023;15:1519-1523. PMID 37545115. PMC10841367.' },
    { num: 32, text: 'Saliba E, et al. Autonomic dysreflexia with neuraxial labor analgesia among women with spinal cord injury. Int J Obstet Anesth. 2026. PMID 43138909. Abstract.' },
];
