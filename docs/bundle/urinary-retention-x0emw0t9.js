import"./shared-ejajptqh.js";var b=[{text:"Bladder scan to confirm retention (>300 mL)",nodeId:"aur-volume"},{text:"Emergent MRI for cauda equina syndrome",nodeId:"aur-neuro-emergency"},{text:"Coude catheter for BPH after failed standard attempt",nodeId:"aur-failed-cath"},{text:"Start tamsulosin 0.4 mg at time of catheterization",nodeId:"aur-bph-meds"},{text:"Urology consult for failed catheter attempts",nodeId:"aur-urology-consult"},{text:"Monitor for post-obstructive diuresis (>200 mL/hr)",nodeId:"aur-pod-management"},{text:"Replace 50-75% of urine output for POD",nodeId:"aur-pod-fluids"}],a=[{id:"aur-start",type:"info",module:1,title:"Acute Urinary Retention",body:`Inability to voluntarily void urine. Most common urologic emergency in men.

**Immediate actions:**
• Bladder scan to confirm retention (>300 mL)
• Assess for signs of infection (fever, dysuria, pyuria)
• Review medication list for anticholinergics, sympathomimetics, opioids
• Check for neurologic symptoms (saddle anesthesia, leg weakness, fecal incontinence)

**Four categories of causes:**
• **Structural:** BPH (most common, ~50%), stricture, phimosis, tumor
• **Medication/Toxicologic:** Anticholinergics, opioids, alpha-agonists, antihistamines
• **Neurogenic:** Spinal cord injury, cauda equina, diabetic neuropathy, MS
• **Infectious:** UTI, prostatitis, urethritis

Related: [Autonomic Dysreflexia](#/tree/autonomic-dysreflexia)`,images:[{src:"images/urinary-retention/urinary-retention-ultrasound.jpg",alt:"Bladder ultrasound showing trabeculated distended bladder",caption:"Bladder ultrasound: markedly distended bladder with trabeculated wall — indicating chronic outlet obstruction (typically BPH). Bladder scan >300 mL confirms retention. Trabeculation suggests long-standing obstruction. Public domain / CC0."}],citation:[1,2],next:"aur-red-flags",summary:"Bladder scan >300mL confirms retention — assess structural, medication, neurogenic, infectious causes",skippable:!0},{id:"aur-red-flags",type:"question",module:1,title:"Red Flag Assessment",body:`Screen for emergent etiologies that change management:

**Cauda equina syndrome signs:**
• Saddle anesthesia
• Bilateral leg weakness
• Fecal incontinence
• Recent back pain with progressive symptoms

**Sepsis/Pyelonephritis:**
• Fever, tachycardia, hypotension
• Costovertebral angle tenderness

**Trauma:**
• Blood at urethral meatus
• Pelvic fracture
• Perineal hematoma ("butterfly" pattern)`,citation:[1,2],options:[{label:"Neurologic red flags present",description:"Saddle anesthesia, bilateral weakness, fecal incontinence",next:"aur-neuro-emergency",urgency:"critical"},{label:"Urethral trauma suspected",description:"Blood at meatus, pelvic fracture, perineal hematoma",next:"aur-trauma",urgency:"critical"},{label:"Signs of sepsis",description:"Fever + hemodynamic instability",next:"aur-sepsis",urgency:"critical"},{label:"No red flags",description:"Proceed with standard workup",next:"aur-volume"}],summary:"Screen for cauda equina, urethral trauma, and urosepsis before catheterization",safetyLevel:"critical"},{id:"aur-neuro-emergency",type:"result",module:1,title:"Neurologic Emergency",body:`**Cauda equina syndrome suspected.**

**Immediate actions:**
• Place Foley catheter for bladder decompression
• Emergent MRI lumbar spine
• Neurosurgery consult STAT
• Dexamethasone 10 mg IV if malignancy or epidural abscess suspected

Cauda equina is a surgical emergency. Time to decompression correlates with neurologic recovery.

**Note:** Women and children with AUR should have neurologic causes strongly considered - AUR is rare in these populations without underlying pathology.`,recommendation:"Emergent MRI and neurosurgery consult. Foley placement for decompression. Consider IV steroids if malignancy suspected.",confidence:"definitive",citation:[1,2,3]},{id:"aur-trauma",type:"result",module:1,title:"Urethral Trauma",body:`**Do NOT attempt blind urethral catheterization.**

Signs of urethral injury:
• Blood at urethral meatus
• High-riding prostate on rectal exam
• Perineal ecchymosis
• Pelvic fracture mechanism

**Management:**
• Retrograde urethrogram (RUG) to assess integrity
• If RUG shows disruption: suprapubic catheter by urology
• If RUG normal: gentle Foley attempt may proceed

Urology consult emergently.`,recommendation:"Retrograde urethrogram before any catheter attempt. Urology consult for suprapubic catheter if urethral disruption confirmed.",confidence:"definitive",citation:[1,4]},{id:"aur-sepsis",type:"result",module:1,title:"Urosepsis",body:`**Obstructed infected system = emergent decompression.**

**Immediate actions:**
• Place Foley catheter immediately
• Blood cultures x 2
• Urinalysis and urine culture
• IV fluid resuscitation (30 mL/kg crystalloid)
• Broad-spectrum antibiotics within 1 hour

**Empiric antibiotics:**
• [Ceftriaxone](#/drug/ceftriaxone/uti) 2g IV OR
• [Piperacillin-Tazobactam](#/drug/piperacillin-tazobactam/sepsis) 4.5g IV if high-risk

Admit to ICU if persistent hypotension. Urology consult for source control if upper tract obstruction (hydronephrosis).`,recommendation:"Immediate Foley catheter, blood cultures, IV antibiotics, fluid resuscitation. ICU admission if hemodynamically unstable.",confidence:"definitive",citation:[1,5],treatment:{firstLine:{drug:"Ceftriaxone",dose:"2g",route:"IV",frequency:"Daily",duration:"Until culture-directed therapy",notes:"First-line for community-acquired urosepsis"},alternative:{drug:"Piperacillin-Tazobactam",dose:"4.5g",route:"IV",frequency:"q6h",duration:"Until culture-directed therapy",notes:"For healthcare-associated or high-risk patients"},monitoring:"Lactate trending, urine output, hemodynamics. Repeat cultures if persistent fever."}},{id:"aur-volume",type:"question",module:1,title:"Bladder Volume",body:`Perform **bedside bladder ultrasound** to assess volume.

Bladder volume = (Height x Width x Depth) x 0.75

Most modern bladder scanners calculate this automatically.

**Interpretation:**
• <300 mL: Not true retention - consider other diagnoses
• 300-1000 mL: Typical acute retention
• >1000 mL: High volume - increased risk of post-obstructive diuresis`,citation:[1,2],options:[{label:"<300 mL",description:"Not true retention",next:"aur-not-retention"},{label:"300-1000 mL",description:"Standard acute retention",next:"aur-cath-technique"},{label:">1000 mL",description:"High volume - POD risk",next:"aur-high-volume"}],summary:"Bedside bladder US: <300mL = not retention, 300-1000mL = standard, >1000mL = high volume/POD risk"},{id:"aur-not-retention",type:"result",module:1,title:"Not True Retention",body:`Bladder volume <300 mL suggests alternative diagnosis.

**Consider:**
• UTI/cystitis with urinary urgency
• Prostatitis
• Pelvic pain syndromes
• Psychogenic urinary hesitancy

**Workup:**
• Urinalysis
• Prostate exam
• Abdominal/pelvic imaging if indicated

Treat underlying cause.`,recommendation:"Not true urinary retention. Evaluate for alternative diagnoses (UTI, prostatitis, pelvic pathology).",confidence:"recommended",citation:[1]},{id:"aur-high-volume",type:"info",module:1,title:"High Volume Retention",body:`Volume >1000 mL increases risk of:
• **Post-obstructive diuresis (POD)**
• Acute kidney injury (if chronic retention)
• Hematuria ex vacuo

**Labs to obtain:**
• BMP (creatinine, electrolytes)
• Urinalysis

**Note on drainage:** Rapid vs gradual drainage is equivalent. Evidence does NOT support clamping at 200-500 mL intervals. Complete drainage is safe and does not increase complications. [6]`,citation:[1,6],next:"aur-cath-technique",summary:">1000mL increases POD risk — get BMP, UA; rapid drainage is safe, no need to clamp"},{id:"aur-cath-technique",type:"question",module:2,title:"Catheter Selection",body:`**Standard Foley catheter technique:**
1. Position patient supine
2. Sterile prep and drape
3. Liberal lubrication (lidocaine jelly preferred)
4. In uncircumcised men: retract foreskin, replace AFTER insertion
5. Insert to hub before inflating balloon
6. Inflate balloon with 10 mL sterile water
7. Gently withdraw until resistance felt

**Catheter sizing:**
• Standard: 16-18 Fr (most adults)
• Hematuria: Consider 20-22 Fr (for clots)
• Stricture: Start small (14 Fr)

**Coude tip:** Curved tip navigates prostatic urethra. Consider first-line in older men with suspected BPH.`,citation:[1,2,7],options:[{label:"Standard Foley successful",description:"Catheter placed without difficulty",next:"aur-post-cath"},{label:"Standard Foley failed",description:"Unable to pass catheter",next:"aur-failed-cath"}],summary:"16-18Fr standard, coude first-line in older men with BPH, insert to hub before inflating balloon"},{id:"aur-post-cath",type:"question",module:2,title:"Post-Catheterization",body:`Document initial drained volume.

**Assess for hematuria ex vacuo:**
Brief, self-limited hematuria after rapid decompression is common and benign. Usually resolves within hours.

**Labs to send:**
• Urinalysis and culture
• BMP (especially if high volume or suspected chronic retention)

**Output monitoring:**
Post-obstructive diuresis = >200 mL/hr for 2+ consecutive hours OR >3000 mL in 24 hours.`,citation:[1,8],options:[{label:"Output <200 mL/hr",description:"No post-obstructive diuresis",next:"aur-bph-meds"},{label:"Output >200 mL/hr x 2+ hours",description:"Post-obstructive diuresis present",next:"aur-pod-management",urgency:"urgent"}],summary:"Document initial volume, send UA/BMP, monitor output for POD (>200mL/hr x2h or >3L/24h)"},{id:"aur-failed-cath",type:"question",module:3,title:"Failed Catheterization",body:`**First attempt failed - troubleshooting:**

**Try Coude catheter:**
Curved tip (15-30 degree angle) navigates elevated bladder neck in BPH. Ensure curve points UP (toward ceiling) during insertion.

**Other techniques:**
• Additional lubrication
• Lidocaine jelly intraurethral (2% lidocaine, 10-20 mL, wait 5 min)
• Larger catheter (sometimes passes easier)
• Smaller catheter over guide wire (Seldinger technique)

**Common failure points:**
• False passage (most common)
• BPH obstruction at prostatic urethra
• Urethral stricture`,citation:[1,7],options:[{label:"Coude catheter successful",description:"Second attempt with coude tip worked",next:"aur-post-cath"},{label:"Still unable to pass",description:"Multiple attempts failed",next:"aur-urology-consult",urgency:"urgent"}],summary:"Try coude tip (curve UP), extra lidocaine jelly, larger or smaller catheter, Seldinger technique"},{id:"aur-urology-consult",type:"question",module:3,title:"Urology Consult",body:`**Consult urology for:**
• Failed standard and coude catheter attempts
• Suspected urethral stricture or false passage
• Known complex urologic history

**Urology options:**
• **Flexible cystoscopy** with guidewire-assisted catheter placement
• **Suprapubic catheter** if urethral route not possible

**Suprapubic catheter indications:**
• Urethral stricture not amenable to dilation
• Urethral trauma
• Multiple failed urethral attempts

**While awaiting urology:**
• Pain management
• Avoid further blind attempts (risk of false passage, bleeding)`,citation:[1,7],options:[{label:"Cystoscopy-assisted catheter successful",description:"Urology placed catheter via scope",next:"aur-post-cath"},{label:"Suprapubic catheter placed",description:"Suprapubic access required",next:"aur-suprapubic"}],summary:"Urology for cystoscopy-guided placement or suprapubic catheter — avoid further blind attempts"},{id:"aur-suprapubic",type:"result",module:3,title:"Suprapubic Catheter",body:`**Post-suprapubic catheter care:**

• Keep dressing clean and dry
• May shower after 24-48 hours (no baths)
• Monitor for signs of infection at insertion site
• Urology follow-up in 1-2 weeks for evaluation of underlying cause

**Advantages of suprapubic route:**
• Avoids urethral trauma
• Easier hygiene
• Can trial voiding by clamping (while leaving catheter in place)

**Complications to monitor:**
• Bowel perforation (rare)
• Bleeding
• Catheter dislodgement

Start [Tamsulosin](#/drug/tamsulosin/urinary retention) now for TWOC optimization.`,recommendation:"Suprapubic catheter care instructions. Start tamsulosin for TWOC optimization. Urology follow-up in 1-2 weeks.",confidence:"recommended",citation:[1,7],treatment:{firstLine:{drug:"Tamsulosin",dose:"0.4 mg",route:"PO",frequency:"Daily",duration:"Until TWOC and urology follow-up",notes:"Take 30 min after same meal daily. Improves TWOC success."},monitoring:"Site inspection for infection. Urine output monitoring. Follow-up with urology."}},{id:"aur-pod-management",type:"info",module:4,title:"Post-Obstructive Diuresis",body:`**Definition:** Urine output >200 mL/hr for 2+ consecutive hours OR >3 L in 24 hours.

**Types:**
• **Physiologic POD:** Self-limiting (~24 hours), excretion of retained fluid/solutes
• **Pathologic POD:** Persists >48 hours, tubular dysfunction, requires intervention

**Risk factors:**
• Bilateral obstruction (or unilateral with solitary kidney)
• Chronic retention with elevated creatinine
• CHF, edema (excess fluid to mobilize)

**Monitoring:**
• Urine output q2h
• Vital signs q6-8h
• BMP q12-24h (Na, K, Mg, Phos)
• Spot urine Na if uncertain type (>40 mEq/L suggests salt-wasting)`,citation:[6,8],next:"aur-pod-fluids",summary:"UOP >200mL/hr x2h — physiologic (self-limited ~24h) vs pathologic (>48h); monitor BMP q12-24h",safetyLevel:"warning"},{id:"aur-pod-fluids",type:"result",module:4,title:"POD Fluid Management",body:`**Fluid replacement strategy:**

**General principle:** Replace 50-75% of prior hour urine output.
• Do NOT match 100% - this perpetuates diuresis
• Use 0.45% NS (half-normal saline) for IV replacement
• Encourage oral fluids if patient can drink

**Example:**
If UOP was 400 mL in last hour, give 200-300 mL NS over next hour.

**When diuresis slows (<200 mL/hr):**
• Reduce replacement to 50% of output
• Then transition to maintenance fluids (80-100 mL/hr)

**Electrolyte replacement:**
• Monitor and replace K+, Mg, phosphorus as needed

**Admission criteria:**
• POD with electrolyte abnormalities
• AKI (elevated creatinine)
• Hemodynamic instability
• Unable to maintain oral intake

Refractory diuresis >48 hours warrants nephrology and/or ICU involvement.`,recommendation:"Admit for POD monitoring. Replace 50-75% of urine output. Check electrolytes q12-24h. Nephrology consult if refractory >48h.",confidence:"recommended",citation:[6,8],treatment:{firstLine:{drug:"0.45% NS (Half-Normal Saline)",dose:"50-75% of hourly urine output",route:"IV",frequency:"Hourly based on UOP",duration:"Until diuresis resolves",notes:"Do not match 100% - perpetuates diuresis"},monitoring:"UOP q2h. Vitals q6-8h. BMP with Mg/Phos q12-24h. Daily weights."}},{id:"aur-bph-meds",type:"info",module:5,title:"BPH Medications",body:`**Alpha-blockers (first-line for AUR from BPH):**

[Tamsulosin](#/drug/tamsulosin/urinary retention) 0.4 mg PO daily
• Onset: 4-8 hours (some immediate effect)
• Selective for alpha-1A receptors (prostate-specific)
• Less orthostatic hypotension than non-selective agents
• Start AT TIME OF CATHETERIZATION - improves TWOC success
• Continue for at least 3-7 days before TWOC attempt

**Evidence:**
Alpha-blockers increase TWOC success from ~26% to ~48% (OR 2.47) [9]

**5-Alpha Reductase Inhibitors (adjunct):**
[Finasteride](#/drug/finasteride/bph) 5 mg daily
• Shrinks prostate over 3-6 months
• NOT helpful acutely - effect takes months
• May be started by urology for long-term management

**Common medication causes of AUR to discontinue if possible:**
Anticholinergics, antihistamines, decongestants, opioids, TCAs`,citation:[1,9,10],next:"aur-twoc",summary:"Tamsulosin 0.4mg at catheterization — improves TWOC success from 26% to 48%, onset 4-8h"},{id:"aur-twoc",type:"info",module:5,title:"Trial Without Catheter (TWOC)",body:`**TWOC = removing catheter and assessing ability to void**

**Timing:**
• Optimal: After 3-7 days of alpha-blocker therapy
• Early TWOC (3 days) has similar success to late (7 days)
• Longer catheterization (7 days) has more complications (UTI, leakage)

**TWOC success factors:**
• Younger age (<70)
• Lower retention volume (<1000 mL)
• Identifiable precipitant (medication, constipation)
• Alpha-blocker pretreatment

**TWOC failure predictors:**
• Age >70
• Retention volume >1000 mL
• Prostate volume >40 mL
• Previous AUR episode

**Procedure:**
1. Patient takes morning alpha-blocker
2. Remove catheter in AM
3. Have patient void when urge develops
4. Post-void residual (PVR) via bladder scan
5. Success = void >150 mL with PVR <100 mL`,citation:[9,10],next:"aur-causes",summary:"TWOC optimal after 3-7 days of alpha-blocker — success = void >150mL with PVR <100mL",skippable:!0},{id:"aur-causes",type:"question",module:5,title:"Etiology Assessment",body:`**Determine underlying cause for follow-up planning:**

**BPH (most common in men >50):**
• Gradual onset of LUTS (frequency, weak stream, nocturia)
• History of urinary hesitancy

**Medication-induced:**
• Recent start of anticholinergic, opioid, decongestant, antihistamine
• Often precipitates in patient with underlying BPH

**Neurogenic:**
• Diabetic neuropathy
• Multiple sclerosis
• Prior spinal cord injury or surgery

**Infectious:**
• Prostatitis, UTI

**Malignancy (less common):**
• Prostate cancer
• Bladder cancer
• New pelvic mass`,citation:[1,2],options:[{label:"BPH / Medication-induced",description:"Most common - outpatient management",next:"aur-discharge-bph"},{label:"Neurogenic / Complex etiology",description:"Needs specialist evaluation",next:"aur-complex"},{label:"Concern for malignancy",description:"Red flags present",next:"aur-malignancy",urgency:"urgent"}],summary:"Determine BPH, medication-induced, neurogenic, infectious, or malignant cause for follow-up planning"},{id:"aur-discharge-bph",type:"result",module:5,title:"Discharge - BPH / Medication-Induced",body:`**Discharge with Foley catheter in place:**

**Medications:**
• [Tamsulosin](#/drug/tamsulosin/urinary retention) 0.4 mg PO daily (30 min after same meal daily)

**Catheter leg bag instructions:**
• Empty when half to two-thirds full
• Keep bag below bladder level at all times
• Night drainage bag for sleeping
• Clean connection site with alcohol when switching bags
• Increase fluid intake to prevent blockage

**Return precautions:**
• Fever, chills
• No urine draining
• Significant hematuria with clots
• Severe pain not relieved by medications
• Catheter falls out (return to ED)

**Follow-up:**
• Urology in 3-7 days for TWOC attempt
• If precipitating medication identified: discontinue if possible
• Treat constipation if contributing

**Recurrence:**
~50% of first-time AUR will recur within 1 year. Urology will discuss definitive options (TURP, prostate procedures).`,recommendation:"Discharge with Foley. Tamsulosin 0.4 mg daily. Urology follow-up in 3-7 days for TWOC. Return if fever, no drainage, or severe symptoms.",confidence:"definitive",citation:[1,9,10],treatment:{firstLine:{drug:"Tamsulosin",dose:"0.4 mg",route:"PO",frequency:"Daily",duration:"Continue until TWOC and urology follow-up",notes:"Take 30 minutes after same meal daily. Start in ED."},monitoring:"Return if fever, no urine drainage, severe pain, or catheter dislodgement."}},{id:"aur-complex",type:"result",module:5,title:"Complex / Neurogenic Etiology",body:`**Requires specialist evaluation:**

**Neurogenic bladder workup:**
• Urology referral for urodynamic studies
• Neurology evaluation if not already established
• Consider EMG, MRI if etiology unclear

**Management:**
• May need long-term catheterization (indwelling or intermittent self-cath)
• Anticholinergics for overactive bladder component (paradoxical - specialist decision)
• Botox injections to bladder (urologist)

**In ED:**
• Place Foley catheter
• Start tamsulosin (still may help)
• Arrange close urology follow-up

**If diabetic neuropathy:**
• Emphasize glycemic control
• May benefit from intermittent self-catheterization training`,recommendation:"Foley placement, tamsulosin, urology referral for urodynamics. Neurology evaluation if not established.",confidence:"recommended",citation:[1,2],treatment:{firstLine:{drug:"Tamsulosin",dose:"0.4 mg",route:"PO",frequency:"Daily",duration:"Until specialist evaluation",notes:"May still improve symptoms even in neurogenic causes"},monitoring:"Close urology follow-up. Neurology evaluation. Glycemic control if diabetic."}},{id:"aur-malignancy",type:"result",module:5,title:"Concern for Malignancy",body:`**Red flags suggesting malignancy:**
• Weight loss, night sweats, bone pain
• Hard, nodular prostate on DRE
• Gross hematuria (especially painless)
• Rapidly progressive symptoms
• Known history of GU malignancy

**ED workup:**
• BMP, CBC
• PSA (if not recently checked - note: catheterization may falsely elevate)
• CT abdomen/pelvis with contrast if gross hematuria or palpable mass

**Disposition:**
• Place Foley catheter
• **Urgent** urology referral (not routine)
• Consider admission if:
  - Significant hematuria requiring irrigation
  - Spinal cord compression concern
  - Severe pain requiring IV analgesia

Most can be discharged with expedited outpatient oncology/urology follow-up.`,recommendation:"Foley placement. Labs including PSA. Imaging if indicated. URGENT urology referral. Consider admission for complications.",confidence:"recommended",citation:[1,2],treatment:{firstLine:{drug:"Tamsulosin",dose:"0.4 mg",route:"PO",frequency:"Daily",duration:"Until urology evaluation",notes:"Still appropriate pending malignancy workup"},monitoring:"Urgent urology follow-up within 1 week. Expedited imaging and oncology referral as indicated."}}],c=a.length,d=["Assessment","Catheterization","Failed Catheterization","Post-Obstructive Diuresis","Medications & Disposition"],e=[{num:1,text:"Gelber J, Bhatt A. Management of Acute Urinary Retention in the Emergency Department. Emerg Med Pract. 2021;23(3):1-28."},{num:2,text:"Marshall JR, et al. Acute urinary retention in men: epidemiology, etiology and management. Postgrad Med J. 2019;95(1123):301-306."},{num:3,text:"Gitelman A, et al. Cauda equina syndrome: a comprehensive review. Am J Emerg Med. 2017;35(11):1743-1751."},{num:4,text:"Chapple C, et al. Lower urinary tract symptoms revisited: a broader clinical perspective. Eur Urol. 2008;54(3):563-569."},{num:5,text:"Wagenlehner FM, et al. Diagnosis and management for urosepsis. Int J Urol. 2013;20(10):963-970."},{num:6,text:"Boettcher S, et al. Urinary retention: rapid drainage or gradual drainage to avoid complications? A systematic review. Ann Emerg Med. 2013;61(5):523-528."},{num:7,text:"Davis NF, et al. Suprapubic versus transurethral bladder catheterization in emergency department patients. Acad Emerg Med. 2018;25(9):983-989."},{num:8,text:"Bhutia KL, Suri A. Post-obstructive diuresis: pathophysiology and management. Indian J Urol. 2019;35(4):265-270."},{num:9,text:"Fitzpatrick JM, et al. Management of acute urinary retention: a worldwide survey of 6074 men with benign prostatic hyperplasia. BJU Int. 2012;109(1):88-95."},{num:10,text:"McNeill SA, et al. Alfuzosin once daily facilitates return to voiding in patients in acute urinary retention. J Urol. 2004;171(6 Pt 1):2316-2320."}],f=["Rapid vs gradual bladder drainage is equivalent - no need to clamp at 200-500 mL intervals. Complete drainage is safe.","Start tamsulosin AT TIME OF CATHETERIZATION - do not wait. Improves TWOC success from 26% to 48%.","Coude catheter should be considered first-line in older men with suspected BPH - curved tip navigates prostatic urethra.","Post-obstructive diuresis = >200 mL/hr for 2+ hours. Replace 50-75% of output - do NOT match 100% (perpetuates diuresis).","TWOC optimal timing: 3-7 days after starting alpha-blocker. Early TWOC (3 days) has similar success to late (7 days).","Women and children with AUR are rare - strongly consider neurogenic causes (cauda equina, spinal cord pathology).","In uncircumcised men: ALWAYS reduce foreskin after catheter placement to prevent paraphimosis."];export{c as URINARY_RETENTION_NODE_COUNT,a as URINARY_RETENTION_NODES,d as URINARY_RETENTION_MODULE_LABELS,b as URINARY_RETENTION_CRITICAL_ACTIONS,f as URINARY_RETENTION_CLINICAL_NOTES,e as URINARY_RETENTION_CITATIONS};
