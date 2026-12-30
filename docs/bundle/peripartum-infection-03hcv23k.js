import"./shared-ak41wf4b.js";var i=[{text:"No fever does not exclude serious obstetric infection",nodeId:"ppi-start"},{text:"Suspected intraamniotic infection: antibiotics, obstetrics and a plan for delivery",nodeId:"ppi-iai-rx"},{text:"Postpartum endometritis: clindamycin plus gentamicin",nodeId:"ppi-endo"},{text:"Fever despite antibiotics: image for abscess, retained tissue and pelvic vein thrombosis",nodeId:"ppi-persist"}],e=[{id:"ppi-start",type:"info",module:1,title:"Pregnant or Postpartum With Possible Infection",body:`[Pregnancy & Postpartum Infection Steps Summary](#/info/peripartum-infection-steps)

**Treat as sepsis first** if there is hypotension, tachycardia out of proportion, altered mentation or organ injury: [Sepsis](#/tree/sepsis). [3]

**Do not wait for fever.** In a review of maternal sepsis deaths with intrauterine infection, 73% were afebrile at presentation. [2]

**Right away**

• Obstetrics
• Blood and urine cultures, CBC, lactate
• Antibiotics without waiting for results [3]`,citation:[2,3],next:"ppi-timing",summary:"Call obstetrics early; a normal temperature does not exclude infection",safetyLevel:"critical"},{id:"ppi-timing",type:"question",module:1,title:"Where is she in pregnancy?",body:"Timing sets the likely source. Always look for a source outside the uterus as well.",options:[{label:"Pregnant, membranes or uterus a concern",description:"In labor, ruptured membranes, uterine tenderness",next:"ppi-iai",urgency:"critical"},{label:"After miscarriage or abortion",next:"ppi-septic-abortion",urgency:"critical"},{label:"Postpartum",description:"After vaginal or cesarean birth",next:"ppi-postpartum",urgency:"urgent"}],summary:"Sort by antepartum, after pregnancy loss, or postpartum"},{id:"ppi-iai",type:"question",module:2,title:"Does she meet criteria for intraamniotic infection?",body:`**Suspected intraamniotic infection** [1][2]

| Temperature | Also needed |
|---|---|
| 39.0°C or higher | Nothing else |
| 38.0-38.9°C | One of: maternal leukocytosis, purulent cervical drainage, fetal tachycardia |
| No fever | Other signs, such as fundal tenderness, foul or purulent discharge, leukocytosis |

Use a sterile speculum if membranes may be ruptured: [Rupture of Membranes](#/tree/pprom).

[Placental Disorders: fever](#/tree/placental-disorders/node/plac-iai)`,citation:[1,2],options:[{label:"Meets criteria",next:"ppi-iai-rx",urgency:"critical"},{label:"No fever, but signs fit",description:"Especially previable rupture of membranes",next:"ppi-iai-rx",urgency:"critical"},{label:"Fever 38.0-38.9°C and nothing else",next:"ppi-isolated"}],summary:"Fever plus one finding, or 39.0°C alone; signs without fever can also count"},{id:"ppi-isolated",type:"result",module:2,title:"Isolated Maternal Fever",body:`**Look for another source** [1]

• Urine: [Adult UTI](#/tree/adult-uti)
• Lungs: [Influenza & COVID-19](#/tree/influenza-covid), [Pneumonia](#/tree/pneumonia)
• Abdomen: [Adult Appendicitis](#/tree/adult-appendicitis)

Tell the neonatal team about any intrapartum fever. [1]`,recommendation:"Consider antibiotics for intraamniotic infection unless another source is identified and documented.",citation:[1,2],confidence:"recommended",safetyLevel:"warning"},{id:"ppi-iai-rx",type:"result",module:2,title:"Treat Intraamniotic Infection",body:`**Delivery** [1][2]

• Viable pregnancy: move toward delivery with obstetrics
• Previable pregnancy: antibiotics plus evacuation of the uterus
• Infection alone is rarely, if ever, a reason for cesarean

**Also**

• Antipyretic with the antibiotics
• Notify the neonatal team

**Other regimens** [1]

| Drug | Dose |
|---|---|
| Ampicillin-sulbactam | 3 g IV every 6 hours |
| Piperacillin-tazobactam | 3.375 g IV every 6 hours or 4.5 g every 8 hours |
| Cefoxitin | 2 g IV every 8 hours |
| Cefotetan | 2 g IV every 12 hours |
| Ertapenem | 1 g IV every 24 hours |

**After delivery** [1]

• Cesarean: one more dose of the regimen; add clindamycin 900 mg IV or metronidazole 500 mg IV to ampicillin, cefazolin or vancomycin regimens with gentamicin
• Vaginal birth: further doses are not required
• Continue longer for bacteremia or persistent fever`,recommendation:"Start ampicillin plus gentamicin now and involve obstetrics for delivery.",treatment:{firstLine:{drug:"Ampicillin + Gentamicin",dose:"Ampicillin 2 g; gentamicin 5 mg/kg",route:"IV",frequency:"Ampicillin every 6 hours; gentamicin every 24 hours",duration:"Until delivery, then as above",notes:"Gentamicin alternative: 2 mg/kg load, then 1.5 mg/kg every 8 hours."},pcnAllergy:{drug:"Clindamycin or Vancomycin, plus Gentamicin (severe allergy)",dose:"Clindamycin 900 mg every 8 hours, or vancomycin 1 g every 12 hours; gentamicin as above",route:"IV",frequency:"As listed",duration:"Until delivery, then as above",notes:"Use vancomycin if group B streptococcus is resistant to clindamycin or erythromycin, or susceptibility is unknown."},otherOption:{drug:"Cefazolin + Gentamicin (mild penicillin allergy)",dose:"Cefazolin 2 g; gentamicin as above",route:"IV",frequency:"Cefazolin every 8 hours",duration:"Until delivery, then as above"},monitoring:"Maternal vital signs, continuous fetal monitoring when viable, kidney function on gentamicin."},citation:[1,2],confidence:"definitive",safetyLevel:"critical"},{id:"ppi-septic-abortion",type:"result",module:2,title:"Infection After Pregnancy Loss or Abortion",body:`**Think septic abortion** with fever, uterine tenderness or purulent discharge. [3]

• Ultrasound for retained tissue [3]
• Regimen and doses: [Septic Abortion](#/tree/first-trimester/node/ft-septic)
• Rapidly worsening shock or severe pain: think clostridial or group A streptococcal infection: [Necrotizing Fasciitis](#/tree/necrotizing-fasciitis), [Toxic Shock](#/tree/staph-tss)

Source control is the treatment. Antibiotics alone are not enough with retained tissue. [3]`,recommendation:"Emergent obstetrics for uterine evacuation with broad-spectrum IV antibiotics.",citation:[3],confidence:"definitive",safetyLevel:"critical"},{id:"ppi-postpartum",type:"question",module:3,title:"What is the postpartum source?",body:`Examine the uterus, lochia, incision or perineum, breasts, urine, lungs, legs and the epidural site.

Endometritis is a clinical diagnosis: fever, uterine tenderness and foul lochia. It is more common after cesarean birth. [3][4]`,citation:[3,4],options:[{label:"Shock, pain out of proportion, crepitus",description:"Necrotizing or toxin-mediated infection",next:"ppi-toxic",urgency:"critical"},{label:"Endometritis picture",next:"ppi-endo",urgency:"urgent"},{label:"Fever despite 2 days or more of antibiotics",next:"ppi-persist",urgency:"urgent"},{label:"Source outside the uterus",next:"ppi-other"}],summary:"Uterine tenderness and foul lochia mean endometritis; shock means surgery"},{id:"ppi-toxic",type:"result",module:3,title:"Necrotizing or Toxic Infection",body:`**Do now** [3]

• Resuscitate: [Sepsis](#/tree/sepsis)
• Vancomycin plus piperacillin-tazobactam plus clindamycin
• Surgery and obstetrics together; antibiotics alone do not treat necrotizing infection

See [Necrotizing Fasciitis](#/tree/necrotizing-fasciitis) and [Toxic Shock](#/tree/staph-tss).`,recommendation:"Emergent surgical source control with broad antibiotics that include clindamycin.",citation:[3],confidence:"definitive",safetyLevel:"critical"},{id:"ppi-endo",type:"result",module:3,title:"Postpartum Endometritis",body:`**Workup** [3]

• CBC and blood cultures if ill
• Ultrasound for retained tissue or a collection when the course is atypical
• Normal labs do not exclude infection

**Course** [3][4]

• Expect improvement within 48 to 96 hours
• Oral antibiotics after successful IV treatment of uncomplicated disease add no proven benefit
• Choose drugs compatible with breastfeeding

Late postpartum bleeding with fever: [Postpartum Hemorrhage](#/tree/pph).`,recommendation:"Admit to obstetrics on clindamycin plus gentamicin.",treatment:{firstLine:{drug:"Clindamycin + Gentamicin",dose:"Clindamycin 900 mg; gentamicin 5 mg/kg",route:"IV",frequency:"Clindamycin every 8 hours; gentamicin every 24 hours",duration:"Until afebrile and pain improved",notes:"Add ampicillin 2 g IV every 6 hours for group B streptococcus or to cover enterococcus."},alternative:{drug:"Ampicillin-sulbactam",dose:"3 g",route:"IV",frequency:"Every 6 hours",duration:"Until afebrile and pain improved"},monitoring:"Temperature, uterine tenderness, lochia and kidney function."},citation:[3,4],confidence:"definitive",safetyLevel:"warning"},{id:"ppi-other",type:"result",module:3,title:"Source Outside the Uterus",body:`**Match the finding**

• Wound redness or drainage: [Post-Operative Complications](#/tree/surgical-complications/node/sc-cesarean-endometritis-or-wound-infection)
• Flank pain or urinary symptoms: [Adult UTI](#/tree/adult-uti)
• Cough or hypoxemia: [Pneumonia](#/tree/pneumonia), [Influenza & COVID-19](#/tree/influenza-covid)
• Dyspnea, chest pain or leg swelling: [PE in Pregnancy](#/tree/pe-pregnancy), [Peripartum Cardiomyopathy](#/tree/peripartum-cardiomyopathy)
• Back pain or weakness after neuraxial: [Spinal Epidural Abscess](#/tree/spinal-epidural-abscess)
• Red, tender, warm breast: mastitis. No consult yet. First steps: keep feeding or expressing, examine for abscess with ultrasound, call obstetrics.`,recommendation:"Treat the source found and tell obstetrics.",citation:[3],confidence:"recommended"},{id:"ppi-persist",type:"question",module:4,title:"Fever despite antibiotics: what does imaging show?",body:`Get CT with IV contrast or MRI of the abdomen and pelvis. [3][5]

**Look for** [3]

• Pelvic abscess or infected hematoma
• Retained tissue
• Ovarian or pelvic vein thrombosis
• Organisms not covered, such as enterococcus

Think of septic pelvic thrombophlebitis when fever lasts 3 to 5 days on appropriate antibiotics. [3]`,citation:[3,5],options:[{label:"Abscess, hematoma or retained tissue",next:"ppi-source",urgency:"critical"},{label:"Vein thrombosis seen",next:"ppi-spt",urgency:"urgent"},{label:"No other cause found",description:"Imaging can be negative in septic pelvic thrombophlebitis",next:"ppi-spt",urgency:"urgent"}],summary:"Image for a collection first; negative imaging does not exclude pelvic thrombophlebitis"},{id:"ppi-source",type:"result",module:4,title:"Source Control Needed",body:`• Obstetrics decides between evacuation, percutaneous drainage and operation
• Keep broad antibiotics running and send cultures from anything drained [3]`,recommendation:"Obstetrics for drainage or evacuation; antibiotics alone will not clear it.",citation:[3],confidence:"definitive",safetyLevel:"critical"},{id:"ppi-spt",type:"result",module:4,title:"Septic Pelvic Thrombophlebitis",body:`**A diagnosis of exclusion when imaging is negative.** [5][6]

**Treatment**

• Continue broad-spectrum antibiotics [3]
• Therapeutic anticoagulation decided with obstetrics: [Enoxaparin](#/drug/enoxaparin/PE DVT treatment) [5]

**The evidence is weak.** A small randomized study found no shorter fever or hospital stay with heparin. [5]

**Durations used in one small case series** [5]

| Imaging | Anticoagulation |
|---|---|
| No thrombus seen | 1 week |
| Pelvic branch vein thrombus | 2 weeks |
| Ovarian vein thrombus | 3 to 6 months |`,recommendation:"Admit to obstetrics on antibiotics; decide on therapeutic anticoagulation together.",citation:[3,5,6],confidence:"consider",safetyLevel:"warning"}],t=e.length,n=["First Look","Antepartum","Postpartum","Persistent Fever"],o=[{num:1,text:"American College of Obstetricians and Gynecologists. Intrapartum Management of Intraamniotic Infection. Committee Opinion No. 712. Obstet Gynecol. 2017;130(2):e95-e101 (reaffirmed 2025). https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/08/intrapartum-management-of-intraamniotic-infection"},{num:2,text:"American College of Obstetricians and Gynecologists. Clinical Practice Update: Update on Criteria for Suspected Diagnosis of Intraamniotic Infection. Obstet Gynecol. 2024;144(1):e17-e19. https://journals.lww.com/greenjournal/fulltext/10.1097/aog.0000000000005593"},{num:3,text:"Boushra M, Carlson K, Rahman O. Postpartum Infection. StatPearls [Internet]. Treasure Island (FL): StatPearls Publishing. https://www.ncbi.nlm.nih.gov/books/NBK560804/"},{num:4,text:"Mackeen AD, Packard RE, Ota E, Speer L. Antibiotic regimens for postpartum endometritis. Cochrane Database Syst Rev. 2015;(2):CD001067. https://pubmed.ncbi.nlm.nih.gov/25922861/"},{num:5,text:"Garcia J, Aboujaoude R, Apuzzio J, Alvarez JR. Septic pelvic thrombophlebitis: diagnosis and management. Infect Dis Obstet Gynecol. 2006;2006:15614. https://pmc.ncbi.nlm.nih.gov/articles/PMC1581461/"},{num:6,text:"Witlin AG, Mercer BM, Sibai BM. Septic pelvic thrombophlebitis or refractory postpartum fever of undetermined etiology. J Matern Fetal Med. 1996;5(6):355-358. https://pubmed.ncbi.nlm.nih.gov/8972414/"}];export{t as PERIPARTUM_INFECTION_NODE_COUNT,e as PERIPARTUM_INFECTION_NODES,n as PERIPARTUM_INFECTION_MODULE_LABELS,i as PERIPARTUM_INFECTION_CRITICAL_ACTIONS,o as PERIPARTUM_INFECTION_CITATIONS};
