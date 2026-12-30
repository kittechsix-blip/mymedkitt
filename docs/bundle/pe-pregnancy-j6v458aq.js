import"./shared-ak41wf4b.js";var a=[{id:"pep-start",type:"info",module:1,title:"PE in Pregnancy",body:`**PE is a leading cause of maternal mortality** — responsible for ~10% of maternal deaths in developed countries.

**Pregnancy is a hypercoagulable state:**
• 5-10x increased VTE risk vs. non-pregnant
• Risk persists 6 weeks postpartum
• Highest risk in 3rd trimester and postpartum

**Challenges:**
• Symptoms overlap with normal pregnancy (dyspnea, edema, tachycardia)
• D-dimer normally elevated in pregnancy
• Concern about radiation exposure (often overstated)

**Key Concept:** Missing PE is more dangerous than diagnostic radiation. [1][2]`,citation:[1,2],calculatorLinks:[{id:"wells-pe",label:"Wells PE Score (not validated in pregnancy)"},{id:"perc-rule",label:"PERC Rule (not validated in pregnancy)"},{id:"years-algorithm",label:"Pregnancy-Adapted YEARS"},{id:"lmwh-dosing",label:"LMWH Pregnancy Dosing"}],next:"pep-presentation",summary:"PE causes 10% maternal deaths; 5-10x VTE risk in pregnancy; symptoms overlap normal pregnancy; missing PE worse than radiation",skippable:!0},{id:"pep-presentation",type:"info",module:1,title:"Clinical Presentation",body:`**Symptoms of PE in Pregnancy:**

| Symptom | Frequency | Notes |
|---------|-----------|-------|
| Dyspnea | 70-80% | Common in normal pregnancy too |
| Pleuritic chest pain | 50-70% | More specific |
| Cough | 20-40% | |
| Hemoptysis | 5-15% | Highly specific |
| Syncope | 5-10% | Suggests massive PE |
| Unilateral leg swelling | 30-50% | Suggests concurrent DVT |

**Red Flags for Massive PE:**
• Hypotension (SBP <90)
• Syncope
• Severe hypoxia
• RV dysfunction on POCUS
• Cardiac arrest [1][2][3]`,citation:[1,2,3],next:"pep-risk-assess",summary:"Dyspnea 70-80%, pleuritic pain 50-70%; red flags: hypotension, syncope, severe hypoxia, RV dysfunction",skippable:!0},{id:"pep-risk-assess",type:"question",module:2,title:"Initial Hemodynamic Assessment",body:`**First: Is the patient hemodynamically unstable?**

**Unstable (Massive PE):**
• SBP <90 mmHg or drop >40 from baseline
• Requiring vasopressors
• Signs of obstructive shock
• Cardiac arrest

**Submassive (Intermediate Risk):**
• Hemodynamically stable
• RV dysfunction on echo/CT
• Elevated troponin or BNP

**Low Risk:**
• Stable hemodynamics
• No RV dysfunction
• Normal biomarkers [1][2]`,citation:[1,2],options:[{label:"Unstable — Massive PE suspected",next:"pep-massive",urgency:"critical"},{label:"Stable — Proceed with workup",next:"pep-clinical-prob"}],summary:"Classify massive (SBP <90, shock), submassive (stable + RV dysfunction), or low-risk to guide treatment"},{id:"pep-massive",type:"info",module:2,title:"Massive PE — Unstable Patient",body:`**Immediate Actions:**

1. **Resuscitation:**
   • IV fluids (careful — RV preload-sensitive)
   • Vasopressors (norepinephrine preferred)
   • High-flow oxygen

2. **Bedside POCUS:**
   • RV dilation, D-sign, McConnell's sign
   • If positive → treat empirically

3. **Anticoagulation:**
   • [UFH](#/drug/ufh/pe) bolus 80 U/kg, then 18 U/kg/hr
   • UFH preferred over LMWH in massive PE (reversible)

4. **Consider thrombolysis or embolectomy**
   → Go to thrombolysis module [1][2][4]`,images:[{src:"images/pe-pregnancy/saddle-pe-ct.png",alt:"CT pulmonary angiogram showing saddle embolus straddling the main pulmonary artery bifurcation with bilateral filling defects",caption:"Saddle PE on CT-PA — massive embolus at pulmonary artery bifurcation. CTPA gives a similar or lower fetal dose than V/Q but a much higher maternal breast dose; RCOG prefers CTPA over V/Q when the chest X-ray is abnormal. (James Heilman, MD, CC BY-SA 3.0, via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:SaddlePE.PNG)"}],citation:[1,2,4],next:"pep-thrombolysis",summary:"UFH bolus 80 U/kg, vasopressors, bedside POCUS for RV dilation; treat empirically if POCUS positive",safetyLevel:"critical"},{id:"pep-clinical-prob",type:"info",module:2,title:"Clinical Probability Assessment",body:`**YEARS Algorithm (validated in pregnancy):**

**YEARS Criteria:**
1. Clinical signs of DVT
2. Hemoptysis
3. PE most likely diagnosis

**Interpretation:**
• 0 criteria + D-dimer <1000 → PE excluded
• 1+ criteria + D-dimer <500 → PE excluded
• Otherwise → Imaging required

**D-dimer in Pregnancy:**
• Normally rises throughout pregnancy
• Trimester-adjusted cutoffs less useful
• YEARS algorithm uses fixed thresholds
• Consider clinical probability heavily [1][3][5]`,citation:[1,3,5],next:"pep-workup",summary:"YEARS algorithm validated in pregnancy; 0 criteria + D-dimer <1000 excludes PE; fixed thresholds not trimester-adjusted"},{id:"pep-workup",type:"question",module:3,title:"Diagnostic Approach",body:`**Which imaging study?**

**CTPA (CT Pulmonary Angiography):**
• Higher sensitivity than V/Q
• Radiation to breast tissue (~3-10 mGy)
• Can visualize alternative diagnoses
• Preferred in most centers

**V/Q Scan:**
• Lower breast radiation
• Higher fetal radiation (though still minimal)
• More non-diagnostic results
• Consider if high breast cancer risk

**Radiation Perspective:**
• Fetal dose from CTPA: ~0.1 mGy
• Fetal dose from V/Q: ~0.5 mGy
• Teratogenic threshold: 50-100 mGy
• **Both are far below harmful threshold** [1][2][3]`,citation:[1,2,3],options:[{label:"CTPA — Preferred in most cases",next:"pep-ctpa"},{label:"V/Q Scan — Breast radiation concern",next:"pep-vq"},{label:"Leg ultrasound first — if DVT symptoms",next:"pep-leg-us"}],summary:"CTPA vs V/Q vs leg US; both far below teratogenic threshold (50-100 mGy); CTPA preferred for sensitivity"},{id:"pep-ctpa",type:"question",module:3,title:"CTPA Result",body:`**CTPA Interpretation:**

**Positive CTPA:**
• Filling defect in pulmonary arteries
• Begin treatment immediately

**Negative CTPA:**
• High NPV in pregnancy
• If clinical suspicion remains high, consider:
  - Repeat imaging in 24-48h
  - Leg ultrasound for DVT
  - Empiric anticoagulation

**Suboptimal/Inconclusive:**
• May need V/Q scan or repeat with better timing
• Consider empiric treatment if high suspicion [1][2]`,citation:[1,2],options:[{label:"CTPA Positive — PE confirmed",next:"pep-treatment",urgency:"urgent"},{label:"CTPA Negative — PE excluded",next:"pep-negative"},{label:"CTPA Inconclusive",next:"pep-inconclusive"}],summary:"Positive CTPA: treat immediately; negative: high NPV; inconclusive: consider V/Q or empiric treatment"},{id:"pep-vq",type:"info",module:3,title:"V/Q Scan",body:`**V/Q Scan Interpretation:**

| Result | Interpretation |
|--------|---------------|
| Normal | PE excluded |
| High probability | Treat as PE |
| Non-diagnostic | Need additional testing |

**Limitations:**
• High rate of non-diagnostic scans (up to 25-50%)
• Cannot evaluate other diagnoses
• Ventilation phase can be omitted (perfusion-only) to reduce radiation

**If non-diagnostic:** Proceed to CTPA or empiric anticoagulation based on clinical probability. [1][2]`,citation:[1,2],next:"pep-treatment",summary:"High rate of non-diagnostic V/Q scans (25-50%); if non-diagnostic proceed to CTPA or empiric anticoagulation",skippable:!0},{id:"pep-leg-us",type:"info",module:3,title:"Leg Ultrasound First",body:`**Strategy: If DVT symptoms present, start with leg US**

**Rationale:**
• If DVT found → treat as VTE (no need for chest imaging)
• Avoids radiation entirely
• Approximately 30-50% of PE patients have concurrent DVT

**If DVT found:**
• Begin anticoagulation
• Treatment is same as for PE (LMWH in pregnancy)
• May still need chest imaging if suspicious for massive PE

**If DVT negative but PE still suspected:**
• Proceed to CTPA or V/Q
• Negative leg US does not rule out PE [1][2]`,citation:[1,2],next:"pep-treatment",summary:"DVT found avoids chest radiation; 30-50% of PE patients have concurrent DVT; negative leg US does not exclude PE",skippable:!0},{id:"pep-negative",type:"result",module:3,title:"PE Excluded",body:`**Negative CTPA with low/moderate clinical probability:**

PE effectively ruled out.

**Consider alternative diagnoses:**
• Pulmonary edema
• Pneumonia
• Musculoskeletal pain
• Anxiety/panic
• Pericarditis
• Aortic dissection

**Safety-netting:**
• Return precautions
• Consider outpatient follow-up
• If symptoms persist or worsen, reassess [1][2]`,recommendation:"PE excluded. Evaluate for alternative diagnoses. Provide return precautions.",confidence:"recommended",citation:[1,2]},{id:"pep-inconclusive",type:"info",module:3,title:"Inconclusive Imaging",body:`**Options for inconclusive results:**

1. **Serial leg ultrasounds** (days 1, 3, 7)
2. **Alternative imaging** (V/Q if CTPA inconclusive, vice versa)
3. **Empiric anticoagulation** if clinical probability high
4. **Repeat CTPA** with optimized protocol

**High clinical suspicion → Treat empirically**

Better to anticoagulate a patient who may not have PE than to miss a PE in a pregnant patient. [1][2]`,citation:[1,2],next:"pep-treatment",summary:"If high clinical suspicion with inconclusive imaging, treat empirically; serial leg US or alternative imaging"},{id:"pep-treatment",type:"info",module:4,title:"Anticoagulation in Pregnancy",body:`**LMWH is the treatment of choice in pregnancy**

**Why LMWH over other options:**
• Does not cross placenta
• No fetal teratogenicity
• Predictable dosing
• Can be self-administered at home

**DOACs are CONTRAINDICATED** — cross placenta, teratogenic

**Warfarin CONTRAINDICATED for VTE treatment throughout pregnancy** (all trimesters): crosses the placenta, causing 1st-trimester embryopathy, miscarriage, fetal and neonatal bleeding, and neurodevelopmental problems

**UFH** — reserved for massive PE or peripartum period [1][2][6]`,citation:[1,2,6],next:"pep-lmwh-dosing",summary:"LMWH is treatment of choice; DOACs and warfarin contraindicated in pregnancy; UFH reserved for massive PE",safetyLevel:"critical"},{id:"pep-lmwh-dosing",type:"info",module:4,title:"LMWH Dosing",body:`**[Enoxaparin](#/drug/enoxaparin/pregnancy) Dosing:**

• **Therapeutic:** 1 mg/kg SC BID (preferred in pregnancy)
• Once-daily dosing less preferred due to pharmacokinetics

**Monitoring:**
• Anti-Xa levels (target 0.6-1.0 U/mL at 4h post-dose)
• Check monthly or with significant weight changes
• Adjust dose as pregnancy progresses (weight gain)

**Duration:**
• Throughout pregnancy
• At least 6 weeks postpartum
• Minimum 3 months total treatment

**Peripartum Management:**
• Hold LMWH 24h before planned delivery
• Regional (neuraxial) anesthesia: wait at least 24h after the last therapeutic dose [1][2][6]`,citation:[1,2,6],treatment:{firstLine:{drug:"Enoxaparin",dose:"1 mg/kg",route:"SC",frequency:"BID",duration:"Through pregnancy + 6 weeks postpartum",notes:"Monitor anti-Xa levels monthly"},alternative:{drug:"Dalteparin",dose:"100 U/kg",route:"SC",frequency:"BID",duration:"Through pregnancy + 6 weeks postpartum",notes:"Alternative LMWH option"},monitoring:"Anti-Xa levels 4h post-dose, target 0.6-1.0 U/mL"},next:"pep-severity",summary:"Enoxaparin 1 mg/kg SC BID; monitor anti-Xa monthly; hold 24h before delivery; 6 weeks postpartum minimum"},{id:"pep-severity",type:"question",module:4,title:"PE Severity Assessment",body:`**Risk Stratification for Treatment Decisions:**

**Submassive PE indicators:**
• RV dilation on CTPA or echo
• Elevated troponin
• Elevated BNP/NT-proBNP
• Tachycardia, hypoxia

**Does patient have submassive or massive PE?**

This determines whether thrombolysis should be considered. [1][2][4]`,citation:[1,2,4],options:[{label:"Low-risk PE — anticoagulation only",next:"pep-low-risk"},{label:"Submassive PE — monitor closely",next:"pep-submassive",urgency:"urgent"},{label:"Massive PE — consider thrombolysis",next:"pep-thrombolysis",urgency:"critical"}],summary:"RV dilation, elevated troponin/BNP indicate submassive; determines whether thrombolysis should be considered"},{id:"pep-low-risk",type:"info",module:4,title:"Low-Risk PE Management",body:`**Low-risk PE in pregnancy:**

• Hemodynamically stable
• No RV dysfunction
• Normal biomarkers

**Management:**
• Therapeutic LMWH
• Can often be managed outpatient after initial stabilization
• Close obstetric follow-up
• Monitor for bleeding complications

**Outpatient criteria:**
• Reliable patient
• Able to self-administer injections
• No other high-risk features
• Close follow-up arranged [1][2]`,citation:[1,2],next:"pep-disposition",summary:"Therapeutic LMWH; may manage outpatient if reliable patient can self-administer injections with close follow-up"},{id:"pep-submassive",type:"info",module:4,title:"Submassive PE Management",body:`**Submassive PE in pregnancy requires ICU monitoring:**

**Management:**
• Therapeutic anticoagulation (UFH or LMWH)
• Continuous cardiac monitoring
• Serial echocardiography
• Watch for deterioration

**Thrombolysis considerations:**
• NOT routine for submassive PE in pregnancy
• Consider if clinical deterioration
• Consider catheter-directed therapy as alternative

**Consult:**
• Pulmonology
• Cardiology
• MFM (Maternal-Fetal Medicine) [1][2][4]`,citation:[1,2,4],next:"pep-disposition",summary:"ICU monitoring; thrombolysis NOT routine for submassive; catheter-directed therapy as alternative if deteriorating"},{id:"pep-thrombolysis",type:"info",module:5,title:"Thrombolysis in Pregnancy",body:`**Thrombolysis is NOT contraindicated in pregnancy** when indicated for massive PE.

**Indications:**
• Massive PE with hemodynamic instability
• Cardiac arrest from PE
• Impending cardiovascular collapse

**Risks:**
• Maternal hemorrhage (especially if near delivery)
• Placental abruption
• Fetal loss

**Risk-Benefit:**
• Maternal death from untreated massive PE: 25-65%
• Maternal mortality justifies thrombolysis risk
• Fetal survival depends on maternal survival

**tPA does NOT cross placenta** [1][2][4]`,citation:[1,2,4],next:"pep-tpa-dosing",summary:"Thrombolysis NOT contraindicated in pregnancy for massive PE; maternal death 25-65% if untreated; tPA does not cross placenta",safetyLevel:"critical"},{id:"pep-tpa-dosing",type:"info",module:5,title:"tPA Dosing for Massive PE",body:`**[Alteplase (tPA)](#/drug/alteplase/pe):**

**Standard Dose:**
• 100 mg IV over 2 hours
• Or 50 mg bolus if cardiac arrest

**Half-Dose Protocol (alternative):**
• 50 mg IV over 2 hours
• May reduce bleeding risk
• Efficacy data limited

**Post-tPA:**
• Restart UFH infusion WITHOUT a loading bolus near the end of or immediately after the alteplase infusion, once aPTT (or thrombin time) is twice normal or less; no fixed hold
• Monitor for bleeding
• Serial fibrinogen levels

**Alternative: Catheter-Directed Therapy**
• Lower systemic dose
• May be preferred if available [1][2][4]`,citation:[1,2,4],treatment:{firstLine:{drug:"Alteplase (tPA)",dose:"100 mg",route:"IV",frequency:"Over 2 hours",duration:"Single dose",notes:"For massive PE with hemodynamic instability"},monitoring:"Close hemodynamic monitoring, watch for bleeding complications"},next:"pep-disposition",summary:"Alteplase 100 mg IV over 2h or 50 mg bolus in arrest; hold anticoagulation 2-4h post-tPA then restart UFH",safetyLevel:"critical"},{id:"pep-disposition",type:"question",module:6,title:"Disposition",body:`**Disposition depends on PE severity and patient stability:**

| Severity | Disposition |
|----------|-------------|
| Low-risk | May discharge with LMWH, close follow-up |
| Submassive | ICU admission |
| Massive | ICU, consider thrombolysis/embolectomy |

**Before discharge (if appropriate):**
• LMWH teaching and supplies
• OB follow-up within 1 week
• Hematology referral
• Return precautions

**Peripartum anticoagulation plan:**
• Continue therapeutic LMWH until delivery
• Switch LMWH → UFH around 36 weeks (or earlier if delivery anticipated): UFH has a shorter half-life and is reversible, allowing neuraxial anesthesia
• Hold anticoagulation per OB/anesthesia for planned delivery

**Postpartum anticoagulation:**
• Continue for a minimum of 6 weeks postpartum (total ≥3 months from diagnosis)
• Warfarin is acceptable postpartum (does not enter breast milk in clinically significant amounts) — bridge from LMWH/UFH to therapeutic INR
• Coordinate duration with hematology/OB [2][6]`,citation:[2,6],options:[{label:"ICU admission — submassive/massive PE",next:"pep-icu",urgency:"urgent"},{label:"Admit to OB/telemetry — low-risk PE",next:"pep-admit"},{label:"Discharge with outpatient management",next:"pep-discharge"}],summary:"Disposition by severity: low-risk may discharge with LMWH; submassive/massive require ICU. Peripartum: LMWH→UFH ~36wk for neuraxial. Postpartum: ≥6wk, warfarin OK"},{id:"pep-icu",type:"result",module:6,title:"ICU Admission",body:`**ICU Admission for Submassive/Massive PE:**

• Continuous cardiac monitoring
• Arterial line if on pressors
• Serial echocardiography
• Serial troponin/BNP
• OB at bedside for fetal monitoring

**Consultations:**
• Pulmonology
• Cardiology
• MFM
• Interventional radiology (for catheter-directed therapy)
• CT surgery (for embolectomy backup)

**Delivery planning:**
• If near term, may need urgent delivery
• Coordinate with MFM and anesthesia [1][2]`,recommendation:"ICU admission required. Multidisciplinary team involvement. OB at bedside for fetal monitoring.",confidence:"definitive",citation:[1,2]},{id:"pep-admit",type:"result",module:6,title:"Admit to OB/Telemetry",body:`**Low-Risk PE Hospital Admission:**

• Telemetry monitoring
• Initiate therapeutic LMWH
• LMWH teaching
• OB monitoring of fetus
• Transition to outpatient when stable

**Before discharge:**
• Confirm ability to self-inject
• Arrange LMWH supply
• Follow-up appointments
• Return precautions [1][2]`,recommendation:"Admit to OB floor with telemetry. Initiate LMWH, arrange outpatient follow-up.",confidence:"recommended",citation:[1,2]},{id:"pep-discharge",type:"result",module:6,title:"Outpatient Management",body:`**Select patients with low-risk PE may be discharged:**

**Requirements:**
• Hemodynamically stable
• No RV dysfunction
• Reliable patient
• Support system at home
• Ability to self-inject LMWH
• Close follow-up arranged

**Discharge Instructions:**
• LMWH injection technique
• Signs of bleeding to watch for
• Signs of PE progression
• OB follow-up within 1 week
• Hematology follow-up

**Prescriptions:**
• LMWH supply (consider 2-week supply)
• Sharps container [1][2]`,recommendation:"Low-risk PE may be managed outpatient with therapeutic LMWH and close follow-up.",confidence:"consider",citation:[1,2]}],b=["Recognition","Risk Stratification","Diagnosis","Treatment","Thrombolysis","Disposition"],c=[{text:"Missing PE is more dangerous than diagnostic radiation (fetal radiation risk overstated)",nodeId:"pep-start"},{text:"D-dimer normally rises in pregnancy - pregnancy-adapted YEARS uses fixed thresholds (<1000 or <500 by criteria count), NOT trimester-adjusted cutoffs",nodeId:"pep-clinical-prob"},{text:"CTA chest preferred in most centers (fetal dose similar or lower than V/Q, shows alternative diagnoses) but maternal breast dose is HIGHER than V/Q; discuss V/Q if chest X-ray is normal and breast dose is a concern",nodeId:"pep-workup"},{text:"Pregnancy-adapted YEARS: image if 0 criteria + D-dimer ≥1000, OR ≥1 criterion + D-dimer ≥500",nodeId:"pep-clinical-prob"},{text:"Anticoagulation: LMWH preferred (enoxaparin 1 mg/kg SC q12h). Avoid warfarin (teratogenic).",nodeId:"pep-lmwh-dosing"},{text:"Thrombolysis indications: massive PE with hemodynamic instability (alteplase 100 mg IV over 2h)",nodeId:"pep-tpa-dosing"},{text:"Pregnancy is 5-10x increased VTE risk (highest risk in 3rd trimester and postpartum)",nodeId:"pep-start"},{text:"Continue LMWH until delivery, switch to UFH at 36 weeks (shorter half-life for neuraxial anesthesia)",nodeId:"pep-disposition"},{text:"Postpartum anticoagulation for 6 weeks minimum (can use warfarin postpartum)",nodeId:"pep-disposition"},{text:"Fetal radiation exposure: CTA chest ~0.01-0.66 mGy (safe, <50 mGy threshold)",nodeId:"pep-workup"}],d=[{num:1,text:"EB Medicine - Pulmonary Embolism in Pregnancy. Emergency Medicine Practice. 2023."},{num:2,text:"ACOG Practice Bulletin No. 196: Thromboembolism in Pregnancy. Obstet Gynecol. 2018;132(1):e1-e17."},{num:3,text:"van der Pol LM et al. Pregnancy-Adapted YEARS Algorithm for Diagnosis of PE. N Engl J Med. 2019;380(12):1139-1149."},{num:4,text:"EMCrit - Massive PE Management. Farkas J. https://emcrit.org/ibcc/pe/"},{num:5,text:"Righini M et al. Diagnosis of Pulmonary Embolism During Pregnancy. Ann Intern Med. 2018;169(11):766-773."},{num:6,text:"UpToDate - Deep vein thrombosis and pulmonary embolism in pregnancy: Treatment. 2024."}];export{a as PE_PREGNANCY_NODES,b as PE_PREGNANCY_MODULE_LABELS,c as PE_PREGNANCY_CRITICAL_ACTIONS,d as PE_PREGNANCY_CITATIONS};
