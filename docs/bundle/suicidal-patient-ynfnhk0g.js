import"./shared-wvd4rcy7.js";var b=[{text:"1:1 constant observation — visual contact at all times",nodeId:"sui-safety"},{text:"Remove all ligatures, sharps, medications from room",nodeId:"sui-safety"},{text:"Screen ALL patients — 50% of suicide decedents seen in ED within 30 days",nodeId:"sui-start"},{text:"Means restriction counseling reduces suicide deaths",nodeId:"sui-means"},{text:"Lethal means = firearms, medications, heights — address directly",nodeId:"sui-means"}],a=[{id:"sui-start",type:"info",module:1,title:"Suicidal Patient",body:`**Why screening matters:**
• 50% of suicide decedents seen in healthcare within 30 days of death
• 80% deny suicidal ideation at last visit
• Universal screening detects at-risk patients

**Joint Commission NPSG 15.01.01:**
Screen ALL patients using validated tool.`,citation:[1,2],next:"sui-safety",summary:"50% of suicide decedents seen in healthcare within 30 days. Universal screening required."},{id:"sui-safety",type:"info",module:1,title:"Immediate Safety",body:`**Environmental safety — do FIRST:**

✓ **1:1 constant visual observation**
✓ **Remove from room:**
  • Ligatures (clothing, sheets, cords)
  • Sharps (needles, razors, glass)
  • Medications (all — including patient's own)
  • Plastic bags
✓ **Secure windows and exits**
✓ **Patient in gown** (remove belt, shoelaces)
✓ **Metal detector wand** if available

**Do NOT leave patient alone** — even for tests/imaging.`,citation:[1],next:"sui-screening-tool",summary:"1:1 observation, remove ligatures/sharps/meds, patient in gown, never leave alone.",safetyLevel:"critical"},{id:"sui-screening-tool",type:"question",module:1,title:"Screening Tool",body:`**Which screening tool to use?**

Both are Joint Commission-validated.`,options:[{label:"ASQ (Ask Suicide-Screening Questions)",description:"4 questions, <2 min, ages 10+",next:"sui-asq"},{label:"C-SSRS (Columbia Protocol)",description:"6 questions, more detailed",next:"sui-cssrs"},{label:"PHQ-9 Item 9 positive",description:"Already screened via PHQ-9",next:"sui-cssrs"}],citation:[2,3],summary:"ASQ = quick screening. C-SSRS = detailed assessment."},{id:"sui-asq",type:"question",module:1,title:"ASQ Screening",body:`**Ask Suicide-Screening Questions (ASQ):**

1. In the past few weeks, have you wished you were dead?
2. In the past few weeks, have you felt that you or your family would be better off if you were dead?
3. In the past week, have you been having thoughts about killing yourself?
4. Have you ever tried to kill yourself?

**If YES to any:** → Positive screen

**If ALL NO:** Ask acuity question:
"Are you having thoughts of killing yourself right now?"`,options:[{label:"Positive screen (YES to any)",description:"Needs full assessment",next:"sui-cssrs",urgency:"urgent"},{label:"Negative screen (all NO)",description:"Low acute risk",next:"sui-low-risk"}],citation:[3],summary:"ASQ: 4 questions. Any YES = positive screen, needs full C-SSRS assessment."},{id:"sui-cssrs",type:"info",module:2,title:"C-SSRS Assessment",body:`**Columbia Suicide Severity Rating Scale**

**Assess in order — stop at first NO:**

1. **Wish to be dead?** (passive ideation)
2. **Non-specific active thoughts?** ("wanting to end my life")
3. **Active ideation with method?** (thinking about how)
4. **Active ideation with intent?** (intending to act)
5. **Active ideation with plan?** (specific plan formed)

**Also assess:**
• Preparatory behaviors (giving away possessions, writing notes)
• Lifetime history of attempts
• Recent attempt (within past 3 months)`,citation:[4],next:"sui-cssrs-result",summary:"C-SSRS: 5 levels of ideation severity. Stop at first NO."},{id:"sui-cssrs-result",type:"question",module:2,title:"C-SSRS Result",body:"**What is the highest level endorsed?**",options:[{label:"Level 1-2: Passive ideation",description:"Wishes dead, non-specific thoughts",next:"sui-moderate-risk"},{label:"Level 3: Active ideation with method",description:"Thinking about how",next:"sui-high-risk",urgency:"urgent"},{label:"Level 4-5: Intent or plan",description:"Intending to act or specific plan",next:"sui-imminent-risk",urgency:"critical"},{label:"Recent attempt",description:"Attempt within past 3 months",next:"sui-imminent-risk",urgency:"critical"},{label:"No ideation",description:"Negative C-SSRS",next:"sui-low-risk"}],citation:[4],summary:"C-SSRS level determines risk category and disposition pathway."},{id:"sui-low-risk",type:"info",module:3,title:"Low Acute Risk",body:`**Low risk does NOT mean no risk.**

**Protective factors:**
• Strong social support
• Engaged in treatment
• Problem-solving skills
• Reasons for living
• Children at home
• Religious/spiritual beliefs

**Still required:**
• Brief counseling on warning signs
• Crisis resources (988 Lifeline)
• Follow-up appointment scheduled`,citation:[2],next:"sui-disposition",summary:"Low risk — provide crisis resources, schedule follow-up, brief counseling."},{id:"sui-moderate-risk",type:"info",module:3,title:"Moderate Risk",body:`**Passive ideation or non-specific active thoughts**

**Assess modifying factors:**

**Elevating risk:**
• Recent loss (relationship, job, health)
• Social isolation
• Substance use
• Prior attempts (strongest predictor)
• Family history of suicide
• Access to lethal means
• Hopelessness
• Impulsivity

**Protective factors:**
• Engaged in treatment
• Future orientation
• Social support
• Reasons for living`,citation:[2,5],next:"sui-means",summary:"Moderate risk — assess modifying factors (prior attempts, means access, support)."},{id:"sui-high-risk",type:"info",module:3,title:"High Risk",body:`**Active ideation WITH method**

**This patient has thought about HOW.**

**Required:**
• Continue 1:1 observation
• Psychiatric consultation
• Means restriction counseling
• Safety planning
• Consider voluntary or involuntary admission

**Do NOT discharge without:**
• Psychiatry evaluation
• Documented safety plan
• Means restriction addressed
• Follow-up within 24-72 hours`,citation:[2,4],next:"sui-means",summary:"High risk — psych consult, means restriction, safety plan, no discharge without eval.",safetyLevel:"critical"},{id:"sui-imminent-risk",type:"info",module:3,title:"Imminent Risk",body:`**Intent, plan, or recent attempt**

⚠️ **HIGHEST RISK — requires admission**

**Immediate actions:**
• Continuous 1:1 observation
• STAT psychiatry consult
• Search for concealed means (wand, pockets)
• Medical stabilization if post-attempt
• Notify family (if appropriate)

**Disposition:**
• Voluntary psychiatric admission preferred
• Involuntary hold if refuses AND meets criteria
• Do NOT discharge`,citation:[2,4],next:"sui-means",summary:"Imminent risk — STAT psych, 1:1, no discharge. Voluntary or involuntary admission.",safetyLevel:"critical"},{id:"sui-means",type:"info",module:4,title:"Means Restriction Counseling",body:`**Lethal means restriction SAVES LIVES**

**Most lethal methods:**
• Firearms (~90% case fatality)
• Drowning (56%)
• Hanging/suffocation (53%)
• Poisoning/overdose (~2%)

**Key point:** 90% who survive an attempt do NOT die by suicide later.
Reducing access to lethal means prevents impulsive deaths.

**CALM approach:**
• **C**larify if means are accessible
• **A**sk about willingness to secure
• **L**isten to barriers
• **M**ake a plan together`,citation:[6],next:"sui-means-firearms",summary:"Means restriction saves lives. Firearms = ~90% case fatality. Use CALM approach."},{id:"sui-means-firearms",type:"info",module:4,title:"Firearms Counseling",body:`**Firearms account for 50% of US suicide deaths**

**Ask directly:**
"Do you have access to any guns?"

**Counseling (non-judgmental):**
"Many people in crisis find it helpful to temporarily store firearms outside the home."

**Options for temporary storage:**
• Trusted friend/family member
• Gun shop or shooting range
• Law enforcement (some jurisdictions)
• Gun safe with trusted keyholder

**Document:** Counseling provided, patient response`,citation:[6],next:"sui-means-meds",summary:"Firearms = 50% of suicide deaths. Counsel on temporary storage outside home."},{id:"sui-means-meds",type:"info",module:4,title:"Medication Safety",body:`**Medication overdose — most common attempt method**

**High-risk medications:**
• Opioids
• Benzodiazepines
• TCAs (10-day supply can be lethal)
• Tylenol (hepatotoxic)
• Insulin
• Beta-blockers, calcium channel blockers

**Counseling:**
• Limit quantities prescribed
• Lock up or store with trusted person
• Consider dispensing weekly
• Naloxone for opioid-prescribed patients

**If discharging a patient at risk:**
• Prescribe minimal quantities (7-day supply)
• Avoid high-lethality medications if alternatives exist`,citation:[6],next:"sui-safety-plan",summary:"Limit med quantities, lock up pills, consider weekly dispensing for at-risk patients."},{id:"sui-safety-plan",type:"info",module:5,title:"Safety Planning Intervention",body:`**Stanley-Brown Safety Plan — 6 steps:**

1. **Warning signs** — What tells you crisis is building?
2. **Internal coping** — What can you do alone? (walk, music, breathing)
3. **Social contacts** — Who can distract you? (friends, places)
4. **Family/friends to contact** — Who can you call for help?
5. **Professionals to contact** — Therapist, doctor, crisis line
6. **Making environment safe** — Means restriction plan

**Write it down.** Patient keeps a copy.
Review with patient before discharge.`,citation:[7],next:"sui-safety-plan-create",summary:"Stanley-Brown Safety Plan: warning signs, coping, contacts, professionals, means safety."},{id:"sui-safety-plan-create",type:"info",module:5,title:"Creating the Plan",body:`**Collaborative process:**

**Step 1: Warning signs**
"What thoughts, feelings, or situations tell you that a crisis may be developing?"

**Step 2: Internal coping**
"What are things you can do on your own to take your mind off problems?"

**Step 3: Social settings/people**
"What places can you go or people you can be around that provide distraction?"

**Step 4: People to contact**
"Who are family or friends you can contact when you need help?"

**Step 5: Professionals**
• Therapist/counselor: ___
• Prescriber: ___
• 988 Suicide & Crisis Lifeline
• Local crisis line: ___

**Step 6: Means safety**
"How will we make your environment safer?"`,citation:[7],next:"sui-disposition",summary:"Collaborative safety planning — patient completes with provider, keeps copy."},{id:"sui-disposition",type:"question",module:6,title:"Disposition Decision",body:"**Based on risk level and clinical judgment:**",options:[{label:"Discharge with safety plan",description:"Low-moderate risk, protective factors, means addressed",next:"sui-discharge"},{label:"Voluntary psychiatric admission",description:"High risk, patient agrees",next:"sui-voluntary"},{label:"Involuntary hold",description:"Imminent risk, patient refuses, meets criteria",next:"sui-involuntary"},{label:"Medical admission first",description:"Post-attempt requiring medical care",next:"sui-medical"},{label:"Crisis stabilization unit",description:"If available, alternative to inpatient",next:"sui-csu"}],summary:"Disposition based on risk level, patient agreement, and available resources."},{id:"sui-discharge",type:"result",module:6,title:"Discharge with Safety Plan",body:`**Before discharge, ensure:**

✓ Safety plan completed and reviewed
✓ Means restriction addressed and documented
✓ Follow-up appointment within 24-72 hours
✓ Crisis resources provided:
  • **988** — Suicide & Crisis Lifeline
  • **741741** — Crisis Text Line (text HOME)
  • Local crisis number
✓ Family/support notified (with patient consent)
✓ Prescriptions limited to safe quantities

**Caring Contacts:**
Brief follow-up call/text within 24-48 hours reduces suicide attempts.`,recommendation:"Discharge with safety plan, means restriction, and follow-up within 24-72h.",confidence:"recommended",citation:[8],summary:"Discharge: safety plan, means restriction, 24-72h follow-up, crisis resources, caring contact."},{id:"sui-voluntary",type:"result",module:6,title:"Voluntary Psychiatric Admission",body:`**Patient agrees to admission:**

• Explain treatment plan and expected duration
• Complete medical clearance per facility requirements
• Transfer to psychiatric facility or unit
• Document patient's voluntary agreement
• Notify family (with consent)

**Preferred over involuntary** when patient willing — better therapeutic alliance.`,recommendation:"Voluntary psychiatric admission for high-risk patient who agrees to treatment.",confidence:"definitive",summary:"Voluntary admission — preferred when patient agrees. Better therapeutic alliance."},{id:"sui-involuntary",type:"result",module:6,title:"Involuntary Hold",body:`**State-specific criteria — generally:**

• Danger to self due to mental illness
• Unable to care for self
• Refuses voluntary treatment

**Documentation required:**
• Specific behaviors/statements demonstrating risk
• Mental illness diagnosed or suspected
• Less restrictive alternatives considered
• Time-limited hold (typically 72 hours)

**Patient rights:**
• Right to hearing/review
• Right to legal representation
• Right to communicate with attorney

**Complete state-specific form** (e.g., 5150, M-1, Baker Act).`,recommendation:"Involuntary hold for imminent risk when patient refuses voluntary admission.",confidence:"definitive",citation:[1],summary:"Involuntary hold — state-specific criteria. Document specific risk behaviors.",safetyLevel:"critical"},{id:"sui-medical",type:"result",module:6,title:"Medical Admission",body:`**Post-attempt requiring medical care:**

• Stabilize medical condition first
• Continue 1:1 sitter observation
• Psychiatry consult for ongoing assessment
• Transfer to psychiatry when medically clear

**Common post-attempt presentations:**
• Overdose requiring monitoring/treatment
• Self-inflicted wounds requiring surgery
• Aspiration pneumonia
• Rhabdomyolysis`,recommendation:"Medical admission with 1:1 sitter, psych consult, transfer when medically stable.",confidence:"definitive",summary:"Post-attempt — medical admission with 1:1, psych consult, transfer when stable."},{id:"sui-csu",type:"result",module:6,title:"Crisis Stabilization Unit",body:`**Alternative to inpatient admission:**

**Criteria for CSU (if available):**
• Moderate-high risk but not imminent
• Voluntary participation
• No acute medical needs
• Benefit from brief stabilization (24-72h)

**CSU provides:**
• Crisis intervention
• Safety monitoring
• Brief therapy
• Connection to outpatient resources

**Advantages:** Less restrictive, shorter stay, maintains community connections.`,recommendation:"Crisis stabilization unit as alternative to inpatient for moderate-high risk.",confidence:"recommended",summary:"CSU — voluntary, 24-72h, less restrictive alternative to inpatient."},{id:"sui-end",type:"result",module:6,title:"Assessment Complete",body:`**Documentation reminders:**

• Screening tool used and results
• Risk level determination
• Means restriction counseling provided
• Safety plan (attach copy)
• Disposition and rationale
• Follow-up arranged
• Crisis resources provided`,recommendation:"Document screening, risk level, means counseling, safety plan, and follow-up.",confidence:"recommended",summary:"Document all screening, risk assessment, safety plan, and disposition."}],c=["Screening","C-SSRS Assessment","Risk Stratification","Means Restriction","Safety Planning","Disposition"],d=[{num:1,text:"The Joint Commission. National Patient Safety Goal NPSG 15.01.01: Suicide Prevention. 2024."},{num:2,text:"Betz ME, Boudreaux ED. Managing Suicidal Patients in the Emergency Department. Ann Emerg Med 2016;67:276-82."},{num:3,text:"Horowitz LM, et al. Ask Suicide-Screening Questions (ASQ): A Brief Instrument for the Pediatric Emergency Department. Arch Pediatr Adolesc Med 2012;166:1170-6."},{num:4,text:"Posner K, et al. The Columbia-Suicide Severity Rating Scale: Initial Validity and Internal Consistency Findings From Three Multisite Studies With Adolescents and Adults. Am J Psychiatry 2011;168:1266-77."},{num:5,text:"Franklin JC, et al. Risk Factors for Suicidal Thoughts and Behaviors: A Meta-Analysis of 50 Years of Research. Psychol Bull 2017;143:187-232."},{num:6,text:"Barber CW, Miller MJ. Reducing a Suicidal Person's Access to Lethal Means of Suicide: A Research Agenda. Am J Prev Med 2014;47:S264-72."},{num:7,text:"Stanley B, Brown GK. Safety Planning Intervention: A Brief Intervention to Mitigate Suicide Risk. Cogn Behav Pract 2012;19:256-64."},{num:8,text:"Motto JA, Bostrom AG. A Randomized Controlled Trial of Postcrisis Suicide Prevention. Psychiatr Serv 2001;52:828-33."}],e=a.length;export{e as SUICIDAL_PATIENT_NODE_COUNT,a as SUICIDAL_PATIENT_NODES,c as SUICIDAL_PATIENT_MODULE_LABELS,b as SUICIDAL_PATIENT_CRITICAL_ACTIONS,d as SUICIDAL_PATIENT_CITATIONS};
