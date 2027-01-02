// MedKitt - Methemoglobinemia
// Acquired methemoglobinemia: recognition, diagnosis, methylene blue treatment, G6PD considerations,
// alternative therapies, and special populations.
// 6 modules: Recognition -> Diagnosis -> Methylene Blue -> G6PD & Alternatives -> Special Populations -> Disposition
// 26 nodes total.

import type { DecisionNode } from '../../models/types.js';

interface Citation {
  num: number;
  text: string;
}

export const METHEMOGLOBINEMIA_NODES: DecisionNode[] = [
  // =====================================================================
  // MODULE 1: RECOGNITION
  // =====================================================================

  {
    id: 'methb-start',
    type: 'question',
    module: 1,
    title: 'Methemoglobinemia - Recognition',
    body: '**MetHb Overview**\n\nMethemoglobinemia occurs when hemoglobin iron is oxidized from ferrous (Fe2+) to ferric (Fe3+) state, rendering it **unable to bind oxygen**. Normal MetHb is <2%. [1][2]\n\n**Classic presentation:**\n- **Cyanosis unresponsive to supplemental oxygen** (pathognomonic)\n- SpO2 reads **82-86%** despite high FiO2 (pulse ox plateau)\n- **Chocolate brown blood** that does not turn red on exposure to air [1][3]\n- Symptoms: headache, fatigue, dyspnea, confusion, tachycardia\n\n**Severity by MetHb level:** [1][2]\n| Level | Presentation |\n|-------|-------------|\n| <3% | Normal |\n| 3-15% | Asymptomatic to mild cyanosis |\n| 15-30% | Fatigue, headache, dyspnea, tachycardia |\n| 30-50% | Confusion, syncope, chest pain, severe dyspnea |\n| 50-70% | Arrhythmias, seizures, coma |\n| >70% | Death |\n\nWhat is the clinical presentation?',
    images: [{ src: 'images/methemoglobinemia/chocolate-brown-blood.jpg', alt: 'Syringe containing chocolate-brown blood from a patient with methemoglobinemia — the blood remains dark brown rather than turning red when exposed to air', caption: 'Methemoglobinemia — chocolate-brown blood that does NOT turn red on air exposure. SpO₂ plateaus at 82-86% despite 100% O₂ (co-oximetry required for true MetHb%). Treat with methylene blue 1-2 mg/kg IV. (Nappe TM, Pacelli AM, Katz K, CC BY-SA 4.0, via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:ChocolateBrownBlood.jpg)' }],
    citation: [1, 2, 3],
    calculatorLinks: [
      { id: 'methb-level', label: 'MetHb Level Interpreter' },
    ],
    options: [
      { label: 'Mild symptoms', description: 'Cyanosis, headache, fatigue - alert and oriented', next: 'methb-mild' },
      { label: 'Moderate symptoms', description: 'Confusion, dyspnea, tachycardia, syncope', next: 'methb-moderate', urgency: 'urgent' },
      { label: 'Severe / Critical', description: 'Seizures, coma, arrhythmias, cardiovascular collapse', next: 'methb-severe', urgency: 'critical' },
      { label: 'Asymptomatic / Incidental', description: 'Elevated MetHb on labs, no symptoms', next: 'methb-asymptomatic' },
    ],
    summary: 'Cyanosis no O2 response + SpO2 82-86% — brown blood',
  },

  {
    id: 'methb-mild',
    type: 'info',
    module: 1,
    title: 'Mild Methemoglobinemia (MetHb 10-20%)',
    body: '**Typical symptoms:**\n- Cyanosis (may be subtle)\n- Headache\n- Fatigue, malaise\n- Mild dyspnea on exertion\n\n**Key finding:** Cyanosis that does NOT improve with supplemental O2. [1]\n\n**Pulse oximetry:** Reads falsely in the 80s because MetHb absorbs light at wavelengths similar to both oxy- and deoxyhemoglobin. SpO2 plateaus at ~82-86% regardless of true oxygenation. [1][3]\n\n**Brown blood test:** Place drop of blood on white gauze. Normal deoxygenated blood turns red when exposed to air. MetHb blood **stays chocolate brown**. [1][2]\n\n**Proceed to diagnosis and identify causative agent.**',
    citation: [1, 2, 3],
    next: 'methb-causes',
    summary: '10-20%: pulse ox falsely 82-86% regardless',
    skippable: true,
  },

  {
    id: 'methb-moderate',
    type: 'info',
    module: 1,
    title: 'Moderate Methemoglobinemia (MetHb 20-40%)',
    body: '**Symptoms:**\n- Altered mental status / confusion\n- Dyspnea at rest\n- Tachycardia\n- Syncope or presyncope\n- Chest pain\n- Dizziness, weakness\n\n**Physical exam:**\n- Central cyanosis (lips, mucous membranes)\n- Tachycardia\n- Tachypnea\n- May appear anxious or confused\n\n**Key principle:** MetHb level does not always correlate with symptoms. Patients with baseline anemia or cardiopulmonary disease tolerate MetHb poorly. Calculate **functional hemoglobin**: [3]\n\n**Functional Hb = Total Hb x (1 - MetHb%)**\n\nThis determines true oxygen-carrying capacity.',
    citation: [1, 3],
    calculatorLinks: [
      { id: 'methb-functional-hb', label: 'Functional Hb Calculator' },
    ],
    next: 'methb-causes',
    summary: '20-40%: confusion, dyspnea — functional Hb = capacity',
  },

  {
    id: 'methb-severe',
    type: 'info',
    module: 1,
    title: 'Severe Methemoglobinemia (MetHb >40%)',
    body: '**CRITICAL - Immediate intervention required**\n\n**Symptoms:**\n- Seizures\n- Coma\n- Cardiac arrhythmias\n- Myocardial ischemia\n- Cardiovascular collapse\n- Death (usually >70%)\n\n**Immediate actions:**\n1. **High-flow O2** via NRB - increases dissolved plasma O2\n2. **IV access** - prepare for methylene blue\n3. **Cardiac monitoring** - treat arrhythmias per ACLS\n4. **Draw co-oximetry STAT** (venous or arterial)\n5. **Give [Methylene Blue](#/drug/methylene-blue/methemoglobinemia)** empirically if high clinical suspicion\n\n**Do NOT wait for lab confirmation** if patient is critically ill. Methylene blue is both diagnostic and therapeutic. [1][2]',
    citation: [1, 2],
    next: 'methb-treatment-decision',
    summary: '>40%: seizures, coma — MB empirically, no wait',
    safetyLevel: 'critical',
  },

  {
    id: 'methb-asymptomatic',
    type: 'info',
    module: 1,
    title: 'Asymptomatic / Incidental Elevated MetHb',
    body: '**Incidental finding on co-oximetry:**\n\n**Normal MetHb levels:**\n- Non-smoker: <2%\n- Smoker: up to 3-4%\n\n**If MetHb elevated but patient is asymptomatic:**\n1. Confirm no subtle symptoms (formal neuro exam)\n2. Identify and remove causative agent\n3. High-flow O2 via NRB\n4. Serial MetHb levels q2-4h to confirm declining\n5. Monitor for symptom development\n\n**Treatment threshold:** [1][2]\n- **Symptomatic:** Treat regardless of level\n- **Asymptomatic but MetHb >30%:** Strongly consider treatment\n- **Asymptomatic MetHb 20-30%:** Consider treatment, especially with comorbidities\n\nMost mild cases resolve with removal of offending agent + supportive care.',
    citation: [1, 2],
    next: 'methb-causes',
    summary: 'Remove cause, O2, co-oximetry q2-4h until declining',
  },

  // =====================================================================
  // MODULE 2: ETIOLOGY & DIAGNOSIS
  // =====================================================================

  {
    id: 'methb-causes',
    type: 'info',
    module: 2,
    title: 'Common Causes of Acquired Methemoglobinemia',
    body: '**Causative Agents List**\n\n**Most common drug causes:** [1][2][4]\n\n**Local anesthetics:**\n- **Benzocaine** (most common cause - Hurricaine spray, Cetacaine)\n- Prilocaine (EMLA cream)\n- Lidocaine (less common but reported)\n- Articaine\n\n**Antimicrobials:**\n- **Dapsone** (most frequent overall in retrospective studies) [4]\n- Trimethoprim-sulfamethoxazole\n- Nitrofurantoin\n\n**Nitrates/Nitrites:**\n- Nitroglycerin, nitroprusside\n- Amyl nitrite (poppers)\n- Sodium nitrite (suicide attempts, meat preservatives)\n- Well water contamination (infants)\n- Inhaled nitric oxide\n\n**Others:**\n- Phenazopyridine (Pyridium/AZO)\n- Metoclopramide\n- Rasburicase\n- Aniline dyes\n- Naphthalene (mothballs)',
    citation: [1, 2, 4],
    next: 'methb-workup',
    summary: 'Benzocaine, dapsone, nitrates — identify and remove',
  },

  {
    id: 'methb-workup',
    type: 'info',
    module: 2,
    title: 'Diagnostic Workup',
    body: '**Essential testing:**\n\n**1. Co-oximetry (GOLD STANDARD):** [1][2]\n- Directly measures MetHb percentage\n- **Venous or arterial - both accurate**\n- Standard pulse ox and ABG O2 sat CANNOT detect MetHb\n\n**2. ABG/VBG:**\n- PaO2 is **NORMAL** (dissolved O2 unaffected)\n- Calculated O2 sat is **NORMAL** (falsely reassuring!)\n- Creates classic **"saturation gap"**: Normal PaO2 + low SpO2 = MetHb [1]\n\n**3. Additional labs:**\n- CBC (assess baseline Hb - functional Hb = total Hb x [1 - MetHb%])\n- BMP\n- Lactate (tissue hypoxia marker)\n- G6PD level (affects treatment choice - can send but do NOT delay treatment)\n- Reticulocyte count (hemolysis screen)\n\n**4. Bedside test:**\n- Place blood on white gauze - chocolate brown color that does NOT turn red = MetHb [1][2]\n\n**5. Detailed medication/exposure history**',
    citation: [1, 2],
    next: 'methb-treatment-decision',
    summary: 'Co-oximetry gold standard — pulse ox CANNOT detect',
    safetyLevel: 'warning',
  },

  // =====================================================================
  // MODULE 3: METHYLENE BLUE TREATMENT
  // =====================================================================

  {
    id: 'methb-treatment-decision',
    type: 'question',
    module: 3,
    title: 'Treatment Decision',
    body: '**Indications for Methylene Blue:** [1][2][5]\n\n**Definite indications:**\n- MetHb >30%\n- Symptomatic at any level (dyspnea, confusion, chest pain, syncope)\n- Signs of tissue hypoxia (elevated lactate, ischemia)\n\n**Consider treatment:**\n- MetHb 20-30% even if minimal symptoms\n- Lower thresholds in patients with:\n  - Anemia\n  - Cardiopulmonary disease\n  - Elderly\n\n**Important:** Check G6PD status before treatment if possible, but **do NOT delay treatment** in critically ill patients. Methylene blue is contraindicated in G6PD deficiency. [5][6]\n\nDoes the patient have known or suspected G6PD deficiency?',
    citation: [1, 2, 5, 6],
    options: [
      { label: 'No - G6PD normal or unknown', description: 'Proceed with methylene blue', next: 'methb-mb-protocol' },
      { label: 'Yes - Known G6PD deficiency', description: 'Methylene blue contraindicated - use alternatives', next: 'methb-g6pd', urgency: 'urgent' },
      { label: 'Uncertain - High-risk ethnicity', description: 'African, Mediterranean, Middle Eastern, Asian descent', next: 'methb-g6pd-uncertain' },
      { label: 'Not indicated - mild case', description: 'MetHb <20%, asymptomatic, stable', next: 'methb-supportive' },
    ],
    summary: 'Treat >30% or symptomatic — G6PD check but NO delay',
  },

  {
    id: 'methb-mb-protocol',
    type: 'info',
    module: 3,
    title: 'Methylene Blue Protocol',
    body: '**[Methylene Blue](#/drug/methylene-blue/methemoglobinemia) - First-line treatment** [1][2][5]\n\n**Dosing:**\n- **1 mg/kg IV** (FDA-labeled dose). Dose in mg, then check the vial: ProvayBlue is 0.5% (5 mg/mL), so 1 mg/kg = 0.2 mL/kg; a 1% (10 mg/mL) product = 0.1 mL/kg\n- Infuse over **5 minutes** (push too fast causes chest pain)\n- May repeat **1 mg/kg once, 1 hour after the first dose**, if MetHb is still above 30% or symptoms persist\n- If MetHb has not resolved after **2 doses** (1 mg/kg each, 1 hour apart), stop re-dosing and move to alternative therapy. Single doses ≥3 mg/kg cause hypotension and reduced oxygenation; cumulative ≥7 mg/kg is overdose range, not a target [7]\n\n**Mechanism:**\n- Acts as electron carrier in NADPH-dependent methemoglobin reductase pathway\n- Reduces ferric (Fe3+) back to ferrous (Fe2+)\n- Requires G6PD for NADPH production\n\n**Expected response:**\n- MetHb should decrease by 50% within 30-60 minutes [1]\n- Cyanosis improves, symptoms resolve\n- Repeat co-oximetry in 30-60 minutes\n\n**Side effects:**\n- Blue-green discoloration of urine and skin (expected)\n- Chest pain if infused too rapidly\n- Interferes with pulse oximetry (falsely low readings for hours)\n\n**BOXED WARNING - Serotonin syndrome (ProvayBlue label):**\n- Methylene blue can cause serious or fatal serotonin syndrome when combined with serotonergic drugs or opioids: SSRIs, SNRIs, MAOIs, opioids; also bupropion, buspirone, clomipramine, mirtazapine, linezolid, dextromethorphan\n- Check the medication list before dosing. Avoid the combination when possible. If methylene blue cannot be withheld, use the lowest possible dose and observe for CNS effects (agitation, clonus, hyperthermia) for up to 4 hours after the dose',
    citation: [1, 2, 5],
    calculatorLinks: [
      { id: 'methb-blue-dosing', label: 'MB Dosing Calculator' },
    ],
    treatment: {
      firstLine: {
        drug: 'Methylene Blue 1%',
        dose: '1-2 mg/kg',
        route: 'IV over 5 minutes',
        frequency: 'May repeat in 30-60 min if no response',
        duration: 'Until MetHb normalizes',
        notes: 'Max total dose 7 mg/kg. Higher doses can paradoxically cause MetHb. Blue urine is expected.',
      },
      monitoring: 'Co-oximetry at 30-60 min post-dose. Serial MetHb levels q2-4h. Monitor for hemolysis if G6PD status unknown.',
    },
    next: 'methb-mb-refractory',
    summary: 'MB 1-2mg/kg IV 5min — max 7mg/kg, more = worse',
    safetyLevel: 'critical',
  },

  {
    id: 'methb-mb-refractory',
    type: 'question',
    module: 3,
    title: 'Response to Methylene Blue',
    body: '**Assess response at 30-60 minutes:**\n\n**Good response:**\n- MetHb decreased by >50%\n- Symptoms improving\n- Cyanosis resolving\n\n**Poor response / Refractory:**\n- MetHb not improving or worsening\n- Consider:\n  1. **Unrecognized G6PD deficiency** (most common cause)\n  2. **Ongoing exposure** to causative agent (dapsone has long half-life)\n  3. **Inadequate dosing**\n  4. **Sulfhemoglobinemia** (mimics MetHb but does not respond to MB)\n  5. **NADPH reductase deficiency** (rare)\n\n**Rebound MetHb:** Common with dapsone and aniline dyes due to long half-lives and enterohepatic circulation. May need repeated dosing or activated charcoal. [4]\n\nWhat is the response?',
    citation: [1, 4, 5],
    options: [
      { label: 'Good response', description: 'MetHb decreasing, symptoms improving', next: 'methb-disposition' },
      { label: 'No response - suspect G6PD', description: 'MetHb unchanged or hemolysis developing', next: 'methb-g6pd', urgency: 'urgent' },
      { label: 'Rebound MetHb', description: 'Initial response but MetHb rising again', next: 'methb-rebound' },
      { label: 'Refractory severe case', description: 'Critical despite treatment', next: 'methb-rescue', urgency: 'critical' },
    ],
    summary: 'No response 30-60min: G6PD, exposure, sulfhemoglobin',
  },

  {
    id: 'methb-rebound',
    type: 'info',
    module: 3,
    title: 'Rebound Methemoglobinemia',
    body: '**Rebound occurs with agents that have prolonged half-lives:** [4]\n\n**High-risk agents:**\n- **Dapsone** (t1/2 ~24-30 hours, enterohepatic circulation)\n- **Aniline dyes**\n- **Phenazopyridine**\n\n**Management:**\n\n**1. Repeat methylene blue:**\n- Give additional 1 mg/kg doses as needed\n- Monitor q2-4h for rebound\n\n**2. Activated charcoal:**\n- Multiple-dose activated charcoal (MDAC) for dapsone\n- 25-50g q4-6h for 24-48 hours\n- Interrupts enterohepatic recirculation [4]\n\n**3. Cimetidine:**\n- 400 mg IV/PO q6h\n- Inhibits CYP450 metabolism of dapsone to hydroxylamine (more toxic metabolite) [4]\n- Alternative: ketoconazole\n\n**4. Prolonged monitoring:**\n- ICU admission for 24-48 hours\n- Serial MetHb levels q4-6h',
    citation: [4],
    treatment: {
      firstLine: {
        drug: 'Methylene Blue 1%',
        dose: '1 mg/kg',
        route: 'IV',
        frequency: 'Repeat PRN for rebound',
        duration: 'Until sustained MetHb <10%',
        notes: 'For rebound: consider MDAC + cimetidine for dapsone.',
      },
      alternative: {
        drug: 'Activated Charcoal (MDAC)',
        dose: '25-50g',
        route: 'PO/NG',
        frequency: 'Every 4-6 hours',
        duration: '24-48 hours',
        notes: 'For dapsone/aniline dyes. Interrupts enterohepatic circulation.',
      },
      monitoring: 'Serial MetHb q4-6h for minimum 24-48 hours. Watch for rebound.',
    },
    next: 'methb-disposition',
    summary: 'Dapsone rebound — MB repeat + charcoal + cimetidine',
  },

  // =====================================================================
  // MODULE 4: G6PD DEFICIENCY & ALTERNATIVE THERAPIES
  // =====================================================================

  {
    id: 'methb-g6pd',
    type: 'info',
    module: 4,
    title: 'G6PD Deficiency - Methylene Blue Contraindicated',
    body: '**Methylene blue is CONTRAINDICATED in G6PD deficiency** [5][6][7]\n\n**Why it fails:**\n- Methylene blue requires NADPH to work\n- G6PD is essential for NADPH production via hexose monophosphate shunt\n- In G6PD deficiency: insufficient NADPH, methylene blue cannot be reduced\n- **Worse:** Methylene blue becomes an oxidant and causes HEMOLYSIS [6]\n\n**FDA Warning (2024):** Treatment with methylene blue may result in severe hemolysis and severe anemia in G6PD-deficient patients. [7]\n\n**Clinical clues to G6PD deficiency:**\n- High-risk ethnicities: African, Mediterranean, Middle Eastern, Asian\n- History of hemolytic episodes with infections or drugs\n- Methylene blue given but MetHb worsening + new anemia\n\n**Alternative therapies for G6PD-deficient patients:**\n1. **Ascorbic Acid (Vitamin C)** IV\n2. Exchange transfusion\n3. Hyperbaric oxygen\n4. Riboflavin (experimental)',
    citation: [5, 6, 7],
    calculatorLinks: [
      { id: 'methb-g6pd-risk', label: 'G6PD Risk Assessment' },
    ],
    next: 'methb-alternatives',
    summary: 'MB CONTRAINDICATED G6PD — oxidant causing hemolysis',
    safetyLevel: 'critical',
  },

  {
    id: 'methb-g6pd-uncertain',
    type: 'question',
    module: 4,
    title: 'Unknown G6PD Status - Decision Point',
    body: '**G6PD status unknown in high-risk patient:**\n\n**Goldfrank\'s Toxicology recommendation:** [6]\n"Judicious use of methylene blue is recommended in most patients with G6PD deficiency and symptomatic methemoglobinemia."\n\n**Clinical decision factors:**\n\n**Favor trial of methylene blue:**\n- Severe/life-threatening MetHb (>50%, cardiovascular collapse)\n- African-American patient (type A G6PD - primarily older RBCs affected, may tolerate MB better)\n- Benefits clearly outweigh risks\n\n**Favor alternatives:**\n- Mediterranean/Asian patient (type B G6PD - all RBCs affected, higher hemolysis risk)\n- Moderate MetHb with stable vitals\n- Time to consider alternatives\n\n**Consult Poison Control: 1-800-222-1222** [6]\n\nWhat is the clinical situation?',
    citation: [6],
    options: [
      { label: 'Critical - trial methylene blue', description: 'Life-threatening, benefit outweighs risk', next: 'methb-mb-protocol', urgency: 'critical' },
      { label: 'Moderate - use alternatives', description: 'Stable enough to avoid MB risk', next: 'methb-alternatives', urgency: 'urgent' },
      { label: 'Mild - supportive care', description: 'Not yet meeting treatment threshold', next: 'methb-supportive' },
    ],
    summary: 'Unknown G6PD: MB if critical — African tolerate better',
  },

  {
    id: 'methb-alternatives',
    type: 'info',
    module: 4,
    title: 'Alternative Therapies (G6PD-Safe)',
    body: '**When methylene blue is contraindicated or fails:** [5][6][8]\n\n**1. Ascorbic Acid (Vitamin C) IV:** [5][6]\n- Dose: **1.5-3g IV q6h** (up to 10g/dose reported)\n- Mechanism: Direct non-enzymatic reduction of MetHb\n- Does NOT require NADPH or G6PD\n- **Slow onset** - takes hours to days for full effect\n- Safe in G6PD deficiency\n- Caution: High doses increase urinary oxalate (renal risk)\n\n**2. Exchange Transfusion:** [5][8]\n- Removes MetHb and replaces with normal RBCs\n- Definitive therapy for severe refractory cases\n- **Effective regardless of G6PD status**\n- Indicated: MetHb >70%, refractory to all medications, G6PD + severe MetHb\n\n**3. Hyperbaric Oxygen (HBO):** [9]\n- Increases dissolved plasma O2\n- Does not reduce MetHb directly - provides oxygenation while waiting for other therapies\n- Slow acting (hours)\n- Limited availability\n\n**4. Riboflavin:** [6]\n- Alternative electron carrier (bypasses NADPH pathway)\n- Limited evidence, experimental',
    citation: [5, 6, 8, 9],
    treatment: {
      firstLine: {
        drug: 'Ascorbic Acid (Vitamin C)',
        dose: '1.5-3g IV',
        route: 'IV',
        frequency: 'Every 6 hours',
        duration: 'Until MetHb normalizes',
        notes: 'Safe in G6PD deficiency. Slow onset - may take hours to days. Watch for hyperoxaluria in renal impairment.',
      },
      alternative: {
        drug: 'Exchange Transfusion',
        dose: '1-2 blood volume exchange',
        route: 'Apheresis or manual exchange',
        frequency: 'Single procedure',
        duration: 'Until MetHb <20%',
        notes: 'Definitive therapy. For refractory or G6PD + severe MetHb. Consult hematology.',
      },
      monitoring: 'Serial co-oximetry. H&H for hemolysis. Renal function if high-dose ascorbic acid.',
    },
    next: 'methb-rescue',
    summary: 'G6PD-safe: ascorbic acid IV or exchange transfusion',
  },

  {
    id: 'methb-rescue',
    type: 'info',
    module: 4,
    title: 'Rescue Therapies for Severe/Refractory Cases',
    body: '**Severe refractory methemoglobinemia:** [5][8]\n\n**Exchange transfusion is the definitive rescue therapy**\n\n**Indications:**\n- MetHb >70%\n- MetHb >50% with hemodynamic instability\n- Failure of methylene blue (confirmed or G6PD-related)\n- Combined MetHb + severe hemolysis\n\n**Exchange transfusion:**\n- Removes dysfunctional RBCs containing MetHb\n- Replaces with normal donor RBCs\n- Works regardless of G6PD status or enzyme deficiencies\n- May require exchange of 1-2 blood volumes\n- Consult hematology/blood bank urgently\n\n**Hyperbaric oxygen:** [9]\n- Bridges oxygenation while arranging definitive therapy\n- Does not directly reduce MetHb\n- Consider if HBO available locally\n\n**Supportive care:**\n- Maximize supplemental O2\n- Intubate if respiratory failure\n- Treat arrhythmias per ACLS\n- Vasopressors if hypotensive\n\n**Poison Control: 1-800-222-1222**',
    citation: [5, 8, 9],
    next: 'methb-disposition',
    summary: 'Exchange transfusion >70% or refractory — any G6PD',
  },

  // =====================================================================
  // MODULE 5: SPECIAL POPULATIONS
  // =====================================================================

  {
    id: 'methb-infant',
    type: 'info',
    module: 5,
    title: 'Infant Methemoglobinemia',
    body: '**Infants (<6 months) are HIGH RISK:** [10][11]\n\n**Why infants are vulnerable:**\n- Lower NADH-cytochrome b5 reductase activity (50% of adult)\n- Fetal hemoglobin (HbF) oxidizes more easily\n- Higher gastric pH allows nitrate-to-nitrite conversion by bacteria\n- Higher fluid intake relative to body weight\n\n**Common causes in infants:**\n- **Well water contaminated with nitrates** (>10 mg/L)\n- Formula prepared with high-nitrate water\n- Homemade vegetable purees (spinach, beets, carrots)\n- Diarrheal illness (enhances bacterial nitrate conversion)\n\n**"Blue baby syndrome":**\n- Cyanosis after feeding\n- Often associated with GI upset (diarrhea, vomiting)\n- Well water exposure in history\n\n**Treatment:**\n- Same methylene blue dosing: 1-2 mg/kg IV\n- If diarrhea/acidosis: aggressive hydration + acidosis correction may help\n- Remove nitrate source\n- Test well water',
    citation: [10, 11],
    next: 'methb-disposition',
    summary: '<6mo high risk — lower enzymes, well water nitrates',
    skippable: true,
  },

  {
    id: 'methb-pregnancy',
    type: 'info',
    module: 5,
    title: 'Methemoglobinemia in Pregnancy',
    body: '**Pregnancy considerations:** [2][5]\n\n**Fetal vulnerability:**\n- Fetal hemoglobin (HbF) is more susceptible to oxidation\n- Fetal MetHb levels may be higher than maternal\n- Fetal hypoxia risk even with mild maternal MetHb\n\n**Treatment:**\n\n**Methylene blue in pregnancy:**\n- Category X via intra-amniotic injection (teratogenic)\n- **IV administration:** Risk less defined, likely safer than intra-amniotic\n- **In life-threatening acquired MetHb: use methylene blue** [5]\n- Theoretical risks likely outweighed by maternal/fetal death from severe MetHb\n\n**Alternative approach:**\n- Calculate **functional hemoglobin** (Total Hb x [1 - MetHb%])\n- If functional Hb adequate: consider supportive care + ascorbic acid\n- Simple transfusion to increase functional Hb\n- Exchange transfusion if severe\n\n**IBCC recommendation:** "In life-threatening acquired methemoglobinemia, methylene blue should probably be used." [1]\n\n**OB consultation** for fetal monitoring.',
    citation: [2, 5],
    next: 'methb-disposition',
    summary: 'MB IV if life-threatening — fetal Hb more susceptible',
  },

  {
    id: 'methb-supportive',
    type: 'info',
    module: 5,
    title: 'Supportive Care (Mild Cases)',
    body: '**For mild methemoglobinemia not meeting treatment threshold:**\n\n**Supportive measures:**\n1. **Remove offending agent** - most important step\n2. **High-flow O2** via NRB (increases dissolved plasma O2)\n3. **IV fluids** as needed\n4. **Cardiac monitoring**\n\n**Natural resolution:**\n- Normal NADH-cytochrome b5 reductase reduces MetHb at ~15%/hour\n- Most mild cases resolve within 24-48 hours after removing cause\n\n**Monitoring:**\n- Serial co-oximetry q2-4h until declining\n- Watch for symptom development\n- If MetHb rises or symptoms develop: escalate to methylene blue\n\n**GI decontamination:**\n- Activated charcoal if recent ingestion (<1-2 hours)\n- Consider MDAC for dapsone, phenazopyridine, aniline dyes\n\n**Observation period:**\n- Minimum 4-6 hours for short-acting agents\n- 24-48 hours for dapsone or agents with rebound potential',
    citation: [1, 2],
    next: 'methb-disposition',
    summary: 'Remove agent + O2 — natural reduction ~15%/hr',
  },

  // =====================================================================
  // MODULE 6: DISPOSITION
  // =====================================================================

  {
    id: 'methb-disposition',
    type: 'question',
    module: 6,
    title: 'Disposition Decision',
    body: '**Assess for safe disposition:**\n\n**ICU admission criteria:**\n- MetHb >30% at presentation\n- Required methylene blue treatment\n- Severe symptoms (AMS, seizure, arrhythmia)\n- Ongoing rebound risk (dapsone)\n- G6PD deficiency with MetHb\n- Hemodynamic instability\n- Need for exchange transfusion\n\n**Observation criteria:**\n- Mild MetHb responding to supportive care\n- MetHb trending down on serial labs\n- No severe symptoms\n- Offending agent removed\n\n**Discharge criteria:**\n- Asymptomatic\n- MetHb <5% and stable\n- Offending agent identified and removed\n- No risk of rebound (short-acting agent)\n- Reliable follow-up\n\nWhat is the patient\'s status?',
    citation: [1, 2],
    options: [
      { label: 'ICU admission', description: 'Severe case, required MB, rebound risk, G6PD', next: 'methb-icu', urgency: 'critical' },
      { label: 'Observation', description: 'Mild-moderate, responding, needs monitoring', next: 'methb-observation' },
      { label: 'Discharge', description: 'Resolved, asymptomatic, no rebound risk', next: 'methb-discharge' },
    ],
    summary: 'ICU: >30%, MB, dapsone, G6PD, or unstable',
  },

  {
    id: 'methb-icu',
    type: 'result',
    module: 6,
    title: 'ICU Admission',
    body: '**ICU admission for:**\n- MetHb >30% at presentation\n- Required methylene blue treatment\n- Dapsone or other rebound-risk agents\n- G6PD deficiency\n- Hemodynamic instability\n- Exchange transfusion\n\n**ICU monitoring:**\n- Continuous cardiac monitoring\n- Serial co-oximetry q2-4h initially, then q4-6h\n- H&H for hemolysis (especially if G6PD or high-dose MB)\n- Reticulocyte count\n- LDH, bilirubin, haptoglobin (hemolysis markers)\n- Lactate (tissue hypoxia)\n\n**For dapsone:**\n- Minimum 24-48 hour observation\n- MDAC + cimetidine to prevent rebound\n- Serial MetHb even after normalization\n\n**Consults:**\n- Poison Control: 1-800-222-1222\n- Hematology if exchange transfusion needed\n- Toxicology',
    recommendation: 'ICU admission with continuous monitoring, serial co-oximetry, and observation for rebound or hemolysis.',
    confidence: 'definitive',
    citation: [1, 2, 4],
    summary: 'Co-ox q2-4h, hemolysis markers — 24-48h dapsone',
  },

  {
    id: 'methb-observation',
    type: 'result',
    module: 6,
    title: 'Observation Unit / Monitored Bed',
    body: '**Observation for mild-moderate cases:**\n\n**Criteria:**\n- Mild MetHb (10-20%) responding to supportive care\n- Minimal symptoms\n- MetHb trending down on serial labs\n- Low rebound risk agent\n\n**Monitoring:**\n- Serial co-oximetry q4h until <5%\n- Telemetry\n- Symptom checks\n\n**Escalate to ICU if:**\n- MetHb rises despite treatment\n- New symptoms develop\n- Hemolysis evident\n- Need for methylene blue or exchange\n\n**Duration:**\n- Short-acting agents (benzocaine, lidocaine): 4-6 hours after resolution\n- Longer-acting agents: 12-24 hours\n- Dapsone: requires ICU-level monitoring\n\n**Poison Control: 1-800-222-1222**',
    recommendation: 'Observation with serial co-oximetry until MetHb <5% and asymptomatic. Escalate if worsening.',
    confidence: 'recommended',
    citation: [1, 2],
    summary: 'Co-ox q4h until <5% — ICU if worsening',
  },

  {
    id: 'methb-discharge',
    type: 'result',
    module: 6,
    title: 'Discharge Criteria',
    body: '**Safe for discharge if ALL met:**\n\n- Asymptomatic\n- MetHb <5% on most recent lab\n- Trending down on serial measurements\n- Offending agent identified and removed\n- No rebound-risk agent (avoid discharge after dapsone)\n- Reliable follow-up available\n\n**Discharge instructions:**\n\n1. **Avoid offending agent** - provide list of cross-reactive drugs if applicable\n2. **Return precautions:**\n   - Shortness of breath\n   - Blue discoloration of skin/lips\n   - Confusion, dizziness, chest pain\n3. **Follow-up:** PCP within 3-5 days\n4. **If dapsone-related:** Consider longer observation, do not discharge same day\n\n**Document:**\n- Causative agent\n- Peak MetHb level\n- Treatment given\n- G6PD status (if tested)\n\n**Poison Control: 1-800-222-1222**',
    recommendation: 'Discharge with avoidance of offending agent and return precautions. Follow-up in 3-5 days.',
    confidence: 'recommended',
    citation: [1, 2],
    summary: 'Asymptomatic, <5%, cause removed, no rebound = safe',
  },

  {
    id: 'methb-summary',
    type: 'info',
    module: 6,
    title: 'Methemoglobinemia - Key Points',
    body: '**Critical takeaways:**\n\n**1. Recognition:**\n- Cyanosis unresponsive to O2 + SpO2 plateau at 82-86%\n- Chocolate brown blood that stays brown\n- PaO2-SpO2 "saturation gap"\n\n**2. Diagnosis:**\n- Co-oximetry (venous or arterial) - standard pulse ox CANNOT detect MetHb\n- Identify causative agent (benzocaine, dapsone, nitrates most common)\n\n**3. Treatment:**\n- **Methylene blue 1-2 mg/kg IV** over 5 min (first-line)\n- Response in 30-60 minutes\n- Contraindicated in G6PD deficiency\n\n**4. G6PD deficiency:**\n- Use ascorbic acid IV or exchange transfusion\n- Methylene blue causes hemolysis in G6PD patients\n\n**5. Rebound:**\n- Common with dapsone (long half-life, enterohepatic circulation)\n- MDAC + cimetidine to reduce rebound\n\n**6. Special populations:**\n- Infants: vulnerable due to immature enzyme systems\n- Pregnancy: use methylene blue for life-threatening MetHb\n\n**Poison Control: 1-800-222-1222**',
    citation: [1, 2, 5, 6],
    next: 'methb-start',
    summary: 'Co-ox Dx, MB first, no G6PD, dapsone rebounds',
    skippable: true,
  },
];

export const METHEMOGLOBINEMIA_NODE_COUNT = 23;

export const METHEMOGLOBINEMIA_MODULE_LABELS = [
  'Recognition',
  'Etiology & Diagnosis',
  'Methylene Blue Treatment',
  'G6PD & Alternatives',
  'Special Populations',
  'Disposition',
];

export const METHEMOGLOBINEMIA_CRITICAL_ACTIONS = [
  { text: 'Methylene blue 1-2 mg/kg IV (0.1-0.2 mL/kg of 1%) over 5 min if MetHb >20% or symptomatic', nodeId: 'methb-mb-protocol' },
  { text: 'Repeat methylene blue 1 mg/kg in 30-60 min if no response (max 7 mg/kg total)', nodeId: 'methb-mb-refractory' },
  { text: '100% O₂ via NRB (increases dissolved O₂ despite low pulse ox reading)', nodeId: 'methb-severe' },
  { text: 'Check co-oximetry (NOT pulse ox - falsely reads ~85% in methemoglobinemia)', nodeId: 'methb-workup' },
  { text: 'Avoid methylene blue if G6PD deficiency (causes hemolysis) - use exchange transfusion or hyperbaric O₂', nodeId: 'methb-g6pd' },
  { text: 'Treat underlying cause: stop benzocaine, dapsone, nitrites, local anesthetics', nodeId: 'methb-causes' },
  { text: 'Chocolate-brown blood on ABG is classic finding', nodeId: 'methb-workup' },
];

export const METHEMOGLOBINEMIA_CITATIONS: Citation[] = [
  { num: 1, text: 'Farkas J. Methemoglobinemia. Internet Book of Critical Care (IBCC). EMCrit. 2025.' },
  { num: 2, text: 'Cortazzo JA, Lichtman AD. Methemoglobinemia: a review and recommendations for management. J Cardiothorac Vasc Anesth. 2014;28(4):1043-1047. PMID 23953868' },
  { num: 3, text: 'Feiner JR, Bickler PE, Mannheimer PD. Accuracy of methemoglobin detection by pulse CO-oximetry during hypoxia. Anesth Analg. 2010;111(1):143-148. PMID 20442260' },
  { num: 4, text: 'Toker I, Yesilaras M, Tur FC, Toktas R. Methemoglobinemia caused by dapsone overdose: Which treatment is best? Turk J Emerg Med. 2016;15(4):182-184. PMID 27239626' },
  { num: 5, text: 'Skold A, Cosco DL, Klein R. Methemoglobinemia: pathogenesis, diagnosis, and management. South Med J. 2011;104(11):757-761. PMID 22024786' },
  { num: 6, text: 'Hoffman RS, Howland MA, Lewin NA, et al. Goldfrank\'s Toxicologic Emergencies. 11th ed. McGraw-Hill; 2019. Chapter: Methemoglobin Inducers.' },
  { num: 7, text: 'FDA. PROVAYBLUE (methylene blue) prescribing information. 2024. Contraindication: G6PD deficiency.' },
  { num: 8, text: 'do Nascimento TS, Pereira RO, de Mello HL, Costa J. Methemoglobinemia: from diagnosis to treatment. Rev Bras Anestesiol. 2008;58(6):651-664. PMID 19378589' },
  { num: 9, text: 'Cho Y, Park SW, Han SK, et al. A case of methemoglobinemia successfully treated with hyperbaric oxygen therapy. J Korean Med Sci. 2018;33(48):e308. PMID 30473648' },
  { num: 10, text: 'Avery AA. Infantile methemoglobinemia: reexamining the role of drinking water nitrates. Environ Health Perspect. 1999;107(7):583-586. PMID 10379005' },
  { num: 11, text: 'Greer FR, Shannon M; American Academy of Pediatrics Committee on Nutrition. Infant methemoglobinemia: the role of dietary nitrate in food and water. Pediatrics. 2005;116(3):784-786. PMID 16140723' },
  { num: 12, text: 'Wright RO, Lewander WJ, Woolf AD. Methemoglobinemia: etiology, pharmacology, and clinical management. Ann Emerg Med. 1999;34(5):646-656. PMID 10533013' },
];
