import"./shared-dwph60jr.js";var i=[{text:"Acute, fluctuating, inattentive, or off-baseline cognitive change is delirium or medical illness until proven otherwise. Do not diagnose dementia from one ED screen during an acute syndrome.",nodeId:"dementia-delirium-first"},{text:"A comfortable dementia diagnosis requires acquired persistent decline, functional impact, collateral history, and exclusion of delirium, medication toxicity, depression, and other reversible mimics.",nodeId:"dementia-diagnosis"},{text:"Do not treat asymptomatic bacteriuria as the cause of confusion without urinary symptoms, systemic infection signs, or a compelling source gap.",nodeId:"dementia-infection-edge"},{text:"Agitation in dementia requires a medical trigger screen and least-restrictive safety plan before antipsychotics or restraint, unless immediate danger prevents essential care.",nodeId:"dementia-agitation-bridge"},{text:"Unsafe discharge, wandering, inability to manage meds or ADLs, caregiver failure, suspected neglect, or lack of reliable supervision needs protected disposition planning.",nodeId:"dementia-disposition"},{text:"Screen for Lewy body or Parkinson disease dementia before giving any antipsychotic. Fluctuating cognition, recurrent visual hallucinations, REM sleep behavior disorder, or parkinsonism signals neuroleptic sensitivity; avoid high-potency dopamine blockers such as haloperidol and risperidone and de-escalate nonpharmacologically first.",nodeId:"dementia-lewy-body"},{text:"Obtain urgent ED neuroimaging for red flags rather than deferring to outpatient MRI: acute neurologic deficit, severe headache, seizure, head trauma or fall, anticoagulation, rapid decline, cancer or immunosuppression, fever or meningismus, papilledema, new gait or urinary symptoms, or a young, atypical, focal, or rapidly progressive course.",nodeId:"dementia-imaging"}],e=[{id:"dementia-start",type:"question",module:1,title:"Dementia - New Cognitive Concern",body:`[Dementia steps](#/info/dementia-steps) | [Differential](#/info/dementia-differential-guide) | [Diagnosis comfort](#/info/dementia-diagnosis-guide)

Start by separating **acute altered mental status** from **persistent acquired cognitive decline**.

**ED framing:** dementia is usually not diagnosed from a single ED visit. The ED role is to detect dangerous mimics, document the cognitive syndrome, obtain collateral, identify functional impairment, and route the patient to safe follow-up or protected disposition.

**Core questions:**
1. Is this delirium, hypoglycemia, stroke, infection, medication toxicity, intoxication, withdrawal, or other acute illness?
2. If chronic/progressive, is there objective cognitive decline plus loss of independence?
3. Is discharge safe today?`,citation:[1,2,3,6],options:[{label:"Acute, fluctuating, or off baseline",description:"Treat as delirium or medical illness first.",next:"dementia-delirium-first",urgency:"critical"},{label:"Persistent progressive memory or thinking decline",description:"Build the dementia differential and diagnostic frame.",next:"dementia-differential",urgency:"routine"},{label:"Agitation, wandering, refusal, or unsafe behavior",description:"Safety and reversible trigger pathway.",next:"dementia-agitation-bridge",urgency:"urgent"},{label:"Caregiver, placement, driving, meds, or function problem",description:"Complications and disposition pathway.",next:"dementia-complications",urgency:"urgent"}],summary:"Separate delirium from chronic cognitive decline, then prove functional impact and discharge safety.",safetyLevel:"critical"},{id:"dementia-delirium-first",type:"question",module:1,title:"Delirium First",body:`**Do not call this dementia until acute causes are addressed.**

Delirium clues: acute onset, fluctuation, inattention, altered arousal, disorganized thinking, hallucinations, sleep-wake reversal, or sudden loss of baseline function. Dementia is a major delirium risk factor, but delirium is the actionable emergency. [2,3]

**Immediate ED checks:**
- POC glucose, oxygenation, temperature, vitals
- Medication/toxin/withdrawal review
- Pain, urinary retention, constipation, dehydration
- Focal neurologic deficit, fall/head strike, seizure, anticoagulation
- Infection only when supported by symptoms, signs, vitals, exam, or labs

Use linked consults when the pattern fits: [Delirium](#/tree/delirium), [Hypoglycemia](#/tree/hypoglycemia), [Stroke](#/tree/stroke), [ICH](#/tree/ich), [AMS Hub](#/tree/altered-mental-status-hub).`,citation:[2,3,4],options:[{label:"Dangerous medical or neurologic trigger possible",description:"Work up and stabilize acute cause first.",next:"dementia-acute-mimics",urgency:"critical"},{label:"Infection concern",description:"Use infection edge case and avoid asymptomatic bacteriuria trap.",next:"dementia-infection-edge",urgency:"urgent"},{label:"Agitation blocking care",description:"Use dementia agitation bridge.",next:"dementia-agitation-bridge",urgency:"urgent"},{label:"Acute syndrome treated or excluded",description:"Proceed to chronic cognitive diagnosis frame.",next:"dementia-differential",urgency:"routine"}],summary:"Acute cognitive change is delirium or medical illness until proven otherwise.",safetyLevel:"critical"},{id:"dementia-acute-mimics",type:"info",module:1,title:"Time-Sensitive Mimics",body:`**Do not miss these before labeling dementia progression:** [2,3,6]

**Neurologic:** stroke/TIA, ICH/subdural, seizure or nonconvulsive seizure, CNS infection, normal pressure hydrocephalus, rapidly progressive dementia/prion pattern, tumor.

**Metabolic/toxic:** hypoglycemia, hyponatremia/hypernatremia, hypercalcemia, renal/hepatic failure, hypercarbia/hypoxia, thyroid disease, B12 deficiency, medication toxicity, alcohol/benzodiazepine withdrawal.

**Psychiatric/sensory/sleep:** depression, grief, psychosis, severe anxiety, sleep apnea, hearing/vision loss, isolation.

**Rapidly progressive or atypical course:** weeks to months, myoclonus, seizures, focal deficits, gait disorder, early parkinsonism, prominent hallucinations, personality/language change, young onset, cancer/immunosuppression, or systemic inflammatory features should trigger neurology and advanced evaluation.`,citation:[1,2,6],next:"dementia-differential",summary:"Exclude delirium, stroke, metabolic, medication, psychiatric, sensory, and rapidly progressive mimics.",safetyLevel:"critical"},{id:"dementia-differential",type:"question",module:2,title:"Differential Diagnosis Early",body:`[Differential guide](#/info/dementia-differential-guide)

Place the differential before the label. Dementia is a syndrome, not a single disease.

**Common patterns:** [1,2,6]
- Alzheimer disease: insidious episodic memory decline, word-finding difficulty, impaired learning
- Vascular cognitive impairment: stepwise decline, stroke history, focal signs, executive dysfunction
- Lewy body dementia: fluctuating cognition, visual hallucinations, REM sleep behavior disorder, parkinsonism, neuroleptic sensitivity
- Frontotemporal dementia: early behavior/personality, disinhibition, apathy, compulsions, language-predominant syndrome
- Parkinson disease dementia: established parkinsonism before cognitive syndrome
- Normal pressure hydrocephalus: gait first, cognitive slowing, urinary symptoms, ventriculomegaly
- Reversible or contributory: depression, sleep apnea, hearing/vision loss, B12/thyroid/metabolic disease, alcohol, medications`,citation:[1,2,6],options:[{label:"Chronic progressive syndrome likely",description:"Obtain collateral and functional impairment history.",next:"dementia-collateral-function",urgency:"routine"},{label:"Lewy body or Parkinson pattern",description:"Avoid high-potency dopamine blockade if agitation occurs.",next:"dementia-lewy-body",urgency:"urgent"},{label:"Rapid, atypical, young, or focal course",description:"Escalate diagnostic urgency.",next:"dementia-imaging",urgency:"urgent"},{label:"Depression, meds, sleep, sensory, metabolic likely",description:"Treat contributors and arrange reassessment.",next:"dementia-workup-labs",urgency:"routine"}],summary:"Dementia is a syndrome; classify the likely pattern and reversible contributors early."},{id:"dementia-collateral-function",type:"info",module:2,title:"Collateral and Function",body:`**Collateral is required.** The patient may not recognize the deficit, and ED cognitive screening can be confounded by delirium, hearing, language, education, fatigue, pain, and stress. [1,2]

Ask family/caregiver/facility:
- Baseline cognition, language, gait, sleep, behavior, and independence
- Time course: sudden, fluctuating, stepwise, or slowly progressive
- ADLs: bathing, dressing, toileting, feeding, transferring
- IADLs: meds, finances, cooking, shopping, transportation, phone use
- Safety: falls, wandering, stove accidents, driving, firearms, scams, missed dialysis/meds
- Caregiver capacity: burnout, supervision gaps, neglect, abuse, substance use in home

**Functional impact is the line:** objective cognitive decline without functional loss is closer to mild cognitive impairment. Cognitive decline with loss of independence supports major neurocognitive disorder/dementia.`,citation:[1,2,6],next:"dementia-cognitive-screen",summary:"Collateral and loss of ADL/IADL independence are essential to diagnosis and disposition."},{id:"dementia-cognitive-screen",type:"question",module:3,title:"Cognitive Screen",body:`**Use a screen to document, not to diagnose alone.** [1,2,6]

Useful ED/outpatient screens:
- Mini-Cog: fast, includes recall and clock drawing
- MoCA or SLUMS: broader cognitive domains when time allows
- 4AT or CAM if delirium is possible
- Clock drawing, 3-word recall, orientation, attention, naming, executive tasks

**Document conditions:** hearing aids/glasses, interpreter, education/language mismatch, intoxication, pain, sleep deprivation, delirium features.

**A normal brief screen does not rule out early dementia.** An abnormal screen during delirium does not diagnose dementia.`,citation:[1,2,6],options:[{label:"Abnormal screen with functional decline",description:"Diagnosis likely enough to explain and route.",next:"dementia-diagnosis",urgency:"routine"},{label:"Abnormal screen but acute illness or delirium present",description:"Treat acute illness and reassess later.",next:"dementia-delirium-first",urgency:"urgent"},{label:"Screen normal but collateral concerning",description:"Arrange outpatient neurocognitive follow-up.",next:"dementia-workup-labs",urgency:"routine"},{label:"Unable to screen reliably",description:"Use collateral and safety risk to guide disposition.",next:"dementia-disposition",urgency:"urgent"}],summary:"Screens support documentation, but diagnosis needs time course, function, and collateral."},{id:"dementia-diagnosis",type:"info",module:3,title:"How to Be Comfortable Diagnosing",body:`[Diagnosis comfort guide](#/info/dementia-diagnosis-guide)

You can be clinically comfortable saying **suspected dementia / major neurocognitive disorder** when all are present: [1,2]

1. Acquired decline from previous cognitive baseline.
2. Persistent or progressive course, not just hours to days.
3. Objective cognitive abnormality on history, exam, screen, or prior records.
4. Functional impact: IADL or ADL impairment from cognition.
5. Collateral supports the time course and baseline change.
6. Delirium, intoxication, medication toxicity, depression, sensory impairment, and major metabolic mimics are reasonably excluded or identified as contributors.

**Use cautious language in the ED:** "This pattern is concerning for dementia, but outpatient longitudinal assessment is needed to confirm type and stage."`,citation:[1,2,6],next:"dementia-workup-labs",summary:"Diagnosis comfort requires persistent acquired decline, objective abnormality, functional impact, and collateral."},{id:"dementia-workup-labs",type:"info",module:4,title:"Initial Workup",body:`**ED testing is targeted to acuity and safety. Outpatient diagnostic evaluation is broader and longitudinal.** [1,2]

**Usually reasonable baseline workup when new concern is credible:**
- CBC, CMP with calcium/renal/hepatic function, glucose
- TSH, vitamin B12
- Depression screen, sleep, substance/alcohol screen when relevant
- Medication review: anticholinergics, sedatives, opioids, steroids, dopamine blockers, polypharmacy
- Hearing/vision barriers and social safety screen

**Do not shotgun UA for chronic confusion alone.** Send UA/culture when urinary symptoms, fever, sepsis physiology, flank/suprapubic pain, catheter complication, or no other source with systemic signs.

**Biomarkers and amyloid/tau testing:** specialty-directed. They do not replace clinical syndrome, function, collateral, and counseling.`,citation:[1,2,4,6],next:"dementia-imaging",summary:"Workup looks for reversible contributors and safety threats; biomarkers are specialty-directed."},{id:"dementia-imaging",type:"question",module:4,title:"Imaging and Referral",body:`**Structural brain imaging is part of many diagnostic evaluations, but ED urgency depends on red flags.** [1,2]

**ED CT/urgent imaging triggers:**
- Acute neurologic deficit, severe headache, seizure, head trauma/fall, anticoagulation, rapid decline, cancer/immunosuppression, fever/meningismus, papilledema
- New gait disorder, urinary symptoms, or ventriculomegaly concern for NPH
- Young onset, atypical syndrome, focal signs, or rapidly progressive course

**Outpatient MRI brain** is generally preferred when stable and available because it better characterizes vascular burden, atrophy patterns, mass/subdural, and structural mimics.

**Refer:** primary care/geriatrics/neurology/neuropsychology based on severity, local access, and need for diagnostic confirmation or disease-specific therapy discussion.`,citation:[1,2],options:[{label:"Red flags or acute neurologic concern",description:"ED imaging and urgent consult pathway.",next:"dementia-acute-mimics",urgency:"critical"},{label:"Stable chronic syndrome",description:"Arrange outpatient imaging/referral and safety plan.",next:"dementia-type-patterns",urgency:"routine"},{label:"Possible NPH",description:"Gait-first triad or ventriculomegaly concern.",next:"dementia-nph",urgency:"urgent"}],summary:"Image urgently for red flags; stable chronic decline can often be routed to outpatient MRI/referral."},{id:"dementia-type-patterns",type:"info",module:4,title:"Subtype Clues",body:`**Do not overcall subtype from one visit, but document clues that guide follow-up.** [1,2]

- Alzheimer pattern: memory and learning predominant, gradual progression.
- Vascular: stepwise decline, executive dysfunction, stroke/TIA history, focal signs.
- Lewy body: fluctuations, recurrent visual hallucinations, REM sleep behavior disorder, parkinsonism, antipsychotic sensitivity.
- Frontotemporal: early personality/behavior/language change, disinhibition, compulsions, apathy, loss of empathy.
- Parkinson disease dementia: motor Parkinson disease established before dementia.
- NPH: gait disturbance usually leads, plus cognitive slowing and urinary symptoms.
- Rapidly progressive: weeks to months with myoclonus, ataxia, seizures, focal findings, systemic inflammatory/cancer/immunosuppression context.`,citation:[1,2],next:"dementia-complications",summary:"Subtype clues shape referral and medication safety, but follow-up confirms the diagnosis."},{id:"dementia-lewy-body",type:"info",module:4,title:"Lewy Body / Parkinson Dementia Pattern",body:`**High-risk medication note:** suspected Lewy body dementia or Parkinson disease dementia changes the agitation plan. [2,5,7]

Clues:
- Fluctuating cognition and alertness
- Recurrent formed visual hallucinations
- REM sleep behavior disorder
- Parkinsonism
- Marked sensitivity to antipsychotics

Avoid or use extreme caution with high-potency dopamine blockers such as haloperidol and risperidone. If medication is unavoidable for safety, favor nonpharmacologic de-escalation first and use the lowest-risk, lowest-dose option with careful monitoring.

Use the detailed pathway: [Dementia & Agitation](#/tree/dementia-agitation).`,citation:[2,5,7],next:"dementia-complications",summary:"Lewy body/Parkinson dementia increases neuroleptic sensitivity risk and changes agitation medication choice.",safetyLevel:"critical"},{id:"dementia-nph",type:"info",module:4,title:"Normal Pressure Hydrocephalus Pattern",body:`Consider NPH when gait impairment is early or dominant, especially with cognitive slowing and urinary urgency/incontinence.

**ED role:**
- Do not promise reversibility from the ED.
- Look for unsafe gait, falls, subdural/trauma, infection, medication effects, and other mimics.
- If CT shows ventriculomegaly or clinical suspicion is strong, route to neurology/neurosurgery or outpatient NPH evaluation depending on acuity.

**Disposition:** gait instability, recurrent falls, unsafe home, or caregiver failure may require PT/OT, observation, admission, or protected placement.`,citation:[1,2],next:"dementia-disposition",summary:"Gait-first cognitive decline with urinary symptoms should trigger NPH consideration and safety planning."},{id:"dementia-infection-edge",type:"question",module:5,title:"Infection Edge Case",body:`[Infection guide](#/info/dementia-infection-guide)

Patients with dementia can present atypically, but **confusion alone is not a UTI diagnosis**. IDSA recommends observation and assessment for other causes rather than antibiotics for bacteriuria with delirium/confusion when there are no urinary symptoms or systemic infection signs. [4]

**Treat infection when supported by:** fever, hypothermia, sepsis physiology, localizing symptoms/signs, respiratory findings, cellulitis/wound, abdominal source, meningismus, urinary symptoms, flank pain, catheter obstruction/trauma, or convincing lab/imaging pattern.

**Avoid:** automatic UA -> positive culture -> antibiotics for chronic confusion, falls, foul-smelling urine, or baseline dementia behavior without supportive syndrome.`,citation:[3,4],options:[{label:"Systemic or localizing infection signs",description:"Treat source and manage delirium risk.",next:"dementia-infection-treat",urgency:"urgent"},{label:"Bacteriuria only, no urinary/systemic signs",description:"Do not anchor on UTI.",next:"dementia-workup-labs",urgency:"routine"},{label:"Agitation or delirium persists",description:"Move to trigger and safety pathway.",next:"dementia-agitation-bridge",urgency:"urgent"}],summary:"Confusion alone is not a UTI diagnosis; treat infection when symptoms or systemic signs support it.",safetyLevel:"warning"},{id:"dementia-infection-treat",type:"info",module:5,title:"Infection With Dementia",body:`**Management principles:**
- Treat the confirmed or strongly suspected source.
- Correct dehydration, hypoxia, fever, pain, retention, and constipation.
- Avoid deliriogenic medications when possible.
- Reassess mental status after source control and supportive care.
- Consider admission when infection causes delirium, poor intake, falls, inability to take antibiotics, sepsis risk, or unsafe supervision.

**Documentation phrase:** "Cognitive baseline is dementia, but the change today appears acute and is being managed as delirium/medical illness superimposed on dementia."`,citation:[3,4],next:"dementia-disposition",summary:"Treat true infection and delirium support together, then reassess cognitive baseline."},{id:"dementia-agitation-bridge",type:"question",module:5,title:"Agitation / Behavior Crisis",body:`**Agitation is usually a symptom, not the diagnosis.** [3,5,7]

First screen:
- Immediate danger to patient/staff or essential care blocked?
- Pain, urinary retention, constipation, hunger/thirst, sleep deprivation, hypoxia, hypoglycemia?
- Infection with supportive signs?
- Medication toxicity, withdrawal, intoxication?
- Fall/head injury, subdural, seizure, stroke?
- Caregiver/environmental trigger?

Use nonpharmacologic de-escalation first when safe: reduce stimulation, one calm speaker, glasses/hearing aids, familiar person, food/water/toileting, pain control, mobility aid, daylight/sleep protection.

For the medication/legal pathway, open [Dementia & Agitation](#/tree/dementia-agitation).`,citation:[3,5,7],options:[{label:"Immediate danger or essential care blocked",description:"Use agitation consult now.",next:"dementia-agitation-now",urgency:"critical"},{label:"Redirectable after support",description:"Address triggers and disposition risk.",next:"dementia-complications",urgency:"routine"},{label:"Capacity/refusal/legal question",description:"Use capacity and safety pathway.",next:"dementia-capacity-safety",urgency:"urgent"}],summary:"Screen medical triggers first; use least-restrictive safety and the detailed agitation pathway when needed.",safetyLevel:"critical"},{id:"dementia-agitation-now",type:"result",module:5,title:"Open Dementia Agitation Consult",body:`Use the dedicated agitation consult for medication choice, Lewy body/Parkinson cautions, Texas capacity/hold distinctions, restraint documentation, and protected disposition.

[Dementia & Agitation](#/tree/dementia-agitation)`,recommendation:"Open the Dementia & Agitation pathway when behavior creates immediate danger, blocks essential care, or raises legal/capacity questions.",confidence:"recommended",citation:[3,5,7],summary:"Use the dedicated agitation consult for safety, meds, capacity, and legal/disposition details.",safetyLevel:"critical"},{id:"dementia-complications",type:"question",module:5,title:"Complications to Act On",body:`[Safety guide](#/info/dementia-safety-guide)

Look beyond the memory complaint. Dementia complications often drive ED disposition.

**High-yield complications:**
- Falls, wandering, unsafe gait, getting lost
- Medication errors, missed dialysis/appointments, inability to manage insulin/anticoagulants
- Poor intake, dehydration, weight loss, dysphagia, aspiration
- Driving, stove/firearms, financial exploitation, scams
- Caregiver burnout, neglect, abuse, unsafe home, no supervision
- Agitation, hallucinations, sleep reversal, elopement risk
- Capacity, surrogate, goals of care, placement needs`,citation:[1,2,5],options:[{label:"Safety, capacity, neglect, or caregiver failure",description:"Use protected disposition pathway.",next:"dementia-capacity-safety",urgency:"urgent"},{label:"Falls, gait, ADL loss, or placement concern",description:"PT/OT, case management, admission/obs consideration.",next:"dementia-disposition",urgency:"urgent"},{label:"Agitation or psychosis",description:"Use agitation bridge.",next:"dementia-agitation-bridge",urgency:"urgent"},{label:"Stable with reliable support",description:"Discharge planning and follow-up.",next:"dementia-discharge",urgency:"routine"}],summary:"Dementia complications often decide ED disposition more than the cognitive score."},{id:"dementia-capacity-safety",type:"info",module:5,title:"Capacity and Safety",body:`**Capacity is decision-specific. Dementia diagnosis alone does not remove capacity.** [2]

Assess the exact decision: refusal of workup, discharge, transfer, medications, placement, or procedure.

Capacity elements:
- Understand relevant information
- Appreciate personal consequences
- Reason about options
- Communicate a stable choice

If lacks capacity and unsafe: identify surrogate/medical POA/guardian, involve social work/case management, use least-restrictive elopement precautions, and consider admission/observation until safe disposition exists.

If neglect, abuse, exploitation, or unsafe dependent adult situation is suspected: involve social work and Adult Protective Services per local policy.`,citation:[1,2],next:"dementia-disposition",summary:"Capacity is decision-specific; unsafe incapacity needs surrogate, social work, and protected disposition.",safetyLevel:"critical"},{id:"dementia-disposition",type:"question",module:6,title:"Disposition Decision",body:`**Do not discharge the diagnosis. Discharge the actual safety situation.**

**ED discharge can be reasonable when:**
- No delirium or dangerous mimic requiring treatment
- Vitals/labs/exam do not suggest unstable medical illness
- Patient can eat, ambulate/transfer safely, and take meds safely with support
- Reliable caregiver/supervision and follow-up exist
- No active wandering, elopement, abuse/neglect, suicidal/homicidal risk, or unsafe refusal
- Clear return precautions and outpatient diagnostic plan

**Observe/admit/protected placement when:** delirium, infection needing IV/support, recurrent falls, unsafe gait, no caregiver, caregiver failure, medication mismanagement, aspiration/poor intake, agitation danger, lack of capacity for safe discharge, or placement cannot be arranged.`,citation:[1,2,3],options:[{label:"Safe with reliable supervision",description:"Discharge with cognitive follow-up and safety plan.",next:"dementia-discharge",urgency:"routine"},{label:"Unsafe home, no supervision, falls, ADL failure",description:"Protected disposition.",next:"dementia-admit",urgency:"urgent"},{label:"Delirium, infection, neuro event, or unstable medical issue",description:"Admit or observation based on severity.",next:"dementia-admit",urgency:"critical"}],summary:"Disposition turns on medical stability, functional safety, supervision, capacity, and caregiver reliability.",safetyLevel:"warning"},{id:"dementia-discharge",type:"result",module:6,title:"Safe Discharge Plan",body:`**Discharge elements:**
- Name the working diagnosis: suspected dementia, mild cognitive impairment, delirium resolved, or cognitive concern needing evaluation
- Give caregiver-facing safety plan: meds, meals, hydration, falls, wandering, stove/driving/firearms, sleep, follow-up
- Arrange PCP/geriatrics/neurology/neuropsychology pathway
- Request outpatient MRI or imaging review when indicated
- Review med list for anticholinergics/sedatives and high-risk duplicate meds
- Return precautions: new confusion, fever, fall/head injury, focal neuro deficit, inability to walk/eat/drink, unsafe behavior, caregiver inability

**ED wording:** "This visit did not show an immediately dangerous cause, but the pattern needs formal outpatient cognitive evaluation."`,recommendation:"Discharge only with reliable supervision, safety plan, medication review, and arranged cognitive follow-up.",confidence:"recommended",citation:[1,2,6],summary:"Safe discharge requires supervision, safety plan, medication review, and outpatient cognitive evaluation."},{id:"dementia-admit",type:"result",module:6,title:"Observation, Admission, or Protected Placement",body:`**Use observation/admission/protected disposition for:**
- Delirium or medical illness superimposed on dementia
- Unsafe gait, recurrent falls, inability to transfer, unsafe ambulation
- Medication mismanagement with high-risk drugs
- Poor intake, dehydration, aspiration risk, failure to thrive
- Wandering/elopement risk or unsafe behavior
- No reliable caregiver/supervision
- Suspected abuse, neglect, exploitation
- Lack of capacity for safe discharge and no immediate safe surrogate plan

**Consults/resources:** case management, social work, PT/OT, pharmacy med reconciliation, geriatrics/neurology when available, psychiatry only when primary psychiatric emergency or capacity/behavioral expertise is needed.`,recommendation:"Admit, observe, or arrange protected placement when medical stability, function, supervision, or capacity cannot support safe discharge.",confidence:"recommended",citation:[1,2,3],summary:"Protected disposition is appropriate when function, supervision, or medical stability cannot support discharge.",safetyLevel:"critical"}],n=["Triage","Diff","Dx","Workup","Complications","Dispo"],t=[{num:1,text:"Alzheimer's Association. Clinical Practice Guideline for the Diagnostic Evaluation, Testing, Counseling, and Disclosure of Suspected Alzheimer's Disease and Related Disorders. Alzheimers Dement. 2024."},{num:2,text:"NICE Guideline NG97. Dementia: assessment, management and support for people living with dementia and their carers. Updated 2025."},{num:3,text:"NICE Clinical Guideline CG103. Delirium: prevention, diagnosis and management in hospital and long-term care. Updated 2023."},{num:4,text:"Nicolle LE, et al. Clinical Practice Guideline for the Management of Asymptomatic Bacteriuria: 2019 Update by IDSA. Clin Infect Dis. 2019;68(10):e83-e110."},{num:5,text:"American Geriatrics Society 2023 Updated AGS Beers Criteria for Potentially Inappropriate Medication Use in Older Adults. J Am Geriatr Soc. 2023;71(7):2052-2081."},{num:6,text:"Petersen RC, et al. Practice guideline update summary: Mild cognitive impairment. Neurology. 2018;90(3):126-135."},{num:7,text:"U.S. Food and Drug Administration. Public Health Advisory: deaths with antipsychotics in elderly patients with behavioral disturbances. 2005; boxed warning remains in labeling."}],a=e.length;export{a as DEMENTIA_NODE_COUNT,e as DEMENTIA_NODES,n as DEMENTIA_MODULE_LABELS,i as DEMENTIA_CRITICAL_ACTIONS,t as DEMENTIA_CITATIONS};
