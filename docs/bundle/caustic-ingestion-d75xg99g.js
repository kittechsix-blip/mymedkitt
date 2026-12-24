import"./shared-ejajptqh.js";var a=[{id:"caustic-start",type:"info",module:1,title:"Caustic Ingestion",body:`[Caustic Ingestion Steps Summary](#/info/caustic-summary) - time-critical airway and GI pathway.

**Establish the 5 Ws:**
- **Who:** Patient demographics, age, weight
- **What:** Substance, concentration, pH, form (liquid/solid/gel)
- **When:** Time of ingestion
- **Where:** Intentional vs accidental
- **Why:** Suicide attempt vs unintentional exposure

**CRITICAL: Do NOT:**
- Induce emesis
- Administer activated charcoal
- Attempt pH neutralization
- Place blind NG tube
- Dilute with water/milk (controversial, limited benefit)

[Contraindications Detail](#/info/caustic-contraindications)`,citation:[1,2],next:"caustic-type",summary:"Establish 5 Ws — NEVER induce emesis, charcoal, neutralize, blind NG, or dilute"},{id:"caustic-type",type:"question",module:1,title:"Substance Type",body:`Identify the caustic agent. Mechanism of injury differs between acids and alkalis.

**Alkalis (pH >11):** Liquefactive necrosis - saponification of fats and proteins leads to deep penetrating injury. More esophageal injury, higher perforation risk.

**Acids (pH <3):** Coagulative necrosis - eschar formation limits tissue penetration. More gastric injury, may cause "skip lesions."

**Common alkalis:** Drain cleaners (NaOH), oven cleaners, industrial bleach, ammonia, button batteries
**Common acids:** Toilet bowl cleaners (HCl), rust removers, pool chemicals (H2SO4)`,citation:[1,3],calculatorLinks:[{id:"caustic-agent",label:"Acid vs Alkali Guide"}],options:[{label:"Alkali (base)",description:"pH >11 - drain cleaner, oven cleaner, industrial bleach",next:"caustic-alkali-risk"},{label:"Acid",description:"pH <3 - toilet cleaner, rust remover, battery acid",next:"caustic-acid-risk"},{label:"Unknown or mixed",description:"Unable to identify substance",next:"caustic-airway-assess"}],summary:"Alkali causes deep liquefactive necrosis; acid causes coagulative necrosis with eschar"},{id:"caustic-alkali-risk",type:"info",module:1,title:"Alkali Injury Pattern",body:`**Liquefactive necrosis** - alkalis dissolve tissue proteins via saponification. Injury penetrates deeply without forming protective barrier.

**High-risk features:**
- Esophageal injury predominates (slower transit)
- Transmural perforation more common
- Delayed stricture formation (30% of grade 2b+ injuries)
- Long-term esophageal cancer risk (1000x increased)

**Titrable Acid/Alkali Reserve (TAR):** Amount of acid/base needed to neutralize substance. Better predictor of injury than pH alone.

Proceed to airway assessment.`,citation:[1,3],next:"caustic-airway-assess",summary:"Alkali penetrates deeply — higher perforation and stricture risk than acid",skippable:!0},{id:"caustic-acid-risk",type:"info",module:1,title:"Acid Injury Pattern",body:`**Coagulative necrosis** - acids denature proteins to form protective eschar that limits tissue penetration.

**Injury characteristics:**
- Gastric injury more common (rapid esophageal transit, pyloric pooling)
- May create "skip lesions" in esophagus
- Gastric perforation and hemorrhage risks
- Systemic absorption possible (especially HF, formic acid)

**Hydrofluoric acid (HF):** Uniquely dangerous - penetrates deeply, binds calcium/magnesium causing severe hypocalcemia and arrhythmias. Treat with calcium gluconate.

Proceed to airway assessment.`,citation:[1,3],next:"caustic-airway-assess",summary:"Acid causes gastric injury with eschar — watch for HF causing systemic hypocalcemia",skippable:!0},{id:"caustic-airway-assess",type:"question",module:2,title:"Airway Assessment",body:`**Red flags requiring urgent airway evaluation:**
- Oropharyngeal edema
- Stridor or voice changes
- Hypersalivation/drooling with difficulty clearing
- Respiratory distress
- Visible posterior pharyngeal burns

**Up to 50% of adults with large caustic ingestions require intubation.** [1]

**Do NOT use:**
- Blind intubation attempts
- Laryngeal mask airways (LMA)
- Bougies (perforation risk)`,citation:[1,2],options:[{label:"Airway compromise present",description:"Stridor, drooling, edema, respiratory distress",next:"caustic-airway-secure",urgency:"critical"},{label:"Airway intact",description:"No stridor, no edema, protecting airway",next:"caustic-symptoms"}],summary:"Up to 50% need intubation — assess for edema, stridor, drooling, visible burns"},{id:"caustic-airway-secure",type:"result",module:2,title:"Secure Airway Immediately",body:`**Emergent airway management:**

- **Fiberoptic or video laryngoscopy** preferred
- Consider **awake fiberoptic intubation** for suspected significant ingestion
- Have **surgical airway backup** ready (cricothyrotomy kit at bedside)
- Avoid blind attempts and bougie use

**Post-intubation:**
- Large-bore IV access x 2
- Initiate vasopressors if hypotensive
- Continue to GI workup after stabilization

**If surgical airway required:** Perform cricothyrotomy; tracheostomy may be difficult due to tissue damage.`,recommendation:"Emergent airway control with fiberoptic/video laryngoscopy. Surgical backup mandatory. ICU admission.",confidence:"definitive",citation:[1,2],treatment:{firstLine:{drug:"Awake Fiberoptic Intubation",dose:"Topical lidocaine 4% + glycopyrrolate 0.2mg IV",route:"IV/topical",frequency:"Once",duration:"Pre-intubation",notes:"Avoid deep sedation that eliminates protective reflexes"},monitoring:"SpO2, ETCO2, HR/BP. Prepare for surgical airway. Post-intubation: CXR, avoid NG tube."},summary:"Fiberoptic/video laryngoscopy preferred — have surgical airway backup ready",safetyLevel:"critical"},{id:"caustic-symptoms",type:"question",module:2,title:"Symptom Assessment",body:`Evaluate for GI tract injury symptoms.

**Symptoms suggesting significant injury:**
- Odynophagia (painful swallowing)
- Dysphagia
- Retrosternal or abdominal pain
- Vomiting (especially hematemesis)
- Refusal to swallow
- Hypersalivation

**Note:** Absence of oropharyngeal burns does NOT exclude esophageal/gastric injury. Up to 15% of patients with significant GI injury have no visible oral burns.`,citation:[1,4],options:[{label:"Symptomatic",description:"Pain, dysphagia, vomiting, drooling",next:"caustic-labs",urgency:"urgent"},{label:"Asymptomatic - intentional ingestion",description:"No symptoms but deliberate self-harm",next:"caustic-labs",urgency:"urgent"},{label:"Asymptomatic - accidental, small volume",description:"Unintentional, taste/sip only, household concentration",next:"caustic-observe"}],summary:"Absence of oral burns does NOT exclude GI injury — 15% false negative rate",safetyLevel:"warning"},{id:"caustic-labs",type:"info",module:3,title:"Laboratory Workup",body:`**Order:**
- CBC with differential
- BMP (renal function, electrolytes)
- LFTs
- Coagulation studies (PT/INR, PTT, fibrinogen)
- Type and screen
- VBG or ABG with lactate
- CRP (elevated suggests transmural injury)
- Lipase (if abdominal pain)

**Predictive findings for transmural necrosis/perforation:**
- Leukocytosis
- Thrombocytopenia
- Elevated CRP
- Metabolic acidosis
- Renal dysfunction
- Hepatic dysfunction`,citation:[1,2],next:"caustic-imaging",summary:"Order CBC, BMP, coags, VBG with lactate, CRP — predict transmural necrosis",skippable:!0},{id:"caustic-imaging",type:"question",module:3,title:"Imaging",body:`**Chest/abdominal X-ray:**
- Evaluate for pneumomediastinum, pneumoperitoneum, pleural effusion
- Free air suggests perforation - surgical emergency

**Contrasted CT chest/abdomen:**
- High specificity for transmural necrosis (~95%)
- Lower sensitivity (~80%) - does NOT replace endoscopy
- Useful for identifying perforation, mediastinitis
- May guide surgical planning

**CT findings concerning for transmural injury:**
- Loss of mucosal enhancement
- Wall thinning or discontinuity
- Periesophageal fat stranding
- Free air or fluid`,citation:[2,5],options:[{label:"Perforation signs on imaging",description:"Free air, mediastinitis, peritonitis",next:"caustic-perforation",urgency:"critical"},{label:"No perforation - symptomatic patient",description:"CT negative for perforation but patient has symptoms",next:"caustic-egd-timing"},{label:"No perforation - large/intentional ingestion",description:"CT negative, but high-risk exposure",next:"caustic-egd-timing"}],summary:"CXR for free air, CT for transmural necrosis — free air means surgical emergency"},{id:"caustic-perforation",type:"result",module:3,title:"Perforation - Emergent Surgery",body:`**Surgical emergency - bypass endoscopy**

Patients with confirmed or strongly suspected perforation should proceed directly to OR without EGD.

**Indications for emergent surgery:**
- Pneumomediastinum or pneumoperitoneum
- Peritoneal signs (rigidity, guarding)
- Hemodynamic instability despite resuscitation
- Persistent lactic acidosis
- CT evidence of transmural necrosis

**Surgical options:**
- Esophagectomy with cervical esophagostomy
- Gastrectomy (partial or total)
- Mediastinal drainage

**Supportive care:**
- NPO
- Broad-spectrum antibiotics ([Piperacillin-Tazobactam](#/drug/piperacillin-tazobactam/sepsis empiric) 4.5g IV q6h)
- Aggressive fluid resuscitation
- ICU admission`,recommendation:"Emergent surgical consultation. NPO, broad-spectrum antibiotics, ICU admission. Do NOT delay surgery for endoscopy.",confidence:"definitive",citation:[1,2,6],treatment:{firstLine:{drug:"Piperacillin-Tazobactam",dose:"4.5 g",route:"IV",frequency:"q6h",duration:"Until surgical source control",notes:"Cover GI flora including anaerobes"},alternative:{drug:"Meropenem",dose:"1 g",route:"IV",frequency:"q8h",duration:"Until surgical source control",notes:"Alternative for penicillin allergy (non-IgE mediated)"},monitoring:"Lactate q4-6h, serial abdominal exams, hemodynamic monitoring. Prepare for OR."},summary:"Surgical emergency — bypass endoscopy, broad-spectrum abx, ICU, NPO",safetyLevel:"critical"},{id:"caustic-egd-timing",type:"info",module:3,title:"Endoscopy Timing",body:`**Perform EGD within 12-24 hours** for:
- All intentional ingestions (regardless of symptoms)
- Symptomatic patients
- Large volume ingestions
- High-concentration substances

**Endoscopy goals:**
- Grade injury severity ([Zargar Classification](#/info/caustic-zargar))
- Guide treatment and disposition
- Predict stricture risk

**Timing considerations:**
- Optimal: 12-24 hours post-ingestion
- Acceptable: Up to 48-96 hours with gentle technique
- **AVOID:** Days 5-15 (tissue most friable, highest perforation risk)

**EGD technique:**
- Gentle insufflation
- Do not advance past severe injury
- Document gastric involvement if safe`,citation:[1,4,5],next:"caustic-zargar-assess",summary:"EGD within 12-24h — AVOID days 5-15 when tissue is most friable",safetyLevel:"warning"},{id:"caustic-zargar-assess",type:"question",module:3,title:"Zargar Classification",body:`**Endoscopic grading of caustic injury:**

[Zargar Classification Detail](#/info/caustic-zargar)

**Grade 0:** Normal mucosa
**Grade 1:** Edema and hyperemia only
**Grade 2a:** Friability, hemorrhages, superficial ulcers, blisters
**Grade 2b:** Deep or circumferential ulceration
**Grade 3a:** Focal areas of necrosis
**Grade 3b:** Extensive necrosis

**Clinical significance:**
- Grade 0-2a: Excellent prognosis, no strictures
- Grade 2b: 70-100% stricture rate
- Grade 3a-3b: High mortality, surgery often required`,citation:[4,5],calculatorLinks:[{id:"zargar",label:"Zargar Classification Tool"}],options:[{label:"Grade 0-1 (minimal)",description:"Normal or edema/hyperemia only",next:"caustic-grade-mild"},{label:"Grade 2a (superficial)",description:"Friability, hemorrhages, superficial ulcers",next:"caustic-grade-2a"},{label:"Grade 2b (deep)",description:"Deep or circumferential ulceration",next:"caustic-grade-2b",urgency:"urgent"},{label:"Grade 3a-3b (necrosis)",description:"Focal or extensive necrosis",next:"caustic-grade-3",urgency:"critical"}],summary:"Grade 2b+ has 70-100% stricture rate — drives treatment and disposition"},{id:"caustic-grade-mild",type:"result",module:4,title:"Grade 0-1 - Supportive Care",body:`**Excellent prognosis - no long-term sequelae expected**

**Management:**
- Clear liquid diet trial after EGD
- Advance diet as tolerated
- PPI for symptom relief ([Pantoprazole](#/drug/pantoprazole/gerd) 40mg PO daily)
- Pain control: [Acetaminophen](#/drug/acetaminophen/pain) preferred
- Avoid NSAIDs (GI irritation)

**No indication for:**
- Antibiotics
- Corticosteroids
- NG tube placement

**Follow-up:**
- Outpatient GI follow-up in 1-2 weeks
- Psychiatric evaluation if intentional ingestion`,recommendation:"Clear liquid diet, advance as tolerated. PPI for symptoms. Discharge home with GI follow-up.",confidence:"definitive",citation:[1,4],treatment:{firstLine:{drug:"Pantoprazole",dose:"40 mg",route:"PO",frequency:"Daily",duration:"2-4 weeks",notes:"Symptom relief; does not prevent stricture"},monitoring:"Ability to tolerate oral intake. Return if worsening dysphagia, vomiting, or chest/abdominal pain."},summary:"Grade 0-1: excellent prognosis — clear liquid diet, PPI, discharge with GI follow-up"},{id:"caustic-grade-2a",type:"result",module:4,title:"Grade 2a - Observation",body:`**Superficial injury - low stricture risk (<1%)**

**Management:**
- NPO for 24-48 hours, then clear liquid trial
- Observation admission (floor)
- IV fluids
- PPI ([Pantoprazole](#/drug/pantoprazole/gerd) 40mg IV q12h)
- Antiemetics ([Ondansetron](#/drug/ondansetron/nausea) 4-8mg IV PRN)
- Pain control

**Not routinely indicated:**
- Antibiotics (unless fever/infection signs)
- Corticosteroids (no benefit for grade 2a)

**Discharge criteria:**
- Tolerating oral intake
- Pain controlled
- No signs of perforation/deterioration
- Outpatient GI follow-up arranged`,recommendation:"Observation 24-48 hours. NPO then diet advancement. PPI, antiemetics, pain control. Discharge when tolerating PO.",confidence:"recommended",citation:[1,4],treatment:{firstLine:{drug:"Pantoprazole",dose:"40 mg",route:"IV",frequency:"q12h",duration:"Until tolerating PO",notes:"Then transition to PO 40mg daily x 2-4 weeks"},alternative:{drug:"Ondansetron",dose:"4-8 mg",route:"IV",frequency:"q6-8h PRN",duration:"As needed",notes:"For nausea/vomiting"},monitoring:"Serial abdominal exams. Diet tolerance. Signs of perforation."},summary:"Grade 2a: low stricture risk — NPO 24-48h, observe, PPI, advance diet as tolerated"},{id:"caustic-grade-2b",type:"result",module:4,title:"Grade 2b - ICU Admission",body:`**Deep/circumferential injury - high stricture risk (70-100%)**

**Management:**
- NPO
- ICU admission
- Central venous access
- IV fluids/nutrition (consider TPN)
- PPI ([Pantoprazole](#/drug/pantoprazole/gerd) 40mg IV q12h)
- Serial abdominal exams

**Corticosteroids (CONTROVERSIAL):**
- May reduce stricture formation in grade 2b specifically
- Consider [Methylprednisolone](#/drug/methylprednisolone/caustic) 1-2 mg/kg/day IV x 3 weeks then taper
- GI consult should guide decision
- Evidence is mixed; not universally recommended

**Antibiotics:**
- If corticosteroids used, add prophylactic coverage
- Consider broad-spectrum if fever/infection signs

**Stricture prevention:**
- Early dilation may be considered after acute phase (week 3+)
- Long-term surveillance endoscopy`,recommendation:"ICU admission. NPO with nutrition support. Consider corticosteroids for stricture prevention per GI consult. Serial monitoring for perforation.",confidence:"recommended",citation:[1,4,5],treatment:{firstLine:{drug:"Pantoprazole",dose:"40 mg",route:"IV",frequency:"q12h",duration:"Until stable"},alternative:{drug:"Methylprednisolone",dose:"1-2 mg/kg/day",route:"IV",frequency:"Daily",duration:"3 weeks then taper",notes:"Controversial - GI consult should guide. May reduce stricture in grade 2b."},monitoring:"Serial abdominal exams q4-6h. CBC, CRP, lactate daily. Nutrition support. Watch for perforation."},next:"caustic-supportive",summary:"Grade 2b: ICU — 70-100% stricture rate, consider steroids per GI consult"},{id:"caustic-grade-3",type:"result",module:4,title:"Grade 3a/3b - Surgical Consultation",body:`**Necrotic injury - high mortality, surgery often required**

**Immediate management:**
- ICU admission
- NPO
- Aggressive fluid resuscitation
- Central line, arterial line
- Broad-spectrum antibiotics ([Piperacillin-Tazobactam](#/drug/piperacillin-tazobactam/sepsis empiric) 4.5g IV q6h)

**Surgical consultation:**
- Grade 3a: Consider conservative management with very close monitoring vs surgery
- Grade 3b: Usually requires surgery (esophagectomy, gastrectomy)

**Indications for emergent surgery:**
- Hemodynamic instability
- Evidence of perforation
- Extensive grade 3b necrosis
- Failure to improve with conservative management

**Long-term:**
- Survivors have high stricture rate
- May require esophageal reconstruction
- Lifelong cancer surveillance (1000x increased risk)`,recommendation:"ICU admission. Surgical consultation for grade 3a; emergent surgery likely for grade 3b. Broad-spectrum antibiotics.",confidence:"definitive",citation:[1,2,4,6],treatment:{firstLine:{drug:"Piperacillin-Tazobactam",dose:"4.5 g",route:"IV",frequency:"q6h",duration:"Until surgical intervention or clinical improvement",notes:"Broad GI flora coverage"},alternative:{drug:"Meropenem",dose:"1 g",route:"IV",frequency:"q8h",duration:"Until surgical intervention",notes:"Alternative for penicillin allergy"},monitoring:"Hemodynamics, lactate q4h, serial abdominal exams, surgical consultation. Prepare for emergent OR."},summary:"Grade 3: high mortality — emergent surgery likely, broad-spectrum abx, ICU",safetyLevel:"critical"},{id:"caustic-observe",type:"info",module:5,title:"Asymptomatic Observation",body:`**Low-risk accidental ingestion:**
- Small volume (taste/sip)
- Household concentration
- Asymptomatic after ingestion
- No oropharyngeal burns

**Observation period:**
- Monitor for 4-6 hours
- Assess ability to swallow
- Observe for delayed symptom development

**Trial of oral intake:**
- Offer clear liquids
- If tolerated without pain, advance diet
- If painful or refused, proceed to full workup`,citation:[1],next:"caustic-discharge-criteria",summary:"Low-risk accidental ingestion — observe 4-6h, trial oral intake, watch for symptoms"},{id:"caustic-discharge-criteria",type:"question",module:5,title:"Discharge Assessment",body:`**Discharge criteria (all must be met):**
- Asymptomatic after 4-6 hour observation
- Tolerates oral intake without pain
- No oropharyngeal burns or edema
- Accidental, low-concentration exposure
- Reliable follow-up available

**If intentional ingestion:** Psychiatric evaluation mandatory regardless of injury severity.`,citation:[1,2],options:[{label:"Meets discharge criteria",description:"Asymptomatic, tolerating PO, low-risk exposure",next:"caustic-discharge"},{label:"Does not meet criteria",description:"Symptomatic, unable to swallow, intentional, or concerning features",next:"caustic-labs",urgency:"urgent"},{label:"Intentional ingestion - psychiatric evaluation",description:"Mandatory psych eval before discharge regardless of injury severity",next:"caustic-psych",urgency:"urgent"}],summary:"All criteria: asymptomatic, tolerating PO, no burns, accidental, reliable follow-up"},{id:"caustic-discharge",type:"result",module:5,title:"Discharge Home",body:`**Discharge instructions:**

**Diet:**
- Soft diet for 24-48 hours
- Avoid hot, spicy, or acidic foods
- Small frequent meals

**Return precautions - seek care immediately if:**
- Difficulty or pain with swallowing
- Vomiting (especially blood)
- Chest or abdominal pain
- Fever
- Breathing difficulty

**Follow-up:**
- PCP or GI within 1 week
- If any symptoms develop, return to ED

**If intentional ingestion:** Do NOT discharge without psychiatric clearance and safety planning.`,recommendation:"Safe for discharge with return precautions. PCP or GI follow-up within 1 week.",confidence:"recommended",citation:[1],summary:"Soft diet 24-48h, return for dysphagia/vomiting/pain, PCP or GI within 1 week"},{id:"caustic-psych",type:"info",module:5,title:"Psychiatric Evaluation",body:`**Mandatory psychiatric evaluation for all intentional ingestions.**

**Timing:**
- After medical stabilization
- Before discharge from hospital
- May require extended observation or admission

**Consult should address:**
- Suicide risk assessment
- Intent and lethality of method
- Protective factors
- Safety planning
- Disposition (outpatient vs inpatient psychiatric care)

**Documentation:**
- Medical clearance for psychiatric evaluation
- Suicide precautions during medical admission
- 1:1 observation if actively suicidal`,citation:[1],next:"caustic-discharge-criteria",summary:"Mandatory psych eval for ALL intentional ingestions — 1:1 if actively suicidal"},{id:"caustic-supportive",type:"info",module:4,title:"Supportive Care Measures",body:`**General supportive care:**

**NPO status:**
- All symptomatic patients initially NPO
- Advance diet based on EGD findings and tolerance

**Pain management:**
- [Acetaminophen](#/drug/acetaminophen/pain) 1g IV q6h
- [Hydromorphone](#/drug/hydromorphone/pain) 0.2-0.5mg IV q2-4h PRN for severe pain
- Avoid NSAIDs (GI irritation)

**Antiemetics:**
- [Ondansetron](#/drug/ondansetron/nausea) 4-8mg IV q6-8h
- Vomiting increases aspiration and re-exposure risk

**Nutrition:**
- Early TPN for grade 2b-3 injuries
- Consider nasojejunal feeding tube placed under fluoroscopy (not blind)
- Avoid NG tube through injured esophagus

**PPI therapy:**
- [Pantoprazole](#/drug/pantoprazole/gerd) 40mg IV q12h
- May reduce secondary injury from acid reflux
- Does NOT prevent stricture formation`,citation:[1,2],next:"caustic-long-term",summary:"NPO initially, acetaminophen for pain, avoid NSAIDs, ondansetron for nausea"},{id:"caustic-long-term",type:"info",module:5,title:"Long-term Complications",body:`**Stricture formation:**
- Grade 2b: 70-100% develop strictures
- Grade 3: Near-universal stricture in survivors
- Typically develops 3-8 weeks post-ingestion
- May require serial dilations, stenting, or surgical reconstruction

**Upper GI hemorrhage:**
- Typically occurs 2-4 weeks post-ingestion
- As necrotic tissue sloughs
- May be massive

**Esophageal cancer:**
- 1000x increased risk (up to 6.5% lifetime)
- Squamous cell carcinoma predominates
- Latency period: 15-40 years
- Requires lifelong surveillance endoscopy

**Other complications:**
- Tracheoesophageal fistula
- Esophageal shortening
- Gastric outlet obstruction
- Nutritional deficiencies`,citation:[3,4,5],summary:"Grade 2b-3: near-universal strictures, 1000x esophageal cancer risk — lifelong surveillance",skippable:!0}],b=a.length,c=["Assessment","Airway","Workup","Treatment","Disposition"],d=[{text:"Do NOT induce vomiting, use activated charcoal, or give neutralizing agents (worsens injury)",nodeId:"caustic-start"},{text:"Airway burns require early intubation BEFORE edema progresses (have difficult airway cart ready)",nodeId:"caustic-airway-secure"},{text:"NPO immediately - do NOT give oral fluids (risk of perforation)",nodeId:"caustic-supportive"},{text:"GI consult for endoscopy within 12-24h (NOT emergent unless perforation suspected)",nodeId:"caustic-egd-timing"},{text:"Alkali (lye, drain cleaners) causes liquefactive necrosis - deeper, more severe injury",nodeId:"caustic-alkali-risk"},{text:"Acid (toilet bowl cleaners, rust removers) causes coagulative necrosis - esophagus may be spared",nodeId:"caustic-acid-risk"},{text:"CXR/AXR for free air or pneumomediastinum (perforation)",nodeId:"caustic-imaging"},{text:"Steroids and antibiotics NOT recommended (no mortality benefit)",nodeId:"caustic-supportive"},{text:"Zargar classification: Grade 0-1 = discharge, Grade 2a-3 = admit for endoscopy and monitoring",nodeId:"caustic-zargar-assess"},{text:"Asymptomatic patients with intentional ingestion still need endoscopy (30% have significant injury)",nodeId:"caustic-discharge-criteria"}],e=[{num:1,text:"Taming the SRU. Caustic Ingestions in the Emergency Department: Diagnostics and Therapeutics. 2024. https://www.tamingthesru.com/blog/caustic-ingestions-in-the-emergency-department"},{num:2,text:"Hoffman RS, Howland MA, Lewin NA, et al. Goldfrank's Toxicologic Emergencies. 11th ed. McGraw-Hill; 2023. Chapter: Caustics."},{num:3,text:"Contini S, Scarpignato C. Caustic injury of the upper gastrointestinal tract: a comprehensive review. World J Gastroenterol. 2013;19(25):3918-3930."},{num:4,text:"Zargar SA, Kochhar R, Mehta S, Mehta SK. The role of fiberoptic endoscopy in the management of corrosive ingestion and modified endoscopic classification of burns. Gastrointest Endosc. 1991;37(2):165-169."},{num:5,text:"Chirica M, Bonavina L, Kelly MD, et al. Caustic ingestion. Lancet. 2017;389(10083):2041-2052."},{num:6,text:"Mazuski JE, Tessier JM, May AK, et al. The Surgical Infection Society Revised Guidelines on the Management of Intra-Abdominal Infection. Surg Infect (Larchmt). 2017;18(1):1-76. (Empiric piperacillin-tazobactam 4.5 g IV q6h; meropenem 1 g IV q8h for complicated intra-abdominal/GI-perforation source control.)"}],f=["NEVER induce emesis, give activated charcoal, attempt pH neutralization, place blind NG tube, or use dilution therapy.","Up to 50% of adults with large caustic ingestions require intubation - prepare for surgical airway.","Absence of oropharyngeal burns does NOT exclude significant esophageal or gastric injury (15% false negative rate).","Perform EGD within 12-24 hours. AVOID days 5-15 when tissue is most friable.","Zargar grade 2b-3 injuries have 70-100% stricture rate - GI and surgical consultation mandatory.","Long-term esophageal cancer risk is increased 1000-fold - lifelong surveillance required."];export{b as CAUSTIC_INGESTION_NODE_COUNT,a as CAUSTIC_INGESTION_NODES,c as CAUSTIC_INGESTION_MODULE_LABELS,d as CAUSTIC_INGESTION_CRITICAL_ACTIONS,f as CAUSTIC_INGESTION_CLINICAL_NOTES,e as CAUSTIC_INGESTION_CITATIONS};
