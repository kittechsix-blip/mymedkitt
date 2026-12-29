import"./shared-qab3xfew.js";var b=[{text:"Check labs: CBC, BMP, LDH, retic, haptoglobin",nodeId:"stec-workup"},{text:"Stool: Shiga toxin EIA (do NOT rely on culture alone)",nodeId:"stec-workup"},{text:"Monitor daily for HUS triad (MAHA, thrombocytopenia, AKI)",nodeId:"stec-monitoring"},{text:"Do NOT give antibiotics (may increase HUS risk)",nodeId:"stec-abx-controversy"},{text:"Do NOT give antimotility agents (contraindicated in bloody diarrhea)",nodeId:"stec-abx-controversy"},{text:"Early isotonic IV fluids while urine output is preserved (prevent dehydration; restrict fluids if oliguria, anuria or volume overload)",nodeId:"stec-management"},{text:"Dialysis if anuria >24h, K >6.5, severe acidosis, volume overload",nodeId:"hus-dialysis"},{text:"Consult nephrology early if HUS features developing",nodeId:"hus-evolving"},{text:"Monitor for CNS complications (seizures, AMS)",nodeId:"hus-cns"},{text:"Avoid platelet transfusion unless life-threatening bleeding",nodeId:"hus-transfusion"}],a=[{id:"stec-start",type:"info",module:1,title:"STEC/HUS Overview",body:`**Shiga toxin-producing E. coli (STEC)** is a leading cause of acute kidney injury in children. [1]

**Key epidemiology:**
- Peak incidence: children <5 years old
- Most common serotype: O157:H7 (but non-O157 increasing)
- Seasonal peak: summer months (May-September)
- 5-15% of STEC cases progress to HUS [1,2]

**HUS Triad:** [2]
1. **Microangiopathic hemolytic anemia** (MAHA)
2. **Thrombocytopenia** (<150,000/µL)
3. **Acute kidney injury** (oliguria, elevated Cr)

**Timeline:**
- Prodromal diarrhea: Day 0
- Bloody diarrhea: Days 1-3
- HUS onset: Days 5-10 (typically Day 7)

**Risk factors for HUS progression:** [1,3]
- Age <5 years
- Bloody diarrhea
- Fever
- Elevated WBC (>13,000)
- Antibiotic or antimotility use`,citation:[1,2,3],calculatorLinks:[{id:"corrected-na",label:"Corrected Na Calculator"}],next:"stec-clinical",summary:"STEC causes 5-15% HUS progression; peak age <5yr; HUS triad: MAHA + thrombocytopenia + AKI; onset days 5-10"},{id:"stec-clinical",type:"info",module:1,title:"Clinical Presentation",body:`**Prodromal phase (STEC colitis):** [1,2]
- Watery diarrhea → bloody diarrhea (60-90%)
- Severe abdominal cramping
- Nausea/vomiting
- Low-grade or no fever (distinguishes from other bacterial causes)
- Duration: 3-8 days

**HUS phase:** [2,3]
- Pallor, fatigue (anemia)
- Petechiae, bruising (thrombocytopenia)
- Decreased urine output (AKI)
- Edema, hypertension
- Irritability, lethargy

**Severe HUS features (poor prognosis):** [3]
- Anuria >24 hours
- WBC >20,000
- Hematocrit >23% at presentation (hemoconcentration from dehydration)
- Need for RBC transfusion within 4 days
- CNS involvement (seizures, altered mental status)
- Bowel necrosis/perforation

**Key point:** HUS can occur without preceding diarrhea in ~10% of cases (atypical presentation).`,citation:[1,2,3],next:"stec-exposure",summary:"Watery then bloody diarrhea; HUS: pallor, petechiae, oliguria; severe: anuria >24h, WBC >20k, CNS involvement",skippable:!0},{id:"stec-exposure",type:"info",module:1,title:"Exposure Sources",body:`**Common exposure sources:** [1,4]

**Food-borne (most common):**
- Undercooked ground beef (hamburger disease)
- Raw/unpasteurized milk and cheese
- Raw vegetables (lettuce, spinach, sprouts)
- Apple cider (unpasteurized)
- Contaminated water

**Animal contact:**
- Petting zoos
- Farm visits
- Direct cattle/livestock exposure

**Person-to-person:**
- Daycare outbreaks
- Household contacts
- Fecal-oral transmission (very low inoculum needed: 10-100 organisms)

**Incubation period:** 2-10 days (median 3-4 days) [1]

**Public health consideration:**
- STEC is reportable to public health
- Contact investigation may be needed
- Childcare exclusion until 2 negative stool cultures ≥24h apart [4]`,citation:[1,4],next:"stec-branch",summary:"Ground beef, unpasteurized dairy, raw veggies; petting zoos; person-to-person (10-100 organisms); reportable disease",skippable:!0},{id:"stec-branch",type:"question",module:1,title:"Current Presentation",body:"What is the current clinical presentation? [2,3]",citation:[2,3],options:[{label:"Bloody diarrhea, no HUS features",description:"Prodromal STEC colitis without evidence of hemolysis or AKI",next:"stec-workup"},{label:"HUS triad present",description:"MAHA + thrombocytopenia + AKI - established HUS",next:"hus-severity",urgency:"urgent"},{label:"Evolving/early HUS",description:"Some HUS features developing (day 5-10 of illness)",next:"hus-evolving",urgency:"urgent"}]},{id:"stec-workup",type:"info",module:2,title:"STEC Diagnostic Workup",body:`**Essential labs:** [1,5]

**Stool studies:**
- Stool culture on sorbitol-MacConkey agar (O157)
- **Shiga toxin EIA** (detects Stx1 and Stx2) - MOST IMPORTANT
- Stool PCR for Shiga toxin genes (if available)

**Blood work (baseline for HUS monitoring):**
- CBC with smear (look for schistocytes)
- BMP (creatinine, BUN, electrolytes)
- LDH (elevated in hemolysis)
- Reticulocyte count
- Haptoglobin (decreased in hemolysis)
- Direct Coombs (negative in MAHA)
- Urinalysis (hematuria, proteinuria)

**Key points:** [5]
- Shiga toxin EIA is most sensitive (order on ALL bloody diarrhea in children)
- Culture alone misses 50% of STEC (non-O157 strains)
- Continue monitoring labs q12-24h during high-risk window (days 5-10)

**Not recommended:** [1]
- Fecal lactoferrin, fecal calprotectin (not useful)
- Abdominal imaging (unless surgical concern)`,images:[{src:"images/peds-stec-hus/schistocytes.jpg",alt:"Peripheral blood smear showing schistocytes (fragmented red blood cells and helmet cells) in microangiopathic hemolytic anemia",caption:"Schistocytes on blood smear — hallmark of microangiopathic hemolytic anemia (MAHA) in HUS. Fragmented RBCs indicate intravascular shearing from fibrin strands. (CC0)"}],citation:[1,5],next:"stec-monitoring",summary:"Shiga toxin EIA most important test; culture alone misses 50%; baseline CBC, BMP, LDH, retic, haptoglobin for HUS monitoring"},{id:"stec-monitoring",type:"info",module:2,title:"HUS Monitoring Protocol",body:`**All confirmed/suspected STEC cases require close monitoring for HUS development.** [2,3]

**High-risk monitoring schedule (days 5-10 post-diarrhea onset):**

| Day | Labs | Clinical Check |
|-----|------|----------------|
| Daily | CBC, BMP, LDH, retic | Urine output, weight, BP |

**Early HUS warning signs:** [3]
- Hemoglobin drop >2 g/dL
- Platelet drop >50% or <150,000
- LDH rising (>2x normal)
- Creatinine rising
- Haptoglobin <10 mg/dL (or undetectable)
- Schistocytes on smear
- Oliguria (<0.5 mL/kg/hr)

**When to intensify monitoring:**
- Age <5 years
- Bloody diarrhea
- WBC >13,000
- Any lab trend toward HUS

**Outpatient vs inpatient:** [2]
- Admit if: dehydration, unable to tolerate PO, any lab abnormality, age <2 years
- Close outpatient follow-up acceptable for well-appearing older children with normal labs`,citation:[2,3],next:"stec-management",summary:"Daily CBC/BMP/LDH days 5-10; early HUS signs: Hgb drop >2, platelets <150k, LDH rising, oliguria; admit if any lab abnormality"},{id:"hus-evolving",type:"info",module:2,title:"Evolving HUS Workup",body:`**Patient with early/evolving HUS features requires aggressive workup.** [2,3]

**Confirm HUS triad:**
1. **Anemia:** Hgb <10, with schistocytes on smear, elevated LDH, low haptoglobin
2. **Thrombocytopenia:** Platelets <150,000
3. **AKI:** Creatinine elevated above baseline for age

**Additional workup:** [5]
- Coagulation studies (PT/INR, PTT, fibrinogen) - usually normal in typical HUS
- Complement studies (C3, C4, AH50, CH50) - if atypical HUS suspected
- ADAMTS13 activity - rule out TTP (usually >10% in typical HUS)
- Blood type and screen (anticipate transfusion)

**Distinguish typical vs atypical HUS:** [5]

| Feature | Typical (STEC-HUS) | Atypical (aHUS) |
|---------|-------------------|------------------|
| Diarrhea prodrome | Yes (90%) | No |
| Shiga toxin | Positive | Negative |
| Complement | Normal | Often low C3 |
| Recurrence | Rare | Common |
| Age | <5 years | Any age |

**Atypical HUS requires eculizumab - consult nephrology urgently.**`,citation:[2,3,5],next:"hus-severity"},{id:"stec-management",type:"info",module:3,title:"STEC Colitis Management",body:`**Management goals:** [1,2]
- Supportive care
- Avoid interventions that increase HUS risk
- Close monitoring for HUS development

**Fluid management:**
- Aggressive IV fluid resuscitation
- Maintain euvolemia (key to reducing HUS severity)
- Goal: UOP 1-2 mL/kg/hr
- D5NS or D5LR at 1.5x maintenance

**Diet:**
- NPO initially if severe vomiting
- Advance to clear liquids → bland diet as tolerated
- Avoid lactose during acute illness

**Antiemetics:**
- Ondansetron PRN for nausea/vomiting
- Avoid promethazine (CNS effects confuse assessment)

**Pain management:**
- Acetaminophen for cramping
- Avoid NSAIDs (renal risk, bleeding risk)
- Avoid opioids if possible (ileus risk)`,citation:[1,2],next:"stec-abx-controversy",summary:"Supportive care only; aggressive IV fluids (goal UOP 1-2 mL/kg/hr); acetaminophen for pain; avoid NSAIDs and opioids"},{id:"stec-abx-controversy",type:"info",module:3,title:"The Antibiotic Controversy",body:`**CRITICAL: Antibiotics for STEC are CONTROVERSIAL and generally NOT recommended.** [1,2,6]

**Why avoid antibiotics:** [6]
- Meta-analyses show antibiotics may INCREASE HUS risk
- Bacterial lysis releases more Shiga toxin
- Quinolones and TMP-SMX most associated with risk
- Even bactericidal antibiotics at sub-MIC can induce toxin

**2017 IDSA infectious diarrhea guideline (Shane AL, et al. Clin Infect Dis. 2017;65(12):e45-e80), recommendation 35:**
- **Do NOT routinely give antibiotics for suspected STEC**
- Hold antibiotics until stool Shiga toxin results known
- If already started antibiotics, consider stopping if STEC confirmed

**When antibiotics MAY be considered:** [2,6]
- Septic-appearing child
- Immunocompromised patient
- Confirmed non-STEC bacterial pathogen

**Antimotility agents (loperamide, diphenoxylate):** [1]
- **CONTRAINDICATED** in bloody diarrhea
- Associated with increased HUS risk and prolonged illness
- Toxic megacolon risk

**Bottom line:** Supportive care only. No antibiotics, no antimotility agents.`,citation:[1,2,6],next:"stec-disposition-pre",summary:"Do NOT give antibiotics (may increase HUS risk); do NOT give antimotility agents (contraindicated in bloody diarrhea)",safetyLevel:"critical"},{id:"stec-disposition-pre",type:"question",module:3,title:"STEC Disposition",body:"Based on clinical assessment, determine disposition for STEC colitis without current HUS features: [2]",citation:[2],options:[{label:"Admit for monitoring",description:"High-risk features, unable to tolerate PO, lab abnormalities",next:"stec-admit"},{label:"Discharge with close follow-up",description:"Well-appearing, tolerating PO, normal labs, reliable family",next:"stec-discharge"}]},{id:"stec-admit",type:"info",module:3,title:"Admission for STEC Monitoring",body:`**Admit for:**
- IV fluids and close monitoring
- Daily CBC, BMP, LDH, reticulocyte count
- Strict I/O with urine output tracking
- Serial weights

**Nursing instructions:**
- Contact precautions
- Notify MD immediately if: UOP <0.5 mL/kg/hr, new pallor, new petechiae/bruising, altered mental status, seizure

**Anticipated length of stay:**
- Minimum 5-7 days (through HUS risk window)
- Longer if HUS develops

**Consults to consider:**
- Pediatric nephrology (early if any renal concerns)
- Pediatric GI (if severe colitis)
- Infectious disease (for atypical cases)`,citation:[2,3],next:"hus-severity"},{id:"stec-discharge",type:"result",module:3,title:"Discharge with Follow-up",body:`**Discharge criteria:** [2]
- Tolerating adequate oral fluids
- Normal or stable hemoglobin
- Normal platelets
- Normal creatinine
- Normal urine output
- Reliable family with transportation

**Discharge instructions:**
- Return precautions: decreased urination, blood in urine, increased pallor, confusion, seizure, worsening abdominal pain
- Strict hand hygiene
- No school/daycare until cleared by health department

**Follow-up schedule:**
- Labs (CBC, BMP) in 24-48 hours
- Daily phone check-in with clinic
- Return immediately if any concerning symptoms
- Monitor through Day 10-14 post-diarrhea onset

**Public health:**
- Report confirmed STEC to local health department
- Provide exposure counseling`,recommendation:"Discharge with strict return precautions and daily lab monitoring through HUS risk window (Day 10-14).",confidence:"consider",citation:[2]},{id:"hus-severity",type:"info",module:4,title:"HUS Severity Assessment",body:`**Assess HUS severity to guide management intensity.** [3,7]

**Mild HUS:**
- Platelets 100,000-150,000
- Creatinine <2x upper normal for age
- Preserved urine output (>0.5 mL/kg/hr)
- No hypertension
- No CNS symptoms

**Moderate HUS:**
- Platelets 50,000-100,000
- Creatinine 2-4x upper normal
- Oliguria but responsive to fluids
- Mild hypertension
- No CNS symptoms

**Severe HUS:**
- Platelets <50,000
- Anuria or need for dialysis
- Severe hypertension requiring multiple agents
- CNS involvement (seizures, encephalopathy)
- Pancreatitis
- Cardiac involvement

**Poor prognostic indicators:** [3]
- WBC >20,000 at presentation
- Anuria >24 hours
- Need for dialysis in first 48 hours
- CNS involvement
- Age <2 years`,citation:[3,7],next:"hus-fluids",summary:"Mild: plt >100k, Cr <2x normal; severe: plt <50k, anuria, HTN, CNS involvement; WBC >20k and anuria predict poor outcome"},{id:"hus-fluids",type:"info",module:4,title:"HUS Fluid Management",body:`**Fluid management is critical in HUS.** [2,7]

**Early/oliguric phase:**
- Aggressive volume expansion may improve outcomes if given early (pre-anuric phase)
- Goal: maintain euvolemia, support renal perfusion
- 20 mL/kg NS boluses as needed for dehydration
- Once euvolemic: maintenance + insensible losses

**Anuric phase:**
- Strict fluid restriction (insensible losses only: 300-400 mL/m²/day)
- Daily weights critical
- Avoid fluid overload (pulmonary edema, hypertension)

**Key principle:** [7]
- **Early aggressive fluids BEFORE anuria may prevent dialysis**
- Once anuric, minimize fluids to prevent volume overload

**Electrolyte management:**
- Hyperkalemia common → cardiac monitor, ECG, insulin-glucose PRN; dialysis if refractory. **Avoid sodium polystyrene sulfonate (Kayexalate):** label restricts it to patients with normal bowel function; colitis, hypovolemia and renal failure are risk factors for intestinal necrosis, and onset is too slow for emergency use
- Hyponatremia → usually dilutional, restrict fluids
- Hypocalcemia → correct if symptomatic
- Acidosis → usually corrected with dialysis if severe`,citation:[2,7],next:"hus-transfusion",summary:"Early aggressive fluids before anuria may prevent dialysis; once anuric restrict to insensible losses only; manage hyperK"},{id:"hus-transfusion",type:"info",module:4,title:"Transfusion Guidelines",body:`**RBC transfusion:** [2,7]
- Transfuse for symptomatic anemia or Hgb <7 g/dL
- Use irradiated, leukoreduced PRBCs
- Transfuse slowly (2-4 hours) to avoid volume overload
- Target Hgb 8-9 g/dL (avoid overtransfusion)

**Platelet transfusion:** [7]
- **Generally AVOID in typical HUS**
- Platelets may worsen microvascular thrombosis
- Consider ONLY if:
  - Active life-threatening bleeding
  - Planned invasive procedure with platelets <50,000
  - CNS hemorrhage

**FFP:**
- Not indicated in typical STEC-HUS
- May be harmful (provides more substrate for microangiopathy)
- Reserved for atypical HUS or TTP

**Special considerations:**
- Avoid platelet transfusion unless critical
- Document discussion with hematology if platelets given
- CMV-negative blood products if possible`,citation:[2,7],next:"hus-htn",summary:"RBC transfuse for Hgb <7; generally AVOID platelet transfusion (worsens thrombosis); FFP not indicated in typical HUS",safetyLevel:"warning"},{id:"hus-htn",type:"info",module:4,title:"Hypertension Management",body:`**Hypertension is common in HUS and requires treatment.** [3,7]

**Causes:**
- Volume overload
- Renal failure with RAAS activation
- Microangiopathic damage to renal vasculature

**Treatment approach:**

**First-line (volume-dependent):**
- Fluid restriction
- Dialysis/ultrafiltration if fluid overloaded

**Antihypertensive agents:** [7]

| Agent | Dose | Notes |
|-------|------|-------|
| Amlodipine | 0.1-0.5 mg/kg/day PO | First-line oral |
| Isradipine | 0.05-0.1 mg/kg/dose q6-8h | Short-acting, good for titration |
| Nicardipine | 0.5-3 mcg/kg/min IV | Hypertensive emergency |
| Labetalol | 0.2-1 mg/kg/dose IV | Alternative for emergency |
| Hydralazine | 0.1-0.2 mg/kg IV q4-6h | Adjunct |

**Avoid:**
- ACE inhibitors/ARBs acutely (hyperkalemia risk in AKI)

**Goals:**
- Reduce BP to <95th percentile for age/height
- Avoid rapid drops (risk of stroke in setting of thrombotic microangiopathy)`,citation:[3,7],next:"hus-dialysis",summary:"Amlodipine first-line oral; nicardipine IV for emergency; avoid ACEi/ARBs acutely (hyperK risk in AKI)"},{id:"hus-dialysis",type:"info",module:4,title:"Dialysis Indications",body:`**~50-70% of children with STEC-HUS require dialysis.** [3,7]

**Dialysis indications:** [7]
- Anuria >24 hours
- Severe hyperkalemia (K >6.5 or ECG changes)
- Severe acidosis (pH <7.1, HCO3 <10)
- Volume overload with pulmonary edema
- Uremic encephalopathy
- Severe hypertension refractory to medications
- BUN >80-100 mg/dL

**Modality:** [7]
- **Peritoneal dialysis** often preferred in young children
  - Gentler hemodynamics
  - No anticoagulation needed
  - Can do at bedside
- **Hemodialysis** for severe hyperkalemia, rapid correction needed
- **CRRT** if hemodynamically unstable

**Duration:**
- Typically 1-2 weeks
- Most children recover renal function
- ~25% of survivors have long-term renal sequelae (reduced GFR, hypertension or proteinuria); permanent ESRD requiring long-term dialysis is uncommon (~3-5%)

**Avoid heparin anticoagulation if possible** (bleeding risk with low platelets)`,citation:[3,7],next:"hus-cns",summary:"50-70% need dialysis; indications: anuria >24h, K >6.5, pH <7.1, volume overload, uremic encephalopathy; PD often preferred"},{id:"hus-cns",type:"info",module:4,title:"CNS Complications",body:`**CNS involvement occurs in 20-30% of HUS and is the major cause of mortality.** [3,8]

**CNS manifestations:**
- Irritability, lethargy
- Seizures (most common)
- Altered mental status, coma
- Stroke (ischemic or hemorrhagic)
- Cortical blindness
- Hemiparesis

**Pathophysiology:**
- Microangiopathic thrombosis in cerebral vessels
- Direct Shiga toxin neurotoxicity
- Hypertensive encephalopathy
- Uremic encephalopathy

**Management:** [8]
- Urgent neuroimaging (MRI preferred, CT if unstable)
- Seizure management: lorazepam → levetiracetam (renally adjust)
- Control hypertension aggressively
- Correct metabolic derangements
- ICU admission
- Consider eculizumab for severe neurologic HUS (off-label but emerging evidence)

**Prognosis:**
- CNS involvement increases mortality to 3-5%
- Most survivors recover, but some have long-term neurologic sequelae`,citation:[3,8],next:"hus-eculizumab",summary:"CNS involvement in 20-30% and is major mortality cause; seizures most common; urgent neuroimaging and aggressive BP control",safetyLevel:"critical"},{id:"hus-eculizumab",type:"info",module:4,title:"Eculizumab in HUS",body:`**Eculizumab is FDA-approved for atypical HUS, NOT typical STEC-HUS.** [5,8]

**What is eculizumab:**
- Monoclonal antibody against complement C5
- Blocks terminal complement activation
- Highly effective in atypical HUS (complement-mediated)

**Use in STEC-HUS:** [8]
- NOT standard of care
- Shiga toxin activates complement, providing theoretical rationale
- One placebo-controlled RCT (ECULISHU, 100 children) showed no benefit in the acute phase; renal sequelae at 1 year were possibly fewer (secondary outcome). Earlier reports of benefit were uncontrolled case series
- Consider in:
  - Severe CNS involvement
  - Rapidly progressive multiorgan failure
  - Atypical features or uncertain diagnosis

**Before eculizumab:** [5]
- Meningococcal vaccination required (or prophylactic antibiotics)
- Complement studies (C3, C4, AH50) sent first
- ADAMTS13 to rule out TTP

**Dosing:**
- Weight-based per manufacturer guidelines
- Requires close coordination with hematology/nephrology

**Bottom line:** Discuss with nephrology for severe HUS; not routine for typical STEC-HUS.`,citation:[5,8],next:"hus-complications"},{id:"hus-complications",type:"info",module:4,title:"Other HUS Complications",body:`**Monitor for and treat additional complications:** [3,7]

**Cardiac:**
- Myocardial dysfunction (Shiga toxin effect)
- Pericardial effusion
- Arrhythmias (electrolyte-related)
- Consider echo if hemodynamically unstable

**GI:**
- Colonic necrosis/perforation (surgical emergency)
- Intussusception
- Rectal prolapse
- Pancreatitis (check lipase)
- Hepatitis

**Hematologic:**
- Severe bleeding (rare)
- DIC (usually not true DIC in HUS)

**Endocrine:**
- New-onset diabetes (pancreatic islet damage) - may be transient or permanent
- Monitor glucose closely

**Surgical consultation:**
- Worsening abdominal pain
- Peritoneal signs
- Free air on imaging
- Colonic perforation mortality is high`,citation:[3,7],next:"hus-prognosis"},{id:"hus-dispo",type:"question",module:5,title:"HUS Disposition",body:"Determine appropriate level of care for HUS patient: [3,7]",citation:[3,7],options:[{label:"PICU admission",description:"Severe HUS, dialysis required, CNS involvement, unstable",next:"hus-icu",urgency:"critical"},{label:"Floor with nephrology",description:"Mild-moderate HUS, stable, close monitoring",next:"hus-floor"}]},{id:"hus-icu",type:"result",module:5,title:"PICU Admission",body:`**PICU admission criteria:** [3,7]
- Dialysis required or anticipated
- Severe hypertension requiring IV antihypertensives
- CNS involvement (seizures, altered mental status)
- Respiratory distress/pulmonary edema
- Hemodynamic instability
- Need for frequent blood products
- Severe anemia (Hgb <6)
- Surgical complications (bowel necrosis)

**PICU management:**
- Continuous cardiac monitoring
- Arterial line for BP monitoring if labile
- Central access for dialysis if needed
- Strict I/O and daily weights
- Nephrology co-management
- Serial labs q6-12h initially

**Expected course:**
- Peak illness: Days 7-14
- Platelet recovery: first sign of improvement
- Renal recovery: may lag weeks-months
- Average PICU stay: 1-2 weeks`,recommendation:"Admit to PICU with nephrology and hematology consultation. Monitor for multiorgan complications.",confidence:"definitive",citation:[3,7]},{id:"hus-floor",type:"result",module:5,title:"Floor Admission",body:`**Floor admission criteria:** [2,7]
- Stable vital signs
- No dialysis indication (yet)
- Manageable hypertension with oral agents
- No CNS symptoms
- Maintaining some urine output

**Floor management:**
- Strict I/O with q1h urine output
- Daily weights
- Cardiac monitor
- Labs q12-24h (CBC, BMP, LDH, retic)
- Nephrology consultation

**Escalation criteria (call rapid/transfer to PICU):**
- Anuria >12 hours
- K >6.0
- Severe hypertension (>99th percentile)
- New neurologic symptoms
- Respiratory distress
- Hemodynamic instability

**Family counseling:**
- Most children recover completely
- 70-85% full renal recovery
- Long-term follow-up with nephrology required
- Monitor for proteinuria, hypertension for years`,recommendation:"Admit to floor with nephrology consultation and strict monitoring. Low threshold for PICU escalation.",confidence:"consider",citation:[2,7]},{id:"hus-prognosis",type:"info",module:5,title:"HUS Prognosis & Follow-up",body:`**Outcomes of STEC-HUS:** [3,7,8]

**Short-term:**
- Mortality: 1-3% (higher with CNS involvement)
- Dialysis required: 50-70%
- RBC transfusion required: 80%+

**Long-term renal outcomes:**
- Complete recovery: 70-85%
- CKD: 10-25%
- ESRD: 3-5%
- Hypertension: 10-20%
- Proteinuria: 15-30%

**Risk factors for poor renal outcome:**
- Anuria >2 weeks
- Dialysis >4 weeks
- Age <2 years
- Severe CNS disease

**Long-term follow-up required:** [7]
- Nephrology follow-up at 1 month, 3 months, 6 months, annually
- Monitor: BP, urinalysis, creatinine, urine protein
- Consider renal biopsy if persistent abnormalities

**Recurrence:**
- Typical STEC-HUS: very low recurrence (<1%)
- Atypical HUS: high recurrence (50%+)`,citation:[3,7,8],next:"hus-dispo"}],c=a.length,d=["Recognition","Workup","STEC Management","HUS Treatment","Disposition"],e=[{num:1,text:"Freedman SB, et al. Shiga toxin-producing Escherichia coli infection, antibiotics, and risk of developing hemolytic uremic syndrome: a meta-analysis. Clin Infect Dis. 2016;62(10):1251-1258."},{num:2,text:"Mody RK, et al. Infections in pediatric postdiarrheal hemolytic uremic syndrome: factors associated with identifying shiga toxin-producing Escherichia coli. Arch Pediatr Adolesc Med. 2012;166(10):902-909."},{num:3,text:"Tarr PI, et al. Shiga-toxin-producing Escherichia coli and haemolytic uraemic syndrome. Lancet. 2005;365(9464):1073-1086."},{num:4,text:"Centers for Disease Control and Prevention. Shiga toxin-producing E. coli (STEC). CDC.gov. Updated 2024."},{num:5,text:"Fakhouri F, et al. Haemolytic uraemic syndrome. Lancet. 2017;390(10095):681-696."},{num:6,text:"Wong CS, et al. The risk of the hemolytic-uremic syndrome after antibiotic treatment of Escherichia coli O157:H7 infections. N Engl J Med. 2000;342(26):1930-1936."},{num:7,text:"Spinale JM, et al. Update on Streptococcus pneumoniae-associated hemolytic uremic syndrome. Curr Opin Pediatr. 2013;25(2):203-208."},{num:8,text:"Keir LS, et al. Shigatoxin-associated hemolytic uremic syndrome: current molecular mechanisms and future therapies. Drug Des Devel Ther. 2012;6:195-208."}];export{c as PEDS_STEC_HUS_NODE_COUNT,a as PEDS_STEC_HUS_NODES,d as PEDS_STEC_HUS_MODULE_LABELS,b as PEDS_STEC_HUS_CRITICAL_ACTIONS,e as PEDS_STEC_HUS_CITATIONS};
