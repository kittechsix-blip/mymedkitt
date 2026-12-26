import"./shared-qab3xfew.js";var a=[{id:"mal-start",type:"question",module:1,title:"Malaria — Initial Assessment",body:`[Malaria Steps Summary](#/info/mal-steps)

**Malaria** is a life-threatening parasitic infection transmitted by *Anopheles* mosquitoes. Endemic in tropical and subtropical regions. **Any fever in a traveler returning from an endemic area is malaria until proven otherwise.** [1][2]

**Key Principle:** Species identification drives all treatment decisions. *P. falciparum* can kill within 24-48 hours if untreated. [3][4]

**Critical early actions:**
• STAT thick and thin blood smears for species ID and parasitemia %
• Have CDC Malaria Hotline number ready (770-488-7788)
• Admit all *P. falciparum* cases — even if initially uncomplicated

Has the patient traveled to a malaria-endemic region within the past year?`,citation:[1,2,3,4],calculatorLinks:[{id:"malaria-severity",label:"Severity Score"},{id:"parasitemia-calc",label:"Parasitemia %"}],options:[{label:"Yes — Recent Travel to Endemic Area",description:"Africa, Asia, Central/South America, Pacific Islands within past 12 months",next:"mal-symptom-onset"},{label:"No — No Recent Travel",description:"Consider alternative diagnoses",next:"mal-no-travel"}],summary:"Travel to endemic area + fever = malaria until proven otherwise — thick/thin smear STAT",safetyLevel:"critical"},{id:"mal-symptom-onset",type:"info",module:1,title:"Symptom Timing & Presentation",body:`**Classic presentation:** [1][2]
• **Fever** (paroxysmal or continuous) — most common symptom
• **Rigors, chills, sweats** — may occur in cycles
• **Headache, myalgias, malaise** — nonspecific
• **Nausea, vomiting, diarrhea** — common

**Incubation period:** [4]
• *P. falciparum:* 7-14 days (most within 30 days)
• *P. vivax/ovale:* 12-18 days (can be >6 months due to dormant liver stages)
• *P. malariae:* 18-40 days
• *P. knowlesi:* 9-12 days

**Red flags for severe disease:** [5]
• Altered mentation, seizures
• Respiratory distress, hypoxemia
• Hypotension, shock
• Jaundice, dark urine (hemolysis)
• Severe anemia
• Acute kidney injury, oliguria

[Species Comparison Table](#/info/mal-species-table)`,citation:[1,2,4,5],next:"mal-diagnostics",summary:"Symptoms typically 7-30 days after travel — P. vivax/ovale may present months to years later"},{id:"mal-no-travel",type:"result",module:1,title:"Low Probability of Malaria",body:`**Without recent travel to endemic areas, malaria is extremely unlikely** (rare exceptions: airport malaria, congenital transmission, blood transfusion). [4]

**Consider alternative diagnoses:**
• Dengue, Zika, chikungunya
• Typhoid fever
• Rickettsial infections
• Leptospirosis
• Viral hemorrhagic fevers
• Influenza, COVID-19
• Bacterial sepsis

**If high clinical suspicion persists despite negative travel history:**
• Reconfirm travel history (family member travel? exposure to travelers?)
• Obtain thick and thin smears to definitively exclude
• Consider infectious disease consultation`,recommendation:"Malaria is unlikely without endemic area exposure. Pursue alternative febrile illness workup. If suspicion persists, obtain blood smears and consult infectious disease.",confidence:"recommended",citation:[4],summary:"No travel history: consider airport malaria, transfusion-transmitted, or congenital malaria",skippable:!0},{id:"mal-diagnostics",type:"info",module:2,title:"Diagnostic Testing — Blood Smears & RDT",body:`**STAT thick and thin blood smears** — gold standard for diagnosis. [1][2][4]

**Thick smear:**
• Concentrates parasites — **higher sensitivity** for detection
• Used to confirm presence of infection
• Estimates parasitemia density

**Thin smear:**
• Allows **species identification** and accurate parasitemia count
• Essential for treatment decisions

**Parasitemia calculation:** [5]
• % infected RBCs = (infected RBCs / total RBCs counted) × 100
• [Parasitemia Calculator](#/calculator/parasitemia-calc)
• **≥5% = severe malaria (CDC)** — IV artesunate even without other severity criteria; ICU admission [4]

**Rapid Diagnostic Test (RDT):** [4]
• Detects *Plasmodium* antigens (HRP-2, pLDH)
• Sensitivity 95% for *P. falciparum*, lower for other species
• **Cannot replace blood smears** — does not provide species ID or parasitemia %
• Useful for rapid triage when smear results delayed

**Repeat smears q12-24h if initial negative but high suspicion** — parasitemia may be intermittent. [4]

**Adjunct labs:**
• CBC (anemia, thrombocytopenia)
• BMP (renal function, electrolytes)
• LFTs (hyperbilirubinemia common)
• Glucose (hypoglycemia risk)
• Lactate, ABG if severe disease`,images:[{src:"images/malaria/pf-blood-smear.jpg",alt:"Giemsa-stained thin blood smear showing P. falciparum ring-form trophozoites and banana-shaped gametocyte",caption:"P. falciparum thin smear — ring forms (multiple per RBC, double chromatin dots) and crescent-shaped gametocyte. (CC BY-SA 3.0)"}],citation:[1,2,4,5],calculatorLinks:[{id:"parasitemia-calc",label:"Parasitemia %"}],next:"mal-species",summary:"Thick smear (sensitive) and thin smear (speciation) — RDT as adjunct, not replacement"},{id:"mal-species",type:"question",module:2,title:"Species Identification",body:`**Species identification is CRITICAL** — determines treatment regimen, resistance patterns, and disposition. [1][3][4]

[Species Comparison Table](#/info/mal-species-table)

**Five species infect humans:**
• ***P. falciparum*** — most lethal, can progress to severe malaria in 24-48h, chloroquine-resistant in most regions
• ***P. vivax*** — dormant liver stages (hypnozoites) require primaquine for radical cure, chloroquine-resistant in some regions
• ***P. ovale*** — similar to vivax (dormant liver stages), rare, mostly West Africa
• ***P. malariae*** — chronic low-grade parasitemia, can cause nephrotic syndrome
• ***P. knowlesi*** — rapidly multiplies (24h cycle), can cause severe disease, Southeast Asia only

**Mixed infections** occur in 5-10% of cases — treat for most dangerous species. [4]

What species was identified on thin smear?`,citation:[1,3,4],options:[{label:"P. falciparum (or mixed including falciparum)",description:"Most dangerous species — can rapidly progress to severe malaria",next:"mal-severity",urgency:"urgent"},{label:"P. vivax or P. ovale",description:"Require primaquine for radical cure (G6PD testing mandatory)",next:"mal-severity"},{label:"P. malariae or P. knowlesi",description:"P. malariae: chronic infection. P. knowlesi: can be severe.",next:"mal-severity"},{label:"Pending — Species Not Yet Identified",description:"RDT positive or high clinical suspicion, smear pending",next:"mal-pending-species"}],summary:"Species identification determines treatment: P. falciparum is most lethal, requires different therapy",safetyLevel:"warning"},{id:"mal-pending-species",type:"info",module:2,title:"Management While Awaiting Species ID",body:`**If RDT positive or high clinical suspicion but species ID pending:** [4][6]

**Do NOT delay treatment** — initiate empiric therapy based on:  
1. Geographic region of travel (resistance patterns)  
2. Clinical severity  
3. Most likely species

**Empiric approach:**
• **Severe malaria** (any species) → IV artesunate immediately [5][6]
• **Uncomplicated, travel to Africa or Papua New Guinea** → assume *P. falciparum* → artemether-lumefantrine (Coartem) or atovaquone-proguanil (Malarone) [6][7]
• **Uncomplicated, travel to Central/South America or Asia** → consider vivax/ovale → hold primaquine until G6PD results and species confirmed [4]

**Reassess when species ID available** — adjust therapy as needed.

**Call CDC Malaria Hotline for guidance:** 770-488-7788 (M-F 9am-5pm ET) or 770-488-7100 (after hours). [6]`,citation:[4,5,6,7],next:"mal-severity",summary:"If species unknown, treat as P. falciparum (most dangerous) until speciation available",safetyLevel:"critical"},{id:"mal-severity",type:"question",module:3,title:"Severity Classification",body:`**CDC severe malaria threshold:** Parasitemia **≥5%** defines severe malaria and warrants **IV artesunate**, even without other severity criteria and regardless of species. WHO uses a higher hyperparasitemia cutoff; use the CDC threshold for US care. [4]

Clinical or laboratory severity findings can also define severe malaria at lower parasitemia: [4][5]

[Severe Malaria Criteria (CDC Parasitemia Threshold)](#/info/mal-severe-criteria)

**Clinical criteria:**
• Impaired consciousness (GCS <11)
• Prostration (inability to sit/stand without assistance)
• Seizures (CDC lists seizures with no minimum count; WHO: more than two convulsions within 24 h)
• Respiratory distress (acidotic breathing)
• Circulatory collapse, shock (SBP <70 mmHg in children, <80 in adults)
• Acute pulmonary edema (radiographic)
• Abnormal bleeding
• Jaundice (bilirubin >3 mg/dL + parasitemia >100,000/mcL)

**Laboratory criteria:**
• **Parasitemia ≥5% (CDC)** — sufficient alone for IV artesunate [4]
• Severe anemia (Hgb <5 g/dL in children, <7 in adults)
• Hypoglycemia (glucose <40 mg/dL)
• Metabolic acidosis (pH <7.25 or HCO₃ <15 mEq/L)
• Renal impairment (creatinine >3 mg/dL)
• Hyperlactatemia (lactate >5 mmol/L)
• Hemoglobinuria (macroscopic black/dark urine)

[Malaria Severity Calculator](#/calculator/malaria-severity)

Does the patient meet criteria for **severe malaria**?`,citation:[4,5],calculatorLinks:[{id:"malaria-severity",label:"Severity Score"},{id:"parasitemia-calc",label:"Parasitemia %"}],options:[{label:"Yes — Severe Malaria",description:"Parasitemia ≥5% (CDC), or any other severe criterion",next:"mal-severe-treatment",urgency:"critical"},{label:"No — Uncomplicated Malaria",description:"Parasitemia confirmed, no severe criteria",next:"mal-uncomplicated"}],summary:"Severe malaria criteria: AMS, seizures, severe anemia, parasitemia ≥5%, acidosis, renal/hepatic failure",safetyLevel:"critical"},{id:"mal-severe-treatment",type:"info",module:3,title:"Severe Malaria — IV Artesunate",body:`**Severe malaria: start IV artesunate promptly.** Parasitemia ≥5% alone qualifies under CDC guidance, regardless of species or other severity findings. [4]

**Emergency acquisition:**
FDA-approved and commercially available. Hospital pharmacy should urgently contact its distributor or Amivas (855-526-4827, 24/7); obtain stock from a nearby hospital or arrange transfer if faster. CDC provides clinical consultation, not drug supply. [4]

**Initial regimen:**
• **2.4 mg/kg IV using actual body weight at 0, 12, and 24 hours**, for adults and children of all weights, including pregnancy.
• Known allergy to IV artemisinins is a contraindication; obtain urgent specialist advice.
• [Artesunate Dosing Calculator](#/calculator/artesunate-dosing) [4]

**After the third dose:**
After dose 3, obtain a thin smear at least 4 hours later. Continue 2.4 mg/kg IV every 24 hours if parasitemia >1% OR oral medication is not tolerated, for a maximum of 7 total days of IV therapy. Reassess parasitemia daily. [4]

**Full oral follow-on course:**
Once parasitemia is ≤1% AND oral medication is tolerated, start a full oral regimen 8-24 hours after the last IV dose, even after 7 days of IV therapy. For P. falciparum, [artemether-lumefantrine follow-on regimen](#/drug/artemether-lumefantrine/follow-on) requires 5 days (10 doses) under CDC August 2026 guidance; atovaquone-proguanil is an alternative 3-day regimen. [4][19]

**If IV artesunate is delayed:**
While obtaining IV artesunate, give interim oral artemether-lumefantrine (preferred); alternatives include atovaquone-proguanil or quinine, with mefloquine reserved for no other options. Consider an antiemetic or nasogastric administration when appropriate. Stop the interim drug and begin IV artesunate immediately when available.

Do not use doxycycline, tetracycline, or clindamycin alone for severe malaria or as interim treatment: parasite clearance is too slow. Their role as a partner with quinine in a complete follow-on regimen is different. [4]

**Avoid exchange transfusion:**
Do not use exchange transfusion as an adjunct. It has no demonstrated benefit, and IV artesunate rapidly reduces parasite burden. [4]

**Monitoring:**
• ICU care; infectious disease consultation.
• Glucose q4-6h; monitor renal function, acidosis, anemia, shock and respiratory status.
• Blood smears at least daily while hospitalized until no asexual parasites are detected.
• CBC weekly for 4 weeks from treatment initiation; if abnormal, check reticulocytes, haptoglobin, LDH, bilirubin and a repeat smear for delayed hemolysis. [4]

**CDC consultation:** 770-488-7788 (weekdays 9am-5pm ET), 770-488-7100 (after hours/weekends). [6]`,citation:[4,6,19],calculatorLinks:[{id:"artesunate-dosing",label:"Artesunate Dosing"}],treatment:{firstLine:{drug:"IV Artesunate",dose:"2.4 mg/kg",route:"IV",frequency:"at 0, 12, 24h, then daily",duration:"Maximum 7 total IV days; then a full oral regimen",notes:"FDA-approved and commercially available. Hospital pharmacy should urgently contact its distributor or Amivas (855-526-4827, 24/7); obtain stock from a nearby hospital or arrange transfer if faster. CDC provides clinical consultation, not drug supply. After dose 3, obtain a thin smear at least 4 hours later. Continue 2.4 mg/kg IV every 24 hours if parasitemia >1% OR oral medication is not tolerated, for a maximum of 7 total days of IV therapy. Reassess parasitemia daily."},alternative:{drug:"Oral artemether-lumefantrine (interim bridge)",dose:"Weight-based ACT dosing",route:"PO",frequency:"Use CDC species/weight regimen; stop when IV artesunate arrives",duration:"until IV artesunate arrives",notes:"Do not use doxycycline, tetracycline, or clindamycin alone for severe malaria or as interim treatment: parasite clearance is too slow. Their role as a partner with quinine in a complete follow-on regimen is different."},monitoring:"ICU monitoring. Glucose q4-6h. Repeat blood smears q12-24h. Monitor for delayed hemolysis (CBC weekly for 4 weeks from treatment initiation)."},next:"mal-complications",summary:"IV artesunate: commercial emergency procurement, daily reassessment after dose 3, maximum 7 total IV days",safetyLevel:"critical"},{id:"mal-complications",type:"info",module:3,title:"Severe Malaria — Complication Management",body:`**Cerebral malaria** (impaired consciousness, seizures): [5]
• Supportive care — maintain airway, prevent aspiration
• Treat seizures: benzodiazepines first-line
• Avoid steroids (HARM, not help — increases mortality) [5]
• Neurologic sequelae occur in ~10% (cognitive deficits, motor dysfunction)

**Hypoglycemia** (glucose <40 mg/dL): [5]
• Common in severe malaria and pregnancy
• Monitor glucose q4-6h
• Dextrose boluses PRN, consider D10 infusion
• Risk highest with quinine/quinidine (stimulates insulin release)

**Acute kidney injury:** [5]
• Fluid resuscitation — avoid overload (ARDS risk)
• Dialysis if severe (volume overload, uremia, refractory hyperkalemia)
• Reversible in most cases

**Severe anemia (Hgb <7 g/dL):** [5]
• Transfuse screened blood or packed cells when Hgb falls below 7 g/dL (Hct <20%) in adults; avoid circulatory overload
• Monitor for delayed hemolysis post-artesunate

**ARDS / pulmonary edema:** [5]
• Restrictive fluid strategy
• Mechanical ventilation if needed
• Mortality high once ARDS develops (~50%)

**Acidosis:** [5]
• Correct underlying cause (fluid resuscitation, source control)
• Bicarbonate generally NOT recommended unless pH <7.1

**Shock / circulatory collapse:** [5]
• Fluid resuscitation (crystalloid)
• Vasopressors if fluid-refractory
• High mortality — aggressive ICU management`,citation:[5],next:"mal-disposition",summary:"Cerebral malaria, ARDS, DIC, splenic rupture, severe anemia — ICU monitoring for all severe cases",safetyLevel:"critical"},{id:"mal-uncomplicated",type:"question",module:4,title:"Uncomplicated Malaria — Treatment by Species",body:`**Uncomplicated malaria** = parasitemia without severe malaria criteria. [1][4]

**Treatment principles:** [6][7]
• **Artemisinin-based combination therapy (ACT)** is first-line for *P. falciparum* [6][7]
• **NEVER use artemisinin monotherapy** — promotes resistance [6]
• **Chloroquine-resistant *P. falciparum*** is widespread (Africa, Southeast Asia, South America) — ACT required [4][6]
• ***P. vivax/ovale* require primaquine** for radical cure (eradicate dormant liver stages) [9]
• **G6PD testing MANDATORY** before primaquine [9]

[Drug Resistance by Region](#/info/mal-resistance)

Select treatment based on species:`,citation:[1,4,6,7,9],options:[{label:"P. falciparum — Chloroquine-Resistant Region",description:"Africa, Southeast Asia, South America, Oceania (most regions)",next:"mal-uncomplicated-falciparum"},{label:"P. falciparum — Chloroquine-Sensitive Region",description:"Central America (rare), parts of Middle East",next:"mal-chloroquine-sensitive"},{label:"P. vivax or P. ovale",description:"Requires chloroquine (or ACT if resistant) + primaquine",next:"mal-vivax-ovale"},{label:"P. malariae or P. knowlesi",description:"Chloroquine-sensitive unless proven otherwise",next:"mal-malariae-knowlesi"}],summary:"Uncomplicated P. falciparum: ACT (artemether-lumefantrine) or atovaquone-proguanil for 3 days"},{id:"mal-uncomplicated-falciparum",type:"info",module:4,title:"Uncomplicated P. falciparum — ACT Regimens",body:`**First-line:** Artemisinin-based combination therapy (ACT). [6][7]

**Option 1: [Artemether-Lumefantrine (Coartem)](#/drug/artemether-lumefantrine/uncomplicated malaria)** [7][10]
• **Dosing:** 4 tablets (20 mg artemether / 120 mg lumefantrine per tablet) PO BID × 3 days (total 6 doses)
• Weight-based: <35 kg use pediatric dosing
• Take with fatty food (enhances absorption)
• FDA-approved, widely available

**Option 2: [Atovaquone-Proguanil (Malarone)](#/drug/atovaquone-proguanil/uncomplicated malaria)** [7][11]
• **Dosing:** 4 tablets (250 mg atovaquone / 100 mg proguanil per tablet) PO daily × 3 days
• Take with food or milky drink
• Alternative if artemether-lumefantrine unavailable
• Expensive but well-tolerated

**Option 3: Quinine sulfate + doxycycline or clindamycin** (if ACT unavailable): [6]
• Quinine 542 mg base (= 650 mg quinine sulfate) PO TID × 7 days
• PLUS doxycycline 100 mg PO BID × 7 days OR clindamycin 20 mg/kg/day divided TID × 7 days
• Poorly tolerated (cinchonism: tinnitus, nausea, dizziness)

**Do NOT use:** [6]
• Chloroquine (widespread resistance)
• Mefloquine alone (resistance, neuropsychiatric side effects)

**Admit all *P. falciparum* cases** — even if initially uncomplicated. Can deteriorate rapidly within 24-48h. [3][4]`,citation:[3,4,6,7,10,11],treatment:{firstLine:{drug:"Artemether-Lumefantrine (Coartem)",dose:"4 tablets (80/480 mg)",route:"PO",frequency:"BID",duration:"3 days (6 doses total)",notes:"Take with fatty food. Most common first-line ACT."},alternative:{drug:"Atovaquone-Proguanil (Malarone)",dose:"4 tablets (1000/400 mg)",route:"PO",frequency:"daily",duration:"3 days",notes:"Take with food. Well-tolerated alternative."},monitoring:"Repeat blood smears day 3 and day 7 (or until negative). Admit for observation — risk of progression to severe malaria."},next:"mal-monitoring",summary:"Artemether-lumefantrine (Coartem) 4 tabs at 0, 8h, 24, 36, 48, 60h — give with fatty food"},{id:"mal-chloroquine-sensitive",type:"info",module:4,title:"Chloroquine-Sensitive P. falciparum",body:`**Chloroquine-sensitive regions** (rare): [4][6]
• Central America (Panama west)
• Parts of Middle East
• Haiti, Dominican Republic (reported but resistance emerging)

**Treatment:** [Chloroquine phosphate](#/drug/chloroquine/malaria treatment) [6][12]
• **Dosing:** 1000 mg (600 mg base) PO initial dose, then 500 mg (300 mg base) at 6h, 24h, and 48h (total dose: 2500 mg = 1500 mg base over 3 days)
• Well-tolerated, inexpensive

**If chloroquine resistance uncertain:** Use ACT (artemether-lumefantrine or atovaquone-proguanil) as above. [6]

**Still admit for observation** — monitor for treatment failure (repeat smears day 3, 7).`,citation:[4,6,12],treatment:{firstLine:{drug:"Chloroquine phosphate",dose:"1000 mg, then 500 mg",route:"PO",frequency:"at 0, 6, 24, 48h",duration:"3 days (total 2500 mg)",notes:"Only for confirmed chloroquine-sensitive regions. Admit for observation."},monitoring:"Repeat blood smears day 3 and 7. Watch for treatment failure (persistent/rising parasitemia). If failure: switch to ACT."},next:"mal-monitoring",summary:"Chloroquine-sensitive regions: only Central America west of Panama Canal and some Caribbean islands",skippable:!0},{id:"mal-vivax-ovale",type:"info",module:4,title:"P. vivax / P. ovale — Chloroquine + Primaquine",body:`***P. vivax* and *P. ovale*** form dormant liver stages (hypnozoites) that can cause relapse months to years after initial infection. **Primaquine is REQUIRED for radical cure.** [9][13]

**Step 1: Chloroquine for blood-stage parasites** [6][12]
• [Chloroquine phosphate](#/drug/chloroquine/malaria treatment) 1000 mg (600 mg base) PO, then 500 mg at 6h, 24h, 48h
• **If chloroquine-resistant** (Indonesia, Papua New Guinea, parts of Southeast Asia): use artemether-lumefantrine (ACT) or atovaquone-proguanil [4][6]

**Step 2: Primaquine for liver-stage hypnozoites** [9][13]
• **MANDATORY G6PD testing BEFORE starting primaquine** — hemolysis risk if G6PD-deficient [9]
• [Primaquine Safety Calculator](#/calculator/primaquine-safety)

**If G6PD NORMAL:** [Primaquine](#/drug/primaquine/radical cure) [9][13]
• **Standard regimen:** 30 mg base (52.6 mg salt) PO daily × 14 days
• **Alternative high-dose:** 0.5 mg/kg base daily × 14 days (higher cure rates, more GI side effects)
• Take with food to reduce nausea

**If G6PD DEFICIENT:** [9][13]
• **Intermediate G6PD deficiency only:** primaquine 45 mg base (79 mg salt) PO once weekly × 8 weeks with close monitoring for hemolysis
• **G6PD deficient:** do not give primaquine; consult an infectious disease or malaria expert about alternatives (CDC option: chloroquine 300 mg base PO weekly for 1 year from the acute infection)
• Monitor CBC weekly for hemolysis
• Consider referral to infectious disease

**If G6PD testing unavailable or pregnancy:** [9]
• Defer primaquine until after delivery or until G6PD testing available
• Provide chloroquine prophylaxis 300 mg base (500 mg salt) PO weekly to suppress relapses until primaquine can be given`,citation:[4,6,9,12,13],calculatorLinks:[{id:"primaquine-safety",label:"Primaquine Safety"}],treatment:{firstLine:{drug:"Chloroquine + Primaquine",dose:"Chloroquine 1000/500 mg, Primaquine 30 mg base daily",route:"PO",frequency:"Chloroquine: 0, 6, 24, 48h. Primaquine: daily × 14d",duration:"Chloroquine 3d, Primaquine 14d",notes:"G6PD testing MANDATORY before primaquine. See calculator."},alternative:{drug:"ACT + Primaquine (if chloroquine-resistant)",dose:"Artemether-lumefantrine or atovaquone-proguanil + primaquine",route:"PO",frequency:"per ACT dosing + primaquine daily × 14d",duration:"ACT 3d, primaquine 14d",notes:"For chloroquine-resistant vivax (Indonesia, PNG)."},monitoring:"G6PD test before primaquine. CBC if G6PD-deficient on weekly primaquine. Repeat smears day 7 to confirm clearance."},next:"mal-primaquine",summary:"P. vivax/ovale: chloroquine + primaquine for radical cure (hypnozoite eradication) — check G6PD first",safetyLevel:"warning"},{id:"mal-primaquine",type:"info",module:4,title:"Primaquine — G6PD Testing & Safety",body:`**Primaquine causes dose-dependent hemolysis in G6PD-deficient patients.** G6PD testing is MANDATORY before prescribing. [9][13]

[Primaquine Safety Calculator](#/calculator/primaquine-safety)

**G6PD testing:** [9]
• Quantitative G6PD enzyme activity preferred (vs qualitative screening)
• If patient recently transfused: test may be falsely normal (transfused RBCs have normal G6PD) — defer primaquine or retest in 3 months
• Heterozygous females may have intermediate enzyme levels — use clinical judgment

**Contraindications:** [9][13]
• G6PD deficiency (unless using weekly low-dose regimen under specialist care)
• Pregnancy (risk to fetus if fetus is G6PD-deficient)
• Breastfeeding if infant is G6PD-deficient or status unknown
• Infants <6 months

**Dosing:** [9][13]
• **Standard:** 30 mg base (52.6 mg salt) PO daily × 14 days
• **High-dose (alternative):** 0.5 mg/kg base daily × 14 days — higher cure rates but more GI side effects
• **G6PD-deficient (weekly):** 45 mg base PO once weekly × 8 weeks (specialist consultation recommended)

**Adverse effects:** [9]
• Nausea, abdominal pain (take with food)
• Hemolysis (if G6PD-deficient or excessive dosing)
• Methemoglobinemia (rare)

**Monitoring:** [9]
• CBC at baseline
• If weekly dosing for G6PD deficiency: CBC weekly to monitor for hemolysis
• Repeat blood smear day 7 to confirm clearance`,citation:[9,13],calculatorLinks:[{id:"primaquine-safety",label:"Primaquine Safety"}],next:"mal-monitoring",summary:"Primaquine: check G6PD BEFORE starting — hemolytic anemia in G6PD-deficient patients",safetyLevel:"critical"},{id:"mal-malariae-knowlesi",type:"info",module:4,title:"P. malariae / P. knowlesi — Chloroquine",body:`***P. malariae:*** [4][6]
• Chronic low-grade parasitemia (can persist for decades if untreated)
• Associated with nephrotic syndrome (immune complex deposition)
• Chloroquine-sensitive worldwide
• **No liver stages** — primaquine NOT required
• Treatment: [Chloroquine phosphate](#/drug/chloroquine/malaria treatment) 1000 mg, then 500 mg at 6, 24, 48h (same as vivax)

***P. knowlesi:*** [4][6][14]
• Zoonotic (macaque reservoir), Southeast Asia only (Malaysia, Borneo, Philippines)
• **Rapid multiplication** (24-hour cycle vs 48-72h for other species) — can progress to high parasitemia and severe disease
• Morphologically similar to *P. malariae* on smear — requires PCR for definitive ID
• Chloroquine-sensitive
• **If severe or high parasitemia:** treat as severe malaria (IV artesunate) [14]
• **If uncomplicated:** chloroquine OR ACT (artemether-lumefantrine preferred if knowlesi confirmed) [14]
• **No liver stages** — primaquine NOT required

**Treatment:** [6][14]
• Chloroquine 1000 mg, then 500 mg at 6, 24, 48h
• OR artemether-lumefantrine (if knowlesi confirmed or suspected)

**Monitoring:** Repeat smears q12-24h for *P. knowlesi* — can rapidly progress. Admit for observation. [14]`,citation:[4,6,14],treatment:{firstLine:{drug:"Chloroquine phosphate",dose:"1000 mg, then 500 mg",route:"PO",frequency:"at 0, 6, 24, 48h",duration:"3 days",notes:"First-line for P. malariae. P. knowlesi: use ACT if confirmed."},alternative:{drug:"Artemether-Lumefantrine (for P. knowlesi)",dose:"4 tablets BID",route:"PO",frequency:"BID",duration:"3 days",notes:"Preferred for confirmed P. knowlesi due to rapid multiplication."},monitoring:"Repeat smears q12-24h for P. knowlesi (can progress rapidly). Admit for observation."},next:"mal-monitoring",summary:"P. malariae: chloroquine effective. P. knowlesi: can cause severe disease, treat as falciparum",skippable:!0},{id:"mal-monitoring",type:"info",module:4,title:"Treatment Monitoring",body:`**Follow-up blood smears:** [4][6]
• **Day 3:** Parasitemia should be declining or cleared
• **Day 7:** Should be negative (if still positive → treatment failure)
• **Day 14 and 28:** Confirm sustained clearance

**Treatment failure** (persistent or recurrent parasitemia): [4][6]
• Consider drug resistance
• Consult infectious disease
• Switch to alternative regimen
• If initial chloroquine used: switch to ACT
• If initial ACT used: consider quinine + doxycycline or atovaquone-proguanil

**Post-treatment monitoring:** [8][13]
• **Post-artesunate delayed hemolysis:** CBC weekly for up to 4 weeks from the start of IV artesunate; CDC describes it as rare and gives no rate; higher parasitemia increases risk [4]
• **Vivax/ovale relapse:** Can occur months after treatment if primaquine not given or inadequate

**Patient education:** [4]
• Complete full course of therapy
• Return if fever recurs
• For vivax/ovale: importance of primaquine to prevent relapse
• Avoid mosquito bites if returning to endemic area

**Prophylaxis counseling for future travel:** [4]
• Discuss chemoprophylaxis options (atovaquone-proguanil, doxycycline, mefloquine)
• Insecticide-treated bed nets, DEET, permethrin-treated clothing
• Avoid outdoor exposure dusk to dawn (peak *Anopheles* feeding time)`,citation:[4,6,8,13],next:"mal-special-pops",summary:"Serial parasitemia at 0, 12, 24, 48, 72h — should decline by 75% at 48h on effective treatment"},{id:"mal-special-pops",type:"question",module:5,title:"Special Populations",body:`Certain populations require modified treatment approaches due to drug safety, resistance patterns, or physiologic considerations. [15]

Does the patient belong to a special population?`,citation:[15],options:[{label:"Pregnant Patient",description:"Modified treatment regimens required — some antimalarials teratogenic",next:"mal-pregnancy"},{label:"Pediatric Patient (<20 kg)",description:"Weight-based dosing adjustments",next:"mal-pediatric"},{label:"Prophylaxis Failure",description:"Was taking chemoprophylaxis but developed malaria",next:"mal-prophylaxis-failure"},{label:"None — Standard Adult",description:"No special considerations",next:"mal-disposition"}],summary:"Pregnancy, pediatrics, and immunocompromised patients need modified treatment — consult ID",safetyLevel:"warning"},{id:"mal-pregnancy",type:"info",module:5,title:"Malaria in Pregnancy",body:`**Malaria in pregnancy is life-threatening** to both mother and fetus. Higher risk of severe disease, hypoglycemia, pulmonary edema, and maternal death. [15][16]

[Pregnancy Management Guide](#/info/mal-pregnancy)

**Risk to fetus:** [15][16]
• Spontaneous abortion, stillbirth
• Preterm delivery
• Low birth weight
• Congenital malaria (rare)

**Treatment by trimester:** [6][15][16]

**First trimester:**
• **Severe malaria:** IV artesunate (benefits outweigh risks) [6][16]
• **Uncomplicated *P. falciparum*:** Quinine + clindamycin × 7 days [6][16]
• **Avoid:** Artemisinin derivatives if possible (teratogenic in animal studies), primaquine (hemolysis risk to fetus), atovaquone-proguanil, doxycycline

**Second and third trimester:**
• **Severe malaria:** IV artesunate [6][16]
• **Uncomplicated *P. falciparum*:** Artemether-lumefantrine, quinine + clindamycin, or mefloquine [6][16]
• **Uncomplicated *P. vivax/ovale*:** Chloroquine for blood stage, **defer primaquine until after delivery** [9][16]
• Provide chloroquine prophylaxis 300 mg base weekly to suppress relapses until primaquine can be given postpartum [9]

**Monitoring:** [15][16]
• Glucose q4-6h (hypoglycemia risk higher in pregnancy)
• Fetal monitoring when feasible
• Admit all pregnant patients with malaria
• Obstetrics consultation`,citation:[4,6,9,15,16],treatment:{firstLine:{drug:"IV Artesunate (if severe, any trimester)",dose:"2.4 mg/kg",route:"IV",frequency:"at 0, 12, 24h, then daily",duration:"After dose 3: daily if >1% parasitemia or unable PO; maximum 7 total IV days",notes:"Use in all trimesters. Obtain commercially through hospital pharmacy; CDC provides consultation."},alternative:{drug:"Quinine + Clindamycin (1st trimester uncomplicated)",dose:"Quinine 650 mg TID, Clindamycin 20 mg/kg/day divided",route:"PO",frequency:"Quinine TID, Clindamycin TID",duration:"7 days",notes:"Safest option for 1st trimester uncomplicated. ACT preferred after 1st trimester."},monitoring:"Glucose q4-6h. Fetal monitoring. Admit all pregnant patients. Defer primaquine until postpartum."},next:"mal-disposition",summary:"Severe malaria in pregnancy: IV artesunate (all trimesters). Uncomplicated: quinine + clindamycin 1st trimester",skippable:!0,safetyLevel:"warning"},{id:"mal-pediatric",type:"info",module:5,title:"Pediatric Malaria Management",body:`**Pediatric patients have higher risk** of severe malaria, hypoglycemia, seizures, and severe anemia. [17]

**Treatment principles:** [6][17]
• Same species-specific regimens as adults, adjusted for weight
• Children <5 years have highest mortality from *P. falciparum*
• Admit all children <5 years with *P. falciparum*

**Severe malaria:** [6][8][17]
• **IV Artesunate (CDC):** 2.4 mg/kg actual body weight IV at 0, 12, 24h for all pediatric weights, including <20 kg. After dose 3, obtain a thin smear at least 4 hours later. Continue 2.4 mg/kg IV every 24 hours if parasitemia >1% OR oral medication is not tolerated, for a maximum of 7 total days of IV therapy. Reassess parasitemia daily. [4]
• Obtain FDA-approved IV artesunate commercially through hospital pharmacy [4]
• ICU admission, close glucose monitoring

**Uncomplicated *P. falciparum*:** [6][17]
• **Artemether-lumefantrine:** Weight-based dosing (see pediatric dosing table) [10]
  - 5-14 kg: 1 tablet BID × 3d
  - 15-24 kg: 2 tablets BID × 3d
  - 25-34 kg: 3 tablets BID × 3d
  - ≥35 kg: 4 tablets BID × 3d (adult dose)
• **Atovaquone-proguanil:** [11]
  - 5-8 kg: 2 pediatric tablets daily × 3d
  - 9-10 kg: 3 pediatric tablets daily × 3d
  - 11-20 kg: 1 adult tablet daily × 3d
  - >20 kg: adult dosing

**Uncomplicated *P. vivax/ovale*:** [6][9][17]
• Chloroquine: 10 mg base/kg (max 600 mg base), then 5 mg base/kg at 6, 24, 48h
• Primaquine (if G6PD normal): 0.5 mg/kg base daily × 14 days [9]
• **Infants <6 months:** defer primaquine, use chloroquine prophylaxis [9]

**Monitoring:** [17]
• Glucose q4-6h (hypoglycemia common)
• Repeat smears day 3, 7
• Admit <5 years with falciparum, any age with severe malaria`,citation:[4,6,8,9,10,11,17],treatment:{firstLine:{drug:"IV Artesunate (severe)",dose:"2.4 mg/kg actual body weight",route:"IV",frequency:"at 0, 12, 24h, then daily",duration:"After dose 3: daily if >1% parasitemia or unable PO; maximum 7 total IV days",notes:"CDC dosing is 2.4 mg/kg at all weights. Commercial supply through hospital pharmacy. ICU admission."},alternative:{drug:"Artemether-Lumefantrine (uncomplicated)",dose:"Weight-based (see dosing table)",route:"PO",frequency:"BID",duration:"3 days",notes:"Take with fatty food. Admit <5 years with falciparum."},monitoring:"Glucose q4-6h. Admit <5 years with P. falciparum. Repeat smears day 3, 7."},next:"mal-disposition",summary:"Pediatric malaria: same drugs, weight-based dosing — children decompensate faster than adults",skippable:!0,safetyLevel:"warning"},{id:"mal-prophylaxis-failure",type:"info",module:5,title:"Malaria Despite Chemoprophylaxis",body:`**Chemoprophylaxis failure** can occur due to: [4][18]
• Non-adherence (most common)
• Drug-resistant parasites
• Inadequate dosing
• Prophylaxis stopped too early (needs to continue 4 weeks after leaving endemic area for most drugs)
• Wrong prophylaxis for region (e.g., chloroquine in chloroquine-resistant area)

[Post-Exposure Prophylaxis Failure](#/info/mal-prophylaxis-failure)

**Treatment approach:** [4][6][18]
• **Do NOT use the same drug for treatment** that was used for prophylaxis (resistance likely)
• If on atovaquone-proguanil prophylaxis → use artemether-lumefantrine or quinine + doxycycline
• If on doxycycline prophylaxis → use atovaquone-proguanil or artemether-lumefantrine
• If on mefloquine prophylaxis → use atovaquone-proguanil or artemether-lumefantrine
• If severe malaria: IV artesunate regardless of prophylaxis used [6]

**Prophylaxis options by drug class:** [4]
• Atovaquone-proguanil (Malarone): highly effective, well-tolerated, expensive
• Doxycycline: inexpensive, effective, requires daily dosing, GI side effects, photosensitivity
• Mefloquine: weekly dosing, effective, but neuropsychiatric side effects (black box warning)
• Chloroquine: only for chloroquine-sensitive regions (rare)

**CDC guidance:** Call CDC Malaria Hotline for complex cases (770-488-7788). [6]`,citation:[4,6,18],next:"mal-disposition",summary:"Prophylaxis failure does not exclude malaria — breakthrough infections occur with all prophylactic agents",safetyLevel:"warning"},{id:"mal-disposition",type:"question",module:6,title:"Disposition",body:`**Admission criteria:** [1][4][6]

**ICU admission:**
• Severe malaria (CDC parasitemia ≥5% or another severe criterion)
• Parasitemia ≥5%
• Rapidly rising parasitemia
• IV artesunate required

**Floor admission:**
• **All *P. falciparum* cases** — even if uncomplicated (risk of rapid deterioration) [3][4]
• *P. knowlesi* (24-hour replication cycle — can progress rapidly) [14]
• Pediatric <5 years with any species
• Pregnancy
• Significant comorbidities (immunosuppression, elderly, organ dysfunction)
• Inability to tolerate oral medications
• Unreliable for outpatient follow-up

**Outpatient management** (rare, must meet ALL criteria): [4]
• *P. vivax, ovale, or malariae* only (NOT falciparum or knowlesi)
• Uncomplicated (no severe malaria criteria)
• Parasitemia <2%
• Able to tolerate oral medications
• Reliable for close follow-up (smears day 3, 7)
• No pregnancy, age >5 years, no comorbidities

What is the disposition plan?`,citation:[1,3,4,6,14],options:[{label:"ICU Admission",description:"Severe malaria, IV artesunate, parasitemia ≥5%",next:"mal-dispo-icu",urgency:"critical"},{label:"Floor Admission",description:"All P. falciparum, P. knowlesi, pregnancy, pediatric <5 years",next:"mal-dispo-floor"},{label:"Outpatient Management (Rare)",description:"Uncomplicated vivax/ovale/malariae, reliable follow-up",next:"mal-dispo-outpatient"}],summary:"Admit severe malaria to ICU. Uncomplicated: consider observation vs discharge with reliable follow-up"},{id:"mal-dispo-icu",type:"result",module:6,title:"ICU Admission",body:`**ICU admission for severe malaria, including parasitemia ≥5% alone.** [4]

**Treatment and acquisition:**
FDA-approved and commercially available. Hospital pharmacy should urgently contact its distributor or Amivas (855-526-4827, 24/7); obtain stock from a nearby hospital or arrange transfer if faster. CDC provides clinical consultation, not drug supply.

[IV artesunate](#/drug/iv-artesunate/severe malaria): 2.4 mg/kg IV at 0, 12, and 24h for all ages. After dose 3, obtain a thin smear at least 4 hours later. Continue 2.4 mg/kg IV every 24 hours if parasitemia >1% OR oral medication is not tolerated, for a maximum of 7 total days of IV therapy. Reassess parasitemia daily. [4]

**Oral transition:**
Once parasitemia is ≤1% AND oral medication is tolerated, start a full oral regimen 8-24 hours after the last IV dose, even after 7 days of IV therapy. For P. falciparum, [artemether-lumefantrine follow-on regimen](#/drug/artemether-lumefantrine/follow-on) requires 5 days (10 doses) under CDC August 2026 guidance; atovaquone-proguanil is an alternative 3-day regimen. [4][19]

**If IV treatment is delayed:**
While obtaining IV artesunate, give interim oral artemether-lumefantrine (preferred); alternatives include atovaquone-proguanil or quinine, with mefloquine reserved for no other options. Consider an antiemetic or nasogastric administration when appropriate. Stop the interim drug and begin IV artesunate immediately when available.

Do not use doxycycline, tetracycline, or clindamycin alone for severe malaria or as interim treatment: parasite clearance is too slow. Their role as a partner with quinine in a complete follow-on regimen is different. [4]

**Exchange transfusion:**
Do not use exchange transfusion as an adjunct. It has no demonstrated benefit, and IV artesunate rapidly reduces parasite burden. [4]

**Monitoring and consultation:**
• Hemodynamic, respiratory, renal and glucose monitoring; treat complications.
• Thick/thin smears at least daily while hospitalized until negative.
• Infectious disease and critical care; nephrology if dialysis indicated.
• Monitor CBC weekly for 4 weeks from treatment initiation for delayed hemolysis; obtain reticulocytes, LDH, haptoglobin, bilirubin and repeat smear if abnormal. [4]`,recommendation:"ICU admission; commercial IV artesunate. After dose 3, continue daily if parasitemia >1% or unable PO, maximum 7 total days. Full oral follow-on required. No exchange transfusion.",confidence:"definitive",citation:[4,6,19],summary:"ICU for severe malaria: IV artesunate for parasitemia ≥5% or another severe criterion, serial smears"},{id:"mal-dispo-floor",type:"result",module:6,title:"Floor Admission",body:`**Floor admission for close monitoring.** [4][6]

**Indications:**
• All *P. falciparum* cases (even if uncomplicated)
• *P. knowlesi*
• Pregnancy
• Pediatric <5 years
• Comorbidities

**Monitoring:**
• Vital signs q4-6h
• Glucose q6-8h (or more frequently if symptomatic)
• Repeat blood smears day 3 and day 7 (or until negative)
• Daily CBC (monitor hemoglobin, platelets)
• BMP daily (renal function)
• Strict I/O if AKI or fluid overload risk

**Watch for deterioration:**
• Rising parasitemia
• Altered mentation
• Respiratory distress
• Hypotension
• Declining hemoglobin
• Worsening renal function
• → Upgrade to ICU if severe malaria criteria develop

**Discharge criteria:**
• Afebrile >24h
• Parasitemia clearing (preferably <1% and declining)
• Tolerating oral medications
• No complications
• Outpatient follow-up arranged

**Discharge instructions:**
• Complete full course of oral antimalarials
• Return if fever recurs, difficulty breathing, confusion, dark urine
• Follow-up smears day 7, 14, 28
• For vivax/ovale: complete primaquine course (if G6PD normal)
• If post-artesunate: CBC weekly × 4 weeks`,recommendation:"Floor admission for close observation. All P. falciparum requires admission due to risk of rapid progression. Monitor blood smears, glucose, CBC, renal function. Discharge when afebrile >24h and parasitemia clearing.",confidence:"definitive",citation:[4,6],summary:"Floor admission for moderate cases: oral ACT, serial parasitemia, can convert to outpatient"},{id:"mal-dispo-outpatient",type:"result",module:6,title:"Outpatient Management (Rare)",body:`**Outpatient management is RARELY appropriate** and requires ALL of the following: [4]

**Criteria:**
• *P. vivax, ovale, or malariae* ONLY (NOT falciparum or knowlesi)
• Uncomplicated (no severe malaria criteria, including CDC parasitemia ≥5%)
• Parasitemia <2%
• Able to tolerate oral medications
• Reliable for close follow-up (smears day 3, 7)
• No pregnancy, age >5 years, no comorbidities
• Lives locally (not traveling far from hospital)

**Discharge instructions:**
• **Complete full course** of chloroquine (1000 mg, then 500 mg at 6, 24, 48h)
• [Primaquine](#/drug/primaquine/radical cure g6pd normal) (if vivax/ovale and G6PD normal): 30 mg base daily × 14 days starting after chloroquine [9]
• **Return immediately if:**
  - Fever worsens or does not improve within 48h
  - Difficulty breathing, chest pain
  - Confusion, severe headache, seizures
  - Dark urine (hemolysis)
  - Severe weakness, inability to eat/drink
  - Vomiting preventing medication absorption

**Mandatory follow-up:**
• Blood smear **day 3** (parasitemia should be declining)
• Blood smear **day 7** (should be negative — if positive → treatment failure)
• Blood smear **day 28** (confirm sustained clearance)
• If on primaquine: CBC at day 7 (monitor for hemolysis)

**Infectious disease referral** for treatment failure or relapse.

**Prophylaxis counseling** if returning to endemic area: atovaquone-proguanil, doxycycline, or mefloquine + insecticide-treated bed nets. [4]`,recommendation:"Outpatient management ONLY for uncomplicated vivax/ovale/malariae with reliable follow-up. Complete chloroquine + primaquine (if G6PD normal). MANDATORY blood smears day 3, 7, 28. Return precautions for fever, dyspnea, confusion, dark urine.",confidence:"recommended",citation:[4,9],summary:"Outpatient only if uncomplicated, reliable follow-up, oral intake tolerated, parasitemia <2%"}],b=["Initial Assessment","Diagnostic Testing","Severity Classification","Treatment Selection","Special Populations","Disposition"],c=a.length,d=[{text:"STAT thick and thin blood smears - species ID and parasitemia % guide all treatment",nodeId:"mal-diagnostics"},{text:"Call CDC Malaria Hotline for severe cases - 770-488-7788 (24/7: 770-488-7100)",nodeId:"mal-severe-treatment"},{text:"Obtain FDA-approved IV artesunate urgently through hospital pharmacy/distributor; do not wait for CDC drug supply",nodeId:"mal-severe-treatment"},{text:"Parasitemia ≥5% = severe malaria - requires ICU admission and immediate IV artesunate",nodeId:"mal-severe-treatment"},{text:"No exchange transfusion; doxycycline alone is not effective interim treatment for severe malaria",nodeId:"mal-severe-treatment"},{text:"G6PD testing REQUIRED before primaquine - hemolysis risk if deficient",nodeId:"mal-primaquine"},{text:"Species identification is critical - P. falciparum can kill in 24-48 hours",nodeId:"mal-species"},{text:"Monitor glucose q4-6h in severe cases - especially with quinine or pregnancy",nodeId:"mal-complications"},{text:"Repeat blood smears q12-24h - monitor treatment response",nodeId:"mal-monitoring"},{text:"Admit all P. falciparum cases - even if uncomplicated (can deteriorate rapidly)",nodeId:"mal-disposition"},{text:"ACT regimens only for treatment - never use artemisinin monotherapy (resistance risk)",nodeId:"mal-uncomplicated-falciparum"}],e=[{num:19,text:"CDC. Malaria Treatment Tables, August 2026. https://www.cdc.gov/malaria/hcp/clinical-guidance/appendix-a-treatment-tables.html"},{num:1,text:"Nadjm B, Behrens RH. Malaria: An Update for Physicians. Infect Dis Clin North Am. 2012;26(2):243-259."},{num:2,text:"White NJ, Pukrittayakamee S, Hien TT, et al. Malaria. Lancet. 2014;383(9918):723-735."},{num:3,text:"Trampuz A, Jereb M, Muzlovic I, Prabhu RM. Clinical Review: Severe Malaria. Crit Care. 2003;7(4):315-323."},{num:4,text:"CDC. Treatment of Severe Malaria. Updated August 17, 2026. https://www.cdc.gov/malaria/hcp/clinical-guidance/iv-artesunate-us.html (accessed November 5, 2026)."},{num:5,text:"WHO. Guidelines for the Treatment of Malaria. 3rd Edition. World Health Organization. 2023."},{num:6,text:"CDC. Malaria Hotline and Treatment Information. CDC Malaria Branch. 770-488-7788 (M-F) / 770-488-7100 (24/7)."},{num:7,text:"Rosenthal PJ. Artesunate for the Treatment of Severe Falciparum Malaria. N Engl J Med. 2008;358(17):1829-1836."},{num:8,text:"Rolling T, Schmiedel S, Wichmann D, et al. Post-Treatment Haemolysis in Severe Imported Malaria After Intravenous Artesunate: Case Report of Three Patients. Malar J. 2012;11:169."},{num:9,text:"Hill DR, Baird JK, Parise ME, et al. Primaquine: Report from CDC Expert Meeting on Malaria Chemoprophylaxis I. Am J Trop Med Hyg. 2006;75(3):402-415."},{num:10,text:"Artemether-Lumefantrine (Coartem) Prescribing Information. Novartis Pharmaceuticals. 2021."},{num:11,text:"Atovaquone-Proguanil (Malarone) Prescribing Information. GlaxoSmithKline. 2020."},{num:12,text:"Chloroquine Phosphate Prescribing Information. Sanofi-Aventis. 2019."},{num:13,text:"Primaquine Prescribing Information. Sanofi-Aventis. 2022."},{num:14,text:"Cox-Singh J, Davis TM, Lee KS, et al. Plasmodium knowlesi Malaria in Humans Is Widely Distributed and Potentially Life Threatening. Clin Infect Dis. 2008;46(2):165-171."},{num:15,text:"Desai M, ter Kuile FO, Nosten F, et al. Epidemiology and Burden of Malaria in Pregnancy. Lancet Infect Dis. 2007;7(2):93-104."},{num:16,text:"McGready R, Lee SJ, Wiladphaingern J, et al. Adverse Effects of Falciparum and Vivax Malaria and the Safety of Antimalarial Treatment in Early Pregnancy: A Population-Based Study. Lancet Infect Dis. 2012;12(5):388-396."},{num:17,text:"Crawley J, Chu C, Mtove G, Nosten F. Malaria in Children. Lancet. 2010;375(9724):1468-1481."},{num:18,text:"Chen LH, Wilson ME, Schlagenhauf P. Prevention of Malaria in Long-Term Travelers. JAMA. 2006;296(18):2234-2244."}];export{c as MALARIA_NODE_COUNT,a as MALARIA_NODES,b as MALARIA_MODULE_LABELS,d as MALARIA_CRITICAL_ACTIONS,e as MALARIA_CITATIONS};
