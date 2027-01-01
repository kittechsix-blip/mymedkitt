import"./shared-bhdkw3cb.js";var n=[{text:"Assess if child is systemically ill or well-appearing",nodeId:"peds-arth-sick-well"},{text:"Obtain arthrocentesis for suspected septic arthritis",nodeId:"peds-arth-septic-workup"},{text:"Apply Kocher criteria for septic arthritis risk stratification",nodeId:"peds-arth-septic-workup"},{text:"Give empiric IV antibiotics if high suspicion for septic joint",nodeId:"peds-arth-septic-workup"},{text:"Obtain hip ultrasound for all pediatric hip pain",nodeId:"peds-arth-hip-approach"},{text:"Rule out SCFE with frog-leg lateral radiograph in adolescents",nodeId:"peds-arth-hip-approach"},{text:"Consider malignancy in children with night pain, systemic symptoms",nodeId:"peds-arth-malignancy"},{text:"Urgent orthopedics consult for suspected septic arthritis",nodeId:"peds-arth-septic-workup"}],d=[{id:"peds-arth-start",type:"info",module:1,title:"Pediatric Arthritis: Initial Assessment",body:`**Joint pain is common (5% of pediatric ED visits) but includes life- and limb-threatening diagnoses.**

**The "Big 6" Not to Miss:**
1. **Septic arthritis** - cartilage destruction within hours
2. **Osteomyelitis** - often presents as joint pain
3. **Malignancy** - leukemia presents with bone/joint pain in 25-43%
4. **SCFE** - orthopedic emergency if unstable
5. **Non-accidental injury** - always consider in young children
6. **Inflammatory arthritis** - requires timely diagnosis

**Initial Assessment Framework:**
1. **Is the child sick or well?**
2. **Is there TRUE arthritis?** (swelling, warmth, effusion, decreased ROM)
3. **Monoarticular or polyarticular?**
4. **What is the age?** (guides differential)
5. **Is there fever?** (key discriminating factor)

**Pearl:** Pain > swelling suggests infection or malignancy. Swelling > pain suggests inflammatory arthritis. [1][2]`,citation:[1,2],calculatorLinks:[{id:"peds-arth-pattern-matcher",label:"Age/Pattern Differential"}],next:"peds-arth-sick-well",summary:"Big 6 not to miss: septic arthritis, osteomyelitis, malignancy, SCFE, NAI, inflammatory arthritis; pain>swelling = infection/malignancy"},{id:"peds-arth-sick-well",type:"question",module:1,title:"Is the Child Sick or Well?",body:`**Septic arthritis, osteomyelitis, and malignancy present with systemically ill children.**

**Signs of ill appearance:**
- High fever (>38.5C / 101.3F)
- Toxic-appearing, listless
- Refuses to bear weight
- Severe pain with any movement
- Tachycardia, poor perfusion

**Signs of well appearance:**
- Afebrile or low-grade fever
- Active, playful between exams
- Will bear weight (even with limp)
- Pain with extremes of motion only
- Normal vital signs

**Critical Question:** Can the child bear weight on the affected limb?`,citation:[1,2],options:[{label:"ILL-appearing",description:"Fever, toxic, refuses weight-bearing, severe pain",next:"peds-arth-septic-workup",urgency:"critical"},{label:"WELL-appearing",description:"Afebrile or low-grade, active, will bear weight",next:"peds-arth-joint-count"},{label:"Hip pain specifically",description:"Hip/groin/thigh pain (any appearance)",next:"peds-arth-hip-approach"}],summary:"Sick vs well appearance drives urgency; ill + fever + refuses weight-bearing = septic arthritis until proven otherwise"},{id:"peds-arth-joint-count",type:"question",module:1,title:"Joint Involvement Pattern",body:`**Monoarticular vs polyarticular guides differential significantly.**

**Monoarticular (single joint):**
- Septic arthritis (until proven otherwise)
- Transient synovitis
- Trauma
- Osteomyelitis (near joint)
- Lyme arthritis
- Early JIA (oligoarticular)

**Oligoarticular (2-4 joints):**
- JIA (most common)
- Reactive arthritis
- HSP
- Early polyarticular process

**Polyarticular (5+ joints):**
- JIA (RF+ or RF-)
- Systemic JIA
- Viral arthritis
- Acute rheumatic fever
- SLE, other CTD

How many joints are involved?`,citation:[2,3],options:[{label:"Single joint (monoarticular)",description:"One joint affected",next:"peds-arth-mono-duration"},{label:"2-4 joints (oligoarticular)",description:"Few joints affected",next:"peds-arth-oligo-eval"},{label:"5+ joints (polyarticular)",description:"Many joints affected",next:"peds-arth-poly-eval"}],summary:"Mono = septic until proven otherwise; oligo (2-4) = JIA, reactive, HSP; poly (5+) = JIA, viral, ARF"},{id:"peds-arth-mono-duration",type:"question",module:1,title:"Duration of Symptoms",body:`**Duration helps differentiate acute infectious from chronic inflammatory causes.**

**Acute (<2 weeks):**
- Septic arthritis
- Transient synovitis
- Trauma
- Reactive arthritis (post-viral/enteric)
- Lyme arthritis
- Osteomyelitis

**Subacute (2-6 weeks):**
- Evolving JIA
- Reactive arthritis
- Post-streptococcal
- Chronic osteomyelitis

**Chronic (>6 weeks):**
- JIA (by definition)
- Lyme arthritis (recurrent)
- Malignancy
- Orthopedic causes (Perthes, SCFE)

**Pearl:** JIA requires symptoms >6 weeks for diagnosis. Acute presentations should focus on ruling out infection.`,citation:[2,3],options:[{label:"Acute (<2 weeks)",description:"Recent onset symptoms",next:"peds-arth-acute-mono"},{label:"Subacute/Chronic (>2 weeks)",description:"Prolonged symptoms",next:"peds-arth-chronic-eval"}],summary:"Acute <2wk: focus on infection; chronic >6wk: JIA by definition; duration guides differential and urgency"},{id:"peds-arth-acute-mono",type:"question",module:1,title:"Acute Monoarticular Arthritis",body:`**Acute monoarticular arthritis = SEPTIC ARTHRITIS until proven otherwise.**

**Key differentiating features:**

| Feature | Septic Arthritis | Transient Synovitis |
|---------|-----------------|---------------------|
| Appearance | Ill/toxic | Well |
| Fever | High (>38.5C) | Absent or low-grade |
| Weight bearing | Refuses | Usually preserved |
| ESR | >40 mm/hr | <20 mm/hr |
| CRP | >20 mg/L | <20 mg/L |
| WBC | >12,000 | <12,000 |

**Most common joints:**
- **Knee (40%)** - most common overall
- **Hip (25%)** - highest morbidity if missed
- **Ankle (15%)**
- **Elbow, wrist, shoulder** - less common

Which joint is primarily affected?`,citation:[1,4],calculatorLinks:[{id:"peds-arth-kocher",label:"Kocher Criteria"},{id:"peds-arth-caird",label:"Caird Criteria (Modified Kocher)"}],options:[{label:"Hip",description:"Hip, groin, or referred thigh/knee pain",next:"peds-arth-hip-approach"},{label:"Knee",description:"Knee swelling/pain",next:"peds-arth-knee-approach"},{label:"Other joint",description:"Ankle, elbow, wrist, shoulder",next:"peds-arth-other-joint"}]},{id:"peds-arth-hip-approach",type:"info",module:2,title:"Hip Pain: The Classic Pediatric Dilemma",summary:"Transient synovitis vs septic hip is defining ED challenge; FABER position of comfort; ultrasound effusion does not differentiate",body:`**Transient synovitis vs septic hip is the defining ED challenge.**

**Both present with:**
- Atraumatic, acutely irritable hip
- Limp or refusal to bear weight
- Limited range of motion
- Possible effusion on ultrasound

**Position of comfort:**
- Hip held in flexion, abduction, external rotation (FABER)
- This position maximizes joint capsule volume

**Ultrasound findings:**
- Effusion present in BOTH conditions
- Effusion >5mm capsule-to-bone OR >2mm compared to other side
- **Effusion does NOT differentiate** - present in 46-86% of transient synovitis

**Age distribution:**
- **Transient synovitis:** 3-8 years (peak 4-5 years)
- **Septic arthritis:** Any age, peak <3 years

**History clue:** Recent viral URI in transient synovitis (in ~1/3 of cases)

**ALWAYS examine the knee** when evaluating hip pain - referred pain is common. [1][4][5]`,citation:[1,4,5],calculatorLinks:[{id:"peds-arth-kocher",label:"Kocher Criteria"},{id:"peds-arth-caird",label:"Caird Criteria"}],next:"peds-arth-kocher-eval"},{id:"peds-arth-kocher-eval",type:"question",module:2,title:"Kocher/Caird Criteria Assessment",body:`**Kocher Criteria (4 factors) - Probability of Septic Hip:**

| # Criteria | Probability |
|------------|-------------|
| 0 | <0.2% |
| 1 | 3.0% |
| 2 | 40.0% |
| 3 | 93.1% |
| 4 | 99.6% |

**The 4 Criteria:**
1. Fever (history of temperature >38.5C)
2. Non-weight bearing
3. ESR >40 mm/hr
4. WBC >12,000/mm3

**Caird Modification adds CRP >20 mg/L as 5th criterion.**

**Critical Limitation:** These criteria were developed before Kingella kingae was recognized as a major pathogen. K. kingae infections present with milder inflammatory markers.

**Best independent predictors:**
- CRP >20 mg/L (strongest single predictor)
- Refusal to bear weight (OR 14.5)
- **If CRP <20 AND weight-bearing: <1% chance of septic arthritis**

How many criteria are present?`,citation:[4,5],calculatorLinks:[{id:"peds-arth-kocher",label:"Kocher Score Calculator"},{id:"peds-arth-caird",label:"Caird Score Calculator"}],options:[{label:"0 criteria",description:"Low risk (<0.2%)",next:"peds-arth-low-risk-hip"},{label:"1 criterion",description:"Low-intermediate risk (~3%): stratify by CRP and weight-bearing",next:"peds-arth-intermediate-hip"},{label:"2 criteria",description:"Intermediate-high risk (~40%): arthrocentesis favored over observation",next:"peds-arth-tap-decision",urgency:"urgent"},{label:"3-4+ criteria",description:"High risk (>93%)",next:"peds-arth-septic-workup",urgency:"critical"}],summary:"Kocher: 0=<0.2%, 1=3%, 2=40%, 3=93%, 4=99.6%; CRP >20 strongest predictor; CRP <20 + weight-bearing = <1% risk"},{id:"peds-arth-low-risk-hip",type:"result",module:2,title:"Low Risk Hip (0 Kocher Criteria)",body:`**With 0 criteria present, probability of septic arthritis is <0.2%.**

**This is likely transient synovitis if:**
- Child appears well
- Afebrile or low-grade fever only
- Will bear weight (even with limp)
- CRP <20 mg/L
- Recent viral illness

**Management:**
1. **NSAIDs** - Ibuprofen 10 mg/kg q6-8h or Naproxen 5-7 mg/kg q12h
2. **Rest** - limit activity until pain-free
3. **Follow-up** in 24-48 hours if not improving

**Return precautions:**
- Fever develops (>38.5C)
- Unable to bear weight
- Symptoms worsening rather than improving
- Not significantly better in 3-5 days

**Expected course:** Self-limiting, resolves in 1-2 weeks. Full recovery expected.

**Red flag:** If no improvement in 48-72 hours, reconsider diagnosis and obtain labs/imaging. [5][6]`,recommendation:"Likely transient synovitis ONLY if age 3-8 years. Age 8 or older, obese, or symptoms >1-2 weeks: obtain AP + frog-leg lateral radiographs of BOTH hips before discharge to exclude SCFE (cross-table lateral instead of frog-leg if unable to bear weight); if SCFE, strict non-weight bearing and urgent orthopedics. Otherwise: trial of NSAIDs, rest, and close follow-up in 24-48 hours. Return if fever, unable to bear weight, or worsening. Expect resolution in 1-2 weeks.",confidence:"recommended",citation:[5,6]},{id:"peds-arth-intermediate-hip",type:"info",module:2,title:"Intermediate Risk Hip (1-2 Criteria)",body:`**With 1-2 Kocher criteria, probability ranges from 3-40%. This is the diagnostic gray zone.**

**Additional stratification:**
- **CRP <20 AND weight-bearing:** Very low risk (<1%) - consider observation
- **CRP >20 OR non-weight-bearing:** Higher risk - strongly consider arthrocentesis

**Decision factors:**
- Parent/family reliability for follow-up
- Ability to return if worsening
- Clinical gestalt (how sick does child look?)
- Time of day (late night vs morning presentation)

**Options:**
1. **Observation with serial exams** (if low-risk features)
   - Recheck in 4-6 hours
   - Repeat labs if initially elevated
   - Clear return precautions

2. **Arthrocentesis** (if higher-risk features)
   - Ultrasound-guided preferred
   - Definitive diagnosis
   - Therapeutic if septic (decompresses joint)

**Pearl:** When in doubt, tap the joint. A negative tap provides reassurance; a positive tap guides therapy. [4][5]`,citation:[4,5],next:"peds-arth-tap-decision"},{id:"peds-arth-tap-decision",type:"question",module:2,title:"Arthrocentesis Decision",body:`**Arthrocentesis is both diagnostic AND therapeutic.**

**Strong indications for joint aspiration:**
- CRP >20 mg/L
- Non-weight bearing
- Clinical deterioration during observation
- High parental anxiety / limited follow-up access
- Provider clinical concern

**Ultrasound guidance:**
- Confirms effusion presence
- Identifies optimal needle entry point
- Reduces failed taps
- Can be performed by EM or radiology

**Hip aspiration considerations:**
- Higher technical difficulty than knee
- Consider orthopedic or IR involvement
- Anterior approach most common
- Risk of damage to femoral neurovascular bundle

**If aspiration planned, send fluid for:**
- Cell count with differential
- Gram stain
- Culture (aerobic + consider anaerobic)
- PCR for Kingella (if available, especially age 6mo-4yr)`,citation:[1,4],options:[{label:"Proceed with arthrocentesis",description:"Higher risk features or clinical concern",next:"peds-arth-synovial-interp"},{label:"Observation trial",description:"Lower risk features, reliable follow-up",next:"peds-arth-observation"}]},{id:"peds-arth-synovial-interp",type:"info",module:2,title:"Synovial Fluid Interpretation",body:`**Synovial fluid analysis is the gold standard for distinguishing septic from non-septic arthritis.**

**Interpretation:**

| Parameter | Septic | Inflammatory | Non-inflammatory |
|-----------|--------|--------------|------------------|
| WBC count | >50,000/uL | 2,000-50,000/uL | <2,000/uL |
| PMN % | >90% | 50-80% | <25% |
| Glucose | Decreased | Normal-low | Normal |
| Gram stain | May be + | Negative | Negative |

**Key thresholds:**
- **>50,000 WBC/uL:** Highly suspicious for septic
- **>100,000 WBC/uL:** Very specific for septic arthritis
- **<2,000 WBC/uL:** Rules out septic arthritis

**Important caveats:**
- Partially treated septic arthritis may have lower counts
- Kingella infections often have lower WBC counts
- Crystal analysis not typically needed in pediatrics
- Negative Gram stain does NOT rule out infection (sensitivity ~50%)

**Send cultures even if fluid appears non-purulent.** Culture yield is ~60-80% for septic arthritis. [1][4]`,citation:[1,4],next:"peds-arth-septic-workup"},{id:"peds-arth-observation",type:"result",module:2,title:"Observation Protocol",body:`**For intermediate-risk patients choosing observation over immediate arthrocentesis.**

**In-ED observation (4-6 hours):**
- Serial exams q2h
- Trial of ibuprofen 10 mg/kg
- Repeat CRP if initially elevated
- Reassess weight-bearing

**Favorable signs (supporting transient synovitis):**
- Improved mobility after NSAID
- Decreased pain with rest
- Remains afebrile
- CRP stable or decreasing

**Concerning signs (prompt arthrocentesis):**
- Worsening pain despite NSAID
- Fever develops or increases
- Unable to bear weight
- CRP rising

**If discharge from observation:**
1. NSAIDs around-the-clock x 48h
2. Strict return precautions
3. PCP or ED follow-up in 24 hours (mandatory)
4. Written instructions in family's language

**Pearl:** If you are uncomfortable discharging, trust that instinct and tap the joint.`,recommendation:"Observation with serial exams, NSAID trial, and mandatory 24-hour follow-up. Return immediately for fever >38.5C, inability to bear weight, or worsening symptoms.",confidence:"consider",citation:[4,5]},{id:"peds-arth-septic-workup",type:"info",module:2,title:"Septic Arthritis Workup",body:`**Septic arthritis is an orthopedic emergency. Time to treatment matters.**

**Cartilage destruction begins within 8 hours of infection.**

**Diagnostic workup:**
1. **Labs:** CBC, ESR, CRP, blood culture, BMP
2. **Imaging:** Ultrasound (confirms effusion), X-ray (baseline, rule out fracture/tumor)
3. **Arthrocentesis:** Cell count, Gram stain, culture, PCR if available

**Consults:**
- **Orthopedics:** STAT for operative planning
- **Pediatrics/ID:** For antibiotic guidance if complex case

**Do NOT delay antibiotics** for aspiration if patient is septic. Blood cultures + empiric antibiotics can proceed while arranging OR drainage.

**Hip vs other joints:**
- **Hip:** Typically requires OR drainage (closed space, difficult aspiration)
- **Knee:** May be managed with serial aspirations + antibiotics (controversial)
- Decision often institution/surgeon-dependent

**Age-based pathogen considerations:**
- <3 months: GBS, S. aureus, gram-negatives, N. gonorrhoeae
- 3 months-5 years: **Kingella kingae**, S. aureus, Strep species
- >5 years: S. aureus, Strep pyogenes, N. gonorrhoeae (adolescents) [1][4][7]`,citation:[1,4,7],next:"peds-arth-empiric-abx",summary:"Cartilage destruction within 8h; ortho STAT for OR drainage; do NOT delay abx for aspiration if septic; age-based pathogens",safetyLevel:"critical"},{id:"peds-arth-empiric-abx",type:"info",module:2,title:"Empiric Antibiotics for Septic Arthritis",body:`**Empiric coverage based on age and local MRSA prevalence.**

**Neonates (<3 months):**
| Regimen | Dose | Notes |
|---------|------|-------|
| Cefazolin + Gentamicin | 40 mg/kg q8h + 4 mg/kg q24h | Low MRSA settings |
| Vancomycin + Cefotaxime | 15 mg/kg q6h + 50 mg/kg q8h | High MRSA or ill-appearing |

**Infants/Children (3 months - 5 years):**
| Setting | First-Line | Alternative |
|---------|------------|-------------|
| Low MRSA (<10-15%) | Cefazolin 40 mg/kg q8h | Clindamycin 10-13 mg/kg q6-8h |
| High MRSA (>10-15%) | Vancomycin 15 mg/kg q6h | Clindamycin (if local resistance <10%) |

**Older Children/Adolescents (>5 years):**
| Setting | First-Line | Alternative |
|---------|------------|-------------|
| Low MRSA | Cefazolin 40 mg/kg q8h | Clindamycin |
| High MRSA | Vancomycin 15 mg/kg q6h | Clindamycin |
| Sexually active | Add Ceftriaxone 1 g IV/IM q24h if >45 kg (50 mg/kg q24h, max 2 g, if ≤45 kg) for at least 7 days | Cover N. gonorrhoeae; treat chlamydia if not excluded |

**Kingella coverage:**
- Cefazolin and ceftriaxone provide coverage
- Vancomycin does NOT cover Kingella (add beta-lactam in young children) [1][7]`,citation:[1,7],treatment:{firstLine:{drug:"Cefazolin",dose:"40 mg/kg/dose",route:"IV",frequency:"q8h",duration:"Until culture-directed (total 2-4 weeks)",notes:"Max 2000 mg/dose. Use in low MRSA settings. Covers Kingella."},alternative:{drug:"Vancomycin",dose:"15 mg/kg/dose",route:"IV",frequency:"q6h",duration:"Until culture-directed",notes:"Requires TDM. Use in high MRSA settings. Add cefazolin in young children for Kingella coverage."},monitoring:"Blood cultures daily until negative. CRP trending. Orthopedic follow-up. Consider ID consult for complex cases."},next:"peds-arth-septic-dispo",summary:"Low MRSA: cefazolin; high MRSA: vancomycin; <5yr add Kingella coverage; vancomycin does NOT cover Kingella",safetyLevel:"warning"},{id:"peds-arth-septic-dispo",type:"result",module:2,title:"Septic Arthritis Disposition",body:`**All confirmed or highly suspected septic arthritis requires admission.**

**Disposition:**
- **Admit** for IV antibiotics and monitoring
- **OR** for joint washout (hip always, other joints often)
- **Serial exams** and CRP trending

**Surgical management:**
- Hip: Open or arthroscopic irrigation and debridement
- Knee: May attempt serial aspirations vs arthroscopy
- Other joints: Case-by-case basis

**Expected course:**
- IV antibiotics until clinically improved and CRP normalizing
- Transition to oral antibiotics (total course 2-4 weeks)
- Physical therapy after acute phase
- Good prognosis if treated promptly (<24-48h)

**Complications of delayed treatment:**
- Cartilage destruction
- Growth plate damage
- Chronic osteomyelitis
- Joint ankylosis
- Sepsis, death

**Pearl:** Hip septic arthritis has the worst outcomes if delayed - direct OR involvement is critical. [1][4][7]`,recommendation:"Admit for IV antibiotics and operative joint drainage. Orthopedic surgery consultation is mandatory. Prognosis is excellent if treated within 24-48 hours.",confidence:"definitive",citation:[1,4,7]},{id:"peds-arth-knee-approach",type:"info",module:2,title:"Knee Pain: Differential Considerations",body:`**Knee is the most commonly affected joint in pediatric arthritis.**

**Key differentials for acute knee monoarthritis:**
1. **Septic arthritis** - ill, febrile, refuses weight-bearing
2. **Transient synovitis** - less common than hip, but occurs
3. **Lyme arthritis** - large, swollen knee with minimal pain
4. **Reactive arthritis** - post-infectious
5. **Early JIA** - oligoarticular subtype
6. **Trauma** - fracture, ligament injury

**ALWAYS examine the hip** - hip pathology commonly refers to knee!

**Lyme arthritis clues:**
- Endemic area (Northeast, upper Midwest US)
- Large, swollen knee with surprisingly LITTLE pain
- Child often still active, playing
- Recurrent episodes over weeks-months
- May not recall tick bite

**Workup:**
- Labs: CBC, ESR, CRP, blood culture
- X-ray: Rule out fracture, osteomyelitis signs
- Ultrasound: Confirm effusion
- Lyme serology: In endemic areas
- Aspiration: If infection suspected [1][8]`,citation:[1,8],calculatorLinks:[{id:"peds-arth-kocher",label:"Kocher Criteria"}],next:"peds-arth-lyme-check"},{id:"peds-arth-lyme-check",type:"question",module:2,title:"Lyme Endemic Area?",body:`**Lyme arthritis is the most common manifestation of late Lyme disease in children.**

**Endemic areas (US):**
- Northeast: CT, DE, MD, MA, NH, NJ, NY, PA, RI, VT
- Upper Midwest: MN, WI
- Pacific Coast: Northern CA, OR, WA (less common)

**Lyme arthritis characteristics:**
- Weeks to months after tick bite (often no recalled bite)
- Large joint swelling (knee most common)
- **Significant swelling with minimal pain** (key distinguishing feature)
- Child often continues normal activities
- May wax and wane without treatment

**Differentiating Lyme from septic arthritis:**

| Feature | Lyme | Septic |
|---------|------|--------|
| Pain | Minimal/mild | Severe |
| Systemic symptoms | Absent | Present |
| Kocher criteria | <=1 | Multiple |
| CRP | Mildly elevated | Very elevated |
| Weight bearing | Often preserved | Refuses |

Is the patient in a Lyme-endemic area with a large, minimally painful knee effusion?`,citation:[8],options:[{label:"Yes - Lyme endemic, fits pattern",description:"Large knee, minimal pain, well-appearing",next:"peds-arth-lyme"},{label:"No - Non-endemic or ill-appearing",description:"Proceed with standard septic workup",next:"peds-arth-septic-workup"}]},{id:"peds-arth-other-joint",type:"info",module:2,title:"Other Joint Involvement",body:`**Approach to non-hip, non-knee monoarthritis is similar to knee.**

**Common sites:**
- **Ankle:** Septic, reactive, JIA
- **Elbow:** JIA, septic (less common)
- **Wrist:** JIA, Lyme, reactive
- **Shoulder:** Septic (uncommon), referred from neck/chest

**Same workup applies:**
1. Assess systemic illness
2. Labs: CBC, ESR, CRP
3. X-ray of affected joint
4. Ultrasound if effusion suspected
5. Arthrocentesis if high concern for septic

**Special considerations:**
- **Toddler refusing to use arm:** Consider nursemaid's elbow, septic elbow, osteomyelitis
- **Ankle with recent URI:** Transient synovitis does occur (less common than hip)
- **Wrist in adolescent:** Consider gonococcal arthritis if sexually active

**Red flags requiring urgent evaluation:**
- Fever + joint symptoms
- Non-weight bearing
- Rapidly progressive
- Overlying skin changes (cellulitis vs septic)

Proceed with workup based on clinical assessment. [1][2]`,citation:[1,2],next:"peds-arth-kocher-eval"},{id:"peds-arth-chronic-eval",type:"info",module:3,title:"Chronic Arthritis Evaluation",body:`**Arthritis lasting >6 weeks suggests inflammatory arthritis, most commonly JIA.**

**Juvenile Idiopathic Arthritis (JIA):**
- Most common chronic rheumatic disease in children
- Arthritis of unknown etiology before age 16
- Persisting for at least 6 weeks
- Diagnosis of exclusion (rule out infection, malignancy, other)

**When to suspect JIA in the ED:**
- **Chronic symptoms** (>6 weeks)
- **Morning stiffness** that improves with activity
- **Swelling > pain** (opposite of septic arthritis)
- **No fever** (except systemic JIA)
- **Normal or mildly elevated** inflammatory markers
- **Not acutely toxic-appearing**

**ED role:**
1. Rule out infection and malignancy
2. Start symptom management
3. Arrange rheumatology referral
4. Screen for uveitis if indicated

**Do NOT start steroids** without rheumatology input (can mask malignancy). [2][3]`,citation:[2,3],next:"peds-arth-jia-subtypes",summary:"JIA: arthritis >6wk, age <16, diagnosis of exclusion; swelling>pain, morning stiffness, no fever; do NOT start steroids without rheum",safetyLevel:"warning"},{id:"peds-arth-jia-subtypes",type:"info",module:3,title:"JIA Subtypes (ILAR Classification)",body:`**7 JIA subtypes with distinct presentations and prognoses.**

**1. Oligoarticular JIA (50-80%)**
- <=4 joints in first 6 months
- Peak 2-4 years, girls > boys
- Knee most common, asymmetric
- ANA+ in 70% --> **high uveitis risk**

**2. Polyarticular RF-negative (15-25%)**
- >=5 joints, RF negative
- Bimodal (2-4 yr, 10-14 yr)
- Symmetric, large and small joints

**3. Polyarticular RF-positive (5%)**
- >=5 joints, RF positive
- Adolescent girls
- Similar to adult RA, erosive

**4. Systemic JIA (5-15%)**
- Quotidian fever (>=2 weeks)
- Salmon-colored rash
- Hepatosplenomegaly, LAD
- Risk of MAS (macrophage activation syndrome)

**5. Enthesitis-Related Arthritis (ERA)**
- Boys >8 years
- Lower extremity, HLA-B27+
- May develop axial disease

**6. Psoriatic Arthritis**
- Arthritis + psoriasis or dactylitis + family history

**7. Undifferentiated** - doesn't fit other categories [3]`,citation:[3],calculatorLinks:[{id:"peds-arth-pattern-matcher",label:"JIA Pattern Matcher"}],next:"peds-arth-jia-ed-mgmt",summary:"7 JIA subtypes; oligoarticular most common (ANA+ = uveitis risk); systemic JIA has quotidian fever + MAS risk",skippable:!0},{id:"peds-arth-jia-ed-mgmt",type:"info",module:3,title:"JIA: ED Management",body:`**ED goals: symptom relief, rule out mimics, facilitate rheumatology care.**

**Workup to rule out mimics:**
- CBC with differential (leukemia screen)
- ESR, CRP
- BMP
- Consider LDH, uric acid if malignancy concern
- ANA (for uveitis risk, not diagnosis)
- X-ray of affected joints (baseline)

**Symptom management:**
- **NSAIDs** are first-line:
  - Ibuprofen 10 mg/kg q6-8h (max 40 mg/kg/day or 2400 mg/day)
  - Naproxen 5-7 mg/kg q12h (max 20 mg/kg/day or 1000 mg/day)
- NSAIDs may take 2-4 weeks for full anti-inflammatory effect
- Provide GI protection counseling

**DO NOT start:**
- Steroids (can mask malignancy, affects diagnostic evaluation)
- DMARDs (rheumatology decision)

**Referrals:**
- **Rheumatology:** Urgent (within 1-2 weeks)
- **Ophthalmology:** Urgent if uveitis suspected, routine for ANA+ oligoarticular

**Uveitis red flags:**
- Eye pain, redness, photophobia
- Vision changes
- ANA+ with oligoarticular pattern (screen even if asymptomatic) [3]`,citation:[3],treatment:{firstLine:{drug:"Naproxen",dose:"5-7 mg/kg/dose",route:"PO",frequency:"q12h",duration:"Ongoing until rheumatology evaluation",notes:"Max 500 mg/dose, 1000 mg/day. Take with food. May take 2-4 weeks for full effect."},alternative:{drug:"Ibuprofen",dose:"10 mg/kg/dose",route:"PO",frequency:"q6-8h",duration:"Ongoing until rheumatology evaluation",notes:"Max 400 mg/dose, 40 mg/kg/day or 2400 mg/day."},monitoring:"Follow-up with rheumatology within 1-2 weeks. Ophthalmology referral for uveitis screening in ANA+ patients."},next:"peds-arth-jia-dispo"},{id:"peds-arth-jia-dispo",type:"result",module:3,title:"Suspected JIA Disposition",body:`**Most suspected JIA can be managed outpatient with timely rheumatology follow-up.**

**Discharge criteria:**
- Infection ruled out (or very low probability)
- Malignancy not suspected
- Stable symptoms
- Pain controlled with oral NSAIDs
- Reliable follow-up

**Discharge plan:**
1. **NSAIDs** - scheduled dosing (not PRN)
2. **Activity:** Gentle ROM, avoid high-impact until evaluated
3. **Rheumatology referral** - within 1-2 weeks
4. **Ophthalmology referral** - if ANA+ or uveitis symptoms
5. **Return precautions:** Fever, worsening symptoms, eye symptoms

**Admit if:**
- Systemic JIA with concerning features (high fever, MAS concern)
- Unable to maintain hydration/nutrition
- Diagnostic uncertainty with malignancy concern
- Social concerns

**Parent education:**
- JIA is a treatable condition
- Early rheumatology involvement improves outcomes
- Uveitis screening is important (can be asymptomatic)
- NOT caused by anything parent did or didn't do [3]`,recommendation:"Discharge with NSAID therapy and urgent rheumatology referral within 1-2 weeks. Ophthalmology referral for uveitis screening in ANA-positive or symptomatic patients. Written return precautions for fever or worsening.",confidence:"recommended",citation:[3]},{id:"peds-arth-oligo-eval",type:"info",module:3,title:"Oligoarticular Pattern Evaluation",body:`**2-4 joint involvement: differential includes JIA, reactive arthritis, HSP.**

**Oligoarticular JIA:**
- Most common JIA subtype
- Asymmetric, large joints
- Knee most common
- ANA+ in 70% (uveitis risk)
- Often young girls (peak 2-4 years)

**Reactive arthritis:**
- Post-viral, post-enteric, post-streptococcal
- Asymmetric, lower extremity
- Onset 1-4 weeks after infection
- Self-limiting in most cases

**HSP (IgA vasculitis):**
- Palpable purpura (lower extremities/buttocks)
- Arthritis/arthralgia (50-80%)
- Abdominal pain, renal involvement
- Large joints, periarticular swelling
- Arthritis may precede rash in 25%

**Workup:**
- CBC, ESR, CRP, UA (for HSP renal screen)
- ANA (for JIA subtyping)
- ASO/anti-DNase B (if strep history)
- Consider Lyme serology in endemic areas
- Joint aspiration only if infection concern [2][3][9]`,citation:[2,3,9],next:"peds-arth-reactive-eval"},{id:"peds-arth-poly-eval",type:"info",module:3,title:"Polyarticular Pattern Evaluation",body:`**5+ joints involved: JIA subtypes, viral arthritis, ARF, CTD.**

**Polyarticular JIA:**
- RF-negative: Bimodal age, symmetric, large and small joints
- RF-positive: Adolescent girls, aggressive erosive disease

**Viral arthritis:**
- Concurrent with or 2-4 weeks after viral infection
- Rubella, parvovirus B19, EBV, hepatitis B
- Self-limiting, resolves in ~6 weeks

**Acute rheumatic fever:**
- Migratory polyarthritis (classic)
- 2-3 weeks after strep pharyngitis
- Dramatic response to NSAIDs
- Must evaluate for carditis

**Systemic JIA:**
- Polyarthritis + quotidian fever >= 2 weeks
- Salmon-colored evanescent rash
- Hepatosplenomegaly, lymphadenopathy
- Very high inflammatory markers

**Workup:**
- CBC, ESR, CRP, ferritin (systemic JIA)
- RF, ANA (JIA subtyping)
- ASO, anti-DNase B, throat culture (ARF)
- Viral serologies if suspected
- ECG, echo if ARF concern [2][3][10]`,citation:[2,3,10],calculatorLinks:[{id:"peds-arth-jones",label:"Jones Criteria (ARF)"}],next:"peds-arth-reactive-eval"},{id:"peds-arth-reactive-eval",type:"info",module:4,title:"Reactive & Post-Infectious Arthritis",body:`**Arthritis occurring after infectious trigger - sterile joint inflammation.**

**Post-Viral Reactive Arthritis:**
- Most common infectious cause in children
- Concurrent with or 2-4 weeks post-infection
- Common viruses: parvovirus B19, rubella, EBV, hepatitis B
- Self-limiting, resolves in ~6 weeks
- Treatment: NSAIDs, supportive care

**Post-Enteric Reactive Arthritis:**
- Salmonella, Shigella, Campylobacter, Yersinia
- Onset 1-4 weeks after GI illness
- Oligoarthritis, lower extremity predominant
- HLA-B27 association
- May become chronic

**Lyme Arthritis:**
- Late manifestation of Lyme disease
- Large joint (knee most common)
- Minimal pain with significant swelling
- Requires antibiotic treatment

**Post-Streptococcal:**
- PSRA vs Acute Rheumatic Fever (ARF)
- Critical distinction for management
- See next node for differentiation [9][10]`,citation:[9,10],next:"peds-arth-psra-vs-arf",summary:"Post-infectious arthritis: viral (self-limiting), post-enteric, Lyme (abx needed), post-strep (differentiate PSRA vs ARF)",skippable:!0},{id:"peds-arth-psra-vs-arf",type:"info",module:4,title:"PSRA vs Acute Rheumatic Fever",body:`**This distinction is critical - management differs significantly.**

| Feature | PSRA | ARF |
|---------|------|-----|
| Latent period | <10 days | 2-3 weeks |
| Arthritis pattern | Non-migratory, prolonged | Migratory, short-lived |
| Arthritis duration | Weeks to months | Days (rarely >3 weeks) |
| NSAID response | Slow/incomplete | Dramatic, rapid |
| Age | Bimodal (8-14, 21-37) | Peak ~12 years |
| Carditis | Very rare, can occur late | Major criterion, early |
| HLA-B27 | Normal frequency | Not associated |

**ARF Diagnosis (2015 Revised Jones Criteria):**
Requires: Evidence of prior GAS infection + 2 major OR 1 major + 2 minor criteria

**Major criteria** (varies by population risk):
- Carditis (clinical or subclinical echo)
- Polyarthritis (monoarthritis in high-risk populations)
- Chorea
- Erythema marginatum
- Subcutaneous nodules

**Minor criteria:**
- Fever (>=38.5C low-risk, >=38.0C high-risk)
- Elevated ESR/CRP
- Prolonged PR interval (if no carditis) [10]`,citation:[10],calculatorLinks:[{id:"peds-arth-jones",label:"Jones Criteria Calculator"}],next:"peds-arth-arf-workup",summary:"PSRA: non-migratory, slow NSAID response; ARF: migratory, dramatic NSAID response, risk of carditis; Jones criteria for ARF dx"},{id:"peds-arth-arf-workup",type:"info",module:4,title:"ARF Workup & Management",body:`**If ARF is suspected, full workup is mandatory - carditis can be silent.**

**Required workup:**
1. **Evidence of strep infection:**
   - Throat culture (may be negative by time of ARF)
   - ASO titer (peaks 3-5 weeks post-infection)
   - Anti-DNase B (peaks 6-8 weeks)

2. **Cardiac evaluation:**
   - **ECG:** PR prolongation (minor criterion)
   - **Echocardiogram:** Valvulitis, regurgitation, pericarditis

3. **Labs:**
   - CBC, ESR, CRP (inflammatory markers)
   - BMP

**Management of ARF:**
1. **Eradicate GAS:**
   - Penicillin V 250-500 mg PO BID x 10 days, OR
   - Amoxicillin 50 mg/kg/day (max 1g) x 10 days, OR
   - Benzathine penicillin G 600,000 U (<27kg) or 1.2 MU (>=27kg) IM x1

2. **Anti-inflammatory:**
   - Aspirin 50-75 mg/kg/day divided q4-6h (high dose)
   - Naproxen if aspirin-intolerant

3. **Secondary prophylaxis:**
   - Penicillin G 1.2 MU IM q4 weeks OR Penicillin V 250 mg BID
   - Duration: 5 years or until age 21 (no carditis) to lifelong (severe carditis) [10]`,citation:[10],calculatorLinks:[{id:"peds-arth-jones",label:"Jones Criteria Calculator"}],treatment:{firstLine:{drug:"Penicillin V (strep eradication)",dose:"250-500 mg",route:"PO",frequency:"BID",duration:"10 days",notes:"For strep eradication. Follow with secondary prophylaxis."},alternative:{drug:"Aspirin (anti-inflammatory)",dose:"50-75 mg/kg/day",route:"PO divided q4-6h",frequency:"Divided doses",duration:"Until symptoms resolve and inflammatory markers normalize",notes:"High-dose aspirin for ARF. Monitor salicylate levels. Max ~4g/day."},monitoring:"ECG and echo at diagnosis. Repeat echo in 2-4 weeks. Monitor inflammatory markers. Cardiology follow-up for any carditis."},next:"peds-arth-arf-dispo"},{id:"peds-arth-arf-dispo",type:"result",module:4,title:"ARF Disposition",body:`**ARF typically requires admission for cardiac monitoring and initiation of therapy.**

**Admit if:**
- Any cardiac involvement (clinical or echo)
- Moderate-severe arthritis requiring IV pain control
- Diagnostic uncertainty
- Need for high-dose aspirin initiation with monitoring

**May discharge if:**
- Mild arthritis only
- Cardiology has evaluated and cleared
- Reliable follow-up within 24-48 hours
- Family understands importance of secondary prophylaxis

**Key follow-up:**
- **Cardiology:** For all ARF patients (even without initial carditis)
- **Rheumatology:** If arthritis prolonged or refractory
- **PCP:** For secondary prophylaxis administration

**Secondary prophylaxis duration:**
- No carditis: 5 years or until age 21 (whichever longer)
- Carditis without residual disease: 10 years or until age 21
- Carditis with residual disease: 10 years or until age 40 (whichever longer)
- Severe residual RHD: Lifelong

**Pearl:** Carditis is the only manifestation that causes permanent damage - all other features resolve without sequelae. [10]`,recommendation:"Admit most ARF cases for cardiac monitoring and treatment initiation. Ensure strep eradication, anti-inflammatory therapy, and plan for secondary prophylaxis. Cardiology follow-up is mandatory.",confidence:"recommended",citation:[10]},{id:"peds-arth-lyme",type:"info",module:4,title:"Lyme Arthritis Management",body:`**Lyme arthritis is the most common late Lyme manifestation in children.**

**Diagnosis:**
- Clinical presentation in endemic area
- Two-tier serologic testing (ELISA then Western blot)
- Rapid tests (Sofia IgG) now available with good sensitivity

**Treatment:**

**Children <8 years:**
| Drug | Dose | Duration |
|------|------|----------|
| [Amoxicillin](#/drug/amoxicillin/uti) | 50 mg/kg/day divided TID (max 500 mg TID) | 28 days |
| Alt: Cefuroxime axetil | 30 mg/kg/day divided BID (max 500 mg BID) | 28 days |

**Children >=8 years:**
| Drug | Dose | Duration |
|------|------|----------|
| [Doxycycline](#/drug/doxycycline/cap atypical) | 4.4 mg/kg/day divided BID (max 100 mg BID) | 28 days |
| Alt: Amoxicillin | 50 mg/kg/day divided TID | 28 days |

**Note:** Short-course doxycycline (<=21 days) is now considered safe in all pediatric ages.

**If treatment failure:**
- Minimal response to oral antibiotics: IV ceftriaxone 2-4 weeks
- Consider NSAID trial for antibiotic-refractory Lyme arthritis

**Pearl:** Symptoms may persist for weeks after starting antibiotics - this does not indicate treatment failure. [8]`,citation:[8],treatment:{firstLine:{drug:"Doxycycline (>=8 years) or Amoxicillin (<8 years)",dose:"Doxy: 4.4 mg/kg/day BID (max 100 mg BID) | Amox: 50 mg/kg/day TID",route:"PO",frequency:"BID (doxy) or TID (amox)",duration:"28 days",notes:"Doxycycline now safe for short courses in younger children. Amoxicillin preferred if concerns about dental staining."},alternative:{drug:"Ceftriaxone (if oral failure)",dose:"50-75 mg/kg/day",route:"IV",frequency:"Once daily",duration:"2-4 weeks",notes:"Max 2g/day. Reserve for oral antibiotic failure."},monitoring:"Clinical response over 4-6 weeks. Repeat serology NOT useful (remains positive after treatment). Consider ID consult if refractory."},next:"peds-arth-lyme-dispo"},{id:"peds-arth-lyme-dispo",type:"result",module:4,title:"Lyme Arthritis Disposition",body:`**Most Lyme arthritis can be managed outpatient.**

**Discharge with:**
1. 28-day course of oral antibiotics (doxycycline or amoxicillin)
2. NSAIDs for symptom relief
3. Activity as tolerated
4. Follow-up with PCP or ID in 2-4 weeks

**Return precautions:**
- Fever develops
- Symptoms significantly worsening despite antibiotics
- Neurologic symptoms (facial palsy, meningitis symptoms)
- Cardiac symptoms (syncope, palpitations, chest pain)

**Expected course:**
- Improvement begins within 1-2 weeks
- Full resolution may take 4-6 weeks after completing antibiotics
- Residual swelling can persist for months in some cases

**Follow-up serology:**
- NOT recommended - antibodies persist long after successful treatment
- Clinical response is the measure of success

**If recurrent after adequate treatment:**
- May represent antibiotic-refractory Lyme arthritis
- Rheumatology consultation for NSAID/DMARD consideration
- Consider autoimmune mechanism [8]`,recommendation:"Discharge with 28-day oral antibiotic course and NSAIDs. Follow-up in 2-4 weeks. Symptoms may take 4-6 weeks to fully resolve. Serology NOT useful for monitoring.",confidence:"recommended",citation:[8]},{id:"peds-arth-malignancy",type:"info",module:5,title:"Malignancy Red Flags",body:`**[Leukemia](#/tree/new-leukemia-lymphoma) presents with bone/joint pain in 25-43% of cases.**

**May be misdiagnosed as JIA, growing pains, or trauma.**

**Pain Characteristics Suggesting Malignancy:**
- Severe pain out of proportion to exam
- **Night pain** that wakes child from sleep
- Pain localized to **bone** (not joint)
- Progressive, unremitting
- Limiting normal daily activities

**Systemic Features:**
- Unexplained fever
- Fatigue, lethargy
- Weight loss, anorexia
- Pallor
- Easy bruising, petechiae
- Lymphadenopathy
- Hepatosplenomegaly

**Key Laboratory Red Flags:**
- **Thrombocytopenia** (<300 x 10^9/L) - most specific
- Anemia (unexplained)
- Neutropenia (<2 x 10^9/L)
- Elevated LDH
- Elevated uric acid
- Low-normal platelets that should be elevated with inflammation

**Leukemia vs JIA distinguishing features:**
| Feature | Leukemia | JIA |
|---------|----------|-----|
| Pain:swelling | Pain >> swelling | Swelling >> pain |
| Morning stiffness | Absent | Present |
| HSM/LAD | Present | Absent (except systemic JIA) |
| Platelet count | Low/normal | Normal/elevated |
| Night pain | Prominent | Uncommon | [11]`,citation:[11],calculatorLinks:[{id:"peds-arth-malignancy-flags",label:"Malignancy Red Flag Checker"}],next:"peds-arth-malignancy-workup",summary:"Leukemia mimics arthritis in 25-43%; night pain, pain>swelling, thrombocytopenia, HSM/LAD are key red flags",safetyLevel:"warning"},{id:"peds-arth-malignancy-workup",type:"info",module:5,title:"Malignancy Workup",body:`**When to investigate for malignancy in child with MSK complaints.**

**Hard stops requiring immediate evaluation:**
- Hepatosplenomegaly or lymphadenopathy + MSK complaints
- Any unexplained cytopenia
- Pancytopenia

**Consider heme/onc referral if >1 month MSK pain PLUS:**
- Hepatomegaly, splenomegaly, or LAD, OR
- Fever + non-articular bone pain + systemic symptoms (fatigue, weight loss) + neutrophils <2 x 10^9/L or platelets <300 x 10^9/L

**Workup:**
1. **CBC with manual differential** - look for blasts
2. **Peripheral blood smear** - request pathologist/hematologist review
3. **LDH, uric acid** - tumor lysis markers
4. **CMP** - renal/liver function
5. **X-ray** of painful areas - lytic lesions, periosteal reaction

**If concerning findings:**
- Hematology/oncology consultation
- Bone marrow aspiration/biopsy
- Do NOT start steroids (masks diagnosis)

**Pearl:** A normal CBC does NOT rule out leukemia. Peripheral smear review and clinical suspicion are key. [11]`,citation:[11],calculatorLinks:[{id:"peds-arth-malignancy-flags",label:"Malignancy Red Flag Checker"}],next:"peds-arth-mimics",summary:"HSM/LAD + MSK = immediate eval; CBC + peripheral smear + LDH/uric acid; do NOT start steroids (masks malignancy)",safetyLevel:"critical"},{id:"peds-arth-mimics",type:"info",module:5,title:"Orthopedic Mimics of Arthritis",body:`**These orthopedic conditions present with joint/limb pain and are commonly missed.**

**SCFE (Slipped Capital Femoral Epiphysis):**
- **Age:** 8-15 years (girls ~12, boys ~13)
- **Risk factors:** Obesity, male, African American
- Presents with hip, groin, thigh, or **KNEE** pain
- Externally rotated leg, obligate external rotation with flexion
- **X-ray:** AP and frog-leg lateral (if stable)
- **EMERGENCY if unstable** - non-weight bearing, NWB immediately

**Legg-Calve-Perthes Disease:**
- **Age:** 4-8 years
- Idiopathic AVN of femoral head
- Insidious onset limp, hip/groin/knee pain
- Limited internal rotation and abduction
- **X-ray may be normal early** - MRI more sensitive

**Osteomyelitis:**
- Can present as joint pain (especially near joints)
- Point tenderness over bone (not just joint)
- May have low-grade or no fever
- **X-ray normal for 1-2 weeks** - MRI is definitive

**Growing Pains:**
- Age 3-12 years
- Bilateral lower limbs (NOT joints)
- Evening/night only (never morning)
- Child does NOT limp
- Normal exam
- Diagnosis of exclusion [12][13]`,citation:[12,13],next:"peds-arth-scfe-check",summary:"SCFE: obese adolescent, obligate external rotation; Perthes: age 4-8, AVN; growing pains: bilateral, evening/night only, normal exam"},{id:"peds-arth-scfe-check",type:"question",module:5,title:"SCFE Screening",body:`**SCFE is commonly missed because of referred knee pain.**

**ALWAYS consider SCFE in:**
- Adolescent (especially obese) with hip, thigh, or knee pain
- Limp without clear cause
- Hip stiffness or decreased ROM
- "Growing pains" in obese adolescent

**Exam findings:**
- Antalgic gait
- Leg held in external rotation
- **Obligate external rotation with hip flexion** (pathognomonic)
- Decreased internal rotation
- Positive Drehmann sign

**X-ray interpretation:**
- AP and frog-leg lateral (if stable SCFE suspected)
- AP and cross-table lateral (if unstable - do NOT frog-leg!)
- **Klein's line:** Line along superior femoral neck should intersect epiphysis
- **Trethowan sign positive:** Klein's line does not intersect epiphysis

**If SCFE confirmed:**
- Non-weight bearing immediately
- Urgent orthopedic consultation
- Surgical treatment (in-situ screw fixation)

Does this patient have risk factors or exam findings for SCFE?`,citation:[12],options:[{label:"Yes - SCFE concern",description:"Obese adolescent, exam findings, abnormal X-ray",next:"peds-arth-scfe-mgmt",urgency:"urgent"},{label:"No - Low SCFE risk",description:"Younger child, normal exam/X-ray",next:"peds-arth-growing-pains"}]},{id:"peds-arth-scfe-mgmt",type:"result",module:5,title:"SCFE Management",body:`**SCFE requires urgent orthopedic intervention.** [SCFE & Perthes Disease](#/tree/scfe)

**Immediate actions:**
1. **Strict non-weight bearing** - use crutches or wheelchair
2. **Do NOT attempt reduction** - increases AVN risk
3. **Orthopedic surgery consultation** - STAT

**Classification determines urgency:**

| Type | Definition | Urgency |
|------|------------|--------|
| **Stable** | Can bear weight (with or without crutches) | Urgent surgery (within 24-48h) |
| **Unstable** | Cannot bear weight | Emergency surgery (within hours) |

**Surgical treatment:**
- In-situ percutaneous screw fixation
- Single cannulated screw across physis
- May consider prophylactic pinning of contralateral hip

**Complications:**
- Avascular necrosis (AVN) - higher with unstable SCFE, manipulation attempts
- Chondrolysis
- Slip progression
- FAI (femoroacetabular impingement)

**Prognosis:**
- Good if treated promptly and appropriately
- 30% will slip contralateral hip (70% within 18 months) [12]`,recommendation:"Non-weight bearing immediately. Urgent orthopedic consultation. Do NOT attempt reduction. Surgical treatment required.",confidence:"definitive",citation:[12]},{id:"peds-arth-growing-pains",type:"info",module:5,title:"Growing Pains: Diagnosis of Exclusion",body:`**Growing pains are common but remain a diagnosis of exclusion.**

**Diagnostic Criteria (ALL must be present):**
1. Age 3-12 years
2. Pain in bilateral lower limbs (NOT joints)
3. Pain occurs in evening/night (never present upon waking)
4. Child does NOT limp
5. Normal physical examination
6. No systemic symptoms

**Typical characteristics:**
- Location: Calves, anterior thighs, shins, popliteal fossa
- Timing: Late evening or awakens from sleep
- Duration: Minutes to hours, gone by morning
- Response: Massage, heat, reassurance help
- No functional limitation during day

**Red Flags - NOT Growing Pains:**
| Red Flag | Suggests |
|----------|----------|
| Limp | Any organic pathology |
| Morning stiffness | JIA |
| Joint swelling | Arthritis |
| Unilateral pain | Trauma, infection, tumor |
| Pain during activity | Structural problem |
| Systemic symptoms | Infection, malignancy |
| Night pain waking child | Malignancy, infection |
| Age >12 or <3 years | Reconsider diagnosis |
| Point tenderness | Fracture, infection |
| Refusal to bear weight | Septic joint, fracture |

**If classic history AND normal exam:** No workup needed. [14]`,citation:[14],next:"peds-arth-growing-pains-dispo"},{id:"peds-arth-growing-pains-dispo",type:"result",module:5,title:"Growing Pains Disposition",body:`**If criteria met and exam normal, reassurance is the treatment.**

**Parent education:**
- Growing pains are benign and self-limiting
- Not actually related to growth
- Common (10-30% of children)
- Usually resolve by adolescence
- NOT a sign of underlying disease when criteria met

**Symptomatic management:**
- Massage, stretching
- Heat (warm bath, heating pad)
- Acetaminophen or ibuprofen PRN for severe episodes
- Regular stretching before bed may help

**Follow-up:**
- PCP follow-up not urgent if classic presentation
- Recommend reassessment if pattern changes

**Return to ED if:**
- Limping develops
- Pain present in morning or during activities
- Fever
- Swelling, redness of joints
- Weight loss, fatigue
- Pain localized to one area only
- Worsening over time

**Pearl:** If parents or provider are not confident in the diagnosis, get labs (CBC, ESR, CRP). The cost of basic labs is low compared to missing pathology. [14]`,recommendation:"Reassurance and symptomatic management if classic criteria met and exam normal. No workup needed. Return if limp, morning symptoms, fever, or worsening.",confidence:"recommended",citation:[14]},{id:"peds-arth-hsp",type:"info",module:5,title:"HSP (IgA Vasculitis) Arthritis",body:`**HSP is the most common vasculitis in children - arthritis is a major feature.**

**Classic Tetrad:**
1. **Palpable purpura** (100%) - lower extremities, buttocks
2. **Arthritis/arthralgia** (50-80%)
3. **Abdominal pain** (50-75%)
4. **Renal involvement** (20-50%)

**Arthritis Characteristics:**
- Large joints: knees, ankles, elbows, wrists
- Oligoarticular, periarticular swelling
- Painful but often lacks warmth, erythema, effusion
- **Non-erosive, no permanent deformity**
- Resolves in days to weeks
- **May precede rash in 25%**

**Treatment of HSP Arthritis:**
| Severity | Treatment |
|----------|----------|
| Mild | Supportive, rest |
| Moderate | NSAIDs (avoid if renal involvement) |
| Moderate (renal concern) | Acetaminophen |
| Severe | Prednisone 1-2 mg/kg/day x 1-2 weeks |

**Monitoring:**
- UA weekly x 4 weeks, then monthly x 6 months
- Blood pressure
- Nephrology referral if hematuria, proteinuria, HTN

**Pearl:** Steroids relieve symptoms but do NOT prevent renal disease. [9]`,citation:[9],next:"peds-arth-tx-dispo"},{id:"peds-arth-tx-dispo",type:"info",module:6,title:"Treatment Overview & NSAID Dosing",body:`**NSAIDs are the cornerstone of treatment for most non-septic pediatric arthritis.**

**NSAID Dosing:**

| Drug | Dose | Frequency | Max Daily |
|------|------|-----------|----------|
| [Ibuprofen](#/drug/ibuprofen/pediatric pain) | 10 mg/kg/dose | q6-8h | 40 mg/kg or 2400 mg |
| [Naproxen](#/drug/naproxen/reactive arthritis) | 5-7 mg/kg/dose | q12h | 20 mg/kg or 1000 mg |

**NSAID Pearls:**
- Schedule doses (not PRN) for anti-inflammatory effect
- May take 2-4 weeks for full effect in inflammatory arthritis
- Take with food to reduce GI upset
- Avoid in renal disease, active bleeding, dehydration

**When NOT to use NSAIDs:**
- Suspected septic arthritis (treat infection, not symptoms)
- HSP with renal involvement
- Active GI bleeding
- Severe dehydration

**Acetaminophen:**
- 15 mg/kg/dose q4-6h (max 75 mg/kg/day or 4g/day)
- Use when NSAIDs contraindicated
- Analgesic only, no anti-inflammatory effect

**Corticosteroids:**
- Do NOT start without specialist input
- Can mask malignancy
- Reserved for specific indications (ARF with carditis, severe systemic JIA, HSP) [2][3]`,citation:[2,3],next:"peds-arth-referral-guide"},{id:"peds-arth-referral-guide",type:"info",module:6,title:"Specialist Referral Guide",body:`**Timely referral improves outcomes in pediatric arthritis.**

**EMERGENT (same day):**
| Specialist | Indication |
|------------|------------|
| **Orthopedics** | Septic arthritis, SCFE, fracture |
| **Heme/Onc** | Suspected malignancy, cytopenias |

**URGENT (24-72 hours):**
| Specialist | Indication |
|------------|------------|
| **Cardiology** | ARF with any cardiac findings |
| **Ophthalmology** | Suspected uveitis (pain, redness, vision change) |
| **ID** | Complex septic arthritis, Lyme with complications |

**ROUTINE (1-2 weeks):**
| Specialist | Indication |
|------------|------------|
| **Rheumatology** | Suspected JIA, chronic arthritis |
| **Ophthalmology** | ANA+ JIA for uveitis screening |
| **Orthopedics** | Perthes, non-emergent MSK concerns |

**Resources for referral:**
- Many pediatric rheumatologists offer phone consultation
- Telemedicine expanding access in underserved areas
- PCP can often facilitate urgent rheum appointments

**Pearl:** Document referral recommendations clearly. Families often need guidance navigating specialist appointments.`,citation:[2,3],next:"peds-arth-final-dispo"},{id:"peds-arth-final-dispo",type:"question",module:6,title:"Final Disposition",body:`**Disposition based on diagnosis and clinical stability.**

**Admission criteria:**
- Septic arthritis (confirmed or high suspicion)
- ARF with cardiac involvement
- Systemic JIA with concerning features
- Diagnostic uncertainty with malignancy concern
- Unable to maintain hydration/pain control
- Social concerns affecting safe discharge

**Discharge criteria:**
- Infection ruled out or very low probability
- Pain controlled with oral medications
- Able to ambulate safely (or with appropriate assistance)
- Reliable follow-up arranged
- Caregiver understands return precautions

**Transfer criteria:**
- Need for pediatric orthopedics not available locally
- Need for pediatric rheumatology evaluation
- Diagnostic complexity requiring tertiary center

What is the final disposition?`,citation:[1,2],options:[{label:"Admit",description:"Septic arthritis, ARF, systemic JIA, diagnostic concern",next:"peds-arth-admit-summary"},{label:"Discharge with follow-up",description:"Stable, diagnosis established, reliable follow-up",next:"peds-arth-discharge-summary"},{label:"Transfer",description:"Need for subspecialty care not available locally",next:"peds-arth-transfer-summary"}]},{id:"peds-arth-admit-summary",type:"result",module:6,title:"Admission Summary",body:`**Admission for pediatric arthritis.**

**Admission orders:**
1. **IV access** and fluids as needed
2. **Antibiotics** if septic arthritis (per protocol)
3. **Pain management** - NSAIDs or acetaminophen scheduled
4. **Consults:** Orthopedics, Rheumatology, ID as indicated
5. **Labs:** Daily CBC, CRP until trending down
6. **Imaging:** As needed for monitoring

**Nursing orders:**
- Vital signs q4h (q2h if septic)
- Strict I/O
- Pain assessment with each VS
- Elevate affected limb
- Weight-bearing status per orthopedics

**Family communication:**
- Explain diagnosis and treatment plan
- Expected hospital course
- When to expect improvement
- Long-term follow-up needs`,recommendation:"Admit for IV antibiotics, pain management, and subspecialty care as indicated. Daily labs until improving. Clear weight-bearing orders.",confidence:"definitive",citation:[1,2]},{id:"peds-arth-discharge-summary",type:"result",module:6,title:"Discharge Summary",body:`**Discharge instructions for pediatric arthritis.**

**Medications:**
- NSAID: [Ibuprofen 10 mg/kg OR Naproxen 5-7 mg/kg] scheduled, NOT PRN
- Antibiotics if indicated (Lyme, etc.)

**Activity:**
- Rest as needed
- Activity as tolerated unless otherwise specified
- No contact sports until cleared (if JIA suspected)

**Follow-up:**
- PCP: Within 1-2 days if observation, 1 week otherwise
- Rheumatology: Within 1-2 weeks if JIA suspected
- Ophthalmology: If ANA+ or eye symptoms
- Other specialists as indicated

**Return precautions - return IMMEDIATELY for:**
- Fever >38.5C (101.3F)
- Unable to bear weight or significant worsening
- Severe or worsening pain
- New joint involvement
- Rash, especially purpura
- Eye pain, redness, or vision changes
- Vomiting, unable to take medications
- Any new concerning symptoms

**Provide written instructions in family's preferred language.**`,recommendation:"Discharge with scheduled NSAID therapy, clear follow-up plan, and written return precautions. Ensure family understands when to return.",confidence:"recommended",citation:[1,2]},{id:"peds-arth-transfer-summary",type:"result",module:6,title:"Transfer Summary",body:`**Transfer for subspecialty care not available locally.**

**Pre-transfer:**
1. Stabilize patient (IV access, pain control, antibiotics if indicated)
2. Complete basic workup (labs, X-rays) to send with patient
3. Direct physician-to-physician communication with accepting facility
4. Document weight-bearing status and any restrictions

**Transfer documentation:**
- Chief complaint and HPI
- Physical exam findings
- Labs and imaging results
- Treatments given
- Working diagnosis
- Reason for transfer
- Accepting physician name and contact

**Family communication:**
- Explain why transfer is needed
- Where patient is going and how to get there
- What to expect at receiving facility
- Provide copies of records if possible

**Mode of transport:**
- Ambulance if unstable or septic
- Private vehicle acceptable if stable with reliable family

**Pearl:** Send copies of all imaging and lab results. Electronic transfer is ideal but have paper backup.`,recommendation:"Stabilize and transfer with complete documentation. Direct MD-to-MD communication with receiving facility. Family receives clear instructions.",confidence:"recommended",citation:[1,2]}],g=d.length,j=["Initial Assessment","Septic vs Transient","JIA & Chronic Arthritis","Reactive & Post-Infectious","Red Flags & Mimics","Treatment & Disposition"],k=[{num:1,text:"Pääkkönen M. Septic arthritis in children: diagnosis and treatment. Pediatric Health Med Ther. 2017;8:65-68. PMID: 29388627. https://pmc.ncbi.nlm.nih.gov/articles/PMC5774603/"},{num:2,text:"Royal Children's Hospital Melbourne. Clinical Practice Guidelines: The acutely swollen joint. Updated October 2021. https://www.rch.org.au/clinicalguide/guideline_index/The_acutely_swollen_joint/"},{num:3,text:"Petty RE, et al. International League of Associations for Rheumatology Classification of Juvenile Idiopathic Arthritis: Second Revision, Edmonton 2001. J Rheumatol. 2004;31(2):390-392. PMID: 14760812"},{num:4,text:"Kocher MS, Zurakowski D, Kasser JR. Differentiating Between Septic Arthritis and Transient Synovitis of the Hip in Children: An Evidence-Based Clinical Prediction Algorithm. J Bone Joint Surg Am. 1999;81(12):1662-1670. PMID: 10608376"},{num:5,text:"Caird MS, Flynn JM, Leung YL, et al. Factors Distinguishing Septic Arthritis from Transient Synovitis of the Hip in Children. A Prospective Study. J Bone Joint Surg Am. 2006;88(6):1251-1257. PMID: 16757758"},{num:6,text:"Sultan J, Hughes PJ. Septic Arthritis or Transient Synovitis of the Hip in Children: The Value of Clinical Prediction Algorithms. J Bone Joint Surg Br. 2010;92(9):1289-1293. PMID: 20798450"},{num:7,text:"PIDS/IDSA. Clinical Practice Guidelines for the Evaluation and Treatment of Acute Bacterial Arthritis in Pediatrics. 2023. https://www.idsociety.org/practice-guideline/acute-bacterial-arthritis-in-pediatrics2/"},{num:8,text:"Lantos PM, Rumbaugh J, Bockenstedt LK, et al. Clinical Practice Guidelines by the IDSA, AAN, and ACR: 2020 Guidelines for the Prevention, Diagnosis and Treatment of Lyme Disease. Clin Infect Dis. 2021;72(1):e1-e48. https://academic.oup.com/cid/article/72/1/e1/6010179"},{num:9,text:"Ozen S, et al. EULAR/PRINTO/PRES Criteria for Henoch-Schönlein Purpura. Ann Rheum Dis. 2010;69(5):798-806. PMID: 20413568"},{num:10,text:"Gewitz MH, et al. Revision of the Jones Criteria for the Diagnosis of Acute Rheumatic Fever. Circulation. 2015;131(20):1806-1818. PMID: 25908771"},{num:11,text:"Cabral DA, Tucker LB. Malignancies in Children Who Initially Present with Rheumatic Complaints. J Pediatr. 1999;134(1):53-57. PMID: 9880449"},{num:12,text:"Novais EN, Millis MB. Slipped Capital Femoral Epiphysis: Prevalence, Pathogenesis, and Natural History. Clin Orthop Relat Res. 2012;470(12):3432-3438. PMID: 23054509"},{num:13,text:"Kim HKW, Herring JA. Pathophysiology, Classifications, and Natural History of Perthes Disease. Orthop Clin North Am. 2011;42(3):285-295. PMID: 21742140"},{num:14,text:'Evans AM, Scutter SD. Prevalence of "growing pains" in young children. J Pediatr. 2004;145(2):255-258. PMID: 15289780. https://doi.org/10.1016/j.jpeds.2004.04.045'}],q=j,v=k,w=g;export{w as PEDIATRIC_ARTHRITIS_NODE_COUNT,d as PEDIATRIC_ARTHRITIS_NODES,q as PEDIATRIC_ARTHRITIS_MODULE_LABELS,n as PEDIATRIC_ARTHRITIS_CRITICAL_ACTIONS,v as PEDIATRIC_ARTHRITIS_CITATIONS,g as NODE_COUNT,j as MODULE_LABELS,k as CITATIONS};
