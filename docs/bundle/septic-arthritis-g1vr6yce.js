import"./shared-j3pt7ce0.js";var b=[{text:"Arthrocentesis IMMEDIATELY - do NOT delay for imaging, labs, or coagulopathy",nodeId:"sa-workup-overview"},{text:"Synovial WBC >50,000 only 56% sensitive - 39% culture-positive cases <50K",nodeId:"sa-synovial-fluid"},{text:"Synovial lactate >10 mmol/L: 86% sensitivity, essentially 100% specificity",nodeId:"sa-synovial-fluid"},{text:"Empiric antibiotics: Vancomycin 15-20 mg/kg (MRSA coverage) ± ceftriaxone for gram-neg",nodeId:"sa-empiric-nongc"},{text:"Crystals do NOT exclude infection - dual diagnosis in 1-2%",nodeId:"sa-adult-predictors"},{text:"Hip, shoulder, SI joint → surgical drainage required (not amenable to aspiration)",nodeId:"sa-surgical-drainage"},{text:"Prosthetic joint: synovial WBC >3,000 (MUCH lower threshold than native joint)",nodeId:"sa-prosthetic"},{text:"Gonococcal: ceftriaxone 1g + doxycycline 100mg BID - often managed WITHOUT surgery",nodeId:"sa-gonococcal"}],a=[{id:"sa-start",type:"info",module:1,title:"Septic Arthritis",body:`Septic arthritis is a bacterial infection of a joint space and its synovial fluid. It is an **orthopedic emergency** because irreversible cartilage destruction develops within **8 hours** through proteolytic enzyme release from neutrophils. [1,2]

**Epidemiology:**
- Knee most commonly affected (~50% of cases)
- Bimodal age distribution (young children and adults >55 years)
- Incidence: 2-10 per 100,000 person-years [1]

**Risk factors:** [1,3]
- Age >80 years
- Diabetes mellitus
- Rheumatoid arthritis
- Recent joint surgery or prosthesis
- IVDU
- Immunocompromise (HIV, transplant, biologics)
- Crystal arthropathy (gout, pseudogout)

**Key principle:** Time to diagnosis and treatment directly impacts outcomes. Untreated or delayed treatment leads to permanent joint destruction.`,images:[{src:"images/septic-arthritis/joint-fluid-aspirate.jpg",alt:"Joint fluid aspirate comparison showing turbid synovial fluid",caption:"Synovial fluid aspirate: turbid/purulent fluid (right) vs normal clear fluid (left). Septic arthritis typically shows WBC >50,000/μL with >90% PMNs — however, no WBC threshold absolutely excludes infection. CC BY-SA 3.0 Wikimedia Commons."}],citation:[1,2,3],next:"sa-clinical",summary:"Orthopedic emergency — irreversible cartilage destruction in 8hr; knee most common (50%), bimodal age distribution",skippable:!0},{id:"sa-clinical",type:"info",module:1,title:"Clinical Presentation",body:`**Classic presentation:**
- Joint pain (most sensitive symptom)
- Swelling and effusion
- Warmth and erythema
- Limited range of motion (active AND passive)
- Fever present in **44-97%** (may be absent in elderly/immunocompromised) [1,4]

**Monoarticular in >80% of cases.** [1]

**Physical examination:**
- Joint held in position of maximal comfort (maximizes joint volume)
- Hip: flexed, abducted, externally rotated (FABER position)
- Knee: slightly flexed
- Inability to bear weight or tolerate passive ROM

**Atypical presentations:** [1]
- Polyarticular (10-20%): consider gonococcal, S. aureus bacteremia, endocarditis
- Afebrile: elderly, immunocompromised, chronic infection
- Minimal swelling: deep joints (hip, shoulder, sacroiliac)`,citation:[1,4],next:"sa-pediatric-kocher",summary:"Joint pain + swelling + limited ROM; monoarticular 80%+; fever absent in up to 56% of elderly/immunocompromised",skippable:!0},{id:"sa-pediatric-kocher",type:"info",module:1,title:"Pediatric: Kocher Criteria",body:`**Kocher Criteria** distinguishes septic arthritis from transient synovitis in children with inflamed hip. [5]

**Original 4 criteria:**
1. Fever >38.5C (101.3F)
2. Inability to bear weight
3. ESR >40 mm/hr
4. WBC >12,000 cells/uL

**Probability of septic arthritis:**
- 0 predictors: 0.2%
- 1 predictor: 3%
- 2 predictors: 40%
- 3 predictors: 93.1%
- 4 predictors: 99.6%

**Modified Kocher (Caird) adds CRP as 5th criterion:** [5]
- CRP >2.0 mg/dL (>20 mg/L)
- All 5 factors present: 98% predictive
- CRP is the strongest independent risk factor

**Important limitation:** Kocher criteria were developed for pediatric HIP. Studies show poor performance in adults and limited utility for knee in children. [6]`,citation:[5,6],calculatorLinks:[{id:"kocher-criteria",label:"Kocher Criteria Calculator"}],next:"sa-adult-predictors",summary:"Kocher criteria for pediatric HIP only: 0 predictors=0.2%, 4=99.6%; CRP is strongest independent factor"},{id:"sa-adult-predictors",type:"info",module:1,title:"Adult Risk Stratification",body:`**Kocher criteria have LIMITED utility in adults.** [6]

In the adult population, PMN percentage, ESR, serum WBC, fever, and weight-bearing status were **not significant predictors** of septic arthritis.

**What matters in adults:**
- Clinical suspicion based on risk factors
- Synovial fluid analysis (most important)
- Gram stain and culture

**Newman criteria for adult septic arthritis:** [7]
- Any synovial fluid with organisms on microscopy or culture, OR
- Grossly purulent joint fluid, OR
- Compatible clinical features plus positive blood culture

**Rule of thumb for adults:**
- All acute monoarticular arthritis is septic until proven otherwise
- Maintain high suspicion in patients with risk factors
- Presence of crystal disease does NOT exclude septic arthritis (dual diagnosis in 1-2%) [8]`,citation:[6,7,8],calculatorLinks:[{id:"newman-criteria",label:"Newman Criteria"}],next:"sa-ddx",summary:"Kocher has LIMITED adult utility — crystals do NOT exclude infection (1-2% dual diagnosis); all acute monoarthritis is septic until proven otherwise",safetyLevel:"warning"},{id:"sa-ddx",type:"question",module:1,title:"Differential Diagnosis",body:`**Key differentials for acute monoarticular arthritis:**

**Crystal arthropathies:** Gout, pseudogout (CPPD)
- Can coexist with infection
- Presence of crystals does NOT rule out infection [8]

**Reactive arthritis:** Post-infectious (GI, GU), usually days-weeks after infection

**Trauma:** Hemarthrosis, internal derangement

**Inflammatory:** RA flare, psoriatic arthritis

**Other infections:** Lyme arthritis (endemic areas), viral arthritis, tuberculous arthritis

What is the clinical scenario?`,citation:[8],options:[{label:"Native joint concern",description:"No prosthetic joint, standard evaluation",next:"sa-workup-overview"},{label:"Prosthetic joint infection",description:"Total knee/hip replacement or other prosthesis",next:"sa-prosthetic",urgency:"urgent"}],summary:"Distinguish native vs prosthetic joint, gout/pseudogout coexistence, and reactive arthritis in differential"},{id:"sa-workup-overview",type:"info",module:2,title:"Diagnostic Workup Overview",body:`**Arthrocentesis is the gold standard.** [1]

Do NOT delay arthrocentesis for:
- Blood tests to return
- Imaging to be performed
- Coagulopathy (relative, not absolute contraindication)
- Overlying cellulitis (approach from unaffected area)

**Labs to order:**
- CBC, CMP, ESR, CRP
- Blood cultures (positive in up to 66% of bacterial septic arthritis) [4]
- Procalcitonin if available

**Serum markers are NOT reliable for diagnosis:** [9]
- Cannot rule in or rule out septic arthritis
- CRP >10 mg/L is suggestive but not diagnostic
- ESR and WBC have poor discriminatory value
- Mean synovial WBC 70,581 in septic vs 26,758 in non-septic [10]

**Key principle:** Synovial fluid analysis is the diagnostic cornerstone. All other tests are adjunctive.`,citation:[1,4,9,10],next:"sa-synovial-fluid",summary:"Arthrocentesis is gold standard — do NOT delay for labs, imaging, or coagulopathy; serum markers unreliable for diagnosis"},{id:"sa-synovial-fluid",type:"info",module:2,title:"Synovial Fluid Analysis",body:`**Collect for:** [1,10]
- Cell count with differential
- Gram stain
- Culture (aerobic and anaerobic)
- Crystal analysis (polarized microscopy)
- Consider: lactate, glucose

**Synovial WBC interpretation:** [10,11]

| WBC Count | +LR | Sensitivity | Specificity |
|-----------|-----|-------------|-------------|
| >25,000/mm3 | 3.2 | 73% | 77% |
| >50,000/mm3 | 4.7 | 56% | 90% |
| >100,000/mm3 | 13.2 | 19% | 99% |
| >90% PMNs | 2.7 | 60% | 78% |

**Critical point:** The traditional 50,000 cutoff has only **56-61% sensitivity**. [10]
- 39% of culture-positive cases have WBC <50,000
- Use clinical judgment, not just the number

**Synovial lactate >10 mmol/L:** [11]
- +LR: Infinite (essentially 100% specificity)
- Sensitivity 86%
- Most discriminating single test if available`,citation:[1,10,11],calculatorLinks:[{id:"synovial-wbc",label:"Synovial WBC Interpreter"}],next:"sa-prior-abx",summary:"WBC >50K only 56% sensitive — 39% culture-positive have <50K; synovial lactate >10 mmol/L is best single test (86% sens, ~100% spec)",safetyLevel:"warning"},{id:"sa-prior-abx",type:"info",module:2,title:"Effect of Prior Antibiotics",body:`**Antibiotics before arthrocentesis alter synovial WBC thresholds.** [12]

**Without prior antibiotics:**
- Optimal cutoff: >33,000 cells
- Sensitivity 96%, Specificity 95%

**With prior antibiotics (within 24h):**
- Optimal cutoff: >16,000 cells
- Sensitivity 82%, Specificity 76%

**Key implications:**
- Lower threshold if patient received antibiotics
- Culture sensitivity reduced >30% if LP >4 hours after antibiotics
- N. meningitidis can sterilize within 2 hours [13]
- PCR remains reliable even after antibiotic exposure

**Clinical approach:**
- If high suspicion and patient on antibiotics, treat empirically
- Send cultures anyway (may still grow organism)
- Consider PCR if available`,citation:[12,13],next:"sa-gram-stain",summary:"Prior antibiotics lower WBC cutoff to >16K (vs >33K without); culture sensitivity drops >30% if abx given >4hr before tap"},{id:"sa-gram-stain",type:"info",module:2,title:"Gram Stain & Culture",body:`**Gram stain:** [1,4]
- Sensitivity: only 29-50% (identifies organisms in only 1/3 of cases)
- Specificity: >97%
- Positive = treat
- Negative = does NOT rule out infection

**Culture:** [1]
- Non-gonococcal: >90% positive
- Gonococcal: only 25-70% positive (fastidious organism)
- Request specifically if gonococcal suspected
- Consider blood culture bottles for small volumes

**Microbiology by patient population:** [1,2]

| Organism | Proportion | Population |
|----------|------------|------------|
| S. aureus | 50-70% | All ages, most common |
| Streptococci | 15-20% | Children, elderly |
| Gram-negatives | 10-20% | Neonates, elderly, IVDU, immunocompromised |
| N. gonorrhoeae | ~20% | Sexually active young adults |
| P. aeruginosa | 5-10% | IVDU, immunocompromised |`,citation:[1,2,4],next:"sa-imaging",summary:"Gram stain only 29-50% sensitive — negative does NOT rule out infection; S. aureus is most common organism (50-70%)",skippable:!0},{id:"sa-imaging",type:"info",module:2,title:"Imaging",body:`**Plain radiographs:** [1]
- Limited utility for acute septic arthritis
- May show: soft tissue swelling, effusion, periarticular osteopenia
- Useful for: baseline, excluding fracture, detecting osteomyelitis (late)
- Changes take 10-14 days to appear

**Ultrasound:** [1]
- Excellent for confirming effusion
- Guides arthrocentesis (improves success rate)
- Can detect as little as 1-2 mL fluid
- Preferred for hip and shoulder aspiration

**MRI:** [1]
- Most sensitive for early detection
- Detects effusion, synovial enhancement, adjacent osteomyelitis
- Useful when clinical suspicion high but initial workup equivocal
- Should NOT delay treatment

**CT:** Reserved for complex anatomy or procedural planning (sacroiliac, sternoclavicular)`,citation:[1],next:"sa-pathogen-branch",summary:"US guides aspiration and confirms effusion; MRI most sensitive for early detection; plain films have limited acute utility",skippable:!0},{id:"sa-pathogen-branch",type:"question",module:2,title:"Suspected Pathogen Type",body:`Based on clinical presentation and risk factors, what is the most likely etiology? [1,2,14]

**Gonococcal clues:**
- Young, sexually active patient
- Migratory polyarthralgia/polyarthritis
- Tenosynovitis (especially wrists, fingers, ankles)
- Dermatitis-arthritis syndrome (pustular/vesicular skin lesions)
- 4:1 female predominance

**Non-gonococcal clues:**
- Monoarticular (large joint)
- Risk factors: DM, RA, prosthetic joint, IVDU
- Toxic-appearing patient
- Purulent aspirate`,citation:[1,2,14],calculatorLinks:[{id:"gc-arthritis",label:"GC vs Non-GC Guide"}],options:[{label:"Non-gonococcal (most common)",description:"S. aureus, streptococci, gram-negatives",next:"sa-empiric-nongc"},{label:"Gonococcal suspected",description:"Young, sexually active, migratory arthritis, skin lesions",next:"sa-gonococcal"},{label:"Uncertain - cover both",description:"Cannot differentiate clinically",next:"sa-empiric-broad",urgency:"urgent"}],summary:"Gonococcal clues: young, migratory polyarthritis, tenosynovitis, pustules; non-GC: monoarticular, toxic, purulent"},{id:"sa-empiric-nongc",type:"info",module:3,title:"Empiric: Non-Gonococcal",body:`**Empiric regimen for non-gonococcal septic arthritis:** [1,2,15]

**Standard coverage (gram-positive focus):**
- [Vancomycin](#/drug/vancomycin/septic arthritis) 15-20 mg/kg IV q8-12h
  - Covers MRSA (up to 50% of S. aureus in some regions)
  - Target trough 15-20 mcg/mL

**Add gram-negative coverage if:** [1]
- IVDU (Pseudomonas risk)
- Immunocompromised
- Elderly
- Gram stain shows gram-negative rods
- Neonates

**Gram-negative options:**
- [Ceftriaxone](#/drug/ceftriaxone/septic arthritis) 2g IV q24h, OR
- [Cefepime](#/drug/cefepime/septic arthritis) 2g IV q8h (if Pseudomonas concern), OR
- [Gentamicin](#/drug/gentamicin/septic arthritis) 5 mg/kg IV q24h

**MSSA confirmed:**
- De-escalate to [Nafcillin](#/drug/nafcillin/MSSA septic arthritis) 2g IV q4h OR [Cefazolin](#/drug/cefazolin/septic arthritis) 2g IV q8h`,citation:[1,2,15],summary:"Vancomycin 15-20mg/kg IV for MRSA coverage; add ceftriaxone 2g for gram-neg risk (IVDU, immunocompromised, elderly)",treatment:{firstLine:{drug:"Vancomycin",dose:"15-20 mg/kg",route:"IV",frequency:"q8-12h",duration:"3-4 weeks total",notes:"Add ceftriaxone if gram-negative risk; target trough 15-20 mcg/mL"},alternative:{drug:"Vancomycin + Ceftriaxone",dose:"Vancomycin 15-20 mg/kg; Ceftriaxone 2g",route:"IV",frequency:"Vancomycin q8-12h; Ceftriaxone q24h",duration:"3-4 weeks total",notes:"Broad coverage for IVDU, immunocompromised, or uncertain gram stain"},monitoring:"Vancomycin trough levels; renal function; daily joint assessment"},next:"sa-drainage"},{id:"sa-gonococcal",type:"info",module:3,title:"Gonococcal Septic Arthritis (DGI)",body:`**Disseminated gonococcal infection (DGI)** presents as: [14,16]
- Arthritis-dermatitis syndrome (60%): migratory polyarthralgia, tenosynovitis, pustular skin lesions
- Localized septic arthritis (40%): monoarticular, purulent

**Treatment:** [16]
- [Ceftriaxone](#/drug/ceftriaxone/gonococcal arthritis) 1g IV/IM q24h
- Continue until 24-48h after clinical improvement
- Transition to oral (total 7+ days):
  - Cefixime 400mg PO BID, OR
  - Fluoroquinolone (only if susceptibility confirmed)

**MUST co-treat for Chlamydia:** [16]
- Doxycycline 100mg PO BID x 7 days, OR
- Azithromycin 1g PO x 1

**Key differences from non-gonococcal:**
- Often managed WITHOUT surgical drainage
- Lower WBC in synovial fluid
- Culture positive only 25-70%
- Consider NAAT on synovial fluid, urethral/cervical/pharyngeal swabs`,citation:[14,16],summary:"Ceftriaxone 1g + doxycycline for chlamydia coverage; often managed WITHOUT surgery; culture positive only 25-70%",treatment:{firstLine:{drug:"Ceftriaxone + Doxycycline",dose:"Ceftriaxone 1g; Doxycycline 100mg",route:"Ceftriaxone IV/IM; Doxycycline PO",frequency:"Ceftriaxone q24h; Doxycycline BID",duration:"Ceftriaxone until 24-48h after improvement, then oral for total 7+ days; Doxycycline x 7 days",notes:"Test for HIV, syphilis, hepatitis; partner notification required"},monitoring:"Daily clinical assessment; repeat cultures; STI screening results"},next:"sa-gc-drainage"},{id:"sa-empiric-broad",type:"info",module:3,title:"Empiric: Broad Coverage",body:`**When uncertain between gonococcal and non-gonococcal:** [1,2,16]

**Empiric regimen:**
- [Vancomycin](#/drug/vancomycin/septic arthritis) 15-20 mg/kg IV q8-12h
  PLUS
- [Ceftriaxone](#/drug/ceftriaxone/septic arthritis) 2g IV q24h
  PLUS
- Empiric Chlamydia coverage: Doxycycline 100mg PO BID x 7 days

**This covers:**
- MRSA and MSSA
- Streptococci
- Most gram-negatives
- N. gonorrhoeae
- C. trachomatis (empiric PO)

**De-escalate based on:**
- Culture and sensitivity results
- Clinical response
- NAAT results for gonococcal

**Duration:** [1,15]
- Non-gonococcal: 3-4 weeks total (2 weeks IV, then oral if appropriate)
- Gonococcal: 7+ days (shorter course)`,citation:[1,2,15,16],summary:"Vancomycin + ceftriaxone + doxycycline covers MRSA, gram-neg, GC, and chlamydia — de-escalate by cultures",treatment:{firstLine:{drug:"Vancomycin + Ceftriaxone + Doxycycline",dose:"Vancomycin 15-20 mg/kg; Ceftriaxone 2g; Doxycycline 100mg",route:"Vancomycin IV; Ceftriaxone IV; Doxycycline PO",frequency:"Vancomycin q8-12h; Ceftriaxone q24h; Doxycycline BID",duration:"De-escalate based on cultures",notes:"Broadest coverage when etiology uncertain"},monitoring:"Vancomycin trough levels; cultures; NAAT; clinical response"},next:"sa-drainage"},{id:"sa-prosthetic",type:"info",module:3,title:"Prosthetic Joint Infection (PJI)",body:`**Prosthetic joint infection requires different thresholds and approach.** [17]

**MSIS 2018 Diagnostic Criteria:** [17]

**Major Criteria (definitive):**
- Two positive cultures of same organism, OR
- Sinus tract communicating with joint

**Minor Criteria (point-based):**
- Serum CRP >1 mg/dL (2 points)
- Serum ESR >30 mm/hr (1 point)
- D-dimer >860 ng/mL (2 points)
- Synovial WBC >3,000/uL (3 points) - MUCH lower than native joint
- Synovial PMN >80% (2 points)
- Alpha-defensin positive (3 points)
- Single positive culture (2 points)
- Positive histology (3 points)
- Purulence (3 points)

**Score interpretation:** >/=6 = infected; 4-5 = inconclusive; </=3 = not infected

**Management:** Orthopedic surgery consultation required. Options include DAIR (debridement, antibiotics, implant retention), one-stage revision, two-stage revision, or chronic suppression.`,citation:[17],next:"sa-pji-tx",summary:"Prosthetic joint: synovial WBC >3000 (MUCH lower threshold); MSIS 2018 point-based criteria for diagnosis"},{id:"sa-pji-tx",type:"info",module:3,title:"PJI: ED Management",body:`**ED role in prosthetic joint infection:** [17]

**Immediate actions:**
1. Arthrocentesis (if safe and not planned for OR)
2. Blood cultures
3. Empiric antibiotics (after cultures obtained)
4. Orthopedic surgery consultation
5. Infectious disease consultation

**Empiric antibiotics:** [17]
- [Vancomycin](#/drug/vancomycin/septic arthritis) 15-20 mg/kg IV q8-12h
  PLUS
- [Cefepime](#/drug/cefepime/septic arthritis) 2g IV q8h (gram-negative coverage including Pseudomonas)

**Special considerations:**
- Add [Rifampin](#/drug/rifampin/pji) 300-450mg PO BID once sensitivities known (biofilm penetration)
- Duration: typically 6 weeks IV + prolonged oral suppression
- Implant retention (DAIR) only for:
  - Early infection (<3 months post-op)
  - Acute hematogenous (<3 weeks symptoms)
  - Stable, well-fixed implant
  - Susceptible organism`,citation:[17],next:"sa-admit",summary:"Vancomycin + cefepime for PJI; ortho + ID consult; rifampin for biofilm penetration once sensitivities known"},{id:"sa-drainage",type:"info",module:4,title:"Joint Drainage",body:`**Source control is essential.** Antibiotics alone are insufficient. [1,18]

**Drainage options:** [18]

**1. Serial arthrocentesis (needle aspiration):**
- Minimally invasive
- Can repeat daily until effusion resolves
- Effective for accessible joints (knee, ankle, elbow, wrist)
- May be sufficient for gonococcal and some streptococcal infections

**2. Arthroscopic irrigation & debridement:**
- Breaks down loculations
- Removes necrotic tissue
- 91% cure rate with systemic antibiotics [18]
- Better outcomes than arthrotomy in some studies

**3. Arthrotomy (open surgical drainage):**
- Reserved for: failed arthroscopy, hip, shoulder, SI joint
- Required if: osteomyelitis, retained hardware, virulent organisms

**Evidence comparison:** [18]
Multiple studies show no significant difference between serial aspiration and surgical lavage for uncomplicated native joint septic arthritis.`,citation:[1,18],next:"sa-drainage-decision",summary:"Antibiotics alone insufficient — serial aspiration, arthroscopy, or arthrotomy; no significant outcome difference between approaches"},{id:"sa-drainage-decision",type:"question",module:4,title:"Drainage Approach",body:"Select the appropriate drainage strategy based on joint and clinical factors: [18]",citation:[18],options:[{label:"Serial arthrocentesis",description:"Accessible joint, no loculations, responding to treatment",next:"sa-serial-aspiration"},{label:"Surgical consultation for OR drainage",description:"Hip/shoulder, failed aspiration, loculated, osteomyelitis, PJI",next:"sa-surgical-drainage",urgency:"urgent"}],summary:"Choose serial aspiration for accessible joints vs surgical drainage for hip/shoulder/SI or failed aspiration"},{id:"sa-serial-aspiration",type:"info",module:4,title:"Serial Arthrocentesis Protocol",body:`**Serial aspiration approach:** [18]

**Technique:**
- Aspirate joint daily (or BID if rapidly reaccumulating)
- Document volume removed
- Send initial fluid for analysis; subsequent taps for culture only if deteriorating
- Use ultrasound guidance for optimal drainage

**Success indicators:**
- Decreasing effusion volume
- Improving synovial WBC count
- Clinical improvement (pain, ROM, fever)

**When to escalate to surgery:** [18]
- Effusion persists beyond 5-7 days
- Synovial WBC not improving
- Clinical deterioration
- Loculations identified on imaging

**Joints amenable to serial aspiration:**
- Knee (most common)
- Ankle
- Elbow
- Wrist
- Small joints of hands/feet`,citation:[18],next:"sa-duration",summary:"Aspirate daily until effusion resolves; escalate to surgery if no improvement by 5-7 days or loculations found"},{id:"sa-surgical-drainage",type:"info",module:4,title:"Surgical Drainage Indications",body:`**Indications for surgical irrigation & debridement:** [1,18]

**Absolute:**
- Hip joint (difficult to aspirate, high complication rate)
- Shoulder joint
- Sternoclavicular/sacroiliac joints
- Prosthetic joint infection
- Osteomyelitis coexisting with septic arthritis
- Failed serial aspiration (no improvement in 5-7 days)

**Relative:**
- Virulent organism (MRSA, Pseudomonas)
- Immunocompromised patient
- Loculated effusion
- Significant soft tissue involvement

**Arthroscopic vs open:**
- Arthroscopy preferred for knee (shorter stay, better outcomes) [18]
- Open arthrotomy for hip, complex cases
- Repeat I&D if poor response

**Consult orthopedic surgery EARLY** - do not delay for imaging or serial aspiration if surgery clearly indicated.`,citation:[1,18],next:"sa-duration",summary:"Hip, shoulder, SI joint require surgical drainage — consult ortho EARLY; do not delay for serial aspiration"},{id:"sa-gc-drainage",type:"info",module:4,title:"Gonococcal: Drainage Approach",body:`**Gonococcal septic arthritis often managed WITHOUT surgical drainage.** [14,16]

**Typically adequate:**
- Serial arthrocentesis for initial drainage
- May need 1-3 aspirations
- Good response to antibiotics alone

**Consider surgical drainage if:** [14]
- Purulent effusion with large volume
- No improvement after 3-4 days of antibiotics
- Hip or shoulder involvement
- Immunocompromised patient

**Key differences from non-gonococcal:**
- Less joint destruction (less aggressive organism)
- Better prognosis overall
- Shorter antibiotic duration (7+ days vs 3-4 weeks)

**Partner notification and STI screening required:** [16]
- HIV testing
- Syphilis serology
- Hepatitis B/C screening
- Notify sexual partners from past 60 days`,citation:[14,16],next:"sa-duration",summary:"GC arthritis often managed without surgery — 1-3 aspirations usually sufficient; partner notification and STI screening required"},{id:"sa-duration",type:"info",module:5,title:"Antibiotic Duration",body:`**Treatment duration by pathogen:** [1,15]

| Organism | Total Duration | IV Phase |
|----------|---------------|----------|
| S. aureus | 3-4 weeks | 2-3 weeks |
| Streptococci | 2-3 weeks | 1-2 weeks |
| N. gonorrhoeae | 7-14 days | Until improved |
| Gram-negatives | 3-4 weeks | 2-3 weeks |
| P. aeruginosa | 4-6 weeks | 3-4 weeks |

**IV to oral transition criteria:** [15]
- Clinical improvement (decreasing pain, swelling, fever)
- Decreasing inflammatory markers (CRP, ESR)
- Organism susceptible to oral agent with good bioavailability
- Patient tolerating oral intake
- Adequate absorption (no GI issues)

**Oral options:** [15]
- Fluoroquinolones (good bone/joint penetration)
- TMP-SMX (for MRSA)
- Doxycycline (some gram-positives)
- Rifampin (adjunct, not monotherapy)`,citation:[1,15],next:"sa-monitoring",summary:"S. aureus 3-4wk, Strep 2-3wk, GC 7-14d, Pseudomonas 4-6wk; IV-to-oral when clinically improving with susceptible oral agent",skippable:!0},{id:"sa-monitoring",type:"info",module:5,title:"Treatment Monitoring",body:`**Response assessment:** [1]

**Clinical:**
- Daily joint exam (effusion, warmth, ROM)
- Fever curve
- Pain level
- Ability to bear weight

**Laboratory:**
- CRP most useful - rises within hours, normalizes within 1 week with effective treatment [1]
- ESR slower to normalize (may remain elevated for weeks)
- WBC less helpful
- Repeat synovial fluid if poor response

**Expected timeline:**
- Fever: resolves 48-72h
- Joint pain: improves 3-5 days
- CRP: decreasing by day 3-5
- Full ROM: weeks to months

**Poor response (investigate for):**
- Wrong antibiotic (resistance, wrong bug)
- Inadequate drainage
- Abscess formation
- Osteomyelitis
- Drug fever
- Secondary site of infection`,citation:[1],next:"sa-dispo",summary:"CRP most useful trend marker — normalizes within 1 week; poor response: wrong antibiotic, inadequate drainage, or abscess",skippable:!0},{id:"sa-dispo",type:"question",module:5,title:"Disposition",body:`**All patients with suspected or confirmed septic arthritis require admission.** [1]

Determine appropriate level of care:`,citation:[1],options:[{label:"Medical floor admission",description:"Stable vitals, single joint, IV antibiotics, ortho consult",next:"sa-admit"},{label:"ICU admission",description:"Sepsis/septic shock, multisystem involvement, polyarticular with bacteremia",next:"sa-icu",urgency:"critical"}],summary:"ALL suspected septic arthritis requires admission — determine floor vs ICU based on hemodynamic status"},{id:"sa-admit",type:"result",module:5,title:"Medical Floor Admission",body:`**Admission orders:** [1]

**Consultations:**
- Orthopedic surgery (all cases)
- Infectious disease (recommended)

**Antibiotics:**
- Continue empiric IV antibiotics per earlier recommendations
- De-escalate when culture and sensitivities available

**Monitoring:**
- Daily joint exam
- Serial CRP (most useful for trend)
- Repeat imaging if clinical concern for complications

**Activity:**
- Non-weight bearing initially
- Physical therapy when infection controlled
- Splinting for comfort (not immobilization)

**Length of stay:**
- Typically 3-7 days for initial IV phase
- May extend if surgical intervention needed
- Transition to OPAT (outpatient parenteral antibiotic therapy) when stable`,recommendation:"Admit to medical floor for IV antibiotics, serial drainage, and orthopedic consultation. ID consultation recommended.",confidence:"definitive",citation:[1]},{id:"sa-icu",type:"result",module:5,title:"ICU Admission",body:`**ICU admission criteria:** [1]

**Indications:**
- Sepsis or septic shock
- Polyarticular septic arthritis with bacteremia
- Endocarditis suspected (S. aureus bacteremia)
- Necrotizing fasciitis or significant soft tissue involvement
- Respiratory failure
- Hemodynamic instability requiring vasopressors

**ICU management:**
- Aggressive fluid resuscitation
- Vasopressors if needed
- Broad-spectrum antibiotics
- Urgent surgical consultation for source control
- TTE/TEE if S. aureus bacteremia (endocarditis screening)

**Prognosis:**
- Overall mortality 5-15% for septic arthritis
- Higher with delayed treatment, virulent organisms, or comorbidities
- Functional outcomes worse with: hip involvement, delayed treatment, elderly`,recommendation:"ICU admission for sepsis management, aggressive resuscitation, and emergent surgical consultation for source control.",confidence:"definitive",citation:[1]}],c=a.length,d=["Recognition","Workup","Empiric Treatment","Drainage","Disposition"],e=[{num:1,text:"Shirtliff ME, Mader JT. Acute septic arthritis. Clin Microbiol Rev. 2002;15(4):527-544."},{num:2,text:"Mathews CJ, Weston VC, Jones A, et al. Bacterial septic arthritis in adults. Lancet. 2010;375(9717):846-855."},{num:3,text:"Kaandorp CJ, Krijnen P, Moens HJ, et al. The outcome of bacterial arthritis: a prospective community-based study. Arthritis Rheum. 1997;40(5):884-892."},{num:4,text:"van de Beek D, de Gans J, Spanjaard L, et al. Clinical features and prognostic factors in adults with bacterial meningitis. N Engl J Med. 2004;351(18):1849-1859."},{num:5,text:"Kocher MS, Zurakowski D, Kasser JR. Differentiating between septic arthritis and transient synovitis of the hip in children: an evidence-based clinical prediction algorithm. J Bone Joint Surg Am. 1999;81(12):1662-1670."},{num:6,text:"Obey MR, Minaie A, Engel E, et al. The modified Kocher criteria for septic hip: Does it apply to the knee? J Pediatr Orthop. 2022;42(7):e716-e721."},{num:7,text:"Newman JH. Review of septic arthritis throughout the antibiotic era. Ann Rheum Dis. 1976;35(3):198-205."},{num:8,text:"Flowers SA, Scoville C, Engstrom JE, et al. Synovial cell count poorly predicts septic arthritis in the presence of crystalline arthropathy. Am J Emerg Med. 2020;38(9):1835-1839."},{num:9,text:"Margaretten ME, Kohlwes J, Moore D, et al. Does this adult patient have septic arthritis? JAMA. 2007;297(13):1478-1488."},{num:10,text:"Li SF, Cassidy C, Chang C, et al. Diagnostic utility of laboratory tests in septic arthritis. Emerg Med J. 2007;24(2):75-77."},{num:11,text:"Carpenter CR, Schuur JD, Everett WW, et al. Evidence-based diagnostics: adult septic arthritis. Acad Emerg Med. 2011;18(8):781-796."},{num:12,text:"Lenski M, Scherer MA. Optimal synovial fluid leukocyte count cutoff for diagnosing native joint septic arthritis after antibiotics. J Am Acad Orthop Surg. 2021;29(24):1059-1067."},{num:13,text:"Costerus JM, Brouwer MC, Bijlsma MW, et al. Community-acquired bacterial meningitis. Curr Opin Infect Dis. 2017;30(1):135-141."},{num:14,text:"Rice PA. Gonococcal arthritis (disseminated gonococcal infection). Infect Dis Clin North Am. 2005;19(4):853-861."},{num:15,text:"Coakley G, Mathews C, Field M, et al. BSR & BHPR, BOA, RCGP and BSAC guidelines for management of the hot swollen joint in adults. Rheumatology. 2006;45(8):1039-1041."},{num:16,text:"Centers for Disease Control and Prevention. Sexually transmitted infections treatment guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187."},{num:17,text:"Parvizi J, Tan TL, Goswami K, et al. The 2018 definition of periprosthetic hip and knee infection: an evidence-based and validated criteria. J Arthroplasty. 2018;33(5):1309-1314."},{num:18,text:"Flores-Robles BJ, Jimenez-Palop M, Munoz-Torrero JJ, et al. Medical versus surgical approach to initial treatment in septic arthritis. J Clin Rheumatol. 2019;25(1):1-7."}];export{c as SEPTIC_ARTHRITIS_NODE_COUNT,a as SEPTIC_ARTHRITIS_NODES,d as SEPTIC_ARTHRITIS_MODULE_LABELS,b as SEPTIC_ARTHRITIS_CRITICAL_ACTIONS,e as SEPTIC_ARTHRITIS_CITATIONS};
