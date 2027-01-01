import"./shared-bhdkw3cb.js";var e=[{id:"vex-start",type:"info",module:1,title:"Peripheral Vasopressor Extravasation Rescue",body:`[Extravasation Rescue Steps](#/info/vex-steps)

Use this pathway for suspected extravasation from peripheral norepinephrine, epinephrine, phenylephrine, dopamine, vasopressin, or mixed vasopressor infusions.

Immediate priorities:
- Stop the infusion immediately
- Leave the catheter in place initially
- Disconnect tubing and aspirate residual drug through the catheter
- Do not flush the line
- Notify pharmacy/clinician lead and obtain antidote kit
- Assess for ischemia, compartment risk, and hand/foot involvement

Phentolamine is the labeled antidote for norepinephrine extravasation and is commonly used for alpha-adrenergic vasopressor injury. Vasopressin-mediated injury is not alpha-mediated; do not assume phentolamine will reverse isolated vasopressin extravasation.`,citation:[1,2],next:"vex-recognize",summary:"Stop infusion, leave catheter, aspirate, do not flush, and assess ischemia immediately.",safetyLevel:"critical"},{id:"vex-recognize",type:"question",module:1,title:"Recognition",body:`What is present at the infusion site?

Concerning findings include pain, blanching, cool skin, swelling, mottling, delayed capillary refill, numbness, paresthesia, tense compartments, blistering, or rapidly expanding discoloration.

Related: [Compartment Syndrome consult](#/tree/compartment-syndrome)`,options:[{label:"Possible extravasation, no ischemia",description:"Swelling, pain, erythema, or infiltration without blanching/coolness/neurovascular deficit",next:"vex-immediate",urgency:"urgent"},{label:"Ischemia or neurovascular concern",description:"Blanching, coolness, poor capillary refill, severe pain, numbness, hand/foot involvement",next:"vex-ischemia",urgency:"critical"},{label:"Necrosis, blistering, or compartment concern",description:"Skin breakdown, tense compartments, progressive pain, motor/sensory deficit",next:"vex-surgery",urgency:"critical"}],citation:[2],summary:"Severity is determined by perfusion, neurovascular findings, location, and progression."},{id:"vex-immediate",type:"info",module:1,title:"Immediate Nonpharmacologic Rescue",body:`Perform these steps before antidote infiltration.

1. Stop vasopressor infusion immediately.
2. Leave catheter in place initially.
3. Disconnect tubing and aspirate residual drug from the catheter.
4. Do not flush.
5. Remove catheter after aspiration unless pharmacy/toxicology directs otherwise.
6. Elevate the extremity.
7. Apply dry warm compresses for vasopressor extravasation.
8. Mark borders, photograph when allowed by policy, and document neurovascular exam.
9. Do not wait for steps 2-8 to restore the pressor: in parallel with step 1, a second team member establishes alternate IV/IO/central access and restarts the vasopressor through a functional line. Confirm BP is supported before phentolamine is given.

Avoid cold compresses for vasopressor extravasation because additional vasoconstriction may worsen ischemia.`,citation:[1,2],next:"vex-agent",summary:"Stop, aspirate, avoid flushing, warm compress, elevate, document, and move pressor access.",safetyLevel:"critical"},{id:"vex-ischemia",type:"info",module:1,title:"Ischemia Present",body:`Treat as time-sensitive limb/skin ischemia.

Do now:
- Perform the [immediate rescue steps](#/info/vex-steps)
- Obtain [Phentolamine](#/drug/phentolamine/vasopressor extravasation) if alpha-adrenergic vasopressor involved
- Escalate early to pharmacy, toxicology/poison center, and surgery/plastics for hand, foot, large-volume, delayed, or progressive ischemia
- Reassess pain, color, temperature, capillary refill, sensation, motor function, and pulses every 15-30 minutes initially

Do not delay surgical consultation for progressive ischemia while waiting to see whether pharmacologic treatment works.`,citation:[1,2,3],next:"vex-agent",summary:"Ischemia requires antidote plus early surgery/plastics escalation when location or progression is concerning.",safetyLevel:"critical"},{id:"vex-surgery",type:"result",module:1,title:"Surgical / Plastics Escalation",body:`Necrosis, blistering, tense compartments, progressive ischemia, or neurovascular deficit requires immediate specialist involvement.

Parallel actions:
- Continue local rescue and antidote steps when appropriate
- Consult surgery/plastics/hand surgery based on location
- Consider compartment pressure assessment if exam suggests compartment syndrome
- Continue systemic resuscitation and alternative vasopressor access
- Document serial neurovascular exams and response to interventions`,recommendation:"Escalate immediately for necrosis, blistering, compartment concern, or progressive ischemia.",confidence:"recommended",citation:[2,3],summary:"Progressive ischemia or tissue injury is not a watch-and-wait problem.",safetyLevel:"critical"},{id:"vex-agent",type:"question",module:2,title:"Which Vasopressor Extravasated?",body:"Choose the best match. If mixed infusion or uncertain, treat as alpha-adrenergic until clarified with pharmacy/toxicology.",options:[{label:"Alpha-adrenergic pressor",description:"Norepinephrine, epinephrine, phenylephrine, dopamine, metaraminol",next:"vex-phentolamine",urgency:"critical"},{label:"Vasopressin alone",description:"V1-mediated vasoconstrictor; phentolamine is not mechanistically specific",next:"vex-vasopressin",urgency:"urgent"},{label:"Unknown or mixed pressors",description:"Treat as alpha-adrenergic while clarifying with pharmacy",next:"vex-phentolamine",urgency:"critical"}],citation:[1,2],summary:"Alpha-adrenergic injury favors phentolamine; isolated vasopressin requires extra caution."},{id:"vex-phentolamine",type:"question",module:2,title:"Phentolamine Protocol",body:`**Use for norepinephrine/epinephrine/phenylephrine/dopamine extravasation with ischemic risk.**

Dose:
- [Phentolamine](#/drug/phentolamine/vasopressor extravasation) **Adults:** 5-10 mg diluted in 10 mL normal saline. **Children:** 0.1-0.2 mg/kg, diluted to 0.5 mg/mL in normal saline (dopamine labeling caps the pediatric dose at 10 mg; RCH Melbourne caps it at 5 mg). Never give the adult dose to an infant or child
- Infiltrate subcutaneously/intradermally throughout the affected area using small aliquots
- Use a small-gauge needle and inject around the margins and through the ischemic field
- Best as soon as possible; DailyMed labeling specifies treatment within 12 hours for norepinephrine extravasation

Expected response:
- Local hyperemia and improved perfusion may occur rapidly when alpha-mediated vasoconstriction is reversed
- Continue serial neurovascular checks even if color improves

Cautions:
- Hypotension/tachycardia possible, especially with large dose or systemic absorption
- Label contraindications: MI or history of MI, coronary insufficiency, angina, or other evidence of coronary artery disease. MI, cerebrovascular spasm and cerebrovascular occlusion have been reported, usually with marked hypotension. In these patients weigh tissue loss against cardiac risk, use the lowest effective dose, and monitor BP and ECG
- Do not delay surgical consultation for progressive ischemia

Is phentolamine available?`,options:[{label:"Phentolamine available",description:"Infiltrate phentolamine as above, then reassess perfusion",next:"vex-reassess",urgency:"critical"},{label:"Phentolamine unavailable",description:"See reported alternatives (terbutaline, topical nitroglycerin)",next:"vex-alternatives",urgency:"urgent"}],citation:[1,2],treatment:{firstLine:{drug:"Phentolamine",dose:"5-10 mg diluted in 10 mL normal saline",route:"Local infiltration",frequency:"Once; repeat only with toxicology/pharmacy direction",duration:"Use as soon as possible, ideally immediately",notes:"Labeled for norepinephrine extravasation; commonly used for alpha-adrenergic vasopressor extravasation."},monitoring:"Serial local perfusion exam, pain, capillary refill, sensation, motor function, pulses, systemic BP/HR."},summary:"Phentolamine 5-10 mg in 10 mL NS, infiltrated locally, is the main antidote for alpha-pressor extravasation.",safetyLevel:"critical"},{id:"vex-alternatives",type:"info",module:2,title:"If Phentolamine Is Unavailable",body:`Evidence is limited and largely case-based. Use local policy and pharmacy/toxicology guidance.

Adult alternatives described in the literature:
- [Terbutaline](#/drug/terbutaline/vasopressor extravasation) 1 mg diluted in 10 mL normal saline, infiltrated subcutaneously around the affected area
- [Nitroglycerin](#/drug/nitroglycerin/vasopressor extravasation) 2% ointment topically over the ischemic area; avoid if hypotension or recent PDE-5 inhibitor exposure
- Continue warm compresses, elevation, and serial reassessment

Pediatric/infant caution:
- Avoid extrapolating adult terbutaline infiltration without pediatric pharmacy/toxicology input
- Topical nitroglycerin has been used, but systemic hypotension/methemoglobinemia risk requires monitoring

Phentolamine remains preferred when available for alpha-adrenergic vasopressor injury.`,citation:[3,4],next:"vex-reassess",summary:"If phentolamine is unavailable, terbutaline and topical nitroglycerin are reported alternatives with limited evidence.",safetyLevel:"warning"},{id:"vex-vasopressin",type:"info",module:2,title:"Vasopressin-Specific Nuance",body:`Isolated vasopressin extravasation is V1-receptor mediated, not alpha-adrenergic. Phentolamine is not a direct reversal agent for vasopressin.

Recommended approach:
- Perform immediate nonpharmacologic rescue steps
- Stop infusion, aspirate, do not flush, elevate, warm compress
- Restart vasopressin/pressors through reliable alternate access
- Consult pharmacy/toxicology early if ischemia is present
- Consider topical nitroglycerin or local vasodilator strategy only per institutional protocol and patient hemodynamics
- Escalate early to surgery/plastics/hand surgery for progressive ischemia, hand/foot involvement, blistering, necrosis, or neurovascular deficit

If vasopressin was co-infused with norepinephrine/epinephrine/phenylephrine, treat as mixed alpha-adrenergic exposure and consider phentolamine.`,citation:[2,3],next:"vex-reassess",summary:"Isolated vasopressin injury is not alpha-mediated; use rescue steps and early expert escalation for ischemia.",safetyLevel:"warning"},{id:"vex-reassess",type:"question",module:3,title:"Reassess After Rescue",body:`Reassess after local treatment and warm compresses.

Check:
- Pain
- Skin color and temperature
- Capillary refill
- Motor/sensory function
- Pulses/Doppler when relevant
- Borders of swelling/discoloration`,options:[{label:"Perfusion improving",description:"Color, pain, capillary refill, and neurovascular exam improving",next:"vex-monitor"},{label:"Persistent ischemia",description:"Blanching/coolness/poor refill persists after initial rescue",next:"vex-repeat-escalate",urgency:"critical"},{label:"Worsening or tissue injury",description:"Blisters, necrosis, increasing pain, neurologic deficit, tense compartments",next:"vex-surgery",urgency:"critical"}],citation:[2],summary:"Response is judged by serial perfusion and neurovascular exams, not a single look."},{id:"vex-repeat-escalate",type:"info",module:3,title:"Persistent Ischemia",body:`If ischemia persists:

- Confirm the vasopressor has been moved to reliable alternate access
- Verify antidote reached the entire affected area
- Continue dry warm compresses and elevation
- Call poison center/toxicology and pharmacy if not already involved
- Consult surgery/plastics/hand surgery early for distal extremity, large-volume, delayed presentation, or progression
- Consider additional local vasodilator strategy only with specialist/pharmacy direction

Do not repeatedly infiltrate medications without a clear plan for dose, territory, and monitoring.`,citation:[2,3],next:"vex-monitor",summary:"Persistent ischemia needs expert escalation and serial exams; avoid blind repeated infiltration.",safetyLevel:"critical"},{id:"vex-monitor",type:"info",module:3,title:"Monitoring / Documentation",body:`Document and trend:

- Vasopressor, concentration, estimated volume, time of recognition
- IV location, catheter size, ultrasound-guided or not
- Symptoms and exam at recognition
- Borders marked and photos per policy
- Antidote dose, dilution, time, and infiltration field
- Serial neurovascular exam every 15-30 minutes initially until clearly stable, then per local protocol
- Pain control and wound-care instructions

High-risk sites:
- Hand, wrist, foot, ankle, antecubital fossa with large swelling, central-line attempt sites, genital/perineal areas
- Any site with neurologic deficit, tense compartments, or impaired baseline perfusion`,citation:[2],next:"vex-disposition",summary:"Serial neurovascular exams and documentation are part of the treatment."},{id:"vex-disposition",type:"question",module:4,title:"Disposition / Follow-Up",body:"What is the current clinical course?",citation:[2],options:[{label:"Resolved or clearly improving",description:"Perfusion normalizing, pain controlled, no neurovascular deficit",next:"vex-observe"},{label:"Persistent abnormal exam",description:"Ongoing pain, color change, swelling, or equivocal perfusion",next:"vex-admit-consult",urgency:"urgent"},{label:"Progressive ischemia/tissue injury",description:"Worsening pain, coolness, blistering, necrosis, sensory/motor deficit",next:"vex-surgery",urgency:"critical"}],summary:"Disposition depends on trajectory and neurovascular stability."},{id:"vex-observe",type:"result",module:4,title:"Improving After Rescue",body:`Continue observation until the site remains stable and perfusion is clearly normalizing.

Before leaving ED/ICU handoff:
- Document stable/improving exam
- Ensure alternate vasopressor access is secure
- Provide local wound instructions and escalation triggers
- Arrange follow-up/wound check if any residual injury remains

Escalation triggers after initial improvement:
- Recurrent pain or blanching
- Increasing swelling
- Blistering or skin breakdown
- Numbness, weakness, or decreased capillary refill`,recommendation:"Observe until stable, document serial improvement, and arrange follow-up if residual injury remains.",confidence:"recommended",citation:[2],summary:"Improvement still requires observation and documented stability."},{id:"vex-admit-consult",type:"result",module:4,title:"Persistent Abnormal Exam",body:`Persistent pain, swelling, color change, or equivocal perfusion after rescue should not be discharged without a plan.

Recommended actions:
- Continue serial neurovascular checks
- Involve pharmacy/toxicology and surgery/plastics/hand surgery based on site
- Consider admission/observation for distal extremity involvement or unreliable follow-up
- Provide wound care and clear return precautions
- Reassess need for ongoing peripheral vasopressor strategy`,recommendation:"Observe or admit with specialist input when exam remains abnormal after initial rescue.",confidence:"recommended",citation:[2,3],summary:"Persistent abnormal perfusion or pain needs observation and specialist input."},{id:"vex-stop",type:"result",module:4,title:"STOP: High-Risk Extravasation",body:`Stop and escalate immediately if any are present:

- Hand, foot, genital/perineal, or large-volume extravasation
- Blanching/coolness with poor capillary refill
- Numbness, weakness, severe pain, or tense compartments
- Blistering, necrosis, or rapidly expanding skin changes
- Delayed recognition with ongoing ischemia
- Need for ongoing high-dose peripheral vasopressors without reliable access

Do not rely on antidote alone for progressive ischemia.`,recommendation:"Escalate to pharmacy/toxicology and surgery/plastics/hand surgery immediately for high-risk features.",confidence:"recommended",citation:[2,3],summary:"High-risk extravasation requires immediate escalation, not routine observation.",safetyLevel:"critical"}],i=[{text:"Stop infusion, leave catheter initially, aspirate residual drug, and do not flush.",nodeId:"vex-immediate"},{text:"Alpha-adrenergic vasopressor extravasation: phentolamine 5-10 mg in 10 mL NS infiltrated locally.",nodeId:"vex-phentolamine"},{text:"Use dry warm compresses and elevation; avoid cold compresses for vasopressor ischemia.",nodeId:"vex-immediate"},{text:"Isolated vasopressin injury is not alpha-mediated; phentolamine is not a direct reversal agent.",nodeId:"vex-vasopressin"},{text:"Progressive ischemia, neurovascular deficit, blistering, necrosis, or compartment concern needs immediate specialist escalation.",nodeId:"vex-stop"}],n=[{num:1,text:"DailyMed. Phentolamine Mesylate for Injection prescribing information. Hikma Pharmaceuticals USA Inc. Revised May 2022. https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=ed6c506c-5535-4b7c-ae1a-d63f09d796c9"},{num:2,text:"Chen G, Shen C, Pan C, et al. Summary of best evidence for safe management of vasopressors through peripheral intravenous catheters. BMC Nurs. 2025;24:1000. doi:10.1186/s12912-025-03635-3. PMID:40745303."},{num:3,text:"Plum M, Moukhachen O. Alternative Pharmacological Management of Vasopressor Extravasation in the Absence of Phentolamine. P T. 2017;42(9):581-592. PMID:28890646; PMCID:PMC5565133."},{num:4,text:"Shrestha N, Acharya U, Shrestha PS, et al. Topical nitroglycerin for management of peripheral extravasation of vasopressors: a case report. Oxf Med Case Reports. 2020;2020(8):omaa066. doi:10.1093/omcr/omaa066."}],a=e.length,t=["Recognize","Antidote","Reassess","Disposition"];export{a as VASOPRESSOR_EXTRAVASATION_NODE_COUNT,e as VASOPRESSOR_EXTRAVASATION_NODES,t as VASOPRESSOR_EXTRAVASATION_MODULE_LABELS,i as VASOPRESSOR_EXTRAVASATION_CRITICAL_ACTIONS,n as VASOPRESSOR_EXTRAVASATION_CITATIONS};
