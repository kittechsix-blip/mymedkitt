import{oe as d}from"./shared-y0ya0f64.js";import"./shared-ejajptqh.js";var g=[{text:"Treat hypoxia, hypotension, tension physiology and hemorrhage first. Rib fracture workup comes after stabilization.",nodeId:"blunt-chest-trauma-start"},{text:"Flail chest with ventilatory compromise needs airway support and early surgical notification. Analgesia alone is not the plan.",nodeId:"blunt-chest-trauma-flail"},{text:"Pulmonary contusion without shock: avoid reflex large-volume fluid (expert opinion). With hemorrhagic shock, hemorrhage resuscitation still governs. The restrictive-fluid data are observational.",nodeId:"blunt-chest-trauma-contusion"},{text:"RibScore predicts pulmonary complications; it does not rule them out. Do not clear a patient on a low score.",nodeId:"blunt-chest-trauma-ribscore"},{text:"Do not discharge with hypoxia, a flail segment, uncontrolled pain, or an unresolved anticoagulation or bleeding question.",nodeId:"blunt-chest-trauma-disposition"}],f=[{id:"blunt-chest-trauma-start",type:"info",module:1,title:"Blunt Chest Trauma - Recognize and Stabilize",body:`[Blunt chest trauma steps](#/info/blunt-chest-trauma-steps) | [RibScore calculator](#/calculator/ribscore)

**Treat airway, breathing and circulation first. Rib fractures mark the injury; they are not always the main threat.**

**Cannot-miss injuries (consensus):**
- Tension physiology or ventilatory failure
- Hemothorax or hemorrhagic shock
- Pneumothorax, including occult or delayed
- Great vessel, cardiac, liver, spleen or spine injury from the same mechanism
- Pulmonary contusion that evolves after the first image

**Why the fracture pattern matters:** RibScore counts fracture number, bilateral pattern, flail segment, displacement, first rib involvement and anatomic distribution. It was derived to predict pulmonary complications in blunt trauma. [1]

**Pain control is part of the pulmonary plan.** Plan analgesia from the start, not after the chest film (consensus).`,citation:[1],next:"blunt-chest-trauma-immediate",summary:"Stabilize breathing and circulation first, then work the fracture pattern.",safetyLevel:"critical"},{id:"blunt-chest-trauma-immediate",type:"question",module:1,title:"Immediate Physiology",body:`**Ask now:** is the patient hypoxic, hypotensive, or working hard to breathe? Is there clinical tension physiology?

**If yes:** decompress, drain, resuscitate and call for help (consensus). Rib pain is not the priority. Follow the trauma protocol for decompression technique and sequence.

**Hemorrhage:** treat as hemorrhagic shock (consensus). Chest tube output and ongoing bleeding guide the surgical call.`,citation:[],options:[{label:"Hypoxic, hypotensive, or suspected tension or massive bleed",description:"Decompression, drainage and resuscitation now",next:"blunt-chest-trauma-life-threat",urgency:"critical"},{label:"Oxygenating and hemodynamically stable",description:"Continue the structured chest trauma workup",next:"blunt-chest-trauma-occult",urgency:"routine"}],summary:"Hypoxia, hypotension or suspected tension goes to life-threat management first.",safetyLevel:"critical"},{id:"blunt-chest-trauma-life-threat",type:"info",module:1,title:"Life-Threatening Chest Injury",body:`**Tension pneumothorax:** clinical diagnosis. Decompression and chest tube placement follow the [Pneumothorax consult](#/tree/pneumothorax) and [Chest tube consult](#/tree/chest-tube) and the local trauma protocol. The published studies disagree on the best needle site and catheter length, and both measured chest wall thickness rather than clinical success. Azizi 2021 found the 2nd ICS midclavicular line thinner than the 4th/5th ICS anterior axillary line in overweight and obese adults. Goh 2018 (Asian trauma patients, CT measurements) found the lateral approach thinner and longer catheters more adequate [18, 19]. Follow the trauma protocol.

**Hemothorax or ongoing hemorrhage:** drainage, blood products and surgical notification per the [Chest tube consult](#/tree/chest-tube) and the trauma protocol.

**Arrest or peri-arrest with chest trauma:** [Traumatic arrest consult](#/tree/traumatic-arrest). Bilateral decompression and arrest management: follow the arrest consult. Thoracotomy only per [Thoracotomy procedure](#/tree/thoracotomy-procedure).

**Hemothorax volume thresholds for surgery:** use the institutional trauma protocol.`,citation:[18,19],next:"blunt-chest-trauma-occult",summary:"Decompress, drain and resuscitate per protocol; rib pattern waits.",safetyLevel:"critical"},{id:"blunt-chest-trauma-occult",type:"info",module:2,title:"Occult Injury Check",body:`**Before you call it a simple rib fracture, look for (consensus):**
- Pneumothorax or hemothorax that did not show on the first film
- Bleeding in an anticoagulated patient, even with a reassuring first hemoglobin
- Pulmonary contusion that appears on repeat imaging or after fluids
- Mechanism suggesting great vessel, cardiac, liver, spleen or spine injury

**Suspected blunt cardiac injury (EAST 2012):** obtain an admission ECG and troponin I. BCI can be ruled out only when both the ECG and the troponin I are normal. New ECG changes and/or an elevated troponin I: admit for monitoring. Echocardiogram is not a screening test; reserve it for hypotension and/or arrhythmia. A sternal fracture alone does not predict BCI. [17]

**Great-vessel injury:** keep a low threshold for aortic imaging when the mechanism suggests it, per the institutional trauma protocol (consensus).

**Anticoagulated patients:** treat the bleeding risk as a separate problem. Repeat the exam and imaging before any discharge plan (consensus).

**Repeat chest imaging** when the exam changes, oxygenation falls, or the first film was limited (consensus).`,citation:[17],next:"blunt-chest-trauma-imaging",summary:"Look for pneumothorax, hemothorax, contusion and bleeding that a first film can miss."},{id:"blunt-chest-trauma-imaging",type:"info",module:2,title:"Imaging for Fracture Pattern",body:`**CT chest** provides what RibScore needs: fracture count, bilateral pattern, flail segment, displacement, first rib involvement and the anterior, lateral and posterior distribution. [1]

**A plain film may miss fractures and contusion** (consensus). Do not rule out a pattern from a single film when CT is available.

**Imaging is a map, not a plan.** The pattern sets the treatment branch; the breathing sets the urgency.`,citation:[1],next:"blunt-chest-trauma-pattern",summary:"CT gives the fracture pattern that drives the branch."},{id:"blunt-chest-trauma-pattern",type:"question",module:2,title:"Fracture Pattern",body:`**Choose the pattern that fits best (consensus). Revisit it after reassessment.**

**Flail:** a segment that moves paradoxically with breathing.

**Multiple, bilateral or displaced fractures without flail:** score with RibScore.

**Few fractures, controlled pain, normal oxygenation:** treat pain and reassess.

**Hypoxia or infiltrate not explained by the fractures:** treat as contusion until proven otherwise.`,citation:[1],options:[{label:"Flail segment or chest wall instability",description:"Flail pathway",next:"blunt-chest-trauma-flail",urgency:"critical"},{label:"Multiple, bilateral or displaced fractures, no flail",description:"Score RibScore",next:"blunt-chest-trauma-ribscore",urgency:"urgent"},{label:"Few fractures, controlled pain, normal oxygenation",description:"Analgesia pathway",next:"blunt-chest-trauma-analgesia",urgency:"routine"},{label:"Hypoxia or infiltrate not explained by fractures",description:"Pulmonary contusion pathway",next:"blunt-chest-trauma-contusion",urgency:"urgent"}],summary:"Flail, multiple fractures, few fractures, or unexplained hypoxia each take a different branch."},{id:"blunt-chest-trauma-flail",type:"info",module:3,title:"Flail Chest",body:`**Flail chest:** consecutive rib fractures in more than one place with paradoxical motion. Confirm on exam and imaging.

**ED management (consensus):**
- Oxygen and close respiratory monitoring. Watch for rising work of breathing and fatigue.
- Ventilatory failure or rising CO2 needs airway support.
- Reassess oxygenation after every ventilator change.
- Multimodal and regional analgesia to allow deep breathing.
- Early trauma or thoracic surgery notification for a stabilization decision.

**Evidence is mixed and not settled:**
- Meyer et al. randomized trial (PMID 37317861) enrolled 84 patients with severe chest wall injury: a radiographic flail segment without clinical flail, five or more consecutive rib fractures, or bicortical displacement. Surgical fixation (n=42) was compared with usual care (n=42). Hospital length of stay was longer with fixation (RR 1.48, 95% CI 1.17 to 1.88). ICU length of stay and ventilator days were similar. There was no quality-of-life benefit at 6 months. The conclusions refer to patients without clinical flail chest. [14]
- Dehghan et al., AAOS 2021 conference report, not peer-reviewed. The randomized flail-chest outcomes were presented only as conference data and are not quoted here. [15]

**Observational rib plating data** (claims cohort of 12,513 flail chest patients; after matching, 984 surgical and 3,921 nonsurgical) show higher 30-day odds of pneumonia (OR 1.67), pulmonary embolism (OR 2.00) and tracheostomy (OR 3.07) with surgery. Selection bias is large. [5]`,citation:[14,15,5],next:"blunt-chest-trauma-ventilation",summary:"Support ventilation, control pain, and get a surgical opinion early.",safetyLevel:"critical"},{id:"blunt-chest-trauma-contusion",type:"info",module:3,title:"Pulmonary Contusion",body:`**Pulmonary contusion:** alveolar injury around the fractures. Oxygenation can worsen after the first image. Reassess on a schedule, not once.

**Management (consensus):**
- Oxygen to target; early noninvasive or invasive support if failing
- Analgesia that allows an effective cough and deep breath
- Serial exam and oxygenation checks; repeat imaging if worsening

**Fluids are conditional:**
- **Hemorrhagic shock or ongoing bleeding:** hemorrhage resuscitation still governs. Follow the trauma hemorrhage protocol.
- **No shock:** avoid reflex large-volume fluid in non-shocked contusion (expert opinion). Assess by exam and oxygenation.

**The restrictive data are observational.** A single-center, retrospective, propensity-matched cohort of severe chest trauma with hemorrhagic shock (100 per group) linked a restrictive strategy with less ARDS (16% vs 34%) and higher 28-day survival (95% vs 82%, P=0.003). The authors describe the findings as hypothesis-generating. It is not a trial and does not study non-shocked contusion. No fluid target is coded here. [10]`,citation:[10],next:"blunt-chest-trauma-ventilation",summary:"Oxygenate, support, avoid reflex large-volume fluid unless shock, and reassess.",safetyLevel:"warning"},{id:"blunt-chest-trauma-ventilation",type:"info",module:3,title:"Ventilation Strategy",body:`**Principles for chest wall injury and contusion (consensus):**
- Lung-protective ventilation per the unit ventilator protocol once intubated
- Watch plateau pressure and auto-PEEP; chest wall stiffness changes the numbers
- Noninvasive support only when it is clearly helping, with a low threshold to intubate. EAST/CWIS 2023 (older adults with multiple rib fractures) conditionally recommends noninvasive positive-pressure ventilation in patients without risk of airway loss. [20]
- Shorter ventilation is the outcome that pooled surgical stabilization data report: mean difference -5.23 (95% CI -9.64 to -0.81; units not stated in the abstract). [3]

**Tidal volume, PEEP and FiO2 targets:** use the unit ventilator protocol. No numeric setting is coded here.`,citation:[3,20],next:"blunt-chest-trauma-ribscore",summary:"Use the unit ventilator protocol; no numeric settings are coded here.",safetyLevel:"warning"},{id:"blunt-chest-trauma-ribscore",type:"info",module:3,title:"RibScore",body:`[RibScore calculator](#/calculator/ribscore)

**Score from the CT fracture pattern.** Six features, one point each: six or more fractures; bilateral fractures; flail chest; three or more severely displaced fractures; first rib fracture; at least one fracture in each of the anterior, lateral and posterior areas.

**What it predicts:** pneumonia, acute respiratory failure and tracheostomy in the 385-patient cohort of blunt trauma patients with rib fractures on chest CT. Area under the curve 0.71 (pneumonia), 0.71 (respiratory failure) and 0.75 (tracheostomy). [1]

**What it does not do:**
- Not validated as a mortality predictor; the derivation report does not analyze mortality. [1]
- A high score is a signal, not a diagnosis. A low score does not rule out pulmonary complications (consensus). [1]
- No admission or ICU cutoff is coded here. Secondary-source bands have not been verified.

**Use (consensus):** document the score, the features present and pulmonary reserve. Feed the disposition decision.`,citation:[1],calculatorLinks:[{id:"ribscore",label:"RibScore"}],next:"blunt-chest-trauma-analgesia",summary:"Six-item fracture pattern score for pulmonary complications; not a rule-out."},{id:"blunt-chest-trauma-analgesia",type:"question",module:3,title:"Analgesia Route",body:`**Pain control is part of the pulmonary plan.** Adequate analgesia allows deep breathing and coughing (consensus).

**Evidence:** EAST 2016 (blunt thoracic trauma, all adults) conditionally recommends epidural analgesia and multimodal analgesia as options. The evidence is very low quality and no strong recommendation was made. [16]

**Choose the route:**
- Ultrasound-guided regional block available and you are credentialed: block as an adjunct
- Severe pain not controlled by the systemic ladder: epidural is a conditional option (see Regional Blocks)
- No block: systemic multimodal ladder

**All routes** keep acetaminophen and opioid rescue available. Check bleeding, renal function and anticoagulation before any NSAID [21].`,citation:[16,6,20,21],options:[{label:"Ultrasound-guided regional block available",description:"Serratus or erector spinae block as an adjunct",next:"blunt-chest-trauma-block",urgency:"routine"},{label:"Severe pain not controlled by the systemic ladder",description:"Epidural as a conditional option, or regional block",next:"blunt-chest-trauma-block",urgency:"urgent"},{label:"Systemic multimodal analgesia only",description:"Drug ladder with bleeding and renal review",next:"blunt-chest-trauma-multimodal",urgency:"routine"}],summary:"Regional block as an adjunct where credentialed; epidural as a conditional option for severe pain; systemic ladder otherwise."},{id:"blunt-chest-trauma-block",type:"info",module:3,title:"Regional Blocks",body:`**Serratus anterior plane block:** described in four volunteers, with MRI and 3D reconstruction of local anesthetic spread. The description is not a rib fracture study, so it does not establish benefit in rib fractures. [6]

**Erector spinae plane block:** no trial or meta-analysis evidence is cited here. Use the local protocol.

**Epidural analgesia (conditional option for severe pain):** EAST 2016 conditionally recommends epidural analgesia as an option for adults with blunt thoracic trauma. The evidence is very low quality, and the panel placed high value on patient preferences. [16] Mukherjee 2023 (older adults with multiple rib fractures) makes no recommendation for or against epidural or other locoregional analgesia in older adults. It found no effect of locoregional techniques on pneumonia, ventilator days, hospital stay or mortality. [20] **Mandatory pre-neuraxial check before any epidural.** Do not place the epidural until every item is checked and documented (consensus; ASRA fifth edition, 2025 [22]):
- **Anticoagulants:** name each agent, its last dose and the time. Placement timing and hold intervals per ASRA guideline / local anesthesia protocol.
- **Antiplatelets:** name each agent (including aspirin and P2Y12 inhibitors) and its last dose. Timing per ASRA guideline / local anesthesia protocol.
- **Platelet count and coagulation status:** obtain the platelet count, PT/INR and aPTT, and ask about any bleeding disorder. Apply the ASRA guideline / local anesthesia protocol thresholds.
- **Local infection:** check the puncture site for infection.
- **Discuss with anesthesia or acute pain service** before placement.

**Paravertebral and other plane blocks where bleeding risk applies:** use the same check. Hold intervals per ASRA guideline / local anesthesia protocol. [22]

Use only with credentialing and the local epidural protocol. Epidural dosing is not coded here.

**Paravertebral, intrapleural and intercostal infusion:** EAST 2016 rated the evidence very low quality and made no conditional recommendation for them. [16]

**Opioid-sparing effect:** not established. Do not promise opioid reduction (consensus).

**Volume, concentration and maximum dose are NOT coded here.** Local anesthetic dosing comes from the drug entry and the local protocol.

[Bupivacaine](#/drug/bupivacaine/peripheral nerve block)`,citation:[6,16,20,22],next:"blunt-chest-trauma-surgery",summary:"Regional block benefit in rib fractures is not established by the sources cited here; epidural is conditional and needs the pre-neuraxial check; opioid-sparing and dosing are not settled here."},{id:"blunt-chest-trauma-multimodal",type:"info",module:3,title:"Systemic Multimodal Ladder",body:`**Drug entries hold the doses. Verify against the entry before ordering.**

- [Acetaminophen](#/drug/acetaminophen/analgesia): base layer
- [Ketorolac](#/drug/ketorolac/acute pain) or [Ibuprofen](#/drug/ibuprofen/pain fever adult): only after bleeding, renal function and anticoagulation review. Not automatic. The ketorolac label contraindicates use with advanced renal impairment, renal-failure risk from volume depletion, and suspected or confirmed bleeding or high bleeding risk, and warns that anticoagulants raise bleeding risk [21].
- Opioid rescue: fentanyl, hydromorphone or morphine. Titrate to breathing, not comfort alone. Stacked sedatives raise hypoventilation risk (consensus). Drug entries exist for these agents, but none has an adult acute-trauma dosing row; confirm the dose from the local protocol.
- Adjunct: ketamine. Drug entry exists, but it has no adult acute-trauma dosing row; confirm from the local protocol. EAST/CWIS 2023 makes no recommendation for or against ketamine; pain-score reduction was not significant, with a trend to less opioid use. [20]

**Evidence:** EAST 2016 conditionally recommends multimodal analgesia as an option, on very low-quality evidence. [16] Opioid-sparing outcomes are not established. Opioids alone are not a plan.

**Goal:** pain relief that lets the patient take a deep breath and cough (consensus).`,citation:[16,20,21],next:"blunt-chest-trauma-surgery",summary:"Acetaminophen base, NSAID only after review, titrated opioid rescue.",safetyLevel:"warning"},{id:"blunt-chest-trauma-surgery",type:"info",module:4,title:"Surgical Stabilization Evidence",body:`**ED action for SSRF is referral and documentation. The ED does not decide fixation (consensus).**

**Flail chest / unstable chest wall:** one multicenter randomized trial (Dehghan 2022, n=207) found no significant difference in ventilator-free days overall (22.7 vs 20.6; P=.09). In patients ventilated at randomization, fixation gave 2.8 more ventilator-free days (95% CI 0.1 to 5.5); no benefit was found in non-ventilated patients. Mortality was 0% with fixation vs 6% without (P=.01). See the Flail Chest node. [15]

**Multiple rib fractures:** systematic review and meta-analysis (12 studies, n=2,440; Asian populations, mainly non-flail) found shorter mechanical ventilation (mean difference -5.23), lower 4-week pain (standardized mean difference -2.24), and lower pneumonia (RR 0.46, 95% CI 0.23 to 0.95) and atelectasis (RR 0.44, 95% CI 0.29 to 0.65) with fixation. Mortality did not differ (RR 0.94, 95% CI 0.37 to 2.41). Limits: mostly non-flail populations and mixed study designs. [3]

**Non-flail, three or more severely displaced fractures:** NONFLAIL multicenter controlled trial (n=110; 23 randomized, 87 observation by patient choice). Fixation within 72 hours vs nonoperative care: 2-week pain score 2.9 vs 4.5 (p<0.01); pleural space complications 0% vs 10.2% (p=0.02). Pneumonia and ventilator days are not reported in the abstract. [4]

**Pneumonia for non-flail fixation:** the pooled signal favors fixation, but it comes mostly from non-flail Asian cohorts with mixed designs. Do not promise a pneumonia benefit from non-flail fixation (consensus).

**Observational rib plating:** higher matched 30-day odds of pneumonia, pulmonary embolism and tracheostomy with surgery (see Flail Chest). [5]

**Referral reference:** the Chest Wall Injury Society 2025 guideline covers indications, contraindications and timing. Criteria are not coded here. [13]`,citation:[3,4,5,13,14,15],next:"blunt-chest-trauma-disposition",summary:"Flail evidence mixed; multiple-fracture pooled data favour fixation; non-flail evidence limited; refer.",safetyLevel:"warning"},{id:"blunt-chest-trauma-disposition",type:"question",module:5,title:"Disposition",body:`**Admit or observe when any of these are present (consensus):**
- Hypoxia, rising work of breathing, or ventilatory support
- Flail segment, or surgical stabilization being considered
- Pulmonary contusion, or oxygenation falling
- Bilateral or displaced fractures, or a high RibScore
- Older age, reduced pulmonary reserve or frailty
- Anticoagulation or any bleeding concern
- Pain not controlled with an oral plan
- Unreliable follow-up or home support

**Older adults:** reduced pulmonary reserve and frailty raise risk. EAST/CWIS 2023 (older adults with multiple rib fractures): incentive spirometry performance informs ICU status. Poor spirometry was associated with longer hospital stay, pulmonary complications and unplanned ICU admission. The guideline makes no recommendation for or against routine ICU admission. [20]

**Admission cutoffs are not coded here.** Use the local protocol. [1]`,citation:[1,20],options:[{label:"Any admission factor above",description:"Admit or observe",next:"blunt-chest-trauma-admit",urgency:"urgent"},{label:"Flail or displaced fractures needing a surgical opinion",description:"Surgical consult or transfer",next:"blunt-chest-trauma-transfer",urgency:"critical"},{label:"None of the above; pain controlled orally; reliable follow-up",description:"Discharge checklist",next:"blunt-chest-trauma-discharge",urgency:"routine"}],summary:"Any admission factor admits; surgical questions go to surgery; discharge needs all criteria.",safetyLevel:"critical"},{id:"blunt-chest-trauma-admit",type:"result",module:5,title:"Admit or Observe",body:`**ADMIT OR OBSERVE**

**MONITORING (consensus):**
- Serial respiratory and mental status exams
- Pulse oximetry, and gas as indicated
- Repeat imaging if the exam or oxygenation changes

**PAIN PLAN (consensus):** multimodal; regional block if available; reassess after each dose.

**ICU (consensus):** ventilatory failure or hemodynamic instability.`,recommendation:"Admit or observe in a monitored bed with serial respiratory exams, pulse oximetry, repeat imaging if worsening, and a written analgesia plan. Escalate to ICU for ventilatory failure or hemodynamic instability.",citation:[],confidence:"recommended",summary:"Monitored admission or observation with a written pain plan.",safetyLevel:"warning"},{id:"blunt-chest-trauma-transfer",type:"result",module:5,title:"Surgical Opinion Needed",body:`**SURGICAL OPINION NEEDED**

- Flail or displaced fractures with ventilatory compromise
- Non-flail stabilization question when the local service cannot give a timely opinion
- Thoracic or trauma surgery decides on fixation. The ED does not (consensus).

**DOCUMENT (consensus):** RibScore, features present, pulmonary status and analgesia given.`,recommendation:"Consult or transfer to thoracic or trauma surgery for the stabilization decision.",citation:[4],confidence:"recommended",summary:"Flail or displaced fractures go to surgery for the fixation decision.",safetyLevel:"warning"},{id:"blunt-chest-trauma-discharge",type:"result",module:5,title:"Discharge Checklist",body:`**DISCHARGE ONLY IF ALL ARE TRUE (consensus):**
- Oxygenation normal and breathing comfortable
- Pain controlled on an oral plan
- Anticoagulation and bleeding concerns resolved
- Reliable follow-up and home support

**RETURN PRECAUTIONS (consensus):**
- Shortness of breath, chest pain, or rising work of breathing
- Fever or productive cough in the following days
- Confusion, dizziness or bleeding
- Unable to take a deep breath or cough

**REASSESSMENT:** a low RibScore does not clear the patient. Pulmonary complications can still develop (consensus).`,recommendation:"Discharge only with oxygenation normal, pain controlled orally, anticoagulation and bleeding concerns resolved, and written return precautions.",citation:[],confidence:"recommended",summary:"Discharge only when every criterion is met and return precautions are given."}],k=f.length,p=["Stabilize","Injury Pattern","Treatment","Risk and Surgery","Disposition"];export{k as BCT_NODE_COUNT,f as BCT_NODES,p as BCT_MODULE_LABELS,g as BCT_CRITICAL_ACTIONS,d as BCT_CITATIONS};
