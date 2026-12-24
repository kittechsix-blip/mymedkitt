import"./shared-ejajptqh.js";var b=[{text:"Acute monoarthritis is septic until proven otherwise - tap the joint",nodeId:"arth-mono-overview"},{text:"Synovial WBC >50,000 with >90% PMNs highly suggestive of septic arthritis",nodeId:"arth-synovial-analysis"},{text:"Crystals do NOT rule out infection (1-2% dual diagnosis) - send culture even if crystals present",nodeId:"arth-mono-overview"},{text:"Start empiric vancomycin for suspected septic arthritis (MRSA coverage)",nodeId:"arth-septic-empiric"},{text:"All septic arthritis requires drainage (serial aspiration, arthroscopy, or open I&D)",nodeId:"arth-septic-drainage"},{text:"Prosthetic joint infection has lower threshold: synovial WBC >3,000 (vs >50,000 native)",nodeId:"arth-septic-pji"},{text:"Gout treatment: colchicine OR NSAIDs OR prednisone (choose based on contraindications)",nodeId:"arth-gout-treatment"},{text:"Serum uric acid may be NORMAL during acute gout flare (20-40% of cases)",nodeId:"arth-gout-presentation"},{text:"RA flare: rule out septic first (tap if single joint significantly worse)",nodeId:"arth-ra-flare"}],a=[{id:"arth-start",type:"info",module:1,title:"Approach to Arthritis",body:`**Arthritis = joint inflammation.** The ED approach hinges on two critical questions: [1,2]

1. **Is this septic arthritis?** (orthopedic emergency)
2. **What is the pattern?** (guides differential)

**Joint count classification:**
- **Monoarticular:** 1 joint
- **Oligoarticular:** 2-4 joints
- **Polyarticular:** 5+ joints

**Acute vs chronic:**
- **Acute:** <6 weeks duration
- **Chronic:** >6 weeks duration

**Key principle:** Acute monoarticular arthritis is septic until proven otherwise. Time to diagnosis matters - cartilage destruction begins within 8 hours of bacterial infection. [3]`,citation:[1,2,3],calculatorLinks:[{id:"arth-pattern-matcher",label:"Joint Pattern Matcher"}],next:"arth-pattern-question"},{id:"arth-pattern-question",type:"question",module:1,title:"Joint Distribution Pattern",body:`**Count involved joints and characterize the pattern:** [1,2]

**Monoarticular (1 joint):**
- Septic arthritis (most concerning)
- Crystal arthropathy (gout, pseudogout)
- Trauma/hemarthrosis
- Early RA, reactive arthritis

**Oligoarticular (2-4 joints):**
- Reactive arthritis
- Psoriatic arthritis
- Gonococcal arthritis
- Spondyloarthropathies

**Polyarticular (5+ joints):**
- Rheumatoid arthritis
- SLE
- Viral arthritis (parvovirus, hepatitis, HIV)
- Polyarticular gout (rare, usually chronic tophaceous)

What is the joint pattern?`,citation:[1,2],options:[{label:"Monoarticular (1 joint)",description:"Single joint involvement",next:"arth-mono-overview",urgency:"urgent"},{label:"Oligoarticular (2-4 joints)",description:"Few joints involved",next:"arth-oligo-overview"},{label:"Polyarticular (5+ joints)",description:"Many joints involved",next:"arth-poly-overview"}]},{id:"arth-mono-overview",type:"info",module:1,title:"Monoarticular Arthritis",body:`**Monoarticular arthritis differential:** [1,3]

**Infectious (MUST rule out):**
- Bacterial (septic arthritis)
- Gonococcal (DGI)
- Lyme arthritis (endemic areas)
- Tuberculous (chronic)

**Crystal:**
- Gout (urate)
- Pseudogout/CPPD (calcium pyrophosphate)
- Basic calcium phosphate

**Traumatic:**
- Hemarthrosis
- Internal derangement
- Occult fracture

**Other:**
- Osteoarthritis flare
- Avascular necrosis
- Tumor (rare)

**Critical teaching point:** Crystals do NOT rule out infection. Dual diagnosis (gout + septic) occurs in 1-2% of cases. [4]

**Approach:** Always aspirate if uncertain. Send for cell count, Gram stain, culture, AND crystals.`,citation:[1,3,4],calculatorLinks:[{id:"arth-septic-risk",label:"Septic Arthritis Risk Score"}],next:"arth-inflammatory-mechanical"},{id:"arth-oligo-overview",type:"info",module:1,title:"Oligoarticular Arthritis",body:`**Oligoarticular (2-4 joints) differential:** [1,2]

**Spondyloarthropathies:**
- Reactive arthritis (post-infectious: GI, GU)
- Psoriatic arthritis
- Ankylosing spondylitis with peripheral involvement
- IBD-associated arthritis

**Infectious:**
- Gonococcal (migratory, then settles)
- Lyme arthritis
- Viral arthritis (early)
- Endocarditis (rare)

**Crystal:**
- Polyarticular gout flare
- CPPD (can be polyarticular)

**Connective tissue:**
- Early RA
- Early SLE
- Sarcoidosis

**Pattern clues:**
- **Asymmetric large joint:** spondyloarthropathy
- **Migratory:** gonococcal, rheumatic fever
- **Additive:** RA, viral
- **Lower extremity predominant:** reactive, spondyloarthropathy`,citation:[1,2],next:"arth-inflammatory-mechanical"},{id:"arth-poly-overview",type:"info",module:1,title:"Polyarticular Arthritis",body:`**Polyarticular (5+ joints) differential:** [1,2]

**Inflammatory (symmetric small joints):**
- Rheumatoid arthritis
- SLE
- Viral arthritis (parvovirus B19, hepatitis B/C, HIV)

**Inflammatory (asymmetric):**
- Psoriatic arthritis
- Reactive arthritis
- Polyarticular gout (chronic tophaceous)

**Crystalline:**
- Chronic tophaceous gout
- CPPD/chondrocalcinosis

**Other:**
- Serum sickness
- Drug reaction
- Sarcoidosis
- Hemochromatosis

**Pattern clues:**
- **Symmetric MCP/PIP/wrist:** RA, SLE, viral
- **DIP involvement:** OA, psoriatic
- **Large AND small joints:** psoriatic, reactive
- **Morning stiffness >1 hour:** inflammatory`,citation:[1,2],next:"arth-inflammatory-mechanical"},{id:"arth-inflammatory-mechanical",type:"info",module:2,title:"Inflammatory vs Mechanical",body:`**Distinguishing inflammatory from mechanical arthritis is fundamental:** [1,2]

| Feature | Inflammatory | Mechanical |
|---------|-------------|------------|
| Morning stiffness | >60 min | <30 min |
| Activity effect | Improves | Worsens |
| Rest effect | Stiffens | Relieves |
| Swelling | Soft tissue, effusion | Bony enlargement |
| Warmth/erythema | Common | Rare |
| Systemic symptoms | Common | Absent |
| ESR/CRP | Elevated | Normal |

**Key questions to ask:**
1. How long is morning stiffness? (>60 min = inflammatory)
2. Does movement help or hurt?
3. Is there swelling, warmth, or redness?
4. Any fevers, weight loss, fatigue?

**Inflammatory markers are supportive but not diagnostic.** Normal ESR/CRP does not exclude inflammatory arthritis.`,citation:[1,2],calculatorLinks:[{id:"arth-inflammatory-mechanical",label:"Inflammatory vs Mechanical Calculator"}],next:"arth-history-clues"},{id:"arth-history-clues",type:"info",module:2,title:"Historical Clues",body:`**History guides the differential:** [1,2,5]

**Timing:**
- **Sudden onset (hours):** crystal, septic, trauma
- **Gradual onset (days-weeks):** inflammatory arthritis, infectious
- **Insidious (months):** OA, chronic inflammatory

**Associated symptoms:**
- **Skin:** psoriasis (PsA), rash (SLE, gonococcal, Lyme)
- **Eyes:** uveitis (spondyloarthropathy), conjunctivitis (reactive)
- **GI:** diarrhea preceding (reactive), IBD
- **GU:** urethritis (reactive, gonococcal), recent STI
- **Constitutional:** fevers, weight loss (septic, malignancy, SLE)

**Medications:**
- **Diuretics:** precipitate gout
- **Quinolones:** tendinopathy
- **Checkpoint inhibitors:** inflammatory arthritis
- **Anticoagulants:** hemarthrosis

**Social history:**
- IVDU (septic, endocarditis)
- Sexual history (gonococcal)
- Travel (Lyme, viral)
- Recent infection (reactive)`,citation:[1,2,5],next:"arth-exam-findings"},{id:"arth-exam-findings",type:"info",module:2,title:"Physical Examination",body:`**Joint examination fundamentals:** [1,6]

**Inspection:**
- Swelling (soft tissue vs bony)
- Erythema (suggests crystal or septic)
- Deformity (chronic disease)
- Skin changes (psoriasis, tophi, nodules)

**Palpation:**
- Warmth (compare to contralateral)
- Effusion (ballottement, bulge sign for knee)
- Tenderness (joint line vs periarticular)
- Crepitus (OA)

**Range of motion:**
- Active AND passive ROM
- **Painful passive ROM = intra-articular pathology**
- **Painful active ROM only = periarticular (tendon, bursa)**

**Specific joint patterns:**
- **1st MTP:** gout (podagra)
- **Knee, wrist:** CPPD, septic
- **MCP, PIP, wrist (symmetric):** RA
- **DIP:** OA, psoriatic
- **Sacroiliac:** spondyloarthropathy

**Extra-articular findings:**
- Tophi (chronic gout)
- Rheumatoid nodules
- Nail pitting (psoriatic)
- Oral ulcers, rash (SLE)`,citation:[1,6],next:"arth-initial-labs"},{id:"arth-initial-labs",type:"info",module:2,title:"Initial Laboratory Workup",body:`**ED laboratory evaluation:** [1,6,7]

**Basic labs (all acute arthritis):**
- CBC with differential
- BMP
- ESR, CRP
- Uric acid (if gout suspected)

**Directed labs:**
- **Blood cultures** - if septic suspected (positive in up to 66%)
- **RF, anti-CCP** - if RA suspected (not emergent)
- **ANA** - if SLE suspected (not emergent)
- **HLA-B27** - spondyloarthropathy (not emergent)
- **Lyme serology** - endemic areas
- **GC/Chlamydia NAAT** - if gonococcal suspected

**Interpretation cautions:**
- **Uric acid:** may be NORMAL during acute gout flare (20-40% of cases)
- **RF:** positive in 5% of healthy population
- **ANA:** positive in 15-20% of healthy individuals
- **ESR/CRP:** non-specific; elevated in many conditions

**The definitive test for monoarticular arthritis is ARTHROCENTESIS.**`,citation:[1,6,7],calculatorLinks:[{id:"arth-lab-interpreter",label:"Arthritis Lab Interpreter"}],next:"arth-septic-suspicion"},{id:"arth-septic-suspicion",type:"question",module:3,title:"Septic Arthritis Suspicion",body:`**Red flags for septic arthritis:** [3,8]

**High-risk features:**
- Fever >38.5C (>101.3F)
- Joint erythema with warmth
- Inability to bear weight or move joint
- Rapidly progressive symptoms (hours)
- Recent joint surgery or injection
- Prosthetic joint
- Immunocompromise (DM, RA, HIV, transplant)
- IVDU
- Overlying skin infection

**Critical point:** Septic arthritis is an orthopedic EMERGENCY. Joint destruction begins within 8 hours. Mortality is 5-15%, higher if delayed treatment. [3]

**If ANY high-risk features present, proceed with arthrocentesis.**

Does this patient have concerning features for septic arthritis?`,citation:[3,8],options:[{label:"High suspicion - tap the joint",description:"Red flags present, proceed to arthrocentesis",next:"arth-tap-decision",urgency:"critical"},{label:"Low suspicion - assess further",description:"No red flags, evaluate for other causes",next:"arth-crystal-overview"}]},{id:"arth-tap-decision",type:"info",module:3,title:"Arthrocentesis Decision",body:`**Arthrocentesis is the gold standard for diagnosis.** [3,8]

**Indications:**
- Any acute monoarthritis with uncertain etiology
- Suspicion for septic arthritis
- Therapeutic drainage
- Prior to steroid injection (rule out infection)

**Contraindications (relative):**
- Overlying cellulitis (approach from uninvolved skin)
- Coagulopathy (INR >1.5 or therapeutic anticoagulation - relative)
- Prosthetic joint (defer to orthopedics if possible)

**Do NOT delay arthrocentesis for:**
- Labs to return
- Imaging
- Anticoagulation reversal (unless severe coagulopathy)

**Send fluid for:**
1. Cell count with differential
2. Gram stain
3. Culture (aerobic AND anaerobic)
4. Crystal analysis (polarized microscopy)
5. Consider: glucose, lactate, protein`,citation:[3,8],next:"arth-synovial-analysis"},{id:"arth-synovial-analysis",type:"info",module:3,title:"Synovial Fluid Analysis",body:`**Synovial fluid interpretation:** [3,8,9]

| Parameter | Normal | Non-inflammatory | Inflammatory | Septic |
|-----------|--------|-----------------|--------------|--------|
| Appearance | Clear, yellow | Clear, yellow | Cloudy, yellow | Purulent |
| WBC (/mm3) | <200 | 200-2,000 | 2,000-50,000 | >50,000 |
| PMN % | <25% | <25% | >50% | >75% |
| Culture | Negative | Negative | Negative | Positive |
| Crystals | Absent | Absent | May be present | May be present |

**Critical points:** [9]
- **WBC >50,000 with >90% PMNs:** highly suggestive of septic
- **BUT:** 39% of culture-positive septic arthritis has WBC <50,000
- **Crystals do NOT rule out infection** (1-2% dual diagnosis)
- **Gram stain:** only 29-50% sensitive, but highly specific

**Synovial lactate ≥10 mmol/L:** [4,9]
- Highly specific (~97%) but poorly sensitive (~27%) — helps rule IN, cannot rule OUT
- Do not withhold treatment on a low lactate`,citation:[3,4,8,9],calculatorLinks:[{id:"arth-synovial-interpreter",label:"Synovial Fluid Interpreter"},{id:"synovial-wbc",label:"Synovial WBC Threshold Guide"}],next:"arth-septic-empiric"},{id:"arth-septic-empiric",type:"info",module:3,title:"Septic Arthritis: Empiric Treatment",body:`**If septic arthritis suspected, do not delay antibiotics.** [3,8]

**Empiric regimen (non-gonococcal):**
- [Vancomycin](#/drug/vancomycin/septic arthritis) 15-20 mg/kg IV q8-12h
  - Covers MRSA (prevalence up to 50% regionally)

**Add gram-negative coverage if:** [3]
- IVDU (Pseudomonas risk)
- Immunocompromised
- Elderly
- GNR on Gram stain
- [Ceftriaxone](#/drug/ceftriaxone/septic arthritis) 2g IV q24h OR
- [Cefepime](#/drug/cefepime/septic arthritis) 2g IV q8h (if Pseudomonas concern)

**Gonococcal suspected:**
- [Ceftriaxone](#/drug/ceftriaxone/gonococcal arthritis) 1g IV/IM q24h
- PLUS empiric Chlamydia coverage: Doxycycline 100mg PO BID x 7 days

**Duration:** [3]
- Non-gonococcal: 3-4 weeks total
- Gonococcal: 7-14 days total

[See Septic Arthritis Consult](medkitt://tree/septic-arthritis) for complete management.`,citation:[3,8],treatment:{firstLine:{drug:"Vancomycin",dose:"15-20 mg/kg",route:"IV",frequency:"q8-12h",duration:"3-4 weeks total",notes:"Add ceftriaxone 2g IV q24h if gram-negative risk factors"},alternative:{drug:"Vancomycin + Ceftriaxone",dose:"Vancomycin 15-20 mg/kg; Ceftriaxone 2g",route:"IV",frequency:"Vancomycin q8-12h; Ceftriaxone q24h",duration:"3-4 weeks total",notes:"Broad coverage for uncertain cases"},monitoring:"Vancomycin trough 15-20 mcg/mL; daily joint assessment; serial CRP"},next:"arth-septic-drainage"},{id:"arth-septic-drainage",type:"info",module:3,title:"Septic Arthritis: Drainage",body:`**Source control is essential - antibiotics alone are insufficient.** [3,10]

**Drainage options:**

**1. Serial arthrocentesis:**
- Daily aspiration until effusion resolves
- Effective for accessible joints (knee, ankle, elbow, wrist)
- May be sufficient for gonococcal and some streptococcal infections

**2. Arthroscopic I&D:**
- Breaks down loculations
- Better visualization and debridement
- 91% cure rate with systemic antibiotics

**3. Open arthrotomy:**
- Hip joint (difficult to aspirate, high complication rate)
- Shoulder, SI joint, sternoclavicular
- Failed serial aspiration (no improvement in 5-7 days)
- Osteomyelitis, retained hardware

**Consult orthopedic surgery for:**
- All hip septic arthritis
- Prosthetic joint infection
- Failed serial aspiration
- Immunocompromised patients

[See Septic Arthritis Consult](medkitt://tree/septic-arthritis) for drainage protocols.`,citation:[3,10],next:"arth-septic-pji"},{id:"arth-septic-pji",type:"info",module:3,title:"Prosthetic Joint Infection",body:`**PJI has different diagnostic thresholds and management.** [11]

**Lower WBC threshold:** Synovial WBC >3,000/uL (vs >50,000 for native)

**MSIS 2018 Criteria:** [11]

**Major criteria (definitive):**
- Two positive cultures same organism, OR
- Sinus tract communicating with joint

**Minor criteria (point-based):**
- Serum CRP >1 mg/dL (2 pts)
- D-dimer >860 ng/mL (2 pts)
- Synovial WBC >3,000/uL (3 pts)
- Synovial PMN >80% (2 pts)
- Alpha-defensin positive (3 pts)
- Single positive culture (2 pts)

**Score >6 = infected**

**ED management:**
1. Arthrocentesis (if not planned for OR)
2. Blood cultures
3. Vancomycin + Cefepime (broad coverage)
4. Orthopedic surgery consult (urgent)
5. ID consult

**Treatment requires surgical intervention** (DAIR, revision, or chronic suppression).`,citation:[11],next:"arth-dispo-septic"},{id:"arth-dispo-septic",type:"result",module:3,title:"Septic Arthritis: Disposition",body:`**All patients with suspected or confirmed septic arthritis require admission.** [3]

**Admission orders:**
- Orthopedic surgery consult (all cases)
- Infectious disease consult (recommended)
- IV antibiotics per empiric regimen
- Daily joint examination
- Serial CRP (best trend marker)

**ICU admission criteria:**
- Sepsis/septic shock
- Polyarticular with bacteremia
- Suspected endocarditis (S. aureus bacteremia)

**Expected hospital course:**
- Initial IV antibiotics 2-3 weeks
- Transition to oral when clinically improved
- Total duration 3-4 weeks (non-GC) or 7-14 days (GC)

**Prognosis:** [3]
- Mortality 5-15%
- Worse outcomes with: delayed treatment, hip involvement, virulent organisms, comorbidities
- Functional impairment in up to 50%`,recommendation:"Admit all patients with suspected septic arthritis for IV antibiotics and surgical consultation. Consider ICU if septic.",confidence:"definitive",citation:[3]},{id:"arth-crystal-overview",type:"info",module:4,title:"Crystal Arthropathies",body:`**Crystal arthritis includes gout (MSU) and pseudogout (CPPD).** [12,13]

**Gout:**
- Monosodium urate (MSU) crystals
- Needle-shaped, negatively birefringent
- Classic: 1st MTP (podagra), midfoot, ankle, knee
- Risk factors: hyperuricemia, diuretics, alcohol, renal disease, metabolic syndrome

**Pseudogout (CPPD):**
- Calcium pyrophosphate dihydrate crystals
- Rhomboid-shaped, positively (or weakly negative) birefringent
- Classic: knee, wrist, large joints
- Associated: elderly, OA, hemochromatosis, hyperparathyroidism, hypomagnesemia

**Key teaching point:** [4]
- Crystal disease does NOT exclude infection
- Gout flare can be triggered by sepsis
- When in doubt, treat for BOTH until cultures negative

[See Gout Consult](medkitt://tree/gout) for comprehensive gout management.`,citation:[4,12,13],next:"arth-gout-presentation"},{id:"arth-gout-presentation",type:"info",module:4,title:"Gout: Clinical Features",body:`**Classic gout presentation:** [12]

**Acute gouty arthritis:**
- Rapid onset (peaks 12-24 hours)
- Exquisitely tender joint
- Erythema extending beyond joint (can mimic cellulitis)
- May have low-grade fever
- Self-limited (resolves 7-14 days untreated)

**Podagra:** 1st MTP involvement (50% of first attacks, 90% lifetime)

**Triggers:**
- Dietary: alcohol (especially beer), red meat, shellfish, fructose
- Medications: diuretics (thiazides), low-dose aspirin
- Medical: surgery, trauma, dehydration, hospitalization
- Paradox: urate-lowering therapy initiation can trigger flare

**Serum uric acid caution:** [12]
- **May be NORMAL during acute flare** (20-40% of cases)
- Urate shifts into inflammatory joint
- Check 2-4 weeks after resolution if needed

**Diagnosis:** Definitive = MSU crystals on synovial fluid analysis`,citation:[12],next:"arth-gout-treatment"},{id:"arth-gout-treatment",type:"info",module:4,title:"Gout: Treatment",body:`**Acute gout treatment options:** [12,14]

**First-line (choose based on patient factors):**

**NSAIDs:**
- [Indomethacin](#/drug/indomethacin/acute gout flare) 50mg TID x 5-7 days, OR
- [Naproxen](#/drug/naproxen/gout) 500mg BID x 5-7 days
- Avoid if: CKD, GI bleed risk, heart failure, anticoagulation

**Colchicine:**
- [Colchicine](#/drug/colchicine/acute gout flare) 1.2mg then 0.6mg 1 hour later (day 1), then 0.6mg daily-BID
- Most effective if started <36 hours
- Avoid if: severe CKD (GFR <30), liver disease, drug interactions

**Corticosteroids:**
- [Prednisone](#/drug/prednisone/gout) 30-40mg daily x 5-7 days, OR
- [Methylprednisolone dose pack](#/drug/methylprednisolone/gout)
- Best option if NSAIDs and colchicine contraindicated
- Can also inject joint (triamcinolone 40mg knee, 10mg small joint)

**Combination therapy:** NSAIDs + colchicine for severe attacks

[See Gout Consult](medkitt://tree/gout) for complete protocols.`,citation:[12,14],treatment:{firstLine:{drug:"Colchicine OR NSAIDs OR Prednisone",dose:"Colchicine 1.2mg then 0.6mg; Indomethacin 50mg TID; Prednisone 30-40mg",route:"PO",frequency:"See specific regimen",duration:"5-7 days",notes:"Choose based on contraindications. Can combine NSAID + colchicine for severe flares."},monitoring:"Pain improvement in 24-48 hours; renal function if NSAID used"},next:"arth-cppd-overview"},{id:"arth-cppd-overview",type:"info",module:4,title:"Pseudogout (CPPD)",body:`**Calcium pyrophosphate deposition disease (CPPD):** [13]

**Clinical presentations:**
- **Acute CPP crystal arthritis ("pseudogout"):** acute monoarthritis mimicking gout or septic
- **Chronic CPP arthropathy:** OA-like, often wrists, MCPs, knees
- **Pseudo-RA:** symmetric polyarthritis with morning stiffness

**Classic features:**
- Knee most common (50%), wrist, shoulder
- Elderly patients (rare <50 years)
- Chondrocalcinosis on X-ray (linear calcification in cartilage)

**Associated conditions:** [13]
- Hemochromatosis
- Hyperparathyroidism
- Hypomagnesemia
- Hypothyroidism
- Hypophosphatasia

**Crystal identification:**
- Rhomboid or rod-shaped crystals
- Weakly positive birefringence (blue when parallel to compensator)
- Can be intracellular or extracellular

**Red flag:** New CPPD in patient <55 years - screen for metabolic causes.`,citation:[13],next:"arth-cppd-treatment"},{id:"arth-cppd-treatment",type:"info",module:4,title:"CPPD: Treatment",body:`**CPPD treatment parallels gout but with some differences:** [13]

**Acute CPPD arthritis:**
- **NSAIDs:** Indomethacin 50mg TID or Naproxen 500mg BID x 7-10 days
- **Colchicine:** 0.6mg BID (less effective than for gout, but can use)
- **Corticosteroids:** Prednisone 30-40mg x 5-7 days OR intra-articular injection
- **Joint aspiration:** therapeutic drainage can provide rapid relief

**Key differences from gout:**
- No urate-lowering equivalent exists for CPPD
- Cannot prevent crystal deposition with medications
- Focus on symptomatic treatment and managing underlying conditions

**Investigate for secondary causes:**
- Serum calcium, PTH (hyperparathyroidism)
- Ferritin, iron studies (hemochromatosis)
- Magnesium (hypomagnesemia)
- TSH (hypothyroidism)

**Prophylaxis:** Low-dose colchicine 0.6mg daily can reduce flare frequency.`,citation:[13],treatment:{firstLine:{drug:"NSAIDs OR Colchicine OR Prednisone",dose:"Indomethacin 50mg TID; Colchicine 0.6mg BID; Prednisone 30-40mg",route:"PO",frequency:"See specific regimen",duration:"7-10 days",notes:"Joint aspiration provides therapeutic benefit. Investigate for metabolic causes."},monitoring:"Calcium, PTH, ferritin, magnesium, TSH if new diagnosis"},next:"arth-systemic-question"},{id:"arth-systemic-question",type:"question",module:5,title:"Systemic Rheumatic Disease Features",body:`**Evaluate for systemic rheumatic disease if:** [1,2]

- Polyarticular involvement
- Symmetric joint pattern
- Morning stiffness >60 minutes
- Extra-articular features present
- Inflammatory markers elevated without infection

**Systemic features to assess:**
- Skin: rash, nodules, psoriasis
- Eyes: dry eyes, uveitis, scleritis
- Oral: ulcers, dry mouth
- Pulmonary: dyspnea, pleuritis
- Cardiac: pericarditis
- Renal: proteinuria, hematuria
- Neurologic: peripheral neuropathy

What systemic features are present?`,citation:[1,2],options:[{label:"Symmetric polyarthritis (RA pattern)",description:"MCPs, PIPs, wrists; morning stiffness >1 hour",next:"arth-ra-overview"},{label:"Multisystem involvement (SLE pattern)",description:"Rash, serositis, renal, hematologic",next:"arth-sle-overview"},{label:"Skin/nail changes (psoriatic pattern)",description:"Psoriasis, nail pitting, dactylitis",next:"arth-psa-overview"},{label:"Post-infectious/reactive pattern",description:"Recent GI or GU infection, conjunctivitis",next:"arth-reactive-overview"},{label:"Infectious arthritis patterns",description:"Gonococcal, Lyme, viral",next:"arth-infectious-other"},{label:"No systemic features - reassess",description:"Return to pattern assessment",next:"arth-pattern-question"}]},{id:"arth-ra-overview",type:"info",module:5,title:"Rheumatoid Arthritis",body:`**Rheumatoid arthritis (RA) is a chronic symmetric inflammatory polyarthritis.** [15]

**Classic features:**
- Symmetric involvement of MCPs, PIPs, wrists
- **DIP-sparing** (unlike OA and psoriatic)
- Morning stiffness >1 hour (improves with activity)
- Synovial thickening (boggy swelling)

**Extra-articular manifestations:**
- Rheumatoid nodules (20-30%)
- Interstitial lung disease
- Pericarditis, vasculitis
- Felty syndrome (RA + splenomegaly + neutropenia)
- Increased CV risk

**Diagnostic markers:**
- **RF:** 70-80% sensitive, but non-specific (positive in 5% healthy)
- **Anti-CCP:** 70-80% sensitive, >95% specific
- **ESR/CRP:** elevated in active disease

**ED role:**
- Recognize pattern and refer to rheumatology
- Manage acute flare (steroids, NSAIDs)
- Rule out septic joint in acute monoarthritis

**Do NOT start DMARDs in ED** - requires rheumatology guidance.`,citation:[15],next:"arth-ra-flare"},{id:"arth-ra-flare",type:"info",module:5,title:"RA Flare Management",body:`**Managing RA flare in the ED:** [15]

**First, rule out septic arthritis:**
- RA patients at increased risk for septic arthritis
- Immunosuppression, joint damage create vulnerability
- Tap if single joint significantly more inflamed than others

**Flare treatment:**
- [Prednisone](#/drug/prednisone/ra flare) 10-20mg daily (low-moderate) or methylprednisolone dose pack
- [NSAIDs](#/drug/naproxen/ra flare) if not contraindicated
- Continue current DMARDs (do not stop in ED)

**Red flags requiring admission:**
- Septic arthritis concern
- Cervical spine instability symptoms (C1-C2 subluxation)
- Vasculitis
- Pericarditis with hemodynamic compromise
- Severe flare requiring IV steroids

**Cervical spine caution:**
- RA can cause atlantoaxial instability
- Neck pain + neurologic symptoms = urgent imaging
- Flexion-extension views for stability if subluxation suspected

**Disposition:** Most RA flares can be discharged with rheumatology follow-up.`,citation:[15],treatment:{firstLine:{drug:"Prednisone",dose:"10-20mg",route:"PO",frequency:"Daily",duration:"5-7 days with taper",notes:"Continue DMARDs. Rheumatology follow-up within 1-2 weeks."},monitoring:"Ensure no infectious etiology. Follow-up with rheumatology."},next:"arth-dispo-overview"},{id:"arth-sle-overview",type:"info",module:5,title:"Systemic Lupus Erythematosus",body:`**SLE is a multisystem autoimmune disease affecting multiple organs.** [16]

**Articular involvement:**
- 90% of SLE patients have arthralgia/arthritis
- Symmetric polyarthritis (RA-like pattern)
- **Non-erosive** (unlike RA)
- Jaccoud arthropathy (reducible deformities)

**Key extra-articular features:**
- **Skin:** malar (butterfly) rash, discoid lesions, photosensitivity
- **Renal:** nephritis (proteinuria, hematuria, casts)
- **Hematologic:** cytopenias (anemia, leukopenia, thrombocytopenia)
- **Serositis:** pleuritis, pericarditis
- **Neurologic:** seizures, psychosis, stroke

**Laboratory:**
- **ANA:** >95% sensitive (screening)
- **dsDNA:** specific for SLE, correlates with nephritis activity
- **Complement (C3, C4):** low in active disease
- **Anti-Smith:** highly specific but only 30% sensitive

**ED red flags:**
- New lupus nephritis (proteinuria, rising creatinine)
- Neuropsychiatric lupus
- Severe cytopenias
- Pericarditis with effusion`,citation:[16],next:"arth-sle-management"},{id:"arth-sle-management",type:"info",module:5,title:"SLE: ED Management",body:`**SLE flare management in the ED:** [16]

**Mild flare (arthritis, rash, fatigue):**
- NSAIDs for arthritis/serositis
- Topical steroids for rash
- Continue hydroxychloroquine
- Outpatient rheumatology follow-up

**Moderate flare:**
- [Prednisone](#/drug/prednisone/sle) 0.5-1 mg/kg/day
- Close rheumatology follow-up

**Severe flare (nephritis, CNS, severe cytopenias):**
- [Methylprednisolone](#/drug/methylprednisolone/sle) 1g IV daily x 3 days (pulse steroids)
- Admit for evaluation and immunosuppression
- Rheumatology and nephrology consults

**Infection risk:**
- Immunosuppressed patients at high risk
- Fever in SLE patient - infection until proven otherwise
- May need to hold immunosuppression

**Do not miss:**
- Catastrophic antiphospholipid syndrome (multiorgan thrombosis)
- Macrophage activation syndrome (ferritin >10,000)
- Pulmonary hemorrhage`,citation:[16],next:"arth-dispo-overview"},{id:"arth-psa-overview",type:"info",module:5,title:"Psoriatic Arthritis",body:`**Psoriatic arthritis (PsA) is an inflammatory arthritis associated with psoriasis.** [17]

**Clinical patterns (can overlap):**
1. **Asymmetric oligoarthritis:** most common (70%)
2. **Symmetric polyarthritis:** RA-like
3. **DIP predominant:** classic, involves DIPs
4. **Spondylitis:** axial involvement
5. **Arthritis mutilans:** severe, destructive (rare)

**Key features:**
- **Dactylitis:** "sausage digits" (entire digit swollen)
- **Enthesitis:** inflammation at tendon insertion (Achilles, plantar fascia)
- **Nail changes:** pitting, onycholysis, oil spots (80%)
- **Skin psoriasis:** may be hidden (scalp, umbilicus, gluteal cleft)

**Important:** Skin psoriasis may precede, follow, or be absent with joint disease.

**Laboratory:**
- RF and anti-CCP usually NEGATIVE
- ESR/CRP may be elevated
- HLA-B27 positive in 20-50% (higher with axial disease)

**ED role:** Recognize pattern, rule out infection, provide symptom relief, refer to rheumatology.`,citation:[17],next:"arth-dispo-overview"},{id:"arth-reactive-overview",type:"info",module:5,title:"Reactive Arthritis",body:`**Reactive arthritis is sterile joint inflammation triggered by infection elsewhere.** [18]

**Classic triad (complete in only 1/3):**
- Arthritis
- Urethritis/cervicitis
- Conjunctivitis

**"Can't see, can't pee, can't climb a tree"**

**Triggering infections:**
- **GI:** Salmonella, Shigella, Campylobacter, Yersinia, C. difficile
- **GU:** Chlamydia trachomatis (most common), less often Ureaplasma
- Onset: 1-4 weeks after infection

**Articular features:**
- Asymmetric oligoarthritis
- Lower extremity predominant (knees, ankles)
- Enthesitis (heel pain common)
- Dactylitis

**Other features:**
- Keratoderma blennorrhagicum (palms/soles)
- Circinate balanitis
- Oral ulcers
- Cardiac: aortitis, conduction abnormalities (rare)

**Laboratory:**
- HLA-B27 positive in 60-80%
- Screen for Chlamydia (NAAT)
- Stool culture if recent diarrhea`,citation:[18],next:"arth-reactive-treatment"},{id:"arth-reactive-treatment",type:"info",module:5,title:"Reactive Arthritis Treatment",body:`**Reactive arthritis treatment:** [18]

**NSAIDs (first-line):**
- [Indomethacin](#/drug/indomethacin/inflammatory arthritis) 50mg TID, OR
- [Naproxen](#/drug/naproxen/reactive) 500mg BID
- Continue for 2-4 weeks, may need longer

**Corticosteroids:**
- Intra-articular injection for persistent monoarthritis
- Oral prednisone if NSAIDs insufficient

**Treat triggering infection:**
- **Chlamydia:** Doxycycline 100mg BID x 7 days (treat patient AND partners)
- **GI pathogens:** Usually self-limited, antibiotics do not prevent reactive arthritis

**Prognosis:**
- Most resolve in 3-12 months
- 15-30% develop chronic or recurrent disease
- HLA-B27 positive predicts worse outcome

**Red flags requiring admission:**
- Severe polyarthritis
- Cardiac involvement (aortitis, heart block)
- Cannot ambulate
- Systemic illness`,citation:[18],treatment:{firstLine:{drug:"Indomethacin OR Naproxen",dose:"Indomethacin 50mg TID; Naproxen 500mg BID",route:"PO",frequency:"TID or BID",duration:"2-4 weeks or longer as needed",notes:"Treat Chlamydia if confirmed or suspected. Partner treatment."},monitoring:"Clinical improvement; screen for STIs"},next:"arth-dispo-overview"},{id:"arth-infectious-other",type:"info",module:5,title:"Other Infectious Arthritis",body:`**Non-septic infectious arthritis patterns:** [19,20]

**Gonococcal Arthritis (DGI):** [19]
- Young, sexually active patients
- Migratory polyarthralgia then localizes
- Tenosynovitis (wrists, fingers, ankles)
- Dermatitis (pustular/vesicular lesions)
- Treatment: Ceftriaxone 1g IV/IM + Doxycycline for Chlamydia

**Lyme Arthritis:** [20]
- Endemic areas (Northeast, Upper Midwest US)
- Large joint monoarthritis (knee >90%)
- May be weeks-months after tick bite/EM rash
- Diagnosis: Lyme serology (two-tier testing)
- Treatment: Doxycycline or Amoxicillin x 28 days

**Viral Arthritis:**
- Parvovirus B19: symmetric polyarthritis (RA-like), adults
- Hepatitis B/C: polyarthritis, may have urticaria
- HIV: can mimic RA, reactive, or psoriatic
- Treatment: Supportive; NSAIDs

**TB Arthritis:**
- Chronic monoarthritis (hip, knee, spine)
- Risk factors: endemic area, immunocompromise
- May have pulmonary TB
- Requires biopsy for diagnosis`,citation:[19,20],next:"arth-dispo-overview"},{id:"arth-dispo-overview",type:"question",module:6,title:"Disposition Overview",body:`**Determine appropriate disposition based on diagnosis and clinical status:** [1]

**Admission criteria:**
- Septic arthritis (all cases)
- Severe flare requiring IV therapy
- Systemic disease with organ threat (lupus nephritis, vasculitis)
- Cannot ambulate/function independently
- Unreliable follow-up for high-risk condition

**Discharge criteria:**
- Crystal arthropathy with adequate pain control
- Inflammatory arthritis flare responding to oral therapy
- Reliable outpatient follow-up
- Able to ambulate and perform ADLs

What is the clinical scenario?`,citation:[1],options:[{label:"Discharge with rheumatology referral",description:"Stable, new rheumatic disease suspected",next:"arth-dispo-discharge-rheum"},{label:"Discharge with PCP follow-up",description:"Crystal arthropathy, controlled symptoms",next:"arth-dispo-discharge-pcp"},{label:"Admission required",description:"Septic arthritis, severe flare, organ involvement",next:"arth-dispo-admit"}]},{id:"arth-dispo-discharge-rheum",type:"result",module:6,title:"Discharge: Rheumatology Referral",body:`**Discharge with urgent rheumatology referral when:** [1,15]

**Indications:**
- New suspected inflammatory arthritis (RA, PsA, spondyloarthropathy)
- SLE without acute organ threat
- Reactive arthritis
- Chronic crystal arthropathy needing disease management

**Discharge instructions:**
- Symptom management (NSAIDs, short steroid course if indicated)
- Activity modification
- Return precautions (fever, severe pain, new joint involvement)

**Labs to facilitate rheumatology evaluation:**
- RF, anti-CCP (if RA suspected)
- ANA (if SLE suspected)
- HLA-B27 (if spondyloarthropathy suspected)
- CBC, CMP, ESR, CRP

**Timeframe:**
- Urgent referral (1-2 weeks) for active inflammatory disease
- Routine referral (2-4 weeks) for stable symptoms

**Red flags to return:**
- Fever
- Significantly worsening pain
- New joint involvement
- Inability to bear weight`,recommendation:"Discharge with rheumatology referral within 1-2 weeks. Provide symptom management and clear return precautions.",confidence:"recommended",citation:[1,15]},{id:"arth-dispo-discharge-pcp",type:"result",module:6,title:"Discharge: PCP Follow-Up",body:`**Discharge with PCP follow-up for:** [12,13]

**Indications:**
- Acute gout flare with good response to treatment
- Acute CPPD with good response to treatment
- OA flare
- Resolved mechanical/traumatic arthritis

**Gout follow-up plan:**
- Complete treatment course (5-7 days)
- Discuss dietary modifications
- PCP to consider urate-lowering therapy if:
  - >2 flares/year
  - Tophaceous gout
  - CKD or uric acid nephrolithiasis
- Recheck uric acid 2-4 weeks after flare resolution

**CPPD follow-up:**
- Screen for metabolic causes (calcium, PTH, ferritin, magnesium)
- Prophylactic colchicine if recurrent

**Return precautions:**
- Fever
- Significant worsening despite treatment
- New joints involved
- Inability to bear weight

[See Gout Consult](medkitt://tree/gout) for outpatient management.`,recommendation:"Discharge with PCP follow-up in 1-2 weeks. Complete treatment course. Educate on dietary modifications and return precautions.",confidence:"recommended",citation:[12,13]},{id:"arth-dispo-admit",type:"result",module:6,title:"Admission Required",body:`**Admission criteria for acute arthritis:** [1,3]

**Definite admission:**
- Septic arthritis (confirmed or high suspicion)
- Prosthetic joint infection
- Severe inflammatory flare requiring IV steroids
- Lupus with organ involvement (nephritis, CNS)
- Vasculitis
- Cannot ambulate or care for self

**Consider admission:**
- Polyarticular septic arthritis
- Uncertain diagnosis requiring serial exams
- Social factors preventing safe outpatient management
- Failed outpatient treatment

**Consults:**
- Orthopedic surgery (all septic arthritis)
- Rheumatology (inflammatory/autoimmune)
- Infectious disease (complex infections, PJI)

**Level of care:**
- ICU: sepsis/septic shock, severe systemic disease
- Floor: stable septic arthritis, inflammatory flares

**Monitoring:**
- Daily joint examination
- Serial inflammatory markers (CRP most useful)
- Repeat imaging if clinical deterioration`,recommendation:"Admit for IV antibiotics and/or IV steroids with appropriate specialty consultation.",confidence:"definitive",citation:[1,3]},{id:"arth-tap-technique",type:"info",module:6,title:"Arthrocentesis: Quick Reference",body:`**Arthrocentesis technique summary:** [6]

**Knee (lateral approach):**
- Patient supine, knee extended or slightly flexed
- 1cm proximal and 1cm lateral to superior-lateral patella
- Direct needle horizontally toward intercondylar notch
- 18-20G needle, 10-20mL syringe

**Ankle:**
- Anteromedial approach: medial to tibialis anterior tendon
- Patient supine, foot plantar flexed

**Wrist:**
- Dorsal approach: between 3rd and 4th extensor compartments
- "Lister tubercle" palpable on distal radius

**MTP (1st):**
- Dorsomedial approach
- Avoid extensor tendon

**Ultrasound guidance:**
- Improves success rate 20-30%
- Especially useful for hip, shoulder, small joints
- Reduces complications

**Fluid volumes:**
- Cell count: 1-2mL
- Gram stain/culture: 1-2mL
- Crystals: 1-2mL (in syringe without anticoagulant)
- Minimum: 2-3mL total for basic analysis`,citation:[6],next:"arth-start"},{id:"arth-imaging-guide",type:"info",module:6,title:"Imaging in Arthritis",body:`**Imaging modalities and their utility:** [1,6]

**Plain radiographs:**
- First-line for all acute arthritis
- Limited in early disease
- Useful for: fracture, chondrocalcinosis (CPPD), erosions, OA changes

**Ultrasound:**
- Confirms effusion
- Guides aspiration
- Detects synovitis, erosions, crystal deposits
- Real-time, no radiation

**MRI:**
- Most sensitive for early changes
- Detects: synovitis, bone marrow edema, erosions, soft tissue
- Not needed emergently in most cases
- Useful for: suspected osteomyelitis, diagnostic uncertainty

**CT:**
- Complex anatomy (SI joints, sternoclavicular)
- Procedural planning
- Crystal deposition (dual-energy CT for gout)

**When to image:**
- All monoarticular arthritis: plain film at minimum
- Polyarticular: film of most symptomatic joint
- Septic suspected: imaging should NOT delay aspiration
- US guidance for difficult aspirations`,citation:[1,6],next:"arth-start"},{id:"arth-summary-table",type:"info",module:6,title:"Arthritis Differential Summary",body:`**Quick reference differential by pattern:** [1,2]

**Acute Monoarthritis:**
| Diagnosis | Key Features |
|-----------|-------------|
| Septic | Fever, hot joint, risk factors |
| Gout | Podagra, rapid onset, prior attacks |
| CPPD | Elderly, knee/wrist, chondrocalcinosis |
| Trauma | History, hemarthrosis |

**Oligoarthritis (2-4 joints):**
| Diagnosis | Key Features |
|-----------|-------------|
| Reactive | Post-infectious, HLA-B27 |
| Gonococcal | Young, migratory, skin lesions |
| Psoriatic | Skin/nail changes, dactylitis |

**Polyarthritis (5+ joints):**
| Diagnosis | Key Features |
|-----------|-------------|
| RA | Symmetric MCP/PIP/wrist, RF/CCP+ |
| SLE | Multisystem, ANA+, non-erosive |
| Viral | Acute onset, self-limited |

**Emergency priorities:**
1. Rule out septic (tap if any doubt)
2. Identify pattern
3. Assess inflammatory vs mechanical
4. Treat symptoms
5. Arrange appropriate follow-up`,citation:[1,2],next:"arth-start"}],c=a.length,d=["Initial Assessment","Inflammatory vs Mechanical","Septic Arthritis","Crystal Arthropathies","Systemic Rheumatic","Disposition"],e=[{num:1,text:"Ma L, Cranney A, Holroyd-Leduc JM. Acute monoarthritis: what is the cause of my patient's painful swollen joint? CMAJ. 2009;180(1):59-65."},{num:2,text:"Cush JJ. Approach to articular and musculoskeletal disorders. In: Jameson JL, et al, eds. Harrison's Principles of Internal Medicine. 21st ed. McGraw Hill; 2022."},{num:3,text:"Shirtliff ME, Mader JT. Acute septic arthritis. Clin Microbiol Rev. 2002;15(4):527-544."},{num:4,text:"Flowers SA, Scoville C, Engstrom JE, et al. Synovial cell count poorly predicts septic arthritis in the presence of crystalline arthropathy. Am J Emerg Med. 2020;38(9):1835-1839."},{num:5,text:"Richette P, Bardin T. Gout. Lancet. 2010;375(9711):318-328."},{num:6,text:"Roberts WN, Hayes CW, Breitbach SA. Dry arthrocentesis: does it contraindicate joint injection? J Rheumatol. 2002;29(7):1565-1566."},{num:7,text:"Margaretten ME, Kohlwes J, Moore D, Bent S. Does this adult patient have septic arthritis? JAMA. 2007;297(13):1478-1488."},{num:8,text:"Mathews CJ, Weston VC, Jones A, et al. Bacterial septic arthritis in adults. Lancet. 2010;375(9717):846-855."},{num:9,text:"Carpenter CR, Schuur JD, Everett WW, Pines JM. Evidence-based diagnostics: adult septic arthritis. Acad Emerg Med. 2011;18(8):781-796."},{num:10,text:"Flores-Robles BJ, Jimenez-Palop M, Munoz-Torrero JJ, et al. Medical versus surgical approach to initial treatment in septic arthritis. J Clin Rheumatol. 2019;25(1):1-7."},{num:11,text:"Parvizi J, Tan TL, Goswami K, et al. The 2018 definition of periprosthetic hip and knee infection: an evidence-based and validated criteria. J Arthroplasty. 2018;33(5):1309-1314."},{num:12,text:"FitzGerald JD, Dalbeth N, Mikuls T, et al. 2020 American College of Rheumatology Guideline for the Management of Gout. Arthritis Care Res. 2020;72(6):744-760."},{num:13,text:"Rosenthal AK, Ryan LM. Calcium pyrophosphate deposition disease. N Engl J Med. 2016;374(26):2575-2584."},{num:14,text:"Khanna D, Khanna PP, Fitzgerald JD, et al. 2012 American College of Rheumatology guidelines for management of gout. Part 2: therapy and antiinflammatory prophylaxis of acute gouty arthritis. Arthritis Care Res. 2012;64(10):1447-1461."},{num:15,text:"Fraenkel L, Bathon JM, England BR, et al. 2021 American College of Rheumatology Guideline for the Treatment of Rheumatoid Arthritis. Arthritis Rheumatol. 2021;73(7):1108-1123."},{num:16,text:"Fanouriakis A, Kostopoulou M, Alunno A, et al. 2019 update of the EULAR recommendations for the management of systemic lupus erythematosus. Ann Rheum Dis. 2019;78(6):736-745."},{num:17,text:"Coates LC, Kavanaugh A, Mease PJ, et al. Group for Research and Assessment of Psoriasis and Psoriatic Arthritis 2015 Treatment Recommendations. Arthritis Rheumatol. 2016;68(5):1060-1071."},{num:18,text:"Hannu T. Reactive arthritis. Best Pract Res Clin Rheumatol. 2011;25(3):347-357."},{num:19,text:"Rice PA. Gonococcal arthritis (disseminated gonococcal infection). Infect Dis Clin North Am. 2005;19(4):853-861."},{num:20,text:"Steere AC, Strle F, Wormser GP, et al. Lyme borreliosis. Nat Rev Dis Primers. 2016;2:16090."}];export{c as APPROACH_TO_ARTHRITIS_NODE_COUNT,a as APPROACH_TO_ARTHRITIS_NODES,d as APPROACH_TO_ARTHRITIS_MODULE_LABELS,b as APPROACH_TO_ARTHRITIS_CRITICAL_ACTIONS,e as APPROACH_TO_ARTHRITIS_CITATIONS};
