import"./shared-eyvtjz05.js";var b=[{text:"Lorazepam challenge: 2 mg IV - response within 10-15 min strongly supports diagnosis",nodeId:"cat-challenge"},{text:"AVOID antipsychotics initially - risk of malignant catatonia/NMS",nodeId:"cat-avoid-ap"},{text:"Check for underlying cause: medical, psychiatric, or drug-induced",nodeId:"cat-etiology"},{text:"ECT is highly effective if benzodiazepines fail",nodeId:"cat-ect"}],a=[{id:"cat-start",type:"question",module:1,title:"Catatonia Suspected",body:`**Is catatonia present?**

Screen with Bush-Francis Catatonia Screening Instrument (BFCSI) / BFCRS items:

| Sign | Present? |
|------|----------|
| Immobility / stupor | [ ] |
| Mutism | [ ] |
| Staring / fixed gaze | [ ] |
| Posturing | [ ] |
| Negativism | [ ] |
| Waxy flexibility | [ ] |
| Echolalia / echopraxia | [ ] |
| Stereotypy | [ ] |
| Mannerisms | [ ] |
| Verbigeration | [ ] |
| Rigidity | [ ] |
| Withdrawal | [ ] |

**>=2 BFCSI signs = positive screen.** DSM-5-TR diagnosis generally requires >=3 signs or a strong clinical syndrome.

**Catatonia can coexist with delirium or medical illness** - do not dismiss catatonia solely because CAM is positive.`,options:[{label:">=2 Signs Present",description:"Positive catatonia screen - proceed to lorazepam challenge",next:"cat-challenge"},{label:"0-1 Signs",description:"Catatonia unlikely - consider other diagnoses",next:"cat-unlikely"},{label:"Patient Agitated/Excited",description:"Excited catatonia variant",next:"cat-excited",urgency:"urgent"}],citation:[1],summary:"BFCSI >=2 = positive screen; DSM-5-TR diagnosis generally needs >=3 signs or strong clinical syndrome."},{id:"cat-unlikely",type:"info",module:1,title:"Catatonia Unlikely",body:`**Consider alternative diagnoses:**

* **Severe depression** - may mimic psychomotor retardation
* **Parkinson's disease** - rigidity, bradykinesia
* **Locked-in syndrome** - intact consciousness, vertical eye movements preserved
* **Akinetic mutism** - frontal lobe lesions
* **Conversion disorder** - inconsistent findings
* **Malingering** - secondary gain

**If clinical suspicion remains high despite low BFCRS:**
Proceed with lorazepam challenge - it's both diagnostic and therapeutic.`,citation:[1],next:"cat-start",summary:"Low BFCRS - consider depression, Parkinson's, locked-in syndrome, conversion."},{id:"cat-excited",type:"info",module:1,title:"Excited Catatonia",body:`**Excited catatonia is a medical emergency!**

**Features:**
* Extreme motor agitation
* Stereotyped, purposeless movements
* Autonomic instability
* Risk of exhaustion, hyperthermia, death

**Immediate management:**
* **Lorazepam 2 mg IV** - can repeat q5-10 min up to 8 mg
* Supportive care: IV fluids, cooling if hyperthermic
* Monitor vitals continuously
* Consider ICU admission

[!] **Do NOT give antipsychotics** - high risk of NMS`,citation:[2],next:"cat-challenge",summary:"Excited catatonia - medical emergency. High-dose lorazepam, avoid antipsychotics."},{id:"cat-challenge",type:"question",module:2,title:"Lorazepam Challenge",body:`**Diagnostic & therapeutic test:**

**[Lorazepam](#/drug/lorazepam/catatonia-challenge) 2 mg IV push**

Score symptoms before and after if possible (BFCRS or focused sign count). Observe for 10-15 minutes.

**Positive response (strongly supports catatonia):**
* Increased speech
* Decreased rigidity
* Improved eye contact
* Spontaneous movement
* More interactive
* Often defined as ~50% reduction in catatonia signs/severity

**Any meaningful improvement within 10-15 minutes is significant.**

*No IV access? Lorazepam 2 mg IM or sublingual acceptable.*`,options:[{label:"Positive Response",description:"Improvement within 10-15 min - catatonia strongly supported",next:"cat-positive"},{label:"No Response",description:"No change after 10-15 min",next:"cat-no-response"},{label:"Partial Response",description:"Some improvement but incomplete",next:"cat-partial"}],citation:[3],summary:"Lorazepam 2 mg IV challenge - response within 10-15 min strongly supports catatonia."},{id:"cat-positive",type:"info",module:2,title:"Positive Lorazepam Response",body:`**Catatonia strongly supported - continue benzodiazepines:**

**Maintenance regimen:**
* **Lorazepam 2 mg IV/PO q4-6h** scheduled
* Titrate to effect (some patients need 10-20+ mg/day)
* Monitor for over-sedation, respiratory depression

**Duration:**
* Continue until underlying cause treated
* Taper slowly over days-weeks once stable
* Rapid taper -> relapse risk

**Next step:** Investigate underlying etiology`,citation:[3,4],next:"cat-etiology",summary:"Catatonia strongly supported. Lorazepam 2 mg q4-6h maintenance. Investigate etiology."},{id:"cat-no-response",type:"info",module:2,title:"No Lorazepam Response",body:`**Options after failed lorazepam challenge:**

**1. Repeat with higher dose:**
* Lorazepam 4 mg IV - some patients need more
* If still no response after cumulative 6-8 mg -> ECT

**2. Consider alternative diagnosis:**
* Locked-in syndrome
* Akinetic mutism
* Severe Parkinson's
* Malignant catatonia (may need more aggressive treatment)

**3. Proceed to ECT:**
* ECT is first-line for benzo-resistant catatonia
* Response rate >80% even in refractory cases
* Urgent psychiatry consult for ECT evaluation`,citation:[4,5],next:"cat-ect",summary:"No lorazepam response - try higher dose or proceed to ECT."},{id:"cat-partial",type:"info",module:2,title:"Partial Lorazepam Response",body:`**Partial response - optimize benzodiazepines:**

**Strategies:**
* **Increase dose:** Lorazepam 2-4 mg IV q2h until response or sedation
* **Total daily doses of 20-30 mg may be needed**
* Add scheduled dosing: 2-4 mg q4-6h around the clock

**If plateau without full response after 48-72h:**
* ECT referral
* Consider adjunctive memantine or amantadine

**Monitor for:**
* Respiratory depression
* Aspiration risk (NPO if swallowing impaired)
* DVT (immobility)`,citation:[3,4],next:"cat-etiology",summary:"Partial response - increase lorazepam dose, consider ECT if plateau."},{id:"cat-etiology",type:"question",module:3,title:"Investigate Underlying Cause",body:`**Catatonia has many etiologies - identify & treat:**

**Medical causes:**
* Encephalitis (anti-NMDA, viral)
* Metabolic (hyponatremia, hepatic encephalopathy)
* Autoimmune (lupus cerebritis)
* Endocrine (thyroid, Addison's)
* Drugs (withdrawal, intoxication)

**Psychiatric causes:**
* Mood disorders (depression, mania)
* Schizophrenia
* Brief psychotic disorder

**Workup:**
* CBC, CMP, TSH, UA
* Urine drug screen
* LP if encephalitis suspected
* MRI brain
* EEG
* Anti-NMDA receptor antibodies`,options:[{label:"Medical Cause Identified",description:"Treat underlying condition",next:"cat-medical"},{label:"Psychiatric Cause Likely",description:"No organic cause found",next:"cat-psychiatric"},{label:"Drug-Induced",description:"Medication or substance-related",next:"cat-drug"}],citation:[6],summary:"Investigate catatonia etiology: medical, psychiatric, or drug-induced."},{id:"cat-medical",type:"info",module:3,title:"Medical Cause",body:`**Treat the underlying medical condition:**

**Anti-NMDA receptor encephalitis:**
* Urgent neurology consult
* First-line: steroids, IVIG, plasmapheresis
* Tumor screen (ovarian teratoma)

**Metabolic:**
* Correct electrolytes, glucose
* Hepatic encephalopathy: lactulose, rifaximin

**Infectious:**
* Viral encephalitis: acyclovir
* Bacterial: appropriate antibiotics

**Continue benzodiazepines** while treating underlying cause.

[!] **Catatonia may persist even after treating the medical cause** - maintain lorazepam until symptoms fully resolve.`,citation:[6,7],next:"cat-disposition",summary:"Medical catatonia - treat underlying cause while continuing lorazepam."},{id:"cat-psychiatric",type:"info",module:3,title:"Psychiatric Catatonia",body:`**Primary psychiatric catatonia:**

**Most common associations:**
* Major depressive disorder (most common)
* Bipolar disorder (manic or depressed phase)
* Schizophrenia (less common than historically thought)

**Management:**
* Continue lorazepam
* Treat underlying mood disorder once catatonia resolves
* **AVOID antipsychotics initially** - see next

**When can antipsychotics be used?**
* Only AFTER catatonia fully resolved (>48h symptom-free)
* Start low, go slow
* Monitor closely for recurrence`,citation:[4],next:"cat-avoid-ap",summary:"Psychiatric catatonia - continue lorazepam, treat mood disorder once resolved."},{id:"cat-drug",type:"info",module:3,title:"Drug-Induced Catatonia",body:`**Common culprits:**

**Medications:**
* Antipsychotic withdrawal (especially clozapine)
* Benzodiazepine withdrawal
* Corticosteroids
* Immunosuppressants (tacrolimus, cyclosporine)

**Substances:**
* PCP/ketamine
* Synthetic cannabinoids
* Stimulant withdrawal

**Management:**
* Discontinue or reinstate offending agent as appropriate
* Continue lorazepam
* Supportive care

**Clozapine withdrawal catatonia:**
Restart clozapine at low dose with close monitoring.`,citation:[8],next:"cat-disposition",summary:"Drug-induced catatonia - identify and address offending agent."},{id:"cat-avoid-ap",type:"info",module:4,title:"Avoid Antipsychotics",body:`**[!] CRITICAL: Avoid antipsychotics in active catatonia**

**Risks:**
* Can worsen catatonia
* Can precipitate **malignant catatonia**
* Can trigger **NMS** (which shares features with catatonia)

**If patient on antipsychotic when catatonia developed:**
* Stop the antipsychotic
* If clozapine - carefully weigh risks of stopping vs continuing
* [NMS Consult](#/tree/nms) if fever + rigidity + autonomic instability

**When is it safe to restart antipsychotics?**
* After catatonia fully resolved >=48-72h
* After successful ECT course (if used)
* Low dose, slow titration
* Avoid high-potency D2 blockers (haloperidol)`,citation:[4,9],next:"cat-ect",summary:"AVOID antipsychotics in active catatonia - risk of NMS/malignant catatonia."},{id:"cat-ect",type:"info",module:4,title:"ECT for Catatonia",body:`**ECT is highly effective for catatonia:**

**Indications:**
* Lorazepam-resistant catatonia
* Malignant catatonia (fever, autonomic instability)
* Life-threatening complications (dehydration, DVT, PE)
* Excited catatonia not responding to benzos

**Efficacy:**
* Response rate >80-90%
* Often see improvement after 1-3 sessions
* Bilateral placement typically used

**Course:**
* Usually 6-12 sessions
* 3x/week initially
* Maintenance ECT may be needed

**Urgent psychiatry consult** for ECT evaluation.`,citation:[5],next:"cat-disposition",summary:"ECT highly effective for benzo-resistant catatonia. Response >80%."},{id:"cat-disposition",type:"result",module:5,title:"Catatonia Disposition",body:`**Admission required for:**
* All catatonia patients (cannot safely discharge)
* Benzodiazepine titration and monitoring
* Etiology workup
* Nutrition/hydration support
* DVT prophylaxis

**ICU admission if:**
* Malignant catatonia (fever >38 degC, autonomic instability)
* Excited catatonia with exhaustion
* Respiratory compromise
* Severe dehydration/rhabdomyolysis

**Psychiatry admission if:**
* Stable on lorazepam
* No medical complications
* Awaiting ECT

**Key orders:**
* Lorazepam scheduled
* DVT prophylaxis
* NPO or supervised feeding if swallowing impaired
* PT/OT consult
* Foley if unable to void`,recommendation:"Admit all catatonia patients. ICU if malignant features. Continue scheduled lorazepam, DVT prophylaxis, consider ECT if benzo-resistant.",confidence:"recommended",summary:"Admit for lorazepam titration, etiology workup. ICU if malignant/excited.",citation:[3,4,5]}],c=["Recognition","Lorazepam Challenge","Etiology","Treatment","Disposition"],d=[{num:1,text:"Bush G, et al. Catatonia I: Rating scale and standardized examination. Acta Psychiatr Scand 1996;93:129-36."},{num:2,text:"Fink M, Taylor MA. Catatonia: A Clinician's Guide to Diagnosis and Treatment. Cambridge University Press, 2003."},{num:3,text:"Rosebush PI, Mazurek MF. Catatonia and its treatment. Schizophr Bull 2010;36:239-42."},{num:4,text:"Rogers JP, et al. Evidence-based consensus guidelines for the management of catatonia: British Association for Psychopharmacology. J Psychopharmacol. 2023;37:327-369."},{num:5,text:"Luchini F, et al. Electroconvulsive therapy in catatonic patients: efficacy and predictors of response. World J Psychiatry 2015;5:182-92."},{num:6,text:"Rogers JP, et al. Catatonia: demographic, clinical and laboratory associations. Psychol Med 2023;53:2492-2502."},{num:7,text:"Dalmau J, et al. Anti-NMDA-receptor encephalitis: case series and analysis. Lancet Neurol 2008;7:1091-8."},{num:8,text:"Bilbily J, et al. Clozapine-withdrawal catatonia: a systematic review. J Clin Psychiatry 2017;78:e1393-e1395."},{num:9,text:"Berman BD. Neuroleptic malignant syndrome: a review for neurohospitalists. Neurohospitalist 2011;1:41-7."}],e=a.length;export{e as CATATONIA_NODE_COUNT,a as CATATONIA_NODES,c as CATATONIA_MODULE_LABELS,b as CATATONIA_CRITICAL_ACTIONS,d as CATATONIA_CITATIONS};
