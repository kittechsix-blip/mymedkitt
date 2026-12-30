import"./shared-yfkerqfw.js";var b=[{text:"Classic FUO: T ≥38.3°C (101°F) on multiple occasions, ≥3 weeks duration, diagnosis uncertain after initial workup",nodeId:"fuo-start"},{text:"TRAVEL HISTORY IS CRITICAL: Malaria is life-threatening and must be ruled out in ANY traveler to endemic area within 1 year",nodeId:"fuo-travel"},{text:"P. falciparum malaria can progress to death within 24-36 hours — treat as medical emergency",nodeId:"fuo-travel-malaria"},{text:"FDG-PET/CT has 50-70% diagnostic yield in FUO — consider early if initial workup negative",nodeId:"fuo-advanced"},{text:"Drug fever accounts for 3-7% of FUO — review ALL medications including OTCs and supplements",nodeId:"fuo-drug-fever"},{text:"Adult Still disease: quotidian fever spikes, salmon-colored rash, arthritis, ferritin >10,000",nodeId:"fuo-autoimmune"},{text:"Giant cell arteritis (GCA): Consider in all patients >50 years with FUO — ESR/CRP, temporal artery biopsy",nodeId:"fuo-autoimmune"},{text:"TB remains a leading infectious cause of FUO worldwide — maintain high index of suspicion",nodeId:"fuo-infection"}],a=[{id:"fuo-start",type:"info",module:1,title:"Fever of Unknown Origin",body:`**Classic FUO Definition (Petersdorf 1961, modified Durack 1991):**

• Temperature ≥38.3°C (101°F) on multiple occasions
• Duration ≥3 weeks
• Diagnosis uncertain after initial evaluation

**REFERENCES**
• [FUO Diagnostic Criteria](#/info/fuo-criteria)
• [Initial Workup Checklist](#/info/fuo-initial-workup)
• [Travel-Associated Diseases](#/info/fuo-travel-diseases)
• [Drug Fever Culprits](#/info/fuo-drug-fever)
• [FUO by Category](#/info/fuo-categories)

**Four Categories of FUO:**
1. **Classic FUO** — immunocompetent outpatient
2. **Nosocomial FUO** — hospitalized ≥24h, fever develops ≥3 days
3. **Neutropenic FUO** — ANC <500, fever ≥3 days
4. **HIV-associated FUO** — confirmed HIV, fever ≥4 weeks

New fever, not yet 3 weeks: [Fever hub](#/tree/fever-hub).`,citation:[1,2],next:"fuo-category",summary:"Classic FUO: T ≥38.3°C, ≥3 weeks, uncertain diagnosis after initial workup; four categories based on host status"},{id:"fuo-category",type:"question",module:1,title:"FUO Category",body:"Select the FUO category based on clinical context:",citation:[1,2],options:[{label:"Classic FUO",description:"Immunocompetent, outpatient or early admission",next:"fuo-travel"},{label:"Nosocomial FUO",description:"Hospitalized ≥24h before fever onset, fever ≥3 days",next:"fuo-nosocomial"},{label:"Neutropenic FUO",description:"ANC <500/µL, fever ≥3 days despite antibiotics",next:"fuo-neutropenic"},{label:"HIV-associated FUO",description:"Confirmed HIV infection, fever ≥4 weeks",next:"fuo-hiv"}],summary:"Categorize FUO: classic (immunocompetent), nosocomial (hospital-acquired), neutropenic (ANC<500), HIV-associated"},{id:"fuo-travel",type:"question",module:2,title:"Travel History",body:`**CRITICAL: Travel history guides initial workup.**

Has the patient traveled to an endemic area within the past year?

See [Travel-Associated Diseases by Region](#/info/fuo-travel-diseases) for geographic guidance.`,citation:[3,4],options:[{label:"Recent travel to malaria-endemic area",description:"Sub-Saharan Africa, SE Asia, South America, etc.",next:"fuo-travel-malaria",urgency:"critical"},{label:"Recent travel to other endemic area",description:"Tropical/subtropical travel without malaria exposure",next:"fuo-travel-other",urgency:"urgent"},{label:"No significant travel history",description:"Domestic travel only or no travel",next:"fuo-no-travel"}],summary:"Travel history is critical — malaria-endemic travel requires urgent blood smear; other endemic travel guides specific testing"},{id:"fuo-travel-malaria",type:"info",module:2,title:"URGENT: Rule Out Malaria",body:`**MALARIA IS A MEDICAL EMERGENCY**

P. falciparum can progress to death within 24-36 hours in a malaria-naive patient.

**IMMEDIATE WORKUP:**
• **Thick and thin blood smears** — gold standard
• **Rapid diagnostic test (RDT)** — if smear delayed
• **Repeat smears q12-24h x 3** if initial negative and suspicion high

**EMPIRIC TREATMENT** if:
• Unable to obtain smear within 2 hours
• High clinical suspicion + hemodynamic instability
• Severe disease features present

**NOTE:** Chemoprophylaxis does NOT exclude malaria — breakthrough infections occur.

See [Malaria Treatment](#/drug/artemether-lumefantrine) and **Severe Malaria**`,citation:[3,4,5],next:"fuo-travel-workup",safetyLevel:"critical",summary:"P. falciparum can kill in 24-36h; thick/thin smears STAT; empiric treatment if unable to obtain smear or hemodynamically unstable"},{id:"fuo-travel-other",type:"info",module:2,title:"Travel-Associated Fever Workup",body:`**Consider based on travel region and incubation period:**

**SHORT INCUBATION (<2 weeks):**
• Dengue, Chikungunya, Zika (arboviruses)
• Travelers diarrhea / Enteric pathogens
• Influenza, COVID-19
• Rickettsial diseases

**MEDIUM INCUBATION (2-6 weeks):**
• Typhoid/Paratyphoid fever
• Malaria (esp. P. vivax, P. ovale)
• Hepatitis A, E
• Acute HIV seroconversion
• Leptospirosis

**LONG INCUBATION (>6 weeks):**
• Tuberculosis
• Visceral leishmaniasis
• Amoebic liver abscess
• Brucellosis

See [Travel-Associated Diseases](#/info/fuo-travel-diseases) for complete list.`,citation:[3,4],next:"fuo-travel-workup",summary:"Incubation period guides differential: <2wk = dengue/enteric; 2-6wk = typhoid/malaria/hepatitis; >6wk = TB/leishmania/abscess"},{id:"fuo-travel-workup",type:"info",module:3,title:"Travel-Related FUO Workup",body:`**INITIAL LABS:**
• CBC with differential (eosinophilia → parasites)
• CMP, LFTs
• Blood cultures x 2
• Thick and thin blood smears for malaria
• Urinalysis + urine culture

**DIRECTED TESTING:**
• **Dengue:** NS1 antigen (acute), IgM/IgG serology
• **Typhoid:** Blood cultures (gold standard), stool culture
• **Hepatitis:** HAV IgM, HBV panel, HCV Ab
• **Rickettsial:** Serology (often retrospective)
• **Leptospirosis:** IgM serology, PCR
• **Brucellosis:** Blood cultures (prolonged incubation), serology

**IMAGING:**
• CXR (TB, pneumonia)
• Abdominal US or CT (abscess, hepatosplenomegaly)

**WHEN TO CONSULT ID/TRAVEL MEDICINE:**
• Severe illness, hemodynamic instability
• Hemorrhagic symptoms
• Diagnostic uncertainty
• Exotic or rare pathogens suspected`,citation:[3,4,5],next:"fuo-travel-result",summary:"Travel FUO: CBC, CMP, blood cultures, malaria smears, UA; directed testing based on region + incubation; consult ID if severe"},{id:"fuo-travel-result",type:"question",module:3,title:"Travel Workup Results",body:"What did the travel-focused workup reveal?",citation:[3,4],options:[{label:"Diagnosis established",description:"Specific pathogen or source identified",next:"fuo-travel-dx"},{label:"Workup negative, fever persists",description:"Continue to standard FUO workup",next:"fuo-no-travel"}],summary:"If travel workup positive → targeted treatment; if negative → proceed to standard FUO evaluation"},{id:"fuo-travel-dx",type:"result",module:6,title:"Travel-Associated Diagnosis",body:`**Diagnosis established from travel-focused workup.**

**COMMON DIAGNOSES:**

• **Malaria:** See [Malaria Treatment](#/drug/artemether-lumefantrine)
• **Dengue:** Supportive care, monitor for warning signs
• **Typhoid:** [Fluoroquinolone](#/drug/ciprofloxacin) or [Azithromycin](#/drug/azithromycin) or [Ceftriaxone](#/drug/ceftriaxone)
• **Rickettsial:** [Doxycycline](#/drug/doxycycline) 100mg BID
• **Leptospirosis:** [Doxycycline](#/drug/doxycycline) or [Ceftriaxone](#/drug/ceftriaxone)
• **Brucellosis:** [Doxycycline](#/drug/doxycycline) + [Gentamicin](#/drug/gentamicin) or rifampin

**DISPOSITION:**
• Admit if hemodynamically unstable, severe disease, or requires IV therapy
• Outpatient if mild disease with reliable follow-up
• ID consult for complex or exotic pathogens`,recommendation:"Treat based on specific diagnosis. Admit if severe or unstable. ID consult for complex cases.",confidence:"definitive",citation:[3,4,5]},{id:"fuo-no-travel",type:"info",module:3,title:"Initial FUO Workup",body:`**COMPREHENSIVE HISTORY:**
• Duration, pattern, and degree of fever
• ALL medications (including OTCs, supplements, herbals)
• Occupational/animal exposures
• Sexual history, HIV risk factors
• Family history (familial Mediterranean fever, etc.)
• Prior surgeries, implants, devices

**INITIAL LABORATORY STUDIES:**
• CBC with differential
• CMP, LFTs
• ESR, CRP (inflammatory markers)
• Blood cultures x 2-3 sets
• Urinalysis + urine culture
• LDH, ferritin
• HIV serology (if not recently tested)
• ANA, RF (if autoimmune suspected)

**INITIAL IMAGING:**
• Chest X-ray
• Abdominal ultrasound or CT

See [Initial Workup Checklist](#/info/fuo-initial-workup) for complete list.`,citation:[1,2,6],next:"fuo-initial-result",summary:"Initial FUO workup: comprehensive history (meds, exposures, devices), CBC/CMP/ESR/CRP/ferritin, blood cultures x3, UA, CXR, abdominal imaging"},{id:"fuo-initial-result",type:"question",module:3,title:"Initial Workup Results",body:"What did the initial FUO workup reveal?",citation:[1,2],options:[{label:"Diagnosis established",description:"Specific etiology identified",next:"fuo-dx-found"},{label:"Clues but no diagnosis",description:"Abnormal findings guide further testing",next:"fuo-clues"},{label:"No localizing signs, workup negative",description:"Proceed to advanced diagnostics",next:"fuo-advanced"}],summary:"Initial workup result triage: diagnosis found → treat; clues present → directed workup; negative → advanced diagnostics"},{id:"fuo-clues",type:"question",module:4,title:"Follow the Clues",body:"Which abnormality or clinical finding is present?",citation:[1,2,6],options:[{label:"Elevated inflammatory markers (ESR/CRP)",description:"ESR >100 or markedly elevated CRP",next:"fuo-high-esr"},{label:"Lymphadenopathy or splenomegaly",description:"Palpable nodes or enlarged spleen on imaging",next:"fuo-lymph"},{label:"Hepatic abnormalities",description:"Elevated LFTs, hepatomegaly, or liver lesions",next:"fuo-liver"},{label:"Cardiac murmur or embolic phenomena",description:"New murmur, splinter hemorrhages, Janeway lesions",next:"fuo-endocarditis"},{label:"Rash or skin findings",description:"Any rash, nodules, or cutaneous lesions",next:"fuo-skin"},{label:"Medication history suspicious",description:"Recent new medication or known drug fever culprit",next:"fuo-drug-fever"}],summary:"Follow clues: high ESR → vasculitis/malignancy; adenopathy → lymphoma/TB; liver → abscess/hepatitis; murmur → endocarditis"},{id:"fuo-high-esr",type:"info",module:4,title:"High ESR/CRP Workup",body:`**ESR >100 mm/hr suggests:**
• Giant cell arteritis (GCA) — age >50
• Malignancy (lymphoma, renal cell carcinoma)
• Endocarditis
• Osteomyelitis
• Tuberculosis
• Adult Still disease

**DIRECTED WORKUP:**

**If age >50 years:**
• Temporal artery biopsy (GCA)
• PMR symptoms? (proximal muscle pain/stiffness)

**Markedly elevated ferritin (>10,000):**
• Adult Still disease
• Hemophagocytic lymphohistiocytosis (HLH)

**Consider:**
• Blood cultures (if not already done)
• Echocardiogram (endocarditis)
• CT chest/abdomen/pelvis (malignancy)
• Bone scan or MRI (osteomyelitis)
• Quantiferon/PPD (TB)`,citation:[1,2,7],next:"fuo-advanced",summary:"ESR >100: consider GCA (>50yo), malignancy, endocarditis, osteomyelitis, TB, Still disease; ferritin >10k = Still or HLH"},{id:"fuo-lymph",type:"info",module:4,title:"Lymphadenopathy/Splenomegaly Workup",body:`**DIFFERENTIAL:**
• [Lymphoma](#/tree/new-leukemia-lymphoma) (Hodgkin, Non-Hodgkin)
• Tuberculosis
• Castleman disease
• Kikuchi disease
• Sarcoidosis
• Infectious mononucleosis (EBV, CMV)
• HIV
• Systemic lupus erythematosus

**DIRECTED WORKUP:**
• **Lymph node biopsy** — excisional preferred over FNA
• CT chest/abdomen/pelvis with contrast
• EBV/CMV serologies
• HIV serology
• Quantiferon/PPD
• LDH (lymphoma marker)
• ACE level (sarcoidosis)
• ANA, dsDNA (SLE)

**TISSUE IS THE ISSUE:**
If accessible adenopathy present, proceed to biopsy early.`,citation:[1,2,6],next:"fuo-advanced",summary:"Adenopathy/splenomegaly: lymphoma, TB, Castleman, EBV/CMV, HIV, sarcoid, SLE; excisional lymph node biopsy is key diagnostic step"},{id:"fuo-liver",type:"info",module:4,title:"Hepatic Abnormalities Workup",body:`**DIFFERENTIAL:**
• Hepatic abscess (pyogenic, amoebic)
• Granulomatous hepatitis
• Hepatocellular carcinoma
• Metastatic disease
• Drug-induced liver injury
• Viral hepatitis (HAV, HBV, HCV, EBV, CMV)
• Q fever (Coxiella burnetii)
• Brucellosis

**DIRECTED WORKUP:**
• CT abdomen with contrast or MRI
• Hepatitis panel (HAV IgM, HBV, HCV)
• EBV/CMV serologies
• Blood cultures (prolonged incubation for Brucella)
• Q fever serology
• AFP (hepatocellular carcinoma)
• **Liver biopsy** if lesion accessible and diagnosis unclear

**ABSCESS MANAGEMENT:**
• Pyogenic: aspiration/drainage + antibiotics
• Amoebic: metronidazole ± aspiration if large`,citation:[1,2,6],next:"fuo-advanced",summary:"Liver abnormalities: abscess, granulomatous hepatitis, HCC, viral hepatitis, Q fever, brucellosis; CT/MRI + serologies, consider biopsy"},{id:"fuo-endocarditis",type:"info",module:4,title:"Endocarditis Workup",body:`**Infective endocarditis is a classic cause of FUO.**

**CLINICAL FEATURES:**
• New or changing murmur
• Splinter hemorrhages
• Janeway lesions, Osler nodes
• Petechiae
• Splenomegaly
• Embolic phenomena (stroke, renal infarcts)

**MODIFIED DUKE CRITERIA:**
See **Endocarditis Criteria**

**WORKUP:**
• Blood cultures x 3 sets from separate sites
• **Transthoracic echocardiogram (TTE)** — first line
• **Transesophageal echocardiogram (TEE)** — if TTE negative but suspicion high, or prosthetic valve
• ESR, CRP, RF
• Urinalysis (microscopic hematuria)

**CULTURE-NEGATIVE ENDOCARDITIS:**
• HACEK organisms (fastidious)
• Bartonella, Coxiella, Brucella
• Fungi (Candida, Aspergillus)
• Consider serologies and PCR of valve tissue`,citation:[1,2,8],next:"fuo-advanced",summary:"Endocarditis: blood cultures x3, TTE first then TEE if negative + high suspicion; culture-negative = HACEK, Bartonella, Coxiella"},{id:"fuo-skin",type:"info",module:4,title:"Rash/Skin Findings Workup",body:`**RASH PATTERNS AND DIFFERENTIALS:**

**Maculopapular:**
• Drug reaction
• Viral exanthem
• Secondary syphilis
• Adult Still disease (salmon-colored, evanescent)

**Petechial/Purpuric:**
• Endocarditis
• Meningococcemia
• Rocky Mountain Spotted Fever
• Vasculitis

**Nodules/Erythema nodosum:**
• Sarcoidosis
• Tuberculosis
• Inflammatory bowel disease
• Fungal infections (coccidioidomycosis, histoplasmosis)

**DIRECTED WORKUP:**
• **Skin biopsy** — often diagnostic
• Blood cultures
• RPR/VDRL (syphilis)
• ANA, ANCA (vasculitis)
• Fungal serologies based on exposure`,citation:[1,2],next:"fuo-advanced",summary:"Rash guides diagnosis: maculopapular = drug/viral/Still; petechial = endocarditis/RMSF/vasculitis; nodules = sarcoid/TB/fungal; biopsy early"},{id:"fuo-drug-fever",type:"info",module:4,title:"Drug Fever Evaluation",body:`**Drug fever accounts for 3-7% of FUO cases.**

**COMMON CULPRITS:**
• **Antibiotics:** Beta-lactams (most common), sulfonamides, vancomycin, nitrofurantoin
• **Anticonvulsants:** Phenytoin, carbamazepine
• **Cardiovascular:** Procainamide, quinidine, hydralazine
• **Other:** Allopurinol, heparin, interferon, biologics

**CHARACTERISTICS:**
• Onset: days to weeks after starting drug
• Patient may appear paradoxically well despite fever
• Relative bradycardia common
• Eosinophilia present in ~20%
• Rash in ~20%

**DIAGNOSIS:**
• Diagnosis of exclusion
• Fever typically resolves 48-72h after drug discontinuation
• Re-challenge confirms diagnosis (rarely done)

See [Drug Fever Culprits](#/info/fuo-drug-fever) for complete list.`,citation:[1,2,9],next:"fuo-drug-result",summary:"Drug fever: 3-7% of FUO; beta-lactams most common; patient appears well, relative bradycardia; fever resolves 48-72h after stopping"},{id:"fuo-drug-result",type:"question",module:4,title:"Drug Fever Management",body:"Is there a suspected drug that can be safely discontinued?",citation:[1,2],options:[{label:"Yes — discontinue suspected drug",description:"Stop drug and observe for 48-72h",next:"fuo-drug-dispo"},{label:"No — no clear culprit or cannot stop",description:"Continue FUO workup",next:"fuo-advanced"}],summary:"If drug fever suspected, discontinue culprit and observe for 48-72h defervescence; if not feasible, continue workup"},{id:"fuo-drug-dispo",type:"result",module:6,title:"Drug Fever — Observe After Discontinuation",body:`**Management:**
• Discontinue suspected medication
• Observe for 48-72 hours
• Fever typically resolves within 48-72h (may take up to 5-7 days for some drugs)

**IF FEVER PERSISTS >72 HOURS:**
• Unlikely to be drug fever
• Resume FUO workup

**IF FEVER RESOLVES:**
• Diagnosis confirmed
• Document drug allergy/intolerance
• Substitute alternative medication if needed

**NOTE:** Do not re-challenge patient to confirm diagnosis unless absolutely necessary.`,recommendation:"Discontinue suspected drug. Observe 48-72h. If fever resolves, diagnosis confirmed. If persists, resume FUO workup.",confidence:"recommended",citation:[1,2,9]},{id:"fuo-advanced",type:"info",module:5,title:"Advanced Diagnostic Workup",body:`**When initial workup is non-diagnostic, consider:**

**IMAGING:**
• **FDG-PET/CT** — 50-70% diagnostic yield in FUO
  - Best for occult infection, malignancy, vasculitis
  - Consider early if initial workup negative
• CT chest/abdomen/pelvis with contrast (if not done)
• MRI spine/pelvis (osteomyelitis, abscess)
• Echocardiogram (TTE → TEE if negative)

**TISSUE DIAGNOSIS:**
• Bone marrow biopsy (granulomas, lymphoma, infection)
• Temporal artery biopsy (if age >50, GCA suspected)
• Lymph node biopsy (if adenopathy)
• Liver biopsy (if hepatic abnormalities)

**SEROLOGIES/CULTURES:**
• TB: Quantiferon, sputum AFB, induced sputum
• Fungal: Histoplasma/Blasto/Cocci antigens and serologies
• Q fever, Bartonella, Brucella serologies
• CMV, EBV serologies

See **Advanced FUO Workup** for complete algorithm.`,citation:[1,2,6,10],next:"fuo-advanced-result",summary:"Advanced FUO: FDG-PET/CT (50-70% yield), tissue biopsy (bone marrow, temporal artery, lymph node), TB/fungal/atypical serologies"},{id:"fuo-advanced-result",type:"question",module:5,title:"Advanced Workup Results",body:"What category of disease was identified (or most likely)?",citation:[1,2],options:[{label:"Infection identified",description:"TB, endocarditis, abscess, osteomyelitis, etc.",next:"fuo-infection"},{label:"Malignancy identified",description:"Lymphoma, renal cell carcinoma, etc.",next:"fuo-malignancy"},{label:"Autoimmune/Inflammatory identified",description:"GCA, Still disease, vasculitis, SLE, etc.",next:"fuo-autoimmune"},{label:"Still undiagnosed",description:"No clear etiology despite advanced workup",next:"fuo-undiagnosed"}],summary:"FUO etiologies: infection (~30%), malignancy (~20%), autoimmune (~20%), undiagnosed (~30%)"},{id:"fuo-infection",type:"result",module:6,title:"Infectious Etiology",body:`**COMMON INFECTIOUS CAUSES OF FUO:**

**BACTERIAL:**
• Tuberculosis (most common infectious cause worldwide)
• Endocarditis (especially culture-negative)
• Intra-abdominal abscess
• Osteomyelitis
• Prostatitis (elderly men)
• Dental abscess

**VIRAL:**
• EBV, CMV (prolonged mononucleosis)
• HIV (acute seroconversion or advanced)

**FUNGAL:**
• Histoplasmosis, Coccidioidomycosis (endemic areas)
• Disseminated candidiasis

**PARASITIC:**
• Malaria (travel-related)
• Visceral leishmaniasis
• Toxoplasmosis

**MANAGEMENT:**
• Targeted antimicrobial therapy based on pathogen
• ID consultation for complex or unusual infections
• Source control (drainage of abscess, valve surgery for endocarditis)`,recommendation:"Treat based on specific pathogen identified. ID consultation recommended for complex infections. Source control as indicated.",confidence:"definitive",citation:[1,2,6]},{id:"fuo-malignancy",type:"result",module:6,title:"Malignancy-Related FUO",body:`**MALIGNANCIES ASSOCIATED WITH FUO:**

**HEMATOLOGIC (most common):**
• Lymphoma (Hodgkin and Non-Hodgkin)
• Leukemia (especially AML, CLL)
• Castleman disease
• Myelodysplastic syndrome

**SOLID TUMORS:**
• Renal cell carcinoma (classic FUO cause)
• Hepatocellular carcinoma
• Ovarian cancer
• Atrial myxoma
• Colon cancer (especially with liver metastases)

**FEVER MECHANISM:**
• Tumor necrosis
• Cytokine production (IL-1, IL-6, TNF)
• Superimposed infection
• Paraneoplastic syndrome

**MANAGEMENT:**
• Oncology referral for staging and treatment
• NSAIDs or acetaminophen for symptomatic fever control
• Naproxen test: fever responds to naproxen more than acetaminophen in neoplastic fever (not definitive)`,recommendation:"Oncology referral for definitive diagnosis and treatment. NSAIDs may help control neoplastic fever.",confidence:"definitive",citation:[1,2,6]},{id:"fuo-autoimmune",type:"result",module:6,title:"Autoimmune/Inflammatory FUO",body:`**AUTOIMMUNE/INFLAMMATORY CAUSES OF FUO:**

**VASCULITIS:**
• **Giant Cell Arteritis (GCA)** — age >50, headache, jaw claudication, visual changes
  - ESR often >100, temporal artery biopsy diagnostic
  - Start steroids immediately if vision threatened
• Polyarteritis nodosa
• ANCA-associated vasculitis

**CONNECTIVE TISSUE:**
• **Adult Still Disease** — quotidian fever, salmon rash, arthritis, ferritin >10,000
• Systemic lupus erythematosus
• Rheumatoid arthritis
• Inflammatory myopathy

**GRANULOMATOUS:**
• Sarcoidosis
• Granulomatosis with polyangiitis

**AUTOINFLAMMATORY:**
• Familial Mediterranean fever
• TNF receptor-associated periodic syndrome (TRAPS)
• Schnitzler syndrome

**MANAGEMENT:**
• Rheumatology consultation
• Corticosteroids often first-line for many conditions
• Disease-specific immunomodulatory therapy`,recommendation:"Rheumatology consultation. Corticosteroids often indicated. Start immediately if GCA with visual symptoms.",confidence:"definitive",citation:[1,2,7]},{id:"fuo-undiagnosed",type:"result",module:6,title:"Undiagnosed FUO",body:`**~30% of FUO cases remain undiagnosed despite thorough workup.**

**PROGNOSIS:**
• Generally favorable if patient remains stable
• Many resolve spontaneously over weeks to months
• ~50% eventually diagnosed on long-term follow-up

**MANAGEMENT OPTIONS:**

**1. Watchful Waiting (preferred if stable):**
• Close outpatient follow-up
• Repeat evaluation if new symptoms develop
• Serial inflammatory markers

**2. Empiric Therapy Trial:**
• **NSAIDs** — trial for possible autoimmune/inflammatory
• **Corticosteroids** — only after infection excluded, consider if high suspicion for GCA or Still disease
• **Antibiotics** — generally NOT recommended empirically unless clinical deterioration

**3. Repeat Advanced Imaging:**
• Repeat FDG-PET/CT in 4-6 weeks if initial negative

**RED FLAGS (escalate workup):**
• Clinical deterioration
• Weight loss >10%
• New localizing signs
• Severe cytopenias`,recommendation:"Watchful waiting is appropriate if stable. Close follow-up with repeat evaluation if symptoms change. Avoid empiric steroids until infection excluded.",confidence:"recommended",citation:[1,2,6]},{id:"fuo-nosocomial",type:"info",module:2,title:"Nosocomial FUO",body:`**Definition:** Fever developing ≥3 days after hospital admission in a patient admitted without fever.

**COMMON CAUSES:**
• **Line-related infection** — central lines, peripheral IVs
• **Surgical site infection**
• **Clostridium difficile colitis**
• **Drug fever** (antibiotics very common)
• **UTI** — especially with Foley catheter
• **Pneumonia** — HAP/VAP
• **DVT/PE** — immobility
• **Sinusitis** — NG tube, intubation
• **Decubitus ulcer infection**

**WORKUP:**
• Review all lines, catheters, surgical sites
• Blood cultures from line AND peripheral
• C. diff toxin assay
• Chest X-ray
• Urinalysis and culture
• Lower extremity Doppler if DVT suspected
• CT sinuses if intubated/NG tube

**MANAGEMENT:**
• Remove or replace lines/catheters if possible
• Targeted antibiotics based on culture results
• Stop unnecessary medications`,citation:[1,2],next:"fuo-nosocomial-result",summary:"Nosocomial FUO: lines, surgical sites, C. diff, drug fever, UTI, pneumonia, DVT; culture all sites, consider line removal"},{id:"fuo-nosocomial-result",type:"result",module:6,title:"Nosocomial FUO Disposition",body:`**Management approach:**

• Remove/replace all unnecessary lines and catheters
• Culture all potential sources
• Targeted antibiotics based on culture results
• Discontinue unnecessary medications (drug fever)

**IF SOURCE IDENTIFIED:**
• Treat accordingly
• Source control (line removal, abscess drainage)

**IF NO SOURCE FOUND:**
• Continue surveillance
• Consider CT imaging for occult abscess
• ID consultation`,recommendation:"Systematic evaluation of all devices and medications. Remove unnecessary hardware. Culture-directed therapy.",confidence:"recommended",citation:[1,2]},{id:"fuo-neutropenic",type:"info",module:2,title:"Neutropenic FUO",body:`**Definition:** ANC <500/µL (or expected to fall <500), fever ≥38.3°C single or ≥38°C sustained, fever ≥3 days despite appropriate antibiotics.

**HIGH-RISK FEATURES:**
• Profound neutropenia (ANC <100)
• Prolonged neutropenia (>7 days)
• Hemodynamic instability
• Mucositis
• Pneumonia
• New abdominal pain

**COMMON PATHOGENS:**
• Gram-positive: Staph, Strep, Enterococcus
• Gram-negative: Pseudomonas, E. coli, Klebsiella
• Fungal: Candida, Aspergillus (prolonged neutropenia)

**EMPIRIC THERAPY:**
• **Anti-pseudomonal beta-lactam:** [Cefepime](#/drug/cefepime), [Piperacillin-tazobactam](#/drug/piperacillin-tazobactam/sepsis empiric), or [Meropenem](#/drug/meropenem)
• Add vancomycin if: MRSA risk, severe mucositis, catheter infection, skin/soft tissue infection
• Add antifungal if: fever persists >4-7 days on antibiotics

Open [Febrile Neutropenia](#/tree/febrile-neutropenia)`,citation:[1,2,11],next:"fuo-neutropenic-result",summary:"Neutropenic FUO: empiric anti-pseudomonal therapy (cefepime/pip-tazo/meropenem); add vanco if MRSA risk; antifungal if fever persists 4-7d"},{id:"fuo-neutropenic-result",type:"result",module:6,title:"Neutropenic FUO Disposition",body:`**ALL neutropenic fever patients require:**
• Hospital admission
• Empiric broad-spectrum antibiotics
• Daily assessment

**ESCALATION:**
• Add vancomycin if clinical deterioration, MRSA risk, or catheter concern
• Add antifungal (echinocandin or amphotericin) if fever persists 4-7 days
• Consider CT chest for pulmonary aspergillosis
• Consider G-CSF for prolonged neutropenia

**DURATION:**
• Continue antibiotics until ANC >500 AND afebrile ≥48h
• If source identified, treat for appropriate duration`,recommendation:"Admit all patients. Empiric anti-pseudomonal antibiotics. Escalate if no response. Continue until ANC recovery.",confidence:"definitive",citation:[1,2,11],safetyLevel:"critical"},{id:"fuo-hiv",type:"info",module:2,title:"HIV-Associated FUO",body:`**Definition:** Confirmed HIV, fever ≥38.3°C, duration ≥4 weeks outpatient or ≥3 days inpatient.

**DIFFERENTIAL DEPENDS ON CD4 COUNT:**

**CD4 >200:**
• Similar to immunocompetent hosts
• Bacterial infections, lymphoma

**CD4 <200:**
• **Pneumocystis jirovecii pneumonia (PCP)**
• **Mycobacterium avium complex (MAC)** — CD4 <50
• **Disseminated histoplasmosis/coccidioidomycosis**
• **CMV disease** — CD4 <50
• **Tuberculosis** — any CD4
• **Lymphoma**
• **Kaposi sarcoma**

**WORKUP:**
• CD4 count and HIV viral load
• Blood cultures including mycobacterial
• Chest X-ray, CT chest if abnormal
• Sputum for AFB and PCP (induced if needed)
• Serum cryptococcal antigen
• Histoplasma/Coccidioides antigens
• CMV viral load
• Bone marrow biopsy if disseminated infection suspected`,citation:[1,2,12],next:"fuo-hiv-result",summary:"HIV FUO: CD4 guides differential; <200 = PCP, MAC, fungal; workup includes mycobacterial cultures, fungal antigens, crypto antigen"},{id:"fuo-hiv-result",type:"result",module:6,title:"HIV-Associated FUO Disposition",body:`**Management approach:**

**IF CD4 <200 OR SEVERELY ILL:**
• Admit for expedited workup
• ID consultation mandatory
• Empiric treatment based on clinical presentation

**COMMON EMPIRIC THERAPIES:**
• PCP suspected: TMP-SMX
• MAC suspected: Azithromycin + ethambutol
• TB suspected: RIPE therapy
• Fungal suspected: Amphotericin B or itraconazole

**ALWAYS:**
• Optimize or initiate ART (with ID guidance to avoid IRIS)
• Prophylaxis for opportunistic infections based on CD4
• Close outpatient follow-up if discharged`,recommendation:"ID consultation essential. Empiric therapy guided by CD4 count and clinical presentation. Optimize ART.",confidence:"definitive",citation:[1,2,12]},{id:"fuo-dx-found",type:"result",module:6,title:"Diagnosis Established",body:`**Diagnosis established from FUO workup.**

Treat based on the specific etiology identified:

• **Infection:** Targeted antimicrobial therapy, source control
• **Malignancy:** Oncology referral for staging and treatment
• **Autoimmune/Inflammatory:** Rheumatology referral, immunomodulatory therapy
• **Drug fever:** Discontinue offending agent

**FOLLOW-UP:**
• Ensure clinical response to treatment
• Repeat labs to document improvement
• Monitor for treatment complications`,recommendation:"Targeted treatment based on diagnosis. Appropriate subspecialty referral. Close follow-up to ensure response.",confidence:"definitive",citation:[1,2]}],c=a.length,d=["Definition & Triage","Travel Stratification","Initial Workup","Clue-Directed Workup","Advanced Diagnostics","Specific Etiologies"],e=[{num:1,text:"Haidar G, Singh N. Fever of Unknown Origin. N Engl J Med. 2022;386(5):463-477."},{num:2,text:"Wright WF, Mackowiak PA. Fever of Unknown Origin. StatPearls. Updated 2024."},{num:3,text:"CDC Yellow Book 2024. Fever in the Returned Traveler. CDC Travelers Health."},{num:4,text:"Wilson ME, et al. Fever in Returned Travelers: Results from GeoSentinel. Clin Infect Dis. 2007;44(12):1560-8."},{num:5,text:"Freedman DO, et al. Spectrum of Disease and Relation to Place of Exposure among Ill Returned Travelers. N Engl J Med. 2006;354(2):119-30."},{num:6,text:"Bleeker-Rovers CP, et al. A Prospective Multicenter Study on Fever of Unknown Origin. Medicine (Baltimore). 2007;86(1):26-38."},{num:7,text:"Salvarani C, et al. Polymyalgia Rheumatica and Giant-Cell Arteritis. N Engl J Med. 2002;347(4):261-71."},{num:8,text:"Fowler VG, et al. The 2023 Duke-ISCVID Criteria for Infective Endocarditis: Updating the Modified Duke Criteria. Clin Infect Dis. 2023;77(4):518-526. (Updates 2015 ESC / modified Duke criteria with new microbiology, imaging, and CIED criteria.)"},{num:9,text:"Patel RA, Gallagher JC. Drug Fever. Pharmacotherapy. 2010;30(1):57-69."},{num:10,text:"Defined S, et al. FDG PET in Evaluation of Patients With Fever of Unknown Origin. AJR Am J Roentgenol. 2023;221(4):558-568."},{num:11,text:"Freifeld AG, et al. Clinical Practice Guideline for the Use of Antimicrobial Agents in Neutropenic Patients with Cancer. Clin Infect Dis. 2011;52(4):e56-93."},{num:12,text:"Kaplan JE, et al. Guidelines for Prevention and Treatment of Opportunistic Infections in HIV-Infected Adults. MMWR Recomm Rep. 2009;58(RR-4):1-207."}];export{c as FUO_NODE_COUNT,a as FUO_NODES,d as FUO_MODULE_LABELS,b as FUO_CRITICAL_ACTIONS,e as FUO_CITATIONS};
