import"./shared-wxh6z97e.js";var b=[{text:"Medical assessment is clinical - history, vitals, exam, mentation, and red flags drive testing",nodeId:"mcp-start"},{text:"New-onset psychosis age >40 = medical until proven otherwise",nodeId:"mcp-red-flags"},{text:"Delirium = inattention + fluctuating course. Psychosis = fixed delusions + intact attention",nodeId:"mcp-delirium-vs-psychosis"},{text:"Normal vitals + normal exam + known psych history = labs usually unnecessary",nodeId:"mcp-minimal-workup"},{text:"ALWAYS check glucose, O2 sat, temperature",nodeId:"mcp-vitals"}],a=[{id:"mcp-start",type:"info",module:1,title:"Psych Medical Stability",body:`**Use "medical assessment/stability," not a blanket clearance mindset.**

**Why this matters:**
• Medical mimics are uncommon in low-risk known psychiatric presentations, but high-impact when red flags are present
• Missed medical diagnoses in psychiatric patients are reported across a wide range because risk depends heavily on age, vitals, exam, delirium, intoxication, and baseline history
• Psychiatric patients have higher rates of comorbid medical illness

**AAEP Task Force 2017:**
Medical evaluation is based on clinical assessment, not routine testing.`,citation:[1,2],next:"mcp-vitals",summary:"Psych medical assessment: history, vitals, exam, mentation, and red flags drive testing; routine labs are not automatic."},{id:"mcp-vitals",type:"info",module:1,title:"Vital Signs — Always Check",body:`**AAEP Recommendation: Check vitals on ALL patients**

**Red flag vitals:**
• HR >120 or <50
• SBP >180 or <90
• RR >25 or <10
• Temp >38.5°C or <35°C
• O2 sat <94%

**Also check:**
• Glucose (fingerstick) — hypoglycemia mimics psych
• Pupils — toxidrome clues

**If ANY vital abnormal:** → Organic cause more likely`,citation:[1],next:"mcp-history",summary:"Always check vitals + glucose. Abnormal vitals = organic cause more likely."},{id:"mcp-history",type:"question",module:1,title:"Psychiatric History",body:"**Does patient have KNOWN psychiatric history with SIMILAR presentation?**",options:[{label:"Yes — known history, similar symptoms",description:"Prior episodes, stable baseline",next:"mcp-known-history"},{label:"No — first episode or different",description:"New symptoms, different pattern",next:"mcp-red-flags",urgency:"urgent"},{label:"Unknown — cannot obtain history",description:"Unable to verify",next:"mcp-red-flags"}],citation:[1],summary:"Known psych history with similar presentation = lower organic risk. Unknown = higher."},{id:"mcp-known-history",type:"question",module:1,title:"Known Psychiatric History",body:`**Patient has known psychiatric history.**

Are there ANY concerning features?`,options:[{label:"Normal vitals, normal exam, no red flags",description:"Appears similar to prior episodes",next:"mcp-low-risk"},{label:"Any concerning feature present",description:"Abnormal vitals, new symptoms, red flags",next:"mcp-red-flags",urgency:"urgent"}],summary:"Known history + normal vitals/exam = low organic risk. Any red flag = workup needed."},{id:"mcp-red-flags",type:"info",module:2,title:"Red Flags for Organic Cause",body:`**Organic cause until proven otherwise if ANY present:**

**Historical:**
• Age >40 with first psychiatric symptoms
• Acute onset (hours-days vs weeks-months)
• No prior psychiatric history
• Recent head trauma
• Known medical illness (cancer, HIV, thyroid)
• New medications or recent changes

**Clinical:**
• Visual hallucinations (vs auditory)
• Fluctuating consciousness
• Disorientation (time, place, person)
• Abnormal vital signs
• Focal neurologic findings
• Signs of intoxication/withdrawal`,citation:[1,2],next:"mcp-red-flag-check",summary:"Age >40 first episode, visual hallucinations, fluctuating course, abnormal vitals = organic.",safetyLevel:"critical"},{id:"mcp-red-flag-check",type:"question",module:2,title:"Red Flag Assessment",body:`**Are ANY red flags present?**

**Historical:**
• Age >40 with first psychiatric symptoms
• Acute onset (hours-days vs weeks-months)
• No prior psychiatric history
• Recent head trauma
• Known medical illness (cancer, HIV, thyroid)
• New medications or recent changes

**Clinical:**
• Visual hallucinations (vs auditory)
• Fluctuating consciousness
• Disorientation (time, place, person)
• Abnormal vital signs
• Focal neurologic findings
• Signs of intoxication/withdrawal`,citation:[1,2],options:[{label:"Yes — red flags present",description:"Needs organic workup",next:"mcp-delirium-vs-psychosis",urgency:"urgent"},{label:"No — no red flags",description:"None of the listed findings, history unknown or unverified. A first psychiatric episode counts as a red flag: choose Yes.",next:"mcp-moderate-risk"}],summary:"Red flags present (including a first psychiatric episode) = organic workup. No red flags, history unknown = moderate workup."},{id:"mcp-delirium-vs-psychosis",type:"info",module:3,title:"Delirium vs Psychosis",body:`**KEY DISTINCTION — guides entire workup:**

| Feature | Delirium | Psychosis |
|---------|----------|----------|
| **Onset** | Acute (hours-days) | Gradual (weeks-months) |
| **Course** | Fluctuating | Stable |
| **Attention** | IMPAIRED | Intact |
| **Orientation** | Disoriented | Often oriented |
| **Hallucinations** | Visual | Auditory |
| **Vitals** | Often abnormal | Usually normal |
| **Sleep-wake** | Disrupted | Variable |

**Inattention test:** Serial 7s, spell WORLD backwards, months backwards
→ Cannot perform = delirium`,citation:[3],next:"mcp-delirium-check",summary:"Delirium = inattention, fluctuating, visual. Psychosis = intact attention, auditory."},{id:"mcp-delirium-check",type:"question",module:3,title:"CAM Assessment",body:`**Confusion Assessment Method (CAM):**

**Feature 1:** Acute onset AND fluctuating course
**Feature 2:** Inattention (cannot focus on interview)
**Feature 3:** Disorganized thinking (rambling, illogical)
**Feature 4:** Altered level of consciousness (not alert)

**DELIRIUM = Feature 1 + Feature 2 + (Feature 3 OR 4)**`,options:[{label:"CAM positive — DELIRIUM",description:"Features 1+2 + (3 or 4)",next:"mcp-delirium-workup",urgency:"critical"},{label:"CAM negative — likely psychosis",description:"Attention intact",next:"mcp-psychosis-workup"},{label:"Unclear",description:"Cannot assess",next:"mcp-full-workup"}],citation:[3],summary:"CAM positive = delirium (organic). CAM negative = likely primary psychosis."},{id:"mcp-delirium-workup",type:"info",module:4,title:"Delirium Workup",body:`**DELIRIUM = medical emergency**

**Find the cause (I WATCH DEATH):**
• **I**nfection (UTI, pneumonia, meningitis)
• **W**ithdrawal (alcohol, benzos, opioids)
• **A**cute metabolic (glucose, Na+, Ca2+, uremia)
• **T**rauma (head injury, pain)
• **C**NS pathology (stroke, bleed, mass, seizure)
• **H**ypoxia
• **D**eficiencies (thiamine, B12)
• **E**ndocrine (thyroid, adrenal)
• **A**cute vascular (MI, PE)
• **T**oxins/drugs
• **H**eavy metals

**Workup:**
• CBC, BMP, glucose, UA
• Toxicology screen
• Ammonia, LFTs if liver concern
• CT head if focal findings or trauma
• LP if meningitis concern`,citation:[3,4],next:"mcp-labs-delirium",summary:"Delirium = I WATCH DEATH mnemonic. Full workup for underlying cause.",safetyLevel:"critical"},{id:"mcp-labs-delirium",type:"info",module:4,title:"Delirium Labs",body:`**Standard delirium panel:**

**Always:**
• CBC with differential
• BMP (Na+, K+, glucose, BUN, Cr)
• Urinalysis
• Toxicology screen

**Consider:**
• LFTs, ammonia (hepatic encephalopathy)
• TSH (thyroid storm/myxedema)
• Lactate (sepsis)
• Troponin (cardiac cause)
• B12, folate (deficiency)
• Blood cultures (sepsis)
• VBG/ABG (hypoxia, acidosis)

**Imaging:**
• CT head if: trauma, focal findings, anticoagulation, new-onset
• CXR if: hypoxia, cough, fever`,citation:[3],next:"mcp-disposition",summary:"Delirium: CBC, BMP, UA, tox screen. CT head if focal/trauma. Consider ammonia, TSH."},{id:"mcp-psychosis-workup",type:"info",module:4,title:"Psychosis Workup",body:`**Primary psychosis (CAM negative):**

**Still consider organic causes:**
• Anti-NMDA receptor encephalitis (young women, ovarian teratoma)
• Stimulant intoxication (especially meth, cocaine)
• Medication toxicity (steroids, anticholinergics)
• Thyroid storm
• Autoimmune encephalitis

**First psychotic break workup:**
• Vitals, glucose, CBC, BMP
• TSH when thyroid symptoms, mood syndrome, or unclear cause
• Toxicology screen when substance-induced symptoms are plausible
• UA if urinary symptoms, pregnancy concern, elderly, or delirium concern
• Consider HIV, syphilis (RPR), B12 based on risk factors, local protocol, or atypical presentation

**Known psychosis, similar presentation:**
→ Labs often unnecessary if normal vitals/exam`,citation:[1,5],next:"mcp-labs-psychosis",summary:"First psychotic break: targeted labs based on risk; known typical psychosis with normal assessment often needs no routine labs."},{id:"mcp-labs-psychosis",type:"question",module:4,title:"Labs for Psychosis",body:"**Which scenario?**",options:[{label:"First psychotic episode",description:"New diagnosis, unknown cause",next:"mcp-first-episode"},{label:"Known psychosis, typical presentation",description:"Normal vitals, no red flags",next:"mcp-minimal-workup"},{label:"Known psychosis, atypical features",description:"Different from baseline, red flags",next:"mcp-full-workup"}],summary:"First episode = full workup. Known + typical = minimal. Known + atypical = full."},{id:"mcp-first-episode",type:"info",module:4,title:"First Psychotic Episode",body:`**First episode requires targeted medical assessment:**

**Labs:**
• CBC, BMP, glucose
• TSH when clinically indicated
• Toxicology screen when substance-induced symptoms are plausible
• UA if urinary symptoms, pregnancy concern, elderly, or delirium concern
• RPR/HIV/B12/folate based on risk factors, atypical features, or local protocol

**Imaging:**
• ED CT for focal deficits, headache/seizure, trauma, delirium features, anticoagulation/immunosuppression, or age >40
• MRI brain is preferred for stable non-emergent structural evaluation when available

**Consider:**
• EEG if seizure concern
• LP if encephalitis concern
• Anti-NMDA antibodies when young patient has prodrome, seizures, dyskinesias, autonomic instability, or decreased consciousness`,citation:[1,5],next:"mcp-disposition",summary:"First episode: targeted labs; image for neurologic/atypical features or age >40; MRI can be non-emergent if stable."},{id:"mcp-minimal-workup",type:"info",module:4,title:"Minimal Workup",body:`**Known psychiatric history + typical presentation + normal vitals/exam:**

**AAEP Recommendation:**
• Routine labs are NOT required
• Check fingerstick glucose
• Check pregnancy (if applicable)
• Address specific concerns only

**This approach is evidence-based:**
• Studies show routine labs rarely change management
• Reduces ED length of stay
• Focus resources on high-yield assessments`,citation:[1],next:"mcp-disposition",summary:"Known psych + typical + normal = glucose + pregnancy only. Routine labs not required."},{id:"mcp-moderate-risk",type:"info",module:4,title:"Moderate Risk Workup",body:`**No red flags, but psychiatric history unknown or unverified:**

**Reasonable workup:**
• Fingerstick glucose
• CBC, BMP
• Toxicology screen
• UA (especially elderly)
• TSH

**Clinical judgment drives additional testing.**
This is an intermediate approach — not as extensive as delirium but more than minimal.`,citation:[1],next:"mcp-disposition",summary:"Moderate risk: glucose, CBC, BMP, tox, UA, TSH. Clinical judgment for more."},{id:"mcp-full-workup",type:"info",module:4,title:"Full Medical Workup",body:`**Atypical presentation or unclear etiology:**

**Full panel:**
• CBC, BMP
• LFTs, ammonia
• TSH
• Toxicology screen
• UA with culture
• Lactate
• VBG/ABG

**Imaging:**
• CT head (or MRI if available)
• CXR

**Consider:**
• LP if encephalitis/meningitis concern
• EEG if seizure concern
• HIV, RPR, B12`,citation:[1,3],next:"mcp-disposition",summary:"Full workup: CBC, BMP, LFTs, ammonia, TSH, tox, UA, lactate, imaging."},{id:"mcp-low-risk",type:"info",module:4,title:"Low Risk — Known Stable",body:`**Known psychiatric history + similar presentation + normal assessment:**

**Required:**
• Fingerstick glucose
• Pregnancy test (if applicable)

**Not required:**
• Routine CBC, BMP
• Toxicology screen (unless clinically indicated)
• Imaging

**AAEP evidence:**
Routine testing in this population rarely changes management and prolongs ED boarding.`,citation:[1],next:"mcp-disposition",summary:"Low risk: glucose + pregnancy only. Routine labs not indicated."},{id:"mcp-disposition",type:"question",module:5,title:"Disposition",body:"**Where does patient need to go?**",options:[{label:"Medical admission",description:"Active medical problem requiring treatment",next:"mcp-medical-admit"},{label:"Psychiatry (medically cleared)",description:"No active medical issue, psych evaluation needed",next:"mcp-psych-cleared"},{label:"Discharge",description:"Stable, safe, outpatient follow-up",next:"mcp-discharge"}],summary:"Disposition: medical admission, psych evaluation, or discharge."},{id:"mcp-medical-admit",type:"result",module:5,title:"Medical Admission",body:`**Active medical problem identified:**

• Delirium requiring treatment
• Infection (UTI, pneumonia, sepsis)
• Metabolic derangement
• Intoxication/withdrawal requiring monitoring
• Acute organ dysfunction

**Continue psychiatric assessment in parallel** if safe to do so.
Psychiatry can evaluate once medically stabilized.`,recommendation:"Admit to medicine for treatment of underlying medical condition.",confidence:"definitive",summary:"Medical admission for active medical problem. Psych eval when stable."},{id:"mcp-psych-cleared",type:"result",module:5,title:"Medically Stable for Psychiatry",body:`**Medical stability documentation:**

✓ Vital signs reviewed and stable
✓ Physical exam performed
✓ Mental status exam documented
✓ Labs reviewed (if obtained)
✓ No acute medical condition requiring admission
✓ Patient stable for psychiatric evaluation

**Communicate to psychiatry:**
• Pertinent medical findings
• Medications given in ED
• Labs and imaging results
• Ongoing medical issues (stable)`,recommendation:"Patient is medically stable for psychiatric evaluation/admission.",confidence:"definitive",citation:[1],summary:"Medically stable — document vitals, exam, labs if obtained, and stability for psych eval."},{id:"mcp-discharge",type:"result",module:5,title:"Discharge",body:`**Criteria for discharge:**

• No acute medical condition
• No imminent safety risk
• Stable psychiatric condition
• Safe disposition (home, with family)
• Follow-up arranged

**Provide:**
• Outpatient psychiatry follow-up
• Crisis resources (988 Lifeline)
• Return precautions`,recommendation:"Discharge with outpatient follow-up and crisis resources.",confidence:"recommended",summary:"Discharge if stable, safe, with follow-up and crisis resources."}],c=["Initial Assessment","Red Flags","Delirium vs Psychosis","Workup","Disposition"],d=[{num:1,text:"Wilson MP, Nordstrom K, Anderson EL, et al. AAEP Task Force on Medical Clearance of Adult Psychiatric Patients. Part II: Controversies over Medical Assessment, and Consensus Recommendations. West J Emerg Med. 2017;18(4):640-646."},{num:2,text:"Henneman PL, et al. Prospective Study of the Incidence of an Abnormal Serum Sodium Level in Patients Evaluated for a Psychiatric Disorder. Ann Emerg Med 1994;24:203-7."},{num:3,text:"Inouye SK, et al. Clarifying Confusion: The Confusion Assessment Method. Ann Intern Med 1990;113:941-8."},{num:4,text:"Han JH, et al. Delirium in the Emergency Department: An Independent Predictor of Death Within 6 Months. Ann Emerg Med 2010;56:244-52."},{num:5,text:"Dalmau J, et al. Anti-NMDA-receptor Encephalitis: Case Series and Analysis of the Effects of Antibodies. Lancet Neurol 2008;7:1091-8."}],e=a.length;export{e as MEDICAL_CLEARANCE_PSYCH_NODE_COUNT,a as MEDICAL_CLEARANCE_PSYCH_NODES,c as MEDICAL_CLEARANCE_PSYCH_MODULE_LABELS,b as MEDICAL_CLEARANCE_PSYCH_CRITICAL_ACTIONS,d as MEDICAL_CLEARANCE_PSYCH_CITATIONS};
