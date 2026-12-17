import"./shared-948kd5gs.js";var a=[{text:"Exclude red flags: obstruction, perforation, volvulus, ischemia",nodeId:"const-red-flags"},{text:"Distinguish impaction vs ileus vs Ogilvie — treatment differs",nodeId:"const-categorize"},{text:"Fecal impaction: mineral oil enema → digital disimpaction → cleansing enema",nodeId:"const-disimpaction-technique"},{text:"Ogilvie: cecal diameter >12 cm or duration >6 days = perforation risk",nodeId:"const-ogilvie-assess"},{text:"Neostigmine 2 mg IV over 5 min for ACPO refractory to conservative Rx",nodeId:"const-neostigmine"},{text:"Have atropine 0.5 mg ready before giving neostigmine (for bradycardia)",nodeId:"const-neostigmine"}],b=[{id:"const-start",type:"info",module:1,title:"Adult Constipation Spectrum",body:`**Constipation** affects 15-20% of US adults, with higher prevalence in elderly and women. [1][2]

This consult covers the **ED approach** to the constipation spectrum:

• **Simple constipation** — infrequent, hard stools without impaction
• **Fecal impaction** — hard mass in rectum that cannot be evacuated
• **Postoperative ileus (POI)** — transient GI dysmotility after surgery
• **Acute colonic pseudo-obstruction (ACPO/Ogilvie syndrome)** — massive colonic dilation without mechanical obstruction

**Modules:**
1. Initial Assessment & Red Flags
2. Categorization — Impaction vs Ileus vs Ogilvie
3. Fecal Impaction Management
4. Ileus & Ogilvie Syndrome
5. Maintenance Therapy
6. Disposition

**Rome IV criteria for chronic constipation (≥3 months):** [1]
• <3 spontaneous BMs/week
• Straining, hard stools, incomplete evacuation, manual maneuvers in ≥25% of defecations
• Loose stools rarely without laxatives`,citation:[1,2],next:"const-history",summary:"15-20% prevalence. Spectrum: simple constipation → impaction → ileus → Ogilvie.",skippable:!0},{id:"const-history",type:"info",module:1,title:"Key History Elements",body:`**Stool Pattern:**
• Last bowel movement (date, character)
• Baseline frequency (normal varies: 3×/day to 3×/week)
• Bristol Stool Scale type (1-2 = hard, 3-4 = normal, 5-7 = loose)
• Straining, incomplete evacuation, digital maneuvers

**Alarm Symptoms:**
• Blood in stool (beyond hemorrhoid/fissure bleeding)
• Unintentional weight loss
• New-onset constipation age >50 without prior colonoscopy
• Family history of colon cancer

**Associated Symptoms:**
• Abdominal pain, distention, nausea, vomiting
• Fecal incontinence (overflow?)
• Urinary retention (can coexist)

**Context:**
• Recent surgery (ileus risk)
• Hospitalization, immobility
• New medications (opioids #1 cause)
• Diet changes, dehydration

**Medications that cause constipation:**
• Opioids, anticholinergics, calcium channel blockers
• Iron supplements, antacids (aluminum/calcium)
• Antidepressants (TCAs), antipsychotics
• Antihistamines, diuretics`,citation:[1,2],next:"const-red-flags",summary:"Assess last BM, alarm symptoms, post-surgical status, constipating medications."},{id:"const-red-flags",type:"question",module:1,title:"Red Flags Present?",body:`**Red flags requiring urgent evaluation:** [2][3]

\uD83D\uDEA9 **Bowel Obstruction:**
• Bilious vomiting
• Complete obstipation (no gas or stool)
• Severe cramping abdominal pain
• High-pitched or absent bowel sounds
• Distended, tympanic abdomen

\uD83D\uDEA9 **Perforation/Peritonitis:**
• Rigid abdomen, rebound tenderness
• Fever, tachycardia, hypotension
• Severe localized pain

\uD83D\uDEA9 **Volvulus:**
• Sudden severe pain with distention
• "Coffee bean" sign on X-ray (sigmoid volvulus)

\uD83D\uDEA9 **Ischemia:**
• Pain out of proportion to exam
• Bloody stool, elevated lactate
• History of vascular disease, A-fib

\uD83D\uDEA9 **Toxic Megacolon:**
• Fever, tachycardia + colonic dilation
• Often in IBD or C. diff colitis

**If any red flags → immediate imaging and surgical consult.**`,citation:[2,3],options:[{label:"Red flags present",description:"Urgent workup needed",next:"const-urgent-workup",urgency:"critical"},{label:"No red flags",description:"Categorize type of constipation",next:"const-categorize"}],summary:"Red flags: obstruction, perforation, volvulus, ischemia, toxic megacolon."},{id:"const-urgent-workup",type:"info",module:1,title:"Urgent Evaluation",body:`**Immediate workup for red flags:**

**Labs:**
• CBC, BMP, lactate, lipase
• Type & screen if surgical candidate
• LFTs, coags if concern for ischemia

**Imaging:**
• **Abdominal X-ray** (upright + supine or decubitus)
  - Look for: dilated loops, air-fluid levels, free air, fecal loading
• **CT abdomen/pelvis with IV contrast** (preferred)
  - Identifies obstruction level, transition point
  - Evaluates for ischemia, perforation, volvulus

**Initial management:**
• NPO
• IV fluid resuscitation
• NG tube if vomiting or significant distention
• Foley for strict I/O
• Surgical consult early

**Surgical emergencies:**
• Closed-loop obstruction
• Perforation
• Ischemic bowel
• Volvulus without decompression

**After stabilization, if not a surgical emergency → proceed to categorize.**`,citation:[2,3],next:"const-categorize",summary:"XR or CT. NPO, IV fluids, NG if vomiting. Surgical consult if obstruction/perforation.",safetyLevel:"critical"},{id:"const-categorize",type:"question",module:2,title:"Categorize the Problem",body:`**Distinguish the type — treatment differs significantly:**

**Fecal Impaction:**
• Hard stool mass palpable in rectum or on abdominal exam
• May have overflow "diarrhea" around impaction
• Colon not significantly dilated on imaging

**Postoperative Ileus (POI):**
• Recent surgery (typically <5-7 days)
• Nausea, vomiting, abdominal distention
• Diffuse mild dilation on X-ray (small bowel + colon)
• Hypoactive or absent bowel sounds

**Acute Colonic Pseudo-Obstruction (ACPO/Ogilvie):**
• Massive colonic dilation (cecum >9-12 cm)
• No mechanical obstruction on CT
• Often in critically ill, hospitalized, or post-surgical patients
• May have bowel sounds present

**Simple Constipation:**
• Infrequent hard stools without impaction
• No significant abdominal distention
• Responsive to oral laxatives

**Select the category:**`,citation:[3,4,5],options:[{label:"Fecal impaction",description:"Hard mass in rectum",next:"const-impaction-assess"},{label:"Postoperative ileus",description:"Recent surgery, diffuse dilation",next:"const-ileus-assess"},{label:"ACPO / Ogilvie syndrome",description:"Massive colonic dilation, no obstruction",next:"const-ogilvie-assess"},{label:"Simple constipation",description:"No impaction or dilation",next:"const-simple-treatment"}],summary:"Impaction = rectal mass. POI = post-op, diffuse dilation. ACPO = massive colonic dilation."},{id:"const-impaction-assess",type:"info",module:3,title:"Fecal Impaction Assessment",body:`**Fecal impaction** = retained mass of hardened stool that cannot be evacuated voluntarily. [3][4]

**Risk factors:**
• Elderly, debilitated, immobile
• Opioid use
• Neurologic disease (stroke, Parkinson's, spinal cord injury)
• Chronic constipation, dehydration
• Psychiatric illness, cognitive impairment

**Presentation:**
• Abdominal discomfort, bloating, anorexia
• Paradoxical "diarrhea" (liquid stool around impaction)
• Urinary retention, recurrent UTIs
• Nausea, vomiting (if prolonged)
• Delirium in elderly (may be only sign!)

**Diagnosis:**
• **Rectal exam** — hard stool mass palpable
• **Abdominal exam** — may feel fecal mass in LLQ
• **X-ray** — significant stool burden, not grossly dilated

**Complications:**
• Stercoral ulceration (pressure necrosis → perforation)
• Fecal incontinence
• Rectal prolapse
• Urinary retention/overflow`,citation:[3,4],next:"const-disimpaction-prep",summary:"Risk: elderly, opioids, immobility. Paradoxical diarrhea common. Can cause delirium in elderly."},{id:"const-disimpaction-prep",type:"info",module:3,title:"Prepare for Disimpaction",body:`**Before manual disimpaction:**

**Soften the stool first:**
• **Mineral oil retention enema** (120-150 mL)
• Administer 30-60 minutes before disimpaction
• Lubricates and softens impacted mass
• Reduces trauma during extraction

**Provide analgesia/anxiolysis:**
• Acetaminophen 1 g PO/PR or
• Ketorolac 15-30 mg IV
• Consider low-dose benzodiazepine for anxious patients
• Severe cases: procedural sedation or pudendal nerve block

**Position:**
• Left lateral decubitus with knees to chest
• Provides optimal access and comfort

**Supplies needed:**
• Gloves (double-glove preferred)
• Water-soluble lubricant (generous amount)
• Chux pads, bedpan
• Saline for follow-up enema

**Document baseline vitals** — vagal response possible during procedure.`,citation:[3,4],next:"const-disimpaction-technique",summary:"Soften with mineral oil enema first. Pre-medicate for pain. Left lateral position."},{id:"const-disimpaction-technique",type:"info",module:3,title:"Manual Disimpaction Technique",body:`**Manual Digital Disimpaction:** [4]

**Technique:**
1. Lubricate gloved index finger generously
2. Insert finger gently into rectum
3. **Break up stool** using scissoring motion
4. **Hook and extract** fragments with flexed finger
5. Move finger in circular motion to loosen stool
6. Remove fragments in small pieces
7. **Stop if patient has significant pain or vagal symptoms**
8. Repeat until rectum is empty

**Duration:** 15-30 minutes typically required

**Vagal precautions:**
• Monitor for bradycardia, hypotension, diaphoresis
• Stop immediately if symptomatic bradycardia
• Have atropine 0.5 mg available
• Avoid in patients with cardiac conduction abnormalities

**After disimpaction:**
• Administer **tap water or saline enema** (500-1000 mL) to clear remaining fragments
• May need repeated enemas
• Check post-void residual if urinary retention suspected`,citation:[4],next:"const-disimpaction-follow",summary:"Scissoring + hook extraction. Stop if vagal symptoms. Follow with cleansing enema."},{id:"const-disimpaction-follow",type:"info",module:3,title:"Post-Disimpaction Care",body:`**Cleansing enemas after manual disimpaction:**

**Tap Water Enema:**
• 500-1000 mL warm tap water
• Safer than phosphate enemas
• May repeat 2-3 times

**Normal Saline Enema:**
• 500-1000 mL warmed NS
• Safest option, especially in elderly or renal impairment

**Sodium Phosphate (Fleet's) — use with caution:**
• Single dose only, 118 mL
• **Avoid in:** elderly, renal impairment, heart failure, dehydration
• Risk: fatal hyperphosphatemia, hypocalcemia [4]

**If high impaction (above reach):**
• May need whole-bowel irrigation (GoLYTELY via NG)
• Consider GI consult for colonoscopic decompression

**Signs of successful disimpaction:**
✅ Rectum empty on exam
✅ Soft abdomen
✅ Passage of stool with enema
✅ Patient comfort improved

**Complications to watch for:**
• Rectal bleeding (usually minor)
• Vagal episode
• Rarely: rectal perforation (pre-existing stercoral ulcer)`,citation:[3,4],next:"const-maintenance",summary:"Cleansing enema after manual disimpaction. Avoid phosphate enemas in elderly/renal disease."},{id:"const-ileus-assess",type:"info",module:4,title:"Postoperative Ileus",body:`**Postoperative ileus (POI)** = transient impairment of GI motility after surgery. [5][6]

**Expected duration by surgery type:**
• Small bowel: 24-48 hours
• Stomach: 24-48 hours
• Colon: 3-5 days

**Prolonged POI** = ileus beyond expected timeframe

**Risk factors:**
• Abdominal surgery (especially open, bowel manipulation)
• Prolonged surgery, blood loss
• Opioid use (major factor)
• Electrolyte abnormalities (hypokalemia, hypomagnesemia)
• Immobility
• Perioperative complications

**Presentation:**
• Nausea, vomiting, abdominal distention
• No passage of flatus or stool
• Diffuse mild tenderness
• Absent or hypoactive bowel sounds

**Imaging:**
• Diffuse gaseous distention of small bowel AND colon
• Air-fluid levels
• No transition point (unlike mechanical obstruction)

**Always rule out mechanical obstruction with CT if uncertain.**`,citation:[5,6],next:"const-ileus-treatment",summary:"Expected 3-5 days post-colonic surgery. Opioids major contributor. Rule out mechanical SBO."},{id:"const-ileus-treatment",type:"info",module:4,title:"Ileus Treatment",body:`**Conservative management (first-line):** [5][6]

• **NPO** until bowel function returns
• **NG tube** if vomiting or significant distention
• **IV fluids** — avoid hypovolemia
• **Correct electrolytes** — especially K+, Mg2+
• **Minimize opioids** — use multimodal analgesia
• **Early ambulation** — mobilize as soon as possible
• **Gum chewing** — stimulates motility (evidence-based!) [6]

**Pharmacologic options:**

**Alvimopan (Entereg)** — peripheral mu-opioid antagonist [6][7]
• 12 mg PO 30 min to 5 hours pre-op, then 12 mg BID
• Max 15 doses or until discharge
• Reduces time to GI recovery by ~12-24 hours
• Only available via hospital EASE program
• Not for patients on chronic opioids >7 days

**Methylnaltrexone (Relistor):**
• Limited evidence for POI specifically
• More established for opioid-induced constipation

**Avoid:** Metoclopramide (no proven benefit for POI)

**Resolution signs:**
• Passage of flatus
• Bowel sounds return
• Tolerate clear liquids → advance diet`,citation:[5,6,7],next:"const-ileus-escalation",summary:"NPO, NG if vomiting, correct K+/Mg2+, minimize opioids, early ambulation, gum chewing."},{id:"const-ileus-escalation",type:"info",module:4,title:"Refractory Ileus",body:`**If ileus persists >5-7 days:**

**Re-evaluate:**
• Repeat CT — rule out mechanical obstruction, abscess, leak
• Check for infection (UTI, pneumonia, wound infection)
• Review medications for contributing drugs
• Check electrolytes again

**Consider:**
• Neostigmine (if features overlap with ACPO)
• GI consult for colonoscopic evaluation
• TPN if prolonged NPO expected

**Surgical consult if:**
• Concern for mechanical obstruction
• Cecal dilation >12 cm (perforation risk)
• Failure to improve despite optimal conservative care
• Signs of ischemia or perforation

**Transition to ACPO protocol if:**
• Massive colonic dilation (cecum >9-12 cm)
• Duration >6 days
• No improvement with conservative measures`,citation:[5,6],next:"const-maintenance",summary:"If >5-7 days: repeat CT, check for infection, consult GI/surgery. Consider ACPO if cecum >9 cm."},{id:"const-ogilvie-assess",type:"info",module:4,title:"ACPO / Ogilvie Syndrome",body:`**Acute Colonic Pseudo-Obstruction (ACPO/Ogilvie Syndrome)** [5][8]

Massive colonic dilation WITHOUT mechanical obstruction. Named for Sir Heneage Ogilvie (1948).

**Pathophysiology:**
• Autonomic dysfunction — excess sympathetic, decreased parasympathetic tone
• Results in functional obstruction at splenic flexure

**Risk factors:**
• Recent surgery (orthopedic, cardiac, obstetric, abdominal)
• Critical illness, trauma, sepsis
• Electrolyte abnormalities
• Medications (opioids, anticholinergics, CCBs)
• Neurologic disease (stroke, Parkinson's, spinal cord injury)

**Presentation:**
• Massive abdominal distention (often dramatic)
• Nausea, vomiting, abdominal discomfort
• **May still pass some flatus/stool** (unlike complete obstruction)
• Bowel sounds may be present or absent

**PERFORATION RISK:** [5][8]
• Cecal diameter **>12 cm** OR duration **>6 days** = high risk
• Cecal perforation mortality: 40-50%
• Risk increases exponentially with diameter`,citation:[5,8],next:"const-ogilvie-imaging",summary:"Massive colonic dilation without obstruction. Cecum >12 cm or >6 days = high perforation risk."},{id:"const-ogilvie-imaging",type:"info",module:4,title:"ACPO Imaging",body:`**Imaging to confirm ACPO:**

**Abdominal X-ray:**
• Massively dilated colon (cecum to splenic flexure)
• Cecum often most dilated segment
• **Measure cecal diameter** — critical for management
  - <9 cm: lower risk
  - 9-12 cm: moderate risk
  - >12 cm: HIGH perforation risk
• Haustral markings preserved (unlike toxic megacolon)

**CT abdomen/pelvis WITH contrast:**
• **Essential to rule out mechanical obstruction**
• Look for: transition point, mass, volvulus, hernia
• Evaluate for ischemia (bowel wall thickening, pneumatosis)
• Assess for free air (perforation)

**Water-soluble contrast enema:**
• If CT not available or equivocal
• Rules out distal mechanical obstruction
• Therapeutic decompression possible

**Key CT findings in ACPO:**
• Dilated colon proximal to splenic flexure
• No transition point
• Decompressed distal colon/rectum
• No obstructing lesion`,citation:[5,8],next:"const-ogilvie-conservative",summary:"Measure cecal diameter on XR. CT essential to rule out mechanical obstruction."},{id:"const-ogilvie-conservative",type:"question",module:4,title:"ACPO Initial Management",body:`**Conservative management (24-72 hours):** [5][8][9]

• **NPO** — complete bowel rest
• **NG tube decompression** if vomiting or upper GI distention
• **Rectal tube** — may provide modest decompression
• **IV fluids** — correct dehydration
• **Correct electrolytes** — K+ >4.0, Mg2+ >2.0
• **D/C offending medications** — opioids, anticholinergics
• **Treat underlying illness** — sepsis, infection, etc.
• **Mobilize patient** — if possible
• **Serial X-rays** every 12-24 hours — monitor cecal diameter

**Conservative measures succeed in ~80% of cases** if:
• Cecum <12 cm
• Duration <4-6 days
• No signs of ischemia

**Criteria for escalation:**
• Cecum >12 cm despite 24-48h conservative Rx
• Cecum increasing despite conservative Rx
• Duration >4-6 days
• Signs of ischemia (peritonitis, fever, leukocytosis)
• Failure to improve`,citation:[5,8,9],options:[{label:"Conservative measures — cecum <12 cm, stable",description:"Continue supportive care",next:"const-ogilvie-monitor"},{label:"Escalate — cecum ≥12 cm, refractory, or >4-6 days",description:"Proceed to neostigmine",next:"const-neostigmine"}],summary:"Conservative Rx: NPO, NG, rectal tube, correct K+/Mg2+, stop offending meds. 80% respond."},{id:"const-ogilvie-monitor",type:"info",module:4,title:"ACPO Monitoring",body:`**Monitoring during conservative management:**

**Serial abdominal X-rays:**
• Every 12-24 hours
• Track cecal diameter
• Watch for pneumatosis or free air

**Clinical monitoring:**
• Abdominal exam Q4-6 hours
• Watch for peritoneal signs, increasing tenderness
• Vitals for fever, tachycardia

**Labs:**
• Daily BMP — monitor K+, Mg2+
• CBC — watch for leukocytosis (ischemia?)
• Lactate if concern for ischemia

**Expected timeline:**
• Improvement typically seen within 24-72 hours
• Colonic decompression may take 3-5 days
• Recurrence rate ~15-20%

**If improving:**
• Slow diet advancement when flatus returns
• Start PEG-based regimen to prevent recurrence [8]

**If worsening or no improvement in 24-48h → escalate to neostigmine.**`,citation:[5,8],next:"const-neostigmine",summary:"Serial XR q12-24h, exam q4-6h, daily lytes. Expect improvement in 24-72h."},{id:"const-neostigmine",type:"info",module:4,title:"Neostigmine for ACPO",body:`**Neostigmine — Pharmacologic Decompression** [8][9][10]

Acetylcholinesterase inhibitor that enhances parasympathetic activity → colonic motility.

**Indications:**
• ACPO refractory to 24-72h conservative management
• Cecum ≥12 cm
• Duration >4-6 days
• No contraindications

**Contraindications:**
• Mechanical bowel obstruction (must rule out first!)
• Recent MI, severe cardiac disease
• Active bronchospasm (asthma, COPD exacerbation)
• Pregnancy
• Renal failure (relative — Cr >3 mg/dL)

**Pre-treatment:**
✅ Continuous cardiac monitoring
✅ IV access
✅ Atropine 0.5 mg at bedside
✅ Foley catheter in place
✅ Rectal tube in place
✅ Patient supine or left lateral

**Efficacy:**
• **91% initial response** in landmark NEJM trial [10]
• Response typically within 30 minutes
• ~10% need repeat dose
• Superior to colonoscopic decompression as first-line`,citation:[8,9,10],next:"const-neostigmine-admin",summary:"Neostigmine for refractory ACPO. 91% response rate. Need continuous monitoring + atropine ready.",safetyLevel:"warning"},{id:"const-neostigmine-admin",type:"info",module:4,title:"Neostigmine Administration",body:`**Neostigmine Dosing Protocol:** [8][9][10]

**Dose:** 2 mg IV over **5 FULL MINUTES** (REAL five minutes on the clock)
• Do NOT give as rapid IV push
• Consider 1 mg increments if cautious (1 mg, wait, then another 1 mg)

**Monitoring during administration:**
• Continuous ECG — watch for bradycardia
• BP every 2-3 minutes
• Stop immediately if symptomatic bradycardia

**Give atropine 0.5 mg IV if:**
• HR <60 with symptoms (dizziness, hypotension)
• Asymptomatic HR <40

**Expected response:**
• Passage of flatus/stool within 10-30 minutes
• Abdominal decompression visible on exam
• X-ray improvement within 4-6 hours

**"Killer Bees" — side effects to watch:**
• **B**radycardia (most common, ~10%)
• **B**ronchospasm
• **B**ronchorrhea
• Also: abdominal cramping, nausea, salivation

**If no response in 3 hours:**
• May repeat neostigmine 2 mg IV (max 3 doses total)
• Half-life ~50 min, so can re-dose after 3 hours`,citation:[8,9,10],next:"const-ogilvie-escalation",summary:"2 mg IV over 5 min. Watch for bradycardia. Atropine 0.5 mg if symptomatic. Response in 10-30 min."},{id:"const-ogilvie-escalation",type:"info",module:4,title:"ACPO: If Neostigmine Fails",body:`**If neostigmine fails (up to 3 doses):** [5][8]

**Colonoscopic Decompression:**
• GI consult for urgent colonoscopy
• Success rate ~70-80%
• Can place decompression tube
• Risk of perforation (~2-3%), especially with ischemic bowel
• May need to repeat

**Percutaneous Cecostomy:**
• IR-guided tube placement into cecum
• Reserved for high surgical risk patients
• Bridge to surgery or long-term decompression

**Surgical Options:**
• **Cecostomy** (tube placement)
• **Colectomy** if ischemia or perforation
• **Perioperative mortality ~25%** — avoid surgery if possible

**Indications for immediate surgery:**
• Perforation
• Peritonitis
• Frank ischemia/necrosis on imaging
• Failure of all non-operative measures with persistent dilation

**Post-decompression:**
• Start PEG 17 g daily to prevent recurrence [8]
• Recurrence rate without prophylaxis: ~33%
• Recurrence rate with PEG: ~0%`,citation:[5,8],next:"const-maintenance",summary:"Colonoscopic decompression if neostigmine fails. Surgery mortality ~25%. PEG prevents recurrence."},{id:"const-simple-treatment",type:"info",module:5,title:"Simple Constipation Treatment",body:`**ED treatment for simple constipation (no impaction):** [1][2]

**First-line (OTC):**

**Osmotic Laxatives:**
• **PEG 3350 (MiraLAX):** 17 g daily in 8 oz liquid
  - Best evidence, AGA/ACG strongly recommended
• **Magnesium citrate:** 150-300 mL PO × 1
  - For rapid effect in ED
  - Avoid in renal impairment
• **Lactulose:** 15-30 mL PO daily
  - Alternative if PEG not tolerated

**Stimulant Laxatives:**
• **Bisacodyl:** 5-10 mg PO or 10 mg PR
• **Senna:** 2-4 tablets PO at bedtime
• Safe for short-term use

**Bulk-forming agents:**
• **Psyllium (Metamucil):** 1-2 tbsp daily with water
• Requires adequate fluid intake

**If no BM in ED and patient stable:**
• Prescribe PEG 17 g daily
• Consider bisacodyl suppository before discharge
• Follow-up with PCP if no BM in 48-72 hours

**Avoid: docusate (stool softener) alone** — no better than placebo [1]`,citation:[1,2],next:"const-maintenance",summary:"PEG is first-line. Mag citrate for rapid effect. Avoid docusate alone — no better than placebo."},{id:"const-maintenance",type:"info",module:5,title:"Maintenance Therapy",body:`**Maintenance regimen to prevent recurrence:** [1][2]

**First-line: PEG 3350 (MiraLAX)**
• 17 g daily (1 capful in 8 oz liquid)
• Titrate for 1 soft BM daily
• Safe for long-term use

**Second-line options:**
• **Lactulose:** 15-45 mL daily
• **Magnesium oxide:** 400-800 mg daily
• **Senna:** 2-4 tablets at bedtime (for stimulant-dependent patients)

**Prescription options (if OTC fails):** [1]
• **Linaclotide (Linzess):** 145-290 mcg daily
• **Plecanatide (Trulance):** 3 mg daily
• **Lubiprostone (Amitiza):** 24 mcg BID
• **Prucalopride (Motegrity):** 2 mg daily

**Behavioral measures:**
• Adequate fluid intake (1.5-2 L/day)
• Fiber: 25-30 g/day
• Regular physical activity
• Scheduled toilet time (after meals, utilize gastrocolic reflex)
• Don't ignore urge to defecate

**Medication review:**
• Minimize opioids if possible
• Switch or reduce constipating medications`,citation:[1,2],next:"const-disposition",summary:"PEG 17 g daily long-term. Rx options: linaclotide, prucalopride if OTC fails. Fiber + fluids."},{id:"const-disposition",type:"question",module:6,title:"Disposition",body:`**Determine appropriate disposition:**

**Discharge home if:**
• Simple constipation or mild impaction successfully treated
• Tolerating oral intake
• No red flags or complications
• Reliable follow-up available

**Observation/admit if:**
• Moderate-severe impaction requiring repeated disimpaction
• Dehydration requiring IV fluids
• Elderly/frail with comorbidities
• Unable to tolerate oral laxatives

**Admit (floor or ICU) if:**
• ACPO/Ogilvie syndrome
• Postoperative ileus (already inpatient)
• Concern for obstruction, ischemia, or perforation
• Need for neostigmine or colonoscopic decompression
• Unstable vitals

**Select disposition:**`,citation:[1,2],options:[{label:"Discharge home",description:"Stable, treated, follow-up arranged",next:"const-discharge"},{label:"Admit",description:"ACPO, ileus, refractory, or unstable",next:"const-admit"}],summary:"Discharge: simple constipation treated. Admit: ACPO, ileus, refractory impaction, unstable."},{id:"const-discharge",type:"info",module:6,title:"Discharge Instructions",body:`**Discharge prescriptions:**
• PEG 3350 (MiraLAX): 17 g daily — 30-day supply
• Consider bisacodyl 5 mg PRN if needed

**Patient education:**
1. Take PEG daily — don't stop when stools normalize
2. Increase fiber (fruits, vegetables, whole grains)
3. Drink 1.5-2 L water daily
4. Stay active — daily walking helps motility
5. Don't ignore the urge — go when you feel it

**Follow-up:**
• PCP within 1-2 weeks
• GI referral if: chronic symptoms, failed OTC therapy, alarm symptoms

**Return precautions:**
\uD83D\uDEA9 No bowel movement × 3+ days despite treatment
\uD83D\uDEA9 Severe abdominal pain or distention
\uD83D\uDEA9 Nausea/vomiting
\uD83D\uDEA9 Blood in stool (more than just on toilet paper)
\uD83D\uDEA9 Fever
\uD83D\uDEA9 Unable to tolerate oral intake

**Age >50 with new constipation → ensure colonoscopy referral** (if not up to date)`,citation:[1],next:void 0,summary:"PEG daily, fiber/fluids, PCP follow-up. Return if no BM × 3 days, severe pain, vomiting."},{id:"const-admit",type:"info",module:6,title:"Admission Orders",body:`**Admission orders for ACPO, ileus, or refractory impaction:**

**Diet:** NPO

**Activity:** OOB to chair, ambulate TID if able

**IVF:** LR or NS at maintenance rate

**Medications:**
• D/C opioids if possible — use multimodal analgesia
• D/C anticholinergics, CCBs if able
• PPI if NPO prolonged
• DVT prophylaxis

**Tubes:**
• NG tube to low intermittent suction if vomiting/distention
• Rectal tube for ACPO
• Foley for strict I/O

**Labs:**
• Daily BMP (K+, Mg2+)
• CBC daily if concern for ischemia

**Imaging:**
• Serial KUB q12-24h for ACPO
• Repeat CT if clinical worsening

**Consults:**
• GI — if ACPO, may need colonoscopic decompression
• Surgery — if concern for obstruction, ischemia, perforation

**Monitoring:**
• Abdominal exam q4-6h
• Vitals q4h, q1h if post-neostigmine`,citation:[5,8],next:void 0,summary:"NPO, NG, rectal tube, serial KUB, correct lytes, ambulate, GI/surgery consult as needed."}],c=["Initial Assessment","Categorization","Fecal Impaction","Ileus & Ogilvie","Maintenance","Disposition"],d=[{num:1,text:"Chang JY, Locke GR, Schleck CD, et al. AGA-ACG Clinical Practice Guideline: Pharmacological Management of Chronic Idiopathic Constipation. Gastroenterology. 2023;165(4):1086-1100. https://www.gastrojournal.org/article/S0016-5085(23)00513-9/fulltext"},{num:2,text:"Bharucha AE, Lacy BE. Mechanisms, Evaluation, and Management of Chronic Constipation. Gastroenterology. 2020;158(5):1232-1249. https://pubmed.ncbi.nlm.nih.gov/31945360/"},{num:3,text:"Rao SSC. Constipation: Evaluation and Treatment of Colonic and Anorectal Motility Disorders. Gastroenterol Clin North Am. 2007;36(3):687-711. https://pubmed.ncbi.nlm.nih.gov/17950444/"},{num:4,text:"Obokhare I. Fecal Impaction: A Cause for Concern? Clin Colon Rectal Surg. 2012;25(1):53-58. https://pmc.ncbi.nlm.nih.gov/articles/PMC3348737/"},{num:5,text:"Saunders MD. Acute Colonic Pseudo-Obstruction. Best Pract Res Clin Gastroenterol. 2007;21(4):671-687. https://pubmed.ncbi.nlm.nih.gov/17643908/"},{num:6,text:"Bragg D, El-Sharkawy AM, Psaltis E, et al. Postoperative Ileus: Recent Developments in Pathophysiology and Management. Clin Nutr. 2015;34(3):367-376. https://pubmed.ncbi.nlm.nih.gov/25819420/"},{num:7,text:"Behm B, Stollman N. Postoperative Ileus: Etiologies and Interventions. Clin Gastroenterol Hepatol. 2003;1(2):71-80. https://pubmed.ncbi.nlm.nih.gov/15017498/"},{num:8,text:"ASCRS/ASGE Clinical Practice Guidelines for Management of Acute Colonic Pseudo-Obstruction. Dis Colon Rectum. 2020;63(8):1044-1053. https://journals.lww.com/dcrjournal/fulltext/2020/08000/clinical_practice_guidelines_for_the.3.aspx"},{num:9,text:"Saunders MD, Kimmey MB. Systematic Review: Acute Colonic Pseudo-Obstruction. Aliment Pharmacol Ther. 2005;22(10):917-925. https://pubmed.ncbi.nlm.nih.gov/16268966/"},{num:10,text:"Ponec RJ, Saunders MD, Kimmey MB. Neostigmine for the Treatment of Acute Colonic Pseudo-Obstruction. N Engl J Med. 1999;341(3):137-141. https://www.nejm.org/doi/full/10.1056/NEJM199907153410301"}];export{b as CONSTIPATION_NODES,c as CONSTIPATION_MODULE_LABELS,a as CONSTIPATION_CRITICAL_ACTIONS,d as CONSTIPATION_CITATIONS};
