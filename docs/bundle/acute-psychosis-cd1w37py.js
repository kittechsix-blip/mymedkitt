import"./shared-747pq79z.js";var b=[{text:"New-onset psychosis age >45 = medical cause until proven otherwise",nodeId:"ap-start"},{text:"First-break psychosis needs targeted medical assessment - red flags drive expanded workup",nodeId:"ap-workup"},{text:"Anti-NMDA receptor encephalitis: young women, prodrome, movement disorders",nodeId:"ap-nmda"},{text:"Rule out delirium: acute onset, fluctuating, inattention, visual hallucinations",nodeId:"ap-delirium"}],a=[{id:"ap-start",type:"question",module:1,title:"Acute Psychosis Assessment",body:`**First-break or new-onset psychosis?**

**Key questions:**
* Age at onset?
* Prior psychiatric history?
* Onset timing (hours vs weeks)?
* Substance use?

**Red flags for organic cause:**
* Age >45 with no prior psych history
* Acute onset (hours-days)
* Visual hallucinations predominant
* Fluctuating mental status
* Abnormal vital signs
* New neurological deficits
* Recent illness/prodrome`,options:[{label:"First-Break (No Prior History)",description:"New-onset psychosis - full workup needed",next:"ap-age"},{label:"Known Psychiatric Patient",description:"Established diagnosis - exacerbation",next:"ap-known",urgency:"urgent"},{label:"Currently Agitated",description:"Safety first - de-escalate before workup",next:"ap-agitated",urgency:"critical"}],citation:[1],summary:"Assess first-break vs known psychiatric patient. Red flags drive medical workup intensity."},{id:"ap-age",type:"question",module:1,title:"Age at Onset",body:`**Age strongly predicts etiology:**

**Typical age of onset for PRIMARY psychotic disorders:**
* Schizophrenia: 18-25 (men), 25-35 (women)
* Bipolar with psychosis: 20-30
* Brief psychotic disorder: 30-50

**Late-onset psychosis (>45) without prior history:**
* Medical/neurological cause in majority
* Dementia, delirium, stroke
* Parkinson's, Lewy body
* Substance-induced
* Brain tumor

**Very young onset (<13):**
* Consider organic causes, developmental disorders`,options:[{label:"Age <45",description:"Typical age range - still needs organic workup",next:"ap-workup"},{label:"Age >=45",description:"High likelihood organic cause - extensive workup",next:"ap-late-onset",urgency:"urgent"}],citation:[2],summary:"First psychosis age >=45 = organic cause likely. Full medical workup needed."},{id:"ap-agitated",type:"info",module:1,title:"Safety First",body:`**Address agitation before diagnostic workup:**

**-> [Acute Agitation Consult](#/tree/acute-agitation)**

**Priorities:**
1. Verbal de-escalation (BETA protocol)
2. Chemical restraint if de-escalation fails
3. Physical restraint only if immediately necessary

**Once patient is calm and cooperative:**
Return to this consult for psychosis workup.

**Consider during sedation:**
* POC glucose (rule out hypoglycemia)
* Vital signs (fever, tachycardia = organic)
* Quick neuro check if possible`,citation:[3],next:"ap-start",summary:"Agitated patient - use Acute Agitation consult first, then return for workup."},{id:"ap-known",type:"info",module:1,title:"Known Psychiatric Patient",body:`**Exacerbation of known psychotic disorder:**

**Still consider organic causes if:**
* Presentation differs from baseline
* Abnormal vital signs
* New neurological symptoms
* Medication changes or non-adherence
* Recent substance use

**Common triggers for exacerbation:**
* Medication non-adherence (#1 cause)
* Substance use
* Psychosocial stressors
* Sleep deprivation
* Medication interactions

**Minimum workup:**
* Vital signs, POC glucose
* Urine drug screen
* Medication levels if applicable (lithium, valproate)`,citation:[1],next:"ap-treatment",summary:"Known psychiatric patient - check for triggers, ensure minimum workup."},{id:"ap-workup",type:"info",module:2,title:"First-Break Psychosis Workup",body:`**Targeted first-break psychosis workup:**

Medical/neurologic causes are uncommon in low-risk young adults but high-impact when missed. Use red flags to decide how broad to go.

**Core ED assessment:**
* Full vitals, glucose, medication/substance history
* CBC, CMP, glucose
* TSH when thyroid symptoms, mood syndrome, or unclear cause
* Urinalysis if urinary symptoms, pregnancy concern, elderly, or delirium concern
* Urine drug screen when substance-induced symptoms are plausible
* ECG before QT-prolonging antipsychotics or if overdose/cardiac risk

**Consider when risk factors or red flags:**
* B12, folate
* RPR/VDRL and HIV based on risk, local protocol, or atypical presentation
* Ammonia (hepatic encephalopathy)
* Blood alcohol level
* Heavy metals (lead, mercury)
* Ceruloplasmin (Wilson's disease if <40)
* ANA, ESR (autoimmune)`,citation:[4],next:"ap-imaging",summary:"First-break psychosis: vitals/glucose plus targeted labs; broaden with age, red flags, substance, or neurologic features."},{id:"ap-late-onset",type:"info",module:2,title:"Late-Onset Psychosis Workup",body:`**Age >45 first psychosis = extensive workup:**

**High-yield investigations:**
* **CT head** (stroke, tumor, hemorrhage)
* **MRI brain** (if CT unrevealing)
* **LP** (if meningitis/encephalitis suspected)
* **EEG** (seizures, encephalopathy)

**Labs (in addition to standard):**
* Ammonia
* Cortisol (Cushing's, Addison's)
* Parathyroid hormone
* Anti-NMDA receptor antibodies
* Paraneoplastic panel
* HIV, RPR

**Consider:**
* Neurology consult
* Formal cognitive testing`,citation:[2,5],next:"ap-imaging",summary:"Late-onset psychosis: CT/MRI, LP if indicated, EEG, extensive labs, neurology consult."},{id:"ap-imaging",type:"question",module:2,title:"Neuroimaging",body:`**When to image:**

**CT head indicated in the ED if:**
* Age >45 with first psychiatric symptoms
* Focal neurological deficits
* Headache, seizure, or decreased consciousness
* Recent head trauma
* Papilledema
* Anticoagulation or immunosuppression
* Atypical presentation or delirium features

**MRI preferred if:**
* Concern for encephalitis
* Demyelinating disease
* Subacute neurologic symptoms
* Small lesions missed on CT
* Stable first-episode psychosis needing non-emergent structural evaluation

**Yield of routine imaging:**
* Clinically relevant findings are low without neurologic or atypical features
* Yield rises with focal neuro signs, late onset, delirium, trauma, headache, or seizures`,options:[{label:"Imaging Normal",description:"No structural cause identified",next:"ap-delirium"},{label:"Abnormality Found",description:"Structural lesion, stroke, or other finding",next:"ap-organic-cause"},{label:"Deferring Imaging",description:"Clinical judgment: low suspicion",next:"ap-delirium"}],citation:[4,5],summary:"Image first-break psychosis based on risk factors: age >45, focal deficits, headache/seizure, trauma, delirium, atypical features."},{id:"ap-organic-cause",type:"info",module:2,title:"Organic Cause Identified",body:`**Treat the underlying cause:**

**Common organic causes of psychosis:**

| Cause | Treatment |
|-------|----------|
| Stroke | Neurology, supportive |
| Tumor | Neurosurgery, oncology |
| Encephalitis | Acyclovir, immunotherapy |
| Metabolic | Correct derangement |
| Thyroid | Levothyroxine/PTU |
| Substance | Supportive, time |
| Medication | Discontinue |

**Antipsychotics for symptom control:**
* Low-dose, short-acting preferred
* Quetiapine often well-tolerated
* Avoid in Parkinson's, Lewy body (except quetiapine/clozapine)

**Disposition:** Based on underlying cause.`,citation:[5],next:"ap-disposition",summary:"Organic psychosis identified - treat underlying cause, low-dose antipsychotic PRN."},{id:"ap-delirium",type:"question",module:3,title:"Delirium vs Primary Psychosis",body:`**Critical distinction - treatment differs:**

| Feature | Delirium | Primary Psychosis |
|---------|----------|------------------|
| **Onset** | Hours-days | Weeks-months |
| **Course** | Fluctuating | Stable |
| **Attention** | Impaired | Intact |
| **Hallucinations** | Visual | Auditory |
| **Orientation** | Disoriented | Oriented |
| **Sleep-wake** | Disrupted | Variable |
| **Vital signs** | Often abnormal | Usually normal |
| **Medical cause** | Present | Absent |

**If delirium suspected:**
-> [Psych Medical Stability](#/tree/medical-clearance-psych)`,options:[{label:"Delirium Features Present",description:"Fluctuating, inattentive, visual hallucinations",next:"ap-delirium-yes",urgency:"urgent"},{label:"Primary Psychosis Likely",description:"Stable, auditory hallucinations, intact attention",next:"ap-nmda-screen"}],citation:[1,6],summary:"Delirium: fluctuating, inattention, visual hallucinations. Psychosis: stable, auditory."},{id:"ap-delirium-yes",type:"info",module:3,title:"Delirium Identified",body:`**Delirium is a medical emergency:**

**-> [Psych Medical Stability](#/tree/medical-clearance-psych)**

**This is NOT a psychiatric admission.**

**Search for cause:**
* Infection (UTI, pneumonia, meningitis)
* Metabolic (glucose, sodium, calcium)
* Drugs (anticholinergics, benzos, opioids, withdrawal)
* Hypoxia, hypercapnia
* Urinary retention, fecal impaction
* Pain

**Avoid:**
* Antipsychotics as first-line (unless severe agitation)
* Benzodiazepines (worsen delirium, except in withdrawal)
* Physical restraints (increase mortality)`,citation:[6],next:"ap-disposition",summary:"Delirium identified - NOT psych admission. Treat underlying cause."},{id:"ap-nmda-screen",type:"question",module:3,title:"Anti-NMDA Receptor Encephalitis Screen",body:`**Don't miss this treatable cause:**

**High-risk features:**
* Young woman (80% of cases, but can occur in men/elderly)
* Viral-like prodrome (fever, headache)
* Psychiatric symptoms -> movement disorder progression
* Seizures
* Autonomic instability
* Decreased consciousness

**Classic progression:**
1. Psychiatric symptoms (psychosis, anxiety)
2. Movement disorders (orofacial dyskinesias, choreoathetosis)
3. Seizures
4. Autonomic instability
5. Decreased consciousness

**50% have ovarian teratoma** (screen with pelvic ultrasound/CT)`,options:[{label:"High Suspicion for Anti-NMDA",description:"Features present - urgent workup",next:"ap-nmda",urgency:"critical"},{label:"Low Suspicion",description:"Typical psychiatric presentation",next:"ap-treatment"}],citation:[7],summary:"Anti-NMDA encephalitis: young woman, prodrome, psychosis -> movement disorder -> seizures."},{id:"ap-nmda",type:"info",module:3,title:"Anti-NMDA Receptor Encephalitis",body:`**Urgent workup and treatment:**

**Diagnosis:**
* **LP:** Lymphocytic pleocytosis, anti-NMDA receptor antibodies (CSF more sensitive than serum)
* **MRI:** Often normal or nonspecific
* **EEG:** Extreme delta brush pattern (specific but not sensitive)

**Tumor screen:**
* Pelvic ultrasound/CT (ovarian teratoma in 50%)
* CT chest/abdomen (other teratomas)

**Treatment:**
* **First-line:** Steroids, IVIG, plasmapheresis
* **Tumor removal if present** (improves outcomes)
* **Second-line:** Rituximab, cyclophosphamide

**Prognosis:** Good with early treatment. 75% substantial recovery.`,citation:[7,8],next:"ap-disposition",summary:"Anti-NMDA encephalitis: LP, tumor screen, steroids/IVIG/PLEX. 75% recover with treatment."},{id:"ap-treatment",type:"question",module:4,title:"Antipsychotic Selection",body:`**First-episode psychosis - antipsychotic principles:**

**General approach:**
* Start low, go slow
* Second-generation (atypical) preferred
* Monotherapy
* Allow 2-4 weeks for full effect

**Consider patient factors:**
* Metabolic risk (avoid olanzapine if diabetic/obese)
* QTc prolongation risk (avoid ziprasidone, high-dose haloperidol)
* EPS sensitivity (avoid high-potency FGAs)
* Sedation needs (quetiapine, olanzapine more sedating)

**Common first-line options:**
* Risperidone 1-2 mg
* Olanzapine 5-10 mg
* Aripiprazole 5-10 mg
* Quetiapine 50-100 mg`,options:[{label:"Low Metabolic Risk",description:"Can use olanzapine",next:"ap-antipsychotic"},{label:"Metabolic Concerns",description:"Avoid olanzapine, use aripiprazole/ziprasidone",next:"ap-antipsychotic"},{label:"QTc Prolonged",description:"Avoid ziprasidone, use aripiprazole",next:"ap-antipsychotic"},{label:"Needs Sedation",description:"Olanzapine or quetiapine preferred",next:"ap-antipsychotic"}],citation:[9],summary:"First-episode psychosis: second-gen antipsychotic, start low, monotherapy."},{id:"ap-antipsychotic",type:"info",module:4,title:"Antipsychotic Dosing",body:`**First-episode dosing (lower than chronic patients):**

| Medication | Starting Dose | Target Range |
|------------|--------------|---------------|
| [Risperidone](#/drug/risperidone/psychosis) | 0.5-1 mg BID | 2-4 mg/day |
| [Olanzapine](#/drug/olanzapine/psychosis) | 5 mg daily | 10-15 mg/day |
| [Aripiprazole](#/drug/aripiprazole/psychosis) | 5-10 mg daily | 10-15 mg/day |
| [Quetiapine](#/drug/quetiapine/psychosis) | 50 mg BID | 300-600 mg/day |
| [Ziprasidone](#/drug/ziprasidone/psychosis) | 40 mg BID | 80-160 mg/day |

**Baseline monitoring:**
* Weight, BMI, waist circumference
* Fasting glucose, lipid panel
* ECG (QTc)
* Prolactin if risperidone

**PRN for acute agitation:**
* Olanzapine 5-10 mg IM or
* Haloperidol 5 mg + lorazepam 2 mg IM`,citation:[9,10],next:"ap-disposition",summary:"First-episode: start low (risperidone 1 mg, olanzapine 5 mg). Monitor metabolics."},{id:"ap-disposition",type:"result",module:5,title:"Psychosis Disposition",body:`**Disposition depends on etiology, safety, function, and follow-up reliability:**

**Psychiatric admission if:**
* Danger to self or others
* Unable to care for self / grave disability
* Severe disorganization, agitation, or command hallucinations
* Needs medication initiation/titration with monitoring
* Involuntary hold criteria met
* First-break psychosis without reliable support or rapid follow-up

**Medical admission if:**
* Organic cause identified
* Delirium
* Anti-NMDA encephalitis or other autoimmune concern
* Abnormal vital signs
* Neurologic findings, seizure, intoxication/withdrawal, or unstable medical issue

**Discharge can be appropriate if ALL are true:**
* Mild symptoms, good insight, no acute safety concern
* Strong support system and safe environment
* Reliable early follow-up arranged (ideally first-episode psychosis program)
* Clear return precautions and medication plan if started

**Follow-up:** First-episode psychosis clinic / coordinated specialty care program when available.`,recommendation:"Psychiatric consultation and early intervention are recommended for first-break psychosis. Admit for safety, grave disability, severe symptoms, medical instability, or unreliable support/follow-up.",confidence:"recommended",summary:"Disposition: admit for safety/medical instability/grave disability; discharge only with low risk, support, and rapid follow-up.",citation:[1,4,9]}],c=["Assessment","Organic Workup","Differentiation","Treatment","Disposition"],d=[{num:1,text:"AAEP Task Force on Medical Clearance of Adult Psychiatric Patients. Western Journal of Emergency Medicine 2017;18:640-6."},{num:2,text:"Howard R, et al. Late-onset schizophrenia and very-late-onset schizophrenia-like psychosis: an international consensus. Am J Psychiatry 2000;157:172-8."},{num:3,text:"ACEP Clinical Policy: Severe Agitation in ED Patients. Annals of Emergency Medicine 2024."},{num:4,text:"Freudenreich O, et al. The evaluation of patients with first-episode psychosis. Psychiatric Clin North Am 2012;35:715-29."},{num:5,text:"Blackman G, et al. Diagnostic yield of MRI in first-episode psychosis: systematic review and meta-analysis. JAMA Psychiatry. 2023."},{num:6,text:"Inouye SK, et al. Delirium in elderly people. Lancet 2014;383:911-22."},{num:7,text:"Dalmau J, et al. Anti-NMDA-receptor encephalitis: case series and analysis of effects of antibodies. Lancet Neurol 2008;7:1091-8."},{num:8,text:"Titulaer MJ, et al. Treatment and prognostic factors for long-term outcome in patients with anti-NMDA receptor encephalitis. Lancet Neurol 2013;12:157-65."},{num:9,text:"APA Practice Guideline for Treatment of Patients With Schizophrenia, 3rd ed. 2021."},{num:10,text:"Robinson DG, et al. Prescription practices in the treatment of first-episode schizophrenia spectrum disorders. Am J Psychiatry 2015;172:237-48."}],e=a.length;export{e as ACUTE_PSYCHOSIS_NODE_COUNT,a as ACUTE_PSYCHOSIS_NODES,c as ACUTE_PSYCHOSIS_MODULE_LABELS,b as ACUTE_PSYCHOSIS_CRITICAL_ACTIONS,d as ACUTE_PSYCHOSIS_CITATIONS};
