import"./shared-bhdkw3cb.js";var b=[{text:"Monocular vs binocular is the FIRST question - monocular diplopia is ocular, not neurologic",nodeId:"diplopia-start"},{text:"ALL CN III palsies need emergent CTA regardless of pupil status",nodeId:"diplopia-cn3-pupil"},{text:"Pupil-involving CN III + headache = PCommA aneurysm until proven otherwise",nodeId:"diplopia-red-flags"},{text:"ESR/CRP in ALL patients >50 years with new diplopia (GCA screen)",nodeId:"diplopia-gca"},{text:"If GCA is suspected with threatened vision, start steroids BEFORE biopsy",nodeId:"diplopia-gca"},{text:"Isolated CN VI can be false localizing sign of elevated ICP - check for papilledema",nodeId:"diplopia-cn6-start"},{text:"ALL children with CN VI palsy need emergent imaging",nodeId:"diplopia-cn6-peds"},{text:"Multiple CN palsies = cavernous sinus or orbital apex pathology",nodeId:"diplopia-red-flags"},{text:"Myasthenic crisis - respiratory weakness (FVC <1L or <15 mL/kg) or bulbar symptoms - requires ICU admission",nodeId:"diplopia-mg"}],c=[{id:"diplopia-start",type:"info",module:1,title:"Diplopia: Initial Approach",body:`**Double vision means seeing two of one thing. Vision loss is a different complaint.**

**THE FIRST QUESTION:**
"Does the double vision go away when you cover EITHER eye?"

| Type | Test Result | Significance |
|------|-------------|-------------|
| **Monocular** | Stays with the other eye covered | Ocular pathology - generally non-emergent |
| **Binocular** | Resolves when either eye covered | Ocular misalignment - needs neuro workup |

**Monocular Diplopia Causes:**
• Refractive error (improves with pinhole)
• Cataract
• Corneal irregularity (dry eye, keratoconus)
• Lens dislocation
• Macular pathology

**Binocular Diplopia:**
• The eyes are out of line: nerve, muscle, orbit, junction or brainstem
• Can be life-threatening (aneurysm, stroke, GCA)

[1][2][3][4]`,citation:[1,2,3,4],calculatorLinks:[{id:"diplopia-mono-vs-bino",label:"Mono vs Bino"}],next:"diplopia-classify",summary:"Cover one eye. Double vision that stays is ocular; double vision that goes away needs a neurologic workup"},{id:"diplopia-classify",type:"question",module:1,title:"Diplopia Type",body:`**Does the double vision resolve when EITHER eye is covered?**

[1][2][4]`,citation:[1,2,4],options:[{label:"Binocular: goes away with either eye covered",description:"Resolves when either eye covered - needs neuro workup",next:"diplopia-direction",urgency:"urgent"},{label:"Monocular: stays with the other eye covered",description:"Persists with one eye covered - ocular cause",next:"diplopia-monocular"}],summary:"Binocular goes away with either eye covered; monocular stays with the other eye covered"},{id:"diplopia-monocular",type:"info",module:1,title:"Monocular Diplopia",body:`**Monocular diplopia = ocular pathology, NOT neurologic emergency.**

**Common Causes:**
• **Refractive error** - improves with pinhole testing
• **Dry eye** - improves with lubricating drops
• **Cataract** - ghosting, halos
• **Corneal irregularity** - keratoconus, scarring
• **Lens subluxation** - trauma, Marfan syndrome
• **Macular pathology** - distortion, metamorphopsia

**Bedside Test:**
• **Pinhole test** - if diplopia resolves = refractive cause

**Disposition:**
• Generally non-emergent
• Outpatient ophthalmology referral
• Return if binocular symptoms develop

**Exception - Lens Dislocation:**
• Recent trauma + monocular diplopia
• May need urgent ophtho evaluation

[2][4][5]`,citation:[2,4,5],options:[{label:"Discharge criteria",next:"diplopia-dispo-mono"}],summary:"Monocular double vision is in that eye: pinhole and slit lamp, rarely an emergency"},{id:"diplopia-direction",type:"question",module:1,title:"Diplopia Direction",body:`**What direction is the diplopia?**

Ask: "Are the two images side-by-side (horizontal) or stacked (vertical)?"

[3][4]`,citation:[3,4],options:[{label:"Horizontal (side-by-side)",description:"Suggests CN III or CN VI palsy",next:"diplopia-horizontal"},{label:"Vertical (stacked)",description:"Suggests CN III or CN IV palsy",next:"diplopia-vertical"},{label:"Oblique/Diagonal",description:"May be CN III, IV, or multiple nerves",next:"diplopia-exam"},{label:"Variable/Fluctuating",description:"Consider myasthenia gravis",next:"diplopia-mg",urgency:"urgent"}],summary:"Side-by-side images point to CN VI or III; stacked images to CN IV or III"},{id:"diplopia-horizontal",type:"info",module:1,title:"Horizontal Diplopia",body:`**Horizontal diplopia suggests CN III or CN VI involvement.**

**Quick Localization:**

| Finding | Likely Nerve |
|---------|-------------|
| Cannot look OUTWARD (abduct) | **CN VI** |
| Cannot look INWARD (adduct) + ptosis | **CN III** |
| Cannot look INWARD only | INO (MLF lesion) |

**CN VI (Abducens):**
• Esotropia (eye turned in)
• Face turn toward affected side
• Diplopia worse at distance

**CN III (Oculomotor):**
• Eye "down and out"
• Ptosis
• +/- pupil dilation

**Proceed to detailed examination.**

[3][4][6][17]`,citation:[3,4,6,17],next:"diplopia-exam",summary:"Eye cannot turn out: CN VI. Cannot turn in with ptosis: CN III. Cannot turn in alone: INO"},{id:"diplopia-vertical",type:"info",module:1,title:"Vertical Diplopia",body:`**Vertical diplopia suggests CN III or CN IV involvement.**

**Quick Localization:**

| Finding | Likely Nerve |
|---------|-------------|
| Eye down and out + ptosis | **CN III** |
| Head tilt, hypertropia worse with adduction | **CN IV** |
| Thyroid history, proptosis | Thyroid eye disease |

**CN IV (Trochlear):**
• Superior oblique palsy
• Compensatory head tilt to opposite shoulder
• Hypertropia worse with:
  - Adduction (looking toward nose)
  - Ipsilateral head tilt

**CN III (Oculomotor):**
• "Down and out" position
• Usually has ptosis
• Check pupil!

**Proceed to detailed examination.**

[3][4][14][16]`,citation:[3,4,14,16],next:"diplopia-exam",summary:"Down and out with ptosis: CN III. Head tilt: CN IV. Proptosis: think thyroid eye disease"},{id:"diplopia-exam",type:"info",module:1,title:"Diplopia Examination",body:`**Systematic Diplopia Exam:**

**1. Pupil Assessment:**
• Size, reactivity, APD
• Dilated pupil + CN III findings = EMERGENT

**2. Extraocular Movements (H-pattern):**
• Test each direction of gaze
• Note which direction worsens diplopia
• Look for nystagmus

**3. Eyelid Examination:**
• Ptosis (CN III, MG, Horner)
• Lid lag (thyroid)
• Fatigable ptosis (MG)

**4. Cover-Uncover Test:**
• Patient fixates on target
• Cover one eye, observe movement when uncovered
• Movement to take up fixation = tropia

**5. Associated Findings:**
• Proptosis (orbital pathology)
• Facial sensation (V1/V2 - cavernous sinus)
• Horner syndrome (cavernous sinus)

**6. Fundoscopy:**
• Papilledema = elevated ICP

[3][4][15][16]`,citation:[3,4,15,16],calculatorLinks:[{id:"diplopia-exam-checklist",label:"Exam Checklist"}],next:"diplopia-identify-nerve",summary:"Examine pupils, eye movements, lids, cover test, orbit and discs"},{id:"diplopia-identify-nerve",type:"question",module:1,title:"Identify Affected Nerve",body:`**Based on examination, which pattern fits best?**

[3][4]`,citation:[3,4],options:[{label:'CN III - Eye "down and out", ptosis',description:"Oculomotor nerve palsy",next:"diplopia-cn3-start",urgency:"critical"},{label:"CN IV - Head tilt, vertical diplopia",description:"Trochlear nerve palsy",next:"diplopia-cn4-start"},{label:"CN VI - Cannot abduct eye",description:"Abducens nerve palsy",next:"diplopia-cn6-start",urgency:"urgent"},{label:"Multiple CN Palsies",description:"More than one nerve involved",next:"diplopia-multiple",urgency:"critical"},{label:"INO - Adduction deficit + contralateral nystagmus",description:"Internuclear ophthalmoplegia",next:"diplopia-ino",urgency:"critical"},{label:"Fluctuating/Fatigable",description:"Consider myasthenia gravis",next:"diplopia-mg",urgency:"urgent"}],summary:"Match the exam to one nerve, several nerves, INO or myasthenia"},{id:"diplopia-cn3-start",images:[{src:"images/vision/cn3.jpg",alt:"Right third nerve palsy: the right eye rests out and slightly down with a large pupil, lid held up.",caption:"Right third nerve palsy"}],type:"info",module:2,title:"CN III Palsy Overview",body:`**CN III (Oculomotor) controls most eye movement + pupil.**

**CN III Functions:**
• Superior rectus (upgaze)
• Inferior rectus (downgaze)
• Medial rectus (adduction)
• Inferior oblique (upgaze in adduction)
• Levator palpebrae (lid elevation)
• **Pupillary constriction**

**Complete CN III Palsy:**
• **"Down and out"** eye position
• **Ptosis** (complete)
• **Dilated pupil** (if pupil-involving)
• Loss of accommodation

**⚠️ CRITICAL DISTINCTION:**

| | Pupil-INVOLVING | Pupil-SPARING |
|---|-----------------|---------------|
| Pupil | Fixed, dilated | Normal, reactive |
| Classic cause | **Compressive (aneurysm)** | Microvascular |
| Urgency | **EMERGENT** | Urgent |

**BUT: This "rule" is NOT absolute!**

[6][7][8][13]`,citation:[6,7,8,13],next:"diplopia-cn3-pupil",summary:"Down and out eye with ptosis is a third nerve palsy; check the pupil"},{id:"diplopia-cn3-pupil",type:"info",module:2,title:"The Pupil in CN III Palsy",body:`**Why the Pupil Matters:**

**Anatomy:**
• Pupillomotor fibers run on the **dorsomedial surface** of CN III
• External compression (aneurysm) affects these fibers FIRST
• Ischemia (diabetes) affects internal fibers, sparing peripheral pupillomotor fibers

**The "Rule of the Pupil" - And Its Limitations:**

✅ **Classical Teaching:**
• Pupil-involving = compressive (aneurysm)
• Pupil-sparing = microvascular (safe)

⚠️ **CRITICAL CAVEATS:**
• Up to **38% of ischemic (microvascular) CN III** involves the pupil — usually mild (<1 mm anisocoria) with some residual reactivity
• Up to **36% of compressive lesions** are initially pupil-sparing
• Pupil involvement may be **delayed 5-7 days** in an evolving aneurysm (recheck pupil at 24-48h)

**BOTTOM LINE:**

⚠️ **ALL acute CN III palsies require emergent CTA regardless of pupil status.**

**PCommA aneurysm rupture carries 50% mortality.**

[6][7][8][10][12]`,citation:[6,7,8,10,12],calculatorLinks:[{id:"diplopia-cn3-risk",label:"CN III Risk"}],next:"diplopia-cn3-workup",summary:"Every acute third nerve palsy needs a CT angiogram now, whatever the pupil"},{id:"diplopia-cn3-workup",type:"info",module:2,title:"CN III Palsy Workup",body:`**Emergent Workup for ALL CN III Palsies:**

**Imaging:**

| Test | When | Note |
|------|------|------|
| **CTA Head** | ALL CN III palsies | 97% sensitive, 98% specific per patient for aneurysm [9] |
| MRI/MRA | CTA negative, high suspicion | Better for small lesions |
| DSA (catheter angio) | CTA/MRA negative, very high suspicion | Gold standard (~1% stroke risk) |

CTA is less accurate for aneurysms 4 mm or smaller [9].

**Labs:**
• Glucose, HbA1c (if microvascular suspected after negative imaging)
• **ESR/CRP if age >50** (GCA screen)

**If CTA NEGATIVE:**
• Age >50 with vascular risk factors → can observe closely
• Age <50 OR no vascular risk factors → MRI/MRA
• Pupil involvement → MRI/MRA, consider DSA
• Any progression → repeat imaging

[6][9][10][11][43]`,citation:[6,9,10,11,43],next:"diplopia-cn3-disposition",summary:"CT angiogram of the head now; MRI or catheter angiogram if negative and still worried"},{id:"diplopia-cn3-disposition",type:"question",module:2,title:"CN III Palsy Disposition",body:`**What did imaging show?**

[6][9][11]`,citation:[6,9,11],options:[{label:"Aneurysm Found",description:"Emergent neurosurgery consult",next:"diplopia-cn3-aneurysm",urgency:"critical"},{label:"CTA Negative, Pupil-Sparing, Age >50, Vascular RF",description:"Likely microvascular - can observe",next:"diplopia-cn3-microvascular"},{label:"CTA Negative but High Concern",description:"Pupil-involving, young patient, or no vascular RF",next:"diplopia-cn3-further",urgency:"urgent"},{label:"Other Pathology Found",description:"Mass, stroke, inflammation",next:"diplopia-cn3-other",urgency:"critical"}],summary:"Choose by what imaging showed and how worried you remain"},{id:"diplopia-cn3-aneurysm",type:"info",module:2,title:"PCommA Aneurysm Found",body:`**⚠️ NEUROSURGICAL EMERGENCY ⚠️**

**Immediate Actions:**
1. **Emergent neurosurgery consultation**
2. Admit to ICU/neuro unit
3. BP control (avoid hypertension)
4. Aneurysm precautions:
   - Bed rest
   - Quiet environment
   - Stool softeners
   - Pain control
   - Avoid Valsalva
5. NPO for likely intervention

**Treatment Options:**
• **Endovascular coiling** (preferred for most PCommA aneurysms)
• **Surgical clipping**

**Timing:**
• Unruptured symptomatic aneurysm: Urgent treatment within 24-72 hours
• SAH: Emergent treatment

**Prognosis:**
• Untreated PCommA aneurysm rupture: **50% mortality**
• CN III recovery after treatment: Variable (better if treated early)

[11][12]`,citation:[11,12],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Call neurosurgery now and admit to intensive care"},{id:"diplopia-cn3-microvascular",type:"info",module:2,title:"Microvascular CN III Palsy",body:`**Likely Microvascular ("Diabetic") CN III Palsy:**

**Criteria for Microvascular Diagnosis:**
✅ Age >50
✅ Vascular risk factors (DM, HTN, hyperlipidemia)
✅ Pupil-sparing
✅ No other neurological findings
✅ Negative CTA

**Natural History:**
• Spontaneous improvement: 2-3 months
• Full recovery: 3-6 months
• If no improvement by 3 months: Re-image

**Discharge with:**
• Close ophthalmology follow-up (1-2 weeks)
• Strict return precautions
• Diabetes/HTN optimization

**Return Precautions:**
⚠️ Pupil becomes involved
⚠️ Symptoms progress
⚠️ New headache
⚠️ New neurological symptoms
⚠️ No improvement by 2-3 months

**Document:** "Diagnosis of exclusion after negative imaging."

[3][6][7]`,citation:[3,6,7],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Only after negative imaging: recheck in 1 to 2 weeks, expect recovery in months"},{id:"diplopia-cn3-further",type:"info",module:2,title:"CN III - Further Workup",body:`**CTA Negative but Concerning Features:**

**Consider Further Imaging:**
• **MRI/MRA with contrast** + thin cuts through cavernous sinus
• Steady-state sequences (FIESTA/CISS) for small nerve lesions
• If still negative and high suspicion: **DSA (catheter angiography)**

**Indications for Additional Imaging:**
• Pupil involvement
• Age <50
• No vascular risk factors
• Progressive symptoms
• Pain (especially severe)
• Any other neurological findings

**If All Imaging Negative:**
• Consider admission for observation
• Serial exams for progression
• MG workup if features suggest
• Repeat imaging in 1-2 weeks if symptoms progress

**Disposition:**
• Admit if high concern or unable to ensure close follow-up
• Neurology consultation recommended

[10][11][13]`,citation:[10,11,13],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Negative CT angiogram but still worried: MRI and MRA, then catheter angiogram"},{id:"diplopia-cn3-other",type:"info",module:2,title:"CN III - Other Pathology",body:`**Other Causes of CN III Palsy Found on Imaging:**

**Mass/Tumor:**
• Meningioma, pituitary adenoma, metastasis
• Neurosurgery/neuro-oncology consult
• Admission for workup

**Stroke/Infarct:**
• Midbrain infarct (Weber syndrome, Benedikt syndrome)
• Stroke workup protocol
• Neurology admission

**Cavernous Sinus Pathology:**
• Thrombosis, fistula, mass
• Often multiple CN involvement
• See cavernous sinus section

**Inflammation:**
• Tolosa-Hunt syndrome
• Sarcoidosis
• May need LP, inflammatory workup
• Responds to steroids

**Infection:**
• Mucormycosis (diabetic, immunocompromised)
• Herpes zoster ophthalmicus
• Urgent infectious disease/ophthalmology consult

[6][30][34][35]`,citation:[6,30,34,35],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Mass, stroke, inflammation or infection: admit to the matching service"},{id:"diplopia-cn4-start",images:[{src:"images/vision/cn4.jpg",alt:"Right fourth nerve palsy: head tilted to the left.",caption:"Right fourth nerve palsy"}],type:"info",module:3,title:"CN IV Palsy Overview",body:`**CN IV (Trochlear) - Superior Oblique Muscle**

**Unique Features:**
• Longest intracranial course of any CN
• Only CN that exits dorsally from brainstem
• Only CN that crosses to supply contralateral muscle
• **Most vulnerable to trauma**

**Function:**
• Depression in adduction (looking down and in)
• Intorsion (rotates top of eye toward nose)

**Clinical Presentation:**
• **Vertical diplopia** (images stacked)
• **Compensatory head tilt** to opposite shoulder
• Trouble reading, going downstairs
• Hypertropia (affected eye higher)

**Common Causes:**
1. **Trauma** - most common acquired cause
2. **Microvascular** - diabetes, HTN
3. **Congenital** - decompensated childhood palsy
4. Mass lesion (rare)

[3][14][16]`,citation:[3,14,16],next:"diplopia-cn4-exam",summary:"Vertical double vision with a head tilt; trauma is the most common acquired cause"},{id:"diplopia-cn4-exam",type:"info",module:3,title:"Parks-Bielschowsky 3-Step Test",body:`**Parks-Bielschowsky 3-Step Test for CN IV Palsy:**

**Purpose:** Isolate the weak muscle in vertical diplopia

**Step 1: Which eye is higher (hypertropic)?**
• Right hypertropia = problem with RIGHT SO or LEFT IR
• Left hypertropia = problem with LEFT SO or RIGHT IR

**Step 2: Does hypertropia worsen in R or L gaze?**
• Worse in LEFT gaze = SO of higher eye OR IR of lower eye
• Worse in RIGHT gaze = SO of lower eye OR IR of higher eye

**Step 3: Bielschowsky Head Tilt Test**
• Tilt head to RIGHT then LEFT shoulder
• Hypertropia worse with tilt to ONE side
• Worse with tilt TOWARD higher eye = SO palsy of that eye

**Example: Right CN IV Palsy**
✓ Right hypertropia
✓ Worse in LEFT gaze
✓ Worse with RIGHT head tilt

**Limit:** the full three-step test missed 30% of superior oblique palsies proven on MRI [49]. A negative test does not exclude one.

[15][16][49]`,citation:[15,16,49],calculatorLinks:[{id:"diplopia-3step",label:"3-Step Test"}],next:"diplopia-cn4-workup",summary:"Higher eye, worse gaze, worse head tilt: a negative test does not exclude CN IV palsy"},{id:"diplopia-cn4-workup",type:"info",module:3,title:"CN IV Palsy Workup",body:`**CN IV Palsy Workup:**

**History:**
• Recent head trauma? (even minor)
• Old photos showing head tilt? (suggests congenital)
• Vascular risk factors?

**When to Image:**

| Scenario | Imaging |
|----------|--------|
| Trauma history | CT head |
| Age >50 + vascular RF + isolated | Can observe, image if no improvement 2-3 months |
| Age <50 OR no vascular RF | MRI with contrast |
| Progressive or bilateral | MRI with contrast |
| Other neurological findings | MRI with contrast |

**Labs:**
• ESR/CRP if age >50 (GCA screen)
• Glucose, HbA1c if suspected microvascular

**Bilateral CN IV Palsy Features:**
• Alternating hypertropia (switches with gaze)
• Positive Bielschowsky to BOTH shoulders
• Large V-pattern esotropia
• Common after trauma (contrecoup injury)

[14][16][43]`,citation:[14,16,43],next:"diplopia-cn4-disposition",summary:"CT after trauma; MRI if under 50, no vascular risk, progressive or bilateral"},{id:"diplopia-cn4-disposition",type:"info",module:3,title:"CN IV Palsy Disposition",body:`**CN IV Palsy Disposition:**

**Can Discharge with Outpatient Follow-up:**
• Isolated CN IV palsy
• Clear trauma history OR age >50 with vascular RF
• No other neurological findings
• Reliable follow-up

**Follow-up:**
• Ophthalmology/neuro-ophthalmology 1-2 weeks
• If no improvement by 3 months: MRI

**Admit/Emergent Workup if:**
• Progressive symptoms
• Bilateral involvement (unless clearly traumatic)
• Other CN involvement
• Papilledema
• Associated neurological findings

**Symptomatic Treatment:**
• Prism glasses (ophthalmology prescribes)
• Patching one eye for temporary relief
• Botulinum toxin (specialist)
• Surgery if persistent (>6-12 months)

**Prognosis:**
• Traumatic: Often improves over 6-12 months
• Microvascular: Usually resolves 2-3 months

[3][5][14]`,citation:[3,5,14],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Isolated palsy with a clear cause can go home with ophthalmology follow-up"},{id:"diplopia-cn6-start",images:[{src:"images/vision/cn6.jpg",alt:"Right sixth nerve palsy on right gaze: the right eye does not move out.",caption:"Right sixth nerve palsy"}],type:"info",module:4,title:"CN VI Palsy Overview",body:`**CN VI (Abducens) - Lateral Rectus Muscle**

**Function:**
• Abduction ONLY (looking outward)

**Clinical Presentation:**
• **Horizontal diplopia** (worse at distance)
• **Esotropia** - affected eye turned IN
• Cannot abduct affected eye past midline
• **Face turn toward affected side** (to minimize diplopia)

**Unique Feature - False Localizing Sign:**
• CN VI has the **longest intracranial course**
• Tethered at Dorello's canal (petrous apex)
• **Stretched by downward brainstem displacement**
• Can be "false localizing sign" of elevated ICP

**⚠️ Always check for papilledema in isolated CN VI palsy!**

**Common Causes:**
1. Microvascular (most common in adults)
2. **Elevated ICP** (check fundoscopy!)
3. Trauma
4. Tumor
5. Infection/inflammation

[17][19][21]`,citation:[17,19,21],next:"diplopia-cn6-workup",summary:"Eye cannot turn out. Look for papilledema every time"},{id:"diplopia-cn6-workup",type:"info",module:4,title:"CN VI Palsy Workup",body:`**CN VI Palsy Workup:**

**Critical Step - Fundoscopy:**
• **Papilledema?** → Emergent imaging for elevated ICP
• Sixth nerve palsy occurs in about 14% of IIH patients [50]

**Imaging Based on Risk:**

| Patient | Recommendation |
|---------|---------------|
| Age >50, vascular RF, isolated, no papilledema | Can observe; image if no improvement 2-3 months |
| Age <50 | MRI with contrast |
| No vascular risk factors | MRI with contrast |
| **ALL children** | **Emergent MRI** (higher malignancy risk) |
| Papilledema present | **Emergent CT/MRI** |
| Other CN involvement | MRI with contrast |
| Progressive or bilateral | MRI with contrast |

**Labs:**
• **ESR/CRP if age >50** (GCA screen)
• Glucose, HbA1c
• LP (if papilledema to measure opening pressure)

[17][18][20][21][43][50]`,citation:[17,18,20,21,43,50],next:"diplopia-cn6-disposition",summary:"Papilledema, a child, or no vascular risk: image now"},{id:"diplopia-cn6-disposition",type:"question",module:4,title:"CN VI Palsy Findings",body:`**What did evaluation reveal?**

[17][18][20]`,citation:[17,18,20],options:[{label:"Papilledema Present",description:"Elevated ICP - emergent workup",next:"diplopia-cn6-icp",urgency:"critical"},{label:"Child with CN VI Palsy",description:"Emergent imaging needed",next:"diplopia-cn6-peds",urgency:"critical"},{label:"Adult, No Papilledema, Vascular RF",description:"Likely microvascular",next:"diplopia-cn6-microvascular"},{label:"Pathology Found on Imaging",description:"Mass, stroke, or other lesion",next:"diplopia-cn6-pathology",urgency:"critical"}],summary:"Choose by papilledema, age and imaging"},{id:"diplopia-cn6-icp",type:"info",module:4,title:"CN VI + Elevated ICP",body:`**⚠️ CN VI Palsy with Elevated ICP ⚠️**

**CN VI is a FALSE LOCALIZING SIGN:**
• Does NOT indicate where the lesion is
• Indicates elevated ICP from any cause

**Emergent Workup:**
1. **CT Head** - mass, hydrocephalus, hemorrhage
2. **MRV** if CT negative - venous sinus thrombosis
3. **LP with opening pressure** (after imaging) - IIH

**Common Causes:**
• Brain tumor
• Hydrocephalus
• Idiopathic intracranial hypertension (IIH)
• Cerebral venous thrombosis
• Post-LP (low pressure can also cause!)

**IIH (Pseudotumor Cerebri):**
• Typically young, obese females
• Headache, pulsatile tinnitus, transient visual obscurations
• Opening pressure >25 cm H2O
• Treatment: Acetazolamide, weight loss, +/- shunt

**Disposition:** Admit for workup and management

[20][21][22][33]`,citation:[20,21,22,33],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Image the brain and veins first, then measure opening pressure; admit"},{id:"diplopia-cn6-peds",type:"info",module:4,title:"Pediatric CN VI Palsy",body:`**⚠️ ALL Children with CN VI Palsy Need Emergent Imaging ⚠️**

**Why Children Are Different:**
• Higher prevalence of intracranial pathology
• Posterior fossa tumors more common
• Cannot rely on "microvascular" diagnosis

**Common Pediatric Causes:**
• **Brain tumor** (especially posterior fossa)
• Elevated ICP
• Infection (meningitis, mastoiditis - Gradenigo syndrome)
• Trauma
• Post-viral inflammation

**Gradenigo Syndrome:**
• Otitis media → petrous apicitis
• Triad: CN VI palsy + V1 pain + ear infection
• Emergent ENT consultation

**Workup:**
• MRI with contrast (preferred)
• CT if MRI not available
• Consider LP if infectious concern

**Disposition:**
• Admit for workup
• Pediatric neurology/neurosurgery consult
• Ophthalmology consultation

[17][19][23]`,citation:[17,19,23],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Every child with a sixth nerve palsy needs emergent imaging"},{id:"diplopia-cn6-microvascular",type:"info",module:4,title:"Microvascular CN VI Palsy",body:`**Likely Microvascular CN VI Palsy:**

**Criteria:**
✅ Age >50
✅ Vascular risk factors (DM, HTN)
✅ Isolated CN VI (no other CN involvement)
✅ No papilledema
✅ No other neurological findings

**Natural History:**
• Spontaneous improvement: 2-3 months
• Full recovery expected in most cases
• If no improvement by 3 months: MRI

**Discharge with:**
• Ophthalmology follow-up 2-4 weeks
• Strict return precautions
• DM/HTN optimization

**Return Precautions:**
⚠️ New headache
⚠️ Vision changes
⚠️ Other CN involvement
⚠️ No improvement by 2-3 months
⚠️ Symptoms progress

**Symptomatic Treatment:**
• Prism glasses
• Patching affected eye for relief
• Head turn toward affected side

[3][5][17][18]`,citation:[3,5,17,18],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Isolated palsy with vascular risk: follow up, MRI if no better by 3 months"},{id:"diplopia-cn6-pathology",type:"info",module:4,title:"CN VI - Pathology Found",body:`**CN VI Palsy - Pathology Identified:**

**Mass/Tumor:**
• Nasopharyngeal carcinoma (invades skull base)
• Chordoma, meningioma
• Metastasis
• Neurosurgery/neuro-oncology consult

**Stroke:**
• Pontine infarct
• Usually has other findings (facial weakness, ataxia)
• Stroke workup protocol

**Cerebral Venous Thrombosis:**
• Headache, papilledema, CN VI
• MRV confirms diagnosis
• Anticoagulation

**Inflammatory:**
• Sarcoidosis
• Tolosa-Hunt
• May respond to steroids

**Infectious:**
• Mastoiditis → Gradenigo syndrome
• Skull base osteomyelitis
• Meningitis
• Lyme disease (endemic areas)

**Disposition:** Based on pathology - most require admission

[17][19][23][33]`,citation:[17,19,23,33],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Treat the cause found; most need admission"},{id:"diplopia-ino",images:[{src:"images/vision/ino.jpg",alt:"Right internuclear ophthalmoplegia on left gaze: the right eye does not move in.",caption:"Right internuclear ophthalmoplegia"}],type:"info",module:5,title:"Internuclear Ophthalmoplegia (INO)",body:`**INO - Medial Longitudinal Fasciculus Lesion**

**Anatomy:**
• MLF connects CN VI nucleus to contralateral CN III nucleus
• Coordinates conjugate horizontal gaze

**Clinical Findings:**
• **Impaired ADDUCTION** of ipsilateral eye
• **Nystagmus of ABDUCTING** (contralateral) eye
• Convergence usually preserved (different pathway)
• Name INO by side with impaired adduction

**Example - Left INO:**
• Looking RIGHT: Left eye cannot adduct, right eye has nystagmus
• Convergence: Both eyes can adduct

**Etiology by Age:**

| Age | Most Likely Cause | Laterality |
|-----|-------------------|------------|
| Young | **Multiple Sclerosis** | Often bilateral |
| Older | **Stroke** | Usually unilateral |

**Stats:**
• ~33% MS, ~33% stroke
• INO is found in about 24 to 34% of MS patients [51][52]
• Most common ocular movement abnormality in MS

[24][25][26][27][51][52]`,citation:[24,25,26,27,51,52],next:"diplopia-ino-workup",summary:"One eye cannot turn in and the other jerks: think MS if young, stroke if older"},{id:"diplopia-ino-workup",type:"info",module:5,title:"INO Workup & Disposition",body:`**INO Workup:**

**Imaging:**
• **MRI with DWI** is gold standard
• Proton density sequences best for MLF lesions
• Fine overlapping cuts (lesions can be small)
• CT often misses posterior fossa lesions

**CT/CTA Sensitivity for Posterior Stroke:** Only **10-41%**

**Differentiating MS vs Stroke:**

| Feature | MS | Stroke |
|---------|-----|--------|
| Age | Young | Older |
| Bilateral | Common | Rare |
| Onset | Variable | Acute |
| Other demyelination | Present | Absent |

**If Stroke Suspected:**
• Full stroke workup
• May benefit from thrombolysis if within window
• Neurology admission

**If MS Suspected:**
• Full MRI brain and spine
• Neurology referral
• Consider LP for oligoclonal bands

**Prognosis:**
• ~50% resolve within 1 year
• MS/inflammatory: Better recovery
• Stroke: Less favorable

[24][26][28][29]`,citation:[24,26,28,29],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"MRI with diffusion; CT often misses the lesion"},{id:"diplopia-multiple",type:"info",module:5,title:"Multiple Cranial Nerve Palsies",body:`**⚠️ Multiple CN Palsies = Localize the Lesion ⚠️**

**Cavernous Sinus Syndrome:**
• CN III, IV, V1, V2, VI pass through
• +/- Horner syndrome (sympathetics)
• Causes:
  - **Thrombosis** (septic or aseptic)
  - Carotid-cavernous fistula
  - Tumor (meningioma, pituitary)
  - Tolosa-Hunt (inflammatory)

**Orbital Apex Syndrome:**
• Cavernous sinus nerves PLUS **CN II (optic nerve)**
• Vision loss differentiates from cavernous sinus
• Causes: Infection, tumor, inflammation

**Superior Orbital Fissure Syndrome:**
• CN III, IV, V1, VI
• NO vision loss (CN II spared)
• Similar to cavernous sinus but more anterior

**Workup:**
• MRI/MRA with attention to cavernous sinus
• CTV/MRV if thrombosis suspected
• ESR/CRP
• Consider LP

**Disposition:** Admit for workup

[30][31][33][35]`,citation:[30,31,33,35],calculatorLinks:[{id:"diplopia-localize",label:"Localize Lesion"}],next:"diplopia-cavernous",summary:"Several nerves point to the cavernous sinus or orbital apex: image and admit"},{id:"diplopia-cavernous",type:"info",module:5,title:"Cavernous Sinus Thrombosis",body:`**Cavernous Sinus Thrombosis - Can't Miss!**

**Clinical Presentation:**
• **Fever** (50-90%)
• **Headache** (50-90%)
• Periorbital swelling, chemosis
• Proptosis
• Multiple CN palsies (III, IV, V1, V2, VI)
• May have Horner syndrome
• Can become bilateral (intercavernous sinuses)

**Causes:**
• **Septic:** Sinusitis, orbital cellulitis, dental infection
• **Aseptic:** Hypercoagulable state, OCP, pregnancy, malignancy

**Workup:**
• CT venography (specific but insensitive)
• MR venography if CTV negative
• Blood cultures
• Source identification (sinus CT, dental evaluation)

**Treatment:**
• Broad-spectrum antibiotics if septic
• Anticoagulation (controversial but often used)
• Source control (drain abscess, treat sinusitis)

**Mortality:** 20-30% even with treatment

[31][32][33]

**Related:** diabetes, ketoacidosis or immunocompromise, open [Mucormycosis](#/tree/mucormycosis).`,citation:[31,32,33],treatment:{firstLine:{drug:"Vancomycin + Ceftriaxone + Metronidazole",dose:"Vanc 25-30 mg/kg load, Ceftriaxone 2g, Metronidazole 500mg",route:"IV",frequency:"Vanc per levels, Ceftriaxone q12h, Metro q8h",duration:"4-6 weeks",notes:"Cover Staph (including MRSA), Strep, anaerobes from dental/sinus sources."},monitoring:"Serial imaging, inflammatory markers, clinical improvement. ID and ophthalmology consults."},options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Fever, proptosis and several nerves: antibiotics, venography, source control"},{id:"diplopia-mg",type:"info",module:5,title:"Myasthenia Gravis",body:`**Myasthenia Gravis - Fluctuating Diplopia:**

**Key Features:**
• **Fluctuating** ptosis and diplopia
• **Fatigable** weakness (worse with sustained use)
• **Worse in evening** or with fatigue
• >50% present with isolated ocular symptoms initially

**Bedside Tests:**

**Ice Pack Test:**
1. Apply ice pack to closed eyelid for 2-5 minutes
2. Positive: Ptosis improves ≥2mm
3. **Sensitivity ~77%, Specificity ~98%**; sensitivity drops in complete or very mild ptosis — a negative test does NOT exclude MG
4. Cold inhibits acetylcholinesterase

**Sustained Upgaze Test:**
• Have patient look up for 60 seconds
• Positive: Ptosis worsens or develops

**Confirmatory Testing:**
• AChR antibodies: 50-70% sensitive in ocular MG
• Single fiber EMG: ~95% sensitive
• Anti-MuSK antibodies if AChR negative

**⚠️ Red Flag - Myasthenic Crisis:**
• Respiratory weakness (FVC <1L or <15 mL/kg)
• Bulbar symptoms (dysphagia, dysarthria)
• Requires ICU admission

[36][37][38][39]`,citation:[36,37,38,39],next:"diplopia-mg-disposition",summary:"Fatigable ptosis and double vision with normal pupils: think myasthenia, check breathing"},{id:"diplopia-mg-disposition",type:"info",module:5,title:"MG Disposition",body:`**Myasthenia Gravis Disposition:**

**Admit if ANY of:**
• Respiratory symptoms (SOB, weak cough)
• FVC <1L or declining
• Bulbar symptoms (dysphagia, voice changes)
• New diagnosis with moderate-severe symptoms
• Unable to maintain nutrition/hydration

**Discharge if:**
• Isolated mild ocular symptoms
• No respiratory/bulbar involvement
• Reliable neurology follow-up within days

**Avoid These Medications in MG:**
• Aminoglycosides
• Fluoroquinolones
• Beta-blockers
• Magnesium
• Botulinum toxin
• Many others - check before prescribing!

**Outpatient Follow-up:**
• Neurology referral (urgent)
• AChR antibody testing
• CT chest (thymoma screen)
• Ophthalmology for symptom management

**Treatment:** Pyridostigmine, steroids (specialist decision)

[39][40]`,citation:[39,40],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Admit for any breathing or swallowing weakness"},{id:"diplopia-red-flags",type:"info",module:6,title:"Diplopia Red Flags",body:`**⚠️ EMERGENT Red Flags in Diplopia ⚠️**

| Finding | Concern |
|---------|--------|
| **Pupil involvement + CN III** | PCommA aneurysm |
| **Pain + CN III palsy** | Aneurysm, cavernous sinus |
| **Thunderclap headache** | SAH |
| **Progressive symptoms** | Compressive lesion |
| **Multiple CN palsies** | Cavernous sinus, orbital apex |
| **Proptosis** | Mass, CST, CCF |
| **Papilledema** | Elevated ICP |
| **Associated neuro deficits** | Brainstem stroke |
| **V1/V2 sensory loss** | Cavernous sinus |
| **Fever + eye findings** | Septic CST |
| **Child with CN VI palsy** | Tumor until proven otherwise |

**"Dangerous Ds" of Posterior Stroke:**
• **D**iplopia
• **D**ysarthria
• **D**ysphagia
• **D**ysmetria
• **D**ystaxia

**[Posterior strokes](#/tree/basilar-occlusion) missed 2-3x more often than anterior!**

[1][3][29][30][31]`,citation:[1,3,29,30,31],next:"diplopia-gca",summary:"Pain, a big pupil, several nerves, fever or other deficits mean emergent imaging"},{id:"diplopia-gca",type:"info",module:6,title:"Giant Cell Arteritis Screen",body:`**GCA Screen - ALL Patients >50 with New Diplopia**

**Why It Matters:**
• Can cause permanent vision loss (AAION)
• Diplopia is a presenting feature (LR+ 3.4)
• Treatable if caught early

**Clinical Features:**
• Age >50 (mean age 70)
• New headache (often temporal)
• Scalp tenderness
• Jaw claudication (highly specific)
• Polymyalgia rheumatica symptoms
• Constitutional symptoms (fever, weight loss)

**Labs:**
• **ESR:** Typically >50 (often >100)
• **CRP:** More sensitive than ESR (about 87% vs 84% of biopsy-positive patients) [43]
• **Both normal:** Only 4% of GCA patients

**⚠️ Normal ESR/CRP does NOT exclude GCA**

**If GCA Suspected with Vision Threatened:**
• **Start steroids BEFORE biopsy**
• IV Methylprednisolone 500-1000mg daily x 3 days
• OR Prednisone 1mg/kg/day if IV unavailable
• Urgent temporal artery biopsy (within 2 weeks)
• Ophthalmology consult

[41][42][43][44][45][46][47]`,citation:[41,42,43,44,45,46,47],treatment:{firstLine:{drug:"Methylprednisolone",dose:"500-1000 mg",route:"IV",frequency:"Daily",duration:"3 days, then oral prednisone",notes:"For GCA with threatened vision. Do NOT delay for biopsy."},alternative:{drug:"Prednisone",dose:"1 mg/kg/day",route:"PO",frequency:"Daily",duration:"Taper over months (rheumatology guides)",notes:"If IV unavailable. Start immediately if vision threatened."},monitoring:"ESR/CRP weekly initially. Symptom response. Vision checks. Arrange temporal artery biopsy within 2 weeks."},next:"diplopia-disposition",summary:"Over 50 with new double vision: ESR, CRP and platelets; steroids before biopsy if vision is threatened"},{id:"diplopia-disposition",type:"question",module:6,title:"Final Disposition",body:`**Based on evaluation, what is the disposition?**

[1][3][29]`,citation:[1,3,29],options:[{label:"Admit - Emergent Pathology",description:"Aneurysm, stroke, CST, mass, MG crisis",next:"diplopia-dispo-admit",urgency:"critical"},{label:"Discharge - Monocular Diplopia",description:"Ocular cause, outpatient ophthalmology",next:"diplopia-dispo-mono"},{label:"Discharge - Likely Microvascular",description:"Age >50, vascular RF, isolated palsy, negative imaging",next:"diplopia-dispo-micro"},{label:"Discharge - Needs Close Follow-up",description:"Stable but requires urgent outpatient workup",next:"diplopia-dispo-followup",urgency:"urgent"}],summary:"Any third nerve palsy gets a CT angiogram; admit aneurysm, stroke, clot or weak breathing"},{id:"diplopia-dispo-admit",type:"info",module:6,title:"Admit for Diplopia",body:`**Admission Indications:**

**Definite Admit:**
• Aneurysm identified
• Acute stroke
• Cavernous sinus thrombosis
• Intracranial mass
• MG with respiratory/bulbar symptoms
• GCA with threatened vision
• Multiple CN palsies with unknown etiology
• Elevated ICP

**Consider Admit:**
• Unable to ensure close follow-up
• Progressing symptoms
• Uncertain diagnosis with high concern
• New MG diagnosis
• Suspected Wernicke encephalopathy

**Consultations:**
• Neurology (most cases)
• Neurosurgery (aneurysm, mass)
• Ophthalmology
• Infectious disease (if infection suspected)

**Documentation:**
• Detailed neuro exam
• Pupil assessment
• Fundoscopy findings
• Imaging results
• Consultations obtained

[1][29][39][45][48]`,citation:[1,29,39,45,48],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Admit dangerous causes and anything progressing or unexplained"},{id:"diplopia-dispo-mono",type:"info",module:6,title:"Discharge - Monocular",body:`**Discharge for Monocular Diplopia:**

**This is NOT a neurologic emergency.**

**Outpatient Referral:**
• Ophthalmology (routine, within 1-2 weeks)
• Optometry for refraction if suspected

**Common Causes:**
• Refractive error (most common)
• Dry eye
• Cataract
• Corneal irregularity

**Patient Instructions:**
• Artificial tears for dry eye
• Follow up with ophthalmologist
• Return if: develops into binocular diplopia, new neurological symptoms

**Documentation:**
• Confirmed monocular (persists with one eye covered)
• Improved with pinhole (if refractive)
• Normal neurological exam
• Appropriate follow-up arranged

[2][4][5]`,citation:[2,4,5],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Home with ophthalmology follow-up in 1 to 2 weeks"},{id:"diplopia-dispo-micro",type:"info",module:6,title:"Discharge - Microvascular",body:`**Discharge for Likely Microvascular Palsy:**

**Criteria Met:**
✅ Age >50
✅ Vascular risk factors (DM, HTN)
✅ Isolated single CN palsy
✅ Pupil-sparing (if CN III)
✅ No papilledema
✅ Negative imaging (CTA for CN III)
✅ No other neurological findings

**Follow-up:**
• Ophthalmology/neuro-ophthalmology: 1-2 weeks
• PCP for diabetes/HTN optimization

**Return Precautions:**
⚠️ Pupil becomes involved
⚠️ Symptoms progress or spread
⚠️ New headache
⚠️ No improvement by 2-3 months
⚠️ Any new neurological symptoms

**Expected Course:**
• Improvement: 2-3 months
• If no improvement by 3 months: MRI

**Documentation:**
• "Diagnosis of exclusion after appropriate workup"
• Return precautions given
• Follow-up arranged

[3][6][7][17]`,citation:[3,6,7,17],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Home only with an isolated palsy, vascular risk and negative workup"},{id:"diplopia-dispo-followup",type:"info",module:6,title:"Discharge - Close Follow-up",body:`**Discharge with Urgent Outpatient Follow-up:**

**Appropriate for:**
• Stable isolated CN palsy needing further workup
• Negative emergent imaging but not classic microvascular
• Suspected MG without crisis features
• Mild symptoms, reliable patient

**Arrange:**
• Neurology appointment within 1 week
• Ophthalmology/neuro-ophthalmology
• MRI if not done emergently

**Labs to Order:**
• ESR/CRP (if age >50)
• Glucose, HbA1c
• AChR antibodies (if MG suspected)
• TSH

**Clear Return Precautions:**
⚠️ Worsening diplopia
⚠️ New headache
⚠️ Vision changes
⚠️ Weakness or numbness
⚠️ Difficulty breathing or swallowing
⚠️ Pupil changes

**Document:**
• Stable exam
• Shared decision-making
• Specific follow-up plan
• Return precautions reviewed

[1][5][39][43]`,citation:[1,5,39,43],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Home with neurology within 1 week and clear return precautions"}],h=["Classification","CN III Palsy","CN IV Palsy","CN VI Palsy","INO & Special","Red Flags & Dispo"],j=[{num:1,text:"De Lott LB, Kerber KA, Lee PP, et al. Diplopia-related ambulatory and emergency department visits in the United States, 2003-2012. JAMA Ophthalmol. 2017;135(12):1339-1344. PMID 29075739."},{num:2,text:"Comer RM, Dawson E, Plant G, et al. Causes and outcomes for patients presenting with diplopia to an eye casualty department. Eye (Lond). 2007;21(3):413-418. PMID 16732215."},{num:3,text:"Rush JA, Younge BR. Paralysis of cranial nerves III, IV, and VI: cause and prognosis in 1,000 cases. Arch Ophthalmol. 1981;99(1):76-79. PMID 7458744."},{num:4,text:"Najem K, Asuncion RMD, Margolin E. Diplopia. StatPearls [Internet]. Treasure Island, FL: StatPearls Publishing; 2026. PMID 28722934. [Tertiary reference work - background/orientation only, not the basis for any dose or threshold.]"},{num:5,text:"Kedar S. Symptomatic treatment of neuro-ophthalmic visual disturbances. Continuum (Minneap Minn). 2025;31(2):566-582. PMID 40179409."},{num:6,text:"Fang C, Leavitt JA, Hodge DO, et al. Incidence and etiologies of acquired third nerve palsy using a population-based method. JAMA Ophthalmol. 2017;135(1):23-28. PMID 27893002."},{num:7,text:"Jacobson DM. Pupil involvement in patients with diabetes-associated oculomotor nerve palsy. Arch Ophthalmol. 1998;116(6):723-727. PMID 9639439."},{num:8,text:"Jacobson DM. Relative pupil-sparing third nerve palsy: etiology and clinical variables predictive of a mass. Neurology. 2001;56(6):797-798. PMID 11274322."},{num:9,text:"Menke J, Larsen J, Kallenberg K. Diagnosing cerebral aneurysms by computed tomographic angiography: meta-analysis. Ann Neurol. 2011;69(4):646-654. PMID 21391230."},{num:10,text:"Elmalem VI, Hudgins PA, Bruce BB, et al. Underdiagnosis of posterior communicating artery aneurysm in noninvasive brain vascular studies. J Neuroophthalmol. 2011;31(2):103-109. PMID 21150642."},{num:11,text:"Thompson BG, Brown RD Jr, Amin-Hanjani S, et al. Guidelines for the management of patients with unruptured intracranial aneurysms: a guideline from the American Heart Association/American Stroke Association. Stroke. 2015;46(8):2368-2400. PMID 26089327."},{num:12,text:"Molyneux AJ, Birks J, Clarke A, et al. Durability of endovascular coiling versus neurosurgical clipping of ruptured cerebral aneurysms: 18-year follow-up of the UK cohort of ISAT. Lancet. 2015;385(9969):691-697. PMID 25465111."},{num:13,text:"Modi P, Singh J. Cranial nerve III palsy (oculomotor palsy). StatPearls [Internet]. Treasure Island, FL: StatPearls Publishing; 2026. PMID 30252368. [Tertiary reference work - background/orientation only.]"},{num:14,text:"Dosunmu EO, Hatt SR, Leske DA, et al. Incidence and etiology of presumed fourth cranial nerve palsy: a population-based study. Am J Ophthalmol. 2018;185:110-114. PMID 29102606."},{num:15,text:"Kushner BJ. Errors in the three-step test in the diagnosis of vertical strabismus. Ophthalmology. 1989;96(1):127-132. PMID 2919044."},{num:16,text:"Khanam S, Sood G. Trochlear nerve palsy. StatPearls [Internet]. Treasure Island, FL: StatPearls Publishing; 2026. PMID 33351409. [Tertiary reference work - background/orientation only.]"},{num:17,text:"Patel SV, Mutyala S, Leske DA, et al. Incidence, associations, and evaluation of sixth nerve palsy using a population-based method. Ophthalmology. 2004;111(2):369-375. PMID 15019392."},{num:18,text:"Chi SL, Bhatti MT. The diagnostic dilemma of neuro-imaging in acute isolated sixth nerve palsy. Curr Opin Ophthalmol. 2009;20(6):423-429. PMID 19696672."},{num:19,text:"Graham C, Gurnani B, Mohseni M. Abducens nerve palsy. StatPearls [Internet]. Treasure Island, FL: StatPearls Publishing; 2026. PMID 29489275. [Tertiary reference work - background/orientation only.]"},{num:20,text:"Friedman DI, Liu GT, Digre KB. Revised diagnostic criteria for the pseudotumor cerebri syndrome in adults and children. Neurology. 2013;81(13):1159-1165. PMID 23966248."},{num:21,text:"Wall M, George D. Idiopathic intracranial hypertension: a prospective study of 50 patients. Brain. 1991;114(Pt 1A):155-180. PMID 1998880."},{num:22,text:"Wall M, Kupersmith MJ, Kieburtz KD, et al. The Idiopathic Intracranial Hypertension Treatment Trial: clinical profile at baseline. JAMA Neurol. 2014;71(6):693-701. PMID 24756302."},{num:23,text:"Schmit C, Keller F, Gottfried T, et al. The diagnosis, management, and outcomes of Gradenigo syndrome in children: a scoping review of the literature. Diagnostics (Basel). 2025;15(17):2193. PMID 40941679."},{num:24,text:"Keane JR. Internuclear ophthalmoplegia: unusual causes in 114 of 410 patients. Arch Neurol. 2005;62(5):714-717. PMID 15883257."},{num:25,text:"Muri RM, Meienberg O. The clinical spectrum of internuclear ophthalmoplegia in multiple sclerosis. Arch Neurol. 1985;42(9):851-855. PMID 4026628."},{num:26,text:"Kraker JA, Xu SC, Flanagan EP, et al. Ocular manifestations of multiple sclerosis: a population-based study. J Neuroophthalmol. 2024;44(2):157-161. PMID 38457238."},{num:27,text:"Feroze KB, Wang J. Internuclear ophthalmoplegia. StatPearls [Internet]. Treasure Island, FL: StatPearls Publishing; 2026. PMID 28722999. [Tertiary reference work - background/orientation only.]"},{num:28,text:"Chalela JA, Kidwell CS, Nentwich LM, et al. Magnetic resonance imaging and computed tomography in emergency assessment of patients with suspected acute stroke: a prospective comparison. Lancet. 2007;369(9558):293-298. PMID 17258669."},{num:29,text:"Tarnutzer AA, Lee SH, Robinson KA, et al. ED misdiagnosis of cerebrovascular events in the era of modern neuroimaging: a meta-analysis. Neurology. 2017;88(15):1468-1477. PMID 28356464."},{num:30,text:"Bhatti MT. Orbital syndromes. Semin Neurol. 2007;27(3):269-287. PMID 17577868."},{num:31,text:"Ebright JR, Pace MT, Niazi AF. Septic thrombosis of the cavernous sinuses. Arch Intern Med. 2001;161(22):2671-2676. PMID 11732931."},{num:32,text:"Plewa MC, Hall WA. Cavernous sinus thrombosis. StatPearls [Internet]. Treasure Island, FL: StatPearls Publishing; 2026. PMID 28846357. [Tertiary reference work - background/orientation only.]"},{num:33,text:"Saposnik G, Bushnell C, Coutinho JM, et al. Diagnosis and management of cerebral venous thrombosis: a scientific statement from the American Heart Association. Stroke. 2024;55(3):e77-e90. PMID 38284265."},{num:34,text:"Cornely OA, Alastruey-Izquierdo A, Arenz D, et al. Global guideline for the diagnosis and management of mucormycosis: an initiative of the European Confederation of Medical Mycology in cooperation with the Mycoses Study Group Education and Research Consortium. Lancet Infect Dis. 2019;19(12):e405-e421. PMID 31699664."},{num:35,text:"Ertilav E, Akyol A. Evaluation of patients with painful ophthalmoplegia for benign and secondary etiologies. Neuroophthalmology. 2024;48(5):338-347. PMID 39145318."},{num:36,text:"Golnik KC, Pena R, Lee AG, et al. An ice test for the diagnosis of myasthenia gravis. Ophthalmology. 1999;106(7):1282-1286. PMID 10406606."},{num:37,text:"Chatzistefanou KI, Kouris T, Iliakis E, et al. The ice pack test in the differential diagnosis of myasthenic diplopia. Ophthalmology. 2009;116(11):2236-2243. PMID 19744729."},{num:38,text:"Giannoccaro MP, Paolucci M, Zenesini C, et al. Comparison of ice pack test and single-fiber EMG diagnostic accuracy in patients referred for myasthenic ptosis. Neurology. 2020;95(13):e1800-e1806. PMID 32788239."},{num:39,text:"Narayanaswami P, Sanders DB, Wolfe G, et al. International consensus guidance for management of myasthenia gravis: 2020 update. Neurology. 2021;96(3):114-122. PMID 33144515."},{num:40,text:"Beloor Suresh A, Asuncion RMD. Myasthenia gravis. StatPearls [Internet]. Treasure Island, FL: StatPearls Publishing; 2026. PMID 32644757. [Tertiary reference work - background/orientation only.]"},{num:41,text:"Smetana GW, Shmerling RH. Does this patient have temporal arteritis? JAMA. 2002;287(1):92-101. PMID 11754714."},{num:42,text:"Hayreh SS, Podhajsky PA, Raman R, et al. Giant cell arteritis: validity and reliability of various diagnostic criteria. Am J Ophthalmol. 1997;123(3):285-296. PMID 9063237."},{num:43,text:"Kermani TA, Schmidt J, Crowson CS, et al. Utility of erythrocyte sedimentation rate and C-reactive protein for the diagnosis of giant cell arteritis. Semin Arthritis Rheum. 2012;41(6):866-871. PMID 22119103."},{num:44,text:"Walvick MD, Walvick MP. Giant cell arteritis: laboratory predictors of a positive temporal artery biopsy. Ophthalmology. 2011;118(6):1201-1204. PMID 21232803."},{num:45,text:"Maz M, Chung SA, Abril A, et al. 2021 American College of Rheumatology/Vasculitis Foundation guideline for the management of giant cell arteritis and Takayasu arteritis. Arthritis Rheumatol. 2021;73(8):1349-1365. PMID 34235884."},{num:46,text:"Ponte C, Grayson PC, Robson JC, et al. 2022 American College of Rheumatology/EULAR classification criteria for giant cell arteritis. Ann Rheum Dis. 2022;81(12):1647-1653. PMID 36351706."},{num:47,text:"Hayreh SS, Zimmerman B. Visual deterioration in giant cell arteritis patients while on high doses of corticosteroid therapy. Ophthalmology. 2003;110(6):1204-1215. PMID 12799248."},{num:48,text:"Galvin R, Brathen G, Ivashynka A, et al. EFNS guidelines for diagnosis, therapy and prevention of Wernicke encephalopathy. Eur J Neurol. 2010;17(12):1408-1418. PMID 20642790."},{num:49,text:"Manchandia AM, Demer JL. Sensitivity of the three-step test in diagnosis of superior oblique palsy. J AAPOS. 2014;18(6):567-571. PMID 25459202."},{num:50,text:"Chen BS, Newman NJ, Biousse V. Atypical presentations of idiopathic intracranial hypertension. Taiwan J Ophthalmol. 2021;11(1):25-38. PMID 33767953."},{num:51,text:"Hof SN, Loonstra FC, de Ruiter LRJ, et al. The prevalence of internuclear ophthalmoparesis in a population-based cohort of individuals with multiple sclerosis. Mult Scler Relat Disord. 2022;63:103824. PMID 35490450."},{num:52,text:"Nij Bijvank JA, van Rijn LJ, Balk LJ, et al. Diagnosing and quantifying a common deficit in multiple sclerosis: internuclear ophthalmoplegia. Neurology. 2019;92(20):e2299-e2308. PMID 31004067."}];export{c as DIPLOPIA_NODES,h as DIPLOPIA_MODULE_LABELS,b as DIPLOPIA_CRITICAL_ACTIONS,j as DIPLOPIA_CITATIONS};
