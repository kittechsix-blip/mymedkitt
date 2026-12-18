import"./shared-r8sky361.js";var a=[{id:"misfits-start",type:"question",module:1,title:"The Sick Neonate (0-28 Days)",body:`**THE MISFITS - Approach to the Critically Ill Neonate**

Neonates present nonspecifically. The same symptoms (lethargy, poor feeding, apnea) can represent dozens of diagnoses. THE MISFITS helps you systematically consider all life-threatening causes.

**THE MISFITS:**
• **T** - Trauma (NAT) / Temperature instability
• **H** - Heart (CHD, arrhythmia, myocarditis)
• **E** - Endocrine (CAH, hypoglycemia, thyroid)
• **M** - Metabolic (inborn errors)
• **I** - Inborn errors of metabolism
• **S** - Sepsis (bacterial, viral, HSV)
• **F** - Formula mishaps (dilution errors)
• **I** - Intestinal (NEC, volvulus, obstruction)
• **T** - Toxins (breast milk drugs, environmental)
• **S** - Seizures

**REFERENCES**
• [Full Mnemonic](#/node/misfits-mnemonic)
• [Core Labs](#/node/misfits-workup)
• [CHD Consult](#/tree/chd-peds)

What is your approach?`,citation:[1,2],options:[{label:"Triage & Resuscitate",description:"ABCDE assessment, critical interventions",next:"misfits-triage",urgency:"urgent"},{label:"Work Through THE MISFITS",description:"Systematic differential approach",next:"misfits-mnemonic"},{label:"Specific Concern",description:"Jump to suspected category",next:"misfits-jump"}],summary:"THE MISFITS: Trauma, Heart, Endocrine, Metabolic, Inborn errors, Sepsis, Formula, Intestinal, Toxins, Seizures"},{id:"misfits-triage",type:"info",module:1,title:"Triage & Initial Stabilization",body:`**IMMEDIATE ASSESSMENT - ABCDE**

**A - AIRWAY**
• Position, suction
• Intubate if apneic or severe distress
• Low threshold to secure airway

**B - BREATHING**
• SpO2 (pre and post-ductal)
• Respiratory rate, work of breathing
• Provide O2 if needed (but consider CHD - see [CHD consult](#/tree/chd-peds))

**C - CIRCULATION**
• Heart rate, capillary refill, pulses (include femorals!)
• IV/IO access immediately
• NS bolus 10 mL/kg if shocked
• Start empiric antibiotics if sepsis concern

**D - DISABILITY**
• **GLUCOSE** - Check immediately! Treat <50 mg/dL
• Pupils, fontanelle, tone, activity
• Temperature

**E - EXPOSURE**
• Full undressed exam
• Look for rashes, bruising, abdominal distension
• Maintain warmth

**CRITICAL FIRST LABS:**
Glucose, VBG, lactate, CBC, BMP, blood culture`,citation:[1,2],next:"misfits-workup",summary:"ABCDE: secure airway, check SpO2 + femorals, IV access, CHECK GLUCOSE immediately, full exposure exam",safetyLevel:"critical"},{id:"misfits-workup",type:"info",module:1,title:"Core Laboratory Workup",body:`**LABORATORY EVALUATION FOR SICK NEONATE**

**ALWAYS ORDER:**
• **Glucose** (point-of-care immediately)
• **VBG or ABG** with lactate
• **CBC** with differential
• **BMP** (Na, K, glucose, BUN, Cr, Ca)
• **Blood culture**
• **Urinalysis + urine culture** (catheterized)

**STRONGLY CONSIDER:**
• **Ammonia** (IEM screen)
• **LFTs** (AST, ALT, bili, albumin)
• **PT/INR, PTT** (liver function, DIC)
• **CSF studies** (cell count, glucose, protein, culture, HSV PCR)
• **HSV PCR** (blood and CSF)
• **CXR**
• **ECG**

**IF METABOLIC SUSPECTED:**
• Lactate, pyruvate
• Urine organic acids
• Plasma amino acids
• Acylcarnitine profile
• Urine reducing substances

**IF TRAUMA SUSPECTED:**
• Skeletal survey
• Head CT
• Ophthalmology (retinal exam)`,citation:[1,3],next:"misfits-mnemonic",summary:"Core labs: glucose, VBG, lactate, CBC, BMP, blood culture, cath UA; consider ammonia, LFTs, LP, HSV PCR"},{id:"misfits-mnemonic",type:"question",module:1,title:"THE MISFITS Mnemonic",body:`**THE MISFITS - Systematic Approach**

**T - TRAUMA / TEMPERATURE**
• Non-accidental trauma (NAT/abuse)
• Hypothermia, hyperthermia

**H - HEART**
• Congenital heart disease (see [CHD consult](#/tree/chd-peds))
• Arrhythmias (SVT)
• Myocarditis, cardiomyopathy

**E - ENDOCRINE**
• Congenital adrenal hyperplasia (CAH)
• Hypoglycemia
• Thyroid disorders

**M - METABOLIC / I - INBORN ERRORS**
• Organic acidemias
• Urea cycle defects
• Fatty acid oxidation defects

**S - SEPSIS**
• Bacterial (GBS, E. coli, Listeria)
• Viral (HSV - CRITICAL)
• Fungal

**F - FORMULA MISHAPS**
• Dilution errors → water intoxication
• Contamination

**I - INTESTINAL**
• Necrotizing enterocolitis (NEC)
• Malrotation with volvulus
• Obstruction

**T - TOXINS**
• Medications via breast milk
• Environmental exposures

**S - SEIZURES**
Primary or secondary to above

Select a category to explore:`,citation:[1,2],options:[{label:"THE - Trauma, Heart, Endocrine",description:"NAT, CHD, CAH, hypoglycemia",next:"misfits-the"},{label:"MIS - Metabolic, Inborn errors, Sepsis",description:"IEM, sepsis, HSV",next:"misfits-mis"},{label:"FITS - Formula, Intestinal, Toxins, Seizures",description:"NEC, volvulus, drugs, seizures",next:"misfits-fits"}],summary:"THE MISFITS covers: Trauma/Temp, Heart, Endocrine, Metabolic, Inborn errors, Sepsis, Formula, Intestinal, Toxins, Seizures"},{id:"misfits-jump",type:"question",module:1,title:"Jump to Specific Category",body:"**SELECT YOUR PRIMARY CONCERN:**",options:[{label:"Sepsis / HSV",next:"misfits-sepsis",urgency:"urgent"},{label:"Congenital Heart Disease",next:"misfits-heart"},{label:"CAH (Adrenal Crisis)",next:"misfits-cah",urgency:"urgent"},{label:"Volvulus / NEC",next:"misfits-volvulus",urgency:"urgent"},{label:"Unstable / needs resuscitation",next:"misfits-resus",urgency:"urgent"}]},{id:"misfits-the",type:"question",module:2,title:"THE - Trauma, Heart, Endocrine",body:`**T - TRAUMA / TEMPERATURE**
**H - HEART**
**E - ENDOCRINE**

These categories involve physical injury, cardiac pathology, and hormonal emergencies.`,options:[{label:"Trauma / NAT",description:"Non-accidental trauma, abuse",next:"misfits-trauma"},{label:"Heart / CHD",description:"Congenital heart disease, arrhythmia",next:"misfits-heart"},{label:"Endocrine (CAH)",description:"Congenital adrenal hyperplasia, hypoglycemia",next:"misfits-cah"},{label:"Hypoglycemia",description:"Low glucose management",next:"misfits-hypoglycemia"}]},{id:"misfits-trauma",type:"info",module:2,title:"Trauma / Non-Accidental Trauma",body:`**NON-ACCIDENTAL TRAUMA (NAT) / CHILD ABUSE**

Sick neonates may be victims of abuse. High index of suspicion required.

**RED FLAGS:**
• Inconsistent or changing history
• Delay in seeking care
• Injuries inconsistent with developmental stage
• Multiple injuries in various stages of healing
• Patterned bruising (belt, hand)
• Bruising in non-mobile infant
• Unexplained altered mental status

**INJURIES TO EVALUATE:**
• **Intracranial:** Subdural hematoma (shaken baby)
• **Skeletal:** Rib fractures, metaphyseal corner fractures
• **Soft tissue:** Bruising in non-cruising infant
• **Retinal hemorrhages:** Highly specific for shaking
• **Abdominal:** Solid organ injury

**WORKUP IF SUSPECTED:**
• Skeletal survey (full series)
• Head CT (non-contrast)
• Dilated fundoscopic exam by ophthalmology
• LFTs, lipase (abdominal trauma screen)
• PT/PTT (rule out bleeding disorder)
• Social work involvement
• Mandatory reporting

**LEGAL OBLIGATION:** Physicians are mandated reporters.`,citation:[4,5],next:"misfits-the",summary:"NAT red flags: inconsistent history, bruising in non-mobile infant, multiple healing injuries; skeletal survey, head CT, retinal exam",safetyLevel:"critical"},{id:"misfits-heart",type:"result",module:2,title:"Heart - Congenital Heart Disease",body:`**CARDIAC CAUSES OF SICK NEONATE**

**CONGENITAL HEART DISEASE**
See [CHD Consult](#/tree/chd-peds) for comprehensive management

**KEY CLUES:**
• Cyanosis not improving with O2 (hyperoxia test fails)
• Differential cyanosis (pre > post-ductal sats)
• Weak/absent femoral pulses (coarctation)
• Murmur (may be absent in critical lesions)
• Hepatomegaly, respiratory distress

**CRITICAL ACTION:**
If ductal-dependent CHD suspected, start [PGE1](#/drug/prostaglandin-e1) 0.05-0.1 mcg/kg/min BEFORE echo confirmation

**OTHER CARDIAC:**
• **SVT:** HR >220-240 in infant. Adenosine, vagal maneuvers
• **Myocarditis:** Viral prodrome, tachycardia out of proportion, poor function on echo
• **Cardiomyopathy:** Dilated, hypertrophic, restrictive

**ARRHYTHMIA MANAGEMENT:**
• SVT: Vagal (ice to face), [Adenosine](#/drug/adenosine) 0.1 mg/kg
• Bradycardia: Atropine, pacing, consider structural cause`,recommendation:"Suspected CHD: check 4-extremity sats, femoral pulses. Start PGE1 if ductal-dependent suspected. See full CHD consult for details.",confidence:"definitive",citation:[1,6],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}]},{id:"misfits-cah",type:"result",module:2,title:"Congenital Adrenal Hyperplasia (CAH)",body:`**CONGENITAL ADRENAL HYPERPLASIA - ADRENAL CRISIS**

21-hydroxylase deficiency (most common). Cannot make cortisol or aldosterone.

**PRESENTATION**
• Typically presents at 1-2 weeks of life
• Lethargy, poor feeding, vomiting
• Dehydration, shock
• **Classic labs:** Hyponatremia, hyperkalemia, hypoglycemia
• Hyperpigmentation (ACTH effect)
• **Ambiguous genitalia in females** (virilization)

**CLASSIC TRIAD:**
1. Hyponatremia (salt-wasting)
2. Hyperkalemia
3. Hypoglycemia

**LAB CONFIRMATION:**
• 17-hydroxyprogesterone (elevated)
• Cortisol (low)
• ACTH (elevated)

**EMERGENCY TREATMENT:**

**1. FLUID RESUSCITATION**
NS 20 mL/kg boluses for shock

**2. DEXTROSE**
D10W or D10NS for hypoglycemia

**3. STRESS-DOSE STEROIDS**
[Hydrocortisone](#/drug/hydrocortisone) 25 mg IV (neonates) or 2 mg/kg
• Life-saving in adrenal crisis
• Give immediately if CAH suspected

**4. TREAT HYPERKALEMIA**
If K >6.5 or ECG changes: calcium gluconate; insulin + dextrose only once glucose is corrected and checked frequently (hypoglycemia is part of this crisis). Do NOT give kayexalate (sodium polystyrene sulfonate) to a sick neonate (label: contraindicated with reduced gut motility; never orally in neonates).`,recommendation:"CAH crisis: NS boluses, D10 for hypoglycemia, Hydrocortisone 25 mg IV immediately. Check 17-OHP to confirm.",confidence:"definitive",citation:[1,7],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],treatment:{firstLine:{drug:"Hydrocortisone",dose:"25 mg (neonate) or 2 mg/kg",route:"IV",frequency:"Once, then q6-8h",duration:"Until endocrine guidance",notes:"Stress-dose steroids are life-saving. Do not delay for lab confirmation."},monitoring:"Glucose, Na, K. Repeat BMP in 2-4 hours. Watch for rebound hypokalemia."},safetyLevel:"critical"},{id:"misfits-hypoglycemia",type:"result",module:2,title:"Neonatal Hypoglycemia",body:`**NEONATAL HYPOGLYCEMIA**

**DEFINITION**
Glucose <50 mg/dL requires intervention
Glucose <40 mg/dL is critical

**CAUSES IN SICK NEONATE:**
• Sepsis (increased metabolic demand)
• Inborn errors of metabolism
• Hyperinsulinism
• Adrenal insufficiency (CAH)
• Poor feeding, prematurity
• Maternal diabetes (transient)

**SYMPTOMS**
• Jitteriness, tremor
• Lethargy, poor feeding
• Apnea, cyanosis
• Seizures
• Hypothermia

**TREATMENT**

**MILD (asymptomatic, glucose 40-50):**
• Feed if able to take PO
• Recheck in 30-60 minutes

**MODERATE TO SEVERE (<40 or symptomatic):**
• [Dextrose](#/drug/dextrose) IV bolus:
  - D10W: 2 mL/kg IV push (200 mg/kg)
  - Provides 200 mg/kg dextrose
• Follow with D10W infusion at maintenance rate
• Recheck glucose in 30 minutes
• Target glucose >50 mg/dL

**REFRACTORY HYPOGLYCEMIA:**
Consider hyperinsulinism, CAH, IEM
May need higher dextrose concentrations (D12.5, D15)

⚠️ **THE TARGET DEPENDS ON WHO YOU THINK THIS BABY IS:**
• **AAP (transitional hypoglycemia, first 48h):** treat symptomatic infants to **> 40-50 mg/dL**. The thresholds above reflect this.
• **Pediatric Endocrine Society:** if you suspect a **persistent hypoglycemia disorder** (refractory, requires glucose infusion rate > 8 mg/kg/min, family history, midline defects, macrosomia, or hypoglycemia beyond 48-72h), the target is **> 70 mg/dL** (strong recommendation, low-quality evidence), not 50. Do not discharge these infants on the transitional target.
• Before correcting refractory hypoglycemia, draw the **critical sample** (insulin, C-peptide, cortisol, GH, beta-hydroxybutyrate, free fatty acids, ammonia, lactate, acylcarnitines) — it is uninterpretable once glucose is normalized. [20]`,recommendation:"Hypoglycemia <50: D10W 2 mL/kg IV push, then D10 maintenance infusion. Recheck in 30 min. Investigate cause. If a persistent hypoglycemia disorder is suspected, target >70 mg/dL per PES and draw the critical sample before correcting.",confidence:"definitive",citation:[1,8,20],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],treatment:{firstLine:{drug:"Dextrose 10%",dose:"2 mL/kg (delivers 200 mg/kg)",route:"IV push",frequency:"Once, may repeat",duration:"Single bolus then continuous infusion",notes:"Follow with D10W at maintenance rate. Recheck glucose in 30 min."},monitoring:"Glucose q30 min until stable >50 mg/dL, then q1-2h."}},{id:"misfits-mis",type:"question",module:3,title:"MIS - Metabolic, Inborn Errors, Sepsis",body:`**M - METABOLIC**
**I - INBORN ERRORS OF METABOLISM**
**S - SEPSIS**

These are the most common serious diagnoses in sick neonates.`,options:[{label:"Inborn Errors of Metabolism",description:"IEM, organic acidemias, urea cycle defects",next:"misfits-iem"},{label:"Sepsis",description:"Bacterial, viral sepsis",next:"misfits-sepsis",urgency:"urgent"},{label:"HSV",description:"Herpes simplex virus - critical diagnosis",next:"misfits-hsv",urgency:"urgent"}]},{id:"misfits-iem",type:"result",module:3,title:"Inborn Errors of Metabolism",body:`**INBORN ERRORS OF METABOLISM (IEM)**

Rare individually but collectively important. Typically present in first days to weeks of life.

**SUSPECT IEM IF:**
• Unexplained encephalopathy
• Recurrent vomiting
• Metabolic acidosis with increased anion gap
• Hyperammonemia
• Hypoglycemia refractory to treatment
• Unusual odor (maple syrup, sweaty feet, musty)
• Family history, consanguinity
• Normal newborn then deterioration

**KEY LABS:**
• **Ammonia** (elevated in urea cycle defects)
• **Lactate** (elevated in mitochondrial, organic acidemias)
• **VBG** with anion gap
• **Glucose**
• **Urine ketones**
• Plasma amino acids
• Urine organic acids
• Acylcarnitine profile

**CATEGORIES:**
• **Organic acidemias:** High anion gap, ketosis, hyperammonemia
• **Urea cycle defects:** Severe hyperammonemia, respiratory alkalosis initially
• **Fatty acid oxidation defects:** Hypoglycemia, no ketones, cardiomyopathy
• **Maple syrup urine disease:** Sweet urine odor, encephalopathy

**EMERGENCY TREATMENT:**
1. Stop protein intake (stop feeds, use dextrose)
2. Provide glucose (D10 infusion at 1.5x maintenance)
3. Treat hyperammonemia (see ammonia >150)
4. Emergent genetics/metabolism consult`,recommendation:"Suspect IEM if unexplained acidosis, hyperammonemia, hypoglycemia. Stop protein, give IV dextrose, treat hyperammonemia, consult genetics.",confidence:"definitive",citation:[1,9],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],treatment:{firstLine:{drug:"D10W infusion",dose:"1.5x maintenance rate",route:"IV continuous",frequency:"Continuous",duration:"Until genetics guidance",notes:"Stop all protein intake. Dextrose prevents catabolism."},monitoring:"Ammonia q4-6h, glucose, VBG, lactate. Watch for cerebral edema if ammonia very high."},safetyLevel:"critical"},{id:"misfits-sepsis",type:"result",module:3,title:"Neonatal Sepsis",body:`**NEONATAL SEPSIS**

Most common serious diagnosis in sick neonate. Must always be considered.

**RISK FACTORS:**
• Prolonged rupture of membranes (>18h)
• Maternal GBS colonization
• Chorioamnionitis
• Prematurity
• Indwelling catheters

**COMMON PATHOGENS:**
**Early-onset (<7 days):** GBS, E. coli, Listeria
**Late-onset (7-28 days):** Coag-negative Staph, S. aureus, GBS, gram-negatives

**PRESENTATION:**
• Nonspecific: lethargy, poor feeding, temperature instability
• Respiratory distress, apnea
• Jaundice
• Abdominal distension
• Petechiae, poor perfusion

**WORKUP:**
• Blood culture (before antibiotics if possible)
• CBC with differential
• CRP, procalcitonin
• UA and urine culture (catheterized)
• **Lumbar puncture** (unless contraindicated)
• CXR if respiratory symptoms
• HSV PCR (if risk factors - see **HSV**)

**EMPIRIC ANTIBIOTICS:**
• [Ampicillin](#/drug/ampicillin) 50 mg/kg IV q8h (covers Listeria, GBS)
• [Gentamicin](#/drug/gentamicin) 4 mg/kg IV q24h (covers gram-negatives)
• Add [Acyclovir](#/drug/acyclovir) 20 mg/kg IV q8h if HSV suspected

⚠️ **DOSING CAVEATS — verify against NeoFax/Lexicomp before administering:**
• **Ampicillin:** the FDA label doses neonates by gestational and postnatal age: **> 34 wks GA: 50 mg/kg/dose q8h (150 mg/kg/day)** through day 28; ≤ 34 wks GA: 50 mg/kg/dose q12h (days 0-7), then 75 mg/kg/dose q12h (days 8-28). For suspected or proven **meningitis**, AAP GBS guidance uses **300 mg/kg/day: 100 mg/kg/dose q8h at ≤ 7 days of age, 75 mg/kg/dose q6h at > 7 days**. No neonatal regimen exceeds 100 mg/kg per dose. [20]
• **Gentamicin:** 4 mg/kg q24h applies to **≥ 35 wks PMA**. Preterm neonates require **4.5-5 mg/kg at q36-48h** intervals. Do not apply the flat term dose to a preterm infant. [20]
• **Ceftriaxone is contraindicated in ANY neonate ≤ 28 days** receiving calcium-containing IV solutions (FDA label; fatal ceftriaxone-calcium precipitates), and separately in hyperbilirubinemia. There is **no 7-day carve-out.** [21]`,recommendation:"Neonatal sepsis: Ampicillin + Gentamicin (verify dose/interval by postmenstrual age). Add Acyclovir 20 mg/kg if HSV risk. LP if stable. Ceftriaxone contraindicated ≤ 28 days with calcium-containing IV fluids.",confidence:"definitive",citation:[1,2,10,20,21],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],treatment:{firstLine:{drug:"Ampicillin + Gentamicin",dose:"Ampicillin 50 mg/kg; Gentamicin 4 mg/kg",route:"IV",frequency:"Ampicillin q8h; Gentamicin q24h",duration:"Pending culture results (typically 48-72h if negative)",notes:"Covers GBS, Listeria, E. coli. Add Acyclovir if HSV suspected."},alternative:{drug:"Ceftriaxone (term neonate only; NOT if ≤28 days and receiving or expected to receive calcium-containing IV fluids/TPN, hyperbilirubinemic, or premature <41 weeks postmenstrual age)",dose:"50 mg/kg",route:"IV",frequency:"q24h",duration:"Pending cultures",notes:'⚠️ FDA LABEL: ceftriaxone is CONTRAINDICATED in neonates ≤ 28 days receiving (or expected to receive) any calcium-containing IV solution, including LR and TPN — fatal ceftriaxone-calcium precipitation in lung and kidney has been reported. Also contraindicated in hyperbilirubinemia (bilirubin-albumin displacement). The ">7 days" framing above is NOT the FDA cutoff. Use cefotaxime (or ceftazidime/cefepime where cefotaxime is unavailable in the US) in any neonate ≤ 28 days.'},monitoring:"Blood culture at 48h. CRP trending. Clinical improvement."},safetyLevel:"critical"},{id:"misfits-hsv",type:"result",module:3,title:"HSV Encephalitis",body:`**NEONATAL HSV - CRITICAL DIAGNOSIS**

Herpes simplex virus can cause devastating encephalitis in neonates. Mortality approaches 80% if untreated.

**RISK FACTORS:**
• Maternal genital HSV (especially primary outbreak)
• Vaginal delivery with active lesions
• Prolonged rupture of membranes

**THREE PATTERNS:**
1. **SEM (Skin, Eye, Mouth):** Vesicles, conjunctivitis - best prognosis
2. **CNS disease:** Seizures, lethargy, CSF pleocytosis
3. **Disseminated:** Multi-organ (liver, lungs, DIC) - worst prognosis

**CLINICAL CLUES:**
• Vesicular rash (may be absent in 20-40%)
• Seizures, lethargy
• Fever or hypothermia
• CSF pleocytosis
• Elevated LFTs, DIC
• Respiratory failure

**WORKUP:**
• HSV PCR - blood (plasma)
• HSV PCR - CSF
• Surface cultures (conjunctiva, mouth, nasopharynx, rectum)
• Vesicle viral culture/PCR if lesions present
• AST, ALT, coagulation studies

**TREATMENT:**
[Acyclovir](#/drug/acyclovir) 20 mg/kg IV q8h
• Start IMMEDIATELY if HSV suspected
• Do NOT wait for PCR results
• Duration: SEM 14 days; CNS/disseminated 21 days
• Ensure adequate hydration (crystalline nephropathy)
• Monitor ANC — neutropenia is the dose-limiting toxicity (check ~2x/week)

**AFTER IV COURSE — ORAL SUPPRESSION (all disease classifications):**
[Acyclovir](#/drug/acyclovir) **300 mg/m² PO TID x 6 months**
• Kimberlin (NEJM 2011): in CNS disease, 6-month suppression improved 12-month Bayley MDI (**88.24 vs 68.12, P=0.046**)
• Also reduces cutaneous recurrences across all classifications
• Requires ANC monitoring; arrange with peds ID before discharge [22]`,recommendation:"HSV: Acyclovir 20 mg/kg IV q8h immediately if suspected. Do NOT wait for PCR. SEM 14d, CNS/disseminated 21d. Then oral acyclovir 300 mg/m2 TID x 6 months.",confidence:"definitive",citation:[1,11,12,22],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],treatment:{firstLine:{drug:"Acyclovir",dose:"20 mg/kg",route:"IV",frequency:"q8h",duration:"SEM: 14 days; CNS/disseminated: 21 days IV, THEN oral suppression 300 mg/m2 TID x 6 months",notes:"Start immediately if HSV suspected. Adequate hydration prevents crystalline nephropathy. Oral suppression after the IV course is standard of care for all classifications (Kimberlin, NEJM 2011)."},monitoring:"HSV PCR results. LFTs, renal function. ANC ~2x/week (neutropenia is dose-limiting). Neurologic status. Repeat LP at end of treatment for CNS disease - must be PCR-negative before stopping IV."},safetyLevel:"critical"},{id:"misfits-fits",type:"question",module:4,title:"FITS - Formula, Intestinal, Toxins, Seizures",body:`**F - FORMULA MISHAPS**
**I - INTESTINAL CATASTROPHES**
**T - TOXINS**
**S - SEIZURES**

These include GI emergencies, medication errors, and neurologic emergencies.`,options:[{label:"Formula Mishaps",description:"Dilution errors, water intoxication",next:"misfits-formula"},{label:"Intestinal (NEC / Volvulus)",description:"Surgical emergencies",next:"misfits-intestinal",urgency:"urgent"},{label:"Toxins",description:"Breast milk drugs, exposures",next:"misfits-toxins"},{label:"Seizures",description:"Neonatal seizure management",next:"misfits-seizures"}]},{id:"misfits-formula",type:"info",module:4,title:"Formula Mishaps",body:`**FORMULA ERRORS AND WATER INTOXICATION**

**OVER-DILUTION:**
Parents may over-dilute formula (financial stress, misunderstanding).
• Results in water intoxication
• Hyponatremia, hypochloremia
• Seizures, lethargy, irritability

**UNDER-DILUTION:**
• Hypernatremia
• Dehydration
• Can cause intracranial hemorrhage

**CONTAMINATED FORMULA:**
• Cronobacter (Enterobacter sakazakii) - powdered formula
• Can cause meningitis, NEC
• Particularly dangerous in neonates

**WATER INTOXICATION:**
Some parents give plain water to neonates
• Dangerous hyponatremia
• Seizures common presentation

**KEY QUESTIONS:**
• What formula brand and type?
• How do you mix it? (powder to water ratio)
• How many scoops, how much water?
• Do you ever give plain water?
• Observe preparation if possible

**TREATMENT:**
• Correct electrolyte abnormalities slowly
• Hyponatremia: 3% saline if seizures (see sodium correction)
• Education and social work involvement`,citation:[1,13],next:"misfits-fits",summary:"Formula errors: over-dilution causes water intoxication/hyponatremia; ask about mixing technique; correct electrolytes slowly"},{id:"misfits-intestinal",type:"question",module:4,title:"Intestinal Emergencies",body:`**INTESTINAL CATASTROPHES IN NEONATES**

Abdominal distension, bilious vomiting, and bloody stools are red flags.

**KEY DIAGNOSES:**
• **Necrotizing enterocolitis (NEC)**
• **Malrotation with midgut volvulus**
• **Hirschsprung's disease with enterocolitis**
• **Intestinal atresia/stenosis**

**RED FLAGS:**
• Bilious (green) vomiting - volvulus until proven otherwise
• Bloody stools
• Abdominal distension
• Absent bowel sounds or hyperactive bowel sounds
• Abdominal wall erythema or edema

Select the suspected diagnosis:`,citation:[1,14],options:[{label:"NEC (Necrotizing Enterocolitis)",description:"Premature infant, feeding intolerance, bloody stools",next:"misfits-nec"},{label:"Volvulus / Malrotation",description:"Bilious vomiting - SURGICAL EMERGENCY",next:"misfits-volvulus",urgency:"urgent"}]},{id:"misfits-nec",type:"result",module:4,title:"Necrotizing Enterocolitis (NEC)",body:`**NECROTIZING ENTEROCOLITIS (NEC)**

Ischemic necrosis of intestinal mucosa. Most common GI emergency in premature infants.

**RISK FACTORS:**
• Prematurity (primary risk factor)
• Formula feeding (breast milk protective)
• Perinatal asphyxia
• PDA, CHD
• Polycythemia

**PRESENTATION:**
• Abdominal distension
• Feeding intolerance, vomiting
• Bloody stools (heme-positive)
• Lethargy, temperature instability
• Apnea, bradycardia

**IMAGING:**
• **Pneumatosis intestinalis** (air in bowel wall) - pathognomonic
• **Portal venous gas** - severe disease
• **Pneumoperitoneum** - perforation, surgical emergency
• Dilated bowel loops, thickened walls

**MANAGEMENT:**
1. NPO - bowel rest
2. NGT decompression
3. IV fluids and TPN
4. Broad-spectrum antibiotics:
   - [Ampicillin](#/drug/ampicillin) + [Gentamicin](#/drug/gentamicin) + [Metronidazole](#/drug/metronidazole)
   - Or Vancomycin + Piperacillin-tazobactam
5. Serial abdominal exams
6. Surgical consult

**SURGICAL INDICATIONS:**
• Pneumoperitoneum (free air)
• Fixed dilated loop
• Clinical deterioration despite medical management`,recommendation:"NEC: NPO, NGT, IV fluids, broad-spectrum antibiotics (Amp/Gent/Flagyl). Surgical consult for pneumoperitoneum or deterioration.",confidence:"definitive",citation:[1,14,15],treatment:{firstLine:{drug:"Ampicillin + Gentamicin + Metronidazole",dose:"Amp 50 mg/kg, Gent 4 mg/kg, Metro 15 mg/kg",route:"IV",frequency:"Amp q8h, Gent q24h, Metro q12h",duration:"10-14 days if confirmed NEC",notes:"Alternative: Vancomycin + Piperacillin-tazobactam. Surgical consult for all cases."},monitoring:"Serial abdominal exams q4-6h. Serial abdominal XR. CBC, platelets, lactate."},safetyLevel:"critical"},{id:"misfits-volvulus",type:"result",module:4,title:"Malrotation with Midgut Volvulus",body:`**MALROTATION WITH MIDGUT VOLVULUS - SURGICAL EMERGENCY**

**BILIOUS VOMITING IN A NEONATE IS VOLVULUS UNTIL PROVEN OTHERWISE**

Malrotation (abnormal intestinal rotation during development) allows midgut to twist on SMA pedicle, causing ischemia.

**PRESENTATION:**
• **Bilious (green) vomiting** - hallmark
• Abdominal distension (may be minimal early)
• Abdominal pain (infant draws up legs, irritable)
• Bloody stools (late sign - mucosal necrosis)
• Shock, acidosis (late)

**CRITICAL POINT:**
Volvulus can progress from viable to necrotic bowel in HOURS. Do not delay.

**IMAGING:**
• **Upper GI series** - gold standard
  - "Corkscrew" or "bird's beak" sign
  - Duodenal obstruction
  - Abnormal DJ position
• **XR** - may show double bubble (with distal gas if incomplete), or dilated stomach
• **US** - whirlpool sign of twisted mesentery

**MANAGEMENT:**
1. NPO, NGT decompression
2. Aggressive fluid resuscitation
3. **EMERGENT surgical consult**
4. Broad-spectrum antibiotics
5. Prepare for OR

**DO NOT DELAY:**
• Upper GI should be done emergently
• If high suspicion and patient unstable, may go directly to OR`,recommendation:"BILIOUS VOMITING = VOLVULUS until proven otherwise. Emergent UGI series. Surgical consult immediately. NPO, NGT, fluids.",confidence:"definitive",citation:[1,14,16],treatment:{firstLine:{drug:"Fluid resuscitation + Antibiotics",dose:"NS 20 mL/kg boluses; Ampicillin + Gentamicin + Metronidazole",route:"IV",frequency:"Boluses PRN; Antibiotics per protocol",duration:"Until surgical repair",notes:"SURGICAL EMERGENCY. Do not delay for imaging if unstable."},monitoring:"Lactate, VBG. Abdominal exam. Urine output. Prepare for OR."},safetyLevel:"critical"},{id:"misfits-toxins",type:"info",module:4,title:"Toxins and Exposures",body:`**TOXINS AFFECTING NEONATES**

**BREAST MILK DRUG TRANSFER:**
Many medications pass into breast milk:
• **Opioids:** Sedation, respiratory depression
• **Benzodiazepines:** Sedation, poor feeding
• **Antidepressants:** Irritability or sedation
• **Methadone:** Neonatal abstinence if discontinued
• **Alcohol:** Sedation, poor feeding
• **Cocaine/amphetamines:** Irritability, tachycardia

**ENVIRONMENTAL EXPOSURES:**
• **Lead:** Rare in neonates, more common in older infants
• **Carbon monoxide:** Consider if multiple family members ill
• **Methemoglobinemia:** Well water with nitrates

**MEDICATION ERRORS:**
• Wrong medication given by caregiver
• Dosing errors (10x errors common)
• Topical medication toxicity (benzocaine, lidocaine)

**NEONATAL ABSTINENCE SYNDROME (NAS):**
• Infants of opioid-dependent mothers
• Irritability, high-pitched cry, tremors
• Poor feeding, vomiting, diarrhea
• Seizures (severe)
• Use Finnegan scoring system
• Treat with morphine or methadone if severe

**EVALUATION:**
• Detailed medication/substance history
• Toxicology screen (urine, meconium)
• Poison control consultation`,citation:[1,17],next:"misfits-fits",summary:"Consider: breast milk drugs (opioids, benzos), environmental toxins, medication errors, neonatal abstinence syndrome"},{id:"misfits-seizures",type:"result",module:4,title:"Neonatal Seizures",body:`**NEONATAL SEIZURES**

Seizures in neonates are often subtle and easily missed.

**TYPES:**
• **Subtle:** Eye deviation, lip smacking, cycling movements, apnea
• **Clonic:** Rhythmic jerking (focal or multifocal)
• **Tonic:** Sustained posturing
• **Myoclonic:** Brief jerks (often benign, but can be pathologic)

**MIMICS (Jitteriness):**
• Stimulus-sensitive
• No eye deviation or autonomic changes
• Suppressible with passive flexion
• Normal EEG

**ETIOLOGY - THINK MISFITS:**
• Hypoxic-ischemic encephalopathy (most common)
• Intracranial hemorrhage
• Infection (meningitis, HSV)
• Metabolic: hypoglycemia, hypocalcemia, hypomagnesemia, IEM
• Structural brain abnormality
• Pyridoxine deficiency (rare)

**WORKUP:**
• Glucose, calcium, magnesium, sodium
• LP (meningitis, HSV)
• EEG (confirm seizures)
• MRI brain
• Consider: ammonia, lactate, IEM workup

**TREATMENT:**
1. **Correct metabolic abnormalities first**
   - D10 for hypoglycemia
   - Calcium gluconate for hypocalcemia

2. **First-line antiepileptic:**
   [Phenobarbital](#/drug/phenobarbital) 20 mg/kg IV loading dose
   May repeat 10 mg/kg x2 (max 40 mg/kg total load)

3. **If refractory:**
   [Fosphenytoin](#/drug/fosphenytoin) 20 mg PE/kg IV
   Or [Levetiracetam](#/drug/levetiracetam) 40-60 mg/kg IV

⚠️ **Levetiracetam is NOT co-equal to phenobarbital as first-line.** The ILAE 2023 guideline keeps **phenobarbital first-line** for all neonatal seizure etiologies. NEOLEV2 (the only head-to-head RCT) found phenobarbital achieved seizure freedom in **80% vs 28% for levetiracetam** (P<.001, RR 0.35) — levetiracetam is markedly less effective for acute seizure termination, despite its better short-term tolerability. Reserve it as second- or third-line. [18] [23]`,recommendation:"Neonatal seizures: correct metabolic causes first (glucose, Ca, Mg). Phenobarbital 20 mg/kg loading dose - first-line per ILAE 2023, levetiracetam is NOT equivalent. EEG and MRI when stable.",confidence:"definitive",citation:[1,18,23],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],treatment:{firstLine:{drug:"Phenobarbital",dose:"20 mg/kg loading dose",route:"IV",frequency:"May repeat 10 mg/kg x2 if needed",duration:"Load, then 3-5 mg/kg/day maintenance",notes:"First correct metabolic causes. Max loading dose 40 mg/kg total."},alternative:{drug:"Fosphenytoin or Levetiracetam",dose:"Fosphenytoin 20 mg PE/kg OR Levetiracetam 40-60 mg/kg",route:"IV",frequency:"Loading dose",duration:"Per neurology guidance",notes:"For refractory seizures AFTER phenobarbital. Not a first-line substitute - NEOLEV2 RCT showed phenobarbital 80% vs levetiracetam 28% seizure freedom (P<.001)."},monitoring:"EEG monitoring. Glucose, Ca, Mg. Respiratory status (phenobarbital causes sedation)."},safetyLevel:"critical"},{id:"misfits-resus",type:"info",module:5,title:"Sick Neonate Resuscitation",body:`**RESUSCITATION PRIORITIES**

**AIRWAY**
• Position, suction, supplemental O2
• Intubate if: apnea, severe distress, protecting for transport
• ETT size: 3.0-3.5 for term newborn
• Use video laryngoscopy if available

**BREATHING**
• Target SpO2 >90% (accept lower if CHD suspected)
• Avoid hyperoxia in preterm infants
• PPV if needed (neonatal BVM, 20-25 cmH2O)

**CIRCULATION**
• IV access: peripheral IV, umbilical vein (UVC), IO
• Fluid boluses: 10 mL/kg NS (smaller than pediatric)
• Avoid aggressive fluid if cardiac cause suspected

**DRUGS**
• **Glucose:** D10 2 mL/kg for hypoglycemia
• **Antibiotics:** Ampicillin + Gentamicin (+/- Acyclovir)
• **PGE1:** If CHD suspected
• **Epinephrine (1 mg/10 mL = 0.1 mg/mL concentration):**
  - **IV/IO: 0.01-0.03 mg/kg** (NRP operational dose **0.02 mg/kg** = 0.2 mL/kg)
  - **ETT: 0.05-0.1 mg/kg** (NRP operational dose **0.1 mg/kg** = 1 mL/kg) — ETT is the higher dose, and is a bridge only while IV/IO access is being obtained
  - Repeat q3-5 min; flush with 3 mL NS after IV/IO doses

**TEMPERATURE**
• Neonates lose heat rapidly
• Warm room, radiant warmer, warm fluids
• Monitor temperature`,citation:[1,2,19],next:"misfits-access",summary:"Resus: 3.0-3.5 ETT, 10 mL/kg fluid boluses, D10 for glucose, Amp+Gent+/-Acyclovir, maintain warmth"},{id:"misfits-access",type:"info",module:5,title:"Vascular Access",body:`**VASCULAR ACCESS IN NEONATES**

**PERIPHERAL IV:**
• First choice if obtainable
• Hand, foot, scalp veins
• 24g typically

**UMBILICAL VENOUS CATHETER (UVC):**
• Available in first week of life
• Cut cord 1-2 cm from skin
• Identify single large thin-walled vein
• Insert 5F catheter until blood return (2-4 cm)
• Confirm position (above diaphragm on XR)
• Can give all medications and fluids

**INTRAOSSEOUS (IO):**
• If IV/UVC cannot be obtained quickly
• Proximal tibia (1-2 cm below tibial tuberosity)
• Distal femur if tibia not accessible
• Use 15mm needle for neonates
• Can give all medications and fluids

**UMBILICAL ARTERIAL CATHETER (UAC):**
• For continuous BP monitoring and blood gas sampling
• More difficult than UVC
• Two small thick-walled arteries
• Usually placed by NICU team

**CENTRAL VENOUS ACCESS:**
• For prolonged access/TPN
• PICC or traditional central line
• Usually placed in NICU/OR`,citation:[1,19],next:"misfits-abx",summary:"Access: peripheral IV, UVC (first week), IO if unable; UVC: identify single thin-walled vein, insert 2-4 cm"},{id:"misfits-abx",type:"result",module:5,title:"Empiric Antibiotics",body:`**EMPIRIC ANTIBIOTICS FOR SICK NEONATE**

**STANDARD REGIMEN:**
• [Ampicillin](#/drug/ampicillin) 50 mg/kg IV q8h
  - Covers GBS, Listeria, Enterococcus
• [Gentamicin](#/drug/gentamicin) 4 mg/kg IV q24h
  - Covers gram-negatives (E. coli, Klebsiella)
  - Synergy with Ampicillin for GBS

**ADD ACYCLOVIR IF HSV CONCERN:**
• [Acyclovir](#/drug/acyclovir) 20 mg/kg IV q8h
• HSV risk factors: maternal HSV, vesicles, seizures, CSF pleocytosis, LFT elevation

**MENINGITIS DOSING:**
• Ampicillin 75-100 mg/kg IV q6-8h (higher dose)
• Add a third-generation cephalosporin for gram-negative CNS coverage

⚠️ **CEPHALOSPORIN SELECTION IN NEONATES — two traps:**
1. **Ceftriaxone is contraindicated at ≤ 28 days** (not 7 days) if any calcium-containing IV solution is or may be running, and in hyperbilirubinemia. Do not use it as the "older neonate" workaround. [21]
2. **[Cefotaxime](#/drug/cefotaxime) was discontinued in the US (Feb 2018)** and remains on ASHP shortage — many US pharmacies do not stock it. If unavailable, substitute **ceftazidime** or **cefepime** per your NICU/ID protocol. Confirm availability before writing the order. [20,21]

**NEC/ABDOMINAL:**
Add [Metronidazole](#/drug/metronidazole) 15 mg/kg IV q12h for anaerobic coverage

**LATE-ONSET SEPSIS (>7 days):**
Consider adding [Vancomycin](#/drug/vancomycin) 15 mg/kg IV q8-12h if:
• Central line present
• Prior NICU admission
• Concern for Staph aureus

**DURATION:**
• Culture-negative, improving: 48-72h
• Bacteremia: 10-14 days
• Meningitis: 14-21 days`,recommendation:"Empiric: Ampicillin + Gentamicin (verify dose/interval by postmenstrual age). Add Acyclovir 20 mg/kg if HSV risk. Add Vancomycin for late-onset or line infection. Avoid ceftriaxone at <= 28 days.",confidence:"definitive",citation:[1,10,11,20,21],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],treatment:{firstLine:{drug:"Ampicillin + Gentamicin",dose:"Ampicillin 50 mg/kg; Gentamicin 4 mg/kg",route:"IV",frequency:"Ampicillin q8h; Gentamicin q24h",duration:"48-72h if culture-negative; 10-14d if positive",notes:"Add Acyclovir 20 mg/kg q8h if HSV concern."},alternative:{drug:"Ampicillin + Cefotaxime (if meningitis)",dose:"Ampicillin 75-100 mg/kg; Cefotaxime 50 mg/kg",route:"IV",frequency:"Ampicillin q6-8h; Cefotaxime q8h",duration:"14-21 days for meningitis",notes:"Meningitis dosing. Cefotaxime is preferred over ceftriaxone for the ENTIRE neonatal period (<= 28 days), not just the first week. NOTE: cefotaxime was discontinued in the US in Feb 2018 and is often unavailable - substitute ceftazidime or cefepime per local NICU/ID protocol."},monitoring:"Blood culture at 48h. CRP trending. Clinical response. Gentamicin levels if prolonged use."},safetyLevel:"critical",next:"misfits-admit"},{id:"misfits-admit",type:"info",module:6,title:"Admission Disposition",body:`**DISPOSITION DECISIONS**

**ALL SICK NEONATES ARE ADMITTED**

**NICU ADMISSION:**
• Prematurity
• Respiratory support beyond nasal cannula
• TPN required (NEC, surgical abdomen)
• Cardiovascular support (pressors, PGE1)
• Active resuscitation needs
• Complex congenital anomalies
• Seizures requiring monitoring

**PICU ADMISSION:**
• Older neonates (>14-28 days) with acute illness
• Respiratory failure requiring mechanical ventilation
• Shock requiring vasopressors
• Post-operative care
• Depends on institutional practice

**PEDIATRIC FLOOR (rare):**
• Stable infant needing observation
• Rule-out sepsis with low suspicion
• Jaundice requiring phototherapy only

**TRANSFER CONSIDERATIONS:**
• Need for subspecialty care (cardiac surgery, ECMO)
• Stabilize before transport
• Appropriate transport team
• See [CHD Transfer](#/tree/chd-peds) if cardiac`,citation:[1,2],next:"misfits-family",summary:"All sick neonates admitted; NICU for prematurity, respiratory/CV support, TPN, seizures; PICU for older neonates with acute illness"},{id:"misfits-family",type:"info",module:6,title:"Family Communication",body:`**COMMUNICATING WITH FAMILIES**

**KEY PRINCIPLES:**
• Parents are terrified - acknowledge this
• Explain what you're doing and why
• Use plain language, not medical jargon
• Allow parents to stay during procedures when safe
• Provide frequent updates

**WHAT TO SAY:**
"Your baby is very sick. We are doing everything we can to find out what's wrong and treat it. I'm going to be honest with you about what we know and what we don't know."

**PROCEDURES:**
• Explain before you do
• Offer for parents to step out or stay
• Brief them after completion

**DIFFICULT CONVERSATIONS:**
• If prognosis is poor, be honest but compassionate
• Include palliative care/chaplaincy early if appropriate
• Allow questions, silence is okay

**SOCIAL SUPPORT:**
• Social work involvement for all sick neonates
• Assess home situation, support system
• If NAT suspected, appropriate reporting and safety measures

**DOCUMENTATION:**
• Detailed notes of conversations
• Decision-making documented
• Time of discussions noted`,citation:[1],summary:"Acknowledge fear, use plain language, allow parents to stay, provide frequent updates, involve social work"}],b=a.length,c=["Initial Assessment","THE - Trauma/Heart/Endocrine","MIS - Metabolic/Sepsis","FITS - GI/Toxins/Seizures","Resuscitation","Disposition"],d=[{text:"Check glucose IMMEDIATELY in any sick neonate - hypoglycemia is common and treatable",nodeId:"misfits-triage"},{text:"Check femoral pulses - weak/absent suggests coarctation or ductal-dependent lesion",nodeId:"misfits-heart"},{text:"HSV can kill without vesicles - start Acyclovir empirically if any concern, do NOT wait for PCR",nodeId:"misfits-hsv"},{text:"CAH triad: hyponatremia + hyperkalemia + hypoglycemia - give Hydrocortisone 25 mg IV immediately",nodeId:"misfits-cah"},{text:"BILIOUS VOMITING = VOLVULUS until proven otherwise - emergent UGI and surgical consult",nodeId:"misfits-volvulus"},{text:"Neonatal seizures are often subtle - eye deviation, lip smacking, cycling movements, apnea",nodeId:"misfits-seizures"},{text:"Empiric antibiotics for sick neonate: Ampicillin + Gentamicin (+/- Acyclovir if HSV risk)",nodeId:"misfits-abx"},{text:"UVC is available in first week - single thin-walled vein, insert 2-4 cm until blood return",nodeId:"misfits-access"},{text:"Fluid boluses in neonates: 10 mL/kg (not 20 mL/kg as in older children)",nodeId:"misfits-resus"}],e=[{num:1,text:"Palazzi DL, et al. The Ill-Appearing Infant. Emerg Med Clin North Am. 2021;39(3):599-615."},{num:2,text:"Pantell RH, et al. AAP Clinical Practice Guideline: Evaluation and Management of Well-Appearing Febrile Infants 8-60 Days Old. Pediatrics. 2021;148(2):e2021052228."},{num:3,text:"Escobar GJ, et al. Stratification of risk of early-onset sepsis in newborns ≥34 weeks gestation. Pediatrics. 2014;133(1):30-36."},{num:4,text:"Christian CW, et al. AAP Committee on Child Abuse and Neglect. The evaluation of suspected child physical abuse. Pediatrics. 2015;135(5):e1337-e1354."},{num:5,text:"Maguire S, et al. Which clinical features distinguish inflicted from non-inflicted brain injury? Arch Dis Child. 2009;94(11):860-867."},{num:6,text:"Oster ME, et al. Lessons learned from newborn screening for critical congenital heart defects. Pediatrics. 2016;137(5):e20154573."},{num:7,text:"Speiser PW, et al. Congenital Adrenal Hyperplasia Due to Steroid 21-Hydroxylase Deficiency: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2018;103(11):4043-4088. PMID 30272171."},{num:8,text:"Adamkin DH, et al. AAP Committee on Fetus and Newborn. Postnatal glucose homeostasis in late-preterm and term infants. Pediatrics. 2011;127(3):575-579."},{num:9,text:"Saudubray JM, et al. Clinical approach to treatable inborn metabolic diseases. J Inherit Metab Dis. 2006;29(2-3):261-274."},{num:10,text:"Polin RA, et al. AAP Committee on Fetus and Newborn. Management of neonates with suspected or proven early-onset bacterial sepsis. Pediatrics. 2012;129(5):1006-1015."},{num:11,text:"Kimberlin DW, et al. Guidance on management of asymptomatic neonates born to women with active genital herpes lesions. Pediatrics. 2013;131(2):e572-e579."},{num:12,text:"James SH, et al. Neonatal herpes simplex virus infection. Infect Dis Clin North Am. 2015;29(3):391-400."},{num:13,text:"Moritz ML, et al. Water intoxication in infants and hyponatremia. J Am Soc Nephrol. 2005;16(3):715-722."},{num:14,text:"Neu J, et al. Necrotizing enterocolitis. N Engl J Med. 2011;364(3):255-264."},{num:15,text:"Adams-Chapman I, et al. Necrotizing enterocolitis in the premature infant. Semin Pediatr Surg. 2018;27(1):9-15."},{num:16,text:"Applegate KE, et al. Intestinal malrotation in children: a problem-solving approach to the upper gastrointestinal series. Radiographics. 2006;26(5):1485-1500."},{num:17,text:"Hudak ML, et al. AAP Committee on Drugs. Neonatal drug withdrawal. Pediatrics. 2012;129(2):e540-e560."},{num:18,text:"Pressler RM, Abend NS, Auvin S, et al. Treatment of seizures in the neonate: Guidelines and consensus-based recommendations - Special report from the ILAE Task Force on Neonatal Seizures. Epilepsia. 2023;64(10):2550-2570. doi:10.1111/epi.17745. PMID: 37655702."},{num:19,text:"Weiner GM, Zaichkin J, eds. Textbook of Neonatal Resuscitation (NRP). 9th ed. American Academy of Pediatrics; 2025. (Released 22 Oct 2025; required for all NRP courses since 1 Jun 2026. Aligned with 2025 AHA/AAP Neonatal Resuscitation Guidelines, Circulation/Pediatrics 2025.)"},{num:20,text:"Neofax / NeoFax-Pediatrics (IBM Micromedex) and Lexicomp Neonatal dosing monographs; Bradley JS, Nelson JD, eds. Nelson's Pediatric Antimicrobial Therapy. 31st ed. AAP; 2025. Neonatal antimicrobial dosing intervals are assigned by postmenstrual age, not postnatal age."},{num:21,text:"US FDA. Rocephin (ceftriaxone sodium) prescribing information - Contraindications 4.2/4.3: neonates <=28 days receiving calcium-containing IV solutions, and hyperbilirubinemic neonates. See also FDA Drug Safety Communication on ceftriaxone-calcium precipitation, and ASHP Drug Shortage record for cefotaxime (US discontinuation Feb 2018)."},{num:22,text:"Kimberlin DW, Whitley RJ, Wan W, et al. Oral acyclovir suppression and neurodevelopment after neonatal herpes. N Engl J Med. 2011;365(14):1284-1292. doi:10.1056/NEJMoa1003509. PMID: 21991950."},{num:23,text:"Sharpe C, Reiner GE, Davis SL, et al. Levetiracetam versus phenobarbital for neonatal seizures: a randomized controlled trial (NEOLEV2). Pediatrics. 2020;145(6):e20193182. doi:10.1542/peds.2019-3182. PMID: 32385134."}];export{b as MISFITS_PEDS_NODE_COUNT,a as MISFITS_PEDS_NODES,c as MISFITS_PEDS_MODULE_LABELS,d as MISFITS_PEDS_CRITICAL_ACTIONS,e as MISFITS_PEDS_CITATIONS};
