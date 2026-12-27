import { laCapMg, floorVolume } from '../la-combo-calculators.js';
// =====================================================================
// LUMBAR PUNCTURE CALCULATORS
// =====================================================================
export const LP_LAB_INTERPRETER_CALCULATOR = {
    id: 'lp-lab-interpreter',
    title: 'CSF Lab Interpreter',
    subtitle: 'Lumbar Puncture Results Analysis',
    description: 'Interpret cerebrospinal fluid findings to differentiate bacterial meningitis, viral meningitis, TB/fungal meningitis, and subarachnoid hemorrhage. Based on classic CSF profiles and validated decision rules.',
    fields: [
        {
            name: 'wbc',
            label: 'CSF WBC Count (cells/µL)',
            type: 'select',
            points: 0,
            description: 'White blood cell count in CSF',
            selectOptions: [
                { label: '0-5 (Normal)', points: 0 },
                { label: '6-100 (Mild elevation)', points: 1 },
                { label: '100-500 (Moderate elevation)', points: 2 },
                { label: '500-1000 (High)', points: 3 },
                { label: '>1000 (Very high)', points: 4 },
            ],
        },
        {
            name: 'pmn',
            label: 'Predominant Cell Type',
            type: 'select',
            points: 0,
            description: 'Differential shows predominance of',
            selectOptions: [
                { label: 'Lymphocytes (>50%)', points: 0 },
                { label: 'Neutrophils (>50%)', points: 1 },
                { label: 'Mixed (~50/50)', points: 2 },
            ],
        },
        {
            name: 'glucose',
            label: 'CSF Glucose',
            type: 'select',
            points: 0,
            description: 'Compare to serum glucose (CSF:serum ratio)',
            selectOptions: [
                { label: 'Normal (>60% of serum, typically 40-70 mg/dL)', points: 0 },
                { label: 'Low (40-60% of serum)', points: 1 },
                { label: 'Very Low (<40% of serum or <40 mg/dL)', points: 2 },
            ],
        },
        {
            name: 'protein',
            label: 'CSF Protein',
            type: 'select',
            points: 0,
            description: 'Normal is 15-45 mg/dL',
            selectOptions: [
                { label: 'Normal (15-45 mg/dL)', points: 0 },
                { label: 'Mildly elevated (45-100 mg/dL)', points: 1 },
                { label: 'Moderately elevated (100-200 mg/dL)', points: 2 },
                { label: 'Markedly elevated (>200 mg/dL)', points: 3 },
            ],
        },
        {
            name: 'xanth',
            label: 'Xanthochromia',
            type: 'toggle',
            points: 0,
            description: 'Yellow discoloration of CSF supernatant (bilirubin = SAH)',
        },
        {
            name: 'gram',
            label: 'Gram Stain Positive',
            type: 'toggle',
            points: 0,
            description: 'Organisms seen on Gram stain',
        },
    ],
    results: [],
    thresholdNote: 'Bacterial meningitis: WBC >1000, >80% PMN, low glucose, high protein, positive Gram stain. Viral: WBC 10-500, lymphocyte predominance, normal glucose. TB/fungal: lymphocytes, very low glucose, very high protein.',
    citations: [
        'Tunkel AR, et al. Practice Guidelines for Bacterial Meningitis. IDSA. Clin Infect Dis. 2004;39(9):1267-1284.',
        'Spanos A, et al. Differential diagnosis of acute meningitis: a meta-analysis. JAMA. 1989;262(19):2700-2707.',
        'Roberts JR, et al. Roberts and Hedges\' Clinical Procedures in Emergency Medicine. 7th ed. 2019.',
    ],
    computeResult: (values) => {
        const wbc = values['wbc'] || 0;
        const pmn = values['pmn'] || 0;
        const glucose = values['glucose'] || 0;
        const protein = values['protein'] || 0;
        const xanth = values['xanth'] || 0;
        const gram = values['gram'] || 0;
        // SAH pattern: xanthochromia present
        if (xanth) {
            return {
                value: 'SAH',
                label: 'Subarachnoid Hemorrhage',
                description: '**Xanthochromia present = SAH until proven otherwise**\n\n**Key points:**\n• Bilirubin in CSF (causing yellow color) requires >9-10 hours to develop\n• Definitive for SAH if LP performed >12h after headache onset\n• Oxyhemoglobin alone (pink/red CSF) is non-specific\n\n**Next steps:**\n• Neurosurgery consult STAT\n• CT angiography (CTA) to identify aneurysm\n• Admit to ICU\n• Blood pressure control\n• Nimodipine for vasospasm prophylaxis',
                colorVar: '--color-danger',
            };
        }
        // Bacterial meningitis pattern: High WBC, PMN predominance, low glucose, +/- Gram stain
        if ((wbc >= 3 && pmn === 1 && glucose >= 1) || gram) {
            return {
                value: 'BACTERIAL',
                label: 'Likely Bacterial Meningitis',
                description: `**CSF profile suggests BACTERIAL meningitis**\n\n**Classic findings:**\n• WBC >1000 (often >5000), >80% neutrophils\n• Glucose <40 mg/dL or <40% serum\n• Protein >200 mg/dL\n• Gram stain positive in ~60-90%\n\n${gram ? '⚠️ **GRAM STAIN POSITIVE** — treat immediately!\n\n' : ''}**Empiric Treatment (adults):**\n• **Ceftriaxone** 2g IV q12h\n• **Vancomycin** 15-20 mg/kg IV q8-12h\n• **Dexamethasone** 0.15 mg/kg IV q6h × 4 days\n\n**Add Ampicillin 2g IV q4h if:**\n• Age >50, immunocompromised, alcoholism (Listeria coverage)\n\n**Disposition:** ICU admission`,
                colorVar: '--color-danger',
            };
        }
        // TB/Fungal pattern: Lymphocytes, very low glucose, very high protein
        if (wbc >= 2 && pmn === 0 && glucose === 2 && protein >= 2) {
            return {
                value: 'TB/FUNGAL',
                label: 'Possible TB or Fungal Meningitis',
                description: '**CSF profile suggests TB or fungal meningitis**\n\n**Classic findings:**\n• WBC 50-500, lymphocyte predominance\n• Glucose markedly low (<40 mg/dL)\n• Protein markedly elevated (>200 mg/dL)\n• Subacute presentation (days to weeks)\n\n**Risk factors:**\n• HIV/AIDS\n• Immunosuppression\n• Endemic area exposure\n• Prior TB\n\n**Diagnostic workup:**\n• CSF AFB smear and culture (low sensitivity)\n• CSF fungal culture\n• Cryptococcal antigen (if HIV/immunocompromised)\n• CSF adenosine deaminase (ADA) — elevated in TB\n• CSF TB PCR (GeneXpert)\n\n**Initial treatment (pending workup):**\n• Empiric anti-TB therapy if high suspicion\n• Amphotericin B + flucytosine if cryptococcal suspected\n\n**Disposition:** Admission, ID consult',
                colorVar: '--color-warning',
            };
        }
        // Viral meningitis pattern: Moderate WBC, lymphocytes, normal glucose
        if (wbc >= 1 && pmn === 0 && glucose === 0) {
            return {
                value: 'VIRAL',
                label: 'Likely Viral Meningitis',
                description: '**CSF profile suggests VIRAL meningitis**\n\n**Classic findings:**\n• WBC 10-500, lymphocyte predominance\n• Glucose NORMAL (>60% of serum)\n• Protein mildly elevated (50-100 mg/dL)\n\n**Common causes:**\n• Enteroviruses (most common)\n• HSV-2 (Mollaret meningitis)\n• Arboviruses (West Nile, etc.)\n• Mumps, HIV seroconversion\n\n**Consider HSV encephalitis if:**\n• Altered mental status\n• Focal deficits\n• Seizures\n• Temporal lobe changes on MRI\n→ Treat with **Acyclovir 10 mg/kg IV q8h**\n\n**Management:**\n• Supportive care\n• Most patients can be discharged if:\n  - Well-appearing\n  - No AMS\n  - Tolerating PO\n  - Reliable follow-up\n\n**Disposition:** Often discharge with close follow-up',
                colorVar: '--color-primary',
            };
        }
        // Normal CSF
        if (wbc === 0 && glucose === 0 && protein === 0) {
            return {
                value: 'NORMAL',
                label: 'Normal CSF',
                description: '**CSF is within normal limits**\n\n**Normal values:**\n• WBC: 0-5 cells/µL\n• Protein: 15-45 mg/dL\n• Glucose: 40-70 mg/dL (>60% of serum)\n• RBC: 0\n• Clear, colorless\n\n**This pattern makes bacterial meningitis VERY unlikely**\n\nConsider:\n• Viral syndrome (early course)\n• Migraine\n• Drug-induced aseptic meningitis\n• Non-infectious cause of symptoms',
                colorVar: '--color-primary',
            };
        }
        // Indeterminate
        return {
            value: 'INDETERMINATE',
            label: 'Atypical Pattern',
            description: '**CSF findings are atypical — clinical correlation required**\n\n**Consider:**\n• Early bacterial meningitis (may be lymphocyte-predominant initially)\n• Partially treated meningitis\n• Viral meningitis\n• Drug-induced aseptic meningitis\n• Autoimmune/inflammatory conditions\n\n**Recommendations:**\n• Send full CSF panel: culture, viral PCR, fungal, TB studies\n• Consider ID consultation\n• If bacterial meningitis cannot be excluded, treat empirically\n• Repeat LP in 12-24h may clarify diagnosis\n\n**When in doubt, treat for bacterial meningitis pending cultures**',
            colorVar: '--color-warning',
        };
    },
};
export const LP_CT_CRITERIA_CALCULATOR = {
    id: 'lp-ct-criteria-calc',
    title: 'CT Before LP Criteria',
    subtitle: 'IDSA/ACEP Decision Rule',
    description: 'Identifies patients who need CT head before lumbar puncture to rule out mass lesion and reduce herniation risk. Based on IDSA guidelines and Hasbun et al. (NEJM 2001). CT does NOT delay empiric antibiotics — give antibiotics FIRST.',
    fields: [
        { name: 'age60', label: 'Age >60 years', type: 'toggle', points: 1, description: 'Increased risk of mass lesions' },
        { name: 'immunocomp', label: 'Immunocompromised', type: 'toggle', points: 1, description: 'HIV/AIDS, transplant, chemotherapy, steroids, asplenia' },
        { name: 'cns_history', label: 'History of CNS disease', type: 'toggle', points: 1, description: 'Mass lesion, stroke, focal infection, prior neurosurgery' },
        { name: 'seizure', label: 'New-onset seizure (within 1 week)', type: 'toggle', points: 1, description: 'Recent seizure activity' },
        { name: 'ams', label: 'Altered mental status', type: 'toggle', points: 1, description: 'GCS <15 or abnormal level of consciousness' },
        { name: 'focal', label: 'Focal neurological deficit', type: 'toggle', points: 1, description: 'Hemiparesis, CN palsy (except VI nerve), aphasia' },
        { name: 'papilledema', label: 'Papilledema', type: 'toggle', points: 1, description: 'Fundoscopic evidence of elevated ICP' },
    ],
    results: [],
    thresholdNote: 'ANY positive criterion = CT head BEFORE LP. Absence of ALL criteria = safe to LP without CT (97% NPV for abnormal CT). CRITICAL: Do NOT delay antibiotics for CT — give empiric treatment FIRST.',
    citations: [
        'Hasbun R, et al. Computed tomography of the head before lumbar puncture in adults with suspected meningitis. N Engl J Med. 2001;345(24):1727-1733.',
        'Tunkel AR, et al. Practice Guidelines for Bacterial Meningitis. IDSA/ACEP. Clin Infect Dis. 2004;39(9):1267-1284.',
    ],
    computeResult: (values) => {
        const total = Object.values(values).reduce((sum, v) => sum + (Number(v) || 0), 0);
        if (total === 0) {
            return {
                value: 'LP OK',
                label: 'CT NOT Required Before LP',
                description: '**No high-risk criteria present**\n\n**Safe to proceed directly to LP without CT head**\n\nHasbun et al. (NEJM 2001) found that absence of ALL criteria had a 97% negative predictive value for abnormal CT.\n\n**Proceed to LP:**\n• Position patient (lateral decubitus preferred)\n• Sterile prep and drape\n• Use atraumatic (pencil-point) needle\n• Measure opening pressure\n\n**Remember:**\n• If meningitis suspected, give empiric antibiotics NOW (before LP)\n• Door-to-antibiotic <60 minutes reduces mortality',
                colorVar: '--color-primary',
            };
        }
        const criteria = [];
        if (values['age60'])
            criteria.push('Age >60');
        if (values['immunocomp'])
            criteria.push('Immunocompromised');
        if (values['cns_history'])
            criteria.push('CNS disease history');
        if (values['seizure'])
            criteria.push('New-onset seizure');
        if (values['ams'])
            criteria.push('Altered mental status');
        if (values['focal'])
            criteria.push('Focal neurological deficit');
        if (values['papilledema'])
            criteria.push('Papilledema');
        return {
            value: 'CT FIRST',
            label: 'CT Required Before LP',
            description: `**CT head is indicated BEFORE LP**\n\n**Criteria present:** ${criteria.join(', ')}\n\n⚠️ **CRITICAL ORDER OF OPERATIONS:**\n1. Blood cultures × 2 NOW\n2. **Empiric antibiotics NOW** (do NOT wait for CT!)\n3. CT head\n4. LP (if CT safe)\n5. Adjust antibiotics based on CSF\n\n**Empiric Antibiotics (give BEFORE CT):**\n• **Ceftriaxone** 2g IV + **Vancomycin** 15-20 mg/kg IV\n• **Dexamethasone** 0.15 mg/kg IV (before or with abx)\n• Add **Ampicillin** 2g IV if age >50 or immunocompromised\n\n**If CT shows mass effect or obstruction:**\n• Do NOT perform LP\n• Neurosurgery consult\n• Continue empiric treatment\n\n**Door-to-antibiotic time matters** — do NOT delay for CT!`,
            colorVar: '--color-warning',
        };
    },
};
export const LP_OP_INTERPRETER_CALCULATOR = {
    id: 'lp-op-interpreter',
    title: 'Opening Pressure Quality + Interpretation',
    subtitle: 'Validate technique before interpreting the number',
    description: 'Interprets lumbar puncture opening pressure only after checking measurement quality. A non-lateral, strained, or unleveled measurement should not be used to diagnose or exclude elevated intracranial pressure.',
    fields: [
        {
            name: 'op',
            label: 'Opening Pressure',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'cm H₂O',
            description: 'Enter the measured manometer value',
        },
        {
            name: 'valid-technique',
            label: 'Valid OP technique confirmed',
            type: 'toggle',
            points: 0,
            description: 'Lateral decubitus, relaxed, flat bed, legs neutral/extended, before CSF removal',
        },
        {
            name: 'obesity',
            label: 'Patient is obese (BMI >30)',
            type: 'toggle',
            points: 0,
            description: 'Context for gray-zone values; not a mathematical correction',
        },
        {
            name: 'pediatric',
            label: 'Pediatric patient',
            type: 'toggle',
            points: 0,
            description: 'Pediatric elevated threshold is commonly ≥28 cm H₂O',
        },
        {
            name: 'iih-concern',
            label: 'Papilledema / visual symptoms / IIH concern',
            type: 'toggle',
            points: 0,
            description: 'Makes gray-zone or elevated OP more clinically important',
        },
    ],
    results: [],
    thresholdNote: 'Adult OP is generally normal up to 25 cm H₂O when measured correctly. Pediatric threshold is commonly ≥28 cm H₂O. Obesity modifies pretest context but should not be used as a simple correction factor.',
    citations: [
        'Lee SCM, et al. Opening pressure measurement in lumbar puncture: systematic review. J Neurol. 2019;266(12):3095-3106.',
        'Friedman DI, et al. Revised diagnostic criteria for idiopathic intracranial hypertension (IIH). Neurology. 2013;81(13):1159-1165.',
        'Avery RA, et al. Reference range for cerebrospinal fluid opening pressure in children. N Engl J Med. 2010;363(9):891-893.',
        'Roberts JR, et al. Roberts and Hedges\' Clinical Procedures in Emergency Medicine. 7th ed. 2019.',
    ],
    computeResult: (values) => {
        const op = values['op'] || 0;
        const validTechnique = values['valid-technique'] === 1;
        const obese = values['obesity'] === 1;
        const pediatric = values['pediatric'] === 1;
        const iihConcern = values['iih-concern'] === 1;
        const elevatedThreshold = pediatric ? 28 : 25;
        const markedThreshold = 40;
        if (op <= 0) {
            return {
                value: '—',
                label: 'Enter Opening Pressure',
                description: 'Enter the measured opening pressure, then confirm whether the measurement technique was valid.',
                colorVar: '--color-text-secondary',
            };
        }
        const contextNotes = [];
        if (obese) {
            contextNotes.push('Obesity can shift OP distribution upward, especially in the gray zone, but it does not create a validated adult correction formula.');
        }
        if (pediatric) {
            contextNotes.push('Pediatric interpretation commonly uses ≥28 cm H₂O as the elevated threshold.');
        }
        if (iihConcern) {
            contextNotes.push('Papilledema, transient visual obscurations, diplopia, pulsatile tinnitus, or classic IIH phenotype increases the importance of a gray-zone/elevated OP.');
        }
        const contextBlock = contextNotes.length > 0
            ? `\n\n**CONTEXT:**\n${contextNotes.map(note => `• ${note}`).join('\n')}`
            : '';
        const invalidTechniqueBlock = !validTechnique
            ? '\n\n⚠️ **MEASUREMENT QUALITY PROBLEM:** This OP was not confirmed as lateral decubitus, relaxed, flat-bed, legs neutral/extended, and measured before CSF removal. Do **not** use this number alone to diagnose or exclude IIH/elevated ICP. Repeat/remeasure if the diagnosis depends on OP.'
            : '\n\n**MEASUREMENT QUALITY:** Valid technique confirmed.';
        const techniqueLabel = validTechnique ? 'Valid Measurement' : 'Technique Unconfirmed';
        const techniqueColor = validTechnique ? '--color-primary' : '--color-warning';
        if (!validTechnique) {
            return {
                value: `${op} cm H₂O`,
                label: 'Measurement Not Reliable',
                description: `**Recorded OP:** ${op} cm H₂O\n\n**Interpretation:** Technique is not confirmed, so the number is diagnostically unreliable.\n\n**Action:** Reposition/remeasure in lateral decubitus if OP will affect management. Treat the patient’s syndrome first: meningitis, SAH, CVST, mass effect, or threatened vision should not wait on a questionable manometer value.${contextBlock}${invalidTechniqueBlock}`,
                colorVar: '--color-warning',
            };
        }
        if (op < 6) {
            return {
                value: `${op} cm H₂O`,
                label: 'Low Opening Pressure',
                description: `**Opening pressure is LOW.**\n\n**Possible causes:**\n• CSF leak: post-traumatic, iatrogenic, or spontaneous\n• Recent LP or ongoing leak\n• Severe dehydration/hypovolemia\n• Intracranial hypotension syndrome\n\n**Spontaneous intracranial hypotension clues:**\n• Orthostatic headache\n• MRI: diffuse pachymeningeal enhancement / brain sag\n• May require epidural blood patch\n\n**Technique:** ${techniqueLabel}.${contextBlock}${invalidTechniqueBlock}`,
                colorVar: '--color-warning',
            };
        }
        if (op < 20) {
            return {
                value: `${op} cm H₂O`,
                label: op < 10 ? 'Low-Normal Opening Pressure' : 'Normal Opening Pressure',
                description: `**Opening pressure is within the normal adult range.**\n\n**Interpretation:**\n• Adults: often cited as 6-25 cm H₂O, with 10-20 cm H₂O as a common central range\n• Children: values below 28 cm H₂O are generally not elevated\n\n**Action:** No OP-specific intervention. Continue interpreting CSF composition and the clinical syndrome.${contextBlock}${invalidTechniqueBlock}`,
                colorVar: techniqueColor,
            };
        }
        if (op < elevatedThreshold) {
            const concernAction = iihConcern
                ? 'Because IIH features are present, do not dismiss the case. Confirm technique, assess papilledema formally, and consider MRI/MRV if not already done.'
                : 'If no papilledema or elevated-ICP syndrome is present, this is usually not an OP-driven emergency.';
            return {
                value: `${op} cm H₂O`,
                label: 'Upper Normal / Gray Zone',
                description: `**Opening pressure is in the upper-normal / gray-zone range.**\n\n**Interpretation:**\n• Adult elevated threshold: ≥25 cm H₂O\n• Pediatric elevated threshold: ≥28 cm H₂O\n• This range requires clinical correlation rather than automatic diagnosis\n\n**Action:** ${concernAction}${contextBlock}${invalidTechniqueBlock}`,
                colorVar: '--color-primary',
            };
        }
        if (op < 30) {
            const thresholdText = pediatric
                ? 'This meets/exceeds the pediatric elevated threshold if ≥28 cm H₂O.'
                : 'This meets the adult pressure threshold used in IIH criteria.';
            return {
                value: `${op} cm H₂O`,
                label: pediatric && op < 28 ? 'Borderline / Gray Zone' : 'Elevated Opening Pressure',
                description: `**Opening pressure is borderline to elevated.**\n\n**Interpretation:** ${thresholdText}\n\n**Do not diagnose IIH by OP alone. Required context:**\n• Compatible symptoms/signs, especially papilledema or VI palsy\n• Normal CSF composition\n• Neuroimaging without mass/hydrocephalus\n• MRV/CTV consideration to exclude cerebral venous sinus thrombosis\n\n**Action:** If IIH/CVST/infection is clinically plausible, continue full evaluation rather than dismissing this as normal.${contextBlock}${invalidTechniqueBlock}`,
                colorVar: '--color-warning',
            };
        }
        if (op < markedThreshold) {
            return {
                value: `${op} cm H₂O`,
                label: 'Elevated Opening Pressure',
                description: `**Opening pressure is elevated.**\n\n**Major ED differential:**\n• IIH / pseudotumor cerebri\n• Cerebral venous sinus thrombosis\n• Bacterial, TB, fungal, or cryptococcal meningitis\n• SAH, hydrocephalus, mass lesion, cerebral edema\n• Medication-associated intracranial hypertension: tetracyclines, vitamin A derivatives, steroid withdrawal\n\n**Action:**\n1. Correlate with CSF profile and syndrome.\n2. If IIH phenotype or papilledema: MRI/MRV and neuro-ophthalmology/neurology follow-up.\n3. If infection possible: do not delay empiric antimicrobials.\n4. If severe symptoms/vision threat: urgent specialty involvement.\n\nTherapeutic CSF removal may be appropriate for IIH or markedly symptomatic elevated ICP after secondary causes are considered.${contextBlock}${invalidTechniqueBlock}`,
                colorVar: '--color-danger',
            };
        }
        return {
            value: `${op} cm H₂O`,
            label: 'Markedly Elevated Pressure',
            description: `**Opening pressure is markedly elevated.**\n\n⚠️ **Urgent evaluation required.**\n\n**Immediate concerns:**\n• Threatened vision from papilledema\n• Cryptococcal/fungal/TB meningitis or other infectious elevated ICP\n• Cerebral venous sinus thrombosis\n• Hydrocephalus, cerebral edema, or mass-effect pathology\n\n**Actions:**\n1. Confirm neuroimaging safety and secondary-cause workup.\n2. Send complete CSF studies guided by syndrome.\n3. Involve neurology/neuro-ophthalmology; neurosurgery if hydrocephalus, mass effect, or vision-threatening ICP.\n4. Consider therapeutic CSF removal when clinically indicated and safe.\n\nDo not treat this as simple IIH until secondary causes are addressed.${contextBlock}${invalidTechniqueBlock}`,
            colorVar: '--color-danger',
        };
    },
};
// =====================================================================
// BURR HOLE CALCULATORS
// =====================================================================
export const BH_INDICATION_CHECK_CALCULATOR = {
    id: 'bh-indication-check',
    title: 'Burr Hole Indication Check',
    subtitle: 'Is emergency trephination indicated?',
    description: 'Systematic assessment of indications and contraindications for emergency burr hole craniostomy. Based on Roberts & Hedges and Joint Trauma System guidelines.',
    fields: [
        {
            name: 'hematoma',
            label: 'CT-confirmed extra-axial hematoma?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No CT / No hematoma', points: 0 },
                { label: 'Yes — EDH or SDH with mass effect', points: 1 },
            ],
        },
        {
            name: 'gcs',
            label: 'Current GCS',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'GCS 9-15', points: 0 },
                { label: 'GCS 4-8', points: 1 },
                { label: 'GCS 3 with one reactive pupil', points: 2 },
                { label: 'GCS 3 with bilateral fixed pupils', points: 3 },
            ],
        },
        {
            name: 'pupils',
            label: 'Pupil findings',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Equal and reactive', points: 0 },
                { label: 'Unilateral fixed/dilated (anisocoria)', points: 1 },
                { label: 'Bilateral fixed/dilated', points: 2 },
            ],
        },
        {
            name: 'neurosurg',
            label: 'Neurosurgery availability',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Available within 2 hours', points: 0 },
                { label: 'Unavailable or >2 hours away', points: 1 },
            ],
        },
        {
            name: 'trajectory',
            label: 'Clinical trajectory',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Stable or improving', points: 0 },
                { label: 'Rapidly deteriorating', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Emergency burr hole is a LAST RESORT when patient will clearly die during transport to neurosurgical care.',
    citations: [
        'Roberts JR, Hedges JR. Clinical Procedures in Emergency Medicine. 7th ed. 2018.',
        'Joint Trauma System. Emergency Cranial Procedures CPG. 2025.',
    ],
    computeResult: (values) => {
        const hematoma = values['hematoma'] || 0;
        const gcs = values['gcs'] || 0;
        const pupils = values['pupils'] || 0;
        const neurosurg = values['neurosurg'] || 0;
        const trajectory = values['trajectory'] || 0;
        // Contraindication: bilateral fixed pupils + GCS 3
        if (gcs === 3 && pupils === 2) {
            return {
                value: 'NO',
                label: 'Contraindicated — non-survivable injury',
                description: '**GCS 3 with bilateral fixed/dilated pupils**\n\n❌ **Do NOT perform burr hole**\n\nThis represents non-survivable brain injury. Burr hole will not change outcome.\n\nConsider:\n• Organ donation discussion with family\n• Comfort care\n• Withdrawal of aggressive interventions',
                colorVar: '--color-danger',
            };
        }
        // No hematoma or neurosurg available
        if (hematoma === 0) {
            return {
                value: 'NO',
                label: 'No extra-axial hematoma — burr hole not indicated',
                description: '**Burr hole requires CT-confirmed EDH or SDH**\n\nBurr hole evacuates extra-axial blood collections only.\n\n**Not indicated for:**\n• Intraparenchymal hemorrhage\n• Diffuse axonal injury\n• Cerebral edema without hematoma\n\nFocus on medical ICP management and transport.',
                colorVar: '--color-warning',
            };
        }
        if (neurosurg === 0) {
            return {
                value: 'NO',
                label: 'Neurosurgery available — transfer preferred',
                description: '**Transfer to neurosurgical care**\n\nEven with hematoma and herniation signs, transfer with aggressive medical management is almost always preferable to non-neurosurgeon drilling.\n\n**During transport:**\n• Mannitol 0.5-1 g/kg IV\n• Head elevated 30°\n• Normocapnia (EtCO₂ 35-40)\n• Brief hyperventilation only for acute pupil changes',
                colorVar: '--color-warning',
            };
        }
        // Check for indication
        if (hematoma === 1 && neurosurg === 1 && (gcs >= 1 || pupils === 1 || trajectory === 1)) {
            if (pupils === 1 && trajectory === 1) {
                return {
                    value: 'YES',
                    label: 'INDICATED — herniation signs, no neurosurgery',
                    description: '**Emergency burr hole is indicated**\n\n✅ CT-confirmed extra-axial hematoma\n✅ Unilateral fixed/dilated pupil (herniation)\n✅ Rapidly deteriorating\n✅ Neurosurgery unavailable within 2 hours\n\n**Proceed if:**\n• Patient will die during transport\n• Equipment available (clutch drill preferred)\n• You have training/comfort with procedure\n\n⚠️ **Time-critical:** Outcomes worsen significantly if drainage >70-90 min from herniation signs.\n\n**Drill ipsilateral to dilated pupil** (correct side >85%)',
                    colorVar: '--color-danger',
                };
            }
            return {
                value: 'CONSIDER',
                label: 'May be indicated — assess clinical trajectory',
                description: '**Emergency burr hole may be indicated**\n\n✅ CT-confirmed extra-axial hematoma\n✅ Neurosurgery unavailable\n\n**Consider if:**\n• Clinical deterioration despite medical management\n• Developing herniation signs\n• Will clearly die during transport\n\n**Maximize medical management first:**\n• Mannitol 0.5-1 g/kg IV\n• Hypertonic saline\n• Head elevation, avoid hypoxia/hypotension\n\nReassess: If stabilizes → transport. If deteriorates → proceed.',
                colorVar: '--color-warning',
            };
        }
        return {
            value: '--',
            label: 'Complete assessment',
            description: 'Select all fields to generate recommendation.',
            colorVar: '--color-text-muted',
        };
    },
};
export const BH_SIDE_SELECTOR_CALCULATOR = {
    id: 'bh-side-selector',
    title: 'Burr Hole Side Selection',
    subtitle: 'Which side to drill?',
    description: 'Determines the correct side for burr hole placement based on clinical findings. CT guidance is always preferred when available.',
    fields: [
        {
            name: 'ct-available',
            label: 'CT imaging available?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Yes — CT shows hematoma location', points: 1 },
                { label: 'No — clinical decision only', points: 0 },
            ],
        },
        {
            name: 'pupil',
            label: 'Pupil findings',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Both equal', points: 0 },
                { label: 'RIGHT pupil dilated', points: 1 },
                { label: 'LEFT pupil dilated', points: 2 },
                { label: 'Both dilated — RIGHT first', points: 3 },
                { label: 'Both dilated — LEFT first', points: 4 },
                { label: 'Both dilated — unknown which first', points: 5 },
            ],
        },
        {
            name: 'weakness',
            label: 'Motor weakness',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None or symmetric', points: 0 },
                { label: 'RIGHT-sided weakness', points: 1 },
                { label: 'LEFT-sided weakness', points: 2 },
            ],
        },
        {
            name: 'trauma',
            label: 'Obvious external trauma',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None or bilateral', points: 0 },
                { label: 'RIGHT side (scalp hematoma, fracture)', points: 1 },
                { label: 'LEFT side (scalp hematoma, fracture)', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Ipsilateral to dilated pupil is correct in >85% of cases. False localizing signs (Kernohan notch) occur in ~15%.',
    citations: [
        'Roberts JR, Hedges JR. Clinical Procedures in Emergency Medicine. 7th ed. 2018.',
    ],
    computeResult: (values) => {
        const ct = values['ct-available'] || 0;
        const pupil = values['pupil'] || 0;
        const weakness = values['weakness'] || 0;
        const trauma = values['trauma'] || 0;
        if (ct === 1) {
            return {
                value: 'CT-GUIDED',
                label: 'Use CT to localize — count slices from vertex',
                description: '**CT-Guided Placement (Preferred)**\n\nCount CT slices from vertex to center of hematoma to determine optimal burr hole position.\n\n**Correlate with clinical:**\n• Dilated pupil usually ipsilateral to hematoma\n• Weakness usually contralateral\n\n**Drill directly over lesion** as shown on CT.',
                colorVar: '--color-primary',
            };
        }
        // Unilateral dilated pupil
        if (pupil === 1) {
            return {
                value: 'RIGHT',
                label: 'Drill RIGHT side — ipsilateral to dilated pupil',
                description: '**RIGHT-sided burr hole**\n\nUnilateral pupil dilation indicates ipsilateral hematoma with CN III compression in >85% of cases.\n\n⚠️ **False localizing signs occur in ~15%**\n(Kernohan notch phenomenon)\n\nIf no blood found on RIGHT, consider single LEFT-sided hole.',
                colorVar: '--color-danger',
            };
        }
        if (pupil === 2) {
            return {
                value: 'LEFT',
                label: 'Drill LEFT side — ipsilateral to dilated pupil',
                description: '**LEFT-sided burr hole**\n\nUnilateral pupil dilation indicates ipsilateral hematoma with CN III compression in >85% of cases.\n\n⚠️ **False localizing signs occur in ~15%**\n(Kernohan notch phenomenon)\n\nIf no blood found on LEFT, consider single RIGHT-sided hole.',
                colorVar: '--color-danger',
            };
        }
        // Both dilated, first known
        if (pupil === 3) {
            return {
                value: 'RIGHT',
                label: 'Drill RIGHT side — side of first pupil dilation',
                description: '**RIGHT-sided burr hole**\n\nWhen both pupils are dilated, the side that dilated FIRST indicates the primary lesion.\n\nThis requires serial neurologic exams with documentation.',
                colorVar: '--color-danger',
            };
        }
        if (pupil === 4) {
            return {
                value: 'LEFT',
                label: 'Drill LEFT side — side of first pupil dilation',
                description: '**LEFT-sided burr hole**\n\nWhen both pupils are dilated, the side that dilated FIRST indicates the primary lesion.\n\nThis requires serial neurologic exams with documentation.',
                colorVar: '--color-danger',
            };
        }
        // Both dilated, unknown first — use weakness or trauma
        if (pupil === 5 || pupil === 0) {
            // Use weakness (contralateral to hematoma)
            if (weakness === 1) {
                return {
                    value: 'LEFT',
                    label: 'Drill LEFT — contralateral to RIGHT weakness',
                    description: '**LEFT-sided burr hole**\n\nMotor weakness is typically CONTRALATERAL to the hematoma (cerebral peduncle compression).\n\nRIGHT-sided weakness suggests LEFT-sided lesion.\n\n⚠️ Less reliable than pupil findings.',
                    colorVar: '--color-warning',
                };
            }
            if (weakness === 2) {
                return {
                    value: 'RIGHT',
                    label: 'Drill RIGHT — contralateral to LEFT weakness',
                    description: '**RIGHT-sided burr hole**\n\nMotor weakness is typically CONTRALATERAL to the hematoma (cerebral peduncle compression).\n\nLEFT-sided weakness suggests RIGHT-sided lesion.\n\n⚠️ Less reliable than pupil findings.',
                    colorVar: '--color-warning',
                };
            }
            // Use trauma location
            if (trauma === 1) {
                return {
                    value: 'RIGHT',
                    label: 'Drill RIGHT — site of external trauma',
                    description: '**RIGHT-sided burr hole**\n\nExternal trauma (scalp hematoma, fracture) suggests ipsilateral hematoma.\n\n⚠️ Least reliable indicator — contrecoup injuries occur.',
                    colorVar: '--color-warning',
                };
            }
            if (trauma === 2) {
                return {
                    value: 'LEFT',
                    label: 'Drill LEFT — site of external trauma',
                    description: '**LEFT-sided burr hole**\n\nExternal trauma (scalp hematoma, fracture) suggests ipsilateral hematoma.\n\n⚠️ Least reliable indicator — contrecoup injuries occur.',
                    colorVar: '--color-warning',
                };
            }
        }
        return {
            value: '--',
            label: 'Insufficient data for side selection',
            description: '**Cannot determine side**\n\nNeed at least one of:\n• CT imaging (preferred)\n• Unilateral pupil dilation\n• Lateralized weakness\n• Lateralized external trauma\n\nWithout localizing signs, risk of wrong-side surgery is unacceptably high.',
            colorVar: '--color-text-muted',
        };
    },
};
export const BH_LANDMARK_GUIDE_CALCULATOR = {
    id: 'bh-landmark-guide',
    title: 'Burr Hole Landmarks',
    subtitle: 'Anatomical entry points',
    description: 'Quick reference for burr hole anatomical landmarks. Select the target location to see exact positioning.',
    fields: [
        {
            name: 'target',
            label: 'Target Location',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Temporal (most common for EDH)', points: 1 },
                { label: 'Frontal', points: 2 },
                { label: 'Parietal', points: 3 },
                { label: "Kocher's Point (ventriculostomy)", points: 4 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Stay ≥3 cm lateral to midline to avoid sagittal sinus. Avoid asterion (over transverse/sigmoid sinus).',
    citations: [
        'Roberts JR, Hedges JR. Clinical Procedures in Emergency Medicine. 7th ed. 2018.',
        'WikEM. Burr Hole. https://wikem.org/wiki/Burr_hole',
    ],
    computeResult: (values) => {
        const target = values['target'] || 0;
        if (target === 1) {
            return {
                value: 'TEMPORAL',
                label: '2 FB above & anterior to tragus',
                description: '**TEMPORAL Point** (Most Common for EDH)\n\n📍 **Location:**\n• 2 finger-breadths (3-4 cm) ABOVE the external auditory canal\n• 2 finger-breadths ANTERIOR to the tragus\n• ABOVE the zygomatic arch\n\n**Corresponds to:**\n• Pterion region\n• Middle meningeal artery territory\n• 75% of adult EDH occur here\n\n**Landmarks:**\n• Tragus → go up 2 FB → go forward 2 FB\n• Should be above the ear, anterior to it\n\n⚠️ **Danger:** Middle meningeal artery runs deep here — have bone wax ready',
                colorVar: '--color-decision-active',
            };
        }
        if (target === 2) {
            return {
                value: 'FRONTAL',
                label: '10 cm above eye, mid-pupillary line',
                description: '**FRONTAL Point**\n\n📍 **Location:**\n• 10 cm above the supraorbital ridge (eyebrow)\n• In the mid-pupillary line\n• ~3 cm lateral to midline\n\n**Access to:**\n• Frontal hematomas\n• Anterior convexity lesions\n\n**Landmarks:**\n• Patient looking straight ahead\n• Draw vertical line from pupil up\n• Measure 10 cm from eyebrow along this line\n\n⚠️ **Danger:** Stay ≥3 cm lateral to midline (sagittal sinus)',
                colorVar: '--color-decision-active',
            };
        }
        if (target === 3) {
            return {
                value: 'PARIETAL',
                label: '4 FB posterior & superior to EAC',
                description: '**PARIETAL Point**\n\n📍 **Location:**\n• 4 finger-breadths (6-8 cm) POSTERIOR to external auditory canal\n• 4 finger-breadths SUPERIOR to external auditory canal\n• Over the parietal eminence\n\n**Access to:**\n• Convexity lesions\n• Parietal hematomas\n\n**Landmarks:**\n• Find the parietal eminence (rounded prominence)\n• Burr hole centered over eminence\n\n⚠️ **Danger:** Avoid going too far posteriorly toward asterion',
                colorVar: '--color-decision-active',
            };
        }
        if (target === 4) {
            return {
                value: "KOCHER'S",
                label: '11 cm from glabella, 3 cm lateral',
                description: "**KOCHER'S Point** (Ventriculostomy Access)\n\n📍 **Location:**\n• 11 cm posterior to glabella (between eyebrows)\n• 3-4 cm lateral to midline\n• In line with ipsilateral medial canthus\n\n**Access to:**\n• Frontal horn of lateral ventricle\n• Used for EVD placement\n\n**Landmarks:**\n• Glabella → measure 11 cm posteriorly along midline\n• Then 3 cm lateral (same side as medial canthus line)\n\n**Note:** Primary use is ventriculostomy, not hematoma evacuation. Non-neurosurgeon EVD placement is beyond typical ED scope.",
                colorVar: '--color-decision-active',
            };
        }
        return {
            value: '--',
            label: 'Select target location',
            description: '**Available Landmarks:**\n\n• **Temporal** — 2 FB above & anterior to tragus (EDH)\n• **Frontal** — 10 cm above eye, mid-pupillary line\n• **Parietal** — 4 FB posterior & superior to EAC\n• **Kocher\'s** — 11 cm from glabella, 3 cm lateral (EVD)',
            colorVar: '--color-text-muted',
        };
    },
};
export const BH_PROCEDURE_CHECKLIST_CALCULATOR = {
    id: 'bh-procedure-checklist',
    title: 'Burr Hole Checklist',
    subtitle: 'Pre-procedure verification',
    description: 'Systematic checklist before proceeding with emergency burr hole craniostomy.',
    fields: [
        {
            name: 'indication',
            label: 'Indication confirmed?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes — patient will die without intervention', points: 1 },
            ],
        },
        {
            name: 'drill',
            label: 'Drill with clutch bit available?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No drill available', points: 0 },
                { label: 'Drill without clutch (higher risk)', points: 1 },
                { label: 'Yes — clutch drill available', points: 2 },
            ],
        },
        {
            name: 'airway',
            label: 'Airway secured?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes — intubated, sedated, paralyzed', points: 1 },
            ],
        },
        {
            name: 'osmotherapy',
            label: 'Osmotherapy given?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes — mannitol or HTS', points: 1 },
            ],
        },
        {
            name: 'side',
            label: 'Side determined?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No — uncertain', points: 0 },
                { label: 'Yes — based on CT or clinical signs', points: 1 },
            ],
        },
        {
            name: 'telemedicine',
            label: 'Neurosurgery consulted?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No — unavailable', points: 0 },
                { label: 'Yes — telemedicine guidance', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'All items should be addressed before proceeding. Telemedicine neurosurgical guidance is ideal when available.',
    citations: [
        'Roberts JR, Hedges JR. Clinical Procedures in Emergency Medicine. 7th ed. 2018.',
    ],
    computeResult: (values) => {
        const indication = values['indication'] || 0;
        const drill = values['drill'] || 0;
        const airway = values['airway'] || 0;
        const osmotherapy = values['osmotherapy'] || 0;
        const side = values['side'] || 0;
        const telemedicine = values['telemedicine'] || 0;
        const score = indication + (drill > 0 ? 1 : 0) + airway + osmotherapy + side;
        const total = 5;
        if (indication === 0) {
            return {
                value: 'HOLD',
                label: 'Indication not confirmed',
                description: '**DO NOT PROCEED**\n\nEmergency burr hole is a LAST RESORT procedure.\n\n**Required:**\n• CT-confirmed extra-axial hematoma\n• Herniation signs (pupil dilation, deteriorating GCS)\n• Neurosurgery unavailable within 2 hours\n• Patient will die without intervention\n\nIf these criteria are not met, focus on medical management and transport.',
                colorVar: '--color-danger',
            };
        }
        if (drill === 0) {
            return {
                value: 'HOLD',
                label: 'No drill available',
                description: '**Cannot proceed without drill**\n\nRequired equipment:\n• Manual (Hudson-Brace) or power drill\n• Preferably with clutch bit (auto-disengages at inner table)\n\n**Alternatives (case reports only):**\n• EZ-IO with 25mm needle (extremely limited)\n\nWithout proper equipment, focus on medical management and transport.',
                colorVar: '--color-danger',
            };
        }
        let checklist = '**PRE-PROCEDURE CHECKLIST:**\n\n';
        checklist += indication === 1 ? '✅' : '❌';
        checklist += ' Indication confirmed\n';
        checklist += drill === 2 ? '✅ Clutch drill available (preferred)\n' : drill === 1 ? '⚠️ Drill available (no clutch — higher risk)\n' : '❌ No drill\n';
        checklist += airway === 1 ? '✅' : '❌';
        checklist += ' Airway secured\n';
        checklist += osmotherapy === 1 ? '✅' : '❌';
        checklist += ' Osmotherapy given\n';
        checklist += side === 1 ? '✅' : '❌';
        checklist += ' Side determined\n';
        checklist += telemedicine === 1 ? '✅ Neurosurgery telemedicine connected\n' : '⚠️ No neurosurgery guidance available\n';
        if (score >= 4 && drill >= 1) {
            return {
                value: 'READY',
                label: `Checklist ${score}/${total} — ready to proceed`,
                description: checklist + '\n---\n\n**Ready to proceed with burr hole.**\n\nKey steps:\n1. Position patient (head elevated, rotated)\n2. Prep and drape\n3. Vertical incision to bone\n4. Drill perpendicular, steady pressure\n5. Evacuate hematoma\n6. Loose closure\n7. Transport immediately',
                colorVar: '--color-primary',
            };
        }
        return {
            value: 'INCOMPLETE',
            label: `Checklist ${score}/${total} — items missing`,
            description: checklist + '\n---\n\n**Address missing items before proceeding.**\n\nCritical items:\n• Indication must be clearly met\n• Drill must be available\n• Side must be determined\n\nOsmotherapy and airway should be addressed but should not delay a clearly dying patient.',
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// FACIAL PERIPHERAL NERVE BLOCK CALCULATORS (added 2026-06-20)
// -------------------------------------------------------------------
// 1) Maximum safe local-anesthetic dose (weight-based, by agent ± epinephrine)
export const FNB_LA_MAX_DOSE_CALCULATOR = {
    id: 'fnb-la-max-dose',
    title: 'Max Local Anesthetic Dose',
    subtitle: 'Weight-based max for facial blocks',
    description: 'Calculates the local-anesthetic dose ceiling for facial nerve blocks and how many mL that allows at the chosen concentration. Facial blocks use small volumes, but verify whenever combining a block with wound infiltration. Maxima per Roberts & Hedges / ASRA.',
    fields: [
        {
            name: 'weight',
            label: 'Patient Weight',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'kg',
            description: 'Use lean/ideal body weight in obese patients',
        },
        {
            name: 'agent',
            label: 'Agent',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            description: 'Select the anesthetic and epinephrine formulation',
            selectOptions: [
                { label: 'Lidocaine (plain) — 4.5 mg/kg, max 300 mg', points: 45 },
                { label: 'Lidocaine WITH epinephrine — 7 mg/kg, max 500 mg', points: 70 },
                { label: 'Bupivacaine (plain) — 2.5 mg/kg, max 175 mg', points: 25 },
                { label: 'Bupivacaine WITH epinephrine — 3 mg/kg, max 225 mg', points: 30 },
            ],
        },
        {
            name: 'conc',
            label: 'Anesthetic strength (%)',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            description: 'mg per mL (e.g., 1% = 10 mg/mL)',
            selectOptions: [
                { label: '0.25% (2.5 mg/mL)', points: 25 },
                { label: '0.5% (5 mg/mL)', points: 50 },
                { label: '1% (10 mg/mL)', points: 100 },
                { label: '2% (20 mg/mL)', points: 200 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Dose ceiling, not a target. Count all local anesthetic already given; mixed agents share an additive limit. 1 mL = 1 cc. Volume ceilings rounded down. Use the smallest effective volume. Aspirate before every injection; the face is densely vascular.',
    citations: [
        'Roberts JR, Custalow CB, Thomsen TW, eds. Roberts and Hedges\u2019 Clinical Procedures in Emergency Medicine and Acute Care. 8th ed. Elsevier; 2023. Ch. 30, Local and Topical Anesthesia.',
        'Neal JM, et al. ASRA Practice Advisory on Local Anesthetic Systemic Toxicity. Reg Anesth Pain Med. 2018;43(2):113-123.',
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        const mgPerKg = (values['agent'] || 0) / 10; // 45→4.5, 70→7, 25→2.5, 30→3
        const mgPerMl = (values['conc'] || 0) / 10; // 25→2.5, 50→5, 100→10, 200→20
        if (![weight, mgPerKg, mgPerMl].every(Number.isFinite) || weight <= 0 || mgPerKg <= 0 || mgPerMl <= 0) {
            return {
                value: '--',
                label: 'Enter values',
                description: 'Enter weight, agent, and concentration to calculate the maximum dose.',
                colorVar: '--color-text-muted',
            };
        }
        const validStrengths = { 45: [50, 100, 200], 70: [50, 100, 200], 25: [25, 50], 30: [25, 50] };
        if (!validStrengths[values.agent]?.includes(values.conc))
            return { value: '--', label: 'Confirm agent and strength', description: 'Choose a listed strength matching the selected injectable anesthetic on the vial.', colorVar: '--color-warning' };
        const capMg = laCapMg(values['agent'] || 0);
        const capped = weight * mgPerKg > capMg;
        const maxMg = Math.min(weight * mgPerKg, capMg);
        const maxMl = floorVolume(maxMg / mgPerMl);
        return {
            value: `${maxMl} mL (cc)`,
            label: 'Maximum volume ceiling, not a target',
            description: `**MAX DOSE:** **${maxMg} mg** (${capped ? `adult cap; ${weight} kg × ${mgPerKg} mg/kg would be ${Math.round(weight * mgPerKg)} mg` : `${weight} kg × ${mgPerKg} mg/kg`})\n\n**MAX VOLUME at this concentration:** **${maxMl} mL** (${maxMg} mg ÷ ${mgPerMl} mg/mL)\n\n**REMEMBER:** Facial blocks need only 1–3 mL each; ear ring blocks ~6–8 mL. Use the smallest effective volume and ASPIRATE before every injection.`,
            colorVar: '--color-primary',
        };
    },
};
// 3) LAST rescue — 20% lipid emulsion dosing
export const FNB_LAST_LIPID_CALCULATOR = {
    id: 'fnb-last-lipid',
    title: 'LAST — Lipid Emulsion Dose',
    subtitle: '20% intralipid rescue',
    description: 'Calculates the 20% lipid-emulsion (Intralipid) regimen for local-anesthetic systemic toxicity: initial bolus, continuous infusion rate, and the recommended upper dosing limit. Use the moment LAST is suspected during or after a block.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg', description: 'Use actual body weight, capped at 70 kg per ASRA' },
    ],
    results: [],
    thresholdNote: 'Concurrently: stop injecting, call for help, manage airway/100% O2, treat seizures with benzodiazepine, avoid propofol in cardiovascular collapse. ACLS with reduced epinephrine boluses (\u22641 mcg/kg).',
    citations: [
        'Neal JM, et al. ASRA Practice Advisory on Local Anesthetic Systemic Toxicity. Reg Anesth Pain Med. 2018;43(2):113-123.',
        'Weinberg GL. Lipid emulsion infusion: resuscitation for local anesthetic and other drug overdose. Anesthesiology. 2012;117(1):180-187.',
    ],
    computeResult: (values) => {
        const rawWeight = values['weight'] || 0;
        if (rawWeight <= 0) {
            return {
                value: '--',
                label: 'Enter weight',
                description: 'Enter patient weight to calculate the 20% lipid emulsion regimen.',
                colorVar: '--color-text-muted',
            };
        }
        const weight = Math.min(rawWeight, 70); // ASRA caps dosing weight at 70 kg
        const bolusMl = Math.round(1.5 * weight * 10) / 10; // 1.5 mL/kg
        const infRateMlMin = Math.round(0.25 * weight * 10) / 10; // 0.25 mL/kg/min
        const maxMl = Math.round(12 * weight); // ~12 mL/kg upper limit
        const capNote = rawWeight > 70 ? ` (capped at 70 kg; actual ${rawWeight} kg)` : '';
        return {
            value: `${bolusMl} mL bolus`,
            label: '20% Lipid Emulsion',
            description: `**BOLUS:** **${bolusMl} mL** of 20% lipid emulsion IV over ~1 min (1.5 mL/kg${capNote})\n\n**INFUSION:** **${infRateMlMin} mL/min** (0.25 mL/kg/min); double to ${Math.round(infRateMlMin * 2 * 10) / 10} mL/min if BP stays low\n\n**REPEAT BOLUS:** may repeat 1–2× for persistent collapse\n\n**UPPER LIMIT:** ~**${maxMl} mL** (12 mL/kg) over the first 30 min\n\n**ALSO:** stop LA, 100% O2, treat seizures, ACLS with reduced epinephrine (\u22641 mcg/kg), avoid propofol if unstable.`,
            colorVar: '--color-danger',
        };
    },
};
// 5) Region → recommended block selector (nerve + foramen/landmark)
export const FNB_BLOCK_SELECTOR_CALCULATOR = {
    id: 'fnb-block-selector',
    title: 'Block Selector',
    subtitle: 'Region → nerve + landmark',
    description: 'Pick the facial region of the wound and get the target nerve, the block to perform, and the surface landmark — a fast bedside cross-reference for the full consult.',
    fields: [
        {
            name: 'region',
            label: 'Wound / Procedure Region',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Forehead / anterior scalp', points: 1 },
                { label: 'Medial canthus / nose bridge', points: 2 },
                { label: 'Lower eyelid / cheek / upper lip', points: 3 },
                { label: 'Nasal tip / ala', points: 4 },
                { label: 'Lower lip / chin', points: 5 },
                { label: 'Mandibular teeth / hemi-lower-lip', points: 6 },
                { label: 'Temple / anterior ear', points: 7 },
                { label: 'External ear (auricle)', points: 8 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Foramina (supraorbital, infraorbital, mental) all line up vertically at the mid-pupillary line. Inject ADJACENT to, never INTO, the foramen.',
    citations: [
        'Roberts JR, et al. Roberts and Hedges\u2019 Clinical Procedures. 8th ed. Elsevier; 2023. Ch. 64, Regional Nerve Blocks of the Head and Neck.',
    ],
    computeResult: (values) => {
        const r = values['region'] || 0;
        if (r <= 0) {
            return { value: '--', label: 'Select a region', description: 'Choose the wound region to see the target nerve and landmark.', colorVar: '--color-text-muted' };
        }
        const map = {
            1: { block: 'Supraorbital + supratrochlear', nerve: 'V1 (ophthalmic)', landmark: 'Supraorbital notch at mid-pupillary line on the brow ridge; supratrochlear ~1 cm medial.' },
            2: { block: 'Infratrochlear', nerve: 'V1 (ophthalmic)', landmark: 'Superomedial orbital angle, just above the medial canthus; aim away from the globe.' },
            3: { block: 'Infraorbital', nerve: 'V2 (maxillary)', landmark: 'Infraorbital foramen ~1 cm below the orbital rim at mid-pupillary line; intraoral via gingivobuccal sulcus.' },
            4: { block: 'External nasal branch ± bilateral infraorbital', nerve: 'V1 + V2', landmark: 'Nasal bone–upper-lateral-cartilage junction (external nasal branch); add infraorbital for the ala. Small volumes.' },
            5: { block: 'Mental', nerve: 'V3 (mandibular)', landmark: 'Mental foramen below the 2nd premolar at mid-pupillary line; intraoral via sulcus. Bilateral for midline.' },
            6: { block: 'Inferior alveolar', nerve: 'V3 (mandibular)', landmark: 'Mandibular foramen via the coronoid notch; contact bone, withdraw 1 mm, aspirate (vascular).' },
            7: { block: 'Auriculotemporal', nerve: 'V3 (mandibular)', landmark: 'Anterior to the tragus, posterior to the superficial temporal artery pulse; aspirate (artery!).' },
            8: { block: 'Ear ring block', nerve: 'Auriculotemporal + great auricular (± lesser occipital)', landmark: 'Subcutaneous ring from superior + inferior entries, anterior + posterior passes. Concha/canal = Arnold/vagus — infiltrate separately.' },
        };
        const m = map[r];
        return {
            value: m.block,
            label: m.nerve,
            description: `**BLOCK:** **${m.block}**\n\n**TARGET NERVE:** ${m.nerve}\n\n**LANDMARK:** ${m.landmark}`,
            colorVar: '--color-primary',
        };
    },
};
// ============================================================
// Dental / Intraoral Nerve Blocks (added 2026-06-20)
// ============================================================
// 1) Max LA dose by cartridge — dental cartridges are 1.8 mL
export const DNB_LA_MAX_DOSE_CALCULATOR = {
    id: 'dnb-la-max-dose',
    title: 'Max LA Dose (Cartridges)',
    subtitle: 'Weight-based max → # of dental cartridges',
    description: 'Calculates the local-anesthetic dose ceiling for intraoral dental blocks and converts it to how many 1.8 mL dental cartridges that allows at the chosen concentration. This calculator assumes 1.8 mL cartridges; verify the product volume before interpreting the cartridge count. Maxima per Roberts & Hedges / Malamed / ASRA.',
    fields: [
        {
            name: 'weight',
            label: 'Patient Weight',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'kg',
            description: 'Use lean/ideal body weight in obese patients; adult dental calculator',
        },
        {
            name: 'agent',
            label: 'Agent',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            description: 'Select the anesthetic and epinephrine formulation',
            selectOptions: [
                { label: 'Lidocaine 2% with epi — 7 mg/kg, max 500 mg', points: 70 },
                { label: 'Lidocaine 2% plain — 4.5 mg/kg, max 300 mg', points: 45 },
                { label: 'Articaine 4% with epi — 7 mg/kg, max 500 mg', points: 71 },
                { label: 'Bupivacaine 0.5% with epi — 3 mg/kg, dental cap 90 mg', points: 30 },
            ],
        },
        {
            name: 'conc',
            label: 'Anesthetic strength (%)',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            description: 'mg per mL (2% = 20 mg/mL)',
            selectOptions: [
                { label: '0.5% (5 mg/mL) — bupivacaine', points: 50 },
                { label: '2% (20 mg/mL) — lidocaine', points: 200 },
                { label: '4% (40 mg/mL) — articaine', points: 400 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Dose ceiling, not a target. Count all local anesthetic already given; mixed agents share an additive limit. 1 mL = 1 cc. Volume ceilings rounded down. Use the smallest effective volume. Adult dental use. Bupivacaine: 90 mg per dental sitting; not recommended under age 12. Confirm cartridge volume; this calculator assumes 1.8 mL. Aspirate before every injection; double-aspirate for the inferior alveolar block.',
    citations: [
        'DailyMed. Bupivacaine HCl injection: Use in Dentistry. 0.5% with epinephrine; total dose ordinarily not over 90 mg per sitting in healthy adults. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e391f807-7699-6d82-e053-2a95a90ab641',
        'Malamed SF. Handbook of Local Anesthesia. 7th ed. Elsevier; 2020. Maximum recommended doses.',
        'Roberts JR, et al. Roberts and Hedges\u2019 Clinical Procedures. 8th ed. Elsevier; 2023. Ch. 30.',
        'Neal JM, et al. ASRA Practice Advisory on LAST. Reg Anesth Pain Med. 2018;43(2):113-123.',
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        const mgPerKg = (values['agent'] === 71 ? 70 : (values['agent'] || 0)) / 10; // 70→7, 45→4.5, 30→3
        const mgPerMl = (values['conc'] || 0) / 10; // 50→5, 200→20, 400→40
        if (![weight, mgPerKg, mgPerMl].every(Number.isFinite) || weight <= 0 || mgPerKg <= 0 || mgPerMl <= 0) {
            return {
                value: '--',
                label: 'Enter values',
                description: 'Enter weight, agent, and concentration to calculate the maximum dose and cartridge count.',
                colorVar: '--color-text-muted',
            };
        }
        const validStrengths = { 45: [200], 70: [200], 71: [400], 30: [50] };
        if (!validStrengths[values.agent]?.includes(values.conc))
            return { value: '--', label: 'Confirm agent and strength', description: 'Choose a listed strength matching the selected injectable anesthetic on the vial.', colorVar: '--color-warning' };
        const capMg = values['agent'] === 30 ? 90 : laCapMg(values['agent'] === 71 ? 70 : (values['agent'] || 0));
        const capped = weight * mgPerKg > capMg;
        const maxMg = Math.min(weight * mgPerKg, capMg);
        const maxMl = floorVolume(maxMg / mgPerMl);
        const cartridges = Math.floor(maxMl / 1.8);
        return {
            value: `${maxMl} mL (cc)`,
            label: 'Maximum volume ceiling, not a target',
            description: `**MAX DOSE:** **${maxMg} mg** (${capped ? `adult cap; ${weight} kg × ${mgPerKg} mg/kg would be ${Math.round(weight * mgPerKg)} mg` : `${weight} kg × ${mgPerKg} mg/kg`})\n\n**MAX VOLUME at this concentration:** **${maxMl} mL** (${maxMg} mg ÷ ${mgPerMl} mg/mL)\n\n**MAX DENTAL CARTRIDGES (1.8 mL each):** **${cartridges}**\n\n**REMEMBER:** Each intraoral block uses only ~0.3–1.8 mL. Use the smallest effective volume, track cartridge count, and ASPIRATE before every injection.`,
            colorVar: '--color-primary',
        };
    },
};
// 2) Running LA volume tracker (by cartridges given)
export const DNB_VOLUME_TRACKER_CALCULATOR = {
    id: 'dnb-volume-tracker',
    title: 'LA Cartridge / Toxicity Tracker',
    subtitle: 'Cartridges given vs maximum',
    description: 'Tracks total local-anesthetic given across multiple intraoral blocks (in 1.8 mL cartridges) and reports the fraction of the patient\u2019s maximum already used. Use when doing several blocks in one session.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg' },
        {
            name: 'agent',
            label: 'Agent',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Lidocaine 2% with epi — 7 mg/kg, max 500 mg', points: 70 },
                { label: 'Lidocaine 2% plain — 4.5 mg/kg, max 300 mg', points: 45 },
                { label: 'Articaine 4% with epi — 7 mg/kg, max 500 mg', points: 71 },
                { label: 'Bupivacaine 0.5% with epi — 3 mg/kg, dental cap 90 mg', points: 30 },
            ],
        },
        {
            name: 'conc',
            label: 'Anesthetic strength (%)',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '0.5% (5 mg/mL)', points: 50 },
                { label: '2% (20 mg/mL)', points: 200 },
                { label: '4% (40 mg/mL)', points: 400 },
            ],
        },
        { name: 'cartridges', label: 'Cartridges Given So Far', type: 'number', points: 0, valueIsPoints: true, unit: 'cartridges', description: 'Number of 1.8 mL cartridges used at this concentration' },
    ],
    results: [],
    thresholdNote: 'Ceiling, not a target. 1 mL = 1 cc. Count all local anesthetics; mixed agents share an additive limit. Volume ceilings rounded down. Adult dental use; bupivacaine cap 90 mg per sitting, not recommended under age 12. Confirm the assumed 1.8 mL cartridge. Stay well under 100% of max. Suspected LAST → stop, O2, treat seizures, 20% lipid emulsion 1.5 mL/kg.',
    citations: [
        'DailyMed. Bupivacaine HCl injection: Use in Dentistry. 0.5% with epinephrine; total dose ordinarily not over 90 mg per sitting in healthy adults. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e391f807-7699-6d82-e053-2a95a90ab641',
        'Malamed SF. Handbook of Local Anesthesia. 7th ed. Elsevier; 2020.',
        'Neal JM, et al. ASRA Practice Advisory on LAST. Reg Anesth Pain Med. 2018;43(2):113-123.',
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        const mgPerKg = (values['agent'] === 71 ? 70 : (values['agent'] || 0)) / 10;
        const mgPerMl = (values['conc'] || 0) / 10;
        const cartridges = values['cartridges'] || 0;
        if (![weight, mgPerKg, mgPerMl].every(Number.isFinite) || weight <= 0 || mgPerKg <= 0 || mgPerMl <= 0 || !Number.isFinite(cartridges) || cartridges <= 0) {
            return {
                value: '--',
                label: 'Enter values',
                description: 'Enter weight, agent, concentration, and cartridges given to compute the running total.',
                colorVar: '--color-text-muted',
            };
        }
        const validStrengths = { 45: [200], 70: [200], 71: [400], 30: [50] };
        if (!validStrengths[values.agent]?.includes(values.conc))
            return { value: '--', label: 'Confirm agent and strength', description: 'Choose a listed strength matching the selected injectable anesthetic on the vial.', colorVar: '--color-warning' };
        const capMg = values['agent'] === 30 ? 90 : laCapMg(values['agent'] === 71 ? 70 : (values['agent'] || 0));
        const capped = weight * mgPerKg > capMg;
        const maxMg = Math.min(weight * mgPerKg, capMg);
        const givenMg = cartridges * 1.8 * mgPerMl;
        const pct = Math.round((givenMg / maxMg) * 100);
        let label;
        let colorVar;
        if (pct < 50) {
            label = 'Well Within Limit';
            colorVar = '--color-primary';
        }
        else if (pct < 80) {
            label = 'Approaching Limit';
            colorVar = '--color-warning';
        }
        else if (givenMg < maxMg) {
            label = 'Near ceiling: reassess';
            colorVar = '--color-danger';
        }
        else {
            label = 'At / Over Limit: STOP';
            colorVar = '--color-danger';
        }
        return {
            value: `${pct}% of max`,
            label,
            description: `**GIVEN:** ${Math.round(givenMg)} mg (${cartridges} cartridges × 1.8 mL × ${mgPerMl} mg/mL)\n\n**MAXIMUM:** ${Math.round(maxMg)} mg (${capped ? 'adult cap' : `${weight} kg × ${mgPerKg} mg/kg`})\n\n**REMAINING CEILING:** ${floorVolume(Math.max(0, maxMg - givenMg) / mgPerMl)} mL (cc) = ${Math.max(0, maxMg - givenMg)} mg (~${Math.max(0, Math.floor((maxMg - givenMg) / (1.8 * mgPerMl)))} more cartridges)\n\n${givenMg >= maxMg ? '**WARNING:** At or over the maximum: stop injecting; watch for LAST.' : 'Continue to aspirate before every injection and use the smallest effective volume.'}`,
            colorVar,
        };
    },
};
// 3) LAST rescue — 20% lipid emulsion dosing (shared regimen)
export const DNB_LAST_LIPID_CALCULATOR = {
    id: 'dnb-last-lipid',
    title: 'LAST — Lipid Emulsion Dose',
    subtitle: '20% intralipid rescue',
    description: 'Calculates the 20% lipid-emulsion (Intralipid) regimen for local-anesthetic systemic toxicity: initial bolus, continuous infusion rate, and the recommended upper dosing limit. Use the moment LAST is suspected during or after an intraoral block.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg', description: 'Use actual body weight, capped at 70 kg per ASRA' },
    ],
    results: [],
    thresholdNote: 'Concurrently: stop injecting, call for help, manage airway/100% O2, treat seizures with benzodiazepine, avoid propofol in cardiovascular collapse. ACLS with reduced epinephrine boluses (\u22641 mcg/kg).',
    citations: [
        'Neal JM, et al. ASRA Practice Advisory on Local Anesthetic Systemic Toxicity. Reg Anesth Pain Med. 2018;43(2):113-123.',
        'Weinberg GL. Lipid emulsion infusion: resuscitation for local anesthetic and other drug overdose. Anesthesiology. 2012;117(1):180-187.',
    ],
    computeResult: (values) => {
        const rawWeight = values['weight'] || 0;
        if (rawWeight <= 0) {
            return {
                value: '--',
                label: 'Enter weight',
                description: 'Enter patient weight to calculate the 20% lipid emulsion regimen.',
                colorVar: '--color-text-muted',
            };
        }
        const weight = Math.min(rawWeight, 70); // ASRA caps dosing weight at 70 kg
        const bolusMl = Math.round(1.5 * weight * 10) / 10; // 1.5 mL/kg
        const infRateMlMin = Math.round(0.25 * weight * 10) / 10; // 0.25 mL/kg/min
        const maxMl = Math.round(12 * weight); // ~12 mL/kg upper limit
        const capNote = rawWeight > 70 ? ` (capped at 70 kg; actual ${rawWeight} kg)` : '';
        return {
            value: `${bolusMl} mL bolus`,
            label: '20% Lipid Emulsion',
            description: `**BOLUS:** **${bolusMl} mL** of 20% lipid emulsion IV over ~1 min (1.5 mL/kg${capNote})\n\n**INFUSION:** **${infRateMlMin} mL/min** (0.25 mL/kg/min); double to ${Math.round(infRateMlMin * 2 * 10) / 10} mL/min if BP stays low\n\n**REPEAT BOLUS:** may repeat 1–2× for persistent collapse\n\n**UPPER LIMIT:** ~**${maxMl} mL** (12 mL/kg) over the first 30 min\n\n**ALSO:** stop LA, 100% O2, treat seizures, ACLS with reduced epinephrine (\u22641 mcg/kg), avoid propofol if unstable.`,
            colorVar: '--color-danger',
        };
    },
};
// 5) Tooth / region → recommended block selector (nerve + landmark)
export const DNB_BLOCK_SELECTOR_CALCULATOR = {
    id: 'dnb-block-selector',
    title: 'Block Selector',
    subtitle: 'Tooth / region → nerve + landmark',
    description: 'Pick the tooth or intraoral region and get the target nerve, the block to perform, and the surface landmark — a fast bedside cross-reference for the full dental-block consult.',
    fields: [
        {
            name: 'region',
            label: 'Tooth / Region',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Single maxillary tooth (any)', points: 1 },
                { label: 'Maxillary incisors / canine', points: 2 },
                { label: 'Maxillary premolars', points: 3 },
                { label: 'Maxillary molars', points: 4 },
                { label: 'Posterior hard palate', points: 5 },
                { label: 'Anterior hard palate', points: 6 },
                { label: 'Any mandibular tooth (quadrant)', points: 7 },
                { label: 'Mandibular premolars-to-midline / lower lip', points: 8 },
                { label: 'Buccal gingiva of mandibular molars', points: 9 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Maxillary teeth respond to infiltration/superior-alveolar blocks (porous bone); mandibular teeth need the inferior alveolar block (dense bone). Inject ADJACENT to, never INTO, the foramen.',
    citations: [
        'Roberts JR, et al. Roberts and Hedges\u2019 Clinical Procedures. 8th ed. Elsevier; 2023. Ch. 64.',
        'Malamed SF. Handbook of Local Anesthesia. 7th ed. Elsevier; 2020.',
    ],
    computeResult: (values) => {
        const r = values['region'] || 0;
        if (r <= 0) {
            return { value: '--', label: 'Select a tooth/region', description: 'Choose the tooth or region to see the target nerve and landmark.', colorVar: '--color-text-muted' };
        }
        const map = {
            1: { block: 'Supraperiosteal (local) infiltration', nerve: 'Terminal V2 (maxillary) apical branches', landmark: 'Mucobuccal fold at the root apex of the target tooth, bevel to bone, ~1–1.8 mL. Buccal only (not palate).' },
            2: { block: 'Anterior superior alveolar / infraorbital', nerve: 'V2 — ASA branch of infraorbital', landmark: 'Infraorbital foramen ~1 cm below the rim at mid-pupillary line; intraoral via 1st-premolar sulcus, finger over foramen, 1.5–3 mL.' },
            3: { block: 'Middle superior alveolar (MSA)', nerve: 'V2 — MSA (absent in 30–50%, use ASA)', landmark: 'Mucobuccal fold above the 2nd premolar apex, ~0.9–1.8 mL.' },
            4: { block: 'Posterior superior alveolar (PSA)', nerve: 'V2 — PSA', landmark: 'Above the 2nd molar; advance up/in/back ~16 mm along the tuberosity. Aspirate — pterygoid plexus hematoma risk.' },
            5: { block: 'Greater (anterior) palatine', nerve: 'V2 — greater palatine', landmark: 'Greater palatine foramen ~1 cm medial to the 2nd/3rd molar gingiva. Pressure first, 0.3–0.5 mL only.' },
            6: { block: 'Nasopalatine', nerve: 'V2 — nasopalatine', landmark: 'Incisive foramen under the incisive papilla behind the central incisors; approach lateral to papilla, 0.3–0.5 mL.' },
            7: { block: 'Inferior alveolar (IANB) ± lingual', nerve: 'V3 — inferior alveolar + lingual', landmark: 'Coronoid notch, barrel over contralateral premolars, contact bone ~20–25 mm, withdraw 1 mm, double-aspirate, 1.5 mL + 0.5 mL for lingual.' },
            8: { block: 'Mental (± incisive)', nerve: 'V3 — mental / incisive', landmark: 'Mental foramen below the 1st/2nd premolars at mid-pupillary line; ~1–1.8 mL; pressure over foramen for incisive (pulpal). Bilateral for midline lip.' },
            9: { block: '(Long) buccal', nerve: 'V3 — buccal (long buccal)', landmark: 'Submucosa distal/buccal to the last mandibular molar at the occlusal plane, ~0.3 mL. Adjunct to IANB.' },
        };
        const m = map[r];
        return {
            value: m.block,
            label: m.nerve,
            description: `**BLOCK:** **${m.block}**\n\n**TARGET NERVE:** ${m.nerve}\n\n**LANDMARK:** ${m.landmark}`,
            colorVar: '--color-primary',
        };
    },
};
