import"./shared-qbsgwmgy.js";var a=[{text:"Universal screening is standard of care - use C-SSRS screening tool for all behavioral health presentations",nodeId:"sui-cssrs"},{text:"Recent behavior (Q6), intent (Q4), or planning (Q5) = HIGH RISK - immediate 1:1 observation and psych consult",nodeId:"sui-high-risk"},{text:"Lethal means counseling: firearms account for 50% of suicides - temporary storage outside home saves lives",nodeId:"sui-lethal-means"},{text:"Stanley-Brown Safety Planning: create WITH the patient collaboratively, not FOR them",nodeId:"sui-safety-plan"},{text:"ALL discharge criteria must be met: safety plan completed, means restricted, support person present, follow-up within 72h",nodeId:"sui-discharge-criteria"},{text:"Suicide within 7 days of ED discharge is now a Joint Commission sentinel event (2024)",nodeId:"sui-documentation"},{text:"Patients cannot be assessed while intoxicated - observe until sober and re-assess C-SSRS",nodeId:"sui-intox"},{text:"Contract for safety alone has limited value - must assess the balance of risk vs protective factors",nodeId:"sui-moderate-factors"}],b=[{id:"sui-start",type:"info",module:1,title:"Suicide Risk Assessment",body:`**Universal screening is standard of care** — Joint Commission requires validated screening for all behavioral health presentations. [1][2]

**ED-SAFE Study:** Universal screening doubled detection (2.9% → 5.7%) and reduced subsequent attempts by 30%. [3]

**Key principles:**
• Ask directly — asking does NOT increase risk
• Use validated tool (C-SSRS)
• Obtain collateral from family/friends
• Document thoroughly

**ICAR2E mnemonic (ACEP):**
• **I**dentify risk using validated screening
• **C**ommunicate with patient about risk
• **A**ssess warning signs and protective factors
• **R**educe access to lethal means
• **R**efer to mental health resources
• **E**ducate patient and family [4]`,citation:[1,2,3,4],calculatorLinks:[{id:"cssrs-screen",label:"C-SSRS Screener"},{id:"safety-plan-builder",label:"Safety Plan Builder"}],next:"sui-cssrs",summary:"Universal screening is standard of care — ED-SAFE doubled detection, reduced attempts 30%; use C-SSRS",skippable:!0},{id:"sui-cssrs",type:"question",module:1,title:"C-SSRS Screening Questions",body:`**Columbia Suicide Severity Rating Scale** — ask in order: [1]

**Q1:** Have you wished you were dead or wished you could go to sleep and not wake up? *(Past month)*

**Q2:** Have you actually had any thoughts of killing yourself? *(Past month)*

If NO to Q2 → skip to Q6
If YES to Q2 → ask Q3-Q5

**Q3:** Have you been thinking about how you might do this? *(Plan)*

**Q4:** Have you had these thoughts and had some intention of acting on them? *(Intent)*

**Q5:** Have you started to work out the details of how to kill yourself? *(Planning)*

**Q6:** Have you done anything, started to do anything, or prepared to do anything to end your life? *(Past 3 months - Behavior)*`,citation:[1],options:[{label:"YES to Q6 — Recent suicidal behavior",description:"Action, preparation, or attempt in past 3 months",next:"sui-high-risk",urgency:"critical"},{label:"YES to Q4 or Q5 — Intent or active planning",description:"Thoughts with intention or worked out details",next:"sui-high-risk",urgency:"critical"},{label:"YES to Q2 or Q3 — Ideation with or without method",description:"Thoughts of killing self, possibly with method in mind",next:"sui-moderate-assess"},{label:"YES to Q1 only — Passive ideation",description:"Wishes to be dead but no active thoughts of suicide",next:"sui-low-assess"},{label:"NO to all — Negative screen",description:"No suicidal ideation or behavior",next:"sui-negative-screen"}],summary:"C-SSRS Q1-Q6 in order — Q6 behavior or Q4-Q5 intent/plan = HIGH risk; Q2-Q3 ideation = MODERATE",safetyLevel:"critical"},{id:"sui-negative-screen",type:"result",module:1,title:"Negative Suicide Screen",body:`**No current suicidal ideation or recent behavior identified.**

**Continue standard care** for presenting complaint.

**Still consider:**
• Why did this patient present? Address underlying stressors
• Provide 988 Suicide & Crisis Lifeline information
• Brief supportive counseling if appropriate

**Document:**
• C-SSRS screening performed, negative
• No current suicidal ideation
• Crisis resources provided`,recommendation:"Negative suicide screen. Continue standard care. Provide crisis resources.",confidence:"recommended",citation:[1,2]},{id:"sui-high-risk",type:"info",module:2,title:"HIGH Risk — Active SI with Intent/Plan/Behavior",body:`**This patient is at HIGH risk for suicide.** [5][6]

**Immediate actions:**
• 1:1 observation / suicide precautions
• Remove all potential means from room (cords, sharps, medications)
• Do NOT leave patient alone
• Contact psychiatric consultation

**Assess for markers of serious intent:**
• High-lethality method planned (firearm, hanging, jumping)
• Steps taken to avoid discovery
• Final acts (note, giving away possessions)
• Prior high-lethality attempt

**Evaluate for medical stability:**
• Any ingestion or self-harm requiring medical treatment?
• Intoxication level — can patient participate in psychiatric evaluation?`,citation:[5,6],next:"sui-high-factors",summary:"HIGH risk — immediate 1:1 observation, remove means from room, psychiatric consult, assess lethality of plan",safetyLevel:"critical"},{id:"sui-high-factors",type:"question",module:2,title:"High-Risk Factor Assessment",body:`**Non-modifiable risk factors:**
• Prior suicide attempt (STRONGEST predictor)
• Family history of suicide
• Male sex, older age
• Chronic pain or terminal illness

**Modifiable risk factors:**
• Access to lethal means (especially firearms)
• Untreated psychiatric illness
• Hopelessness
• Substance use/intoxication
• Social isolation
• Recent loss or stressor
• Sleep disturbance

**Protective factors:**
• Strong social support
• Reasons for living (children, family)
• Future-oriented thinking
• Treatment engagement
• Religious/spiritual beliefs against suicide [5][6]`,citation:[5,6],options:[{label:"Multiple high-risk factors, few protective",next:"sui-admit",urgency:"critical"},{label:"Some risk factors but strong protective factors",next:"sui-psych-eval"}],summary:"Weigh prior attempt (STRONGEST predictor), means access, support system, protective factors for disposition"},{id:"sui-moderate-assess",type:"info",module:2,title:"MODERATE Risk — Ideation Without Clear Intent",body:`**Suicidal ideation present but no clear intent or recent behavior.**

**Full assessment required:**
• Duration and frequency of thoughts
• Specific method considered?
• What has prevented acting?
• Access to means?
• Support system availability
• Psychiatric history
• Substance use

**Key question:** *"What has kept you from acting on these thoughts?"*

This identifies protective factors and reasons for living. [5][6]`,citation:[5,6],next:"sui-moderate-factors",summary:"Ideation without clear intent — full assessment of duration, method, barriers, access, support, and psych history"},{id:"sui-moderate-factors",type:"question",module:2,title:"Moderate Risk Assessment",body:`**Evaluate the balance of risk vs. protective factors.**

**Questions to determine disposition:**
• Can patient contract for safety? (Limited value as sole criterion)
• Is there a reliable support person who can supervise?
• Can lethal means be restricted?
• Is outpatient follow-up available within 24-72 hours?
• Is patient sober and able to engage in safety planning?

**If uncertain:** Err on the side of psychiatric consultation/admission.`,citation:[5,6],options:[{label:"Concerning features — escalate to high risk",description:"Method available, poor support, can't contract for safety",next:"sui-admit",urgency:"critical"},{label:"Manageable risk — can proceed to safety planning",description:"Good support, can restrict means, follow-up available",next:"sui-safety-plan"}],summary:"Balance risk vs protective factors — contract for safety alone has limited value; err toward psych consult if uncertain"},{id:"sui-low-assess",type:"info",module:2,title:"LOWER Risk — Passive Ideation Only",body:`**Passive ideation (wishes to be dead) without active suicidal thoughts.**

**Still requires:**
• Full assessment of risk/protective factors
• Exploration of underlying causes
• Safety planning
• Lethal means counseling
• Outpatient referral

**Consider hospitalization if:**
• Recent escalation
• Poor insight
• Severe depression or psychosis
• No social support
• History of rapid escalation in past`,citation:[5,6],next:"sui-safety-plan",summary:"Passive ideation still requires full assessment, safety planning, lethal means counseling, and outpatient referral"},{id:"sui-safety-plan",type:"info",module:3,title:"Stanley-Brown Safety Planning",body:`**Evidence-based 6-step collaborative safety plan** [7]

Create WITH the patient, not FOR them. Give copy to patient AND support person.

**Step 1: Warning Signs**
*"What thoughts, moods, or situations tell you a crisis is starting?"*

**Step 2: Internal Coping**
*"What can you do by yourself to take your mind off problems?"*
(Exercise, music, journaling, deep breathing)

**Step 3: Social Distractions**
*"Who can you be around that helps you feel better?"*
(People/places that distract without discussing crisis)

**Step 4: Support Contacts**
*"Who can you call when you need help?"*
(Names + phone numbers of friends/family)

**Step 5: Professional Resources**
• 988 Suicide & Crisis Lifeline
• Local crisis team number
• ED callback number
• Outpatient provider

**Step 6: Lethal Means Restriction**
*"How will you limit access to things that could harm you?"*`,citation:[7],calculatorLinks:[{id:"safety-plan-builder",label:"Safety Plan Builder"}],next:"sui-lethal-means",summary:"6-step collaborative safety plan WITH patient — warning signs, coping, social contacts, professionals, 988, means restriction",safetyLevel:"critical"},{id:"sui-lethal-means",type:"info",module:3,title:"Lethal Means Counseling (CALM)",body:`**Reducing access to lethal means during crisis saves lives.** [8]

**Firearms (50% of suicides):**
• Store outside home temporarily (trusted friend, family, gun range, police)
• Lock in safe with ammunition stored separately
• Cable lock through action
• Remove firing pin

**Medications:**
• Give to family member to dispense
• Lock in safe or lockbox
• Dispose of unused medications
• Limit quantities prescribed

**Other means:**
• Secure sharps, ropes, cords
• Car keys to support person if driving into traffic considered

**Involve support person:**
• Family/friend takes possession or supervises access
• Educate them on importance
• Plan follow-up call at 48-72h to verify implementation`,citation:[8],next:"sui-discharge-criteria",summary:"Firearms = 50% of suicides — temporary storage outside home; involve support person for means restriction",safetyLevel:"critical"},{id:"sui-admit",type:"result",module:4,title:"Psychiatric Admission Indicated",body:`**This patient requires inpatient psychiatric admission.** [5][6]

**Indications:**
• Active suicidal ideation with intent and plan
• Recent serious attempt
• Unable to contract for safety
• No social support
• Psychotic symptoms
• Severe intoxication with persistent SI when sober
• Unable to engage in safety planning

**Actions:**
• Maintain 1:1 observation
• Medical clearance per local protocol
• Contact inpatient psychiatry for bed
• If no beds, patient remains in ED on precautions
• Document risk assessment and rationale for admission

**If patient refuses:**
• Evaluate capacity
• Consider emergency detention/hold per state law
• Document imminent danger to self`,recommendation:"Psychiatric admission indicated. Maintain suicide precautions. Contact inpatient psychiatry.",confidence:"definitive",citation:[5,6]},{id:"sui-psych-eval",type:"info",module:4,title:"Psychiatric Consultation Required",body:`**Consult psychiatry for formal evaluation and disposition recommendation.**

**Prepare for consultant:**
• C-SSRS results
• Risk and protective factors identified
• Collateral information obtained
• Medical clearance completed
• Patient's stated wishes

**While awaiting consult:**
• Maintain appropriate observation level
• Continue supportive care
• Avoid confrontational approach
• Allow support person presence if calming`,citation:[5,6],next:"sui-psych-decision",summary:"Prepare C-SSRS results, risk/protective factors, collateral, and medical clearance for psychiatric consultant"},{id:"sui-psych-decision",type:"question",module:4,title:"Psychiatry Recommendation",body:`**What did the psychiatric consultant recommend?**

Consultant should provide:
• Risk level assessment
• Specific disposition recommendation
• Follow-up plan if discharging
• Treatment recommendations`,options:[{label:"Admit to inpatient psychiatry",next:"sui-admit"},{label:"Safe for discharge with plan",next:"sui-discharge-criteria"},{label:"Partial hospitalization or IOP",next:"sui-partial"}],summary:"Disposition based on psychiatry recommendation — admit, discharge with plan, or partial hospitalization/IOP"},{id:"sui-partial",type:"result",module:4,title:"Partial Hospitalization / IOP",body:`**Intensive outpatient treatment recommended.**

**Appropriate when:**
• Moderate risk but stable
• Good support system at home
• Able to contract for safety overnight
• Can attend daily programming

**Discharge requirements:**
• Safety plan completed
• Lethal means counseling done
• Program intake scheduled for next business day
• 24/7 crisis resources provided
• Support person educated
• Follow-up call planned`,recommendation:"Discharge to partial hospitalization or intensive outpatient. Safety plan and means restriction completed.",confidence:"recommended",citation:[5,6]},{id:"sui-discharge-criteria",type:"question",module:4,title:"Safe Discharge Checklist",body:`**ALL criteria must be met for safe ED discharge:** [5][6]

☐ Low-to-moderate risk after full assessment
☐ Patient engaged in safety planning
☐ Written safety plan given to patient AND support person
☐ Lethal means counseling completed with specific plan
☐ Reliable support person present and educated
☐ Outpatient follow-up confirmed within 24-72 hours
☐ 988 and crisis resources provided
☐ Patient is sober
☐ Post-discharge call planned (24-72 hours)

**Missing ANY criterion → reconsider discharge or consult psychiatry.**`,citation:[5,6],options:[{label:"All criteria met — safe to discharge",next:"sui-discharge-final"},{label:"Criteria not met — need intervention",next:"sui-discharge-barriers"}],summary:"ALL criteria must be met: safety plan, means restricted, support person present, follow-up within 72h, sober",safetyLevel:"critical"},{id:"sui-discharge-barriers",type:"question",module:4,title:"Address Discharge Barriers",body:`**What barrier(s) prevent safe discharge?**

Address each before discharging or escalate care level.`,options:[{label:"No support person available",description:"Social work consult, consider admission",next:"sui-no-support"},{label:"Cannot restrict lethal means",description:"Firearms in home, won't give up access",next:"sui-means-barrier"},{label:"No follow-up available",description:"No insurance, no outpatient access",next:"sui-no-followup"},{label:"Patient intoxicated",description:"Re-evaluate when sober",next:"sui-intox"}],summary:"Identify and address specific barriers — no support person, means access, no follow-up, or intoxication"},{id:"sui-no-support",type:"info",module:4,title:"No Support Person Available",body:`**Absence of support increases risk significantly.**

**Options:**
• Social work consult to identify resources
• Contact family/friends patient hasn't considered
• Crisis respite programs if available locally
• Extended ED observation with intensive safety planning
• Consider admission if truly no support

**Document:**
• Efforts made to identify support
• Resources offered
• Rationale for final disposition`,citation:[5,6],next:"sui-discharge-criteria",summary:"Social work consult, crisis respite, extended observation — consider admission if truly no support available"},{id:"sui-means-barrier",type:"info",module:4,title:"Lethal Means Restriction Barrier",body:`**If patient or family refuses means restriction:**

**For firearms:**
• Explain that temporary removal saves lives
• Offer alternatives: gun safe with code held by friend, store at range or PD
• If patient insists on keeping at home, strongly document counseling provided and refusal
• Consider whether this refusal indicates higher risk → admission

**Involve family/support:**
• Can they secure means without patient's agreement?
• Legal implications vary by state

**If means cannot be restricted and risk is elevated:**
• This is grounds for psychiatric admission or extended observation
• Document thoroughly`,citation:[8],next:"sui-discharge-criteria",summary:"Refusal to restrict means may indicate higher risk — grounds for admission or extended observation",safetyLevel:"warning"},{id:"sui-no-followup",type:"info",module:4,title:"No Outpatient Follow-up Available",body:`**Follow-up within 24-72 hours is critical** — highest risk is first 30 days post-discharge.

**Options:**
• Federally Qualified Health Center (FQHC) — sliding scale
• Community mental health center
• Crisis stabilization unit
• Hospital outpatient psychiatry clinic
• ED-based case management to establish care
• Telehealth psychiatry options

**If truly no options:**
• Schedule phone follow-up with ED
• Longer observation period in ED
• Consider admission for stabilization until follow-up arranged`,citation:[3,5],next:"sui-discharge-criteria",summary:"FQHC, community mental health, telehealth options — highest risk is first 30 days post-discharge"},{id:"sui-intox",type:"info",module:4,title:"Patient Intoxicated",body:`**Patients cannot be accurately assessed for suicide risk while intoxicated.**

**Management:**
• Observe until clinically sober
• Re-administer C-SSRS when sober
• Reassess risk level and protective factors
• Many patients will have resolution of acute SI with sobriety

**Document:**
• Initial presentation and SI
• Reassessment when sober
• Change in risk level

**Note:** Chronic alcohol or substance use is a risk factor — address even if acute SI resolves.`,citation:[5,6],next:"sui-cssrs",summary:"Cannot assess while intoxicated — observe until sober, re-administer C-SSRS; chronic substance use is a risk factor",safetyLevel:"warning"},{id:"sui-discharge-final",type:"result",module:5,title:"Safe Discharge with Follow-up",body:`**Patient meets criteria for safe ED discharge.** [5][6]

**Discharge packet includes:**
• Written safety plan (patient copy + chart copy)
• 988 Suicide & Crisis Lifeline card
• Local crisis line number
• Appointment confirmation for outpatient follow-up
• ED callback number

**Support person education:**
• Reviewed warning signs
• Knows to call 911 or bring back if SI worsens
• Has copy of safety plan
• Understands lethal means restriction plan

**Post-discharge call:**
• Schedule for 24-72 hours
• Check on safety plan adherence
• Verify follow-up appointment kept
• Assess current mental status`,recommendation:"Safe for discharge. Safety plan completed. Lethal means counseling done. Follow-up scheduled within 72 hours.",confidence:"recommended",citation:[5,6],next:"sui-documentation"},{id:"sui-documentation",type:"info",module:5,title:"Documentation Requirements",body:`**Joint Commission (NPSG.15.01.01 — renumbered NPSG.08.01.01 in the 2026 standards) requirements:** [2]

**Document all of:**
☐ Validated screening tool used (C-SSRS) and results
☐ Risk factors identified (list specific ones)
☐ Protective factors identified
☐ Collateral obtained (family, records, outpatient providers)
☐ Mental status examination
☐ Lethal means assessment and counseling provided
☐ Risk stratification with rationale
☐ Safety plan completed (copy in chart)
☐ Disposition decision and clinical rationale
☐ Specific follow-up plan with appointment details
☐ Crisis resources provided

**Sentinel Event Note:**
Suicide within **7 days** of ED discharge is now a sentinel event (updated 2024). [2]

**Key phrases for documentation:**
• "Patient denied active suicidal ideation with intent or plan"
• "Lethal means counseling provided regarding [specific means]"
• "Safety plan completed collaboratively with patient"`,citation:[2],summary:"C-SSRS, risk/protective factors, means assessment, safety plan, disposition rationale — suicide within 7 days = sentinel event",safetyLevel:"critical"},{id:"sui-special-pops",type:"question",module:6,title:"Special Populations",body:`**Some populations require modified approach.**

Select if applicable:`,options:[{label:"Pediatric/Adolescent (12-17)",next:"sui-peds"},{label:"Geriatric (65+)",next:"sui-geriatric"},{label:"Veteran / Military",next:"sui-veteran"},{label:"None — return to standard assessment",next:"sui-cssrs"}],summary:"Select population for modified assessment approach — pediatric, geriatric, or veteran"},{id:"sui-peds",type:"info",module:6,title:"Pediatric/Adolescent Considerations",body:`**Mental health now 1 in 7 pediatric ED visits.** [5]

**Key differences:**
• Involve parents/guardians in ALL lethal means counseling
• Parents often unaware of access to means in home
• Social media and cyberbullying assessment
• School performance and peer relationships
• LGBTQ+ youth at elevated risk — affirming approach essential

**Lethal means in homes with children:**
• 40% of US homes with children have firearms
• Many parents underestimate children's knowledge of location
• Ask specifically: "Do you have firearms in the home? Are they locked? Where is the ammunition?"

**Disposition:**
• Lower threshold for admission given limited coping skills
• Require parental supervision at all times post-discharge
• School-based counseling referral`,citation:[5],next:"sui-cssrs",summary:"Involve parents in ALL means counseling; assess social media/cyberbullying; LGBTQ+ youth at elevated risk",skippable:!0},{id:"sui-geriatric",type:"info",module:6,title:"Geriatric Considerations",body:`**Elderly have highest suicide completion rate.** [5][6]

**Key differences:**
• 81.9% hospitalization rate for suicidal ideation/self-harm
• More likely to use highly lethal methods (firearms)
• Less likely to disclose SI — actively screen
• Physical illness and chronic pain major contributors
• Social isolation and loss of independence
• Cognitive impairment may limit insight

**Assessment:**
• Depression screening (PHQ-9, GDS)
• Functional assessment
• Social support network
• Caregiver burden if applicable

**Disposition:**
• Lower threshold for admission
• Geriatric psychiatry consultation if available
• Home safety evaluation
• Visiting nurse or home health referral`,citation:[5,6],next:"sui-cssrs",summary:"Highest completion rate — more lethal methods, less likely to disclose; lower threshold for admission",skippable:!0},{id:"sui-veteran",type:"info",module:6,title:"Veteran/Military Considerations",body:`**Veterans have elevated suicide risk.** [5]

**Risk factors:**
• Combat exposure and moral injury
• PTSD and TBI
• Military sexual trauma
• Transition to civilian life
• Loss of unit cohesion and identity
• High firearm ownership

**Assessment:**
• C-SSRS with attention to PTSD symptoms
• Lethal means counseling — veterans often own multiple firearms
• VA connection status

**Resources:**
• Veterans Crisis Line: 988, then press 1
• VA Same Day Mental Health Access
• Vet Centers (community-based, not VA facilities)

**Coordination:**
• If patient has VA connection, contact VA for care coordination
• Many veterans prefer VA care — facilitate warm handoff`,citation:[5],next:"sui-cssrs",summary:"Veterans Crisis Line 988 press 1; high firearm ownership; combat exposure, PTSD, TBI as risk factors",skippable:!0}],c=["Screening","Risk Stratification","Safety Planning","Disposition","Discharge","Special Populations"],d=[{num:1,text:"Posner K, et al. The Columbia-Suicide Severity Rating Scale: Initial Validity and Internal Consistency Findings. Am J Psychiatry. 2011;168(12):1266-1277."},{num:2,text:"The Joint Commission. R3 Report Issue 18: National Patient Safety Goal for Suicide Prevention. Joint Commission; 2024."},{num:3,text:"Boudreaux ED, et al. Improving Suicide Risk Screening and Detection in the Emergency Department (ED-SAFE). Am J Emerg Med. 2016;34(4):722-729."},{num:4,text:"ACEP. Suicide Prevention Resources for Emergency Clinicians. ACEP.org; 2024."},{num:5,text:"Caring for Adult Patients with Suicide Risk: A Consensus Guide for Emergency Departments. Suicide Prevention Resource Center; 2023."},{num:6,text:"Emergency Department Best Practices for Suicide Prevention. National Action Alliance for Suicide Prevention; 2024."},{num:7,text:"Stanley B, Brown GK. Safety Planning Intervention: A Brief Intervention to Mitigate Suicide Risk. Cogn Behav Pract. 2012;19(2):256-264."},{num:8,text:"Barber CW, Miller MJ. Reducing a Suicidal Person's Access to Lethal Means of Suicide (CALM). Zero Suicide; 2023."}];export{b as SUICIDE_RISK_NODES,c as SUICIDE_RISK_MODULE_LABELS,a as SUICIDE_RISK_CRITICAL_ACTIONS,d as SUICIDE_RISK_CITATIONS};
