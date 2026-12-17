import"./shared-948kd5gs.js";var a=[{text:"No pulse is NORMAL in continuous-flow LVADs - use Doppler for MAP (not standard BP cuff)",nodeId:"vad-start"},{text:"Contact VAD coordinator IMMEDIATELY for all ED visits - every visit, no exceptions",nodeId:"vad-coordinator"},{text:"Listen for pump hum - absence = pump failure = critical emergency",nodeId:"vad-cabcde"},{text:"Do NOT clamp the outflow graft - causes acute aortic regurgitation and cardiogenic shock",nodeId:"vad-no-hum"},{text:"Target MAP 70-90 mmHg - higher increases stroke risk, lower risks hypoperfusion",nodeId:"vad-map-check"},{text:"Low flow (<3 L/min): check for hypovolemia, RV failure, or obstruction",nodeId:"vad-low-flow"},{text:"High power (>9-10 W) or power spikes: suspect pump thrombosis - activate VAD team immediately",nodeId:"vad-pump-thrombosis"},{text:"CPR in VAD arrest: use standard CPR - pump may or may not work, compressions provide flow even if pump off",nodeId:"vad-arrest-start"},{text:"Defibrillation safe - use standard ACLS, shock VAD patients in VF/pVT",nodeId:"vad-arrest-start"}],b=[{id:"vad-start",type:"question",module:1,title:"VAD Emergency Management",body:`[VAD Steps Summary](#/info/vad-steps-summary)

Ventricular Assist Device (VAD/LVAD) patient presenting to the ED.

**Key principles:**
• **No pulse is NORMAL** — continuous-flow LVADs produce minimal/zero pulsatility
• **Contact VAD coordinator immediately** — every ED visit
• **Listen for pump hum** — absence = pump failure = emergency
• **MAP via Doppler** — traditional BP cuffs are unreliable`,citation:[1,2,27,28,29,32],options:[{label:"Cardiac arrest / unresponsive",description:"No responsiveness or signs of perfusion",next:"vad-arrest-start",urgency:"critical"},{label:"Patient is conscious / responsive",description:"Begin systematic VAD assessment",next:"vad-coordinator"}],summary:"No pulse is NORMAL in continuous-flow LVADs — use Doppler MAP, listen for pump hum, contact VAD coordinator",safetyLevel:"critical"},{id:"vad-coordinator",type:"info",module:1,title:"Contact VAD Coordinator",body:`**Call the VAD center IMMEDIATELY** while beginning assessment.

**Information to gather from patient/family/wallet card:**
• Device type (HeartMate 3, HeartMate II, HVAD)
• Baseline pump parameters (speed, power, flow, PI)
• Current INR target and last INR
• Recent device issues or hospitalizations
• VAD center contact number
• Transplant candidacy status

The patient and family are often your best resource — they know their baseline parameters.`,citation:[1,3],next:"vad-cabcde",summary:"Call VAD center IMMEDIATELY — gather device type, baseline parameters, INR target, VAD center number"},{id:"vad-cabcde",type:"question",module:1,title:"Auscultate for Pump Hum",body:`**Listen over the precordium/epigastrium for the pump hum.**

A steady high-pitched mechanical whirr confirms the pump is running. Absence of hum = pump failure.

**Simultaneous assessment:**
• **Airway:** Standard assessment
• **Breathing:** SpO₂ may be unreliable (non-pulsatile flow) — use waveform capnography if available
• **Circulation:** Assess perfusion by mental status, skin color/temp, capillary refill, urine output
• **Disability:** Full neuro exam — screen for stroke (focal deficits, altered mental status)
• **Exposure:** Inspect driveline exit site, controller display, battery status`,citation:[1,2,7],options:[{label:"Pump hum ABSENT",description:"No mechanical whirr heard",next:"vad-no-hum",urgency:"critical"},{label:"Pump hum PRESENT",description:"Pump is running — proceed with assessment",next:"vad-map-check"}],summary:"Auscultate for pump hum — absence means pump failure; SpO2 unreliable, use capnography and perfusion signs",safetyLevel:"critical"},{id:"vad-no-hum",type:"info",module:1,title:"No Pump Hum — Device Failure",body:`**No hum = pump not running. This is a critical emergency.**

**Immediate troubleshooting:**
1. Check all connections — reseat driveline to controller
2. Swap to backup batteries or connect to AC power
3. Use patient's backup controller if available
4. If pump cannot be restarted → patient has native cardiac function only (severely impaired)

**Hemodynamic support:**
• [Dobutamine](#/drug/dobutamine/vad rv failure) 2.5-5 mcg/kg/min IV
• [Norepinephrine](#/drug/norepinephrine/vad vasopressor) if MAP <60
• Volume resuscitation cautiously (risk of RV overload)

**DO NOT clamp the outflow graft** — causes acute aortic regurgitation and cardiogenic shock.

**Emergent transfer to VAD center required.**

[VAD Alarm Guide](#/info/vad-alarm-guide)`,citation:[1,2,5],next:"vad-dispo-transfer",summary:"No hum = pump failure — troubleshoot connections/batteries, do NOT clamp outflow graft, start inotropes",safetyLevel:"critical"},{id:"vad-map-check",type:"question",module:1,title:"MAP Assessment (Doppler)",body:`**Measure MAP using Doppler technique:**
1. Place pencil Doppler probe over brachial artery
2. Inflate standard BP cuff proximally
3. Inflate >30 mmHg above last audible flow signal
4. Slowly deflate — pressure at first return of flow signal = MAP

This single value approximates MAP, not systolic BP.

**Without Doppler:** Use stethoscope — first Korotkoff sound = MAP.

**For critically ill patients:** Low threshold for arterial line placement.

[Device Parameter Reference](#/info/vad-device-params)`,citation:[1,2,4],options:[{label:"MAP < 50 — Critical hypoperfusion",description:"Immediate resuscitation needed",next:"vad-arrest-start",urgency:"critical"},{label:"MAP 50-70 — Hypoperfusion",description:"Below goal range",next:"vad-device-eval",urgency:"urgent"},{label:"MAP 70-90 — Goal range",description:"Acceptable perfusion pressure",next:"vad-device-eval"},{label:"MAP > 90 — Hypertension",description:"Increases hemorrhagic stroke risk",next:"vad-hypertension"}],summary:"Doppler MAP: cuff + pencil Doppler over brachial; first flow signal = MAP; target 70-90 mmHg"},{id:"vad-device-eval",type:"question",module:2,title:"Controller Parameter Check",body:`**Read and record all controller parameters.**

Compare to patient's baseline values (from wallet card or family).

[Device Parameter Reference](#/info/vad-device-params)

| Parameter | Normal | Significance |
|-----------|--------|-------------|
| **Speed** (RPM) | Device-specific | Set by VAD team — do NOT change |
| **Power** (Watts) | 3-7 W | ↑ = thrombus or ↑ flow demand |
| **Flow** (L/min) | 3-6 | ↓ = hypovolemia, obstruction, RV failure |
| **PI** (Pulsatility) | 2-5 (HM3) | ↓ = empty LV; ↑ = native recovery |

**Any active alarms?** [VAD Alarm Guide](#/info/vad-alarm-guide)`,citation:[1,5,7,25,26],options:[{label:"Low flow (< 3 L/min)",description:"Decreased pump output",next:"vad-low-flow",urgency:"urgent"},{label:"High power (>9-10 W) or power spikes",description:"Suspect pump thrombosis",next:"vad-pump-thrombosis",urgency:"critical"},{label:"Parameters normal — evaluate by complaint",description:"Proceed to complication triage",next:"vad-triage"},{label:"Active hazard alarm",description:"Controller displaying alarm",next:"vad-alarm-triage",urgency:"urgent"}],summary:"Read and compare controller parameters to baseline — speed, power, flow, PI; do NOT change speed"},{id:"vad-hypertension",type:"info",module:2,title:"VAD Hypertension (MAP > 90)",body:`**Hypertension in VAD patients increases hemorrhagic stroke risk and reduces pump efficiency.**

The LVAD pumps against systemic vascular resistance — higher afterload = lower flow.

**Goal MAP: 70-80 mmHg** (never >90)

**Treatment:**
1. [Hydralazine](#/drug/hydralazine/vad hypertension) 10-25 mg PO q6-8h (preferred first-line)
2. ACE inhibitor or ARB for chronic management
3. IV nicardipine or clevidipine for acute/severe hypertension
4. **Avoid IV beta-blockers** — reduce native cardiac contractility in patients with already-impaired hearts

Recheck MAP in 30-60 minutes.`,citation:[2,4,8],next:"vad-triage",summary:"MAP >90 increases stroke risk — hydralazine first-line, avoid IV beta-blockers in VAD patients",safetyLevel:"warning"},{id:"vad-low-flow",type:"question",module:2,title:"Low Flow Evaluation",body:`**Low flow (<3 L/min) requires rapid differential diagnosis.**

The key discriminator is **volume status** — assess JVP and IVC on bedside ultrasound.

[VAD Echo Findings](#/info/vad-echo-findings)

| JVP / IVC | Flow | Likely Cause |
|-----------|------|--------------|
| Low / Flat | ↓ | **Bleeding / Hypovolemia** |
| High / Distended | ↓ | **RV failure, PE, Tamponade** |
| Variable | ↑ | Vasodilation (sepsis) |`,citation:[1,2,9],options:[{label:"Low JVP / Flat IVC — Hypovolemia",description:"Suspect bleeding or volume depletion",next:"vad-bleeding",urgency:"urgent"},{label:"High JVP / Distended IVC — RV failure",description:"Right ventricle cannot handle increased preload",next:"vad-rv-failure",urgency:"urgent"}],summary:"Low flow differential: flat IVC = hypovolemia/bleeding; distended IVC = RV failure, PE, or tamponade"},{id:"vad-alarm-triage",type:"info",module:2,title:"Alarm Troubleshooting",body:`**Systematic alarm response:**

1. Check all connections — driveline to controller, controller to power source
2. Ensure batteries are charged — swap to backup battery or AC power
3. Auscultate — confirm pump hum is present
4. If controller fault → use patient's backup controller (they should carry one)
5. **Position patient flat** before any battery swap to prevent suction event
6. Call VAD coordinator for any alarm you cannot resolve quickly

**[VAD Alarm Guide](#/info/vad-alarm-guide)** for device-specific alarm tables and hazard vs. advisory classification.

**Red/Hazard alarms** = life-threatening, require immediate action.
**Yellow/Advisory alarms** = important but non-life-threatening.`,citation:[1,5,7],next:"vad-triage",summary:"Check connections, batteries, pump hum; position flat before battery swap; red alarms = life-threatening",skippable:!0},{id:"vad-triage",type:"question",module:3,title:"Complication Triage",body:`**What is the primary presenting complaint?**

Select the most acute/urgent if multiple are present.

Common VAD ED presentations by frequency:
• GI bleeding (~30% of readmissions)
• Infection (20-50%)
• Arrhythmia (~50% lifetime)
• Pump thrombosis (1.5-5%/year)
• RV failure (9-40%)
• Stroke (~10% by 2 years)`,citation:[1,2],options:[{label:"Bleeding (GI, epistaxis, hemoptysis)",description:"Most common VAD ED presentation",next:"vad-bleeding",urgency:"urgent"},{label:"Suspected pump thrombosis",description:"High power, hemolysis, dark urine",next:"vad-pump-thrombosis",urgency:"critical"},{label:"Infection (driveline / systemic)",description:"Erythema, drainage, fever, sepsis",next:"vad-infection"},{label:"RV failure / volume overload",description:"Elevated JVP, edema, low LVAD flow",next:"vad-rv-failure",urgency:"urgent"},{label:"Suction event / low flow alarms",description:"LV too empty, septum pulling against cannula",next:"vad-suction"},{label:"Neurologic symptoms (stroke)",description:"Focal deficits, altered mental status",next:"vad-stroke",urgency:"critical"},{label:"Arrhythmia (VT/VF, A-Fib)",description:"May be tolerated — assess hemodynamics",next:"vad-arrhythmia"}],summary:"Select most acute VAD complication — GI bleed most common; pump thrombosis and stroke are emergencies"},{id:"vad-suction",type:"info",module:3,title:"Suction Event",body:`**The LV is too empty — the pump pulls the septum or ventricular wall against the inflow cannula.**

**Causes:** Hypovolemia, RV failure, tamponade, arrhythmia, excessive pump speed

**Controller signs:** Low flow, power fluctuations, low PI

**Echo findings:** Small LV cavity, septal deviation toward inflow cannula

**Management:**
1. **Volume challenge:** 250-500 mL NS bolus — LVADs are preload dependent
2. HeartMate 3 has automatic low-speed mode when suction detected — allow it to function
3. Do NOT increase pump speed (worsens suction)
4. Assess for underlying cause with bedside echo
5. If recurrent despite volume → suspect RV failure

[VAD Echo Findings](#/info/vad-echo-findings)`,citation:[1,2,10],next:"vad-dispo-decision",summary:"LV too empty pulling septum against cannula — give 250-500mL NS, do NOT increase speed"},{id:"vad-stroke",type:"info",module:3,title:"Stroke in VAD Patient",body:`**Both ischemic (6.8%) and hemorrhagic (8.4%) strokes are common in VAD patients.**

**Immediate workup:**
1. STAT CT head (non-contrast) — determine type
2. CTA head/neck if ischemic
3. Check INR — patients are on [Warfarin](#/drug/warfarin/vad anticoagulation)
4. Full neurologic exam
5. Check pump parameters — high power may indicate underlying thrombosis

**Hemorrhagic stroke:**
• Hold all anticoagulation and antiplatelet therapy
• Reverse with [Vitamin K](#/drug/vitamin-k/vad warfarin reversal) 10 mg IV + 4-factor PCC
• Balance: reversal vs pump thrombosis risk (discuss with VAD team)
• Neurosurgery consult

**Ischemic stroke:**
• Systemic tPA generally **CONTRAINDICATED** (already anticoagulated)
• Mechanical thrombectomy may be an option — neuro-IR consult
• Evaluate for pump thrombosis as embolic source

**MRI is CONTRAINDICATED** in all current LVAD patients.

Consult neurology AND VAD team simultaneously.`,citation:[2,11,12],next:"vad-dispo-transfer",summary:"STAT CT head — systemic tPA contraindicated; hemorrhagic: reverse with VitK+PCC; MRI contraindicated",safetyLevel:"critical"},{id:"vad-bleeding",type:"question",module:4,title:"Bleeding Management",body:`**GI bleeding is the #1 cause of ED visits for VAD patients.**

**Mechanism:** Continuous flow → acquired von Willebrand disease (shear forces destroy large VWF multimers) + intestinal AVMs from non-pulsatile flow + chronic anticoagulation.

**CRITICAL transfusion principle:**
• Use ONLY **leukoreduced, irradiated** blood products
• Prevents HLA allosensitization that could preclude future heart transplant

**Is the bleeding hemodynamically significant?**`,citation:[1,2,13,14,30],options:[{label:"Significant / active bleeding",description:"Hemodynamically significant or ongoing",next:"vad-bleeding-active",urgency:"critical"},{label:"Minor / controlled bleeding",description:"Epistaxis, gingival, small-volume, bruising",next:"vad-bleeding-minor"}],summary:"GI bleed #1 cause of VAD ED visits — use ONLY leukoreduced irradiated blood to preserve transplant candidacy",safetyLevel:"critical"},{id:"vad-bleeding-active",type:"info",module:4,title:"Active Bleeding Management",body:`**Resuscitation:**
1. Large-bore IV access, type & crossmatch
2. Transfuse leukoreduced, irradiated pRBCs — target Hgb >7 g/dL
3. **Hold [Warfarin](#/drug/warfarin/vad anticoagulation)**
4. Anticoagulation reversal (discuss target INR with VAD team):
   • [Vitamin K](#/drug/vitamin-k/vad warfarin reversal) 2.5-5 mg IV
   • 4-factor PCC for life-threatening bleeding
   • **Warfarin reversal carries LOW risk for acute pump thrombosis** — do not withhold in life-threatening bleeding
5. [Desmopressin](#/drug/desmopressin/vad bleeding) 0.3 mcg/kg IV for acquired vWD
6. For GI bleeding with suspected AVMs:
   • [Octreotide](#/drug/octreotide/vad gi bleeding) 50 mcg IV bolus, then 50 mcg/hr infusion
   • Reduces splanchnic flow and inhibits angiogenesis
7. GI consult for endoscopy

**Targets:** Hgb >7, Fibrinogen >200, Platelets >50K

**Avoid excessive volume resuscitation** — risk of RV failure.`,citation:[1,2,13,14],next:"vad-dispo-admit",summary:"Transfuse leukoreduced/irradiated pRBCs; DDAVP for acquired vWD; octreotide for GI AVMs; warfarin reversal safe",safetyLevel:"critical"},{id:"vad-bleeding-minor",type:"info",module:4,title:"Minor / Controlled Bleeding",body:`**Minor bleeding (epistaxis, gingival, small-volume GI, bruising):**

1. Check INR — often supratherapeutic
2. Local hemostatic measures (direct pressure, nasal packing)
3. Consider holding warfarin dose or reducing target INR (discuss with VAD team)
4. [Desmopressin](#/drug/desmopressin/vad bleeding) 0.3 mcg/kg IV if continued oozing
5. Labs: CBC, INR, fibrinogen, type & screen
6. Monitor for 4-6 hours — VAD bleeding can escalate rapidly

**Disposition depends on source control and hemoglobin stability.**`,citation:[1,2],next:"vad-dispo-decision",summary:"Check INR, local hemostasis, consider DDAVP; monitor 4-6h — VAD bleeding can escalate rapidly"},{id:"vad-pump-thrombosis",type:"info",module:4,title:"Pump Thrombosis",body:`**High power + hemolysis = pump thrombosis until proven otherwise.**

This is a surgical emergency — 48% six-month mortality without intervention.

[Hemolysis Lab Panel](#/info/vad-hemolysis-labs)

**Diagnosis:**
• Rising power trend or power >10 W (classic, but see caveat below)
• LDH >2.5× upper limit normal (>1,150 IU/L highly suggestive)
• Haptoglobin undetectable
• Plasma free hemoglobin >40 mg/dL
• Dark urine (hemoglobinuria)
• Acute kidney injury from free hemoglobin

**CAVEAT — HeartMate 3 can thrombose with NORMAL power and LDH.** Normal HM3 power is only ~3.8-4.3 W; the >10 W cutoff is HeartMate II-derived. HM3 thrombosis often presents with low-flow alarms, intermittent pump stops, or rising pump temperature rather than high power. Low flow or hemolysis + clinical instability with "normal" numbers does NOT rule out thrombosis — maintain suspicion and call the VAD team.

**ED Management:**
1. **Heparin anticoagulation:** [Heparin](#/drug/ufh/vad anticoagulation) infusion, target PTT 60-80
2. Aggressive IV hydration — protect kidneys from free hemoglobin
3. Maintain MAP 70-80 (avoid hypertension)
4. Serial hemolysis labs q4-6h
5. **Thrombolysis** (VAD team decision only):
   • [Alteplase](#/drug/alteplase/vad pump thrombosis) per VAD center protocol
   • 70% hemolysis resolution without exchange; 10% hemorrhagic stroke risk
6. **Definitive treatment:** Pump exchange surgery at VAD center

**Transfer to VAD center emergently if not already at one.**`,citation:[1,2,5,15,16,31],next:"vad-dispo-transfer",summary:"High power + hemolysis = pump thrombosis — heparin drip, IV fluids, emergent VAD center transfer; 48% mortality",safetyLevel:"critical"},{id:"vad-infection",type:"question",module:4,title:"Device Infection",body:`**20% of VAD patients develop device-related infection within the first year.**

| Type | Location | Frequency |
|------|----------|----------|
| Driveline exit site | Skin around cable | Most common |
| Pump pocket | Device housing | Serious |
| Bloodstream / endocarditis | Pump surfaces | Life-threatening |

**Common organisms:** Staph aureus, coag-negative Staph, Pseudomonas, Candida

**Initial workup:** Blood cultures ×2, wound culture, CBC, CRP, procalcitonin

What type of infection is suspected?`,citation:[1,2,17],options:[{label:"Driveline site infection (erythema, drainage)",description:"Most common VAD infection",next:"vad-driveline-infection"},{label:"Systemic / bloodstream infection (fever, sepsis)",description:"Life-threatening — requires IV antibiotics",next:"vad-bsi",urgency:"urgent"}],summary:"Classify infection: driveline exit site (most common), pump pocket, or bloodstream/endocarditis"},{id:"vad-driveline-infection",type:"info",module:4,title:"Driveline Exit Site Infection",body:`**Most common VAD infection — accounts for ~50% of device infections.**

**Assessment:**
• Erythema, warmth, tenderness around exit site
• Purulent drainage
• Exposed velour or cable
• Granulation tissue breakdown

**Management:**
1. Wound culture before antibiotics
2. Blood cultures ×2 (rule out bacteremia)
3. Local wound care — cleanse with chlorhexidine, dry dressing
4. Antibiotics based on severity:
   • Superficial: oral anti-staphylococcal agent (cephalexin, TMP-SMX)
   • Extending/deep: IV vancomycin + piperacillin-tazobactam
5. CT abdomen if concern for driveline tract or pocket infection
6. Immobilize driveline to prevent further trauma

**NEVER pull, manipulate, or rotate the driveline** — it is surgically anchored, and disruption risks catastrophic bleeding.`,citation:[1,2,17],next:"vad-dispo-decision",summary:"Wound culture, blood cultures, local care; NEVER pull or rotate the driveline — surgically anchored",safetyLevel:"warning"},{id:"vad-bsi",type:"info",module:4,title:"Bloodstream / Deep Infection",body:`**VAD-related bloodstream infection carries high morbidity and mortality.**

**Management:**
1. Blood cultures ×2 (peripheral sites)
2. Broad-spectrum IV antibiotics:
   • Vancomycin + cefepime or piperacillin-tazobactam
   • Add antifungal coverage if prior Candida or prolonged antibiotics
3. TTE/TEE — evaluate for vegetations on pump components
4. CT chest/abdomen — driveline tract abscess, pump pocket fluid
5. ID consult for long-term antibiotic plan
6. VAD team involvement — may ultimately need pump exchange

**Duration:** Typically 6+ weeks IV antibiotics for device-related BSI.

**Device removal is definitive but may not be feasible** — suppressive antibiotics are often required indefinitely.`,citation:[1,2,17,18],next:"vad-dispo-admit",summary:"Broad-spectrum IV abx, TTE/TEE for vegetations, 6+ weeks therapy; device removal may be needed"},{id:"vad-rv-failure",type:"info",module:4,title:"RV Failure Management",body:`**RV failure is the Achilles heel of LVAD therapy.**

The LVAD only supports the left ventricle. When the LVAD increases LV output, the RV must handle the increased venous return — and it often cannot.

[VAD Echo Findings](#/info/vad-echo-findings)

**Signs:** Elevated JVP, peripheral edema, ascites, hepatic congestion, low LVAD flow despite adequate speed.

**Management — optimize the RV triangle (preload, afterload, contractility):**

**1. Preload — gentle diuresis:**
• Avoid aggressive diuresis (reduces LVAD filling)
• Avoid volume overload (worsens RV distension)

**2. RV afterload reduction:**
• [Milrinone](#/drug/milrinone/vad rv failure) 0.125-0.375 mcg/kg/min (no loading dose in VAD)
• Inhaled nitric oxide or epoprostenol if available
• Prevent hypoxia and hypercarbia (both increase PVR)

**3. RV contractility:**
• [Dobutamine](#/drug/dobutamine/vad rv failure) 2.5-5 mcg/kg/min
• Low-dose [Epinephrine](#/drug/epinephrine/vad inotrope) 0.01-0.03 mcg/kg/min

**4. Systemic perfusion:**
• [Vasopressin](#/drug/vasopressin/vad rv support) 0.02-0.04 units/min (preferred — does not increase PVR)
• [Norepinephrine](#/drug/norepinephrine/vad vasopressor) if additional MAP support needed

**AVOID intubation/positive pressure ventilation** if possible — increases RV afterload and can precipitate RV failure spiral.

**Escalation:** RVAD or VA-ECMO at VAD center.`,citation:[1,2,9,10,19],next:"vad-dispo-admit",summary:"RV failure: milrinone for afterload, dobutamine for contractility, vasopressin for MAP; AVOID intubation if possible",safetyLevel:"critical"},{id:"vad-arrhythmia",type:"question",module:5,title:"Arrhythmia in VAD Patient",body:`**VAD patients may TOLERATE sustained VT/VF** because the pump maintains forward flow independent of cardiac rhythm.

However, prolonged ventricular arrhythmias → decreased RV filling → decreased LVAD preload → low flow → end-organ damage.

**Assessment:**
1. Is the patient hemodynamically stable? (conscious, MAP >60, adequate LVAD flow)
2. Check electrolytes (K⁺ >4.0, Mg²⁺ >2.0)
3. Interrogate ICD if present — assess for appropriate/inappropriate shocks
4. Review pump parameters — suction events can trigger arrhythmias`,citation:[1,2,20],options:[{label:"Hemodynamically stable — tolerating arrhythmia",description:"Conscious, MAP >60, adequate flow",next:"vad-arrhythmia-stable"},{label:"Hemodynamically unstable — low MAP, altered",description:"Signs of inadequate perfusion",next:"vad-arrest-start",urgency:"critical"}],summary:"VAD patients may TOLERATE VT/VF — pump maintains flow; assess hemodynamic stability, not just rhythm"},{id:"vad-arrhythmia-stable",type:"info",module:5,title:"Stable Arrhythmia Management",body:`**VT (hemodynamically tolerated):**
1. Correct electrolytes: K⁺ >4.0, Mg²⁺ >2.0
2. [Amiodarone](#/drug/amiodarone/vad arrhythmia) 150 mg IV over 10 min, then 1 mg/min ×6h, then 0.5 mg/min ×18h
3. Alternative: [Lidocaine](#/drug/lidocaine/vad vt) 1-1.5 mg/kg IV bolus, then 1-4 mg/min infusion
4. Interrogate/reprogram ICD if inappropriate shocks
5. Cardiology/EP consult
6. Evaluate for reversible causes: ischemia, electrolytes, suction events

**Atrial fibrillation/flutter:**
• Rate control cautiously — **avoid IV beta-blockers** (reduce contractility)
• [Amiodarone](#/drug/amiodarone/vad arrhythmia) preferred for rate + rhythm control
• Maintain therapeutic anticoagulation

**Cardioversion/defibrillation if needed:**
• **Anterior-posterior pad placement** — avoid pads directly over device or driveline
• Standard biphasic energy
• Never disconnect LVAD during cardioversion

**All VAD arrhythmias warrant admission for monitoring.**`,citation:[1,2,20,21],next:"vad-dispo-admit",summary:"Amiodarone for VT; avoid IV beta-blockers; AP pad placement away from device; all VAD arrhythmias admit",safetyLevel:"warning"},{id:"vad-arrest-start",type:"info",module:5,title:"VAD Cardiac Arrest Protocol",body:`**MODIFIED ACLS — Critical differences from standard resuscitation.**

[VAD Cardiac Arrest Protocol](#/info/vad-arrest-protocol)

**Step 1 — Assess perfusion, NOT pulse:**
• Responsiveness / consciousness
• MAP by Doppler (perfusion if >50)
• ETCO₂ if intubated (perfusion if >20)
• Skin perfusion — color, temperature, capillary refill

**Step 2 — Check the pump:**
• Auscultate for hum
• Check controller — power, flow, alarms
• Troubleshoot: connections, batteries, backup controller

**Step 3 — When to start chest compressions:**
• Patient is **unresponsive** AND
• **MAP <50 mmHg** by Doppler AND/OR
• **ETCO₂ <20 mmHg** AND/OR
• Pump is not running (no hum)

**Chest compressions ARE safe** in VAD patients — AHA endorsed 2017. Autopsy studies show no cannula dislodgement.`,citation:[1,22,23],next:"vad-arrest-defib",summary:"Assess perfusion NOT pulse; check pump hum/controller; CPR if unresponsive + MAP <50 or ETCO2 <20",safetyLevel:"critical"},{id:"vad-arrest-defib",type:"info",module:5,title:"Defibrillation & ACLS Medications",body:`**Defibrillation is SAFE in VAD patients.**

**Pad placement:** Anterior-posterior preferred
• Do NOT place pads directly over LVAD device or driveline
• Standard biphasic energy (200J)
• Disconnect from AC power during shock (run on batteries only)
• Never disconnect LVAD controller during defibrillation

**ALL standard ACLS medications are permitted:**
• [Epinephrine](#/drug/epinephrine/vad arrest) 1 mg IV/IO q3-5 min
• [Amiodarone](#/drug/amiodarone/vad arrhythmia) 300 mg IV first dose, 150 mg second dose
• [Lidocaine](#/drug/lidocaine/vad vt) 1-1.5 mg/kg as alternative antiarrhythmic

**Additional VAD-specific considerations:**
• **Volume resuscitation** — hypovolemia is a common precipitant
• **Bedside echo** — assess RV/LV size, tamponade, cannula position
• Rule out tension pneumothorax, PE, tamponade
• If massive PE suspected: [Tenecteplase](#/drug/tenecteplase/vad arrest pe) weight-based dosing`,citation:[1,22,23,24],next:"vad-arrest-echo",summary:"Defibrillation safe — AP pads away from device; disconnect AC power; all standard ACLS meds permitted",safetyLevel:"critical"},{id:"vad-arrest-echo",type:"info",module:5,title:"Arrest Echo & Reversible Causes",body:`**Bedside echo during arrest guides the differential:**

[VAD Echo Findings](#/info/vad-echo-findings)

| Finding | Diagnosis | Action |
|---------|-----------|--------|
| Small RV + Small LV | Hypovolemia | Volume resuscitation |
| Large RV + Small LV | PE, RV infarct | Consider thrombolytics |
| Large RV + Large LV | Pump thrombosis | Heparin, VAD team |
| Pericardial effusion | Tamponade | Pericardiocentesis |
| Small LV, septal shift | Suction event | Volume challenge |

**Reversible causes (Hs and Ts) — PLUS VAD-specific:**
• Hypovolemia / Hemorrhage (most common)
• Hydrogen ion (acidosis)
• Hypo/Hyperkalemia
• Hypothermia
• Tension pneumothorax
• Tamponade
• Thrombosis (pump or coronary)
• Toxins
• **Device failure** (check power, connections)
• **Suction event** (volume challenge)`,citation:[1,22,23],next:"vad-arrest-rosc",summary:"Echo-guided differential: small RV+LV = hypovolemia; large RV = PE; large both = pump thrombus; effusion = tamponade"},{id:"vad-arrest-rosc",type:"question",module:5,title:"Post-Arrest Assessment",body:`**Assess for return of perfusion:**
• MAP >60 by Doppler
• ETCO₂ >20 and rising
• Return of consciousness
• Improving pump parameters (flow, PI)
• Improving skin perfusion

If perfusion restored → post-arrest care with targeted temperature management, hemodynamic optimization, and identify the precipitating cause.`,citation:[1,22],options:[{label:"Perfusion restored — post-arrest care",description:"MAP >60, improving parameters",next:"vad-dispo-admit"},{label:"Refractory — no perfusion despite ACLS",description:"Consider ECMO or goals of care",next:"vad-arrest-refractory",urgency:"critical"}],summary:"Assess perfusion restoration: MAP >60, ETCO2 >20, improving consciousness and pump parameters"},{id:"vad-arrest-refractory",type:"result",module:5,title:"Refractory Arrest",body:`**When standard ACLS fails in a VAD patient:**

1. Continue CPR and ACLS
2. Exhaust device troubleshooting — swap controller, check all connections
3. Consider **VA-ECMO** if available and patient is a candidate
   • Initiation within 60 minutes improves outcomes
   • Most feasible at VAD/transplant center
4. Address all reversible causes (Hs and Ts + device-specific)
5. Contact VAD center emergently for guidance

**Termination of resuscitation:**
• Same general principles as standard ACLS
• Discuss with VAD team and family
• Consider goals of care and device deactivation
• Device deactivation is a comfort care decision — involves turning off pump speed`,recommendation:"Emergent contact with VAD center. Consider ECMO. If all measures exhausted, discuss goals of care with family and VAD team.",confidence:"recommended",citation:[1,22,24]},{id:"vad-dispo-decision",type:"question",module:6,title:"Disposition Decision",body:`**Nearly ALL VAD patients presenting to the ED require admission or transfer.**

Discharge is rare and requires explicit VAD team approval.

**Can this be managed at your facility?**`,citation:[1,2],options:[{label:"Admit here (VAD center or capable ICU)",description:"Facility has VAD management capability",next:"vad-dispo-admit"},{label:"Transfer to VAD center",description:"Requires specialized VAD team",next:"vad-dispo-transfer",urgency:"urgent"},{label:"Discharge (VAD team approves)",description:"Rare — requires explicit VAD team clearance",next:"vad-dispo-discharge"}],summary:"Nearly ALL VAD ED visits require admission or transfer — discharge is rare and needs explicit VAD team approval"},{id:"vad-dispo-admit",type:"result",module:6,title:"Admit",body:`**Admission orders:**
1. ICU/CCU or telemetry floor based on acuity
2. Continuous telemetry
3. Doppler MAP checks q4h (or continuous arterial line if critical)
4. Record pump parameters q shift (speed, power, flow, PI)
5. Anticoagulation management:
   • [Heparin](#/drug/ufh/vad anticoagulation) bridge if warfarin is held
   • Target PTT per VAD team guidance
6. Daily labs: CBC, BMP, coags, LDH, haptoglobin
7. Daily driveline site assessment with sterile technique
8. VAD coordinator notified and co-managing

**Communicate to VAD team:**
• Current pump parameters and trends
• Hemodynamic status and vasoactive medications
• All lab and imaging results
• Reason for admission and clinical trajectory`,recommendation:"Admit to ICU/CCU with VAD team co-management. Record pump parameters every shift.",confidence:"recommended",citation:[1,2]},{id:"vad-dispo-transfer",type:"result",module:6,title:"Transfer to VAD Center",body:`**Transfer is required for any of the following:**
• Pump malfunction or failure
• Suspected pump thrombosis requiring exchange
• Stroke (ischemic or hemorrhagic)
• Device infection requiring surgical management
• Hemodynamic instability refractory to ED management
• Driveline damage or electrical fault
• Need for pump speed adjustment (only VAD team can do this)

**Transfer checklist:**
1. Direct physician-to-physician call with accepting VAD center
2. Stabilize: pressors, volume, blood products as needed
3. Document and send: pump parameters, all labs, imaging, current drips
4. Bring patient's backup controller and extra batteries
5. **Ensure continuous pump power during transport** — verify battery life exceeds transport time
6. Critical care transport team if on vasoactive medications`,recommendation:"Emergent transfer to VAD center. Stabilize before transport. Ensure pump power continuity during transport.",confidence:"recommended",citation:[1,2]},{id:"vad-dispo-discharge",type:"result",module:6,title:"Discharge (Rare)",body:`**VAD patient discharge from the ED is RARE and requires VAD team clearance.**

**May be appropriate for:**
• Minor driveline site issue managed with local wound care
• INR check with therapeutic result and stable parameters
• Resolved alarm with confirmed normal parameters
• Medication refill with no acute complaints

**Discharge requirements:**
1. VAD team contacted and explicitly approves discharge
2. Pump parameters at or near baseline
3. MAP in goal range (70-90 mmHg)
4. No evidence of pump thrombosis, active infection, or ongoing bleeding
5. INR in therapeutic range (or adjusted per VAD team)
6. Close follow-up arranged within 24-48 hours with VAD clinic
7. Patient/caregiver comfortable with device status and return precautions`,recommendation:"Discharge only with explicit VAD team approval. Arrange follow-up within 24-48 hours.",confidence:"recommended",citation:[1,2]}],c=["Initial Assessment","Device Evaluation","Complication Triage","Complication Management","Cardiac Arrest","Disposition"],d=[{num:1,text:"HFSA/SAEM/ISHLT Clinical Expert Consensus Document on the Emergency Management of Patients with Ventricular Assist Devices. J Heart Lung Transplant. 2019;38(7):677-698. https://hfsa.org/sites/default/files/2020-04/PIIS1071916419301332.pdf"},{num:2,text:"Peura JL, et al. How to diagnose and manage emergency medical conditions in patients on LVAD support: A clinician's field guide. Prog Cardiovasc Dis. 2024;84:2-15. https://www.sciencedirect.com/science/article/abs/pii/S1050173824001075"},{num:3,text:"Heidenreich PA, et al. 2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure. Circulation. 2022;145(18):e895-e1032."},{num:4,text:"Saeed O, et al. Blood Pressure and Adverse Events in Patients With Continuous-Flow Left Ventricular Assist Devices. Circ Heart Fail. 2020;13(11):e006300."},{num:5,text:"Abbott HeartMate 3 LVAD System Clinical Reference Guide. Abbott Cardiovascular. 2023. https://www.cardiovascular.abbott/us/en/hcp/products/heart-failure/left-ventricular-assist-devices/heartmate-3/manuals-resources.html"},{num:6,text:"Slaughter MS, et al. Clinical Management of Continuous-Flow Left Ventricular Assist Devices in Advanced Heart Failure. J Heart Lung Transplant. 2010;29(4 Suppl):S1-S39."},{num:7,text:"EMRA Emergency Department Approach to LVAD Patients. Emergency Medicine Residents' Association. 2023. https://www.emra.org/emresident/article/lvad"},{num:8,text:"AHA Scientific Statement: Management of Hypertension in Patients With Ventricular Assist Devices. Circ Heart Fail. 2020;13:e000074. https://www.ahajournals.org/doi/10.1161/HHF.0000000000000074"},{num:9,text:"Goldstein DJ, et al. Algorithm for the Diagnosis and Management of Suspected Pump Thrombus. J Heart Lung Transplant. 2013;32(7):667-670."},{num:10,text:"Kormos RL, et al. The Society of Thoracic Surgeons Intermacs Database Annual Report: Evolving Indications, Outcomes, and Scientific Partnerships. J Heart Lung Transplant. 2019;38(2):114-126."},{num:11,text:"Harvey L, et al. Stroke After Left Ventricular Assist Device Implantation: Outcomes in the Continuous-Flow Era. Ann Thorac Surg. 2015;100(2):535-541."},{num:12,text:"Cameli M, et al. A multidisciplinary approach for the emergency care of patients with left ventricular assist devices. Front Cardiovasc Med. 2022;9:975352. https://pmc.ncbi.nlm.nih.gov/articles/PMC9441753/"},{num:13,text:"Draper KV, et al. Bleeding and von Willebrand Disease in Continuous-Flow Left Ventricular Assist Devices. Arterioscler Thromb Vasc Biol. 2018;38(11):e198-e204."},{num:14,text:"Marsano J, et al. Gastrointestinal Bleeding in Left Ventricular Assist Device Patients: Octreotide and Other Treatment Modalities. ASAIO J. 2018;64(4):e48-e52."},{num:15,text:"Starling RC, et al. Unexpected Abrupt Increase in Left Ventricular Assist Device Thrombosis. N Engl J Med. 2014;370(1):33-40. https://pubmed.ncbi.nlm.nih.gov/24283197/"},{num:16,text:"Najjar SS, et al. An Analysis of Pump Thrombus Events in Patients in the HeartWare ADVANCE Bridge-to-Transplant and Continued Access Protocol Trial. JHLT. 2014;33(1):23-34."},{num:17,text:"Nienaber JJC, et al. Clinical Manifestations and Management of Left Ventricular Assist Device Infections. Clin Infect Dis. 2013;57(10):1438-1448."},{num:18,text:"Hanff TC, et al. Emergency Department Evaluation and Management of Patients with Left Ventricular Assist Devices. Emerg Med Clin North Am. 2022;40(4):699-714."},{num:19,text:"Lampert BC, Teuteberg JJ. Right Ventricular Failure After Left Ventricular Assist Devices. J Heart Lung Transplant. 2015;34(9):1123-1130."},{num:20,text:"Foo D, et al. Arrhythmias in Left Ventricular Assist Device Patients: Incidence and Management. Expert Rev Cardiovasc Ther. 2018;16(10):773-783."},{num:21,text:"Refaat MM, et al. Ventricular Arrhythmias After Left Ventricular Assist Device Placement: A Systematic Review. J Am Coll Cardiol. 2015;65(6):594-603."},{num:22,text:"Peberdy MA, et al. Cardiopulmonary Resuscitation in Adults and Children With Mechanical Circulatory Support: A Scientific Statement From the American Heart Association. Circulation. 2017;135(24):e1115-e1134. https://www.ahajournals.org/doi/10.1161/cir.0000000000000504"},{num:23,text:"Bowles CT, et al. British Societies Guideline on Management of Emergencies in Implantable LVAD Recipients. Intensive Care Med. 2024;50:590-603. https://pmc.ncbi.nlm.nih.gov/articles/PMC11018667/"},{num:24,text:"Trachtenberg BH, et al. Advanced Heart Failure Management: ECMO, LVAD, and Heart Transplant. Methodist DeBakey Cardiovasc J. 2020;16(1):32-41."},{num:25,text:"Mehra MR, et al. A Fully Magnetically Levitated Left Ventricular Assist Device — Final Report. N Engl J Med. 2019;380(17):1618-1627. (MOMENTUM 3 Trial)"},{num:26,text:"Rogers JG, et al. Intrapericardial Left Ventricular Assist Device for Advanced Heart Failure. N Engl J Med. 2017;376(5):451-460."},{num:27,text:"Farkas J. LVAD Emergencies — Internet Book of Critical Care (IBCC). EMCrit. https://emcrit.org/ibcc/lvad/"},{num:28,text:"ALiEM LVAD Emergency Management Series. Academic Life in Emergency Medicine. 2023. https://www.aliem.com/lvad-part-i-introduction/"},{num:29,text:"WikEM. Left Ventricular Assist Device Complications. https://wikem.org/wiki/Left_ventricular_assist_device_complications"},{num:30,text:"Loyaga-Rendon RY, et al. Antiplatelet and Anticoagulation Strategies for Left Ventricular Assist Devices. Ann Transl Med. 2021;9(6):520. https://pmc.ncbi.nlm.nih.gov/articles/PMC8039667/"},{num:31,text:"Uriel N, et al. Hemocompatibility-Related Outcomes in the MOMENTUM 3 Trial at 6 Months. Circulation. 2017;135(21):2003-2012."},{num:32,text:"Long B, et al. Left Ventricular Assist Devices and Their Complications: A Review for Emergency Clinicians. Am J Emerg Med. 2019;37(8):1562-1570."}];export{b as VAD_NODES,c as VAD_MODULE_LABELS,a as VAD_CRITICAL_ACTIONS,d as VAD_CITATIONS};
