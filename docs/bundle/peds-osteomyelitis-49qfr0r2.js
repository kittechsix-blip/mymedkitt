import"./shared-y27br542.js";var a=[{id:"osteo-start",type:"info",module:1,title:"Pediatric Osteomyelitis - Clinical Recognition",body:`**Osteomyelitis Quick Reference** - key clinical pearls.

Acute hematogenous osteomyelitis (AHO) is the most common form of bone infection in children. Peak incidence occurs at **ages 12-24 months**. [1,2]

**Definitions:** [1]
- **Acute:** Symptoms <4 weeks in previously uninfected bone
- **Subacute:** Symptoms 1-3 months, often insidious
- **Chronic:** >3 months or relapse after treatment; often has sequestrum

**Key principle:** In ill-appearing children or those with rapidly progressive infection, start empiric antibiotics **immediately**; do not wait for bone cultures. Obtain blood cultures before antibiotics. In children who are not clinically ill and have a bone aspirate or biopsy planned, antibiotics may be withheld for **no more than 48-72 hours**, with the child hospitalized for observation. [1]`,images:[{src:"images/peds-osteomyelitis/brodie-abscess-xray.jpg",alt:"AP radiograph of the distal tibia showing a lytic lesion from subacute staphylococcal osteomyelitis (Brodie abscess)",caption:"Brodie abscess — lytic lesion in the distal tibia from subacute osteomyelitis. Subacute AHO is more radiographically subtle than acute forms. CC BY-SA 3.0, Jto410. Wikimedia Commons."}],citation:[1,2,3],next:"osteo-clinical",summary:"AHO peak at 12-24mo; empiric abx within 1h if ill-appearing; cultures before abx but do not delay treatment"},{id:"osteo-clinical",type:"info",module:1,title:"Clinical Presentation",body:`**Typical presentation varies by age:**

**Infants (<12 months):**
- Pseudoparalysis (refusal to move limb)
- Irritability when handled
- May lack fever
- Higher risk of joint involvement (transphyseal vessels) [2]

**Toddlers/Preschool (1-5 years):**
- Limp or refusal to bear weight
- Localized pain, swelling, warmth
- Fever (present in ~78% of AHO) [4]
- *Kingella kingae* predominates in this age group [5]

**School-age/Adolescents:**
- Localized bone pain and tenderness
- Fever, malaise
- Point tenderness over metaphysis
- May have overlying soft tissue swelling [4]

**Most common sites:** Femur, tibia, humerus (metaphyses of long bones). [1]`,citation:[1,2,4,5],next:"osteo-septic-arthritis",summary:"Infants: pseudoparalysis, irritability; toddlers: limp, Kingella predominates; school-age: localized bone pain, metaphyseal tenderness",skippable:!0},{id:"osteo-septic-arthritis",type:"question",module:1,title:"Is There Septic Arthritis?",body:`**Kocher Criteria** help distinguish septic arthritis from transient synovitis (originally validated for the hip): [6,7]

1. Fever (history of temp >38.5C)
2. Non-weight bearing
3. ESR >40 mm/hr
4. WBC >12,000/mcL

**Caird modification** adds: CRP >20 mg/L [7]

**Probability of septic arthritis:**
- 0 criteria: <0.2%
- 1 criterion: 3%
- 2 criteria: 40%
- 3 criteria: 93%
- 4 criteria: 99.6% [6]

**Key clinical point:** Osteomyelitis and septic arthritis can coexist, especially in infants where transphyseal vessels allow spread. Joint effusion with adjacent bone infection requires arthrocentesis. [2,8]`,citation:[2,6,7,8],calculatorLinks:[{id:"kocher-criteria",label:"Kocher Criteria Calculator"}],options:[{label:"Concern for septic arthritis",description:"Joint effusion, multiple Kocher criteria met",next:"osteo-joint-aspiration",urgency:"critical"},{label:"Primary bone involvement suspected",description:"Point tenderness over bone, no joint effusion",next:"osteo-special-populations"}],summary:"Kocher criteria: fever, NWB, ESR >40, WBC >12k; osteomyelitis and septic arthritis can coexist especially in infants"},{id:"osteo-joint-aspiration",type:"info",module:1,title:"Concurrent Septic Arthritis",body:`**Septic arthritis is an orthopedic emergency** requiring urgent drainage to prevent cartilage destruction and growth disturbance. [6,8]

**Joint aspiration findings suggesting septic arthritis:**
- WBC >50,000/mcL (often >100,000)
- >90% PMNs
- Low glucose
- Positive Gram stain (40-70% sensitive) [8]

**Management:**
- Emergent orthopedic consultation
- Joint washout/arthrotomy (especially hip)
- Empiric antibiotics covering *S. aureus*

**Note:** In children <5 years, send synovial fluid for *Kingella kingae* PCR - culture is insensitive for this fastidious organism. [5,9]`,citation:[5,6,8,9],next:"osteo-special-populations",summary:"Septic arthritis is ortho emergency; WBC >50k in synovial fluid; send Kingella PCR for age <5yr; emergent joint washout",safetyLevel:"critical"},{id:"osteo-special-populations",type:"question",module:1,title:"Special Populations",body:"Certain populations have unique pathogen considerations that affect empiric antibiotic selection. [1,10,11]",citation:[1,10,11],options:[{label:"Sickle cell disease",description:"Risk of Salmonella osteomyelitis in addition to S. aureus",next:"osteo-sickle-cell",urgency:"urgent"},{label:"Immunocompromised",description:"Malignancy, transplant, chronic steroids",next:"osteo-immunocompromised",urgency:"urgent"},{label:"Puncture wound through shoe",description:"Risk of Pseudomonas osteomyelitis",next:"osteo-puncture"},{label:"No special risk factors",description:"Otherwise healthy child",next:"osteo-workup"}]},{id:"osteo-sickle-cell",type:"info",module:2,title:"Sickle Cell - Osteomyelitis Considerations",body:`**Salmonella is disproportionately common** in sickle cell patients due to functional asplenia and bowel ischemia. [10,11]

**Pathogen distribution in SCD osteomyelitis:**
- *Salmonella* spp: 50-80%
- *S. aureus*: 25-35%
- Other gram-negatives: 10% [10]

**Diagnostic challenge:** Bone infarction (vaso-occlusive crisis) mimics osteomyelitis. Key distinguishing features:
- Fever >72 hours favors osteomyelitis
- Multiple symmetric sites favor infarction
- Single asymmetric site favors infection [10]

**MRI** is the imaging modality of choice to differentiate. [1,10]

**Empiric coverage:** Must include **both** *S. aureus* AND *Salmonella* coverage. [10,11]

See [Sickle Cell Consult](#/tree/sickle-cell) for comprehensive management.`,citation:[1,10,11],next:"osteo-workup",summary:"Sickle cell: Salmonella + S. aureus; immunocompromised: broad spectrum + fungi; puncture wound: Pseudomonas"},{id:"osteo-immunocompromised",type:"info",module:2,title:"Immunocompromised Host",body:`**Broader pathogen spectrum** in immunocompromised children: [1,12]

- *S. aureus* (including MRSA)
- Gram-negative bacilli (including *Pseudomonas*)
- Fungi (*Aspergillus*, *Candida*)
- Mycobacteria (especially in areas of high TB prevalence)

**Empiric regimen:**
- Broad-spectrum coverage including anti-pseudomonal agent
- Consider antifungal coverage if neutropenic
- ID consultation recommended

**Imaging:**
- MRI preferred
- Consider atypical sites (vertebrae, pelvis)

**Lower threshold for bone biopsy** to identify pathogen and guide therapy.`,citation:[1,12],next:"osteo-workup"},{id:"osteo-puncture",type:"info",module:2,title:"Puncture Wound Osteomyelitis",body:`**Puncture wounds through footwear** (especially rubber-soled shoes) carry specific risk for *Pseudomonas aeruginosa* osteomyelitis. [12]

**Typical presentation:**
- Puncture wound through shoe 1-3 weeks prior
- Progressive pain, swelling of foot
- Often involves small bones (metatarsals, calcaneus)

**Empiric coverage:**
- Must include anti-pseudomonal agent
- [Cefepime](#/drug/cefepime/adult meningitis) or [Piperacillin-tazobactam](#/drug/piperacillin-tazobactam/sepsis)
- PLUS coverage for *S. aureus*

**Surgical debridement** is frequently required due to retained foreign body and poor tissue penetration.`,citation:[12],next:"osteo-workup"},{id:"osteo-workup",type:"info",module:2,title:"Laboratory Workup",body:`**Recommended labs:** [1,3,4]

**Inflammatory markers:**
- **CRP:** Most useful for monitoring response. May be normal early or in walled-off *S. aureus* infections. Peaks at 2-4 days, normalizes in 9-12 days with appropriate treatment. [3,4]
- **ESR:** Less dynamic; remains elevated longer. Useful baseline.
- **Procalcitonin:** Not recommended. PIDS/IDSA suggests against its use in suspected AHO (sensitivity 13-43% at 0.5 ng/mL; no advantage over CRP). [1]

**WBC count:** Often normal (mean ~10,000). Poor sensitivity for osteomyelitis. [3,4]

**Blood cultures:** Obtain in ALL patients before antibiotics.
- Positive in ~40-66% of AHO cases [4]
- May be the only positive culture if bone biopsy not performed

**Serum glucose:** For comparison with bone/joint fluid if aspirated.`,citation:[1,3,4],next:"osteo-imaging",summary:"CRP most useful for monitoring; blood cultures in ALL patients; WBC often normal; procalcitonin >2.0 specific for invasive infection"},{id:"osteo-imaging",type:"question",module:2,title:"Imaging Strategy",body:`**Imaging modalities:** [1,8,13]

**Plain radiographs:**
- First-line, but insensitive early
- Changes (periosteal reaction, lytic lesions) take 10-14 days
- Rule out fracture, tumor

**MRI (gold standard):**
- 97% sensitive, 92% specific [13]
- Detects bone marrow edema, abscess, subperiosteal collections
- Best for defining extent and surgical planning

**Bone scan (Tc-99m):**
- Useful when MRI unavailable or for multifocal disease
- 84-100% sensitive [1]

**Ultrasound:**
- Can detect subperiosteal abscess, joint effusion
- Operator dependent

Select imaging approach based on clinical urgency and availability:`,citation:[1,8,13],options:[{label:"MRI available and child stable",description:"Preferred imaging for diagnosis and surgical planning",next:"osteo-mri-findings"},{label:"MRI not available or unstable child",description:"Alternative imaging strategy",next:"osteo-alt-imaging"},{label:"Concern for multifocal disease",description:"Consider bone scan for whole-body evaluation",next:"osteo-multifocal"}],summary:"MRI gold standard (97% sensitive); X-ray changes take 10-14 days; bone scan for multifocal screening; US detects subperiosteal abscess"},{id:"osteo-mri-findings",type:"info",module:2,title:"MRI Findings in Osteomyelitis",body:`**Characteristic MRI findings:** [1,8,13]

**T1-weighted:**
- Decreased signal in affected bone marrow
- Loss of normal fatty marrow signal

**T2-weighted / STIR:**
- Increased signal (edema)
- Best for detecting extent of involvement

**Contrast-enhanced:**
- Rim-enhancing abscess
- Non-enhancing areas suggest necrosis
- Subperiosteal collections

**Features requiring surgical intervention:**
- Subperiosteal abscess
- Intraosseous abscess >2 cm (debridement suggested even if clinically stable; decide case by case for smaller abscesses)
- Soft tissue abscess
- Sequestrum formation [1,14]

**Pitfall:** MRI may overestimate extent due to reactive edema. Clinical correlation essential.`,citation:[1,8,13,14],next:"osteo-pathogens"},{id:"osteo-alt-imaging",type:"info",module:2,title:"Alternative Imaging Strategy",body:`**When MRI is unavailable or child is unstable:**

**Plain radiographs:**
- Obtain AP and lateral views
- Look for soft tissue swelling (earliest sign)
- Periosteal elevation, lytic changes appear >10-14 days [1]

**Ultrasound:**
- Detects subperiosteal fluid collections
- Can guide aspiration
- Limited for intraosseous pathology [8]

**Bone scan (Tc-99m MDP):**
- Sensitive within 24-48 hours of symptom onset
- Useful for multifocal disease screening
- Less specific than MRI [1]

**CT scan:**
- Better cortical detail than MRI
- Detects sequestrum well
- Higher radiation; reserve for specific indications

**Clinical decision:** Start empiric antibiotics. Obtain MRI when patient stabilizes for surgical planning if needed.`,citation:[1,8],next:"osteo-pathogens"},{id:"osteo-multifocal",type:"info",module:2,title:"Multifocal Osteomyelitis",body:`**Multifocal AHO occurs in ~7% of cases.** [1]

**Associated with:**
- Virulent pathogens (MRSA, PVL+ strains)
- Disseminated infection
- Immune compromise

**Imaging approach:**
- **Bone scan** (Tc-99m MDP): Best for whole-body screening
- Follow with **MRI** of affected regions for detail
- Consider **PET/CT** if occult malignancy a concern

**Higher morbidity:**
- Longer antibiotic courses
- More surgical interventions
- Greater risk of chronic osteomyelitis [1,14]

**Pathogen identification** is critical - consider bone biopsy at multiple sites if feasible.`,citation:[1,14],next:"osteo-pathogens"},{id:"osteo-pathogens",type:"info",module:3,title:"Pathogens by Age",body:`**Most common pathogens by age group:** [1,2,5,9]

**<3 months (Neonates):**
- *Staphylococcus aureus*
- Group B *Streptococcus*
- Gram-negative bacilli (*E. coli*, *Klebsiella*)

**3 months - 4 years:**
- **Kingella kingae** (predominant in many regions) [5,9]
- *Staphylococcus aureus*
- *Streptococcus pyogenes* (GAS)

**>4 years:**
- *Staphylococcus aureus* (most common overall)
- MRSA in areas with high prevalence
- *Streptococcus pyogenes*

**Special situations:**
- Sickle cell: *Salmonella*, *S. aureus* [10]
- Puncture wound: *Pseudomonas* [12]
- Immunocompromised: Broader spectrum including fungi [12]`,citation:[1,2,5,9,10,12],next:"osteo-mrsa-risk",summary:"<3mo: S. aureus, GBS, gram-neg; 3mo-4yr: Kingella kingae predominant; >4yr: S. aureus most common overall",skippable:!0},{id:"osteo-mrsa-risk",type:"question",module:3,title:"MRSA Risk Assessment",body:`Empiric antibiotic selection depends on local MRSA prevalence and individual risk factors. [1,3]

**MRSA risk factors:**
- Prior MRSA infection or colonization
- Local community MRSA prevalence >10-15%
- Recent hospitalization
- Recurrent skin/soft tissue infections
- Household contact with MRSA [1]

**MRSA osteomyelitis features:**
- More severe illness
- Higher rates of DVT, pulmonary emboli
- More surgical interventions
- Longer hospital stays [1,3]`,citation:[1,3],options:[{label:"High MRSA risk or ill-appearing",description:"MRSA coverage indicated",next:"osteo-abx-mrsa",urgency:"urgent"},{label:"Low MRSA risk, stable child",description:"MSSA coverage may be adequate",next:"osteo-abx-mssa"},{label:"Age <4 years",description:"Consider Kingella coverage",next:"osteo-abx-young"}]},{id:"osteo-abx-mrsa",type:"info",module:3,title:"Empiric Antibiotics - MRSA Coverage",body:`**First-line MRSA regimen:** [1,3]

[Vancomycin](#/drug/vancomycin/peds osteomyelitis) 15 mg/kg IV q6h (max 60 mg/kg/day)
- Use AUC-guided dosing: target AUC 400-600 mg·h/L (assumes MIC 1 mg/L or less); trough targets of 15-20 mcg/mL are no longer recommended because of nephrotoxicity
- Excellent bone penetration
- Monitor renal function

**Alternative:**
[Clindamycin](#/drug/clindamycin/peds osteomyelitis) 10-13 mg/kg IV q8h (max 40 mg/kg/day)
- Good oral bioavailability for step-down
- Check local D-test resistance rates
- Avoid if D-test positive (inducible resistance)

**Add gram-negative coverage if:**
- Neonates
- Sickle cell disease (Salmonella coverage)
- Puncture wound (Pseudomonas coverage)
- Immunocompromised [1,10,12]`,citation:[1,3,10,12],treatment:{firstLine:{drug:"Vancomycin",dose:"15 mg/kg",route:"IV",frequency:"q6h",duration:"Until culture results and clinical improvement",notes:"Trough goal 15-20 mcg/mL; max 60 mg/kg/day"},alternative:{drug:"Clindamycin",dose:"10-13 mg/kg",route:"IV",frequency:"q8h",duration:"Until culture results and clinical improvement",notes:"Good oral bioavailability; check D-test; max 40 mg/kg/day"},monitoring:"Vancomycin troughs; renal function; CRP trend"},next:"osteo-surgical-consult"},{id:"osteo-abx-mssa",type:"info",module:3,title:"Empiric Antibiotics - MSSA Coverage",body:`**First-line MSSA regimen:** [1,3]

[Cefazolin](#/drug/cefazolin/osteomyelitis) 40 mg/kg IV q8h (max 6g/day)
- Excellent MSSA coverage
- Good bone penetration
- Low risk of resistance induction

**Alternative:**
[Nafcillin](#/drug/nafcillin/pediatric MSSA osteomyelitis) 50 mg/kg IV q6h
- More narrow spectrum
- Higher rates of phlebitis

**Transition to oral:**
[Cephalexin](#/drug/cephalexin/osteomyelitis) 25-30 mg/kg PO q8h
- Excellent bioavailability
- First-line for oral step-down

**If cultures return MRSA:** Escalate to vancomycin or clindamycin based on sensitivities. [1]`,citation:[1,3],treatment:{firstLine:{drug:"Cefazolin",dose:"40 mg/kg",route:"IV",frequency:"q8h",duration:"Until clinical improvement, then transition to oral",notes:"Max 6g/day; good bone penetration"},alternative:{drug:"Nafcillin",dose:"50 mg/kg",route:"IV",frequency:"q6h",duration:"Until clinical improvement",notes:"Monitor for phlebitis"},monitoring:"CRP trend; clinical response; watch for culture results"},next:"osteo-surgical-consult"},{id:"osteo-abx-young",type:"info",module:3,title:"Empiric Antibiotics - Age <4 Years",body:`***Kingella kingae* considerations:** [5,9]

*K. kingae* is the **most common pathogen** in children 6 months - 4 years in many regions. [5]

**Characteristics:**
- Fastidious organism - standard cultures often negative
- Requires PCR or enriched culture techniques
- Mild clinical presentation (low-grade fever, modest CRP)
- Excellent prognosis with appropriate treatment [5,9]

**K. kingae antibiotic sensitivities:**
- Susceptible to: Beta-lactams, aminoglycosides, fluoroquinolones
- **Resistant to:** Vancomycin, clindamycin [5,9]

**First-line regimen:**
[Cefazolin](#/drug/cefazolin/osteomyelitis) 40 mg/kg IV q8h
- Covers both *K. kingae* AND *S. aureus*
- Do NOT use clindamycin alone in this age group

**Oral step-down:**
[Amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/osteomyelitis) or cephalexin`,citation:[5,9],treatment:{firstLine:{drug:"Cefazolin",dose:"40 mg/kg",route:"IV",frequency:"q8h",duration:"Until improvement, then oral transition",notes:"Covers Kingella AND S. aureus; do NOT use clindamycin alone <4 years"},alternative:{drug:"Amoxicillin-clavulanate",dose:"90 mg/kg/day (amoxicillin component)",route:"PO",frequency:"divided q12h",duration:"Oral step-down option",notes:"Good Kingella coverage; alternative for oral transition"},monitoring:"Clinical response; CRP trend; consider K. kingae PCR if available"},next:"osteo-surgical-consult"},{id:"osteo-surgical-consult",type:"question",module:4,title:"Surgical Consultation Criteria",body:`**Orthopedic consultation is recommended for all cases of AHO.** [1,14]

**Indications for urgent surgical intervention:** [1,14]
- Subperiosteal or intraosseous abscess
- Sequestrum (dead bone)
- Concurrent septic arthritis
- Failure to improve after 48-72 hours of appropriate antibiotics
- Need for pathogen identification (bone biopsy)

**Role of surgery:**
- Drainage of abscess/pus
- Debridement of necrotic tissue
- Culture and pathogen identification
- Decompression of intraosseous pressure [14]`,citation:[1,14],options:[{label:"Surgical criteria met",description:"Abscess, septic arthritis, or need for biopsy",next:"osteo-surgical-mgmt",urgency:"urgent"},{label:"No immediate surgical indication",description:"Uncomplicated AHO, plan for medical management",next:"osteo-response-monitoring"}]},{id:"osteo-surgical-mgmt",type:"info",module:4,title:"Surgical Management",body:`**Surgical procedures:** [1,14]

**Bone aspiration/biopsy:**
- Fluoroscopic or ultrasound-guided
- Obtain tissue for culture and histology
- Consider if blood cultures negative

**Debridement:**
- Removal of necrotic bone and tissue
- Curettage of abscess cavity
- May require multiple procedures

**Drainage:**
- Subperiosteal abscess drainage
- Joint washout if concurrent septic arthritis

**Considerations:**
- Minimize damage to growth plate (physis)
- Preserve blood supply to bone
- Consider wound VAC for complex cases [14]

**Post-operative:**
- Continue IV antibiotics
- Monitor drain output if placed
- Repeat imaging if poor response`,citation:[1,14],next:"osteo-response-monitoring"},{id:"osteo-response-monitoring",type:"info",module:4,title:"Monitoring Treatment Response",body:`**Markers of clinical improvement:** [1,3,4]

**Clinical:**
- Resolution of fever (typically 24-72 hours)
- Decreased pain and swelling
- Return of limb function
- Improved appetite and activity

**Laboratory:**
- **CRP:** Most useful marker. Should decrease by 50% within 2-4 days of effective treatment. Return to normal in 9-12 days. [3,4]
- **ESR:** Slower to respond; may remain elevated for weeks. Less useful for acute monitoring.

**Poor response indicators:**
- Persistent fever >72 hours
- Rising or plateau of CRP
- Clinical deterioration
- New abscess formation

**If poor response:** Consider:
- Repeat imaging (MRI)
- Surgical drainage/debridement
- Alternative pathogens (MRSA, resistant organisms)
- Drug-resistant organism`,citation:[1,3,4],calculatorLinks:[{id:"crp-trend",label:"CRP Trend Tracker"}],next:"osteo-oral-transition"},{id:"osteo-oral-transition",type:"info",module:5,title:"Transition to Oral Therapy",body:`**PIDS/IDSA guidelines recommend early transition to oral therapy.** [1]

**Criteria for oral transition:** [1,3]
- Significant clinical improvement
- Afebrile for 24-48 hours
- Tolerating oral intake
- CRP decreasing (by 50% or to <20-30 mg/L)
- Reliable oral option based on pathogen/sensitivities
- Compliant family, reliable follow-up

**Typical IV duration:** 2-7 days (median 3-4 days in recent studies) [1]

**Oral antibiotics must achieve adequate bone levels:**
- High doses required
- Bioavailability critical
- Avoid agents with poor bone penetration

**Benefits of early oral transition:**
- Reduced IV complications (CLABSI, thrombosis)
- Shorter hospitalization
- Lower costs
- Similar outcomes to prolonged IV therapy [1]`,citation:[1,3],calculatorLinks:[{id:"iv-oral-transition",label:"IV-to-Oral Criteria"}],next:"osteo-oral-regimens",summary:"PIDS/IDSA: early oral transition safe; criteria: afebrile 24-48h, tolerating PO, CRP decreasing; typical IV 2-7 days"},{id:"osteo-oral-regimens",type:"info",module:5,title:"Oral Antibiotic Options",body:`**Oral step-down regimens:** [1,3]

**For MSSA:**
- [Cephalexin](#/drug/cephalexin/osteomyelitis) 25-30 mg/kg PO q8h
- High bioavailability, well-tolerated

**For MRSA (if susceptible):**
- [Clindamycin](#/drug/clindamycin/peds osteomyelitis) 10-13 mg/kg PO q8h
- 90% oral bioavailability
- Check D-test sensitivity

**For MRSA (clindamycin-resistant):**
- [Trimethoprim-sulfamethoxazole](#/drug/tmp-smx/osteomyelitis) 5 mg/kg TMP PO q12h
- PLUS [Rifampin](#/drug/rifampin/osteomyelitis) 10 mg/kg PO q12h
- Rifampin should NOT be used as monotherapy

**For Kingella kingae (age <4):**
- Amoxicillin 50-100 mg/kg/day PO divided q8h (max 4 g/day)
- OR cephalexin

**Total duration:** 3-4 weeks total (IV plus oral) for uncomplicated *S. aureus* AHO that responds to initial therapy. Longer courses may be needed for complicated infection or more virulent strains (such as USA300 or PVL-positive). [1]`,citation:[1,3],treatment:{firstLine:{drug:"Cephalexin (MSSA)",dose:"25-30 mg/kg",route:"PO",frequency:"q8h",duration:"Total course 3-4 weeks",notes:"High bioavailability; first-line for MSSA"},alternative:{drug:"Clindamycin (MRSA)",dose:"10-13 mg/kg",route:"PO",frequency:"q8h",duration:"Total course 3-4 weeks",notes:"90% bioavailability; check D-test"},monitoring:"Weekly CRP until normalized; clinical reassessment"},next:"osteo-disposition"},{id:"osteo-disposition",type:"question",module:5,title:"Disposition",body:"Determine appropriate level of care based on clinical status and treatment needs. [1]",citation:[1],options:[{label:"Discharge on oral antibiotics",description:"Meets oral transition criteria, reliable follow-up",next:"osteo-discharge"},{label:"Continue inpatient IV therapy",description:"Does not yet meet oral criteria, or complicated course",next:"osteo-inpatient",urgency:"urgent"},{label:"Outpatient parenteral therapy (OPAT)",description:"Stable but requires continued IV, home infusion possible",next:"osteo-opat"}]},{id:"osteo-discharge",type:"result",module:5,title:"Discharge on Oral Antibiotics",body:`**Discharge criteria met:**
- Afebrile >24-48 hours
- Clinical improvement (decreased pain, improved mobility)
- CRP decreasing or normalized
- Tolerating oral intake
- Oral antibiotic with appropriate spectrum available
- Family demonstrates medication administration understanding
- Follow-up arranged

**Discharge instructions:**
- Complete full antibiotic course (typically 3-4 weeks total)
- Take antibiotics with food if GI upset
- Activity restrictions per orthopedics
- Return precautions: fever, increased pain, redness, swelling

**Follow-up:**
- Orthopedics: 1-2 weeks
- Primary care or ID: 1 week for clinical assessment
- Labs: CRP at 1-2 weeks to confirm continued improvement [1,3]`,recommendation:"Discharge with oral antibiotics. Ensure follow-up with orthopedics and primary care. Total antibiotic duration 3-4 weeks.",confidence:"recommended",citation:[1,3]},{id:"osteo-inpatient",type:"result",module:5,title:"Continue Inpatient Therapy",body:`**Continue hospital admission for:**
- Ongoing IV antibiotic therapy
- Clinical monitoring
- Pending culture results
- Pain management
- Surgical intervention if needed

**Daily assessment:**
- Fever curve
- Pain score and analgesic requirements
- Limb examination (swelling, erythema, range of motion)
- CRP trending (every 2-3 days)

**Criteria for reassessment of surgical need:**
- No improvement after 48-72 hours
- Rising CRP
- New symptoms suggesting abscess

**Consults:**
- Orthopedics (all cases)
- Infectious disease (complex cases, MRSA, multifocal)`,recommendation:"Continue inpatient IV antibiotics. Daily clinical and laboratory monitoring. Orthopedics consultation.",confidence:"recommended",citation:[1]},{id:"osteo-opat",type:"result",module:5,title:"Outpatient Parenteral Therapy (OPAT)",body:`**OPAT may be appropriate when:** [1]
- Clinically improved but oral option not available/suitable
- Stable for discharge
- Reliable family and home infusion support
- PICC line can be placed

**Common OPAT regimens:**
- Ceftriaxone 50-75 mg/kg/day IV, max 2 g/day (labeled as divided q12h; once-daily dosing only if ID agrees), for a confirmed susceptible organism. Not listed by PIDS/IDSA for *S. aureus* AHO; cefazolin is preferred for MSSA
- Vancomycin via home infusion (requires monitoring)

**OPAT considerations:**
- PICC line care and monitoring
- Weekly labs (CBC, CMP, drug levels)
- Regular clinic follow-up
- Risk of line complications (infection, clot, dislodgement)

**Duration:** Typically until criteria for oral transition are met, then switch to oral. [1]

**Recent evidence suggests early oral transition has similar outcomes to prolonged IV therapy, with fewer complications.** Consider oral transition over prolonged OPAT when feasible. [1]`,recommendation:"OPAT with home IV therapy and close monitoring. Consider early transition to oral antibiotics when criteria met.",confidence:"consider",citation:[1]}],b=a.length,c=["Recognition & Assessment","Diagnostic Workup","Empiric Treatment","Surgical Consultation","Disposition & Transition"],d=[{text:"MRI gold standard for diagnosis (sensitivity 90-100%), get within 24-48h",nodeId:"osteo-imaging"},{text:"Blood cultures before antibiotics (positive in 30-60%)",nodeId:"osteo-workup"},{text:"Empiric antibiotics active against S. aureus: cefazolin if low MRSA risk and stable; vancomycin or clindamycin if high MRSA risk or ill-appearing; add cefazolin for Kingella if age <4 years",nodeId:"osteo-abx-mrsa"},{text:"CRP (with or without ESR) as a baseline for monitoring response; no validated diagnostic cutoff, and a normal or mildly elevated CRP does not exclude osteomyelitis",nodeId:"osteo-workup"},{text:"Orthopedic surgery consult for abscess, septic arthritis, or vertebral osteomyelitis",nodeId:"osteo-surgical-consult"},{text:"IV to PO transition when afebrile 24-48h, CRP improving, clinically better",nodeId:"osteo-oral-transition"},{text:"Total antibiotic duration 3-4 weeks minimum (longer for complications)",nodeId:"osteo-disposition"},{text:"Avoid NSAIDs until infection controlled (may mask fever and delay diagnosis)",nodeId:"osteo-clinical"},{text:"S. aureus most common (50-70%), increasing MRSA prevalence",nodeId:"osteo-pathogens"},{text:"Weight-bearing as tolerated - immobilization NOT required",nodeId:"osteo-clinical"}],e=[{num:1,text:"Woods CR, Bradley JS, Chatterjee A, et al. Clinical Practice Guideline by the Pediatric Infectious Diseases Society and the Infectious Diseases Society of America: 2021 Guideline on Diagnosis and Management of Acute Hematogenous Osteomyelitis in Pediatrics. J Pediatric Infect Dis Soc. 2021;10(8):801-844."},{num:2,text:"Dartnell J, Ramachandran M, Katchburian M. Haematogenous acute and subacute paediatric osteomyelitis: a systematic review of the literature. J Bone Joint Surg Br. 2012;94(5):584-595."},{num:3,text:"ACEP Now. Case Report: Five Days of Fever. Accessed 2026."},{num:4,text:"Peltola H, Paakkonen M. Acute osteomyelitis in children. N Engl J Med. 2014;370(4):352-360."},{num:5,text:"Yagupsky P, Porsch E, St Geme JW 3rd. Kingella kingae: an emerging pathogen in young children. Pediatrics. 2011;127(3):557-565."},{num:6,text:"Kocher MS, Zurakowski D, Kasser JR. Differentiating between septic arthritis and transient synovitis of the hip in children: an evidence-based clinical prediction algorithm. J Bone Joint Surg Am. 1999;81(12):1662-1670."},{num:7,text:"Caird MS, Flynn JM, Leung YL, et al. Factors distinguishing septic arthritis from transient synovitis of the hip in children. A prospective study. J Bone Joint Surg Am. 2006;88(6):1251-1257."},{num:8,text:"Monsalve J, Navarro V, Daly MC, et al. Pediatric Musculoskeletal Infection: Trends and Antibiotic Recommendations. J Am Acad Orthop Surg. 2017;25(12):e259-e268."},{num:9,text:"Ceroni D, Cherkaoui A, Ferey S, et al. Kingella kingae osteoarticular infections in young children: clinical features and contribution of a new specific real-time PCR assay to the diagnosis. J Pediatr Orthop. 2010;30(3):301-304."},{num:10,text:"Chambers JB, Forsythe DA, Bertrand SL, et al. Retrospective review of osteoarticular infections in a pediatric sickle cell age group. J Pediatr Orthop. 2000;20(5):682-685."},{num:11,text:"Nwafor CA, Agwu JC, Okafor PU, et al. Mini review Salmonella: A problem in patients with sickle cell anemia. Microb Pathog. 2021;159:105143."},{num:12,text:"Lew DP, Waldvogel FA. Osteomyelitis. Lancet. 2004;364(9431):369-379."},{num:13,text:"Jaramillo D. Infection: musculoskeletal. Pediatr Radiol. 2011;41 Suppl 1:S127-S134."},{num:14,text:"Calhoun JH, Manring MM. Adult osteomyelitis. Infect Dis Clin North Am. 2005;19(4):765-786."}];export{b as PEDS_OSTEOMYELITIS_NODE_COUNT,a as PEDS_OSTEOMYELITIS_NODES,c as PEDS_OSTEOMYELITIS_MODULE_LABELS,d as PEDS_OSTEOMYELITIS_CRITICAL_ACTIONS,e as PEDS_OSTEOMYELITIS_CITATIONS};
