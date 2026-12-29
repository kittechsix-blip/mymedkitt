import"./shared-qab3xfew.js";var a=[{text:"Exclude red flags: bilious vomiting, abdominal distention, bloody stool, fever",nodeId:"peds-const-red-flags"},{text:"Confirm impaction: abdominal mass or rectal exam with hard stool",nodeId:"peds-const-confirm-impaction"},{text:"PEG 3350 is first-line for disimpaction: 1-1.5 g/kg/day (max 100g) × 3-6 days",nodeId:"peds-const-peg-disimpaction"},{text:"Enemas only if PEG fails or rapid clearance needed",nodeId:"peds-const-enema-options"},{text:"Start maintenance laxative AFTER disimpaction: PEG 0.4-0.8 g/kg/day",nodeId:"peds-const-maintenance"},{text:"Counsel: toilet sitting 5-10 min after meals, fluid/fiber, avoid withholding",nodeId:"peds-const-behavioral"}],b=[{id:"peds-const-start",type:"info",module:1,title:"Pediatric Constipation",body:`**Functional constipation** affects 3-5% of all pediatric visits and up to 30% of children at some point. [1][2]

Most cases are **functional** (95%)—related to withholding behavior, dietary factors, or toilet training issues. Only ~5% have an organic cause. [1]

**This consult covers:**

• Module 1: Initial Assessment & Red Flags
• Module 2: Confirming Impaction
• Module 3: Disimpaction — PEG vs Enemas
• Module 4: Maintenance Therapy
• Module 5: Disposition & Follow-up

**Rome IV Criteria for Functional Constipation (≥2 of the following for ≥1 month at any age; in children ≥4 years, occurring at least once per week and not meeting IBS criteria):**

• ≤2 defecations/week
• ≥1 episode fecal incontinence/week (after toilet trained)
• History of retentive posturing or excessive volitional stool retention
• History of painful or hard bowel movements
• Large fecal mass in rectum
• History of large-diameter stools that may obstruct toilet`,citation:[1,2],next:"peds-const-history",summary:"3-5% of peds visits; 95% functional. Rome IV criteria for diagnosis.",skippable:!0},{id:"peds-const-history",type:"info",module:1,title:"Key History Elements",body:`**Stool Pattern:**
• Frequency (normal varies by age—4×/day in newborns to 1×/day by age 4)
• Consistency—hard, pellet-like, or large-caliber
• Pain or straining with defecation
• Blood on stool or toilet paper (anal fissure?)

**Behavioral Clues:**
• Withholding postures—tiptoeing, leg crossing, hiding
• Fecal soiling/encopresis (overflow incontinence)
• Toilet avoidance

**Diet:**
• Fluid intake, fiber intake
• Recent dietary changes, cow's milk protein allergy

**Onset & Triggers:**
• Onset at weaning, toilet training, or school entry = functional
• Onset in first weeks of life → think Hirschsprung disease
• Recent illness, new medications, stress

**Past History:**
• Prior constipation episodes, previous disimpaction
• Laxative use (type, duration, response)
• Urinary symptoms (UTIs, enuresis—often coexist)`,citation:[1],next:"peds-const-red-flags",summary:"Assess frequency, consistency, withholding behaviors, diet, onset timing."},{id:"peds-const-red-flags",type:"question",module:1,title:"Red Flags Present?",body:`**Red flags for organic disease:** [1][2]

\uD83D\uDEA9 **Hirschsprung Disease:**
• Delayed meconium passage (>48h after birth)
• Onset in first weeks of life
• Failure to thrive
• Explosive stool after rectal exam
• Empty rectum on exam despite constipation

\uD83D\uDEA9 **Bowel Obstruction:**
• Bilious vomiting
• Severe abdominal distention
• Absent bowel sounds

\uD83D\uDEA9 **Other Organic Causes:**
• Fever (enterocolitis risk in Hirschsprung)
• Bloody stool (beyond fissure bleeding)
• Abnormal neurologic exam (spinal cord lesion)
• Sacral dimple, tuft of hair, asymmetric gluteal cleft
• Abnormal lower extremity reflexes
• Significant weight loss
• Thyroid abnormalities

**If any red flags present → pursue workup before disimpaction.**`,citation:[1,2],options:[{label:"Red flags present",description:"Workup needed before treating",next:"peds-const-organic-workup",urgency:"urgent"},{label:"No red flags — functional constipation",description:"Proceed to confirm impaction",next:"peds-const-confirm-impaction"}],summary:"Red flags: delayed meconium, bilious vomiting, distention, empty rectum, neuro findings."},{id:"peds-const-organic-workup",type:"info",module:1,title:"Organic Cause Workup",body:`**If Hirschsprung suspected:**
• Abdominal X-ray—dilated proximal colon, narrow rectum
• Refer to pediatric surgery for suction rectal biopsy (gold standard)
• **Do NOT give enemas in suspected Hirschsprung—risk of enterocolitis** [1]

**If bowel obstruction suspected:**
• Abdominal X-ray (flat + upright or decubitus)
• Surgical consult
• NPO, IV fluids, NG decompression if needed

**If spinal cord pathology suspected:**
• MRI lumbosacral spine
• Neurology/neurosurgery referral

**If hypothyroidism suspected:**
• TSH, free T4

**If celiac disease suspected:**
• Tissue transglutaminase IgA + total IgA

**Labs generally NOT needed for functional constipation.** [1] Routine X-rays are also not recommended unless diagnosis is uncertain or impaction unclear on exam.`,citation:[1],next:"peds-const-disposition-refer",summary:"Hirschsprung: rectal biopsy. Obstruction: XR + surgery. Spinal: MRI. Labs rarely needed for functional."},{id:"peds-const-confirm-impaction",type:"question",module:2,title:"Confirm Fecal Impaction",body:`**Fecal impaction** = hard stool in the rectum that cannot be evacuated voluntarily. [1]

**Physical Exam:**
• **Abdominal exam:** palpable fecal mass in left lower quadrant (often midline, rubbery)
• **Rectal exam (if tolerated):** hard stool in rectal vault
  - Note: ESPGHAN/NASPGHAN recommends against routine rectal exam if diagnosis is clear from history + abdominal exam [1]

**Abdominal X-ray:**
• Not routinely recommended [1]
• Consider if diagnosis uncertain or exam limited
• Significant stool burden in colon supports diagnosis

**Is fecal impaction confirmed?**`,citation:[1],options:[{label:"Yes — impaction confirmed",description:"Proceed to disimpaction",next:"peds-const-disimpaction-route"},{label:"No impaction — mild constipation only",description:"Skip to maintenance therapy",next:"peds-const-maintenance"}],summary:"Impaction = hard stool in rectum. Confirm by abdominal mass or rectal exam. XR not routine."},{id:"peds-const-disimpaction-route",type:"question",module:3,title:"Disimpaction: Oral vs Rectal",body:`**ESPGHAN/NASPGHAN recommends oral PEG as FIRST-LINE** for fecal disimpaction. [1][3]

Evidence shows equal efficacy between oral PEG and rectal enemas, but oral PEG is:
• Less invasive, less traumatic
• Better tolerated by children
• No risk of electrolyte disturbance (unlike sodium phosphate enemas)

**Choose oral (PEG) if:**
• Child can tolerate oral intake
• No need for immediate clearance
• Outpatient management feasible

**Consider rectal (enema) if:**
• PEG failed or not tolerated
• Need rapid disimpaction (severe symptoms)
• Significant abdominal distention or discomfort
• Severe impaction with overflow incontinence

**Start with one route. Do not add routine enemas to maintenance PEG (ESPGHAN/NASPGHAN 2014, recommendation 34).** [1]`,citation:[1,3],options:[{label:"Oral disimpaction (PEG)",description:"First-line, less invasive",next:"peds-const-peg-disimpaction"},{label:"Rectal disimpaction (enema)",description:"PEG failed or rapid clearance needed",next:"peds-const-enema-options"}],summary:"PEG is first-line. Enemas only if PEG fails or rapid clearance needed."},{id:"peds-const-peg-disimpaction",type:"info",module:3,title:"PEG 3350 Disimpaction",body:`**Polyethylene Glycol 3350 (MiraLAX) — First-Line Disimpaction** [1][3][4]

**Disimpaction Dose:**
• **1-1.5 g/kg/day** (max 100 g/day)
• Divide into 2-4 doses throughout the day
• Mix in 10 mL water per gram of PEG
• Continue for **3-6 days** until clear watery stools

**Alternative rapid protocol:**
• 6 mL/kg (up to 135 mL) of prepared solution
• May repeat every 12-24 hours × 1-3 doses [3]

**Palatability tips:**
• Mix in juice, Gatorade, or flavored drink
• Serve cold
• PEG without electrolytes (MiraLAX) tastes better than PEG-ELS

**Expected outcome:**
• Frequent loose/watery stools within 24-48 hours
• Some fecal incontinence is expected during disimpaction—warn family
• Success rate: ~85-95%

**If no stool output after 3 days → consider enema rescue.**`,citation:[1,3,4],next:"peds-const-disimpaction-success",summary:"PEG 1-1.5 g/kg/day × 3-6 days. Mix in juice. Expect watery stools + incontinence."},{id:"peds-const-enema-options",type:"question",module:3,title:"Enema Selection",body:`**Enema options for pediatric disimpaction:** [5][6]

**Preferred options (safer):**

• **Normal Saline Enema:**
  - 5-10 mL/kg (max 500 mL)
  - Safest option, minimal absorption risk
  - Less effective than phosphate enemas

• **Mineral Oil Retention Enema:**
  - 15-30 mL/year of age (max 240 mL)
  - Softens hard impaction
  - Consider saline enema 1-3 hours after

**Use with caution:**

• **Milk and Molasses Enema (MME):**
  - 1:1 mixture, warm
  - 5-6 mL/kg (max 135 mL)
  - One ED study: 1 treatment failure with MME vs 6 with sodium phosphate enemas, no significant difference [5]
  - Rare hemodynamic complications reported

**Avoid in young children:**

• **Sodium Phosphate (Fleet's):**
  - Avoid <2 years (some say <4 years) [1]
  - Risk: hyperphosphatemia, hypocalcemia, hypokalemia
  - If used in older children: single dose only

**Select enema type:**`,citation:[1,5,6],options:[{label:"Normal saline enema",description:"Safest, first choice",next:"peds-const-saline-enema"},{label:"Mineral oil enema",description:"For hard impaction",next:"peds-const-mineral-oil-enema"},{label:"Milk & molasses enema",description:"Effective but use caution",next:"peds-const-mmm-enema"}],summary:"Saline or mineral oil safest. Avoid phosphate <2-4 years. M&M 88% effective but rare complications."},{id:"peds-const-saline-enema",type:"info",module:3,title:"Normal Saline Enema",body:`**Normal Saline Enema — Technique** [6]

**Dose:** 5-10 mL/kg (max 500 mL)

**Preparation:**
• Warm saline to body temperature
• Use appropriate catheter size (8-12 Fr for children)

**Administration:**
• Position: left lateral decubitus, knees to chest
• Lubricate catheter tip
• Insert 2-4 inches (age-dependent)
• Instill slowly over 5-10 minutes
• Have child retain 5-15 minutes if possible

**Expected response:**
• Bowel movement within 15-30 minutes
• May need to repeat × 2-3 if initial attempt unsuccessful

**Advantages:**
• Safest option—no electrolyte risk
• Can be repeated

**Disadvantages:**
• Less effective than phosphate or M&M enemas
• May require multiple administrations`,citation:[6],next:"peds-const-disimpaction-success",summary:"NS 5-10 mL/kg, warm, left lateral, retain 5-15 min. Safest but may need repeating."},{id:"peds-const-mineral-oil-enema",type:"info",module:3,title:"Mineral Oil Enema",body:`**Mineral Oil Retention Enema — Technique** [6]

**Dose:** 15-30 mL/year of age (max 240 mL)
• Age 2-6 years: ~60 mL (2 oz)
• Age 6-12 years: ~120 mL (4 oz)

**Administration:**
• Position: left lateral decubitus
• Instill slowly
• **Retention enema:** Have child hold for 30-60 minutes
• Follow with saline or warm water enema 1-3 hours later to flush softened stool

**Best for:**
• Very hard, impacted stool
• Lubricates and softens before manual or enema clearance

**Precautions:**
• Avoid in patients at aspiration risk (mineral oil aspiration → lipoid pneumonia)
• Do not give orally in young children or those with swallowing issues
• May cause perianal leakage/irritation`,citation:[6],next:"peds-const-disimpaction-success",summary:"Mineral oil 15-30 mL/year, retain 30-60 min, follow with saline enema. For hard impaction."},{id:"peds-const-mmm-enema",type:"info",module:3,title:"Milk & Molasses Enema",body:`**Milk and Molasses Enema (MME)** [5]

**Preparation:**
• Mix 1:1 ratio of whole milk and molasses
• Warm to body temperature (test on wrist)

**Dose:** 5-6 mL/kg (max 135 mL) [5]

**Mechanism:**
• Osmotically active—draws water into colon
• Softens and stimulates evacuation

**Efficacy:**
• 88% success rate in one ED study [5]
• Comparable to sodium phosphate enemas

**Administration:**
• Left lateral decubitus position
• Instill slowly
• Have child retain 15-30 minutes

**Cautions:**
• Rare reports of hemodynamic compromise (one death reported) [5]
• Use with monitoring in dehydrated or unstable patients
• Avoid if suspected bowel perforation or obstruction

**After successful disimpaction → proceed to maintenance therapy.**`,citation:[5],next:"peds-const-disimpaction-success",summary:"M&M 1:1 ratio, 5-6 mL/kg, 88% success. Rare hemodynamic issues reported."},{id:"peds-const-disimpaction-success",type:"question",module:3,title:"Disimpaction Successful?",body:`**Signs of successful disimpaction:**

✅ Large volume stool output
✅ Resolution of abdominal distention
✅ Soft abdomen on palpation
✅ Empty rectum on re-exam (if performed)
✅ Relief of pain/discomfort
✅ If using PEG: clear/watery stools

**Signs disimpaction incomplete:**

❌ Continued palpable fecal mass
❌ Minimal stool output
❌ Persistent abdominal distention
❌ Ongoing discomfort

**If incomplete:**
• Continue PEG for additional 1-3 days, OR
• Add rectal enema if not yet tried, OR
• Consider admission for supervised disimpaction`,citation:[1],options:[{label:"Disimpaction successful",description:"Proceed to maintenance",next:"peds-const-maintenance"},{label:"Disimpaction incomplete",description:"Additional intervention needed",next:"peds-const-incomplete"}],summary:"Success = large stool output, soft abdomen, empty rectum. If incomplete, continue PEG or add enema."},{id:"peds-const-incomplete",type:"info",module:3,title:"Incomplete Disimpaction",body:`**If oral PEG incomplete after 3-6 days:**
• Add rectal enema (saline or mineral oil)
• May alternate daily enemas × 2-3 days

**If enemas incomplete:**
• Retry PEG at higher dose
• Consider combination approach

**Manual disimpaction:**
• Rarely needed in children
• Reserved for severe impaction with hard stool at anal verge
• Requires sedation/analgesia
• Consult pediatric surgery or GI if needed

**Admission criteria:**
• Severe impaction refractory to ED treatment
• Significant dehydration
• Electrolyte disturbances
• Need for supervised bowel prep (whole-bowel irrigation)
• Concern for organic pathology

**Whole-bowel irrigation (if admitted):**
• PEG-ELS via NG tube: 25 mL/kg/hr (max 1 L/hr)
• Continue until clear rectal effluent
• Requires monitoring for electrolyte shifts`,citation:[1,3],next:"peds-const-maintenance",summary:"Add enema if PEG fails. Manual disimpaction rare. Admit if refractory or unstable."},{id:"peds-const-maintenance",type:"info",module:4,title:"Maintenance Laxative Therapy",body:`**Start maintenance therapy AFTER successful disimpaction.** [1][7]

Maintenance prevents re-impaction and recurrence (very common).

**First-Line: PEG 3350 (MiraLAX)**
• Dose: **0.4-0.8 g/kg/day** (start 0.4, titrate up)
• Max: 17 g/day (one capful)
• Mix in any liquid; give once daily
• Continue minimum **2-3 months**, often 6-12 months [1]

**Alternative: Lactulose**
• Dose: 1-3 mL/kg/day divided BID
• Use if PEG unavailable
• More gas/bloating than PEG

**Goal:** 1-2 soft stools per day, no withholding, no soiling

**Titration:**
• If stools too loose → decrease dose
• If stools still hard or <1/day → increase dose
• Adjust weekly until goal achieved

**Duration:**
• Minimum 2 months of treatment in total, with all symptoms resolved for at least 1 month before stopping
• Taper slowly (reduce by 25% every 2-4 weeks)
• Relapse common if stopped too soon`,citation:[1,7],next:"peds-const-behavioral",summary:"PEG 0.4-0.8 g/kg/day. Continue 2-3+ months. Titrate for 1-2 soft stools/day."},{id:"peds-const-behavioral",type:"info",module:4,title:"Behavioral Interventions",body:`**Toilet Training & Habits:** [1][7]

• **Scheduled toilet sitting:** 5-10 minutes after meals (utilize gastrocolic reflex)
• Use proper positioning: feet flat on stool, knees above hips
• Positive reinforcement—sticker charts, rewards for sitting (not for producing stool)
• Avoid punishment or shaming for accidents

**Dietary Modifications:**

• **Fiber intake:** Age + 5 g/day (e.g., 8-year-old = 13 g/day)
• Fruits, vegetables, whole grains
• **Adequate fluids:** encourage water throughout day
• Limit excessive cow's milk (>24 oz/day associated with constipation)
• Limit constipating foods: bananas, rice, applesauce, toast (BRAT)

**Withholding Behavior:**

• Explain to child that holding stool makes it bigger/harder
• Address fear of pain—reassure stool will be soft with laxatives
• Never force toilet sitting—creates negative association

**Physical Activity:**
• Encourage regular exercise
• Reduces stool transit time`,citation:[1,7],next:"peds-const-disposition-home",summary:"Toilet sit after meals, fiber = age + 5 g, fluids, limit excess milk, positive reinforcement."},{id:"peds-const-disposition-home",type:"info",module:5,title:"Discharge Home",body:`**Discharge criteria:**
• Successful disimpaction (or ongoing outpatient PEG plan)
• Tolerating oral intake
• Family understands maintenance plan
• Follow-up arranged

**Prescriptions:**
• PEG 3350 (MiraLAX): 0.4-0.8 g/kg/day
• Refills for 2-3 months minimum

**Parent education:**
1. This is a chronic condition—expect treatment for months
2. Do NOT stop laxatives when stools normalize—taper slowly
3. Soiling may persist initially—don't punish, it's overflow
4. Call if: no stool × 3 days, severe abdominal pain, vomiting, fever

**Follow-up:**
• PCP within 2-4 weeks
• Peds GI referral if: refractory despite compliance, concern for organic cause, or >6 months without improvement

**Return precautions:**
• Bilious vomiting, severe distention, bloody stool, fever
• Inability to tolerate oral intake
• Worsening despite treatment`,citation:[1],next:void 0,summary:"Discharge with PEG, education, PCP follow-up 2-4 weeks. GI if refractory >6 months."},{id:"peds-const-disposition-refer",type:"info",module:5,title:"Specialist Referral",body:`**Refer to Pediatric GI if:**
• Constipation not responding to 3 months of optimal conventional therapy
• Suspected organic cause requiring further workup
• Need for anorectal manometry or other motility testing
• Consideration of biofeedback therapy
• Severe fecal incontinence despite treatment

**Refer to Pediatric Surgery if:**
• Suspected Hirschsprung disease (for rectal biopsy)
• Bowel obstruction
• Consideration of antegrade continence enema (ACE/Malone) procedure for refractory cases

**Refer to Neurology if:**
• Suspected spinal cord pathology
• Neurogenic bowel

**Urgent admission if:**
• Signs of bowel obstruction or perforation
• Suspected Hirschsprung enterocolitis (fever + distention)
• Severe dehydration
• Electrolyte disturbances from enema complications`,citation:[1],next:void 0,summary:"GI if refractory >6 months. Surgery if Hirschsprung suspected. Admit if obstruction/enterocolitis."}],c=["Initial Assessment","Confirming Impaction","Disimpaction","Maintenance Therapy","Disposition"],d=[{num:1,text:"Tabbers MM, DiLorenzo C, Berger MY, et al. Evaluation and Treatment of Functional Constipation in Infants and Children: Evidence-Based Recommendations From ESPGHAN and NASPGHAN. J Pediatr Gastroenterol Nutr. 2014;58(2):258-274. https://pubmed.ncbi.nlm.nih.gov/24345831/"},{num:2,text:"Nurko S, Zimmerman LA. Evaluation and Treatment of Constipation in Children and Adolescents. Am Fam Physician. 2014;90(2):82-90. https://www.aafp.org/pubs/afp/issues/2014/0715/p82.html"},{num:3,text:"Bekkali NL, van den Berg MM, Dijkgraaf MG, et al. Rectal Fecal Impaction Treatment in Childhood Constipation: Enemas Versus High Doses Oral PEG. Pediatrics. 2009;124(6):e1108-15. https://pubmed.ncbi.nlm.nih.gov/19948614/"},{num:4,text:"Youssef NN, Peters JM, Henderson W, et al. Dose Response of PEG 3350 for the Treatment of Childhood Fecal Impaction. J Pediatr. 2002;141(3):410-4. https://pubmed.ncbi.nlm.nih.gov/12219064/"},{num:5,text:"Hansen SE, Whitehill JL, Goto CS, et al. Safety and efficacy of milk and molasses enemas compared with sodium phosphate enemas for the treatment of constipation in a pediatric emergency department. Pediatr Emerg Care. 2011;27(12):1118-1120. https://pubmed.ncbi.nlm.nih.gov/22134228/"},{num:6,text:"Candy D, Belsey J. Macrogol (polyethylene glycol) laxatives in children with functional constipation and faecal impaction: a systematic review. Arch Dis Child. 2009;94(2):156-160. https://pubmed.ncbi.nlm.nih.gov/19019879/"},{num:7,text:"ESPGHAN and NASPGHAN 2024 Protocol for Paediatric Functional Constipation Treatment Guidelines (Standard Operating Procedure). Eur J Pediatr. 2025. https://pubmed.ncbi.nlm.nih.gov/39904543/"}];export{b as PEDS_CONSTIPATION_NODES,c as PEDS_CONSTIPATION_MODULE_LABELS,a as PEDS_CONSTIPATION_CRITICAL_ACTIONS,d as PEDS_CONSTIPATION_CITATIONS};
