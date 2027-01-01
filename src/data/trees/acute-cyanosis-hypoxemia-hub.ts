// MedKitt - Acute Central Cyanosis / Hypoxaemia (Adult) Hub
// Six-step chief complaint hub for the blue or hypoxemic patient: sick check,
// sorting questions, grouped (never ranked) differential, workup, negative
// workup; then causes, rescue, imaging and disposition.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const ACUTE_CYANOSIS_HYPOXEMIA_HUB_CRITICAL_ACTIONS = [
  { text: 'A normal pulse oximeter does NOT exclude CO poisoning or methemoglobinemia - use co-oximetry', nodeId: 'cyanosis-start' },
  { text: 'Central cyanosis (tongue/mucosa) is the hypoxemic emergency; peripheral cyanosis is usually perfusion', nodeId: 'cyanosis-central-check' },
  { text: 'A saturation gap (SpO2 vs measured SaO2) points to methemoglobin or CO', nodeId: 'cyanosis-tox-entry' },
  { text: 'Tension pneumothorax and massive PE are decompressed / resuscitated before leaving resus for CT', nodeId: 'cyanosis-vascular-verdict' },
  { text: 'Occult hypoxemia: an SpO2 of 92-96% can hide an SaO2 <88%, three times more often in Black patients - confirm with co-oximetry when the patient looks worse than the number', nodeId: 'cyanosis-start' },
  { text: 'Absence of cyanosis does not exclude hypoxemia - it needs ~5 g/dL of deoxyhemoglobin, so an anemic patient may never turn blue', nodeId: 'cyanosis-central-check' },
  { text: 'Methylene blue carries a boxed warning for serotonin syndrome and is contraindicated in G6PD deficiency', nodeId: 'cyanosis-tox-verdict' },
];

export const ACUTE_CYANOSIS_HYPOXEMIA_HUB_NODES: DecisionNode[] = [
  // ---------------------------------------------------------------------
  // MODULE 1 - SICK CHECK
  // ---------------------------------------------------------------------
  {
    id: 'cyanosis-start',
    type: 'info',
    module: 1,
    title: 'Cyanosis / Hypoxemia \u2014 Sick Check First',
    body: '[Skip to the diagnosis list](#/node/cyanosis-triage)\n\n**First 60 seconds:**\n- Airway, work of breathing, mental status, ability to speak; monitor, IV, ECG.\n- Is the cyanosis **central** (tongue, lips, mucous membranes) or **peripheral** (fingers and toes only)? Central = hypoxemia or abnormal hemoglobin; peripheral = perfusion or cold.\n- High-flow oxygen while you sort the cause; POCUS lung, heart and IVC early when unclear.\n- **SpO2 is not enough:** get an ABG/VBG with co-oximetry (measured SaO2, COHb, MetHb). SpO2 vs SaO2 disagreement = **saturation gap**, conventionally a difference **>5%** between pulse-ox SpO2 and co-oximetry SaO2.\n- Oxygen target usually 94-98%; 88-92% if known CO2 retainer. Whatever target you pick, **do not sit on an SpO2 >96% on supplemental oxygen**: liberal oxygen increased in-hospital mortality in the IOTA meta-analysis. ([Oxygen Delivery](#/tree/oxygen-delivery) uses 92-96% for undifferentiated hypoxemia for this reason; both ranges are defensible.)\n- Pulse oximeters read high more often in darkly pigmented patients. **If the patient looks worse than the number, get a co-oximetry SaO2.**\n\n**⚠️ DO NOT MISS**\n1. **Airway obstruction or foreign body** — Clue: stridor, choking, drooling, cannot speak, urticaria or swelling · Rule out: look and listen; airway visualization by the most experienced operator · [Anaphylaxis](#/tree/anaphylaxis) · [Angioedema](#/tree/angioedema) · [Epiglottitis](#/tree/epiglottitis) · [Foreign body](#/tree/peds-foreign-body)\n2. **Tension pneumothorax** — Clue: unilateral absent breath sounds with shock · Rule out: clinical diagnosis; decompress before imaging [8,25] · [Consult](#/tree/pneumothorax)\n3. **Pulmonary embolism** — Clue: hypoxemia, clear lungs, RV strain, VTE risk · Rule out: pretest probability, echo, CTPA when stable [6] · [Consult](#/tree/pe-treatment)\n4. **Methemoglobinemia** — Clue: saturation gap, chocolate-brown blood; dapsone, nitrate or topical anesthetic · Rule out: co-oximetry MetHb [5] · [Consult](#/tree/methemoglobinemia)\n5. **Carbon monoxide or cyanide** — Clue: fire, smoke or generator, headache, confusion, shock or high lactate; pulse ox reads falsely normal in CO · Rule out: co-oximetry COHb; treat cyanide on clinical grounds [4,20] · [Consult](#/tree/co-toxicity)\n6. **Cyanotic heart disease in a newborn** — Clue: blue or low saturation that stays low on oxygen · Rule out: blood gas response to high-concentration oxygen, then echocardiogram [26] · [Consult](#/tree/chd-peds/node/chd-blue-screen)\n7. **Cardiogenic shock or pulmonary edema** — Clue: crackles, cold skin, hypotension, chest pain or new murmur · Rule out: ECG, lung and cardiac ultrasound [1] · [Consult](#/tree/cardiogenic-shock)\n8. **Severe pneumonia or ARDS** — Clue: infiltrates, hypoxemia that stays despite high-flow oxygen · Rule out: chest film or lung ultrasound, PaO2/FiO2 [15] · [Consult](#/tree/ards)',
    citation: [1, 2, 4, 5, 6, 8, 15, 16, 20, 21, 25, 26],
    calculatorLinks: [{ kind: 'tree', id: 'acute-cyanosis-hypoxemia-hub', node: 'cyanosis-triage', label: 'Skip to the diagnosis list' }],
    safetyLevel: 'critical',
    next: 'cyanosis-ask',
  },

  // ---------------------------------------------------------------------
  // MODULE 2 - ASK, DIFFERENTIAL, WORKUP
  // ---------------------------------------------------------------------
  {
    id: 'cyanosis-ask',
    type: 'info',
    module: 2,
    title: 'Cyanosis / Hypoxemia — Five Questions',
    body: '1. **Blue lips and tongue, or only fingers and toes?**\n- Only fingers and toes, with pink mucosa → **Poor flow to the limbs**\n- Lips and tongue: treat as central and go on\n\n2. **Does the reading stay low on high-flow oxygen, or fail to match the blood gas?**\n- Pulse oximeter and blood gas disagree → **Dyshemoglobin or toxin**\n- Stays low and the numbers match → **Lung**\n\n3. **Noisy breathing, choking or wheeze?**\n- Yes → **Airway or bronchospasm**\n\n4. **Crackles, fever, or a clear chest?**\n- Fever, focal crackles, or one silent side → **Lung**\n- Crackles with edema, chest pain or murmur, or a clear chest with leg swelling or syncope → **Heart or blood flow**\n\n5. **Newborn, altitude, diving, smoke or a new drug?**\n- Newborn, altitude or diving → **Newborn, altitude or diving**\n- Smoke, generator, opioid or a new drug → **Dyshemoglobin or toxin**',
    citation: [1, 2, 3],
    next: 'cyanosis-ddx',
  },
  {
    id: 'cyanosis-ddx',
    type: 'info',
    module: 2,
    title: 'Cyanosis / Hypoxemia — Differential',
    body: 'Grouped by what you find. Alphabetical within each group, not ranked. More than one can be true.\n\n## Airway or bronchospasm\n- **Anaphylaxis** — Clue: new exposure, urticaria, swelling, wheeze or hypotension · Rule out: clinical diagnosis; give epinephrine without waiting · [Consult](#/tree/anaphylaxis)\n- **Asthma** — Clue: wheeze or silent chest, known asthma · Rule out: exam, response to bronchodilators, blood gas if tiring · [Consult](#/tree/asthma-exacerbation)\n- **COPD** — Clue: smoker or known COPD, wheeze, drowsy with CO2 retention · Rule out: blood gas, chest film · [Consult](#/tree/copd-exacerbation)\n- **Foreign body or choking** — Clue: sudden choking while eating or playing, stridor, one-sided wheeze · Rule out: airway visualization; films can be normal · [Consult](#/tree/peds-foreign-body)\n- **Hypercapnic respiratory failure** — Clue: somnolence, shallow breathing, neuromuscular weakness or obesity · Rule out: blood gas · [Consult](#/tree/hypercapnic-respiratory-failure)\n\n## Lung\n- **ARDS** — Clue: bilateral opacities, hypoxemia despite high-flow oxygen · Rule out: PaO2/FiO2, imaging, cardiac ultrasound · [Consult](#/tree/ards)\n- **Aspiration or pneumonia** — Clue: fever, cough, focal findings, vomiting or poor swallow · Rule out: chest film or lung ultrasound · [Consult](#/tree/pneumonia)\n- **Interstitial lung disease flare** — Clue: known fibrosis or autoimmune disease, dry crackles · Rule out: CT chest; look for infection and embolism · No consult yet — first steps: oxygen, CT chest, pulmonology, look for infection and embolism\n- **Pleural effusion** — Clue: dull base, quiet breath sounds · Rule out: ultrasound · No consult yet — first steps: ultrasound, tap or drain with chest tube guidance\n- **Pneumothorax** — Clue: sudden pleuritic pain, quiet side · Rule out: ultrasound or film; decompress first if in shock · [Consult](#/tree/pneumothorax)\n- **Pulmonary hemorrhage** — Clue: hemoptysis, falling hemoglobin, new opacities · Rule out: CBC, coagulation, imaging; urine for blood · [Consult](#/tree/massive-hemoptysis)\n\n## Heart or blood flow\n- **Cardiogenic shock** — Clue: hypotension, cold skin, crackles · Rule out: ECG, troponin, cardiac ultrasound · [Consult](#/tree/cardiogenic-shock)\n- **Heart failure** — Clue: orthopnea, edema, B-lines · Rule out: lung and cardiac ultrasound, BNP, film · [Consult](#/tree/chf-exacerbation)\n- **Pulmonary embolism** — Clue: clear lungs, tachycardia, leg swelling, syncope, VTE risk · Rule out: pretest probability, D-dimer or CTPA; echo if unstable · [Consult](#/tree/pe-treatment)\n- **Pulmonary hypertension** — Clue: known disease or infusion therapy, syncope, right heart signs · Rule out: cardiac ultrasound; check the infusion is running · [Consult](#/tree/pulmonary-hypertension)\n- **Right heart failure** — Clue: distended neck veins, clear lungs, hypotension · Rule out: cardiac ultrasound · [Consult](#/tree/right-heart-failure)\n\n## Dyshemoglobin or toxin\n- **Carbon monoxide** — Clue: fire, generator, headache, others ill at home · Rule out: co-oximetry; a normal pulse oximeter does not exclude it · [Consult](#/tree/co-toxicity)\n- **Cyanide** — Clue: closed-space fire, shock, very high lactate; usually not blue · Rule out: clinical diagnosis; treat without waiting · [Consult](#/tree/burns/node/burn-cyanide-rx)\n- **Methemoglobinemia** — Clue: chocolate-brown blood, saturation gap, oxidant drug · Rule out: co-oximetry; a normal pulse oximeter does not exclude it · [Consult](#/tree/methemoglobinemia)\n- **Opioid toxicity** — Clue: slow breathing, small pupils, drowsy · Rule out: respiratory rate, blood gas, response to naloxone · [Consult](#/tree/opioid-toxicity)\n- **Sulfhemoglobinemia** — Clue: looks like methemoglobinemia but the level does not fall with methylene blue · Rule out: specific laboratory testing · [Work it up](#/node/cyanosis-tox-entry)\n\n## Poor flow to the limbs\n- **Acute limb ischemia** — Clue: one painful, pale, pulseless, cold limb · Rule out: pulses and Doppler, vascular surgery · [Consult](#/tree/ischemic-limb)\n- **Frostbite** — Clue: cold exposure, numb waxy or blistered digits · Rule out: exam after rewarming · [Consult](#/tree/frostbite)\n- **Raynaud phenomenon** — Clue: attacks of white then blue digits with cold or stress · Rule out: full recovery on warming and normal pulses · No consult yet — first steps: warm the hands, check pulses, screen for systemic sclerosis\n- **Shock** — Clue: mottled cool skin, hypotension, raised lactate · Rule out: blood pressure, lactate, ultrasound · [Consult](#/tree/hypotension-workup)\n\n## Newborn, altitude or diving\n- **Cyanotic congenital heart disease** — Clue: blue newborn who does not improve with oxygen · Rule out: blood gas response to high-concentration oxygen, echocardiogram · [Consult](#/tree/chd-peds/node/chd-blue-screen)\n- **Decompression sickness** — Clue: symptoms after a dive · Rule out: dive history; 100% oxygen and hyperbaric consultation · [Consult](#/tree/decompression-sickness)\n- **High-altitude pulmonary edema** — Clue: recent ascent, cough, crackles · Rule out: ascent history, ultrasound, response to oxygen and descent · [Consult](#/tree/altitude-sickness/node/alt-hape)\n- **Sick newborn** — Clue: poor feeding, lethargy, mottling · Rule out: full newborn evaluation: infection, heart, metabolic, trauma · [Consult](#/tree/misfits-peds)',
    citation: [1, 2, 3, 4, 5, 6, 8, 10, 11, 15, 20, 26],
    next: 'cyanosis-workup',
  },
  {
    id: 'cyanosis-workup',
    type: 'info',
    module: 2,
    title: 'Cyanosis / Hypoxemia — Workup',
    body: '**For everyone**\n- Respiratory rate, work of breathing, mental status, blood pressure, repeated.\n- SpO2 with a good waveform, plus ABG/VBG with co-oximetry and lactate. [2]\n- ECG, chest film when stable, lung and cardiac ultrasound. [1]\n\n**By group**\n\n| Group | Add |\n|---|---|\n| Airway | Direct or fiberoptic visualization with airway help |\n| Lung | CBC, cultures if septic, CT chest if unclear |\n| Heart or blood flow | Troponin, BNP, echo, D-dimer or CTPA |\n| Dyshemoglobin or toxin | COHb and MetHb before methylene blue or hydroxocobalamin |\n| Limbs | Pulses, Doppler, lactate |\n| Newborn | Pre- and post-ductal saturations, blood gas, echo |\n\n**What results mean**\n- A normal pulse oximeter does not exclude CO poisoning or methemoglobinemia.\n- **Darker skin:** across Sjoding’s two cohorts (48,097 paired SpO2/SaO2 measurements), an SpO2 of 92-96% concealed an SaO2 <88% in **11.7% of Black vs 3.6% of White patients** (Michigan cohort) and **17.0% vs 6.2%** (178-hospital ICU cohort). FDA’s 6 Jan 2025 draft guidance asks manufacturers for ≥150 participants with ≥25% in each Monk Skin Tone category. [16,17]\n- No visible cyanosis does not exclude hypoxemia, especially with anemia. [24]\n- A normal chest film with low oxygen points to embolism, shunt or a dyshemoglobin.\n- Nothing found, room air saturation normal and the patient is well: [negative workup](#/node/cyanosis-negative).',
    citation: [1, 2, 16, 17, 24],
    next: 'cyanosis-triage',
  },
  {
    id: 'cyanosis-negative',
    type: 'result',
    module: 2,
    title: 'Negative Workup — Observe or Discharge',
    body: '**Observe or admit**\n- New oxygen need, low saturation at rest or walking, or cyanosis with no explanation.\n- Symptomatic CO exposure, methemoglobinemia after treatment, or a cause that can return.\n- Newborns and young infants with any cyanosis.\n\n**Discharge only when**\n- Room air oxygenation is stable at rest and with walking, and cyanosis has resolved.\n- Co-oximetry is normal if CO or methemoglobin was in question, and the source is removed.\n- A cause is clear and none of the DO NOT MISS diagnoses fits.\n- Follow-up is booked, and you have told the patient when.\n\n**Return precautions**\nReturn now for worse breathing, blue lips or fingers again, chest pain, fainting, confusion, headache (possible carbon monoxide at home) or a saturation below your target.',
    recommendation: 'Discharge only with stable room air oxygenation at rest and walking, a clear cause and a booked recheck.',
    confidence: 'recommended',
    citation: [1, 2, 4],
    safetyLevel: 'warning',
  },

  // ---------------------------------------------------------------------
  // MODULE 3 - CAUSES
  // ---------------------------------------------------------------------
  {
    id: 'cyanosis-triage',
    type: 'question',
    module: 3,
    title: 'Which Cause Are You Working Up?',
    body: 'Start with the most dangerous cause. Rule it out, keep testing, or confirm and treat. If ruled out, come back and work the next one; more than one can be true. **Check the co-oximetry / ABG first:** a saturation gap points to a toxic cause.',
    options: [
      { label: 'Toxic hemoglobin (CO / methemoglobin)', description: 'Saturation gap, exposure history, co-oximetry', next: 'cyanosis-tox-entry', urgency: 'critical' },
      { label: 'Vascular (PE / tension pneumothorax)', description: 'Hypoxia + clear lungs or unilateral silent chest', next: 'cyanosis-vascular-entry', urgency: 'critical' },
      { label: 'Parenchymal (pneumonia / ARDS)', description: 'Infiltrate + hypoxaemic respiratory failure', next: 'cyanosis-parenchymal-entry', urgency: 'urgent' },
      { label: 'Obstructive (COPD / asthma failure)', description: 'Hypercapnic + hypoxaemic decompensation', next: 'cyanosis-obstructive-entry', urgency: 'critical' },
      { label: 'Blue fingers or lips: central or peripheral?', description: 'Check the tongue and mucosa', next: 'cyanosis-central-check', urgency: 'urgent' },
      { label: 'Another cause', description: 'Full differential with consult links', next: 'cyanosis-ddx' },
      { label: 'None of these fit, stable: well-appearing, no red flags', description: 'Observe or discharge criteria', next: 'cyanosis-negative' },
    ],
    citation: [1, 2],
    summary: 'Start with the most dangerous cause. A saturation gap points to a toxic cause.',
    safetyLevel: 'critical',
  },
  {
    id: 'cyanosis-central-check',
    type: 'question',
    module: 3,
    title: 'Central or Peripheral Cyanosis?',
    body: '**Central cyanosis** (blue tongue, lips, oral mucosa) reflects arterial desaturation or abnormal hemoglobin and is the emergency. **Peripheral cyanosis** (blue fingers/toes with pink mucosa) usually reflects low flow / cold / vasoconstriction, not hypoxaemia.\n\n**Why cyanosis is an unreliable sign.** Visible cyanosis requires roughly **5 g/dL of deoxygenated haemoglobin in capillary blood** (Lundsgaard & Van Slyke; classic range 4-6 g/dL, and later work suggests as little as ~2 g/dL in good light). Two corollaries that get patients killed:\n- **Anaemia hides it.** A patient with total Hb <5 g/dL may be unable to generate 5 g/dL of deoxyhaemoglobin and so **cannot turn blue no matter how hypoxaemic**. Conversely a polycythaemic patient looks blue at a much higher SaO2.\n- **Dyshaemoglobins are far more potent pigments.** Methaemoglobin produces visible cyanosis at only ~**1.5 g/dL** (roughly 10% of a normal haemoglobin) and sulfhaemoglobin at ~**0.5 g/dL** \u2014 which is why a patient with a dyshemoglobin can look blue at a modest level.\n\n**Absence of cyanosis never excludes hypoxaemia, and the presence of cyanosis is not a measurement.** Use the co-oximetry SaO2.',
    options: [
      { label: 'Central (tongue / mucosa blue)', description: 'True hypoxemia or dyshemoglobin - find the cause', next: 'cyanosis-triage', urgency: 'critical' },
      { label: 'Peripheral only (mucosa pink)', description: 'Perfusion / cold / vasospasm - assess shock & limb', next: 'cyanosis-peripheral', urgency: 'urgent' },
      { label: 'Uncertain / mixed', description: 'Treat as central until proven otherwise', next: 'cyanosis-triage', urgency: 'critical' },
    ],
    citation: [1, 3, 24],
    summary: 'Central cyanosis = hypoxaemia/dyshaemoglobin emergency; peripheral = perfusion problem. Needs ~5 g/dL deoxyHb to be visible - anaemia hides it.',
    safetyLevel: 'critical',
  },
  {
    id: 'cyanosis-peripheral',
    type: 'result',
    module: 3,
    title: 'Peripheral Cyanosis - Assess Perfusion',
    body: 'Isolated peripheral cyanosis with pink mucosa and a normal SaO2 is a **perfusion** problem, not central hypoxaemia.\n\n**Consider:** shock / low cardiac output, cold exposure or Raynaud phenomenon, arterial occlusion (acutely painful, pulseless, cold limb), or venous congestion.\n\n**Do:** re-warm, check bilateral pulses and cap refill, screen for shock (BP, lactate, POCUS IVC/heart). If a limb is acutely ischaemic (pain, pallor, pulselessness), treat as an arterial emergency. If SaO2 is actually low on co-oximetry, return to the central pathway.',
    recommendation: 'Pink mucosa + normal SaO2 = perfusion problem; hunt shock or limb ischaemia, not lung disease.',
    citation: [1, 3],
    next: 'cyanosis-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },


  // ===================== TOXIC HAEMOGLOBIN =====================
  {
    id: 'cyanosis-tox-entry',
    type: 'question',
    module: 3,
    title: 'Toxic Hemoglobin - Rule In (the Saturation Gap)',
    body: 'Suspect when **cyanosis, pulse-ox reading, and PaO2 do not agree**, or with exposure history. Standard 2-wavelength pulse oximetry is unreliable in CO and methemoglobinemia \u2014 use **co-oximetry** (measures COHb and MetHb directly). Check ABG/VBG with lactate.\n\n- **CO:** COHb elevated; SpO2 falsely normal or high; fire/smoke/generator exposure, headache, confusion, multiple sick contacts.\n- **Methemoglobinemia:** SpO2 tends to plateau in the **82-86%** band (classically quoted as ~85%) and then stops tracking the true SaO2 at all as MetHb rises \u2014 the two-wavelength oximeter reads a fixed number regardless of how bad things get (Barker\u2019s canine model, and consistent with [Methemoglobinemia](#/tree/methemoglobinemia)). Chocolate-brown blood that does not redden on exposure to oxygen; MetHb elevated on co-oximetry; dapsone, benzocaine/prilocaine and other topical anaesthetics, nitrates/nitrites, aniline dyes.\n- **Sulfhaemoglobinemia:** clinically and spectrophotometrically mistaken for methemoglobinemia (many co-oximeters read it as MetHb), causes cyanosis at only ~0.5 g/dL, and **does not respond to methylene blue**. Suspect it when a reported MetHb fails to fall after an adequate methylene blue dose.\n- **Cyanide / smoke inhalation:** the classic cyanide patient is **not** blue \u2014 look for a closed-space fire, profound lactic acidosis (a lactate \u22658 mmol/L in smoke inhalation is the usual surrogate), a narrowed arteriovenous oxygen difference, and shock refractory to volume. **Draw the co-oximetry sample BEFORE giving hydroxocobalamin** \u2014 it turns plasma deep red and corrupts co-oximetry (COHb, MetHb) and colorimetric chemistries for hours to days afterwards, so a post-dose level is uninterpretable.',
    options: [
      { label: 'Fire / smoke / generator, headache, confusion, high COHb', description: 'Carbon monoxide', next: 'cyanosis-tox-verdict', urgency: 'critical' },
      { label: 'Saturation gap, chocolate blood, dapsone/benzocaine/nitrate', description: 'Methemoglobinemia', next: 'cyanosis-tox-verdict', urgency: 'critical' },
      { label: 'Co-oximetry normal, no exposure', description: 'Toxic Hb unlikely - reconsider mechanism', next: 'cyanosis-triage', urgency: 'routine' },
    ],
    citation: [2, 4, 5, 19, 20, 23],
    summary: 'Co-oximetry unmasks CO/MetHb when SpO2, cyanosis, and PaO2 disagree. SpO2 alone misses both. Draw co-oximetry before hydroxocobalamin.',
    safetyLevel: 'critical',
  },
  {
    id: 'cyanosis-tox-verdict',
    type: 'result',
    module: 3,
    title: 'Toxic Hemoglobin - Treat',
    body: 'Open [CO Toxicity](#/tree/co-toxicity) or [Methemoglobinemia](#/tree/methemoglobinemia).\n\n- **CO:** high-flow 100% oxygen immediately (shortens COHb half-life); consider **hyperbaric oxygen** per criteria (syncope, ischaemia/ECG changes, focal neuro deficit, pregnancy with high COHb, persistent symptoms).\n  - **Half-lives that matter for the clinical decision:** COHb ~4-5 h on room air, ~60-90 min on a tight non-rebreather, ~20-30 min at 2.5-3 ATA. A level drawn after transport on oxygen understates the true exposure \u2014 **anchor on the initial level and the time since removal from the source.**\n  - **Commonly used HBO referral triggers:** COHb **>25%** (**>15-20% in pregnancy**), any loss of consciousness or syncope, any focal neurological deficit, cardiac ischaemia, or **persistent metabolic acidosis**. Aim to start HBO **within 6 hours**; benefit beyond 24 hours is not established.\n  - **Caveat the level.** The COHb concentration does **not** correlate with the risk of delayed neurocognitive sequelae, and the ACEP clinical policy on acute CO poisoning finds the evidence for HBO preventing those sequelae inconsistent (Level B/C recommendation) \u2014 HBO is a reasonable option to discuss with the hyperbaric service, not a mandate, and never a reason to delay 100% oxygen or resuscitation.\n- **Methemoglobinemia:** **methylene blue 1 mg/kg IV** (PROVAYBLUE label; older references quote 1-2 mg/kg) for symptomatic/high levels (usually >20-30%, or symptomatic lower); remove the offending agent. Beware G6PD deficiency (methylene blue can trigger haemolysis and is less effective) \u2014 ascorbic acid / exchange transfusion are alternatives.\n  - **Administration per PROVAYBLUE labelling:** infuse over **5-30 minutes**; the labelled dose is **1 mg/kg**, repeatable **once at one hour** if MetHb remains >30% or symptoms persist; consider alternative therapy after two doses. Dilute in D5W \u2014 chloride-containing diluents reduce solubility.\n  - **BOXED WARNING \u2014 serotonin syndrome.** Methylene blue is a potent MAO-A inhibitor at doses as low as 1 mg/kg. In a patient on an SSRI, SNRI, MAOI, TCA, triptan, or a serotonergic opioid, reserve it for genuinely life-threatening methaemoglobinemia; otherwise no serotonergic agent within 72 hours.\n  - **G6PD deficiency is a labelled CONTRAINDICATION**, not merely a caution: methylene blue can precipitate severe haemolytic anaemia **and** cannot be reduced to its active leucomethylene blue form, so it is also ineffective. Go to ascorbic acid, exchange transfusion, or hyperbaric oxygen.\n  - **Methylene blue itself falsely depresses SpO2** (and interferes with co-oximetry) for minutes to hours after the infusion. Do not read the post-dose pulse-ox number as treatment failure; expect a transient dip and confirm response on a co-oximetry sample drawn away from the infusion site.\n\n**Pitfall:** a normal pulse ox does NOT exclude CO or methemoglobinemia. Trust co-oximetry.\n\n**Pitfall \u2014 the house fire is two poisonings.** Treat **cyanide** alongside CO when a closed-space fire victim has profound lactic acidosis or refractory shock. Hydroxocobalamin **5 g IV over 15 min** in the adult (a second 5 g may be given, total 10 g; paediatric experience outside the US is 70 mg/kg, max 5 g), reconstituted in 200 mL saline and run through a **dedicated line** \u2014 it is chemically incompatible with sodium thiosulfate and sodium nitrite in the same line. Afterwards it invalidates co-oximetry and colorimetric chemistries and can trigger false blood-leak alarms on haemodialysis machines, so **send the co-oximetry before the drug.**',
    recommendation: '100% O2 (\u00B1 HBO) for CO; methylene blue for symptomatic methemoglobinemia; remove the agent. Watch for G6PD deficiency, serotonergic co-medication, and concurrent cyanide in fire victims.',
    citation: [2, 4, 5, 18, 19, 20],
    safetyLevel: 'critical',
    confidence: 'recommended',
  },

  // ===================== VASCULAR (PE / TENSION PTX) =====================
  {
    id: 'cyanosis-vascular-entry',
    type: 'question',
    module: 3,
    title: 'Vascular - Rule In (PE / Tension Pneumothorax)',
    body: 'Sudden hypoxaemia/cyanosis with **clear or unilateral lungs** points vascular.\n\n- **Massive/submassive PE:** hypoxia, tachycardia, RV strain on ECG/echo, clear lung fields, VTE risk factors. Use **Wells PE** or **Revised Geneva** (toolbar) to anchor pretest probability.\n- **Tension pneumothorax:** unilateral absent breath sounds, hyperresonance, distended neck veins, shock \u2014 this is a **clinical diagnosis**, decompress before imaging.',
    options: [
      { label: 'Unilateral silent chest + shock / peri-arrest', description: 'Tension pneumothorax - decompress NOW', next: 'cyanosis-vascular-verdict', urgency: 'critical' },
      { label: 'Hypoxia + clear lungs + RV strain / VTE risk', description: 'Massive/submassive PE pathway', next: 'cyanosis-vascular-verdict', urgency: 'critical' },
    ],
    citation: [6, 7, 8],
    summary: 'Clear lungs + hypoxia -> PE (score it); unilateral silent chest + shock -> tension PTX, decompress clinically.',
    safetyLevel: 'critical',
  },
  {
    id: 'cyanosis-vascular-verdict',
    type: 'result',
    module: 3,
    title: 'Vascular - Treat',
    body: 'Open [Pneumothorax](#/tree/pneumothorax) for the pleural emergency.\n\n- **Tension pneumothorax:** immediate finger thoracostomy by a trained clinician; needle fallback if open decompression would be delayed, then tube \u2014 **do not wait for imaging.**\n- **Massive PE (SBP <90 / shock):** resuscitate in place, bedside echo for RV strain, activate PERT; systemic thrombolysis or catheter therapy. Do not send a crashing unresuscitated patient to CT. Submassive PE \u2192 monitored bed + PERT discussion. When stable enough, confirm with CTPA and risk-stratify (PESI, toolbar).\n\nPE care: [Pulmonary Embolism](#/tree/pe-treatment); pregnant or postpartum: [PE in Pregnancy](#/tree/pe-pregnancy). Right heart decompensation from PE: [Right Heart Failure](#/tree/right-heart-failure).',
    recommendation: 'Tension PTX = clinical decompression before imaging; massive PE = resuscitate + lyse/intervene, echo first.',
    citation: [6, 7, 8, 25],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },

  // ===================== PARENCHYMAL (PNEUMONIA / ARDS) =====================
  {
    id: 'cyanosis-parenchymal-entry',
    type: 'question',
    module: 3,
    title: 'Parenchymal - Rule In (Pneumonia / ARDS)',
    body: 'Hypoxaemic respiratory failure with **infiltrates**. Confirm with CXR (or POCUS consolidation / B-lines). Grade severity and screen for sepsis.\n\n- **Pneumonia:** fever, cough, focal findings + infiltrate. Score disposition with **CURB-65** or **PSI** (toolbar); screen sepsis with **qSOFA** + lactate.\n  - **Caveat on qSOFA:** the Surviving Sepsis Campaign makes a **strong recommendation AGAINST using qSOFA as the single screening tool** (sensitivity only ~46%) and prefers NEWS/NEWS2, MEWS, or SIRS for screening; SSC 2026 reaffirms this. Use qSOFA as a severity/prognosis flag \u2014 **a qSOFA of 0 does not clear the patient.**\n- **ARDS:** bilateral infiltrates, refractory hypoxia (PaO2/FiO2 low), not fully explained by cardiac failure.\n  - The **2024 global definition** widens the entry criteria the ED sees: PaO2/FiO2 \u2264300 **or SpO2/FiO2 \u2264315 when SpO2 \u226497%**, and it now includes patients on **HFNC \u226530 L/min** without any PEEP requirement, with lung ultrasound accepted for the bilateral-opacity criterion in resource-limited settings. Under Berlin these patients did not count; under the global definition they do, and they should be managed as ARDS from the ED.',
    options: [
      { label: 'Focal infiltrate, confirmed pneumonia', description: 'Score severity - site of care', next: 'cyanosis-parenchymal-verdict', urgency: 'urgent' },
      { label: 'Bilateral infiltrates + refractory hypoxia', description: 'ARDS physiology - lung-protective support', next: 'cyanosis-parenchymal-verdict', urgency: 'critical' },
      { label: 'Sepsis physiology present', description: 'qSOFA + lactate, treat as sepsis', next: 'cyanosis-parenchymal-verdict', urgency: 'critical' },
    ],
    citation: [9, 12, 13, 14, 15],
    summary: 'Confirm infiltrate; CURB-65/PSI for pneumonia, lung-protective support for ARDS. Screen sepsis with NEWS/MEWS/SIRS - SSC recommends against qSOFA as the sole screen.',
    safetyLevel: 'warning',
  },
  {
    id: 'cyanosis-parenchymal-verdict',
    type: 'result',
    module: 3,
    title: 'Parenchymal - Treat',
    body: 'Open [Pneumonia](#/tree/pneumonia); open [Sepsis Management](#/tree/sepsis) if septic.\n\n- **Pneumonia disposition:** CURB-65 0-1 / PSI I-II outpatient candidate; CURB-65 2 / PSI III observe; CURB-65 \u22653 / PSI IV-V admit, consider ICU by IDSA minor criteria.\n  - **Attribution note:** these CURB-65 cut-offs are conventional practice rather than an ATS/IDSA recommendation. The 2019 ATS/IDSA CAP guideline conditionally recommends the **PSI in preference to CURB-65** for the site-of-care decision, and treats either score as an adjunct to \u2014 never a replacement for \u2014 clinical judgement and social circumstance.\n- **Oxygen / support:** titrate to target; escalate HFNC / NIV / intubation for refractory hypoxaemia; lung-protective ventilation for ARDS: tidal volume **4-8 mL/kg predicted body weight**, plateau pressure **<30 cmH2O**, and **prone positioning for more than 12 hours a day** in severe ARDS (PROSEVA enrolled PaO2/FiO2 <150) per the 2017 ATS/ESICM/SCCM guideline; the 2024 ATS update adds corticosteroids, ECMO, paralysis and PEEP recommendations and does not replace these.\n- **Antibiotics:** timely guideline-concordant therapy by severity; blood cultures + lactate if septic (do not let cultures delay antibiotics).',
    recommendation: 'Severity score sets site of care (ATS/IDSA prefers PSI over CURB-65); oxygen escalation + guideline antibiotics; lung-protective ventilation for ARDS.',
    citation: [9, 12, 14, 15],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // ===================== OBSTRUCTIVE (COPD / ASTHMA) =====================
  {
    id: 'cyanosis-obstructive-entry',
    type: 'question',
    module: 3,
    title: 'Obstructive - Severity (COPD / Asthma Failure)',
    body: 'Cyanosis in obstructive disease signals **severe, often hypercapnic, failure**. Grade by physiology (speech, work of breathing, mental status, air movement), not one number. Silent chest, exhaustion, or altered mental status = impending ventilatory failure.',
    options: [
      { label: 'Silent chest / exhaustion / AMS', description: 'Impending failure - NIV, escalate', next: 'cyanosis-obstructive-verdict', urgency: 'critical' },
      { label: 'Severe distress, moving air, alert', description: 'Maximize therapy, reassess response', next: 'cyanosis-obstructive-verdict', urgency: 'urgent' },
    ],
    citation: [10, 11],
    summary: 'Physiologic severity drives therapy; silent chest/AMS + cyanosis = impending ventilatory failure.',
    safetyLevel: 'critical',
  },
  {
    id: 'cyanosis-obstructive-verdict',
    type: 'result',
    module: 3,
    title: 'Obstructive - Treat',
    body: 'Open [Asthma Exacerbation](#/tree/asthma-exacerbation) or [COPD Exacerbation](#/tree/copd-exacerbation).\n\n**Next 5 minutes:** continuous albuterol for severe asthma, ipratropium, systemic steroid, magnesium for severe asthma; **NIV early** for COPD/hypercapnic failure when the patient is cooperative and protecting the airway. Titrate oxygen to 88-92% in the COPD retainer.\n\n**Intubation warning:** severe obstruction is a physiologically difficult airway \u2014 low rate, long expiratory time, permissive hypercapnia; disconnect/allow exhalation if peri-arrest auto-PEEP occurs.',
    recommendation: 'Maximize bronchodilation + steroid; NIV early; controlled oxygen in retainers; avoid rushed intubation.',
    citation: [2, 10, 11],
    safetyLevel: 'critical',
    confidence: 'recommended',
  },

  // ---------------------------------------------------------------------
  // MODULE 4 - RESCUE / REASSESS
  // ---------------------------------------------------------------------
  {
    id: 'cyanosis-rescue',
    type: 'info',
    module: 4,
    title: 'Rescue / Initial Bundle + Reassess',
    body: '**Default bundle while the cause clarifies:**\n- High-flow oxygen (target 94-98%, or 88-92% in known CO2 retainers). In suspected CO, give **100% oxygen regardless of SpO2**.\n- Monitor, IV, ECG.\n- **ABG/VBG with co-oximetry** early \u2014 the single test that unmasks CO and methemoglobin and quantifies ventilation.\n- CXR when stable; lung/cardiac POCUS when the diagnosis is uncertain or the patient is sick (B-lines, pneumothorax, RV strain, effusion).\n- Treat the cause in parallel: decompress tension PTX, methylene blue for symptomatic MetHb, NIV for COPD/CHF physiology, antibiotics for sepsis.\n\n**Ask the mechanism question, not just the diagnosis question.**\n- **A-a gradient** (expected \u2248 age/4 + 4 on room air). A **normal** A-a gradient with hypoxaemia points to hypoventilation or low inspired FiO2 \u2014 and a normal gradient in a *cyanotic* patient should push you hard toward a **dyshaemoglobin** or a perfusion/pigment artefact, not toward lung parenchyma.\n- **Shunt vs V/Q mismatch:** V/Q mismatch improves substantially on 100% oxygen; a true shunt (dense consolidation, ARDS, intracardiac or intrapulmonary shunt) barely moves. Refractory hypoxaemia despite a high FiO2 is a shunt \u2014 stop turning the dial up and change the strategy (recruitment, PEEP, position, drain, decompress).\n- **ROX index** (SpO2/FiO2 \u00F7 respiratory rate) once on HFNC: **\u22654.88** at 2/6/12 h predicts HFNC success; **<2.85 at 2 h, <3.47 at 6 h or <3.85 at 12 h predicts failure**. Escalate rather than watch. Details in [Oxygen Delivery](#/tree/oxygen-delivery).\n\n**Reassess every 5-15 minutes:** work of breathing, mental status, RR, SpO2/co-oximetry trend, VBG, and haemodynamics. Remember that the SpO2 you are trending is the least reliable number in the room in a darkly pigmented patient, after methylene blue, or after hydroxocobalamin.',
    citation: [1, 2, 4, 5, 8, 10, 14, 16, 21, 22],
    next: 'cyanosis-reassess',
    summary: 'Oxygen + co-oximetry ABG + POCUS; treat the cause in parallel; reassess physiology frequently.',
    safetyLevel: 'critical',
  },
  {
    id: 'cyanosis-reassess',
    type: 'question',
    module: 4,
    title: 'Reassess After Initial Bundle',
    body: 'The hypoxaemic patient can improve or crash quickly. Reassess physiology, not just the diagnosis label.',
    options: [
      { label: 'Worse or tiring: AMS, rising CO2, exhaustion, shock', description: 'Airway/NIV/ICU path; recheck what you ruled out', next: 'cyanosis-triage', urgency: 'critical' },
      { label: 'Stable but cause unclear', description: 'Use imaging strategy', next: 'cyanosis-imaging' },
      { label: 'Clearly improving with cause and safe follow-up', description: 'Disposition checklist', next: 'cyanosis-disposition' },
    ],
    citation: [1, 2],
    summary: 'Tiring patients need escalation; stable unclear patients need cause-directed imaging.',
  },

  // ---------------------------------------------------------------------
  // MODULE 5 - IMAGING
  // ---------------------------------------------------------------------
  {
    id: 'cyanosis-imaging',
    type: 'info',
    module: 5,
    title: 'Imaging Decision',
    body: '**Imaging by likely cause:**\n- **CXR:** pneumonia, pneumothorax, oedema, effusion, device/tube checks.\n- **Lung POCUS:** B-lines (oedema), absent sliding + lung point (pneumothorax), consolidation, effusion.\n- **Cardiac POCUS:** RV strain (PE), LV function, pericardial effusion/tamponade.\n- **CTPA:** suspected PE when pretest probability and testing support it and the patient is stable enough.\n- **CT chest:** unclear severe disease, ARDS aetiology, complications, or alternate diagnoses.\n\nToxic causes (CO, methemoglobin) are **laboratory diagnoses (co-oximetry), not imaging** \u2014 do not chase a CT when the ABG already explains the hypoxia. Send that co-oximetry **before** hydroxocobalamin, which corrupts the assay for hours to days. Draw a baseline before methylene blue as well, then repeat co-oximetry about 1 hour after the dose: the label uses that MetHb level (>30%) to decide on a second dose. Do not send an unstable patient out of resus without an airway, oxygen, pressor, and procedure plan.',
    citation: [1, 4, 5, 6],
    next: 'cyanosis-disposition',
    summary: 'CXR + POCUS first; CTPA when stable and actionable; toxic Hb is a lab diagnosis, not imaging.',
    safetyLevel: 'warning',
  },

  // ---------------------------------------------------------------------
  // MODULE 6 - DISPOSITION
  // ---------------------------------------------------------------------
  {
    id: 'cyanosis-disposition',
    type: 'question',
    module: 6,
    title: 'Disposition',
    body: 'Disposition follows oxygen requirement, work of breathing, trajectory, and cause.',
    options: [
      { label: 'Persistent hypoxia, NIV/intubation, shock, HBO transfer, high MetHb/COHb', description: 'ICU / resus / transfer', next: 'cyanosis-dispo-icu', urgency: 'critical' },
      { label: 'Improving but ongoing O2 need or unclear cause', description: 'Admit / observe', next: 'cyanosis-dispo-admit' },
      { label: 'Resolved, stable room air, clear plan', description: 'Discharge checklist', next: 'cyanosis-dispo-discharge' },
    ],
    citation: [1, 4, 5, 9],
    summary: 'ICU/transfer for support or HBO, admit for oxygen or uncertainty, discharge only if stable on room air.',
  },
  {
    id: 'cyanosis-dispo-icu',
    type: 'result',
    module: 6,
    title: 'ICU / Resus / Transfer',
    body: 'ICU/resus for NIV or intubation, persistent severe hypoxaemia, shock, rising CO2/acidosis, massive PE, severe asthma/COPD with exhaustion, or ARDS. **Arrange hyperbaric transfer** for CO poisoning meeting HBO criteria (syncope, neuro deficit, ischaemia, pregnancy with high COHb) \u2014 in practice **COHb >25%, or >15-20% in pregnancy**, loss of consciousness, focal deficit, cardiac ischaemia, or persistent metabolic acidosis, ideally starting **within 6 hours**. Severe/refractory methemoglobinemia may need repeat methylene blue, exchange transfusion, or ICU monitoring; if methylene blue has failed, reconsider **sulfhaemoglobinemia** (methylene blue does not work) and **G6PD deficiency** (a labelled contraindication in which it is both dangerous and ineffective).',
    recommendation: 'Escalate early. Hypoxaemic deterioration is abrupt; arrange HBO transfer for qualifying CO within 6 hours.',
    citation: [1, 4, 5, 6, 18, 19],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'cyanosis-dispo-admit',
    type: 'result',
    module: 6,
    title: 'Admit / Observation',
    body: 'Admit or observe for a new oxygen requirement, persistent hypoxaemia, symptomatic CO not meeting HBO criteria (serial neuro checks), resolving methemoglobinemia after methylene blue, pneumonia with risk features, COPD/CHF needing repeated therapy, or PE workup/treatment. Use the cause-specific consult for the final destination and orders.',
    recommendation: 'Use the cause-specific consult for final destination and orders.',
    citation: [4, 5, 9, 10, 11],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'cyanosis-dispo-discharge',
    type: 'result',
    module: 6,
    title: 'Discharge Checklist',
    body: 'Discharge only when: stable room-air oxygenation at rest and with ambulation, cyanosis resolved, co-oximetry normalised (COHb/MetHb), clear diagnosis, durable treatment response, no high-risk alternate diagnosis, and return precautions given.\n\n**Return precautions:** worsening breathlessness, recurrent cyanosis, chest pain, syncope, confusion, headache (recurrent CO exposure at home \u2014 check the source and other household members), or oxygen saturation below the patient-specific threshold.',
    recommendation: 'Confirm co-oximetry normalised and the CO source is addressed before discharge.',
    citation: [1, 2, 4],
    safetyLevel: 'warning',
    confidence: 'recommended',
    next: 'cyanosis-negative',
  },
];

export const ACUTE_CYANOSIS_HYPOXEMIA_HUB_NODE_COUNT = ACUTE_CYANOSIS_HYPOXEMIA_HUB_NODES.length;

export const ACUTE_CYANOSIS_HYPOXEMIA_HUB_MODULE_LABELS = [
  'Sick Check',
  'Ask & Workup',
  'Causes',
  'Rescue & Reassess',
  'Imaging',
  'Disposition',
];

export const ACUTE_CYANOSIS_HYPOXEMIA_HUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Qaseem A, Etxeandia-Ikobaltzeta I, Mustafa RA, et al. Appropriate Use of Point-of-Care Ultrasonography in Patients With Acute Dyspnea in Emergency Department or Inpatient Settings: A Clinical Guideline From the American College of Physicians. Ann Intern Med. 2021;174(7):985-993. doi:10.7326/M20-7844. PMID: 33900792' },
  { num: 2, text: "O'Driscoll BR, Howard LS, Earis J, et al. British Thoracic Society Guideline for oxygen use in adults in healthcare and emergency settings. Thorax. 2017;72(Suppl 1):ii1-ii90. doi:10.1136/thoraxjnl-2016-209729. PMID: 28507176. (Still the current BTS oxygen guideline as of July 2026; a replacement, Emergency Oxygen: Target Oxygen Saturation, is in development.)" },
  { num: 3, text: 'McMullen SM, Patrick W. Cyanosis. Am J Med. 2013;126(3):210-212. doi:10.1016/j.amjmed.2012.11.004. PMID: 23410559' },
  { num: 4, text: 'Rose JJ, Wang L, Xu Q, et al. Carbon Monoxide Poisoning: Pathogenesis, Management, and Future Directions of Therapy. Am J Respir Crit Care Med. 2017;195(5):596-606. doi:10.1164/rccm.201606-1275CI. PMID: 27753502' },
  { num: 5, text: 'Cortazzo JA, Lichtman AD. Methemoglobinemia: a review and recommendations for management. J Cardiothorac Vasc Anesth. 2014;28(4):1043-1047. doi:10.1053/j.jvca.2013.02.005. PMID: 23953868' },
  { num: 6, text: 'Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism developed in collaboration with the ERS. Eur Heart J. 2020;41(4):543-603. doi:10.1093/eurheartj/ehz405. PMID: 31504429. (No successor ESC PE guideline published as of July 2026.)' },
  { num: 7, text: 'Wells PS, Anderson DR, Rodger M, et al. Derivation of a simple clinical model to categorize patients probability of pulmonary embolism: increasing the models utility with the SimpliRED D-dimer. Thromb Haemost. 2000;83(3):416-420. PMID: 10744147' },
  { num: 8, text: 'Roberts ME, Rahman NM, Maskell NA, et al. British Thoracic Society Guideline for pleural disease. Thorax. 2023;78(Suppl 3):s1-s42. doi:10.1136/thorax-2022-219784. PMID: 37433578. (Supersedes MacDuff A, et al. BTS Pleural Disease Guideline 2010. Thorax. 2010;65(Suppl 2):ii18-ii31, PMID: 20696690. Concise summary: Thorax. 2023;78(11):1143-1156, PMID: 37553157.)' },
  { num: 9, text: 'Metlay JP, Waterer GW, Long AC, et al. Diagnosis and Treatment of Adults with Community-acquired Pneumonia. An Official Clinical Practice Guideline of the ATS and IDSA. Am J Respir Crit Care Med. 2019;200(7):e45-e67. doi:10.1164/rccm.201908-1581ST. PMID: 31573350. (Current; conditionally recommends PSI over CURB-65 for site of care. No successor as of July 2026.)' },
  { num: 10, text: 'Global Initiative for Chronic Obstructive Lung Disease (GOLD). Global Strategy for the Prevention, Diagnosis and Management of COPD: 2026 Report. goldcopd.org' },
  { num: 11, text: 'Global Initiative for Asthma (GINA). Global Strategy for Asthma Management and Prevention: 2026 Update. ginasthma.org' },
  { num: 12, text: 'Qadir N, Sahetya S, Munshi L, et al. An Update on Management of Adult Patients with Acute Respiratory Distress Syndrome: An Official American Thoracic Society Clinical Practice Guideline. Am J Respir Crit Care Med. 2024;209(1):24-36. doi:10.1164/rccm.202311-2011ST. PMID: 38032683. (Supersedes Fan E, et al. ATS/ESICM/SCCM Mechanical Ventilation in Adult ARDS. Am J Respir Crit Care Med. 2017;195(9):1253-1263, PMID: 28459336.)' },
  { num: 13, text: 'Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801-810. doi:10.1001/jama.2016.0287. PMID: 26903338' },
  { num: 14, text: 'Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026. Intensive Care Med. 2026;52(5):863-936. PMID: 41870560. (Supersedes Evans L, et al. SSC 2021. Crit Care Med. 2021;49(11):e1063-e1143, PMID: 34605781. Both make a strong recommendation against qSOFA as a single screening tool in preference to NEWS/NEWS2, MEWS, or SIRS.)' },
  { num: 15, text: 'Matthay MA, Arabi YM, Siegel ER, et al. A New Global Definition of Acute Respiratory Distress Syndrome. Am J Respir Crit Care Med. 2024;209(1):37-47. doi:10.1164/rccm.202303-0558WS. PMID: 37487152' },
  { num: 16, text: 'Sjoding MW, Dickson RP, Iwashyna TJ, Gay SE, Valley TS. Racial Bias in Pulse Oximetry Measurement. N Engl J Med. 2020;383(25):2477-2478. doi:10.1056/NEJMc2029240. PMID: 33326721' },
  { num: 17, text: 'US Food and Drug Administration. Pulse Oximeters for Medical Purposes - Non-Clinical and Clinical Performance Testing, Labeling, and Premarket Submission Recommendations. Draft guidance issued 6 January 2025; docket FDA-2023-N-4976.' },
  { num: 18, text: 'PROVAYBLUE (methylene blue) injection, USP: US Prescribing Information. Provepharm Inc; 2024 (NDA 204630). Boxed warning: serotonin syndrome. Contraindicated in G6PD deficiency.' },
  { num: 19, text: 'Wolf SJ, Maloney GE, Shih RD, Shy BD, Brown MD; American College of Emergency Physicians Clinical Policies Subcommittee. Clinical Policy: Critical Issues in the Evaluation and Management of Adult Patients Presenting to the Emergency Department With Acute Carbon Monoxide Poisoning. Ann Emerg Med. 2017;69(1):98-107.e6. doi:10.1016/j.annemergmed.2016.11.003. PMID: 27993310' },
  { num: 20, text: 'CYANOKIT (hydroxocobalamin for injection): US Prescribing Information. Interferes with co-oximetry (COHb, MetHb) and colorimetric laboratory assays for hours to days; chemically incompatible with sodium thiosulfate and sodium nitrite. See also Lee J, et al. Interference of hydroxocobalamin with 9 clinical chemistry analysers. Scand J Clin Lab Invest. 2011;71(5):378-386. PMID: 21495916; and Lab Med. 2024;55(1):50-55. PMID: 37226975' },
  { num: 21, text: 'Chu DK, Kim LH, Young PJ, et al. Mortality and morbidity in acutely ill adults treated with liberal versus conservative oxygen therapy (IOTA): a systematic review and meta-analysis. Lancet. 2018;391(10131):1693-1705. doi:10.1016/S0140-6736(18)30479-3. PMID: 29726345' },
  { num: 22, text: 'Roca O, Caralt B, Messika J, et al. An Index Combining Respiratory Rate and Oxygenation to Predict Outcome of Nasal High-Flow Therapy. Am J Respir Crit Care Med. 2019;199(11):1368-1376. doi:10.1164/rccm.201803-0589OC. PMID: 30576221' },
  { num: 23, text: 'Barker SJ, Tremper KK, Hyatt J. Effects of methemoglobinemia on pulse oximetry and mixed venous oximetry. Anesthesiology. 1989;70(1):112-117. PMID: 2912291' },
  { num: 24, text: 'Goss GA, Hayes JA, Burdon JG. Deoxyhaemoglobin concentrations in the detection of central cyanosis. Thorax. 1988;43(3):212-213. PMID: 3406907. (Original threshold: Lundsgaard C, Van Slyke DD. Cyanosis. Medicine. 1923;2(1):1-76.)' },
  { num: 25, text: "NICE NG39. Major trauma: assessment and initial management. Recommendations 1.3.4\u20131.3.6 and 1.4.1\u20131.4.2. https://www.nice.org.uk/guidance/ng39/chapter/recommendations" },
  { num: 26, text: 'Jones RW, Baumer JH, Joseph MC, Shinebourne EA. Arterial oxygen tension and response to oxygen breathing in differential diagnosis of congenital heart disease in infancy. Arch Dis Child. 1976;51(9):667-673. PMID 999325. doi:10.1136/adc.51.9.667' },
];
