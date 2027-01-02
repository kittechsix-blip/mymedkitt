import"./shared-bhdkw3cb.js";var t=[{text:"A low NIHSS does not exclude posterior stroke",nodeId:"bao-start"},{text:"CT angiogram head and neck now",nodeId:"bao-imaging"},{text:"Call the thrombectomy center for every basilar occlusion",nodeId:"bao-evt"},{text:"Cerebellar infarct with falling consciousness: neurosurgery now",nodeId:"bao-cerebellar"}],e=[{id:"bao-start",type:"info",module:1,title:"Basilar & Posterior Circulation Stroke",body:`[Basilar Stroke Steps Summary](#/info/basilar-occlusion-steps)

**Call a stroke alert** for any of these

• Sudden coma or falling level of consciousness
• Double vision, gaze palsy, skew or new nystagmus
• Vision lost in the same half of both eyes, or in both eyes
• Crossed signs: cranial nerve on one side, weakness on the other
• Jerking or posturing that looks like seizure [8]
• Dizziness with dysarthria, dysphagia, limb or gait ataxia, or weakness

**First minutes:** airway, glucose, last known well, anticoagulant history, then CT and CT angiogram.

**A low NIHSS does not exclude it.** The scale underrates posterior strokes [14], and infarcts occur with a score of 0, often with truncal ataxia. [7] Walk the patient if safe.

In 407 patients with posterior circulation ischemia, common symptoms were dizziness (47%), limb weakness (41%), dysarthria (31%), headache (28%) and nausea or vomiting (27%). [6]`,citation:[6,7,8,14],next:"bao-imaging",summary:"Sudden coma, double vision, crossed signs or ataxia: stroke alert, even with a low NIHSS",safetyLevel:"critical"},{id:"bao-imaging",type:"info",module:1,title:"CT Angiogram Now",body:`**Non-contrast CT, then CT angiogram of head and neck, without waiting.**

• CT excludes hemorrhage. It does not exclude basilar occlusion
• A bright (hyperdense) basilar artery supports it: visual reading was 81% sensitive and 91% specific in 102 suspected cases [9]
• [NIHSS](#/calculator/nihss): record it, but do not let a low score stop the angiogram
• Record the early ischemic change score of the posterior circulation (pc-ASPECTS, 10 is normal) [5]

**Early MRI can miss it.** In acute continuous vertigo, the first diffusion MRI was falsely negative in 12% of strokes within 48 hours. [10] Isolated vertigo: [Vertigo](#/tree/vertigo)

**CT angiogram normal but the deficit persists:** get MRI and keep the stroke pathway open.

Neck pain, trauma or a young patient: [Cervical Artery Dissection](#/tree/cervical-artery-dissection)`,citation:[5,9,10],next:"bao-result",summary:"CT then CT angiogram head and neck; a clean CT does not exclude occlusion",safetyLevel:"critical"},{id:"bao-result",type:"question",module:1,title:"What does imaging show?",body:"Hemorrhage goes to [Intracerebral Hemorrhage](#/tree/ich). No occlusion and no infarct: other causes of a focal deficit and [Acute Ischemic Stroke](#/tree/stroke).",citation:[5],options:[{label:"Basilar (or both vertebral) occlusion",next:"bao-ivt",urgency:"critical"},{label:"Cerebellar infarct",next:"bao-cerebellar",urgency:"critical"},{label:"Occipital or posterior cerebral infarct, or hemianopia",next:"bao-occipital",urgency:"urgent"}],summary:"Basilar occlusion, cerebellar infarct and occipital infarct are managed differently"},{id:"bao-ivt",type:"info",module:2,title:"Thrombolysis",body:`**Give IV thrombolysis to an eligible patient. Do not hold it while arranging thrombectomy.** [5]

• Eligibility, contraindications, pressure limits and dosing: [Stroke eligibility](#/tree/stroke/node/stroke-ivt-check)
• [Tenecteplase](#/drug/tenecteplase/stroke) or [Alteplase](#/drug/alteplase/stroke)
• European guidance suggests thrombolysis plus thrombectomy over thrombectomy alone when not contraindicated [5]

**Later than 4.5 hours:** European expert consensus (not trial evidence) suggests thrombolysis up to 24 hours from last known well when there is no contraindication other than time and no extensive posterior ischemic change. [5] This is wider than the usual 4.5-hour limit. Decide with the stroke neurologist.`,citation:[5],next:"bao-evt",summary:"Treat eligible patients at once; ask neurology about late treatment",safetyLevel:"critical"},{id:"bao-evt",type:"question",module:2,title:"Thrombectomy: how severe is the stroke?",body:`**Call the thrombectomy center for every basilar occlusion.** The specialist decides.

| Trial | Time from onset | Good outcome (mRS 0-3), thrombectomy vs medical | Deaths at 90 days |
|---|---|---|---|
| ATTENTION [1] | Within 12 h | 46% vs 23% | 37% vs 55% |
| BAOCHE [2] | 6 to 24 h | 46% vs 24% | 31% vs 42% |
| BEST [3] | Within 8 h | 42% vs 32%, not significant | 33% vs 38% |
| BASICS [4] | Within 6 h | 44.2% vs 37.7%, not significant | 38.3% vs 43.2% |

Symptomatic brain hemorrhage was more frequent with thrombectomy. [1][2][4] ATTENTION enrolled NIHSS 10 or more with pc-ASPECTS 6 or more, or 8 or more at age 80 and over. [5]`,citation:[1,2,3,4,5],options:[{label:"NIHSS 10 or more, limited early ischemic change",next:"bao-evt-yes",urgency:"critical"},{label:"NIHSS under 10, or extensive brainstem ischemia",next:"bao-evt-select",urgency:"urgent"}],summary:"Within 24 hours, NIHSS 10 or more without extensive ischemia favors clot removal"},{id:"bao-evt-yes",type:"info",module:2,title:"Send for Clot Removal",body:`**European guidance suggests thrombectomy plus medical therapy up to 24 hours from last known well** for NIHSS 10 or more (very low certainty). [5]

• Activate neurointervention or transfer now
• Start thrombolysis first if eligible; do not wait to see if it works [5]
• Send images and last known well time with the patient
• Pressure after treatment and antithrombotics: [Post-treatment care](#/tree/stroke/node/stroke-post-treatment)

The trials were mostly in Asian patients, with much intracranial atherosclerosis and limited thrombolysis use in the medical arm. [5]`,citation:[1,2,5],next:"bao-airway",summary:"Activate thrombectomy or transfer now",safetyLevel:"critical"},{id:"bao-evt-select",type:"info",module:2,title:"Mild Deficit or Extensive Ischemia",body:`**Still discuss with the stroke and thrombectomy team.**

**NIHSS under 10:** European guidance found no evidence to prefer thrombectomy, and medical therapy appeared safer. [5] The NIHSS underrates posterior strokes: adding 5 points for abnormal cough, 4 for dysphagia and 3 for gait or trunk ataxia predicted outcome better. [14] Recheck the exam often.

**pc-ASPECTS 0 to 6:** evidence is insufficient. Weigh age, frailty and prior disability. With very extensive bilateral or brainstem injury, most of the panel suggested no reperfusion. [5]

**Any worsening:** repeat the CT angiogram and call the thrombectomy team back.`,citation:[5,14],next:"bao-airway",summary:"Discuss anyway; re-examine often and escalate if worse",safetyLevel:"warning"},{id:"bao-airway",type:"info",module:2,title:"Airway, Coma, Seizure-Like Movements",body:`**Airway:** intubate for loss of airway protection or hypoventilation. First record eye movements and motor exam if it does not delay. Do not let intubation delay reperfusion.

**Locked-in:** before calling it coma, ask the patient to look up, look down and blink. A patient who obeys is awake. Explain every procedure, treat pain, set up eye communication and watch the lungs. [15]

**Jerking or posturing:** in 14 reported cases of basilar occlusion with convulsive movements, all had impaired consciousness and 11 began with the movements. [8] Get the CT angiogram while you treat the movements. [Status Epilepticus](#/tree/status-epilepticus/node/se-bao-mimicker)

**Blood pressure:** follow the stroke limits, which differ before and after reperfusion. [Stroke pressure rules](#/tree/hypertensive-emergency-adult/node/hypertensive-emergency-adult-exc-ischemic-stroke)`,citation:[8,15],next:"bao-dispo",summary:"Protect the airway, check for locked-in state, do not mistake jerking for seizure alone",safetyLevel:"warning"},{id:"bao-occipital",type:"info",module:3,title:"Occipital Stroke",body:`**Loss of the same half-field in both eyes is a stroke until proven otherwise.** Test fields by confrontation in every patient with blurred vision.

• Bilateral occipital infarcts can look like confusion or functional blindness; pupils react normally
• **Treat within the time limit if the deficit is disabling.** [Stroke eligibility](#/tree/stroke/node/stroke-ivt-check)
• In a registry of 72 patients with isolated hemianopia given thrombolysis, 56% improved within 7 days and 26% recovered fully. There was no control group. [12]
• CT angiogram head and neck for the source
• Headache, seizure or high pressure with edema rather than infarct: [PRES](#/tree/pres)
• One eye only: [Amaurosis Fugax](#/tree/amaurosis-fugax)

**No driving** until vision is formally tested and cleared under local licensing rules.`,citation:[12],next:"bao-dispo",summary:"Hemianopia can be disabling: assess for thrombolysis and image the vessels",safetyLevel:"warning"},{id:"bao-cerebellar",type:"info",module:3,title:"Cerebellar Stroke and Swelling",body:`**Watch for swelling.** A falling level of consciousness means brainstem compression; early loss of corneal reflexes and small pupils can appear. [11]

• Neurosurgery consult early
• Neuro ICU or stroke unit with frequent checks [11]
• **Deterioration:** suboccipital craniectomy with dural expansion [11]
• **Hydrocephalus:** a ventricular drain goes with suboccipital decompression, not alone, because of upward herniation [11]
• Repeat CT for any change

Surgery after cerebellar infarction leads to an acceptable functional outcome in most patients. [11] Also check the basilar artery on the angiogram.`,citation:[11],next:"bao-dispo",summary:"A drop in consciousness means brainstem compression: neurosurgery now",safetyLevel:"critical"},{id:"bao-dispo",type:"question",module:4,title:"Where does this patient go?",body:"No posterior stroke patient goes home from the first evaluation.",citation:[5,11],options:[{label:"Needs thrombectomy or neurosurgery not available here",next:"bao-transfer",urgency:"critical"},{label:"Treated, unstable, airway concern or cerebellar swelling",next:"bao-icu",urgency:"critical"},{label:"Stable posterior stroke, no reperfusion",next:"bao-admit",urgency:"urgent"}],summary:"Transfer, ICU or stroke unit"},{id:"bao-transfer",type:"result",module:4,title:"Transfer Now",body:`• Call the receiving stroke center before final reports
• Start thrombolysis before departure if eligible [5]
• Send images, last known well, NIHSS and drugs given
• Secure the airway before transport if protection is doubtful`,recommendation:"Transfer at once to a center with thrombectomy and neurosurgery. Give thrombolysis first if eligible; do not wait for improvement.",citation:[5],confidence:"recommended",safetyLevel:"critical"},{id:"bao-icu",type:"result",module:4,title:"Admit to Neuro ICU",body:`• Frequent neurologic checks, especially level of consciousness and pupils
• Stroke pressure limits
• Repeat imaging for any decline
• Swallow screen before anything by mouth

In BASICS registry patients treated for basilar occlusion, 68% had a poor outcome at 1 month, so talk with family early. [13]`,recommendation:"Admit to a neuro ICU after reperfusion therapy, with airway compromise, depressed consciousness or cerebellar swelling.",citation:[11,13],confidence:"recommended",safetyLevel:"critical"},{id:"bao-admit",type:"result",module:4,title:"Admit to Stroke Unit",body:`• Neurologic checks; escalate any decline at once
• Swallow screen, telemetry, stroke mechanism workup
• Antithrombotic timing and prevention: [Stroke](#/tree/stroke/node/stroke-etiology)
• Vision or gait deficit: therapy before discharge and no driving until cleared`,recommendation:"Admit to a stroke unit. Return to the thrombectomy team at once for any neurologic decline.",citation:[5,13],confidence:"recommended"}],o=e.length,i=["Recognize","Reperfuse","Other Territories","Disposition"],n=[{num:1,text:"Tao C, Nogueira RG, Zhu Y, et al. Trial of endovascular treatment of acute basilar-artery occlusion. N Engl J Med. 2022;387(15):1361-1372. https://pubmed.ncbi.nlm.nih.gov/36239644/"},{num:2,text:"Jovin TG, Li C, Wu L, et al. Trial of thrombectomy 6 to 24 hours after stroke due to basilar-artery occlusion. N Engl J Med. 2022;387(15):1373-1384. https://pubmed.ncbi.nlm.nih.gov/36239645/"},{num:3,text:"Liu X, Dai Q, Ye R, et al. Endovascular treatment versus standard medical treatment for vertebrobasilar artery occlusion (BEST). Lancet Neurol. 2020;19(2):115-122. https://pubmed.ncbi.nlm.nih.gov/31831388/"},{num:4,text:"Langezaal LCM, van der Hoeven EJRJ, Mont'Alverne FJA, et al. Endovascular therapy for stroke due to basilar-artery occlusion. N Engl J Med. 2021;384(20):1910-1920. https://pubmed.ncbi.nlm.nih.gov/34010530/"},{num:5,text:"Strbian D, Tsivgoulis G, Ospel J, et al. European Stroke Organisation (ESO) and European Society for Minimally Invasive Neurological Therapy (ESMINT) guideline on acute management of basilar artery occlusion. 2024. https://pubmed.ncbi.nlm.nih.gov/39043395/"},{num:6,text:"Searls DE, Pazdera L, Korbel E, et al. Symptoms and signs of posterior circulation ischemia in the New England Medical Center Posterior Circulation Registry. Arch Neurol. 2012;69(3):346-351. https://pubmed.ncbi.nlm.nih.gov/22083796/"},{num:7,text:"Martin-Schild S, Albright KC, Tanksley J, et al. Zero on the NIHSS does not equal the absence of stroke. Ann Emerg Med. 2011;57(1):42-45. https://pubmed.ncbi.nlm.nih.gov/20828876/"},{num:8,text:"Zhang D, Chen Y, Hao Y, et al. Acute basilar artery occlusion presenting with convulsive movements: a systematic review. Front Neurol. 2021;12:803618. https://pubmed.ncbi.nlm.nih.gov/35069431/"},{num:9,text:"Ernst M, Romero JM, Buhk JH, et al. Sensitivity of hyperdense basilar artery sign on non-enhanced computed tomography. PLoS One. 2015;10(10):e0141096. https://pubmed.ncbi.nlm.nih.gov/26479718/"},{num:10,text:"Kattah JC, Talkad AV, Wang DZ, et al. HINTS to diagnose stroke in the acute vestibular syndrome. Stroke. 2009;40(11):3504-3510. https://pubmed.ncbi.nlm.nih.gov/19762709/"},{num:11,text:"Wijdicks EF, Sheth KN, Carter BS, et al. Recommendations for the management of cerebral and cerebellar infarction with swelling: a statement from the American Heart Association/American Stroke Association. Stroke. 2014;45(4):1222-1238. https://pubmed.ncbi.nlm.nih.gov/24481970/"},{num:12,text:"Strbian D, Ahmed N, Wahlgren N, et al. Intravenous thrombolysis in ischemic stroke patients with isolated homonymous hemianopia: analysis of SITS-ISTR. Stroke. 2012;43(10):2695-2698. https://pubmed.ncbi.nlm.nih.gov/22811459/"},{num:13,text:"Schonewille WJ, Wijman CA, Michel P, et al. Treatment and outcomes of acute basilar artery occlusion in the Basilar Artery International Cooperation Study (BASICS): a prospective registry study. Lancet Neurol. 2009;8(8):724-730. https://pubmed.ncbi.nlm.nih.gov/19577962/"},{num:14,text:"Alemseged F, Rocco A, Arba F, et al. Posterior National Institutes of Health Stroke Scale improves prognostic accuracy in posterior circulation stroke. Stroke. 2022;53(4):1247-1255. https://pubmed.ncbi.nlm.nih.gov/34905944/"},{num:15,text:"Patterson JR, Grabois M. Locked-in syndrome: a review of 139 cases. Stroke. 1986;17(4):758-764. https://pubmed.ncbi.nlm.nih.gov/3738962/"}];export{o as BASILAR_OCCLUSION_NODE_COUNT,e as BASILAR_OCCLUSION_NODES,i as BASILAR_OCCLUSION_MODULE_LABELS,t as BASILAR_OCCLUSION_CRITICAL_ACTIONS,n as BASILAR_OCCLUSION_CITATIONS};
