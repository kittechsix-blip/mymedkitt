import"./shared-qab3xfew.js";var n=[{text:"Exclude heart, temporal artery, deep infection and fracture before calling it TMJ pain",nodeId:"tmj-danger"},{text:"Image before reducing after trauma",nodeId:"tmj-dislocation"},{text:"Protect your thumbs or use a method that keeps them out of the mouth",nodeId:"tmj-reduce"},{text:"After reduction: soft diet and no wide yawning",nodeId:"tmj-aftercare"}],e=[{id:"tmj-start",type:"info",module:1,title:"Jaw Pain or Locked Jaw",body:`[TMJ Disorder Steps Summary](#/info/tmj-disorder-steps)

**Two problems live here**

• Jaw joint or chewing muscle pain
• Jaw stuck open (dislocation) [10]

**Do not miss**

• Cardiac ischemia: craniofacial pain was the only symptom in 6% of 186 patients with proven ischemia [5]
• Giant cell arteritis at age 50 or older [6]
• Fracture after trauma
• Deep neck or dental infection
• Drug-induced dystonia and tetanus`,citation:[5,6,10],next:"tmj-screen",summary:"Rule out the heart, temporal artery, infection and fracture before treating the joint"},{id:"tmj-screen",type:"question",module:1,title:"What brought them in?",body:`A dislocation is usually a clinical diagnosis: the jaw is fixed open. [10]

Pain that is new, exertional, associated with fever, swelling, numbness or vision change is not TMJ pain until proven otherwise.`,citation:[10],options:[{label:"Jaw stuck open",next:"tmj-dislocation",urgency:"urgent"},{label:"Warning sign or trauma",description:"Exertional, age 50+ with claudication, fever, swelling, injury, spasm",next:"tmj-danger",urgency:"critical"},{label:"Joint or muscle pain, no warning signs",description:"Includes clicking or a jaw that will not open fully",next:"tmj-tmd"}],summary:"Stuck open: reduce. Warning signs: work them up. Otherwise examine the joint"},{id:"tmj-danger",type:"result",module:1,title:"Not TMJ Pain Until Excluded",body:`| Clue | Think of | Go to |
|---|---|---|
| Exertion, sweating, cardiac risk | Acute coronary syndrome [5] | [Chest Pain](#/tree/chest-pain-hub) |
| Age 50+, pain that builds with chewing, temporal headache, vision change | Giant cell arteritis [6] | [Giant Cell Arteritis](#/tree/giant-cell-arteritis-pmr) |
| Injury, bite feels wrong | Jaw fracture | [Facial Fractures](#/tree/facial-fractures), [Jaw Rule](#/calculator/ffx-jaw-rule) |
| Tooth pain, swelling, fever | Dental infection | [Odontogenic Infection](#/tree/odontogenic-infection) |
| Neck swelling, drooling, trouble swallowing | Deep neck infection | [Deep Neck Infection](#/tree/deep-neck-infection) |
| New antipsychotic or antiemetic, twisting spasm | Dystonia | [Dystonic Reaction](#/tree/dystonic-reaction) |
| Wound, spreading stiffness, incomplete vaccines | Tetanus | [Tetanus](#/tree/tetanus) |
| Brief electric shocks | Trigeminal neuralgia | [Trigeminal Neuralgia](#/tree/trigeminal-neuralgia) |
| Ear findings | Ear disease | [Ear Pain](#/tree/otalgia-hub) |

Jaw or tongue claudication: sensitivity 25%, specificity 93% for giant cell arteritis in a suspected cohort. Its absence does not exclude it. [6]`,recommendation:"Work up the dangerous cause first. Come back to the joint only when it is excluded.",citation:[5,6],confidence:"recommended",safetyLevel:"critical"},{id:"tmj-dislocation",type:"info",module:2,title:"Confirm the Dislocation",body:`**Exam:** mouth fixed open, cannot close. Note one side or both. Check the bite, teeth and facial sensation. [10]

**Image before reduction** after trauma, high-energy mechanism, unclear diagnosis or a dislocation that is not anterior. [11] [Jaw Rule](#/calculator/ffx-jaw-rule)

**Ask:** first time or recurrent, how long it has been out, and the trigger: yawning, chewing, procedure, seizure or a new drug. [8][11]

**Out longer than 1 month** is long-standing: manual reduction is less likely to work; involve oral surgery. [12]`,citation:[8,10,11,12],next:"tmj-reduce",summary:"Image first after trauma; ask how long it has been out"},{id:"tmj-tmd",type:"question",module:2,title:"What does the jaw exam show?",body:`The exam has to reproduce the patient’s own pain. [1]

| Pattern | Finding |
|---|---|
| Muscle | Familiar pain on pressing masseter or temporalis, or on opening |
| Joint | Familiar pain on pressing the joint or moving the jaw |
| Closed lock | History of catching that limits eating; assisted opening under 40 mm, incisor overlap included |

Clicking alone is not a diagnosis that needs emergency treatment. Swelling, warmth, redness or a sensory or motor deficit is not typical of TMJ disorder. [1]`,citation:[1],options:[{label:"Muscle or joint pain for under 3 months",next:"tmj-acute"},{label:"Pain for 3 months or longer",next:"tmj-chronic"},{label:"Closed lock",description:"Will not open fully",next:"tmj-closed-lock"},{label:"Findings do not fit",next:"tmj-danger",urgency:"urgent"}],summary:"Reproduce the familiar pain; an atypical finding means look elsewhere"},{id:"tmj-reduce",type:"question",module:3,title:"Which reduction method?",body:`In a randomized trial of 90 anterior dislocations, success was 96.7% with wrist pivot, 86.7% with the conventional method and 66.7% with the extraoral method. [7]

The extraoral method has no bite risk. [7] The syringe method worked in 30 of 31 nontraumatic dislocations without sedation. [8]`,citation:[7,8],options:[{label:"Awake, cooperative: hands-free or outside the mouth",description:"Syringe or extraoral",next:"tmj-handsfree"},{label:"Manual intraoral reduction",description:"Wrist pivot or conventional",next:"tmj-manual"},{label:"Attempts have failed",next:"tmj-failed",urgency:"urgent"}],summary:"Start with the syringe if they can cooperate; wrist pivot had the highest success"},{id:"tmj-handsfree",type:"info",module:3,title:"Syringe or Extraoral Reduction",body:`**Syringe** [8][9]

1. Sit the patient up and explain the movement
2. Place a 5 or 10 mL syringe barrel between the back molars on the affected side
3. Have the patient bite gently and roll the syringe back and forth with the jaw
4. Stop when the jaw closes

**Extraoral, one side at a time** [9]

1. One hand: thumb on the cheekbone, fingers around the angle of the jaw
2. Other hand, opposite side: thumb on the coronoid process, fingers behind the mastoid
3. Pull the angle forward while pushing the coronoid back
4. The second side often follows

Not working: [Manual Intraoral](#/node/tmj-manual).`,citation:[8,9],next:"tmj-aftercare",summary:"Syringe between the back molars and let the patient roll it"},{id:"tmj-manual",type:"info",module:3,title:"Intraoral Reduction",body:`Protect your thumbs; the patient can bite as the joint goes back. [7]

**Conventional** [10]

1. Thumbs beside the lower teeth, fingers under the jaw
2. Press down first
3. Then push back

**Wrist pivot** [9]

1. Thumbs under the chin, fingers on the lower molars
2. Push up with the thumbs and down with the fingers
3. Rotate the wrists, both sides together

**Relaxation:** if the first attempt fails, add analgesia or a muscle relaxant, then sedation or general anesthesia. [12] [Procedural Sedation](#/tree/procedural-sedation)

Still out: [Failed Reduction](#/node/tmj-failed).`,citation:[7,9,10,12],next:"tmj-aftercare",summary:"Down, then back; add analgesia or sedation if muscle spasm blocks you"},{id:"tmj-failed",type:"result",module:3,title:"Failed or Recurrent Dislocation",body:`**Failed under good sedation:** oral and maxillofacial surgery. Long-standing dislocations may need open surgery. [10][12]

**Keeps recurring:** specialist options include botulinum toxin or autologous blood injection, then surgery. [10]

Drug-induced spasm holding the jaw: treat the [Dystonic Reaction](#/tree/dystonic-reaction) and try again.`,recommendation:"Consult oral and maxillofacial surgery for a jaw that will not stay reduced.",citation:[10,12],confidence:"recommended",safetyLevel:"warning"},{id:"tmj-closed-lock",type:"result",module:4,title:"Closed Lock",body:`A jaw that will not open fully, with a history of locking and assisted opening under 40 mm, fits disc displacement without reduction. Exam is enough for a working diagnosis. [1]

Do not force the mouth open. Trismus with fever or swelling is infection until proven otherwise: [Odontogenic Infection](#/tree/odontogenic-infection).`,recommendation:"Treat the pain and refer to oral surgery or an orofacial pain specialist within days.",citation:[1],confidence:"consider"},{id:"tmj-acute",type:"result",module:4,title:"Acute TMJ or Muscle Pain",body:`**Self-care:** explain the condition, soft food, avoid wide opening, gentle jaw stretching at home. [2][4]

**Medicines**

• Naproxen beat placebo and celecoxib for painful joints with clicking over 6 weeks in 68 adults [3]
• Cyclobenzaprine at night beat placebo for muscle pain on waking over 3 weeks in 41 adults [4]

Check kidney, stomach, heart and pregnancy risks first.

Links: [Naproxen](#/drug/naproxen/TMJ), [Cyclobenzaprine](#/drug/cyclobenzaprine/TMJ), [Ibuprofen](#/drug/ibuprofen/adult pain)`,recommendation:"Self-care plus naproxen; add nightly cyclobenzaprine for muscle pain on waking. Dental or orofacial pain follow-up.",treatment:{firstLine:{drug:"Naproxen",dose:"500 mg",route:"PO",frequency:"Twice daily",duration:"Trial ran 6 weeks; reassess at follow-up"},alternative:{drug:"Cyclobenzaprine (muscle pain)",dose:"10 mg",route:"PO",frequency:"At bedtime",duration:"Trial ran 3 weeks"},monitoring:"Pain and mouth opening at follow-up."},citation:[2,3,4],confidence:"consider"},{id:"tmj-chronic",type:"result",module:4,title:"Chronic TMJ Pain (3 Months or Longer)",body:`**Strongly favored** [2]

• Cognitive behavioral therapy, relaxation
• Therapist-assisted jaw mobilization and trigger point therapy
• Supervised jaw and posture exercise
• Home exercises, reassurance and education

**Advised against** [2]

• Splints, gabapentin, benzodiazepines
• Acetaminophen, with or without muscle relaxants or NSAIDs
• Joint injections and arthrocentesis
• Strongly against: opioids with NSAIDs, irreversible splints, discectomy`,recommendation:"Refer for jaw therapy and behavioral treatment. Do not start opioids.",citation:[2],confidence:"recommended"},{id:"tmj-aftercare",type:"result",module:5,title:"After Reduction",body:`**Check:** mouth closes, bite feels normal. Image if there was trauma or the bite is still wrong. [11]

**Instructions used in one emergency series** [11]

• Soft diet for 2 weeks
• No wide yawning, no biting into hard food
• Analgesics as needed

**Return** if it dislocates again, the bite changes, or swelling or numbness appears.

**Follow-up:** oral surgery or dentist within 1 week, sooner if recurrent.`,recommendation:"Discharge after reduction with a soft diet for 2 weeks, no wide opening, and oral surgery follow-up.",citation:[11],confidence:"consider"}],t=e.length,i=["Danger","Confirm","Reduce","Treat","Home"],o=[{num:1,text:"Schiffman E, Ohrbach R, Truelove E, et al. Diagnostic criteria for temporomandibular disorders (DC/TMD). J Oral Facial Pain Headache. 2014;28(1):6-27. doi:10.11607/jop.1151"},{num:2,text:"Busse JW, Casassus R, Carrasco-Labra A, et al. Management of chronic pain associated with temporomandibular disorders: a clinical practice guideline. BMJ. 2023;383:e076227. doi:10.1136/bmj-2023-076227"},{num:3,text:"Ta LE, Dionne RA. Treatment of painful temporomandibular joints with a cyclooxygenase-2 inhibitor: celecoxib compared with naproxen. Pain. 2004;111(1-2):13-21. doi:10.1016/j.pain.2004.04.029"},{num:4,text:"Herman CR, Schiffman EL, Look JO, Rindal DB. Clonazepam or cyclobenzaprine added to education and self-care for jaw pain upon awakening. J Orofac Pain. 2002;16(1):64-70."},{num:5,text:"Kreiner M, Okeson JP, Michelis V, Lujambio M, Isberg A. Craniofacial pain as the sole symptom of cardiac ischemia. J Am Dent Assoc. 2007;138(1):74-79. doi:10.14219/jada.archive.2007.0024"},{num:6,text:"Molina-Collada J, Castrejon I, Monjo I, et al. Performance of the 2022 ACR/EULAR giant cell arteritis classification criteria for diagnosis in patients with suspected giant cell arteritis. RMD Open. 2023;9. doi:10.1136/rmdopen-2022-002970"},{num:7,text:"Ardehali MM, Tari N, Bastaninejad S, Amirizad E. Comparison of different approaches to the reduction of anterior temporomandibular joint dislocation: a randomized clinical trial. Int J Oral Maxillofac Surg. 2016;45(8):1009-1014. doi:10.1016/j.ijom.2016.04.015"},{num:8,text:"Gorchynski J, Karabidian E, Sanchez M. The syringe technique for reduction of acute nontraumatic temporomandibular dislocations in the emergency department. J Emerg Med. 2014;47(6):676-681. doi:10.1016/j.jemermed.2014.06.050"},{num:9,text:"Lum VWM, Poh J. Refractory temporomandibular joint dislocation: reduction using the wrist pivot method (technique descriptions). Clin Pract Cases Emerg Med. 2017;1(4):380-383. doi:10.5811/cpcem.2017.9.35834"},{num:10,text:"Prechel U, Ottl P, Ahlers OM, Neff A. The treatment of temporomandibular joint dislocation: a systematic review. Dtsch Arztebl Int. 2018;115(5):59-64. doi:10.3238/arztebl.2018.0059"},{num:11,text:"Lin WQ, Wang YH, Lu Y, Lin F, Wang HD. Rapid reduction of temporomandibular joint dislocation with a patient-guided technique: a retrospective case series. BMC Oral Health. 2026;26:963. doi:10.1186/s12903-026-08232-7"},{num:12,text:"Yoshida K. Long-standing temporomandibular joint dislocation: a comprehensive review and treatment algorithm. Medicina (Kaunas). 2025;61(9):1505. doi:10.3390/medicina61091505"}];export{t as TMJ_DISORDER_NODE_COUNT,e as TMJ_DISORDER_NODES,i as TMJ_DISORDER_MODULE_LABELS,n as TMJ_DISORDER_CRITICAL_ACTIONS,o as TMJ_DISORDER_CITATIONS};
