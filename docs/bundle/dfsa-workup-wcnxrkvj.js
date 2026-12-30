import"./shared-yfkerqfw.js";var a=[{text:"URGENT: GHB undetectable after 6h blood, 12h urine - collect IMMEDIATELY",nodeId:"dfsa-start"},{text:"Gray-top tube (NaF/KOx) for GHB preservation - prevents in vitro production",nodeId:"dfsa-collect-urgent"},{text:"Standard hospital drug screens MISS most DFSA drugs - send to forensic lab",nodeId:"dfsa-panel-select"},{text:"Maintain chain of custody: label, seal tamper-evident, document all transfers",nodeId:"dfsa-collect-urgent"},{text:"Patient can consent to exam/specimens independently of police report",nodeId:"dfsa-consent-intro"},{text:"Place clothing in PAPER bags (NOT plastic - degrades DNA)",nodeId:"dfsa-clothing"},{text:"SANE nurse if available (higher prosecution rates, better evidence)",nodeId:"dfsa-sane-check"},{text:"STI prophylaxis: ceftriaxone 500mg IM (1 g if ≥150 kg) + doxycycline 100mg BID x7d + metronidazole 500mg BID x7d (women only)",nodeId:"dfsa-sti-prophylaxis"},{text:"Emergency contraception: ulipristal 30mg preferred (effective up to 5 days)",nodeId:"dfsa-pregnancy-prophylaxis"},{text:"Hair collection at 4-6 weeks detects all DFSA agents if >5 days post-assault",nodeId:"dfsa-collect-late"}],b=[{id:"dfsa-start",type:"info",module:1,title:"Drug-Facilitated Sexual Assault — ED Workup",body:`[DFSA Steps Summary](#/info/dfsa-steps)

**This consult is TIME-DRIVEN.** Detection windows for DFSA agents are narrow — GHB is undetectable after **6 hours in blood** and **12 hours in urine.**

Standard hospital drug screens **miss most DFSA drugs.** Forensic specimens must go to a state crime lab or forensic reference laboratory.

[Drug Detection Windows](#/info/dfsa-detection-windows) — full reference table
[Forensic Specimen Guide](#/info/dfsa-specimen-guide) — tube types, volumes, chain of custody`,citation:[1,9,12,14],next:"dfsa-red-flags",summary:"Drug-facilitated sexual assault: time-sensitive evidence collection — compassionate, trauma-informed approach"},{id:"dfsa-red-flags",type:"info",module:1,title:"Clinical Red Flags for DFSA",body:`Suspect drug facilitation when **any** of the following are present:

• Amnesia disproportionate to reported alcohol intake
• Unexplained injuries or soreness (especially genital/anal)
• Intermittent consciousness or "blackout" periods
• Waking undressed or in unfamiliar location
• Uncertain whether sexual contact occurred
• Witnesses describe sudden incapacitation
• Residual sedation, confusion, or ataxia on presentation
• Reported unusual taste in drink

**75% of DFSA cases involve multiple substances** — polydrug facilitation is the norm, not the exception.`,citation:[1,3,12],next:"dfsa-stabilize",summary:"Clinical Red Flags for DFSA — review key clinical information before proceeding"},{id:"dfsa-stabilize",type:"question",module:1,title:"Medical Stability",body:`Assess vitals, GCS, and perform trauma assessment.

**Check for:**
• Strangulation signs (petechiae, voice changes, neck tenderness)
• Genital/anal trauma
• Bite marks
• Defensive injuries (forearms, hands)
• Residual drug effects (sedation, respiratory depression)

Is the patient medically stable?`,citation:[6,12],options:[{label:"Stable",description:"Vitals normal, GCS 15, no acute injuries requiring intervention",next:"dfsa-time-since"},{label:"Unstable — Stabilize First",description:"Respiratory depression, altered mental status, hemodynamic instability, or significant trauma",next:"dfsa-unstable-result",urgency:"critical"}],summary:"Medical Stability — assess clinical status to guide next management decision"},{id:"dfsa-unstable-result",type:"result",module:1,title:"Medical Stabilization Required",body:`Address life threats before forensic workup.

**Preserve evidence while stabilizing:**
• Place clothing in **paper bags** (NOT plastic)
• Minimize bathing, oral care, and voiding if safely possible
• Delay urinary catheter and rectal exam if not emergently needed
• If intubation required, save ET tube for toxicology
• Document all injuries encountered during resuscitation

Once stable, return to this consult for forensic workup.`,recommendation:"Stabilize medically. Preserve clothing and minimize contamination. Forensic specimens can be collected after stabilization — but every hour of delay narrows detection windows.",confidence:"definitive",citation:[6,12],summary:"Medical Stabilization Required — determine disposition and follow-up plan based on clinical findings"},{id:"dfsa-time-since",type:"question",module:1,title:"Time Since Assault",body:`**Critical branch point.** Detection windows are substance-specific but uniformly narrow. GHB has the shortest window (4-6h blood, 3-12h urine).

When did the assault occur (or when was the patient last known to be well)?`,citation:[1,9],options:[{label:"< 6 hours",description:"GHB still detectable in blood — COLLECT IMMEDIATELY",next:"dfsa-consent-intro",urgency:"critical"},{label:"6-12 hours",description:"GHB may still be in urine; most other agents detectable",next:"dfsa-consent-intro",urgency:"urgent"},{label:"12-72 hours",description:"Most agents still detectable in urine; GHB window closed",next:"dfsa-consent-intro"},{label:"72 hours — 5 days",description:"Limited urine panel; some agents persist (cannabinoids, EtG)",next:"dfsa-consent-intro"},{label:"> 5 days",description:"Standard tox unlikely positive — plan hair collection at 4-6 weeks",next:"dfsa-consent-intro"}],summary:"Time Since Assault — assess clinical status to guide next management decision"},{id:"dfsa-consent-intro",type:"info",module:2,title:"Informed Consent Framework",body:`The patient has the right to consent to **each element independently:**

• Forensic medical examination
• Injury photography
• Specimen collection (blood, urine, hair)
• Law enforcement notification
• Release of evidence to police

**The patient does NOT need to file a police report** to receive a forensic exam or have specimens collected. Specimens can be held by the hospital or crime lab.

[VAWA Protections](#/info/dfsa-vawa) — federal rights for sexual assault survivors

**Capacity assessment:** Can the patient understand the risks, benefits, and alternatives? If residual sedation is impairing capacity, proceed with time-critical specimen collection while documenting clinical rationale.`,citation:[5,6,8],next:"dfsa-consent-exam",summary:"Informed Consent Framework — review key clinical information before proceeding"},{id:"dfsa-consent-exam",type:"question",module:2,title:"Consent for Forensic Examination?",body:`Explain the forensic exam process. Remind the patient they may **decline any component at any time** and can stop the exam at any point.

Does the patient consent to a forensic examination?`,citation:[5,6],options:[{label:"Yes — Consents to exam",description:"Proceed with forensic examination and evidence collection",next:"dfsa-consent-specimens"},{label:"Declines examination",description:"Patient does not want forensic exam — still offer prophylaxis and support",next:"dfsa-decline-exam"}],summary:"Consent for Forensic Examination? — assess clinical status to guide next management decision"},{id:"dfsa-decline-exam",type:"info",module:2,title:"Exam Declined — Still Offer Services",body:`Even without a forensic exam, offer all of the following:

• **STI prophylaxis** (gonorrhea, chlamydia, trichomoniasis)
• **Pregnancy prophylaxis** (emergency contraception)
• **HIV PEP assessment** — [PEP Consult](#/tree/pep)
• **Hepatitis B vaccination** (if unvaccinated)
• **Safety assessment** — is it safe to discharge?
• **Victim advocacy referral**

Consider offering **urine collection for toxicology** — the patient can hold the specimen while deciding whether to involve law enforcement.

[Patient Handout](#/info/dfsa-patient-handout) — follow-up resources and rights`,citation:[5,6,8],next:"dfsa-safe-discharge",summary:"Exam Declined — Still Offer Services — review key clinical information before proceeding"},{id:"dfsa-consent-specimens",type:"question",module:2,title:"Consent for Specimen Collection?",body:`Forensic toxicology specimens include blood and urine (and potentially hair at follow-up).

**Important:** Specimens can be held by the hospital or crime lab — the patient does **NOT** need to file a police report now. They can decide later.

Does the patient consent to forensic specimen collection?`,citation:[6,8],options:[{label:"Yes — Collect specimens",description:"Proceed with forensic blood and urine collection",next:"dfsa-consent-photos"},{label:"Declines specimen collection",description:"Document refusal; inform about future hair collection option",next:"dfsa-no-specimens"}],summary:"Consent for Specimen Collection? — assess clinical status to guide next management decision"},{id:"dfsa-consent-photos",type:"question",module:2,title:"Consent for Injury Photography?",body:`Photo documentation of injuries significantly strengthens forensic evidence.

Does the patient consent to photography of injuries?`,citation:[6],options:[{label:"Yes — Photo documentation",description:"Photograph all visible injuries with scale ruler",next:"dfsa-collection-triage"},{label:"Declines photography",description:"Document injuries with written descriptions only",next:"dfsa-collection-triage"}],summary:"Consent for Injury Photography? — assess clinical status to guide next management decision"},{id:"dfsa-no-specimens",type:"info",module:2,title:"Specimen Collection Declined",body:`Document the refusal in the medical record.

Inform the patient:
• Specimens can be collected up to **5 days** post-assault (limited utility after 72h)
• **Hair collection is possible at 4-6 weeks** post-assault — detects all major DFSA agents
• They may change their mind at any time

Proceed with forensic exam (if consented) and prophylaxis.`,citation:[9,10],next:"dfsa-sane-check",summary:"Specimen Collection Declined — review key clinical information before proceeding"},{id:"dfsa-collection-triage",type:"question",module:3,title:"Specimen Collection Priority",body:`Confirm time since assault to guide specimen priority.

[Drug Detection Windows](#/info/dfsa-detection-windows) — full reference
[Forensic Specimen Guide](#/info/dfsa-specimen-guide) — tube types and volumes

What is the collection time window?`,citation:[1,2,9],options:[{label:"< 6 hours — URGENT",description:"GHB still detectable — collect blood AND urine immediately",next:"dfsa-collect-urgent",urgency:"critical"},{label:"6-12 hours",description:"GHB may persist in urine; blood for other agents",next:"dfsa-collect-6-12",urgency:"urgent"},{label:"12-72 hours",description:"Urine primary, blood secondary",next:"dfsa-collect-12-72"},{label:"72 hours — 5 days",description:"Urine only; limited panel",next:"dfsa-collect-72-5d"},{label:"> 5 days",description:"Plan hair collection at 4-6 weeks",next:"dfsa-collect-late"}],summary:"Specimen Collection Priority — assess clinical status to guide next management decision"},{id:"dfsa-collect-urgent",type:"info",module:3,title:"URGENT: < 6 Hour Collection",body:`**GHB IS STILL DETECTABLE — COLLECT IMMEDIATELY.**

Collect **both** blood and urine before any other forensic procedures:

**Blood:**
• **Gray-top tube (NaF/KOx)** — sodium fluoride preserves GHB, prevents in vitro production
• Lavender-top (EDTA) — standard forensic toxicology
• Additional red-top — clinical labs (BAL, hepatitis, HIV)

**Urine:**
• **First-void specimen** — do NOT discard
• Minimum **50-100 mL** in clean container
• Do NOT use preservative-containing UA cups

**Chain of custody:**
• Label with patient name, DOB, date/time of collection, collector name
• Seal with tamper-evident tape
• Document transfer at every step

[Forensic Specimen Guide](#/info/dfsa-specimen-guide)`,citation:[1,2,6,9],next:"dfsa-panel-select",summary:"URGENT: < 6 Hour Collection — review key clinical information before proceeding"},{id:"dfsa-collect-6-12",type:"info",module:3,title:"6-12 Hour Collection",body:`**GHB may still be detectable in urine** (window up to 12h). Collect urine urgently.

**Urine (priority):**
• First-void specimen, 50-100 mL
• GHB may still be present — time is critical

**Blood:**
• Gray-top (NaF) — GHB unlikely in blood but still collect
• Lavender-top (EDTA) — benzodiazepines, ketamine, zolpidem, opioids still detectable

**Still detectable at 6-12h:**
• Flunitrazepam (Rohypnol) — blood 24-72h
• Ketamine — blood 24-48h
• Zolpidem — blood up to 8h (borderline)
• Benzodiazepines — blood 6-12h
• Antihistamines — blood 24h
• Opioids — blood 24-48h

[Drug Detection Windows](#/info/dfsa-detection-windows)`,citation:[1,9],next:"dfsa-panel-select",summary:"6-12 Hour Collection — review key clinical information before proceeding"},{id:"dfsa-collect-12-72",type:"info",module:3,title:"12-72 Hour Collection",body:`**Urine is the primary specimen.** Blood is secondary but still valuable.

**GHB window is closed.** Focus on:

**Urine (primary — longer windows):**
• Flunitrazepam metabolite (7-aminoflunitrazepam) — up to 72h
• Ketamine/norketamine — up to 96h
• Benzodiazepines — 24-72h depending on agent
• Zolpidem — up to 24h
• Opioids — 48-96h
• Antihistamines — 48-72h
• Alcohol metabolites (EtG/EtS) — up to 80h

**Blood (secondary):**
• Flunitrazepam — up to 72h
• Ketamine — up to 48h
• Opioids — up to 48h

Collect both gray-top and lavender-top blood tubes plus first-void urine.`,citation:[1,9],next:"dfsa-panel-select",summary:"12-72 Hour Collection — review key clinical information before proceeding"},{id:"dfsa-collect-72-5d",type:"info",module:3,title:"72 Hours — 5 Day Collection",body:`**Urine only.** Blood is unlikely to yield results at this interval.

**Still potentially detectable:**
• Cannabinoids — weeks in urine (chronic use)
• EtG/EtS (alcohol metabolite) — up to 80h in urine
• Some benzodiazepines (long-acting) — variable
• Opioids — 48-96h (some agents)
• Ketamine metabolite (norketamine) — up to 96h

Collect first-void urine specimen.

**Plan for hair collection at 4-6 week follow-up** — hair analysis detects ALL major DFSA agents with a much longer window. Discuss this with the patient and document in follow-up plan.`,citation:[9,10],next:"dfsa-panel-select",summary:"72 Hours — 5 Day Collection — review key clinical information before proceeding",skippable:!0},{id:"dfsa-collect-late",type:"info",module:3,title:"> 5 Days Post-Assault",body:`Standard blood and urine toxicology are **unlikely to yield positive results** at this interval.

**Hair collection is the primary option:**
• Collect at **4-6 weeks post-assault** (allows drug to incorporate into hair shaft)
• **Pencil-thickness bundle** from the posterior vertex
• Cut at the scalp — do NOT pluck
• Wrap in aluminum foil, label proximal end
• Send to forensic reference laboratory (NMS Labs, Axiom Testing, RTL)

**Hair detects:**
• GHB, flunitrazepam, ketamine, zolpidem, benzodiazepines, opioids, cannabinoids, antihistamines, and other DFSA agents

Still collect urine if patient presents — some long-acting agents may persist.

Document the plan for hair collection at follow-up.`,citation:[9,10],next:"dfsa-panel-select",summary:"> 5 Days Post-Assault — review key clinical information before proceeding"},{id:"dfsa-panel-select",type:"info",module:4,title:"Forensic Drug Panel",body:`**Hospital drug screens are INADEQUATE for DFSA.**

Standard hospital UDS/immunoassay:
• Does **NOT** detect GHB
• Does **NOT** detect flunitrazepam metabolites at relevant concentrations
• Does **NOT** detect zolpidem, zaleplon, or zopiclone
• Does **NOT** detect ketamine at low facilitative doses
• Is **NOT forensically admissible** — lacks confirmation testing and chain of custody

**Specimens MUST go to a state crime lab or forensic reference laboratory:**
• NMS Labs (Willow Grove, PA)
• Axiom Testing (San Diego, CA)
• Redwood Toxicology Laboratory (Santa Rosa, CA)
• Your state/regional crime lab

These labs use **GC-MS/LC-MS/MS confirmation** per SOFT/ANSI Standard 121.

[SOFT Recommended Panel](#/info/dfsa-soft-panel) — complete analyte list`,citation:[1,2,14],next:"dfsa-hospital-tox",summary:"Forensic Drug Panel — review key clinical information before proceeding"},{id:"dfsa-hospital-tox",type:"question",module:4,title:"Hospital Tox Screen in Parallel?",body:`A hospital tox screen is useful for **clinical management** (e.g., identifying acute intoxication, guiding treatment) but does **NOT replace** the forensic panel.

Order a hospital UDS/serum tox in addition to forensic specimens?`,citation:[1,14],options:[{label:"Yes — Order both",description:"Hospital tox for clinical management + forensic specimens for evidence",next:"dfsa-lab-note"},{label:"Forensic specimens only",description:"Skip hospital tox — no acute clinical indication",next:"dfsa-lab-note"}],summary:"Hospital Tox Screen in Parallel? — assess clinical status to guide next management decision"},{id:"dfsa-lab-note",type:"info",module:4,title:"Lab Ordering & Specimen Handling",body:`**Clinical baseline labs:**
• CBC, CMP
• Urinalysis
• Urine pregnancy test
• Blood alcohol level
• HIV Ag/Ab combo (4th gen)
• Hepatitis B panel (HBsAg, HBsAb, HBcAb)
• Hepatitis C Ab
• RPR/VDRL

**Forensic specimen handling:**
• Label each specimen with patient name, DOB, date/time, collector
• **Seal with tamper-evident tape**
• Complete chain of custody form — document every transfer
• Store refrigerated (NOT frozen) until crime lab pickup
• Contact your state crime lab or forensic reference lab for transport/pickup instructions

**Keep forensic and clinical specimens SEPARATE** — different chain of custody requirements.`,citation:[2,6],next:"dfsa-sane-check",summary:"Lab Ordering & Specimen Handling — review key clinical information before proceeding"},{id:"dfsa-sane-check",type:"question",module:5,title:"SANE Nurse Available?",body:`Is a Sexual Assault Nurse Examiner (SANE) available at your facility or on-call?

SANE-collected evidence is significantly more likely to be admissible and complete. SANE exams have higher prosecution rates than non-SANE exams.`,citation:[6,14],options:[{label:"Yes — SANE available",description:"SANE nurse on-site or en route",next:"dfsa-sane-handoff"},{label:"No SANE available",description:"No SANE at facility or on-call; physician will coordinate exam",next:"dfsa-no-sane"}],summary:"SANE Nurse Available? — assess clinical status to guide next management decision"},{id:"dfsa-sane-handoff",type:"info",module:5,title:"SANE Nurse Handoff",body:`**Your role (ED physician):**
• Medical stabilization
• **Time-critical toxicology specimen collection** (do NOT wait for SANE if <6h)
• Prophylaxis initiation (STI, pregnancy, HIV PEP)
• Clinical lab ordering
• Medical documentation

**SANE role:**
• Forensic evidence collection kit (swabs, combings)
• Detailed injury documentation and photography
• Evidence packaging and chain of custody
• Patient advocacy coordination
• Forensic-specific history taking

**Communicate clearly:** Share time-since-assault, specimens already collected, and any injuries identified during medical exam.`,citation:[6,14],next:"dfsa-clothing",summary:"SANE Nurse Handoff — review key clinical information before proceeding"},{id:"dfsa-no-sane",type:"info",module:5,title:"No SANE Available — Physician-Led Coordination",body:`Contact **RAINN National Sexual Assault Hotline: 1-800-656-4673** for guidance on evidence collection.

**Consider transfer** to a SANE-equipped facility if:
• Patient is medically stable
• Patient consents to transfer
• Transfer will not close critical specimen windows

**If performing evidence collection:**
• Use your facility's sexual assault evidence collection kit
• Follow kit instructions exactly — each step preserves different evidence
• Key components: oral/vaginal/anal swabs, fingernail scrapings, pubic hair combings, dried secretion swabs
• Maintain chain of custody throughout
• Document all findings with body diagrams`,citation:[6,14],next:"dfsa-clothing",summary:"No SANE Available — Physician-Led Coordination — review key clinical information before proceeding",skippable:!0},{id:"dfsa-clothing",type:"info",module:5,title:"Clothing & Physical Evidence",body:`**Clothing evidence handling:**
• Place each item in a **separate PAPER bag** — **NOT plastic** (plastic promotes bacterial growth and degrades DNA evidence)
• If patient is wearing the same clothes as during assault, collect all items
• If patient changed clothes, attempt to obtain original clothing from home/car
• Place paper sheet under patient while undressing to catch trace evidence

**Additional evidence:**
• Fingernail scrapings/cuttings if scratching occurred
• Dried secretion swabs (Wood's lamp can identify)
• Foreign material on skin or clothing
• Bitemark swabs for saliva DNA

**Document everything** — item descriptions, condition, how packaged, chain of custody.`,citation:[6],next:"dfsa-documentation",summary:"Clothing & Physical Evidence — review key clinical information before proceeding",skippable:!0},{id:"dfsa-documentation",type:"info",module:5,title:"Documentation Requirements",body:`**Document in the medical record:**
• **Patient statements in direct quotes** — use their exact words
• Time of presentation and reported time of assault
• All injuries: location, size, color, shape, age estimation
• Specimens collected with date/time of each
• Chain of custody transfers
• Consents obtained and declined
• All providers involved in care

**Critical:** Document **objective findings only.** Do NOT:
• State whether you believe an assault occurred
• Characterize injuries as "consistent with" or "inconsistent with" assault
• Offer opinions on patient credibility
• Include irrelevant social or sexual history

Use body diagrams and measurement scales in all injury documentation.`,citation:[5,6,14],next:"dfsa-prophylaxis-intro",summary:"Documentation Requirements — review key clinical information before proceeding"},{id:"dfsa-prophylaxis-intro",type:"info",module:6,title:"Prophylaxis Overview",body:`Three categories of prophylaxis to address independently:

**1. STI Prophylaxis** — gonorrhea, chlamydia, trichomoniasis
**2. Pregnancy Prophylaxis** — emergency contraception
**3. HIV PEP** — based on exposure risk assessment

Plus: **Hepatitis B vaccination** if unvaccinated.

Each is offered independently — the patient may accept some and decline others.

[STI Prophylaxis Regimens](#/info/dfsa-sti-regimens) — dosing reference`,citation:[4,5,11],next:"dfsa-sti-prophylaxis",summary:"Prophylaxis Overview — review key clinical information before proceeding"},{id:"dfsa-sti-prophylaxis",type:"question",module:6,title:"STI Prophylaxis",body:`**Empiric prophylaxis for gonorrhea, chlamydia, and trichomoniasis:**

• [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500 mg IM × 1** (1 g if ≥150 kg) — gonorrhea
• [Doxycycline](#/drug/doxycycline/sexual assault) **100 mg PO BID × 7 days** — chlamydia
• [Metronidazole](#/drug/metronidazole/sexual assault) **500 mg PO BID × 7 days** — trichomoniasis (women; men: none)

**Cephalosporin allergy alternative:**
Gentamicin 240 mg IM × 1 + Azithromycin 2 g PO × 1
Pregnant + cephalosporin allergy: consult an infectious disease specialist or STD clinical expert. Use gentamicin with caution in pregnancy (risk of neonatal birth defects, nephrotoxicity, or ototoxicity).

Accept STI prophylaxis?`,citation:[4],options:[{label:"Yes — Give STI prophylaxis",description:"Ceftriaxone 500mg IM (1 g if ≥150 kg) + Doxycycline 100mg BID ×7d + Metronidazole 500mg BID ×7d (women only)",next:"dfsa-sti-result"},{label:"Declines STI prophylaxis",description:"Document refusal; repeat STI testing in 1–2 weeks if first tests are negative",next:"dfsa-pregnancy-check"}],summary:"STI Prophylaxis — assess clinical status to guide next management decision"},{id:"dfsa-sti-result",type:"result",module:6,title:"STI Prophylaxis Ordered",body:`**Administer in ED:**
• Ceftriaxone 500 mg IM × 1 (1 g if ≥150 kg)

**Prescribe:**
• Doxycycline 100 mg PO BID × 7 days
• Metronidazole 500 mg PO BID × 7 days (women; men: none)

**Cephalosporin allergy:** Gentamicin 240 mg IM × 1 + Azithromycin 2 g PO × 1
Pregnant + cephalosporin allergy: consult an infectious disease specialist or STD clinical expert. Use gentamicin with caution in pregnancy (risk of neonatal birth defects, nephrotoxicity, or ototoxicity).

**Pregnancy modifications:** Substitute azithromycin 1 g PO × 1 for doxycycline. Metronidazole is safe in pregnancy (CDC 2021).`,recommendation:"Treated today: repeat STI testing only if symptoms. If tests were sent, follow up within 1 week. If first tests are negative and infection in the assailant cannot be ruled out: syphilis serology at 4–6 weeks and 3 months; HIV at 6 weeks and 3 months (on PEP: 4–6 and 12 weeks).",confidence:"definitive",citation:[4],next:"dfsa-pregnancy-check",summary:"STI Prophylaxis Ordered — determine disposition and follow-up plan based on clinical findings"},{id:"dfsa-pregnancy-check",type:"question",module:6,title:"Pregnancy Risk?",body:`Is the patient at risk for pregnancy?

**Risk factors:**
• Reproductive-age female (typically 12-50)
• Not on reliable contraception (IUD, implant, tubal ligation, hysterectomy)
• Vaginal penetration occurred or suspected

Urine pregnancy test should have been collected with baseline labs.`,citation:[5,7],options:[{label:"At risk — Offer EC",description:"Reproductive-age, vaginal exposure, no reliable contraception",next:"dfsa-pregnancy-prophylaxis"},{label:"Not at risk / Not applicable",description:"Reliable contraception, no vaginal exposure, not reproductive age, or male patient",next:"dfsa-hep-b"}],summary:"Pregnancy Risk? — assess clinical status to guide next management decision"},{id:"dfsa-pregnancy-prophylaxis",type:"question",module:6,title:"Emergency Contraception",body:`**Ulipristal acetate (ella)** is preferred — effective up to **5 days** post-exposure with no decrease in efficacy over time.

**Levonorgestrel (Plan B)** is an alternative — most effective within 72h, efficacy decreases with time and higher body weight.

**Copper IUD** is the most effective EC option (>99%) if within 5 days — consider GYN consult for placement.

Select emergency contraception:`,citation:[5,7],options:[{label:"Ulipristal 30 mg PO (Recommended)",description:"ella — effective up to 5 days, preferred agent",next:"dfsa-ec-result"},{label:"Levonorgestrel 1.5 mg PO",description:"Plan B — alternative, best within 72h",next:"dfsa-ec-result"},{label:"Declines EC",description:"Document refusal; recommend pregnancy test at 2 weeks",next:"dfsa-hep-b"}],summary:"Emergency Contraception — assess clinical status to guide next management decision"},{id:"dfsa-ec-result",type:"result",module:6,title:"Emergency Contraception Ordered",body:`**Ulipristal acetate (ella):** 30 mg PO × 1 dose
• Effective up to 120h (5 days) post-exposure
• Progesterone receptor modulator — delays ovulation
• Do NOT take with levonorgestrel — they interfere
• Hormonal contraception can resume 5 days after ulipristal

**Levonorgestrel (Plan B):** 1.5 mg PO × 1 dose
• Most effective within 72h
• Efficacy may decrease if BMI > 25
• Can resume hormonal contraception immediately

**Copper IUD:** Most effective EC (>99%) — GYN consult for placement if within 5 days and patient desires.`,recommendation:"Follow-up pregnancy test at 2 weeks. If positive, early OB referral.",confidence:"recommended",citation:[5,7],next:"dfsa-hep-b",summary:"Emergency Contraception Ordered — determine disposition and follow-up plan based on clinical findings"},{id:"dfsa-hep-b",type:"question",module:6,title:"Hepatitis B Vaccination Status",body:`Is the patient vaccinated against Hepatitis B?

Check HBsAb from baseline labs if available. If immune (HBsAb positive), no further Hep B intervention needed.

**Assailant known HBsAg-positive** and the patient completed the series but never had post-vaccination testing: give one booster dose.`,citation:[4,12],options:[{label:"Vaccinated / Immune",description:"HBsAb positive or documented vaccination series",next:"dfsa-hiv-pep"},{label:"Unvaccinated / Unknown",description:"No documented vaccination or immunity",next:"dfsa-hep-b-result"}],summary:"Hepatitis B Vaccination Status — assess clinical status to guide next management decision"},{id:"dfsa-hep-b-result",type:"info",module:6,title:"Initiate Hepatitis B Vaccine",body:`**Hep B vaccine dose 1 today.** Schedule doses 2 and 3:
• Dose 2: 1–2 months
• Dose 3: 4–6 months

**If source is known HBV-positive:**
• Add **HBIG** (Hepatitis B Immune Globulin) 0.06 mL/kg IM
• Administer at different injection site from vaccine
• HBIG most effective within 24h of exposure; for sexual exposure the effective interval is up to 14 days (7 days for percutaneous exposures)`,citation:[4],next:"dfsa-hiv-pep",summary:"Initiate Hepatitis B Vaccine — review key clinical information before proceeding"},{id:"dfsa-hiv-pep",type:"question",module:6,title:"HIV PEP Assessment",body:`**Offer PEP** (CDC 2025) when the assault included contact with substantial risk of HIV transmission and the assailant has HIV without sustained viral suppression, or HIV status is unknown.

**Substantial risk:**
• Vaginal or anal penetration, receptive or insertive, without a condom
• Blood, semen or visibly bloody fluid on a mucous membrane or non-intact skin

**Not routinely recommended:**
• Oral-genital contact only (consider with trauma, blood, non-intact mucosa or high viral load)
• Assailant with sustained viral suppression
• No substantial-risk contact

For full HIV PEP evaluation including regimen selection and follow-up:
[PEP Consult](#/tree/pep)`,citation:[11],options:[{label:"Substantial risk — Start PEP",description:"Vaginal or anal penetration, or blood or semen on mucosa; assailant HIV-positive or unknown",next:"dfsa-hiv-pep-result"},{label:"Not indicated / Declines",description:"No substantial-risk contact, or patient declines PEP after counseling",next:"dfsa-safe-discharge"}],summary:"HIV PEP Assessment — assess clinical status to guide next management decision"},{id:"dfsa-hiv-pep-result",type:"info",module:6,title:"HIV PEP — Initiate Now",body:`**PEP must be started within 72 hours** of exposure — ideally within 24 hours (CDC 2025). Earlier is better.

For full PEP workup including regimen selection, baseline labs, and 28-day follow-up schedule:

[PEP Consult](#/tree/pep)

**Key points:**
• Preferred regimen (CDC 2025): Biktarvy (BIC/TAF/FTC) × 28 days, or dolutegravir + (TAF or TDF)/(FTC or 3TC)
• Start ASAP — do not delay for source testing
• Baseline: HIV Ag/Ab, creatinine, AST, ALT, Hep B serology, HCV Ab, pregnancy test
• Give the full 28 days, or a 3–5 day starter pack with a prescription for the rest
• Follow-up HIV Ag/Ab plus HIV RNA at 4-6 weeks and 12 weeks`,citation:[11],next:"dfsa-safe-discharge",summary:"HIV PEP — Initiate Now — review key clinical information before proceeding"},{id:"dfsa-safe-discharge",type:"question",module:6,title:"Safe Discharge Assessment",body:`Screen for ongoing safety concerns before discharge.

**Assess:**
• Is the assailant known to the patient?
• Does the patient share housing with the assailant?
• Does the patient have a safe place to go tonight?
• Is there an ongoing threat?
• Are there children at risk?
• Does the patient have access to transportation?`,citation:[5,6],options:[{label:"Safe to discharge",description:"Patient has safe housing, no ongoing threat, support available",next:"dfsa-disposition"},{label:"Safety concerns identified",description:"Assailant has access, no safe housing, or ongoing threat",next:"dfsa-unsafe-dispo",urgency:"urgent"}],summary:"Safe Discharge Assessment — assess clinical status to guide next management decision"},{id:"dfsa-unsafe-dispo",type:"info",module:6,title:"Unsafe Discharge — Safety Resources",body:`**Activate safety resources:**

• **Social work consult** — immediate
• **Victim advocacy** — contact your facility's advocate or RAINN: **1-800-656-4673**
• **Domestic violence shelter referral** — National DV Hotline: **1-800-799-7233**
• **Safety planning** — develop specific plan with patient and advocate
• **Law enforcement notification** — if patient consents and immediate threat exists

**If no safe discharge option:**
• Consider social admit for observation
• Coordinate with advocacy for emergency housing
• Do **NOT** discharge to an environment where the assailant has access

Document all safety concerns and resources activated.`,citation:[5,6],next:"dfsa-disposition",summary:"Unsafe Discharge — Safety Resources — review key clinical information before proceeding"},{id:"dfsa-disposition",type:"result",module:6,title:"Disposition & Follow-Up",body:`[Patient Handout](#/info/dfsa-patient-handout) — shareable follow-up guide with resources

**Follow-up schedule:**
• **Within 24 hours (on PEP):** confirm medication access, tolerability and adherence
• **Within 1 week (tests sent):** review results
• **1-2 weeks:** STI testing only if not treated and first tests negative, or symptoms
• **2 weeks:** pregnancy test
• **4-6 weeks:** HIV Ag/Ab plus HIV RNA (on PEP), syphilis serology, hair specimen if planned
• **6 weeks:** HIV test (not on PEP)
• **12 weeks:** HIV test (on PEP: final Ag/Ab plus RNA), syphilis serology
• **Hep B vaccine:** doses 2 and 3 at 1-2 and 4-6 months

Repeat HIV and syphilis tests apply when first tests are negative and infection in the assailant cannot be ruled out.

**Resources:**
• **RAINN:** 1-800-656-4673 (24/7 hotline)
• **National DV Hotline:** 1-800-799-7233
• **Crisis Text Line:** Text HOME to 741741
• Local victim advocacy organization
• Follow-up with PCP or GYN

**Medication follow-up:**
• Complete doxycycline 7-day course (if STI prophylaxis given)
• Complete PEP 28-day course (if HIV PEP initiated)
• Hep B vaccine doses 2 and 3 (if initiated)`,recommendation:"Ensure patient leaves with: written follow-up schedule, advocacy contact information, medication instructions, and patient handout. Arrange transportation. Coordinate warm handoff to victim advocacy before discharge.",confidence:"recommended",citation:[4,5,6,12,13],summary:"Disposition & Follow-Up — determine disposition and follow-up plan based on clinical findings"}],c=["Initial Assessment","Consent & Safety","Specimen Collection","Drug Panel Selection","SANE & Forensic Exam","Prophylaxis & Disposition"],d=[{num:1,text:"LeBeau MA, Andollo W, Hearn WL, et al. Recommendations for Toxicological Investigations of Drug-Facilitated Sexual Assaults. J Forensic Sci. 2011;56(5):1175-1179."},{num:2,text:"Society of Forensic Toxicologists (SOFT) / ANSI ASB Standard 121. Forensic Toxicology Laboratory Guidelines. 2022."},{num:3,text:"Du Mont J, Macdonald S, Rotbard N, et al. Drug-Facilitated Sexual Assault in Ontario, Canada: Toxicological and DNA Findings. J Forensic Leg Med. 2010;17(6):333-338."},{num:4,text:"Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187."},{num:5,text:"ACOG Committee Opinion No. 777. Sexual Assault. Obstet Gynecol. 2019;133(4):e296-e302."},{num:6,text:"US Department of Justice, Office on Violence Against Women. A National Protocol for Sexual Assault Medical Forensic Examinations: Adults/Adolescents. 2nd ed. 2013."},{num:7,text:"Glassman LW, Lara-Torre E. Emergency Contraception. StatPearls. Updated 2024."},{num:8,text:"Violence Against Women Reauthorization Act of 2013, 42 USC §3796gg-4."},{num:9,text:"Hurley M, Parker H, Wells DL. The Epidemiology of Drug Facilitated Sexual Assault. J Clin Forensic Med. 2006;13(4):181-185."},{num:10,text:"Juhascik MP, Negrusz A, Faugno D, et al. An Estimate of the Proportion of Drug-Facilitation of Sexual Assault in Four U.S. Localities. J Forensic Sci. 2007;52(6):1396-1400."},{num:11,text:"Centers for Disease Control and Prevention. Antiretroviral Postexposure Prophylaxis After Sexual, Injection-Drug Use, or Other Nonoccupational Exposure to HIV — United States, 2025. MMWR Recomm Rep. 2025;74(1):1-56."},{num:12,text:"Linden JA. Clinical Practice: Care of the Adult Patient After Sexual Assault. N Engl J Med. 2011;365(9):834-841."},{num:13,text:"RAINN (Rape, Abuse & Incest National Network). What to Expect at the Hospital. https://www.rainn.org/articles/rape-kit. 2024."},{num:14,text:"American College of Emergency Physicians. Evaluation and Management of the Sexually Assaulted or Sexually Abused Patient. 2nd ed. Dallas, TX: ACEP; 2013."}];export{b as DFSA_WORKUP_NODES,c as DFSA_WORKUP_MODULE_LABELS,a as DFSA_WORKUP_CRITICAL_ACTIONS,d as DFSA_WORKUP_CITATIONS};
