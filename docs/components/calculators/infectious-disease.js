// -------------------------------------------------------------------
// SILC (Suspicious Index in Lyme Carditis) Calculator Definition
// -------------------------------------------------------------------
export const SILC_CALCULATOR = {
    id: 'silc-score',
    title: 'SILC Score',
    subtitle: 'Suspicious Index in Lyme Carditis',
    description: 'Use for a patient with high-degree AV block to judge how likely Lyme carditis is the cause. Proposed, not prospectively validated (derived from a systematic review of published cases). Score ranges from 0 to 12. Mnemonic: COSTAR.',
    fields: [
        { name: 'constitutional', label: 'Constitutional symptoms', type: 'toggle', points: 2, description: 'Fever, malaise, arthralgia, dyspnea, pre-syncope or syncope' },
        { name: 'outdoor', label: 'Outdoor activity / endemic area', type: 'toggle', points: 1 },
        { name: 'male', label: 'Male sex', type: 'toggle', points: 1 },
        { name: 'tick', label: 'Tick bite', type: 'toggle', points: 3, description: 'History of a tick bite' },
        { name: 'age50', label: 'Age under 50 years', type: 'toggle', points: 1 },
        { name: 'em', label: 'Erythema migrans', type: 'toggle', points: 4, description: 'Current or recent expanding rash' },
    ],
    results: [
        { min: -Infinity, max: 3, label: 'Score 0\u20132', risk: 'Low suspicion', mortality: 'Follow standard high-degree AV block management; keep Lyme in mind if new features appear.', colorVar: '--color-primary' },
        { min: 3, max: 7, label: 'Score 3\u20136', risk: 'Intermediate suspicion', mortality: 'Send Lyme serology. If symptomatic or high-grade block, treat as severe Lyme carditis now: do not wait for serology; avoid a permanent pacemaker acutely.', colorVar: '--color-warning' },
        { min: 7, max: Infinity, label: 'Score 7\u201312', risk: 'High suspicion', mortality: 'Send Lyme serology. If symptomatic or high-grade block, treat as severe Lyme carditis now: do not wait for serology; avoid a permanent pacemaker acutely.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Per the SILC authors: 0\u20132 low risk, 3\u20136 intermediate, 7\u201312 high; send Lyme serology if intermediate or high. Treatment of suspected severe carditis (IV ceftriaxone, monitored bed, temporary pacing if needed) should not wait for the test.',
    citations: [
        'Besant G, Wan D, Yeung C, et al. Suspicious index in Lyme carditis: systematic review and proposed new risk score. Clin Cardiol. 2018;41(12):1611-1616.',
        'Yeung C, Baranchuk A. Systematic Approach to the Diagnosis and Treatment of Lyme Carditis and High-Degree Atrioventricular Block. Healthcare (Basel). 2018;6(4):119. Table 1.',
    ],
};
// -------------------------------------------------------------------
// CSF Traumatic Tap Correction Calculator
// -------------------------------------------------------------------
export const CSF_CORRECTION_CALCULATOR = {
    id: 'csf-correction',
    title: 'CSF Tap Correction',
    subtitle: 'Traumatic Lumbar Puncture WBC Correction',
    description: 'Corrects CSF WBC count when a traumatic lumbar puncture introduces peripheral blood into the sample. Formula: Predicted CSF WBCs = CSF RBCs \u00d7 (Blood WBCs / Blood RBCs). Subtract predicted from observed CSF WBCs to get the true CSF WBC count.',
    fields: [
        {
            name: 'csf-wbc',
            label: 'Observed CSF WBCs',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'cells/mcL',
            description: 'Total WBC count in CSF sample',
        },
        {
            name: 'csf-rbc',
            label: 'CSF RBCs',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'cells/mcL',
            description: 'RBC count in CSF sample (from traumatic tap)',
        },
        {
            name: 'blood-wbc',
            label: 'Peripheral Blood WBCs',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: '\u00d710\u00b3/mcL',
            description: 'Serum WBC count (e.g., 10.5)',
        },
        {
            name: 'blood-rbc',
            label: 'Peripheral Blood RBCs',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: '\u00d710\u2076/mcL',
            description: 'Serum RBC count (e.g., 4.8)',
        },
    ],
    results: [],
    thresholdNote: 'More accurate than the traditional rule of subtracting 1 WBC per 500\u20131500 RBCs. Compare Tube 1 and Tube 4 cell counts \u2014 decreasing RBCs suggest traumatic tap rather than SAH. Normal CSF: <5 WBCs, 0 RBCs.',
    citations: [
        'Costerus JM, et al. Community-acquired bacterial meningitis. Curr Opin Infect Dis. 2017;30(1):135-141.',
        'Mazor SS, et al. Interpretation of traumatic lumbar punctures: who can go home? Pediatrics. 2003;111(3):525-528.',
    ],
    computeResult: (values) => {
        const csfWbc = values['csf-wbc'] || 0;
        const csfRbc = values['csf-rbc'] || 0;
        const bloodWbc = values['blood-wbc'] || 0;
        const bloodRbc = values['blood-rbc'] || 0;
        if (csfWbc <= 0 || csfRbc <= 0 || bloodWbc <= 0 || bloodRbc <= 0) {
            return {
                value: '--',
                label: 'Enter values',
                description: 'Enter all four values to calculate corrected CSF WBC count. Use peripheral blood WBC in \u00d710\u00b3/mcL and RBC in \u00d710\u2076/mcL as reported by the lab.',
                colorVar: '--color-text-muted',
            };
        }
        // Convert to same units: blood WBC is ×10³, blood RBC is ×10⁶
        // Ratio blood WBC/RBC = (WBC × 10³) / (RBC × 10⁶) = WBC / (RBC × 1000)
        const ratio = bloodWbc / (bloodRbc * 1000);
        const predictedWbc = csfRbc * ratio;
        const correctedWbc = Math.max(0, csfWbc - predictedWbc);
        const correctedRounded = Math.round(correctedWbc * 10) / 10;
        const predictedRounded = Math.round(predictedWbc * 10) / 10;
        if (correctedRounded < 5) {
            return {
                value: `${correctedRounded} WBCs/mcL`,
                label: 'Normal Corrected Count',
                description: `Predicted contamination WBCs: ${predictedRounded}\nObserved CSF WBCs: ${csfWbc}\nCorrected (true) CSF WBCs: ${correctedRounded}\n\nCorrected count is within normal limits (<5 WBCs/mcL). Elevated observed WBCs likely due to traumatic tap contamination.`,
                colorVar: '--color-primary',
            };
        }
        if (correctedRounded < 100) {
            return {
                value: `${correctedRounded} WBCs/mcL`,
                label: 'Mild Pleocytosis',
                description: `Predicted contamination WBCs: ${predictedRounded}\nObserved CSF WBCs: ${csfWbc}\nCorrected (true) CSF WBCs: ${correctedRounded}\n\nMild pleocytosis after correction. Consider viral meningitis (typical: 5\u20131000 WBCs, lymphocyte predominance). Clinical correlation required.`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: `${correctedRounded} WBCs/mcL`,
            label: 'Significant Pleocytosis',
            description: `Predicted contamination WBCs: ${predictedRounded}\nObserved CSF WBCs: ${csfWbc}\nCorrected (true) CSF WBCs: ${correctedRounded}\n\nSignificant pleocytosis persists after correction. Bacterial meningitis typically >100 WBCs. Continue empiric antibiotics and pursue definitive diagnostics.`,
            colorVar: '--color-danger',
        };
    },
};
// -------------------------------------------------------------------
// Syphilis Serology Interpreter
// -------------------------------------------------------------------
export const SYPHILIS_SEROLOGY_CALCULATOR = {
    id: 'syphilis-serology',
    title: 'Syphilis Serology Interpreter',
    subtitle: 'NTT/TT Result Interpretation',
    description: 'Interprets syphilis serologic test results based on nontreponemal test (RPR/VDRL), treponemal test (TP-PA/FTA-ABS/EIA), prior history, clinical presentation, and pregnancy status. Based on CDC 2021 STI Treatment Guidelines and 2024 Laboratory Recommendations.',
    fields: [
        {
            name: 'ntt-result',
            label: 'Nontreponemal Test (RPR/VDRL)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Nonreactive', points: 0 },
                { label: 'Reactive', points: 1 },
            ],
        },
        {
            name: 'tt-result',
            label: 'Treponemal Test (TP-PA/FTA-ABS/EIA)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not performed', points: 0 },
                { label: 'Nonreactive', points: 1 },
                { label: 'Reactive', points: 2 },
            ],
        },
        {
            name: 'prior-history',
            label: 'Prior Syphilis History',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None / Unknown', points: 0 },
                { label: 'Previously treated', points: 1 },
            ],
        },
        {
            name: 'clinical-presentation',
            label: 'Clinical Presentation',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Asymptomatic (screening)', points: 0 },
                { label: 'Primary (chancre)', points: 1 },
                { label: 'Secondary (rash/systemic)', points: 2 },
                { label: 'Tertiary signs', points: 3 },
                { label: 'Neurologic/ocular/otic symptoms', points: 4 },
            ],
        },
        {
            name: 'pregnancy-status',
            label: 'Pregnancy Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not pregnant', points: 0 },
                { label: 'Pregnant', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Based on CDC 2021 STI Treatment Guidelines and CDC 2024 Laboratory Recommendations for Syphilis Testing.',
    citations: [
        'Hazra A, et al. CDC STI Treatment Guidelines, 2021. JAMA. 2022;327(9):870-871.',
        'Papp JR, et al. CDC Laboratory Recommendations for Syphilis Testing, 2024. MMWR. 2024;73(1):1-32.',
        'Tuddenham S, et al. Diagnosis and Treatment of STIs: A Review. JAMA. 2022;327(2):161-172.',
    ],
    computeResult: (values) => {
        const ntt = values['ntt-result'] || 0;
        const tt = values['tt-result'] || 0;
        const history = values['prior-history'] || 0;
        const presentation = values['clinical-presentation'] || 0;
        const pregnant = values['pregnancy-status'] || 0;
        // If TT not performed, guide based on NTT alone
        if (tt === 0) {
            if (ntt === 1) {
                return {
                    value: 'NTT Reactive — Confirm',
                    label: 'Treponemal test needed for confirmation',
                    description: 'A reactive nontreponemal test (RPR/VDRL) requires confirmatory treponemal testing (TP-PA, FTA-ABS, or EIA).\n\nDo not treat based on NTT alone unless clinical suspicion is very high (classic chancre, high-risk exposure < 90 days).\n\nFalse-positive NTTs occur with: pregnancy, autoimmune disease, HIV, IVDU, acute febrile illness, vaccination, chronic liver disease.',
                    colorVar: '--color-warning',
                };
            }
            return {
                value: 'Incomplete Testing',
                label: 'Order both NTT and treponemal test',
                description: 'Complete serologic evaluation requires BOTH a nontreponemal test (RPR or VDRL) AND a treponemal test (TP-PA, FTA-ABS, or EIA).\n\nNeither test alone is sufficient for diagnosis.',
                colorVar: '--color-text-muted',
            };
        }
        // Neurologic presentation always recommends neurosyphilis workup
        if (presentation === 4 && (ntt === 1 || tt === 2)) {
            const pregNote = pregnant === 1 ? '\n\n⚠️ PREGNANT: Penicillin is the ONLY acceptable treatment. Desensitize if PCN-allergic.' : '';
            return {
                value: 'NEUROSYPHILIS EVALUATION',
                label: 'Neurologic symptoms with positive serology — LP recommended',
                description: 'Neurologic, ocular, or otic symptoms with positive syphilis serology require neurosyphilis evaluation.\n\nPerform LP for CSF-VDRL, cell count, protein.\n\nTreatment: IV aqueous crystalline penicillin G 18-24 million units/day (3-4M units q4h) × 10-14 days.\n\nOcular/otosyphilis: Treat as neurosyphilis REGARDLESS of CSF findings — do not delay treatment for LP results.' + pregNote,
                colorVar: '--color-danger',
            };
        }
        // Both reactive
        if (ntt === 1 && tt === 2) {
            if (history === 1) {
                const pregNote = pregnant === 1 ? '\n\n⚠️ PREGNANT: Must use penicillin. Desensitize if allergic. Monitor for Jarisch-Herxheimer reaction with fetal monitoring.' : '';
                return {
                    value: 'Possible Reinfection',
                    label: 'Compare current RPR titer to prior documented titer',
                    description: 'Both tests reactive in a previously treated patient. Compare quantitative RPR to prior post-treatment titer.\n\n• 4-fold titer rise (e.g., 1:4 → 1:16) = REINFECTION — re-treat per stage\n• Stable low titer = serofast state (~10% of treated patients) — may not need re-treatment\n\nTreponemal tests remain positive for life and cannot distinguish active from past infection.\n\nEvaluate for neurosyphilis if RPR ≥ 1:32 or neurologic symptoms present.' + pregNote,
                    colorVar: '--color-warning',
                };
            }
            let stageNote = '';
            if (presentation === 1)
                stageNote = '\n\nPrimary syphilis (chancre present): Benzathine PCN-G 2.4M units IM × 1 dose.';
            else if (presentation === 2)
                stageNote = '\n\nSecondary syphilis (rash/systemic): Benzathine PCN-G 2.4M units IM × 1 dose. Jarisch-Herxheimer reaction occurs in 75-90%.';
            else if (presentation === 3)
                stageNote = '\n\nTertiary syphilis: Rule out neurosyphilis first. Benzathine PCN-G 2.4M units IM weekly × 3 weeks.';
            else
                stageNote = '\n\nClassify stage based on clinical findings and time since acquisition to determine treatment regimen.';
            const pregNote = pregnant === 1 ? '\n\n⚠️ PREGNANT: Must use penicillin. Desensitize if allergic. Risk of congenital syphilis — urgent treatment required.' : '';
            return {
                value: 'ACTIVE SYPHILIS',
                label: 'Confirmed infection — treat per stage',
                description: 'Both nontreponemal and treponemal tests reactive in a patient without prior treatment history confirms active syphilis infection.' + stageNote + '\n\nCo-test for HIV, gonorrhea, chlamydia, hepatitis B/C.\nReport to public health. Notify and treat sexual partners.' + pregNote,
                colorVar: '--color-danger',
            };
        }
        // NTT nonreactive, TT reactive
        if (ntt === 0 && tt === 2) {
            if (history === 1) {
                return {
                    value: 'Previously Treated',
                    label: 'No treatment needed — treponemal tests remain positive for life',
                    description: 'Nonreactive NTT with reactive TT in a previously treated patient is the expected serologic pattern after successful treatment.\n\nTreponemal antibodies persist for life. The nonreactive NTT confirms adequate treatment response.\n\nNo further treatment needed unless new symptoms develop or new exposure occurs.',
                    colorVar: '--color-primary',
                };
            }
            if (presentation === 1) {
                const pregNote = pregnant === 1 ? '\n\n⚠️ PREGNANT: Treat empirically now. Must use penicillin.' : '';
                return {
                    value: 'Possible Early Primary',
                    label: 'TT seroconverts before NTT — treat if chancre present',
                    description: 'Reactive treponemal test with nonreactive NTT and a chancre present suggests very early primary syphilis (TT seroconverts 1-2 weeks before NTT).\n\nTreat empirically: Benzathine PCN-G 2.4M units IM × 1.\nRepeat RPR in 2-4 weeks to confirm seroconversion.\n\nAlternatively, dark-field microscopy of the lesion can provide immediate diagnosis if available.' + pregNote,
                    colorVar: '--color-warning',
                };
            }
            const pregNote = pregnant === 1 ? '\n\n⚠️ PREGNANT: Consider treatment for late latent syphilis to prevent congenital transmission. Must use penicillin.' : '';
            return {
                value: 'Prior Treated or Late Latent',
                label: 'Confirm with second treponemal test (different assay)',
                description: 'Reactive treponemal test with nonreactive NTT has several interpretations:\n\n• Previously treated syphilis (most common if prior history unknown)\n• Very late latent syphilis (NTT reverts in up to 25% of untreated late latent)\n• Very early primary syphilis (TT seroconverts before NTT)\n• False-positive TT (confirm with second, different treponemal test)\n\nIf reverse algorithm: confirm with TP-PA (if EIA/CIA was screening) or vice versa.\nIf second TT reactive + no prior treatment documented → consider late latent treatment (Benzathine PCN-G 2.4M IM weekly × 3).\nIf second TT nonreactive → likely false-positive (no treatment if low risk).' + pregNote,
                colorVar: '--color-warning',
            };
        }
        // NTT reactive, TT nonreactive
        if (ntt === 1 && tt === 1) {
            if (presentation === 2) {
                return {
                    value: 'Check for Prozone',
                    label: 'Request diluted/prozone-checked RPR',
                    description: 'Reactive NTT with nonreactive TT in a patient with secondary syphilis features (rash) raises concern for the PROZONE PHENOMENON.\n\nIn secondary syphilis, very high antibody titers can saturate the assay and paradoxically produce a false-negative or weakly reactive NTT.\n\nRequest a diluted/prozone-checked RPR from the laboratory.\n\nIf clinical suspicion remains high, treat empirically and repeat serologies.',
                    colorVar: '--color-warning',
                };
            }
            return {
                value: 'Biologic False Positive',
                label: 'No syphilis treatment indicated',
                description: 'Reactive NTT (RPR/VDRL) with nonreactive treponemal test most likely represents a biologic false-positive (BFP).\n\nCommon causes:\n• Pregnancy, autoimmune disease (SLE, antiphospholipid syndrome)\n• Acute febrile illness, recent vaccination\n• IV drug use, chronic liver disease, advanced age, malignancy, HIV\n\n• Acute BFP (< 6 months): usually low titer (≤ 1:8), transient\n• Chronic BFP (> 6 months): consider autoimmune workup (ANA, anti-dsDNA, anticardiolipin Ab)\n\nNo syphilis treatment needed. Consider repeating TT with different assay. Evaluate for underlying cause.',
                colorVar: '--color-primary',
            };
        }
        // Both nonreactive
        if (ntt === 0 && tt === 1) {
            if (presentation === 1) {
                const pregNote = pregnant === 1 ? '\n\n⚠️ PREGNANT: Treat empirically if chancre suspicious. Must use penicillin.' : '';
                return {
                    value: 'Possible Incubating',
                    label: 'Chancre present but seronegative — may be in window period',
                    description: 'Both tests nonreactive but chancre present suggests possible incubating syphilis (pre-seroconversion window).\n\nNTTs become reactive 1-4 weeks after chancre appears. Up to 30% of primary syphilis is seronegative.\n\nDark-field microscopy of the lesion if available (definitive).\nTreat empirically: Benzathine PCN-G 2.4M units IM × 1.\nRepeat serologies in 2-4 weeks.' + pregNote,
                    colorVar: '--color-warning',
                };
            }
            return {
                value: 'No Evidence of Syphilis',
                label: 'Syphilis excluded (or very early incubating)',
                description: 'Both nontreponemal and treponemal tests nonreactive. No serologic evidence of syphilis.\n\nIf recent exposure (< 90 days): may be within window period. Treat presumptively per partner notification protocol and repeat serologies in 2-4 weeks.\n\nIf no risk factors or exposure: syphilis excluded.\n\nConsider alternative diagnoses for presenting symptoms.',
                colorVar: '--color-primary',
            };
        }
        return {
            value: '--',
            label: 'Select all fields',
            description: 'Complete all fields to generate interpretation.',
            colorVar: '--color-text-muted',
        };
    },
};
// -------------------------------------------------------------------
// Meningitis Empiric Antibiotics Calculator
// -------------------------------------------------------------------
export const MENING_ABX_CALCULATOR = {
    id: 'mening-abx',
    title: 'Meningitis Empiric Abx',
    subtitle: 'Age & Risk-Based Antimicrobial Regimens',
    description: 'Provides exact empiric antibiotic dosing for suspected bacterial meningitis based on age, risk factors, and comorbidities. Includes pediatric regimens.',
    fields: [
        {
            name: 'age-group',
            label: 'Age Group',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Neonate (0-28 days)', points: 1 },
                { label: 'Infant (1-23 months)', points: 2 },
                { label: 'Child (2-17 years)', points: 3 },
                { label: 'Adult 18-49 years', points: 4 },
                { label: 'Adult ≥50 years', points: 5 },
            ],
        },
        {
            name: 'weight',
            label: 'Weight',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'kg',
            description: 'For weight-based dosing',
        },
        {
            name: 'immunocompromised',
            label: 'Immunocompromised?',
            type: 'toggle',
            points: 1,
            description: 'HIV, transplant, immunosuppressants, cancer',
        },
        {
            name: 'pregnant',
            label: 'Pregnant?',
            type: 'toggle',
            points: 1,
            description: '10-20× increased Listeria risk',
        },
        {
            name: 'healthcare-associated',
            label: 'Healthcare-Associated?',
            type: 'toggle',
            points: 1,
            description: 'Recent neurosurgery, shunts, CSF leak, basilar skull fx',
        },
        {
            name: 'encephalitis',
            label: 'Encephalitis Features?',
            type: 'toggle',
            points: 1,
            description: 'Focal deficits, seizures, personality changes',
        },
        {
            name: 'pcn-allergy',
            label: 'Penicillin Allergy?',
            type: 'toggle',
            points: 1,
            description: 'Severe/anaphylactic reaction',
        },
    ],
    results: [],
    thresholdNote: 'Give antibiotics within 1 HOUR of suspicion. Give dexamethasone WITH or up to 15-20 min BEFORE first antibiotic dose.',
    citations: [
        'van de Beek D, et al. ESCMID guideline: diagnosis and treatment of acute bacterial meningitis. Clin Microbiol Infect. 2016;22:S37-S62.',
        'Tunkel AR, et al. Practice guidelines for the management of bacterial meningitis. Clin Infect Dis. 2004;39(9):1267-1284.',
        'AAP Red Book 2024.',
    ],
    computeResult: (values) => {
        const ageGroup = values['age-group'] || 0;
        const weight = values['weight'] || 0;
        const immuno = values['immunocompromised'] || 0;
        const pregnant = values['pregnant'] || 0;
        const hcAssoc = values['healthcare-associated'] || 0;
        const enceph = values['encephalitis'] || 0;
        const pcnAllergy = values['pcn-allergy'] || 0;
        if (ageGroup === 0) {
            return {
                value: '—',
                label: 'Select Age Group',
                description: 'Select patient age group to generate empiric regimen.',
                colorVar: '--color-text-secondary',
            };
        }
        let drugs = [];
        let targets = '';
        let notes = [];
        const needsListeria = ageGroup === 1 || ageGroup === 5 || immuno === 1 || pregnant === 1;
        // Healthcare-associated takes priority
        if (hcAssoc === 1) {
            targets = 'MRSA, Pseudomonas, gram-negatives';
            if (weight > 0) {
                const vancDose = Math.round(weight * 17.5);
                drugs.push(`Vancomycin ${vancDose} mg IV q8-12h (15-20 mg/kg)`);
            }
            else {
                drugs.push('Vancomycin 15-20 mg/kg IV q8-12h');
            }
            drugs.push('Meropenem 2 g IV q8h (or Cefepime 2 g IV q8h)');
            notes.push('Covers MRSA + Pseudomonas + resistant gram-negatives');
            notes.push('CSF lactate is particularly useful — postop inflammation does NOT affect lactate');
        }
        // Neonates (0-28 days)
        else if (ageGroup === 1) {
            targets = 'GBS, E. coli, Listeria, HSV';
            if (weight > 0) {
                const ampDose = Math.round(weight * 100);
                const cefoDose = Math.round(weight * 50);
                const acycDose = Math.round(weight * 20);
                drugs.push(`Ampicillin ${ampDose} mg IV q6h (100 mg/kg/dose)`);
                drugs.push(`Cefotaxime ${cefoDose} mg IV q6h (50 mg/kg/dose) OR Gentamicin 4-5 mg/kg IV q24h`);
                drugs.push(`Acyclovir ${acycDose} mg IV q8h (20 mg/kg/dose) — HSV coverage`);
            }
            else {
                drugs.push('Ampicillin 100 mg/kg IV q6h');
                drugs.push('Cefotaxime 50 mg/kg IV q6h OR Gentamicin 4-5 mg/kg IV q24h');
                drugs.push('Acyclovir 20 mg/kg IV q8h — HSV coverage');
            }
            notes.push('⚠️ Use CEFOTAXIME, not ceftriaxone, in neonates (bilirubin displacement)');
            notes.push('HSV encephalitis is common in neonates — always cover');
        }
        // Infants (1-23 months)
        else if (ageGroup === 2) {
            targets = 'S. pneumoniae, N. meningitidis, H. influenzae, Listeria (if <3 mo)';
            if (weight > 0) {
                const ctrxDose = Math.round(weight * 50);
                const vancDose = Math.round(weight * 15);
                drugs.push(`Ceftriaxone ${ctrxDose} mg IV q12h (50 mg/kg/dose, max 2g)`);
                drugs.push(`Vancomycin ${vancDose} mg IV q6h (15 mg/kg/dose)`);
                if (ageGroup === 2 && weight < 10) { // <3 months proxy
                    const ampDose = Math.round(weight * 75);
                    drugs.push(`Ampicillin ${ampDose} mg IV q6h (75 mg/kg/dose) — Listeria coverage if <3 months`);
                }
            }
            else {
                drugs.push('Ceftriaxone 50 mg/kg IV q12h (max 2 g/dose)');
                drugs.push('Vancomycin 15 mg/kg IV q6h');
                drugs.push('Consider Ampicillin 75 mg/kg IV q6h if <3 months (Listeria)');
            }
            notes.push('Dexamethasone 0.15 mg/kg IV q6h × 2-4 days — give BEFORE or WITH antibiotics');
        }
        // Children (2-17 years)
        else if (ageGroup === 3) {
            targets = 'S. pneumoniae, N. meningitidis';
            if (weight > 0) {
                const ctrxDose = Math.min(Math.round(weight * 50), 2000);
                const vancDose = Math.round(weight * 15);
                const dexDose = Math.round(weight * 0.15 * 10) / 10;
                drugs.push(`Ceftriaxone ${ctrxDose} mg IV q12h (50 mg/kg, max 2g)`);
                drugs.push(`Vancomycin ${vancDose} mg IV q6h (15 mg/kg)`);
                drugs.push(`Dexamethasone ${dexDose} mg IV q6h × 2-4 days`);
            }
            else {
                drugs.push('Ceftriaxone 50 mg/kg IV q12h (max 2 g/dose)');
                drugs.push('Vancomycin 15 mg/kg IV q6h');
                drugs.push('Dexamethasone 0.15 mg/kg IV q6h × 2-4 days');
            }
        }
        // Adult 18-49
        else if (ageGroup === 4 && !needsListeria) {
            targets = 'S. pneumoniae, N. meningitidis';
            drugs.push('Ceftriaxone 2 g IV q12h');
            if (weight > 0) {
                const vancDose = Math.round(weight * 17.5);
                drugs.push(`Vancomycin ${vancDose} mg IV q8-12h (15-20 mg/kg)`);
                const dexDose = Math.round(weight * 0.15 * 10) / 10;
                drugs.push(`Dexamethasone ${dexDose} mg IV q6h × 2-4 days`);
            }
            else {
                drugs.push('Vancomycin 15-20 mg/kg IV q8-12h');
                drugs.push('Dexamethasone 0.15 mg/kg IV q6h × 2-4 days');
            }
        }
        // Adult ≥50 or Listeria risk
        else {
            targets = 'S. pneumoniae, N. meningitidis, L. monocytogenes';
            drugs.push('Ceftriaxone 2 g IV q12h');
            if (weight > 0) {
                const vancDose = Math.round(weight * 17.5);
                drugs.push(`Vancomycin ${vancDose} mg IV q8-12h (15-20 mg/kg)`);
                const dexDose = Math.round(weight * 0.15 * 10) / 10;
                drugs.push(`Dexamethasone ${dexDose} mg IV q6h × 2-4 days`);
            }
            else {
                drugs.push('Vancomycin 15-20 mg/kg IV q8-12h');
                drugs.push('Dexamethasone 0.15 mg/kg IV q6h × 2-4 days');
            }
            if (pcnAllergy === 1) {
                drugs.push('Meropenem 2 g IV q8h (replaces ceftriaxone + covers Listeria)');
                notes.push('Meropenem covers Listeria — ampicillin not needed');
            }
            else {
                drugs.push('Ampicillin 2 g IV q4h — Listeria coverage');
            }
            if (pregnant === 1) {
                notes.push('⚠️ Pregnant: 10-20× increased Listeria risk');
            }
            if (immuno === 1) {
                notes.push('⚠️ Immunocompromised: expanded pathogen coverage essential');
            }
        }
        // Add acyclovir for encephalitis
        if (enceph === 1) {
            if (weight > 0) {
                const acycDose = Math.round(weight * 10);
                drugs.push(`Acyclovir ${acycDose} mg IV q8h (10 mg/kg) — HSV encephalitis`);
            }
            else {
                drugs.push('Acyclovir 10 mg/kg IV q8h — HSV encephalitis');
            }
            notes.push('HSV encephalitis mortality: 70% untreated → 9% with acyclovir');
        }
        // PCN allergy notes
        if (pcnAllergy === 1 && ageGroup !== 5 && !needsListeria && hcAssoc !== 1) {
            notes.push('For severe PCN allergy: Meropenem 2 g IV q8h can replace ceftriaxone');
        }
        let desc = `**Targets:** ${targets}\n\n**REGIMEN:**\n`;
        drugs.forEach(d => { desc += `• ${d}\n`; });
        if (notes.length > 0) {
            desc += '\n**NOTES:**\n';
            notes.forEach(n => { desc += `• ${n}\n`; });
        }
        desc += '\n⏱️ Give antibiotics within 1 HOUR of suspicion — delays increase mortality.';
        return {
            value: drugs.length + ' drugs',
            label: 'Empiric Regimen',
            description: desc,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// LP Interpretation Calculator
// -------------------------------------------------------------------
export const LP_INTERP_CALCULATOR = {
    id: 'lp-interp',
    title: 'LP Interpretation',
    subtitle: 'CSF Pattern Analysis for CNS Infections',
    description: 'Analyzes CSF values to determine bacterial vs viral vs fungal meningitis pattern. Includes key biomarkers and diagnostic guidance.',
    fields: [
        {
            name: 'wbc',
            label: 'CSF WBC Count',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'cells/μL',
            description: 'Normal: <5 cells/μL',
        },
        {
            name: 'neutrophils',
            label: 'Neutrophil %',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: '%',
            description: 'Predominant cell type',
        },
        {
            name: 'csf-glucose',
            label: 'CSF Glucose',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'mg/dL',
            description: 'Normal: 40-70 mg/dL',
        },
        {
            name: 'serum-glucose',
            label: 'Serum Glucose',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'mg/dL',
            description: 'For CSF:serum ratio',
        },
        {
            name: 'protein',
            label: 'CSF Protein',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'mg/dL',
            description: 'Normal: <50 mg/dL',
        },
        {
            name: 'lactate',
            label: 'CSF Lactate',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'mg/dL',
            description: 'Normal: <35 mg/dL. Key discriminator.',
        },
        {
            name: 'opening-pressure',
            label: 'Opening Pressure',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'cm H₂O',
            description: 'Normal: <20 cm H₂O',
        },
        {
            name: 'gram-stain',
            label: 'Gram Stain Result',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not yet available', points: 0 },
                { label: 'Negative', points: 1 },
                { label: 'Gram-positive cocci', points: 2 },
                { label: 'Gram-negative diplococci', points: 3 },
                { label: 'Gram-positive rods', points: 4 },
                { label: 'Gram-negative rods', points: 5 },
            ],
        },
    ],
    results: [],
    thresholdNote: '6% of culture-proven bacterial meningitis cases have NO elevated WBC. 10% have lymphocyte-predominant CSF. When in doubt, treat as bacterial.',
    citations: [
        'Costerus JM, et al. Community-acquired bacterial meningitis. Curr Opin Infect Dis. 2017;30(1):135-141.',
        'Sakushima K, et al. CSF lactate for differentiating bacterial from aseptic meningitis: meta-analysis. J Infect. 2011;62(4):255-262.',
        'van de Beek D, et al. Clinical features and prognostic factors in adults with bacterial meningitis. NEJM. 2004;351(18):1849-1859.',
    ],
    computeResult: (values) => {
        const wbc = values['wbc'] ?? -1;
        const neut = values['neutrophils'] ?? -1;
        const csfGluc = values['csf-glucose'] ?? -1;
        const serumGluc = values['serum-glucose'] ?? -1;
        const protein = values['protein'] ?? -1;
        const lactate = values['lactate'] ?? -1;
        const op = values['opening-pressure'] ?? -1;
        const gram = values['gram-stain'] || 0;
        // Need at least WBC to interpret
        if (wbc < 0) {
            return {
                value: '—',
                label: 'Enter CSF Values',
                description: 'Enter CSF WBC count and other values for pattern analysis.',
                colorVar: '--color-text-secondary',
            };
        }
        // Calculate CSF:serum glucose ratio
        let glucRatio = -1;
        if (csfGluc > 0 && serumGluc > 0) {
            glucRatio = Math.round((csfGluc / serumGluc) * 100) / 100;
        }
        // Scoring for bacterial likelihood
        let bacterialPoints = 0;
        let viralPoints = 0;
        let fungalPoints = 0;
        const findings = [];
        // WBC analysis
        if (wbc < 5) {
            findings.push(`WBC: ${wbc} cells/μL — NORMAL`);
            viralPoints += 1;
        }
        else if (wbc >= 5 && wbc < 100) {
            findings.push(`WBC: ${wbc} cells/μL — mildly elevated (5-100)`);
            viralPoints += 1;
        }
        else if (wbc >= 100 && wbc < 1000) {
            findings.push(`WBC: ${wbc} cells/μL — moderately elevated`);
            bacterialPoints += 1;
        }
        else if (wbc >= 1000) {
            findings.push(`WBC: ${wbc} cells/μL — highly elevated (bacterial typical: 1000-5000)`);
            bacterialPoints += 2;
        }
        // Neutrophil predominance
        if (neut >= 0) {
            if (neut >= 80) {
                findings.push(`Neutrophils: ${neut}% — NEUTROPHIL predominant (bacterial pattern)`);
                bacterialPoints += 2;
            }
            else if (neut >= 50) {
                findings.push(`Neutrophils: ${neut}% — mixed cellularity`);
                bacterialPoints += 1;
            }
            else {
                findings.push(`Neutrophils: ${neut}% — LYMPHOCYTE predominant (viral/fungal pattern)`);
                viralPoints += 1;
                fungalPoints += 1;
            }
        }
        // CSF:serum glucose ratio
        if (glucRatio > 0) {
            if (glucRatio > 0.67) {
                findings.push(`CSF:serum glucose ratio: ${glucRatio} — NORMAL (>0.67)`);
                viralPoints += 1;
            }
            else if (glucRatio >= 0.36 && glucRatio <= 0.67) {
                findings.push(`CSF:serum glucose ratio: ${glucRatio} — mildly decreased`);
                bacterialPoints += 1;
            }
            else if (glucRatio < 0.36) {
                findings.push(`CSF:serum glucose ratio: ${glucRatio} — SIGNIFICANTLY LOW (<0.36, bacterial/fungal)`);
                bacterialPoints += 2;
                fungalPoints += 2;
            }
        }
        else if (csfGluc > 0) {
            if (csfGluc < 40) {
                findings.push(`CSF glucose: ${csfGluc} mg/dL — LOW (bacterial/fungal pattern)`);
                bacterialPoints += 1;
                fungalPoints += 1;
            }
            else {
                findings.push(`CSF glucose: ${csfGluc} mg/dL — normal range`);
            }
        }
        // Protein
        if (protein >= 0) {
            if (protein < 50) {
                findings.push(`CSF protein: ${protein} mg/dL — NORMAL (<50)`);
            }
            else if (protein >= 50 && protein < 135) {
                findings.push(`CSF protein: ${protein} mg/dL — mildly elevated`);
                viralPoints += 1;
            }
            else if (protein >= 135) {
                findings.push(`CSF protein: ${protein} mg/dL — ELEVATED (>135, bacterial pattern)`);
                bacterialPoints += 2;
            }
        }
        // Lactate — best discriminator
        if (lactate >= 0) {
            if (lactate < 35) {
                findings.push(`CSF lactate: ${lactate} mg/dL — NORMAL (<35, favors viral)`);
                viralPoints += 2;
            }
            else if (lactate >= 35) {
                findings.push(`CSF lactate: ${lactate} mg/dL — ELEVATED (≥35, 93% sens / 97% spec for BACTERIAL)`);
                bacterialPoints += 3;
            }
        }
        // Opening pressure
        if (op >= 0) {
            if (op < 20) {
                findings.push(`Opening pressure: ${op} cm H₂O — NORMAL (<20)`);
            }
            else if (op >= 20 && op < 40) {
                findings.push(`Opening pressure: ${op} cm H₂O — elevated`);
                bacterialPoints += 1;
            }
            else if (op >= 40) {
                findings.push(`Opening pressure: ${op} cm H₂O — MARKEDLY ELEVATED (39% of bacterial meningitis)`);
                bacterialPoints += 2;
                fungalPoints += 2;
            }
        }
        // Gram stain
        if (gram >= 2) {
            bacterialPoints += 5; // Definitive
            const organisms = {
                2: 'Gram-positive cocci (S. pneumoniae, S. aureus)',
                3: 'Gram-negative diplococci (N. meningitidis)',
                4: 'Gram-positive rods (L. monocytogenes)',
                5: 'Gram-negative rods (E. coli, Klebsiella, Pseudomonas)',
            };
            findings.push(`Gram stain: ${organisms[gram]} — BACTERIAL CONFIRMED`);
        }
        else if (gram === 1) {
            findings.push('Gram stain: Negative (does NOT exclude bacterial — 60-99% sensitivity)');
        }
        // Determine pattern
        let pattern;
        let label;
        let colorVar;
        let guidance;
        if (gram >= 2) {
            pattern = 'BACTERIAL — CONFIRMED';
            label = 'Bacterial Meningitis';
            colorVar = '--color-danger';
            guidance = 'Continue empiric antibiotics. Tailor based on sensitivities. Continue dexamethasone if S. pneumoniae.';
        }
        else if (bacterialPoints >= 5) {
            pattern = 'HIGH PROBABILITY BACTERIAL';
            label = 'Bacterial Pattern';
            colorVar = '--color-danger';
            guidance = 'Continue empiric antibiotics pending cultures/PCR. Continue dexamethasone. Admit to ICU or monitored bed.';
        }
        else if (bacterialPoints >= 3 && bacterialPoints > viralPoints) {
            pattern = 'CONCERNING FOR BACTERIAL';
            label = 'Indeterminate — Treat as Bacterial';
            colorVar = '--color-warning';
            guidance = '6% of bacterial meningitis has normal WBC. 10% has lymphocyte predominance. TREAT AS BACTERIAL until cultures negative. Continue dexamethasone.';
        }
        else if (fungalPoints >= 4) {
            pattern = 'FUNGAL PATTERN';
            label = 'Suspect Fungal';
            colorVar = '--color-warning';
            guidance = 'Lymphocyte predominant + very low glucose + elevated OP = fungal pattern. Send CSF CrAg. ID consultation for antifungal therapy. Do NOT give corticosteroids.';
        }
        else if (viralPoints >= 3 && bacterialPoints < 2) {
            pattern = 'VIRAL PATTERN';
            label = 'Probable Viral';
            colorVar = '--color-primary';
            guidance = 'Lymphocyte predominant, normal/mild glucose decrease, normal lactate = viral pattern. Add acyclovir if ANY encephalitis features. May be appropriate for discharge if nontoxic and symptoms controlled.';
        }
        else {
            pattern = 'EQUIVOCAL';
            label = 'Equivocal — Treat as Bacterial';
            colorVar = '--color-warning';
            guidance = 'Pattern does not clearly fit one category. TREAT AS BACTERIAL until cultures negative. Early bacterial meningitis may mimic viral patterns.';
        }
        let desc = `**PATTERN:** ${pattern}\n\n**FINDINGS:**\n`;
        findings.forEach(f => { desc += `• ${f}\n`; });
        desc += `\n**GUIDANCE:** ${guidance}`;
        return {
            value: pattern,
            label,
            description: desc,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// TB Calculators
// -------------------------------------------------------------------
export const TB_RISK_CALCULATOR = {
    id: 'tb-risk',
    title: 'R/O TB',
    subtitle: 'TB Risk Stratification',
    description: 'Clinical and epidemiologic risk assessment for active pulmonary tuberculosis. Guides testing urgency and isolation decisions.',
    fields: [
        { name: 'cough', label: 'Cough >2–3 weeks', type: 'toggle', points: 2 },
        { name: 'fever', label: 'Fevers or night sweats', type: 'toggle', points: 1 },
        { name: 'weightloss', label: 'Unexplained weight loss', type: 'toggle', points: 1 },
        { name: 'hemoptysis', label: 'Hemoptysis', type: 'toggle', points: 2 },
        { name: 'cxr', label: 'CXR: upper lobe infiltrate or cavitation', type: 'toggle', points: 3 },
        { name: 'exposure', label: 'Known TB exposure or close contact', type: 'toggle', points: 2 },
        { name: 'endemic', label: 'Birth/residence/travel in TB-endemic area', type: 'toggle', points: 1 },
        { name: 'hiv', label: 'HIV infection', type: 'toggle', points: 2 },
        { name: 'immunosuppressed', label: 'Other immunosuppression (TNF-α inhibitors, transplant, chronic steroids)', type: 'toggle', points: 1 },
        { name: 'congregate', label: 'Congregate setting (shelter, jail, long-term care)', type: 'toggle', points: 1 },
        { name: 'prior', label: 'Prior TB infection or incomplete treatment', type: 'toggle', points: 1 },
    ],
    results: [
        { min: 0, max: 2, label: 'Low Risk', risk: 'TB unlikely', mortality: 'Standard workup, no isolation needed', colorVar: '--color-primary' },
        { min: 3, max: 5, label: 'Moderate Risk', risk: 'TB possible', mortality: 'Obtain sputum AFB + NAA, consider isolation', colorVar: '--color-warning' },
        { min: 6, max: 10, label: 'High Risk', risk: 'TB probable', mortality: 'Isolate immediately, urgent AFB + NAA + culture, start empiric treatment if clinical suspicion high', colorVar: '--color-danger' },
        { min: 11, max: Infinity, label: 'Very High Risk', risk: 'TB very likely', mortality: 'Immediate isolation and empiric RIPE treatment while awaiting confirmatory testing', colorVar: '--color-danger' },
    ],
    thresholdNote: 'This tool aids clinical decision-making but does not replace clinical judgment. Any patient with concerning symptoms and risk factors should be evaluated with appropriate microbiologic testing.',
    citations: ['Bernardo J. Diagnosis of pulmonary tuberculosis disease in adults. UpToDate. Updated Jan 30, 2026.'],
};
export const TB_DRUG_CARD_CALCULATOR = {
    id: 'tb-drug-card',
    title: 'TB Drug Card',
    subtitle: 'Quick Weight-Based TB Dosing',
    description: 'Enter patient weight to calculate all first-line TB drug doses for the RIPE regimen.',
    fields: [
        { name: 'weight', label: 'Patient weight (kg)', type: 'number', points: 0 },
    ],
    results: [],
    computeResult: (values) => {
        const w = values['weight'] || 0;
        if (w <= 0)
            return { value: '--', label: 'Enter weight', description: 'Enter patient weight to calculate RIPE doses.', colorVar: '--color-primary' };
        const inh = Math.min(Math.round(w * 5), 300);
        const rif = Math.min(Math.round(w * 10), 600);
        const pza = Math.min(Math.round(w * 25), 2000);
        const emb = Math.min(Math.round(w * 15), 1600);
        const inhLatent = Math.min(Math.round(w * 15), 900);
        return {
            value: `${w} kg`,
            label: 'RIPE Dosing',
            description: `**DAILY RIPE REGIMEN (${w} KG):**\n• INH: **${inh} mg** daily (5 mg/kg, max 300)\n• RIF: **${rif} mg** daily (10 mg/kg, max 600)\n• PZA: **${pza} mg** daily (25 mg/kg, max 2000)\n• EMB: **${emb} mg** daily (15 mg/kg, max 1600)\n\n**ADJUNCTS:**\n• Pyridoxine (B6): **25–50 mg** daily (with INH)\n\n**LATENT TB (3HP WEEKLY):**\n• INH: **${inhLatent} mg** weekly (15 mg/kg, max 900)\n• Rifapentine: **900 mg** weekly`,
            colorVar: '--color-primary',
        };
    },
    thresholdNote: 'Doses shown are for daily administration. Max doses: INH 300 mg, RIF 600 mg, PZA 2000 mg, EMB 1600 mg. Always co-administer pyridoxine (B6) with isoniazid.',
    citations: ['Nahid P, et al. ATS/CDC/IDSA: treatment of drug-susceptible tuberculosis. Clin Infect Dis. 2016;63(7):e147-e195.'],
};
export const TB_INTERACTION_CALCULATOR = {
    id: 'tb-interaction',
    title: 'TB Drug Interactions',
    subtitle: 'Rifamycin / CYP3A4 Interaction Checker',
    description: 'Check for significant drug interactions between TB medications and concurrent drugs, especially antiretrovirals.',
    fields: [
        { name: 'rifampin', label: 'Patient is on RIFAMPIN', type: 'toggle', points: 0 },
        { name: 'rifabutin', label: 'Patient is on RIFABUTIN (alternative)', type: 'toggle', points: 0 },
        { name: 'bedaquiline', label: 'Patient is on BEDAQUILINE', type: 'toggle', points: 0 },
        { name: 'moxifloxacin', label: 'Patient is on MOXIFLOXACIN', type: 'toggle', points: 0 },
        { name: 'linezolid', label: 'Patient is on LINEZOLID', type: 'toggle', points: 0 },
        { name: 'pi', label: 'Concurrent: Protease inhibitor (atazanavir, darunavir, lopinavir)', type: 'toggle', points: 0 },
        { name: 'dtg', label: 'Concurrent: Dolutegravir (DTG)', type: 'toggle', points: 0 },
        { name: 'efv', label: 'Concurrent: Efavirenz (EFV)', type: 'toggle', points: 0 },
        { name: 'ral', label: 'Concurrent: Raltegravir (RAL)', type: 'toggle', points: 0 },
        { name: 'warfarin', label: 'Concurrent: Warfarin', type: 'toggle', points: 0 },
        { name: 'ocp', label: 'Concurrent: Oral contraceptives', type: 'toggle', points: 0 },
        { name: 'ssri', label: 'Concurrent: SSRI/SNRI', type: 'toggle', points: 0 },
        { name: 'methadone', label: 'Concurrent: Methadone', type: 'toggle', points: 0 },
    ],
    results: [],
    computeResult: (values) => {
        const warnings = [];
        const rif = values['rifampin'] === 1;
        const rib = values['rifabutin'] === 1;
        const bdq = values['bedaquiline'] === 1;
        const moxi = values['moxifloxacin'] === 1;
        const lzd = values['linezolid'] === 1;
        if (rif && values['pi'] === 1)
            warnings.push('⚠️ CONTRAINDICATED: Rifampin + PI — rifampin reduces PI levels by >75%. Use rifabutin instead.');
        if (rif && values['dtg'] === 1)
            warnings.push('⚠️ DOSE ADJUST: Rifampin + DTG — increase dolutegravir to 50 mg BID (from daily).');
        if (rif && values['efv'] === 1)
            warnings.push('✓ COMPATIBLE: Rifampin + EFV — standard doses, no adjustment needed.');
        if (rif && values['ral'] === 1)
            warnings.push('⚠️ DOSE ADJUST: Rifampin + RAL — increase raltegravir to 800 mg BID.');
        if (rif && values['warfarin'] === 1)
            warnings.push('⚠️ MAJOR: Rifampin + Warfarin — dramatically reduces warfarin levels. Requires frequent INR monitoring and significant dose increases (2-3×).');
        if (rif && values['ocp'] === 1)
            warnings.push('⚠️ MAJOR: Rifampin + OCP — reduces OCP efficacy. Use alternative contraception (barrier method or IUD).');
        if (rif && values['methadone'] === 1)
            warnings.push('⚠️ MAJOR: Rifampin + Methadone — reduces methadone levels by 33-68%. Monitor for withdrawal, increase methadone dose.');
        if (rif && bdq)
            warnings.push('⚠️ CONTRAINDICATED: Rifampin + Bedaquiline — rifampin reduces bedaquiline levels by 50%. Do NOT combine.');
        if (rib && values['pi'] === 1)
            warnings.push('⚠️ DOSE ADJUST: Rifabutin + PI — reduce rifabutin to 150 mg daily or 300 mg 3×/week. Monitor.');
        if (rib && values['dtg'] === 1)
            warnings.push('✓ COMPATIBLE: Rifabutin + DTG — standard doses.');
        if (rib && values['efv'] === 1)
            warnings.push('⚠️ DOSE ADJUST: Rifabutin + EFV — increase rifabutin to 450-600 mg daily.');
        if (bdq && moxi)
            warnings.push('⚠️ QTc RISK: Bedaquiline + Moxifloxacin — both prolong QTc. Mandatory monthly ECG monitoring. Hold if QTc >500 ms.');
        if (lzd && values['ssri'] === 1)
            warnings.push('⚠️ SEROTONIN SYNDROME: Linezolid + SSRI/SNRI — linezolid is a weak MAOI. Risk of serotonin syndrome. Avoid if possible or monitor closely.');
        if (lzd && values['methadone'] === 1)
            warnings.push('⚠️ SEROTONIN RISK: Linezolid + Methadone — potential serotonin syndrome risk. Monitor.');
        if (warnings.length === 0) {
            return { value: '0', label: 'No Interactions Detected', description: 'Select TB drugs and concurrent medications to check for interactions.', colorVar: '--color-primary' };
        }
        return {
            value: `${warnings.length}`,
            label: `${warnings.length} Interaction(s) Found`,
            description: warnings.join(' | '),
            colorVar: warnings.some(w => w.includes('CONTRAINDICATED')) ? '--color-danger' : '--color-warning',
        };
    },
    thresholdNote: 'This checker covers major TB drug interactions. It is NOT comprehensive. Always verify with a pharmacist or drug interaction database for complete assessment.',
    citations: ['Brust JCM. Treatment of pulmonary TB in adults with HIV infection. UpToDate. Updated Feb 2026.', 'Heysell SK. Treatment of drug-resistant pulmonary tuberculosis. UpToDate. Updated Jan 2026.'],
};
export const TB_DURATION_CALCULATOR = {
    id: 'tb-duration',
    title: 'TB Duration',
    subtitle: 'Treatment Duration Guide',
    description: 'Determines recommended treatment duration based on clinical factors: cavitary disease, culture status, and HIV.',
    fields: [
        { name: 'cavitary', label: 'Cavitary disease on initial CXR', type: 'toggle', points: 1 },
        { name: 'culture2mo', label: 'Positive sputum culture at 2 months', type: 'toggle', points: 2 },
        { name: 'hiv', label: 'HIV co-infection', type: 'toggle', points: 0 },
        { name: 'pza_omit', label: 'Pyrazinamide omitted (hepatotoxicity or contraindication)', type: 'toggle', points: 2 },
        { name: 'fourmonth', label: 'Eligible for 4-month rifapentine-moxifloxacin regimen', type: 'toggle', points: 0 },
    ],
    results: [],
    computeResult: (values) => {
        const cavitary = values['cavitary'] === 1;
        const pos2mo = values['culture2mo'] === 1;
        // Note: hiv field captured for future HIV-specific guidance
        const pzaOmit = values['pza_omit'] === 1;
        const fourMonth = values['fourmonth'] === 1;
        if (fourMonth && !cavitary && !pos2mo && !pzaOmit) {
            return {
                value: '4 mo',
                label: '4 Months (17 Weeks)',
                description: 'Eligible for shortened rifapentine-moxifloxacin regimen. Must meet ALL selection criteria: age ≥12, non-cavitary, drug-susceptible, smear ≤2+, HIV-negative or CD4 >100. Regimen: INH + Rifapentine + Moxifloxacin + PZA (2 months) → INH + Rifapentine + Moxifloxacin (2 months)',
                colorVar: '--color-primary',
            };
        }
        if (pzaOmit) {
            return {
                value: '9 mo',
                label: '9 Months Minimum',
                description: 'Pyrazinamide omitted — must extend total treatment to 9 months (2-month intensive with INH + RIF + EMB, then 7-month continuation with INH + RIF). Without PZA, the sterilizing effect is reduced and longer treatment is needed to prevent relapse.',
                colorVar: '--color-warning',
            };
        }
        if (pos2mo) {
            return {
                value: '9 mo',
                label: '9 Months Minimum',
                description: cavitary
                    ? 'Positive culture at 2 months — extend continuation phase to 7 months (9 months total). Repeat DST. Ensure DOT adherence. Cavitary disease + positive 2-month culture = highest relapse risk. Expert consultation recommended.'
                    : 'Positive culture at 2 months — extend continuation phase to 7 months (9 months total). Repeat DST. Ensure DOT adherence. Reassess adherence, drug interactions, and consider therapeutic drug monitoring.',
                colorVar: '--color-danger',
            };
        }
        if (cavitary) {
            return {
                value: '9 mo',
                label: '9 Months (Consider)',
                description: 'Cavitary disease with negative 2-month culture — consider extending to 9 months total (7-month continuation). Cavitary disease increases relapse risk even with negative 2-month cultures. Extension is recommended but not mandatory in all cases.',
                colorVar: '--color-warning',
            };
        }
        return {
            value: '6 mo',
            label: '6 Months (Standard)',
            description: 'Standard RIPE regimen: 2-month intensive phase (RIPE daily) → 4-month continuation phase (INH + RIF daily or 3×/week by DOT). Completion criteria: ≥6 months total, ≥4 months continuation, and ≥2 negative cultures during continuation.',
            colorVar: '--color-primary',
        };
    },
    thresholdNote: 'Duration recommendations are based on ATS/CDC/IDSA 2016 guidelines and CDC 2022 interim guidance. HIV patients follow the same durations with ARV interaction management.',
    citations: ['Sterling TR. Treatment of drug-susceptible pulmonary tuberculosis. UpToDate. Updated Nov 2025.', 'CDC. Interim guidance: 4-month rifapentine-moxifloxacin regimen. MMWR. 2022.'],
};
// -------------------------------------------------------------------
// Botulism Calculators
// -------------------------------------------------------------------
export const BOT_TYPES_CALCULATOR = {
    id: 'bot-types',
    title: 'Botulism Types',
    subtitle: 'Transmission Categories',
    description: 'Different forms of botulism have different sources, populations, and management nuances.',
    fields: [
        { name: 'type', label: 'Suspected Type', type: 'select', points: 0, selectOptions: [
                { label: 'Foodborne (contaminated food)', points: 1 },
                { label: 'Wound (IVDU, trauma)', points: 2 },
                { label: 'Infant (honey, soil exposure)', points: 3 },
                { label: 'Iatrogenic (Botox complication)', points: 4 },
                { label: 'Inhalational (bioterrorism)', points: 5 },
            ] },
    ],
    results: [],
    thresholdNote: 'All types: same toxin mechanism, different sources.',
    citations: ['Sobel J. Botulism. Clin Infect Dis. 2005;41(8):1167-1173.'],
    computeResult: (values) => {
        const type = values['type'] || 1;
        const types = {
            1: { name: 'FOODBORNE', desc: '**Source:** Preformed toxin in contaminated food\n\n**Classic sources:**\n- Home-canned vegetables\n- Fermented fish\n- Improperly stored food\n\n**Onset:** 12-36 hours (range 6h-10d)\n\n**Clues:**\n- GI symptoms may precede neuro\n- Cluster outbreaks\n\n**Management:**\n- Antitoxin (BAT)\n- Supportive care\n- Report to health department' },
            2: { name: 'WOUND', desc: '**Source:** C. botulinum colonizes wound, produces toxin in vivo\n\n**Risk factors:**\n- Black tar heroin injection (most common now)\n- Skin popping\n- Traumatic wounds\n- Sinusitis (intranasal cocaine)\n\n**Management:**\n- Antitoxin (BAT)\n- Wound debridement\n- Antibiotics (metronidazole or penicillin)\n- NO aminoglycosides' },
            3: { name: 'INFANT', desc: '**Source:** Ingested spores colonize infant gut\n\n**Age:** <1 year (usually 2-6 months)\n\n**Sources:**\n- Honey (classic)\n- Soil/dust\n- Corn syrup\n\n**Presentation:**\n- Constipation (often first sign)\n- Poor feeding, weak cry\n- Hypotonia ("floppy baby")\n- Descending paralysis\n\n**Management:**\n- BabyBIG (NOT BAT)\n- NO antibiotics (may worsen by lysing bacteria)\n- Contact CA Infant Botulism Program' },
            4: { name: 'IATROGENIC', desc: '**Source:** Therapeutic/cosmetic botulinum toxin\n\n**Presentations:**\n- Local spread from injection site\n- Systemic weakness (rare)\n- Usually with high doses\n\n**Management:**\n- Supportive care\n- Antitoxin controversial (not FDA approved for this)\n- Usually self-limited' },
            5: { name: 'INHALATIONAL', desc: '**Source:** Aerosolized toxin (weaponized)\n\n**Bioterrorism concern:**\n- NOT naturally occurring\n- Would present as outbreak without food source\n\n**Onset:** 12-80 hours\n\n**Management:**\n- Same as foodborne\n- Antitoxin (BAT)\n- Notify public health immediately\n- Mass casualty protocols' },
        };
        const t = types[type];
        return {
            value: t.name,
            label: 'Botulism Type',
            description: t.desc,
            colorVar: '--color-warning',
        };
    },
};
export const BOT_ANTITOXIN_CALCULATOR = {
    id: 'bot-antitoxin',
    title: 'Antitoxin Guide',
    subtitle: 'BAT vs BabyBIG',
    description: 'Botulism antitoxin prevents progression but does not reverse existing paralysis. Give early.',
    fields: [
        { name: 'age', label: 'Patient Age', type: 'select', points: 0, selectOptions: [
                { label: 'Infant (<1 year)', points: 1 },
                { label: 'Child/Adult', points: 2 },
            ] },
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
    ],
    results: [],
    thresholdNote: 'BAT from CDC (770-488-7100). BabyBIG from CA IBTPP (510-231-7600).',
    citations: ['CDC. Botulism antitoxin release. Emergency Operations Center. Updated 2023.'],
    computeResult: (values) => {
        const age = values['age'] || 2;
        const weight = values['weight'] || 70;
        if (age === 1) {
            return {
                value: 'BabyBIG',
                label: 'Infant Botulism',
                description: `**BabyBIG (Botulism Immune Globulin IV):**\n\n**Dose:** 50 mg/kg (0.5 mL/kg) IV\nFor ${weight} kg infant: ${Math.round(weight * 0.5)} mL\n\n**Administration:**\n- Infuse at 0.5 mL/kg/hr initially\n- Increase to 1.0 mL/kg/hr if tolerated\n- Single dose only\n\n**How to Obtain:**\nCalifornia Infant Botulism Program\n**510-231-7600** (24/7)\n\n**Cost:** ~$45,000 (but reduces hospitalization from 5.5 to 2.5 weeks)\n\n**DO NOT give BAT to infants** (equine product, higher reaction risk)`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'BAT',
            label: 'Heptavalent Botulism Antitoxin',
            description: `**BAT (Botulism Antitoxin Heptavalent):**\n\n**Covers:** Types A, B, C, D, E, F, G\n\n**Dose:** One vial IV (diluted 1:10 in NS)\n- Infuse over 30-60 min (can extend if reaction)\n\n**How to Obtain:**\nCDC Emergency Operations\n**770-488-7100** (24/7)\n\n**Pre-treatment:**\n- Skin test (per CDC protocol)\n- Have epinephrine ready\n- ~10% mild allergic reactions\n- <2% serious reactions\n\n**Timing:** Give as soon as suspected. Does not reverse existing paralysis but prevents progression.`,
            colorVar: '--color-danger',
        };
    },
};
export const BOT_TIMELINE_CALCULATOR = {
    id: 'bot-timeline',
    title: 'Botulism Timeline',
    subtitle: 'Clinical Progression',
    description: 'Expected timeline of botulism symptoms and recovery.',
    fields: [
        { name: 'days', label: 'Days Since Symptom Onset', type: 'number', points: 0, unit: 'days' },
        { name: 'ventilated', label: 'Currently ventilated', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Recovery is SLOW (weeks to months). Set expectations.',
    citations: ['Sobel J. Botulism. Clin Infect Dis. 2005;41(8):1167-1173.'],
    computeResult: (values) => {
        const days = values['days'] || 1;
        const vent = values['ventilated'] || 0;
        return {
            value: 'WEEKS-MONTHS',
            label: 'Recovery Timeline',
            description: `**Day ${days} of illness**\n\n**Typical Progression:**\n- Days 1-3: Cranial nerve symptoms (blurred vision, diplopia, dysphagia)\n- Days 3-7: Descending weakness, respiratory failure possible\n- Weeks 1-2: Nadir of weakness\n- Weeks 2-8: Gradual improvement begins\n- Months 1-3: Functional recovery\n- Up to 1 year: Full recovery possible\n\n${vent ? '**Ventilation Duration:**\nAverage 2-8 weeks\nSome patients require months\n' : ''}\n**Key Points:**\n- Antitoxin prevents progression but doesn\'t speed recovery\n- Fatigue may persist for months\n- Most patients recover fully (95%+)\n- Set realistic expectations for family`,
            colorVar: '--color-warning',
        };
    },
};
export const BOT_IVDU_CALCULATOR = {
    id: 'bot-ivdu',
    title: 'Wound Botulism (IVDU)',
    subtitle: 'Black Tar Heroin Associated',
    description: 'Wound botulism from black tar heroin injection is now the most common form in adults.',
    fields: [
        { name: 'ivdu', label: 'IVDU history', type: 'toggle', points: 2 },
        { name: 'abscess', label: 'Skin abscess/wound', type: 'toggle', points: 2 },
        { name: 'skin-popping', label: 'Subcutaneous injection ("skin popping")', type: 'toggle', points: 2 },
        { name: 'descending', label: 'Descending paralysis', type: 'toggle', points: 1 },
    ],
    results: [
        { min: -Infinity, max: 2, label: 'Low Risk', risk: 'Unlikely wound botulism', mortality: 'Consider other causes', colorVar: '--color-primary' },
        { min: 2, max: 4, label: 'Moderate Risk', risk: 'Consider wound botulism', mortality: 'Examine all injection sites', colorVar: '--color-warning' },
        { min: 4, max: Infinity, label: 'High Risk', risk: 'Likely wound botulism', mortality: 'Treat empirically', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Black tar heroin + weakness = wound botulism until proven otherwise.',
    citations: ['Werner SB, et al. Wound botulism in California, 1951-1998. Clin Infect Dis. 2000;31(4):1018-1024.'],
};
export const BOT_INFANT_CALCULATOR = {
    id: 'bot-infant',
    title: 'Infant Botulism',
    subtitle: 'BabyBIG Guide',
    description: 'Infant botulism requires BabyBIG (not BAT). Contact CA Infant Botulism Program.',
    fields: [
        { name: 'weight', label: 'Infant Weight', type: 'number', points: 0, unit: 'kg' },
        { name: 'symptoms', label: 'Symptoms Present', type: 'select', points: 0, selectOptions: [
                { label: 'Constipation only', points: 1 },
                { label: 'Constipation + weak cry/poor feeding', points: 2 },
                { label: 'Hypotonia ("floppy baby")', points: 3 },
                { label: 'Respiratory compromise', points: 4 },
            ] },
    ],
    results: [],
    thresholdNote: 'BabyBIG reduces hospital stay from 5.5 to 2.5 weeks. Give early.',
    citations: ['Arnon SS, et al. Human botulism immune globulin for infant botulism. N Engl J Med. 2006;354(5):462-471.'],
    computeResult: (values) => {
        const weight = values['weight'] || 5;
        const dose = Math.round(weight * 0.5 * 10) / 10;
        return {
            value: `${dose} mL BabyBIG`,
            label: 'Infant Botulism Treatment',
            description: `**BabyBIG Dose:** 50 mg/kg (0.5 mL/kg)\nFor ${weight} kg infant: ${dose} mL IV\n\n**Contact:**\nCA Infant Botulism Treatment & Prevention Program\n**510-231-7600** (24/7)\n\n**Administration:**\n- Single dose IV\n- Start at 0.5 mL/kg/hr, increase to 1.0 mL/kg/hr\n- Infuse over 1-2 hours total\n\n**Key Points:**\n- Human-derived (safer than equine BAT)\n- Give as soon as suspected\n- DO NOT give antibiotics (may worsen by releasing toxin)\n- Supportive care, feeding support\n- Avoid honey, corn syrup in infants <1 year`,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// Measles Tools
// -------------------------------------------------------------------
export const MEASLES_IMMUNITY_CALCULATOR = {
    id: 'measles-immunity',
    title: 'Measles Immunity Check',
    subtitle: 'Evidence of Immunity Assessment',
    description: 'Determines if patient has evidence of presumptive immunity to measles.',
    fields: [
        { name: 'mmr2', label: '2 doses MMR documented', type: 'toggle', points: 3, description: 'Written documentation of 2 doses, ≥28 days apart' },
        { name: 'igg', label: 'Positive measles IgG', type: 'toggle', points: 3, description: 'Laboratory evidence of immunity' },
        { name: 'prior', label: 'Prior lab-confirmed measles', type: 'toggle', points: 3, description: 'Previous documented infection' },
        { name: 'born', label: 'Born before 1957 (US)', type: 'toggle', points: 3, description: 'Considered immune due to natural exposure' },
    ],
    results: [
        { min: 3, max: Infinity, label: 'Immune', risk: 'Evidence of Immunity', mortality: 'Patient has presumptive immunity. Breakthrough possible but rare (3-7%). Consider alternative diagnoses.', colorVar: '--color-primary' },
        { min: 0, max: 3, label: 'Susceptible', risk: 'No Evidence of Immunity', mortality: 'Patient is susceptible. Maintain airborne isolation. Pursue testing and consider PEP for contacts.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'MMR vaccine: 93% effective (1 dose), 97% effective (2 doses). Breakthrough measles is typically milder.',
    citations: [
        'CDC. Prevention of Measles, Rubella, Congenital Rubella Syndrome, and Mumps. MMWR Recomm Rep. 2013;62(RR-4):1-34.',
    ],
};
export const MEASLES_PEP_CALCULATOR = {
    id: 'measles-pep',
    title: 'Measles PEP Guide',
    subtitle: 'Post-Exposure Prophylaxis',
    description: 'Guides post-exposure prophylaxis for measles contacts based on timing and patient factors.',
    fields: [
        { name: 'hours', label: 'Hours since exposure', type: 'number', points: 0, valueIsPoints: true },
        { name: 'immunocomp', label: 'Immunocompromised', type: 'toggle', points: 0 },
        { name: 'pregnant', label: 'Pregnant', type: 'toggle', points: 0 },
        { name: 'infant', label: 'Infant <12 months', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'MMR PEP within 72h. IG PEP within 6 days. Coordinate with public health.',
    citations: [
        'CDC. Post-Exposure Prophylaxis for Measles. 2025.',
        'AAP Red Book. Measles. 2024.',
    ],
    computeResult: (values) => {
        const hours = values['hours'] || 0;
        const immunocomp = values['immunocomp'] || 0;
        const pregnant = values['pregnant'] || 0;
        const infant = values['infant'] || 0;
        const days = hours / 24;
        if (days > 6) {
            return { value: 'Too Late', label: 'PEP Window Closed', description: 'Beyond 6-day window for PEP. Monitor for symptoms. Isolate if symptomatic.', colorVar: '--color-danger' };
        }
        if (immunocomp || pregnant) {
            return { value: 'IG', label: 'Immune Globulin', description: 'INTRAMUSCULAR IG: 0.5 mL/kg (max 15 mL)\nOR IV IG: 400 mg/kg\n\nWithin 6 days of exposure.\n\nMMR contraindicated in immunocompromised and pregnant patients.\n\nIsolate and monitor for symptoms for 28 days after IG.', colorVar: '--color-warning' };
        }
        if (infant) {
            return { value: 'IG', label: 'Immune Globulin', description: 'For infants 0-5 months: IG 0.5 mL/kg IM\nFor infants 6-11 months: MMR (0.5 mL SC) preferred if within 72h, or IG if 3-6 days\n\nInfants <12mo who receive MMR still need 2 doses at ≥12mo.', colorVar: '--color-warning' };
        }
        if (days <= 3) {
            return { value: 'MMR', label: 'MMR Vaccine', description: 'GIVE MMR VACCINE NOW\n\n0.5 mL subcutaneous injection.\n\nMost effective within 72 hours of exposure.\n\nHealthy, non-pregnant contacts ≥12 months: MMR is preferred PEP.', colorVar: '--color-primary' };
        }
        return { value: 'IG', label: 'Immune Globulin', description: '72h-6 day window: IG may be considered.\n\n0.5 mL/kg IM (max 15 mL) OR 400 mg/kg IV.\n\nMMR less effective after 72h but can still be given.', colorVar: '--color-warning' };
    },
};
export const MEASLES_VITAMIN_A_CALCULATOR = {
    id: 'measles-vitamin-a',
    title: 'Vitamin A Dosing',
    subtitle: 'WHO Recommended Doses',
    description: 'Weight-based vitamin A dosing for measles. Reduces mortality and complication rates.',
    fields: [
        { name: 'age', label: 'Age category', type: 'select', points: 0, hideOptionPoints: true, selectOptions: [
                { label: 'Select age', points: 0 },
                { label: '<6 months', points: 1 },
                { label: '6-11 months', points: 2 },
                { label: '≥12 months', points: 3 },
            ] },
    ],
    results: [],
    thresholdNote: 'Give 2 doses: one on day 1, one on day 2. Give to ALL children with severe measles.',
    citations: [
        'WHO. Vitamin A supplementation in measles. 2017.',
        'Huiming Y, et al. Vitamin A for treating measles in children. Cochrane Database Syst Rev. 2005.',
    ],
    computeResult: (values) => {
        const age = values['age'] || 0;
        const doses = {
            1: ['50,000 IU', '<6 months'],
            2: ['100,000 IU', '6-11 months'],
            3: ['200,000 IU', '≥12 months'],
        };
        if (!doses[age]) {
            return {
                value: 'See Doses',
                label: 'Vitamin A by Age',
                description: 'VITAMIN A DOSING (oral, 2 doses - Day 1 and Day 2):\n\n• <6 months: 50,000 IU (2 doses)\n• 6-11 months: 100,000 IU (2 doses)\n• ≥12 months: 200,000 IU (2 doses)\n\nREDUCES:\n• Mortality by 50-80%\n• Pneumonia severity\n• Diarrheal complications\n• Corneal ulceration\n\nGive to ALL children with measles, especially severe cases, immunocompromised, or malnourished.',
                colorVar: '--color-primary',
            };
        }
        const [dose, band] = doses[age];
        return {
            value: dose,
            label: `Vitamin A PO, ${band}`,
            description: `**DOSE:** ${dose} by mouth once daily for 2 days (Day 1 and Day 2).\n\n**FULL TABLE:**\n• <6 months: 50,000 IU (2 doses)\n• 6-11 months: 100,000 IU (2 doses)\n• ≥12 months: 200,000 IU (2 doses)\n\n**REDUCES:** mortality by 50-80%, pneumonia severity, diarrheal complications, corneal ulceration.\n\nGive to ALL children with measles, especially severe cases, immunocompromised, or malnourished.`,
            colorVar: '--color-primary',
        };
    },
};
export const TET_SPATULA_CALCULATOR = {
    id: 'tet-spatula',
    title: 'Spatula Test',
    subtitle: 'Clinical test for tetanus diagnosis',
    description: 'The spatula test is a bedside clinical test with high sensitivity (94%) and specificity (100%) for tetanus. A positive test is jaw spasm (bite reflex) when the posterior pharynx is touched.',
    fields: [
        {
            name: 'test-result',
            label: 'Spatula Test Result',
            type: 'select',
            points: 0,
            description: 'Touch posterior pharynx with tongue depressor',
            selectOptions: [
                { label: 'Not performed', points: 0 },
                { label: 'Normal gag reflex (negative)', points: 1 },
                { label: 'Jaw spasm / bites spatula (positive)', points: 2 },
            ],
        },
        {
            name: 'trismus',
            label: 'Trismus (lockjaw) present?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No — normal mouth opening', points: 0 },
                { label: 'Yes — restricted jaw opening', points: 1 },
            ],
        },
        {
            name: 'spasms',
            label: 'Muscle spasms or rigidity?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Localized rigidity', points: 1 },
                { label: 'Generalized rigidity or spasms', points: 2 },
            ],
        },
        {
            name: 'wound',
            label: 'Recent wound or injection site?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No identifiable wound', points: 0 },
                { label: 'Yes — wound present', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Spatula test: Sens 94%, Spec 100% (Apte & Karnad, 1995). Tetanus is a CLINICAL diagnosis — no confirmatory lab test.',
    citations: [
        'CDC. Clinical Care of Tetanus. https://www.cdc.gov/tetanus/hcp/clinical-care/index.html',
        'Apte NM, Karnad DR. Short report: the spatula test: a simple bedside test to diagnose tetanus. Am J Trop Med Hyg. 1995;53(4):386-387.',
        'Thwaites CL, et al. Maternal and neonatal tetanus. Lancet 2015;385:362-70.',
    ],
    computeResult: (values) => {
        const test = values['test-result'] || 0;
        const trismus = values['trismus'] || 0;
        const spasms = values['spasms'] || 0;
        if (test === 2) {
            return {
                value: 'POSITIVE',
                label: 'Positive spatula test — high probability of tetanus',
                description: '**Positive Spatula Test**\n\nJaw spasm when posterior pharynx touched is highly specific (100%) for tetanus.\n\n**Next Steps:**\n1. **ICU admission** — generalized tetanus anticipated\n2. **TIG 500 IU IM once** immediately\n3. **Metronidazole 500mg IV q6-8h**\n4. **Benzodiazepines** for spasm control\n5. **Early intubation** if any respiratory concern\n6. **Dark, quiet room** — minimize stimulation\n\n⚠️ **Tetanus is a CLINICAL diagnosis**\nNo lab test confirms it. Wound cultures rarely positive.',
                colorVar: '--color-danger',
            };
        }
        if (test === 1) {
            if (trismus === 1 || spasms >= 1) {
                return {
                    value: 'SUSPICIOUS',
                    label: 'Negative spatula test but clinical features present',
                    description: '**Negative Spatula Test + Trismus/Rigidity**\n\nSpatula test is not 100% sensitive. Clinical features still warrant concern.\n\n**Differential Diagnosis:**\n• **Tetanus** — cannot be excluded\n• **Dystonic drug reaction** — acute onset, responds to anticholinergics\n• **Strychnine poisoning** — no trismus, retained consciousness\n• **Hypocalcemic tetany** — Chvostek/Trousseau signs, check calcium\n• **Meningitis** — fever, headache, different quality of neck stiffness\n• **Dental abscess** — can cause trismus\n\n**If tetanus suspected:**\n• Admit for observation\n• Consider empiric treatment if high suspicion\n• Repeat clinical assessment',
                    colorVar: '--color-warning',
                };
            }
            return {
                value: 'NEGATIVE',
                label: 'Negative spatula test — tetanus unlikely',
                description: '**Negative Spatula Test + No Other Features**\n\nTetanus is unlikely but not completely excluded.\n\n**Consider if still concerned:**\n• Early/localized tetanus may have subtle findings\n• Re-examine for localized rigidity near wound\n• Observe for progression\n\n**If symptoms develop:**\n• New trismus, rigidity, or spasms warrant reassessment',
                colorVar: '--color-primary',
            };
        }
        if (trismus === 1 && spasms >= 1) {
            return {
                value: 'HIGH CONCERN',
                label: 'Trismus + spasms — perform spatula test',
                description: '**Clinical Features Suggest Tetanus**\n\n**Perform the Spatula Test:**\n1. Touch posterior pharynx with tongue depressor\n2. **Normal:** Gag reflex, tries to expel spatula\n3. **Positive:** Jaw CLAMPS DOWN, bites spatula\n\n**If unable to perform (severe trismus):**\n• Clinical picture alone may be diagnostic\n• Trismus + generalized spasms = presumed tetanus\n\n**Do NOT delay treatment waiting for test results**\nIf clinical suspicion high, treat empirically.',
                colorVar: '--color-warning',
            };
        }
        return {
            value: '--',
            label: 'Enter clinical findings',
            description: 'Complete the assessment to generate interpretation.\n\n**How to Perform Spatula Test:**\n1. Touch posterior pharynx with tongue depressor\n2. Observe response:\n   • **Normal:** Gag reflex, tries to expel\n   • **Positive:** Jaw spasm, bites spatula',
            colorVar: '--color-text-muted',
        };
    },
};
export const TET_SEVERITY_CALCULATOR = {
    id: 'tet-severity',
    title: 'Tetanus Severity & Prognosis',
    subtitle: 'Ablett classification + prognostic factors',
    description: 'Grades tetanus severity using the Ablett classification and identifies key prognostic factors. Shorter incubation period and faster onset predict worse outcomes.',
    fields: [
        {
            name: 'ablett',
            label: 'Ablett Grade',
            type: 'select',
            points: 0,
            description: 'Based on clinical features',
            selectOptions: [
                { label: 'Grade I — Mild: Trismus, no spasms, no dysphagia', points: 1 },
                { label: 'Grade II — Moderate: Trismus + rigidity + mild spasms', points: 2 },
                { label: 'Grade III — Severe: Severe spasms, autonomic instability', points: 3 },
                { label: 'Grade IV — Very Severe: Grade III + cardiovascular instability', points: 4 },
            ],
        },
        {
            name: 'incubation',
            label: 'Incubation Period',
            type: 'select',
            points: 0,
            description: 'Time from wound to first symptom',
            selectOptions: [
                { label: 'Unknown', points: 0 },
                { label: '>14 days', points: 1 },
                { label: '7-14 days', points: 2 },
                { label: '<7 days', points: 3 },
            ],
        },
        {
            name: 'onset-period',
            label: 'Onset Period',
            type: 'select',
            points: 0,
            description: 'Time from first symptom (trismus) to first generalized spasm',
            selectOptions: [
                { label: 'Unknown or no spasms yet', points: 0 },
                { label: '>48 hours', points: 1 },
                { label: '24-48 hours', points: 2 },
                { label: '<24 hours', points: 3 },
            ],
        },
        {
            name: 'age',
            label: 'Patient Age',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '1-50 years', points: 0 },
                { label: '>50 years or neonate', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Phillips score: incubation <7d = 1 pt, onset <48h = 1 pt. Score ≥2 predicts severe disease.',
    citations: [
        'Ablett JJL. Analysis and main experiences in 82 patients treated in the Leeds Tetanus Unit. Proc Symp on Tetanus. 1967.',
        'Thwaites CL, et al. Maternal and neonatal tetanus. Lancet 2015;385:362-70.',
        'Phillips LA. A classification of tetanus. Lancet 1967;1:1216-1217.',
    ],
    computeResult: (values) => {
        const ablett = values['ablett'] || 0;
        const incubation = values['incubation'] || 0;
        const onset = values['onset-period'] || 0;
        const age = values['age'] || 0;
        if (ablett === 0) {
            return {
                value: '--',
                label: 'Select Ablett grade',
                description: '**Ablett Classification:**\n\n**Grade I — Mild:**\nTrismus, mild dysphagia, no spasms, no respiratory involvement\n\n**Grade II — Moderate:**\nTrismus, rigidity, MILD spasms (not sustained), no respiratory compromise\n\n**Grade III — Severe:**\nSevere generalized spasms, autonomic dysfunction, respiratory distress\n\n**Grade IV — Very Severe:**\nGrade III PLUS cardiovascular instability (severe BP fluctuations, arrhythmias)',
                colorVar: '--color-text-muted',
            };
        }
        let prognosis = '';
        let mortality = '';
        let colorVar = '--color-primary';
        if (ablett === 1) {
            mortality = '~1%';
            prognosis = '**Good prognosis.** May not require ICU. Close monitoring for progression.';
            colorVar = '--color-primary';
        }
        else if (ablett === 2) {
            mortality = '5-10%';
            prognosis = '**Moderate prognosis.** Requires ICU. May need intubation if spasms worsen.';
            colorVar = '--color-warning';
        }
        else if (ablett === 3) {
            mortality = '15-30%';
            prognosis = '**Guarded prognosis.** ICU with likely prolonged intubation. Autonomic instability major concern.';
            colorVar = '--color-danger';
        }
        else {
            mortality = '30-50%';
            prognosis = '**Poor prognosis.** Cardiovascular instability is major cause of death. Requires aggressive ICU management.';
            colorVar = '--color-danger';
        }
        // Add prognostic modifiers
        let modifiers = '';
        if (incubation === 3) {
            modifiers += '\n\n⚠️ **Short incubation (<7 days)** — predicts more severe disease';
        }
        if (onset === 3) {
            modifiers += '\n\n⚠️ **Rapid onset (<24h)** — predicts severe spasms and autonomic instability';
        }
        if (age === 1) {
            modifiers += '\n\n⚠️ **Extremes of age** — higher mortality in elderly and neonates';
        }
        return {
            value: `GRADE ${ablett}`,
            label: `Ablett Grade ${ablett === 1 ? 'I — Mild' : ablett === 2 ? 'II — Moderate' : ablett === 3 ? 'III — Severe' : 'IV — Very Severe'}`,
            description: `**Estimated Mortality:** ${mortality}\n\n${prognosis}${modifiers}\n\n---\n\n**Expected ICU Course:**\n• Grade I-II: Days to 1-2 weeks\n• Grade III-IV: 3-6 weeks\n\n**Recovery requires new synapse formation** — toxin binding is irreversible.`,
            colorVar: colorVar,
        };
    },
};
export const TET_MANAGEMENT_CALCULATOR = {
    id: 'tet-management',
    title: 'Active Tetanus Management',
    subtitle: 'Treatment checklist for clinical tetanus',
    description: 'Step-by-step management checklist for active tetanus. Covers the key treatment priorities: airway, toxin neutralization, source control, spasm control, and autonomic management.',
    fields: [
        {
            name: 'severity',
            label: 'Clinical Severity',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Localized tetanus', points: 1 },
                { label: 'Generalized — mild spasms', points: 2 },
                { label: 'Generalized — severe spasms', points: 3 },
                { label: 'Autonomic instability present', points: 4 },
            ],
        },
        {
            name: 'airway',
            label: 'Airway Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Stable — handling secretions', points: 0 },
                { label: 'Concerning — laryngospasm risk', points: 1 },
                { label: 'Already intubated', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'All generalized tetanus requires ICU. Early intubation is safer than emergent airway.',
    citations: [
        'CDC. Clinical Care of Tetanus. https://www.cdc.gov/tetanus/hcp/clinical-care/index.html',
        'UpToDate. Tetanus. 2024.',
        'Cook TM, et al. Tetanus: a review of the literature. Br J Anaesth 2001;87:477-87.',
        'Thwaites CL, et al. Maternal and neonatal tetanus. Lancet 2015;385:362-70.',
    ],
    computeResult: (values) => {
        const severity = values['severity'] || 0;
        const airway = values['airway'] || 0;
        if (severity === 0) {
            return {
                value: '--',
                label: 'Select severity',
                description: 'Select clinical severity to generate management checklist.',
                colorVar: '--color-text-muted',
            };
        }
        let checklist = '**ACTIVE TETANUS MANAGEMENT CHECKLIST**\n\n';
        // Airway section
        checklist += '**1. AIRWAY**\n';
        if (airway === 2) {
            checklist += '✅ Already intubated\n';
        }
        else if (airway === 1 || severity >= 3) {
            checklist += '⚠️ **Intubate EARLY** — laryngospasm can be sudden and fatal\n';
            checklist += '• RSI with neuromuscular blocker\n';
            checklist += '• Succinylcholine OK (no hyperK like burns)\n';
            checklist += '• Have surgical airway backup ready\n';
            checklist += '• Consider early tracheostomy for prolonged ventilation\n\n';
        }
        else {
            checklist += '• Monitor closely — early intubation preferred over emergent\n\n';
        }
        // TIG
        checklist += '**2. NEUTRALIZE TOXIN — TIG**\n';
        checklist += '• **TIG 500 IU IM once** for active tetanus\n';
        checklist += '• Give immediately — only neutralizes UNBOUND toxin\n';
        checklist += '• Higher TIG doses have no proven advantage (CDC)\n\n';
        // Antibiotics
        checklist += '**3. SOURCE CONTROL**\n';
        checklist += '• **Metronidazole 500mg IV q6-8h × 7-10 days** (preferred)\n';
        checklist += '• ⚠️ Avoid penicillin — GABA antagonist may worsen spasms\n';
        checklist += '• Aggressive wound debridement\n\n';
        // Spasm control
        checklist += '**4. SPASM CONTROL — Benzodiazepines**\n';
        if (severity >= 3) {
            checklist += '• **Diazepam 10-40mg IV q1-8h** or **infusion 5-15 mg/hr**\n';
            checklist += '• May need 100s of mg/day — do NOT undertreat\n';
            checklist += '• Alternative: Midazolam 5-15 mg/hr infusion\n';
            checklist += '• If refractory: Add propofol, consider NMB as last resort\n\n';
        }
        else {
            checklist += '• **Diazepam 5-10mg IV PRN spasms**\n';
            checklist += '• Titrate to effect — may need escalation\n\n';
        }
        // Autonomic
        if (severity >= 4) {
            checklist += '**5. AUTONOMIC INSTABILITY**\n';
            checklist += '• **Magnesium sulfate:** 5g IV load → 1-3 g/hr infusion\n';
            checklist += '• Target Mg 3.5-5.5 mEq/L\n';
            checklist += '• ⚠️ **AVOID beta-blockers** — can cause asystole\n';
            checklist += '• Consider morphine, clonidine for additional control\n\n';
        }
        // Environment
        checklist += '**6. SUPPORTIVE CARE**\n';
        checklist += '• **Dark, quiet room** — minimize stimulation\n';
        checklist += '• DVT prophylaxis\n';
        checklist += '• Early enteral nutrition\n';
        checklist += '• Pressure ulcer prevention\n\n';
        // Vaccination
        checklist += '**7. VACCINATION**\n';
        checklist += '• ⚠️ Tetanus infection does NOT confer immunity\n';
        checklist += '• Patient needs full 3-dose series before/after discharge\n';
        const colorVar = severity >= 3 ? '--color-danger' : '--color-warning';
        const label = severity === 1 ? 'Localized — floor admit, close monitoring' :
            severity === 2 ? 'Generalized mild — ICU admission' :
                severity === 3 ? 'Generalized severe — ICU, likely intubation' :
                    'Autonomic instability — high mortality, aggressive ICU';
        return {
            value: severity === 1 ? 'LOCAL' : severity === 4 ? 'SEVERE' : 'ICU',
            label: label,
            description: checklist,
            colorVar: colorVar,
        };
    },
};
// -------------------------------------------------------------------
// STI Comprehensive Calculators
// -------------------------------------------------------------------
export const STI_SYNDROMIC_RX_CALCULATOR = {
    id: 'sti-syndromic-rx',
    title: 'Syndromic STI Treatment',
    subtitle: 'CDC 2021 Guidelines',
    description: 'Select presentation and patient factors to get the appropriate empiric STI treatment regimen.',
    fields: [
        { name: 'syndrome', label: 'Presenting Syndrome', type: 'select', points: 0, selectOptions: [
                { label: 'Urethritis (discharge, dysuria)', points: 1 },
                { label: 'Cervicitis', points: 2 },
                { label: 'PID (pelvic pain, cervical motion tenderness)', points: 3 },
                { label: 'Epididymitis/Orchitis', points: 4 },
                { label: 'Proctitis (MSM)', points: 5 },
                { label: 'Genital ulcer - painful (HSV likely)', points: 6 },
                { label: 'Genital ulcer - painless (syphilis likely)', points: 7 },
                { label: 'Pharyngeal exposure', points: 8 },
            ] },
        { name: 'pregnant', label: 'Pregnant', type: 'toggle', points: 100 },
        { name: 'severe-pcn-allergy', label: 'Severe PCN allergy (anaphylaxis)', type: 'toggle', points: 50 },
        { name: 'ceftriaxone-allergy', label: 'Ceftriaxone allergy', type: 'toggle', points: 25 },
    ],
    results: [],
    thresholdNote: 'Azithromycin NO LONGER co-treatment for GC (2021). Ceftriaxone monotherapy is standard. Doxycycline contraindicated in pregnancy.',
    citations: ['CDC STI Treatment Guidelines. 2021.'],
    computeResult: (values) => {
        const syndrome = values['syndrome'] || 1;
        const pregnant = values['pregnant'] || 0;
        const ceftriaxoneAllergy = values['ceftriaxone-allergy'] || 0;
        let rx = '', notes = '';
        // Urethritis/Cervicitis
        if (syndrome === 1 || syndrome === 2) {
            if (pregnant) {
                rx = '**Ceftriaxone 500mg IM × 1** + **Azithromycin 1g PO × 1**';
                notes = 'Doxycycline contraindicated in pregnancy. Use azithromycin for chlamydia coverage.';
            }
            else if (ceftriaxoneAllergy) {
                rx = '**Gentamicin 240mg IM × 1** + **Azithromycin 2g PO × 1**';
                notes = 'Alternative for cephalosporin allergy. Test of cure in 7-14 days required.';
            }
            else {
                rx = '**Ceftriaxone 500mg IM × 1** + **Doxycycline 100mg PO BID × 7 days**';
                notes = 'Standard dual therapy for GC/CT. Azithromycin 1g × 1 is alternative to doxy if compliance concern.';
            }
        }
        // PID
        else if (syndrome === 3) {
            if (pregnant) {
                rx = '**ADMIT - IV therapy required in pregnancy**\nCefotetan 2g IV q12h + Doxycycline 100mg IV/PO q12h';
                notes = 'Pregnant patients with PID should be hospitalized. Doxy can be given PO.';
            }
            else {
                rx = '**Outpatient:** Ceftriaxone 500mg IM × 1 + Doxycycline 100mg PO BID × 14d + Metronidazole 500mg PO BID × 14d\n\n**Inpatient:** Cefotetan 2g IV q12h (or Cefoxitin 2g IV q6h) + Doxy 100mg IV/PO q12h';
                notes = 'Admit if: surgical emergency, pregnant, no response to PO, cannot tolerate PO, tubo-ovarian abscess.';
            }
        }
        // Epididymitis
        else if (syndrome === 4) {
            rx = pregnant ? 'N/A - male syndrome' : '**Age <35 (likely STI):** Ceftriaxone 500mg IM × 1 + Doxycycline 100mg PO BID × 10d\n\n**Age ≥35 or insertive anal sex:** Ceftriaxone 500mg IM × 1 + Levofloxacin 500mg PO daily × 10d';
            notes = 'Younger patients: GC/CT likely. Older or enteric exposure: add gram-negative coverage.';
        }
        // Proctitis
        else if (syndrome === 5) {
            rx = '**Ceftriaxone 500mg IM × 1** + **Doxycycline 100mg PO BID × 7d**\n\n**If LGV suspected (severe, ulcerative):** Extend doxycycline to 21 days';
            notes = 'MSM proctitis: test for GC, CT (including LGV), HSV, syphilis. Consider mpox if vesicular lesions.';
        }
        // HSV (painful ulcer)
        else if (syndrome === 6) {
            rx = '**Primary HSV:** Valacyclovir 1g PO BID × 7-10d\n\n**Recurrent:** Valacyclovir 500mg PO BID × 3d (or 1g daily × 5d)\n\n**Suppressive (≥6 outbreaks/yr):** Valacyclovir 500mg-1g PO daily';
            notes = 'Acyclovir and famciclovir are alternatives. Safe in pregnancy.';
        }
        // Syphilis (painless ulcer)
        else if (syndrome === 7) {
            if (pregnant) {
                rx = '**Benzathine PCN G 2.4 million units IM × 1** (primary/secondary)\n\n**Late latent/unknown duration:** 2.4 MU IM weekly × 3 doses';
                notes = 'PENICILLIN IS ONLY ACCEPTABLE TREATMENT IN PREGNANCY. If PCN allergic: desensitize.';
            }
            else {
                rx = '**Primary/Secondary/Early Latent (<1yr):** Benzathine PCN G 2.4 MU IM × 1\n\n**Late Latent/Unknown:** 2.4 MU IM weekly × 3 weeks\n\n**PCN allergy (non-pregnant):** Doxycycline 100mg PO BID × 14d (early) or 28d (late)';
                notes = 'Confirm with serology. Jarisch-Herxheimer reaction may occur in first 24h.';
            }
        }
        // Pharyngeal
        else if (syndrome === 8) {
            rx = '**Ceftriaxone 500mg IM × 1**\n\nIf chlamydia co-infection: add Doxycycline 100mg PO BID × 7d';
            notes = 'Pharyngeal GC harder to treat. Test of cure in 7-14 days recommended. CT pharyngeal rare.';
        }
        return { value: 'See Regimen', label: getSyndromeName(syndrome), description: `**Treatment:**\n${rx}\n\n**Notes:** ${notes}`, colorVar: '--color-primary' };
    },
};
function getSyndromeName(s) {
    const names = { 1: 'Urethritis', 2: 'Cervicitis', 3: 'PID', 4: 'Epididymitis', 5: 'Proctitis', 6: 'HSV Ulcer', 7: 'Syphilis Ulcer', 8: 'Pharyngeal' };
    return names[s] || 'Unknown';
}
export const STI_EPT_GENERATOR_CALCULATOR = {
    id: 'sti-ept-generator',
    title: 'EPT Prescription Generator',
    subtitle: 'Expedited Partner Therapy',
    description: 'Generate expedited partner therapy prescriptions. Legal in 47 states + DC (not KS, SD as of 2024).',
    fields: [
        { name: 'state', label: 'State (for legal check)', type: 'select', points: 0, selectOptions: [
                { label: 'Most states (EPT permitted)', points: 1 },
                { label: 'Kansas', points: 0 },
                { label: 'South Dakota', points: 0 },
            ] },
        { name: 'infection', label: 'Infection to treat', type: 'select', points: 0, selectOptions: [
                { label: 'Chlamydia', points: 1 },
                { label: 'Gonorrhea + Chlamydia', points: 2 },
                { label: 'Trichomonas', points: 3 },
            ] },
        { name: 'partner-pregnant', label: 'Partner may be pregnant', type: 'toggle', points: 10 },
    ],
    results: [],
    thresholdNote: 'EPT is NOT recommended for MSM (risk of undiagnosed HIV, syphilis, LGV). Partners should be evaluated.',
    citations: ['CDC EPT Legal Status. 2024. cdc.gov/sti/php/ept-legal-status'],
    computeResult: (values) => {
        const state = values['state'] || 1;
        const infection = values['infection'] || 1;
        const partnerPregnant = values['partner-pregnant'] || 0;
        if (state === 0) {
            return { value: 'NOT LEGAL', label: 'EPT Prohibited', description: 'EPT is **not permitted** in Kansas and South Dakota. Partner must be evaluated in person.', colorVar: '--color-danger' };
        }
        let rx = '', label = '';
        if (infection === 1) {
            label = 'Chlamydia EPT';
            rx = partnerPregnant ? '**Azithromycin 1g PO × 1**\n\n(Doxycycline contraindicated if pregnant)' : '**Doxycycline 100mg PO BID × 7 days** (preferred)\n\nOR Azithromycin 1g PO × 1';
        }
        else if (infection === 2) {
            label = 'GC + CT EPT';
            rx = partnerPregnant ? '**Ceftriaxone 500mg IM × 1** (partner must come in for injection)\n+ **Azithromycin 1g PO × 1**' : '**Cefixime 800mg PO × 1** + **Doxycycline 100mg PO BID × 7d**\n\n(Oral cefixime is alternative when IM injection not possible)';
        }
        else if (infection === 3) {
            label = 'Trichomonas EPT';
            rx = partnerPregnant ? '**Metronidazole 500mg PO BID × 7d**' : '**Female partner:** Metronidazole 500mg PO BID × 7d\n\n**Male partner:** Metronidazole 2g PO × 1';
        }
        return { value: 'Generate Rx', label, description: `**EPT Prescription:**\n${rx}\n\n**Include with prescription:**\n• Written information about the infection\n• Advice to seek evaluation if symptoms develop\n• Warning about allergic reactions\n• Abstain from sex for 7 days after treatment\n\n**Document:** Note that EPT was provided for partner in patient's chart.`, colorVar: '--color-primary' };
    },
};
export const STI_SYPHILIS_STAGING_CALCULATOR = {
    id: 'sti-syphilis-staging',
    title: 'Syphilis Staging',
    subtitle: 'Serology Interpreter',
    description: 'Interpret syphilis serology (RPR/VDRL + treponemal tests) and determine stage.',
    fields: [
        { name: 'rpr', label: 'RPR or VDRL', type: 'select', points: 0, selectOptions: [
                { label: 'Non-reactive', points: 0 },
                { label: 'Reactive (any titer)', points: 1 },
            ] },
        { name: 'treponemal', label: 'Treponemal test (TP-PA, FTA-ABS, EIA)', type: 'select', points: 0, selectOptions: [
                { label: 'Non-reactive', points: 0 },
                { label: 'Reactive', points: 1 },
            ] },
        { name: 'prior-syphilis', label: 'History of prior syphilis treatment', type: 'toggle', points: 0 },
        { name: 'symptoms', label: 'Current symptoms', type: 'select', points: 0, selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Painless genital ulcer (chancre)', points: 1 },
                { label: 'Rash (palms/soles), condyloma lata, mucous patches', points: 2 },
                { label: 'Neurologic symptoms (headache, vision, hearing)', points: 3 },
                { label: 'Cardiovascular (aortitis)', points: 4 },
            ] },
    ],
    results: [],
    thresholdNote: 'Treponemal tests remain positive for life after infection. RPR/VDRL titers correlate with disease activity.',
    citations: ['CDC STI Treatment Guidelines. 2021.', 'Workowski KA, Bachmann LH. MMWR Recomm Rep. 2021.'],
    computeResult: (values) => {
        const rpr = values['rpr'] || 0;
        const treponemal = values['treponemal'] || 0;
        const prior = values['prior-syphilis'] || 0;
        const symptoms = values['symptoms'] || 0;
        // Both negative
        if (rpr === 0 && treponemal === 0) {
            return { value: 'Negative', label: 'No Syphilis', description: 'Both nontreponemal and treponemal tests negative.\n\n**Interpretation:** No current or past syphilis infection.\n\n**Caveat:** Very early primary syphilis may have negative serology. If high suspicion with ulcer, retest in 2-4 weeks.', colorVar: '--color-decision-active' };
        }
        // RPR positive, treponemal negative = likely false positive
        if (rpr === 1 && treponemal === 0) {
            return { value: 'False Positive', label: 'Likely False Positive RPR', description: '**RPR+, Treponemal−**\n\nLikely biological false positive. Common causes:\n• Pregnancy\n• Autoimmune disease (SLE)\n• IV drug use\n• Acute infections (EBV, hepatitis)\n• Advanced age\n\n**Action:** No syphilis treatment needed. Investigate underlying cause.', colorVar: '--color-warning' };
        }
        // Both positive
        if (rpr === 1 && treponemal === 1) {
            if (symptoms === 1) {
                return { value: 'PRIMARY', label: 'Primary Syphilis', description: '**RPR+, Treponemal+, Chancre present**\n\n**Stage:** Primary syphilis\n\n**Treatment:** Benzathine PCN G 2.4 million units IM × 1\n\n**Partner notification:** Partners in past 90 days\n\n**Follow-up:** RPR at 6 and 12 months (expect 4-fold decline)', colorVar: '--color-danger' };
            }
            else if (symptoms === 2) {
                return { value: 'SECONDARY', label: 'Secondary Syphilis', description: '**RPR+, Treponemal+, Rash/mucocutaneous lesions**\n\n**Stage:** Secondary syphilis\n\n**Treatment:** Benzathine PCN G 2.4 million units IM × 1\n\n**Partner notification:** Partners in past 6 months\n\n**Follow-up:** RPR at 6 and 12 months\n\n**Jarisch-Herxheimer:** Warn patient about fever/malaise in first 24h', colorVar: '--color-danger' };
            }
            else if (symptoms === 3) {
                return { value: 'NEURO', label: 'Neurosyphilis', description: '**RPR+, Treponemal+, Neurologic symptoms**\n\n**Stage:** Neurosyphilis (any stage can have neuro involvement)\n\n**Workup:** Lumbar puncture (CSF VDRL, protein, WBC)\n\n**Treatment:** Aqueous PCN G 18-24 million units/day IV × 10-14 days\n\n**Alternative:** Procaine PCN 2.4 MU IM daily + Probenecid 500mg PO QID × 10-14d\n\n**Follow-up:** CSF exam q6 months until normal', colorVar: '--color-danger' };
            }
            else if (prior) {
                return { value: 'REINFECTION?', label: 'Prior Treated - Check Titer', description: '**RPR+, Treponemal+, Prior treatment history**\n\n**Interpretation:** Could be:\n1. Reinfection (4-fold rise in titer)\n2. Serofast state (persistent low titer after adequate treatment)\n3. Treatment failure\n\n**Action:** Compare current RPR titer to prior. 4-fold rise = reinfection, treat again.\n\n**Serofast:** Low stable titer (usually ≤1:8) without 4-fold change does not require retreatment.', colorVar: '--color-warning' };
            }
            else {
                return { value: 'LATENT', label: 'Latent Syphilis', description: '**RPR+, Treponemal+, No symptoms**\n\n**Stage:** Latent syphilis\n• **Early latent (<1 year):** Benzathine PCN G 2.4 MU IM × 1\n• **Late latent (>1 year or unknown):** Benzathine PCN G 2.4 MU IM weekly × 3 doses\n\n**Determine duration by:** Prior negative serology, documented seroconversion, symptoms in past year, partner with early syphilis.\n\n**If duration unknown:** Treat as late latent (3 doses).', colorVar: '--color-warning' };
            }
        }
        // Treponemal positive, RPR negative = past treated or very early
        if (rpr === 0 && treponemal === 1) {
            return { value: 'Past Infection', label: 'Treated Syphilis or Early', description: '**RPR−, Treponemal+**\n\n**Interpretation:**\n1. Successfully treated past syphilis (treponemal stays positive for life)\n2. Very early primary syphilis (RPR not yet positive)\n\n**Action:**\n• If history of treatment → no further treatment needed\n• If no treatment history → treat for early latent and follow RPR\n• If ulcer present → treat as primary, recheck RPR in 2 weeks', colorVar: '--color-warning' };
        }
        return { value: '—', label: 'Check inputs', description: '', colorVar: '--color-warning' };
    },
};
export const STI_DOXYPEP_CALCULATOR = {
    id: 'sti-doxypep',
    title: 'DoxyPEP Eligibility',
    subtitle: 'CDC 2024 Guidelines',
    description: 'Determine eligibility for doxycycline post-exposure prophylaxis (doxyPEP) per June 2024 CDC guidelines.',
    fields: [
        { name: 'population', label: 'Patient population', type: 'select', points: 0, selectOptions: [
                { label: 'MSM (men who have sex with men)', points: 1 },
                { label: 'Transgender woman', points: 1 },
                { label: 'Cisgender heterosexual man', points: 0 },
                { label: 'Cisgender woman', points: 0 },
            ] },
        { name: 'sti-history', label: 'STI in past 12 months', type: 'toggle', points: 1, description: 'Gonorrhea, chlamydia, or syphilis' },
        { name: 'timing', label: 'Time since exposure', type: 'select', points: 0, selectOptions: [
                { label: '< 24 hours', points: 2 },
                { label: '24-72 hours', points: 1 },
                { label: '> 72 hours', points: 0 },
            ] },
    ],
    results: [],
    thresholdNote: 'DoxyPEP reduces syphilis 73-87%, chlamydia 70-88%, gonorrhea ~50%. NOT recommended for cisgender women or heterosexual men (insufficient data).',
    citations: ['CDC DoxyPEP Guidelines. MMWR. June 2024.'],
    computeResult: (values) => {
        const population = values['population'] || 0;
        const stiHistory = values['sti-history'] || 0;
        const timing = values['timing'] || 0;
        // Not eligible populations
        if (population === 0) {
            return { value: 'NOT ELIGIBLE', label: 'DoxyPEP Not Recommended', description: '**DoxyPEP is NOT currently recommended for:**\n• Cisgender heterosexual men\n• Cisgender women\n\n**Reason:** Insufficient clinical trial data in these populations. Ongoing studies (DOXYVAC) may inform future recommendations.', colorVar: '--color-warning' };
        }
        // Eligible population but outside window
        if (timing === 0) {
            return { value: 'TOO LATE', label: 'Outside Window', description: '**DoxyPEP must be taken within 72 hours of exposure.**\n\nPatient is outside the recommended window. DoxyPEP will not be effective.\n\n**Alternative:** Screen for STIs now and at 2 weeks.', colorVar: '--color-danger' };
        }
        // Eligible population within window
        if (population === 1 && stiHistory >= 1) {
            return { value: 'ELIGIBLE', label: 'DoxyPEP Recommended', description: '**Patient meets CDC criteria for DoxyPEP:**\n• MSM or transgender woman ✓\n• STI in past 12 months ✓\n• Within 72h of exposure ✓\n\n**Prescription:**\n**Doxycycline 200mg PO × 1 dose**\n(Take within 24-72h after condomless sex)\n\n**Efficacy:**\n• Syphilis: 73-87% reduction\n• Chlamydia: 70-88% reduction\n• Gonorrhea: ~50% reduction\n\n**Counseling:**\n• Does not prevent HIV (continue PrEP)\n• Does not prevent all STIs (continue regular screening)\n• Report any adverse effects', colorVar: '--color-decision-active' };
        }
        // Eligible population but no recent STI
        if (population === 1 && stiHistory === 0) {
            return { value: 'CONSIDER', label: 'May Be Appropriate', description: '**Patient is MSM/transgender woman but no STI in past 12 months.**\n\nCDC recommends doxyPEP primarily for those with recent STI history, but shared decision-making may support use in high-risk individuals without documented STI.\n\n**If prescribing:**\nDoxycycline 200mg PO × 1 within 72h of exposure\n\n**Counsel about:**\n• Antimicrobial stewardship concerns\n• Regular STI screening regardless', colorVar: '--color-warning' };
        }
        return { value: '—', label: 'Check inputs', description: '', colorVar: '--color-warning' };
    },
};
// ==================== TRAVELER INFECTIONS ====================
export const TI_GEOGRAPHIC_RISK_CALCULATOR = {
    id: 'ti-geographic-risk',
    title: 'Geographic Risk',
    subtitle: 'Region + exposure risk stratification',
    description: 'Prioritize high-risk imported infections by travel region, exposure type, and syndrome.',
    fields: [
        {
            name: 'region',
            label: 'Primary Travel Region',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Sub-Saharan Africa', points: 0 },
                { label: 'South / Southeast Asia', points: 1 },
                { label: 'Latin America / Caribbean', points: 2 },
                { label: 'Middle East / North Africa', points: 3 },
                { label: 'Oceania / Pacific Islands', points: 4 },
                { label: 'Europe / North America', points: 5 },
            ],
        },
        {
            name: 'exposure',
            label: 'Highest-Risk Exposure',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Visiting friends/relatives, rural, or long-stay travel', points: 0 },
                { label: 'Urban short-stay / hotel travel', points: 1 },
                { label: 'Freshwater, flood water, adventure race, or farm exposure', points: 2 },
                { label: 'Tick, animal, forest, cave, or safari exposure', points: 3 },
                { label: 'Healthcare abroad / medical tourism / antibiotics abroad', points: 4 },
                { label: 'Funeral, outbreak area, refugee camp, or mass gathering', points: 5 },
            ],
        },
        {
            name: 'syndrome',
            label: 'Current ED Syndrome',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Undifferentiated fever', points: 0 },
                { label: 'Fever + thrombocytopenia', points: 1 },
                { label: 'Fever + jaundice, renal injury, or calf myalgia', points: 2 },
                { label: 'Fever + abdominal pain / diarrhea / constipation', points: 3 },
                { label: 'Fever + rash, petechiae, purpura, or eschar', points: 4 },
                { label: 'Respiratory distress or neurologic findings', points: 5 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Use this to prioritize testing and isolation. It does not exclude malaria, dengue, enteric fever, leptospirosis, or outbreak pathogens when the clinical picture is concerning.',
    citations: [
        'Wyler B, Avrith N. Emergency Department Evaluation and Management of Serious and High-Risk Infections in the Febrile Returning Traveler. Emergency Medicine Practice. 2026;28(5):1-36. PMID: 42024815.',
        'CDC Yellow Book 2026. Post-Travel Evaluation of the Ill Traveler.',
    ],
    computeResult: ({ region, exposure, syndrome }) => {
        const regionMap = {
            0: {
                label: 'Sub-Saharan Africa',
                priorities: 'P. falciparum malaria, enteric fever, African tick bite fever/rickettsial infection, dengue or other arbovirus, meningococcal disease in the meningitis belt. Viral hemorrhagic fever is rare but must be considered with compatible outbreak/funeral/exposure history.',
                firstTests: 'STAT thick/thin smears + malaria RDT, CBC with platelets, CMP/bilirubin/creatinine, blood cultures before antibiotics, dengue testing if compatible, and immediate isolation if hemorrhage, rash, respiratory symptoms, or outbreak exposure.',
            },
            1: {
                label: 'South / Southeast Asia',
                priorities: 'Dengue, enteric fever including resistant/XDR typhoid risk, malaria depending subregion, leptospirosis, scrub typhus, chikungunya, and avian influenza with poultry exposure.',
                firstTests: 'CBC with platelets, CMP, blood cultures, malaria testing if endemic exposure, dengue PCR/NS1/serology by illness day, and targeted leptospirosis or rickettsial testing based on exposure.',
            },
            2: {
                label: 'Latin America / Caribbean',
                priorities: 'Dengue, chikungunya, Zika, leptospirosis, malaria with Amazon/rural exposure, enteric fever, and measles if under-immunized with compatible rash syndrome.',
                firstTests: 'CBC with platelets, CMP, dengue PCR/NS1/IgM by timing, malaria testing if Amazon/rural exposure, blood cultures if enteric fever suspected, and leptospirosis testing with freshwater/flood exposure.',
            },
            3: {
                label: 'Middle East / North Africa',
                priorities: 'MERS-CoV with camel or healthcare exposure, brucellosis, enteric fever, leishmaniasis, rickettsial disease, dengue in affected areas, and common respiratory pathogens.',
                firstTests: 'Respiratory isolation and testing if MERS exposure, blood cultures, CBC/CMP, brucella testing when compatible, and malaria testing if travel included endemic subregions.',
            },
            4: {
                label: 'Oceania / Pacific Islands',
                priorities: 'Dengue, chikungunya, Zika, leptospirosis, enteric fever, influenza, measles, and malaria in Papua New Guinea/Solomon Islands/Vanuatu exposure.',
                firstTests: 'CBC with platelets, CMP, dengue/arboviral testing by timing, leptospirosis testing if freshwater/flood exposure, blood cultures if enteric fever suspected, and malaria testing where endemic.',
            },
            5: {
                label: 'Europe / North America',
                priorities: 'Common infections remain most likely: influenza/COVID/pneumonia/UTI. Travel still raises concern for measles, meningococcal disease, TB, tick-borne infections, and pathogens from any earlier linked itinerary.',
                firstTests: 'Do not anchor on travel alone. Test for common ED causes while escalating isolation/testing for rash, meningismus, TB risk, or outbreak-linked exposures.',
            },
        };
        const exposureMap = {
            0: 'VFR, rural, or long-stay travel increases risk for malaria, enteric fever, parasitic infection, TB, and delayed presentation after limited pre-travel prophylaxis.',
            1: 'Urban short-stay travel lowers some vector/food-water risks but does not exclude dengue, respiratory infections, measles, or foodborne illness.',
            2: 'Freshwater, flood water, adventure race, or farm exposure raises leptospirosis and schistosomiasis risk; ask specifically about conjunctival suffusion, calf myalgia, jaundice, and renal injury.',
            3: 'Tick/animal/forest/cave/safari exposure raises rickettsial disease, rabies exposure, histoplasmosis, African tick bite fever, and other zoonoses.',
            4: 'Healthcare abroad, medical tourism, or antibiotics abroad raises risk for multidrug-resistant organisms and may change empiric antibiotic choices.',
            5: 'Funeral, outbreak area, refugee camp, or mass gathering exposure should trigger early infection-control and public-health notification when symptoms fit a transmissible high-consequence infection.',
        };
        const syndromeMap = {
            0: 'Undifferentiated fever: malaria must be excluded after endemic travel; also consider dengue, enteric fever, leptospirosis, rickettsial infection, acute HIV, and common infections.',
            1: 'Thrombocytopenia: prioritize dengue, malaria, rickettsial disease, severe sepsis, and viral hemorrhagic fever if compatible exposure.',
            2: 'Jaundice/renal injury/calf myalgia: prioritize leptospirosis, malaria, hepatitis A/E, severe dengue, and sepsis.',
            3: 'Abdominal pain/diarrhea/constipation: consider enteric fever, malaria with GI symptoms, invasive bacterial diarrhea, amebiasis, and common intra-abdominal disease.',
            4: 'Rash/petechiae/purpura/eschar: isolate when needed; consider dengue, measles, meningococcemia, rickettsial infection, and VHF with compatible outbreak exposure.',
            5: 'Respiratory distress or neurologic findings: escalate isolation/resuscitation; consider severe malaria, meningitis/encephalitis, MERS/avian influenza/TB, and severe sepsis.',
        };
        const profile = regionMap[region] || regionMap[0];
        const exposureNote = exposureMap[exposure] || exposureMap[0];
        const syndromeNote = syndromeMap[syndrome] || syndromeMap[0];
        return {
            value: profile.label,
            label: `${profile.label}: Risk Priorities`,
            description: `**HIGH-RISK DIFFERENTIAL:**\n${profile.priorities}\n\n**FIRST ED TESTS/ACTIONS:**\n${profile.firstTests}\n\n**EXPOSURE MODIFIER:**\n${exposureNote}\n\n**SYNDROME MODIFIER:**\n${syndromeNote}`,
            colorVar: '--color-primary',
        };
    },
};
export const TI_INCUBATION_CALCULATOR = {
    id: 'ti-incubation',
    title: 'Incubation Interpreter',
    subtitle: 'Symptom onset timing after travel/exposure',
    description: 'Use symptom onset timing to prioritize diagnoses in the febrile returning traveler.',
    fields: [
        {
            name: 'timing',
            label: 'Symptom Onset Timing',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '0-7 days after exposure/return', points: 0 },
                { label: '8-14 days', points: 1 },
                { label: '15-30 days', points: 2 },
                { label: '31-60 days', points: 3 },
                { label: '>60 days', points: 4 },
            ],
        },
        {
            name: 'syndrome',
            label: 'Dominant Syndrome',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Undifferentiated fever', points: 0 },
                { label: 'Diarrhea / abdominal symptoms', points: 1 },
                { label: 'Rash / arthralgia', points: 2 },
                { label: 'Jaundice / renal injury', points: 3 },
                { label: 'Respiratory / neurologic symptoms', points: 4 },
                { label: 'Eosinophilia or chronic symptoms', points: 5 },
            ],
        },
        {
            name: 'malariaExposure',
            label: 'Any malaria-endemic travel within 1 year?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Yes', points: 0 },
                { label: 'No', points: 1 },
                { label: 'Unknown', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Incubation timing narrows the differential but should not override severity, local outbreak alerts, or malaria testing after endemic travel.',
    citations: [
        'CDC Yellow Book 2026. Post-Travel Evaluation of the Ill Traveler.',
        'Wyler B, Avrith N. Emergency Department Evaluation and Management of Serious and High-Risk Infections in the Febrile Returning Traveler. Emergency Medicine Practice. 2026;28(5):1-36. PMID: 42024815.',
    ],
    computeResult: ({ timing, syndrome, malariaExposure }) => {
        const timingMap = {
            0: {
                label: '0-7 days',
                likely: 'Dengue, chikungunya, Zika, influenza/COVID, traveler diarrhea, rickettsial infection, early leptospirosis, plague where epidemiologically plausible.',
                lessLikely: 'Viral hepatitis, tuberculosis, most helminthic syndromes, and many chronic parasitic infections.',
                action: 'If fever after malaria-endemic travel, malaria testing is still required even when timing seems early.',
            },
            1: {
                label: '8-14 days',
                likely: 'P. falciparum malaria, dengue, enteric fever, leptospirosis, rickettsial infection, acute HIV, and common viral/bacterial infections.',
                lessLikely: 'Most chronic parasitic infections and tuberculosis unless symptoms began later or exposure was remote.',
                action: 'This is the highest-yield ED window for the EB Medicine serious-four frame: malaria, dengue, enteric fever, and leptospirosis.',
            },
            2: {
                label: '15-30 days',
                likely: 'Malaria, enteric fever, leptospirosis, viral hepatitis A/E, acute HIV, amoebic liver abscess, and rickettsial infection with delayed presentation.',
                lessLikely: 'Dengue becomes less likely if onset is >14 days after leaving the exposure region, unless dates are uncertain.',
                action: 'Do blood cultures before antibiotics when enteric fever is plausible, and test for malaria if any endemic exposure.',
            },
            3: {
                label: '31-60 days',
                likely: 'P. vivax/ovale malaria, hepatitis A/E, amoebic liver abscess, tuberculosis, brucellosis, Q fever, schistosomiasis/Katayama fever, and leishmaniasis.',
                lessLikely: 'Viral hemorrhagic fever is generally unlikely when symptoms begin >21 days after leaving an endemic/outbreak region.',
                action: 'Broaden beyond the acute febrile-traveler bundle and involve ID when fever remains unexplained.',
            },
            4: {
                label: '>60 days',
                likely: 'Relapsing malaria, tuberculosis, leishmaniasis, schistosomiasis, strongyloidiasis, filariasis, brucellosis, Q fever, and noninfectious causes.',
                lessLikely: 'Dengue, chikungunya, Zika, and most viral hemorrhagic fevers as the primary cause of new fever.',
                action: 'If malaria-endemic travel occurred within 1 year, malaria remains on the differential; otherwise shift toward chronic infections and common diagnoses.',
            },
        };
        const syndromeMap = {
            0: 'Undifferentiated fever: use the serious-four ED frame first, then expand by geography/exposure.',
            1: 'GI symptoms: enteric fever can present with abdominal pain, diarrhea, or constipation; malaria can also present with GI symptoms.',
            2: 'Rash/arthralgia: prioritize dengue/chikungunya/Zika when timing is short; eschar should trigger empiric doxycycline for rickettsial disease.',
            3: 'Jaundice/renal injury: prioritize leptospirosis, malaria, hepatitis A/E, severe dengue, and sepsis.',
            4: 'Respiratory/neurologic symptoms: escalate isolation and resuscitation; consider severe malaria, meningitis/encephalitis, MERS/avian influenza/TB when exposure fits.',
            5: 'Eosinophilia/chronic symptoms: consider helminths, schistosomiasis, strongyloidiasis, filariasis, and medication/allergic causes.',
        };
        const t = timingMap[timing] || timingMap[1];
        const syndromeNote = syndromeMap[syndrome] || syndromeMap[0];
        const malariaNote = malariaExposure === 0 || malariaExposure === 2
            ? '**MALARIA SAFETY:** malaria must be ruled out after endemic travel regardless of prophylaxis history; repeat smears/RDT strategy if initial tests are negative and suspicion persists.'
            : '**MALARIA SAFETY:** no known endemic exposure lowers malaria probability, but verify the itinerary at sub-national level before excluding it.';
        return {
            value: t.label,
            label: `Incubation ${t.label}`,
            description: `**LIKELY / PRIORITIZE:**\n${t.likely}\n\n**LESS LIKELY BY TIMING:**\n${t.lessLikely}\n\n**SYNDROME MODIFIER:**\n${syndromeNote}\n\n${malariaNote}\n\n**NEXT STEP:**\n${t.action}`,
            colorVar: '--color-primary',
        };
    },
};
export const TI_SYNDROME_DDX_CALCULATOR = {
    id: 'ti-syndrome-ddx',
    title: 'Syndrome-Based DDx',
    subtitle: 'Generate differential by syndrome + region',
    description: 'Generate differential by syndrome + region',
    fields: [
        {
            name: 'syndrome',
            label: 'Primary Syndrome',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Fever alone', points: 0 },
                { label: 'Fever + thrombocytopenia', points: 1 },
                { label: 'Fever + hepatosplenomegaly', points: 2 },
                { label: 'Fever + jaundice', points: 3 },
                { label: 'Fever + eschar', points: 4 },
                { label: 'Fever + rash', points: 5 },
                { label: 'Fever + arthralgia', points: 6 },
                { label: 'Diarrhea', points: 7 },
                { label: 'Respiratory symptoms', points: 8 },
                { label: 'Neurologic symptoms', points: 9 },
            ],
        },
        {
            name: 'region',
            label: 'Travel Region',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Asia (SE or South)', points: 0 },
                { label: 'Sub-Saharan Africa', points: 1 },
                { label: 'Latin America/Caribbean', points: 2 },
                { label: 'Middle East', points: 3 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [],
    computeResult: ({ syndrome, region }) => {
        const syndromeMap = {
            0: 'fever-only',
            1: 'fever-thrombocytopenia',
            2: 'fever-hepatosplenomegaly',
            3: 'fever-jaundice',
            4: 'fever-eschar',
            5: 'fever-rash',
            6: 'fever-arthralgia',
            7: 'diarrhea',
            8: 'respiratory',
            9: 'neurologic',
        };
        const regionMap = {
            0: 'asia',
            1: 'africa',
            2: 'latin-am',
            3: 'middle-east',
        };
        const syndromeVal = syndromeMap[syndrome] || 'fever-thrombocytopenia';
        const regionVal = regionMap[region] || 'asia';
        const ddx = {
            'fever-thrombocytopenia': {
                'asia': '**DDx:** Dengue (most common), malaria, rickettsial\n**Next:** Dengue PCR, malaria smears + RDT, look for eschar',
                'africa': '**DDx:** Malaria (most common), dengue, African tick bite fever\n**Next:** STAT malaria testing, look for eschar, dengue if urban',
                'latin-am': '**DDx:** Dengue (most common), chikungunya, malaria (if Amazon)\n**Next:** Dengue PCR, chikungunya PCR, malaria if rural exposure',
                'middle-east': '**DDx:** Dengue, viral infection, brucellosis\n**Next:** Dengue PCR, blood cultures',
            },
            'fever-hepatosplenomegaly': {
                'asia': '**DDx:** Malaria, typhoid, hepatitis, dengue\n**Next:** Malaria testing, blood cultures, hepatitis panel',
                'africa': '**DDx:** Malaria (most common), typhoid, hepatitis, schistosomiasis\n**Next:** STAT malaria, blood cultures, hepatitis panel',
                'latin-am': '**DDx:** Dengue, typhoid, hepatitis, malaria (if Amazon)\n**Next:** Dengue PCR, blood cultures, hepatitis panel',
                'middle-east': '**DDx:** Brucellosis, typhoid, hepatitis, leishmaniasis\n**Next:** Blood cultures, hepatitis panel, brucella serology',
            },
            'fever-jaundice': {
                'asia': '**DDx:** Hepatitis A/E, malaria, leptospirosis\n**Next:** Hepatitis panel (A IgM, E IgM), malaria testing, leptospirosis PCR/serology',
                'africa': '**DDx:** Malaria (most common with jaundice), hepatitis, leptospirosis, yellow fever\n**Next:** STAT malaria, hepatitis panel, yellow fever serology if unvaccinated',
                'latin-am': '**DDx:** Leptospirosis, hepatitis A, dengue, malaria\n**Next:** Leptospirosis PCR/MAT, hepatitis A IgM, dengue PCR',
                'middle-east': '**DDx:** Hepatitis A/E, leptospirosis, brucellosis\n**Next:** Hepatitis panel, leptospirosis testing, blood cultures',
            },
            'fever-eschar': {
                'asia': '**DDx:** Scrub typhus (rickettsial)\n**URGENT:** Start doxycycline 100mg BID immediately. Case fatality 20-40% if delayed.',
                'africa': '**DDx:** African tick bite fever (rickettsial)\n**URGENT:** Start doxycycline 100mg BID immediately. Excellent outcomes if early treatment.',
                'latin-am': '**DDx:** Rickettsial infection (Rocky Mountain spotted fever-like)\n**URGENT:** Start doxycycline immediately.',
                'middle-east': '**DDx:** Rickettsial infection, cutaneous leishmaniasis\n**URGENT:** Start doxycycline if suspect rickettsial.',
            },
            'fever-arthralgia': {
                'asia': '**DDx:** Chikungunya (severe arthritis), dengue, Zika\n**Next:** Chikungunya PCR (arthritis can persist months), dengue PCR, Zika PCR',
                'africa': '**DDx:** Chikungunya, dengue, malaria\n**Next:** Chikungunya PCR, dengue PCR, STAT malaria testing',
                'latin-am': '**DDx:** Chikungunya (most likely for severe arthritis), dengue, Zika\n**Next:** Chikungunya PCR, dengue PCR. 2026 outbreak: Cuba, Suriname, Bolivia',
                'middle-east': '**DDx:** Brucellosis, viral infection\n**Next:** Blood cultures, brucella serology',
            },
            'diarrhea': {
                'asia': "**DDx:** Traveler's diarrhea (ETEC), Campylobacter, Giardia, typhoid\n**Next:** Stool culture, Giardia antigen, blood cultures if fever",
                'africa': "**DDx:** Traveler's diarrhea, Giardia, E. histolytica, typhoid\n**Next:** Stool culture, stool O&P, blood cultures if fever",
                'latin-am': "**DDx:** Traveler's diarrhea, Giardia, Shigella, E. histolytica\n**Next:** Stool culture, Giardia antigen, stool O&P",
                'middle-east': "**DDx:** Traveler's diarrhea, typhoid, brucellosis\n**Next:** Stool culture, blood cultures if fever",
            },
            'respiratory': {
                'asia': '**DDx:** COVID-19, influenza, avian flu (if poultry contact), TB\n**Next:** COVID PCR, influenza PCR, CXR, consider TB testing',
                'africa': '**DDx:** TB, pneumonia, COVID-19, meningococcal (if Sahel)\n**Next:** CXR, sputum AFB, COVID PCR. Airborne isolation if TB suspected.',
                'latin-am': '**DDx:** COVID-19, influenza, pneumonia\n**Next:** COVID PCR, influenza PCR, CXR',
                'middle-east': '**DDx:** MERS-CoV (if camel/healthcare), COVID-19, pneumonia\n**Next:** MERS-CoV PCR if exposure, COVID PCR, CXR. Airborne isolation if MERS suspected.',
            },
            'neurologic': {
                'asia': '**DDx:** Cerebral malaria, Japanese encephalitis (rural), meningitis\n**Next:** STAT malaria, LP (CSF), blood cultures',
                'africa': '**DDx:** Cerebral malaria (most common), meningococcal meningitis, rabies (if bite)\n**Next:** STAT malaria, LP if malaria negative, rabies PEP if exposure',
                'latin-am': '**DDx:** Meningitis, neurocysticercosis, rabies (if bite)\n**Next:** LP (CSF), head CT, rabies PEP if animal exposure',
                'middle-east': '**DDx:** Meningitis, brucellosis (neurobrucellosis), rabies\n**Next:** LP (CSF), blood cultures, rabies PEP if bite',
            },
        };
        const result = ddx[syndromeVal]?.[regionVal] || 'Consult ID for complex cases';
        return {
            value: syndromeVal,
            label: `${syndromeVal.replace(/-/g, ' ').toUpperCase()}`,
            description: result,
            colorVar: '--color-primary',
        };
    },
};
export const TI_MALARIA_PROPHYLAXIS_CALCULATOR = {
    id: 'ti-malaria-ppx',
    title: 'Malaria Prophylaxis Assessment',
    subtitle: 'Evaluate compliance and breakthrough risk',
    description: 'Evaluate compliance and breakthrough risk',
    fields: [
        {
            name: 'drug',
            label: 'Prophylaxis Drug',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None / Unknown', points: 0 },
                { label: 'Atovaquone-proguanil (Malarone)', points: 1 },
                { label: 'Doxycycline', points: 2 },
                { label: 'Mefloquine (Lariam)', points: 3 },
                { label: 'Chloroquine', points: 4 },
            ],
        },
        {
            name: 'compliance',
            label: 'Compliance During Travel',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Excellent (no missed doses)', points: 0 },
                { label: 'Good (occasional missed dose)', points: 1 },
                { label: 'Poor (frequent missed doses)', points: 2 },
                { label: 'Unknown', points: 3 },
            ],
        },
        {
            name: 'postTravel',
            label: 'Continued Post-Travel?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Yes, continued as directed', points: 0 },
                { label: 'No, stopped upon return', points: 1 },
                { label: 'Unknown', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [],
    computeResult: ({ drug, compliance, postTravel }) => {
        const drugMap = {
            0: 'none',
            1: 'atovaquone-proguanil',
            2: 'doxycycline',
            3: 'mefloquine',
            4: 'chloroquine',
        };
        const complianceMap = {
            0: 'excellent',
            1: 'good',
            2: 'poor',
            3: 'unknown',
        };
        const postTravelMap = {
            0: 'yes',
            1: 'no',
            2: 'unknown',
        };
        const drugVal = drugMap[drug] || 'none';
        const complianceVal = complianceMap[compliance] || 'unknown';
        const postTravelVal = postTravelMap[postTravel] || 'unknown';
        if (drugVal === 'none') {
            return {
                value: 'NO-PPX',
                label: '⚠️ No Prophylaxis',
                description: `**NO MALARIA PROPHYLAXIS**\n\n**IMPLICATIONS:**\n• **STAT malaria testing mandatory** for any fever\n• Higher risk for malaria\n• Thick & thin blood smears + RDT\n• Repeat q12-24h x3 if initial negative\n\n**TREATMENT:**\nIf positive → start treatment immediately\n\n**CDC Malaria Hotline:**\n• Business: 770-488-7788 or 855-856-4713\n• After hours: 770-488-7100`,
                colorVar: '--color-critical',
            };
        }
        const postTravelReq = {
            'atovaquone-proguanil': '7 days post-travel',
            'doxycycline': '4 weeks post-travel',
            'mefloquine': '4 weeks post-travel',
            'chloroquine': '4 weeks post-travel',
        };
        const req = postTravelReq[drugVal] || '4 weeks';
        if (complianceVal === 'poor' || postTravelVal === 'no') {
            return {
                value: 'POOR-COMPLIANCE',
                label: '⚠️ Poor Compliance / Incomplete',
                description: `**SUBOPTIMAL PROPHYLAXIS**\n\nDrug: ${drugVal}\nCompliance: ${complianceVal}\nPost-travel: ${postTravelVal === 'no' ? `Stopped early (should continue ${req})` : 'Poor compliance'}\n\n**MALARIA STILL POSSIBLE:**\n• **Test as if no prophylaxis**\n• STAT thick/thin smears + RDT\n• Repeat q12-24h x3 if negative\n• No drug is 100% effective\n• Poor compliance = breakthrough common\n\n**COMPLIANCE DATA:**\n• Weekly regimens (mefloquine) have better compliance than daily\n• Doxycycline has highest discontinuation rate`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'GOOD-COMPLIANCE',
            label: '✓ Good Compliance',
            description: `**ADEQUATE PROPHYLAXIS**\n\nDrug: ${drugVal}\nCompliance: ${complianceVal}\nPost-travel continuation: ${postTravelVal}\n\n**BREAKTHROUGH MALARIA STILL POSSIBLE:**\n• No drug is 100% effective\n• **Still test if fever from endemic area**\n• STAT thick/thin smears + RDT\n• Repeat q12-24h x3 if initial negative\n\n**POST-TRAVEL DURATION:**\n• ${drugVal}: continue ${req}\n\n**NOTE:**\nGood compliance reduces but doesn't eliminate risk. Test all fevers from malaria-endemic areas.`,
            colorVar: '--color-primary',
        };
    },
};
export const TI_EMPIRIC_TREATMENT_CALCULATOR = {
    id: 'ti-empiric-tx',
    title: 'Empiric Treatment Guide',
    subtitle: 'Syndrome-based empiric antibiotics',
    description: 'Syndrome-based empiric antibiotics',
    fields: [
        {
            name: 'syndrome',
            label: 'Clinical Syndrome',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Suspected Typhoid/Enteric Fever', points: 0 },
                { label: 'Suspected Rickettsial (Eschar Present)', points: 1 },
                { label: 'Dysentery (Bloody Diarrhea + Fever)', points: 2 },
                { label: 'Severe Leptospirosis', points: 3 },
                { label: 'Mild Leptospirosis', points: 4 },
                { label: 'Meningitis/Encephalitis', points: 5 },
                { label: "Traveler's Diarrhea (Moderate-Severe)", points: 6 },
            ],
        },
        {
            name: 'region',
            label: 'Travel Region (if applicable)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Iraq or Pakistan', points: 0 },
                { label: 'Other region', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [],
    computeResult: ({ syndrome, region }) => {
        const syndromeMap = {
            0: 'typhoid',
            1: 'rickettsial',
            2: 'dysentery',
            3: 'leptospirosis-severe',
            4: 'leptospirosis-mild',
            5: 'meningitis',
            6: 'td',
        };
        const regionMap = {
            0: 'iraq-pakistan',
            1: 'other',
        };
        const syndromeVal = syndromeMap[syndrome] || 'typhoid';
        const regionVal = regionMap[region] || 'other';
        const treatments = {
            'typhoid': {
                rx: regionVal === 'iraq-pakistan'
                    ? '**Azithromycin 1g PO day 1, then 500mg daily x 6 days** (uncomplicated)\n\nOR\n\n**Carbapenem** (meropenem 1g IV q8h) if complicated'
                    : '**Ceftriaxone 2g IV daily** (first-line)\n\nOR\n\n**Azithromycin 1g PO day 1, then 500mg daily x 6 days** (alternative)',
                notes: 'Iraq/Pakistan: ceftriaxone resistance common. Other regions: ceftriaxone preferred. DO NOT use fluoroquinolones (widespread resistance). Get blood cultures BEFORE antibiotics.',
            },
            'rickettsial': {
                rx: '**Doxycycline 100mg PO/IV BID x 7-10 days**\n\n**START IMMEDIATELY**',
                notes: '⚠️ DO NOT WAIT FOR SEROLOGY. Eschar + fever + travel = start doxycycline in ED. Case fatality 20-40% if delayed. Excellent outcomes if started within first week.',
            },
            'dysentery': {
                rx: '**Azithromycin 500mg PO daily x 3 days**\n\n**Plus IV fluids**\n\n**Avoid antimotility agents** (loperamide)',
                notes: 'Empiric treatment before culture. If E. coli O157:H7 suspected → supportive only (antibiotics may increase HUS risk). If E. histolytica confirmed → add metronidazole 750mg TID x 7-10 days + luminal agent.',
            },
            'leptospirosis-severe': {
                rx: '**Penicillin G 1.5 million units IV q6h**\n\nOR\n\n**Ceftriaxone 1g IV daily**\n\n**Plus supportive care** (dialysis, mechanical ventilation as needed)',
                notes: "Severe = Weil's disease (jaundice, renal failure, pulmonary hemorrhage). High mortality without treatment.",
            },
            'leptospirosis-mild': {
                rx: '**Doxycycline 100mg PO BID x 7 days**\n\nAlternatives: amoxicillin 500mg TID, azithromycin 500mg daily',
                notes: 'Mild = no organ dysfunction. Freshwater/flood exposure + fever + myalgia (esp. calves) + conjunctival injection.',
            },
            'meningitis': {
                rx: '**Ceftriaxone 2g IV** OR **Cefotaxime 2g IV**\n\n**Add vancomycin** if concern for resistant pneumococcus\n\n**Add acyclovir 10mg/kg IV q8h** if encephalitis features',
                notes: "Get blood cultures → LP → START ANTIBIOTICS. Don't delay treatment waiting for LP. Meningococcal → droplet precautions, notify public health.",
            },
            'td': {
                rx: '**Azithromycin 1000mg single dose** OR **500mg daily x 3 days**\n\nAlternative: fluoroquinolone (if from area without resistance)\n\n**Plus loperamide** (if no fever, no blood)',
                notes: 'Mild diarrhea: hydration only. Moderate-severe: add antibiotics. Avoid antimotility agents if fever or bloody stools.',
            },
        };
        const tx = treatments[syndromeVal] || { rx: 'Consult ID', notes: '' };
        return {
            value: syndromeVal,
            label: 'Empiric Treatment',
            description: `**${syndromeVal.toUpperCase().replace(/-/g, ' ')}**\n\n**TREATMENT:**\n${tx.rx}\n\n**NOTES:**\n${tx.notes}`,
            colorVar: '--color-primary',
        };
    },
};
export const TI_ADMISSION_CRITERIA_CALCULATOR = {
    id: 'ti-admission',
    title: 'Admission Criteria',
    subtitle: 'Disposition decision support',
    description: 'Disposition decision support',
    fields: [
        {
            name: 'malaria',
            label: 'Malaria Testing',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Positive - P. falciparum', points: 0 },
                { label: 'Positive - other species', points: 1 },
                { label: 'Negative', points: 2 },
                { label: 'Pending from endemic area', points: 3 },
            ],
        },
        {
            name: 'vitals',
            label: 'Hemodynamic Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Unstable (hypotension, tachycardia)', points: 0 },
                { label: 'Stable', points: 1 },
            ],
        },
        {
            name: 'mental',
            label: 'Mental Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Altered mental status', points: 0 },
                { label: 'Normal', points: 1 },
            ],
        },
        {
            name: 'labs',
            label: 'Laboratory Abnormalities',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Severe (thrombocytopenia <50k, Cr >2, elevated bili)', points: 0 },
                { label: 'Mild abnormalities', points: 1 },
                { label: 'Normal', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [],
    computeResult: ({ malaria, vitals, mental, labs }) => {
        if (malaria === 0) {
            return {
                value: 'ADMIT-ICU',
                label: '⚠️ ADMIT - ICU',
                description: `**MANDATORY ADMISSION**\n\n**P. falciparum malaria = MEDICAL EMERGENCY**\n\n• ICU admission\n• ID consultation\n• CDC Malaria Hotline: 770-488-7788 (business) or 770-488-7100 (after hours)\n• Start treatment immediately\n• Can deteriorate within 24-36 hours\n\n**TREATMENT:**\n• IV artesunate for severe malaria (commercial supply)\n• If delayed: interim oral artemether-lumefantrine; doxycycline alone is not adequate`,
                colorVar: '--color-critical',
            };
        }
        if (vitals === 0 || mental === 0) {
            return {
                value: 'ADMIT-ICU',
                label: '⚠️ ADMIT - ICU',
                description: `**MANDATORY ADMISSION**\n\n**Critical illness:**\n• Hemodynamic instability OR altered mental status\n• ICU level care required\n• ID consultation\n• Broad infectious workup\n• Empiric treatment as indicated\n\n**DDx:**\n• Severe dengue (shock syndrome)\n• Meningococcal sepsis\n• Cerebral malaria\n• Severe leptospirosis\n• Typhoid with complications`,
                colorVar: '--color-critical',
            };
        }
        if (malaria === 3) {
            return {
                value: 'ADMIT-OBSERVATION',
                label: 'ADMIT - Observation',
                description: `**ADMIT FOR OBSERVATION**\n\n**Pending malaria testing from endemic area:**\n• Low threshold for admission\n• Complete malaria workup (repeat q12-24h x3)\n• Expedited infectious workup\n• Can deteriorate rapidly if malaria\n\n**DISCHARGE ONLY IF:**\n• Malaria ruled out (3 negative tests)\n• Alternative diagnosis confirmed\n• Hemodynamically stable\n• Reliable for outpatient follow-up`,
                colorVar: '--color-warning',
            };
        }
        if (malaria === 1 && (labs === 0 || vitals === 0)) {
            return {
                value: 'ADMIT',
                label: 'ADMIT - Floor',
                description: `**ADMISSION RECOMMENDED**\n\n**Non-falciparum malaria with complications OR severe labs:**\n• Floor admission\n• ID consultation\n• Treatment initiation\n• Monitor for complications\n\n**Species:** P. vivax, P. ovale, P. malariae generally less severe but still require treatment and monitoring.`,
                colorVar: '--color-warning',
            };
        }
        if (labs === 0) {
            return {
                value: 'ADMIT',
                label: 'ADMIT - Floor',
                description: `**ADMISSION RECOMMENDED**\n\n**Severe laboratory abnormalities:**\n• Thrombocytopenia <50k\n• Renal dysfunction (Cr >2)\n• Elevated bilirubin\n• Other organ dysfunction\n\n**WORKUP:**\n• Complete infectious evaluation\n• ID consultation\n• Monitor for clinical deterioration\n\n**Consider:** dengue, malaria, leptospirosis, typhoid`,
                colorVar: '--color-warning',
            };
        }
        if (malaria === 2 && vitals === 1 && mental === 1 && (labs === 2 || labs === 1)) {
            return {
                value: 'DISCHARGE',
                label: '✓ Safe for Discharge',
                description: `**SAFE DISCHARGE CRITERIA MET**\n\n**Requirements:**\n☑ Hemodynamically stable\n☑ Normal mental status\n☑ Malaria ruled out\n☑ No severe lab abnormalities\n\n**DISCHARGE PLAN:**\n• **ID follow-up within 24-48 hours** (arrange before discharge)\n• Complete diagnostic workup as outpatient (stool studies, serology)\n• **Return precautions**: fever, bleeding, confusion, persistent vomiting, SOB, inability to tolerate PO\n• Provide empiric treatment if indicated\n\n**EXAMPLES:**\n• Mild traveler's diarrhea → azithromycin, hydration\n• Suspected dengue (stable) → acetaminophen, close f/u\n• Mild viral syndrome → supportive care, ID f/u`,
                colorVar: '--color-primary',
            };
        }
        return {
            value: 'ASSESS',
            label: 'Clinical Judgment Required',
            description: `**BORDERLINE CASE - USE CLINICAL JUDGMENT**\n\n**ADMIT IF:**\n• Undiagnosed undifferentiated fever\n• Diagnostic uncertainty\n• Unable to arrange reliable outpatient follow-up\n• Patient/family concern\n• Social factors\n\n**DISCHARGE IF:**\n• Clear diagnosis with outpatient treatment plan\n• Reliable follow-up within 24-48 hours\n• Patient understands return precautions\n• Tolerating PO fluids/medications\n\n**LOW THRESHOLD FOR ADMISSION** in returned travelers with unexplained illness.`,
            colorVar: '--color-text-secondary',
        };
    },
};
export const TI_ISOLATION_PRECAUTIONS_CALCULATOR = {
    id: 'ti-isolation',
    title: 'Isolation Precautions',
    subtitle: 'CDC isolation guidelines for travel infections',
    description: 'CDC isolation guidelines for travel infections',
    fields: [
        {
            name: 'presentation',
            label: 'Clinical Presentation',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Respiratory distress', points: 0 },
                { label: 'Hemorrhagic symptoms (bleeding)', points: 1 },
                { label: 'Suspected measles (rash + fever)', points: 2 },
                { label: 'Suspected meningococcal disease', points: 3 },
                { label: 'Suspected TB', points: 4 },
                { label: 'Fever only (no above features)', points: 5 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [],
    computeResult: ({ presentation }) => {
        const presentationMap = {
            0: 'respiratory-distress',
            1: 'hemorrhagic',
            2: 'suspected-measles',
            3: 'meningococcal',
            4: 'suspected-tb',
            5: 'fever-only',
        };
        const presentationVal = presentationMap[presentation] || 'fever-only';
        const precautions = {
            'respiratory-distress': {
                level: '⚠️ AIRBORNE + CONTACT',
                details: '**PRECAUTIONS:**\n• AIIR room (negative pressure)\n• N95 respirator for all staff\n• Gown and gloves\n• Eye protection\n\n**RULE OUT:**\n• MERS-CoV (Middle East, camel/healthcare)\n• Avian influenza (Asia, poultry contact)\n• Tuberculosis\n• Measles\n• COVID-19 variants',
                duration: 'Until diagnosis confirmed or ruled out',
            },
            'hemorrhagic': {
                level: '⚠️ CONTACT + DROPLET',
                details: '**PRECAUTIONS:**\n• Private room\n• Gown and gloves\n• Face mask/eye protection\n• Limit staff exposure\n\n**NOTIFY IMMEDIATELY:**\n• Infection control\n• Public health\n• CDC (viral hemorrhagic fever)\n\n**RULE OUT:**\n• Viral hemorrhagic fever (Ebola, Lassa, etc.)\n• Severe dengue (dengue hemorrhagic fever)\n• Meningococcemia',
                duration: 'Until diagnosis confirmed',
            },
            'suspected-measles': {
                level: '⚠️ AIRBORNE',
                details: '**PRECAUTIONS:**\n• **AIIR room (negative pressure)** - CRITICAL\n• **N95 respirator** for all staff\n• Limit staff to immune only if possible\n\n**DURATION:**\n• **4 days after rash onset** (Day 0 = rash onset)\n\n**IMMEDIATE ACTIONS:**\n• Measles PCR (nasopharyngeal, urine)\n• **Notify public health immediately**\n• Contact tracing\n• PEP for unvaccinated contacts (MMR <72hr or IG <6 days)\n\n**2026 ALERT:**\n1,671 US cases (highest since 2000). Most from unvaccinated travelers.',
                duration: '4 days after rash onset',
            },
            'meningococcal': {
                level: '⚠️ DROPLET',
                details: "**PRECAUTIONS:**\n• Private room\n• Surgical mask for staff within 3 feet\n• Gown and gloves for contact\n\n**DURATION:**\n• 24 hours after effective antibiotic initiated\n\n**IMMEDIATE ACTIONS:**\n• Blood cultures\n• LP (if no contraindications)\n• Start ceftriaxone 2g IV (don't delay for LP)\n• **Notify public health** (contact prophylaxis needed)\n\n**PROPHYLAXIS:**\nClose contacts need ciprofloxacin or ceftriaxone within 24 hours",
                duration: '24 hours after antibiotics started',
            },
            'suspected-tb': {
                level: '⚠️ AIRBORNE',
                details: '**PRECAUTIONS:**\n• AIIR room (negative pressure)\n• N95 respirator for all staff\n• Keep door closed\n\n**DURATION:**\n• Until 3 negative AFB sputum smears OR diagnosis ruled out\n\n**WORKUP:**\n• CXR (upper lobe cavitary lesions)\n• Sputum AFB smear x3 (early morning)\n• Sputum culture & NAAT\n• IGRA or TST\n\n**CONSULTATION:**\n• ID before starting treatment\n• Public health if confirmed',
                duration: '3 negative AFB smears or diagnosis excluded',
            },
            'fever-only': {
                level: 'STANDARD',
                details: '**PRECAUTIONS:**\n• Standard precautions\n• Hand hygiene\n• Source isolation (private room if available)\n• Respiratory etiquette\n\n**UPGRADE IF:**\n• Develops respiratory symptoms → airborne\n• Develops hemorrhagic symptoms → contact + droplet\n• Develops rash → consider measles (airborne)\n• Confirmed meningococcal → droplet\n\n**WORKUP:**\n• Complete infectious evaluation\n• Malaria testing if from endemic area\n• Dengue/arboviral if indicated\n• Blood cultures if septic',
                duration: 'Reassess based on diagnosis',
            },
        };
        const p = precautions[presentationVal] || precautions['fever-only'];
        return {
            value: presentationVal,
            label: p.level,
            description: `${p.details}\n\n**DURATION:**\n${p.duration}`,
            colorVar: presentationVal === 'fever-only' ? '--color-primary' : '--color-critical',
        };
    },
};
export const TI_CDC_RESOURCES_CALCULATOR = {
    id: 'ti-cdc-resources',
    title: 'CDC Resources & Hotlines',
    subtitle: 'Quick access to CDC travel health resources',
    description: 'Quick access to CDC travel health resources',
    fields: [
        {
            name: 'resource',
            label: 'Resource Needed',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Malaria Hotline & Treatment', points: 0 },
                { label: 'Yellow Book / Post-Travel Evaluation', points: 1 },
                { label: 'Current Travel Notices & Outbreaks', points: 2 },
                { label: 'Dengue/Chikungunya/Zika', points: 3 },
                { label: 'Typhoid & Enteric Fever', points: 4 },
                { label: 'Rickettsial Diseases', points: 5 },
                { label: "Traveler's Diarrhea", points: 6 },
                { label: 'Measles Information', points: 7 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [],
    computeResult: ({ resource }) => {
        const resourceMap = {
            0: 'malaria',
            1: 'yellow-book',
            2: 'travel-notices',
            3: 'arboviral',
            4: 'typhoid',
            5: 'rickettsial',
            6: 'diarrhea',
            7: 'measles',
        };
        const resourceVal = resourceMap[resource] || 'yellow-book';
        const resources = {
            'malaria': {
                info: '**CDC MALARIA HOTLINE (24/7):**\n\n• **Business Hours (9am-5pm ET Mon-Fri):**\n  - 770-488-7788\n  - Toll-free: 855-856-4713\n\n• **After Hours / Weekends:**\n  - 770-488-7100 (CDC Emergency Operations Center)\n  - Ask for Malaria Branch on-call\n\n**IV ARTESUNATE:**\nFDA-approved commercial supply for severe malaria; hospital pharmacy should contact its distributor or Amivas 855-526-4827 (24/7). CDC provides clinical consultation.',
                links: '**LINKS:**\n• Diagnosis: https://www.cdc.gov/malaria/hcp/diagnosis-testing/\n• Treatment: https://www.cdc.gov/malaria/hcp/clinical-guidance/diagnosis-treatment.html',
            },
            'yellow-book': {
                info: '**CDC YELLOW BOOK 2026:**\n\nComprehensive resource for travel health',
                links: '**LINKS:**\n• Yellow Book Home: https://www.cdc.gov/yellow-book/\n• Post-Travel Evaluation: https://www.cdc.gov/yellow-book/hcp/post-travel-evaluation/\n• Fever in Returned Traveler: https://wwwnc.cdc.gov/travel/yellowbook/2024/posttravel-evaluation/fever-in-the-returned-traveler\n• NCBI Bookshelf: https://www.ncbi.nlm.nih.gov/books/NBK620896/',
            },
            'travel-notices': {
                info: '**CURRENT TRAVEL HEALTH NOTICES:**\n\n2026 Outbreaks:\n• Dengue: Colombia, Cuba, Nicaragua, Puerto Rico, Samoa, Philippines\n• Chikungunya: Cuba, Suriname, Bolivia\n• Measles: 1,671 US cases (highest since 2000)\n• COVID-19: BA.3.2 "Cicada" variant (23+ countries)',
                links: '**LINKS:**\n• Travel Notices: https://wwwnc.cdc.gov/travel/notices\n• Disease Outbreak News: https://www.who.int/emergencies/disease-outbreak-news',
            },
            'arboviral': {
                info: '**DENGUE, CHIKUNGUNYA, ZIKA:**\n\n• No specific treatment\n• NO NSAIDs until dengue ruled out\n• Acetaminophen only\n• Monitor for warning signs\n• 2026: active outbreaks in Americas, Asia, Africa',
                links: '**LINKS:**\n• Chikungunya: https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/chikungunya.html\n• Zika: https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/zika.html\n• Dengue: https://www.cdc.gov/dengue/',
            },
            'typhoid': {
                info: '**TYPHOID & PARATYPHOID FEVER:**\n\n• Incubation: 7-21 days\n• Iraq/Pakistan: ceftriaxone-resistant → use azithromycin or carbapenem\n• Other regions: ceftriaxone first-line\n• Blood cultures before antibiotics',
                links: '**LINKS:**\n• CDC Typhoid: https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/typhoid-and-paratyphoid-fever.html\n• StatPearls: https://www.ncbi.nlm.nih.gov/books/NBK557513/',
            },
            'rickettsial': {
                info: "**RICKETTSIAL INFECTIONS:**\n\n• Eschar = pathognomonic\n• START DOXYCYCLINE IMMEDIATELY\n• Don't wait for serology\n• Case fatality 20-40% if delayed\n• Excellent outcomes if early treatment",
                links: '**LINKS:**\n• CDC Rickettsial 2026: https://www.ncbi.nlm.nih.gov/books/NBK620978/\n• StatPearls: https://www.ncbi.nlm.nih.gov/books/NBK431127/',
            },
            'diarrhea': {
                info: "**TRAVELER'S DIARRHEA:**\n\n• Acute (<2 weeks): bacterial/viral\n• Persistent (>2 weeks): parasites (Giardia, Crypto, E. histolytica)\n• Azithromycin first-line for moderate-severe\n• Serial stool O&P x3 for persistent",
                links: "**LINKS:**\n• CDC Travelers' Diarrhea: https://www.cdc.gov/yellow-book/hcp/preparing-international-travelers/travelers-diarrhea.html\n• Post-Travel Diarrhea: https://www.cdc.gov/yellow-book/hcp/post-travel-evaluation/post-travel-diarrhea.html\n• StatPearls: https://www.ncbi.nlm.nih.gov/books/NBK459348/",
            },
            'measles': {
                info: '**MEASLES 2026:**\n\n• 1,671 US cases (highest since 2000)\n• AIRBORNE ISOLATION (AIIR, N95)\n• Duration: 4 days after rash onset\n• Notify public health immediately\n• PEP: MMR <72hr or IG <6 days',
                links: '**LINKS:**\n• CDC Measles Cases: https://www.cdc.gov/measles/data-research/\n• Infection Control: https://www.cdc.gov/infection-control/hcp/measles/',
            },
        };
        const r = resources[resourceVal] || resources['yellow-book'];
        return {
            value: resourceVal,
            label: 'CDC Resource',
            description: `${r.info}\n\n${r.links}`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Malaria Severity Score (Scored)
// -------------------------------------------------------------------
export const MALARIA_SEVERITY_CALCULATOR = {
    id: 'malaria-severity',
    title: 'Malaria Severity Score',
    subtitle: 'Severe Malaria Criteria • CDC Parasitemia Threshold',
    description: 'With malaria, parasitemia ≥5% alone defines severe disease under CDC guidance and warrants IV artesunate, even without other severity criteria. Other severe findings can qualify at lower parasitemia. WHO uses a higher parasitemia cutoff.',
    fields: [
        { name: 'impaired-consciousness', label: 'Impaired consciousness (GCS <11)', type: 'toggle', points: 1 },
        { name: 'prostration', label: 'Prostration (inability to sit/stand unassisted)', type: 'toggle', points: 1 },
        { name: 'convulsions', label: 'Multiple convulsions (≥2 in 24h)', type: 'toggle', points: 1 },
        { name: 'acidotic-breathing', label: 'Respiratory distress (acidotic breathing)', type: 'toggle', points: 1 },
        { name: 'shock', label: 'Circulatory collapse / shock', type: 'toggle', points: 1, description: 'SBP <70 mmHg (children), <80 mmHg (adults)' },
        { name: 'pulm-edema', label: 'Acute pulmonary edema (radiographic)', type: 'toggle', points: 1 },
        { name: 'bleeding', label: 'Abnormal bleeding (spontaneous)', type: 'toggle', points: 1 },
        { name: 'jaundice', label: 'Jaundice (bilirubin >3 mg/dL + parasitemia >100,000)', type: 'toggle', points: 1 },
        { name: 'parasitemia', label: 'Parasitemia ≥5% (CDC; sufficient alone)', type: 'toggle', points: 1 },
        { name: 'anemia', label: 'Severe anemia (Hgb <5 g/dL children, <7 adults)', type: 'toggle', points: 1 },
        { name: 'hypoglycemia', label: 'Hypoglycemia (glucose <40 mg/dL)', type: 'toggle', points: 1 },
        { name: 'acidosis', label: 'Metabolic acidosis (pH <7.25 or HCO₃ <15)', type: 'toggle', points: 1 },
        { name: 'renal', label: 'Renal impairment (creatinine >3 mg/dL)', type: 'toggle', points: 1 },
        { name: 'lactate', label: 'Hyperlactatemia (lactate >5 mmol/L)', type: 'toggle', points: 1 },
        { name: 'hemoglobinuria', label: 'Hemoglobinuria (macroscopic dark urine)', type: 'toggle', points: 1 },
    ],
    results: [
        { min: -Infinity, max: 1, label: 'Uncomplicated Malaria', risk: 'No severe criteria', mortality: 'Oral ACT regimen. Admit all P. falciparum for observation.', colorVar: '--color-primary' },
        { min: 1, max: Infinity, label: 'SEVERE MALARIA', risk: '≥1 severe criterion present (CDC parasitemia ≥5%)', mortality: 'ICU admission. Prompt IV artesunate. CDC consultation: 770-488-7788 or 770-488-7100. Mortality 10-50% depending on complications.', colorVar: '--color-danger' },
    ],
    thresholdNote: '**Parasitemia ≥5% alone = SEVERE MALARIA (CDC), even without other severity findings.** Any other severe criterion also qualifies. Call CDC Malaria Hotline: 770-488-7788 (M-F 9am-5pm ET) or 770-488-7100 (24/7 after hours). IV artesunate is ONLY treatment for severe malaria.',
    citations: [
        'CDC. Clinical Guidance: Treatment of Severe Malaria. https://www.cdc.gov/malaria/hcp/clinical-guidance/iv-artesunate-us.html (accessed November 5, 2026).',
        'WHO. Guidelines for the Treatment of Malaria. 3rd Edition. World Health Organization. 2023.',
        'Trampuz A, Jereb M, Muzlovic I, Prabhu RM. Clinical Review: Severe Malaria. Crit Care. 2003;7(4):315-323.',
    ],
};
// -------------------------------------------------------------------
// Parasitemia Calculator (Formula-Based)
// -------------------------------------------------------------------
export const PARASITEMIA_CALC_CALCULATOR = {
    id: 'parasitemia-calc',
    title: 'Parasitemia Calculator',
    subtitle: 'Percent Infected RBCs',
    description: 'Calculates parasitemia percentage from thin blood smear counts. Parasitemia ≥5% defines severe malaria under CDC guidance and warrants IV artesunate even without other severity criteria.',
    fields: [
        {
            name: 'infected-rbcs',
            label: 'Infected RBCs Counted',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'cells',
            description: 'Number of parasitized RBCs on thin smear',
        },
        {
            name: 'total-rbcs',
            label: 'Total RBCs Counted',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'cells',
            description: 'Total RBCs counted (typically 500-1000)',
        },
    ],
    results: [],
    thresholdNote: '**≥5% = severe malaria (CDC), even without other severity criteria** — ICU admission + IV artesunate required. Repeat smears q12-24h to monitor treatment response.',
    citations: [
        'CDC. Clinical Guidance: Treatment of Severe Malaria. https://www.cdc.gov/malaria/hcp/clinical-guidance/iv-artesunate-us.html (accessed November 5, 2026).',
        'WHO. Guidelines for the Treatment of Malaria. 3rd Edition. World Health Organization. 2023.',
        'CDC. Malaria: Diagnosis & Treatment (United States). Centers for Disease Control and Prevention. 2024.',
    ],
    computeResult: (values) => {
        const infected = values['infected-rbcs'] || 0;
        const total = values['total-rbcs'] || 0;
        if (infected <= 0 || total <= 0) {
            return {
                value: '--',
                label: 'Enter values',
                description: 'Enter infected RBCs and total RBCs counted to calculate parasitemia.',
                colorVar: '--color-text-muted',
            };
        }
        if (infected > total) {
            return {
                value: 'Error',
                label: 'Invalid Input',
                description: 'Infected RBCs cannot exceed total RBCs counted.',
                colorVar: '--color-danger',
            };
        }
        const parasitemia = (infected / total) * 100;
        const parasitemiaRounded = Math.round(parasitemia * 100) / 100;
        let label;
        let description;
        let colorVar;
        if (parasitemia < 1) {
            label = 'Low Parasitemia';
            description = '<1% — uncomplicated malaria if no other severe criteria. Admit all P. falciparum cases for observation.';
            colorVar = '--color-primary';
        }
        else if (parasitemia < 5) {
            label = 'Moderate Parasitemia';
            description = '1% to <5% — below the CDC parasitemia threshold. Other severe criteria still require IV artesunate. Monitor closely and repeat smears q12-24h.';
            colorVar = '--color-warning';
        }
        else {
            label = 'SEVERE MALARIA';
            description = '≥5% meets the CDC severe malaria criterion, even without other severity findings. Prompt IV artesunate and ICU admission. Applies regardless of species. CDC consultation: 770-488-7788 or 770-488-7100.';
            colorVar = '--color-danger';
        }
        return {
            value: parasitemia < 5 && parasitemiaRounded >= 5 ? '<5%' : `${parasitemiaRounded}%`,
            label,
            description,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Artesunate Dosing Calculator (Formula-Based)
// -------------------------------------------------------------------
export const ARTESUNATE_DOSING_CALCULATOR = {
    id: 'artesunate-dosing',
    title: 'IV Artesunate Dosing',
    subtitle: 'CDC Severe Malaria Regimen • All Ages',
    description: 'IV artesunate is FDA-approved and commercially available. CDC regimen: 2.4 mg/kg IV using actual body weight for all ages. Known allergy to IV artemisinins is a contraindication.',
    fields: [
        { name: 'regimen', label: 'Medication / Regimen', type: 'select', points: 0,
            selectOptions: [{ label: 'IV artesunate • CDC • 2.4 mg/kg (all ages)', points: 0 }] },
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, valueIsPoints: true,
            unit: 'kg', description: 'Actual body weight; same CDC dose below and above 20 kg' },
    ],
    results: [],
    thresholdNote: 'After dose 3, obtain a thin smear at least 4 hours later. Continue 2.4 mg/kg IV every 24 hours if parasitemia >1% OR oral medication is not tolerated, for a maximum of 7 total days of IV therapy. Reassess parasitemia daily. Once parasitemia is ≤1% AND oral medication is tolerated, start a full oral regimen 8-24 hours after the last IV dose, even after 7 days of IV therapy. For P. falciparum, artemether-lumefantrine requires 5 days (10 doses) under CDC August 2026 guidance; atovaquone-proguanil is an alternative 3-day regimen.',
    citations: ['CDC. Treatment of Severe Malaria. Updated August 17, 2026. https://www.cdc.gov/malaria/hcp/clinical-guidance/iv-artesunate-us.html (accessed November 5, 2026).'],
    computeResult: (values) => {
        const weight = values['weight'];
        if (!Number.isFinite(weight) || weight <= 0) {
            return { value: '--', label: 'Enter weight', description: 'Enter a positive actual body weight in kg.', colorVar: '--color-text-muted' };
        }
        const singleDoseRounded = Math.round(weight * 2.4 * 10) / 10;
        return {
            value: `${singleDoseRounded} mg`,
            label: 'IV Dose (2.4 mg/kg; all ages)',
            description: `**INITIAL DOSES:** ${singleDoseRounded} mg IV at 0, 12, and 24 hours.\n\n**AFTER DOSE 3:** Check a thin smear at least 4 hours later. If parasitemia >1% OR oral medication is not tolerated, give ${singleDoseRounded} mg IV every 24 hours. Check parasitemia daily; maximum 7 total days of IV treatment.\n\n**ORAL TRANSITION:** At parasitemia ≤1% AND oral tolerance, begin a full oral course 8-24 hours after the last IV dose. P. falciparum: artemether-lumefantrine 5 days (10 doses), or another CDC regimen. Full oral treatment is required even after 7 IV days.\n\n**SAFETY:** Known allergy to IV artemisinins is a contraindication. CDC specifies no fixed maximum mg/dose; dose is locked to actual weight. Monitor CBC weekly for 4 weeks from treatment initiation.\n\n**ACCESS:** FDA-approved commercial supply through hospital pharmacy/distributor; Amivas 855-526-4827 (24/7). CDC is for consultation, not drug supply.`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Primaquine Safety Calculator (Decision Logic)
// -------------------------------------------------------------------
export const PRIMAQUINE_SAFETY_CALCULATOR = {
    id: 'primaquine-safety',
    title: 'Primaquine Safety Check',
    subtitle: 'G6PD Testing & Contraindications',
    description: 'Primaquine is REQUIRED for radical cure of P. vivax and P. ovale (eradicates dormant liver stages). G6PD testing is MANDATORY before prescribing due to hemolysis risk in deficient patients.',
    fields: [
        {
            name: 'g6pd-status',
            label: 'G6PD Enzyme Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal (quantitative test)', points: 0 },
                { label: 'Deficient', points: 1 },
                { label: 'Unknown / Not tested', points: 2 },
            ],
        },
        {
            name: 'weight',
            label: 'Weight',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'kg',
            description: 'For dosing calculation',
        },
        {
            name: 'pregnant',
            label: 'Pregnant',
            type: 'toggle',
            points: 1,
            description: 'Risk to fetus if fetus is G6PD-deficient',
        },
        {
            name: 'breastfeeding',
            label: 'Breastfeeding infant <6 months or G6PD-deficient',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'infant',
            label: 'Infant <6 months of age',
            type: 'toggle',
            points: 1,
        },
    ],
    results: [],
    thresholdNote: '**Standard regimen:** 30 mg base (52.6 mg salt) PO daily × 14 days. **High-dose alternative:** 0.5 mg/kg base daily × 14 days (higher cure rates, more GI side effects). **G6PD-deficient weekly regimen:** 45 mg base once weekly × 8 weeks (specialist consultation recommended).',
    citations: [
        'Hill DR, Baird JK, Parise ME, et al. Primaquine: Report from CDC Expert Meeting on Malaria Chemoprophylaxis. Am J Trop Med Hyg. 2006;75(3):402-415.',
        'Primaquine Prescribing Information. Sanofi-Aventis. 2022.',
    ],
    computeResult: (values) => {
        const g6pdStatus = values['g6pd-status'] || 0;
        const weight = values['weight'] || 0;
        const pregnant = values['pregnant'] === 1;
        const breastfeeding = values['breastfeeding'] === 1;
        const infant = values['infant'] === 1;
        // Check contraindications
        if (pregnant) {
            return {
                value: 'CONTRAINDICATED',
                label: 'Defer Until Postpartum',
                description: '**Primaquine is contraindicated in pregnancy** (risk to fetus if fetus is G6PD-deficient).\n\n**Management:** Give chloroquine for blood stage, then provide chloroquine prophylaxis 300 mg base (500 mg salt) PO weekly to suppress relapses until after delivery. Start primaquine postpartum after G6PD testing.',
                colorVar: '--color-danger',
            };
        }
        if (breastfeeding) {
            return {
                value: 'CONTRAINDICATED',
                label: 'Risk to Infant',
                description: '**Primaquine is contraindicated** if breastfeeding infant is <6 months or G6PD-deficient.\n\n**Management:** Test infant for G6PD. If deficient or age <6 months, defer primaquine and use chloroquine prophylaxis 300 mg base weekly in mother to suppress relapses.',
                colorVar: '--color-danger',
            };
        }
        if (infant) {
            return {
                value: 'CONTRAINDICATED',
                label: 'Age <6 Months',
                description: '**Primaquine is contraindicated in infants <6 months.**\n\n**Management:** Defer primaquine. Use chloroquine for blood stage. Reassess at 6 months for G6PD testing and primaquine.',
                colorVar: '--color-danger',
            };
        }
        if (g6pdStatus === 2) {
            return {
                value: 'G6PD TESTING REQUIRED',
                label: 'Cannot Prescribe',
                description: '**G6PD testing is MANDATORY before prescribing primaquine** due to dose-dependent hemolysis risk in deficient patients.\n\n**Management:** Order quantitative G6PD enzyme activity test. If recently transfused, test may be falsely normal — defer primaquine or retest in 3 months. Use chloroquine prophylaxis 300 mg base weekly until primaquine can be given safely.',
                colorVar: '--color-warning',
            };
        }
        if (g6pdStatus === 1) {
            return {
                value: 'WEEKLY REGIMEN',
                label: 'G6PD-Deficient — Specialist Consult',
                description: '**Weekly low-dose primaquine regimen for G6PD-deficient patients:** 45 mg base (79 mg salt) PO once weekly × 8 weeks.\n\n**Monitoring:** CBC weekly to monitor for hemolysis.\n\n**Recommendation:** Infectious disease or hematology consultation recommended. Alternative: defer primaquine and use chloroquine prophylaxis 300 mg base weekly to suppress relapses.',
                colorVar: '--color-warning',
            };
        }
        // G6PD normal
        if (weight <= 0) {
            return {
                value: 'SAFE TO PRESCRIBE',
                label: 'G6PD Normal',
                description: '**Standard regimen:** 30 mg base (52.6 mg salt) PO daily × 14 days. Take with food to reduce nausea.\n\n**High-dose alternative:** 0.5 mg/kg base daily × 14 days (higher cure rates, more GI side effects).\n\n**Monitoring:** CBC at baseline. Repeat blood smear day 7 to confirm clearance.',
                colorVar: '--color-primary',
            };
        }
        const highDose = weight * 0.5; // mg base
        const highDoseRounded = Math.round(highDose * 10) / 10;
        return {
            value: 'SAFE TO PRESCRIBE',
            label: 'G6PD Normal',
            description: `**Standard regimen:** 30 mg base (52.6 mg salt) PO daily × 14 days. Take with food to reduce nausea.\n\n**High-dose alternative (${weight} kg):** ${highDoseRounded} mg base daily × 14 days (0.5 mg/kg) — higher cure rates, more GI side effects.\n\n**Monitoring:** CBC at baseline. Repeat blood smear day 7 to confirm clearance.`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Adult UTI Calculators
// -------------------------------------------------------------------
export const UTI_UA_INTERPRETER_CALCULATOR = {
    id: 'uti-ua-interp',
    title: 'UA Interpreter',
    subtitle: 'Urinalysis for UTI',
    description: 'Interpret urinalysis findings to assess probability of urinary tract infection. Combines leukocyte esterase, nitrites, microscopy findings, and specimen quality.',
    fields: [
        {
            name: 'le',
            label: 'Leukocyte Esterase',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Negative', points: 0 },
                { label: 'Trace', points: 1 },
                { label: '1+', points: 2 },
                { label: '2+', points: 3 },
                { label: '3+', points: 4 },
            ],
        },
        { name: 'nitrites', label: 'Nitrites Positive', type: 'toggle', points: 0, description: 'Most specific finding for UTI' },
        {
            name: 'wbc',
            label: 'WBC Count (per HPF)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '0-5', points: 0 },
                { label: '6-10', points: 1 },
                { label: '11-25', points: 2 },
                { label: '>25', points: 3 },
            ],
        },
        {
            name: 'bacteria',
            label: 'Bacteria',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Few', points: 1 },
                { label: 'Moderate', points: 2 },
                { label: 'Many', points: 3 },
            ],
        },
        {
            name: 'squamous',
            label: 'Squamous Cells (per LPF)',
            type: 'select',
            points: 0,
            description: 'High count suggests contamination',
            selectOptions: [
                { label: '0-5', points: 0 },
                { label: '6-10', points: 1 },
                { label: '>10', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Positive nitrites are highly specific (>90%) but less sensitive (~50%). Leukocyte esterase has higher sensitivity but lower specificity. Pyuria (WBC >10) supports diagnosis in symptomatic patients.',
    citations: [
        'Hooton TM, et al. Diagnosis, Prevention, and Treatment of Catheter-Associated UTI in Adults: 2009 IDSA Guidelines. CID. 2010;50(5):625-663.',
        'Gupta K, et al. International Clinical Practice Guidelines for Uncomplicated Cystitis and Pyelonephritis in Women: 2010 IDSA/ESCMID Guidelines. CID. 2011;52(5):e103-e120.',
    ],
    computeResult: (values) => {
        const le = values['le'] || 0;
        const nitrites = values['nitrites'] || 0;
        const wbc = values['wbc'] || 0;
        const bacteria = values['bacteria'] || 0;
        const squamous = values['squamous'] || 0;
        // Check for contamination first
        if (squamous === 2) {
            return {
                value: 'CONTAMINATED',
                label: 'Specimen Contamination',
                description: '**High squamous cell count (>10/LPF)**\n\nThis specimen is likely contaminated with vaginal or periurethral flora.\n\n**Recommendation:**\n- Consider recollection with clean-catch technique\n- Mid-stream specimen after cleansing\n- Catheterized specimen if clean-catch not feasible\n\n**Interpretation:** Current results are unreliable for UTI diagnosis.',
                colorVar: '--color-warning',
            };
        }
        // High probability: LE + Nitrites + WBC >10
        if ((le >= 2 || nitrites) && wbc >= 2) {
            const findings = [];
            if (le >= 2)
                findings.push(`LE ${le === 2 ? '1+' : le === 3 ? '2+' : '3+'}`);
            if (nitrites)
                findings.push('Nitrites+');
            if (wbc >= 2)
                findings.push(`WBC ${wbc === 2 ? '11-25' : '>25'}/HPF`);
            if (bacteria >= 2)
                findings.push(`${bacteria === 2 ? 'Moderate' : 'Many'} bacteria`);
            return {
                value: 'HIGH',
                label: 'High Probability UTI',
                description: `**Findings:** ${findings.join(', ')}\n\n**Interpretation:** Urinalysis strongly supports UTI diagnosis in symptomatic patient.\n\n**Next steps:**\n- Empiric antibiotics appropriate if symptomatic\n- Consider urine culture if complicated UTI, treatment failure risk, or pyelonephritis\n- Culture recommended before treatment in men, pregnancy, recurrent UTI`,
                colorVar: '--color-danger',
            };
        }
        // Moderate probability: LE only OR Nitrites only with WBC 6-10
        if ((le >= 1 && !nitrites && wbc >= 1) || (nitrites && wbc >= 1) || (le >= 2 && wbc === 0)) {
            const findings = [];
            if (le >= 1)
                findings.push(`LE ${['Negative', 'Trace', '1+', '2+', '3+'][le]}`);
            if (nitrites)
                findings.push('Nitrites+');
            if (wbc >= 1)
                findings.push(`WBC ${wbc === 1 ? '6-10' : wbc === 2 ? '11-25' : '>25'}/HPF`);
            if (bacteria >= 1)
                findings.push(`${['None', 'Few', 'Moderate', 'Many'][bacteria]} bacteria`);
            return {
                value: 'MODERATE',
                label: 'Moderate Probability UTI',
                description: `**Findings:** ${findings.join(', ')}\n\n**Interpretation:** UA findings are suggestive but not definitive.\n\n**Recommendations:**\n- Correlate with clinical symptoms (dysuria, frequency, urgency)\n- If symptomatic: empiric treatment reasonable, send culture\n- If asymptomatic: likely asymptomatic bacteriuria (avoid treatment unless pregnant or pre-urologic procedure)\n- Consider alternative diagnoses (vaginitis, STI, interstitial cystitis)`,
                colorVar: '--color-warning',
            };
        }
        // Low probability: Negative LE/Nitrites
        if (le === 0 && !nitrites && wbc === 0) {
            return {
                value: 'LOW',
                label: 'Low Probability UTI',
                description: '**Findings:** Negative LE, negative nitrites, WBC 0-5/HPF\n\n**Interpretation:** Urinalysis does not support UTI diagnosis.\n\n**Considerations:**\n- Negative predictive value is high (>95%)\n- Consider other causes of symptoms:\n  - Vaginitis/cervicitis\n  - Urethritis (STI testing)\n  - Interstitial cystitis\n  - Atrophic vaginitis\n  - Bladder irritation (caffeine, spicy foods)\n\n**Note:** False negatives possible with dilute urine, recent voiding, or early infection.',
                colorVar: '--color-primary',
            };
        }
        // Default: Equivocal
        const findings = [];
        if (le >= 1)
            findings.push(`LE ${['Negative', 'Trace', '1+', '2+', '3+'][le]}`);
        if (nitrites)
            findings.push('Nitrites+');
        if (wbc >= 1)
            findings.push(`WBC ${['0-5', '6-10', '11-25', '>25'][wbc]}/HPF`);
        if (bacteria >= 1)
            findings.push(`${['None', 'Few', 'Moderate', 'Many'][bacteria]} bacteria`);
        return {
            value: 'EQUIVOCAL',
            label: 'Equivocal Results',
            description: `**Findings:** ${findings.length > 0 ? findings.join(', ') : 'Minimal abnormalities'}\n\n**Interpretation:** Results are indeterminate.\n\n**Recommendations:**\n- Clinical correlation essential\n- Consider urine culture for definitive diagnosis\n- If high clinical suspicion: empiric treatment + culture\n- If low clinical suspicion: await culture results`,
            colorVar: '--color-text-muted',
        };
    },
};
export const UTI_ABX_SELECTOR_CALCULATOR = {
    id: 'uti-abx-select',
    title: 'Antibiotic Selector',
    subtitle: 'UTI Treatment Guide',
    description: 'Select appropriate empiric antibiotics for UTI based on type, patient factors, and allergies. Follows IDSA/AUA guidelines.',
    fields: [
        {
            name: 'uti-type',
            label: 'UTI Type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Uncomplicated cystitis', points: 1 },
                { label: 'Complicated cystitis', points: 2 },
                { label: 'Pyelonephritis', points: 3 },
                { label: 'CAUTI', points: 4 },
            ],
        },
        { name: 'fq-recent', label: 'Recent fluoroquinolone use (<90 days)', type: 'toggle', points: 0, description: 'Increases FQ resistance risk' },
        { name: 'pregnancy', label: 'Pregnancy', type: 'toggle', points: 0, description: 'Limits antibiotic options' },
        { name: 'pcn-allergy', label: 'Penicillin allergy', type: 'toggle', points: 0 },
        { name: 'sulfa-allergy', label: 'Sulfa allergy', type: 'toggle', points: 0, description: 'Avoid TMP-SMX' },
    ],
    results: [],
    thresholdNote: 'First-line for uncomplicated cystitis: nitrofurantoin, TMP-SMX, or fosfomycin. Reserve fluoroquinolones for pyelonephritis or complicated UTI when no alternatives exist.',
    citations: [
        'Gupta K, et al. International Clinical Practice Guidelines for Uncomplicated Cystitis and Pyelonephritis: 2010 IDSA/ESCMID Guidelines. CID. 2011;52(5):e103-e120.',
        'Anger J, et al. Recurrent Uncomplicated UTI in Women: AUA/CUA/SUFU Guideline. J Urol. 2019;202(2):282-289.',
    ],
    computeResult: (values) => {
        const utiType = values['uti-type'] || 1;
        const fqRecent = values['fq-recent'] || 0;
        const pregnancy = values['pregnancy'] || 0;
        const pcnAllergy = values['pcn-allergy'] || 0;
        const sulfaAllergy = values['sulfa-allergy'] || 0;
        let regimen = '';
        let alternatives = '';
        let duration = '';
        let notes = '';
        let colorVar = '--color-primary';
        // Uncomplicated cystitis
        if (utiType === 1) {
            regimen = '**UNCOMPLICATED CYSTITIS**\n\n**First-Line Options:**\n';
            if (pregnancy) {
                regimen += '- **Nitrofurantoin monohydrate** 100mg BID x 5-7 days\n';
                regimen += '- **Cephalexin** 500mg QID x 5-7 days\n';
                regimen += '- **Fosfomycin** 3g PO x 1 dose\n';
                if (!pcnAllergy) {
                    regimen += '- **Amoxicillin-clavulanate** 500/125mg BID x 5-7 days\n';
                }
                notes = '\n\n**Pregnancy Considerations:**\n- Nitrofurantoin: avoid at term (>36 wks) and in G6PD deficiency\n- TMP-SMX: avoid 1st trimester (folate antagonist) and at term\n- FQs: contraindicated throughout pregnancy';
            }
            else if (sulfaAllergy) {
                regimen += '- **Nitrofurantoin monohydrate** 100mg BID x 5 days\n';
                regimen += '- **Fosfomycin** 3g PO x 1 dose\n';
                alternatives = '\n\n**Alternatives if nitrofurantoin CI:**\n- **Cephalexin** 500mg QID x 5-7 days\n- **Ciprofloxacin** 250mg BID x 3 days (reserve for no alternatives)';
                notes = '\n\nTMP-SMX avoided due to sulfa allergy';
            }
            else {
                regimen += '- **Nitrofurantoin monohydrate** 100mg BID x 5 days\n';
                regimen += '- **TMP-SMX DS** 1 tab BID x 3 days (if local resistance <20%)\n';
                regimen += '- **Fosfomycin** 3g PO x 1 dose\n';
                alternatives = '\n\n**Second-Line (avoid if possible):**\n- Fluoroquinolones (reserve for pyelo or complicated UTI)';
            }
            duration = '\n\n**Duration:** 3-5 days (fosfomycin: single dose)';
        }
        // Complicated cystitis
        if (utiType === 2) {
            colorVar = '--color-warning';
            regimen = '**COMPLICATED CYSTITIS**\n\n*Structural/functional abnormality, male, catheter, immunocompromised*\n\n**First-Line:**\n';
            if (pregnancy) {
                regimen += '- **Cephalexin** 500mg QID x 7-14 days\n';
                regimen += '- **Nitrofurantoin** 100mg BID x 7 days (avoid if upper tract involvement suspected)\n';
                if (!pcnAllergy) {
                    regimen += '- **Amoxicillin-clavulanate** 875/125mg BID x 7-14 days\n';
                }
                notes = '\n\nCulture-directed therapy essential in pregnancy';
            }
            else {
                if (!fqRecent) {
                    regimen += '- **Ciprofloxacin** 500mg BID x 7 days\n';
                    regimen += '- **Levofloxacin** 750mg daily x 5 days\n';
                }
                if (!sulfaAllergy) {
                    regimen += '- **TMP-SMX DS** 1 tab BID x 7-14 days (if susceptible)\n';
                }
                regimen += '- **Cephalexin** 500mg QID x 7-14 days (Gram-positive coverage)\n';
                if (fqRecent) {
                    notes = '\n\nRecent FQ use increases resistance risk. Prefer non-FQ agent or await culture.';
                }
            }
            duration = '\n\n**Duration:** 7-14 days\n**Culture:** Obtain before treatment and adjust based on susceptibilities';
        }
        // Pyelonephritis
        if (utiType === 3) {
            colorVar = '--color-danger';
            regimen = '**PYELONEPHRITIS**\n\n**Outpatient (mild, non-pregnant, tolerating PO):**\n';
            if (pregnancy) {
                regimen = '**PYELONEPHRITIS IN PREGNANCY**\n\n**Admit for IV antibiotics**\n\n**IV Options:**\n';
                regimen += '- **Ceftriaxone** 1g IV q24h\n';
                regimen += '- **Cefepime** 1g IV q12h (if Pseudomonas concern)\n';
                if (!pcnAllergy) {
                    regimen += '- **Ampicillin** + **Gentamicin** (if enterococcus suspected)\n';
                }
                notes = '\n\n**Pregnancy notes:**\n- Always admit (higher risk of preterm labor, sepsis)\n- IV-to-PO transition after 24-48h afebrile\n- Complete 10-14 days total therapy\n- Monthly urine cultures for remainder of pregnancy';
            }
            else if (!fqRecent) {
                regimen += '- **Ciprofloxacin** 500mg BID x 7 days\n';
                regimen += '- **Levofloxacin** 750mg daily x 5 days\n';
                if (!sulfaAllergy) {
                    regimen += '- **TMP-SMX DS** 1 tab BID x 14 days (if susceptible)\n';
                }
                alternatives = '\n\n**Inpatient IV options:**\n- **Ceftriaxone** 1g IV q24h\n- **Ciprofloxacin** 400mg IV q12h\n- **Gentamicin** 5mg/kg IV q24h + Ampicillin (if enterococcus)';
            }
            else {
                regimen += '- **Ceftriaxone** 1g IM/IV x 1 as initial dose, then:\n';
                if (!sulfaAllergy) {
                    regimen += '- **TMP-SMX DS** 1 tab BID x 14 days (if susceptible)\n';
                }
                regimen += '- **Oral beta-lactam** (cefpodoxime 200mg BID) less effective, use if no alternatives\n';
                notes = '\n\nRecent FQ use. Avoid fluoroquinolones empirically. Initial ceftriaxone covers while awaiting culture.';
            }
            duration = '\n\n**Duration:** 5-7 days (FQ), 10-14 days (TMP-SMX, beta-lactams)';
        }
        // CAUTI
        if (utiType === 4) {
            colorVar = '--color-warning';
            regimen = '**CATHETER-ASSOCIATED UTI**\n\n**Key principles:**\n- Remove or replace catheter before/during treatment\n- Treat only if symptomatic (fever, rigors, AMS, flank pain)\n- Do NOT treat asymptomatic bacteriuria\n\n**Empiric options:**\n';
            if (!fqRecent) {
                regimen += '- **Ciprofloxacin** 500mg BID x 7 days\n';
                regimen += '- **Levofloxacin** 750mg daily x 5 days\n';
            }
            regimen += '- **Ceftriaxone** 1g IV q24h (if IV needed)\n';
            if (!sulfaAllergy) {
                regimen += '- **TMP-SMX DS** 1 tab BID x 7 days (if susceptible)\n';
            }
            if (fqRecent) {
                regimen += '\n\n**If Pseudomonas concern or recent FQ:**\n';
                regimen += '- **Cefepime** 2g IV q8h\n';
                regimen += '- **Piperacillin-tazobactam** 4.5g IV q6h\n';
            }
            duration = '\n\n**Duration:**\n- 7 days (prompt symptom resolution)\n- 10-14 days (delayed response)\n- 5 days (women with non-severe symptoms after catheter removal)';
            notes = '\n\n**CAUTI Prevention:**\n- Remove catheter ASAP\n- Avoid routine catheter changes\n- Do NOT treat asymptomatic bacteriuria (even with pyuria)';
        }
        // Build final description
        let description = regimen;
        if (alternatives)
            description += alternatives;
        if (duration)
            description += duration;
        if (notes)
            description += notes;
        return {
            value: utiType === 1 ? 'OUTPATIENT' : utiType === 2 ? 'CULTURE + TX' : utiType === 3 ? (pregnancy ? 'ADMIT' : 'ORAL OR IV') : 'REMOVE CATH',
            label: ['', 'Uncomplicated Cystitis', 'Complicated Cystitis', 'Pyelonephritis', 'CAUTI'][utiType],
            description,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Shapiro Decision Rule for Blood Culture Indication
// -------------------------------------------------------------------
export const SHAPIRO_CALCULATOR = {
    id: 'shapiro',
    title: 'Shapiro Decision Rule',
    subtitle: 'Blood culture indication — predicting true bacteremia',
    description: 'A 12-variable clinical decision rule that predicts the probability of true bacteremia in adult ED patients. Score ≥2 = cultures indicated (~19% bacteremia risk); <2 = consider skipping (<1% bacteremia risk). Helps reduce low-yield blood cultures.',
    fields: [
        { name: 'temp-major', label: 'Temperature >39.4°C (>103°F)', type: 'toggle', points: 3, description: 'MAJOR criterion — 3 points' },
        { name: 'catheter', label: 'Indwelling vascular catheter', type: 'toggle', points: 3, description: 'MAJOR criterion — 3 points' },
        { name: 'endocarditis', label: 'Clinical suspicion of endocarditis', type: 'toggle', points: 3, description: 'MAJOR criterion — 3 points' },
        { name: 'temp-minor', label: 'Temperature 38.3-39.3°C (101-103°F)', type: 'toggle', points: 1, description: 'Minor criterion — 1 point' },
        { name: 'age65', label: 'Age >65 years', type: 'toggle', points: 1 },
        { name: 'rigors', label: 'Rigors', type: 'toggle', points: 1 },
        { name: 'vomiting', label: 'Vomiting', type: 'toggle', points: 1 },
        { name: 'hypotension', label: 'Hypotension (SBP <90 mmHg)', type: 'toggle', points: 1 },
        { name: 'wbc-high', label: 'WBC >18,000/μL', type: 'toggle', points: 1 },
        { name: 'bands', label: 'Bands >5%', type: 'toggle', points: 1 },
        { name: 'platelets-low', label: 'Platelets <150,000/μL', type: 'toggle', points: 1 },
        { name: 'creatinine', label: 'Creatinine >2.0 mg/dL', type: 'toggle', points: 1 },
    ],
    results: [
        {
            min: -Infinity, max: 1,
            label: 'Score <2',
            risk: 'Low bacteremia probability (<1%)',
            mortality: '**RECOMMENDATION:**\n• Blood cultures are **low yield**\n• Consider skipping cultures unless other clinical concern\n• Avoid routine 2-bottle culture sets in this group\n\n**EXCEPTIONS — culture anyway if:**\n• Immunocompromise (chemo, transplant, neutropenic)\n• Asplenia\n• Recent invasive procedure or surgery\n• Suspected meningitis (always blood + CSF cultures)\n• Suspected discitis/osteomyelitis/septic joint',
            colorVar: '--color-primary',
        },
        {
            min: 2, max: Infinity,
            label: 'Score ≥2',
            risk: 'Cultures indicated (~19% bacteremia)',
            mortality: '**RECOMMENDATION:**\n• **Two sets of blood cultures** before antibiotics if possible\n• Draw from 2 separate sites (peripheral preferred over line)\n• If line present, add 1 culture from the line + 1 peripheral (helps identify CRBSI)\n• 2nd set from a different site, no more than 30 min apart\n• Volume matters: 8-10 mL per bottle (adults) — under-filled bottles lower yield\n\n**EMPIRIC ABX:**\n• Start within 1 hour for septic shock; within 3 hours for sepsis\n• Source-specific empiric coverage (UTI, pneumonia, skin/soft tissue, etc.)\n• De-escalate at 48-72 hr based on culture data',
            colorVar: '--color-warning',
        },
    ],
    thresholdNote: 'Shapiro derived and validated in 3,730 adult ED patients with sensitivity 97% and NPV 99% at the <2 point cutoff. Caveat: NOT validated in immunocompromise, recent surgery, or known endocarditis — culture this population regardless of score. Fever alone is NOT an indication for blood cultures in immunocompetent adults.',
    citations: [
        'Shapiro NI et al. Who needs a blood culture? A prospectively derived and validated prediction rule. J Emerg Med. 2008;35(3):255-264.',
        'Fabre V et al. Principles of Diagnostic Stewardship: A Practical Guide From the SHEA Diagnostic Stewardship Task Force. Infect Control Hosp Epidemiol. 2023;44(2):178-185.',
    ],
};
// -------------------------------------------------------------------
// 2023 Duke-ISCVID Criteria for Infective Endocarditis
// -------------------------------------------------------------------
export const DUKE_ISCVID_CALCULATOR = {
    id: 'duke-iscvid',
    title: 'Duke-ISCVID IE Criteria',
    subtitle: '2023 diagnostic classification',
    description: 'Classifies suspected infective endocarditis as definite, possible, or insufficient/rejected using 2023 Duke-ISCVID clinical criteria. This supports diagnosis and documentation; it must not delay cultures, antibiotics for unstable patients, echocardiography, or surgical escalation.',
    fields: [
        { name: 'major-micro', label: 'Major microbiology: typical IE organism from qualifying blood cultures or qualifying serology/PCR', type: 'toggle', points: 0 },
        { name: 'major-imaging', label: 'Major imaging/surgical evidence: vegetation, abscess, pseudoaneurysm, fistula, perforation, dehiscence, new regurgitation, PET/CT/CTA evidence, or operative evidence', type: 'toggle', points: 0 },
        { name: 'minor-predisposition', label: 'Predisposition: prior IE, prosthetic/transcatheter valve or repair, CIED/VAD, congenital heart disease, IVDU, or other high-risk substrate', type: 'toggle', points: 0 },
        { name: 'minor-fever', label: 'Fever >=38.0 C', type: 'toggle', points: 0 },
        { name: 'minor-vascular', label: 'Vascular/embolic phenomenon: arterial embolus, septic pulmonary infarct, mycotic aneurysm, ICH, conjunctival hemorrhage, Janeway lesions, cerebral/splenic abscess', type: 'toggle', points: 0 },
        { name: 'minor-immunologic', label: 'Immunologic phenomenon: glomerulonephritis, Osler nodes, Roth spots, rheumatoid factor', type: 'toggle', points: 0 },
        { name: 'minor-micro', label: 'Microbiologic evidence not meeting major criterion', type: 'toggle', points: 0 },
    ],
    results: [],
    computeResult: (values) => {
        const major = [
            values['major-micro'],
            values['major-imaging'],
        ].filter(Boolean).length;
        const minor = [
            values['minor-predisposition'],
            values['minor-fever'],
            values['minor-vascular'],
            values['minor-immunologic'],
            values['minor-micro'],
        ].filter(Boolean).length;
        if (major >= 2 || (major >= 1 && minor >= 3) || minor >= 5) {
            return {
                value: `${major} major / ${minor} minor`,
                label: 'Definite IE by clinical criteria',
                description: '**CLASSIFICATION:** Definite clinical infective endocarditis by 2023 Duke-ISCVID criteria.\n\n**NEXT STEPS:**\n- Admit; involve ID and cardiology\n- Define valve/device involvement with TTE/TEE and advanced imaging as needed\n- Repeat cultures until clearance\n- Narrow antimicrobial therapy to organism/susceptibility\n- Screen for surgical triggers: heart failure, abscess/conduction disease, persistent bacteremia, prosthetic complication, fungal/resistant organism, recurrent emboli, or large mobile vegetation',
                colorVar: '--color-danger',
            };
        }
        if ((major >= 1 && minor >= 1) || minor >= 3) {
            return {
                value: `${major} major / ${minor} minor`,
                label: 'Possible IE',
                description: '**CLASSIFICATION:** Possible infective endocarditis by 2023 Duke-ISCVID criteria.\n\n**NEXT STEPS:**\n- Do not dismiss if clinical suspicion is high\n- Obtain/confirm blood cultures and repeat if bacteremic\n- TTE followed by TEE when risk is high, TTE is negative/limited, or prosthetic/device disease is possible\n- Consult ID/cardiology for antibiotic timing and further microbiology/imaging\n- Reassess for alternate sources and IE mimics',
                colorVar: '--color-warning',
            };
        }
        return {
            value: `${major} major / ${minor} minor`,
            label: 'Insufficient criteria',
            description: '**CLASSIFICATION:** Does not meet possible/definite clinical IE criteria at this moment.\n\n**CAUTION:** Early IE, prior antibiotics, poor imaging windows, prosthetic/device disease, and incomplete cultures can produce false reassurance. If suspicion remains high, pursue TEE/repeat imaging and ID/cardiology input rather than using this as a rule-out tool.',
            colorVar: '--color-text-secondary',
        };
    },
    thresholdNote: '2023 Duke-ISCVID clinical criteria: definite IE = 2 major OR 1 major + 3 minor OR 5 minor. Possible IE = 1 major + 1 minor OR 3 minor. Criteria support classification; they do not replace bedside judgment in unstable, culture-positive, prosthetic/device, or surgically complicated disease.',
    citations: [
        'Fowler VG Jr, Durack DT, Selton-Suty C, et al. The 2023 Duke-International Society for Cardiovascular Infectious Diseases Criteria for Infective Endocarditis. Clin Infect Dis. 2023;77(4):518-526.',
        'Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J. 2023;44(39):3948-4042.',
    ],
};
// -------------------------------------------------------------------
// Typhoid Fever Calculators (Path #2 dead-calc fix)
// -------------------------------------------------------------------
export const TYPHOID_ENDEMIC_REGIONS_CALCULATOR = {
    id: 'typhoid-endemic-regions',
    title: 'Typhoid Endemic Regions',
    subtitle: 'Travel-based resistance pattern + empiric therapy + parallel differential',
    description: 'Select the patient\'s travel region in the prior 30 days. Each region carries a distinct resistance pattern that determines empiric antibiotic choice. The result also surfaces the parallel febrile-traveler differential that must be worked up in parallel.',
    fields: [
        {
            name: 'region',
            label: 'Travel region in prior 30 days',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Pakistan or Iraq (XDR endemic)', points: 1 },
                { label: 'South Asia (India, Bangladesh, Nepal)', points: 2 },
                { label: 'Sub-Saharan Africa', points: 3 },
                { label: 'Latin America / Caribbean', points: 4 },
                { label: 'Southeast Asia (Vietnam, Indonesia, Philippines)', points: 5 },
                { label: 'No endemic travel', points: 6 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Empiric therapy depends on region. Pakistan/Iraq → azithromycin or meropenem. Other endemic regions → ceftriaxone or azithromycin. No travel → broaden differential.',
    citations: [
        'CDC Yellow Book 2024: Typhoid & Paratyphoid Fever.',
        'Crump JA, et al. Clin Microbiol Rev. 2015;28(4):901-937.',
        'Klemm EJ, et al. mBio. 2018;9(1):e00105-18.',
        'Yousafzai MT, et al. Clin Infect Dis. 2019;68(Suppl 1):S16-S21.',
    ],
    computeResult: (values) => {
        const r = values['region'];
        if (r === 1) {
            return {
                value: 'XDR-RISK',
                label: 'Pakistan / Iraq — XDR Typhi endemic',
                description: `Resistance: ampicillin, chloramphenicol, TMP-SMX, fluoroquinolones, AND ceftriaxone (3rd-gen ceph). Klemm 2018 / Yousafzai 2019.

Empiric Rx:
• Uncomplicated → azithromycin 1 g PO ×1, then 500 mg PO daily ×6 d
• Complicated/severe → meropenem 1 g IV q8h (peds 20 mg/kg q8h) + dexamethasone for shock/AMS
• DO NOT default to ceftriaxone — it will fail.

Parallel differential (febrile returned traveler):
• Malaria — thick/thin smear ×3 over 24 h, RDT
• Dengue / chikungunya — IgM, NS1
• Hepatitis A/E — LFTs, serologies
• Leptospirosis — exposure history
• HIV seroconversion — 4th-gen Ag/Ab

Workup: blood cultures ×2-3 BEFORE antibiotics, CBC, CMP, malaria smear, hepatitis panel, HIV, urinalysis.`,
                colorVar: '--color-danger',
            };
        }
        if (r === 2) {
            return {
                value: 'MDR',
                label: 'South Asia — MDR Typhi, ceftriaxone-susceptible',
                description: `Resistance: ampicillin, chloramphenicol, TMP-SMX, fluoroquinolones (>85% gyrA mutations). Ceftriaxone usually still works.

Empiric Rx:
• Uncomplicated → ceftriaxone 2 g IV daily ×10-14 d, OR azithromycin 1 g PO ×1 then 500 mg daily ×6 d
• Complicated → ceftriaxone 2 g IV daily + dexamethasone for severe disease
• Peds: ceftriaxone 75 mg/kg IV daily (max 2 g) or azithromycin 20 mg/kg/d.

Parallel differential: malaria, dengue, hepatitis, leptospirosis, rickettsial (scrub typhus in rural South Asia).

Workup: blood cultures ×2-3, CBC, CMP, malaria smear, hepatitis panel, HIV.`,
                colorVar: '--color-warning',
            };
        }
        if (r === 3) {
            return {
                value: 'SSA',
                label: 'Sub-Saharan Africa — invasive non-typhoidal + Typhi',
                description: `Resistance: variable, generally ceftriaxone-susceptible. Invasive non-typhoidal Salmonella (iNTS) bacteremia is common in HIV+ and malnourished patients in SSA — same empiric Rx.

Empiric Rx:
• Uncomplicated → ceftriaxone 2 g IV daily ×10-14 d
• Complicated → ceftriaxone 2 g IV daily + dexamethasone for severe disease
• Peds: ceftriaxone 75 mg/kg IV daily.

Parallel differential: MALARIA (highest pre-test prob in SSA — never miss), HIV (check viral load + CD4), TB, schistosomiasis, rickettsial (African tick-bite fever), VHF if outbreak region.

Workup: blood cultures ×2-3, CBC, CMP, malaria smear ×3 / RDT, HIV, CXR, hepatitis panel.`,
                colorVar: '--color-warning',
            };
        }
        if (r === 4) {
            return {
                value: 'LATAM',
                label: 'Latin America / Caribbean — ceftriaxone-susceptible Typhi',
                description: `Resistance: lower MDR prevalence; ceftriaxone first-line.

Empiric Rx:
• Uncomplicated → ceftriaxone 2 g IV daily ×10-14 d OR azithromycin 1 g PO ×1 then 500 mg daily ×6 d
• Complicated → ceftriaxone 2 g IV daily + dexamethasone for severe disease.

Parallel differential: dengue, chikungunya, Zika, leptospirosis, malaria (Amazon basin, parts of Central America), hepatitis A.

Workup: blood cultures ×2-3, CBC, CMP, dengue NS1 + IgM, malaria smear if exposure region, hepatitis panel.`,
                colorVar: '--color-info',
            };
        }
        if (r === 5) {
            return {
                value: 'SEA',
                label: 'Southeast Asia — ceftriaxone-susceptible Typhi',
                description: `Resistance: variable; fluoroquinolone resistance high (esp Vietnam). Ceftriaxone or azithromycin first-line.

Empiric Rx:
• Uncomplicated → ceftriaxone 2 g IV daily ×10-14 d OR azithromycin 1 g PO ×1 then 500 mg daily ×6 d
• Complicated → ceftriaxone 2 g IV daily + dexamethasone for severe disease.

Parallel differential: dengue (very high), malaria (rural), leptospirosis, scrub typhus, melioidosis (Thailand, N Australia), hepatitis A/E.

Workup: blood cultures ×2-3, CBC, CMP, dengue NS1 + IgM, malaria smear, hepatitis panel.`,
                colorVar: '--color-info',
            };
        }
        return {
            value: 'NO-TRAVEL',
            label: 'No endemic travel — broaden differential',
            description: `Without endemic exposure, typhoid is unlikely (but not impossible — domestic chronic-carrier transmission, undocumented exposure). Broaden the differential before anchoring.

Consider:
• Other enteric fevers (paratyphoid)
• Rickettsial disease (RMSF, ehrlichiosis, anaplasmosis)
• Leptospirosis (occupational/recreational water exposure)
• Viral hepatitis
• Liver / intra-abdominal abscess
• Endocarditis (fever of unknown origin)
• Lymphoma / hematologic malignancy
• Tuberculosis (immigrant population, immunocompromise)
• HIV seroconversion

Workup: blood cultures ×2-3, CBC, CMP, LFTs, urinalysis, CXR, HIV, hepatitis panel, RUQ ultrasound if hepatomegaly, blood smear for parasites if any exposure history.`,
            colorVar: '--color-muted',
        };
    },
};
export const TYPHOID_XDR_RISK_CALCULATOR = {
    id: 'typhoid-xdr-risk',
    title: 'Typhoid XDR Risk',
    subtitle: 'Stratify probability of extensively drug-resistant Typhi',
    description: 'Tally exposure factors that raise the probability of XDR Salmonella Typhi (resistant to ceftriaxone). Drives empiric antibiotic choice — high risk = skip ceftriaxone, default to azithromycin or meropenem.',
    fields: [
        { name: 'pak-iraq-travel', label: 'Travel to Pakistan or Iraq in prior 30 days', type: 'toggle', points: 5 },
        { name: 'household-contact', label: 'Household contact with confirmed XDR typhoid case', type: 'toggle', points: 5 },
        { name: 'ctx-failure', label: 'Failed empiric ceftriaxone (worsening on day 3-5)', type: 'toggle', points: 3 },
        { name: 'vfr', label: 'Visiting Friends & Relatives (VFR) travel pattern', type: 'toggle', points: 2 },
        { name: 'unvaccinated', label: 'Unvaccinated for typhoid', type: 'toggle', points: 1 },
        { name: 'prolonged-stay', label: 'Prolonged stay in endemic region (>4 weeks)', type: 'toggle', points: 1 },
    ],
    results: [
        { min: 0, max: 2, label: 'Low XDR risk', risk: 'Standard MDR pattern likely', mortality: 'Empiric ceftriaxone reasonable', colorVar: '--color-success' },
        { min: 2, max: 5, label: 'Moderate XDR risk', risk: 'Empiric azithromycin preferred', mortality: 'Consider local epidemiology', colorVar: '--color-warning' },
        { min: 5, max: 999, label: 'High XDR risk', risk: 'Treat as XDR — skip ceftriaxone', mortality: 'Azithromycin (uncomp) / meropenem (severe)', colorVar: '--color-danger' },
    ],
    thresholdNote: '<2 Low, 2-4 Moderate, ≥5 High. Pakistan/Iraq travel alone is sufficient to trigger XDR coverage.',
    citations: [
        'Klemm EJ, et al. mBio. 2018;9(1):e00105-18.',
        'Yousafzai MT, et al. Clin Infect Dis. 2019;68(Suppl 1):S16-S21.',
        'CDC Yellow Book 2024: Typhoid & Paratyphoid Fever.',
    ],
};
export const TYPHOID_ANTIBIOTIC_DOSING_CALCULATOR = {
    id: 'typhoid-antibiotic-dosing',
    title: 'Typhoid Antibiotic Dosing',
    subtitle: 'Severity + resistance pattern → drug, dose, duration',
    description: 'Combine weight, severity, and XDR likelihood to produce the specific empiric regimen with dose, route, and duration. Peds dosing kicks in at weight <40 kg.',
    fields: [
        { name: 'weight', label: 'Patient weight', type: 'number', points: 0, unit: 'kg', description: '<40 kg = pediatric weight-based dosing' },
        {
            name: 'severity',
            label: 'Severity',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Uncomplicated (stable, tolerating PO)', points: 1 },
                { label: 'Complicated / severe (shock, AMS, hemorrhage, perforation)', points: 2 },
            ],
        },
        {
            name: 'xdr',
            label: 'XDR likelihood',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Low / standard MDR (ceftriaxone-susceptible)', points: 1 },
                { label: 'High (Pakistan/Iraq, ceftriaxone failure)', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Always send blood cultures ×2-3 BEFORE antibiotics. Adjust regimen when susceptibilities return.',
    citations: [
        'CDC Yellow Book 2024: Typhoid & Paratyphoid Fever.',
        'Crump JA, et al. Clin Microbiol Rev. 2015;28(4):901-937.',
        'Hoffman SL, et al. NEJM. 1984;310(2):82-88.',
        'WHO Background document on typhoid fever (2018 update).',
    ],
    computeResult: (values) => {
        const wt = values['weight'] || 0;
        const sev = values['severity']; // 1 = uncomplicated, 2 = complicated
        const xdr = values['xdr']; // 1 = low, 2 = high
        const peds = wt > 0 && wt < 40;
        if (!sev || !xdr || !wt) {
            return {
                value: '—',
                label: 'Enter weight, severity, and XDR likelihood',
                description: 'All three inputs required to generate dosing regimen.',
                colorVar: '--color-muted',
            };
        }
        if (xdr === 2 && sev === 1) {
            // XDR + uncomplicated → azithromycin
            const dose = peds ? `${Math.round(20 * wt)} mg PO ×1, then ${Math.round(10 * wt)} mg PO daily ×6 d (20 mg/kg load, 10 mg/kg/d)` : '1 g PO ×1, then 500 mg PO daily ×6 d (adult)';
            return {
                value: 'AZITHROMYCIN',
                label: `XDR + Uncomplicated → Azithromycin${peds ? ' (peds)' : ''}`,
                description: `Azithromycin ${dose}
• Duration: 7 days total
• Defervescence expected by day 3-5 — slow response is normal
• Send blood cultures ×2-3 before first dose
• Reassess at 48-72 h, switch on susceptibilities

DO NOT give ceftriaxone — XDR Typhi resistant.

Adjunctive: PO hydration, antipyretics, NPO if peritonism/ileus, surgical consult if perforation suspected.`,
                colorVar: '--color-danger',
            };
        }
        if (xdr === 2 && sev === 2) {
            // XDR + complicated → meropenem + dexamethasone
            const meroDose = peds ? `${Math.round(20 * wt)} mg IV q8h (20 mg/kg q8h, max 1 g/dose)` : '1 g IV q8h (adult)';
            const dexLoad = peds ? `${(3 * wt).toFixed(1)} mg IV load, then ${wt.toFixed(1)} mg IV q6h ×8 doses (3 mg/kg load, 1 mg/kg q6h)` : `${(3 * wt).toFixed(0)} mg IV load (3 mg/kg), then ${wt.toFixed(0)} mg IV q6h ×8 doses (1 mg/kg q6h)`;
            return {
                value: 'MEROPENEM + DEX',
                label: `XDR + Complicated → Meropenem + Dexamethasone${peds ? ' (peds)' : ''}`,
                description: `Meropenem ${meroDose}
• Duration: 10-14 days (transition to PO azithromycin when stable)
• Send blood cultures ×2-3 before first dose

Dexamethasone (Hoffman 1984 — for severe typhoid with shock/stupor/coma; cut mortality 55.6% → 9.5%):
${dexLoad}

ICU admit. Fluid resuscitation, vasopressors PRN. Surgical consult if perforation suspected. Address coagulopathy. NG decompression if ileus.

DO NOT give ceftriaxone — XDR Typhi resistant.`,
                colorVar: '--color-danger',
            };
        }
        if (xdr === 1 && sev === 1) {
            // MDR + uncomplicated → ceftriaxone OR azithromycin
            const ctxDose = peds ? `${Math.round(75 * wt)} mg IV daily (75 mg/kg, max 2 g)` : '2 g IV daily (adult)';
            const azDose = peds ? `${Math.round(20 * wt)} mg PO ×1, then ${Math.round(10 * wt)} mg PO daily ×6 d` : '1 g PO ×1, then 500 mg PO daily ×6 d (adult)';
            return {
                value: 'CTX or AZITH',
                label: `MDR + Uncomplicated → Ceftriaxone OR Azithromycin${peds ? ' (peds)' : ''}`,
                description: `First-line options:

1️⃣ Ceftriaxone ${ctxDose}
• Duration: 10-14 days
• Preferred for inpatient management or PO intolerance

2️⃣ Azithromycin ${azDose}
• Duration: 7 days total
• Reasonable for outpatient if reliable <48 h follow-up

Send blood cultures ×2-3 before first dose. Adjust on susceptibilities. Defervescence by day 3-5 — slow response is normal.

DO NOT use fluoroquinolones empirically — >85% global Typhi resistance.`,
                colorVar: '--color-warning',
            };
        }
        // MDR + complicated → ceftriaxone IV + dexamethasone
        const ctxDose = peds ? `${Math.round(75 * wt)} mg IV daily (75 mg/kg, max 2 g)` : '2 g IV daily (adult)';
        const dexLoad = peds ? `${(3 * wt).toFixed(1)} mg IV load, then ${wt.toFixed(1)} mg IV q6h ×8 doses` : `${(3 * wt).toFixed(0)} mg IV load, then ${wt.toFixed(0)} mg IV q6h ×8 doses`;
        return {
            value: 'CTX + DEX',
            label: `MDR + Complicated → Ceftriaxone IV + Dexamethasone${peds ? ' (peds)' : ''}`,
            description: `Ceftriaxone ${ctxDose}
• Duration: 10-14 days IV (transition to PO once stable/afebrile 48 h)
• Send blood cultures ×2-3 before first dose

Dexamethasone (Hoffman 1984 — for severe typhoid with shock/stupor/coma):
${dexLoad}

ICU admit. Fluid resuscitation, vasopressors PRN. Surgical consult if perforation suspected. NG decompression if ileus.

If ceftriaxone failure (worsening on day 3-5) → escalate to meropenem and reassess for XDR Typhi.`,
            colorVar: '--color-danger',
        };
    },
};
export const STAPH_TSS_CDC_CALCULATOR = {
    id: 'staph-tss-cdc',
    title: 'Staph TSS: CDC Case Definition',
    subtitle: 'Toxic Shock Syndrome (Other Than Streptococcal), CDC 2011',
    description: 'Checks the CDC 2011 surveillance case definition. This is a counting tool for public health, NOT a treatment gate: desquamation appears 1 to 2 weeks after the rash, so most ED patients cannot be "confirmed." Never withhold treatment because criteria are not met.',
    fields: [
        { name: 'fever', label: 'Fever ≥ 38.9 °C (102.0 °F)', type: 'toggle', points: 1 },
        { name: 'rash', label: 'Diffuse macular erythroderma', type: 'toggle', points: 1 },
        { name: 'hypotension', label: 'Hypotension', description: 'SBP ≤ 90 mmHg (adult) or < 5th percentile for age (under 16)', type: 'toggle', points: 1 },
        { name: 'desquamation', label: 'Desquamation 1 to 2 weeks after rash onset', type: 'toggle', points: 1 },
        { name: 'gi', label: 'Organ: GI', description: 'Vomiting or diarrhea at onset of illness', type: 'toggle', points: 1 },
        { name: 'muscle', label: 'Organ: Muscular', description: 'Severe myalgia, or CK ≥ 2 × upper limit of normal', type: 'toggle', points: 1 },
        { name: 'mucosa', label: 'Organ: Mucous membranes', description: 'Vaginal, oropharyngeal or conjunctival hyperemia', type: 'toggle', points: 1 },
        { name: 'renal', label: 'Organ: Renal', description: 'BUN or creatinine ≥ 2 × ULN, or ≥ 5 WBC/hpf without UTI', type: 'toggle', points: 1 },
        { name: 'hepatic', label: 'Organ: Hepatic', description: 'Total bilirubin, ALT or AST ≥ 2 × ULN', type: 'toggle', points: 1 },
        { name: 'heme', label: 'Organ: Hematologic', description: 'Platelets < 100,000/mm³', type: 'toggle', points: 1 },
        { name: 'cns', label: 'Organ: CNS', description: 'Disorientation or altered consciousness without focal signs, when fever and hypotension are absent', type: 'toggle', points: 1 },
        {
            name: 'labs',
            label: 'Laboratory criteria',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Pending / not yet known', points: 0 },
                { label: 'Met: blood/CSF cultures negative (blood may grow S. aureus); RMSF, leptospirosis, measles serology negative if done', points: 1 },
                { label: 'Not met: another organism grown, or a positive RMSF, leptospirosis or measles serology', points: 2 },
            ],
        },
        { name: 'died', label: 'Patient died before desquamation could occur', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Probable = laboratory criteria + 4 of 5 clinical criteria. Confirmed = laboratory criteria + all 5, including desquamation unless the patient dies first. Multisystem criterion = 3 or more organ systems.',
    citations: [
        'Centers for Disease Control and Prevention. Toxic Shock Syndrome (Other Than Streptococcal) (TSS) 2011 Case Definition. National Notifiable Diseases Surveillance System. https://ndc.services.cdc.gov/case-definitions/toxic-shock-syndrome-2011/',
    ],
    computeResult: (values) => {
        const on = (k) => (values[k] || 0) > 0;
        const organs = ['gi', 'muscle', 'mucosa', 'renal', 'hepatic', 'heme', 'cns'].filter(on).length;
        const multisystem = organs >= 3;
        const desq = on('desquamation');
        const died = on('died');
        const core = [on('fever'), on('rash'), on('hypotension'), multisystem].filter(Boolean).length;
        const clinical = core + (desq ? 1 : 0);
        const labs = values['labs'] || 0;
        const fullClinical = clinical === 5 || (core === 4 && !desq && died);
        const caveat = '\n\n**Not meeting the definition never means withholding treatment.** It is a surveillance tool; treat suspected TSS now (source control, resuscitation, antibiotics plus clindamycin).';
        const counts = `Clinical criteria: ${clinical}/5 (organ systems ${organs}/7, need 3).`;
        const edNote = !desq && core >= 3 ? ' Desquamation is a late sign (1 to 2 weeks), so its absence today is expected.' : '';
        if (labs === 2) {
            return {
                value: 'Not met',
                label: 'Does not meet criteria (lab)',
                description: `${counts} Another organism or a positive RMSF, leptospirosis or measles serology excludes the case definition. Treat the diagnosis you have found, and keep TSS on the list if the picture still fits.${caveat}`,
                colorVar: '--color-text-muted',
            };
        }
        let tier = 'none';
        if (fullClinical)
            tier = 'confirmed';
        else if (clinical === 4)
            tier = 'probable';
        if (labs === 0) {
            if (tier === 'none') {
                return {
                    value: `${clinical}/5`,
                    label: 'Does not meet criteria (labs pending)',
                    description: `${counts}${edNote} Fewer than 4 clinical criteria.${caveat}`,
                    colorVar: '--color-warning',
                };
            }
            return {
                value: tier === 'confirmed' ? 'Confirmed*' : 'Probable*',
                label: `${tier === 'confirmed' ? 'Confirmed' : 'Probable'} if labs come back negative`,
                description: `${counts}${edNote} Clinical criteria fit a ${tier} case; classification depends on negative cultures and serologies.${caveat}`,
                colorVar: '--color-danger',
            };
        }
        if (tier === 'confirmed') {
            return {
                value: 'Confirmed',
                label: 'Confirmed case',
                description: `${counts}${died && !desq ? ' Counted as confirmed because the patient died before desquamation could occur.' : ''} Laboratory criteria met. Report to public health.${caveat}`,
                colorVar: '--color-danger',
            };
        }
        if (tier === 'probable') {
            return {
                value: 'Probable',
                label: 'Probable case',
                description: `${counts}${edNote} Laboratory criteria met. Report to public health.${caveat}`,
                colorVar: '--color-danger',
            };
        }
        return {
            value: `${clinical}/5`,
            label: 'Does not meet criteria',
            description: `${counts}${edNote} Fewer than 4 clinical criteria.${caveat}`,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// CDC PID Diagnostic Criteria — id: 'pid-criteria'
// Tree: pid.ts → pid-start
// CRITERIA CHECKLIST. No points. No total. Never summed.
// -------------------------------------------------------------------
export const PID_CRITERIA_CALCULATOR = {
    id: 'pid-criteria',
    title: 'CDC PID Criteria',
    subtitle: 'Pelvic inflammatory disease \u2014 diagnostic criteria, not a score',
    description: 'CDC 2021 STI Treatment Guidelines diagnostic criteria for pelvic inflammatory disease. There is no total and no cut-point. Additional criteria raise specificity; they are not required for treatment.',
    fields: [
        { name: 'sexually-active', label: 'MINIMUM \u2014 Sexually active young woman or woman at risk for STI', type: 'toggle', points: 1 },
        { name: 'pelvic-pain', label: 'MINIMUM \u2014 Pelvic or lower abdominal pain', type: 'toggle', points: 1 },
        { name: 'no-other-cause', label: 'MINIMUM \u2014 No other cause identified for the illness', type: 'toggle', points: 1 },
        { name: 'cmt', label: 'MINIMUM \u2014 Cervical motion tenderness', type: 'toggle', points: 1, description: 'At least one of the three tenderness findings is required' },
        { name: 'uterine-tender', label: 'MINIMUM \u2014 Uterine tenderness', type: 'toggle', points: 1, description: 'At least one of the three tenderness findings is required' },
        { name: 'adnexal-tender', label: 'MINIMUM \u2014 Adnexal tenderness', type: 'toggle', points: 1, description: 'At least one of the three tenderness findings is required' },
        { name: 'fever', label: 'ADDITIONAL \u2014 Oral temperature >101\u00b0F (>38.3\u00b0C)', type: 'toggle', points: 1 },
        { name: 'cervical-dc', label: 'ADDITIONAL \u2014 Mucopurulent cervical or vaginal discharge, or cervical friability', type: 'toggle', points: 1 },
        { name: 'wbc-microscopy', label: 'ADDITIONAL \u2014 Abundant WBC on saline microscopy of vaginal fluid', type: 'toggle', points: 1 },
        { name: 'esr', label: 'ADDITIONAL \u2014 Elevated ESR', type: 'toggle', points: 1 },
        { name: 'crp', label: 'ADDITIONAL \u2014 Elevated C-reactive protein', type: 'toggle', points: 1 },
        { name: 'gc-ct', label: 'ADDITIONAL \u2014 Lab documentation of cervical N. gonorrhoeae or C. trachomatis', type: 'toggle', points: 1 },
        { name: 'endometrial-bx', label: 'DEFINITIVE \u2014 Endometrial biopsy with histopathologic endometritis', type: 'toggle', points: 1 },
        { name: 'imaging', label: 'DEFINITIVE \u2014 TVUS or MRI showing thickened fluid-filled tubes, or tubo-ovarian complex', type: 'toggle', points: 1, description: 'With or without free pelvic fluid; or Doppler suggesting pelvic infection' },
        { name: 'laparoscopy', label: 'DEFINITIVE \u2014 Laparoscopic findings consistent with PID', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'CDC 2021 STI Treatment Guidelines criteria (Workowski 2021, MMWR Recomm Rep 70(4):1-187) \u2014 still current; no replacement published. THESE ARE DIAGNOSTIC CRITERIA, NOT A VALIDATED POINT SCORE; there is no total and no threshold. CDC deliberately sets a LOW diagnostic threshold because the sequelae of missed PID are severe. Minimum criteria alone have sensitivity of roughly 65% versus laparoscopic diagnosis \u2014 a negative checklist does not exclude PID. Do not apply this checklist to: pregnant patients with abdominal pain (rule out ectopic first \u2014 pregnancy test on every patient), postmenopausal women, or patients with an alternative surgical diagnosis (appendicitis, ovarian torsion, ruptured ovarian cyst). Absence of cervical discharge together with absence of WBC on wet mount makes PID unlikely and should prompt a search for other causes, but does not exclude it.',
    citations: [
        'Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187. PMID 34292926. doi:10.15585/mmwr.rr7004a1 \u2014 current criteria and treatment',
        'Peipert JF, Ness RB, Blume J, et al. Clinical predictors of endometritis in women with symptoms and signs of pelvic inflammatory disease. Am J Obstet Gynecol. 2001;184(5):856-864. PMID 11303192 \u2014 sensitivity and specificity of clinical criteria',
        'Ness RB, Soper DE, Holley RL, et al. Effectiveness of inpatient and outpatient treatment strategies for women with pelvic inflammatory disease: results from the PEACH randomized trial. Am J Obstet Gynecol. 2002;186(5):929-937. PMID 12015517',
    ],
    computeResult: (values) => {
        const gate = !!values['sexually-active'] && !!values['pelvic-pain'] && !!values['no-other-cause'];
        const tenderness = [
            ['cmt', 'Cervical motion tenderness'],
            ['uterine-tender', 'Uterine tenderness'],
            ['adnexal-tender', 'Adnexal tenderness'],
        ];
        const tenderPresent = tenderness.filter((f) => values[f[0]]).map((f) => f[1]);
        const additional = [
            ['fever', 'Oral temperature >101\u00b0F'],
            ['cervical-dc', 'Mucopurulent cervical/vaginal discharge or friability'],
            ['wbc-microscopy', 'Abundant WBC on saline microscopy'],
            ['esr', 'Elevated ESR'],
            ['crp', 'Elevated CRP'],
            ['gc-ct', 'Documented cervical gonorrhea or chlamydia'],
        ];
        const addPresent = additional.filter((f) => values[f[0]]).map((f) => f[1]);
        const definitive = [
            ['endometrial-bx', 'Endometrial biopsy with endometritis'],
            ['imaging', 'TVUS/MRI findings of PID or tubo-ovarian complex'],
            ['laparoscopy', 'Laparoscopic findings consistent with PID'],
        ];
        const defPresent = definitive.filter((f) => values[f[0]]).map((f) => f[1]);
        const minimumMet = gate && tenderPresent.length > 0;
        let status;
        let label;
        let colorVar;
        if (defPresent.length > 0) {
            status = 'DEFINITIVE PID';
            label = 'DEFINITIVE PID \u2014 treat';
            colorVar = '--color-danger';
        }
        else if (minimumMet && addPresent.length > 0) {
            status = 'PID \u2014 MINIMUM CRITERIA MET';
            label = 'Minimum criteria met, specificity enhanced \u2014 treat empirically';
            colorVar = '--color-warning';
        }
        else if (minimumMet) {
            status = 'PID \u2014 MINIMUM CRITERIA MET';
            label = 'Minimum criteria met \u2014 TREAT EMPIRICALLY';
            colorVar = '--color-warning';
        }
        else {
            status = 'MINIMUM CRITERIA NOT MET';
            label = 'Minimum criteria not met \u2014 this does not exclude PID';
            colorVar = '--color-text-muted';
        }
        let minLine;
        if (minimumMet) {
            minLine = '\u2022 **Met** \u2014 tenderness findings present: ' + tenderPresent.join(', ');
        }
        else if (gate && tenderPresent.length === 0) {
            minLine = '\u2022 **Not met** \u2014 the three gate items are present but no pelvic tenderness finding is selected. At least one of cervical motion, uterine, or adnexal tenderness is required.';
        }
        else {
            const missing = [];
            if (!values['sexually-active'])
                missing.push('at risk for STI');
            if (!values['pelvic-pain'])
                missing.push('pelvic/lower abdominal pain');
            if (!values['no-other-cause'])
                missing.push('no other cause identified');
            minLine = '\u2022 **Not met** \u2014 missing: ' + missing.join(', ') + (tenderPresent.length === 0 ? '; and no pelvic tenderness finding' : '');
        }
        let body = '**CDC PID CRITERIA: ' + status + '**\n\n';
        body += '**MINIMUM CRITERIA**\n' + minLine + '\n\n';
        body += '**ADDITIONAL CRITERIA PRESENT: ' + addPresent.length + '/6**\n';
        body += addPresent.length > 0 ? '\u2022 ' + addPresent.join('\n\u2022 ') + '\n\n' : '\u2022 None\n\n';
        body += '**DEFINITIVE CRITERIA PRESENT: ' + defPresent.length + '/3**\n';
        body += defPresent.length > 0 ? '\u2022 ' + defPresent.join('\n\u2022 ') + '\n\n' : '\u2022 None\n\n';
        body += '**ACTION**\n';
        body += '\u2022 **Treat empirically once minimum criteria are met.** CDC explicitly favors a low diagnostic threshold \u2014 the consequences of missed PID (infertility, ectopic pregnancy, chronic pelvic pain) outweigh the cost of empiric treatment.\n';
        body += '\u2022 Test for gonorrhea, chlamydia, HIV, syphilis, and trichomonas.\n';
        body += '\u2022 **Pregnancy test on every patient.**\n';
        body += '\u2022 Consider imaging for tubo-ovarian abscess if there is an adnexal mass, severe illness, or failure to improve at 72 h.\n\n';
        body += '**NOTE**\n';
        body += '\u2022 These are **diagnostic criteria, not a score**. There is no total and no cut-point. Additional criteria raise specificity; they are not required for treatment.\n';
        body += '\u2022 Sensitivity of the minimum criteria alone is approximately **65%** \u2014 **a checklist that does not trigger does not exclude PID.** Do not withhold treatment if clinical suspicion remains high.';
        return {
            value: defPresent.length > 0 ? 'DEFINITIVE' : minimumMet ? 'MET' : 'NOT MET',
            label,
            description: body,
            colorVar,
        };
    },
};
