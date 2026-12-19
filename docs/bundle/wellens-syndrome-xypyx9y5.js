import"./shared-32s9f491.js";var e=[{id:"wellens-start",type:"info",module:1,title:"Wellens Syndrome",body:`**Wellens syndrome = a pre-infarction LAD warning pattern.**

Plain English: the ECG can look "not that bad" because the pain has improved, but the LAD is often critically narrowed and can close again.

**Classic context:**
- Recent anginal chest pain, now pain-free or improved
- Little or no ST elevation
- Normal or only mildly elevated troponin
- Characteristic anterior T-wave changes in V2-V3, often extending V1-V6

**Immediate mindset:**
- Treat as high-risk NSTE-ACS
- Do NOT send to stress test
- Cardiology consultation for early invasive evaluation
- Admit to monitored setting`,images:[{src:"images/wellens-syndrome/wellens-warning.png",alt:"12-lead ECG showing Wellens warning pattern with anterior biphasic and inverted T-wave abnormalities",caption:"Wellens warning ECG with anterior biphasic and inverted T-wave changes. Jer5150, CC BY-SA 3.0/GFDL, Wikimedia Commons."}],citation:[1,2,3],next:"wellens-presentation",summary:"Pain may be gone, troponin may be low, but anterior T-wave pattern can signal critical LAD stenosis.",safetyLevel:"critical"},{id:"wellens-presentation",type:"question",module:1,title:"Presentation",body:`**How is the patient presenting now?**

Wellens is usually recognized after chest pain improves. Active pain, shock, STEMI, or refractory ischemia should be treated as active ACS/OMI, not a calm observation case.`,citation:[1,4],options:[{label:"Active ischemic pain or unstable",description:"Persistent pain, shock, VT/VF, acute HF, dynamic ST change",next:"wellens-active-acs",urgency:"critical"},{label:"Recent pain, now pain-free/improved",description:"Classic Wellens context",next:"wellens-ecg-patterns",urgency:"urgent"},{label:"Incidental anterior T-wave changes",description:"No clear recent angina yet",next:"wellens-history-check"}],summary:"Active ischemia gets active ACS pathway; pain-free recent angina is the classic Wellens trap."},{id:"wellens-active-acs",type:"result",module:1,title:"Active ACS / Possible OMI",body:`**Do not anchor on Wellens if the patient is actively ischemic.**

**Immediate actions:**
- Repeat ECG now and compare with prior
- Activate ACS pathway if STEMI/OMI or refractory ischemia
- Aspirin 162-325 mg chewed
- Anticoagulation per ACS protocol
- High-intensity statin
- Nitroglycerin if no contraindication
- Cardiology/cath lab discussion now

**High-risk features:** refractory pain, hemodynamic instability, VT/VF, pulmonary edema, new MR/VSD, posterior MI pattern, diffuse ST depression with aVR elevation.`,recommendation:"Treat as active high-risk ACS/OMI. Do not delay for Wellens classification.",confidence:"definitive",citation:[4,5],next:"wellens-disposition",summary:"Active ischemia overrides pattern recognition: manage as high-risk ACS/OMI.",safetyLevel:"critical"},{id:"wellens-history-check",type:"question",module:1,title:"History Check",body:`**Ask specifically about recent angina.**

Patients may not volunteer resolved pain.

**Ask:**
- Any chest pressure, tightness, burning, dyspnea, diaphoresis, nausea, or arm/jaw discomfort in the last days to weeks?
- Did symptoms resolve before the ECG?
- Any exertional pattern or crescendo episodes?
- Any cocaine/stimulant use?
- Prior ECG for comparison?`,citation:[1,2],options:[{label:"Recent angina present",description:"Now pain-free or improved",next:"wellens-ecg-patterns",urgency:"urgent"},{label:"No ischemic history",description:"Consider mimics and compare ECGs",next:"wellens-mimics"},{label:"Unclear history",description:"Treat conservatively as possible ACS until clarified",next:"wellens-serial-ecg"}],summary:"Resolved angina is easy to miss. Ask directly before downgrading the ECG."},{id:"wellens-ecg-patterns",type:"info",module:2,title:"ECG Pattern",body:`**Wellens ECG patterns:**

**Type A:**
- Biphasic T waves in V2-V3
- Usually begins with positive deflection then terminal negativity
- Less common, can evolve into Type B

**Type B:**
- Deep, symmetric T-wave inversion in V2-V3
- Often extends into V1-V6, I, aVL
- More common

**Supportive criteria:**
- Isoelectric or minimally elevated ST segment, usually <1 mm
- No pathologic precordial Q waves
- Preserved R-wave progression
- Pattern often appears when pain has resolved`,images:[{src:"images/wellens-syndrome/wellensekg.jpg",alt:"ECG with Wellens pattern anterior T-wave changes",caption:"Wellens ECG example. Gabriel Delgado, CC BY-SA 3.0/GFDL, Wikimedia Commons."},{src:"images/wellens-syndrome/wellens-warning.png",alt:"Wellens warning ECG with anterior biphasic and inverted T waves",caption:"Wellens warning ECG. Jer5150, CC BY-SA 3.0/GFDL, Wikimedia Commons."}],citation:[1,2,3],next:"wellens-criteria",summary:"Type A = biphasic V2-V3. Type B = deep symmetric anterior T-wave inversion.",skippable:!0},{id:"wellens-criteria",type:"question",module:2,title:"Does This Fit Wellens?",body:`**Wellens pattern requires ECG + story.**

**High suspicion if ALL are present:**
- Recent angina, now pain-free or improved
- Biphasic or deep symmetric T-wave inversion in V2-V3
- Minimal ST elevation, usually <1 mm
- No pathologic precordial Q waves
- Preserved R-wave progression
- Troponin normal or mildly elevated only

Does the ECG/story fit?`,citation:[1,2,6],options:[{label:"Yes - classic/high suspicion",description:"Treat as high-risk NSTE-ACS",next:"wellens-confirmed",urgency:"critical"},{label:"Possible but not classic",description:"Serial ECGs, compare prior, consider mimics",next:"wellens-serial-ecg",urgency:"urgent"},{label:"No - likely mimic/alternate",description:"Evaluate alternate causes of anterior T-wave inversion",next:"wellens-mimics"}],summary:"Wellens is ECG plus resolved angina. Troponin can be unimpressive."},{id:"wellens-confirmed",type:"result",module:2,title:"High Suspicion Wellens",body:`**Treat as high-risk NSTE-ACS / LAD reperfusion warning.**

**Immediate actions:**
- Aspirin 162-325 mg chewed
- Anticoagulation per NSTE-ACS protocol unless contraindicated
- High-intensity statin
- Nitroglycerin for recurrent pain if no contraindication
- Continuous telemetry
- Serial ECGs and troponins
- Cardiology consultation for early invasive evaluation

**Do NOT:**
- Do NOT discharge because pain resolved
- Do NOT place in low-risk chest pain pathway
- Do NOT order exercise or pharmacologic stress testing`,recommendation:"Admit, monitor, and involve cardiology for invasive evaluation. Avoid stress testing.",confidence:"definitive",citation:[1,3,4,5],next:"wellens-no-stress",summary:"High-risk NSTE-ACS equivalent: aspirin, anticoagulation, statin, telemetry, cardiology, no stress test.",safetyLevel:"critical"},{id:"wellens-no-stress",type:"info",module:3,title:"No Stress Test",body:`**Do NOT stress test suspected Wellens syndrome.**

Plain English: stress testing asks the heart to work harder when the LAD may already be barely open.

Analogy: it is like flooring the gas pedal while a bridge ahead is cracked.

**Why:**
- The pattern suggests critical LAD stenosis or unstable reperfusion
- Stress testing can precipitate MI, malignant arrhythmia, or death
- The safer next test is coronary angiography or cardiology-directed anatomic evaluation

**Practical order safety:**
- Remove chest pain observation stress test orders
- Tell the admitting team: "Wellens pattern. No stress test. Needs cardiology."`,citation:[1,3,5],next:"wellens-initial-management",summary:"Stress testing can convert a warning ECG into anterior MI.",safetyLevel:"critical"},{id:"wellens-initial-management",type:"info",module:3,title:"Initial Management",body:`**Initial ED management mirrors high-risk NSTE-ACS.**

**Core treatments:**
- Aspirin 162-325 mg chewed
- Anticoagulation: UFH or enoxaparin per local ACS pathway
- High-intensity statin, e.g. atorvastatin 80 mg PO
- Nitroglycerin for recurrent pain if no hypotension, RV infarct, or recent PDE-5 inhibitor
- Beta blocker only if appropriate and no acute HF/shock/bradycardia

**P2Y12 loading:**
- Follow local cardiology/cath lab protocol
- Some centers defer until coronary anatomy is known if CABG is possible

**Monitoring:**
- Telemetry
- Repeat ECG with any symptoms
- Serial troponin`,citation:[4,5],next:"wellens-cath-strategy",summary:"Treat as high-risk NSTE-ACS, but coordinate P2Y12 timing with cardiology."},{id:"wellens-cath-strategy",type:"question",module:4,title:"Cath Strategy",body:`**How urgent is the cath discussion?**

Wellens usually needs early invasive evaluation. Emergent cath depends on active ischemia or instability.`,citation:[1,4,5],options:[{label:"Unstable or recurrent pain",description:"Refractory pain, shock, VT/VF, acute HF, dynamic ST change",next:"wellens-urgent-cath",urgency:"critical"},{label:"Stable but classic Wellens",description:"Pain-free, classic ECG pattern",next:"wellens-early-invasive",urgency:"urgent"},{label:"Possible Wellens / diagnostic uncertainty",description:"Need serial ECG/prior comparison",next:"wellens-serial-ecg"}],summary:"Classic stable Wellens is not low risk. It still needs early invasive planning."},{id:"wellens-urgent-cath",type:"result",module:4,title:"Urgent Cath Discussion",body:`**Call cardiology/cath lab now.**

**Triggers:**
- Recurrent or refractory ischemic pain
- Hemodynamic instability
- VT/VF or malignant arrhythmia
- Acute heart failure/pulmonary edema
- Dynamic ST elevation/depression
- Concern for active LAD occlusion

**Continue:** aspirin, anticoagulation, statin, telemetry, repeat ECGs.`,recommendation:"Immediate cardiology/cath lab discussion. Manage as active high-risk ACS.",confidence:"definitive",citation:[4,5],next:"wellens-disposition",summary:"Recurrent symptoms or instability turns Wellens into an immediate cath conversation.",safetyLevel:"critical"},{id:"wellens-early-invasive",type:"result",module:4,title:"Early Invasive Pathway",body:`**Stable classic Wellens: admit for early invasive evaluation.**

**Recommended approach:**
- Telemetry admission
- Cardiology consult from ED
- Coronary angiography planning, often within 24 hours depending on local pathway and risk features
- Continue ACS medical therapy
- No stress testing before coronary anatomy is addressed

**Why:** a normal or low troponin does not make this low risk.`,recommendation:"Admit to monitored setting with cardiology-directed invasive evaluation. Do not stress test.",confidence:"recommended",citation:[1,3,4],next:"wellens-disposition",summary:"Pain-free does not mean safe. Stable classic Wellens still needs monitored admission and early invasive evaluation.",safetyLevel:"warning"},{id:"wellens-serial-ecg",type:"info",module:4,title:"Serial ECG Strategy",body:`**Use serial ECGs to catch dynamic LAD reperfusion/re-occlusion.**

**Do:**
- Repeat ECG with any symptom recurrence
- Repeat ECG in 15-30 min if uncertain or evolving
- Compare with old ECGs
- Look for evolution from biphasic T waves to deep inversion
- Look for conversion to anterior STEMI/OMI

**If ECG evolves or symptoms recur:**
- Upgrade to urgent cath discussion
- Do not wait for the next troponin`,citation:[1,2,4],next:"wellens-mimics",summary:"Wellens can be dynamic. Serial ECGs matter more than a single reassuring troponin."},{id:"wellens-troponin",type:"info",module:4,title:"Troponin Trap",body:`**Troponin may be normal or only mildly elevated.**

Plain English: the artery may have almost closed, then reopened before the blood test showed major damage.

Analogy: the smoke alarm chirped before the house caught fire.

**Do not downgrade if:**
- Pain resolved
- First troponin is negative
- Vital signs are stable
- ECG has classic Wellens pattern

**Use troponin for risk and trend, not to dismiss the ECG.**`,citation:[1,2,6],next:"wellens-disposition",summary:"A low troponin does not clear a classic Wellens ECG.",skippable:!0},{id:"wellens-mimics",type:"info",module:5,title:"Mimics / Pseudo-Wellens",body:`**Anterior T-wave inversion is not always Wellens.**

**Important mimics:**
- LVH/strain
- PE or RV strain
- CNS catastrophe
- Takotsubo cardiomyopathy
- Myocarditis/pericarditis
- Cocaine/stimulant vasospasm
- Electrolyte abnormalities
- Persistent juvenile T-wave pattern
- Post-tachycardia or memory T waves

**Pseudo-Wellens still may be dangerous.** If the history is ischemic or ECG is dynamic, keep ACS/cardiology involved.`,citation:[6,7],next:"wellens-disposition",summary:"Mimics exist, but diagnostic uncertainty should not create a low-risk discharge."},{id:"wellens-disposition",type:"question",module:5,title:"Disposition",body:"**Disposition depends on risk, but classic Wellens is not an outpatient diagnosis.**",citation:[1,4,5],options:[{label:"Classic/high suspicion Wellens",description:"Recent angina + classic ECG",next:"wellens-admit",urgency:"critical"},{label:"Unstable or recurrent ischemia",description:"Ongoing pain, shock, arrhythmia, HF",next:"wellens-urgent-cath",urgency:"critical"},{label:"Likely mimic but uncertain",description:"Needs ACS rule-out or specialty input",next:"wellens-observe"}],summary:"Classic Wellens needs monitored admission and cardiology, not discharge."},{id:"wellens-admit",type:"result",module:5,title:"Admit: Monitored ACS Pathway",body:`**Admit to telemetry/stepdown per local ACS pathway.**

**Handoff language:**
"Concern for Wellens syndrome: recent angina with anterior biphasic/deep T-wave inversion. Pain improved and troponin may be low, but this is high-risk LAD disease. No stress test. Needs cardiology and invasive evaluation."

**Orders/plan:**
- Telemetry
- Serial ECGs/troponins
- ACS medical therapy
- Cardiology consult
- NPO if cath anticipated
- No stress test`,recommendation:"Admit monitored. Cardiology consult. No stress testing.",confidence:"definitive",citation:[1,3,4],summary:"Use explicit handoff language to prevent accidental stress testing or discharge.",safetyLevel:"critical"},{id:"wellens-observe",type:"result",module:5,title:"Observation / Diagnostic Uncertainty",body:`**If not classic but concerning, observe rather than discharge.**

**Minimum:**
- Serial ECGs and troponins
- Compare prior ECG
- Consider echo for wall motion abnormality
- Cardiology input if ECG remains concerning
- Avoid stress test until Wellens is reasonably excluded

**Escalate immediately if:**
- Pain recurs
- ECG evolves
- Troponin rises
- New wall motion abnormality
- Hemodynamic instability`,recommendation:"Observe with serial ECGs/troponins and low threshold for cardiology. Avoid stress test until Wellens is excluded.",confidence:"recommended",citation:[1,4,5],summary:"Uncertain anterior T-wave inversion deserves observation and comparison, not reflex discharge."}],n=[{text:"Classic Wellens: recent angina now improved + biphasic/deep T-wave inversion in V2-V3.",nodeId:"wellens-ecg-patterns"},{text:"Do NOT order stress testing. It can precipitate MI, malignant arrhythmia, or death.",nodeId:"wellens-no-stress"},{text:"Treat as high-risk NSTE-ACS: aspirin, anticoagulation, statin, telemetry, cardiology.",nodeId:"wellens-confirmed"},{text:"Normal or mildly elevated troponin does NOT clear a classic Wellens ECG.",nodeId:"wellens-troponin"},{text:"Recurrent pain, instability, VT/VF, or dynamic ST change requires urgent cath discussion.",nodeId:"wellens-urgent-cath"},{text:"Use explicit handoff: Wellens pattern, no stress test, cardiology/invasive evaluation.",nodeId:"wellens-admit"}],i=[{num:1,text:"American College of Cardiology. Wellens Syndrome Important to Consider in Chest Pain: Key Points. 2023. https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2023/01/20/17/59/wellens-syndrome"},{num:2,text:"de Zwaan C, Bar FW, Wellens HJ. Characteristic electrocardiographic pattern indicating a critical stenosis high in left anterior descending coronary artery. Am Heart J. 1982;103(4 Pt 2):730-736."},{num:3,text:"Rhinehardt J, Brady WJ, Perron AD, Mattu A. Electrocardiographic manifestations of Wellens' syndrome. Am J Emerg Med. 2002;20(7):638-643."},{num:4,text:"Gulati M, Levy PD, Mukherjee D, et al. 2021 AHA/ACC Guideline for the Evaluation and Diagnosis of Chest Pain. Circulation. 2021;144:e368-e454."},{num:5,text:"Amsterdam EA, Wenger NK, Brindis RG, et al. 2014 AHA/ACC Guideline for Non-ST-Elevation Acute Coronary Syndromes. Circulation. 2014;130:e344-e426."},{num:6,text:"Miner B, Grigg WS, Hart EH. Wellens Syndrome. StatPearls. Updated 2023. https://www.ncbi.nlm.nih.gov/books/NBK482490/"},{num:7,text:"Khan B, Alexander J, Rathod KS, et al. The comparative assessment of Wellens' syndrome with proximal LAD stenosis versus RCA or circumflex stenosis and its prevalence: a systematic review. Cureus. 2023;15:e38255. https://pmc.ncbi.nlm.nih.gov/articles/PMC10208002/"}],t=e.length,a=["Recognition","ECG Patterns","Management","Cath Strategy","Disposition"];export{t as WELLENS_SYNDROME_NODE_COUNT,e as WELLENS_SYNDROME_NODES,a as WELLENS_SYNDROME_MODULE_LABELS,n as WELLENS_SYNDROME_CRITICAL_ACTIONS,i as WELLENS_SYNDROME_CITATIONS};
