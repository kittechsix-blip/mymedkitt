import"./shared-eyvtjz05.js";var a=[{id:"hi-start",type:"question",module:1,title:"Hand Infection — ED Evaluation",body:`[Steps Summary](#/info/hi-steps)

**Initial Assessment:**
1. Location and extent of infection
2. Mechanism (puncture, laceration, bite?)
3. Time since onset
4. Prior treatment attempts
5. Immunocompromise (diabetes, HIV, chemotherapy)

**Critical Questions:**
• Is there purulence or fluctuance?
• Is flexor sheath involved (Kanavel signs)?
• Is this a human bite (fight bite)?
• Are there signs of deep space infection?

**What is the primary presentation?** [1]`,options:[{label:"Fingertip infection (felon)",description:"Painful, swollen, tense distal pulp",next:"hi-felon"},{label:"Periungual infection (paronychia)",description:"Swelling at nail fold",next:"hi-paronychia"},{label:"Finger swelling + Kanavel signs",description:"Flexor tenosynovitis suspected",next:"hi-fts",urgency:"critical"},{label:"Dorsal hand/MCP bite wound",description:"Fight bite / clenched fist injury",next:"hi-fight-bite",urgency:"urgent"},{label:"Vesicles on finger",description:"Possible herpetic whitlow",next:"hi-whitlow"},{label:"Deep palm/web swelling",description:"Deep space infection",next:"hi-deep-space",urgency:"critical"}],citation:[1],calculatorLinks:[{id:"weight-dose",label:"Weight Calculator"}]},{id:"hi-felon",type:"question",module:2,title:"Felon — Pulp Space Abscess",body:`**Anatomy:**
Closed compartment with 15-20 fibrous septa. Minimal expansion room → elevated pressure → severe pain.

**Classic Presentation:**
• Tense, swollen distal pulp
• Throbbing pain out of proportion
• Often follows minor trauma/puncture
• Staph aureus most common

**Complications if untreated:**
• Osteomyelitis of distal phalanx
• Septic DIP arthritis
• Necrosis of pulp

**Is there fluctuance or abscess formation?** [2]`,options:[{label:"Yes — abscess present",description:"Fluctuant, purulent collection",next:"hi-felon-drainage"},{label:"No — early cellulitis only",description:"Erythema, mild swelling, no abscess",next:"hi-felon-conservative"}],citation:[2]},{id:"hi-felon-drainage",type:"info",module:2,title:"Felon — I&D Technique",body:`**Anesthesia:**
• Digital block (bupivacaine 0.5% without epi preferred)
• Digital tourniquet (Penrose drain at base)

**Incision Options:**

**1. Volar Longitudinal (preferred for superficial):**
• Midline incision over point of maximal fluctuance
• Blunt dissection to break septa
• Does not cross DIP flexion crease

**2. Lateral (preferred for deep):**
• Single incision 0.5 cm distal to DIP crease
• Parallel to nail plate (not fishmouth)
• Extend from lateral nail fold to tip
• Break all septa with hemostat

**Key Points:**
• MUST break all fibrous septa for complete drainage
• Pack wound loosely with iodoform gauze
• Remove packing in 24-48h
• Wound heals by secondary intention

**Post-procedure:**
• Oral antibiotics x 7-10 days
• Warm soaks TID starting day 2
• Hand surgery follow-up 48-72h [2]`,citation:[2],next:"hi-antibiotics"},{id:"hi-felon-conservative",type:"result",module:2,title:"Early Felon — Conservative Management",body:`**Early Cellulitis Without Abscess:**

**Management:**
• Warm soaks 3-4x daily for 20 minutes
• Elevation
• Oral antibiotics x 7-10 days
• Close follow-up in 24-48h

**Antibiotic Options:**
• **First-line:** Cephalexin 500mg QID or Dicloxacillin 500mg QID
• **MRSA risk:** TMP-SMX DS 1-2 tabs BID or Doxycycline 100mg BID
• **Severe:** Clindamycin 300-450mg TID

**Return Precautions:**
• Worsening pain despite treatment
• Development of fluctuance
• Fever or red streaking

**If no improvement in 24-48h:**
Re-examine for abscess formation → may need I&D [2]`,recommendation:"Early felon without abscess. Oral antibiotics, warm soaks, elevation. Recheck in 24-48h. Return if worsening.",citation:[2]},{id:"hi-paronychia",type:"question",module:3,title:"Paronychia — Periungual Infection",body:`**Anatomy:**
Infection of lateral or proximal nail fold.

**Acute vs Chronic:**
• **Acute:** <6 weeks, bacterial (Staph 50%, polymicrobial)
• **Chronic:** >6 weeks, inflammatory ± Candida

**Assessment:**
• Location: lateral fold vs eponychium vs subungual
• Fluctuance present?
• Extent of involvement

**Is there a drainable abscess?** [3]`,options:[{label:"Yes — visible pus or fluctuance",description:"Abscess present, needs drainage",next:"hi-paronychia-drainage"},{label:"No — cellulitis only",description:"Red, swollen, non-fluctuant",next:"hi-paronychia-conservative"},{label:"Chronic (>6 weeks)",description:"Recurrent, episodic swelling",next:"hi-paronychia-chronic"}],citation:[3]},{id:"hi-paronychia-drainage",type:"info",module:3,title:"Paronychia — Drainage Technique",body:`**Anesthesia:**
• Digital block often not needed for simple drainage
• Consider if extensive or anxious patient

**Technique Options:**

**1. Needle Elevation (superficial):**
• 21-23g needle inserted parallel to nail
• Lift lateral fold, allow pus to drain
• Minimal tissue trauma

**2. Incision (more extensive):**
• 11-blade incision at point of fluctuance
• Parallel to nail fold
• Lift eponychial fold off nail if needed

**3. Partial Nail Removal (subungual extension):**
• If pus tracks under nail
• Remove lateral 1/4 of nail
• Do NOT remove entire nail unless necessary

**Post-drainage:**
• Loose mesh gauze dressing
• Remove in 24-48h
• Warm soaks TID thereafter
• Antibiotics usually NOT needed after drainage unless extensive cellulitis [3]`,citation:[3],next:"hi-disposition-outpatient"},{id:"hi-paronychia-conservative",type:"result",module:3,title:"Paronychia — Conservative Management",body:`**Early Paronychia Without Abscess:**

**Management:**
• Warm water soaks 3-4x daily for 15-20 min
• Elevation
• Keep clean and dry between soaks

**Antibiotics:**
• Often NOT needed for early, localized paronychia
• Consider if extensive cellulitis:
  - Cephalexin 500mg QID or
  - TMP-SMX DS BID (if MRSA concern)

**Follow-up:**
• Re-examine in 48-72h
• If abscess develops → drainage

**Prevention:**
• Avoid nail biting, cuticle manipulation
• Keep hands dry
• Treat underlying conditions (diabetes) [3]`,recommendation:"Early paronychia without abscess. Warm soaks QID, keep dry. No antibiotics unless extensive cellulitis. Recheck 48-72h.",citation:[3]},{id:"hi-paronychia-chronic",type:"result",module:3,title:"Chronic Paronychia",body:`**Chronic Paronychia (>6 weeks):**

Typically inflammatory, not primarily infectious.

**Etiology:**
• Repeated wet exposure (dishwashers, bartenders)
• Candida colonization (secondary)
• Contact dermatitis
• Eczema/psoriasis

**Management:**
1. **Avoid wet work** — use cotton-lined gloves
2. **Topical steroid** — triamcinolone 0.1% BID x 3 weeks
3. **Keep dry** — critical for resolution
4. **Topical antifungal** — if Candida suspected (nystatin, clotrimazole)

**Not recommended:**
• Oral antibiotics (not bacterial)
• Repeated drainage (worsens inflammation)

**Referral:**
• Dermatology if refractory to conservative measures
• Hand surgery only if >6 months failed medical therapy [3]`,recommendation:"Chronic paronychia. Avoid wet work, topical steroid, keep dry. Dermatology referral if refractory.",citation:[3]},{id:"hi-fts",type:"info",module:4,title:"Flexor Tenosynovitis — Surgical Emergency",body:`**KANAVEL'S 4 CARDINAL SIGNS:**

| Sign | Description |
|------|-------------|
| 1. **Fusiform swelling** | Diffuse "sausage" swelling of entire digit |
| 2. **Finger held in flexion** | Resting posture is semi-flexed |
| 3. **Tenderness along flexor sheath** | Pain with palpation over A1-A5 pulleys |
| 4. **Pain with passive extension** | EARLIEST sign — exquisite pain on stretch |

**Sensitivity:** 91-97% when all 4 present
**BUT:** Only 54% of patients have all 4 signs

**Clinical Pearl:** Pain with passive extension is the EARLIEST and most sensitive sign. High suspicion + ANY 2 Kanavel signs = urgent hand surgery consult.

**Pathogen:**
• Staph aureus most common
• Polymicrobial if penetrating trauma
• Neisseria if sexually active + no clear mechanism

**Why Emergency:**
• Tendon ischemia occurs rapidly
• Permanent loss of function if delayed [4][5]`,citation:[4,5],safetyLevel:"critical",next:"hi-fts-management"},{id:"hi-fts-management",type:"result",module:4,title:"Flexor Tenosynovitis — Management",body:`**Immediate Actions:**

1. **IV Antibiotics** — Start immediately
   • Vancomycin 15-20mg/kg + Ceftriaxone 2g or
   • Ampicillin-sulbactam 3g q6h
   • Add gentamicin if GNR concern

2. **Hand Surgery Consult** — URGENT, same day
   • Most require operative drainage within 24h
   • Catheter irrigation or open drainage

3. **Splint** — Intrinsic plus position
   • Wrist 30° extension
   • MCP 70-90° flexion
   • IP extended

4. **Elevation** — Above heart level

5. **NPO** — Anticipate OR

**Admission:** ALL flexor tenosynovitis requires admission.

**Prognosis:**
• Early treatment (<24h): good outcomes
• Delayed treatment: stiffness, adhesions, amputation [4][5]`,recommendation:"Flexor tenosynovitis — surgical emergency. IV antibiotics now, NPO, hand surgery urgent consult, admit. Most need OR within 24h.",citation:[4,5],safetyLevel:"critical"},{id:"hi-fight-bite",type:"info",module:5,title:"Fight Bite — Clenched Fist Injury",body:`**Why High Risk:**

1. **Mechanism:** Tooth penetrates MCP joint when fist strikes mouth
2. **Inoculation:** Oral flora (Eikenella, anaerobes) + skin flora
3. **Retraction:** Skin moves when fist unclenches, covering deep contamination
4. **Airless space:** Ideal for anaerobic growth
5. **Up to 75%** have bone/joint/tendon involvement

**Classic Presentation:**
• Laceration over MCP (knuckle)
• Patient often denies punch mechanism
• May present 24-48h later with infection

**Key Exam:**
• Examine through FULL range of motion
• Wound may track deeper in extension
• Assess for joint capsule violation
• Crepitus = gas-forming organism

**All fight bites require:**
• Wound exploration
• X-ray (foreign body, fracture, air)
• Broad-spectrum antibiotics [6]`,citation:[6],safetyLevel:"warning",next:"hi-fight-bite-management"},{id:"hi-fight-bite-management",type:"question",module:5,title:"Fight Bite — Management",body:`**Wound Management:**
• **Explore wound** through full range of motion
• **Irrigate** copiously with saline
• **Debride** nonviable tissue
• **NEVER primary close** — heal by secondary intention
• **Loose packing** if deep

**Antibiotics:**
• **First choice:** Amoxicillin-clavulanate 875/125mg BID
• **PCN allergy:** Moxifloxacin 400mg daily + metronidazole 500mg TID
• **MRSA risk:** Add TMP-SMX or doxycycline
• **Duration:** 7-10 days

**X-ray Findings:**
• Fracture (Bennett, boxer's)
• Foreign body (tooth fragment)
• Subcutaneous air

**Is there joint/tendon/bone involvement or signs of established infection?** [6]`,options:[{label:"Yes — deep involvement or infection",description:"Purulence, exposed tendon, joint violation",next:"hi-fight-bite-admit",urgency:"critical"},{label:"No — superficial, early presentation",description:"Clean wound, <24h, no systemic signs",next:"hi-fight-bite-discharge"}],citation:[6]},{id:"hi-fight-bite-admit",type:"result",module:5,title:"Fight Bite — Admit",body:`**Admission Criteria:**
• Joint capsule violation
• Tendon involvement
• Fracture with contamination
• Purulence or established infection
• Failed outpatient treatment
• Unreliable patient
• Immunocompromised

**Inpatient Management:**
• IV antibiotics: Ampicillin-sulbactam 3g q6h or Cefoxitin 2g q6h
• Add vancomycin if MRSA concern
• Hand surgery consult — likely operative washout
• Splint in position of function
• Elevation
• Tetanus update

**Operative Indications:**
• Joint violation confirmed
• Deep tissue necrosis
• Foreign body retained
• Abscess formation
• Septic arthritis/osteomyelitis [6]`,recommendation:"Fight bite with deep involvement. IV antibiotics (amp-sulbactam), hand surgery consult, admit. Likely operative washout.",citation:[6],safetyLevel:"critical"},{id:"hi-fight-bite-discharge",type:"result",module:5,title:"Fight Bite — Discharge",body:`**Outpatient Criteria (ALL must be met):**
• ✅ Early presentation (<24h)
• ✅ No purulence
• ✅ No joint/tendon/bone involvement
• ✅ No systemic signs
• ✅ Reliable follow-up
• ✅ Immunocompetent

**Discharge Instructions:**

**Antibiotics:**
• Amoxicillin-clavulanate 875/125mg PO BID x 7-10 days
• PCN allergy: Moxifloxacin + metronidazole

**Wound Care:**
• Leave wound OPEN (no closure)
• Daily dressing changes
• Warm soaks TID starting day 2
• Keep elevated

**Follow-up:**
• Hand surgery or ED recheck in 24-48h
• Return IMMEDIATELY if: fever, increased swelling, red streaking, increased pain

**Tetanus:** Update if needed [6]`,recommendation:"Superficial fight bite. Leave open, amoxicillin-clavulanate x 10 days. Mandatory 24-48h follow-up. Written return precautions.",citation:[6]},{id:"hi-whitlow",type:"result",module:6,title:"Herpetic Whitlow",body:`**Herpetic Whitlow (HSV-1 or HSV-2):**

**Differentiation from Felon:**
• Vesicles (initially clear, may become turbid)
• Pulp NOT tense (unlike felon)
• Pain out of proportion
• Often healthcare workers or autoinoculation

**Diagnosis:**
• Clinical appearance
• Tzanck smear: multinucleated giant cells
• Viral culture or PCR if uncertain

**Treatment:**
• **Antivirals** (if <48h): Valacyclovir 1g TID x 7 days or Acyclovir 400mg 5x/day
• Self-limited: resolves in 2-4 weeks
• Keep covered to prevent spread

**CRITICAL: DO NOT INCISE**
• Incision risks secondary bacterial infection
• Incision risks viral dissemination
• Antibiotics only if secondary bacterial superinfection

**Recurrence:** 30-50% — consider suppressive therapy [7]`,recommendation:"Herpetic whitlow. DO NOT incise. Antivirals if <48h. Self-limited 2-4 weeks. Keep covered to prevent spread.",citation:[7]},{id:"hi-deep-space",type:"info",module:6,title:"Deep Space Infections — Surgical Emergency",body:`**Deep Space Anatomy:**

| Space | Location | Presentation |
|-------|----------|-------------|
| **Thenar** | Thumb web | Loss of 1st web contour, thumb abducted |
| **Midpalmar** | Central palm | Dorsal > palmar swelling, pain with finger extension |
| **Web space** | Between fingers | "Collar button" — dual incision needed |

**Clinical Features:**
• Severe pain, swelling
• Loss of normal hand contours
• Finger held in flexion
• Pain with passive motion
• May have dorsal hand swelling (edema tracks dorsally)

**CRITICAL: IV antibiotics ALONE will NOT control abscess.**

**Management:**
• IV antibiotics: Vancomycin + piperacillin-tazobactam
• Hand surgery consult — URGENT
• NPO for OR
• Elevation, splint
• Admit [8]`,citation:[8],safetyLevel:"critical",next:"hi-disposition-admit"},{id:"hi-antibiotics",type:"info",module:6,title:"Antibiotic Selection",body:`**Outpatient (Oral):**

| Indication | First Choice | MRSA Alternative |
|------------|--------------|------------------|
| Cellulitis | Cephalexin 500mg QID | TMP-SMX DS BID |
| Felon/paronychia | Dicloxacillin 500mg QID | Doxycycline 100mg BID |
| Fight bite | Amox-clav 875mg BID | Moxifloxacin + metronidazole |
| Duration | 7-10 days | 7-10 days |

**Inpatient (IV):**

| Indication | First Choice | MRSA Alternative |
|------------|--------------|------------------|
| Flexor tenosynovitis | Cefazolin 2g q8h | Vancomycin 15-20mg/kg q12h |
| Deep space | Pip-tazo 4.5g q6h | Vancomycin + pip-tazo |
| Fight bite | Amp-sulbactam 3g q6h | Vancomycin + ceftriaxone |
| Severe cellulitis | Cefazolin 2g q8h | Vancomycin + ceftriaxone |

**MRSA Risk Factors:**
• Prior MRSA infection
• Recent hospitalization
• IV drug use
• Close contact with MRSA
• Failure of first-line antibiotics [1][9]`,citation:[1,9],next:"hi-disposition-outpatient"},{id:"hi-disposition-outpatient",type:"result",module:6,title:"Discharge — Outpatient Management",body:`**Discharge Criteria:**
• ✅ No deep space involvement
• ✅ No flexor tenosynovitis
• ✅ No systemic toxicity
• ✅ Reliable follow-up available
• ✅ Able to comply with elevation/wound care

**Discharge Instructions:**

**Medications:**
• Complete full antibiotic course
• NSAIDs for pain (avoid if diabetic/renal disease)

**Wound Care:**
• Warm soaks 3-4x daily for 15-20 min
• Keep elevated as much as possible
• Daily dressing changes if packed

**Follow-up:**
• Primary care or hand surgery: 24-48h for post-drainage
• 5-7 days for cellulitis without drainage

**Return to ED if:**
• Worsening pain or swelling
• Fever >101°F
• Red streaking up arm
• New drainage or pus
• Finger becomes numb or white`,recommendation:"Discharge with oral antibiotics, warm soaks, elevation. Follow-up 24-48h. Written return precautions.",citation:[1]},{id:"hi-disposition-admit",type:"result",module:6,title:"Admit — Inpatient Management",body:`**Admission Criteria:**
• Flexor tenosynovitis (ALL cases)
• Deep space infection (ALL cases)
• Fight bite with deep involvement
• Severe cellulitis with systemic signs
• Failed outpatient therapy
• Immunocompromised with hand infection
• Unable to comply with outpatient management

**Admission Orders:**
• IV antibiotics (see antibiotic selection)
• Hand surgery consult
• Splint in position of function
• Elevation above heart level
• NPO if OR anticipated
• Pain management
• Tetanus update

**Position of Function Splint:**
• Wrist: 20-30° extension
• MCP: 70-90° flexion
• IP joints: slight flexion or extended

**Labs:** CBC, BMP, ESR/CRP if osteomyelitis concern [1]`,recommendation:"Admit for IV antibiotics and hand surgery consult. Splint in position of function, elevation, NPO if OR anticipated.",citation:[1]}],b=["Initial Assessment","Felon","Paronychia","Flexor Tenosynovitis","Fight Bite","Deep Space & Disposition"],c=[{num:1,text:"Stevenson A, Tyrell P, Kammani M, et al. The evaluation and management of hand infections in the emergency department. emDocs. 2024."},{num:2,text:"Rigopoulos D, Larios G, Gregoriou S, et al. Acute and chronic paronychia. Am Fam Physician. 2008;77(3):339-346."},{num:3,text:"Rockwell PG. Acute and chronic paronychia. Am Fam Physician. 2001;63(6):1113-1116."},{num:4,text:"Pang HN, Teoh LC, Yam AK, et al. Factors affecting the prognosis of pyogenic flexor tenosynovitis. J Bone Joint Surg Am. 2007;89(8):1742-1748."},{num:5,text:"Gutowski KA, Stav A, Baddley JW, et al. Pyogenic flexor tenosynovitis. StatPearls. 2024."},{num:6,text:"Talan DA, Citron DM, Abrahamian FM, et al. Bacteriologic analysis of infected dog and cat bites. N Engl J Med. 1999;340(2):85-92."},{num:7,text:"Rubright JH, Shafritz AB. The herpetic whitlow. J Hand Surg Am. 2011;36(2):340-342."},{num:8,text:"Houshian S, Seyedipour S, Wedderkopp N. Epidemiology of bacterial hand infections. Int J Infect Dis. 2006;10(4):315-319."},{num:9,text:"Liu C, Bayer A, Cosgrove SE, et al. Clinical practice guidelines by the IDSA for the treatment of MRSA infections. Clin Infect Dis. 2011;52(3):e18-55."}],d=a.length;export{d as HAND_INFECTIONS_NODE_COUNT,a as HAND_INFECTIONS_NODES,b as HAND_INFECTIONS_MODULE_LABELS,c as HAND_INFECTIONS_CITATIONS};
