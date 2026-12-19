import"./shared-qbsgwmgy.js";var b=[{text:"Normal imaging does NOT exclude shunt malfunction",nodeId:"vps-imaging"},{text:"Stable child: quick brain MRI if available; unstable child: CT now",nodeId:"vps-imaging"},{text:"Compare ventricular size to prior imaging",nodeId:"vps-imaging-interpretation"},{text:"Emergent ICP reduction if herniation signs present",nodeId:"vps-emergent-icp"},{text:"Neurosurgery consult for all suspected malfunctions",nodeId:"vps-nsgy-consult"},{text:"Blood cultures before antibiotics for suspected infection",nodeId:"vps-infection-labs"},{text:"Shunt tap only by neurosurgery",nodeId:"vps-shunt-tap-indications"}],a=[{id:"vps-start",type:"info",module:1,title:"VP Shunt Complications",body:`[Steps Summary](#/info/vps-steps)

**Scope:** ED recognition and stabilization of pediatric and adult patients with VP shunt complications.

**Major ED threats:**
1. **Mechanical malfunction:** proximal catheter obstruction, distal obstruction, valve failure, disconnection, fracture, kinking, migration
2. **Infection / ventriculitis:** especially early after placement or revision, but can occur later
3. **Overdrainage:** slit ventricles, postural headache, subdural hygroma/hematoma
4. **Distal catheter complications:** abdominal pseudocyst, peritonitis, bowel perforation, migration, pleural complications
5. **Skin/hardware problems:** erosion, exposure, CSF leak, tract cellulitis

**Pediatric principles:**
- Symptoms are often nonspecific: headache, vomiting, lethargy, irritability, seizure, poor feeding, or caregiver concern that the child is behaving like prior malfunction.
- Infants may show bulging fontanelle, increasing head circumference, poor feeding, sunset eyes, or irritability.
- Stable children should preferentially get rapid/limited brain MRI when available in a useful time frame; unstable children need immediate CT and resuscitation.

**Key principle:** Normal CT, MRI, shunt series, or ONSD ultrasound does **not** exclude shunt malfunction. If the clinical pattern is concerning, involve neurosurgery even when imaging is unchanged.`,citation:[1,3,12,13,14],next:"vps-presentation",summary:"High-risk complication screen; normal imaging does NOT exclude malfunction; take caregiver concern seriously",skippable:!0},{id:"vps-presentation",type:"question",module:1,title:"Clinical Presentation",body:`**Classic symptoms of shunt malfunction:**
- Headache (most common presenting symptom)
- Nausea and vomiting
- Lethargy, irritability, drowsiness
- Altered mental status
- Visual changes (diplopia, blurred vision)
- Abdominal pain (distal catheter issues)

**Pediatric-specific signs:**
- Bulging fontanelle (if open)
- Increasing head circumference
- Sunset eyes (upward gaze palsy)
- Macewen sign ("cracked pot" sound on percussion)
- Poor feeding, irritability

**Red flags for impending herniation:**
- Cushing triad: hypertension, bradycardia, irregular respirations
- Unilateral or bilateral pupil dilation
- Decerebrate/decorticate posturing
- Seizures
- Rapid neurologic decline

**Critical point:** Symptoms may be intermittent in partial obstruction. Caregiver assessment of "acting like previous malfunction" should be taken seriously.`,citation:[1,2,4],calculatorLinks:[{id:"vps-malfunction-criteria",label:"Malfunction Risk Score"}],options:[{label:"Hemodynamically unstable / herniation signs",description:"Cushing triad, pupil changes, posturing, unresponsive",next:"vps-emergent-icp",urgency:"critical"},{label:"Symptomatic but hemodynamically stable",description:"Headache, vomiting, lethargy, visual changes",next:"vps-physical-exam"},{label:"Fever present with shunt symptoms",description:"Concern for shunt infection",next:"vps-infection-workup",urgency:"urgent"}],summary:'Cushing triad or pupil changes = impending herniation; caregiver concern for "like previous malfunction" is reliable',safetyLevel:"critical"},{id:"vps-physical-exam",type:"info",module:1,title:"Physical Examination",body:`**Shunt palpation (pumping the reservoir):**
- Locate the reservoir (usually behind the ear)
- Press down and release

**Interpretation:**
| Finding | Suggests |
|---------|----------|
| Flat or slow refill (>3-5 sec) | Proximal obstruction - CSF not draining from ventricles |
| Firm or difficult to compress | Distal obstruction - CSF not draining to peritoneum |
| Easy to compress, refills quickly | May be functional but NOT reliable |

**IMPORTANT: Shunt pumping has poor sensitivity and specificity.**
- A normal-feeling shunt does NOT exclude malfunction
- Do not rely solely on this exam

**Complete neurologic examination:**
- Mental status (compare to baseline)
- Cranial nerves (especially III, IV, VI - extraocular movements)
- Papilledema (if fundoscopy available)
- Motor/sensory exam
- Document baseline carefully for serial reassessment

**Inspect the shunt tract:**
- Redness, swelling, warmth (infection)
- Skin breakdown over tubing
- CSF leak`,citation:[1,2,5],calculatorLinks:[{id:"vps-pump-test",label:"Pump Test Interpreter"}],next:"vps-imaging",summary:"Pump reservoir to assess patency; shunt pumping has poor sensitivity/specificity — do not rely on it alone"},{id:"vps-imaging",type:"info",module:2,title:"Imaging Strategy",body:`**Goal:** identify ventricular change, catheter position, and mechanical hardware failure while minimizing pediatric radiation when safe.

**1. Cross-sectional brain imaging:**
- **Stable child:** rapid/limited brain MRI without sedation when available in a clinically useful time frame.
- **Unstable child, altered mental status, herniation concern, or MRI delay:** non-contrast head CT now.
- Compare to prior imaging whenever possible; baseline ventricular size is more useful than a single scan.
- Look for ventricular enlargement, transependymal CSF/periventricular edema, catheter tip position, slit ventricles, subdural collections, hemorrhage, or alternate diagnosis.

**CAUTION: normal ventricular size does NOT exclude malfunction.** Chronically shunted patients may have small or stiff ventricles and can remain symptomatic with unchanged imaging.

**2. Shunt series:**
- AP/lateral skull, neck/chest, abdomen/pelvis.
- Best for discontinuity, fracture, kinking, disconnection, migration, programmable valve setting, and preoperative mapping.
- Low sensitivity when used alone; a positive shunt series is highly actionable.

**3. Abdomen when symptoms point distal:**
- Abdominal pain, tenderness, distension, fever, or unexplained malfunction -> consider abdominal ultrasound or CT for pseudocyst, loculated CSF, abscess, or distal catheter complication.

**Bottom line:** No imaging test reliably rules out shunt malfunction. Persistent clinical concern requires neurosurgery involvement.`,images:[{src:"images/vp-shunt/vp-shunt-xray.jpg",alt:"Full-body projectional radiograph (shunt series) showing a ventriculoperitoneal shunt catheter running from the skull through the neck and chest to the peritoneal cavity",caption:"VP shunt series X-ray — skull + chest + abdomen views can reveal disconnection, kinking, fracture, catheter migration, and valve setting. Cross-sectional brain imaging is still required when malfunction is suspected. (CC BY 3.0)"},{src:"images/vp-shunt/vp-shunt-ct.png",alt:"Axial head CT showing a ventriculoperitoneal shunt catheter traversing the lateral ventricle with visible ventricular enlargement",caption:"Head CT with VP shunt catheter and ventricular enlargement. Wikimedia Commons, James Heilman MD. CC BY-SA 4.0."}],citation:[1,2,3,12,13,14,15],next:"vps-imaging-interpretation",summary:"Stable child: quick MRI if available; unstable child: CT now; shunt series complements imaging but cannot rule out malfunction",safetyLevel:"warning"},{id:"vps-imaging-interpretation",type:"question",module:2,title:"Imaging Interpretation",body:`Assess imaging findings in context of clinical presentation.

**Imaging suggesting malfunction:**
- Ventricular enlargement compared to baseline
- New periventricular edema/hypodensity
- Discontinuity, fracture, or kinking on shunt series
- Catheter migration (proximal or distal)
- Distal catheter in unexpected location (bowel, liver, chest)

**Imaging may be normal despite malfunction:**
- Intermittent obstruction
- Chronically shunted "stiff" ventricles
- Early obstruction before ventricular dilation

**KEY PRINCIPLE:**
If clinical suspicion remains high despite normal imaging, consult neurosurgery. The physical exam and history may be more reliable than imaging.`,citation:[1,2,4],options:[{label:"Imaging confirms malfunction",description:"Ventricular enlargement, discontinuity, or obstruction identified",next:"vps-nsgy-consult",urgency:"urgent"},{label:"Normal imaging but high clinical suspicion",description:"Classic symptoms, caregiver concern, prior malfunction pattern",next:"vps-additional-testing"},{label:"Normal imaging, low clinical suspicion",description:"Atypical symptoms, reassuring exam, no red flags",next:"vps-observation"}],summary:"If high clinical suspicion persists despite normal imaging, consult neurosurgery — exam may be more reliable"},{id:"vps-additional-testing",type:"info",module:2,title:"U/S and Additional Diagnostic Testing",body:`**When imaging is normal but suspicion remains high:**

**Optic nerve sheath diameter (ONSD) ultrasound:**
- Bedside adjunct for raised ICP; useful when the child is unstable or imaging is delayed.
- A dilated ONSD supports elevated ICP, but ONSD performance varies and cannot rule out malfunction.
- Measure 3 mm posterior to the globe in both eyes; compare with institutional pediatric thresholds if available.

**Abdominal ultrasound:**
- Use when abdominal pain, tenderness, distension, fever, or distal catheter concern is present.
- Can identify CSF pseudocyst, loculated fluid, abscess, ascites, or distal catheter malposition.
- IDSA specifically recommends abdominal US or CT for VP shunt infection with abdominal symptoms.

**MRI brain:**
- More sensitive for subtle transependymal flow, posterior fossa findings, subdural collections, and radiation-sparing pediatric follow-up.
- Limited by availability, need for motion control/sedation, and urgency.

**Shunt tap:**
- Measures opening pressure and obtains CSF for infection workup.
- Generally performed by neurosurgery; ED tap is reserved for peri-arrest/impending herniation when neurosurgery is unavailable and local policy supports it.

**If clinical concern persists despite normal testing, consult neurosurgery.**`,images:[{src:"images/vp-shunt/vp-shunt-pseudocyst-ultrasound.jpg",alt:"Abdominal ultrasound showing a large intra-abdominal CSF pseudocyst around the distal ventriculoperitoneal shunt catheter",caption:"Abdominal ultrasound showing large intra-abdominal pseudocyst around a VP shunt. Meyer et al. CC BY 4.0."}],citation:[1,2,6,12,14,15,16],next:"vps-nsgy-consult",summary:"ONSD and abdominal US are adjuncts only; abdominal US/CT is important for distal catheter infection or pseudocyst"},{id:"vps-infection-workup",type:"info",module:3,title:"Shunt Infection Evaluation",body:`**Infection vs Malfunction** - differentiate these overlapping presentations.

**Shunt infection basics:**
- 5-12% annual incidence
- 90% occur within 6 months of surgery/revision
- Most common organism: **Staphylococcus epidermidis**
- Other: S. aureus, gram-negative rods, Cutibacterium (formerly Propionibacterium) acnes

**Clinical features suggesting infection:**
- Fever (but may be absent)
- Wound erythema, swelling, drainage
- Abdominal pain/tenderness (peritonitis from distal catheter)
- Meningismus
- Altered mental status with fever
- Skin breakdown over shunt tract

**Critical distinction:**
Malfunction can be CAUSED by infection. Shunt infection may present solely as malfunction without classic infection signs.

**When to suspect infection:**
- Recent surgery (<6 months)
- Fever + malfunction symptoms
- CSF leak or wound breakdown
- Abdominal symptoms with VP shunt
- Shunt malfunction without clear mechanical cause`,citation:[1,7,8],next:"vps-infection-labs",summary:"90% of infections within 6 months of surgery; S. epidermidis most common; malfunction can be caused by infection"},{id:"vps-infection-labs",type:"info",module:3,title:"Laboratory Workup for Infection",body:`**Serum laboratories:**
- CBC with differential (leukocytosis, bandemia)
- CRP (elevated in infection)
- Blood cultures x 2 sets

**Distinguishing features (infection vs malfunction only):**
| Parameter | Infection | Malfunction |
|-----------|-----------|-------------|
| Fever | Often present | Usually absent |
| WBC | Elevated | Normal |
| CRP | Elevated | Normal |
| CSF glucose | Decreased | Normal |
| CSF WBC | Elevated | Normal or mildly elevated |

**CSF analysis (from shunt tap):**
- Cell count with differential
- Glucose and protein
- Gram stain
- Culture (hold for 10-14 days for slow-growing organisms)

**IMPORTANT:** CSF cultures have 90% negative rate when obtained via reservoir puncture, BUT cultures of removed shunts are positive in 59% of cases.

Half of infected shunts have negative CSF cultures but positive shunt hardware cultures.

**If infection is suspected:**
- Consult neurosurgery immediately
- Shunt removal typically required for definitive treatment
- Start empiric antibiotics after cultures obtained`,citation:[7,8],next:"vps-infection-treatment",summary:"Serum CBC/CRP/cultures; half of infected shunts have negative CSF cultures but positive hardware cultures"},{id:"vps-infection-treatment",type:"info",module:3,title:"Shunt Infection Treatment",body:`**Empiric antibiotic selection:** cover coagulase-negative staphylococci, S. aureus, and gram-negative bacilli including Pseudomonas when healthcare-associated risk is present.

**IDSA empiric regimen:**
- [Vancomycin](#/drug/vancomycin/shunt infection) IV, dosed by weight/renal function; adult serious infection target trough 15-20 mcg/mL if trough-based monitoring is used
- PLUS an anti-pseudomonal beta-lactam:
  - [Cefepime](#/drug/cefepime/shunt infection) IV
  - OR ceftazidime IV
  - OR [Meropenem](#/drug/meropenem/shunt infection) IV when MDR/ESBL risk or local practice supports it

**If anaphylactic beta-lactam allergy and meropenem contraindicated:** vancomycin plus aztreonam or ciprofloxacin per IDSA/local susceptibility.

**Definitive management requires neurosurgery + ID:**
1. Shunt externalization or removal
2. External ventricular drain (EVD) or alternate temporary CSF drainage when needed
3. Culture-directed IV antibiotics
4. Reimplantation after organism-specific treatment interval and CSF sterilization

**Do not rely on antibiotics alone** when hardware infection is suspected. Biofilm and retained hardware make source control central to cure.

**Intraventricular antibiotics:** specialist-directed for poor response to systemic therapy or resistant organisms; dose/interval depends on ventricular size, MIC, and CSF drainage output.`,citation:[7,9,12,14],treatment:{firstLine:{drug:"Vancomycin + Cefepime",dose:"Vancomycin 15-20 mg/kg + Cefepime 2g",route:"IV",frequency:"Vancomycin q8-12h (per levels), Cefepime q8h",duration:"10-14 days (requires shunt removal)",notes:"Vancomycin: AUC-guided dosing preferred (AUC/MIC 400-600 mg·h/L, 2020 ASHP/IDSA consensus); if only trough monitoring is available, IDSA 2017 trough 15-20 mcg/mL. Hardware removal essential for cure."},monitoring:"Vancomycin trough levels. Daily CSF cell counts if EVD in place. Serial CRP. Repeat cultures until negative."},next:"vps-icp-overview",summary:"IDSA empiric: vancomycin + cefepime/ceftazidime/meropenem; source control is central when hardware infection is suspected",safetyLevel:"critical"},{id:"vps-emergent-icp",type:"info",module:4,title:"Emergent ICP Management",body:`**ICP Crisis Protocol** - immediate stabilization for impending herniation.

**IMMEDIATE ACTIONS (simultaneously):**

1. **Airway:** Prepare for emergent intubation if GCS <8 or declining
2. **Breathing:** Maintain SpO2 >94%, avoid hypoxia
3. **Circulation:** Target MAP >80 mmHg (CPP = MAP - ICP)

**Positioning:**
- Head of bed elevated 30 degrees
- Head midline (avoid jugular compression)
- Loosen cervical collar if present

**Hyperventilation (bridge therapy only):**
- Target pCO2 30-35 mmHg
- Short-term only (causes cerebral vasoconstriction)
- Prolonged hyperventilation causes rebound edema

**Hyperosmolar therapy (choose one):**

**Preferred: [Hypertonic Saline 3%](#/drug/hypertonic-saline/icp)**
- 5 mL/kg IV over 10-15 minutes (pediatric)
- 250-500 mL IV over 15-20 minutes (adult)
- Can give via peripheral IV

**Alternative: [Hypertonic Saline 23.4%](#/drug/hypertonic-saline/icp)**
- 30 mL IV over 15-20 minutes
- Requires central line (preferred) or large bore peripheral

**CALL NEUROSURGERY STAT**`,citation:[1,2,10],safetyLevel:"critical",summary:"HOB 30, head midline; 3% HTS preferred over mannitol; hyperventilation bridge only; call neurosurgery STAT",treatment:{firstLine:{drug:"Hypertonic Saline 3%",dose:"5 mL/kg (peds) or 250-500 mL (adult)",route:"IV",frequency:"Over 10-15 minutes",duration:"Single dose, may repeat",notes:"Can give peripherally. Preferred over mannitol. Target sodium <=155 mEq/L."},monitoring:"Sodium levels q4h. Serum osmolarity <320 mOsm. Neuro checks q15min."},next:"vps-icp-medications"},{id:"vps-icp-overview",type:"info",module:4,title:"ICP Management Overview",body:`**ICP targets:**
- Normal ICP: 5-15 mmHg
- Treatment threshold: ICP >20-22 mmHg sustained >10-15 min
- CPP goal: 60-70 mmHg (CPP = MAP - ICP)

**Tiered approach to ICP management:**

**Tier 1 (Foundation):**
- HOB elevation 30 degrees, head midline
- Adequate sedation, avoid coughing/straining
- Treat fever, seizures, pain
- Avoid hypotension (MAP >80 mmHg)
- Normocapnia (pCO2 35-40 mmHg)

**Tier 2 (Escalation):**
- Hyperosmolar therapy (hypertonic saline preferred)
- Mild hyperventilation (pCO2 32-35 mmHg) - bridge only
- Deeper sedation (propofol for metabolic suppression)

**Tier 3 (Refractory):**
- Brief hyperventilation only for active herniation (pCO2 30-35; do not target <30) - bridge to surgery only
- Barbiturate coma (pentobarbital)
- Decompressive craniectomy
- Therapeutic hypothermia (select cases)

**For VP shunt malfunction:**
Definitive treatment is shunt revision/repair by neurosurgery. ICP management is a BRIDGE to surgery.`,citation:[10,11],next:"vps-icp-medications",summary:"Tiered ICP management: foundation (HOB, sedation), escalation (HTS, mild hyperventilation), refractory (barbiturate coma)"},{id:"vps-icp-medications",type:"info",module:4,title:"ICP Medications",body:`**HYPEROSMOLAR THERAPY:**

**Hypertonic Saline (PREFERRED over mannitol):**

[3% Hypertonic Saline](#/drug/hypertonic-saline/icp):
- Dose: 5 mL/kg (peds) or 250-500 mL (adult)
- Can give via peripheral IV
- May repeat every 4-6 hours
- Target sodium: <=155 mEq/L

[23.4% Hypertonic Saline](#/drug/hypertonic-saline/icp):
- Dose: 30 mL over 15-20 minutes
- Preferably via central line
- For severe/refractory ICP elevation

**[Mannitol](#/drug/mannitol/icp) (alternative):**
- 0.25-1 g/kg IV bolus
- Typically 50g (250 mL of 20%)
- Causes diuresis - ensure euvolemia
- Risk of rebound ICP elevation
- Monitor osmolarity (<320 mOsm)
- Check osmolal gap (<20 mOsm preferred)

**[Acetazolamide](#/drug/acetazolamide/icp) (adjunct only):**
- Reduces CSF production by 40-50%
- 250-500 mg IV/PO BID (adult)
- Pediatric: no established dose for shunt malfunction (FDA label: pediatric safety and effectiveness not established; 100 mg/kg/day with furosemide was ineffective and increased neurologic morbidity in preterm infants with PHVD); use only at neurosurgery direction
- NOT for acute emergencies
- May be used as bridge or adjunct
- Causes metabolic acidosis

**Sedation for intubated patients:**
- Propofol: reduces cerebral metabolic rate
- Ketamine: not contraindicated (prospective data in intubated patients show no clinically significant ICP rise or worse outcomes; reasonable when hypotension is a concern)`,citation:[10,11],treatment:{firstLine:{drug:"Hypertonic Saline 3%",dose:"250-500 mL (adult) or 5 mL/kg (peds)",route:"IV over 10-15 minutes",frequency:"May repeat q4-6h",duration:"Until definitive treatment (surgery)",notes:"Preferred over mannitol. Target sodium <=155 mEq/L."},alternative:{drug:"Mannitol 20%",dose:"0.25-1 g/kg",route:"IV bolus",frequency:"May repeat q4-6h",duration:"Until definitive treatment (surgery)",notes:"Monitor serum osmolarity <320 mOsm. Ensure adequate volume status."},monitoring:"Sodium q4h. Serum osmolarity. Neurologic checks. ICP monitoring if EVD placed."},next:"vps-shunt-tap-indications",summary:"3% HTS preferred (can give peripherally); mannitol alternative (monitor osm <320); acetazolamide for adjunct only"},{id:"vps-shunt-tap-indications",type:"question",module:5,title:"Shunt Tap - Indications",body:`**Shunt tap indications:**
1. Diagnose infection (obtain CSF)
2. Measure opening pressure (assess obstruction)
3. Therapeutically reduce ICP in emergencies
4. Evaluate shunt function

**Who should perform the tap?**
- Ideally performed by neurosurgeon
- EP may perform if patient is critically ill AND neurosurgery unavailable
- Best performed on shunts with accessible reservoir

**Contraindications:**
- Infection overlying site
- Unknown shunt design/reservoir location
- Coagulopathy (relative)

**Complications:**
- Infection introduction (<1% but devastating)
- Choroid plexus occlusion of catheter tip (slit ventricles)
- Hemorrhage
- Pneumocephalus`,citation:[1,2,5],options:[{label:"Critically ill, neurosurgery unavailable",description:"Impending herniation, need emergent ICP reduction",next:"vps-shunt-tap-technique",urgency:"critical"},{label:"Stable, neurosurgery available",description:"Defer to neurosurgery for tap",next:"vps-nsgy-consult"},{label:"Concern for infection - CSF needed (neurosurgery to tap)",description:"Fever, meningismus, recent surgery",next:"vps-shunt-tap-technique",urgency:"urgent"}],summary:"Ideally neurosurgery performs tap; EP may tap if critically ill and neurosurgery unavailable"},{id:"vps-shunt-tap-technique",type:"info",module:5,title:"Shunt Tap Technique",body:`**Shunt Tap Procedure** - step-by-step guide for emergency shunt tapping.

**Equipment:**
- Sterile gloves, drape, prep solution (chlorhexidine or povidone-iodine)
- 25-gauge butterfly needle
- Manometer (from LP kit) for pressure measurement
- Sterile collection tubes

**Technique:**
1. Position patient supine, head turned so reservoir faces up
2. Locate reservoir (smooth dome, usually right retroauricular)
3. Clip hair if needed (do NOT shave - increases infection risk)
4. Prep with antiseptic, allow to dry
5. Insert 25G butterfly at 45-degree angle into center of reservoir
6. Observe for spontaneous CSF flow

**Measuring opening pressure:**
- Attach manometer from LP kit
- Position patient lateral decubitus
- Hold manometer at ear level
- Normal: 8-12 mmHg (8-16 cmH2O)

**CSF collection:**
- Withdraw slowly (<1 mL/min)
- Remove only small aliquots slowly (a few mL at a time) and stop when pressure normalizes or symptoms improve; total volume per neurosurgery
- Send for: cell count, glucose, protein, gram stain, culture

**Therapeutic drainage:**
- For acute ICP crisis, drain until pressure normalizes or symptoms improve
- Watch for aspiration of choroid plexus (slit ventricles)`,citation:[1,2,5],next:"vps-tap-interpretation",summary:"25G butterfly into reservoir at 45 degrees; measure opening pressure with LP manometer; max 10mL/kg CSF"},{id:"vps-tap-interpretation",type:"info",module:5,title:"Shunt Tap Interpretation",body:`**Opening pressure interpretation:**

| Pressure (mmHg) | Interpretation |
|-----------------|----------------|
| 8-12 | Normal (lateral decubitus, ear level) |
| >15 | Elevated - suggests obstruction or dysfunction |
| Very low or no flow | Proximal obstruction or slit ventricles |

**Flow assessment:**
- Spontaneous brisk flow = proximal catheter likely patent
- No flow or difficulty aspirating = proximal obstruction
- Easy aspiration but no spontaneous flow = may be partial obstruction

**Proximal catheter test:**
- If no CSF obtained, proximal catheter may be obstructed
- Do NOT force aspiration (risks choroid plexus injury)

**Distal catheter test:**
- After obtaining CSF, compress reservoir repeatedly
- If difficult to compress or slow to refill = distal obstruction
- If compresses easily = distal likely patent

**CSF analysis:**
- WBC >10 cells/microL = concerning for infection
- WBC >50 cells/microL = strongly suggests infection (rule out HIV, Lyme)
- Low glucose (<40 mg/dL or <60% serum) = infection
- Gram stain positive = infection (low sensitivity)
- Culture = definitive (may take 10-14 days)`,citation:[1,2,7],next:"vps-nsgy-consult",summary:"Normal pressure 8-12mmHg; >15 = elevated; no flow = proximal obstruction; WBC >10 = concerning for infection"},{id:"vps-nsgy-consult",type:"info",module:6,title:"Neurosurgery Consultation",body:`**All suspected VP shunt malfunction requires neurosurgery consultation.**

**Information to provide:**
- Patient age, shunt type if known, date of last revision
- Presenting symptoms and duration
- Vital signs including any Cushing response
- GCS, neurologic examination
- Current imaging findings vs baseline
- Shunt series findings
- Any shunt tap results
- Current interventions (hyperosmolar therapy, intubation)

**Neurosurgical interventions:**

**For malfunction:**
- Shunt revision (proximal catheter, valve, or distal catheter)
- External ventricular drain (EVD) placement as temporizing measure
- Complete shunt replacement

**For infection:**
- Shunt externalization or removal
- EVD placement
- Staged shunt replacement after CSF sterilization

**Indications for emergent surgery:**
- Clinical signs of herniation
- Rapidly declining neurologic status
- Refractory elevated ICP despite medical management

**If no neurosurgeon at facility:**
- Stabilize patient (airway, ICP management)
- Emergent transfer to neurosurgical center
- Consider emergent shunt tap if patient peri-coding`,citation:[1,2],next:"vps-evd",summary:"All suspected malfunction needs neurosurgery; provide imaging, neuro exam, shunt tap results, current interventions"},{id:"vps-evd",type:"info",module:6,title:"External Ventricular Drain (EVD)",body:`**EVD as temporizing measure:**

Neurosurgery may place EVD for:
- Shunt infection requiring hardware removal
- Temporizing while awaiting definitive shunt revision
- ICP monitoring and CSF drainage
- Complex cases requiring staged management

**EVD management basics (typically ICU):**

**Height setting:**
- Measured from tragus (external auditory meatus)
- Typical starting height: 10-15 cmH2O
- Adjustable based on ICP goals and CSF drainage

**Drainage:**
- Continuous (open to drain at set height)
- Intermittent (open for ICP spikes, otherwise clamped)
- Monitor CSF output (normal ~20 mL/hour)

**Monitoring:**
- Hourly neuro checks and ICP readings
- Daily CSF sampling for infection monitoring
- Watch for overdrainage (headache worse sitting up)

**Complications:**
- Infection (ventriculitis) - 5-10%
- Hemorrhage at insertion
- Overdrainage (collapsed ventricles)
- Catheter occlusion`,citation:[10,11],next:"vps-special-populations",summary:"EVD temporizes while awaiting shunt revision; typical height 10-15 cmH2O; monitor hourly neuro checks and ICP",skippable:!0},{id:"vps-special-populations",type:"info",module:6,title:"Special Populations & Considerations",body:`**Pediatric considerations:**
- Open fontanelle: bulging indicates elevated ICP
- Suture diastasis on imaging
- Irritability may be primary presentation
- More rapid decompensation than adults
- Caregiver history often most reliable

**Slit ventricle syndrome:**
- Chronic overdrainage leads to small, non-compliant ventricles
- May present with intermittent symptoms
- Headaches often positional (worse upright)
- Imaging shows slit-like ventricles
- Shunt tap may be difficult (small target)
- May require valve revision to higher pressure setting

**Programmable shunts:**
- Valve setting can be changed with external programmer
- MRI can reset some programmable valves
- Check setting after any MRI
- Setting may need adjustment for symptoms

**Other shunt types:**
- **Ventriculoatrial (VA):** Drains to right atrium
  - Risk of pulmonary embolism, endocarditis, nephritis
  - Infection may present as fever, heart murmur
- **Ventriculopleural (VPl):** Drains to pleural space
  - Risk of hydrothorax, respiratory distress
  - CXR may show pleural effusion`,citation:[1,2,3],next:"vps-intubation",summary:"Slit ventricle syndrome: chronic overdrainage, positional headaches; MRI can reset programmable valve settings",skippable:!0},{id:"vps-intubation",type:"info",module:6,title:"Intubation Considerations",body:`**When intubation is needed:**
- GCS <8 or declining mental status
- Inability to protect airway
- Respiratory failure
- Need for emergent surgical intervention

**RSI considerations for elevated ICP:**

**Goals:**
- Minimize ICP spikes during laryngoscopy
- Maintain cerebral perfusion pressure
- Avoid hypoxia and hypercapnia

**Pre-treatment (optional, controversial):**
- Lidocaine 1.5 mg/kg IV (blunts ICP response)
- Fentanyl 1-3 mcg/kg (blunts sympathetic response)

**Induction agents:**
- [Propofol](#/drug/propofol/rsi induction) 1-2 mg/kg: Reduces ICP, but causes hypotension
- [Etomidate](#/drug/etomidate/rsi induction) 0.3 mg/kg: Hemodynamically stable, minimal ICP effect
- [Ketamine](#/drug/ketamine/rsi induction) 1-2 mg/kg: Previously avoided but now considered safe for ICP

**Paralytic:**
- Rocuronium 1.2 mg/kg (preferred for rapid onset)
- Succinylcholine 1.5 mg/kg (OK unless concern for hyperkalemia)

**Post-intubation:**
- Verify placement
- Target normocapnia (pCO2 35-40) or mild hypocapnia (30-35)
- Continue sedation to prevent coughing/straining
- Elevate HOB 30 degrees`,citation:[1,10,11,17],next:"vps-disposition",summary:"RSI for elevated ICP: etomidate for hemodynamic stability, rocuronium 1.2mg/kg; target normocapnia post-intubation"},{id:"vps-disposition",type:"question",module:7,title:"Disposition",body:`**Disposition depends on clinical status, imaging findings, and neurosurgery recommendations.**

**ICU admission indications:**
- Signs of herniation or elevated ICP
- Hemodynamic instability
- Post-operative monitoring
- EVD in place
- Confirmed infection requiring IV antibiotics
- Declining neurologic status

**Floor admission:**
- Confirmed malfunction awaiting OR
- Stable with mild symptoms, normal ICP
- Observation for possible intermittent malfunction

**Discharge considerations:**
- Rare and only with neurosurgery agreement
- Requires reliable follow-up within 24-48 hours
- Clear return precautions
- Low threshold for return with any worsening`,citation:[1,2],options:[{label:"ICU admission",description:"Unstable, post-op, EVD, infection, declining status",next:"vps-icu-management"},{label:"Floor admission for observation",description:"Stable, awaiting surgery, or observation for intermittent symptoms",next:"vps-observation"},{label:"Transfer to neurosurgical center",description:"No neurosurgery at current facility",next:"vps-transfer"}],summary:"ICU for herniation/EVD/declining status; floor for stable patients awaiting surgery; discharge is rare"},{id:"vps-observation",type:"info",module:7,title:"Observation Protocol",body:`**Observation for suspected intermittent malfunction or normal imaging with clinical concern:**

**Monitoring:**
- Neurologic checks every 2-4 hours
- Serial vital signs (watch for Cushing response)
- Repeat imaging if symptoms recur or worsen
- Pain assessment and treatment

**Nursing alerts:**
- Any change in mental status
- New headache or worsening of existing headache
- New vomiting
- Vital sign changes (bradycardia, hypertension)
- Seizures

**Duration:**
- Minimum 24 hours observation if discharged
- Longer if intermittent symptoms or borderline findings

**Before discharge:**
- Clear follow-up with neurosurgery (24-72 hours)
- Written return precautions
- Caregiver education on warning signs
- Low threshold for return`,citation:[1,2],next:"vps-summary",summary:"Neuro checks q2-4h; minimum 24h observation; clear neurosurgery follow-up 24-72h before any discharge"},{id:"vps-icu-management",type:"info",module:7,title:"ICU Management",body:`**ICU management of VP shunt malfunction:**

**Monitoring:**
- Continuous telemetry
- Arterial line if hemodynamically unstable
- Frequent neuro checks (q1-2h or per protocol)
- ICP monitoring if EVD in place

**ICP management:**
- HOB elevation 30 degrees
- Normothermia (treat fever aggressively)
- Seizure prophylaxis if indicated
- Continued hyperosmolar therapy as needed
- EVD drainage per neurosurgery protocol

**Ventilator management (if intubated):**
- Normocapnia or mild hypocapnia
- Adequate sedation to prevent coughing
- Avoid high PEEP if possible (may increase ICP)

**Supportive care:**
- DVT prophylaxis (mechanical if bleeding concern)
- Stress ulcer prophylaxis
- Glycemic control
- Nutrition (enteral preferred)

**Preparation for surgery:**
- NPO status
- Type and screen
- Correct coagulopathy if present`,citation:[10,11],next:"vps-summary",summary:"ICU: continuous tele, arterial line if unstable, ICP via EVD, avoid high PEEP, NPO for surgery prep"},{id:"vps-transfer",type:"info",module:7,title:"Transfer to Neurosurgical Center",body:`**Preparation for transfer:**

**Before transfer:**
- Secure airway if GCS <8 or declining
- Establish IV access (two large-bore)
- Begin hyperosmolar therapy if elevated ICP
- Stabilize hemodynamics

**Documentation to send:**
- Complete H&P with neuro exam
- All imaging (CT, shunt series)
- Prior imaging for comparison if available
- Shunt tap results if performed
- Labs (CBC, BMP, coags)
- List of interventions and response

**Communication:**
- Direct physician-to-physician handoff
- Confirm accepting neurosurgeon
- Provide ETA and current status
- Update during transport if changes

**During transport:**
- Continuous monitoring
- HOB elevated if possible
- Airway equipment readily available
- Additional hyperosmolar therapy available
- Transport with RN/paramedic capable of RSI`,citation:[1,2],next:"vps-summary",summary:"Secure airway, begin HTS, physician-to-physician handoff; send imaging, labs, and intervention details"},{id:"vps-summary",type:"result",module:7,title:"VP Shunt Complications Summary",body:`**Key Takeaways:**

**1. High index of suspicion:**
- Pediatric shunts have high early complication and revision burden
- Symptoms may be subtle or intermittent
- Caregiver concern for "acting like previous malfunction" is valuable

**2. Normal imaging does NOT exclude malfunction:**
- Chronically shunted ventricles may not dilate
- Clinical assessment may be more reliable than imaging
- Consult neurosurgery if suspicion remains high

**3. Differentiate malfunction from infection:**
- Infection may present as malfunction alone
- Fever, recent surgery, elevated inflammatory markers, abdominal tenderness, wound change, or CSF leak suggest infection
- Hardware source control is usually required for infected shunts

**4. ICP management is a bridge:**
- Hypertonic saline is commonly preferred for herniation physiology, especially when hypotension or volume depletion is a concern
- Definitive treatment requires neurosurgery
- Early consultation is essential

**5. Shunt tap:**
- Ideally performed by neurosurgery
- ED tap is reserved for peri-arrest/impending herniation when neurosurgery is unavailable and local policy supports it
- Provides pressure measurement and CSF for analysis

**6. All suspected malfunction requires neurosurgery consultation.**`,recommendation:"Maintain high suspicion for shunt malfunction in any patient with VP shunt presenting with headache, vomiting, or altered mental status. Normal imaging does not exclude obstruction. Consult neurosurgery early. Use hypertonic saline for ICP management. Differentiate malfunction from infection. All patients require admission unless cleared by neurosurgery.",confidence:"recommended",citation:[1,2,3,4,10,11]}],c=a.length,d=["Recognition","Imaging/U/S","Infection vs Malfunction","ICP Management","Shunt Tap","Neurosurgery","Disposition"],e=[{num:1,text:"Tunkel R, et al. Ventriculoperitoneal Shunts in the Emergency Department: A Review. Cureus. 2020;12(2):e7054."},{num:2,text:"Desai VR, et al. Management of Ventriculoperitoneal Shunts in the Emergency Department. NY ACEP. 2022."},{num:3,text:"Browd SR, et al. Failure Rate of Pediatric Ventriculoperitoneal Shunts. Pediatrics. 2006;118(4):1530-1534."},{num:4,text:"ACEP Now Case Report. Failure to Diagnose Shunt Malfunction Results in Death. ACEP Now. 2024."},{num:5,text:"Sivaganesan A, et al. VP Shunt Tap: Overview, Indications, Contraindications. Medscape. 2023."},{num:6,text:"Dubourg J, et al. Ultrasonography of Optic Nerve Sheath Diameter for ICP Monitoring. Intensive Care Med. 2011;37(7):1059-68."},{num:7,text:"Prusseit J, et al. Distinct Clinical Phenotypes of Infection and Mechanical Dysfunction in VP Shunt Complications. Cureus. 2024."},{num:8,text:"Tunkel AR, et al. Practice Guidelines for Bacterial Meningitis. Clin Infect Dis. 2004;39(9):1267-84."},{num:9,text:"van de Beek D, et al. Ventricular Shunt Infections: Immunopathogenesis and Clinical Management. Brain Pathol. 2014;24(6):584-96."},{num:10,text:"Farrokh S, et al. EMCrit IBCC: Intracranial Pressure Management. Internet Book of Critical Care. 2024."},{num:11,text:"Brain Trauma Foundation. Guidelines for Management of Severe Traumatic Brain Injury. 4th Ed. 2016."},{num:12,text:"Tunkel AR, et al. IDSA Clinical Practice Guidelines for Healthcare-Associated Ventriculitis and Meningitis. Clin Infect Dis. 2017;64(6):e34-e65."},{num:13,text:"Jaimes C, et al. ACR Appropriateness Criteria: Hydrocephalus-Child. J Am Coll Radiol. 2026. doi:10.1016/j.jacr.2026.03.007."},{num:14,text:"Children's Minnesota. Suspected Shunt Malfunction or Infection ED Guideline. Revised 2025; expires 2028."},{num:15,text:"Jayanth A, Benabbas R, Chao J, Sinert R. Diagnostic modalities to determine ventriculoperitoneal shunt malfunction: systematic review and meta-analysis. Am J Emerg Med. 2021;39:180-189."},{num:16,text:"Meyer A, et al. Distended abdomen due to a pseudocyst around a ventriculoperitoneal shunt. Wien Klin Wochenschr. 2022;134:822-823. Open access CC BY 4.0."},{num:17,text:"Brown CA 3rd, Sakles JC, Mick NW, eds. The Walls Manual of Emergency Airway Management. 5th ed. Wolters Kluwer; 2018. (RSI agent and paralytic dosing.)"}];export{c as VP_SHUNT_NODE_COUNT,a as VP_SHUNT_NODES,d as VP_SHUNT_MODULE_LABELS,b as VP_SHUNT_CRITICAL_ACTIONS,e as VP_SHUNT_CITATIONS};
