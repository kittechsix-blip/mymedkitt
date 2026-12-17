import"./shared-948kd5gs.js";var b=[{text:"Indomethacin 50mg TID × 3 days (avoid if renal disease or anticoagulated)",nodeId:"gout-nsaid-treatment"},{text:"Never delay treatment for joint aspiration - treat based on clinical diagnosis if low suspicion for septic arthritis",nodeId:"gout-when-aspirate"},{text:"Colchicine 1.2mg × 1, then 0.6mg 1h later (most effective within 36h of onset)",nodeId:"gout-colchicine-treatment"},{text:"Prednisone 30-40mg daily × 5 days if NSAIDs/colchicine contraindicated",nodeId:"gout-steroid-treatment"},{text:"Crystals do NOT exclude infection: persistent concern requires aspiration/cultures, IV antibiotics, urgent orthopedics and admission",nodeId:"gout-septic-concern"},{text:"Serum urate can be normal during acute flare (up to 40% of cases)",nodeId:"gout-serum-urate"},{text:"Avoid corticosteroids - risk of rebound pain and stroke",nodeId:"gout-treatment-assessment"}],a=[{id:"gout-start",type:"info",module:1,title:"Gout & Pseudogout: Overview",body:`**Gout** is the most common inflammatory arthritis in adults, caused by monosodium urate (MSU) crystal deposition. **Pseudogout** (CPPD) is caused by calcium pyrophosphate dihydrate crystal deposition.

**Key ED considerations:**
- Both present as acute monoarthritis
- Cannot reliably distinguish from septic arthritis clinically
- Crystals do NOT rule out concurrent infection
- Treatment overlaps significantly between gout and CPPD

**This consult covers:**
1. Clinical presentation and joint patterns
2. ACR/EULAR diagnostic criteria
3. Differentiating gout vs pseudogout (MSU vs CPP crystals)
4. Acute flare treatment with renal/contraindication adjustments
5. Disposition and follow-up planning

**Septic arthritis workup is in a separate consult** - if high suspicion for infection, see Septic Arthritis consult. [1][2]`,citation:[1,2],calculatorLinks:[{id:"gout-acr-eular",label:"ACR/EULAR Gout Criteria"},{id:"gout-vs-septic",label:"Septic Joint Safety Checklist"}],next:"gout-presentation",summary:"Acute gout: rapid-onset monoarticular pain, MTP1 most common — rule out septic joint"},{id:"gout-presentation",type:"info",module:1,title:"Clinical Presentation",body:`**Classic gout presentation:**
- Rapid onset (peak severity in <24 hours)
- Intense pain, swelling, erythema
- Exquisite tenderness ("cannot tolerate bedsheet")
- Self-limited (resolves in 7-14 days without treatment)

**Classic joint involvement:**
- **1st MTP (podagra):** Most specific for gout (50% of first attacks)
- **Midfoot, ankle:** Common
- **Knee:** Frequent, especially in elderly
- **Upper extremity:** Less common, more frequent with chronic gout

**Tophus:** Chalky subcutaneous nodule indicating chronic gout. Common locations: ear helix, olecranon bursa, fingers, Achilles tendon.

**Episode characteristics (ACR/EULAR):**
- Erythema overlying affected joint
- Cannot bear touch or pressure
- Great difficulty walking or using joint
- Resolution within 14 days [1][3]`,citation:[1,3],images:[{src:"images/gout/gout-podagra.jpg",alt:"Acute gouty arthritis of the first metatarsophalangeal joint (podagra)",caption:"Podagra: classic first MTP joint involvement with overlying erythema and swelling — present in 50% of first gout attacks (Wikimedia Commons, CC BY-SA 3.0)"}],next:"gout-vs-pseudogout-clinical",summary:"Classic podagra (MTP1) but any joint possible — rapid onset, erythema, exquisite tenderness",skippable:!0},{id:"gout-vs-pseudogout-clinical",type:"info",module:1,title:"Gout vs Pseudogout: Clinical Differences",body:`**Joint patterns differ:**

| Feature | Gout | Pseudogout (CPPD) |
|---------|------|------------------|
| **Peak age** | 40-60 years | >60 years |
| **Sex** | Male predominant | Equal |
| **#1 joint** | 1st MTP (podagra) | Knee |
| **Wrist** | Less common | Common (TFCC) |
| **Polyarticular** | Chronic/severe | Common ("pseudo-RA") |
| **Tophi** | Yes | No |
| **Serum urate** | Usually elevated | Normal |
| **Chondrocalcinosis** | No | Yes (X-ray) |

**CPPD triggers:**
- Recent surgery, trauma, or acute illness
- Often presents as "post-operative knee swelling"

**Key point:** Clinically indistinguishable from gout or septic arthritis. Synovial fluid crystal analysis is the only definitive test. [4][5]`,citation:[4,5],next:"gout-when-aspirate",summary:"Gout: MTP1, younger men. Pseudogout: larger joints (knee/wrist), elderly, chondrocalcinosis on XR",skippable:!0},{id:"gout-when-aspirate",type:"question",module:1,title:"When to Aspirate vs Empiric Treatment",body:`**Aspiration is the gold standard** but not always required.

**ASPIRATE when:**
- First presentation or uncertain diagnosis
- Suspected septic arthritis (fever, immunocompromised, bacteremia)
- Atypical joint involvement
- Treatment failure
- Large effusion (therapeutic benefit)
- Coexisting conditions (RA, prosthetic joint)

**Empiric treatment acceptable when:**
- Classic podagra presentation
- Known crystal-proven gout history
- ACR/EULAR score >=8
- No red flags for infection
- Aspiration not feasible

**Critical:** Crystals do NOT exclude infection. Gout/CPPD joints are at INCREASED risk for septic arthritis.

What is the clinical scenario?`,citation:[1,6],options:[{label:"First presentation / Uncertain diagnosis",description:"Needs definitive diagnosis",next:"gout-aspirate-indications",urgency:"urgent"},{label:"Known gout, classic presentation",description:"Can consider empiric treatment",next:"gout-acr-eular-intro"},{label:"Suspected septic arthritis",description:"Requires aspiration and cultures",next:"gout-septic-concern",urgency:"critical"}],summary:"Aspirate if first episode, fever, immunocompromised, or diagnostic uncertainty vs septic joint",safetyLevel:"warning"},{id:"gout-aspirate-indications",type:"info",module:2,title:"Joint Aspiration Indications",body:`**Joint aspiration provides:**
1. Crystal identification (definitive diagnosis)
2. Gram stain and culture (evaluate infection; negative Gram stain does not exclude it)
3. Cell count and differential
4. Therapeutic relief

**Send for:**
- Cell count with differential
- Gram stain
- Culture (aerobic, consider anaerobic if high risk)
- Crystal analysis under polarized microscopy
- Glucose (optional, compare to serum)
- Lactate (if available)

**Technique considerations:**
- Use sterile technique
- Aspirate as much fluid as possible
- Do not inject corticosteroid while infection remains suspected; obtaining fluid or a negative Gram stain alone is insufficient [1][6][11][12]`,citation:[1,6,11,12],next:"gout-synovial-interpretation",summary:"Joint aspiration indicated when septic joint cannot be excluded clinically",skippable:!0},{id:"gout-synovial-interpretation",type:"info",module:2,title:"Synovial Fluid Interpretation",body:`**WBC count classification:**

| Classification | WBC/mm3 | Interpretation |
|----------------|---------|----------------|
| Non-inflammatory | <2,000 | OA, trauma |
| Inflammatory | 2,000-50,000 | Crystal, RA, reactive |
| Concerning for infection | >50,000 | Suggestive, not diagnostic; crystals overlap |

**Crystal arthritis ranges:**
- Gout: 10,000-70,000/uL (can exceed 100,000)
- CPPD: Similar range
- PMN% usually >50% in both

**Key point:** WBC counts in gout can exceed 50,000/uL. Cannot use WBC alone to distinguish from septic arthritis. Counts below 50,000 also occur in infection. Crystals and negative Gram stain do not exclude infection. [11][12]

**Crystal identification:**

| Crystal | Shape | Birefringence | Parallel Color |
|---------|-------|---------------|----------------|
| MSU (Gout) | Needle | Strong negative | Yellow |
| CPP (CPPD) | Rhomboid | Weak positive | Blue |

**Sensitivity:** ~84% for crystal detection. If negative but high suspicion, repeat on subsequent flare. [6][7]`,citation:[6,7,11,12],calculatorLinks:[{id:"gout-synovial-interpreter",label:"Synovial Fluid Interpreter"}],next:"gout-acr-eular-intro",summary:"Negatively birefringent needle crystals = gout; positively birefringent rhomboid = pseudogout"},{id:"gout-acr-eular-intro",type:"info",module:2,title:"ACR/EULAR 2015 Gout Classification",body:`**Entry criterion (REQUIRED):**
At least 1 episode of peripheral joint or bursal swelling, pain, or tenderness.

**Sufficient criterion (diagnostic without scoring):**
Presence of MSU crystals in symptomatic joint/bursa or tophus = **GOUT confirmed**.

**If no crystal confirmation, use scoring system:**

**Score >=8 = Gout classification** (Sens 92%, Spec 89%)

**Clinical domain:**
- Joint pattern: 1st MTP (+2), ankle/midfoot (+1), other (0)
- Episode characteristics: erythema (+1), can't bear touch (+1), walking difficulty (+1)
- Time course: 1 typical episode (+1), recurrent (+2)
- Tophus: present (+4)

**Lab domain:**
- Serum urate: <4 mg/dL (-4), 6-8 (+2), 8-10 (+3), >=10 (+4)
- SF analysis: MSU negative (-2), not done (0)

**Imaging domain:**
- Double contour sign on US or DECT urate (+4)
- Radiographic erosion (+4) [3]`,citation:[3],calculatorLinks:[{id:"gout-acr-eular",label:"ACR/EULAR Gout Calculator"}],next:"gout-serum-urate",summary:"ACR/EULAR 2015 criteria: clinical scoring when aspiration not performed — sensitivity 92%, specificity 89%",skippable:!0},{id:"gout-serum-urate",type:"info",module:2,title:"Serum Urate Interpretation",body:`**Serum urate is supportive but not diagnostic.**

**Important caveats:**
- Urate can be NORMAL during acute flare (up to 40% of cases)
- Inflammatory cytokines promote urate excretion
- Low urate (<4 mg/dL) makes gout UNLIKELY (-4 points)
- High urate is not specific (asymptomatic hyperuricemia is common)

**Interpretation:**

| Level | Interpretation | Points |
|-------|----------------|--------|
| <4 mg/dL | Gout unlikely | -4 |
| 4-6 mg/dL | Nonspecific | 0 |
| 6-8 mg/dL | Supports gout | +2 |
| 8-10 mg/dL | Strongly supports | +3 |
| >=10 mg/dL | Very high | +4 |

**Bottom line:** Do not rule out gout based on normal urate during acute attack. Check level 2-4 weeks after flare resolution for true baseline. [3][8]`,citation:[3,8],next:"gout-imaging",summary:"Serum urate may be NORMAL during acute flare — does not rule out gout",safetyLevel:"warning"},{id:"gout-imaging",type:"info",module:2,title:"Imaging in Gout",body:`**X-ray:**
- Often normal in early gout
- Chronic gout: "rat bite" erosions with overhanging edges, sclerotic margins
- Preserved joint space until late disease
- Soft tissue tophi may calcify

**Ultrasound:**
- **Double contour sign:** Hyperechoic band on articular cartilage surface (urate deposition)
- Sensitivity ~77%, Specificity ~95% when present
- Operator-dependent, requires experience
- Can visualize tophi and effusions

**Dual-energy CT (DECT):**
- Gold standard for urate detection
- Color-codes urate deposits
- Not widely available in ED
- Useful for atypical presentations or diagnostic uncertainty

**Imaging for ACR/EULAR criteria:**
- Double contour sign OR DECT urate = +4 points
- Radiographic erosion (gout-specific) = +4 points [3][8]`,citation:[3,8],next:"gout-crystals-confirmed",summary:"XR for baseline, US for double contour sign, DECT for tophi — rarely needed acutely in ED",skippable:!0},{id:"gout-crystals-confirmed",type:"question",module:3,title:"Crystal Analysis Results",body:`**Crystal identification is definitive.**

Polarized microscopy findings:

**MSU (Gout):**
- Needle-shaped
- **Strong negative birefringence**
- Yellow when parallel to compensator axis
- Blue when perpendicular

**CPP (CPPD/Pseudogout):**
- Rhomboid or rod-shaped
- **Weak positive birefringence**
- Blue when parallel to compensator axis
- Yellow when perpendicular

**Mnemonic:** "Positive Pseudogout" - CPP has Positive birefringence.

What are the crystal findings?`,citation:[4,7],options:[{label:"MSU crystals identified",description:"Needle-shaped, negative birefringence",next:"gout-confirmed"},{label:"CPP crystals identified",description:"Rhomboid, positive birefringence",next:"cppd-confirmed"},{label:"No crystals seen",description:"Negative but clinical suspicion remains",next:"gout-empiric-treatment"},{label:"Crystal analysis not performed",description:"Empiric treatment based on clinical criteria",next:"gout-empiric-treatment"}],summary:"Crystal analysis determines gout vs pseudogout and guides treatment approach"},{id:"gout-confirmed",type:"info",module:3,title:"Gout Confirmed: Key Points",body:`**MSU crystal-proven gout.**

**Acute flare management:**
1. Initiate anti-inflammatory therapy immediately
2. Choice depends on contraindications (see next section)
3. Topical ice is helpful adjuvant
4. Continue any existing ULT (do not stop during flare)

**Long-term considerations (for outpatient):**
- ULT (allopurinol, febuxostat) reduces flare frequency
- Can initiate ULT during acute flare (controversial but ACR 2020 conditional recommendation)
- If starting ULT, prophylaxis with low-dose colchicine or NSAID
- Target serum urate <6 mg/dL (or <5 mg/dL if severe/tophaceous)

**Rheumatology referral indications:**
- Tophaceous gout
- Refractory to standard therapy
- Frequent flares despite ULT
- Chronic kidney disease complicating management
- Intolerance to multiple agents [1][2]`,citation:[1,2],next:"gout-treatment-assessment",summary:"Gout confirmed: initiate anti-inflammatory therapy, do NOT start/stop allopurinol during flare",safetyLevel:"warning"},{id:"cppd-confirmed",type:"info",module:3,title:"CPPD (Pseudogout) Confirmed",body:`**CPP crystal-proven pseudogout (CPPD).**

**Key differences from gout:**
- **No urate-lowering therapy** - no medication dissolves CPP crystals
- Often associated with underlying metabolic disease
- Treatment is symptom-directed only

**Secondary causes to screen for:**

| Condition | Test |
|-----------|------|
| Hyperparathyroidism | Calcium, PTH |
| Hemochromatosis | Ferritin, transferrin sat |
| Hypomagnesemia | Magnesium |
| Hypothyroidism | TSH |
| Hypophosphatasia | Alkaline phosphatase |

**Consider screening in:**
- Age <55 years
- Recurrent attacks
- Polyarticular presentation
- Unusual joint involvement

**Imaging finding:** Chondrocalcinosis (linear calcifications in cartilage, especially knee meniscus, wrist TFCC, pubic symphysis) [4][5]`,citation:[4,5],next:"cppd-treatment",summary:"CPPD (pseudogout) confirmed: treat same as gout (NSAIDs/steroids), investigate secondary causes",skippable:!0},{id:"cppd-treatment",type:"info",module:3,title:"CPPD Treatment",body:`**Acute CPPD treatment is similar to gout:**

**Preferred for monoarticular:**
- Joint aspiration + intra-articular corticosteroid
- Triamcinolone 20-40 mg for large joints (knee)
- 10-20 mg for medium joints (ankle, wrist)

**Systemic options:**
- NSAIDs (same dosing as gout)
- Colchicine (same dosing as gout)
- Oral corticosteroids (same dosing as gout)

**Chronic/recurrent CPPD:**
- Colchicine 0.6 mg daily may reduce flare frequency
- Low-dose NSAIDs for maintenance
- IL-1 inhibitors (anakinra) for refractory cases

**Key point:** Treat secondary causes if identified (correct hyperparathyroidism, hemochromatosis, hypomagnesemia). This may reduce flare frequency but will not dissolve existing crystals. [4][5]`,citation:[4,5],next:"gout-treatment-assessment",summary:"CPPD treatment: NSAIDs, colchicine, or steroids — same agents as gout, similar dosing",skippable:!0},{id:"gout-septic-concern",type:"result",module:3,title:"Septic Arthritis Concern",body:`**Crystals do NOT exclude concomitant infection.** Gout/CPPD can coexist with septic arthritis. Absence of fever or toxic appearance is not reassuring enough to withhold treatment when infection remains suspected.

**WBC is not a rule-out test:** synovial WBC >50,000/mm3 raises concern but is not diagnostic; lower counts also occur in infection. **78,000/mm3 with crystals is concerning, not reassuring because it is below 85,000.** There is no safe 85,000 cutoff.

Risk factors include immunocompromise, recent joint surgery/injection, injection drug use, skin infection, bacteremia and prosthetic joint. Discuss suspected prosthetic-joint infection urgently with orthopedics before aspiration.

**Persistent clinical concern for septic arthritis, even with crystals:**
1. Urgent arthrocentesis: synovial culture, Gram stain, WBC/differential and crystals; obtain blood cultures. If stable, collect samples before antibiotics when this can be done promptly.
2. **Start empiric IV antibiotics when septic arthritis remains suspected. Do not wait for toxic appearance, fever, a positive Gram stain or finalized cultures.** In sepsis/shock, do not delay antibiotics for aspiration. Cover likely organisms including S. aureus; add MRSA/Gram-negative coverage according to risks and local guidance.
3. **Urgent orthopedic consultation, admission and a joint drainage/source-control plan.** Rheumatology may assist but does not replace orthopedics. Do not substitute outpatient observation or repeat aspiration in 24-48 hours for initial treatment.
4. Defer gout-directed systemic and intra-articular corticosteroids until infection is reasonably excluded. Sampling alone or a negative Gram stain is not clearance for steroids. Analgesia must not delay infection treatment.

[Septic arthritis: empiric antibiotics](#/tree/septic-arthritis/node/sa-empiric-nongc) · [Full septic arthritis consult](#/tree/septic-arthritis) [11][12]`,citation:[6,9,11,12],calculatorLinks:[{id:"gout-vs-septic",label:"Septic Joint Safety Checklist"}],recommendation:"Treat persistent concern as suspected septic arthritis: prompt aspiration/cultures, empiric IV antibiotics, urgent orthopedics and admission for drainage planning.",confidence:"recommended",summary:"Crystals and WBC below 85,000 do not exclude infection: aspirate, give empiric IV antibiotics, consult orthopedics and admit when concern persists",safetyLevel:"critical"},{id:"gout-empiric-treatment",type:"info",module:3,title:"Empiric Treatment Approach",body:`**When empiric treatment is appropriate:**

- Classic podagra with known gout history
- ACR/EULAR score >=8 (high probability)
- Low suspicion for septic arthritis
- Aspiration not feasible

**If treating empirically:**
- Choose agent based on contraindications
- Reassess in 24-48 hours
- If no improvement, reconsider diagnosis
- Lower threshold for aspiration if treatment fails

**Document:**
- Clinical rationale for empiric treatment
- ACR/EULAR criteria met
- Red flags assessed and absent
- Follow-up plan [1][6]`,citation:[1,6],next:"gout-treatment-assessment",summary:"Empiric treatment reasonable for classic presentation with prior confirmed gout history"},{id:"gout-treatment-assessment",type:"info",module:4,title:"Acute Flare Treatment: Overview",body:`**Infection safety gate:** If septic arthritis remains suspected, follow the [infection pathway](#/node/gout-septic-concern): aspiration/cultures, IV antibiotics, urgent orthopedics and admission. Do not use gout-directed steroids until infection is reasonably excluded. [11][12]

**ACR 2020 treatment priority:**

1. **NSAIDs** - First choice if no contraindications
2. [Colchicine](#/drug/colchicine/acute gout flare) - Best if started within 36 hours of onset
3. **Glucocorticoids** - Oral, IA, or IM; first choice if NSAID/colchicine contraindicated
4. **IL-1 inhibitors** - Reserved for refractory cases

**Key principles:**
- Start treatment within 24 hours for best efficacy
- Use FULL anti-inflammatory doses
- Topical ice is helpful as adjuvant
- Continue any existing ULT (stopping prolongs flare)
- Combination therapy acceptable for severe/polyarticular flares

**Do NOT use:**
- Low-dose aspirin (interferes with urate excretion)
- Allopurinol/febuxostat alone for acute flare (these are preventive)

**Use the Treatment Selector calculator** to choose the appropriate agent based on patient contraindications. [1][2]`,citation:[1,2,11,12],calculatorLinks:[{id:"gout-treatment-selector",label:"Treatment Selector"}],next:"gout-contraindication-screen",summary:"Acute flare treatment: NSAIDs, colchicine, or steroids — choose based on comorbidities and contraindications"},{id:"gout-contraindication-screen",type:"question",module:4,title:"Contraindication Screening",body:`**Before gout steroids:** Defer while joint infection remains suspected; obtain cultures, start empiric IV antibiotics, urgently consult orthopedics and admit via the [infection pathway](#/node/gout-septic-concern). Negative Gram stain alone does not clear steroids. [11][12]

**Screen for contraindications to guide treatment selection.**

**NSAID contraindications:**
- CKD (CrCl <60 mL/min)
- Active GI bleed or peptic ulcer
- Cardiovascular disease (CHF, recent MI, uncontrolled HTN)
- Anticoagulation
- NSAID allergy

**Colchicine contraindications:**
- Severe CKD (CrCl <30) - use with caution
- Severe hepatic impairment
- Strong CYP3A4 inhibitors (clarithromycin, ketoconazole, ritonavir)
- P-gp inhibitors (cyclosporine)

**Steroid relative contraindications:**
- Diabetes (will cause hyperglycemia)
- Active infection (relative)
- Uncontrolled HTN

What contraindications are present?`,citation:[1,2,11,12],options:[{label:"No contraindications",description:"NSAIDs preferred",next:"gout-nsaid-treatment"},{label:"NSAID contraindicated, colchicine OK",description:"Renal disease, CVD, or GI risk",next:"gout-colchicine-treatment"},{label:"Both NSAID and colchicine contraindicated",description:"Use corticosteroids",next:"gout-steroid-treatment"},{label:"Single joint with effusion",description:"Consider IA steroid",next:"gout-ia-steroid"},{label:"Refractory or all agents contraindicated",description:"Consider IL-1 inhibitor",next:"gout-il1-inhibitor"}],summary:"Screen for NSAID (CKD, GI bleed, CHF), colchicine (CKD, liver), and steroid contraindications"},{id:"gout-nsaid-treatment",type:"info",module:4,title:"NSAID Treatment",body:`**NSAIDs are first-line for acute gout if no contraindications.**

**Indomethacin:**
- 50 mg TID x 2-3 days, then 25 mg TID until resolved
- Duration: 5-7 days total
- High GI side effect profile

**Naproxen:**
- 750 mg x1, then 250 mg q8h
- OR 500 mg BID x 3-5 days, then 250 mg BID
- Continue until attack resolves

**Ibuprofen:**
- 800 mg TID (maximum anti-inflammatory dose)
- Duration: until attack resolves

**Key points:**
- All NSAIDs are equally effective
- Must use FULL anti-inflammatory doses
- Do not taper early
- Add PPI if GI risk factors
- **AVOID if CrCl <60 mL/min** [1][2][10]`,citation:[1,2,10],treatment:{firstLine:{drug:"Naproxen",dose:"750 mg x1, then 250 mg q8h",route:"PO",frequency:"Every 8 hours",duration:"Until flare resolves (typically 5-7 days)",notes:"Full anti-inflammatory dosing required. Add PPI if GI risk. Avoid if CrCl <60."},alternative:{drug:"Indomethacin",dose:"50 mg TID x 2-3 days, then 25 mg TID",route:"PO",frequency:"Three times daily",duration:"5-7 days total",notes:"Higher GI side effect profile. Avoid in elderly."},monitoring:"Reassess pain at 48-72h. Continue until complete resolution."},next:"gout-treatment-monitoring",summary:"Indomethacin 50mg TID or naproxen 500mg BID x 5-7 days — avoid in CKD, GI bleed, CHF"},{id:"gout-colchicine-treatment",type:"info",module:4,title:"Colchicine Treatment",body:`**Low-dose colchicine is preferred over high-dose.**

**Acute flare (low-dose protocol):**
- 1.2 mg x1, then 0.6 mg 1 hour later
- Total: 1.8 mg on day 1
- Optional: 0.6 mg daily or BID until flare resolves

**Critical timing:** Most effective if started within 36 hours of symptom onset.

**Renal adjustments:**

| CrCl | Acute Dose | Notes |
|------|------------|-------|
| >50 | 1.2 mg + 0.6 mg | Standard |
| 30-50 | Same dose | Monitor closely |
| <30 | Same dose | Do NOT repeat for 2 weeks |
| Dialysis | 0.6 mg x1 only | Do NOT repeat for 2 weeks |

**Drug interactions (AVOID or reduce dose):**
- CYP3A4 inhibitors: clarithromycin, ketoconazole, ritonavir
- P-gp inhibitors: cyclosporine
- If on these: reduce dose 50% or AVOID [1][2][10]`,citation:[1,2,10],treatment:{firstLine:{drug:"Colchicine",dose:"1.2 mg x1, then 0.6 mg 1 hour later",route:"PO",frequency:"Day 1 only at this dose",duration:"Then 0.6 mg daily or BID until resolved",notes:"Most effective within 36h of onset. Check drug interactions. Adjust for CKD."},monitoring:"Watch for GI side effects (diarrhea). Reassess at 48-72h."},calculatorLinks:[{id:"gout-colchicine-dosing",label:"Colchicine Dosing Calculator"}],next:"gout-treatment-monitoring",summary:"Low-dose colchicine: 1.2mg then 0.6mg 1h later — old high-dose regimen is toxic, do NOT use",safetyLevel:"warning"},{id:"gout-steroid-treatment",type:"info",module:4,title:"Corticosteroid Treatment",body:`**Before gout steroids:** Defer while joint infection remains suspected; obtain cultures, start empiric IV antibiotics, urgently consult orthopedics and admit via the [infection pathway](#/node/gout-septic-concern). Negative Gram stain alone does not clear steroids. [11][12]

**Corticosteroids are equally effective as NSAIDs.**

**Oral prednisone:**

**Option 1 (Simple taper):**
- 30-40 mg daily x 5 days, then stop

**Option 2 (Gradual taper):**
- 40-60 mg x 3 days
- Then taper 10-15 mg q3 days over 10-14 days

**Option 3 (Weight-based):**
- 0.5 mg/kg/day x 5-10 days, then taper over 7-10 days

**Intramuscular steroids:**
- Triamcinolone 60 mg IM x1
- Methylprednisolone 80-120 mg IM x1
- Good for polyarticular or unable to take PO

**Counseling:**
- Will cause hyperglycemia in diabetics (warn, adjust meds)
- May cause insomnia, mood changes
- Avoid in active infection if possible [1][2][10]`,citation:[1,2,10,11,12],treatment:{firstLine:{drug:"Prednisone",dose:"30-40 mg daily",route:"PO",frequency:"Once daily",duration:"5 days (or taper over 10-14 days if severe)",notes:"Will cause hyperglycemia in diabetics. May cause insomnia. Avoid in active infection."},alternative:{drug:"Triamcinolone",dose:"60 mg IM x1",route:"IM",frequency:"Once",duration:"Single dose (may repeat in 3-5 days if needed)",notes:"Good for polyarticular gout or if unable to take PO."},monitoring:"Monitor glucose in diabetics. Reassess at 48-72h."},next:"gout-treatment-monitoring",summary:"Prednisone 40mg daily x 5 days — preferred for CKD, anticoagulated, or NSAID-intolerant patients"},{id:"gout-ia-steroid",type:"info",module:4,title:"Intra-articular Corticosteroid",body:`**IA steroids are preferred for single joint with effusion.**

**Technique:**
1. Aspirate joint first (therapeutic + diagnostic)
2. Send fluid for crystal analysis and culture
3. Inject only after infection is reasonably excluded

**Dosing by joint size:**

| Joint | Triamcinolone | Methylprednisolone |
|-------|---------------|--------------------|
| Large (knee) | 40 mg | 40-80 mg |
| Medium (ankle, wrist) | 20-30 mg | 20-40 mg |
| Small (MTP, MCP) | 10 mg | 10-20 mg |

**Advantages:**
- Rapid relief (often within hours)
- Avoids systemic side effects
- Diagnostic and therapeutic in one procedure

**Contraindications:**
- Suspected septic arthritis: do not inject until infection is reasonably excluded; negative Gram stain alone is insufficient
- Prosthetic joint (relative - ortho consultation)
- Overlying cellulitis [1][2][10]`,citation:[1,2,10,11,12],treatment:{firstLine:{drug:"Triamcinolone Acetonide",dose:"10-40 mg depending on joint size",route:"Intra-articular",frequency:"Single injection",duration:"One-time",notes:"Aspirate joint first. Provides rapid relief. Do not inject while infection remains suspected, even with negative Gram stain."},monitoring:"Reassess joint in 24-48h. Return if fever or worsening."},next:"gout-treatment-monitoring",summary:"Intra-articular steroid only after infection is reasonably excluded; aspiration or negative Gram stain alone does not clear injection",skippable:!0},{id:"gout-il1-inhibitor",type:"info",module:4,title:"IL-1 Inhibitors",body:`**Reserved for refractory cases or multiple contraindications.**

**Anakinra (Kineret):**
- 100 mg SC daily x 3-5 days
- Renal dosing: CrCl <30 = every other day
- Cost: ~$200-300/day

**Canakinumab (Ilaris):**
- 150 mg SC x 1 dose
- Do not repeat before 12 weeks
- Cost: ~$11,900 per dose

**Indications (ACR 2020):**
- NSAIDs, colchicine, AND steroids contraindicated or failed
- >=3 flares/year with inadequate response to standard therapy
- Hospitalized patients with multiple contraindications

**Cautions:**
- Increased infection risk (avoid in active infection)
- Screen for TB before use
- Neutropenia risk with anakinra

**Not first-line due to cost and infection risk.** [1][2]`,citation:[1,2],treatment:{firstLine:{drug:"Anakinra",dose:"100 mg SC",route:"Subcutaneous",frequency:"Daily",duration:"3-5 days",notes:"Reserved for refractory cases. Screen for infection. Adjust for renal function."},monitoring:"Monitor CBC for neutropenia. Watch for injection site reactions."},next:"gout-treatment-monitoring",summary:"Anakinra 100mg SQ daily x 3 days for refractory gout failing all first-line agents",skippable:!0},{id:"gout-treatment-monitoring",type:"info",module:4,title:"Treatment Monitoring & Response",body:`**Expected timeline:**
- Improvement within 24-48 hours
- Pain significantly reduced by 72 hours
- Resolution within 7-14 days

**If no improvement in 48-72 hours:**
1. Reconsider diagnosis (septic arthritis?)
2. Verify adequate dosing
3. Consider aspiration if not done
4. May add second agent (combination therapy)

**Combination therapy options:**
- Colchicine + NSAID
- Colchicine + steroid
- IA steroid + systemic agent

**Continue treatment:**
- Until complete resolution of symptoms
- Do not stop early (leads to prolonged/recurrent flare)
- Taper steroids if used >10 days [1][2]`,citation:[1,2],next:"gout-dispo-assessment",summary:"Monitor pain response, reassess in 24-48h — if not improving, reconsider diagnosis (septic joint?)",skippable:!0},{id:"gout-dispo-assessment",type:"question",module:5,title:"Disposition Assessment",body:`**Most gout flares can be managed outpatient.**

**Admit with IV antibiotics and urgent orthopedics if septic arthritis remains suspected, even with crystals or no fever.** [11][12]

**Other reasons to consider admission:**
- Septic arthritis not excluded
- Multiple joint involvement with systemic illness
- Unable to take oral medications
- Significant comorbidities affecting treatment
- Unreliable follow-up
- Refractory pain requiring IV/parenteral medications

**Outpatient management appropriate if:**
- Infection reasonably excluded after clinical assessment; crystals alone are insufficient
- Able to tolerate oral medications
- Adequate pain control achieved
- Reliable follow-up available
- Return precautions understood

What is the appropriate disposition?`,citation:[1,11,12],options:[{label:"Discharge with outpatient follow-up",description:"Diagnosis confident, able to manage at home",next:"gout-discharge-instructions"},{label:"Suspected septic joint: antibiotics + admission",description:"Urgent orthopedics and drainage planning; do not wait for finalized cultures",next:"gout-admission-orders",urgency:"urgent"},{label:"Rheumatology consultation",description:"Complex case, refractory, or multiple contraindications",next:"gout-rheum-consult"}],summary:"Most gout discharges home — admit if septic joint concern, severe renal failure, or unable to take PO"},{id:"gout-discharge-instructions",type:"result",module:5,title:"Discharge Instructions",body:`**Medications:**
- Complete prescribed anti-inflammatory course (do not stop early)
- Take with food if stomach upset
- If diabetic: monitor glucose closely (steroids cause hyperglycemia)

**Self-care:**
- Rest affected joint
- Apply ice 20 minutes several times daily
- Elevate limb if swollen
- Stay well hydrated

**Return precautions (return to ED if):**
- Fever develops
- Symptoms worsen despite treatment
- No improvement after 48-72 hours
- New joints become involved
- Signs of infection (increasing redness, warmth, drainage)

**Follow-up:**
- PCP or rheumatology in 1-2 weeks
- Discuss long-term ULT if recurrent flares
- Check serum urate 2-4 weeks after flare resolution

**Lifestyle counseling:**
- Limit purine-rich foods (red meat, organ meats, shellfish, beer)
- Reduce alcohol intake
- Stay hydrated
- Weight loss if overweight [1][2]`,recommendation:"Discharge with prescribed anti-inflammatory medication. Return precautions for fever, worsening symptoms, or no improvement in 48-72 hours. Follow up with PCP or rheumatology in 1-2 weeks to discuss long-term management.",confidence:"recommended",citation:[1,2],summary:"Discharge with pain control, avoid alcohol and purine-rich foods during flare, rheumatology/PCP follow-up"},{id:"gout-admission-orders",type:"result",module:5,title:"Admission Orders",body:`**Persistent clinical concern for septic arthritis, even with crystals:**
1. Urgent arthrocentesis: synovial culture, Gram stain, WBC/differential and crystals; obtain blood cultures. If stable, collect samples before antibiotics when this can be done promptly.
2. **Start empiric IV antibiotics when septic arthritis remains suspected. Do not wait for toxic appearance, fever, a positive Gram stain or finalized cultures.** In sepsis/shock, do not delay antibiotics for aspiration. Cover likely organisms including S. aureus; add MRSA/Gram-negative coverage according to risks and local guidance.
3. **Urgent orthopedic consultation, admission and a joint drainage/source-control plan.** Rheumatology may assist but does not replace orthopedics. Do not substitute outpatient observation or repeat aspiration in 24-48 hours for initial treatment.
4. Defer gout-directed systemic and intra-articular corticosteroids until infection is reasonably excluded. Sampling alone or a negative Gram stain is not clearance for steroids. Analgesia must not delay infection treatment.

[Septic arthritis: empiric antibiotics](#/tree/septic-arthritis/node/sa-empiric-nongc) · [Full septic arthritis consult](#/tree/septic-arthritis) [11][12]

**Other admission indications when infection is reasonably excluded:** inability to take PO, refractory pain or severe comorbidity. Use appropriate gout therapy only in that separate pathway.

**Before discharge:** reassess for infection, ensure pain control/ambulation, reliable follow-up and an explicit culture-result follow-up plan. A positive crystal result alone does not justify discharge.`,citation:[1,11,12],recommendation:"For suspected septic arthritis: empiric IV antibiotics, urgent orthopedics, admission and source control. Avoid gout steroids while infection remains suspected.",confidence:"recommended",summary:"Admit if septic joint suspected, severe comorbidities, or inability to control pain outpatient"},{id:"gout-rheum-consult",type:"info",module:5,title:"Rheumatology Consultation",body:`**Indications for rheumatology referral:**

**Urgent (ED consultation):**
- Diagnostic uncertainty (gout vs septic vs other)
- Polyarticular involvement with systemic symptoms
- Refractory to standard therapy
- Multiple contraindications requiring IL-1 inhibitor

**Outpatient referral:**
- Tophaceous gout
- Frequent flares (>=2/year) despite ULT
- Chronic kidney disease complicating management
- Intolerance to multiple agents
- Serum urate not at goal despite max ULT
- Suspected secondary causes of hyperuricemia

**Information for consultant:**
- Duration and frequency of attacks
- Prior treatments and responses
- Crystal confirmation (if available)
- Current medications
- Renal function and comorbidities [1][2]`,citation:[1,2],next:"gout-ult-counseling",summary:"Rheumatology for recurrent flares, tophaceous gout, or ULT initiation guidance",skippable:!0},{id:"gout-ult-counseling",type:"info",module:5,title:"Urate-Lowering Therapy Counseling",body:`**ULT is for long-term prevention, not acute treatment.**

**Indications for ULT (outpatient decision):**
- Tophaceous gout
- >=2 flares per year
- CKD stage 3 or worse
- Urolithiasis
- First flare with serum urate >=9 mg/dL

**Starting ULT:**
- Can start during acute flare (ACR 2020 conditional recommendation)
- If starting during flare, must provide anti-inflammatory prophylaxis
- "Start low, go slow" (allopurinol 100 mg daily, increase by 100 mg q2-4 weeks)
- Target serum urate <6 mg/dL (or <5 mg/dL if severe)

**Prophylaxis when starting ULT:**
- Duration: At least 3-6 months (longer if tophi present)
- Options: Colchicine 0.6 mg daily or BID, low-dose NSAID, low-dose prednisone

**Patient counseling:**
- Flares may initially increase when starting ULT (mobilization of tissue urate)
- Continue ULT through flares (stopping prolongs disease)
- Long-term adherence is key to preventing attacks and complications [1][2]`,citation:[1,2],next:"gout-summary",summary:"Do NOT start allopurinol in ED — ULT initiation triggers flares, needs outpatient titration",safetyLevel:"warning"},{id:"gout-summary",type:"result",module:5,title:"Gout & Pseudogout: Summary",body:`**Diagnosis:**
- Crystal analysis is definitive (MSU = gout, CPP = pseudogout)
- ACR/EULAR criteria if no crystals (score >=8 = gout)
- Cannot reliably distinguish from septic arthritis clinically
- Crystals do NOT exclude concurrent infection

**Treatment priority (ACR 2020):**
1. NSAIDs (first choice if no contraindications)
2. Colchicine (best within 36h of onset)
3. Corticosteroids (if NSAID/colchicine contraindicated)
4. IL-1 inhibitors (refractory cases)

**Key points:**
- Use FULL anti-inflammatory doses
- Treat until complete resolution (do not stop early)
- Continue existing ULT during flares
- Most cases managed outpatient
- Refer to rheumatology for tophaceous, refractory, or complex cases

**Follow-up:**
- PCP/rheumatology in 1-2 weeks
- Check serum urate after flare resolution
- Discuss long-term ULT if recurrent`,recommendation:"Acute gout/CPPD: Treat with NSAIDs, colchicine, or steroids based on contraindications. Discharge most cases with follow-up in 1-2 weeks. Consider rheumatology referral for tophaceous, refractory, or complex cases.",confidence:"recommended",citation:[1,2,3],summary:"Gout ED summary: rule out septic joint, treat pain aggressively, do NOT start/stop ULT during flare"}],c=a.length,d=["Clinical Presentation","Diagnosis","Gout vs Pseudogout","Acute Treatment","Disposition & Follow-up"],e=[{num:11,text:"Long B, Koyfman A, Gottlieb M. Evaluation and Management of Septic Arthritis and its Mimics in the Emergency Department. West J Emerg Med. 2019;20:331-341. https://pmc.ncbi.nlm.nih.gov/articles/PMC6404712/"},{num:12,text:"Ravn C, et al. Guideline for management of septic arthritis in native joints (SANJO). J Bone Jt Infect. 2023;8:29-37. https://jbji.copernicus.org/articles/8/29/2023/"},{num:1,text:"FitzGerald JD, et al. 2020 American College of Rheumatology Guideline for the Management of Gout. Arthritis Care Res. 2020;72(6):744-760. PMID: 32391934"},{num:2,text:"Richette P, et al. 2016 updated EULAR evidence-based recommendations for the management of gout. Ann Rheum Dis. 2017;76(1):29-42. PMID: 27457514"},{num:3,text:"Neogi T, et al. 2015 Gout Classification Criteria: An American College of Rheumatology/European League Against Rheumatism Collaborative Initiative. Arthritis Rheumatol. 2015;67(10):2557-2568. PMID: 26352873"},{num:4,text:"Rosenthal AK, et al. Calcium Pyrophosphate Deposition Disease. N Engl J Med. 2016;374(26):2575-2584. PMID: 27355536"},{num:5,text:"Zhang W, et al. EULAR recommendations for calcium pyrophosphate deposition. Part I: terminology and diagnosis. Ann Rheum Dis. 2011;70(4):563-570. PMID: 21216817"},{num:6,text:"Horowitz DL, et al. Approach to septic arthritis. Am Fam Physician. 2011;84(6):653-660. PMID: 21916390"},{num:7,text:"Swan A, et al. The value of synovial fluid assays in the diagnosis of joint disease: a literature survey. Ann Rheum Dis. 2002;61(6):493-498. PMID: 12006320"},{num:8,text:"Becker MA, et al. Clinical manifestations and diagnosis of gout. UpToDate. 2024."},{num:9,text:"Coakley G, et al. EULAR evidence based recommendations for gout. Part I: Diagnosis. Ann Rheum Dis. 2006;65(10):1301-1311. PMID: 16707533"},{num:10,text:"Khanna D, et al. 2012 American College of Rheumatology guidelines for management of gout. Part 2: therapy and antiinflammatory prophylaxis of acute gouty arthritis. Arthritis Care Res. 2012;64(10):1447-1461. PMID: 23024029"}];export{c as GOUT_NODE_COUNT,a as GOUT_NODES,d as GOUT_MODULE_LABELS,b as GOUT_CRITICAL_ACTIONS,e as GOUT_CITATIONS};
