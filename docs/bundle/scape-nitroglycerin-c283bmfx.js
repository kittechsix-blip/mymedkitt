import"./shared-qbsgwmgy.js";var e=[{id:"scape-start",type:"info",module:1,title:"SCAPE High-Dose Nitroglycerin",body:`[SCAPE Steps](#/info/scape-steps)

SCAPE is sympathetic crashing acute pulmonary edema: abrupt respiratory distress, severe hypertension, pulmonary edema, and high catecholamine tone.

ED first-line therapy is noninvasive ventilation plus rapidly titrated high-dose [Nitroglycerin](#/drug/nitroglycerin/SCAPE high-dose). Nitroprusside is not the usual ED first-line pathway; see the Nitroprusside? tool for cautions.`,citation:[1,2,3],next:"scape-recognize",summary:"SCAPE requires immediate NIV plus high-dose nitroglycerin to rapidly reduce afterload/preload.",safetyLevel:"critical"},{id:"scape-recognize",type:"question",module:1,title:"SCAPE Pattern?",body:"Does the patient fit SCAPE physiology?",options:[{label:"Severe HTN + flash pulmonary edema",description:"Diaphoretic, crashing, rales, high work of breathing, SBP often >180",next:"scape-contra",urgency:"critical"},{label:"Hypotensive pulmonary edema",description:"Cardiogenic shock pathway, not high-dose nitrate SCAPE",next:"scape-shock",urgency:"critical"},{label:"COPD/asthma/pneumonia more likely",description:"Treat alternative cause; avoid reflex high-dose nitrate",next:"scape-alt"}],citation:[1,2],summary:"High-dose nitrates are for hypertensive flash pulmonary edema, not hypotensive shock."},{id:"scape-shock",type:"result",module:1,title:"Not SCAPE: Shock Pathway",body:`If pulmonary edema is accompanied by hypotension, cold shock, RV infarct, or cardiogenic shock, do not use high-dose nitrate strategy.

Actions:
- Oxygenation/ventilation support
- Bedside echo and ECG
- Vasopressors/inotropes as indicated
- Treat MI, dysrhythmia, mechanical valve/papillary muscle rupture, PE, tamponade, or sepsis as appropriate
- Early ICU/cardiology involvement`,recommendation:"Use cardiogenic shock pathway rather than high-dose nitrate SCAPE protocol.",confidence:"recommended",citation:[3,4],summary:"Hypotensive pulmonary edema is not a high-dose nitrate indication.",safetyLevel:"critical"},{id:"scape-alt",type:"result",module:1,title:"Alternative Diagnosis",body:`If SCAPE physiology is not present, target the likely cause:
- COPD/asthma: bronchodilators, steroids, ventilation strategy
- Pneumonia/ARDS: antibiotics, sepsis/ARDS care
- PE: PE risk stratification
- ACS without severe HTN: ACS pathway

Nitrates may still be appropriate for ACS/HTN/pulmonary edema, but not high-dose SCAPE dosing unless the hypertensive crashing phenotype is present.`,recommendation:"Treat the primary respiratory/cardiac diagnosis rather than applying high-dose SCAPE dosing.",confidence:"recommended",citation:[1,3],summary:"Use high-dose SCAPE dosing only for the appropriate hypertensive phenotype."},{id:"scape-contra",type:"question",module:2,title:"Contraindication Check",body:"Any high-risk nitrate contraindication?",options:[{label:"Recent PDE-5 inhibitor / severe AS / RV infarct / hypotension",description:"Avoid or use extreme caution",next:"scape-stop",urgency:"critical"},{label:"No major contraindication",description:"Proceed with NIV + high-dose nitroglycerin",next:"scape-niv",urgency:"critical"}],citation:[2,3],summary:"Contraindications must be checked before high-dose nitrate escalation."},{id:"scape-stop",type:"result",module:2,title:"Nitrate Safety Stop",body:`Avoid high-dose nitroglycerin when:
- SBP is low or rapidly falling
- RV infarct/preload-dependent state is likely
- Recent PDE-5 inhibitor exposure: sildenafil/vardenafil within 24 hr, tadalafil within 48 hr
- Severe aortic stenosis or obstructive HCM with instability
- Marked anemia/raised ICP concern where nitrate is unsafe

Use NIV/oxygenation, bedside echo/ECG, and shock/ACS-specific management.`,recommendation:"Hold high-dose nitrate protocol and manage with alternative pathway.",confidence:"recommended",citation:[2,3],summary:"Contraindications should stop high-dose nitrate use.",safetyLevel:"critical"},{id:"scape-niv",type:"info",module:2,title:"NIV First Minutes",body:`Immediate actions:
- Sit upright
- Apply noninvasive ventilation immediately, typically CPAP/BiPAP with high EPAP/PEEP
- Start high-dose [Nitroglycerin](#/drug/nitroglycerin/SCAPE high-dose) concurrently; do not wait for diuretics
- Obtain ECG, CXR/POCUS, troponin/BNP/BMP as stabilization allows

NIV and nitroglycerin should improve work of breathing and BP within minutes when SCAPE is the correct physiology.`,citation:[1,2,3],next:"scape-dose",summary:"NIV plus nitrate should start immediately and concurrently.",safetyLevel:"critical"},{id:"scape-dose",type:"info",module:3,title:"High-Dose Nitroglycerin",body:`Common ED approach for severe hypertensive SCAPE:
- While preparing infusion: SL nitroglycerin 0.4 mg q5 min if able
- **Loading-dose strategy (current EMCrit/IBCC):** a front-loaded IV bolus of ~600-2000 mcg over ~2 min (titrated to initial SBP), OR a brief high-rate infusion of 400-800 mcg/min for ~2.5 min, to rapidly break the crisis. Higher end for SBP >200.
- IV push strategy by protocol: nitroglycerin 400-800 mcg IV every 2-5 min for severe distress and SBP usually >180
- Infusion strategy: start 100-200 mcg/min and rapidly titrate every 3-5 min; severe SCAPE may require 300-800 mcg/min initially
- Reduce once work of breathing improves and SBP approaches safer range, often 140-160

Hypotension after a bolus is usually transient (short nitro half-life) and responds to observation or a small crystalloid bolus. Use close BP monitoring. Arterial line is helpful but should not delay initial treatment in crashing SCAPE.`,citation:[1,2,5,6],next:"scape-monitor",summary:"SCAPE often needs rapid high-dose nitroglycerin titration rather than slow standard CHF dosing.",safetyLevel:"critical"},{id:"scape-monitor",type:"info",module:3,title:"Monitoring / Response",body:`Expected response:
- Reduced dyspnea and diaphoresis
- Falling BP without hypotension
- Improved oxygenation and ventilator synchrony
- Decreased rales/work of breathing

If not improving:
- Reconfirm diagnosis
- Check mask seal/NIV settings
- Escalate nitrate if BP remains very high and no contraindication
- Evaluate ACS, valve catastrophe, dysrhythmia, renal failure, PE, aortic syndrome, sepsis
- Prepare intubation only if NIV/medical therapy fails or mental status/airway protection deteriorates`,citation:[1,2,3],next:"scape-diuretics",summary:"Response should be rapid; failure should trigger reassessment and escalation."},{id:"scape-diuretics",type:"info",module:4,title:"Diuretics / After Stabilization",body:`Furosemide is not the first-minute treatment for SCAPE physiology.

Use diuretics after initial stabilization when volume overload is likely:
- Chronic CHF with congestion
- Renal failure/volume overload
- Clear volume excess after BP/WOB improve

Avoid delaying NIV and nitrates while waiting for diuretic effect. In SCAPE, the immediate problem is often afterload/sympathetic redistribution rather than total body fluid excess alone.`,citation:[1,2,3],next:"scape-nitroprusside",summary:"Diuretics may be needed, but NIV/high-dose nitrate are the immediate SCAPE priorities."},{id:"scape-nitroprusside",type:"info",module:4,title:"Nitroprusside?",body:`Nitroprusside is not the usual ED first-line SCAPE medication.

Why nitroglycerin is preferred in the ED:
- Familiar ACS/pulmonary edema medication
- Rapid titration
- Venous and arterial dilation at high dose
- No cyanide/thiocyanate toxicity concern
- Easier transition as patient stabilizes

Nitroprusside may be considered in ICU-level hypertensive emergency with invasive monitoring and expert oversight, but avoid/caution in renal/hepatic failure, raised ICP, pregnancy, and settings where cyanide/thiocyanate toxicity monitoring is not feasible.`,citation:[1,3,4],next:"scape-dispo",summary:"Nitroprusside is an ICU hypertensive emergency tool, not routine first-line ED SCAPE care."},{id:"scape-dispo",type:"result",module:4,title:"Disposition",body:`Disposition:
- ICU/stepdown while on high-dose nitrate infusion or NIV
- Cardiology/ICU if ACS, valve emergency, persistent respiratory failure, renal failure, or recurrent SCAPE
- Wean nitrate only after sustained work-of-breathing and BP improvement
- Transition to oral antihypertensives/diuresis after cause is clarified

Document peak nitroglycerin dose, response time, BP nadir, NIV settings, ECG/troponin findings, and trigger assessment.`,recommendation:"Continue monitored care until BP, oxygenation, and precipitating cause are controlled.",confidence:"recommended",citation:[1,3],summary:"SCAPE patients need monitored disposition and cause-directed therapy after rescue."}],i=["Recognize","NIV","Nitro","Aftercare"],t=[{num:1,text:"EMCrit/IBCC. Sympathetic Crashing Acute Pulmonary Edema (SCAPE). Accessed 2026."},{num:2,text:"Levy P, et al. Treatment of Severe Decompensated Heart Failure With High-Dose Intravenous Nitroglycerin. Ann Emerg Med. 2007;50(2):144-152."},{num:3,text:"Heidenreich PA, et al. 2022 AHA/ACC/HFSA Guideline for Management of Heart Failure. Circulation. 2022;145:e895-e1032."},{num:4,text:"Peacock WF, et al. Hypertensive Heart Failure and Acute Pulmonary Edema Reviews. Emerg Med Clin North Am. 2005;23(4):1105-1125."},{num:5,text:"Wilson SS, et al. High-dose nitroglycerin infusion for SCAPE: case series. Am J Emerg Med. 2018;36(8):1526.e5-1526.e7."},{num:6,text:"Siddiqua N, Mathew R, Sahu AK, et al. High-dose versus low-dose intravenous nitroglycerine for sympathetic crashing acute pulmonary oedema: a randomised controlled trial. Emerg Med J. 2024;41(2):96-102. High-dose (600-1000 mcg bolus + 100 mcg/min infusion) vs low-dose (20-40 mcg/min): shorter LOS, fewer CV events, lower intubation rate."}],n=[{text:"Recognize hypertensive flash pulmonary edema phenotype.",nodeId:"scape-recognize"},{text:"Start NIV immediately.",nodeId:"scape-niv"},{text:"Use high-dose nitroglycerin when no contraindication is present.",nodeId:"scape-dose"},{text:"Do not delay rescue for diuretics.",nodeId:"scape-diuretics"},{text:"Avoid high-dose nitrates in hypotension/RV infarct/PDE-5 exposure.",nodeId:"scape-stop"}],o=e.length;export{o as SCAPE_NITROGLYCERIN_NODE_COUNT,e as SCAPE_NITROGLYCERIN_NODES,i as SCAPE_NITROGLYCERIN_MODULE_LABELS,n as SCAPE_NITROGLYCERIN_CRITICAL_ACTIONS,t as SCAPE_NITROGLYCERIN_CITATIONS};
