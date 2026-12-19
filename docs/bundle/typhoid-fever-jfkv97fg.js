import"./shared-32s9f491.js";var a=[{id:"typhoid-start",type:"question",module:1,title:"Typhoid Fever — Recognition",body:`[Typhoid Fever Steps Summary](#/info/typhoid-steps)

**Typhoid fever** is a systemic infection caused by *Salmonella enterica* serovar Typhi. Endemic in South Asia, Africa, Latin America, and the Caribbean. [1][2]

**Key Principles:**
• **Travel history is critical** — 85% of US cases are travelers returning from endemic areas
• Classic presentation (stepladder fever, rose spots, bradycardia) is **rare now** — present in <12% of contemporary cases
• **Blood cultures before antibiotics** — gold standard
• **Avoid fluoroquinolones empirically** — >70% resistance in US cases
• **XDR typhoid** (Pakistan/Iraq) — resistant to ceftriaxone; use azithromycin or meropenem

**Red flags for complications (week 2-3):**
• Severe abdominal pain → intestinal perforation
• GI bleeding → hemorrhage from ulcers
• Altered mental status → typhoid encephalopathy

Has the patient traveled to an endemic region within the past 60 days?`,citation:[1,2],calculatorLinks:[{id:"typhoid-endemic-regions",label:"Endemic Regions"},{id:"typhoid-xdr-risk",label:"XDR Risk Assessment"}],options:[{label:"Yes — Pakistan or Iraq",description:"High risk of XDR typhoid — requires different empiric therapy",next:"typhoid-xdr-path",urgency:"urgent"},{label:"Yes — Other Endemic Area",description:"South Asia (India, Bangladesh), Africa, Latin America, Caribbean",next:"typhoid-presentation"},{label:"No Travel / Unknown",description:"Consider alternative diagnoses; rare exceptions exist",next:"typhoid-no-travel"}],summary:"Travel history drives empiric therapy — Pakistan/Iraq = XDR risk; avoid fluoroquinolones (>70% resistant)",safetyLevel:"critical"},{id:"typhoid-xdr-path",type:"info",module:1,title:"XDR Typhoid Alert — Pakistan/Iraq",body:`**Extensively Drug-Resistant (XDR) Typhoid** is endemic in Pakistan and Iraq since 2016 outbreak. [3][4]

**XDR Definition:**
Resistant to:
• Ampicillin
• Chloramphenicol
• Trimethoprim-sulfamethoxazole
• Fluoroquinolones
• **Third-generation cephalosporins** (ceftriaxone)

**Only effective agents:**
• **[Azithromycin](#/drug/azithromycin/typhoid)** — first-line for uncomplicated XDR
• **[Meropenem](#/drug/meropenem/typhoid)** — for complicated/severe XDR

**Clinical Outcomes:**
• Defervescence time similar to non-XDR (~6-7 days)
• Mortality still <1% with appropriate therapy
• Vaccine highly effective (97% in Pakistan outbreak)

**Empiric therapy for Pakistan/Iraq travelers:**
• Uncomplicated → Azithromycin
• Complicated/severe → Meropenem ± Azithromycin
• **Do NOT use ceftriaxone empirically**`,citation:[3,4],next:"typhoid-presentation",summary:"XDR typhoid: ceftriaxone will fail — use azithromycin (uncomplicated) or meropenem (severe)",safetyLevel:"critical"},{id:"typhoid-no-travel",type:"info",module:1,title:"No Travel History — Low Probability",body:`**Without endemic travel, typhoid is very rare in the US.** [1][2]

**Rare exceptions:**
• Contact with a chronic carrier (1-4% of infected become carriers)
• Consumption of contaminated food from endemic region
• Laboratory exposure
• Non-endemic traveler visiting friends/relatives who traveled

**Alternative diagnoses to consider:**
• Malaria (if mosquito-endemic area)
• Dengue, Zika, chikungunya
• Leptospirosis
• Rickettsial infections
• Bacterial sepsis
• Influenza, COVID-19
• Enteric fever from paratyphoid (*S. Paratyphi A/B/C*)

**If clinical suspicion remains high:**
• Re-confirm travel history (ask about food sources)
• Obtain blood cultures
• Consider infectious disease consultation`,citation:[1,2],next:"typhoid-presentation",summary:"No travel: typhoid rare — consider malaria, dengue, rickettsial infections, or bacterial sepsis",skippable:!0},{id:"typhoid-presentation",type:"info",module:1,title:"Clinical Presentation",body:`**Classic presentation is now rare** — maintain high index of suspicion in travelers with fever. [1][2][5]

**Timeline by Week:**

| Week | Findings |
|------|----------|
| **Week 1** | Insidious fever (rises gradually), headache, profound fatigue, myalgias |
| **Week 2** | Persistent high fever (39-40°C), rose spots, relative bradycardia, hepatosplenomegaly |
| **Week 3+** | Complications: perforation, hemorrhage, encephalopathy |

**Common ED presentation:**
• Fever (95%)
• Headache (48%)
• Abdominal pain (43%)
• Diarrhea (29%) — or constipation
• Average 7.9 days of symptoms before ED visit

**Classic findings (now uncommon):**
• Stepladder fever — **<12%** of cases
• Rose spots (pink 2-3mm papules on trunk) — **<10%** of US cases
• Relative bradycardia (Faget sign) — **~50%** of cases
• "Pea soup" diarrhea — late finding

**Lab findings:**
• Leukopenia (NOT leukocytosis) — 33%
• Mild transaminitis
• Thrombocytopenia`,citation:[1,2,5],next:"typhoid-diagnosis",summary:"Classic presentation rare now — fever + headache + abdominal pain in traveler = suspect typhoid"},{id:"typhoid-diagnosis",type:"info",module:2,title:"Diagnostic Workup",body:`**Blood culture is the gold standard** — send BEFORE antibiotics. [1][2][6]

**Blood Culture:**
• Sensitivity 60-80% in week 1 of untreated illness
• Sensitivity drops to 20-30% after week 1
• Takes 3-5 days for final result
• Draw 2-3 sets before initiating antibiotics

**Bone Marrow Culture:**
• Sensitivity ~80% even in week 2+ of illness
• Can remain positive despite antibiotic therapy
• Rarely obtained in ED but valuable if blood cultures negative + high suspicion

**Stool Culture:**
• Lower sensitivity than blood culture
• May be positive in later stages
• Useful for identifying chronic carriers

**Adjunct Labs:**
• CBC (leukopenia, thrombocytopenia common)
• BMP (AKI in severe cases)
• LFTs (mild transaminitis)
• Lactate, glucose if severe
• CRP/ESR elevated

**Imaging:**
• CT abdomen if perforation suspected (week 2-3 complication)`,citation:[1,2,6],next:"typhoid-widal-warning",summary:"Blood culture BEFORE antibiotics — 60-80% sensitive week 1; repeat if negative + high suspicion"},{id:"typhoid-widal-warning",type:"info",module:2,title:"Widal Test — Do NOT Use",body:`**The Widal test is unreliable and should NOT be used for acute diagnosis.** [6][7]

**Why Widal fails:**
• Poor sensitivity (63-82%) and specificity (18-73%)
• Single positive test unreliable — especially in endemic areas (high baseline antibodies)
• Takes 7-14 days for antibodies to rise (useless for acute decision-making)
• Cross-reacts with non-typhoidal Salmonella, malaria, dengue
• False positives from prior vaccination

**In endemic countries:**
• Widal remains widely used due to availability/cost
• Should NOT influence ED management decisions
• Treat based on clinical suspicion + blood culture results

**Newer rapid tests:**
• Typhidot: faster, more sensitive; not standard in US
• PCR: 82.7% sensitivity, 100% specificity; limited availability
• Point-of-care antibody tests: insufficient sensitivity/specificity

**Bottom line:** Clinical diagnosis + blood cultures. Do NOT wait for or rely on Widal test.`,citation:[6,7],next:"typhoid-severity",summary:"Widal test is a trap — poor sensitivity/specificity; do NOT use for acute diagnosis",safetyLevel:"warning"},{id:"typhoid-severity",type:"question",module:3,title:"Severity Assessment",body:`**Assess severity to guide treatment intensity and disposition.** [1][2][8]

**Complicated/Severe Typhoid:**
• Altered mental status (typhoid encephalopathy)
• Hemodynamic instability (SBP <100 mmHg, tachycardia)
• Signs of sepsis or septic shock
• GI bleeding or suspected perforation
• Unable to tolerate oral medications
• Severe dehydration unresponsive to oral fluids
• Immunocompromised patient
• Age >50 or very young children

**Uncomplicated Typhoid:**
• Stable vital signs
• Tolerating oral intake
• No end-organ dysfunction
• No altered mental status
• Reliable access to follow-up

Is the patient hemodynamically stable with no complications?`,citation:[1,2,8],options:[{label:"Uncomplicated — Stable",description:"Stable vitals, tolerating PO, no altered mental status",next:"typhoid-uncomplicated-tx"},{label:"Complicated/Severe",description:"Hemodynamic instability, altered mental status, GI bleeding, or unable to take PO",next:"typhoid-complicated-tx",urgency:"urgent"}],summary:"Complicated = AMS, shock, GI bleeding, unable to take PO; uncomplicated = stable + tolerating oral"},{id:"typhoid-uncomplicated-tx",type:"question",module:3,title:"Uncomplicated Typhoid — Treatment by Region",body:`**Empiric antibiotic selection depends on travel region due to resistance patterns.** [3][4][8]

**Key Resistance Patterns:**

| Region | Resistance | Empiric Therapy |
|--------|------------|------------------|
| **Pakistan/Iraq** | XDR (ceftriaxone-resistant) | Azithromycin |
| **India, Bangladesh** | MDR + FQ-resistant | Ceftriaxone or Azithromycin |
| **Africa, Latin America** | Variable MDR | Ceftriaxone or Azithromycin |

**AVOID empirically:**
• **Fluoroquinolones** — >70% resistance in US cases
• Ampicillin, chloramphenicol, TMP-SMX — global MDR

**Duration:**
• Uncomplicated: 7 days total (can be IV→oral)
• Mean time to defervescence: 5-7 days

Where did the patient travel?`,citation:[3,4,8],options:[{label:"Pakistan or Iraq",description:"XDR risk — azithromycin first-line",next:"typhoid-xdr-treatment"},{label:"India, Bangladesh, or Other South Asia",description:"MDR risk — ceftriaxone or azithromycin",next:"typhoid-mdr-treatment"},{label:"Africa, Latin America, Caribbean",description:"Variable resistance — ceftriaxone or azithromycin",next:"typhoid-mdr-treatment"}],summary:"Pakistan/Iraq = XDR (use azithromycin); other endemic = MDR (ceftriaxone or azithromycin)"},{id:"typhoid-xdr-treatment",type:"info",module:3,title:"XDR Typhoid Treatment — Azithromycin",body:`**For uncomplicated XDR typhoid (Pakistan/Iraq travelers):** [3][4][8]

**First-Line:**
• **[Azithromycin](#/drug/azithromycin/typhoid)** 1g PO day 1, then 500mg PO daily × 6 days (7 days total)
• Pediatric: 20mg/kg/day PO daily × 7 days

**Why azithromycin works:**
• Intracellular concentration exceeds MIC
• Mean defervescence: 7.1 days
• Oral bioavailability allows outpatient treatment

**If unable to take PO:**
• [Azithromycin](#/drug/azithromycin/typhoid) 500mg IV daily, transition to PO when able
• OR escalate to [Meropenem](#/drug/meropenem/typhoid) if severe

**Monitoring:**
• Defervescence expected by day 5-7
• If no improvement by day 7-10: verify susceptibilities, consider escalation

**Emerging concern:**
• Azithromycin resistance emerging in Pakistan XDR strains
• Culture susceptibilities critical
• If azithromycin-resistant: meropenem is only option`,citation:[3,4,8],calculatorLinks:[{id:"typhoid-antibiotic-dosing",label:"Antibiotic Dosing"}],treatment:{firstLine:{drug:"Azithromycin",dose:"1g PO day 1, then 500mg PO daily",route:"PO",frequency:"Daily",duration:"7 days total",notes:"First-line for XDR typhoid (Pakistan/Iraq). Peds: 20mg/kg/day."},monitoring:"Expect defervescence by day 5-7; if no improvement by day 7-10, verify susceptibilities"},next:"typhoid-disposition",summary:"XDR: Azithromycin 1g day 1 → 500mg daily × 6 days; defervescence expected by day 5-7"},{id:"typhoid-mdr-treatment",type:"info",module:3,title:"MDR Typhoid Treatment — Ceftriaxone or Azithromycin",body:`**For uncomplicated MDR typhoid (India, Bangladesh, Africa, Latin America):** [4][8][9]

**First-Line Options:**

**[Ceftriaxone](#/drug/ceftriaxone/typhoid):**
• Adults: 2g IV once daily × 5-7 days, then transition to oral azithromycin to complete 7-14 days
• Pediatric: 50-100mg/kg/day IV (max 4g)
• Mean defervescence: 5-7 days

**OR [Azithromycin](#/drug/azithromycin/typhoid):**
• Adults: 1g PO day 1, then 500mg PO daily × 6 days (7 days total)
• Pediatric: 20mg/kg/day PO daily × 7 days
• Can be used as monotherapy for outpatients

**AVOID:**
• Fluoroquinolones (ciprofloxacin, levofloxacin) — >70% resistant
• Ampicillin, chloramphenicol, TMP-SMX — MDR global

**Treatment Duration:**
• Uncomplicated: 7 days total
• May need IV→oral stepdown

**If defervescence delayed (>7 days):**
• Verify susceptibilities from culture
• Consider switching agents or combination therapy`,citation:[4,8,9],calculatorLinks:[{id:"typhoid-antibiotic-dosing",label:"Antibiotic Dosing"}],treatment:{firstLine:{drug:"Ceftriaxone",dose:"2g IV once daily",route:"IV",frequency:"Daily",duration:"5-7 days IV, then oral azithromycin to complete 7-14 days",notes:"First-line for MDR typhoid. Transition to oral when clinically improved."},alternative:{drug:"Azithromycin",dose:"1g PO day 1, then 500mg PO daily",route:"PO",frequency:"Daily",duration:"7 days total",notes:"Alternative first-line. Can be used for outpatient management."},monitoring:"Expect defervescence by day 5-7; culture susceptibilities guide therapy adjustments"},next:"typhoid-disposition",summary:"MDR: Ceftriaxone 2g IV daily OR Azithromycin PO; avoid fluoroquinolones"},{id:"typhoid-complicated-tx",type:"info",module:3,title:"Complicated/Severe Typhoid Treatment",body:`**Complicated typhoid requires IV antibiotics, admission, and close monitoring.** [4][8][9]

**For severe typhoid from Pakistan/Iraq (XDR risk):**
• **[Meropenem](#/drug/meropenem/typhoid)** 1g IV q8h (or 20mg/kg IV q8h peds)
• Duration: 10-14 days
• Mean defervescence: 6.7 days
• Consider adding azithromycin for dual coverage

**For severe typhoid from other endemic regions:**
• **[Ceftriaxone](#/drug/ceftriaxone/typhoid)** 2g IV q12-24h (total 2-4g/day)
• Duration: 10-14 days
• If no response: escalate to meropenem

**Adjunctive therapy for encephalopathy:**
• **[Dexamethasone](#/drug/dexamethasone/typhoid)** 3mg/kg IV loading, then 1mg/kg IV q6h × 48h (4 days total)
• Reduces mortality in severe cases with altered mental status [10]
• Only use if NO suspicion of intestinal perforation

**Supportive care:**
• IV fluid resuscitation
• Correct electrolyte abnormalities
• NPO if perforation suspected
• Blood transfusion if GI hemorrhage
• Surgical consult for perforation`,citation:[4,8,9,10],treatment:{firstLine:{drug:"Meropenem",dose:"1g IV q8h (adults) or 20mg/kg IV q8h (peds)",route:"IV",frequency:"Every 8 hours",duration:"10-14 days",notes:"First-line for severe XDR typhoid. Consider adding azithromycin."},alternative:{drug:"Ceftriaxone",dose:"2g IV q12-24h (total 2-4g/day)",route:"IV",frequency:"q12-24h",duration:"10-14 days",notes:"For severe non-XDR typhoid. Escalate to meropenem if no response."},monitoring:"ICU admission for shock/encephalopathy; daily labs; surgical consult if perforation suspected"},next:"typhoid-complications",summary:"Severe XDR: Meropenem IV; severe non-XDR: Ceftriaxone IV; dexamethasone for encephalopathy",safetyLevel:"critical"},{id:"typhoid-complications",type:"question",module:4,title:"Complications — Week 2-3",body:`**Complications occur in 10-15% of hospitalized patients, typically weeks 2-3.** [1][2][11]

**Major Complications:**

**Intestinal Perforation (TIP):**
• Occurs ~day 14 of untreated illness
• Necrosis of Peyer's patches → ulceration → perforation
• Sudden severe abdominal pain, peritoneal signs, rapid deterioration
• Mortality: 5-20%

**GI Hemorrhage:**
• Source: Terminal ileum ulcers, ileocecal valve, colon
• Massive bleeding from eroded vessels
• Melena or bright red blood per rectum

**Typhoid Encephalopathy:**
• Delirium in 25% of hospitalized cases
• Blood-brain barrier disruption from typhoid toxin
• Risk factors: age >50, dehydration, elevated WBC

**Other:**
• Myocarditis (arrhythmias, heart failure)
• Hepatitis, cholecystitis
• Acute kidney injury
• DIC (rare, high mortality)

Does the patient have evidence of complications?`,citation:[1,2,11],options:[{label:"Intestinal Perforation",description:"Sudden severe abdominal pain, peritoneal signs",next:"typhoid-perforation",urgency:"critical"},{label:"GI Hemorrhage",description:"Melena, BRBPR, hemodynamic instability",next:"typhoid-hemorrhage",urgency:"critical"},{label:"Encephalopathy / Delirium",description:"Altered mental status, confusion, psychosis",next:"typhoid-encephalopathy",urgency:"urgent"},{label:"No Complications",description:"Proceed to disposition",next:"typhoid-disposition"}],summary:"Complications week 2-3: perforation, hemorrhage, encephalopathy — each requires specific management"},{id:"typhoid-perforation",type:"result",module:4,title:"Intestinal Perforation",body:`**Typhoid intestinal perforation is a surgical emergency.** [11][12]

**Pathophysiology:**
• Necrosis of Peyer's patches in terminal ileum
• Ulceration progresses to full-thickness perforation
• Typically occurs day 10-14 of untreated illness
• Multiple perforations in 30% of cases

**Presentation:**
• Sudden severe abdominal pain (may initially localize to RLQ)
• Abdominal rigidity, rebound tenderness
• Rapid clinical deterioration
• Free air on imaging

**Immediate Management:**
1. **NPO, NG tube decompression**
2. **IV fluid resuscitation**
3. **Broad-spectrum antibiotics** — add anaerobic coverage:
   • Continue meropenem (already covers anaerobes) OR
   • Add metronidazole 500mg IV q8h to ceftriaxone
4. **STAT surgical consult** — operative repair required
5. **CT abdomen** if stable; skip if unstable

**Mortality:** 5-20% (higher in resource-limited settings)`,recommendation:"Surgical emergency — NPO, IV fluids, broad-spectrum antibiotics with anaerobic coverage, immediate surgical consult.",confidence:"recommended",citation:[11,12],summary:"Perforation = surgical emergency — NPO, fluids, anaerobic coverage, immediate OR consult",safetyLevel:"critical"},{id:"typhoid-hemorrhage",type:"result",module:4,title:"GI Hemorrhage",body:`**GI hemorrhage complicates ~12% of severe typhoid cases.** [11][12]

**Source:**
• Terminal ileum ulcers (100%)
• Ileocecal valve (57%)
• Colon (29-43%)
• Erosion of blood vessels adjacent to necrotic Peyer's patches

**Presentation:**
• Melena or bright red blood per rectum
• Hemodynamic instability
• Falling hemoglobin

**Management:**
1. **Two large-bore IVs, type and screen**
2. **IV fluid resuscitation**
3. **Transfusion protocol** — activate MTP if massive hemorrhage
4. **NPO**
5. **GI consultation** — endoscopy may be needed if bleeding persists
6. **Continue antibiotics** — essential for source control
7. **Surgical consult** if uncontrolled bleeding or concurrent perforation

**Prognosis:**
• Most hemorrhages are self-limited with supportive care
• Massive hemorrhage rare but can be fatal
• Concurrent perforation worsens prognosis`,recommendation:"Resuscitation, transfusion if needed, NPO, GI consult. Continue antibiotics. Surgery if uncontrolled.",confidence:"recommended",citation:[11,12],summary:"GI hemorrhage: IV access, transfuse, NPO, GI consult — most self-limited but can be massive",safetyLevel:"critical"},{id:"typhoid-encephalopathy",type:"info",module:4,title:"Typhoid Encephalopathy",body:`**Typhoid encephalopathy (typhoid state) occurs in ~25% of hospitalized cases.** [10][11]

**Pathophysiology:**
• Blood-brain barrier disruption from typhoid toxin
• Direct CNS invasion uncommon but can cause meningitis

**Risk Factors:**
• Age >50 years
• Delayed treatment
• Dehydration
• High Widal titers (if obtained)
• Elevated WBC (uncommon in typhoid)

**Presentation:**
• Muttering delirium (picking at bedclothes)
• Disorientation, confusion
• Psychosis (rare)
• Coma (severe cases)
• Ataxia (rare in adults)

**Adjunctive Dexamethasone:** [10]
• **Loading:** 3mg/kg IV × 1
• **Maintenance:** 1mg/kg IV q6h × 48h (total 4 days)
• Shown to reduce mortality in severe cases with altered mental status
• **Contraindication:** Suspected intestinal perforation (steroids mask peritoneal signs)

**Monitoring:**
• ICU admission recommended
• Frequent neuro checks
• Supportive care: hydration, temperature control`,citation:[10,11],treatment:{firstLine:{drug:"Dexamethasone",dose:"3mg/kg IV load, then 1mg/kg IV q6h",route:"IV",frequency:"q6h after loading dose",duration:"48 hours (total 4 days treatment)",notes:"For severe encephalopathy only. Do NOT use if perforation suspected."},monitoring:"ICU admission; frequent neuro checks; watch for signs of perforation (abdominal pain)"},next:"typhoid-admit",summary:"Encephalopathy: Dexamethasone 3mg/kg load → 1mg/kg q6h × 48h reduces mortality; avoid if perforation suspected"},{id:"typhoid-disposition",type:"question",module:5,title:"Disposition",body:`**Determine appropriate disposition based on severity and reliability of follow-up.** [1][2][8]

Most uncomplicated typhoid can be managed as outpatient with oral azithromycin if:
• Hemodynamically stable
• Tolerating oral medications
• No complications
• Reliable follow-up available
• Able to return if symptoms worsen`,citation:[1,2,8],options:[{label:"Discharge — Outpatient",description:"Stable, uncomplicated, tolerating PO, reliable follow-up",next:"typhoid-discharge"},{label:"Admit — Inpatient",description:"Complicated, unable to take PO, unreliable follow-up, or severe",next:"typhoid-admit"}],summary:"Uncomplicated + stable + reliable follow-up = outpatient; otherwise admit"},{id:"typhoid-discharge",type:"result",module:5,title:"Discharge — Outpatient Management",body:`**Discharge criteria met — outpatient treatment appropriate.** [1][2][8]

**Discharge Medications:**
• **[Azithromycin](#/drug/azithromycin/typhoid)** 1g PO day 1 (taken in ED), then 500mg PO daily × 6 more days
• Consider antiemetic if nausea
• Encourage oral hydration

**Patient Instructions:**
• Complete full 7-day antibiotic course — do NOT stop early
• Rest; avoid strenuous activity
• Return for: high fever unresponsive to antipyretics, severe abdominal pain, bloody stool, confusion, inability to keep medications down
• Food/water precautions for future travel

**Follow-Up:**
• Primary care or infectious disease in 2-3 days
• Repeat if fever persists beyond day 7
• Stool cultures × 3 to document clearance (public health requirement in some areas)

**Public Health:**
• Typhoid is a reportable disease in the US
• Health department notification required
• Food handlers require documented clearance`,recommendation:"Discharge on azithromycin × 7 days. Follow-up in 2-3 days. Return precautions for severe abdominal pain, bleeding, or confusion.",confidence:"recommended",citation:[1,2,8],treatment:{firstLine:{drug:"Azithromycin",dose:"1g PO day 1 (in ED), then 500mg PO daily",route:"PO",frequency:"Daily",duration:"7 days total",notes:"Complete full course. Return if fever persists >7 days or new complications."},monitoring:"Follow-up in 2-3 days; stool cultures × 3 to document clearance if food handler"},summary:"Azithromycin 1g then 500mg daily × 6d; follow-up 2-3 days; return for abdominal pain/bleeding/confusion"},{id:"typhoid-admit",type:"result",module:5,title:"Admit — Inpatient Management",body:`**Admission criteria met — inpatient treatment required.** [1][2][8]

**Admission Indications:**
• Altered mental status or encephalopathy
• Hemodynamic instability
• Signs of sepsis or septic shock
• GI bleeding or suspected perforation
• Unable to tolerate oral medications
• Severe dehydration
• Immunocompromised patient
• Age >50 or very young children
• Unreliable outpatient follow-up

**Inpatient Management:**
• IV antibiotics based on region (see treatment nodes)
• IV fluid resuscitation
• Enteric precautions (stool isolation)
• Daily labs: CBC, BMP, LFTs
• Monitor for complications (week 2-3 highest risk)
• Infectious disease consultation recommended

**Step-Down Criteria:**
• Afebrile × 24-48h
• Tolerating oral medications
• No signs of complications
• Transition to oral azithromycin to complete course

**Duration:**
• Uncomplicated: 7 days total
• Complicated: 10-14 days`,recommendation:"Admit for IV antibiotics, hydration, and monitoring. ID consult recommended. Watch for complications weeks 2-3.",confidence:"recommended",citation:[1,2,8],summary:"Admit: IV antibiotics, fluids, enteric precautions, ID consult; monitor for perforation/hemorrhage/encephalopathy"},{id:"typhoid-prevention",type:"info",module:6,title:"Prevention & Vaccination Counseling",body:`**Counsel patients on prevention for future travel to endemic areas.** [1][2][13]

**Vaccination:**

| Vaccine | Route | Age | Schedule | Booster |
|---------|-------|-----|----------|----------|
| **Typhim Vi** (ViCPS) | IM | ≥2 years | 1 dose ≥2 weeks before travel | Every 2 years |
| **Vivotif** (Ty21a) | PO | ≥6 years | 4 capsules every other day | Every 5 years |

**Vaccine Effectiveness:**
• 50-80% protective (not 100%)
• Typhoid conjugate vaccine (TCV): 97% effective against XDR in Pakistan

**Who Should Be Vaccinated:**
• All travelers to endemic regions (especially South Asia)
• Travelers visiting friends/relatives in endemic areas
• Laboratory workers handling *S. Typhi*
• Close contacts of chronic carriers

**Food/Water Precautions:**
• "Boil it, cook it, peel it, or forget it"
• Avoid ice, tap water, raw vegetables, street food
• Bottled water with intact seal
• Hot, thoroughly cooked food

**Important Counseling Point:**
• Vaccination does NOT eliminate risk — still need food/water precautions
• No antibiotic prophylaxis recommended (poor efficacy, promotes resistance)`,citation:[1,2,13],next:"typhoid-relapse",summary:"Vaccinate travelers to endemic areas (50-80% effective); food/water precautions essential — vaccination alone not sufficient"},{id:"typhoid-relapse",type:"info",module:6,title:"Relapse & Chronic Carriage",body:`**Relapse and chronic carriage are important long-term considerations.** [1][2]

**Relapse:**
• Occurs in ~10% of inadequately treated patients
• Typically 1-3 weeks after apparent recovery
• Usually milder than initial illness
• Risk factors: short treatment course, poor compliance
• Treatment: Repeat full antibiotic course

**Chronic Carriage:**
• 1-4% of infected persons become chronic carriers
• Shed *S. Typhi* in stool for >1 year
• Often asymptomatic
• Public health concern — can transmit to others
• Risk factors: gallbladder disease (gallstones harbor bacteria)

**Carriage Treatment:**
• Prolonged antibiotics (ciprofloxacin × 28 days if susceptible)
• Cholecystectomy may be required if gallstones present and antibiotics fail

**Documentation of Clearance:**
• Stool cultures × 3 (24h apart) after completing therapy
• Required for food handlers in many jurisdictions
• Report to local public health department`,citation:[1,2],summary:"10% relapse if undertreated; 1-4% become chronic carriers; stool cultures × 3 to document clearance"}],b=["Recognition & Travel History","Diagnosis","Treatment","Complications","Disposition","Prevention"],c=[{text:"Travel history drives empiric therapy — Pakistan/Iraq = XDR (use azithromycin, NOT ceftriaxone)",nodeId:"typhoid-start"},{text:"Blood cultures BEFORE antibiotics — gold standard (60-80% sensitive week 1)",nodeId:"typhoid-diagnosis"},{text:"AVOID fluoroquinolones empirically — >70% resistance in US cases",nodeId:"typhoid-uncomplicated-tx"},{text:"Widal test is unreliable — do NOT use for acute diagnosis",nodeId:"typhoid-widal-warning"},{text:"Watch for complications weeks 2-3: perforation, hemorrhage, encephalopathy",nodeId:"typhoid-complications"},{text:"Dexamethasone 3mg/kg for severe encephalopathy — reduces mortality",nodeId:"typhoid-encephalopathy"}],d=[{num:1,text:"CDC Yellow Book 2026 — Typhoid and Paratyphoid Fever."},{num:2,text:"CDC Clinical Guidance — Typhoid Fever. Updated 2025."},{num:3,text:"Klemm EJ, et al. Emergence of XDR Salmonella Typhi. mBio. 2018;9(1):e00105-18."},{num:4,text:"Chatham-Stephens K, et al. XDR Typhoid in Travelers from Pakistan. MMWR. 2019;68(1):11-13."},{num:5,text:"Typhoid Fever — StatPearls / NCBI. Updated 2024."},{num:6,text:"Parry CM, et al. Typhoid fever. N Engl J Med. 2002;347(22):1770-82."},{num:7,text:"Olopoenia LA, King AL. Widal test limitations. Postgrad Med J. 2000;76(892):80-4."},{num:8,text:"Crump JA, et al. Invasive Salmonella Infections. Clin Microbiol Rev. 2015;28(4):901-37."},{num:9,text:"Treatment of Enteric Fever with Cephalosporins: Systematic Review. PMC. 2022."},{num:10,text:"Hoffman SL, et al. Dexamethasone in severe typhoid. N Engl J Med. 1984;310(2):82-8."},{num:11,text:"Azmatullah A, et al. Typhoid intestinal perforation. Trans R Soc Trop Med Hyg. 2015."},{num:12,text:"MSF Medical Guidelines — Enteric Fevers. 2024."},{num:13,text:"CDC — Typhoid Vaccination Information. Updated 2025."}];export{a as TYPHOID_FEVER_NODES,b as TYPHOID_FEVER_MODULE_LABELS,c as TYPHOID_FEVER_CRITICAL_ACTIONS,d as TYPHOID_FEVER_CITATIONS};
