import"./shared-qab3xfew.js";var b=[{text:"Serial respiratory monitoring: NIF, FVC, O2 sat",nodeId:"gbs-respiratory-monitoring"},{text:"Intubate if NIF weaker than -30 cmH2O, FVC <20 mL/kg, or impending failure",nodeId:"gbs-intubation"},{text:"LP for CSF: albuminocytologic dissociation confirms GBS",nodeId:"gbs-workup"},{text:"IVIG 0.4 g/kg/day x 5 days (preferred)",nodeId:"gbs-treatment-choice"},{text:"Plasmapheresis if IVIG unavailable or contraindicated",nodeId:"gbs-treatment-choice"},{text:"Admit all GBS patients for monitoring",nodeId:"gbs-disposition"},{text:"Neurology consult for all suspected GBS",nodeId:"gbs-treatment-decision"},{text:"DVT prophylaxis for all admitted GBS patients",nodeId:"gbs-supportive"}],a=[{id:"gbs-start",type:"info",module:1,title:"Guillain-Barré Syndrome",body:`**GBS Summary** - acute inflammatory polyneuropathy requiring early recognition and aggressive monitoring.

**Guillain-Barre Syndrome (GBS)** is an acute immune-mediated polyradiculoneuropathy characterized by rapidly progressive, symmetric weakness and areflexia.

**Key features:**
- Ascending symmetric weakness (legs before arms)
- Hyporeflexia or areflexia
- Sensory symptoms (paresthesias, numbness) often precede weakness
- Progression over days to 4 weeks (nadir typically by 4 weeks)

**Antecedent infection in 2/3 of cases:**
- Campylobacter jejuni (most common, associated with axonal variants)
- CMV, EBV, Zika virus
- Recent vaccination (rare)

**3-10% mortality** even with the best available care, mostly from respiratory and cardiovascular complications, including respiratory failure, autonomic dysfunction, and pulmonary embolism.`,images:[{src:"images/guillain-barre/gbs-patterns.png",alt:"Diagram showing the different clinical patterns of Guillain-Barré syndrome including AIDP, AMAN, AMSAN, Miller Fisher syndrome, and pharyngeal-cervical-brachial variants",caption:"GBS variants — AIDP (ascending demyelinating, most common in West), AMAN/AMSAN (axonal, post-Campylobacter), Miller Fisher (ophthalmoplegia + ataxia + areflexia). IVIG or plasmapheresis is indicated for GBS patients who cannot walk independently. It is generally not recommended for isolated Miller Fisher syndrome, but monitor those patients for limb weakness, bulbar or facial palsy, and respiratory failure. (CC BY 4.0, Leonhard et al. 2019)"}],citation:[1,2,3],calculatorLinks:[{id:"gbs-variants",label:"GBS Variants"}],next:"gbs-presentation",summary:"Ascending symmetric weakness with areflexia — 3-5% mortality from respiratory failure or PE"},{id:"gbs-presentation",type:"question",module:1,title:"Clinical Presentation",body:`**Classic GBS presentation:**
- Symmetric ascending weakness starting in legs
- Hyporeflexia or areflexia (early and key finding)
- Sensory symptoms: paresthesias, numbness, pain
- Cranial nerve involvement (facial weakness, bulbar symptoms) in 50%

**Temporal pattern:**
- Symptoms progress over days to 4 weeks
- Nadir (worst point) typically reached by 2-4 weeks
- If progression >8 weeks, consider CIDP (chronic form)

**Red flags requiring immediate attention:**
- Bulbar symptoms (dysphagia, dysarthria, drooling)
- Respiratory symptoms (dyspnea, weak cough, orthopnea)
- Autonomic dysfunction (BP lability, arrhythmias, urinary retention)
- Rapid progression (<24-48 hours to severe weakness)`,citation:[1,2],options:[{label:"Classic ascending weakness pattern",description:"Symmetric leg weakness, areflexia, sensory symptoms",next:"gbs-variants-check"},{label:"Bulbar or respiratory symptoms present",description:"Dysphagia, weak cough, dyspnea - high risk",next:"gbs-respiratory-monitoring",urgency:"critical"},{label:"Atypical presentation - consider variant",description:"Ataxia, ophthalmoplegia, or pure motor/sensory",next:"gbs-variants"}],summary:"Bulbar symptoms (dysphagia, weak cough) or rapid progression = immediate respiratory assessment",safetyLevel:"critical"},{id:"gbs-variants-check",type:"info",module:1,title:"GBS Variant Syndromes",body:`[GBS Variant Guide](#/calculator/gbs-variants) - detailed comparison of GBS subtypes.

**AIDP (Acute Inflammatory Demyelinating Polyradiculoneuropathy)**
- Most common variant in Western countries (90%)
- Demyelinating pattern on EMG/NCS
- Classic ascending weakness with areflexia

**AMAN (Acute Motor Axonal Neuropathy)**
- Strongly associated with Campylobacter jejuni infection
- Pure motor involvement (no sensory symptoms)
- Axonal pattern on EMG/NCS
- More common in Asia, Mexico, South America
- Anti-GM1, anti-GD1a antibodies

**AMSAN (Acute Motor and Sensory Axonal Neuropathy)**
- Axonal variant with sensory involvement
- More severe, worse prognosis than AMAN
- Prolonged recovery, higher disability rate

**Miller Fisher Syndrome (MFS)**
- Classic triad: **ataxia, areflexia, ophthalmoplegia**
- Anti-GQ1b antibodies (>90% positive)
- May overlap with GBS (MFS-GBS overlap)
- Generally good prognosis`,citation:[1,2,4],calculatorLinks:[{id:"gbs-variants",label:"GBS Variants"}],next:"gbs-respiratory-monitoring",summary:"AIDP most common (90%); AMAN post-Campylobacter; Miller Fisher = ataxia + areflexia + ophthalmoplegia",skippable:!0},{id:"gbs-variants",type:"info",module:1,title:"Atypical GBS Variants",body:`**Miller Fisher Syndrome:**
- Triad: ataxia, areflexia, ophthalmoplegia
- Anti-GQ1b antibodies highly specific (>90%)
- Often follows respiratory infection
- May progress to classic GBS (overlap syndrome)
- Treatment: supportive, IVIG if progresses

**Pharyngeal-Cervical-Brachial variant:**
- Weakness of oropharyngeal, neck, and arm muscles
- Leg strength preserved
- High risk of respiratory failure despite preserved leg strength

**Pure sensory variant:**
- Sensory ataxia, areflexia, paresthesias
- No weakness (or minimal)
- Consider CIDP if chronic

**Acute pandysautonomia:**
- Predominant autonomic dysfunction
- Orthostatic hypotension, GI dysmotility, urinary retention
- Minimal motor/sensory involvement

**Bifacial weakness with paresthesias:**
- Bilateral facial weakness
- Distal paresthesias
- Limb strength preserved`,citation:[2,4],calculatorLinks:[{id:"gbs-variants",label:"GBS Variants"}],next:"gbs-respiratory-monitoring",summary:"Pharyngeal-cervical-brachial variant: high respiratory failure risk despite preserved leg strength",skippable:!0},{id:"gbs-respiratory-monitoring",type:"info",module:2,title:"Respiratory Monitoring - The 20/30/40 Rule",body:`[FVC/NIF Calculator](#/calculator/gbs-fvc-nif) - track respiratory function and predict need for intubation.

**THE 20/30/40 RULE FOR IMPENDING RESPIRATORY FAILURE:**

| Parameter | Threshold | Action |
|-----------|-----------|--------|
| FVC | <20 mL/kg (or <1L absolute) | Prepare for intubation |
| NIF | Weaker than -30 cmH2O | Impending failure |
| FVC decline | >30% from baseline | Escalate monitoring |
| Predicted decline | >40% | High risk |

**NIF interpretation:** Closer to 0 = WORSE (e.g., -15 is worse than -40)

**Monitoring frequency:**
- Q4-6h in all admitted GBS patients
- Q2h if declining or concerning trend
- Continuous pulse oximetry

**Single breath count:**
- Count out loud in one breath
- <20 = concerning
- <10 = imminent respiratory failure

**Bulbar weakness increases aspiration risk independent of FVC** - may need earlier intubation for airway protection even with adequate ventilation.`,citation:[1,2,3],calculatorLinks:[{id:"gbs-fvc-nif",label:"FVC/NIF Calculator"},{id:"gbs-egris",label:"EGRIS Score"}],next:"gbs-egris",summary:"The 20/30/40 rule: FVC <20 mL/kg, NIF weaker than -30, FVC decline >30% = prepare for intubation",safetyLevel:"critical"},{id:"gbs-egris",type:"info",module:2,title:"EGRIS - Erasmus GBS Respiratory Insufficiency Score",body:`[EGRIS Calculator](#/calculator/gbs-egris) - predict mechanical ventilation requirement.

**EGRIS predicts need for mechanical ventilation in first week:**

| Factor | Points |
|--------|--------|
| Days between weakness onset and admission | |
| - >7 days | 0 |
| - 4-7 days | 1 |
| - <4 days | 2 |
| Facial and/or bulbar weakness at admission | |
| - Absent | 0 |
| - Present | 1 |
| MRC sum score at admission | |
| - 60-51 | 0 |
| - 50-41 | 1 |
| - 40-31 | 2 |
| - 30-21 | 3 |
| - <=20 | 4 |

**Risk stratification:**
- Score 0-2: Low risk (4%)
- Score 3-4: Intermediate risk (24%)
- Score 5-7: High risk (65%)

**MRC sum score:** Test 6 muscle groups bilaterally (shoulder abduction, elbow flexion, wrist extension, hip flexion, knee extension, ankle dorsiflexion). Score each 0-5. Max = 60.`,citation:[2,3],calculatorLinks:[{id:"gbs-egris",label:"EGRIS Score"}],next:"gbs-resp-decision",summary:"EGRIS score 5-7 = 65% chance of needing mechanical ventilation in first week",skippable:!0},{id:"gbs-resp-decision",type:"question",module:2,title:"Respiratory Status Assessment",body:`Evaluate current respiratory status and trajectory.

**Indications for elective intubation:**
- FVC <20 mL/kg or <1L
- NIF weaker than -30 cmH2O
- Rapid decline (>30% in 24h)
- Unable to protect airway (bulbar weakness)
- Hypoxia or hypercapnia

**Early intubation is safer than emergent intubation.**

Patients may appear comfortable but have critically low reserve.`,citation:[1,2],calculatorLinks:[{id:"gbs-fvc-nif",label:"FVC/NIF Calculator"}],options:[{label:"Respiratory parameters stable",description:"FVC >20 mL/kg, NIF stronger than -30, no rapid decline",next:"gbs-workup"},{label:"Concerning respiratory trend",description:"Declining FVC/NIF, approaching thresholds",next:"gbs-intubation",urgency:"urgent"},{label:"Meets intubation criteria",description:"FVC <20 mL/kg, NIF weaker than -30, or airway compromise",next:"gbs-intubation",urgency:"critical"}],summary:"Early elective intubation is safer than emergent — patients may appear comfortable with critically low reserve",safetyLevel:"critical"},{id:"gbs-workup",type:"info",module:3,title:"Diagnostic Workup",body:`[LP Interpretation Guide](#/calculator/gbs-lp-interp) - albuminocytologic dissociation analysis.

**Lumbar puncture findings:**
- **Albuminocytologic dissociation** = elevated protein + normal WBC count
- Protein may be NORMAL in first week (repeat if high suspicion)
- WBC typically <10 cells/microL
- **WBC >50 cells/microL:** Consider HIV, Lyme, CMV, sarcoidosis

**EMG/Nerve Conduction Studies:**
- May be normal in first 1-2 weeks
- Demyelinating pattern (AIDP): prolonged distal latencies, conduction block, prolonged F-waves
- Axonal pattern (AMAN/AMSAN): reduced amplitudes, normal latencies

**Anti-ganglioside antibodies:**
- GM1: AMAN
- GQ1b: Miller Fisher syndrome (>90% positive)
- GD1a: AMAN, pharyngeal-cervical-brachial variant
- Note: Results take days - do NOT delay treatment

**Laboratory workup:**
- CBC, BMP (electrolytes), LFTs, ESR/CRP
- HIV (especially if WBC elevated in CSF)
- Campylobacter serology
- Consider: Lyme, CMV, EBV titers`,citation:[1,2,4],calculatorLinks:[{id:"gbs-lp-interp",label:"LP Interpretation"}],next:"gbs-imaging",summary:"LP: albuminocytologic dissociation (elevated protein, normal WBC) — may be normal in first week"},{id:"gbs-imaging",type:"info",module:3,title:"Imaging & Additional Studies",body:`**MRI spine with contrast:**
- Primary role: **rule out compressive lesion** (cord compression, epidural abscess)
- GBS findings: nerve root enhancement (especially cauda equina)
- Enhancement may be absent early
- Not required for diagnosis but helps exclude mimics

**GBS mimics to consider:**
- Transverse myelitis (sensory level, MRI cord signal)
- Cord compression (back pain, sensory level)
- Myasthenia gravis (fatigable weakness, ocular predominant)
- Botulism (descending paralysis, pupil involvement, recent food exposure)
- Tick paralysis (find the tick!)
- Critical illness polyneuropathy (ICU setting)
- Hypokalemia, hypophosphatemia
- Porphyria (abdominal pain, psychiatric symptoms)

**Electrocardiogram:**
- Baseline for autonomic dysfunction
- Monitor for arrhythmias

**Pulmonary function tests:**
- Bedside FVC and NIF (already covered)
- Formal PFTs not required in acute setting`,citation:[1,2],next:"gbs-treatment-decision",summary:"MRI spine to rule out compressive lesion — tick paralysis, botulism, MG are key mimics",skippable:!0},{id:"gbs-treatment-decision",type:"info",module:4,title:"Treatment Principles",body:`[IVIG vs PLEX Comparison](#/calculator/gbs-ivig-plex) - treatment selection guide.

**KEY PRINCIPLE: START TREATMENT EARLY**
- Most effective within **2 weeks of symptom onset**
- Benefit diminishes after 4 weeks
- Do NOT wait for confirmatory testing

**Treatment is indicated for:**
- Unable to walk independently
- Rapidly progressive weakness
- Respiratory compromise
- Significant bulbar dysfunction

**Two equivalent options:**
1. **IVIG** (Intravenous Immunoglobulin)
2. **Plasmapheresis (PLEX)**

Both are equally effective. Choice depends on availability, patient factors, and contraindications.

**CRITICAL: Do NOT combine IVIG + PLEX**
- No additional benefit
- PLEX may remove IVIG, reducing efficacy
- Choose one or the other

**Corticosteroids: NOT effective for GBS**
- Multiple RCTs show no benefit
- May delay recovery
- Do NOT use`,citation:[1,2,5],calculatorLinks:[{id:"gbs-ivig-plex",label:"IVIG vs PLEX"}],next:"gbs-treatment-choice",summary:"Start IVIG or plasmapheresis within 2 weeks of onset — do NOT combine both, do NOT use steroids",safetyLevel:"critical"},{id:"gbs-treatment-choice",type:"question",module:4,title:"Treatment Selection",body:`Select immunomodulatory therapy based on patient factors and resource availability.

**IVIG advantages:**
- Easier to administer (peripheral IV)
- No central line required
- More widely available
- Can be given at smaller hospitals

**PLEX advantages:**
- May work faster in severe cases
- No infusion reactions
- May be preferred if IVIG contraindicated

**Neither is clearly superior** - base decision on practical factors.`,citation:[2,5],options:[{label:"IVIG (Intravenous Immunoglobulin)",description:"Easier access, no central line, more available",next:"gbs-ivig"},{label:"Plasmapheresis (PLEX)",description:"May be faster in severe cases, requires central line",next:"gbs-plex"},{label:"Mild GBS - supportive care only",description:"Ambulatory, minimal weakness, stable respiratory function",next:"gbs-supportive"}],summary:"IVIG easier (peripheral IV, more available); PLEX may be faster in severe cases — equal efficacy"},{id:"gbs-ivig",type:"info",module:4,title:"IVIG Protocol",body:`**IVIG Dosing:**
- **0.4 g/kg/day x 5 days** (total 2 g/kg)
- Alternative: 1 g/kg/day x 2 days (same total dose)

**Administration:**
- Peripheral IV access adequate
- Infuse slowly initially, increase rate as tolerated
- Premedication with acetaminophen and diphenhydramine for infusion reactions

**Contraindications:**
- **IgA deficiency** (risk of anaphylaxis) - check IgA level if possible
- Recent MI or stroke (risk of thrombosis)
- Severe renal impairment (sucrose-containing formulations)

**Common side effects:**
- Headache (most common)
- Fever, chills, myalgias
- Nausea

**Serious side effects:**
- Aseptic meningitis (severe headache, meningismus)
- Acute renal failure (especially with sucrose-containing products)
- Thrombosis (MI, stroke, DVT, PE)
- Hemolytic anemia
- TRALI (transfusion-related acute lung injury)`,citation:[2,5],treatment:{firstLine:{drug:"IVIG (Intravenous Immunoglobulin)",dose:"0.4 g/kg/day",route:"IV infusion",frequency:"Daily",duration:"5 days (total 2 g/kg)",notes:"Check IgA level. Premedicate with acetaminophen and diphenhydramine. Alternative: 1 g/kg/day x 2 days."},monitoring:"Monitor for infusion reactions, headache, renal function. Watch for thrombosis in at-risk patients."},calculatorLinks:[{id:"gbs-ivig-plex",label:"IVIG vs PLEX"}],next:"gbs-treatment-response",summary:"IVIG 0.4 g/kg/day x 5 days. Ask about prior immune globulin reactions and known IgA deficiency; do not delay treatment for a routine IgA level. Contraindicated with a prior severe immune globulin reaction, or IgA deficiency with anti-IgA antibodies and prior hypersensitivity",safetyLevel:"warning"},{id:"gbs-plex",type:"info",module:4,title:"Plasmapheresis (PLEX) Protocol",body:`**Plasmapheresis Dosing:**
- **5 exchanges over 1-2 weeks**
- Each exchange: 1-1.5 plasma volumes
- Typically every other day

**Requirements:**
- Central venous access (dialysis catheter)
- Specialized equipment and trained personnel
- Usually requires transfer to tertiary center

**Advantages over IVIG:**
- May have faster onset of action
- No infusion reaction risk
- Not more effective than IVIG: in severe disease, IVIG started within 2 weeks of onset hastens recovery as much as PLEX, so do not delay IVIG to arrange transfer for PLEX

**Disadvantages:**
- Requires central line (infection, bleeding risk)
- More resource-intensive
- Less widely available
- Hemodynamic shifts during procedure

**Complications:**
- Hypotension during exchanges
- Hypocalcemia (citrate anticoagulant)
- Coagulopathy (removal of clotting factors)
- Line-related complications (infection, thrombosis)
- Autonomic instability may be exacerbated`,citation:[2,5],treatment:{firstLine:{drug:"Plasmapheresis (PLEX)",dose:"1-1.5 plasma volumes per exchange",route:"Central venous access",frequency:"Every other day",duration:"5 exchanges over 1-2 weeks",notes:"Requires central line and specialized equipment. Consider transfer to tertiary center."},monitoring:"Monitor hemodynamics during exchanges. Check calcium, coagulation studies. Watch for line complications."},calculatorLinks:[{id:"gbs-ivig-plex",label:"IVIG vs PLEX"}],next:"gbs-treatment-response",summary:"Plasmapheresis: 5 exchanges over 1-2 weeks — requires central line and specialized equipment",skippable:!0},{id:"gbs-treatment-response",type:"info",module:4,title:"Treatment Response & Relapse",body:`**Expected response:**
- Clinical improvement typically begins within 1-2 weeks of completing treatment
- Maximum improvement may take 6-12 months
- 80% walk independently at 6 months

**Treatment-related fluctuation (TRF):**
- Worsening after initial improvement, occurring within 8 weeks
- Occurs in ~10% of patients
- May repeat same treatment (IVIG or PLEX)

**No response to initial treatment:**
- Consider switching modality (IVIG to PLEX or vice versa)
- Re-evaluate diagnosis (is this really GBS?)
- Consider CIDP if progression >8 weeks

**Relapse (after 8 weeks):**
- Consider CIDP (chronic inflammatory demyelinating polyneuropathy)
- Requires different treatment approach (maintenance immunotherapy)

**Do NOT give steroids** - evidence shows they are ineffective and may delay recovery.`,citation:[1,2,5],next:"gbs-supportive",summary:"10% have treatment-related fluctuation — may repeat same treatment, never use steroids",skippable:!0},{id:"gbs-supportive",type:"info",module:5,title:"Supportive Care",body:`**DVT Prophylaxis - HIGH PRIORITY:**
- GBS patients are immobile and high risk for VTE
- Pharmacologic prophylaxis: enoxaparin or heparin
- Mechanical: SCDs, graduated compression stockings
- Continue until ambulatory

**Pain Management:**
- Neuropathic pain is common and often severe
- [Gabapentin](#/drug/gabapentin/neuropathic) 300-900 mg TID
- [Pregabalin](#/drug/pregabalin/neuropathic) 75-150 mg BID
- NSAIDs and acetaminophen for musculoskeletal pain
- Opioids may be needed but use cautiously (respiratory depression)

**Autonomic Dysfunction Monitoring:**
- Blood pressure lability (hypertension AND hypotension)
- Cardiac arrhythmias (continuous telemetry)
- Urinary retention (may need Foley catheter)
- Constipation/ileus
- Treatment: supportive, short-acting agents for BP control

**Early Rehabilitation:**
- PT/OT consultation on admission
- Passive range of motion to prevent contractures
- Position changes to prevent pressure ulcers
- Early mobilization when stable`,citation:[1,2],next:"gbs-nutrition-psych",summary:"DVT prophylaxis is HIGH PRIORITY — immobile patients at major VTE risk. Gabapentin for pain"},{id:"gbs-nutrition-psych",type:"info",module:5,title:"Nutrition & Psychological Support",body:`**Nutritional Support:**
- Assess swallowing before oral intake (bulbar involvement)
- Speech therapy evaluation for dysphagia
- NG tube if unable to swallow safely
- Early consideration of PEG if prolonged intubation expected
- Adequate calories for healing and rehabilitation

**Psychological Support - CRITICAL:**
- GBS causes sudden, profound paralysis in previously healthy individuals
- Patients are often fully alert and aware of their condition
- Anxiety and depression are extremely common
- Fear of permanent disability
- Explain prognosis honestly: most patients recover significantly

**Communication strategies for intubated patients:**
- Letter boards, eye-gaze devices
- Yes/no questions with eye blinks or movements
- Regular orientation and reassurance
- Family involvement in care

**Screen for:**
- Depression
- Anxiety/panic
- ICU delirium
- PTSD (in recovery phase)`,citation:[1,2],next:"gbs-autonomic",summary:"Assess swallowing before PO, psychological support critical — patients are fully aware of paralysis",skippable:!0},{id:"gbs-autonomic",type:"info",module:5,title:"Autonomic Dysfunction Management",body:`**Autonomic involvement occurs in 70% of GBS patients.**

**Cardiovascular:**
- Continuous telemetry monitoring
- Sinus tachycardia (most common)
- Bradycardia, asystole (may be fatal)
- Blood pressure lability: alternating hypertension and hypotension
- Avoid triggers: suctioning, turning, bladder distension

**Management principles:**
- Use short-acting agents for BP control
- Avoid long-acting antihypertensives (risk of rebound hypotension)
- Caution with beta-blockers (may unmask bradycardia)
- Volume resuscitation for hypotension
- Atropine and transcutaneous pacing available for bradycardia

**GI dysfunction:**
- Ileus, constipation common
- Bowel regimen from admission
- May need prokinetic agents

**GU dysfunction:**
- Urinary retention common
- Check post-void residual
- Foley catheter if significant retention

**Other:**
- Excessive sweating
- Pupillary abnormalities
- Syndrome of inappropriate ADH (SIADH)`,citation:[1,2],next:"gbs-intubation",summary:"Autonomic dysfunction in 70% — bradycardia can be fatal, use short-acting BP agents only",safetyLevel:"warning"},{id:"gbs-intubation",type:"info",module:6,title:"Intubation Considerations",body:`[Intubation Decision Tool](#/calculator/nm-intubation) - when to intubate: clinical signs plus FVC/NIF/MEP.

**CRITICAL: Avoid succinylcholine**
- Denervated muscle releases excessive potassium
- Risk of life-threatening hyperkalemia
- Use [rocuronium](#/drug/rocuronium/RSI) for RSI

**Intubation timing:**
- Early elective intubation is safer than emergent
- Do not wait until respiratory failure
- Criteria: FVC <20 mL/kg, NIF weaker than -30, bulbar compromise

**Anticipate complications:**
- Autonomic instability during laryngoscopy
- Bradycardia, hypotension, or hypertension
- Have atropine, vasopressors ready

**RSI considerations:**
- Rocuronium 1.2 mg/kg (avoid succinylcholine)
- Standard induction agents (ketamine, propofol, etomidate)
- Prepare for prolonged ventilator course

**Post-intubation:**
- Expect prolonged mechanical ventilation (weeks to months)
- Early tracheostomy consideration if not improving
- Sedation may be minimal (patients want to communicate)
- Lung-protective ventilation strategies`,citation:[1,2],treatment:{firstLine:{drug:"Rocuronium",dose:"1.2 mg/kg IV",route:"IV push",frequency:"Single dose for RSI",duration:"RSI paralysis",notes:"AVOID succinylcholine - risk of hyperkalemia from denervated muscle."},monitoring:"Anticipate autonomic instability. Have atropine and vasopressors ready. Continuous monitoring."},calculatorLinks:[{id:"nm-intubation",label:"Intubation Decision Tool"}],next:"gbs-vent-management",summary:"AVOID succinylcholine (lethal hyperkalemia from denervated muscle) — use rocuronium 1.2 mg/kg",safetyLevel:"critical"},{id:"gbs-vent-management",type:"info",module:6,title:"Ventilator Management",body:`**Ventilator settings:**
- Lung-protective ventilation
- Tidal volume 6-8 mL/kg IBW
- PEEP as needed for oxygenation
- GBS is primarily a ventilatory failure (muscle weakness), not oxygenation failure

**Weaning considerations:**
- May require weeks to months of ventilator support
- Daily SBT when clinically improving
- Track NIF and vital capacity recovery
- Weaning success correlates with clinical neurological recovery

**Tracheostomy:**
- Consider early if no improvement expected within 2 weeks
- Typically performed at 2-3 weeks if still ventilator-dependent
- Facilitates weaning, comfort, oral care
- Does not affect overall outcome

**Sedation:**
- Minimize sedation when possible
- Patients often cognitively intact and aware
- Communicate with patient, explain procedures
- Consider pain control needs (neuropathic pain persists)

**Complications to monitor:**
- VAP (ventilator-associated pneumonia)
- Atelectasis
- Critical illness polyneuropathy/myopathy superimposed
- DVT/PE despite prophylaxis`,citation:[1,2],next:"gbs-disposition",summary:"GBS is ventilatory failure (muscle weakness), not oxygenation failure — may need weeks on vent",skippable:!0},{id:"gbs-disposition",type:"info",module:7,title:"Disposition",body:`**ALL suspected GBS patients require admission.**

**ICU admission criteria (any one; not every GBS patient needs ICU):**
- Any respiratory compromise or declining FVC/NIF
- Bulbar symptoms
- Autonomic dysfunction
- Rapidly progressive weakness
- EGRIS score >=3

**Step-down/floor admission:**
- Stable, mild weakness
- Normal respiratory parameters after 24-48h observation
- No bulbar or autonomic involvement
- Still requires Q4-6h FVC/NIF monitoring

**Discharge from ED:**
- Rarely appropriate
- Only if very mild symptoms AND:
  - Normal respiratory function
  - No progression over observation period
  - Reliable follow-up within 24-48h
  - Clear return precautions given
  - Low threshold to return for any worsening

**Specialist consultation:**
- Neurology (all cases)
- Pulmonology/critical care if respiratory involvement
- PM&R for rehabilitation planning`,citation:[1,2],next:"gbs-prognosis",summary:"ALL suspected GBS patients require admission — most need ICU for respiratory and autonomic monitoring"},{id:"gbs-prognosis",type:"result",module:8,title:"Prognosis",body:`**Overall prognosis is favorable:**
- 80% walk independently at 6 months
- Full recovery in 60-70%
- 5-10% have persistent significant disability
- 3-5% mortality

**Causes of death:**
- Respiratory failure
- Autonomic dysfunction (arrhythmias, cardiac arrest)
- Pulmonary embolism
- Sepsis

**Poor prognostic factors:**
- Older age (>60 years)
- Rapid progression to nadir (<7 days)
- Need for mechanical ventilation
- Axonal variants (AMAN, AMSAN)
- Preceding Campylobacter infection
- Low MRC sum score at nadir (<40)
- Delayed treatment initiation

**Recovery timeline:**
- Plateau phase: days to weeks
- Recovery phase: months to years
- Maximum recovery typically by 12-18 months
- Fatigue and mild weakness may persist

**Long-term issues:**
- Chronic fatigue (60-80%)
- Residual weakness (20%)
- Sensory symptoms (30%)
- Pain syndromes
- Anxiety and depression`,recommendation:"Admit all suspected GBS patients. ICU for respiratory/bulbar/autonomic involvement. Start IVIG or PLEX within 2 weeks of symptom onset. Monitor FVC/NIF Q4-6h. Avoid succinylcholine if intubation needed. Most patients recover - communicate prognosis optimistically but honestly.",confidence:"recommended",citation:[1,2,3],summary:"80% walk independently at 6 months — poor prognosis if age >60, rapid progression, axonal variant"}],c=a.length,d=["Recognition","Respiratory Monitoring","Diagnostic Workup","Treatment","Supportive Care","Intubation","Disposition","Prognosis"],e=[{num:1,text:"Wijdicks EFM, et al. Guillain-Barre Syndrome. Mayo Clin Proc. 2017;92(3):467-479."},{num:2,text:"Leonhard SE, et al. Diagnosis and Management of Guillain-Barre Syndrome in Ten Steps. Nat Rev Neurol. 2019;15(11):671-683."},{num:3,text:"van den Berg B, et al. Guillain-Barre Syndrome: Pathogenesis, Diagnosis, Treatment and Prognosis. Nat Rev Neurol. 2014;10(8):469-482."},{num:4,text:"Fokke C, et al. Diagnosis of Guillain-Barre Syndrome and Validation of Brighton Criteria. Brain. 2014;137(Pt 1):33-43."},{num:5,text:"Hughes RA, et al. Immunotherapy for Guillain-Barre Syndrome: A Systematic Review. Cochrane Database Syst Rev. 2014;(9):CD002063."}];export{c as GUILLAIN_BARRE_NODE_COUNT,a as GUILLAIN_BARRE_NODES,d as GUILLAIN_BARRE_MODULE_LABELS,b as GUILLAIN_BARRE_CRITICAL_ACTIONS,e as GUILLAIN_BARRE_CITATIONS};
