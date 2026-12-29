import"./shared-qab3xfew.js";var b=[{text:"Any strangulation red flag (fever, tachycardia, leukocytosis, metabolic acidosis, continuous pain) excludes non-operative management. Go to surgery now.",nodeId:"bowel-obstruction-volvulus-strangulation"},{text:"CT abdomen/pelvis with IV contrast before any non-operative decision. Read bowel wall enhancement, ascites, mesentery and closed-loop pattern, not just the transition point.",nodeId:"bowel-obstruction-volvulus-ct"},{text:"Do not attempt endoscopic detorsion of sigmoid volvulus with advanced mucosal ischemia, perforation, impending perforation, peritonitis or septic shock. Go to emergency colectomy.",nodeId:"bowel-obstruction-volvulus-sigmoid-entry"},{text:"Reassess the non-operative trial at 72 hours. WSES 2017 calls a 72-hour trial safe and appropriate; continuing beyond 72 hours is debated and needs surgical review. WBC above 10,000/mm3 (WSES 2017 laboratory section) is a peritonitis marker with low sensitivity and specificity, not a stop rule. Fever is a clinical-consensus sign that needs surgical review.",nodeId:"bowel-obstruction-volvulus-nom-check"},{text:"After successful sigmoid detorsion, offer sigmoid colectomy, ideally during the index admission. Detorsion alone recurs.",nodeId:"bowel-obstruction-volvulus-sigmoid-after"}],a=[{id:"bowel-obstruction-volvulus-start",type:"info",module:1,title:"Bowel Obstruction & Volvulus - Recognise",body:`[Bowel obstruction steps](#/info/bowel-obstruction-volvulus-steps) | [Do NOT list](#/info/bowel-obstruction-volvulus-stop) | [Anion gap](#/calculator/anion-gap)

**Obstruction is a clinical diagnosis, confirmed by CT. Exclude strangulation first.**

**Recognise:**
- Colicky pain, distension, vomiting, obstipation or no flatus
- Vomiting early and prominent: favours small bowel
- Marked distension with a colonic pattern: favours large bowel or volvulus
- Common triggers: prior abdominal or pelvic surgery, hernia, Crohn stricture, malignancy

**Strangulation red flags (exclude non-operative management):** fever, tachycardia, metabolic acidosis, continuous pain (clinical consensus; these markers are not listed in [1]). Leukocytosis (WBC above 10,000/mm3) raises concern but has low sensitivity and specificity and is not a red flag on its own [1]

**Cross-links:** [Crohn stricture obstruction](#/tree/ibd-flare/node/ibd-obstruction) | [Constipation red flags](#/tree/constipation)`,citation:[1,2],next:"bowel-obstruction-volvulus-triage",summary:"Confirm obstruction clinically, then exclude strangulation before any other decision.",safetyLevel:"critical"},{id:"bowel-obstruction-volvulus-triage",type:"question",module:1,title:"Triage by Pattern",body:`**Pick the pattern that fits best. Do not stop at the first match.**

- **Strangulation or peritonitis signs:** go straight to surgery
- **Closed loop:** two points of obstruction on one loop
- **Elderly, distended, sigmoid pattern:** consider sigmoid volvulus
- **Right-sided distension, cecal pattern:** consider cecal volvulus
- **Irreducible hernia with obstruction:** hernia pathway
- **Colonic obstruction, no small bowel pattern:** large bowel obstruction
- **Small bowel obstruction, no red flags:** stabilise and image

[Mesenteric ischemia](#/tree/mesenteric-ischemia) is a separate vascular pathway when CT shows a vascular cause. [Abdominal pain hub](#/tree/abdominal-pain-hub) covers the differential.`,citation:[1,9],options:[{label:"Strangulation or peritonitis signs",description:"Fever, tachycardia, leukocytosis, acidosis, continuous pain, peritonism",next:"bowel-obstruction-volvulus-strangulation",urgency:"critical"},{label:"Closed-loop pattern",description:"Two points of obstruction on one loop",next:"bowel-obstruction-volvulus-closed-loop",urgency:"critical"},{label:"Elderly, distended, sigmoid pattern",description:"Possible sigmoid volvulus",next:"bowel-obstruction-volvulus-sigmoid-entry",urgency:"urgent"},{label:"Right-sided distension, cecal pattern",description:"Possible cecal volvulus",next:"bowel-obstruction-volvulus-cecal",urgency:"urgent"},{label:"Irreducible hernia with obstruction",description:"Groin or ventral hernia with obstructive symptoms",next:"bowel-obstruction-volvulus-hernia",urgency:"urgent"},{label:"Colonic obstruction",description:"Large bowel pattern, no small bowel dilation pattern",next:"bowel-obstruction-volvulus-lbo",urgency:"urgent"},{label:"Small bowel obstruction, no red flags",description:"Stabilise, image, then decide on the non-operative trial",next:"bowel-obstruction-volvulus-stabilise",urgency:"routine"}],summary:"Match the pattern, then exclude strangulation before any non-operative plan."},{id:"bowel-obstruction-volvulus-stabilise",type:"info",module:2,title:"Stabilise and Decompress",body:`**Start now, in parallel with imaging:**
- NPO, IV access, serial abdominal exams
- Labs: CBC, electrolytes, creatinine, lactate. Lactate and other markers do not rule strangulation in or out (see strangulation node) [15]
- Anion gap from BMP. Metabolic acidosis is a strangulation red flag by clinical consensus; WSES 2017 does not name it (see strangulation node) [1]
- NG or long tube decompression for vomiting or distension. WSES 2017 accepts both; one trial found long trilumen tubes more effective than NG tubes, but they need endoscopic placement [1]
- Early surgical consult when any red flag is present or the pattern is colonic

**Imaging:** CT abdomen/pelvis with IV contrast. IV contrast helps judge bowel wall enhancement and ischemia [3][4].

**Plain film** after water-soluble contrast is the 24-hour check (see non-operative trial) [16].`,citation:[1,3,4,15,16],next:"bowel-obstruction-volvulus-ct",calculatorLinks:[{id:"anion-gap",label:"Anion gap"}],summary:"NPO, NG for vomiting, labs with anion gap, CT with IV contrast."},{id:"bowel-obstruction-volvulus-ct",type:"question",module:2,title:"CT Read: Ischemia, Surgery or Trial",body:`**Read the CT for ischemia before you read it for the transition point.**

**Ischemia features that move you to strangulation:** [3][4][5][6]
- Absent or decreased bowel wall enhancement [4]. In Okumura 2025 it was the only independent CT indicator of bowel resection (OR 19.71) [4]
- Ascites and mesenteric fluid as predictors of intestinal necrosis [3][5]. Okumura 2025 found ascites and mesenteric edema lacked specificity [4]
- Diffuse mesenteric haziness and devascularised bowel [1][6]
- Closed-loop pattern: WSES 2017 states that closed-loop signs suggest the need for surgery without delay (see closed-loop node) [1][6]

**Predictors of surgery:** WSES 2017 states that closed loop, bowel ischemia and free fluid suggest the need for surgery without delay [1]. The Zielinski CT and clinical predictors of surgical exploration are mesenteric edema, absence of the small-bowel feces sign and obstipation; WSES does not say how many must be present [1][2]. **Conservative rule used in this consult (not WSES wording):** any one of these signs means urgent surgical consult now. A combined clinical and CT model is reported in one 100-patient cohort [2]; its figures are not given here.

All CT predictors above are observational. Their density cutoffs (HU) and accuracy figures are not stated in the sources reviewed. Use them to raise concern, not to close it.`,citation:[1,2,3,4,5,6],options:[{label:"Ischemia features on CT",description:"Wall enhancement loss, ascites, mesenteric haziness, or closed loop",next:"bowel-obstruction-volvulus-strangulation",urgency:"critical"},{label:"Surgery predictors on CT",description:"Free fluid, mesenteric edema, absent small-bowel feces sign, obstipation, or complete obstruction with no colonic air (any one)",next:"bowel-obstruction-volvulus-surgery",urgency:"urgent"},{label:"Partial obstruction, no ischemia or surgery predictors",description:"Candidate for a non-operative trial",next:"bowel-obstruction-volvulus-nom-entry",urgency:"routine"}],summary:"Wall enhancement, ascites, mesentery and colon air decide the route more than the transition point.",safetyLevel:"critical"},{id:"bowel-obstruction-volvulus-strangulation",type:"result",module:2,title:"Strangulation: Operate Now",body:`**Exclusion of non-operative care:** fever, tachycardia, leukocytosis, metabolic acidosis, or continuous pain (clinical consensus; these markers are not listed in [1]). Strangulation requires immediate surgery [1].

**CT ischemia features (see CT node):** treat as strangulation. **Closed-loop pattern:** surgical consult now, no non-operative trial (see closed-loop node).

**Do not rely on:** lactate, D-dimer, or immature granulocyte count to rule strangulation in or out. These are observational and conflicting. Reported lactate and D-dimer associations [15] and an immature granulocyte association [14] have no sourced numeric cut-offs here. Use them as supporting context only.

**Management:**
- NPO, NG decompression, resuscitation
- Emergent surgical consult. Delay of surgery was linked to bowel viability loss in internal hernia cohorts [15]
- Antibiotic and fluid choice are not sourced here

**Mesenteric ischemia** can present the same way: [Mesenteric ischemia](#/tree/mesenteric-ischemia).`,recommendation:"Strangulation or peritonitis signs: NPO, NG decompression, resuscitation and emergent surgical consult. No non-operative trial.",citation:[1,14,15],confidence:"definitive",next:"bowel-obstruction-volvulus-dispo",summary:"Strangulation is surgery now. Biomarkers support but do not decide.",safetyLevel:"critical"},{id:"bowel-obstruction-volvulus-closed-loop",type:"result",module:2,title:"Closed Loop: Surgical Consult Now",body:`**Closed loop** means a bowel segment obstructed at two points [6].

**Evidence is mixed:**
- A review lists closed-loop mechanism among CT features of ischemia in adhesive SBO [6].
- Okumura et al. found closed loop NOT significant after adjustment (OR 0.895, 95% CI 0.15-5.22) [4]. This conflict is disclosed, not resolved.
- WSES 2017 states that signs of a closed loop suggest the need for surgery without delay [1].

**Management:** surgical consult now for closed-loop signs (WSES 2017 [1]). No non-operative trial.`,recommendation:"Closed-loop signs on CT: surgical consult now (WSES 2017). Do not trial non-operative management. Evidence mixed.",citation:[1,4,6],confidence:"recommended",next:"bowel-obstruction-volvulus-dispo",summary:"Closed loop is an ischemia pattern until surgery says otherwise.",safetyLevel:"critical"},{id:"bowel-obstruction-volvulus-surgery",type:"result",module:2,title:"Surgical Consult Triggers",body:`**Urgent surgical consult now when ANY ONE of these is present.** This is a conservative rule, not WSES wording: WSES 2017 does not state how many predictors must co-occur. [1][2]
- Strangulation signs (see strangulation node)
- CT closed loop, bowel ischemia or free fluid (WSES 2017: signs that suggest surgery without delay) [1]
- CT mesenteric edema or absent small-bowel feces sign, or clinical obstipation (predictors of surgical exploration as summarised in WSES 2017 [1]; Zielinski 2010 itself found free fluid, mesenteric edema, absent feces sign and history of vomiting [2])
- CT complete obstruction with no colonic air (consult-authored; not in the WSES text read)
- Devascularised bowel or other CT ischemia features [1][3]
- Fever during non-operative care: clinical consensus; needs surgical review
- Failed trial: no resolution at 72 hours (see checkpoints node)

WBC above 10,000/mm3 is a peritonitis marker with low sensitivity and specificity (WSES 2017 laboratory section, where CRP above 75 is also listed) [1]. It is not a trigger on its own.

Use these as triggers for the surgical consult, not as a validated score.`,recommendation:"Surgical consult now for strangulation or CT surgery predictors. After a failed trial, consider surgery.",citation:[1,2,3],confidence:"recommended",next:"bowel-obstruction-volvulus-dispo",summary:"Urgent surgical consult for any one strangulation sign, closed loop, bowel ischemia, free fluid, mesenteric edema, absent feces sign, or obstipation (conservative rule). 72-hour failure: reassess.",safetyLevel:"critical"},{id:"bowel-obstruction-volvulus-nom-entry",type:"info",module:3,title:"Partial Adhesive SBO: Non-Operative Trial",body:`**Candidate:** partial adhesive SBO with no strangulation signs, no persistent vomiting, and no concerning CT signs [1].

**NOT a candidate** for a non-operative trial, with or without water-soluble contrast: peritonitis, strangulation, or bowel ischemia [1].

**Tube decompression:** NG tube or long tube. WSES 2017 accepts both. One trial found long trilumen tubes more effective than NG tubes, but they need endoscopic placement [1].

**Water-soluble contrast (diatrizoate, Gastrografin): per local protocol.**
- Dose, volume and timing: per local protocol.
- **NG route is off-label.** The product label lists oral or rectal use only.
- **Safety before instillation:** confirm NG position and aspiration precautions. Check for allergy and watch for anaphylactoid reaction. Aspiration is a recognised complication of obstruction [1][16].
- **Do NOT give** if strangulation, peritonitis or perforation is suspected [1][16].
- Contrast reaching the colon on the 24-hour film predicts resolution [1]. Contrast still not in the colon at 24 hours is highly indicative of failure [1].
- WSES 2017: water-soluble contrast predicts the need for surgery and reduces hospital stay [1].
- Cochrane CD004651 (pub3) found no reduction in surgery [8]. WSES 2017 notes that some authors suggest reduced surgery need [1]. This node does not claim a surgery benefit.

**Trial window:** up to 72 hours without strangulation or peritonitis [1]. Reassess at the checkpoint.`,citation:[1,8,16],next:"bowel-obstruction-volvulus-nom-check",summary:"Tube decompression, water-soluble contrast, 72-hour window with checkpoints."},{id:"bowel-obstruction-volvulus-nom-check",type:"question",module:3,title:"Non-Operative Trial Checkpoint",body:`**Reassess at each exam, at 24 hours with the film, and at 72 hours.**

**Reassess for surgery:**
- WBC above 10,000/mm3 (WSES 2017 laboratory section) is a peritonitis marker with low sensitivity and specificity [1]. It is not a stop rule on its own.
- Fever: a clinical-consensus sign that needs surgical review (not listed in [1])
- Strangulation signs (tachycardia, acidosis, continuous pain; clinical consensus, not listed in [1])
- No resolution at 72 hours: reassess for surgery. WSES 2017 calls 72 hours a safe trial length; continuing beyond 72 hours is debated, mainly with persistent high tube output and no other deterioration [1]

**Resolving:** contrast in the colon within 24 hours and clinical improvement [1].

**Remember:** contrast reaching the colon predicts resolution. It does not establish recurrence risk.`,citation:[1,16],options:[{label:"Strangulation signs appear",description:"Fever, tachycardia, acidosis, continuous pain",next:"bowel-obstruction-volvulus-strangulation",urgency:"critical"},{label:"Failed trial",description:"No resolution at 72 hours: reassess for surgery",next:"bowel-obstruction-volvulus-surgery",urgency:"urgent"},{label:"Contrast reached colon within 24 hours and improving",description:"Predicts resolution",next:"bowel-obstruction-volvulus-nom-resolving",urgency:"routine"},{label:"Still within window, no red flags, not yet resolved",description:"Continue decompression and reassess",next:"bowel-obstruction-volvulus-nom-entry",urgency:"routine"}],summary:"Strangulation signs go to surgery now. At 72 hours without resolution, reassess for surgery; continuing beyond 72 hours is debated.",safetyLevel:"critical"},{id:"bowel-obstruction-volvulus-nom-resolving",type:"result",module:3,title:"Resolving Adhesive SBO",body:`**Contrast in the colon within 24 hours predicts resolution of adhesive SBO** [1].

**Continue:** NG or tube decompression until clinically resolved. Keep the surgical team aware.

**Do not** count resolution as cure. Recurrence figures after contrast are not sourced here. Track PO tolerance and flatus before any discharge conversation.

Disposition below. Discharge criteria for SBO are not sourced here.`,recommendation:"Adhesive SBO resolving on non-operative care: continue decompression, keep surgical team informed, admit for monitored resolution.",citation:[1],confidence:"recommended",next:"bowel-obstruction-volvulus-dispo",summary:"Contrast in the colon within 24 hours predicts resolution. Recurrence is not changed."},{id:"bowel-obstruction-volvulus-sigmoid-entry",type:"question",module:3,title:"Sigmoid Volvulus: Ischemia or Stable",body:`[Abdominal pain hub: sigmoid in the LLQ differential](#/tree/abdominal-pain-hub/node/ap-llq-verdict)

**Pattern:** elderly patient with a distended colon and obstipation [9].

**Decide first: is the colon alive?**
- Advanced mucosal ischemia, perforation, impending perforation, peritonitis or septic shock: operate
- No suspected ischemia or perforation: flexible endoscopy first-line [9]

**Imaging:** CT is the reference study. Typical findings are a dilated colon with an air-fluid level and a whirl sign. IV contrast helps assess colonic ischemia [9].`,citation:[9],options:[{label:"Ischemia, perforation, peritonitis, or septic shock",description:"Colon not endoscopically salvageable",next:"bowel-obstruction-volvulus-sigmoid-surgery",urgency:"critical"},{label:"Stable, no suspected ischemia or perforation",description:"Attempt endoscopic detorsion",next:"bowel-obstruction-volvulus-sigmoid-endoscopy",urgency:"urgent"}],summary:"Ischemia or perforation means surgery. Stable sigmoid volvulus goes to endoscopic detorsion.",safetyLevel:"critical"},{id:"bowel-obstruction-volvulus-sigmoid-endoscopy",type:"info",module:3,title:"Sigmoid Volvulus: Endoscopic Detorsion",body:`**Flexible endoscopy first** when there is no suspected ischemia or perforation (strong recommendation, based on low- or very-low-quality evidence, 1C) [9].

**Abort and go to emergency colectomy** if advanced mucosal ischemia, perforation, or impending perforation is seen [9].

**Success:** endoscopic detorsion is effective in 60-95% of patients. Morbidity is about 4% and mortality about 3% in the cited series [9].

**After detorsion:** leave a decompression flatus tube in place [9].

**Next:** plan for definitive surgery (below). Detorsion alone is not definitive.`,citation:[9],next:"bowel-obstruction-volvulus-sigmoid-after",summary:"Flexible endoscopy first; abort for ischemia. Leave a flatus tube. Plan definitive surgery.",safetyLevel:"critical"},{id:"bowel-obstruction-volvulus-sigmoid-surgery",type:"result",module:3,title:"Sigmoid Volvulus: Emergency Resection",body:`**Urgent sigmoid resection** when endoscopic detorsion fails, or the colon is non-viable or perforated [9].

**Upfront colectomy** is needed in 5-25% of patients who present with ischemia, perforation, peritonitis or septic shock [9].

**Mortality risk factors:** age over 60, shock on admission, prior volvulus episode [9].

**Also consider** subtotal colectomy if megacolon is present (see [Megacolon with Volvulus](#/tree/bowel-obstruction-volvulus/node/bowel-obstruction-volvulus-sigmoid-megacolon)) [9].`,recommendation:"Emergency resection for nonviable, perforated or peritonitic sigmoid, or failed detorsion. Do not stop at detorsion.",citation:[9],confidence:"recommended",next:"bowel-obstruction-volvulus-dispo",summary:"Ischemia, perforation, shock or failed detorsion means urgent resection.",safetyLevel:"critical"},{id:"bowel-obstruction-volvulus-cecal",type:"info",module:3,title:"Cecal Volvulus: Surgical Pathway",body:`**Early surgical consult for cecal volvulus.** The urgency statement is a consensus directive. No cecal-specific source is cited here. Ischemia risk is a clinical concern, so use the CT ischemia features from the CT node [1].

**Imaging:** CT with IV contrast. Cecal-specific CT signs are not established here.

**Management choice** (detorsion versus resection) is not sourced here. Do not apply the sigmoid endoscopic pathway to the cecum.

**Evidence gap:** no primary-level outcome data are cited for cecal volvulus.`,citation:[1],next:"bowel-obstruction-volvulus-surgery",summary:"Surgical consult now. Detorsion versus resection is not sourced here.",safetyLevel:"critical"},{id:"bowel-obstruction-volvulus-lbo",type:"result",module:3,title:"Large Bowel Obstruction: Malignant Pathway",body:`**Scope:** this pathway covers malignant left-sided obstruction. Non-malignant large bowel obstruction is not sourced here.

**Stent guidance (ESGE):** [11]
- Reserve colonic stent for symptomatic, radiologically confirmed malignant obstruction without perforation
- Do not stent prophylactically
- Stent as bridge to surgery may be discussed for curable left-sided obstruction; allow about 2 weeks before elective resection
- Decompressing stoma is valid if stenting expertise is not available

**Outcomes:** procedure-related perforation 6.8% with stent (100/1467) versus 7.5% with transanal tube (13/173) in a Bayesian network meta-analysis [12].

**Perforation or peritonitis:** surgical pathway, not stent.`,recommendation:"Malignant left-sided LBO without perforation: decompression stent with surgical input, or decompressing stoma if no stent expertise. Perforation: surgery.",citation:[11,12],confidence:"recommended",next:"bowel-obstruction-volvulus-dispo",summary:"Stent for symptomatic malignant LBO without perforation. No prophylactic stent.",safetyLevel:"critical"},{id:"bowel-obstruction-volvulus-hernia",type:"info",module:3,title:"Incarcerated Hernia with Obstruction",body:`**Cross-link for the hernia pathway.** This node does not contain a hernia guideline with timing, ischemia or resection numbers. Do not state any such number from this node.

**Obstructed bowel within a hernia:** the same strangulation red flags apply to the obstructed bowel [1]. Fever, tachycardia, leukocytosis, metabolic acidosis, or continuous pain means surgery now.

**Scrotal contents:** [Painless scrotal swelling](#/tree/painless-scrotal-swelling-hub).

**Next:** surgical consult.`,citation:[1],next:"bowel-obstruction-volvulus-surgery",summary:"Hernia with obstruction: apply strangulation red flags and consult surgery. Numbers are not given here.",safetyLevel:"critical"},{id:"bowel-obstruction-volvulus-sigmoid-after",type:"question",module:4,title:"After Sigmoid Detorsion: Definitive Plan",body:`**Detorsion alone recurs.** Long-term recurrence after successful endoscopic detorsion is 43-75% [9].

**Offer sigmoid colectomy** as early as possible, including during the index admission. Morbidity and mortality figures for non-urgent sigmoid resection are not stated in the sources reviewed [9].

**Do NOT** choose detorsion alone, sigmoidoplasty or mesosigmoidoplasty for a fit patient. These carry higher recurrence than colectomy; their recurrence figures are not given here [9].

**Endoscopic fixation** is for prohibitive operative risk only (weak, 2C) [9].`,citation:[9],options:[{label:"Fit for sigmoid colectomy",description:"Detorsion succeeded, not megacolon",next:"bowel-obstruction-volvulus-sigmoid-colectomy",urgency:"routine"},{label:"Megacolon present",description:"Dilated colon with volvulus",next:"bowel-obstruction-volvulus-sigmoid-megacolon",urgency:"urgent"},{label:"Prohibitive operative risk",description:"Colectomy not feasible",next:"bowel-obstruction-volvulus-sigmoid-pec",urgency:"urgent"},{label:"Detorsion failed",description:"Colon not reduced endoscopically",next:"bowel-obstruction-volvulus-sigmoid-surgery",urgency:"critical"}],summary:"Detorsion alone recurs. Colectomy during the index admission for a fit patient."},{id:"bowel-obstruction-volvulus-sigmoid-colectomy",type:"result",module:4,title:"Sigmoid Colectomy",body:`**Sigmoid colectomy** after first successful decompression, as early as possible including the index admission [9].

**Morbidity and mortality** for non-urgent sigmoid resection: not stated in the sources reviewed [9].

**Mortality risk factors** (age over 60, shock, prior episode) are reasons to plan early and not defer [9].`,recommendation:"Successful detorsion in a fit patient: offer sigmoid colectomy during the index admission or as early elective surgery.",citation:[9],confidence:"recommended",next:"bowel-obstruction-volvulus-dispo",summary:"Sigmoid colectomy after detorsion in a fit patient, as early as possible."},{id:"bowel-obstruction-volvulus-sigmoid-megacolon",type:"result",module:4,title:"Megacolon with Volvulus",body:`**Subtotal colectomy** rather than sigmoid colectomy alone when megacolon is present [9].

**Recurrence:** in a 29-patient series cited by WSES, overall recurrence was 36%. It was 6% when disease was sigmoid-only and 82% with megacolon (p = .005). No recurrence occurred after subtotal colectomy [9].`,recommendation:"Megacolon with sigmoid volvulus: subtotal colectomy, not sigmoid-only resection.",citation:[9],confidence:"recommended",next:"bowel-obstruction-volvulus-dispo",summary:"Megacolon: subtotal colectomy. Sigmoid-only resection recurs."},{id:"bowel-obstruction-volvulus-sigmoid-pec",type:"result",module:4,title:"Prohibitive Risk: Avoid Detorsion Alone",body:`**Avoid as definitive therapy:** detorsion alone, sigmoidopexy and mesosigmoidoplasty all carry higher recurrence than colectomy. Figures are not stated in the sources reviewed [9].

**Endoscopic fixation (PEC)** only when operative risk is prohibitive (weak, 2C) [9].

**Document** the risk assessment and the reasons colectomy was not offered. Shared decision with surgery.`,recommendation:"Prohibitive operative risk: endoscopic fixation is the least-bad option. Avoid detorsion alone or sigmoidopexy as definitive care.",citation:[9],confidence:"consider",next:"bowel-obstruction-volvulus-dispo",summary:"Prohibitive risk only: endoscopic fixation. Detorsion alone is not definitive."},{id:"bowel-obstruction-volvulus-dispo",type:"question",module:4,title:"Disposition",body:`**Admit for every obstruction managed here (consensus).** No discharge pathway for SBO or LBO is sourced here.

**Resus / ICU** if any of (consensus): shock, sepsis, peritonitis, ongoing instability, or any strangulation sign.

**Surgical service admission** if stable and the operative or non-operative plan is set.`,citation:[1,9],options:[{label:"Shock, sepsis, peritonitis, or ongoing instability",description:"Resuscitate, surgery in parallel",next:"bowel-obstruction-volvulus-icu",urgency:"critical"},{label:"Stable, plan set",description:"Admit to surgical service with decompression",next:"bowel-obstruction-volvulus-admit",urgency:"routine"}],summary:"Admit all. ICU for shock, sepsis, peritonitis or instability.",safetyLevel:"critical"},{id:"bowel-obstruction-volvulus-icu",type:"result",module:4,title:"Resuscitation and ICU Admission",body:`**Resuscitate and call surgery now.** Strangulation, perforation, sepsis or shock require operative source control.

**Hold NG decompression running** and keep the patient NPO.

**Antibiotics and fluid volumes** are not sourced here. Use local policy and the surgical team.`,recommendation:"ICU or resuscitation bay with emergent surgical consult, NG decompression and NPO.",citation:[1],confidence:"recommended",summary:"Shock, sepsis or peritonitis: resuscitate, operate, ICU.",safetyLevel:"critical"},{id:"bowel-obstruction-volvulus-admit",type:"result",module:4,title:"Admit: Surgical Service",body:`**Admit to surgical service** with NG decompression, NPO, serial abdominal exams, and the checkpoints from the non-operative trial node.

**Re-consult surgery** for any trigger in the surgery node.

**Discharge** is not covered in this node. Do not discharge a patient with obstruction from the ED pathway.`,recommendation:"Admit surgical service with decompression, serial exams and explicit surgery triggers.",citation:[1,9],confidence:"recommended",summary:"Admit with decompression and explicit surgery triggers."}],c=a.length,d=["Recognition","Stabilise & Image","Targeted Treatment","Disposition"],e=[{num:1,text:"ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the World Society of Emergency Surgery ASBO working group. World J Emerg Surg. 2018;13:24. doi:10.1186/s13017-018-0185-2"},{num:2,text:"Zielinski MD, Eiken PW, Bannon MP. Small bowel obstruction: who needs an operation? A multivariate prediction model. World J Surg. 2010;34(5):910-919. doi:10.1007/s00268-010-0479-3"},{num:3,text:"Sepahvand F, Doostparast A, Ghandhari M. Predicting strangulated small bowel obstruction: how the combination of CT findings with clinical and laboratory parameters improves diagnostic accuracy. Emerg Radiol. 2026;33(3):533-544. doi:10.1007/s10140-026-02459-1"},{num:4,text:"Okumura T, Tsujinaka S, Satani N. Diagnostic utility of CT findings as indicators for bowel resection in strangulated small bowel obstruction. J Clin Med. 2025;14(22):8027. doi:10.3390/jcm14228027"},{num:5,text:"Suzuki T, Matsumoto A, Sugiki D. Computed tomography value ascites and mesenteric fluid predict intestinal necrosis in strangulated small bowel obstruction. Sci Rep. 2025;15:26859. doi:10.1038/s41598-025-13186-x"},{num:6,text:"Zins M, Millet I, Taourel P. Adhesive small bowel obstruction: predictive radiology to improve patient management. Radiology. 2020;296(3):480-492. doi:10.1148/radiol.2020192234"},{num:8,text:"Abbas S, Bissett IP, Parry BR. Oral water soluble contrast for the management of adhesive small bowel obstruction. Cochrane Database Syst Rev. 2007;(3):CD004651. doi:10.1002/14651858.CD004651.pub3"},{num:9,text:"Tian BWC, Vigutto G, Tan E, et al. WSES consensus guidelines on sigmoid volvulus management. World J Emerg Surg. 2023;18:34. doi:10.1186/s13017-023-00502-x"},{num:11,text:"van Hooft JE, Veld JV, Arnold D, et al. Self-expandable metal stents for obstructing colonic and extracolonic cancer: ESGE Guideline, Update 2020. Endoscopy. 2020;52(5):389-407. doi:10.1055/a-1140-3017"},{num:12,text:"Kitaguchi D, Forgione A, Innocenzi C, et al. Decompression stent, stoma, transanal tube or immediate surgery: systematic review and Bayesian network meta-analysis for left-sided malignant colonic obstruction. Colorectal Dis. 2026;28(6):e70498. doi:10.1111/codi.70498"},{num:14,text:"Su Q, Wang Q, Cao Y. Immature granulocyte: an early predictor of strangulated adhesive small bowel obstruction. BMC Gastroenterol. 2025;25(1):770. doi:10.1186/s12876-025-04355-3"},{num:15,text:"Zhang J, Hsieh Y, Dong L. Impact of surgical delay on bowel viability in internal hernia-related small bowel obstruction. BMC Gastroenterol. 2026;26(1):321. doi:10.1186/s12876-026-04835-0"},{num:16,text:"Von-Diemen V, Volkweis BS, Martins EF. The water-soluble contrast for adhesive small bowel obstruction: are there advantages? Arq Bras Cir Dig. 2023;36:e1777. doi:10.1590/0102-672020230059e1777"}];export{c as SBOV_NODE_COUNT,a as SBOV_NODES,d as SBOV_MODULE_LABELS,b as SBOV_CRITICAL_ACTIONS,e as SBOV_CITATIONS};
