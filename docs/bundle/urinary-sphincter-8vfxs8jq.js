import"./shared-wxh6z97e.js";var a=[{id:"sphincter-start",type:"info",module:1,title:"Urinary Sphincter Emergencies",body:`**Urinary sphincter dysfunction** presents as either retention or incontinence. Both can signal life-threatening neurologic emergencies.

**Key Principle:** Bladder dysfunction + back pain + leg symptoms = cauda equina until proven otherwise.

**Normal voiding requires:**
- Intact detrusor muscle contraction (parasympathetic S2-S4)
- Coordinated sphincter relaxation (somatic S2-S4)
- Patent urethra
- Intact cortical inhibition

**Two main presentations:**
- **Retention:** Cannot empty bladder (obstructive or neurogenic)
- **Incontinence:** Cannot control voiding (overflow, urge, or neurogenic)

[IPSS Calculator](#/calculator/ipss) - quantify symptom severity in stable patients.`,citation:[1,2],calculatorLinks:[{id:"ipss",label:"IPSS (Prostate Symptom Score)"},{id:"cauda-equina-red-flags",label:"Cauda Equina Red Flags"}],next:"sphincter-presentation-type",summary:"Bladder dysfunction + back pain + leg symptoms = cauda equina until proven otherwise"},{id:"sphincter-presentation-type",type:"question",module:1,title:"Chief Complaint",body:`**Determine the primary presentation:**

**Retention (cannot void):**
- Suprapubic pain/fullness
- Urge to void but unable
- Dribbling without complete emptying
- No urine output despite adequate intake

**Incontinence (loss of control):**
- Urge incontinence - sudden uncontrollable need
- Overflow incontinence - constant dribbling
- Functional incontinence - unable to reach toilet
- Total incontinence - continuous leakage

**Mixed presentation:**
- Retention with overflow dribbling
- New incontinence after failed voiding attempts`,citation:[1,2],options:[{label:"Acute Retention",description:"Cannot void, suprapubic fullness",next:"sphincter-retention-neuro"},{label:"New Onset Incontinence",description:"Loss of bladder control",next:"sphincter-incontinence-type"},{label:"Mixed / Overflow",description:"Retention with dribbling",next:"sphincter-retention-neuro"}],summary:"Determine retention vs incontinence vs mixed — retention with overflow dribbling is common overlap"},{id:"sphincter-incontinence-type",type:"question",module:1,title:"Incontinence Classification",body:`**Types of urinary incontinence:**

**Overflow incontinence:**
- Bladder overdistention with passive leakage
- Often neurogenic or obstructive
- Palpable bladder, high PVR

**Urge incontinence:**
- Sudden, intense urge followed by involuntary loss
- Detrusor overactivity
- Often idiopathic, UTI, or neurologic

**Stress incontinence:**
- Leakage with cough, sneeze, exertion
- Pelvic floor weakness
- NOT typically an ED emergency

**Neurogenic incontinence:**
- Associated neurologic symptoms
- Bladder + bowel dysfunction
- Back pain, leg weakness, sensory changes

**PVR Interpretation**`,citation:[1,3],calculatorLinks:[{id:"pvr-interpretation",label:"Post-Void Residual Guide"}],options:[{label:"Overflow with high PVR",description:"Palpable bladder, constant dribbling",next:"sphincter-retention-neuro"},{label:"Urge without neurologic signs",description:"Sudden urge, no back pain or weakness",next:"sphincter-urge-workup"},{label:"Neurologic signs present",description:"Back pain, weakness, saddle anesthesia, bowel changes",next:"sphincter-cauda-equina",urgency:"critical"}],summary:"Overflow (high PVR), urge (detrusor overactivity), neurogenic (back pain, weakness, bowel changes)"},{id:"sphincter-retention-neuro",type:"question",module:2,title:"Neurologic Red Flags",body:`**Screen for emergent neurogenic causes FIRST:**

**Cauda equina syndrome (CES):**
- Saddle anesthesia (perineum, inner thighs)
- Bilateral leg weakness or numbness
- New bowel incontinence or constipation
- Back pain (often severe, recent onset)
- Bilateral sciatica

**Spinal cord compression:**
- Sensory level on exam
- Upper motor neuron signs below lesion
- History of malignancy

**Conus medullaris syndrome:**
- More symmetric, sudden onset
- Mixed UMN/LMN signs
- Early bowel/bladder dysfunction

**Cauda Equina Red Flags**`,citation:[2,3,4],calculatorLinks:[{id:"cauda-equina-red-flags",label:"Cauda Equina Checklist"}],options:[{label:"Neurologic red flags present",description:"Saddle anesthesia, bilateral symptoms, bowel changes",next:"sphincter-cauda-equina",urgency:"critical"},{label:"No neurologic red flags",description:"Isolated retention without neuro symptoms",next:"sphincter-etiology"}],summary:"Saddle anesthesia, bilateral leg weakness, bowel incontinence, severe back pain = emergent MRI",safetyLevel:"critical"},{id:"sphincter-etiology",type:"question",module:2,title:"Non-Neurogenic Etiologies",body:`**Common causes of acute urinary retention:**

**Obstructive (most common in men):**
- BPH - gradual LUTS, nocturia, weak stream
- Urethral stricture - history of STI, trauma, instrumentation
- Prostate cancer - hard nodular prostate on DRE
- Bladder neck obstruction

**Medication-induced:**
- Anticholinergics (antihistamines, TCAs, antipsychotics)
- Opioids (common post-operative)
- Alpha-agonists (decongestants)
- Benzodiazepines
- Anesthesia (post-procedural)

**Infectious:**
- Acute prostatitis - fever, tender prostate
- Severe UTI
- Genital herpes (sacral radiculitis)

**Post-operative:**
- Especially after pelvic/spinal surgery
- Often multifactorial (anesthesia + opioids + positioning)

**Medication Reference**`,citation:[1,5],calculatorLinks:[{id:"retention-meds",label:"Medication-Induced Retention"}],options:[{label:"BPH likely",description:"Older male, LUTS history, enlarged prostate",next:"sphincter-evaluation"},{label:"Medication-induced",description:"Recent medication change or post-procedural",next:"sphincter-evaluation"},{label:"Infectious cause",description:"Fever, dysuria, tender prostate",next:"sphincter-infection"},{label:"Post-operative",description:"Within 24-72h of surgery",next:"sphincter-postop"}],summary:"BPH most common in men >50; check medication list (anticholinergics, opioids); infectious and post-op causes"},{id:"sphincter-infection",type:"info",module:2,title:"Infectious Causes",body:`**Acute bacterial prostatitis:**
- Fever, chills, perineal pain
- Exquisitely tender, boggy prostate on DRE
- Do NOT massage prostate (bacteremia risk)
- UA: pyuria, bacteriuria
- Treatment: fluoroquinolone or TMP-SMX x 4-6 weeks

**Severe UTI with retention:**
- Inflammation may cause transient obstruction
- Catheterize AND treat infection

**Genital herpes (HSV):**
- Sacral radiculitis causing urinary retention
- Often with genital lesions, but not always
- Consider in young patients without other cause
- May need catheter until lesions resolve

**Periurethral abscess:**
- Severe perineal pain, fluctuance
- Surgical drainage required`,citation:[1,5],treatment:{firstLine:{drug:"Ciprofloxacin",dose:"500 mg",route:"PO",frequency:"BID",duration:"4-6 weeks for prostatitis",notes:"Fluoroquinolones achieve good prostatic penetration"},alternative:{drug:"TMP-SMX DS",dose:"160/800 mg",route:"PO",frequency:"BID",duration:"4-6 weeks for prostatitis",notes:"Alternative if fluoroquinolone contraindicated"},monitoring:"Culture-directed therapy. Urology follow-up. Repeat UA in 2-4 weeks."},next:"sphincter-evaluation",summary:"Prostatitis: do NOT massage prostate (bacteremia); HSV sacral radiculitis causes retention in young patients"},{id:"sphincter-postop",type:"info",module:2,title:"Post-Operative Retention",body:`**Post-operative urinary retention (POUR):**

Incidence: 5-70% depending on procedure type.

**Risk factors:**
- Age >60
- Male sex
- Pre-existing BPH/LUTS
- Pelvic/anorectal surgery
- Spinal anesthesia (especially with morphine)
- Opioid use
- Large volume IV fluids
- Duration of surgery >2 hours

**Management:**
1. Bladder scan - confirm >300-400 mL
2. Single in-out catheterization often sufficient
3. If persistent: Foley catheter x 24-48h
4. Start tamsulosin if BPH history
5. Minimize opioids, discontinue anticholinergics

**When to worry:**
- Persistent >48h despite catheter
- Neurologic symptoms (rule out epidural hematoma if spinal surgery)
- Associated abdominal distension (ileus)`,citation:[1,6],next:"sphincter-evaluation",summary:"5-70% incidence post-op; single in-out cath often sufficient — worry if >48h or neurologic symptoms",skippable:!0},{id:"sphincter-evaluation",type:"info",module:3,title:"ED Evaluation",body:`**History:**
- Duration and onset of symptoms
- Associated pain, fever, neurologic symptoms
- Medication list (anticholinergics, opioids, alpha-agonists)
- Surgical history (especially pelvic, spinal)
- Prior episodes of retention
- Baseline urinary function (LUTS, nocturia)

**Physical exam:**
- Abdomen: palpable bladder, suprapubic tenderness
- GU: urethral meatus (blood, discharge), phimosis
- Rectal: prostate size, tenderness, nodularity, tone
- Neurologic: perineal sensation, anal wink, leg strength/sensation

**Bedside testing:**
- Bladder ultrasound (PVR) - most important
- Urinalysis

**Labs if indicated:**
- BMP (if high-volume retention or AKI concern)
- PSA (not emergent, discuss with urology)
- CBC, blood cultures if septic

**PVR Interpretation**`,citation:[1,2],calculatorLinks:[{id:"pvr-interpretation",label:"PVR Interpretation"}],next:"sphincter-neuro-exam",summary:"Medication list, prostate exam, perineal sensation, anal wink — bladder US (PVR) is most important test"},{id:"sphincter-neuro-exam",type:"info",module:3,title:"Neurologic Examination",body:`**Focused neuro exam for bladder dysfunction:**

**Sensory:**
- Perineal/saddle sensation (S2-S4)
- Perianal sensation
- Lower extremity dermatomes

**Motor:**
- Bilateral leg strength (hip flexion, knee extension, ankle dorsiflexion)
- Toe walking and heel walking

**Reflexes:**
- Patellar (L3-L4)
- Achilles (S1-S2)
- Bulbocavernosus reflex (S2-S4): squeeze glans/clitoris, feel anal sphincter contract
- Anal wink (S2-S4): stroke perianal skin, observe sphincter contraction

**Absent bulbocavernosus + absent anal wink = sacral nerve dysfunction**

**Rectal exam:**
- Anal tone (decreased in cauda equina)
- Voluntary squeeze
- Prostate assessment

**Imaging indications:**
- Any neurologic findings: emergent MRI lumbar spine
- Post-traumatic: CT first, then MRI
- History of malignancy: MRI whole spine`,citation:[2,4],next:"sphincter-pvr",summary:"Absent bulbocavernosus + absent anal wink = sacral nerve dysfunction — any findings trigger emergent MRI"},{id:"sphincter-pvr",type:"question",module:3,title:"Post-Void Residual",body:`**Post-void residual (PVR) measurement:**

Perform bedside bladder ultrasound.

**Interpretation:**
- **<50 mL:** Normal
- **50-100 mL:** Equivocal, repeat if symptomatic
- **100-200 mL:** Elevated, suggests incomplete emptying
- **200-300 mL:** Significant retention, needs intervention
- **>300 mL:** Definite retention, catheterize
- **>1000 mL:** High volume, monitor for post-obstructive diuresis

**If unable to void at all:**
PVR = total bladder volume

**Note:** In overflow incontinence, patient may void small amounts frequently but PVR remains elevated (>200 mL).

**PVR Interpretation Guide**`,citation:[1,2],calculatorLinks:[{id:"pvr-interpretation",label:"PVR Guide"}],options:[{label:"PVR <100 mL",description:"Normal emptying, reassess symptoms",next:"sphincter-low-pvr"},{label:"PVR 100-300 mL",description:"Incomplete emptying",next:"sphincter-cath-technique"},{label:"PVR >300 mL",description:"Definite retention - catheterize",next:"sphincter-cath-technique"},{label:"PVR >1000 mL",description:"High volume - POD risk",next:"sphincter-high-volume",urgency:"urgent"}],summary:"PVR <50mL normal; >300mL = catheterize; >1000mL = high volume with POD risk"},{id:"sphincter-low-pvr",type:"info",module:3,title:"Low PVR - Reassess",body:`**PVR <100 mL suggests adequate emptying.**

If patient still symptomatic, consider:

**Urinary urgency without retention:**
- UTI/cystitis
- Overactive bladder
- Interstitial cystitis
- Bladder tumor (rare)

**Incomplete emptying sensation:**
- May be false sensation with prostatitis
- Psychogenic

**Workup:**
- Urinalysis and culture
- If hematuria: consider CT urogram, cystoscopy referral

**Disposition:**
- Treat underlying cause (UTI, etc.)
- Urology referral if persistent symptoms
- No catheter needed if PVR normal`,recommendation:"PVR normal. Treat underlying cause. Urology follow-up if symptoms persist.",confidence:"recommended",citation:[1]},{id:"sphincter-high-volume",type:"info",module:3,title:"High-Volume Retention",body:`**PVR >1000 mL - increased risk of complications:**

**Obtain labs:**
- BMP (creatinine often elevated in chronic retention)
- UA and culture

**Complications to monitor:**

**Post-obstructive diuresis (POD):**
- Definition: >200 mL/hr x 2+ hours OR >3L in 24h
- Risk factors: bilateral obstruction, AKI, CHF
- Management: replace 50-75% of output (NOT 100%)

**Hematuria ex vacuo:**
- Brief bleeding after rapid decompression
- Usually self-limited
- Does NOT require clamping

**Myth debunked:** Rapid drainage is safe. No evidence supports clamping at intervals. Complete drainage does NOT increase complications. [7]`,citation:[1,7],next:"sphincter-cath-technique",summary:">1000mL: get BMP, monitor for POD (>200mL/hr); complete drainage is safe — clamping myth debunked"},{id:"sphincter-cath-technique",type:"info",module:4,title:"Catheterization Technique",body:`**Standard Foley catheter insertion:**

**Sizing:**
- Standard adult: 16-18 Fr
- Hematuria with clots: 20-22 Fr
- Suspected stricture: 14 Fr

**Coude tip catheter:**
Curved tip (15-30 degrees) navigates elevated bladder neck.
Recommended first-line in older men with suspected BPH.
Ensure curve points UP (toward ceiling).

**Technique:**
1. Sterile prep and drape
2. Liberal lubrication (lidocaine jelly 2%, 10-20 mL, wait 5 min)
3. In uncircumcised men: retract foreskin, REPLACE after insertion
4. Insert to hub before inflating balloon
5. Inflate balloon with 10 mL sterile water
6. Gently withdraw until resistance

**Catheter Sizing Guide**`,citation:[1,8],calculatorLinks:[{id:"catheter-sizing",label:"Catheter Sizing Guide"}],next:"sphincter-cath-result",summary:"Coude first-line in older men (curve UP); 16-18Fr standard; lidocaine jelly 2% 10-20mL, wait 5min"},{id:"sphincter-cath-result",type:"question",module:4,title:"Catheterization Result",body:`**Assess catheterization success:**

**Successful catheterization:**
- Urine drains immediately
- Patient experiences relief
- Document initial volume

**Signs of difficulty:**
- Resistance at prostatic urethra (try Coude)
- False passage (blood without urine)
- Complete obstruction`,citation:[1,8],options:[{label:"Successful - urine draining",description:"Catheter in place, draining well",next:"sphincter-alpha-blocker"},{label:"Failed - unable to pass",description:"Multiple attempts failed",next:"sphincter-failed-cath",urgency:"urgent"}],summary:"Assess success: urine drains immediately with relief vs resistance/blood without urine (false passage)"},{id:"sphincter-alpha-blocker",type:"info",module:4,title:"Alpha-Blocker Therapy",body:`**Start alpha-blocker AT TIME OF CATHETERIZATION**

[Tamsulosin](#/drug/tamsulosin/urinary retention) 0.4 mg PO daily

**Why start immediately?**
- Improves trial without catheter (TWOC) success
- TWOC success: 26% without vs 48% with alpha-blocker (OR 2.47) [9]
- Some effect within 4-8 hours
- Optimal benefit after 3-7 days

**Mechanism:** Relaxes smooth muscle at bladder neck and prostate (alpha-1A selective).

**Side effects:**
- Orthostatic hypotension (less than non-selective agents)
- Retrograde ejaculation
- Floppy iris syndrome (inform ophthalmologist if cataract surgery planned)

**Alternative alpha-blockers:**
- Alfuzosin 10 mg daily
- Silodosin 8 mg daily
- Doxazosin 4-8 mg daily (more hypotension)`,citation:[1,9],treatment:{firstLine:{drug:"Tamsulosin",dose:"0.4 mg",route:"PO",frequency:"Daily",duration:"Until TWOC and urology follow-up",notes:"Take 30 min after same meal daily. Start at time of catheterization."},alternative:{drug:"Alfuzosin",dose:"10 mg",route:"PO",frequency:"Daily",duration:"Until TWOC",notes:"Take after same meal daily. Similar efficacy to tamsulosin."},monitoring:"Blood pressure monitoring. TWOC attempt in 3-7 days."},next:"sphincter-5ari",summary:"Tamsulosin 0.4mg at catheterization — improves TWOC success 26% to 48% (OR 2.47)"},{id:"sphincter-5ari",type:"info",module:4,title:"5-Alpha Reductase Inhibitors",body:`**5-Alpha reductase inhibitors (5-ARIs):**

[Finasteride](#/drug/finasteride/bph) 5 mg daily
[Dutasteride](#/drug/dutasteride/BPH) 0.5 mg daily

**NOT helpful acutely** - effect takes 3-6 months.

**Mechanism:** Blocks conversion of testosterone to DHT, causing prostate shrinkage (20-30% reduction over 6-12 months).

**When to consider:**
- Large prostate (>40 mL)
- Recurrent retention episodes
- PSA >1.5 ng/mL

**Typically started by urology**, not in ED.

**Side effects:**
- Sexual dysfunction (decreased libido, ED)
- Decreased ejaculate volume
- Gynecomastia (rare)
- Lowers PSA by ~50% (inform urologist)

[Bethanechol](#/drug/bethanechol/neurogenic bladder) - cholinergic agent for atonic bladder, rarely used acutely.`,citation:[1,10],next:"sphincter-dispo-decision",summary:"5-ARIs take 3-6 months to work — not helpful acutely, typically started by urology for long-term management",skippable:!0},{id:"sphincter-failed-cath",type:"info",module:4,title:"Failed Catheterization",body:`**Standard catheter failed - escalation pathway:**

**Step 1: Coude catheter**
- Curved tip navigates BPH
- Ensure curve points UP

**Step 2: Additional techniques**
- More lubrication
- Larger catheter (paradoxically easier sometimes)
- Smaller catheter over guidewire (Seldinger)

**Step 3: Urology consult**
- Flexible cystoscopy with guidewire placement
- Suprapubic catheter if urethral route impossible

**Suprapubic catheter indications:**
- Urethral stricture not amenable to dilation
- Urethral trauma
- Multiple failed urethral attempts
- Known complex anatomy

**While awaiting urology:**
- Pain management
- Do NOT make repeated blind attempts (false passage risk)
- Bladder scan to confirm distension`,citation:[1,8],treatment:{firstLine:{drug:"Tamsulosin",dose:"0.4 mg",route:"PO",frequency:"Daily",duration:"Start now, continue post-procedure",notes:"Give while awaiting urology. Will help with eventual TWOC."},monitoring:"Urology consult STAT. Pain management. Avoid further blind attempts."},next:"sphincter-dispo-decision",summary:"Coude first, then urology for cystoscopy or suprapubic catheter — avoid further blind attempts"},{id:"sphincter-cauda-equina",type:"info",module:5,title:"Cauda Equina Syndrome",body:`**SURGICAL EMERGENCY - Time to decompression matters**

**Classic triad (often incomplete):**
1. Saddle anesthesia
2. Bladder dysfunction (retention > incontinence)
3. Bilateral leg weakness/sciatica

**Additional features:**
- Severe low back pain
- Decreased anal tone
- Fecal incontinence
- Sexual dysfunction

**Immediate actions:**
1. Foley catheter for bladder decompression
2. **EMERGENT MRI lumbar spine** (gold standard)
3. Neurosurgery consult STAT
4. If malignancy/abscess suspected: Dexamethasone 10 mg IV
5. NPO for likely OR

**Timing matters:**
- Decompression within 48 hours: better outcomes
- Decompression <24 hours: best chance of recovery
- Bladder function recovery worst of all deficits

**Cauda Equina Red Flags**`,citation:[2,4],calculatorLinks:[{id:"cauda-equina-red-flags",label:"CES Red Flag Checklist"}],treatment:{firstLine:{drug:"Dexamethasone",dose:"10 mg",route:"IV",frequency:"Once",duration:"Single dose",notes:"Give if malignancy or epidural abscess suspected. Reduces cord edema.",confidence:"critical"},monitoring:"Emergent MRI. Neurosurgery consult. Serial neuro exams. Foley catheter."},next:"sphincter-ces-imaging",summary:"Emergent MRI + neurosurgery STAT — decompression <24h best outcomes; bladder function has worst recovery",safetyLevel:"critical"},{id:"sphincter-ces-imaging",type:"result",module:5,title:"CES - Emergent MRI",body:`**MRI lumbar spine WITHOUT contrast (unless infection/tumor suspected)**

**Findings in cauda equina:**
- Large central disc herniation (most common cause)
- Spinal stenosis
- Epidural abscess
- Epidural hematoma
- Tumor/metastasis

**If MRI unavailable:**
- CT myelogram (invasive but diagnostic)
- Transfer to facility with MRI and neurosurgery

**Do NOT delay imaging** for any other workup.

**Disposition:**
- Emergent neurosurgery if surgical lesion
- ICU admission for close monitoring
- If imaging negative but high clinical suspicion: repeat in 24-48h or thoracic MRI

**Prognosis:**
- Bladder function: worst recovery
- Motor function: moderate recovery
- Sensory function: best recovery`,recommendation:"Emergent MRI lumbar spine. Neurosurgery consult. Foley catheter. NPO for likely OR. Time-critical surgical decompression.",confidence:"definitive",citation:[2,4]},{id:"sphincter-cord-compression",type:"info",module:5,title:"Spinal Cord Compression",body:`**Upper motor neuron bladder (suprasacral lesion):**

**Presentation:**
- Urinary urgency and frequency (early)
- Urge incontinence
- Retention (later, detrusor-sphincter dyssynergia)
- Associated sensory level, spasticity

**Causes:**
- Metastatic disease (most common)
- Trauma
- Epidural abscess
- Demyelinating disease (MS, transverse myelitis)
- Vascular (spinal cord infarct)

**Management:**
- MRI entire spine if malignancy suspected
- Dexamethasone 10 mg IV if malignancy/abscess
- Oncology, neurosurgery, radiation oncology consults
- Foley catheter for retention

**Malignant cord compression:**
- Dexamethasone 10 mg IV then 4 mg q6h
- Emergent radiation therapy
- Surgical decompression if radioresistant tumor or spinal instability`,citation:[2,3],treatment:{firstLine:{drug:"Dexamethasone",dose:"10 mg IV, then 4 mg q6h",route:"IV",frequency:"q6h after loading dose",duration:"Until definitive treatment",notes:"For malignant cord compression. Reduces edema.",confidence:"critical"},monitoring:"MRI whole spine. Oncology, neurosurgery, radiation oncology consults. Serial neuro exams."},next:"sphincter-dispo-decision",summary:"Malignant cord compression: dexamethasone 10mg IV then 4mg q6h + emergent radiation therapy",safetyLevel:"critical"},{id:"sphincter-urge-workup",type:"info",module:5,title:"Urge Incontinence Workup",body:`**New urge incontinence without neurologic signs:**

**Most common causes:**
- UTI (most common in ED)
- Overactive bladder
- Bladder irritation (tumor, stone, foreign body)
- Diabetes (polyuria)
- Medication effect

**ED workup:**
- Urinalysis and culture
- Bladder scan (rule out overflow)
- Glucose if diabetic symptoms

**If UTI confirmed:**
- Treat with appropriate antibiotics
- Symptoms should resolve within 48-72h
- If persistent: urology referral

**Red flags requiring imaging:**
- Hematuria
- Pelvic mass
- History of GU malignancy
- Failed empiric treatment

**Disposition:**
- Most can be discharged with antibiotics and PCP follow-up
- Urology referral if recurrent or refractory`,recommendation:"UA and culture. Treat UTI if present. PCP follow-up. Urology if persistent or red flags.",confidence:"recommended",citation:[1,3]},{id:"sphincter-dispo-decision",type:"question",module:6,title:"Disposition Decision",body:`**Determine appropriate disposition:**

**Admission criteria:**
- Neurologic emergency (CES, cord compression)
- Post-obstructive diuresis with electrolyte abnormalities
- AKI (elevated creatinine)
- Sepsis/urosepsis
- Failed catheterization requiring procedure
- Unable to manage catheter at home

**Observation criteria:**
- High-volume retention monitoring for POD
- Borderline renal function

**Discharge criteria:**
- Successful catheterization
- Stable renal function
- No POD
- Reliable follow-up
- Able to manage catheter`,citation:[1,2],options:[{label:"Neurologic emergency",description:"CES, cord compression",next:"sphincter-admit-neuro",urgency:"critical"},{label:"POD or AKI",description:"High output or elevated creatinine",next:"sphincter-admit-medical",urgency:"urgent"},{label:"Stable for discharge",description:"Successful cath, stable labs, reliable follow-up",next:"sphincter-discharge"}],summary:"Neuro emergency = admit; POD/AKI = admit for monitoring; stable with catheter = discharge with urology follow-up"},{id:"sphincter-admit-neuro",type:"result",module:6,title:"Admit - Neurologic Emergency",body:`**Neurologic emergency requiring admission:**

**Cauda equina syndrome:**
- ICU or step-down for close monitoring
- Foley catheter in place
- Neurosurgery primary service
- Serial neuro exams q2-4h
- NPO for likely surgery

**Spinal cord compression:**
- Oncology, neurosurgery, radiation oncology involved
- Continue dexamethasone
- Arrange emergent radiation if indicated

**Prognostic discussion:**
- Bladder function has worst prognosis for recovery
- Motor function often improves with early decompression
- Time to surgery correlates with outcomes

**Post-operative expectations:**
- May need long-term catheterization
- Intermittent self-catheterization training
- Urology follow-up for urodynamics`,recommendation:"Admit to ICU/step-down. Neurosurgery primary. Emergent decompression. Serial neuro exams.",confidence:"definitive",citation:[2,4]},{id:"sphincter-admit-medical",type:"result",module:6,title:"Admit - Medical Management",body:`**Admission for POD or AKI:**

**Post-obstructive diuresis management:**
- I/O q2h
- Replace 50-75% of hourly urine output with 0.45% NS
- Do NOT replace 100% (perpetuates diuresis)
- BMP q12-24h (monitor Na, K, Mg, Phos)
- Nephrology consult if refractory >48h

**AKI management:**
- Serial creatinine monitoring
- Avoid nephrotoxins
- Adequate hydration
- Urology involvement for etiology

**Expected course:**
- Physiologic POD resolves in ~24h
- Pathologic POD may persist >48h
- Creatinine often improves rapidly after decompression

**Urology consult:**
- TWOC planning
- Long-term management strategy
- Consider urodynamics once stable`,recommendation:"Admit for monitoring. Replace 50-75% urine output. BMP q12-24h. Urology and nephrology as needed.",confidence:"recommended",citation:[1,7],treatment:{firstLine:{drug:"0.45% NS",dose:"50-75% of hourly urine output",route:"IV",frequency:"Hourly based on UOP",duration:"Until POD resolves",notes:"Do NOT replace 100% - this perpetuates diuresis."},monitoring:"I/O q2h. BMP with Mg/Phos q12-24h. Daily weights. Serial creatinine."}},{id:"sphincter-discharge",type:"result",module:6,title:"Discharge with Foley",body:`**Discharge instructions:**

**Medications:**
- [Tamsulosin](#/drug/tamsulosin/urinary retention) 0.4 mg PO daily (30 min after same meal)
- Continue any other prescribed medications

**Catheter care:**
- Keep drainage bag below bladder level
- Empty bag when 2/3 full
- Use leg bag during day, drainage bag at night
- Clean connection with alcohol when switching
- Increase fluid intake
- Shower OK after 24h, no baths

**Return immediately if:**
- Fever or chills
- No urine draining (blocked catheter)
- Significant bleeding with clots
- Catheter falls out
- Severe pain not relieved by medication
- Leg weakness, numbness, or bowel changes

**Follow-up:**
- Urology in 3-7 days for TWOC
- Sooner if symptoms worsen

**TWOC success factors:**
- Alpha-blocker pretreatment (3+ days optimal)
- Younger age, lower initial volume
- Identifiable reversible cause`,recommendation:"Discharge with Foley. Tamsulosin 0.4 mg daily. Urology follow-up in 3-7 days for TWOC. Strict return precautions.",confidence:"definitive",citation:[1,9],treatment:{firstLine:{drug:"Tamsulosin",dose:"0.4 mg",route:"PO",frequency:"Daily",duration:"Continue until urology follow-up",notes:"Take 30 min after same meal. Improves TWOC success."},monitoring:"Return for fever, blocked catheter, catheter dislodgement, neurologic symptoms."}}],b=a.length,c=["Presentation","Etiology","Evaluation","Acute Retention Management","Incontinence Emergencies","Disposition"],d=[{text:"Screen for cauda equina red flags (saddle anesthesia, bilateral leg symptoms, bowel dysfunction)",nodeId:"sphincter-retention-neuro"},{text:"Emergent MRI lumbar spine for suspected cauda equina (time to decompression <48h critical)",nodeId:"sphincter-ces-imaging"},{text:"Foley catheter for bladder decompression in cauda equina (bladder function has worst recovery)",nodeId:"sphincter-cauda-equina"},{text:"Dexamethasone 10 mg IV if malignancy or epidural abscess suspected",nodeId:"sphincter-cauda-equina"},{text:"Neurosurgery consult STAT for cauda equina or spinal cord compression",nodeId:"sphincter-cauda-equina"},{text:"Bladder ultrasound (PVR): >300 mL = definite retention requiring catheterization",nodeId:"sphincter-pvr"},{text:"Start tamsulosin 0.4 mg PO at time of catheterization (improves trial without catheter success)",nodeId:"sphincter-alpha-blocker"},{text:"Coude catheter first-line in older men with BPH (curve points UP)",nodeId:"sphincter-cath-technique"},{text:"Monitor for post-obstructive diuresis if PVR >1000 mL (replace 50-75% of output, NOT 100%)",nodeId:"sphincter-high-volume"},{text:"Complete drainage is safe - clamping myth debunked (no evidence supports interval clamping)",nodeId:"sphincter-high-volume"}],e=[{num:1,text:"American Urological Association (AUA). Surgical Management of Lower Urinary Tract Symptoms Attributed to Benign Prostatic Hyperplasia. AUA Guideline. 2023."},{num:2,text:"Long B, et al. Evaluation and Management of Cauda Equina Syndrome in the Emergency Department. J Emerg Med. 2020;58(5):723-729. PMID: 32111479"},{num:3,text:"European Association of Urology (EAU). Guidelines on Neurogenic Lower Urinary Tract Dysfunction. EAU Guidelines. 2024."},{num:4,text:"Todd NV. Guidelines for cauda equina syndrome: red flags and white flags. Systematic review and implications for triage. Br J Neurosurg. 2017;31(3):336-339. PMID: 28426256"},{num:5,text:"Selius BA, Subedi R. Urinary Retention in Adults: Diagnosis and Initial Management. Am Fam Physician. 2008;77(5):643-650. PMID: 18350762"},{num:6,text:"Baldini G, et al. Postoperative Urinary Retention: Anesthetic and Perioperative Considerations. Anesthesiology. 2009;110(5):1139-1157. PMID: 19352147"},{num:7,text:"Boettcher S, et al. Urinary retention: rapid drainage or gradual drainage to avoid complications? A systematic review. Ann Emerg Med. 2013;61(5):523-528. PMID: 23290526"},{num:8,text:"Davis NF, et al. Suprapubic versus transurethral bladder catheterization. Acad Emerg Med. 2018;25(9):983-989. PMID: 29665121"},{num:9,text:"Fitzpatrick JM, et al. Management of acute urinary retention: a worldwide survey of 6074 men with BPH. BJU Int. 2012;109(1):88-95. PMID: 21592297"},{num:10,text:"McConnell JD, et al. Medical Therapy of Prostatic Symptoms (MTOPS) Research Group. N Engl J Med. 2003;349(25):2387-2398. PMID: 14681504"}];export{b as URINARY_SPHINCTER_NODE_COUNT,a as URINARY_SPHINCTER_NODES,c as URINARY_SPHINCTER_MODULE_LABELS,d as URINARY_SPHINCTER_CRITICAL_ACTIONS,e as URINARY_SPHINCTER_CITATIONS};
