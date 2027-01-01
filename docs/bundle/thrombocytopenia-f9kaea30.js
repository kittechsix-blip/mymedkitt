import"./shared-ak41wf4b.js";var n=[{text:"Critical bleeding with thrombocytopenia: resuscitate, activate blood bank early, transfuse platelets, and correct coagulopathy while treating the cause.",nodeId:"thrombo-critical-bleed"},{text:"MAHA plus thrombocytopenia is TTP/TMA until proven otherwise. Send ADAMTS13 before plasma if possible, call hematology, and do not delay plasma exchange for results.",nodeId:"thrombo-ttp-tma"},{text:"Intermediate or high probability HIT: stop all heparin products and start non-heparin anticoagulation unless bleeding risk prohibits it.",nodeId:"thrombo-hit"},{text:"Avoid routine platelet transfusion in TTP or HIT unless there is life-threatening bleeding or an urgent invasive procedure.",nodeId:"thrombo-transfusion"},{text:"Pregnant or postpartum thrombocytopenia with hypertension, RUQ pain, headache, hemolysis, renal injury, or elevated LFTs needs urgent OB/MFM evaluation for HELLP/preeclampsia/TMA.",nodeId:"thrombo-pregnancy"}],e=[{id:"thrombocytopenia-start",type:"question",module:1,title:"Thrombocytopenia - First Look",body:`[Thrombocytopenia steps](#/info/thrombocytopenia-steps) | [Differential guide](#/info/thrombocytopenia-differential-guide) | [Platelet transfusion](#/info/thrombocytopenia-transfusion-guide)

**Definition:** platelet count <150,000/microL. ED risk depends less on the number alone and more on bleeding, acuity, trajectory, smear findings, coagulopathy, pregnancy, heparin exposure, thrombosis, infection, and marrow failure clues. [1]

**First 60 seconds:**
- Is the patient actively bleeding or going to an urgent procedure?
- Is this a new severe drop or chronic baseline?
- Does the smear show platelet clumping, schistocytes, or blasts?
- Are PT/INR, aPTT, fibrinogen, creatinine, LDH, bilirubin, and haptoglobin abnormal?
- Any heparin exposure in the last 30 days, including LMWH and line flushes (HIT usually begins 5-10 days after heparin is started and can appear up to several weeks after it is stopped), new thrombosis, pregnancy/postpartum state, sepsis, cancer/chemo, liver disease, alcohol use, or new medication?

**ED principle:** do not label isolated thrombocytopenia as ITP until TTP/TMA, DIC/sepsis, HIT, pregnancy emergencies, acute leukemia/marrow failure, and pseudothrombocytopenia have been addressed.`,citation:[1,2,3,5,7],options:[{label:"Active bleeding, critical platelet count, or urgent procedure",description:"Stabilize and decide transfusion threshold now",next:"thrombo-bleeding-triage",urgency:"critical"},{label:"No active bleeding, but new or unexplained thrombocytopenia",description:"Confirm true platelet count and screen dangerous syndromes",next:"thrombo-confirm"},{label:"Known chronic thrombocytopenia near baseline",description:"Still screen for new bleeding, new meds, infection, and acute change",next:"thrombo-danger-screen"}],summary:"Low platelets require bleeding assessment plus TTP/DIC/HIT/pregnancy/marrow failure screen before anchoring on ITP.",safetyLevel:"critical"},{id:"thrombo-confirm",type:"question",module:1,title:"Confirm True Thrombocytopenia",body:`**Before escalating a stable patient, confirm the result is real.** [1]

**Check immediately:**
- Prior platelet counts and rate of fall.
- Repeat CBC if the result is unexpected or discordant with the patient.
- Peripheral smear review for platelet clumping, giant platelets, schistocytes, blasts, dysplasia.
- If clumping is reported or suspected, repeat platelet count in citrate or heparin tube.

**Pseudothrombocytopenia clue:** the patient looks well, has no bleeding, and the lab or smear reports platelet clumps. EDTA-dependent clumping is not a bleeding disorder.`,citation:[1],options:[{label:"Clumping or lab artifact likely",description:"Repeat in citrate/heparin tube and avoid unnecessary treatment",next:"thrombo-pseudo"},{label:"Confirmed true thrombocytopenia",description:"Continue danger screen",next:"thrombo-danger-screen"},{label:"Critical bleeding or platelets extremely low",description:"Treat while confirmatory testing runs",next:"thrombo-bleeding-triage",urgency:"critical"}],summary:"Repeat CBC/smear and rule out platelet clumping before treating a stable unexpected low platelet count."},{id:"thrombo-bleeding-triage",type:"question",module:1,title:"Bleeding Severity and Platelet Threshold",body:`[Transfusion guide](#/info/thrombocytopenia-transfusion-guide)

**Critical bleeding:** intracranial, airway, massive GI, hemoptysis with compromise, postpartum/obstetric hemorrhage, uncontrolled surgical/procedural bleeding, shock, or bleeding needing emergent intervention.

**Common ED platelet targets:** [6]
- Stable, no bleeding, marrow suppression: consider prophylaxis at <10k.
- Fever/sepsis or additional bleeding risk: often <20k.
- Active major bleeding, major nonneuraxial surgery, or high-risk interventional radiology: target at least 50k. Lower procedure thresholds: lumbar puncture 20k, low-risk interventional radiology 20k, central line at a compressible site 10k.
- CNS bleeding, ocular posterior segment bleeding, neurosurgery, or very high-risk critical site: often target 100k with specialist input.

**Important exceptions:** avoid routine platelet transfusion in suspected TTP or HIT unless life-threatening bleeding or urgent procedure.`,citation:[3,5,6],options:[{label:"Critical bleeding or critical site bleeding",description:"Platelets plus hemostatic resuscitation while diagnosing cause",next:"thrombo-critical-bleed",urgency:"critical"},{label:"Noncritical bleeding or procedure need",description:"Use threshold-based platelet support and cause screen",next:"thrombo-transfusion",urgency:"urgent"},{label:"No bleeding",description:"Proceed to dangerous-syndrome screen",next:"thrombo-danger-screen"}],summary:"Bleeding site and urgency determine threshold; suspected TTP/HIT are platelet-transfusion exceptions.",safetyLevel:"critical"},{id:"thrombo-critical-bleed",type:"info",module:2,title:"Critical Bleeding: Stabilize First",body:`**Treat the bleeding patient while the differential runs.** [6]

**Immediate actions:**
- ABCs, two large-bore IVs, type and cross, activate MTP if shock or massive bleeding.
- Platelet transfusion if thrombocytopenic and bleeding is major, procedural, or critical site.
- Send CBC with smear, PT/INR, aPTT, fibrinogen, D-dimer, CMP, LDH, haptoglobin, bilirubin, retic, type/screen.
- Correct fibrinogen with cryoprecipitate when low and bleeding.
- Reverse anticoagulants/antiplatelet effect when relevant using the anticoag reversal consult.
- Control source: procedure, endoscopy, IR, surgery, OB, ENT, dental, or local measures.

**Do not stop at transfusion.** Platelets are supportive. The diagnosis may still be DIC, TTP, HIT, leukemia, drug-induced immune thrombocytopenia, liver failure, or ITP.`,citation:[1,3,5,6,7],next:"thrombo-danger-screen",summary:"Resuscitate and transfuse for critical bleeding, but keep the dangerous differential open.",safetyLevel:"critical"},{id:"thrombo-danger-screen",type:"question",module:2,title:"Dangerous Syndrome Screen",body:`[Labs guide](#/info/thrombocytopenia-labs-guide)

**Look for the patterns that change ED management now:**

**TTP/TMA:** thrombocytopenia + MAHA: schistocytes, high LDH, low haptoglobin, indirect bilirubin, renal injury, neuro symptoms. Coags often normal. [3,4]

**DIC/sepsis:** thrombocytopenia + prolonged PT/aPTT, low or falling fibrinogen, high D-dimer, critical illness, shock, trauma, malignancy, obstetric catastrophe. [7]

**HIT:** platelet fall usually 5-14 days after heparin exposure, >50% fall, thrombosis, skin necrosis, or anaphylactoid reaction. [5]

**Pregnancy/postpartum:** preeclampsia/HELLP, AFLP, TTP/HUS, DIC, ITP.

**Marrow failure/leukemia:** blasts, pancytopenia, severe anemia/neutropenia, B symptoms, splenomegaly, chemo/radiation, new malignancy.`,citation:[1,3,4,5,7],options:[{label:"MAHA/TTP/TMA pattern",description:"Schistocytes or hemolysis markers with thrombocytopenia",next:"thrombo-ttp-tma",urgency:"critical"},{label:"DIC/sepsis/consumption pattern",description:"Ill patient, coagulopathy, low fibrinogen, high D-dimer",next:"thrombo-dic",urgency:"critical"},{label:"Heparin exposure or thrombosis pattern",description:"Use 4Ts and stop heparin if intermediate/high probability",next:"thrombo-hit",urgency:"critical"},{label:"Pregnant or postpartum",description:"HELLP/preeclampsia/TMA/ITP split",next:"thrombo-pregnancy",urgency:"urgent"},{label:"Blasts, pancytopenia, or marrow failure clues",description:"Acute leukemia, aplasia, chemo, marrow infiltration",next:"thrombo-marrow",urgency:"urgent"},{label:"None of the above",description:"Evaluate isolated or chronic thrombocytopenia",next:"thrombo-isolated-pattern"}],summary:"Screen TTP/TMA, DIC, HIT, pregnancy emergencies, and marrow failure before diagnosing ITP.",safetyLevel:"critical"},{id:"thrombo-ttp-tma",type:"info",module:2,title:"TTP/TMA Pattern",body:`[PLASMIC calculator](#/calculator/ttp-plasmic) | [TTP consult](#/tree/ttp)

**Treat as TTP/TMA until proven otherwise when thrombocytopenia plus MAHA is present.** [3,4]

**Send now:**
- CBC with smear, LDH, haptoglobin, indirect bilirubin, retic count.
- Creatinine, UA, PT/INR, aPTT, fibrinogen.
- ADAMTS13 activity/inhibitor before plasma exposure if feasible.
- Pregnancy test when applicable.

**Actions:**
- Call hematology urgently.
- Calculate PLASMIC score, but do not let scoring delay escalation in a sick patient.
- If high suspicion, start plasma exchange and corticosteroids urgently with hematology; do not wait for ADAMTS13 results. Caplacizumab and rituximab are specialist-guided additions.
- Avoid platelet transfusion unless life-threatening bleeding or urgent invasive procedure.

**Parallel differential:** HUS, complement-mediated TMA, malignant hypertension, pregnancy TMA/HELLP, DIC, drug-induced TMA, transplant/cancer-associated TMA.`,citation:[3,4,7],next:"thrombo-specialist-call",summary:"MAHA + thrombocytopenia requires urgent hematology and TTP/TMA pathway; do not wait for ADAMTS13.",safetyLevel:"critical"},{id:"thrombo-dic",type:"info",module:2,title:"DIC / Sepsis / Consumption Pattern",body:`[ISTH DIC score](#/calculator/dic-isth-score) | [DIC consult](#/tree/dic)

**DIC is always secondary.** The primary treatment is source control and reversal of the trigger. [7]

**Pattern:** thrombocytopenia, prolonged PT/INR, prolonged aPTT, high D-dimer/FDPs, low or falling fibrinogen, bleeding and/or thrombosis.

**ED actions:**
- Treat sepsis, trauma, obstetric hemorrhage, malignancy/APL, liver failure, or other trigger immediately.
- Send serial CBC, PT/INR, aPTT, fibrinogen, D-dimer, CMP, lactate.
- Transfuse for bleeding or procedures, not just abnormal labs.
- Platelets often target >50k for active bleeding/procedure; fibrinogen target usually >150-200 mg/dL depending on context, higher in obstetric hemorrhage.
- Call hematology early when DIC is severe, unclear, thrombotic-dominant, or APL is possible.`,citation:[6,7],next:"thrombo-specialist-call",summary:"DIC requires trigger control plus targeted platelet/fibrinogen/coag support when bleeding or procedural.",safetyLevel:"critical"},{id:"thrombo-hit",type:"question",module:2,title:"Heparin-Induced Thrombocytopenia",body:`[4Ts framework](#/info/thrombocytopenia-hit-guide)

**Think HIT when platelet fall follows heparin exposure and thrombosis risk is high.** [5]

**4Ts score:**
- Thrombocytopenia magnitude.
- Timing of platelet fall.
- Thrombosis or skin/systemic reaction.
- Other causes of thrombocytopenia.

**Management by probability:** [5]
- Low 4Ts (0-3): HIT unlikely; do not reflexively test.
- Intermediate/high 4Ts (>=4): stop all heparin, send PF4 immunoassay, and start a non-heparin anticoagulant unless bleeding risk is prohibitive.
- Use SRA or functional assay when immunoassay is positive or clinical uncertainty remains.

**Avoid platelet transfusion** unless life-threatening bleeding or urgent procedure.`,citation:[5],options:[{label:"Intermediate/high probability HIT",description:"Stop heparin and start non-heparin anticoagulation",next:"thrombo-hit-action",urgency:"critical"},{label:"Low probability HIT",description:"Look for other causes and avoid unnecessary HIT testing",next:"thrombo-isolated-pattern"},{label:"HIT possible but active bleeding dominates",description:"Hematology/pharmacy bedside risk balance",next:"thrombo-specialist-call",urgency:"critical"}],summary:"4Ts >=4 means stop all heparin and use non-heparin anticoagulation unless bleeding prohibits it.",safetyLevel:"critical"},{id:"thrombo-hit-action",type:"info",module:3,title:"HIT Action Bundle",body:`**Intermediate/high probability HIT:** [5]

1. Stop all heparin products: UFH, LMWH, flushes, heparin-coated lines when possible.
2. Send PF4/heparin immunoassay. Send functional assay if available or if immunoassay positive.
3. Start non-heparin anticoagulant unless major bleeding risk: argatroban, bivalirudin, fondaparinux, or DOAC in selected stable patients per local protocol and specialist guidance.
4. Do not start warfarin until platelet recovery. If already on warfarin early in HIT, discuss vitamin K reversal with hematology.
5. Document heparin allergy/intolerance clearly.

**Call pharmacy and hematology early.** HIT patients clot; the danger is thrombosis more than bleeding.`,citation:[5],next:"thrombo-disposition",summary:"HIT action: stop every heparin exposure, test, anticoagulate with non-heparin agent, avoid early warfarin.",safetyLevel:"critical"},{id:"thrombo-pregnancy",type:"info",module:2,title:"Pregnancy or Postpartum Thrombocytopenia",body:`**Do not assume gestational thrombocytopenia when the patient is sick or the count is very low.**

**Danger patterns:**
- Preeclampsia/HELLP: hypertension, headache, RUQ/epigastric pain, elevated AST/ALT, hemolysis, renal injury.
- DIC: abruption, fetal demise, sepsis, postpartum hemorrhage, amniotic fluid embolism.
- TTP/HUS: MAHA, neuro symptoms, renal injury, often coags less abnormal than DIC.
- ITP: isolated thrombocytopenia, often prior history, may be severe.

**Actions:**
- OB/MFM consultation early.
- CBC with smear, CMP/LFTs, creatinine, urine protein, LDH, haptoglobin, bilirubin, PT/INR, aPTT, fibrinogen, D-dimer.
- Manage severe hypertension, seizures/eclampsia risk, hemorrhage, and delivery planning with OB.

**Platelet thresholds are context-specific.** Delivery, neuraxial anesthesia, hemorrhage, and surgery require specialist-specific targets.`,citation:[1,6,7],next:"thrombo-specialist-call",summary:"Pregnancy thrombocytopenia requires HELLP/preeclampsia, DIC, and TTP/HUS screen before benign labeling.",safetyLevel:"critical"},{id:"thrombo-marrow",type:"info",module:2,title:"Blasts, Pancytopenia, or Marrow Failure Pattern",body:`**Red flags for marrow disease:** [1]
- Blasts or promyelocytes on smear.
- Pancytopenia or severe anemia/neutropenia with thrombocytopenia.
- New bruising/bleeding with fatigue, fever, weight loss, night sweats, bone pain, lymphadenopathy, or splenomegaly.
- Chemotherapy/radiation, known cancer, marrow infiltration, aplastic anemia, MDS.
- Anemia with marrow features: [Smear findings](#/tree/anemia-workup/node/anemia-smear)

**ED actions:**
- Call hematology/oncology when blasts, pancytopenia, or severe unexplained cytopenias are present.
- Add uric acid, phosphorus, potassium, calcium, LDH if acute leukemia or tumor lysis risk.
- If APL is possible (promyelocytes or Auer rods on smear, or new leukemia with coagulopathy), treat it as a medical emergency before any bleeding or DIC appears. Call hematology/oncology now to start ATRA on suspicion without waiting for genetic confirmation, transfuse to keep platelets above 30-50k and fibrinogen above 100-150 mg/dL, and avoid central lines, LP, and other invasive procedures.
- Neutropenic fever pathway if fever and ANC low.

**Avoid anchoring on ITP** when there are other cytopenias or abnormal cells.`,citation:[1,7],next:"thrombo-specialist-call",summary:"Blasts, pancytopenia, or severe unexplained cytopenias need urgent heme/onc evaluation.",safetyLevel:"warning"},{id:"thrombo-isolated-pattern",type:"question",module:3,title:"Isolated or Chronic Pattern",body:`**If the dangerous screen is negative, classify by mechanism.** [1]

**Isolated thrombocytopenia:** normal hemoglobin/WBC, no schistocytes/blasts, normal PT/aPTT/fibrinogen, no systemic illness. Common ED considerations: ITP, drug-induced immune thrombocytopenia, viral infection, alcohol, liver/splenic sequestration, chronic baseline.

**Pattern questions:**
- Any new medication within days to 2 weeks?
- Any recent viral illness, HIV/HCV risk, vaccination, autoimmune history?
- Alcohol use disorder, cirrhosis, splenomegaly, portal hypertension?
- Prior platelet counts chronically low?
- Mucosal bleeding or wet purpura?

**ITP is a diagnosis of exclusion.** It is a pattern, not a single lab result.`,citation:[1,2],options:[{label:"Likely ITP pattern",description:"Isolated thrombocytopenia after exclusions",next:"thrombo-itp"},{label:"New medication or toxin exposure",description:"Drug-induced immune thrombocytopenia or marrow suppression",next:"thrombo-drug"},{label:"Liver disease, alcohol, splenomegaly, chronic baseline",description:"Sequestration or chronic production issue",next:"thrombo-liver-spleen"},{label:"Infection or systemic illness",description:"Viral, sepsis, tickborne, HIV/HCV, inflammatory illness",next:"thrombo-infection"},{label:"Cause still unclear",description:"Complete baseline workup and disposition by risk",next:"thrombo-labs"}],summary:"After dangerous syndromes, classify isolated thrombocytopenia by ITP, drug, liver/spleen, infection, or unclear."},{id:"thrombo-itp",type:"info",module:3,title:"Likely Immune Thrombocytopenia (ITP)",body:`[ITP guide](#/info/thrombocytopenia-itp-guide)

**ITP pattern:** isolated thrombocytopenia with otherwise reassuring smear and no alternative cause. [2]

**ED treatment frame:** [2]
- No or minor bleeding and platelets generally >=30k: often no emergent treatment; arrange close follow-up.
- Platelets <30k, significant mucosal bleeding, high-risk patient, or unreliable follow-up: hematology discussion for corticosteroids.
- Severe mucosal bleeding, wet purpura, critical bleeding, or need for rapid platelet rise: IVIG plus corticosteroids; platelet transfusion only for life-threatening bleeding or urgent procedure, usually with IVIG/steroids because transfused platelets are rapidly destroyed.

**Avoid:** routine platelet transfusion for nonbleeding ITP and reflex admission for every isolated low platelet count without risk stratification.`,citation:[2,6],next:"thrombo-disposition",summary:"ITP is isolated thrombocytopenia after exclusions; treat based on bleeding, count, risk, and follow-up reliability."},{id:"thrombo-drug",type:"info",module:3,title:"Drug-Induced Thrombocytopenia",body:`**Medication review is a core diagnostic test.** [1]

**Common ED culprits:**
- Heparin/LMWH: consider HIT if timing and thrombosis fit.
- Quinine/tonic water, TMP-SMX, vancomycin, beta-lactams, linezolid, rifampin, valproate, carbamazepine, phenytoin, thiazides, GP IIb/IIIa inhibitors, chemotherapy, alcohol.
- Herbal/supplement exposures and recent vaccines can be relevant but require context.

**Pattern:** abrupt severe thrombocytopenia can occur with immune drug-induced thrombocytopenia. Marrow-suppressive drugs often create additional cytopenias.

**Actions:**
- Stop suspected nonessential culprit.
- Do not re-challenge.
- Treat bleeding using platelet support when indicated.
- Discuss severe, uncertain, or recurrent cases with hematology.`,citation:[1],next:"thrombo-disposition",summary:"Stop likely culprit medications; distinguish immune abrupt isolated thrombocytopenia from marrow suppression."},{id:"thrombo-liver-spleen",type:"info",module:3,title:"Liver Disease, Alcohol, or Splenic Sequestration",body:`**Common chronic thrombocytopenia bucket:** [1]
- Cirrhosis/portal hypertension with splenic sequestration.
- Alcohol-related marrow suppression and nutritional deficiency.
- Chronic viral hepatitis.
- Hypersplenism from hematologic or portal hypertensive causes.

**ED approach:**
- Compare with baseline; sudden large drops need another diagnosis.
- Check INR/PT, fibrinogen when bleeding or ill. INR does not fully predict bleeding risk in cirrhosis.
- Evaluate for infection, GI bleeding, DIC, medication exposure, and alcohol withdrawal when clinically present.
- Transfusion decisions should be bleeding/procedure-driven, not count alone, except very low prophylactic thresholds in selected marrow-suppression settings.`,citation:[1,6],next:"thrombo-disposition",summary:"Chronic liver/spleen thrombocytopenia is baseline-driven; sudden drops need a new cause search."},{id:"thrombo-infection",type:"info",module:3,title:"Infection and Systemic Illness",body:`**Infection can cause thrombocytopenia by marrow suppression, immune destruction, consumption, splenic sequestration, or DIC.** [1,7]

**High-yield ED checks:**
- Sepsis screen, cultures, lactate, source evaluation when ill.
- HIV and hepatitis C testing when new isolated thrombocytopenia is unexplained or risk is present.
- Tickborne disease, dengue, malaria, EBV/CMV, COVID/influenza, and travel-associated infections when exposure fits.
- [Hantavirus pulmonary syndrome](#/tree/hantavirus-pulmonary-syndrome): rodent droppings, a closed cabin or barn work in the past 1 to 8 weeks; fever and myalgias, then sudden dyspnea; low platelets with a rising hematocrit. Treat on suspicion: ICU care and early ECMO call. [8,9,10]
- Medication exposures used for infection treatment can also cause thrombocytopenia.

**Disposition depends on illness severity and platelet trend.** A well patient with viral-associated mild thrombocytopenia differs from a septic patient with falling platelets and coagulopathy.`,citation:[1,7,8,9,10],next:"thrombo-disposition",summary:"Infection-related thrombocytopenia ranges from benign viral suppression to DIC/sepsis; trend and coags matter."},{id:"thrombo-pseudo",type:"result",module:3,title:"Pseudothrombocytopenia",body:`**Platelet clumping can falsely lower the automated platelet count.** [1]

**Confirm:**
- Smear shows platelet clumps.
- Repeat CBC in citrate or heparin tube normalizes or improves count.
- Patient has no bleeding phenotype.

**Management:** no platelet-directed treatment. Document the artifact clearly so future clinicians do not transfuse or cancel needed care based on a false count.`,recommendation:"Repeat platelet count in a non-EDTA tube and document pseudothrombocytopenia if confirmed.",confidence:"recommended",citation:[1],summary:"Platelet clumping is a lab artifact, not a bleeding disorder."},{id:"thrombo-labs",type:"info",module:4,title:"Core ED Workup",body:`[Labs guide](#/info/thrombocytopenia-labs-guide)

**Core labs for new or unexplained thrombocytopenia:** [1]
- Repeat CBC with differential.
- Peripheral smear review by lab/pathology.
- PT/INR, aPTT, fibrinogen, D-dimer when bleeding, ill, pregnant/postpartum, or DIC/TMA concern.
- CMP including creatinine and liver tests.
- LDH, haptoglobin, bilirubin, reticulocyte count when hemolysis/TMA concern.
- HIV and HCV when isolated/unexplained.
- Pregnancy test when applicable.
- Type and screen if bleeding, severe thrombocytopenia, procedure, or possible admission.

**Add as indicated:** B12/folate, TSH, ethanol/toxicology, tickborne/travel testing, autoimmune testing, urinalysis/protein, CT/US for splenomegaly or bleeding source.`,citation:[1,3,5,7],next:"thrombo-disposition",summary:"New thrombocytopenia needs repeat CBC, smear, coag/hemolysis labs when indicated, HIV/HCV, pregnancy test, and type/screen by risk."},{id:"thrombo-transfusion",type:"info",module:4,title:"Platelet Transfusion Decisions",body:`[Platelet transfusion guide](#/info/thrombocytopenia-transfusion-guide)

**Use platelets for a clinical target, not for cosmetic correction of the CBC.** [6]

**Common targets:**
- <10k: prophylactic transfusion in stable hypoproliferative/marrow-suppression patients.
- <20k: consider with fever, sepsis, rapid fall, or additional bleeding risk.
- <50k: active major bleeding, major nonneuraxial surgery, or high-risk interventional radiology. Lumbar puncture and low-risk interventional radiology: <20k. Central line at a compressible site: <10k.
- <100k: CNS bleeding, posterior eye bleeding, neurosurgery, or other critical-site procedure with specialist input.

**Do not reflexively transfuse:**
- TTP/TMA unless life-threatening bleeding or urgent procedure.
- HIT unless life-threatening bleeding or urgent procedure.
- Nonbleeding ITP unless combined with disease-directed therapy for a critical situation.

**One adult apheresis unit** usually raises platelets about 30-60k in a non-consuming patient; response is poor with immune destruction, DIC, sepsis, splenomegaly, or ongoing bleeding.`,citation:[2,3,5,6],next:"thrombo-disposition",summary:"Transfusion thresholds depend on bleeding/procedure and diagnosis; avoid routine platelets in TTP/HIT/ITP."},{id:"thrombo-specialist-call",type:"info",module:4,title:"Who to Call Now",body:`**Call hematology urgently for:**
- Suspected TTP/TMA or PLASMIC intermediate/high.
- Suspected HIT with thrombosis or need for alternative anticoagulation.
- DIC with bleeding/thrombosis, unclear trigger, or possible APL.
- Platelets <10k, severe mucosal bleeding, wet purpura, critical bleeding, or urgent procedure.
- Blasts, pancytopenia, suspected [leukemia](#/tree/new-leukemia-lymphoma)/marrow failure.
- Severe thrombocytopenia in pregnancy/postpartum with HELLP/TMA/DIC concern.

**Other calls by phenotype:** OB/MFM, ICU, transfusion medicine/blood bank, pharmacy, surgery/IR/GI/ENT/neurosurgery, oncology.`,citation:[2,3,5,6,7],next:"thrombo-disposition",summary:"Call hematology for TTP/TMA, HIT, DIC, severe ITP/bleeding, blasts/pancytopenia, or pregnancy danger patterns."},{id:"thrombo-disposition",type:"question",module:5,title:"Disposition",body:`[Disposition guide](#/info/thrombocytopenia-dispo-guide)

**Admit or transfer when the diagnosis can deteriorate faster than outpatient follow-up can protect the patient.**

**Usually admit:**
- Critical or recurrent bleeding.
- Suspected TTP/TMA, DIC, HIT needing non-heparin anticoagulation, APL/leukemia/marrow failure.
- Platelets <10k, or <20k with risk factors/bleeding concern.
- Severe ITP needing IVIG, platelet support, or unreliable follow-up.
- Pregnant/postpartum danger pattern.
- Sepsis, renal failure, neurologic symptoms, active cancer/chemo complications, or rapidly falling platelets.

**Possible discharge:** well appearing, no bleeding, stable or mild thrombocytopenia, clear benign/chronic cause, no dangerous smear/coag/hemolysis findings, safe return precautions, and reliable near-term follow-up.`,citation:[1,2,3,5,6,7],options:[{label:"Admit, transfer, or observe",description:"Danger syndrome, bleeding, very low platelets, unreliable follow-up, or unresolved cause",next:"thrombo-admit",urgency:"urgent"},{label:"Discharge with urgent follow-up",description:"Stable, no bleeding, dangerous workup negative, reliable follow-up",next:"thrombo-discharge"},{label:"Need more data before disposition",description:"Finish labs, smear, trend, or consultant plan",next:"thrombo-labs"}],summary:"Disposition is driven by bleeding, diagnosis, platelet depth/trend, smear/coags, pregnancy, and follow-up reliability."},{id:"thrombo-admit",type:"result",module:5,title:"Admit / Transfer / Observe",body:`**Admission targets:**
- Telemetry/ICU if bleeding, TTP/TMA, DIC, severe sepsis, neurologic symptoms, severe renal injury, or transfusion need.
- Hematology-capable center for TTP/TMA/plasma exchange, suspected acute leukemia/APL, severe refractory ITP, or complex HIT.
- OB-capable setting for pregnancy/postpartum HELLP/TMA/DIC.

**Handoff must include:** platelet count and trend, smear findings, coags/fibrinogen/D-dimer, hemolysis markers, heparin exposure/4Ts, medications stopped, transfusions given, and pending ADAMTS13/PF4 or other send-outs.`,recommendation:"Admit or transfer when dangerous syndrome, critical bleeding risk, severe platelet depth, or follow-up uncertainty is present.",confidence:"recommended",citation:[2,3,5,6,7],summary:"Admit high-risk thrombocytopenia and document trend, smear, coags, hemolysis markers, heparin exposure, and pending tests."},{id:"thrombo-discharge",type:"result",module:5,title:"Discharge Safety Net",body:`**Discharge only if all are true:**
- No active bleeding, no wet purpura, no concerning neuro/renal/systemic symptoms.
- Smear has no schistocytes or blasts.
- Coagulation profile does not suggest DIC when clinically relevant.
- Platelets are not in a critical range and are stable or have a clear benign/chronic explanation.
- No intermediate/high probability HIT, no pregnancy danger pattern, no acute leukemia concern.
- Medication review done and culprit drugs stopped if suspected.
- Patient can return quickly and follow-up is realistic.

**Return now for:** headache, confusion, focal neuro deficit, syncope, melena/hematemesis, hematuria, heavy vaginal bleeding, mucosal bleeding, new petechiae/purpura, fever, chest pain/dyspnea, new limb swelling/pain, or worsening weakness.`,recommendation:"Discharge can be appropriate only after dangerous causes are reasonably excluded and near-term follow-up is reliable.",confidence:"consider",citation:[1,2],summary:"Safe discharge requires no bleeding, reassuring smear/coags, noncritical stable count, no HIT/TMA/DIC/pregnancy danger, and reliable follow-up."}],t=[{num:1,text:"Gauer RL, Whitaker DJ. Thrombocytopenia: Evaluation and Management. Am Fam Physician. 2022;106(3):288-298. https://www.aafp.org/pubs/afp/issues/2022/0900/thrombocytopenia.html"},{num:2,text:"Neunert C, Terrell DR, Arnold DM, et al. American Society of Hematology 2019 guidelines for immune thrombocytopenia. Blood Adv. 2019;3(23):3829-3866."},{num:3,text:"Zheng XL, Vesely SK, Cataland SR, et al. ISTH guidelines for treatment of thrombotic thrombocytopenic purpura. J Thromb Haemost. 2020;18(10):2496-2502."},{num:4,text:"Zheng XL, Vesely SK, Cataland SR, et al. ISTH guidelines for the diagnosis of thrombotic thrombocytopenic purpura. J Thromb Haemost. 2020;18(10):2486-2495."},{num:5,text:"Cuker A, Arepally GM, Chong BH, et al. American Society of Hematology 2018 guidelines for heparin-induced thrombocytopenia. Blood Adv. 2018;2(22):3360-3392."},{num:6,text:"Kaufman RM, Djulbegovic B, Gernsheimer T, et al. Platelet transfusion: a clinical practice guideline from the AABB. Ann Intern Med. 2015;162(3):205-213."},{num:7,text:"Taylor FB Jr, Toh CH, Hoots WK, Wada H, Levi M. Towards definition, clinical and laboratory criteria, and a scoring system for disseminated intravascular coagulation. Thromb Haemost. 2001;86(5):1327-1330."},{num:8,text:"CDC. Clinician Brief: Hantavirus Pulmonary Syndrome. https://www.cdc.gov/hantavirus/hcp/clinical-overview/hps.html"},{num:9,text:"CDC. About Hantavirus (symptoms 1 to 8 weeks after exposure). https://www.cdc.gov/hantavirus/about/"},{num:10,text:"PAHO. Clinical management of hantavirus infection, including Andes virus disease. 2026. https://www.paho.org/sites/default/files/2026/05/updatedhantavirusguideclinical-managepaho.pdf"}],i=["Confirm","Danger","Mechanism","Treatment","Disposition"],o=e.length;export{o as THROMBOCYTOPENIA_NODE_COUNT,e as THROMBOCYTOPENIA_NODES,i as THROMBOCYTOPENIA_MODULE_LABELS,n as THROMBOCYTOPENIA_CRITICAL_ACTIONS,t as THROMBOCYTOPENIA_CITATIONS};
