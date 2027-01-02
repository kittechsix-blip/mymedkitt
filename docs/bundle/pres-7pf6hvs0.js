import"./shared-5v15kf1h.js";var n=[{text:"Get an MRI: a normal CT does not exclude PRES",nodeId:"pres-imaging"},{text:"Exclude basilar stroke before lowering pressure",nodeId:"pres-mimics"},{text:"Treat seizures and get an EEG if not waking",nodeId:"pres-seizure"},{text:"Find and remove the trigger",nodeId:"pres-trigger"}],e=[{id:"pres-start",type:"info",module:1,title:"PRES (Posterior Reversible Encephalopathy)",body:`[PRES Steps Summary](#/info/pres-steps)

**Think of it** with headache, seizure, confusion or vision loss in both eyes, especially with a high or abruptly rising blood pressure, kidney disease, pregnancy or delivery, transplant drugs or chemotherapy. [1][2]

**First minutes**

• Glucose, oxygen saturation, full vital signs, repeat blood pressure
• Examine visual fields, eye movements, speech, limbs and coordination
• Seizing now: [Status Epilepticus](#/tree/status-epilepticus)
• Pregnant or recently delivered: [Eclampsia](#/tree/eclampsia)
• Sudden deficit, double vision or coma: rule out [basilar stroke](#/tree/basilar-occlusion) first

Blood pressure need not be extreme. Across 113 patients the peak systolic ranged from 160 to 268 mm Hg. [2]`,citation:[1,2],next:"pres-imaging",summary:"Headache, seizure, confusion or cortical vision loss: check pressure, glucose and pregnancy, then image",safetyLevel:"critical"},{id:"pres-imaging",type:"info",module:1,title:"MRI",body:`**Get an MRI of the brain** with FLAIR, diffusion with ADC map, and blood-sensitive sequences.

**A normal CT does not exclude PRES.** In 20 children and young adults with PRES after stem cell transplant, the first CT made the diagnosis in 8. [8]

• CT first is still right to look for hemorrhage
• Typical: edema of the parieto-occipital white matter, usually both sides [2][6]
• Vasogenic edema has a high ADC. Bright diffusion signal with a normal or low ADC can mean infarction is developing [7]

**Atypical pictures are common** and do not rule it out [3][4]

| Region or finding | Frequency in 76 patients [3] |
|---|---|
| Parieto-occipital | 98.7% |
| Posterior frontal | 78.9% |
| Temporal | 68.4% |
| Cerebellum | 34.2% |
| Thalamus | 30.3% |
| Brainstem | 18.4% |
| Basal ganglia | 11.8% |
| Restricted diffusion | 17.3% |
| Hemorrhage | 17.1% |`,citation:[2,3,4,6,7,8],next:"pres-mimics",summary:"Order MRI; a normal CT does not exclude PRES"},{id:"pres-mimics",type:"info",module:1,title:"Rule Out the Look-Alikes",body:`**Check each of these before you settle on PRES.**

| Look-alike | What points to it | Next test |
|---|---|---|
| Basilar or posterior stroke | Sudden onset, double vision, crossed signs, coma | CT angiogram head and neck |
| Venous sinus thrombosis | Headache, seizure, pregnancy or clotting risk [12] | CT or MR venogram |
| Vasoconstriction syndrome | Thunderclap headache [11] | Angiography |
| Encephalitis | Fever, subacute confusion, CSF inflammation [13] | LP, EEG, MRI |

• [Basilar & Posterior Circulation Stroke](#/tree/basilar-occlusion)
• [Meningitis](#/tree/meningitis) and [Autoimmune Encephalitis](#/tree/autoimmune-encephalitis)
• Thunderclap headache or sulcal blood: [Subarachnoid Hemorrhage](#/tree/sah)

Vasoconstriction syndrome can occur with PRES, including after delivery. [9] Onset was thunderclap in 85% of 139 patients, and first CT or MRI was normal in 55%. [11]`,citation:[9,11,12,13],next:"pres-bp",summary:"Exclude basilar stroke, sinus thrombosis, vasoconstriction syndrome and encephalitis"},{id:"pres-bp",type:"info",module:2,title:"Blood Pressure",body:`**Lower a high pressure in a controlled way** with an IV drug you can titrate, and repeat the neurologic exam as it falls.

Lower the systolic pressure by no more than 25% in the first hour, then bring it down gradually over 24 to 48 hours. PRES is not one of the conditions that gets a systolic under 140 in the first hour. [14]

• Drug choice: [Hypertensive Emergency](#/tree/hypertensive-emergency-adult/node/hypertensive-emergency-adult-first-hour)
• Calculator: [BP target](#/calculator/htne-bp-target)
• Nicardipine, clevidipine or labetalol
• Pregnant or postpartum: use the [pregnancy thresholds](#/tree/hypertensive-emergency-adult/node/hypertensive-emergency-adult-pregnancy)

**Ischemic stroke not yet excluded:** do not use this plan. Follow [Acute Ischemic Stroke](#/tree/stroke).

The original patients were treated with antihypertensives and withdrawal or reduction of immunosuppressants. [1] No trial has set a pressure target specific to PRES.`,citation:[1,14],next:"pres-seizure",summary:"No more than 25% systolic drop in the first hour; exclude ischemic stroke first",safetyLevel:"warning"},{id:"pres-seizure",type:"info",module:2,title:"Seizures",body:`**Expect seizures.** They were present in 74% of 120 episodes in one series and 87% of 38 in another. [2][4]

• Benzodiazepine first, then a second-line drug: [Status Epilepticus](#/tree/status-epilepticus)
• Status epilepticus occurred in 31 of 70 ICU patients with severe PRES [6]
• Persisting confusion: get an EEG for nonconvulsive status
• Pregnant or postpartum: magnesium, not an antiseizure drug alone. [Eclampsia](#/tree/eclampsia/node/eclampsia-mag-loading)
• Protect the airway if consciousness stays depressed`,citation:[2,4,6],next:"pres-trigger",summary:"Treat seizures at once; get an EEG if the patient does not wake",safetyLevel:"warning"},{id:"pres-trigger",type:"question",module:2,title:"What is the trigger?",body:`**Find it and remove it.** In severe PRES, a longer time to control the cause was associated with worse recovery at 90 days (odds ratio 3.3). [6]

Check pregnancy test, creatinine, electrolytes with magnesium, glucose, platelets, coagulation, drug list and drug levels.`,citation:[1,2,6],options:[{label:"Pregnant or recently delivered",next:"pres-preg",urgency:"critical"},{label:"Immunosuppressant or chemotherapy",next:"pres-drug",urgency:"urgent"},{label:"Hypertension, kidney, autoimmune disease or sepsis",next:"pres-medical",urgency:"urgent"},{label:"No cause found yet",next:"pres-medical"}],summary:"Delay in controlling the cause is associated with worse recovery"},{id:"pres-preg",type:"info",module:2,title:"Preeclampsia and Eclampsia",body:`**Treat this as preeclampsia or eclampsia.** Call obstetrics now.

• Magnesium and delivery planning: [Eclampsia](#/tree/eclampsia)
• Severe-range pressure: [Hypertension in Pregnancy](#/tree/htn-pregnancy)

**Pressure can be lower than you expect.** At one center, all 7 imaged women with eclampsia had PRES changes and only 2 had a systolic above 180 mm Hg. [10]

**Look for stroke.** Of 27 patients with pregnancy-associated PRES or vasoconstriction syndrome, 40.7% had a stroke, mostly hemorrhagic. [9]`,citation:[9,10],next:"pres-complications",summary:"Magnesium, pressure control and obstetrics now",safetyLevel:"critical"},{id:"pres-drug",type:"info",module:2,title:"Drug Trigger",body:`**Common culprits:** calcineurin inhibitors such as tacrolimus and cyclosporine, other immunosuppressants, interferon and cytotoxic chemotherapy. [1][2]

• Stop or reduce the drug [1], with the transplant or oncology team the same day
• Do not stop an anti-rejection drug without a replacement plan from that team
• Send a drug level and magnesium
• Treat the pressure as well
• [Transplant Drug Effects](#/tree/transplant-drug-side-effects)

After allogeneic marrow transplant, hemorrhage was more frequent than after solid organ transplant. [5]`,citation:[1,2,5],next:"pres-complications",summary:"Stop or reduce the drug with the transplant or oncology team",safetyLevel:"warning"},{id:"pres-medical",type:"info",module:2,title:"Medical Trigger",body:`**Treat each cause you find.** In 113 patients the leading associations were hypertension (61%), cytotoxic drugs (19%), sepsis (8%) and preeclampsia or eclampsia (6%); 45% had autoimmune disease. [2]

• Kidney failure or missed dialysis: nephrology for dialysis. [Potassium](#/tree/potassium) if potassium is high
• Sepsis: cultures, antibiotics and source control. [Sepsis](#/tree/sepsis)
• Lupus or other autoimmune flare: rheumatology
• Recent contrast reaction and alcohol withdrawal have been reported as causes [3]

No cause found: recheck the drug list and pregnancy test, and reopen the [look-alikes](#/node/pres-mimics).`,citation:[2,3],next:"pres-complications",summary:"Hypertension, kidney disease, autoimmune disease and sepsis: treat what you find"},{id:"pres-complications",type:"info",module:3,title:"Bleeding and Infarction",body:`**PRES is not always reversible.**

• Hemorrhage occurred in 23 of 151 patients (15.2%): small bleeds, sulcal subarachnoid blood or hematoma [5]
• Bleeding was more frequent with therapeutic anticoagulation and did not track with blood pressure [5]
• Permanent injury foci were seen in 26% in one series [4]

**If there is blood**

• Review and usually reverse anticoagulation: [Intracerebral Hemorrhage](#/tree/ich)
• Neurosurgery for hematoma, mass effect or hydrocephalus

**Worse exam:** repeat imaging. Posterior fossa edema can compress the brainstem and block CSF flow.`,citation:[4,5],next:"pres-dispo",summary:"Look for hemorrhage and infarction; repeat imaging if the exam worsens",safetyLevel:"warning"},{id:"pres-dispo",type:"question",module:4,title:"Where does this patient go?",body:"Admit every patient with new PRES.",citation:[4,6],options:[{label:"ICU: seizure, depressed consciousness, infusion, bleeding or brainstem edema",next:"pres-icu",urgency:"critical"},{label:"Awake, no seizure, pressure controlled",next:"pres-ward",urgency:"urgent"}],summary:"Admit all; ICU for seizure, coma, infusion, bleeding or brainstem edema"},{id:"pres-icu",type:"result",module:4,title:"Admit to ICU",body:`• Arterial line if on a continuous antihypertensive
• Frequent neurologic checks and seizure monitoring
• Continue to remove the trigger
• Repeat MRI to confirm resolution

In 70 ICU patients with severe PRES, 16% had died and 56% had a good recovery at 90 days. [6]`,recommendation:"Admit to the ICU for seizure or status epilepticus, depressed consciousness, antihypertensive infusion, hemorrhage or brainstem edema.",citation:[6],confidence:"recommended",safetyLevel:"critical"},{id:"pres-ward",type:"result",module:4,title:"Admit to a Monitored Bed",body:`• Neurology consult
• Neurologic checks and frequent blood pressure
• Seizure precautions
• Repeat MRI to confirm resolution

Symptoms resolved after a mean of 5.3 days in 36 patients. [4] A patient who does not improve needs the diagnosis reviewed.`,recommendation:"Admit to a monitored bed with neurology, blood pressure control and removal of the trigger. Move to the ICU for seizure or decline.",citation:[4],confidence:"recommended"}],t=e.length,i=["Recognize","Treat","Complications","Disposition"],o=[{num:1,text:"Hinchey J, Chaves C, Appignani B, et al. A reversible posterior leukoencephalopathy syndrome. N Engl J Med. 1996;334(8):494-500. https://pubmed.ncbi.nlm.nih.gov/8559202/"},{num:2,text:"Fugate JE, Claassen DO, Cloft HJ, et al. Posterior reversible encephalopathy syndrome: associated clinical and radiologic findings. Mayo Clin Proc. 2010;85(5):427-432. https://pubmed.ncbi.nlm.nih.gov/20435835/"},{num:3,text:"McKinney AM, Short J, Truwit CL, et al. Posterior reversible encephalopathy syndrome: incidence of atypical regions of involvement and imaging findings. AJR Am J Roentgenol. 2007;189(4):904-912. https://pubmed.ncbi.nlm.nih.gov/17885064/"},{num:4,text:"Lee VH, Wijdicks EF, Manno EM, Rabinstein AA. Clinical spectrum of reversible posterior leukoencephalopathy syndrome. Arch Neurol. 2008;65(2):205-210. https://pubmed.ncbi.nlm.nih.gov/18268188/"},{num:5,text:"Hefzy HM, Bartynski WS, Boardman JF, Lacomis D. Hemorrhage in posterior reversible encephalopathy syndrome: imaging and clinical features. AJNR Am J Neuroradiol. 2009;30(7):1371-1379. https://pubmed.ncbi.nlm.nih.gov/19386731/"},{num:6,text:"Legriel S, Schraub O, Azoulay E, et al. Determinants of recovery from severe posterior reversible encephalopathy syndrome. PLoS One. 2012;7(9):e44534. https://pubmed.ncbi.nlm.nih.gov/23024751/"},{num:7,text:"Covarrubias DJ, Luetmer PH, Campeau NG. Posterior reversible encephalopathy syndrome: prognostic utility of quantitative diffusion-weighted MR images. AJNR Am J Neuroradiol. 2002;23(6):1038-1048. https://pubmed.ncbi.nlm.nih.gov/12063238/"},{num:8,text:"Dandoy CE, Linscott LL, Davies SM, et al. Clinical utility of computed tomography and magnetic resonance imaging for diagnosis of posterior reversible encephalopathy syndrome after stem cell transplantation in children and adolescents. Biol Blood Marrow Transplant. 2015;21(11):2028-2032. https://pubmed.ncbi.nlm.nih.gov/26226408/"},{num:9,text:"Vest T, Verho L, Rantanen K, et al. A population-based study of posterior reversible encephalopathy syndrome and reversible cerebral vasoconstriction syndrome during pregnancy and puerperium. Eur J Neurol. 2026;33(5):e70615. https://pubmed.ncbi.nlm.nih.gov/42059197/"},{num:10,text:"Wagner SJ, Acquah LA, Lindell EP, et al. Posterior reversible encephalopathy syndrome and eclampsia: pressing the case for more aggressive blood pressure control. Mayo Clin Proc. 2011;86(9):851-856. https://pubmed.ncbi.nlm.nih.gov/21878596/"},{num:11,text:"Singhal AB, Hajj-Ali RA, Topcuoglu MA, et al. Reversible cerebral vasoconstriction syndromes: analysis of 139 cases. Arch Neurol. 2011;68(8):1005-1012. https://pubmed.ncbi.nlm.nih.gov/21482916/"},{num:12,text:"Saposnik G, Bushnell C, Coutinho JM, et al. Diagnosis and management of cerebral venous thrombosis: a scientific statement from the American Heart Association. Stroke. 2024;55(3):e77-e90. https://pubmed.ncbi.nlm.nih.gov/38284265/"},{num:13,text:"Venkatesan A, Tunkel AR, Bloch KC, et al. Case definitions, diagnostic algorithms, and priorities in encephalitis: consensus statement of the International Encephalitis Consortium. Clin Infect Dis. 2013;57(8):1114-1128. https://pubmed.ncbi.nlm.nih.gov/23861361/"},{num:14,text:"2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation and Management of High Blood Pressure in Adults. Hypertension. 2025. Section 6.2, Hypertensive Emergencies and Severe Hypertension in Nonpregnant and Nonstroke Patients. https://www.ahajournals.org/doi/10.1161/HYP.0000000000000249"}];export{t as PRES_NODE_COUNT,e as PRES_NODES,i as PRES_MODULE_LABELS,n as PRES_CRITICAL_ACTIONS,o as PRES_CITATIONS};
