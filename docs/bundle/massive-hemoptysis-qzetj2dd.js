import"./shared-5v15kf1h.js";var a=[{id:"hemo-start",type:"info",module:1,title:"Massive Hemoptysis",body:`**Life-threatening hemoptysis** = any volume causing:
• Airway obstruction
• Respiratory failure
• Hemodynamic instability

**Volume thresholds (no consensus):**
• Classic: ≥600 mL/24h
• Alternative: ≥200 mL/single episode OR ≥100 mL/hr
• Best mortality predictor: ≥300 mL expectorated [1]

**Key insight:** Adult tracheobronchial space is only 150-200 mL — even "small" volumes can cause asphyxiation. **Death is from hypoxemia (drowning), not exsanguination.**

**ABCDE Cognitive Aid**`,citation:[1,2,4],calculatorLinks:[{id:"txa-hemoptysis",label:"TXA Dosing Calculator"},{id:"massive-hemoptysis",label:"Coagulopathy Reversal",kind:"tree",node:"hemo-coag-reversal"}],summary:"Life-threatening hemoptysis: death is from drowning, not exsanguination — adult airway holds only 150-200 mL",next:"hemo-etiology"},{id:"hemo-etiology",type:"info",module:1,title:"Etiology",body:`**US/Developed Countries:**
| Cause | Frequency |
|-------|----------|
| Bronchiectasis | 20-30% |
| Bronchogenic CA | 20-25% |
| Chronic bronchitis | 15-20% |
| Pneumonia | 10-15% |
| Mycetoma/aspergilloma | 5-10% |

**Worldwide:** TB is most common (7-85% by region) [1][2]

**Other causes:**
• Vascular: PE, pulmonary AVM, Rasmussen aneurysm (TB)
• Iatrogenic: Post-biopsy, PA catheter perforation
• Autoimmune: Goodpasture, GPA (Wegener), DAH
• Cardiac: Mitral stenosis

**Source:** ~90% from bronchial arteries (systemic pressure), 5% pulmonary, 5% collaterals [1]`,citation:[1,2],next:"hemo-initial",summary:"Bronchiectasis/lung CA most common in US, TB worldwide — 90% from bronchial arteries at systemic pressure",skippable:!0},{id:"hemo-initial",type:"question",module:1,title:"Initial Assessment",body:`**Simultaneous actions:**
1. Supplemental O₂ (target SpO₂ >92%)
2. Large-bore IV x2
3. Type & crossmatch
4. STAT labs: CBC, BMP, coags (INR, PTT, fibrinogen), ABG
5. Review medications (anticoagulants, antiplatelets)

**STAT portable CXR** — may lateralize bleeding (~50% sensitivity)

What is the patient's hemodynamic and respiratory status?`,citation:[1,5],options:[{label:"Stable — clearing blood effectively",next:"hemo-stable-workup"},{label:"Unstable — respiratory failure / hypotension",next:"hemo-positioning",urgency:"critical"},{label:"Arrest / peri-arrest",next:"hemo-arrest",urgency:"critical"}],summary:"O2, large-bore IVx2, T&C, STAT CXR to lateralize — route by stability: stable workup, unstable airway, or arrest"},{id:"hemo-stable-workup",type:"info",module:1,title:"Stable Patient Workup",body:`**CT Chest with IV Contrast** (bronchial artery protocol preferred)
• CT first: comparable to bronchoscopy for locating the bleeding site (70% vs 73%) and far better at identifying the cause (77% vs 8%) [2]
• Identifies source, etiology, bronchial artery anatomy for IR

**While awaiting CT:**
• Continuous SpO₂ monitoring
• Have airway equipment ready
• Position patient if side known
• Start [TXA](#/drug/tranexamic-acid/hemoptysis) empirically

**Low threshold to escalate** — edema/clot can compromise airway rapidly [1][2]`,citation:[1,2],next:"hemo-medical-start",summary:"CTA bronchial artery protocol before bronchoscopy (75% vs 50% yield) — start TXA empirically, low threshold to escalate"},{id:"hemo-positioning",type:"info",module:2,title:"Positioning — Bleeding Side DOWN",body:`**Lateral decubitus with bleeding lung DOWN**
• Uses gravity to prevent spillage into unaffected lung
• Apply as soon as bleeding is lateralized
• Prioritize lung protection over V/Q matching [1]

**If side unknown:** Patient upright or semi-recumbent to minimize aspiration.

**Up to 35% plasma volume** can extravasate during severe hemoptysis — lay flat only after hemorrhage control or intubation.`,citation:[1,2],next:"hemo-airway-decision",summary:"Bleeding side DOWN — uses gravity to protect good lung; up to 35% plasma volume can extravasate"},{id:"hemo-airway-decision",type:"question",module:2,title:"Airway Decision",body:`**Indications for intubation:**
• Ineffective cough with blood accumulation
• Worsening hypoxemia (SpO₂ <90% despite O₂)
• Altered mental status
• Hemodynamic instability
• Procedural airway control needed [1]

Does the patient need intubation?`,citation:[1],options:[{label:"No — adequate airway protection",next:"hemo-medical-start"},{label:"Yes — proceed with intubation",next:"hemo-ett-selection",urgency:"critical"}],summary:"Intubation for ineffective cough, SpO2 <90%, AMS, hemodynamic instability, or procedural airway control"},{id:"hemo-ett-selection",type:"info",module:2,title:"ETT Selection & Intubation",body:`**Use LARGE ETT:**
| Patient | Minimum ETT |
|---------|-------------|
| Average/tall men | 9.0 mm |
| Average women | 8.0-8.5 mm |
| General rule | ≥8.5 mm ID |

**Rationale:** Facilitates bronchoscopy, endobronchial blocker placement, and suctioning [1][2]

**Why NOT double-lumen ETT:**
• Difficult emergent placement
• Narrow lumens clog with blood
• Cannot pass therapeutic bronchoscope
• Only 7% of physicians advocate for initial DLT [2]`,citation:[1,2],next:"hemo-lung-isolation",summary:"Use LARGE ETT ≥8.5mm — facilitates bronchoscopy/blocker/suctioning; avoid double-lumen (clogs, narrow, difficult)"},{id:"hemo-lung-isolation",type:"info",module:2,title:"Single-Lung Isolation",body:`**Option 1: Mainstem Intubation**
• Advance ETT into unaffected bronchus
• Use bougie with 1/4 turn technique
• Right mainstem easier to cannulate

**Option 2: Endobronchial Blocker** (preferred)
• Options: Arndt, Cohen, EZ-Blocker, Fuji Uniblocker
• Can isolate lobar/segmental bronchus (vs whole lung)
• Temporizing measure for 48-72 hours [1]

**Confirmation:** Fiberoptic bronchoscopy through ETT to verify position [2]`,citation:[1,2],next:"hemo-medical-start",summary:"Mainstem intubation or endobronchial blocker to isolate bleeding lung — confirm position with fiberoptic bronchoscopy"},{id:"hemo-arrest",type:"info",module:2,title:"Arrest / Peri-Arrest Management",body:`**Immediate actions:**
1. Intubate with large ETT (≥8.5 mm)
2. If side known: advance ETT into contralateral mainstem bronchus
3. Suction aggressively
4. Standard ACLS resuscitation

**Consider:**
• Emergent rigid bronchoscopy if available
• VA-ECMO if refractory arrest from reversible cause
• Emergent thoracotomy (massive trauma with hemothorax source)

**Treat the underlying cause** — this is a potentially reversible etiology [1]`,citation:[1],next:"hemo-medical-start",summary:"Arrest: intubate with large ETT → advance into contralateral mainstem if side known → aggressive suction → ACLS",safetyLevel:"critical"},{id:"hemo-medical-start",type:"info",module:3,title:'Medical Management — "Cause a Clot"',body:`**Hemostatic therapies:**
1. [Tranexamic Acid (TXA)](#/drug/tranexamic-acid/hemoptysis) — first-line
2. Cold saline lavage
3. Topical vasoconstrictors (bronchoscopic)
4. Coagulopathy reversal

**Mnemonic: The 5 C's**
• **C**ompression (wedge, balloon)
• **C**old (ice saline lavage)
• **C**oagulants (TXA, thrombin)
• **C**austeries (APC, electrocautery)
• **C**onstriction (vasoconstrictors)`,citation:[1,2],next:"hemo-txa",summary:"The 5 Cs: Compression, Cold, Coagulants (TXA), Causteries, Constriction (vasoconstrictors)"},{id:"hemo-txa",type:"info",module:3,title:"Tranexamic Acid (TXA)",body:`**Nebulized TXA (preferred):**
| Regimen | Dose |
|---------|------|
| Loading | 1000 mg nebulized x1 |
| Maintenance | 500 mg nebulized q8h |
| Alternative | 250-500 mg q6-12h |

**IV TXA (if neb impairs expectoration):**
• 500 mg IV TID
• Or standard trauma: 1g bolus → 1g over 8h

**Bronchoscopic instillation:**
• 500 mg diluted in 15 mL NS

**Evidence:** RCT showed 96% bleeding resolution within 5 days (TXA) vs 50% (placebo) — note: massive hemoptysis patients excluded [1][3]`,citation:[1,3],next:"hemo-lavage",treatment:{firstLine:{drug:"Tranexamic Acid",dose:"1000 mg nebulized, then 500 mg q8h",route:"Nebulized",frequency:"Q8 hours",duration:"Until bleeding controlled",notes:"Alternative: 500 mg IV TID if nebulizer impairs expectoration"},monitoring:"Bleeding volume, respiratory status, clot formation"},summary:"Nebulized TXA 1000mg load → 500mg q8h preferred; IV 500mg TID alternative; 96% resolution within 5 days in RCT"},{id:"hemo-lavage",type:"info",module:3,title:"Cold Saline Lavage",body:`**Technique (bronchoscopic):**
• 50 mL aliquots of saline at 4°C
• Average total: ~500 mL until bleeding stops
• Mechanism: vasoconstriction

**Adverse effect:** Transient sinus bradycardia [2]

**Topical Vasoconstrictors:**
| Agent | Dose |
|-------|------|
| [Epinephrine](#/drug/epinephrine/hemoptysis) | 2 mL of 1:10,000 (0.1 mg/mL) |
| [Phenylephrine](#/drug/phenylephrine/hemoptysis) | 5 mL of 80-100 mcg/mL |

**Caution with epinephrine:** Risk of fatal arrhythmia reported [2]`,citation:[2],next:"hemo-coag-reversal",summary:"Cold saline 50mL aliquots at 4°C via bronchoscope — topical epi 1:10,000 for vasoconstriction (arrhythmia risk)",safetyLevel:"warning"},{id:"hemo-coag-reversal",type:"question",module:3,title:"Coagulopathy Assessment",body:`**Check for anticoagulant/antiplatelet use:**

Is the patient on anticoagulation or antiplatelet therapy?`,options:[{label:"Warfarin",next:"hemo-warfarin-reversal",urgency:"urgent"},{label:"DOAC (dabigatran, rivaroxaban, apixaban, edoxaban)",next:"hemo-doac-reversal",urgency:"urgent"},{label:"Heparin / LMWH",next:"hemo-heparin-reversal",urgency:"urgent"},{label:"Not anticoagulated / unknown",next:"hemo-bronchoscopy"}],summary:"Check for anticoagulant/antiplatelet use — route to agent-specific reversal or proceed to bronchoscopy"},{id:"hemo-warfarin-reversal",type:"result",module:3,title:"Warfarin Reversal",body:`| Agent | Dose | Onset |
|-------|------|-------|
| [Vitamin K](#/drug/vitamin-k/hemoptysis) | 10 mg IV over 30 min | 6-12 hours |
| [4-Factor PCC](#/drug/pcc-4factor/warfarin) | Fixed 1000 IU (PROPER-3) or INR-tiered 25-50 units/kg | Minutes |
| FFP (if PCC unavailable) | 15 mL/kg | After thaw |

**CRITICAL:** Give Vitamin K WITH PCC/FFP. PCC/FFP effect lasts ~8 hours; Vitamin K takes 6-12 hours to work [1]`,recommendation:"Reverse warfarin with 4F-PCC + Vitamin K. PCC provides immediate reversal; Vitamin K sustains it.",confidence:"recommended",citation:[1,8],treatment:{firstLine:{drug:"4-Factor PCC (Kcentra)",dose:"Fixed dose 1000 IU (PROPER-3) or per institutional protocol; institutional weight-based protocol (INR-tiered): 25-50 units/kg IV",route:"IV",frequency:"Once",duration:"Single dose",notes:"INR-tiered weight-based: INR 2-4: 25 u/kg; INR 4-6: 35 u/kg; INR >6: 50 u/kg. PROPER-3 excluded intracranial bleeding."},alternative:{drug:"Vitamin K (phytonadione)",dose:"10 mg IV over 30 minutes",route:"IV",frequency:"Once",duration:"Single dose",notes:"MUST give with PCC. Takes 6-12 hours for effect."},monitoring:"Repeat INR 30 min post-PCC and q6h"}},{id:"hemo-doac-reversal",type:"result",module:3,title:"DOAC Reversal",body:`**Direct thrombin inhibitor (Dabigatran):**
• [Idarucizumab](#/drug/idarucizumab/hemoptysis) (Praxbind) 5g IV

**Factor Xa inhibitors (rivaroxaban, apixaban, edoxaban):**
• [4-Factor PCC](#/drug/pcc-4factor/hemoptysis) (first-line in the US): 4F-PCC (off-label for DOACs): 25-50 units/kg IV bolus; use the higher end for life-threatening or intracranial bleeding (50 units/kg), maximum and repeat dosing per institutional protocol. [1,7]
• Andexanet alfa is no longer marketed in the US (where available outside the US only)`,recommendation:"Reverse dabigatran with idarucizumab. For Xa inhibitors, use 4F-PCC (andexanet alfa is no longer marketed in the US).",confidence:"recommended",citation:[1,7],treatment:{firstLine:{drug:"Idarucizumab (dabigatran)",dose:"5g IV (two 2.5g vials)",route:"IV",frequency:"Once",duration:"Single dose",notes:"Specific for dabigatran only"},alternative:{drug:"4-Factor PCC (Xa inhibitors)",dose:"4F-PCC (off-label for DOACs): 25-50 units/kg IV bolus; use the higher end for life-threatening or intracranial bleeding (50 units/kg), maximum and repeat dosing per institutional protocol.",route:"IV",frequency:"Once",duration:"Single dose",notes:"For rivaroxaban, apixaban, edoxaban (off-label for DOACs; andexanet alfa no longer marketed in the US)"},monitoring:"Clinical bleeding assessment. Standard coags do not reflect DOAC reversal."}},{id:"hemo-heparin-reversal",type:"result",module:3,title:"Heparin Reversal",body:`**Unfractionated Heparin:**
• [Protamine](#/drug/protamine/hemoptysis) 1 mg per 100 units heparin (max 50 mg)
• Dose based on heparin given in last 2-3 hours

**LMWH (enoxaparin):**
• Protamine reverses ~60% of effect
• 1 mg protamine per 1 mg enoxaparin (if within 8 hours)

**Note:** Protamine can cause hypotension, bradycardia, anaphylaxis [1]`,recommendation:"Reverse UFH with protamine. LMWH only partially reversed.",confidence:"recommended",citation:[1],treatment:{firstLine:{drug:"Protamine",dose:"1 mg per 100 units UFH (max 50 mg)",route:"IV over 10 min",frequency:"Once",duration:"Single dose",notes:"Based on heparin given in last 2-3 hours. Watch for anaphylaxis."},monitoring:"aPTT, vital signs, watch for hypotension/bradycardia"}},{id:"hemo-bronchoscopy",type:"question",module:4,title:"Bronchoscopy",body:`**Flexible bronchoscopy:**
• Localizes bleeding (93% success)
• Can perform at bedside/ICU
• Limited suction capacity, blood obscures view

**Rigid bronchoscopy:**
• Superior suction and visualization
• Therapeutic: packing, APC, laser
• Requires OR + general anesthesia

**Recommendation:** Flexible first for localization; rigid if therapeutic intervention needed or massive bleeding [1][2]`,citation:[1,2],options:[{label:"Bleeding localized → proceed to BAE",next:"hemo-bae",urgency:"urgent"},{label:"Cannot localize → CT chest then BAE",next:"hemo-bae"},{label:"Bleeding controlled with bronchoscopy",next:"hemo-icu-admit"}],summary:"Flexible bronchoscopy first for localization (93% success), rigid if therapeutic intervention needed for massive bleeding"},{id:"hemo-bae",type:"info",module:4,title:"Bronchial Artery Embolization (BAE)",body:`**First-line definitive therapy for most patients** [1][2]

**Success rates:**
• Technical success: 92-97%
• Clinical success: 70-93%
• Recurrence: 10-58% (varies by etiology)
• Major complication rate: 0.1%

**Embolization materials:**
• PVA particles (355-500 µm) — CIRSE recommended
• N-butyl cyanoacrylate (NBCA) — lowest recurrence
• Coils, Gelfoam

**High recurrence risk:**
• Aspergilloma/mycetoma (highest)
• Tuberculosis
• Bronchiectasis
• Non-bronchial collateral supply [2]`,citation:[1,2,6],next:"hemo-surgery-consider",summary:"BAE first-line definitive therapy — 92-97% technical success; recurrence 10-58% (highest with aspergilloma/TB)"},{id:"hemo-surgery-consider",type:"question",module:4,title:"Surgery Considerations",body:`**Surgical indications:**
1. BAE technical failure
2. Recurrent hemoptysis despite multiple BAEs
3. Life-threatening bleeding precluding safe BAE
4. Localized, resectable lesion with adequate pulmonary reserve

**Procedures:** Lobectomy (preferred) > bi-lobectomy > pneumonectomy

**Mortality:**
• Emergency surgery: 10-40%
• Pneumonectomy: 2x mortality vs lobectomy [1][2]`,citation:[1,2],options:[{label:"BAE successful — no surgery",next:"hemo-icu-admit"},{label:"BAE failed or recurrent — surgery indicated",next:"hemo-surgery",urgency:"critical"}],summary:"Surgery if BAE fails or recurrent — lobectomy preferred over pneumonectomy (2x mortality); emergency surgery 10-40% mortality"},{id:"hemo-surgery",type:"result",module:4,title:"Surgical Intervention",body:`**Best surgical candidates:**
• Previously healthy patients
• Localized disease (aspergilloma, broncholith, abscess)
• Adequate FEV1 for resection

**Poor surgical candidates:**
• Diffuse lung disease (COPD, bronchiectasis)
• Advanced malignancy
• Bilateral disease

**Consult CT Surgery EARLY** — even if BAE planned, surgery may be needed as backup [1]`,recommendation:"CT surgery consult for surgical evaluation. Lobectomy preferred over pneumonectomy.",confidence:"recommended",citation:[1,2]},{id:"hemo-extras",type:"info",module:5,title:"Additional Therapies",body:`**Vasopressin analogues (case reports only):**
• [Terlipressin](#/drug/terlipressin/acute variceal hemorrhage) (Glypressin) — IV or endobronchial
• Endobronchial has similar efficacy with 251x lower plasma concentration
• [Desmopressin](#/drug/desmopressin/hemoptysis) — used in CF, leptospirosis

**Bronchoscopic hemostatic agents:**
• Oxidized regenerated cellulose (Surgicel)
• Thrombin/fibrin glue
• Argon plasma coagulation (APC)
• Electrocautery, laser [2]`,citation:[2],next:"hemo-icu-admit",summary:"Vasopressin analogues (case reports only), bronchoscopic hemostatic agents: Surgicel, fibrin glue, APC, electrocautery"},{id:"hemo-icu-admit",type:"result",module:6,title:"ICU Admission",body:`**All massive/life-threatening hemoptysis requires ICU.**

**ICU indications:**
• Any massive hemoptysis
• Ongoing bleeding despite initial treatment
• Respiratory failure or intubation
• Hemodynamic instability
• Post-BAE or bronchoscopy monitoring
• Active coagulopathy reversal [1]

**Consults:**
• Interventional Radiology (BAE)
• Interventional Pulmonology
• CT Surgery (backup for BAE failure)`,recommendation:"ICU admission for all massive hemoptysis. Continue monitoring, consult IR/IP/CT surgery.",confidence:"definitive",citation:[1,2]},{id:"hemo-transfer",type:"result",module:6,title:"Transfer Considerations",body:`**Transfer if your facility lacks:**
• Interventional radiology with BAE capability
• Interventional pulmonology
• Cardiothoracic surgery
• ICU with ventilator capability

**Stabilize and transfer EARLY** — do not delay for diagnostic workup.

**Transfer essentials:**
• Large-bore IV access (x2)
• Intubated with large ETT if airway threatened
• Bleeding side down positioning
• TXA started
• Type & screen/crossmatch completed [1]`,recommendation:"Transfer early if lacking BAE, IP, or CT surgery. Stabilize before transfer.",confidence:"recommended",citation:[1]}],b=["Recognition","Airway & Positioning","Stabilization","Definitive Therapy","Additional Therapies","Disposition"],c=[{text:"Position patient bleeding-side down (protect good lung from blood)",nodeId:"hemo-positioning"},{text:"Intubate with largest ETT possible (≥8.5 mm ID) for bronchoscopy and isolation",nodeId:"hemo-ett-selection"},{text:"Mainstem intubation or endobronchial blocker for lung isolation (avoid double-lumen tube — clogs, difficult emergent placement)",nodeId:"hemo-lung-isolation"},{text:"TXA nebulized 1000 mg load then 500 mg q8h (or 500 mg IV TID if neb impairs expectoration)",nodeId:"hemo-txa"},{text:"Reverse anticoagulation urgently (4-factor PCC, protamine, idarucizumab as indicated)",nodeId:"hemo-coag-reversal"},{text:"IR consult for emergent bronchial artery embolization (definitive treatment)",nodeId:"hemo-bae"},{text:"Rigid bronchoscopy for massive bleeding (better suction/hemostasis than flexible)",nodeId:"hemo-bronchoscopy"},{text:"Avoid cough suppressants (retained blood → airway obstruction)",nodeId:"hemo-extras"}],d=[{num:1,text:"Farkas J. Severe Hemoptysis. Internet Book of Critical Care (IBCC). December 2024."},{num:2,text:"Radchenko C, et al. A Systematic Approach to the Management of Massive Hemoptysis. J Thorac Dis. 2017;9(Suppl 10):S1069-S1086."},{num:3,text:"Wand O, et al. Inhaled Tranexamic Acid for Hemoptysis Treatment: A Randomized Controlled Trial. Chest. 2018;154(6):1379-1384."},{num:4,text:"ATS Scholar. ABCDE Approach for Massive Hemoptysis. American Thoracic Society. 2022."},{num:5,text:"EM Cases. Hemoptysis ED Approach and Management. Emergency Medicine Cases. 2023."},{num:6,text:"CIRSE. Standards of Practice in Bronchial Artery Embolization. Cardiovasc Intervent Radiol. 2021."},{num:7,text:"N Engl J Med 2026. Antidotes for Anticoagulation Reversal. doi:10.1056/NEJMra2506021"},{num:8,text:"PROPER-3 trial: fixed-dose (1,000 IU) 4-factor PCC vs variable-dose (weight- and INR-based) 4-factor PCC for vitamin K antagonist-related bleeding. Intracranial hemorrhage excluded from the trial."}];export{a as MASSIVE_HEMOPTYSIS_NODES,b as MASSIVE_HEMOPTYSIS_MODULE_LABELS,c as MASSIVE_HEMOPTYSIS_CRITICAL_ACTIONS,d as MASSIVE_HEMOPTYSIS_CITATIONS};
