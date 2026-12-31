import"./shared-ak41wf4b.js";var a=[{id:"chd-start",type:"question",module:1,title:"Cyanotic or Shocked Neonate",body:`**Congenital Heart Disease (CHD)** affects ~1% of live births. Critical CHD presents in the first weeks of life as the ductus arteriosus closes.

**DUCTAL DEPENDENCE BY LESION**

| Duct needed for | Lesions |
|---|---|
| Pulmonary blood flow (cyanosis) | Pulmonary atresia; critical pulmonary stenosis; tetralogy with severe outflow obstruction or pulmonary atresia; tricuspid atresia with restricted pulmonary flow; severe Ebstein anomaly |
| Systemic blood flow (shock) | Hypoplastic left heart; critical aortic stenosis; critical coarctation; interrupted aortic arch |
| Mixing (cyanosis) | d-Transposition (may also need balloon atrial septostomy) |
| Not ductal-dependent | Truncus arteriosus (unless the arch is also interrupted); unobstructed TAPVR; tetralogy or tricuspid atresia with adequate pulmonary flow on echo (a cyanotic newborn with either gets PGE1) |
| Surgical emergency | Obstructed TAPVR: PGE1 does not fix it and can worsen pulmonary edema |

**LESION UNKNOWN** (cyanotic or shocked neonate): start PGE1, do not wait for echo. If oxygenation or pulmonary edema gets worse on PGE1, call cardiology immediately and think obstructed TAPVR: in a cyanotic baby, stop the infusion. Never stop PGE1 in a shocked baby without cardiology.

**KEY ASSESSMENT**
• Cyanosis that does NOT improve with supplemental O2
• Poor perfusion, weak pulses, shock
• Murmur (may be absent in critical lesions)
• Hepatomegaly, respiratory distress

**REFERENCES**
• [THE MISFITS - Other causes of sick neonate](#/tree/misfits-peds)
• [THE MISFITS - Other causes of sick neonate](#/tree/misfits-peds)

What is the primary presentation?`,citation:[1,2,13,14,15,16,17],options:[{label:"Blue Baby (Cyanotic)",description:"Central cyanosis, SpO2 <90%, fails hyperoxia test",next:"chd-blue-screen"},{label:"Shocked/Gray Baby",description:"Poor perfusion, weak pulses, acidosis, cardiogenic shock",next:"chd-red-screen"},{label:"Unknown - Need Workup",description:"Perform hyperoxia test and 4-extremity assessment",next:"chd-vitals"}],summary:"CHD presents as blue baby (cyanotic) or shocked baby (obstructive); 1% of live births; critical CHD presents as ductus closes",images:[{src:"images/chd-peds/normal-anatomic.svg",alt:"Heart of a normal newborn with the ductus arteriosus and foramen ovale closed; the two circulations do not mix",caption:"Normal newborn heart: ductus arteriosus and foramen ovale closed.",belowDetails:!0,uncapped:!0}]},{id:"chd-vitals",type:"info",module:1,title:"4-Extremity Assessment",body:`**CRITICAL: 4-EXTREMITY BP AND PULSE OX**

Obtain simultaneous pre-ductal (right arm) and post-ductal (either foot) saturations.

**INTERPRETATION**
• **Pre > Post by >3%:** Suggests right-to-left shunt through PDA (ductal-dependent systemic lesions)
• **Post > Pre:** Suggests TGA with coarctation (rare)
• **Both low (<90%):** Cyanotic heart disease

**4-EXTREMITY BLOOD PRESSURE**
• **Arm BP > Leg BP by >20 mmHg:** Coarctation of aorta
• Check femoral pulses - absent/weak suggests coarctation

**PULSE CHECK**
• Brachial pulses: Should be strong bilaterally
• Femoral pulses: Weak/absent = coarctation until proven otherwise`,citation:[1,3],next:"chd-hyperox",summary:"Pre vs post-ductal sats: >3% difference suggests ductal shunt; arm > leg BP by >20 suggests coarctation; check femoral pulses",images:[{src:"images/chd-peds/cxr-normal.svg",alt:"Drawn chest film of a normal newborn with a thymic sail",caption:"Drawing, not a patient film. Normal newborn with thymic sail. A normal first-day film does not exclude heart disease.",belowDetails:!0},{src:"images/chd-peds/normal-neonatal.jpg",alt:"Supine frontal chest radiograph of a normal 6-day-old newborn",caption:"Real film: normal newborn chest, 6 days old. Image: Cerevisae, Wikimedia Commons, CC BY-SA 4.0, unmodified.",belowDetails:!0,sourceUrl:"https://commons.wikimedia.org/wiki/File:Normal_neonatal_chest_x-ray.jpg",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}]},{id:"chd-hyperox",type:"question",module:1,title:"Hyperoxia Test",body:`**HYPEROXIA TEST - Distinguishes cardiac from pulmonary cyanosis**

**PROCEDURE**
1. Obtain baseline ABG on room air (or current FiO2)
2. Place on 100% FiO2 for 10 minutes
3. Repeat ABG

**INTERPRETATION**
• **PaO2 rises to >150 mmHg:** PULMONARY cause (responds to O2)
• **PaO2 stays <100 mmHg:** CARDIAC cause (fixed shunt, does not respond)
• **PaO2 100-150 mmHg:** Indeterminate - may be cardiac

**CAUTION IN KNOWN CHD**
High FiO2 can worsen pulmonary overcirculation in some lesions. Use clinical judgment.

What are the hyperoxia test results?`,citation:[1,4],options:[{label:"PaO2 <100 mmHg (Cardiac)",description:"Fixed shunt - cyanotic heart disease",next:"chd-blue-screen",urgency:"urgent"},{label:"PaO2 >150 mmHg (Pulmonary)",description:"Responds to O2 - likely pulmonary cause",next:"chd-not-cardiac"},{label:"PaO2 100-150 mmHg (Indeterminate)",description:"Could be cardiac - proceed with echo",next:"chd-blue-screen"}],summary:"Hyperoxia test: PaO2 <100 on 100% O2 = cardiac cause (fixed shunt); PaO2 >150 = pulmonary cause"},{id:"chd-not-cardiac",type:"result",module:1,title:"Consider Non-Cardiac Causes",body:`**Hyperoxia test suggests PULMONARY cause of cyanosis**

**DIFFERENTIAL DIAGNOSIS**
• Persistent pulmonary hypertension of newborn (PPHN)
• Respiratory distress syndrome (RDS)
• Meconium aspiration syndrome
• Pneumonia/sepsis
• Congenital diaphragmatic hernia
• Airway obstruction

**STILL CONSIDER CHD IF:**
• Clinical suspicion high
• Murmur present
• Abnormal 4-extremity sats/BP
• Echo shows structural abnormality

**SEE ALSO**
• [THE MISFITS](#/tree/misfits-peds) - Full differential for sick neonate`,recommendation:"Hyperoxia test suggests pulmonary cause. Consider PPHN, RDS, pneumonia. Still obtain echo if clinical suspicion for CHD remains.",confidence:"recommended",citation:[1,5]},{id:"chd-blue-screen",type:"question",module:2,title:"Blue Baby - The 5 T's",body:`**CYANOTIC HEART DISEASE - The 5 T's**

All involve right-to-left shunting with deoxygenated blood entering systemic circulation.

**THE 5 T's:**
1. **T**etralogy of Fallot (most common cyanotic CHD)
2. **T**ransposition of Great Arteries (most common cyanotic CHD in neonates)
3. **T**ricuspid Atresia
4. **T**otal Anomalous Pulmonary Venous Return (TAPVR)
5. **T**runcus Arteriosus

**DUCTAL DEPENDENCE**

| Lesion | Ductal-dependent? |
|---|---|
| Tetralogy of Fallot | Yes with severe outflow obstruction or pulmonary atresia (pulmonary blood flow). No with mild to moderate stenosis. Cyanotic newborn, severity unknown: start PGE1 |
| d-Transposition | Yes, for mixing. May also need balloon atrial septostomy |
| Tricuspid atresia | Yes if pulmonary flow is restricted. No if unrestricted. Cyanotic newborn: start PGE1 |
| TAPVR | No. Obstructed is a surgical emergency; PGE1 can worsen pulmonary edema |
| Truncus arteriosus | No, unless the arch is also interrupted |

**LESION UNKNOWN** (cyanotic or shocked neonate): start PGE1, do not wait for echo. If oxygenation or pulmonary edema gets worse on PGE1, call cardiology immediately and think obstructed TAPVR: in a cyanotic baby, stop the infusion. Never stop PGE1 in a shocked baby without cardiology.

Select the suspected lesion (or choose general cyanotic management):`,citation:[1,2,6,13,14,15,16,17],options:[{label:"Tetralogy of Fallot / Tet Spells",description:"Boot-shaped heart, episodic cyanosis, squatting",next:"chd-tof"},{label:"Transposition of Great Arteries (TGA)",description:"Egg-on-string CXR, severe cyanosis at birth",next:"chd-tga"},{label:"Other Cyanotic Lesion",description:"Tricuspid atresia, TAPVR, Truncus",next:"chd-other-cyan"},{label:"Unknown - Start PGE1",description:"Stabilize while awaiting echo",next:"chd-pge1",urgency:"urgent"},{label:"Review the 5 T's",description:"Reference: the five cyanotic lesions",next:"chd-info-5ts"}],summary:"5 T's: Tetralogy, TGA, Tricuspid atresia, TAPVR, Truncus. Not all are ductal-dependent. Unknown lesion: start PGE1"},{id:"chd-tof",type:"question",module:2,title:"Tetralogy of Fallot",body:`**TETRALOGY OF FALLOT (TOF)**

Most common cyanotic CHD overall. Four features:
1. **V**entricular septal defect (VSD)
2. **P**ulmonary stenosis (RVOT obstruction)
3. **O**verriding aorta
4. **R**ight ventricular hypertrophy

**CLASSIC CXR:** Boot-shaped heart (coeur en sabot)

**TET SPELLS**
Hypercyanotic episodes due to RVOT spasm:
• Triggered by crying, feeding, defecation
• Infant becomes deeply cyanotic, limp
• May progress to syncope, seizures, death

**DUCTAL DEPENDENCE**
• Severe outflow obstruction or pulmonary atresia: ductal-dependent (pulmonary blood flow)
• Mild to moderate stenosis: not ductal-dependent (a cyanotic newborn still gets PGE1)

**KEY:** TOF patients may not be cyanotic at rest initially. Spells can occur suddenly.

Is the patient having a Tet spell?`,citation:[1,6,7,13,15],options:[{label:"Yes - Active Tet Spell",description:"Acute hypercyanotic episode",next:"chd-tet-spell",urgency:"urgent"},{label:"No - Stable TOF",description:"Cyanotic but no acute spell",next:"chd-tof-stable"}],summary:"Tet spell is an emergency. Ductal-dependent only with severe obstruction or pulmonary atresia; a cyanotic newborn gets PGE1",images:[{src:"images/chd-peds/tof-anatomic.svg",alt:"Heart in tetralogy of Fallot: narrow right ventricular outflow, VSD, overriding aorta and thick right ventricle, shown with the ductus open and then closed",caption:"Tetralogy of Fallot: ductus open (top), ductus closed (bottom).",belowDetails:!0,uncapped:!0},{src:"images/chd-peds/cxr-tof.svg",alt:"Drawn chest film of tetralogy of Fallot: boot-shaped heart with upturned apex and decreased lung markings",caption:"Drawing, not a patient film. Tetralogy of Fallot: boot-shaped heart. Often not yet visible in the first days.",belowDetails:!0,uncapped:!0},{src:"images/chd-peds/boot-shaped-heart.jpg",alt:"Frontal chest radiograph in tetralogy of Fallot showing a boot-shaped heart with upturned apex",caption:"Real film: boot-shaped heart in tetralogy of Fallot (age not stated). Image: Medicalpal, Wikimedia Commons, CC BY-SA 4.0, resized.",belowDetails:!0,uncapped:!0,sourceUrl:"https://commons.wikimedia.org/wiki/File:Boot-shaped_heart.jpg",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}]},{id:"chd-tet-spell",type:"result",module:2,title:"Tet Spell Management",body:`**TET SPELL - HYPERCYANOTIC EPISODE**

**IMMEDIATE INTERVENTIONS (in order):**

**1. KNEE-CHEST POSITION**
Have parent hold infant with knees to chest. Increases SVR and reduces right-to-left shunt.

**2. CALM THE INFANT**
• Minimize stimulation
• Do NOT separate from parent if possible
• Avoid painful procedures if possible

**3. OXYGEN**
100% FiO2 (helps somewhat, but cyanosis is from shunting)

**4. MORPHINE**
[Morphine](#/drug/morphine) 0.1-0.2 mg/kg IV/IM
• Reduces RVOT spasm and catecholamine surge
• Also reduces respiratory drive (decreases hyperpnea)

**5. IV FLUID BOLUS**
10-20 mL/kg NS - increases preload

**6. PHENYLEPHRINE (if refractory)**
[Phenylephrine](#/drug/phenylephrine) 5-20 mcg/kg IV bolus
• Alpha-agonist increases SVR
• Reduces right-to-left shunt

**7. PROPRANOLOL (if still refractory)**
[Propranolol](#/drug/propranolol) 0.1 mg/kg slow IV push
• Reduces RVOT spasm
• Use with caution

**8. KETAMINE**
[Ketamine](#/drug/ketamine) 1-2 mg/kg IV
• For procedural sedation or intubation
• Maintains SVR, good for CHD

**AVOID:** Agitation, excessive crying, volume depletion`,recommendation:"TET SPELL: Knee-chest position first, then calm infant, O2, morphine 0.1-0.2 mg/kg. If refractory: phenylephrine, propranolol, ketamine.",confidence:"definitive",citation:[1,6,7],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],treatment:{firstLine:{drug:"Morphine",dose:"0.1-0.2 mg/kg",route:"IV/IM",frequency:"Once, may repeat",duration:"Single dose",notes:"First-line medication for tet spell. Reduces RVOT spasm and catecholamine surge."},alternative:{drug:"Phenylephrine",dose:"5-20 mcg/kg",route:"IV bolus",frequency:"Once, may repeat",duration:"Single dose",notes:"Second-line for refractory tet spell. Increases SVR to reduce shunt."},monitoring:"Continuous pulse ox, HR, BP. Watch for resolution of cyanosis and return of normal color."},safetyLevel:"critical"},{id:"chd-tof-stable",type:"info",module:2,title:"Stable Tetralogy of Fallot",body:`**STABLE TOF - Not in acute spell**

**PRESENTATION**
• May be "pink tet" initially (mild cyanosis)
• Cyanosis worsens with activity, crying
• History of squatting in older infants (increases SVR)
• Murmur: harsh systolic ejection murmur at LUSB

**WORKUP**
• CXR: Boot-shaped heart, decreased pulmonary vascular markings
• ECG: Right axis deviation, RVH
• Echo: Definitive diagnosis

**MANAGEMENT**
• Avoid dehydration, crying, agitation
• Keep calm and comfortable
• PGE1 is usually NOT needed in a stable infant with adequate antegrade pulmonary flow ("pink tet")
• **EXCEPTION: a neonate with TOF and severe pulmonary stenosis or pulmonary atresia is ductal-dependent. Worsening cyanosis in the first days to weeks of life as the duct closes = start PGE1 and call cardiology**
• Cardiology consult for timing of surgical repair

**SURGICAL REPAIR**
• Complete repair typically at 3-6 months
• Earlier if severe cyanosis or spells`,citation:[1,6,7],next:"chd-cards-consult",summary:"Stable TOF: avoid dehydration/agitation; PGE1 not needed if antegrade flow is adequate, but a cyanotic neonate with severe PS or pulmonary atresia is ductal-dependent and needs PGE1; surgical repair at 3-6 months"},{id:"chd-tga",type:"result",module:2,title:"Transposition of Great Arteries",body:`**TRANSPOSITION OF GREAT ARTERIES (TGA)**

Most common cyanotic CHD presenting in the first week of life.

**ANATOMY**
Aorta arises from RV, pulmonary artery from LV. Two parallel circulations with no mixing = incompatible with life unless mixing exists.

**PRESENTATION**
• Severe cyanosis within hours of birth
• May be well-appearing initially (ductus still open)
• Rapid deterioration as ductus closes
• Minimal response to supplemental O2

**CLASSIC CXR:** "Egg on a string" - narrow mediastinum, egg-shaped heart

**CRITICAL: MIXING IS ESSENTIAL**
Survival depends on mixing between circuits via:
• Patent ductus arteriosus (PDA)
• Atrial septal defect (ASD) or patent foramen ovale (PFO)
• Ventricular septal defect (VSD) - if present

**EMERGENCY MANAGEMENT**
1. **PGE1** - Keep ductus open: [Prostaglandin E1](#/drug/prostaglandin-e1) 0.05-0.1 mcg/kg/min
2. **Balloon atrial septostomy (BAS)** - Emergent procedure by cardiology to create/enlarge ASD
3. Arterial switch operation (definitive repair) in first 2 weeks`,recommendation:"TGA is DUCTAL-DEPENDENT for MIXING. Start PGE1 immediately. Emergent cardiology for balloon atrial septostomy. Arterial switch surgery within 2 weeks.",confidence:"definitive",citation:[1,2,6,10,13,14],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],treatment:{firstLine:{drug:"Prostaglandin E1 (Alprostadil)",dose:"0.05-0.1 mcg/kg/min",route:"Continuous IV infusion",frequency:"Continuous",duration:"Until surgical intervention",notes:"CRITICAL: Keep ductus open. May cause apnea - be prepared to intubate."},monitoring:"Continuous SpO2, cardiorespiratory monitor. Watch for apnea (common PGE1 side effect). Serial lactates."},safetyLevel:"critical",images:[{src:"images/chd-peds/tga-painted.svg",alt:"Heart drawing of transposition of the great arteries: aorta from the right ventricle, pulmonary artery from the left, shown with the ductus open and then closed",caption:"Transposition of the great arteries: ductus open (top), ductus closed (bottom).",belowDetails:!0},{src:"images/chd-peds/cxr-tga.svg",alt:"Drawn chest film of transposition: narrow upper mediastinum over an oval, tilted heart, the egg on a string",caption:"Drawing, not a patient film. Transposition: egg on a string. Often absent, especially on the first day.",belowDetails:!0}]},{id:"chd-other-cyan",type:"info",module:2,title:"Other Cyanotic Lesions",body:`**OTHER CYANOTIC HEART DEFECTS**

**TRICUSPID ATRESIA**
• Absent tricuspid valve
• All blood crosses ASD → LV → aorta and PDA
• Restricted pulmonary flow: ductal-dependent, start PGE1
• Unrestricted pulmonary flow: not ductal-dependent (a cyanotic newborn still gets PGE1)

**TOTAL ANOMALOUS PULMONARY VENOUS RETURN (TAPVR)**
• Pulmonary veins drain to systemic veins instead of LA
• Not ductal-dependent
• Obstructed TAPVR = surgical emergency; PGE1 does not fix it and can worsen pulmonary edema
• CXR: "Snowman" or "figure-8" heart (supracardiac type)

**TRUNCUS ARTERIOSUS**
• Single great vessel overriding both ventricles
• Mixes oxygenated and deoxygenated blood
• May present with CHF in addition to cyanosis
• Not ductal-dependent, unless the arch is also interrupted

**PULMONARY ATRESIA**
• No connection between RV and PA
• Ductal-dependent for pulmonary flow. Rare exception: with a VSD, aortopulmonary collaterals may supply the lungs; you cannot tell in the ED
• Requires immediate PGE1

**LESION UNKNOWN** (cyanotic or shocked neonate): start PGE1, do not wait for echo. If oxygenation or pulmonary edema gets worse on PGE1, call cardiology immediately and think obstructed TAPVR: in a cyanotic baby, stop the infusion. Never stop PGE1 in a shocked baby without cardiology.`,citation:[1,2,6,13,14,16,17],next:"chd-pge1",summary:"Pulmonary atresia, restricted tricuspid atresia: PGE1. Truncus, TAPVR: not ductal. Obstructed TAPVR: surgery. Unknown lesion: start PGE1",images:[{src:"images/chd-peds/tricuspid-atresia-painted.svg",alt:"Heart drawing of tricuspid atresia: no tricuspid valve, small right ventricle and small VSD, shown with the ductus open and then closed",caption:"Tricuspid atresia, usual form: ductus open (top), ductus closed (bottom).",belowDetails:!0},{src:"images/chd-peds/pulmonary-atresia-painted.svg",alt:"Heart drawing of pulmonary atresia with intact septum: sealed pulmonary valve and small, thick right ventricle, shown with the ductus open and then closed",caption:"Pulmonary atresia with intact septum: ductus open (top), ductus closed (bottom).",belowDetails:!0},{src:"images/chd-peds/tapvr-painted.svg",alt:"Heart drawings of anomalous pulmonary venous return: drainage above the heart without obstruction, and below the diaphragm with obstruction",caption:"TAPVR: above the heart, unobstructed (top); below the diaphragm, obstructed (bottom).",belowDetails:!0},{src:"images/chd-peds/truncus-painted.svg",alt:"Heart drawing of truncus arteriosus: a single trunk over a VSD, shown at birth and then days to weeks later",caption:"Truncus arteriosus: at birth (top), days to weeks later (bottom).",belowDetails:!0},{src:"images/chd-peds/cxr-tapvr-snowman.svg",alt:"Drawn chest film of supracardiac TAPVR: snowman or figure of 8 outline",caption:"Drawing, not a patient film. Supracardiac TAPVR: snowman. Seldom seen in a newborn.",belowDetails:!0},{src:"images/chd-peds/cxr-tapvr-obstructed.svg",alt:"Drawn chest film of obstructed TAPVR: small heart in diffusely hazy lungs",caption:"Drawing, not a patient film. Obstructed TAPVR: small heart, hazy lungs. Looks like RDS.",belowDetails:!0}]},{id:"chd-red-screen",type:"question",module:3,title:"Shocked Baby - Left-Sided Obstructive Lesions",body:`**CARDIOGENIC SHOCK IN NEONATE**

Left-sided obstructive lesions present with shock as the ductus closes and systemic perfusion fails.

**CLINICAL FEATURES**
• Pale, gray, mottled (not blue)
• Poor perfusion, weak pulses
• Tachycardia, tachypnea
• Hepatomegaly
• Metabolic acidosis, elevated lactate
• May appear septic

**KEY LESIONS** (critical forms are ductal-dependent for systemic flow)
• **Coarctation of the Aorta** (most common)
• **Hypoplastic Left Heart Syndrome** (HLHS)
• **Critical Aortic Stenosis**
• **Interrupted Aortic Arch**

**CRITICAL CLUE:** Check femoral pulses! Weak/absent = coarctation until proven otherwise.

Select suspected lesion:`,citation:[1,2,8,13,14],options:[{label:"Coarctation of Aorta",description:"Arm > leg BP, weak femorals",next:"chd-coarc"},{label:"Hypoplastic Left Heart Syndrome",description:"Small/absent LV, ductal-dependent systemic flow",next:"chd-hlhs"},{label:"Other/Unknown - Start PGE1",description:"Critical AS, interrupted arch, or unknown",next:"chd-pge1",urgency:"urgent"}],summary:"Gray, pale, not blue. Check femorals. Critical coarctation, HLHS, critical AS, interrupted arch need the duct: start PGE1",images:[{src:"images/chd-peds/critical-as-painted.svg",alt:"Heart drawing of critical aortic stenosis: aortic valve barely opens and thick, failing left ventricle, shown with the ductus open and then closed",caption:"Critical aortic stenosis: ductus open (top), ductus closed (bottom).",belowDetails:!0,uncapped:!0},{src:"images/chd-peds/interrupted-arch-painted.svg",alt:"Heart drawing of interrupted aortic arch type B: gap in the arch and a VSD, shown with the ductus open and then closed",caption:"Interrupted aortic arch, type B: ductus open (top), ductus closed (bottom).",belowDetails:!0,uncapped:!0},{src:"images/chd-peds/cxr-shock.svg",alt:"Drawn chest film with a large heart and congested lungs",caption:"Drawing, not a patient film. Large heart and congested lungs once the duct closes. Not specific to one lesion.",belowDetails:!0,uncapped:!0}]},{id:"chd-coarc",type:"result",module:3,title:"Coarctation of Aorta",body:`**COARCTATION OF THE AORTA**

Narrowing of aorta, typically just distal to left subclavian artery (juxtaductal).

**PRESENTATION**
• May be asymptomatic initially with open ductus
• Shock when ductus closes (typically days 1-14)
• Weak or absent femoral pulses (PATHOGNOMONIC)
• Upper extremity hypertension, lower extremity hypotension
• **BP gradient >20 mmHg arm > leg**

**ASSOCIATED FINDINGS**
• Bicuspid aortic valve (50%)
• VSD, other left-sided lesions
• Turner syndrome (screen females)

**CXR:** Cardiomegaly, pulmonary edema. "Figure 3 sign" or rib notching in older children (not neonates).

**ECHO:** Narrowing at isthmus, flow acceleration, may see PDA.

**MANAGEMENT**
1. **PGE1** to reopen ductus: 0.05-0.1 mcg/kg/min
2. Treat shock: Fluids cautiously, may need inotropes
3. Correct acidosis
4. Surgical repair or catheter intervention`,recommendation:"Critical coarctation is DUCTAL-DEPENDENT for SYSTEMIC flow. Weak femorals + arm > leg BP gradient. Start PGE1 to reopen ductus. Surgical repair required.",confidence:"definitive",citation:[1,2,8,10,13,14],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],treatment:{firstLine:{drug:"Prostaglandin E1 (Alprostadil)",dose:"0.05-0.1 mcg/kg/min",route:"Continuous IV infusion",frequency:"Continuous",duration:"Until surgical repair",notes:"Reopens ductus to restore lower body perfusion. Watch for apnea."},alternative:{drug:"Dopamine or Epinephrine",dose:"Dopamine 5-20 mcg/kg/min OR Epinephrine 0.01-0.1 mcg/kg/min",route:"IV infusion",frequency:"Continuous",duration:"Until hemodynamically stable",notes:"For cardiogenic shock. Use cautiously with coarctation."},monitoring:"Four-extremity BP trending. Femoral pulses. Lactate clearance. Urine output."},safetyLevel:"critical",images:[{src:"images/chd-peds/coarctation-painted.svg",alt:"Heart drawing of coarctation of the aorta: narrowing of the aorta by the ductus, shown with the ductus open and then closed",caption:"Coarctation of the aorta: ductus open (top), ductus closed (bottom).",belowDetails:!0},{src:"images/chd-peds/cxr-coarctation-older.svg",alt:"Drawn chest film of coarctation in an older child or adult: figure 3 sign and rib notching",caption:"Drawing, not a patient film. Coarctation in an older child or adult: figure 3 and rib notching. Neither is expected in a newborn.",belowDetails:!0}]},{id:"chd-hlhs",type:"result",module:3,title:"Hypoplastic Left Heart Syndrome",body:`**HYPOPLASTIC LEFT HEART SYNDROME (HLHS)**

Underdeveloped left heart structures (LV, mitral valve, aortic valve, ascending aorta). Systemic circulation entirely dependent on PDA.

**PRESENTATION**
• May look well initially with open ductus
• Rapid deterioration as ductus closes
• Shock, acidosis, gray/mottled
• Single S2 (no aortic component)
• Hepatomegaly, poor pulses

**CRITICAL CONCEPT**
The RV pumps to both pulmonary AND systemic circulations via PDA. Systemic perfusion = ductal blood flow.

**MANAGEMENT PRIORITIES**

1. **PGE1 IMMEDIATELY**
[Prostaglandin E1](#/drug/prostaglandin-e1) 0.05-0.1 mcg/kg/min

2. **AVOID HIGH FiO2**
- High O2 dilates pulmonary vasculature
- Steals blood from systemic circulation
- Target SpO2 75-85% (NOT normal!)
- Room air or low FiO2 preferred

3. **ALLOW MILD ACIDOSIS**
- Respiratory acidosis increases PVR
- Helps balance Qp:Qs
- Avoid aggressive hyperventilation

4. **FLUID RESUSCITATION**
Careful boluses - these are volume-dependent

5. **INOTROPES**
Dopamine or Epinephrine if needed`,recommendation:"HLHS is DUCTAL-DEPENDENT for SYSTEMIC flow. PGE1 immediately. AVOID HIGH O2 - target SpO2 75-85%. Prepare for staged surgical palliation (Norwood).",confidence:"definitive",citation:[1,2,9,10,13],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],treatment:{firstLine:{drug:"Prostaglandin E1 (Alprostadil)",dose:"0.05-0.1 mcg/kg/min",route:"Continuous IV infusion",frequency:"Continuous",duration:"Until surgical intervention",notes:"CRITICAL for systemic perfusion. Prepare intubation equipment for apnea."},monitoring:"Target SpO2 75-85% (NOT higher!). Near-infrared spectroscopy if available. Lactate trending. Urine output."},safetyLevel:"critical",images:[{src:"images/chd-peds/hlhs-painted.svg",alt:"Heart drawing of hypoplastic left heart: tiny left ventricle and thread-like aorta, shown with the ductus open and then closed",caption:"Hypoplastic left heart: ductus open (top), ductus closed (bottom).",belowDetails:!0}]},{id:"chd-pge1",type:"result",module:4,title:"Prostaglandin E1 (PGE1)",body:`**PROSTAGLANDIN E1 (Alprostadil) - THE DUCT DRUG**

Keeps ductus arteriosus patent. Life-saving in ductal-dependent lesions.

**INDICATIONS**
• Suspected ductal-dependent CHD
• Cyanotic neonate failing hyperoxia test
• Shocked neonate with suspected CHD
• Do NOT wait for echo confirmation

**DOSING**
• **Initial:** 0.05-0.1 mcg/kg/min
• **Maintenance:** 0.01-0.05 mcg/kg/min (can often wean)
• Titrate to effect (improved sats, perfusion, lactate)

**SIDE EFFECTS (Common)**
• **APNEA (12%)** - Be ready to intubate!
• Fever
• Hypotension
• Flushing
• Bradycardia
• Seizure-like activity (jitteriness)

**ADMINISTRATION**
• Central line preferred (can use peripheral temporarily)
• Prepare intubation equipment before starting
• Do NOT bolus - continuous infusion only

**RESPONSE TIME**
• Effect seen within 15-30 minutes
• Ductus may take hours to fully reopen if already constricted`,recommendation:"PGE1 0.05-0.1 mcg/kg/min continuous infusion. Be ready for apnea (12% incidence). Do not wait for echo to start if clinical suspicion high.",confidence:"definitive",citation:[1,2,10],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],treatment:{firstLine:{drug:"Prostaglandin E1 (Alprostadil)",dose:"0.05-0.1 mcg/kg/min (initial); 0.01-0.05 mcg/kg/min (maintenance)",route:"Continuous IV infusion",frequency:"Continuous",duration:"Until surgical intervention",notes:"Apnea in 12% - have intubation ready. Can use peripheral IV initially. Do not bolus."},monitoring:"Respiratory status (apnea watch), SpO2, BP, HR, temperature (may cause fever)."},safetyLevel:"critical",next:"chd-pge1-se"},{id:"chd-pge1-se",type:"info",module:4,title:"PGE1 Side Effects",body:`**PGE1 SIDE EFFECTS AND MANAGEMENT**

**APNEA (12%)**
• Most significant side effect
• More common at higher doses
• May require intubation - have equipment ready
• Usually occurs within first hour

**FEVER**
• Common, typically low-grade
• May confuse clinical picture (looks like sepsis)
• Usually benign, monitor

**HYPOTENSION**
• Due to vasodilation
• Support with fluids, consider inotropes
• May need to decrease infusion rate

**FLUSHING/ERYTHEMA**
• Cutaneous vasodilation
• Benign, no treatment needed

**BRADYCARDIA**
• Less common
• Monitor, decrease dose if significant

**JITTERINESS/SEIZURE-LIKE ACTIVITY**
• Usually benign, not true seizures
• EEG typically normal

**LONG-TERM EFFECTS (with prolonged use)**
• Cortical hyperostosis (bone thickening)
• Gastric outlet obstruction
• Risk rises with duration and cumulative dose. Per the label, monitor closely for antral hyperplasia and gastric outlet obstruction in any neonate on PGE1 for more than 120 hours (5 days)`,citation:[1,10],next:"chd-avoid",summary:"PGE1 side effects: apnea (12%, have intubation ready), fever, hypotension, flushing, bradycardia, jitteriness"},{id:"chd-avoid",type:"info",module:4,title:"Pitfalls to Avoid",body:`**CRITICAL PITFALLS IN NEONATAL CHD**

**1. HIGH FiO2 IN DUCTAL-DEPENDENT LESIONS**
• High O2 constricts ductus arteriosus
• May worsen cyanosis paradoxically
• Target SpO2 75-85% in HLHS and similar lesions
• Room air or minimal O2 often better

**2. EXCESSIVE FLUID RESUSCITATION**
• These are cardiogenic, not hypovolemic shock
• Large fluid boluses may worsen pulmonary edema
• Use small boluses (10 mL/kg) judiciously

**3. WAITING FOR ECHO TO START PGE1**
• If clinical suspicion high, start PGE1
• Echo confirms but should not delay treatment
• Better to give PGE1 and not need it than vice versa

**4. MISSING COARCTATION**
• Always check femoral pulses in sick neonates
• Compare arm and leg BP
• Can mimic sepsis (gray, acidotic, poor perfusion)

**5. HYPERVENTILATION**
• Blowing off CO2 decreases PVR
• In HLHS, this steals systemic blood flow
• Allow mild permissive hypercapnia

**6. TREATING CHD AS SEPSIS ONLY**
• Sick neonate DDx includes both
• Start antibiotics AND PGE1 if uncertain
• Check pulses and 4-extremity sats`,citation:[1,2,9],next:"chd-resus",summary:"Avoid: high O2 in ductal-dependent lesions, excessive fluids, waiting for echo, missing coarctation, hyperventilation",safetyLevel:"critical"},{id:"chd-resus",type:"info",module:4,title:"Stabilization Priorities",body:`**STABILIZATION OF NEONATE WITH SUSPECTED CHD**

**A - AIRWAY**
• Low threshold to intubate if on PGE1 (apnea risk)
• Ketamine preferred for induction (maintains SVR)
• Avoid excessive positive pressure (affects preload)

**B - BREATHING**
• Target SpO2 based on lesion:
  - Cyanotic: accept 75-85%
  - HLHS: target 75-85% (NOT higher)
  - Shocked: monitor trend more than absolute
• Avoid high FiO2 unless clear benefit
• Avoid hyperventilation

**C - CIRCULATION**
• IV/IO access immediately
• Start PGE1 if ductal-dependent suspected
• Fluid boluses 10 mL/kg (not 20)
• Inotropes: Dopamine or Epinephrine
• Correct acidosis cautiously

**D - DISABILITY**
• Check glucose (hypoglycemia common)
• Avoid hyperthermia
• Monitor neurologic status

**E - EXPOSURE**
• Maintain normothermia
• Full exam for associated anomalies`,citation:[1,2],next:"chd-intubation",summary:"Stabilization: low intubation threshold on PGE1, ketamine for induction, accept SpO2 75-85% in HLHS, small fluid boluses"},{id:"chd-intubation",type:"info",module:4,title:"Airway Management in CHD",body:`**INTUBATION IN CONGENITAL HEART DISEASE**

**WHEN TO INTUBATE**
• Apnea (PGE1-induced or otherwise)
• Severe respiratory distress
• Need for transport
• Hemodynamic instability requiring sedation

**PREFERRED AGENTS**

**INDUCTION**
• [Ketamine](#/drug/ketamine) 1-2 mg/kg IV
  - Maintains SVR (good for CHD)
  - Maintains HR
  - Preserves respiratory drive longer

• [Fentanyl](#/drug/fentanyl) 1-2 mcg/kg IV
  - Less hemodynamic effect
  - Use if ketamine contraindicated

**AVOID**
• Propofol - significant hypotension
• High-dose opioids without preparation
• Prolonged laryngoscopy (vagal)

**PARALYSIS**
• [Rocuronium](#/drug/rocuronium) 1 mg/kg
• [Succinylcholine](#/drug/succinylcholine) 2 mg/kg (if rapid onset needed)

**VENTILATION**
• Avoid excessive positive pressure
• Target normal ventilation (not hyperventilation)
• FiO2 as low as tolerated`,citation:[1,11],next:"chd-cards-consult",summary:"Ketamine preferred for CHD intubation (maintains SVR); avoid propofol; avoid hyperventilation"},{id:"chd-cards-consult",type:"info",module:5,title:"Cardiology Consultation",body:`**WHEN TO CALL CARDIOLOGY**

CALL IMMEDIATELY:
• Any neonate with suspected CHD
• Cyanosis not explained by pulmonary disease
• Shock with suspected cardiac etiology
• Abnormal echo findings
• Started on PGE1

**INFORMATION TO PROVIDE:**
• Age, weight, gestational age
• Presenting symptoms and timeline
• Current vitals including 4-extremity sats
• Response to interventions (O2, PGE1)
• CXR and ECG findings
• Echo findings if available

**ECHO**
• Request urgent bedside echo if available
• Formal pediatric cardiology echo for definitive diagnosis
• Do NOT delay PGE1 for echo

**TRANSFER CONSIDERATIONS**
• Most critical CHD requires surgical center
• Stabilize before transport
• Ensure PGE1 running during transport
• Consider air transport if distant`,citation:[1,2],next:"chd-transfer",summary:"Call cardiology for any suspected CHD; provide vitals, 4-extremity sats, CXR/ECG, response to PGE1; most need surgical center"},{id:"chd-transfer",type:"info",module:5,title:"Transfer Considerations",body:`**TRANSFER TO PEDIATRIC CARDIAC CENTER**

**PRE-TRANSFER CHECKLIST:**

☐ **Airway secured** (if on PGE1, low threshold to intubate)
☐ **IV access** (two if possible, one for PGE1)
☐ **PGE1 running** with adequate supply for transport
☐ **Backup PGE1** infusion prepared
☐ **Intubation equipment** available
☐ **Blood glucose** checked and corrected
☐ **Temperature** maintained
☐ **Parents** informed and consented

**TRANSPORT TEAM**
• Neonatal or pediatric critical care transport team preferred
• Must be capable of managing PGE1 and potential apnea
• Should have intubation capability

**DURING TRANSPORT**
• Continue PGE1 infusion
• Monitor for apnea, desaturation
• Maintain IV access
• Keep warm
• Minimize stimulation

**DESTINATION**
• Pediatric cardiac surgery center
• NICU or PICU with cardiology coverage`,citation:[1,2],next:"chd-ecmo",summary:"Pre-transfer: secure airway if on PGE1, two IVs, backup PGE1 for transport, transport team with intubation capability"},{id:"chd-ecmo",type:"info",module:5,title:"ECMO Considerations",body:`**ECMO IN NEONATAL CHD**

**INDICATIONS**
• Refractory cardiogenic shock despite maximal medical therapy
• Bridge to surgery in unstable patient
• Post-operative cardiac failure
• Refractory arrhythmias with hemodynamic compromise

**CONSIDERATIONS**
• Requires ECMO-capable center (usually same as cardiac surgery)
• Venoarterial (VA) ECMO for cardiac support
• May be cannulated peripherally or centrally

**RELATIVE CONTRAINDICATIONS**
• Extreme prematurity
• Lethal chromosomal abnormalities
• Irreversible organ damage
• Prolonged cardiac arrest with poor neurologic prognosis

**TRANSPORT**
• Some centers offer mobile ECMO
• Consider early transfer before ECMO needed
• Better to arrive at ECMO center before decompensation

**DISCUSSION WITH FAMILY**
• ECMO is bridge, not destination
• Complex decision involving cardiology, surgery, ethics
• Survival depends on underlying diagnosis`,recommendation:"ECMO for refractory cardiogenic shock or bridge to surgery. Requires VA ECMO. Consider early transfer to ECMO-capable center.",confidence:"recommended",citation:[1,12]},{id:"chd-info-5ts",type:"info",module:2,title:"The 5 T's of Cyanotic CHD",body:`**THE 5 T's - CYANOTIC CONGENITAL HEART DISEASE**

**1. TETRALOGY OF FALLOT**
• Most common cyanotic CHD overall
• VSD + pulmonary stenosis + overriding aorta + RVH
• "Tet spells" - hypercyanotic episodes
• Ductal-dependent only with severe outflow obstruction or pulmonary atresia; a cyanotic newborn still gets PGE1
• Boot-shaped heart on CXR

**2. TRANSPOSITION OF GREAT ARTERIES**
• Most common cyanotic CHD in neonates
• Parallel circulations - no mixing
• Ductal-dependent for mixing; may also need balloon atrial septostomy
• Egg-on-string CXR

**3. TRICUSPID ATRESIA**
• Absent tricuspid valve
• Obligatory R→L shunt at atrial level
• Requires ASD + VSD or PDA for survival
• Ductal-dependent only if pulmonary flow is restricted; a cyanotic newborn still gets PGE1

**4. TOTAL ANOMALOUS PULMONARY VENOUS RETURN (TAPVR)**
• Pulmonary veins drain to systemic circulation
• Not ductal-dependent; PGE1 can worsen obstructed TAPVR
• Obstructed TAPVR = surgical emergency
• Snowman heart on CXR (supracardiac type)

**5. TRUNCUS ARTERIOSUS**
• Single great vessel from heart
• Supplies both systemic and pulmonary circulations
• Variable cyanosis + CHF
• Not ductal-dependent unless the arch is also interrupted`,citation:[1,6,13,14,15,16,17],next:"chd-blue-screen"}],b=a.length,c=["Initial Recognition","Blue Babies","Shocked Babies","Emergency Management","Disposition"],d=[{text:"Check femoral pulses in any sick neonate - weak/absent = coarctation until proven otherwise",nodeId:"chd-vitals"},{text:"4-extremity BP and pulse ox: arm > leg BP by >20 mmHg or pre > post sat by >3% suggests ductal lesion",nodeId:"chd-vitals"},{text:"Hyperoxia test: PaO2 <100 on 100% FiO2 = cardiac cause; PaO2 >150 = pulmonary cause",nodeId:"chd-hyperox"},{text:"Do NOT wait for echo to start PGE1 - clinical suspicion is enough",nodeId:"chd-pge1"},{text:"PGE1 causes apnea in 12% - have intubation equipment ready before starting",nodeId:"chd-pge1"},{text:"AVOID high FiO2 in ductal-dependent lesions (especially HLHS) - target SpO2 75-85%",nodeId:"chd-avoid"},{text:"Tet spell: knee-chest position first, then morphine, then phenylephrine if refractory",nodeId:"chd-tet-spell"},{text:"TGA requires balloon atrial septostomy (BAS) for mixing - emergent cardiology consult",nodeId:"chd-tga"},{text:"Ketamine is preferred induction agent in CHD - maintains SVR",nodeId:"chd-intubation"}],e=[{num:1,text:"Kemper AR, et al. Strategies for implementing screening for critical congenital heart disease. Pediatrics. 2011;128(5):e1259-e1267."},{num:2,text:"Oster ME, et al. Lessons learned from newborn screening for critical congenital heart defects. Pediatrics. 2016;137(5):e20154573."},{num:3,text:"Mahle WT, et al. Role of pulse oximetry in examining newborns for congenital heart disease. Pediatrics. 2009;124(2):823-836."},{num:4,text:"Jones RWA, et al. Arterial oxygen tension and response to oxygen breathing in differential diagnosis of congenital heart disease in infancy. PMID 999325. Arch Dis Child. 1976;51(9):667-673."},{num:5,text:"Steinhorn RH. Neonatal pulmonary hypertension. Pediatr Crit Care Med. 2010;11(2 Suppl):S79-S84."},{num:6,text:"Allen HD, et al. Moss & Adams Heart Disease in Infants, Children, and Adolescents. 9th ed. Wolters Kluwer; 2016."},{num:7,text:"Tanel RE, et al. Tetralogy of Fallot: A review for the emergency physician. Pediatr Emerg Care. 2020;36(6):301-306."},{num:8,text:"Rosenthal E. Coarctation of the aorta from fetus to adult: curable condition or life-long disease process? Heart. 2005;91(11):1495-1502."},{num:9,text:"Feinstein JA, et al. Hypoplastic left heart syndrome: Current considerations and expectations. J Am Coll Cardiol. 2012;59(1 Suppl):S1-S42."},{num:10,text:"Silove ED, et al. Prostaglandin E1 infusion for neonates with critical congenital heart defects. J Pediatr. 1981;99(3):476-479."},{num:11,text:"Gottlieb EA, et al. Anesthetic considerations for congenital heart disease. Anesth Clin. 2013;31(3):517-538."},{num:12,text:"Thiagarajan RR, et al. Extracorporeal membrane oxygenation for cardiac indications in children. Pediatr Crit Care Med. 2016;17(11):e532-e538."},{num:13,text:"Rios DR, Bhattacharya S, Levy PT, McNamara PJ. Circulatory insufficiency and hypotension related to the ductus arteriosus in neonates. Front Pediatr. 2018;6:62. https://pmc.ncbi.nlm.nih.gov/articles/PMC5863525/"},{num:14,text:"Yun SW. Congenital heart disease in the newborn requiring early intervention. Korean J Pediatr. 2011;54(5):183-191. https://pmc.ncbi.nlm.nih.gov/articles/PMC3145901/"},{num:15,text:"Horenstein MS, Diaz-Frias J, Guillaume M. Tetralogy of Fallot. StatPearls. Updated December 2, 2024. https://www.ncbi.nlm.nih.gov/books/NBK513288/"},{num:16,text:"Minocha PK, Horenstein MS, Phoon C. Tricuspid atresia. StatPearls. Updated January 26, 2024. https://www.ncbi.nlm.nih.gov/books/NBK554495/"},{num:17,text:"Bhansali S, Horenstein MS, Phoon C. Truncus arteriosus. StatPearls. Updated March 10, 2024. https://www.ncbi.nlm.nih.gov/books/NBK534774/"}];export{b as CHD_PEDS_NODE_COUNT,a as CHD_PEDS_NODES,c as CHD_PEDS_MODULE_LABELS,d as CHD_PEDS_CRITICAL_ACTIONS,e as CHD_PEDS_CITATIONS};
