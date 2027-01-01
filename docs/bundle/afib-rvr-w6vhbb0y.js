import"./shared-bhdkw3cb.js";var b=[{text:"Cardioversion if unstable (shock, ischemia, severe CHF, severe dyspnea with RVR)",nodeId:"afib-unstable-wpw"},{text:"Diltiazem 0.25 mg/kg IV (15-25mg) over 2 min first-line for rate control",nodeId:"afib-stable-drugs"},{text:"Check TSH + troponin in ALL patients - thyrotoxicosis and ACS are critical reversible causes",nodeId:"afib-start"},{text:"CHA2DS2-VASc ≥2 → anticoagulation regardless of rhythm strategy",nodeId:"afib-cha2ds2vasc"},{text:"New AFib <48h → may cardiovert if no thrombus on TEE, or rate control + anticoagulation + cardiology",nodeId:"afib-onset-assessment"},{text:"Do NOT cardiovert AFib >48h without TEE or 3 weeks anticoagulation (stroke risk)",nodeId:"afib-cha2ds2vasc"},{text:"HFrEF (EF ≤40%): CCBs contraindicated (Class 3 Harm) - metoprolol first-line, amiodarone or digoxin if hypotensive",nodeId:"afib-hfref-drugs"},{text:"Digoxin onset ~3 hours - inadequate for acute RVR, use as adjunct for CHF patients",nodeId:"afib-refractory-dig"},{text:"Rate controlled on IV drugs: give the first oral dose within 30 minutes; check EF before any diltiazem",nodeId:"afib-oral-ef"}],a=[{id:"afib-start",type:"info",module:1,title:"A-Fib RVR: Initial Assessment",body:`[A-Fib RVR Management Steps](#/info/afib-summary) — quick-reference for rate control, cardioversion, and anticoagulation.

Atrial fibrillation with rapid ventricular response (RVR) is characterized by an irregularly irregular rhythm with a ventricular rate typically 120–180 bpm. Confirm with 12-lead ECG.

COMMON PRECIPITANTS
• Electrolyte abnormalities (K⁺, Mg²⁺)
• Sepsis / infection
• Pulmonary embolism
• Thyrotoxicosis
• Alcohol use / withdrawal
• Pain / agitation
• Respiratory failure / hypoxia
• Underlying cardiac disease (valvular, ischemic, HF)

INITIAL WORKUP (all patients)
• 12-lead ECG
• Electrolytes (K⁺, Mg²⁺)
• TSH — thyrotoxicosis is a critical reversible precipitant
• Troponin — screen for ACS as precipitant
• Consider PE workup if clinical suspicion

Always treat underlying causes alongside rate control. A-Fib RVR is often a symptom of another process — rate control alone may be insufficient if the precipitant is not addressed.`,images:[{src:"images/afib-rvr/afib-ecg.jpg",alt:"Atrial fibrillation ECG — two lead rhythm strip",caption:"AFib: irregularly irregular rhythm, absent P waves, fibrillatory baseline (Wikimedia Commons, CC BY-SA 4.0)"}],citation:[1,3],next:"afib-stability",summary:"Irregularly irregular rhythm 120-180bpm — always treat underlying precipitants alongside rate control",skippable:!0},{id:"afib-stability",type:"question",module:1,title:"Hemodynamic Stability",body:"Is the patient hemodynamically stable?",options:[{label:"Hemodynamically stable",description:"Adequate BP, perfusion, no acute HF or ischemia. STOP if pre-excitation is suspected (irregular wide-complex rhythm, delta waves, rate >200): do NOT give diltiazem, verapamil, beta-blockers, digoxin, adenosine or amiodarone (risk of VF). If stable, use IV procainamide or IV ibutilide, or elective cardioversion",next:"afib-ef-screen"},{label:"Hemodynamically unstable",description:"Hypotension, acute HF, ongoing ischemia, altered mental status, or shock",next:"afib-unstable-wpw",urgency:"critical"}],summary:"Stable vs unstable determines rate control agents vs immediate cardioversion pathway"},{id:"afib-ef-screen",type:"question",module:1,title:"Ejection Fraction Assessment",body:`Does the patient have reduced ejection fraction (EF ≤40%)?

This is critical for rate control agent selection. Calcium channel blockers (diltiazem, verapamil) are **contraindicated** in HFrEF (Class 3: Harm).

Check:
• Prior echocardiogram
• Known history of HFrEF or systolic heart failure
• Bedside echo if available and EF unknown`,citation:[1],options:[{label:"EF ≤40% or HFrEF",description:"Known reduced EF, systolic HF, or dilated cardiomyopathy",next:"afib-hfref-drugs",urgency:"urgent"},{label:"EF >40% or preserved",description:"Normal EF, HFpEF, or no known cardiomyopathy",next:"afib-stable-drugs"},{label:"EF unknown",description:"No recent echo available - will proceed cautiously",next:"afib-ef-unknown"}],summary:"EF ≤40% = CCBs CONTRAINDICATED (Class 3: Harm) — must know EF before giving diltiazem/verapamil",safetyLevel:"critical"},{id:"afib-ef-unknown",type:"info",module:1,title:"Unknown EF — Proceed with Caution",body:`EF IS UNKNOWN — SAFE APPROACH

When EF is unknown, avoid calcium channel blockers (diltiazem, verapamil) until EF is confirmed >40%.

**Safe first-line options regardless of EF:**
• [Metoprolol](#/drug/metoprolol) 2.5–5 mg IV q5min (use lower doses if concerned for HF)
• [Esmolol](#/drug/esmolol) — ultra-short-acting, can rapidly titrate off if hemodynamics worsen
• IV [Magnesium Sulfate](#/drug/magnesium-sulfate) 2–4g — excellent safety profile

**If possible, obtain bedside echo:**
• Eyeball EF (normal >55%, mildly reduced 40-55%, reduced ≤40%)
• [EPSS measurement](#/info/epss-measurement) correlates with EF
• Look for dilated LV, global hypokinesis

Once EF is clarified, you can safely add CCBs if EF >40%.`,citation:[1,2],treatment:{firstLine:{drug:"Metoprolol",dose:"2.5-5 mg",route:"IV",frequency:"q5min",duration:"Up to 15 mg total",notes:"Use lower doses if concerned for HF"},alternative:{drug:"Esmolol",dose:"500 mcg/kg bolus, then 50-200 mcg/kg/min",route:"IV",frequency:"Continuous infusion",duration:"Until rate controlled",notes:"Ultra-short-acting, can rapidly titrate off if hemodynamics worsen"},monitoring:"Heart rate, blood pressure, signs of decompensation. Obtain bedside echo to clarify EF when possible."},next:"afib-rate-controlled",summary:"EF unknown — use metoprolol or esmolol safely; avoid CCBs until EF confirmed >40%; bedside echo to clarify",safetyLevel:"warning"},{id:"afib-hfref-drugs",type:"info",module:3,title:"First-Line Rate Control in HFrEF (EF ≤40%)",body:`RATE CONTROL IN HEART FAILURE WITH REDUCED EJECTION FRACTION

⚠️ **CONTRAINDICATED in HFrEF:**
• Diltiazem — Class 3: Harm
• Verapamil — Class 3: Harm
• Non-dihydropyridine CCBs worsen HF outcomes and increase mortality

\uD83E\uDEC1 **DECOMPENSATED HF (pulmonary edema, hypotension, or low-output signs) — use digoxin or amiodarone, not an IV beta-blocker:**
• IV beta-blockers are negative inotropes and can worsen pulmonary edema and hypotension; the guideline notes decompensated HF and hypotension may limit otherwise effective agents
• [Digoxin](#/drug/digoxin/a-fib rate control) 0.25–0.5 mg IV — Class 2a when beta-blockers are ineffective or contraindicated
• [Amiodarone](#/drug/amiodarone/a-fib rate control) 150 mg IV over 10 min, then 1 mg/min — Class 2b in decompensated HF or critical illness; weigh the risk of chemical cardioversion and stroke if not anticoagulated
• Shock or ongoing ischemia: synchronized cardioversion

**FIRST-LINE (compensated HFrEF) — Beta-Blockers:**
• [Metoprolol](#/drug/metoprolol) 2.5–5 mg IV q5min, up to 15 mg total
• Not in decompensated HF (see above)
• [Esmolol](#/drug/esmolol) if rapid titration needed or hemodynamic uncertainty
• Beta-blockers are guideline-directed therapy for HFrEF — safe when carefully dosed

**SECOND-LINE — Digoxin:**
• [Digoxin](#/drug/digoxin/a-fib rate control) 0.25–0.5 mg IV
• Particularly useful in HFrEF — positive inotropic effect may be beneficial
• Slow onset (~3 hours) — use as adjunct, not sole agent
• Use low doses to avoid toxicity

**ALTERNATIVE — Amiodarone:**
• [Amiodarone](#/drug/amiodarone/a-fib rate control) 150 mg IV bolus, then 1 mg/min
• Hemodynamically stable, safe in HFrEF
• May achieve chemical cardioversion
• Consider if beta-blocker contraindicated or insufficient

**ADJUNCTIVE:**
• IV [Magnesium Sulfate](#/drug/magnesium-sulfate) 2–4g — safe in all patients`,citation:[1,2,3],treatment:{firstLine:{drug:"Metoprolol",dose:"2.5-5 mg",route:"IV",frequency:"q5min",duration:"Up to 15 mg total",notes:"Compensated HFrEF only. In decompensated HF use digoxin or IV amiodarone instead. Guideline-directed therapy for HFrEF."},alternative:{drug:"Amiodarone",dose:"150 mg bolus, then 1 mg/min infusion",route:"IV",frequency:"Bolus over 10 min, then continuous",duration:"Until rate controlled or cardioversion achieved",notes:"Hemodynamically stable, safe in HFrEF. May achieve chemical cardioversion."},monitoring:"Heart rate, blood pressure, signs of HF decompensation. Avoid CCBs (Class 3: Harm)."},next:"afib-hfref-controlled",summary:"CCBs CONTRAINDICATED in HFrEF — metoprolol if compensated; decompensated heart failure: digoxin (2a) or IV amiodarone (2b), not a beta-blocker; IV Mg as adjunct",safetyLevel:"critical"},{id:"afib-hfref-controlled",type:"question",module:3,title:"HFrEF Rate Control Assessment",body:`Is the ventricular rate now controlled?

Target heart rate in HFrEF:
• <110 bpm is reasonable initial target
• Titrate to symptom control — some patients tolerate higher rates
• Avoid aggressive rate control that worsens cardiac output
• If hypotensive, prioritize digoxin + amiodarone over beta-blockers`,options:[{label:"Yes — Rate controlled",description:"Heart rate at target, symptoms improved",next:"afib-oral-hfref"},{label:"No — Rate still uncontrolled",description:"Heart rate remains above target despite first-line agent",next:"afib-hfref-refractory",urgency:"urgent"}],summary:"Target HR<110 in HFrEF — avoid aggressive rate control that worsens cardiac output"},{id:"afib-hfref-refractory",type:"question",module:4,title:"HFrEF — Refractory Rate Control",body:`Select second-line intervention for refractory rate control in HFrEF.

⚠️ Remember: Calcium channel blockers remain **contraindicated**.

Re-evaluate for underlying causes (volume overload, ischemia, infection). Ensure adequate trial of first-line agent.`,options:[{label:"Add Digoxin",description:"Positive inotropy may help in HFrEF. Use if beta-blocker causing hypotension.",next:"afib-refractory-dig"},{label:"Add IV Magnesium",description:"Safe adjunct. Blocks slow Ca channels at AV node.",next:"afib-refractory-mg"},{label:"Switch to Amiodarone",description:"Hemodynamically stable. May achieve cardioversion.",next:"afib-refractory-amio"},{label:"Consider Cardioversion",description:"When rate control strategy has failed in decompensated HF.",next:"afib-hfref-cardioversion"}],summary:"CCBs still contraindicated — escalate with digoxin, IV Mg, amiodarone, or cardioversion for decompensated HF"},{id:"afib-hfref-cardioversion",type:"info",module:4,title:"Cardioversion in HFrEF",body:`RHYTHM CONTROL IN HFrEF

Cardioversion may be particularly beneficial in HFrEF:
• Loss of atrial kick worsens cardiac output
• Tachycardia-induced cardiomyopathy may be reversible
• Rhythm control may improve HF symptoms

**Procedure:**
1. Sedation with [Midazolam](#/drug/midazolam) or ketamine/midazolam
2. Synchronized cardioversion at 200J biphasic
3. [Amiodarone](#/drug/amiodarone/a-fib rate control) infusion post-cardioversion to maintain sinus

**Anticoagulation consideration:**
• If AF duration >48 hours and not anticoagulated, consider TEE first
• Or anticoagulate for ≥3 weeks before elective cardioversion
• Emergent cardioversion if hemodynamically compromised regardless of duration`,citation:[1,2,3],treatment:{firstLine:{drug:"Midazolam",dose:"3-5 mg",route:"IV",frequency:"Bolus, additional 2 mg q2min PRN",duration:"Until adequate sedation for cardioversion",notes:"For procedural sedation. Flumazenil 0.5-1 mg IV available for reversal."},alternative:{drug:"Amiodarone",dose:"150 mg bolus, then 1 mg/min infusion",route:"IV",frequency:"Bolus over 10 min, then continuous",duration:"Continue until critical illness resolves",notes:"Post-cardioversion to maintain sinus rhythm."},monitoring:"Rhythm, blood pressure, respiratory status during sedation. Monitor for AF recurrence post-cardioversion."},next:"afib-refractory-reassess",summary:"Cardioversion beneficial in HFrEF — loss of atrial kick worsens CO; amiodarone post-cardioversion to maintain sinus"},{id:"afib-unstable-wpw",type:"question",module:2,title:"WPW / Pre-Excitation Screen",body:`Is there evidence of WPW / pre-excitation syndrome?

Look for: irregular wide-complex tachycardia, rate >200, variable QRS morphology, delta waves on prior ECG. WPW + A-Fib is a life-threatening emergency.`,options:[{label:"Yes — WPW / pre-excitation suspected",description:"Irregular wide-complex tachycardia, delta waves, rate >200",next:"afib-wpw-result",urgency:"critical"},{label:"No — No pre-excitation",description:"Standard A-Fib RVR without accessory pathway",next:"afib-cardioversion-protocol"}],summary:"WPW+AFib = life-threatening — AV nodal blockers ABSOLUTELY CONTRAINDICATED (may cause VF)",safetyLevel:"critical"},{id:"afib-wpw-result",type:"result",module:2,title:"WPW + A-Fib Management",body:`WPW with atrial fibrillation is a life-threatening emergency.

AV nodal blocking agents are ABSOLUTELY CONTRAINDICATED — including beta-blockers, calcium channel blockers, digoxin, and IV amiodarone. These agents may paradoxically accelerate ventricular response through the accessory pathway and precipitate ventricular fibrillation.`,recommendation:"Immediate [synchronized cardioversion](#/info/cardioversion-afib) (200J biphasic). If cardioversion is not immediately available, [Procainamide](#/drug/procainamide/wpw) may be used as a temporizing measure.",confidence:"definitive",citation:[2,3],treatment:{firstLine:{drug:"Synchronized Cardioversion",dose:"200J biphasic",route:"External defibrillator",frequency:"Once, escalate energy if unsuccessful",duration:"Immediate",notes:"First-line treatment for WPW + A-Fib. AV nodal blockers are contraindicated."},alternative:{drug:"Procainamide",dose:"20-50 mg/min",route:"IV",frequency:"Continuous infusion",duration:"Until arrhythmia resolves, max 17 mg/kg",notes:"Use only if cardioversion not immediately available. Hold if QRS widens >50% or hypotension."},monitoring:"Continuous cardiac monitoring. Watch for conversion to VF. Have defibrillator ready."}},{id:"afib-cardioversion-protocol",type:"info",module:2,title:"Synchronized Cardioversion Protocol",body:`SYNCHRONIZED CARDIOVERSION PROTOCOL

1. PREPARATION
• Confirm synchronization is enabled on defibrillator
• Apply pads: anterior/lateral placement preferred (EPIC trial)
• Hyperinflation may impair conduction — cardiovert at end-expiration if possible

2. SEDATION
• Midazolam 3–5 mg IV bolus, additional 2 mg q2min PRN to adequate sedation
• Alternative: MidaKet for patients resistant to midazolam
• Flumazenil available for reversal: 0.2 mg IV over 15 s, repeat 0.2 mg every 60 s as needed, max 1 mg total

3. CARDIOVERSION
• Start at 200J biphasic (use maximal energy available)
• Escalate energy if initial attempt unsuccessful

4. POST-CARDIOVERSION
• Consider [Amiodarone](#/drug/amiodarone/a-fib rate control) to maintain sinus rhythm (150mg IV bolus, then 1 mg/min infusion)
• Consider IV [Magnesium Sulfate](#/drug/magnesium-sulfate) 2–4g to enhance cardioversion success
• If cardioversion not immediately feasible, IV [Amiodarone](#/drug/amiodarone/a-fib rate control) may be used as temporizing measure`,citation:[1,2,5],treatment:{firstLine:{drug:"Midazolam",dose:"3-5 mg",route:"IV",frequency:"Bolus, additional 2 mg q2min PRN",duration:"Until adequate sedation",notes:"For procedural sedation. Flumazenil 0.5-1 mg IV available for reversal."},alternative:{drug:"Amiodarone",dose:"150 mg bolus, then 1 mg/min infusion",route:"IV",frequency:"Bolus over 10 min, then continuous",duration:"Continue post-cardioversion to maintain sinus",notes:"IV Magnesium 2-4g may enhance cardioversion success."},monitoring:"Respiratory status during sedation. Cardiac rhythm post-cardioversion. Watch for AF recurrence."},next:"afib-cardioversion-result",summary:"Synchronized 200J biphasic, sedate with midazolam, amiodarone post-conversion to maintain sinus rhythm"},{id:"afib-cardioversion-result",type:"result",module:2,title:"Post-Cardioversion Management",body:"Patient has undergone or is undergoing cardioversion for hemodynamically unstable A-Fib RVR.",recommendation:"Continue [Amiodarone](#/drug/amiodarone/a-fib rate control) infusion to prevent recurrence. Monitor for reversion to A-Fib. Treat underlying precipitants (sepsis, PE, electrolyte abnormalities). Consider anticoagulation assessment once stabilized.",confidence:"recommended",citation:[1],treatment:{firstLine:{drug:"Amiodarone",dose:"150 mg bolus, then 1 mg/min infusion",route:"IV",frequency:"Continuous infusion",duration:"1 mg/min for 6 h, then reduce to 0.5 mg/min; continue until critical illness resolves or oral amiodarone is started",notes:"Continue infusion to prevent AF recurrence. May re-bolus 150 mg PRN."},monitoring:"Continuous cardiac monitoring for AF recurrence. Treat underlying precipitants (sepsis, PE, electrolyte abnormalities)."}},{id:"afib-stable-drugs",type:"info",module:3,title:"First-Line Rate Control Agents",body:`FIRST-LINE AGENTS FOR RATE CONTROL

Beta-Blockers (Class 1 recommendation):
• [Metoprolol](#/drug/metoprolol) — 2.5–5 mg IV q5min, up to 15 mg total
• [Esmolol](#/drug/esmolol) — Ultra-short-acting, ideal when rapid titration needed
• COPD: cardioselective agents (metoprolol, esmolol) are usually tolerated, but selectivity is not absolute. Use the lowest effective dose, avoid in active bronchospasm or asthma, and have a bronchodilator available
• Preferred in CAD or compensated HFrEF
• Use cautiously in decompensated heart failure

Calcium Channel Blockers:
• [Diltiazem](#/drug/diltiazem) — 0.25 mg/kg IV bolus, onset within minutes
• [Verapamil](#/drug/verapamil) — Alternative CCB, less commonly used
• 90% rate control vs 74% with amiodarone or digoxin
• ⚠️ CONTRAINDICATED if EF ≤40% or decompensated HF (Class 3: Harm)
• Obtain echo or check history for EF if unknown

Adjunctive:
• IV [Magnesium Sulfate](#/drug/magnesium-sulfate) — Reasonable to add (Class 2a). Blocks slow Ca channels at AV node with minimal toxicity.

⚠️ Do NOT combine beta-blockers with calcium channel blockers — risk of synergistic hypotension.`,citation:[1,2,4],treatment:{firstLine:{drug:"Diltiazem",dose:"0.25 mg/kg",route:"IV",frequency:"Bolus over 2 min; if response inadequate after 15 min, second bolus 0.35 mg/kg over 2 min",duration:"Until rate controlled",notes:"Onset within minutes. 90% rate control. Contraindicated if EF ≤40% or decompensated HF."},alternative:{drug:"Metoprolol",dose:"2.5-5 mg",route:"IV",frequency:"q5min",duration:"Up to 15 mg total",notes:"Safe in COPD. Preferred in CAD or compensated HFrEF. Use cautiously in decompensated HF."},monitoring:"Heart rate, blood pressure. Do NOT combine beta-blockers with CCBs (synergistic hypotension). IV Magnesium 2-4g may be added as adjunct."},next:"afib-rate-controlled",summary:"Diltiazem 0.25mg/kg IV (90% rate control) or metoprolol 2.5-5mg IV — do NOT combine BB with CCB",safetyLevel:"warning"},{id:"afib-rate-controlled",type:"question",module:3,title:"Rate Control Assessment",body:`Is the ventricular rate now controlled?

Target heart rate:
• ICU / critically ill: <130 bpm may be reasonable
• Outpatient / stable: <100–110 bpm (RACE II trial)
• Titrate primarily to control symptoms rather than strict targets
• Some patients may benefit from mild compensatory tachycardia — do not aggressively normalize if rate is due to underlying process`,options:[{label:"Yes — Rate controlled",description:"Heart rate at target, symptoms improved",next:"afib-oral-ef"},{label:"No — Rate still uncontrolled",description:"Heart rate remains above target despite first-line agent",next:"afib-refractory",urgency:"urgent"}],summary:"Target HR<110 for stable outpatients (RACE II); ICU may tolerate <130; titrate to symptoms not strict targets"},{id:"afib-oral-ef",type:"question",module:3,title:"Oral Dose After IV Rate Control",body:"Diltiazem is contraindicated with an EF of 40% or lower or decompensated heart failure. [1]",citation:[1,11],options:[{label:"EF above 40%",description:"Confirmed by echo or records, and no decompensated heart failure",next:"afib-oral-preserved"},{label:"EF 40% or lower, or not known",description:"Also use this for decompensated heart failure",next:"afib-oral-hfref",urgency:"urgent"}],summary:"Confirm the EF before any oral diltiazem",safetyLevel:"critical"},{id:"afib-oral-preserved",type:"question",module:3,title:"Oral Dose After IV Rate Control: EF Above 40%",body:`**Give the first oral dose within 30 minutes of rate control, using the class of the IV drug that worked.** [11]

This is the first oral maintenance dose, not a load. [1]

| IV drug that worked | First oral dose | Then |
|---|---|---|
| Diltiazem bolus | Diltiazem immediate-release 30-60 mg PO | 30-60 mg four times daily, or extended-release 120-240 mg daily |
| Metoprolol | Metoprolol tartrate 25-50 mg PO | 25-50 mg twice daily |

Bolus and metoprolol doses: [11]

**Before the dose**
• Pre-excitation (WPW): no AV node blocker, oral or IV. [1]
• Resting heart rate controlled and blood pressure adequate. [11]
• No oral diltiazem if systolic BP is below 90, or with sick sinus syndrome or 2nd or 3rd degree AV block without a pacemaker. [13]
• No oral metoprolol if systolic BP is below 100, or with severe bradycardia, 2nd or 3rd degree heart block or decompensated heart failure. [14]

**Already on a rate-control drug**
• Stay with the same class. [11]
• The guidelines do not say how much to add to the home dose.
• Do not combine a beta-blocker with diltiazem or verapamil. [13]

**Diltiazem infusion**
Total oral diltiazem per day, as tablets or extended-release capsules: [12]

| Infusion rate | Oral diltiazem per day |
|---|---|
| 3 mg/h | 120 mg |
| 5 mg/h | 180 mg |
| 7 mg/h | 240 mg |
| 11 mg/h | 360 mg |

• The label gives no equivalent for other rates, including any rate above 11 mg/h. [12]
• Stopping the infusion (practice advice from a pharmacy article, not a guideline): give the first oral dose about 1 hour before you plan to stop. After that hour, lower the rate slowly in 2.5 mg/h steps until off. [18]

**Esmolol infusion**
For the oral drug, use the metoprolol row above. [11]

1. 30 minutes after the first oral dose, cut the esmolol rate by half. [16]
2. After the second oral dose, watch the response. [16]
3. If control holds for the first hour, stop esmolol. [16]

**Digoxin**
• Check creatinine and potassium before any digoxin dose. The label sets the daily dose by creatinine clearance and weight, and low potassium raises toxicity. [17]
• Oral maintenance 0.0625-0.25 mg once daily. [1]
• Use a smaller dose with kidney impairment and choose carefully in older patients. [17]
• No source gives the timing of the first oral dose after an IV load.

**Amiodarone**
• Amiodarone: no source supports oral amiodarone for rate control in the ED. Continue the IV infusion and decide with cardiology. [1]`,citation:[1,11,12,13,14,16,17,18],options:[{label:"Next: AF onset",description:"New-onset or known AF, then anticoagulation",next:"afib-onset-assessment"},{label:"Known AF or over 48 hours",description:"Go straight to CHA₂DS₂-VASc",next:"afib-cha2ds2vasc"}]},{id:"afib-oral-hfref",type:"question",module:3,title:"Oral Dose After IV Rate Control: EF 40% or Lower or Not Known",body:`**Known EF of 40% or lower: no diltiazem or verapamil, including a home dose.** [1]

**EF not known: hold home diltiazem or verapamil until the echo.**

Give the first oral dose within 30 minutes of rate control. [11]
This is the first oral maintenance dose, not a load. [1]

If the EF is not yet known, use this card until an echo shows it is above 40%.

| Patient | Oral drug | Dose |
|---|---|---|
| EF not known, or compensated heart failure, controlled on IV metoprolol or esmolol | Metoprolol tartrate | 25-50 mg PO within 30 min, then 25-50 mg twice daily [11] |
| Decompensated | Digoxin, no beta-blocker | 0.0625-0.25 mg once daily |

Digoxin dose: [1]

**Beta-blocker (compensated only)**
• Succinate 12.5-25 mg once daily is the heart failure starting dose, for the admitting team once other heart failure drugs are stable. It is not an ED rate-control dose. [15]
• Already on a beta-blocker: stay with it. [11] The guidelines do not say how much to add to the home dose.
• No oral metoprolol if systolic BP is below 100, or with severe bradycardia, 2nd or 3rd degree heart block or decompensated heart failure. [14]

**Digoxin**
• Check creatinine and potassium before any digoxin dose. The label sets the daily dose by creatinine clearance and weight, and low potassium raises toxicity. [17]
• Use a smaller dose with kidney impairment and choose carefully in older patients. [17]
• No source gives the timing of the first oral dose after an IV load.

**Esmolol infusion (compensated only)**
1. 30 minutes after the first oral beta-blocker dose, cut the esmolol rate by half. [16]
2. After the second oral dose, watch the response. [16]
3. If control holds for the first hour, stop esmolol. [16]

**Amiodarone**
• Amiodarone: no source supports oral amiodarone for rate control in the ED. Continue the IV infusion and decide with cardiology. [1]`,citation:[1,11,14,15,16,17],options:[{label:"Next: AF onset",description:"New-onset or known AF, then anticoagulation",next:"afib-onset-assessment"},{label:"Known AF or over 48 hours",description:"Go straight to CHA₂DS₂-VASc",next:"afib-cha2ds2vasc"}],safetyLevel:"critical"},{id:"afib-refractory",type:"question",module:4,title:"Refractory Rate Control",body:`Select second-line intervention for refractory rate control.

First-line agent was insufficient. Re-evaluate for underlying causes (sepsis, hypovolemia, pain, PE). Ensure adequate trial of first-line agent before escalating.

⚠️ Avoid combining beta-blockers with calcium channel blockers.`,options:[{label:"Add IV Magnesium",description:"Blocks slow Ca channels at AV node. Excellent safety profile.",next:"afib-refractory-mg"},{label:"Add Digoxin",description:"Adjunctive when hypotension limits beta-blocker/CCB titration.",next:"afib-refractory-dig"},{label:"Switch to Amiodarone",description:"More hemodynamically stable. May achieve cardioversion.",next:"afib-refractory-amio"},{label:"Consider Rhythm Control",description:"When rate control strategy has failed.",next:"afib-rhythm-control"}],summary:"Re-evaluate underlying causes; add IV Mg, digoxin, amiodarone, or consider cardioversion — avoid BB+CCB combo"},{id:"afib-refractory-mg",type:"info",module:4,title:"Add IV Magnesium",body:`IV [Magnesium Sulfate](#/drug/magnesium-sulfate)

• 2–4 grams IV bolus, may follow with continuous infusion
• Blocks slow calcium channels in SA and AV nodes
• Minimal toxicity — one meta-analysis detected no adverse events
• Even if cardioversion doesn’t occur, magnesium reduces heart rate and augments efficacy of other antiarrhythmics
• GFR <30 mL/min or oliguria: risk of magnesium intoxication. Avoid continuous infusion. If a bolus is judged necessary, use caution: monitor serum magnesium, check knee reflexes and urine output (at least 100 mL over the prior 4 h) before each dose, and have IV calcium ready. Label maximum in severe renal insufficiency: 20 g/48 h
• Target serum level ~3–4 mg/dL for optimal antiarrhythmic effect`,citation:[1,6],treatment:{firstLine:{drug:"Magnesium Sulfate",dose:"2-4 grams",route:"IV",frequency:"Bolus, may follow with continuous infusion",duration:"Target serum level 3-4 mg/dL",notes:"Blocks slow Ca channels at SA/AV nodes. Minimal toxicity. Augments efficacy of other antiarrhythmics."},monitoring:"Serum magnesium level (target 3-4 mg/dL). GFR <30 mL/min or oliguria: no continuous infusion; a bolus only with these precautions: check level, knee reflexes and urine output first, and have IV calcium ready."},next:"afib-refractory-reassess",summary:"IV Mg 2-4g — blocks slow Ca channels with minimal toxicity; augments other antiarrhythmics; no infusion if GFR <30"},{id:"afib-refractory-dig",type:"info",module:4,title:"Add Digoxin",body:`[Digoxin](#/drug/digoxin/a-fib rate control)

• Useful when hypotension limits further titration of beta-blockers or CCBs
• Slow onset: ~3 hours to achieve rate control (vs 5 min for diltiazem)
• Limited efficacy during exertion — slows primarily resting heart rate
• ⚠️ Post hoc analyses associate digoxin with increased mortality in A-Fib
• Use at low doses, typically in combination with other AV nodal agents
• May be particularly useful in patients with concurrent heart failure`,citation:[1,2,3],treatment:{firstLine:{drug:"Digoxin",dose:"0.25-0.5 mg",route:"IV",frequency:"Once",duration:"Onset ~3 hours",notes:"Useful when hypotension limits BB/CCB titration. Use low doses. Slows primarily resting HR."},monitoring:"Heart rate, digoxin level (if continued). Caution: post hoc analyses associate with increased mortality in A-Fib. Use in combination with other AV nodal agents."},next:"afib-refractory-reassess",summary:"Digoxin 0.25-0.5mg IV — slow onset ~3h, use as adjunct; useful when hypotension limits BB/CCB titration"},{id:"afib-refractory-amio",type:"info",module:4,title:"Switch to Amiodarone",body:`[Amiodarone](#/drug/amiodarone/a-fib rate control)

• Load with 150 mg IV bolus over 10 min, then 1 mg/min infusion
• May need to re-bolus 150 mg x2–3 (total 150–450 mg in boluses)
• More hemodynamically stable than beta-blockers or CCBs
• May cause chemical cardioversion, with a risk of stroke if not anticoagulated. If AF has lasted ≥48 h or duration is unknown, weigh this risk before using it for rate control; do not use it for elective conversion without 3 weeks of uninterrupted therapeutic anticoagulation or imaging to exclude intracardiac thrombus
• 74% rate control achieved in clinical trials
• ⚠️ Do not conclude amiodarone has failed without adequate re-bolusing
• If cardioversion occurs, continue infusion until critical illness resolves`,citation:[1,2,5],treatment:{firstLine:{drug:"Amiodarone",dose:"150 mg bolus, then 1 mg/min infusion",route:"IV",frequency:"Bolus over 10 min, then continuous",duration:"Continue until rate controlled or critical illness resolves",notes:"May need to re-bolus 150 mg x2-3 (total 150-450 mg in boluses). Do not conclude failure without adequate re-bolusing."},monitoring:"74% rate control in trials. More hemodynamically stable than BBs or CCBs. May achieve chemical cardioversion."},next:"afib-refractory-reassess",summary:"Amiodarone 150mg IV bolus then 1mg/min — hemodynamically stable, may achieve cardioversion; re-bolus if needed"},{id:"afib-rhythm-control",type:"info",module:4,title:"Consider Rhythm Control",body:`RHYTHM CONTROL STRATEGY

Consider when rate control strategy has failed or in new-onset AF where conversion is desirable.

Stepwise approach:
1. IV [Magnesium Sulfate](#/drug/magnesium-sulfate) infusion (front-line, excellent safety)
2. [Amiodarone](#/drug/amiodarone/a-fib rate control) if magnesium alone insufficient
3. DC cardioversion (especially in intubated patients)

Factors favoring rhythm control:
• New-onset AF (NOAF) — likely to revert
• Pulmonary hypertension, mitral stenosis, diastolic dysfunction
• Heart failure with reduced EF
• Failure of rate control

Factors favoring rate control:
• Chronic/longstanding AF
• Onset >48 hours without anticoagulation
• Ongoing severe physiological stress`,citation:[1,3,7],treatment:{firstLine:{drug:"Magnesium Sulfate",dose:"2-4 grams",route:"IV",frequency:"Bolus, then continuous infusion",duration:"Target serum 3-4 mg/dL",notes:"Front-line for rhythm control. Excellent safety profile."},alternative:{drug:"Amiodarone",dose:"150 mg bolus, then 1 mg/min infusion",route:"IV",frequency:"Continuous",duration:"Until cardioversion or rate control",notes:"Add if magnesium alone insufficient. DC cardioversion if both fail (especially in intubated patients)."},monitoring:"Rhythm for conversion. Factors favoring rhythm control: NOAF, pulmonary HTN, mitral stenosis, HFrEF, rate control failure."},next:"afib-refractory-reassess",summary:"Rhythm control stepwise: IV Mg → amiodarone → DC cardioversion; favored for NOAF, pulm HTN, HFrEF"},{id:"afib-refractory-reassess",type:"question",module:4,title:"Post-Intervention Reassessment",body:"Is the rate now controlled after second-line intervention?",options:[{label:"Yes — Rate controlled",description:"Heart rate at target, symptoms improved",next:"afib-oral-ef"},{label:"No — Still refractory",description:"Consider combining agents or rhythm control if not yet attempted",next:"afib-refractory",urgency:"urgent"},{label:"No, and EF 40% or lower",description:"Low-EF options, including cardioversion. No diltiazem or verapamil.",next:"afib-hfref-refractory",urgency:"urgent"}],summary:"Reassess after second-line agent — if still refractory, combine agents or try rhythm control"},{id:"afib-onset-assessment",type:"question",module:5,title:"AF Onset Assessment",body:`Is this new-onset AF or known/chronic AF?

Distinguishing onset is important for anticoagulation decisions and rhythm control candidacy.

New-onset AF (NOAF): First episode, occurring during current hospitalization or acute illness. Often reverts spontaneously as underlying cause resolves.

Known/Chronic AF: Pre-existing AF documented prior to current presentation, or AF duration >48 hours.`,options:[{label:"New-onset AF (NOAF)",description:"First episode during current illness/hospitalization",next:"afib-noaf-anticoag"},{label:"Known/Chronic AF or onset >48 hours",description:"Pre-existing AF or duration exceeds 48 hours",next:"afib-cha2ds2vasc"}],summary:"New-onset AF often reverts with illness resolution; chronic AF needs CHA2DS2-VASc anticoagulation assessment"},{id:"afib-noaf-anticoag",type:"info",module:5,title:"NOAF — Anticoagulation Considerations",body:`NEW-ONSET AF IN CRITICAL ILLNESS

Anticoagulation is generally NOT recommended for NOAF:
• Retrospective studies show anticoagulation increases bleeding risk without reducing stroke incidence
• Most patients with NOAF will revert to sinus rhythm as critical illness resolves
• Survey of UK intensivists: 64% do not routinely anticoagulate NOAF

Exceptions — consider anticoagulation if:
• AF persists >48 hours
• High stroke risk with low bleeding risk
• AF continues beyond resolution of acute illness

If AF persists for weeks, reassess with [CHA₂DS₂-VASc scoring](#/calculator/cha2ds2vasc) as chronic AF management becomes appropriate.`,citation:[3,8,9],next:"afib-disposition",summary:"NOAF: anticoagulation generally NOT recommended — increases bleeding without reducing stroke; most revert to sinus"},{id:"afib-cha2ds2vasc",type:"info",module:5,title:"CHA₂DS₂-VASc Assessment",body:`ANTICOAGULATION FOR KNOWN/CHRONIC AF

Assess stroke risk using [CHA₂DS₂-VASc score](#/calculator/cha2ds2vasc):

Anticoagulation Recommendations:
• Score ≥2 (men) or ≥3 (women) → Anticoagulate (strong recommendation)
• Score 1 (men) or 2 (women) → Consider anticoagulation
• Score 0 (men) or 1 (women) → May omit anticoagulation

Preferred agents: [Apixaban](#/drug/apixaban/atrial fibrillation), [Rivaroxaban](#/drug/rivaroxaban/atrial fibrillation) (DOACs preferred over warfarin)

⚠️ If AF duration >48 hours and patient is NOT anticoagulated:
• Consider TEE to exclude left atrial appendage thrombus before cardioversion
• Or initiate anticoagulation for ≥3 weeks before elective cardioversion`,calculatorLinks:[{id:"cha2ds2vasc",label:"Calculate CHA₂DS₂-VASc"}],citation:[1,3,10],treatment:{firstLine:{drug:"Apixaban",dose:"5 mg (2.5 mg if ≥2 of: age ≥80, weight ≤60 kg, Cr ≥1.5)",route:"PO",frequency:"BID",duration:"Long-term",notes:"Preferred DOAC for AF anticoagulation. Consider CHA₂DS₂-VASc score for indication."},alternative:{drug:"Rivaroxaban",dose:"20 mg (15 mg if CrCl 15-50)",route:"PO",frequency:"Daily with evening meal",duration:"Long-term",notes:"Alternative DOAC. Take with food for optimal absorption."},monitoring:"Renal function, bleeding signs. If AF >48h and not anticoagulated, consider TEE before cardioversion or anticoagulate ≥3 weeks before elective cardioversion."},next:"afib-disposition",summary:"Score ≥2 (men) or ≥3 (women) = anticoagulate; AF>48h without anticoagulation needs TEE or 3 weeks AC before cardioversion",safetyLevel:"warning"},{id:"afib-disposition",type:"result",module:6,title:"A-Fib RVR — Disposition & Follow-Up",body:`DISPOSITION CONSIDERATIONS

• Continue rate control agent that achieved control
• Target resting HR <100–110 bpm for outpatient management
• Assess heart rate response during exertion (ambulatory monitoring or brisk walk)
• Ensure electrolytes are corrected (K⁺, Mg²⁺)
• Address underlying precipitants
• Cardiology follow-up for: new-onset AF, rhythm control consideration, AV node ablation candidacy
• For patients with refractory symptoms despite optimal medical therapy, AV node ablation with permanent pacemaker may be considered
• Rate controlled with IV drugs and no oral dose yet: [Oral Dose After IV Rate Control](#/node/afib-oral-ef)`,recommendation:"Disposition based on clinical stability and rate control achieved. Ensure anticoagulation addressed per [CHA₂DS₂-VASc](#/calculator/cha2ds2vasc). Arrange cardiology follow-up. Review [Discharge Instructions](#/info/afib-discharge) with patient before discharge.",confidence:"recommended",citation:[1,2,3]}],c=a.length,d=["Initial Assessment","Unstable Pathway","Rate Control","Refractory","Anticoagulation","Disposition"],e=[{num:1,text:"Joglar JA, Chung MK, et al. 2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation. J Am Coll Cardiol. 2024;83(1):109-279."},{num:2,text:"Wigginton JG, Agarwal S, et al. Part 9: Adult Advanced Life Support: 2025 AHA Guidelines for CPR and ECC. Circulation. 2025;152(16_suppl_2):S538-S577."},{num:3,text:"Ko D, Chung MK, et al. Atrial Fibrillation: A Review. JAMA. 2025;333(4):329-342."},{num:4,text:"Prystowsky EN, Padanilam BJ, Fogel RI. Treatment of Atrial Fibrillation. JAMA. 2015;314(3):278-88."},{num:5,text:"Panchal AR, Bartos JA, et al. Part 3: Adult Basic and Advanced Life Support: 2020 AHA Guidelines for CPR and ECC. Circulation. 2020;142(16_suppl_2):S366-S468."},{num:6,text:"Michaud GF, Stevenson WG. Atrial Fibrillation. N Engl J Med. 2021;384(4):353-361."},{num:7,text:"Bosch NA, Cimini J, Walkey AJ. Atrial Fibrillation in the ICU. Chest. 2018;154(6):1424-1434."},{num:8,text:"Chyou JY, Barkoudah E, et al. Atrial Fibrillation Occurring During Acute Hospitalization: AHA Scientific Statement. Circulation. 2023;147(15):e676-e698."},{num:9,text:"Long B, Brady WJ, Gottlieb M. Emergency Medicine Updates: Atrial Fibrillation with Rapid Ventricular Response. Am J Emerg Med. 2023;74:57-64."},{num:10,text:"Wolfes J, Ellermann C, et al. Comparison of Latest ESC, ACC/AHA/ACCP/HRS, and CCS Guidelines on AF Management. JACC Clin Electrophysiol. 2025;11(4):836-849."},{num:11,text:"Stiell IG, de Wit K, Scheuermeyer FX, et al. 2021 CAEP Acute Atrial Fibrillation/Flutter Best Practices Checklist. CJEM. https://pmc.ncbi.nlm.nih.gov/articles/PMC8423652/"},{num:12,text:"Diltiazem hydrochloride injection label (Hikma). DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=734beeef-3968-4137-af2c-276e8a9317df"},{num:13,text:"Diltiazem immediate-release tablet label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=14869f9e-6a66-4f75-b0fc-4d808b1ee85e"},{num:14,text:"Metoprolol tartrate tablet label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3ced6d8c-8a88-47dc-9f11-dddbd4c31609"},{num:15,text:"Metoprolol succinate extended-release label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=26d22b60-4414-40e3-9157-5e67340a0106"},{num:16,text:"Esmolol premixed injection label (WG Critical Care). DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=59ba978b-a393-421c-9a67-77e690249d88"},{num:17,text:"Digoxin tablet label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dba3b3f7-3ff2-4996-8653-b0e54a398bf9"},{num:18,text:"Pharmacy Times. Diltiazem IV to Oral Dose Conversion Formula Remains a Medical Mystery. https://www.pharmacytimes.com/view/diltiazem-iv-to-oral-dose-conversion-formula-remains-a-medical-mystery"}];export{c as AFIB_RVR_NODE_COUNT,a as AFIB_RVR_NODES,d as AFIB_RVR_MODULE_LABELS,b as AFIB_RVR_CRITICAL_ACTIONS,e as AFIB_RVR_CITATIONS};
