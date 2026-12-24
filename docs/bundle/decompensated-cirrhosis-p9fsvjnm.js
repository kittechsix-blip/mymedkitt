import"./shared-qab3xfew.js";var i=[{text:"Admitting a patient with ascites: diagnostic tap, even without symptoms",nodeId:"cirr-tap"},{text:"Do not give plasma or platelets just to do a tap",nodeId:"cirr-tap"},{text:"Kidney injury: stop diuretics and nephrotoxins and look for infection",nodeId:"cirr-aki"},{text:"Hepatorenal syndrome: start terlipressin with albumin once diagnosed",nodeId:"cirr-hrs"},{text:"No NSAIDs, ACE inhibitors, ARBs or aminoglycosides",nodeId:"cirr-meds"}],e=[{id:"cirr-start",type:"info",module:1,title:"Decompensated Cirrhosis",body:`[Decompensated Cirrhosis Steps Summary](#/info/decompensated-cirrhosis-steps)

**Decompensation** means new or worse ascites, encephalopathy, variceal bleeding, jaundice or kidney injury. [1]

**First minutes**

• Airway, breathing, circulation and mental status
• Point-of-care glucose
• CBC, chemistry, liver panel, albumin, INR
• Fever and the usual signs of infection may be absent [1]

**Suspect infection** whenever a patient with cirrhosis gets worse, above all with confusion, kidney injury or jaundice. [1]`,citation:[1],next:"cirr-bleed",summary:"A sicker patient with cirrhosis has infection, bleeding or kidney injury until shown otherwise",safetyLevel:"critical"},{id:"cirr-bleed",type:"question",module:1,title:"Any sign of GI bleeding?",body:"Hematemesis, melena, hematochezia with shock, or a falling hemoglobin.",citation:[1],options:[{label:"Yes, bleeding",description:"Treat as variceal until endoscopy",next:"cirr-variceal",urgency:"critical"},{label:"No bleeding",next:"cirr-trigger"}],summary:"Bleeding comes first: treat as variceal"},{id:"cirr-variceal",type:"result",module:1,title:"GI Bleeding With Cirrhosis",body:`**Run the variceal bleeding orders now**

• [Variceal pathway](#/tree/upper-gi-bleed/node/ugib-variceal-pathway): vasoactive drug, antibiotic, restrictive transfusion, endoscopy
• Antibiotic prophylaxis is part of bleeding care, not an extra [1]

When the bleeding is controlled, come back and look for the other complications.`,recommendation:"Start variceal bleeding treatment and call gastroenterology for endoscopy.",citation:[1],confidence:"definitive",safetyLevel:"critical"},{id:"cirr-trigger",type:"info",module:1,title:"Find the Trigger",body:`**Infection workup** [1]

• Skin examination
• CBC with differential
• Diagnostic paracentesis if there is ascites
• Blood cultures and urine culture
• Chest x-ray
• Pleural effusion with a negative workup: diagnostic thoracentesis

**Also look for**

• Bleeding
• Diuretics, sedatives, NSAIDs and other new drugs
• Kidney injury and low sodium

Strong suspicion of infection, above all with unstable vital signs: take cultures and start antibiotics without waiting. [1]`,citation:[1],next:"cirr-tap",summary:"Cultures and a tap first, then antibiotics without delay"},{id:"cirr-tap",type:"info",module:1,title:"Tap the Ascites",body:`**Who needs a diagnostic tap** [1]

• Every patient with cirrhotic ascites admitted from the ED, even without signs of infection
• Any patient with ascites and signs or labs that suggest infection

**Coagulopathy is not a reason to wait.** Do not give plasma or platelets just for the tap. Possible exceptions: DIC, or uremia with low platelets. [1][4]

**Send** cell count with neutrophils, total protein, albumin, and culture in blood culture bottles filled at the bedside before antibiotics. [1]

**Technique, fluid results and SBP treatment:** [Paracentesis](#/tree/paracentesis) and [SBP treatment](#/tree/paracentesis/node/para-sbp).

No ascites on exam or ultrasound: go on to the other complications.`,citation:[1,4],next:"cirr-problem",summary:"Tap every patient with ascites you admit, and do not correct the INR first"},{id:"cirr-problem",type:"question",module:2,title:"Which problem needs work now?",body:"Take the most dangerous one first, then come back for the others.",citation:[1,2],options:[{label:"Creatinine up or urine output down",next:"cirr-aki",urgency:"critical"},{label:"Confused or drowsy",next:"cirr-he",urgency:"urgent"},{label:"New or worse jaundice, or possible liver failure",next:"cirr-liver",urgency:"urgent"},{label:"Ascites, overload or low sodium",next:"cirr-ascites"},{label:"Bleeding elsewhere, or a procedure planned",next:"cirr-coag"},{label:"None of these, check drugs and disposition",next:"cirr-meds"}],summary:"Kidney injury, encephalopathy and jaundice each change the plan"},{id:"cirr-aki",type:"question",module:2,title:"Kidney Injury: Hepatorenal or Not?",body:`**Kidney injury** is creatinine up 0.3 mg/dL or more in 48 hours, or 50% or more from a baseline within 7 days, or urine 0.5 mL/kg per hour or less for 6 hours or more. [2]

**Do now**

• Stop diuretics and nephrotoxins [1][2]
• Consider holding a nonselective beta-blocker, above all if hypotensive [1]
• Look for infection, bleeding and large taps without albumin [2]
• Urinalysis and kidney ultrasound
• Replace volume if depleted; reassess often. Signs of overload: stop fluids [2]

**Hepatorenal syndrome (HRS-AKI)** needs all of these [2]

1. Cirrhosis with ascites
2. Kidney injury as above
3. No improvement within 24 hours of adequate volume resuscitation when it is indicated
4. No strong evidence of another primary cause, such as septic shock, obstruction, glomerular disease or a nephrotoxin

ADQI and ICA 2024 no longer require 48 hours of albumin before the diagnosis. The 2021 AASLD guidance used 2 days of albumin 1 g/kg per day. [1][2]`,citation:[1,2],options:[{label:"Meets HRS-AKI criteria",next:"cirr-hrs",urgency:"critical"},{label:"Another cause, or improving",description:"Treat the cause and admit",next:"cirr-meds"}],summary:"Stop diuretics and nephrotoxins, find the infection, restore volume, then decide on HRS",safetyLevel:"warning"},{id:"cirr-hrs",type:"result",module:2,title:"Hepatorenal Syndrome",body:`**Before terlipressin** [3]

• Check SpO2. Do not start if hypoxic (below 90%)
• Do not use with volume overload or grade 3 acute-on-chronic liver failure: respiratory failure can be fatal
• Creatinine above 5 mg/dL: benefit unlikely
• Ischemia of heart, limb or bowel: do not use

**Monitoring:** continuous pulse oximetry; stop albumin with any overload. [2][3]

**If terlipressin is unavailable or contraindicated:** norepinephrine with albumin in a monitored bed. [2]

Call hepatology and nephrology, and raise transplant early. [1]`,recommendation:"Start a vasoconstrictor with 20 to 25% albumin as soon as HRS-AKI is diagnosed, terlipressin first.",treatment:{firstLine:{drug:"Terlipressin with 20 to 25% albumin",dose:"Dosing on the terlipressin card",route:"IV",frequency:"Review creatinine daily",duration:"Up to 14 days",notes:"Stop for creatinine back within 0.3 mg/dL of baseline, a serious adverse reaction, no improvement after 48 hours on the maximum tolerated dose, or need for dialysis. [2]"},alternative:{drug:"Norepinephrine with albumin",dose:"Titrate every 4 hours to raise MAP by 10 mmHg or more",route:"IV infusion",frequency:"Continuous",duration:"Up to 14 days"},monitoring:"SpO2 continuously, lungs and volume status, MAP, creatinine, sodium, and signs of ischemia."},citation:[1,2,3],confidence:"definitive",safetyLevel:"critical"},{id:"cirr-he",type:"result",module:2,title:"Confusion: Encephalopathy",body:`**Do not stop at the ammonia.** Check glucose, look for head injury or bleed, drugs, sodium, infection and bleeding.

• [Hepatic Encephalopathy](#/tree/hepatic-encephalopathy): grade, airway, lactulose, rifaximin and disposition
• Ascites and new confusion: diagnostic tap [1]`,recommendation:"Work it up and treat in Hepatic Encephalopathy, and find the trigger.",citation:[1],confidence:"recommended",safetyLevel:"warning"},{id:"cirr-liver",type:"result",module:2,title:"New Jaundice or Liver Failure",body:`**Match the pattern**

• Heavy recent drinking: [alcohol-associated hepatitis](#/tree/hepatitis/node/hep-alcohol)
• Encephalopathy and INR rise without known liver disease: [acute liver failure](#/tree/hepatitis/node/hep-alf-management)
• Acetaminophen at any point: [acetaminophen](#/tree/acetaminophen)
• Right upper quadrant pain, fever or dilated ducts: [gallbladder and bile duct](#/tree/gallbladder)
• Still unsure: [Acute Jaundice Hub](#/tree/acute-jaundice-hub)

Ultrasound with Doppler for portal or hepatic vein clot and a new mass.`,recommendation:"Admit and call hepatology; refer for transplant evaluation.",citation:[1],confidence:"recommended",safetyLevel:"warning"},{id:"cirr-ascites",type:"info",module:2,title:"Ascites and Sodium",body:`**Tense ascites or trouble breathing:** large-volume tap. Above 5 L, give albumin: [LVP albumin](#/tree/paracentesis/node/para-albumin). [1]

**Stable ascites** [1]

• Sodium restriction 2 g per day
• [Spironolactone](#/drug/spironolactone/cirrhosis) with or without furosemide; hold with kidney injury or low sodium

**Sodium** [1]

| Sodium (mEq/L) | What to do |
|---|---|
| 126 to 135, no symptoms | Monitor and restrict water |
| 120 to 125 | Restrict water to 1,000 mL a day, stop diuretics |
| Below 120 | Tighter water restriction with albumin, stop diuretics |

Hypertonic saline only for severe or symptomatic hyponatremia or imminent transplant. Raise chronic hyponatremia 4 to 6 mEq/L in 24 hours, never more than 8. [1]`,citation:[1],next:"cirr-meds",summary:"Drain tense ascites with albumin; raise low sodium slowly, at most 8 in a day"},{id:"cirr-coag",type:"info",module:2,title:"Coagulopathy and Procedures",body:`**The INR does not measure bleeding risk here,** and INR correction targets are not supported by evidence. [4]

**Low-risk procedures** (paracentesis, thoracentesis): no routine correction. [1][4]

**Active bleeding or a high-risk procedure** [4]

| Test | Level that may help clotting |
|---|---|
| Hematocrit | 25% or higher |
| Platelets | Above 50,000 |
| Fibrinogen | Above 120 mg/dL |

Use blood products sparingly: they raise portal pressure and can overload the circulation. Plasma needs large volumes and does little. [4]`,citation:[1,4],next:"cirr-meds",summary:"Do not chase the INR; replace only for bleeding or high-risk procedures"},{id:"cirr-meds",type:"info",module:3,title:"Drugs to Avoid or Hold",body:`**Avoid with ascites** [1]

| Drug | Why |
|---|---|
| NSAIDs | Kidney injury, low sodium, ascites that stops responding |
| ACE inhibitors and ARBs | Lower kidney perfusion |
| Alpha-1 blockers, dipyridamole | Lower kidney perfusion |
| Aminoglycosides | Kidney toxicity |

**Nonselective beta-blocker:** hold in spontaneous bacterial peritonitis with MAP below 65 or kidney injury; use caution in refractory ascites with systolic pressure below 90, sodium below 130 or creatinine above 1.5. [1]

**IV contrast** is not contraindicated; be careful if kidney function is impaired. [1]

Check sedative and pain drug doses against the [Child-Pugh](#/calculator/child-pugh) class.`,citation:[1],next:"cirr-dispo",summary:"No NSAIDs, ACE inhibitors, ARBs or aminoglycosides",safetyLevel:"warning"},{id:"cirr-dispo",type:"question",module:3,title:"Admit or Send Home?",body:`**Admit for any of these**

• SBP or another serious infection
• Kidney injury
• GI bleeding
• Encephalopathy not back to baseline
• New jaundice or possible liver failure
• Sodium below 120 or symptoms from low sodium
• Tense ascites with breathing trouble not relieved by a tap

Score severity with [MELD 3.0](#/calculator/meld-3).`,citation:[1],options:[{label:"Admit",next:"cirr-admit",urgency:"urgent"},{label:"Stable, at baseline, no new complication",next:"cirr-home"}],summary:"A new complication means admission"},{id:"cirr-admit",type:"result",module:3,title:"Admit",body:`**ICU or monitored bed:** shock, active bleeding, airway risk from encephalopathy, or a vasoconstrictor infusion.

**Tell the admitting team**

• Trigger found or still sought
• Tap done, result, antibiotic and albumin given
• Baseline and current creatinine, sodium, [MELD 3.0](#/calculator/meld-3)

**Transplant:** refer any patient with a serious complication of ascites for evaluation, and palliative care when appropriate. [1]`,recommendation:"Admit with hepatology involved and ask about transplant evaluation.",citation:[1],confidence:"recommended"},{id:"cirr-home",type:"result",module:3,title:"Discharge",body:`**Before discharge**

• Tap results back if a tap was done
• Kidney function and sodium at baseline
• Medicines checked: no NSAIDs
• Early hepatology or primary care follow-up with labs
• Transplant evaluation if ascites or another complication and not yet listed [1]

**Return now** for fever, belly pain, confusion, black stool or vomiting blood, much less urine, or fast weight gain.`,recommendation:"Discharge only when at baseline, with close follow-up and clear return precautions.",citation:[1],confidence:"recommended"}],n=e.length,t=["Stabilize","Complications","Disposition"],o=[{num:1,text:"Biggins SW, Angeli P, Garcia-Tsao G, et al. Diagnosis, evaluation, and management of ascites, spontaneous bacterial peritonitis and hepatorenal syndrome: 2021 practice guidance by AASLD. Hepatology. 2021;74(2):1014-1048. doi:10.1002/hep.31884"},{num:2,text:"Nadim MK, Kellum JA, Forni L, et al. Acute kidney injury in patients with cirrhosis: ADQI and International Club of Ascites consensus. J Hepatol. 2024;81(1):163-183. https://pmc.ncbi.nlm.nih.gov/articles/PMC11193657/"},{num:3,text:"TERLIVAZ (terlipressin) US prescribing information. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3a35b86c-f451-4fac-8499-43019e4da354"},{num:4,text:"O'Leary JG, Greenberg CS, Patton HM, Caldwell SH. AGA clinical practice update: coagulation in cirrhosis. Gastroenterology. 2019;157(1):34-43. https://pubmed.ncbi.nlm.nih.gov/30986390/"}];export{n as DECOMPENSATED_CIRRHOSIS_NODE_COUNT,e as DECOMPENSATED_CIRRHOSIS_NODES,t as DECOMPENSATED_CIRRHOSIS_MODULE_LABELS,i as DECOMPENSATED_CIRRHOSIS_CRITICAL_ACTIONS,o as DECOMPENSATED_CIRRHOSIS_CITATIONS};
