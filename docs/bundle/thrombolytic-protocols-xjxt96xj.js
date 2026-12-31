import"./shared-ak41wf4b.js";var e=[{id:"lytics-start",type:"info",module:1,title:"Thrombolytic Protocols",body:`[Thrombolytic Steps](#/info/lytics-steps)

Systemic thrombolytics are high-risk, time-sensitive medications. The indication determines the drug, dose, contraindication framework, anticoagulation plan, and monitoring.

Common ED use cases:
- Acute ischemic stroke
- STEMI when timely PCI is unavailable
- Massive PE or PE arrest/peri-arrest
- Selected catheter-directed or reduced-dose PE strategies with specialist input`,citation:[1,2,3,4],next:"lytics-indication",summary:"Thrombolytic dosing and contraindications are indication-specific.",safetyLevel:"critical"},{id:"lytics-indication",type:"question",module:1,title:"Indication",body:"Which thrombolytic use case is being considered?",options:[{label:"Acute ischemic stroke",description:"Within treatment window, disabling deficit, no hemorrhage",next:"lytics-stroke",urgency:"critical"},{label:"STEMI lytic pathway",description:"PCI delay and eligible STEMI patient",next:"lytics-stemi",urgency:"critical"},{label:"Massive PE / PE arrest",description:"Shock, arrest, or peri-arrest from PE",next:"lytics-pe",urgency:"critical"},{label:"Contraindication or bleeding concern",description:"Screen before drug leaves pharmacy",next:"lytics-contra",urgency:"critical"}],citation:[1,2,3,4],summary:"Choose indication before choosing drug/dose."},{id:"lytics-contra",type:"info",module:1,title:"Universal Contraindication Screen",body:`High-risk contraindication screen:
- Any intracranial hemorrhage history or current hemorrhage on imaging
- Known structural cerebral vascular lesion or malignant intracranial neoplasm
- Ischemic stroke within 3 months for STEMI, or within 6 months for PE (except current acute ischemic stroke pathway)
- Suspected aortic dissection
- Active internal bleeding or bleeding diathesis
- Significant closed-head/facial trauma or intracranial/spinal surgery recently
- Severe uncontrolled hypertension despite treatment
- Recent major surgery/procedure, pregnancy/postpartum, anticoagulant effect, thrombocytopenia: indication-specific risk/benefit

Massive PE arrest may justify thrombolysis despite relative contraindications when death is otherwise imminent.`,citation:[1,2,3,4],next:"lytics-bleed-plan",summary:"Screen contraindications by indication; PE arrest can shift risk-benefit.",safetyLevel:"critical"},{id:"lytics-stroke",type:"info",module:2,title:"Acute Ischemic Stroke",body:`Core requirements:
- Disabling neurologic deficit within protocol window
- Noncontrast CT excludes hemorrhage
- BP <185/110 before treatment and <180/105 for 24 hr after
- Glucose and stroke mimic screen addressed without delaying eligible treatment

Common regimens:
- [Tenecteplase](#/drug/tenecteplase/acute ischemic stroke) 0.25 mg/kg IV bolus, max 25 mg, where adopted by local stroke protocol
- [Alteplase](#/drug/alteplase/acute ischemic stroke) 0.9 mg/kg IV, max 90 mg; give 10% as bolus over 1 min, remainder over 60 min

No antiplatelet or anticoagulant for 24 hr after IV thrombolysis unless specialist-directed.`,citation:[1,5,6],next:"lytics-post-stroke",summary:"Stroke thrombolysis requires CT exclusion of hemorrhage, BP control, and strict post-lytic monitoring.",safetyLevel:"critical"},{id:"lytics-post-stroke",type:"info",module:2,title:"Post-Stroke Lytic Care",calculatorLinks:[{id:"post-lytic-bleed",label:"Bleeding after tPA/TNK",kind:"tree",slot:"top",tone:"critical"}],body:`After IV stroke thrombolysis:
- Neuro checks and BP monitoring per stroke protocol
- Maintain BP <180/105
- No antithrombotics for 24 hr unless specialist-directed
- Repeat brain imaging at 24 hr or sooner for deterioration
- Treat severe headache, vomiting, hypertension, or neurologic worsening as possible symptomatic ICH

Do not place nonessential invasive lines for 24 hr.`,citation:[1,5],next:"lytics-bleed-plan",summary:"Post-stroke thrombolysis care prioritizes BP control and hemorrhage monitoring.",safetyLevel:"critical"},{id:"lytics-stemi",type:"info",module:2,title:"STEMI Fibrinolysis",body:`Use STEMI fibrinolysis when:
- Diagnostic STEMI or STEMI-equivalent
- Symptom onset generally <=12 hr
- PCI cannot be achieved within guideline time targets, commonly FMC-to-device >120 min
- No contraindications

Regimens:
- [Tenecteplase](#/drug/tenecteplase/STEMI fibrinolysis) weight-based single IV bolus; reduce dose by 50% if age >=75 per many protocols
- Alteplase/reteplase per institutional STEMI lytic protocol if tenecteplase unavailable

Adjuncts: aspirin, P2Y12 strategy, and anticoagulation per STEMI protocol. Arrange transfer for rescue PCI or pharmaco-invasive PCI.`,citation:[2,7],next:"lytics-stemi-fail",summary:"STEMI lytics are for eligible STEMI when timely PCI is unavailable.",safetyLevel:"critical"},{id:"lytics-stemi-fail",type:"info",module:2,title:"Failed Reperfusion / Rescue PCI",body:`Assess 60-90 min after lytic:
- ST resolution <50%
- Persistent chest pain
- Hemodynamic/electrical instability
- Worsening heart failure

Any of these should trigger urgent rescue PCI. Even successful lysis usually requires transfer for early angiography/pharmaco-invasive strategy.`,citation:[2,7],next:"lytics-bleed-plan",summary:"Failed reperfusion after STEMI lytic requires rescue PCI.",safetyLevel:"critical"},{id:"lytics-pe",type:"question",module:3,title:"PE Severity",body:"Which PE lytic scenario is present?",options:[{label:"Massive PE with shock",description:"Sustained hypotension/shock not explained by another cause",next:"lytics-pe-shock",urgency:"critical"},{label:"PE arrest / peri-arrest",description:"Cardiac arrest or crashing obstructive shock from PE",next:"lytics-pe-arrest",urgency:"critical"},{label:"Submassive/intermediate-risk PE",description:"RV strain/troponin but normotensive",next:"lytics-pe-submassive"}],citation:[3,4],summary:"PE thrombolysis depends on shock/arrest versus intermediate-risk status."},{id:"lytics-pe-shock",type:"info",module:3,title:"Massive PE With Shock",body:`Massive/high-risk PE with shock is a systemic thrombolysis indication unless bleeding risk clearly outweighs imminent death risk.

Common systemic regimen:
- [Alteplase](#/drug/alteplase/massive PE) 100 mg IV over 2 hr
- UFH: the US alteplase label starts or restarts parenteral anticoagulation near the end of or immediately after the infusion once aPTT is twice normal or less; ESC 2019 allows UFH to continue during the alteplase infusion. Follow local protocol (many restart without a bolus)

If lysis contraindicated or fails: activate PERT/ICU/interventional radiology/cardiothoracic surgery for catheter-directed therapy, thrombectomy, surgical embolectomy, or ECMO bridge.`,citation:[3,4],next:"lytics-pe-after",summary:"Massive PE shock generally warrants systemic alteplase unless contraindication dominates.",safetyLevel:"critical"},{id:"lytics-pe-arrest",type:"info",module:3,title:"PE Arrest / Peri-Arrest",body:`When PE is strongly suspected or confirmed in arrest/peri-arrest:
- Continue high-quality CPR and treat reversible causes
- [Alteplase](#/drug/alteplase/PE arrest) 50 mg IV push during arrest; consider repeat 50 mg if no ROSC and PE remains likely per local protocol
- Continue CPR for at least 60-90 min after thrombolytic administration before terminating resuscitation (ESC 2019)
- Activate ECMO/PERT/thrombectomy pathway if available

Evidence is limited, but mortality without reperfusion is high.`,citation:[3,4,8],next:"lytics-pe-after",summary:"PE arrest may require alteplase 50 mg push and prolonged CPR.",safetyLevel:"critical"},{id:"lytics-pe-submassive",type:"info",module:3,title:"Intermediate-Risk / Submassive PE",body:`Normotensive PE with RV strain is not an automatic systemic lytic indication.

Consider escalation when:
- Clinical deterioration despite anticoagulation
- Worsening shock index, lactate, oxygenation, RV failure
- Low bleeding risk and high decompensation risk
- PERT/specialist consensus favors catheter-directed or reduced-dose strategy

Use [Half-Dose Alteplase Calculator](#/calculator/half-dose-alteplase) only when a reduced-dose strategy is intentionally selected by local protocol/specialists.`,citation:[3,4,9],next:"lytics-pe-after",summary:"Intermediate-risk PE generally gets anticoagulation unless deteriorating or selected for specialist-directed reperfusion."},{id:"lytics-pe-after",type:"info",module:3,title:"After PE Lysis",calculatorLinks:[{id:"post-lytic-bleed",label:"Bleeding after tPA/TNK",kind:"tree",slot:"top",tone:"critical"}],body:`After PE thrombolysis:
- ICU monitoring
- Reassess shock, oxygenation, RV function, bleeding
- Restart anticoagulation per protocol when safe, commonly UFH without bolus once aPTT/anti-Xa permits
- Avoid unnecessary invasive procedures
- Escalate to catheter/surgical/ECMO strategy if persistent shock or recurrent arrest

Document indication, contraindication discussion, dose, CPR duration if arrest, and anticoagulation restart plan.`,citation:[3,4],next:"lytics-bleed-plan",summary:"PE lysis requires ICU monitoring and a clear anticoagulation restart plan.",safetyLevel:"critical"},{id:"lytics-bleed-plan",type:"info",module:4,title:"Bleeding / Reversal Plan",calculatorLinks:[{id:"post-lytic-bleed",label:"Bleeding after tPA/TNK",kind:"tree",slot:"top",tone:"critical"}],body:`For serious bleeding after thrombolytic therapy:
- Stop thrombolytic and anticoagulants
- Activate massive transfusion/critical bleeding pathway if unstable
- Check CBC, PT/INR, aPTT, fibrinogen, type/cross
- Replace fibrinogen with cryoprecipitate or fibrinogen concentrate per protocol
- Consider antifibrinolytic therapy such as TXA or aminocaproic acid with specialist input
- Repeat neuroimaging for neurologic deterioration after stroke lytic

Management is indication- and institution-specific; involve pharmacy, hematology, stroke/cardiology/PERT as appropriate.`,citation:[1,4,10],next:"lytics-dispo",summary:"Major bleeding requires stopping lytics/anticoagulants and fibrinogen-focused resuscitation.",safetyLevel:"critical"},{id:"lytics-dispo",type:"result",module:4,title:"Disposition / Handoff",body:`Every thrombolytic handoff must include:
- Indication and time zero
- Drug, exact dose, start/stop time
- Contraindications reviewed and key risks accepted
- BP target and monitoring frequency
- Anticoagulant/antiplatelet hold or restart plan
- Bleeding watch points and reversal plan
- Destination: stroke unit/ICU/cath lab/PERT-capable ICU

Do not send a post-lytic patient to an unmonitored setting.`,recommendation:"Post-thrombolytic patients need monitored disposition and explicit bleeding/anticoagulation plan.",confidence:"recommended",citation:[1,2,3,4],summary:"Clear handoff and monitored disposition are mandatory after thrombolytics.",safetyLevel:"critical"}],t=["Screen","Stroke/STEMI","PE","Bleeding"],i=[{num:1,text:"Prabhakaran S, Gonzalez NR, Zachrison KS, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2026;57:e[in press]. doi:10.1161/STR.0000000000000513"},{num:2,text:"Rao SV, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes. Circulation. 2025;151(13):e771-e862. PMID 40014670."},{num:3,text:"Konstantinides SV, et al. 2019 ESC Guidelines for Diagnosis and Management of Acute Pulmonary Embolism. Eur Heart J. 2020;41(4):543-603."},{num:4,text:"EMCrit/IBCC. Pulmonary embolism, thrombolysis, and anticoagulant reversal chapters. Accessed 2026."},{num:5,text:"Menon BK, et al. Intravenous Tenecteplase Compared With Alteplase for Acute Ischaemic Stroke in Canada (AcT). Lancet. 2022;400:161-169."},{num:6,text:"Campbell BCV, et al. Tenecteplase versus Alteplase before Thrombectomy for Ischemic Stroke. N Engl J Med. 2018;378:1573-1582."},{num:7,text:"Ibanez B, et al. 2017 ESC Guidelines for STEMI. Eur Heart J. 2018;39:119-177."},{num:8,text:"Panchal AR, et al. 2020 AHA Guidelines for CPR and ECC. Circulation. 2020;142:S366-S468."},{num:9,text:"Sharifi M, et al. Moderate Pulmonary Embolism Treated With Thrombolysis (MOPETT). Am J Cardiol. 2013;111(2):273-277."},{num:10,text:"Frontera JA, et al. Guideline for Reversal of Antithrombotics in Intracranial Hemorrhage. Neurocrit Care. 2016;24(1):6-46."}],n=[{text:"Confirm indication before selecting thrombolytic dose.",nodeId:"lytics-indication"},{text:"Screen contraindications using indication-specific framework.",nodeId:"lytics-contra"},{text:"Control stroke BP before and after thrombolysis.",nodeId:"lytics-stroke"},{text:"Use systemic lysis for massive PE shock unless bleeding risk dominates.",nodeId:"lytics-pe-shock"},{text:"Have a bleeding/fibrinogen replacement plan before administration.",nodeId:"lytics-bleed-plan"}],o=e.length;export{o as THROMBOLYTIC_PROTOCOLS_NODE_COUNT,e as THROMBOLYTIC_PROTOCOLS_NODES,t as THROMBOLYTIC_PROTOCOLS_MODULE_LABELS,n as THROMBOLYTIC_PROTOCOLS_CRITICAL_ACTIONS,i as THROMBOLYTIC_PROTOCOLS_CITATIONS};
