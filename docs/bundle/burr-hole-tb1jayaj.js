import"./shared-yfkerqfw.js";var a=[{text:"Use CLUTCH drill bit — auto-disengages at inner table, prevents brain injury",nodeId:"bh-drill-technique"},{text:"Stay ≥3 cm lateral to midline — avoids sagittal sinus",nodeId:"bh-anatomy-landmarks"},{text:"Blown pupil is ipsilateral to the clot ~79% of the time WHEN a lateralized lesion exists — but its PPV for any surgical mass is only ~30%. Use CT whenever obtainable.",nodeId:"bh-side-selection"},{text:"DO NOT tamponade bleeding — loose dressing only (tight packing increases ICP)",nodeId:"bh-wound-closure"},{text:"This is a BRIDGE, not a cure — patient still requires definitive neurosurgical craniotomy",nodeId:"bh-post-procedure"},{text:"Time-critical: the 70-90 min figure is the mean ANISOCORIA-to-decompression latency in survivors (Cohen 1996, n=21) — not a validated cutoff. Other series show inflection at ~2-4 h and no survivors beyond ~6 h. Decompress as fast as physically possible.",nodeId:"bh-start"},{text:"If no blood found — DO NOT explore further, close and transport immediately",nodeId:"bh-no-blood"}],b=[{id:"bh-start",type:"question",module:1,title:"Emergency Burr Hole — Indications",body:`**Emergency Burr Hole Craniostomy**

Rarely performed but potentially life-saving procedure for evacuating expanding extra-axial hematomas (epidural or subdural) when neurosurgical intervention is unavailable.

⚠️ **This is a LAST RESORT procedure**

**The Question:**
Will the patient herniate and die before reaching a neurosurgeon?

**Key Time Points — read the fine print:**
• The often-quoted **70-90 minutes** comes from a small series of comatose epidural hematoma patients (Cohen, J Trauma 1996, n=21) that measured time from ANISOCORIA to craniotomy. No patient decompressed within **70 minutes** died; in a ten-patient subset, latency beyond **90 minutes** was associated with higher mortality. It is **not** a validated cutoff, it was craniotomy rather than burr hole, and the trigger is anisocoria, not "herniation signs" broadly. [10]
• Other series place the outcome inflection at **~2 hours** (Haselsberger 1988), **~3 hours** (Sakas 1995), and **~4 hours** (Seelig, NEJM 1981). Sakas reported **no survivors when surgery came 6 hours or more after loss of BOTH pupils** (n=40, all with bilateral fixed dilated pupils; this does not apply to a unilateral blown pupil).
• The honest operational statement: every minute of pupillary dilation costs outcome, the curve is steep in the first 1-4 hours, and there is no safe window. Decompress as fast as physically possible.
• If neurosurgery available within 2 hours → aggressive medical management + transport

**Roberts & Hedges:** "The emergency physician should consider burr hole trephination only when faced with a patient who will clearly die during transport to a neurosurgical facility." [1]`,options:[{label:"Assess indications",description:"CT-confirmed hematoma with herniation signs",next:"bh-indications"},{label:"Review anatomy first",description:"Landmarks, safe entry points",next:"bh-anatomy-overview"},{label:"Check equipment",description:"Verify drill and supplies available",next:"bh-equipment-check"}],citation:[1,10],calculatorLinks:[{id:"bh-indication-check",label:"Indication Check"}],summary:"Last resort — will patient die before reaching neurosurgery?"},{id:"bh-indications",type:"question",module:1,title:"Indications for Emergency Burr Hole",body:`**Absolute Indications:**

✅ **CT-confirmed** epidural or subdural hematoma
✅ **AND** Midline shift on imaging
✅ **AND** GCS < 8 or rapidly deteriorating
✅ **AND** Unilateral fixed/dilated pupil (anisocoria)
✅ **AND** Neurosurgery unavailable within 2 hours

**Classic Herniation Triad:**
1. Ipsilateral pupil dilation (CN III compression)
2. Contralateral hemiparesis (cerebral peduncle)
3. Cushing's triad: HTN + bradycardia + irregular respirations

**"Talk and Deteriorate" Pattern:**
• Lucid interval followed by rapid decline
• Classic for EDH but far from universal. Reported frequency varies widely across series (roughly **7-50%**, commonly cited as ~15-20%). Its **absence does not argue against EDH.**

**WITHOUT CT (Austere Settings):**
• Severe head trauma + unilateral fixed/dilated pupil
• Obvious skull fracture, especially temporal
• Clinical suspicion may suffice when CT unavailable [1][2]`,options:[{label:"Indications met — proceed",description:"CT+ hematoma, herniation, no neurosurg available",next:"bh-contraindications",urgency:"critical"},{label:"GCS > 8 or stable",description:"Medical management + transport",next:"bh-medical-management"},{label:"Neurosurgery available",description:"Transfer for definitive care",next:"bh-transfer"}],citation:[1,2],calculatorLinks:[{id:"bh-indication-check",label:"Indication Check"}],summary:"CT hematoma + GCS <8 + anisocoria + no neurosurg 2hrs",safetyLevel:"critical"},{id:"bh-contraindications",type:"question",module:1,title:"Contraindications",body:`**DO NOT Perform Burr Hole If:**

❌ **GCS 3 with bilateral fixed/dilated pupils**
• Non-survivable injury
• Procedure will not change outcome

❌ **Neurosurgery available within reasonable timeframe**
• Transfer is almost always preferable
• Even 2-3 hour transport may be better than non-neurosurgeon drilling

❌ **Clinical improvement with medical management**
• Mannitol, hypertonic saline, hyperventilation working
• Patient stabilizing — transport

❌ **Intraparenchymal hemorrhage without extra-axial component**
• Burr hole will not help
• Requires craniotomy with direct hemostasis

❌ **Posterior fossa lesion**
• Requires suboccipital approach
• High risk of brainstem/cerebellar injury

Are contraindications absent?`,options:[{label:"No contraindications — proceed",description:"Patient will die without intervention",next:"bh-side-selection",urgency:"critical"},{label:"Contraindication present",description:"Medical management + transfer",next:"bh-medical-management"}],citation:[1,2],summary:"GCS 3 bilateral fixed = non-survivable — do not drill"},{id:"bh-medical-management",type:"info",module:1,title:"Medical ICP Management",body:`**Medical Management While Preparing/Transporting:**

**Osmotherapy (choose one):**
• [Mannitol](#/drug/mannitol/icp) **0.5-1 g/kg IV** over 15-20 min
  - 20% solution = 2.5-5 mL/kg
  - Onset 15-30 min, peak 60 min
• [Hypertonic Saline](#/drug/hypertonic-saline/icp) **23.4% 30 mL** or **3% 250 mL** IV
  - Faster onset, may be preferred in hypotensive patients

**Positioning:**
• Head of bed 30 degrees
• Head midline (avoid neck compression)
• Loosen C-collar temporarily if needed

**Ventilation:**
• Target EtCO₂ 35-40 mmHg (normocapnia)
• Brief hyperventilation (EtCO₂ 30-35) ONLY for:
  - Acute pupil dilation
  - Impending herniation
  - Maximum 5-10 minutes (cerebral ischemia risk)

**Avoid:**
• Hypoxia (SpO₂ >94%)
• Hypotension (keep SBP ≥110 mmHg at age 15-49 or >70; ≥100 mmHg at age 50-69)
• Hyperthermia
• Hyperglycemia [3][4]`,citation:[3,4],treatment:{firstLine:{drug:"Mannitol 20%",dose:"0.5-1 g/kg (1.25-2.5 mL/kg)",route:"IV",frequency:"Once",duration:"Over 15-20 min",notes:"Onset 15-30 min. Can repeat q4-6h. Monitor serum osm <320.",confidence:"standard"},monitoring:"Serum osmolality, sodium, urine output. Caution in hypotension."},next:"bh-transfer",summary:"Mannitol or HTS while preparing — HOB 30, avoid hypotension"},{id:"bh-transfer",type:"info",module:1,title:"Transfer to Neurosurgery",body:`**Transfer is Almost Always Preferred**

Even if neurosurgery is 2-3 hours away, transfer with aggressive medical management is often better than non-neurosurgeon drilling.

**During Transport:**
• Continuous osmotherapy
• Close neurologic monitoring (GCS, pupils q15 min)
• Maintain normocapnia (or brief hyperventilation for acute changes)
• Pre-hospital notification to receiving facility

**Consider Telemedicine:**
• Video consult with neurosurgeon during transport
• If drilling becomes necessary, remote guidance available

**Indications to Turn Back:**
• New bilateral fixed pupils
• Loss of all brainstem reflexes
• Cardiac arrest without ROSC

**Documentation:**
• Time of injury
• GCS progression
• Pupil changes with times
• Medications given
• CT findings [1]`,citation:[1],next:void 0,summary:"Transfer usually preferred over non-neurosurgeon drilling"},{id:"bh-anatomy-overview",type:"info",module:2,title:"Anatomy Overview",body:`**Critical Anatomy for Burr Hole Placement**

![Burr Hole Landmarks](https://s3.ap-southeast-2.amazonaws.com/wikem.cf.bucket/images/thumb/Burr_hole.JPG/300px-Burr_hole.JPG)
*Image: WikEM - Burr hole landmarks*

**Key Craniometric Points:**

| Location | Landmark | Target |
|----------|----------|--------|
| **Temporal** | 2 FB above & anterior to tragus | Most common EDH (75%) |
| **Frontal** | 10 cm above eye, mid-pupillary | Frontal hematomas |
| **Parietal** | 4 FB posterior & superior to EAC | Convexity lesions |
| **Kocher's** | 11 cm from glabella, 3 cm lateral | Ventriculostomy |

*FB = finger-breadths; EAC = external auditory canal*

**Why These Points?**
• Avoid major vascular structures
• Correspond to thinner skull areas
• Provide access to common hematoma locations [1][2][5]`,citation:[1,2,5],next:"bh-anatomy-landmarks",summary:"Temporal 2 FB above tragus — 75% EDH temporal region",skippable:!0},{id:"bh-anatomy-landmarks",type:"info",module:2,title:"Anatomical Landmarks — Detailed",body:`**Temporal Point (Most Common for EDH):**

\uD83D\uDCCD **Location:** 2 finger-breadths (3-4 cm) ABOVE and ANTERIOR to the tragus
• Above the zygomatic arch
• Corresponds to pterion region
• Overlies middle meningeal artery territory

**Why Temporal?**
• 75% of adult EDH occur in temporal region
• Middle meningeal artery is the most common source
• Relatively thin bone (easier drilling)

---

**Frontal Point:**

\uD83D\uDCCD **Location:** 10 cm above the supraorbital ridge in the mid-pupillary line
• Approximately 3 cm lateral to midline
• Access to frontal hematomas

---

**Parietal Point:**

\uD83D\uDCCD **Location:** 4 finger-breadths (6-8 cm) POSTERIOR and SUPERIOR to external auditory canal
• Over the parietal eminence
• Access to convexity lesions

---

**⚠️ DANGER ZONES:**

\uD83D\uDEAB **Sagittal Sinus:** Stay ≥3 cm lateral to midline
\uD83D\uDEAB **Asterion:** Overlies the **transverse–sigmoid sinus complex** in roughly 60-66% of hemispheres — a burr hole here can open a dural venous sinus. Avoid. [16]
\uD83D\uDEAB **Pterion:** Thin bone, but MMA runs deep — be careful [1][5][16]`,citation:[1,5,16],next:"bh-side-selection",summary:">=3cm lateral to midline avoids sagittal sinus",safetyLevel:"critical"},{id:"bh-side-selection",type:"question",module:2,title:"Side Selection",body:`**Which Side to Drill?**

**Rule #1: CT-Guided is ALWAYS Preferred**
• Count slices from vertex to hematoma center
• Drill directly over lesion

**Without CT or As Clinical Backup:**

**1. Ipsilateral to Dilated Pupil — weaker than commonly taught**
• **When a lateralized mass lesion IS present, the blown pupil is ipsilateral ~79% of the time** (34% ipsilateral vs 9% contralateral in the Helmy series; 49% had no lateralizing lesion)
• **But the positive predictive value of anisocoria for ANY surgical mass is only ~30%** (Chesnut, n=608), rising to only ~43% even when asymmetry exceeds 3 mm
• Translation: a blown pupil is a poor screening test for "there is a clot on that side." It tells you which side *if* you already know a clot exists. Do not open a head on pupil alone if CT is obtainable.
• CN III compression occurs ipsilateral to hematoma

**2. If Both Pupils Dilated**
• Side of FIRST dilation (if known from serial exams)
• Side of obvious external trauma

**3. If Pupils Equal**
• Side of external trauma or skull fracture
• Side of scalp hematoma/laceration

**4. Contralateral Hemiparesis**
• Hematoma usually OPPOSITE the weak side
• Cerebral peduncle compression causes contralateral weakness

⚠️ **False Localizing Signs — know which sign actually lies**
• **Kernohan's notch produces a false-localizing MOTOR finding — hemiparesis IPSILATERAL to the clot — not a false-localizing pupil.** Rule #4 above (hematoma opposite the weak side) is the rule Kernohan breaks. The pupil in Kernohan's notch is still ipsilateral to the mass.
• The frequently quoted "15%" has no denominator-based study behind it — the literature is case reports and a pooled series of ~102 cases. Treat Kernohan as *uncommon but real*, not as a 1-in-7 event.
• Practical rule: trust the pupil over the motor exam for side, and trust CT over both. [1][2][12]`,options:[{label:"Side determined — proceed to equipment",description:"Ready to verify supplies",next:"bh-equipment-check"},{label:"Review anatomy diagrams",description:"Need more anatomical guidance",next:"bh-anatomy-landmarks"}],citation:[1,2,11,12],calculatorLinks:[{id:"bh-side-selector",label:"Side Selection"}],summary:"Blown pupil ipsilateral ~79% WHEN a lateralized lesion exists, but PPV for a surgical mass only ~30%; Kernohan falsifies the MOTOR exam, not the pupil; CT-guided always preferred"},{id:"bh-equipment-check",type:"question",module:3,title:"Equipment Check",body:`**Essential Equipment:**

**✓ Drill (ONE of the following):**
• **Hudson-Brace** manual drill (hand-cranked)
• Pneumatic/electric craniotome
• In extremis: EZ-IO with 25mm needle (case reports)

**✓ Drill Bits:**
• **14mm perforator with CLUTCH mechanism** (critical)
• Matchstick/cutting ball bit (backup)

**✓ Instruments:**
• Scalpel (#10, #15 blade)
• Self-retaining retractor (Weitlaner)
• Penfield dissectors (#1-4)
• Sharp and blunt hooks
• Leksell rongeur

**✓ Hemostasis:**
• Bipolar electrocautery
• Bone wax
• Gelfoam/Surgicel
• Suction

**✓ Medications:**
• Local anesthetic with epinephrine
• Cefazolin 2g or ceftriaxone 2g IV

Do you have the essential equipment?`,options:[{label:"Equipment available — proceed",description:"Have drill with clutch bit",next:"bh-clutch-importance",urgency:"critical"},{label:"No clutch drill available",description:"Manual technique required",next:"bh-no-clutch-technique"},{label:"Minimal equipment only",description:"Austere/field conditions",next:"bh-austere-equipment"}],citation:[1,6],summary:"CLUTCH drill auto-disengages inner table — critical safety"},{id:"bh-clutch-importance",type:"info",module:3,title:"The Clutch Mechanism — Critical Safety",body:`**The Clutch is the Most Important Safety Feature**

**How It Works:**
• Drill bit automatically DISENGAGES when it penetrates the inner table
• Detects the sudden drop in resistance
• Prevents "plunging" into brain tissue

**This is What Allows Non-Neurosurgeons to Perform This Procedure**

**Proper Clutch Drill Technique:**
1. Position drill perpendicular to skull
2. Apply firm, STEADY downward pressure
3. Drill CONTINUOUSLY until spindle stops
4. ⚠️ **DO NOT stop and restart** — difficult to re-engage clutch
5. Irrigate with saline during drilling

**Common Clutch Bits:**
• Codman 26-1221 (14mm perforator)
• Midas Rex perforator
• Aesculap perforator

**If Clutch Bit Unavailable:**
• See [No Clutch Technique](#/node/bh-no-clutch-technique)
• Much higher risk — requires two-bit technique [1][6]`,citation:[1,6],next:"bh-pre-procedure",summary:"Do NOT stop/restart — continuous drill until spindle stops",safetyLevel:"critical"},{id:"bh-no-clutch-technique",type:"info",module:3,title:"No Clutch Drill — Two-Bit Technique",body:`**⚠️ Higher Risk — Only If Clutch Unavailable**

**Two-Bit Technique:**

**Step 1: Perforator Bit (Outer Table Only)**
• Use sharp perforator bit
• Drill through OUTER table only
• Stop when you feel decreased resistance
• This is the diploe (spongy middle layer)

**Step 2: Switch to Blunt Burr**
• Remove perforator bit
• Insert blunt/ball burr
• Gently enlarge hole through inner table
• Use irrigation to visualize
• Stop immediately when dura visible

**Critical Points:**
• NEVER continue with perforator through inner table
• Blunt burr reduces (but doesn't eliminate) plunge risk
• Consider hand-cranked drill for better tactile feedback
• Have assistant stabilize head

**Alternative — EZ-IO (Case Reports Only):**
• 25mm (blue) needle
• Technique described by Marc Grossman on EMCrit
• Last resort when no drill available [6][7]`,citation:[6,7],next:"bh-pre-procedure",summary:"Two-bit: perforator outer, blunt burr inner table",safetyLevel:"warning"},{id:"bh-austere-equipment",type:"info",module:3,title:"Austere/Field Equipment",body:`**Minimal Equipment for Field Conditions:**

**Absolute Minimum:**
• Cutting instrument (scalpel, knife)
• Drill of ANY kind with bit
• Something to retract scalp
• Irrigation (saline, clean water)
• Sterile (or cleanest available) dressing

**Improvised Equipment:**
• **Drill:** Cordless power drill with clean bit
• **Retractor:** Bent spoon handles, improvised hooks
• **Hemostasis:** Direct pressure, cautery if available

**EZ-IO Technique (Marc Grossman, EMCrit):**
• 25mm (blue) EZ-IO needle
• Drill into skull at safe landmark
• Remove needle, irrigate
• Small hole, may need multiple
• Case reports of successful use

**Risk Assessment:**
• Without clutch drill, cortical injury risk is HIGH
• Only proceed if patient will certainly die otherwise
• Document circumstances carefully [6][7]`,citation:[6,7],next:"bh-pre-procedure",summary:"EZ-IO 25mm last resort — higher cortical injury risk",skippable:!0},{id:"bh-pre-procedure",type:"info",module:4,title:"Pre-Procedure Preparation",body:`**Preparation Checklist:**

**□ Airway & Ventilation:**
• Intubate, sedate, paralyze
• C-spine immobilization if trauma
• Target EtCO₂ 35-40 mmHg
• SpO₂ >94%

**□ Osmotherapy (Start Now):**
• Mannitol 0.5-1 g/kg IV OR
• Hypertonic saline 23.4% 30mL

**□ Positioning:**
• Supine, head elevated above chest
• Rotate head 30-40° off midline (operative side UP)
• Generous shoulder bump
• **Mark midline and incision site BEFORE draping**

**□ Site Preparation:**
• Shave 5 cm strip at incision site
• Prep with chlorhexidine or betadine
• Infiltrate local with epinephrine (if not under GA)

**□ Antibiotics:**
• Cefazolin 2g IV or Ceftriaxone 2g IV

**□ Telemedicine:**
• Connect with neurosurgeon if available
• Video guidance during procedure [1][6]`,citation:[1,6],next:"bh-incision",summary:"Intubate, osmotherapy, mark midline BEFORE draping, antibiotics"},{id:"bh-incision",type:"info",module:4,title:"Step 1: Incision",body:`**Scalp Incision:**

**Incision Type:**
• **3-4 cm VERTICAL incision** (linear)
• Directly down to bone
• Vertical orientation minimizes vascular injury

**For Temporal Approach:**
• 2 FB above and anterior to tragus
• Stay above zygomatic arch
• Avoid superficial temporal artery (runs anterior)

**Technique:**
1. Incise skin and subcutaneous tissue
2. Continue through galea aponeurotica
3. Incise periosteum (pericranium)
4. Expose bone directly

**Hemostasis:**
• Scalp bleeds profusely
• Apply pressure to wound edges
• Raney clips if available
• Electrocautery to individual bleeders
• Continue — don't delay for perfect hemostasis

**Pearl:**
• Scalp bleeding is impressive but not life-threatening
• Focus on the brain, not the scalp [1][6]`,citation:[1,6],next:"bh-exposure",summary:"3-4cm vertical to bone — scalp bleeding not life-threatening"},{id:"bh-exposure",type:"info",module:4,title:"Step 2: Expose Skull",body:`**Skull Exposure:**

**Clear the Periosteum:**
• Use scalpel handle or gauze to push periosteum from bone
• Create 2-3 cm clear area around planned drill site
• Periosteum is adherent — requires firm scraping

**Insert Retractor:**
• Place self-retaining retractor (Weitlaner)
• Retract scalp edges
• Should see clean, white bone

**Verify Landmark:**
• Confirm position relative to anatomical landmarks
• If CT available, correlate with imaging
• Adjust if needed BEFORE drilling

**Skull Appearance:**
• Normal: White, smooth outer table
• Fractured: May see crack, step-off, or blood oozing
• If fracture present, drill ADJACENT to (not through) fracture

**Prepare for Drilling:**
• Have suction ready
• Saline irrigation available
• Assistant stabilizes patient's head [1][6]`,citation:[1,6],next:"bh-drill-technique",summary:"Clear periosteum, retractor, verify landmark before drilling"},{id:"bh-drill-technique",type:"info",module:4,title:"Step 3: Drilling",body:`**Burr Hole Drilling Technique:**

⚠️ **CRITICAL: Use Clutch Bit If Available**

**Clutch Drill Technique:**

1. **Position:** Drill PERPENDICULAR to skull surface

2. **Pressure:** Apply firm, STEADY downward pressure
   • Assistant stabilizes head from opposite side

3. **Irrigation:** Apply saline during drilling
   • Prevents thermal injury
   • Clears bone dust
   • Improves visualization

4. **Drill Continuously:** Do NOT stop and restart
   • Clutch disengages when inner table penetrated
   • Stopping makes re-engagement difficult

5. **Feel for Clutch Engagement:**
   • Initial resistance (outer table)
   • Brief easier drilling (diploe)
   • Clutch STOPS spindle at inner table

6. **Remove Drill:** Lift straight up
   • Do NOT angle — can tear dura

**Completed Hole:**
• ~14mm diameter
• Should see dura (bluish-gray membrane)
• May see blood if hematoma present [1][6]`,citation:[1,6],next:"bh-evacuate-edh",summary:"Perpendicular, steady, irrigate — clutch stops at inner table",safetyLevel:"critical"},{id:"bh-evacuate-edh",type:"question",module:4,title:"Step 4: Evacuate Hematoma",body:`**What Do You See?**

After completing the burr hole, assess what is visible:

**A. Dark Blood Under Pressure (Epidural Hematoma)**
• Blood between skull and dura
• Often clotted
• May drain spontaneously when hole completed

**B. Dura with Bluish Discoloration (Subdural Hematoma)**
• Blood UNDER the dura
• Requires opening dura to drain
• Dura appears bluish/dark instead of normal gray

**C. Normal Dura (Gray, Pulsating)**
• No hematoma at this location
• May need additional burr hole
• Or hematoma is elsewhere

**D. Brain Tissue Visible**
• Dura was torn during drilling
• Stop — do NOT explore further
• Close and transport

What do you see?`,options:[{label:"Epidural hematoma (blood outside dura)",description:"Dark blood under pressure",next:"bh-edh-drainage",urgency:"critical"},{label:"Subdural hematoma (blood under dura)",description:"Bluish dura, need to open",next:"bh-sdh-drainage",urgency:"critical"},{label:"No blood found",description:"Normal dura or wrong location",next:"bh-no-blood"},{label:"Brain tissue visible",description:"Dural tear — close immediately",next:"bh-dural-tear"}],citation:[1,6],summary:"Dark blood=EDH, bluish dura=SDH, normal=wrong site, brain=stop"},{id:"bh-edh-drainage",type:"info",module:4,title:"Epidural Hematoma Drainage",body:`**Evacuating Epidural Hematoma:**

**What to Expect:**
• Dark, clotted blood between skull and dura
• May drain spontaneously under pressure
• Often partially clotted — won't all drain through hole

**Technique:**

1. **Allow Spontaneous Drainage:**
   • Blood under pressure will drain on its own
   • Do NOT suction aggressively

2. **Gentle Irrigation:**
   • Use saline to flush clot
   • Helps liquefy and evacuate

3. **Gentle Suction:**
   • Use low suction
   • ⚠️ **NEVER suction brain tissue**
   • If dura bulges into hole, stop suctioning

4. **Blunt Hook Evacuation:**
   • Gently break up clot
   • Remove accessible clot
   • Do NOT explore beyond visible area

**Incomplete Evacuation:**
• Some clot will remain — this is expected
• Goal is decompression, not complete removal
• Patient still needs definitive craniotomy [1][6]`,citation:[1,6],next:"bh-hemostasis",summary:"Spontaneous drainage — NEVER suction brain tissue",safetyLevel:"critical"},{id:"bh-sdh-drainage",type:"info",module:4,title:"Subdural Hematoma Drainage",body:`**Evacuating Subdural Hematoma:**

**Subdural = Blood UNDER Dura**

Must open dura to drain.

**Technique:**

1. **Tent the Dura:**
   • Use sharp hook to lift dura
   • Elevate a small tent of dura membrane
   • Do NOT plunge through

2. **Incise Dura:**
   • Use #15 scalpel blade
   • Make small CRUCIATE incision (+)
   • Careful — brain is immediately deep to dura

3. **Drain Hematoma:**
   • Subdural blood is often more liquid than EDH
   • Will drain when dura opened
   • Gentle irrigation to assist

4. **DO NOT:**
   • ❌ Make large dural incision
   • ❌ Insert instruments into subdural space
   • ❌ Suction brain tissue
   • ❌ Explore blindly

**Acute SDH Often Clotted:**
• Chronic SDH = liquid, drains easily
• Acute SDH = clotted, may not drain well
• This is a limitation of burr hole for acute SDH [1][6]`,citation:[1,6],next:"bh-hemostasis",summary:"Tent dura, cruciate incision — do NOT explore subdural",safetyLevel:"critical"},{id:"bh-no-blood",type:"question",module:4,title:"No Blood Found",body:`**No Hematoma at This Location**

**Possible Explanations:**
• Wrong location (hematoma elsewhere)
• Hematoma intraparenchymal (not extra-axial)
• CT misinterpreted
• False localizing signs

**Options:**

**1. Close and Transport (Recommended)**
• Do NOT explore with multiple random holes
• Patient needs CT and neurosurgery
• Transport immediately

**2. Single Additional Burr Hole (Consider If):**
• Strong clinical suspicion
• CT clearly showed hematoma
• Different location makes anatomical sense
• Maximum 2 burr holes total

⚠️ **Avoid "Hunting":**
• Multiple holes = more complications
• Each hole risks cortical injury
• Diminishing returns after 2 holes [1][6]`,options:[{label:"Close and transport",description:"Recommended — avoid multiple holes",next:"bh-wound-closure"},{label:"Single additional burr hole",description:"Strong suspicion, different location",next:"bh-second-hole"}],citation:[1,6],summary:"No blood: close and transport — max 2 holes, no hunting",safetyLevel:"warning"},{id:"bh-second-hole",type:"info",module:4,title:"Second Burr Hole",body:`**Placing a Second Burr Hole:**

**When to Consider:**
• CT showed hematoma but first hole was misplaced
• Clinical suspicion very high
• Different anatomical location makes sense

**Maximum: 2 Burr Holes**
• More than 2 = unacceptable complication risk
• If 2 holes negative, close and transport

**Location Options:**

1. **If first was temporal → try parietal**
   • 4 FB posterior and superior to EAC

2. **If first was frontal → try temporal**
   • 2 FB above and anterior to tragus

3. **Opposite side (ONLY if clinical signs suggest)**
   • False-localizing hemiparesis (Kernohan's notch) is uncommon but real; no denominator-based incidence exists
   • Pupil dilation can be contralateral rarely

**Technique:**
• Same preparation and drilling technique
• Same assessment of findings
• If still no blood → close both and transport [1][6]`,citation:[1,6],next:"bh-evacuate-edh",summary:"Max 2 holes — both negative = close and transport"},{id:"bh-dural-tear",type:"info",module:4,title:"Dural Tear / Brain Visible",body:`**Brain Tissue Visible = STOP**

**This Means:**
• Dura was torn during drilling
• Brain cortex is exposed
• Risk of cortical injury with further manipulation

**Immediate Actions:**

1. **STOP all drilling/instrumentation**

2. **Do NOT explore further**

3. **Irrigate Gently:**
   • Saline irrigation to clean debris
   • Remove bone fragments if visible

4. **Cover with Saline-Soaked Gauze:**
   • Keep brain moist
   • Prevent desiccation injury

5. **Close Scalp Over Defect:**
   • Loose approximation
   • Do NOT pack tightly

6. **Transport IMMEDIATELY:**
   • Patient needs neurosurgical evaluation
   • Document the complication

**Prognosis:**
• Small dural tears may have minimal consequence
• Brain exposure requires antibiotics and observation [1][6]`,citation:[1,6],next:"bh-wound-closure",summary:"Brain visible = STOP — wet gauze, close, transport",safetyLevel:"critical"},{id:"bh-hemostasis",type:"info",module:4,title:"Step 5: Hemostasis",body:`**Achieving Hemostasis:**

**Identify Bleeding Source:**

**Middle Meningeal Artery:**
• Arterial pumping from dura or bone
• Most common cause of EDH
• Runs in groove on inner skull

**Treatment:**
• Bipolar electrocautery if visible
• Bone wax into foramen spinosum
• May need to extend bone opening

**Bone Edge Bleeding:**
• Oozing from diploe (spongy bone)
• Treatment: Bone wax
• Pack firmly into bleeding bone edges

**Venous Oozing:**
• Dural surface oozing
• Treatment: Gelfoam or Surgicel
• Apply with gentle pressure
• Do NOT pack tightly against brain

**Scalp Bleeding:**
• Can be impressive but not dangerous
• Electrocautery to individual vessels
• Raney clips if available
• Will stop with closure [1][6]`,citation:[1,6],next:"bh-extend-craniotomy",summary:"Bone wax bone edge, bipolar MMA, Gelfoam dural ooze"},{id:"bh-extend-craniotomy",type:"question",module:4,title:"Extend to Craniectomy?",body:`**When to Extend Burr Hole to Craniectomy:**

**Consider Extending If:**
• Inadequate drainage through single hole
• Large clot not evacuating
• Ongoing arterial bleeding requiring visualization
• Brain herniating through defect (needs decompression)

**Technique to Extend:**

1. **Create Second Burr Hole:**
   • 3-4 cm from first hole
   • Same technique

2. **Connect Holes:**
   • Leksell rongeur to nibble bone between holes
   • OR Gigli saw (requires neurosurgical training)

3. **Remove Bone Flap:**
   • Creates larger window
   • Better visualization and drainage

**⚠️ This Significantly Increases Complexity:**
• Higher complication risk
• Longer procedure time
• Only if truly necessary

Do you need to extend?`,options:[{label:"Adequate drainage — close",description:"Hematoma evacuated sufficiently",next:"bh-wound-closure"},{label:"Need to extend",description:"Inadequate drainage, ongoing bleeding",next:"bh-craniectomy-technique"}],citation:[1,6],summary:"Extend only if drainage inadequate — increases risk"},{id:"bh-craniectomy-technique",type:"info",module:4,title:"Extending to Craniectomy",body:`**Craniectomy Technique:**

⚠️ **Significantly Higher Risk — Only If Necessary**

**Step 1: Second Burr Hole**
• Place 3-4 cm from first hole
• Ideally along planned craniotomy line
• Same drilling technique

**Step 2: Connect Holes with Rongeur**
• Use Leksell or Kerrison rongeur
• Nibble bone between holes
• Protect dura with Penfield #4 as you go
• Work slowly — do NOT tear dura

**Step 3: Remove Bone**
• Lift connecting bone bridge
• Creates window for better access
• Size: 4-6 cm typically adequate

**Step 4: Evacuate Under Direct Vision**
• Now have better access to clot
• Can visualize bleeding sources
• Bipolar electrocautery for hemostasis

**Bone Flap:**
• Save bone flap (can be replaced later)
• Or leave decompressive craniectomy
• Neurosurgeon will decide at definitive surgery [1][6]`,citation:[1,6],next:"bh-wound-closure",summary:"Connect holes with rongeur — protect dura with Penfield",skippable:!0},{id:"bh-wound-closure",type:"info",module:5,title:"Wound Closure",body:`**Closing the Wound:**

⚠️ **CRITICAL: DO NOT Tamponade**

**Loose Dressing ONLY:**
• Tight packing INCREASES ICP
• Can cause secondary brain injury
• Gentle coverage is sufficient

**Closure Technique:**

1. **If Ongoing Hemorrhage:**
   • Leave self-retaining retractor in place
   • Cover with saline-moistened gauze
   • Transport with wound open

2. **If Hemostasis Achieved:**
   • Irrigate wound thoroughly
   • Approximate scalp loosely
   • Interrupted nylon or staples
   • Do NOT close tightly

3. **Dressing:**
   • Non-adherent gauze over wound
   • Loose wrap
   • Do NOT apply pressure dressing

**If Brain Herniating Through Defect:**
• This indicates severe edema
• Close scalp IMMEDIATELY
• May need additional osmotherapy
• Transport urgently [1][6]`,citation:[1,6],next:"bh-complications",summary:"LOOSE dressing only — tight packing INCREASES ICP",safetyLevel:"critical"},{id:"bh-complications",type:"info",module:5,title:"Complications",body:`**Intraoperative Complications:**

| Complication | Cause | Management |
|--------------|-------|------------|
| **Cortical Injury** | Drill plunge | Use clutch bit; stop if brain seen |
| **MMA Bleeding** | Temporal drilling | Bipolar; bone wax in foramen |
| **Sagittal Sinus** | Too medial | Stay ≥3 cm lateral; direct pressure |
| **Dural Tear** | Aggressive instrumentation | Cover with dural substitute |
| **Scalp Bleeding** | Incision | Electrocautery, pressure, clips |

**Post-Procedure Complications:**

Rates below are drawn from **neurosurgical burr-hole series (chronic SDH drainage)** — the largest denominators available. There is no ED-trephination cohort large enough to generate rates; the published ED experience is a handful of cases. Assume EP-performed rates are **at least** as high as these. [13][14]

| Complication | Rate | Source / Notes |
|--------------|------|----------------|
| **Any surgical complication** | **11-20.5%** | Rohde 2002 (20.5%); Karolinska n=2,655 (11%) |
| **Moderate–severe complication** | **~3.9%** | Karolinska n=2,655 |
| **Intracranial hemorrhage** | **~2.1%** | Rohde 2002 |
| **Empyema / subdural infection** | **1.4-2.1%** | Karolinska 1.4%; Rohde 2.1% |
| **Procedure-related mortality** | **~1.1%** | Rohde 2002 |
| **CSF Leak** | Variable | Higher with dural breach |
| **Rebleeding** | Common | Patient needs definitive craniotomy |
| **Cerebral Edema** | Expected | Peaks 48-72h |
| **Seizures** | Variable | Consider prophylaxis |

⚠️ **Do not quote "~2.5% overall major complication rate" — that figure is not supported by any published denominator.** The defensible statement is that roughly **1 in 5 burr holes has some complication and roughly 1 in 25 has a moderate-to-severe one, with ~1% procedure-related mortality**, in the hands of neurosurgeons operating electively. [1][6][8][13][14]`,citation:[1,6,8,13,14],next:"bh-post-procedure",summary:'Neurosurgical series: 11-20.5% any complication, ~3.9% mod-severe, ~2.1% ICH, 1.4-2.1% empyema, ~1.1% mortality. The old "~2.5%" figure was unsourced.',skippable:!0},{id:"bh-post-procedure",type:"info",module:6,title:"Post-Procedure Care",body:`**Immediate Post-Procedure:**

**Remember: This is a BRIDGE, Not a Cure**

Patient still requires:
• Definitive neurosurgical craniotomy
• ICU-level care
• Ongoing ICP management

**Immediate Actions:**

1. **Antibiotics:**
   • Continue cefazolin 2g IV q8h or ceftriaxone 1g IV q24h
   • Meningitis prophylaxis

2. **Arrange Immediate Transport:**
   • Neurosurgical center
   • Air transport if available and faster
   • Pre-notify receiving facility

3. **Neuroprotection Bundle:**
   • Head elevated 30°, midline
   • MAP >80-90 mmHg
   • SpO₂ >94%
   • Normocapnia (EtCO₂ 35-40)
   • Normothermia
   • Glucose 140-180 mg/dL

4. **Seizure Prophylaxis:**
   • **Levetiracetam is preferred over phenytoin** for early post-traumatic seizure prophylaxis (Neurocritical Care Society 2024 — weak recommendation, low-quality evidence; chosen for tolerability and monitoring burden, not proven superior efficacy). [15]
   • **Duration: ≤7 days.** Prophylaxis beyond 7 days does not reduce late seizures and should be stopped.
   • For supratentorial injuries
   • **Dose is not guideline-specified.** 500 mg IV BID is the common starting dose but PK data suggest >50% of TBI patients are subtherapeutic on it; 1000 mg IV BID is used at many centers. Confirm against your institutional protocol. [3][4][9][15]`,citation:[3,4,9,15],next:"bh-monitoring",summary:"BRIDGE not cure — needs definitive craniotomy"},{id:"bh-monitoring",type:"info",module:6,title:"Transport Monitoring",body:`**Monitoring During Transport:**

**Serial Neurologic Checks (q15 min):**
• GCS
• Pupil size and reactivity
• Motor response to commands

**Signs of Re-Expansion/Deterioration:**
• Declining GCS
• New or worsening anisocoria
• New seizure
• Cushing's triad (late sign)

**If Patient Deteriorates:**

1. **Brief Hyperventilation:**
   • EtCO₂ 30-35 mmHg
   • Maximum 5-10 minutes
   • Temporizing measure only

2. **Additional Osmotherapy:**
   • Mannitol 0.5 g/kg IV
   • Or hypertonic saline

3. **Notify Receiving Facility:**
   • May need OR on arrival
   • Update ETA and clinical status

**Documentation for Receiving Team:**
• Procedure performed
• Findings (hematoma type, amount drained)
• Complications
• Current medications
• GCS/pupil progression [3][4]`,citation:[3,4],next:"bh-documentation",summary:"GCS pupils q15min — hyperventilate only acute pupil changes"},{id:"bh-documentation",type:"info",module:6,title:"Documentation",body:`**Critical Documentation:**

**Pre-Procedure:**
• Time of injury (if known)
• GCS progression with times
• Pupil changes with times
• Herniation signs
• CT findings (if available)
• Time neurosurgery unavailable
• Medical management provided

**Consent/Indication:**
• Emergency procedure performed under implied consent
• Life-threatening emergency
• No neurosurgical alternative available
• Expected outcome without intervention: death

**Procedure:**
• Time of incision
• Location of burr hole(s)
• Equipment used
• Findings (EDH, SDH, volume estimate)
• Complications
• Hemostasis achieved

**Post-Procedure:**
• Neurologic response to decompression
• Current GCS and pupils
• Antibiotics given
• Transfer destination and ETA

**This documentation is critical for:**
• Medicolegal protection
• Receiving neurosurgeon
• Quality improvement [1]`,citation:[1],next:void 0,summary:"Document indication, herniation, procedure — medicolegal critical"}],c=["Indications","Anatomy","Equipment","Technique","Closure & Complications","Post-Procedure"],d=[{num:1,text:"Roberts JR, Hedges JR. Roberts and Hedges' Clinical Procedures in Emergency Medicine. 7th ed. Elsevier; 2018. Chapter 65: Skull Trephination."},{num:2,text:"WikEM. Burr Hole. https://wikem.org/wiki/Burr_hole. Accessed 2024."},{num:3,text:"Farkas J. Post-craniotomy care. IBCC/EMCrit. https://emcrit.org/ibcc/crani/. 2025."},{num:4,text:"Brain Trauma Foundation. Guidelines for the Management of Severe Traumatic Brain Injury. 4th ed. 2016."},{num:5,text:"LITFL. Procedure: Craniostomy. https://litfl.com/procedure-craniostomy-instructions/. 2024."},{num:6,text:'Springer. Emergency burr holes: "How to do it". Scand J Trauma Resusc Emerg Med. 2012;20:24.'},{num:7,text:"EMCrit. Intraosseous Device Burr Holes with Marc Grossman. https://emcrit.org/emcrit/burr-holes-craniotomy/. 2019."},{num:8,text:"Joint Trauma System. Emergency Life-Saving Cranial Procedures by Non-Neurosurgeons in the Deployed Setting. Clinical Practice Guideline ID 68. 10 June 2025. (Note: JTS CPG 30 and CPG 76 explicitly DISCOURAGE blind exploratory burr holes without imaging.)"},{num:9,text:"Szaflarski JP, et al. Prospective, randomized, single-blinded comparative trial of intravenous levetiracetam versus phenytoin for seizure prophylaxis. Neurocrit Care. 2010;12(2):165-172."},{num:10,text:"Cohen JE, Montero A, Israel ZH. Prognosis and clinical relevance of anisocoria-craniotomy latency for epidural hematoma in comatose patients. J Trauma. 1996;41(1):120-122. PMID 8676403. (n=21; the 70-90 min figure is the mean anisocoria-to-decompression latency in survivors, n=10.) See also Haselsberger 1988 (PMID 3354356, ~2 h), Sakas 1995 (PMID 7760198, ~3 h inflection, no survivors beyond ~6 h), Seelig NEJM 1981 (PMID 7231489, ~4 h)."},{num:11,text:"Helmy A, et al. Pupillary abnormalities and lesion lateralization in traumatic brain injury. Acta Neurochir Suppl. 2012. (49% no lateralizing lesion; 34% ipsilateral, 9% contralateral → ~79% concordance when a lateralized lesion exists.) See also Chesnut RM, et al., n=608: PPV of pupillary asymmetry for a surgical mass only 30%, rising to 43% for >3 mm asymmetry."},{num:12,text:'Carrasco-Moro R, et al. Kernohan-Woltman notch phenomenon: a systematic review of pooled cases (n=102). Clin Neurol Neurosurg. 2023. (Produces false-localizing IPSILATERAL hemiparesis; the pupil remains ipsilateral to the mass. No denominator-based incidence exists — the "15%" figure is unsourced.)'},{num:13,text:"Rohde V, Graf G, Hassler W. Complications of burr-hole craniostomy and closed-system drainage for chronic subdural hematomas. Neurosurg Rev. 2002;25(1-2):89-94. PMID 11954771. (20.5% surgical complications, 2.1% ICH, 2.1% empyema, 1.1% mortality.)"},{num:14,text:"Karolinska Institutet cohort. Complications after burr-hole evacuation of chronic subdural hematoma (n=2,655). 2025. PMID 39774663. (11% any complication, 3.9% moderate-severe, 1.4% empyema.)"},{num:15,text:"Frontera JA, et al. Guideline for Reversal and Prophylaxis in Neurocritical Care: seizure prophylaxis after TBI. Neurocrit Care. 2024;40(3):819-844. (Levetiracetam suggested over phenytoin — weak recommendation, low-quality evidence; duration ≤7 days.)"},{num:16,text:"Day JD, Tschabitscher M. Anatomic position of the asterion. Neurosurgery. 1998;42(1):198-199. PMID 9442525. (Asterion overlies the transverse-sigmoid sinus complex in the majority of hemispheres.)"}];export{b as BURR_HOLE_NODES,c as BURR_HOLE_MODULE_LABELS,a as BURR_HOLE_CRITICAL_ACTIONS,d as BURR_HOLE_CITATIONS};
