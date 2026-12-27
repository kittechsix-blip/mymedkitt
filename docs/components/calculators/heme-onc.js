// -------------------------------------------------------------------
// SCD Complication Triage Calculator
// -------------------------------------------------------------------
export const SCD_TRIAGE_CALCULATOR = {
    id: 'scd-triage',
    title: 'SCD Complication Triage',
    subtitle: 'Rapid complication classifier for sickle cell disease',
    description: 'Classifies the acute SCD presentation based on chief complaint, vitals, and exam findings to identify the most likely complication and recommended pathway. Based on EB Medicine Pediatric Emergency Medicine Practice, Nov 2024.',
    fields: [
        {
            name: 'chief-complaint',
            label: 'Chief Complaint',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Pain only', points: 0 },
                { label: 'Fever', points: 1 },
                { label: 'Chest pain / SOB / Cough', points: 2 },
                { label: 'Neurologic symptoms', points: 3 },
                { label: 'Abdominal distension / Pallor', points: 4 },
                { label: 'Priapism', points: 5 },
            ],
        },
        {
            name: 'temperature',
            label: 'Temperature \u2265 38.5\u00b0C (101.3\u00b0F)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 1 },
            ],
        },
        {
            name: 'spo2',
            label: 'SpO2',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '\u2265 95%', points: 0 },
                { label: '90\u201394%', points: 1 },
                { label: '< 90%', points: 2 },
            ],
        },
        {
            name: 'spleen',
            label: 'Spleen Palpable / Enlarged',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 1 },
            ],
        },
        {
            name: 'neuro-deficit',
            label: 'Focal Neurologic Deficit',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 1 },
            ],
        },
        {
            name: 'cxr',
            label: 'CXR Finding',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not obtained', points: 0 },
                { label: 'No infiltrate', points: 1 },
                { label: 'New infiltrate', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Decision-logic triage based on clinical findings. Priority: Stroke > Splenic Sequestration > ACS > Febrile Illness > Hypoxia > VOC > Priapism.',
    citations: [
        'Jackson KM, et al. Emergency Department Management of Acute Pediatric Sickle Cell Disease Complications. Pediatr Emerg Med Pract. 2024;21(11):1-28.',
        'NHLBI. Evidence-Based Management of Sickle Cell Disease: Expert Panel Report. 2014.',
    ],
    computeResult: (values) => {
        const complaint = values['chief-complaint'] || 0;
        const temp = values['temperature'] || 0;
        const spo2 = values['spo2'] || 0;
        const spleen = values['spleen'] || 0;
        const neuro = values['neuro-deficit'] || 0;
        const cxr = values['cxr'] || 0;
        // Priority 1: Focal neuro deficit → STROKE
        if (neuro === 1) {
            return {
                value: 'STROKE',
                label: 'Critical \u2014 Stroke Alert',
                description: 'Focal neurologic deficit in SCD patient. Activate stroke alert, notify hematology STAT. Emergent CT head to rule out hemorrhage. Exchange transfusion preferred over simple \u2014 target HbS <30%. tPA NOT recommended for children <18 years.',
                colorVar: '--color-danger',
            };
        }
        // Priority 2: Splenic sequestration
        if (spleen === 1 && complaint === 4) {
            return {
                value: 'SPLENIC SEQUESTRATION',
                label: 'Critical \u2014 Splenic Sequestration',
                description: 'Enlarged spleen with abdominal distension/pallor. Life-threatening emergency. Two large-bore IVs. Emergent CBC, retic, T&C. pRBC 5 mL/kg aliquots. CRITICAL: Do NOT transfuse past Hgb 8 g/dL (reverse sequestration \u2192 hyperviscosity, HTN, CHF, ICH). Admit all.',
                colorVar: '--color-danger',
            };
        }
        // Priority 3: ACS (new infiltrate + fever or resp symptoms)
        if (cxr === 2 && (temp === 1 || complaint === 2)) {
            return {
                value: 'ACUTE CHEST SYNDROME',
                label: 'Critical \u2014 ACS',
                description: 'New CXR infiltrate with fever or respiratory symptoms = acute chest syndrome. Ceftriaxone 50 mg/kg + Azithromycin 10 mg/kg IV. O2 only for SpO2 <90%. Incentive spirometry q2h. Simple transfusion if Hgb drops >1 g/dL from baseline. Exchange transfusion if worsening. AVOID corticosteroids. Admit all.',
                colorVar: '--color-danger',
            };
        }
        // Priority 4: Fever (medical emergency in SCD)
        if (temp === 1) {
            return {
                value: 'ACUTE FEBRILE ILLNESS',
                label: 'Urgent \u2014 Fever Emergency',
                description: 'Fever \u2265 38.5\u00b0C is a medical emergency in SCD due to functional asplenia. Blood cultures BEFORE antibiotics. Ceftriaxone 50 mg/kg IV (max 2g) IMMEDIATELY. CXR if any respiratory symptoms (r/o ACS). Add Vancomycin 20 mg/kg if meningitis concern.',
                colorVar: '--color-warning',
            };
        }
        // Priority 5: Severe hypoxia without infiltrate
        if (spo2 === 2) {
            return {
                value: 'EVALUATE ACS / PULMONARY',
                label: 'Urgent \u2014 Hypoxia',
                description: 'SpO2 <90% without CXR infiltrate. Obtain CXR if not done. Consider evolving ACS (CXR may lag symptoms), pulmonary embolism (hypercoagulable state), or pulmonary hypertension. Supplemental O2. Repeat imaging in 12\u201324h if high suspicion.',
                colorVar: '--color-warning',
            };
        }
        // Priority 6: Spleen palpable but different chief complaint
        if (spleen === 1) {
            return {
                value: 'SPLENIC CONCERN',
                label: 'Urgent \u2014 Evaluate Spleen',
                description: 'Palpable spleen in SCD patient. Emergent CBC, retic, bilirubin, T&C. Compare Hgb to baseline \u2014 drop \u22652 g/dL suggests sequestration. Monitor for rapid progression. Even if stable, strongly consider admission for observation.',
                colorVar: '--color-warning',
            };
        }
        // New infiltrate without fever or resp symptoms
        if (cxr === 2) {
            return {
                value: 'POSSIBLE ACS',
                label: 'Urgent \u2014 New Infiltrate',
                description: 'New CXR infiltrate without typical ACS features. Treat empirically with antibiotics (Ceftriaxone + Azithromycin). Monitor closely for ACS development. Incentive spirometry. Admit for observation.',
                colorVar: '--color-warning',
            };
        }
        // Respiratory symptoms without CXR
        if (complaint === 2 && cxr === 0) {
            return {
                value: 'OBTAIN CXR',
                label: 'Action Needed',
                description: 'Chest pain/SOB/cough in SCD patient without CXR. Obtain CXR immediately to evaluate for ACS. A new infiltrate with these symptoms = ACS. If CXR clear, consider PE, pulmonary hypertension, rib/sternal infarct, or pleural effusion.',
                colorVar: '--color-warning',
            };
        }
        // Pain only
        if (complaint === 0) {
            return {
                value: 'VASO-OCCLUSIVE CRISIS',
                label: 'Urgent \u2014 VOC',
                description: 'Pain crisis without fever, hypoxia, or other red flags. IN Fentanyl 1\u20131.5 mcg/kg at triage. IV access + labs. Ketorolac 0.5 mg/kg IV + opioid. NS bolus 10 mL/kg. Reassess q30 min \u00d7 3 doses. Incentive spirometry. Discharge if pain controlled with PO meds.',
                colorVar: '--color-warning',
            };
        }
        // Priapism
        if (complaint === 5) {
            return {
                value: 'PRIAPISM',
                label: 'Urgent \u2014 Priapism',
                description: 'Priapism in SCD patient. Urologic emergency \u2014 intervene within 4 hours. IV hydration, analgesia, O2. Consider pseudoephedrine 30\u201360 mg PO. Ketamine may assist detumescence. Urology consult for aspiration/phenylephrine if >4 hours.',
                colorVar: '--color-warning',
            };
        }
        // Mild hypoxia
        if (spo2 === 1) {
            return {
                value: 'MONITOR \u2014 MILD HYPOXIA',
                label: 'Monitor',
                description: 'SpO2 90\u201394%. Obtain CXR if not done. May represent baseline for this patient, early ACS, or dehydration. O2 supplementation only if SpO2 <90%. Reassess frequently for clinical deterioration.',
                colorVar: '--color-decision-active',
            };
        }
        // Respiratory symptoms with clear CXR
        if (complaint === 2 && cxr === 1) {
            return {
                value: 'MONITOR \u2014 CHEST SYMPTOMS',
                label: 'Monitor',
                description: 'Respiratory symptoms with clear CXR. ACS unlikely but CXR can lag behind clinical symptoms. Consider: rib/sternal VOC, asthma exacerbation, PE, pulmonary hypertension. Repeat CXR if symptoms persist or worsen. Incentive spirometry.',
                colorVar: '--color-decision-active',
            };
        }
        return {
            value: 'ASSESS',
            label: 'Further Assessment Needed',
            description: 'Complete the clinical assessment. Select the findings that best match the patient presentation to generate a triage recommendation.',
            colorVar: '--color-text-muted',
        };
    },
};
export const FACTOR_DOSING_CALCULATOR = {
    id: 'factor-dosing',
    title: 'Hemophilia Factor Dose',
    subtitle: 'Factor VIII / IX Replacement Dosing',
    description: 'Dose recombinant factor from weight, hemophilia type, target factor level, and baseline level. Factor VIII: 1 U/kg raises level about 2%. Factor IX: 1 U/kg raises level about 1%. Treat major bleeds before labs return.',
    fields: [
        {
            name: 'weight',
            label: 'Patient Weight (kg)',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'kg',
            description: 'Use actual body weight unless local hematology protocol says otherwise.',
        },
        {
            name: 'factor-type',
            label: 'Hemophilia Type',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Hemophilia A: Factor VIII, 1 U/kg raises ~2%', points: 2 },
                { label: 'Hemophilia B: Factor IX, 1 U/kg raises ~1%', points: 1 },
            ],
        },
        {
            name: 'target-level',
            label: 'Target Factor Level (%)',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '40%: minor mucosal bleed', points: 40 },
                { label: '50%: hemarthrosis, muscle bleed, hematuria', points: 50 },
                { label: '80%: iliopsoas or GI bleed', points: 80 },
                { label: '100%: ICH, neck/throat bleed, major trauma, surgery', points: 100 },
            ],
        },
        {
            name: 'baseline-level',
            label: 'Baseline Factor Level (%)',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: '%',
            description: 'Use 0 if severe hemophilia or baseline is unknown.',
        },
    ],
    results: [],
    thresholdNote: 'Round dose UP to available vial size. For life-threatening bleeding, give factor immediately and involve hematology; do not delay for baseline factor level.',
    citations: [
        'Srivastava A, et al. WFH Guidelines for the Management of Hemophilia. 3rd edition. Haemophilia. 2020;26 Suppl 6:1-158.',
        'Schwartz KR, Rubinstein M. Hemophilia and vWD in children. Pediatr Emerg Med Pract. 2015;12(9):1-24.',
    ],
    computeResult: (values) => {
        const weight = Number.isFinite(values['weight']) ? values['weight'] : 0;
        const factorIncrement = Number.isFinite(values['factor-type']) ? values['factor-type'] : 2; // 2 for FVIII, 1 for FIX
        const targetLevel = Number.isFinite(values['target-level']) ? values['target-level'] : 50;
        const baselineLevel = Math.max(0, Number.isFinite(values['baseline-level']) ? values['baseline-level'] : 0);
        if (weight <= 0) {
            return {
                value: '--',
                label: 'Enter weight',
                description: 'Enter patient weight in kg to calculate the replacement dose.',
                colorVar: '--color-text-muted',
            };
        }
        const levelNeeded = Math.max(targetLevel - baselineLevel, 0);
        const dose = Math.ceil((levelNeeded / factorIncrement) * weight);
        const factorName = factorIncrement === 2 ? 'Factor VIII' : 'Factor IX';
        const halfLife = factorIncrement === 2 ? '8–12' : '18–24';
        const redoseInterval = factorIncrement === 2 ? 'q8–12h' : 'q18–24h';
        const formula = factorIncrement === 2
            ? 'FVIII units = weight × desired rise × 0.5'
            : 'FIX units = weight × desired rise';
        if (levelNeeded <= 0) {
            return {
                value: '0 units',
                label: 'Target already met',
                description: `Baseline level (${baselineLevel}%) already meets or exceeds the selected target (${targetLevel}%). If bleeding is severe or baseline is unreliable, discuss empiric factor with hematology.`,
                colorVar: '--color-primary',
            };
        }
        return {
            value: `${dose.toLocaleString()} units`,
            label: `${factorName} dose`,
            description: `**DOSE:** ${factorName} **${dose.toLocaleString()} units IV now**\n\n**FORMULA:** ${formula}\n\n**TARGET:** ${targetLevel}% from baseline ${baselineLevel}%\n\n**DESIRED RISE:** ${levelNeeded}%\n\n**HALF-LIFE:** ${halfLife} hours\n\n**REDOSE:** ${redoseInterval} if ongoing treatment needed\n\n**SAFETY:** For ICH, neck/throat bleeding, major trauma, compartment-risk bleeding, or surgery: factor first, hematology early, then check post-infusion level.`,
            colorVar: targetLevel >= 80 ? '--color-danger' : '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Lambert-Eaton (LEMS) Calculators
// -------------------------------------------------------------------
export const LEMS_DELTA_P_CALCULATOR = {
    id: 'lems-delta-p',
    title: 'DELTA-P Score',
    subtitle: 'SCLC Risk in LEMS',
    description: 'DELTA-P stratifies the probability of small cell lung cancer (SCLC) in a patient with newly diagnosed Lambert-Eaton myasthenic syndrome. Assess at, or within 3 months of, symptom onset. A high score should expedite FDG-PET/CT and oncology involvement.',
    fields: [
        { name: 'age', label: 'Age \u2265 50 at onset', type: 'toggle', points: 1 },
        { name: 'smoking', label: 'Current smoking at diagnosis', type: 'toggle', points: 1 },
        { name: 'weightloss', label: 'Weight loss \u2265 5%', type: 'toggle', points: 1 },
        { name: 'bulbar', label: 'Bulbar involvement (dysarthria/dysphagia)', type: 'toggle', points: 1 },
        { name: 'ed', label: 'Erectile dysfunction', type: 'toggle', points: 1, description: 'Applicable to male patients' },
        { name: 'karnofsky', label: 'Karnofsky performance status < 70', type: 'toggle', points: 1 },
    ],
    results: [
        { min: 0, max: 2, label: 'Low Risk', risk: 'DELTA-P 0\u20131', mortality: 'SCLC probability ~0\u20132.6%. Routine CT chest; if negative, surveillance per protocol.', colorVar: '--color-primary' },
        { min: 2, max: 3, label: 'Intermediate', risk: 'DELTA-P 2', mortality: 'SCLC probability ~45%. CT chest \u2192 FDG-PET/CT if negative.', colorVar: '--color-warning' },
        { min: 3, max: 4, label: 'High Risk', risk: 'DELTA-P 3', mortality: 'SCLC probability ~83.9%. Expedite FDG-PET/CT and oncology.', colorVar: '--color-danger' },
        { min: 4, max: Infinity, label: 'Very High Risk', risk: 'DELTA-P 4\u20136', mortality: 'SCLC probability ~93.5% (4), ~96.6% (5), ~100% (6). Aggressive, expedited malignancy workup.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Assess at or within 3 months of onset. Score \u22653 \u2192 expedite FDG-PET/CT + oncology. If imaging is negative, repeat screening every 3\u20136 months for at least 2 years (high-risk: every 3 months).',
    citations: [
        'Titulaer MJ, et al. Clinical Dutch-English Lambert-Eaton Myasthenic syndrome (LEMS) tumor association prediction score accurately predicts small-cell lung cancer in the LEMS. J Clin Oncol. 2011;29(7):902-908.',
    ],
};
// =====================================================================
// TTP CALCULATORS
// =====================================================================
export const TTP_PLASMIC_CALCULATOR = {
    id: 'ttp-plasmic',
    title: 'PLASMIC Score',
    subtitle: 'TTP Probability Assessment',
    description: 'The PLASMIC score predicts the likelihood of severe ADAMTS13 deficiency in patients with thrombotic microangiopathy. A high score supports empiric TPE initiation while awaiting confirmatory testing.',
    fields: [
        { name: 'plt', label: 'Platelet count <30 × 10⁹/L', type: 'toggle', points: 1 },
        { name: 'hemolysis', label: 'Hemolysis', type: 'toggle', points: 1, description: 'Reticulocyte >2.5% OR haptoglobin undetectable OR indirect bilirubin >2 mg/dL' },
        { name: 'no-cancer', label: 'No active cancer', type: 'toggle', points: 1 },
        { name: 'no-transplant', label: 'No stem cell or solid organ transplant history', type: 'toggle', points: 1 },
        { name: 'mcv', label: 'MCV <90 fL', type: 'toggle', points: 1 },
        { name: 'inr', label: 'INR <1.5', type: 'toggle', points: 1 },
        { name: 'creat', label: 'Creatinine <2.0 mg/dL', type: 'toggle', points: 1 },
    ],
    results: [
        { min: -Infinity, max: 5, label: 'Low Risk', risk: '5% probability', mortality: 'Low probability of severe ADAMTS13 deficiency', colorVar: '--color-primary' },
        { min: 5, max: 6, label: 'Intermediate Risk', risk: '24% probability', mortality: 'Moderate probability of severe ADAMTS13 deficiency', colorVar: '--color-warning' },
        { min: 6, max: Infinity, label: 'High Risk', risk: '72% probability', mortality: 'High probability of severe ADAMTS13 deficiency', colorVar: '--color-danger' },
    ],
    thresholdNote: 'PLASMIC ≥5: Consider empiric TPE while awaiting ADAMTS13. PLASMIC 6-7: Initiate TPE emergently.',
    citations: [
        'Bendapudi PK, et al. Derivation and External Validation of the PLASMIC Score for Rapid Assessment of Adults with Thrombotic Microangiopathies: A Cohort Study. Lancet Haematol. 2017;4(4):e157-e164.',
    ],
};
export const TTP_TPE_VOLUME_CALCULATOR = {
    id: 'ttp-tpe-volume',
    title: 'TPE Volume Calculator',
    subtitle: 'Plasma Exchange Volume',
    description: 'Calculates the target plasma exchange volume for therapeutic plasmapheresis in TTP. Standard therapy exchanges 1.0-1.5 plasma volumes daily.',
    fields: [
        { name: 'weight', label: 'Weight', type: 'number', points: 0, unit: 'kg', description: 'Patient weight in kilograms' },
        {
            name: 'pv-exchange',
            label: 'Plasma volumes to exchange',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '1.0 PV (standard)', points: 1 },
                { label: '1.5 PV (intensive)', points: 1.5 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Standard TPE: 1.0-1.5 plasma volumes daily. FFP or cryo-poor plasma as replacement fluid.',
    citations: [
        'Rock GA, et al. Comparison of Plasma Exchange with Plasma Infusion in the Treatment of TTP. NEJM. 1991;325(6):393-397.',
        'Zheng XL, et al. ISTH Guidelines for Treatment of TTP. J Thromb Haemost. 2020;18(10):2496-2502.',
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        const pvExchange = values['pv-exchange'] || 1;
        if (weight <= 0) {
            return {
                value: '--',
                label: 'Enter weight',
                description: 'Enter patient weight to calculate TPE volume.',
                colorVar: '--color-text-muted',
            };
        }
        // Plasma volume ≈ 40 mL/kg for 1.0 PV, 60 mL/kg for 1.5 PV
        const mlPerKg = pvExchange === 1.5 ? 60 : 40;
        const plasmaVolume = Math.round(weight * mlPerKg);
        const ffpUnits = Math.round(plasmaVolume / 250 * 10) / 10;
        return {
            value: `${plasmaVolume} mL`,
            label: `${pvExchange} Plasma Volume${pvExchange > 1 ? 's' : ''}`,
            description: `**Exchange Volume:** ${plasmaVolume} mL\n\n**FFP Required:** ~${ffpUnits} units\n(1 unit FFP ≈ 250 mL)\n\n**Calculation:**\n${weight} kg × ${mlPerKg} mL/kg = ${plasmaVolume} mL\n\n**Replacement Fluid Options:**\n- FFP (standard)\n- Cryo-poor plasma (if available)\n- Solvent-detergent plasma`,
            colorVar: '--color-primary',
        };
    },
};
export const TTP_TMA_DDX_CALCULATOR = {
    id: 'ttp-tma-ddx',
    title: 'TMA Differential',
    subtitle: 'TTP vs HUS vs DIC vs HELLP',
    description: 'Helps differentiate between thrombotic microangiopathies based on clinical features. TTP, HUS, DIC, and HELLP share overlapping features but have distinct patterns.',
    fields: [
        { name: 'abnormal-coags', label: 'Abnormal PT/PTT or low fibrinogen', type: 'toggle', points: 0, description: 'Coagulopathy suggests DIC over TTP/HUS' },
        { name: 'severe-aki', label: 'Severe AKI (Cr >3)', type: 'toggle', points: 0, description: 'Prominent renal failure more typical of HUS' },
        { name: 'diarrhea', label: 'Bloody diarrhea prodrome', type: 'toggle', points: 0, description: 'Classic for STEC-HUS (Shiga toxin)' },
        { name: 'pregnancy', label: 'Pregnancy or postpartum', type: 'toggle', points: 0, description: 'Consider HELLP, pregnancy-associated TTP, or atypical HUS' },
        { name: 'neuro', label: 'Neurological symptoms', type: 'toggle', points: 0, description: 'Confusion, headache, seizures, focal deficits' },
        { name: 'plt-severe', label: 'Platelet count <30', type: 'toggle', points: 0, description: 'Severe thrombocytopenia more typical of TTP' },
    ],
    results: [],
    thresholdNote: 'TTP is a clinical diagnosis of exclusion. Send ADAMTS13 but do not delay TPE if TTP is suspected.',
    citations: [
        'George JN, Nester CM. Syndromes of Thrombotic Microangiopathy. NEJM. 2014;371(7):654-666.',
        'Bendapudi PK, et al. Lancet Haematol. 2017;4(4):e157-e164.',
    ],
    computeResult: (values) => {
        const abnormalCoags = values['abnormal-coags'] || 0;
        const severeAKI = values['severe-aki'] || 0;
        const diarrhea = values['diarrhea'] || 0;
        const pregnancy = values['pregnancy'] || 0;
        const neuro = values['neuro'] || 0;
        const pltSevere = values['plt-severe'] || 0;
        let diagnosis = '';
        let description = '';
        let colorVar = '--color-primary';
        // DIC pattern: abnormal coags are the key distinguishing feature
        if (abnormalCoags) {
            diagnosis = 'DIC Most Likely';
            description = `**Pattern suggests DIC**\n\n**Key finding:** Abnormal PT/PTT or low fibrinogen\n\nDIC is characterized by:\n- Consumption coagulopathy (prolonged PT/PTT)\n- Low fibrinogen\n- Elevated D-dimer\n- Thrombocytopenia + MAHA\n\n**TTP/HUS typically have:**\n- Normal PT/PTT\n- Normal fibrinogen\n\n**Next steps:**\n- Identify/treat underlying cause\n- Supportive care\n- FFP/cryo/platelets if bleeding`;
            colorVar = '--color-danger';
        }
        // STEC-HUS pattern: diarrhea + severe AKI
        else if (diarrhea && severeAKI) {
            diagnosis = 'STEC-HUS Most Likely';
            description = `**Pattern suggests Shiga toxin-producing E. coli HUS**\n\n**Key findings:**\n- Bloody diarrhea prodrome\n- Severe renal failure\n\n**Classic triad:**\n- MAHA\n- Thrombocytopenia\n- Acute kidney injury\n\n**Management:**\n- Supportive care (NO antibiotics initially)\n- Dialysis if needed\n- TPE NOT beneficial in typical STEC-HUS\n- Send stool for STEC/Shiga toxin`;
            colorVar = '--color-warning';
        }
        // HELLP pattern: pregnancy with TMA features
        else if (pregnancy && !neuro && !pltSevere) {
            diagnosis = 'Consider HELLP';
            description = `**Pattern suggests HELLP syndrome**\n\n**Key finding:** Pregnancy/postpartum + TMA features\n\n**HELLP criteria:**\n- Hemolysis (LDH >600, schistocytes)\n- Elevated Liver enzymes (AST >70)\n- Low Platelets (<100,000)\n\n**Differentiating HELLP vs pregnancy-associated TTP:**\n- HELLP: resolves with delivery\n- TTP: persists post-delivery, needs TPE\n\n**Next steps:**\n- Expedite delivery (definitive treatment)\n- Monitor for DIC\n- If no improvement post-delivery: consider TTP`;
            colorVar = '--color-warning';
        }
        // TTP pattern: neuro symptoms + severe thrombocytopenia + normal coags
        else if (neuro && pltSevere && !abnormalCoags) {
            diagnosis = 'TTP Most Likely';
            description = `**Pattern strongly suggests TTP**\n\n**Key findings:**\n- Neurological symptoms\n- Severe thrombocytopenia (<30K)\n- Normal coagulation studies\n\n**Classic pentad (rare to see all 5):**\n- MAHA\n- Thrombocytopenia\n- Neurological symptoms\n- Renal dysfunction\n- Fever\n\n**Action:**\n- Do NOT delay TPE for ADAMTS13 results\n- Send ADAMTS13 activity + inhibitor\n- Consider caplacizumab if available\n- Steroids (methylprednisolone 1g/d or prednisone 1mg/kg)\n\n**Do NOT transfuse platelets** unless life-threatening bleeding`;
            colorVar = '--color-danger';
        }
        // Probable TTP: severe thrombocytopenia + neuro OR severe thrombocytopenia alone with normal coags
        else if (pltSevere && !abnormalCoags) {
            diagnosis = 'Probable TTP';
            description = `**Pattern suggests TTP**\n\n**Key finding:** Severe thrombocytopenia with normal coags\n\n**Supporting TTP diagnosis:**\n- Platelet count <30,000 (highly suggestive)\n- Normal PT/PTT and fibrinogen\n- MAHA on smear\n\n**Missing classic features:**\n${!neuro ? '- No neurological symptoms\n' : ''}${!severeAKI ? '- No severe AKI (argues against HUS)\n' : ''}\n**Recommendation:**\n- Calculate PLASMIC score\n- Send ADAMTS13\n- If PLASMIC ≥5: start empiric TPE\n- Steroids (methylprednisolone or prednisone)`;
            colorVar = '--color-warning';
        }
        // Atypical HUS: severe AKI without diarrhea
        else if (severeAKI && !diarrhea && !abnormalCoags) {
            diagnosis = 'Consider Atypical HUS';
            description = `**Pattern suggests atypical HUS (aHUS)**\n\n**Key findings:**\n- Severe renal failure\n- No diarrhea prodrome\n- Normal coagulation\n\n**aHUS features:**\n- Complement-mediated TMA\n- Often triggered by infection, pregnancy, drugs\n- Can occur at any age\n\n**Workup:**\n- ADAMTS13 (to exclude TTP)\n- Complement studies (C3, C4, CH50)\n- Genetic testing if available\n\n**Treatment:**\n- Eculizumab is first-line for aHUS\n- TPE may temporize but not curative\n- Dialysis support as needed`;
            colorVar = '--color-warning';
        }
        // No clear pattern
        else {
            diagnosis = 'TMA - Needs Workup';
            description = `**Thrombotic microangiopathy present, pattern unclear**\n\n**Common TMA workup:**\n1. ADAMTS13 activity + inhibitor\n2. PT/PTT, fibrinogen, D-dimer\n3. LDH, haptoglobin, bilirubin\n4. Peripheral smear for schistocytes\n5. Direct Coombs (rule out autoimmune)\n6. Pregnancy test\n7. HIV, hepatitis panel\n8. Stool for STEC if diarrhea\n\n**Consider PLASMIC score** to risk-stratify for TTP\n\n**If high suspicion for TTP:**\n- Do NOT delay TPE for results\n- Mortality without treatment: ~90%`;
            colorVar = '--color-text-muted';
        }
        return {
            value: diagnosis,
            label: 'Most Likely Diagnosis',
            description,
            colorVar,
        };
    },
};
// =====================================================================
// DIC CALCULATORS
// =====================================================================
export const DIC_ISTH_SCORE_CALCULATOR = {
    id: 'dic-isth-score',
    title: 'ISTH Overt DIC Score',
    subtitle: 'Disseminated Intravascular Coagulation',
    description: 'The ISTH overt DIC score (Taylor 2001, ISTH 2024 update) stratifies patients with a known DIC trigger using platelet count, fibrin marker (D-dimer / FDP), PT prolongation, and fibrinogen. A score \u22655 is compatible with overt DIC.',
    fields: [
        {
            name: 'plt',
            label: 'Platelet count (\u00D7 10\u2079/L)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '>100', points: 0 },
                { label: '50-100', points: 1 },
                { label: '<50', points: 2 },
            ],
        },
        {
            name: 'fibrin-marker',
            label: 'Fibrin marker (D-dimer / FDP)',
            type: 'select',
            points: 0,
            description: 'Compared to upper limit of normal',
            selectOptions: [
                { label: 'No rise', points: 0 },
                { label: 'Moderate rise', points: 2 },
                { label: 'Strong rise', points: 3 },
            ],
        },
        {
            name: 'pt',
            label: 'PT prolongation',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<3 seconds', points: 0 },
                { label: '3-6 seconds', points: 1 },
                { label: '>6 seconds', points: 2 },
            ],
        },
        {
            name: 'fibrinogen',
            label: 'Fibrinogen (g/L)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '\u22651 g/L', points: 0 },
                { label: '<1 g/L', points: 1 },
            ],
        },
    ],
    results: [
        { min: -Infinity, max: 5, label: 'Not Overt DIC', risk: 'Score <5', mortality: 'Suggests non-overt DIC \u2014 repeat scoring in 1-2 days; treat trigger', colorVar: '--color-primary' },
        { min: 5, max: Infinity, label: 'Overt DIC', risk: 'Score \u22655', mortality: 'Compatible with overt DIC \u2014 repeat daily for trend; sens 91%, spec 97%', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score \u22655 = compatible with overt DIC. Each 1-point increase associated with 25% mortality increment. ISTH 2024 emphasizes serial scoring \u2014 trends matter more than single values.',
    citations: [
        'Taylor FB, Toh CH, Hoots WK, Wada H, Levi M; ISTH SSC. Towards definition, clinical and laboratory criteria, and a scoring system for disseminated intravascular coagulation. Thromb Haemost. 2001;86(5):1327-1330.',
        'Iba T, Levi M, Thachil J, et al. ISTH 2024 update on the diagnosis and management of disseminated intravascular coagulation. J Thromb Haemost. 2024;22(7):1849-1860.',
    ],
};
export const DIC_JAAM_SCORE_CALCULATOR = {
    id: 'dic-jaam-score',
    title: 'JAAM DIC Score',
    subtitle: 'Japanese Association for Acute Medicine criteria',
    description: 'The JAAM DIC score is more sensitive than the ISTH score for sepsis-associated DIC, especially early in the course. A score \u22654 is diagnostic of JAAM-DIC and correlates with 28-day mortality.',
    fields: [
        {
            name: 'sirs',
            label: 'SIRS criteria \u22653',
            type: 'toggle',
            points: 1,
            description: 'Temperature, heart rate, respiratory rate, WBC count abnormalities',
        },
        {
            name: 'plt',
            label: 'Platelet count',
            type: 'select',
            points: 0,
            description: 'Choose by absolute value or percent decrease',
            selectOptions: [
                { label: '\u2265120 \u00D7 10\u2079/L (no significant drop)', points: 0 },
                { label: '80-120 \u00D7 10\u2079/L OR >30% decrease in 24h', points: 1 },
                { label: '<80 \u00D7 10\u2079/L OR >50% decrease in 24h', points: 3 },
            ],
        },
        {
            name: 'pt-ratio',
            label: 'PT ratio',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<1.2', points: 0 },
                { label: '\u22651.2', points: 1 },
            ],
        },
        {
            name: 'fdp',
            label: 'FDP (\u00B5g/mL)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<10', points: 0 },
                { label: '10-25', points: 1 },
                { label: '\u226525', points: 3 },
            ],
        },
    ],
    results: [
        { min: -Infinity, max: 4, label: 'Not JAAM-DIC', risk: 'Score <4', mortality: 'Below JAAM-DIC threshold \u2014 monitor trends, repeat in 12-24h', colorVar: '--color-primary' },
        { min: 4, max: Infinity, label: 'JAAM-DIC', risk: 'Score \u22654', mortality: 'JAAM-DIC \u2014 strong correlation with 28-day mortality in septic shock', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score \u22654 = JAAM-DIC. More sensitive than ISTH for early sepsis-associated DIC. Best used alongside SIC scoring in critical care.',
    citations: [
        'Gando S, Iba T, Eguchi Y, et al. A multicenter, prospective validation of disseminated intravascular coagulation diagnostic criteria for critically ill patients: comparing current criteria. Crit Care Med. 2006;34(3):625-631.',
        'Iba T, Levi M, Thachil J, et al. ISTH 2024 update on DIC. J Thromb Haemost. 2024;22(7):1849-1860.',
    ],
};
export const DIC_SIC_SCORE_CALCULATOR = {
    id: 'dic-sic-score',
    title: 'SIC Score',
    subtitle: 'Sepsis-Induced Coagulopathy (Iba 2017)',
    description: 'The Sepsis-Induced Coagulopathy (SIC) score is a simpler, earlier predictor than ISTH or JAAM. It identifies septic patients at risk of progressing to overt DIC and may identify candidates for anticoagulation trials. A score \u22654 with platelet+INR subscore \u22653 defines SIC.',
    fields: [
        {
            name: 'plt',
            label: 'Platelet count (\u00D7 10\u2079/L)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '\u2265150', points: 0 },
                { label: '100-150', points: 1 },
                { label: '<100', points: 2 },
            ],
        },
        {
            name: 'inr',
            label: 'INR',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '\u22641.2', points: 0 },
                { label: '1.2-1.4', points: 1 },
                { label: '>1.4', points: 2 },
            ],
        },
        {
            name: 'sofa',
            label: 'Total SOFA (resp + CV + hep + renal, max 12)',
            type: 'select',
            points: 0,
            description: 'Sum of respiratory, cardiovascular, hepatic, and renal SOFA components only',
            selectOptions: [
                { label: '0', points: 0 },
                { label: '1', points: 1 },
                { label: '\u22652', points: 2 },
            ],
        },
    ],
    results: [
        { min: -Infinity, max: 4, label: 'Not SIC', risk: 'Score <4', mortality: 'Below SIC threshold \u2014 monitor sepsis closely; repeat in 12-24h', colorVar: '--color-primary' },
        { min: 4, max: Infinity, label: 'SIC', risk: 'Score \u22654', mortality: 'Sepsis-induced coagulopathy \u2014 predicts progression to overt DIC; candidate for anticoagulation trials', colorVar: '--color-warning' },
    ],
    thresholdNote: 'SIC = score \u22654 with platelet + INR subscore \u22653. ISTH 2024 endorses two-step approach: SIC first \u2192 if positive, ISTH score next.',
    citations: [
        'Iba T, Nisio MD, Levy JH, Kitamura N, Thachil J. New criteria for sepsis-induced coagulopathy following the revised sepsis definition. J Thromb Haemost. 2017;15(3):518-526.',
        'Iba T, Levi M, Thachil J, et al. ISTH 2024 update on DIC. J Thromb Haemost. 2024;22(7):1849-1860.',
    ],
};
// =====================================================================
// COAGULATION CASCADE CALCULATORS
// =====================================================================
export const COAG_PATTERN_DECODER_CALCULATOR = {
    id: 'coag-pattern-decoder',
    title: 'Coag Pattern Decoder',
    subtitle: 'PT / PTT / platelets / fibrinogen \u2192 differential',
    description: 'Decodes a coagulation panel into a likely pattern by combining PT, PTT, platelet count, and fibrinogen flags. Use as a starting differential, not a final diagnosis. Always interpret in clinical context.',
    fields: [
        {
            name: 'pt-prolonged',
            label: 'PT prolonged',
            type: 'toggle',
            points: 1,
            description: 'INR > 1.2 or PT above lab reference',
        },
        {
            name: 'ptt-prolonged',
            label: 'PTT prolonged',
            type: 'toggle',
            points: 2,
            description: 'aPTT above lab reference',
        },
        {
            name: 'plt-low',
            label: 'Platelets <100 \u00D7 10\u2079/L',
            type: 'toggle',
            points: 4,
        },
        {
            name: 'fibrinogen-low',
            label: 'Fibrinogen <200 mg/dL',
            type: 'toggle',
            points: 8,
            description: 'In pregnancy use <300 mg/dL threshold',
        },
    ],
    results: [
        { min: 0, max: 1, label: 'Normal panel', risk: 'No abnormality flagged', mortality: 'No coagulopathy by panel \u2014 if bleeding, consider VWD, qualitative platelet defect, or vascular lesion (lab insensitive)', colorVar: '--color-success' },
        { min: 1, max: 2, label: 'Isolated PT', risk: 'PT only', mortality: 'Suspect early warfarin / vitamin K deficiency / mild liver disease / FVII deficiency', colorVar: '--color-warning' },
        { min: 2, max: 3, label: 'Isolated PTT', risk: 'PTT only', mortality: 'Suspect heparin, lupus AC, FVIII/IX/XI/XII deficiency or inhibitor \u2014 mixing study next', colorVar: '--color-warning' },
        { min: 3, max: 4, label: 'PT + PTT prolonged', risk: 'Both extrinsic & intrinsic', mortality: 'Suspect liver disease, vitamin K deficiency (advanced), DIC, supratherapeutic warfarin, common-pathway factor deficiency', colorVar: '--color-warning' },
        { min: 4, max: 5, label: 'Isolated thrombocytopenia', risk: 'Platelets only', mortality: 'Suspect ITP, drug-induced, sepsis, HIT, or splenic sequestration', colorVar: '--color-warning' },
        { min: 5, max: 8, label: 'Thrombocytopenia + coagulopathy', risk: 'PLT low + PT and/or PTT up', mortality: 'Suspect DIC, TTP/HUS, severe liver disease, or massive bleeding \u2014 check D-dimer, schistocytes, fibrinogen', colorVar: '--color-danger' },
        { min: 8, max: Infinity, label: 'Pan-coagulopathy with low fibrinogen', risk: 'Fibrinogen consumption pattern', mortality: 'Suspect overt DIC, severe liver failure, or hyperfibrinolysis \u2014 ISTH/SIC scoring + fibrinogen replacement', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Pattern is suggestive only. Mixing study, factor levels, D-dimer, and viscoelastic testing refine the diagnosis. Pregnancy and pediatrics use age-specific reference ranges.',
    citations: [
        'Hoffman M, Monroe DM. A cell-based model of hemostasis. Thromb Haemost. 2001;85(6):958-965.',
        'Levi M, Toh CH, Thachil J, Watson HG. Guidelines for the diagnosis and management of disseminated intravascular coagulation. Br J Haematol. 2009;145(1):24-33.',
    ],
};
export const COAG_MIXING_STUDY_CALCULATOR = {
    id: 'coag-mixing-study',
    title: 'Mixing Study Interpreter',
    subtitle: 'Factor deficiency vs inhibitor',
    description: 'A 1:1 mix of patient plasma with normal plasma should correct a factor deficiency to within ~10% of normal range. Failure to correct (or correction that fails after 1-2 hour incubation) suggests an inhibitor. Use this tool to interpret immediate and incubated mixing study results.',
    fields: [
        {
            name: 'immediate-correction',
            label: 'Immediate mix corrects PTT',
            type: 'toggle',
            points: 4,
            description: 'PTT after immediate 1:1 mix falls into normal range or within ~10% of normal',
        },
        {
            name: 'incubated-correction',
            label: 'After 1-2h incubation: still corrected',
            type: 'toggle',
            points: 2,
            description: 'Stays corrected after 37\u00B0C incubation (no time-dependent inhibitor)',
        },
        {
            name: 'lupus-screen-positive',
            label: 'Lupus AC screen positive (DRVVT or hex-phase)',
            type: 'toggle',
            points: 1,
        },
    ],
    results: [
        { min: 0, max: 1, label: 'Inhibitor pattern', risk: 'No correction at any step', mortality: 'Specific factor inhibitor (acquired hemophilia A) or strong lupus anticoagulant \u2014 send factor levels and Bethesda titer; hematology consult', colorVar: '--color-danger' },
        { min: 1, max: 2, label: 'Lupus anticoagulant', risk: 'Phospholipid-dependent inhibitor', mortality: 'Lupus AC pattern \u2014 confirm with DRVVT mix and confirmatory phospholipid; thrombosis (not bleeding) risk; APS workup if persistent', colorVar: '--color-warning' },
        { min: 2, max: 4, label: 'Time-dependent inhibitor', risk: 'Corrects immediate, fails after incubation', mortality: 'Classic for FVIII inhibitor / acquired hemophilia A \u2014 send FVIII level and Bethesda; bleeding risk high', colorVar: '--color-danger' },
        { min: 4, max: 6, label: 'Factor deficiency', risk: 'Corrects immediate and after incubation', mortality: 'Factor deficiency pattern \u2014 send specific factor levels (VIII, IX, XI, XII)', colorVar: '--color-success' },
        { min: 6, max: Infinity, label: 'Factor deficiency (LAC excluded)', risk: 'Corrects fully, lupus AC negative', mortality: 'Factor deficiency confirmed; lupus anticoagulant excluded \u2014 proceed to specific factor assays', colorVar: '--color-success' },
    ],
    thresholdNote: 'Always pair with specific factor levels and Bethesda titer when an inhibitor is suspected. A factor that "looks low" by activity can reflect either deficiency or inhibitor presence \u2014 the mixing study tells you which.',
    citations: [
        'Kershaw G, Orellana D. Mixing tests: diagnostic aides in the investigation of prolonged prothrombin and activated partial thromboplastin times. Semin Thromb Hemost. 2013;39(3):283-290.',
        'Tripodi A, Chantarangkul V. The clinical importance of measurements of prothrombin time, activated partial thromboplastin time, and platelet count. Best Pract Res Clin Haematol. 2009;22(1):21-30.',
    ],
};
export const COAG_DOAC_REVERSAL_CALCULATOR = {
    id: 'coag-doac-reversal',
    title: 'DOAC Reversal Selector',
    subtitle: 'Agent + bleed severity \u2192 reversal plan',
    description: 'Selects the indicated reversal strategy for a patient on a direct oral anticoagulant based on agent class, time since last dose, bleed severity, and product availability. Always confirm dose and contraindications before administration; this tool is decision support only.',
    fields: [
        {
            name: 'agent-class',
            label: 'DOAC class',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Dabigatran (direct thrombin)', points: 4 },
                { label: 'Apixaban / rivaroxaban / edoxaban (anti-Xa)', points: 2 },
                { label: 'Unknown / mixed', points: 1 },
            ],
        },
        {
            name: 'last-dose-recent',
            label: 'Last dose within prior 24 hours',
            type: 'toggle',
            points: 1,
            description: 'Drug level likely clinically significant',
        },
        {
            name: 'bleed-severity',
            label: 'Bleed severity',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Minor / moderate \u2014 no transfusion', points: 0 },
                { label: 'Major \u2014 transfusion / hemodynamic concern', points: 2 },
                { label: 'Life-threatening \u2014 critical site (ICH, retroperitoneal, airway)', points: 4 },
            ],
        },
    ],
    results: [
        { min: 0, max: 2, label: 'Hold drug + supportive care', risk: 'Minor bleed, agent unknown or remote dose', mortality: 'Hold DOAC, mechanical hemostasis, monitor; specific reversal not indicated', colorVar: '--color-success' },
        { min: 2, max: 4, label: 'Hold + targeted hemostasis', risk: 'Apixaban/Xa class, minor-moderate bleed', mortality: 'Hold DOAC, supportive measures, charcoal if <2h ingestion; reserve specific reversal for major bleed', colorVar: '--color-warning' },
        { min: 4, max: 6, label: '4F-PCC for Xa inhibitor (andexanet no longer marketed in US)', risk: 'Apixaban / rivaroxaban / edoxaban with major bleed', mortality: 'First-line in the US (off-label for DOACs): 4F-PCC 25-50 units/kg IV bolus; higher end (50 units/kg) for life-threatening or intracranial bleeding; maximum and repeat dosing per institutional protocol. Andexanet alfa is no longer marketed in the US (sales ended 12/22/2025); where available outside the US, dose by drug + timing. ANNEXA-I 2024 showed better hemostasis with more thrombotic events.', colorVar: '--color-danger' },
        { min: 6, max: 8, label: 'Idarucizumab for dabigatran', risk: 'Dabigatran with major or life-threatening bleed', mortality: 'Idarucizumab 5 g IV (two 2.5 g vials, no more than 15 min apart). Confirms reversal within minutes; redose if bleeding recurs and dabigatran detectable.', colorVar: '--color-danger' },
        { min: 8, max: Infinity, label: 'Specific antidote + multimodal hemostasis', risk: 'Life-threatening bleed, recent DOAC dose', mortality: 'Specific antidote (idarucizumab; andexanet alfa not marketed in the US) + TXA + targeted blood product replacement + source control. Hematology + surgical consultation.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Where andexanet is available outside the US it shortens anti-Xa activity but has not consistently reduced mortality and increases thrombotic events \u2014 weigh risk in non-ICH bleeds. Idarucizumab is dabigatran-specific. 4F-PCC is the US option for Xa inhibitors.',
    citations: [
        'Connolly SJ, Sharma M, Cohen AT, et al. Andexanet for factor Xa inhibitor-associated acute intracerebral hemorrhage (ANNEXA-I). N Engl J Med. 2024;390:1745-1755.',
        'Pollack CV Jr, Reilly PA, Eikelboom J, et al. Idarucizumab for dabigatran reversal (RE-VERSE AD). N Engl J Med. 2017;377(5):431-441.',
        'Cuker A, Burnett A, Triller D, et al. Reversal of direct oral anticoagulants: guidance from the Anticoagulation Forum. Am J Hematol. 2019;94(6):697-709.',
        'N Engl J Med 2026. Antidotes for Anticoagulation Reversal. doi:10.1056/NEJMra2506021',
    ],
};
// -------------------------------------------------------------------
// Oncological Emergencies — MASCC, Corrected Calcium, ECOG, TLS Cairo-Bishop, CRS, ICE/ICANS, MSCC, HyperCa Severity
// -------------------------------------------------------------------
export const TLS_CAIRO_BISHOP_CALCULATOR = {
    id: 'tls-cairo-bishop',
    title: 'TLS Risk — Cairo-Bishop',
    subtitle: 'Tumor Lysis Syndrome Classification',
    description: 'Cairo-Bishop classification of laboratory and clinical tumor lysis syndrome (TLS). Lab TLS = \u22652 metabolic abnormalities within 3 days before to 7 days after cytotoxic therapy. Clinical TLS = lab TLS + at least one organ involvement (renal, cardiac, neuro). Drives IVF + rasburicase decisions and ICU triage.',
    fields: [
        { name: 'urate', label: 'Uric Acid \u22658 mg/dL OR \u226525% rise from baseline', type: 'toggle', points: 1 },
        { name: 'k', label: 'Potassium \u22656 mEq/L OR \u226525% rise from baseline', type: 'toggle', points: 1 },
        { name: 'phos', label: 'Phosphate \u22654.5 mg/dL (adult) / \u22656.5 (peds) OR \u226525% rise', type: 'toggle', points: 1 },
        { name: 'ca', label: 'Calcium \u22647 mg/dL (corrected) OR \u226525% drop from baseline', type: 'toggle', points: 1 },
        { name: 'cr', label: 'Creatinine \u22651.5\u00d7 ULN (clinical TLS criterion)', type: 'toggle', points: 0 },
        { name: 'arrhythmia', label: 'Cardiac arrhythmia or sudden death (clinical TLS)', type: 'toggle', points: 0 },
        { name: 'seizure', label: 'Seizure (clinical TLS)', type: 'toggle', points: 0 },
        { name: 'highrisk-tumor', label: 'High-risk tumor (Burkitt, T-ALL >100k, bulky NHL, AML >50k, CLL on venetoclax)', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Lab TLS = \u22652 metabolic criteria. Clinical TLS = lab TLS + \u22651 organ criterion (Cr/arrhythmia/seizure). Treatment: NS 2-3 L/m\u00b2/day (UOP >100 mL/hr), rasburicase 0.2 mg/kg if urate >8 (CHECK G6PD first, contraindicated in G6PD def + pregnancy), allopurinol 300 mg PO daily for low-risk prophylaxis. AVOID urine alkalinization (causes Ca-phos precipitation). RRT for K >6.5 refractory, PO4 >10, volume overload, uremia. Disposition: clinical TLS \u2192 ICU; high-risk lab TLS \u2192 ICU; stable lab TLS \u2192 telemetry.',
    citations: [
        'Cairo MS, Bishop M. Tumour lysis syndrome: new therapeutic strategies and classification. Br J Haematol. 2004;127(1):3-11.',
        'Coiffier B, et al. Guidelines for the Management of Pediatric and Adult Tumor Lysis Syndrome. J Clin Oncol. 2008;26(16):2767-2778.',
        'Howard SC, Jones DP, Pui CH. The Tumor Lysis Syndrome. N Engl J Med. 2011;364(19):1844-1854.',
        'NCCN Clinical Practice Guidelines: Hematopoietic Growth Factors / Supportive Care. v2.2024.',
    ],
    computeResult: (values) => {
        const urate = !!values['urate'];
        const k = !!values['k'];
        const phos = !!values['phos'];
        const ca = !!values['ca'];
        const cr = !!values['cr'];
        const arr = !!values['arrhythmia'];
        const sz = !!values['seizure'];
        const hr = !!values['highrisk-tumor'];
        const labCount = [urate, k, phos, ca].filter(Boolean).length;
        const clinical = cr || arr || sz;
        let label;
        let colorVar;
        let interp;
        let value;
        if (labCount >= 2 && clinical) {
            label = 'Clinical TLS';
            colorVar = '--color-danger';
            value = `${labCount} lab + organ`;
            interp = '**ICU admission.** Aggressive NS 2-3 L/m\u00b2/day (UOP >100 mL/hr) + rasburicase 0.2 mg/kg IV (check G6PD if time allows). Treat hyperK per protocol. Nephrology consult for RRT decision. Continuous cardiac monitoring. q4-6h electrolytes.';
        }
        else if (labCount >= 2) {
            label = 'Laboratory TLS';
            colorVar = hr ? '--color-danger' : '--color-warning';
            value = `${labCount} lab criteria`;
            interp = `**${hr ? 'ICU' : 'Telemetry'} admission.** Aggressive NS 2-3 L/m\u00b2/day (UOP >100 mL/hr). Rasburicase 0.2 mg/kg IV if urate >8 OR allopurinol 300 mg PO daily if low-risk. q4-6h electrolytes. Strict I/O. Nephrology if Cr trending up.${hr ? ' High-risk tumor \u2192 ICU level monitoring.' : ''}`;
        }
        else if (labCount === 1 || hr) {
            label = 'TLS Risk \u2014 Prophylaxis Indicated';
            colorVar = '--color-warning';
            value = `${labCount} lab + ${hr ? 'high-risk tumor' : 'no high-risk tumor'}`;
            interp = 'Does not meet Cairo-Bishop lab TLS yet. Start prophylaxis: IV hydration NS 2-3 L/m\u00b2/day, allopurinol 300 mg PO daily (or rasburicase if very high risk like Burkitt with bulk). q6-12h electrolytes. Telemetry monitoring.';
        }
        else {
            label = 'No TLS';
            colorVar = '--color-primary';
            value = '0 criteria';
            interp = 'No Cairo-Bishop criteria met. Reassess if cytotoxic therapy planned within 7 days, especially for high-risk hematologic malignancy.';
        }
        return { value, label, description: `**Lab criteria met:** ${labCount}/4 (urate / K / PO4 / Ca)\n\n**Organ involvement:** ${clinical ? 'YES (' + [cr && 'Cr', arr && 'arrhythmia', sz && 'seizure'].filter(Boolean).join(', ') + ')' : 'No'}\n\n**High-risk tumor:** ${hr ? 'YES' : 'No'}\n\n**INTERPRETATION:** ${interp}`, colorVar };
    },
};
export const HYPERCA_SEVERITY_CALCULATOR = {
    id: 'hyperca-severity',
    title: 'Hypercalcemia Severity \u2014 Onc',
    subtitle: 'Severity Grading + Treatment Trigger',
    description: 'Combines corrected calcium (or ionized Ca if available), symptom burden, and ECG findings to grade hypercalcemia of malignancy and trigger the appropriate treatment bundle (IVF + calcitonin + bisphosphonate vs denosumab vs HD).',
    fields: [
        { name: 'use-ionized', label: 'Use Ionized Ca (gold standard)', type: 'toggle', points: 0, description: 'If checked, enter ionized Ca below; otherwise enter total Ca + albumin' },
        { name: 'ionized-ca', label: 'Ionized Calcium (mg/dL)', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL', description: 'Normal 4.5\u20135.3' },
        { name: 'total-ca', label: 'Total Calcium (mg/dL)', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL' },
        { name: 'albumin', label: 'Serum Albumin (g/dL)', type: 'number', points: 0, valueIsPoints: true, unit: 'g/dL' },
        { name: 'symptoms', label: 'Symptomatic (AMS, lethargy, severe N/V, dehydration, arrhythmia)', type: 'toggle', points: 0 },
        { name: 'ecg-changes', label: 'ECG changes (short QT, J wave, AV block)', type: 'toggle', points: 0 },
        { name: 'crcl-low', label: 'CrCl <30 mL/min', type: 'toggle', points: 0, description: 'Affects bisphosphonate vs denosumab choice' },
    ],
    results: [],
    thresholdNote: 'Mild (<12, asymp): PO hydration, treat cause. Moderate (12-14): NS 200-300 mL/hr + calcitonin + zoledronic acid. Severe (>14 OR symptomatic OR ECG changes): same bundle + ICU/tele. CrCl <30: denosumab 120 mg SC instead of bisphosphonate. Refractory or Ca >18: hemodialysis. Vit-D mediated (lymphoma/myeloma/granulomatous): add prednisone 40-60 mg PO. AVOID loop diuretics unless volume overload develops.',
    citations: [
        'Stewart AF. Hypercalcemia Associated with Cancer. N Engl J Med. 2005;352(4):373-379.',
        'Goldner W. Cancer-Related Hypercalcemia. J Oncol Pract. 2016;12(5):426-432.',
        'NCCN Clinical Practice Guidelines: Hypercalcemia of Malignancy. v2.2024.',
    ],
    computeResult: (values) => {
        const useIonized = !!values['use-ionized'];
        const symptoms = !!values['symptoms'];
        const ecg = !!values['ecg-changes'];
        const renal = !!values['crcl-low'];
        let effectiveCa;
        let basis;
        if (useIonized) {
            const ica = values['ionized-ca'] || 0;
            if (ica <= 0)
                return { value: '--', label: 'Enter ionized Ca', description: 'Enter ionized calcium value.', colorVar: '--color-text-muted' };
            // Approximate total-Ca equivalent: ionized * 2 (rough mapping for severity grading)
            effectiveCa = Math.round(ica * 2 * 10) / 10;
            basis = `Ionized Ca ${ica} mg/dL (approx total-equivalent ${effectiveCa})`;
        }
        else {
            const ca = values['total-ca'] || 0;
            const alb = values['albumin'] || 4.0;
            if (ca <= 0)
                return { value: '--', label: 'Enter Ca + albumin', description: 'Enter total calcium and albumin.', colorVar: '--color-text-muted' };
            effectiveCa = Math.round((ca + 0.8 * (4.0 - alb)) * 10) / 10;
            basis = `Total ${ca} + albumin ${alb} \u2192 corrected ${effectiveCa} mg/dL`;
        }
        let severity;
        let colorVar;
        let action;
        const sevByLab = effectiveCa > 14 ? 'Severe' : effectiveCa > 12 ? 'Moderate' : effectiveCa > 10.5 ? 'Mild' : 'Normal';
        severity = (sevByLab === 'Mild' && (symptoms || ecg)) ? 'Moderate-Severe' : (sevByLab === 'Moderate' && (symptoms || ecg)) ? 'Severe' : sevByLab;
        if (severity === 'Normal') {
            colorVar = '--color-primary';
            action = 'No hypercalcemia. Reassess clinical context.';
        }
        else if (severity === 'Mild') {
            colorVar = '--color-warning';
            action = 'PO hydration 3-4 L/day. Stop thiazides, Ca, vit-D supplements. Mobilize. Outpatient onc + endo follow-up within 1 week. Repeat Ca in 24-48h.';
        }
        else if (severity === 'Moderate' || severity === 'Moderate-Severe') {
            colorVar = '--color-warning';
            action = `**Admit telemetry/stepdown.** NS 200-300 mL/hr (goal UOP >100). Calcitonin 4 IU/kg SC q12h (rapid bridge). ${renal ? 'Denosumab 120 mg SC (CrCl <30)' : 'Zoledronic acid 4 mg IV over 15-30 min'}. Recheck Ca q6-12h. Avoid loop diuretics unless overload.`;
        }
        else {
            colorVar = '--color-danger';
            action = `**ICU admission.** NS 200-300 mL/hr aggressive. Calcitonin 4 IU/kg SC q12h. ${renal ? 'Denosumab 120 mg SC' : 'Zoledronic acid 4 mg IV'}. Continuous cardiac monitor. ${effectiveCa > 18 ? 'Hemodialysis indicated.' : ''} Add prednisone 40-60 mg PO if vit-D-mediated (lymphoma, myeloma, granulomatous). Endo + onc consult.`;
        }
        return { value: `${effectiveCa} mg/dL`, label: severity, description: `**Basis:** ${basis}\n\n**Symptoms:** ${symptoms ? 'YES' : 'No'} | **ECG changes:** ${ecg ? 'YES' : 'No'} | **CrCl <30:** ${renal ? 'YES' : 'No'}\n\n**SEVERITY:** ${severity}\n\n**ACTION:** ${action}`, colorVar };
    },
};
export const CRS_GRADE_CALCULATOR = {
    id: 'crs-grade',
    title: 'CRS Grading \u2014 ASTCT 2019',
    subtitle: 'Cytokine Release Syndrome (CAR-T / Bispecific)',
    description: 'ASTCT consensus grading for cytokine release syndrome (CRS) following CAR-T cells, bispecific antibodies (blinatumomab, mosunetuzumab, teclistamab, talquetamab), or other immune-effector therapies. Grade drives tocilizumab and steroid escalation. Fever \u226538.0\u00b0C is required for any CRS grade.',
    fields: [
        { name: 'fever', label: 'Fever \u226538.0\u00b0C (required for any CRS grade)', type: 'toggle', points: 0 },
        { name: 'hypotension', label: 'Hypotension', type: 'select', points: 0, description: 'Severity of BP support', selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Responsive to IV fluids alone', points: 1 },
                { label: 'Requires single low-dose vasopressor', points: 2 },
                { label: 'Requires multiple OR high-dose vasopressors', points: 3 },
            ] },
        { name: 'hypoxia', label: 'Hypoxia', type: 'select', points: 0, description: 'O2 requirement', selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Low-flow nasal cannula (\u22646 L/min) or blow-by', points: 1 },
                { label: 'High-flow NC, face mask, NRB, or Venturi mask', points: 2 },
                { label: 'Positive pressure (CPAP/BiPAP/intubation)', points: 3 },
            ] },
    ],
    results: [],
    thresholdNote: 'ASTCT 2019: Grade 1 = fever only. Grade 2 = fever + (low-flow O2 OR fluid-responsive hypotension). Grade 3 = fever + (high-flow/NRB OR single-pressor hypotension). Grade 4 = fever + (positive pressure OR multiple pressors). Tocilizumab 8 mg/kg IV (max 800 mg) for Grade 2+. Add dexamethasone 10 mg IV q6h (or methylpred 1 mg/kg q12h) for Grade 3+. ICU for Grade 3+. Always rule out concurrent infection (cultures, broad-spectrum abx empiric).',
    citations: [
        'Lee DW, et al. ASTCT Consensus Grading for Cytokine Release Syndrome and Neurologic Toxicity Associated with Immune Effector Cells. Biol Blood Marrow Transplant. 2019;25(4):625-638.',
        'NCCN Clinical Practice Guidelines: Management of Immunotherapy-Related Toxicities. v1.2024.',
        'Santomasso BD, et al. Management of Immune-Related Adverse Events in Patients Treated With Chimeric Antigen Receptor T-Cell Therapy: ASCO Guideline. J Clin Oncol. 2021;39(35):3978-3992.',
    ],
    computeResult: (values) => {
        const fever = !!values['fever'];
        const bp = Number(values['hypotension'] || 0);
        const o2 = Number(values['hypoxia'] || 0);
        if (!fever)
            return { value: 'No CRS', label: 'Fever required', description: 'CRS by definition requires fever \u226538.0\u00b0C. Without fever the grading does not apply. If patient was previously febrile but defervesced on antipyretics or tocilizumab, use the highest preceding grade.', colorVar: '--color-text-muted' };
        const grade = Math.max(1, bp, o2);
        let label;
        let colorVar;
        let mgmt;
        if (grade === 1) {
            label = 'CRS Grade 1';
            colorVar = '--color-warning';
            mgmt = 'Supportive care: antipyretics (acetaminophen), IV fluids PRN. Pan-culture (blood, urine, CXR), broad-spectrum antibiotics empirically (febrile + immunosuppressed). Telemetry. Consider tocilizumab if fever persists >3 days or recurs.';
        }
        else if (grade === 2) {
            label = 'CRS Grade 2';
            colorVar = '--color-warning';
            mgmt = '**Tocilizumab 8 mg/kg IV (max 800 mg)**, may repeat q8h up to 3 doses in 24h. IVF for hypotension; supplemental O2 PRN. Pan-culture + empiric broad-spectrum abx. Step-down or ICU level care. Consider dexamethasone 10 mg IV if no response to tocilizumab in 24h.';
        }
        else if (grade === 3) {
            label = 'CRS Grade 3';
            colorVar = '--color-danger';
            mgmt = '**ICU admission.** Tocilizumab 8 mg/kg IV (max 800 mg) + **Dexamethasone 10 mg IV q6h** (or methylprednisolone 1 mg/kg IV q12h). Vasopressor for hypotension. High-flow O2/NRB. Pan-culture + broad-spectrum abx. Echocardiogram, troponin, BNP. Cardiology consult for new dysfunction.';
        }
        else {
            label = 'CRS Grade 4 \u2014 Life-Threatening';
            colorVar = '--color-danger';
            mgmt = '**ICU.** Tocilizumab 8 mg/kg IV (max 800 mg) + **Methylprednisolone 1000 mg IV daily** (high-dose pulse) \u00d7 3 days, then taper. Multiple vasopressors, mechanical ventilation as needed. Anakinra 100 mg SC daily as add-on if refractory (off-label for tocilizumab-refractory CRS). Pan-culture + abx. ECMO consult if cardiogenic shock.';
        }
        return { value: `Grade ${grade}`, label, description: `**Fever:** YES (\u226538.0\u00b0C)\n**Hypotension:** ${['None', 'Fluid-responsive', 'Single low-dose pressor', 'Multiple/high-dose pressors'][bp]}\n**Hypoxia:** ${['None', 'Low-flow O2', 'High-flow/NRB', 'Positive pressure'][o2]}\n\n**ASTCT GRADE: ${grade}**\n\n**MANAGEMENT:** ${mgmt}\n\n**Always:** Rule out concurrent sepsis (CRS and infection look identical \u2014 treat both).`, colorVar };
    },
};
export const ICE_ICANS_CALCULATOR = {
    id: 'ice-icans',
    title: 'ICE Score \u2014 ICANS Grading',
    subtitle: 'Immune Effector Cell Encephalopathy',
    description: 'ICE (Immune Effector Cell-associated Encephalopathy) score plus ASTCT 2019 ICANS grade. The 10-point ICE score replaced CARTOX-10 in adults. Drives steroid escalation (dexamethasone vs high-dose methylpred) and seizure prophylaxis (levetiracetam). Tocilizumab does NOT cross the BBB and does NOT treat ICANS.',
    fields: [
        { name: 'orient-year', label: 'Orientation: Year (1 pt)', type: 'toggle', points: 1 },
        { name: 'orient-month', label: 'Orientation: Month (1 pt)', type: 'toggle', points: 1 },
        { name: 'orient-city', label: 'Orientation: City (1 pt)', type: 'toggle', points: 1 },
        { name: 'orient-hospital', label: 'Orientation: Hospital (1 pt)', type: 'toggle', points: 1 },
        { name: 'name-objects', label: 'Naming: 3 objects (e.g., point to clock, pen, button) \u2014 1 pt each (3 pts)', type: 'select', points: 0, selectOptions: [
                { label: '0 of 3', points: 0 }, { label: '1 of 3', points: 1 }, { label: '2 of 3', points: 2 }, { label: '3 of 3', points: 3 },
            ] },
        { name: 'follow-commands', label: 'Following commands (e.g., "show me 2 fingers", "close eyes & stick out tongue") (1 pt)', type: 'toggle', points: 1 },
        { name: 'writing', label: 'Writing: ability to write a standard sentence (1 pt)', type: 'toggle', points: 1 },
        { name: 'attention', label: 'Attention: count backward from 100 by 10 (1 pt)', type: 'toggle', points: 1 },
        { name: 'depressed-loc', label: 'Depressed level of consciousness (awakens to voice / tactile / unarousable)', type: 'select', points: 0, description: 'Adds to grading regardless of ICE score', selectOptions: [
                { label: 'Awake spontaneously', points: 0 },
                { label: 'Awakens to voice', points: 1 },
                { label: 'Awakens to tactile only', points: 2 },
                { label: 'Unarousable', points: 3 },
            ] },
        { name: 'seizure', label: 'Seizure (clinical or EEG)', type: 'toggle', points: 0 },
        { name: 'motor-weakness', label: 'Motor weakness (focal or generalized)', type: 'toggle', points: 0 },
        { name: 'cerebral-edema', label: 'Cerebral edema on imaging or papilledema', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'ICE 10 = no ICANS. ICE 7-9 = Grade 1. ICE 3-6 = Grade 2. ICE 0-2 OR awakens-to-voice OR non-life-threatening seizure = Grade 3. ICE 0 unarousable / refractory seizure / motor weakness / cerebral edema = Grade 4. Treatment: Grade 1 = supportive + EEG + MRI brain. Grade 2+ = dexamethasone 10 mg IV q6h. Grade 3+ = ICU + dexamethasone (or methylpred). Grade 4 = ICU + methylprednisolone 1g IV daily \u00d7 3 + neurosurgery if edema. Levetiracetam 750 mg IV BID for prophylaxis once Grade 2+. Tocilizumab does NOT cross BBB \u2014 use steroids for ICANS (use tocilizumab only if concurrent CRS).',
    citations: [
        'Lee DW, et al. ASTCT Consensus Grading for Cytokine Release Syndrome and Neurologic Toxicity. Biol Blood Marrow Transplant. 2019;25(4):625-638.',
        'Neelapu SS, et al. Chimeric antigen receptor T-cell therapy \u2014 assessment and management of toxicities. Nat Rev Clin Oncol. 2018;15(1):47-62.',
        'Santomasso BD, et al. ASCO Guideline: Management of Immune-Related Adverse Events in CAR-T. J Clin Oncol. 2021;39(35):3978-3992.',
        'NCCN Guidelines: Management of Immunotherapy-Related Toxicities. v1.2024.',
    ],
    computeResult: (values) => {
        const ice = Number(values['orient-year'] || 0) +
            Number(values['orient-month'] || 0) +
            Number(values['orient-city'] || 0) +
            Number(values['orient-hospital'] || 0) +
            Number(values['name-objects'] || 0) +
            Number(values['follow-commands'] || 0) +
            Number(values['writing'] || 0) +
            Number(values['attention'] || 0);
        const loc = Number(values['depressed-loc'] || 0);
        const sz = !!values['seizure'];
        const motor = !!values['motor-weakness'];
        const edema = !!values['cerebral-edema'];
        let grade;
        if (edema || (loc === 3) || motor)
            grade = 4;
        else if (ice <= 2 || loc === 2 || sz)
            grade = 3;
        else if (ice <= 6 || loc === 1)
            grade = 2;
        else if (ice <= 9)
            grade = 1;
        else
            grade = 0;
        let label;
        let colorVar;
        let mgmt;
        if (grade === 0) {
            label = 'No ICANS';
            colorVar = '--color-primary';
            mgmt = 'No neurotoxicity. Continue routine post-CAR-T monitoring (q8h ICE during high-risk window, days 0-30).';
        }
        else if (grade === 1) {
            label = 'ICANS Grade 1';
            colorVar = '--color-warning';
            mgmt = 'Supportive: aspiration precautions, IV fluids. Baseline EEG + MRI brain. Hold driving/sharp objects. Monitor q4h ICE. Consider dexamethasone if no improvement in 24h.';
        }
        else if (grade === 2) {
            label = 'ICANS Grade 2';
            colorVar = '--color-warning';
            mgmt = '**Dexamethasone 10 mg IV q6h** (or methylprednisolone 1 mg/kg IV q12h). EEG + MRI brain. Levetiracetam 750 mg IV BID for seizure prophylaxis. Step-down or ICU monitoring. NPO. Daily ICE q4h. Treat concurrent CRS with tocilizumab (does not treat ICANS itself).';
        }
        else if (grade === 3) {
            label = 'ICANS Grade 3';
            colorVar = '--color-danger';
            mgmt = '**ICU admission.** Dexamethasone 10 mg IV q6h (or methylpred 1 mg/kg IV q12h). MRI brain + EEG. Levetiracetam 750 mg IV BID. Anti-seizure escalation if seizure: lorazepam \u2192 levetiracetam load \u2192 phenobarbital. Neurology consult. NPO. Airway monitoring.';
        }
        else {
            label = 'ICANS Grade 4 \u2014 Life-Threatening';
            colorVar = '--color-danger';
            mgmt = '**ICU.** **Methylprednisolone 1000 mg IV daily \u00d7 3 days**, then 250 mg q12h \u00d7 2 days, then taper. Intubate for airway protection if obtunded. STAT MRI brain + neurosurgery consult if cerebral edema (consider hyperventilation, hypertonic saline, mannitol). Continuous EEG. Status epilepticus protocol if refractory seizures. Anakinra 100 mg SC q6h as add-on for refractory ICANS.';
        }
        return { value: `ICE ${ice}/10 \u2192 Grade ${grade}`, label, description: `**ICE Score:** ${ice}/10\n**LOC:** ${['Awake', 'To voice', 'To tactile', 'Unarousable'][loc]}\n**Seizure:** ${sz ? 'YES' : 'No'} | **Motor weakness:** ${motor ? 'YES' : 'No'} | **Cerebral edema:** ${edema ? 'YES' : 'No'}\n\n**ASTCT GRADE: ${grade}**\n\n**MANAGEMENT:** ${mgmt}\n\n**Pearl:** Tocilizumab does NOT cross BBB \u2014 treat ICANS with steroids. Use tocilizumab only for concurrent CRS.`, colorVar };
    },
};
export const MSCC_DECISION_CALCULATOR = {
    id: 'mscc-decision',
    title: 'MSCC Decision Aid',
    subtitle: 'Steroid Dose + Surgery vs RT (Patchell)',
    description: 'Decision aid for malignant spinal cord compression: triggers immediate dexamethasone dose, MRI urgency, and surgery-vs-radiation pathway based on Patchell criteria + tumor radiosensitivity.',
    fields: [
        { name: 'neuro-deficit', label: 'Neurologic deficit (motor weakness, sensory level, bowel/bladder)', type: 'select', points: 0, selectOptions: [
                { label: 'None (back pain only)', points: 0 },
                { label: 'Mild (minimal weakness, ambulating)', points: 1 },
                { label: 'Moderate (weakness, but ambulatory with assistance)', points: 2 },
                { label: 'Severe (non-ambulatory, paraparesis/plegia)', points: 3 },
            ] },
        { name: 'time-to-paraplegia', label: 'Hours since loss of ambulation (if any)', type: 'select', points: 0, selectOptions: [
                { label: 'Still ambulatory', points: 0 },
                { label: '<24 hours', points: 1 },
                { label: '24-48 hours', points: 2 },
                { label: '>48 hours', points: 3 },
            ] },
        { name: 'levels', label: 'Number of compressed levels on imaging', type: 'select', points: 0, selectOptions: [
                { label: 'Unknown / not yet imaged', points: 0 },
                { label: 'Single level', points: 1 },
                { label: 'Multi-level', points: 2 },
            ] },
        { name: 'radiosensitive', label: 'Radiosensitive tumor (lymphoma, myeloma, SCLC, germ cell, seminoma)', type: 'toggle', points: 0 },
        { name: 'life-expectancy', label: 'Life expectancy \u22653 months (Patchell criterion)', type: 'toggle', points: 0 },
        { name: 'spine-stable', label: 'Spine mechanically stable (no vertebral collapse, no kyphotic deformity)', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Steroid dosing: Standard = dexamethasone 10 mg IV bolus then 4 mg q6h. High-dose (96 mg loading then 24 mg q6h \u00d7 3 days) for severe deficit \u2014 efficacy similar but more side effects. Patchell 2005 surgical criteria: ambulatory or recently non-ambulatory (<48h), \u22653 month life expectancy, single-level compression, stable spine, non-radiosensitive tumor \u2192 surgery + RT improves ambulation 84% vs 57% RT alone. RT alone: multi-level, radiosensitive, life expectancy <3 months, surgical contraindication. Image whole spine (multi-level disease in 30%).',
    citations: [
        'Patchell RA, et al. Direct decompressive surgical resection in the treatment of spinal cord compression. Lancet. 2005;366(9486):643-648.',
        'Loblaw DA, et al. 2011 Updated Systematic Review and Practice Guideline for MSCC. Int J Radiat Oncol Biol Phys. 2012;84(2):312-317.',
        'Cole JS, Patchell RA. Metastatic Epidural Spinal Cord Compression. Lancet Neurol. 2008;7(5):459-466.',
        'NCCN Clinical Practice Guidelines: Central Nervous System Cancers. v2.2024.',
    ],
    computeResult: (values) => {
        const def = Number(values['neuro-deficit'] || 0);
        const t = Number(values['time-to-paraplegia'] || 0);
        const lv = Number(values['levels'] || 0);
        const radio = !!values['radiosensitive'];
        const life = !!values['life-expectancy'];
        const stable = !!values['spine-stable'];
        let steroid;
        let imaging;
        let pathway;
        let colorVar;
        let urgency;
        if (def >= 3) {
            steroid = '**Dexamethasone 96 mg IV loading dose**, then 24 mg IV q6h \u00d7 3 days then taper (high-dose protocol for severe deficit \u2014 use only with severe rapidly progressive paraplegia).';
        }
        else {
            steroid = '**Dexamethasone 10 mg IV bolus immediately**, then 4 mg IV q6h. Do NOT delay for imaging.';
        }
        if (def >= 1 || t >= 1) {
            imaging = '**Emergent MRI WHOLE spine with gadolinium within 6 hours.** If MRI unavailable, CT myelogram. CT alone insufficient.';
            urgency = 'EMERGENT';
            colorVar = '--color-danger';
        }
        else {
            imaging = '**Urgent MRI whole spine within 24 hours.** Cancer + new back pain warrants imaging even without neuro signs (pain precedes deficit by weeks).';
            urgency = 'URGENT';
            colorVar = '--color-warning';
        }
        const surgicalCandidate = life && stable && (lv === 1) && (t <= 2) && !radio && def < 3;
        if (surgicalCandidate) {
            pathway = '**SURGERY + RT** (Patchell standard): single-level, stable spine, ambulatory or recently non-ambulatory (<48h), \u22653 month life expectancy. Surgery + RT improves ambulation preservation (84% vs 57% RT alone). Neurosurgery consult immediately.';
        }
        else if (radio) {
            pathway = '**RADIATION \u00b1 CHEMOTHERAPY**: radiosensitive tumor (lymphoma, myeloma, SCLC, germ cell). Chemo first if very chemo-sensitive. Radiation oncology + medical oncology consults.';
        }
        else if (!life || def === 3) {
            pathway = '**RADIATION ALONE**: life expectancy <3 months, severe established deficit (>48h paraplegia), or surgical contraindication. Goals of care discussion essential. Radiation oncology consult.';
        }
        else {
            pathway = '**MULTIDISCIPLINARY**: neurosurgery + radiation oncology + medical oncology to choose optimal approach (multi-level, complex anatomy, or borderline criteria).';
        }
        return { value: urgency, label: `MSCC \u2014 ${urgency} workup`, description: `**STEROID:** ${steroid}\n\n**IMAGING:** ${imaging}\n\n**TREATMENT PATHWAY:** ${pathway}\n\n**SUPPORTIVE:** Foley if retention. Bowel regimen. DVT prophylaxis (mechanical pre-op, chemical otherwise). Logroll precautions until spine cleared. Pain control + gabapentin for neuropathic component.`, colorVar };
    },
};
export const ECOG_PERFORMANCE_CALCULATOR = {
    id: 'ecog-performance',
    title: 'ECOG Performance Status',
    subtitle: 'Functional Status (Oncology)',
    description: 'Eastern Cooperative Oncology Group (ECOG) performance status grades a patient\'s functional capacity. Used for chemotherapy decisions, prognosis, MSCC management, and determining goals of care. ECOG 0-2 generally indicates suitability for active therapy; ECOG 3-4 typically favors palliation.',
    fields: [
        { name: 'ecog', label: 'Functional Status', type: 'select', points: 0, description: 'Choose the description that best matches', selectOptions: [
                { label: 'Fully active, no restrictions (ECOG 0)', points: 0 },
                { label: 'Restricted in strenuous activity, ambulatory, light work OK (ECOG 1)', points: 1 },
                { label: 'Ambulatory, self-care, up >50% of waking hours, unable to work (ECOG 2)', points: 2 },
                { label: 'Limited self-care, in bed/chair >50% of waking hours (ECOG 3)', points: 3 },
                { label: 'Completely disabled, no self-care, totally bed/chair-bound (ECOG 4)', points: 4 },
                { label: 'Dead (ECOG 5)', points: 5 },
            ] },
    ],
    results: [],
    thresholdNote: 'ECOG 0-1: candidate for full-intensity therapy and trials. ECOG 2: dose-reduced therapy or palliative chemo, weigh risk-benefit carefully. ECOG 3-4: typically palliative care; chemotherapy unlikely to extend survival and often worsens QOL. For MSCC: Patchell criteria require \u22653 month life expectancy \u2014 ECOG 3-4 with progressive disease often falls outside this window.',
    citations: [
        'Oken MM, et al. Toxicity and response criteria of the Eastern Cooperative Oncology Group. Am J Clin Oncol. 1982;5(6):649-655.',
        'NCCN Clinical Practice Guidelines: Older Adult Oncology. v2.2024.',
        'Patchell RA, et al. Direct decompressive surgical resection in the treatment of spinal cord compression caused by metastatic cancer. Lancet. 2005;366(9486):643-648.',
    ],
    computeResult: (values) => {
        const grade = values['ecog'];
        if (grade === undefined || grade === null || (typeof grade === 'number' && isNaN(grade))) {
            return { value: '--', label: 'Select status', description: 'Choose the functional status description that best matches the patient.', colorVar: '--color-text-muted' };
        }
        const g = Number(grade);
        let label;
        let colorVar;
        let interp;
        if (g === 0) {
            label = 'ECOG 0 \u2014 Fully Active';
            colorVar = '--color-primary';
            interp = 'Excellent functional status. Candidate for full-intensity chemotherapy, surgery, clinical trials.';
        }
        else if (g === 1) {
            label = 'ECOG 1 \u2014 Light Work OK';
            colorVar = '--color-primary';
            interp = 'Good functional status. Candidate for active therapy and most clinical trials. Median survival in advanced disease typically 6-12 months better than ECOG \u22652.';
        }
        else if (g === 2) {
            label = 'ECOG 2 \u2014 Up >50% Waking Hours';
            colorVar = '--color-warning';
            interp = 'Marginal functional status. Dose-reduced or palliative chemo may be considered. Many trials exclude. Weigh risks carefully \u2014 toxicity often outweighs benefit.';
        }
        else if (g === 3) {
            label = 'ECOG 3 \u2014 Limited Self-Care';
            colorVar = '--color-warning';
            interp = 'Poor functional status. Active chemotherapy rarely beneficial; often worsens QOL. Focus on palliation, symptom control, advance care planning. For MSCC: usually outside Patchell surgical criteria.';
        }
        else if (g === 4) {
            label = 'ECOG 4 \u2014 Bedbound';
            colorVar = '--color-danger';
            interp = 'End-of-life functional status. Hospice/comfort care typically indicated. No chemotherapy. Focus on symptom relief, family support, dignified care.';
        }
        else {
            label = 'ECOG 5 \u2014 Dead';
            colorVar = '--color-danger';
            interp = 'Documentation only.';
        }
        return {
            value: `ECOG ${g}`,
            label,
            description: `**ECOG GRADE:** ${g}\n\n**INTERPRETATION:** ${interp}\n\n**Decision implications:**\n\u2022 ECOG 0-1: full-intensity treatment and trials\n\u2022 ECOG 2: weigh risks carefully, often dose-reduced\n\u2022 ECOG 3-4: palliation typically favored over disease-directed therapy`,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// TEG (Thromboelastography) — TEG 6s trauma cartridge
// All thresholds are assay-specific to the TEG 6s trauma/global-hemostasis
// cartridge (CK / CKH / CRT / CFF channels). They are NOT interchangeable with
// rapid-TEG (rTEG) or citrated-kaolin TEG 5000 cutoffs. Anchored on the Sarani
// 2025 Delphi consensus algorithm and FDA K232018 / Hartmann 2025 reference ranges.
// -------------------------------------------------------------------
export const TEG6S_INTERPRETER_CALCULATOR = {
    id: 'teg6s-interpreter',
    title: 'TEG 6s Interpreter',
    subtitle: 'Trauma cartridge → product recommendations',
    description: 'Enter the four TEG 6s trauma-cartridge values. Returns a prioritized, goal-directed transfusion plan. Thresholds are TEG 6s-specific (Sarani 2025 Delphi). Correct fibrinogen (CFF-MA) before attributing a low CRT-MA to platelets.',
    fields: [
        { name: 'ckr', label: 'CK-R time', type: 'number', points: 0, valueIsPoints: true, unit: 'min', description: 'Clotting factors. Normal 4.6–9.1 min' },
        { name: 'cffma', label: 'CFF-MA (functional fibrinogen)', type: 'number', points: 0, valueIsPoints: true, unit: 'mm', description: 'Fibrinogen. Normal 15–32 mm' },
        { name: 'crtma', label: 'CRT-MA (overall clot strength)', type: 'number', points: 0, valueIsPoints: true, unit: 'mm', description: 'Platelets + fibrinogen. Normal 52–70 mm' },
        { name: 'ckly30', label: 'CK-LY30 (lysis)', type: 'number', points: 0, valueIsPoints: true, unit: '%', description: 'Fibrinolysis. Normal 0–2.6%' },
        { name: 'hours', label: 'Hours since injury (optional)', type: 'number', points: 0, valueIsPoints: true, unit: 'h', description: 'For TXA timing — enter 0 if unknown' },
    ],
    results: [],
    thresholdNote: 'TEG 6s trauma cartridge only. Reassess TEG every 30–60 min or per MTP round. Tool supports — does not replace — clinical judgment.',
    citations: [
        'Sarani B, Callum J, Neal MD, et al. Goal-directed transfusion algorithm for trauma patients with severe hemorrhage using TEG 6S: a Delphi consensus. J Trauma Acute Care Surg. 2025;98(6):984-991.',
        'Bugaev N, Como JJ, Golani G, et al. Thromboelastography and rotational thromboelastometry in bleeding patients with coagulopathy: EAST practice management guideline. J Trauma Acute Care Surg. 2020;89(6):999-1017.',
        'Shakur H, Roberts I, et al. (CRASH-2). Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients. Lancet. 2010;376(9734):23-32.',
    ],
    computeResult: (values) => {
        const ckr = values['ckr'] || 0;
        const cffma = values['cffma'] || 0;
        const crtma = values['crtma'] || 0;
        const ly30 = values['ckly30'] || 0;
        const hours = values['hours'] || 0;
        if (ckr <= 0 && cffma <= 0 && crtma <= 0 && ly30 <= 0) {
            return { value: '--', label: 'Enter TEG values', description: 'Enter at least one TEG 6s value to generate a plan.', colorVar: '--color-text-muted' };
        }
        const steps = [];
        let abnormal = 0;
        // 1. Hyperfibrinolysis → TXA (address first; cheap, time-critical)
        if (ly30 > 2.6) {
            abnormal++;
            let txaLine = '**ELEVATED CK-LY30 (>2.6%) → HYPERFIBRINOLYSIS:**\n• Give **tranexamic acid (TXA)**: 1 g IV over 10 min, then 1 g over 8 h (CRASH-2 regimen)';
            if (hours > 3) {
                txaLine += '\n• ⚠️ >3 h since injury — CRASH-2 showed TXA given after 3 h may INCREASE bleeding death. Weigh carefully.';
            }
            else if (hours > 0) {
                txaLine += `\n• ${hours} h since injury — within the ≤3 h window where TXA reduces mortality.`;
            }
            else {
                txaLine += '\n• Most benefit when given ≤3 h from injury; avoid initiating >3 h out.';
            }
            steps.push(txaLine);
        }
        // 2. Fibrinogen (CFF-MA) — correct BEFORE platelets
        const lowFib = cffma > 0 && cffma < 14;
        if (lowFib) {
            abnormal++;
            steps.push('**LOW CFF-MA (<14 mm) → FIBRINOGEN DEFICIT:**\n• Give **cryoprecipitate** 10 units (≈6 g fibrinogen) — or fibrinogen concentrate 4–6 g\n• Each 10 U cryo raises fibrinogen ~50–100 mg/dL; target fibrinogen >150–200 mg/dL (>200 if TBI)\n• Correct fibrinogen FIRST — a low CRT-MA is often driven by low fibrinogen.');
        }
        // 3. Factors (CK-R)
        if (ckr > 10) {
            abnormal++;
            steps.push('**PROLONGED CK-R (>10 min) → FACTOR DEFICIENCY / ANTICOAGULANT:**\n• Give **plasma (FFP)** 15–30 mL/kg IV (~4 units in a 70 kg adult)\n• Low-volume alternative: **4-factor PCC** 25–50 IU/kg (off-label in trauma)\n• If on heparin, consider the CK-R vs CKH-R (heparinase) gap → protamine.');
        }
        // 4. Platelets (CRT-MA) — gated on fibrinogen being adequate
        if (crtma > 0 && crtma < 52) {
            abnormal++;
            if (lowFib) {
                steps.push('**LOW CRT-MA (<52 mm) — BUT CFF-MA IS LOW:**\n• Do NOT reflexively give platelets. Correct fibrinogen (cryo) first, then RECHECK TEG.\n• If CRT-MA stays low after CFF-MA normalizes (≥15 mm), then treat as platelet deficit below.');
            }
            else {
                let pltLine = '**LOW CRT-MA (<52 mm) WITH ADEQUATE FIBRINOGEN → PLATELET DEFICIT/DYSFUNCTION:**';
                if (crtma < 45) {
                    pltLine += '\n• CRT-MA <45 → give **1–2 apheresis platelet units**';
                }
                else {
                    pltLine += '\n• CRT-MA 45–50 → give **1 apheresis platelet unit**';
                }
                pltLine += '\n• Remember: TEG is blind to aspirin/P2Y12 platelet inhibition — a normal CRT-MA does not exclude antiplatelet effect (use PlateletMapping).';
                steps.push(pltLine);
            }
        }
        if (abnormal === 0) {
            return {
                value: 'No product trigger',
                label: 'TEG within trauma thresholds',
                description: '**NO TEG-BASED PRODUCT INDICATED:**\n• All entered values are within TEG 6s trauma thresholds.\n\n**IF STILL BLEEDING, THINK:**\n• Surgical/structural bleed — TEG cannot detect anatomic bleeding; pursue source control and transfuse 1:1:1 to replace ongoing losses.\n• TEG blind spots: antiplatelet drugs (aspirin/P2Y12), von Willebrand disease, and HYPOTHERMIA (sample is warmed to 37 °C — masks in-vivo cold coagulopathy).\n• Acidosis and hypocalcemia — correct ionized Ca²⁺ and pH.',
                colorVar: '--color-primary',
            };
        }
        const summary = `**GOAL-DIRECTED PLAN (${abnormal} abnormal value${abnormal > 1 ? 's' : ''}, treat in order):**\n\n` + steps.join('\n\n') + '\n\n**THEN:**\n• Reassess TEG in 30–60 min / next MTP round.\n• Maintain temperature, ionized calcium, and pH alongside product therapy.';
        const color = abnormal >= 2 ? '--color-danger' : '--color-warning';
        return { value: `${abnormal} target${abnormal > 1 ? 's' : ''}`, label: 'Coagulopathy profile', description: summary, colorVar: color };
    },
};
export const TEG_FIBRINOLYSIS_CALCULATOR = {
    id: 'teg-fibrinolysis',
    title: 'Fibrinolysis Phenotype & TXA',
    subtitle: 'LY30 → shutdown / physiologic / hyperfibrinolysis',
    description: 'Classifies post-injury fibrinolysis from LY30 and guides the TXA decision. Phenotype cut-points are from the Denver rapid-TEG cohort (Moore 2016); the TEG 6s trauma cartridge flags lysis above its 2.6% upper limit of normal.',
    fields: [
        { name: 'ly30', label: 'LY30', type: 'number', points: 0, valueIsPoints: true, unit: '%', description: 'Clot lysis at 30 min' },
        { name: 'hours', label: 'Hours since injury (optional)', type: 'number', points: 0, valueIsPoints: true, unit: 'h', description: 'Enter 0 if unknown' },
    ],
    results: [],
    thresholdNote: 'Denver rTEG phenotypes: shutdown <0.8%, physiologic 0.8–2.9%, hyperfibrinolysis ≥3%. TEG 6s trauma ULN ≈2.6%. LY30 cutoffs are assay-specific.',
    citations: [
        'Moore HB, Moore EE, Liras IN, et al. Acute fibrinolysis shutdown after injury occurs frequently and increases mortality: a multicenter evaluation of 2,540 severely injured patients. J Am Coll Surg. 2016;222(4):347-355.',
        'Chapman MP, Moore EE, Moore HB, et al. Fibrinolysis >3% is the critical value for initiation of antifibrinolytic therapy. J Trauma Acute Care Surg. 2013;75(6):961-967.',
        'Roberts I, et al. (CRASH-2). Importance of early treatment with tranexamic acid in bleeding trauma patients. Lancet. 2011;377(9771):1096-1101.',
    ],
    computeResult: (values) => {
        const ly30 = values['ly30'];
        const hours = values['hours'] || 0;
        if (ly30 === undefined || Number.isNaN(ly30) || (ly30 === 0 && values['ly30'] === undefined)) {
            return { value: '--', label: 'Enter LY30', description: 'Enter the LY30 value (%).', colorVar: '--color-text-muted' };
        }
        let timing = '\n• Most benefit when TXA is given ≤3 h from injury.';
        if (hours > 3)
            timing = '\n• ⚠️ >3 h since injury — CRASH-2 showed TXA after 3 h may INCREASE bleeding death.';
        else if (hours > 0)
            timing = `\n• ${hours} h since injury — within the ≤3 h benefit window.`;
        if (ly30 >= 3) {
            return {
                value: `${ly30}%`,
                label: 'Hyperfibrinolysis',
                description: `**HYPERFIBRINOLYSIS (LY30 ≥3%):**\n• Highest-mortality phenotype (~34% in the Denver cohort).\n\n**GIVE TXA:**\n• Tranexamic acid 1 g IV over 10 min, then 1 g over 8 h (CRASH-2).${timing}`,
                colorVar: '--color-danger',
            };
        }
        if (ly30 > 2.6) {
            return {
                value: `${ly30}%`,
                label: 'Above TEG 6s ULN',
                description: `**LY30 ABOVE TEG 6s NORMAL (>2.6%):**\n• On the TEG 6s trauma cartridge this exceeds the upper limit of normal — treat as a fibrinolysis signal.\n\n**CONSIDER TXA:**\n• Tranexamic acid 1 g IV over 10 min, then 1 g over 8 h, especially if bleeding.${timing}`,
                colorVar: '--color-warning',
            };
        }
        if (ly30 >= 0.8) {
            return {
                value: `${ly30}%`,
                label: 'Physiologic fibrinolysis',
                description: '**PHYSIOLOGIC FIBRINOLYSIS (LY30 0.8–2.9%):**\n• Lowest-mortality phenotype — this is the desired range.\n\n**ACTION:**\n• No antifibrinolytic indicated on lysis grounds alone.\n• Treat other TEG abnormalities and the clinical bleed as usual.',
                colorVar: '--color-primary',
            };
        }
        return {
            value: `${ly30}%`,
            label: 'Fibrinolysis shutdown',
            description: '**FIBRINOLYSIS SHUTDOWN (LY30 <0.8%):**\n• Common after major injury (~46%) and associated with increased mortality (impaired clot clearance, organ failure).\n\n**TXA CAUTION:**\n• Routine TXA is NOT indicated for shutdown on lysis grounds.\n• The hypothesis that TXA HARMS shutdown patients is from the Denver group and is CONTESTED by CRASH-2/CRASH-3/WOMAN — treat as hypothesis, not settled doctrine.\n• Decide TXA on the overall clinical picture and timing, not LY30 alone.',
            colorVar: '--color-warning',
        };
    },
};
export const TEG_FIBRINOGEN_DOSE_CALCULATOR = {
    id: 'teg-fibrinogen-dose',
    title: 'CFF-MA → Cryo/Fibrinogen Dose',
    subtitle: 'Functional fibrinogen replacement',
    description: 'Estimates cryoprecipitate / fibrinogen-concentrate dosing from the TEG 6s functional-fibrinogen MA (CFF-MA). A CFF-MA <14 mm corresponds to a clinically low fibrinogen (~<150 mg/dL).',
    fields: [
        { name: 'cffma', label: 'CFF-MA (functional fibrinogen)', type: 'number', points: 0, valueIsPoints: true, unit: 'mm', description: 'Normal 15–32 mm' },
        { name: 'tbi', label: 'TBI / CNS injury (higher target)', type: 'toggle', points: 1, description: 'Target fibrinogen >200 mg/dL' },
    ],
    results: [],
    thresholdNote: 'CFF-MA <14 mm → replace fibrinogen. 10 U cryo ≈ 6 g ≈ +50–100 mg/dL fibrinogen; 5 U ≈ 3 g. Confirm with a quantitative fibrinogen where available.',
    citations: [
        'Sarani B, Callum J, Neal MD, et al. Goal-directed transfusion algorithm for trauma patients with severe hemorrhage using TEG 6S: a Delphi consensus. J Trauma Acute Care Surg. 2025;98(6):984-991.',
        'Bugaev N, Como JJ, Golani G, et al. TEG and ROTEM in bleeding patients with coagulopathy: EAST practice management guideline. J Trauma Acute Care Surg. 2020;89(6):999-1017.',
    ],
    computeResult: (values) => {
        const cffma = values['cffma'] || 0;
        const tbi = (values['tbi'] || 0) > 0;
        if (cffma <= 0) {
            return { value: '--', label: 'Enter CFF-MA', description: 'Enter the functional-fibrinogen MA (mm).', colorVar: '--color-text-muted' };
        }
        const target = tbi ? '>200 mg/dL (TBI/CNS)' : '>150 mg/dL';
        if (cffma >= 15) {
            return {
                value: `${cffma} mm`,
                label: 'Fibrinogen adequate',
                description: `**CFF-MA ≥15 mm — FIBRINOGEN ADEQUATE:**\n• No fibrinogen replacement indicated on TEG grounds.\n• If overall clot strength (CRT-MA) is low, the deficit is platelets, not fibrinogen.\n• Target fibrinogen: ${target}.`,
                colorVar: '--color-primary',
            };
        }
        const severe = cffma < 10;
        const cryo = severe ? '10 units (≈6 g)' : '5–10 units (≈3–6 g)';
        return {
            value: `${cffma} mm`,
            label: severe ? 'Severe fibrinogen deficit' : 'Low fibrinogen',
            description: `**CFF-MA <14 mm → REPLACE FIBRINOGEN:**\n• Give **cryoprecipitate ${cryo}** — or fibrinogen concentrate 4–6 g.\n• Each 10 U cryo raises fibrinogen ~50–100 mg/dL.\n\n**TARGET:**\n• Fibrinogen ${target}.\n\n**THEN:**\n• Recheck TEG/fibrinogen in 30–60 min.\n• Correct fibrinogen BEFORE attributing a low CRT-MA to platelets.`,
            colorVar: severe ? '--color-danger' : '--color-warning',
        };
    },
};
export const TEG_HEPARIN_CALCULATOR = {
    id: 'teg-heparin',
    title: 'Heparin Effect (CK-R vs CKH-R)',
    subtitle: 'Heparinase channel → protamine',
    description: 'Detects a heparin effect by comparing the CK-R (kaolin) to the CKH-R (kaolin + heparinase). A CK-R that is substantially prolonged relative to a normal/shorter CKH-R indicates circulating heparin.',
    fields: [
        { name: 'ckr', label: 'CK-R time', type: 'number', points: 0, valueIsPoints: true, unit: 'min', description: 'Standard kaolin channel' },
        { name: 'ckhr', label: 'CKH-R time (heparinase)', type: 'number', points: 0, valueIsPoints: true, unit: 'min', description: 'Heparin-neutralized channel. Normal 4.3–8.3 min' },
    ],
    results: [],
    thresholdNote: 'Heparin effect if CK-R is prolonged and CK-R > ~1.5× CKH-R (or CK-R − CKH-R > 2 min). The R-vs-heparinase → protamine logic is cardiac/ICU-derived, NOT validated in trauma.',
    citations: [
        'Maxey-Jones C, Seelhammer TG, Arabia FA, et al. TEG 6s-guided algorithm for optimizing patient blood management in cardiovascular surgery. J Cardiothorac Vasc Anesth. 2025;39(5):1162-1172.',
        'Hartmann J, Dias J, Shilo A, et al. TEG 6s with a novel heparin-neutralization cartridge: technical validation and normal reference ranges. Am J Clin Pathol. 2025;163(1):12-19.',
    ],
    computeResult: (values) => {
        const ckr = values['ckr'] || 0;
        const ckhr = values['ckhr'] || 0;
        if (ckr <= 0 || ckhr <= 0) {
            return { value: '--', label: 'Enter both R times', description: 'Enter CK-R and CKH-R (heparinase) values.', colorVar: '--color-text-muted' };
        }
        const delta = Math.round((ckr - ckhr) * 10) / 10;
        const ratio = Math.round((ckr / ckhr) * 100) / 100;
        const heparinEffect = ckr > 9.5 && (ratio >= 1.5 || delta >= 2);
        const disclaimer = '\n\n**CAVEAT:**\n• The R-gap → protamine approach is derived from cardiac surgery / ICU, NOT validated in trauma. Use clinical judgment and the bleeding context.';
        if (heparinEffect) {
            return {
                value: `Δ ${delta} min`,
                label: 'Heparin effect present',
                description: `**HEPARIN EFFECT DETECTED:**\n• CK-R ${ckr} min vs CKH-R ${ckhr} min (ratio ${ratio}, Δ ${delta} min).\n• The heparinase channel corrects the prolongation → circulating heparin is the cause.\n\n**CONSIDER PROTAMINE:**\n• Protamine 25–50 mg IV (reverses unfractionated heparin; partial for LMWH).\n• If CKH-R is also prolonged, an additional factor deficiency is present → add plasma.${disclaimer}`,
                colorVar: '--color-warning',
            };
        }
        if (ckr > 9.5) {
            return {
                value: `Δ ${delta} min`,
                label: 'Prolonged R, not heparin',
                description: `**PROLONGED CK-R WITHOUT A HEPARIN GAP:**\n• CK-R ${ckr} min and CKH-R ${ckhr} min are both prolonged (Δ only ${delta} min).\n• Heparinase does NOT correct it → the cause is factor deficiency/anticoagulant, not heparin.\n\n**ACTION:**\n• Treat as factor deficiency → plasma 15–30 mL/kg or PCC. Protamine is not indicated.`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: `Δ ${delta} min`,
            label: 'No heparin effect',
            description: `**NO HEPARIN EFFECT:**\n• CK-R ${ckr} min is within normal limits and the heparinase gap is small (Δ ${delta} min).\n• No protamine indicated on TEG grounds.`,
            colorVar: '--color-primary',
        };
    },
};
export const TEG_PLATELETMAPPING_CALCULATOR = {
    id: 'teg-plateletmapping',
    title: 'TEG PlateletMapping',
    subtitle: 'Antiplatelet effect (AA / ADP pathways)',
    description: 'Computes % platelet inhibition in the aspirin (AA / thromboxane) and P2Y12 (ADP) pathways from the four PlateletMapping MAs. For elective/peri-procedural antiplatelet assessment — NOT for the acute bleed (standard TEG is thrombin-driven and overrides platelet inhibition).',
    fields: [
        { name: 'hkh', label: 'MA-Thrombin (HKH)', type: 'number', points: 0, valueIsPoints: true, unit: 'mm', description: 'Maximal (uninhibited) clot strength' },
        { name: 'actf', label: 'MA-ActF (fibrin only)', type: 'number', points: 0, valueIsPoints: true, unit: 'mm', description: 'Fibrin-only floor (platelets off)' },
        { name: 'aa', label: 'MA-AA', type: 'number', points: 0, valueIsPoints: true, unit: 'mm', description: 'Arachidonic-acid (aspirin) pathway' },
        { name: 'adp', label: 'MA-ADP', type: 'number', points: 0, valueIsPoints: true, unit: 'mm', description: 'P2Y12 (clopidogrel/ticagrelor) pathway' },
    ],
    results: [],
    thresholdNote: 'NOT for the acute bleed — elective/peri-procedural use only. %Inhibition = 100 − [(MA_agonist − MA_ActF)/(MA_HKH − MA_ActF) × 100]. Aspirin effect: AA %inhibition ≥50%. P2Y12 effect: MA-ADP <~47–50 mm (more robust than ADP %inhibition).',
    citations: [
        'Collyer TC, Gray DJ, Sandhu R, et al. Assessment of platelet inhibition secondary to clopidogrel and aspirin therapy in preoperative assessment (TEG PlateletMapping). Br J Anaesth. 2009;102(4):492-498.',
        'Gurbel PA, Bliden KP, Tantry US, et al. First report of the point-of-care TEG: technical validation study of the TEG-6S. Platelets. 2016;27(7):642-649.',
    ],
    computeResult: (values) => {
        const hkh = values['hkh'] || 0;
        const actf = values['actf'] || 0;
        const aa = values['aa'] || 0;
        const adp = values['adp'] || 0;
        if (hkh <= 0 || actf <= 0) {
            return { value: '--', label: 'Enter MAs', description: 'Enter MA-Thrombin (HKH) and MA-ActF at minimum, plus the agonist MA you want to assess (AA and/or ADP).', colorVar: '--color-text-muted' };
        }
        const denom = hkh - actf;
        if (denom <= 0) {
            return { value: 'check inputs', label: 'Invalid MAs', description: 'MA-Thrombin (HKH) must be greater than MA-ActF. Re-check the entered values.', colorVar: '--color-danger' };
        }
        const pctInhib = (ma) => Math.max(0, Math.min(100, Math.round((100 - ((ma - actf) / denom) * 100) * 10) / 10));
        const lines = [];
        let flagged = false;
        if (aa > 0) {
            const aaInhib = pctInhib(aa);
            const aspirinEffect = aaInhib >= 50 || aa < 51;
            if (aspirinEffect)
                flagged = true;
            lines.push(`**ASPIRIN / AA PATHWAY:**\n• MA-AA ${aa} mm → ${aaInhib}% inhibition.\n• ${aspirinEffect ? 'Aspirin/NSAID (thromboxane) effect LIKELY (≥50% inhibition or low AA-MA).' : 'No significant aspirin effect (functional thromboxane pathway).'}`);
        }
        if (adp > 0) {
            const adpInhib = pctInhib(adp);
            const p2y12Effect = adp < 47 || adpInhib > 50;
            if (p2y12Effect)
                flagged = true;
            lines.push(`**P2Y12 / ADP PATHWAY:**\n• MA-ADP ${adp} mm → ${adpInhib}% inhibition.\n• ${p2y12Effect ? 'P2Y12 inhibitor (clopidogrel/ticagrelor) or GPIIb/IIIa effect LIKELY (MA-ADP <~47 mm).' : 'No significant P2Y12 effect.'}`);
        }
        if (lines.length === 0) {
            return { value: '--', label: 'Enter an agonist MA', description: 'Enter MA-AA and/or MA-ADP to assess the aspirin and P2Y12 pathways.', colorVar: '--color-text-muted' };
        }
        const banner = '\n\n**REMEMBER:**\n• PlateletMapping is for elective/peri-procedural assessment, NOT the acute bleed.\n• Large overlap between treated and untreated patients — interpret with the clinical picture.';
        return {
            value: flagged ? 'Inhibition present' : 'No major inhibition',
            label: 'PlateletMapping',
            description: lines.join('\n\n') + banner,
            colorVar: flagged ? '--color-warning' : '--color-primary',
        };
    },
};
