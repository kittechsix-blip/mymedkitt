import"./shared-y27br542.js";var b=[{text:"Active SI with plan and intent = high risk requiring admission or safety plan",nodeId:"mse-insight-judgment-risk"},{text:"Command auditory hallucinations to harm self/others = immediate safety concern",nodeId:"mse-perceptions-cognition"},{text:"Document suicidal ideation as passive, active without plan, or active with plan",nodeId:"mse-thought-process-content"},{text:"Quote patient's exact words for mood (subjective) vs your observation for affect (objective)",nodeId:"mse-speech-mood"},{text:"Assess insight and judgment - poor insight may require involuntary commitment",nodeId:"mse-insight-judgment-risk"}],a=[{id:"mse-start",type:"question",module:0,title:"Mental Status Exam",body:`Choose how you want to use this consult.

**Reference Mode** — read-only walkthrough of standardized MSE descriptors for each component. Useful for teaching, residency review, or refreshing terminology before dictation.

**Build Dictation** — interactive multi-select across 10 MSE domains. Tap the descriptors that match your patient; at the end you get a pop-up dictation summary you can copy into the EMR.`,options:[{label:"Reference Mode",description:"Read-only descriptors by component",next:"mse-reference-start"},{label:"Build Dictation",description:"Multi-select each domain → summary card",next:"mse-build-appearance"}],summary:"Reference Mode (read-only descriptors) or Build Dictation (interactive checklist → EMR summary)."},{id:"mse-reference-start",type:"info",module:0,title:"Mental Status Exam Dictation Guide",body:`This is a **structured walkthrough for MSE documentation**. Each section presents descriptive options you can reference while dictating your mental status exam.

**Purpose:** Guide your dictation through each MSE component with standardized terminology.

**Not intended for:** Copy/paste documentation. Use as a reference only.

**MSE Components:**
1. Appearance & Behavior
2. Speech & Mood/Affect
3. Thought Process & Content
4. Perceptions & Cognition
5. Insight, Judgment & Risk Stratification`,citation:[1,2],next:"mse-appearance-behavior",summary:"Structured MSE dictation guide with standardized terminology — 5 component sections for documentation",skippable:!0},{id:"mse-appearance-behavior",type:"info",module:1,title:"Appearance & Behavior",body:`**APPEARANCE**

**Grooming:**
• Well-groomed
• Disheveled
• Unkempt

**Hygiene:**
• Good
• Fair
• Poor

**Dress:**
• Appropriate to weather/situation
• Inappropriate
• Bizarre

**Age Appearance:**
• Appears stated age
• Appears older than stated age
• Appears younger than stated age

---

**BEHAVIOR**

**Psychomotor Activity:**
• Normal
• Agitated (increased motor activity, restlessness)
• Retarded (slowed movements, decreased activity)
• Catatonic (minimal response to environment)

**Eye Contact:**
• Good (appropriate engagement)
• Poor (limited engagement)
• Avoidant (actively looks away)
• Intense/staring (fixed, unwavering)

**Cooperation:**
• Cooperative
• Guarded (cautious, reluctant to share)
• Hostile
• Uncooperative`,citation:[1,2],next:"mse-speech-mood",summary:"Grooming, hygiene, dress, psychomotor activity, eye contact, cooperation — standardized descriptors",skippable:!0},{id:"mse-speech-mood",type:"info",module:2,title:"Speech & Mood/Affect",body:`**SPEECH**

**Rate:**
• Normal
• Rapid
• Slow
• Pressured (rapid, difficult to interrupt)

**Rhythm:**
• Normal
• Dysarthric (slurred, unclear articulation)
• Stuttering

**Volume:**
• Normal
• Loud
• Soft
• Mute

**Tone:**
• Normal
• Monotone
• Anxious

---

**MOOD** (patient's subjective description)

Quote the patient's own words. Examples:
• "Depressed"
• "Anxious"
• "Fine"
• "I want to die"
• "Scared"
• "Angry"
• "Empty"

---

**AFFECT** (your objective observation)

**Range:**
• Full (normal range of emotional expression)
• Restricted (limited range)
• Blunted (significantly diminished)
• Flat (absent emotional expression)

**Congruence:**
• Congruent (affect matches stated mood)
• Incongruent (affect does not match stated mood)

**Quality:**
• Euthymic (normal, baseline)
• Dysphoric (sad, depressed)
• Euphoric (elevated, excessive happiness)
• Anxious
• Irritable
• Labile (rapidly shifting)`,citation:[1,2],next:"mse-thought-process-content",summary:"Speech rate/rhythm/volume, mood in patient's words, affect range/congruence/quality — key distinction"},{id:"mse-thought-process-content",type:"info",module:3,title:"Thought Process & Content",body:`**THOUGHT PROCESS**

• **Linear/Goal-directed:** Logical, coherent progression toward a point
• **Circumstantial:** Eventually reaches the point but with excessive, unnecessary detail
• **Tangential:** Never reaches the point, deviates to unrelated topics
• **Loose associations:** Ideas shift between unrelated topics without logical connection
• **Flight of ideas:** Rapid shifting between topics with tenuous connections (seen in mania)
• **Thought blocking:** Abrupt interruption of thought mid-sentence
• **Perseveration:** Repetitive focus on a single topic despite attempts to change subject
• **Word salad:** Incoherent, random words without meaningful connections

---

**THOUGHT CONTENT**

**Suicidal Ideation (SI):**
• None
• Passive ("I wish I was dead," "I wish I wouldn't wake up")
• Active without plan ("I want to kill myself" but no specific plan)
• Active with plan (has specific method in mind)
• Active with plan and intent (plan + intention to act)

**Homicidal Ideation (HI):**
• None
• Passive thoughts (fleeting, no intent)
• Active without plan
• Active with plan

**Delusions:**
• None
• Paranoid (belief of persecution, conspiracy)
• Grandiose (inflated self-importance, special powers)
• Somatic (false beliefs about body/health)
• Religious (inappropriate religious content)
• Erotomanic (belief someone is in love with them)
• Ideas of reference (belief that random events have personal significance)

**Obsessions/Compulsions:**
• Present
• Absent`,citation:[1,2,3],next:"mse-perceptions-cognition",summary:"Process (linear to word salad), SI/HI classification, delusions by type, obsessions/compulsions",safetyLevel:"warning"},{id:"mse-perceptions-cognition",type:"info",module:4,title:"Perceptions & Cognition",body:`**PERCEPTIONS**

**Hallucinations:**
• None
• Auditory
  - Non-command (voices that do not direct behavior)
  - Command (voices directing specific actions)
• Visual
• Tactile
• Olfactory

**Illusions:**
• Present (misperception of actual stimulus)
• Absent

---

**COGNITION**

**Orientation:**
• Oriented x4 (person, place, time, situation)
• Oriented x3 (person, place, time)
• Oriented x2 (person, place)
• Oriented x1 (person only)
• Oriented x0 (disoriented to all)

**Attention:**
• Intact
• Impaired

*Testing methods:*
• Serial 7s (subtract 7 from 100 sequentially)
• Spell WORLD backward
• Days of week backward
• Months of year backward

**Memory:**
• Intact
• Impaired

*Types:*
• Immediate (repeat 3 words)
• Recent/Short-term (recall 3 words after 5 minutes)
• Remote/Long-term (past events, personal history)`,citation:[1,2],next:"mse-insight-judgment-risk",summary:"Hallucinations by type (command AH = safety concern), orientation x4, attention, memory testing",safetyLevel:"warning"},{id:"mse-insight-judgment-risk",type:"result",module:5,title:"Insight, Judgment & Risk Stratification",body:`**INSIGHT**

• **Good:** Understands they have an illness and need for treatment
• **Fair:** Partial awareness of illness or inconsistent acknowledgment
• **Poor (Anosognosia):** No insight into illness, denies any problem

---

**JUDGMENT**

• **Good:** Makes appropriate decisions, understands consequences
• **Fair:** Some impairment in decision-making
• **Poor:** Significantly impaired, unable to make appropriate decisions

*Testing example:* "What would you do if you found a stamped, addressed letter on the ground?"

---

**SUICIDE RISK STRATIFICATION**

**LOW RISK:**
• No suicidal ideation
• No plan or intent
• No history of attempts
• Protective factors present (family support, reasons for living, future orientation)

**MODERATE RISK:**
• Passive suicidal ideation, OR
• History of prior attempts, OR
• Limited protective factors
• Current stressors without active plan

**HIGH RISK:**
• Active suicidal ideation with plan
• Intent to act
• Access to means (especially lethal means)
• Recent suicide attempt
• Command auditory hallucinations to harm self
• Hopelessness
• Impulsivity
• Intoxication`,citation:[1,2,3,4],recommendation:"Document MSE findings. Risk stratification guides disposition and safety planning. Use C-SSRS for standardized suicide risk assessment.",confidence:"definitive"},{id:"mse-build-appearance",type:"input",module:1,title:"Appearance",body:"Select all descriptors that apply.",inputs:[{name:"appearance",type:"checkbox",label:"Appearance",options:[{label:"Well-groomed",value:"well-groomed"},{label:"Disheveled / poor hygiene",value:"disheveled with poor hygiene"},{label:"Unkempt",value:"unkempt"},{label:"Appears stated age",value:"appears stated age"},{label:"Older than stated",value:"appears older than stated age"},{label:"Younger than stated",value:"appears younger than stated age"},{label:"Dress appropriate",value:"dressed appropriately for context"},{label:"Dress inappropriate",value:"dressed inappropriately for context"},{label:"Bizarre dress",value:"bizarrely dressed"},{label:"Malodorous",value:"malodorous"}]}],next:"mse-build-behavior"},{id:"mse-build-behavior",type:"input",module:1,title:"Behavior",body:"Psychomotor activity, eye contact, and cooperation.",inputs:[{name:"behavior",type:"checkbox",label:"Behavior",options:[{label:"Calm / cooperative",value:"calm and cooperative"},{label:"Agitated",value:"agitated with increased motor activity"},{label:"Restless / pacing",value:"restless and pacing"},{label:"Psychomotor retardation",value:"psychomotor retardation with slowed movements"},{label:"Catatonic",value:"catatonic with minimal response to environment"},{label:"Good eye contact",value:"good eye contact"},{label:"Poor eye contact",value:"poor eye contact"},{label:"Avoidant gaze",value:"avoidant gaze"},{label:"Intense / fixed staring",value:"intense, fixed staring"},{label:"Guarded",value:"guarded and reluctant to share"},{label:"Hostile",value:"hostile"},{label:"Uncooperative",value:"uncooperative with exam"}]}],next:"mse-build-speech"},{id:"mse-build-speech",type:"input",module:2,title:"Speech",body:"Rate, rhythm, volume, and tone.",inputs:[{name:"speech",type:"checkbox",label:"Speech",options:[{label:"Normal rate / rhythm / volume",value:"normal rate, rhythm, and volume"},{label:"Rapid",value:"rapid"},{label:"Slow",value:"slow"},{label:"Pressured",value:"pressured and difficult to interrupt"},{label:"Dysarthric / slurred",value:"dysarthric with slurred articulation"},{label:"Stuttering",value:"stuttering"},{label:"Loud",value:"loud"},{label:"Soft",value:"soft"},{label:"Mute",value:"mute"},{label:"Monotone",value:"monotone"},{label:"Anxious tone",value:"anxious in tone"}]}],next:"mse-build-mood"},{id:"mse-build-mood",type:"input",module:2,title:"Mood",body:"Patient's **subjective** description — pick the descriptor that best matches their own words. Quote the patient verbatim in your final dictation if possible.",inputs:[{name:"mood",type:"checkbox",label:"Mood (patient-reported)",options:[{label:'Euthymic / "fine"',value:'mood reported as "fine"'},{label:"Depressed",value:'mood reported as "depressed"'},{label:"Anxious",value:'mood reported as "anxious"'},{label:"Angry",value:'mood reported as "angry"'},{label:"Scared",value:'mood reported as "scared"'},{label:"Empty / numb",value:'mood reported as "empty"'},{label:'"I want to die"',value:'mood reported as "I want to die"'},{label:"Hopeless",value:'mood reported as "hopeless"'},{label:"Irritable",value:'mood reported as "irritable"'}]}],next:"mse-build-affect"},{id:"mse-build-affect",type:"input",module:2,title:"Affect",body:"Your **objective** observation — range, congruence, and quality.",inputs:[{name:"affect",type:"checkbox",label:"Affect",options:[{label:"Full range",value:"full range"},{label:"Restricted range",value:"restricted range"},{label:"Blunted",value:"blunted"},{label:"Flat",value:"flat"},{label:"Congruent with mood",value:"congruent with stated mood"},{label:"Incongruent with mood",value:"incongruent with stated mood"},{label:"Euthymic",value:"euthymic"},{label:"Dysphoric",value:"dysphoric"},{label:"Euphoric",value:"euphoric"},{label:"Anxious",value:"anxious"},{label:"Irritable",value:"irritable"},{label:"Labile",value:"labile and rapidly shifting"}]}],next:"mse-build-thought-process"},{id:"mse-build-thought-process",type:"input",module:3,title:"Thought Process",body:"How the patient organizes and connects ideas.",inputs:[{name:"thought-process",type:"checkbox",label:"Thought process",options:[{label:"Linear / goal-directed",value:"linear and goal-directed"},{label:"Circumstantial",value:"circumstantial"},{label:"Tangential",value:"tangential"},{label:"Loose associations",value:"loose associations"},{label:"Flight of ideas",value:"flight of ideas"},{label:"Thought blocking",value:"thought blocking"},{label:"Perseveration",value:"perseveration"},{label:"Word salad",value:"word salad"}]}],next:"mse-build-thought-content",safetyLevel:"warning"},{id:"mse-build-thought-content",type:"input",module:3,title:"Thought Content",body:"SI/HI screen and delusional content. **Document SI/HI exactly as classified — passive, active without plan, or active with plan/intent.**",inputs:[{name:"thought-content",type:"checkbox",label:"Thought content",options:[{label:"Denies SI",value:"denies suicidal ideation",exclusiveGroup:"si"},{label:"Passive SI",value:"passive suicidal ideation",exclusiveGroup:"si"},{label:"Active SI without plan",value:"active suicidal ideation without plan",exclusiveGroup:"si"},{label:"Active SI WITH plan",value:"active suicidal ideation with plan",exclusiveGroup:"si"},{label:"Active SI WITH plan AND intent",value:"active suicidal ideation with plan and intent",exclusiveGroup:"si"},{label:"Denies HI",value:"denies homicidal ideation",exclusiveGroup:"hi"},{label:"Passive HI",value:"passive homicidal ideation",exclusiveGroup:"hi"},{label:"Active HI without plan",value:"active homicidal ideation without plan",exclusiveGroup:"hi"},{label:"Active HI WITH plan",value:"active homicidal ideation with plan",exclusiveGroup:"hi"},{label:"No delusions",value:"no delusions",conflictsWith:["paranoid delusions","grandiose delusions","somatic delusions","religious delusions","erotomanic delusions","ideas of reference"]},{label:"Paranoid delusions",value:"paranoid delusions",conflictsWith:["no delusions"]},{label:"Grandiose delusions",value:"grandiose delusions",conflictsWith:["no delusions"]},{label:"Somatic delusions",value:"somatic delusions",conflictsWith:["no delusions"]},{label:"Religious delusions",value:"religious delusions",conflictsWith:["no delusions"]},{label:"Erotomanic delusions",value:"erotomanic delusions",conflictsWith:["no delusions"]},{label:"Ideas of reference",value:"ideas of reference",conflictsWith:["no delusions"]},{label:"Obsessions / compulsions present",value:"obsessions and compulsions present"}]}],next:"mse-build-perceptions",safetyLevel:"critical"},{id:"mse-build-perceptions",type:"input",module:4,title:"Perceptions",body:"Hallucinations and illusions. **Command auditory hallucinations to harm self/others = immediate safety concern.**",inputs:[{name:"perceptions",type:"checkbox",label:"Perceptions",options:[{label:"Denies hallucinations",value:"denies hallucinations",conflictsWith:["non-command auditory hallucinations","command auditory hallucinations without harm content","command auditory hallucinations to harm self","command auditory hallucinations to harm others","visual hallucinations","tactile hallucinations","olfactory hallucinations"]},{label:"Auditory — non-command",value:"non-command auditory hallucinations",conflictsWith:["denies hallucinations"]},{label:"Auditory — command (no harm)",value:"command auditory hallucinations without harm content",conflictsWith:["denies hallucinations"]},{label:"Auditory — command to harm SELF",value:"command auditory hallucinations to harm self",conflictsWith:["denies hallucinations"]},{label:"Auditory — command to harm OTHERS",value:"command auditory hallucinations to harm others",conflictsWith:["denies hallucinations"]},{label:"Visual hallucinations",value:"visual hallucinations",conflictsWith:["denies hallucinations"]},{label:"Tactile hallucinations",value:"tactile hallucinations",conflictsWith:["denies hallucinations"]},{label:"Olfactory hallucinations",value:"olfactory hallucinations",conflictsWith:["denies hallucinations"]},{label:"Illusions present",value:"illusions present",exclusiveGroup:"illusions"},{label:"No illusions",value:"no illusions",exclusiveGroup:"illusions"}]}],next:"mse-build-cognition",safetyLevel:"critical"},{id:"mse-build-cognition",type:"input",module:4,title:"Cognition",body:"Orientation, attention, and memory.",inputs:[{name:"cognition",type:"checkbox",label:"Cognition",options:[{label:"Alert and oriented x4",value:"alert and oriented to person, place, time, and situation",exclusiveGroup:"orientation"},{label:"Oriented x3",value:"oriented to person, place, and time",exclusiveGroup:"orientation"},{label:"Oriented x2",value:"oriented to person and place only",exclusiveGroup:"orientation"},{label:"Oriented x1",value:"oriented to person only",exclusiveGroup:"orientation"},{label:"Disoriented",value:"disoriented",exclusiveGroup:"orientation"},{label:"Attention intact",value:"attention intact",exclusiveGroup:"attention"},{label:"Attention impaired",value:"attention impaired",exclusiveGroup:"attention"},{label:"Memory intact",value:"memory intact (immediate, recent, remote)",conflictsWith:["short-term memory impairment","long-term memory impairment"]},{label:"Short-term memory impaired",value:"short-term memory impairment",conflictsWith:["memory intact (immediate, recent, remote)"]},{label:"Long-term memory impaired",value:"long-term memory impairment",conflictsWith:["memory intact (immediate, recent, remote)"]}]}],next:"mse-build-insight-judgment-risk"},{id:"mse-build-insight-judgment-risk",type:"input",module:5,title:"Insight, Judgment & Risk",body:"Patient's awareness of illness, decision-making, and overall risk tier. After Continue you will see the dictation summary.",inputs:[{name:"insight",type:"checkbox",label:"Insight",options:[{label:"Good insight",value:"good insight",exclusiveGroup:"insight"},{label:"Fair insight",value:"fair insight",exclusiveGroup:"insight"},{label:"Poor insight (anosognosia)",value:"poor insight",exclusiveGroup:"insight"}]},{name:"judgment",type:"checkbox",label:"Judgment",options:[{label:"Good judgment",value:"intact judgment",exclusiveGroup:"judgment"},{label:"Fair judgment",value:"fair judgment",exclusiveGroup:"judgment"},{label:"Poor judgment",value:"impaired judgment",exclusiveGroup:"judgment"}]},{name:"risk",type:"checkbox",label:"Risk stratification",options:[{label:"LOW risk (no SI/HI, protective factors)",value:"LOW suicide risk — no SI/HI, no plan, protective factors present",exclusiveGroup:"risk"},{label:"MODERATE risk (passive SI or prior attempts)",value:"MODERATE suicide risk — passive SI or prior attempts, limited protective factors",exclusiveGroup:"risk"},{label:"HIGH risk (active SI with plan, command AH, recent attempt)",value:"HIGH suicide risk — active SI with plan, intent, or command AH; admission and safety planning indicated",exclusiveGroup:"risk"}]}],citation:[1,2,3,4],next:"mse-build-summary",safetyLevel:"critical"},{id:"mse-build-summary",type:"result",module:5,title:"MSE Dictation Summary",body:`Your selections are formatted as clinical prose in the pop-up summary card. Tap **Copy to Clipboard**, then dictate or paste into the EMR.

If the card did not appear, tap **Start Over** and walk through the builder again.`,recommendation:"Verify all findings before submitting documentation. Risk stratification guides disposition and safety planning.",confidence:"definitive",summaryHook:"mse-dictation"}],c=["Start","Appearance & Behavior","Speech & Mood/Affect","Thought Process & Content","Perceptions & Cognition","Insight, Judgment & Risk"],d=[{num:1,text:"Sadock BJ, Sadock VA, Ruiz P. Kaplan & Sadock's Synopsis of Psychiatry: Behavioral Sciences/Clinical Psychiatry. 11th ed. Wolters Kluwer; 2015."},{num:2,text:"Nazarian DJ, Broder JS, Thiessen MEW, et al. ACEP Clinical Policy: Critical Issues in the Diagnosis and Management of the Adult Psychiatric Patient in the Emergency Department. Ann Emerg Med. 2017;69(4):480-498. (Current ACEP policy; a Severe Agitation Clinical Policy is in development.)"},{num:3,text:"Posner K, Brown GK, Stanley B, et al. The Columbia-Suicide Severity Rating Scale (C-SSRS): Initial Validity and Internal Consistency Findings From Three Multisite Studies With Adolescents and Adults. Am J Psychiatry. 2011;168(12):1266-1277."},{num:4,text:"Marx JA, Hockberger RS, Walls RM. Rosen's Emergency Medicine: Concepts and Clinical Practice. 9th ed. Elsevier; 2018. Chapter 100: Thought Disorders."}],e=a.length;export{e as PSYCHIATRY_ASSESSMENT_NODE_COUNT,a as PSYCHIATRY_ASSESSMENT_NODES,c as PSYCHIATRY_ASSESSMENT_MODULE_LABELS,b as PSYCHIATRY_ASSESSMENT_CRITICAL_ACTIONS,d as PSYCHIATRY_ASSESSMENT_CITATIONS};
