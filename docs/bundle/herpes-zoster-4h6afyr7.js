import"./shared-qab3xfew.js";var n=[{text:"Rash on the forehead, eyelid or nose: examine the eye the same visit",nodeId:"zos-danger"},{text:"Disseminated, immunocompromised or neurologic signs: IV acyclovir and airborne plus contact precautions",nodeId:"zos-severe"},{text:"Start an antiviral as early as possible, ideally within 72 hours",nodeId:"zos-antiviral"},{text:"Dose every antiviral to creatinine clearance",nodeId:"zos-renal"}],e=[{id:"zos-start",type:"info",module:1,title:"Herpes Zoster: Look for Danger First",body:`[Herpes Zoster Steps Summary](#/info/herpes-zoster-steps)

**When to think of it** [1]

• Pain, itching or tingling in one dermatome, which can come before the rash
• Red papules, then vesicles, in one or two neighboring dermatomes
• Usually the trunk or the face, usually not crossing the midline

**Do not miss**

• Eye: forehead, eyelid or nose involvement [10]
• Ear vesicles or facial weakness
• Rash beyond the primary and neighboring dermatomes, or an immunocompromised patient [7]
• Confusion, meningism, focal weakness, shortness of breath [1]

Before the rash appears, think of other causes of the pain first, including a cardiac, lung or abdominal source.`,citation:[1,7,10],next:"zos-danger",summary:"Check the eye, the ear, the spread and the immune status before choosing the drug"},{id:"zos-danger",type:"question",module:1,title:"Which danger sign is present?",body:`**Eye.** Vesicles on the tip, side or root of the nose (Hutchinson sign) predicted eye inflammation: relative risk 3.35 in 83 adults with zoster of the forehead and eye. Its absence does not clear the eye. [10]

**Spread.** Lesions outside the primary and neighboring dermatomes mean disseminated disease, seen mainly in immunocompromised patients. [7]`,citation:[7,10],options:[{label:"Forehead, eyelid, nose or eye",description:"Any eye symptom or first trigeminal division rash",next:"zos-eye",urgency:"critical"},{label:"Ear vesicles, facial palsy or hearing change",next:"zos-ear",urgency:"urgent"},{label:"Disseminated, immunocompromised, or brain or lung signs",next:"zos-severe",urgency:"critical"},{label:"None of these",description:"Dermatomal disease in an immunocompetent patient",next:"zos-confirm"}],summary:"Eye, ear, spread or immunocompromise changes the plan"},{id:"zos-confirm",type:"info",module:2,title:"Confirm the Diagnosis",body:`**Clinical diagnosis** is usually enough once a dermatomal vesicular rash is present. [1]

**PCR of vesicle fluid or crust** when the picture is unclear: atypical rash, immunocompromised host, or possible herpes simplex. [1][7]

**No rash yet:** clinical diagnosis may not be possible. Work up the pain and give return instructions for a rash. [1]`,citation:[1,7],next:"zos-antiviral",summary:"Dermatomal vesicles make the diagnosis; send PCR when the rash is atypical"},{id:"zos-eye",type:"result",module:3,title:"Zoster Near the Eye",body:`**Before they leave**

• Visual acuity and fluorescein exam
• Eye treatment and follow-up: [Zoster Keratitis](#/tree/acute-keratitis/node/acute-keratitis-zoster)
• Oral antiviral at once: [Oral Antiviral](#/node/zos-oral)

The European guideline suggests IV acyclovir for zoster of the head and neck, particularly in older patients. US labeling reserves IV acyclovir for immunocompromised patients. Decide with ophthalmology. [2][6]`,recommendation:"Start an antiviral now and get ophthalmology involved. Treat zoster of the eye at any time after onset.",citation:[2,6],confidence:"recommended",safetyLevel:"critical"},{id:"zos-ear",type:"result",module:3,title:"Ear Vesicles or Facial Palsy",body:`**Ramsay Hunt syndrome:** facial nerve palsy with vesicles in the ear or mouth. Treatment is in [Facial Palsy with Vesicles](#/tree/bell-palsy/node/bell-palsy-vzv).

• Check hearing, vertigo and the other cranial nerves
• Protect an eye that does not close
• Severe pain with several cranial nerve palsies: the European guideline suggests IV acyclovir with a systemic corticosteroid [2]`,recommendation:"Treat as Ramsay Hunt syndrome and arrange early follow-up.",citation:[2],confidence:"recommended",safetyLevel:"warning"},{id:"zos-severe",type:"result",module:3,title:"Disseminated, Immunocompromised or Neurologic",body:`**Isolate now:** airborne plus contact precautions for disseminated zoster, and for localized zoster in an immunocompromised patient until dissemination is ruled out. [8]

**Look for organ involvement:** lungs, liver, brain. [7]

**IV acyclovir** [6]

| Situation | Dose | Length |
|---|---|---|
| Immunocompromised, age 12 and up | 10 mg/kg every 8 hours | 7 days |
| Immunocompromised, under 12 | 20 mg/kg every 8 hours | 7 days |
| Brain or organ involvement | Up to 15 mg/kg every 8 hours | Up to 21 days |

Dose obese patients by ideal body weight. Infuse over 1 hour with hydration. [6] The higher dose and longer course come from the European guideline. [2]

Meningitis or encephalitis: [Meningitis](#/tree/meningitis). Links: [IV Acyclovir](#/drug/acyclovir/zoster immunocompromised)`,recommendation:"Admit on IV acyclovir with airborne and contact precautions.",treatment:{firstLine:{drug:"Acyclovir IV",dose:"10 mg/kg ideal body weight (age 12 and up)",route:"IV over 1 hour",frequency:"Every 8 hours",duration:"7 days; up to 21 days with brain or organ involvement",notes:"Lengthen the dosing interval for kidney impairment."},monitoring:"Creatinine, urine output and mental status."},citation:[2,6,7,8],confidence:"recommended",safetyLevel:"critical"},{id:"zos-antiviral",type:"question",module:3,title:"Which antiviral plan?",body:`Start as early as possible, within 72 hours. [1][2]

**Treat** [2]

• Age 50 or older
• Head or neck
• Moderate to severe pain
• Hemorrhagic or necrotic lesions, more than one segment, satellite lesions, mucosa
• Immunocompromised or severe skin disease

Under 50 with simple trunk or limb zoster: the guideline still suggests an antiviral. [2]

**After 72 hours, still treat** when new vesicles are appearing in a high-risk patient, there is a complication or dissemination, the eye or ear is involved, or the patient is immunocompromised. [2]`,citation:[1,2],options:[{label:"Treat with an oral antiviral",description:"Within 72 hours, or a reason to start later",next:"zos-oral"},{label:"Kidney impairment",description:"Adjust the dose first",next:"zos-renal",urgency:"urgent"},{label:"Pregnant",next:"zos-pregnancy",urgency:"urgent"},{label:"Over 72 hours and uncomplicated",description:"Under 50, trunk or limbs, no new risk",next:"zos-pain"}],summary:"Treat within 72 hours; later too if complicated, eye, ear or immunocompromised"},{id:"zos-renal",type:"info",module:3,title:"Antiviral Dose in Kidney Impairment",body:`Estimate creatinine clearance first: [CrCl](#/calculator/crcl-cockcroft-gault). [3]

**Valacyclovir** [3]

| CrCl (mL/min) | Dose |
|---|---|
| 50 or more | 1 g every 8 hours |
| 30 to 49 | 1 g every 12 hours |
| 10 to 29 | 1 g every 24 hours |
| Under 10 | 500 mg every 24 hours |

**Famciclovir** [4]

| CrCl (mL/min) | Dose |
|---|---|
| 60 or more | 500 mg every 8 hours |
| 40 to 59 | 500 mg every 12 hours |
| 20 to 39 | 500 mg every 24 hours |
| Under 20 | 250 mg every 24 hours |

**Oral acyclovir** [5]

| CrCl (mL/min/1.73 m²) | Dose |
|---|---|
| Over 25 | 800 mg 5 times daily |
| 10 to 25 | 800 mg every 8 hours |
| 0 to 10 | 800 mg every 12 hours |

**Hemodialysis:** give valacyclovir after dialysis; famciclovir 250 mg after each session; acyclovir needs an extra dose after each session. [3][4][5]`,citation:[3,4,5],next:"zos-oral",summary:"Lengthen the interval as clearance falls; too much causes confusion and kidney injury",safetyLevel:"warning"},{id:"zos-oral",type:"result",module:3,title:"Oral Antiviral",body:`Doses assume normal kidney function: [Kidney Dosing](#/node/zos-renal).

Keep treating beyond 7 days while new vesicles appear; new vesicles past 7 days means reassess the diagnosis and think about resistance. [2]

Serious adverse effects: confusion and hallucinations, mostly in older or kidney-impaired patients, and kidney injury. [3]

Links: [Valacyclovir](#/drug/valacyclovir/shingles), [Famciclovir](#/drug/famciclovir/herpes zoster), [Acyclovir](#/drug/acyclovir/herpes zoster)`,recommendation:"Valacyclovir 1 g three times daily for 7 days, then plan pain control.",treatment:{firstLine:{drug:"Valacyclovir",dose:"1 g",route:"PO",frequency:"3 times daily",duration:"7 days"},alternative:{drug:"Famciclovir or acyclovir",dose:"Famciclovir 500 mg every 8 hours; acyclovir 800 mg 5 times daily",route:"PO",frequency:"As above",duration:"Famciclovir 7 days; acyclovir 7 to 10 days"},monitoring:"Kidney function and mental status when impairment is possible; review for new vesicles."},citation:[2,3,4,5],confidence:"recommended",next:"zos-pain"},{id:"zos-pain",type:"info",module:3,title:"Pain Plan",body:`**Start systemic analgesics early** and score the pain. [2]

• Step up by the WHO pain ladder [2]
• Moderate to severe pain, or high risk of postherpetic neuralgia: consider adding amitriptyline, gabapentin or pregabalin [2]
• In one trial of adults 50 and older, controlled-release oxycodone reduced acute pain; gabapentin did not clearly beat placebo [12]
• Avoid topical anesthetics and capsaicin on acute zoster [2]
• Corticosteroids: unclear whether they prevent postherpetic neuralgia [11]

**Higher risk of postherpetic neuralgia:** over 50, female, more than 50 lesions, head or sacral site, hemorrhagic lesions, pain before the rash. [2]

Links: [Gabapentin](#/drug/gabapentin/postherpetic neuralgia), [Acetaminophen](#/drug/acetaminophen/analgesia), [Ibuprofen](#/drug/ibuprofen/adult pain)`,citation:[2,11,12],next:"zos-exposure",summary:"Treat pain early and step up; no topical anesthetics on acute zoster"},{id:"zos-pregnancy",type:"result",module:4,title:"Zoster in Pregnancy",body:`**No risk factor for complications:** the European guideline suggests no antiviral. [2]

**Risk factor for complications:** consider an antiviral when benefit outweighs fetal risk; acyclovir is preferred. Its registry and cohort data did not show more birth defects; data for valacyclovir and famciclovir are too few. [2]

Tell obstetrics. Pain plan: check each drug for pregnancy safety.

Links: [Acyclovir](#/drug/acyclovir/herpes zoster), [Exposure and Isolation](#/node/zos-exposure)`,recommendation:"Uncomplicated: supportive care. Higher risk or complicated: acyclovir with obstetric input.",citation:[2],confidence:"consider",safetyLevel:"warning",next:"zos-exposure"},{id:"zos-exposure",type:"info",module:4,title:"Isolation and Exposure",body:`**Contagious** while the rash is vesicular, until it has crusted. It can give chickenpox to someone who is not immune. [1][7]

**Precautions** [8][9]

| Patient | Precautions |
|---|---|
| Localized, immunocompetent | Standard, cover all lesions |
| Localized, immunocompromised | Airborne and contact until dissemination ruled out |
| Disseminated | Airborne and contact |

Staff without immunity should not enter if immune staff are available. [7]

**Tell the patient:** cover the rash and stay away from pregnant people, newborns and the immunocompromised who are not immune, until crusted. [1][7]

**Exposed and not immune** [7][8]

• Varicella vaccine as soon as possible, within 3 to 5 days
• Vaccine not allowed (pregnant, immunocompromised): varicella-zoster immune globulin as soon as possible, within 10 days`,citation:[1,7,8,9],next:"zos-dispo",summary:"Cover the rash until crusted; exposed non-immune contacts need prophylaxis"},{id:"zos-dispo",type:"result",module:5,title:"Discharge",body:`**Home if** dermatomal disease, immunocompetent, no eye, ear, brain or organ involvement, and pain controlled.

**Return for** rash near the eye or vision change, facial weakness or hearing loss, new lesions elsewhere on the body, confusion, severe headache, fever, breathing trouble, or new vesicles after 7 days. [1][2]

**Follow-up**

• Primary care within 1 week
• Pain persisting about 4 weeks after the lesions heal: pain specialist [2]
• Shingrix later: 2 doses at age 50 and up, and at 19 and up if immunocompromised [1]`,recommendation:"Discharge with antiviral, pain plan, cover-the-rash advice and return precautions.",citation:[1,2],confidence:"recommended"}],i=e.length,o=["Danger","Confirm","Treat","Special Groups","Disposition"],a=[{num:1,text:"Centers for Disease Control and Prevention. Clinical overview of shingles (herpes zoster). Updated June 27, 2024. https://www.cdc.gov/shingles/hcp/clinical-overview/index.html"},{num:2,text:"Werner RN, Nikkels AF, Marinovic B, et al. European consensus-based (S2k) guideline on the management of herpes zoster, part 2: treatment. J Eur Acad Dermatol Venereol. 2017;31(1):20-29. doi:10.1111/jdv.13957"},{num:3,text:"VALTREX (valacyclovir) prescribing information. FDA label 020487s022, 2021."},{num:4,text:"FAMVIR (famciclovir) prescribing information. FDA label 020363s047, 2016."},{num:5,text:"Acyclovir tablets prescribing information (Camber). DailyMed set id 0910335b-6796-459f-b97e-d7ef5439a060."},{num:6,text:"Acyclovir injection prescribing information. DailyMed set id badf347b-eeee-4239-9c74-966f262925aa."},{num:7,text:"Centers for Disease Control and Prevention. Infection control in healthcare personnel: varicella-zoster virus. Updated March 23, 2026. https://www.cdc.gov/infection-control/hcp/healthcare-personnel-epidemiology-control/varicella.html"},{num:8,text:"Centers for Disease Control and Prevention. Isolation precautions, appendix A: type and duration of precautions. https://www.cdc.gov/infection-control/hcp/isolation-precautions/appendix-a-type-duration.html"},{num:9,text:"Centers for Disease Control and Prevention. Manual for the surveillance of vaccine-preventable diseases, chapter 17: varicella. https://www.cdc.gov/surv-manual/php/table-of-contents/chapter-17-varicella.html"},{num:10,text:"Zaal MJ, Volker-Dieben HJ, D'Amaro J. Prognostic value of Hutchinson's sign in acute herpes zoster ophthalmicus. Graefes Arch Clin Exp Ophthalmol. 2003;241(3):187-191. doi:10.1007/s00417-002-0609-1"},{num:11,text:"Jiang X, Li Y, Chen N, Zhou M, He L. Corticosteroids for preventing postherpetic neuralgia. Cochrane Database Syst Rev. 2023;12:CD005582. doi:10.1002/14651858.CD005582.pub5"},{num:12,text:"Dworkin RH, Barbano RL, Tyring SK, et al. A randomized, placebo-controlled trial of oxycodone and of gabapentin for acute pain in herpes zoster. Pain. 2009;142(3):209-217. doi:10.1016/j.pain.2008.12.022"}];export{i as HERPES_ZOSTER_NODE_COUNT,e as HERPES_ZOSTER_NODES,o as HERPES_ZOSTER_MODULE_LABELS,n as HERPES_ZOSTER_CRITICAL_ACTIONS,a as HERPES_ZOSTER_CITATIONS};
