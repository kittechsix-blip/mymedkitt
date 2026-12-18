import"./shared-r8sky361.js";var b=[{text:"MSE differs from MMSE - MSE is comprehensive psychological state, MMSE is cognitive screening only",nodeId:"psych-start"},{text:"Document mood in patient's own words (subjective) vs affect (your objective observation)",nodeId:"psych-mood"},{text:'Always screen for suicidal ideation: "Have you had thoughts of hurting yourself or ending your life?"',nodeId:"psych-safety"},{text:"Collateral sources critical - family, EMS, pharmacy records, prior ED visits document sources",nodeId:"psych-history"},{text:"Tardive dyskinesia: lip smacking, tongue writhing, grimacing - document movement disorders",nodeId:"psych-behavior"},{text:"Thought process vs thought content: process = HOW they think, content = WHAT they think",nodeId:"psych-thought-process"},{text:"Flat affect = no emotional expression (schizophrenia, severe depression) vs blunted (minimal)",nodeId:"psych-affect"},{text:"CPT 90792 requires: complete history + MSE + initial diagnosis + treatment plan + capacity assessment",nodeId:"psych-start"}],a=[{id:"psych-start",type:"info",module:1,title:"Psychiatric Assessment — Overview",body:`A **comprehensive psychiatric assessment** follows a structured format including both historical information and a systematic **Mental Status Examination (MSE)**.

The MSE is a structured way to assess and document a patient's current cognitive, behavioral, and emotional functioning. Unlike the MMSE (cognitive screening), the MSE offers a **broader view** of the patient's psychological state during a specific encounter.

**10 Components of the MSE:**
1. Appearance
2. Behavior
3. Speech & Language
4. Mood (subjective)
5. Affect (objective)
6. Thought Process
7. Thought Content & Perception
8. Suicidal / Homicidal Risk
9. Cognition
10. Insight & Judgment

**Documentation for CPT 90792 must include:**
• Complete medical and psychiatric history
• Mental status examination findings
• Initial diagnosis
• Evaluation of capacity to respond to treatment
• Initial treatment plan

*Basis:* The 10-component MSE structure and the MSE-vs-MMSE distinction are drawn from narrative reviews of MSE technique in Am Fam Physician [1][2][6] and from non-peer-reviewed educational templates [9] — see the citation list for evidence-quality notes on [9]. The MSE itself is a **descriptive documentation framework, not a validated diagnostic instrument**: no MSE component has a published sensitivity, specificity, or likelihood ratio for any diagnosis, and findings must be interpreted with history, vital signs, and physical examination. The CPT 90792 documentation elements are a billing requirement defined by the AMA CPT code set [25], not a clinical evidence statement.`,citation:[1,2,6,9,25],next:"psych-history",summary:"10-component MSE: appearance through insight/judgment — CPT 90792 requires full MSE + treatment plan",skippable:!0},{id:"psych-history",type:"info",module:1,title:"History Taking",body:`**Presenting Complaint:**
• Chief complaint in patient's own words
• Onset, duration, and course of current symptoms
• Precipitating events or stressors

**Psychiatric History:**
• Previous psychiatric diagnoses
• Prior hospitalizations (voluntary vs. involuntary)
• Previous treatments and response
• History of self-harm or suicide attempts

**Medication History:**
• Current psychotropic medications (dose, duration, adherence)
• Previous medication trials and why discontinued
• Over-the-counter and herbal supplements

**Substance Use:**
• Alcohol — type, quantity, frequency, last use
• Illicit drugs — type, route, frequency, last use
• Tobacco/nicotine, caffeine
• History of withdrawal symptoms or DTs

**Medical History:**
• Relevant medical conditions (thyroid, neurologic, metabolic)
• Recent head trauma or seizures
• Current medical medications

**Family Psychiatric History:**
• Psychiatric diagnoses in first-degree relatives
• Family history of suicide or substance use

**Social History:**
• Living situation, employment, relationships
• Support system, legal issues

**Collateral Sources:**
• Family members, EMS, pharmacy records, prior ED visits
• Document who provided information and relationship to patient`,citation:[3,4,5],next:"psych-appearance",summary:"Chief complaint, psych/med/substance history, collateral sources — document who provided information",skippable:!0},{id:"psych-appearance",type:"info",module:1,title:"1. Appearance",body:`**Appearance** refers to how the patient presents physically. These observations offer insight into level of functioning, mood, and potential psychiatric symptoms.

**Hygiene & Grooming:**
• Clean, neat, shaven
• Body odor, disheveled, unkempt, malodorous

**Dress:**
• Appropriate, casual, neat, business, fashionable
• Bizarre, inappropriate, dirty, stained, ragged, layered

**Posture:**
• Relaxed, rigid, slumped, tense

**Facial Expressions:**
• Calm, sad, anxious, angry, perplexed, masked, grimacing, tearful

**Apparent Age:**
• Younger than / older than / consistent with stated age

**Body Habitus:**
• Normal, underweight, overweight, obese, cachectic

**Distinguishing Features:**
• Tattoos, piercings, scars, visible injuries, track marks

**Makeup/Adornment:**
• Appropriate, garish, bizarre, none

**Assessment Prompts:**
• "How do you usually get ready for the day?"
• "Have you noticed any changes in your daily routines or energy levels?"

**Example:** "Patient appears older than stated age. Disheveled, with stained clothing and poor hygiene. Avoids eye contact and sits with a slouched posture."`,citation:[1,6,9],next:"psych-behavior",summary:"Assess hygiene, dress, posture, facial expression, apparent age — insights into functioning and mood",skippable:!0},{id:"psych-behavior",type:"question",module:2,title:"2. Behavior & Motor",body:`**Behavior** refers to how the patient moves, responds, and engages during the encounter.

**Eye Contact:**
• Good, fleeting, intense, avoidant, staring, none

**Cooperativeness / Attitude:**
• Friendly, cooperative, open, relaxed, candid
• Guarded, evasive, hostile, withdrawn, suspicious
• Passive, sullen, manipulative, demanding, overly friendly

**Psychomotor Activity:**
• Normal, restless, tense, agitated
• Decreased activity, psychomotor retardation, catatonic

**Movement Disorders:**
• Tremor, tics, twitches, stereotypies
• Tardive dyskinesia (lip smacking, tongue writhing, grimacing)
• Akathisia, dystonia, posturing

**Body Language / Gestures:**
• Open, closed, defensive, threatening
• Appropriate gesturing, mannerisms

**Gait:**
• Steady, unsteady, shuffling, limping, uses assistive device

**Level of Arousal:**
• Alert, drowsy, somnolent, obtunded, comatose

**Rapport / Engagement:**
• Engaged, cooperative, distant, superficial, disinhibited

**Assessment Prompts:**
• "How are you feeling about today's visit?"
• "Have you noticed any changes in your movement or body sensations lately?"

**Example:** "Patient sits rigidly, avoids eye contact, and displays frequent lip smacking. Motor activity is tense but controlled. Guarded attitude throughout the session."`,citation:[1,6,9,10],options:[{label:"Observations complete — proceed",description:"Behavior and motor assessment documented",next:"psych-speech"},{label:"Acute agitation / safety concern",description:"Patient is acutely agitated, combative, or poses immediate risk",urgency:"critical",next:"psych-safety"}],summary:"Eye contact, cooperation, psychomotor activity, movement disorders (tardive dyskinesia), level of arousal"},{id:"psych-speech",type:"info",module:2,title:"3. Speech & Language",body:`**Speech patterns** offer insight into cognitive and emotional state. Disruptions may indicate mood disorders, anxiety, thought disorganization, or neurocognitive impairment.

**Rate:**
• Normal (~100-150 words/minute)
• Rapid / pressured (→ mania, anxiety)
• Slow / hesitant (→ depression, sedation)
• Delayed onset

**Rhythm:**
• Normal prosody, articulate
• Monotone, stuttering, dysarthric, slurred

**Volume:**
• Normal, loud, soft, whispered, mute

**Content / Quantity:**
• Normal, fluent, verbose / loquacious
• Impoverished / poverty of speech (→ depression, negative symptoms)
• Spontaneous vs. only responsive to questions

**Tone:**
• Normal, anxious, angry, whiny, flat, tremulous

**Fluency:**
• Fluent, non-fluent, word-finding difficulty

**Articulation:**
• Clear, slurred (→ intoxication, neurologic), mumbling

**Latency:**
• Normal response time
• Increased latency (→ depression, thought blocking, sedation)

**Assessment Prompts:**
• "Has anyone mentioned changes in the way you speak lately?"
• "Do you feel like it's harder to find words or express yourself?"

**Example:** "Speech is slow in rate, low in volume, with increased latency. Normal articulation. Poverty of speech noted."`,citation:[1,6,9,10],next:"psych-mood",summary:"Rate, rhythm, volume, content, latency — pressured speech suggests mania, poverty suggests depression",skippable:!0},{id:"psych-mood",type:"info",module:2,title:"4. Mood (Subjective)",body:`**Mood** is the patient's **self-reported** emotional state — what they TELL you they feel. It represents a **sustained emotion** present over a prolonged period that can alter their perception of the world.

**Ask the patient:**
• "How is your mood today?"
• "How have you been feeling over the past few days?"
• "Would you say your emotions have been steady or up and down?"
• "Have you felt sad or discouraged?"
• "Have you been feeling anxious or worried?"
• "On a scale of 1-10, how would you rate your mood?"

**Document in patient's own words** (in quotes).

**Common Descriptors:**
• Euthymic (normal)
• Depressed, sad, hopeless, empty
• Irritable, angry
• Anxious, fearful, worried
• Euphoric, elevated, expansive
• Apathetic, flat
• Labile (rapidly changing)

**Key Distinction:**
• **Mood** = what the patient TELLS you (subjective, sustained)
• **Affect** = what you OBSERVE (objective, moment-to-moment)

**Example:** "Patient describes mood as 'I just feel empty inside.'"`,citation:[1,6,9,10],next:"psych-affect",summary:"Document in patient's own words — mood is SUBJECTIVE (what they tell you), sustained emotional state"},{id:"psych-affect",type:"info",module:2,title:"5. Affect (Objective)",body:`**Affect** is the clinician's **objective observation** of the patient's emotional expression — what you SEE. It is an observable emotion expressed in the moment, fluctuating during the encounter.

**Intensity:**
• Normal
• Flat (no emotional expression → schizophrenia, severe depression)
• Blunted (minimal expression)
• Exaggerated

**Quality:**
• Sad, agitated, euphoric, anxious, angry, fearful, indifferent

**Fluctuation / Stability:**
• Stable
• Labile — rapidly shifting, easily altered between states (→ mania, TBI, pseudobulbar affect)

**Range:**
• Broad / full (normal variation)
• Restricted / constricted (reduced variation)
• Flat (absent expression)
• Expansive

**Congruence:**
• Mood-congruent (affect matches stated mood)
• Mood-incongruent (laughing while describing sadness → psychosis)

**Appropriateness:**
• Appropriate to content of discussion
• Inappropriate (affect mismatches topic)

**Assessment Prompts:**
• "How have you been feeling over the past few days?"
• "Would you say your emotions have been steady or up and down lately?"

**Example:** "Affect is restricted in range, blunted in intensity, mood-congruent, and appropriate to content."`,citation:[1,6,9,10],next:"psych-thought-process",summary:"Affect is OBJECTIVE — your observation of intensity, quality, range, congruence with stated mood"},{id:"psych-thought-process",type:"info",module:3,title:"6. Thought Process",body:`**Thought process** describes the *form and flow* of thinking — HOW the patient thinks. Assess the amount, speed, and the way thoughts are linked together.

**Stream of Thought** (amount and speed):
• **Goal-directed / linear** — thoughts connect logically (normal)
• **Rapid** — increased speed but still coherent
• **Impoverished** — slow thinking, few spontaneous ideas
• **Thought blocking** — abrupt interruption mid-sentence (→ schizophrenia)
• **Distractible** — easily pulled off-topic by stimuli

**Form of Thought** (how thoughts are linked):
• **Circumstantial** — reaches the point via excessive detail
• **Tangential** — wanders off topic, never reaches the point
• **Loose associations** — unrelated ideas shift without logic
• **Flight of ideas** — rapid shifting between loosely connected topics (→ mania)
• **Perseveration** — repetitive return to same idea
• **Clang associations** — connections based on sound, not meaning
• **Word salad** — incoherent, random words without structure
• **Neologisms** — made-up words
• **Illogical** — conclusions don't follow from premises
• **Incoherent** — incomprehensible speech

**Assessment Prompts:**
• "Do you find it easy to focus or follow through on your thoughts?"

**Example:** "Thought process is tangential with loose associations. Patient unable to maintain goal-directed conversation."`,citation:[1,6,9,10],next:"psych-thought-content",summary:"HOW they think — goal-directed, tangential, loose associations, flight of ideas, thought blocking"},{id:"psych-thought-content",type:"info",module:3,title:"7. Thought Content & Perception",body:`**THOUGHT CONTENT** — WHAT the patient is thinking about.

**Content of Thought:**
• **Delusions** (fixed false beliefs):
  — Paranoid / persecutory — being watched, followed, harmed
  — Grandiose — inflated self-importance or abilities
  — Somatic — false beliefs about body
  — Referential — events/media directed at them
  — Erotomanic — belief someone is in love with them
  — Nihilistic — belief that self/world doesn't exist
  — Religious — divine mission or possession
• **Obsessions** — intrusive, unwanted thoughts
• **Compulsions** — repetitive behaviors to reduce anxiety
• **Phobias** — specific fears
• **Ruminations** — repetitive worried thoughts
• **Overvalued ideas** — strongly held but not delusional

**Possession of Thought:**
• Thought broadcasting — belief thoughts are transmitted to others
• Thought insertion — belief thoughts are placed by external force
• Thought withdrawal — belief thoughts are being removed

**PERCEPTION** — sensory experiences.

**PERCEPTIONS Mnemonic:**
• **P**erception disturbances?
• **E**ncephalitis considered?
• **R**eflex hallucinations?
• **C**oncentration affected?
• **E**xperiences — derealization, depersonalization?
• **P**seudohallucinations (insight preserved)?
• **T**actile, auditory, visual, gustatory, olfactory hallucinations?
• **I**pseity disturbance (disturbed sense of self)?
• **O**rganic states?
• **N**egative symptoms?
• **S**ensory impairment?

**Command hallucinations:** Ask specifically, document content.

**Screening Questions:**
• "Do you see or hear things that others don't?"
• "Do you ever feel like things aren't real?"
• "Do you have thoughts that feel intrusive or hard to stop?"

**Note:** SI/HI is assessed in the Safety module.

**Example:** "Patient reports auditory hallucinations (non-command voices commenting on actions). Denies visual hallucinations. Endorses paranoid ideation that coworkers are monitoring him."`,citation:[1,6,9,10],next:"psych-cognition",summary:"WHAT they think — delusions, obsessions, hallucinations, command hallucinations (ask specifically)",safetyLevel:"warning"},{id:"psych-cognition",type:"info",module:3,title:"9. Cognition",body:`**Cognitive assessment** determines how well the patient processes information, recalls memories, and maintains awareness.

**Alertness:**
• Alert, lethargic, obtunded, stuporous, comatose

**Orientation** (document as A&Ox3 or A&Ox4):
• Person — "What is your name?"
• Place — "Where are you right now?"
• Time — "What year/month/day is it?"
• Situation — "Why are you here today?"

**Clouding of Consciousness:**
• Drowsiness, memory impairment, impaired concentration
• Subtle fluctuations in awareness (→ delirium)

**Attention & Concentration:**
• Serial 7s (100, 93, 86, 79, 72...)
• Spell "WORLD" backward
• Days of the week backward
• Digit span forward/backward

**Memory:**
• **Immediate** — repeat 3 words (apple, table, penny)
• **Short-term** — recall those 3 words after 5 minutes
• **Long-term** — biographical facts (birthday, address)

**Visuospatial Functioning:**
• Clock drawing test (draw clock showing 11:10)
• Copy intersecting pentagons or 3D cube

**Abstract Reasoning:**
• Similarities — "How are an apple and orange alike?"
• Proverb interpretation — "A stitch in time saves nine"

**Language:**
• Naming — point to common objects
• Comprehension — follow multi-step commands
• Repetition — "No ifs, ands, or buts"

**Formal Screening:** Consider MMSE (cutoff 24/30) or MoCA (cutoff 26/30) if cognitive impairment suspected.

**Cultural Considerations:** Language barriers, education level, and cultural norms may affect performance. Use interpreter services. Adjust expectations for literacy and background. General knowledge varies by culture/ethnicity.

**Reversible causes to consider:** hypothyroidism, B12 deficiency, infections, medications (beta-blockers, steroids, anticholinergics), substance use.

**Assessment Prompts:**
• "Can you tell me where we are and what today's date is?"
• "I'll say 3 words — can you repeat them back to me?"

**Example:** "Alert and oriented x4. Attention fair, distracted during serial 7s. Recalls 2/3 words at 5 minutes. Insight and judgment limited."`,citation:[1,4,6,9,10],next:"psych-safety",summary:"Orientation, attention (serial 7s), memory (3-word recall), abstract reasoning, clock drawing test"},{id:"psych-safety",type:"question",module:4,title:"8. Safety — SI/HI Screening",body:`**Joint Commission NPSG.15.01.01 (renumbered NPSG.08.01.01 in 2026):** Requires screening **all patients age 12+** evaluated/treated for a primary behavioral health condition using a **validated tool** (C-SSRS, PHQ-2, Patient Safety Screener, ASQ). Positive screen → full risk assessment using an evidence-based process.

**Suicidal Ideation — ask directly:**
• "Do you feel that life is not worth living?"
• "Have you had thoughts of hurting yourself?"
• "Have you thought about killing yourself?"
• "Do you have a plan? Do you have the means?"
• "Have you ever attempted suicide before?"

**Columbia Suicide Severity Rating Scale (C-SSRS)** is the most widely validated structured tool and is explicitly endorsed by TJC NPSG.15.01.01.

**Homicidal Ideation — ask directly:**
• "Have you had thoughts of hurting anyone else?"
• "Is there anyone you feel angry enough to harm?"
• "Do you have a plan or access to weapons?"

**Risk Factors for Suicide:**
• Previous attempts (strongest predictor)
• Access to lethal means — **ask specifically about firearms**
• Recent losses, social isolation
• Substance use, chronic pain
• Male sex, older age, psychiatric diagnosis
• Recent ED visits, recent discharge from psychiatric facility

**Protective Factors:**
• Social support, children at home
• Future orientation, religious beliefs
• Therapeutic alliance, treatment engagement

**Descriptors:** Not suicidal, passive ideation, active ideation with/without plan, intent reported, homicidal intent reported.`,citation:[1,5,11],summary:"Ask directly about SI/HI — previous attempts strongest predictor, ask specifically about firearms access",safetyLevel:"critical",options:[{label:"No SI / HI",description:"Denies suicidal and homicidal ideation. No acute safety concern.",next:"psych-insight"},{label:"Passive SI — no plan",description:`"Life isn't worth living" but no plan or intent`,urgency:"urgent",next:"psych-si-passive"},{label:"Active SI — with plan or intent",description:"Active suicidal ideation with plan, means, or intent",urgency:"critical",next:"psych-si-active"},{label:"HI present",description:"Endorses homicidal ideation toward identified or unidentified target",urgency:"critical",next:"psych-hi"}]},{id:"psych-si-passive",type:"info",module:4,title:"Passive Suicidal Ideation",body:`**Passive SI** — patient expresses desire to be dead or not alive but denies active plan or intent.

**Further Assessment:**
• Frequency and duration of thoughts
• Any preparatory behaviors (giving away possessions, writing notes)
• Access to means — **ask specifically about firearms**
• Substance use (acutely increases risk)
• Recent changes in behavior or functioning

**Stanley-Brown Safety Planning Intervention (SPI) — 6 steps (~20 min):**
1. Warning signs that a crisis is developing
2. Internal coping strategies
3. People and social settings that provide distraction
4. People to contact for help
5. Professionals and agencies to contact
6. Making the environment safe (lethal means counseling)

**Evidence:** SPI + structured follow-up phone calls (SPI+) cut suicidal behavior by ~50% in the VA cohort (NNT 44, Stanley/Brown JAMA Psychiatry 2018). The updated Stanley-Brown form (5/2/2024) is at suicidesafetyplan.com.

**Disposition Considerations:**
• Means restriction counseling (document specifically — firearms, medications, sharps)
• Outpatient psychiatric follow-up within 48-72 hours
• **Structured follow-up phone call within 24-72 h of discharge** (SPI+ component)
• Crisis resources: **988 Suicide & Crisis Lifeline** (text or call)
• Consider social work consult
• Discharge may be appropriate if patient is **not intoxicated, has a support system, completes a collaborative safety plan, has lethal means addressed, and has reliable follow-up**

**Document:** risk factors, protective factors, safety plan, lethal means counseling, and clinical reasoning for disposition.`,citation:[1,5,11],next:"psych-insight",summary:"Safety planning (Stanley-Brown), means restriction counseling, 988 Lifeline, outpatient follow-up 48-72h"},{id:"psych-si-active",type:"result",module:4,title:"Active Suicidal Ideation — Psych Emergency",body:`**Active SI with plan or intent requires immediate intervention.**

**Immediate Actions:**
• 1:1 sitter / continuous observation
• Remove all potential means (sharps, cords, medications)
• Place patient in safe environment (ligature-resistant room)
• Voluntary vs. involuntary hold based on jurisdiction

**Consult Psychiatry for:**
• Risk assessment and safety planning
• Medication evaluation
• Inpatient admission recommendation
• Voluntary vs. involuntary commitment determination

**Labs to Consider:**
• Urine drug screen, blood alcohol
• TSH, CBC, BMP (rule out medical contributors)
• Acetaminophen/salicylate levels if ingestion suspected

**Documentation Must Include:**
• Specific ideation content (in patient's own words)
• Presence/absence of plan and means
• Risk factors and protective factors
• Disposition rationale
• Who was consulted

**Example:** "Patient endorses SI with plan to overdose on home medications. Has access to stockpiled pills. Prior attempt 6 months ago. 1:1 sitter placed. Psychiatry consulted."`,recommendation:"Psychiatric consultation. 1:1 observation. Means restriction. Consider voluntary vs. involuntary hold. Inpatient admission likely indicated.",citation:[1,5,7]},{id:"psych-hi",type:"result",module:4,title:"Homicidal Ideation — Safety Protocol",body:`**Homicidal ideation requires immediate safety measures and may trigger duty to warn/protect obligations.**

**Immediate Actions:**
• Ensure staff safety — do not interview alone
• Security at bedside if agitated or threatening
• Search for weapons per hospital protocol
• 1:1 observation

**Assessment:**
• Specificity of target (identified vs. generalized)
• Specificity of plan
• Access to weapons
• History of violence
• Substance intoxication

**Duty to Warn / Protect (Tarasoff) — State-Specific:**
• **Mandatory states (~23):** CA, NJ, others — must warn/protect when identifiable target + credible threat
• **Permissive/discretionary states:** NY, CT, TX, FL, OR — may breach confidentiality but not required
• **No-duty states:** ME, NC, ND, NV — no Tarasoff obligation
• **Texas specifically:** *Thapar v. Zezulka* (1999) — Texas Supreme Court declined to adopt a Tarasoff duty. Disclosure is permitted, not mandated.
• Triggers in mandatory states: explicit, realistic threat against an identifiable victim
• Discharge the duty by: warning the victim, notifying law enforcement, and/or hospitalizing the patient
• **Document:** threat content, target, your decision to warn or not, justification, and actions taken

**Consult Psychiatry** for risk assessment and disposition.

**Document:** specific threats made, targets identified, actions taken, and parties notified.`,recommendation:"Psychiatric consultation. 1:1 observation. Assess Tarasoff duty. Notify security. Document all threats and actions taken.",citation:[1,5,7]},{id:"psych-insight",type:"info",module:5,title:"10. Insight & Judgment",body:`**Insight** — the extent to which the patient recognizes and appraises their experiences.

**Levels of Insight:**
• **Good / Complete** — acknowledges illness, understands need for treatment, willing to engage
• **Fair / Partial** — acknowledges some symptoms but minimizes severity or attributes to wrong cause
• **Poor / Limited** — denies illness, blames external factors, resistant to treatment
• **Absent / None** — no recognition of illness whatsoever

**Key Questions:**
• Do they have insight into their symptoms and diagnosis?
• What is their judgment on the problem?
• Are they willing to work with healthcare professionals?
• Are they AWARE of potential treatments?
• Are they ACCEPTING that the problem may be a result of mental illness?

**Judgment** — patient's decision-making capacity.

**Judgment Levels:** Good, fair, poor, impaired, inflated.

**Assessment Methods:**
• "What would you do if you found a stamped, addressed letter on the ground?"
• "What would you do if you smelled smoke in a crowded theater?"
• Evaluate recent decisions and their consequences
• Assess understanding of treatment recommendations
• Assess problem-solving ability

**Capacity** (4 criteria):
1. Express a consistent choice
2. Understand the relevant information
3. Appreciate how it applies to their situation
4. Rationally manipulate the information

**Clinical Judgment & Risk Assessment:**
Synthesize all MSE findings into an overall risk formulation. Consider whether the patient is a danger to self, danger to others, or gravely disabled.

**Example:** "Insight is poor — patient denies any mental health concerns despite florid psychotic symptoms. Judgment impaired as evidenced by inability to plan for basic safety needs."`,citation:[1,3,9,10],next:"psych-labs",summary:"Insight: good/fair/poor/absent; Judgment: decision-making capacity (4 criteria); synthesize overall risk"},{id:"psych-labs",type:"info",module:5,title:"Laboratory Considerations",body:`**Consider labs to rule out medical contributors to psychiatric symptoms:**

**ACEP Clinical Policy + AAEM Position (consistent in 2024):** Routine laboratory testing — including urine drug screens (Level C) — is **NOT indicated** for the alert, cooperative, asymptomatic adult psychiatric patient. Testing should be driven by history, vital signs, and physical exam findings.

**Low-risk known psychiatric presentation:**
• Normal vitals, normal exam, similar prior episodes → routine labs are often unnecessary
• Check glucose and pregnancy test when applicable

**Targeted testing when clinically indicated:**
• CBC — infection, anemia
• BMP — electrolytes, glucose, renal function
• TSH — thyroid symptoms, mood syndrome, unclear cause
• Urinalysis — urinary symptoms, pregnancy concern, elderly, or delirium concern
• Urine drug screen / blood alcohol — substance-induced symptoms or intoxication concern
• B12 and folate — cognitive/mood changes or malnutrition risk
• LFTs/ammonia — hepatic encephalopathy concern
• HIV and RPR/VDRL — risk factors, atypical presentation, or local protocol
• Acetaminophen and salicylate levels — if overdose suspected

**Imaging:**
• CT head — focal neuro findings, headache/seizure, trauma, delirium features, anticoagulation/immunosuppression, or elderly/late-onset new psychiatric symptoms
• MRI brain — stable first-break psychosis when structural evaluation is needed and can be non-emergent

**Abnormal findings should prompt medical workup before attributing symptoms to primary psychiatric illness.**

**Environmental Assessment:**
When conducting MSE in the patient's home or residential setting, physical surroundings offer clues about cognitive functioning, reality testing, and self-care capacity (hoarding, safety hazards, food availability).`,citation:[1,4,9],next:"psych-disposition",summary:"Labs are targeted by risk; low-risk known psych with normal vitals/exam often does not need routine testing."},{id:"psych-disposition",type:"question",module:5,title:"Disposition",body:`**Determine appropriate level of care based on the complete assessment.**

**Your documentation must include:**
1. Complete medical and psychiatric history
2. Mental status examination findings (all 10 components)
3. Initial diagnosis
4. Evaluation of capacity to respond to treatment
5. Initial treatment plan

**Use objective and descriptive language.** Avoid vague terms like "seems sad." Instead: "Patient avoided eye contact, sat hunched over, spoke in a low tone."

**Include direct quotes** when describing mood, thought content, or delusions.

**Clearly document any safety concerns** — be specific about what was reported, how risk was assessed, and what actions were taken.

**Consider cultural context** — behavior and communication are influenced by cultural background. What appears to be restricted affect or guardedness may be culturally appropriate.`,citation:[5,8,9],options:[{label:"Discharge with outpatient follow-up",description:"No acute safety concern, adequate support, safety plan completed",next:"psych-discharge"},{label:"Voluntary psychiatric admission",description:"Patient agrees to inpatient treatment",urgency:"urgent",next:"psych-admit"},{label:"Involuntary hold / commitment",description:"Danger to self or others, unable to care for self, refuses voluntary treatment",urgency:"critical",next:"psych-admit"}],summary:"Document all 10 MSE components, diagnosis, capacity assessment, treatment plan — use objective language"},{id:"psych-discharge",type:"result",module:5,title:"Discharge — Outpatient Follow-Up",body:`**Discharge Criteria Met:**
• No active suicidal or homicidal ideation
• Patient is not acutely intoxicated
• Adequate support system identified
• Patient agrees to safety plan
• Outpatient follow-up arranged

**Discharge Plan:**
• Safety plan completed and reviewed with patient
• Means restriction counseling documented
• Crisis resources provided (**988 Suicide & Crisis Lifeline**)
• Outpatient psychiatry appointment within 48-72 hours
• Medication reconciliation if applicable
• Return precautions reviewed

**Return to ED if:**
• Worsening suicidal or homicidal thoughts
• Inability to maintain safety
• New or worsening psychotic symptoms
• Medication side effects or adverse reactions`,recommendation:"Discharge with safety plan, means restriction counseling, crisis resources, and outpatient psychiatry follow-up within 48-72 hours.",citation:[5,11]},{id:"psych-admit",type:"result",module:5,title:"Psychiatric Admission",body:`**Admission Criteria:**
• Active suicidal or homicidal ideation with plan/intent
• Acute psychosis requiring stabilization
• Inability to care for self (gravely disabled)
• Failed outpatient management
• Need for medication adjustment requiring monitoring
• Substance withdrawal requiring medical management

**Voluntary Admission:**
• Patient consents to treatment
• Document capacity to consent
• Patient retains right to request discharge

**Involuntary Hold:**
• Criteria vary by state (typically: danger to self, danger to others, gravely disabled)
• Document specific behaviors and statements supporting criteria
• Know your state's hold duration and process
• Physician certification required

**Orders:**
• Admit to psychiatric unit
• 1:1 or Q15 safety checks as indicated
• Medications as recommended by psychiatry
• Diet, activity level
• Labs if not already obtained

**Document:** clinical reasoning for admission, voluntary vs. involuntary status, patient's statements supporting criteria.`,recommendation:"Psychiatric admission — voluntary or involuntary per clinical assessment. Document specific safety concerns, legal criteria met, and disposition reasoning.",confidence:"recommended",citation:[3,5]}],c=a.length,d=["History & Presentation","Behavior, Speech & Emotions","Thought, Perception & Cognition","Safety Assessment","Insight, Labs & Disposition"],e=[{num:1,text:"Wiley AT, Dreher JW, London JD. Mental Status Examination in Primary Care. Am Fam Physician. 2024;109(1):51-60. PMID: 38227871. Scope: narrative review of MSE technique in the primary care setting; supports MSE component description and documentation, NOT emergency department suicide-risk protocol, laboratory policy, or duty-to-warn law."},{num:2,text:"Snyderman D, Rovner B. Mental status exam in primary care: a review. Am Fam Physician. 2009;80(8):809-14. PMID: 19835342."},{num:3,text:"Bourgeois JA, Tiamson-Kassab M, Sheehan KA, Robinson D, Zein M. Resource Document on Decisional Capacity Determinations in Consultation-Liaison Psychiatry: A Guide for the General Psychiatrist. American Psychiatric Association Council on Consultation-Liaison Psychiatry; approved June 2019. No PMID/DOI (APA resource document). https://www.psychiatry.org/psychiatrists/search-directories-databases/resource-documents/2019/decisional-capacity-determinations-in-consultation"},{num:4,text:"Park LT, Zarate CA Jr. Depression in the Primary Care Setting. N Engl J Med. 2019;380(6):559-568. PMID: 30726688. doi:10.1056/NEJMcp1712493"},{num:5,text:"American College of Surgeons Committee on Trauma. Best Practices Guidelines: Screening and Intervention for Mental Health Disorders and Substance Use and Misuse in the Acute Trauma Patient. Expert panel co-led by Brasel KJ and deRoon-Cassini TA. Chicago, IL: American College of Surgeons; 2022 (released January 2023). No PMID/DOI (institutional guideline). https://www.facs.org/media/nrcj31ku/mental-health-guidelines.pdf — Scope: acute TRAUMA population screening and intervention. It does not address emergency department psychiatric disposition criteria, involuntary commitment, or duty-to-warn obligations; do not treat it as the basis for those recommendations."},{num:6,text:"Norris D, Clark MS, Shipley S. The Mental Status Examination. Am Fam Physician. 2016;94(8):635-641. PMID: 27929229."},{num:7,text:"Veauthier B, Hornecker JR, Thrasher T. Recent-Onset Altered Mental Status: Evaluation and Management. Am Fam Physician. 2021;104(5):461-470. PMID: 34783500. Scope: evaluation of altered mental status; supports organic workup, not suicide or homicide risk management."},{num:8,text:"American Psychiatric Association. Diagnostic and Statistical Manual of Mental Disorders, Fifth Edition, Text Revision (DSM-5-TR). Washington, DC: American Psychiatric Association Publishing; 2022. ISBN 978-0-89042-576-3 (paperback). doi:10.1176/appi.books.9780890425787"},{num:9,text:"Boyles O. Mental Status Exam Cheat Sheet + Examples and Templates. ICANotes Behavioral Health EHR; published 31 March 2021. https://www.icanotes.com/2021/03/31/mental-status-exam-cheat-sheet/ — EVIDENCE QUALITY: non-peer-reviewed educational content published by a commercial EHR vendor. Cited only as the source of descriptive MSE terminology and documentation templates. It is NOT an evidence basis for any clinical recommendation, threshold, or disposition decision in this consult."},{num:10,text:"Hufton F. Ten Point Guide to Mental State Examination (MSE) in Psychiatry. Psych Scene Hub; 2020. https://psychscenehub.com/psychinsights/ten-point-guide-to-mental-state-examination-mse-in-psychiatry/ — EVIDENCE QUALITY: non-peer-reviewed educational infographic authored by a student mental health nurse. Cited only for descriptive MSE terminology. NOT an evidence basis for any clinical recommendation or threshold."},{num:11,text:"Stanley B, Brown GK, Brenner LA, et al. Comparison of the Safety Planning Intervention With Follow-up vs Usual Care of Suicidal Patients Treated in the Emergency Department. JAMA Psychiatry. 2018;75(9):894-900. PMID: 29998307. doi:10.1001/jamapsychiatry.2018.1776 — Design: non-randomised cohort comparison across 9 Veterans Health Administration EDs (n=1640; 88.5% men, mean age 47), not a randomised controlled trial."},{num:12,text:"American College of Emergency Physicians Clinical Policies Subcommittee (Writing Committee) on the Adult Psychiatric Patient; Nazarian DJ, Broder JS, Thiessen MEW, Wilson MP, Zun LS, Brown MD. Clinical Policy: Critical Issues in the Diagnosis and Management of the Adult Psychiatric Patient in the Emergency Department. Ann Emerg Med. 2017;69(4):480-498. PMID: 28335913. doi:10.1016/j.annemergmed.2017.01.036 — This 2017 policy SUPERSEDES the 2006 ACEP policy (Lukens TW, et al. Ann Emerg Med. 2006;47(1):79-99. PMID: 16387222) and is the current ACEP policy on the adult psychiatric patient."},{num:13,text:"Posner K, Brown GK, Stanley B, et al. The Columbia-Suicide Severity Rating Scale: initial validity and internal consistency findings from three multisite studies with adolescents and adults. Am J Psychiatry. 2011;168(12):1266-77. PMID: 22193671. doi:10.1176/appi.ajp.2011.10111704"},{num:14,text:"The Joint Commission. National Patient Safety Goal 15.01.01 — reduce the risk for suicide (7 elements of performance, effective 1 July 2019). R3 Report Issue 18, published 20 November 2019, updated 3 December 2025. https://www.jointcommission.org/en-us/standards/r3-report/r3-report-18 — DESIGNATION NOTE: effective 1 January 2026 this requirement moved into the new National Performance Goals chapter for hospitals and critical access hospitals and is designated NPG.08.01.01. NPSG.15.01.01 remains the correct designation for behavioral health care and human services programs."},{num:15,text:"Anderson EL, Nordstrom K, Wilson MP, et al. American Association for Emergency Psychiatry Task Force on Medical Clearance of Adults Part I: Introduction, Review and Evidence-Based Guidelines. West J Emerg Med. 2017;18(2):235-242. PMID: 28210358. doi:10.5811/westjem.2016.10.32258"},{num:16,text:"Wilson MP, Nordstrom K, Anderson EL, et al. American Association for Emergency Psychiatry Task Force on Medical Clearance of Adult Psychiatric Patients. Part II: Controversies over Medical Assessment, and Consensus Recommendations. West J Emerg Med. 2017;18(4):640-646. PMID: 28611885. doi:10.5811/westjem.2017.3.32259"},{num:17,text:'Srivastava A, Nair R. Utility of Investigations, History, and Physical Examination in "Medical Clearance" of Psychiatric Patients: A Meta-Analysis. Psychiatr Serv. 2022;73(10):1140-1152. PMID: 35734861. doi:10.1176/appi.ps.202000858 — Pooled yield of investigations 1.1% (95% CI 0.5-2.2%) vs history 15.6% and physical examination 14.9%.'},{num:18,text:"American Academy of Emergency Medicine. Position Statement: Routine Laboratory Testing of Psychiatric Patients in the Emergency Department is Unnecessary. Approved 21 August 2014; supported by the American Association for Emergency Psychiatry. https://www.aaem.org/statements/routine-laboratory-testing-of-psychiatric-patients-in-the-emergency-department-is-unnecessary/"},{num:19,text:"Appelbaum PS. Clinical practice. Assessment of patients' competence to consent to treatment. N Engl J Med. 2007;357(18):1834-40. PMID: 17978292. doi:10.1056/NEJMcp074045 — Primary source for the four-element capacity standard (communicate a choice, understand, appreciate, reason)."},{num:20,text:'Folstein MF, Folstein SE, McHugh PR. "Mini-mental state": a practical method for grading the cognitive state of patients for the clinician. J Psychiatr Res. 1975;12(3):189-98. PMID: 1202204. doi:10.1016/0022-3956(75)90026-6'},{num:21,text:"Nasreddine ZS, Phillips NA, Bedirian V, et al. The Montreal Cognitive Assessment, MoCA: a brief screening tool for mild cognitive impairment. J Am Geriatr Soc. 2005;53(4):695-9. PMID: 15817019. doi:10.1111/j.1532-5415.2005.53221.x"},{num:22,text:"Duty to warn / protect authorities: Tarasoff v. Regents of the University of California, 17 Cal.3d 425, 551 P.2d 334 (Cal. 1976); Thapar v. Zezulka, 994 S.W.2d 635 (Tex. 1999) (Supreme Court of Texas, decided 24 June 1999, Enoch J., declined to recognise a common-law duty to warn because the Texas mental-health confidentiality statute makes such a duty unwise); National Conference of State Legislatures, Mental Health Professionals' Duty to Warn, https://www.ncsl.org/health/mental-health-professionals-duty-to-warn (last substantively updated 2022). No PMID/DOI (case law and legislative tracking). CURRENCY WARNING: state duty-to-warn statutes change frequently, particularly regarding firearms access. Verify the current statute in your jurisdiction before relying on any state classification."},{num:23,text:"Miller IW, Camargo CA Jr, Arias SA, et al. Suicide Prevention in an Emergency Department Population: The ED-SAFE Study. JAMA Psychiatry. 2017;74(6):563-570. PMID: 28456130. doi:10.1001/jamapsychiatry.2017.0678"},{num:24,text:"Chung DT, Ryan CJ, Hadzi-Pavlovic D, et al. Suicide Rates After Discharge From Psychiatric Facilities: A Systematic Review and Meta-analysis. JAMA Psychiatry. 2017;74(7):694-702. PMID: 28564699. doi:10.1001/jamapsychiatry.2017.1044 — Basis for treating recent discharge from a psychiatric facility as a high-risk period."},{num:25,text:"American Medical Association. Current Procedural Terminology (CPT) code 90792, Psychiatric diagnostic evaluation with medical services. AMA CPT Professional Edition. Chicago, IL: American Medical Association. No PMID/DOI (proprietary code set). https://www.ama-assn.org/topics/cpt-codes — Billing/documentation requirement, not a clinical evidence source."}];export{c as PSYCH_ASSESSMENT_NODE_COUNT,a as PSYCH_ASSESSMENT_NODES,d as PSYCH_ASSESSMENT_MODULE_LABELS,b as PSYCH_ASSESSMENT_CRITICAL_ACTIONS,e as PSYCH_ASSESSMENT_CITATIONS};
