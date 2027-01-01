import"./shared-ak41wf4b.js";var i=[{text:"Stridor, dysphonia, dyspnea, or throat tightness = possible laryngeal dystonia: treat now and prepare airway",nodeId:"adr-airway"},{text:"First-line adult treatment: diphenhydramine 50 mg IV/IM OR benztropine 1-2 mg IV/IM",nodeId:"adr-treatment-first-line"},{text:"Pediatric first-line: diphenhydramine 1 mg/kg IV/IM, max 50 mg",nodeId:"adr-special-populations"},{text:"Continue oral anticholinergic 24-72 h after ED reversal to prevent recurrence",nodeId:"adr-relapse-prevention"},{text:"No improvement after adequate anticholinergic therapy should trigger a differential reset",nodeId:"adr-no-response"},{text:"Stop or avoid the offending dopamine blocker and document the reaction clearly",nodeId:"adr-avoid-rechallenge"}],e=[{id:"adr-start",type:"question",module:1,title:"Acute Dystonic Reaction",body:`**Core pattern:** sudden painful sustained or intermittent muscle contraction after a dopamine-blocking medication.

**Most common timing:** minutes to hours after an ED dose, or within the first 4-5 days after starting/increasing an antipsychotic or antiemetic.

**Typical clues:** clear sensorium, anxiety/fear, normal temperature, focal craniocervical spasm, recent haloperidol/droperidol/metoclopramide/prochlorperazine/promethazine/risperidone exposure.

**First move:** look for airway involvement before debating the exact label.`,options:[{label:"Airway symptoms present",description:"Stridor, dysphonia, dyspnea, throat tightness, choking sensation",next:"adr-airway",urgency:"critical"},{label:"Classic focal dystonia",description:"Oculogyric, torticollis, jaw/tongue, opisthotonos, limb/trunk spasm",next:"adr-fit-check",urgency:"urgent"},{label:"Atypical / uncertain",description:"Fever, AMS, seizure-like activity, trauma, no clear culprit",next:"adr-differential"}],citation:[1,2,3],summary:"Sudden focal painful spasm after dopamine blocker; screen airway first.",safetyLevel:"critical"},{id:"adr-airway",type:"info",module:1,title:"Airway Screen: Laryngeal Dystonia",body:`**This is the dangerous phenotype.** Laryngeal dystonia is rare but can obstruct the airway.

**Red flags:**
- Stridor
- Dysphonia or aphonia
- Dyspnea or throat tightness
- Drooling or inability to swallow secretions
- Cyanosis, hypoxia, severe agitation from air hunger

**Immediate actions:**
1. Move to resus bay; airway equipment, suction, BVM, and RSI backup at bedside.
2. Stop the suspected culprit.
3. Give **[diphenhydramine](#/drug/diphenhydramine/acute dystonia) 50 mg IV/IM** OR **[benztropine](#/drug/benztropine/acute dystonia) 1-2 mg IV/IM** now.
4. Oxygen as needed. Prepare anesthesia/ENT/airway backup if stridor or hypoxia persists.
5. If severe agitation or incomplete response: add benzodiazepine and continue airway planning.

**Do not call this anxiety until it improves after anticholinergic therapy and the airway is clearly safe.**`,citation:[1,3,4,9,10],next:"adr-treatment-response",summary:"Laryngeal dystonia: anticholinergic immediately, airway setup, do not dismiss as anxiety.",safetyLevel:"critical"},{id:"adr-fit-check",type:"question",module:1,title:"Does the Pattern Fit Drug-Induced Dystonia?",body:`**High-confidence diagnosis when ALL are true:**

- Sudden sustained/repetitive spasm or abnormal posture
- Recent dopamine-blocking drug exposure or dose increase
- Symptoms began within minutes-hours or within 4-5 days
- Mental status is otherwise clear
- No fever, clonus, meningismus, true loss of consciousness, or focal CNS deficit

**Treatment is both diagnostic and therapeutic.** If the story fits, treat now rather than waiting for labs.`,options:[{label:"Yes - treat now",description:"Classic story; do not delay",next:"adr-treatment-first-line",urgency:"urgent"},{label:"Probably, but high risk / severe",description:"Severe pain, jaw/tongue, airway-adjacent, recurrent",next:"adr-treatment-first-line",urgency:"urgent"},{label:"No / atypical",description:"Reset differential before anchoring",next:"adr-differential"}],citation:[1,2,3],summary:"Classic timing + dopamine blocker + focal spasm = treat now."},{id:"adr-treatment-first-line",type:"info",module:5,title:"First-Line ED Treatment",body:`**Stop the offending drug and give an anticholinergic.**

**Adult options - choose one:**
- **[Diphenhydramine](#/drug/diphenhydramine/acute dystonia) 50 mg IV** preferred for fastest onset; IM acceptable if no IV.
- **[Benztropine](#/drug/benztropine/acute dystonia) 1-2 mg IV/IM**; may repeat once after ~15-30 min if incomplete.

**Pediatric:**
- **Diphenhydramine 1 mg/kg IV/IM, max 50 mg.**

**Expected response:** visible improvement usually within **5-30 min** after parenteral anticholinergic.

**If severe distress, incomplete response, or anticholinergic contraindication:** add a benzodiazepine (e.g., lorazepam or midazolam) while reassessing the diagnosis.

**Do not give more dopamine blocker for nausea/agitation while treating the reaction.**`,citation:[1,2,3,4,9,10],next:"adr-treatment-response",treatment:{firstLine:{drug:"Diphenhydramine",dose:"Adults 50 mg; pediatrics 1 mg/kg max 50 mg",route:"IV preferred; IM acceptable",frequency:"Once, may repeat if incomplete response",duration:"Acute reversal; follow with oral anticholinergic 24-72 h",notes:"Fast ED default. Sedating and anticholinergic; use caution in elderly, glaucoma, urinary retention."},alternative:{drug:"Benztropine",dose:"Adults 1-2 mg",route:"IV or IM",frequency:"May repeat once after 15-30 min if incomplete response",duration:"Acute reversal; transition to short oral anticholinergic course when appropriate",notes:"Longer anticholinergic duration than diphenhydramine; avoid/caution in angle-closure glaucoma, ileus, urinary retention, delirium-prone elderly."},monitoring:"Airway, swallowing/secretions, mental status, sedation, anticholinergic toxicity, recurrence after initial improvement."},summary:"Diphenhydramine 50 mg IV/IM or benztropine 1-2 mg IV/IM; peds diphen 1 mg/kg max 50.",safetyLevel:"critical"},{id:"adr-treatment-response",type:"question",module:5,title:"Response After Anticholinergic",body:`**Reassess at 5-30 minutes:**

- Eye deviation resolved?
- Neck/jaw/tongue/trunk spasm improved?
- Swallowing and voice normal?
- Respiratory symptoms gone?
- Patient less distressed but not over-sedated?

A rapid response strongly supports acute dystonia.`,options:[{label:"Complete / near-complete response",description:"Move to recurrence prevention and disposition",next:"adr-relapse-prevention"},{label:"Partial response",description:"Repeat anticholinergic or add benzodiazepine",next:"adr-partial-response",urgency:"urgent"},{label:"No meaningful response",description:"Do not anchor; reconsider mimics",next:"adr-no-response",urgency:"critical"}],citation:[1,2,4],summary:"Rapid improvement after anticholinergic confirms diagnosis; no response = rethink."},{id:"adr-partial-response",type:"info",module:5,title:"Partial Response",body:`**If improving but not resolved:**

1. Recheck airway, voice, swallowing, and oxygenation.
2. Repeat the initial anticholinergic once if safe.
3. Add benzodiazepine if severe spasm, panic, or residual painful contraction.
4. Review medication list for long-acting/depot antipsychotic or repeated antiemetic dosing.
5. Observe longer because recurrence is more likely.

**Escalate if:** airway symptoms persist, the patient cannot swallow, severe jaw/tongue spasm continues, or the presentation becomes febrile/altered.`,citation:[1,2,4],next:"adr-relapse-prevention",summary:"Partial response: repeat anticholinergic, consider benzo, observe longer.",safetyLevel:"warning"},{id:"adr-no-response",type:"info",module:4,title:"No Response: Reset the Differential",body:`**If adequate anticholinergic therapy does not help, acute dystonia is less likely.**

**Re-check immediately for:**
- Seizure or nonconvulsive status
- Tetanus or strychnine-like toxidrome
- Hypocalcemia/hypomagnesemia
- Serotonin syndrome or NMS
- CNS infection, stroke, intracranial mass, toxic-metabolic encephalopathy
- True angioedema/anaphylaxis or mechanical airway obstruction
- TMJ dislocation, dental/oral trauma
- Functional neurologic disorder only after dangerous mimics are excluded

**Workup should be targeted to the abnormal feature:** glucose, electrolytes including Ca/Mg, CK, temperature, tox exposure, pregnancy when relevant, ECG/QTc, CT/LP/EEG only if the history/exam points there.`,citation:[1,3,4],next:"adr-differential",summary:"No anticholinergic response = reset diagnosis and look for dangerous mimics.",safetyLevel:"critical"},{id:"adr-culprit-incidence",type:"info",module:2,title:"Culprit Meds + Incidence",body:`**Incidence varies by dose, route, age, prior reaction, and prophylaxis. Use the numbers as risk anchors, not precise prediction for a single patient.**

| Drug/class | Examples | Practical incidence/risk signal |
|---|---|---|
| High-potency first-generation antipsychotics | Haloperidol, fluphenazine, pimozide | Highest antipsychotic risk. Reported acute dystonia around 3-10%; ED agitation meta-analysis found haloperidol alone ~4.7% vs SGAs ~0.6%. FDA label: EPS frequent, often first days. |
| Droperidol | ED agitation/antiemetic doses | Dopamine blocker; dystonia/akathisia possible. Risk rises with higher dose, repeated dosing, young age, no anticholinergic/benzodiazepine co-treatment. |
| Metoclopramide | Reglan | FDA label: acute dystonic reactions ~0.2% (1 in 500) at 30-40 mg/day; much higher with high-dose chemotherapy regimens in young patients without diphenhydramine prophylaxis. |
| Prochlorperazine | Compazine | Common ED culprit. Older estimates for metoclopramide/prochlorperazine: 0.5-1%; some adult cohorts report higher values. |
| Promethazine/chlorpromazine | Phenothiazines | Less common than high-potency but recognized; can produce dystonia and NMS-like syndromes. |
| Second-generation antipsychotics | Risperidone/paliperidone > olanzapine > quetiapine/clozapine | Lower than FGAs but not zero. Risk increases with high dose, rapid titration, parenteral use, young male, prior reaction. |
| Rare/case-report classes | SSRIs, TCAs, anticonvulsants, methylphenidate, rivastigmine, foscarnet, cetirizine, anesthetics | Usually rare; consider only after dopamine blockers and metabolic/toxic mimics. |

**Bottom line:** in the ED, assume dopamine blockade until proven otherwise.`,citation:[1,2,3,5,6,7,8,11],next:"adr-risk",summary:"Highest risk: high-potency FGAs and antiemetic dopamine blockers; metoclopramide/prochlorperazine are common ED culprits."},{id:"adr-risk",type:"info",module:2,title:"Risk Factors",body:`**Strong risk factors:**
- Prior acute dystonic reaction
- Young age, especially <30-35 years
- Male sex for antipsychotic-associated dystonia
- High-potency D2 blockade
- Parenteral administration (IM/IV)
- Rapid dose escalation or repeated doses
- Neuroleptic-naive patient
- Recent cocaine use
- Dehydration or acute medical illness
- Family history of dystonia

**Medication clues:**
- First 5 days after antipsychotic start is the classic window.
- ED dose can trigger symptoms before discharge or after the patient gets home.
- Long-acting depot antipsychotics can cause prolonged or recurrent symptoms.
- Stopping a chronic anticholinergic can unmask dystonia in a patient maintained on antipsychotics.`,citation:[1,2,5,7],next:"adr-presentations",summary:"Young, male, prior reaction, high-potency/parenteral D2 blocker, rapid escalation, cocaine = high risk."},{id:"adr-presentations",type:"info",module:3,title:"Clinical Presentations",body:`**Common phenotypes:**

| Presentation | What you see |
|---|---|
| Oculogyric crisis | Sustained upward/lateral eye deviation, eyelid spasm, anxiety, preserved awareness |
| Cervical dystonia | Torticollis, retrocollis, neck pain, head pulled to one side/backward |
| Oromandibular dystonia | Trismus, jaw opening/closing spasm, grimacing, tongue protrusion, dysarthria |
| Buccolingual crisis | Tongue feels swollen but is not truly edematous; may mimic allergy |
| Laryngeal dystonia | Stridor, dysphonia, throat tightness, dyspnea - airway emergency |
| Opisthotonos / axial dystonia | Back arching, trunk extension, tetanus-like posture |
| Limb dystonia | Sustained abnormal hand/foot/limb posture, painful cramping |
| Dysphagia/dysphonia | Oropharyngeal muscle involvement; aspiration risk if severe |

**Most involve head/neck first.** The patient is often terrified but awake and oriented.`,citation:[1,2,3,4],next:"adr-exam",summary:"Oculogyric, torticollis, oromandibular/buccolingual, laryngeal, opisthotonos, limb/trunk dystonia."},{id:"adr-exam",type:"info",module:3,title:"Bedside Exam",body:`**Focused exam:**
- Airway: voice, stridor, secretions, swallow, work of breathing
- Vitals: fever or major autonomic instability argues against simple dystonia
- Mental status: clear sensorium supports dystonia; delirium/coma does not
- Eyes: sustained gaze deviation without postictal state suggests oculogyric crisis
- Jaw/tongue: trismus, tongue protrusion, dysarthria; distinguish from true edema
- Neck/trunk: torticollis, retrocollis, opisthotonos
- Neuro: focal deficit, meningismus, clonus/hyperreflexia, seizure signs
- Skin/mucosa: urticaria, wheeze, hypotension, true swelling = allergy pathway

**Medication reconciliation:** last 5 days of antipsychotics/antiemetics; include ED meds, urgent care meds, depot injections, migraine cocktails, CHS therapy, and home psych med changes.`,citation:[1,3,4],next:"adr-treatment-first-line",summary:"Airway, vitals, mental status, focal neuro, true allergy signs, and 5-day med history."},{id:"adr-differential",type:"question",module:4,title:"Differential Diagnosis",body:`**Pick the dangerous mimic if the presentation is not classic.**

Simple acute dystonia usually has normal temperature, preserved consciousness, focal patterned spasm, and rapid anticholinergic response.`,options:[{label:"Fever / AMS / generalized rigidity",description:"NMS, serotonin syndrome, CNS infection, sepsis",next:"adr-nms-ss",urgency:"critical"},{label:"Loss of consciousness or rhythmic convulsion",description:"Seizure or nonconvulsive status",next:"adr-seizure-mimic",urgency:"critical"},{label:"True swelling / urticaria / wheeze / hypotension",description:"Angioedema/anaphylaxis",next:"adr-allergy-mimic",urgency:"critical"},{label:"Tetanic spasms / wound / hypocalcemia risk",description:"Tetanus, hypocalcemia, hypomagnesemia, strychnine-like tox",next:"adr-metabolic-mimic",urgency:"urgent"},{label:"Classic drug-induced dystonia",description:"Return to treatment",next:"adr-treatment-first-line"}],citation:[1,2,3,4],summary:"Danger mimics: NMS/SS, seizure, allergy, tetanus/electrolytes, CNS infection."},{id:"adr-nms-ss",type:"info",module:4,title:"Dystonia vs NMS vs Serotonin Syndrome",body:`| Feature | Acute dystonia | NMS | Serotonin syndrome |
|---|---|---|---|
| Onset | Minutes-hours; usually <5 days | Days-weeks | Hours |
| Mental status | Usually clear | Altered | Agitated/delirious |
| Temperature | Normal | High fever | Variable fever |
| Tone | Focal patterned spasm | Generalized lead-pipe rigidity | Hyperreflexia/clonus |
| Autonomic | Usually mild anxiety/tachy | Labile BP, diaphoresis | Diarrhea, mydriasis, diaphoresis |
| Treatment | Diphenhydramine/benztropine | Stop D2 blocker, cooling, ICU, bromocriptine/dantrolene | Stop serotonergics, benzos, cyproheptadine |

**Do not give more antipsychotic when the diagnosis may be NMS.**`,citation:[1,3,5],next:"adr-disposition",summary:"Clear focal spasm = dystonia; fever/AMS/lead-pipe or clonus = alternate tox emergency.",safetyLevel:"critical"},{id:"adr-seizure-mimic",type:"info",module:4,title:"Seizure Mimic Check",body:`**Oculogyric crisis can look like seizure, but awareness is usually preserved.**

**Seizure clues:**
- Loss of consciousness
- Rhythmic clonic movements rather than sustained posture
- Lateral tongue bite, incontinence, postictal state
- Persistent gaze deviation with focal neuro deficit
- No response to anticholinergic therapy

**Actions:** glucose now, treat active seizure per status pathway, consider EEG/CT/LP based on story. Do not delay airway care.`,citation:[1,2,4],next:"adr-no-response",summary:"Preserved awareness favors oculogyric crisis; LOC/postictal/rhythmic clonus favors seizure."},{id:"adr-allergy-mimic",type:"info",module:4,title:"Allergy / Angioedema Mimic",body:`**Buccolingual dystonia often feels like tongue swelling but the tongue is not truly edematous.**

**Allergy/angioedema clues:**
- Visible progressive swelling of lips/tongue/uvula
- Urticaria, flushing, wheeze, hypotension
- ACE inhibitor exposure or hereditary angioedema history
- No jaw/tongue rhythmic posturing

**If anaphylaxis is possible:** epinephrine first. Diphenhydramine does not treat shock or bronchospasm.

**If dystonia is likely:** anticholinergic response should rapidly clarify the diagnosis.`,citation:[1,2,4],next:"adr-treatment-first-line",summary:"Tongue-feels-swollen can be dystonia; true swelling/wheeze/hypotension = allergy pathway.",safetyLevel:"critical"},{id:"adr-metabolic-mimic",type:"info",module:4,title:"Tetanus / Electrolyte / Toxic Mimics",body:`**Consider when there is no dopamine-blocker story or the pattern is generalized.**

**Tetanus:** trismus, risus sardonicus, opisthotonos, autonomic instability, wound/immunization gap; spasms triggered by touch/noise.

**Hypocalcemia/hypomagnesemia:** perioral numbness, tetany, carpopedal spasm, QT prolongation, seizure risk.

**Strychnine-like tox:** severe generalized painful spasms with preserved consciousness, stimulus-triggered, possible hyperthermia/lactic acidosis.

**Workup:** Ca/Mg/K/glucose, ECG, CK/lactate if severe spasms, wound/immunization review, tox consult if exposure possible.`,citation:[1,3,4],next:"adr-no-response",summary:"Generalized triggerable spasms or no D2-blocker history: check tetanus, Ca/Mg, tox."},{id:"adr-relapse-prevention",type:"info",module:6,title:"Prevent Recurrence",body:`**Why recurrence happens:** the culprit dopamine blocker often lasts longer than IV/IM diphenhydramine or benztropine.

**After ED reversal:**
- **Diphenhydramine 25-50 mg PO q6h for 24-72 h**, OR
- **Benztropine 1-2 mg PO BID for 2-3 days** when appropriate.

**Longer coverage may be needed** after depot/long-acting antipsychotics or repeated antiemetic dosing. Coordinate with psychiatry/pharmacy if the antipsychotic must continue.

**Counsel clearly:** sedation, no driving/alcohol, return for voice change, trouble breathing/swallowing, recurrent eye/neck/jaw spasm, fever, confusion, or severe rigidity.`,citation:[1,2,4,5,9,10],next:"adr-avoid-rechallenge",summary:"Continue oral anticholinergic 24-72h after reversal because culprit drug outlasts antidote."},{id:"adr-avoid-rechallenge",type:"info",module:6,title:"Avoid Rechallenge",body:`**Document as a medication adverse reaction, not a vague allergy.**

**ED documentation:**
- Offending drug, dose, route, and time
- Phenotype: oculogyric/torticollis/jaw/tongue/laryngeal/etc.
- Treatment response and time to response
- Discharge anticholinergic plan

**Avoid:** same medication and close dopamine-blocking relatives when reasonable.

**Safer substitutions:**
- Nausea/migraine: consider non-D2 options when clinically appropriate.
- Agitation/psychosis: discuss lower-EPS antipsychotic or anticholinergic prophylaxis with psychiatry.

**Highest-risk patient:** prior dystonic reaction plus re-exposure.`,citation:[1,2,3,5],next:"adr-disposition",summary:"Record the exact drug and phenotype; avoid re-exposure when possible."},{id:"adr-special-populations",type:"info",module:6,title:"Special Populations",body:`**Pediatrics:** acute dystonia commonly follows antiemetics; children/adolescents can present with frightening oculogyric, jaw/tongue, or opisthotonic reactions. Use diphenhydramine 1 mg/kg IV/IM max 50 mg (label: not for neonates or premature infants; benztropine is contraindicated under 3 years) and observe until clearly back to baseline.

**Pregnancy:** metoclopramide and prochlorperazine exposures occur in hyperemesis/migraine pathways. Treat maternal airway and distress first; diphenhydramine is commonly used, but coordinate obstetric context when needed.

**Elderly/dementia:** acute dystonia is less common than parkinsonism or akathisia, but anticholinergic treatment can cause delirium, urinary retention, and falls. Use the minimum effective anticholinergic and observe thoughtfully.

**Glaucoma/urinary retention/ileus:** anticholinergic therapy may worsen these; airway-threatening dystonia still gets treated, but monitor and involve pharmacy/consultants early.`,citation:[1,2,4,6,9],next:"adr-disposition",summary:"Peds: diphen 1 mg/kg max 50. Elderly: anticholinergic toxicity risk. Airway still wins."},{id:"adr-disposition",type:"question",module:6,title:"Disposition",body:"**Disposition depends on airway risk, diagnostic certainty, recurrence risk, and sedation.**",options:[{label:"Discharge after observation",description:"Classic reaction, fully resolved, airway safe, reliable follow-up",next:"adr-discharge"},{label:"Observe / admit",description:"Airway involvement, recurrence, long-acting culprit, persistent symptoms, atypical features",next:"adr-observe-admit",urgency:"urgent"},{label:"ICU / airway-capable setting",description:"Stridor, hypoxia, recurrent laryngeal symptoms, severe tox/metabolic mimic",next:"adr-icu",urgency:"critical"}],citation:[1,2,3,4],summary:"Discharge only when resolved and airway safe; airway symptoms or atypical course need observation/admission."},{id:"adr-discharge",type:"result",module:6,title:"Discharge Criteria",body:`**Reasonable discharge when ALL are true:**
- Symptoms resolved or near-resolved after anticholinergic
- Voice, swallowing, and breathing normal
- Vitals stable, no fever/AMS/focal neuro deficit
- No recurrent spasm during ED observation
- Patient has oral anticholinergic plan and understands sedation precautions
- Offending drug stopped/avoided or psychiatry/pharmacy plan documented
- Return precautions given

**Typical discharge meds:** diphenhydramine 25-50 mg PO q6h x 24-72 h OR benztropine 1-2 mg PO BID x 2-3 days when appropriate.`,recommendation:"Discharge only after full airway-safe clinical resolution, recurrence prevention, and clear medication avoidance plan.",confidence:"recommended",citation:[1,2,4,9,10],summary:"Discharge after complete resolution, airway safety, oral anticholinergic, and culprit avoidance."},{id:"adr-observe-admit",type:"result",module:6,title:"Observe / Admit",body:`**Observe or admit for:**
- Laryngeal symptoms even if improved
- Need for repeated IV/IM anticholinergic or benzodiazepine
- Long-acting/depot antipsychotic exposure
- Recurrent symptoms in ED
- Persistent dysphagia, jaw/tongue spasm, aspiration concern
- Significant sedation or anticholinergic toxicity
- Diagnostic uncertainty requiring workup
- Unsafe discharge or inability to obtain meds

**Observation time:** airway/respiratory symptoms generally merit 12-24 h monitoring after resolution.`,recommendation:"Observation/admission for airway involvement, recurrence, repeated meds, long-acting culprit, persistent symptoms, or diagnostic uncertainty.",confidence:"recommended",citation:[1,2,4],summary:"Observe/admit if airway, recurrence, repeated dosing, long-acting culprit, or uncertain diagnosis."},{id:"adr-icu",type:"result",module:6,title:"ICU / Airway-Capable Setting",body:`**ICU or airway-capable monitored setting when:**
- Persistent stridor, hypoxia, or respiratory distress
- Recurrent laryngeal dystonia
- Need for airway intervention or continuous airway watch
- Severe generalized spasms with hyperthermia/acidosis/rhabdo
- Concern for NMS, serotonin syndrome, tetanus, strychnine-like tox, CNS infection, or status epilepticus

**Treatment priority:** airway and oxygenation first, then definitive diagnosis.`,recommendation:"ICU/airway setting for persistent or recurrent laryngeal symptoms, hypoxia, or dangerous mimic concern.",confidence:"definitive",citation:[1,3,4],summary:"ICU for persistent airway risk or dangerous mimic.",safetyLevel:"critical"},{id:"adr-workup",type:"info",module:4,title:"When to Order Tests",body:`**No routine test confirms acute dystonia.** Diagnosis is clinical and often confirmed by rapid response to anticholinergic therapy.

**No labs needed** for a classic, medication-linked, rapidly resolving reaction.

**Target tests when atypical:**
- Glucose for seizure/AMS
- BMP plus calcium and magnesium for tetany/spasm
- CK/creatinine/UA if prolonged severe spasms or restraint/agitation
- Temperature and infectious workup if fever/meningismus/sepsis concern
- ECG/QTc if antipsychotic/antiemetic exposure or electrolyte concern
- CT/LP/EEG only for focal neuro deficit, persistent AMS, seizure, meningitis/encephalitis concern

**Do not let testing delay treatment when airway or classic dystonia is present.**`,citation:[1,3,4],next:"adr-treatment-first-line",summary:"Clinical diagnosis; test only atypical features or mimics."}],n=["Recognition","Culprits & Risk","Presentations","Differential","Treatment","Disposition"],t=[{num:1,text:"Maheshwary A, Bhatti KS. Dystonic Reactions. In: StatPearls. Treasure Island (FL): StatPearls Publishing; updated 2026. NCBI Bookshelf NBK531466."},{num:2,text:"Campbell D. The management of acute dystonic reactions. Aust Prescr. 2001;24:19-20. doi:10.18773/austprescr.2001.011."},{num:3,text:"Duma SR, Fung VSC. Drug-induced movement disorders. Aust Prescr. 2019;42:56-61. PMID 31048939. doi:10.18773/austprescr.2019.014."},{num:4,text:"Queensland Ambulance Service. Clinical Practice Guidelines: Medical/Acute dystonic reaction. Queensland Government; 2020. https://www.ambulance.qld.gov.au/docs/clinical/cpg/CPG_Acute%20dystonic%20reaction.pdf"},{num:5,text:"Oregon Health Authority. Recognition and Management of Antipsychotic-induced Movement Disorders. Oregon State Hospital; 2024. https://www.oregon.gov/oha/HSD/OHP/Tools/Recognition-and-management-of-antipsychotic-induced-movement-disorders.pdf"},{num:6,text:"FDA prescribing information: Reglan (metoclopramide) tablets; extrapyramidal reactions and acute dystonia warnings."},{num:7,text:"FDA prescribing information: Haldol (haloperidol); extrapyramidal symptoms and dystonia warnings."},{num:8,text:"Satterthwaite TD, Wolf DH, Rosenheck RA, Gur RE, Caroff SN. A meta-analysis of the risk of acute extrapyramidal symptoms with intramuscular antipsychotics for the treatment of agitation. J Clin Psychiatry. 2008;69(12):1869-1879. PMID 19192477. doi:10.4088/jcp.v69n1204."},{num:9,text:"FDA prescribing information: Diphenhydramine hydrochloride injection, USP — dosage and administration (adults 10-50 mg IV/deep IM, max 400 mg/day; pediatrics 5 mg/kg/24 h, max 300 mg/day). DailyMed."},{num:10,text:"FDA prescribing information: Cogentin (benztropine mesylate) injection — acute dystonic reactions, 1-2 mg IV/IM. DailyMed."},{num:11,text:"FDA prescribing information: Inapsine (droperidol) injection — Boxed Warning: QT prolongation/torsades; extrapyramidal reactions. 2001."}],a=e.length;export{a as DYSTONIC_REACTION_NODE_COUNT,e as DYSTONIC_REACTION_NODES,n as DYSTONIC_REACTION_MODULE_LABELS,i as DYSTONIC_REACTION_CRITICAL_ACTIONS,t as DYSTONIC_REACTION_CITATIONS};
