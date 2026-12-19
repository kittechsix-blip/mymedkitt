import"./shared-6bmb288d.js";var a=["Recognition","GCA Screen","Stroke Workup","Etiology","Treatment","Disposition"],b=[{text:"TMVL = retinal TIA equivalent — stroke risk 5-10% at 1 year, highest in first 7 days",nodeId:"af-start"},{text:"Check ESR/CRP in ALL patients ≥50 — GCA can cause permanent bilateral blindness",nodeId:"af-gca-screen"},{text:"If CRAO (persistent vision loss) <4.5 hours, consider IV tPA per stroke protocol",nodeId:"af-crao-check"},{text:"Carotid imaging mandatory — CEA indicated for symptomatic stenosis ≥50%",nodeId:"af-carotid"},{text:"Start DAPT (aspirin + clopidogrel) within 24h for high-risk TIA/minor stroke",nodeId:"af-antiplatelet"},{text:"MRI-DWI preferred — 20-30% of TMVL patients have silent acute infarcts",nodeId:"af-stroke-workup"}],c=[{num:1,text:"American Academy of Ophthalmology Preferred Practice Pattern Retina/Vitreous Committee; Flaxel CJ, Kovach JL, Bailey ST, et al. Retinal and Ophthalmic Artery Occlusions Preferred Practice Pattern. Ophthalmology. 2025;132(4):P270-P302. doi:10.1016/j.ophtha.2024.12.024"},{num:2,text:"Biousse V, Nahab F, Newman NJ. Management of acute retinal ischemia: follow the guidelines! Ophthalmology. 2018;125(10):1597-1607. doi:10.1016/j.ophtha.2018.03.054"},{num:3,text:"Johnston SC, Rothwell PM, Nguyen-Huynh MN, et al. Validation and refinement of scores to predict very early stroke risk after transient ischaemic attack (ABCD2). Lancet. 2007;369(9558):283-292. doi:10.1016/S0140-6736(07)60150-0"},{num:4,text:"Wang Y, Wang Y, Zhao X, et al; CHANCE Investigators. Clopidogrel with aspirin in acute minor stroke or transient ischemic attack. N Engl J Med. 2013;369(1):11-19. doi:10.1056/NEJMoa1215340"},{num:5,text:"Johnston SC, Easton JD, Farrant M, et al; POINT Investigators. Clopidogrel and aspirin in acute ischemic stroke and high-risk TIA. N Engl J Med. 2018;379(3):215-225. doi:10.1056/NEJMoa1800410"},{num:6,text:"Mac Grory B, Schrag M, Biousse V, et al; American Heart Association Stroke Council. Management of central retinal artery occlusion: a scientific statement from the American Heart Association. Stroke. 2021;52(6):e282-e294. doi:10.1161/STR.0000000000000366"},{num:7,text:"Maz M, Chung SA, Abril A, et al. 2021 American College of Rheumatology/Vasculitis Foundation Guideline for the Management of Giant Cell Arteritis and Takayasu Arteritis. Arthritis Rheumatol. 2021;73(8):1349-1365. doi:10.1002/art.41774"},{num:8,text:"Hunder GG, Bloch DA, Michel BA, et al. The American College of Rheumatology 1990 criteria for the classification of giant cell arteritis. Arthritis Rheum. 1990;33(8):1122-1128."},{num:9,text:"North American Symptomatic Carotid Endarterectomy Trial Collaborators. Beneficial effect of carotid endarterectomy in symptomatic patients with high-grade carotid stenosis. N Engl J Med. 1991;325(7):445-453."},{num:10,text:"Shahjouei S, Bavarsad Shahripour R, Dumitrascu OM. Thrombolysis for central retinal artery occlusion: an individual participant-level meta-analysis. Int J Stroke. 2024;19(1):29-39. doi:10.1177/17474930231189352"},{num:11,text:"Kaur K, Najem K, Margolin E. Amaurosis Fugax. StatPearls [Internet]. Treasure Island (FL): StatPearls Publishing; updated January 21, 2025. NCBI Bookshelf ID: NBK470528."},{num:12,text:"Douglas VP, Rachapudi SS, Davila-Siliezar P, Laylani NAR, Lee AG. Transient monocular visual loss (amaurosis fugax): how does age impact diagnosis? Ophthalmol Ther. 2024;13(6):1417-1425. doi:10.1007/s40123-024-00932-z"},{num:13,text:"Kleindorfer DO, Towfighi A, Chaturvedi S, et al. 2021 Guideline for the Prevention of Stroke in Patients With Stroke and Transient Ischemic Attack: a guideline from the American Heart Association/American Stroke Association. Stroke. 2021;52(7):e364-e467. doi:10.1161/STR.0000000000000375"},{num:14,text:"Steffel J, Collins R, Antz M, et al. 2021 European Heart Rhythm Association Practical Guide on the Use of Non-Vitamin K Antagonist Oral Anticoagulants in Patients with Atrial Fibrillation. Europace. 2021;23(10):1612-1676. doi:10.1093/europace/euab065"}],d=[{id:"af-start",type:"info",module:1,title:"Transient Monocular Vision Loss (TMVL)",body:`**Amaurosis fugax = "Eye TIA"**

**Classic presentation:**
• **Painless** monocular vision loss
• "Curtain" or "shade" descending over visual field
• Duration seconds to minutes (usually <15 min)
• Complete spontaneous recovery

**This is a stroke equivalent:**
• 5-10% stroke risk at 1 year
• Highest risk in first **7 days**
• 20-30% have silent infarcts on MRI-DWI

**This consult covers:**
• Module 1: Recognition
• Module 2: GCA Screen
• Module 3: Stroke Workup
• Module 4: Etiology
• Module 5: Treatment
• Module 6: Disposition`,citation:[1,2,6,11],next:"af-vision-status",summary:"TMVL = eye TIA. 5-10% stroke risk at 1 year. Highest risk first 7 days.",skippable:!0},{id:"af-vision-status",type:"question",module:1,title:"Vision Status",body:`**Assess current vision status:**

Is vision loss **still present** or has it **resolved**?

**Persistent vision loss (>1 hour) = possible CRAO (eye stroke)**
• Central Retinal Artery Occlusion
• Time-critical treatment consideration
• May qualify for IV tPA if <4.5 hours`,citation:[1,2,10],options:[{label:"Vision Loss PERSISTENT (>1 hour)",next:"af-crao-check",description:"Possible CRAO — eye stroke",urgency:"critical"},{label:"Vision RESOLVED (transient)",next:"af-verify-monocular",description:"Classic amaurosis fugax"}],summary:"Persistent vision loss = CRAO (eye stroke). Resolved = amaurosis fugax."},{id:"af-crao-check",type:"info",module:1,title:"⚠️ Possible CRAO — Eye Stroke",body:`**Central Retinal Artery Occlusion (CRAO)**

If vision loss **persistent >1 hour**, this may be CRAO (completed "eye stroke").

**Classic Fundoscopic Findings:**
• Pale, edematous retina
• **Cherry-red spot** at macula
• Box-car segmentation of retinal vessels
• Retinal whitening

**Time-Critical Treatment:**
| Time Window | Action |
|-------------|--------|
| **<4.5 hours** | Consider **IV tPA** per stroke protocol |
| **<24 hours** | Emergent ophthalmology + stroke consult |
| **>24 hours** | Workup still needed, but no acute reperfusion |

**Activate stroke code if <4.5 hours from symptom onset.**`,citation:[1,2,6,10],next:"af-gca-screen",summary:"CRAO = eye stroke. <4.5h: consider IV tPA. Always consult ophthalmology and stroke.",safetyLevel:"critical"},{id:"af-verify-monocular",type:"question",module:1,title:"Confirm Monocular vs Binocular",body:`**Critical distinction:**

| Feature | Monocular (Eye) | Binocular (Brain) |
|---------|-----------------|-------------------|
| Cover test | Resolves when affected eye covered | Persists with either eye covered |
| Anatomy | Retina, optic nerve, ophthalmic artery | Chiasm, optic tract, occipital cortex |
| Implies | Carotid/ophthalmic artery disease | Vertebrobasilar or posterior circulation |

**Ask:** "When you covered one eye at a time, which eye couldn't see?"

If patient is unsure: **Assume monocular** and proceed with full workup.`,citation:[11,12],options:[{label:"Monocular (one eye)",next:"af-gca-screen",description:"Carotid/ophthalmic artery territory"},{label:"Binocular / Hemianopia",next:"af-binocular",description:"Posterior circulation"},{label:"Uncertain",next:"af-gca-screen",description:"Proceed with full workup"}],summary:"Monocular = carotid territory. Binocular = posterior circulation. If uncertain, assume monocular."},{id:"af-binocular",type:"info",module:1,title:"Binocular = Posterior Circulation",body:`**Binocular transient vision loss suggests:**

• Vertebrobasilar TIA
• Posterior circulation stroke
• Occipital cortex ischemia

**Key features:**
• Homonymous hemianopia (same side of vision in both eyes)
• May have associated symptoms: vertigo, diplopia, ataxia, dysarthria

**Workup:**
• MRI brain with DWI
• MRA/CTA head AND neck (including vertebral arteries)
• Echocardiogram
• Telemetry for AF

**Proceed with stroke TIA workup — this is NOT amaurosis fugax.**`,citation:[11,13],next:"af-gca-screen",summary:"Binocular TVL = posterior circulation. Full stroke workup needed."},{id:"af-gca-screen",type:"question",module:2,title:"\uD83D\uDEA8 Giant Cell Arteritis Screen",body:`**MANDATORY in ALL patients ≥50 years old**

GCA can cause **permanent bilateral blindness** within hours if untreated.

**GCA Red Flags:**
| Finding | Significance |
|---------|-------------|
| New headache | Classic, especially temporal |
| Jaw claudication | Highly specific (LR+ 4.2) |
| Scalp tenderness | Pain brushing hair |
| Temporal artery abnormality | Tender, thickened, reduced pulse |
| Constitutional symptoms | Fever, weight loss, fatigue |
| Polymyalgia rheumatica | Proximal muscle pain/stiffness |

**Order STAT:** ESR + CRP`,citation:[7,8],options:[{label:"Yes — GCA Possible (≥50 or red flags)",next:"af-gca-labs",description:"Order ESR/CRP STAT",urgency:"urgent"},{label:"No — Age <50, No Red Flags",next:"af-stroke-workup",description:"Low GCA risk, proceed to TIA workup"}],summary:"Screen ALL patients ≥50 for GCA. Order ESR + CRP STAT."},{id:"af-gca-labs",type:"question",module:2,title:"GCA Laboratory Evaluation",body:`**Order STAT:**
• **ESR** (Westergren method)
• **CRP**
• **CBC** (look for thrombocytosis)

**Interpretation:**

| ESR/CRP | Action |
|---------|--------|
| ESR ≥50 mm/hr OR CRP ≥10 mg/L | **High suspicion — start steroids** |
| Both elevated | Specificity 97% for GCA |
| Both normal | NPV ~96%, but does NOT rule out GCA if clinical suspicion high |

**~4% of GCA patients have normal ESR AND CRP**`,citation:[7,8],options:[{label:"Yes — Elevated Markers",next:"af-gca-treat",description:"ESR ≥50 or CRP ≥10",urgency:"critical"},{label:"No — Normal Markers",next:"af-gca-normal-labs",description:"Assess clinical suspicion"}],summary:"ESR ≥50 or CRP ≥10 = start steroids. 4% of GCA have normal labs."},{id:"af-gca-treat",type:"info",module:2,title:"\uD83D\uDD34 Start GCA Treatment Immediately",body:`**Do NOT wait for biopsy — treat empirically!**

**Vision-Threatening GCA (TMVL, diplopia, vision loss):**

| Severity | Treatment |
|----------|----------|
| **High-dose IV** | Methylprednisolone **1g IV daily x 3 days** |
| **Alternative** | Prednisone 1 mg/kg/day (max 80mg) if IV unavailable |

**After IV pulse:**
• Transition to oral prednisone 1 mg/kg/day
• Arrange temporal artery biopsy within 2 weeks
• Rheumatology consult

**Temporal Artery Biopsy:**
• Can be performed up to 2 weeks after starting steroids
• Need ≥1.5 cm specimen
• False-negative rate ~10-15% (skip lesions)

**Admit for IV steroids and close monitoring.**`,citation:[7,8],next:"af-stroke-workup",summary:"Start methylpred 1g IV x3 days. Biopsy within 2 weeks. Do NOT wait for biopsy.",safetyLevel:"critical"},{id:"af-gca-normal-labs",type:"question",module:2,title:"Normal Labs — Clinical Decision",body:`**ESR and CRP are normal, but...**

~4% of biopsy-proven GCA patients have normal inflammatory markers.

**High Clinical Suspicion Features:**
• Classic temporal headache
• Jaw claudication (highly specific)
• Temporal artery abnormality on exam
• PMR symptoms
• Visual symptoms in BOTH eyes

**Decision:**

| Clinical Picture | Action |
|-----------------|--------|
| High suspicion | Start steroids anyway, pursue biopsy |
| Low suspicion | Proceed with stroke TIA workup |`,citation:[7],options:[{label:"Yes — High Clinical Suspicion",next:"af-gca-treat",description:"Start steroids despite normal labs"},{label:"No — Low Suspicion",next:"af-stroke-workup",description:"Proceed with TIA workup"}],summary:"4% of GCA have normal ESR/CRP. If high clinical suspicion, treat anyway."},{id:"af-stroke-workup",type:"info",module:3,title:"Stroke/TIA Workup",body:`**TMVL = Retinal TIA — requires full stroke workup**

**Essential Studies:**

| Study | Rationale |
|-------|-----------|
| **MRI Brain with DWI** | 20-30% have silent infarcts; preferred over CT |
| **MRA or CTA Head/Neck** | Carotid + intracranial vessel imaging |
| **Carotid Doppler** | If CTA/MRA not available |
| **ECG** | Screen for atrial fibrillation |
| **Echocardiogram** | Cardiac source of emboli |
| **Telemetry** | Detect paroxysmal AF |
| **Labs** | CBC, BMP, glucose, lipid panel, HbA1c, coags |

**Calculate ABCD² Score** to risk-stratify (see toolbar).

**Time is critical — imaging within 24 hours per AHA/ASA guidelines.**`,citation:[2,3,6,13],next:"af-carotid",summary:"MRI-DWI preferred (20-30% have silent infarcts). CTA/MRA head and neck. ECG, echo, telemetry."},{id:"af-carotid",type:"question",module:4,title:"Carotid Artery Evaluation",body:`**Carotid stenosis is the most common cause of TMVL**

**Imaging Findings:**

| Stenosis | Significance |
|----------|-------------|
| **<50%** | Medical management |
| **50-69%** | CEA beneficial if symptomatic (NNT ~22) |
| **70-99%** | CEA strongly indicated if symptomatic (NNT ~6) |
| **100%** | Occluded — no intervention, medical management |

**Symptomatic = ipsilateral TIA/stroke within 6 months**

**Timing of CEA:**
• Best outcomes if performed **within 2 weeks** of event
• After 48 hours but before 14 days from symptom onset
• Must be neurologically stable`,citation:[9,13],options:[{label:"≥70% Stenosis",next:"af-cea-indicated",description:"CEA strongly indicated",urgency:"urgent"},{label:"50-69% Stenosis",next:"af-cea-consider",description:"CEA may be beneficial"},{label:"<50% or Imaging Pending",next:"af-other-etiologies",description:"Consider other causes"}],summary:"Carotid stenosis most common cause. ≥70% stenosis = CEA indicated (NNT ~6)."},{id:"af-cea-indicated",type:"info",module:4,title:"✅ CEA Strongly Indicated",body:`**Symptomatic carotid stenosis ≥70%**

**Carotid Endarterectomy (CEA):**
• NNT ~6 to prevent stroke
• Should be performed within **2 weeks** of event
• Requires center with <3% perioperative complication rate

**Urgent Vascular Surgery Consult**

**CEA vs CAS (Carotid Artery Stenting):**
• CEA is first-line for most patients
• CAS may be considered if:
  - High surgical risk
  - Radiation-induced stenosis
  - Prior CEA with restenosis
  - Lesion above C2

**While awaiting CEA:**
• Start antiplatelet therapy
• High-intensity statin
• Blood pressure control
• Smoking cessation`,citation:[9,13],next:"af-antiplatelet",summary:"CEA within 2 weeks. NNT ~6. Start antiplatelets + statin while awaiting surgery."},{id:"af-cea-consider",type:"info",module:4,title:"Consider CEA (50-69% Stenosis)",body:`**Symptomatic carotid stenosis 50-69%**

**CEA may be beneficial:**
• NNT ~22 to prevent stroke (less benefit than ≥70%)
• Consider patient factors:
  - Age (benefit greater in older patients)
  - Sex (men benefit more than women)
  - Comorbidities
  - Center's surgical complication rate

**Discuss with Vascular Surgery**

**If NOT pursuing CEA:**
• Aggressive medical management
• DAPT (aspirin + clopidogrel x 21 days)
• High-intensity statin
• Risk factor modification`,citation:[9,13],next:"af-antiplatelet",summary:"CEA may benefit (NNT ~22). Discuss with vascular surgery. Aggressive medical management."},{id:"af-other-etiologies",type:"info",module:4,title:"Other Etiologies of TMVL",body:`**If carotid stenosis <50%, consider other causes:**

**Cardioembolic:**
• Atrial fibrillation
• Patent foramen ovale
• Valvular disease
• LV thrombus
• Recent MI

**Other Vascular:**
• Carotid dissection (trauma, neck manipulation)
• Ophthalmic artery stenosis
• Hyperviscosity syndromes

**Non-Ischemic TMVL:**
| Cause | Features |
|-------|----------|
| **Ocular migraine** | Positive symptoms (scintillations), headache follows |
| **Papilledema** | Bilateral, seconds duration, positional |
| **Angle-closure glaucoma** | Pain, halos, red eye |
| **Dry eye** | Very brief, clears with blinking |
| **Uhthoff phenomenon** | MS patient, triggered by heat/exercise |

Echo and telemetry essential for cardiac source workup.`,citation:[11,12],next:"af-antiplatelet",summary:"Consider: AF, PFO, valve disease, dissection, migraine. Complete cardiac workup."},{id:"af-antiplatelet",type:"question",module:5,title:"Antiplatelet Therapy",body:`**DAPT for High-Risk TIA / Minor Stroke**

Based on CHANCE and POINT trials:

**Indications for DAPT:**
• ABCD² score ≥4 (high-risk TIA)
• Minor ischemic stroke (NIHSS ≤3)
• Non-cardioembolic

**DAPT Protocol:**

| Day | Aspirin | Clopidogrel |
|-----|---------|-------------|
| Day 1 | 325 mg load | 300-600 mg load |
| Days 2-21 | 81 mg daily | 75 mg daily |
| Day 22+ | 81 mg daily | STOP |

**Duration:** 21 days of DAPT, then aspirin monotherapy

**Start within 24 hours** (ideally within 12 hours)`,citation:[4,5,13],options:[{label:"DAPT Started (non-cardioembolic)",next:"af-secondary-prevention",description:"Aspirin + clopidogrel x 21 days"},{label:"Cardioembolic — Need Anticoagulation",next:"af-anticoag",description:"AF or cardiac source"}],summary:"DAPT x 21 days for high-risk TIA (ABCD² ≥4). Load aspirin + clopidogrel Day 1."},{id:"af-anticoag",type:"info",module:5,title:"Anticoagulation for Cardioembolic Source",body:`**If atrial fibrillation or other cardioembolic source identified:**

**For Atrial Fibrillation:**

| Timing | Recommendation |
|--------|----------------|
| TIA (no infarct) | Start DOAC immediately |
| Small infarct | Start DOAC in 1-3 days |
| Moderate infarct | Start DOAC in 6-7 days |
| Large infarct | Start DOAC in 12-14 days |

**DOAC Options:**
• Apixaban 5 mg BID (preferred)
• Rivaroxaban 20 mg daily
• Dabigatran 150 mg BID
• Edoxaban 60 mg daily

**Do NOT combine DOAC with DAPT** unless specific indication (e.g., recent stent).

Hold antiplatelet when starting anticoagulation.`,citation:[13,14],next:"af-secondary-prevention",summary:"AF: start DOAC (timing depends on infarct size). Do not combine DOAC + DAPT."},{id:"af-secondary-prevention",type:"info",module:5,title:"Secondary Prevention",body:`**Risk Factor Modification**

| Target | Goal |
|--------|------|
| **Blood Pressure** | <130/80 mmHg |
| **LDL Cholesterol** | <70 mg/dL (high-intensity statin) |
| **HbA1c** | <7% |
| **Smoking** | Complete cessation |

**High-Intensity Statin:**
• Atorvastatin 40-80 mg daily
• Rosuvastatin 20-40 mg daily
• Start regardless of baseline LDL

**Lifestyle:**
• Mediterranean diet
• Regular exercise
• Limit alcohol
• Weight management

**Patient Education:**
• Recognize stroke symptoms (FAST)
• Call 911 immediately if symptoms recur
• Medication adherence critical`,citation:[13],next:"af-disposition",summary:"High-intensity statin. BP <130/80. LDL <70. Smoking cessation. Patient education."},{id:"af-disposition",type:"question",module:6,title:"Disposition Decision",body:`**AHA/ASA Recommendations:**

**Admit if:**
• ABCD² score ≥3 AND presenting within 72 hours
• Unable to complete workup within 24 hours as outpatient
• High-grade carotid stenosis requiring CEA
• Atrial fibrillation requiring anticoagulation initiation
• Persistent symptoms or fluctuating deficits
• Unable to ensure medication compliance
• GCA requiring IV steroids

**May discharge with expedited outpatient workup if:**
• ABCD² score 0-2
• Workup can be completed within 24-48 hours
• Reliable follow-up assured
• Medications started in ED

Calculate ABCD² score (see toolbar).`,citation:[3,6,13],options:[{label:"Admit — High Risk",next:"af-admit",description:"ABCD² ≥3 or unable to complete workup"},{label:"Discharge — Low Risk",next:"af-discharge",description:"ABCD² 0-2 with expedited follow-up"}],summary:"Admit if ABCD² ≥3 or unable to complete workup in 24h. Low risk may discharge with follow-up."},{id:"af-admit",type:"info",module:6,title:"Admission Orders",body:`**Inpatient Management:**

**Monitoring:**
• Telemetry x 24-48 hours minimum
• Neuro checks q4h
• BP monitoring (goal <130/80)

**Studies (if not completed in ED):**
• MRI brain with DWI
• MRA/CTA head and neck
• Echocardiogram (TTE, consider TEE if high suspicion)
• Extended cardiac monitoring if AF not found

**Consultations:**
• Neurology
• Vascular surgery if high-grade stenosis
• Ophthalmology if persistent visual symptoms
• Cardiology if AF or cardiac source

**Medications:**
• DAPT (if non-cardioembolic)
• High-intensity statin
• Continue home BP meds (hold if hypotensive)`,citation:[6,13],next:void 0,summary:"Telemetry, MRI-DWI, CTA/MRA, echo. Consult neuro, vascular surgery PRN, ophthalmology PRN."},{id:"af-discharge",type:"info",module:6,title:"Discharge with Expedited Follow-up",body:`**Low-Risk Discharge Criteria:**
• ABCD² score 0-2
• Complete workup can be done within 24-48 hours
• Patient reliable with good social support
• Medications started in ED

**Prescriptions:**
• Aspirin 325 mg x1, then 81 mg daily
• Clopidogrel 300 mg x1, then 75 mg daily x 21 days (if ABCD² ≥4)
• High-intensity statin (atorvastatin 80 mg or rosuvastatin 20 mg)

**Expedited Outpatient Workup:**
• Carotid Doppler: within 24-48 hours
• MRI brain: within 24-48 hours
• Echocardiogram: within 1 week
• Extended cardiac monitoring (Zio patch or Holter)

**Follow-up:**
• Stroke clinic or neurology: within 1 week
• PCP: within 1-2 weeks
• Ophthalmology: if any persistent visual symptoms

**Return Precautions:**
\uD83D\uDEA8 Return immediately if:
• Vision loss recurs
• Weakness, numbness, facial droop
• Speech difficulty
• Severe headache
• Any new neurological symptoms`,citation:[3,4,5,13],next:void 0,summary:"Carotid imaging within 24-48h. MRI within 24-48h. Neuro follow-up within 1 week. Clear return precautions."}];export{d as AMAUROSIS_FUGAX_NODES,a as AMAUROSIS_FUGAX_MODULE_LABELS,b as AMAUROSIS_FUGAX_CRITICAL_ACTIONS,c as AMAUROSIS_FUGAX_CITATIONS};
