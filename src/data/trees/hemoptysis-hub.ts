// MedKitt — Hemoptysis Hub (EM canonical + Pulm/Critical Care cross-list, type: 'hub')
//
// Six-step chief-complaint hub: sick check, ask, differential, workup, negative workup,
// then urgent causes, rescue and reassess, imaging, disposition.
//
// CROSS-LINK DIRECTIONALITY (R8): hub links INTO splits; splits never link back.
// All outbound #/tree/ targets validated against the repo on 2026-07-25.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const HEMOPTYSIS_HUB_NODES: DecisionNode[] = [
  // ============================================================
  // Module 1 — Sick Check
  // ============================================================
  {
    id: 'hmp-start',
    type: 'info',
    module: 1,
    title: 'Hemoptysis Hub — How Much Blood, How Fast?',
    body: '[Skip to the diagnosis list](#/node/hmp-triage)\n\n**First minutes:**\n- Triage by volume and rate first. Massive hemoptysis kills by asphyxiation, not blood loss: protect the airway and put the bleeding lung down.\n- Confirm the blood is truly from the lungs: exclude a nose, mouth or GI source before committing.\n- Isolate for TB early.\n\n**⚠️ DO NOT MISS**\n1. **Massive hemoptysis** — Clue: large or fast bleeding, or any amount with low oxygen, airway obstruction or instability; patients die of asphyxiation, not exsanguination [3][10] · Rule out: volume and rate, SpO₂, airway and hemodynamics; airway and bleeding lung down are the priorities · [Consult](#/tree/massive-hemoptysis)\n2. **Tracheo-innominate fistula** — Clue: tracheostomy or recent tracheal surgery with ANY bleeding; a sentinel bleed came first in about 44% of cases, and major hemorrhage followed within a week in 28% [14] · Rule out: treat as fistula until proven otherwise; surgical team now · [Consult](#/tree/tracheo-innominate-fistula)\n3. **Pulmonary embolism** — Clue: pleuritic pain and risk factors (PE with pulmonary infarction) · Rule out: pretest probability, then CT pulmonary angiography · [Consult](#/tree/pe-treatment)\n4. **Active tuberculosis or cavitary infection** — Clue: fever, weight loss, night sweats, cough, exposure · Rule out: airborne isolation early to protect staff, then sputum AFB and NAAT; one negative test is not enough [7] · [Consult](#/tree/tuberculosis)\n5. **Diffuse alveolar hemorrhage (pulmonary-renal syndrome)** — Clue: hypoxemia, bilateral infiltrates and an unexplained hemoglobin drop; up to one-third of patients have NO hemoptysis at all, and mortality is 25-50% [13] · Rule out: urinalysis with microscopy, ANCA, anti-GBM, CT chest, bronchoscopy with lavage · [Consult](#/tree/systemic-vasculitis/node/vasc-lung)\n6. **Bleeding on an anticoagulant or coagulopathy** — Clue: blood thinner or known bleeding disorder; it amplifies any source · Rule out: drug list and last dose, CBC, INR, aPTT; reverse if bleeding is life-threatening, and still find the source · [Consult](#/tree/anticoag-reversal)\n7. **Lung cancer** — Clue: smoker, weight loss, recurrent bleeding; a single small bleed can be the first sign · Rule out: CT chest; a normal chest film does not exclude it [18][19] · [Consult](#/tree/lung-mass)\n\n**First question that changes everything — volume and rate:**\n- **Massive / life-threatening hemoptysis.** There is no single accepted volume threshold — published cut-offs span **100-1000 mL/24 h**. Practical triggers, ANY of which counts: [3,6,10]\n  - **≥100 mL/HOUR** (rate matters more than the 24-h total — this is the criterion that should make you move)\n  - **≥150 mL in 24 h** (Society of Chest Imaging & Interventions consensus) or the classic **≥600 mL/24 h**; ≥200 mL in a single episode\n  - **ANY volume** producing gas-exchange failure, airway obstruction, or hemodynamic instability — the "magnitude of effect" definition, which now dominates the literature\n  - Remember the anatomy: the conducting airways hold only **≈150-200 mL**, so a "small" bleed can drown a patient with poor reserve.\n  Go straight to [Massive Hemoptysis](#/tree/massive-hemoptysis) — airway control, isolate the bleeding lung, call IR/thoracics.\n- **Non-massive hemoptysis** (blood-streaked sputum, small volumes, stable gas exchange): work the cause below.\n\n**Scan in 30 seconds:** [1]\n- **Airway & oxygenation** — SpO2, work of breathing, ability to clear blood. Blood in the airway kills by asphyxiation. Have suction ready.\n- **Volume & rate** — quantify (tablespoons vs cupfuls), timeframe, ongoing vs stopped.\n- **Hemodynamics** — tachycardia, hypotension (late), pallor.\n- **Source confirmation** — frothy/bright-red with cough + alkaline pH suggests pulmonary; coffee-ground/dark with nausea + acidic pH suggests GI; epistaxis/gum bleeding suggests ENT pseudohemoptysis. (The pH/colour rules are traditional bedside heuristics, not validated tests — use them to raise suspicion, never to rule out. [1])\n- **Isolation** — fever + weight loss + night sweats + cough = mask/isolate for TB NOW.\n\n**The 4 questions that change the differential:** [1,2]\n1. **How much and how fast?** (massive vs non-massive triage — the single most important split)\n2. **On an anticoagulant / antiplatelet, or known bleeding disorder?** (amplifier; may need reversal)\n3. **TB risk (exposure, immunocompromise, travel, incarceration) or known cancer?** (isolate; malignancy is a leading cause)\n4. **Pleuritic chest pain + DVT/PE risk?** (pulmonary embolism with infarction)\n\n**Plus two you will only ask if you remember them:** [13,14]\n5. **Does this patient have a tracheostomy or recent tracheal/airway surgery?** (tracheo-innominate fistula)\n6. **Is there hematuria, AKI, or a falling hemoglobin with bilateral infiltrates?** (DAH / pulmonary-renal syndrome)',
    citation: [1, 2, 3, 6, 7, 10, 13, 14, 18, 19],
    calculatorLinks: [{ kind: 'tree', id: 'hemoptysis-hub', node: 'hmp-triage', label: 'Skip to the diagnosis list' }],
    next: 'hmp-ask',
    safetyLevel: 'critical',
  },

  // Module 2: Ask, Differential, Workup
  {
    id: 'hmp-ask',
    type: 'info',
    module: 2,
    title: 'Hemoptysis — Five Questions',
    body: '1. **How much blood, how fast, and is breathing or oxygen getting worse?**\n- A lot, breathing worse, or a tracheostomy → **Heavy bleeding or airway at risk**\n\n2. **Was it coughed up, or did it come from the nose, mouth or stomach?**\n- Nose, mouth, throat or vomit → **Not from the lungs**\n\n3. **Fever, sweats, sputum or a sick contact?**\n- Yes → **Infection**\n\n4. **Chest pain, leg swelling, heart disease, orthopnea or a murmur?**\n- Yes → **Heart, clot or vessel**\n\n5. **Smoker, weight loss, blood thinner, low platelets, kidney trouble or joint pain?**\n- Smoker, weight loss, something inhaled, or a recent chest procedure → **Cancer, foreign body or procedure**\n- Blood thinner, low platelets, blood in the urine or autoimmune disease → **Bleeding tendency or whole-body disease**',
    citation: [2, 3],
    next: 'hmp-ddx',
  },
  {
    id: 'hmp-ddx',
    type: 'info',
    module: 2,
    title: 'Hemoptysis — Differential',
    body: 'Grouped by what you find. Alphabetical within each group, not ranked. More than one can be true. A small bleed is not a safe bleed: TB, cancer and embolism can all start small.\n\n## Heavy bleeding or airway at risk\n- **Chest injury with lung bleeding** — Clue: blunt or penetrating chest trauma · Rule out: chest CT when stable; airway first · [Consult](#/tree/blunt-chest-trauma)\n- **Massive hemoptysis** — Clue: large or fast bleeding, or any amount with airway or hemodynamic compromise [10] · Rule out: volume, rate, SpO₂ and hemodynamics · [Consult](#/tree/massive-hemoptysis)\n- **Tracheo-innominate fistula** — Clue: tracheostomy with any bleeding, even if it stopped [14] · Rule out: surgical team now; do not dismiss as granulation tissue · [Consult](#/tree/tracheo-innominate-fistula)\n\n## Infection\n- **Acute bronchitis** — Clue: cough with blood-streaked sputum, otherwise well · Rule out: chest film to exclude consolidation; follow up if it recurs · [Consult](#/tree/acute-bronchitis)\n- **Bronchiectasis or cystic fibrosis flare** — Clue: daily sputum, repeated chest infections, recurrent bleeding · Rule out: CT chest; a normal chest film does not exclude it [19] · [Work it up](#/node/hmp-exc-infection)\n- **Fungal ball in an old cavity** — Clue: old TB or other lung cavity; can bleed heavily · Rule out: CT chest, pulmonary consult · [Work it up](#/node/hmp-exc-infection)\n- **Influenza or COVID-19** — Clue: fever, myalgia, community spread · Rule out: viral testing, oxygen saturation · [Consult](#/tree/influenza-covid)\n- **Lung abscess** — Clue: foul sputum, poor teeth, aspiration risk · Rule out: chest film or CT showing a cavity · [Consult](#/tree/pneumonia/node/pna-abscess)\n- **Pneumonia** — Clue: fever, productive cough, focal findings · Rule out: chest film · [Consult](#/tree/pneumonia)\n- **Septic emboli from right-sided endocarditis** — Clue: injection drug use, line or device, fever, lung nodules · Rule out: blood cultures, echocardiogram · [Consult](#/tree/infectious-endocarditis/node/ie-right-sided)\n- **Tuberculosis** — Clue: chronic cough, night sweats, weight loss, exposure · Rule out: airborne isolation, chest film, sputum AFB and NAAT [7] · [Consult](#/tree/tuberculosis)\n\n## Heart, clot or vessel\n- **Heart failure with pulmonary edema** — Clue: pink frothy sputum, orthopnea, edema · Rule out: chest film, BNP, echocardiogram · [Work it up](#/node/hmp-exc-cardiac)\n- **Lung arteriovenous malformation (HHT)** — Clue: nosebleeds, skin or lip telangiectasias, family history [10] · Rule out: CT chest · No consult yet — first steps: ask about nosebleeds and family history, CT chest, and admit, since any hemoptysis with a known malformation is potentially life-threatening [20]; pulmonary and interventional radiology\n- **Mitral stenosis** — Clue: atrial fibrillation, diastolic murmur · Rule out: echocardiogram · [Work it up](#/node/hmp-exc-cardiac)\n- **Pulmonary embolism** — Clue: dyspnea, pleuritic pain, tachycardia, leg swelling · Rule out: pretest probability, D-dimer or CT pulmonary angiography; a normal chest film does not exclude it [21] · [Consult](#/tree/pe-treatment)\n- **Pulmonary hypertension** — Clue: exertional dyspnea, syncope, right heart signs · Rule out: echocardiogram and specialist workup · [Consult](#/tree/pulmonary-hypertension)\n- **Thoracic aortic aneurysm or graft leaking into the airway** — Clue: known aneurysm or aortic repair, chest or back pain · Rule out: CT angiography of the chest; vascular or cardiac surgery · [Consult](#/tree/aortic-aneurysm)\n\n## Bleeding tendency or whole-body disease\n- **Bleeding on a blood thinner** — Clue: anticoagulant or antiplatelet use · Rule out: drug list and last dose, CBC, INR, aPTT; still find the source · [Consult](#/tree/anticoag-reversal)\n- **Diffuse alveolar hemorrhage from vasculitis** — Clue: hypoxemia, bilateral infiltrates, falling hemoglobin, abnormal urine [13] · Rule out: urinalysis, ANCA, anti-GBM, CT chest, bronchoscopy with lavage · [Consult](#/tree/systemic-vasculitis/node/vasc-lung)\n- **Disseminated intravascular coagulation** — Clue: sepsis, trauma, cancer or obstetric disaster with bleeding from several sites · Rule out: platelets, INR, fibrinogen, D-dimer · [Consult](#/tree/dic)\n- **Low platelets** — Clue: petechiae, gum bleeding, chemotherapy · Rule out: CBC and smear · [Consult](#/tree/thrombocytopenia)\n- **Lupus lung hemorrhage** — Clue: known lupus with hypoxemia and new infiltrates [13] · Rule out: CBC, urinalysis, complement, CT chest · [Consult](#/tree/systemic-lupus-erythematosus/node/sle-lung)\n\n## Cancer, foreign body or procedure\n- **After lung biopsy or bronchoscopy** — Clue: recent procedure · Rule out: chest film for pneumothorax, repeat vital signs · No consult yet — first steps: oxygen, chest film for pneumothorax, call the proceduralist, treat as heavy bleeding if it does not stop\n- **Inhaled foreign body in a child** — Clue: choking episode, one-sided wheeze · Rule out: a normal film does not exclude it; bronchoscopy · [Consult](#/tree/peds-foreign-body/node/peds-fb-airway-eval)\n- **Lung cancer** — Clue: smoker, weight loss, hoarseness, recurrent bleeding · Rule out: CT chest; a normal chest film does not exclude it [18][19] · [Consult](#/tree/lung-mass)\n- **Smoked or vaped drug lung injury** — Clue: recent vaping or inhaled drug use, dyspnea, fever [22] · Rule out: exclude infection; chest film or CT · No consult yet — first steps: oxygen, chest film or CT, exclude infection, stop the exposure, admit if hypoxemic [22]\n\n## Not from the lungs\n- **Bleeding after tonsillectomy** — Clue: recent tonsillectomy · Rule out: look in the throat; ENT early · [Consult](#/tree/post-tonsillectomy-bleed)\n- **Bleeding after tooth extraction** — Clue: recent dental work · Rule out: look at the socket · [Consult](#/tree/dental-extraction-complications)\n- **Nosebleed** — Clue: blood from the nose or dripping down the throat · Rule out: examine the nose and throat · [Consult](#/tree/epistaxis)\n- **Vomited blood** — Clue: dark or coffee-ground, with nausea, ulcer or liver disease · Rule out: history of vomiting versus coughing; endoscopy · [Consult](#/tree/upper-gi-bleed)',
    citation: [7, 10, 11, 13, 14, 18, 19, 20, 21, 22],
    next: 'hmp-workup',
  },
  {
    id: 'hmp-workup',
    type: 'info',
    module: 2,
    title: 'Hemoptysis — Workup',
    body: '**For everyone**\n- Oxygen saturation and repeated vital signs. Measure the blood: amount, rate, ongoing or stopped.\n- Chest film, CBC, INR and aPTT, creatinine, type and screen. [10]\n- Urinalysis for blood and protein. [13]\n- Look in the nose and mouth.\n- Could be pregnant or recently pregnant: hCG. Raised hCG with lung nodules: think choriocarcinoma, call gynecologic oncology before any biopsy. [27][28]\n\n**By group**\n\n| Picture | Add |\n|---|---|\n| Any non-massive or recurrent bleeding | CT chest with contrast or CT angiography [11] |\n| Possible TB | Airborne isolation, sputum AFB and NAAT [7] |\n| Murmur, edema or heart disease | ECG, BNP, echocardiogram |\n| Possible embolism | Wells; do NOT use PERC (hemoptysis is itself a PERC criterion). PE-unlikely: D-dimer. PE-likely or D-dimer positive: CT pulmonary angiography [24]. Pregnant or recently delivered: do not use Wells or the usual D-dimer cutoff, [PE in pregnancy](#/tree/pe-pregnancy) [5][25] |\n| Lungs and kidneys both involved | ANCA, anti-GBM, ANA, complements [13] |\n\n**What results mean**\n- A normal chest film does not exclude cancer [18][19], embolism [21] or bronchiectasis [19].\n- Falling hemoglobin with new infiltrates means alveolar bleeding, even with little blood coughed up. [13]\n- Blood or protein in the urine with lung findings points to a pulmonary-renal syndrome. [13]\n- Nothing found and the patient is well: [negative workup](#/node/hmp-negative).',
    citation: [5, 7, 10, 11, 13, 18, 19, 21, 24, 25, 27, 28],
    next: 'hmp-triage',
  },
  {
    id: 'hmp-negative',
    type: 'result',
    module: 2,
    title: 'Negative Workup — Observe or Discharge',
    body: '**Observe or admit**\n- Ongoing or recurrent bleeding, or more than blood streaks.\n- Abnormal vital signs, low oxygen, anemia or an abnormal chest film without a settled explanation.\n- Blood thinner with active bleeding, possible TB, or follow-up that will not happen.\n\n**Discharge only when**\n- Bleeding was small and has stopped, vital signs and oxygen saturation are normal.\n- Chest film and blood count are reassuring and the cause is plausible and benign.\n- None of the DO NOT MISS diagnoses fits.\n- Follow-up is booked within days, with outpatient CT for a smoker, weight loss, recurrence or any other risk feature. [11]\n\n**Return precautions**\nReturn or call 911 for more blood than streaks, any repeat bleeding, shortness of breath, chest pain, fainting, fever or a worsening cough.\n\n**Follow-up**\nPrimary care or pulmonary within days. Unexplained bleeding with a negative CT and bronchoscopy still needs surveillance for about 3 years. [11][23]',
    citation: [2, 11, 23],
    recommendation: 'Discharge only when bleeding was small and has stopped, the workup is reassuring and follow-up is booked.',
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
  {
    id: 'hmp-triage',
    type: 'question',
    module: 3,
    title: 'Hemoptysis — What Fits Best?',
    body: 'Start with the most dangerous diagnosis that fits. If it is ruled out, come back and work the next one.',
    citation: [2, 3],
    options: [
      { label: 'Massive bleeding, or worse breathing, low oxygen or instability', description: 'Airway, bleeding lung down, IR', next: 'hmp-exc-massive', urgency: 'critical' },
      { label: 'Tracheostomy bleeding, or blood that may be from the nose, mouth or stomach', description: 'Tracheo-innominate fistula first, then other sources', next: 'hmp-exc-pseudo', urgency: 'critical' },
      { label: 'Possible tuberculosis', description: 'Isolate, then test', next: 'hmp-exc-tb', urgency: 'critical' },
      { label: 'Possible pulmonary embolism', description: 'Pleuritic pain or clot risk', next: 'hmp-exc-pe', urgency: 'critical' },
      { label: 'Hypoxemia, bilateral infiltrates or falling hemoglobin', description: 'Diffuse alveolar hemorrhage', next: 'hmp-exc-dah', urgency: 'critical' },
      { label: 'Blood thinner or coagulopathy', description: 'Reverse only if life-threatening', next: 'hmp-exc-coag', urgency: 'urgent' },
      { label: 'Fever, sputum or consolidation', description: 'Pneumonia, abscess, bronchitis', next: 'hmp-exc-infection', urgency: 'urgent' },
      { label: 'Orthopnea, edema or murmur', description: 'Heart failure or mitral stenosis', next: 'hmp-exc-cardiac', urgency: 'urgent' },
      { label: 'Smoker, weight loss or recurrent bleeding', description: 'CT chest and bronchoscopy', next: 'hmp-imaging', urgency: 'urgent' },
      { label: 'More than one fits, or not sure', description: 'Urgent causes, one by one', next: 'hmp-exclusions', urgency: 'urgent' },
      { label: 'None of these fit, stable: well-appearing, no red flags', description: 'Observe or discharge criteria', next: 'hmp-negative' },
    ],
    safetyLevel: 'critical',
  },

  // ============================================================
  // Module 3: Urgent Causes
  // ============================================================
  {
    id: 'hmp-exclusions',
    type: 'question',
    module: 3,
    title: 'Time-Critical Exclusions — Pick the One That Fits',
    body: 'Start with how fast the patient is bleeding, then the likely cause. Each choice gives the next step and a link to the full consult.',
    options: [
      {
        label: 'Massive / life-threatening: large volume, gas-exchange or hemodynamic compromise',
        description: 'Airway + bleeding-lung-down + IR/thoracics \u2014 do not delay',
        next: 'hmp-exc-massive',
        urgency: 'critical',
      },
      {
        label: 'Fever, weight loss, night sweats, cavitary risk, or known/likely TB',
        description: 'Active TB \u2014 airborne isolation NOW, protect staff, notify public health',
        next: 'hmp-exc-tb',
        urgency: 'critical',
      },
      {
        label: 'Pleuritic chest pain + DVT/PE risk (immobility, cancer, prior VTE, surgery)',
        description: 'PE with pulmonary infarction \u2014 CTPA, anticoagulate if no contraindication',
        next: 'hmp-exc-pe',
        urgency: 'critical',
      },
      {
        label: 'On anticoagulant / antiplatelet or known coagulopathy, bleeding brisk',
        description: 'Coagulopathy amplifier \u2014 reverse if life-threatening bleeding',
        next: 'hmp-exc-coag',
        urgency: 'urgent',
      },
      {
        label: 'Productive cough + fever + focal consolidation',
        description: 'Pneumonia / lung abscess / bronchitis \u2014 antibiotics + imaging',
        next: 'hmp-exc-infection',
        urgency: 'urgent',
      },
      {
        label: 'Pink frothy sputum + orthopnea / edema / known heart failure',
        description: 'Cardiac pulmonary edema / mitral disease \u2014 not true hemoptysis mimic',
        next: 'hmp-exc-cardiac',
        urgency: 'urgent',
      },
      {
        label: 'Hypoxemia + bilateral infiltrates + falling hemoglobin, \u00b1 hematuria/AKI',
        description: 'Diffuse alveolar hemorrhage / pulmonary-renal syndrome \u2014 treat before serologies return',
        next: 'hmp-exc-dah',
        urgency: 'critical',
      },
      {
        label: 'Epistaxis, gum bleeding, hematemesis, tracheostomy-site bleeding, or bleeding traced to nose/GI tract',
        description: 'Pseudohemoptysis \u2014 source is NOT the lower airway (but tracheostomy bleeding = innominate fistula until excluded)',
        next: 'hmp-exc-pseudo',
      },
      {
        label: 'None of the above \u2014 non-massive hemoptysis, stable',
        description: 'Initial bundle + structured workup',
        next: 'hmp-rescue',
      },
    ],
    citation: [1, 2, 3],
    summary: 'Rate first (massive?), then cause. Each choice gives the next step and the consult.',
    safetyLevel: 'critical',
  },

  // -------- Time-critical exclusion branch results --------
  {
    id: 'hmp-exc-massive',
    type: 'result',
    module: 3,
    title: 'Massive Hemoptysis — Asphyxiation Kills First',
    body: 'Open [Massive Hemoptysis](#/tree/massive-hemoptysis) for the full airway-control, lung-isolation, and IR/bronchoscopy pathway.\n\n**The core principle: patients drown, they do not exsanguinate.** Priorities are (1) protect gas exchange, (2) localize and isolate the bleeding lung, (3) definitive control. [3]\n\n**Next 5 minutes:**\n- **Position bleeding-lung-DOWN** (lateral decubitus with the known/suspected bleeding side dependent) to protect the good lung \u2014 if the side is known. **If the bleeding side is NOT known, do not guess \u2014 sit the patient UPRIGHT or semi-recumbent** to minimize soiling of both lungs while you localize. [3,6]\n- **Airway:** high-flow O2; prepare for early intubation with a LARGE ETT (\u22658.5 mm ID) to allow therapeutic bronchoscopy and suctioning. **Size up if you can:** the companion Massive Hemoptysis consult and most critical-care sources call for **\u22658.5 mm ID (9.0 in an average-to-large adult)**, because a therapeutic bronchoscope plus effective suction will not pass a smaller tube. Place the largest tube you can safely put in. [3,6,10] Consider selective mainstem intubation of the non-bleeding lung, or a bronchial blocker placed through or alongside the large single-lumen tube under bronchoscopic guidance if skilled help is available. Avoid a double-lumen tube: its narrow lumens clot off and will not pass a therapeutic bronchoscope. [6]\n- **Aggressive suction** at the bedside continuously.\n- IV \u00d7 2 large-bore, monitor, type and CROSS; activate [Massive Transfusion](#/tree/massive-transfusion) if hemodynamically unstable.\n- **Reverse anticoagulation / correct coagulopathy** \u2014 see [Anticoagulation Reversal](#/tree/anticoag-reversal); give platelets/FFP/PCC as indicated; tranexamic acid is a reasonable adjunct. Typical regimens: **nebulized TXA 500-1000 mg (commonly 500 mg in 5 mL) q8h**, or **IV TXA 1 g over 10 min** (an IV loading dose followed by infusion is often used). Note the supporting RCT and the 2025 meta-analyses enrolled **non-massive** hemoptysis \u2014 TXA in massive bleeding is an extrapolation and never a substitute for airway control or embolization. [6,9,12]\n- **Call interventional radiology (bronchial artery embolization) and thoracic surgery / pulmonary (rigid bronchoscopy) NOW.** BAE is the definitive first-line control procedure, but be honest about the numbers: **technical success 81-100%, immediate clinical success 70-99%, and recurrent bleeding in 9.8-57.5%** depending on the underlying disease. It buys time and controls most bleeds; it does not cure the cause. [6,10]\n- **Know the BAE complications before you consent the patient:** post-embolization syndrome (chest pain, fever, dysphagia) in **1.7-31%**, and the feared one \u2014 **spinal cord infarction from inadvertent embolization of a spinal artery arising off the bronchial circulation, 0.2-6.5%**. This is why the procedure needs an experienced operator and careful pre-embolization angiography. [10]\n- CT angiography of the chest once the airway is secured and the patient is stable enough \u2014 localizes the bleeding vessel for embolization.\n\n\ud83d\uded1 Do NOT lay the patient flat/supine with active bleeding \u2014 blood soils both lungs. \ud83d\uded1 Do NOT delay IR/bronchoscopy for a perfect diagnosis \u2014 control the airway and the vessel. \ud83d\uded1 Do NOT treat a "successful" embolization as the end of the story \u2014 up to half rebleed, so admit to an ICU-capable bed and keep IR on standby.',
    recommendation: 'Bleeding-lung-down (upright if side unknown), secure the airway early with the largest ETT you can safely place, suction hard, reverse coagulopathy, TXA, and call IR (embolization) + bronchoscopy NOW. CTA to localize once stable. Expect a 10-58% rebleed rate after BAE.',
    confidence: 'definitive',
    citation: [3, 6, 9, 10, 12],
    safetyLevel: 'critical',
  },
  {
    id: 'hmp-exc-tb',
    type: 'result',
    module: 3,
    title: 'Suspected TB — Isolate Before You Work It Up',
    body: 'Open [Tuberculosis](#/tree/tuberculosis) for the diagnostic + treatment + public-health pathway.\n\n**Hemoptysis with fever, weight loss, night sweats, chronic cough, or TB risk factors (endemic-region origin, HIV/immunocompromise, incarceration, homelessness, known exposure) = active pulmonary TB until excluded.** [4]\n\n**Next 5 minutes:**\n- **Airborne isolation immediately** \u2014 negative-pressure room, N95 for all staff, mask the patient. This protects everyone and is the highest-yield early action.\n- Chest X-ray (upper-lobe infiltrate/cavitation is classic), then CT chest as indicated.\n- Sputum for AFB smear \u00d7 3 (**collected at least 8 hours apart, with at least one early-morning specimen**) and NAAT (rapid molecular test, e.g., Xpert MTB/RIF); mycobacterial culture on every specimen. Smear sensitivity is only ~50-80%; NAAT is ~95-98% sensitive in smear-positive but drops to ~60-77% in smear-negative disease \u2014 **a single negative test does not clear the patient out of isolation.** [7]\n- HIV test; assess for drug resistance risk. In advanced HIV (CD4 <200) add **urine LAM**. [7]\n- Notify public health / infection control. **De-isolation inside the hospital follows your facility\'s infection-control criteria for airborne precautions. The 2024 NTCA guideline (endorsed by IDSA) is more permissive and risk-stratified, but it covers community settings only and explicitly excludes hospitals and other healthcare facilities, so do not use it to lift precautions in the ED or on a ward. Make the de-isolation call with ID/infection control and public health, not unilaterally in the ED.** [17]\n- Treat concurrent bleeding on its own merits (may still be massive \u2014 TB is a leading cause of massive hemoptysis via Rasmussen aneurysm; IR embolization if brisk).\n- **Treatment note:** standard therapy remains RIPE for drug-susceptible disease [4], but CDC 2022 interim guidance endorses a **4-month rifapentine-moxifloxacin regimen** as an option in selected patients \u226512 years old \u2014 the regimen choice belongs to ID/public health, not the ED. [16]\n\n\ud83d\uded1 Do NOT leave a suspected-TB patient in an open ED bay \u2014 isolate first, diagnose second. \ud83d\uded1 A cavitary lesion that bleeds massively (Rasmussen aneurysm) still needs IR embolization regardless of TB status. \ud83d\uded1 Do NOT use one negative AFB smear or NAAT to lift airborne precautions.',
    recommendation: 'Airborne isolate NOW (N95, negative pressure, mask patient). CXR/CT, sputum AFB smear \u00d73 \u22658 h apart + NAAT + culture, HIV test (urine LAM if CD4 <200), notify public health. Do not de-isolate on a single negative test. Treat brisk bleeding as massive.',
    confidence: 'definitive',
    citation: [4, 7, 16, 17],
    safetyLevel: 'critical',
  },
  {
    id: 'hmp-exc-pe',
    type: 'result',
    module: 3,
    title: 'PE with Pulmonary Infarction',
    body: 'Open [Pulmonary Embolism Treatment](#/tree/pe-treatment) for risk stratification, anticoagulation, and thrombolysis pathway.\n\n**Hemoptysis + pleuritic chest pain + VTE risk factors suggests pulmonary embolism with infarction.** Hemoptysis is a recognized (if less common) PE presentation and creates a management tension: PE needs anticoagulation, but the patient is bleeding. [5]\n\n**Next 5 minutes:**\n- **Pregnant or recently delivered:** do not use Wells or the usual D-dimer cutoff. [PE in pregnancy](#/tree/pe-pregnancy) [5][25]\n- Risk-stratify with Wells. Do NOT use PERC: hemoptysis is itself a PERC criterion, so no patient on this screen can be PERC-negative. If PE-unlikely, send a D-dimer; if PE-likely or the D-dimer is positive, **CT pulmonary angiography** is the test of choice.\n- IV access, monitor, oxygen, ECG (right-heart strain), troponin/BNP if PE confirmed.\n- **Anticoagulation** if PE confirmed AND bleeding is limited to minor hemoptysis \u2014 the infarct bleeding is usually self-limited and does NOT contraindicate anticoagulation.\n- **If hemoptysis is massive/brisk, anticoagulation is relatively contraindicated** \u2014 weigh clot burden vs bleeding; consider IVC filter and involve pulmonary/hematology; treat the bleeding first.\n- Assess for right-heart strain and hemodynamic instability. Right-heart strain alone (intermediate risk) is NOT an indication for routine full-dose thrombolysis; reperfusion is for hemodynamic instability. Active bleeding is an absolute contraindication to systemic fibrinolysis (ESC 2019), so in an unstable patient with ongoing hemoptysis call the PE response team early for surgical embolectomy or catheter-directed treatment. See the PE consult\u2019s reperfusion pathway. [5]\n\n\ud83d\uded1 Minor infarct-related hemoptysis does NOT automatically preclude anticoagulating a confirmed PE. \ud83d\uded1 But massive hemoptysis flips the calculus \u2014 do not anticoagulate into a life-threatening pulmonary bleed.',
    recommendation: 'CTPA to confirm. Minor hemoptysis + confirmed PE \u2192 anticoagulate. Massive hemoptysis \u2192 anticoagulation relatively contraindicated; treat bleeding first, consider IVC filter, involve pulm/heme. Pregnant or recently delivered: do not use Wells or the usual D-dimer cutoff.',
    confidence: 'recommended',
    citation: [5, 24, 25],
    safetyLevel: 'warning',
  },
  {
    id: 'hmp-exc-coag',
    type: 'result',
    module: 3,
    title: 'Coagulopathy / Anticoagulant Amplifier',
    body: 'Anticoagulants, antiplatelets, and coagulopathy do not usually CAUSE hemoptysis alone \u2014 but they turn a small lesion into a dangerous bleed. Find the underlying source AND correct the coagulopathy if bleeding is significant. [1]\n\n**Next 5 minutes:**\n- Send CBC, PT/INR, aPTT, fibrinogen, type and screen; renal/hepatic function.\n- **If bleeding is life-threatening, reverse:** open [Anticoagulation Reversal](#/tree/anticoag-reversal). Warfarin \u2192 4-factor PCC + vitamin K; DOAC \u2192 4-factor PCC (Xa inhibitors; andexanet alfa is no longer marketed in the US) or idarucizumab (dabigatran); heparin \u2192 protamine. Platelets for antiplatelet-associated bleeding or thrombocytopenia. FFP/cryoprecipitate for factor/fibrinogen deficits. [8]\n- **Andexanet is not a free lunch.** ANNEXA-I (NEJM 2024) improved hemostatic efficacy (67.0% vs 53.1%) but nearly **doubled thrombotic events (10.3% vs 5.6%, p=0.048), with ischemic stroke 6.5% vs 1.5%.** Where it is still available outside the US, reserve it for genuinely life-threatening bleeding, and be explicit about the trade with the admitting team. 4F-PCC remains a reasonable alternative where andexanet is unavailable or the thrombotic risk is prohibitive. [15]\n- **Tranexamic acid** is a reasonable adjunct for pulmonary hemorrhage: **nebulized 500-1000 mg (commonly 500 mg in 5 mL) up to q8h**, or **IV 1 g over 10 min**. The evidence base is non-massive hemoptysis. [9,12]\n- Do NOT reverse reflexively for minor blood-streaking \u2014 weigh thrombotic risk (mechanical valve, recent VTE/PE, stent). Reverse when the bleed is life-threatening.\n- Still pursue the source: imaging, bronchoscopy, malignancy/TB/infection workup \u2014 the amplifier is not the diagnosis.\n\n\ud83d\uded1 Reversal is for LIFE-THREATENING bleeding, not blood-tinged sputum. \ud83d\uded1 An anticoagulated patient with hemoptysis still needs a source workup \u2014 do not stop at \u201cit\u2019s the blood thinner.\u201d \ud83d\uded1 Reversing a patient with a mechanical valve or a fresh PE trades one lethal problem for another \u2014 make that call deliberately, not reflexively.',
    recommendation: 'Send coags + type/screen. Reverse (PCC/vitamin K, idarucizumab, protamine, platelets) ONLY for life-threatening bleeding; TXA adjunct (neb 500-1000 mg q8h or IV 1 g). Weigh thrombotic risk \u2014 ANNEXA-I (andexanet no longer marketed in the US): thrombotic events roughly doubled. Still work the source.',
    confidence: 'recommended',
    citation: [1, 8, 9, 12, 15],
    safetyLevel: 'warning',
  },
  {
    id: 'hmp-exc-infection',
    type: 'result',
    module: 3,
    title: 'Infectious Cause — Pneumonia / Bronchitis / Abscess',
    body: 'Acute bronchitis is the single most common cause of mild hemoptysis; pneumonia, lung abscess, and necrotizing infection cause larger volumes. [1,2]\n\n**Open [Pneumonia](#/tree/pneumonia)** for the CURB-65/severity, antibiotic, and disposition pathway when consolidation is present.\n\n**Recognize:**\n- **Acute bronchitis** \u2014 blood-streaked sputum with a viral/post-viral cough, no consolidation, otherwise well. Usually self-limited; reassurance + follow-up.\n- **Bacterial pneumonia** \u2014 fever, focal crackles, consolidation on imaging \u2192 antibiotics per severity.\n- **Lung abscess / necrotizing pneumonia** \u2014 indolent, foul sputum, cavity on CT; prolonged antibiotics, drainage if needed.\n- **Fungal (aspergilloma in an old cavity)** \u2014 can bleed massively; CT, pulmonary consult, IR if brisk.\n- **Bronchiectasis exacerbation** \u2014 chronic productive cough with recurrent hemoptysis.\n\n**Next 5 minutes:**\n- CBC, CMP, CRP, blood cultures if febrile/septic, sputum Gram stain + culture.\n- Chest X-ray; CT chest if abscess/cavity/mass suspected or bleeding recurrent.\n- Antibiotics targeted to the syndrome and severity.\n- Screen for TB risk in parallel \u2014 isolate if any concern.\n\n\ud83d\uded1 Do NOT assume \u201cjust bronchitis\u201d in a smoker \u226540, with weight loss, or with recurrent hemoptysis \u2014 image and arrange follow-up to exclude malignancy.',
    recommendation: 'Match to the syndrome: bronchitis (supportive), pneumonia (antibiotics per severity), abscess/cavity (CT + prolonged abx \u00b1 drainage). Screen TB. Image + follow up if smoker/weight loss/recurrent.',
    confidence: 'recommended',
    citation: [1, 2],
    safetyLevel: 'warning',
  },
  {
    id: 'hmp-exc-cardiac',
    type: 'result',
    module: 3,
    title: 'Cardiac Cause — Pulmonary Edema / Mitral Disease',
    body: 'Pink, frothy sputum with orthopnea, PND, and edema is usually cardiogenic pulmonary edema rather than true bronchial-artery hemoptysis; mitral stenosis and severe heart failure can cause frank hemoptysis from pulmonary venous hypertension. [1]\n\n**Open [CHF Exacerbation](#/tree/chf-exacerbation)** for the diuresis / afterload-reduction / disposition pathway when heart failure is the driver.\n\n**Recognize:**\n- **Acute pulmonary edema** \u2014 pink frothy secretions, bilateral crackles, hypoxia, elevated BNP; treat the failure (oxygen/NIV, nitrates, diuresis), not the \u201cbleeding.\u201d\n- **Mitral stenosis** \u2014 hemoptysis from ruptured bronchial-pulmonary venous anastomoses; diastolic murmur, atrial fibrillation, echocardiography.\n- **Left atrial / pulmonary venous hypertension** of any cause.\n\n**Next 5 minutes:**\n- ECG, chest X-ray, BNP, troponin, echo as available.\n- Treat the underlying cardiac process (see CHF consult); manage hypoxia with oxygen/NIV.\n- Do not chase a \u201cbronchial source\u201d workup when the picture is clearly cardiogenic edema \u2014 but keep true hemoptysis on the differential if bleeding is frank or recurrent.\n\n**Pregnant:** no ACE inhibitor, ARB or nitroprusside; call obstetrics and cardiology. [26]\n\n**Mitral stenosis with fast AF:** slow the rate, diurese gently. [26]\n\n\ud83d\uded1 Frothy pink edema fluid is not the same as bronchial hemorrhage \u2014 treat the pump. \ud83d\uded1 New AF + hemoptysis + diastolic murmur \u2192 think mitral stenosis, get an echo.',
    recommendation: 'Treat the cardiac cause (CHF consult: oxygen/NIV, nitrates, diuresis). Get ECG, CXR, BNP, echo. Consider mitral stenosis with AF + diastolic murmur. Keep true hemoptysis on the differential if frank/recurrent. Pregnant: no ACE inhibitor, ARB or nitroprusside; call obstetrics and cardiology. Mitral stenosis with fast AF: slow the rate, diurese gently.',
    confidence: 'recommended',
    citation: [1, 26],
    safetyLevel: 'warning',
  },
  {
    id: 'hmp-exc-dah',
    type: 'result',
    module: 3,
    title: 'Diffuse Alveolar Hemorrhage — The Bleed You Cannot See',
    body: '**Diffuse alveolar hemorrhage (DAH) is the hemoptysis diagnosis that hides.** Bleeding is into the alveoli, not the airways, so **up to one-third of patients have NO hemoptysis at all** \u2014 the tell is hypoxemia + new bilateral infiltrates + an otherwise unexplained hemoglobin drop. Reported mortality is **25-50%**, and it is driven by how fast immunosuppression starts. [13]\n\n**The triad to pattern-match:**\n1. **Hypoxemia / new respiratory failure** out of proportion to the volume of blood you actually see.\n2. **New bilateral, often perihilar, alveolar infiltrates** on CXR or CT.\n3. **A falling hemoglobin** with no external blood loss to explain it.\n\n**Think pulmonary-renal syndrome when hematuria or AKI is also present:** ANCA-associated vasculitis (GPA, MPA), anti-GBM/Goodpasture disease, SLE, antiphospholipid syndrome. Other causes: drugs and toxins, stem-cell transplant, mitral stenosis, and cocaine.\n\n**Next 15 minutes:**\n- **Oxygen and airway support.** These patients decompensate on the DAH timeline, not the hemoptysis timeline \u2014 escalate early, and remember that **PEEP can tamponade alveolar bleeding** in the intubated patient.\n- **Send the panel now, do not wait for the consultant:** CBC with serial hemoglobins, creatinine, **urinalysis with microscopy (dysmorphic RBCs, RBC casts)**, ANCA (PR3, MPO), anti-GBM, ANA, anti-dsDNA, complements, coagulation studies, and a blood gas.\n- **Get CT chest** (ground-glass/consolidative opacities) and involve **pulmonary + nephrology + rheumatology early**.\n- **Bronchoscopy with sequential BAL is the confirmatory test** \u2014 progressively bloodier return across aliquots, and hemosiderin-laden macrophages on later sampling.\n- **Immunosuppression is time-critical.** In a patient with a convincing DAH picture, high-dose (pulse) corticosteroids are typically started **before serologies return**, with plasma exchange and cyclophosphamide/rituximab added per the underlying disease. **Make that call with nephrology/rheumatology \u2014 do not start it unilaterally, and do not sit on it either.** [13]\n\n\ud83d\uded1 Absence of hemoptysis does NOT exclude DAH \u2014 a third of cases never cough up blood. \ud83d\uded1 Do NOT wait for ANCA/anti-GBM results before calling the consultant; the serologies take days and the lung does not. \ud83d\uded1 Bronchial artery embolization does NOT help DAH \u2014 the bleeding is alveolar and diffuse, not from a discrete bronchial vessel.',
    recommendation: 'Hypoxemia + bilateral infiltrates + falling Hgb = DAH until proven otherwise, with or without hemoptysis. Send UA with micro, ANCA, anti-GBM, ANA, complements now; CT chest; call pulm/neph/rheum. Sequential BAL confirms. Pulse steroids \u00b1 plasma exchange are started before serologies return, in conjunction with the consultant. Embolization has no role.',
    confidence: 'recommended',
    citation: [13],
    safetyLevel: 'critical',
  },
  {
    id: 'hmp-exc-pseudo',
    type: 'result',
    module: 3,
    title: 'Pseudohemoptysis — Source Is Not the Lower Airway',
    body: 'Before committing to a pulmonary workup, confirm the blood actually comes from the lungs. Misattributed nasopharyngeal or gastrointestinal bleeding (pseudohemoptysis) sends patients down the wrong pathway. [1]\n\n**Distinguish the source:**\n- **Pulmonary (true hemoptysis)** \u2014 bright red, frothy, mixed with sputum, alkaline pH, preceded by coughing/gurgling, often a history of lung disease.\n- **Upper airway / ENT** \u2014 epistaxis, gum/dental bleeding, oropharyngeal lesion; blood drips posteriorly and is coughed up. Examine the nose and mouth; see [Epistaxis](#/tree/epistaxis), [Post-Tonsillectomy Bleed](#/tree/post-tonsillectomy-bleed), or [Dental Extraction Complications](#/tree/dental-extraction-complications). Control the local source.\n- **Gastrointestinal (hematemesis)** \u2014 dark/coffee-ground, mixed with food, acidic pH, preceded by nausea/vomiting, history of ulcer/varices/alcohol. If this is really a GI bleed, redirect to the GI pathway ([Upper GI Bleed](#/tree/upper-gi-bleed)).\n\n**One "pseudohemoptysis" that is anything but:** a patient with a **tracheostomy** who bleeds from the stoma or tube is NOT an ENT nuisance bleed \u2014 assume **tracheo-innominate fistula** until proven otherwise. See [Tracheo-Innominate Fistula](#/tree/tracheo-innominate-fistula). A sentinel bleed came first in about 44% of cases, and major hemorrhage followed within a week in 28%. Median onset is around 79 days post-tracheostomy, and cuff hyperinflation or the Utley manoeuvre buys the only minutes you get. [14]\n\n**Next 5 minutes:**\n- Direct exam of nose/oropharynx; look for an ENT source you can control at the bedside.\n- If GI source suspected, pivot to the GI-bleed workup (NG lavage is unreliable; endoscopy is definitive).\n- Only after excluding pseudohemoptysis, commit to the pulmonary workup below.\n\n\ud83d\uded1 A missed GI bleed dressed as \u201chemoptysis\u201d delays endoscopy and transfusion \u2014 always ask \u201cvomited or coughed?\u201d and check the pH/color. \ud83d\uded1 Never write off bleeding around a tracheostomy as local granulation tissue without considering tracheo-innominate fistula.',
    recommendation: 'Confirm the blood is pulmonary (bright, frothy, alkaline, coughed) before working it up as hemoptysis. Examine nose/mouth for an ENT source; redirect to the GI-bleed pathway if hematemesis. Bleeding around a tracheostomy = tracheo-innominate fistula until excluded.',
    confidence: 'recommended',
    citation: [1, 14],
  },

  // ============================================================
  // Module 3 — Initial Bundle + Reassess
  // ============================================================
  {
    id: 'hmp-rescue',
    type: 'info',
    module: 4,
    title: 'Initial Bundle — Non-Massive Hemoptysis',
    body: 'No life-threat hit, bleeding is small-volume and stable. Standard ED bundle while you work up the cause: [1,2]\n\n**THE BUNDLE:**\n- **IV access, monitor, continuous SpO2, supplemental O2** to keep saturations up.\n- **Quantify and track** the volume/rate of bleeding \u2014 escalate immediately if it becomes massive (position bleeding-side-down, secure airway).\n- **Focused labs:** CBC (anemia, platelets), CMP, PT/INR + aPTT (coagulopathy), type and screen, D-dimer only if PE is being risk-stratified, sputum studies (Gram stain, AFB, culture, cytology) as indicated.\n- **Chest X-ray** on everyone; **CT chest** (with contrast / CTPA depending on suspicion) for anything beyond simple bronchitis, for smokers \u226540, weight loss, recurrent bleeding, or a mass.\n- **ECG** if any cardiac or PE concern.\n- **Isolate for TB** the moment risk factors appear.\n- **Cough suppression** (e.g., an antitussive) can reduce mechanical trauma from repetitive coughing **in mild, low-volume, non-massive bleeding only.** \u26A0\uFE0F **This is the opposite of what you do in massive hemoptysis** \u2014 the [Massive Hemoptysis](#/tree/massive-hemoptysis) pathway lists avoiding cough suppressants as a critical action, because cough is the only mechanism clearing blood from the airway and suppressing it risks retained clot and obstruction. If the bleeding is brisk, ongoing, or the patient is struggling to clear secretions, do NOT suppress the cough. [3,6]\n- **Nebulized tranexamic acid 500-1000 mg** (commonly 500 mg in 5 mL, up to q8h) is a reasonable adjunct in this non-massive group \u2014 this is exactly the population the RCT and the 2025 meta-analyses studied, with faster bleeding resolution, shorter length of stay, and roughly 43% fewer invasive procedures. [9,12]\n- **Reverse/hold anticoagulation** only if bleeding is significant and thrombotic risk allows.\n\n**Reassess:** stable and self-limited with a benign X-ray vs recurrent/larger bleeding needing CT + bronchoscopy/pulmonary consult.',
    citation: [1, 2, 3, 6, 9, 12],
    next: 'hmp-rescue-reassess',
    summary: 'IV + O2 + quantify bleeding + CBC/coags/type-screen + CXR (CT chest if beyond bronchitis) + ECG. Isolate for TB on any risk. Escalate instantly if bleeding turns massive.',
    safetyLevel: 'warning',
  },
  {
    id: 'hmp-rescue-reassess',
    type: 'question',
    module: 4,
    title: 'Reassess — Rate and Workup',
    body: 'Re-examine: is the bleeding continuing, what does the imaging show, is a source identified?',
    options: [
      {
        label: 'Bleeding stopped, benign CXR, low-risk patient, cause explained (e.g., bronchitis)',
        description: 'Discharge pathway with follow-up',
        next: 'hmp-dispo-discharge',
      },
      {
        label: 'Recurrent / moderate bleeding or abnormal imaging needing CT + bronchoscopy',
        description: 'Admit or observe for workup and monitoring',
        next: 'hmp-imaging',
        urgency: 'urgent',
      },
      {
        label: 'Bleeding escalating to massive / airway compromise / instability',
        description: 'STOP. Go back to the urgent causes; airway + IR now',
        next: 'hmp-exclusions',
        urgency: 'critical',
      },
      {
        label: 'Specific diagnosis confirmed (PE, TB, pneumonia, cancer)',
        description: 'Open the consult for that diagnosis',
        next: 'hmp-dispo',
      },
    ],
    citation: [1, 2],
    summary: 'Stopped + benign + low-risk \u2192 discharge. Recurrent/abnormal \u2192 CT + admit/observe. Escalating \u2192 STOP, go back to the urgent causes (airway + IR).',
  },

  // ============================================================
  // Module 4 — Imaging / Workup Decision
  // ============================================================
  {
    id: 'hmp-imaging',
    type: 'info',
    module: 5,
    title: 'Imaging & Workup Decision',
    body: 'The goal is to (1) localize the bleeding, (2) find the cause, (3) risk-stratify for recurrence. [1,2,6]\n\n**Chest X-ray (everyone):** cheap, fast; identifies mass, consolidation, cavity, edema. A normal CXR does NOT exclude a serious cause. **Put a number on that:** among patients with hemoptysis and a normal or non-localizing chest radiograph, roughly **9.6-10% still turn out to have a malignancy**, and in that cohort CT is about **96% sensitive for cancer versus ~54% for bronchoscopy.** A clean film buys you nothing but time. [11]\n\n**CT chest \u2014 the key test for anything beyond trivial bronchitis:**\n- **CT chest with contrast / CT angiography** \u2014 localizes bleeding, defines bronchial artery anatomy for embolization, detects malignancy, bronchiectasis, AVM, aspergilloma.\n- **CT pulmonary angiography (CTPA)** \u2014 when PE is suspected. See [PE Treatment](#/tree/pe-treatment).\n- Indications: massive/moderate hemoptysis, recurrent hemoptysis, abnormal CXR, smoker \u226540, weight loss, or planned embolization.\n- **The current ACR Appropriateness Criteria carry no age, pack-year or blood-volume cut-off:** chest X-ray plus CT chest with IV contrast or CTA chest is rated usually appropriate for ALL non-massive hemoptysis, and chest X-ray plus CTA chest for recurrent hemoptysis. Do not use age under 40, a light smoking history or a small bleed volume as a reason to withhold CT. [11]\n\n**Bronchoscopy:**\n- Localizes and can treat active bleeding (topical agents, tamponade, cautery); indicated for massive hemoptysis, unclear source, or suspected endobronchial lesion. Rigid bronchoscopy for large-volume bleeding.\n- **Sequence matters: do the CT first when the patient is stable enough.** CT before bronchoscopy identifies the bleeding source in roughly **75% of cases versus ~50% for bronchoscopy alone**, and the CT map tells the bronchoscopist and the interventional radiologist where to go. In a crashing patient, airway control and bronchoscopy come first. [3,6]\n\n**Sputum studies:** AFB smear/culture + NAAT ([Tuberculosis](#/tree/tuberculosis)), Gram stain/culture ([Pneumonia](#/tree/pneumonia)), cytology for malignancy.\n\n**Labs:** CBC, coags, type and screen; renal/urinalysis if pulmonary-renal syndrome (Goodpasture, ANCA vasculitis) suspected (hemoptysis + hematuria + AKI \u2192 send ANCA, anti-GBM, urinalysis, and go to [Diffuse alveolar hemorrhage](#/node/hmp-exc-dah) \u2014 remember a third of DAH never produces hemoptysis at all). [13]\n\n**When minimal workup suffices:** young, low-risk patient with clear acute bronchitis, small blood-streaking, normal CXR, no red flags \u2014 outpatient follow-up rather than CT.',
    citation: [1, 2, 3, 6, 11, 13],
    next: 'hmp-dispo',
    summary: 'CXR for all; CT chest/CTA for anything beyond bronchitis, recurrent bleeding, smokers \u226540, or planned embolization. CTPA if PE. Bronchoscopy localizes/treats. Send ANCA/anti-GBM if pulmonary-renal picture.',
  },

  // ============================================================
  // Module 5 — Disposition
  // ============================================================
  {
    id: 'hmp-dispo',
    type: 'question',
    module: 6,
    title: 'Disposition',
    body: 'Disposition is driven by bleeding volume/rate, the cause, and recurrence risk. Once the diagnosis is made, follow that consult for disposition.',
    options: [
      {
        label: 'Discharge \u2014 trivial self-limited bleeding, benign cause, low-risk, reliable',
        description: 'Outpatient workup + strict return precautions',
        next: 'hmp-dispo-discharge',
      },
      {
        label: 'Observe / admit ward \u2014 moderate or recurrent bleeding, workup pending',
        description: 'Monitored bed for serial assessment + CT/bronchoscopy',
        next: 'hmp-dispo-observe',
        urgency: 'urgent',
      },
      {
        label: 'ICU / admit \u2014 massive or ongoing bleeding, airway risk, instability',
        description: 'ICU with IR/thoracics available; follow the consult\'s criteria',
        next: 'hmp-dispo-admit',
        urgency: 'critical',
      },
    ],
    citation: [1, 2],
    summary: 'Discharge trivial/benign/low-risk; observe or admit moderate/recurrent; ICU for massive/ongoing bleeding or airway risk.',
  },
  {
    id: 'hmp-dispo-discharge',
    type: 'result',
    module: 6,
    title: 'Discharge — Trivial Self-Limited Hemoptysis',
    body: 'Safe discharge criteria: [1,2]\n\n1. **Small volume, now stopped** (blood-streaked sputum, not frank blood; no ongoing bleeding).\n2. **Benign, explained cause** \u2014 e.g., acute bronchitis or an upper-airway source that has been controlled.\n3. **Normal or reassuring CXR**, normal vitals, no hypoxia, no anemia on CBC.\n4. **Low malignancy/TB risk** \u2014 non-smoker or smoker <40 without weight loss, no TB risk, no recurrent bleeding.\n5. **No coagulopathy** driving the bleed (or it has been addressed).\n6. **Reliable follow-up** arranged \u2014 primary care / pulmonary within days, and outpatient CT if any risk features.\n\n**Written return precautions:**\n- Any increase in blood volume, coughing up more than streaks, or frank blood \u2014 return / call 911\n- Shortness of breath, chest pain, fever, light-headedness, worsening cough\n- Recurrent episodes\n\n**Counseling:** smoking cessation; complete the outpatient workup even if bleeding stops (malignancy can present with a single small bleed and a normal X-ray). Smoking cessation is not a throwaway line here \u2014 in hemoptysis cohorts continued smoking carries roughly a **3.9-fold odds of recurrent bleeding**. [11]\n\n**Cryptogenic hemoptysis still needs a plan.** If the bleeding stops and the CT and bronchoscopy find nothing, that is not the end \u2014 **ACR recommends surveillance for about 3 years**, because an occult malignancy can declare itself later. Say this out loud to the patient and write it in the discharge instructions; an unexplained bleed is a diagnosis deferred, not a diagnosis excluded. [11][23]\n\n**Imaging note:** the current ACR Appropriateness Criteria carry no age, pack-year or blood-volume cut-off. Chest X-ray plus CT chest with IV contrast or CTA chest is rated usually appropriate for ALL non-massive hemoptysis. Being under 40, a light smoker or having a small-volume bleed is not a reason to skip CT; if CT is not done in the ED, arrange it as an outpatient and document the plan. [11]\n\n**Do NOT discharge if:** smoker \u226540, weight loss, recurrent hemoptysis, abnormal imaging, hypoxia, anemia, anticoagulated with ongoing bleeding, TB risk, or unreliable follow-up.',
    recommendation: 'Discharge only if bleeding trivial and stopped, cause benign and explained, CXR/CBC reassuring, low TB/cancer risk, follow-up arranged. Strong return precautions; complete outpatient CT if any risk feature. Cryptogenic hemoptysis needs ~3 years of surveillance; continued smoking carries ~3.9x odds of recurrence.',
    next: 'hmp-negative',
    confidence: 'definitive',
    citation: [1, 2, 11, 23],
  },
  {
    id: 'hmp-dispo-observe',
    type: 'result',
    module: 6,
    title: 'Observe / Admit Ward — Moderate or Recurrent',
    body: 'Monitored inpatient bed appropriate when: [1,6]\n\n- Moderate-volume or recurrent hemoptysis that has settled but could recur\n- Abnormal imaging requiring CT chest and/or bronchoscopy\n- Pneumonia/abscess needing IV antibiotics\n- Anticoagulated patient with ongoing minor bleeding needing observation and possible reversal decisions\n- PE confirmed with hemoptysis requiring careful anticoagulation monitoring\n- Anemia requiring transfusion or serial hemoglobins\n\n**Inpatient protocol:**\n- Continuous monitoring, suction available, blood typed and available\n- Serial hemoglobin, quantify ongoing bleeding\n- Complete CT chest \u00b1 bronchoscopy; pulmonary consult\n- Treat the identified cause (antibiotics, TB regimen with isolation, anticoagulation for PE)\n- Keep IR/thoracic surgery aware if there is any risk of escalation\n\n**Escalate to ICU** if bleeding becomes massive, gas exchange deteriorates, or hemodynamics destabilize \u2014 position bleeding-side-down and secure the airway.',
    recommendation: 'Monitored ward bed with suction/typed blood, serial hemoglobin, CT \u00b1 bronchoscopy, pulmonary consult, and cause-directed treatment. Escalate to ICU if bleeding turns massive.',
    confidence: 'recommended',
    citation: [1, 6],
  },
  {
    id: 'hmp-dispo-admit',
    type: 'result',
    module: 6,
    title: 'Admit ICU — Massive or Ongoing Bleeding',
    body: 'ICU admission for: [3,6]\n\n- **Massive / life-threatening hemoptysis** (per [Massive Hemoptysis](#/tree/massive-hemoptysis)) \u2014 actual or impending airway compromise, large volume, or hemodynamic instability\n- **Ongoing active bleeding** requiring airway protection, transfusion, or urgent IR embolization / bronchoscopy\n- **Post-embolization or post-bronchoscopy** monitoring after intervention\n- **Respiratory failure** from blood soiling the airways\n\n**ICU/procedural priorities:**\n- Definitive airway (large ETT; selective intubation / bronchial blocker if needed), aggressive suction, bleeding-lung-down positioning\n- IR for bronchial artery embolization \u2014 **technical success 81-100% and immediate clinical success 70-99%, but 9.8-57.5% rebleed**, so a successful embolization is a reprieve, not a cure. Keep thoracic surgery engaged for embolization failure, rebleeding, or a surgically resectable source. [6,10]\n- Correct coagulopathy, transfuse ([Massive Transfusion](#/tree/massive-transfusion) if unstable), TXA (nebulized 500-1000 mg q8h or IV 1 g over 10 min) [9,12]\n- Treat the underlying cause once stabilized (TB regimen + isolation, antibiotics, anticoagulation decisions for PE)\n\n**Post-embolization monitoring \u2014 know the complications:** post-embolization syndrome (chest pain, fever, dysphagia) in **1.7-31%**, and **spinal cord infarction in 0.2-6.5%** from non-target embolization of a spinal artery arising off the bronchial circulation. **Do a focused neurologic exam of the lower extremities after every BAE** \u2014 new paraparesis or a sensory level is a spinal cord infarct until proven otherwise, and it will not be found if nobody looks. [10]\n\n**Service selection:** ICU with pulmonary / interventional radiology / thoracic surgery co-management. TB \u2192 airborne-isolation negative-pressure ICU bed + public-health notification.\n\n**Handoff content:** volume/rate and trend, side of bleeding if known, airway status and ETT size, interventions done (embolization, bronchoscopy), post-BAE neuro exam, coagulation status and reversal given, transfusion given, presumed cause, isolation status.',
    recommendation: 'ICU with pulmonary + IR + thoracic surgery. Secure airway, isolate the bleeding lung, embolize (IR), correct coagulopathy, transfuse. Expect a 10-58% rebleed rate after BAE and document a post-procedure lower-extremity neuro exam (spinal cord infarction 0.2-6.5%). Airborne isolation if TB.',
    confidence: 'definitive',
    citation: [3, 6, 9, 10, 12],
    safetyLevel: 'critical',
  },
];

export const HEMOPTYSIS_HUB_CRITICAL_ACTIONS = [
  { text: 'Triage by volume/rate FIRST \u2014 massive hemoptysis kills by asphyxiation; position bleeding-lung-down, secure airway, call IR.', nodeId: 'hmp-exc-massive' },
  { text: 'Fever/weight loss/night sweats or TB risk \u2014 airborne isolate immediately (N95, negative pressure, mask patient) before workup.', nodeId: 'hmp-exc-tb' },
  { text: 'Hemoptysis + pleuritic pain + VTE risk = PE; CTPA. Minor bleeding still allows anticoagulation; massive bleeding does not.', nodeId: 'hmp-exc-pe' },
  { text: 'Reverse anticoagulation/coagulopathy only for LIFE-THREATENING bleeding; TXA adjunct. Still work the underlying source.', nodeId: 'hmp-exc-coag' },
  { text: 'Hypoxemia + bilateral infiltrates + falling hemoglobin = diffuse alveolar hemorrhage \u2014 up to a third of DAH has NO hemoptysis. Send UA/ANCA/anti-GBM and call pulm/neph/rheum before serologies return.', nodeId: 'hmp-exc-dah' },
  { text: 'Confirm the blood is truly pulmonary (bright, frothy, alkaline, coughed) \u2014 exclude nasopharyngeal and GI pseudohemoptysis. Bleeding around a tracheostomy = tracheo-innominate fistula until excluded. A sentinel bleed came first in about 44% of cases, and major hemorrhage followed within a week in 28%.', nodeId: 'hmp-exc-pseudo' },
  { text: 'Initial bundle: IV + O2 + quantify bleeding + CBC/coags/type-screen + CXR (CT chest if beyond bronchitis) + ECG.', nodeId: 'hmp-rescue' },
  { text: 'Bleeding escalating to massive or airway compromise = STOP, go back to the urgent causes, airway + IR now.', nodeId: 'hmp-rescue-reassess' },
  { text: 'CT chest/CTA for anything beyond bronchitis, recurrent bleeding, or smokers \u226540; CT BEFORE bronchoscopy when stable (~75% vs ~50% source yield). A normal CXR still misses ~10% malignancy.', nodeId: 'hmp-imaging' },
  { text: 'Discharge only trivial, stopped, benign, low-risk bleeding with follow-up; complete outpatient CT if any risk feature.', nodeId: 'hmp-dispo-discharge' },
  { text: 'Massive/ongoing bleeding = ICU with pulmonary + IR (embolization) + thoracic surgery; airborne isolation if TB. BAE rebleeds in 10-58% and carries a 0.2-6.5% spinal cord infarction risk \u2014 document a post-procedure lower-extremity neuro exam.', nodeId: 'hmp-dispo-admit' },
];

export const HEMOPTYSIS_HUB_CITATIONS: Citation[] = [
  { num: 1, text: "O'Gurek D, Choi HYJ. Hemoptysis: Evaluation and Management. Am Fam Physician. 2022;105(2):144-151. PMID: 35166503. (Current AAFP review; supersedes Earwood & Thompson 2015 \u2014 PMID 25955625 \u2014 which this consult previously cited. No newer AAFP hemoptysis review as of July 2026.)" },
  { num: 2, text: 'Ittrich H, Bockhorn M, Klose H, Simon M. The Diagnosis and Treatment of Hemoptysis. Dtsch Arztebl Int. 2017;114(21):371-381. doi:10.3238/arztebl.2017.0371. PMID: 28625277.' },
  { num: 3, text: 'Radchenko C, Alraiyes AH, Shojaee S. A systematic approach to the management of massive hemoptysis. J Thorac Dis. 2017;9(Suppl 10):S1069-S1086. doi:10.21037/jtd.2017.06.41. PMID: 29214066.' },
  { num: 4, text: 'Nahid P, Dorman SE, Alipanah N, et al. Official ATS/CDC/IDSA Clinical Practice Guidelines: Treatment of Drug-Susceptible Tuberculosis. Clin Infect Dis. 2016;63(7):e147-e195. doi:10.1093/cid/ciw376. PMID: 27516382. (Still the base treatment guideline; see [16] for the 2022 CDC 4-month rifapentine-moxifloxacin option.)' },
  { num: 5, text: 'Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism developed in collaboration with the ERS. Eur Heart J. 2020;41(4):543-603. doi:10.1093/eurheartj/ehz405. PMID: 31504429. (No successor ESC PE guideline published as of July 2026.)' },
  { num: 6, text: 'Davidson K, Shojaee S. Managing Massive Hemoptysis. Chest. 2020;157(1):77-88. doi:10.1016/j.chest.2019.07.012. PMID: 31374211.' },
  { num: 7, text: 'Lewinsohn DM, Leonard MK, LoBue PA, et al. Official ATS/IDSA/CDC Clinical Practice Guidelines: Diagnosis of Tuberculosis in Adults and Children. Clin Infect Dis. 2017;64(2):e1-e33. doi:10.1093/cid/ciw694. PMID: 27932390. (Full-text version; the abbreviated print summary is PMID 28052967.)' },
  { num: 8, text: 'Tomaselli GF, Mahaffey KW, Cuker A, et al. 2020 ACC Expert Consensus Decision Pathway on Management of Bleeding in Patients on Oral Anticoagulants. J Am Coll Cardiol. 2020;76(5):594-622. doi:10.1016/j.jacc.2020.04.053. PMID: 32680646. (Predates the ANNEXA-I andexanet trial \u2014 see [15].)' },
  { num: 9, text: 'Wand O, Guber E, Guber A, et al. Inhaled Tranexamic Acid for Hemoptysis Treatment: A Randomized Controlled Trial. Chest. 2018;154(6):1379-1384. doi:10.1016/j.chest.2018.09.026. PMID: 30321510. (Non-massive hemoptysis only \u2014 massive hemoptysis was an exclusion criterion.)' },
  { num: 10, text: 'Singhal R, Basavaraj SB, Keshava SN, et al. Society of Chest Imaging and Interventions Consensus Guidelines for the Interventional Radiology Management of Hemoptysis. Indian J Radiol Imaging. 2023;33(3):361-372. doi:10.1055/s-0043-1764303. PMID: 37362365. (Most recent multidisciplinary consensus on hemoptysis definitions and bronchial artery embolization outcomes/complications.)' },
  { num: 11, text: 'Expert Panel on Thoracic Imaging; Olsen KM, Manouchehr-Pour S, Donnelly EF, et al. ACR Appropriateness Criteria\u00ae Hemoptysis. J Am Coll Radiol. 2020;17(5S):S148-S159. doi:10.1016/j.jacr.2020.01.043. PMID: 32370959. (Imaging triggers, normal-CXR malignancy yield, and 3-year follow-up recommendation for cryptogenic hemoptysis.)' },
  { num: 12, text: 'Mahalingam S, Rajendran G, Ramkumar A, et al. Effectiveness of Inhalational Tranexamic Acid in Patients with Nonmassive Hemoptysis \u2014 A Systematic Review and Meta-analysis. Lung. 2025;203(1):19. doi:10.1007/s00408-024-00774-3. PMID: 39751689. See also Ye M, Chen M, et al. Nebulized Tranexamic Acid in the Management of Hemoptysis: An Integrative Review. Lung. 2025;203(1):28. PMID: 39841268.' },
  { num: 13, text: 'Mudgal M, Balaji S, Gajendiran AP, et al. Connective Tissue Disorder-Induced Diffuse Alveolar Hemorrhage: A Comprehensive Review with an Emphasis on Airway and Respiratory Management. Life (Basel). 2025;15(5):793. doi:10.3390/life15050793. PMID: 40430219.' },
  { num: 14, text: 'Joshi KD, Singh A, Singh DK, et al. Tracheo-Innominate Artery Fistula: A Systematic Review of Diagnostic and Management Strategies. Otolaryngol Head Neck Surg. 2025;173(4):824-839. doi:10.1002/ohn.1333. PMID: 40504067. (148 pooled cases; sentinel bleed in 43.9%; median 79.5 days post-tracheostomy.)' },
  { num: 15, text: 'Connolly SJ, Sharma M, Cohen AT, et al. Andexanet for Factor Xa Inhibitor-Associated Acute Intracerebral Hemorrhage (ANNEXA-I). N Engl J Med. 2024;390(19):1745-1755. doi:10.1056/NEJMoa2313040. PMID: 38749032. (Better hemostasis but thrombotic events 10.3% vs 5.6% with usual care, p=0.048.)' },
  { num: 16, text: 'Carr W, Kurbatova E, Starks A, et al. Interim Guidance: 4-Month Rifapentine-Moxifloxacin Regimen for the Treatment of Drug-Susceptible Pulmonary Tuberculosis \u2014 United States, 2022. MMWR Morb Mortal Wkly Rep. 2022;71(8):285-289. doi:10.15585/mmwr.mm7108a1. PMID: 35202353.' },
  { num: 17, text: 'Shah M, Dansky Z, Nathavitharana R, et al. NTCA Guidelines for Respiratory Isolation and Restrictions to Reduce Transmission of Pulmonary Tuberculosis in Community Settings. Clin Infect Dis. 2024;ciae199. doi:10.1093/cid/ciae199. PMID: 38632829.' },
  { num: 18, text: 'Colice GL. Detecting lung cancer as a cause of hemoptysis in patients with a normal chest radiograph: bronchoscopy vs CT. Chest. 1997;111(4):877-884. doi:10.1378/chest.111.4.877. PMID: 9106564.' },
  { num: 19, text: 'Tsoumakidou M, Chrysofakis G, Tsiligianni I, et al. A prospective analysis of 184 hemoptysis cases: diagnostic impact of chest X-ray, computed tomography, bronchoscopy. Respiration. 2006;73(6):808-814. doi:10.1159/000091189. PMID: 16446530.' },
  { num: 20, text: 'Shovlin CL, Condliffe R, Donaldson JW, et al. British Thoracic Society Clinical Statement on Pulmonary Arteriovenous Malformations. Thorax. 2017;72(12):1154-1163. doi:10.1136/thoraxjnl-2017-210764. PMID: 29141890.' },
  { num: 21, text: 'Stein PD, Alavi A, Gottschalk A, et al. Usefulness of noninvasive diagnostic tools for diagnosis of acute pulmonary embolism in patients with a normal chest radiograph. Am J Cardiol. 1991;67(13):1117-1120. doi:10.1016/0002-9149(91)90875-l. PMID: 2024602.' },
  { num: 22, text: 'Evans ME, Twentyman E, Click ES, et al. Update: Interim Guidance for Health Care Professionals Evaluating and Caring for Patients with Suspected E-cigarette, or Vaping, Product Use-Associated Lung Injury. MMWR Morb Mortal Wkly Rep. 2020;68(5152):1189-1194. doi:10.15585/mmwr.mm685152e2. PMID: 31895915.' },
  { num: 23, text: 'Herth F, Ernst A, Becker HD. Long-term outcome and lung cancer incidence in patients with hemoptysis of unknown origin. Chest. 2001;120(5):1592-1594. PMID: 11713139.' },
  { num: 24, text: 'Raja AS, Greenberg JO, Qaseem A, et al. Evaluation of Patients With Suspected Acute Pulmonary Embolism: Best Practice Advice From the Clinical Guidelines Committee of the American College of Physicians. Ann Intern Med. 2015;163(9):701-711. PMID: 26414967.' },
  { num: 25, text: 'van der Pol LM, Tromeur C, Bistervels IM, et al. Pregnancy-Adapted YEARS Algorithm for Diagnosis of Suspected Pulmonary Embolism. N Engl J Med. 2019;380(12):1139-1149. PMID: 30893534.' },
  { num: 26, text: 'De Backer J, Haugaa KH, Hasselberg NE, et al. 2025 ESC Guidelines for the management of cardiovascular disease and pregnancy. Eur Heart J. 2025;46:4462-4568. doi:10.1093/eurheartj/ehaf193' },
  { num: 27, text: 'Ngan HYS, Seckl MJ, Berkowitz RS, et al. Diagnosis and management of gestational trophoblastic disease: 2021 update. Int J Gynaecol Obstet. 2021;155(Suppl 1):86-93. doi:10.1002/ijgo.13877. PMID: 34669197.' },
  { num: 28, text: 'May T, Goldstein DP, Berkowitz RS. Current chemotherapeutic management of patients with gestational trophoblastic neoplasia. Chemother Res Pract. 2011;2011:806256. doi:10.1155/2011/806256. PMID: 22312558.' },
];

export const HEMOPTYSIS_HUB_NODE_COUNT = HEMOPTYSIS_HUB_NODES.length;
export const HEMOPTYSIS_HUB_MODULE_LABELS = [
  'Sick Check',
  'Ask & Workup',
  'Urgent Causes',
  'Rescue & Reassess',
  'Imaging',
  'Disposition',
];
