import"./shared-ak41wf4b.js";var i=[{text:"Potassium and a 12-lead ECG first",nodeId:"aki-start"},{text:"Look for obstruction: bladder scan, then kidney ultrasound",nodeId:"aki-obstruction"},{text:"Stop kidney-toxic drugs and have renal doses adjusted",nodeId:"aki-drugs"},{text:"Life-threatening potassium, acid or fluid problem: dialysis now",nodeId:"aki-dialysis"}],e=[{id:"aki-start",type:"info",module:1,title:"Acute Kidney Injury",body:`[Acute Kidney Injury Steps Summary](#/info/acute-kidney-injury-steps)

**First minutes**

• Vital signs, oxygen saturation, mental status
• Potassium, bicarbonate, urea, creatinine and a 12-lead ECG
• Look for shock, sepsis and pulmonary edema
• Bladder scan
• Find the baseline creatinine and the home medication list

AKI is a new rise in creatinine or low urine output. Find the cause. [1][2]`,citation:[1,2],next:"aki-emergency",summary:"Potassium and ECG first, then shock, lungs and bladder",safetyLevel:"critical"},{id:"aki-emergency",type:"question",module:1,title:"Is there an emergency now?",body:"Treat what can kill first. A patient with one of these needs treatment before the workup is finished. [1][2]",citation:[1,2],options:[{label:"High potassium or ECG changes",next:"aki-hyperk",urgency:"critical"},{label:"Pulmonary edema, severe acidosis or uremia",description:"Pericarditis or encephalopathy",next:"aki-dialysis",urgency:"critical"},{label:"None of these",next:"aki-confirm"}],summary:"Potassium, lungs, acid and uremia decide who cannot wait"},{id:"aki-hyperk",type:"info",module:1,title:"High Potassium",body:`**Treat now**

• [Hyperkalemia: ECG and treatment](#/tree/potassium/node/k-hyper-ecg)
• Already on dialysis: [Dialysis Emergencies](#/tree/hd-emergencies)

Call nephrology early. Potassium that does not respond to medical treatment is a reason for urgent dialysis. [2]`,citation:[2],next:"aki-confirm",summary:"Treat the potassium first and call nephrology if it will not come down",safetyLevel:"critical"},{id:"aki-confirm",type:"info",module:2,title:"Confirm and Stage",body:`**Any one of these is AKI** [1]

• Creatinine up 0.3 mg/dL or more within 48 hours
• Creatinine 1.5 times baseline or more, known or presumed within 7 days
• Urine under 0.5 mL/kg/h for 6 hours

**KDIGO stage** (use the worse of the two) [1]

| Stage | Creatinine | Urine output |
|---|---|---|
| 1 | 1.5-1.9 times baseline, or up 0.3 mg/dL | Under 0.5 mL/kg/h for 6-12 h |
| 2 | 2.0-2.9 times baseline | Under 0.5 mL/kg/h for 12 h or more |
| 3 | 3 times baseline, or 4.0 mg/dL or more, or dialysis started | Under 0.3 mL/kg/h for 24 h or more, or no urine for 12 h |

Stage it: [KDIGO Stage](#/calculator/aki-kdigo)`,citation:[1],next:"aki-obstruction",calculatorLinks:[{id:"aki-kdigo",label:"KDIGO AKI Stage"}],summary:"Compare with baseline and urine output, then stage it"},{id:"aki-obstruction",type:"question",module:2,title:"Is the urinary tract blocked?",body:`**Bladder scan first, then ultrasound of the kidneys** [2]

• Suspected infected, obstructed kidney: ultrasound immediately, within 6 hours
• No clear cause, or risk of obstruction: ultrasound within 24 hours
• Cause already clear: routine ultrasound is not needed`,citation:[2],options:[{label:"Retention or hydronephrosis",next:"aki-obstructed",urgency:"urgent"},{label:"Not blocked, or cause already clear",next:"aki-volume"}],summary:"Relieve a blocked bladder or kidney before anything else"},{id:"aki-obstructed",type:"info",module:3,title:"Relieve the Obstruction",body:`**Bladder:** catheter. [Urinary Retention](#/tree/urinary-retention)

**Kidney or ureter:** call urology. Call immediately for any of these [2]

• Infected, obstructed kidney
• Obstructed single kidney
• Both sides obstructed
• A complication of AKI caused by the obstruction

Nephrostomy or stent: as soon as possible, within 12 hours of diagnosis. [2]

Septic with a blocked kidney: antibiotics and drainage. [Sepsis](#/tree/sepsis)

[Gas in the kidney on CT](#/tree/adult-uti/node/uti-epn)`,citation:[2],next:"aki-drugs",summary:"Drain it; an infected blocked kidney needs urology now",safetyLevel:"warning"},{id:"aki-volume",type:"question",module:2,title:"What is the volume state?",body:"Judge from blood pressure, heart rate, losses, weight change, lungs, neck veins, edema and bedside ultrasound.",citation:[1],options:[{label:"Dry or underfilled",description:"Includes sepsis with hypotension",next:"aki-fluids",urgency:"urgent"},{label:"Overloaded",next:"aki-overload",urgency:"urgent"},{label:"Neither",next:"aki-urine"}],summary:"Give fluid only if the patient needs volume"},{id:"aki-fluids",type:"info",module:3,title:"Replace Volume",body:`• Use isotonic crystalloid, not albumin or starch, when there is no hemorrhagic shock [1]
• Give it in boluses and re-examine after each one
• Bleeding: give blood
• Shock that persists despite fluid: add a vasopressor [1]
• Do not use low-dose dopamine [1][2]
• Track urine output and recheck creatinine and potassium`,citation:[1,2],next:"aki-urine",summary:"Isotonic crystalloid in boluses, re-examine each time"},{id:"aki-overload",type:"info",module:3,title:"Volume Overload",body:`• No more fluid
• Loop diuretics treat overload or edema. They do not treat the kidney injury itself [1][2]
• Overload or pulmonary edema that does not respond: [urgent dialysis](#/node/aki-dialysis) [2]
• Cirrhosis: [Decompensated Cirrhosis](#/tree/decompensated-cirrhosis)`,citation:[1,2],next:"aki-urine",summary:"Diuretic for overload only; dialysis if it does not respond",safetyLevel:"warning"},{id:"aki-urine",type:"info",module:2,title:"Read the Urine",body:`**Dipstick every patient:** blood, protein, leukocytes, nitrites, glucose [2]

| Finding | Think of |
|---|---|
| Blood and protein, no infection or catheter injury | Glomerulonephritis: call nephrology |
| Muscle injury, long lie, dark urine | [Rhabdomyolysis](#/tree/rhabdomyolysis): check CK |
| Leukocytes, nitrites, fever | Infection, with or without obstruction |

**Call nephrology within 24 hours** for possible vasculitis, glomerulonephritis, interstitial nephritis or myeloma, or for no clear cause. [2]`,citation:[2],next:"aki-drugs",summary:"Blood plus protein without another reason means call nephrology"},{id:"aki-drugs",type:"info",module:3,title:"Drugs and Contrast",body:`**Stop or hold** [1][2]

• NSAIDs, including over the counter
• ACE inhibitors and ARBs, especially with vomiting, diarrhea or sepsis
• Diuretics, unless overloaded
• Aminoglycosides, unless there is no suitable alternative
• Metformin: contraindicated with eGFR under 30 or metabolic acidosis [5]

**Redose** every renally cleared drug with pharmacy. [2] Estimated GFR is inaccurate while creatinine is changing, so read [CrCl](#/calculator/crcl-cockcroft-gault) with caution. [1]

**Contrast:** do not delay an emergency scan when waiting is the bigger risk. [2]`,citation:[1,2,5],next:"aki-special",summary:"Stop NSAIDs, ACE inhibitors, ARBs and other kidney-toxic drugs"},{id:"aki-special",type:"info",module:4,title:"Special Groups",body:`• **On dialysis:** [Dialysis Emergencies](#/tree/hd-emergencies)
• **Kidney transplant:** call the transplant nephrologist [2]
• **CKD stage 4 or 5:** call nephrology [2]
• **CKD:** a rise in creatinine may be AKI, not progression [2]
• **Children:** low urine for more than 8 hours, or a 25% fall in eGFR within 7 days, also counts [2]. Stage 3 includes eGFR under 35 [1]
• **Cirrhosis:** [Decompensated Cirrhosis](#/tree/decompensated-cirrhosis)`,citation:[1,2],next:"aki-dispo",summary:"Transplant, dialysis, advanced CKD and children need their own plan"},{id:"aki-dialysis",type:"result",module:5,title:"Does This Patient Need Dialysis?",body:`**Call now if any of these does not respond to medical treatment** [2]

| Problem | Look for |
|---|---|
| Potassium | High level or ECG changes |
| Acid | Metabolic acidosis |
| Uremia | Pericarditis, encephalopathy |
| Fluid | Overload or pulmonary edema |

Start dialysis emergently for life-threatening changes in fluid, electrolytes or acid-base balance. Do not decide on one urea or creatinine value. [1][2]

**Without those, waiting is safe in many ICU patients.** Starting early did not lower mortality. [3][4] One trial started for severe hyperkalemia, acidosis, pulmonary edema, urea nitrogen over 112 mg/dL or oliguria over 72 hours. [3]

High potassium: [treat while you call](#/tree/potassium/node/k-hyper-ecg).`,recommendation:"Call nephrology or critical care now for potassium, acidosis, uremia or fluid overload that medical treatment does not fix.",citation:[1,2,3,4],confidence:"definitive",safetyLevel:"critical"},{id:"aki-dispo",type:"question",module:5,title:"Admit or go home?",body:`**Nephrology within 24 hours** [2]

• Stage 3
• No clear cause, or poor response to treatment
• A complication of AKI
• Possible vasculitis, glomerulonephritis, interstitial nephritis or myeloma
• Kidney transplant, or CKD stage 4 or 5`,citation:[2],options:[{label:"Any of those, stage 2, or cause not corrected",next:"aki-admit",urgency:"urgent"},{label:"Stage 1, clear cause, already improving",next:"aki-home"}],summary:"Stage, cause and response to treatment set the level of care"},{id:"aki-admit",type:"result",module:5,title:"Admit",body:`**ICU** for shock, dangerous potassium, pulmonary edema, severe acidosis or urgent dialysis.

**Orders**

1. Creatinine, potassium and bicarbonate repeated, at least daily [2]
2. Hourly or strict urine output, daily weight
3. Held drugs listed, doses adjusted
4. Nephrology consult for the reasons above [2]`,recommendation:"Admit, follow creatinine and urine output, and consult nephrology for stage 3, unclear cause or complications.",citation:[1,2],confidence:"recommended"},{id:"aki-home",type:"result",module:5,title:"Home With Follow-Up",body:`**Only if all are true**

• Stage 1 with a clear cause that is corrected
• Creatinine falling, potassium normal, making urine
• Drinking well and not overloaded or obstructed
• No reason above to call nephrology

**Before discharge**

• Name who repeats creatinine and potassium, and when [2]
• List the drugs to hold and who restarts them
• No NSAIDs [2]
• Kidney check at 3 months [1]

**Return** for little or no urine, breathlessness, swelling, confusion, chest pain, weakness, or vomiting that stops fluids.`,recommendation:"Discharge only with a corrected cause, falling creatinine and a named repeat blood test.",citation:[1,2],confidence:"consider"}],n=e.length,t=["Danger","Confirm","Treat","Special Groups","Disposition"],o=[{num:1,text:"KDIGO Acute Kidney Injury Work Group. KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012;2(1):1-138. https://kdigo.org/wp-content/uploads/2016/10/KDIGO-2012-AKI-Guideline-English.pdf"},{num:2,text:"National Institute for Health and Care Excellence. Acute kidney injury: prevention, detection and management. NICE guideline NG148. 2019, updated 2024. https://www.nice.org.uk/guidance/ng148"},{num:3,text:"Gaudry S, Hajage D, Schortgen F, et al. Initiation strategies for renal-replacement therapy in the intensive care unit. N Engl J Med. 2016;375(2):122-133. https://pubmed.ncbi.nlm.nih.gov/27181456/"},{num:4,text:"STARRT-AKI Investigators. Timing of initiation of renal-replacement therapy in acute kidney injury. N Engl J Med. 2020;383(3):240-251. https://pubmed.ncbi.nlm.nih.gov/32668114/"},{num:5,text:"Sitagliptin and metformin hydrochloride prescribing information, contraindications. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0098dec4-f0e5-45d5-8aa4-5d0faf9ab142"}];export{n as ACUTE_KIDNEY_INJURY_NODE_COUNT,e as ACUTE_KIDNEY_INJURY_NODES,t as ACUTE_KIDNEY_INJURY_MODULE_LABELS,i as ACUTE_KIDNEY_INJURY_CRITICAL_ACTIONS,o as ACUTE_KIDNEY_INJURY_CITATIONS};
