import"./shared-yfkerqfw.js";var b=[{text:"Whole-leg ultrasound to measure the clot and find deep vein thrombosis",nodeId:"supv-ultrasound"},{text:"Clot 3 cm or less from a deep vein: therapeutic anticoagulation",nodeId:"supv-full"},{text:"Clot 5 cm or longer and 3 cm or more from a deep vein: fondaparinux for 45 days",nodeId:"supv-proph"},{text:"Swollen arm: ultrasound, then decide about the line",nodeId:"supv-arm"}],a=[{id:"supv-start",type:"info",module:1,title:"Superficial & Arm Vein Thrombosis",body:`[Superficial & Arm Vein Thrombosis Steps Summary](#/info/superficial-vein-thrombosis-steps)

**Check these first**

• Chest pain, shortness of breath, syncope or low oxygen: work up [Pulmonary Embolism](#/tree/pe-treatment)
• The whole leg is swollen: work up [Deep Vein Thrombosis](#/tree/dvt)
• Fever, pus or a septic patient with a tender vein: [Infected vein](#/node/supv-infected)

A tender, red, firm cord along a vein is usually a clinical diagnosis. It is often mistaken for infection and given antibiotics it does not need. [1]

In one prospective study cited by the guideline, about 1 in 4 patients with leg superficial vein thrombosis already had deep extension or pulmonary embolism at diagnosis. [1]`,citation:[1],next:"supv-where",summary:"A tender cord can hide a deep clot; check breathing and the whole limb",safetyLevel:"warning"},{id:"supv-where",type:"question",module:1,title:"Which vein problem is this?",body:"Choose the closest fit.",citation:[1,5],options:[{label:"Fever, pus or persistent bacteremia",next:"supv-infected",urgency:"critical"},{label:"Swollen arm, central line, pacemaker, cancer or young athlete",next:"supv-arm",urgency:"urgent"},{label:"Tender cord in the leg",next:"supv-ultrasound"},{label:"Tender cord at an arm IV site, arm not swollen",next:"supv-iv"}],summary:"Leg, arm or infected: each is treated differently"},{id:"supv-ultrasound",type:"info",module:2,title:"Whole-Leg Ultrasound",body:`**Scan the whole leg, not a two- or three-point study.** The guideline asks for both legs to rule out deep vein thrombosis: the deep clot may be in the calf or separate from the superficial one. [1]

**Ask the sonographer for three things** [1]

1. Any deep vein thrombosis, in either leg
2. Length of the superficial clot
3. Distance from the clot to the junction with the deep vein (saphenofemoral or saphenopopliteal)

**Higher clot risk** [1]

• Extensive or recurrent thrombosis
• Thigh, great saphenous or small saphenous vein
• Cancer or thrombophilia
• Within 3 cm of the deep venous system

Negative scan but deep vein thrombosis still likely: repeat ultrasound in 5 to 7 days. [1]`,citation:[1],next:"supv-treat",summary:"Whole-leg scan: deep clot, clot length, distance to the deep vein"},{id:"supv-treat",type:"question",module:3,title:"What did the ultrasound show?",body:`| Finding | Treatment |
|---|---|
| Deep vein thrombosis | Treat as deep vein thrombosis |
| 3 cm or less from a deep vein | Therapeutic anticoagulation |
| 3 cm or more away, 5 cm or longer | Fondaparinux 2.5 mg daily, 45 days |
| Under 5 cm, no high-risk feature | No anticoagulation |

At exactly 3 cm the guideline ranges overlap: use judgment. [1]`,citation:[1,2],options:[{label:"Deep vein thrombosis is present",next:"supv-dvt",urgency:"critical"},{label:"Clot 3 cm or less from a deep vein",next:"supv-full",urgency:"urgent"},{label:"3 cm or more away and 5 cm or longer",next:"supv-proph",urgency:"urgent"},{label:"Under 5 cm but cancer, thrombophilia or other high risk",next:"supv-proph"},{label:"Under 5 cm, far from deep veins, no high risk",next:"supv-nsaid"}],summary:"Length and distance from the deep vein decide anticoagulation"},{id:"supv-dvt",type:"result",module:3,title:"Deep Vein Thrombosis Is Present",body:`Treat the deep clot: anticoagulant, dose, duration and who can go home are in [Deep Vein Thrombosis](#/tree/dvt). [1]

Chest symptoms or unstable vital signs: [Pulmonary Embolism](#/tree/pe-treatment).`,recommendation:"Treat as deep vein thrombosis, not as superficial vein thrombosis.",citation:[1],confidence:"definitive",safetyLevel:"warning"},{id:"supv-full",type:"result",module:3,title:"Close to the Deep Vein: Full Anticoagulation",body:`Choose the drug and dose as for deep vein thrombosis: [anticoagulant choice](#/tree/dvt/node/dvt-treatment-selection). [1]

• Check bleeding risk, platelets, kidney function, liver disease and pregnancy before the first dose
• **Pregnant or breastfeeding:** not rivaroxaban. Use low molecular weight heparin with obstetrics. [7][8]
• Contraindication to anticoagulation: discuss with vascular surgery or hematology
• Acute surgery or ablation on the superficial vein is not recommended [1]

Arrange follow-up to set the duration. Return now for chest pain, shortness of breath, fainting, whole-leg swelling or bleeding.`,recommendation:"Give therapeutic-dose anticoagulation when the clot is 3 cm or less from the junction with a deep vein.",citation:[1,7,8],confidence:"recommended",safetyLevel:"warning"},{id:"supv-proph",type:"result",module:3,title:"Fondaparinux for 45 Days",body:`In 3,002 patients with leg clots at least 5 cm long, fondaparinux cut the combined outcome from 5.9% to 0.9% compared with placebo, with one major bleed in each group. [2]

**Pregnant or breastfeeding:** not rivaroxaban. Use low molecular weight heparin with obstetrics. [7][8]

**Clot under 5 cm with high-risk features:** the guideline allows anticoagulation instead of watching, with little evidence. [1]

**Very high-risk anatomy or history:** a three-month course may be considered. [1]

**Return now** for chest pain, shortness of breath, fainting, leg swelling, a cord moving up the thigh or bleeding.

After at least three months, refer varicose veins for ablation. [1]`,recommendation:"Fondaparinux 2.5 mg subcutaneously once daily for 45 days. Rivaroxaban 10 mg daily for 45 days is the oral alternative (off-label).",citation:[1,2,3,6,7,8],confidence:"recommended",treatment:{firstLine:{drug:"Fondaparinux",dose:"2.5 mg",route:"Subcutaneous",frequency:"Once daily",duration:"45 days",notes:"Do not give with creatinine clearance under 30 mL/min, active major bleeding, bacterial endocarditis or body weight under 50 kg. [6] [Dosing](#/drug/fondaparinux/superficial-vein)"},alternative:{drug:"Rivaroxaban (off-label)",dose:"10 mg",route:"Oral",frequency:"Once daily",duration:"45 days",notes:"Non-inferior to fondaparinux in 472 higher-risk patients. The trial excluded significant kidney or liver impairment. [3] [Dosing](#/drug/rivaroxaban/superficial-vein)"},otherOption:{drug:"Low molecular weight heparin",dose:"Intermediate dose",route:"Subcutaneous",frequency:"Per the agent chosen",duration:"45 days",notes:"A reasonable alternative to fondaparinux. The guideline gives no single agent or milligram dose; set it with pharmacy. [1]"},monitoring:"Bleeding, kidney function and platelet count before starting. Follow-up visit before the course ends."}},{id:"supv-nsaid",type:"info",module:3,title:"Short Clot, Low Risk: No Anticoagulation",body:`**Do not anticoagulate** a leg clot under 5 cm that has no high-risk feature such as cancer, thrombophilia or closeness to a deep vein. [1]

• Anti-inflammatory for pain: [Ibuprofen](#/drug/ibuprofen/pain) if no kidney disease, ulcer, anticoagulant or late pregnancy
• Anti-inflammatories relieve pain but do not lower the risk of thromboembolism [1]
• In pooled trials they reduced extension and recurrence of the superficial clot, with low-certainty evidence [4]
• No antibiotics for redness alone [1]

**Rescan** if the cord lengthens or moves toward the groin or knee, or the leg swells.`,citation:[1,4],next:"supv-dispo",summary:"Treat pain; no anticoagulant; come back if it spreads"},{id:"supv-iv",type:"info",module:2,title:"IV-Line Phlebitis",body:`**Take the peripheral IV out** if there is pain, induration, redness or drainage. [5]

• Phlebitis at a short peripheral IV is often not an infection, and bloodstream infection from these catheters is rare [5]
• Drainage at the site: send Gram stain and culture, especially if immunocompromised [5]
• Anti-inflammatory and local care for pain

The leg rules for anticoagulation were not studied in the arm. [1][2]

**The arm swells or the cord reaches the upper arm:** [scan for arm deep vein thrombosis](#/node/supv-arm).

**Fever or pus:** [infected vein](#/node/supv-infected).`,citation:[1,2,5],next:"supv-dispo",summary:"Remove the IV; antibiotics only for real signs of infection"},{id:"supv-arm",type:"question",module:2,title:"Arm Clot: Ultrasound First",body:`**Ultrasound is the first test** for suspected arm deep vein thrombosis. [1] Signs are swelling, distended veins, bluish color and ache with use; the exam alone is not specific. [1]

Choose by what the scan and history show.`,citation:[1],options:[{label:"Deep clot with a central line, PICC, port or pacemaker",next:"supv-arm-cath",urgency:"urgent"},{label:"Deep clot after effort, or with no line",next:"supv-arm-primary",urgency:"urgent"},{label:"Superficial vein only",next:"supv-iv"}],summary:"Scan the arm, then ask whether a line or effort caused it"},{id:"supv-arm-cath",type:"result",module:3,title:"Catheter-Related Arm Clot",body:`**Do not pull the line by reflex.** Consider removal when: [1]

• It is not needed or not working
• Anticoagulation is contraindicated
• Symptoms do not resolve on anticoagulation
• The clot threatens the limb or life

**Pacemaker or defibrillator leads:** call cardiology before any decision about the hardware.

Drug and dose: [anticoagulant choice](#/tree/dvt/node/dvt-treatment-selection). The guideline names low molecular weight heparin, alone or followed by a vitamin K antagonist. [1]

Face or neck swelling with a line or tumor: [Superior Vena Cava Syndrome](#/tree/oncological-emergencies).

**Home** only if stable, able to take the drug, low bleeding risk and follow-up is set.`,recommendation:"Anticoagulate for at least 3 months. Keep a catheter that is needed and working unless symptoms fail to resolve or the clot is dangerous.",citation:[1],confidence:"recommended",safetyLevel:"warning"},{id:"supv-arm-primary",type:"result",module:3,title:"Effort or Unprovoked Arm Clot",body:`**Think of effort thrombosis** (Paget-Schroetter) in a young, active patient after strenuous arm use. It points to venous thoracic outlet syndrome. [1]

• Severe symptoms in a young, active patient: call vascular surgery early. Thrombolysis may be considered within the first two weeks [1]
• Most primary arm clots should not get early clot removal [1]
• After clot removal, first rib resection may be considered if venous thoracic outlet syndrome is clear [1]

No line and no effort: ask about cancer and prior clots.

Drug and dose: [anticoagulant choice](#/tree/dvt/node/dvt-treatment-selection).`,recommendation:"Anticoagulate for 3 months. Refer young, active patients with severe symptoms to vascular surgery the same day.",citation:[1],confidence:"recommended",safetyLevel:"warning"},{id:"supv-infected",type:"result",module:3,title:"Infected Vein (Suppurative Thrombophlebitis)",body:`**Suspect it** when blood cultures stay positive after 3 days of adequate antibiotics with no other source. The diagnosis needs a positive blood culture plus a clot on imaging. [5]

**In the department**

1. Two sets of blood cultures
2. Remove the catheter and culture any pus
3. Start MRSA coverage where MRSA is common: [Vancomycin](#/drug/vancomycin/sepsis-mrsa-coverage) [5]
4. Ultrasound or CT of the vein
5. Septic: [Sepsis](#/tree/sepsis)

**Surgery** to resect the vein is for a purulent superficial vein, infection beyond the vein wall, or failed antibiotics. [5]

The guideline states 3 to 4 weeks at minimum in one recommendation and 4 to 6 weeks in another. Set the course with infectious disease. [5] Anticoagulation for an infected vein is unsettled. [5]`,recommendation:"Admit. Remove the catheter, culture, start antibiotics and call surgery for a purulent vein or spread beyond the vein wall.",citation:[5],confidence:"recommended",safetyLevel:"critical"},{id:"supv-dispo",type:"result",module:4,title:"Home With a Plan",body:`**Home** when vital signs are normal, the deep veins are not involved, there is no sign of infection and follow-up is set.

**Return now** for chest pain, shortness of breath, fainting, new limb swelling, a longer or higher cord, fever or drainage.

**Follow-up** with primary care before any anticoagulant course ends.

**Cancer search:** a clot in a vein that is not varicose, with no IV or injury, deserves a history, exam and age-appropriate cancer screening. One series found cancer in about 5%, but a primary care study found no increased risk after a single episode. [1]

**Admit instead** for an infected vein, a deep clot needing admission, high bleeding risk or no safe way to get the medicine.`,recommendation:"Discharge with return precautions and primary care follow-up.",citation:[1],confidence:"consider"}],c=a.length,d=["Triage","Scan","Treat","Disposition"],e=[{num:1,text:"Kakkos SK, Gohel M, Baekgaard N, et al. European Society for Vascular Surgery (ESVS) 2021 Clinical Practice Guidelines on the Management of Venous Thrombosis. Eur J Vasc Endovasc Surg. 2021;61(1):9-82. https://doi.org/10.1016/j.ejvs.2020.09.023"},{num:2,text:"Decousus H, Prandoni P, Mismetti P, et al. Fondaparinux for the treatment of superficial-vein thrombosis in the legs. N Engl J Med. 2010;363(13):1222-1232. https://pubmed.ncbi.nlm.nih.gov/20860504/"},{num:3,text:"Beyer-Westendorf J, Schellong SM, Gerlach H, et al. Prevention of thromboembolic complications in patients with superficial-vein thrombosis given rivaroxaban or fondaparinux (SURPRISE). Lancet Haematol. 2017;4(3):e105-e113. https://pubmed.ncbi.nlm.nih.gov/28219692/"},{num:4,text:"Di Nisio M, Wichers IM, Middeldorp S. Treatment for superficial thrombophlebitis of the leg. Cochrane Database Syst Rev. 2018;2:CD004982. https://pubmed.ncbi.nlm.nih.gov/29478266/"},{num:5,text:"Mermel LA, Allon M, Bouza E, et al. Clinical practice guidelines for the diagnosis and management of intravascular catheter-related infection: 2009 update by the Infectious Diseases Society of America. Clin Infect Dis. 2009;49(1):1-45. https://pubmed.ncbi.nlm.nih.gov/19489710/"},{num:6,text:"Fondaparinux sodium injection prescribing information (Mylan Institutional), DailyMed set id 4b65f642-87f7-4da5-a9c9-02cd1f8d9d16. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4b65f642-87f7-4da5-a9c9-02cd1f8d9d16"},{num:7,text:"Bates SM, Greer IA, Middeldorp S, et al. VTE, thrombophilia, antithrombotic therapy, and pregnancy: Antithrombotic Therapy and Prevention of Thrombosis, 9th ed: American College of Chest Physicians guidelines. Chest. 2012;141(2 Suppl):e691S-e736S (low molecular weight heparin in pregnancy; no oral direct factor Xa inhibitor while breastfeeding). https://pmc.ncbi.nlm.nih.gov/articles/PMC3278054/"},{num:8,text:"XARELTO (rivaroxaban) prescribing information, Janssen, DailyMed set id 10db92f9-2300-4a80-836b-673e1ae91610 (pregnancy and lactation). https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10db92f9-2300-4a80-836b-673e1ae91610"}];export{c as SUPERFICIAL_VEIN_THROMBOSIS_NODE_COUNT,a as SUPERFICIAL_VEIN_THROMBOSIS_NODES,d as SUPERFICIAL_VEIN_THROMBOSIS_MODULE_LABELS,b as SUPERFICIAL_VEIN_THROMBOSIS_CRITICAL_ACTIONS,e as SUPERFICIAL_VEIN_THROMBOSIS_CITATIONS};
