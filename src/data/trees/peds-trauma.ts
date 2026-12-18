// MedKitt - Pediatric Trauma
// Comprehensive 6-module approach to pediatric trauma management in the ED.
// Initial Assessment -> Hemorrhage Control -> Head Trauma -> Thoracoabdominal -> Orthopedic -> Disposition
// Sources: ATLS 10th ed, PECARN, AAP, Pediatric Surgery journals
// 26 nodes total

import type { DecisionNode } from '../../models/types.js';

interface Citation {
  num: number;
  text: string;
}

export const PEDS_TRAUMA_CRITICAL_ACTIONS = [
  { text: 'Obtain weight using Broselow tape or formula', nodeId: 'peds-trauma-weight' },
  { text: '20 mL/kg NS/LR bolus if hemodynamically unstable', nodeId: 'peds-trauma-hemorrhage' },
  { text: 'Intubate if GCS ≤8 or inability to protect airway', nodeId: 'peds-trauma-severe-tbi' },
  { text: 'Activate massive transfusion protocol if hemorrhage', nodeId: 'peds-trauma-transfusion' },
  { text: 'CT head for moderate-severe TBI (GCS <14)', nodeId: 'peds-trauma-head-severity' },
  { text: 'Apply PECARN criteria for mild TBI imaging decisions', nodeId: 'peds-trauma-pecarn' },
  { text: 'CPS mandatory reporting for suspected NAT', nodeId: 'peds-trauma-nat-report' },
  { text: 'Transfer to pediatric trauma center if meets criteria', nodeId: 'peds-trauma-transfer' },
  { text: 'TXA 15 mg/kg within 3 hours of injury', nodeId: 'peds-trauma-transfusion' },
];

export const PEDS_TRAUMA_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: INITIAL ASSESSMENT
  // =====================================================================

  {
    id: 'peds-trauma-start',
    type: 'info',
    module: 1,
    title: 'Pediatric Trauma: Initial Assessment',
    body: '[Pediatric Trauma Steps Summary](#/info/peds-trauma-summary) - stepwise approach.\n\n**Children are NOT small adults.** Anatomic and physiologic differences affect injury patterns, clinical presentation, and management.\n\n**Key pediatric differences:**\n- **Airway:** Larger occiput causes neck flexion; smaller airway diameter; anterior/cephalad larynx\n- **Breathing:** Higher metabolic rate = faster desaturation; chest wall more compliant = pulmonary contusion without rib fractures\n- **Circulation:** Higher physiologic reserve = BP maintained until >25-30% blood loss; tachycardia is early sign\n- **Disability:** Fontanelles and open sutures can mask ICP elevation in infants\n- **Exposure:** Large body surface area = rapid heat loss; aggressive temperature management\n\n**Golden principles:**\n1. Use weight-based dosing for ALL medications\n2. Equipment sizing is critical - use Broselow tape or age-based formulas\n3. Maintain high suspicion for non-accidental trauma (NAT)\n4. Involve pediatric surgery/trauma early for moderate-severe injuries [1][2]',
    citation: [1, 2],
    calculatorLinks: [
      { id: 'broselow-weight', label: 'Broselow Weight Estimation' },
      { id: 'peds-vital-signs', label: 'Pediatric Vital Signs by Age', kind: 'info' },
    ],
    next: 'peds-trauma-weight',

    summary: 'Children NOT small adults; larger occiput, faster desaturation, BP drops late (>25-30% blood loss); use weight-based dosing for all meds',
  },

  {
    id: 'peds-trauma-weight',
    type: 'info',
    module: 1,
    title: 'Weight Estimation & Equipment Sizing',
    body: '**Weight estimation is critical** - all pediatric resuscitation is weight-based.\n\n**Broselow Tape:** Gold standard for weight estimation in resuscitation. Measures length and provides weight-based zone with drug doses, equipment sizes.\n\n**Weight estimation formulas (if Broselow unavailable):**\n- **Infants (0-12 mo):** (age in months + 9) / 2 kg\n- **Children 1-5 yr:** (age x 2) + 8 kg\n- **Children 6-12 yr:** (age x 3) + 7 kg\n\n**ETT sizing:**\n- Uncuffed (rarely used now): (age/4) + 4\n- **Cuffed (preferred):** (age/4) + 3.5\n- Verify with Broselow or direct visualization\n\n**Resuscitation volumes:**\n- **Fluid bolus:** 20 mL/kg isotonic crystalloid (NS or LR)\n- **Blood products:** 10-20 mL/kg pRBCs, FFP, platelets\n\n**Equipment quick reference:**\n| Age | Weight | ETT | Blade | NG/OG | Foley |\n|-----|--------|-----|-------|-------|-------|\n| Neonate | 3-4 kg | 3.0-3.5 | Miller 0-1 | 8 Fr | 5-8 Fr |\n| 6 mo | 7 kg | 3.5 | Miller 1 | 8 Fr | 8 Fr |\n| 1 yr | 10 kg | 4.0 | Miller 1-2 | 10 Fr | 8 Fr |\n| 3 yr | 15 kg | 4.5 | Mac 2 | 12 Fr | 10 Fr |\n| 6 yr | 20 kg | 5.0 | Mac 2 | 14 Fr | 10-12 Fr |\n| 10 yr | 30 kg | 6.0 | Mac 2-3 | 14-16 Fr | 12 Fr |',
    citation: [1, 3],
    calculatorLinks: [
      { id: 'broselow-weight', label: 'Broselow Weight Estimation' },
      { id: 'peds-ett-size', label: 'Pediatric ETT Size Calculator' },
    ],
    next: 'peds-trauma-primary',

    summary: 'Broselow tape gold standard; cuffed ETT = (age/4)+3.5; fluid bolus 20 mL/kg; blood products 10-20 mL/kg',
  },

  {
    id: 'peds-trauma-primary',
    type: 'question',
    module: 1,
    title: 'Primary Survey (ABCDE)',
    body: '**A - Airway:** Position (sniffing position or pad under shoulders in infants due to large occiput). Suction secretions/blood. Jaw thrust if c-spine concern. Consider early intubation if GCS <=8, inability to protect airway, or anticipated deterioration.\n\n**B - Breathing:** Higher RR baseline. Inspect for asymmetry, paradoxical movement. Auscultate. Chest wall is compliant - pulmonary contusion can occur WITHOUT rib fractures (rib fx in children = high energy transfer). Suspected traumatic tension pneumothorax: immediate finger/open thoracostomy by a trained clinician, followed by chest drain; needle decompression if open decompression would be delayed.\n\n**C - Circulation:** Tachycardia is early; hypotension is LATE and ominous. Establish 2 large-bore IVs or IO if unable. Begin 20 mL/kg NS/LR bolus. Compress external hemorrhage.\n\n**D - Disability:** GCS (modified for age). Pupillary response. Gross motor function. Glucose check.\n\n**E - Exposure/Environment:** Full exposure. Log roll. Aggressive warming (heated blankets, warm fluids, overhead warmers). Children lose heat rapidly.\n\nIs the patient hemodynamically stable?',
    citation: [1, 2, 15],
    options: [
      { label: 'Hemodynamically UNSTABLE', description: 'Hypotension, tachycardia not responding to fluids, altered mental status', next: 'peds-trauma-hemorrhage', urgency: 'critical' },
      { label: 'Hemodynamically STABLE', description: 'Normal vital signs for age, responsive', next: 'peds-trauma-secondary' },
    ],

    summary: 'ABCDE with peds modifications; tachycardia is early, hypotension is LATE; intubate if GCS <=8; aggressive warming',
  },

  {
    id: 'peds-trauma-secondary',
    type: 'question',
    module: 1,
    title: 'Secondary Survey & Injury Pattern',
    body: '**Head-to-toe examination with full exposure.**\n\n**Head/Face:** Palpate scalp for hematomas, lacerations, depressions. Check pupils, TM for hemotympanum. Facial stability.\n\n**Neck:** C-spine tenderness (if verbal). Tracheal deviation. JVD. Crepitus.\n\n**Chest:** Rib tenderness (high-energy if fractured). Breath sounds. Heart sounds.\n\n**Abdomen:** Distension, tenderness, guarding. Seatbelt sign (associated with hollow viscus injury). Handle bar injuries.\n\n**Pelvis:** Stability (single gentle compression). Do NOT repeatedly rock pelvis.\n\n**Extremities:** Deformity, crepitus, distal pulses. Open fractures. Compartments.\n\n**Back:** Log roll with c-spine precautions. Inspect and palpate spine.\n\n**Consider non-accidental trauma** in all pediatric injuries - especially if history inconsistent with developmental stage or injury pattern.\n\nWhat is the primary injury pattern?',
    citation: [1, 2],
    calculatorLinks: [
      { id: 'peds-gcs', label: 'Pediatric GCS Calculator' },
      { id: 'nat-screening', label: 'NAT Screening Tool' },
    ],
    options: [
      { label: 'Head Trauma (dominant)', description: 'LOC, altered mental status, focal deficits, scalp injury', next: 'peds-trauma-head', urgency: 'urgent' },
      { label: 'Thoracoabdominal (dominant)', description: 'Abdominal pain/tenderness, chest trauma, seatbelt sign', next: 'peds-trauma-torso' },
      { label: 'Orthopedic (dominant)', description: 'Isolated extremity injuries, fractures', next: 'peds-trauma-ortho' },
      { label: 'Multiple systems / Polytrauma', description: 'Significant injuries to multiple body regions', next: 'peds-trauma-hemorrhage', urgency: 'critical' },
    ],
  },

  // =====================================================================
  // MODULE 2: HEMORRHAGE CONTROL
  // =====================================================================

  {
    id: 'peds-trauma-hemorrhage',
    type: 'info',
    module: 2,
    title: 'Pediatric Hemorrhage Control',
    body: '**Pediatric blood volume: 70-80 mL/kg** (higher in neonates ~85-90 mL/kg).\n\n**A 10 kg child has only ~700-800 mL total blood volume** - what appears to be "minor" bleeding can be catastrophic.\n\n**Class I-IV Hemorrhage (adapted for pediatrics):**\n\n| Class | Blood Loss | Heart Rate | BP | Cap Refill | Mental Status |\n|-------|------------|------------|----|-----------|--------------|\n| I | <15% | Normal-mild increase | Normal | Normal | Anxious |\n| II | 15-30% | Tachycardia | Normal | Delayed (2-3s) | Irritable/Confused |\n| III | 30-40% | Marked tachycardia | Decreased | Delayed (>3s) | Lethargic |\n| IV | >40% | Severe tachycardia then bradycardia | Severely decreased | Absent | Unresponsive |\n\n**Key point:** Children compensate well - BP drops LATE (Class III-IV). Tachycardia and delayed cap refill are early signs.\n\n**Initial resuscitation:**\n1. **Direct pressure** on external hemorrhage\n2. **20 mL/kg NS or LR** - may repeat x2\n3. If unstable after 40 mL/kg crystalloid --> **blood products**\n4. Activate MTP if massive hemorrhage anticipated [1][4]',
    citation: [1, 4],
    calculatorLinks: [
      { id: 'peds-blood-volume', label: 'Pediatric Blood Volume Calculator' },
    ],
    next: 'peds-trauma-transfusion',
  },

  {
    id: 'peds-trauma-transfusion',
    type: 'info',
    module: 2,
    title: 'Pediatric Transfusion Thresholds',
    body: '**Transfusion trigger in trauma: Hgb <7-8 g/dL** (or ongoing hemorrhage regardless of Hgb).\n\n**Blood product dosing (weight-based):**\n- **pRBCs:** 10-15 mL/kg (expect ~1 g/dL Hgb rise per 3 mL/kg)\n- **FFP:** 10-15 mL/kg\n- **Platelets:** 5-10 mL/kg\n- **Cryoprecipitate:** 1-2 units/10 kg (for fibrinogen <150)\n\n**Massive Transfusion Protocol (pediatric):**\n- Ratio 1:1:1 (pRBC:FFP:Platelets by volume)\n- ACS TQIP 2026 (20 kg or less): massive transfusion in 15-20 mL/kg aliquots of whole blood, or RBC:plasma:platelets 1:1:1 per round; unit-based 1:1:1 as weight nears 20-30 kg [16]\n- Consider TXA early: **15 mg/kg (max 1g) IV over 10 min**, then **2 mg/kg/hr infusion**\n- ACS TQIP 2026 pediatric TXA: **25 mg/kg IV bolus (max 2 g)**, supported by pharmacokinetic data and being tested in MATIC-2 [16]\n- Empiric calcium replacement (10% calcium gluconate 0.5 mL/kg) - citrate chelates Ca\n\n**Permissive hypotension in children:**\n- Less well-established than adults\n- **NOT recommended for pediatric TBI** - maintain adequate cerebral perfusion\n- Not recommended: the pediatric hemorrhagic shock consensus suggests against a permissive hypotension strategy in children [5]\n- SBP below 70 + (2 x age) mmHg (ages 1-10) defines hypotension, a late sign of decompensated shock. It is a floor to stay above, not a resuscitation target\n- Generally target normal BP for age in blunt trauma and TBI [1][4][5]',
    citation: [1, 4, 5, 16],
    treatment: {
      firstLine: {
        drug: 'Tranexamic Acid (TXA)',
        dose: '15 mg/kg (max 1g)',
        route: 'IV over 10 min',
        frequency: 'Then 2 mg/kg/hr infusion x 8 hours or until bleeding controlled',
        duration: 'Up to 8 hours',
        notes: 'Give within 3 hours of injury. Most benefit if given within 1 hour.',
      },
      monitoring: 'CBC, coagulation studies, fibrinogen, calcium q4-6h during resuscitation. Target Hgb >7, platelets >50k, fibrinogen >150.',
    },
    next: 'peds-trauma-secondary',

    summary: 'MTP 1:1:1 ratio; TXA 15 mg/kg within 3h; calcium replacement with transfusion; permissive hypotension NOT for TBI',
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 3: HEAD TRAUMA
  // =====================================================================

  {
    id: 'peds-trauma-head',
    type: 'info',
    module: 3,
    title: 'Pediatric Head Trauma: Overview',
    body: '**TBI is the leading cause of death in pediatric trauma.** Anatomic differences affect injury patterns:\n\n**Pediatric-specific considerations:**\n- **Larger head-to-body ratio** --> head more likely to be injured in falls/MVC\n- **Thinner calvarium** --> less protection, but skull fractures more common\n- **Brain less myelinated** --> more susceptible to diffuse axonal injury\n- **Open fontanelles/sutures** (infants) --> can accommodate some volume expansion but also mask early signs of elevated ICP\n- **Higher water content** --> more vulnerable to edema\n\n**PECARN criteria** should be used to guide CT imaging decisions in minor head trauma (GCS 14-15). Avoids unnecessary radiation while identifying clinically important TBI.\n\n**Assume cervical spine injury** until cleared - immobilize during evaluation.\n\n**Non-accidental trauma (NAT):** Maintain high index of suspicion for abusive head trauma, especially in:\n- Infants <1 year\n- Subdural hematomas without significant mechanism\n- Retinal hemorrhages\n- History inconsistent with injury pattern [2][6][7]',
    citation: [2, 6, 7],
    calculatorLinks: [
      { id: 'pecarn-head-ct', label: 'PECARN Head CT Decision Rule' },
      { id: 'peds-gcs', label: 'Pediatric GCS Calculator' },
    ],
    next: 'peds-trauma-head-severity',

    summary: 'TBI leading cause of pediatric trauma death; use PECARN for mild TBI imaging; high NAT suspicion in infants with SDH',
  },

  {
    id: 'peds-trauma-head-severity',
    type: 'question',
    module: 3,
    title: 'Head Trauma Severity Assessment',
    body: '**Pediatric GCS modifications:**\n\nVerbal response for preverbal children:\n- 5: Coos, babbles, appropriate crying\n- 4: Irritable, crying\n- 3: Cries to pain\n- 2: Moans to pain\n- 1: No response\n\n**Classification:**\n- **Mild TBI:** GCS 14-15 (use PECARN for imaging decision)\n- **Moderate TBI:** GCS 9-13 (CT indicated, observation vs admission)\n- **Severe TBI:** GCS 3-8 (intubate, CT, ICU, neurosurgery)\n\n**Red flags requiring emergent intervention:**\n- GCS <=8 or rapidly declining GCS\n- Unequal pupils or pupil unreactive to light\n- Cushing triad (HTN, bradycardia, irregular respirations)\n- Open skull fracture\n- Signs of herniation\n\nWhat is the GCS severity?',
    citation: [2, 7],
    options: [
      { label: 'Mild (GCS 14-15)', description: 'Alert, minor symptoms', next: 'peds-trauma-pecarn' },
      { label: 'Moderate (GCS 9-13)', description: 'Confused, responds to voice/pain', next: 'peds-trauma-mod-tbi', urgency: 'urgent' },
      { label: 'Severe (GCS <=8)', description: 'Obtunded, comatose, posturing', next: 'peds-trauma-severe-tbi', urgency: 'critical' },
    ],

    summary: 'Mild GCS 14-15: PECARN; moderate GCS 9-13: CT + observe; severe GCS <=8: intubate + CT + ICU + neurosurgery',
  },

  {
    id: 'peds-trauma-pecarn',
    type: 'info',
    module: 3,
    title: 'PECARN Head CT Decision Rule',
    body: '**PECARN criteria for children with GCS 14-15 after blunt head trauma.**\n\n**Age <2 years - CT indicated if ANY of:**\n- GCS <15\n- Palpable skull fracture\n- Altered mental status (agitation, somnolence, repetitive questioning, slow response)\n- Loss of consciousness >=5 seconds\n- Severe mechanism (MVC with ejection/death/rollover, pedestrian/cyclist vs vehicle, fall >3 feet, head struck by high-impact object)\n- Acting abnormally per parent\n\n**Age >=2 years - CT indicated if ANY of:**\n- GCS <15\n- Signs of basilar skull fracture (Battle sign, raccoon eyes, hemotympanum, CSF otorrhea/rhinorrhea)\n- Altered mental status\n- LOC\n- Vomiting\n- Severe mechanism (MVC with ejection/death/rollover, pedestrian/cyclist vs vehicle, fall >5 feet, head struck by high-impact object)\n- Severe headache\n\n**If NO criteria present:** <0.05% risk of clinically important TBI --> observation over CT is reasonable.\n\n**If intermediate risk:** Consider observation vs CT based on clinical judgment, mechanism, parental preference [6][7]',
    citation: [6, 7],
    calculatorLinks: [
      { id: 'pecarn-head-ct', label: 'PECARN Head CT Decision Rule' },
    ],
    next: 'peds-trauma-mild-tbi-dispo',

    summary: 'PECARN: <2yr check skull fx, AMS, LOC >=5s, severe mechanism; >=2yr check basilar fx signs, AMS, LOC, vomiting, severe HA',
  },

  {
    id: 'peds-trauma-mild-tbi-dispo',
    type: 'result',
    module: 3,
    title: 'Mild TBI Disposition',
    body: '**Mild TBI (GCS 14-15) with negative CT or low-risk by PECARN:**\n\n**Discharge criteria:**\n- GCS returns to 15 and stable\n- No persistent vomiting\n- Reliable caregiver with return precautions\n- Can be observed at home\n\n**Return precautions (give written instructions):**\n- Worsening headache not relieved by acetaminophen/ibuprofen\n- Repeated vomiting (>2 episodes)\n- Increasing confusion or difficulty arousing\n- Seizures\n- Clear fluid from nose or ears\n- Weakness or numbness\n- Unequal pupils\n- Unusual behavior\n\n**Concussion management:**\n- Cognitive and physical rest x 24-48 hours\n- Gradual return to school/activities\n- No contact sports until cleared by provider\n- Follow-up with PCP or concussion specialist in 1-2 weeks\n- Provide concussion education materials [7]',
    recommendation: 'Discharge with written head injury instructions. Return precautions for worsening headache, vomiting, confusion, seizure, clear fluid from nose/ears, weakness, unequal pupils. PCP follow-up in 1-2 weeks. No contact sports until medically cleared.',
    confidence: 'recommended',
    citation: [7],
  },

  {
    id: 'peds-trauma-mod-tbi',
    type: 'info',
    module: 3,
    title: 'Moderate TBI Management (GCS 9-13)',
    body: '**Moderate TBI requires CT imaging and close observation.**\n\n**Initial management:**\n1. ABCs with c-spine precautions\n2. Avoid hypoxia (SpO2 >94%) and hypotension\n3. Head of bed elevated 30 degrees (if no spinal injury)\n4. CT head without contrast - STAT\n5. Consider CT c-spine or MRI if clearing difficult\n\n**CT findings requiring neurosurgical consultation:**\n- Epidural hematoma (any size)\n- Subdural hematoma >5mm or with midline shift\n- Parenchymal contusion/hemorrhage\n- Depressed skull fracture\n- Pneumocephalus\n\n**Disposition:**\n- Admit for neurologic observation (minimum 24 hours)\n- Serial neuro checks q1h initially\n- Repeat CT if clinical deterioration\n- Pediatric ICU if declining or concerning imaging [2][7]',
    citation: [2, 7],
    next: 'peds-trauma-dispo',

    summary: 'Avoid hypoxia/hypotension; HOB 30; CT head STAT; neurosurgery for EDH, SDH >5mm, depressed skull fx; admit 24h minimum',
  },

  {
    id: 'peds-trauma-severe-tbi',
    type: 'info',
    module: 3,
    title: 'Severe TBI Management (GCS <=8)',
    body: '**GCS <=8 = INTUBATE.** Severe TBI is a neurosurgical emergency.\n\n**Airway management:**\n- RSI with c-spine inline stabilization\n- Video laryngoscopy preferred\n- Avoid hypoxia and hypotension during intubation\n- Target ETCO2 35-40 mmHg (avoid hyperventilation unless herniating)\n\n**ICP management:**\n- HOB 30 degrees, head midline\n- Normoventilation (PaCO2 35-40)\n- Avoid hyperthermia (target normothermia)\n- **Hyperosmolar therapy if signs of herniation:**\n  - **3% saline:** 3-5 mL/kg IV over 10-20 min\n  - **Mannitol:** 0.5-1 g/kg IV (if no hypotension)\n- Seizure prophylaxis: Levetiracetam 20 mg/kg or phenytoin 20 mg/kg\n\n**Blood pressure targets:**\n- Avoid hypotension (SBP <5th percentile for age)\n- Target age-appropriate normal BP to maintain CPP\n- CPP = MAP - ICP; target CPP >40-50 mmHg (age-dependent)\n\n**Herniation signs (emergency treatment):**\n- Blown pupil (unilateral dilated, unreactive)\n- Cushing triad\n- Posturing (decorticate or decerebrate)\n- Acute GCS drop >=2 points\n--> Immediate hyperventilation to ETCO2 30-35 + hyperosmolar therapy [2][7][8]',
    citation: [2, 7, 8],
    treatment: {
      firstLine: {
        drug: '3% Hypertonic Saline',
        dose: '3-5 mL/kg',
        route: 'IV over 10-20 min',
        frequency: 'May repeat PRN for ICP crisis',
        duration: 'Until ICP controlled',
        notes: 'Can give via peripheral IV. Preferred over mannitol in hypotensive patients.',
        confidence: 'critical',
      },
      alternative: {
        drug: 'Mannitol',
        dose: '0.5-1 g/kg',
        route: 'IV over 15-20 min',
        frequency: 'May repeat q4-6h',
        duration: 'Until ICP controlled',
        notes: 'Avoid if hypotensive. Monitor serum osmolality (keep <320).',
      },
      monitoring: 'Neuro checks q15min. Serial CT if deterioration. Monitor ICP if available. Target CPP >40-50 mmHg.',
    },
    next: 'peds-trauma-dispo',

    summary: 'GCS <=8 = INTUBATE; 3% saline 3-5 mL/kg for herniation; normoventilation PaCO2 35-40; target CPP >40-50 mmHg',
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 4: THORACOABDOMINAL TRAUMA
  // =====================================================================

  {
    id: 'peds-trauma-torso',
    type: 'info',
    module: 4,
    title: 'Thoracoabdominal Trauma: Overview',
    body: '**Pediatric torso anatomy increases vulnerability:**\n\n**Chest:**\n- Compliant chest wall --> pulmonary contusion WITHOUT rib fractures\n- Mediastinum mobile --> more susceptible to tension physiology\n- **Rib fractures in children = HIGH ENERGY mechanism** (consider NAT in young children)\n\n**Abdomen:**\n- Solid organs (liver, spleen) relatively larger and less protected\n- Abdominal wall musculature less developed\n- Bladder is intra-abdominal (higher injury risk)\n- Kidneys less protected by perirenal fat\n\n**Key exam findings:**\n- **Seatbelt sign:** Ecchymosis across abdomen --> high risk for hollow viscus injury, lumbar spine fracture (Chance fracture)\n- **Handlebar injury:** Direct blow to epigastrium --> pancreatic/duodenal injury\n- **Abdominal distension:** May indicate hemorrhage or hollow viscus injury\n\n**Diagnostic approach:**\n- **FAST exam:** Sensitive for free fluid but less sensitive in children; negative FAST does not rule out injury\n- **CT abdomen/pelvis with IV contrast:** Study of choice if stable; identify solid organ injury grade [1][9]',
    citation: [1, 9],
    next: 'peds-trauma-torso-eval',

    summary: 'Compliant chest = contusion without rib fx; rib fx = HIGH energy; seatbelt sign = hollow viscus injury; FAST less sensitive in peds',
  },

  {
    id: 'peds-trauma-torso-eval',
    type: 'question',
    module: 4,
    title: 'Thoracoabdominal Evaluation',
    body: '**FAST exam interpretation in children:**\n- Less sensitive than in adults (~50-75%)\n- Negative FAST does NOT rule out solid organ injury\n- Useful for rapid identification of free fluid in unstable patient\n\n**CT imaging:**\n- Gold standard for stable patients with torso trauma\n- CT chest if significant mechanism or abnormal CXR\n- CT abdomen/pelvis with IV contrast for abdominal evaluation\n- Consider IV contrast timing for solid organ injury grading\n\n**Solid organ injury grading drives management:**\n- Most pediatric liver/spleen injuries are managed NON-OPERATIVELY\n- Higher grades may still be observed with hemodynamic stability\n- Surgery typically reserved for hemodynamic instability or ongoing transfusion needs\n\nWhat is the clinical scenario?',
    citation: [1, 9],
    options: [
      { label: 'Blunt abdominal trauma - STABLE', description: 'Abdominal tenderness, seatbelt sign, stable vitals', next: 'peds-trauma-solid-organ' },
      { label: 'Blunt abdominal trauma - UNSTABLE', description: 'Positive FAST, hypotension, peritonitis', next: 'peds-trauma-abd-unstable', urgency: 'critical' },
      { label: 'Chest trauma', description: 'Respiratory distress, chest wall injury, pneumo/hemothorax', next: 'peds-trauma-chest', urgency: 'urgent' },
    ],
  },

  {
    id: 'peds-trauma-solid-organ',
    type: 'info',
    module: 4,
    title: 'Solid Organ Injury Management',
    body: '**Non-operative management (NOM) is standard for most pediatric solid organ injuries.**\n\n**APSA guidelines for liver/spleen injuries:**\n\n| Grade | ICU Days | Hospital Days | Activity Restriction |\n|-------|----------|---------------|---------------------|\n| I | 0 | 2 | 3 weeks |\n| II | 0 | 3 | 4 weeks |\n| III | 0 | 4 | 5 weeks |\n| IV | 1 | 5 | 6 weeks |\n\n**NOM criteria:**\n- Hemodynamically stable or responds to resuscitation\n- No peritonitis\n- No other indication for laparotomy\n- Ability to monitor in appropriate setting\n\n**Monitoring:**\n- Serial abdominal exams\n- Serial Hgb (q6h initially, then q12-24h)\n- Bed rest with gradual advancement\n- Repeat imaging only if clinical deterioration\n\n**Indications for surgery:**\n- Hemodynamic instability despite resuscitation\n- Transfusion requirement >40 mL/kg in 24h\n- Peritonitis (hollow viscus injury)\n- Ongoing hemorrhage\n\n**Note:** Contrast blush on CT may indicate active extravasation - consider IR angioembolization if available [9][10]',
    citation: [9, 10],
    next: 'peds-trauma-dispo',

    summary: 'NOM standard for most peds solid organ injuries; APSA guidelines by grade; surgery only for instability or >40 mL/kg/24h transfusion',
  },

  {
    id: 'peds-trauma-abd-unstable',
    type: 'info',
    module: 4,
    title: 'Unstable Abdominal Trauma',
    body: '**Hemodynamically unstable abdominal trauma = surgical emergency.**\n\n**Immediate actions:**\n1. Massive transfusion protocol activation\n2. Pediatric surgery/trauma surgery STAT\n3. Prepare for emergent laparotomy\n4. Bedside FAST if not already done\n\n**Decision pathway:**\n- **Positive FAST + unstable** --> OR for damage control laparotomy\n- **Negative FAST + unstable** --> Consider other sources (chest, pelvis, external)\n- If no other source identified and high suspicion --> DPL or OR\n\n**Damage control principles:**\n- Control hemorrhage (packing, ligation)\n- Control contamination (staple/tie off bowel)\n- Temporary abdominal closure\n- ICU resuscitation\n- Planned return to OR in 24-48h for definitive repair\n\n**Do NOT delay surgery for CT** in unstable patients. If patient responds to initial resuscitation and stabilizes, CT may be considered. [1][9]',
    citation: [1, 9],
    treatment: {
      firstLine: {
        drug: 'Massive Transfusion Protocol',
        dose: 'pRBC:FFP:Platelets 1:1:1 by volume',
        route: 'IV',
        frequency: 'Continuous until hemorrhage controlled',
        duration: 'Until hemostasis achieved',
        notes: 'Start with 10-20 mL/kg of each product. TXA 15 mg/kg load, then 2 mg/kg/hr.',
        confidence: 'critical',
      },
      monitoring: 'BP, HR, UOP, serial Hgb, coags, TEG/ROTEM if available. Surgical consultation STAT.',
    },
    next: 'peds-trauma-dispo',
  },

  {
    id: 'peds-trauma-chest',
    type: 'info',
    module: 4,
    title: 'Pediatric Chest Trauma',
    body: '**Chest trauma in children is less common but can be rapidly fatal.**\n\n**Key differences from adults:**\n- Compliant chest wall = pulmonary contusion WITHOUT rib fractures\n- **Rib fractures indicate HIGH ENERGY transfer** - search for associated injuries\n- Mobile mediastinum = higher risk of tension physiology\n- First rib fracture = major vascular injury until proven otherwise\n\n**Immediate life threats (address in primary survey):**\n- **Traumatic tension pneumothorax:** Immediate finger/open thoracostomy by a trained clinician at the 4th/5th intercostal space, anterior axillary line, followed by emergency chest drain.\n  - Adapt technique to the child’s size; use careful instrument-assisted entry when the interspace cannot accommodate a finger.\n  - Needle decompression is a fallback if open decompression would be delayed. Do not wait for imaging.\n  - In traumatic cardiac arrest, perform bilateral thoracostomies.\n- **Open pneumothorax:** 3-sided occlusive dressing --> chest tube\n- **Massive hemothorax:** Chest tube --> consider thoracotomy if >15 mL/kg initial output or >2-4 mL/kg/hr ongoing\n- **Cardiac tamponade:** Pericardiocentesis or ED thoracotomy\n- **Flail chest:** Mechanical ventilation support, pain control\n\n**Chest tube sizing:**\n- Infant: 10-12 Fr\n- Toddler: 16-20 Fr\n- School age: 20-28 Fr\n- Adolescent: 28-32 Fr\n\n**Pulmonary contusion:**\n- May not be apparent on initial CXR (develops over 6-24h)\n- Supportive care, oxygen, pain control\n- Avoid fluid overload\n- Mechanical ventilation if severe [1][2]',
    citation: [1, 2, 15],
    next: 'peds-trauma-dispo',

    summary: 'Rib fx in kids = high energy; traumatic tension PTX: finger/open thoracostomy by trained clinician, needle fallback if delayed; hemothorax >15 mL/kg initial = consider thoracotomy',
  },

  // =====================================================================
  // MODULE 5: ORTHOPEDIC TRAUMA
  // =====================================================================

  {
    id: 'peds-trauma-ortho',
    type: 'info',
    module: 5,
    title: 'Pediatric Orthopedic Trauma',
    body: '**Pediatric bones are different:**\n\n- **Physis (growth plate)** is the weakest point --> Salter-Harris fractures\n- More porous, elastic bone --> greenstick, buckle (torus) fractures\n- Thicker periosteum --> remodeling potential is excellent\n- Growth disturbance can occur with physeal injuries\n\n**Unique pediatric fracture patterns:**\n- **Greenstick:** Incomplete fracture, one cortex intact\n- **Torus (buckle):** Compression fracture, no cortical break\n- **Plastic deformation:** Bowing without discrete fracture line\n- **Salter-Harris:** Physeal injuries (see next node)\n\n**High-risk fractures requiring urgent orthopedic consultation:**\n- Open fractures\n- Fractures with neurovascular compromise\n- Salter-Harris III, IV, V\n- Supracondylar humerus fractures (compartment syndrome, vascular injury)\n- Femur fractures (high energy, blood loss, associated injuries)\n- Pelvic fractures\n\n**Always consider NAT** with fractures in non-ambulatory children or multiple fractures in different stages of healing [2][11]',
    citation: [2, 11],
    next: 'peds-trauma-salter',

    summary: 'Physis is weakest point; Salter-Harris fractures; greenstick/buckle unique to kids; always consider NAT in non-ambulatory children',
  },

  {
    id: 'peds-trauma-salter',
    type: 'info',
    module: 5,
    title: 'Salter-Harris Classification',
    body: '**SALTR mnemonic for physeal fractures:**\n\n| Type | Description | Mnemonic | Prognosis |\n|------|-------------|----------|-----------|\n| I | Through physis only | **S**lipped | Good |\n| II | Through physis + metaphysis | **A**bove | Good |\n| III | Through physis + epiphysis (intra-articular) | **L**ower | Guarded |\n| IV | Through metaphysis + physis + epiphysis | **T**hrough | Poor |\n| V | Crush injury to physis | c**R**ush | Poor |\n\n**Management principles:**\n- **Type I & II:** Usually closed reduction, casting. Good prognosis.\n- **Type III & IV:** Often require ORIF. Risk of growth arrest, angular deformity.\n- **Type V:** Diagnosed retrospectively when growth arrest occurs. High risk of deformity.\n\n**Key points:**\n- X-rays may initially appear normal in Type I and V --> clinical diagnosis\n- Compare to contralateral side if uncertain\n- Follow up in 10-14 days if high suspicion with negative initial films\n- Parents should be counseled about risk of growth disturbance in higher grades [11]',
    citation: [11],
    calculatorLinks: [
      { id: 'salter-harris', label: 'Salter-Harris Classification Guide', kind: 'info' },
    ],
    next: 'peds-trauma-compartment',

    summary: 'SALTR: I=Slipped, II=Above, III=Lower (intra-articular), IV=Through, V=cRush; III-V need ORIF and have growth arrest risk',
    skippable: true,
  },

  {
    id: 'peds-trauma-compartment',
    type: 'info',
    module: 5,
    title: 'Compartment Syndrome in Children',
    body: '**Compartment syndrome is a CLINICAL DIAGNOSIS. Do not wait for pressure measurement.**\n\n**Classic 6 Ps (late signs - do not wait for all):**\n- **P**ain out of proportion (especially with passive stretch)\n- **P**ressure (tense compartment)\n- **P**aresthesias\n- **P**ulselessness (late)\n- **P**allor (late)\n- **P**aralysis (late)\n\n**Pediatric challenges:**\n- Children may not articulate symptoms well\n- **"3 As" in children:** Anxiety, Agitation, increasing Analgesic requirements\n- Pain out of proportion is the most reliable early sign\n- Passive stretch pain is highly sensitive\n\n**High-risk injuries:**\n- Supracondylar humerus fractures (forearm compartments)\n- Tibial fractures (leg compartments)\n- Crush injuries\n- Circumferential burns\n- Tight casts/splints\n\n**Management:**\n- Remove all circumferential dressings/casts immediately\n- Keep limb at heart level (not elevated)\n- Emergent orthopedic consultation\n- Fasciotomy within 6 hours to prevent irreversible damage\n\n**Compartment pressure:** If measured, >30 mmHg or within 30 mmHg of diastolic pressure (delta P <30) indicates compartment syndrome [11][12]',
    citation: [11, 12],
    next: 'peds-trauma-dispo',

    summary: 'Clinical diagnosis; pain out of proportion + passive stretch pain most reliable; 3 As in kids: anxiety, agitation, increasing analgesics',
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 6: DISPOSITION
  // =====================================================================

  {
    id: 'peds-trauma-dispo',
    type: 'question',
    module: 6,
    title: 'Disposition Planning',
    body: '**Trauma center transfer criteria (pediatric-specific):**\n\n**Transfer to Pediatric Trauma Center if:**\n- GCS <14 or declining GCS\n- Intubated or requiring airway intervention\n- Multisystem trauma\n- Solid organ injury grade III or higher\n- Pelvic fracture with hemodynamic instability\n- Spinal cord injury or unstable spine fracture\n- Penetrating trauma to head, neck, torso\n- Significant burns (>10% TBSA, face/hands/feet/perineum, inhalation)\n- Crush injury or amputation proximal to wrist/ankle\n- Facilities inadequate for pediatric care\n\n**Non-accidental trauma evaluation should be performed when indicated** - this is mandated reporting.\n\nWhat is the disposition?',
    citation: [1, 2],
    calculatorLinks: [
      { id: 'nat-screening', label: 'NAT Screening Tool' },
    ],
    options: [
      { label: 'Transfer to Pediatric Trauma Center', description: 'Meets transfer criteria or resources inadequate', next: 'peds-trauma-transfer', urgency: 'urgent' },
      { label: 'Admit to local hospital', description: 'Stable, does not meet transfer criteria, capable facility', next: 'peds-trauma-admit' },
      { label: 'Discharge with follow-up', description: 'Minor injury, stable, reliable follow-up', next: 'peds-trauma-discharge' },
      { label: 'NAT concern - additional workup', description: 'History inconsistent, concerning injury pattern', next: 'peds-trauma-nat', urgency: 'urgent' },
    ],
  },

  {
    id: 'peds-trauma-transfer',
    type: 'result',
    module: 6,
    title: 'Trauma Center Transfer',
    body: '**Stabilize before transfer. Do not delay transfer for non-essential interventions.**\n\n**Pre-transfer checklist:**\n- Airway secured if needed (intubate before transport if any concern)\n- Two large-bore IVs or IO access\n- Ongoing resuscitation as needed\n- C-spine immobilized\n- Chest tubes placed if indicated (do not clamp)\n- Foley catheter if abdominal/pelvic trauma\n- NG/OG tube if indicated\n- All imaging sent with patient\n- Blood products continued if massive transfusion ongoing\n- Warm blankets, heated transport if available\n\n**Communication:**\n- Direct physician-to-physician report to receiving team\n- Include mechanism, injuries identified, interventions performed, current status\n- Estimated transport time\n\n**Family:**\n- Explain need for transfer\n- Provide directions to receiving hospital\n- Consider allowing family member in transport if stable [1][2]',
    recommendation: 'Stabilize and transfer to Pediatric Trauma Center. Secure airway before transport if any concern. Ensure ongoing resuscitation during transport. Direct MD-to-MD report to receiving facility.',
    confidence: 'definitive',
    citation: [1, 2],
  },

  {
    id: 'peds-trauma-admit',
    type: 'result',
    module: 6,
    title: 'Admission to Local Hospital',
    body: '**Admission criteria and monitoring:**\n\n**Admit to ICU if:**\n- GCS <14\n- Hemodynamically unstable or required significant resuscitation\n- Solid organ injury grade III+\n- Chest trauma requiring chest tube\n- Intubated\n- Multiple injuries\n\n**Admit to floor if:**\n- Stable with isolated injury\n- Low-grade solid organ injury for observation\n- Isolated fracture requiring pain management\n- Head injury requiring observation (per PECARN/clinical judgment)\n\n**Monitoring:**\n- Serial neuro checks (q1h if head injury, then space to q2-4h)\n- Serial abdominal exams if torso trauma\n- Serial Hgb if hemorrhage concern\n- Pain assessment and management\n- DVT prophylaxis if immobilized >48h (SCDs, consider chemical prophylaxis in adolescents)\n\n**Subspecialty involvement:**\n- Pediatric surgery/trauma surgery\n- Neurosurgery if TBI\n- Orthopedics if fractures\n- Child protective services if NAT concern [1][2]',
    recommendation: 'Admit to appropriate level of care based on injury severity. Serial exams and labs as indicated. Early subspecialty involvement. DVT prophylaxis if immobilized.',
    confidence: 'recommended',
    citation: [1, 2],
  },

  {
    id: 'peds-trauma-discharge',
    type: 'result',
    module: 6,
    title: 'Discharge Criteria & Instructions',
    body: '**Discharge criteria:**\n- Hemodynamically stable\n- Pain controlled with oral medications\n- No concerning examination findings\n- Reliable caregiver who understands return precautions\n- Follow-up arranged\n\n**Discharge instructions should include:**\n- Specific injury diagnosed\n- Medications prescribed with weight-based dosing\n- Activity restrictions (time-specific when possible)\n- Signs/symptoms requiring immediate return\n- Follow-up appointments (PCP, specialist)\n\n**Return precautions (customize to injury):**\n- Worsening pain not relieved by medication\n- Fever >38.5C (101.3F)\n- Vomiting\n- Change in mental status\n- Difficulty breathing\n- Increasing swelling\n- Numbness or weakness\n- Signs of infection (redness, warmth, drainage)\n\n**Provide written instructions in family\'s preferred language when possible.**',
    recommendation: 'Discharge with written injury-specific instructions, return precautions, and follow-up appointments. Ensure caregiver understanding before discharge.',
    confidence: 'recommended',
    citation: [1],
  },

  {
    id: 'peds-trauma-nat',
    type: 'info',
    module: 6,
    title: 'Non-Accidental Trauma (NAT) Evaluation',
    body: '**High index of suspicion for NAT in pediatric trauma.**\n\n**TEN-4-FACESp rule - bruising concerning for abuse:**\n- **T**orso bruising\n- **E**ar bruising\n- **N**eck bruising\n- In children **<4 years** or **any age non-mobile**\n- **F**renulum injury\n- **A**ngle of jaw\n- **C**heeks\n- **E**yelids\n- **S**ubconjunctival hemorrhage\n- In **p**re-mobile infants (any bruising)\n\n**Red flags:**\n- Injury inconsistent with developmental stage\n- Changing or inconsistent history\n- Delay in seeking care\n- Multiple injuries in different stages of healing\n- Patterned injuries (belt marks, bite marks, cigarette burns)\n- Subdural hematomas in infants without significant mechanism\n- Retinal hemorrhages\n- Metaphyseal corner fractures ("bucket handle")\n\n**Required workup when NAT suspected:**\n- Skeletal survey (mandatory <2 years, consider up to 5 years)\n- Head CT (mandatory <6 months, consider up to 2 years)\n- Labs: CBC, CMP, LFTs, amylase/lipase, PT/PTT\n- Ophthalmology consult for dilated fundoscopic exam\n- Full skin exam with photo documentation\n\n**Report to CPS** - this is mandated. You are not investigating, you are reporting concern.\n\n[NAT Screening Tool](#/tree/nat-screening) [13][14]',
    citation: [13, 14],
    calculatorLinks: [
      { id: 'nat-screening', label: 'NAT Screening Tool' },
    ],
    next: 'peds-trauma-nat-report',

    summary: 'TEN-4-FACESp rule for concerning bruising; skeletal survey mandatory <2yr; CPS reporting is mandated — do not need certainty',
    safetyLevel: 'critical',
  },

  {
    id: 'peds-trauma-nat-report',
    type: 'result',
    module: 6,
    title: 'NAT Reporting & Documentation',
    body: '**Mandatory reporting requirements:**\n\n**Healthcare providers are mandated reporters.** If you suspect abuse, you MUST report. You do not need certainty.\n\n**Report to:**\n- Child Protective Services (CPS) - state-specific hotline\n- Law enforcement if immediate danger\n- Hospital child protection team/social work\n\n**Documentation (critical for legal proceedings):**\n- Detailed history (use quotes when possible)\n- Who provided history and their relationship to child\n- Developmental milestones\n- Objective physical exam findings\n- Detailed injury descriptions with measurements, photos\n- All imaging and lab results\n- Clinical impression\n- Report made to CPS (include case number)\n\n**Safety planning:**\n- Child may need to be admitted for safety even if medically stable\n- CPS will determine safe discharge plan\n- Do NOT discharge to suspected abuser without CPS clearance\n\n**Support:**\n- Involve hospital social work\n- Child life specialist if available\n- Communicate with family professionally and non-judgmentally\n- You are protecting the child - this is your primary obligation [13][14]',
    recommendation: 'Mandatory reporting to CPS. Thorough documentation with quotes and photos. Do not discharge to suspected abuser. Hospital social work and child protection team involvement.',
    confidence: 'definitive',
    citation: [13, 14],
  },

];

export const PEDS_TRAUMA_NODE_COUNT = PEDS_TRAUMA_NODES.length;

export const PEDS_TRAUMA_MODULE_LABELS = [
  'Initial Assessment',
  'Hemorrhage Control',
  'Head Trauma',
  'Thoracoabdominal Trauma',
  'Orthopedic Trauma',
  'Disposition',
];

export const PEDS_TRAUMA_CITATIONS: Citation[] = [
  { num: 1, text: 'American College of Surgeons. Advanced Trauma Life Support (ATLS) 10th Edition. 2018.' },
  { num: 2, text: 'American Academy of Pediatrics, American College of Emergency Physicians. APLS: The Pediatric Emergency Medicine Resource, 6th Edition. 2020.' },
  { num: 3, text: 'Lubitz DS, et al. A rapid method for estimating weight and resuscitation drug dosages from length in the pediatric age group. Ann Emerg Med. 1988;17(6):576-581. PMID: 3377285' },
  { num: 4, text: 'Pediatric Critical Care Transfusion and Anemia Expertise Initiative (TAXI). Recommendations on Red Blood Cell Transfusion in Critically Ill Children with Non-Life Threatening Bleeding or Hemorrhagic Shock. 2018. https://pmc.ncbi.nlm.nih.gov/articles/PMC6121734/' },
  { num: 5, text: 'Russell RT, et al. Pediatric traumatic hemorrhagic shock consensus conference recommendations. J Trauma Acute Care Surg. 2023;94(1S Suppl 1):S2-S10. https://pubmed.ncbi.nlm.nih.gov/36245074/' },
  { num: 6, text: 'Kuppermann N, et al. Identification of children at very low risk of clinically-important brain injuries after head trauma: a prospective cohort study (PECARN). Lancet. 2009;374(9696):1160-1170. PMID: 19758692' },
  { num: 7, text: 'Kochanek PM, et al. Guidelines for the Management of Pediatric Severe Traumatic Brain Injury, Third Edition. Pediatr Crit Care Med. 2019;20(3S Suppl 1):S1-S82. PMID: 30829890' },
  { num: 8, text: 'Kochanek PM, et al. Guidelines for the Management of Pediatric Severe Traumatic Brain Injury, Third Edition: Update of the Brain Trauma Foundation Guidelines. Pediatr Crit Care Med. 2019;20(3S Suppl 1):S1-S82. https://pubmed.ncbi.nlm.nih.gov/30829890/' },
  { num: 9, text: 'Stylianos S, et al. APSA Trauma Committee. Evidence-based guidelines for resource utilization in children with isolated spleen or liver injury. J Pediatr Surg. 2000;35(2):164-167. PMID: 10693661' },
  { num: 10, text: 'Notrica DM, et al. Nonoperative management of blunt liver and spleen injury in children: Evaluation of the ATOMAC guideline using GRADE. J Trauma Acute Care Surg. 2015;79(4):683-693. https://pubmed.ncbi.nlm.nih.gov/26402546/' },
  { num: 11, text: 'Salter RB, Harris WR. Injuries Involving the Epiphyseal Plate. J Bone Joint Surg Am. 1963;45(3):587-622.' },
  { num: 12, text: 'Livingston K, Glotzbecker M, Miller PE, Hresko MT, Hedequist D, Shore BJ. Pediatric Nonfracture Acute Compartment Syndrome: A Review of 39 Cases. J Pediatr Orthop. 2016;36(7):685-690. https://pubmed.ncbi.nlm.nih.gov/26019026/' },
  { num: 13, text: 'Christian CW, AAP Committee on Child Abuse and Neglect. The Evaluation of Suspected Child Physical Abuse. Pediatrics. 2015;135(5):e1337-e1354. PMID: 25917988' },
  { num: 14, text: 'Pierce MC, et al. Bruising characteristics from unintentional injuries in children: the TEN-4-FACESp rule. Pediatrics. 2021;148(1):e2020034637. PMID: 34127554' },
  { num: 15, text: "Resuscitation Council UK. Paediatric Life Support (basic and advanced), 2025. Tension pneumothorax: finger thoracostomy in trauma followed by emergency chest drain. https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines ; Royal Children\u2019s Hospital. Trauma: primary survey. https://www.rch.org.au/clinicalguide/guideline_index/Major_paediatric_trauma_the_primary_survey/" },
  { num: 16, text: 'American College of Surgeons Committee on Trauma. Trauma Quality Improvement Program Best Practices Guidelines: Transfusion in Trauma. November 2026. https://www.facs.org/best-practices-guidelines/transfusion-in-trauma' },
];
