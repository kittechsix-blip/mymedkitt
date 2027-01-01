import"./shared-bhdkw3cb.js";var n=[{text:"Find out why they fell and what else is injured",nodeId:"hfx-why"},{text:"Normal X-ray and still suspect it: MRI",nodeId:"hfx-occult"},{text:"Give pain relief early, with a nerve block",nodeId:"hfx-block"},{text:"Surgery within a day or two: fix what would delay it",nodeId:"hfx-anticoag"}],e=[{id:"hfx-start",type:"info",module:1,title:"Hip Fracture",body:`[Hip Fracture Steps Summary](#/info/hip-fracture-steps)

**Act now**

• Vital signs. In shock, look for other bleeding, sepsis and a cardiac cause
• Head strike or anticoagulant: [Head Trauma](#/tree/head-trauma)
• Neck pain: [Cervical Spine](#/tree/cervical-spine)
• Check pulses, sensation and movement in the foot
• Start pain relief on arrival, including patients with dementia [1]

Think of it in any older adult with hip or groin pain, or who cannot walk, even without a known fall.`,citation:[1],next:"hfx-why",summary:"Check for worse injuries, then treat pain and get films",safetyLevel:"warning"},{id:"hfx-why",type:"info",module:1,title:"Why Did They Fall?",body:`**Ask and check** [4]

• Passed out or nearly did: [Syncope](#/tree/syncope)
• Heart history, listen to the heart, 12-lead ECG
• Lying and standing blood pressure once it is safe to stand them
• Sedatives, blood pressure drugs and other medicines that cause falls
• Infection: [Sepsis](#/tree/sepsis)
• Confusion: [Delirium](#/tree/delirium)
• Stroke signs
• On the floor an hour or more: check CK. [Rhabdomyolysis](#/tree/rhabdomyolysis)

Repeated unexplained falls get the same heart workup as syncope. [4]

Possible abuse or neglect: ask alone.`,citation:[4],next:"hfx-films",summary:"The fall may be the more dangerous problem"},{id:"hfx-films",type:"question",module:2,title:"What do the X-rays show?",body:"Get an AP pelvis and a lateral of the hip. Image the whole femur if pain is in the thigh, if the bone looks abnormal, or if the fracture is below the lesser trochanter.",citation:[13],options:[{label:"Fracture, ordinary-looking bone",next:"hfx-type"},{label:"No fracture seen, still suspected",next:"hfx-occult",urgency:"urgent"},{label:"Abnormal bone or unusual fracture",description:"Bone lesion, pain before the fall, or a transverse break below the trochanter",next:"hfx-patho",urgency:"urgent"}],summary:"A normal film does not end the workup if they cannot walk"},{id:"hfx-occult",type:"question",module:2,title:"Normal X-ray, Still Suspect It",body:`• **MRI first** [1]
• **CT** if MRI is not available within 24 hours or is contraindicated [1]
• CT sensitivity was about 94%. CT negative but still worried: get the MRI [5]
• Keep the patient off the leg until imaging is read`,citation:[1,5],options:[{label:"Fracture found",next:"hfx-type",urgency:"urgent"},{label:"MRI negative, or CT negative and walking well",next:"hfx-excluded"}],summary:"Get an MRI; use CT only if MRI cannot be done in 24 hours",safetyLevel:"warning"},{id:"hfx-patho",type:"info",module:2,title:"Pathologic and Atypical Fractures",body:`**Bone lesion**

• Do not assume it is a metastasis, even with a known cancer. A single lesion may be a sarcoma [12]
• Call orthopedics before any fixation. A single lesion needs a biopsy first [12]
• Image the whole femur. Check calcium. [Bone Metastasis](#/tree/bone-metastasis) · [Oncologic Emergencies](#/tree/oncological-emergencies)

**Atypical femur fracture** [13]

• Below the lesser trochanter or in the shaft
• Transverse or short oblique, little or no trauma, not comminuted
• Often thigh or groin pain beforehand, can be on both sides
• Ask about bisphosphonates, denosumab and steroids
• Image the other femur`,citation:[12,13],next:"hfx-type",summary:"Call orthopedics before fixing abnormal bone; image both femurs if atypical",safetyLevel:"warning"},{id:"hfx-type",type:"question",module:2,title:"Fracture Type and Patient",body:`| Fracture | Usual operation |
|---|---|
| Femoral neck, displaced | Hemiarthroplasty or total hip replacement [1] |
| Femoral neck, not displaced | Fixation, hemiarthroplasty or no operation [2] |
| Intertrochanteric | Sliding hip screw or cephalomedullary nail [1][2] |
| Subtrochanteric | Intramedullary nail [1] |

Pelvic ring injury: [Pelvic Fracture](#/tree/pelvic-fracture). Dislocated hip: [Major Joint Dislocation](#/tree/major-joint-dislocation).`,citation:[1,2],options:[{label:"Older adult, low-energy fall",next:"hfx-block"},{label:"Young adult or high-energy injury",next:"hfx-young",urgency:"critical"}],summary:"Name the fracture, then ask how much force it took"},{id:"hfx-young",type:"info",module:2,title:"Young or High-Energy Fracture",body:`• Run a full trauma evaluation. Look for other injuries
• Call orthopedics now for a femoral neck fracture
• The head of the femur is at risk of osteonecrosis and the fracture of nonunion [14]
• The goal is anatomic reduction and stable fixation on an urgent basis. The best timing is still debated [14]
• A young adult who breaks a hip with little force needs a search for a bone or metabolic cause`,citation:[14],next:"hfx-block",summary:"Treat as major trauma and get orthopedics now",safetyLevel:"critical"},{id:"hfx-block",type:"info",module:3,title:"Pain and Nerve Block",body:`**Ladder** [1][2]

1. [Acetaminophen](#/drug/acetaminophen/analgesia) every 6 hours unless contraindicated [1]
2. Add an IV opioid in small titrated doses if that is not enough. Start lower in frail patients and kidney disease [1]
3. Nerve block early, in addition. It is strongly recommended [2]

NICE advises against NSAIDs here. [1] Reassess pain within 30 minutes. [1]

**Femoral nerve block, ultrasound guided**

• Trial dose given by emergency physicians: 20 mL of 0.5% plain bupivacaine (100 mg) [7]
• Ceiling 2 mg/kg, no more than 175 mg plain. Under 50 kg, use less than 20 mL [8][9]
• Reduce for frail patients and heart or liver disease [9]
• Drug card: [Bupivacaine](#/drug/bupivacaine/peripheral nerve block)

A fascia iliaca block also works [6]. Follow your department protocol for its volume.

**Safety:** document the neurovascular exam first, use a monitor, aspirate and inject in parts, have lipid emulsion available. A block does not replace early surgery [1].`,citation:[1,2,6,7,8,9],next:"hfx-anticoag",summary:"Acetaminophen, small opioid doses and an early nerve block"},{id:"hfx-anticoag",type:"info",module:3,title:"Get Ready for Surgery",body:`**Surgery the day of admission or the next day** [1][2]

**Fix what delays it** [1]: anemia, anticoagulation, dehydration, electrolytes, glucose, heart failure, arrhythmia or ischemia, chest infection.

Low hemoglobin: [Do they need blood?](#/tree/anemia-workup/node/anemia-transfuse)

**Anticoagulants**

• Record the drug, time of last dose, INR, creatinine and platelets
• A direct oral anticoagulant or antiplatelet drug alone is not a reason to delay past 48 hours, on observational data [11]
• Warfarin: plan correction with orthopedics and anesthesia. [Anticoagulation Reversal](#/tree/anticoag-reversal)
• Ask anesthesia about timing before a spinal or deep block [2]

**Also** [2]

• Clot prevention
• Tranexamic acid to reduce blood loss, decided with the surgeon
• No routine traction`,citation:[1,2,11],next:"hfx-delirium",summary:"Surgery within a day or two; correct what would delay it today"},{id:"hfx-delirium",type:"info",module:3,title:"Prevent Delirium",body:`**Screen now** with the [4AT](#/calculator/4at) and repeat for any change. [1][3] A score of 4 or more suggests delirium. [15]

**Prevent it** [3]

• Glasses and hearing aids on
• Reorient often, keep family at the bedside
• Fluids, treat constipation, check oxygen
• Avoid a urinary catheter unless needed
• Treat pain
• Protect sleep

Delirium present: [Delirium](#/tree/delirium)`,citation:[1,3,15],next:"hfx-admit",summary:"Screen with the 4AT and start prevention in the department"},{id:"hfx-admit",type:"result",module:4,title:"Admit for Surgery",body:`**Admit to orthopedics with geriatric or medical co-care.** [1][2]

**Before leaving the department**

1. Keep NPO as the surgeon directs
2. ECG, blood count, chemistry, INR, type and screen
3. Pain reassessed
4. 4AT documented
5. Skin and pressure areas checked
6. Goals of care and surrogate documented

Surgery still has a role at the end of life, to relieve pain. [1]`,recommendation:"Admit for surgery on the day of admission or the next day, with a nerve block and delirium prevention.",citation:[1,2,10],confidence:"definitive",treatment:{firstLine:{drug:"Acetaminophen",dose:"1,000 mg (under 50 kg: 15 mg/kg)",route:"IV or PO",frequency:"Every 6 hours",duration:"Until surgery and after",notes:"Maximum 4,000 mg a day from all sources; under 50 kg 75 mg/kg a day. Avoid in severe liver disease. [10]"},alternative:{drug:"Morphine, added if needed",dose:"Smallest effective dose, titrated. Start lower in frail patients and kidney disease",route:"IV",frequency:"Titrate and reassess",duration:"Short term",notes:"Watch sedation and breathing, especially in frail or kidney disease patients."},monitoring:"Pain within 30 minutes of the first dose, then hourly until settled. Sedation, respiratory rate, delirium."}},{id:"hfx-excluded",type:"result",module:4,title:"No Fracture Found",body:`**Before discharge**

• MRI negative, or CT negative and walking at their usual level
• Still cannot walk: admit, and get the MRI if not done [5]
• Look for another cause: [Hip Pain Hub](#/tree/hip-pain-hub)
• The reason for the fall is explained [4]
• Home is safe and someone can help

**Follow-up** with primary care for falls risk and bone health. [4]

**Return** for inability to bear weight, worse hip or groin pain, fever, fainting or another fall.`,recommendation:"Discharge only if imaging is negative, they walk safely and the fall is explained.",citation:[1,4,5],confidence:"consider"}],t=e.length,a=["Danger","Diagnose","Treat","Disposition"],i=[{num:1,text:"National Institute for Health and Care Excellence. Hip fracture: management. Clinical guideline CG124. 2011, updated 2023. https://www.nice.org.uk/guidance/cg124"},{num:2,text:"American Academy of Orthopaedic Surgeons. Management of Hip Fractures in Older Adults: Evidence-Based Clinical Practice Guideline. 2021. https://www.aaos.org/globalassets/quality-and-practice-resources/hip-fractures-in-the-elderly/hipfxcpg.pdf"},{num:3,text:"National Institute for Health and Care Excellence. Delirium: prevention, diagnosis and management. Clinical guideline CG103. Updated 2023. https://www.nice.org.uk/guidance/cg103"},{num:4,text:"Montero-Odasso M, van der Velde N, Martin FC, et al. World guidelines for falls prevention and management for older adults: a global initiative. Age Ageing. 2022;51(9):afac205. https://pubmed.ncbi.nlm.nih.gov/36178003/"},{num:5,text:"Kellock TT, Khurana B, Mandell JC. Diagnostic performance of CT for occult proximal femoral fractures: a systematic review and meta-analysis. AJR Am J Roentgenol. 2019;213(6):1324-1330. https://pubmed.ncbi.nlm.nih.gov/31461322/"},{num:6,text:"Foss NB, Kristensen BB, Bundgaard M, et al. Fascia iliaca compartment blockade for acute pain control in hip fracture patients: a randomized, placebo-controlled trial. Anesthesiology. 2007;106(4):773-778. https://pubmed.ncbi.nlm.nih.gov/17413915/"},{num:7,text:"Morrison RS, Dickman E, Hwang U, et al. Regional nerve blocks improve pain and functional outcomes in hip fracture: a randomized controlled trial. J Am Geriatr Soc. 2016;64(12):2433-2439. https://pubmed.ncbi.nlm.nih.gov/27787895/"},{num:8,text:"El-Boghdadly K, Pawa A, Chin KJ. Local anesthetic systemic toxicity: current perspectives. Local Reg Anesth. 2018;11:35-44. https://pubmed.ncbi.nlm.nih.gov/30122981/"},{num:9,text:"Bupivacaine hydrochloride (Sensorcaine) prescribing information, dosage and administration. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e391f807-7699-6d82-e053-2a95a90ab641"},{num:10,text:"Acetaminophen injection prescribing information, dosage and administration. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0f67c1bd-915b-4681-88dd-22f5154a80b3"},{num:11,text:"Lott A, Haglin J, Belayneh R, et al. Surgical delay is not warranted for patients with hip fractures receiving non-warfarin anticoagulants. Orthopedics. 2019;42(3):e331-e335. https://pubmed.ncbi.nlm.nih.gov/30913296/"},{num:12,text:"Verspoor FGM, Hannink G, Parry M, et al. The importance of awaiting biopsy results in solitary pathological proximal femoral fractures. Ann Surg Oncol. 2023;30(12):7882-7891. https://pubmed.ncbi.nlm.nih.gov/37505350/"},{num:13,text:"Shane E, Burr D, Ebeling PR, et al. Atypical subtrochanteric and diaphyseal femoral fractures: report of a task force of the American Society for Bone and Mineral Research. J Bone Miner Res. 2010;25(11):2267-2294. https://pubmed.ncbi.nlm.nih.gov/20842676/"},{num:14,text:"Ly TV, Swiontkowski MF. Management of femoral neck fractures in young adults. Indian J Orthop. 2008;42(1):3-12. https://pubmed.ncbi.nlm.nih.gov/19823648/"},{num:15,text:"Bellelli G, Morandi A, Davis DH, et al. Validation of the 4AT, a new instrument for rapid delirium screening: a study in 234 hospitalised older people. Age Ageing. 2014;43(4):496-502. https://pubmed.ncbi.nlm.nih.gov/24590568/"}];export{t as HIP_FRACTURE_NODE_COUNT,e as HIP_FRACTURE_NODES,a as HIP_FRACTURE_MODULE_LABELS,n as HIP_FRACTURE_CRITICAL_ACTIONS,i as HIP_FRACTURE_CITATIONS};
