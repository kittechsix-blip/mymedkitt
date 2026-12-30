export const AUB_TREATMENT_CALCULATOR = {
    id: 'aub-treatment',
    title: 'AUB Treatment Selector',
    subtitle: 'Evidence-Based Medical Management for Acute Uterine Bleeding',
    description: 'For nonpregnant reproductive-age AUB. Exclude pregnancy, recent delivery and unexplained or postmenopausal bleeding before using a drug regimen. Instability requires immediate resuscitation.',
    fields: [
        {
            name: 'hemodynamic',
            label: 'Hemodynamic Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Stable — normal vitals', points: 1 },
                { label: 'Unstable — tachycardia, hypotension, or orthostasis', points: 2 },
            ],
        },
        {
            name: 'bleeding-severity',
            label: 'Bleeding Severity',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Moderate — concerning but not heavy/active', points: 1 },
                { label: 'Heavy/Active — soaking pads rapidly', points: 2 },
            ],
        },
        {
            name: 'age',
            label: 'Age',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'years',
            description: 'For endometrial cancer risk assessment',
        },
        {
            name: 'obesity',
            label: 'Obesity / PCOS',
            type: 'toggle',
            points: 1,
            description: 'Anovulation likely — progesterone-based therapy preferred',
        },
        {
            name: 'vte-history',
            label: 'Thrombosis or thrombophilia',
            type: 'toggle',
            points: 1,
            description: 'Current or prior DVT, PE, arterial thrombosis (stroke or MI), or known thrombophilia',
        },
        {
            name: 'migraine-aura',
            label: 'Migraine with Aura',
            type: 'toggle',
            points: 1,
            description: 'Estrogen contraindicated',
        },
        {
            name: 'smoker',
            label: 'Smoker Age ≥35',
            type: 'toggle',
            points: 1,
            description: 'Age ≥35 and smoking: favor a nonestrogen option. CDC contraceptive categories 3 below 15 cigarettes/day and 4 at 15 or more.',
        },
        {
            name: 'liver-disease',
            label: 'Liver disease or impairment',
            type: 'toggle',
            points: 1,
            description: 'Known hepatic impairment or liver disease',
        },
        {
            name: 'breast-cancer',
            label: 'Suspected, current or prior breast cancer',
            type: 'toggle',
            points: 1,
            description: 'Estrogen contraindicated',
        },
        {
            name: 'coagulopathy',
            label: 'Known Coagulopathy',
            type: 'toggle',
            points: 1,
            description: 'von Willebrand disease or another bleeding disorder. Review treatment with hematology.',
        },
    ],
    results: [],
    thresholdNote: 'No empiric hormones for unexplained or postmenopausal bleeding. Exclude pregnancy first. ACOG Committee Opinion 557.',
    citations: [
        'ACOG Committee Opinion No. 557. Management of Acute Abnormal Uterine Bleeding in Nonpregnant Reproductive-Aged Women. Obstet Gynecol. 2013;121(4):891-896.',
        'Munro MG, Mainor N, Basu R. Oral medroxyprogesterone acetate and combination oral contraceptives for acute uterine bleeding: a randomized controlled trial. Obstet Gynecol. 2006;108:924-929.',
        'DailyMed. PROVERA oral tablets. Contraindications. Pfizer.',
        'CDC. U.S. Medical Eligibility Criteria 2024, Appendix D. Smoking and combined hormonal contraception.',
        'DailyMed. Tranexamic acid tablets, sections 4.1 and 5.1. Combined hormonal contraceptives.',
        'DailyMed. Alyacen 1/35, active tablet formulation.',
        'DeVore GR, Owens O, Kase N. Use of intravenous Premarin in the treatment of dysfunctional uterine bleeding. Obstet Gynecol. 1982;59(3):285-291.',
    ],
    computeResult: (values) => {
        const hemodynamic = values['hemodynamic'] || 0;
        const severity = values['bleeding-severity'] || 0;
        const age = values['age'] || 0;
        const obesity = values['obesity'] || 0;
        const vte = values['vte-history'] || 0;
        const migraine = values['migraine-aura'] || 0;
        const smoker = values['smoker'] || 0;
        const liver = values['liver-disease'] || 0;
        const breastCa = values['breast-cancer'] || 0;
        const coag = values['coagulopathy'] || 0;
        // Shock takes precedence even before the remaining fields are completed.
        if (hemodynamic === 2) {
            const action = 'Resuscitate now and call OB/GYN and anesthesia';
            return {
                value: action, label: action, colorVar: '--color-critical',
                description: 'Activate MTP for hemorrhagic shock. Give emergency blood and mobilize the OR. Do not wait for a drug trial.\n' +
                    'Check pregnancy, recent delivery and bleeding source. No empiric estrogen for unexplained or postmenopausal bleeding. Avoid concurrent estrogen and TXA.\n' +
                    'Check anticoagulants and reverse when indicated. ' +
                    (coag === 1 ? 'Involve hematology immediately. ' : '') +
                    'Admit for definitive care.',
            };
        }
        if (hemodynamic === 0 || severity === 0) {
            return {
                value: '—',
                label: 'Complete Required Fields',
                description: 'Select hemodynamic status and bleeding severity to generate treatment recommendation.',
                colorVar: '--color-text-secondary',
            };
        }
        // Check estrogen contraindications
        const estrogenContraindicated = vte === 1 || migraine === 1 || smoker === 1 || liver === 1 || breastCa === 1;
        let regimen = '';
        let dosing = '';
        let efficacy = '';
        let notes = [];
        let colorVar = '--color-text-secondary';
        if (vte === 1 || liver === 1 || breastCa === 1) {
            const action = 'Gynecology review before treatment';
            return {
                value: action, label: action, colorVar: '--color-urgent',
                description: 'Exclude pregnancy. Withhold automatic hormonal dosing and individualize hemostasis with gynecology.\n' +
                    'Do not use oral medroxyprogesterone with active or prior DVT, PE or arterial thrombosis, suspected or prior/current breast cancer, liver impairment or disease, known or suspected pregnancy, undiagnosed genital bleeding, known or suspected estrogen- or progesterone-dependent neoplasia or prior anaphylaxis or angioedema with PROVERA.\n' +
                    'Isolated thrombophilia requires individual review and is distinct from prior thrombosis. Avoid oral TXA with active, prior or intrinsic thrombotic risk. Oral tranexamic acid (TXA) is contraindicated with combined hormonal contraception (pill, patch or ring) because of thrombotic risk.',
            };
        }
        // Stable with heavy active bleeding
        if (severity === 2) {
            if (estrogenContraindicated) {
                regimen = 'Medroxyprogesterone Acetate (MPA)';
                dosing = '• MPA 20 mg PO TID × 7 days';
                efficacy = '76% stop bleeding within median 3 days';
                colorVar = '--color-urgent';
                notes.push('🚫 Estrogen risk identified. Progestin-only regimen.');
                if (obesity === 1) {
                    notes.push('💡 EXCELLENT choice for obesity/PCOS — anovulation is likely mechanism');
                }
                notes.push('Iron supplementation: Ferrous sulfate 325 mg PO daily');
            }
            else {
                // Heavy bleeding + no estrogen contraindications → OCPs preferred over IV estrogen if stable
                regimen = 'Combined Oral Contraceptive (High-Dose Taper)';
                dosing = '• Alyacen 1/35 example: norethindrone 1 mg + ethinyl estradiol (EE) 35 mcg per active tablet. Monophasic = both doses stay constant.\n• 1 active tablet three times daily for 7 days, then 1 active tablet daily for 21 days in the trial. Skip reminders. Week 1 requires 21 active tablets.';
                efficacy = '88% stop bleeding within median 3 days';
                colorVar = '--color-urgent';
                notes.push('Preferred for ovulatory dysfunction AUB (most common cause)');
                notes.push('Provides both acute control and long-term cycle regulation');
                if (obesity === 1) {
                    notes.push('💡 PCOS/Obesity: OCPs reduce endometrial hyperplasia risk long-term');
                }
                notes.push('Iron supplementation if anemic');
            }
        }
        // STABLE + MODERATE BLEEDING
        else {
            if (estrogenContraindicated) {
                regimen = 'Medroxyprogesterone Acetate (MPA)';
                dosing = '• MPA 20 mg PO TID × 7 days';
                efficacy = '76% stop bleeding within median 3 days';
                colorVar = '--color-warning';
                notes.push('🚫 Estrogen risk identified. Progestin-only regimen.');
                if (obesity === 1) {
                    notes.push('💡 EXCELLENT choice for obesity/PCOS');
                }
            }
            else {
                regimen = 'Combined Oral Contraceptive (Standard Taper)';
                dosing = '• Alyacen 1/35 example: norethindrone 1 mg + ethinyl estradiol (EE) 35 mcg per active tablet. Monophasic = both doses stay constant.\n• 1 active tablet three times daily for 7 days, then 1 active tablet daily for 21 days in the trial. Skip reminders. Week 1 requires 21 active tablets.';
                efficacy = '88% stop bleeding within median 3 days';
                colorVar = '--color-warning';
                notes.push('First-line for moderate AUB with no estrogen contraindications');
                notes.push('Provides cycle regulation as well as acute control');
                if (obesity === 1) {
                    notes.push('💡 PCOS/Obesity: Long-term OCPs reduce endometrial cancer risk');
                }
            }
        }
        notes.unshift('Oral tranexamic acid (TXA) is contraindicated with combined hormonal contraception (pill, patch or ring) because of thrombotic risk.');
        if (estrogenContraindicated)
            notes.push('Avoid oral TXA with active or prior thrombosis or intrinsic thrombotic risk. Check renal dosing.');
        if (coag === 1)
            notes.push('Coordinate bleeding-disorder treatment with hematology and gynecology.');
        if (estrogenContraindicated)
            notes.unshift('Before any oral dose: Do not use oral medroxyprogesterone with active or prior DVT, PE or arterial thrombosis, suspected or prior/current breast cancer, liver impairment or disease, known or suspected pregnancy, undiagnosed genital bleeding, known or suspected estrogen- or progesterone-dependent neoplasia or prior anaphylaxis or angioedema with PROVERA.');
        // Age-based endometrial biopsy guidance
        if (age >= 45) {
            notes.push(`🔬 AGE ≥45: Endometrial biopsy INDICATED per ACOG (rule out hyperplasia/malignancy)`);
            notes.push('Arrange urgent GYN follow-up for biopsy within 1-2 weeks');
        }
        else if (age > 0 && age < 45 && (obesity === 1 || severity === 2)) {
            notes.push('🔬 Consider endometrial biopsy: Age <45 with obesity/PCOS or persistent AUB');
        }
        // Disposition guidance
        const disposition = severity === 2 ? 'Consider admission vs close GYN follow-up' : 'Discharge with GYN follow-up in 1-2 weeks';
        notes.push(`📋 Disposition: ${disposition}`);
        // Return precautions
        notes.push('⚠️ Return if: soaking >1 pad/hour × 2+ hours, lightheadedness, syncope, fever');
        const fullDescription = `**Recommended Regimen:**\n\n${dosing}\n\n**Efficacy:** ${efficacy}\n\n**Clinical Guidance:**\n${notes.map(n => `• ${n}`).join('\n')}`;
        return {
            value: regimen,
            label: regimen,
            description: fullDescription,
            colorVar,
        };
    },
};
export const YEARS_ALGORITHM_CALCULATOR = {
    id: 'years-algorithm',
    title: 'Pregnancy-Adapted YEARS',
    subtitle: 'PE Diagnostic Algorithm in Pregnancy (ARTEMIS)',
    description: 'Three clinical items plus a D-dimer with a criteria-dependent threshold. Prospectively validated in the ARTEMIS study (498 pregnant women, all trimesters): CT pulmonary angiography was avoided in 39% overall (65% in the first trimester, 32% in the third) with a 3-month VTE failure rate of 0.21%. Use ONLY in the hemodynamically stable patient.',
    fields: [
        {
            name: 'dvt-signs',
            label: 'Clinical signs of DVT',
            type: 'toggle',
            points: 0,
            description: 'Unilateral leg pain, swelling, or tenderness over the deep veins',
        },
        {
            name: 'hemoptysis',
            label: 'Hemoptysis',
            type: 'toggle',
            points: 0,
        },
        {
            name: 'pe-most-likely',
            label: 'PE is the most likely diagnosis',
            type: 'toggle',
            points: 0,
            description: 'Clinical gestalt — PE sits at the top of your differential',
        },
        {
            name: 'ddimer',
            label: 'D-dimer',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'ng/mL FEU',
            description: 'Enter in ng/mL FEU. If your lab reports mg/L FEU, multiply by 1000 (0.5 mg/L FEU = 500 ng/mL FEU). Assays reporting D-dimer units (DDU) are NOT interchangeable — confirm your assay units before applying these thresholds.',
        },
    ],
    results: [],
    thresholdNote: 'STABLE PATIENTS ONLY — hemodynamic instability calls for bedside echo and immediate CTPA or empiric therapy, not an algorithm. The thresholds are FIXED at every gestational age (1000 ng/mL FEU with 0 criteria, 500 ng/mL FEU with ≥1 criterion); do NOT substitute trimester-adjusted cutoffs. Validated across all three trimesters. The postpartum period was not studied in ARTEMIS. If DVT signs are present, compression ultrasound of the symptomatic leg comes first — a positive study means treat and skip chest imaging.',
    citations: [
        'van der Pol LM, et al. Pregnancy-Adapted YEARS Algorithm for Diagnosis of Suspected Pulmonary Embolism. N Engl J Med. 2019;380(12):1139-1149. PMID: 30893534.',
        'van der Hulle T, et al. Simplified diagnostic management of suspected pulmonary embolism (the YEARS study): a prospective, multicentre, cohort study. Lancet. 2017;390(10091):289-297. PMID: 28549662.',
        'Konstantinides SV, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism. Eur Heart J. 2020;41(4):543-603. PMID: 31504429.',
    ],
    computeResult: (values) => {
        const dvt = values['dvt-signs'] ? 1 : 0;
        const hemoptysis = values['hemoptysis'] ? 1 : 0;
        const likely = values['pe-most-likely'] ? 1 : 0;
        const criteria = dvt + hemoptysis + likely;
        const dd = values['ddimer'] || 0;
        const cusStep = dvt
            ? '\n\n**FIRST — COMPRESSION ULTRASOUND:**\n• DVT signs are present, so compression ultrasound of the symptomatic leg comes FIRST\n• Positive CUS → treat for VTE and skip chest imaging\n• Negative CUS → continue the algorithm with the D-dimer below'
            : '';
        const criteriaList = criteria === 0
            ? '• None of the three items present'
            : [
                dvt ? '• Clinical signs of DVT' : '',
                hemoptysis ? '• Hemoptysis' : '',
                likely ? '• PE is the most likely diagnosis' : '',
            ].filter(Boolean).join('\n');
        if (dd <= 0) {
            return {
                value: `${criteria}/3`,
                label: 'Enter D-dimer',
                description: `**YEARS CRITERIA MET:** **${criteria} of 3**\n${criteriaList}${cusStep}\n\n**NEXT STEP:**\n• Enter the D-dimer above, in ng/mL FEU\n• Threshold with 0 criteria: <1000 ng/mL FEU\n• Threshold with ≥1 criterion: <500 ng/mL FEU`,
                colorVar: '--color-text-muted',
            };
        }
        const threshold = criteria === 0 ? 1000 : 500;
        const excluded = dd < threshold;
        const ddText = `**D-DIMER:** **${dd} ng/mL FEU** — threshold at ${criteria} criteria is <${threshold} ng/mL FEU`;
        if (excluded) {
            return {
                value: `${criteria}/3`,
                label: 'PE EXCLUDED',
                description: `**YEARS CRITERIA MET:** **${criteria} of 3**\n${criteriaList}${cusStep}\n\n${ddText}\n\n**RESULT — PE IS EXCLUDED:**\n• No CT pulmonary angiography or V/Q scan needed\n• ARTEMIS 3-month VTE failure rate after a negative algorithm: 0.21%\n\n**STILL DO:**\n• Document the criteria met and the D-dimer value that excluded PE\n• Give strict return precautions — new or worsening dyspnea, pleuritic pain, hemoptysis, syncope, or leg swelling\n• Look for the alternative diagnosis that explains the presentation\n\n**DO NOT APPLY IF:**\n• The patient is hemodynamically unstable\n• The D-dimer assay does not report ng/mL FEU`,
                colorVar: '--color-decision-active',
            };
        }
        return {
            value: `${criteria}/3`,
            label: 'IMAGING REQUIRED',
            description: `**YEARS CRITERIA MET:** **${criteria} of 3**\n${criteriaList}${cusStep}\n\n${ddText}\n\n**RESULT — PE IS NOT EXCLUDED:**\n• D-dimer is at or above the threshold for this criteria count\n• Proceed to chest imaging\n\n**IMAGING CHOICE:**\n• CTPA — first line; higher maternal breast dose, lower fetal dose\n• V/Q or perfusion-only scan — reasonable when the chest x-ray is normal; lower maternal breast dose, slightly higher fetal dose\n• Either study is far safer than a missed PE — both sit well below the 50 mGy fetal threshold for deterministic harm\n\n**WHILE AWAITING IMAGING:**\n• If imaging will be delayed and bleeding risk is acceptable, consider empiric [enoxaparin](#/drug/enoxaparin/pregnancy) 1 mg/kg SC\n• Reassess hemodynamics — instability changes the pathway entirely`,
            colorVar: '--color-danger',
        };
    },
};
export const LMWH_PREGNANCY_DOSING_CALCULATOR = {
    id: 'lmwh-dosing',
    title: 'LMWH Dosing in Pregnancy',
    subtitle: 'Weight-based enoxaparin / dalteparin for VTE in pregnancy',
    description: 'Calculates weight-based low-molecular-weight heparin dosing for VTE treatment or prophylaxis in pregnancy, with anti-Xa targets, peripartum hold timing, and neuraxial anesthesia windows. LMWH is the anticoagulant of choice in pregnancy — warfarin is teratogenic and DOACs are not recommended.',
    fields: [
        {
            name: 'weight',
            label: 'Weight',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'kg',
            description: 'Use current (actual) body weight; re-dose as pregnancy weight gain accrues',
        },
        {
            name: 'regimen',
            label: 'Regimen',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            description: 'Twice-daily therapeutic dosing is preferred in pregnancy — clearance is increased and once-daily troughs run low',
            selectOptions: [
                { label: 'Enoxaparin 1 mg/kg SC BID (therapeutic, preferred)', points: 1 },
                { label: 'Enoxaparin 1.5 mg/kg SC daily (therapeutic, less preferred)', points: 2 },
                { label: 'Dalteparin 100 U/kg SC BID (therapeutic)', points: 3 },
                { label: 'Dalteparin 200 U/kg SC daily (therapeutic)', points: 4 },
                { label: 'Enoxaparin 40 mg SC daily (prophylactic, fixed dose)', points: 5 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Therapeutic LMWH runs through the remainder of pregnancy and for at least 6 weeks postpartum, for a minimum of 3 months total. Hold 24 h before planned delivery or induction. Neuraxial anesthesia: 24 h after the last therapeutic dose, 12 h after the last prophylactic dose (ASRA). Reduce the dose and monitor anti-Xa if CrCl < 30 mL/min. Warfarin is teratogenic; DOACs are not recommended in pregnancy or lactation.',
    citations: [
        'ACOG Practice Bulletin No. 196: Thromboembolism in Pregnancy. Obstet Gynecol. 2018;132(1):e1-e17. PMID: 29939938.',
        'Royal College of Obstetricians and Gynaecologists. Thromboembolic Disease in Pregnancy and the Puerperium: Acute Management. Green-top Guideline No. 37b. 2015.',
        'Bates SM, et al. VTE, Thrombophilia, Antithrombotic Therapy, and Pregnancy: ACCP Evidence-Based Clinical Practice Guidelines. Chest. 2012;141(2 Suppl):e691S-e736S. PMID: 22315276.',
        'Horlocker TT, et al. Regional Anesthesia in the Patient Receiving Antithrombotic or Thrombolytic Therapy: ASRA Evidence-Based Guidelines (Fourth Edition). Reg Anesth Pain Med. 2018;43(3):263-309. PMID: 29561531.',
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        const regimen = values['regimen'] || 1;
        const monitoring = '\n\n**MONITORING:**\n• Draw the anti-Xa level at 4 hours post-dose\n• Recheck monthly and after any significant weight change\n• Re-dose as pregnancy weight gain accrues — a first-trimester dose is usually wrong by the third\n• Baseline CBC; recheck platelets if HIT is suspected';
        const peripartum = '\n\n**PERIPARTUM:**\n• Hold LMWH 24 h before planned delivery or induction\n• Convert to UFH near term if delivery timing is unpredictable\n• Restart 4–6 h after vaginal delivery or 6–12 h after cesarean, once hemostasis is secure\n\n**NEURAXIAL ANESTHESIA (ASRA):**\n• After a therapeutic dose, wait 24 hours\n• After a prophylactic dose, wait 12 hours';
        const cautions = '\n\n**CAUTIONS:**\n• Reduce the dose and monitor anti-Xa if CrCl < 30 mL/min\n• Pregnancy usually raises CrCl, so a low value is itself a red flag\n• Do not use warfarin in pregnancy — it is teratogenic\n• DOACs are not recommended in pregnancy or lactation\n• Round to available syringe sizes and confirm the final dose with pharmacy';
        // Fixed-dose prophylaxis needs no weight.
        if (regimen === 5) {
            return {
                value: '40 mg',
                label: 'Prophylactic — Fixed Dose',
                description: `**REGIMEN:** [Enoxaparin](#/drug/enoxaparin/pregnancy) **40 mg SC once daily**\n\n**TOTAL DAILY DOSE:** **40 mg/day**\n\n**INDICATION:**\n• VTE prophylaxis — not treatment\n• Do NOT use this dose for a diagnosed PE or DVT\n\n**ANTI-XA TARGET:** **0.2–0.6 U/mL** at 4 h post-dose\n\n**PROPHYLACTIC MONITORING:**\n• Routine monitoring is not required at prophylactic doses\n• Consider checking at the extremes of body weight${peripartum}${cautions}`,
                colorVar: '--color-primary',
            };
        }
        if (weight <= 0) {
            return {
                value: '--',
                label: 'Enter weight',
                description: '**NEXT STEP:**\n• Enter the patient weight in kg to calculate the dose\n• Use current (actual) body weight, not pre-pregnancy weight',
                colorVar: '--color-text-muted',
            };
        }
        let drug;
        let perDose;
        let unit;
        let freq;
        let dosesPerDay;
        let perKg;
        let antiXa;
        if (regimen === 1) {
            drug = 'Enoxaparin';
            // Enoxaparin: report to 0.1 mg.
            perDose = Math.round(weight * 1.0 * 10) / 10;
            unit = 'mg';
            freq = 'SC q12h';
            dosesPerDay = 2;
            perKg = '1 mg/kg';
            antiXa = '**0.6–1.0 U/mL** at 4 h post-dose (twice-daily target)';
        }
        else if (regimen === 2) {
            drug = 'Enoxaparin';
            perDose = Math.round(weight * 1.5 * 10) / 10;
            unit = 'mg';
            freq = 'SC once daily';
            dosesPerDay = 1;
            perKg = '1.5 mg/kg';
            antiXa = '**1.0–2.0 U/mL** at 4 h post-dose (once-daily target)';
        }
        else if (regimen === 3) {
            drug = 'Dalteparin';
            // Dalteparin: round to the nearest 100 units (syringe granularity).
            perDose = Math.round((weight * 100) / 100) * 100;
            unit = 'units';
            freq = 'SC q12h';
            dosesPerDay = 2;
            perKg = '100 U/kg';
            antiXa = '**0.6–1.0 U/mL** at 4 h post-dose (twice-daily target)';
        }
        else {
            drug = 'Dalteparin';
            // Dalteparin: round to the nearest 100 units (syringe granularity).
            perDose = Math.round((weight * 200) / 100) * 100;
            unit = 'units';
            freq = 'SC once daily';
            dosesPerDay = 1;
            perKg = '200 U/kg';
            antiXa = '**1.0–2.0 U/mL** at 4 h post-dose (once-daily target)';
        }
        const total = Math.round(perDose * dosesPerDay * 10) / 10;
        const drugLink = drug === 'Enoxaparin' ? '[Enoxaparin](#/drug/enoxaparin/pregnancy)' : 'Dalteparin';
        const preferNote = regimen === 2
            ? '\n\n**NOTE:** Once-daily enoxaparin is **less preferred in pregnancy** — increased clearance and increased volume of distribution drive troughs low. Twice-daily dosing is the guideline-preferred regimen.'
            : '';
        return {
            value: `${perDose} ${unit}`,
            label: `${drug} ${perKg} ${dosesPerDay === 2 ? 'BID' : 'daily'}`,
            description: `**REGIMEN:** ${drugLink} **${perDose} ${unit} ${freq}**\n• ${perKg} × ${weight} kg\n\n**TOTAL DAILY DOSE:** **${total} ${unit}/day**\n\n**ANTI-XA TARGET:** ${antiXa}${preferNote}${monitoring}\n\n**DURATION:**\n• Continue through the remainder of pregnancy\n• Continue at least 6 weeks postpartum\n• Minimum total treatment duration 3 months${peripartum}${cautions}`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// RhoGAM Early Pregnancy Calculators
// -------------------------------------------------------------------
export const RHOGAM_DECISION_CALCULATOR = {
    id: 'rhogam-decision',
    title: 'RhoGAM Decision Tool',
    subtitle: '2024 ACOG Guidelines',
    description: 'Determine if RhoGAM is indicated based on gestational age and clinical scenario. Reflects 2024 ACOG Practice Advisory major practice change.',
    fields: [
        { name: 'rh-status', label: 'Patient Rh Status', type: 'select', points: 0, selectOptions: [
                { label: 'Rh Negative', points: 1 },
                { label: 'Rh Positive', points: 0 },
                { label: 'Unknown', points: 2 },
            ] },
        { name: 'ga', label: 'Gestational Age', type: 'select', points: 0, selectOptions: [
                { label: '< 12 weeks', points: 1 },
                { label: '12-20 weeks', points: 2 },
                { label: '> 20 weeks', points: 3 },
            ] },
        { name: 'scenario', label: 'Clinical Scenario', type: 'select', points: 0, selectOptions: [
                { label: 'Threatened miscarriage (bleeding, closed os)', points: 1 },
                { label: 'Completed/incomplete SAB', points: 2 },
                { label: 'Ectopic pregnancy', points: 3 },
                { label: 'Molar pregnancy', points: 10 },
                { label: 'Invasive procedure (CVS, amnio, cordocentesis)', points: 10 },
                { label: 'Abdominal trauma', points: 10 },
                { label: 'Routine 28-week prophylaxis', points: 5 },
                { label: 'Postpartum (Rh+ newborn)', points: 5 },
            ] },
    ],
    results: [],
    thresholdNote: '2024 ACOG: RhoGAM NOT routinely indicated <12 weeks for threatened SAB, completed SAB, or ectopic. Still indicated for molar pregnancy, procedures, and trauma at any GA.',
    citations: ['ACOG Practice Advisory. Prevention of Rh D Alloimmunization. December 2024.'],
    computeResult: (values) => {
        const rhStatus = values['rh-status'] || 0;
        const ga = values['ga'] || 1;
        const scenario = values['scenario'] || 1;
        // Rh positive = no RhoGAM needed
        if (rhStatus === 0) {
            return { value: 'NOT Indicated', label: 'Rh Positive Patient', description: 'RhoGAM is not indicated for Rh-positive patients.', colorVar: '--color-decision-active' };
        }
        // High-risk scenarios always need RhoGAM (molar, procedures, trauma)
        if (scenario >= 10) {
            return { value: 'INDICATED', label: 'RhoGAM Required', description: `**RhoGAM indicated regardless of gestational age.**\n\nScenario: ${scenario === 10 ? 'Molar pregnancy / Invasive procedure / Abdominal trauma' : ''}\n\n**Dose:** 300 mcg IM (or 50 mcg MICRhoGAM if <12 weeks and low-risk for large FMH)\n\n**Timing:** Within 72 hours of event`, colorVar: '--color-danger' };
        }
        // <12 weeks: 2024 ACOG change
        if (ga === 1 && scenario <= 3) {
            return { value: 'NOT Indicated', label: '2024 ACOG Change', description: `**RhoGAM NOT routinely indicated <12 weeks** for:\n• Threatened miscarriage\n• Completed/incomplete SAB\n• Ectopic pregnancy\n\n**Why the change?**\nFetomaternal hemorrhage volume <12 weeks is too small to cause sensitization in most cases. Risk of sensitization is <0.1%.\n\n**Exceptions (still give RhoGAM):**\n• Molar pregnancy (any GA)\n• Invasive procedures\n• Significant abdominal trauma`, colorVar: '--color-decision-active' };
        }
        // ≥12 weeks: standard indications
        if (ga >= 2) {
            return { value: 'INDICATED', label: 'RhoGAM Required', description: `**RhoGAM indicated at ≥12 weeks** for this scenario.\n\n**Dose:** 300 mcg IM\n\n**Timing:** Within 72 hours of sensitizing event\n\n**Also ensure:**\n• 28-week routine prophylaxis\n• Postpartum dose if newborn is Rh-positive`, colorVar: '--color-danger' };
        }
        return { value: 'Check Rh Status', label: 'Unknown Rh', description: 'Determine Rh status before deciding on RhoGAM. If Rh-negative, re-evaluate based on GA and scenario.', colorVar: '--color-warning' };
    },
};
export const KB_DOSING_CALCULATOR = {
    id: 'kb-dosing',
    title: 'Kleihauer-Betke Dosing',
    subtitle: 'RhoGAM for Massive FMH',
    description: 'Total Rh immune globulin vials for the fetomaternal hemorrhage measured by Kleihauer-Betke. This is the whole dose: a 300 mcg dose already given counts as one of these vials.',
    fields: [
        { name: 'kb-percent', label: 'KB Result (%)', type: 'number', points: 0, valueIsPoints: true, unit: '%', description: 'Percentage of fetal cells on KB smear' },
        { name: 'maternal-blood-vol', label: 'Maternal Blood Volume (mL)', type: 'number', points: 0, valueIsPoints: true, unit: 'mL', description: 'Estimate ~5000 mL for average adult' },
    ],
    results: [],
    thresholdNote: 'One 300 mcg RhoGAM vial covers 30 mL fetal whole blood (15 mL fetal RBCs). Divide the fetal blood volume by 30, round to the nearest whole number (0.5 and above rounds up), then add 1 vial.',
    citations: ['AABB Technical Manual, 20th Edition. 2020.', 'ANZSBT. Guidelines for laboratory estimation of fetomaternal haemorrhage. 2nd ed. September 2021, sections 4.2 and 5.2.3.'],
    computeResult: (values) => {
        const kbPercent = values['kb-percent'] || 0;
        const maternalVol = values['maternal-blood-vol'] || 5000;
        if (kbPercent <= 0) {
            return { value: '1 vial', label: 'Standard Dose', description: 'KB negative or not performed. Give standard 300 mcg (1 vial) for routine indications.', colorVar: '--color-primary' };
        }
        // FMH (mL) = KB% × maternal blood volume
        const fmhVolume = (kbPercent * maternalVol) / 100;
        // AABB rule: FMH / 30, round to the nearest whole number (0.5 and above goes up), add 1.
        // The 1e-9 keeps a true 0.5 from being stored as 0.4999999 and rounded down.
        const vialsRaw = fmhVolume / 30;
        const whole = Math.max(0, Math.floor(vialsRaw + 0.5 + 1e-9));
        const vialsNeeded = whole + 1;
        // Two decimals, or more when two would read as x.50 for a value that rounds down
        let places = 2;
        while (places < 6 && Math.floor(Number(vialsRaw.toFixed(places)) + 0.5 + 1e-9) !== whole)
            places++;
        const vialWord = vialsNeeded === 1 ? 'vial' : 'vials';
        const fmhShown = Number(fmhVolume.toFixed(1));
        const administration = vialsNeeded === 1 ? '' : '\n\n**Administration:**\n• IM: split the vials across sites, at once or spaced, all within 72 hours.\n• RhoGAM and HyperRHO are IM only. WinRho SDF or Rhophylac can be given IV or IM; dose by that product\'s label.\n• Repeat KB or flow cytometry 48 hours after an IV dose or 72 hours after an IM dose; give more if fetal cells persist.';
        // Large FMH means more than 30 mL of fetal blood; 2 vials can also come from a smaller bleed
        const large = fmhVolume > 30 + 1e-9;
        return {
            value: `${vialsNeeded} ${vialWord}`,
            label: large ? 'Large FMH: over 30 mL' : vialsNeeded === 1 ? 'Standard dose covers it' : '30 mL or less: standard dose plus the AABB safety vial',
            description: `**Calculation:**\n• FMH Volume = ${kbPercent}% × ${maternalVol} mL = ${fmhShown} mL\n• Vials: ${fmhShown} ÷ 30 = ${vialsRaw.toFixed(places)}, nearest whole ${whole}, plus 1 = ${vialsNeeded} ${vialWord}\n\n**Total RhoGAM:** ${vialsNeeded} × 300 mcg = **${vialsNeeded * 300} mcg**${administration}`,
            colorVar: large ? '--color-danger' : '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// OHSS Calculators
// -------------------------------------------------------------------
export const OHSS_SEVERITY_CALCULATOR = {
    id: 'ohss-severity',
    title: 'OHSS Severity Classification',
    subtitle: 'Golan Classification',
    description: 'Classify ovarian hyperstimulation syndrome severity to guide management and disposition.',
    fields: [
        { name: 'abdominal', label: 'Abdominal distension/discomfort', type: 'select', points: 0, selectOptions: [
                { label: 'None/minimal', points: 0 },
                { label: 'Moderate (bloating, pants tight)', points: 1 },
                { label: 'Severe (tense ascites)', points: 3 },
            ] },
        { name: 'ovary-size', label: 'Ovarian size (if known)', type: 'select', points: 0, selectOptions: [
                { label: '< 8 cm', points: 0 },
                { label: '8-12 cm', points: 1 },
                { label: '> 12 cm', points: 2 },
            ] },
        { name: 'ascites', label: 'Ascites on ultrasound', type: 'select', points: 0, selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Mild (small pockets)', points: 1 },
                { label: 'Moderate-severe (visible on exam)', points: 3 },
            ] },
        { name: 'hematocrit', label: 'Hematocrit', type: 'select', points: 0, selectOptions: [
                { label: '< 41%', points: 0 },
                { label: '41-45%', points: 2 },
                { label: '> 45%', points: 4 },
            ] },
        { name: 'wbc', label: 'WBC', type: 'select', points: 0, selectOptions: [
                { label: '< 15,000', points: 0 },
                { label: '15,000-25,000', points: 1 },
                { label: '> 25,000', points: 2 },
            ] },
        { name: 'creatinine', label: 'Creatinine', type: 'select', points: 0, selectOptions: [
                { label: '< 1.0 mg/dL', points: 0 },
                { label: '1.0-1.5 mg/dL', points: 2 },
                { label: '> 1.5 mg/dL', points: 4 },
            ] },
        { name: 'respiratory', label: 'Respiratory symptoms', type: 'select', points: 0, selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Mild dyspnea', points: 2 },
                { label: 'Pleural effusion / ARDS', points: 5 },
            ] },
        { name: 'vte', label: 'VTE present', type: 'toggle', points: 10, description: 'DVT, PE, arterial thrombosis, or stroke' },
    ],
    results: [
        { min: -Infinity, max: 3, label: 'Mild OHSS', risk: 'Outpatient', mortality: 'Supportive care, close follow-up', colorVar: '--color-decision-active' },
        { min: 3, max: 8, label: 'Moderate OHSS', risk: 'Consider admission', mortality: 'IV fluids, monitoring, VTE prophylaxis', colorVar: '--color-warning' },
        { min: 8, max: 15, label: 'Severe OHSS', risk: 'Admit', mortality: 'Hemoconcentration, renal compromise', colorVar: '--color-danger' },
        { min: 15, max: Infinity, label: 'Critical OHSS', risk: 'ICU', mortality: 'VTE, ARDS, multi-organ failure', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Hct > 45% is a marker of severe disease. VTE can be arterial OR venous. Avoid NSAIDs (renal risk) and diuretics (worsen hemoconcentration).',
    citations: ['Humaidan P, et al. Classification of OHSS. Hum Reprod Update. 2016;22(6):682-698.'],
};
export const OHSS_ADMISSION_CALCULATOR = {
    id: 'ohss-admission',
    title: 'OHSS Admission Criteria',
    subtitle: 'Inpatient vs Outpatient',
    description: 'Checklist to determine if OHSS patient requires inpatient admission.',
    fields: [
        { name: 'hct45', label: 'Hematocrit > 45%', type: 'toggle', points: 3 },
        { name: 'oliguria', label: 'Oliguria (< 30 mL/hr or < 500 mL/day)', type: 'toggle', points: 3 },
        { name: 'cr-elevated', label: 'Creatinine > 1.2 mg/dL', type: 'toggle', points: 3 },
        { name: 'severe-pain', label: 'Severe pain not controlled with PO meds', type: 'toggle', points: 2 },
        { name: 'intractable-nv', label: 'Intractable nausea/vomiting', type: 'toggle', points: 2 },
        { name: 'dyspnea', label: 'Dyspnea or pleural effusion', type: 'toggle', points: 3 },
        { name: 'tense-ascites', label: 'Tense ascites requiring paracentesis', type: 'toggle', points: 2 },
        { name: 'vte-symptoms', label: 'Symptoms concerning for VTE', type: 'toggle', points: 5 },
        { name: 'electrolyte', label: 'Significant electrolyte abnormalities', type: 'toggle', points: 2 },
        { name: 'no-followup', label: 'Unable to ensure close outpatient follow-up', type: 'toggle', points: 2 },
    ],
    results: [
        { min: -Infinity, max: 3, label: 'Outpatient', risk: 'Low risk', mortality: 'Discharge with close REI follow-up in 24-48h', colorVar: '--color-decision-active' },
        { min: 3, max: 6, label: 'Consider Admission', risk: 'Moderate risk', mortality: 'Observation vs 23-hour admit vs floor', colorVar: '--color-warning' },
        { min: 6, max: Infinity, label: 'Admit', risk: 'High risk', mortality: 'Inpatient management required', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Always consult REI. VTE prophylaxis for ALL admitted patients. Avoid diuretics and NSAIDs.',
    citations: ['ASRM Practice Committee. Prevention and treatment of moderate and severe OHSS. Fertil Steril. 2023.'],
};
// =====================================================================
// PERIPARTUM CARDIOMYOPATHY CALCULATORS
// =====================================================================
export const PPCM_SEVERITY_ASSESSMENT_CALCULATOR = {
    id: 'ppcm-severity-assessment',
    title: 'PPCM Severity Assessment',
    subtitle: 'Based on LVEF and hemodynamics',
    description: 'Assess severity based on LVEF, hemodynamics, and clinical features',
    fields: [
        {
            name: 'lvef',
            label: 'Left Ventricular Ejection Fraction',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'LVEF 35-45% (mild-moderate)', points: 0 },
                { label: 'LVEF 25-34% (severe)', points: 1 },
                { label: 'LVEF <25% (critical)', points: 2 },
                { label: 'Unknown/awaiting echo', points: 3 },
            ],
        },
        {
            name: 'hemodynamics',
            label: 'Hemodynamic Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Stable (SBP >100, no vasopressors)', points: 0 },
                { label: 'Borderline (SBP 90-100)', points: 1 },
                { label: 'Shock (SBP <90 or vasopressors)', points: 2 },
            ],
        },
        {
            name: 'respiratory',
            label: 'Respiratory Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Stable on room air or low-flow O2', points: 0 },
                { label: 'High-flow O2 or NIPPV', points: 1 },
                { label: 'Intubated or impending respiratory failure', points: 2 },
            ],
        },
        { name: 'rvdys', label: 'RV Dysfunction on Echo', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: '',
    citations: [],
    computeResult: (values) => {
        const lvef = values['lvef'] || 0;
        const hemodynamics = values['hemodynamics'] || 0;
        const respiratory = values['respiratory'] || 0;
        const rvdys = values['rvdys'] || 0;
        // lvef: 0=mild-moderate, 1=severe, 2=critical, 3=unknown
        // hemodynamics: 0=stable, 1=borderline, 2=shock
        // respiratory: 0=stable, 1=high-flow/NIPPV, 2=intubated
        // rvdys: 0=off, 1=on (toggle gives 1 when on)
        const isCritical = lvef === 2 || hemodynamics === 2 || respiratory === 2;
        const isSevere = lvef === 1 || hemodynamics === 1 || respiratory === 1 || rvdys === 1;
        if (isCritical) {
            return {
                value: 'CRITICAL',
                label: 'Critical PPCM - ICU Required',
                description: `**CRITICAL PERIPARTUM CARDIOMYOPATHY**\n\n**Immediate Actions:**\n- ICU admission\n- Arterial line, central access\n- Cardiology STAT consult\n- OB/MFM STAT if pregnant\n- Consider mechanical circulatory support\n\n**Inotrope/Vasopressor Protocol:**\n- Dobutamine 2.5-20 mcg/kg/min (first-line inotrope)\n- Add norepinephrine if MAP <65 despite dobutamine\n\n**If Pregnant:**\n- Left lateral tilt positioning\n- Consider urgent delivery if inotrope-dependent\n- ECMO standby if available\n\n**PPCM has HIGH recovery potential.** Young patients with potentially reversible pathology. Aggressive support warranted.`,
                colorVar: '--color-critical',
            };
        }
        if (isSevere) {
            return {
                value: 'SEVERE',
                label: 'Severe PPCM - Close Monitoring',
                description: `**SEVERE PERIPARTUM CARDIOMYOPATHY**\n\n**Management:**\n- Admit to telemetry/stepdown minimum\n- Cardiology consult\n- Aggressive diuresis if volume overloaded\n- Start GDMT as tolerated\n\n**High-Risk Features Present:**\n${lvef === 1 ? '- LVEF <35%\n' : ''}${hemodynamics === 1 ? '- Borderline hemodynamics\n' : ''}${respiratory === 1 ? '- Respiratory compromise\n' : ''}${rvdys === 1 ? '- RV dysfunction (poor prognostic marker)\n' : ''}\n**Anticoagulation:**\nStrongly consider prophylactic anticoagulation (enoxaparin 40 mg SQ daily) given EF <35%.\n\n**Escalation Triggers:**\n- SBP <90\n- Requiring >6 L/min O2\n- New arrhythmia\n- Declining mentation`,
                colorVar: '--color-urgent',
            };
        }
        if (lvef === 3) { // unknown
            return {
                value: 'PENDING',
                label: 'Echo Required for Assessment',
                description: `**ECHO NEEDED FOR RISK STRATIFICATION**\n\nCannot fully assess severity without LVEF.\n\n**Order STAT Echo to assess:**\n- LV systolic function (LVEF)\n- LV dilation\n- RV function\n- Presence of LV thrombus\n- Functional MR/TR\n\n**While Awaiting Echo:**\n- Obtain BNP/NT-proBNP\n- ECG for arrhythmia, QRS width\n- CXR for cardiomegaly, pulmonary edema\n- Monitor hemodynamics closely\n\nIf unstable, treat as severe pending echo confirmation.`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'MILD-MODERATE',
            label: 'Mild-Moderate PPCM',
            description: `**MILD-MODERATE PERIPARTUM CARDIOMYOPATHY**\n\n**Management:**\n- Admit for new diagnosis\n- Initiate/optimize GDMT\n- Cardiology consult\n\n**Medication Initiation:**\n- Diuretics (furosemide 20-40 mg IV) for congestion\n- ACEi/ARB if postpartum OR hydralazine/nitrates if pregnant\n- Beta-blocker once euvolemic and stable\n\n**Favorable Prognostic Features:**\n- LVEF 35-45%\n- Hemodynamically stable\n- No RV dysfunction\n\n**Recovery Expectation:**\n50-70% of PPCM patients recover EF to >50% by 6 months. Early treatment improves outcomes.`,
            colorVar: '--color-primary',
        };
    },
};
export const PPCM_MEDICATION_GUIDE_CALCULATOR = {
    id: 'ppcm-medication-guide',
    title: 'PPCM Medication Guide',
    subtitle: 'Pregnancy-safe vs postpartum medication selection',
    description: 'Pregnancy-safe vs postpartum medication selection',
    fields: [
        {
            name: 'status',
            label: 'Pregnancy Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Currently pregnant', points: 0 },
                { label: 'Postpartum - breastfeeding', points: 1 },
                { label: 'Postpartum - not breastfeeding', points: 2 },
            ],
        },
        {
            name: 'severity',
            label: 'HF Severity',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Compensated (stable on oral meds)', points: 0 },
                { label: 'Decompensated (needs IV diuretics)', points: 1 },
                { label: 'Cardiogenic shock', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [],
    computeResult: (values) => {
        const status = values['status'] || 0;
        const severity = values['severity'] || 0;
        if (severity === 2) { // shock
            return {
                value: 'SHOCK',
                label: 'Cardiogenic Shock Protocol',
                description: `**CARDIOGENIC SHOCK - SAME REGARDLESS OF PREGNANCY STATUS**\n\n**Inotropes:**\n- Dobutamine 2.5-20 mcg/kg/min (first-line)\n- Consider milrinone 0.375-0.75 mcg/kg/min if dobutamine inadequate\n\n**Vasopressors:**\n- Norepinephrine 0.1-0.5 mcg/kg/min if MAP <65\n- Add to dobutamine as needed\n\n**Volume:**\n- Judicious - avoid over-resuscitation\n- Goal euvolemia, not hypervolemia\n\n**Mechanical Support:**\n- IABP if available\n- VA-ECMO for refractory shock\n\n**Delivery Considerations:**\nIf pregnant and inotrope-dependent, urgent delivery indicated after maternal stabilization.`,
                colorVar: '--color-critical',
            };
        }
        if (status === 0) { // pregnant
            return {
                value: 'PREGNANT',
                label: 'Pregnancy-Safe Medications',
                description: `**MEDICATIONS SAFE IN PREGNANCY:**\n\n**Diuretics:**\n- Furosemide 20-40 mg IV/PO (safe, use lowest effective dose)\n\n**Afterload Reduction:**\n- Hydralazine 25-50 mg PO TID-QID (or 10-20 mg IV q4-6h)\n- Isosorbide dinitrate 20-40 mg PO TID\n- IV nitroglycerin 10-200 mcg/min if SBP >110\n\n**Beta-Blocker:**\n- Metoprolol tartrate 12.5-25 mg BID (titrate to 100 mg BID)\n- Avoid atenolol (IUGR risk)\n\n**Other:**\n- Digoxin 0.125-0.25 mg daily (safe)\n\n**AVOID IN PREGNANCY:**\n- ACE inhibitors / ARBs (teratogenic)\n- Spironolactone/eplerenone\n- SGLT2 inhibitors\n- Nitroprusside (cyanide toxicity)\n\n**Switch to ACEi/ARB immediately after delivery.**`,
                colorVar: '--color-warning',
            };
        }
        if (status === 1) { // breastfeeding
            return {
                value: 'BREASTFEEDING',
                label: 'Breastfeeding-Safe Medications',
                description: `**MEDICATIONS SAFE WHILE BREASTFEEDING:**\n\n**ACE Inhibitors (First-Line):**\n- Enalapril 2.5 mg BID (titrate to 10-20 mg BID) - preferred\n- Captopril 6.25-50 mg TID\n- Benazepril 5-40 mg daily\n\n**Beta-Blockers:**\n- Metoprolol 12.5-100 mg BID\n- Carvedilol 3.125-25 mg BID (some breast milk transfer)\n\n**Diuretics:**\n- Furosemide - safe\n\n**Other:**\n- Digoxin - safe\n- Warfarin - safe (for anticoagulation)\n\n**AVOID WHILE BREASTFEEDING:**\n- ARBs (limited data)\n- Spironolactone (insufficient data)\n- SGLT2 inhibitors\n- DOACs\n- Bromocriptine (suppresses lactation)\n\nIf bromocriptine indicated, patient cannot breastfeed.`,
                colorVar: '--color-primary',
            };
        }
        // not-breastfeeding
        return {
            value: 'FULL-GDMT',
            label: 'Full GDMT Available',
            description: `**FULL GUIDELINE-DIRECTED MEDICAL THERAPY**\n\n**ACE Inhibitor/ARB:**\n- Lisinopril 2.5-5 mg daily (titrate to 20-40 mg)\n- OR Enalapril 2.5 mg BID (titrate to 10-20 mg BID)\n- ARB if ACE-intolerant\n\n**Beta-Blocker:**\n- Carvedilol 3.125 mg BID (titrate to 25 mg BID) - preferred\n- OR Metoprolol succinate 12.5-25 mg daily (titrate to 200 mg)\n\n**MRA:**\n- Spironolactone 12.5-25 mg daily (if EF <35%)\n\n**SGLT2 Inhibitor:**\n- Empagliflozin 10 mg daily\n- Dapagliflozin 10 mg daily\n\n**Diuretics:**\n- Furosemide PRN for congestion\n\n**Consider ARNI:**\n- If EF remains <35% on max ACE/ARB\n\n**Titration:**\nStart low, go slow. Double doses every 1-2 weeks as tolerated.`,
            colorVar: '--color-primary',
        };
    },
};
export const PPCM_ANTICOAG_GUIDE_CALCULATOR = {
    id: 'ppcm-anticoag-guide',
    title: 'PPCM Anticoagulation Guide',
    subtitle: 'Anticoagulation decision support',
    description: 'Anticoagulation decision support for PPCM',
    fields: [
        {
            name: 'lvef',
            label: 'LVEF Category',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'LVEF >=35%', points: 0 },
                { label: 'LVEF 30-34%', points: 1 },
                { label: 'LVEF <30%', points: 2 },
            ],
        },
        {
            name: 'thrombus',
            label: 'LV Thrombus',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No thrombus on echo', points: 0 },
                { label: 'LV thrombus present', points: 1 },
                { label: 'Echo pending', points: 2 },
            ],
        },
        {
            name: 'afib',
            label: 'Atrial Fibrillation',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No atrial fibrillation', points: 0 },
                { label: 'Atrial fibrillation present', points: 1 },
            ],
        },
        {
            name: 'bromocriptine',
            label: 'On Bromocriptine',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not on bromocriptine', points: 0 },
                { label: 'On bromocriptine', points: 1 },
            ],
        },
        {
            name: 'status',
            label: 'Pregnancy Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Currently pregnant', points: 0 },
                { label: 'Postpartum', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [],
    computeResult: (values) => {
        const lvef = values['lvef'] || 0;
        const thrombus = values['thrombus'] || 0;
        const afib = values['afib'] || 0;
        const bromocriptine = values['bromocriptine'] || 0;
        const status = values['status'] || 0;
        const needsTherapeutic = thrombus === 1 || afib === 1; // thrombus present or afib present
        const needsProphylactic = lvef === 2 || lvef === 1 || bromocriptine === 1; // severely-reduced, reduced, or on bromocriptine
        if (needsTherapeutic) {
            const indication = thrombus === 1 ? 'LV thrombus' : 'Atrial fibrillation';
            if (status === 0) { // pregnant
                return {
                    value: 'THERAPEUTIC-PREGNANCY',
                    label: 'Therapeutic Anticoagulation - Pregnancy',
                    description: `**THERAPEUTIC ANTICOAGULATION REQUIRED**\nIndication: ${indication}\n\n**During Pregnancy:**\n- Enoxaparin 1 mg/kg SQ every 12 hours\n- Monitor anti-Xa levels (target 0.6-1.0 IU/mL, 4h post-dose)\n- Adjust dose as pregnancy progresses\n\n**Near Delivery:**\n- Switch to UFH 24-36 hours before planned delivery\n- Hold LMWH 24 hours before epidural/spinal\n- Protamine available for reversal if needed\n\n**Duration:**\n- Minimum 3 months\n- Continue until thrombus resolved and EF improved\n\n**CONTRAINDICATED in Pregnancy:**\n- Warfarin (teratogenic)\n- DOACs (insufficient safety data)`,
                    colorVar: '--color-urgent',
                };
            }
            return {
                value: 'THERAPEUTIC-POSTPARTUM',
                label: 'Therapeutic Anticoagulation - Postpartum',
                description: `**THERAPEUTIC ANTICOAGULATION REQUIRED**\nIndication: ${indication}\n\n**Postpartum Options:**\n\n**Warfarin (preferred if breastfeeding):**\n- Target INR 2-3\n- Safe during breastfeeding\n- Bridge with enoxaparin until INR therapeutic\n\n**LMWH (alternative):**\n- Enoxaparin 1 mg/kg SQ every 12 hours\n- No INR monitoring required\n\n**DOACs:**\n- Limited data in breastfeeding - avoid if possible\n- If not breastfeeding, apixaban or rivaroxaban acceptable\n\n**Duration:**\n- Minimum 3 months\n- Continue until thrombus resolved and EF >35%\n- May require longer if persistent AF`,
                colorVar: '--color-urgent',
            };
        }
        if (needsProphylactic) {
            const reasons = [];
            if (lvef === 2)
                reasons.push('LVEF <30%');
            if (lvef === 1)
                reasons.push('LVEF 30-34%');
            if (bromocriptine === 1)
                reasons.push('On bromocriptine');
            if (status === 0) { // pregnant
                return {
                    value: 'PROPHYLACTIC-PREGNANCY',
                    label: 'Prophylactic Anticoagulation - Pregnancy',
                    description: `**PROPHYLACTIC ANTICOAGULATION RECOMMENDED**\nIndications: ${reasons.join(', ')}\n\n**During Pregnancy:**\n- Enoxaparin 40 mg SQ daily (prophylactic dose)\n- OR 0.5 mg/kg SQ daily if weight-based preferred\n\n**Near Delivery:**\n- Switch to UFH if delivery imminent\n- Hold LMWH 24 hours before epidural\n\n**Duration:**\n- Continue until EF >=35-40%\n- Minimum 8 weeks postpartum (highest risk period)\n\n**Monitoring:**\n- Anti-Xa levels not routinely needed for prophylactic dosing\n- Monitor for bleeding`,
                    colorVar: '--color-warning',
                };
            }
            return {
                value: 'PROPHYLACTIC-POSTPARTUM',
                label: 'Prophylactic Anticoagulation - Postpartum',
                description: `**PROPHYLACTIC ANTICOAGULATION RECOMMENDED**\nIndications: ${reasons.join(', ')}\n\n**Options:**\n\n**LMWH:**\n- Enoxaparin 40 mg SQ daily\n\n**Warfarin:**\n- INR 2-3 (therapeutic, but for prophylactic indication)\n- Safe for breastfeeding\n\n**Duration:**\n- Continue until EF >=35-40%\n- Minimum 8 weeks postpartum\n- Repeat echo in 4-6 weeks to reassess\n\n**Re-assess if:**\n- New symptoms of embolism\n- EF declines\n- New atrial fibrillation`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'NO-ANTICOAG',
            label: 'Routine Anticoagulation Not Required',
            description: `**ROUTINE ANTICOAGULATION NOT INDICATED**\n\n**Current Status:**\n- LVEF >=35%\n- No LV thrombus\n- No atrial fibrillation\n- Not on bromocriptine\n\n**Standard VTE Prophylaxis:**\n- Per routine obstetric/postpartum guidelines\n\n**Indications to Reassess:**\n- EF declines to <35%\n- New atrial fibrillation detected\n- Starting bromocriptine\n- Symptoms suggesting embolism\n\n**Follow-up:**\n- Repeat echo in 4-6 weeks\n- Reassess anticoagulation needs at each visit`,
            colorVar: '--color-primary',
        };
    },
};
export const PPCM_PROGNOSIS_FACTORS_CALCULATOR = {
    id: 'ppcm-prognosis-factors',
    title: 'PPCM Prognosis Factors',
    subtitle: 'Prognostic indicators',
    description: 'Identify favorable and unfavorable prognostic indicators',
    fields: [
        {
            name: 'lvef',
            label: 'Initial LVEF',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'LVEF 35-45%', points: 0 },
                { label: 'LVEF 25-34%', points: 1 },
                { label: 'LVEF <25%', points: 2 },
            ],
        },
        {
            name: 'lvedd',
            label: 'LV End-Diastolic Dimension',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'LVEDD <55 mm', points: 0 },
                { label: 'LVEDD 55-60 mm', points: 1 },
                { label: 'LVEDD >60 mm', points: 2 },
            ],
        },
        {
            name: 'timing',
            label: 'Timing of Diagnosis',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Postpartum (after delivery)', points: 0 },
                { label: 'Antepartum (before delivery)', points: 1 },
            ],
        },
        {
            name: 'race',
            label: 'Race/Ethnicity',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'African American', points: 1 },
                { label: 'Caucasian/Hispanic/Other', points: 0 },
            ],
        },
        {
            name: 'rvdys',
            label: 'RV Dysfunction',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No RV dysfunction', points: 0 },
                { label: 'RV dysfunction present', points: 1 },
            ],
        },
        {
            name: 'bnp',
            label: 'BNP Level',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'BNP <1000 pg/mL', points: 0 },
                { label: 'BNP 1000-1860 pg/mL', points: 1 },
                { label: 'BNP >1860 pg/mL', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [],
    computeResult: (values) => {
        const lvef = values['lvef'] || 0;
        const lvedd = values['lvedd'] || 0;
        const timing = values['timing'] || 0;
        const race = values['race'] || 0;
        const rvdys = values['rvdys'] || 0;
        const bnp = values['bnp'] || 0;
        const unfavorable = [];
        const favorable = [];
        if (lvef === 2)
            unfavorable.push('LVEF <25%');
        else if (lvef === 0)
            favorable.push('LVEF 35-45%');
        if (lvedd === 2)
            unfavorable.push('Severely dilated LV (>60 mm)');
        else if (lvedd === 0)
            favorable.push('Normal LV size');
        if (timing === 1)
            unfavorable.push('Antepartum diagnosis');
        else
            favorable.push('Postpartum diagnosis');
        if (race === 1)
            unfavorable.push('African American race');
        else
            favorable.push('Non-African American race');
        if (rvdys === 1)
            unfavorable.push('RV dysfunction');
        else
            favorable.push('Preserved RV function');
        if (bnp === 2)
            unfavorable.push('BNP >1860 pg/mL');
        else if (bnp === 0)
            favorable.push('BNP <1000 pg/mL');
        const score = unfavorable.length;
        let prognosis = '';
        let colorVar = '';
        if (score >= 4) {
            prognosis = 'HIGH RISK - Poor Recovery Expected';
            colorVar = '--color-critical';
        }
        else if (score >= 2) {
            prognosis = 'INTERMEDIATE RISK - Variable Recovery';
            colorVar = '--color-warning';
        }
        else {
            prognosis = 'FAVORABLE - Good Recovery Expected';
            colorVar = '--color-primary';
        }
        return {
            value: `${score}/6`,
            label: prognosis,
            description: `**PPCM PROGNOSTIC ASSESSMENT**\n\n**Unfavorable Factors (${unfavorable.length}):**\n${unfavorable.length > 0 ? unfavorable.map(f => `- ${f}`).join('\n') : '- None identified'}\n\n**Favorable Factors (${favorable.length}):**\n${favorable.length > 0 ? favorable.map(f => `- ${f}`).join('\n') : '- None identified'}\n\n---\n\n**IPAC Study Recovery Data:**\n- 71% recovered LVEF >50% at 12 months\n- Most recovery occurs within first 2-3 months\n- Little change after 12 months\n\n**Mortality:**\n- US: 6-10%\n- Developing countries: up to 28%\n- Highest risk in first 30 days\n\n**Future Pregnancy:**\n- If EF recovered (>50%): 30-50% recurrence risk\n- If EF NOT recovered (<50%): HIGH risk - mWHO Class IV\n- Contraception counseling essential`,
            colorVar,
        };
    },
};
export const PPCM_DELIVERY_GUIDE_CALCULATOR = {
    id: 'ppcm-delivery-guide',
    title: 'PPCM Delivery Guide',
    subtitle: 'Delivery timing and mode',
    description: 'Delivery timing and mode recommendations for pregnant PPCM patients',
    fields: [
        {
            name: 'gestational-age',
            label: 'Gestational Age',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<34 weeks', points: 0 },
                { label: '34-36 weeks', points: 1 },
                { label: '>=37 weeks', points: 2 },
            ],
        },
        {
            name: 'hemodynamics',
            label: 'Hemodynamic Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Stable - no inotropes', points: 0 },
                { label: 'Requiring inotropes/vasopressors', points: 1 },
                { label: 'Mechanical circulatory support', points: 2 },
            ],
        },
        {
            name: 'fetal',
            label: 'Fetal Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Fetal status reassuring', points: 0 },
                { label: 'Fetal distress', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [],
    computeResult: (values) => {
        const ga = values['gestational-age'] || 0;
        const hemodynamics = values['hemodynamics'] || 0;
        const fetal = values['fetal'] || 0;
        const needsUrgent = hemodynamics === 1 || hemodynamics === 2 || fetal === 1;
        if (needsUrgent) {
            return {
                value: 'URGENT',
                label: 'Urgent Delivery Indicated',
                description: `**URGENT DELIVERY REQUIRED**\n\n**Indication:**\n${hemodynamics === 1 ? '- Inotrope-dependent\n' : ''}${hemodynamics === 2 ? '- On mechanical circulatory support\n' : ''}${fetal === 1 ? '- Fetal distress\n' : ''}\n**Mode of Delivery:**\n- Cesarean section usually necessary\n- Cannot tolerate labor if hemodynamically unstable\n\n**Anesthesia:**\n- General anesthesia may be required if unstable\n- Neuraxial preferred if hemodynamics permit\n\n**Preparation:**\n- Blood products available\n- ECMO standby if available\n- Neonatology at bedside\n\n**Post-Delivery:**\n- Expect hemodynamic shifts (~500 mL auto-transfusion)\n- May need increased pressors or diuresis\n- Close monitoring x 24-48 hours minimum\n\n**Perimortem C-section:**\nIf cardiac arrest occurs: deliver within 4-5 minutes. May improve both maternal resuscitation and neonatal outcomes.`,
                colorVar: '--color-critical',
            };
        }
        if (ga === 0) { // preterm
            return {
                value: 'OPTIMIZE-WAIT',
                label: 'Optimize Mother, Delay Delivery if Possible',
                description: `**PRETERM (<34 weeks) - OPTIMIZE AND WAIT**\n\n**Goals:**\n- Stabilize maternal hemodynamics\n- Optimize GDMT\n- Advance gestational age if safe\n\n**Maternal Optimization:**\n- IV diuretics for decongestion\n- Hydralazine/nitrates for afterload reduction\n- Beta-blocker when stable\n\n**Fetal Considerations:**\n- Betamethasone for fetal lung maturity if delivery anticipated within 7 days\n- Continuous fetal monitoring\n- MFM involvement\n\n**Triggers for Earlier Delivery:**\n- Maternal decompensation despite therapy\n- Need for inotropes\n- Fetal distress\n\n**Mode if Stable:**\n- Vaginal delivery preferred\n- Early epidural recommended`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'PLAN-DELIVERY',
            label: 'Plan Controlled Delivery',
            description: `**TERM/LATE PRETERM - PLAN CONTROLLED DELIVERY**\n\n**Timing:**\n- Delivery indicated once mother stabilized\n- No benefit to continuing pregnancy at term with PPCM\n\n**Mode - Vaginal Preferred:**\n- Less hemodynamic stress than C-section\n- Lower infection/VTE risk\n- Early epidural strongly recommended\n\n**Labor Management:**\n- Continuous cardiac monitoring\n- Arterial line if LVEF <35%\n- Shorten second stage (vacuum/forceps assist)\n- Avoid prolonged Valsalva\n\n**Multidisciplinary Team:**\n- OB/MFM\n- Cardiology\n- Anesthesia\n- Neonatology\n\n**Anticoagulation:**\n- Hold LMWH 24 hours before epidural\n- Restart 12-24 hours after delivery\n\n**Post-Delivery:**\n- Watch for decompensation (auto-transfusion ~500 mL)\n- May need post-delivery diuresis\n- Transition to ACEi/ARB immediately`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// RESUSCITATIVE HYSTEROTOMY CALCULATORS
// -------------------------------------------------------------------
export const APGAR_CALCULATOR = {
    id: 'apgar',
    title: 'APGAR Score',
    subtitle: 'Newborn Assessment — 1, 5, and 10 minutes',
    description: 'Standardized assessment of newborn condition at 1, 5, and 10 minutes after delivery. Each of 5 components scored 0-2. Total 0-10. A score of 7-10 is reassuring; 4-6 indicates moderate distress; 0-3 indicates severe distress requiring immediate intensive resuscitation. The APGAR is a reassessment tool — it does not replace the NRP algorithm and should not delay resuscitation.',
    fields: [
        {
            name: 'appearance',
            label: 'A — Appearance (skin color)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Blue/pale all over (0)', points: 0 },
                { label: 'Acrocyanosis — body pink, extremities blue (1)', points: 1 },
                { label: 'Completely pink (2)', points: 2 },
            ],
        },
        {
            name: 'pulse',
            label: 'P — Pulse (heart rate)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Absent — no pulse (0)', points: 0 },
                { label: '<100 bpm (1)', points: 1 },
                { label: '≥100 bpm (2)', points: 2 },
            ],
        },
        {
            name: 'grimace',
            label: 'G — Grimace (reflex irritability to stimulation)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No response (0)', points: 0 },
                { label: 'Grimace only (1)', points: 1 },
                { label: 'Cry, cough, sneeze, or active withdrawal (2)', points: 2 },
            ],
        },
        {
            name: 'activity',
            label: 'A — Activity (muscle tone)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Limp / flaccid (0)', points: 0 },
                { label: 'Some flexion of extremities (1)', points: 1 },
                { label: 'Active motion / well-flexed (2)', points: 2 },
            ],
        },
        {
            name: 'respiration',
            label: 'R — Respiration',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Apneic — not breathing (0)', points: 0 },
                { label: 'Slow or irregular, weak cry (1)', points: 1 },
                { label: 'Good, strong cry (2)', points: 2 },
            ],
        },
    ],
    results: [
        {
            min: 0,
            max: 3,
            label: '0-3 — Severe Distress',
            risk: 'Severe cardiorespiratory depression',
            mortality: '**IMMEDIATE RESUSCITATION:**\n• Positive pressure ventilation (PPV)\n• Chest compressions if HR <60 despite PPV (3:1 ratio)\n• Epinephrine 0.01-0.03 mg/kg IV/IO if HR <60 despite PPV + compressions\n• Intubate if prolonged PPV or ineffective\n• Reassess q30-60 sec\n• Continued low APGAR at 5 min → recheck q5 min until ≥7 or age 20 min\n• Admission to NICU mandatory',
            colorVar: '--color-danger',
        },
        {
            min: 4,
            max: 6,
            label: '4-6 — Moderate Distress',
            risk: 'Moderate depression — likely needs support',
            mortality: '**SUPPORT + REASSESS:**\n• Warm, dry, stimulate vigorously\n• Clear airway — suction if obstruction\n• PPV if HR <100 or apneic/gasping\n• Blow-by O2 if labored breathing but HR ≥100\n• Pulse ox on right hand (preductal)\n• Reassess in 30-60 sec\n• APGAR recheck at 5 min\n• If <7 at 5 min → continue q5 min until ≥7 or age 20 min\n• NICU evaluation',
            colorVar: '--color-warning',
        },
        {
            min: 7,
            max: 10,
            label: '7-10 — Reassuring',
            risk: 'Good transitional newborn condition',
            mortality: '**ROUTINE NEWBORN CARE:**\n• Warm, dry, stimulate\n• Pulse ox (preductal)\n• Skin-to-skin with mother if mother stable\n• Delayed cord clamping at least 60 sec if vigorous\n• APGAR at 5 min for documentation\n• Monitor temperature — hypothermia is #1 risk in ED deliveries\n• Routine newborn exam and disposition',
            colorVar: '--color-primary',
        },
    ],
    thresholdNote: 'APGAR is assessed at 1 minute (condition at birth) and 5 minutes (response to resuscitation). Continue scoring every 5 minutes until score ≥7 or infant age reaches 20 minutes. The APGAR does NOT determine the need for resuscitation — that is driven by HR, respirations, and tone per NRP algorithm. A single low APGAR does not predict long-term outcome. Prolonged depression (APGAR ≤3 at 5+ min) correlates with increased risk of neurologic injury.',
    citations: [
        'Apgar V. A proposal for a new method of evaluation of the newborn infant. Curr Res Anesth Analg. 1953;32(4):260-267.',
        'American Academy of Pediatrics Committee on Fetus and Newborn; American College of Obstetricians and Gynecologists Committee on Obstetric Practice. The Apgar Score. Pediatrics. 2015;136(4):819-822.',
        'Weiner GM, ed. Textbook of Neonatal Resuscitation (NRP). 8th ed. American Academy of Pediatrics; 2021.',
    ],
};
// -------------------------------------------------------------------
// Wave C — Tier 1 arithmetic calculators (added 2026-08-23)
// Backfills nine dead calculatorLinks IDs. All Pattern B (formula), results: [].
// Spec + anti-fabrication audit: .research/calc-backfill/tier1-arithmetic.md
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Gestational Age Calculator
// -------------------------------------------------------------------
export const GESTATIONAL_AGE_CALCULATOR = {
    id: 'gestational-age',
    title: 'Pregnancy Week Thresholds',
    subtitle: 'RhoGAM and viability cut-offs from LMP, CRL or EDD',
    related: { calculatorId: 'ob-calculator', label: 'OB Calculator: gravida, para, gestational age and due date' },
    description: 'Estimates gestational age in completed weeks and days, and calls the ED decision thresholds that hang off it — RhoGAM dosing at 12 weeks, fetal viability at 20 and 24 weeks.',
    fields: [
        {
            name: 'method',
            label: 'Which dating input do you have?',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'LMP (last menstrual period)', points: 1 },
                { label: 'First-trimester CRL (ultrasound)', points: 2 },
                { label: 'Known EDD / due date', points: 3 },
            ],
        },
        { name: 'days-since-lmp', label: 'Days since LMP', type: 'number', points: 0, valueIsPoints: true, unit: 'days', description: 'Count from the FIRST day of the last menstrual period. Use only if cycles are regular.' },
        { name: 'crl', label: 'Crown-rump length', type: 'number', points: 0, valueIsPoints: true, unit: 'mm', description: 'MILLIMETRES, 10–84 mm (≈7 0/7 to 13 6/7 wk). A CRL entered in cm is a two-trimester error.' },
        { name: 'days-to-edd', label: 'Days until EDD', type: 'number', points: 0, valueIsPoints: true, unit: 'days', allowNegative: true, description: 'Negative if the patient is past her due date.' },
    ],
    results: [],
    thresholdNote: 'Estimates only. Do not use for delivery planning, steroid timing, or termination limits — those require formal ultrasound dating. The CRL formula is valid only for CRL 10–84 mm (roughly 7 0/7 to 13 6/7 weeks); beyond 84 mm use biparietal diameter, which this tool does not compute. LMP dating is unreliable with irregular cycles, recent hormonal contraception, or lactation. Once an EDD is established by the earliest accurate ultrasound, it is not changed by later scans. In trauma, fundal height and the decision to monitor take priority over precise dating.',
    citations: [
        'Committee on Obstetric Practice, AIUM, SMFM. Committee Opinion No. 700: Methods for Estimating the Due Date. Obstet Gynecol. 2017;129(5):e150-e154. PMID 28426621.',
        'Robinson HP, Fleming JE. A critical evaluation of sonar crown-rump length measurements. Br J Obstet Gynaecol. 1975;82(9):702-710. PMID 1182090.',
        'ACOG. Prevention of Rh D Alloimmunization: Clinical Practice Update. Obstet Gynecol. 2024;144(6):e152-e158. PMID 39255498.',
    ],
    computeResult: (values) => {
        const method = values['method'] || 1;
        const lmpDays = values['days-since-lmp'] || 0;
        const crl = values['crl'] || 0;
        const toEdd = values['days-to-edd'] || 0;
        const muted = (label, description) => ({
            value: '--', label, description, colorVar: '--color-text-muted',
        });
        // Hard reject: CRL out of the formula's validated range. Do not silently compute.
        if (method === 2) {
            if (crl <= 0) {
                return muted('Enter crown-rump length', 'Enter the CRL in **millimetres** (10–84 mm).\n\nFirst-trimester CRL is the most accurate dating method available.');
            }
            if (crl < 10 || crl > 84) {
                return {
                    value: '⚠',
                    label: 'CRL out of range',
                    description: `**${crl} mm is outside the validated range (10–84 mm).**\n\n• If you entered centimetres, re-enter in **millimetres** — 4.5 cm is **45 mm**. This mistake shifts the estimate by two trimesters and changes the RhoGAM dose.\n• If the CRL is genuinely **>84 mm**, the fetus is past ~13 6/7 weeks and CRL is no longer valid — dating requires **biparietal diameter**, which this tool does not compute.\n• If the CRL is genuinely **<10 mm**, dating is unreliable this early; use gestational sac appearance and serial hCG with OB input.`,
                    colorVar: '--color-danger',
                };
            }
        }
        if (method === 1 && lmpDays <= 0) {
            return muted('Enter days since LMP', 'Count from the **first day** of the last menstrual period, not from conception — conception dating runs ~14 days behind menstrual dating.\n\nAssumes regular 28-day cycles.');
        }
        if (method === 3 && toEdd === 0) {
            return muted('Enter days until EDD', 'Enter the number of days until the estimated due date. Use a **negative** number if the patient is post-dates.');
        }
        let gaDays;
        let sourceLine;
        if (method === 2) {
            // Robinson-Fleming
            gaDays = 8.052 * Math.sqrt(crl * 1.037) + 23.73;
            sourceLine = `Robinson-Fleming from CRL **${crl} mm**`;
        }
        else if (method === 3) {
            gaDays = 280 - toEdd;
            sourceLine = `From a known EDD **${toEdd} day${Math.abs(toEdd) === 1 ? '' : 's'} away**`;
        }
        else {
            gaDays = lmpDays;
            sourceLine = `Naegele from LMP **${lmpDays} days ago**`;
        }
        if (gaDays < 0) {
            return muted('Check the inputs', 'That combination produces a negative gestational age. Re-check the units and the sign on "days until EDD".');
        }
        const wk = Math.floor(gaDays / 7);
        const d = Math.floor(gaDays % 7);
        const daysToEdd = Math.round(280 - gaDays);
        // Threshold matching — the whole point of this calculator at 3am.
        let thisPatient;
        let colorVar;
        if (wk >= 24) {
            thisPatient = '**≥24 weeks** — RhoGAM 300 mcg. Potentially viable: continuous fetal monitoring for at least 4 hours after trauma, and resuscitative hysterotomy is on the table in maternal arrest.';
            colorVar = '--color-decision-active';
        }
        else if (wk >= 20) {
            thisPatient = '**20–24 weeks** — RhoGAM 300 mcg. Viability grey zone: OB at the bedside, monitoring decisions are individualized.';
            colorVar = '--color-warning';
        }
        else if (wk >= 12) {
            thisPatient = '**12–20 weeks** — RhoGAM 300 mcg. Fetus is not viable: resuscitate the mother, and the mother only.';
            colorVar = '--color-primary';
        }
        else {
            thisPatient = '**<12 weeks** — RhoGAM 50 mcg is sufficient (300 mcg is also acceptable and is what most EDs stock). Fetus is not viable.';
            colorVar = '--color-primary';
        }
        // ACOG CO 700 Table 1 redating rule — only meaningful when both LMP and CRL are present.
        let redating = '';
        if (method === 1 && crl >= 10 && crl <= 84) {
            const crlDays = 8.052 * Math.sqrt(crl * 1.037) + 23.73;
            const discrepancy = Math.abs(crlDays - lmpDays);
            const lmpWk = lmpDays / 7;
            let allowed;
            if (lmpWk < 9)
                allowed = 5;
            else if (lmpWk < 16)
                allowed = 7;
            else if (lmpWk < 22)
                allowed = 10;
            else if (lmpWk < 28)
                allowed = 14;
            else
                allowed = 21;
            const crlWk = Math.floor(crlDays / 7);
            const crlD = Math.floor(crlDays % 7);
            redating = discrepancy > allowed
                ? `\n\n**REDATE TO THE ULTRASOUND (ACOG CO 700).**\nCRL gives **${crlWk} ${crlD}/7 weeks**; the LMP gives ${wk} ${d}/7. The discrepancy is **${Math.round(discrepancy)} days**, which exceeds the ${allowed}-day limit for this gestational age. **Use the ultrasound date.**`
                : `\n\n**KEEP THE LMP DATE (ACOG CO 700).**\nCRL gives ${crlWk} ${crlD}/7 weeks — a **${Math.round(discrepancy)}-day** discrepancy, within the ${allowed}-day limit for this gestational age. The LMP date stands.`;
        }
        return {
            value: `${wk} ${d}/7 wk`,
            label: wk >= 24 ? 'Potentially viable — monitor' : wk >= 20 ? 'Viability grey zone' : 'Previable',
            description: `${sourceLine}. **EDD in ${daysToEdd} days.**${redating}\n\n**THIS PATIENT:**\n${thisPatient}\n\n**ALL DECISION THRESHOLDS:**\n• **<12 weeks** — RhoGAM 50 mcg (300 mcg also acceptable)\n• **≥12 weeks** — RhoGAM 300 mcg\n• **<20 weeks** — fetus not viable; resuscitate the mother only\n• **20–24 weeks** — viability grey zone; OB at the bedside\n• **≥24 weeks** — continuous fetal monitoring ≥4 h; resuscitative hysterotomy on the table\n\n**DATING QUALITY:**\n• First-trimester CRL is the most accurate method available\n• LMP dating assumes regular 28-day cycles and accurate recall\n• A pregnancy with no ultrasound confirming or revising the EDD before 22 0/7 weeks is **suboptimally dated** (ACOG)\n\n**IN TRAUMA, DO NOT WAIT FOR DATING:**\nFundus at the umbilicus ≈ **20 weeks**. Fundus at the xiphoid ≈ **36 weeks**. If the fundus is at or above the umbilicus, treat as **≥20 weeks** and monitor.`,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// OHSS Thromboprophylaxis Criteria — id: 'ohss-vte'
// Tree: ohss.ts → ohss-start
// NOT A SCORE. No validated VTE risk score exists for OHSS.
// Guideline-derived criteria (RCOG Green-top 5, consensus Grade C).
// -------------------------------------------------------------------
export const OHSS_VTE_CALCULATOR = {
    id: 'ohss-vte',
    title: 'OHSS Thromboprophylaxis Criteria',
    subtitle: 'Guideline-derived criteria \u2014 there is no validated VTE score for OHSS',
    description: 'RCOG Green-top Guideline No. 5 thromboprophylaxis criteria for ovarian hyperstimulation syndrome. RCOG states explicitly that no comparative studies exist and grades the recommendation as consensus (Grade C). This is a criteria checklist, not a score \u2014 there is no total and no cut-point.',
    fields: [
        { name: 'severe-critical-ohss', label: 'PRIMARY \u2014 Severe or critical OHSS', type: 'toggle', points: 1 },
        { name: 'admitted', label: 'PRIMARY \u2014 OHSS requiring hospital admission', type: 'toggle', points: 1 },
        { name: 'outpatient-severe', label: 'PRIMARY \u2014 Outpatient severe OHSS', type: 'toggle', points: 1 },
        { name: 'pregnancy', label: 'MODIFIER \u2014 Conception achieved / pregnancy ongoing', type: 'toggle', points: 1 },
        { name: 'reduced-mobility', label: 'MODIFIER \u2014 Reduced mobility or bed rest', type: 'toggle', points: 1 },
        { name: 'thrombophilia', label: 'MODIFIER \u2014 Known thrombophilia or personal/family history of VTE', type: 'toggle', points: 1 },
        { name: 'hemoconcentration', label: 'MODIFIER \u2014 Hct >45% or WBC >15,000', type: 'toggle', points: 1 },
        { name: 'obesity', label: 'MODIFIER \u2014 BMI >30', type: 'toggle', points: 1 },
        { name: 'age-35', label: 'MODIFIER \u2014 Age >35', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'NOT A VALIDATED SCORE. These are guideline-derived criteria from RCOG Green-top Guideline No. 5 and ASRM; RCOG states explicitly that no comparative studies of thromboprophylaxis strategies in OHSS exist and grades the recommendation as consensus (Grade C). There is no derivation cohort, no AUC, and no validated cut-point. Applies to women with OHSS following controlled ovarian stimulation; not derived or validated in any other population. ASRM\u2019s 2024 document is prevention-only and dropped the treatment component \u2014 treatment-phase anticoagulation guidance traces to ASRM 2016. Thrombosis in OHSS characteristically involves UPPER-BODY veins (internal jugular, subclavian, axillary) and may present days to weeks after the acute phase; a negative lower-extremity study does not exclude it. Diuretics are contraindicated in the hemoconcentrated, volume-depleted patient. Do not use in place of formal obstetric risk assessment once pregnancy is established \u2014 use RCOG GTG 37a.',
    citations: [
        'Royal College of Obstetricians and Gynaecologists. Green-top Guideline No. 5: The Management of Ovarian Hyperstimulation Syndrome. (Current iteration: Hamoda H, et al. BJOG. 2026. doi:10.1111/1471-0528.70195) \u2014 thromboprophylaxis criteria, Grade C consensus',
        'Practice Committee of the American Society for Reproductive Medicine. Prevention of moderate and severe ovarian hyperstimulation syndrome: a guideline. Fertil Steril. 2024;121(2):230-245. PMID 38099867 \u2014 prevention only',
        'Practice Committee of ASRM. Prevention and treatment of moderate and severe ovarian hyperstimulation syndrome: a guideline. Fertil Steril. 2016;106(7):1634-1647. PMID 27678032 \u2014 treatment-phase anticoagulation',
        'Rova K, Passmark H, Lindqvist PG. Venous thromboembolism in relation to in vitro fertilization: an approach to determining the incidence and increase in risk in successful cycles. Fertil Steril. 2012;97(1):95-100. PMID 22118992 \u2014 the 0.2 / 0.8 / 16.8 per 1,000 figures',
        'Royal College of Obstetricians and Gynaecologists. Green-top Guideline No. 37a: Reducing the Risk of Venous Thromboembolism during Pregnancy and the Puerperium \u2014 the only scored tool that assigns OHSS points',
    ],
    computeResult: (values) => {
        const primary = [
            ['severe-critical-ohss', 'Severe or critical OHSS'],
            ['admitted', 'OHSS requiring hospital admission'],
            ['outpatient-severe', 'Outpatient severe OHSS'],
        ];
        const modifiers = [
            ['pregnancy', 'Conception achieved / pregnancy ongoing'],
            ['reduced-mobility', 'Reduced mobility or bed rest'],
            ['thrombophilia', 'Known thrombophilia or personal/family history of VTE'],
            ['hemoconcentration', 'Hct >45% or WBC >15,000'],
            ['obesity', 'BMI >30'],
            ['age-35', 'Age >35'],
        ];
        const primPresent = primary.filter((f) => values[f[0]]).map((f) => f[1]);
        const modPresent = modifiers.filter((f) => values[f[0]]).map((f) => f[1]);
        let status;
        let label;
        let colorVar;
        if (primPresent.length > 0) {
            status = 'INDICATED';
            label = 'THROMBOPROPHYLAXIS INDICATED';
            colorVar = '--color-danger';
        }
        else if (modPresent.length >= 2) {
            status = 'CONSIDER';
            label = 'CONSIDER THROMBOPROPHYLAXIS \u2014 individualize';
            colorVar = '--color-warning';
        }
        else {
            status = 'NOT ROUTINELY INDICATED';
            label = 'Routine prophylaxis not indicated \u2014 reassess if OHSS worsens or pregnancy is confirmed';
            colorVar = '--color-primary';
        }
        let body = '**OHSS THROMBOPROPHYLAXIS: ' + status + '**\n\n';
        body += '**CRITERIA PRESENT**\n';
        body += primPresent.length > 0 ? '\u2022 **Primary trigger:** ' + primPresent.join(', ') + '\n' : '\u2022 No primary trigger\n';
        body += modPresent.length > 0 ? '\u2022 **Modifiers (' + modPresent.length + '):** ' + modPresent.join(', ') + '\n\n' : '\u2022 No additional modifiers\n\n';
        body += '**REGIMEN**\n';
        body += '\u2022 **Enoxaparin 40 mg SC daily** (LMWH), dose-adjusted for weight and renal function\n';
        body += '\u2022 **NO diuretics** in the hemoconcentrated, intravascularly depleted patient \u2014 they worsen depletion and thrombosis risk\n\n';
        body += '**DURATION**\n';
        body += '\u2022 Continue while OHSS features and hemoconcentration persist\n';
        body += '\u2022 **If conception occurs: continue at least through the end of the first trimester** \u2014 the majority of OHSS-associated VTE events occur in that window\n';
        body += '\u2022 Individualize beyond that per RCOG GTG 37a obstetric risk assessment\n\n';
        body += '**MAGNITUDE OF RISK** (Swedish national registry, n=964,532 births including 19,162 IVF)\n';
        body += '\u2022 First-trimester VTE, non-IVF pregnancy: **0.2 per 1,000**\n';
        body += '\u2022 IVF pregnancy without OHSS: **0.8 per 1,000** (OR 4.8, 95% CI 2.7-8.7)\n';
        body += '\u2022 **IVF pregnancy with OHSS: 16.8 per 1,000** (OR 99.7, 95% CI 61.6-161.1)\n\n';
        body += '**IMPORTANT**\n';
        body += '\u2022 **There is no validated VTE risk score for OHSS.** RCOG Green-top Guideline No. 5 states that no comparative studies exist; the recommendation is consensus, Grade C.\n';
        body += '\u2022 Thrombosis in OHSS is characteristically **upper-body** \u2014 internal jugular, subclavian, axillary. **A normal lower-extremity Doppler does not exclude it.**\n';
        body += '\u2022 Arterial events also occur and are not prevented by prophylactic LMWH.';
        return {
            value: status === 'INDICATED' ? 'YES' : status === 'CONSIDER' ? 'CONSIDER' : 'NO',
            label,
            description: body,
            colorVar,
        };
    },
};
export const OHSS_FLUID_CALCULATOR = {
    id: 'ohss-fluid',
    title: 'OHSS Fluid & Electrolyte Guide',
    subtitle: 'Oral first \u00b7 never diuretics \u00b7 no invented volumes',
    description: 'Fluid and electrolyte management in ovarian hyperstimulation syndrome. **She looks wet and is intravascularly dry.** This calculator deliberately prints no IV bolus volume, no albumin trigger, no paracentesis volume and no CVP target, because no guideline source for any of them was located \u2014 see the notes on each block.',
    fields: [
        { name: 'body-weight', label: 'Body weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg' },
        {
            name: 'hematocrit',
            label: 'Haematocrit',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: '%',
            description: 'Enter as a percentage (45), not a fraction (0.45). RCOG Green-top 5 writes it in fraction notation; this field wants percent.',
        },
        { name: 'creatinine', label: 'Creatinine', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL' },
        {
            name: 'severity',
            label: 'OHSS severity',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            description: 'RCOG Green-top 5 Table 3 categories, verbatim.',
            selectOptions: [
                { label: '\u2014 Select severity \u2014', points: 0 },
                { label: 'Mild \u2014 abdominal bloating, mild abdominal pain, ovaries usually <8 cm', points: 1 },
                { label: 'Moderate \u2014 moderate abdominal pain, nausea \u00b1 vomiting, ultrasound evidence of ascites, ovaries usually 8-12 cm', points: 2 },
                { label: 'Severe \u2014 clinical ascites \u00b1 hydrothorax, oliguria, haematocrit >0.45, sodium <135, osmolality <282, potassium >5, albumin <35 g/l, ovaries usually >12 cm', points: 3 },
                { label: 'Critical \u2014 tense ascites or large hydrothorax, haematocrit >0.55, WCC >25,000, oliguria or anuria, thromboembolism, ARDS', points: 4 },
            ],
        },
        {
            name: 'urine-output',
            label: 'Urine output',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '\u2014 Select urine output \u2014', points: 0 },
                { label: '\u2265 0.5 mL/kg/hr \u2014 adequate', points: 1 },
                { label: '< 0.5 mL/kg/hr but \u2265 30 mL/hr', points: 2 },
                { label: 'Oliguria \u2014 < 30 mL/hr or < 300 mL/24 h (RCOG severe-OHSS threshold)', points: 3 },
                { label: 'Anuria (RCOG critical-OHSS criterion)', points: 4 },
                { label: 'Not yet measured', points: 9 },
            ],
        },
        {
            name: 'oral-intake-tolerated',
            label: 'Tolerating oral intake',
            type: 'toggle',
            points: 1,
            description: 'Able to drink to thirst and keep it down. RCOG: oral replacement guided by thirst is the most physiological approach; IV crystalloid is for women who cannot maintain adequate oral intake.',
        },
    ],
    results: [],
    thresholdNote: '**OHSS ascites is not volume overload \u2014 she looks wet and is intravascularly dry.** VEGF-mediated capillary leak means total body water is high while circulating volume is low. **Never give diuretics for OHSS ascites**: they deplete intravascular volume further, drive the haematocrit up, worsen hemoconcentration, convert prerenal azotaemia into AKI, and increase an already high arterial and venous thrombotic risk. RCOG allows one narrow exception \u2014 persistent oliguria despite adequate fluid replacement **and** drainage of ascites, **in a multidisciplinary setting only.** **Oral fluid guided by thirst is first-line**, at least ~1 litre/day; IV crystalloid is for women who cannot maintain oral intake, and vigorous crystalloid can worsen the ascites. **No guideline specifies an IV bolus volume in OHSS.** Albumin 25% 50-100 g over 4 hours, repeatable 4- to 12-hourly, is **RCOG evidence level 4 and ASRM Grade C** \u2014 an option rather than a mandate, and **no published threshold triggers it.** Haematocrit >45% is severe and >55% is critical (RCOG Table 3); **the creatinine bands come from Navot 1992, not from RCOG \u2014 RCOG Table 3 has no creatinine criterion.** Paracentesis is indicated for tense painful ascites, respiratory compromise, or oliguria despite adequate volume replacement \u2014 ultrasound-guided, with **no guideline-specified volume or rate.** No NSAIDs. VTE prophylaxis for all moderate-severe OHSS.',
    citations: [
        'Royal College of Obstetricians and Gynaecologists. The Management of Ovarian Hyperstimulation Syndrome. Green-top Guideline No. 5. February 2016. \u2014 the edition this calculator is anchored to. Source of Table 3, the oral-first fluid recommendation (level 3), the diuretic prohibition and its exception (level 3), albumin 50-100 g over 4 h repeated 4-12 hourly (level 4), the paracentesis indications (level 3), the HES withdrawal, the NSAID prohibition, and the monitoring and admission criteria. All verbatim quotations here are from this document.',
        'Hamoda H, et al. The Management of Ovarian Hyperstimulation Syndrome (Green-top Guideline No. 5, updated edition). BJOG. 2026. doi:10.1111/1471-0528.70195. \u2014 supersedes the February 2016 edition. This calculator still quotes the 2016 text; re-anchoring to the updated edition is an open decision.',
        'Practice Committee of the ASRM. Prevention and treatment of moderate and severe ovarian hyperstimulation syndrome: a guideline. Fertil Steril. 2016;106(7):1634-1647. PMID 27678032. \u2014 Grade B: fluid resuscitation and prophylactic anticoagulation are the mainstay. Grade C: insufficient evidence for volume expanders alone.',
        'Practice Committee of the ASRM. Prevention of moderate and severe ovarian hyperstimulation syndrome: a guideline. Fertil Steril. 2024;121(2):230-245. PMID 38099867. \u2014 the 2024 revision dropped treatment from its scope and cannot be cited for any treatment recommendation.',
        'Navot D, Bergh PA, Laufer N. Ovarian hyperstimulation syndrome in novel reproductive technologies: prevention and treatment. Fertil Steril. 1992;58(2):249-261. PMID 1633889. \u2014 sole source of every creatinine band in this app (severe 1.0-1.5 mg/dL, critical >1.6 mg/dL) and of the WBC >15,000 severe threshold.',
        'Youssef MA, Mourad S. Volume expanders for the prevention of ovarian hyperstimulation syndrome. Cochrane Database Syst Rev. 2016;2016(8):CD001302. PMID 27577848. \u2014 9 RCTs, 1867 women. Albumin Peto OR 0.67 (0.47-0.95), I\u00b2=69%, very low quality; possible detrimental effect on pregnancy Peto OR 0.72 (0.55-0.94). Prevention only, no live-birth data. There is no systematic review of albumin as treatment for established OHSS.',
        'Humaidan P, Nelson SM, Devroey P, et al. Ovarian hyperstimulation syndrome: review and new classification criteria for reporting in clinical trials. Hum Reprod. 2016;31(9):1997-2004. PMID 27343272.',
        'Abramov Y, Fatum M, Abrahamov D, Schenker JG. Hydroxyethylstarch versus human albumin for the treatment of severe ovarian hyperstimulation syndrome: a preliminary report. Fertil Steril. 2001;75(6):1228-30. PMID 11384657. \u2014 predates the HES withdrawal; must not be used to justify HES.',
        'Renal blood flow alteration after paracentesis in women with ovarian hyperstimulation. Obstet Gynecol. 2004;104(2):321-6. PMID 15292006.',
        'White DA, et al. STOP-OHSS trial protocol. BMJ Open. 2024;14(1):e076434. PMID 38262643. \u2014 protocol states colloid should be considered after large-volume drainage and deliberately sets no volume threshold and no mandatory albumin replacement.',
    ],
    computeResult: (values) => {
        const wt = Number(values['body-weight']) || 0;
        const hct = Number(values['hematocrit']) || 0;
        const cr = Number(values['creatinine']) || 0;
        const severity = Number(values['severity']) || 0;
        const uop = Number(values['urine-output']) || 0;
        const oral = !!values['oral-intake-tolerated'];
        const reject = (label, description) => ({
            value: 'CHECK UNITS',
            label,
            description,
            colorVar: '--color-danger',
        });
        // ---- HARD REJECTS -------------------------------------------------------
        // ENGINEERING GUARDS, NOT CLINICAL THRESHOLDS. None of the cutoffs below
        // carry a citation and none should ever be read as evidence-derived. They
        // exist only to catch unit-entry errors.
        if (hct > 0 && hct < 1) {
            return reject('Check the haematocrit units', '**CHECK THE HAEMATOCRIT UNITS**\n\nYou entered **' + hct + '**. Enter haematocrit as a percentage: **' + Math.round(hct * 100) + '**.\n\nRCOG Green-top 5 writes haematocrit in fraction notation (>0.45 severe, >0.55 critical). This field expects percent.');
        }
        if (hct > 0 && (hct < 15 || hct > 70)) {
            return reject('Haematocrit outside a plausible range', '**CHECK THE HAEMATOCRIT**\n\nYou entered **' + hct + '%**, which is outside the range this calculator will act on (15-70%). Re-check the value and the units before proceeding.');
        }
        if (wt > 200) {
            return reject('Check the weight units', '**CHECK THE WEIGHT UNITS**\n\nYou entered **' + wt + '**. That looks like pounds. Enter kilograms (lb \u00f7 2.205 \u2248 **' + Math.round(wt / 2.205) + ' kg**).');
        }
        if (wt > 0 && wt < 35) {
            return reject('Weight outside this population', '**CHECK THE WEIGHT**\n\nYou entered **' + wt + ' kg**, which is outside the post-ART adult population this consult describes. Re-check the value.');
        }
        if (cr > 20) {
            return reject('Check the creatinine units', '**CHECK THE CREATININE UNITS**\n\nYou entered **' + cr + '**. That looks like \u00b5mol/L. Enter mg/dL (\u00b5mol/L \u00f7 88.4 \u2248 **' + (cr / 88.4).toFixed(2) + ' mg/dL**).');
        }
        // ---- GUARD --------------------------------------------------------------
        if (severity === 0 || hct <= 0 || wt <= 0) {
            const missing = [];
            if (severity === 0)
                missing.push('severity');
            if (hct <= 0)
                missing.push('haematocrit');
            if (wt <= 0)
                missing.push('weight');
            return {
                value: '\u2014',
                label: 'Enter severity, haematocrit and weight',
                description: '**ENTER SEVERITY, HAEMATOCRIT AND WEIGHT**\n\nMissing: **' + missing.join('**, **') + '**.\n\n' +
                    'This calculator will not produce a partial fluid plan. OHSS fluid decisions turn on the haematocrit and the urine output together; either one alone is misleading.\n\n' +
                    '**REGARDLESS OF THE NUMBERS \u2014 NO DIURETICS.** OHSS ascites is not volume overload. That decision does not wait for labs.',
                colorVar: '--color-text-muted',
            };
        }
        const sevName = severity === 4 ? 'CRITICAL' : severity === 3 ? 'SEVERE' : severity === 2 ? 'MODERATE' : 'MILD';
        const uopMeasured = uop !== 0 && uop !== 9;
        const oliguric = uopMeasured && uop >= 3;
        const anuric = uopMeasured && uop === 4;
        const parts = [];
        // ---- HEADER LINE --------------------------------------------------------
        const hdr = [];
        hdr.push('Haematocrit **' + hct + '%**' + (hct > 55 ? ' (RCOG **critical** >55%)' : hct > 45 ? ' (RCOG **severe** >45%)' : ' (below the RCOG severe threshold of 45%)'));
        if (cr > 0) {
            hdr.push('Creatinine **' + cr + ' mg/dL**' +
                (cr > 1.6
                    ? ' (**Navot 1992 critical band >1.6** \u2014 not an RCOG criterion)'
                    : cr >= 1.0
                        ? ' (**Navot 1992 severe band 1.0-1.5** \u2014 not an RCOG criterion)'
                        : ''));
        }
        if (uopMeasured) {
            hdr.push('Urine output: **' +
                (uop === 4 ? 'anuria' : uop === 3 ? 'oliguria <30 mL/hr' : uop === 2 ? '<0.5 mL/kg/hr but \u226530 mL/hr' : 'adequate \u22650.5 mL/kg/hr') +
                '**' +
                (uop === 1 && wt > 0 ? ' (\u2265 ' + Math.round(wt * 0.5) + ' mL/hr at ' + wt + ' kg)' : ''));
        }
        hdr.push('Weight **' + wt + ' kg**');
        parts.push(hdr.join(' \u00b7 '));
        // ---- STEP 1: DISPOSITION ------------------------------------------------
        let dispo;
        if (severity === 4) {
            dispo =
                '**CRITICAL OHSS \u2014 ADMIT, ALWAYS.** Critical OHSS is an absolute admission criterion (RCOG). Involve the fertility team and critical care.';
        }
        else if (severity === 3) {
            dispo =
                '**SEVERE OHSS.** RCOG: outpatient management is appropriate for mild or moderate OHSS **and in selected cases of severe OHSS.** Admit if she cannot achieve satisfactory pain control, cannot maintain adequate fluid intake because of nausea, is worsening despite outpatient intervention, or cannot attend regular outpatient follow-up.' +
                    (oral ? '' : ' **She is not tolerating oral intake \u2014 that is an admission criterion in itself.**');
        }
        else {
            dispo =
                '**' + sevName + ' OHSS.** Outpatient management is appropriate (RCOG, evidence level 3-4). Admit if pain control fails, oral intake fails, she worsens despite outpatient intervention, or she cannot attend follow-up.';
        }
        parts.push('**STEP 1 \u2014 DISPOSITION**\n' + dispo);
        // ---- STEP 2: FLUID ROUTE ------------------------------------------------
        let fluid = '';
        if (oral) {
            fluid =
                '**ORAL IS FIRST-LINE. This is the correction most fluid plans get wrong.**\n' +
                    '\u2022 RCOG: *"Fluid replacement by the oral route, guided by thirst, is the most physiological approach to correcting intravascular dehydration."*\n' +
                    '\u2022 *"Fluid intake of at least 1 litre a day should be advised"* \u2014 and *"it appears reasonable to encourage patients to drink to thirst rather than a set amount."*\n' +
                    '\u2022 She is tolerating oral intake, so **IV fluid is not the recommended default \u2014 even in severe OHSS.**\n' +
                    '\u2022 **RCOG warning:** *"Vigorous intravenous fluid therapy with crystalloids has the potential of worsening ascites in the presence of increased capillary permeability."*';
        }
        else {
            fluid =
                '**SHE CANNOT MAINTAIN ORAL INTAKE \u2014 THIS IS WHY IV IS ON THE TABLE, AND THE ONLY REASON.**\n' +
                    '\u2022 RCOG: *"Crystalloids are useful for the initial correction of dehydration in women who are unable to maintain adequate oral intake."* Frame it as **correction of dehydration**, not as a resuscitation target.\n' +
                    '\u2022 Give **IV crystalloid titrated to urine output and haematocrit.**\n' +
                    '\u2022 **\u26a0 NO VOLUME IS RECOMMENDED HERE, DELIBERATELY.** No OHSS guideline specifies an IV bolus volume, a daily volume, or even a fluid type. The "1-2 L bolus" and "2-3 L/day" carried elsewhere in this consult have **no located OHSS-specific source** and are indistinguishable from a generic adult resuscitation bolus. RCOG names **no volume and no crystalloid** anywhere in the document.\n' +
                    '\u2022 **RCOG warning:** *"Vigorous intravenous fluid therapy with crystalloids has the potential of worsening ascites in the presence of increased capillary permeability."* Over-resuscitating her makes the ascites worse.\n' +
                    '\u2022 Return her to oral fluid guided by thirst as soon as she can keep it down.';
        }
        if (!uopMeasured) {
            fluid +=
                '\n\u2022 **\u26a0 URINE OUTPUT IS NOT BEING MEASURED.** It is the single most useful bedside variable in OHSS. Place a catheter or start hourly measurement **before** deciding on escalation \u2014 every escalation branch in this calculator is suppressed until you do.';
        }
        parts.push('**STEP 2 \u2014 FLUID ROUTE**\n' + fluid);
        // ---- STEP 3: DIURETICS (always fires) -----------------------------------
        parts.push('**STEP 3 \u2014 DO NOT GIVE DIURETICS**\n' +
            '**She looks fluid-overloaded and she is intravascularly dry.** VEGF-driven capillary leak has moved fluid into the peritoneum and pleura: total body water is high, circulating volume is low. **OHSS ascites is not volume overload.**\n' +
            '\u2022 Diuresis raises the haematocrit further, worsens hemoconcentration, converts prerenal azotaemia into **acute kidney injury**, and increases an already elevated **arterial and venous** thrombotic risk\n' +
            '\u2022 RCOG (level 3): *"Diuretics should be avoided as they further deplete intravascular volume."*\n' +
            '\u2022 *Fine print, and no wider than this:* they *"may have a role in a multidisciplinary setting if oliguria persists despite adequate fluid replacement and drainage of ascites."* That means fertility plus nephrology or critical care \u2014 **not a solo ED or ward decision**, and not before ascites has been drained.');
        // ---- STEP 4: ALBUMIN ----------------------------------------------------
        let alb = '**ALBUMIN IS AN OPTION, NOT A MANDATE \u2014 AND THIS CALCULATOR WILL NOT TELL YOU WHEN TO GIVE IT.**\n' +
            '\u2022 **25% albumin 50-100 g IV over 4 hours, repeatable every 4-12 hours** (RCOG). ' +
            '\u2022 **RCOG grades this evidence level 4 \u2014 expert opinion, the weakest level in the document.**\n' +
            '\u2022 **ASRM (Grade C):** *"There is insufficient evidence to support the use of volume expanders alone in treatment of OHSS."*\n' +
            '\u2022 The only systematic review (Cochrane CD001302) is a **prevention** review, graded **very low quality**, and signals a possible **detrimental effect on pregnancy** (Peto OR 0.72, 95% CI 0.55-0.94). **There is no systematic review of albumin as treatment for established OHSS.**\n' +
            '\u2022 **\u26a0 THERE IS NO PUBLISHED HAEMATOCRIT, CREATININE OR URINE-OUTPUT THRESHOLD THAT TRIGGERS ALBUMIN.** This calculator deliberately computes none. The trigger is clinical and multidisciplinary: severe or critical OHSS with **oliguria persisting despite adequate fluid replacement.**\n' +
            '\u2022 **Do not use HES** \u2014 withdrawn in the UK for increased mortality in critically ill and septic patients. The one head-to-head OHSS study predates that withdrawal and must not be used to resurrect it.';
        if (severity <= 2) {
            alb += '\n\u2022 At ' + sevName.toLowerCase() + ' severity, albumin is not part of the conversation.';
        }
        parts.push('**STEP 4 \u2014 ALBUMIN**\n' + alb);
        // ---- STEP 5: PARACENTESIS ----------------------------------------------
        let para;
        if (severity >= 3) {
            const indicated = oliguric && !oral;
            para =
                '**INDICATIONS (RCOG, level 3) \u2014 any one:**\n' +
                    '\u2022 Severe abdominal distension and abdominal pain secondary to ascites\n' +
                    '\u2022 Shortness of breath and respiratory compromise\n' +
                    '\u2022 Oliguria despite adequate volume replacement' +
                    (oliguric ? ' \u2014 **this one is present on the inputs given**' : '') +
                    '\n' +
                    '\u2022 Concern for abdominal compartment syndrome \u2014 *standard critical-care practice, not an RCOG indication*\n\n' +
                    (indicated
                        ? '**On these inputs, paracentesis is on the table now:** she is oliguric and not maintaining oral intake.\n\n'
                        : '') +
                    '**TECHNIQUE (RCOG):** *"Paracentesis should be carried out under ultrasound guidance and can be performed abdominally or vaginally."* *"Abdominal paracentesis allows the insertion of an indwelling catheter and this may minimise the need for repeat paracentesis."* Renal blood flow improves after paracentesis in OHSS (PMID 15292006).\n\n' +
                    '**\u26a0 NO VOLUME AND NO RATE ARE PRINTED, DELIBERATELY.** RCOG specifies neither. It reports volumes only **descriptively**, from case series \u2014 mean 2155 mL, range 500-4500 mL, with a single case of 7.5 L over 3 hours. **Those are observations, not recommendations, and not targets.** The "1-2 L at a time", "typically 1-3 L" and "up to 4-5 L" figures carried elsewhere in this consult have no located source. **Volume is the proceduralist\u2019s call.**\n\n' +
                    '**AFTER LARGE-VOLUME DRAINAGE:** RCOG says only *"intravenous colloid therapy should be considered for women who have large volumes of fluid removed by paracentesis"* \u2014 **with no grams-per-litre figure and no volume threshold.** The "6-8 g per litre removed" rule carried elsewhere is the **AASLD cirrhosis large-volume-paracentesis rule extrapolated to OHSS**, where the mechanism is not the same. The STOP-OHSS protocol deliberately set no volume threshold and no mandatory albumin replacement.';
        }
        else {
            para =
                'Not indicated at ' + sevName.toLowerCase() + ' severity. The RCOG indications are tense painful ascites, respiratory compromise, or oliguria despite adequate volume replacement \u2014 all of which sit in severe or critical OHSS.';
        }
        parts.push('**STEP 5 \u2014 PARACENTESIS**\n' + para);
        // ---- STEP 6: LAB BANDS --------------------------------------------------
        parts.push('**STEP 6 \u2014 WHICH NUMBERS MEAN WHAT, AND WHERE THEY COME FROM**\n' +
            '**RCOG Green-top 5 Table 3:** haematocrit **>45%** severe, **>55%** critical \u00b7 sodium **<135 mmol/l** \u00b7 potassium **>5 mmol/l** \u00b7 serum albumin **<35 g/l** \u00b7 osmolality **<282 mOsm/kg** \u00b7 WCC **>25,000/ml** critical \u00b7 urine output **<300 mL/day or <30 mL/hour** \u00b7 ovaries usually **>12 cm**.\n' +
            '**Navot 1992 (PMID 1633889), NOT RCOG:** creatinine **1.0-1.5 mg/dL** severe and **>1.6 mg/dL** critical \u00b7 creatinine clearance **<50 mL/min** critical \u00b7 WCC **>15,000** severe.\n' +
            '\u2022 **RCOG Table 3 contains no creatinine criterion at all.** Every creatinine number in this app traces to Navot, and is labelled that way above so you can weigh it accordingly.\n' +
            '\u2022 **No CVP target is shown.** CVP 8-12 mmHg appears in no OHSS guideline located, and CVP as a volume-responsiveness target is broadly discredited in general critical care.\n' +
            '\u2022 **No fluid deficit is calculated from the haematocrit.** There is no validated haematocrit-to-volume-deficit equation in OHSS, and capillary leak invalidates the usual hemoconcentration arithmetic. A weight \u00d7 \u0394haematocrit number would look legitimate and would be invented.');
        // ---- STEP 7: MONITORING -------------------------------------------------
        parts.push('**STEP 7 \u2014 MONITORING**\n' +
            '**RCOG, verbatim:** *"Body weight, abdominal girth, and fluid intake and output should be measured on a daily basis, along with full blood count, haematocrit, serum electrolytes, osmolality and liver function tests."* Inpatients *"should be assessed at least once daily."* Outpatient *"review every 2-3 days is likely to be adequate."*\n' +
            '\u2022 The more intensive schedule carried elsewhere in this consult \u2014 haematocrit q6-12h, hourly urine output, daily weights \u2014 is **practice-derived, not RCOG-sourced.** It is defensible ICU-level practice for critical OHSS; it is not a guideline requirement.' +
            (uopMeasured
                ? ''
                : '\n\u2022 **Start measuring urine output.** Every escalation decision below severity 4 turns on it.'));
        // ---- STEP 8: ALWAYS-ON --------------------------------------------------
        parts.push('**STEP 8 \u2014 ALWAYS, AT EVERY SEVERITY**\n' +
            '\u2022 **VTE prophylaxis** for all moderate-severe OHSS. RCOG defers the detail to Green-top 37a; the specific **enoxaparin 40 mg SC daily** carried in this consult was **not independently verified against 37a** in the research behind this calculator \u2014 treat it as this consult\u2019s number, and check it against your local thromboprophylaxis guidance.\n' +
            '\u2022 **NO NSAIDs.** RCOG: *"Analgesia with paracetamol and opiates, if required, is appropriate, while NSAIDs should be avoided as they may compromise renal function."*\n' +
            '\u2022 **Unilateral pain in an enlarged ovary is torsion until disproved.**\n' +
            '\u2022 **No dopamine dose is offered.** RCOG describes only *"small nonrandomised studies"*, and only *"in the multidisciplinary setting under close monitoring."*');
        // ---- BADGE + COLOR ------------------------------------------------------
        const colorVar = severity === 4 || hct > 55 || anuric
            ? '--color-danger'
            : severity === 3 || hct > 45 || oliguric || cr >= 1.0 || !oral
                ? '--color-warning'
                : '--color-primary';
        const label = severity === 4
            ? 'Critical OHSS \u2014 admit'
            : severity === 3
                ? 'Severe OHSS' + (oral ? ' \u2014 oral fluid first' : ' \u2014 admit, not tolerating oral intake')
                : sevName.charAt(0) + sevName.slice(1).toLowerCase() + ' OHSS \u2014 oral fluid guided by thirst';
        return { value: sevName, label, description: parts.join('\n\n'), colorVar };
    },
};
