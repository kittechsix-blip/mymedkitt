import"./shared-ak41wf4b.js";var n=[{text:"Bile-stained vomit or severe belly pain: assume a surgical cause until proven otherwise",nodeId:"pge-mimics"},{text:"Shock: normal saline 10 mL/kg rapidly (NICE) or 20 mL/kg (PALS); reassess and repeat",nodeId:"pge-iv"},{text:"Oral or tube rehydration before IV when not in shock",nodeId:"pge-ors"},{text:"Bloody stool: stool testing, watch for HUS",nodeId:"pge-blood"}],e=[{id:"pge-start",type:"info",module:1,title:"Gastroenteritis in a Child",body:`[Gastroenteritis & Dehydration in Children Steps Summary](#/info/peds-gastroenteritis-steps)

**First minutes** [1]

• Look for shock: decreased consciousness, pale or mottled skin, cold extremities, weak peripheral pulses, slow capillary refill
• Low blood pressure means decompensated shock
• Shock: go to [IV fluids](#/node/pge-iv) now
• Ask about urine output, stools and vomits in the past 24 hours, what the child has kept down, travel, sick contacts
• Weigh the child

**Higher risk of dehydration** [1]

• Under 1 year, especially under 6 months; low birth weight
• More than 5 diarrheal stools or more than 2 vomits in 24 hours
• Not offered or not keeping down extra fluids
• Breastfeeding stopped during the illness; malnutrition`,citation:[1],next:"pge-mimics",summary:"Treat shock first, then make sure this is really gastroenteritis",safetyLevel:"critical"},{id:"pge-mimics",type:"info",module:1,title:"Is It Really Gastroenteritis?",body:`**Any of these points to another diagnosis.** [1]

| Finding | Think of |
|---|---|
| Bile-stained (green) vomit | Bowel obstruction: urgent surgical review |
| Severe or localized belly pain, distension, rebound | [Appendicitis](#/tree/peds-appendicitis), [Intussusception](#/tree/intussusception) |
| Forceful vomiting in a young infant | [Pyloric Stenosis](#/tree/pyloric-stenosis) |
| Fast or deep breathing, altered consciousness | [Diabetic ketoacidosis](#/tree/peds-dka), sepsis, poisoning |
| Neck stiffness, bulging fontanelle, non-blanching rash | Meningitis, sepsis, raised intracranial pressure |
| Temperature 38 °C or higher under 3 months, or 39 °C or higher at 3 months and older | [Fever in a child](#/tree/peds-fever), [urine infection](#/tree/uti-peds) |
| Blood or mucus in stool | [Blood in the stool](#/node/pge-blood) |

Vomiting with no diarrhea deserves a wider search. Check a glucose.`,citation:[1],next:"pge-grade",summary:"Green vomit, severe pain, high fever or altered mental status means look elsewhere",safetyLevel:"warning"},{id:"pge-grade",type:"question",module:2,title:"How Dry Is This Child?",body:`Score general appearance, eyes, mucous membranes and tears with the [Dehydration Scale](#/calculator/peds-dehydration-scale). [5][6]

| Clinical Dehydration Scale | Category |
|---|---|
| 0 | No dehydration |
| 1 to 4 | Some dehydration |
| 5 to 8 | Moderate to severe dehydration |

A score of 5 or more raises the chance of 6% or more fluid loss. A low score does not rule it out. [7]`,citation:[1,5,6,7],options:[{label:"Shock",next:"pge-iv",urgency:"critical"},{label:"Jittery, stiff, seizing or drowsy",next:"pge-sodium",urgency:"critical"},{label:"Under 3 months old",next:"pge-infant",urgency:"urgent"},{label:"Blood in the stool",next:"pge-blood",urgency:"urgent"},{label:"Dehydrated and vomiting",next:"pge-ondansetron",urgency:"urgent"},{label:"Dehydrated, able to drink",next:"pge-ors"},{label:"Not dehydrated",next:"pge-home"}],summary:"Score 0 none, 1 to 4 some, 5 to 8 moderate to severe dehydration"},{id:"pge-ondansetron",type:"info",module:3,title:"Ondansetron for Vomiting",body:`**One oral dose, 6 months and older**, for vomiting with mild to moderate dehydration or a failed oral trial. [3]

[Ondansetron](#/drug/ondansetron/pediatric gastroenteritis) 0.15 mg/kg (max 8 mg), or by weight [3]

| Weight | Oral dose |
|---|---|
| 8 to 15 kg | 2 mg |
| 15 to 30 kg | 4 mg |
| Over 30 kg | 6 to 8 mg |

• Start oral rehydration 15 to 30 minutes later [3]
• In 215 children, vomiting during rehydration fell from 35% to 14% and IV fluids from 31% to 14% [4]
• Not routine when moderate to severe diarrhea is the main problem: diarrhea is the commonest side effect [3]
• No routine ECG before a single oral dose without known risk factors. Check for long QT and other QT drugs [3]
• Repeat doses have not shown benefit [3]`,citation:[3,4],next:"pge-ors",summary:"One oral ondansetron dose, then start fluids 15 to 30 minutes later"},{id:"pge-ors",type:"info",module:3,title:"Oral Rehydration",body:`**Oral rehydration solution first**, unless IV fluid is needed. [1][2]

**Dehydrated** [1]

• Low-osmolarity solution, 240 to 250 mOsm/L
• 50 mL/kg over 4 hours for the deficit, plus maintenance fluid
• Small amounts, often: syringe or spoon
• Keep breastfeeding. No solid food during rehydration
• No juice or carbonated drinks. If the child refuses the solution and has no warning signs, usual milk or water can be added

**Cannot drink or keeps vomiting:** give it by nasogastric tube. [1] Enteral rehydration is better than IV. [2]

**Not dehydrated** [1]

• Usual feeds and plenty of fluids; offer solution if at higher risk
• NICE advises against fruit juice. A trial of 647 children aged 6 to 60 months with minimal dehydration found fewer treatment failures with half-strength apple juice then preferred fluids (16.7% vs 25.0%) [8]

**Failing:** warning signs getting worse, or vomiting the solution again and again: [IV fluids](#/node/pge-iv). [1]`,citation:[1,2,8],next:"pge-dispo",summary:"50 mL/kg over 4 hours plus maintenance, in small frequent sips"},{id:"pge-iv",type:"info",module:3,title:"IV Fluids",body:`**Use IV fluid for** shock, deterioration with warning signs despite oral fluids, or persistent vomiting of oral or tube fluids. [1]

**Shock** [1][12]

1. 0.9% sodium chloride 10 mL/kg rapidly (NICE) or 20 mL/kg (PALS); reassess and repeat [1][12]
2. Still shocked: repeat the bolus at once and look for another cause
3. Still shocked after two: call pediatric intensive care

**Rehydration** (sodium not high) [1]

| Situation | Fluid | Volume |
|---|---|---|
| Was shocked | 0.9% sodium chloride, with or without 5% glucose | 100 mL/kg deficit plus maintenance |
| Not shocked | 0.9% sodium chloride, with or without 5% glucose | 50 mL/kg deficit plus maintenance |

**Stable child who failed oral fluids:** 20 mL/kg of 0.9% saline over 1 hour is a usual start. 60 mL/kg gave no benefit in 226 children. [9]

**Maintenance per day:** 100 mL/kg for the first 10 kg, 50 mL/kg for the next 10 kg, 20 mL/kg above 20 kg. Over 24 hours males rarely need more than 2500 mL, females 2000 mL. [11]

• Sodium, potassium, urea, creatinine and glucose at the start, then repeat [1]
• Add potassium once the level is known [1]
• Low glucose: [age-based dextrose](#/tree/peds-electrolyte-emergencies/node/pee-hypoglycemia)
• Go back to oral fluid early [1]`,citation:[1,9,11,12],next:"pge-dispo",summary:"Shock: 10 mL/kg rapidly (NICE) or 20 mL/kg (PALS); reassess and repeat",safetyLevel:"critical"},{id:"pge-sodium",type:"info",module:4,title:"High or Low Sodium",body:`**Suspect high sodium** with jitteriness, increased tone, brisk reflexes, seizure, drowsiness or coma. [1]

• Send electrolytes and glucose now
• High sodium: get expert advice, use isotonic fluid and replace the deficit slowly. Fast correction is dangerous [1]
• Not in shock: oral rehydration solution is still appropriate [1]
• Correction limits: [high sodium](#/tree/peds-electrolyte-emergencies/node/pee-hyper-na)
• Low sodium, or a child given large volumes of water: [low sodium](#/tree/peds-electrolyte-emergencies/node/pee-hypo-na)`,citation:[1],next:"pge-iv",summary:"Neurologic signs need a sodium level now; correct high sodium slowly",safetyLevel:"critical"},{id:"pge-blood",type:"info",module:4,title:"Blood in the Stool",body:`**Send stool microbiology** for blood or mucus, suspected sepsis or low immunity. [1]

• Think of Shiga toxin E. coli and hemolytic uremic syndrome: pallor, bruising, low urine output. Workup and monitoring: [STEC & HUS](#/tree/peds-stec-hus)
• Intermittent severe pain or lethargy with blood: [Intussusception](#/tree/intussusception)
• No routine antibiotics. Bloody diarrhea with possible Shiga toxin E. coli: give no antibiotics until the stool result is back. Exceptions: sepsis, an infant under 3 months with a suspected bacterial cause, an ill child with documented fever and dysentery presumed to be Shigella, or recent international travel with a temperature of 38.5 °C or higher. [1][13] [STEC & HUS](#/tree/peds-stec-hus)

**Antibiotics are indicated for** [1]

• Suspected or confirmed sepsis, or spread outside the gut (blood culture first)
• Salmonella under 6 months, or with malnutrition or low immunity
• C. difficile colitis, giardiasis, dysenteric shigellosis or amebiasis, cholera
• Recent travel: get specialist advice on the choice

**No antidiarrheal drugs.** [1]`,citation:[1,13],next:"pge-dispo",summary:"Test the stool, exclude HUS and intussusception, no routine antibiotics",safetyLevel:"warning"},{id:"pge-infant",type:"info",module:4,title:"Young Infant",body:`**Under 3 months, gastroenteritis is a diagnosis of exclusion.**

• 38 °C or higher: work it up as [fever in a young infant](#/tree/peds-fever) [1]
• Green vomit: urgent surgical review [1]
• Forceful vomiting after feeds: [Pyloric Stenosis](#/tree/pyloric-stenosis)
• Infants dry out fastest, most of all under 6 months [1]
• Keep breastfeeding and add oral rehydration solution [1]
• Check glucose and sodium if unwell or needing IV fluid [1]
• The Dehydration Scale was derived from 1 month of age [6]
• The ondansetron advice above starts at 6 months [3]

Have a low threshold to observe or admit.`,citation:[1,3,6],next:"pge-dispo",summary:"Under 3 months: exclude sepsis and surgical causes first",safetyLevel:"warning"},{id:"pge-dispo",type:"question",module:5,title:"Home or Stay?",body:"Reassess after the fluid trial: appearance, pulse, capillary refill, urine, what stayed down. [1]",citation:[1],options:[{label:"Had shock, needs IV fluid, or sodium abnormal",next:"pge-admit",urgency:"critical"},{label:"Still dehydrated or cannot keep fluids down",next:"pge-admit",urgency:"urgent"},{label:"HUS, surgical cause or sepsis possible",next:"pge-admit",urgency:"urgent"},{label:"Family cannot manage or return",next:"pge-admit"},{label:"Rehydrated and drinking",next:"pge-home"}],summary:"Home only when rehydrated, drinking and safe to return"},{id:"pge-admit",type:"result",module:5,title:"Admit or Observe",body:`• Continue oral or tube rehydration where possible [1][2]
• Repeat electrolytes and glucose while on IV fluid [1]
• Record intake, stool, vomit and urine
• Shock that does not correct with two boluses: pediatric intensive care [1]`,recommendation:"Admit or observe for shock, IV fluid, abnormal sodium, ongoing dehydration, a possible serious cause or unsafe home care.",citation:[1,2],confidence:"recommended",safetyLevel:"warning"},{id:"pge-home",type:"result",module:5,title:"Discharge",body:`**Feeding** [1]

• Full-strength milk and usual food straight away
• Plenty of usual fluids; avoid juice and carbonated drinks until diarrhea stops
• Higher risk of drying out: 5 mL/kg of oral rehydration solution after each large watery stool

**Expected course** [1]

• Vomiting usually 1 to 2 days, mostly gone by 3
• Diarrhea usually 5 to 7 days, mostly gone by 2 weeks

**Return now** for looking more unwell, irritability or lethargy, less urine, pale or mottled skin, cold hands or feet, green vomit, bad belly pain or blood in the stool. [1]

**Spread** [1]

• Wash hands with soap
• No school or child care until 48 hours after the last episode
• No swimming pool for 2 weeks after the last diarrhea

**Probiotics:** the European guideline lists Lactobacillus GG as effective. A later trial in 971 children found no benefit. [2][10]`,recommendation:"Home with oral rehydration, usual feeding and clear return precautions. Follow up if it outlasts the expected course.",citation:[1,2,10],confidence:"recommended"}],t=e.length,i=["Danger","Dehydration","Treat","Special Cases","Disposition"],o=[{num:1,text:"National Institute for Health and Care Excellence. Diarrhoea and vomiting caused by gastroenteritis in under 5s: diagnosis and management. Clinical guideline CG84, 2009. https://www.nice.org.uk/guidance/cg84/chapter/Recommendations"},{num:2,text:"Guarino A, Ashkenazi S, Gendrel D, Lo Vecchio A, Shamir R, Szajewska H. ESPGHAN/ESPID evidence-based guidelines for the management of acute gastroenteritis in children in Europe: update 2014. J Pediatr Gastroenterol Nutr. 2014;59(1):132-152. https://pubmed.ncbi.nlm.nih.gov/24739189/"},{num:3,text:"Canadian Paediatric Society, Acute Care Committee. Oral ondansetron for acute gastroenteritis in infants and children (practice point). https://cps.ca/en/documents/position/oral-ondansetron"},{num:4,text:"Freedman SB, Adler M, Seshadri R, Powell EC. Oral ondansetron for gastroenteritis in a pediatric emergency department. N Engl J Med. 2006;354(16):1698-1705. https://pubmed.ncbi.nlm.nih.gov/16625009/"},{num:5,text:"Goldman RD, Friedman JN, Parkin PC. Validation of the clinical dehydration scale for children with acute gastroenteritis. Pediatrics. 2008;122(3):545-549. https://pubmed.ncbi.nlm.nih.gov/18762524/"},{num:6,text:"Pringle K, Shah SP, Umulisa I, et al. Comparing the accuracy of the three popular clinical dehydration scales in children with diarrhea (table of Clinical Dehydration Scale signs). Int J Emerg Med. 2011;4:58. https://pmc.ncbi.nlm.nih.gov/articles/PMC3182880/"},{num:7,text:"Falszewska A, Szajewska H, Dziechciarz P. Diagnostic accuracy of three clinical dehydration scales: a systematic review. Arch Dis Child. 2018;103(4):383-388. https://pubmed.ncbi.nlm.nih.gov/29089317/"},{num:8,text:"Freedman SB, Willan AR, Boutis K, Schuh S. Effect of dilute apple juice and preferred fluids vs electrolyte maintenance solution on treatment failure among children with mild gastroenteritis: a randomized clinical trial. JAMA. 2016;315(18):1966-1974. https://pubmed.ncbi.nlm.nih.gov/27131100/"},{num:9,text:"Freedman SB, Parkin PC, Willan AR, Schuh S. Rapid versus standard intravenous rehydration in paediatric gastroenteritis: pragmatic blinded randomised clinical trial. BMJ. 2011;343:d6976. https://pubmed.ncbi.nlm.nih.gov/22094316/"},{num:10,text:"Schnadower D, Tarr PI, Casper TC, et al. Lactobacillus rhamnosus GG versus placebo for acute gastroenteritis in children. N Engl J Med. 2018;379(21):2002-2014. https://pubmed.ncbi.nlm.nih.gov/30462938/"},{num:11,text:"National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital. NICE guideline NG29. https://www.nice.org.uk/guidance/ng29/chapter/Recommendations"},{num:12,text:"American Heart Association. 2020 PALS Science Summary Table (initial bolus 20 mL/kg for shock; 10 or 20 mL/kg aliquots with frequent reassessment in septic shock). https://cpr.heartandstroke.ca/resource/PALS2020ScienceSummaryTableEN Guideline: Topjian AA, et al. Circulation. 2020;142(16 suppl 2):S469-S523. doi:10.1161/CIR.0000000000000901"},{num:13,text:"Shane AL, Mody RK, Crump JA, et al. 2017 Infectious Diseases Society of America Clinical Practice Guidelines for the Diagnosis and Management of Infectious Diarrhea. Clin Infect Dis. 2017;65(12):e45-e80. https://pmc.ncbi.nlm.nih.gov/articles/PMC5850553/"}];export{t as PEDS_GASTROENTERITIS_NODE_COUNT,e as PEDS_GASTROENTERITIS_NODES,i as PEDS_GASTROENTERITIS_MODULE_LABELS,n as PEDS_GASTROENTERITIS_CRITICAL_ACTIONS,o as PEDS_GASTROENTERITIS_CITATIONS};
