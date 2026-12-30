import"./shared-ak41wf4b.js";var a=[{text:"Unstable SVT (hypotension, AMS, chest pain, pulmonary edema) → synchronized cardioversion",nodeId:"svt-unstable"},{text:"Modified Valsalva (REVERT): 43% conversion vs 17% standard (NNT 3.8)",nodeId:"svt-valsalva"},{text:"Adenosine: 6mg rapid IV push → 12mg if no response; NOT for WPW with pre-excited AF",nodeId:"svt-adenosine"},{text:"WPW with AF: AVOID adenosine, diltiazem, beta-blockers → use procainamide or cardiovert",nodeId:"svt-wpw-af"},{text:"Diltiazem 15-20mg IV over 2 min preferred for rate control",nodeId:"svt-diltiazem"}],b=["Initial Assessment","Vagal Maneuvers","Adenosine","Rate Control","Unstable SVT","WPW Considerations","Disposition"],c=[{id:"svt-start",type:"question",module:1,title:"SVT Assessment",body:`**Supraventricular Tachycardia:** Regular, narrow-complex tachycardia originating above the ventricles.

**Common Types:**
• **AVNRT** (50-60%): Dual AV nodal pathways, pseudo S-wave in II/III/aVF
• **AVRT** (30%): Accessory pathway (includes WPW), short PR at baseline
• **Atrial tachycardia** (10%): P-wave before/after QRS
• **Atrial flutter**: Saw-tooth pattern, typically 150 bpm (2:1 block)

**Typical HR:** 140-250 bpm depending on type

**First Step:** Assess hemodynamic stability.`,citation:[1,2],options:[{label:"Stable — Proceed with Vagal Maneuvers",next:"svt-vagal-choice"},{label:"Unstable — Immediate Cardioversion",next:"svt-unstable"},{label:"Suspected WPW",next:"svt-wpw-assess"}],summary:"SVT types: AVNRT (50-60%), AVRT (30%), atrial tach (10%), flutter; assess stability first"},{id:"svt-vagal-choice",type:"question",module:2,title:"Vagal Maneuver Selection",body:`[Modified Valsalva Technique](#/node/svt-valsalva)

**Vagal maneuvers are first-line for stable SVT (Class I, ACC/AHA 2015).**

**Modified Valsalva (REVERT Trial):**
• 43% conversion vs 17% standard Valsalva
• NNT = 3.8
• Zero-cost, no adverse effects

**Carotid Sinus Massage:**
• 20-40% success for AVNRT
• Risk: 1 in 1,000 stroke risk
• Contraindicated: carotid bruits, recent TIA/stroke, MI <3 months

**Which maneuver?**`,citation:[3,4],options:[{label:"Modified Valsalva (Preferred)",next:"svt-valsalva"},{label:"Carotid Sinus Massage",next:"svt-csm"},{label:"Skip to Adenosine",next:"svt-adenosine"}],summary:"Vagal maneuvers first-line; modified Valsalva preferred (43% vs 17% conversion)"},{id:"svt-valsalva",type:"question",module:2,title:"Modified Valsalva Technique (REVERT)",body:`**Technique (REVERT Trial):**

**Step 1:** Patient sitting upright at 45°
**Step 2:** Blow into 10mL syringe (move plunger) for 15 seconds (~40 mmHg pressure)
**Step 3:** IMMEDIATELY lie patient flat
**Step 4:** Elevate legs to 45° for 15 seconds
**Step 5:** Return to sitting, check rhythm

**Success Rate:** 43% conversion to NSR

**Tips:**
• Can repeat 2-3 times
• Works best for AVNRT and AVRT
• Patient may feel brief chest pressure during maneuver

**Did the rhythm convert?**`,citation:[3],options:[{label:"Yes — Converted to NSR",next:"svt-converted"},{label:"No — Proceed to Adenosine",next:"svt-adenosine"}],summary:"REVERT: blow into syringe 15s → immediately flat → legs up 15s; 43% success"},{id:"svt-csm",type:"question",module:2,title:"Carotid Sinus Massage",body:`**Technique:**

**Positioning:** Patient supine, neck extended, head turned away

**Location:** Below angle of jaw, at level of thyroid cartilage (over carotid bifurcation)

**Pressure:** Firm circular pressure for no more than 5 seconds

**Sequence:** Try RIGHT side first, wait 1 minute, then LEFT if needed

**⚠️ NEVER bilateral simultaneous massage**

**Success Rate:** 20-40% for AVNRT

**Contraindications:**
• Carotid bruits
• Previous TIA or stroke (any time)
• Recent MI (<3 months)
• Age >65 (relative)

**Stroke Risk:** 1 in 1,000

**Did the rhythm convert?**`,citation:[4],options:[{label:"Yes — Converted to NSR",next:"svt-converted"},{label:"No — Proceed to Adenosine",next:"svt-adenosine"}],summary:"CSM: firm pressure 5-10s at carotid bifurcation; 20-40% success; 1:1000 stroke risk"},{id:"svt-adenosine",type:"info",module:3,title:"Adenosine Administration",body:`**Dosing:**
• **Initial:** 6mg rapid IV push (1-2 seconds)
• **Repeat:** 12mg if no response in 1-2 minutes
• **Max:** 12mg × 2 (some sources allow 18mg)

**Administration Technique (Critical):**
1. Use proximal IV (antecubital preferred)
2. Rapid bolus over 1-2 seconds (half-life ~10 seconds)
3. Immediately follow with 20mL NS flush
4. Optional: elevate arm to 90° for 10-20 seconds

**Single-Syringe Method:**
• 6mg adenosine + 18mL NS in one syringe
• Higher success (100% with up to 3 doses vs 70% two-syringe)

**Dose Modifications:**
• **Reduce to 3mg:** Central line, transplanted heart, carbamazepine, dipyridamole
• **Increase to 12mg:** Theophylline, high caffeine intake

**Pediatric:** 0.1 mg/kg initial (max 6mg), 0.2 mg/kg repeat (max 12mg); ≥50 kg use adult dosing`,citation:[1,5],next:"svt-adenosine-response",summary:"6mg rapid IV push + 20mL flush; repeat 12mg if needed; reduce to 3mg for central line"},{id:"svt-adenosine-response",type:"question",module:3,title:"Adenosine Response",body:`**Expected Effects (warn patient):**
• Transient asystole (1-3 seconds) — normal
• Chest pressure, warmth, dyspnea (5-10 seconds)
• Sensation of "impending doom"
• ALL symptoms resolve within seconds

**Interpretation:**

**Abrupt termination during push:**
→ AVNRT or AVRT (reentrant mechanism)

**Slowing then revealing underlying rhythm:**
→ Atrial tachycardia or flutter (transient AV block reveals atrial activity)

**No response:**
→ Consider atrial flutter, VT, or inadequate dose/technique

**What was the response?**`,citation:[1,5],options:[{label:"Converted to NSR",next:"svt-converted"},{label:"Revealed Flutter Waves",next:"svt-flutter"},{label:"No Response: Rate Control ONLY if QRS is narrow (<0.12 s). If QRS is wide, manage as possible VT and do NOT give diltiazem",next:"svt-rate-control"},{label:"Recurrent SVT After Conversion",next:"svt-rate-control"}],summary:"Abrupt termination = reentrant (AVNRT/AVRT); slowing reveals flutter; no response = consider VT"},{id:"svt-flutter",type:"info",module:3,title:"Atrial Flutter Identified",body:`**Adenosine revealed flutter waves — this is atrial flutter, not AVNRT/AVRT.**

**Atrial Flutter Characteristics:**
• Saw-tooth pattern in II, III, aVF
• Atrial rate typically 280-320 bpm
• Ventricular rate typically 150 bpm (2:1 block) or irregular

**Management Differs from Other SVT:**

**Rate Control:**
• Diltiazem or beta-blocker (same as other SVT)
• Goal: ventricular rate <110 bpm

**Rhythm Control:**
• Cardioversion highly effective (50-100J)
• Consider ibutilide for pharmacologic conversion

**Anticoagulation:**
• Same stroke risk as atrial fibrillation
• Assess CHA2DS2-VASc score
• Anticoagulation before cardioversion if >48h or unknown duration

**Refer to A-Fib RVR consult for detailed flutter management.**`,citation:[1,2],next:"svt-rate-control",summary:"Flutter revealed: saw-tooth waves, 150 bpm (2:1 block); rate control or cardiovert; anticoagulation needed"},{id:"svt-rate-control",type:"question",module:4,title:"Rate Control Options",body:`**If adenosine fails or SVT recurs, rate control agents are next.**

**Diltiazem (Preferred):**
• 15-20mg (0.25 mg/kg) IV over 2 minutes
• Repeat 20-25mg (0.35 mg/kg) in 15 min if needed
• Infusion: 5-15 mg/hr
• **In ED AF/flutter (not SVT), 50% reached HR <100 at 5 min and 95.8% at 30 min**
• Caution: can cause hypotension. In AF (not SVT), one retrospective ED cohort found more with diltiazem than metoprolol (39% vs 24%, mostly diastolic BP <60; McGrath 2021), but a randomized trial found no difference

**Metoprolol:**
• 5mg IV every 5 minutes × 3 doses (max 15mg)
• Slower onset but less hypotension

**Amiodarone (if above fail):**
• 150mg IV over 10-15 minutes
• Infusion: 1 mg/min × 6h, then 0.5 mg/min

**Which agent?**`,citation:[1,6],options:[{label:"Diltiazem (First-Line)",next:"svt-diltiazem"},{label:"Metoprolol",next:"svt-metoprolol"},{label:"Amiodarone (Refractory)",next:"svt-amiodarone"}],summary:"Diltiazem preferred (98% success, faster onset); metoprolol if hypotension concern; amiodarone if refractory"},{id:"svt-diltiazem",type:"result",module:4,title:"Diltiazem for SVT",body:`**Initial Bolus:**
• 15-20mg (0.25 mg/kg) IV over 2 minutes
• Flush with saline

**Repeat Bolus (if needed):**
• 20-25mg (0.35 mg/kg) IV in 15 minutes

**Maintenance Infusion:**
• 5-15 mg/hr (titrate to HR <100)
• Start at 5 mg/hr, increase as needed

**Response:**
• 50% reach HR <100 by 5 minutes
• 95% reach target by 30 minutes
• These rates come from ED patients with AF/flutter, not SVT

**Monitor For:**
• Hypotension (label: symptomatic 3.2%, asymptomatic 4.3%; one retrospective ED AF cohort reported 39%, mostly diastolic BP <60)
• Bradycardia
• AV block

**Contraindications:**
• WPW with pre-excited AF
• Hypotension (SBP <90)
• Severe LV dysfunction
• Sick sinus syndrome

**If converted → disposition. If rate controlled → consider admission vs discharge based on context.**`,citation:[6],recommendation:"Diltiazem 15-20mg IV over 2 min, repeat 20-25mg if needed. Infusion 5-15 mg/hr. Per label, 88% of PSVT converts within 3 min of the first or second bolus.",confidence:"recommended",summary:"Diltiazem 15-20mg IV bolus, repeat 20-25mg; infusion 5-15 mg/hr; 98% success, 50% at 5 min"},{id:"svt-metoprolol",type:"result",module:4,title:"Metoprolol for SVT",body:`**Dosing:**
• 5mg IV over 2 minutes
• Repeat every 5 minutes × 3 doses (max 15mg total)

**Onset:** Slower than diltiazem (46% at target HR by 30 min vs 50% at 5 min)

**Advantages:**
• Less hypotension than diltiazem (24% vs 39%)
• Better for patients with borderline BP

**Monitor For:**
• Bradycardia
• Hypotension
• Bronchospasm (avoid in asthma/COPD)

**Contraindications:**
• Decompensated heart failure
• Severe asthma/COPD
• Hypotension
• Bradycardia/heart block
• WPW with pre-excited AF

**Oral Transition:**
• Metoprolol tartrate 25-50mg PO BID
• Or metoprolol succinate 50-100mg PO daily`,citation:[1,6],recommendation:"Metoprolol 5mg IV q5min × 3 doses (max 15mg). Slower onset than diltiazem; randomized data show no difference in hypotension.",confidence:"recommended",summary:"Metoprolol 5mg IV q5min × 3 doses (max 15mg); slower onset but less hypotension; avoid in asthma"},{id:"svt-amiodarone",type:"result",module:4,title:"Amiodarone for Refractory SVT",body:`**Use when diltiazem/metoprolol fail or contraindicated.**

**Loading Dose:**
• 150mg IV over 10-15 minutes
• Mix in D5W (precipitates in NS at high concentrations)

**Maintenance Infusion:**
• 1 mg/min × 6 hours
• Then 0.5 mg/min × 18 hours
• Max 2.2g in 24 hours

**Advantages:**
• Works in structural heart disease
• Less negative inotropy than other agents
• Both rate and rhythm control

**Side Effects (Acute):**
• Hypotension (most common)
• Bradycardia
• QT prolongation
• Phlebitis (use central line if available)

**Requires Monitoring:**
• Continuous telemetry
• QTc monitoring
• Blood pressure

**Contraindications:**
• Baseline QTc >500ms
• Iodine allergy
• Severe sinus node dysfunction`,citation:[1,7],recommendation:"Amiodarone 150mg IV over 10-15 min, then 1 mg/min × 6h. Use for refractory SVT or structural heart disease.",confidence:"consider",summary:"Amiodarone 150mg IV load, 1 mg/min infusion; for refractory SVT; works with structural heart disease"},{id:"svt-unstable",type:"info",module:5,title:"Unstable SVT — Cardioversion",body:`**Indications for Immediate Cardioversion:**
• Hypotension (SBP <90)
• Altered mental status
• Chest pain/ischemic ECG changes
• Pulmonary edema
• Signs of shock

**Do NOT delay for vagal maneuvers or adenosine if truly unstable.**

**Synchronized Cardioversion Protocol:**

**1. Sedation (if time permits):**
• Propofol 0.5-1 mg/kg IV, OR
• Etomidate 0.2-0.3 mg/kg IV, OR
• Midazolam 0.05-0.1 mg/kg IV + fentanyl

**2. Energy Selection (Narrow Complex):**
• **Start: 50-100J**
• Escalate: 100 → 200 → 360J if unsuccessful

**3. Ensure SYNC mode is ON**

**4. Clear patient and deliver shock**

**Pediatric:** 0.5-2 J/kg`,citation:[1,8],next:"svt-cardiovert-result",summary:"Unstable = hypotension, AMS, chest pain, pulmonary edema; sedate → synchronized cardioversion 50-100J"},{id:"svt-cardiovert-result",type:"question",module:5,title:"Post-Cardioversion",body:`**Assess rhythm after cardioversion:**

**If converted to NSR:**
• Monitor for recurrence
• Consider rate control agent to prevent recurrence
• Evaluate for underlying cause (electrolytes, thyroid, drugs)

**If unsuccessful:**
• Verify SYNC mode was ON
• Increase energy and repeat
• Consider adenosine between shocks
• Rule out WPW if not responding

**What was the result?**`,citation:[8],options:[{label:"Converted to NSR",next:"svt-converted"},{label:"Not Converted — Increase Energy",next:"svt-unstable"},{label:"Suspect WPW",next:"svt-wpw-assess"}],summary:"Post-cardioversion: monitor for recurrence; if unsuccessful, increase energy and verify sync mode"},{id:"svt-wpw-assess",type:"question",module:6,title:"WPW Assessment",body:`**Wolff-Parkinson-White Syndrome:**
Accessory pathway bypasses AV node → risk of rapid conduction in AF/flutter.

**Baseline ECG Clues:**
• Short PR interval (<120ms)
• Delta wave (slurred QRS upstroke)
• Wide QRS (>120ms)

**WPW + SVT Presentation:**

**Orthodromic AVRT (90%):**
• Narrow complex (antegrade through AV node)
• AV nodal blockers may be used cautiously

**Antidromic AVRT (10%):**
• Wide complex (antegrade through accessory pathway)
• Avoid AV nodal blockers

**WPW + Atrial Fibrillation:**
• Irregular, wide complex, very fast (>200 bpm)
• **MOST DANGEROUS — AV nodal blockers can cause VF**

**What is the presentation?**`,citation:[9,10],options:[{label:"Narrow Complex (Orthodromic AVRT)",next:"svt-wpw-orthodromic"},{label:"Wide Complex / Pre-excited AF",next:"svt-wpw-af"}],summary:"WPW: short PR, delta wave; orthodromic = narrow (safe for AV blockers); pre-excited AF = AVOID AV blockers"},{id:"svt-wpw-orthodromic",type:"result",module:6,title:"WPW — Orthodromic AVRT",body:`**Orthodromic AVRT (narrow complex):**
Conduction goes antegrade through AV node, retrograde through accessory pathway.

**Management:**
• Vagal maneuvers (safe, try first)
• Adenosine (generally safe — blocks AV node)
• Diltiazem/metoprolol (acceptable)
• Cardioversion if unstable

**Why it's safer:**
• AV nodal blockers slow the normal pathway
• Accessory pathway is only conducting retrograde
• No risk of accelerating ventricular rate

**Caveat:**
• If rhythm converts and then goes into AF, accessory pathway becomes dangerous
• Have procainamide available
• Monitor closely after conversion

**Long-term:** Refer for EP study + ablation (curative)`,citation:[9,10],recommendation:"Orthodromic AVRT: vagal → adenosine → diltiazem acceptable. Monitor for AF after conversion.",confidence:"recommended",summary:"Orthodromic AVRT: narrow complex, AV blockers generally safe; refer for EP study + ablation"},{id:"svt-wpw-af",type:"result",module:6,title:"WPW + Pre-excited AF — DANGER",body:`**⚠️ THIS IS A CRITICAL DIAGNOSIS**

**ECG Features:**
• Irregular rhythm (AF)
• Very fast (often >200 bpm)
• Wide QRS (pre-excited)
• Variable QRS morphology

**\uD83D\uDEAB AVOID THESE DRUGS (can cause VF):**
• Adenosine
• Diltiazem/Verapamil
• Beta-blockers
• Digoxin

**Why dangerous:** AV nodal blockers remove the "brakes" — AF conducts rapidly down accessory pathway → VF

**✅ SAFE TREATMENTS:**

**1. Synchronized Cardioversion (preferred if unstable):**
• 100-200J synchronized

**2. Procainamide (if stable):**
• 20-50 mg/min IV (max 17 mg/kg)
• Slows accessory pathway conduction

**3. Ibutilide:**
• 1mg IV over 10 min if ≥60 kg; 0.01 mg/kg IV over 10 min if <60 kg
• Can repeat once

**Admission:** All WPW + AF requires cardiology consult and admission.`,citation:[9,10],recommendation:"WPW + AF: AVOID adenosine/diltiazem/beta-blockers. Cardiovert if unstable. Procainamide if stable.",confidence:"definitive",summary:"WPW + pre-excited AF: AVOID AV nodal blockers (causes VF); cardiovert or procainamide; admit for EP"},{id:"svt-converted",type:"question",module:7,title:"SVT Converted — Disposition",body:`**SVT has converted to normal sinus rhythm.**

**Evaluate for discharge criteria:**

**Discharge Appropriate If:**
• Known SVT history with similar episodes
• Hemodynamically stable throughout
• No chest pain or ischemic ECG changes
• No elevated troponin (or demand ischemia only)
• Reliable follow-up available
• No WPW identified

**Admit If:**
• First episode of SVT
• Failed conversion (required multiple agents)
• Hemodynamic compromise during episode
• Underlying structural heart disease
• Elevated troponin with concern for ACS
• WPW identified
• Unreliable follow-up

**What is the disposition plan?**`,citation:[1,11],options:[{label:"Discharge — Known SVT, Stable",next:"svt-discharge"},{label:"Admit — First Episode or Concerning Features",next:"svt-admit"}],summary:"Discharge if: known SVT history, stable, no ischemia, reliable follow-up; admit first episode or complications"},{id:"svt-discharge",type:"result",module:7,title:"SVT Discharge",body:`**Discharge Instructions:**

**Patient Education:**
• Teach modified Valsalva for home use
• Avoid triggers: caffeine, alcohol, decongestants, stimulants
• Return if: palpitations persist >30 min, chest pain, syncope, SOB

**Medications (optional, per cardiology preference):**
• Metoprolol 25-50mg PO BID, OR
• Diltiazem ER 120-180mg PO daily
• "Pill in pocket" approach for infrequent episodes

**Follow-up:**
• Cardiology/PCP within 1-2 weeks
• Consider Holter monitor or event recorder
• EP referral for recurrent SVT (ablation curative in >95%)

**Troponin Note:**
• Mild troponin elevation from demand ischemia is common
• Resolves after rate control
• Does NOT independently predict worse outcomes if no other ACS features`,citation:[1,11],recommendation:"Teach modified Valsalva. Avoid triggers. Follow-up cardiology 1-2 weeks. Consider EP referral for ablation.",confidence:"recommended",summary:"Discharge: teach Valsalva, avoid triggers, cardiology follow-up 1-2 weeks, consider EP referral for ablation"},{id:"svt-admit",type:"result",module:7,title:"SVT Admission",body:`**Admission Criteria Met:**

**Monitoring:**
• Continuous telemetry
• Serial ECGs
• Electrolyte monitoring (K, Mg)
• Consider echo if structural heart disease suspected

**Workup:**
• TSH (hyperthyroidism can cause SVT)
• Electrolytes (hypokalemia, hypomagnesemia)
• Drug screen if appropriate
• Echo if first presentation or suspected structural disease

**Cardiology Consult For:**
• EP study and ablation consideration
• Ongoing rate/rhythm control management
• WPW evaluation

**If WPW Identified:**
• Avoid AV nodal blockers for maintenance
• EP study mandatory — ablation curative
• Restrict competitive sports until ablated`,citation:[1,11],recommendation:"Admit for telemetry, workup (TSH, lytes, echo), cardiology consult, EP referral if WPW.",confidence:"recommended",summary:"Admit: telemetry, check TSH/lytes, echo if needed, cardiology consult, EP referral for ablation"}],d=[{num:1,text:"Page RL, et al. 2015 ACC/AHA/HRS Guideline for the Management of Adult Patients With Supraventricular Tachycardia. Circulation. 2016;133(14):e506-e574."},{num:2,text:"Brugada J, et al. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. Eur Heart J. 2020;41(5):655-720."},{num:3,text:"Appelboam A, et al. Postural modification to the standard Valsalva manoeuvre for emergency treatment of supraventricular tachycardias (REVERT): a randomised controlled trial. Lancet. 2015;386(10005):1747-1753."},{num:4,text:"Smith G. Management of supraventricular tachycardia using the Valsalva manoeuvre: a historical review and summary of published evidence. Eur J Emerg Med. 2012;19(6):346-52."},{num:5,text:"DiMarco JP, et al. Adenosine for paroxysmal supraventricular tachycardia: dose ranging and comparison with verapamil. Ann Intern Med. 1990;113(2):104-110."},{num:6,text:"Fromm C, et al. Diltiazem vs. metoprolol in the management of atrial fibrillation or flutter with rapid ventricular rate in the emergency department. J Emerg Med. 2015;49(2):175-182."},{num:7,text:"Goldschlager N, et al. A practical guide for clinicians who treat patients with amiodarone. Heart Rhythm. 2007;4(9):1250-1259."},{num:8,text:"Link MS, et al. Part 7: Adult Advanced Cardiovascular Life Support: 2015 American Heart Association Guidelines Update. Circulation. 2015;132(18 Suppl 2):S444-S464."},{num:9,text:"Al-Khatib SM, et al. Wolff-Parkinson-White Syndrome. N Engl J Med. 2023;388(25):2349-2362."},{num:10,text:"Pappone C, et al. Wolff-Parkinson-White syndrome: a review. Ann Intern Med. 2014;160(10):716-725."},{num:11,text:"Murman DH, et al. Evaluation and Management of Paroxysmal Supraventricular Tachycardia in the Emergency Department. Emerg Med Clin North Am. 2019;37(3):387-401."}];export{c as SVT_NODES,b as SVT_MODULE_LABELS,a as SVT_CRITICAL_ACTIONS,d as SVT_CITATIONS};
