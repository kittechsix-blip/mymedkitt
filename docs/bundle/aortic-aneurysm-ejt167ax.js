import"./shared-ak41wf4b.js";var a=[{id:"aortic-start",type:"question",module:1,title:"Aortic Emergency - Presentation",body:`[Aortic Emergencies Steps Summary](#/info/aortic-summary)

**Aortic emergencies are time-critical and often fatal.** Ruptured AAA mortality: >80% overall, 41-50% even with surgical repair. Untreated Type A dissection mortality: 1-2% per hour, 50% at 48 hours. [1][2]

**Key principle:** These conditions share overlapping presentations but require DIFFERENT management strategies. Misdiagnosis rate: up to 30% for both AAA and dissection. [3][4]

**High-risk features to recognize:**
- Abrupt-onset severe chest/back/abdominal pain
- Tearing or ripping quality
- Hypotension with abdominal or flank pain
- Pulse deficits or BP differential >20 mmHg between arms
- New aortic regurgitation murmur
- Neurologic deficits (stroke, syncope, paraplegia)

**Classic AAA triad:** Hypotension + back pain + pulsatile abdominal mass (present in <50% of cases) [3]`,citation:[1,2,3,4],calculatorLinks:[{id:"map-calculator",label:"MAP Calculator"}],options:[{label:"Suspected Aortic Dissection",description:"Chest/back pain, pulse deficits, BP differential, neurologic findings",next:"aortic-dissection-eval",urgency:"critical"},{label:"Suspected Ruptured AAA",description:"Abdominal/back pain, hypotension, pulsatile mass",next:"aortic-aaa-eval",urgency:"critical"},{label:"GI Bleeding After Aortic Repair",description:"Any vomited blood, black stool or rectal bleeding with an aortic graft or stent graft: aortoenteric fistula until proven otherwise",next:"aortic-graft-bleed",urgency:"critical"},{label:"Symptomatic Unruptured Aneurysm",description:"Known aneurysm with new pain but hemodynamically stable",next:"aortic-symptomatic",urgency:"urgent"},{label:"Incidental Aortic Aneurysm",description:"Discovered on imaging, asymptomatic",next:"aortic-incidental"}],summary:"Time-critical: ruptured AAA >80% mortality, untreated Type A dissection 1-2%/hour — misdiagnosis rate up to 30%"},{id:"aortic-dissection-eval",type:"info",module:1,title:"Aortic Dissection - Initial Evaluation",body:`**Aortic dissection = intimal tear with blood tracking into the media, creating a false lumen.**

**Stanford Classification:** [1][2]
- **Type A:** Involves ascending aorta (proximal to left subclavian). Surgical emergency. Mortality 1-2%/hour untreated.
- **Type B:** Descending aorta only (distal to left subclavian). Usually medical management unless complicated.

**Acute Aortic Syndromes (all evaluated similarly):** [5]
- Aortic dissection (85-95% of AAS)
- Intramural hematoma (5-25%)
- Penetrating atherosclerotic ulcer (2-7%)

**Risk factors:** Hypertension (70%), connective tissue disorders (Marfan, Ehlers-Danlos), bicuspid aortic valve, prior cardiac surgery, cocaine use, pregnancy (3rd trimester), aortic coarctation. [1][2]

**Physical exam findings (increase likelihood ratio):** [6]
- Pulse deficit (LR 5.7)
- BP differential >20 mmHg between arms (LR 5.7)
- Focal neurologic deficit (LR 5.7)
- New aortic regurgitation murmur

**Aortic Dissection Detection Risk Score**`,citation:[1,2,5,6],next:"aortic-add-rs",summary:"Type A (ascending) = surgical emergency; Type B (descending) = usually medical; pulse deficit/BP differential LR 5.7"},{id:"aortic-add-rs",type:"question",module:1,title:"ADD-RS Risk Stratification",body:`**Aortic Dissection Detection Risk Score (ADD-RS)** - use to guide diagnostic approach. [7][8]

**Score 1 point for EACH category present:**

**High-risk conditions:**
- Marfan syndrome or other connective tissue disease
- Family history of aortic disease
- Known aortic valve disease
- Known thoracic aortic aneurysm
- Prior aortic manipulation/surgery

**High-risk pain features:**
- Chest, back, or abdominal pain with:
  - Abrupt onset
  - Severe intensity
  - Ripping/tearing quality

**High-risk exam findings:**
- Pulse deficit or BP differential >20 mmHg
- Focal neurologic deficit + pain
- New aortic insufficiency murmur
- Hypotension or shock

**ADD-RS + D-dimer strategy:** [7][8]
- ADD-RS = 0 + D-dimer <500: 99.9% sensitivity for rule-out
- ADD-RS <= 1 + D-dimer <500: 98.9% sensitivity, can avoid ~50% of CTAs`,citation:[7,8],calculatorLinks:[{id:"add-rs",label:"ADD-RS Calculator"}],options:[{label:"ADD-RS >= 2 (High Risk)",description:"Immediate CTA without D-dimer",next:"aortic-imaging",urgency:"critical"},{label:"ADD-RS = 1 (Intermediate Risk)",description:"D-dimer may help; CTA if D-dimer elevated",next:"aortic-ddimer"},{label:"ADD-RS = 0 (Low Risk)",description:"D-dimer can reliably rule out if negative",next:"aortic-ddimer"}],summary:"ADD-RS ≥2 = immediate CTA; ADD-RS 0-1 + D-dimer <500 = 99% sensitivity rule-out, can avoid ~50% of CTAs"},{id:"aortic-ddimer",type:"question",module:2,title:"D-Dimer in Aortic Syndromes",body:`**D-dimer cutoff: 500 ng/mL** [7][8]

**Pooled performance (ADvISED study, n=1850):** [8]
- D-dimer sensitivity: 96.7%
- ADD-RS = 0 + D-dimer negative: failure rate 0.3% (1 AAS in 294 patients)
- ADD-RS <= 1 + D-dimer negative: failure rate 0.3% (3 AAS in 924 patients)

**Use D-dimer to RULE OUT, not to diagnose.** An elevated D-dimer is nonspecific and requires imaging.

**Cautions:** [7]
- May be falsely negative in thrombosed/chronic dissections
- Age-adjusted D-dimer (age x 10 for patients >50) may improve specificity
- Do NOT delay imaging in high-risk patients for D-dimer result

**D-dimer result:**`,citation:[7,8],options:[{label:"D-dimer Elevated (>= 500 ng/mL)",description:"Proceed to CTA",next:"aortic-imaging",urgency:"urgent"},{label:"D-dimer Negative (< 500 ng/mL)",description:"ADD-RS 0-1: AAS ruled out with ~99% sensitivity",next:"aortic-ruled-out"}],summary:"D-dimer to RULE OUT not diagnose — may be falsely negative in thrombosed/chronic dissections; do NOT delay CTA for high-risk"},{id:"aortic-imaging",type:"info",module:2,title:"Imaging Strategy",body:`**CT Angiography (CTA) is the diagnostic test of choice.** [1][5]

**CTA protocol:**
- ECG-gated if available (reduces motion artifact at aortic root)
- Arterial phase, thin-slice acquisition
- From thoracic inlet to femoral arteries (full aorta)
- Noncontrast series first (to distinguish IMH from other wall thickening)
- Sensitivity/specificity: approaching 100%

**Alternative modalities:**
- **TEE:** 98% sensitivity, useful in unstable patients going directly to OR
- **MRA:** Excellent but time-consuming, not for unstable patients
- **CXR:** Widened mediastinum (sensitivity 64%), abnormal aortic contour, pleural effusion (poor sensitivity)

**Bedside POCUS (SPEED Protocol):** Sensitivity 92%, specificity 91% [1]
1. Pericardial effusion (parasternal long axis)
2. Aortic outflow tract diameter >35 mm (measured inner wall to inner wall, <20 mm from annulus, end-diastole)
3. Intimal flap on abdominal aorta

**Labs to order simultaneously:**
- Type and screen (minimum 6-10 units RBCs)
- BMP, CBC, coags, troponin
- Lactate, CK (for rhabdomyolysis/ischemia)`,images:[{src:"images/aortic-aneurysm/aaa-ct.jpg",alt:"Axial contrast-enhanced CT scan showing a 4.8 × 3.8 cm infrarenal abdominal aortic aneurysm with mural thrombus",caption:"CT angiogram: infrarenal AAA (4.8 × 3.8 cm) with mural thrombus — CT is the gold standard for sizing and operative planning. (CC BY-SA 3.0, James Heilman MD)"}],citation:[1,5],next:"aortic-classify",summary:"CTA is gold standard (~100% sensitivity); POCUS SPEED protocol for unstable patients (92% sens); type and cross 6-10 units"},{id:"aortic-classify",type:"question",module:2,title:"Classification of Aortic Pathology",body:`**Based on CTA findings, classify the pathology:** [1][2][5]

**Aortic Dissection:**
- Intimal flap with true and false lumen
- Stanford A: ascending aorta involvement
- Stanford B: descending aorta only

**Intramural Hematoma (IMH):**
- Crescent-shaped aortic wall thickening >5 mm
- No intimal tear or false lumen visible
- Type A IMH: surgical mortality similar to dissection
- Type B IMH: medical management, ~10% spontaneous resolution

**Penetrating Atherosclerotic Ulcer (PAU):**
- Ulceration penetrating internal elastic lamina into media
- Most common in descending thoracic aorta (62%)
- Risk of progression to IMH, dissection, or rupture`,citation:[1,2,5],calculatorLinks:[{id:"aortic-type-guide",label:"Stanford Type A vs B"}],options:[{label:"Type A Dissection / IMH",description:"Involves ascending aorta - surgical emergency",next:"aortic-type-a",urgency:"critical"},{label:"Type B Dissection / IMH",description:"Descending aorta only - usually medical management",next:"aortic-type-b",urgency:"urgent"},{label:"Penetrating Ulcer (PAU)",description:"Individualized management based on symptoms and imaging",next:"aortic-pau"},{label:"Ruptured AAA",description:"Free or contained retroperitoneal rupture",next:"aortic-aaa-ruptured",urgency:"critical"}],summary:"Classify CTA findings: dissection (intimal flap), IMH (crescent wall thickening >5mm), PAU (ulceration into media), or ruptured AAA"},{id:"aortic-ruled-out",type:"result",module:2,title:"Acute Aortic Syndrome Ruled Out",body:`**ADD-RS 0-1 with negative D-dimer reliably excludes AAS.** [7][8]

Sensitivity of this combination: 98.9-99.9%

**Consider alternative diagnoses:**
- Acute coronary syndrome
- Pulmonary embolism
- Pericarditis
- Esophageal perforation (Boerhaave)
- Musculoskeletal pain
- Biliary/GI pathology

**Disposition:**
- If another diagnosis identified, treat appropriately
- If pain resolved and workup negative, may discharge with close follow-up
- Return precautions for recurrent severe pain, syncope, neurologic symptoms`,recommendation:"AAS ruled out with ADD-RS 0-1 + negative D-dimer. Pursue alternative diagnoses.",citation:[7,8]},{id:"aortic-hemo-dissection",type:"info",module:3,title:"Anti-Impulse Therapy - Dissection",body:`**Goal: Reduce aortic wall stress to prevent propagation and rupture.** [1][9]

**Hemodynamic Targets:**
- **SBP: 100-120 mmHg** (measure in arm with highest pressure)
- **Heart rate: 60-70 bpm** (higher acceptable with severe aortic regurgitation)
- **Adequate end-organ perfusion:** intact mentation, adequate urine output
- **Pain control:** persistent pain suggests ongoing dissection

**KEY: Beta-blocker FIRST before vasodilator.** Vasodilators alone cause reflex tachycardia, increasing dP/dt and promoting dissection propagation. [1][9]

**Beta-Blocker Selection (Target HR 60-70):**

| Agent | Onset | Duration | Dosing |
|-------|-------|----------|--------|
| [Esmolol](#/drug/esmolol/aortic dissection) | 1-2 min | 10-30 min | Load 500 mcg/kg; infuse 50-200 mcg/kg/min |
| [Labetalol](#/drug/labetalol/aortic dissection) | 5-10 min | 3-6 hrs | Push 20-40-80-80-80 mg q10 min |
| [Metoprolol](#/drug/metoprolol/aortic dissection) | ~5 min | Several hrs | 5 mg IV, repeat q5 min (max 15 mg) |

**Esmolol preferred in unstable patients** - immediately titratable, short half-life if hypotension develops. [1]`,citation:[1,9],calculatorLinks:[{id:"aortic-anti-impulse",label:"Anti-Impulse Calculator"}],treatment:{firstLine:{drug:"Esmolol",dose:"500 mcg/kg IV load, then 50-200 mcg/kg/min",route:"IV",frequency:"continuous infusion",duration:"until HR 60-70",notes:"Preferred in unstable patients - immediately titratable. Ultra-short half-life (10-30 min)."},alternative:{drug:"Labetalol",dose:"20 mg IV over 2 min, then 40-80-80-80 mg q10 min (max 300 mg total)",route:"IV",frequency:"q10 min PRN",duration:"until HR 60-70 and SBP 100-120",notes:"Combined alpha/beta blocker. Longer duration (3-6 hrs). May use infusion 1-2 mg/min."},monitoring:"Continuous BP and HR monitoring. Target HR 60-70 bpm, SBP 100-120 mmHg."},next:"aortic-vasodilator",summary:"Beta-blocker FIRST (HR 60-70, SBP 100-120) — esmolol preferred for unstable; vasodilators alone cause reflex tachycardia",safetyLevel:"critical"},{id:"aortic-vasodilator",type:"info",module:3,title:"Vasodilator Therapy",body:`**Add vasodilator AFTER beta-blocker if SBP remains >120 mmHg.** [1][9]

**Vasodilator options:**

**[Nicardipine](#/drug/nicardipine/aortic dissection)** - Excellent first choice
- Start 5 mg/hr, titrate by 2.5 mg/hr q5-15 min
- Max 15 mg/hr
- No reflex tachycardia when beta-blocked

**[Clevidipine](#/drug/clevidipine/aortic dissection)** - Preferred if available
- Ultra-short half-life (1-2 min)
- Start 1-2 mg/hr, titrate by doubling q90 sec
- Max 32 mg/hr

**Sodium Nitroprusside** - Historical agent, less preferred
- 0.25-10 mcg/kg/min
- Risk of cyanide toxicity with prolonged use
- Requires arterial line

**CCB alternative if beta-blocker contraindicated:**
- [Diltiazem](#/drug/diltiazem/aortic dissection) 0.25 mg/kg IV over 2 min, then 5-15 mg/hr infusion (max 15 mg/hr)
- Use if asthma/COPD precludes beta-blocker`,citation:[1,9],treatment:{firstLine:{drug:"Nicardipine",dose:"5 mg/hr, titrate by 2.5 mg/hr q5-15 min",route:"IV",frequency:"continuous infusion",duration:"until SBP 100-120",notes:"Add AFTER beta-blocker achieves HR goal. Max 15 mg/hr."},alternative:{drug:"Clevidipine",dose:"1-2 mg/hr, double q90 sec",route:"IV",frequency:"continuous infusion",duration:"until SBP 100-120",notes:"Ultra-short half-life. Preferred if available. Max 32 mg/hr."},monitoring:"Arterial line recommended. Target SBP 100-120 mmHg."},next:"aortic-hypotensive",summary:"Add vasodilator AFTER beta-blocker if SBP>120 — nicardipine first choice, clevidipine if available (1-2min half-life)"},{id:"aortic-hypotensive",type:"info",module:3,title:"Hypotensive Dissection Management",body:`**Hypotension occurs in up to 25% of Type A dissections, <5% of Type B.** [1]

**Causes of hypotension in dissection:**
- Severe aortic regurgitation
- Hemopericardium with tamponade
- Occluding MI (RCA or left main involvement)
- Aortic rupture/hemorrhage
- Pseudohypotension (limb artery occlusion)
- Mesenteric ischemia

**Management:**
- Check BP in BOTH arms and legs - use highest pressure for management
- If unilateral arm hypotension with adequate contralateral pressure, this is pseudohypotension
- **Vasopressor:** [Norepinephrine](#/drug/norepinephrine/aortic dissection) - maintain MAP ~65 mmHg, HR 60-80 bpm
- Avoid pure alpha-agonists (phenylephrine) - reflex bradycardia with already compromised cardiac output

**Cardiac tamponade:**
- Pericardiocentesis is temporizing ONLY if surgical delay
- Small-volume drainage (just enough to restore BP) - risk of precipitating complete rupture
- Definitive treatment is emergent surgery

**Most hypotensive Type A dissections require IMMEDIATE surgery** - do not delay for optimization. [1]`,citation:[1],treatment:{firstLine:{drug:"Norepinephrine",dose:"0.05-0.5 mcg/kg/min",route:"IV",frequency:"continuous infusion",duration:"until surgical intervention",notes:"Target MAP ~65 mmHg, HR 60-80 bpm. Avoid pure alpha-agonists."},monitoring:"Check BP in all extremities. Use highest pressure for management. Prepare for emergent surgery."},next:"aortic-type-a",summary:"Check BP in all extremities; pseudohypotension from limb occlusion; tamponade = small-volume pericardiocentesis only as temporizing",safetyLevel:"critical"},{id:"aortic-type-a",type:"info",module:4,title:"Type A Dissection - Surgical Emergency",body:`**Type A dissection = IMMEDIATE SURGICAL INDICATION.** [1][2][10]

**Mortality without surgery: 50% at 48 hours, 1-2% per hour.**
**Mortality with surgery: 20% at 14 days** (much improved from historical rates)

**Indications for emergent repair:**
- All Type A dissections (regardless of symptoms)
- Tamponade, severe aortic regurgitation
- Malperfusion syndromes (coronary, cerebral, visceral, limb)
- Rupture or impending rupture

**ED Management while awaiting surgery:**
1. Anti-impulse therapy (HR 60-70, SBP 100-120)
2. Adequate IV access (large-bore x2 or central line)
3. Type and crossmatch 6-10 units pRBCs
4. Continuous monitoring (arterial line preferred)
5. Pain control with opioids (morphine, fentanyl) - also reduces sympathetic drive
6. NPO for surgery

**Consults:**
- Cardiothoracic surgery STAT
- Cardiac anesthesia
- Perfusionist for bypass

**Type A Dissection Surgery Overview**`,citation:[1,2,10],next:"aortic-dispo-surgery",summary:"ALL Type A = immediate surgery; mortality without surgery 50% at 48h, 1-2%/hour; CT surgery STAT consult",safetyLevel:"critical"},{id:"aortic-type-b",type:"question",module:4,title:"Type B Dissection - Classify Complexity",body:`**Type B dissection is managed MEDICALLY unless complicated.** [1][2][11]

**Uncomplicated Type B:** 14-day mortality <10%
**Complicated Type B:** 14-day mortality ~30%

**Definition of COMPLICATED Type B:** [11]
- Aortic rupture or hemothorax
- Threatened rupture (rapid aortic expansion)
- Major artery occlusion with malperfusion:
  - Mesenteric ischemia (elevated lactate, abdominal pain)
  - Limb ischemia (pulseless, cold extremity)
  - Renal ischemia (oliguria, rising creatinine)
  - Spinal cord ischemia (paraplegia, paraparesis)
- Refractory pain despite BP/HR control
- Refractory hypertension despite maximal medical therapy

**High-risk features (may progress to complicated):**
- Maximum aortic diameter >40 mm
- False lumen diameter >22 mm
- Hemorrhagic pleural effusion
- Entry tear on inner curvature of aorta`,citation:[1,2,11],options:[{label:"Uncomplicated Type B",description:"No malperfusion, stable, responsive to medical therapy",next:"aortic-type-b-medical"},{label:"Complicated Type B",description:"Malperfusion, rupture, refractory symptoms",next:"aortic-type-b-intervention",urgency:"critical"}],summary:"Uncomplicated Type B = medical management (<10% mortality); complicated = TEVAR (~30% mortality) — malperfusion defines complicated"},{id:"aortic-type-b-medical",type:"info",module:4,title:"Uncomplicated Type B - Medical Management",body:`**Uncomplicated Type B dissection responds well to aggressive medical therapy.** [1][11]

**Anti-impulse therapy:**
- Target HR 60-70 bpm
- Target SBP 100-120 mmHg
- Pain control (adequate analgesia reduces sympathetic drive)

**ICU admission for:**
- Continuous BP monitoring
- Serial imaging at 24-48 hours to assess for progression
- Detection of complications

**Transition to oral therapy (once stable):**
- [Metoprolol](#/drug/metoprolol/aortic dissection oral) or labetalol
- Add calcium channel blocker (nifedipine XR) for additional BP control
- ACE inhibitor or ARB for long-term management

**Long-term surveillance:**
- CT at 1, 3, 6, 12 months, then annually
- SBP goal <130 mmHg chronically
- Beta-blocker lifelong

**Prognosis:** With optimal medical therapy, 5-year survival is 60-80%. ~24% will require intervention for late complications. [11]`,citation:[1,11],next:"aortic-dispo-icu",summary:"ICU for continuous BP monitoring, serial imaging at 24-48h; 5-year survival 60-80%; ~24% need late intervention"},{id:"aortic-type-b-intervention",type:"info",module:4,title:"Complicated Type B - TEVAR",body:`**Complicated Type B dissection requires TEVAR (Thoracic Endovascular Aortic Repair) or open surgery.** [1][11]

**TEVAR is preferred for complicated Type B:**
- Places stent-graft to seal entry tear
- Excludes false lumen
- Promotes thrombosis and remodeling
- Less invasive than open repair

**Indications for urgent intervention:**
- Rupture or impending rupture
- Malperfusion syndrome not responding to medical optimization
- Rapid aortic expansion (>5 mm in acute phase)
- Refractory pain or hypertension

**ED management while awaiting intervention:**
- Anti-impulse therapy (HR 60-80, SBP 100-120)
- Permissive hypertension may be necessary if malperfusion present - balance perfusion vs rupture risk
- Large-bore IV access, type and cross 6-10 units
- Continuous monitoring

**Consults:**
- Vascular surgery
- Cardiothoracic surgery (backup for open repair if TEVAR not feasible)

**Mortality for complicated Type B requiring repair: ~30%** [1]`,citation:[1,11],next:"aortic-dispo-surgery",summary:"TEVAR preferred for complicated Type B — stent-graft seals entry tear; may need permissive hypertension if malperfusion"},{id:"aortic-pau",type:"info",module:4,title:"Penetrating Atherosclerotic Ulcer",body:`**PAU = atherosclerotic plaque ulcerates through intima into media.** [5][12]

**Characteristics:**
- Most common in descending thoracic aorta (62%)
- Typically older patients (70s-80s) with severe atherosclerosis
- May coexist with intramural hematoma
- Risk of rupture reported up to 40%

**Management is individualized:** [5][12]

**Indications for intervention:**
- Persistent or recurrent symptoms despite medical therapy
- Rupture or impending rupture
- Development of pseudoaneurysm
- Progression to dissection or large IMH

**Medical management (similar to Type B):**
- Anti-impulse therapy
- Beta-blocker + vasodilator
- Pain control
- Serial imaging

**Intervention options:**
- TEVAR is preferred modality
- Open repair for complex anatomy

**The natural history is unpredictable** - PAU can remain stable, enlarge, progress to IMH/dissection/pseudoaneurysm, or rupture.`,citation:[5,12],next:"aortic-dispo-icu",summary:"PAU = ulcer through intima to media, mostly descending thoracic; up to 40% rupture risk; TEVAR if intervention needed"},{id:"aortic-aaa-eval",type:"info",module:1,title:"AAA Rupture - Initial Evaluation",body:`**Ruptured AAA is a surgical emergency with mortality >80% without intervention.** [3][13]

**AAA defined as infrarenal aortic diameter >3 cm.** [3]

**Classic triad (present in <50%):**
- Hypotension
- Abdominal or back pain
- Pulsable abdominal mass

**Risk factors:** Age >65, male, smoking history, HTN, family history, connective tissue disease.

**Physical exam sensitivity for AAA by size:** [3]
- 3.0-3.9 cm: 29%
- 4.0-4.9 cm: 50%
- >=5.0 cm: 76%

**Common misdiagnoses:** Renal colic (24%), diverticulitis (13%), GI bleed (13%), acute coronary syndrome.

**Bedside ultrasound:**
- 100% sensitive when entire aorta visualized
- Can measure diameter and detect AAA
- CANNOT reliably detect rupture (retroperitoneal blood not visible)
- Allows continued resuscitation without transport`,citation:[3,13],next:"aortic-aaa-imaging",summary:"Classic triad (hypotension, pain, pulsatile mass) present <50%; bedside US 100% sensitive for AAA but CANNOT detect rupture"},{id:"aortic-aaa-imaging",type:"question",module:2,title:"AAA - Imaging Decision",body:`**Imaging choice depends on hemodynamic stability.** [3][13]

**Hemodynamically UNSTABLE:**
- Bedside US confirms AAA
- NO CT scan - delays definitive care
- Straight to OR for surgical/endovascular repair
- Call vascular surgery IMMEDIATELY upon suspicion

**Hemodynamically STABLE:**
- CT angiography (noncontrast + arterial phase)
- Delineates anatomy for surgical planning
- Identifies contained vs free rupture
- May show crescent sign (impending rupture)

**CT findings of AAA rupture:**
- Retroperitoneal hematoma
- Active contrast extravasation
- Focal discontinuity of aortic wall
- High-attenuation crescent (hyperattenuating thrombus = impending rupture)

**Patient status:**`,citation:[3,13],options:[{label:"Unstable - Bedside US Confirms AAA",description:"Straight to OR, no CT",next:"aortic-aaa-ruptured",urgency:"critical"},{label:"Stable - CT Shows Ruptured AAA",description:"Contained rupture, proceed to OR planning",next:"aortic-aaa-ruptured",urgency:"critical"},{label:"Stable - CT Shows Intact AAA",description:"Symptomatic but unruptured",next:"aortic-symptomatic",urgency:"urgent"}],summary:"Unstable = bedside US + straight to OR (no CT); stable = CTA for anatomy; call vascular surgery on suspicion"},{id:"aortic-aaa-ruptured",type:"info",module:4,title:"Ruptured AAA - Resuscitation",body:`**Permissive hypotension is the cornerstone of resuscitation.** [13][14]

**Target SBP 70-90 mmHg** while maintaining consciousness.

**Rationale:** [14]
- Maintains tamponade effect of contained hematoma
- Prevents clot disruption from hypertensive surges
- Avoids dilutional/hypothermic coagulopathy from crystalloid
- Preserves platelets and clotting factors

**Resuscitation principles:**
- **Two large-bore IVs or central access**
- **Type O-negative blood** for profound shock until type-specific available
- **Massive transfusion protocol:** 1:1:1 ratio of pRBC:FFP:platelets [14]
- Order 6-10 units pRBCs
- **Minimize crystalloid** - avoid cold, large-volume IV fluids
- **Keep patient warm** (>36C core temp)
- **Avoid intubation if possible** - positive pressure ventilation removes compensatory mechanisms and can precipitate arrest

**Hemodynamic stability defined as:** [13]
Consciousness maintained with SBP 70-90 mmHg for at least 5 minutes without fluid or vasopressor support.`,citation:[13,14],calculatorLinks:[{id:"aaa-permissive-hypotension",label:"Permissive Hypotension"}],treatment:{firstLine:{drug:"pRBCs",dose:"6-10 units",route:"IV",frequency:"rapid infusion",duration:"until surgical control",notes:"Type O-negative for profound shock. 1:1:1 ratio with FFP and platelets. Avoid crystalloid."},monitoring:"Target SBP 70-90 mmHg. Maintain consciousness. Avoid intubation if possible."},next:"aortic-aaa-surgical",summary:"Permissive hypotension SBP 70-90 — maintain tamponade, minimize crystalloid, 1:1:1 MTP; avoid intubation if possible",safetyLevel:"critical"},{id:"aortic-aaa-surgical",type:"info",module:4,title:"Ruptured AAA - Surgical Options",body:`**EVAR (endovascular) vs Open Surgical Repair (OSR)** [13]

**EVAR preferred when anatomy allows:**
- Can be performed under local anesthesia
- Less physiologic stress
- Anatomic requirements:
  - Aortic bifurcation diameter >=17 mm
  - Aneurysmal neck >=15 mm diameter
  - Suitable femoral/iliac arteries (not excessively tortuous/calcified)

**OSR indicated when:**
- EVAR anatomy unsuitable
- Rupture with free intraperitoneal hemorrhage
- Performed under general anesthesia

**Endovascular Balloon Control (EVBC):** [13]
- For hemodynamically unstable patients
- Occlusion balloon placed via femoral access
- Provides temporary hemorrhage control
- Bridge to definitive repair

**30-minute window:** After hemodynamic stabilization, 3D imaging analysis determines EVAR vs OSR.

**Operative mortality:** [3]
- Elective AAA repair: 5-10%
- Ruptured AAA repair: 41-50%
- Normotensive patients with contained bleeding have best survival`,citation:[3,13],next:"aortic-dispo-surgery",summary:"EVAR preferred when anatomy allows (local anesthesia); OSR for unsuitable anatomy; 30-min 3D analysis determines approach"},{id:"aortic-graft-bleed",type:"info",module:4,title:"GI Bleeding After Aortic Repair - Aortoenteric Fistula",body:`**Any GI bleed after aortic surgery is an aortoenteric fistula until proven otherwise.** Open graft or stent graft, any bleed size, any number of years after repair. [17]

**The first bleed may be small and stop on its own.** Massive bleeding can follow at any time, and the interval cannot be predicted. In one series it came at a median of 6 days. [17]

**Do now:**
1. Call vascular surgery before the scan. Do not wait for proof.
2. CT angiography of the abdomen and pelvis if stable enough to scan. If unstable, vascular surgery decides between the scanner and the operating room.
3. Two large-bore IVs, type and crossmatch, complete blood count, INR and lactate. Have blood products ready.
4. Blood cultures, since the graft may be infected.

**What CT angiography can show:** gas or soft tissue around the graft, loss of the fat plane between the graft and the duodenum, bowel wall thickening at the graft. It showed abnormalities in 79% of patients but the fistula itself in only 35%. [17]

**A normal test does not exclude it.** Half of upper endoscopies were completely normal. If the CT does not show a fistula, vascular surgery still decides the next step. [17]

**No prior repair:** a large untreated abdominal aortic aneurysm with GI bleeding can also be a fistula. Use the same workup. [18]

For other causes and transfusion, open the [GI Bleed Hub](#/tree/gi-bleed-hub).`,citation:[17,18,19],next:"aortic-dispo-surgery",summary:"Aortic graft plus any GI bleed: call vascular surgery now and get CT angiography. A normal endoscopy does not exclude a fistula.",safetyLevel:"critical"},{id:"aortic-symptomatic",type:"info",module:4,title:"Symptomatic Unruptured Aneurysm",body:`**Symptomatic aneurysm = impending rupture until proven otherwise.** [3][15]

**Symptoms suggesting instability:**
- New or worsening abdominal/back pain
- Tenderness over known aneurysm
- Rapid growth on surveillance imaging
- Peripheral embolization (blue toe syndrome)

**Management:**
- Admit for urgent surgical evaluation
- CT angiography to assess for contained leak
- Type and crossmatch
- NPO for possible emergent surgery
- BP control (avoid excessive hypertension)

**Indications for urgent repair:** [15]
- Symptomatic AAA (any size)
- AAA >5.5 cm in men or >5.0 cm in women
- Growth rate >0.5 cm in 6 months
- Saccular morphology or eccentric shape

**Consult vascular surgery for admission and timing of repair.**`,citation:[3,15],next:"aortic-dispo-admit",summary:"Symptomatic = impending rupture — admit for urgent surgery; repair threshold: men ≥5.5cm, women ≥5.0cm, or growth >0.5cm/6mo",safetyLevel:"warning"},{id:"aortic-incidental",type:"result",module:4,title:"Incidental Aortic Aneurysm",body:`**Asymptomatic aneurysm discovered on imaging performed for other reasons.**

**AAA surveillance thresholds (ESVS 2024):** [15]
- <4.0 cm: Repeat US in 2 years
- 4.0-4.9 cm: Repeat US annually
- >=5.0 cm: Refer to vascular surgery

**Elective repair thresholds:** [15]
- Men: >=5.5 cm
- Women: >=5.0 cm (lower threshold due to higher rupture risk)
- OR growth rate >0.5 cm in 6 months

**Thoracic aortic aneurysm:**
- Repair threshold: >=5.5 cm (or >=4.5-5.0 cm with Marfan, bicuspid valve, or family history)
- Annual CT surveillance until threshold reached

**ED disposition:**
- Discharge with vascular surgery referral
- Provide size and location information in discharge summary
- Patient education: avoid heavy lifting, seek care for new pain
- BP control reduces expansion rate`,recommendation:"Discharge with vascular surgery referral within 2-4 weeks for surveillance planning.",citation:[15]},{id:"aortic-dispo-surgery",type:"result",module:5,title:"Disposition - Emergent Surgery",body:`**Patient requires emergent surgical intervention.** [1][2][13]

**Before leaving ED:**
- Continuous hemodynamic monitoring
- Two large-bore IVs or central access
- Type and cross 6-10 units pRBCs
- Coagulation labs, CBC, BMP, lactate
- Foley catheter for UOP monitoring
- NPO

**Ongoing ED management:**
- Anti-impulse therapy (dissection): HR 60-70, SBP 100-120
- Permissive hypotension (ruptured AAA): SBP 70-90
- Pain control with IV opioids
- Avoid intubation unless absolutely necessary (especially AAA)

**Consults:**
- Cardiothoracic surgery (Type A dissection)
- Vascular surgery (AAA, Type B with intervention)
- Cardiac anesthesia
- Blood bank / transfusion service

**Family communication:**
- High mortality risk even with optimal care
- Potential complications: stroke, paraplegia, MI, renal failure, death
- May need goals of care discussion in elderly/frail patients`,recommendation:"Emergent surgical intervention. Maintain hemodynamic targets. Ensure adequate blood products available.",confidence:"definitive",citation:[1,2,13]},{id:"aortic-dispo-icu",type:"result",module:5,title:"Disposition - ICU Admission",body:`**Patient requires ICU-level monitoring.** [1][11]

**Indications:**
- Uncomplicated Type B dissection
- Intramural hematoma
- Penetrating atherosclerotic ulcer
- Post-operative monitoring

**ICU monitoring requirements:**
- Arterial line for continuous BP
- Hourly neurologic checks (spinal cord ischemia)
- Continuous cardiac monitoring
- Urine output (renal perfusion)
- Serial lactate (mesenteric ischemia)

**Medical management:**
- Continue IV anti-impulse therapy
- Transition to oral beta-blocker when stable
- Pain control
- NPO initially (risk of emergent surgery)

**Repeat imaging:**
- CT at 24-48 hours to assess for progression
- Earlier if clinical deterioration

**Indications to convert to surgical intervention:**
- New malperfusion
- Expansion on repeat imaging
- Refractory symptoms despite optimal medical therapy`,recommendation:"ICU admission for continuous monitoring and IV anti-impulse therapy. Serial imaging and reassessment.",confidence:"definitive",citation:[1,11]},{id:"aortic-dispo-admit",type:"result",module:5,title:"Disposition - Admit for Urgent Evaluation",body:`**Patient requires inpatient admission for urgent vascular surgery consultation.** [3][15]

**Indications:**
- Symptomatic aneurysm (not actively ruptured)
- Rapidly expanding aneurysm
- Aneurysm at or above repair threshold
- New peripheral embolization from aneurysm

**Admission orders:**
- Telemetry monitoring
- NPO in case of emergent surgery
- Type and screen
- BP control (avoid hypertensive surges)
- Pain management
- Vascular surgery consult (urgent, not emergent)

**Workup:**
- CT angiography if not already obtained
- Echocardiogram (preoperative cardiac risk)
- Cardiac stress testing if indicated
- Pulmonary function tests if thoracic aneurysm

**Timing of repair:**
- Symptomatic: within 24-48 hours
- Asymptomatic at threshold: within 1-2 weeks`,recommendation:"Admit for urgent vascular surgery evaluation. NPO, telemetry, BP control.",confidence:"recommended",citation:[3,15]},{id:"aortic-malperfusion",type:"info",module:4,title:"Malperfusion Syndromes",body:`**Malperfusion = branch vessel compromise from dissection or thrombosis.** [1][2]

**Coronary malperfusion:**
- RCA most commonly involved (right coronary ostium)
- Presents as STEMI - check for dissection before cath lab
- Treatment: emergent surgery, not PCI

**Cerebral malperfusion:**
- Carotid/vertebral involvement
- Stroke in 5-10% of Type A dissections
- Does NOT preclude surgery unless massive stroke

**Spinal cord malperfusion:**
- Paraplegia/paraparesis
- Intercostal/lumbar artery involvement
- Associated with poor prognosis

**Mesenteric malperfusion:**
- SMA involvement
- Elevated lactate, abdominal pain out of proportion
- Mortality >50%

**Renal malperfusion:**
- Oliguria, rising creatinine
- May require fenestration or stenting

**Limb malperfusion:**
- Pulseless, cold extremity
- May resolve with true lumen reperfusion

**Management:** Surgical repair restores true lumen flow; may need adjunctive fenestration or branch stenting.`,citation:[1,2],next:"aortic-type-a",summary:"Branch vessel compromise: coronary (STEMI, not PCI), cerebral (stroke 5-10%), mesenteric (lactate, >50% mortality), spinal, renal, limb",safetyLevel:"critical"}],b=a.length,c=["Initial Assessment","Diagnosis","Hemodynamic Management","Type-Specific Management","Surgical Consultation & Disposition"],d=[{text:"Ruptured AAA: permissive hypotension, target SBP 70-90 mmHg while the patient stays alert (ACC/AHA: typically 60-90); avoid aggressive fluid resuscitation",nodeId:"aortic-hypotensive"},{text:"Vascular surgery consult stat for ruptured AAA (activate OR immediately)",nodeId:"aortic-aaa-ruptured"},{text:"Bedside ultrasound to measure AAA diameter (≥5.5 cm or expanding = high rupture risk)",nodeId:"aortic-aaa-imaging"},{text:"CTA abdomen/pelvis if hemodynamically stable to plan surgical approach",nodeId:"aortic-imaging"},{text:"Type & cross 6-10 units PRBCs, activate MTP if ruptured",nodeId:"aortic-aaa-ruptured"},{text:"Avoid NG tube placement (risk of esophageal perforation in thoracic aneurysm)",nodeId:"aortic-symptomatic"}],e=[{num:1,text:"Farkas J. Aortic Dissection. Internet Book of Critical Care (IBCC). EMCrit. Updated 2025. https://emcrit.org/ibcc/aortic-dissection/"},{num:2,text:"Isselbacher EM, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334-e482. https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/"},{num:3,text:"Kent KC. Clinical Practice: Abdominal Aortic Aneurysms. N Engl J Med. 2014;371(22):2101-2108."},{num:4,text:"Wittels K. Aortic Emergencies. Emerg Med Clin North Am. 2011;29(4):789-800."},{num:5,text:"Vilacosta I, San Roman JA, Aragoncillo P, et al. Penetrating Atherosclerotic Aortic Ulcer: Documentation by Transesophageal Echocardiography. J Am Coll Cardiol. 1998;32(1):83-89."},{num:6,text:"Klompas M. Does This Patient Have an Acute Thoracic Aortic Dissection? JAMA. 2002;287(17):2262-2272."},{num:7,text:"Nazerian P, Mueller C, Soeiro AM, et al. Diagnostic Accuracy of the Aortic Dissection Detection Risk Score Plus D-Dimer for Acute Aortic Syndromes: The ADvISED Prospective Multicenter Study. Circulation. 2018;137(3):250-258."},{num:8,text:"Defined Investigators. Systematic Review of Aortic Dissection Detection Risk Score Plus D-dimer for Diagnostic Rule-out of Suspected Acute Aortic Syndromes. Acad Emerg Med. 2020;27(10):1013-1027."},{num:9,text:"2024 ESC Guidelines for the Management of Peripheral Arterial and Aortic Diseases. Eur Heart J. 2024;45(36):3538-3700."},{num:10,text:"Pape LA, Awais M, Woznicki EM, et al. Presentation, Diagnosis, and Outcomes of Acute Aortic Dissection: 17-Year Trends From the International Registry of Acute Aortic Dissection. J Am Coll Cardiol. 2015;66(4):350-358."},{num:11,text:"Erbel R, Aboyans V, Boileau C, et al. 2014 ESC Guidelines on the Diagnosis and Treatment of Aortic Diseases. Eur Heart J. 2014;35(41):2873-2926."},{num:12,text:"Harris KM, Braverman AC, Eagle KA, et al. Acute Aortic Intramural Hematoma: An Analysis From the International Registry of Acute Aortic Dissection. Circulation. 2012;126(11 Suppl 1):S91-S96."},{num:13,text:"Houston Methodist Ruptured Abdominal Aortic Aneurysm Guidelines. Methodist DeBakey Cardiovasc J. 2024."},{num:14,text:"Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of Plasma, Platelets, and Red Blood Cells in a 1:1:1 vs a 1:1:2 Ratio and Mortality in Patients with Severe Trauma: The PROPPR Randomized Clinical Trial. JAMA. 2015;313(5):471-482."},{num:15,text:"European Society for Vascular Surgery (ESVS) 2024 Clinical Practice Guidelines on the Management of Abdominal Aorto-Iliac Artery Aneurysms. Eur J Vasc Endovasc Surg. 2024;67(2):192-279."},{num:16,text:"EBMedicine. Thoracic Aortic Syndromes: ED Diagnosis and Management. Emergency Medicine Practice. 2024."},{num:17,text:"The Importance of Early Diagnosis and Treatment of Patients with Aortoenteric Fistulas Presenting with Herald Bleeds. 2016. https://pubmed.ncbi.nlm.nih.gov/27423720/"},{num:18,text:"Saers SJ, Scheltinga MR. Primary aortoenteric fistula. Br J Surg. 2005;92(2):143-152."},{num:19,text:"Bergqvist D, Björck M. Secondary arterioenteric fistulation - a systematic literature analysis. Eur J Vasc Endovasc Surg. 2009;37(1):31-42."}];export{b as AORTIC_ANEURYSM_NODE_COUNT,a as AORTIC_ANEURYSM_NODES,c as AORTIC_ANEURYSM_MODULE_LABELS,d as AORTIC_ANEURYSM_CRITICAL_ACTIONS,e as AORTIC_ANEURYSM_CITATIONS};
