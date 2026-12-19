import"./shared-32s9f491.js";var a=[{text:"DSI is procedural sedation where the procedure is preoxygenation — ketamine preserves spontaneous breathing and airway reflexes",nodeId:"dsi-start"},{text:"Ketamine 1-1.5 mg/kg IV SLOW PUSH over 60 seconds. Faster push risks transient apnea",nodeId:"dsi-ketamine-dose"},{text:"Keep nasal cannula at 15 L/min throughout entire DSI including during paralysis — only remove at intubation",nodeId:"dsi-preox-technique"},{text:"15-20% of DSI patients avoid intubation entirely once sedation improves oxygenation — reassess before paralysis",nodeId:"dsi-reassess"},{text:"Abort to RSI if SpO2 remains <95% after 10 minutes of optimal preoxygenation",nodeId:"dsi-abort-criteria"},{text:"Have RSI drugs drawn and ready throughout — be prepared to convert at any moment",nodeId:"dsi-setup"}],b=[{id:"dsi-start",type:"info",module:1,title:"Delayed Sequence Intubation (DSI)",body:`[DSI Quick Reference](#/info/dsi-summary)

**Core Concept:** DSI is procedural sedation where the procedure is **preoxygenation**. [1]

Rather than simultaneously giving sedative + paralytic (RSI), DSI uses a dissociative agent that preserves spontaneous breathing and airway reflexes, allowing adequate oxygen loading BEFORE paralysis.

**Key distinction:**
- **RSI:** Trust the preoxygenation you already did
- **DSI:** Secure better preoxygenation in the patient who won't tolerate it

**The "Delirious Desaturator":**
Patients who need intubation but are too agitated, combative, or delirious to tolerate preoxygenation.

**Evidence:**
- Pre-DSI SpO2: 88.9% → Post-DSI SpO2: 98.8% [2]
- Trauma RCT: DSI 8% vs RSI 35% peri-intubation hypoxemia (p<0.001) [3]`,citation:[1,2,3],next:"dsi-indications",summary:"DSI = procedural sedation where the procedure is preoxygenation; ketamine preserves spontaneous breathing"},{id:"dsi-indications",type:"question",module:1,title:"DSI Indications",body:`**Primary Indication:** Patient needs intubation but is **intolerant of standard preoxygenation**.

**The "Delirious Desaturator" Phenotypes:** [1]

- Agitated delirium from hypoxia, hypercapnia, or medical condition
- Refusing nasal cannula, NRB, BVM, or NIV
- High-risk desaturator (SpO2 ≤93% on high-flow O2)
- Combative patient on NIV (anxiety-driven)
- Needs pre-intubation procedures they won't tolerate (e.g., NGT in GI bleed)

**Clinical Pearl:** Many patients (15-20%) actually **avoid intubation** after DSI — agitation resolves and oxygenation improves so dramatically that paralysis becomes unnecessary. [1]

Does this patient meet DSI criteria?`,citation:[1],options:[{label:"Yes — Cannot tolerate preoxygenation",description:"Agitated, combative, refusing mask/NIV, delirium",next:"dsi-contraindications"},{label:"No — Tolerating preoxygenation",description:"Standard RSI appropriate",next:"dsi-use-rsi"}],summary:"DSI for patients intolerant of preoxygenation: agitated, combative, refusing mask, delirious desaturators"},{id:"dsi-use-rsi",type:"result",module:1,title:"Standard RSI Appropriate",body:"Patient is tolerating standard preoxygenation — proceed with RSI. [1][5]",recommendation:`**Standard RSI Indicated**

Patient can tolerate preoxygenation — DSI not required. [1][5]

**Proceed with RSI:**
- Preoxygenate with NC 15 L/min + NRB or BVM with PEEP
- Target SpO2 >95% for 3 minutes
- Then induction + paralysis + intubation

Consider the [Physiologically Difficult Airway](#/tree/hop-killers) consult if:
- Hypotensive
- Hypoxemic
- Severely acidotic
- RV failure
- Elevated ICP`,citation:[1,5],summary:"Patient tolerates preoxygenation — use standard RSI, not DSI"},{id:"dsi-contraindications",type:"question",module:2,title:"DSI Contraindications",body:`[DSI Contraindications](#/info/dsi-contraindications)

**Absolute Contraindications:** [1][4]

- **Non-spontaneously breathing** — DSI depends on maintaining spontaneous ventilation
- **Absent airway reflexes** — comatose, unresponsive
- **Ketamine allergy**
- **Very high aspiration risk** — DSI is NOT apneic like RSI, aspiration risk persists longer

**Relative Contraindications:**

- Severe hypertension or tachycardia (ketamine is sympathomimetic) → consider dexmedetomidine
- Active myocardial ischemia or recent MI
- Uncontrolled hyperthyroidism

**Operator Requirement:**
DSI requires experienced airway provider. Not for novices.

Any absolute contraindications?`,citation:[1,4],options:[{label:"No contraindications",description:"Proceed with DSI",next:"dsi-setup"},{label:"Absolute contraindication present",description:"DSI not appropriate",next:"dsi-contraindicated"},{label:"Relative contraindication (HTN/tachy)",description:"Consider dexmedetomidine alternative",next:"dsi-dex-alternative"}],summary:"DSI contraindications: non-breathing, no reflexes, ketamine allergy, very high aspiration risk"},{id:"dsi-contraindicated",type:"result",module:2,title:"DSI Contraindicated",body:"DSI is not appropriate for this patient due to absolute contraindication. [1][4]",recommendation:`**DSI Contraindicated** [1][4]

**Proceed with RSI** despite known desaturation risk:

- Maximize preoxygenation as tolerated
- Have difficult airway equipment ready
- Consider apneic oxygenation (NC 15 L/min) during laryngoscopy
- Be prepared for rapid desaturation

**If patient is apneic/not breathing:**
- Immediate BVM ventilation
- Proceed directly to intubation

**If aspiration risk is primary concern:**
- RSI provides the shortest time from induction to secured airway
- Cricoid pressure if trained
- Suction at ready`,citation:[1,4],summary:"DSI contraindicated — proceed with RSI despite desaturation risk"},{id:"dsi-dex-alternative",type:"info",module:2,title:"Dexmedetomidine Alternative",body:`**For patients with severe HTN/tachycardia where ketamine is contraindicated:** [1][5]

**Dexmedetomidine:**
- Dose: **1 mcg/kg IV over 10 minutes**
- Preserves airway reflexes and respiratory drive (like ketamine)
- No sympathomimetic surge
- Less hypersalivation than ketamine

**Disadvantages:**
- Onset: 3-5 minutes (slower than ketamine)
- Less potent against severe combativeness
- May cause bradycardia/hypotension

**Best use case:**
Anxious patients with COPD/asthma in anxiety-hyperventilation spiral + BiPAP. Dexmedetomidine can slow RR and restore effective ventilation without intubation.

**If using dex:** Otherwise follow same DSI protocol — preoxygenate during sedation, reassess need for intubation.`,citation:[1,5],next:"dsi-setup",summary:"Dexmedetomidine 1 mcg/kg over 10 min — preserves airway reflexes, no sympathomimetic surge, but slower onset"},{id:"dsi-setup",type:"info",module:2,title:"DSI Setup",body:`[DSI Checklist](#/info/dsi-checklist)

**Phase 1: Setup & Positioning**

1. **Position patient:** Head-up 30+ degrees, ramp if obese
   - Auditory meatus above jugular notch

2. **Assemble full intubation equipment:**
   - Video laryngoscope + backup direct
   - ETT sizes + stylet + bougie
   - Suction x2 (ketamine causes hypersalivation)
   - BVM with PEEP valve
   - Supraglottic airway
   - Surgical airway kit

3. **Draw RSI medications:**
   - Induction agent (etomidate, propofol, or additional ketamine)
   - Paralytic (rocuronium 1.2 mg/kg or succinylcholine 1.5 mg/kg)
   - **Have ready to convert to RSI at any moment**

4. **Draw ketamine:** 1-1.5 mg/kg (dissociative dose)

5. **Monitoring:** SpO2, waveform capnography, continuous cardiac, BP`,citation:[1,6],next:"dsi-ketamine-dose",summary:"DSI setup: position head-up, full airway equipment, draw RSI drugs as backup, draw ketamine for dissociation"},{id:"dsi-ketamine-dose",type:"info",module:3,title:"Ketamine Administration",body:`[Ketamine Dosing](#/info/dsi-ketamine)

**This is DISSOCIATIVE sedation, NOT full induction.** [1]

Goal: Calm patient, spontaneous breathing, airway reflexes intact — NOT unconscious.

**IV Ketamine Dosing:**

| Parameter | Value |
|-----------|-------|
| Initial dose | **1.0-1.5 mg/kg IV** |
| Administration | **SLOW push over 60 seconds** |
| Redose | 0.5 mg/kg IV slow push; reassess after 60-90 seconds and repeat until dissociated |
| Onset | ~30 seconds |

**Why SLOW push?**
Rapid IV push risks transient apnea — which defeats DSI's purpose. Slow push allows dissociation without respiratory depression. [4]

**Target Dissociation:**
- Patient is calm, compliant with preoxygenation
- Still spontaneously breathing
- Still protecting airway (gag/cough intact)
- Nystagmus present (sign of dissociation)

**IM Ketamine (if no IV):** 4-6 mg/kg IM — onset 5-10 min, not preferred`,citation:[1,4,6],next:"dsi-ketamine-give",summary:"Ketamine 1-1.5 mg/kg IV SLOW PUSH over 60 sec. Goal is dissociation with spontaneous breathing, not unconsciousness"},{id:"dsi-ketamine-give",type:"question",module:3,title:"Administer Ketamine",body:`**Give ketamine 1-1.5 mg/kg IV slow push over 60 seconds.**

**Monitor for dissociation (30-60 seconds):**
- Patient becomes calm
- Stops fighting oxygen delivery
- Nystagmus appears
- Still breathing spontaneously
- May have subtle purposeful movements

**If not adequately dissociated:**
- Wait 60-90 seconds before redosing
- Redose: 0.5 mg/kg IV
- Repeat until dissociation achieved

**Side effects to anticipate:**
- Hypersalivation (have suction ready)
- Transient hypertension/tachycardia (expected)
- Emergence reactions (post-procedure, benzos if needed)

Is patient adequately dissociated?`,citation:[1,4],options:[{label:"Yes — Dissociated, spontaneously breathing",description:"Proceed to preoxygenation",next:"dsi-preox-technique"},{label:"No — Still combative/agitated",description:"Redose ketamine 0.5 mg/kg",next:"dsi-ketamine-redose"},{label:"Apneic — Patient stopped breathing",description:"Immediate BVM, convert to RSI",next:"dsi-apnea-response"}],summary:"Give ketamine, wait 30-60 sec for dissociation — look for calm patient with nystagmus, still breathing"},{id:"dsi-ketamine-redose",type:"info",module:3,title:"Ketamine Redose",body:`**Redose: Ketamine 0.5 mg/kg IV slow push**

Patient not yet adequately dissociated.

**Redosing Protocol:**
- Wait at least 60-90 seconds between doses
- Ketamine effect peaks at ~30 seconds IV
- Give 0.5 mg/kg increments
- Repeat until true dissociation achieved

**Signs of adequate dissociation:**
- Calm, not fighting
- Tolerating oxygen delivery
- Nystagmus present
- Spontaneous breathing continues

**Max total dose:** Generally 3-4 mg/kg total is safe for dissociation

**If still combative after 3-4 mg/kg:**
- Consider conversion to RSI
- Ketamine resistance is rare but possible`,citation:[1,4],next:"dsi-ketamine-give",summary:"Ketamine redose 0.5 mg/kg IV — wait 60-90 sec between doses, repeat until dissociation achieved"},{id:"dsi-apnea-response",type:"info",module:3,title:"Apnea Response",body:`**Apnea After Ketamine — Immediate Response:** [4]

**This is rare but reported, including after a low dose (25 mg IV) during attempted DSI.** [4] Rapid IV push and higher doses raise the risk, but slow administration does not eliminate it. Be at the bedside ready to ventilate every time.

**Immediate Actions:**

1. **Begin BVM ventilation** with 100% O2 immediately
2. **Jaw thrust / head tilt** to open airway
3. **Suction** if secretions present
4. **Prepare for rapid intubation**

**Convert to RSI:**
- Patient is already sedated with ketamine
- Give paralytic (rocuronium 1.2 mg/kg or succinylcholine 1.5 mg/kg)
- Proceed with intubation

**Prevention:**
- Always give ketamine as SLOW IV push (over 60 seconds)
- Avoid bolus dosing
- Have BVM at bedside before ketamine administration`,citation:[4],next:"dsi-proceed-rsi",summary:"Ketamine-induced apnea: immediate BVM, convert to RSI with paralytic, proceed to intubation",safetyLevel:"critical"},{id:"dsi-preox-technique",type:"info",module:4,title:"Preoxygenation During Dissociation",body:`[Preoxygenation Techniques](#/info/dsi-preox)

**The "Triple 15" Strategy (EMCrit):** [1][6]

**Layer 1: Nasal Cannula (CONTINUOUS)**
- 15 L/min O2 via nasal cannula
- Keep on throughout ENTIRE procedure including paralysis
- Only remove at moment of intubation

**Layer 2: Secondary Oxygenation (based on SpO2):**

| If SpO2 | Use |
|---------|-----|
| >95% | Non-rebreather mask 15 L/min |
| ≤95% | BVM + PEEP valve 5-15 cm H2O |
| ≤95% | OR CPAP/NIV 5-15 cm H2O |

**PEEP is critical** — prevents alveolar collapse, improves FRC.

**Preoxygenation Goals:**
- SpO2 >95% (target 98% if possible)
- Regular, spontaneous respirations (RR 12-20)
- Reduced work of breathing
- **Minimum 3 minutes** once SpO2 >95% (denitrogenation)`,citation:[1,6],next:"dsi-preox-duration",summary:"Triple 15: NC 15 L/min continuous + NRB or BVM/PEEP 15 cm H2O; maintain NC throughout entire procedure"},{id:"dsi-preox-duration",type:"question",module:4,title:"Preoxygenation Progress",body:`**Monitor during preoxygenation:** [1][6]

- SpO2 trending toward >95%
- Respiratory rate normalizing
- Work of breathing decreasing
- Patient tolerating oxygen delivery
- Capnography confirming adequate ventilation

**Duration Guidelines:**

| Scenario | Preoxygenation Time |
|----------|--------------------|
| SpO2 >95% | Continue 3 more minutes (denitrogenation) |
| SpO2 90-95% | Continue until >95%, then 3 more min |
| SpO2 <90% | Maximize oxygenation, assess at 10 min |

**10-Minute Rule:**
If SpO2 remains <95% after 10 minutes of optimal preoxygenation → consider converting to RSI.

How is preoxygenation progressing?`,citation:[1,6],options:[{label:"SpO2 >95% achieved",description:"Continue 3 min for denitrogenation, then reassess",next:"dsi-reassess"},{label:"SpO2 improving but <95%",description:"Continue preoxygenation, reassess at 10 min",next:"dsi-preox-continue"},{label:"SpO2 <95% after 10 minutes",description:"Consider aborting to RSI",next:"dsi-abort-criteria"}],summary:"Preoxygenate until SpO2 >95%, then continue 3 more min for denitrogenation; 10-min limit for decision"},{id:"dsi-preox-continue",type:"info",module:4,title:"Continue Preoxygenation",body:`**SpO2 improving but not yet >95%**

**Optimize:**
- Ensure tight mask seal
- Increase PEEP if tolerated (up to 15 cm H2O)
- Consider repositioning (more upright)
- Suction secretions if present

**Troubleshoot:**
- Is patient truly dissociated? (may need ketamine redose)
- Is there mechanical obstruction? (tongue, secretions)
- Is there underlying pathology? (pneumonia, ARDS, PE)

**Timeline:**
- Continue optimizing for up to 10 minutes total
- If SpO2 remains <95% at 10 minutes → abort to RSI
- Do NOT delay indefinitely — clinical deterioration risk

**Decision point:** Reassess at 10 minutes from ketamine administration.`,citation:[1],next:"dsi-preox-duration",summary:"Continue optimizing preoxygenation — tight seal, PEEP, positioning; 10-min limit before abort decision"},{id:"dsi-reassess",type:"question",module:5,title:"Reassess Need for Intubation",body:`**DSI Reassessment**

**CRITICAL TEACHING POINT:** [1]

**15-20% of DSI patients avoid intubation entirely** once sedation improves oxygenation.

**Before giving paralytic, ask:**

- Has respiratory status improved dramatically?
- Is work of breathing now minimal?
- Has underlying condition (asthma/COPD exacerbation) improved?
- Can patient maintain this on NIV alone?

**If intubation may no longer be needed:**
- Allow ketamine to wear off (20-30 minutes)
- Reassess mental status and work of breathing
- May avoid intubation entirely

**This is especially true for:**
- Asthma/COPD with anxiety-driven bronchospasm
- Agitation from hypoxia that resolved with oxygenation

Does patient still need intubation?`,citation:[1],options:[{label:"Yes — Still needs intubation",description:"Proceed to paralysis and intubation",next:"dsi-proceed-rsi"},{label:"Maybe not — Dramatically improved",description:"Allow sedation to wear off, reassess",next:"dsi-avoid-intubation"}],summary:"15-20% of DSI patients avoid intubation — reassess before paralysis, especially asthma/COPD with anxiety"},{id:"dsi-avoid-intubation",type:"result",module:5,title:"Intubation May Be Avoidable",body:"Patient has improved dramatically with DSI — intubation may not be needed. [1][2]",recommendation:`**Consider Avoiding Intubation** [1][2]

**Patient Status:**
- SpO2 now adequate
- Work of breathing improved
- Underlying condition (asthma/COPD) responding to treatment

**Management:**

1. **Continue supportive oxygenation:**
   - CPAP/BiPAP if tolerated
   - High-flow nasal cannula
   - Monitor closely

2. **Allow ketamine to wear off:**
   - Duration: 20-30 minutes
   - Monitor for agitation returning

3. **Treat underlying condition:**
   - Bronchodilators for asthma/COPD
   - Anxiolytics if anxiety-driven
   - Antibiotics if infection

4. **Disposition:**
   - ICU admission for close monitoring
   - May need intubation later if deteriorates

**Document:** "DSI performed for preoxygenation. Patient improved; intubation deferred. Close ICU monitoring." [1][6]`,citation:[1,2,6],summary:"Intubation avoided — continue supportive oxygenation, let ketamine wear off, treat underlying condition, ICU admission"},{id:"dsi-abort-criteria",type:"info",module:5,title:"Abort Criteria — Convert to RSI",body:`**Abort DSI and Proceed to RSI if:** [1]

- SpO2 remains <95% after **10 minutes** of optimal preoxygenation
- Patient develops unexpected apnea
- Inadequate spontaneous ventilation despite ketamine
- Equipment failure
- Clinical instability (severe hypotension, profound bradycardia)
- Decision made that intubation cannot be delayed any longer

**Conversion Procedure:**

1. RSI drugs should already be drawn and ready
2. Patient is already on high FiO2 from DSI — better preoxygenation than baseline RSI
3. Give paralytic immediately:
   - Rocuronium 1.2 mg/kg IV, OR
   - Succinylcholine 1.5 mg/kg IV
4. Maintain nasal cannula during paralysis
5. Proceed with intubation

**Key point:** Converting from DSI to RSI still leaves patient better oxygenated than if you had done RSI from the start.`,citation:[1],next:"dsi-proceed-rsi",summary:"Abort to RSI if SpO2 <95% after 10 min, apnea, instability, or cannot delay; patient is still better oxygenated than baseline RSI"},{id:"dsi-proceed-rsi",type:"info",module:5,title:"Proceed to Intubation",body:`**Post-DSI Intubation**

**DSI Phase Complete — Proceed to Paralysis and Intubation:**

**Step 1: Final checks**
- SpO2 optimized (>95% ideally)
- Equipment ready
- Backup airway plan confirmed
- Suction at hand

**Step 2: Maintain apneic oxygenation**
- **Keep nasal cannula at 15 L/min** during paralysis and laryngoscopy
- Only remove at moment of intubation

**Step 3: Administer paralytic**

| Drug | Dose | Onset |
|------|------|-------|
| Rocuronium | 1.2 mg/kg IV | 45-60 sec |
| Succinylcholine | 1.5 mg/kg IV | 30-45 sec |

**Step 4: Wait for paralysis** (45-60 seconds)

**Step 5: Laryngoscopy and intubation**
- Use video laryngoscopy
- First-pass success is goal

**Step 6: Confirm placement**
- Waveform capnography (ETCO2 35-45 mmHg)
- Bilateral breath sounds
- Chest rise`,citation:[1,6],next:"dsi-post-intubation",summary:"Proceed to intubation: keep NC during paralysis, rocuronium 1.2 mg/kg or succinylcholine 1.5 mg/kg, confirm with capnography"},{id:"dsi-post-intubation",type:"result",module:5,title:"Post-Intubation Care",body:"Intubation complete — proceed to post-intubation management. [1][6]",recommendation:`**Post-DSI Intubation Checklist:** [1][6]

**Confirm Placement:**
- Waveform capnography (ETCO2 35-45 mmHg)
- Bilateral breath sounds
- Chest X-ray ordered

**Secure ETT:**
- Note depth at teeth (typically 21-23 cm adults)
- Secure with tape or commercial holder

**Post-Intubation Sedation:** [5][7][8]
- Ketamine is wearing off — start continuous sedation
- Propofol infusion 25-50 mcg/kg/min, OR
- Fentanyl 1-2 mcg/kg/hr + midazolam 0.02-0.1 mg/kg/hr
- Consider ketamine infusion 0.1-0.5 mg/kg/hr

**Ventilator Settings:** [8]
- Lung-protective ventilation (6-8 mL/kg IBW)
- PEEP 5-10 cm H2O
- FiO2 to maintain SpO2 92-96%

**Disposition:**
- ICU admission
- Arterial line for hemodynamic monitoring
- Serial ABGs

**Documentation:**
- DSI technique used
- Ketamine dose
- Pre/post SpO2 values
- Intubation details (view, device, tube size, depth)`,citation:[1,5,6,7,8],summary:"Post-intubation: confirm with capnography, start continuous sedation (ketamine wearing off), ventilator settings, ICU"}],c=["DSI Overview","Contraindications","Ketamine Sedation","Preoxygenation","Intubation Decision"],d=[{num:1,text:"Weingart SD, et al. Delayed sequence intubation: a prospective observational study. Ann Emerg Med. 2015;65(4):349-355. https://emcrit.org/dsi/"},{num:2,text:"Weingart SD. EMCrit Episode 366: DSI for All - Delayed Sequence Intubation. EMCrit.org. 2023."},{num:3,text:"Bandyopadhyay A, et al. Peri-intubation Hypoxia After Delayed Versus Rapid Sequence Intubation in Critically Injured Patients on Arrival to Trauma Triage: A Randomized Controlled Trial. Anesth Analg. 2023;136(5):913-919. https://pubmed.ncbi.nlm.nih.gov/37058727"},{num:4,text:"Driver BE, Reardon RF. Apnea After Low-Dose Ketamine Sedation During Attempted Delayed Sequence Intubation. Ann Emerg Med. 2017;69(1):34-35. https://doi.org/10.1016/j.annemergmed.2016.07.026"},{num:5,text:"Merelman AH, Perlmutter MC, Strayer RJ. Alternatives to Rapid Sequence Intubation: Contemporary Airway Management with Ketamine. West J Emerg Med. 2019;20(3):466-471. https://westjem.com/?p=15766"},{num:6,text:"Weingart SD. EMCrit Episode 137: DSI Update - Delayed Sequence Intubation. EMCrit.org. 2019."},{num:7,text:"LITFL: Delayed Sequence Intubation. Life in the Fast Lane. https://litfl.com/delayed-sequence-intubation-dsi/"},{num:8,text:"Devlin JW, et al. Clinical Practice Guidelines for the Prevention and Management of Pain, Agitation/Sedation, Delirium, Immobility, and Sleep Disruption in Adult Patients in the ICU (PADIS). Crit Care Med. 2018;46(9):e825-e873; and ARDS Network. Ventilation with lower tidal volumes (6 mL/kg IBW) for acute lung injury and ARDS. N Engl J Med. 2000;342(18):1301-1308."}];export{b as DELAYED_SEQUENCE_INTUBATION_NODES,c as DELAYED_SEQUENCE_INTUBATION_MODULE_LABELS,a as DELAYED_SEQUENCE_INTUBATION_CRITICAL_ACTIONS,d as DELAYED_SEQUENCE_INTUBATION_CITATIONS};
