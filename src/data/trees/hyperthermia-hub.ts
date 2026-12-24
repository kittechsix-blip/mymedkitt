// MedKitt - Hyperthermia Hub (six-step chief-complaint hub)
// Sick check, sorting questions, grouped (never ranked) differential with a consult on every
// line, workup, negative workup, likely cause, cooling, disposition. Consults hold the detail.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const HYPERTHERMIA_HUB_CRITICAL_ACTIONS = [
  { text: 'Measure a CORE temperature (rectal/esophageal/bladder) - peripheral temps underestimate; >40C with AMS is a cooling emergency', nodeId: 'hyper-start' },
  { text: 'For temp >40C with altered mental status, start active cooling within minutes - do not wait for the diagnosis', nodeId: 'hyper-cooling' },
  { text: 'Antipyretics (acetaminophen/NSAIDs) do NOT work in true hyperthermia - the set point is normal; the problem is heat dissipation', nodeId: 'hyper-cooling' },
  { text: 'Do not discharge undifferentiated hyperthermia with AMS, rigidity, rhabdomyolysis, or hemodynamic instability', nodeId: 'hyper-dispo' },
];

const c = (id: string) => `[Consult](#/tree/${id})`;
const at = (id: string, node: string) => `[Consult](#/tree/${id}/node/${node})`;
const dx = (name: string, clue: string, ruleOut: string, link: string) => `- **${name}** \u2014 Clue: ${clue} \u00B7 Rule out: ${ruleOut} \u00B7 ${link}`;

const DDX_BODY = [
  'Grouped by what you find. Alphabetical within each group, not ranked. More than one can be true.',
  '',
  '## Heat exposure',
  dx('Heat exhaustion', 'heat or exertion, heavy sweating, weakness, faintness; mental status recovers quickly [4]', 'core temperature and repeated neurologic exam', at('heat-stroke', 'hs-exhaustion')),
  dx('Heat stroke', 'heat or exertion with altered mental status; skin may be sweaty or dry [4]', 'core (rectal) temperature; cool first [4]', c('heat-stroke')),
  '',
  '## Stiff, shaking or clonus',
  dx('Baclofen withdrawal', 'pump failure or missed baclofen, returning spasticity, itching, agitation', 'medication and pump history; call the pump team', at('multiple-sclerosis', 'ms-baclofen-withdrawal')),
  dx('Malignant catatonia', 'mutism, posturing or negativism for days before fever and rigidity [6]', 'psychiatric history, catatonia exam, EEG', c('catatonia')),
  dx('Malignant hyperthermia', 'succinylcholine or volatile anesthetic, rising CO\u2082, masseter or body rigidity [3]', 'stop the trigger and give dantrolene while you check blood gas, potassium and CK [3]', c('malignant-hyperthermia')),
  dx('Neuroleptic malignant syndrome', 'dopamine blocker or stopped dopamine agonist, lead-pipe rigidity, onset over days [6]', 'medication history, CK; diagnosis of exclusion [6]', c('nms')),
  dx('Parkinson drug withdrawal crisis', 'Parkinson disease with missed, stopped or reduced medication', 'medication timing history, CK', at('parkinson-ed', 'pd-pdh')),
  dx('Prolonged seizure', 'ongoing jerking, eye deviation or coma that does not clear', 'glucose, sodium, EEG', c('status-epilepticus')),
  dx('Serotonin syndrome', 'serotonergic drug, clonus, hyperreflexia, sweating, onset within 24 hours [2][5]', 'Hunter criteria: clinical diagnosis [5]', c('serotonin-syndrome')),
  dx('Tetanus', 'wound, trismus, painful spasms with a clear mind, immunization not current', 'clinical diagnosis; no test excludes it', c('tetanus')),
  '',
  '## Drug, poison or withdrawal',
  dx('Alcohol withdrawal', 'tremor, sweating, hallucinations or seizure after stopping alcohol', 'history; exclude infection and head injury', c('alcohol-withdrawal')),
  dx('Anticholinergic toxicity', 'dry flushed skin, large pupils, retention, quiet bowel, delirium [8]', 'medication list, ECG for QRS and QT [8]', c('anticholinergic-toxicity')),
  dx('Burst drug packet', 'body packer or stuffer with sudden agitation, seizure or fever', 'history, imaging, surgical review', c('drug-packer-stuffer')),
  dx('Dinitrophenol (diet or bodybuilding drug)', 'fat-burner use, sweating, tachycardia, tachypnea, rising temperature [13]', 'history; watch glucose, potassium and blood gas [13][14]', 'No consult yet \u2014 first steps: cool early and hard, check glucose and potassium often, call the poison center, admit to ICU; it can progress to death within hours [14]'),
  dx('MAOI overdose or interaction', 'MAOI use, tyramine food or an interacting drug, severe hypertension or clonus', 'medication and diet history, ECG', c('maoi-tyramine')),
  dx('Salicylate toxicity', 'tinnitus, tachypnea, confusion, mixed acid-base picture', 'salicylate level, repeated, with blood gas', c('salicylate')),
  dx('Sedative withdrawal', 'stopped benzodiazepine or GHB: tremor, agitation, seizure', 'medication and substance history', at('sedative-hypnotic-toxicity', 'sedative-hypnotic-toxicity-withdrawal')),
  dx('Stimulant toxicity', 'cocaine or amphetamine use, agitation, sweating, tachycardia, hypertension', 'history, ECG, CK, sodium', c('stimulant-toxicity')),
  '',
  '## Gland or brain',
  dx('Adrenal crisis', 'long-term steroids or adrenal disease, shock not responding', 'cortisol sample, but give hydrocortisone without waiting', c('adrenal-insufficiency')),
  dx('Autoimmune encephalitis', 'subacute psychiatric change, seizures, abnormal movements', 'CSF and antibody panels, MRI, EEG', c('autoimmune-encephalitis')),
  dx('Brain hemorrhage', 'sudden headache, coma or focal signs', 'CT head', c('ich')),
  dx('Pheochromocytoma crisis', 'paroxysms of headache, sweating, palpitations and severe hypertension', 'plasma or urine metanephrines, imaging', at('hypertensive-emergency-adult', 'hypertensive-emergency-adult-exc-pheo')),
  dx('Thyroid storm', 'tachyarrhythmia, agitation, goiter or Graves disease', 'TSH and free T4; treat on clinical grounds', at('thyroid', 'thyroid-storm-confirm')),
  '',
  '## Fever: infection or immune',
  dx('Cytokine release after cancer immunotherapy', 'recent CAR-T or bispecific antibody therapy, hypotension or hypoxia', 'treatment history; exclude infection in parallel', at('oncological-emergencies', 'onc-crs-recognize')),
  dx('Febrile neutropenia', 'recent chemotherapy', 'CBC with differential; antibiotics before the ANC returns', c('febrile-neutropenia')),
  dx('Malaria', 'travel to a malaria area', 'blood smear, plus rapid test if faster; urgent', c('malaria')),
  dx('Meningitis or encephalitis', 'neck stiffness, altered mental status, seizure', 'blood cultures and lumbar puncture; never delay antibiotics for CT or LP', c('meningitis')),
  dx('Sepsis', 'source of infection, rigors, hypotension, immunocompromise', 'lactate, cultures, source search', c('sepsis')),
  dx('Toxic shock syndrome', 'diffuse red rash, hypotension, tampon, packing or wound', 'find and remove the source, cultures', c('staph-tss')),
  dx('Transfusion reaction', 'fever during or soon after blood products', 'stop the transfusion, notify the blood bank', c('blood-transfusions')),
].join('\n');

export const HYPERTHERMIA_HUB_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: RECOGNITION / SICK CHECK
  // =====================================================================
  {
    id: 'hyper-start',
    type: 'info',
    module: 1,
    title: 'Hyperthermia Hub - Core Temp First',
    body: '[Hub Steps Summary](#/info/hyper-steps)\n\n[Hub Stop / Pitfalls](#/info/hyper-stop)\n\n[Skip to the diagnosis list](#/node/hyper-triage)\n\n**First 60 seconds:**\n- **Core temperature** (rectal/esophageal/bladder). Peripheral/oral temps underestimate - a normal axillary temp does not exclude life-threatening core hyperthermia. [4]\n- ABCs, continuous monitoring, IV access, fingerstick glucose.\n- If **core >40C (104F) with altered mental status** -> this is a cooling emergency. Start active cooling NOW ([Cooling Principles](#/node/hyper-cooling)) while you work the cause.\n- Quick scan: drug/medication history, environmental exposure/exertion, muscle tone (rigid vs clonus vs flaccid), pupils, skin (sweating vs dry), recent anesthesia.\n\n**Hyperthermia vs fever - they are not the same:**\n- **Fever** = the hypothalamic set point is RAISED (infection, inflammation). Antipyretics work. Skin can sweat.\n- **True hyperthermia** = set point is NORMAL but heat production exceeds dissipation (heat illness, toxidromes, NMS, thyroid storm). Antipyretics do NOT work. Active cooling does. [2][4]\n\nIf infection physiology is plausible (source, rigors, immunocompromise), run [Sepsis Management](#/tree/sepsis) in parallel - fever and hyperthermia can coexist.\n\n**\u26A0\uFE0F DO NOT MISS**\n1. **Heat stroke** \u2014 Clue: core >40\u00B0C with altered mentation after heat or exertion \u00B7 Rule out: core temperature; immediate active cooling [4] \u00B7 [Consult](#/tree/heat-stroke)\n2. **Malignant hyperthermia** \u2014 Clue: recent anesthesia (succinylcholine or volatile agent), rising CO\u2082, rigidity \u00B7 Rule out: stop the trigger, give dantrolene 2.5 mg/kg IV rapidly ([Malignant Hyperthermia](#/tree/malignant-hyperthermia)), repeat until signs ease, and cool (MHAUS hotline 1-800-644-9737) [3] \u00B7 [Consult](#/tree/malignant-hyperthermia)\n3. **Neuroleptic malignant syndrome** \u2014 Clue: rigidity and hyperthermia with dopamine-blocker exposure \u00B7 Rule out: medication history, CK, exclude other causes [6] \u00B7 [Consult](#/tree/nms)\n4. **Salicylate toxicity** \u2014 Clue: tinnitus, hyperpnea, confusion \u00B7 Rule out: salicylate level and blood gas \u00B7 [Consult](#/tree/salicylate)\n5. **Sepsis or meningitis** \u2014 Clue: infectious source, rigors, hypotension, neck stiffness \u00B7 Rule out: lactate, cultures, lumbar puncture; do not delay antibiotics [10] \u00B7 [Consult](#/tree/sepsis)\n6. **Serotonin syndrome** \u2014 Clue: clonus, hyperreflexia, agitation, serotonergic drugs \u00B7 Rule out: Hunter criteria [5] \u00B7 [Consult](#/tree/serotonin-syndrome)\n7. **Stimulant toxicity** \u2014 Clue: stimulant use, severe agitation, sweating, tachycardia \u00B7 Rule out: history, ECG, CK, sodium \u00B7 [Consult](#/tree/stimulant-toxicity)\n8. **Thyroid storm** \u2014 Clue: fever, tachyarrhythmia, agitation, goiter or Graves history \u00B7 Rule out: TSH and free T4; treat on clinical grounds \u00B7 [Consult](#/tree/thyroid/node/thyroid-storm-confirm)',
    citation: [1, 2, 3, 4, 5, 6, 10],
    calculatorLinks: [{ kind: 'tree', id: 'hyperthermia-hub', node: 'hyper-triage', label: 'Skip to the diagnosis list' }],
    next: 'hyper-ask',
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 2: ASK, DIFFERENTIAL, WORKUP
  // =====================================================================
  {
    id: 'hyper-ask',
    type: 'info',
    module: 2,
    title: 'Hyperthermia \u2014 Five Questions',
    body: 'An ordinary fever in a patient with no heat, drug or toxin story belongs in [Fever](#/tree/fever-hub).\n\n1. **Heat, exercise or a hot room before this?**\n- Yes \u2192 **Heat exposure**\n\n2. **Stiff, jerking, or with clonus? Any anesthetic, antipsychotic, antidepressant, or missed Parkinson or baclofen dose?**\n- Yes \u2192 **Stiff, shaking or clonus**\n\n3. **Pupils, skin and bowel sounds: wet or dry? Any overdose, stimulant or stopped alcohol or sedative?**\n- Dry and flushed, wet and agitated, breathing fast, or recent withdrawal \u2192 **Drug, poison or withdrawal**\n\n4. **Goiter, eye signs, steroid use, a new brain sign or a sudden severe headache?**\n- Yes \u2192 **Gland or brain**\n\n5. **Rigors, a source of infection, low white count, transfusion or cancer treatment?**\n- Yes \u2192 **Fever: infection or immune**',
    citation: [1, 2],
    next: 'hyper-ddx',
  },
  {
    id: 'hyper-ddx',
    type: 'info',
    module: 2,
    title: 'Hyperthermia \u2014 Differential',
    body: DDX_BODY,
    citation: [2, 3, 4, 5, 6, 8, 13, 14],
    next: 'hyper-workup',
  },
  {
    id: 'hyper-workup',
    type: 'info',
    module: 2,
    title: 'Hyperthermia \u2014 Workup',
    body: '**For everyone**\n- Core temperature (rectal, bladder or esophageal), repeated. [4]\n- Glucose, sodium, potassium, creatinine, CK, blood gas with lactate, liver tests, INR, ECG.\n- Full medication and substance list, including recent stops and missed doses.\n\n**By group**\n\n| Finding | Add |\n|---|---|\n| Heat exposure | CBC, coagulation studies, urine output; repeat CK and liver tests |\n| Stiff, shaking or clonus | Repeat CK and potassium; end-tidal CO\u2082 after an anesthetic |\n| Drug, poison or withdrawal | Salicylate and acetaminophen levels |\n| Gland or brain | TSH and free T4; CT head for coma or focal signs |\n| Infection possible | CBC, blood cultures, lactate, urinalysis (urine culture if it shows white cells), chest film, search for the source; lumbar puncture when the story fits [15][16] |\n\n**What results mean**\n- Rising CO\u2082 with rigidity after an anesthetic is malignant hyperthermia until proved otherwise. [3]\n- Clonus favors serotonin syndrome; slow lead-pipe rigidity favors neuroleptic malignant syndrome. [5][6]\n- A high CK does not tell these causes apart.\n- A wide QRS changes the drug choice; do not give physostigmine without reviewing it with toxicology. [8]\n- Repeated core temperature normal, mental status normal and tests normal: [negative workup](#/node/hyper-negative). Confusion at the scene, or an earlier temperature over 40\u00B0C, still counts even if both are normal now [4].',
    citation: [2, 3, 4, 5, 6, 8, 15, 16],
    next: 'hyper-triage',
  },
  {
    id: 'hyper-negative',
    type: 'result',
    module: 2,
    title: 'Negative Workup \u2014 Observe or Discharge',
    body: '**Observe or admit**\n- Temperature still high or rising again, any confusion, rigidity or clonus.\n- Rising CK or creatinine, abnormal liver tests or coagulation, dark urine or low urine output.\n- A drug with a long or delayed effect, an overdose not yet timed out, or an older or frail patient in a hot home.\n\n**Discharge only when**\n- Core temperature and vital signs are normal and stay normal off cooling.\n- Mental status is at baseline, with no rigidity or clonus.\n- CK, kidney and liver tests are normal or plainly improving.\n- The cause of the heat or the offending drug has been dealt with, and home is safe and cool.\n\n**Return precautions**\nReturn now for a rising temperature, confusion, new stiffness or jerking, dark urine or little urine, bleeding, or fainting.\n\n**Follow-up:** recheck within 24 to 48 hours, with repeat CK and kidney tests if they were abnormal.',
    recommendation: 'Discharge only a well patient with a normal core temperature, baseline mentation, no rigidity or clonus, and a recheck within 24 to 48 hours.',
    citation: [2, 4],
    safetyLevel: 'warning',
    confidence: 'consider',
  },

  // =====================================================================
  // MODULE 3: LIKELY CAUSE
  // =====================================================================
  {
    id: 'hyper-triage',
    type: 'question',
    module: 3,
    title: 'Pick the Dominant Clue',
    body: 'Match the strongest feature to the most likely cause. You can return after starting cooling. Use the toolbar to jump directly to any pathway.',
    options: [
      { label: 'Heat or exertion, with raised core temperature or altered mental status now (or confusion at the scene)', description: 'Heat stroke or heat illness; skin may be dry or sweating; no offending drug', next: 'hyper-heat', urgency: 'critical' },
      { label: 'Serotonergic drug + clonus, hyperreflexia, dilated pupils, rapid onset (hours)', description: 'Serotonin syndrome - hyperkinetic, lower-limb clonus is the hallmark', next: 'hyper-serotonin', urgency: 'critical' },
      { label: 'Dopamine antagonist (antipsychotic) + lead-pipe rigidity, slow onset (days), bradyreflexia', description: 'Neuroleptic malignant syndrome', next: 'hyper-nms', urgency: 'critical' },
      { label: 'Hyperthyroid history, AF/tachycardia, agitation, goiter, recent illness/iodine load', description: 'Thyroid storm', next: 'hyper-thyroid', urgency: 'critical' },
      { label: 'Dry/flushed skin, mydriasis, urinary retention, absent bowel sounds, delirium', description: 'Anticholinergic toxidrome', next: 'hyper-anticholinergic', urgency: 'urgent' },
      { label: 'Tinnitus, hyperpnea, mixed respiratory alkalosis + anion-gap metabolic acidosis', description: 'Salicylate toxicity', next: 'hyper-salicylate', urgency: 'critical' },
      { label: 'Source of infection, rigors, hypotension, immunocompromise, lactate concern', description: 'Sepsis / true fever physiology', next: 'hyper-sepsis', urgency: 'critical' },
      { label: 'Recent succinylcholine or volatile anesthetic, rising CO2, rigidity', description: 'Malignant hyperthermia', next: 'hyper-mh', urgency: 'critical' },
      { label: 'Something else, or more than one could fit', description: 'Differential by findings, with consults', next: 'hyper-ddx' },
      { label: 'None of these fit, stable: well-appearing, no red flags', description: 'Observe or discharge criteria', next: 'hyper-negative' },
    ],
    citation: [1, 2, 5, 6, 8],
    summary: 'Start with the most dangerous cause. If it is ruled out, come back and take the next.',
    safetyLevel: 'critical',
  },

  {
    id: 'hyper-heat',
    type: 'result',
    module: 3,
    title: 'Heat Stroke / Heat Illness',
    body: 'Open [Heat Stroke](#/tree/heat-stroke) for the full pathway.\n\n**Defining feature:** core temp >40C with CNS dysfunction after exertional or environmental heat exposure. Skin may be sweating (exertional) or dry (classic/elderly).\n\n**First minutes:** active cooling immediately - cold-water immersion is fastest for exertional heat stroke; evaporative + ice packs to groin/axillae/neck for classic. Stop cooling at about 39C to avoid overshoot. Cold IV fluids, monitor for rhabdo/AKI/DIC.\n\n**Heat exhaustion** (core temperature under 40\u00B0C, mental status normal): [Heat Exhaustion](#/tree/heat-stroke/node/hs-exhaustion). [4]\n\n**Core temperature normal on repeat, mental status normal and tests normal:** [negative workup](#/node/hyper-negative). Not if there was confusion at the scene or an earlier temperature over 40\u00B0C. [4]',
    recommendation: 'Suspected heat stroke: cool first, stop cooling at about 39C, then manage end-organ injury. Cold-water immersion is the fastest cooling method for exertional cases.',
    citation: [4],
    safetyLevel: 'critical',
    confidence: 'definitive',
    next: 'hyper-cooling',
  },

  {
    id: 'hyper-serotonin',
    type: 'result',
    module: 3,
    title: 'Serotonin Syndrome',
    body: 'Open [Serotonin Syndrome](#/tree/serotonin-syndrome) for Hunter Criteria and treatment.\n\n**Defining features:** serotonergic agent + clonus (spontaneous/inducible/ocular), hyperreflexia worse in the lower limbs, mydriasis, rapid onset (within 24h, often <6h).\n\n**First minutes:** stop the serotonergic agent, benzodiazepines for agitation/myoclonus, active cooling, cyproheptadine for moderate-severe. Distinguish from NMS (rigid + bradyreflexic + slow onset).',
    recommendation: 'Serotonin syndrome: stop the agent, benzodiazepines, cooling, cyproheptadine for moderate-severe. Clonus is the discriminator from NMS.',
    citation: [2, 5],
    safetyLevel: 'critical',
    confidence: 'definitive',
    next: 'hyper-cooling',
  },

  {
    id: 'hyper-nms',
    type: 'result',
    module: 3,
    title: 'Neuroleptic Malignant Syndrome',
    body: 'Open [NMS](#/tree/nms) for the full pathway.\n\n**Defining features:** dopamine antagonist exposure (antipsychotic, antiemetic) or abrupt dopamine-agonist withdrawal + lead-pipe rigidity, hyperthermia, autonomic instability, AMS, very high CK. Onset over days. Bradyreflexia (opposite of serotonin syndrome).\n\n**First minutes:** stop the offending agent, aggressive cooling, IV fluids, benzodiazepines; dantrolene and/or bromocriptine for severe cases. Bromocriptine is contraindicated in serotonin syndrome - confirm the diagnosis. [2][6]',
    recommendation: 'NMS: stop the dopamine antagonist, cool, fluids, benzodiazepines; dantrolene/bromocriptine for severe. Rigidity + slow onset distinguishes it from serotonin syndrome.',
    citation: [6],
    safetyLevel: 'critical',
    confidence: 'definitive',
    next: 'hyper-cooling',
  },

  {
    id: 'hyper-thyroid',
    type: 'result',
    module: 3,
    title: 'Thyroid Storm',
    body: 'Open [Thyroid Disorders](#/tree/thyroid) for the storm pathway.\n\n**Defining features:** known/undiagnosed hyperthyroidism + hyperthermia, tachyarrhythmia (often AF), agitation/delirium, GI/hepatic dysfunction, often a precipitant (infection, surgery, iodine load, DKA). Use the Burch-Wartofsky score.\n\n**First minutes:** beta-blockade (propranolol), thionamide (PTU/methimazole), then iodine at least 1h AFTER thionamide, hydrocortisone, active cooling, treat the precipitant.',
    recommendation: 'Thyroid storm: beta-blocker, thionamide, iodine (>=1h after thionamide), steroids, cooling, treat precipitant. Score with Burch-Wartofsky.',
    citation: [7, 11],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'hyper-cooling',
  },

  {
    id: 'hyper-anticholinergic',
    type: 'result',
    module: 3,
    title: 'Anticholinergic Toxidrome',
    body: 'Full pathway: [Anticholinergic Toxicity](#/tree/anticholinergic-toxicity).\n\n**"Hot as a hare, dry as a bone, red as a beet, mad as a hatter, blind as a bat."**\n\n**Defining features:** hyperthermia with DRY/flushed skin, mydriasis, urinary retention, absent bowel sounds, delirium, tachycardia. Distinguishes from sympathomimetic (which sweats) and serotonin syndrome (clonus/hyperreflexia).\n\n**First minutes:**\n- Active cooling (evaporative); the skin cannot sweat, so passive cooling fails.\n- Benzodiazepines for agitation.\n- IV fluids; monitor for rhabdo.\n- Get an ECG to screen for sodium-channel blockade (wide QRS) before considering physostigmine.\n- **Physostigmine** may be considered for pure anticholinergic delirium with a clear agent - avoid if mixed/TCA ingestion or any conduction delay on ECG (seizure/asystole risk). Discuss with toxicology/poison center.\n- **Dose:** [Physostigmine](#/drug/physostigmine/anticholinergic delirium) **0.5-1 mg IV, slow push over at least 5 minutes**; may repeat every 20-30 minutes to effect (maximum 2 mg in the first hour). **Children:** 0.02 mg/kg IV slowly (max 0.5 mg per dose). Lasts 30-60 minutes, so delirium can return: redose or use benzodiazepines. Keep atropine at the bedside for cholinergic excess (bradycardia, bronchorrhea, seizures).\n- **Physostigmine unavailable:** [Rivastigmine](#/drug/rivastigmine/anticholinergic delirium) **6 mg PO** (off-label; same ECG screening). Works over hours, so keep using benzodiazepines meanwhile. The patch is less effective. Evidence is case series only; discuss with toxicology/poison center.',
    recommendation: 'Anticholinergic toxidrome: evaporative cooling (dry skin defeats passive cooling), benzodiazepines, fluids. Physostigmine only for pure cases with normal ECG - consult toxicology.',
    citation: [8],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'hyper-cooling',
  },

  {
    id: 'hyper-salicylate',
    type: 'result',
    module: 3,
    title: 'Salicylate Toxicity',
    body: 'Open [Salicylate Toxicity](#/tree/salicylate) for the full pathway.\n\n**Defining features:** tinnitus, hyperpnea/tachypnea, nausea, AMS, and the classic mixed acid-base picture (primary respiratory alkalosis + primary anion-gap metabolic acidosis). Hyperthermia signals UNCOUPLED oxidative phosphorylation and is a marker of severe, life-threatening toxicity.\n\n**First minutes:** check salicylate level + VBG/ABG, serum alkalinization (sodium bicarbonate) with potassium repletion, glucose (give dextrose even if euglycemic if AMS), and EARLY hemodialysis. EXTRIP recommends it for AMS, ARDS requiring supplemental oxygen, failure of standard therapy, or level >100 mg/dL (7.2 mmol/L), or >90 mg/dL (6.5 mmol/L) with impaired kidney function; and suggests it for level >90 mg/dL (>80 mg/dL [5.8 mmol/L] with impaired kidney function) or pH <=7.20. Hyperthermia is not an EXTRIP criterion but marks severe toxicity: call nephrology and toxicology immediately. Intubation is dangerous - it can collapse the protective hyperventilation.',
    recommendation: 'Salicylate toxicity with hyperthermia = severe. Alkalinize, replete K, early dialysis. Hyperthermia indicates uncoupled oxidative phosphorylation. Avoid hypoventilation around intubation.',
    citation: [9, 12],
    safetyLevel: 'critical',
    confidence: 'definitive',
    next: 'hyper-cooling',
  },

  {
    id: 'hyper-sepsis',
    type: 'result',
    module: 3,
    title: 'Sepsis / Fever Physiology',
    body: 'Open [Sepsis Management](#/tree/sepsis).\n\n**When this is true fever, not hyperthermia:** an infectious source, rigors, the set point is raised so antipyretics help, and skin can still sweat. But fever and true hyperthermia can coexist (e.g., infection precipitating thyroid storm or NMS).\n\n**First minutes:** lactate, cultures (do not delay antibiotics), early broad-spectrum antibiotics, fluids for hypoperfusion, source control, vasopressors for persistent hypotension. Reassess for a second hyperthermic process if temp is disproportionate or rigidity/clonus appears.\n\nFever without a clear cause: [Fever hub](#/tree/fever-hub).\n\nFor fever, go on to disposition. The cooling advice in this hub is for true hyperthermia, not fever.',
    recommendation: 'If infection physiology fits, run the sepsis pathway. Keep a hyperthermic toxidrome/NMS/storm on the differential if temp is disproportionate or neuromuscular signs appear.',
    citation: [10],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'hyper-dispo',
  },

  {
    id: 'hyper-mh',
    type: 'result',
    module: 3,
    title: 'Malignant Hyperthermia',
    body: '- Stop the volatile agent and succinylcholine; tell the surgeon. [3]\n- Call for help and the MHAUS hotline, 1-800-644-9737. [3]\n- Hyperventilate with 100% oxygen. [3]\n- [Dantrolene](#/drug/dantrolene/malignant) 2.5 mg/kg IV rapidly; repeat until end-tidal CO\u2082, rigidity and heart rate come down. [3]\n- Cool, and treat hyperkalemia and acidosis. Do not give calcium channel blockers. [3]\n\nThe cooling stop point here differs from heat stroke: use the one in [Malignant Hyperthermia](#/tree/malignant-hyperthermia).',
    recommendation: 'Stop the trigger and give dantrolene at once; continue in Malignant Hyperthermia.',
    citation: [3],
    safetyLevel: 'critical',
    confidence: 'definitive',
    next: 'hyper-dispo',
  },

  // =====================================================================
  // MODULE 4: COOLING
  // =====================================================================
  {
    id: 'hyper-cooling',
    type: 'info',
    module: 4,
    title: 'Cooling Principles (All Causes)',
    body: 'These apply across every true-hyperthermia pathway while the cause-specific consult runs.\n\n**Start now if core >40C with AMS - do not wait for the diagnosis.**\n\n- **Antipyretics do NOT work** in true hyperthermia. The set point is normal; acetaminophen/NSAIDs are ineffective and NSAIDs add renal/GI/coagulopathy risk.\n- **Active external cooling:**\n  - Exertional heat stroke: **cold-water immersion** is fastest.\n  - Other causes / classic heat stroke: **evaporative** (mist + fan) plus ice packs to groin, axillae, neck.\n- **Cold IV fluids** support cooling and perfusion.\n- **Benzodiazepines** reduce agitation, shivering, and muscular heat production (shivering during cooling is counterproductive). The military guideline advises against them before hospital for shivering alone (sedation and airway risk); in the ED it lists them as an option to prevent shivering. [4]\n- **Stop active cooling at about 39C** (102F) to avoid overshoot, and watch for rebound. [4] Malignant hyperthermia has its own stop point.\n- **Intractable hyperthermia (>41C) with rigidity:** consider intubation + paralysis to abolish muscular heat generation. **Avoid succinylcholine** if rhabdomyolysis/hyperkalemia is suspected - use rocuronium/vecuronium.\n- **Cause-specific antidotes are not interchangeable:** cyproheptadine (serotonin syndrome), dantrolene/bromocriptine (NMS), thionamide+beta-blocker+iodine (thyroid storm). Confirm the diagnosis before giving them.\n- Monitor for **rhabdomyolysis, AKI, DIC, hepatic injury** in any severe case.',
    citation: [2, 4, 6],
    next: 'hyper-dispo',
    summary: 'Active cooling (immersion for exertional, evaporative otherwise), cold fluids, benzodiazepines, stop at about 39C. Antipyretics fail. Paralysis for intractable >41C - avoid succinylcholine with rhabdo.',
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 5: DISPOSITION
  // =====================================================================
  {
    id: 'hyper-dispo',
    type: 'question',
    module: 5,
    title: 'Disposition',
    body: 'Disposition follows the cause and the severity of end-organ injury.',
    options: [
      { label: 'Core >40C, AMS, rigidity, rhabdo/AKI, DIC, hemodynamic or respiratory instability', description: 'ICU - and the cause-specific consult drives definitive therapy', next: 'hyper-dispo-icu', urgency: 'critical' },
      { label: 'Resolving with cooling, identified reversible cause, no end-organ injury', description: 'Admit/observe with serial core temp and labs', next: 'hyper-dispo-admit' },
      { label: 'Core temperature, mental status and tests normal', description: 'Discharge criteria', next: 'hyper-negative' },
    ],
    citation: [1, 2],
    summary: 'ICU for >40C, AMS, rigidity, rhabdo/AKI, DIC, or instability. Admit/observe milder cases with serial monitoring.',
  },

  {
    id: 'hyper-dispo-icu',
    type: 'result',
    module: 5,
    title: 'ICU / Cause-Specific Pathway',
    body: 'ICU for core >40C, persistent AMS, rigidity requiring paralysis, rhabdomyolysis with renal risk, DIC, hepatic injury, or hemodynamic/respiratory instability. The cause-specific consult ([Heat Stroke](#/tree/heat-stroke), [Serotonin Syndrome](#/tree/serotonin-syndrome), [NMS](#/tree/nms), [Thyroid Disorders](#/tree/thyroid), [Salicylate](#/tree/salicylate), [Sepsis](#/tree/sepsis)) drives definitive therapy and monitoring.',
    recommendation: 'Severe undifferentiated or confirmed hyperthermia with end-organ injury is an ICU admission. Continue active cooling and run the cause-specific consult.',
    citation: [1, 2],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },

  {
    id: 'hyper-dispo-admit',
    type: 'result',
    module: 5,
    title: 'Admit / Observation',
    body: 'Admit or observe when hyperthermia is resolving with cooling, the cause is identified and reversible, and there is no end-organ injury. Serial core temperature, CK, renal function, and coagulation studies. Confirm the offending agent is stopped (toxidromes/SS/NMS) and arrange the relevant follow-up.\n\n**Return/escalation precautions:** rising temperature, new rigidity or clonus, falling urine output or dark urine (rhabdo), confusion, bleeding, or hemodynamic instability.',
    recommendation: 'Observe with serial temp and labs; escalate on rising temp, new rigidity/clonus, rhabdo signs, or instability. Confirm the offending agent is discontinued.',
    citation: [1, 2],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
];

export const HYPERTHERMIA_HUB_NODE_COUNT = HYPERTHERMIA_HUB_NODES.length;

export const HYPERTHERMIA_HUB_MODULE_LABELS = ['Sick Check', 'Ask & Workup', 'Likely Cause', 'Cooling', 'Disposition'];

export const HYPERTHERMIA_HUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Walter EJ, Carraretto M. The neurological and cognitive consequences of hyperthermia. Crit Care. 2016;20:199.' },
  { num: 2, text: 'Volpi-Abadie J, Kaye AM, Kaye AD. Serotonin syndrome. Ochsner J. 2013;13(4):533-540. PMC3865832.' },
  { num: 3, text: 'Malignant Hyperthermia Association of the United States. Managing a Crisis: emergency treatment for an acute MH event. https://www.mhaus.org/healthcare-professionals/managing-a-crisis/' },
  { num: 4, text: 'Clinical Practice Guideline for the Prevention, Diagnosis, and Management of Exertional Heat Illness. US Military Joint Service Medical Providers, Army Heat Center and CHAMP. June 2024.' },
  { num: 5, text: 'Dunkley EJ, Isbister GK, Sibbritt D, Dawson AH, Whyte IM. The Hunter Serotonin Toxicity Criteria: simple and accurate diagnostic decision rules for serotonin toxicity. QJM. 2003;96(9):635-642. PMID 12925718.' },
  { num: 6, text: 'Berman BD. Neuroleptic malignant syndrome: a review for neurohospitalists. Neurohospitalist. 2011;1(1):41-47.' },
  { num: 7, text: 'Ross DS, Burch HB, Cooper DS, et al. 2016 ATA guidelines for diagnosis and management of hyperthyroidism and thyrotoxicosis. Thyroid. 2016;26(10):1343-1421.' },
  { num: 8, text: 'Dawson AH, Buckley NA. Pharmacological management of anticholinergic delirium - theory, evidence and practice. Br J Clin Pharmacol. 2016;81(3):516-524.' },
  { num: 9, text: 'Juurlink DN, Gosselin S, Kielstein JT, et al; EXTRIP Workgroup. Extracorporeal treatment for salicylate poisoning: systematic review and recommendations. Ann Emerg Med. 2015;66(2):165-181. PMID 25986310.' },
  { num: 10, text: 'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines 2021. Intensive Care Med. 2021;47(11):1181-1247.' },
  { num: 11, text: 'Ylli D, Klubo-Gwiezdzinska J, Wartofsky L. Thyroid emergencies. Pol Arch Intern Med. 2019;129:526. PMID 31237256.' },
  { num: 12, text: 'Proudfoot AT, Krenzelok EP, Vale JA. Position paper on urine alkalinization. J Toxicol Clin Toxicol. 2004;42(1):1-26. PMID 15083932.' },
  { num: 13, text: 'Potts AJ, Bowman NJ, Seger DL, Thomas SHL. Toxicoepidemiology and predictors of death in 2,4-dinitrophenol (DNP) toxicity. Clin Toxicol (Phila). 2021;59(6):515-520. PMID 33021407.' },
  { num: 14, text: 'Lindeman E, Sommer T, Leffler M, et al. Runaway uncoupling in 2,4-dinitrophenol poisoning: clinical and mitochondrial observations from two cases. Toxicol Rep. 2025;16:102183. PMID 41487961.' },
  { num: 15, text: 'National Institute for Health and Care Excellence. Suspected sepsis in people aged 16 or over: recognition, assessment and early management (NG253). 2025, updated 2026. https://www.nice.org.uk/guidance/ng253' },
  { num: 16, text: 'O\'Grady NP, Alexander E, Alhazzani W, et al. Society of Critical Care Medicine and the Infectious Diseases Society of America Guidelines for Evaluating New Fever in Adult Patients in the ICU. Crit Care Med. 2023;51(11):1570-1586. PMID: 37902340.' },
];
