import"./shared-qab3xfew.js";var a=[{id:"coag-start",type:"info",module:1,title:"Coagulation Cascade — Pattern over Memorization",body:`[Coag Cascade Steps Summary](#/info/coag-steps)

**The cell-based model has replaced the old "intrinsic vs extrinsic" cascade.** [1] Hemostasis happens on platelet/endothelial surfaces in three overlapping phases: initiation (TF/VIIa), amplification (thrombin burst), propagation (fibrin formation).

**Five labs answer 90% of bleeding/clotting questions:** [2]
• **PT / INR** — extrinsic + common (factors VII, X, V, II, fibrinogen)
• **aPTT** — intrinsic + common (factors XII, XI, IX, VIII, X, V, II, fibrinogen)
• **Platelets** — number
• **Fibrinogen** — substrate for clot
• **D-dimer** — fibrinolysis marker

**Two questions to ask first:** [2]
1. Is the patient bleeding or clotting?
2. Which of the five labs is abnormal, and how?

The pattern points to the bucket; the bucket points to the workup and treatment.`,citation:[1,2],calculatorLinks:[{id:"coag-pattern-decoder",label:"Lab Pattern Decoder"}],next:"coag-bleeding-vs-clotting",summary:"Cell-based model: initiation → amplification → propagation; 5 labs (PT/PTT/plt/fibrinogen/D-dimer) answer 90% of questions",safetyLevel:"critical"},{id:"coag-bleeding-vs-clotting",type:"question",module:1,title:"Bleeding vs Clotting?",body:`**The first branch determines the entire workup.** [2][3]

**Bleeding-dominant clues:**
• Mucosal bleeding (epistaxis, gum, GI, GU, menorrhagia)
• Deep tissue / joint bleeding (hemarthrosis, muscle hematoma)
• Petechiae, purpura, easy bruising
• Surgical / line oozing
• Family history of bleeding disorder

**Thrombotic-dominant clues:** [3]
• Unprovoked DVT/PE, especially <50 years
• Arterial events at young age
• Recurrent thrombosis on therapeutic anticoagulation
• Unusual sites (cerebral, splanchnic, renal vein)
• Family history of clots
• Recurrent pregnancy loss

**Mixed/both:** Suggests DIC, HIT, antiphospholipid syndrome, or TTP — see those dedicated trees ([DIC](#/tree/dic), [TTP](#/tree/ttp)).`,citation:[2,3],options:[{label:"Bleeding-Dominant",description:"Mucosal, deep tissue, surgical, or family history of bleeding",next:"coag-pattern-matrix"},{label:"Thrombotic-Dominant",description:"Unprovoked or unusual-site thrombosis, young age, recurrent",next:"coag-thrombosis-pattern"},{label:"Mixed — Bleeding + Clotting",description:"Suspect DIC, HIT, APS, or TTP — use the DIC/TTP links above, or continue the general workup",next:"coag-five-questions",urgency:"urgent"}],summary:"Branch 1: bleeding (mucosal/deep/surgical) vs thrombotic (unprovoked, unusual site, young) vs mixed (DIC/HIT/APS/TTP)"},{id:"coag-pattern-matrix",type:"info",module:1,title:"Pattern Matrix — Five Labs, One Diagnosis",body:`[Lab Pattern Decoder](#/calculator/coag-pattern-decoder)

**Use the toolbar Pattern Decoder to map abnormal labs → likely disorder bucket.** [2]

**Quick-reference matrix:** [2][4]

| Pattern | Likely bucket |
|---------|---------------|
| Isolated PT prolonged | Factor VII deficiency, early vitamin K deficiency, warfarin, mild liver dysfunction |
| Isolated aPTT prolonged | Factor VIII/IX/XI deficiency (hemophilia, vWD), heparin, lupus anticoagulant, factor inhibitor |
| Both PT + aPTT prolonged | Severe vitamin K deficiency, severe liver disease, DIC, common-pathway defect (II, V, X), supratherapeutic anticoagulation |
| Isolated thrombocytopenia | ITP, drug-induced, HIT, marrow disease, sequestration |
| Low fibrinogen + high D-dimer | DIC, primary fibrinolysis, severe liver disease |
| Normal PT/PTT but bleeding | Platelet dysfunction (uremia, ASA, NSAIDs, vWD), factor XIII deficiency, vascular |
• Normal PT/PTT/plt/fibrinogen + thrombosis → consider thrombophilia or DOAC effect

**Mucosal vs deep tissue bleeding splits the bleeding bucket further:** [2]
• Mucosal/petechiae → platelet or vWF problem
• Deep tissue/joint → factor problem (hemophilia)`,citation:[2,4],calculatorLinks:[{id:"coag-pattern-decoder",label:"Lab Pattern Decoder"}],next:"coag-cascade-simple-map",summary:"Matrix: PT only = factor VII/VKA; PTT only = VIII/IX/XI/inhibitor; both = liver/DIC/severe VK def; mucosal vs deep splits bleeding"},{id:"coag-cascade-simple-map",type:"info",module:1,title:"Simplified Cascade Map",body:`**The cell-based model in plain language:** [1]

**Initiation** — endothelial damage exposes tissue factor (TF). TF + VIIa activates a small amount of X → IIa (thrombin). The PT measures this pathway.

**Amplification** — that thrombin pulse activates platelets and factors V, VIII, XI on the platelet surface. Most thrombin is generated here.

**Propagation** — large-scale fibrin generation; fibrinogen → fibrin → cross-linked clot (factor XIII). The aPTT measures the contact pathway upstream of this.

**Anticoagulant counterbalance:** [1]
• **Antithrombin** inhibits IIa, IXa, Xa, XIa, XIIa
• **Protein C/S** (activated by thrombin-thrombomodulin) inactivates Va, VIIIa
• **TFPI** inhibits TF/VIIa-Xa
• **Plasmin** breaks down fibrin → D-dimer

**Practical implication:** [2]
• PT abnormalities → think extrinsic / vitamin K-dependent factors (VII first; also II, X)
• PTT abnormalities → think intrinsic factors (VIII, IX, XI, XII) or contact-pathway interference (heparin, lupus AC)
• Both abnormal → think downstream common pathway, severe deficiency, or DIC`,citation:[1,2],next:"coag-five-questions",summary:"Cell-based: initiation (TF/VIIa) → amplification (thrombin burst) → propagation (fibrin); PT = extrinsic, PTT = intrinsic, both = common/severe"},{id:"coag-five-questions",type:"info",module:1,title:"Five Questions for Every Coag Consult",body:`**Ask in order — most consults are answered before question 5:** [2][3]

**1. Is the patient bleeding or clotting?**
• Determines workup direction (Module 3 vs Module 5)

**2. Which of the five labs is abnormal?**
• PT, aPTT, platelets, fibrinogen, D-dimer

**3. Is the bleeding mucosal or deep tissue?**
• Mucosal/petechial → platelet or vWF problem
• Deep tissue/joint → factor problem

**4. Is there a known anticoagulant on board?**
• Warfarin, heparin, LMWH, DOAC, fondaparinux, argatroban, bivalirudin
• Many "abnormal coags" are simply drug effect — check the med list first

**5. Is this acquired or congenital?**
• Sudden onset in adult → acquired (drug, liver, DIC, inhibitor, malignancy)
• Lifelong / family history → congenital (hemophilia, vWD, thrombophilia)

Most consults are solved by step 4. The full workup in Module 2 is for everything else.`,citation:[2,3],next:"coag-baseline-panel",summary:"5 Qs: bleed/clot? which lab? mucosal/deep? anticoag on board? acquired/congenital? — most cases solved by Q4",skippable:!0},{id:"coag-baseline-panel",type:"info",module:2,title:"Baseline Coagulation Panel",body:`**The first-line panel for any bleeding or thrombotic workup:** [2][4]

| Lab | What it measures | Quick interpretation |
|-----|------------------|----------------------|
| **CBC + platelet count** | Number of platelets, anemia | <150 = thrombocytopenia; <50 = bleeding risk |
| **PT / INR** | Extrinsic + common pathway (VII, X, V, II, fibrinogen) | Sensitive to vitamin K, warfarin, liver |
| **aPTT** | Intrinsic + common (XII, XI, IX, VIII, X, V, II, fibrinogen) | Sensitive to heparin, hemophilia, lupus AC |
| **Fibrinogen** | Substrate for clot | <1.5-2 g/L is consumption or synthesis failure |
| **D-dimer** | Fibrin breakdown product | High in DIC, PE, DVT, infection, malignancy, pregnancy, surgery |
| **Peripheral smear** | Schistocytes, blasts, spherocytes | Schistocytes → MAHA (TTP, DIC, HUS) |

**Add when indicated:** [4]
• **Mixing study** if PT or PTT prolonged → factor deficiency vs inhibitor
• **Anti-Xa** if monitoring LMWH or DOAC effect
• **Thrombin time / reptilase time** if dabigatran or fibrinogen issue suspected
• **Factor assays** if mixing study corrects (or for confirmation of specific factor deficiency)
• **Viscoelastic (TEG/ROTEM)** in trauma, OB hemorrhage, liver transplant, cardiac surgery

**Pearl:** A "normal" fibrinogen in a sick patient may still represent consumption — fibrinogen is an acute phase reactant. [2]`,citation:[2,4],next:"coag-mixing-study",summary:"Panel: CBC/plt + PT + aPTT + fibrinogen + D-dimer + smear; add mixing study, anti-Xa, TT, factor assays, TEG as needed"},{id:"coag-mixing-study",type:"info",module:2,title:"Mixing Study Interpretation",body:`[Mixing Study Calculator](#/calculator/coag-mixing-study)

**Mix 1:1 patient plasma + normal pooled plasma. Recheck the prolonged PT or aPTT.** [4]

**Result interpretation:**
• **Corrects (≤4 sec of normal range)** → factor deficiency
  - Order specific factor assays based on PT vs PTT pattern
• **Does NOT correct** → inhibitor present
  - Could be drug (heparin, DOAC), lupus anticoagulant, or specific factor inhibitor (e.g., acquired hemophilia)

**Incubation (37°C × 1-2 hours) distinguishes:** [4]
• **Lupus anticoagulant** — immediate non-correction, no further worsening with incubation; often paradoxically associated with thrombosis, not bleeding
• **Specific factor inhibitor** (acquired hemophilia A is most common — anti-VIII) — initial correction or partial correction, with progressive non-correction over incubation (time-dependent inhibitor)

**Workflow when inhibitor suspected:** [4]
• Hexagonal phase / dilute Russell viper venom test (dRVVT) for lupus AC
• Bethesda assay for factor VIII inhibitor titer
• Hematology consult — acquired hemophilia A is a bleeding emergency in older adults

**Pearl:** Heparin contamination is the most common cause of a non-correcting PTT mixing study in the hospital. Always check for line draw contamination first. [4]`,citation:[4],calculatorLinks:[{id:"coag-mixing-study",label:"Mixing Study Interpreter"}],next:"coag-factor-assays",summary:"Mix 1:1 patient + normal plasma; corrects = factor deficiency, doesn't correct = inhibitor; incubation distinguishes lupus AC (immediate) vs factor inhibitor (time-dependent)"},{id:"coag-factor-assays",type:"info",module:2,title:"Factor Assays — Targeted Testing",body:`**Send specific factor levels based on the pattern:** [2][4]

**Isolated PT prolonged (corrects with mixing):**
• Factor VII assay (most specific to extrinsic pathway)
• Mild factor V or X deficiency can also present this way

**Isolated aPTT prolonged (corrects with mixing):**
• Factor VIII (hemophilia A, vWD type 2N or severe type 3)
• Factor IX (hemophilia B / Christmas disease)
• Factor XI (Rosenthal syndrome — Ashkenazi Jewish predominance)
• Factor XII deficiency — does NOT cause bleeding

**Both prolonged (corrects):**
• Factor V, X, II (prothrombin), or fibrinogen deficiency
• Severe vitamin K deficiency (factors II, VII, IX, X all low)

**Special tests:** [4]
• **vWF antigen + ristocetin cofactor activity** (or vWF activity assay) for vWD — most common inherited bleeding disorder, often with normal PTT
• **Factor XIII assay** for normal PT/PTT but bleeding (poor wound healing, umbilical stump bleeding)
• **Platelet function testing (PFA-100, light transmission aggregometry)** for suspected platelet dysfunction

**Acquired vs congenital clue:** [2]
• Single isolated factor very low (e.g., VIII <1%) with adult onset → think inhibitor (acquired hemophilia)
• Multiple factor deficiency → liver disease or vitamin K deficiency`,citation:[2,4],next:"coag-doac-detection",summary:"Targeted assays by pattern: PT only = VII; PTT only = VIII/IX/XI; both = V/X/II/fibrinogen; vWD needs vWF antigen + activity; XIII for normal coags + bleeding"},{id:"coag-doac-detection",type:"info",module:2,title:"DOAC Detection & Monitoring",body:`**DOACs (direct oral anticoagulants) cause confusing coag panels. Know what they affect:** [5]

| Drug | PT | aPTT | TT | Anti-Xa | Best test |
|------|-----|------|-----|---------|-----------|
| Apixaban | Variable | Variable | Normal | Elevated | Drug-specific anti-Xa |
| Rivaroxaban | Often prolonged | Variable | Normal | Elevated | Drug-specific anti-Xa, PT can screen |
| Edoxaban | Prolonged | Variable | Normal | Elevated | Drug-specific anti-Xa |
| Dabigatran | Variable | Prolonged | **Markedly prolonged** | Normal | dTT or ecarin clotting time; **TT very sensitive — normal TT rules out clinically significant dabigatran** |
| Warfarin | Prolonged (INR) | Variable | Normal | Normal | INR |
| Heparin (UFH) | Variable | Prolonged | Prolonged | Anti-Xa heparin assay | Anti-Xa or aPTT |
| LMWH | Normal | Variable | Variable | Elevated | Anti-Xa LMWH |

**Rule of thumb in the ED:** [5]
• **Normal TT essentially rules out clinically significant dabigatran**
• **Drug-specific anti-Xa** is the gold standard for FXa-DOACs but turnaround is often slow
• **PT is sometimes useful** as a screen for rivaroxaban/edoxaban (less so apixaban)
• In an actively bleeding patient with unknown drug, presume the worst and reverse based on history`,citation:[5],next:"coag-viscoelastic",summary:"TT very sensitive for dabigatran (normal TT rules out); anti-Xa is gold standard for FXa-DOACs; PT screens for rivaroxaban/edoxaban; warfarin = INR"},{id:"coag-viscoelastic",type:"info",module:2,title:"Viscoelastic Testing — TEG / ROTEM",body:`**TEG and ROTEM measure global clot formation, strength, and lysis in real time.** [6][10]

**Where it shines:** [6][10]
• Trauma resuscitation (goal-directed product replacement)
• Cardiac surgery, liver transplant
• Postpartum hemorrhage
• Suspected hyperfibrinolysis (LY30 >3% on TEG → give TXA)
• Distinguishing factor deficiency vs platelet dysfunction vs fibrinogen problem at the bedside

**Key parameters (TEG):** [6]

| Parameter | What it measures | Treatment if abnormal |
|-----------|------------------|------------------------|
| **R time** | Time to initial clot (factor function) | Prolonged → FFP / PCC |
| **K / α-angle** | Clot kinetics (fibrinogen, platelets) | Slow → cryo or fibrinogen |
| **MA (max amplitude)** | Clot strength (platelets + fibrinogen) | Low → platelets |
| **LY30** | % lysis at 30 min | >3% → tranexamic acid |

**ROTEM equivalents:** [6]
• EXTEM/INTEM CT = R time
• MCF = MA
• ML = LY30
• FIBTEM specifically measures fibrinogen contribution

**Limitations:** [6]
• Not sensitive to anticoagulants (especially DOACs)
• Operator and platform dependent
• Less validated outside trauma/surgical settings`,citation:[6,10],next:"coag-platelet-function",summary:"TEG/ROTEM: R = factors → FFP; K/α = fib/plt → cryo; MA = strength → plt; LY30 >3% = hyperfibrinolysis → TXA; not sensitive to DOACs",skippable:!0},{id:"coag-platelet-function",type:"info",module:2,title:"Platelet Function Tests",body:`**When platelet count is normal but the patient bleeds, suspect platelet dysfunction:** [2]

**Acquired causes (much more common than congenital):** [2]
• **Aspirin / NSAIDs** — irreversible (ASA) or reversible (NSAID) COX inhibition
• **P2Y12 inhibitors** — clopidogrel, prasugrel, ticagrelor
• **Uremia** — most reversible cause; consider dialysis, DDAVP, conjugated estrogens, cryoprecipitate
• **Cardiopulmonary bypass** — transient post-op dysfunction
• **Liver disease** — multifactorial
• **Myeloproliferative disorders** (ET, PV) — paradoxical bleeding + thrombosis
• **Paraproteinemia** (myeloma, MGUS) — coats platelets

**Congenital (rare):** Glanzmann thrombasthenia, Bernard-Soulier, storage pool disease.

**Tests:** [2]
• **PFA-100 (closure time)** — quick screen, sensitive to ASA, vWD; not sensitive to clopidogrel
• **Light transmission aggregometry (LTA)** — gold standard for congenital and antiplatelet effect; specialized lab
• **VerifyNow / Multiplate** — point-of-care, drug-specific (ASA, P2Y12, GPIIb/IIIa)
• **vWF antigen + activity + factor VIII** — if vWD suspected

**Pearl:** [2]
• **Bleeding time is obsolete** — operator dependent, poor reproducibility, do not order
• Do NOT transfuse platelets for an intracranial hemorrhage managed nonoperatively in a patient on aspirin or a P2Y12 inhibitor with platelet count >100 × 10⁹/L (2025 AABB/ICTMG; PATCH showed harm in spontaneous ICH). Platelet transfusion may be considered if the patient needs emergency neurosurgery`,citation:[2],next:"coag-isolated-pt",summary:"Plt dysfunction: ASA/NSAIDs, P2Y12 inhibitors, uremia (DDAVP/dialysis), liver, MPN, paraprotein; PFA-100 screens, LTA gold standard, bleeding time is obsolete",skippable:!0},{id:"coag-isolated-pt",type:"info",module:3,title:"Isolated PT Prolonged",body:`**Differential — order from most to least common in adults:** [2][4]

**1. Warfarin or vitamin K antagonist** — check med list and INR
• Treat with vitamin K ± 4F-PCC per bleeding severity ([Vitamin K Pathway](#/info/coag-vitk-pathway))

**2. Vitamin K deficiency (early)** — factor VII has shortest half-life (~6 h), so it falls first
• Common in malabsorption, prolonged antibiotic use, malnutrition, biliary obstruction
• Treatment: [Vitamin K Pathway](#/info/coag-vitk-pathway)

**3. Mild liver disease** — synthetic dysfunction may show isolated PT first
• Factor V usually preserved early; fibrinogen often normal until late
• Confirm with factor V/VIII (FVIII normal/elevated in pure liver, low in DIC)

**4. Factor VII deficiency** — rare congenital; isolated low FVII assay

**5. Rivaroxaban / edoxaban** — drug effect, not disease

**Workflow:** [2]
• Stop offending drug if possible
• Vitamin K 10 mg IV or PO if deficiency suspected (response in 6-24 h confirms)
• Mixing study + factor VII level if no clear cause
• Hematology consult if congenital deficiency or persistent unexplained PT prolongation`,citation:[2,4],next:"coag-isolated-ptt",summary:"Isolated PT: warfarin > early vitamin K def (FVII falls first) > mild liver > congenital FVII def > rivaroxaban/edoxaban"},{id:"coag-isolated-ptt",type:"info",module:3,title:"Isolated aPTT Prolonged",body:`**Differential — split by mixing study:** [2][4]

**Mixing study CORRECTS (factor deficiency):**
• **Hemophilia A** (factor VIII) — X-linked, males; deep tissue/joint bleeds
• **Hemophilia B** (factor IX) — X-linked, males; clinically indistinguishable from A
• **Factor XI deficiency** — autosomal recessive, mild bleeding, common in Ashkenazi Jews
• **Factor XII deficiency** — does NOT cause bleeding (lab finding only); often a contact-pathway issue
• **Severe vWD** (low factor VIII because vWF carries it)

**Mixing study DOES NOT correct (inhibitor):**
• **Heparin contamination** — most common cause of non-correcting PTT in the hospital; check for line draw contamination
• **Therapeutic heparin or argatroban / bivalirudin**
• **Lupus anticoagulant** — immediate non-correction; paradoxically associated with thrombosis (NOT bleeding)
• **Acquired hemophilia A** (anti-FVIII) — older adults, post-partum; **bleeding emergency**, hematology stat consult
• **Dabigatran** — TT markedly prolonged confirms

**Workflow:** [4]
• Always rule out heparin contamination (re-draw from clean site)
• Check med list and history
• Mixing study with incubation if inhibitor suspected
• Specific factor assays based on suspected deficiency
• Lupus AC workup (dRVVT, hexagonal phase)`,citation:[2,4],next:"coag-both-prolonged",summary:"Isolated PTT: corrects = hemophilia A/B, FXI def, vWD; doesn't correct = heparin contam, lupus AC (thrombotic!), acquired hem A (emergency), dabigatran"},{id:"coag-both-prolonged",type:"info",module:3,title:"Both PT + aPTT Prolonged",body:`**Differential:** [2][4]

**1. Severe vitamin K deficiency** — factors II, VII, IX, X all low
• Treatment: vitamin K 10 mg IV; PCC if active bleeding

**2. Liver failure** — multifactorial deficiency including fibrinogen
• Factor VIII normal or elevated (acute phase) — distinguishes from DIC
• Treatment: target underlying cause; FFP/cryo if bleeding

**3. Disseminated intravascular coagulation (DIC)** — see [DIC tree](#/tree/dic)
• Low fibrinogen, high D-dimer, schistocytes; trigger present

**4. Supratherapeutic anticoagulation** — heparin + warfarin overlap, DOAC overdose, multiple agents

**5. Common-pathway factor deficiency** — factor V, X, II (prothrombin) — rare congenital or acquired (amyloid → factor X deficiency)

**6. Massive transfusion / dilutional coagulopathy** — RBC alone without product replacement

**7. Severe hypofibrinogenemia** (<1 g/L) — congenital, DIC, primary fibrinolysis, snake envenomation

**Differentiating clues:** [2]
• Factor VIII level: normal/high in liver disease, often low in DIC — DIC also has low fibrinogen + high D-dimer
• Vitamin K trial (10 mg IV): rapid PT correction in 6-24 h confirms vitamin K deficiency
• Fibrinogen + D-dimer + smear (schistocytes) → DIC vs liver`,citation:[2,4],next:"coag-thrombocytopenia-bleeding",summary:"Both prolonged: severe VK def, liver failure, DIC, supratherapeutic anticoag, common-pathway def, massive transfusion, hypofibrinogenemia; FVIII + fibrinogen + smear differentiate"},{id:"coag-thrombocytopenia-bleeding",type:"info",module:3,title:"Thrombocytopenia with Bleeding",body:`[Platelet Disorder Quick-Jump](#/info/coag-plt-jump)

**Bleeding from low platelets is mucocutaneous:** petechiae, purpura, mucosal bleeding, menorrhagia. [2]

**Differential by mechanism:** [2][4][7][9]

**Decreased production (marrow):**
• Aplastic anemia, MDS, leukemia, marrow infiltration
• Chemotherapy, radiation
• B12/folate deficiency
• Viral suppression (HIV, hepatitis, CMV, parvovirus)

**Increased destruction (immune):**
• **ITP** — isolated thrombocytopenia, no other cytopenias; treat with steroids ± IVIG
• **Drug-induced (DITP)** — heparin, quinine, vancomycin, sulfa, abciximab, etc.
• **Post-transfusion purpura**
• **Evans syndrome** (ITP + AIHA)

**Increased destruction (non-immune / consumption):**
• **DIC** — see [DIC tree](#/tree/dic)
• **TTP / HUS** — see [TTP tree](#/tree/ttp); MAHA + thrombocytopenia
• **HIT** — see Module 5
• **Mechanical (intra-aortic balloon, ECMO)**

**Sequestration:** Hypersplenism (cirrhosis, portal hypertension)

**Dilutional:** Massive transfusion

**Workup pearls:** [2]
• **Always look at the smear** — schistocytes change everything
• Isolated thrombocytopenia in a well patient → likely ITP (diagnosis of exclusion)
• Thrombocytopenia + AKI + neuro → TTP until proven otherwise
• Thrombocytopenia after heparin exposure → calculate 4Ts, send anti-PF4`,citation:[2,4,7,9],next:"coag-mucosal-bleeding-pattern",summary:"Thrombocytopenia: production (marrow), destruction (ITP, DITP, DIC, TTP, HIT), sequestration (spleen), dilution; smear + 4Ts + ADAMTS13 differentiate"},{id:"coag-mucosal-bleeding-pattern",type:"info",module:3,title:"Mucosal Bleeding Pattern",body:`**Mucocutaneous bleeding (epistaxis, gum, GI, GU, menorrhagia, petechiae) suggests platelet or vWF problem:** [2]

**Most common: von Willebrand disease (vWD)** [11]
• Most common inherited bleeding disorder (1% population, ~1 in 1000 symptomatic)
• Three types:
  - **Type 1** (most common, 75%) — partial quantitative deficiency; mild-moderate bleeding
  - **Type 2** (20%) — qualitative defect; subtypes 2A, 2B, 2M, 2N
  - **Type 3** (rare, severe) — near-absent vWF; phenotype like severe hemophilia
• Workup: vWF antigen, vWF activity (ristocetin cofactor), factor VIII, multimer analysis
• Treatment:
  - **DDAVP** 0.3 mcg/kg IV/SC for type 1 and some type 2
  - **vWF/FVIII concentrate (Humate-P, Wilate)** for type 3, bleeding type 2, surgery
  - **Tranexamic acid** for mucosal bleeding (oral, GI, dental, menorrhagia)
  - **Avoid DDAVP** in type 2B (causes thrombocytopenia)

**Other mucosal bleeding causes:** [2]
• Acquired vWS (lymphoproliferative disorders, aortic stenosis — Heyde syndrome, mechanical assist devices)
• Platelet dysfunction (drugs, uremia, MPN)
• Severe thrombocytopenia
• Hereditary hemorrhagic telangiectasia (HHT / Osler-Weber-Rendu) — mucocutaneous telangiectasia, recurrent epistaxis
• Vascular fragility (Ehlers-Danlos, scurvy, steroid use)`,citation:[2,11],next:"coag-deep-tissue-bleeding-pattern",summary:"Mucosal bleeding = platelet or vWF problem; vWD is most common inherited; DDAVP for type 1, factor concentrates for severe; TXA for mucosal/menorrhagia"},{id:"coag-deep-tissue-bleeding-pattern",type:"info",module:3,title:"Deep Tissue / Joint Bleeding",body:`**Hemarthrosis, muscle hematoma, intracranial bleed, retroperitoneal bleed → factor deficiency.** [2]

**Hemophilia A (factor VIII deficiency)** [2]
• X-linked recessive — males almost exclusively; rare carrier symptoms
• 80% of hemophilias
• Severity by FVIII level: severe <1%, moderate 1-5%, mild >5-40%
• Treatment:
  - Recombinant factor VIII concentrate — 50 IU/kg for major bleed (raises level by ~100%); each unit/kg raises FVIII by ~2%
  - **Emicizumab** for prophylaxis (not for acute bleeding)
  - **DDAVP** can boost endogenous FVIII in mild hemophilia A (raises 2-5×)
  - **Tranexamic acid** as adjunct for mucosal bleeding

**Hemophilia B (factor IX, Christmas disease)** [2]
• X-linked recessive, ~20% of hemophilias
• Treatment: recombinant factor IX 100 IU/kg for major bleed; each unit/kg raises FIX by ~1%

**Acquired hemophilia A (autoantibody to FVIII)** [2]
• Older adults, postpartum, malignancy, autoimmune disease
• **Spontaneous deep tissue bleeding in a previously well adult**
• Isolated PTT prolongation, mixing study fails to correct, Bethesda titer confirms
• Treatment: **bypassing agents** (FEIBA, recombinant FVIIa) for bleeding; immunosuppression to eradicate inhibitor
• **Bleeding emergency** — hematology stat consult

**Other deep tissue causes:** [2]
• Severe vitamin K deficiency or warfarin overdose
• DOAC overdose (especially FXa inhibitors)
• Severe DIC
• Anatomic — pseudoaneurysm, AVM

**Pearl:** A patient on apixaban with retroperitoneal bleed needs urgent FXa-DOAC reversal — see Module 4. [12]`,citation:[2,12],next:"coag-reversible-overview",summary:"Deep tissue bleed = factor problem; hemophilia A (VIII) > B (IX); acquired hem A is emergency in older adults; bypass agents (FEIBA, rFVIIa) + immunosuppression"},{id:"coag-reversible-overview",type:"info",module:4,title:"Reversible Treatments — Overview",body:`**Match the treatment to the defect:** [4][7]

| Defect | First-line treatment |
|--------|----------------------|
| Vitamin K deficiency / warfarin | Vitamin K ± 4F-PCC if bleeding |
| Heparin | Protamine sulfate |
| Dabigatran | Idarucizumab |
| Apixaban / rivaroxaban / edoxaban | 4F-PCC (andexanet alfa no longer marketed in the US) |
| Fondaparinux / argatroban / bivalirudin | Supportive — no specific reversal; consider 4F-PCC if life-threatening |
| Low fibrinogen + bleeding | Cryoprecipitate or fibrinogen concentrate |
| Thrombocytopenia + bleeding | Platelet transfusion |
| Factor VIII deficiency (hem A) | Recombinant FVIII or DDAVP (mild) |
| Factor IX deficiency (hem B) | Recombinant FIX or 4F-PCC |
| vWD | DDAVP (type 1) or vWF/FVIII concentrate |
| Acquired hemophilia A | Bypassing agents (FEIBA, rFVIIa) |
| Hyperfibrinolysis | Tranexamic acid |
| Uremic platelet dysfunction | DDAVP, dialysis, conjugated estrogens, cryo |

**Cross-link to dedicated tree:** [Anticoagulation Reversal](#/tree/anticoag-reversal) covers warfarin, heparin, DOAC reversal in depth.

**Pearl:** [12]
• Always ask what the last dose was and when. Drug effect lingers proportional to half-life.
• Renal function matters — DOAC and LMWH effects prolonged in CKD.`,citation:[4,7,12],next:"coag-vit-k",summary:"Match defect to treatment: vitK→vitK+PCC, heparin→protamine, dabig→idaru, FXa-DOAC→4F-PCC (andexanet no longer marketed in US), low fib→cryo, low plt→plt, hem A→FVIII, vWD→DDAVP/concentrate"},{id:"coag-vit-k",type:"info",module:4,title:"Vitamin K Pathway & Reversal",body:`[Vitamin K Pathway Overlay](#/info/coag-vitk-pathway)

**Vitamin K-dependent factors: II, VII, IX, X (and protein C, S).** [4]

**Half-lives (longest to shortest):**
• Factor II (prothrombin) — 60 h
• Factor X — 40 h
• Factor IX — 24 h
• Factor VII — 6 h ← **falls first in vitamin K deficiency**

**Causes of vitamin K deficiency:** [4]
• Warfarin or vitamin K antagonist
• Malabsorption (cystic fibrosis, IBD, biliary obstruction, pancreatic insufficiency)
• Prolonged broad-spectrum antibiotic use (kills gut flora that produce vitamin K)
• Malnutrition / starvation
• Newborn (give vitamin K 1 mg IM at birth)

**Treatment:** [4]
• **No bleeding, INR <4.5:** hold warfarin; recheck
• **No bleeding, INR 4.5-10:** hold; vitamin K 1-2.5 mg PO if high bleeding risk
• **No bleeding, INR >10:** hold; vitamin K 2.5-5 mg PO
• **Major bleeding (INR ≥2):** vitamin K 10 mg IV slow + 4F-PCC 25-50 units/kg by INR (table below). Minor bleeding: hold warfarin ± vitamin K; no PCC
• **Life-threatening bleed:** 4F-PCC + vitamin K immediately, hold further warfarin

**4F-PCC dosing (Kcentra):** [12]
• INR 2-4: 25 units/kg (max 2500)
• INR 4-6: 35 units/kg (max 3500)
• INR >6: 50 units/kg (max 5000)

**FFP alternative if PCC unavailable:** 15-30 mL/kg, but slower onset and volume burden. [12]

**Cross-link:** Full reversal pathway in [Anticoagulation Reversal tree](#/tree/anticoag-reversal).`,citation:[4,12],next:"coag-pcc-vs-ffp",summary:"VitK factors II/VII/IX/X; FVII falls first (6h); active bleed → vitK 10mg IV + 4F-PCC (fixed 1000 IU per PROPER-3, or INR-tiered 25-50 u/kg); FFP if PCC unavailable"},{id:"coag-pcc-vs-ffp",type:"info",module:4,title:"PCC vs FFP — When to Choose",body:`**4F-PCC (Kcentra) is preferred over FFP for warfarin reversal in major bleeding:** [12]

| Feature | 4F-PCC | FFP |
|---------|--------|------|
| Onset | 10-30 min | Hours |
| Volume | 100-200 mL | 800-1200 mL (15 mL/kg × 70 kg) |
| INR correction | Reliable | Often partial |
| TRALI / TACO risk | Low | Higher |
| Cost | High | Low |
| Thrombosis risk | ~7% (6.8% pooled in label RCTs; boxed warning) | Similar (7.1% pooled in the same RCTs) |
| Vitamin K co-administration | Required | Required |

**Use FFP when:** [12]
• 4F-PCC unavailable
• Multiple factor deficiency (e.g., DIC, liver failure with bleeding)
• Cost or formulary constraints
• Volume not a concern

**Use 4F-PCC when:** [12]
• Warfarin reversal in major bleed
• FXa-DOAC bleeding (off-label, 50 units/kg)
• Volume-restricted (CHF, ARDS, pediatric)
• Need rapid reversal

**3-Factor PCC:** Available in some centers; lacks factor VII; less effective for warfarin reversal — supplement with low-dose recombinant FVIIa or FFP if used.

**Activated PCC (FEIBA):** Higher thrombosis risk; reserved for hemophilia with inhibitors or as bypass agent.

**Cross-link:** Detailed dosing tables in [Anticoagulation Reversal tree](#/tree/anticoag-reversal).`,citation:[12],next:"coag-cryo-fibrinogen",summary:"4F-PCC > FFP for warfarin reversal: faster onset (10-30 min), lower volume, more reliable INR correction; FFP if PCC unavailable or multifactorial"},{id:"coag-cryo-fibrinogen",type:"info",module:4,title:"Cryoprecipitate & Fibrinogen Concentrate",body:`**Fibrinogen replacement is essential when fibrinogen <1.5-2 g/L with bleeding.** [10][12]

**Cryoprecipitate:** [12]
• Each unit (5-10 mL) contains ~150-250 mg fibrinogen, plus FVIII, vWF, FXIII, fibronectin
• Standard dose: **10 units (1 pool ≈ 5 units) raises adult fibrinogen by 0.5-1 g/L**
• Or 0.06 units/kg
• Recheck fibrinogen 30-60 min post-infusion

**Fibrinogen concentrate (RiaSTAP / Fibryga):** [10][12]
• Pathogen-reduced, volume-sparing alternative
• 25-100 mg/kg IV (typical 4 g for 70 kg)
• No need for thawing or ABO matching
• Available in many trauma centers

**Indications by setting:** [10][12]
• **Trauma (TIC):** target fibrinogen ≥1.5-2 g/L
• **Postpartum hemorrhage:** target ≥2 g/L (pregnant baseline 4-6 g/L)
• **APL DIC:** target ≥1.5-2 g/L (some experts ≥2)
• **Cardiac surgery / liver transplant:** target ≥1.5 g/L
• **Hyperfibrinolysis on TEG (LY30 >3%):** consider with TXA

**Pearl:** [10]
• Fibrinogen normalizes last in DIC — do not stop monitoring on platelet recovery alone
• Pregnant baseline is 4-6 g/L, so a "normal" 2.5 g/L in pregnancy is actually a major drop and indicates significant consumption`,citation:[10,12],next:"coag-doac-reversal",summary:"Cryo 10 units (or 0.06 u/kg) raises fibrinogen 0.5-1 g/L; fibrinogen concentrate 25-100 mg/kg is volume-sparing alternative; OB target ≥2 g/L"},{id:"coag-doac-reversal",type:"info",module:4,title:"DOAC Reversal",body:`[DOAC Reversal Selector](#/calculator/coag-doac-reversal)

**Use the toolbar calculator to pick reversal agent based on drug + last dose timing + bleeding severity.** [12][14][15]

**Dabigatran (direct thrombin inhibitor):** [12][15]
• **Idarucizumab (Praxbind)** 5 g IV (two 2.5 g vials) — full reversal in minutes, RE-VERSE AD trial confirmed efficacy
• Hemodialysis can also remove dabigatran (dialyzable, ~60% protein-bound)
• 4F-PCC is NOT effective for dabigatran

**FXa inhibitors (apixaban, rivaroxaban, edoxaban):** [12][14]
• **4-factor PCC** is the US option (andexanet alfa is no longer marketed in the US)
• **Andexanet alfa** — NOT marketed in the US (sales ended 12/22/2025); where available outside the US only — recombinant decoy FXa
  - **High dose** (apixaban >5 mg or rivaroxaban >10 mg within 8 h, or edoxaban >30 mg): 800 mg bolus + 8 mg/min × 2 hours
  - **Low dose** otherwise: 400 mg bolus + 4 mg/min × 2 hours
  - ANNEXA-I trial (2024) enrolled only FXa-inhibitor-associated intracerebral hemorrhage, not other major bleeding; hemostatic efficacy was better than usual care but thrombosis was more frequent (14.6% vs 6.9%; thrombosis-related death at day 30 2.5% vs 0.9%). FDA (12/18/2025) judged the risks to outweigh the benefits
• **4F-PCC 50 units/kg IV** (off-label; max units per prescribing information): the US reversal option for FXa-inhibitor major bleeding now that andexanet is no longer marketed
• Activated charcoal if last dose <2 hours and patient stable

**LMWH (enoxaparin, dalteparin):** [12]
• Protamine sulfate partially reverses (~60%); 1 mg per 1 mg enoxaparin if dose <8 h ago, half dose if 8-12 h

**Fondaparinux:** No specific reversal. Consider 4F-PCC 50 units/kg or rFVIIa for life-threatening bleeding.

**UFH:** Protamine 1 mg per 100 units of heparin given in last 2-3 hours; max 50 mg per dose.

**Cross-link:** [Anticoagulation Reversal tree](#/tree/anticoag-reversal) for full dosing tables and decision trees.`,citation:[12,14,15],calculatorLinks:[{id:"coag-doac-reversal",label:"DOAC Reversal Selector"}],next:"coag-platelet-transfusion",summary:"Dabig→idarucizumab 5g IV (RE-VERSE AD); FXa-DOAC→4F-PCC 25-50 units/kg (off-label; higher end for life-threatening or intracranial bleeding; per institutional protocol; andexanet no longer marketed in US); LMWH→protamine partial; UFH→protamine 1mg per 100u"},{id:"coag-platelet-transfusion",type:"info",module:4,title:"Platelet Transfusion Thresholds",body:`**Threshold depends on the bleeding scenario:** [12]

| Setting | Platelet target |
|---------|-----------------|
| Active bleeding | **≥50 × 10⁹/L** |
| ICH / TBI / neuraxial procedure / neurosurgery | **≥100 × 10⁹/L** |
| Pre-procedure (LP, central line, surgery) | ≥50 × 10⁹/L |
| Stable non-bleeding ICU | ≥20 × 10⁹/L (prophylaxis) |
| Stable outpatient hem-onc | ≥10 × 10⁹/L |

**Dose:** [12]
• 1 apheresis unit (or 1 pool of pooled platelets) raises adult count by ~30-50 × 10⁹/L
• Recheck count 10-60 min post-transfusion
• Refractoriness: <10 × 10⁹/L rise on two consecutive transfusions
  - Consider HLA-matched, ABO-compatible, fresh platelets
• Use leukoreduced platelets to reduce CMV transmission, alloimmunization, febrile reactions

**Special situations:** [2][12]
• **ITP** — avoid prophylactic platelet transfusion; reserve for severe bleeding (gives transient effect; treat with steroids/IVIG)
• **HIT** — **do NOT transfuse platelets** unless life-threatening bleeding (paradoxically can worsen thrombosis)
• **TTP** — avoid platelet transfusion unless life-threatening bleeding (may worsen thrombotic microangiopathy)
• **Aspirin / P2Y12 inhibitor with intracranial bleed** — platelet transfusion controversial (PATCH trial showed harm in spontaneous ICH on antiplatelet); consider in surgical setting
• **Uremia** — DDAVP first; cryoprecipitate, conjugated estrogens, dialysis are alternatives

**Pearl:** [2]
• "Treat the patient, not the number" — a stable patient with platelets of 8 may need observation; an actively bleeding patient with platelets of 60 may need transfusion`,citation:[2,12],next:"coag-thrombosis-pattern",summary:"Plt transfusion: ≥50 if bleed, ≥100 if ICH/neurax, ≥20 ICU prophy, ≥10 stable; AVOID in TTP/HIT/ITP unless life-threatening; PATCH trial harm in ICH on antiplatelet"},{id:"coag-thrombosis-pattern",type:"info",module:5,title:"Thrombotic Pattern Recognition",body:`[Hypercoag Workup Lookup](#/info/coag-thrombophilia-panel)

**Distinguish provoked vs unprovoked thrombosis:** [3][13]

**Provoked (transient risk factor present):**
• Surgery / trauma / immobilization (within 3 months)
• Pregnancy / postpartum / OCP / HRT
• Active malignancy
• Hospitalization with reduced mobility
• Long-haul travel + risk
→ **Treat 3 months anticoagulation, do NOT routinely test for thrombophilia**

**Unprovoked or "high-risk" features that warrant thrombophilia evaluation:** [13]
• Age <50 at first VTE
• Recurrent VTE (especially without provoking factor)
• Unusual sites (cerebral, splanchnic, mesenteric, hepatic, renal vein)
• Strong family history (first-degree relative with VTE)
• Recurrent pregnancy loss
• VTE despite therapeutic anticoagulation
• Skin necrosis with warfarin (suggests protein C deficiency)
• Arterial thrombosis at young age (suggests APS)

**Workup principle:** [13]
• Don't test acutely (thrombosis itself, anticoagulation, and acute illness all alter thrombophilia panels)
• Test 4-6 weeks after stopping anticoagulation, if results would change management
• Most testing does NOT change duration of anticoagulation in most patients`,citation:[3,13],next:"coag-acquired-thrombophilia",summary:"Provoked → 3 mo anticoag, no testing; unprovoked + young/recurrent/unusual site/family hx → thrombophilia workup 4-6 wk after stopping anticoag"},{id:"coag-acquired-thrombophilia",type:"info",module:5,title:"Acquired Thrombophilias",body:`**Antiphospholipid syndrome (APS)** is the most clinically important acquired thrombophilia. [13]

**Diagnosis (Sapporo criteria, revised 2006):** [13]
• **Clinical:** vascular thrombosis (any site) OR pregnancy morbidity (recurrent loss, late fetal death, severe preeclampsia/IUGR)
• **Lab (≥1 positive on 2 occasions ≥12 weeks apart):**
  - Lupus anticoagulant (dRVVT, hexagonal phase, mixing study fails to correct)
  - Anti-cardiolipin IgG/IgM (high titer)
  - Anti-β2-glycoprotein-I IgG/IgM (high titer)
• **Triple positivity** = highest thrombosis risk

**Management:** [13]
• Lifelong anticoagulation with warfarin (target INR 2-3, or 3-4 in arterial/recurrent disease)
• **Avoid DOACs in triple-positive APS** (TRAPS, RAPS trials showed inferior outcomes)
• Catastrophic APS (CAPS) — multi-organ thrombosis, mortality 50% — needs anticoagulation + steroids + plasmapheresis ± rituximab

**Other acquired thrombophilias:** [13]
• **Cancer (Trousseau syndrome)**: solid tumors, especially adenocarcinoma; DOAC (apixaban, edoxaban or rivaroxaban) suggested over LMWH for the first 3-6 months, DOAC or LMWH for initial and long-term treatment (ASH 2021)
• **Heparin-induced thrombocytopenia (HIT)** — see [HIT node](#/node/coag-hit)
• **Paroxysmal nocturnal hemoglobinuria (PNH)** — Coombs-negative hemolysis + thrombosis (especially splanchnic)
• **Myeloproliferative neoplasms** (PV, ET, MF) — JAK2 mutation, paradoxical bleeding + thrombosis
• **Nephrotic syndrome** — loss of antithrombin in urine
• **Severe infection / sepsis** — see [DIC tree](#/tree/dic)`,citation:[13],next:"coag-inherited-thrombophilia",summary:"APS = clinical event + lab (lupus AC, anti-cardiolipin, anti-β2GP-I) ×2 ≥12wk apart; triple-positive = highest risk; warfarin (NOT DOAC); also Trousseau, HIT, PNH, MPN, nephrotic"},{id:"coag-inherited-thrombophilia",type:"info",module:5,title:"Inherited Thrombophilias",body:`**Five major inherited thrombophilias — most patients with VTE do NOT need testing:** [13]

| Defect | Frequency (in VTE cohorts) | Risk increase |
|--------|------------------------------|----------------|
| Factor V Leiden (heterozygous) | 5-10% population, 20-50% of VTE patients | 3-8× |
| Factor V Leiden (homozygous) | 1 in 5000 | 50-80× |
| Prothrombin G20210A | 2-4% population | 2-3× |
| Protein C deficiency | 0.2-0.5% | 7-10× |
| Protein S deficiency | 0.1-0.5% | 5-10× |
| Antithrombin deficiency | 0.02% | 25-50× |

**Who to test:** [13]
• Unprovoked VTE before age 50
• Recurrent unprovoked VTE
• VTE in unusual location (splanchnic, cerebral)
• Strong family history (first-degree relative <50 with VTE)
• Warfarin-induced skin necrosis (suspect protein C deficiency)
• Purpura fulminans in newborn (homozygous protein C or S deficiency)

**When NOT to test:** [13]
• Acute thrombosis (factor V Leiden genotype is OK; functional protein C, S, AT levels are altered)
• While on anticoagulation (warfarin lowers protein C/S; heparin lowers AT)
• Test 4-6 weeks after stopping anticoagulation
• Provoked VTE (results don't change management)

**Management implications:** [13]
• Most heterozygous defects don't change duration of anticoagulation
• Homozygous FVL or compound heterozygotes may warrant longer/lifelong anticoagulation
• Family screening sometimes appropriate (especially severe defects)
• Pregnancy prophylaxis decisions in symptomatic carriers`,citation:[13],next:"coag-when-to-test",summary:"FV Leiden (most common, 3-8× risk), prothrombin G20210A, protein C/S, antithrombin def; test only if unprovoked + young/recurrent/unusual; not during acute event or on anticoag"},{id:"coag-when-to-test",type:"info",module:5,title:"When (and When NOT) to Test",body:`**Thrombophilia testing rarely changes management. Consider these questions before ordering:** [13]

**Will a positive result change duration of anticoagulation?**
• Most heterozygous defects → no change
• Homozygous, compound heterozygotes, APS, antithrombin deficiency → may warrant longer/lifelong

**Will it identify family members at risk?**
• Yes for severe defects (homozygous, antithrombin deficiency)
• Less so for common heterozygous mutations

**Are timing and conditions optimal?** [13]

| Test | Affected by acute thrombosis? | Affected by anticoagulation? | Best time to send |
|------|------------------------------|------------------------------|--------------------|
| Factor V Leiden (genotype) | No | No | Anytime |
| Prothrombin G20210A | No | No | Anytime |
| Protein C activity | Decreased | Decreased by warfarin | 4-6 wk after stopping warfarin |
| Protein S activity | Decreased | Decreased by warfarin | 4-6 wk after stopping warfarin |
| Antithrombin activity | Decreased | Decreased by heparin | 4-6 wk after stopping heparin |
| Lupus anticoagulant | Variable; affected by anticoagulation | Falsely negative on heparin/warfarin | 4-6 wk after stopping; confirm at 12 wk |
| Anti-cardiolipin / anti-β2GP-I (IgG/IgM) | Generally not | Generally not | Confirm at 12 wk |

**Clinical pearl:** [13]
• In the ED, almost never order thrombophilia panels acutely
• Counsel patient and arrange outpatient hematology follow-up
• If acute APS suspected (catastrophic, recurrent), can send lupus AC and anti-cardiolipin while remembering they need confirmation`,citation:[13],next:"coag-hit",summary:"Test only when result changes management (duration of anticoag, family screening); time it 4-6 wk off anticoag; do NOT order routinely in ED",skippable:!0},{id:"coag-hit",type:"info",module:5,title:"Heparin-Induced Thrombocytopenia (HIT)",body:`**HIT is a paradoxical prothrombotic disorder caused by anti-PF4/heparin antibodies.** [7]

**4Ts pre-test probability:** [7]

| Feature | 0 | 1 | 2 |
|---------|---|---|---|
| **T**hrombocytopenia | <30% drop or nadir <10 | 30-50% drop or nadir 10-19 | >50% drop AND nadir ≥20 |
| **T**iming of plt fall | <4 days, no recent exposure | Consistent but unclear | 5-10 days from heparin start (or <1 day if recent exposure) |
| **T**hrombosis or other sequelae | None | Progressive thrombosis, skin lesion | New thrombosis, skin necrosis, anaphylactoid reaction |
| O**T**her cause | Definite | Possible | None |

**Score interpretation:** [7]
• **0-3** Low probability — HIT very unlikely; do not test routinely
• **4-5** Intermediate — stop heparin, send anti-PF4 ELISA, and start a non-heparin anticoagulant while waiting (therapeutic intensity; prophylactic intensity if high bleeding risk)
• **6-8** High — empirically stop heparin, start non-heparin anticoagulant; send anti-PF4 + serotonin release assay (SRA)

**Confirmation:** [7]
• Anti-PF4 ELISA — sensitive but not specific (low OD <1.0 essentially rules out)
• Serotonin release assay (SRA) — gold standard, functional assay

**Management when HIT suspected:** [7]
• **Stop ALL heparin** — including line flushes, LMWH, heparin-coated catheters
• **Do NOT transfuse platelets** unless life-threatening bleeding
• **Start non-heparin anticoagulant:**
  - **Argatroban** — direct thrombin inhibitor; renal-OK, hepatic dose adjust; preferred in liver-OK patients with renal failure
  - **Bivalirudin** — direct thrombin inhibitor; renal adjust
  - **Fondaparinux** — off-label but increasingly used
  - **DOACs** — emerging evidence (ASH 2024 guideline includes them)
• Continue alternative anticoagulation until platelets >150 × 10⁹/L AND patient stable
• Bridge to warfarin only after platelet recovery (warfarin alone in HIT can cause venous limb gangrene)
• Avoid heparin lifelong; document in chart

**Cross-link:** [Anticoagulation Reversal](#/tree/anticoag-reversal) covers detailed argatroban/bivalirudin dosing.`,citation:[7],next:"coag-liver-disease",summary:"4Ts: thrombocytopenia + timing (5-10d) + thrombosis + other; ≥4 = stop ALL heparin, NO platelet transfusion, start argatroban/bivalirudin/fondaparinux; bridge to warfarin only after plt >150",safetyLevel:"critical"},{id:"coag-liver-disease",type:"info",module:6,title:'Liver Disease — "Rebalanced" Hemostasis',body:`**Liver patients have a "rebalanced" coagulation system — abnormal labs do NOT reliably predict bleeding or clotting.** [8]

**The paradox:** [8]
• Decreased pro-coagulant factors (II, V, VII, IX, X, XI) → bleeding tendency
• Decreased anti-coagulant factors (protein C, S, antithrombin) → thrombotic tendency
• Decreased fibrinogen synthesis but elevated FVIII (acute phase, endothelial origin) → unclear net effect
• Thrombocytopenia (sequestration, decreased thrombopoietin, marrow suppression)
• Decreased plasmin → reduced fibrinolysis (sometimes hyper, sometimes hypo)

**Implications:** [8]
• **PT/INR does NOT correlate with bleeding risk in cirrhosis** — do not transfuse FFP just to "correct" labs in a non-bleeding patient
• **Patients with cirrhosis still develop VTE** — prophylaxis is appropriate when indicated
• **Restrictive transfusion strategy** for variceal bleed (Hgb target 7-8) reduces mortality

**Pre-procedure thresholds (current expert guidance):** [8]
• INR <2.5 generally adequate for most low-risk procedures (paracentesis, thoracentesis)
• Platelets >50 × 10⁹/L for most procedures
• Fibrinogen >1.5 g/L
• High-risk procedures (liver biopsy, intracranial): more conservative
• Viscoelastic testing (TEG/ROTEM) better predicts bleeding than PT/INR in cirrhosis

**Treatment when bleeding:** [8]
• Vitamin K 10 mg IV if cholestatic component
• Cryoprecipitate if fibrinogen <1.5 g/L
• Platelets if <50 × 10⁹/L and bleeding
• 4F-PCC instead of high-volume FFP if volume-restricted
• TXA: do NOT use for variceal bleeding (HALT-IT: no reduction in death from bleeding, more venous thromboembolism; EASL 2022, Baveno VII)
• Treat underlying cause (variceal banding, octreotide, antibiotics)`,citation:[8],next:"coag-pregnancy",summary:"Cirrhosis = rebalanced hemostasis: PT/INR does NOT predict bleeding; FFP not for labs alone; thresholds: INR <2.5, plt ≥50, fibrinogen ≥1.5; TEG > PT in cirrhosis"},{id:"coag-pregnancy",type:"info",module:6,title:"Pregnancy Coagulation Changes",body:`**Pregnancy is a hypercoagulable state with shifted reference ranges.** [3][12]

**Normal pregnancy changes:** [3]
• Fibrinogen rises to 4-6 g/L (vs 2-4 g/L non-pregnant)
• Factors VII, VIII, X, XII, vWF rise
• Protein S decreases (functional, due to estrogen)
• PAI-1, PAI-2 rise (decreased fibrinolysis)
• Net effect: 4-5× increased VTE risk vs non-pregnant

**Implications:** [3][12]
• **A "normal" fibrinogen of 2.5 g/L in pregnancy is actually a major drop** — indicates significant consumption (suggest ongoing PPH or DIC)
• **Treat fibrinogen <2 g/L** in obstetric DIC/PPH (vs <1.5 g/L in non-pregnant)
• **D-dimer rises with gestation** — limited utility for VTE rule-out; trimester-specific cutoffs proposed

**Anticoagulation in pregnancy:** [3]
• **LMWH** is first-line — does not cross placenta; renal adjusted
• **Warfarin contraindicated** in T1 (teratogenic) and near term (fetal bleeding)
• **DOACs contraindicated** — limited safety data, cross placenta
• **Adjusted-dose enoxaparin** monitoring with anti-Xa is sometimes used in high-risk patients
• Hold LMWH 24 h before neuraxial anesthesia (or 12 h for prophylactic dose)

**Specific scenarios:** [3]
• **APS in pregnancy:** LMWH + low-dose aspirin from positive pregnancy test through 6 weeks postpartum
• **Mechanical valves:** transition to LMWH or UFH (warfarin teratogenic, but valve thrombosis risk on LMWH alone) — multidisciplinary management
• **Postpartum:** continue prophylaxis for 6 weeks if VTE history or prothrombotic

**Cross-link:** [PE in pregnancy](#/tree/pe-pregnancy), [PPH](#/tree/pph), [DIC obstetric pathway](#/tree/dic).`,citation:[3,12],next:"coag-pediatric",summary:"Pregnancy = hypercoag; fibrinogen baseline 4-6 g/L (treat <2 in OB); LMWH first-line, warfarin/DOAC contraindicated; APS = LMWH + ASA"},{id:"coag-pediatric",type:"info",module:6,title:"Pediatric Coagulation",body:`**Pediatric coag panels have age-specific reference ranges.** [4]

**Newborns:** [4]
• Vitamin K-dependent factors (II, VII, IX, X) start at ~50% adult level — give vitamin K 1 mg IM at birth
• Protein C and S also low at birth
• PT/aPTT prolonged compared to adult ranges

**Infants and young children:** [4]
• Factor levels reach adult range by 6 months
• vWD often unmasked at first invasive procedure or menarche
• Hemophilia presents at first walking (joint bleeds), first major procedure, or family screening

**Pediatric-specific bleeding disorders:** [4]
• **Hemophilia A/B** — present at first dental work, immunizations, falls
• **vWD type 3** — severe bleeding from infancy
• **Henoch-Schönlein purpura (HSP) / IgA vasculitis** — palpable purpura on legs/buttocks, abdominal pain, joint pain, hematuria; IgA-mediated, supportive care
• **Immune thrombocytopenia (ITP)** — typically post-viral, usually self-limited; treat only if significant bleeding
• **Neonatal alloimmune thrombocytopenia (NAIT)** — maternal anti-platelet antibodies cross placenta; HPA-1a most common

**Pediatric thrombosis:** [4]
• Rare but increasing — usually associated with central lines, malignancy, congenital heart disease, severe infection
• APLs more common in children
• Treatment: LMWH first-line; warfarin and DOACs (now FDA-approved for children) used per hematology

**Approach:** [4]
• Family history is critical
• Always involve pediatric hematology for new bleeding/clotting disorders
• Use age-specific reference ranges
• Doses are weight-based with size-specific concentration limits`,citation:[4],next:"coag-pitfalls",summary:"Peds: vitK-dependent factors low at birth (give 1mg IM); adult ranges by 6 mo; HSP, ITP, NAIT pediatric-specific; thrombosis usually line/cancer/CHD-related; LMWH first-line",skippable:!0},{id:"coag-pitfalls",type:"result",module:6,title:"Pitfalls & Pearls",body:`**Common pitfalls in coag interpretation:** [2][4][7]

**1. "Treating the labs"**
• Don't transfuse FFP for asymptomatic INR elevation in cirrhosis or non-bleeding patients
• Don't transfuse platelets prophylactically in HIT, ITP, or TTP unless life-threatening bleeding

**2. Forgetting drug effect**
• Most "abnormal coags" are drug effect — check med list first
• Heparin contamination is the most common cause of non-correcting PTT mixing study in the hospital

**3. Missing acquired hemophilia**
• Older adult or postpartum woman with new spontaneous deep tissue bleeding + isolated PTT prolongation that does NOT correct → think acquired hemophilia A
• Hematology stat consult; bypass agents (FEIBA, rFVIIa) for bleeding

**4. Misinterpreting fibrinogen in pregnancy**
• Pregnant baseline is 4-6 g/L; "normal" 2.5 g/L is actually consumed
• Threshold for cryo in OB is <2 g/L, not <1 g/L

**5. Missing HIT**
• Any heparin exposure 5-14 days ago + falling platelets + thrombosis = HIT until proven otherwise
• 4Ts score; stop ALL heparin; do NOT transfuse platelets; start non-heparin anticoagulant

**6. Ordering thrombophilia panels acutely**
• Most acute results are uninterpretable
• Test 4-6 weeks after stopping anticoagulation, only if results would change management

**7. Lupus anticoagulant misnamed**
• Lupus AC causes paradoxical thrombosis (NOT bleeding) despite prolonged PTT
• Most patients with lupus AC do NOT have lupus

**8. Cirrhosis "rebalanced" hemostasis**
• PT/INR does NOT predict bleeding risk in cirrhosis
• Patients with cirrhosis still develop VTE
• Use viscoelastic (TEG/ROTEM) when available

**9. Forgetting that factor XII deficiency does not bleed**
• Markedly prolonged PTT but no bleeding history → think FXII deficiency

**10. Bleeding time is obsolete**
• Operator-dependent, poor reproducibility
• Use PFA-100 or specific platelet function tests instead`,recommendation:"Pattern over memorization. The 5 labs (PT/PTT/plt/fibrinogen/D-dimer) plus a smear and a med list answer 90% of bleeding/clotting consults. Cross-link to dedicated trees ([DIC](#/tree/dic), [TTP](#/tree/ttp), [Anticoagulation Reversal](#/tree/anticoag-reversal), [DVT](#/tree/dvt), [PE](#/tree/pe-treatment)) for definitive management.",confidence:"definitive",citation:[2,4,7]}],b=["Pattern Recognition Engine","Lab Workup & Mixing Studies","Bleeding Disorders by Pattern","Reversible Treatments","Thrombotic Disorders & Hypercoag Workup","Special Populations & Pitfalls"],c=[{num:1,text:"Hoffman M, Monroe DM. A cell-based model of hemostasis. Thromb Haemost. 2001;85(6):958-965."},{num:2,text:"Furie B, Furie BC. Mechanisms of thrombus formation. N Engl J Med. 2008;359(9):938-949."},{num:3,text:"Connors JM. Thrombophilia testing and venous thrombosis. N Engl J Med. 2017;377(12):1177-1187."},{num:4,text:"Hoots WK, Shapiro AD. Approach to the patient with a suspected bleeding disorder. UpToDate; expert consensus aligned with ISTH 2024 SSC subcommittee laboratory guidance. J Thromb Haemost. 2024."},{num:5,text:"Cuker A, Burnett A, Triller D, et al. Reversal of direct oral anticoagulants: guidance from the Anticoagulation Forum. Am J Hematol. 2019;94(6):697-709. (Updated 2024 ASH guidance on anticoagulant reversal.)"},{num:6,text:"Levi M, Hunt BJ. A critical appraisal of point-of-care coagulation testing in critically ill patients. J Thromb Haemost. 2015;13(11):1960-1967. (Companion to Hartmann et al. Blood Reviews 2021 on viscoelastic testing.)"},{num:7,text:"Linkins LA, Dans AL, Moores LK, et al. Treatment and prevention of heparin-induced thrombocytopenia: ACCP CHEST guideline. Chest. 2018;154(4):800-816. (ASH 2024 update on HIT included.)"},{num:8,text:"Tripodi A, Mannucci PM. The coagulopathy of chronic liver disease. N Engl J Med. 2011;365(2):147-156."},{num:9,text:"Frith D, Goslings JC, Gaarder C, et al. Definition and drivers of acute traumatic coagulopathy: clinical and experimental investigations. J Thromb Haemost. 2010;8(9):1919-1925."},{num:10,text:"Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27(1):80. https://doi.org/10.1186/s13054-023-04327-7"},{num:11,text:"James PD, Connell NT, Ameer B, et al. ASH ISTH NHF WFH 2021 guidelines on the diagnosis of von Willebrand disease. Blood Adv. 2021;5(1):280-300."},{num:12,text:"Tomaselli GF, Mahaffey KW, Cuker A, et al. 2020 ACC Expert Consensus Decision Pathway on Management of Bleeding in Patients on Oral Anticoagulants. J Am Coll Cardiol. 2020;76(5):594-622. https://pubmed.ncbi.nlm.nih.gov/32660906/"},{num:13,text:"Connors JM. Thrombophilia testing and venous thrombosis. Blood. 2017;130(15):1696-1706. (Aligns with current ISTH guidance.)"},{num:14,text:"Connolly SJ, Sharma M, Cohen AT, et al. Andexanet for factor Xa inhibitor-associated acute intracranial hemorrhage (ANNEXA-I). N Engl J Med. 2024;390(19):1745-1755."},{num:15,text:"Pollack CV, Reilly PA, van Ryn J, et al. Idarucizumab for dabigatran reversal — final results of RE-VERSE AD. N Engl J Med. 2017;377(5):431-441."}],d=a.length,e=[{text:"Five labs (PT, aPTT, platelets, fibrinogen, D-dimer) + a smear answer 90% of bleeding/clotting consults — pattern over memorization",nodeId:"coag-start"},{text:"First branch: bleeding-dominant vs thrombotic-dominant vs mixed (DIC/HIT/APS/TTP) — determines entire workup",nodeId:"coag-bleeding-vs-clotting"},{text:"Mixing study splits prolonged PT/PTT: corrects = factor deficiency, doesn't correct = inhibitor; incubation distinguishes lupus AC (immediate) vs factor inhibitor (time-dependent)",nodeId:"coag-mixing-study"},{text:"Mucosal bleeding = platelet or vWF problem; deep tissue/joint bleeding = factor problem (hemophilia)",nodeId:"coag-mucosal-bleeding-pattern"},{text:"Active warfarin bleed: vitamin K 10 mg IV + 4F-PCC INR-tiered 25-50 u/kg (ACC 2020 also lists a fixed 1000-unit option for non-intracranial major bleeding; PROPER-3 did not demonstrate noninferiority of the fixed dose); FFP only if PCC unavailable",nodeId:"coag-vit-k"},{text:"Dabigatran reversal: idarucizumab 5g IV (RE-VERSE AD); FXa-DOAC reversal: 4F-PCC 25-50 units/kg IV bolus (off-label; higher end for life-threatening or intracranial bleeding; per institutional protocol; andexanet no longer marketed in the US)",nodeId:"coag-doac-reversal"},{text:'Cirrhosis has "rebalanced" hemostasis — PT/INR does NOT predict bleeding risk; do not transfuse FFP for labs alone',nodeId:"coag-liver-disease"},{text:"Pregnancy fibrinogen baseline is 4-6 g/L — treat <2 g/L (not <1) in obstetric DIC/PPH",nodeId:"coag-pregnancy"},{text:"HIT: 4Ts ≥4 → stop ALL heparin, NO platelet transfusion, start argatroban/bivalirudin/fondaparinux; bridge to warfarin only after platelet recovery",nodeId:"coag-hit"},{text:"Thrombophilia testing rarely changes management — test 4-6 weeks after stopping anticoagulation, only if results would change duration or family screening",nodeId:"coag-when-to-test"}];export{d as COAG_CASCADE_NODE_COUNT,a as COAG_CASCADE_NODES,b as COAG_CASCADE_MODULE_LABELS,e as COAG_CASCADE_CRITICAL_ACTIONS,c as COAG_CASCADE_CITATIONS};
