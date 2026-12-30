import"./shared-yfkerqfw.js";var a=["Recognition","Risk Stratification","Low-Risk Management","High-Risk Workup","Etiology","Disposition"],b=[{id:"brue-start",type:"info",module:1,title:"Brief Resolved Unexplained Event (BRUE)",body:`**BRUE replaced ALTE in 2016** — more precise definition, less alarming terminology.

**BRUE Definition (ALL criteria):**

Infant **<1 year** with a **sudden, brief (<1 min), NOW RESOLVED** episode of ≥1:

| Feature | Description |
|---------|-------------|
| **Cyanosis or pallor** | Central (not acrocyanosis) |
| **Breathing change** | Absent, decreased, or irregular |
| **Tone change** | Hypertonia or hypotonia |
| **Responsiveness** | Altered level of consciousness |

**Key distinction:** Event must be **UNEXPLAINED** after H&P — if a cause is identified, it's not a BRUE.

⚠️ **NOT BRUE if:** Fever, respiratory infection, GER with vomiting, choking on food, or witnessed seizure explains the event.`,citation:[1,2],next:"brue-exclude",summary:"BRUE = sudden, brief (<1 min), resolved episode of cyanosis/pallor, breathing change, tone change, or altered responsiveness in infant <1 year, unexplained after H&P.",skippable:!0},{id:"brue-exclude",type:"question",module:1,title:"Does This Meet BRUE Criteria?",body:`**Exclusion Criteria — NOT a BRUE if:**

❌ Fever present (consider sepsis workup)
❌ Respiratory infection symptoms (bronchiolitis, URI)
❌ GER with witnessed vomiting/regurgitation
❌ Choking on feeding or foreign body
❌ Witnessed seizure activity
❌ Event NOT resolved (still symptomatic)
❌ Age ≥1 year

**If any exclusion present:** Diagnose and treat the underlying cause instead.

Does this infant meet BRUE criteria?`,citation:[1],options:[{label:"Yes — Meets BRUE Criteria",next:"brue-risk-assessment",description:"Event resolved, unexplained after H&P"},{label:"No — Explained Event",next:"brue-not-brue",description:"Cause identified or exclusion present"}],summary:"BRUE only if unexplained after H&P. Fever, infection, GER, choking, seizure = not BRUE."},{id:"brue-not-brue",type:"result",module:1,title:"Not a BRUE — Explained Event",body:`**Cause identified — manage underlying condition:**

| Cause | Management |
|-------|------------|
| **Fever** | [Peds Fever Pathway](#/tree/peds-fever) |
| **Bronchiolitis/URI** | [Bronchiolitis Pathway](#/tree/bronchiolitis) |
| **GER with event** | Feeding modifications, positioning, consider GI referral |
| **Choking** | Feeding evaluation, consider swallow study |
| **Seizure** | Neurology referral, consider EEG |
| **Pertussis** | Test + treat per guidelines |

**Document** the identified cause and manage accordingly.

Related: [Pale, limp and vomiting after a food: FPIES](#/tree/fpies)`,recommendation:"This is NOT a BRUE. Manage the identified cause per appropriate pathway. BRUE terminology only applies when no cause is found after thorough H&P.",confidence:"definitive",citation:[1,2]},{id:"brue-risk-assessment",type:"info",module:2,title:"BRUE Risk Stratification",body:`**Lower-Risk BRUE — ALL criteria must be met:**

| Criterion | Requirement |
|-----------|-------------|
| **Age** | >60 days old |
| **Prematurity** | If preterm: GA >32 weeks AND corrected age >45 weeks |
| **Event count** | First BRUE (no prior events, no cluster) |
| **Duration** | <1 minute |
| **CPR** | None required by trained medical provider |
| **Exam** | Normal, no concerning findings |

**Higher-Risk BRUE — ANY of the following:**

• Age ≤60 days
• Preterm <32 weeks OR corrected age <45 weeks
• Multiple events or cluster
• Duration ≥1 minute
• CPR by trained provider
• Abnormal exam findings
• Concerning history (FH of SIDS, prematurity, social concerns)

⚠️ **>90% of BRUEs are classified as higher-risk** — the low-risk category is intentionally narrow.`,citation:[1,3],next:"brue-risk-question",summary:"Low-risk BRUE: >60 days, not very preterm, first event, <1 min, no CPR, normal exam. Any deviation = higher-risk.",skippable:!0},{id:"brue-risk-question",type:"question",module:2,title:"Risk Category",body:`**Assess ALL lower-risk criteria:**

☐ Age **>60 days**
☐ If preterm: GA **>32 weeks** AND corrected age **>45 weeks**
☐ **First** BRUE (no prior, no cluster)
☐ Event duration **<1 minute**
☐ **No CPR** by trained medical provider
☐ **Normal** physical exam
☐ **No** concerning history (FH of SIDS, social concerns)

**ALL boxes must be checked for lower-risk.**

Which risk category?`,citation:[1],options:[{label:"Lower-Risk",next:"brue-low-risk-mgmt",description:"ALL criteria met"},{label:"Higher-Risk",next:"brue-high-risk-intro",description:"ANY criterion not met",urgency:"urgent"}],summary:"All criteria met = lower-risk (minimal workup). Any criterion not met = higher-risk (extended evaluation)."},{id:"brue-low-risk-mgmt",type:"info",module:3,title:"Lower-Risk BRUE — Management",body:`**AAP Strong Recommendations AGAINST:**

❌ Routine CBC, BMP, blood gas
❌ Chest X-ray
❌ Echocardiogram
❌ EEG
❌ Neuroimaging (CT/MRI)
❌ Upper GI series
❌ LP / CSF analysis
❌ Empiric acid suppression (PPI/H2)
❌ Admission solely for monitoring

**MAY Consider (weak recommendations):**

✓ **ECG** — to screen for long QT, WPW
✓ **[Pertussis](#/tree/pertussis) testing** — if underimmunized or outbreak area
✓ **Brief observation** (1-4 hours) with pulse oximetry

**Education is KEY:**
• Reassure parents — recurrence rate ~5%, serious underlying condition rare (~1%)
• Teach infant CPR
• Safe sleep counseling
• When to return`,citation:[1,4,5],next:"brue-low-risk-workup",summary:"Low-risk BRUE: Avoid routine testing. May do ECG and pertussis test. Observe 1-4 hrs. Educate and reassure.",skippable:!0},{id:"brue-low-risk-workup",type:"question",module:3,title:"Low-Risk Workup",body:`**Consider these tests (not required):**

| Test | Rationale |
|------|----------|
| **12-lead ECG** | Screen for long QT, WPW (channelopathies can cause apnea) |
| **Pertussis PCR** | If underimmunized or pertussis exposure |

**Observation:**
• 1-4 hours with continuous pulse oximetry
• Serial exams — watch for recurrence
• Document normal VS and exam at discharge

**Parent Education:**
• Infant CPR training (offer before discharge)
• Safe sleep (supine, no co-sleeping, firm mattress)
• Return precautions: repeat event, fever, poor feeding, color change

Proceed to disposition:`,citation:[1],options:[{label:"Observation Complete — No Concerns",next:"brue-low-risk-discharge",description:"Normal obs, ready for discharge"},{label:"Recurrent Event During Observation",next:"brue-high-risk-intro",description:"Now higher-risk — escalate workup"}],summary:"Low-risk: ECG optional, pertussis if indicated, observe 1-4 hrs, parent education on CPR and safe sleep."},{id:"brue-low-risk-discharge",type:"result",module:6,title:"Lower-Risk BRUE — Discharge",body:`**Discharge Criteria:**
✓ Normal observation period (1-4 hours)
✓ No recurrent events
✓ Normal vital signs and exam
✓ Parent education completed
✓ Follow-up arranged (PCP within 24-48 hours)

**Discharge Instructions:**

**Return immediately if:**
• Another similar event
• Color change (blue/pale)
• Breathing difficulty
• Feeding problems
• Lethargy or decreased responsiveness
• Fever

**Safe Sleep Reminders:**
• Back to sleep (supine)
• Firm, flat mattress
• No loose bedding, pillows, or soft toys
• Room sharing (not bed sharing)
• No smoking exposure

**Prognosis:** Excellent. Recurrence ~5%, serious underlying condition ~1% in true low-risk BRUE.`,recommendation:"DISCHARGE HOME with close PCP follow-up in 24-48 hours. Provide infant CPR resources. No routine testing needed.",confidence:"definitive",citation:[1,4],calculatorLinks:[{id:"brue-risk-calc",label:"BRUE Risk Stratification",kind:"info"}]},{id:"brue-high-risk-intro",type:"info",module:4,title:"Higher-Risk BRUE — Evaluation Framework",body:`**2019 AAP Framework: Tiered, Hypothesis-Driven Approach**

Higher-risk infants need extended evaluation, but **avoid indiscriminate testing** — low yield, high false-positive rate.

**Prioritize TIME-SENSITIVE conditions:**

| Priority | Condition | Why Time-Sensitive |
|----------|-----------|--------------------|
| 1 | **Child maltreatment** | Ongoing harm, missed diagnosis |
| 2 | **Feeding/aspiration** | Recurrent events, failure to thrive |
| 3 | **Cardiac arrhythmia** | Sudden death risk |
| 4 | **Serious infection** | Sepsis, meningitis, pertussis |
| 5 | **Congenital anomaly** | Airway, cardiac, metabolic |

**Secondary (less time-sensitive):**
• Dysphagia
• Intermittent airway obstruction
• Epilepsy
• Metabolic disorders`,citation:[3,6],next:"brue-high-risk-history",summary:"Higher-risk BRUE: Tiered workup prioritizing time-sensitive conditions — NAT, feeding issues, arrhythmia, infection, congenital anomaly.",skippable:!0},{id:"brue-high-risk-history",type:"info",module:4,title:"Focused History — Higher-Risk BRUE",body:`**Event History:**
• Exactly what did the caregiver observe?
• What was infant doing? (feeding, sleeping, awake)
• Color change? (central cyanosis vs acrocyanosis vs pallor)
• Tone? (limp vs stiff)
• Eye deviation? Rhythmic movements? (seizure)
• Duration? (usually overestimated)
• What did caregiver do? (stimulation, CPR)
• How quickly did infant return to baseline?

**Feeding History:**
• Breastfed or bottle?
• Choking, gagging, coughing with feeds?
• Vomiting, spitting up?
• Recent feeding before event?

**PMH:**
• Prematurity? (GA, corrected age)
• Prior similar events?
• Birth complications?
• Recent illness?

**Family History:**
• SIDS, sudden death <50 years
• Arrhythmia, long QT, cardiomyopathy
• Seizure disorder
• Metabolic disease

**Social History:**
• Who was present? (same caregiver always?)
• Other children? History with CPS?
• Smoking exposure?`,citation:[3,6],next:"brue-high-risk-exam",summary:"Detailed event history, feeding history, PMH (prematurity), FH (SIDS, arrhythmia), social history (NAT red flags).",skippable:!0},{id:"brue-high-risk-exam",type:"info",module:4,title:"Physical Exam — Higher-Risk BRUE",body:`**Vital Signs:**
• Temperature (fever → infection pathway)
• HR, RR, BP, SpO2
• Weight (FTT = feeding issues, NAT)

**General:**
• Well-appearing vs ill-appearing
• Dysmorphic features (syndromes)
• Interaction, tone, alertness

**HEENT:**
• Anterior fontanelle (bulging = ICP, sunken = dehydration)
• Retinal hemorrhages (NAT — dilated fundoscopy if concern)
• Oral lesions (HSV)
• Stridor, noisy breathing (airway anomaly)

**Cardiac:**
• Murmur (structural heart disease)
• Rhythm irregularity

**Respiratory:**
• Work of breathing
• Adventitious sounds

**Abdomen:**
• Hepatosplenomegaly (metabolic, infection)

**Skin:**
• Bruising (NAT — concerning in non-mobile infant)
• Petechiae (infection, coagulopathy)
• Rash

**Neuro:**
• Tone, reflexes, suck
• Movement asymmetry`,citation:[3,6],next:"brue-high-risk-workup",summary:"Complete PE: fontanelle, retinal exam if NAT concern, cardiac (murmur), skin (bruising in non-mobile = NAT red flag).",skippable:!0},{id:"brue-high-risk-workup",type:"info",module:4,title:"Higher-Risk BRUE — Testing",body:`**Initial Tier (feasible without admission):**

| Test | Indication |
|------|------------|
| **Continuous pulse ox** | All higher-risk — 4+ hours |
| **12-lead ECG** | All — screen long QT, WPW |
| **Pertussis PCR** | Underimmunized, exposure, outbreak |
| **Respiratory viral panel** | Respiratory symptoms |
| **Blood glucose** | All — hypoglycemia |
| **VBG or BMP** | Metabolic screen (acidosis, electrolytes) |
| **CBC** | Infection, anemia |
| **Lactate** | If metabolic concern |

**If NAT Concern:**
• Head CT or MRI (subdural, SAH)
• Skeletal survey
• Retinal exam (ophthalmology)
• Social work consult
• Report to CPS

**If Cardiac Concern:**
• ECG (long QT, WPW, arrhythmia)
• Consider echo if murmur or structural concern
• Cardiology consult if abnormal

**If Seizure Concern:**
• EEG
• Neurology consult

**If GI/Feeding Concern:**
• Observed feeding
• Consider swallow study
• GI consult`,citation:[3,6,7],next:"brue-ddx",summary:"Tier 1: Pulse ox, ECG, glucose, BMP/VBG, CBC, pertussis. Add head imaging + skeletal survey if NAT concern.",skippable:!0},{id:"brue-high-risk-admit",type:"result",module:4,title:"Higher-Risk BRUE — Admission",body:`**Admission Indications:**

✓ Age ≤60 days
✓ Preterm <32 weeks or corrected age <45 weeks
✓ Multiple/cluster events
✓ Event duration ≥1 minute
✓ CPR required by trained provider
✓ Abnormal exam or vital signs
✓ Concern for NAT
✓ Abnormal testing
✓ Parental anxiety/unable to monitor at home

**Admission Orders:**
• Continuous cardiorespiratory monitoring
• Pulse oximetry
• Apnea monitoring
• Observed feedings
• Social work if NAT concern
• Subspecialty consults as indicated

**Workup Guided by History:**

| Concern | Additional Testing |
|---------|--------------------|
| NAT | Head CT/MRI, skeletal survey, retinal exam, CPS |
| Seizure | EEG, neurology |
| Cardiac | Echo, Holter, cardiology |
| Metabolic | Ammonia, lactate, acylcarnitine, urine organic acids |
| Infection | LP if meningitis concern |`,recommendation:"ADMIT for continuous monitoring and hypothesis-driven workup. Social work consult if any NAT concern. Subspecialty consults based on clinical suspicion.",confidence:"recommended",citation:[3,6],calculatorLinks:[{id:"brue-risk-calc",label:"BRUE Risk Stratification",kind:"info"}],next:"brue-disposition"},{id:"brue-ddx",type:"info",module:5,title:"BRUE Differential Diagnosis",body:`**Common Causes (when identified, no longer a "BRUE"):**

| Category | Causes |
|----------|--------|
| **GI** | GER with laryngospasm, swallowing dysfunction, aspiration |
| **Respiratory** | Pertussis, RSV, bronchiolitis, URI, laryngomalacia |
| **Neurologic** | Seizure, breath-holding spell, apnea of infancy |
| **Cardiac** | Long QT, WPW, SVT, structural heart disease |
| **Infection** | UTI, meningitis, sepsis |
| **Metabolic** | Hypoglycemia, inborn errors of metabolism |
| **NAT** | Suffocation, shaking, Munchausen by proxy |
| **Other** | Choking, airway obstruction, medication/toxin |

**Serious Underlying Condition:** ~1% of low-risk, ~5% of high-risk

**Most common identifiable causes:**
1. GER-related laryngospasm
2. Lower respiratory infection
3. Seizure
4. Child maltreatment`,citation:[2,6,8],next:"brue-nat-screen",summary:"DDx: GER/laryngospasm most common, then LRI, seizure. Serious underlying condition ~1-5%. Always consider NAT.",skippable:!0},{id:"brue-nat-screen",type:"info",module:5,title:"Non-Accidental Trauma (NAT) Screening",body:`**NAT Red Flags in BRUE:**

⚠️ **High-Risk Features:**
• Recurrent events with same caregiver
• Inconsistent or changing history
• Delay in seeking care
• Bruising in non-mobile infant (TEN-4 FACES)
• Unexplained injuries
• Prior CPS involvement
• Domestic violence in home
• Substance abuse
• Young, isolated, or stressed caregivers

**TEN-4 FACES Bruising Rule:**
Bruising on **T**orso, **E**ar, **N**eck in any child **<4 years** OR
**F**ace, **A**rm, **C**heek, **E**yes, **S**oft tissue in infant <4 months
→ Highly suspicious for abuse

**If NAT Suspected:**
• Head CT or MRI (subdural hematoma)
• Skeletal survey (fractures)
• Dilated fundoscopic exam (retinal hemorrhages)
• Social work consult
• Report to CPS (mandated)
• Document carefully
• Admit for safety`,citation:[6,9],next:"brue-pertussis",summary:"NAT red flags: recurrent events same caregiver, bruising in non-mobile infant, inconsistent history. TEN-4 FACES bruising rule.",skippable:!0},{id:"brue-pertussis",type:"info",module:5,title:"Pertussis Consideration",body:`**Pertussis in Infants — The "Silent" Cause of BRUE:**

Infants <3 months may not have classic "whoop" — present with:
• Apnea
• Cyanosis
• Paroxysmal cough
• Post-tussive emesis
• Poor feeding

**Test for Pertussis if:**
• Underimmunized (0-2 DTaP doses)
• Pertussis exposure
• Outbreak in community
• Paroxysmal cough present
• Any respiratory symptoms

**Testing:**
• Nasopharyngeal PCR (gold standard)
• Results typically 4-24 hours

**Treatment (if positive):**
• [Azithromycin](#/drug/azithromycin) 10 mg/kg/day x 5 days
• Admit infants <3 months (apnea risk)
• Contact precautions
• Prophylaxis for close contacts`,citation:[1,10],next:"brue-cardiac",summary:"Pertussis in young infants: apnea, cyanosis without classic whoop. Test NP PCR if underimmunized or exposure. Admit <3 months.",skippable:!0},{id:"brue-cardiac",type:"info",module:5,title:"Cardiac Causes of BRUE",body:`**Arrhythmias Presenting as BRUE:**

| Condition | ECG Finding | Risk |
|-----------|-------------|------|
| **Long QT** | QTc >460 ms (>480 concerning) | Sudden death, torsades |
| **WPW** | Delta wave, short PR | SVT, sudden death |
| **SVT** | Narrow complex, rate >220 | Shock if prolonged |
| **Heart block** | AV dissociation | Syncope, bradycardia |

**ECG Screening:**
• Recommended for ALL higher-risk BRUE
• "May consider" for lower-risk
• Pediatric cardiology interpretation if abnormal

**QTc Calculation:**
• Bazett formula: QTc = QT / √RR
• Normal: <440 ms
• Borderline: 440-460 ms
• Prolonged: >460 ms

**If Abnormal ECG:**
• Cardiology consult
• Consider echo
• Consider Holter monitor
• Family screening for inherited conditions

**Family History Red Flags:**
• Sudden death <50 years
• Syncope with exercise
• Known channelopathy
• Defibrillator/pacemaker in family`,citation:[1,11],next:"brue-high-risk-admit",summary:"ECG for all higher-risk BRUE. Long QT (QTc >460), WPW, SVT can cause BRUE. Cardiology consult if abnormal."},{id:"brue-disposition",type:"question",module:6,title:"Disposition Decision",body:`**Discharge Criteria (Low-Risk BRUE):**
✓ Meets ALL low-risk criteria
✓ 1-4 hour observation without events
✓ Normal vital signs and exam
✓ Parent education completed (CPR, safe sleep)
✓ Close follow-up arranged (24-48 hours)
✓ Parents comfortable with discharge

**Admission Criteria:**
✓ Higher-risk BRUE (any criterion)
✓ Recurrent events during observation
✓ Abnormal testing
✓ NAT concern
✓ Unable to arrange close follow-up
✓ Significant parental anxiety

Select disposition:`,citation:[1,3],options:[{label:"Discharge — Low-Risk, Observation Complete",next:"brue-dc-instructions",description:"Ready for home with follow-up"},{label:"Admit — Higher-Risk or Ongoing Workup",next:"brue-admit-orders",description:"Needs monitoring or evaluation"},{label:"Transfer — Needs Higher Level of Care",next:"brue-transfer",description:"PICU or children's hospital"}],summary:"Low-risk + normal observation = discharge. Higher-risk or recurrent = admit. Transfer if needs subspecialty or PICU."},{id:"brue-dc-instructions",type:"result",module:6,title:"Discharge Instructions",body:`**Parent Education Checklist:**

☐ **Infant CPR** — hands-on training or video demonstration
☐ **Safe Sleep** — supine, firm mattress, no bedding
☐ **When to Return** — written instructions provided

**Return Immediately If:**
• Another similar event
• Color change (blue, gray, pale)
• Breathing difficulty
• Not feeding well
• Hard to wake up
• Fever
• Stiff or floppy

**Follow-Up:**
• PCP visit within 24-48 hours
• Document observation findings
• Provide copy of any testing (ECG)

**Reassurance:**
• Recurrence rate ~5% in low-risk
• Serious underlying condition ~1%
• "No news is good news" — most do well

**Home Apnea Monitoring:**
• NOT routinely recommended (AAP)
• Does not prevent SIDS
• Consider only in specific high-risk situations`,recommendation:"DISCHARGE with close PCP follow-up in 24-48 hours. Provide infant CPR resources (AHA/Red Cross). Written return precautions.",confidence:"definitive",citation:[1,4]},{id:"brue-admit-orders",type:"result",module:6,title:"Admission Orders — Higher-Risk BRUE",body:`**Admission Location:**
• General pediatrics (most cases)
• PICU if: recurrent apnea, respiratory failure, hemodynamic instability

**Monitoring:**
• Continuous cardiorespiratory monitor
• Pulse oximetry
• Apnea alarm
• Frequent VS checks

**Initial Orders:**
• Blood glucose (bedside)
• CBC, BMP or VBG
• 12-lead ECG
• Continuous SpO2

**Tier 2 Testing (based on suspicion):**

| Concern | Testing |
|---------|--------|
| Infection | RSV, pertussis PCR, UA, LP if indicated |
| NAT | Head CT, skeletal survey, ophthalmology, SW |
| Seizure | EEG, neurology consult |
| Cardiac | Echo, Holter, cardiology |
| Metabolic | Ammonia, lactate, acylcarnitine, urine organic acids |
| Feeding | Observed feeds, swallow study |

**Consults as Indicated:**
• Cardiology, neurology, GI, genetics
• Social work (always if NAT concern)
• Child life for family support`,recommendation:"ADMIT for continuous monitoring. Workup guided by clinical suspicion — avoid indiscriminate testing. Social work if any NAT concern.",confidence:"recommended",citation:[3,6]},{id:"brue-transfer",type:"result",module:6,title:"Transfer Considerations",body:`**Transfer to Children's Hospital/PICU if:**

• Recurrent apnea requiring intervention
• Respiratory failure
• Hemodynamic instability
• Suspected NAT requiring child abuse team
• Complex cardiac, metabolic, or neurologic workup
• Need for subspecialty expertise not available locally

**Stabilize Before Transfer:**
• Ensure airway patency
• Adequate oxygenation (SpO2 >92%)
• Glucose check and correct if low
• IV access
• Continuous monitoring during transport

**Documentation for Accepting Team:**
• Detailed event description
• Who witnessed, what they observed
• Exam findings
• Testing completed and results
• Clinical suspicion/concern`,recommendation:"TRANSFER if recurrent apnea, instability, or need for subspecialty expertise. Stabilize and provide detailed documentation.",confidence:"recommended",citation:[6]}],c=[{num:1,text:"Tieder JS, et al. Brief Resolved Unexplained Events (Formerly Apparent Life-Threatening Events) and Evaluation of Lower-Risk Infants. Pediatrics. 2016;137(5):e20160590. AAP Clinical Practice Guideline."},{num:2,text:"Brand DA, et al. Brief Resolved Unexplained Event. StatPearls. 2024. NCBI Bookshelf NBK441897."},{num:3,text:"Tieder JS, et al. A Framework for Evaluation of the Higher-Risk Infant After a Brief Resolved Unexplained Event. Pediatrics. 2019;144(2):e20184101."},{num:4,text:"Children's Hospital of Philadelphia. Brief Resolved Unexplained Event (BRUE) Clinical Pathway. 2024."},{num:5,text:"Texas Children's Hospital. BRUE Evidence-Based Outcomes Center Guideline. 2019."},{num:6,text:"Ramgopal S, et al. Brief Resolved Unexplained Events: Practical Evaluation and Management in the Emergency Department. EB Medicine. 2023."},{num:7,text:"Hopkins Medicine. Lower-Risk Brief Resolved Unexplained Event (BRUE) Clinical Pathway. 2024."},{num:8,text:"Merritt JL, et al. Diagnostic testing for evaluation of brief resolved unexplained events. Pediatr Pulmonol. 2023."},{num:9,text:"Pierce MC, et al. TEN-4 FACESp Bruising Rule for Identifying Abuse. Pediatrics. 2021."},{num:10,text:"CDC. Pertussis (Whooping Cough) Clinical Features. 2024."},{num:11,text:"Ackerman MJ, et al. HRS/EHRA Expert Consensus Statement on Genetic Testing for Channelopathies. Heart Rhythm. 2011."}],d=[{text:"BRUE = <1 year, sudden, brief (<1 min), resolved, unexplained — if cause found, not a BRUE",nodeId:"brue-start"},{text:"Low-risk: >60 days, first event, <1 min, no CPR, normal exam — minimal workup, discharge OK",nodeId:"brue-low-risk-mgmt"},{text:"Higher-risk (>90% of BRUEs): Admit, tiered workup, prioritize NAT, cardiac, infection",nodeId:"brue-high-risk-intro"},{text:"ECG for all — screen for long QT, WPW (arrhythmia can cause apnea/BRUE)",nodeId:"brue-cardiac"},{text:"NAT screening essential — bruising in non-mobile infant = red flag, use TEN-4 FACES",nodeId:"brue-nat-screen"},{text:"Pertussis test if underimmunized — young infants present with apnea, not classic whoop",nodeId:"brue-pertussis"}];export{b as BRUE_NODES,a as BRUE_MODULE_LABELS,d as BRUE_CRITICAL_ACTIONS,c as BRUE_CITATIONS};
