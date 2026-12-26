import"./shared-qab3xfew.js";var a=[{id:"nstemi-start",type:"info",module:1,title:"NSTEMI Confirmed",body:`Establish diagnosis: [troponin rise](#/info/nstemi-troponin-sensitivity) AND at least one of ischemic symptoms, new ST depression/T-wave inversion, or wall motion abnormality.

**Immediate actions:**
• [Aspirin](#/drug/aspirin/acs) 162–325 mg chewed
• [Nitroglycerin](#/drug/nitroglycerin/acs) 0.4 mg SL q5min × 3 — do NOT give after PDE5 inhibitor use (sildenafil/vardenafil within 24 h, tadalafil within 48 h), with hypotension/shock, or with suspected RV infarction; caution in severe aortic stenosis
• Morphine ONLY for refractory pain (may increase mortality)
• Supplemental O₂ only if SpO₂ <90%
• 12-lead ECG within 10 minutes
• Serial troponins q3–6h`,images:[{src:"images/nstemi/wellens-ecg.jpg",alt:"Wellens' syndrome ECG showing deep symmetric T-wave inversions in V2-V3 during chest pain",caption:"Wellens' syndrome — deep anterior T-wave inversions indicating critical proximal LAD stenosis; a high-risk NSTEMI equivalent. (CC BY-SA 3.0)"}],citation:[1,2],next:"nstemi-initial-anticoag",summary:"Aspirin 162-325mg chewed, NTG 0.4mg SL (rule out RV infarct first), ECG in 10min, serial troponins — morphine only if refractory",safetyLevel:"critical"},{id:"nstemi-initial-anticoag",type:"question",module:1,title:"Anticoagulation Selection",body:`Choose ONE anticoagulation strategy:
• [Enoxaparin](#/drug/enoxaparin/nstemi) 1 mg/kg SC q12h — preferred for most patients
• [UFH](#/drug/ufh/nstemi) 60 units/kg bolus (max 4,000 units), then 12 units/kg/hr (max 1,000 units/hr) — preferred if CrCl <30 or PCI within 24h
• [Fondaparinux](#/drug/fondaparinux/nstemi) 2.5 mg SC daily — preferred for conservative strategy (lowest bleeding risk per OASIS-5)

Do NOT switch between anticoagulants (increases bleeding risk).`,citation:[1,3],treatment:{firstLine:{drug:"Enoxaparin",dose:"1 mg/kg",route:"SC",frequency:"Every 12 hours",duration:"Until PCI or discharge",notes:"Reduce to 1 mg/kg daily if CrCl 15-30. Avoid if CrCl <15."},alternative:{drug:"UFH",dose:"60 units/kg bolus (max 4,000 units), then 12 units/kg/hr (max 1,000 units/hr)",route:"IV",frequency:"Continuous infusion",duration:"Until PCI or 48 hours",notes:"Preferred if CrCl <30 or PCI anticipated within 24h. Target aPTT 50-70 sec."},monitoring:"aPTT q6h for UFH (target 50-70 sec). Anti-Xa for enoxaparin in renal impairment or obesity. Monitor for signs of bleeding."},options:[{label:"Early invasive likely (PCI within 24h)",description:"UFH preferred for PCI flexibility",next:"nstemi-risk-stratify"},{label:"Conservative / delayed invasive",description:"Fondaparinux or enoxaparin preferred",next:"nstemi-risk-stratify"}],summary:"Choose ONE anticoagulant — enoxaparin preferred, UFH if CrCl<30 or PCI within 24h, fondaparinux lowest bleed risk; do NOT switch agents",safetyLevel:"critical"},{id:"nstemi-risk-stratify",type:"question",module:1,title:"Immediate Risk Assessment",body:`Assess for features requiring emergent catheterization (<2 hours):
• Hemodynamic instability (cardiogenic shock)
• Refractory/recurrent chest pain despite medical therapy
• Sustained ventricular arrhythmias (VT/VF)
• Acute mitral regurgitation or VSD
• Signs of heart failure (new pulmonary edema)`,citation:[1,2],calculatorLinks:[{id:"timi",label:"TIMI Risk Score"}],options:[{label:"Yes — Emergent features",next:"nstemi-emergent",urgency:"critical"},{label:"No — Hemodynamically stable",next:"nstemi-timi-stratify"}],summary:"Screen for emergent cath (<2h): cardiogenic shock, refractory pain, sustained VT/VF, acute MR/VSD, new pulmonary edema",safetyLevel:"critical"},{id:"nstemi-emergent",type:"result",module:2,title:"Emergent Catheterization (<2 hours)",body:`**Immediate PCI indicated.**
• Activate cath lab
• [UFH](#/drug/ufh) preferred anticoagulation (can titrate in cath lab)
• If on fondaparinux: give additional UFH 85 units/kg IV immediately before PCI (60 units/kg only if a GP IIb/IIIa inhibitor is used) (catheter thrombosis risk)
• P2Y12 inhibitor: do NOT routinely load before angiography. Once coronary anatomy is defined and PCI is planned, give [Ticagrelor](#/drug/ticagrelor) 180 mg OR [Prasugrel](#/drug/prasugrel) 60 mg (prasugrel only after anatomy is known; contraindicated with prior stroke/TIA)
• Beta-blocker: HOLD if cardiogenic shock, acute heart failure/pulmonary edema, low-output state or risk for cardiogenic shock. Tachycardia here is often compensatory. Reassess after 24 hours and start oral [Metoprolol](#/drug/metoprolol/acs) once the contraindication has resolved
• Bedside [Echo (POCUS)](#/info/nstemi-pocus) for wall motion, EF, mechanical complications`,recommendation:"Emergent PCI. Activate cath lab immediately. UFH preferred. Load P2Y12 inhibitor.",confidence:"definitive",citation:[1,2],treatment:{firstLine:{drug:"Ticagrelor",dose:"180 mg",route:"PO",frequency:"Once (loading dose)",duration:"Single dose, then 90 mg BID maintenance",notes:"Give as early as possible. Aspirin dose must be ≤100 mg/day with ticagrelor."},alternative:{drug:"Prasugrel",dose:"60 mg",route:"PO",frequency:"Once (loading dose)",duration:"Single dose, then 10 mg daily maintenance",notes:"CONTRAINDICATED if prior stroke/TIA. Age ≥75: generally not recommended (may be considered if diabetes or prior MI). Weight <60 kg: consider 5 mg daily maintenance."},monitoring:"Monitor for bleeding. Assess hemodynamic status continuously. ECG monitoring for arrhythmias."}},{id:"nstemi-timi-stratify",type:"question",module:2,title:"TIMI Risk Score Stratification",body:"Use the [TIMI Risk Score](#/calculator/timi) to guide invasive strategy timing.",citation:[1,4],calculatorLinks:[{id:"timi",label:"TIMI Risk Score"}],options:[{label:"TIMI 0–2 (Lower score; confirmed NSTEMI still warrants an invasive strategy during this admission)",description:"14-day event rate 4.7–8.3%",next:"nstemi-conservative"},{label:"TIMI 3 (Intermediate)",description:"14-day event rate 13.2%",next:"nstemi-delayed-invasive"},{label:"TIMI 4–7 (High risk)",description:"14-day event rate 19.9–40.9%",next:"nstemi-early-invasive",urgency:"urgent"}],summary:"TIMI score guides timing: 0-2 conservative, 3 delayed invasive (25-72h), 4-7 early invasive (<24h)"},{id:"nstemi-conservative",type:"question",module:2,title:"Conservative (Ischemia-Guided) Strategy",body:`Low TIMI risk. Conservative management appropriate.
See [Conservative Management Details](#/info/nstemi-conservative)

Medical therapy:
• Continue anticoagulation (fondaparinux preferred — lowest bleeding)
• [Metoprolol](#/drug/metoprolol/acs) — target HR <70
• [Nitroglycerin](#/drug/nitroglycerin) PRN chest pain
• [Atorvastatin](#/drug/atorvastatin) 80 mg PO (start immediately)
• [Clopidogrel](#/drug/clopidogrel/acs) 300 mg loading if no P2Y12 yet (ticagrelor also acceptable)

Stress test before discharge.`,citation:[1,5],treatment:{firstLine:{drug:"Atorvastatin",dose:"80 mg",route:"PO",frequency:"Once daily",duration:"Indefinite (lifelong)",notes:"Start immediately regardless of baseline LDL. High-intensity statin required for all ACS patients."},alternative:{drug:"Rosuvastatin",dose:"20-40 mg",route:"PO",frequency:"Once daily",duration:"Indefinite (lifelong)",notes:"Alternative high-intensity statin if atorvastatin not tolerated."},monitoring:"Lipid panel at 4-12 weeks. Target LDL <70 mg/dL. Monitor for myalgias, transaminase elevation."},options:[{label:"Positive stress test / recurrent ischemia",description:"Upgrade to invasive strategy",next:"nstemi-delayed-invasive",urgency:"urgent"},{label:"Negative stress test, no recurrence",next:"nstemi-discharge"}],summary:"Low TIMI: fondaparinux preferred (lowest bleed), metoprolol, atorvastatin 80mg, clopidogrel 300mg load, stress test before discharge"},{id:"nstemi-early-invasive",type:"info",module:3,title:"Early Invasive Strategy (<24 hours)",body:`TIMI ≥4 (high risk). Cardiac catheterization within 24 hours.

**Pre-PCI preparation:**
• P2Y12 loading: [Ticagrelor](#/drug/ticagrelor) 180 mg preferred (PLATO: NNT 54 for CV death/MI/stroke)
• Alternative: [Clopidogrel](#/drug/clopidogrel/acs) 600 mg if ticagrelor not available or on OAC
• Continue anticoagulation (do NOT switch agents)
• NPO (anticipate catheterization)
• [Metoprolol](#/drug/metoprolol/acs) — target HR <70 if tolerated
• [Atorvastatin](#/drug/atorvastatin) 80 mg PO`,citation:[1,2,6],treatment:{firstLine:{drug:"Ticagrelor",dose:"180 mg",route:"PO",frequency:"Once (loading dose)",duration:"Single dose, then 90 mg BID for 12 months",notes:"PLATO trial: NNT 54 for CV death/MI/stroke vs clopidogrel. Aspirin must be ≤100 mg/day."},alternative:{drug:"Clopidogrel",dose:"600 mg",route:"PO",frequency:"Once (loading dose)",duration:"Single dose, then 75 mg daily for 12 months",notes:"Use if ticagrelor not available or patient on oral anticoagulant (triple therapy)."},monitoring:"Monitor for bleeding, dyspnea (ticagrelor side effect). ECG for bradyarrhythmias with ticagrelor."},next:"nstemi-post-pci",summary:"TIMI ≥4: cath within 24h, ticagrelor 180mg preferred (PLATO NNT 54), continue anticoag without switching, atorvastatin 80mg"},{id:"nstemi-delayed-invasive",type:"info",module:3,title:"Delayed Invasive Strategy (25–72 hours)",body:`TIMI 3 (intermediate risk) or failed conservative strategy.

Cardiac catheterization within 25–72 hours.
• Allows stabilization with medical therapy
• Same pre-PCI preparation as early invasive
• P2Y12 loading: [Ticagrelor](#/drug/ticagrelor) 180 mg OR [Clopidogrel](#/drug/clopidogrel/acs) 300–600 mg
• If deferring P2Y12 until anatomy known: acceptable strategy per guidelines
• Continue beta-blocker, statin, anticoagulation`,citation:[1,2],treatment:{firstLine:{drug:"Metoprolol succinate",dose:"25-50 mg",route:"PO",frequency:"Once daily",duration:"Indefinite if EF <40% or hypertension; may discontinue after 1 year if EF preserved",notes:"Target HR <70 bpm. Titrate to max tolerated dose. Avoid if bradycardia, hypotension, or acute HF."},alternative:{drug:"Carvedilol",dose:"3.125-25 mg",route:"PO",frequency:"Twice daily",duration:"Indefinite if EF <40%",notes:"Preferred if EF reduced. Alpha-blocking properties provide BP benefit."},monitoring:"HR goal <70 bpm. Monitor for bradycardia, hypotension, fatigue, bronchospasm."},next:"nstemi-post-pci",summary:"TIMI 3 or failed conservative: cath 25-72h, P2Y12 loading, may defer P2Y12 until anatomy known, continue beta-blocker/statin/anticoag"},{id:"nstemi-post-pci",type:"question",module:3,title:"Post-PCI P2Y12 Selection",body:`Select P2Y12 inhibitor for 12-month DAPT.
See [P2Y12 Selection Guide](#/info/nstemi-antiplatelet-cx)

**Preferred:** [Ticagrelor](#/drug/ticagrelor) 90 mg BID
• PLATO trial: reduced CV death/MI/stroke vs clopidogrel (NNT 54)
• Aspirin ≤100 mg/day required

**High ischemic risk (diabetes, stent thrombosis):** [Prasugrel](#/drug/prasugrel) 10 mg daily
• TRITON-TIMI 38: more potent, but more bleeding
• CONTRAINDICATED if prior stroke/TIA
• Avoid if age ≥75 or weight <60 kg

**High bleeding risk or on OAC:** [Clopidogrel](#/drug/clopidogrel/acs) 75 mg daily
• Preferred for triple therapy (OAC + DAPT)
• Least bleeding risk of the three`,citation:[1,6,7],treatment:{firstLine:{drug:"Ticagrelor",dose:"90 mg",route:"PO",frequency:"Twice daily (BID)",duration:"12 months",notes:"Preferred P2Y12 for most patients (PLATO: NNT 54). Aspirin must be ≤100 mg/day. May cause dyspnea."},alternative:{drug:"Clopidogrel",dose:"75 mg",route:"PO",frequency:"Once daily",duration:"12 months",notes:"Use for high bleeding risk or patients on OAC. Preferred for triple therapy."},monitoring:"Monitor for bleeding (GI, bruising, epistaxis). Assess medication adherence. Do NOT discontinue without cardiology guidance."},options:[{label:"Ticagrelor selected (standard)",next:"nstemi-dapt-duration"},{label:"Prasugrel selected (high ischemic risk)",next:"nstemi-dapt-duration"},{label:"Clopidogrel selected (high bleeding risk / OAC)",next:"nstemi-dapt-duration"},{label:"CABG indicated (anatomy)",next:"nstemi-cabg"}],summary:"P2Y12 for 12mo DAPT: ticagrelor preferred (aspirin ≤100mg), prasugrel if high ischemic risk (CI if prior stroke), clopidogrel if on OAC",safetyLevel:"warning"},{id:"nstemi-cabg",type:"result",module:3,title:"CABG Indicated",body:`Coronary anatomy indicates CABG (e.g., left main, multivessel disease with diabetes).

**P2Y12 hold times before surgery:**
• [Ticagrelor](#/drug/ticagrelor): hold ≥3 days (minimum), ideally 5 days
• [Clopidogrel](#/drug/clopidogrel/acs): hold ≥5 days
• [Prasugrel](#/drug/prasugrel): hold ≥7 days

Continue aspirin. Restart P2Y12 inhibitor 24–48h post-CABG.
Refer cardiac surgery.`,recommendation:"CABG referral. Hold P2Y12 per timing guidelines. Continue aspirin. Restart P2Y12 24–48h post-operatively.",confidence:"definitive",citation:[1,2]},{id:"nstemi-dapt-duration",type:"question",module:4,title:"DAPT Duration & Special Populations",body:`Standard DAPT: 12 months post-PCI (Class 1, 2025 ACC/AHA ACS)
• Aspirin 81 mg + P2Y12 inhibitor daily

**High bleeding risk — NEW Class 1 (2025 ACC/AHA):**
• DAPT × 1 month, then **ticagrelor monotherapy** (ULTIMATE-DAPT, T-PASS)
• BARC 2–5 bleeding halved without increase in MACCE

**Other de-escalation options after 1–3 months if high bleeding risk:**
• Switch from ticagrelor/prasugrel to clopidogrel (HOST-REDUCE)
• Aspirin monotherapy after 1–3 months of DAPT (TWILIGHT — weaker than ticagrelor monotherapy)

**Extended DAPT beyond 12 months:**
• Consider if high ischemic risk (prior MI, diabetes, multivessel disease)
• Ticagrelor 60 mg BID (PEGASUS-TIMI 54)

Is this a MINOCA presentation?`,citation:[1,9,10],treatment:{firstLine:{drug:"Aspirin + P2Y12 inhibitor (DAPT)",dose:"Aspirin 81 mg + Ticagrelor 90 mg BID (or Clopidogrel 75 mg daily)",route:"PO",frequency:"Daily",duration:"12 months standard; may extend to 36 months if high ischemic/low bleeding risk",notes:"Extended DAPT (ticagrelor 60 mg BID) per PEGASUS-TIMI 54 if prior MI, diabetes, or multivessel disease."},alternative:{drug:"Ticagrelor monotherapy (high bleeding risk)",dose:"90 mg BID (then 60 mg BID after 12 months if extended)",route:"PO",frequency:"Twice daily",duration:"Continue after 1 month of DAPT in high-bleed-risk ACS (2025 ACC/AHA Class 1)",notes:"NEW 2025 Class 1: 1 month DAPT → ticagrelor monotherapy halves BARC 2-5 bleeding without increase in MACCE (ULTIMATE-DAPT, T-PASS). Preferred over aspirin monotherapy in this scenario."},monitoring:"Bleeding assessment at each visit. Medication adherence counseling. Do NOT stop P2Y12 without cardiology consultation."},options:[{label:"Standard ACS (obstructive CAD)",next:"nstemi-discharge"},{label:"MINOCA suspected (no obstructive CAD)",description:"Non-obstructive coronaries on angiography",next:"nstemi-minoca"}],summary:"Standard 12mo DAPT; NEW 2025 Class 1: 1mo DAPT → ticagrelor monotherapy if high bleed risk (ULTIMATE-DAPT/T-PASS); extend beyond 12mo if high ischemic risk (PEGASUS)"},{id:"nstemi-minoca",type:"result",module:4,title:"MINOCA — Non-Obstructive Coronaries",body:`Myocardial infarction with non-obstructive coronary arteries (≤50% stenosis on angiography). Present in 5–10% of MI patients.

See [MINOCA Workup & Management](#/info/nstemi-minoca)

**Etiologies:**
• Coronary spasm (most common)
• Plaque disruption/erosion
• Spontaneous coronary artery dissection (SCAD)
• Takotsubo cardiomyopathy
• Myocarditis

**KEY:** Standard ACS regimens may be HARMFUL depending on etiology.
• Coronary spasm: beta-blockers may worsen; use CCBs and nitrates
• SCAD: anticoagulation may extend dissection; conservative preferred
• Takotsubo: avoid catecholamines; supportive care
• Myocarditis: avoid NSAIDs; treat underlying cause

Cardiac MRI recommended for all MINOCA patients.`,recommendation:"Individualized therapy based on etiology. Cardiac MRI mandatory. Standard ACS regimen may be harmful — determine etiology first.",confidence:"recommended",citation:[1,11]},{id:"nstemi-discharge",type:"info",module:5,title:"Discharge Medications",body:`**The 5 pillars of post-ACS pharmacotherapy:**

1. **DAPT:** Aspirin 81 mg + P2Y12 inhibitor × 12 months
2. **Statin:** [Atorvastatin](#/drug/atorvastatin) 80 mg (or rosuvastatin 20–40 mg) — target LDL <70
3. **Beta-blocker:** [Metoprolol](#/drug/metoprolol/acs) succinate — continue if EF <40% or hypertension; may discontinue after 1 year if EF preserved
4. **ACE inhibitor/ARB:** Start within 24h if EF ≤40%, hypertension, or diabetes. Consider for all post-ACS patients.
5. **Aldosterone antagonist:** Add if EF ≤40% + HF symptoms or diabetes (EPHESUS trial)

Also: PPI if DAPT (GI prophylaxis — use pantoprazole, NOT omeprazole with clopidogrel)`,citation:[1,2],treatment:{firstLine:{drug:"Lisinopril (or equivalent ACE inhibitor)",dose:"2.5-5 mg, titrate to 10-40 mg",route:"PO",frequency:"Once daily",duration:"Indefinite",notes:"Start within 24h if EF ≤40%, hypertension, or diabetes. Consider for all ACS patients. ARNI (sacubitril/valsartan) if EF ≤40% and stable."},alternative:{drug:"Losartan (or equivalent ARB)",dose:"25-50 mg, titrate to 100 mg",route:"PO",frequency:"Once daily",duration:"Indefinite",notes:"Use if ACE inhibitor intolerant (cough). Note: VALIANT studied valsartan (not losartan) and showed valsartan non-inferior to captopril post-MI; losartan-specific post-MI data (OPTIMAAL) showed a non-significant trend favoring captopril, not established equivalence."},monitoring:"Cr and K+ 1-2 weeks after initiation/titration. Monitor for hypotension, hyperkalemia, cough (ACEi)."},next:"nstemi-risk-factors",summary:"Five pillars post-ACS: DAPT, high-intensity statin, beta-blocker, ACEi/ARB, aldosterone antagonist if EF≤40%; PPI with DAPT (not omeprazole)"},{id:"nstemi-risk-factors",type:"question",module:5,title:"Risk Factor Modification",body:`**Targets:**
• BP <130/80 mmHg
• LDL <70 mg/dL (consider <55 if very high risk)
• HbA1c <7% (individualized)
• BMI <25 (or waist <102 cm M, <88 cm F)
• Smoking cessation — NNT 12 for mortality reduction

**Cardiac rehabilitation:**
• Class I recommendation (36 sessions over 12 weeks)
• 25% relative reduction in cardiovascular mortality
• Improves functional capacity, quality of life, depression

Did the patient have atrial fibrillation detected?`,citation:[1,2],options:[{label:"No AF — standard secondary prevention",next:"nstemi-followup"},{label:"AF detected — needs anticoagulation",next:"nstemi-triple-therapy"},{label:"Echo shows EF ≤40%",next:"nstemi-hf-management"}],summary:"Target BP<130/80, LDL<70, HbA1c<7%, smoking cessation (NNT 12); cardiac rehab 36 sessions = 25% CV mortality reduction"},{id:"nstemi-triple-therapy",type:"result",module:5,title:"Triple Therapy — AF + ACS + Stent",body:`Patient requires both anticoagulation (AF) and DAPT (stent).

**Triple therapy (OAC + aspirin + P2Y12) for SHORTEST possible duration:**
• 1 week (if high bleeding risk) to 1 month maximum
• Then dual therapy: OAC + [Clopidogrel](#/drug/clopidogrel/acs) 75 mg daily (preferred P2Y12 for triple/dual)
• At 12 months: OAC alone (discontinue P2Y12)

**Preferred DOAC:** [Rivaroxaban](#/drug/rivaroxaban/atrial fibrillation) 15 mg daily (PIONEER AF-PCI) or [Apixaban](#/drug/apixaban/atrial fibrillation) 5 mg BID (AUGUSTUS)
• Avoid warfarin if possible (more bleeding than DOAC-based regimens)
• Avoid prasugrel in triple therapy (excess bleeding)
• Avoid ticagrelor in triple therapy (limited data)`,recommendation:"Minimize triple therapy duration (≤1 month). DOAC + clopidogrel preferred for dual therapy phase. Discontinue antiplatelet at 12 months.",confidence:"definitive",citation:[1,10],treatment:{firstLine:{drug:"Apixaban + Clopidogrel (dual therapy)",dose:"Apixaban 5 mg BID + Clopidogrel 75 mg daily",route:"PO",frequency:"Daily (clopidogrel), BID (apixaban)",duration:"Dual therapy 1-12 months, then OAC alone",notes:"AUGUSTUS trial preferred regimen. Reduce apixaban to 2.5 mg BID only if at least 2 of: age ≥80, weight ≤60 kg, serum creatinine ≥1.5 mg/dL."},alternative:{drug:"Rivaroxaban + Clopidogrel (dual therapy)",dose:"Rivaroxaban 15 mg daily + Clopidogrel 75 mg daily",route:"PO",frequency:"Once daily each",duration:"Dual therapy 1-12 months, then OAC alone",notes:"PIONEER AF-PCI regimen (15 mg daily + P2Y12 inhibitor). The trial used 10 mg daily for CrCl 30-50 and excluded CrCl <30. 10 mg is not an FDA-labeled AF dose (label: 15 mg daily if CrCl ≤50)."},monitoring:"Bleeding assessment (HAS-BLED score). Renal function for DOAC dosing. Avoid triple therapy >1 month if possible."}},{id:"nstemi-hf-management",type:"result",module:5,title:"Post-MI Heart Failure Management",body:`EF ≤40% post-MI = high-risk. Initiate guideline-directed medical therapy (GDMT):

**Core GDMT (start before discharge):**
• ACE inhibitor or ARB (or ARNI if stable) — SAVE, VALIANT trials
• Beta-blocker ([Metoprolol](#/drug/metoprolol/acs) succinate or carvedilol) — CAPRICORN trial
• Aldosterone antagonist (eplerenone 25–50 mg or spironolactone) if EF ≤40% + HF symptoms or diabetes — EPHESUS trial
• SGLT2 inhibitor (empagliflozin or dapagliflozin) — EMPEROR-Reduced, DAPA-HF

**Reassess EF at 3 months.** If persistent EF ≤35%: evaluate for ICD (40 days post-MI minimum).

Continue DAPT + statin as planned.`,recommendation:"Initiate 4-pillar GDMT before discharge. Reassess EF at 3 months. Evaluate for ICD if EF ≤35% after 40 days.",confidence:"definitive",citation:[1,2],treatment:{firstLine:{drug:"Eplerenone (aldosterone antagonist)",dose:"25 mg, titrate to 50 mg",route:"PO",frequency:"Once daily",duration:"Indefinite",notes:"EPHESUS trial: 15% mortality reduction post-MI with EF ≤40% + HF symptoms or diabetes. Start 3-14 days post-MI."},alternative:{drug:"Spironolactone",dose:"12.5-25 mg, titrate to 50 mg",route:"PO",frequency:"Once daily",duration:"Indefinite",notes:"More gynecomastia than eplerenone. Use if eplerenone unavailable."},monitoring:"K+ and Cr at 3 days, 1 week, then monthly for 3 months. Do not start if K+ >5.5 or CrCl ≤30 (label contraindications). On treatment: reduce the dose if K+ 5.5-5.9; hold if K+ ≥6.0 and restart at 25 mg every other day once K+ <5.5."}},{id:"nstemi-followup",type:"result",module:5,title:"Follow-Up Plan",body:`**Post-discharge follow-up:**
• Cardiology: 1–2 weeks
• PCP: 2–4 weeks
• Cardiac rehab: referral before discharge (36 sessions)
• Stress test at 4–6 weeks if not revascularized
• Echo at 3 months if EF <50% at presentation
• Lab work: lipid panel at 4–12 weeks (LDL target <70)

**DAPT adherence counseling:**
• Do NOT stop P2Y12 without cardiology guidance
• Stent thrombosis risk highest in first 30 days
• If surgery needed: consult cardiology for P2Y12 bridging plan
• Carry medication list; inform all providers of stent placement

**Red flags — return to ED:**
• Chest pain lasting >15 minutes not relieved by nitroglycerin
• Shortness of breath at rest or worsening
• Syncope or near-syncope
• Sustained palpitations`,recommendation:"Cardiology follow-up in 1–2 weeks. Cardiac rehab referral. Emphasize DAPT adherence. LDL target <70 mg/dL.",confidence:"recommended",citation:[1,2]}],b=a.length,c=["Diagnosis & Initial Mgmt","Risk Stratification","Invasive Strategy","Special Considerations","Discharge & Prevention"],d=[{text:"Aspirin 162-325 mg chewed immediately (mortality benefit)",nodeId:"nstemi-start"},{text:"Choose ONE anticoagulant and do NOT switch (switching increases bleeding)",nodeId:"nstemi-initial-anticoag"},{text:"Enoxaparin 1 mg/kg SC q12h preferred (reduce to daily if CrCl 15-30)",nodeId:"nstemi-initial-anticoag"},{text:"UFH if CrCl <30 or PCI within 24h (60 units/kg bolus, max 4000 units; then 12 units/kg/hr, max 1000 units/hr)",nodeId:"nstemi-initial-anticoag"},{text:"Emergent cath <2h if shock, refractory chest pain, VT/VF, acute MR/VSD, or heart failure",nodeId:"nstemi-risk-stratify"},{text:"TIMI 4-7 (high risk) = early invasive strategy within 24h; TIMI 3 (intermediate) = delayed invasive strategy in 25-72h",nodeId:"nstemi-timi-stratify"},{text:"Ticagrelor 180 mg OR prasugrel 60 mg loading (NOT clopidogrel unless contraindications)",nodeId:"nstemi-early-invasive"},{text:"Avoid prasugrel if prior stroke/TIA, age >75, or weight <60 kg",nodeId:"nstemi-post-pci"},{text:"Morphine only for refractory pain (may increase mortality)",nodeId:"nstemi-start"},{text:"Stat echo for suspected mechanical complication (acute MR, VSD, free wall rupture)",nodeId:"nstemi-emergent"}],e=[{num:1,text:"Amsterdam EA, et al. 2014 AHA/ACC Guideline for the Management of Patients with Non-ST-Elevation Acute Coronary Syndromes. J Am Coll Cardiol. 2014;64(24):e189-e228."},{num:2,text:"Collet JP, et al. 2020 ESC Guidelines for the Management of Acute Coronary Syndromes in Patients Presenting without Persistent ST-Segment Elevation. Eur Heart J. 2021;42(14):1289-1367."},{num:3,text:"Yusuf S, et al. Comparison of Fondaparinux and Enoxaparin in Acute Coronary Syndromes (OASIS-5). N Engl J Med. 2006;354(14):1464-1476."},{num:4,text:"Antman EM, et al. The TIMI Risk Score for Unstable Angina/Non-ST Elevation MI. JAMA. 2000;284(7):835-842."},{num:5,text:"Boden WE, et al. Outcomes in Patients with Acute Non-Q-Wave MI Randomly Assigned to an Invasive vs Conservative Strategy (VANQUISH). N Engl J Med. 1998;338(25):1785-1792."},{num:6,text:"Wallentin L, et al. Ticagrelor versus Clopidogrel in Patients with Acute Coronary Syndromes (PLATO). N Engl J Med. 2009;361(11):1045-1057."},{num:7,text:"Wiviott SD, et al. Prasugrel versus Clopidogrel in Patients with Acute Coronary Syndromes (TRITON-TIMI 38). N Engl J Med. 2007;357(20):2001-2015."},{num:8,text:"Stone GW, et al. Bivalirudin during Primary PCI in Acute MI (HORIZONS-AMI). N Engl J Med. 2008;358(21):2218-2230."},{num:9,text:"Bonaca MP, et al. Long-Term Use of Ticagrelor in Patients with Prior MI (PEGASUS-TIMI 54). N Engl J Med. 2015;372(19):1791-1800."},{num:10,text:"Lopes RD, et al. Antithrombotic Therapy after Acute Coronary Syndrome or PCI in Atrial Fibrillation (AUGUSTUS). N Engl J Med. 2019;380(16):1509-1524."},{num:11,text:"Tamis-Holland JE, et al. Contemporary Diagnosis and Management of Patients with Myocardial Infarction in the Absence of Obstructive Coronary Artery Disease: AHA Scientific Statement. Circulation. 2019;139(18):e891-e908."}],f=["Aspirin should be chewed (not swallowed whole) for faster buccal absorption — achieves platelet inhibition within 15 minutes vs 60 minutes for swallowed enteric-coated.","Consider deferring P2Y12 loading until coronary anatomy is known — avoids CABG bleeding complications if surgery indicated. Acceptable strategy per guidelines.","Fondaparinux 2.5 mg SC daily has 50% lower major bleeding than enoxaparin (OASIS-5) with similar efficacy — preferred for conservative management. Must supplement with UFH if proceeding to PCI.","Prasugrel is absolutely contraindicated in patients with prior stroke or TIA — TRITON-TIMI 38 showed net clinical harm in this subgroup.","MINOCA (5-10% of MI patients): standard ACS regimens may be harmful — beta-blockers worsen coronary spasm, anticoagulation extends SCAD dissection. Cardiac MRI is essential for etiology.","High-intensity statin (atorvastatin 80mg) should be started within 24 hours regardless of baseline LDL. In-hospital initiation improves long-term adherence (PROVE IT-TIMI 22).","Cardiac rehabilitation reduces cardiovascular mortality by 25% — NNT 36 at 5 years. Class I recommendation but vastly underutilized (<20% referral rates).","Triple therapy (OAC + DAPT) for AF + ACS patients should be minimized to ≤1 month, then transition to dual therapy (OAC + single antiplatelet). Clopidogrel preferred over ticagrelor/prasugrel in this setting."];export{b as NSTEMI_NODE_COUNT,a as NSTEMI_NODES,c as NSTEMI_MODULE_LABELS,d as NSTEMI_CRITICAL_ACTIONS,f as NSTEMI_CLINICAL_NOTES,e as NSTEMI_CITATIONS};
