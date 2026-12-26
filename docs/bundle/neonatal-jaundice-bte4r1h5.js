import"./shared-qab3xfew.js";var t=[{text:"Hypertonia, arching, high-pitched cry or apnea: urgent exchange transfusion",nodeId:"nnj-exchange"},{text:"Jaundice in the first 24 hours: measure bilirubin now and think hemolysis",nodeId:"nnj-labs"},{text:"Compare total bilirubin with the AAP 2022 curve for gestational age and hour of life",nodeId:"nnj-threshold"},{text:"Pale stool or direct bilirubin above 1.0 mg/dL: work up biliary atresia",nodeId:"nnj-cholestasis"}],e=[{id:"nnj-start",type:"info",module:1,title:"Neonatal Jaundice",body:`[Neonatal Jaundice Steps Summary](#/info/neonatal-jaundice-steps)

**First minutes**

• Age in hours, gestational age at birth, weight and birth weight
• Look for hypertonia, arching, retrocollis, opisthotonos, high-pitched cry, recurrent apnea [1]
• Total and direct bilirubin now. Do not estimate the level by eye [1]
• Fever, low temperature, poor feeding, lethargy or poor perfusion: [Sick Neonate](#/tree/misfits-peds)

This pathway applies to infants born at 35 weeks or later. Younger infants need neonatology. [1]`,citation:[1],next:"nnj-screen",summary:"Look for bilirubin encephalopathy first, then measure total and direct bilirubin",safetyLevel:"critical"},{id:"nnj-screen",type:"question",module:1,title:"Any danger sign?",body:`**Encephalopathy (intermediate or advanced)** [1]

• Hypertonia, arching, retrocollis, opisthotonos
• High-pitched cry
• Recurrent apnea`,citation:[1],options:[{label:"Signs of encephalopathy",description:"Exchange transfusion, whatever the number",next:"nnj-exchange",urgency:"critical"},{label:"Ill appearing, no encephalopathy",description:"Treat as sepsis and get bilirubin with the sepsis workup",next:"nnj-sick",urgency:"critical"},{label:"Well appearing",next:"nnj-labs"}],summary:"Encephalopathy means exchange transfusion without waiting"},{id:"nnj-sick",type:"info",module:1,title:"Ill and Yellow",body:`**Run the resuscitation and the bilirubin together**

• Sepsis workup and antibiotics: [Sick Neonate](#/tree/misfits-peds)
• Sepsis and clinical instability in the last 24 hours lower the treatment thresholds [1]
• Direct bilirubin high: think urinary tract infection, sepsis, inborn errors of metabolism [1]
• Check glucose`,citation:[1],next:"nnj-labs",summary:"Sepsis lowers the bilirubin level at which you treat",safetyLevel:"critical"},{id:"nnj-labs",type:"info",module:2,title:"What to Send",body:`**Everyone**

• Total serum bilirubin. It is the value that guides treatment [1]
• Direct or conjugated bilirubin
• Do not subtract direct bilirubin from the total [1]

**If phototherapy is needed** [1]

• CBC or hemoglobin and hematocrit
• Direct antiglobulin test if the mother is group O, Rh(D) negative or had a positive antibody screen
• G6PD activity if the cause is unknown and bilirubin rises despite phototherapy, jumps suddenly, rises after falling, or needs escalation

**Jaundice before 24 hours of age** is likely hemolysis when it is at or above the treatment level. [1]

A rise of 0.3 mg/dL per hour or more in the first 24 hours, or 0.2 mg/dL per hour or more later, suggests hemolysis: send a direct antiglobulin test. [1]`,citation:[1],next:"nnj-direct",summary:"Total and direct bilirubin on every jaundiced infant"},{id:"nnj-direct",type:"question",module:2,title:"Pale stool, high direct bilirubin, or jaundice that persists?",body:`**Pathologic cholestasis until shown otherwise**

• Pale or clay-colored stool [3]
• Direct bilirubin above 1.0 mg/dL (17 µmol/L) [1][2]

**Persisting jaundice** [1]

• Formula fed: still yellow at 2 weeks
• Breastfed: still yellow at 3 to 4 weeks

Check total and direct bilirubin and review the newborn screen. [1]`,citation:[1,2,3],options:[{label:"Pale stool or direct above 1.0 mg/dL",next:"nnj-cholestasis",urgency:"urgent"},{label:"Direct bilirubin normal, stool color normal",next:"nnj-risk"}],summary:"Direct bilirubin above 1.0 mg/dL is never physiologic jaundice"},{id:"nnj-cholestasis",type:"result",module:4,title:"Cholestasis: Think Biliary Atresia",body:`**Today**

• Call pediatric gastroenterology or hepatology [2]
• Look for urinary tract infection, sepsis, hemolysis and inborn errors of metabolism, which need early treatment [1]
• Review the newborn screen for galactosemia, hypothyroidism and tyrosinemia [1]

**Why time matters**

Biliary atresia is treated with the Kasai operation. Results are better before 60 days of age [3], and native liver survival falls steadily as age at surgery rises. [4]

One high direct value is usually not biliary atresia. Repeating it within days to 2 weeks improves the prediction. [1] A well infant with a mild rise and normal stool can have that repeat arranged with the specialist; do not let it drop.

A high direct bilirubin does not cancel phototherapy. Do not subtract it: go on to [Risk Factors](#/node/nnj-risk) and compare the total bilirubin with the AAP curves. If direct is more than half of the total, call gastroenterology or neonatology. [1]`,recommendation:"Refer to pediatric gastroenterology or hepatology now. Admit if ill or if follow-up cannot be guaranteed.",citation:[1,2,3,4],confidence:"recommended",safetyLevel:"warning"},{id:"nnj-risk",type:"info",module:2,title:"Risk Factors",body:`**Neurotoxicity risk factors (these choose the lower curve)** [1]

• Gestational age under 38 weeks
• Albumin below 3.0 g/dL
• Isoimmune hemolytic disease (positive direct antiglobulin test), G6PD deficiency or other hemolysis
• Sepsis
• Significant clinical instability in the previous 24 hours

**Risk of a high level later** [1]

• Gestational age below 40 weeks
• Jaundice in the first 24 hours
• Level already close to the treatment threshold, or prior phototherapy
• Parent or sibling who needed phototherapy or exchange
• Family history or ancestry suggesting red cell disorders, including G6PD
• Exclusive breastfeeding with poor intake
• Scalp hematoma or bruising
• Down syndrome
• Large infant of a diabetic mother

A normal G6PD level during hemolysis does not exclude deficiency; repeat at 3 months or later if suspected. [1]`,citation:[1],next:"nnj-threshold",summary:"A neurotoxicity risk factor other than gestational age moves you to the lower treatment curve"},{id:"nnj-threshold",type:"question",module:2,title:"Where is the total bilirubin?",body:`**Read the level from the AAP 2022 curves** [1]

[Open the AAP 2022 guideline thresholds](https://doi.org/10.1542/peds.2022-058859)

| Need | Figure without risk factors | Figure with risk factors |
|---|---|---|
| Phototherapy | Figure 2 | Figure 3 |
| Exchange transfusion | Figure 5 | Figure 6 |

• Use gestational age and age in hours
• Figures 3 and 6 are for infants with a neurotoxicity risk factor other than gestational age
• Use Figure 6 also when the level is rising despite phototherapy
• Escalation level = 2 mg/dL below the exchange level`,citation:[1],options:[{label:"At or above the exchange level",next:"nnj-exchange",urgency:"critical"},{label:"Within 2 mg/dL of exchange, or above",description:"Escalation level",next:"nnj-escalate",urgency:"critical"},{label:"At or above phototherapy level",next:"nnj-phototherapy",urgency:"urgent"},{label:"Below phototherapy level",next:"nnj-home"}],summary:"Use the AAP curve for gestational age, hour of life and risk factors"},{id:"nnj-escalate",type:"info",module:3,title:"Escalation of Care",body:`**Medical emergency. Level within 2 mg/dL of exchange, or higher.** [1]

• Intensive phototherapy now
• IV hydration
• Call neonatology about urgent transfer to a NICU that can exchange; keep phototherapy and fluids running in transit
• Admit straight to the NICU when possible

**Send stat** [1]

• Total and direct bilirubin, CBC, albumin, chemistries, type and crossmatch
• Total bilirubin at least every 2 hours

**Positive direct antiglobulin test (isoimmune hemolysis)** [1]

• [IVIG](#/drug/ivig/neonatal) 0.5 to 1 g/kg over 2 hours is an option; may repeat in 12 hours
• Benefit is unclear and observational studies link it to necrotizing enterocolitis

**Bilirubin to albumin ratio** may also support exchange. [1]

| Gestation | No risk factor | With risk factor |
|---|---|---|
| 38 weeks or more | 8.0 or higher | 7.2 or higher |
| 35 to 37 weeks | 7.2 or higher | 6.8 or higher |`,citation:[1],next:"nnj-escalate-q",summary:"Phototherapy, IV fluids, neonatology and bilirubin every 2 hours",safetyLevel:"critical"},{id:"nnj-escalate-q",type:"question",module:3,title:"Repeat level and exam",body:"Recheck the infant and the total bilirubin every 2 hours. [1]",citation:[1],options:[{label:"At or above exchange level, or encephalopathy",next:"nnj-exchange",urgency:"critical"},{label:"Below exchange level, no encephalopathy",next:"nnj-nicu",urgency:"urgent"}],summary:"Exchange level or encephalopathy means exchange transfusion"},{id:"nnj-exchange",type:"result",module:4,title:"Urgent Exchange Transfusion",body:`**Indications** [1]

• Intermediate or advanced acute bilirubin encephalopathy
• Total bilirubin at or above the exchange level

If the level falls below the exchange level before the exchange starts and there is no encephalopathy, it may be deferred while phototherapy continues and bilirubin is checked every 2 hours. [1]

**While arranging**

• Intensive phototherapy and IV fluids, including during transfer [1]
• Type and crossmatch, albumin, CBC [1]
• Blood product: washed red cells mixed with thawed plasma, hematocrit about 40% [1]`,recommendation:"Call neonatology now for urgent exchange transfusion in a NICU. Continue intensive phototherapy and IV fluids during transfer.",citation:[1],confidence:"definitive",safetyLevel:"critical"},{id:"nnj-nicu",type:"result",module:4,title:"NICU Admission",body:`• Intensive phototherapy and IV hydration [1]
• Total bilirubin at least every 2 hours until below the escalation level [1]
• Watch for arching, high-pitched cry, apnea: these call for exchange [1]`,recommendation:"Admit to a NICU that can perform exchange transfusion.",treatment:{firstLine:{drug:"IVIG (only with positive direct antiglobulin test)",dose:"0.5-1 g/kg",route:"IV",frequency:"Over 2 hours; may repeat once in 12 hours",duration:"1 to 2 doses",notes:"Optional. Phototherapy is the treatment; IVIG does not replace exchange."},monitoring:"Total bilirubin at least every 2 hours. Watch the abdomen for necrotizing enterocolitis."},citation:[1],confidence:"recommended",safetyLevel:"critical"},{id:"nnj-phototherapy",type:"result",module:4,title:"Phototherapy",body:`**Intensive phototherapy** [1]

• Blue LED, about 475 nm, at least 30 µW/cm² per nm, as much skin as possible
• Keep feeding, at least 8 times a day. Short breaks to breastfeed are fine
• No water or dextrose water
• IV fluid only for dehydration that feeding cannot correct, or at escalation level

**Follow** [1]

• Total bilirubin within 12 hours of starting; sooner when young, high or rising fast
• CBC and the hemolysis workup
• Stopping is an option once bilirubin is 2 mg/dL or more below the level that applied when it was started
• Expect rebound if started under 48 hours of age, hemolysis, or under 38 weeks

**Home phototherapy** is an option only after discharge when all apply: 38 weeks or more, 48 hours old or more, well and feeding, no neurotoxicity risk factor, no earlier phototherapy, no more than 1 mg/dL above the level, LED device available without delay, daily bilirubin possible. [1]`,recommendation:"Admit for intensive phototherapy. Home phototherapy only if every home criterion is met.",citation:[1],confidence:"recommended",safetyLevel:"warning"},{id:"nnj-home",type:"result",module:4,title:"Below Treatment Level",body:`**Before discharge**

• Note how far the level is below the phototherapy curve; the closer it is, the sooner the recheck [1]
• Set the date, time and place of the next bilirubin check [1]
• If that cannot be arranged, delay discharge [1]
• Feeding at least 8 times in 24 hours, with a weight check [1]

**Return now** for poor feeding, sleepiness that is hard to wake, high-pitched cry, arching, fever, pale stool, or worsening yellow color. Most of these are on the [CDC jaundice warning signs page](https://archive.cdc.gov/www_cdc_gov/ncbddd/jaundice/facts.html); fever and pale stool are added here as a precaution.

Still yellow at 2 weeks (formula) or 3 to 4 weeks (breast): repeat total and direct bilirubin. [1]`,recommendation:"Discharge with a booked bilirubin recheck and clear return precautions.",citation:[1,3],confidence:"recommended"}],n=e.length,i=["Danger Signs","Bilirubin","Treatment","Disposition"],o=[{num:1,text:"Kemper AR, Newman TB, Slaughter JL, et al. Clinical Practice Guideline Revision: Management of Hyperbilirubinemia in the Newborn Infant 35 or More Weeks of Gestation. Pediatrics. 2022;150(3):e2022058859. https://doi.org/10.1542/peds.2022-058859"},{num:2,text:"Fawaz R, Baumann U, Ekong U, et al. Guideline for the Evaluation of Cholestatic Jaundice in Infants: Joint Recommendations of NASPGHAN and ESPGHAN. J Pediatr Gastroenterol Nutr. 2017;64(1):154-168. Abstract. https://pubmed.ncbi.nlm.nih.gov/27429428/"},{num:3,text:"Hsiao CH, Chang MH, Chen HL, et al. Universal screening for biliary atresia using an infant stool color card in Taiwan. Hepatology. 2008;47(4):1233-1240. https://pubmed.ncbi.nlm.nih.gov/18306391/"},{num:4,text:"Serinet MO, Wildhaber BE, Broué P, et al. Impact of age at Kasai operation on its results in late childhood and adolescence: a rational basis for biliary atresia screening. Pediatrics. 2009;123(5):1280-1286. https://pubmed.ncbi.nlm.nih.gov/19403492/"}];export{n as NEONATAL_JAUNDICE_NODE_COUNT,e as NEONATAL_JAUNDICE_NODES,i as NEONATAL_JAUNDICE_MODULE_LABELS,t as NEONATAL_JAUNDICE_CRITICAL_ACTIONS,o as NEONATAL_JAUNDICE_CITATIONS};
