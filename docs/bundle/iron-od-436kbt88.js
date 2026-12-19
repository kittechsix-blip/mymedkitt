import"./shared-dwph60jr.js";var b=[{text:"Calculate ELEMENTAL iron dose (ferrous sulfate 20%, gluconate 12%, fumarate 33%)",nodeId:"iron-start"},{text:"Serum iron level at 4-6 hours post-ingestion (peak absorption)",nodeId:"iron-workup"},{text:"Activated charcoal does NOT work for iron - use whole bowel irrigation if pills visible",nodeId:"iron-gi-decon"},{text:"Deferoxamine if iron >500 mcg/dL OR severe symptoms (shock, acidosis, AMS)",nodeId:"iron-deferoxamine"},{text:"Start deferoxamine at 5 mg/kg/hr IV, titrate to 15 mg/kg/hr (max 6g/24h)",nodeId:"iron-dfo-dosing"},{text:'Do NOT rely on "vin rose" urine to guide therapy (unreliable)',nodeId:"iron-dfo-duration"},{text:"Continue deferoxamine until clinical improvement AND iron normalized AND acidosis resolved",nodeId:"iron-dfo-duration"},{text:'Monitor for Stage 2 "latent phase" - apparent improvement while toxicity progresses',nodeId:"iron-stages"},{text:"Whole bowel irrigation: GoLYTELY 500 mL/hr peds, 1-2 L/hr adults until clear effluent",nodeId:"iron-wbi"}],a=[{id:"iron-start",type:"question",module:1,title:"Iron Overdose — Recognition & Toxicity",body:`[Iron Overdose Steps Summary](#/info/iron-summary)

Iron is a **common pediatric poisoning** - prenatal vitamins and children's chewables look like candy. Toxicity depends on **elemental iron content**, not total pill weight. [1][2]

**Elemental iron content by formulation:**
- **Ferrous sulfate:** 20% elemental iron
- **Ferrous gluconate:** 12% elemental iron
- **Ferrous fumarate:** 33% elemental iron

**Toxicity thresholds (elemental iron):** [1][2]
- **<20 mg/kg:** Minimal/no toxicity expected
- **20-60 mg/kg:** GI symptoms, possible systemic toxicity
- **>60 mg/kg:** Serious systemic toxicity likely
- **>200-250 mg/kg:** Potentially lethal

**Mechanism:** Free iron causes direct GI mucosal injury (hemorrhagic gastroenteritis) and systemic toxicity via free radical formation, lipid peroxidation, and mitochondrial dysfunction leading to metabolic acidosis and cardiovascular collapse. [2]

Calculate elemental iron dose:`,images:[{src:"images/iron-od/iron-od-abdominal-xray.jpg",alt:"Abdominal X-ray showing radiopaque substances in stomach",caption:"Abdominal X-ray showing radiopaque material in the GI tract. Iron tablets are radiopaque and visible on plain film — a negative X-ray does NOT exclude ingestion (liquid, chewable, or dissolved tablets may not be visible). CC BY-SA 4.0 Wikimedia Commons."}],citation:[1,2],calculatorLinks:[{id:"iron-calc",label:"Elemental Iron Calculator"},{id:"iron-level",label:"Iron Level Interpretation"},{id:"iron-stages",label:"Classic Stages Quick Reference"}],options:[{label:"<20 mg/kg Elemental Iron",description:"Minimal toxicity expected - observation only",next:"iron-minimal"},{label:"20-60 mg/kg Elemental Iron",description:"Potential toxicity - evaluate and monitor",next:"iron-moderate-eval"},{label:">60 mg/kg Elemental Iron",description:"Serious toxicity expected - aggressive treatment",next:"iron-severe-eval",urgency:"urgent"},{label:"Unknown Amount Ingested",description:"Unreliable history or unknown formulation",next:"iron-unknown"}],summary:"Iron OD: >60 mg/kg elemental iron is potentially lethal — toxicity peaks at 6-24 hours",safetyLevel:"critical"},{id:"iron-minimal",type:"info",module:1,title:"Minimal Ingestion (<20 mg/kg)",body:`**Elemental iron <20 mg/kg is unlikely to cause significant toxicity.** [1][4]

**Management:**
- **No GI decontamination needed**
- **No labs required** if asymptomatic
- Observe for 6 hours from time of ingestion
- Discharge if remains asymptomatic with no GI symptoms

**Reasons to upgrade concern:**
- Development of any GI symptoms (nausea, vomiting, diarrhea, abdominal pain)
- Blood in stool
- Altered mental status
- Unreliable history

**Return precautions:** Vomiting, bloody stool, abdominal pain, lethargy, confusion.

**Poison Control: 1-800-222-1222**`,citation:[1,4],next:"iron-dispo-observe",summary:"<20 mg/kg elemental iron: minimal toxicity expected — observe 6h, discharge if asymptomatic",skippable:!0},{id:"iron-unknown",type:"info",module:1,title:"Unknown Ingestion Amount",body:`**Unable to calculate elemental iron dose - treat based on clinical presentation and labs.** [1][2]

**Immediate actions:**
- Draw serum iron level at 4-6 hours post-ingestion
- Abdominal X-ray (iron tablets are radiopaque, but not all formulations visible)
- Full labs: CBC, BMP, LFTs, coags, lactate, type & screen
- ABG/VBG if symptomatic

**Clinical indicators of significant ingestion:**
- Persistent vomiting
- Hematemesis or bloody diarrhea
- Abdominal pain
- Altered mental status
- Metabolic acidosis

**When in doubt, assume significant ingestion** and manage aggressively. Err on the side of caution with pediatric patients.`,citation:[1,2],next:"iron-workup",summary:"Unknown ingestion amount: treat as potentially significant — 6h observation minimum, check serum iron"},{id:"iron-stages",type:"info",module:2,title:"Classic Stages of Iron Poisoning",body:`**Iron Poisoning Stages**

**Five classic stages - timing is approximate:** [2][3]

**Stage 1 (0-6 hours) - GI Phase:**
- Nausea, vomiting, diarrhea, abdominal pain
- GI hemorrhage (hematemesis, melena, hematochezia)
- Direct corrosive injury to GI mucosa

**Stage 2 (6-24 hours) - Latent Phase:**
- Apparent clinical improvement
- **"Quiescent period" - DO NOT BE FOOLED**
- Patient may appear stable while cellular toxicity progresses
- Resolution of GI symptoms does NOT mean resolution of toxicity

**Stage 3 (12-48 hours) - Shock Phase:**
- Cardiovascular collapse
- Profound metabolic acidosis (AG)
- Coagulopathy
- Shock refractory to fluids

**Stage 4 (2-4 days) - Hepatotoxicity:**
- Hepatic necrosis (iron is directly hepatotoxic)
- Hypoglycemia
- Coagulopathy worsens
- May progress to hepatic failure

**Stage 5 (2-6 weeks) - GI Scarring:**
- Gastric outlet obstruction
- Pyloric stenosis
- Intestinal strictures
- Late complication of survived severe poisoning`,citation:[2,3],calculatorLinks:[{id:"iron-stages",label:"Classic Stages Quick Reference"}],next:"iron-workup",summary:"Phase 1 (0-6h): GI. Phase 2 (6-24h): deceptive calm. Phase 3 (12-48h): shock and organ failure",safetyLevel:"critical"},{id:"iron-moderate-eval",type:"info",module:3,title:"Moderate Ingestion (20-60 mg/kg) - Evaluation",body:`**Elemental iron 20-60 mg/kg - potential for significant toxicity.** [1][2]

**Immediate actions:**
- IV access
- Draw serum iron level at 4-6 hours post-ingestion (peak level)
- Abdominal X-ray - radiopaque tablets may be visible
- Labs: CBC, BMP, LFTs, coags, lactate, type & screen
- ABG/VBG if any symptoms present

**Observe closely for Stage 1 symptoms:**
- Nausea, vomiting, diarrhea
- Abdominal pain
- GI bleeding

**Consider GI decontamination** if significant pill burden on X-ray or recent ingestion of large amounts.`,citation:[1,2],next:"iron-workup",summary:"Moderate (20-60 mg/kg): obtain serum iron at 4-6h, abdominal XR, BMP, CBC, coags, LFTs"},{id:"iron-severe-eval",type:"info",module:3,title:"Severe Ingestion (>60 mg/kg) - Evaluation",body:`**Elemental iron >60 mg/kg - expect serious systemic toxicity.** [1][2][3]

**Immediate actions:**
- Large bore IV access x2
- Aggressive IV fluid resuscitation
- Type & screen (may need transfusion)
- Draw serum iron level at 4-6 hours post-ingestion
- Abdominal X-ray
- Labs: CBC, BMP, LFTs, coags, lactate, ABG

**Anticipate:**
- GI hemorrhage - prepare for blood products
- Metabolic acidosis - may need bicarbonate
- Cardiovascular collapse
- Need for deferoxamine
- Possible whole bowel irrigation

**Call Poison Control early: 1-800-222-1222**

These patients need ICU admission.`,citation:[1,2,3],next:"iron-workup",summary:"Severe (>60 mg/kg): aggressive resuscitation, early deferoxamine, monitor for organ failure",safetyLevel:"critical"},{id:"iron-workup",type:"question",module:3,title:"Diagnostic Workup",body:`**Serum iron level is the key diagnostic test.** [1][2][3]

**Timing:** Draw at **4-6 hours post-ingestion** (peak absorption). Earlier levels may underestimate toxicity.

**Interpretation:** [1][2]
- **<350 mcg/dL:** Usually minimal symptoms
- **350-500 mcg/dL:** Moderate toxicity
- **>500 mcg/dL:** Severe toxicity - deferoxamine indicated

**TIBC (Total Iron Binding Capacity):**
- **NOT useful** in acute poisoning
- Falsely elevated in iron overdose
- Do NOT use TIBC to guide management [1]

**Other studies:**
- **Abdominal X-ray:** Radiopaque pills (not all formulations visible; liquids and chewables often not seen)
- **ABG:** Metabolic acidosis = severe toxicity marker
- **Lactate:** Elevated = tissue hypoperfusion
- **CBC:** Leukocytosis common; monitor for GI bleeding
- **BMP:** Anion gap acidosis, renal function
- **LFTs:** Baseline and trend (hepatotoxicity Stage 4)
- **Coags:** Coagulopathy = severe toxicity or hepatic failure

What is the serum iron level?`,citation:[1,2,3],calculatorLinks:[{id:"iron-level",label:"Iron Level Interpretation"}],options:[{label:"Iron <350 mcg/dL",description:"Minimal toxicity expected",next:"iron-low-level"},{label:"Iron 350-500 mcg/dL",description:"Moderate toxicity - supportive care, consider deferoxamine",next:"iron-moderate-level",urgency:"urgent"},{label:"Iron >500 mcg/dL",description:"Severe toxicity - deferoxamine indicated",next:"iron-high-level",urgency:"critical"},{label:"Pills Visible on X-ray",description:"Ongoing absorption - consider GI decontamination",next:"iron-gi-decon"}],summary:"STAT labs: serum iron (4-6h peak), BMP, CBC, coags, LFTs, VBG — abdominal XR for radiopaque tablets"},{id:"iron-low-level",type:"info",module:3,title:"Iron Level <350 mcg/dL",body:`**Serum iron <350 mcg/dL at 4-6 hours post-ingestion suggests minimal toxicity.** [1][2]

**Management:**
- Supportive care
- IV fluids for hydration
- Antiemetics PRN
- Serial clinical reassessment

**No deferoxamine needed** for levels <350 mcg/dL in absence of symptoms.

**Reasons to escalate treatment:**
- Persistent GI symptoms despite level <350
- GI hemorrhage
- Metabolic acidosis
- Altered mental status
- Clinical deterioration

**If asymptomatic with level <350:**
- 6-hour observation
- Repeat labs at 6 hours if any concern
- Discharge if remains well`,citation:[1,2],next:"iron-dispo-observe",summary:"Serum iron <350: generally non-toxic — observe, supportive care, discharge if asymptomatic at 6h",skippable:!0},{id:"iron-moderate-level",type:"info",module:3,title:"Iron Level 350-500 mcg/dL",body:`**Serum iron 350-500 mcg/dL indicates moderate toxicity.** [1][2]

**Management:**
- IV fluids - aggressive hydration
- Antiemetics
- Serial labs q4-6h (iron level, CBC, BMP, coags, lactate)
- Close monitoring for progression

**Consider deferoxamine if ANY of the following:** [1][2]
- Symptomatic (persistent vomiting, diarrhea, abdominal pain)
- Metabolic acidosis (even mild)
- Signs of systemic toxicity (lethargy, tachycardia)
- Level trending upward
- Clinical deterioration

**Admit for observation** - these patients can deteriorate during the "latent phase."`,citation:[1,2],next:"iron-deferoxamine",summary:"Serum iron 350-500: moderate toxicity — IV fluids, monitor closely, consider WBI if tablets visible on XR"},{id:"iron-high-level",type:"info",module:3,title:"Iron Level >500 mcg/dL - Severe Toxicity",body:`**Serum iron >500 mcg/dL = severe poisoning. Deferoxamine is indicated.** [1][2][3]

**Immediate actions:**
- Start deferoxamine
- Aggressive IV fluid resuscitation
- ICU admission
- Serial labs q4h
- Prepare for cardiovascular collapse

**Clinical features to expect:**
- Hemorrhagic gastroenteritis
- Metabolic acidosis (high anion gap)
- Coagulopathy
- Cardiovascular instability
- Altered mental status

**Call Poison Control: 1-800-222-1222**

These patients are critically ill.`,citation:[1,2,3],next:"iron-deferoxamine",summary:"Serum iron >500: severe toxicity — start deferoxamine 15 mg/kg/hr, ICU admission",safetyLevel:"critical"},{id:"iron-gi-decon",type:"question",module:4,title:"GI Decontamination",body:`**GI Decontamination in Iron Overdose**

**Activated charcoal does NOT adsorb iron - it is NOT effective.** [1][2]

**Whole Bowel Irrigation (WBI):** [1][2][4]
- **Indication:** Large ingestion, pill fragments visible on X-ray, sustained-release formulations
- **Solution:** GoLYTELY (PEG-electrolyte solution)
- **Pediatric dose:** 500 mL/hr via NG tube
- **Adult dose:** 1-2 L/hr via NG tube
- **Endpoint:** Clear rectal effluent AND no pills on repeat X-ray

**Gastric Lavage:**
- Only consider for recent massive ingestion
- Requires large bore orogastric tube
- Iron tablets may be too large to pass through tube
- Risk of aspiration

**Endoscopic Removal:**
- Consider for bezoars or large pill masses
- Tablets may coalesce into concretions

Select decontamination approach:`,citation:[1,2,4],calculatorLinks:[{id:"iron-wbi",label:"Whole Bowel Irrigation Protocol"}],options:[{label:"Whole Bowel Irrigation",description:"Pills on X-ray or large ingestion",next:"iron-wbi"},{label:"No Decontamination Needed",description:"No pills on X-ray, small ingestion, >2 hours since ingestion",next:"iron-workup"},{label:"Consider Endoscopy",description:"Bezoar, pill mass, or failed WBI",next:"iron-endoscopy"}],summary:"Activated charcoal does NOT bind iron — WBI with GoLYTELY is the only effective GI decontamination",safetyLevel:"warning"},{id:"iron-wbi",type:"info",module:4,title:"Whole Bowel Irrigation Protocol",body:`**GoLYTELY Protocol**

**Whole bowel irrigation mechanically flushes iron tablets through the GI tract.** [1][4]

**Indications:**
- Large ingestion (>60 mg/kg elemental iron)
- Visible pills/fragments on abdominal X-ray
- Sustained-release iron preparations
- Ongoing GI absorption suspected

**Contraindications:**
- Unprotected airway (intubate first if needed)
- Bowel obstruction or perforation
- Ileus
- Hemodynamic instability (stabilize first)
- Intractable vomiting (may need antiemetics/prokinetics)

**Protocol:**
- Insert NG tube
- **Pediatric:** 500 mL/hr (25 mL/kg/hr, max 500 mL/hr)
- **Adult:** 1-2 L/hr (start at 1 L/hr, increase as tolerated)
- Position patient upright or on left side
- Use bedside commode or rectal tube for effluent

**Continue until:**
- Rectal effluent is clear
- Repeat abdominal X-ray shows no remaining pills
- Typically requires 4-6+ hours

**Complications:** Vomiting, abdominal distension, electrolyte abnormalities.`,citation:[1,4],treatment:{firstLine:{drug:"GoLYTELY (PEG-electrolyte solution)",dose:"Peds: 500 mL/hr (25 mL/kg/hr, max 500 mL/hr); Adults: 1-2 L/hr",route:"NG tube",frequency:"Continuous infusion",duration:"Until clear effluent and no pills on X-ray",notes:"Contraindicated if unprotected airway, bowel obstruction, ileus, or hemodynamic instability."},monitoring:"Serial abdominal X-rays to confirm pill clearance. Monitor for vomiting, distension, electrolyte abnormalities."},next:"iron-workup",summary:"WBI: GoLYTELY 1-2 L/hr (adult) via NG until clear effluent and no tablets on repeat XR"},{id:"iron-endoscopy",type:"info",module:4,title:"Endoscopic Removal",body:`**Endoscopic removal may be needed for iron bezoars or large pill concretions.** [1][2]

**Indications:**
- Large pill mass visible on X-ray
- Failed whole bowel irrigation
- Bezoar formation
- Gastric concretion with ongoing absorption

**Considerations:**
- Iron tablets can coalesce into hard concretions
- Mucosal injury may complicate endoscopy
- Risk of perforation with friable GI mucosa
- May require surgical consultation

**Surgical removal** is rarely needed but may be considered for:
- Massive concretion
- Failed endoscopy
- Perforation
- Ongoing clinical deterioration despite aggressive management

**Consult GI and/or surgery early** for patients with large pill burdens.`,citation:[1,2],next:"iron-workup",summary:"Endoscopic removal for massive tablet load not clearing with WBI — rarely needed",skippable:!0},{id:"iron-deferoxamine",type:"question",module:5,title:"Deferoxamine Therapy",body:`**Deferoxamine Protocol**

**Mechanism:** Deferoxamine chelates free (unbound) iron, forming ferrioxamine - a water-soluble complex excreted by the kidneys. [1][2][3]

**Indications for deferoxamine:** [1][2]
- Peak serum iron **>500 mcg/dL**
- **Severe symptoms** regardless of level:
  - Shock or hypotension
  - Altered mental status
  - Metabolic acidosis
  - Significant GI bleeding
  - Lethargy or coma
- **Clinical deterioration** despite supportive care

**Deferoxamine does NOT rely on iron level alone** - treat the patient, not the number. A symptomatic patient with lower levels may still need chelation.

Does the patient meet deferoxamine criteria?`,citation:[1,2,3],calculatorLinks:[{id:"iron-dfo",label:"Deferoxamine Dosing Protocol"}],options:[{label:"Start Deferoxamine",description:"Level >500 OR severe symptoms",next:"iron-dfo-dosing",urgency:"critical"},{label:"Observe Without Deferoxamine",description:"Level <500 AND asymptomatic/mild symptoms",next:"iron-moderate-level"}],summary:"Deferoxamine 15 mg/kg/hr IV continuous — start if serum iron >500 or shock/metabolic acidosis",safetyLevel:"critical"},{id:"iron-dfo-dosing",type:"info",module:5,title:"Deferoxamine Dosing",body:`[Deferoxamine](#/drug/deferoxamine/iron overdose)

**IV Infusion (preferred route):** [1][2][4]

**Starting dose:** 5 mg/kg/hr IV
**Titrate up to:** 15 mg/kg/hr as tolerated
**Maximum dose:** 6 grams per 24 hours in adults [1]

**Rate titration:**
- Start at 5 mg/kg/hr to minimize hypotension
- Increase by 5 mg/kg/hr every 30-60 minutes as BP tolerates
- Target 15 mg/kg/hr in severe poisoning

**IM route (if no IV access):**
- 1,000 mg IM once, then 500 mg IM every 4-12 hours as needed (max 6 g per 24 hours, all routes combined)
- IM only for patients NOT in shock; use IV for shock/cardiovascular collapse
- Only use temporarily until IV access obtained
- Less reliable absorption

**"Vin rose" urine:** [2]
- Classically described pinkish-orange urine indicates ferrioxamine excretion
- **NOT reliable** - absence does not mean chelation isn't working
- Do NOT use urine color to guide therapy`,citation:[1,2,4],treatment:{firstLine:{drug:"Deferoxamine",dose:"Start 5 mg/kg/hr, titrate to 15 mg/kg/hr",route:"IV infusion",frequency:"Continuous infusion",duration:"Until clinical improvement and iron normalized (usually 24-48 hours)",notes:"Max 6 g/24h in adults. Start low to avoid hypotension, titrate up as tolerated."},alternative:{drug:"Deferoxamine",dose:"90 mg/kg IM (max 1 g per site)",route:"IM",frequency:"May repeat q4-6h",duration:"Until IV access obtained",notes:"IM only if no IV access. Convert to IV as soon as possible."},monitoring:"BP closely during infusion (hypotension). Urine output. Serial iron levels, lactate, ABG. Continue until clinically improved."},next:"iron-dfo-duration",summary:"Deferoxamine: start 5 mg/kg/hr, titrate to 15 mg/kg/hr continuous IV — max 6 g/24h; do NOT use vin rosé urine to guide therapy (unreliable)"},{id:"iron-dfo-duration",type:"info",module:5,title:"Deferoxamine - Duration & Monitoring",body:`**Continue deferoxamine until ALL criteria are met:** [1][2][3]

✅ Patient clinically improved
✅ Resolution of metabolic acidosis
✅ Serum iron normalized (<350 mcg/dL)
✅ Resolution of GI symptoms
✅ Hemodynamic stability

**Typical duration:** 24-48 hours [2]

**DO NOT use "vin rose" urine color to stop therapy** - it is unreliable. [2]

**Side effects:** [1][2]
- **Hypotension** - most common, infuse slowly
- **ARDS** - associated with prolonged infusion (>24 hours)
- **Yersinia sepsis** - iron is a growth factor for Yersinia; deferoxamine-iron complex provides iron to bacteria [2]
- Tachycardia
- Urticaria
- Visual/auditory disturbances (with chronic use)

**Prolonged deferoxamine (>24 hours):**
- Increased risk of ARDS
- Balance ongoing need against this risk
- Consider if patient not improving despite 24 hours of chelation`,citation:[1,2,3],next:"iron-rescue",summary:"Stop deferoxamine when patient is clinically improved, acidosis has resolved, and iron <350 mcg/dL; do NOT use urine colour to stop; limit infusion to 24h if possible (ARDS risk beyond 24h)",safetyLevel:"warning"},{id:"iron-rescue",type:"question",module:6,title:"Rescue Therapies - Severe Cases",body:`**For severe, refractory iron poisoning, additional interventions may be needed.** [2][3]

**Exchange transfusion:** [2]
- Consider in pediatric massive ingestion
- Refractory shock despite aggressive resuscitation
- Removes free iron from circulation

**Hemodialysis:** [2][3]
- Removes ferrioxamine complex (NOT free iron)
- Consider if:
  - Renal failure (cannot excrete ferrioxamine)
  - ARDS developing from prolonged deferoxamine
  - Severe refractory acidosis
- Limited role since free iron is not dialyzable

**Supportive care for complications:**
- **Vasopressors** for refractory shock
- **Blood products** for coagulopathy/GI bleeding
- **Glucose** for hypoglycemia (hepatic failure)
- **Bicarbonate** for severe acidosis

Does the patient need rescue therapy?`,citation:[2,3],options:[{label:"Exchange Transfusion",description:"Pediatric massive ingestion, refractory shock",next:"iron-exchange",urgency:"critical"},{label:"Hemodialysis",description:"Renal failure, ARDS from deferoxamine, severe acidosis",next:"iron-dialysis",urgency:"critical"},{label:"Supportive Care Only",description:"Responding to deferoxamine and standard treatment",next:"iron-supportive"}],summary:"Refractory iron toxicity: consider exchange transfusion or dialysis (removes deferoxamine-iron complex)"},{id:"iron-exchange",type:"info",module:6,title:"Exchange Transfusion",body:`**Exchange transfusion removes iron-laden blood and replaces with fresh blood.** [2]

**Indications:**
- Pediatric massive ingestion with refractory shock
- Cardiovascular collapse not responding to deferoxamine + fluids + pressors
- Profound metabolic acidosis not improving

**Logistics:**
- Requires large bore central venous access
- Typically performed in ICU or PICU
- Consult hematology/transfusion medicine
- May exchange 1-2 blood volumes

**Limitations:**
- Resource-intensive
- Requires adequate blood bank supply
- Complications: hypothermia, hypocalcemia, coagulopathy

**This is a salvage therapy for the most severe cases.**`,citation:[2],next:"iron-dispo-icu",summary:"Exchange transfusion for massive ingestions not responding to deferoxamine — rarely needed",skippable:!0},{id:"iron-dialysis",type:"info",module:6,title:"Hemodialysis in Iron Poisoning",body:`**Hemodialysis has a LIMITED role in iron poisoning.** [2][3]

**What dialysis does:**
- Removes ferrioxamine (deferoxamine-iron complex)
- Does NOT remove free iron (protein-bound)
- Corrects severe metabolic acidosis
- Supports renal failure

**Indications:**
- Renal failure preventing ferrioxamine excretion
- ARDS developing from prolonged deferoxamine (>24h)
- Severe refractory metabolic acidosis
- Volume overload from aggressive resuscitation

**Dialysis is NOT a substitute for deferoxamine** - continue chelation during dialysis.

**CRRT (continuous renal replacement therapy):**
- Alternative for hemodynamically unstable patients
- Slower solute clearance but better tolerated`,citation:[2,3],next:"iron-dispo-icu",summary:"Hemodialysis removes deferoxamine-iron complex (ferrioxamine) — consider in renal failure",skippable:!0},{id:"iron-supportive",type:"info",module:6,title:"Supportive Care",body:`**Comprehensive supportive care is essential.** [1][2]

**Fluid resuscitation:**
- Aggressive crystalloid for hypovolemia
- GI losses can be massive
- Target adequate urine output

**Blood products:**
- PRBCs for anemia from GI bleeding
- FFP/platelets for coagulopathy
- Type & screen early - may need multiple units

**Vasopressors:**
- Norepinephrine first-line for refractory shock
- May need multiple agents

**Glucose:**
- Monitor for hypoglycemia (hepatic failure)
- D10W infusion if needed

**Acidosis:**
- Bicarbonate for pH <7.1 (controversial, supportive)
- Address underlying cause (resuscitation, deferoxamine)

**Serial labs:**
- Iron level q4-6h until normalizing
- CBC, BMP, LFTs, coags, lactate
- ABG for acidosis monitoring`,citation:[1,2],next:"iron-dispo-icu",summary:"Aggressive IV fluids for GI losses, correct coagulopathy, monitor for hepatic failure at 48-72h"},{id:"iron-dispo-observe",type:"result",module:7,title:"Disposition - 6-Hour Observation",body:`**Low-risk ingestion - 6-hour observation period.** [1][4]

**Criteria for observation only:**
- Elemental iron <20 mg/kg ingested
- Asymptomatic at presentation
- No pills visible on X-ray (if obtained)
- Iron level <350 mcg/dL (if drawn)

**Safe to discharge after 6 hours if:**
✅ Remains asymptomatic (no GI symptoms)
✅ No abdominal pain
✅ Normal mental status
✅ If labs obtained: normal or non-concerning

**Return precautions:**
- Vomiting, bloody stool, severe abdominal pain
- Lethargy, confusion, passing out
- Any concerning symptoms

**Poison Control: 1-800-222-1222**

**Child safety counseling** for pediatric ingestions - secure iron supplements out of reach.`,recommendation:"Discharge after 6-hour asymptomatic observation. Provide return precautions and safety counseling.",confidence:"recommended",citation:[1,4],summary:"Low-risk only (<20 mg/kg elemental iron, asymptomatic, any iron level drawn <350 mcg/dL): observe 6h, discharge if still asymptomatic. Does NOT apply to >60 mg/kg ingestions"},{id:"iron-dispo-admit",type:"result",module:7,title:"Disposition - Admit for Monitoring",body:`**Admit for monitoring and continued care.** [1][2]

**Admission criteria:**
- Any symptomatic patient (GI symptoms, lethargy)
- Iron level 350-500 mcg/dL
- Elemental iron ingested 20-60 mg/kg
- Ongoing GI decontamination (WBI)
- Unreliable history with concerning features
- Pediatric patient with significant ingestion

**Monitoring:**
- Serial iron levels q4-6h until trending down
- CBC, BMP, LFTs, coags
- Clinical reassessment for Stage 2-3 progression

**Escalate to ICU if:**
- Deferoxamine required
- Metabolic acidosis develops
- Hemodynamic instability
- Altered mental status
- GI hemorrhage

**Watch for the "latent phase"** - clinical improvement does not mean resolution of toxicity.`,recommendation:"Admit for serial monitoring. Low threshold for ICU transfer if clinical deterioration.",confidence:"recommended",citation:[1,2],summary:"Admit moderate toxicity: persistent GI symptoms, elevated serum iron, or WBI in progress"},{id:"iron-dispo-icu",type:"result",module:7,title:"Disposition - ICU Admission",body:`**ICU admission for severe iron poisoning.** [1][2][3]

**ICU criteria:**
- Deferoxamine therapy required
- Iron level >500 mcg/dL
- Elemental iron ingested >60 mg/kg
- Metabolic acidosis
- Cardiovascular instability / shock
- Altered mental status
- Significant GI hemorrhage
- Need for rescue therapies (exchange, dialysis)

**ICU management:**
- Continuous deferoxamine infusion
- Aggressive fluid resuscitation
- Vasopressor support as needed
- Blood product transfusion
- Serial labs q4h: iron, CBC, BMP, LFTs, coags, lactate, ABG
- Repeat imaging to assess pill clearance
- Close monitoring for Stage 3-4 progression

**Consult:**
- Poison Control: 1-800-222-1222
- Toxicology
- Nephrology (if considering dialysis)
- Pediatric ICU (if pediatric patient)

**Mortality in severe iron poisoning** correlates with peak iron level, degree of acidosis, and time to treatment.`,recommendation:"ICU admission for close monitoring and aggressive treatment. Continue deferoxamine until all stopping criteria met.",confidence:"definitive",citation:[1,2,3],summary:"ICU for severe toxicity: deferoxamine infusion, shock, metabolic acidosis, or organ failure"}],c=a.length,d=["Recognition & Toxicity","Classic Stages","Diagnostic Workup","GI Decontamination","Deferoxamine Therapy","Rescue Therapies","Disposition"],e=[{num:1,text:"Manoguerra AS, et al. Iron Ingestion: An Evidence-Based Consensus Guideline for Out-of-Hospital Management. Clin Toxicol (Phila). 2005;43(6):553-570. PMID 16255338"},{num:2,text:"Perrone J. Iron. In: Nelson LS, Howland MA, Lewin NA, et al., eds. Goldfrank's Toxicologic Emergencies. 11th ed. McGraw-Hill; 2019."},{num:3,text:"Chang TP, Rangan C. Iron Poisoning: A Literature-Based Review of Epidemiology, Diagnosis, and Management. Pediatr Emerg Care. 2011;27(10):978-985. PMID 21975503"},{num:4,text:"Baranwal AK, Singhi SC. Acute Iron Poisoning: Management Guidelines. Indian Pediatr. 2003;40(6):534-540. PMID 12824662"}];export{c as IRON_OD_NODE_COUNT,a as IRON_OD_NODES,d as IRON_OD_MODULE_LABELS,b as IRON_OD_CRITICAL_ACTIONS,e as IRON_OD_CITATIONS};
