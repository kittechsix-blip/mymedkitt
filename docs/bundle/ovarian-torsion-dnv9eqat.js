import"./shared-yfkerqfw.js";var t=[{text:"Pregnancy test on everyone who could be pregnant",nodeId:"ovt-pregnancy"},{text:"Story fits: call gynecology before the ultrasound result",nodeId:"ovt-call"},{text:"Normal Doppler flow does not exclude torsion",nodeId:"ovt-persist"},{text:"Torsion is diagnosed and treated in the operating room",nodeId:"ovt-surgery"}],e=[{id:"ovt-start",type:"info",module:1,title:"Ovarian Torsion",body:`[Ovarian Torsion Steps Summary](#/info/ovarian-torsion-steps)

**Classic story** [1]

• Sudden one-sided lower abdominal or pelvic pain
• Often intermittent
• Nausea and vomiting

**It is a surgical diagnosis.** No clinical or imaging finding confirms it before surgery. [1]

Children and adolescents can torse a normal ovary: as many as 46% have no cyst or mass. [1]`,citation:[1],next:"ovt-pregnancy",summary:"Sudden one-sided pelvic pain with vomiting is torsion until gynecology says otherwise",safetyLevel:"critical"},{id:"ovt-pregnancy",type:"question",module:1,title:"Stable, and is she pregnant?",body:"Get vital signs, a β-hCG, a CBC and a type and screen. Keep NPO. Treat pain and nausea early: Ondansetron.",citation:[1],options:[{label:"Unstable or peritonitis",description:"Think hemorrhage or rupture",next:"ovt-unstable",urgency:"critical"},{label:"Pregnant, stable",next:"ovt-pregnant",urgency:"urgent"},{label:"Not pregnant, stable",next:"ovt-story"}],summary:"β-hCG and vital signs decide the next step"},{id:"ovt-unstable",type:"info",module:1,title:"Unstable Pelvic Pain",body:`**Resuscitate and call gynecology now**

• Two large IVs, type and crossmatch, blood if in shock
• Bedside ultrasound for free fluid
• Positive β-hCG: ruptured ectopic first. [First-Trimester Emergencies](#/tree/first-trimester)
• Negative β-hCG: hemorrhagic cyst, appendicitis, sepsis

Do not send an unstable patient away for imaging.`,citation:[1],next:"ovt-surgery",summary:"Resuscitate and get the surgeon; hemorrhage comes before torsion",safetyLevel:"critical"},{id:"ovt-pregnant",type:"info",module:1,title:"Torsion in Pregnancy",body:`**Find the pregnancy first**

• Intrauterine or not: [First-Trimester Emergencies](#/tree/first-trimester)
• Recent ovulation induction or egg retrieval: [OHSS](#/tree/ohss) and [IVF Complications](#/tree/ivf)

An intrauterine pregnancy does not explain sudden adnexal pain. Keep torsion on the list and get gynecology involved.

Large theca lutein cysts come with a mole and can twist: [Molar Pregnancy](#/tree/molar-pregnancy). [3]`,citation:[1,3],next:"ovt-story",summary:"An intrauterine pregnancy does not rule out torsion",safetyLevel:"warning"},{id:"ovt-story",type:"question",module:1,title:"How well does the story fit?",body:`**Raises concern** [1]

• Sudden onset, one side
• Vomiting with the pain
• Pain that comes and goes
• Known cyst or mass, fertility treatment, prior torsion

Fever, a normal white count or a quiet abdomen should not talk you out of it.`,citation:[1],options:[{label:"Story fits",description:"Call gynecology and image in parallel",next:"ovt-call",urgency:"critical"},{label:"Possible but less likely",next:"ovt-ultrasound"}],summary:"A good story is enough to call gynecology"},{id:"ovt-call",type:"info",module:1,title:"Call Gynecology Now",body:`**Run these together**

• Call gynecology: say "concern for adnexal torsion" [1]
• Order pelvic ultrasound with Doppler
• NPO, IV, analgesia, antiemetic

If CT has already shown a twisted or enlarged adnexa, call with that result and do not wait for more imaging.`,citation:[1],next:"ovt-ultrasound",summary:"Consult first, ultrasound alongside, never one after the other",safetyLevel:"critical"},{id:"ovt-ultrasound",type:"question",module:2,title:"What does the ultrasound show?",body:`**Findings that support torsion**

• Enlarged, edematous ovary
• Twisted vascular pedicle
• Reduced or absent flow

**Accuracy** [2]

| Test | Sensitivity | Specificity |
|---|---|---|
| Ultrasound | 0.79 | 0.76 |
| Ultrasound with Doppler | 0.80 | 0.88 |
| MRI | 0.81 | 0.91 |
| CT | 0.74-0.95 | 0.80-0.90 |

Doppler flow alone should not guide the decision. [1]`,citation:[1,2],options:[{label:"Supports torsion",next:"ovt-surgery",urgency:"critical"},{label:"Normal or flow present, story fits",next:"ovt-persist",urgency:"urgent"},{label:"Another cause, story does not fit",next:"ovt-other"}],summary:"Flow on Doppler does not exclude torsion"},{id:"ovt-persist",type:"result",module:3,title:"Normal Study, Story Still Fits",body:`**About 1 in 5 torsions are missed by ultrasound.** [2]

• Gynecology examines the patient in the department
• Diagnostic laparoscopy is the answer when suspicion stays high [1]
• MRI can help in a stable patient if the surgeon wants it first [2]

Do not discharge ongoing or recurring one-sided pain as a "cyst" without that conversation.`,recommendation:"Get gynecology to the bedside for possible diagnostic laparoscopy despite the normal study.",citation:[1,2],confidence:"recommended",safetyLevel:"critical"},{id:"ovt-surgery",type:"result",module:3,title:"To the Operating Room",body:`**Before transfer**

• NPO, IV, type and screen
• Analgesia and antiemetic
• Consent with gynecology

**What to expect** [1]

• Minimally invasive detorsion with preservation of the ovary, whatever it looks like
• Removal only when unavoidable, such as a necrotic ovary that falls apart
• Torsion is not found in up to half of laparoscopies done for it, and another cause is usually treated`,recommendation:"Emergent gynecology for laparoscopy.",citation:[1],confidence:"definitive",safetyLevel:"critical"},{id:"ovt-other",type:"result",module:3,title:"Another Cause",body:`**Match the finding**

• Right lower quadrant: [Adult Appendicitis](#/tree/adult-appendicitis) or [Pediatric Appendicitis](#/tree/peds-appendicitis)
• Positive β-hCG: [First-Trimester Emergencies](#/tree/first-trimester)
• Fever, discharge, cervical motion tenderness: [PID](#/tree/pid)
• Flank pain, hematuria: [Renal Colic](#/tree/renal-colic)
• Fertility treatment: [OHSS](#/tree/ohss)
• Still unsorted: [Pelvic Pain Hub](#/tree/pelvic-pain-female-hub)

**Return now** for sudden or returning one-sided pain or vomiting. Torsion can be intermittent. [1]`,recommendation:"Treat the cause found and give clear return precautions for torsion.",citation:[1],confidence:"recommended"}],n=e.length,o=["Suspect","Ultrasound","Gynecology"],i=[{num:1,text:"American College of Obstetricians and Gynecologists. Adnexal Torsion in Adolescents. Committee Opinion No. 783. Obstet Gynecol. 2019;134(2):e56-e63. https://pubmed.ncbi.nlm.nih.gov/31348225/"},{num:2,text:"Wattar B, Rimmer M, Rogozinska E, Macmillian M, Khan KS, Al Wattar BH. Accuracy of imaging modalities for adnexal torsion: a systematic review and meta-analysis. BJOG. 2021;128(1):37-44. https://pubmed.ncbi.nlm.nih.gov/32570294/"},{num:3,text:"Soper JT. Gestational trophoblastic disease: current evaluation and management. Obstet Gynecol 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC7813445/"}];export{n as OVARIAN_TORSION_NODE_COUNT,e as OVARIAN_TORSION_NODES,o as OVARIAN_TORSION_MODULE_LABELS,t as OVARIAN_TORSION_CRITICAL_ACTIONS,i as OVARIAN_TORSION_CITATIONS};
