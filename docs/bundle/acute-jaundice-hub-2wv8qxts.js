import"./shared-j3pt7ce0.js";var a=[{id:"aj-start",type:"info",module:1,title:"Acute Jaundice Hub — Sick Check First",body:`**⚠️ 5 DO NOT MISS:**
1. **Acute cholangitis** — Charcot/Reynolds; antibiotics within 1 hour + biliary drainage.
2. **Acute liver failure** — encephalopathy + INR ≥1.5 without prior cirrhosis; call transplant center.
3. **Acetaminophen toxicity** — acute or chronic supra-therapeutic; start NAC early.
4. **Massive hemolysis** — pallor + jaundice + falling H/H.
5. **Ischemic hepatitis / sepsis** — recent shock state, AST/ALT >1000.

Yellow patient at the door. Before any framework, sort sick vs not-sick. The lethal layers stack fast in jaundice — encephalopathy, coagulopathy, septic shock from cholangitis, or a falling APAP-soaked liver.

Open first:
- [Hub Steps Summary](#/info/aj-steps)
- [Hub Stop / Pitfalls](#/info/aj-stop)

**Scan in 60 seconds:** [1,2]
- **General appearance** — scleral icterus visible at bili ~2.5 (skin ~4-5). Asterixis? Slurred speech? Tremor? End-of-bed ill?
- **Mental status — West Haven grade** — grade ≥2 (lethargy, disorientation) + jaundice = treat as ALF until proven otherwise.
- **Vitals trend** — hypotension + jaundice + fever = Reynolds pentad until proven otherwise. Tachypnea = compensating for metabolic acidosis (lactate from shock liver, sepsis, or hepatic failure).
- **Skin / mucosa** — purpura, petechiae, ecchymosis, fresh IV-site bleeding = coagulopathy. Pallor + jaundice = hemolysis. Spider angiomata, palmar erythema = chronic liver disease overlay.
- **Abdomen** — Murphy positive (cholangitis spectrum)? Hepatomegaly + ascites (Budd-Chiari, congestion)? Painless palpable gallbladder (Courvoisier sign — malignant obstruction)?

**If ANY of:** West Haven ≥2 encephalopathy, INR ≥1.5 with AMS, Reynolds pentad, hypotension + jaundice, severe coagulopathic bleeding — **start resus parallel to workup.** Bay 1, IV × 2 large-bore, monitor, type and cross, lactate, ammonia, [N-acetylcysteine](#/drug/n-acetylcysteine/alf) ready, transplant center on the line.

**The 4 questions that change the differential in 60 seconds:** [3]
1. **Any acetaminophen exposure in last 24-72 hours — including therapeutic dosing?** (chronic supra-therapeutic kills as reliably as acute overdose — [APAP consult](#/tree/acetaminophen))
2. **Fever + RUQ pain?** (Charcot triad → cholangitis until proven otherwise — antibiotics within 1 hour)
3. **Confused or sleepy?** (encephalopathy + jaundice + no prior cirrhosis = acute liver failure)
4. **Any prior hypotension / cardiac arrest / shock state in last 48 hours?** (ischemic hepatitis — AST/ALT >1000 with normal bilirubin early)

---
**Basis:** Bedside evaluation, icterus thresholds, and the 60-second scan follow the AFP adult-jaundice evaluation reviews [1,2,15]. The acute liver failure definition (encephalopathy + INR ≥1.5 without pre-existing cirrhosis) and West Haven encephalopathy grading are from the ACG Acute Liver Failure Guidelines 2023 [7] and the AASLD Position Paper on acute liver failure 2011 [16]. The 4-question screen is expert commentary (EMCrit 386, Pirani/Weingart 2024) [3] and is not a guideline recommendation.`,citation:[1,2,3,7,15,16],next:"aj-exclusions",summary:"Gestalt sick check + West Haven grade + 4-question screen (APAP, Charcot, encephalopathy, recent shock). Resus parallel if unstable, encephalopathic, or coagulopathic.",safetyLevel:"critical"},{id:"aj-exclusions",type:"question",module:2,title:"Time-Critical Exclusions — Pick the One That Fits",body:`Ask history first, then anchor on the lab and exam pivot. Each branch routes to a deep-dive or focused result and tells you the next 5-min action while you transition.

---
**Basis:** Branch triggers map to published criteria — Charcot/Reynolds and Tokyo Guidelines 2018 cholangitis criteria [4]; acute liver failure definition and King's College track from the ACG Acute Liver Failure Guidelines 2023 [7] and the AASLD ALF Position Paper [16]; the general jaundice differential and pivot labs from the AFP evaluation reviews [1,2,15]. The sequencing of the screen is expert commentary [3].`,options:[{label:"Fever + RUQ pain + jaundice (Charcot) ± hypotension / AMS (Reynolds)",description:"Ascending cholangitis — antibiotics within 1 hour, GI for emergent ERCP",next:"aj-exc-cholangitis",urgency:"critical"},{label:"Any acetaminophen exposure (acute or chronic supra-therapeutic) in last 72 h",description:"APAP hepatotoxicity — Rumack-Matthew + NAC threshold; treat early, treat empirically",next:"aj-exc-apap",urgency:"critical"},{label:"Encephalopathy + INR ≥1.5 + no known cirrhosis",description:"Acute liver failure — King's College criteria, NAC, transplant center NOW",next:"aj-exc-alf",urgency:"critical"},{label:"Indirect hyperbili + anemia + ↑LDH + ↓haptoglobin + schistocytes",description:"Massive hemolysis (TTP/HUS/MAHA/sickle/G6PD/AIHA) — type and cross, heme STAT",next:"aj-exc-hemolysis",urgency:"critical"},{label:"AST/ALT >1000 + recent shock / cardiac arrest / hypotension",description:'Ischemic hepatitis ("shock liver") — fix the upstream perfusion failure',next:"aj-exc-ischemic",urgency:"urgent"},{label:"Painless jaundice + weight loss + age ≥50 (± Courvoisier sign)",description:"Malignant biliary obstruction until proven otherwise — imaging + GI/onc",next:"aj-exc-obstruction",urgency:"urgent"},{label:"Age <40 + hemolysis + low alk phos + AST:ALT >2 ± Kayser-Fleischer rings",description:"Wilson disease de novo presentation — ceruloplasmin, 24h urine copper, hepatology",next:"aj-exc-wilson",urgency:"urgent"},{label:"Abdominal pain + ascites + hepatomegaly + hypercoagulable state",description:"Budd-Chiari syndrome — Doppler US, CT venogram, anticoag, hepatology",next:"aj-exc-budd-chiari",urgency:"urgent"},{label:"Young female + AST/ALT very high + ↑IgG + ANA/SMA positive",description:"Autoimmune hepatitis flare — steroids per hepatology, biopsy planning",next:"aj-exc-aih",urgency:"urgent"},{label:"None of the above — stable, no encephalopathy, undifferentiated jaundice",description:"Initial bundle + reassess at 60-90 min with labs back",next:"aj-bundle"}],citation:[1,2,3,4,7,15,16],summary:"Pick the most acute hit. Each branch links to its deep-dive or focused result + tells you the next 5-min action.",safetyLevel:"critical"},{id:"aj-exc-cholangitis",type:"result",module:2,title:"Ascending Cholangitis — Charcot / Reynolds",body:`Open [Gallbladder Disease](#/tree/gallbladder) for the full biliary pathway with Tokyo TG18 grading and ERCP triage.

**Recognize the spectrum:**
- **Charcot triad** (fever + jaundice + RUQ pain) — modern large cohorts (Kiriyama 2017, n>6000) show full triad present in only ~20-50% of cholangitis (sensitivity ~26%, specificity ~96%). Absence does NOT rule out — use Tokyo TG18 diagnostic criteria.
- **Reynolds pentad** (Charcot + hypotension + AMS) = severe (Tokyo Grade III) cholangitis. Mortality climbs sharply.
- Use [qSOFA](#/calculator/qsofa) to flag sepsis physiology at triage.

**Tokyo TG18 grading drives disposition speed:** [4]
- **Grade I (mild):** responds to initial antibiotics; ERCP within 24-72 h.
- **Grade II (moderate):** any **2** of WBC <4 or >12, fever ≥39°C, age ≥75, bili ≥5, albumin <0.7 × LLN — early ERCP (<48 h).
- **Grade III (severe):** organ dysfunction (CV, neuro, resp, renal, hepatic, heme) — **emergent ERCP / PTBD within 24 h** + ICU.

**Next 5 minutes:** [4]
- IV × 2 large-bore, monitor, lactate, blood cultures × 2 BEFORE antibiotics
- CBC, CMP, lipase, INR/PT, GGT, alk phos, fractionated bili, type and screen
- **Antibiotics within 1 hour:** [piperacillin-tazobactam 4.5 g IV](#/drug/piperacillin-tazobactam/cholangitis) OR [ceftriaxone 2 g IV](#/drug/ceftriaxone/cholangitis) + [metronidazole 500 mg IV](#/drug/metronidazole/cholangitis). Add vancomycin if healthcare-associated or hardware.
- RUQ US first — dilated CBD, stones, sludge, GB wall thickening. MRCP if US non-diagnostic and ERCP not imminent.
- **Emergent GI consult for ERCP** — source control is the priority. Grade III gets PTBD if ERCP unavailable.
- IV fluids titrated to MAP ≥65, lactate clearance
- Vasopressors if fluid-refractory (norepinephrine first)

\uD83D\uDED1 Do NOT delay antibiotics for the ERCP slot — give them within the first hour.
\uD83D\uDED1 Do NOT mistake Reynolds pentad for "encephalopathy from liver failure" — this is septic shock with biliary source. Source control changes the trajectory.

---
**Basis:** Charcot/Reynolds diagnostic performance and the TG18 Grade I/II/III severity criteria above are from Tokyo Guidelines 2018 diagnostic criteria and severity grading [4]. The empiric antibiotic regimens and the vancomycin add-on for healthcare-associated/hardware cases are from the TG18 antimicrobial therapy guideline [18]. ERCP vs PTBD indications and the <24 h Grade III drainage window are from the TG18 biliary drainage guideline [19]. Blood cultures before antibiotics, MAP ≥65, lactate clearance, and norepinephrine-first are from the Surviving Sepsis Campaign 2021 guidelines [20].`,recommendation:"Tokyo TG18 grade. Blood cultures → antibiotics within 1 hour. Emergent GI for ERCP / PTBD in Grade III. ICU if any organ failure.",confidence:"definitive",citation:[4,18,19,20],safetyLevel:"critical",calculatorLinks:[{id:"qsofa",label:"qSOFA (sepsis screen)"}]},{id:"aj-exc-apap",type:"result",module:2,title:"Acetaminophen Hepatotoxicity",body:`Open [Acetaminophen Toxicity](#/tree/acetaminophen) for the full pathway — risk stratification, [Rumack-Matthew](#/calculator/rumack-matthew) plotting, [NAC dosing](#/calculator/nac-dosing) (21-h IV or 72-h PO), King's College monitoring, hepatology / transplant escalation.

**Three exposure patterns that all hurt:** [5]
- **Acute single ingestion** with known time → 4-h-or-later level → plot on Rumack-Matthew nomogram.
- **Repeated supra-therapeutic dosing** (>4 g/d in healthy adults, >2 g/d in EtOH/malnourished/chronic disease) — the nomogram does NOT apply. Treat empirically based on dose, AST/ALT, and APAP level.
- **Delayed presentation (>24 h after ingestion)** — APAP level may be low or undetectable while AST/ALT skyrocket. NAC is still indicated; do NOT exclude APAP because the level came back negative late.

**The lab pattern that screams APAP:**
- **AST and ALT in the thousands** (often >3000-5000) — uncommon outside of APAP, ischemic hepatitis, severe viral hepatitis.
- **Bili relatively spared early** (rises after Day 2-3).
- **INR rising** — early marker of hepatocellular failure.
- **Acidosis + AKI** (Day 2-4) — phase 3 of APAP poisoning.

**Next 5 minutes:**
- IV × 2, monitor
- **Send APAP level immediately** (even if delayed presentation, even if patient denies — APAP level is mandatory on every "altered + jaundiced" case)
- AST, ALT, INR, CMP, lipase, ABG with lactate, ammonia, ALT-APAP product (informs NAC continuation past 21 h)
- **Start NAC empirically** if any of: ingestion >150 mg/kg, supra-therapeutic chronic dosing with elevated transaminases, delayed presentation with elevated AST/ALT, encephalopathy + jaundice with unclear cause. NAC has minimal harm and is also useful in non-APAP ALF. [6]
- **Activated charcoal** (adults 50-100 g PO; children 25-50 g) if acute ingestion **within 4 hours** AND airway protected/patient can control airway. The window extends **beyond 4 hours** for massive ingestion (≥30 g or above the high-risk nomogram line) and for extended-release products with evidence of ongoing absorption (rising serial APAP levels). [17]
- [Kings-College Criteria](#/calculator/kings-college) — monitor for transplant criteria from arrival
- Transplant center notified early if encephalopathy, INR climbing, acidosis (pH <7.3 after resuscitation), or Cr rising
- NPO; consider lactulose only if encephalopathic (controversial in pure ALF — discuss with transplant center)

\uD83D\uDED1 Do NOT trust a low APAP level in a delayed presentation. NAC is still indicated based on AST/ALT and clinical pattern.
\uD83D\uDED1 Do NOT discontinue NAC at 21 hours unless ALL of: APAP undetectable (<10 mcg/mL), INR ≤1.5, ALT <1000 and trending down (≤50% of peak), no encephalopathy. If any criterion unmet, continue NAC until transplant decision or recovery (per the 2023 US/Canada multi-society consensus statement [17]).

---
**Basis:** The acetylcysteine stopping criteria, the ≥150 mg/kg treatment threshold, the repeated-supratherapeutic pathway, the delayed-presentation rule, the revised Rumack-Matthew nomogram, and the activated-charcoal window are from the 2023 US/Canada multi-society acetaminophen consensus statement (America's Poison Centers, AACT, ACMT, CAPCC) [17] — the "ACMT" source referenced above. NAC pharmacology, regimens, and adverse effects [5]. NAC benefit in non-acetaminophen ALF: Lee 2009 randomized trial, published in *Gastroenterology* [6].`,recommendation:"Send APAP level + treat empirically with NAC if any clinical concern. Kings College from arrival. Transplant center early if INR climbing or acidotic.",confidence:"definitive",citation:[5,6,17],safetyLevel:"critical",calculatorLinks:[{id:"rumack-matthew",label:"Rumack-Matthew nomogram"},{id:"nac-dosing",label:"NAC dosing"},{id:"kings-college",label:"King's College ALF criteria"}]},{id:"aj-exc-alf",type:"result",module:2,title:"Acute Liver Failure — Any Cause",body:`**Definition (ACG 2023):** encephalopathy + coagulopathy (INR ≥1.5) within 26 weeks of liver injury onset in a patient WITHOUT pre-existing cirrhosis. [7]

**Subtypes by time-to-encephalopathy:**
- **Hyperacute (<7 d):** APAP, ischemic, HSV — **best** transplant-free survival. APAP-ALF, the prototypical hyperacute presentation, runs ~65-75% spontaneous (transplant-free) survival in US ALFSG registry data. [26]
- **Acute (8-28 d):** non-APAP DILI, autoimmune, indeterminate — transplant-free survival ~25-40%.
- **Subacute (>28 d):** worst prognosis without transplant — biliary, indeterminate, autoimmune.

**[King's College Criteria](#/calculator/kings-college) — the standard ED triage tool, but rule-IN only:** [7,8]
- **APAP ALF transplant criteria:** arterial pH <7.3 after resuscitation OR (Cr >3.4 mg/dL + INR >6.5 + Grade III-IV encephalopathy).
- **Non-APAP ALF transplant criteria:** INR >6.5 OR any 3 of: age <10 or >40, non-A/non-B hepatitis or DILI, jaundice-to-encephalopathy >7 d, INR >3.5, bili >17.5 mg/dL.
- Meeting these = transplant center transfer NOW.
- \uD83D\uDED1 **KCC is specific but INSENSITIVE — it rules IN, it does not rule OUT.** APAP-track sensitivity is only ~25-76% (as low as 27% on admission in ALFSG validation) against ~90% specificity. **A patient who does not meet King's College can still die without transplant.** Call the transplant center on trajectory — rising INR, acidosis, rising Cr, deepening encephalopathy — not on a criteria checkbox. The ALFSG Prognostic Index discriminates better (c-statistic 0.84 vs 0.56 for KCC-APAP) but is rarely available in real time. [26]

**Next 5 minutes — the ALF bundle:** [7]
- IV × 2 large-bore, central line if vasopressor needed, arterial line
- **NAC** for ALL ALF, not just APAP — improves transplant-free survival in non-APAP ALF (Lee 2009, *Gastroenterology*; benefit confined to grade I-II encephalopathy). [6,25]
- Labs: CBC, CMP, INR/PT/PTT/fibrinogen, ammonia, lactate, ABG, APAP level, ceruloplasmin (<40 yo), viral hepatitis panel (HAV/HBV/HCV/HEV), HSV PCR, ANA/SMA/AMA, β-hCG, type and CROSS 4 units
- Head CT if Grade III-IV encephalopathy (rule out hemorrhage; assess cerebral edema)
- **Glucose monitoring q1h** (hypoglycemia from failed gluconeogenesis is common and lethal)
- Avoid sedation unless intubating; if intubated, propofol low-dose, head of bed 30°, normocapnia, and **induced mild hypernatremia — target Na 145-150 mmol/L** with hypertonic saline for cerebral-edema/ICP prophylaxis in high-risk ALF (this is deliberately ABOVE normal, not "normonatremia"; avoid hyponatremia at all costs) [7]
- Vitamin K 10 mg IV (correct nutritional component) but DO NOT correct INR with FFP — INR is the prognostic marker; correcting it blinds the team
- Lactulose for Grade ≥2 encephalopathy (controversial in pure ALF — discuss with transplant center)
- Empiric broad-spectrum antibiotics if any concern for SBP or aspiration (low threshold)
- **Transplant center call WITHIN 1 HOUR of recognition** — do not wait for labs to finalize

\uD83D\uDED1 Do NOT correct INR with FFP/PCC unless actively bleeding or going for invasive procedure — you erase the prognostic signal.
\uD83D\uDED1 Do NOT delay transplant center call to "stabilize first" — they want the patient early so transfer happens before cerebral edema closes the window.

---
**Basis:** The ALF definition (encephalopathy + INR ≥1.5 within 26 weeks, no pre-existing cirrhosis), the hyperacute/acute/subacute subtypes, the etiologic lab panel, hourly glucose monitoring, ICP/sodium/head-of-bed measures, the do-not-correct-INR-with-FFP position, and the transplant-center timing are from the ACG Acute Liver Failure Guidelines 2023 [7] and the AASLD Position Paper on acute liver failure 2011 [16]. King's College Criteria as originally derived and validated [8]. NAC in non-acetaminophen ALF: Lee 2009 randomized trial (published in *Gastroenterology*, not NEJM; transplant-free survival benefit was confined to grade I-II encephalopathy) [6], with the Cochrane systematic review of both randomized trials rating the evidence low-certainty [25]. The etiology-specific transplant-free survival rates, the King's College sensitivity/specificity figures, and the ALFSG Prognostic Index comparison are from the US Acute Liver Failure Study Group registry model-development study [26].`,recommendation:"Kings College from arrival - it rules IN, not OUT. NAC for ALL ALF. Glucose q1h. Vit K but NOT FFP. Transplant center within 1 hour of recognition.",confidence:"definitive",citation:[6,7,8,16,25,26],safetyLevel:"critical",calculatorLinks:[{id:"kings-college",label:"King's College ALF criteria"},{id:"nac-dosing",label:"NAC dosing"}]},{id:"aj-exc-hemolysis",type:"result",module:2,title:"Massive Hemolysis",body:`Indirect hyperbilirubinemia + falling Hgb + ↑LDH + ↓haptoglobin + smear findings drives the workup. Etiology determines the next intervention.

**Recognize the pattern:**
- **Indirect (unconjugated) hyperbili** dominates — direct fraction <20% of total in pure hemolysis.
- **LDH >1000** with **haptoglobin <10 mg/dL** = ~90% specific for hemolysis.
- **Schistocytes on smear** → microangiopathic (TTP, HUS, DIC, malignant HTN, HELLP, mechanical valve).
- **Spherocytes** → autoimmune hemolytic anemia or hereditary spherocytosis.
- **Bite cells / Heinz bodies** → G6PD deficiency precipitant (drug, fava bean, infection).
- **Sickled cells** → sickle cell crisis with hemolytic component.

**Killers in this category:**
- **TTP** (pentad: MAHA + thrombocytopenia + fever + AMS + renal failure) → emergency plasma exchange. Start steroids while waiting.
- **HUS** (esp. peds + diarrheal prodrome) — supportive; avoid antibiotics in Shiga-toxin-producing E. coli.
- **DIC** (sepsis, malignancy, obstetric — see [DIC](#/tree/dic), trauma) — schistocytes + ↓fibrinogen + ↑D-dimer + ↑INR/PTT. **Treat the underlying cause.** Replace factors (FFP, cryo, platelets) only if actively bleeding or pre-procedure. No PEX.
- **G6PD crisis** — remove precipitant; supportive transfusion.
- **Sickle cell crisis with hyperhemolysis** — hematology emergent; transfusion can paradoxically worsen.
- **AIHA with very low Hgb** — steroids, IVIG, transfusion (least-incompatible if needed).

**Next 5 minutes:**
- IV × 2, type and CROSS 2-4 units (least-incompatible if AIHA), monitor
- CBC with diff, retic count, peripheral smear, LDH, haptoglobin, indirect bili, fibrinogen, INR/PTT, D-dimer, Coombs (direct antiglobulin)
- BMP (creatinine for HUS/TTP), urinalysis (hemoglobinuria)
- **Hematology consult emergent** if TTP or AIHA suspected
- Plasma exchange line preparation (TTP)
- IV fluids — avoid over-transfusion in TTP (can worsen)
- If sickle cell: pain control, oxygen if SpO2 <95%, exchange transfusion for severe crisis

\uD83D\uDED1 Do NOT delay plasma exchange in suspected TTP — mortality is ~90% untreated, <20% with PEX.
\uD83D\uDED1 Do NOT give platelets in TTP (can worsen microthrombi) unless catastrophic bleeding.

---
**Basis:** Hemolysis pattern recognition, the LDH/haptoglobin/smear framework, the direct antiglobulin test, and the hemolytic-anemia differential are from the AFP evidence review on hemolytic anemia [9]. Therapeutic plasma exchange plus corticosteroids as first-line in suspected immune TTP, and withholding prophylactic platelet transfusion, are from the ISTH guidelines for treatment of thrombotic thrombocytopenic purpura [24].`,recommendation:"Type and cross. Coombs + smear + LDH/haptoglobin. Heme consult for TTP/AIHA. PEX for TTP, steroids for AIHA.",confidence:"definitive",citation:[9,24],safetyLevel:"critical"},{id:"aj-exc-ischemic",type:"result",module:2,title:'Ischemic Hepatitis ("Shock Liver")',body:`**Pattern recognition:** AST and ALT in the **thousands** (often >25× ULN) within 24-72 hours of a hemodynamic insult — cardiac arrest, septic shock, hemorrhagic shock, severe heart failure exacerbation, post-arrest hypoperfusion, severe hypoxia. LDH is also usually elevated. [10] An ALT/LDH ratio <1.5 favors ischemic hepatitis OR acetaminophen injury over acute viral hepatitis (Cassidy and Reynolds 1994: sensitivity 94%, specificity 84%). It does NOT separate ischemic from acetaminophen injury, so send an APAP level regardless.

**Key distinguishing features from ALF:**
- Bilirubin is relatively SPARED early (rises late) — direct contrast to ALF where bili climbs early.
- INR is moderately elevated, NOT >2 in pure shock liver.
- Encephalopathy is from the underlying shock state, not liver failure per se.
- Trajectory: AST/ALT peak within 1-3 days and fall RAPIDLY (halving every 24-48 h) if upstream perfusion is restored. If they don't fall, reconsider the diagnosis (APAP, viral, autoimmune).

**Next 5 minutes:**
- **Fix the upstream cause — this is the only liver-directed therapy that works.**
- Optimize MAP ≥65 with crystalloid + vasopressors as needed
- Treat the cardiogenic / septic / hemorrhagic shock per its own pathway: [Sepsis](#/tree/sepsis), cardiogenic shock workup, MTP if hemorrhagic
- Send APAP level (overlap presentations exist — patient in shock who also took APAP looks identical at first)
- Send viral hepatitis serologies if any uncertainty
- Echo if any concern for cardiogenic etiology (acute MI, tamponade, severe valve disease)
- Repeat AST/ALT/INR/bili at 12-24 h — pattern (falling vs climbing) confirms vs refutes the diagnosis
- Hepatology consult if pattern atypical or trajectory wrong

\uD83D\uDED1 Do NOT label as "shock liver" and stop thinking — APAP coingestion, indeterminate ALF, and acute hepatitis B can present identically. Keep the workup open until trajectory confirms.
\uD83D\uDED1 Do NOT give NAC routinely for shock liver — evidence is weak; reserve for cases with high APAP suspicion or persistent transaminitis.

---
**Basis:** The transaminase magnitude and time course, the AST/LDH ratio discriminator, the relative sparing of bilirubin, and the halving-every-24-48 h trajectory are from Henrion's hypoxic hepatitis case series and review [10]. MAP ≥65 targeting, crystalloid-then-vasopressor sequencing, and lactate-guided resuscitation are from the Surviving Sepsis Campaign 2021 guidelines [20]. The weak evidence base for NAC in non-acetaminophen liver injury is from the Cochrane systematic review [25].`,recommendation:"Fix the upstream shock. Send APAP + viral panel. Repeat LFTs at 12-24 h — rapid fall confirms ischemic hepatitis.",confidence:"recommended",citation:[10,20,25],safetyLevel:"warning"},{id:"aj-exc-obstruction",type:"result",module:2,title:"Painless Obstructive Jaundice",body:`Painless jaundice + weight loss + age ≥50 = **malignant biliary obstruction until proven otherwise.** [11] Pancreatic head adenocarcinoma is the most common culprit; cholangiocarcinoma, ampullary tumors, and porta hepatis nodes also drive this presentation.

**Recognize the pattern:**
- **Painless** is the key differentiator from cholangitis or biliary colic.
- **Courvoisier sign** — palpable, non-tender, distended gallbladder. Specific but not sensitive (<25%).
- **Dark urine + pale stool** (cholestatic pattern with no urobilinogen reaching the gut).
- **Pruritus** — bile salt deposition; often the most distressing symptom.
- **Direct hyperbili dominant** (conjugated fraction >50%).
- **Alk phos and GGT** elevated out of proportion to AST/ALT.
- **Weight loss + new-onset DM** in an older adult should specifically trigger pancreatic cancer workup.

**Next steps:**
- CBC, CMP, fractionated bili, GGT, alk phos, AST/ALT, lipase, INR (cholestatic vit K malabsorption), CA 19-9, CEA
- **RUQ US first** — dilated CBD (>6 mm in <60 yo, >8 mm in >60 yo) + intrahepatic ductal dilation = obstruction confirmed
- **CT abdomen/pelvis with pancreatic protocol contrast** — mass identification, staging, vascular involvement, nodes
- **MRCP** for biliary tree mapping if no clear mass on CT
- GI consult for ERCP with stenting (decompression + brushings for cytology)
- Oncology consult for biopsy and staging once mass identified
- IR consult if ERCP fails — PTBD as backup

**Disposition lane:**
- Admit for biliary decompression workup unless very stable with rapid outpatient ERCP available (rare in practice — most go in)
- Discharge home is generally not appropriate at first presentation — bili climbing, infection risk, malnutrition, pruritus, and rapid outpatient mobilization is hard

\uD83D\uDED1 Do NOT label this "viral hepatitis" — bili rising with cholestatic LFT pattern + no pain + age ≥50 is malignant until proven otherwise.
\uD83D\uDED1 Do NOT discharge without a clear and rapid outpatient plan for ERCP / oncology — these patients deteriorate quickly.

---
**Basis:** The painless-jaundice malignancy pretest framing, Courvoisier sign performance, the cholestatic lab pattern, and ED disposition are from the EB Medicine evidence review on jaundice in the ED [11] and the current AFP adult-jaundice evaluation review [15]. The imaging sequence — ultrasound first, then CT with pancreatic protocol or MRCP, with ERCP/EUS reserved for tissue and decompression — and the common bile duct diameter thresholds follow ACR Appropriateness Criteria: Jaundice [21].`,recommendation:"RUQ US + CT pancreatic protocol. GI for ERCP with brushings. Admit for decompression workup. Outpatient discharge generally inappropriate.",confidence:"recommended",citation:[11,15,21],safetyLevel:"warning"},{id:"aj-exc-wilson",type:"result",module:2,title:"Wilson Disease — De Novo Presentation",body:`Young adult (typically <40) with **acute liver failure pattern + Coombs-negative hemolysis + low alkaline phosphatase** is Wilson disease until proven otherwise. [12]

**Pathognomonic lab pattern that should make you call it:**
- **Alkaline phosphatase <40 IU/L** (low — opposite of obstruction)
- **Alk phos to total bili ratio <4** (highly specific for Wilsonian ALF)
- **AST:ALT ratio >2.2** (mitochondrial injury pattern)
- **Coombs-negative hemolytic anemia** with indirect bili rise
- **Low serum ceruloplasmin** (<20 mg/dL) — order from ED
- **24-h urine copper >100 μg** — order from ED
- **Kayser-Fleischer rings** on slit-lamp (request ophthalmology) — present in ~50% of hepatic-presentation Wilson

**Why this matters:** Wilsonian ALF has the **worst transplant-free survival of any ALF subtype** (<10%). Patients typically need transplant. King's College criteria perform poorly; the New Wilson Index (Nazer/Dhawan modified) is preferred but rarely available real-time in the ED.

**Next 5 minutes:**
- IV × 2, monitor
- CBC, smear (look for hemolysis), CMP, fractionated bili, INR/PT, ammonia, AST/ALT, alk phos
- **Ceruloplasmin level + 24-h urine copper + serum copper** (start the 24-h collection from the ED)
- Slit-lamp evaluation by ophthalmology
- Echo for cardiomyopathy (Wilson cardiac involvement)
- Hepatology consult emergent — transplant center transfer
- Chelation (penicillamine, trientine) is NOT useful in fulminant Wilsonian ALF — transplant is the only definitive therapy
- Plasma exchange or albumin dialysis (MARS) can bridge to transplant in some centers
- Supportive ALF care (see ALF branch)

\uD83D\uDED1 Do NOT chelate first and "see how it goes" in fulminant Wilsonian ALF — transplant is the definitive therapy and chelation does not rescue the failing liver.
\uD83D\uDED1 Do NOT miss the alk phos:bili ratio — it is a 90-second bedside calculation that can clinch the diagnosis.

---
**Basis:** Diagnostic thresholds (ceruloplasmin, 24-h urinary copper, Kayser-Fleischer rings), the role of chelation vs transplantation, and the transplant-center pathway are from the AASLD 2022 Wilson disease practice guidance [12]. The alkaline phosphatase:total bilirubin ratio <4 combined with AST:ALT >2.2 as the rapid Wilsonian-ALF discriminator is from Korman et al., the primary derivation study in the US ALF Study Group cohort [22]. The revised King's (New Wilson) Index referenced above is from Dhawan et al. [23].`,recommendation:"Ceruloplasmin + 24-h urine copper + slit-lamp from ED. Hepatology + transplant center now. Chelation does not rescue fulminant Wilsonian ALF.",confidence:"recommended",citation:[12,22,23],safetyLevel:"warning"},{id:"aj-exc-budd-chiari",type:"result",module:2,title:"Budd-Chiari Syndrome",body:`**Classic triad:** abdominal pain + ascites + hepatomegaly (± jaundice) in a patient with hypercoagulable risk factors (myeloproliferative neoplasm, OCP, pregnancy/postpartum, malignancy, antiphospholipid syndrome, Factor V Leiden, paroxysmal nocturnal hemoglobinuria, Behçet disease, hepatic vein web). [13]

**Recognize the pattern:**
- Subacute: weeks-to-months of worsening abdominal distension, RUQ pain, hepatomegaly, ascites with high SAAG (transudate from portal HTN).
- Acute: severe RUQ pain + rapid jaundice + ALF-like presentation can occur with sudden complete hepatic vein occlusion.
- LFTs: variable — moderately elevated AST/ALT, climbing bili, INR rising as hepatocyte loss progresses.
- Caudate lobe sparing on imaging (caudate has separate venous drainage to IVC).

**Next 5 minutes (ED-actionable):**
- IV × 2, monitor
- CBC, CMP, fractionated bili, INR/PT, AST/ALT, **pregnancy test**, type & screen
- **Hepatic vein Doppler ultrasound** — non-invasive, sensitive (~85%) — shows absent/reversed flow, web, or thrombus
- **CT venogram or MR venogram** for confirmation and intervention planning
- Hepatology + IR consult emergent — TIPS is the typical first-line intervention; transplant if hepatic decompensation
- **Anticoagulation** — heparin gtt or LMWH while bridging to definitive therapy
- Manage ascites (diuretics + sodium restriction, large-volume paracentesis if tense)

**Hypercoagulability workup to initiate (results return inpatient — do not delay imaging/heparin waiting on these):**
- JAK2 V617F (for myeloproliferative neoplasm)
- Antiphospholipid panel (lupus anticoagulant, anti-cardiolipin, anti-β2-glycoprotein)
- Factor V Leiden, prothrombin G20210A
- PNH flow cytometry (CD55/CD59)
- Protein C, Protein S, antithrombin (interpret off anticoagulation when possible)

\uD83D\uDED1 Do NOT discharge an unexplained ascites + jaundice + hepatomegaly patient without ruling out Budd-Chiari — Doppler US is fast and sensitive.
\uD83D\uDED1 Do NOT defer the hypercoagulability workup to outpatient — the etiology drives long-term anticoagulation strategy and BC can recur catastrophically.

---
**Basis:** The risk-factor list, Doppler-ultrasound-first imaging strategy with cross-sectional venography for confirmation, early anticoagulation, the stepwise TIPS-then-transplant escalation, and the thrombophilia panel (JAK2 V617F, antiphospholipid antibodies, PNH flow cytometry, inherited thrombophilias) are from the AASLD 2020 practice guidance on vascular liver disorders and portal vein thrombosis [13]. Caudate lobe sparing and the imaging appearance follow ACR Appropriateness Criteria: Jaundice [21].`,recommendation:"Hepatic vein Doppler US first. CT/MR venogram for planning. Heparin + hepatology + IR. TIPS / transplant per response.",confidence:"recommended",citation:[13,21],safetyLevel:"warning"},{id:"aj-exc-aih",type:"result",module:2,title:"Autoimmune Hepatitis Flare",body:`**Pattern:** young or middle-aged female + jaundice + AST/ALT often >1000 (sometimes >2000) + elevated IgG + positive ANA / SMA / anti-LKM1. [14] Can present as acute liver failure or sub-fulminant pattern. Co-existing autoimmune disease (Hashimoto, celiac, T1DM, vitiligo) raises pretest probability.

**Recognize the pattern:**
- AST/ALT-dominant (>1000 not unusual)
- Elevated IgG (>2× ULN highly suggestive)
- ANA, SMA, anti-LKM1, anti-SLA, anti-mitochondrial (for overlap with PBC)
- Globulin gap on protein electrophoresis
- Often emerges after viral infection, drug exposure (nitrofurantoin, minocycline, statins), or postpartum
- Liver biopsy (interface hepatitis with plasma cells) is the diagnostic gold standard — usually done after hospitalization, NOT in ED

**Next 5 minutes:**
- IV × 2, monitor
- CBC, CMP, fractionated bili, INR/PT/PTT, AST/ALT/GGT/alk phos, IgG, ANA, SMA, anti-LKM1, anti-SLA, anti-mitochondrial, viral hepatitis panel (rule out HBV/HCV), ceruloplasmin (if young), APAP level, β-hCG
- RUQ US — rule out obstruction
- Hepatology consult — steroids (prednisone 40-60 mg/d or methylprednisolone) ± azathioprine are mainstays; ED initiation is per hepatology guidance, NOT empiric
- **AIH-ALF (encephalopathy + INR ≥1.5)** → transplant center transfer; meets King's College criteria via non-APAP track
- NPO until disposition; thromboprophylaxis per bleed risk

\uD83D\uDED1 Do NOT start steroids empirically without hepatology buy-in unless ALF physiology and no alternative — steroids can worsen undiagnosed viral hepatitis or HSV hepatitis.
\uD83D\uDED1 Do NOT discharge an AIH-suspect patient with INR rising — disease can progress to ALF over days.

---
**Basis:** The autoantibody and IgG diagnostic panel, the interface-hepatitis biopsy standard, corticosteroid ± azathioprine as first-line induction, the drug and postpartum triggers, and the caution against empiric steroids before excluding viral (including HSV) hepatitis are from the AASLD 2019 practice guidance and guidelines on autoimmune hepatitis [14]. AIH presenting as acute liver failure is scored on the non-acetaminophen King's College track [8] with management per the ACG Acute Liver Failure Guidelines 2023 [7].`,recommendation:"Send ANA/SMA/IgG/LKM/SLA + viral panel from ED. Hepatology drives steroid timing. Transplant center if ALF criteria met.",confidence:"recommended",citation:[7,8,14],safetyLevel:"warning"},{id:"aj-bundle",type:"info",module:3,title:"Initial Bundle — Undifferentiated Acute Jaundice",body:`No life-threat hit yet; pattern fits a more measured workup. The bundle below is BROADER than the typical abdominal-pain bundle because the lethal causes hide in serologies and special studies that take hours to result. [1,2]

**THE BUNDLE:**
- **IV × 1-2, monitor**
- **NS or LR 1-2 L bolus** if any volume responsive feature; otherwise maintenance
- **NPO** until disposition / dietitian / hepatology guidance
- **Antiemetic:** [Ondansetron 4 mg IV](#/drug/ondansetron/nausea-vomiting). Avoid sedating antiemetics if any AMS risk.
- **Pain control if needed:** acetaminophen-free preparations only (use opioids sparingly; avoid NSAIDs if cirrhosis suspected). Consult hepatology before benzodiazepines (encephalopathy risk).
- **Laboratory bundle (do them all at once — turnaround drives disposition):**
  - CBC with diff, peripheral smear if hemolysis suspected
  - CMP with **fractionated (direct + indirect) bilirubin**
  - GGT + alk phos
  - AST + ALT
  - INR + PT + PTT + fibrinogen
  - Lipase + amylase
  - Ammonia (free-flowing venous sample, on ice)
  - **APAP level — mandatory, even if patient denies exposure**
  - Lactate, ABG if any organ dysfunction
  - Type and screen (CROSS if any bleeding risk)
  - Blood cultures × 2 if febrile
  - Hepatitis panel — HAV IgM, HBsAg, anti-HBc IgM, HCV Ab + HCV RNA, HEV IgM
  - HIV (acute hep workup standard)
  - Iron studies + ferritin (hemochromatosis / acute iron-related injury)
  - Ceruloplasmin if <40 yo
  - ANA, SMA, anti-LKM1, IgG (autoimmune workup)
  - Anti-mitochondrial Ab if cholestatic pattern (PBC)
  - β-hCG (every reproductive-age female)
  - LDH + haptoglobin + reticulocyte count if any hemolysis concern
- **Imaging triage:** see Module 4

**Reassess at 60-90 minutes** for response to bundle, lab returns, and emergence of red flags.

---
**Basis:** The laboratory panel, the fractionated-bilirubin-first evaluation sequence, and the viral / autoimmune / hemolysis / metabolic serology stack are from the AFP adult-jaundice evaluation reviews [1,2,15]. The mandatory acetaminophen level on every undifferentiated jaundiced or altered patient, regardless of reported exposure, follows the 2023 US/Canada multi-society acetaminophen consensus statement [17].`,citation:[1,2,15,17],next:"aj-reassess",summary:"IV + NPO + ondansetron + APAP-free analgesia + broad hepatic panel + APAP level (always) + viral / autoimmune / hemolysis workup. Reassess at 60-90 min.",safetyLevel:"warning"},{id:"aj-reassess",type:"question",module:3,title:"Reassess at 60-90 Minutes",body:`Re-examine: West Haven grade, vitals trend, lab returns, imaging findings, ability to tolerate PO.

---
**Basis:** Serial reassessment and the lab-pivot framework are from the AFP adult-jaundice evaluation reviews [1,2,15]. The escalation trigger — new or worsening encephalopathy with a rising INR — is the acute liver failure threshold defined in the ACG Acute Liver Failure Guidelines 2023 [7].`,options:[{label:"Lab pivot identified (high APAP / cholangitis / hemolysis / etc.) — branch fits",description:"Return to time-critical exclusions and follow the pivot branch",next:"aj-exclusions",urgency:"urgent"},{label:"No clear pivot + ongoing concern — needs imaging or extended observation",description:"Proceed to imaging decision or ED obs unit with serial exams + repeat labs",next:"aj-imaging"},{label:"New encephalopathy / INR climbing / acidosis / hypotension",description:"STOP. Go directly to the ALF pathway. Transplant center call NOW.",next:"aj-exc-alf",urgency:"critical"},{label:"Stable + benign pattern + isolated unconjugated hyperbili (Gilbert / mild hemolysis)",description:"Discharge bundle with outpatient hepatology follow-up",next:"aj-dispo-discharge"}],citation:[1,2,7,15],summary:"Pivot identified → exclusions branch. Equivocal → image/observe. New encephalopathy/INR climb → ALF pathway. Benign Gilbert pattern → discharge."},{id:"aj-imaging",type:"info",module:4,title:"Imaging Decision Cheat-Sheet",body:`Imaging strategy in jaundice is question-driven, NOT shotgun. The question is "obstruction vs hepatocellular vs vascular?" [11]

**RUQ US — first study in nearly every jaundice patient:**
- Cheap, fast, no radiation, no contrast
- Detects biliary dilation (sensitivity ~85% for obstruction)
- Detects gallstones, sludge, cholecystitis features (wall thickening, pericholecystic fluid, sonographic Murphy)
- Detects gross hepatic mass, ascites
- Bedside POCUS is acceptable for a quick obstruction screen if formal US delayed

**MRCP — for biliary tree mapping:**
- Non-invasive, no contrast, gold standard for biliary anatomy
- Use when: US shows dilation without clear cause; suspected stricture, cholangiocarcinoma, primary sclerosing cholangitis; need to plan ERCP
- Not first-line in the unstable patient

**CT abdomen/pelvis with IV contrast (pancreatic protocol if mass suspected):**
- Use when: suspected malignancy, suspected pancreatitis with jaundice overlay, suspected abscess, trauma, indeterminate US with persistent suspicion
- Identifies pancreatic head mass, hilar cholangiocarcinoma, hepatic metastases, vascular complications
- IV contrast considerations: hold if Cr rising acutely; usually safe in stable ALF

**CT angiography / venogram:**
- Use when: suspected Budd-Chiari, portal vein thrombosis, hepatic artery thrombosis (post-transplant)
- Pairs well with hepatic vein Doppler

**Hepatobiliary scintigraphy (HIDA) / cholescintigraphy:**
- Use when: clinical cholecystitis with non-diagnostic US, suspected biliary leak, biliary dyskinesia workup (outpatient)
- Not first-line in the ED for jaundice itself

**ERCP:**
- Therapeutic + diagnostic combined — choledocholithiasis extraction, stenting for obstruction, biliary decompression in cholangitis, brushings for cytology
- Performed by GI; not an ED study

**MRI brain (if encephalopathic):**
- Rule out cerebral edema in Grade III-IV encephalopathy before lumbar puncture or transfer
- Head CT first (faster), MRI if CT non-diagnostic and concern persists

**Sensitivity caveats:**
- US misses early obstruction when ducts have not yet dilated — clinical picture overrides
- CT misses early ischemic hepatitis; lab pattern + clinical context drives that diagnosis
- "Normal imaging" never excludes hepatocellular causes — APAP, viral, autoimmune are LAB diagnoses

---
**Basis:** Modality selection and sequencing — ultrasound as the initial study in the jaundiced adult, MRCP for biliary-tree mapping, contrast-enhanced CT for suspected mass or complication, CT/MR venography for suspected vascular occlusion, and ERCP as a therapeutic rather than diagnostic first step — follow ACR Appropriateness Criteria: Jaundice, which grades each modality by clinical variant [21]. ED-specific application and the sensitivity caveats are from the EB Medicine evidence review on jaundice in the ED [11]. Head imaging for grade III-IV encephalopathy per the ACG Acute Liver Failure Guidelines 2023 [7].`,citation:[7,11,21],next:"aj-dispo",summary:'RUQ US first for nearly everyone. MRCP for biliary tree mapping. CT/CTA for mass / vascular workup. ERCP is therapeutic. "Normal imaging" does not rule out hepatocellular causes.'},{id:"aj-dispo",type:"question",module:5,title:"Disposition",body:`Defer to deep-dive consult disposition criteria once a phenotype is committed. The framework below applies to undifferentiated jaundice or after the branch has been chosen.

---
**Basis:** Transplant-center referral and ICU triage thresholds are from the ACG Acute Liver Failure Guidelines 2023 [7], the AASLD ALF Position Paper [16], and the King's College Criteria [8]. Tokyo Guidelines 2018 severity grade drives the cholangitis lane [4]. General jaundice disposition and outpatient criteria are from the AFP adult-jaundice evaluation reviews [1,2,15].`,options:[{label:"Transplant center NOW — ALF, King's College met, Wilsonian ALF, refractory hemolysis with end-organ damage",description:"Transfer to liver transplant center; bridge therapies en route",next:"aj-dispo-transplant",urgency:"critical"},{label:"ICU admit — septic cholangitis, ischemic hepatitis with shock, ALF not yet meeting transplant criteria but trending wrong",description:"ICU level of care; hourly neuro / glucose / coag monitoring",next:"aj-dispo-icu",urgency:"urgent"},{label:"GI / Medicine floor — stable obstructive jaundice awaiting ERCP, stable workup-in-progress hepatitis, stable post-transfusion hemolysis",description:"Floor admission with appropriate consult service primary",next:"aj-dispo-floor"},{label:"Discharge — isolated unconjugated hyperbili (Gilbert pattern), stable known cirrhosis at baseline, very mild non-progressive pattern with reliable f/u",description:"Standard discharge bundle for benign-pattern jaundice with outpatient hepatology",next:"aj-dispo-discharge"}],citation:[1,2,4,7,8,15,16],summary:"Transplant center if ALF / King's College met. ICU for cholangitic shock / shock liver / progressing ALF. Floor for stable workup. Discharge only for Gilbert / mild stable patterns."},{id:"aj-dispo-transplant",type:"result",module:5,title:"Transplant Center Transfer — Criteria & Bundle",body:`**Indications for emergent transplant center transfer:** [7,8]
- **Acute liver failure** meeting [King's College Criteria](#/calculator/kings-college):
  - **APAP track:** arterial pH <7.3 after resuscitation OR (Cr >3.4 + INR >6.5 + Grade III-IV encephalopathy)
  - **Non-APAP track:** INR >6.5 OR any 3 of: age <10 or >40, non-A/non-B/DILI etiology, jaundice-to-encephalopathy >7 d, INR >3.5, bili >17.5
- **Wilsonian ALF** (poor prognosis without transplant regardless of criteria)
- **ALF with rapidly progressing encephalopathy or cerebral edema concern**
- **Refractory metabolic disturbance** despite optimal medical therapy

**Pre-transfer bundle:**
- Confirm transplant center acceptance and accepting attending name
- Confirm transport mode (rotor / fixed-wing / ground ALS — based on distance + acuity)
- Type and CROSS 4 units pRBC + 4 units FFP (for procedural needs at receiving center)
- Stabilize airway — intubate ahead of transport if Grade III-IV encephalopathy (don't crash en route)
- **NAC continuing** at appropriate rate (do not stop for transfer)
- Glucose check + D10W infusion if needed
- **Avoid** sedation that confounds neuro exam at receiving center; if intubated, propofol low-dose
- Vitamin K 10 mg IV (don't correct INR with FFP unless bleeding or procedure imminent)
- Foley + accurate I/O
- Empiric broad-spectrum antibiotics if any SBP / aspiration concern
- Head of bed 30°, normocapnia target, **induced mild hypernatremia target Na 145-150 mmol/L** (above normal, for ICP control)
- Family contact + advance directive review at sending facility
- Complete handoff document: timeline of injury, all labs trend (especially INR, bili, AST/ALT, ammonia, glucose, Cr), all interventions, current drips, code status, family contacts

\uD83D\uDED1 Do NOT delay transfer for confirmatory imaging or "stabilization" — the receiving center wants the patient early.
\uD83D\uDED1 Do NOT extubate or wean drips immediately pre-transport.

---
**Basis:** Transplant-center referral indications, the pre-transfer stabilization bundle, airway management for grade III-IV encephalopathy, glucose and sodium targets, vitamin K without empiric FFP correction, and the "transfer early" position are from the ACG Acute Liver Failure Guidelines 2023 [7] and the AASLD Position Paper on acute liver failure 2011 [16]. The King's College Criteria thresholds quoted above are as originally derived [8]. The Wilsonian-ALF exception (transplant regardless of King's College) reflects the AASLD Wilson disease guidance [12] and the revised King's / New Wilson Index [23].`,recommendation:"Confirm accepting attending + transport. Intubate before transport if Grade III-IV. Continue NAC. Vit K but NOT FFP unless bleeding. Complete handoff doc.",confidence:"definitive",citation:[7,8,12,16,23],safetyLevel:"critical",calculatorLinks:[{id:"kings-college",label:"King's College ALF criteria"}]},{id:"aj-dispo-icu",type:"result",module:5,title:"ICU Admission",body:`ICU level of care for jaundice patients meeting any of: [1,2,7]
- Septic shock from cholangitis (Tokyo TG18 Grade III)
- Ischemic hepatitis with ongoing hemodynamic instability
- ALF not yet meeting transplant criteria but trending wrong (rising INR, climbing ammonia, hypoglycemia despite D10W, falling MAP, rising Cr)
- Reynolds pentad without immediate ERCP availability — bridge with antibiotics + pressors + PTBD
- Massive hemolysis with end-organ damage (TTP, HUS with renal failure, AIHA with cardiac strain)
- Severe coagulopathic bleeding
- Wilsonian ALF awaiting transplant center transfer
- Encephalopathy Grade ≥2 with airway protection concern

**ICU bundle:**
- Arterial line + central line as needed
- Hourly neuro checks (West Haven grade trend)
- Hourly glucose checks (ALF gluconeogenesis failure)
- q2-4 h coag panel (INR trend is prognostic — do NOT correct with FFP unless bleeding or procedure)
- q6 h ammonia trend
- Vit K 10 mg IV daily
- Lactulose for Grade ≥2 encephalopathy (controversial in pure ALF — coordinate with hepatology / transplant center)
- Empiric broad-spectrum antibiotics threshold low (SBP, aspiration risk)
- Glucose D10W infusion if any hypoglycemia
- NPO; nutrition per hepatology
- Head of bed 30°, normocapnia, **Na target 145-150 mmol/L (induced mild hypernatremia, not normonatremia)**
- Hepatology + transplant center daily contact
- Critical-care nephrology if Cr rising (CRRT preferred over IHD for hemodynamic stability)

\uD83D\uDED1 Do NOT correct INR with FFP unless actively bleeding or pre-procedure.
\uD83D\uDED1 Do NOT delay transplant center call to "see if they get better" — patients can crash overnight.

---
**Basis:** ICU criteria, the hourly neurologic and glucose monitoring intervals, serial coagulation and ammonia trending, the do-not-correct-INR position, low-threshold empiric antibiotics, head-of-bed and sodium targets, and CRRT preference over intermittent hemodialysis are from the ACG Acute Liver Failure Guidelines 2023 [7] and the AASLD Position Paper on acute liver failure 2011 [16]. Septic-shock criteria and resuscitation targets for the cholangitic lane are from the Surviving Sepsis Campaign 2021 guidelines [20]; Tokyo Guidelines 2018 Grade III definition [4]. General jaundice evaluation framework [1,2].`,recommendation:"ICU with hourly neuro/glucose, q2-4h coag, q6h ammonia. Vit K daily, NOT FFP. Low threshold for empiric antibiotics. Hepatology + transplant center daily contact.",confidence:"recommended",citation:[1,2,4,7,16,20],safetyLevel:"critical"},{id:"aj-dispo-floor",type:"result",module:5,title:"Floor Admission",body:`Floor-level admission appropriate for: [1,2]
- Stable obstructive jaundice awaiting ERCP (no cholangitis features, no shock, stable vitals)
- Stable hepatitis workup in progress (viral, autoimmune, drug-induced) without encephalopathy or coagulopathy
- Stable post-transfusion hemolysis without ongoing hemodynamic concern
- Acute pancreatitis with mild jaundice (link to [Acute Pancreatitis](#/tree/acute-pancreatitis) for severity scoring)
- Tokyo Grade I-II cholangitis after antibiotic initiation and clinical improvement (ERCP within 24-72 h)

**Service selection:**
- **GI / hepatology primary** for: ERCP-pending obstruction, hepatitis workup, decompensated chronic liver disease ruling out ACLF
- **Surgical service** for: cholecystitis with surgical consult on board, complicated biliary disease with planned operative intervention
- **Medicine primary with hepatology consult** for: mild hepatitis, mild ischemic hepatitis post-resuscitation, stable autoimmune workup
- **Hematology consult** for: post-transfusion hemolysis monitoring, AIHA on steroids
- **Oncology consult** for: confirmed or suspected malignant biliary obstruction

**Floor admission requirements:**
- Vitals stable (no vasopressor need)
- West Haven grade 0-1 (no encephalopathy of clinical concern)
- INR <2 (rising INR ≥2 is not floor-appropriate)
- No active bleeding
- Able to protect airway
- Pain controlled
- Reliable parameters for escalation (rapid-response criteria established)

**Handoff content (one-pass):**
1. Etiology committed-to vs differential remaining
2. APAP level (always state)
3. AST / ALT / INR / bili / alk phos trends
4. Imaging results
5. Antibiotics given (drug + time) + plan duration
6. Pending serologies (hepatitis panel, autoimmune workup, ceruloplasmin) and expected ETA
7. ERCP / procedural plan + service contacted
8. Coagulation status — Vit K given? FFP / PCC given (and why)?
9. Hepatology / GI / oncology consult names and call-back times
10. Code status + advance directives

---
**Basis:** Ward-level admission and the general jaundice evaluation/handoff framework are from the AFP adult-jaundice evaluation reviews [1,2] and the current 2025 AFP update [15]. The Tokyo Grade I-II cholangitis floor pathway and the ERCP-within-24-72 h window are from Tokyo Guidelines 2018 diagnostic criteria and severity grading [4].`,recommendation:"Floor admit per dominant diagnosis. Service primary by diagnosis. Confirm stability criteria. Handoff covers serology ETAs and consult call-back times.",confidence:"recommended",citation:[1,2,4,15],safetyLevel:"warning"},{id:"aj-dispo-discharge",type:"result",module:5,title:"Discharge — Universal Checklist",body:`**Discharge is rare in acute jaundice and requires:** [1,2]

1. **Isolated indirect hyperbili pattern fitting Gilbert syndrome:**
   - Indirect bili dominant (direct <20% of total)
   - Total bili usually <5 mg/dL, often <3
   - Normal AST / ALT / alk phos / GGT / CBC / smear
   - Asymptomatic or only mild fatigue
   - Common triggers identified (fasting, illness, dehydration, exertion)
   - **Confirm Gilbert with outpatient repeat** — never label on a single ED visit if pattern atypical
2. **Known stable cirrhosis at baseline** with no acute decompensation (no AMS, no GI bleed, no SBP signs, no Cr rise, no new ascites)
3. **Very mild non-progressive viral hepatitis** with stable labs, no coagulopathy, no encephalopathy, reliable f/u within 48-72 h
4. **Mild hemolysis with known stable etiology** (sickle trait, hereditary spherocytosis at baseline) and no end-organ involvement

**Universal prerequisites:**
- INR <1.5
- No encephalopathy (West Haven 0)
- AST / ALT not rising
- Bili not rapidly climbing
- Tolerating PO
- β-hCG documented in reproductive-age females
- APAP level documented as negligible
- Hepatitis panel + autoimmune workup pending OR negative (depends on pretest probability)
- **Written return precautions** covering:
  - Worsening yellowing
  - Confusion, drowsiness, personality change
  - New abdominal pain, especially RUQ + fever
  - Vomiting that prevents PO
  - Dark urine + light stool worsening
  - Bleeding (nose, gums, GI, IV-site)
  - Itching that does not respond to outpatient measures
- **48-72 h follow-up arranged with hepatology or PCP** — booked, not just recommended
- **Avoid hepatotoxic agents** until cleared: NO acetaminophen, NO NSAIDs, NO alcohol, NO new supplements (kava, comfrey, chaparral, jin bu huan, herbal stacks)
- **Driving / occupational restrictions** if any encephalopathy concern

\uD83D\uDED1 **Do NOT discharge if ANY of:**
- Encephalopathy, even mild
- INR ≥1.5 of any etiology
- AST / ALT climbing on serial labs
- Bili rapidly climbing
- New jaundice in age ≥50 without clear non-malignant explanation
- Painless obstructive pattern (these go in)
- Unable to confirm pregnancy status
- Unable to arrange rapid outpatient follow-up
- Unable to abstain from hepatotoxic agents reliably
- Cannot return reliably for recheck

---
**Basis:** The Gilbert pattern (indirect-predominant bilirubin with otherwise normal hepatic panel), the isolated-hyperbilirubinemia vs hepatocellular vs cholestatic split, the age ≥50 painless-jaundice red flag, and the outpatient follow-up framework are from the AFP adult-jaundice evaluation reviews [1,2] and the current 2025 AFP update [15]. INR ≥1.5 with encephalopathy as the acute-liver-failure boundary that precludes discharge is from the ACG Acute Liver Failure Guidelines 2023 [7] and the AASLD Position Paper on acute liver failure 2011 [16].`,recommendation:"Discharge only for Gilbert / known stable baseline / very mild non-progressive pattern. INR <1.5, no encephalopathy, PO tolerated, written precautions, 48-72 h hepatology / PCP recheck.",confidence:"definitive",citation:[1,2,7,15,16],safetyLevel:"warning"}],b=[{text:"Sick check FIRST — West Haven grade + 4-question screen (APAP, Charcot, encephalopathy, recent shock). Resus parallel if unstable, encephalopathic, or coagulopathic.",nodeId:"aj-start"},{text:"Charcot triad (fever + RUQ pain + jaundice) → cholangitis. Blood cultures → antibiotics within 1 hour. Emergent ERCP for Tokyo Grade III.",nodeId:"aj-exc-cholangitis"},{text:"Send APAP level on EVERY jaundice + altered patient — even with no reported exposure. Start NAC empirically if any clinical concern; do not trust a low level in delayed presentation.",nodeId:"aj-exc-apap"},{text:"Do NOT discontinue NAC at 21 hours unless ALL of: APAP undetectable (<10 mcg/mL), INR ≤1.5, ALT <1000 and trending down (≤50% of peak), no encephalopathy.",nodeId:"aj-exc-apap"},{text:"ALF = encephalopathy + INR ≥1.5 + no known cirrhosis. Kings College from arrival. NAC for ALL ALF (not just APAP). Transplant center call within 1 hour.",nodeId:"aj-exc-alf"},{text:"Do NOT correct INR with FFP in ALF unless actively bleeding or pre-procedure — it erases the prognostic signal.",nodeId:"aj-exc-alf"},{text:"Massive hemolysis pattern (indirect bili + ↓haptoglobin + ↑LDH + smear) → heme consult; suspected TTP → emergency plasma exchange, NO platelets.",nodeId:"aj-exc-hemolysis"},{text:"AST/ALT >1000 + recent shock state = ischemic hepatitis. Fix the upstream perfusion failure. Repeat LFTs at 12-24 h — rapid fall confirms diagnosis.",nodeId:"aj-exc-ischemic"},{text:"Painless jaundice + weight loss + age ≥50 = malignant obstruction until proven otherwise. RUQ US + CT pancreatic protocol + GI for ERCP.",nodeId:"aj-exc-obstruction"},{text:"Young patient + ALF + low alk phos + Coombs-negative hemolysis = Wilson disease. Order ceruloplasmin + 24-h urine copper + slit-lamp from ED. Transplant is definitive therapy.",nodeId:"aj-exc-wilson"},{text:"Do NOT discharge an unexplained ascites + jaundice + hepatomegaly patient without ruling out Budd-Chiari — Doppler US is fast and sensitive.",nodeId:"aj-exc-budd-chiari"},{text:"Do NOT start steroids empirically without hepatology buy-in unless ALF physiology and no alternative — steroids can worsen undiagnosed viral hepatitis or HSV hepatitis.",nodeId:"aj-exc-aih"},{text:"Glucose monitoring q1h in any suspected ALF — hypoglycemia from failed gluconeogenesis is common and lethal.",nodeId:"aj-exc-alf"},{text:"Initial bundle includes broad serology stack at once (hepatitis panel, ANA/SMA/IgG, ceruloplasmin if <40, APAP level, hemolysis workup) — turnaround drives disposition.",nodeId:"aj-bundle"},{text:"New encephalopathy or INR climbing after the bundle = STOP, go directly to ALF pathway and call transplant center.",nodeId:"aj-reassess"},{text:'Stabilize airway — intubate ahead of transport if Grade III-IV encephalopathy. Do NOT delay transfer for confirmatory imaging or "stabilization" — the receiving center wants the patient early.',nodeId:"aj-dispo-transplant"},{text:"Discharge requires INR <1.5, no encephalopathy, no rising LFTs/bili, APAP negligible, β-hCG documented, 48-72 h hepatology/PCP recheck booked, written precautions, abstain from hepatotoxic agents.",nodeId:"aj-dispo-discharge"}],c=[{num:1,text:"Roche SP, Kobos R. Jaundice in the adult patient. Am Fam Physician. 2004;69(2):299-304. PMID: 14765767. https://pubmed.ncbi.nlm.nih.gov/14765767/ (superseded for current practice by refs 2 and 15; retained for the classic evaluation framework)"},{num:2,text:"Fargo MV, Grogan SP, Saguil A. Evaluation of jaundice in adults. Am Fam Physician. 2017;95(3):164-168. PMID: 28145671. https://pubmed.ncbi.nlm.nih.gov/28145671/ (updated by ref 15)"},{num:3,text:"Pirani T, Weingart S. EMCrit 386 — Liver I: Fulminant Acute Liver Failure. EMCrit Blog. Published October 19, 2024. https://emcrit.org/emcrit/acute-liver-failure/ — Expert commentary / podcast (tertiary source, no PMID or DOI). Not used as sole basis for any directive; see refs 7 and 16 for the guideline basis."},{num:4,text:"Kiriyama S, Kozaka K, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):17-30. PMID: 29032610. doi:10.1002/jhbp.512"},{num:5,text:"Heard KJ. Acetylcysteine for acetaminophen poisoning. N Engl J Med. 2008;359(3):285-292. PMID: 18635433. doi:10.1056/NEJMct0708278"},{num:6,text:"Lee WM, Hynan LS, Rossaro L, et al. Intravenous N-acetylcysteine improves transplant-free survival in early stage non-acetaminophen acute liver failure. Gastroenterology. 2009;137(3):856-864. PMID: 19524577. doi:10.1053/j.gastro.2009.06.006 (published in Gastroenterology, not NEJM; benefit was confined to grade I-II encephalopathy)"},{num:7,text:"Shingina A, Mukhtar N, Wakim-Fleming J, et al. Acute Liver Failure Guidelines. Am J Gastroenterol. 2023;118(7):1128-1153. PMID: 37377263. doi:10.14309/ajg.0000000000002340"},{num:8,text:"O'Grady JG, Alexander GJ, Hayllar KM, Williams R. Early indicators of prognosis in fulminant hepatic failure. Gastroenterology. 1989;97(2):439-445. PMID: 2490426. doi:10.1016/0016-5085(89)90081-4"},{num:9,text:"Phillips J, Henderson AC. Hemolytic anemia: evaluation and differential diagnosis. Am Fam Physician. 2018;98(6):354-361. PMID: 30215915. https://pubmed.ncbi.nlm.nih.gov/30215915/"},{num:10,text:"Henrion J. Hypoxic hepatitis. Liver Int. 2012;32(7):1039-1052. PMID: 22098491. doi:10.1111/j.1478-3231.2011.02655.x"},{num:11,text:"Taylor T, Wheatley M. Jaundice in the emergency department: meeting the challenges of diagnosis and treatment. Emerg Med Pract. 2018;20(4):1-24. PMID: 29565526. https://pubmed.ncbi.nlm.nih.gov/29565526/"},{num:12,text:"Schilsky ML, Roberts EA, Bronstein JM, et al. A multidisciplinary approach to the diagnosis and management of Wilson disease: executive summary of the 2022 Practice Guidance on Wilson disease from the American Association for the Study of Liver Diseases. Hepatology. 2023;77(4):1428-1455. PMID: 36152019. doi:10.1002/hep.32805 (full guidance: PMID 36151586)"},{num:13,text:"Northup PG, Garcia-Pagan JC, Garcia-Tsao G, et al. Vascular liver disorders, portal vein thrombosis, and procedural bleeding in patients with liver disease: 2020 Practice Guidance by the American Association for the Study of Liver Diseases. Hepatology. 2021;73(1):366-413. PMID: 33219529. doi:10.1002/hep.31646"},{num:14,text:"Mack CL, Adams D, Assis DN, et al. Diagnosis and management of autoimmune hepatitis in adults and children: 2019 practice guidance and guidelines from the American Association for the Study of Liver Diseases. Hepatology. 2020;72(2):671-722. PMID: 31863477. doi:10.1002/hep.31065"},{num:15,text:"Nelson M, Mulani SR, Saguil A. Evaluation of jaundice in adults. Am Fam Physician. 2025;111(1):25-30. PMID: 39823630. https://pubmed.ncbi.nlm.nih.gov/39823630/"},{num:16,text:"Lee WM, Stravitz RT, Larson AM. Introduction to the revised American Association for the Study of Liver Diseases Position Paper on acute liver failure 2011. Hepatology. 2012;55(3):965-967. PMID: 22213561. doi:10.1002/hep.25551"},{num:17,text:"Dart RC, Mullins ME, Matoushek T, et al. Management of acetaminophen poisoning in the US and Canada: a consensus statement. JAMA Netw Open. 2023;6(8):e2327739. PMID: 37552484. doi:10.1001/jamanetworkopen.2023.27739 (America’s Poison Centers, AACT, ACMT, CAPCC — includes the acetylcysteine stopping criteria and the revised Rumack-Matthew nomogram)"},{num:18,text:"Gomi H, Solomkin JS, Schlossberg D, et al. Tokyo Guidelines 2018: antimicrobial therapy for acute cholangitis and cholecystitis. J Hepatobiliary Pancreat Sci. 2018;25(1):3-16. PMID: 29090866. doi:10.1002/jhbp.518"},{num:19,text:"Mukai S, Itoi T, Baron TH, et al. Indications and techniques of biliary drainage for acute cholangitis in updated Tokyo Guidelines 2018. J Hepatobiliary Pancreat Sci. 2017;24(10):537-549. PMID: 28834389. doi:10.1002/jhbp.496"},{num:20,text:"Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063-e1143. PMID: 34605781. doi:10.1097/CCM.0000000000005337"},{num:21,text:"Hindman NM, Arif-Tiwari H, Kamel IR, et al. ACR Appropriateness Criteria® Jaundice. J Am Coll Radiol. 2019;16(5S):S126-S140. PMID: 31054739. doi:10.1016/j.jacr.2019.02.012"},{num:22,text:"Korman JD, Volenberg I, Balko J, et al. Screening for Wilson disease in acute liver failure: a comparison of currently available diagnostic tests. Hepatology. 2008;48(4):1167-1174. PMID: 18798336. doi:10.1002/hep.22446 (source of the alkaline phosphatase:total bilirubin <4 and AST:ALT >2.2 combination)"},{num:23,text:"Dhawan A, Taylor RM, Cheeseman P, et al. Wilson's disease in children: 37-year experience and revised King's score for liver transplantation. Liver Transpl. 2005;11(4):441-448. PMID: 15776453. doi:10.1002/lt.20352 (revised King's / New Wilson Index)"},{num:24,text:"Zheng XL, Vesely SK, Cataland SR, et al. ISTH guidelines for treatment of thrombotic thrombocytopenic purpura. J Thromb Haemost. 2020;18(10):2496-2502. PMID: 32914526. doi:10.1111/jth.15010 (2025 focused update: PMID 40533296, doi:10.1016/j.jtha.2025.06.002)"},{num:25,text:"Siu JT, Nguyen T, Turgeon RD. N-acetylcysteine for non-paracetamol (acetaminophen)-related acute liver failure. Cochrane Database Syst Rev. 2020;12(12):CD012123. PMID: 33294991. doi:10.1002/14651858.CD012123.pub2 (active review, not withdrawn; two RCTs, low-certainty evidence)"},{num:26,text:"Koch DG, Tillman H, Durkalski V, Lee WM, Reuben A. Development of a Model to Predict Transplant-free Survival of Patients With Acute Liver Failure. Clin Gastroenterol Hepatol. 2016;14(8):1199-1206.e2. PMID: 27085758. doi:10.1016/j.cgh.2016.03.046 (US Acute Liver Failure Study Group registry; source of the ALFSG Prognostic Index and the head-to-head discrimination figures - ALFSG model c-statistic 0.843 vs King’s College APAP 0.560 - and of the etiology-specific transplant-free survival rates cited above)"}],d=a.length,e=["Sick Check","Time-Critical Exclusions","Initial Bundle + Reassess","Imaging","Disposition"];export{d as ACUTE_JAUNDICE_HUB_NODE_COUNT,a as ACUTE_JAUNDICE_HUB_NODES,e as ACUTE_JAUNDICE_HUB_MODULE_LABELS,b as ACUTE_JAUNDICE_HUB_CRITICAL_ACTIONS,c as ACUTE_JAUNDICE_HUB_CITATIONS};
