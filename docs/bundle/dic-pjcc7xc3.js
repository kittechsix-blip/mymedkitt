import"./shared-ak41wf4b.js";var a=[{id:"dic-start",type:"info",module:1,title:"DIC — Recognition",body:`[DIC Steps Summary](#/info/dic-steps)

**Disseminated Intravascular Coagulation (DIC)** is an acquired syndrome of systemic intravascular coagulation activation that consumes platelets and clotting factors, simultaneously causing microvascular thrombosis and bleeding. [1][2]

**Always secondary** — DIC is never a primary diagnosis. Find and treat the underlying trigger. [1][3]

**Mortality:** 31-86% depending on etiology and severity. The single most important determinant of survival is **prompt control of the underlying cause.** [2][3]

**Most common triggers (overlapping in critically ill):** [1][2][3]
• **Sepsis** (most common — gram-negative > gram-positive)
• **Malignancy** (solid tumors and hematologic, especially APL)
• **Trauma** (TBI, crush, burns)
• **Obstetric emergencies** (placental abruption, Amniotic Fluid Embolism, retained products, severe preeclampsia/HELLP)
• **Severe organ injury** (acute pancreatitis, fulminant hepatic failure)
• **Vascular abnormalities** (giant hemangiomas, large aortic aneurysms — Kasabach-Merritt)

**Two clinical phenotypes:** [2][4]
• **Bleeding-dominant** — obstetric, trauma, APL
• **Thrombotic-dominant** — sepsis, malignancy (Trousseau)`,citation:[1,2,3,4],calculatorLinks:[{id:"dic-isth-score",label:"ISTH DIC Score"},{id:"dic-jaam-score",label:"JAAM DIC Score"},{id:"dic-sic-score",label:"SIC Score"}],next:"dic-suspect",summary:"DIC is always secondary — find and treat the trigger; bleeding vs thrombotic phenotype determines therapy",safetyLevel:"critical"},{id:"dic-suspect",type:"question",module:1,title:"When to Suspect DIC",body:`**Suspect DIC in any critically ill patient with new coagulopathy and a known trigger.** [1][2]

**Clinical clues:** [1][2][3]
• **Bleeding** from multiple uncontrolled sites (IV, line, mucosa, surgical wound)
• **Petechiae, purpura, ecchymoses** without trauma
• **Microvascular thrombosis** — purpura fulminans, digital ischemia, organ dysfunction (AKI, ARDS, encephalopathy)
• **Bleeding + thrombosis simultaneously** is pathognomonic

**Initial labs to send NOW:** [1][2]
• CBC with platelets
• PT/INR, aPTT
• Fibrinogen
• D-dimer (or fibrin degradation products if D-dimer unavailable)
• Peripheral smear (schistocytes in 10-50% of cases)
• Comprehensive metabolic panel
• Lactate, ABG
• Type & screen / crossmatch

Is there a clear trigger and lab evidence of consumption?`,citation:[1,2,3],options:[{label:"Yes — Trigger + Consumption Pattern Present",description:"Proceed to DIC scoring and etiology-specific pathway",next:"dic-overt-vs-non-overt",urgency:"critical"},{label:"Trigger Present, Labs Pending",description:"Start workup; consider preemptive type & screen, line access",next:"dic-overt-vs-non-overt",urgency:"urgent"},{label:"No Clear Trigger",description:"Reconsider differential — TTP, HIT, primary fibrinolysis, liver failure, vitamin K deficiency",next:"dic-ddx"}],summary:"Bleeding from multiple sites + microvascular thrombosis + known trigger = suspect DIC; send CBC, PT/PTT, fibrinogen, D-dimer, smear"},{id:"dic-etiology-jump",type:"info",module:1,title:"Etiology Quick-Jump",body:`[DIC Etiology Quick-Jump](#/info/dic-etiology-jump)

Use the toolbar overlay to jump directly to the etiology-specific pathway:
• **Sepsis-induced DIC** → most common; SIC scoring useful
• **Malignancy-associated DIC** → includes APL and solid tumor (Trousseau)
• **Obstetric DIC** → placental abruption, Amniotic Fluid Embolism, retained products, severe preeclampsia/HELLP
• **Trauma-induced coagulopathy (TIC)** → overlaps with but distinct from classic DIC

All four pathways converge on the same hemostatic resuscitation principles in Module 4.`,citation:[1,2],next:"dic-overt-vs-non-overt",summary:"Use toolbar Etiology Quick-Jump to navigate directly to sepsis, malignancy, obstetric, or trauma pathways",skippable:!0},{id:"dic-overt-vs-non-overt",type:"question",module:1,title:"Overt vs Non-Overt DIC",body:`**Overt DIC** = decompensated; consumption has outstripped synthesis. [4][5]
• Falling platelets (often <100)
• Prolonged PT/PTT
• Falling fibrinogen
• High D-dimer / FDPs
• Clinically bleeding or thrombosing

**Non-overt (pre-DIC, "stressed")** = compensated; abnormal trends without crossing thresholds. [4][5]
• Mild thrombocytopenia or downward trend
• Borderline coagulation studies
• Elevated D-dimer
• Clinically subtle

**Why it matters:** [4][6]
• Non-overt DIC is the window for upstream intervention (treat trigger, anticoagulation in select cases).
• Overt DIC requires hemostatic resuscitation and aggressive trigger control.

**ISTH 2025 update:** Now uses phase-based classification — Pre-DIC, early-phase (compensated/subclinical), overt DIC. Trends matter as much as absolute values; repeat scoring every 12-24 hours. [4]

What is the clinical pattern?`,citation:[4,5,6],options:[{label:"Overt DIC — Bleeding or Thrombosing",description:"Active hemorrhage, microvascular thrombosis, organ dysfunction",next:"dic-labs",urgency:"critical"},{label:"Non-Overt — Trends Concerning",description:"Compensated; falling platelets, rising D-dimer without overt bleeding",next:"dic-non-overt",urgency:"urgent"}],summary:"Overt DIC = decompensated with bleeding/thrombosis; non-overt = compensated trends — both need trigger control, only overt needs hemostatic resuscitation"},{id:"dic-ddx",type:"info",module:1,title:"DIC Mimics — Differential",body:`**Conditions that mimic DIC but require different management:** [2][6]

**Severe liver failure:**
• Prolonged PT/PTT, low fibrinogen, thrombocytopenia
• **Distinguishing:** Factor VIII normal/elevated in DIC (acute phase), low in liver failure
• D-dimer often modestly elevated in both

**Vitamin K deficiency / warfarin:**
• Prolonged PT > PTT, normal fibrinogen, normal platelets
• Reverses with vitamin K / 4F-PCC

**Heparin-induced thrombocytopenia (HIT):**
• Thrombocytopenia + thrombosis
• Heparin exposure 5-14 days prior (or earlier if recent exposure)
• 4Ts score, anti-PF4 antibody
• **Critical:** Stop all heparin, start argatroban or bivalirudin

**TTP / HUS:**
• MAHA + thrombocytopenia
• Normal coags (PT/PTT/fibrinogen)
• ADAMTS13 <10% in TTP

**Primary hyperfibrinolysis:**
• Markedly elevated D-dimer with low fibrinogen but **normal or elevated platelets**
• Seen in APL, prostate cancer, snake envenomation
• Tranexamic acid is helpful (in DIC, only if bleeding-dominant)

**Massive transfusion dilutional coagulopathy:**
• Coags abnormal but D-dimer not markedly elevated
• Resolves with goal-directed product therapy`,citation:[2,6],next:"dic-labs",summary:"DDx: liver failure (FVIII low), vit K deficiency (PT only), HIT (stop heparin), TTP (normal coags), primary fibrinolysis (normal plt), MTP dilution"},{id:"dic-labs",type:"info",module:2,title:"Core Diagnostic Labs",body:`**No single test is diagnostic — DIC is a clinical + lab gestalt.** [1][2][4]

**Initial panel:** [1][2]

| Lab | Typical Pattern in Overt DIC |
|-----|------------------------------|
| Platelets | <100 or rapid decline |
| PT / INR | Prolonged (often >1.5× ULN) |
| aPTT | Prolonged |
| Fibrinogen | <2 g/L (< 1.5 in non-pregnant; <2 g/L in obstetric) |
| D-dimer / FDPs | Markedly elevated (often >5× ULN) |
| Peripheral smear | Schistocytes in 10-50% |
| Antithrombin | Decreased (consumption) |
| LDH | Elevated (hemolysis, tissue injury) |

**Repeat every 6-12 hours** during active resuscitation — trends matter more than single values. [4]

**Pearls:** [2][4]
• Fibrinogen is an acute phase reactant — a "normal" fibrinogen in a septic patient may actually represent significant consumption.
• In **pregnancy**, baseline fibrinogen is 4-6 g/L; threshold for transfusion in obstetric DIC is **<2 g/L**, not <1 g/L.
• Antithrombin <70% predicts worse outcomes in septic DIC.
• Factor VIII is normal/elevated in DIC; low in liver failure — useful tiebreaker.`,citation:[1,2,4],next:"dic-isth-score",summary:"Plt + PT + fibrinogen + D-dimer + smear; repeat q6-12h — trends matter more than single values; obstetric fibrinogen threshold is <2 g/L"},{id:"dic-isth-score",type:"info",module:2,title:"ISTH Overt DIC Score",body:`[ISTH DIC Calculator](#/calculator/dic-isth-score)

**ISTH 2001 criteria (validated and updated 2025):** [4][5]

| Parameter | 0 | 1 | 2 | 3 |
|-----------|---|---|---|---|
| Platelets (×10⁹/L) | >100 | 50-100 | <50 | — |
| Fibrin marker (D-dimer/FDP) | No rise | — | Moderate | Strong |
| PT prolongation | <3 s | 3-6 s | >6 s | — |
| Fibrinogen (g/L) | ≥1 | <1 | — | — |

**Interpretation:** [5]
• **≥5** = compatible with overt DIC; repeat daily for trend
• **<5** = suggests non-overt DIC; repeat in 1-2 days

**Performance:** [5]
• Sensitivity 91%, specificity 97% for overt DIC vs no DIC
• Each 1-point increase raised the odds of 28-day death by 25% (OR 1.25; Bakhtiari 2004)

**Limitations:** [4]
• Less sensitive than JAAM in early sepsis-DIC
• Captures decompensated state — non-overt DIC may be missed
• Does not directly inform anticoagulation vs hemostatic decisions`,citation:[4,5],calculatorLinks:[{id:"dic-isth-score",label:"ISTH DIC Score"}],next:"dic-jaam-score",summary:"ISTH ≥5 = overt DIC; sens 91% / spec 97%; less sensitive in early sepsis-DIC than JAAM"},{id:"dic-jaam-score",type:"info",module:2,title:"JAAM DIC Score",body:`[JAAM DIC Calculator](#/calculator/dic-jaam-score)

**JAAM (Japanese Association for Acute Medicine) 2006:** [7]

| Parameter | 0 | 1 | 3 |
|-----------|---|---|---|
| SIRS criteria ≥3 | <3 | ≥3 | — |
| Platelets (×10⁹/L) | ≥120 | 80-120 OR >30% drop in 24h | <80 OR >50% drop in 24h |
| PT ratio | <1.2 | ≥1.2 | — |
| FDP (µg/mL) | <10 | 10-25 | ≥25 |

**Interpretation:** [7]
• **≥4** = JAAM-DIC

**Performance:** [4][7]
• More sensitive than ISTH for sepsis-associated DIC, especially early
• Captures non-overt and compensated states
• Strong correlation with 28-day mortality in septic shock

**When to use JAAM over ISTH:** [4]
• Septic patient with concerning trends
• Early DIC suspected
• Decision support for anticoagulation in critical care`,citation:[4,7],calculatorLinks:[{id:"dic-jaam-score",label:"JAAM DIC Score"}],next:"dic-sic-score",summary:"JAAM ≥4 = sepsis-DIC; more sensitive than ISTH in early sepsis-DIC; SIRS + platelets + PT ratio + FDP"},{id:"dic-sic-score",type:"info",module:2,title:"SIC (Sepsis-Induced Coagulopathy) Score",body:`[SIC Calculator](#/calculator/dic-sic-score)

**Sepsis-Induced Coagulopathy (SIC) score — Iba 2017:** [8]

| Parameter | 0 | 1 | 2 |
|-----------|---|---|---|
| Platelets (×10⁹/L) | ≥150 | 100-150 | <100 |
| INR | ≤1.2 | 1.2-1.4 | >1.4 |
| Total SOFA (resp + CV + hep + renal, max 12) | 0 | 1 | ≥2 |

**Interpretation:** [8]
• **≥4 (with platelet + INR subscore ≥3)** = SIC
• Identifies septic patients at risk for **progression** to overt DIC
• Candidate population for anticoagulation trials (recombinant thrombomodulin, antithrombin)

**Why it matters:** [4][8]
• Designed as an **earlier, simpler** predictor than JAAM/ISTH
• Decouples decision-making from full overt DIC criteria
• ISTH 2025 endorsed two-step approach: SIC first → if positive, ISTH score next

**Cite:** Iba T, et al. JTH 2017;15:518-26.`,citation:[4,8],calculatorLinks:[{id:"dic-sic-score",label:"SIC Score"}],next:"dic-trends",summary:"SIC ≥4 (with plt+INR ≥3) = sepsis-induced coagulopathy → predicts progression to overt DIC; candidate for anticoag trials"},{id:"dic-trends",type:"info",module:2,title:"Serial Monitoring & Trends",body:`**ISTH 2025:** Trends in scores predict outcome better than single snapshots. [4]

**Recommended monitoring schedule:** [2][4]

| Phase | Frequency |
|-------|-----------|
| Resuscitation / active bleeding | CBC, PT/PTT, fibrinogen q4-6h |
| Stabilization | q12h |
| Recovery | q24h |

**Concerning trends:** [4]
• Platelet drop >30% in 24 hours
• Rising D-dimer despite trigger control
• Falling fibrinogen below acute-phase baseline
• Worsening organ function (rising creatinine, lactate)

**Reassuring trends:** [4]
• Platelets recovering (typically lag 24-48h after trigger control)
• D-dimer falling
• Fibrinogen rising back above 2 g/L
• Organ function stabilizing

**Pearl:** Fibrinogen is usually the **last** parameter to normalize. Don't prematurely declare DIC resolved on platelet count alone. [4]`,citation:[2,4],next:"dic-non-overt",summary:"Monitor q4-6h while resuscitating; trend matters more than absolute value; fibrinogen is last to normalize"},{id:"dic-non-overt",type:"info",module:2,title:"Non-Overt (Compensated) DIC",body:`**Non-overt DIC is a window for upstream intervention.** [4][6]

**Recognition:** [4][5]
• ISTH score 1-4 (not yet ≥5)
• Platelets trending down but >100
• Coags borderline
• D-dimer elevated
• Clinically subtle — the patient looks "off" with abnormal labs but no overt bleeding/thrombosis

**Management priorities:** [2][4][6]
• **Aggressive trigger control** — antibiotics in sepsis, source control, definitive obstetric/oncologic management
• **Avoid unnecessary anticoagulation interruption** — most non-overt DIC patients do not need product transfusion
• **Repeat scoring** every 12-24 hours
• **Consider SIC scoring** in septic patients to identify candidates for anticoagulation

**When to escalate to hemostatic resuscitation:** [2][4]
• Active bleeding develops
• Score crosses ≥5 (overt DIC)
• Need for invasive procedure

**Pearl:** Many non-overt cases resolve with trigger control alone. Resist the urge to "treat the labs." [2]`,citation:[2,4,5,6],next:"dic-sepsis",summary:"Non-overt DIC = treat trigger, monitor q12-24h, do NOT preemptively transfuse — most resolve with source control alone",skippable:!0},{id:"dic-sepsis",type:"info",module:3,title:"Sepsis-Induced DIC",body:`**Most common DIC etiology — both gram-negative and gram-positive.** [1][3]

**Pathophysiology:** [3][8]
• Endotoxin/PAMP activation of tissue factor on monocytes/endothelium
• Cytokine storm (TNF-α, IL-6) drives systemic coagulation activation
• Endothelial glycocalyx disruption

**Phenotype:** Predominantly **thrombotic / microvascular**, with bleeding only late in decompensation. [3]

**Treatment priorities:** [3][9]
1. **Source control + early appropriate antibiotics** within 1 hour (Surviving Sepsis)
2. **Goal-directed resuscitation** (lactate clearance, MAP ≥65, urine output)
3. **Score with SIC + ISTH** — repeat q12h
4. **Hemostatic support** only if bleeding or pre-procedure (see Module 4)
5. **Consider anticoagulation** if SIC score positive AND no active bleeding (Module 5)

**Anticoagulation evidence in septic DIC:** [4][8][9]
• Recombinant thrombomodulin (rTM) — phase 3 SCARLET did not show overall mortality benefit but signal in subgroups with severe coagulopathy
• Antithrombin concentrate — meta-analyses suggest benefit in DIC subgroup, no benefit in unselected sepsis
• Heparin — controversial, only with caution in non-bleeding septic DIC

**Pearl:** Source control trumps every other intervention. Antibiotics within 1 hour, look for an abscess, line, or device that needs removal. [3]`,citation:[1,3,4,8,9],next:"dic-bleeding-vs-not",summary:"Sepsis-DIC = source control + abx in 1h, goal-directed resus, SIC scoring, hemostatic support only if bleeding; anticoag controversial"},{id:"dic-malignancy",type:"info",module:3,title:"Malignancy-Associated DIC",body:`**Two phenotypes:** [1][2][10]

**1. Solid tumor (Trousseau syndrome) — chronic, thrombotic-dominant:**
• Pancreatic, gastric, lung, breast, ovarian adenocarcinomas
• Migratory thrombophlebitis, marantic endocarditis, NBTE
• Treatment: **LMWH** is first line (warfarin often fails)
• Definitive therapy: treat the cancer

**2. Hematologic — APL is the emergency:**
• See the APL screen next (or the APL button in the toolbar)
• Other AML, ALL with high blast counts can also cause DIC

**Pathophysiology:** [10]
• Tumor expression of tissue factor and cancer procoagulant
• Mucin-secreting adenocarcinomas activate coagulation directly
• Hyperleukocytosis/leukostasis in acute leukemia

**Treatment:** [10]
• **Address the cancer** — chemotherapy, surgery, radiation
• **LMWH** (enoxaparin 1 mg/kg q12h or 1.5 mg/kg daily) for thrombotic-phenotype Trousseau
• **Hemostatic support only if bleeding** (Module 4)
• **Avoid prophylactic platelet transfusion** in stable thrombotic-phenotype malignancy DIC unless invasive procedure

**Pearl:** New unprovoked VTE in older adult → screen for occult malignancy with age-appropriate cancer workup. [10]`,citation:[1,2,10],next:"dic-apl",summary:"Malignancy-DIC = solid tumor (Trousseau, thrombotic, LMWH) vs hematologic (APL = emergency); treat cancer, LMWH > warfarin"},{id:"dic-apl",type:"info",module:3,title:"APL-DIC — Bleeding Emergency",body:`[APL-DIC ATRA Emergency](#/info/dic-apl-emergency)

**Acute Promyelocytic Leukemia (APL, AML M3) DIC is a bleeding emergency.** [11]

**5-10% of APL patients die from hemorrhage in the first days** — usually intracranial. [11]

**Recognition:** [11]
• Pancytopenia + circulating promyelocytes
• Auer rods, faggot cells on smear
• Severe bleeding diathesis at presentation
• Markedly elevated D-dimer, low fibrinogen
• PML-RARα fusion (t(15;17))

**Emergency treatment:** [11]
• **Start ATRA (all-trans retinoic acid) 45 mg/m²/day in 2 divided doses IMMEDIATELY** on suspicion — do NOT wait for cytogenetic confirmation
• **Aggressive cryoprecipitate** to keep fibrinogen **>100-150 mg/dL** (ELN 2019; start on suspicion, recheck at least daily)
• **Platelets** to keep >30-50 × 10⁹/L
• **FFP** to correct PT/PTT prolongation
• **AVOID heparin** — historical use abandoned, increases bleeding mortality
• **AVOID tranexamic acid** — controversial, may increase thrombosis

**ATRA differentiation syndrome** (5-25% within 2-21 days): [11]
• Fever, weight gain, dyspnea, pulmonary infiltrates, pleural/pericardial effusions, hypotension
• Treat with dexamethasone 10 mg IV q12h × 3+ days

**Disposition:** Heme/onc emergent consult, ICU admission, blood bank notification.`,citation:[11],next:"dic-obstetric",summary:"APL = bleeding emergency, 5-10% early death from hemorrhage; ATRA 45mg/m²/day immediately, fibrinogen >150-200, NO heparin or TXA",safetyLevel:"critical"},{id:"dic-obstetric",type:"info",module:3,title:"Obstetric DIC",body:`**Obstetric DIC is rapid-onset, bleeding-dominant, and reverses with definitive obstetric management.** [12]

**Triggers:** [12]
• **Placental abruption** (most common)
• **Amniotic Fluid Embolism** — sudden cardiopulmonary collapse + DIC
• **Retained products of conception / fetal demise**
• **Severe preeclampsia / HELLP**
• **Placenta accreta spectrum / postpartum hemorrhage**
• **Sepsis (chorioamnionitis, septic abortion)**

**Key obstetric thresholds:** [12]
• Pregnant baseline fibrinogen is 4-6 g/L
• **Transfuse cryo if fibrinogen <2 g/L** (not <1 as in non-pregnant)
• Falling fibrinogen <2 g/L is a strong predictor of severe PPH

**Management priorities:** [12]
1. **Definitive source control** — deliver, evacuate uterus, repair lacerations
2. **Massive transfusion protocol** with 1:1:1 ratio if active hemorrhage
3. **Cryoprecipitate** early to maintain fibrinogen ≥2 g/L (10 units or 0.06 units/kg)
4. **Tranexamic acid 1 g IV** within 3 hours (WOMAN trial — reduces death from PPH)
5. **Avoid heparin** — bleeding-dominant phenotype
6. **Notify blood bank early** — anticipate massive transfusion

**Amniotic Fluid Embolism-specific:** Rare but catastrophic; bedside echo (RV strain), ECMO consideration, multidisciplinary team. Mortality 20-60%. [12]

[Placental Disorders](#/tree/placental-disorders)`,citation:[12],next:"dic-trauma",summary:"OB DIC = deliver/evacuate, MTP 1:1:1, cryo to keep fibrinogen ≥2 g/L (not <1), TXA 1g IV within 3h, no heparin"},{id:"dic-trauma",type:"info",module:3,title:"Trauma-Induced Coagulopathy (TIC)",body:`**TIC overlaps with classic DIC but is mechanistically distinct.** [13]

**Pathophysiology:** [13]
• Tissue injury + shock + acidosis + hypothermia + hemodilution
• Activated protein C-mediated hyperfibrinolysis
• Platelet dysfunction (not just thrombocytopenia)
• Endothelial glycocalyx shedding

**Recognition:** [13]
• Major trauma (penetrating, blunt, TBI, burns)
• Massive transfusion need
• Lactate >4, base deficit >6
• Abnormal viscoelastic testing (TEG/ROTEM)

**European Guidelines (Spahn 6.0, 2023) priorities:** [13]
1. **Damage control resuscitation** — permissive hypotension until hemorrhage controlled (in non-TBI)
2. **Tranexamic acid 1 g IV bolus** within 3 hours, then 1 g over 8 hours (CRASH-2)
3. **MTP 1:1:1** (RBC:FFP:platelets) until viscoelastic-guided
4. **Goal fibrinogen ≥1.5-2 g/L** — cryoprecipitate or fibrinogen concentrate
5. **Calcium replacement** — citrate from massive transfusion chelates ionized Ca
6. **Avoid hypothermia** — warm everything
7. **Surgical / IR source control** is the only definitive treatment

**TBI-specific:** [13]
• Permissive hypotension contraindicated — keep MAP ≥80, SBP ≥110
• Reverse anticoagulation if applicable (4F-PCC for warfarin, 4F-PCC for FXa inhibitors (andexanet alfa no longer marketed in the US), idarucizumab for dabigatran)
• Tranexamic acid within 3 hours (CRASH-3)`,citation:[13],next:"dic-rare",summary:"TIC = TXA 1g <3h, MTP 1:1:1, fibrinogen ≥1.5-2 g/L, calcium, normothermia; permissive hypotension OK except TBI"},{id:"dic-rare",type:"info",module:3,title:"Rare & Special Etiologies",body:`**Less common DIC triggers requiring specific knowledge:** [1][2]

**Acute pancreatitis:**
• Severe necrotizing disease activates coagulation via tissue factor and trypsin
• Treatment: aggressive supportive care, source control of infected necrosis

**Fulminant hepatic failure:**
• Overlapping picture of DIC + liver failure
• Factor VIII can help differentiate (normal/high in DIC, low in pure liver failure)
• Treatment: supportive, transplant evaluation

**Snake envenomation (especially viper, pit viper):**
• Russell's viper, copperhead, rattlesnake — venom-induced consumption coagulopathy (VICC)
• Treatment: **species-specific antivenom** is the only definitive treatment; products are temporizing

**Heat stroke:**
• Endothelial damage + cytokines drive DIC
• Aggressive cooling + supportive care

**Giant hemangiomas (Kasabach-Merritt syndrome):**
• Pediatric vascular tumor traps platelets and consumes factors
• Treatment: sirolimus, vincristine, propranolol, surgical resection

**Aortic aneurysm / dissection:**
• Chronic low-grade DIC
• Definitive: endovascular or open repair

**Transfusion reactions / hemolytic crises:**
• ABO mismatch, severe hemolysis can trigger DIC
• Stop transfusion, supportive care, identify cause`,citation:[1,2],next:"dic-bleeding-vs-not",summary:"Rare triggers: pancreatitis, hepatic failure, snake bite (antivenom!), heat stroke, hemangiomas (Kasabach-Merritt), aneurysm, transfusion rxn",skippable:!0},{id:"dic-bleeding-vs-not",type:"question",module:4,title:"Bleeding vs Non-Bleeding Phenotype",body:`[Blood Product Order Sheet](#/info/dic-product-thresholds)

**The single most important branch in DIC management.** [2][3][4]

**Bleeding-dominant DIC** — replace what is consumed: [2][14]
• Active hemorrhage from any site
• Pre-procedure with abnormal coagulation
• Obstetric, trauma, APL
• **Aggressive product transfusion to specific thresholds**

**Thrombotic / non-bleeding-dominant DIC** — minimize prophylactic transfusion: [2][4]
• Microvascular thrombosis without overt bleeding
• Sepsis, malignancy (Trousseau)
• **Transfusion only if pre-procedure or critical thresholds breached**
• Consider anticoagulation in select cases (Module 5)

**Why this matters:** [2][14]
• Prophylactic transfusion in non-bleeding DIC has not shown benefit and may worsen thrombosis
• "Treating the labs" without bleeding wastes products and can harm

Which phenotype?`,citation:[2,3,4,14],options:[{label:"Bleeding — Active or Pre-Procedure",description:"Hemorrhage, surgery, obstetric, trauma — proceed to product thresholds",next:"dic-platelets",urgency:"critical"},{label:"Non-Bleeding — Thrombotic / Compensated",description:"Sepsis, malignancy, no overt hemorrhage — minimize transfusion",next:"dic-product-overlay"}],summary:"Bleeding-dominant = aggressive replacement to thresholds; thrombotic = minimize transfusion, consider anticoag — single most important decision"},{id:"dic-platelets",type:"info",module:4,title:"Platelet Transfusion",body:`**Thresholds:** [2][14]

| Clinical scenario | Platelet target |
|-------------------|-----------------|
| Active bleeding | **≥50 × 10⁹/L** |
| Severe head bleed (ICH/TBI) or neuraxial procedure | **≥100 × 10⁹/L** |
| Pre-procedure (LP, central line, surgery) | ≥50 × 10⁹/L |
| Non-bleeding, ICU | **≥20 × 10⁹/L** prophylaxis |
| Non-bleeding, stable | ≥10 × 10⁹/L (controversial in DIC) |

**Dosing:**
• 1 apheresis unit (or 1 pool of pooled platelets) raises count by ~30-50 × 10⁹/L
• Recheck count 10-60 minutes post-transfusion
• In refractory cases (immune-mediated), use HLA-matched if available

**APL exception:** Keep platelets ≥30-50 × 10⁹/L due to bleeding mortality. [11]

**Pearl:** [2]
• Do NOT transfuse for asymptomatic mild thrombocytopenia in non-bleeding sepsis-DIC
• Recheck after each unit and reassess clinical bleeding`,citation:[2,11,14],next:"dic-ffp",summary:"Plt ≥50 if bleeding, ≥100 if ICH/neuraxial, ≥20 if non-bleeding ICU; 1 apheresis unit raises by 30-50; APL keep ≥30-50"},{id:"dic-ffp",type:"info",module:4,title:"Fresh Frozen Plasma (FFP)",body:`**Indication:** [2][14]
• PT or aPTT >1.5× ULN AND active bleeding (or pre-procedure)

**Do NOT transfuse FFP for abnormal labs alone in non-bleeding patient.** [2]

**Dosing:** [2][14]
• **15 mL/kg IV** (typically 4 units for 70 kg adult)
• Each unit ≈ 250 mL
• Recheck PT/PTT 30 minutes post-infusion
• Repeat as needed for ongoing bleeding

**Volume considerations:** [14]
• Significant volume load — caution in CHF, ARDS, pediatrics
• 4-Factor PCC (Module 4 next node) is volume-sparing alternative for warfarin reversal or volume-restricted patients

**ABO compatibility:** [14]
• ABO-compatible plasma
• Universal donor: AB plasma (rare, expensive)
• Universal recipient: O plasma not used

**Pearl:** [2]
• In massive transfusion, give 1:1:1 (RBC:FFP:plt) without waiting for labs until viscoelastic-guided.
• In stable bleeding DIC, target PT/PTT <1.5× ULN.`,citation:[2,14],next:"dic-cryo",summary:"FFP 15 mL/kg if PT/PTT >1.5x ULN AND bleeding; do NOT transfuse for labs alone; volume burden is real"},{id:"dic-cryo",type:"info",module:4,title:"Cryoprecipitate / Fibrinogen",body:`**Cryoprecipitate is the fibrinogen-replacement product of choice in DIC.** [2][12][14]

**Thresholds (etiology-dependent):** [2][12]

| Setting | Fibrinogen target |
|---------|-------------------|
| Non-pregnant DIC with bleeding | **≥1.5 g/L** |
| Obstetric DIC / PPH | **≥2 g/L** (higher because pregnant baseline is 4-6 g/L) |
| APL / leukemia DIC | **≥1.5-2 g/L** (some experts say 2) |
| Massive transfusion | ≥1.5-2 g/L |
| Trauma (TIC) | ≥1.5-2 g/L |

**Dosing:** [14]
• **10 units cryoprecipitate** (1 pool ≈ 5 units) raises fibrinogen by ~0.5-1 g/L in adult
• Or **1 unit per 10 kg** (about 0.1 units/kg; each unit ≈ 5-10 mL, contains ~150-250 mg fibrinogen)
• Each unit also contains factor VIII, vWF, factor XIII, fibronectin

**Fibrinogen concentrate (RiaSTAP):** [14]
• 25-100 mg/kg IV (typical 4 g for 70 kg)
• Pathogen-reduced, volume-sparing
• Available in many centers
• Useful when cryo unavailable or volume-restricted

**Recheck fibrinogen 30-60 min post-infusion.** [14]`,citation:[2,12,14],next:"dic-pcc",summary:"Cryo if fibrinogen <1.5 g/L (<2 g/L if obstetric); 10 units or 0.06 u/kg raises by 0.5-1 g/L; fibrinogen concentrate is volume-sparing alternative"},{id:"dic-pcc",type:"info",module:4,title:"4-Factor PCC in DIC",body:`**Use in DIC is selective and controversial.** [2][14]

**Indications:** [14]
• Volume-restricted patient with severe coagulopathy and bleeding
• Reversal of vitamin K antagonist on top of DIC
• When FFP is not feasible (volume overload, time, immediate need)

**Dosing:** [14]
• **Warfarin (VKA) reversal:** use INR-tiered weight-based dosing as the standard. Fixed dose 1000 IU is only an option under an institutional protocol for non-intracranial bleeding: PROPER-3 [15] stopped early, did not show non-inferiority for effective hemostasis, and excluded intracranial hemorrhage; INR-tiered weight-based dosing as the institutional protocol: 25 units/kg if INR 2 to <4 (max 2,500 units), 35 units/kg if INR 4-6 (max 3,500 units), 50 units/kg if INR >6 (max 5,000 units); dose by INR band, not by bleeding severity
• **Non-VKA (volume-restricted):** 25-50 units/kg IV (Kcentra, Beriplex, Octaplex) (off-label for DOACs)
• Max 5000 units regardless of weight

**Cautions in DIC:** [2][14]
• Contains procoagulant factors (II, VII, IX, X) and small amounts of C, S, antithrombin
• Theoretical thrombosis risk in already-procoagulant state
• Most evidence is in trauma TIC and warfarin reversal, NOT classic septic DIC
• Discuss with hematology before using as primary DIC therapy

**Vitamin K co-administration:** [14]
• If VKA reversal: 10 mg IV vitamin K with PCC
• Effect of PCC fades in 6-24h; vitamin K provides durable reversal

**Alternative:** Activated FVIIa is rarely used in DIC due to thrombosis risk and lack of evidence. [14]`,citation:[2,14,15],next:"dic-product-overlay",summary:"4F-PCC 25-50 u/kg if volume-restricted; VKA reversal fixed 1000 IU (PROPER-3) or institutional INR-tiered 25-50 u/kg — controversial in pure DIC, theoretic thrombosis risk; discuss with heme"},{id:"dic-product-overlay",type:"info",module:4,title:"Blood Product Order Reference",body:`[Blood Product Order Sheet](#/info/dic-product-thresholds)

Access the full blood product order sheet via the toolbar overlay or the link above.

**Quick reference:** [2][12][14]

| Product | When | Dose |
|---------|------|------|
| Platelets | Bleeding + plt <50 (or <100 if ICH/neuraxial) | 1 apheresis unit |
| FFP | PT/aPTT >1.5× ULN + bleeding | 15 mL/kg |
| Cryoprecipitate | Fibrinogen <1.5 g/L (<2 g/L obstetric) + bleeding | 10 units or 0.06 u/kg |
| 4F-PCC | Volume-restricted (non-VKA): 25-50 u/kg; VKA reversal: fixed 1000 IU (PROPER-3) or institutional INR-tiered 25-50 u/kg |
| Fibrinogen concentrate | Cryo unavailable or volume-restricted | 25-100 mg/kg |

**Massive transfusion ratio:** 1:1:1 (RBC:FFP:platelets) until viscoelastic-guided. [13]

**Always:** Type & screen, alert blood bank early, recheck labs 30-60 min after each round.`,citation:[2,12,13,14],next:"dic-heparin",summary:"Quick ref: plt 1 apheresis (≥50 bleed), FFP 15 mL/kg (PT >1.5x), cryo 10u (fib <1.5/<2 OB), 4F-PCC 25-50 u/kg (VKA: fixed 1000 IU, PROPER-3, or institutional INR-tiered); MTP 1:1:1",skippable:!0},{id:"dic-heparin",type:"info",module:5,title:"Heparin in DIC",body:`**Heparin in DIC is highly selective and never first-line.** [4][9][14]

**Consider heparin (or LMWH) ONLY if:** [4][9][14]
• **Thrombotic-dominant phenotype** without active bleeding
• Macrovascular thrombosis (DVT, PE, arterial occlusion)
• Trousseau syndrome (cancer-associated thrombosis) — LMWH is first-line
• Purpura fulminans / extensive microvascular thrombosis

**AVOID heparin in:** [4][11][12]
• Bleeding-dominant DIC
• APL
• Obstetric DIC with active hemorrhage
• Recent surgery / trauma with bleeding risk
• Severe thrombocytopenia (<50 × 10⁹/L)
• Suspected HIT

**Dosing (when indicated):** [9][14]
• LMWH (enoxaparin) 1 mg/kg SC q12h or 1.5 mg/kg SC daily
• Unfractionated heparin: 5000 unit bolus then 500-1000 units/hr (titrate to aPTT 1.5-2.5× control); some experts use lower-dose continuous (300-500 units/hr) without bolus
• Renal adjust (CrCl <30): UFH preferred over LMWH

**Monitoring:** [9]
• aPTT or anti-Xa
• Platelet count for HIT
• Bleeding

**Pearl:** Most modern DIC guidelines (ISTH 2025) reserve heparin for clear macrovascular or microvascular thrombosis. Do NOT use empirically. [4]`,citation:[4,9,11,12,14],next:"dic-tranexamic",summary:"Heparin only if thrombotic-dominant + no bleeding; LMWH for Trousseau; AVOID in APL, obstetric bleeding, severe thrombocytopenia"},{id:"dic-tranexamic",type:"info",module:5,title:"Tranexamic Acid (TXA)",body:`**TXA is selective in DIC — etiology matters.** [12][13]

**Use TXA in:** [12][13]
• **Trauma (TIC)** — CRASH-2: 1 g IV bolus + 1 g over 8 hours, given within 3 hours of injury
• **Postpartum hemorrhage / obstetric DIC** — WOMAN trial: 1 g IV within 3 hours
• **TBI with intracranial hemorrhage** — CRASH-3: 1 g IV within 3 hours
• **Surgical bleeding with hyperfibrinolysis** on TEG/ROTEM

**AVOID TXA in:** [11][12]
• **APL** — controversial; may increase thrombosis risk; not part of standard APL bundle
• **Snake envenomation** with concurrent thrombotic features
• **Active thrombosis or recent thrombotic event**
• **Macroscopic hematuria** — may form clots and obstruct ureters
• **DIC without hyperfibrinolysis** — no clear benefit, theoretical thrombosis risk

**Dosing:** [12][13]
• **Trauma / TBI (CRASH-2, CRASH-3):** 1 g IV over 10 minutes, then 1 g IV infused over 8 hours
• **Postpartum hemorrhage (WOMAN):** 1 g IV over 10 minutes; give a second 1 g IV only if bleeding continues after 30 minutes or restarts within 24 hours (no 8-hour infusion)
• Pediatric: 15-30 mg/kg IV bolus, max 1 g
• Topical/oral routes available for less severe bleeding

**Pearl:** TXA timing matters — efficacy drops with each hour delay; benefit lost after 3 hours in trauma/PPH. [12][13]`,citation:[11,12,13],next:"dic-antithrombin-tm",summary:"TXA 1g IV in trauma, PPH, TBI within 3h (CRASH-2/3, WOMAN); avoid in APL, snake bite, active thrombosis, gross hematuria"},{id:"dic-antithrombin-tm",type:"info",module:5,title:"Antithrombin & Recombinant Thrombomodulin",body:`**Specialty agents — not standard in US emergency care, but increasingly studied.** [4][8][9]

**Antithrombin (AT) concentrate:** [9]
• Rationale: AT is consumed in DIC; replacement may restore endogenous anticoagulation
• KyberSept trial (sepsis): no overall mortality benefit; subgroup with DIC and no concurrent heparin showed signal
• Used in Japan and some European centers; not widely used in US
• Dose: 30 IU/kg/day × 4 days (when used)

**Recombinant thrombomodulin (rTM, ART-123):** [4][8]
• Rationale: Activates protein C, suppresses inflammation, modulates coagulation
• SCARLET trial (2019): no overall 28-day mortality benefit in sepsis-DIC
• Approved in Japan; not FDA-approved in US
• Subgroup analysis: possible benefit in patients with severe coagulopathy and not on concurrent heparin
• Dose: 0.06 mg/kg/day × 6 days (when used)

**Activated Protein C (drotrecogin alfa):** [9]
• Withdrawn from market in 2011 after PROWESS-SHOCK showed no benefit and increased bleeding

**ISTH 2025 stance:** [4]
• rTM and AT may be considered in select sepsis-DIC patients in regions where available
• Not standard of care in US
• Decision should involve hematology / critical care

**Pearl:** Trigger control + supportive care remain the mainstays. Anticoagulant therapies are adjunctive at best. [4]`,citation:[4,8,9],next:"dic-supportive",summary:"AT concentrate and rTM are specialty agents — not US standard; SCARLET (rTM) and KyberSept (AT) negative overall but signals in DIC subgroups",skippable:!0},{id:"dic-supportive",type:"info",module:5,title:"Supportive Care",body:`**Supportive measures that reduce DIC progression:** [2][3]

**Hemodynamics:** [3]
• Adequate perfusion improves microcirculation and tissue oxygen delivery
• Vasopressor of choice for septic DIC: norepinephrine
• Avoid hypoperfusion (worsens microvascular thrombosis)

**Oxygenation & ventilation:** [3]
• Optimize oxygen delivery; avoid hypoxia
• Lung-protective ventilation in ARDS

**Acid-base & electrolytes:** [13]
• Correct severe acidosis (pH <7.2 impairs coagulation enzyme function)
• Maintain ionized calcium ≥1.1 mmol/L (citrate from products chelates Ca)
• Replete magnesium

**Temperature:** [13]
• Avoid hypothermia (<35°C impairs platelet function and enzyme kinetics)
• Warm fluids, blankets, forced-air warmers

**Avoid pitfalls:** [2][3]
• Do NOT use steroids empirically for DIC alone (only if indicated for trigger — septic shock with vasopressor-refractory hypotension, ATRA differentiation syndrome)
• Do NOT delay source control while transfusing products
• Do NOT discontinue anticoagulation without considering thrombotic burden

**Documentation & multidisciplinary team:** [2]
• Hematology, critical care, blood bank, surgery/OB/onc as appropriate
• Clear communication of bleeding vs thrombotic phenotype
• Repeat scoring and labs documented in timeline`,citation:[2,3,13],next:"dic-monitoring",summary:"Supportive: norepi for septic DIC, lung-protective vent, correct acidosis/Ca/Mg, normothermia; multidisciplinary team"},{id:"dic-monitoring",type:"info",module:6,title:"Reassessment Schedule",body:`**DIC is dynamic — repeat scoring is essential.** [4]

**During active resuscitation (first 6-24 hours):** [2][4]
• CBC, PT/PTT, fibrinogen, D-dimer **every 4-6 hours**
• Lactate, ABG q4-6h
• Clinical bleeding survey q1-2h
• ISTH score recomputed each cycle

**Stabilization phase (24-72 hours):** [2][4]
• Labs every 12 hours
• Score recomputed daily
• Reassess phenotype (bleeding ↔ thrombotic transitions can occur)

**Recovery phase (>72 hours):** [4]
• Labs daily, then space as appropriate
• Watch for late thrombotic complications
• De-escalate anticoagulation/antifibrinolytic therapy

**Triggers to escalate:** [2][4]
• New bleeding
• ISTH score ≥5 if previously <5
• Falling platelets >30% in 24 hours
• Rising lactate, organ dysfunction
• Failure of trigger control

**Triggers to de-escalate:** [4]
• Trigger controlled (source resolved, infection improving, postpartum recovery)
• Platelets recovering
• Fibrinogen stable above target
• Score trending down ≥2 points`,citation:[2,4],next:"dic-resolution",summary:"Resuscitation: q4-6h labs; stabilization: q12h; recovery: daily — repeat ISTH each cycle, watch for phenotype switch"},{id:"dic-resolution",type:"info",module:6,title:"Defining Resolution",body:`**No formal universal criteria, but practical signs of resolution:** [4]

**Laboratory resolution:** [4]
• Platelets >100 × 10⁹/L and stable/rising
• PT/aPTT within 1.2× ULN
• Fibrinogen ≥2 g/L (≥4 g/L in postpartum recovery)
• D-dimer trending down (may stay elevated for days-weeks)
• ISTH score <5 sustained ≥48 hours

**Clinical resolution:** [4]
• No active bleeding
• No new thrombotic events
• Trigger controlled (source resolved, infection clearing, definitive obstetric/oncologic management complete)
• Hemodynamic stability without escalating support
• Improving organ function

**Pitfalls — premature declaration of resolution:** [4]
• Fibrinogen normalizes last — do not stop monitoring on platelet recovery alone
• Late thrombotic complications can occur after lab normalization
• Sepsis may relapse
• Postpartum recovery can be biphasic

**Long-term considerations:** [10]
• Cancer-associated DIC: continue LMWH per oncology
• Survivors of severe sepsis-DIC: VTE prophylaxis post-ICU
• APL survivors: maintenance ATRA + arsenic per oncology`,citation:[4,10],next:"dic-disposition",summary:"Resolution: plt >100 & stable, PT/PTT <1.2x, fibrinogen ≥2 g/L, ISTH <5 x48h + trigger controlled; D-dimer lags weeks",skippable:!0},{id:"dic-disposition",type:"result",module:6,title:"Disposition & Consults",body:`**Most DIC patients require ICU admission.** [2][3]

**ICU criteria — virtually all DIC:** [2]
• Active bleeding
• Hemodynamic instability
• Need for blood product resuscitation
• Multi-organ dysfunction
• Need for invasive monitoring or vasopressor support
• Severe trigger (sepsis, trauma, Amniotic Fluid Embolism, APL)

**Floor / step-down considerations:** [2]
• Mild non-overt DIC with controlled trigger
• Stable platelets and coagulation
• No active bleeding
• Close monitoring available

**Emergent consults:** [2][11][12]
• **Hematology** — for all DIC; co-manage product strategy and anticoagulation
• **Critical care / ICU** — for admission and ongoing resuscitation
• **Source-specific:**
  - **Surgery** — for source control (abscess, perforation, trauma)
  - **OB** — for obstetric DIC
  - **Oncology** — for APL (heme/onc), Trousseau
  - **Interventional radiology** — for embolization (PPH, GI bleed)
  - **Blood bank** — for massive transfusion protocol activation

**Transfer considerations:** [11]
• APL → tertiary heme/onc center after ATRA started and stabilized
• Severe trauma → Level 1 trauma center if not already
• Amniotic Fluid Embolism → tertiary OB / ECMO-capable center

**Communication checklist:**
• Trigger and treatment status
• Phenotype (bleeding vs thrombotic)
• Latest labs and scores
• Products given and response
• Active interventions and pending consults`,recommendation:"ICU admission for nearly all DIC patients. Emergent hematology + source-specific consults (OB, oncology, surgery, IR). Transfer to tertiary care if APL, severe trauma, or Amniotic Fluid Embolism.",confidence:"definitive",citation:[2,3,11,12]}],b=["Recognition & Suspect Triggers","Diagnostic Workup & Scoring","Etiology-Specific Pathways","Hemostatic Resuscitation","Adjuncts & Anticoagulation","Disposition & Reassessment"],c=[{num:1,text:"Levi M, Toh CH, Thachil J, Watson HG. Guidelines for the diagnosis and management of disseminated intravascular coagulation. Br J Haematol. 2009;145(1):24-33."},{num:2,text:"Levi M, Scully M. How I treat disseminated intravascular coagulation. Blood. 2018;131(8):845-854."},{num:3,text:"Toh CH, Alhamdi Y, Abrams ST. Current pathological and laboratory considerations in the diagnosis of disseminated intravascular coagulation. Ann Lab Med. 2016;36(6):505-512."},{num:4,text:"Iba T, Levy JH, Maier CL, et al. Updated definition and scoring of disseminated intravascular coagulation in 2025: communication from the ISTH SSC Subcommittee on DIC. J Thromb Haemost. 2025;23(7):2356-2362. (Phase-based classification: pre-DIC, early-phase, overt DIC; two phenotypes: thrombotic vs hemorrhagic)."},{num:5,text:"Taylor FB, Toh CH, Hoots WK, Wada H, Levi M; ISTH SSC. Towards definition, clinical and laboratory criteria, and a scoring system for disseminated intravascular coagulation. Thromb Haemost. 2001;86(5):1327-1330."},{num:6,text:"British Society for Haematology guideline on the management of disseminated intravascular coagulation in haematological malignancy. Br J Haematol. 2022;199(1):29-40."},{num:7,text:"Gando S, Iba T, Eguchi Y, et al. A multicenter, prospective validation of disseminated intravascular coagulation diagnostic criteria for critically ill patients: comparing current criteria. Crit Care Med. 2006;34(3):625-631."},{num:8,text:"Iba T, Nisio MD, Levy JH, Kitamura N, Thachil J. New criteria for sepsis-induced coagulopathy (SIC) following the revised sepsis definition. JTH. 2017;15(3):518-526."},{num:9,text:"Connors JM. Anticoagulation management of patients with sepsis-induced coagulopathy and disseminated intravascular coagulation. Hematology Am Soc Hematol Educ Program. 2023;2023(1):615-622."},{num:10,text:"Falanga A, Schieppati F, Russo D. Cancer tissue procoagulant mechanisms and the hypercoagulable state of patients with cancer. Semin Thromb Hemost. 2015;41(7):756-764."},{num:11,text:"Lo-Coco F, Avvisati G, Vignetti M, et al. Retinoic acid and arsenic trioxide for acute promyelocytic leukemia. N Engl J Med. 2013;369(2):111-121."},{num:12,text:"Sankar A, Bhatti S, Olutoye OA, et al. Disseminated intravascular coagulation in obstetrics: a contemporary clinical review. Am J Obstet Gynecol MFM. 2024;6(2):101230."},{num:13,text:"Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27(1):80. doi:10.1186/s13054-023-04327-7"},{num:14,text:"Thachil J, Adelborg K, Connors JM, et al. ISTH SSC subcommittee guidance on prothrombin complex concentrate use in the bleeding patient. J Thromb Haemost. 2023;21(5):1238-1247."},{num:15,text:"PROPER-3 trial: fixed-dose (1,000 IU) 4-factor PCC vs variable-dose (weight- and INR-based) 4-factor PCC for vitamin K antagonist-related bleeding. Intracranial hemorrhage excluded from the trial."}],d=a.length,e=[{text:"DIC is always secondary — find and treat the underlying trigger first; everything else is supportive",nodeId:"dic-start"},{text:"Differentiate bleeding-dominant vs thrombotic-dominant phenotype — the single most important branch in management",nodeId:"dic-bleeding-vs-not"},{text:"ISTH score ≥5 = overt DIC; SIC score ≥4 in sepsis identifies progression risk before overt DIC",nodeId:"dic-isth-score"},{text:"APL: start ATRA 45 mg/m²/day immediately on suspicion, keep fibrinogen >150-200, AVOID heparin and TXA",nodeId:"dic-apl"},{text:"Obstetric DIC: cryo to keep fibrinogen ≥2 g/L (not <1), TXA 1g IV within 3 hours, MTP 1:1:1",nodeId:"dic-obstetric"},{text:"Trauma (TIC): TXA 1g <3h, MTP 1:1:1, fibrinogen ≥1.5-2 g/L, calcium replacement, normothermia",nodeId:"dic-trauma"},{text:"Platelets ≥50 if bleeding (≥100 if ICH/neuraxial); FFP 15 mL/kg if PT/PTT >1.5× ULN with bleeding",nodeId:"dic-platelets"},{text:"Cryoprecipitate 10 units (or 0.06 u/kg) raises fibrinogen by 0.5-1 g/L; fibrinogen concentrate 25-100 mg/kg if volume-restricted",nodeId:"dic-cryo"},{text:"Heparin only if thrombotic-dominant phenotype without bleeding; LMWH first-line for Trousseau syndrome",nodeId:"dic-heparin"},{text:"Repeat ISTH score every 6-12 hours during resuscitation — trends matter more than single values",nodeId:"dic-monitoring"}];export{d as DIC_NODE_COUNT,a as DIC_NODES,b as DIC_MODULE_LABELS,e as DIC_CRITICAL_ACTIONS,c as DIC_CITATIONS};
