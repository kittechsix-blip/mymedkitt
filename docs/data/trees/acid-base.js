// MedKitt — Acid-Base Disorders (Traditional & Stewart Approaches)
// Initial Assessment → Primary Disorder → Metabolic Acidosis Workup → Met Alkalosis & Mixed → Stewart Approach → Treatment & Disposition
// 6 modules: Initial Assessment → Primary Disorder Identification → Metabolic Acidosis Workup → Metabolic Alkalosis & Mixed → Stewart Approach → Treatment & Disposition
// Includes cause-finding branches and linked treatment pathways.
export const ACID_BASE_NODES = [
    // =====================================================================
    // MODULE 1: INITIAL ASSESSMENT
    // =====================================================================
    {
        id: 'ab-start',
        type: 'question',
        module: 1,
        title: 'Acid-Base Assessment',
        body: '[Acid-Base Steps Summary](#/info/ab-summary) — stepwise approach to both Traditional and Stewart methods.\n\n**Order labs:** ABG or VBG, BMP (Na, Cl, HCO3, BUN, Cr, Glucose), lactate, albumin, beta-hydroxybutyrate, serum osmolality.\n\n[ABG vs VBG Evidence](#/info/ab-abg-vbg) — VBG is sufficient for most ED acid-base assessments.\n\nChoose your diagnostic approach:',
        images: [{ src: 'images/acid-base/davenport-diagram.jpg', alt: 'Davenport diagram plotting pH vs bicarbonate showing zones for metabolic acidosis, metabolic alkalosis, respiratory acidosis, and respiratory alkalosis', caption: 'Davenport diagram — pH vs HCO₃⁻ framework for ABG interpretation, compensation limits, and identifying mixed disorders. (Public domain)' }],
        citation: [4, 9, 11],
        calculatorLinks: [
            { id: 'anion-gap', label: 'Anion Gap' },
            { id: 'delta-gap', label: 'Delta Gap' },
            { id: 'winters-formula', label: "Winter's Formula" },
            { id: 'osmolar-gap', label: 'Osmolar Gap' },
            { id: 'stewart-sig', label: 'Stewart SID/SIG' },
        ],
        options: [
            {
                label: 'Traditional Approach (Boston / AG / Delta Gap)',
                description: 'Stepwise: pH → pCO2 → AG → Delta Gap → Winter\'s Formula',
                next: 'ab-trad-ph',
            },
            {
                label: 'Stewart Approach (SID / SIG)',
                description: 'Quantitative: pH → CO2 → SID → Lactate → SIG → Osmolar Gap',
                next: 'ab-stew-assess',
            },
        ],
        summary: 'Order ABG/VBG + BMP + lactate + albumin, then choose Traditional or Stewart diagnostic pathway',
    },
    {
        id: 'ab-trad-ph',
        type: 'question',
        module: 1,
        title: 'pH Assessment',
        body: 'What is the measured pH?\n\n[6 Rules for Expected Compensation](#/info/ab-compensation) — predict expected responses to primary disturbances.',
        citation: [4],
        options: [
            {
                label: 'pH < 7.35 (Acidemia)',
                next: 'ab-acid-co2',
            },
            {
                label: 'pH > 7.45 (Alkalemia)',
                next: 'ab-alk-co2',
            },
            {
                label: 'pH 7.35-7.45 (Normal)',
                description: 'Possible compensated or mixed disorder',
                next: 'ab-normal-ph',
            },
        ],
        summary: 'Classify pH as acidemia, alkalemia, or normal — normal pH does not exclude mixed disorders',
    },
    // =====================================================================
    // MODULE 2: PRIMARY DISORDER IDENTIFICATION
    // =====================================================================
    {
        id: 'ab-acid-co2',
        type: 'question',
        module: 2,
        title: 'Acidemia — pCO2 Assessment',
        body: 'Acidemia confirmed. Evaluate the pCO2 to determine the primary disturbance.\n\n**Primary respiratory acidosis:** pCO2 is elevated (the lungs are the problem).\n**Primary metabolic acidosis:** pCO2 is low or normal (kidneys/buffers are the problem, lungs are compensating).',
        citation: [6],
        options: [
            {
                label: 'pCO2 > 45 mmHg (Respiratory Acidosis)',
                next: 'ab-resp-acid',
                urgency: 'urgent',
            },
            {
                label: 'pCO2 < 35 mmHg (Metabolic Acidosis with compensation)',
                next: 'ab-met-acid',
            },
            {
                label: 'pCO2 35-45 mmHg (Metabolic Acidosis, minimal compensation)',
                description: 'Early or mixed — proceed to metabolic workup',
                next: 'ab-met-acid',
            },
        ],
        summary: 'Determine if acidemia is respiratory (high pCO2) or metabolic (low/normal pCO2) in origin',
    },
    {
        id: 'ab-resp-acid',
        type: 'question',
        module: 2,
        title: 'Respiratory Acidosis — Acute vs Chronic',
        body: 'pCO2 is elevated. The lungs are not adequately eliminating CO2.\n\n**Acute vs Chronic:** Renal compensation begins in hours but takes 3-5 days for full effect. Use the compensation rules to determine if HCO3 response is appropriate.\n\n[6 Rules for Expected Compensation](#/info/ab-compensation)',
        citation: [4, 6, 9],
        options: [
            {
                label: 'Acute (< 48 hours)',
                next: 'ab-resp-acid-acute',
            },
            {
                label: 'Chronic (> 48 hours)',
                next: 'ab-resp-acid-chronic',
            },
        ],
        summary: 'Distinguish acute vs chronic respiratory acidosis using renal compensation rules (3-5 days for full effect)',
    },
    {
        id: 'ab-resp-acid-acute',
        type: 'result',
        module: 2,
        title: 'Acute Respiratory Acidosis',
        body: 'Use [Rule 1](#/info/ab-compensation) to calculate expected HCO3.\n\nIf HCO3 is higher than expected → concurrent metabolic alkalosis.\nIf HCO3 is lower than expected → concurrent metabolic acidosis.\n\nSee [Differential Diagnosis](#/info/ab-differential) for common causes.\n\n**Risk Pitfall:** Intubating a patient with compensatory hyperventilation for metabolic acidosis (e.g., DKA) can cause precipitous pH drop if minute ventilation is not matched post-intubation. [5]',
        recommendation: 'Treat the underlying cause. Support ventilation. If intubation required, match the patient\'s pre-intubation minute ventilation. Avoid O2 > 92% in COPD (oxygen-induced hypercapnia).',
        confidence: 'recommended',
        citation: [5, 18],
    },
    {
        id: 'ab-resp-acid-chronic',
        type: 'result',
        module: 2,
        title: 'Chronic Respiratory Acidosis',
        body: 'Use [Rule 2](#/info/ab-compensation) to calculate expected HCO3. Full renal compensation may return pH near-normal despite significantly elevated pCO2.\n\nSee [Differential Diagnosis](#/info/ab-differential) for common causes.\n\n**Risk Pitfall:** A pCO2 of 70 with appropriate renal compensation (HCO3 ~35, pH ~7.32) is NOT an intubation indication. Base decision on mental status, work of breathing, and clinical trajectory. pH ≤ 7.25 in COPD exacerbation → consider ICU. In-hospital mortality for these patients may reach 25%. [18]',
        recommendation: 'Optimize bronchodilators and treat the acute exacerbation trigger. Consider NIV (BiPAP) before intubation. GOLD guidelines: admit for acute respiratory failure, severe symptoms, mental status changes, or failure of initial ED management.',
        confidence: 'recommended',
        citation: [5, 18],
    },
    {
        id: 'ab-alk-co2',
        type: 'question',
        module: 2,
        title: 'Alkalemia — pCO2 Assessment',
        body: 'Alkalemia confirmed (pH > 7.45). Evaluate pCO2.\n\n**Primary respiratory alkalosis:** pCO2 decreased (hyperventilation).\n**Primary metabolic alkalosis:** pCO2 normal or elevated (ventilatory compensation is limited).',
        citation: [6],
        options: [
            {
                label: 'pCO2 < 35 mmHg (Respiratory Alkalosis)',
                next: 'ab-resp-alk',
            },
            {
                label: 'pCO2 > 45 mmHg (Metabolic Alkalosis with compensation)',
                next: 'ab-met-alk',
            },
            {
                label: 'pCO2 35-45 mmHg (Metabolic Alkalosis)',
                next: 'ab-met-alk',
            },
        ],
        summary: 'Determine if alkalemia is respiratory (low pCO2) or metabolic (normal/high pCO2) in origin',
    },
    {
        id: 'ab-resp-alk',
        type: 'result',
        module: 2,
        title: 'Respiratory Alkalosis',
        body: 'Use [Rules 3 & 4](#/info/ab-compensation) to assess acute vs chronic compensation. See [Differential Diagnosis](#/info/ab-differential) for common causes.\n\n**Risk Pitfall:** Do NOT dismiss hyperventilation as a "panic attack" without ruling out PE, sepsis, and salicylate toxicity. Alkalemia may cause decreased coronary and cerebral perfusion via vasoconstriction, potentially causing ischemia and seizure. [4]',
        recommendation: 'Treat the underlying cause. Consider PE workup (D-dimer, CTPA). Check salicylate level if unexplained. In severe alkalemia: avoid aggressive correction — rebound acidosis is dangerous.',
        confidence: 'recommended',
        citation: [4, 6],
    },
    // =====================================================================
    // MODULE 3: METABOLIC ACIDOSIS WORKUP
    // =====================================================================
    {
        id: 'ab-met-acid',
        type: 'info',
        module: 3,
        title: 'Calculate Anion Gap',
        body: '**Anion Gap = Na - (Cl + HCO3)**\n\nNormal AG: 8-12 mEq/L. Values as low as 6 ± 3 may be seen with modern analyzers. [7]\n\n**Albumin-corrected AG** (Figge correction for hypoalbuminemia): [8]\nCorrected AG = AG + 2.5 × (4.2 - measured albumin in g/dL)\n\nCritically ill, malnourished, and perioperative patients often have low albumin, which falsely narrows the AG and can mask an anion gap acidosis.\n\n[Differential Diagnosis](#/info/ab-differential)',
        calculatorLinks: [{ id: 'anion-gap', label: 'Anion Gap Calculator' }],
        citation: [7, 8],
        next: 'ab-ag-result',
        summary: 'Calculate AG (Na-Cl-HCO3), correct for albumin — low albumin falsely narrows AG and masks HAGMA',
        skippable: true,
    },
    {
        id: 'ab-ag-result',
        type: 'question',
        module: 3,
        title: 'Anion Gap Result',
        body: 'Interpret the anion gap (use albumin-corrected AG if albumin is low).',
        options: [
            {
                label: 'AG > 12 (Elevated — Anion Gap Acidosis)',
                next: 'ab-hagma',
                urgency: 'urgent',
            },
            {
                label: 'AG 8-12 (Normal — Non-AG Acidosis)',
                next: 'ab-nagma',
            },
        ],
        summary: 'Classify metabolic acidosis as anion gap (>12) or non-anion gap (8-12) to guide differential',
    },
    {
        id: 'ab-hagma',
        type: 'info',
        module: 3,
        title: 'High Anion Gap Metabolic Acidosis',
        body: "**An elevated anion gap identifies unmeasured anions, not their cause.** Check the laboratory reference range and albumin correction.\n\n**Initial tests:** quantitative blood beta-hydroxybutyrate, glucose, lactate, electrolytes/bicarbonate, creatinine/BUN and a blood gas. Review perfusion, oxygenation, medications, diabetes, alcohol use, nutrition and exposures.\n\n**If poisoning is plausible or the gap is unexplained:** measured serum osmolality with a simultaneous ethanol level, salicylate level, and specific toxic-alcohol levels when available. A routine urine drug screen does not exclude these poisonings.\n\nNext: identify the likely acid source. More than one cause may coexist. [20][21]\n\n[Compare causes](#/info/ab-differential) • [Interpret ketones](#/info/ab-lactate-ketones)",
        calculatorLinks: [{ id: 'osmolar-gap', label: 'Osmolar Gap Calculator' }],
        citation: [20, 21],
        next: "ab-etiology",
        summary: "Identify the source: lactate, ketones, renal acids, toxins, or a combination",
        skippable: true,
    },
    {
        id: "ab-etiology",
        type: "question",
        module: 3,
        title: "High Anion Gap: Find the Cause",
        body: "**Which findings may explain the gap?** These are working hypotheses, not mutually exclusive diagnoses. Treat instability while investigating.\n\n[Compare causes and tests](#/info/ab-differential) • [Blood versus urine ketones](#/info/ab-lactate-ketones)\n\nIf lactate or ketones do not explain the clinical severity, investigate a second process. [20][21]",
        citation: [
            20,
            21
        ],
        options: [
            {
                label: "Elevated ketones or diabetes / alcohol / fasting history",
                next: "ab-cause-ketones"
            },
            {
                label: "Elevated lactate or impaired perfusion",
                next: "ab-cause-lactate"
            },
            {
                label: "Kidney dysfunction or reduced urine output",
                next: "ab-cause-renal"
            },
            {
                label: "Possible medication or toxin exposure",
                next: "ab-cause-toxins"
            },
            {
                label: "Mixed findings or cause still unclear",
                next: "ab-cause-unexplained"
            },
            {
                label: "Cause established: assess mixed disorders",
                next: "ab-delta"
            }
        ]
    },
    {
        id: "ab-cause-ketones",
        type: "info",
        module: 3,
        title: "Ketones: DKA, Alcoholic or Starvation Ketoacidosis",
        body: "**Check quantitative blood beta-hydroxybutyrate, glucose and acid-base status together.** An elevated ketone result alone does not establish DKA.\n\n**Adult DKA requires all three:**\n• Glucose ≥200 mg/dL **or known diabetes**, regardless of current glucose.\n• Beta-hydroxybutyrate ≥3.0 mmol/L (or urine ketones ≥2+ if blood testing is unavailable).\n• Venous pH <7.3 and/or bicarbonate <18 mmol/L. [20]\n\n**Euglycemic DKA:** near-normal glucose does not exclude DKA, especially with SGLT2 inhibitors, insulin use, reduced intake or pregnancy. Vomiting can mask acidemia with a concurrent alkalosis.\n\n**Alcoholic ketoacidosis:** heavy alcohol use followed by vomiting and poor intake; glucose often low/normal but may be elevated. Ethanol may already be undetectable. Diabetes and alcoholic ketoacidosis can coexist.\n\n**Starvation:** prolonged reduced carbohydrate intake; often less severe, but pregnancy or acute illness can cause severe ketoacidosis. Do not label severe unexplained acidosis as fasting alone. [20][22]\n\n**Management differs:** [DKA treatment](#/tree/dka) uses insulin, fluids and electrolyte management. If potassium is ≤3.5 mmol/L, HOLD insulin, replace potassium first and start insulin only once it is above 3.5 mmol/L. Uncomplicated AKA generally needs carbohydrate, thiamine and volume/electrolyte replacement, not routine insulin. [20][22]\n\n[Ketone testing and AKA treatment details](#/info/ab-lactate-ketones)\n\n[Assess another cause](#/node/ab-etiology) • [Compare causes](#/info/ab-differential)\n\nContinue to assess mixed metabolic disorders.",
        citation: [
            20,
            22
        ],
        next: "ab-delta"
    },
    {
        id: "ab-cause-lactate",
        type: "info",
        module: 3,
        title: "Elevated Lactate: Find the Driver",
        body: "**First assess perfusion and oxygen delivery:** blood pressure, mental status, capillary refill, urine output, oxygenation and the examination. Lactate is not specific for sepsis.\n\n• Suspected infection: [Sepsis](#/tree/sepsis).\n• Pump failure: [Cardiogenic shock](#/tree/cardiogenic-shock).\n• Pain out of proportion or ischemic concern: [Mesenteric ischemia](#/tree/mesenteric-ischemia). A normal lactate does not exclude early disease.\n\n**If perfusion appears adequate:** review recent seizures, strenuous muscle activity, beta-agonists/epinephrine, metformin with kidney dysfunction, liver disease and thiamine deficiency. Persistent unexplained elevation warrants reassessment, not attribution to a benign drug effect by default.\n\nRepeat lactate after treatment and reassess the patient. Elevated lactate can coexist with DKA, AKA or renal failure; also check blood ketones when indicated. A small lactate elevation should not end the evaluation of marked gap acidosis. [21][24]\n\n[Lactate differential and targeted workup](#/info/ab-lactic-differential)\n\n[Assess another cause](#/node/ab-etiology) • [Compare causes](#/info/ab-differential)\n\nContinue to assess mixed metabolic disorders.",
        citation: [
            21,
            24
        ],
        next: "ab-delta"
    },
    {
        id: "ab-cause-renal",
        type: "info",
        module: 3,
        title: "Kidney Dysfunction: Cause, Consequence or Both?",
        body: "Compare creatinine with baseline and trend urine output. Assess volume status, nephrotoxic medications, urinalysis and possible obstruction. Kidney dysfunction can both retain acids and amplify ketoacidosis, lactic acidosis or medication toxicity.\n\n**Do not attribute an acute large gap to a mildly elevated creatinine alone.** Check lactate and beta-hydroxybutyrate and review exposures. Early renal dysfunction may cause normal-gap acidosis; advanced failure may produce a high gap. [4][21]\n\n**Urgent nephrology assessment:** severe/refractory acidemia, dangerous [hyperkalemia](#/tree/potassium), pulmonary edema or uremic complications. Dialysis decisions depend on the clinical syndrome, not one creatinine cutoff.\n\n[Bicarbonate indications and limits](#/node/ab-treatment)\n\n[Assess another cause](#/node/ab-etiology) • [Compare causes](#/info/ab-differential)\n\nContinue to assess mixed metabolic disorders.",
        citation: [
            4,
            21
        ],
        next: "ab-delta"
    },
    {
        id: "ab-cause-toxins",
        type: "info",
        module: 3,
        title: "Possible Poisoning: Order Specific Tests",
        body: "**Salicylates:** tachypnea, tinnitus, nausea, fever or altered mental status; respiratory alkalosis plus gap acidosis is a clue. Order a salicylate concentration and serial levels when suspicion persists. A near-normal pH may conceal a dangerous mixed disorder. [Salicylate pathway](#/tree/salicylate). [2]\n\n**Methanol / ethylene glycol:** exposure history, visual symptoms, kidney injury or unexplained severe gap acidosis. Obtain measured osmolality, ethanol and specific levels if available; call toxicology/Poison Control early. [Toxic alcohol pathway](#/tree/toxic-alcohols).\n\n**Neither a normal osmolal gap nor a normal anion gap excludes toxic alcohol poisoning.** The osmolal gap may fall as parent alcohol is metabolized and the anion gap rises. An elevated osmolal gap is not specific. Do not delay indicated antidote or specialist-directed dialysis for a send-out level. [21][25]\n\n**Isopropanol** typically causes ketosis without gap acidosis; acidosis should prompt assessment for shock or another cause. Review other drugs such as metformin, salicylates and prolonged acetaminophen exposure in a malnourished patient. Routine urine toxicology screening is insufficient.\n\n[Assess another cause](#/node/ab-etiology) • [Compare causes](#/info/ab-differential)\n\nContinue to assess mixed metabolic disorders.",
        citation: [
            2,
            21,
            25
        ],
        next: "ab-delta"
    },
    {
        id: "ab-cause-unexplained",
        type: "info",
        module: 3,
        title: "Mixed or Unexplained Gap: Recheck the Assumptions",
        body: "**Reassess in parallel:** perfusion/oxygenation, blood lactate, quantitative beta-hydroxybutyrate, kidney function, glucose and targeted toxin levels. Confirm the sample and compare trends; use the local anion-gap reference range and account for albumin.\n\n**Common overlaps:** infection triggering DKA; alcohol-associated illness with lactic acidosis; vomiting causing alkalosis despite ketoacidosis; renal injury reducing acid or drug clearance. A normal pH does not exclude a serious mixed disorder.\n\n**If still unexplained:** consider D-lactate with short bowel and episodic neurologic symptoms (standard lactate measures L-lactate), pyroglutamic/5-oxoproline acidosis with relevant acetaminophen exposure and malnutrition, or occult poisoning. Discuss specialized testing with toxicology/nephrology. [21]\n\nContinue serial clinical/laboratory assessment. Escalate for instability, worsening acidemia or uncertainty requiring monitored treatment.\n\n[Assess another cause](#/node/ab-etiology) • [Compare causes](#/info/ab-differential)\n\nContinue to assess mixed metabolic disorders.",
        citation: [
            20,
            21
        ],
        next: "ab-delta"
    },
    {
        id: 'ab-delta',
        type: 'question',
        module: 3,
        title: 'Delta Gap (Delta-Delta Ratio)',
        body: '**Delta Ratio = ΔAG / ΔHCO3 = (AG - 12) / (24 - HCO3)**\n\nIn a pure anion gap acidosis, every unmeasured anion that widens the gap should proportionally consume one bicarbonate. If this ratio is not 1:1, a second metabolic process is occurring.',
        calculatorLinks: [{ id: 'delta-gap', label: 'Delta Gap Calculator' }],
        citation: [7],
        options: [
            {
                label: 'Delta < 1 (Concurrent non-AG acidosis)',
                description: 'Bicarbonate fell MORE than the AG rose',
                next: 'ab-delta-low',
            },
            {
                label: 'Delta 1-2 (Pure AG acidosis)',
                description: 'AG rise proportional to HCO3 drop',
                next: 'ab-winters',
            },
            {
                label: 'Delta > 2 (Concurrent metabolic alkalosis)',
                description: 'AG rose MORE than HCO3 fell',
                next: 'ab-delta-high',
            },
        ],
        summary: 'Delta ratio (ΔAG/ΔHCO3) detects hidden second metabolic process — <1 concurrent NAGMA, >2 concurrent alkalosis',
    },
    {
        id: 'ab-delta-low',
        type: 'result',
        module: 3,
        title: 'Mixed: AG + Non-AG Acidosis',
        body: 'Delta ratio < 1 (or < 0.4 for significant hyperchloremic component).\n\nBicarbonate has fallen MORE than the anion gap has risen, indicating a concurrent non-anion gap (hyperchloremic) acidosis alongside the AG acidosis.\n\n**Common scenarios:**\n• DKA with saline resuscitation (iatrogenic hyperchloremia)\n• Uremia + diarrhea\n• Renal tubular acidosis + lactic acidosis\n\n**Evaluate:** Urine anion gap (UNa + UK - UCl). Negative = GI loss (appropriate renal response). Positive = renal tubular acidosis.',
        recommendation: 'Treat each process. Consider balanced crystalloids (LR, PlasmaLyte) instead of NS for further resuscitation to avoid worsening hyperchloremia.',
        confidence: 'recommended',
        citation: [7, 13],
    },
    {
        id: 'ab-delta-high',
        type: 'result',
        module: 3,
        title: 'Mixed: AG Acidosis + Metabolic Alkalosis',
        body: 'Delta ratio > 2.\n\nThe anion gap has risen MORE than bicarbonate has fallen, suggesting a baseline elevated HCO3 (metabolic alkalosis) that is partially offsetting the acidosis.\n\n**Common scenarios:**\n• DKA + vomiting (metabolic alkalosis from HCl loss)\n• Sepsis + NG suction\n• Lactic acidosis + diuretic use\n• Any AG acidosis in a patient with chronic respiratory acidosis (elevated baseline HCO3 from renal compensation)',
        recommendation: 'Identify and treat both processes. The metabolic alkalosis may mask the severity of the underlying AG acidosis.',
        confidence: 'recommended',
        citation: [7],
    },
    {
        id: 'ab-winters',
        type: 'info',
        module: 3,
        title: 'Winter\'s Formula — Respiratory Compensation',
        body: 'Apply [Winter\'s Formula (Rule 5)](#/info/ab-compensation) to calculate the expected pCO2.\n\nCompare the patient\'s measured pCO2 to this expected range to detect concurrent respiratory disturbances.',
        calculatorLinks: [{ id: 'winters-formula', label: 'Winter\'s Formula Calculator' }],
        citation: [6],
        next: 'ab-winters-result',
        summary: 'Apply Winter\'s Formula to predict expected pCO2 — detects concurrent respiratory disturbances',
        skippable: true,
    },
    {
        id: 'ab-winters-result',
        type: 'question',
        module: 3,
        title: 'Compensation Assessment',
        body: 'Compare the patient\'s actual pCO2 to the Winter\'s formula predicted range.',
        options: [
            {
                label: 'Actual pCO2 within expected range (Appropriately compensated)',
                description: 'Pure metabolic acidosis with adequate respiratory compensation',
                next: 'ab-treatment',
            },
            {
                label: 'Actual pCO2 HIGHER than expected (Concurrent respiratory acidosis)',
                description: 'The patient is not hyperventilating enough — or has a second respiratory problem',
                next: 'ab-mixed-result',
                urgency: 'urgent',
            },
            {
                label: 'Actual pCO2 LOWER than expected (Concurrent respiratory alkalosis)',
                description: 'The patient is hyperventilating more than expected',
                next: 'ab-mixed-resp-alk',
            },
        ],
        summary: 'Compare actual pCO2 to Winter\'s prediction — higher means concurrent respiratory acidosis, lower means respiratory alkalosis',
    },
    {
        id: 'ab-mixed-result',
        type: 'result',
        module: 3,
        title: 'Mixed: Metabolic + Respiratory Acidosis',
        body: 'The measured pCO2 exceeds the predicted range from Winter\'s formula.\n\n**Both metabolic AND respiratory processes are contributing to acidemia.** This is a particularly dangerous combination — the pH drops further than either process alone would cause.\n\n**Common scenarios:**\n• COPD exacerbation + sepsis\n• Sedation/opioid use + DKA\n• Neuromuscular disease + renal failure\n• Post-arrest (metabolic acidosis + hypoventilation)',
        recommendation: 'Address both processes urgently. Maximize ventilatory support. Treat the metabolic cause. Consider sodium bicarbonate if pH ≤ 7.20 with AKI (BICAR-ICU criteria).',
        confidence: 'recommended',
        citation: [4, 12, 17],
    },
    {
        id: 'ab-nagma',
        type: 'result',
        module: 3,
        title: 'Non-Anion Gap (Hyperchloremic) Acidosis',
        body: "**Confirm normal albumin-corrected gap using the local reference range.** Review recent saline, diarrhea/GI losses, kidney dysfunction and medications before ordering urine tests. [21][23]\n\n• [Diarrhea](#/tree/diarrhea) or GI drainage: bicarbonate loss.\n• Recent chloride-rich fluids: iatrogenic hyperchloremia; review [fluid choice](#/info/ab-fluids-guide).\n• Persistent unexplained acidosis: evaluate renal acid excretion, potassium and urine pH; consider renal tubular acidosis (RTA).\n\n**Urine anion gap = urine Na + K − Cl:** a negative value supports increased ammonium excretion (often GI loss); a positive value can suggest impaired excretion. **It does not diagnose RTA by itself.** It is unreliable with ketonuria or other unmeasured urinary anions, low distal sodium delivery and some kidney disease. Direct urine ammonium, if available, is preferable.\n\nLow potassium suggests distal/proximal RTA or GI losses. Hyperkalemia suggests impaired aldosterone activity, medications or kidney dysfunction; use the [Potassium consult](#/tree/potassium). Urine pH alone cannot classify RTA. [23]\n\n[Full differential and next tests](#/info/ab-differential)",
        recommendation: "Treat the identified cause and electrolyte/volume abnormalities. Persistent unexplained acidosis warrants renal evaluation; do not automatically prescribe fludrocortisone from a positive urine anion gap.",
        confidence: 'recommended',
        citation: [4, 13, 21, 23],
    },
    // =====================================================================
    // MODULE 4: METABOLIC ALKALOSIS & MIXED
    // =====================================================================
    {
        id: 'ab-met-alk',
        type: 'question',
        module: 4,
        title: 'Metabolic Alkalosis — Urine Chloride',
        body: 'Metabolic alkalosis: elevated pH with elevated HCO3. Use [Rule 6](#/info/ab-compensation) to check pCO2 compensation.\n\n**Urine chloride** differentiates the two major categories:',
        citation: [4, 6],
        options: [
            {
                label: 'UCl < 20 mEq/L (Chloride-Responsive)',
                description: 'Often chloride depletion; assess volume status before fluids',
                next: 'ab-met-alk-resp',
            },
            {
                label: 'UCl ≥20 mEq/L (Interpret with volume / medication history)',
                description: 'Active diuretics, mineralocorticoid effect or renal salt-wasting',
                next: 'ab-met-alk-resist',
            },
        ],
        summary: "Urine chloride <20 versus ≥20: interpret with volume status, blood pressure, potassium and diuretic timing.",
    },
    {
        id: 'ab-met-alk-resp',
        type: 'result',
        module: 4,
        title: 'Chloride-Responsive Metabolic Alkalosis',
        body: "Urine chloride <20 mmol/L supports chloride depletion, often from vomiting/NG losses, remote diuretic effect or post-hypercapnia. Interpret with volume status and kidney function before fluid administration. [4][26]\n\n[Compare causes](#/info/ab-differential).",
        recommendation: "For volume-contracted patients, replace chloride and volume as appropriate and correct potassium deficits. Review ongoing losses and diuretics. Patients with congestion need an individualized fluid plan.",
        confidence: 'recommended',
        citation: [4, 26],
    },
    {
        id: 'ab-met-alk-resist',
        type: 'result',
        module: 4,
        title: "Urine Chloride ≥20: Determine the Cause",
        body: "Urine chloride ≥20 mmol/L can occur with active diuretics despite volume depletion, mineralocorticoid excess, or renal salt-wasting. Assess blood pressure, volume status and potassium; review medication timing and repeat urine testing when needed. Exactly 20 is a borderline result, not a stand-alone diagnosis.\n\n[Compare causes](#/info/ab-differential) • [Potassium assessment](#/tree/potassium). [4][26]",
        recommendation: "Treat the identified cause and correct potassium/chloride deficits with renal-function and volume monitoring. Avoid automatic saline or acetazolamide solely from urine chloride. Persistent or severe unexplained alkalosis warrants specialist review.",
        confidence: 'recommended',
        citation: [4, 26],
    },
    {
        id: 'ab-normal-ph',
        type: 'result',
        module: 4,
        title: 'Normal pH — Possible Mixed Disorder',
        body: '**A normal pH does NOT exclude acid-base disturbance.**\n\nOpposing processes can cancel each other:\n• AG acidosis + metabolic alkalosis → near-normal pH\n• Respiratory acidosis + metabolic alkalosis → near-normal pH\n• Chronic compensated respiratory acidosis\n\n**Always check:**\n• Anion gap (even with normal pH — elevated AG reveals hidden acidosis)\n• Base excess (abnormal BE with normal pH = compensated or mixed)\n• Lactate (elevated lactate with normal pH = ominous, suggests compensatory reserve is being consumed)\n\nIf AG is elevated → proceed to [Delta Gap analysis](#/node/ab-etiology).\n\n**Elevated gap despite normal pH:** [Find the acid source](#/node/ab-etiology) before concluding compensation. Mixed ketoacidosis and vomiting can conceal acidemia.',
        recommendation: 'Calculate the AG and assess base excess. An elevated AG with normal pH is a classic mixed disturbance (e.g., DKA + vomiting). Do not be falsely reassured by a normal pH — the underlying processes may be severe.',
        confidence: 'recommended',
        citation: [4, 7, 9],
    },
    {
        id: 'ab-mixed-resp-alk',
        type: 'result',
        module: 4,
        title: 'Mixed: Metabolic Acidosis + Respiratory Alkalosis',
        body: 'The measured pCO2 is LOWER than Winter\'s formula predicted range. The patient is hyperventilating beyond what metabolic compensation requires.\n\n**Classic pattern of salicylate toxicity:** direct central respiratory stimulation causes respiratory alkalosis PLUS metabolic acidosis from uncoupled oxidative phosphorylation. [2]\n\n**Other common scenarios:**\n• Early sepsis (hyperventilation + lactic acidosis)\n• Hepatic failure + renal failure\n• Pregnancy + concurrent metabolic acidosis',
        recommendation: 'Check salicylate level. Consider PE workup. Evaluate for sepsis. This mixed pattern often indicates a serious underlying process.',
        confidence: 'recommended',
        citation: [2, 4],
    },
    // =====================================================================
    // MODULE 5: STEWART APPROACH
    // =====================================================================
    {
        id: 'ab-stew-assess',
        type: 'info',
        module: 5,
        title: 'Stewart: Initial Assessment',
        body: '**Step 1: Note the pH** — acidosis (< 7.35) or alkalosis (> 7.45).\n**Step 2: Check pCO2** — respiratory component uses the same rules as the traditional approach.\n\n[Stewart Approach Explained](#/info/ab-stewart-explained) — SID concept, Gamblegram, weak acids, and clinical examples.\n\n**Reference values:**\n• Na: 140 mEq/L | Cl: 105 mEq/L | SID (Na-Cl): 35 mEq/L\n• Albumin: 4.2 g/dL | Lactate: 1 mmol/L | Base Excess: 0',
        citation: [10, 11],
        next: 'ab-stew-sid',
        summary: 'Stewart Step 1-2: note pH and pCO2, then proceed to SID calculation using Na-Cl difference',
        skippable: true,
    },
    {
        id: 'ab-stew-sid',
        type: 'question',
        module: 5,
        title: 'Strong Ion Difference (Na − Cl)',
        body: '**SID = Na − Cl** (simplified). Normal ~35 mEq/L.\n\nThe Na-Cl difference is the predominant determinant of metabolic acid-base status. A reduced SID suggests acidosis (strong anions "squeeze out" bicarbonate). An increased SID suggests alkalosis. [11]\n\n**Na-Cl base-excess effect = (Na − Cl) − 35**\nFor every 1 mEq/L change in the Na-Cl difference, the base excess changes by 1 mEq/L.',
        calculatorLinks: [{ id: 'stewart-sig', label: 'Stewart SID/SIG Calculator' }],
        citation: [10, 11],
        options: [
            {
                label: 'Na-Cl < 35 (Low SID — Acidosis)',
                next: 'ab-stew-sid-low',
            },
            {
                label: 'Na-Cl 35-38 (Normal SID)',
                next: 'ab-stew-lactate',
            },
            {
                label: 'Na-Cl > 38 (High SID — Alkalosis)',
                next: 'ab-stew-sid-high',
            },
        ],
        summary: 'SID (Na-Cl) normal ~35 — low SID = acidosis from Cl excess or Na deficit, high SID = alkalosis',
    },
    {
        id: 'ab-stew-sid-low',
        type: 'info',
        module: 5,
        title: 'Low SID — Metabolic Acidosis',
        body: 'Na-Cl effect = (Na − Cl) − 35 mEq/L → **negative** = acidosis contribution.\n\nIn hyponatremic patients, a normal chloride concentration (relative hyperchloremia) will result in a decreased SID and metabolic acidosis. [11]\n\n**Common causes:** Fluid administration (NS, D5W, ½NS all have SID 0), RTA, diarrhea.\n\n[Fluid Selection Guide](#/info/ab-fluids-guide) — how NS causes acidosis.\n[Differential Diagnosis](#/info/ab-differential) — RTA types and NAGMA causes.',
        citation: [11, 13],
        next: 'ab-stew-lactate',
        summary: 'Low SID acidosis — from NS resuscitation, RTA, or diarrhea; consider balanced crystalloids',
        skippable: true,
    },
    {
        id: 'ab-stew-sid-high',
        type: 'info',
        module: 5,
        title: 'High SID — Metabolic Alkalosis',
        body: 'Na-Cl effect = (Na − Cl) − 35 mEq/L → **positive** = alkalosis contribution.\n\nHypernatremic patients will have an increased SID and metabolic alkalosis even with a chloride in the reference range. [11]\n\n**Common causes of high SID alkalosis:**\n• NG suction (chloride-rich gastric losses)\n• Diuretics (chloride wasting)\n• Hyperaldosteronism\n• Volume depletion / contraction alkalosis\n• Post-hypercapnia',
        citation: [11],
        next: 'ab-stew-lactate',
        summary: 'High SID alkalosis — from chloride-rich GI losses, diuretics, hyperaldosteronism, or contraction',
        skippable: true,
    },
    {
        id: 'ab-stew-lactate',
        type: 'question',
        module: 5,
        title: 'Lactate Assessment',
        body: '**Lactate effect = 1 − measured lactate** (mEq/L)\n\nNormal lactate ≈ 1 mmol/L → effect ≈ 0. As lactate rises, the effect becomes more negative (acidosis).\n\n[Lactate & Ketone Pathophysiology](#/info/ab-lactate-ketones) — mechanisms, Type A vs B, mortality data.',
        citation: [5, 11],
        options: [
            {
                label: 'Lactate ≤ 2 mmol/L (Normal)',
                next: 'ab-stew-sig',
            },
            {
                label: 'Lactate 2-4 mmol/L (Elevated)',
                description: 'Moderate hyperlactatemia — consider sepsis, shock, meds, liver failure',
                next: 'ab-stew-sig',
            },
            {
                label: 'Lactate > 4 mmol/L (Critical)',
                description: 'If infected: initiate sepsis bundle. Consider shock, dead gut, hepatic failure',
                next: 'ab-stew-sig',
                urgency: 'critical',
            },
        ],
        summary: 'Lactate effect = 1-measured lactate; >4 is critical — consider sepsis, shock, mesenteric ischemia',
        safetyLevel: 'warning',
    },
    {
        id: 'ab-stew-sig',
        type: 'question',
        module: 5,
        title: 'Strong Ion Gap (Unmeasured Anions)',
        body: '**SIG = Base Deficit + (SID − 35) + 2.5 × (4.2 − Albumin g/dL) − Lactate**\n\nAlternative (Story simplified): **Other Ions = BE − (Na-Cl−35) − (1−Lactate) − 2.5×(4.2−Albumin)**\n\nIf no base excess/deficit is available: use (24.2 − HCO3) as a substitute for base deficit.\n\n**SIG > 2** indicates clinically important **unmeasured anions** are present beyond what Na-Cl, lactate, and albumin can explain. [11]\n\nSee [Stewart Approach Explained](#/info/ab-stewart-explained) for the albumin weak acid effect.',
        calculatorLinks: [{ id: 'stewart-sig', label: 'Stewart SID/SIG Calculator' }],
        citation: [10, 11],
        options: [
            {
                label: 'SIG ≤ 2 (No significant unmeasured anions)',
                description: 'Disturbance explained by Na-Cl, lactate, and albumin',
                next: 'ab-treatment',
            },
            {
                label: 'SIG > 2 (Unmeasured anions present)',
                description: 'Additional acids beyond measured ions',
                next: 'ab-stew-sig-high',
                urgency: 'urgent',
            },
            {
                label: 'SIG negative',
                description: 'Unmeasured cations or lab artifact',
                next: 'ab-stew-sig-neg',
            },
        ],
        summary: 'SIG >2 = unmeasured anions (ketones, uremia, toxic alcohols) beyond Na-Cl, lactate, and albumin',
    },
    {
        id: 'ab-stew-sig-high',
        type: 'info',
        module: 5,
        title: 'Elevated SIG — Unmeasured Anions',
        body: '**SIG > 2** indicates unmeasured anions contributing to acidosis.\n\n**Causes:**\n• **Uremia** (phosphate, sulfate, hippurate)\n• **Diabetic ketoacidosis** (BHB can be subtracted directly from SIG to quantify the ketone contribution)\n• **Alcoholic ketoacidosis** (starvation + depleted glycogen + hormonal cascade → ketogenesis)\n• **Toxic alcohols:** methanol, ethylene glycol, propylene glycol → check osmolar gap\n• **Salicylates**\n• **D-lactic acidosis** (short gut / blind loop — normal L-lactate assay)\n\n[Find the acid source](#/node/ab-etiology) and [compare causes](#/info/ab-differential). Check measured osmolality and specific toxin levels when exposure is plausible; a normal osmolal gap does not exclude poisoning.',
        calculatorLinks: [{ id: 'osmolar-gap', label: 'Osmolar Gap Calculator' }],
        citation: [7, 10, 11, 16],
        next: 'ab-stew-osm',
        summary: 'Elevated SIG causes: uremia, DKA, AKA, toxic alcohols, salicylates — check osmolar gap if unclear',
        skippable: true,
    },
    {
        id: 'ab-stew-osm',
        type: 'result',
        module: 5,
        title: 'Osmolar Gap Assessment',
        body: "**Osmolal gap = measured osmolality − calculated osmolality.** Use a simultaneous sample and include measured ethanol in the calculation.\n\n**An elevated gap is a clue, not a diagnosis.** Ethanol, toxic alcohols and other osmoles can elevate it. **A normal gap does not exclude methanol or ethylene glycol poisoning**, especially after metabolism to acidic products. Early poisoning can also precede a high anion gap. [21][25]\n\nInterpret exposure history, symptoms, blood gas, kidney function and specific levels together. Isopropanol typically causes ketosis without gap acidosis.\n\n[Toxic alcohol assessment and treatment](#/tree/toxic-alcohols) • [Find another acid source](#/node/ab-etiology)",
        recommendation: "When toxic alcohol poisoning is suspected, seek urgent toxicology/nephrology guidance and follow the linked treatment pathway. Do not await a send-out level when clinical findings warrant treatment.",
        confidence: 'recommended',
        calculatorLinks: [{ id: 'osmolar-gap', label: 'Osmolar Gap Calculator' }],
        citation: [21, 25],
    },
    // =====================================================================
    // MODULE 6: TREATMENT & DISPOSITION
    // =====================================================================
    {
        id: 'ab-treatment',
        type: 'info',
        module: 6,
        title: 'Treatment Considerations',
        body: '**Sodium Bicarbonate:**\n[Sodium Bicarbonate](#/drug/sodium-bicarbonate/metabolic acidosis) — indications, dosing, and evidence.\n\n**Indications for bicarbonate:** [12][17][19]\n• pH ≤ 7.20 with moderate-to-severe AKI — reasonable, but recent evidence tempers the benefit. BICAR-ICU (2018) suggested a mortality signal in the AKI subgroup; the confirmatory BICARICU-2 trial (JAMA 2025, n=627) found NO day-90 mortality difference (62.1% vs 61.7%). The consistent benefit is RRT-sparing (dialysis in 35% vs 50%). Use to buy time / reduce dialysis, not as a proven mortality intervention.\n• TCA overdose (sodium channel blockade)\n• Salicylate toxicity (urinary alkalinization)\n• Life-threatening hyperkalemia\n• Bicarbonate-losing conditions (severe diarrhea, RTA)\n\n**Note:** Both BICAR-ICU trials enrolled pH ≤ 7.20 + moderate-to-severe AKI. For DKA specifically the current threshold is pH < 7.0 (2024 ADA/EASD/JBDS/AACE/DTS consensus); pH < 6.9 was the superseded 2009 ADA figure. Neither number rests on outcome data. [20]\n\n**NOT recommended:** [3][17]\n• Routine cardiac arrest or CPR\n• Routine DKA (consider only if pH < 7.0 per the 2024 ADA/EASD consensus; no proven benefit) [20]\n• Routine lactic acidosis (no hemodynamic benefit proven)\n\n[Fluid Selection Guide](#/info/ab-fluids-guide) — NS vs balanced crystalloids.',
        calculatorLinks: [
            { id: 'anion-gap', label: 'Anion Gap' },
            { id: 'stewart-sig', label: 'Stewart SID/SIG' },
        ],
        citation: [1, 2, 3, 12, 13, 17, 19, 20],
        next: 'ab-disposition',
        summary: 'Bicarb for pH≤7.20 with AKI (RRT-sparing, no mortality benefit per BICARICU-2), TCA OD, salicylate tox, severe hyperK — NOT routine in DKA or lactic acidosis',
        safetyLevel: 'warning',
    },
    {
        id: 'ab-disposition',
        type: 'result',
        module: 6,
        title: 'Disposition',
        calculatorLinks: [
            { id: 'anion-gap', label: 'Anion Gap' },
            { id: 'winters-formula', label: "Winter's Formula" },
        ],
        body: "**Resuscitation / ICU or monitored admission:** shock, altered mental status, respiratory failure, severe or worsening acidemia, dangerous potassium disturbance, suspected significant poisoning, or need for intensive insulin/electrolyte monitoring or dialysis. Base location of care on severity and monitoring requirements, not pH alone. [20][21]\n\n**DKA:** mild uncomplicated DKA may be treated in an ED observation or regular nursing unit with an established protocol and close monitoring. This is not discharge with ongoing DKA. Follow the [DKA pathway](#/tree/dka) and confirm resolution and a safe diabetes plan before discharge. [20]\n\n**AKA / starvation:** carbohydrate and volume/electrolyte replacement, with thiamine when indicated. Admit if persistent acidosis, poor oral intake, electrolyte abnormalities, withdrawal risk, comorbidity or diagnostic uncertainty. Routine insulin is not treatment for uncomplicated AKA. [22]\n\n**Discharge only after:** the acute cause has been treated or a stable chronic explanation established, symptoms and relevant labs have improved appropriately, oral intake is adequate, dangerous alternatives have been excluded, and follow-up/return precautions are arranged. Do not use a fixed number of ED hours as a discharge rule.",
        recommendation: "Choose disposition by cause, clinical trajectory, electrolyte stability and monitoring needs. Do not discharge unresolved DKA or unexplained severe acidosis using a fixed observation time.",
        confidence: 'recommended',
        citation: [20, 21, 22],
    },
    {
        id: 'ab-stew-sig-neg',
        type: 'result',
        module: 5,
        title: 'Negative SIG — Unmeasured Cations',
        body: 'A negative SIG indicates unmeasured cations or laboratory artifact.\n\n**Causes:**\n• Hypercalcemia (unmeasured divalent cation)\n• Hypermagnesemia\n• Hyperkalemia (if K+ not included in SID calculation)\n• Immunoglobulins — multiple myeloma and plasma cell dyscrasias (paraproteins exist as cations at normal pH) [7]\n• Bromide intoxication (bromide displaces chloride in lab assays, falsely elevating measured Cl)\n• Lithium overdose\n• Nitrate interference\n\nConsider laboratory artifact if clinically implausible.',
        recommendation: 'Evaluate for myeloma (SPEP, free light chains) if unexplained. Check ionized calcium and magnesium. Consider bromide level if clinical suspicion.',
        confidence: 'recommended',
        citation: [7],
    },
];
export const ACID_BASE_NODE_COUNT = ACID_BASE_NODES.length;
// -------------------------------------------------------------------
// Module Labels (for progress indicator)
// -------------------------------------------------------------------
export const ACID_BASE_MODULE_LABELS = [
    'Initial Assessment',
    'Primary Disorder Identification',
    'Metabolic Acidosis Workup',
    'Metabolic Alkalosis & Mixed',
    'Stewart Approach',
    'Treatment & Disposition',
];
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Critical Actions
// -------------------------------------------------------------------
export const ACID_BASE_CRITICAL_ACTIONS = [
    { text: 'Stepwise approach: pH → PCO2 compensation → Anion gap → Delta-delta → Osmolar gap', nodeId: 'ab-trad-ph' },
    { text: 'Elevated anion gap: measure lactate and blood beta-hydroxybutyrate, assess kidney function and targeted toxin exposure; mixed causes are common', nodeId: 'ab-hagma' },
    { text: 'Delta-delta ratio = ΔAG / ΔHCO3. Ratio <1 = non-AG acidosis, 1-2 = pure AG acidosis, >2 = concurrent metabolic alkalosis', nodeId: 'ab-delta' },
    { text: 'Winter formula for respiratory compensation: Expected PCO2 = 1.5(HCO3) + 8 ± 2', nodeId: 'ab-winters' },
    { text: 'A normal osmolal gap does not exclude toxic alcohol poisoning; interpret timing, exposure and specific levels', nodeId: 'ab-stew-osm' },
    { text: 'Urine anion gap can support renal versus GI acid loss but does not diagnose RTA alone; ketonuria and low sodium delivery confound it', nodeId: 'ab-nagma' },
    { text: 'Stewart approach: SID, A- tot (weak acids), PCO2. SID <35 = acidosis, >38 = alkalosis', nodeId: 'ab-stew-assess' },
    { text: 'Treat underlying cause, NOT the pH (bicarbonate indicated if pH ≤7.20 + AKI per BICAR-ICU; in DKA consider only if pH <7.0 per 2024 ADA/EASD)', nodeId: 'ab-treatment' },
    { text: 'VBG sufficient for most ED acid-base assessment (pH 0.04 lower than ABG)', nodeId: 'ab-start' },
    { text: 'Mixed disorders common: check for compensation, delta-delta, and clinical picture', nodeId: 'ab-mixed-result' },
];
// Citations (evidence base)
// -------------------------------------------------------------------
export const ACID_BASE_CITATIONS = [
    { num: 1, text: 'Kitabchi AE, Umpierrez GE, Miles JM, et al. Hyperglycemic crises in adult patients with diabetes. Diabetes Care. 2009;32(7):1335-1343.' },
    { num: 2, text: 'American College of Medical Toxicology. Guidance document: management priorities in salicylate toxicity. J Med Toxicol. 2015;11(1):149-152.' },
    { num: 3, text: 'Soar J, Nolan JP, Bottiger BW, et al. European Resuscitation Council guidelines for resuscitation 2015: section 3. Adult advanced life support. Resuscitation. 2015;95:100-147.' },
    { num: 4, text: 'Hamm LL, Nakhoul N, Hering-Smith KS. Acid-base homeostasis. Clin J Am Soc Nephrol. 2015;10(12):2232-2242.' },
    { num: 5, text: 'Gunnerson KJ, Saul M, He S, et al. Lactate versus non-lactate metabolic acidosis: a retrospective outcome evaluation of critically ill patients. Crit Care. 2006;10(1):R22.' },
    { num: 6, text: 'Schwartz WB, Relman AS. A critique of the parameters used in the evaluation of acid-base disorders. NEJM. 1963;268:1382-1388.' },
    { num: 7, text: 'Emmett M, Narins RG. Clinical use of the anion gap. Medicine. 1977;56(1):38-54.' },
    { num: 8, text: 'Figge J, Jabor A, Kazda A, et al. Anion gap and hypoalbuminemia. Crit Care Med. 1998;26(11):1807-1810.' },
    { num: 9, text: 'Berend K. Diagnostic use of base excess in acid-base disorders. NEJM. 2018;378(15):1419-1428.' },
    { num: 10, text: 'Stewart PA. Independent and dependent variables of acid-base control. Respir Physiol. 1978;33(1):9-26.' },
    { num: 11, text: 'Story DA. Stewart acid-base: a simplified bedside approach. Anesth Analg. 2016;123(2):511-515.' },
    { num: 12, text: 'Jaber S, Paugam C, Futier E, et al. Sodium bicarbonate therapy for patients with severe metabolic acidaemia in the intensive care unit (BICAR-ICU). Lancet. 2018;392(10141):31-40.' },
    { num: 13, text: 'Semler MW, Self WH, Wanderer JP, et al. Balanced crystalloids versus saline in critically ill adults (SMART). NEJM. 2018;378(9):829-839.' },
    { num: 14, text: 'Gokel Y, Paydas S, Koseoglu Z, et al. Comparison of blood gas and acid-base measurements in arterial and venous blood samples. Am J Nephrol. 2000;20(4):319-323.' },
    { num: 15, text: 'McKeever TM, Hearson G, Housley G, et al. Using venous blood gas analysis in the assessment of COPD exacerbations. Thorax. 2016;71(3):210-215.' },
    { num: 16, text: 'Kamel KS, Halperin ML. Acid-base problems in diabetic ketoacidosis. NEJM. 2015;372(6):546-554.' },
    { num: 17, text: 'Forsythe SM, Schmidt GA. Sodium bicarbonate for the treatment of lactic acidosis. Chest. 2000;117(1):260-267.' },
    { num: 18, text: 'Ai-Ping C, Lee KH, Lim TK. In-hospital and 5-year mortality of patients treated in the ICU for acute exacerbation of COPD. Chest. 2005;128(2):518-524.' },
    { num: 19, text: 'Jaber S, Cinotti R, Futier E, et al. Sodium bicarbonate for severe metabolic acidemia and acute kidney injury (BICARICU-2): a randomized clinical trial. JAMA. 2025;334(22). No day-90 mortality difference (62.1% vs 61.7%); reduced renal replacement therapy (35% vs 50%).' },
    { num: 20, text: 'Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic Crises in Adults With Diabetes: A Consensus Report (ADA/EASD/JBDS/AACE/DTS). Diabetes Care. 2024;47(8):1257-1275. Routine bicarbonate administration is not recommended; bicarbonate should be considered if the acidosis is severe (i.e., pH <7.0). Supersedes the 2009 pH <6.9 threshold.' },
    { num: 21, text: "Jung B et al. Diagnosis and management of metabolic acidosis: guidelines from a French expert panel. Ann Intensive Care. 2019;9:92. https://doi.org/10.1186/s13613-019-0563-2" },
    { num: 22, text: "McGuire LC, Cruickshank AM, Munro PT. Alcoholic ketoacidosis. Emerg Med J. 2006;23:417-420. https://doi.org/10.1136/emj.2004.017590" },
    { num: 23, text: "Berend K. Review of the Diagnostic Evaluation of Normal Anion Gap Metabolic Acidosis. Kidney Dis. 2017;3:149-159. https://pmc.ncbi.nlm.nih.gov/articles/PMC5757610/" },
    { num: 24, text: "Kraut JA, Madias NE. Lactic acidosis. N Engl J Med. 2014;371:2309-2319. https://doi.org/10.1056/NEJMra1309483" },
    { num: 25, text: "Kraut JA, Kurtz I. Toxic alcohol ingestions: clinical features, diagnosis, and management. Clin J Am Soc Nephrol. 2008;3:208-225. https://doi.org/10.2215/CJN.03220807" },
    { num: 26, text: 'Do C et al. Metabolic Alkalosis Pathogenesis, Diagnosis, and Treatment: Core Curriculum 2022. Am J Kidney Dis. https://pmc.ncbi.nlm.nih.gov/articles/PMC10947768/' },
];
