import"./shared-5v15kf1h.js";var a=[{id:"lgib-start",type:"question",module:1,title:"Lower GI Bleed — Initial Assessment",body:`**Lower GI bleeding** originates distal to the ligament of Treitz. Presents as hematochezia (bright red blood per rectum), maroon stool, or melena (if slow transit).

**First priority:** Assess hemodynamic status.

• HR, BP, orthostatic vitals
• Shock Index (HR/SBP) — >1.0 suggests significant bleeding
• Mental status, skin perfusion
• Signs of hypovolemic shock

**CRITICAL:** Up to 15% of apparent LGIB is actually brisk UGIB. Consider NGT aspirate or EGD if hemodynamically unstable with unclear source.`,citation:[1,2],calculatorLinks:[{id:"shock-index",label:"Shock Index"},{id:"oakland-score",label:"Oakland Score"}],options:[{label:"Hemodynamically Unstable",description:"SBP <90, HR >100, shock index >1, altered mental status",next:"lgib-unstable",urgency:"critical"},{label:"Hemodynamically Stable",description:"Normal vitals, no signs of shock",next:"lgib-stable-risk"}],summary:"Assess hemodynamics first; shock index >1 = significant bleed; 15% of apparent LGIB is brisk UGIB",safetyLevel:"critical"},{id:"lgib-unstable",type:"info",module:1,title:"Hemodynamically Unstable LGIB",body:`**Immediate priorities:**

**1. Large-bore IV access** — two 18G or larger

**2. Type and crossmatch** — anticipate transfusion

**3. Activate massive transfusion protocol** if:
• Shock Index >1.0 with ongoing bleeding
• Estimated blood loss >30% blood volume
• Lactate >4 mmol/L

**4. Rule out UGIB** — NGT aspirate or early EGD if:
• Hematemesis or coffee-ground emesis
• BUN/Cr ratio >30
• Hemodynamically unstable with unclear source

**5. Resuscitate** → proceed to resuscitation module`,citation:[1,3],next:"lgib-resuscitation",summary:"Large-bore IV, type & cross, consider MTP if shock index >1; rule out UGIB with NGT if unstable",safetyLevel:"critical"},{id:"lgib-stable-risk",type:"info",module:2,title:"Risk Stratification — Oakland Score",body:`[Oakland Score Calculator](#/calculator/oakland-score)

**Oakland Score** predicts safe discharge in LGIB. Components:
• Age (0-2 pts)
• Sex (0-1 pts)
• Previous LGIB admission (0-1 pts)
• DRE findings (0-1 pts)
• Heart rate (0-3 pts)
• Systolic BP (0-5 pts)
• Hemoglobin (0-22 pts)

**Interpretation:**
• **Score ≤8:** 95% probability of safe discharge — consider outpatient management
• **Score >8:** Recommend admission for monitoring/intervention

**Additional high-risk features:**
• Anticoagulation use ([warfarin](#/drug/warfarin/reversal), DOACs)
• Active malignancy
• Cirrhosis with coagulopathy
• Recent procedure (colonoscopy, polypectomy)`,citation:[2,4],calculatorLinks:[{id:"oakland-score",label:"Oakland Score"}],next:"lgib-oakland-result",summary:"Oakland Score ≤8 = 95% safe discharge probability; >8 = admit for monitoring/intervention"},{id:"lgib-oakland-result",type:"question",module:2,title:"Oakland Score Result",body:"What is the patient's Oakland Score?",citation:[2,4],options:[{label:"Score ≤8 — Low Risk",description:"95% safe discharge probability",next:"lgib-low-risk"},{label:"Score 9-16 — Intermediate Risk",description:"Consider admission, individualize",next:"lgib-intermediate"},{label:"Score >16 — High Risk",description:"Admit for monitoring and intervention",next:"lgib-high-risk",urgency:"urgent"}],summary:"≤8 = low risk (outpatient); 9-16 = intermediate (individualize); >16 = high risk (admit)"},{id:"lgib-low-risk",type:"info",module:2,title:"Low-Risk LGIB (Oakland ≤8)",body:`**Safe for outpatient management** in most cases.

**Criteria for discharge:**
• Hemodynamically stable throughout observation
• No significant drop in hemoglobin
• Bleeding has stopped or minimal
• Able to tolerate oral intake
• Reliable follow-up available
• No high-risk features (anticoagulation, malignancy, cirrhosis)

**Discharge plan:**
• GI follow-up for outpatient colonoscopy within 7-14 days
• Clear liquid diet → advance as tolerated
• Hold anticoagulation per GI guidance
• Return precautions: recurrent bleeding, lightheadedness, syncope, hematemesis`,citation:[2,4],next:"lgib-disposition",summary:"Oakland ≤8 = outpatient colonoscopy within 7-14 days; ensure stable, no high-risk features"},{id:"lgib-intermediate",type:"question",module:2,title:"Intermediate-Risk LGIB",body:`**Oakland Score 9-16** — individualize disposition.

**Factors favoring admission:**
• Ongoing bleeding
• Anticoagulation use
• Comorbidities (cardiac, renal, hepatic)
• Poor social support or unreliable follow-up
• Anemia requiring transfusion

**Factors favoring observation/discharge:**
• Bleeding stopped
• Hemoglobin stable
• Young, otherwise healthy
• Excellent follow-up`,citation:[2],options:[{label:"Admit for Monitoring",description:"High-risk features present or clinical concern",next:"lgib-high-risk"},{label:"Discharge with Close Follow-up",description:"Low-risk features, bleeding stopped, reliable f/u",next:"lgib-disposition"}],summary:"Individualize Oakland 9-16: admit if ongoing bleeding, anticoagulation, comorbidities; discharge if stable + f/u"},{id:"lgib-high-risk",type:"info",module:2,title:"High-Risk LGIB",body:`**Oakland Score >16 or high-risk features** — admit for monitoring and intervention.

**Management:**
• NPO for potential colonoscopy/intervention
• Continuous telemetry monitoring
• Serial hemoglobin q6-8h
• Type and screen (crossmatch if anticipated transfusion)
• GI consultation for colonoscopy timing

**Assess for anticoagulation reversal** if applicable:
• [Warfarin](#/drug/warfarin/reversal): Vitamin K + 4-factor PCC
• [Dabigatran](#/drug/idarucizumab/reversal): Idarucizumab
• Xa inhibitors: 4F-PCC (andexanet alfa is no longer marketed in the US)`,citation:[1,2,5],next:"lgib-resuscitation",summary:"Oakland >16: NPO, telemetry, serial Hgb, GI consult; reverse anticoagulation if present",safetyLevel:"warning"},{id:"lgib-resuscitation",type:"info",module:3,title:"Resuscitation & Transfusion",body:`**IV Fluid Resuscitation:**
• Balanced crystalloid (LR preferred over NS)
• Avoid over-resuscitation — may worsen bleeding
• Target MAP ≥65 mmHg

**Transfusion Thresholds:**
• **Hgb <7 g/dL** — transfuse in stable patients
• **Hgb <8 g/dL** — transfuse if cardiovascular disease or symptomatic
• **Active hemorrhage** — transfuse regardless of Hgb

**Massive Transfusion Protocol:**
• Activate if shock index >1.0 + ongoing bleeding
• Target 1:1:1 ratio (pRBC:FFP:platelets)
• Do NOT give tranexamic acid (TXA): the ACG 2023 guideline recommends against antifibrinolytics in LGIB after the HALT-IT trial showed no mortality benefit and increased venous thromboembolism

**Coagulopathy Correction:**
• Platelets if <30k (target >50k before endoscopy) with active bleeding
• FFP if INR >2.5 and unstable despite resuscitation; endoscopy is generally safe at INR ≤2.5
• Fibrinogen replacement if <150 mg/dL
• Avoid routine anticoagulation reversal unless hemodynamically unstable despite resuscitation`,citation:[1,3,5],treatment:{firstLine:{drug:"Packed Red Blood Cells",dose:"1-2 units",route:"IV",frequency:"As needed",duration:"Until Hgb target reached",notes:"Threshold: <7 g/dL stable, <8 g/dL cardiac disease, any Hgb if active hemorrhage"},alternative:{drug:"Platelet transfusion",dose:"Target platelets >50k before endoscopy",route:"IV",frequency:"As needed for active bleeding",duration:"Until target reached",notes:"Transfuse for platelets <30k with active bleeding; do NOT use TXA (ACG 2023 recommends against antifibrinolytics; HALT-IT showed no benefit and increased VTE)"},monitoring:"Serial Hgb q4-6h during active bleeding; coagulation studies; hemodynamics"},next:"lgib-imaging",summary:"Transfuse Hgb <7 (stable) or <8 (cardiac); MTP if shock + ongoing bleeding; do NOT give TXA (ACG recommends against)",safetyLevel:"warning"},{id:"lgib-imaging",type:"question",module:4,title:"Imaging & Localization",body:`**Goal:** Identify bleeding source to guide intervention.

**Imaging options based on hemodynamic status:**

**CTA (CT Angiography):**
• First-line for hemodynamically significant bleeding
• Detects bleeding rates ≥0.3-0.5 mL/min
• Can localize for embolization or surgery

**Colonoscopy:**
• First-line for stable patients
• Diagnostic AND therapeutic
• Timing (ACG 2023): NONURGENT colonoscopy for most — urgent colonoscopy within 24h does NOT improve rebleeding, mortality, or other outcomes. If inpatient colonoscopy is planned, perform it at the next available nonurgent opportunity during the admission. Reserve urgent colonoscopy for ongoing hemodynamically significant bleeding.

**Nuclear Medicine (Tagged RBC Scan):**
• Detects slower bleeding (0.1-0.4 mL/min)
• Less specific for localization
• Useful if intermittent bleeding`,citation:[1,6],options:[{label:"CTA First",description:"Hemodynamically significant or unstable",next:"lgib-cta",urgency:"urgent"},{label:"Colonoscopy First",description:"Stable patient, diagnostic + therapeutic intent",next:"lgib-colonoscopy"},{label:"Nuclear Medicine Scan",description:"Intermittent bleeding, stable patient",next:"lgib-nuclear"}],summary:"CTA for unstable/significant; colonoscopy for stable (diagnostic + therapeutic); nuclear for intermittent"},{id:"lgib-cta",type:"info",module:4,title:"CT Angiography",body:`**CTA abdomen/pelvis with arterial and venous phases.**

**Sensitivity:** 85-90% for active bleeding ≥0.3-0.5 mL/min

**Findings indicating active bleeding:**
• Contrast extravasation into bowel lumen
• "Spot sign" — focus of high attenuation

**If CTA positive:**
• Localization guides IR embolization or surgical planning
• Proceed to angiography with embolization if IR available

**If CTA negative:**
• Bleeding may have stopped or be too slow
• Proceed to colonoscopy when stable
• Consider nuclear medicine scan if intermittent`,citation:[6],next:"lgib-intervention",summary:"CTA detects ≥0.3-0.5 mL/min; positive → IR embolization; negative → colonoscopy or nuclear scan"},{id:"lgib-colonoscopy",type:"info",module:4,title:"Colonoscopy",body:`**Timing (ACG 2023):**
• **NONURGENT colonoscopy** for most hospitalized patients — urgent colonoscopy within 24h does NOT improve rebleeding, mortality, transfusion, or LOS. In stable patients, within 14 days is as effective as within 24h.
• **Urgent** only for ongoing hemodynamically significant bleeding not controlled by resuscitation (consider CTA ± embolization first in the unstable patient)
• **Elective/outpatient** for low-risk patients (Oakland ≤8) within 7-14 days

**Bowel prep:**
• Rapid prep (4-6L PEG over 3-4h) improves visualization
• Do NOT skip prep: unprepped colonoscopy is not recommended (ACG 2023) unless the source is known to be anorectal or distal colon. For urgent colonoscopy give 4-6 L PEG over 3-4 h until effluent is clear

**Therapeutic interventions:**
• Hemostatic clips
• Epinephrine injection
• Thermal coagulation (APC, bipolar)
• Band ligation for internal hemorrhoids (external hemorrhoids are never banded)

**Common findings:**
• Diverticulosis (30-65%)
• Hemorrhoids (5-20%)
• Angiodysplasia (3-15%)
• Post-polypectomy bleeding
• Colorectal neoplasm`,citation:[1,6],next:"lgib-intervention",summary:"NONURGENT colonoscopy for most (ACG 2023: 24h does not beat 14d); urgent only for ongoing significant bleeding; therapeutic options include clips, injection, coagulation"},{id:"lgib-nuclear",type:"info",module:4,title:"Nuclear Medicine Scan",body:`**Tagged RBC Scintigraphy:**
• Detects bleeding rates as low as 0.1-0.4 mL/min
• More sensitive than CTA for slow/intermittent bleeding
• Can be imaged up to 24h after injection

**Limitations:**
• Less anatomically precise than CTA
• May localize to region but not exact site
• Requires 2-phase imaging (immediate + delayed)

**If positive:**
• Guides subsequent CTA or angiography for embolization
• Guides surgical planning if intervention needed

**If negative:**
• Bleeding has stopped — proceed to elective colonoscopy
• Consider capsule endoscopy for obscure bleeding`,citation:[6],next:"lgib-intervention",summary:"Tagged RBC scan detects 0.1-0.4 mL/min; useful for intermittent bleeding; guides angiography if positive"},{id:"lgib-intervention",type:"question",module:5,title:"Intervention Decision",body:`**Based on imaging and clinical status, select intervention pathway:**

**IR Embolization:**
• Source identified on CTA/angiography
• Ongoing bleeding despite resuscitation
• Hemodynamically unstable for colonoscopy

**Colonoscopic Therapy:**
• Source identified or suspected
• Hemodynamically stable
• Amenable to endoscopic treatment

**Surgical Consultation:**
• Failed endoscopic/IR therapy
• Hemodynamic instability despite resuscitation
• Massive bleeding requiring emergent intervention
• Known surgical pathology (perforation, ischemia)`,citation:[1,6],options:[{label:"IR Embolization",description:"CTA-positive, ongoing bleeding, unstable for colonoscopy",next:"lgib-embolization",urgency:"urgent"},{label:"Colonoscopic Therapy",description:"Stable, endoscopically treatable source",next:"lgib-endoscopic-tx"},{label:"Surgical Consultation",description:"Failed other therapies or surgical indication",next:"lgib-surgery",urgency:"critical"},{label:"Observation Only",description:"Bleeding stopped, no intervention needed",next:"lgib-disposition"}],summary:"IR embolization if CTA+/unstable; colonoscopy if stable; surgery if failed other therapies or emergent indication"},{id:"lgib-embolization",type:"info",module:5,title:"IR Embolization",body:`**Angiography with selective embolization.**

**Technique:**
• Selective catheterization of mesenteric vessels
• Provocative angiography if no active bleeding seen
• Embolization with microcoils, particles, or gelfoam

**Success rate:** 70-90% for acute control

**Complications:**
• Bowel ischemia (5-10%)
• Access site hematoma
• Rebleeding (15-25%)

**Post-embolization care:**
• Monitor for abdominal pain, fever (ischemia signs)
• Serial lactate and abdominal exams
• Surgery consultation if signs of bowel necrosis`,citation:[6],next:"lgib-disposition",summary:"IR embolization 70-90% success; 5-10% bowel ischemia risk; monitor for ischemia signs post-procedure",safetyLevel:"warning"},{id:"lgib-endoscopic-tx",type:"info",module:5,title:"Colonoscopic Therapy",body:`**Endoscopic hemostasis options:**

**Hemostatic clips:**
• First-line for most vascular lesions
• Diverticular bleeding, post-polypectomy

**Injection therapy:**
• Epinephrine 1:10,000 dilution
• Temporary hemostasis — combine with clips or thermal

**Thermal coagulation:**
• Argon plasma coagulation (APC) for angiodysplasia
• Bipolar coagulation for point bleeding

**Band ligation:**
• Internal hemorrhoids
• Rectal varices

**Post-procedure:**
• Observe for rebleeding (24-48h)
• Advance diet as tolerated
• Address anticoagulation with GI guidance`,citation:[1,6],next:"lgib-disposition",summary:"Clips for vascular lesions; epi injection + thermal for combined therapy; APC for angiodysplasia; bands for hemorrhoids"},{id:"lgib-surgery",type:"info",module:5,title:"Surgical Intervention",body:`**Indications for surgery:**
• Hemodynamic instability despite resuscitation
• Massive transfusion requirement (>6 units in 24h)
• Failed endoscopic and IR therapy
• Perforation or bowel ischemia
• Known surgical pathology (cancer, diverticulitis with perforation)

**Surgical options:**
• Segmental colectomy if source localized
• Subtotal colectomy if source not localized (higher morbidity)

**Pre-operative:**
• Optimize coagulation
• Cross-match adequate blood products
• Localize source if possible (reduces need for subtotal colectomy)`,citation:[1,6],next:"lgib-disposition",summary:"Surgery if failed other therapies, massive transfusion, or surgical pathology; localize source to avoid subtotal colectomy",safetyLevel:"critical"},{id:"lgib-disposition",type:"question",module:6,title:"Disposition",body:"Final disposition based on clinical course and intervention.",citation:[1,2],options:[{label:"ICU Admission",description:"Ongoing bleeding, hemodynamic instability, massive transfusion",next:"lgib-dispo-icu",urgency:"critical"},{label:"Floor Admission",description:"Stable but requires monitoring, intervention, or serial Hgb",next:"lgib-dispo-floor"},{label:"Discharge",description:"Low-risk, bleeding stopped, reliable follow-up",next:"lgib-dispo-discharge"}],summary:"ICU if unstable/ongoing bleed; floor if stable but needs monitoring; discharge if low-risk with f/u"},{id:"lgib-dispo-icu",type:"result",module:6,title:"ICU Admission",body:`**ICU criteria:**
• Hemodynamic instability requiring vasopressors
• Massive transfusion protocol activated
• Ongoing active bleeding
• Post-intervention monitoring (embolization, surgery)

**ICU orders:**
• Continuous telemetry
• Serial Hgb q4-6h
• Serial lactate
• Type and crossmatch 4+ units
• NPO
• GI and/or surgical consultation
• Consider IR on standby`,recommendation:"Admit to ICU. Continue resuscitation. Serial hemoglobin monitoring. GI/Surgery/IR consultation as needed.",citation:[1]},{id:"lgib-dispo-floor",type:"result",module:6,title:"Floor Admission",body:`**Floor admission criteria:**
• Hemodynamically stable
• Oakland Score >8 or high-risk features
• Requires monitoring or intervention
• Anemia requiring transfusion but stable

**Floor orders:**
• Telemetry monitoring
• Serial Hgb q6-8h × 24h
• Type and screen
• NPO until colonoscopy
• GI consultation for colonoscopy timing
• Hold anticoagulation per GI guidance`,recommendation:"Admit to floor. GI consultation for nonurgent colonoscopy (ACG 2023: urgent <24h does not improve outcomes). Serial hemoglobin monitoring. Address anticoagulation.",citation:[1,2]},{id:"lgib-dispo-discharge",type:"result",module:6,title:"Discharge",body:`**Discharge criteria:**
• Oakland Score ≤8
• Hemodynamically stable
• Bleeding stopped
• No high-risk features
• Reliable follow-up available

**Discharge plan:**
• GI follow-up for outpatient colonoscopy within 7-14 days
• Clear liquid diet × 24h → advance as tolerated
• Hold anticoagulation per GI guidance (if applicable)
• Iron supplementation if anemic
• [Iron deficiency](#/tree/anemia-workup/node/anemia-iron)

**Return precautions:**
• Recurrent bright red blood per rectum
• Lightheadedness or syncope
• Hematemesis or melena
• Abdominal pain`,recommendation:"Discharge with GI follow-up for outpatient colonoscopy in 7-14 days. Provide return precautions.",citation:[2,4]}],b=["Initial Assessment","Risk Stratification","Resuscitation","Imaging Decision","Intervention","Disposition"],c=[{text:"Rule out UGIB in unstable patients — up to 15% of apparent LGIB is brisk upper GI source",nodeId:"lgib-start"},{text:"Oakland Score ≤8 = 95% safe discharge probability",nodeId:"lgib-stable-risk"},{text:"Transfuse at Hgb <7 (stable) or <8 (cardiac disease)",nodeId:"lgib-resuscitation"},{text:"CTA first if hemodynamically significant; NONURGENT colonoscopy for stable patients (ACG 2023: urgent <24h does not improve outcomes)",nodeId:"lgib-imaging"},{text:"Reverse anticoagulation: Vitamin K + PCC for warfarin; idarucizumab for dabigatran",nodeId:"lgib-high-risk"}],d=[{num:1,text:"Strate LL, Gralnek IM. ACG Clinical Guideline: Management of Patients With Acute Lower Gastrointestinal Bleeding. Am J Gastroenterol. 2016;111(4):459-474."},{num:2,text:"Oakland K, Chadwick G, East JE, et al. Diagnosis and Management of Acute Lower Gastrointestinal Bleeding: Guidelines from the British Society of Gastroenterology. Gut. 2019;68(5):776-789."},{num:3,text:"Villanueva C, Colomo A, Bosch A, et al. Transfusion Strategies for Acute Upper Gastrointestinal Bleeding. N Engl J Med. 2013;368(1):11-21."},{num:4,text:"Oakland K, Jairath V, Uberoi R, et al. Derivation and Validation of a Novel Risk Score for Safe Discharge After Acute Lower Gastrointestinal Bleeding: A Multicentre Cohort Study. Lancet Gastroenterol Hepatol. 2017;2(9):635-643."},{num:5,text:"Frontera JA, Lewin JJ, Rabinstein AA, et al. Guideline for Reversal of Antithrombotics in Intracranial Hemorrhage. Neurocrit Care. 2016;24(1):6-46."},{num:6,text:"Defined MC, Defined AN. EB Medicine Emergency Department Evaluation and Management of Lower Gastrointestinal Bleeding. 2024."}];export{a as LOWER_GI_BLEED_NODES,b as LOWER_GI_BLEED_MODULE_LABELS,c as LOWER_GI_BLEED_CRITICAL_ACTIONS,d as LOWER_GI_BLEED_CITATIONS};
