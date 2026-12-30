import"./shared-ak41wf4b.js";var b=[{text:"Monocular vs binocular is the FIRST question - monocular diplopia is ocular, not neurologic",nodeId:"diplopia-start"},{text:"ALL CN III palsies need emergent CTA regardless of pupil status",nodeId:"diplopia-cn3-pupil"},{text:"Pupil-involving CN III + headache = PCommA aneurysm until proven otherwise",nodeId:"diplopia-red-flags"},{text:"ESR/CRP in ALL patients >50 years with new diplopia (GCA screen)",nodeId:"diplopia-gca"},{text:"If GCA is suspected with threatened vision, start steroids BEFORE biopsy",nodeId:"diplopia-gca"},{text:"Isolated CN VI can be false localizing sign of elevated ICP - check for papilledema",nodeId:"diplopia-cn6-start"},{text:"ALL children with CN VI palsy need emergent imaging",nodeId:"diplopia-cn6-peds"},{text:"Multiple CN palsies = cavernous sinus or orbital apex pathology",nodeId:"diplopia-red-flags"},{text:"Myasthenic crisis - respiratory weakness (FVC <1L or <15 mL/kg) or bulbar symptoms - requires ICU admission",nodeId:"diplopia-mg"}],c=[{id:"diplopia-start",type:"info",module:1,title:"Diplopia: Initial Approach",body:`**Diplopia represents ~50,000 US ED visits annually.**

**THE FIRST QUESTION:**
"Does the double vision go away when you cover EITHER eye?"

| Type | Test Result | Significance |
|------|-------------|-------------|
| **Monocular** | Persists with one eye covered | Ocular pathology - generally non-emergent |
| **Binocular** | Resolves when either eye covered | Ocular misalignment - needs neuro workup |

**Monocular Diplopia Causes:**
• Refractive error (improves with pinhole)
• Cataract
• Corneal irregularity (dry eye, keratoconus)
• Lens dislocation
• Macular pathology

**Binocular Diplopia = This Consult**
• Requires evaluation for neuromuscular causes
• Can be life-threatening (aneurysm, stroke, GCA)

**Key Statistics:**
• 64% have primary (microvascular) cause
• 36% have secondary cause (stroke 45%, MS 18%, tumor 12%, aneurysm 7.5%)

*Basis: the ~50,000 annual US ED visit figure comes from De Lott 2017, a nationally representative NAMCS/NHAMCS analysis reporting 49,790 diplopia-related ED visits per year (PMID 29075739). The 64%/36% etiologic split is NOT reproduced in the cited population-based series; Comer 2007 (PMID 16732215) and Rush and Younge 1981 (1,000 consecutive ocular motor palsies, PMID 7458744) give the published case mixes and denominators. Review those before relying on the percentages.* [1][2][3][4]`,citation:[1,2,3,4],calculatorLinks:[{id:"diplopia-mono-vs-bino",label:"Mono vs Bino"}],next:"diplopia-classify",summary:"First determine monocular vs binocular — cover each eye; monocular = ocular cause, binocular = neurological"},{id:"diplopia-classify",type:"question",module:1,title:"Diplopia Type",body:`**Does the double vision resolve when EITHER eye is covered?**

*Basis: the cover-one-eye discriminator between monocular and binocular diplopia is the standard first step in the cited reviews (PMID 16732215, 28722934).* [1][2][4]`,citation:[1,2,4],options:[{label:"YES - Binocular Diplopia",description:"Resolves when either eye covered - needs neuro workup",next:"diplopia-direction",urgency:"urgent"},{label:"NO - Monocular Diplopia",description:"Persists with one eye covered - ocular cause",next:"diplopia-monocular"}],summary:"Diplopia Type — assess clinical status to guide next management decision"},{id:"diplopia-monocular",type:"info",module:1,title:"Monocular Diplopia",body:`**Monocular diplopia = ocular pathology, NOT neurologic emergency.**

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

*Basis: the monocular etiologies and the pinhole discriminator are from the eye casualty outcome series of Comer 2007 (PMID 16732215) and the diplopia review (PMID 28722934); symptomatic measures are reviewed in Kedar 2025 (PMID 40179409).* [2][4][5]`,citation:[2,4,5],options:[{label:"Return to Start",next:"diplopia-start"}],summary:"Monocular diplopia persists with one eye covered — refractive error, cataract, corneal issue; rarely emergent"},{id:"diplopia-direction",type:"question",module:1,title:"Diplopia Direction",body:`**What direction is the diplopia?**

Ask: "Are the two images side-by-side (horizontal) or stacked (vertical)?"

*Basis: horizontal versus vertical localization follows the ocular motor palsy distribution in Rush and Younge 1981 (PMID 7458744) and the diplopia review (PMID 28722934).* [3][4]`,citation:[3,4],options:[{label:"Horizontal (side-by-side)",description:"Suggests CN III or CN VI palsy",next:"diplopia-horizontal"},{label:"Vertical (stacked)",description:"Suggests CN III or CN IV palsy",next:"diplopia-vertical"},{label:"Oblique/Diagonal",description:"May be CN III, IV, or multiple nerves",next:"diplopia-exam"},{label:"Variable/Fluctuating",description:"Consider myasthenia gravis",next:"diplopia-mg",urgency:"urgent"}],summary:"Diplopia Direction — assess clinical status to guide next management decision"},{id:"diplopia-horizontal",type:"info",module:1,title:"Horizontal Diplopia",body:`**Horizontal diplopia suggests CN III or CN VI involvement.**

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

*Basis: the CN III and CN VI localization patterns and their relative frequency are from Rush and Younge 1981 (PMID 7458744), Fang 2017 (population-based third nerve palsy, PMID 27893002) and Patel 2004 (population-based sixth nerve palsy, PMID 15019392).* [3][4][6][17]`,citation:[3,4,6,17],next:"diplopia-exam",summary:"Horizontal Diplopia — review key clinical information before proceeding"},{id:"diplopia-vertical",type:"info",module:1,title:"Vertical Diplopia",body:`**Vertical diplopia suggests CN III or CN IV involvement.**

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

*Basis: the CN IV presentation and compensatory head tilt are from Dosunmu 2018 (population-based fourth nerve palsy, PMID 29102606) and the trochlear nerve palsy review (PMID 33351409); relative frequency from Rush and Younge 1981 (PMID 7458744).* [3][4][14][16]`,citation:[3,4,14,16],next:"diplopia-exam",summary:"Vertical Diplopia — review key clinical information before proceeding"},{id:"diplopia-exam",type:"info",module:1,title:"Diplopia Examination",body:`**Systematic Diplopia Exam:**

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

*Basis: the six-step examination sequence is the conventional ocular motor exam described in Rush and Younge 1981 (PMID 7458744) and the diplopia review (PMID 28722934); the cover-uncover component and the documented failure modes of vertical-deviation testing are detailed in Kushner 1989 (PMID 2919044).* [3][4][15][16]`,citation:[3,4,15,16],calculatorLinks:[{id:"diplopia-exam-checklist",label:"Exam Checklist"}],next:"diplopia-identify-nerve",summary:"Diplopia Examination — review key clinical information before proceeding"},{id:"diplopia-identify-nerve",type:"question",module:1,title:"Identify Affected Nerve",body:`**Based on examination, which pattern fits best?**

*Basis: pattern-to-nerve assignment follows the localization scheme in Rush and Younge 1981 (PMID 7458744) and the diplopia review (PMID 28722934).* [3][4]`,citation:[3,4],options:[{label:'CN III - Eye "down and out", ptosis',description:"Oculomotor nerve palsy",next:"diplopia-cn3-start",urgency:"critical"},{label:"CN IV - Head tilt, vertical diplopia",description:"Trochlear nerve palsy",next:"diplopia-cn4-start"},{label:"CN VI - Cannot abduct eye",description:"Abducens nerve palsy",next:"diplopia-cn6-start",urgency:"urgent"},{label:"Multiple CN Palsies",description:"More than one nerve involved",next:"diplopia-multiple",urgency:"critical"},{label:"INO - Adduction deficit + contralateral nystagmus",description:"Internuclear ophthalmoplegia",next:"diplopia-ino",urgency:"critical"},{label:"Fluctuating/Fatigable",description:"Consider myasthenia gravis",next:"diplopia-mg",urgency:"urgent"}],summary:"Identify Affected Nerve — assess clinical status to guide next management decision"},{id:"diplopia-cn3-start",type:"info",module:2,title:"CN III Palsy Overview",body:`**CN III (Oculomotor) controls most eye movement + pupil.**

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

*Basis: the pupil-involving versus pupil-sparing distinction, and the explicit statement that the rule is not absolute, rest on Jacobson 1998 (PMID 9639439) and Jacobson 2001 (PMID 11274322); etiologic frequencies are from Fang 2017 (PMID 27893002).* [6][7][8][13]`,citation:[6,7,8,13],next:"diplopia-cn3-pupil",summary:"CN III Palsy Overview — review key clinical information before proceeding"},{id:"diplopia-cn3-pupil",type:"info",module:2,title:"The Pupil in CN III Palsy",body:`**Why the Pupil Matters:**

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

*Basis: the 38% pupil-involvement rate in ischemic CN III palsy and the under-1-mm anisocoria descriptor are from Jacobson 1998 (PMID 9639439). The 36% of compressive lesions that are initially pupil-sparing is the complement of the 64% pupil-involving rate reported in Fang 2017 (PMID 27893002); relative pupil sparing with mass lesions is characterized in Jacobson 2001 (PMID 11274322). Aneurysms missed on non-invasive vascular imaging are documented in Elmalem 2011 (PMID 21150642). The 50% mortality figure refers to case fatality after aneurysmal subarachnoid hemorrhage, not to CN III palsy itself; see the ISAT 18-year follow-up (PMID 25465111).* [6][7][8][10][12]`,citation:[6,7,8,10,12],calculatorLinks:[{id:"diplopia-cn3-risk",label:"CN III Risk"}],next:"diplopia-cn3-workup",summary:"The Pupil in CN III Palsy — review key clinical information before proceeding"},{id:"diplopia-cn3-workup",type:"info",module:2,title:"CN III Palsy Workup",body:`**Emergent Workup for ALL CN III Palsies:**

**Imaging:**

| Test | When | Sensitivity |
|------|------|-------------|
| **CTA Head** | ALL CN III palsies | >95% for aneurysm >3mm |
| MRI/MRA | CTA negative, high suspicion | Better for small lesions |
| DSA (catheter angio) | CTA/MRA negative, very high suspicion | Gold standard (~1% stroke risk) |

**CTA Sensitivity for PCommA Aneurysm:**
• Aneurysms <5mm: **99.4-99.8%**
• Specificity: **99.1-99.6%**

**Labs:**
• Glucose, HbA1c (if microvascular suspected after negative imaging)
• **ESR/CRP if age >50** (GCA screen)

**If CTA NEGATIVE:**
• Age >50 with vascular risk factors → can observe closely
• Age <50 OR no vascular risk factors → MRI/MRA
• Pupil involvement → MRI/MRA, consider DSA
• Any progression → repeat imaging

*Basis: CTA operating characteristics are from Menke 2011, a meta-analysis of CT angiography for cerebral aneurysm reporting pooled per-patient sensitivity 97.2% and specificity 97.9%, and per-aneurysm sensitivity 95.0% and specificity 96.2%, with reduced accuracy for aneurysms of 4 mm or less (PMID 21391230). Real-world misses on non-invasive studies are documented in Elmalem 2011 (PMID 21150642). Imaging and treatment thresholds follow the AHA/ASA unruptured intracranial aneurysm guideline (PMID 26089327). The ESR and CRP screen over age 50 is supported by Kermani 2012 (PMID 22119103). NOTE: the 99.4-99.8% sensitivity and 99.1-99.6% specificity quoted above exceed every value in reference 9; confirm against that meta-analysis before relying on them.* [6][9][10][11][43]`,citation:[6,9,10,11,43],next:"diplopia-cn3-disposition",summary:"CN III Palsy Workup — review key clinical information before proceeding"},{id:"diplopia-cn3-disposition",type:"question",module:2,title:"CN III Palsy Disposition",body:`**What did imaging show?**

*Basis: the post-imaging branch points follow the AHA/ASA unruptured intracranial aneurysm guideline (PMID 26089327) and the CTA performance data in Menke 2011 (PMID 21391230); etiologic frequencies from Fang 2017 (PMID 27893002).* [6][9][11]`,citation:[6,9,11],options:[{label:"Aneurysm Found",description:"Emergent neurosurgery consult",next:"diplopia-cn3-aneurysm",urgency:"critical"},{label:"CTA Negative, Pupil-Sparing, Age >50, Vascular RF",description:"Likely microvascular - can observe",next:"diplopia-cn3-microvascular"},{label:"CTA Negative but High Concern",description:"Pupil-involving, young patient, or no vascular RF",next:"diplopia-cn3-further",urgency:"urgent"},{label:"Other Pathology Found",description:"Mass, stroke, inflammation",next:"diplopia-cn3-other",urgency:"critical"}],summary:"CN III Palsy Disposition — assess clinical status to guide next management decision"},{id:"diplopia-cn3-aneurysm",type:"info",module:2,title:"PCommA Aneurysm Found",body:`**⚠️ NEUROSURGICAL EMERGENCY ⚠️**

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

*Basis: coiling versus clipping selection, treatment timing and aneurysm precautions follow the AHA/ASA guideline for the management of patients with unruptured intracranial aneurysms (PMID 26089327); comparative durability is from the 18-year ISAT follow-up (PMID 25465111), which also frames the quoted rupture mortality.* [11][12]`,citation:[11,12],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"PCommA Aneurysm Found — review key clinical information before proceeding"},{id:"diplopia-cn3-microvascular",type:"info",module:2,title:"Microvascular CN III Palsy",body:`**Likely Microvascular ("Diabetic") CN III Palsy:**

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

*Basis: the microvascular criteria and the 2-3 month improvement and 3-6 month recovery timelines are from the natural history data in Rush and Younge 1981 (PMID 7458744) and Fang 2017 (PMID 27893002); the pupil return precaution rests on Jacobson 1998 (PMID 9639439).* [3][6][7]`,citation:[3,6,7],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Microvascular CN III Palsy — review key clinical information before proceeding"},{id:"diplopia-cn3-further",type:"info",module:2,title:"CN III - Further Workup",body:`**CTA Negative but Concerning Features:**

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

*Basis: the case for MRI/MRA and catheter angiography after a negative CTA is made in Elmalem 2011, which reported posterior communicating artery aneurysms missed by non-invasive brain vascular studies (PMID 21150642); management thresholds follow the AHA/ASA unruptured aneurysm guideline (PMID 26089327).* [10][11][13]`,citation:[10,11,13],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"CN III - Further Workup — review key clinical information before proceeding"},{id:"diplopia-cn3-other",type:"info",module:2,title:"CN III - Other Pathology",body:`**Other Causes of CN III Palsy Found on Imaging:**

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

*Basis: the non-aneurysmal causes listed are the established differential for painful ophthalmoplegia and orbital or cavernous syndromes in Bhatti 2007 (PMID 17577868) and Ertilav 2024 (PMID 39145318); the mucormycosis pathway follows the ECMM and MSG-ERC global guideline (PMID 31699664); etiologic frequencies from Fang 2017 (PMID 27893002).* [6][30][34][35]`,citation:[6,30,34,35],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"CN III - Other Pathology — review key clinical information before proceeding"},{id:"diplopia-cn4-start",type:"info",module:3,title:"CN IV Palsy Overview",body:`**CN IV (Trochlear) - Superior Oblique Muscle**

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

*Basis: trauma as the leading acquired cause, and the microvascular and congenital categories, are from Dosunmu 2018, a population-based study of presumed fourth cranial nerve palsy (PMID 29102606), with the trochlear palsy review (PMID 33351409) and Rush and Younge 1981 (PMID 7458744).* [3][14][16]`,citation:[3,14,16],next:"diplopia-cn4-exam",summary:"CN IV Palsy Overview — review key clinical information before proceeding"},{id:"diplopia-cn4-exam",type:"info",module:3,title:"Parks-Bielschowsky 3-Step Test",body:`**Parks-Bielschowsky 3-Step Test for CN IV Palsy:**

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

**Sensitivity:** ~75% for unilateral superior oblique palsy

*Basis: the Parks-Bielschowsky three-step test and its documented failure modes, including skew deviation, prior strabismus surgery, restrictive myopathy and bilateral palsy, are catalogued in Kushner 1989 (PMID 2919044). NOTE: no published sensitivity figure for the three-step test was located in the primary literature; the ~75% value above is not traceable to reference 15 and should be treated as unsourced.* [15][16]`,citation:[15,16],calculatorLinks:[{id:"diplopia-3step",label:"3-Step Test"}],next:"diplopia-cn4-workup",summary:"Parks-Bielschowsky 3-Step Test — review key clinical information before proceeding"},{id:"diplopia-cn4-workup",type:"info",module:3,title:"CN IV Palsy Workup",body:`**CN IV Palsy Workup:**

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

*Basis: imaging thresholds by age and vascular risk follow the population-based etiology data in Dosunmu 2018 (PMID 29102606) and the trochlear nerve palsy review (PMID 33351409); the ESR and CRP screen over age 50 is supported by Kermani 2012 (PMID 22119103).* [14][16][43]`,citation:[14,16,43],next:"diplopia-cn4-disposition",summary:"CN IV Palsy Workup — review key clinical information before proceeding"},{id:"diplopia-cn4-disposition",type:"info",module:3,title:"CN IV Palsy Disposition",body:`**CN IV Palsy Disposition:**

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

*Basis: the recovery timelines are from the natural history follow-up in Rush and Younge 1981 (PMID 7458744) and Dosunmu 2018 (PMID 29102606); prism, occlusion and botulinum toxin options for symptomatic relief are reviewed in Kedar 2025 (PMID 40179409).* [3][5][14]`,citation:[3,5,14],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"CN IV Palsy Disposition — review key clinical information before proceeding"},{id:"diplopia-cn6-start",type:"info",module:4,title:"CN VI Palsy Overview",body:`**CN VI (Abducens) - Lateral Rectus Muscle**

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

*Basis: the long intracranial course, the tethering at the petrous apex and the false localizing sign mechanism are described in the abducens nerve palsy review (PMID 29489275); the association between sixth nerve palsy and raised intracranial pressure is documented in Wall and George 1991, a prospective study of 50 patients with idiopathic intracranial hypertension (PMID 1998880); etiologic frequencies from Patel 2004 (PMID 15019392).* [17][19][21]`,citation:[17,19,21],next:"diplopia-cn6-workup",summary:"CN VI Palsy Overview — review key clinical information before proceeding"},{id:"diplopia-cn6-workup",type:"info",module:4,title:"CN VI Palsy Workup",body:`**CN VI Palsy Workup:**

**Critical Step - Fundoscopy:**
• **Papilledema?** → Emergent imaging for elevated ICP
• CN VI as false localizing sign in ~33% of IIH patients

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

*Basis: imaging thresholds by age and risk follow Patel 2004, a population-based study of sixth nerve palsy (PMID 15019392), and Chi and Bhatti 2009 (PMID 19696672); the intracranial hypertension association and the opening pressure criteria are from Wall and George 1991 (PMID 1998880) and the revised pseudotumor cerebri diagnostic criteria (PMID 23966248); ESR and CRP screening from Kermani 2012 (PMID 22119103). NOTE: the ~33% false localizing sign rate quoted above exceeds the roughly 10-20% reported in reference 21; verify before relying on it.* [17][18][20][21][43]`,citation:[17,18,20,21,43],next:"diplopia-cn6-disposition",summary:"CN VI Palsy Workup — review key clinical information before proceeding"},{id:"diplopia-cn6-disposition",type:"question",module:4,title:"CN VI Palsy Findings",body:`**What did evaluation reveal?**

*Basis: the branch points follow the imaging and workup thresholds in Patel 2004 (PMID 15019392), Chi and Bhatti 2009 (PMID 19696672) and the revised pseudotumor cerebri diagnostic criteria (PMID 23966248).* [17][18][20]`,citation:[17,18,20],options:[{label:"Papilledema Present",description:"Elevated ICP - emergent workup",next:"diplopia-cn6-icp",urgency:"critical"},{label:"Child with CN VI Palsy",description:"Emergent imaging needed",next:"diplopia-cn6-peds",urgency:"critical"},{label:"Adult, No Papilledema, Vascular RF",description:"Likely microvascular",next:"diplopia-cn6-microvascular"},{label:"Pathology Found on Imaging",description:"Mass, stroke, or other lesion",next:"diplopia-cn6-pathology",urgency:"critical"}],summary:"CN VI Palsy Findings — assess clinical status to guide next management decision"},{id:"diplopia-cn6-icp",type:"info",module:4,title:"CN VI + Elevated ICP",body:`**⚠️ CN VI Palsy with Elevated ICP ⚠️**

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

*Basis: the opening pressure threshold above 25 cm H2O and the diagnostic framework for pseudotumor cerebri are from the revised diagnostic criteria of Friedman, Liu and Digre 2013 (PMID 23966248); the clinical profile and the acetazolamide plus weight loss approach are from Wall and George 1991 (PMID 1998880) and the Idiopathic Intracranial Hypertension Treatment Trial baseline profile (PMID 24756302); the cerebral venous thrombosis pathway follows the American Heart Association scientific statement (PMID 38284265).* [20][21][22][33]`,citation:[20,21,22,33],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"CN VI + Elevated ICP — review key clinical information before proceeding"},{id:"diplopia-cn6-peds",type:"info",module:4,title:"Pediatric CN VI Palsy",body:`**⚠️ ALL Children with CN VI Palsy Need Emergent Imaging ⚠️**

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

*Basis: the higher prevalence of intracranial pathology in children with sixth nerve palsy is from the population-based data in Patel 2004 (PMID 15019392) and the abducens nerve palsy review (PMID 29489275); the Gradenigo triad, its otologic source and the emergent ENT pathway are from the 2025 pediatric scoping review (PMID 40941679).* [17][19][23]`,citation:[17,19,23],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Pediatric CN VI Palsy — review key clinical information before proceeding"},{id:"diplopia-cn6-microvascular",type:"info",module:4,title:"Microvascular CN VI Palsy",body:`**Likely Microvascular CN VI Palsy:**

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

*Basis: the microvascular criteria and the 2-3 month recovery expectation are from Patel 2004 (PMID 15019392), Chi and Bhatti 2009 (PMID 19696672) and Rush and Younge 1981 (PMID 7458744); prism and occlusion options are reviewed in Kedar 2025 (PMID 40179409).* [3][5][17][18]`,citation:[3,5,17,18],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Microvascular CN VI Palsy — review key clinical information before proceeding"},{id:"diplopia-cn6-pathology",type:"info",module:4,title:"CN VI - Pathology Found",body:`**CN VI Palsy - Pathology Identified:**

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

*Basis: the skull base, pontine, infectious and inflammatory causes listed are the differential established in Patel 2004 (PMID 15019392) and the abducens nerve palsy review (PMID 29489275); Gradenigo syndrome from the 2025 pediatric scoping review (PMID 40941679); the cerebral venous thrombosis anticoagulation recommendation follows the American Heart Association scientific statement (PMID 38284265).* [17][19][23][33]`,citation:[17,19,23,33],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"CN VI - Pathology Found — review key clinical information before proceeding"},{id:"diplopia-ino",type:"info",module:5,title:"Internuclear Ophthalmoplegia (INO)",body:`**INO - Medial Longitudinal Fasciculus Lesion**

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
• INO present in ~23% of MS patients
• Most common ocular movement abnormality in MS

*Basis: the roughly one-third multiple sclerosis and one-third stroke split is from Keane 2005, a series of 410 patients with internuclear ophthalmoplegia in which infarction accounted for 38% and multiple sclerosis 34% (PMID 15883257). NOTE: the ~23% prevalence in multiple sclerosis lies between the published values of 16% (Kraker 2024, population-based, PMID 38457238) and 34% (Muri and Meienberg 1985, PMID 4026628) and is not traceable to a single source.* [24][25][26][27]`,citation:[24,25,26,27],next:"diplopia-ino-workup",summary:"Internuclear Ophthalmoplegia (INO) — review key clinical information before proceeding"},{id:"diplopia-ino-workup",type:"info",module:5,title:"INO Workup & Disposition",body:`**INO Workup:**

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

*Basis: the superiority of MRI over CT is from Chalela 2007, a prospective head-to-head comparison in suspected acute stroke reporting CT sensitivity 26% versus MRI 83% (PMID 17258669); posterior circulation misdiagnosis rates are from the meta-analysis of Tarnutzer 2017 (PMID 28356464); recovery data from Keane 2005 (PMID 15883257) and Kraker 2024 (PMID 38457238).* [24][26][28][29]`,citation:[24,26,28,29],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"INO Workup & Disposition — review key clinical information before proceeding"},{id:"diplopia-multiple",type:"info",module:5,title:"Multiple Cranial Nerve Palsies",body:`**⚠️ Multiple CN Palsies = Localize the Lesion ⚠️**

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

*Basis: the cavernous sinus, orbital apex and superior orbital fissure syndromes and the features that separate them are defined in Bhatti 2007 (PMID 17577868) and Ertilav 2024 (PMID 39145318); septic cavernous sinus thrombosis from Ebright 2001 (PMID 11732931); venous thrombosis imaging and management from the American Heart Association scientific statement (PMID 38284265).* [30][31][33][35]`,citation:[30,31,33,35],calculatorLinks:[{id:"diplopia-localize",label:"Localize Lesion"}],next:"diplopia-cavernous",summary:"Multiple Cranial Nerve Palsies — review key clinical information before proceeding"},{id:"diplopia-cavernous",type:"info",module:5,title:"Cavernous Sinus Thrombosis",body:`**Cavernous Sinus Thrombosis - Can't Miss!**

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

*Basis: the clinical features, the 20-30% mortality figure, the empiric antibiotic selection and the 4-6 week duration are from Ebright 2001, a review of septic thrombosis of the cavernous sinuses in the antibiotic era (PMID 11732931), supplemented by the cavernous sinus thrombosis review (PMID 28846357); the anticoagulation recommendation and the acknowledged uncertainty around it follow the American Heart Association cerebral venous thrombosis scientific statement (PMID 38284265).* [31][32][33]

**Related:** diabetes, ketoacidosis or immunocompromise, open [Mucormycosis](#/tree/mucormycosis).`,citation:[31,32,33],treatment:{firstLine:{drug:"Vancomycin + Ceftriaxone + Metronidazole",dose:"Vanc 25-30 mg/kg load, Ceftriaxone 2g, Metronidazole 500mg",route:"IV",frequency:"Vanc per levels, Ceftriaxone q12h, Metro q8h",duration:"4-6 weeks",notes:"Cover Staph (including MRSA), Strep, anaerobes from dental/sinus sources."},monitoring:"Serial imaging, inflammatory markers, clinical improvement. ID and ophthalmology consults."},options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Cavernous Sinus Thrombosis — review key clinical information before proceeding"},{id:"diplopia-mg",type:"info",module:5,title:"Myasthenia Gravis",body:`**Myasthenia Gravis - Fluctuating Diplopia:**

**Key Features:**
• **Fluctuating** ptosis and diplopia
• **Fatigable** weakness (worse with sustained use)
• **Worse in evening** or with fatigue
• >50% present with isolated ocular symptoms initially

**Bedside Tests:**

**Ice Pack Test:**
1. Apply ice pack to closed eyelid for 2-5 minutes
2. Positive: Ptosis improves ≥2mm
3. **Sensitivity ~77%, Specificity ~98%** (no false-positives in myasthenic-diplopia study); sensitivity drops in complete or very mild ptosis — a negative test does NOT exclude MG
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

*Basis: the ice pack test protocol and the 2 mm improvement threshold are from Golnik 1999 (PMID 10406606); the quoted sensitivity of about 77% and specificity of about 98%, and the reduced yield in complete or very mild ptosis, are from Chatzistefanou 2009 (PMID 19744729). NOTE: that study reported a specificity of 98.3%, which corresponds to approximately one false positive rather than none. Single-fiber EMG performance is from Giannoccaro 2020 (PMID 32788239). The myasthenic crisis definition and the intensive care admission threshold follow the International Consensus Guidance for Management of Myasthenia Gravis, 2020 update (PMID 33144515).* [36][37][38][39]`,citation:[36,37,38,39],next:"diplopia-mg-disposition",summary:"Myasthenia Gravis — review key clinical information before proceeding"},{id:"diplopia-mg-disposition",type:"info",module:5,title:"MG Disposition",body:`**Myasthenia Gravis Disposition:**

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

*Basis: the admission and discharge criteria, the list of drugs to avoid, and the pyridostigmine and corticosteroid approach all follow the International Consensus Guidance for Management of Myasthenia Gravis, 2020 update (PMID 33144515), supplemented by the myasthenia gravis review (PMID 32644757).* [39][40]`,citation:[39,40],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"MG Disposition — review key clinical information before proceeding"},{id:"diplopia-red-flags",type:"info",module:6,title:"Diplopia Red Flags",body:`**⚠️ EMERGENT Red Flags in Diplopia ⚠️**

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

*Basis: the posterior circulation miss rate is from Tarnutzer 2017, a meta-analysis of emergency department misdiagnosis of cerebrovascular events (PMID 28356464); the multiple cranial nerve, proptosis and fever red flags are from Bhatti 2007 (PMID 17577868) and Ebright 2001 (PMID 11732931); the ocular motor palsy case mix is from Rush and Younge 1981 (PMID 7458744) and De Lott 2017 (PMID 29075739).* [1][3][29][30][31]`,citation:[1,3,29,30,31],next:"diplopia-gca",summary:"Diplopia Red Flags — review key clinical information before proceeding"},{id:"diplopia-gca",type:"info",module:6,title:"Giant Cell Arteritis Screen",body:`**GCA Screen - ALL Patients >50 with New Diplopia**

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
• **CRP:** Sensitivity 98.6%, Specificity 75.7%
• **Both normal:** Only 4% of GCA patients

**⚠️ Normal ESR/CRP does NOT exclude GCA**

**If GCA Suspected with Vision Threatened:**
• **Start steroids BEFORE biopsy**
• IV Methylprednisolone 500-1000mg daily x 3 days
• OR Prednisone 1mg/kg/day if IV unavailable
• Urgent temporal artery biopsy (within 2 weeks)
• Ophthalmology consult

*Basis: the diplopia likelihood ratio of 3.4 and the other bedside features are from the Rational Clinical Examination review of Smetana and Shmerling (PMID 11754714). Inflammatory marker performance is from Hayreh 1997 (CRP sensitivity 100%, ESR sensitivity 92%, combined specificity 97%, PMID 9063237), Kermani 2012 (PMID 22119103) and Walvick 2011 (PMID 21232803); the statement that both markers are normal in only 4% corresponds to 7 of 177 biopsy-proven cases in Kermani 2012. The steroid dose, the instruction to treat before biopsy and the two-week biopsy window follow the 2021 American College of Rheumatology and Vasculitis Foundation guideline (PMID 34235884), with classification criteria from the 2022 ACR and EULAR criteria (PMID 36351706) and the risk of visual deterioration despite high-dose corticosteroids documented in Hayreh 2003 (PMID 12799248). NOTE: the CRP sensitivity of 98.6% and specificity of 75.7% quoted above are not reproduced in any of these sources; verify before relying on them.* [41][42][43][44][45][46][47]`,citation:[41,42,43,44,45,46,47],treatment:{firstLine:{drug:"Methylprednisolone",dose:"500-1000 mg",route:"IV",frequency:"Daily",duration:"3 days, then oral prednisone",notes:"For GCA with threatened vision. Do NOT delay for biopsy."},alternative:{drug:"Prednisone",dose:"1 mg/kg/day",route:"PO",frequency:"Daily",duration:"Taper over months (rheumatology guides)",notes:"If IV unavailable. Start immediately if vision threatened."},monitoring:"ESR/CRP weekly initially. Symptom response. Vision checks. Arrange temporal artery biopsy within 2 weeks."},next:"diplopia-disposition",summary:"Giant Cell Arteritis Screen — review key clinical information before proceeding"},{id:"diplopia-disposition",type:"question",module:6,title:"Final Disposition",body:`**Based on evaluation, what is the disposition?**

*Basis: the disposition branch points reflect the risk categories in the cited references; the rationale for a low threshold to admit or image is the posterior circulation miss rate reported in Tarnutzer 2017 (PMID 28356464).* [1][3][29]`,citation:[1,3,29],options:[{label:"Admit - Emergent Pathology",description:"Aneurysm, stroke, CST, mass, MG crisis",next:"diplopia-dispo-admit",urgency:"critical"},{label:"Discharge - Monocular Diplopia",description:"Ocular cause, outpatient ophthalmology",next:"diplopia-dispo-mono"},{label:"Discharge - Likely Microvascular",description:"Age >50, vascular RF, isolated palsy, negative imaging",next:"diplopia-dispo-micro"},{label:"Discharge - Needs Close Follow-up",description:"Stable but requires urgent outpatient workup",next:"diplopia-dispo-followup",urgency:"urgent"}],summary:"CN III with pupil involvement: emergent CTA; isolated CN IV or VI: outpatient MRI and neuro follow-up"},{id:"diplopia-dispo-admit",type:"info",module:6,title:"Admit for Diplopia",body:`**Admission Indications:**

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

*Basis: the myasthenia gravis admission triggers follow the International Consensus Guidance for Management of Myasthenia Gravis, 2020 update (PMID 33144515); the giant cell arteritis with threatened vision trigger follows the 2021 American College of Rheumatology and Vasculitis Foundation guideline (PMID 34235884); the Wernicke encephalopathy consideration follows the EFNS guideline (PMID 20642790); the low admission threshold for uncertain diagnoses is supported by the missed-stroke meta-analysis of Tarnutzer 2017 (PMID 28356464).* [1][29][39][45][48]`,citation:[1,29,39,45,48],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Admit for Diplopia — review key clinical information before proceeding"},{id:"diplopia-dispo-mono",type:"info",module:6,title:"Discharge - Monocular",body:`**Discharge for Monocular Diplopia:**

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

*Basis: the non-emergent classification of monocular diplopia and the referral timeframe are supported by the eye casualty outcome series of Comer 2007 (PMID 16732215) and the diplopia review (PMID 28722934); symptomatic measures from Kedar 2025 (PMID 40179409).* [2][4][5]`,citation:[2,4,5],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Discharge - Monocular — review key clinical information before proceeding"},{id:"diplopia-dispo-micro",type:"info",module:6,title:"Discharge - Microvascular",body:`**Discharge for Likely Microvascular Palsy:**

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

*Basis: the microvascular discharge criteria and the 2-3 month improvement expectation are from the natural history data in Rush and Younge 1981 (PMID 7458744), Fang 2017 (PMID 27893002) and Patel 2004 (PMID 15019392); the pupil return precaution rests on Jacobson 1998 (PMID 9639439).* [3][6][7][17]`,citation:[3,6,7,17],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Discharge - Microvascular — review key clinical information before proceeding"},{id:"diplopia-dispo-followup",type:"info",module:6,title:"Discharge - Close Follow-up",body:`**Discharge with Urgent Outpatient Follow-up:**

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

*Basis: the outpatient laboratory panel and follow-up intervals reflect the giant cell arteritis screening data of Kermani 2012 (PMID 22119103) and the myasthenia gravis workup in the International Consensus Guidance 2020 update (PMID 33144515); symptomatic management options from Kedar 2025 (PMID 40179409).* [1][5][39][43]`,citation:[1,5,39,43],options:[{label:"Complete - Return to Start",next:"diplopia-start"}],summary:"Discharge - Close Follow-up — review key clinical information before proceeding"}],h=["Classification","CN III Palsy","CN IV Palsy","CN VI Palsy","INO & Special","Red Flags & Dispo"],j=[{num:1,text:"De Lott LB, Kerber KA, Lee PP, et al. Diplopia-related ambulatory and emergency department visits in the United States, 2003-2012. JAMA Ophthalmol. 2017;135(12):1339-1344. PMID 29075739."},{num:2,text:"Comer RM, Dawson E, Plant G, et al. Causes and outcomes for patients presenting with diplopia to an eye casualty department. Eye (Lond). 2007;21(3):413-418. PMID 16732215."},{num:3,text:"Rush JA, Younge BR. Paralysis of cranial nerves III, IV, and VI: cause and prognosis in 1,000 cases. Arch Ophthalmol. 1981;99(1):76-79. PMID 7458744."},{num:4,text:"Najem K, Asuncion RMD, Margolin E. Diplopia. StatPearls [Internet]. Treasure Island, FL: StatPearls Publishing; 2026. PMID 28722934. [Tertiary reference work - background/orientation only, not the basis for any dose or threshold.]"},{num:5,text:"Kedar S. Symptomatic treatment of neuro-ophthalmic visual disturbances. Continuum (Minneap Minn). 2025;31(2):566-582. PMID 40179409."},{num:6,text:"Fang C, Leavitt JA, Hodge DO, et al. Incidence and etiologies of acquired third nerve palsy using a population-based method. JAMA Ophthalmol. 2017;135(1):23-28. PMID 27893002."},{num:7,text:"Jacobson DM. Pupil involvement in patients with diabetes-associated oculomotor nerve palsy. Arch Ophthalmol. 1998;116(6):723-727. PMID 9639439."},{num:8,text:"Jacobson DM. Relative pupil-sparing third nerve palsy: etiology and clinical variables predictive of a mass. Neurology. 2001;56(6):797-798. PMID 11274322."},{num:9,text:"Menke J, Larsen J, Kallenberg K. Diagnosing cerebral aneurysms by computed tomographic angiography: meta-analysis. Ann Neurol. 2011;69(4):646-654. PMID 21391230."},{num:10,text:"Elmalem VI, Hudgins PA, Bruce BB, et al. Underdiagnosis of posterior communicating artery aneurysm in noninvasive brain vascular studies. J Neuroophthalmol. 2011;31(2):103-109. PMID 21150642."},{num:11,text:"Thompson BG, Brown RD Jr, Amin-Hanjani S, et al. Guidelines for the management of patients with unruptured intracranial aneurysms: a guideline from the American Heart Association/American Stroke Association. Stroke. 2015;46(8):2368-2400. PMID 26089327."},{num:12,text:"Molyneux AJ, Birks J, Clarke A, et al. Durability of endovascular coiling versus neurosurgical clipping of ruptured cerebral aneurysms: 18-year follow-up of the UK cohort of ISAT. Lancet. 2015;385(9969):691-697. PMID 25465111."},{num:13,text:"Modi P, Singh J. Cranial nerve III palsy (oculomotor palsy). StatPearls [Internet]. Treasure Island, FL: StatPearls Publishing; 2026. PMID 30252368. [Tertiary reference work - background/orientation only.]"},{num:14,text:"Dosunmu EO, Hatt SR, Leske DA, et al. Incidence and etiology of presumed fourth cranial nerve palsy: a population-based study. Am J Ophthalmol. 2018;185:110-114. PMID 29102606."},{num:15,text:"Kushner BJ. Errors in the three-step test in the diagnosis of vertical strabismus. Ophthalmology. 1989;96(1):127-132. PMID 2919044."},{num:16,text:"Khanam S, Sood G. Trochlear nerve palsy. StatPearls [Internet]. Treasure Island, FL: StatPearls Publishing; 2026. PMID 33351409. [Tertiary reference work - background/orientation only.]"},{num:17,text:"Patel SV, Mutyala S, Leske DA, et al. Incidence, associations, and evaluation of sixth nerve palsy using a population-based method. Ophthalmology. 2004;111(2):369-375. PMID 15019392."},{num:18,text:"Chi SL, Bhatti MT. The diagnostic dilemma of neuro-imaging in acute isolated sixth nerve palsy. Curr Opin Ophthalmol. 2009;20(6):423-429. PMID 19696672."},{num:19,text:"Graham C, Gurnani B, Mohseni M. Abducens nerve palsy. StatPearls [Internet]. Treasure Island, FL: StatPearls Publishing; 2026. PMID 29489275. [Tertiary reference work - background/orientation only.]"},{num:20,text:"Friedman DI, Liu GT, Digre KB. Revised diagnostic criteria for the pseudotumor cerebri syndrome in adults and children. Neurology. 2013;81(13):1159-1165. PMID 23966248."},{num:21,text:"Wall M, George D. Idiopathic intracranial hypertension: a prospective study of 50 patients. Brain. 1991;114(Pt 1A):155-180. PMID 1998880."},{num:22,text:"Wall M, Kupersmith MJ, Kieburtz KD, et al. The Idiopathic Intracranial Hypertension Treatment Trial: clinical profile at baseline. JAMA Neurol. 2014;71(6):693-701. PMID 24756302."},{num:23,text:"Schmit C, Keller F, Gottfried T, et al. The diagnosis, management, and outcomes of Gradenigo syndrome in children: a scoping review of the literature. Diagnostics (Basel). 2025;15(17):2193. PMID 40941679."},{num:24,text:"Keane JR. Internuclear ophthalmoplegia: unusual causes in 114 of 410 patients. Arch Neurol. 2005;62(5):714-717. PMID 15883257."},{num:25,text:"Muri RM, Meienberg O. The clinical spectrum of internuclear ophthalmoplegia in multiple sclerosis. Arch Neurol. 1985;42(9):851-855. PMID 4026628."},{num:26,text:"Kraker JA, Xu SC, Flanagan EP, et al. Ocular manifestations of multiple sclerosis: a population-based study. J Neuroophthalmol. 2024;44(2):157-161. PMID 38457238."},{num:27,text:"Feroze KB, Wang J. Internuclear ophthalmoplegia. StatPearls [Internet]. Treasure Island, FL: StatPearls Publishing; 2026. PMID 28722999. [Tertiary reference work - background/orientation only.]"},{num:28,text:"Chalela JA, Kidwell CS, Nentwich LM, et al. Magnetic resonance imaging and computed tomography in emergency assessment of patients with suspected acute stroke: a prospective comparison. Lancet. 2007;369(9558):293-298. PMID 17258669."},{num:29,text:"Tarnutzer AA, Lee SH, Robinson KA, et al. ED misdiagnosis of cerebrovascular events in the era of modern neuroimaging: a meta-analysis. Neurology. 2017;88(15):1468-1477. PMID 28356464."},{num:30,text:"Bhatti MT. Orbital syndromes. Semin Neurol. 2007;27(3):269-287. PMID 17577868."},{num:31,text:"Ebright JR, Pace MT, Niazi AF. Septic thrombosis of the cavernous sinuses. Arch Intern Med. 2001;161(22):2671-2676. PMID 11732931."},{num:32,text:"Plewa MC, Hall WA. Cavernous sinus thrombosis. StatPearls [Internet]. Treasure Island, FL: StatPearls Publishing; 2026. PMID 28846357. [Tertiary reference work - background/orientation only.]"},{num:33,text:"Saposnik G, Bushnell C, Coutinho JM, et al. Diagnosis and management of cerebral venous thrombosis: a scientific statement from the American Heart Association. Stroke. 2024;55(3):e77-e90. PMID 38284265."},{num:34,text:"Cornely OA, Alastruey-Izquierdo A, Arenz D, et al. Global guideline for the diagnosis and management of mucormycosis: an initiative of the European Confederation of Medical Mycology in cooperation with the Mycoses Study Group Education and Research Consortium. Lancet Infect Dis. 2019;19(12):e405-e421. PMID 31699664."},{num:35,text:"Ertilav E, Akyol A. Evaluation of patients with painful ophthalmoplegia for benign and secondary etiologies. Neuroophthalmology. 2024;48(5):338-347. PMID 39145318."},{num:36,text:"Golnik KC, Pena R, Lee AG, et al. An ice test for the diagnosis of myasthenia gravis. Ophthalmology. 1999;106(7):1282-1286. PMID 10406606."},{num:37,text:"Chatzistefanou KI, Kouris T, Iliakis E, et al. The ice pack test in the differential diagnosis of myasthenic diplopia. Ophthalmology. 2009;116(11):2236-2243. PMID 19744729."},{num:38,text:"Giannoccaro MP, Paolucci M, Zenesini C, et al. Comparison of ice pack test and single-fiber EMG diagnostic accuracy in patients referred for myasthenic ptosis. Neurology. 2020;95(13):e1800-e1806. PMID 32788239."},{num:39,text:"Narayanaswami P, Sanders DB, Wolfe G, et al. International consensus guidance for management of myasthenia gravis: 2020 update. Neurology. 2021;96(3):114-122. PMID 33144515."},{num:40,text:"Beloor Suresh A, Asuncion RMD. Myasthenia gravis. StatPearls [Internet]. Treasure Island, FL: StatPearls Publishing; 2026. PMID 32644757. [Tertiary reference work - background/orientation only.]"},{num:41,text:"Smetana GW, Shmerling RH. Does this patient have temporal arteritis? JAMA. 2002;287(1):92-101. PMID 11754714."},{num:42,text:"Hayreh SS, Podhajsky PA, Raman R, et al. Giant cell arteritis: validity and reliability of various diagnostic criteria. Am J Ophthalmol. 1997;123(3):285-296. PMID 9063237."},{num:43,text:"Kermani TA, Schmidt J, Crowson CS, et al. Utility of erythrocyte sedimentation rate and C-reactive protein for the diagnosis of giant cell arteritis. Semin Arthritis Rheum. 2012;41(6):866-871. PMID 22119103."},{num:44,text:"Walvick MD, Walvick MP. Giant cell arteritis: laboratory predictors of a positive temporal artery biopsy. Ophthalmology. 2011;118(6):1201-1204. PMID 21232803."},{num:45,text:"Maz M, Chung SA, Abril A, et al. 2021 American College of Rheumatology/Vasculitis Foundation guideline for the management of giant cell arteritis and Takayasu arteritis. Arthritis Rheumatol. 2021;73(8):1349-1365. PMID 34235884."},{num:46,text:"Ponte C, Grayson PC, Robson JC, et al. 2022 American College of Rheumatology/EULAR classification criteria for giant cell arteritis. Ann Rheum Dis. 2022;81(12):1647-1653. PMID 36351706."},{num:47,text:"Hayreh SS, Zimmerman B. Visual deterioration in giant cell arteritis patients while on high doses of corticosteroid therapy. Ophthalmology. 2003;110(6):1204-1215. PMID 12799248."},{num:48,text:"Galvin R, Brathen G, Ivashynka A, et al. EFNS guidelines for diagnosis, therapy and prevention of Wernicke encephalopathy. Eur J Neurol. 2010;17(12):1408-1418. PMID 20642790."}];export{c as DIPLOPIA_NODES,h as DIPLOPIA_MODULE_LABELS,b as DIPLOPIA_CRITICAL_ACTIONS,j as DIPLOPIA_CITATIONS};
