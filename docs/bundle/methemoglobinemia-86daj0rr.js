import"./shared-5v15kf1h.js";var a=[{id:"methb-start",type:"question",module:1,title:"Methemoglobinemia - Recognition",body:`**MetHb Overview**

Methemoglobinemia occurs when hemoglobin iron is oxidized from ferrous (Fe2+) to ferric (Fe3+) state, rendering it **unable to bind oxygen**. Normal MetHb is <2%. [1][2]

**Classic presentation:**
- **Cyanosis unresponsive to supplemental oxygen** (pathognomonic)
- SpO2 reads **82-86%** despite high FiO2 (pulse ox plateau)
- **Chocolate brown blood** that does not turn red on exposure to air [1][3]
- Symptoms: headache, fatigue, dyspnea, confusion, tachycardia

**Severity by MetHb level:** [1][2]
| Level | Presentation |
|-------|-------------|
| <3% | Normal |
| 3-15% | Asymptomatic to mild cyanosis |
| 15-30% | Fatigue, headache, dyspnea, tachycardia |
| 30-50% | Confusion, syncope, chest pain, severe dyspnea |
| 50-70% | Arrhythmias, seizures, coma |
| >70% | Death |

What is the clinical presentation?`,images:[{src:"images/methemoglobinemia/chocolate-brown-blood.jpg",alt:"Syringe containing chocolate-brown blood from a patient with methemoglobinemia — the blood remains dark brown rather than turning red when exposed to air",caption:"Methemoglobinemia — chocolate-brown blood that does NOT turn red on air exposure. SpO₂ plateaus at 82-86% despite 100% O₂ (co-oximetry required for true MetHb%). Treat with methylene blue 1-2 mg/kg IV. (Nappe TM, Pacelli AM, Katz K, CC BY-SA 4.0, via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:ChocolateBrownBlood.jpg)"}],citation:[1,2,3],calculatorLinks:[{id:"methb-level",label:"MetHb Level Interpreter"}],options:[{label:"Mild symptoms",description:"Cyanosis, headache, fatigue - alert and oriented",next:"methb-mild"},{label:"Moderate symptoms",description:"Confusion, dyspnea, tachycardia, syncope",next:"methb-moderate",urgency:"urgent"},{label:"Severe / Critical",description:"Seizures, coma, arrhythmias, cardiovascular collapse",next:"methb-severe",urgency:"critical"},{label:"Asymptomatic / Incidental",description:"Elevated MetHb on labs, no symptoms",next:"methb-asymptomatic"}],summary:"Cyanosis no O2 response + SpO2 82-86% — brown blood"},{id:"methb-mild",type:"info",module:1,title:"Mild Methemoglobinemia (MetHb 10-20%)",body:`**Typical symptoms:**
- Cyanosis (may be subtle)
- Headache
- Fatigue, malaise
- Mild dyspnea on exertion

**Key finding:** Cyanosis that does NOT improve with supplemental O2. [1]

**Pulse oximetry:** Reads falsely in the 80s because MetHb absorbs light at wavelengths similar to both oxy- and deoxyhemoglobin. SpO2 plateaus at ~82-86% regardless of true oxygenation. [1][3]

**Brown blood test:** Place drop of blood on white gauze. Normal deoxygenated blood turns red when exposed to air. MetHb blood **stays chocolate brown**. [1][2]

**Proceed to diagnosis and identify causative agent.**`,citation:[1,2,3],next:"methb-causes",summary:"10-20%: pulse ox falsely 82-86% regardless",skippable:!0},{id:"methb-moderate",type:"info",module:1,title:"Moderate Methemoglobinemia (MetHb 20-40%)",body:`**Symptoms:**
- Altered mental status / confusion
- Dyspnea at rest
- Tachycardia
- Syncope or presyncope
- Chest pain
- Dizziness, weakness

**Physical exam:**
- Central cyanosis (lips, mucous membranes)
- Tachycardia
- Tachypnea
- May appear anxious or confused

**Key principle:** MetHb level does not always correlate with symptoms. Patients with baseline anemia or cardiopulmonary disease tolerate MetHb poorly. Calculate **functional hemoglobin**: [3]

**Functional Hb = Total Hb x (1 - MetHb%)**

This determines true oxygen-carrying capacity.`,citation:[1,3],calculatorLinks:[{id:"methb-functional-hb",label:"Functional Hb Calculator"}],next:"methb-causes",summary:"20-40%: confusion, dyspnea — functional Hb = capacity"},{id:"methb-severe",type:"info",module:1,title:"Severe Methemoglobinemia (MetHb >40%)",body:`**CRITICAL - Immediate intervention required**

**Symptoms:**
- Seizures
- Coma
- Cardiac arrhythmias
- Myocardial ischemia
- Cardiovascular collapse
- Death (usually >70%)

**Immediate actions:**
1. **High-flow O2** via NRB - increases dissolved plasma O2
2. **IV access** - prepare for methylene blue
3. **Cardiac monitoring** - treat arrhythmias per ACLS
4. **Draw co-oximetry STAT** (venous or arterial)
5. **Give [Methylene Blue](#/drug/methylene-blue/methemoglobinemia)** empirically if high clinical suspicion

**Do NOT wait for lab confirmation** if patient is critically ill. Methylene blue is both diagnostic and therapeutic. [1][2]`,citation:[1,2],next:"methb-treatment-decision",summary:">40%: seizures, coma — MB empirically, no wait",safetyLevel:"critical"},{id:"methb-asymptomatic",type:"info",module:1,title:"Asymptomatic / Incidental Elevated MetHb",body:`**Incidental finding on co-oximetry:**

**Normal MetHb levels:**
- Non-smoker: <2%
- Smoker: up to 3-4%

**If MetHb elevated but patient is asymptomatic:**
1. Confirm no subtle symptoms (formal neuro exam)
2. Identify and remove causative agent
3. High-flow O2 via NRB
4. Serial MetHb levels q2-4h to confirm declining
5. Monitor for symptom development

**Treatment threshold:** [1][2]
- **Symptomatic:** Treat regardless of level
- **Asymptomatic but MetHb >30%:** Strongly consider treatment
- **Asymptomatic MetHb 20-30%:** Consider treatment, especially with comorbidities

Most mild cases resolve with removal of offending agent + supportive care.`,citation:[1,2],next:"methb-causes",summary:"Remove cause, O2, co-oximetry q2-4h until declining"},{id:"methb-causes",type:"info",module:2,title:"Common Causes of Acquired Methemoglobinemia",body:`**Causative Agents List**

**Most common drug causes:** [1][2][4]

**Local anesthetics:**
- **Benzocaine** (most common cause - Hurricaine spray, Cetacaine)
- Prilocaine (EMLA cream)
- Lidocaine (less common but reported)
- Articaine

**Antimicrobials:**
- **Dapsone** (most frequent overall in retrospective studies) [4]
- Trimethoprim-sulfamethoxazole
- Nitrofurantoin

**Nitrates/Nitrites:**
- Nitroglycerin, nitroprusside
- Amyl nitrite (poppers)
- Sodium nitrite (suicide attempts, meat preservatives)
- Well water contamination (infants)
- Inhaled nitric oxide

**Others:**
- Phenazopyridine (Pyridium/AZO)
- Metoclopramide
- Rasburicase
- Aniline dyes
- Naphthalene (mothballs)`,citation:[1,2,4],next:"methb-workup",summary:"Benzocaine, dapsone, nitrates — identify and remove"},{id:"methb-workup",type:"info",module:2,title:"Diagnostic Workup",body:`**Essential testing:**

**1. Co-oximetry (GOLD STANDARD):** [1][2]
- Directly measures MetHb percentage
- **Venous or arterial - both accurate**
- Standard pulse ox and ABG O2 sat CANNOT detect MetHb

**2. ABG/VBG:**
- PaO2 is **NORMAL** (dissolved O2 unaffected)
- Calculated O2 sat is **NORMAL** (falsely reassuring!)
- Creates classic **"saturation gap"**: Normal PaO2 + low SpO2 = MetHb [1]

**3. Additional labs:**
- CBC (assess baseline Hb - functional Hb = total Hb x [1 - MetHb%])
- BMP
- Lactate (tissue hypoxia marker)
- G6PD level (affects treatment choice - can send but do NOT delay treatment)
- Reticulocyte count (hemolysis screen)

**4. Bedside test:**
- Place blood on white gauze - chocolate brown color that does NOT turn red = MetHb [1][2]

**5. Detailed medication/exposure history**`,citation:[1,2],next:"methb-treatment-decision",summary:"Co-oximetry gold standard — pulse ox CANNOT detect",safetyLevel:"warning"},{id:"methb-treatment-decision",type:"question",module:3,title:"Treatment Decision",body:`**Indications for Methylene Blue:** [1][2][5]

**Definite indications:**
- MetHb >30%
- Symptomatic at any level (dyspnea, confusion, chest pain, syncope)
- Signs of tissue hypoxia (elevated lactate, ischemia)

**Consider treatment:**
- MetHb 20-30% even if minimal symptoms
- Lower thresholds in patients with:
  - Anemia
  - Cardiopulmonary disease
  - Elderly

**Important:** Check G6PD status before treatment if possible, but **do NOT delay treatment** in critically ill patients. Methylene blue is contraindicated in G6PD deficiency. [5][6]

Does the patient have known or suspected G6PD deficiency?`,citation:[1,2,5,6],options:[{label:"No - G6PD normal or unknown",description:"Proceed with methylene blue",next:"methb-mb-protocol"},{label:"Yes - Known G6PD deficiency",description:"Methylene blue contraindicated - use alternatives",next:"methb-g6pd",urgency:"urgent"},{label:"Uncertain - High-risk ethnicity",description:"African, Mediterranean, Middle Eastern, Asian descent",next:"methb-g6pd-uncertain"},{label:"Not indicated - mild case",description:"MetHb <20%, asymptomatic, stable",next:"methb-supportive"}],summary:"Treat >30% or symptomatic — G6PD check but NO delay"},{id:"methb-mb-protocol",type:"info",module:3,title:"Methylene Blue Protocol",body:`**[Methylene Blue](#/drug/methylene-blue/methemoglobinemia) - First-line treatment** [1][2][5]

**Dosing:**
- **1 mg/kg IV** (FDA-labeled dose). Dose in mg, then check the vial: ProvayBlue is 0.5% (5 mg/mL), so 1 mg/kg = 0.2 mL/kg; a 1% (10 mg/mL) product = 0.1 mL/kg
- Infuse over **5 minutes** (push too fast causes chest pain)
- May repeat **1 mg/kg once, 1 hour after the first dose**, if MetHb is still above 30% or symptoms persist
- If MetHb has not resolved after **2 doses** (1 mg/kg each, 1 hour apart), stop re-dosing and move to alternative therapy. Single doses ≥3 mg/kg cause hypotension and reduced oxygenation; cumulative ≥7 mg/kg is overdose range, not a target [7]

**Mechanism:**
- Acts as electron carrier in NADPH-dependent methemoglobin reductase pathway
- Reduces ferric (Fe3+) back to ferrous (Fe2+)
- Requires G6PD for NADPH production

**Expected response:**
- MetHb should decrease by 50% within 30-60 minutes [1]
- Cyanosis improves, symptoms resolve
- Repeat co-oximetry in 30-60 minutes

**Side effects:**
- Blue-green discoloration of urine and skin (expected)
- Chest pain if infused too rapidly
- Interferes with pulse oximetry (falsely low readings for hours)

**BOXED WARNING - Serotonin syndrome (ProvayBlue label):**
- Methylene blue can cause serious or fatal serotonin syndrome when combined with serotonergic drugs or opioids: SSRIs, SNRIs, MAOIs, opioids; also bupropion, buspirone, clomipramine, mirtazapine, linezolid, dextromethorphan
- Check the medication list before dosing. Avoid the combination when possible. If methylene blue cannot be withheld, use the lowest possible dose and observe for CNS effects (agitation, clonus, hyperthermia) for up to 4 hours after the dose`,citation:[1,2,5],calculatorLinks:[{id:"methb-blue-dosing",label:"MB Dosing Calculator"}],treatment:{firstLine:{drug:"Methylene Blue 1%",dose:"1-2 mg/kg",route:"IV over 5 minutes",frequency:"May repeat in 30-60 min if no response",duration:"Until MetHb normalizes",notes:"Max total dose 7 mg/kg. Higher doses can paradoxically cause MetHb. Blue urine is expected."},monitoring:"Co-oximetry at 30-60 min post-dose. Serial MetHb levels q2-4h. Monitor for hemolysis if G6PD status unknown."},next:"methb-mb-refractory",summary:"MB 1-2mg/kg IV 5min — max 7mg/kg, more = worse",safetyLevel:"critical"},{id:"methb-mb-refractory",type:"question",module:3,title:"Response to Methylene Blue",body:`**Assess response at 30-60 minutes:**

**Good response:**
- MetHb decreased by >50%
- Symptoms improving
- Cyanosis resolving

**Poor response / Refractory:**
- MetHb not improving or worsening
- Consider:
  1. **Unrecognized G6PD deficiency** (most common cause)
  2. **Ongoing exposure** to causative agent (dapsone has long half-life)
  3. **Inadequate dosing**
  4. **Sulfhemoglobinemia** (mimics MetHb but does not respond to MB)
  5. **NADPH reductase deficiency** (rare)

**Rebound MetHb:** Common with dapsone and aniline dyes due to long half-lives and enterohepatic circulation. May need repeated dosing or activated charcoal. [4]

What is the response?`,citation:[1,4,5],options:[{label:"Good response",description:"MetHb decreasing, symptoms improving",next:"methb-disposition"},{label:"No response - suspect G6PD",description:"MetHb unchanged or hemolysis developing",next:"methb-g6pd",urgency:"urgent"},{label:"Rebound MetHb",description:"Initial response but MetHb rising again",next:"methb-rebound"},{label:"Refractory severe case",description:"Critical despite treatment",next:"methb-rescue",urgency:"critical"}],summary:"No response 30-60min: G6PD, exposure, sulfhemoglobin"},{id:"methb-rebound",type:"info",module:3,title:"Rebound Methemoglobinemia",body:`**Rebound occurs with agents that have prolonged half-lives:** [4]

**High-risk agents:**
- **Dapsone** (t1/2 ~24-30 hours, enterohepatic circulation)
- **Aniline dyes**
- **Phenazopyridine**

**Management:**

**1. Repeat methylene blue:**
- Give additional 1 mg/kg doses as needed
- Monitor q2-4h for rebound

**2. Activated charcoal:**
- Multiple-dose activated charcoal (MDAC) for dapsone
- 25-50g q4-6h for 24-48 hours
- Interrupts enterohepatic recirculation [4]

**3. Cimetidine:**
- 400 mg IV/PO q6h
- Inhibits CYP450 metabolism of dapsone to hydroxylamine (more toxic metabolite) [4]
- Alternative: ketoconazole

**4. Prolonged monitoring:**
- ICU admission for 24-48 hours
- Serial MetHb levels q4-6h`,citation:[4],treatment:{firstLine:{drug:"Methylene Blue 1%",dose:"1 mg/kg",route:"IV",frequency:"Repeat PRN for rebound",duration:"Until sustained MetHb <10%",notes:"For rebound: consider MDAC + cimetidine for dapsone."},alternative:{drug:"Activated Charcoal (MDAC)",dose:"25-50g",route:"PO/NG",frequency:"Every 4-6 hours",duration:"24-48 hours",notes:"For dapsone/aniline dyes. Interrupts enterohepatic circulation."},monitoring:"Serial MetHb q4-6h for minimum 24-48 hours. Watch for rebound."},next:"methb-disposition",summary:"Dapsone rebound — MB repeat + charcoal + cimetidine"},{id:"methb-g6pd",type:"info",module:4,title:"G6PD Deficiency - Methylene Blue Contraindicated",body:`**Methylene blue is CONTRAINDICATED in G6PD deficiency** [5][6][7]

**Why it fails:**
- Methylene blue requires NADPH to work
- G6PD is essential for NADPH production via hexose monophosphate shunt
- In G6PD deficiency: insufficient NADPH, methylene blue cannot be reduced
- **Worse:** Methylene blue becomes an oxidant and causes HEMOLYSIS [6]

**FDA Warning (2024):** Treatment with methylene blue may result in severe hemolysis and severe anemia in G6PD-deficient patients. [7]

**Clinical clues to G6PD deficiency:**
- High-risk ethnicities: African, Mediterranean, Middle Eastern, Asian
- History of hemolytic episodes with infections or drugs
- Methylene blue given but MetHb worsening + new anemia

**Alternative therapies for G6PD-deficient patients:**
1. **Ascorbic Acid (Vitamin C)** IV
2. Exchange transfusion
3. Hyperbaric oxygen
4. Riboflavin (experimental)`,citation:[5,6,7],calculatorLinks:[{id:"methb-g6pd-risk",label:"G6PD Risk Assessment"}],next:"methb-alternatives",summary:"MB CONTRAINDICATED G6PD — oxidant causing hemolysis",safetyLevel:"critical"},{id:"methb-g6pd-uncertain",type:"question",module:4,title:"Unknown G6PD Status - Decision Point",body:`**G6PD status unknown in high-risk patient:**

**Goldfrank's Toxicology recommendation:** [6]
"Judicious use of methylene blue is recommended in most patients with G6PD deficiency and symptomatic methemoglobinemia."

**Clinical decision factors:**

**Favor trial of methylene blue:**
- Severe/life-threatening MetHb (>50%, cardiovascular collapse)
- African-American patient (type A G6PD - primarily older RBCs affected, may tolerate MB better)
- Benefits clearly outweigh risks

**Favor alternatives:**
- Mediterranean/Asian patient (type B G6PD - all RBCs affected, higher hemolysis risk)
- Moderate MetHb with stable vitals
- Time to consider alternatives

**Consult Poison Control: 1-800-222-1222** [6]

What is the clinical situation?`,citation:[6],options:[{label:"Critical - trial methylene blue",description:"Life-threatening, benefit outweighs risk",next:"methb-mb-protocol",urgency:"critical"},{label:"Moderate - use alternatives",description:"Stable enough to avoid MB risk",next:"methb-alternatives",urgency:"urgent"},{label:"Mild - supportive care",description:"Not yet meeting treatment threshold",next:"methb-supportive"}],summary:"Unknown G6PD: MB if critical — African tolerate better"},{id:"methb-alternatives",type:"info",module:4,title:"Alternative Therapies (G6PD-Safe)",body:`**When methylene blue is contraindicated or fails:** [5][6][8]

**1. Ascorbic Acid (Vitamin C) IV:** [5][6]
- Dose: **1.5-3g IV q6h** (up to 10g/dose reported)
- Mechanism: Direct non-enzymatic reduction of MetHb
- Does NOT require NADPH or G6PD
- **Slow onset** - takes hours to days for full effect
- Safe in G6PD deficiency
- Caution: High doses increase urinary oxalate (renal risk)

**2. Exchange Transfusion:** [5][8]
- Removes MetHb and replaces with normal RBCs
- Definitive therapy for severe refractory cases
- **Effective regardless of G6PD status**
- Indicated: MetHb >70%, refractory to all medications, G6PD + severe MetHb

**3. Hyperbaric Oxygen (HBO):** [9]
- Increases dissolved plasma O2
- Does not reduce MetHb directly - provides oxygenation while waiting for other therapies
- Slow acting (hours)
- Limited availability

**4. Riboflavin:** [6]
- Alternative electron carrier (bypasses NADPH pathway)
- Limited evidence, experimental`,citation:[5,6,8,9],treatment:{firstLine:{drug:"Ascorbic Acid (Vitamin C)",dose:"1.5-3g IV",route:"IV",frequency:"Every 6 hours",duration:"Until MetHb normalizes",notes:"Safe in G6PD deficiency. Slow onset - may take hours to days. Watch for hyperoxaluria in renal impairment."},alternative:{drug:"Exchange Transfusion",dose:"1-2 blood volume exchange",route:"Apheresis or manual exchange",frequency:"Single procedure",duration:"Until MetHb <20%",notes:"Definitive therapy. For refractory or G6PD + severe MetHb. Consult hematology."},monitoring:"Serial co-oximetry. H&H for hemolysis. Renal function if high-dose ascorbic acid."},next:"methb-rescue",summary:"G6PD-safe: ascorbic acid IV or exchange transfusion"},{id:"methb-rescue",type:"info",module:4,title:"Rescue Therapies for Severe/Refractory Cases",body:`**Severe refractory methemoglobinemia:** [5][8]

**Exchange transfusion is the definitive rescue therapy**

**Indications:**
- MetHb >70%
- MetHb >50% with hemodynamic instability
- Failure of methylene blue (confirmed or G6PD-related)
- Combined MetHb + severe hemolysis

**Exchange transfusion:**
- Removes dysfunctional RBCs containing MetHb
- Replaces with normal donor RBCs
- Works regardless of G6PD status or enzyme deficiencies
- May require exchange of 1-2 blood volumes
- Consult hematology/blood bank urgently

**Hyperbaric oxygen:** [9]
- Bridges oxygenation while arranging definitive therapy
- Does not directly reduce MetHb
- Consider if HBO available locally

**Supportive care:**
- Maximize supplemental O2
- Intubate if respiratory failure
- Treat arrhythmias per ACLS
- Vasopressors if hypotensive

**Poison Control: 1-800-222-1222**`,citation:[5,8,9],next:"methb-disposition",summary:"Exchange transfusion >70% or refractory — any G6PD"},{id:"methb-infant",type:"info",module:5,title:"Infant Methemoglobinemia",body:`**Infants (<6 months) are HIGH RISK:** [10][11]

**Why infants are vulnerable:**
- Lower NADH-cytochrome b5 reductase activity (50% of adult)
- Fetal hemoglobin (HbF) oxidizes more easily
- Higher gastric pH allows nitrate-to-nitrite conversion by bacteria
- Higher fluid intake relative to body weight

**Common causes in infants:**
- **Well water contaminated with nitrates** (>10 mg/L)
- Formula prepared with high-nitrate water
- Homemade vegetable purees (spinach, beets, carrots)
- Diarrheal illness (enhances bacterial nitrate conversion)

**"Blue baby syndrome":**
- Cyanosis after feeding
- Often associated with GI upset (diarrhea, vomiting)
- Well water exposure in history

**Treatment:**
- Same methylene blue dosing: 1-2 mg/kg IV
- If diarrhea/acidosis: aggressive hydration + acidosis correction may help
- Remove nitrate source
- Test well water`,citation:[10,11],next:"methb-disposition",summary:"<6mo high risk — lower enzymes, well water nitrates",skippable:!0},{id:"methb-pregnancy",type:"info",module:5,title:"Methemoglobinemia in Pregnancy",body:`**Pregnancy considerations:** [2][5]

**Fetal vulnerability:**
- Fetal hemoglobin (HbF) is more susceptible to oxidation
- Fetal MetHb levels may be higher than maternal
- Fetal hypoxia risk even with mild maternal MetHb

**Treatment:**

**Methylene blue in pregnancy:**
- Category X via intra-amniotic injection (teratogenic)
- **IV administration:** Risk less defined, likely safer than intra-amniotic
- **In life-threatening acquired MetHb: use methylene blue** [5]
- Theoretical risks likely outweighed by maternal/fetal death from severe MetHb

**Alternative approach:**
- Calculate **functional hemoglobin** (Total Hb x [1 - MetHb%])
- If functional Hb adequate: consider supportive care + ascorbic acid
- Simple transfusion to increase functional Hb
- Exchange transfusion if severe

**IBCC recommendation:** "In life-threatening acquired methemoglobinemia, methylene blue should probably be used." [1]

**OB consultation** for fetal monitoring.`,citation:[2,5],next:"methb-disposition",summary:"MB IV if life-threatening — fetal Hb more susceptible"},{id:"methb-supportive",type:"info",module:5,title:"Supportive Care (Mild Cases)",body:`**For mild methemoglobinemia not meeting treatment threshold:**

**Supportive measures:**
1. **Remove offending agent** - most important step
2. **High-flow O2** via NRB (increases dissolved plasma O2)
3. **IV fluids** as needed
4. **Cardiac monitoring**

**Natural resolution:**
- Normal NADH-cytochrome b5 reductase reduces MetHb at ~15%/hour
- Most mild cases resolve within 24-48 hours after removing cause

**Monitoring:**
- Serial co-oximetry q2-4h until declining
- Watch for symptom development
- If MetHb rises or symptoms develop: escalate to methylene blue

**GI decontamination:**
- Activated charcoal if recent ingestion (<1-2 hours)
- Consider MDAC for dapsone, phenazopyridine, aniline dyes

**Observation period:**
- Minimum 4-6 hours for short-acting agents
- 24-48 hours for dapsone or agents with rebound potential`,citation:[1,2],next:"methb-disposition",summary:"Remove agent + O2 — natural reduction ~15%/hr"},{id:"methb-disposition",type:"question",module:6,title:"Disposition Decision",body:`**Assess for safe disposition:**

**ICU admission criteria:**
- MetHb >30% at presentation
- Required methylene blue treatment
- Severe symptoms (AMS, seizure, arrhythmia)
- Ongoing rebound risk (dapsone)
- G6PD deficiency with MetHb
- Hemodynamic instability
- Need for exchange transfusion

**Observation criteria:**
- Mild MetHb responding to supportive care
- MetHb trending down on serial labs
- No severe symptoms
- Offending agent removed

**Discharge criteria:**
- Asymptomatic
- MetHb <5% and stable
- Offending agent identified and removed
- No risk of rebound (short-acting agent)
- Reliable follow-up

What is the patient's status?`,citation:[1,2],options:[{label:"ICU admission",description:"Severe case, required MB, rebound risk, G6PD",next:"methb-icu",urgency:"critical"},{label:"Observation",description:"Mild-moderate, responding, needs monitoring",next:"methb-observation"},{label:"Discharge",description:"Resolved, asymptomatic, no rebound risk",next:"methb-discharge"}],summary:"ICU: >30%, MB, dapsone, G6PD, or unstable"},{id:"methb-icu",type:"result",module:6,title:"ICU Admission",body:`**ICU admission for:**
- MetHb >30% at presentation
- Required methylene blue treatment
- Dapsone or other rebound-risk agents
- G6PD deficiency
- Hemodynamic instability
- Exchange transfusion

**ICU monitoring:**
- Continuous cardiac monitoring
- Serial co-oximetry q2-4h initially, then q4-6h
- H&H for hemolysis (especially if G6PD or high-dose MB)
- Reticulocyte count
- LDH, bilirubin, haptoglobin (hemolysis markers)
- Lactate (tissue hypoxia)

**For dapsone:**
- Minimum 24-48 hour observation
- MDAC + cimetidine to prevent rebound
- Serial MetHb even after normalization

**Consults:**
- Poison Control: 1-800-222-1222
- Hematology if exchange transfusion needed
- Toxicology`,recommendation:"ICU admission with continuous monitoring, serial co-oximetry, and observation for rebound or hemolysis.",confidence:"definitive",citation:[1,2,4],summary:"Co-ox q2-4h, hemolysis markers — 24-48h dapsone"},{id:"methb-observation",type:"result",module:6,title:"Observation Unit / Monitored Bed",body:`**Observation for mild-moderate cases:**

**Criteria:**
- Mild MetHb (10-20%) responding to supportive care
- Minimal symptoms
- MetHb trending down on serial labs
- Low rebound risk agent

**Monitoring:**
- Serial co-oximetry q4h until <5%
- Telemetry
- Symptom checks

**Escalate to ICU if:**
- MetHb rises despite treatment
- New symptoms develop
- Hemolysis evident
- Need for methylene blue or exchange

**Duration:**
- Short-acting agents (benzocaine, lidocaine): 4-6 hours after resolution
- Longer-acting agents: 12-24 hours
- Dapsone: requires ICU-level monitoring

**Poison Control: 1-800-222-1222**`,recommendation:"Observation with serial co-oximetry until MetHb <5% and asymptomatic. Escalate if worsening.",confidence:"recommended",citation:[1,2],summary:"Co-ox q4h until <5% — ICU if worsening"},{id:"methb-discharge",type:"result",module:6,title:"Discharge Criteria",body:`**Safe for discharge if ALL met:**

- Asymptomatic
- MetHb <5% on most recent lab
- Trending down on serial measurements
- Offending agent identified and removed
- No rebound-risk agent (avoid discharge after dapsone)
- Reliable follow-up available

**Discharge instructions:**

1. **Avoid offending agent** - provide list of cross-reactive drugs if applicable
2. **Return precautions:**
   - Shortness of breath
   - Blue discoloration of skin/lips
   - Confusion, dizziness, chest pain
3. **Follow-up:** PCP within 3-5 days
4. **If dapsone-related:** Consider longer observation, do not discharge same day

**Document:**
- Causative agent
- Peak MetHb level
- Treatment given
- G6PD status (if tested)

**Poison Control: 1-800-222-1222**`,recommendation:"Discharge with avoidance of offending agent and return precautions. Follow-up in 3-5 days.",confidence:"recommended",citation:[1,2],summary:"Asymptomatic, <5%, cause removed, no rebound = safe"},{id:"methb-summary",type:"info",module:6,title:"Methemoglobinemia - Key Points",body:`**Critical takeaways:**

**1. Recognition:**
- Cyanosis unresponsive to O2 + SpO2 plateau at 82-86%
- Chocolate brown blood that stays brown
- PaO2-SpO2 "saturation gap"

**2. Diagnosis:**
- Co-oximetry (venous or arterial) - standard pulse ox CANNOT detect MetHb
- Identify causative agent (benzocaine, dapsone, nitrates most common)

**3. Treatment:**
- **Methylene blue 1-2 mg/kg IV** over 5 min (first-line)
- Response in 30-60 minutes
- Contraindicated in G6PD deficiency

**4. G6PD deficiency:**
- Use ascorbic acid IV or exchange transfusion
- Methylene blue causes hemolysis in G6PD patients

**5. Rebound:**
- Common with dapsone (long half-life, enterohepatic circulation)
- MDAC + cimetidine to reduce rebound

**6. Special populations:**
- Infants: vulnerable due to immature enzyme systems
- Pregnancy: use methylene blue for life-threatening MetHb

**Poison Control: 1-800-222-1222**`,citation:[1,2,5,6],next:"methb-start",summary:"Co-ox Dx, MB first, no G6PD, dapsone rebounds",skippable:!0}],b=23,c=["Recognition","Etiology & Diagnosis","Methylene Blue Treatment","G6PD & Alternatives","Special Populations","Disposition"],d=[{text:"Methylene blue 1-2 mg/kg IV (0.1-0.2 mL/kg of 1%) over 5 min if MetHb >20% or symptomatic",nodeId:"methb-mb-protocol"},{text:"Repeat methylene blue 1 mg/kg in 30-60 min if no response (max 7 mg/kg total)",nodeId:"methb-mb-refractory"},{text:"100% O₂ via NRB (increases dissolved O₂ despite low pulse ox reading)",nodeId:"methb-severe"},{text:"Check co-oximetry (NOT pulse ox - falsely reads ~85% in methemoglobinemia)",nodeId:"methb-workup"},{text:"Avoid methylene blue if G6PD deficiency (causes hemolysis) - use exchange transfusion or hyperbaric O₂",nodeId:"methb-g6pd"},{text:"Treat underlying cause: stop benzocaine, dapsone, nitrites, local anesthetics",nodeId:"methb-causes"},{text:"Chocolate-brown blood on ABG is classic finding",nodeId:"methb-workup"}],e=[{num:1,text:"Farkas J. Methemoglobinemia. Internet Book of Critical Care (IBCC). EMCrit. 2025."},{num:2,text:"Cortazzo JA, Lichtman AD. Methemoglobinemia: a review and recommendations for management. J Cardiothorac Vasc Anesth. 2014;28(4):1043-1047. PMID 23953868"},{num:3,text:"Feiner JR, Bickler PE, Mannheimer PD. Accuracy of methemoglobin detection by pulse CO-oximetry during hypoxia. Anesth Analg. 2010;111(1):143-148. PMID 20442260"},{num:4,text:"Toker I, Yesilaras M, Tur FC, Toktas R. Methemoglobinemia caused by dapsone overdose: Which treatment is best? Turk J Emerg Med. 2016;15(4):182-184. PMID 27239626"},{num:5,text:"Skold A, Cosco DL, Klein R. Methemoglobinemia: pathogenesis, diagnosis, and management. South Med J. 2011;104(11):757-761. PMID 22024786"},{num:6,text:"Hoffman RS, Howland MA, Lewin NA, et al. Goldfrank's Toxicologic Emergencies. 11th ed. McGraw-Hill; 2019. Chapter: Methemoglobin Inducers."},{num:7,text:"FDA. PROVAYBLUE (methylene blue) prescribing information. 2024. Contraindication: G6PD deficiency."},{num:8,text:"do Nascimento TS, Pereira RO, de Mello HL, Costa J. Methemoglobinemia: from diagnosis to treatment. Rev Bras Anestesiol. 2008;58(6):651-664. PMID 19378589"},{num:9,text:"Cho Y, Park SW, Han SK, et al. A case of methemoglobinemia successfully treated with hyperbaric oxygen therapy. J Korean Med Sci. 2018;33(48):e308. PMID 30473648"},{num:10,text:"Avery AA. Infantile methemoglobinemia: reexamining the role of drinking water nitrates. Environ Health Perspect. 1999;107(7):583-586. PMID 10379005"},{num:11,text:"Greer FR, Shannon M; American Academy of Pediatrics Committee on Nutrition. Infant methemoglobinemia: the role of dietary nitrate in food and water. Pediatrics. 2005;116(3):784-786. PMID 16140723"},{num:12,text:"Wright RO, Lewander WJ, Woolf AD. Methemoglobinemia: etiology, pharmacology, and clinical management. Ann Emerg Med. 1999;34(5):646-656. PMID 10533013"}];export{b as METHEMOGLOBINEMIA_NODE_COUNT,a as METHEMOGLOBINEMIA_NODES,c as METHEMOGLOBINEMIA_MODULE_LABELS,d as METHEMOGLOBINEMIA_CRITICAL_ACTIONS,e as METHEMOGLOBINEMIA_CITATIONS};
