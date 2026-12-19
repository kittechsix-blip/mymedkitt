import"./shared-701rcm59.js";var a=[{id:"measles-start",type:"info",module:1,title:"Measles - Clinical Recognition",body:`**Suspect Measles When:**

- Fever (often >104F/40C)
- Classic triad: **Cough, Coryza, Conjunctivitis** (the 3 Cs)
- Maculopapular rash spreading cephalocaudally
- Recent travel or exposure history
- Unvaccinated or under-vaccinated patient

**Prodrome (2-4 days before rash):**
- High fever, malaise
- 3 Cs develop progressively
- Koplik spots (pathognomonic) may appear 1-2 days before rash

**Epidemiology:**
- R0 = 12-18 (extremely contagious)
- 90% attack rate in susceptible household contacts
- Contagious 4 days before to 4 days after rash onset

**IMMEDIATE ACTION:** If measles suspected, initiate **airborne isolation** before further workup.`,citation:[1,2,3],next:"measles-isolation",summary:"Fever + 3 Cs + rash — airborne isolation BEFORE workup"},{id:"measles-isolation",type:"info",module:2,title:"Airborne Isolation Protocol",body:`**IMMEDIATE ISOLATION REQUIRED**

**Room Requirements:**
- Negative-pressure airborne infection isolation room (AIIR)
- Minimum 6 air changes per hour (12 preferred)
- Direct exhaust to outside or HEPA filtration

**PPE for ALL Staff Entering:**
- N95 respirator (fit-tested) or PAPR
- Gown and gloves
- Eye protection if splash risk

**Patient Transport:**
- Patient wears surgical mask
- Minimize transport; notify receiving areas
- Direct route avoiding waiting areas

**Duration:**
- Maintain isolation for **4 days after rash onset** (immunocompetent)
- Immunocompromised: duration of illness

**Public Health:**
- Report to local health department IMMEDIATELY (do not wait for lab confirmation)`,citation:[1,2,4],next:"measles-immunity-check",summary:"AIIR, N95, report health dept IMMEDIATELY",safetyLevel:"critical"},{id:"measles-immunity-check",type:"question",module:2,title:"Assess Presumptive Immunity",body:`**Evidence of Immunity (any ONE):**

- Written documentation of 2 doses MMR vaccine (at least 28 days apart, first dose at age >= 12 months)
- Laboratory evidence of immunity (positive IgG)
- Laboratory confirmation of prior measles
- Birth before 1957 in the US (considered immune due to natural exposure)

Does the patient have evidence of presumptive immunity?`,citation:[1,5],calculatorLinks:[{id:"measles-immunity",label:"Immunity Checklist"}],options:[{label:"Evidence of immunity present",description:"Has documentation of 2 MMR doses, positive IgG, prior disease, or born before 1957",next:"measles-immune-reassess"},{label:"No evidence of immunity / Unknown",description:"Unvaccinated, 1 dose only, or unknown vaccination status",next:"measles-clinical-dx"}],summary:"2 MMR, pos IgG, prior disease, or born before 1957"},{id:"measles-immune-reassess",type:"info",module:2,title:"Consider Alternative Diagnoses",body:`**Patient Has Evidence of Immunity**

Vaccine effectiveness is 93% (1 dose) to 97% (2 doses). Breakthrough measles is rare but possible.

**Alternative Diagnoses to Consider:**
- Drug hypersensitivity reaction (no prodrome, recent drug exposure)
- Roseola infantum (usually <3 years, high fever resolves as rash appears)
- Rubella (milder, lymphadenopathy prominent)
- Parvovirus B19 (slapped cheek appearance)
- Kawasaki disease (in children)
- Scarlet fever (sandpaper rash, strep pharyngitis)

**If Clinical Suspicion Remains High:**
- Maintain isolation pending testing
- Send confirmatory labs (next screen)

Prognosis in vaccinated individuals is typically milder if breakthrough occurs.`,citation:[1,6],next:"measles-clinical-dx",summary:"97% effective — DDx: drug rxn, roseola, rubella",skippable:!0},{id:"measles-clinical-dx",type:"info",module:3,title:"Clinical Diagnosis",body:`**Pathognomonic Finding: Koplik Spots**

- 1-3mm grayish-white papules on erythematous base
- Location: buccal mucosa opposite upper 1st/2nd molars
- "Salt grains on a red background"
- Appear 1-2 days BEFORE rash, disappear 1-2 days AFTER rash
- Present in 60-70% of cases

**Characteristic Rash:**
- Appears ~14 days post-exposure (3-7 days after prodrome)
- Starts on face (hairline, behind ears) and neck
- Spreads cephalocaudally over 24-48 hours to trunk, then extremities (including palms/soles)
- Erythematous macules become papules, may coalesce
- Fades in same order (head first) over 5-7 days
- May leave brownish discoloration and fine desquamation

**Classic Triad at Rash Onset:**
- Cough (harsh, non-productive)
- Coryza (rhinorrhea)
- Conjunctivitis (bilateral, non-purulent)`,images:[{src:"images/measles/koplik-spots.jpg",alt:"Koplik spots on buccal mucosa — irregular white lesions on erythematous base near upper molar",caption:'Koplik spots — pathognomonic for measles; appear 1-2 days before rash. "Salt grains on a red background." (CC BY-SA 4.0)'}],citation:[2,6,7],next:"measles-lab-confirm",summary:"Koplik spots pathognomonic — buccal mucosa before rash"},{id:"measles-lab-confirm",type:"info",module:3,title:"Laboratory Confirmation",body:`**Required for ALL Suspected Cases**

**Serologic Testing:**
- Measles-specific IgM antibody
- Sensitivity 83-89%, specificity 95-99%
- May be negative first 72 hours after rash (false negative)
- Obtain during rash or within 30 days

**RT-PCR Testing (Preferred):**
- Higher early sensitivity (94%), specificity 99%
- Specimens: nasopharyngeal/throat swab AND urine
- Urine + NP swab together improves sensitivity
- Allows genotyping for outbreak investigation

**Specimen Collection:**
- NP or OP swab in viral transport media
- Urine: 50-100mL clean catch
- Collect within 7 days of rash onset (optimal sensitivity)

**Contact your state/local health department for testing coordination.**`,citation:[1,2,8],next:"measles-severity",summary:"PCR preferred early — NP + urine within 7d rash",skippable:!0},{id:"measles-severity",type:"question",module:3,title:"Severity Assessment",body:`**Assess for Severe Measles:**

**High-Risk Populations:**
- Age <5 years (especially <12 months)
- Age >20 years
- Pregnancy
- Immunocompromised (HIV, chemotherapy, transplant)
- Malnutrition or vitamin A deficiency

**Signs of Severe Disease:**
- Respiratory distress or hypoxia
- Altered mental status
- Severe dehydration (unable to drink, decreased UOP)
- High fever refractory to antipyretics
- Superimposed bacterial infection signs

Is this patient HIGH RISK or showing SEVERE disease?`,citation:[1,2,9],options:[{label:"High-risk or severe disease",description:"Young child, adult, immunocompromised, pregnant, or showing severe signs",next:"measles-severe-mgmt",urgency:"urgent"},{label:"Uncomplicated measles",description:"Healthy child/adolescent without severe features",next:"measles-supportive"}],summary:"High risk: <5yo, >20yo, pregnant, immunocompromised"},{id:"measles-severe-mgmt",type:"info",module:4,title:"Severe Measles Management",body:`**Hospitalization Required**

**Supportive Care:**
- IV fluids for dehydration
- Supplemental oxygen PRN (target SpO2 >= 92%)
- Antipyretics for fever control
- Continuous monitoring

**Vitamin A - MANDATORY for Hospitalized Patients:**
- Reduces mortality and pneumonia-specific mortality
- See [Vitamin A Dosing](#/drug/vitamin-a-measles/measles)

**Monitoring:**
- Watch for respiratory deterioration (pneumonia)
- Neurologic status changes (encephalitis)
- Signs of superimposed bacterial infection

**No Specific Antiviral Therapy:**
- Ribavirin has in-vitro activity but lacks clinical data
- Reserved for severe/immunocompromised - infectious disease consult

**Antibiotics:** Only for documented secondary bacterial infection, NOT prophylactic.`,citation:[1,2,4,9],next:"measles-vitamin-a",summary:"Hospitalize — Vitamin A MANDATORY for all inpatients"},{id:"measles-supportive",type:"info",module:4,title:"Uncomplicated Measles - Supportive Care",body:`**Outpatient Management:**

**Supportive Measures:**
- Adequate oral hydration
- Antipyretics (acetaminophen or ibuprofen) for fever/discomfort
- Rest
- Dim lighting if photophobia present

**Vitamin A Supplementation:**
- Consider for all children with measles, even in US
- Especially if: malnutrition risk, recent immigrant, vitamin A deficiency suspected
- See [Vitamin A Dosing](#/drug/vitamin-a-measles/measles)

**What NOT to Give:**
- Antibiotics (unless bacterial superinfection documented)
- Steroids (no benefit, may prolong viral shedding)
- Antivirals (no proven efficacy for outpatient measles)

**Isolation at Home:**
- Strict home isolation for 4 days after rash onset
- Avoid contact with susceptible individuals`,citation:[1,2,4],next:"measles-vitamin-a",summary:"Outpatient: hydration, antipyretics — NO abx or steroids"},{id:"measles-vitamin-a",type:"info",module:4,title:"Vitamin A Therapy",body:`**WHO/AAP Recommended Dosing:**

| Age | Dose | Schedule |
|-----|------|----------|
| <6 months | 50,000 IU PO | Day 1 and Day 2 |
| 6-11 months | 100,000 IU PO | Day 1 and Day 2 |
| >= 12 months | 200,000 IU PO | Day 1 and Day 2 |

**Administration:**
- Give immediately upon diagnosis
- Repeat dose the following day (total 2 doses)
- Give 3rd dose 2-4 weeks later if clinical signs of vitamin A deficiency

**Evidence:**
- 87% reduction in mortality in children <2 years
- 64% reduction in mortality overall (2 doses of 200,000 IU)
- Reduces duration of diarrhea by 2 days, fever by 1 day

**Cautions:**
- Do NOT substitute cod liver oil (variable content, toxicity risk)
- Avoid high-dose vitamin A in pregnancy (teratogenic)
- Overdose risk: hepatotoxicity, CNS effects, bone damage`,citation:[4,9,10],calculatorLinks:[{id:"measles-vitamin-a",label:"Vitamin A Dosing"}],next:"measles-complications",summary:"200,000 IU Day 1+2 — reduces mortality 64%",safetyLevel:"warning"},{id:"measles-complications",type:"question",module:5,title:"Complications Assessment",body:`**Common Complications:**

**Respiratory (most common):**
- Otitis media (7-9% of cases)
- Pneumonia (1 in 20 children) - **leading cause of measles death**
  - Primary viral (giant cell) pneumonia
  - Secondary bacterial pneumonia (S. pneumoniae, S. aureus, H. influenzae)

**Neurologic:**
- Acute encephalitis (1 in 1,000 cases)
  - Onset 3-10 days after rash
  - 25% mortality, 25% permanent neurologic sequelae
- SSPE (subacute sclerosing panencephalitis) - see next screen

**Other:**
- Diarrhea (8% of cases)
- Laryngotracheobronchitis (croup)
- Keratitis (can lead to blindness, especially with vitamin A deficiency)

**Death:** 1-3 per 1,000 cases in developed countries

Is the patient showing signs of complications?`,citation:[1,2,11],options:[{label:"Respiratory complication suspected",description:"New oxygen requirement, respiratory distress, productive cough",next:"measles-pneumonia",urgency:"urgent"},{label:"Neurologic complication suspected",description:"Altered mental status, seizures, focal deficits",next:"measles-encephalitis",urgency:"critical"},{label:"No complications identified",description:"Uncomplicated course",next:"measles-sspe-info"}],summary:"Pneumonia #1 death — encephalitis 1/1000, 25% mortality"},{id:"measles-pneumonia",type:"info",module:5,title:"Measles Pneumonia",body:`**Pneumonia - Leading Cause of Measles Death**

**Types:**
1. **Primary viral (giant cell) pneumonia** - severe, may require ICU
2. **Secondary bacterial pneumonia** - more common, treatable

**Workup:**
- CXR (interstitial infiltrates vs lobar consolidation)
- CBC, procalcitonin
- Blood cultures
- Sputum culture if productive
- Consider respiratory viral panel (co-infection)

**Treatment:**
- Oxygen therapy (target SpO2 >= 92%)
- IV fluids
- Vitamin A (if not already given)
- **Antibiotics for bacterial superinfection:**
  - Cover S. pneumoniae, S. aureus, H. influenzae
  - Ampicillin-sulbactam or ceftriaxone + vancomycin if MRSA concern

**Disposition:**
- Admit to AIIR
- ICU if respiratory failure imminent`,citation:[1,2,9],next:"measles-pep-question",summary:"Abx only documented bacterial superinfection"},{id:"measles-encephalitis",type:"info",module:5,title:"Measles Encephalitis",body:`**Acute Post-Measles Encephalitis**

**Incidence:** 1 in 1,000 cases

**Timing:** 3-10 days after rash onset

**Presentation:**
- Fever recrudescence
- Headache, altered mental status
- Seizures (50%)
- Focal neurologic deficits
- Ataxia

**Workup:**
- CT head (rule out other causes)
- LP (lymphocytic pleocytosis, elevated protein)
- MRI brain (periventricular demyelination)
- EEG (diffuse slowing, epileptiform activity)

**Treatment:**
- Supportive care
- Seizure management
- ICP monitoring if indicated
- No proven specific therapy

**Prognosis:**
- 25% mortality
- 25% permanent neurologic sequelae (hearing loss, cognitive impairment, motor deficits)
- 50% full recovery`,citation:[1,2,11],next:"measles-sspe-info",summary:"3-10d: seizures, AMS — 25% mortality, 25% permanent",safetyLevel:"critical"},{id:"measles-sspe-info",type:"info",module:5,title:"SSPE - Late Complication",body:`**Subacute Sclerosing Panencephalitis (SSPE)**

**A devastating late complication (7-10 years after infection)**

**Incidence:**
- Historical estimate: 1 in 100,000 cases
- More recent data: may be as high as 1 in 609 for infants <15 months
- Higher risk: measles infection at age <2 years

**Pathophysiology:**
- Persistent measles virus infection in CNS
- Progressive inflammatory and neurodegenerative process

**Clinical Course:**
- Stage I: Behavioral changes, cognitive decline
- Stage II: Myoclonic jerks, seizures, dementia
- Stage III: Rigidity, autonomic instability
- Stage IV: Coma, death

**Prognosis:**
- Nearly always fatal within 1-3 years
- No effective treatment

**Prevention:** Only through measles vaccination

*SSPE is caused only by wild-type measles, NOT vaccine strains.*`,citation:[11,12],next:"measles-pep-question",summary:"7-10yrs fatal — vaccination only prevention",skippable:!0},{id:"measles-pep-question",type:"question",module:5,title:"Post-Exposure Prophylaxis",body:`**Identify Exposed Contacts**

Has anyone without evidence of immunity been exposed to this patient?

Exposure = same airspace (room, enclosed area) as infectious patient:
- 4 days before to 4 days after rash onset
- Virus remains airborne for up to 2 hours

**Categories of Exposed Individuals:**
- Healthcare workers
- Household contacts
- Waiting room contacts
- Other hospital patients/visitors

Are there exposed susceptible contacts requiring PEP?`,citation:[1,5],options:[{label:"Yes - PEP needed",description:"Susceptible contacts identified",next:"measles-pep-timing"},{label:"No exposed contacts / All immune",description:"No susceptible exposures identified",next:"measles-public-health"}],summary:"Identify exposed susceptible — virus airborne 2hrs"},{id:"measles-pep-timing",type:"question",module:5,title:"PEP Timing Assessment",body:`**Timing is Critical for PEP Efficacy**

**Window for MMR Vaccine:** Within 72 hours of exposure
**Window for Immune Globulin:** Within 6 days of exposure

How long since exposure occurred?`,citation:[1,5,4],calculatorLinks:[{id:"measles-pep",label:"PEP Decision Tool"}],options:[{label:"Within 72 hours",description:"MMR vaccine may be effective",next:"measles-pep-mmr"},{label:"72 hours - 6 days",description:"Immune globulin indicated",next:"measles-pep-ig"},{label:">6 days since exposure",description:"Outside PEP window",next:"measles-pep-late"}],summary:"MMR 72hrs or IG 6 days — timing determines PEP"},{id:"measles-pep-mmr",type:"info",module:5,title:"PEP with MMR Vaccine",body:`**MMR Vaccine PEP (within 72 hours of exposure)**

**Eligible Patients:**
- Age >= 6 months (off-label 6-11 months during outbreak)
- No contraindications to live vaccine
- Not pregnant
- Not severely immunocompromised

**Dosing:**
- Standard MMR dose subcutaneous
- If age 6-11 months: dose does NOT count toward routine series (revaccinate at 12-15 months)
- If age >= 12 months: counts as first dose

**NOT Eligible for MMR (use IG instead):**
- Infants <6 months
- Pregnant women
- Severely immunocompromised:
  - CD4 <15% (children <=5 years)
  - CD4 <200 or <15% (>5 years)
  - Active chemotherapy
  - Transplant recipients on immunosuppression

**Quarantine:** 21 days from last exposure (whether or not PEP given)`,citation:[1,5],next:"measles-public-health",summary:"MMR >=6mo 72hrs — NOT pregnant, immunocomp, <6mo"},{id:"measles-pep-ig",type:"info",module:5,title:"PEP with Immune Globulin",body:`**Immune Globulin PEP (within 6 days of exposure)**

**Intramuscular IG (IGIM):**
- Dose: 0.5 mL/kg (max 15 mL)
- Indicated for:
  - Infants <6 months of age
  - Infants 6-11 months if >72 hours post-exposure

**Intravenous IG (IVIG):**
- Dose: 400 mg/kg
- Indicated for:
  - Pregnant women (any trimester)
  - Severely immunocompromised patients
  - When IGIM volume would be excessive

**Post-IG Vaccination:**
- Wait 6 months after IGIM before MMR
- Wait 8 months after IVIG before MMR

**Quarantine Duration:**
- Without IG: 21 days from last exposure
- With IG: **28 days** from last exposure (incubation may be prolonged)

**Healthcare Workers:** Exclude from work day 5-21 (or 28 if IG given) after exposure`,citation:[1,4,5],next:"measles-public-health",summary:"IGIM infants, IVIG pregnant/immunocomp within 6 days"},{id:"measles-pep-late",type:"info",module:5,title:"Exposure >6 Days Ago",body:`**Outside PEP Window**

Neither MMR nor IG will prevent infection if >6 days since exposure.

**Management:**
- Educate about symptoms to watch for
- Instruct to self-isolate at first sign of illness
- Provide clear return precautions
- Coordinate with public health for monitoring

**Symptom Watch:**
- Fever, cough, runny nose, red eyes
- Rash starting on face
- Incubation: typically 10-14 days (rash ~14 days post-exposure)

**If Symptoms Develop:**
- Call ahead before presenting to healthcare
- Wear mask
- Inform triage of measles exposure

**Consider MMR vaccination** to protect against future exposures (if not contraindicated).`,citation:[1,5],next:"measles-public-health",summary:"Beyond 6d: neither effective — educate, self-isolate"},{id:"measles-public-health",type:"info",module:6,title:"Public Health Reporting",body:`**MANDATORY IMMEDIATE REPORTING**

Measles is a nationally notifiable disease requiring IMMEDIATE reporting.

**Report to:**
- Local health department (same day)
- State epidemiologist
- CDC via state health department

**Information to Report:**
- Patient demographics
- Vaccination history
- Travel history (2-3 weeks before symptom onset)
- Exposure history
- Contact list for tracing
- Laboratory results (when available)

**Contact Tracing:**
- All contacts from 4 days before rash to present
- Public health will coordinate contact investigation
- Healthcare facility exposure assessment

**Outbreak Definition:** >= 3 cases linked in time and place

**Do NOT wait for lab confirmation to report suspected cases.**`,citation:[1,2],next:"measles-disposition",summary:"MANDATORY reporting — do NOT wait for lab confirm"},{id:"measles-disposition",type:"question",module:6,title:"Disposition Decision",body:`**Admission Criteria:**

- Respiratory compromise or hypoxia
- Severe dehydration (unable to maintain PO)
- Altered mental status or neurologic concerns
- High-risk patient (immunocompromised, pregnant, extremes of age)
- Social concerns (cannot maintain isolation at home)
- Suspected or confirmed complication

**Discharge Criteria:**

- Maintaining adequate hydration
- No respiratory distress
- No high-risk features
- Able to isolate at home
- Reliable follow-up
- Caregiver understands return precautions

What is the appropriate disposition?`,citation:[1,2],options:[{label:"Admit - severe/complicated/high-risk",description:"Meets admission criteria",next:"measles-admit",urgency:"urgent"},{label:"Discharge - uncomplicated",description:"Stable, can isolate at home, reliable follow-up",next:"measles-discharge"}],summary:"Admit respiratory, dehydrated, AMS, high-risk, no isolation"},{id:"measles-admit",type:"result",module:6,title:"Admit to AIIR",body:`**Admission Orders:**

**Isolation:**
- Airborne Infection Isolation Room (AIIR)
- N95/PAPR for all staff entering
- Maintain isolation 4 days after rash onset (longer if immunocompromised)

**Monitoring:**
- Continuous pulse oximetry
- Neuro checks if encephalitis concern
- Strict I/Os

**Treatment:**
- Vitamin A (age-based dosing) Day 1 and Day 2
- IV fluids PRN
- Antipyretics
- Antibiotics only for documented bacterial infection

**Consultations:**
- Infectious disease
- Public health notification
- Pulmonology if pneumonia
- Neurology if encephalitis

**Documentation:**
- Vaccination history
- Travel/exposure history
- Contact list for public health`,recommendation:"Admit to AIIR. Vitamin A, supportive care. ID and public health notification.",confidence:"definitive",citation:[1,2,4,9],summary:"AIIR, Vit A, ID consult, public health — N95 staff"},{id:"measles-discharge",type:"result",module:6,title:"Discharge with Strict Isolation",body:`**Discharge Instructions:**

**Home Isolation - MANDATORY:**
- Strict isolation for **4 days after rash onset**
- Stay in separate room from other household members
- No school, work, public places, or healthcare facilities
- Other household members should be assessed for immunity

**Supportive Care:**
- Plenty of fluids
- Antipyretics for fever
- Rest

**Vitamin A:**
- Consider prescribing age-appropriate dose (2 doses)

**Return Precautions:**
- Difficulty breathing or fast breathing
- Unable to drink or keep fluids down
- Confusion or unusual drowsiness
- Seizure
- Worsening symptoms after initial improvement
- New symptoms (ear pain, productive cough)

**Follow-up:**
- PCP in 2-3 days
- Public health will contact for case investigation

**IMPORTANT:** Call ahead before any healthcare visit - facility must prepare isolation.`,recommendation:"Discharge with 4-day strict home isolation. Return precautions for respiratory distress, dehydration, or neurologic changes.",confidence:"recommended",citation:[1,2],summary:"Home isolation 4d post-rash — no school/work/public"}],b=a.length,c=["Recognition","Isolation","Clinical Assessment","Treatment","Complications & PEP","Disposition"],d=[{text:"AIRBORNE ISOLATION immediately if measles suspected (R0 = 12-18, extremely contagious)",nodeId:"measles-isolation"},{text:"Classic triad: Cough, Coryza, Conjunctivitis (3 Cs) + fever + maculopapular rash",nodeId:"measles-start"},{text:"Koplik spots (white spots on buccal mucosa) are pathognomonic, appear 1-2 days before rash",nodeId:"measles-clinical-dx"},{text:"Measles IgM and PCR (throat/nasopharyngeal swab) for confirmation",nodeId:"measles-lab-confirm"},{text:"Vitamin A 200,000 IU (100,000 IU if <1 year) PO x2 doses (reduces mortality)",nodeId:"measles-vitamin-a"},{text:"Notify Public Health Department immediately (reportable disease)",nodeId:"measles-public-health"},{text:"Post-exposure prophylaxis: MMR within 72h OR IG within 6 days for high-risk contacts",nodeId:"measles-pep-timing"},{text:"Contagious 4 days before to 4 days after rash onset (isolate until day 4 of rash)",nodeId:"measles-isolation"},{text:"Monitor for complications: pneumonia (most common), encephalitis, subacute sclerosing panencephalitis",nodeId:"measles-complications"},{text:"Healthcare workers must have documented immunity (2 MMR doses or positive titers)",nodeId:"measles-immunity-check"}],e=[{num:1,text:"CDC. Clinical Overview of Measles. Updated 2025. https://www.cdc.gov/measles/hcp/clinical-overview/"},{num:2,text:"ACEP Now. I Found Measles. Now What? 2025. https://www.acepnow.com/article/i-found-measles-now-what/"},{num:3,text:"CDC. Healthcare Providers: Stay Alert for Measles Cases. HAN 00522. 2025."},{num:4,text:"WHO. Vitamin A for Treating Measles in Children. Cochrane Database Syst Rev. 2022."},{num:5,text:"AAP Red Book 2024-2027. Measles Chapter. American Academy of Pediatrics."},{num:6,text:"Moss WJ. Measles. Lancet. 2017;390(10111):2490-2502."},{num:7,text:"Koplik H. The Diagnosis of the Invasion of Measles From a Study of the Exanthema as It Appears on the Buccal Mucous Membrane. Arch Pediatr. 1896;13:918-922."},{num:8,text:"CDC. Measles (Rubeola) Diagnostic Testing. Laboratory Guidelines. 2024."},{num:9,text:"Huiming Y, et al. Vitamin A for Treating Measles in Children. Cochrane Database Syst Rev. 2005;(4):CD001479. Updated 2022."},{num:10,text:"WHO/UNICEF. Vitamin A Supplementation in Measles. Joint Statement. 1997, updated 2017."},{num:11,text:"Gutierrez J, et al. Subacute Sclerosing Panencephalitis: An Update. Dev Med Child Neurol. 2010;52(10):901-907."},{num:12,text:"Bellini WJ, et al. Subacute Sclerosing Panencephalitis: More Cases of This Fatal Disease Are Prevented by Measles Immunization than Was Previously Recognized. J Infect Dis. 2005;192(10):1686-1693."}];export{b as MEASLES_NODE_COUNT,a as MEASLES_NODES,c as MEASLES_MODULE_LABELS,d as MEASLES_CRITICAL_ACTIONS,e as MEASLES_CITATIONS};
