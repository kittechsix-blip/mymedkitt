import"./shared-ejajptqh.js";var a=[{id:"bcs-start",type:"question",module:1,title:"Blood Culture Stewardship — Overview",body:`[When to Order Blood Cultures](#/info/bcs-indications)

**The Problem:** Blood cultures are often ordered reflexively. In the ED, 20-25% of all blood cultures are drawn, but many have low diagnostic yield and high contamination rates. [1][2]

**The Cost of False Positives:** [2][3]
• Unnecessary vancomycin and prolonged antibiotic courses
• Longer hospital stays (mean 2-4 extra days)
• Increased healthcare costs ($1,000-$5,000 per false positive)
• Antibiotic resistance from inappropriate therapy

**Key Principle:** Order blood cultures when the *pre-test probability of true bacteremia* exceeds the *contamination rate* (~3%). [1][4]

[Contamination Guide](#/info/bcs-contamination)

What is the clinical scenario?`,citation:[1,2,3,4],options:[{label:"Sepsis / Septic Shock",description:"SIRS criteria + suspected infection, vasopressor need",next:"bcs-sepsis",urgency:"critical"},{label:"Febrile Illness — Evaluate Yield",description:"Fever, infection suspected, stable patient",next:"bcs-fever"},{label:"Specific Infection Source Identified",description:"CAP, UTI, cellulitis, etc.",next:"bcs-source-specific"}],summary:"Order blood cultures when pre-test probability of bacteremia exceeds contamination rate (~3%); false positives cost $1-5K and add 2-4 hospital days"},{id:"bcs-sepsis",type:"info",module:2,title:"Sepsis / Septic Shock — High Yield",body:`**ALWAYS obtain blood cultures before antibiotics in sepsis/septic shock.** [1][5]

**Pre-test probability for bacteremia:** [4][6]
• Severe sepsis: ~38%
• Septic shock: ~69%

**Best Practice:** [1][5]
• **2 sets from 2 separate peripheral sites** (not through indwelling lines — high false positive rate)
• Draw 20-30 mL total (10-15 mL per set)
• **Before antibiotics** when feasible — but do NOT delay antibiotics for culture collection
• Use blood culture diversion device if available (reduces contamination by ~64%) [1]

**Do NOT draw through central lines** unless line infection is suspected — contamination rates significantly higher. [3][7]

[Technique Guide](#/info/bcs-technique)`,citation:[1,3,4,5,6,7],next:"bcs-high-yield-other",safetyLevel:"critical",summary:"2 sets from 2 peripheral sites before antibiotics — septic shock has 69% bacteremia rate; do NOT draw through central lines"},{id:"bcs-high-yield-other",type:"info",module:2,title:"Other High-Yield Indications",body:`**Blood cultures ARE recommended for:** [3][4][5]

**Suspected endocarditis:**
• 3 sets from 3 separate sites over 1-24 hours
• Yield: ~95% with proper technique

**Meningitis/encephalitis:**
• Before or concurrent with LP
• Critical for organism identification

**Osteomyelitis / septic arthritis:**
• Before antibiotics
• Positive in 30-50% of cases

**Healthcare-associated infections:**
• Hospital-acquired pneumonia
• Central line-associated bloodstream infection (CLABSI)
• Surgical site infection

**Pyelonephritis with systemic toxicity:**
• Rigors, hypotension, immunocompromised
• Consider for complicated pyelonephritis (obstruction, catheter)

**Immunocompromised:**
• Febrile neutropenia (ANC <500)
• Solid organ transplant within 1 year
• Active chemotherapy

[High-Yield Quick Reference](#/info/bcs-high-yield)`,citation:[3,4,5],next:"bcs-technique",summary:"High yield: endocarditis (3 sets), meningitis, osteomyelitis, HAP, CLABSI, complicated pyelonephritis, immunocompromised"},{id:"bcs-technique",type:"info",module:2,title:"Optimal Collection Technique",body:`**Volume matters most:** [1][7]
• **20-30 mL total** (10-15 mL per bottle pair)
• Each additional mL increases yield by 3%
• Under-filling is the most common error

**Skin antisepsis:** [1]
• Chlorhexidine/alcohol preferred over povidone-iodine
• Allow to dry before venipuncture
• Reduces contamination by 30-50%

**Diversion devices:** [1]
• Initial ~0.5-1 mL of blood diverted away from culture bottle
• Reduces contamination by average 64%
• Strongly recommended by ASM/IDSA 2024 guidelines

**Site selection:**
• 2 peripheral venipunctures preferred
• If must use line: draw peripheral + line simultaneously, note which is which
• Never draw only from indwelling catheter

**Timing:** [5]
• Obtain before antibiotics when possible
• If already on antibiotics: draw at trough (just before next dose)
• Do NOT delay antibiotic therapy to obtain cultures in critically ill patients`,citation:[1,5,7],next:"bcs-disposition-high",summary:"20-30mL total (volume matters most), chlorhexidine antisepsis, 2 peripheral sites, diversion device reduces contamination 64%",skippable:!0},{id:"bcs-disposition-high",type:"result",module:2,title:"Proceed with Blood Cultures",body:`**This is a HIGH-YIELD indication for blood cultures.**

**Checklist:**
✓ 2 sets from 2 separate peripheral venipunctures
✓ 20-30 mL total blood volume
✓ Chlorhexidine antisepsis, allow to dry
✓ Use diversion device if available
✓ Draw before antibiotics (but do not delay abx for culture)
✓ Document time of draw and sites used

**If positive:**
• Assess for true pathogen vs contaminant
• Repeat cultures if uncertain
• Adjust antibiotics based on susceptibilities`,recommendation:"Obtain blood cultures. Pre-test probability of bacteremia exceeds contamination risk. Follow optimal collection technique.",confidence:"definitive",citation:[1,5]},{id:"bcs-source-specific",type:"question",module:3,title:"Infection Source — Assess Yield",body:`**Pre-test probability varies significantly by infection source.** [3][4][8]

The chance of a false-positive culture is greater than the prevalence of true positive cultures in many common ED presentations. [3]

[Yield by Infection Type](#/info/bcs-yield-table)

Select the primary infection source:`,citation:[3,4,8],options:[{label:"Community-Acquired Pneumonia",description:"CAP without ICU admission",next:"bcs-cap"},{label:"Cellulitis / Skin Infection",description:"Uncomplicated cellulitis, abscess",next:"bcs-ssti"},{label:"UTI / Pyelonephritis",description:"Urinary tract infection",next:"bcs-uti"},{label:"Other (Assess Risk Factors)",description:"GI infection, surgical, unknown",next:"bcs-risk-factors"}],summary:"False-positive rate often exceeds true bacteremia rate in CAP, cellulitis, uncomplicated UTI — assess yield before ordering"},{id:"bcs-cap",type:"info",module:3,title:"Community-Acquired Pneumonia",body:`**Blood cultures are generally NOT recommended for uncomplicated CAP.** [3][4][8]

**Evidence:** [4][8]
• Overall yield: 0.5-14%, typically **6-9%** for non-ICU CAP
• Antibiotic selection rarely changes: only **0.5-1%** of cases have antibiotics broadened based on blood cultures
• False positive rate often exceeds true positive rate

**When to OBTAIN blood cultures in CAP:** [4][5]
• Severe CAP requiring ICU admission (yield: ~14-33%)
• Immunocompromised patients
• Specific radiographic findings (empyema, cavitation)
• Clinical deterioration despite empiric therapy
• Chronic liver disease, asplenia, leukopenia

**When to SKIP blood cultures in CAP:**
• Routine admission to non-ICU floor
• Immunocompetent patients responding to empiric therapy
• Clear viral syndrome

**Pearl:** Current IDSA guidelines recommend blood cultures only for severe CAP, specific radiographic findings, or predisposing risk factors for bacteremia. [5]`,citation:[3,4,5,8],next:"bcs-disposition-low",summary:"Routine CAP: 6-9% yield, antibiotics changed in <1% — skip unless ICU-level, immunocompromised, or risk factors"},{id:"bcs-ssti",type:"info",module:3,title:"Cellulitis / Skin & Soft Tissue",body:`**Blood cultures are NOT recommended for uncomplicated cellulitis.** [3][9]

**Evidence:** [3][9]
• Bacteremia rate in simple cellulitis: **<2%**
• False positive rate (~3%) *exceeds* true positive rate
• Cultures rarely change management

**When to CONSIDER blood cultures in SSTI:** [3][9]
• Suspected necrotizing fasciitis / deep space infection
• Sepsis or septic shock physiology
• Severe infections requiring surgical intervention
• Immunocompromised patients
• Central line or surgical site infection
• Rapidly progressive cellulitis
• Bite wounds with systemic symptoms

**When to SKIP blood cultures:**
• Uncomplicated cellulitis without systemic toxicity
• Abscess for I&D (wound culture more useful)
• Mild infection in immunocompetent patient

**Pearl:** For SSTI, a *wound culture* from abscess drainage is far more useful than blood cultures for guiding therapy.`,citation:[3,9],next:"bcs-disposition-low",summary:"Simple cellulitis: <2% bacteremia rate — contamination exceeds true positives; skip unless necrotizing, septic, or immunocompromised"},{id:"bcs-uti",type:"info",module:3,title:"UTI / Pyelonephritis",body:`**Blood cultures add little value in most UTIs when a urine culture is available.** [3][10]

**Evidence for pyelonephritis:** [3][10]
• Pre-test probability for bacteremia: **19-25%** (moderate risk)
• However: blood and urine cultures yield the *same organism* in >97% of cases
• Blood cultures changed management in only **2.3%** of cases

**When to SKIP blood cultures in UTI:** [3][10]
• Uncomplicated cystitis
• Simple pyelonephritis with reliable urine culture
• Immunocompetent patients without systemic toxicity
• Good quality midstream or catheterized urine sample available

**When to OBTAIN blood cultures in UTI:** [10]
• Sepsis or septic shock
• Urinary tract obstruction (stone, catheter, stricture)
• Immunocompromised patients
• Recent antibiotics (urine may be sterile but blood positive)
• Polymicrobial urine culture where single pathogen unclear
• Hospital-acquired UTI
• No reliable urine sample available

**Pearl:** If you have a good urine culture, blood cultures rarely add actionable information in UTI. [10]`,citation:[3,10],next:"bcs-disposition-low",summary:"Pyelonephritis: 19-25% bacteremia but same organism in 97% as urine — blood culture changed management in only 2.3% of cases"},{id:"bcs-fever",type:"question",module:3,title:"Febrile Patient — Risk Stratify",body:`**Fever alone is NOT an indication for blood cultures.** [4][6]

**The Shapiro Decision Rule** helps predict true bacteremia: [6]

**Major criteria (3 points each):**
• Temperature >39.4°C (103°F)
• Indwelling vascular catheter
• Clinical suspicion of endocarditis

**Minor criteria (1 point each):**
• Temperature 38.3-39.3°C
• Age >65 years
• Rigors
• Vomiting
• Hypotension (SBP <90)
• WBC >18,000
• Bands >5%
• Platelets <150,000
• Creatinine >2.0

**Score ≥2 points:** 19% bacteremia risk → cultures indicated
**Score <2 points:** <1% bacteremia risk → consider skipping

[Shapiro Rule Calculator](#/calculator/shapiro)

What is the Shapiro score or clinical gestalt?`,citation:[4,6],options:[{label:"Shapiro ≥2 or High Clinical Suspicion",description:"Major criteria present, rigors, unstable",next:"bcs-high-yield-other"},{label:"Shapiro <2, Low Risk",description:"No major criteria, stable, clear source",next:"bcs-disposition-low"}],summary:"Shapiro rule: >=2 points = 19% bacteremia risk (cultures indicated); <2 points = <1% risk (consider skipping)"},{id:"bcs-risk-factors",type:"question",module:3,title:"Bacteremia Risk Factors",body:`**Physical exam findings that increase bacteremia risk:** [4][6]

**Most predictive:** [6]
• **Rigors** — likelihood ratio 4.7 for bacteremia
• **Shaking chills** — highly specific
• Fever + rigors in combination

**Other risk factors:** [4]
• Indwelling vascular device
• Immunosuppression
• Recent hospitalization
• Injection drug use
• Chronic liver disease
• Asplenia
• Prosthetic valves/joints

**Low-risk features:**
• Isolated low-grade fever
• Clear viral syndrome
• Stable vital signs
• No rigors

Does the patient have high-risk features?`,citation:[4,6],options:[{label:"Yes — High-Risk Features Present",description:"Rigors, indwelling device, immunocompromised",next:"bcs-high-yield-other"},{label:"No — Low-Risk Febrile Illness",description:"No rigors, no devices, immunocompetent",next:"bcs-disposition-low"}],summary:"Rigors = LR 4.7 for bacteremia; high risk with indwelling devices, immunosuppression, liver disease, asplenia"},{id:"bcs-disposition-low",type:"result",module:3,title:"Blood Cultures NOT Recommended",body:`**This is a LOW-YIELD indication. Blood cultures are NOT recommended.** [3]

**Reasons to skip:**
• Pre-test probability of bacteremia is low (<3-5%)
• False positive rate may exceed true positive rate
• Result unlikely to change management
• Unnecessary vancomycin, prolonged stays, increased costs

**Document your reasoning:**
"Blood cultures not obtained given low pre-test probability of bacteremia, clear source amenable to source-specific cultures, and risk of false-positive exceeding clinical benefit."

**Alternative diagnostics:**
• **UTI:** Urine culture
• **SSTI:** Wound/abscess culture
• **CAP:** Sputum culture, respiratory panel, procalcitonin

**When to reconsider:**
• Clinical deterioration
• Failure to respond to empiric therapy
• New risk factors identified`,recommendation:"Do NOT obtain blood cultures. Pre-test probability is low and false-positive risk exceeds benefit. Use source-specific cultures instead.",confidence:"definitive",citation:[3]},{id:"bcs-contamination",type:"info",module:4,title:"Contamination — The Problem",body:`**Blood culture contamination rates in EDs often exceed 3% benchmark.** [1][2]

**Most common contaminants:** [2][11]
• **Coagulase-negative staphylococci (CoNS)** — 45-60% of all isolates, only 10-12% represent true infection
• *Corynebacterium* species
• *Bacillus* species
• *Propionibacterium acnes*

**Organisms that ALWAYS/NEARLY ALWAYS (>90%) represent true infection:** [11]
• *S. aureus*
• *S. pneumoniae*
• *E. coli* and other Enterobacteriaceae
• *Candida* species
• *Pseudomonas aeruginosa*

**Cost of contamination:** [2][3]
• Median 2-4 extra hospital days
• $1,000-$5,000 additional cost per episode
• Unnecessary vancomycin therapy
• Drives antibiotic resistance

[How to Reduce Contamination](#/info/bcs-technique)`,citation:[1,2,3,11],next:"bcs-interpret",summary:"CoNS = most common contaminant (only 10-12% true infection); S. aureus, E. coli, Candida >90% true pathogens"},{id:"bcs-interpret",type:"question",module:4,title:"Interpreting Positive Cultures",body:`**When a blood culture comes back positive, assess likelihood of true bacteremia vs contamination.** [11]

**Factors suggesting TRUE bacteremia:** [11]
• Organism: *S. aureus*, Enterobacteriaceae, *Candida*
• Multiple positive bottles (≥2 of 4)
• Positive culture from multiple separate draws
• Clinical picture consistent with bacteremia
• ≥3 SIRS criteria present (probability 72.3%)
• Time to positivity <14 hours

**Factors suggesting CONTAMINATION:** [11]
• Organism: CoNS, *Corynebacterium*, *Bacillus*
• Single positive bottle of 4 drawn
• Only one venipuncture site positive
• Patient clinically well
• Time to positivity >14-24 hours (especially CoNS)

**CoNS most likely true BSI if:** [11]
• ≥3 SIRS criteria (72.3% probability)
• OR ≥2 SIRS criteria + central venous catheter

Is the isolate a typical pathogen or typical contaminant?`,citation:[11],options:[{label:"Typical Pathogen",description:"S. aureus, E. coli, Strep, Candida",next:"bcs-true-bsi"},{label:"Typical Contaminant",description:"CoNS, Corynebacterium, Bacillus, single bottle",next:"bcs-contaminant"}],summary:"S. aureus/E. coli/Candida = true pathogen >90%; CoNS in single bottle with <3 SIRS = likely contaminant"},{id:"bcs-true-bsi",type:"result",module:4,title:"Likely True Bacteremia",body:`**This organism is highly likely to represent true bloodstream infection.** [11]

**Next steps:**
• Continue/adjust antibiotics based on susceptibilities
• Repeat cultures to document clearance (esp. *S. aureus*)
• Search for source (POCUS, CT, echo)
• Evaluate for endocarditis if *S. aureus*
• ID consultation for persistent or complicated bacteremia

**Duration of therapy:**
• Varies by organism and source
• *S. aureus* bacteremia: minimum 2 weeks IV (longer if endocarditis, metastatic foci)
• Gram-negative bacteremia: typically 7-14 days depending on source control

**Echo indications:**
• All *S. aureus* bacteremia (TTE +/- TEE)
• Prosthetic valve or device
• Persistently positive cultures
• Injection drug use`,recommendation:"True bacteremia likely. Narrow antibiotics by susceptibilities, repeat cultures, source search, consider ID consultation.",confidence:"definitive",citation:[11]},{id:"bcs-contaminant",type:"result",module:4,title:"Likely Contaminant",body:`**This organism is likely contamination, NOT true infection.** [11]

**Clinical decision:**
• Assess patient clinical status — are they improving?
• If stable/improving: contamination more likely
• If deteriorating: consider repeat cultures and broader coverage

**For isolated CoNS in single bottle:** [11]
• If <3 SIRS criteria and no CVC: 77-85% likely contamination
• Consider observation without vancomycin
• Repeat cultures only if clinical concern

**Do NOT reflexively start vancomycin for single-bottle CoNS** in a stable patient without a central line.

**When to treat CoNS as true pathogen:** [11]
• Prosthetic valve or device
• Multiple positive bottles from separate draws
• Central venous catheter + ≥2 SIRS criteria
• Persistent positive cultures despite antibiotics

**Documentation:** "Single positive bottle with coagulase-negative staphylococci in clinically stable patient without indwelling device — most consistent with contamination. Observation without antibiotics."`,recommendation:"Likely contamination. Do not reflexively treat with vancomycin. Reassess clinical status. Repeat cultures only if clinical concern.",confidence:"recommended",citation:[11]},{id:"bcs-special",type:"info",module:5,title:"Special Populations",body:`**Immunocompromised — Lower threshold for cultures:** [5]
• Febrile neutropenia (ANC <500): ALWAYS culture
• Solid organ transplant within 1 year
• Hematologic malignancy on chemotherapy
• HIV with CD4 <200
• Chronic high-dose steroids

**ESRD/Hemodialysis:** [3]
• Higher bacteremia risk (intravascular devices)
• Same initial fluid boluses recommended despite dialysis status
• Culture if febrile or systemic symptoms

**Elderly:** [4]
• May not mount typical fever or SIRS response
• Lower threshold for cultures if altered baseline, functional decline
• Shapiro rule still applicable

**Recent antibiotics:** [10]
• Urine may be sterile but blood still positive
• Consider blood cultures if recent antibiotic exposure and concern for missed bacteremia
• Draw at antibiotic trough

**IVDU:** [4]
• High risk for *S. aureus* bacteremia and endocarditis
• Lower threshold for cultures in febrile IVDU patient`,citation:[3,4,5,10],summary:"Neutropenic fever: always culture; ESRD/IVDU: low threshold; elderly may not mount SIRS; recent abx: draw at trough",skippable:!0},{id:"bcs-2024-shortage",type:"info",module:5,title:"2024 Shortage & Stewardship Response",body:`**The June 2024 blood culture bottle shortage accelerated stewardship adoption.** [1][12]

**What happened:** [12]
• BD Diagnostics shortage forced conservation strategies
• FDA added blood culture media bottles to shortage list
• CDC issued Health Advisory urging mitigation plans

**What we learned:** [1][12]
• Stewardship protocols *reduced* blood culture use **without increasing sepsis mortality**
• Many institutions reduced cultures by 20-40% with no adverse outcomes
• "Every crisis is an opportunity" — shortage forced evidence-based ordering

**Key takeaways:**
• Blood cultures are overused in routine care
• Thoughtful ordering improves care, does not harm it
• Best practice advisories and clinical decision support are effective

**IDSA/ASM 2024 guidance:** [1]
• Implement diversion devices
• Train on optimal technique (volume, antisepsis)
• Use clinical decision support for appropriate indications
• Avoid cultures through indwelling lines

**2024 Stewardship Summary**`,citation:[1,12],summary:"2024 shortage showed 20-40% reduction in cultures caused no harm — overuse is the norm; stewardship improves care",skippable:!0}],b=["Initial Assessment","High-Yield Indications","Low-Yield / Not Recommended","Contamination & Interpretation","Special Populations"],c=22,d=[{text:"Order blood cultures ONLY when pre-test probability exceeds contamination rate (~3%)",nodeId:"bcs-start"},{text:"Sepsis/septic shock: 2 sets from 2 peripheral sites, 20-30mL total, BEFORE antibiotics",nodeId:"bcs-sepsis"},{text:"Do NOT draw blood cultures through central lines unless line infection suspected",nodeId:"bcs-sepsis"},{text:"CAP without ICU admission: blood cultures rarely change management (0.5-1% of cases)",nodeId:"bcs-cap"},{text:"Uncomplicated cellulitis: bacteremia <2% — contamination exceeds true positives",nodeId:"bcs-ssti"},{text:"UTI with good urine culture: blood culture changed management in only 2.3% of cases",nodeId:"bcs-uti"},{text:"Rigors = LR 4.7 for bacteremia — most predictive physical exam finding",nodeId:"bcs-risk-factors"},{text:"Single-bottle CoNS in stable patient without CVC = likely contaminant — do NOT reflexively treat",nodeId:"bcs-contaminant"}],e=[{num:1,text:"Humphries RM, et al. IDSA/ASM Guide to Utilization of the Microbiology Laboratory for Diagnosis of Infectious Diseases: 2024 Update. Clin Infect Dis. 2024."},{num:2,text:"Hall KK, Lyman JA. Updated Review of Blood Culture Contamination. Clin Microbiol Rev. 2006;19(4):788-802."},{num:3,text:"Coburn B, Morris AM, Tomlinson G, Detsky AS. Does This Adult Patient with Suspected Bacteremia Require Blood Cultures? JAMA. 2012;308(5):502-511."},{num:4,text:"Long B, Koyfman A. Best Clinical Practice: Blood Culture Utility in the Emergency Department. J Emerg Med. 2016;51(5):529-539."},{num:5,text:"Evans L, Rhodes A, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021. Crit Care Med. 2021;49(11):e1063-e1143."},{num:6,text:"Shapiro NI, Wolfe RE, Wright SB, et al. Who Needs a Blood Culture? A Prospectively Derived and Validated Prediction Rule. J Emerg Med. 2008;35(3):255-264."},{num:7,text:"Lamy B, Dargère S, Arendrup MC, et al. How to Optimize the Use of Blood Cultures for the Diagnosis of Bloodstream Infections? A State-of-the Art. Front Microbiol. 2016;7:697."},{num:8,text:"Chalasani NP, et al. Blood Cultures for Community-Acquired Pneumonia: Piecing Together a Mosaic for Doing Less. Am J Respir Crit Care Med. 2014;190(11):1197-1199."},{num:9,text:"IDSA Practice Guidelines for Skin and Soft Tissue Infections. Clin Infect Dis. 2014;59(2):e10-e52."},{num:10,text:"Liao S, et al. Blood Culture Useful Only in Selected Patients with Urinary Tract Infections — A Literature Review. Eur J Clin Microbiol Infect Dis. 2018;37(4):639-646."},{num:11,text:"Saunders JM, et al. Contaminated or Not? Guidelines for Interpretation of Positive Blood Cultures. AHRQ PSNet. 2023."},{num:12,text:"Wilson GM, et al. Every Crisis Is an Opportunity: Advancing Blood Culture Stewardship During a Blood Culture Bottle Shortage. Open Forum Infect Dis. 2024;11(9):ofae479."}];export{c as BLOOD_CULTURE_STEWARDSHIP_NODE_COUNT,a as BLOOD_CULTURE_STEWARDSHIP_NODES,b as BLOOD_CULTURE_STEWARDSHIP_MODULE_LABELS,d as BLOOD_CULTURE_STEWARDSHIP_CRITICAL_ACTIONS,e as BLOOD_CULTURE_STEWARDSHIP_CITATIONS};
