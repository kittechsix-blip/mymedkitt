import"./shared-ak41wf4b.js";var a=[{text:"Protect the eye with a rigid eye shield immediately",nodeId:"globe-start"},{text:"DO NOT manipulate the eye, remove foreign bodies, or check IOP",nodeId:"globe-start"},{text:"Give IV antibiotics (vancomycin 15 mg/kg + ceftazidime 50 mg/kg, max 2 g)",nodeId:"globe-antibiotics"},{text:"Update tetanus prophylaxis",nodeId:"globe-tetanus"},{text:"Give anti-emetics to prevent Valsalva-induced IOP spikes",nodeId:"globe-protect"},{text:"Obtain CT orbits (1-1.5mm thin cuts, no contrast) to confirm diagnosis",nodeId:"globe-imaging"},{text:"Immediate ophthalmology consult for surgical repair",nodeId:"globe-consult"},{text:"Keep patient NPO for emergent surgery",nodeId:"globe-dispo"}],b=[{id:"globe-start",type:"info",module:1,title:"Open Globe Injury",body:`**Open Globe = Full-Thickness Injury to Cornea, Sclera, or Both**

This is an ophthalmic emergency requiring emergent surgical repair.

**Types of Open Globe:**

| Type | Definition |
|------|------------|
| **Penetrating** | Object enters eye, does NOT exit |
| **Perforating** | Entrance AND exit wound |
| **Rupture** | Blunt force causes wall to burst |
| **IOFB** | Intraocular foreign body present |

**Key Principle:**
Once suspected, PROTECT the eye and call ophthalmology. Do NOT manipulate the globe.

**Time-Critical:**
- Ideal surgical repair within 12-24 hours
- Delay increases endophthalmitis risk
- Delay increases sympathetic ophthalmia risk

[OTS Calculator](#/calculator/globe-ots) [1][2]`,images:[{src:"images/globe-rupture/globe-rupture-clinical.jpg",alt:"Clinical photograph of ruptured globe with prolapsed uveal tissue",caption:"Open globe injury: prolapsed uveal tissue (dark pigmented material) through a full-thickness laceration — a hallmark sign. Requires emergent ophthalmology and metallic shield placement. CC BY 4.0 Wikimedia Commons."}],citation:[1,2],calculatorLinks:[{id:"globe-ots",label:"OTS Calculator"}],next:"globe-mechanism",summary:"Once suspected: PROTECT eye with rigid shield, do NOT manipulate, call ophthalmology immediately",safetyLevel:"critical"},{id:"globe-mechanism",type:"question",module:1,title:"Mechanism of Injury",body:`**What is the mechanism?**

High-risk mechanisms warrant high suspicion even if exam is equivocal.`,citation:[1,2],options:[{label:"Penetrating Object",description:"Nail, knife, glass, projectile, wire",next:"globe-exam",urgency:"critical"},{label:"Metal-on-Metal",description:"Hammering, grinding, chiseling — IOFB risk",next:"globe-exam",urgency:"critical"},{label:"Blunt Force",description:"Fist, ball, airbag, fall, MVA",next:"globe-exam"},{label:"High-Velocity Projectile",description:"BB, paintball, gunshot, shrapnel",next:"globe-exam",urgency:"critical"},{label:"Unknown/Other",description:"Unclear history, pediatric",next:"globe-exam"}],summary:"High-risk mechanisms: metal-on-metal, high-velocity projectile, penetrating objects warrant high suspicion"},{id:"globe-exam",type:"info",module:2,title:"Clinical Examination",body:`**Exam ONLY if Globe Not Obviously Ruptured**

If you see obvious rupture (extruding contents, peaked pupil), STOP examining and shield immediately.

**Key Findings:**

| Finding | Significance |
|---------|-------------|
| **Teardrop pupil** | Iris drawn toward wound; PATHOGNOMONIC |
| **Irregular pupil** | Iris prolapse |
| **Shallow anterior chamber** | Aqueous leak (anterior rupture) |
| **Deep anterior chamber** | Vitreous loss (posterior rupture) |
| **Hyphema** | Blood in anterior chamber |
| **Subconjunctival hemorrhage** | May MASK underlying scleral rupture |
| **Uveal prolapse** | Dark tissue at wound |
| **RAPD** | Poor prognostic sign |

**Visual Acuity:**
Document VA as the "vital sign" of the eye. Critical for Ocular Trauma Score.

[Exam Findings Tool](#/calculator/globe-exam) [1][2][3]`,citation:[1,2,3],calculatorLinks:[{id:"globe-exam",label:"Exam Findings"}],next:"globe-teardrop",summary:"If obvious rupture (extruding contents, peaked pupil), STOP examining and shield immediately",safetyLevel:"critical"},{id:"globe-teardrop",type:"info",module:2,title:"Teardrop Pupil Explained",body:`**The Teardrop Pupil:**

The iris is drawn toward the corneal/scleral defect, causing:
- Pupil stretches toward the wound
- Pupil "points" at the injury site
- Creates characteristic teardrop shape

**Why This Happens:**
- Aqueous humor leaking out
- Pressure gradient pulls iris toward defect
- Iris may prolapse through the wound

**Clinical Pearl:**
In penetrating injury, the teardrop points toward the corneal laceration where contents are escaping.

**Rupture Hotspots:**
Sclera is thinnest at rectus muscle insertions (equatorial zone). This is where blunt ruptures commonly occur.

**If You See This:**
- STOP examining
- Shield immediately
- Call ophthalmology [1][2]`,citation:[1,2],next:"globe-seidel",summary:"Teardrop pupil is pathognomonic — iris drawn toward wound site, stop exam and shield",skippable:!0},{id:"globe-seidel",type:"info",module:2,title:"Seidel Test",body:`**Seidel Test — Detecting Aqueous Leak**

**Technique:**
1. Apply concentrated fluorescein strip to suspected wound
2. Examine under cobalt blue light (slit lamp or Wood's lamp)
3. Watch for streaming pattern

**Interpretation:**

| Result | Appearance |
|--------|------------|
| **Positive** | Dark orange dye turns bright green as aqueous dilutes it; streaming |
| **Negative** | Dye remains orange, no streaming |

**⚠️ IMPORTANT:**
- **CONTRAINDICATED** if globe obviously ruptured
- Negative Seidel does NOT rule out open globe
- Wound may be self-sealed
- Posterior ruptures won't show positive Seidel

**When to Do:**
- Subtle presentation
- No obvious rupture signs
- Small suspected corneal laceration [1][3]`,citation:[1,3],next:"globe-confirm-dx",summary:"Seidel test: fluorescein streaming = aqueous leak — contraindicated if obvious rupture",skippable:!0},{id:"globe-confirm-dx",type:"question",module:2,title:"Confirm Open Globe",body:`**Is open globe confirmed or highly suspected?**

**Definitive signs:**
- Visible uveal tissue/vitreous prolapse
- Teardrop/irregular pupil
- Positive Seidel test
- Obvious full-thickness wound

**High suspicion:**
- High-risk mechanism + any concerning finding
- Significant VA loss with trauma`,citation:[1,2],options:[{label:"Obvious Open Globe",description:"Definitive findings present",next:"globe-protect",urgency:"critical"},{label:"High Suspicion",description:"High-risk mechanism, suggestive findings",next:"globe-protect",urgency:"critical"},{label:"Low Suspicion",description:"Minor trauma, normal exam",next:"globe-closed-injury"}],summary:"If ANY doubt, treat as open globe until proven otherwise — CT orbits to confirm"},{id:"globe-closed-injury",type:"info",module:2,title:"Closed Globe Injury",body:`**If Low Suspicion for Open Globe:**

Consider other traumatic ocular injuries:

| Condition | Key Features |
|-----------|-------------|
| Corneal abrasion | Fluorescein uptake, pain, FB sensation |
| Hyphema | Blood in AC, may need IOP monitoring |
| Traumatic iritis | Ciliary flush, photophobia, cells/flare |
| Vitreous hemorrhage | No fundus view, floaters |
| Retinal detachment | Curtain vision loss, flashes, floaters |
| Orbital fracture | Diplopia, enophthalmos, infraorbital numbness |

**When Still Uncertain:**
- CT orbits to evaluate
- Ophthalmology consultation
- Close follow-up

**If ANY doubt, treat as open globe until proven otherwise.** [1][2]`,citation:[1,2],next:"globe-protect",summary:"Consider hyphema, corneal abrasion, retinal detachment, orbital fracture if low suspicion",skippable:!0},{id:"globe-protect",type:"info",module:3,title:"Immediate Protection",body:`**⚠️ PROTECT THE GLOBE ⚠️**

**1. Rigid Eye Shield:**
- Fox shield (commercial)
- Cut Styrofoam cup works!
- Tape to brow and cheek
- **NO PRESSURE on the globe**

**2. NO Pressure Patch:**
- Unlike corneal abrasion, no soft patch
- Any pressure risks extrusion

**3. Position:**
- Head of bed elevated 30°
- Minimize eye movement
- May patch BOTH eyes to limit consensual movement

**4. Antiemetics (CRITICAL):**
- Ondansetron 4-8 mg IV
- Vomiting/retching raises IOP dramatically
- Can extrude globe contents

**5. NPO:**
- Anticipate OR for repair
- Keep patient fasting [1][2]`,citation:[1,2],treatment:{firstLine:{drug:"Ondansetron",dose:"4-8 mg",route:"IV",frequency:"Once, repeat q6h PRN",duration:"Until surgery",notes:"Critical to prevent vomiting/Valsalva which raises IOP and risks globe extrusion"},alternative:{drug:"Metoclopramide",dose:"10 mg",route:"IV",frequency:"Once, repeat q6h PRN",duration:"Until surgery",notes:"Second-line antiemetic; avoid if extrapyramidal symptoms concern"},monitoring:"Monitor for nausea/vomiting; repeat dosing PRN to maintain IOP control"},next:"globe-donot",summary:"Rigid shield (Fox shield or cut cup), HOB 30 degrees, antiemetics to prevent IOP spikes",safetyLevel:"critical"},{id:"globe-donot",type:"info",module:3,title:"What NOT To Do",body:`**CONTRAINDICATED in Open Globe:**

| Action | Why |
|--------|-----|
| **Tonometry** | Pressure on globe |
| **Forced lid retraction** | Pressure on globe |
| **Eye patch** | Compression |
| **Ocular ultrasound** | Probe pressure |
| **MRI** | Metallic IOFB = catastrophe |
| **Remove FB** | Do in OR under control |
| **Fluorescein** (if obvious) | Delays care |

**Anesthesia Concerns:**

| Agent | Issue |
|-------|-------|
| [Succinylcholine](#/drug/succinylcholine/rsi) | Raises IOP up to 10 mmHg |
| [Ketamine](#/drug/ketamine/rsi induction) | Extraocular muscle contraction, raises IOP |

**If RSI needed:** Use rocuronium instead of succinylcholine.

**Regional Anesthesia:**
- Retrobulbar/peribulbar blocks CONTRAINDICATED
- Injection pressure can expulse contents [1][4]`,citation:[1,4],next:"globe-antibiotics",summary:"NO tonometry, NO forced lid retraction, NO patch, NO ultrasound, NO MRI, NO succinylcholine",safetyLevel:"critical"},{id:"globe-antibiotics",type:"info",module:3,title:"Endophthalmitis Prophylaxis",body:`**IV Antibiotics — Critical for Infection Prevention**

Endophthalmitis after open globe injury: ~6.8% in one series (not specific to patients without prophylaxis)
With IV antibiotics + prompt surgery: <1%

**First-Line Regimen:**

| Drug | Dose | Coverage |
|------|------|----------|
| [Vancomycin](#/drug/vancomycin/mrsa coverage) | 15 mg/kg IV (max 1.5g) | MRSA, Gram+ |
| **+ Ceftazidime** | 50 mg/kg IV (max 2g) | Gram-neg, Pseudomonas |

**Alternative:**
- Vancomycin + Cefepime 2g IV

**PCN Allergy:**
- Clindamycin 600mg IV + Gentamicin 5mg/kg IV

**Oral Option (if IV not available):**
- Levofloxacin 500mg PO daily × 7-10 days
- Moxifloxacin 400mg PO daily (good vitreous penetration)

**High-Risk for Worse Organisms:**
- Rural/farm injury
- Organic material (wood, vegetation)
- IOFB present
- Delayed presentation [1][2][5]

Established infection: [Endophthalmitis](#/tree/endophthalmitis).`,citation:[1,2,5],treatment:{firstLine:{drug:"Vancomycin + Ceftazidime",dose:"Vancomycin 15 mg/kg IV (max 1.5g) + Ceftazidime 50 mg/kg IV (max 2g)",route:"IV",frequency:"Vancomycin q12h (adjust for renal function); Ceftazidime q8h",duration:"48-72 hours or until post-op per ophthalmology",notes:"Vancomycin covers MRSA/Gram+; Ceftazidime covers Gram-neg including Pseudomonas. Reduces endophthalmitis from 6.8% to <1%"},alternative:{drug:"Vancomycin + Cefepime",dose:"Vancomycin 15 mg/kg IV (max 1.5g) + Cefepime 2g IV",route:"IV",frequency:"Vancomycin q12h; Cefepime q8h",duration:"48-72 hours or until post-op per ophthalmology",notes:"Alternative if Ceftazidime unavailable; similar coverage"},pcnAllergy:{drug:"Clindamycin + Gentamicin",dose:"Clindamycin 600 mg IV + Gentamicin 5 mg/kg IV",route:"IV",frequency:"Clindamycin q8h; Gentamicin q24h (or per pharmacy dosing)",duration:"48-72 hours or until post-op per ophthalmology",notes:"For severe PCN/cephalosporin allergy. Monitor gentamicin levels and renal function"},monitoring:"Renal function (especially with vancomycin/gentamicin), vancomycin AUC-guided monitoring per pharmacy if continued (target AUC/MIC 400-600; trough-only 15-20 mg/L targets are no longer recommended), signs of endophthalmitis (worsening pain, vision, hypopyon)"},next:"globe-tetanus",summary:"Vancomycin + ceftazidime IV — reduces endophthalmitis from 6.8% to <1%",safetyLevel:"warning"},{id:"globe-tetanus",type:"info",module:3,title:"Tetanus & Pain",body:`**Tetanus Prophylaxis:**

| History | Clean Minor | Contaminated |
|---------|-------------|-------------|
| <3 doses or unknown | Td/Tdap | Td/Tdap + TIG |
| ≥3 doses, <5 years | None | None |
| ≥3 doses, ≥5 years | Td/Tdap | Td/Tdap |

Consider TIG for heavily contaminated wounds.

**Pain Control:**
- Adequate analgesia important
- Avoid agents requiring straining (Valsalva)
- IV opioids appropriate
- Anxiolysis helps reduce eye movement

**Summary of ED Management:**
1. ✓ Rigid shield
2. ✓ HOB 30°
3. ✓ Antiemetics
4. ✓ NPO
5. ✓ IV Vanc + Ceftazidime
6. ✓ Tetanus
7. ✓ Analgesia
8. → CT orbits
9. → Call ophthalmology [1][2]`,citation:[1,2],treatment:{firstLine:{drug:"Tdap (or Td)",dose:"0.5 mL",route:"IM",frequency:"Once",duration:"Single dose",notes:"Give if <3 doses, unknown history, or ≥5 years since last booster for contaminated wound"},alternative:{drug:"Tdap + Tetanus Immune Globulin (TIG)",dose:"Tdap 0.5 mL IM + TIG 250 units IM",route:"IM (separate sites)",frequency:"Once",duration:"Single dose",notes:"Add TIG for heavily contaminated wounds in patients with <3 doses or unknown tetanus history"},monitoring:"Document tetanus history; no specific monitoring needed for vaccine"},next:"globe-imaging",summary:"Update tetanus, adequate IV analgesia, complete all 9 ED management steps before ophth consult"},{id:"globe-imaging",type:"info",module:4,title:"Imaging",body:`**CT Orbits — First-Line Imaging**

**Protocol:**
- Non-contrast
- Thin cuts (1-1.5 mm)
- Axial, coronal, sagittal reformats

**CT Detects:**

| Material | Detection |
|----------|----------|
| Metal | >0.06 mm |
| Glass | >1.8 mm |
| Stone | Good |

**CT May Miss:**
- Wood
- Plastic
- Small vegetable matter

**MRI:**
- **ABSOLUTELY CONTRAINDICATED** if any suspicion of metallic FB
- Magnet can mobilize metal, destroy eye

**Plain X-Ray:**
- Obsolete, replaced by CT

**Ultrasound:**
- AVOID in open globe (probe pressure)
- Can use post-repair to assess retina

IOFB present in up to 40% of penetrating injuries. [1][2]`,citation:[1,2],next:"globe-iofb",summary:"CT orbits non-contrast thin cuts — MRI ABSOLUTELY CONTRAINDICATED if metallic FB suspected",safetyLevel:"critical"},{id:"globe-iofb",type:"info",module:4,title:"Intraocular Foreign Body",body:`**IOFB — High-Risk for Complications**

**Common Mechanisms:**
- Metal-on-metal hammering
- Grinding without eye protection
- Explosion/blast
- Lawn equipment (mowers, weed whackers)

**Materials & Prognosis:**

| Material | Toxicity | Notes |
|----------|----------|-------|
| Iron/Steel | High (siderosis) | Rust toxicity, retinal damage |
| Copper | High (chalcosis) | Rapid inflammation |
| Lead | Moderate | Encapsulates |
| Glass | Inert | Can be observed if small |
| Plastic | Inert | Usually tolerated |
| Wood/Organic | HIGH | Infection, abscess risk |

**Siderosis Bulbi:**
- Iron IOFB causes progressive retinal/lens toxicity
- Develops over weeks-months
- All iron FBs must be removed

**Chalcosis:**
- Copper causes rapid sterile inflammation
- Can mimic endophthalmitis
- Urgent removal required [1][2]`,citation:[1,2],next:"globe-ots",summary:"Iron/copper IOFBs cause progressive retinal toxicity and must be removed — organic FBs = high infection risk",skippable:!0,safetyLevel:"warning"},{id:"globe-ots",type:"info",module:4,title:"Ocular Trauma Score",body:`**OTS — Predicting Visual Outcome**

~80% accuracy for 6-month visual prognosis.

**Step 1: Initial VA Raw Points**

| Visual Acuity | Raw Points |
|---------------|------------|
| No light perception (NLP) | 60 |
| LP/HM | 70 |
| 1/200 to 19/200 | 80 |
| 20/200 to 20/50 | 90 |
| ≥20/40 | 100 |

**Step 2: Subtract Points**

| Finding | Subtract |
|---------|----------|
| Globe rupture | -23 |
| Endophthalmitis | -17 |
| Perforating injury | -14 |
| Retinal detachment | -11 |
| RAPD present | -10 |

**Use:**
- Counseling patients/families
- NOT for primary enucleation decisions
- 1-in-5 chance of being wrong

[OTS Calculator](#/calculator/globe-ots) [1][6]`,citation:[1,6],calculatorLinks:[{id:"globe-ots",label:"OTS Calculator"}],next:"globe-ots-outcomes",summary:"Ocular Trauma Score predicts 6-month visual outcome — 80% accuracy, not for enucleation decisions",skippable:!0},{id:"globe-ots-outcomes",type:"info",module:4,title:"OTS Outcome Categories",body:`**OTS Categories & Expected Outcomes:**

| Score | OTS | NLP | LP/HM | 1/200-19/200 | 20/200-20/50 | ≥20/40 |
|-------|-----|-----|-------|--------------|--------------|--------|
| 0-44 | 1 | 73% | 17% | 7% | 2% | 1% |
| 45-65 | 2 | 28% | 26% | 18% | 13% | 15% |
| 66-80 | 3 | 2% | 11% | 15% | 28% | 44% |
| 81-91 | 4 | 1% | 2% | 2% | 21% | 74% |
| 92-100 | 5 | 0% | 1% | 2% | 5% | 92% |

**Interpretation:**
- OTS 1 (worst): 73% chance of NLP at 6 months
- OTS 5 (best): 92% chance of 20/40 or better

**Key Point:**
Even OTS 1 has some chance of functional vision. Surgical repair should be attempted in virtually all cases. [1][6]`,citation:[1,6],next:"globe-consult",summary:"Even OTS 1 has some chance of functional vision — surgical repair should be attempted in almost all cases",skippable:!0},{id:"globe-consult",type:"info",module:5,title:"Ophthalmology Consultation",body:`**EMERGENT Ophthalmology Consultation**

Call immediately upon suspicion/diagnosis.

**Timing of Repair:**
- Ideal: Within 12-24 hours
- Delay increases:
  - Endophthalmitis risk
  - Choroidal hemorrhage risk
  - Sympathetic ophthalmia risk

**What Ophthalmology Needs to Know:**
- Mechanism of injury
- Time of injury
- Visual acuity (document!)
- Exam findings
- CT results
- IOFB suspected?
- Antibiotics given
- Tetanus status

**If No Ophthalmology Available:**
- Transfer to facility with OR capability
- Ensure shield in place
- Continue antibiotics
- Document all findings [1][2]`,citation:[1,2],next:"globe-dispo",summary:"Emergent ophthalmology — ideal repair within 12-24h, transfer if no OR capability"},{id:"globe-dispo",type:"info",module:5,title:"Disposition",body:`**ALL Open Globe Injuries Are Admitted**

**Admission Requirements:**
- OR for primary repair
- IV antibiotics (typically 48-72 hours)
- Ophthalmology team manages post-op

**Surgical Goals:**
1. Restore globe integrity
2. Remove IOFB if present (92.9% removed at primary repair)
3. Assess for additional injuries
4. Prevent infection

**Post-Operative:**
- Activity restrictions
- Topical and systemic antibiotics
- Close ophthalmology follow-up
- Watch for:
  - Endophthalmitis
  - Retinal detachment
  - Sympathetic ophthalmia

[Disposition Tool](#/calculator/globe-dispo) [1][2]`,citation:[1,2],calculatorLinks:[{id:"globe-dispo",label:"Disposition Tool"}],next:"globe-prognosis",summary:"ALL open globe injuries are admitted for OR repair, IV antibiotics, and ophthalmology management"},{id:"globe-prognosis",type:"info",module:5,title:"Prognosis & Complications",body:`**Prognostic Factors:**

| Good Prognosis | Poor Prognosis |
|----------------|----------------|
| Zone 1 injury (cornea only) | Zone 3 (posterior to pars plana) |
| Good initial VA | NLP or LP only |
| No RAPD | RAPD present |
| No retinal detachment | Retinal detachment |
| No endophthalmitis | Endophthalmitis |
| Prompt repair | Delayed repair |

**Complications:**

| Early | Late |
|-------|------|
| Endophthalmitis | Sympathetic ophthalmia |
| Choroidal hemorrhage | Phthisis bulbi |
| Lens injury | Glaucoma |
| Retinal detachment | Chronic pain |

**Sympathetic Ophthalmia:**
- Bilateral autoimmune uveitis
- Uninjured eye affected
- Rare but devastating
- Usually develops weeks to months post-injury
- Reason for prompt repair [1][2]`,citation:[1,2],options:[{label:"Complete — Return to Start",next:"globe-start"}],summary:"Zone 1 (cornea only) + good initial VA = best prognosis; sympathetic ophthalmia is rare but devastating",skippable:!0}],c=["Recognition","Examination","ED Management","Imaging/IOFB","Disposition"],d=[{num:1,text:"StatPearls. Globe Rupture. 2024."},{num:2,text:"EB Medicine. Evaluation and Management of Ocular Injuries in the ED. 2024."},{num:3,text:"WikEM. Globe Rupture. 2024."},{num:4,text:"EyeWiki. Anesthesia for Ruptured Globe Repair. 2024."},{num:5,text:"PMC. Endophthalmitis Prophylaxis in Open Globe Injuries. 2024."},{num:6,text:"EyeWiki. Ocular Trauma Score. 2024."}];export{b as GLOBE_RUPTURE_NODES,c as GLOBE_RUPTURE_MODULE_LABELS,a as GLOBE_RUPTURE_CRITICAL_ACTIONS,d as GLOBE_RUPTURE_CITATIONS};
