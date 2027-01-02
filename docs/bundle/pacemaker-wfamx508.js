import"./shared-5v15kf1h.js";var a=[{text:"Magnet on PACEMAKER = asynchronous pacing (VOO/DOO)",nodeId:"pm-magnet-start"},{text:"Magnet on ICD = disables SHOCKS only (pacing unchanged)",nodeId:"pm-magnet-icd"},{text:"Failure to capture + hyperkalemia = treat K+ first",nodeId:"pm-fail-capture"},{text:"ICD storm: Apply magnet, then beta-blocker + amiodarone",nodeId:"pm-icd-storm"},{text:"Safe to defibrillate with pacemaker - place pads >8cm from generator",nodeId:"pm-shock-placement"},{text:"Post-shock: Device interrogation required within 24h",nodeId:"pm-shock-post"}],b=[{id:"pm-start",type:"info",module:1,title:"Pacemaker Emergencies: Overview",body:`**Device emergencies are common and manageable with systematic approach.**

**Key Questions:**
1. What type of device? (Pacemaker vs ICD vs CRT)
2. Is there a malfunction? (ECG analysis)
3. Is the patient stable or unstable?
4. When to use a magnet?

**Device Types:**

| Device | Function |
|--------|----------|
| **Pacemaker** | Prevents bradycardia only |
| **ICD** | Detects/treats VT/VF (shocks) + may pace |
| **CRT-P** | Biventricular pacing for heart failure |
| **CRT-D** | CRT + ICD (shocks + pacing) |

**Generator Location:**
• Usually left pectoral (subclavicular)
• Occasionally right-sided or abdominal
• Look for scar, palpate device

**Device ID Card:** Patient should carry - shows manufacturer, model, leads [1][2]`,citation:[1,2],calculatorLinks:[{id:"pm-device-id",label:"Device ID"}],next:"pm-nbg-code",summary:"Systematic approach: identify device type (pacemaker/ICD/CRT), assess for malfunction on ECG, determine stability, know when to use magnet",skippable:!0},{id:"pm-nbg-code",type:"info",module:1,title:"NBG Pacemaker Code",body:`**The NBG/NASPE code describes pacemaker function.**

**5-Position Code:**

| Position | Letter | Meaning |
|----------|--------|--------|
| **I** | A/V/D/O | Chamber **Paced** |
| **II** | A/V/D/O | Chamber **Sensed** |
| **III** | O/I/T/D | **Response** to sensing |
| **IV** | O/R | **Rate** modulation |
| **V** | O/A/V/D | **Multisite** pacing |

**Letters:**
• **A** = Atrium | **V** = Ventricle | **D** = Dual (both)
• **O** = None | **I** = Inhibited | **T** = Triggered
• **R** = Rate-responsive

**Common Modes:**

| Mode | Description | Use |
|------|-------------|-----|
| **VVI** | V pace, V sense, Inhibited | Basic single-chamber |
| **AAI** | A pace, A sense, Inhibited | Sinus node dysfunction, intact AV |
| **DDD** | Dual pace, Dual sense, Dual response | Most versatile |
| **VOO/DOO** | Asynchronous (no sensing) | Magnet mode |

[NBG Decoder Calculator](#/calculator/pm-nbg-decoder) [1][3]`,citation:[1,3],calculatorLinks:[{id:"pm-nbg-decoder",label:"NBG Decoder"}],next:"pm-indications",summary:"NBG code: I=paced, II=sensed, III=response; common modes VVI (basic), DDD (most versatile), VOO/DOO (asynchronous magnet mode)",skippable:!0},{id:"pm-indications",type:"info",module:1,title:"Pacing Indications",body:`**Know why the patient has a pacemaker - helps troubleshoot.**

**Sinus Node Dysfunction (Sick Sinus):**
• Symptomatic sinus bradycardia
• Sinus pauses >3 seconds
• Chronotropic incompetence
• Tachy-brady syndrome

**AV Block:**
• **Mobitz II** - always needs pacing (high risk of complete block)
• **3rd degree (complete)** - always needs pacing
• Advanced AV block (≥2 consecutive non-conducted P waves)
• Mobitz I with symptoms

**Other:**
• Bifascicular/trifascicular block + syncope
• Carotid sinus hypersensitivity
• Post-ablation
• Post-TAVR (~10-20% need pacemaker)
• Selected cardiomyopathy (HCM)

**CRT Indications:**
• EF ≤35%
• LBBB with QRS ≥150 ms
• NYHA Class II-IV despite optimal medical therapy [1][4]`,citation:[1,4],next:"pm-approach",summary:"Pacing indications: sick sinus, Mobitz II, complete heart block, post-TAVR; CRT for EF≤35% + LBBB + QRS≥150ms + NYHA II-IV",skippable:!0},{id:"pm-approach",type:"question",module:1,title:"Clinical Scenario",body:"**What is the primary concern?**",citation:[1,2],summary:"Select clinical scenario: malfunction, ICD shocks, need to defibrillate, magnet use, ECG interpretation, temporary pacing, or device complication",options:[{label:"Suspected Pacemaker Malfunction",description:"Bradycardia, syncope, palpitations with device",next:"pm-malfunction-start",urgency:"urgent"},{label:"ICD Shocks",description:"Patient received one or more shocks",next:"pm-icd-shocks",urgency:"critical"},{label:"Need to Defibrillate/Cardiovert",description:"Arrest or unstable arrhythmia with device",next:"pm-shock-start",urgency:"critical"},{label:"Magnet Use Question",description:"When and how to use magnet",next:"pm-magnet-start"},{label:"ECG Interpretation",description:"Understanding paced rhythms",next:"pm-ecg-start"},{label:"Temporary Pacing Needed",description:"Transcutaneous or transvenous pacing",next:"pm-temp-start",urgency:"critical"},{label:"Device Infection/Complication",description:"Pocket infection, lead issues",next:"pm-complications",urgency:"urgent"}]},{id:"pm-malfunction-start",type:"info",module:2,title:"Pacemaker Malfunction Types",body:`**Four Main Types of Malfunction:**

| Type | ECG Finding | Problem |
|------|-------------|--------|
| **Failure to Pace** | No spikes when expected | Device not firing |
| **Failure to Capture** | Spikes WITHOUT QRS | Stimulus ineffective |
| **Failure to Sense** | Too many spikes (inappropriate pacing) | Not detecting intrinsic activity |
| **Oversensing** | Pauses without pacing | Inhibited by non-cardiac signals |

**Plus Special Situations:**
• Pacemaker-mediated tachycardia (PMT)
• Runaway pacemaker (rare, dangerous)

**Initial Workup:**
1. **12-lead ECG** - identify malfunction type
2. **Electrolytes** - K+, Mg++, Ca++
3. **Chest X-ray** - lead position, fracture
4. **Device interrogation** - gold standard

[Malfunction Identifier Calculator](#/calculator/pm-malfunction-id) [2][5]`,citation:[2,5],calculatorLinks:[{id:"pm-malfunction-id",label:"Malfunction ID"}],next:"pm-malfunction-type",summary:"Four malfunction types: failure to pace (no spikes), failure to capture (spikes without QRS), undersensing (too many spikes), oversensing (pauses)"},{id:"pm-malfunction-type",type:"question",module:2,title:"Identify Malfunction Type",body:"**What pattern do you see on ECG?**",citation:[2,5],summary:"Identify ECG pattern: no spikes = failure to pace, spikes without QRS = failure to capture, too many spikes = undersensing, pauses = oversensing",options:[{label:"No Pacing Spikes (when expected)",description:"HR below programmed rate, no spikes visible",next:"pm-fail-pace",urgency:"critical"},{label:"Spikes WITHOUT Capture",description:"Spikes present but no P/QRS after",next:"pm-fail-capture",urgency:"critical"},{label:"Too Many Spikes (inappropriate pacing)",description:"Pacing despite intrinsic rhythm",next:"pm-undersensing",urgency:"urgent"},{label:"Pauses Without Pacing",description:"Expected pacing not occurring",next:"pm-oversensing",urgency:"urgent"},{label:"Regular Tachycardia at Upper Rate",description:"May be PMT",next:"pm-pmt",urgency:"urgent"}]},{id:"pm-fail-pace",type:"info",module:2,title:"Failure to Pace",body:`**No pacing spikes when heart rate is below programmed lower rate.**

**Causes:**
• **Lead fracture** - most common hardware cause
• **Lead dislodgment**
• **Battery depletion** (check magnet rate)
• **Oversensing** - device thinks heart is beating
• **Generator failure**
• **Loose set screw** (connection at header)

**Workup:**
1. **Chest X-ray** - look for lead fracture, dislodgment
2. **Apply magnet** - will it pace in asynchronous mode?
3. **Check magnet rate** - low rate = depleted battery
4. **Device interrogation** - definitive

**If Magnet Restores Pacing:**
→ Likely oversensing (magnet bypasses sensing)
→ Keep magnet on, arrange interrogation

**If Magnet Does NOT Restore Pacing:**
→ Lead fracture, severe battery depletion, or generator failure
→ Transcutaneous pacing as bridge [2][5][6]`,citation:[2,5,6],next:"pm-malfunction-management",summary:"Failure to pace: lead fracture, dislodgment, battery depletion, oversensing — apply magnet (if restores pacing = oversensing), check CXR for lead issues"},{id:"pm-fail-capture",type:"info",module:2,title:"Failure to Capture",body:`**⚠️ Pacing spikes present WITHOUT subsequent P wave or QRS. ⚠️**

**Causes:**

**Lead-Related:**
• Lead dislodgment (most common early post-implant)
• Lead fracture
• Lead perforation

**Threshold-Related:**
• **Hyperkalemia** - K+ >7 mEq/L classic cause
• Acidosis
• Hypoxia
• Ischemia
• Exit block (fibrosis at lead tip - late)

**Medication-Related:**
• Flecainide, propafenone
• Class I antiarrhythmics

**Device:**
• Battery depletion
• Output programmed too low

**⚠️ ALWAYS CHECK POTASSIUM ⚠️**

**Acute Management:**
1. **Check K+** - treat hyperkalemia aggressively
2. **Increase output** (if able to reprogram)
3. **Transcutaneous pacing** if unstable
4. **Magnet** may help (higher output in some devices) [2][5][6]`,citation:[2,5,6],next:"pm-malfunction-management",summary:"Failure to capture: ALWAYS CHECK POTASSIUM (K>7 classic cause), also acidosis/hypoxia/ischemia; treat hyperkalemia aggressively, TCP if unstable",safetyLevel:"critical"},{id:"pm-undersensing",type:"info",module:2,title:"Failure to Sense (Undersensing)",body:`**Pacing spikes occurring regardless of intrinsic rhythm.**

**ECG Pattern:**
• Pacing spikes falling during or after native QRS
• Pacing that ignores intrinsic beats
• "Competition" between device and native rhythm

**⚠️ DANGER: May pace on T wave → R-on-T → VF ⚠️**

**Causes:**
• Sensitivity programmed too low
• Lead dislodgment
• Lead fracture
• Inadequate intrinsic signal amplitude
• Fibrosis at lead-tissue interface
• New bundle branch block (changes signal)

**Management:**
1. **Do NOT use a magnet as treatment** - it forces asynchronous pacing, which does not correct undersensing and keeps competing with the native rhythm (manufacturer labeling: asynchronous pacing is contraindicated when paced and intrinsic rhythms compete)
2. **Reprogram sensitivity** (interrogation needed)
3. If causing hemodynamic issues, may need lead revision

**Note:** Magnet does NOT fix undersensing - it just makes pacing asynchronous. The danger is that the device IS pacing when it shouldn't. [2][5]`,citation:[2,5],next:"pm-malfunction-management",summary:"Undersensing: paces regardless of intrinsic rhythm — DANGER of R-on-T triggering VF; magnet converts to asynchronous but does NOT fix the problem",safetyLevel:"critical"},{id:"pm-oversensing",type:"info",module:2,title:"Oversensing",body:`**Device is inhibited by signals it mistakes for cardiac activity.**

**ECG Pattern:**
• Pauses without pacing when pacing should occur
• Intermittent failure to pace
• Often position-dependent or activity-related

**What Is Being Oversensed?**
• **Myopotentials** - skeletal muscle (pectoralis)
• **T-wave sensing** - large T waves mistaken for QRS
• **EMI** - electromagnetic interference
• **Lead fracture noise** - random signals
• **Cross-talk** - atrial spike sensed by ventricular lead

**Clues:**
• Symptoms with arm movement (myopotentials)
• Near certain equipment (EMI)
• Erratic sensing on interrogation (lead fracture)

**Management:**
1. **Apply magnet** - bypasses sensing, restores pacing
2. Keep magnet in place until interrogation
3. **Reprogram sensitivity** or **blanking periods**
4. Lead repair if fractured

**Magnet is the definitive treatment until reprogramming!** [2][5]`,citation:[2,5],next:"pm-malfunction-management",summary:"Oversensing: device inhibited by non-cardiac signals (myopotentials, T-waves, EMI, lead fracture noise) — magnet bypasses sensing and restores pacing"},{id:"pm-pmt",type:"info",module:2,title:"Pacemaker-Mediated Tachycardia",body:`**PMT (Endless Loop Tachycardia) - DDD pacemakers only.**

**Mechanism:**
1. PVC or loss of atrial capture
2. Retrograde conduction to atrium
3. Atrial lead senses retrograde P wave
4. Triggers ventricular pacing
5. Ventricular pace conducts retrograde to atrium
6. Cycle repeats → tachycardia at upper tracking rate

**ECG Pattern:**
• Regular tachycardia at or near **upper tracking rate** (usually 110-130 bpm)
• Ventricular paced morphology
• Often starts after a PVC

**Treatment:**

**1. Apply Magnet:**
• Converts to asynchronous mode (VOO/DOO)
• Breaks the loop immediately
• Simple and effective

**2. Adenosine:**
• Blocks AV node, interrupts retrograde conduction
• Works but less elegant than magnet

**3. Reprogramming:**
• Extend PVARP (post-ventricular atrial refractory period)
• Enable PMT termination algorithms

**Key:** Magnet is diagnostic AND therapeutic. [5][7]`,citation:[5,7],next:"pm-malfunction-management",summary:"PMT in DDD pacemakers: retrograde conduction creates endless loop at upper tracking rate — magnet breaks loop immediately, also try adenosine"},{id:"pm-malfunction-management",type:"question",module:2,title:"Patient Stability",body:"**Is the patient hemodynamically stable?**",citation:[2,5],summary:"Assess hemodynamic stability — unstable needs immediate magnet + K+ check + TCP; stable allows systematic workup and device interrogation",options:[{label:"UNSTABLE - Hypotension, AMS, Ischemia",description:"Needs immediate intervention",next:"pm-unstable",urgency:"critical"},{label:"STABLE - Tolerating current state",description:"Time for workup and consultation",next:"pm-stable"}]},{id:"pm-unstable",type:"info",module:2,title:"Unstable Pacemaker Malfunction",body:`**⚠️ UNSTABLE PATIENT WITH PACEMAKER MALFUNCTION ⚠️**

**Immediate Actions:**

**1. Apply Magnet:**
• May restore pacing (oversensing, PMT)
• Check magnet rate (battery status)
• Keep on if helpful

**2. Check Potassium:**
• Hyperkalemia is common reversible cause
• Treat aggressively: Calcium, insulin/glucose, bicarb

**3. Transcutaneous Pacing:**
• If magnet doesn't help and bradycardic
• Start at 60-80 ppm, increase mA until capture
• Sedate if conscious (painful)

**4. Pharmacologic Bridge:**
• [Atropine](#/drug/atropine/symptomatic bradycardia) 1 mg IV (limited utility in complete heart block)
• [Epinephrine](#/drug/epinephrine/symptomatic bradycardia) 2-10 mcg/min infusion
• [Dopamine](#/drug/dopamine/symptomatic bradycardia) 5-20 mcg/kg/min

**5. Prepare for Transvenous Pacing:**
• If TCP fails or prolonged pacing needed

**6. STAT Cardiology/EP Consultation**

[TCP Settings Calculator](#/calculator/pm-tcp-settings) [2][8]`,citation:[2,8],calculatorLinks:[{id:"pm-tcp-settings",label:"TCP Settings"}],treatment:{firstLine:{drug:"Epinephrine",dose:"2-10 mcg/min",route:"IV infusion",frequency:"Continuous",duration:"Until pacing established",notes:"Chronotropic and inotropic support. Titrate to HR and BP."},alternative:{drug:"Dopamine",dose:"5-20 mcg/kg/min",route:"IV infusion",frequency:"Continuous",duration:"Until pacing established",notes:"Alternative chronotropic support. Higher doses more chronotropic."},monitoring:"Continuous ECG, BP q5min, pulse oximetry. Watch for ischemia from tachycardia."},next:"pm-temp-start",summary:"Unstable: magnet first, check K+ (treat aggressively if high), TCP if bradycardic, epinephrine 2-10mcg/min bridge, prepare for TVP, STAT EP consult",safetyLevel:"critical"},{id:"pm-stable",type:"info",module:2,title:"Stable Pacemaker Malfunction",summary:"Stable: 12-lead ECG, BMP (K/Mg/Ca), CXR AP+lateral, arrange device interrogation (gold standard), telemetry admission, TCP pads on standby",body:`**Stable Patient - Time for Systematic Workup:**

**1. Complete 12-Lead ECG:**
• Document malfunction type
• Compare to prior if available

**2. Labs:**
• BMP (K+, Mg++, Ca++, Cr)
• Troponin if ischemia concern
• Consider drug levels (digoxin, antiarrhythmics)

**3. Chest X-ray:**
• AP and lateral views
• Compare to prior
• Look for: lead position, fracture, pneumothorax

**4. Arrange Device Interrogation:**
• Cardiology/EP consult
• Device company rep if needed
• Gold standard for diagnosis

**5. Continuous Monitoring:**
• Telemetry admission
• TCP pads on standby

**Disposition:**
• All confirmed malfunctions need admission
• Cardiology consultation required
• May need lead revision or generator replacement [2][5]`,citation:[2,5],options:[{label:"Review ECG Interpretation",next:"pm-ecg-start"},{label:"Review Magnet Use",next:"pm-magnet-start"},{label:"Return to Start",next:"pm-start"}]},{id:"pm-ecg-start",type:"info",module:3,title:"Paced Rhythm ECG Basics",body:`**Identifying Pacing on ECG:**

**Pacing Spikes:**
• Vertical deflections, ~2 ms duration
• Bipolar leads = smaller spikes (may be hard to see)
• Unipolar leads = larger spikes
• Not visible in all leads

**Normal Paced QRS Morphology:**

| Pacing Site | Pattern |
|-------------|--------|
| **RV apex** | LBBB + left axis deviation |
| **RV septum** | LBBB, axis may be normal |
| **LV (via CS)** | RBBB pattern |
| **BiV (CRT)** | Narrower than RV alone, variable |

**ST-T Changes:**
• Should be **discordant** (opposite direction from QRS)
• Concordant ST changes = concerning for ischemia

**Types of Beats:**
• **Fully paced** - spike + paced morphology
• **Fusion** - native + paced activation together
• **Pseudofusion** - spike on native QRS (no contribution)
• **Native** - intrinsic beat [3][9]`,citation:[3,9],calculatorLinks:[{id:"pm-ecg-pattern",label:"ECG Pattern"}],next:"pm-ecg-patterns",summary:"Pacing spikes: vertical deflections; RV pacing = LBBB + LAD morphology; discordant ST-T normal; concordant ST changes = concerning for ischemia",skippable:!0},{id:"pm-ecg-patterns",type:"info",module:3,title:"Pacing Patterns by Mode",body:`**Recognize Normal Pacing Patterns:**

**AAI (Atrial Only):**
• Atrial spike → P wave → native QRS
• QRS is NARROW (native conduction)
• Used when AV conduction intact

**VVI (Ventricular Only):**
• Ventricular spike → wide QRS
• No relationship to P waves
• AV dissociation may be present

**DDD (Dual Chamber):**
• Can show 4 patterns:
  1. **A-sense, V-sense** - no spikes, native rhythm
  2. **A-pace, V-sense** - atrial spike only
  3. **A-sense, V-pace** - ventricular spike only
  4. **A-pace, V-pace** - both spikes

**Fusion Beats:**
• Native activation + paced activation occur simultaneously
• Intermediate morphology
• Normal finding, not malfunction

**Pseudofusion:**
• Spike falls on native QRS but doesn't contribute
• QRS identical to native beat
• Also normal [3][9]`,citation:[3,9],next:"pm-ecg-stemi",summary:"DDD shows 4 patterns (A-sense/V-sense to A-pace/V-pace); fusion beats = intermediate morphology (normal); pseudofusion = spike on native QRS (normal)",skippable:!0},{id:"pm-ecg-stemi",type:"info",module:3,title:"STEMI in Paced Rhythm",summary:"Modified Sgarbossa for paced STEMI: concordant STE ≥1mm, concordant STD V1-V3, or discordant STE ≥25% of S wave — ANY positive = activate cath lab",safetyLevel:"critical",body:`**Modified Sgarbossa Criteria for STEMI with Paced Rhythm:**

**Standard Sgarbossa (Original):**
1. Concordant ST elevation ≥1 mm (5 points)
2. Concordant ST depression ≥1 mm in V1-V3 (3 points)
3. Discordant ST elevation ≥5 mm (2 points)

**MODIFIED Criterion (Smith):**
• Replace rule 3 with:
• **ST elevation / S wave ratio ≥0.25**
• (Proportionally excessive discordant STE)

**Interpretation:**
• ≥3 points = highly specific for STEMI
• **ANY positive criterion** warrants cath lab activation

**Key Point:**
• Normal paced rhythm has **discordant** ST-T changes
• **Concordant** ST changes are ALWAYS abnormal
• Excessive discordant STE (>25% of S wave) is abnormal

[Sgarbossa Calculator](#/calculator/pm-sgarbossa) [9][10]`,citation:[9,10],calculatorLinks:[{id:"pm-sgarbossa",label:"Sgarbossa"}],options:[{label:"Return to Clinical Scenario",next:"pm-approach"}]},{id:"pm-magnet-start",type:"info",module:4,title:"Magnet Application Basics",body:`**⚠️ CRITICAL: Magnets affect PACEMAKERS and ICDs DIFFERENTLY! ⚠️**

| Device | Magnet Effect |
|--------|---------------|
| **PACEMAKER** | Switches to **asynchronous pacing** (VOO/DOO) |
| **ICD** | **Disables shock therapy** ONLY (pacing unchanged) |

**Pacemaker + Magnet:**
• Bypasses sensing → paces regardless of intrinsic rhythm
• Paces at "magnet rate" (indicates battery status)
• Useful for: oversensing, PMT, battery check

**ICD + Magnet:**
• Disables VT/VF detection and shock delivery
• **Pacing function is UNCHANGED**
• Useful for: inappropriate shocks, ICD storm, end of life
• Tones often heard when applied (varies by manufacturer)

**Magnet Placement:**
• Directly over generator
• Tape in place if needed to keep effect continuous

**Remove Magnet:**
• Device returns to programmed mode (usually) [5][11]`,citation:[5,11],next:"pm-magnet-rates",summary:"CRITICAL difference: magnet on PACEMAKER = asynchronous pacing (VOO/DOO); magnet on ICD = disables SHOCKS only (pacing unchanged)",safetyLevel:"critical"},{id:"pm-magnet-rates",type:"info",module:4,title:"Magnet Rates by Manufacturer",body:`**Magnet Rate Indicates Battery Status:**

| Manufacturer | Normal Rate | ERI/Low Battery |
|--------------|-------------|----------------|
| **Medtronic** | **85 bpm** | 65 bpm |
| **Boston Scientific** | **100 bpm** | 90 bpm (≤1 year remaining), 85 bpm (Explant/ERI) |
| **Abbott (St. Jude)** | **100 bpm** | 86 bpm |
| **Biotronik** | **90 bpm** | 80 bpm |

**ERI** = Elective Replacement Indicator (battery low, replace soon)
**EOL** = End of Life (replace urgently)

**Notes:**
• Medtronic: ~1.5 min delay after interrogation before magnet response
• Boston Scientific: Older devices may beep differently
• **Leadless pacemakers (Micra):** Do NOT respond to magnets

**If Magnet Rate is Low:**
• Battery depletion likely
• Urgent generator replacement needed
• May explain malfunction

[Magnet Rate Calculator](#/calculator/pm-magnet-rate) [5][11]`,citation:[5,11],calculatorLinks:[{id:"pm-magnet-rate",label:"Magnet Rate"}],next:"pm-magnet-when",summary:"Magnet rate = battery status: Medtronic 85bpm (65=ERI), Boston Scientific 100 (90=ERI), Abbott 100 (86=ERI); leadless Micra does NOT respond to magnets"},{id:"pm-magnet-when",type:"info",module:4,title:"When to Use Magnet",body:`**Indications for Magnet in ED:**

**PACEMAKER:**
✅ **Oversensing** - restores pacing by bypassing sensing
✅ **PMT (pacemaker-mediated tachycardia)** - breaks the loop
✅ **Assess battery status** - check magnet rate
✅ **Confirm device is pacemaker vs ICD** - different response

**ICD:**
✅ **Inappropriate shocks** - disables therapy immediately
✅ **ICD storm** - stops shocks while treating underlying cause
✅ **End-of-life care** - disable shocks for comfort
✅ **During surgery** - prevent EMI-triggered shocks

**When NOT to Use Magnet:**
❌ Patient in actual VT/VF who needs ICD therapy
❌ Failure to capture (magnet won't help threshold issues)
❌ As diagnostic tool when interrogation is available

**Key Points:**
• Safe to try in most situations
• Effect is reversible (remove magnet)
• Does NOT permanently reprogram device [5][11]`,citation:[5,11],next:"pm-magnet-icd",summary:"Pacemaker magnet: oversensing, PMT, battery check; ICD magnet: inappropriate shocks, ICD storm, end-of-life, surgery; safe and reversible"},{id:"pm-magnet-icd",type:"info",module:4,title:"ICD Magnet Specifics",summary:"ICD magnet suspends VT/VF detection and shocks (pacing continues); removing magnet resumes detection; Biotronik therapy automatically REACTIVATES after 8h of continuous magnet (lift and reapply to restart)",body:`**ICD Magnet Behavior:**

**When Magnet Applied:**
• Suspends VT/VF detection
• Suspends shock therapy (ATP and shocks)
• **Pacing continues normally**
• Most ICDs emit audible tones

**Manufacturer Differences:**

| Manufacturer | Behavior |
|--------------|----------|
| **Medtronic** | Suspends detection while magnet on |
| **Boston Scientific** | Suspends detection while magnet on |
| **Abbott (St. Jude)** | Suspends detection while magnet on |
| **Biotronik** | Suspends detection while magnet on, but therapy automatically REACTIVATES after 8 hours of continuous magnet. Lift and reapply the magnet to restart the 8-hour window. Magnet may not take effect for 5-7 min after interrogation |

**After Magnet Removal:**
• Detection typically resumes
• Some older devices may need reprogramming
• Always plan for interrogation

**⚠️ Important:**
• If patient is in TRUE VT/VF, removing magnet allows appropriate therapy
• If shocks are inappropriate, keep magnet on until EP can reprogram [5][11]`,citation:[5,11],options:[{label:"Return to Clinical Scenario",next:"pm-approach"},{label:"Go to ICD Shocks",next:"pm-icd-shocks"}]},{id:"pm-icd-shocks",type:"info",module:5,title:"ICD Shock Evaluation",body:`**Patient Received ICD Shock(s) - First Steps:**

**1. Is Patient Stable Now?**
• ABCs, vital signs, mental status
• If unstable → treat underlying rhythm

**2. How Many Shocks?**
• Single shock vs multiple
• ≥3 shocks in 24h = **ICD Storm** (see below)

**3. Appropriate vs Inappropriate?**

| Appropriate | Inappropriate |
|-------------|---------------|
| Device correctly detected and treated VT/VF | Shock when NOT in VT/VF |
| Look for: ischemia, HF, electrolytes, drugs | Causes: AFib/RVR, SVT, lead fracture, T-wave oversensing |

**4. Initial Workup:**
• 12-lead ECG
• BMP, Mg++, troponin
• Chest X-ray
• **Device interrogation** (determines appropriate vs inappropriate)

**All ICD shocks warrant ED evaluation and interrogation.** [5][12]`,citation:[5,12],next:"pm-icd-appropriate",summary:"ICD shock evaluation: assess stability, count shocks (≥3 in 24h = storm), determine appropriate vs inappropriate, workup ECG/BMP/Mg/troponin/CXR"},{id:"pm-icd-appropriate",type:"question",module:5,title:"Shock Type",body:"**Based on symptoms, rhythm, and interrogation (if available):**",citation:[5,12],summary:"Classify shocks: appropriate (treated real VT/VF), inappropriate (AFib/SVT/lead noise), ICD storm (≥3 in 24h), or unknown pending interrogation",options:[{label:"Likely APPROPRIATE Shocks",description:"Patient was in VT/VF, shocks were warranted",next:"pm-icd-appropriate-management",urgency:"urgent"},{label:"Likely INAPPROPRIATE Shocks",description:"Shocks for non-VT/VF rhythm (AFib, SVT, noise)",next:"pm-icd-inappropriate",urgency:"urgent"},{label:"ICD STORM (≥3 shocks in 24h)",description:"Multiple shocks, needs aggressive management",next:"pm-icd-storm",urgency:"critical"},{label:"Unknown - Need Interrogation",description:"Cannot determine without device data",next:"pm-icd-unknown"}]},{id:"pm-icd-appropriate-management",type:"info",module:5,title:"Appropriate ICD Shocks",summary:"Appropriate shocks: find the trigger — ischemia, HF, electrolytes, drugs; beta-blocker reduces VT burden, amiodarone for recurrence, admit for monitoring",body:`**The ICD Worked - But Why Did Patient Have VT/VF?**

**Workup for Underlying Cause:**

**Ischemia:**
• ECG, troponin
• Consider cath if ACS

**Heart Failure:**
• BNP, chest X-ray
• Echo if indicated
• Optimize HF meds

**Electrolytes:**
• K+, Mg++, Ca++
• Replete aggressively

**Medications/Drugs:**
• QT-prolonging drugs
• Digoxin toxicity
• Stimulants, cocaine

**Management:**
• Treat underlying cause
• Consider beta-blocker (reduces VT burden)
• Amiodarone for recurrent VT
• Admission for monitoring and optimization
• EP follow-up for ICD adjustment

**Single appropriate shock with clear trigger:** May not need prolonged admission if trigger addressed. [5][12]`,citation:[5,12],options:[{label:"Return to Start",next:"pm-start"}]},{id:"pm-icd-inappropriate",type:"info",module:5,title:"Inappropriate ICD Shocks",summary:"Inappropriate shocks: AFib/RVR most common cause, also lead fracture, T-wave oversensing — apply magnet immediately, rate control, arrange interrogation",body:`**⚠️ Shocks Delivered When NOT in VT/VF ⚠️**

**Common Causes:**

**Supraventricular Rhythms:**
• **AFib with RVR** - most common cause
• Atrial flutter with rapid conduction
• SVT

**Device/Lead Issues:**
• **Lead fracture** - generates noise, sensed as VF
• T-wave oversensing
• Double counting of QRS

**External:**
• EMI (electromagnetic interference)

**Immediate Management:**

**1. Apply Magnet:**
• Disables shock therapy immediately
• Keep on until reprogramming

**2. Rate Control (if AFib/SVT):**
• Beta-blocker or diltiazem
• Reduces rate below detection threshold

**3. Device Interrogation:**
• Confirms inappropriate shocks
• Identifies cause
• Allows reprogramming

**Disposition:** Admit for monitoring and EP adjustment. [5][12]`,citation:[5,12],options:[{label:"Return to Start",next:"pm-start"}]},{id:"pm-icd-storm",type:"info",module:5,title:"ICD Storm",summary:"ICD storm (≥3 shocks/24h) = emergency: apply magnet, beta-blocker + amiodarone 150mg IV, sedate, treat cause; ICU admission, consider ablation",safetyLevel:"critical",body:`**⚠️ ELECTRICAL STORM: ≥3 VT/VF episodes requiring ICD therapy in 24 hours ⚠️**

**This is a Medical Emergency.**

**Immediate Management:**

**1. Apply Magnet (if ongoing shocks):**
• Stops further shocks
• Allows assessment and treatment

**2. Determine Appropriate vs Inappropriate:**
• Interrogate device ASAP
• If inappropriate → keep magnet on
• If appropriate → need antiarrhythmic therapy

**3. For APPROPRIATE Storm (True VT/VF):**

| Intervention | Rationale |
|--------------|----------|
| **Beta-blocker** | Blunts sympathetic surge, first-line |
| [Amiodarone](#/drug/amiodarone/stable monomorphic vt) | 150mg IV over 10 min, then infusion |
| **Sedation** | Reduces catecholamines |
| **Treat cause** | Ischemia, electrolytes, HF |

**4. Advanced Options:**
• Overdrive pacing (faster than VT rate)
• Catheter ablation
• Left cardiac sympathetic denervation
• Intubation/sedation if refractory

**Admit to ICU.** [5][12][13]`,citation:[5,12,13],treatment:{firstLine:{drug:"Amiodarone",dose:"150 mg over 10 min, then 1 mg/min x 6h, then 0.5 mg/min",route:"IV",frequency:"Continuous infusion",duration:"Until stable",notes:"Can repeat 150mg bolus for breakthrough VT. Max 2.2g/24h."},alternative:{drug:"Esmolol",dose:"500 mcg/kg bolus, then 50-200 mcg/kg/min",route:"IV",frequency:"Continuous infusion",duration:"Until stable",notes:"Short-acting beta-blocker. Titrate to HR/BP. Can combine with amiodarone."},monitoring:"Continuous telemetry, BP q5min during loading, QTc (amiodarone prolongs), liver function."},options:[{label:"Return to Start",next:"pm-start"}]},{id:"pm-icd-unknown",type:"info",module:5,title:"ICD Shock - Unknown Type",summary:"Unknown shock type: admit for monitoring, arrange interrogation; if ongoing shocks apply magnet — can always externally defibrillate if needed",body:`**Cannot Determine Appropriate vs Inappropriate Without Interrogation:**

**If Stable, Single Shock:**
• Admit for monitoring
• Arrange interrogation (EP or device company)
• Basic workup: ECG, BMP, troponin, CXR
• Telemetry monitoring

**If Multiple Shocks or Ongoing:**
1. **Apply magnet** to prevent further shocks
2. Assess hemodynamics
3. If in VT/VF after magnet: external cardioversion/defibrillation
4. Emergent interrogation

**Contact:**
• Cardiology/EP consult
• Device company (24/7 technical support)
• Manufacturer often can provide remote interrogation guidance

**Key Point:**
• You can ALWAYS apply magnet if unsure
• If patient is in true VT/VF, you can still externally defibrillate
• Magnet just disables internal therapy [5][12]`,citation:[5,12],options:[{label:"Return to Start",next:"pm-start"}]},{id:"pm-shock-start",type:"info",module:6,title:"Defibrillating Patients with Devices",body:`**YES, you can and SHOULD defibrillate patients with pacemakers/ICDs!**

**Key Points:**
• **Do NOT delay defibrillation** to check for pacemaker
• Safe to defibrillate/cardiovert
• Some current may travel down leads
• **Device interrogation required after shock**

**If ICD is Actively Shocking:**
• Wait 30-60 seconds for cycle to complete
• Then apply AED/defibrillator if still needed
• You can shock OVER the ICD's attempts if necessary

**Post-Shock:**
• Device may be reset or damaged (rare)
• **Interrogation within 24 hours** required
• Check pacing function clinically
• Watch for failure to capture [2][5][14]`,citation:[2,5,14],next:"pm-shock-placement",summary:"YES defibrillate patients with devices — do NOT delay; device interrogation required within 24h post-shock; some current may travel down leads",safetyLevel:"critical"},{id:"pm-shock-placement",type:"info",module:6,title:"Pad Placement with Devices",body:`**Optimal Pad Placement:**

**Preferred: Anterior-Posterior**
• Avoids generator entirely
• Current path away from leads
• Best option when possible

**Anterior-Lateral (Standard Position):**
• Place pads **at least 8 cm (3 inches)** from generator
• If device is left-sided:
  - Move left (apex) pad more lateral or inferior
  - Or use A-P position

**Do NOT:**
• Place pad directly over generator
• Delay defibrillation to find generator

**Energy Level:**
• Use standard energy (biphasic 120-200J, monophasic 360J)
• No need to reduce energy due to pacemaker

**External Cardioversion:**
• Same pad placement considerations
• Synchronized cardioversion as usual [2][5][14]`,citation:[2,5,14],next:"pm-shock-post",summary:"A-P pad placement preferred (avoids generator); if anterior-lateral, pads ≥8cm from device; standard energy, no need to reduce for pacemaker"},{id:"pm-shock-post",type:"info",module:6,title:"Post-Shock Device Care",summary:"Post-shock: check paced rhythm, assess capture, device interrogation within 24h mandatory; TCP bridge if malfunction detected; document shock details",body:`**After External Defibrillation/Cardioversion:**

**Immediate Assessment:**
• Check for paced rhythm on monitor
• Assess capture (if pacing)
• Watch for failure to pace or capture

**Potential Issues:**
• **Sensing changes** - threshold may increase
• **Capture changes** - threshold may increase
• **Temporary pacing dysfunction** - usually resolves
• **Permanent damage** - rare but possible

**Required Follow-up:**
• **Device interrogation within 24 hours**
• Full assessment of sensing and capture thresholds
• Reprogram if needed

**If Pacing Malfunction Post-Shock:**
• Transcutaneous pacing as bridge
• Urgent interrogation
• May need temporary transvenous pacing

**Documentation:**
• Number of shocks
• Energy levels used
• Pad position
• Post-shock device function [2][5][14]`,citation:[2,5,14],options:[{label:"Return to Start",next:"pm-start"}]},{id:"pm-temp-start",type:"info",module:7,title:"Temporary Pacing Overview",body:`**When Permanent Pacemaker Fails, Options for Temporary Pacing:**

| Method | Speed | Duration | Reliability |
|--------|-------|----------|-------------|
| **Transcutaneous (TCP)** | Fastest | Short-term | Variable capture |
| **Transvenous (TVP)** | Moderate | Days | Most reliable |
| **Pharmacologic** | Fast | Bridge only | Limited efficacy |

**Indications for Temporary Pacing:**
• Pacemaker malfunction with hemodynamic instability
• Bradycardia unresponsive to medications
• Asystole or near-asystole
• Bridge to permanent pacemaker repair/replacement

**Order of Interventions:**
1. [Atropine](#/drug/atropine/symptomatic bradycardia) (limited utility in complete block)
2. **Transcutaneous pacing** (immediate)
3. **Chronotropic infusion** (epinephrine or dopamine)
4. **Transvenous pacing** (definitive) [2][8]`,citation:[2,8],next:"pm-tcp",summary:"Temporary pacing options: TCP (fastest), TVP (most reliable), pharmacologic bridge (atropine, epinephrine, dopamine) — order: atropine → TCP → infusion → TVP"},{id:"pm-tcp",type:"info",module:7,title:"Transcutaneous Pacing",body:`**TCP - First-Line for Emergent Pacing:**

**Pad Placement:**
• **Anterior-Posterior** preferred
• Avoid pacemaker generator (≥8 cm away)
• Good skin contact, remove excessive hair

**Initial Settings:**

| Parameter | Starting | Adjustment |
|-----------|----------|------------|
| **Rate** | 60-80 ppm | Adjust to hemodynamics |
| **Output (mA)** | 70 mA | Increase by 10 mA until capture |

**Finding Capture Threshold:**
1. Start at 70 mA
2. Increase by 10 mA until every spike has a QRS and T wave
3. Set output **5-10 mA above threshold**

Thresholds are often 90 mA or higher. [18][19]

**Peri-Arrest/Arrest:**
• Start at **maximum output** for rapid capture
• Then titrate down

**Confirming Capture:**
• Wide QRS after each pacer spike
• Palpable pulse (NOT just monitor artifact)
• POCUS showing ventricular contraction
• Improvement in hemodynamics [2][8]`,citation:[2,8,18,19],calculatorLinks:[{id:"pm-tcp-settings",label:"TCP Settings"}],next:"pm-tcp-troubleshoot",summary:"TCP: A-P pads ≥8cm from device; start 70 mA, up by 10 until capture, set 5-10 mA above threshold; confirm with a pulse"},{id:"pm-tcp-troubleshoot",type:"info",module:7,title:"TCP Troubleshooting",body:`**Not Capturing? Troubleshoot:**

**Check Pads:**
• Good contact?
• Dried out?
• Hair interfering?
• A-P position?

**Increase Output:**
• Go up to maximum (usually 140-200 mA)
• If still no capture at max → TVP

**Check Connections:**
• Pads connected to pacer?
• Pacer mode correct?

**Patient Factors:**
• Large body habitus (higher thresholds)
• Pericardial effusion
• Severe metabolic derangement

**Patient Comfort:**
• TCP is **painful** at effective outputs
• Sedation required for most conscious patients
• Options: Fentanyl, midazolam, ketamine, propofol

**When TCP Fails:**
• Transvenous pacing
• Continue pharmacologic support (epinephrine/dopamine)
• Call for expert help [2][8]`,citation:[2,8],next:"pm-tvp",summary:"TCP troubleshooting: check pad contact/connections, increase to max mA, try A-P position; TCP is PAINFUL — sedate with fentanyl/midazolam/ketamine"},{id:"pm-tvp",type:"info",module:7,title:"Transvenous Pacing",body:`**TVP - Definitive Temporary Pacing:**

**Indications:**
• TCP failure or poor capture
• Prolonged pacing needed (>30 min)
• Overdrive pacing for torsades
• More reliable pacing required

**Access Site (Preference Order):**
1. **Right IJ** - straight path to RV, highest success
2. **Left subclavian** - reserve for permanent site if possible
3. **Femoral** - higher infection/thrombosis, patient can't sit up

**Equipment:**
• 5-6 Fr introducer sheath
• Balloon-tipped pacing catheter
• Pacing generator

**Procedure Overview:**
1. Place sheath (ultrasound-guided)
2. Advance catheter to ~20 cm
3. Inflate balloon, float to RV
4. Confirm position: ECG (injury current), POCUS, or fluoro
5. Deflate balloon, test pacing

**Settings:**
• Rate: 60-80 ppm
• Output: Determine threshold, set 2-3x threshold [2][8][15]`,citation:[2,8,15],next:"pm-pharm-bridge",summary:"TVP: right IJ preferred (straight path to RV), balloon-tipped catheter ~20cm, confirm with injury current/POCUS/fluoro; set output 2-3x threshold"},{id:"pm-pharm-bridge",type:"info",module:7,title:"Pharmacologic Bridge",summary:"Atropine 1mg IV (ineffective for Mobitz II/CHB), epinephrine 2-10mcg/min, dopamine 5-20mcg/kg/min — bridges to pacing, not definitive treatment",body:`**Medications While Preparing for Pacing:**

**Atropine:**
• Dose: 1 mg IV, repeat q3-5 min, max 3 mg
• Works for: Sinus bradycardia, some AV block
• **Ineffective for:** Mobitz II, complete heart block, transplant hearts

**Epinephrine Infusion:**
• Dose: **2-10 mcg/min**
• Chronotropic AND inotropic
• Titrate to heart rate and blood pressure

**Dopamine Infusion:**
• Dose: **5-20 mcg/kg/min**
• Higher doses more chronotropic
• Alternative to epinephrine

**Isoproterenol:**
• Pure beta-agonist
• 2-10 mcg/min
• Increases myocardial oxygen demand
• Not routinely recommended
• May be useful in transplant patients

**Key Point:**
• These are BRIDGES to pacing, not definitive treatment
• Prepare for TCP/TVP while infusing [2][8]`,citation:[2,8],treatment:{firstLine:{drug:"Atropine",dose:"1 mg",route:"IV push",frequency:"q3-5 min",duration:"Max 3 mg total",notes:"First-line for sinus bradycardia. Ineffective in Mobitz II, CHB, transplant hearts."},alternative:{drug:"Epinephrine",dose:"2-10 mcg/min",route:"IV infusion",frequency:"Continuous",duration:"Until pacing established",notes:"Mix 1 mg in 250 mL (4 mcg/mL). Start at 1-2 mcg/min, titrate to effect."},monitoring:"Continuous ECG, BP q2-5min, watch for ischemia."},options:[{label:"Return to Start",next:"pm-start"}]},{id:"pm-complications",type:"info",module:7,title:"Device Complications",summary:"Pocket infection: blood cultures, may need complete extraction + IV abx; Twiddler syndrome: leads coiled on CXR; lead fracture at subclavian crush site",body:`**Non-Malfunction Complications:**

**Generator Pocket Infection:**
• Erythema, warmth, discharge, erosion
• Systemic signs (fever, bacteremia)
• **Management:**
  - Blood cultures x 3
  - Superficial only (<30 days, no systemic signs): Trial oral abx
  - True pocket infection: **Complete device extraction** + IV abx 10-14 days
  - With endocarditis: Extraction + 4-6 weeks IV abx

**Twiddler Syndrome:**
• Patient manipulates generator in pocket
• Leads coil around generator on X-ray
• Causes malfunction, lead dislodgment
• **Treatment:** Lead repositioning, secure generator to fascia

**Lead Fracture:**
• At clavicle-first rib junction (subclavian crush)
• X-ray: Discontinuity or kinking of lead
• Causes failure to capture, oversensing (noise)
• **Treatment:** Lead replacement

**Pacemaker Syndrome:**
• Symptoms from loss of AV synchrony (VVI mode)
• Fatigue, dyspnea, palpitations, hypotension
• **Treatment:** Upgrade to DDD pacing [5][16][17]`,citation:[5,16,17],options:[{label:"Return to Start",next:"pm-start"}]}],c=["Device Basics","Malfunction","ECG Interpretation","Magnet Use","ICD Emergencies","External Defib","Temporary Pacing"],d=[{num:1,text:"EB Medicine. Managing Pacemaker-Related Complications in the ED. 2024."},{num:2,text:"emDocs. Pacemaker and AICD Management in the Emergency Department. 2024."},{num:3,text:"LITFL. Pacemaker Rhythms - Normal Patterns. 2024."},{num:4,text:"AHA. 2018 Bradycardia and Conduction Delay Guidelines. Circulation. 2019."},{num:5,text:"LITFL. Pacemaker Malfunction ECG Library. 2024."},{num:6,text:"PMC. Causes of Failure to Capture in Permanent Pacemakers. 2020."},{num:7,text:"StatPearls. Pacemaker Mediated Tachycardia. 2024."},{num:8,text:"EMCrit IBCC. Bradycardia. 2024."},{num:9,text:"LITFL. Sgarbossa Criteria ECG Library. 2024."},{num:10,text:"Ann Emerg Med. Modified Sgarbossa in Ventricular Paced Rhythm. 2021."},{num:11,text:"PMC. Magnet Application to Cardiac Implantable Electronic Devices. 2022."},{num:12,text:"CJEM. Management of Electrical Storm and Recurrent ICD Shocks. 2021."},{num:13,text:"EMCrit 310. Transvenous Pacemakers. 2024."},{num:14,text:"Roberts and Hedges. Clinical Procedures in Emergency Medicine. 7th ed."},{num:15,text:"StatPearls. Transcutaneous Pacing. 2024."},{num:16,text:"PMC. Twiddler Syndrome. 2023."},{num:17,text:"StatPearls. Pacemaker Syndrome. 2024."},{num:18,text:"Joint Trauma System. Critical Care Air Transport Clinical Practice Guideline: Transcutaneous and Temporary Transvenous Pacing (CPG ID 50). 26 January 2025. https://jts.health.mil/assets/docs/cpgs/TVTCP_CCATT_26_Jan_2025.pdf"},{num:19,text:"Moayedi S, Patel P, Brady N, et al. Anteroposterior pacer pad position is better than anterolateral for transcutaneous cardiac pacing. Resuscitation. 2022;181:140-146. https://doi.org/10.1016/j.resuscitation.2022.11.009"}];export{b as PACEMAKER_NODES,c as PACEMAKER_MODULE_LABELS,a as PACEMAKER_CRITICAL_ACTIONS,d as PACEMAKER_CITATIONS};
