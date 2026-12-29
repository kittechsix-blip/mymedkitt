// -------------------------------------------------------------------
// BAS (Bronchiolitis Assessment Score) Calculator Definition
// -------------------------------------------------------------------
export const BAS_CALCULATOR = {
    id: 'bas',
    title: 'BAS',
    subtitle: 'Bronchiolitis Assessment Score',
    description: 'The BAS is a 6-variable clinical assessment tool used to quantify bronchiolitis severity in pediatric patients. Score ranges from 0 (mild) to 12 (severe). Guides respiratory support escalation, weaning decisions, and disposition.',
    fields: [
        {
            name: 'respiratory-rate',
            label: 'Respiratory Rate (age-adjusted)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<2 mos: <50 \u00B7 2-12 mos: <40 \u00B7 >1 yr: <30', points: 0 },
                { label: '<2 mos: 50-60 \u00B7 2-12 mos: 40-50 \u00B7 >1 yr: 30-40', points: 1 },
                { label: '<2 mos: >60 \u00B7 2-12 mos: >50 \u00B7 >1 yr: >40', points: 2 },
            ],
        },
        {
            name: 'fio2-spo2',
            label: 'FiO\u2082 AND O\u2082 Sat',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'FiO\u2082 \u226424% AND SpO\u2082 >90%', points: 0 },
                { label: 'FiO\u2082 25-39% AND SpO\u2082 >90%', points: 1 },
                { label: 'FiO\u2082 \u226540% AND SpO\u2082 >90%', points: 2 },
            ],
        },
        {
            name: 'breath-sounds',
            label: 'Breath Sounds',
            type: 'select',
            points: 0,
            description: 'Crackles don\u2019t change score',
            selectOptions: [
                { label: 'Good air movement, few crackles, few wheezes', points: 0 },
                { label: 'Decreased air movement, I-E wheezes, or crackles', points: 1 },
                { label: 'Diminished or absent breath sounds, severe wheezing, prolonged expiratory phase', points: 2 },
            ],
        },
        {
            name: 'work-of-breathing',
            label: 'Work of Breathing',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None to mild subcostal retractions, abdominal breathing', points: 0 },
                { label: 'Moderate retractions, nasal flaring', points: 1 },
                { label: 'Severe retractions, nasal flaring, grunting, head bobbing', points: 2 },
            ],
        },
        {
            name: 'mental-status',
            label: 'Mental Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal to mildly irritable', points: 0 },
                { label: 'Agitated, restless', points: 1 },
                { label: 'Lethargic', points: 2 },
            ],
        },
        {
            name: 'color',
            label: 'Color',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal', points: 0 },
                { label: 'Pale', points: 1 },
                { label: 'Cyanotic', points: 2 },
            ],
        },
    ],
    results: [
        { min: -Infinity, max: 4, label: 'Mild', risk: 'Mild', mortality: 'Weanable. Consider discharge if feeding and hydrating well.', colorVar: '--color-primary' },
        { min: 4, max: 9, label: 'Moderate', risk: 'Moderate', mortality: 'Maintain current support. Supplemental O\u2082 or HFNC may be needed.', colorVar: '--color-warning' },
        { min: 9, max: Infinity, label: 'Severe', risk: 'Severe', mortality: 'Increase support. Contact primary team. Consider critical care consult.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Mild (0-3): Weanable. Moderate (4-8): Maintain. Severe (9-12): Increase support. Reassess Q15min on HFNC initiation, Q4h on maintenance.',
    citations: [
        'Dell Children\u2019s Medical Center EBOC. Bronchiolitis Clinical Pathway. Rev Oct 2019.',
        'Dell Children\u2019s Medical Center EBOC. HFNC Initiation, Maintenance, and Weaning Pathway. Rev Nov 2021.',
    ],
};
// -------------------------------------------------------------------
// CRP Trend Tracker (Peds Osteomyelitis)
// -------------------------------------------------------------------
export const CRP_TREND_CALCULATOR = {
    id: 'crp-trend',
    title: 'CRP Trend Tracker',
    subtitle: 'Osteomyelitis Treatment Response',
    description: 'Track CRP over treatment course. Expected 50% decline by day 3-4. Failure to decline suggests treatment failure, abscess, or resistant organism.',
    fields: [
        { name: 'day0', label: 'Day 0 (Baseline)', type: 'number', points: 0, unit: 'mg/L', description: 'CRP at diagnosis' },
        { name: 'day2', label: 'Day 2', type: 'number', points: 0, unit: 'mg/L', description: 'CRP after 48h antibiotics' },
        { name: 'day4', label: 'Day 3-4', type: 'number', points: 0, unit: 'mg/L', description: 'CRP at day 3-4' },
    ],
    results: [],
    thresholdNote: 'Expected: 50% decline by day 3-4. CRP <20 mg/L often required for IV-to-oral transition.',
    citations: [
        'Peltola H, et al. Prospective, randomized trial of 10 days versus 30 days of antimicrobial treatment for childhood osteomyelitis. Clin Infect Dis. 2010;50(9):1201-1210.',
        'PIDS/IDSA Guidelines for Pediatric Osteomyelitis. J Pediatric Infect Dis Soc. 2021.',
    ],
    computeResult: (values) => {
        const day0 = values['day0'] || 0;
        const day2 = values['day2'];
        const day4 = values['day4'];
        if (day0 === 0) {
            return { value: '--', label: 'Enter Baseline', description: 'Enter Day 0 CRP to track trend', colorVar: '--color-text-muted' };
        }
        const currentVal = day4 !== undefined ? day4 : (day2 !== undefined ? day2 : day0);
        const percentDecline = day0 > 0 ? Math.round(((day0 - currentVal) / day0) * 100) : 0;
        const dayLabel = day4 !== undefined ? 'Day 3-4' : (day2 !== undefined ? 'Day 2' : 'Baseline');
        if (percentDecline >= 50) {
            return { value: `↓${percentDecline}%`, label: 'Good Response', description: `CRP declined ${percentDecline}% by ${dayLabel}. On track for treatment success. Consider IV-to-oral transition if clinically stable.`, colorVar: '--color-primary' };
        }
        else if (percentDecline >= 25) {
            return { value: `↓${percentDecline}%`, label: 'Slow Response', description: `CRP declined ${percentDecline}% by ${dayLabel}. Slower than expected. Continue current therapy, consider imaging for abscess.`, colorVar: '--color-warning' };
        }
        else if (percentDecline > 0) {
            return { value: `↓${percentDecline}%`, label: 'Poor Response', description: `CRP declined only ${percentDecline}% by ${dayLabel}. Consider: abscess needing drainage, resistant organism, wrong diagnosis.`, colorVar: '--color-danger' };
        }
        else {
            return { value: `↑${Math.abs(percentDecline)}%`, label: 'Rising CRP', description: `CRP increased ${Math.abs(percentDecline)}% by ${dayLabel}. Treatment failure. Reassess: broaden antibiotics, imaging for abscess, surgical consultation.`, colorVar: '--color-danger' };
        }
    },
};
// -------------------------------------------------------------------
// IV-to-Oral Transition Criteria (Peds Osteomyelitis)
// -------------------------------------------------------------------
export const IV_ORAL_TRANSITION_CALCULATOR = {
    id: 'iv-oral-transition',
    title: 'IV-to-Oral Transition',
    subtitle: 'Osteomyelitis Step-Down',
    description: 'Checklist for transitioning from IV to oral antibiotics in pediatric osteomyelitis. All criteria should be met.',
    fields: [
        { name: 'afebrile', label: 'Afebrile ≥24-48h', type: 'toggle', points: 1, description: 'No fever for at least 24-48 hours' },
        { name: 'pain', label: 'Pain improving', type: 'toggle', points: 1, description: 'Decreased pain, improved function' },
        { name: 'crp', label: 'CRP declining (≥50% or <20)', type: 'toggle', points: 1, description: 'CRP down by half or below 20 mg/L' },
        { name: 'oral', label: 'Tolerating oral intake', type: 'toggle', points: 1, description: 'Can take oral medications reliably' },
        { name: 'organism', label: 'Organism identified or empiric OK', type: 'toggle', points: 1, description: 'Culture/PCR result, or empiric coverage adequate' },
    ],
    results: [
        { min: 5, max: Infinity, label: 'Ready', risk: 'All Criteria Met', mortality: 'May transition to oral antibiotics. Total duration: 3-4 weeks.', colorVar: '--color-primary' },
        { min: 4, max: 5, label: 'Almost Ready', risk: '4/5 Criteria Met', mortality: 'Close to transition. Address missing criterion.', colorVar: '--color-warning' },
        { min: 0, max: 4, label: 'Not Ready', risk: '<4 Criteria Met', mortality: 'Continue IV therapy. Reassess daily.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Minimum IV duration: 2-4 days (shorter with good response). Total treatment: 3-4 weeks.',
    citations: [
        'Peltola H, et al. Prospective, randomized trial of 10 days versus 30 days of antimicrobial treatment for childhood osteomyelitis. Clin Infect Dis. 2010;50(9):1201-1210.',
        'McNeil JC, et al. Acute hematogenous osteomyelitis in children. Infect Dis Clin North Am. 2017;31(4):779-794.',
    ],
};
// -------------------------------------------------------------------
// Pediatric Submersion — Szpilman Severity Classification
// -------------------------------------------------------------------
export const PEDS_SUBMERSION_SEVERITY_CALCULATOR = {
    id: 'peds-submersion-severity',
    title: 'Szpilman Classification',
    subtitle: 'Drowning Severity Grading',
    description: 'The Szpilman classification grades drowning severity based on initial presentation. Validated in 46,080 rescues with excellent discrimination for mortality (AUC 0.989).',
    fields: [
        {
            name: 'grade',
            label: 'Initial Presentation',
            type: 'select',
            points: 0,
            description: 'Assess immediately upon rescue/arrival',
            selectOptions: [
                { label: 'Grade 1: Normal auscultation, coughing only', points: 1 },
                { label: 'Grade 2: Rales in some lung fields', points: 2 },
                { label: 'Grade 3: Acute pulmonary edema, NO hypotension', points: 3 },
                { label: 'Grade 4: Acute pulmonary edema WITH hypotension', points: 4 },
                { label: 'Grade 5: Isolated respiratory arrest', points: 5 },
                { label: 'Grade 6: Cardiopulmonary arrest', points: 6 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Higher grades require more aggressive intervention. Grade 5-6 = ICU mandatory.',
    citations: [
        'Szpilman D, et al. Classifications of Drowning. Chest. 2020;158(3):1168-1176.',
        'Szpilman D. Near-drowning and drowning classification: a proposal to stratify mortality. Chest. 1997;112(3):660-665.',
    ],
    computeResult: (values) => {
        const grade = values['grade'] || 0;
        const gradeData = {
            1: {
                mortality: '0%',
                management: '**Grade 1 — Mild**\n\n• Normal lung auscultation with cough\n• Supplemental O₂ PRN\n• Observation 4-6 hours\n• CXR optional',
                dispo: 'ED observation → Discharge if stable',
                color: '--color-primary',
            },
            2: {
                mortality: '0-1.2%',
                management: '**Grade 2 — Moderate**\n\n• Rales in some lung fields\n• Supplemental O₂ to maintain SpO₂ >94%\n• Serial exams q1-2h\n• CXR recommended\n• Consider CPAP/BiPAP if worsening',
                dispo: 'Admit for observation (floor)',
                color: '--color-warning',
            },
            3: {
                mortality: '3-3.6%',
                management: '**Grade 3 — Severe, Stable BP**\n\n• Acute pulmonary edema, SBP normal\n• High-flow O₂ or NIPPV\n• May need intubation if failing\n• IV access, labs (ABG, CBC, CMP)\n• NO diuretics (not fluid overload)',
                dispo: 'ICU admission',
                color: '--color-danger',
            },
            4: {
                mortality: '0-22%',
                management: '**Grade 4 — Severe, Hypotensive**\n\n• Pulmonary edema + hypotension\n• Aggressive resuscitation\n• Intubation likely needed\n• IV fluids (often hypovolemic)\n• Consider vasopressors if fluid-refractory',
                dispo: 'ICU admission',
                color: '--color-danger',
            },
            5: {
                mortality: '2-31%',
                management: '**Grade 5 — Respiratory Arrest**\n\n• Has pulse, not breathing\n• Immediate BVM ventilation\n• Early intubation\n• PALS protocol\n• Treat hypothermia if present',
                dispo: 'ICU admission',
                color: '--color-danger',
            },
            6: {
                mortality: '54-88%',
                management: '**Grade 6 — Cardiopulmonary Arrest**\n\n• Full PALS resuscitation\n• **5 rescue breaths BEFORE compressions** (hypoxic arrest)\n• Consider hypothermia status\n• Extended resuscitation if hypothermic\n• Post-arrest care if ROSC',
                dispo: 'ICU if ROSC achieved',
                color: '--color-critical',
            },
        };
        const data = gradeData[grade];
        if (!data) {
            return {
                value: '—',
                label: 'Select Grade',
                description: 'Choose initial presentation grade to see mortality and management recommendations.',
                colorVar: '--color-text-secondary',
            };
        }
        return {
            value: `Grade ${grade}`,
            label: `Mortality: ${data.mortality}`,
            description: `${data.management}\n\n**Disposition:** ${data.dispo}`,
            colorVar: data.color,
        };
    },
};
// -------------------------------------------------------------------
// Pediatric Submersion — Orlowski Prognosis Score
// -------------------------------------------------------------------
export const PEDS_DROWNING_PROGNOSIS_CALCULATOR = {
    id: 'peds-drowning-prognosis',
    title: 'Orlowski Score',
    subtitle: 'Pediatric Drowning Prognosis',
    description: 'Orlowski score predicts outcome in pediatric drowning. Score ≤2: 90% chance of full recovery. Score ≥3: only 5% probability of survival.',
    fields: [
        { name: 'age', label: 'Age < 3 years', type: 'toggle', points: 1 },
        { name: 'submersion', label: 'Submersion duration > 5 minutes', type: 'toggle', points: 1, description: 'Estimated or witnessed' },
        { name: 'cpr-delay', label: 'No resuscitation for ≥10 min after rescue', type: 'toggle', points: 1, description: 'Delay from rescue to first CPR/rescue breaths' },
        { name: 'coma', label: 'Comatose on ED arrival', type: 'toggle', points: 1, description: 'GCS ≤8 or unresponsive' },
        { name: 'ph', label: 'Initial arterial pH ≤ 7.10', type: 'toggle', points: 1, description: 'First ABG in ED' },
    ],
    results: [
        { min: -Infinity, max: 3, label: 'Score 0-2', risk: 'Good Prognosis', mortality: '90% chance of full recovery', colorVar: '--color-primary' },
        { min: 3, max: Infinity, label: 'Score 3-5', risk: 'Poor Prognosis', mortality: 'Only 5% probability of survival', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score ≥3 indicates poor prognosis. However, no single predictor should determine termination — consider all factors including hypothermia status.',
    citations: [
        'Orlowski JP. Prognostic factors in pediatric cases of drowning and near-drowning. Am J Dis Child. 1979;133(10):1006-1009.',
        'Quan L, et al. Predicting outcome in pediatric submersion victims. Pediatrics. 1995;95(6):868-874.',
    ],
};
// -------------------------------------------------------------------
// Pediatric Submersion — Observation/Discharge Criteria
// -------------------------------------------------------------------
export const SUBMERSION_OBSERVATION_CALCULATOR = {
    id: 'submersion-observation',
    title: 'Submersion Discharge Criteria',
    subtitle: 'Safe Discharge Assessment',
    description: 'Determines if a pediatric drowning patient can be safely discharged after ED observation. Based on ILCOR scoping review and emergency medicine literature.',
    fields: [
        { name: 'gcs', label: 'GCS 15 throughout observation', type: 'toggle', points: 1 },
        { name: 'spo2', label: 'SpO₂ ≥95% on room air at 4-6 hours', type: 'toggle', points: 1 },
        { name: 'rr', label: 'Normal respiratory rate (age-appropriate)', type: 'toggle', points: 1 },
        { name: 'no-symptoms', label: 'No persistent respiratory symptoms', type: 'toggle', points: 1, description: 'No cough, dyspnea, or abnormal lung sounds' },
        { name: 'no-o2', label: 'No supplemental oxygen required', type: 'toggle', points: 1 },
        { name: 'no-intervention', label: 'No field CPR or advanced intervention', type: 'toggle', points: 1 },
        { name: 'caregiver', label: 'Reliable caregiver present', type: 'toggle', points: 1, description: 'Can return within 1 hour if needed' },
    ],
    results: [],
    thresholdNote: 'ALL criteria must be met for safe discharge. If ANY criteria not met, admit for observation.',
    citations: [
        'ILCOR Scoping Review: Criteria for Discharge in Drowning. 2024.',
        'Cohen N, et al. Duration of observation after submersion injury. Ann Emerg Med. 2021;77(6):651-659.',
        'Causey AL, et al. Predicting discharge in uncomplicated near-drowning. Am J Emerg Med. 2000;18(1):9-11.',
    ],
    computeResult: (values) => {
        const criteria = [
            { key: 'gcs', label: 'GCS 15' },
            { key: 'spo2', label: 'SpO₂ ≥95% RA' },
            { key: 'rr', label: 'Normal RR' },
            { key: 'no-symptoms', label: 'No respiratory symptoms' },
            { key: 'no-o2', label: 'No O₂ requirement' },
            { key: 'no-intervention', label: 'No field CPR' },
            { key: 'caregiver', label: 'Reliable caregiver' },
        ];
        const met = [];
        const notMet = [];
        for (const c of criteria) {
            if (values[c.key] === 1) {
                met.push(c.label);
            }
            else {
                notMet.push(c.label);
            }
        }
        const allMet = notMet.length === 0 && met.length === criteria.length;
        if (allMet) {
            return {
                value: 'SAFE TO D/C',
                label: 'All Discharge Criteria Met',
                description: `**✓ Safe for discharge after 4-8 hour observation**\n\n**Criteria met:**\n${met.map(m => `• ${m}`).join('\n')}\n\n**Discharge instructions:**\n• Return for: difficulty breathing, persistent cough, drowsiness, vomiting, fever\n• Follow-up with PCP in 24-48 hours\n• Water safety counseling`,
                colorVar: '--color-primary',
            };
        }
        const metCount = met.length;
        if (metCount === 0) {
            return {
                value: '—',
                label: 'Complete Assessment',
                description: 'Check all applicable criteria to determine disposition.',
                colorVar: '--color-text-secondary',
            };
        }
        return {
            value: 'ADMIT',
            label: 'Discharge Criteria NOT Met',
            description: `**⚠️ Admission recommended**\n\n**Met (${met.length}):**\n${met.map(m => `• ✓ ${m}`).join('\n')}\n\n**NOT met (${notMet.length}):**\n${notMet.map(m => `• ✗ ${m}`).join('\n')}\n\n**Disposition:**\n• Floor admission for observation if mild\n• ICU if GCS <15, significant O₂ requirement, or ongoing symptoms`,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// Button Battery Risk Stratification Calculator
// -------------------------------------------------------------------
export const BATTERY_RISK_STRATIFICATION_CALCULATOR = {
    id: 'battery-risk-stratification',
    title: 'Battery Risk Stratification',
    subtitle: 'Button Battery Ingestion',
    description: 'Risk stratify button battery ingestion based on battery size, patient age, and location.',
    fields: [
        {
            name: 'location',
            label: 'Battery Location on X-ray',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Esophagus', points: 10 },
                { label: 'Stomach', points: 3 },
                { label: 'Distal to stomach', points: 1 },
            ],
        },
        {
            name: 'size',
            label: 'Battery Size',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '≥20mm', points: 5 },
                { label: '15-19mm', points: 3 },
                { label: '12-14mm', points: 1 },
                { label: '<12mm', points: 0 },
            ],
        },
        {
            name: 'age',
            label: 'Patient Age',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<6 years', points: 3 },
                { label: '6-11 years', points: 1 },
                { label: '≥12 years', points: 0 },
            ],
        },
        { name: 'symptomatic', label: 'Symptomatic (drooling, dysphagia, pain)', type: 'toggle', points: 5 },
        { name: 'magnet', label: 'Co-ingested magnet', type: 'toggle', points: 5 },
    ],
    results: [
        { min: 0, max: 3, label: 'Low Risk', risk: 'Low Risk', mortality: 'Home observation with follow-up', colorVar: '--color-primary' },
        { min: 3, max: 8, label: 'Moderate Risk', risk: 'Moderate Risk', mortality: 'Close monitoring, repeat imaging', colorVar: '--color-warning' },
        { min: 8, max: Infinity, label: 'High Risk', risk: 'High Risk', mortality: 'Emergent endoscopy consideration', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Esophageal batteries are ALWAYS emergent regardless of score. Score ≥8: High risk. Score 3-7: Moderate. Score <3: Low.',
    citations: [
        'National Capital Poison Center. Button Battery Ingestion Triage and Treatment Guideline. 2024.',
        'Kramer RE, et al. Management of ingested foreign bodies in children. Pediatrics. 2015.',
    ],
    computeResult: (values) => {
        // location: 10=esophageal, 3=gastric, 1=distal
        // size: 5=≥20mm, 3=15-19mm, 1=12-14mm, 0=<12mm
        // age: 3=<6y, 1=6-11y, 0=≥12y
        const location = values['location'];
        const size = values['size'];
        const age = values['age'];
        const symptomatic = values['symptomatic'] ? 5 : 0;
        const magnet = values['magnet'] ? 5 : 0;
        const score = location + size + age + symptomatic + magnet;
        let risk;
        let action;
        let colorVar;
        if (location === 10) { // Esophageal - ALWAYS emergent
            risk = 'EMERGENT';
            action = `**ESOPHAGEAL BATTERY — TIME CRITICAL**

• Administer honey (if ≥12mo) or sucralfate every 10 min
• EMERGENT endoscopic removal (target <2 hours)
• NPO, IV access
• Call GI/ENT STAT
• Battery hotline: **1-800-498-8666**`;
            colorVar = '--color-danger';
        }
        else if (score >= 8) {
            risk = 'High Risk';
            action = `**Early Endoscopy Consideration**

• GI consultation
• Admit for observation
• Repeat X-ray at 48 hours (if ≥20mm) or Day 4 (if <20mm)
• Remove if not progressing

**Risk Factors:**
• Large battery or young age
• Symptomatic or magnet co-ingestion`;
            colorVar = '--color-danger';
        }
        else if (score >= 3) {
            risk = 'Moderate Risk';
            action = `**Close Monitoring Required**

• Repeat X-ray at Day 4
• Remove endoscopically if still in stomach at Day 4
• Normal diet/activity
• Return for: vomiting, pain, bloody stool, fever

**Discharge if:**
• Asymptomatic
• Reliable caregiver
• Follow-up arranged`;
            colorVar = '--color-warning';
        }
        else {
            risk = 'Low Risk';
            action = `**Home Observation**

• Normal diet and activity
• Inspect stools for passage
• Repeat X-ray only if not passed by Day 10-14

**Return for:**
• Abdominal pain
• Vomiting
• Black/bloody stools
• Fever`;
            colorVar = '--color-primary';
        }
        return {
            value: String(score),
            label: `${risk} (Score: ${score})`,
            description: action,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// TEN-4-FACESp Calculator for NAT Screening
// -------------------------------------------------------------------
export const NAT_TEN4_FACESP_CALCULATOR = {
    id: 'nat-ten4-facesp',
    title: 'TEN-4-FACESp',
    subtitle: 'NAT Bruising Screen',
    description: 'Validated clinical decision rule for identifying abuse in children <4 years with bruising. Sensitivity 96%, Specificity 87%.',
    fields: [
        { name: 'torso', label: 'T — Torso bruising (chest, abdomen, back, buttocks, genitalia)', type: 'toggle', points: 1 },
        { name: 'ear', label: 'E — Ear bruising (pinna or behind ear)', type: 'toggle', points: 1 },
        { name: 'neck', label: 'N — Neck bruising (front or sides)', type: 'toggle', points: 1 },
        { name: 'age4mo', label: '4 — Any bruise in infant ≤4.99 months', type: 'toggle', points: 1 },
        { name: 'frenulum', label: 'F — Frenulum tear (labial or lingual)', type: 'toggle', points: 1 },
        { name: 'jaw', label: 'A — Angle of jaw bruising', type: 'toggle', points: 1 },
        { name: 'cheek', label: 'C — Cheek bruising (fleshy part)', type: 'toggle', points: 1 },
        { name: 'eyelid', label: 'E — Eyelid or periorbital bruising', type: 'toggle', points: 1 },
        { name: 'subconj', label: 'S — Subconjunctival hemorrhage', type: 'toggle', points: 1 },
        { name: 'patterned', label: 'p — Patterned bruising (hand, loop, object shape)', type: 'toggle', points: 1 },
    ],
    results: [
        { min: 0, max: 1, label: 'Negative', risk: 'Low Risk', mortality: 'No TEN-4-FACESp criteria met', colorVar: '--color-primary' },
        { min: 1, max: Infinity, label: 'Positive', risk: 'Increased Abuse Risk', mortality: 'One or more criteria present', colorVar: '--color-danger' },
    ],
    thresholdNote: 'ANY positive finding indicates increased abuse risk and warrants full NAT workup. Sensitivity 96%, Specificity 87%.',
    citations: [
        'Pierce MC, et al. Validation of a clinical decision rule to predict abuse in young children based on bruising characteristics. JAMA Netw Open. 2021;4(4):e215832.',
        'Maguire SA, et al. TEN-4-FACESp bruising screening tool validation. Arch Dis Child. 2021.',
    ],
    computeResult: (values) => {
        let count = 0;
        const findings = [];
        if (values['torso']) {
            count++;
            findings.push('Torso bruising');
        }
        if (values['ear']) {
            count++;
            findings.push('Ear bruising');
        }
        if (values['neck']) {
            count++;
            findings.push('Neck bruising');
        }
        if (values['age4mo']) {
            count++;
            findings.push('Bruise in infant ≤4.99 months');
        }
        if (values['frenulum']) {
            count++;
            findings.push('Frenulum tear');
        }
        if (values['jaw']) {
            count++;
            findings.push('Angle of jaw bruising');
        }
        if (values['cheek']) {
            count++;
            findings.push('Cheek bruising');
        }
        if (values['eyelid']) {
            count++;
            findings.push('Eyelid/periorbital bruising');
        }
        if (values['subconj']) {
            count++;
            findings.push('Subconjunctival hemorrhage');
        }
        if (values['patterned']) {
            count++;
            findings.push('Patterned bruising');
        }
        let result;
        let label;
        let colorVar;
        if (count === 0) {
            label = 'TEN-4-FACESp NEGATIVE';
            result = `**No TEN-4-FACESp criteria present**

This does NOT exclude abuse. Consider full workup if:
• History inconsistent with injury
• Non-mobile infant with any bruising
• Other concerning findings present
• Clinical suspicion remains

**Document:**
• Complete physical exam
• Caregiver explanation
• Why NAT workup not pursued`;
            colorVar = '--color-primary';
        }
        else {
            label = `TEN-4-FACESp POSITIVE (${count} criteria)`;
            result = `**POSITIVE — Initiate NAT Workup**

**Findings:**
${findings.map(f => `• ${f}`).join('\n')}

**Required Actions:**
• Complete NAT workup
• Skeletal survey (if <2 years)
• Head CT (if <1 year)
• Labs for bleeding disorders
• Social work consultation
• Mandatory CPS report
• Child abuse pediatrician consult

**Note:** TEN-4-FACESp does NOT distinguish bleeding disorders from abuse — always screen for coagulopathy.`;
            colorVar = '--color-danger';
        }
        return {
            value: String(count),
            label,
            description: result,
            colorVar,
        };
    },
};
export const PEDS_GCS_CALCULATOR = {
    id: 'peds-gcs',
    title: 'Pediatric GCS',
    subtitle: 'Modified Glasgow Coma Scale',
    description: 'Age-appropriate GCS for preverbal children. Use standard GCS for children >5 years who can follow commands.',
    fields: [
        { name: 'eye', label: 'Eye Opening', type: 'select', points: 0, selectOptions: [
                { label: '4 - Spontaneous', points: 4 },
                { label: '3 - To voice', points: 3 },
                { label: '2 - To pain', points: 2 },
                { label: '1 - None', points: 1 },
            ] },
        { name: 'verbal', label: 'Verbal Response (Modified)', type: 'select', points: 0, selectOptions: [
                { label: '5 - Coos, babbles, smiles appropriately', points: 5 },
                { label: '4 - Irritable cry, consolable', points: 4 },
                { label: '3 - Cries to pain, inconsolable', points: 3 },
                { label: '2 - Moans to pain', points: 2 },
                { label: '1 - None', points: 1 },
            ] },
        { name: 'motor', label: 'Motor Response', type: 'select', points: 0, selectOptions: [
                { label: '6 - Normal spontaneous movement', points: 6 },
                { label: '5 - Withdraws to touch', points: 5 },
                { label: '4 - Withdraws to pain', points: 4 },
                { label: '3 - Abnormal flexion (decorticate)', points: 3 },
                { label: '2 - Extension (decerebrate)', points: 2 },
                { label: '1 - None', points: 1 },
            ] },
    ],
    results: [
        { min: 13, max: Infinity, label: 'Mild TBI', risk: 'GCS 13-15', mortality: 'Observe, PECARN for CT decision', colorVar: '--color-decision-active' },
        { min: 9, max: 13, label: 'Moderate TBI', risk: 'GCS 9-12', mortality: 'CT indicated, admission likely', colorVar: '--color-warning' },
        { min: -Infinity, max: 9, label: 'Severe TBI', risk: 'GCS ≤8', mortality: 'Intubate, CT, neurosurgery consult', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Use modified verbal scale for infants/preverbal. Motor score most predictive of outcome.',
    citations: ['Holmes JF, et al. Performance of the pediatric glasgow coma scale. Acad Emerg Med. 2005;12:814-819.'],
};
// -------------------------------------------------------------------
// Pediatric Arthritis Calculators
// -------------------------------------------------------------------
export const PEDS_ARTH_KOCHER_CALCULATOR = {
    id: 'peds-arth-kocher',
    title: 'Kocher Criteria',
    subtitle: 'Septic Hip Probability',
    description: 'Differentiates septic arthritis from transient synovitis of the hip in children. Estimates probability of septic arthritis.',
    fields: [
        { name: 'fever', label: 'History of Fever (>38.5°C / 101.3°F)', type: 'toggle', points: 1, description: 'Any documented or reported fever' },
        { name: 'non-weight-bearing', label: 'Non-weight bearing on affected side', type: 'toggle', points: 1, description: 'Refuses to bear weight or walk' },
        { name: 'esr', label: 'ESR >40 mm/hr', type: 'toggle', points: 1, description: 'Erythrocyte sedimentation rate' },
        { name: 'wbc', label: 'WBC >12,000/mm³', type: 'toggle', points: 1, description: 'Peripheral white blood cell count' },
    ],
    results: [
        { min: 0, max: 1, label: '0 Criteria', risk: '<0.2% probability', mortality: 'Very low risk - observation reasonable', colorVar: '--color-primary' },
        { min: 1, max: 2, label: '1 Criterion', risk: '3.0% probability', mortality: 'Low risk - consider observation vs aspiration', colorVar: '--color-primary' },
        { min: 2, max: 3, label: '2 Criteria', risk: '40.0% probability', mortality: 'Moderate risk - strongly consider arthrocentesis', colorVar: '--color-warning' },
        { min: 3, max: 4, label: '3 Criteria', risk: '93.1% probability', mortality: 'High risk - arthrocentesis mandatory', colorVar: '--color-danger' },
        { min: 4, max: Infinity, label: '4 Criteria', risk: '99.6% probability', mortality: 'Very high risk - OR consult, arthrocentesis mandatory', colorVar: '--color-danger' },
    ],
    thresholdNote: '0 criteria essentially rules out septic arthritis. ≥2 criteria warrants arthrocentesis. When in doubt, tap the joint.',
    citations: [
        'Kocher MS, et al. Differentiating between septic arthritis and transient synovitis of the hip in children. J Bone Joint Surg Am. 1999;81(12):1662-1670. PMID: 10608376',
    ],
};
export const PEDS_ARTH_CAIRD_CALCULATOR = {
    id: 'peds-arth-caird',
    title: 'Caird Criteria (Modified Kocher)',
    subtitle: 'Septic Hip with CRP',
    description: 'Modified Kocher criteria adding CRP for improved prediction of septic arthritis vs transient synovitis.',
    fields: [
        { name: 'fever', label: 'History of Fever (>38.5°C / 101.3°F)', type: 'toggle', points: 1, description: 'Any documented or reported fever' },
        { name: 'non-weight-bearing', label: 'Non-weight bearing on affected side', type: 'toggle', points: 1, description: 'Refuses to bear weight or walk' },
        { name: 'esr', label: 'ESR >40 mm/hr', type: 'toggle', points: 1, description: 'Erythrocyte sedimentation rate' },
        { name: 'wbc', label: 'WBC >12,000/mm³', type: 'toggle', points: 1, description: 'Peripheral white blood cell count' },
        { name: 'crp', label: 'CRP >20 mg/L', type: 'toggle', points: 1, description: 'C-reactive protein - strongest single predictor' },
    ],
    results: [
        { min: 0, max: 1, label: '0 Criteria', risk: '16.9% probability', mortality: 'If CRP <20 AND weight-bearing: <1% risk', colorVar: '--color-primary' },
        { min: 1, max: 2, label: '1 Criterion', risk: '36.7% probability', mortality: 'Intermediate risk - clinical judgment', colorVar: '--color-warning' },
        { min: 2, max: 3, label: '2 Criteria', risk: '62.4% probability', mortality: 'Moderate-high risk - arthrocentesis recommended', colorVar: '--color-warning' },
        { min: 3, max: 4, label: '3 Criteria', risk: '82.6% probability', mortality: 'High risk - arthrocentesis mandatory', colorVar: '--color-danger' },
        { min: 4, max: 5, label: '4 Criteria', risk: '93.1% probability', mortality: 'Very high risk - OR consult', colorVar: '--color-danger' },
        { min: 5, max: Infinity, label: '5 Criteria', risk: '97.5% probability', mortality: 'Critical - immediate OR consultation', colorVar: '--color-danger' },
    ],
    thresholdNote: 'CRP >20 is the strongest single predictor. If CRP <20 AND weight-bearing, <1% probability of septic arthritis.',
    citations: [
        'Caird MS, et al. Factors distinguishing septic arthritis from transient synovitis of the hip in children. J Bone Joint Surg Am. 2006;88(6):1251-1257. PMID: 16757758',
    ],
};
export const PEDS_ARTH_PATTERN_MATCHER_CALCULATOR = {
    id: 'peds-arth-pattern-matcher',
    title: 'Pediatric Arthritis Pattern',
    subtitle: 'Age + Pattern Differential',
    description: 'Generate differential diagnosis based on age group, joint pattern, duration, and clinical features.',
    fields: [
        {
            name: 'age-group',
            label: 'Age Group',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Infant (<1 year)', points: 1 },
                { label: 'Toddler (1-3 years)', points: 2 },
                { label: 'Young child (4-10 years)', points: 3 },
                { label: 'Adolescent (>10 years)', points: 4 },
            ],
        },
        {
            name: 'joint-pattern',
            label: 'Joint Involvement',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Single joint (monoarticular)', points: 1 },
                { label: '2-4 joints (oligoarticular)', points: 2 },
                { label: '5+ joints (polyarticular)', points: 3 },
            ],
        },
        {
            name: 'duration',
            label: 'Symptom Duration',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Acute (<2 weeks)', points: 1 },
                { label: 'Subacute (2-6 weeks)', points: 2 },
                { label: 'Chronic (>6 weeks)', points: 3 },
            ],
        },
        { name: 'fever', label: 'Fever present', type: 'toggle', points: 0, description: 'Temperature >38.5C' },
        { name: 'limp', label: 'Limp or refusal to bear weight', type: 'toggle', points: 0 },
        { name: 'morning-stiffness', label: 'Morning stiffness >30 minutes', type: 'toggle', points: 0, description: 'Improves with activity' },
        { name: 'recent-illness', label: 'Recent viral illness or sore throat', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'This tool guides differential diagnosis. Clinical judgment is essential. Rule out septic arthritis first if febrile + monoarticular.',
    citations: [
        'Mathison DJ, Teach SJ. Approach to Pediatric Joint Pain. Pediatr Clin North Am. 2012;59(2):359-378.',
    ],
    computeResult: (values) => {
        const age = values['age-group'] || 1;
        const pattern = values['joint-pattern'] || 1;
        const duration = values['duration'] || 1;
        const fever = values['fever'] || 0;
        const limp = values['limp'] || 0;
        const stiffness = values['morning-stiffness'] || 0;
        const recentIllness = values['recent-illness'] || 0;
        const ddx = [];
        let priority = '';
        // Fever + monoarticular = septic until proven otherwise
        if (fever && pattern === 1) {
            priority = '**PRIORITY: Rule out septic arthritis first**\n\n';
            ddx.push('Septic arthritis (must rule out)');
        }
        // Age-based differentials
        if (age === 1) { // Infant
            ddx.push('Septic arthritis', 'Osteomyelitis', 'Non-accidental injury', 'Congenital hip dysplasia');
        }
        else if (age === 2) { // Toddler
            if (pattern === 1 && recentIllness)
                ddx.push('Transient synovitis (most common)');
            ddx.push('Septic arthritis', 'Kingella kingae infection', 'Toddlers fracture', 'Leukemia');
        }
        else if (age === 3) { // Young child
            if (pattern === 1 && recentIllness)
                ddx.push('Transient synovitis');
            ddx.push('Legg-Calve-Perthes disease', 'Lyme arthritis (endemic areas)', 'HSP');
            if (duration === 3 && stiffness)
                ddx.push('JIA (oligoarticular)');
        }
        else if (age === 4) { // Adolescent
            ddx.push('SCFE (rule out in obese patient)', 'JIA (ERA subtype)', 'Osgood-Schlatter', 'Gonococcal arthritis');
            if (pattern === 3)
                ddx.push('Acute rheumatic fever');
        }
        // Duration-based
        if (duration === 3 && stiffness) {
            ddx.push('Juvenile idiopathic arthritis (requires >6 weeks)');
        }
        if (duration === 1 && pattern === 3) {
            ddx.push('Viral arthritis', 'Acute rheumatic fever');
        }
        // Pattern-based
        if (pattern === 2) { // Oligoarticular
            ddx.push('JIA (oligoarticular)', 'Reactive arthritis', 'HSP');
        }
        // Growing pains - diagnosis of exclusion
        if (age >= 2 && age <= 3 && !fever && !limp && pattern === 1 && duration <= 2) {
            ddx.push('Growing pains (bilateral, nighttime, no limp, normal exam)');
        }
        const uniqueDdx = [...new Set(ddx)];
        const ddxList = uniqueDdx.map((d, i) => `${i + 1}. ${d}`).join('\n');
        return {
            value: `${uniqueDdx.length} diagnoses`,
            label: 'Differential Diagnosis',
            description: `${priority}**Top Considerations:**\n${ddxList}\n\n**Workup:** CBC, ESR, CRP. X-ray if trauma/SCFE concern. Ultrasound if effusion suspected. Aspiration if septic arthritis concern.`,
            colorVar: fever && pattern === 1 ? '--color-danger' : '--color-primary',
        };
    },
};
export const PEDS_ARTH_MALIGNANCY_FLAGS_CALCULATOR = {
    id: 'peds-arth-malignancy-flags',
    title: 'Malignancy Red Flag Checker',
    subtitle: 'Leukemia Screening',
    description: 'Screen for features suggesting malignancy in children with musculoskeletal complaints. Leukemia presents with bone/joint pain in 25-43% of cases.',
    fields: [
        { name: 'night-pain', label: 'Night pain waking child from sleep', type: 'toggle', points: 1, description: 'Pain severe enough to wake from sleep' },
        { name: 'bone-pain', label: 'Pain localized to bone (not joint)', type: 'toggle', points: 1, description: 'Point tenderness over bone, not joint' },
        { name: 'pain-disproportionate', label: 'Pain out of proportion to exam', type: 'toggle', points: 1, description: 'Severe pain with minimal findings' },
        { name: 'progressive', label: 'Progressive, unremitting symptoms', type: 'toggle', points: 1 },
        { name: 'fever', label: 'Unexplained fever', type: 'toggle', points: 1 },
        { name: 'weight-loss', label: 'Weight loss or anorexia', type: 'toggle', points: 1 },
        { name: 'fatigue', label: 'Fatigue or lethargy', type: 'toggle', points: 1 },
        { name: 'pallor', label: 'Pallor', type: 'toggle', points: 1 },
        { name: 'bruising', label: 'Easy bruising or petechiae', type: 'toggle', points: 1 },
        { name: 'lymphadenopathy', label: 'Lymphadenopathy', type: 'toggle', points: 2, description: 'Hard stop - requires urgent evaluation' },
        { name: 'hepatosplenomegaly', label: 'Hepatosplenomegaly', type: 'toggle', points: 2, description: 'Hard stop - requires urgent evaluation' },
        { name: 'thrombocytopenia', label: 'Platelets <300 x 10^9/L', type: 'toggle', points: 2, description: 'Most specific lab finding' },
        { name: 'anemia', label: 'Unexplained anemia', type: 'toggle', points: 1 },
        { name: 'neutropenia', label: 'Neutropenia (<2 x 10^9/L)', type: 'toggle', points: 2 },
    ],
    results: [
        { min: 0, max: 2, label: 'Low Concern', risk: '0-1 red flags', mortality: 'Consider if persistent. Routine follow-up.', colorVar: '--color-primary' },
        { min: 2, max: 4, label: 'Moderate Concern', risk: '2-3 red flags', mortality: 'CBC with smear, LDH. Consider heme referral.', colorVar: '--color-warning' },
        { min: 4, max: Infinity, label: 'High Concern', risk: '>=4 red flags', mortality: 'Urgent heme/onc referral. Consider bone marrow.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'HARD STOPS requiring immediate evaluation: Hepatosplenomegaly + MSK complaints, any cytopenia, unexplained pancytopenia. Pain > swelling suggests malignancy; Swelling > pain suggests JIA.',
    citations: [
        'Cabral DA, Tucker LB. Malignancies in Children Who Initially Present with Rheumatic Complaints. J Pediatr. 1999;134(1):53-57. PMID: 9880449',
    ],
};
export const PEDS_ARTH_JONES_CALCULATOR = {
    id: 'peds-arth-jones',
    title: 'Jones Criteria',
    subtitle: 'Acute Rheumatic Fever',
    description: 'Revised Jones Criteria (2015) for diagnosis of acute rheumatic fever. Requires evidence of preceding GAS infection plus major/minor criteria.',
    fields: [
        {
            name: 'population',
            label: 'Population Risk',
            type: 'select',
            points: 0,
            description: 'Low-risk: ARF incidence <=2/100,000 school-age. Most US populations are low-risk.',
            selectOptions: [
                { label: 'Low-risk population', points: 1 },
                { label: 'Moderate/High-risk population', points: 2 },
            ],
        },
        { name: 'strep-evidence', label: 'Evidence of prior GAS infection', type: 'toggle', points: 0, description: 'Positive throat culture, elevated/rising ASO or anti-DNase B, recent scarlet fever' },
        { name: 'carditis', label: 'Carditis (clinical or subclinical echo)', type: 'toggle', points: 10, description: 'MAJOR criterion - new murmur, CHF, pericarditis, or echo findings' },
        { name: 'polyarthritis', label: 'Polyarthritis (migratory)', type: 'toggle', points: 10, description: 'MAJOR in low-risk; monoarthritis also major in high-risk' },
        { name: 'monoarthritis', label: 'Monoarthritis or polyarthralgia', type: 'toggle', points: 0, description: 'MAJOR only in high-risk populations' },
        { name: 'chorea', label: 'Sydenham chorea', type: 'toggle', points: 10, description: 'MAJOR criterion - may be only manifestation' },
        { name: 'erythema', label: 'Erythema marginatum', type: 'toggle', points: 10, description: 'MAJOR criterion - evanescent, pink rings' },
        { name: 'nodules', label: 'Subcutaneous nodules', type: 'toggle', points: 10, description: 'MAJOR criterion - painless, over bony prominences' },
        { name: 'fever', label: 'Fever (>=38.5C low-risk, >=38.0C high-risk)', type: 'toggle', points: 1, description: 'MINOR criterion' },
        { name: 'esr-crp', label: 'Elevated ESR (>=60 low, >=30 high) or CRP >=3.0', type: 'toggle', points: 1, description: 'MINOR criterion' },
        { name: 'pr-prolonged', label: 'Prolonged PR interval', type: 'toggle', points: 1, description: 'MINOR criterion (only if no carditis)' },
    ],
    results: [],
    thresholdNote: 'Diagnosis: Evidence of GAS + 2 major OR 1 major + 2 minor criteria. Cannot count both carditis AND prolonged PR. Cannot count both polyarthritis AND polyarthralgia.',
    citations: [
        'Gewitz MH, et al. Revision of the Jones Criteria for the Diagnosis of Acute Rheumatic Fever. Circulation. 2015;131(20):1806-1818. PMID: 25908771',
    ],
    computeResult: (values) => {
        const population = values['population'] || 1;
        const strepEvidence = values['strep-evidence'] || 0;
        const carditis = values['carditis'] || 0;
        const polyarthritis = values['polyarthritis'] || 0;
        const monoarthritis = values['monoarthritis'] || 0;
        const chorea = values['chorea'] || 0;
        const erythema = values['erythema'] || 0;
        const nodules = values['nodules'] || 0;
        const fever = values['fever'] || 0;
        const esrCrp = values['esr-crp'] || 0;
        const prProlonged = values['pr-prolonged'] || 0;
        // Count major criteria
        let majorCount = 0;
        if (carditis)
            majorCount++;
        if (polyarthritis)
            majorCount++;
        if (chorea)
            majorCount++;
        if (erythema)
            majorCount++;
        if (nodules)
            majorCount++;
        // In high-risk populations, monoarthritis/polyarthralgia counts as major
        if (population === 2 && monoarthritis)
            majorCount++;
        // Count minor criteria
        let minorCount = 0;
        if (fever)
            minorCount++;
        if (esrCrp)
            minorCount++;
        // PR prolongation only counts if NO carditis
        if (prProlonged && !carditis)
            minorCount++;
        // In low-risk, monoarthritis is minor (in high-risk its already major)
        if (population === 1 && monoarthritis)
            minorCount++;
        // Diagnosis criteria
        const meetsCriteria = (majorCount >= 2) || (majorCount >= 1 && minorCount >= 2);
        if (!strepEvidence) {
            return {
                value: 'INCOMPLETE',
                label: 'Missing Strep Evidence',
                description: `**Evidence of prior GAS infection is REQUIRED.**\n\nNeeded: Positive throat culture, elevated/rising ASO or anti-DNase B, or recent scarlet fever.\n\n**Current count:**\n- Major criteria: ${majorCount}\n- Minor criteria: ${minorCount}`,
                colorVar: '--color-warning',
            };
        }
        if (chorea && majorCount === 1 && minorCount === 0) {
            return {
                value: 'CHOREA ALONE',
                label: 'Possible ARF (Chorea)',
                description: '**Sydenham chorea alone can establish ARF diagnosis** even without other criteria, as it often appears months after infection when strep evidence may be negative.\n\n**Management:**\n- Echocardiogram for carditis\n- Begin secondary prophylaxis\n- Neurology referral',
                colorVar: '--color-danger',
            };
        }
        if (meetsCriteria) {
            return {
                value: 'POSITIVE',
                label: 'ARF Criteria Met',
                description: `**Jones Criteria POSITIVE for Acute Rheumatic Fever**\n\n- Major criteria: ${majorCount}\n- Minor criteria: ${minorCount}\n\n**Required:** 2 major OR 1 major + 2 minor\n\n**Management:**\n1. **Eradicate GAS:** Penicillin or amoxicillin x 10 days\n2. **Anti-inflammatory:** High-dose aspirin (50-75 mg/kg/day)\n3. **Cardiac evaluation:** ECG, echocardiogram\n4. **Secondary prophylaxis:** Benzathine PCN q4 weeks\n\n**Admit** for cardiac monitoring if carditis present.`,
                colorVar: '--color-danger',
            };
        }
        else {
            return {
                value: 'NOT MET',
                label: 'Criteria Not Met',
                description: `**Jones Criteria NOT MET for ARF**\n\n- Major criteria: ${majorCount} (need 2, or 1 + 2 minor)\n- Minor criteria: ${minorCount}\n\n**Consider:**\n- Post-streptococcal reactive arthritis (PSRA) if arthritis is non-migratory, prolonged, and slow NSAID response\n- Other causes of arthritis\n\n**If PSRA:** Treat GAS, consider 1-year secondary prophylaxis, get baseline echo.`,
                colorVar: '--color-warning',
            };
        }
    },
};
// =====================================================================
// FEBRILE SEIZURE CALCULATORS
// =====================================================================
export const FEBSZ_CLASSIFIER_CALCULATOR = {
    id: 'febsz-classifier',
    title: 'Febrile Seizure Classifier',
    subtitle: 'Simple vs Complex vs Febrile Status',
    description: 'Classifies a febrile seizure as simple, complex, or febrile status epilepticus per AAP 2011/2025 definitions. Drives the workup decision \u2014 simple seizures need no routine LP/labs/EEG/imaging; complex events warrant targeted workup; febrile status mandates the full status protocol.',
    fields: [
        { name: 'focal', label: 'Focal features (focal motor, gaze deviation, post-ictal Todd\'s paralysis)', type: 'toggle', points: 1 },
        { name: 'duration15', label: 'Duration \u226515 minutes', type: 'toggle', points: 1 },
        { name: 'recurrent24', label: '\u22651 episode in 24 hours (recurrent)', type: 'toggle', points: 1 },
        { name: 'age-out-of-window', label: 'Age outside 6 months to 5 years', type: 'toggle', points: 1, description: 'Outside this window, the working diagnosis must be revisited' },
        { name: 'persistent-deficit', label: 'Persistent post-ictal deficit >1 hour', type: 'toggle', points: 1 },
        { name: 'neurodev-concern', label: 'Neurodevelopmental concern or abnormal interictal exam', type: 'toggle', points: 1 },
        { name: 'status', label: 'Duration \u226530 min OR recurrent without recovery (febrile status)', type: 'toggle', points: 10, description: 'Triggers the full status epilepticus protocol' },
    ],
    results: [],
    thresholdNote: 'AAP 2011/2025: simple FS needs no routine LP, labs, EEG, or imaging. Complex requires targeted workup. Febrile status warrants full status protocol + mimic evaluation (HSV, bacterial meningitis).',
    citations: [
        'AAP Subcommittee on Febrile Seizures. Clinical Practice Guideline: Febrile Seizures. Pediatrics. 2011;127(2):389-394 (reaffirmed 2025).',
        'Shinnar S, et al. (FEBSTAT). Phenomenology of Prolonged Febrile Seizures. Epilepsia. 2008;49(6):1025-1037.',
    ],
    computeResult: (values) => {
        const status = (values['status'] || 0) > 0;
        const ageOut = (values['age-out-of-window'] || 0) > 0;
        const features = ['focal', 'duration15', 'recurrent24', 'persistent-deficit', 'neurodev-concern']
            .reduce((sum, key) => sum + ((values[key] || 0) > 0 ? 1 : 0), 0);
        if (status) {
            return {
                value: 'FEBRILE STATUS',
                label: 'Febrile Status Epilepticus',
                description: '**Treat as status epilepticus** (full protocol). High mimic risk \u2014 strongly consider HSV encephalitis, bacterial meningitis, electrolyte derangement.\n\n\u2022 Full weight-based benzodiazepine, redose at 5 minutes\n\u2022 Second-line agent (ESETT-era: levetiracetam 60 mg/kg, fosphenytoin 20 PE/kg, or valproate 40 mg/kg)\n\u2022 Empiric acyclovir + ceftriaxone + vancomycin if any concern for CNS infection\n\u2022 Imaging (CT first if focal deficit / \u2191ICP signs; MRI when stable)\n\u2022 LP after stabilization unless contraindicated\n\u2022 EEG monitoring \u2014 non-convulsive seizures common\n\u2022 Admit to PICU',
                colorVar: '--color-danger',
            };
        }
        if (ageOut) {
            return {
                value: 'OUTSIDE WINDOW',
                label: 'Age Outside 6mo-5yr \u2014 Revisit Diagnosis',
                description: 'A seizure with fever outside the 6 months to 5 years window is NOT a febrile seizure by definition. Broaden the differential: CNS infection, electrolyte / glucose, intoxication, structural lesion, first unprovoked seizure with coincidental fever, NAT.\n\nProceed with a full first-seizure workup appropriate for age.',
                colorVar: '--color-warning',
            };
        }
        if (features === 0) {
            return {
                value: 'SIMPLE',
                label: 'Simple Febrile Seizure',
                description: '**No routine LP, labs, EEG, or imaging** (AAP 2011/2025).\n\n\u2022 Reassurance + return precautions\n\u2022 Antipyretics for COMFORT only \u2014 they do NOT prevent recurrence\n\u2022 No anticonvulsant prophylaxis\n\u2022 Continue routine vaccines on schedule\n\u2022 PCP follow-up\n\u2022 ED return for: another seizure, stiff neck, persistent AMS, petechiae, breathing difficulty, fever >5 days',
                colorVar: '--color-primary',
            };
        }
        return {
            value: 'COMPLEX',
            label: `Complex Febrile Seizure (${features} feature${features > 1 ? 's' : ''})`,
            description: '**Targeted workup driven by features + clinical exam** \u2014 not a universal full workup.\n\n\u2022 Reassess for meningitis mimic (LP if meningeal signs, persistent AMS, petechiae, recent abx, ill, under-vaccinated <12mo)\n\u2022 Imaging only for focal deficit, signs of \u2191ICP, suspected NAT, or HSV concern\n\u2022 Outpatient MRI for recurrent / persistent abnormal exam\n\u2022 Most go home with reassurance once recovered\n\u2022 Outpatient neurology referral reasonable',
            colorVar: '--color-warning',
        };
    },
};
export const FEBSZ_MENINGITIS_RISK_CALCULATOR = {
    id: 'febsz-meningitis-risk',
    title: 'FS Meningitis Risk',
    subtitle: 'LP and empiric antibiotic decision',
    description: 'Estimates risk of bacterial meningitis in a child presenting with febrile seizure. The post-Hib/PCV era rate is <0.2% in fully vaccinated, well-appearing children, but specific clinical features should prompt LP and empiric antibiotics.',
    fields: [
        {
            name: 'age',
            label: 'Age',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '>18 months', points: 0 },
                { label: '12-18 months', points: 1 },
                { label: '<12 months', points: 2 },
            ],
        },
        { name: 'incomplete-vax', label: 'Incomplete Hib + PCV vaccination', type: 'toggle', points: 2 },
        { name: 'recent-abx', label: 'Antibiotic exposure within prior 5-7 days', type: 'toggle', points: 2, description: 'Could partially treat / mask meningitis' },
        { name: 'ill-toxic', label: 'Ill / toxic appearance', type: 'toggle', points: 3 },
        { name: 'focal-features', label: 'Focal seizure features', type: 'toggle', points: 1 },
        { name: 'persistent-ams', label: 'Persistent altered mentation >1 hour', type: 'toggle', points: 3 },
        { name: 'meningeal', label: 'Meningeal signs (neck stiffness, Kernig, Brudzinski)', type: 'toggle', points: 3, description: 'Less reliable under 18 months' },
        { name: 'fontanelle', label: 'Bulging fontanelle', type: 'toggle', points: 3 },
        { name: 'petechiae', label: 'Petechiae or purpura', type: 'toggle', points: 4, description: 'Non-blanching = meningococcemia until proven otherwise' },
    ],
    results: [],
    thresholdNote: 'Decision driven by clinical features more than score alone. Any single high-weight feature (petechiae, ill appearance, persistent AMS, meningeal signs, bulging fontanelle, recent antibiotics) should prompt LP and empiric antibiotics.',
    citations: [
        'AAP Subcommittee on Febrile Seizures. Clinical Practice Guideline: Febrile Seizures. Pediatrics. 2011;127(2):389-394.',
        'ACEP Clinical Policy: Critical Issues in the Evaluation and Management of Pediatric Patients Presenting With Seizures. Ann Emerg Med. 2014;63(4):437-447.',
    ],
    computeResult: (values) => {
        const total = Object.entries(values).reduce((sum, [_k, v]) => sum + (v || 0), 0);
        const highFlags = ['ill-toxic', 'persistent-ams', 'meningeal', 'fontanelle', 'petechiae', 'recent-abx']
            .some(k => (values[k] || 0) > 0);
        if (highFlags || total >= 6) {
            return {
                value: 'HIGH',
                label: 'High Concern \u2014 LP + Empiric Antibiotics',
                description: '**LP indicated. Do NOT delay empiric antibiotics for the LP if there will be any delay.**\n\n\u2022 **Ceftriaxone 100 mg/kg IV** (covers S. pneumoniae, N. meningitidis, H. influenzae)\n\u2022 **Vancomycin 15 mg/kg IV** (covers resistant pneumococcus)\n\u2022 Add **ampicillin 50 mg/kg IV** if age <1 month (Listeria coverage)\n\u2022 Add **acyclovir 20 mg/kg IV** if HSV encephalitis is on the differential\n\u2022 **Dexamethasone 0.15 mg/kg IV** before/with first abx dose if bacterial meningitis suspected\n\u2022 If signs of \u2191ICP, papilledema, or focal deficit \u2192 CT BEFORE LP\n\u2022 Activate sepsis bundle and admit',
                colorVar: '--color-danger',
            };
        }
        if (total >= 2) {
            return {
                value: 'MODERATE',
                label: 'Moderate Concern \u2014 Consider LP, Observe',
                description: '**Discuss LP based on full clinical picture.** Reasonable to:\n\n\u2022 Observe with serial neuro checks (q15-30 min initially)\n\u2022 Reassess in 1-2 hours after recovery\n\u2022 Consider LP if:\n  \u2022 Age <12 months with incomplete vaccination\n  \u2022 Persistent abnormal exam after recovery\n  \u2022 Cannot identify a benign source of fever\n  \u2022 Family unable to return reliably for re-evaluation\n\u2022 Have antibiotics ready to give if exam evolves',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'LOW',
            label: 'Low Concern \u2014 LP Not Indicated',
            description: '**Routine LP not indicated** in a well-appearing, fully vaccinated child without meningeal signs or other red flags.\n\n\u2022 Standard fever workup based on age and clinical context (see Pediatric Fever consult)\n\u2022 Reassuring exam + identified benign source of fever \u2192 home with reassurance and return precautions\n\u2022 Document the absence of meningeal signs, the vaccination status, and the return-baseline neurologic exam',
            colorVar: '--color-primary',
        };
    },
};
export const FEBSZ_RECURRENCE_CALCULATOR = {
    id: 'febsz-recurrence',
    title: 'FS Recurrence & Epilepsy Risk',
    subtitle: 'Counseling-grade probability estimates',
    description: 'Estimates recurrence risk and lifetime epilepsy risk after a first febrile seizure. Useful for parental counseling. Based on Hesdorffer 2012, Vestergaard 2002, Annegers 1987, Shinnar FEBSTAT 2008.',
    fields: [
        {
            name: 'age-first',
            label: 'Age at first febrile seizure',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<12 months', points: 50 },
                { label: '12-18 months', points: 30 },
                { label: '>18 months', points: 20 },
            ],
        },
        { name: 'fhx-fs', label: 'Family history of febrile seizures', type: 'toggle', points: 10, description: 'First-degree relative' },
        { name: 'fhx-epilepsy', label: 'Family history of epilepsy', type: 'toggle', points: 10, description: 'First-degree relative \u2014 epilepsy, not febrile seizures alone' },
        { name: 'complex', label: 'Complex features at presentation', type: 'toggle', points: 10, description: 'Focal, prolonged \u226515 min, recurrent in 24h, post-ictal deficit' },
        { name: 'neurodev', label: 'Neurodevelopmental concern or abnormal interictal exam', type: 'toggle', points: 10 },
    ],
    results: [],
    thresholdNote: 'Recurrence ~30% overall (~50% if first event <12 months). Lifetime epilepsy risk after simple FS is 1-2% (vs 0.5-1% baseline). Antipyretics do NOT prevent recurrence; AED prophylaxis does NOT lower epilepsy risk.',
    citations: [
        'Hesdorffer DC, Shinnar S, Lewis DV, et al. Risk Factors for Subsequent Febrile Seizures in the FEBSTAT Study. Pediatrics. 2012;130(3):488-493.',
        'Vestergaard M, Pedersen CB, Sidenius P, et al. The Long-term Risk of Epilepsy after Febrile Seizures. JAMA. 2002;287:2933-2938.',
        'Annegers JF, Hauser WA, Shirts SB, Kurland LT. Factors Prognostic of Unprovoked Seizures After Febrile Convulsions. NEJM. 1987;316:493-498.',
        'Shinnar S, et al. (FEBSTAT). Phenomenology of Prolonged Febrile Seizures. Epilepsia. 2008;49(6):1025-1037.',
    ],
    computeResult: (values) => {
        const ageRecurrence = values['age-first'] || 20; // 50/30/20
        const fhxFs = (values['fhx-fs'] || 0) > 0 ? 1 : 0;
        const fhxEp = (values['fhx-epilepsy'] || 0) > 0 ? 1 : 0;
        const complex = (values['complex'] || 0) > 0 ? 1 : 0;
        const neurodev = (values['neurodev'] || 0) > 0 ? 1 : 0;
        // Recurrence: age band sets baseline, family hx of FS adds 10%
        let recurrence = ageRecurrence;
        if (fhxFs)
            recurrence += 10;
        if (recurrence > 75)
            recurrence = 75;
        // Epilepsy risk: simple FS no factors = 1.5%; ladder up by factor count.
        const epilepsyFactors = fhxEp + complex + neurodev;
        let epilepsy;
        if (epilepsyFactors === 0)
            epilepsy = '1-2%';
        else if (epilepsyFactors === 1)
            epilepsy = '~2.5%';
        else if (epilepsyFactors === 2)
            epilepsy = '~5-7%';
        else
            epilepsy = '~10%';
        let band;
        let colorVar;
        if (epilepsyFactors >= 2 || recurrence >= 50) {
            band = 'Higher Risk';
            colorVar = '--color-warning';
        }
        else if (epilepsyFactors === 1 || recurrence >= 30) {
            band = 'Modest Risk';
            colorVar = '--color-primary';
        }
        else {
            band = 'Reassuring';
            colorVar = '--color-primary';
        }
        const counseling = epilepsyFactors >= 2
            ? 'Most children with febrile seizures \u2014 even with multiple risk factors \u2014 still do NOT develop epilepsy. Recurrence is more common but does not change the long-term outlook. Outpatient neurology referral is reasonable.'
            : 'Most kids grow out of these by age 5. Recurrence is common but each event is usually similar to the first \u2014 brief, generalized, self-limited. Antipyretics for comfort only; they do NOT prevent recurrence. No anticonvulsant prophylaxis is needed.';
        return {
            value: `~${recurrence}% / ${epilepsy}`,
            label: `${band}`,
            description: `**Recurrence risk:** ~${recurrence}% in the next 12-24 months\n\n**Lifetime epilepsy risk:** ${epilepsy}\n\n**Counseling:** ${counseling}\n\n**Reminders:**\n\u2022 Antipyretics do NOT prevent recurrence (AAP 2008/reaffirmed)\n\u2022 No routine anticonvulsant prophylaxis\n\u2022 Continue routine vaccines on schedule\n\u2022 Return precautions: another seizure, stiff neck, persistent AMS, petechiae, breathing difficulty`,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Pediatric Appendicitis Score (PAS) — Samuel 2002
// -------------------------------------------------------------------
export const PEDS_APPENDICITIS_SCORE_CALCULATOR = {
    id: 'peds-appendicitis-score',
    title: 'Pediatric Appendicitis Score (PAS)',
    subtitle: 'Samuel 2002 — 10-point pediatric appendicitis risk',
    description: 'Validated 10-point clinical score to risk-stratify children 4-15 years old with suspected appendicitis. Sensitivity ~88%, specificity ~50%. Use to guide imaging and disposition; does NOT replace clinical judgment. Limited validation in children <5 years old.',
    fields: [
        { name: 'rlq-tender', label: 'RLQ tenderness', type: 'toggle', points: 2 },
        { name: 'cough-pain', label: 'Pain with cough, percussion, or hopping', type: 'toggle', points: 2 },
        { name: 'migration', label: 'Migration of pain to RLQ', type: 'toggle', points: 1 },
        { name: 'anorexia', label: 'Anorexia', type: 'toggle', points: 1 },
        { name: 'nausea-vomit', label: 'Nausea or vomiting', type: 'toggle', points: 1 },
        { name: 'fever', label: 'Fever ≥38°C (100.4°F)', type: 'toggle', points: 1 },
        { name: 'leukocytosis', label: 'WBC ≥10,000/μL', type: 'toggle', points: 1 },
        { name: 'neutrophilia', label: 'PMN >7,500/μL', type: 'toggle', points: 1 },
    ],
    results: [
        { min: -Infinity, max: 4, label: 'PAS ≤3', risk: 'Low Risk', mortality: '~2% appendicitis rate. Consider discharge with return precautions and 12-24h recheck if exam reassuring. Imaging usually NOT needed. Low PAS does NOT exclude appendicitis — keep clinical suspicion.', colorVar: '--color-primary' },
        { min: 4, max: 7, label: 'PAS 4-6', risk: 'Intermediate', mortality: '~30% appendicitis rate. Imaging indicated — graded compression US first. MRI if equivocal. Serial exams + repeat imaging if non-diagnostic. Admit for observation if symptoms persist.', colorVar: '--color-warning' },
        { min: 7, max: Infinity, label: 'PAS ≥7', risk: 'High Risk', mortality: '~80% appendicitis rate. Surgical consult + confirmatory imaging (US first). Preop antibiotics within 1 hour if confirmed. NPO, IVF, antiemetic, pain control.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'PAS ≤3 low (~2%) / 4-6 equivocal (~30%) / ≥7 high (~80%). Poor sensitivity in <5yo — have a lower threshold to image regardless of score. Reassess in 4-6h if observing; PAS can move categories.',
    citations: [
        'Samuel M. Pediatric appendicitis score. J Pediatr Surg. 2002;37(6):877-881.',
        'Goldman RD, et al. Prospective validation of the pediatric appendicitis score. J Pediatr. 2008;153(2):278-282.',
        'Saucier A, et al. Prospective evaluation of a clinical pathway for suspected appendicitis. Pediatrics. 2014;133(1):e88-95.',
        'Di Saverio S, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg. 2020;15(1):27.',
    ],
};
// -------------------------------------------------------------------
// PRAM (Preschool Respiratory Assessment Measure) — Chalut 2000 / Ducharme 2008
// -------------------------------------------------------------------
export const PRAM_SCORE_CALCULATOR = {
    id: 'pram-score',
    title: 'PRAM Score',
    subtitle: 'Pediatric Respiratory Assessment Measure (Chalut/Ducharme)',
    description: 'Validated 5-component, 0-12 point pediatric asthma severity score for children 2-17 years old. Use to risk-stratify treatment intensity and disposition. Sensitivity/specificity >85% for moderate-severe exacerbation. Recalculate at 60 minutes after initial treatment — trajectory matters more than absolute score. A silent chest or AMS overrides the score regardless of total points.',
    fields: [
        {
            name: 'suprasternal',
            label: 'Suprasternal retractions',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Present', points: 2 },
            ],
        },
        {
            name: 'scalene',
            label: 'Scalene muscle contraction',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Present', points: 2 },
            ],
        },
        {
            name: 'air-entry',
            label: 'Air entry',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal', points: 0 },
                { label: 'Decreased at bases', points: 1 },
                { label: 'Widespread decrease', points: 2 },
                { label: 'Absent / minimal', points: 3 },
            ],
        },
        {
            name: 'wheezing',
            label: 'Wheezing',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Expiratory only', points: 1 },
                { label: 'Inspiratory + expiratory', points: 2 },
                { label: 'Audible without stethoscope OR silent chest', points: 3 },
            ],
        },
        {
            name: 'spo2',
            label: 'O\u2082 saturation on room air',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '\u226595%', points: 0 },
                { label: '92-94%', points: 1 },
                { label: '<92%', points: 2 },
            ],
        },
    ],
    results: [
        { min: -Infinity, max: 4, label: 'PRAM 0-3', risk: 'Mild', mortality: 'Mild exacerbation. Albuterol MDI+spacer 4-8 puffs OR nebulized 0.15 mg/kg q20min x 3; oral dexamethasone 0.6 mg/kg (max 16 mg) x 1 dose (or prednisolone 1-2 mg/kg/d x 5d). O2 to keep SpO2 \u226592%. Reassess at 60 min. Most discharge home with action plan + PCP follow-up in 2-7 days.', colorVar: '--color-primary' },
        { min: 4, max: 8, label: 'PRAM 4-7', risk: 'Moderate', mortality: 'Moderate exacerbation. Add ipratropium (<20 kg: 250 mcg / \u226520 kg: 500 mcg) nebulized with each of first 3 albuterol doses. IV or PO corticosteroid. O2 to SpO2 \u226592%. Reassess at 60 min — if PRAM remains 4-7 after maximal ED therapy, admit to floor for q2-4h albuterol, IV/PO steroid, monitoring.', colorVar: '--color-warning' },
        { min: 8, max: Infinity, label: 'PRAM 8-12', risk: 'Severe / Life-Threatening', mortality: 'Severe or life-threatening exacerbation. Continuous nebulized albuterol 0.5 mg/kg/hr (10-20 mg/hr) + IV methylprednisolone 1-2 mg/kg + IV magnesium sulfate 25-75 mg/kg (max 2 g) over 20 min. IM epinephrine 0.01 mg/kg if SABA failing or anaphylaxis suspected. If refractory: IV terbutaline 10 mcg/kg load \u2192 0.1-10 mcg/kg/min infusion, heliox 70/30, NIV with ketamine sedation. Intubate with ketamine 1-2 mg/kg + roc 1.2 mg/kg only as last resort. Admit PICU.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'PRAM 0-3 mild / 4-7 moderate / 8-12 severe. Validated 2-17 years. A silent chest, AMS, or SpO2 <90% is life-threatening regardless of total score \u2014 clinical gestalt overrides. Recalculate at 60 min; trajectory > absolute score.',
    citations: [
        'Chalut DS, Ducharme FM, Davis GM. The Preschool Respiratory Assessment Measure (PRAM): a responsive index of acute asthma severity. J Pediatr. 2000;137(6):762-768.',
        'Ducharme FM, Chalut D, Plotnick L, et al. The Pediatric Respiratory Assessment Measure: a valid clinical score for assessing acute asthma severity from toddlers to teenagers. J Pediatr. 2008;152(4):476-480.',
        'Gouin S, Robidas I, Gravel J, Guimont C, Chalut D, Amre D. Prospective evaluation of two clinical scores for acute asthma in children 18 months to 7 years of age. Acad Emerg Med. 2010;17(6):598-603.',
        'EB Medicine. Pediatric Acute Asthma Exacerbation: Evidence-Based Management in the Emergency Department. Pediatric Emergency Medicine Practice. Updated 2024.',
    ],
};
// -------------------------------------------------------------------
// Pediatric DKA Fluid Calculator (Formula-Based)
// -------------------------------------------------------------------
export const PEDS_DKA_FLUID_CALCULATOR = {
    id: 'peds-dka-fluid-calc',
    title: 'Pediatric DKA Fluid Calculator',
    subtitle: 'Holliday-Segar maintenance + 5/7/10% deficit over 24-48h (PECARN-aligned)',
    description: 'Computes maintenance (4-2-1 rule) + deficit by severity, subtracts initial boluses, and outputs hourly drip rate over 24h or 48h. ISPAD 2022 / PECARN FLUID Trial (NEJM 2018).',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg', description: 'Weight in kg' },
        {
            name: 'severity',
            label: 'DKA Severity (deficit %)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Mild (5% deficit)', points: 5 },
                { label: 'Moderate (7% deficit)', points: 7 },
                { label: 'Severe (10% deficit)', points: 10 },
            ],
        },
        {
            name: 'replacement-window',
            label: 'Replacement window',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Over 24 hours (PECARN fast arm)', points: 24 },
                { label: 'Over 48 hours (PECARN slow arm / ISPAD)', points: 48 },
            ],
        },
        { name: 'bolus-given', label: 'Initial bolus already given', type: 'number', points: 0, valueIsPoints: true, unit: 'mL', description: 'Total mL of resuscitation boluses already given' },
    ],
    results: [],
    thresholdNote: 'PECARN FLUID Trial (NEJM 2018) showed fluid rate and NaCl content do NOT change neurologic outcomes. ISPAD 2022 endorses replacement over 24-48h. Reassess hourly; trend corrected Na (should rise as glucose falls).',
    citations: [
        'Glaser N et al. ISPAD Clinical Practice Consensus Guidelines 2022: DKA and HHS. Pediatr Diabetes. 2022;23(7):835-856.',
        'Kuppermann N et al. Clinical Trial of Fluid Infusion Rates for Pediatric DKA (PECARN FLUID). N Engl J Med. 2018;378:2275-2287.',
        'Holliday MA, Segar WE. Maintenance need for water in parenteral fluid therapy. Pediatrics. 1957;19(5):823-832.',
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        const deficitPct = values['severity'] || 0;
        const hours = values['replacement-window'] || 0;
        const bolus = values['bolus-given'] || 0;
        if (weight <= 0 || deficitPct <= 0 || hours <= 0) {
            return {
                value: '--',
                label: 'Enter values',
                description: 'Enter weight, severity, and replacement window to calculate fluid plan.',
                colorVar: '--color-text-muted',
            };
        }
        // Holliday-Segar maintenance (mL/hr)
        let maintHr = 0;
        if (weight <= 10) {
            maintHr = 4 * weight;
        }
        else if (weight <= 20) {
            maintHr = 40 + 2 * (weight - 10);
        }
        else {
            maintHr = 60 + 1 * (weight - 20);
        }
        const maint24 = maintHr * 24;
        const maintTotal = maintHr * hours;
        // Deficit (mL)
        const deficitMl = weight * deficitPct * 10;
        // Net replacement after subtracting bolus
        const netDeficit = Math.max(0, deficitMl - bolus);
        const totalVolume = maintTotal + netDeficit;
        const dripRate = Math.round(totalVolume / hours);
        const description = `**MAINTENANCE (Holliday-Segar 4-2-1):**\n- Hourly rate: **${maintHr} mL/hr**\n- 24h volume: ${maint24} mL\n\n**DEFICIT (${deficitPct}% of body weight):**\n- ${weight} kg × ${deficitPct}% × 10 = **${deficitMl} mL**\n- Less bolus given (${bolus} mL): **${netDeficit} mL** to replace\n\n**REPLACEMENT (${hours}h window):**\n- Maintenance over ${hours}h: ${maintTotal} mL\n- + Net deficit: ${netDeficit} mL\n- **Total: ${totalVolume} mL → drip rate ${dripRate} mL/hr**\n\n**FLUID:** 0.9% NS for first 4-6h (ISPAD), then 0.45% NS + 20-40 mEq/L KCl + dextrose per protocol. Add KCl once K <5.5 with UOP. PECARN: rate and Na content do NOT change neuro outcomes.`;
        return {
            value: `${dripRate} mL/hr`,
            label: 'Drip Rate',
            description,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Muir Cerebral Edema Criteria Calculator (Weighted Sum)
// -------------------------------------------------------------------
export const MUIR_CEREBRAL_EDEMA_CALCULATOR = {
    id: 'muir-cerebral-edema',
    title: 'Muir Cerebral Edema Criteria',
    subtitle: 'Bedside diagnosis of cerebral edema in pediatric DKA (92% sens, 96% spec)',
    description: 'Toggle each criterion present. Diagnose if ANY 1 diagnostic OR ANY 2 major OR 1 major + 2 minor are met. Muir AB et al. Diabetes Care 2004;27(7):1541-6.',
    fields: [
        // Diagnostic criteria (each worth 100 points — any one alone = diagnosis)
        { name: 'd-motor-verbal', label: 'Abnormal motor or verbal response to pain', type: 'toggle', points: 100, description: 'DIAGNOSTIC criterion' },
        { name: 'd-posturing', label: 'Decorticate or decerebrate posturing', type: 'toggle', points: 100, description: 'DIAGNOSTIC criterion' },
        { name: 'd-cranial-nerve', label: 'Cranial nerve palsy (especially III, IV, VI)', type: 'toggle', points: 100, description: 'DIAGNOSTIC criterion' },
        { name: 'd-respiratory', label: 'Abnormal neurogenic respiratory pattern (grunting, Cheyne-Stokes, apneusis)', type: 'toggle', points: 100, description: 'DIAGNOSTIC criterion' },
        // Major criteria (each 10 points — any 2 = diagnosis)
        { name: 'm-altered', label: 'Altered mentation / fluctuating LOC', type: 'toggle', points: 10, description: 'MAJOR criterion' },
        { name: 'm-bradycardia', label: 'Sustained HR deceleration >20 bpm (not from volume/sleep)', type: 'toggle', points: 10, description: 'MAJOR criterion' },
        { name: 'm-incontinence', label: 'Age-inappropriate incontinence', type: 'toggle', points: 10, description: 'MAJOR criterion' },
        // Minor criteria (each 1 point — 1 major + 2 minor = diagnosis)
        { name: 'mi-vomiting', label: 'Vomiting (recurrence after initial improvement)', type: 'toggle', points: 1, description: 'MINOR criterion' },
        { name: 'mi-headache', label: 'Headache', type: 'toggle', points: 1, description: 'MINOR criterion' },
        { name: 'mi-lethargy', label: 'Lethargy / difficult to arouse', type: 'toggle', points: 1, description: 'MINOR criterion' },
        { name: 'mi-dbp', label: 'Diastolic BP >90 mmHg', type: 'toggle', points: 1, description: 'MINOR criterion' },
        { name: 'mi-age', label: 'Age <5 years', type: 'toggle', points: 1, description: 'MINOR criterion' },
    ],
    results: [],
    thresholdNote: 'Diagnose cerebral edema if: ANY 1 diagnostic OR ANY 2 major OR 1 major + 2 minor. Sensitivity 92%, specificity 96% (Muir 2004). Treat IMMEDIATELY — do not wait for imaging (~40% of initial CTs are normal in CE).',
    citations: [
        'Muir AB, Quisling RG, Yang MC, Rosenbloom AL. Cerebral edema in childhood diabetic ketoacidosis: natural history, radiographic findings, and early identification. Diabetes Care. 2004;27(7):1541-1546.',
        'Glaser N et al. Risk factors for cerebral edema in children with DKA. NEJM. 2001;344(4):264-269.',
        'Glaser N et al. ISPAD Clinical Practice Consensus Guidelines 2022: DKA and HHS. Pediatr Diabetes. 2022;23(7):835-856.',
    ],
    computeResult: (values) => {
        // Each toggle field: values[name] returns the points if ON (100/10/1), 0 if OFF
        const diagnosticPts = (values['d-motor-verbal'] || 0) + (values['d-posturing'] || 0)
            + (values['d-cranial-nerve'] || 0) + (values['d-respiratory'] || 0);
        const majorPts = (values['m-altered'] || 0) + (values['m-bradycardia'] || 0) + (values['m-incontinence'] || 0);
        const minorPts = (values['mi-vomiting'] || 0) + (values['mi-headache'] || 0) + (values['mi-lethargy'] || 0)
            + (values['mi-dbp'] || 0) + (values['mi-age'] || 0);
        const diagnosticCount = diagnosticPts / 100;
        const majorCount = majorPts / 10;
        const minorCount = minorPts; // 1 pt each
        let diagnosed = false;
        let triggerLabel = '';
        if (diagnosticCount >= 1) {
            diagnosed = true;
            triggerLabel = `${diagnosticCount} diagnostic criterion${diagnosticCount > 1 ? 's' : ''}`;
        }
        else if (majorCount >= 2) {
            diagnosed = true;
            triggerLabel = `${majorCount} major criteria`;
        }
        else if (majorCount >= 1 && minorCount >= 2) {
            diagnosed = true;
            triggerLabel = `1 major + ${minorCount} minor criteria`;
        }
        if (diagnosed) {
            return {
                value: 'CEREBRAL EDEMA',
                label: 'Treat Immediately',
                description: `**CRITERIA MET (${triggerLabel}):**\n${diagnosticCount} diagnostic / ${majorCount} major / ${minorCount} minor.\n\n**ACT NOW — do not wait for imaging:**\n1. Elevate head of bed to 30°\n2. Mannitol 0.5-1 g/kg IV over 10-15 min **OR** 3% NaCl 5-10 mL/kg IV over 30 min\n3. Intubate if GCS <8 or rapidly declining\n4. Reduce IV fluid rate by 1/3 (do NOT stop insulin)\n5. Head CT after stabilization\n6. PICU transfer + neurosurgery consult\n\n**Sens 92% / Spec 96% (Muir 2004).** ~40% of initial CTs are normal in CE — diagnosis is clinical.`,
                colorVar: '--color-danger',
            };
        }
        const total = diagnosticCount + majorCount + minorCount;
        if (total === 0) {
            return {
                value: '0',
                label: 'No Criteria',
                description: 'No Muir criteria currently met. Continue routine q1-2h neuro checks; recheck after any change in mental status, vomiting, headache, or sustained vital sign trend.',
                colorVar: '--color-primary',
            };
        }
        return {
            value: `${diagnosticCount}D / ${majorCount}M / ${minorCount}m`,
            label: 'Sub-threshold — Watch Closely',
            description: `**Criteria present but below diagnostic threshold:**\n${diagnosticCount} diagnostic / ${majorCount} major / ${minorCount} minor.\n\n**NOT YET DIAGNOSTIC — but lower threshold to treat:**\n- Recheck q30-60 min while symptoms present\n- Document trend; deterioration → treat as cerebral edema\n- Consider PICU even without full criteria if 1 major + 1 minor + age <5 + new-onset + pH <7.10\n- Bedside mannitol and 3% NaCl should be drawn up and ready`,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// Pediatric ETT Size Calculator
// -------------------------------------------------------------------
export const PEDS_ETT_SIZE_CALCULATOR = {
    id: 'peds-ett-size',
    title: 'Pediatric ETT Size',
    subtitle: 'Cuffed and uncuffed tube size, depth, and kit',
    description: 'Age-based endotracheal tube sizing using the PALS cuffed formula (age/4) + 3.5, with insertion depth, suction catheter size, and blade size. Under 1 year the formula does not apply and fixed infant sizes are used instead (under 1 month: use Neonate Numbers).',
    fields: [
        { name: 'age-years', label: 'Age', type: 'number', points: 0, valueIsPoints: true, unit: 'years', description: 'Whole years. Use 0 for infants under 12 months and fill in the months field.' },
        { name: 'age-months', label: 'Age if under 1 year', type: 'number', points: 0, valueIsPoints: true, unit: 'months', description: 'Only if under 1 year old. Leave at 0 otherwise.' },
    ],
    results: [],
    thresholdNote: 'Formulas are estimates for children 1 year and older. Under 1 year use the fixed neonatal/infant sizes shown, not the formula — (age/4)+3.5 extrapolates to nonsense below 1 year. Length-based resuscitation tape (Broselow) outperforms age-based formulas and is preferred when available. Two cuffed formulas are in the literature: PALS/AHA uses (age/4)+3.5; Khine et al. (1997) proposed (age/4)+3.0 and it is still quoted by some references — this app follows PALS, matching the consult. Depth by 3 × ID misplaces the tube in roughly 15–25% of children, so waveform capnography plus a post-intubation chest film are mandatory regardless of what this calculator says. In craniofacial anomalies, subglottic stenosis, Down syndrome, or prior prolonged intubation, all formulas fail — size down and have ENT available.',
    citations: [
        'Topjian AA, Raymond TT, Atkins D, et al. Part 4: Pediatric Basic and Advanced Life Support: 2020 AHA Guidelines for CPR and ECC. Circulation. 2020;142(16_suppl_2):S469-S523. PMID 33081526.',
        'Khine HH, Corddry DH, Kettrick RG, et al. Comparison of cuffed and uncuffed endotracheal tubes in young children during general anesthesia. Anesthesiology. 1997;86(3):627-631. PMID 9066329.',
        'Cole F. Pediatric formulas for the anesthesiologist. AMA J Dis Child. 1957;94(6):672-673. PMID 13478296.',
        'Phipps LM, Thomas NJ, Gilmore RK, et al. Prospective assessment of guidelines for determining appropriate depth of endotracheal tube placement in children. Pediatr Crit Care Med. 2005;6(5):519-522. PMID 16148809.',
    ],
    computeResult: (values) => {
        const years = values['age-years'] || 0;
        const months = values['age-months'] || 0;
        const commonTail = '\n\n**CUFF PRESSURE:** keep **<20–25 cm H₂O**. Measure it with a manometer — do not palpate the pilot balloon.\n\n**CONFIRM PLACEMENT:**\n• **Waveform capnography — mandatory, not optional**\n• Bilateral breath sounds, symmetric chest rise\n• CXR: tip between the clavicles and the carina\n\n**LENGTH-BASED TAPE BEATS AGE FORMULAS.** If a Broselow tape is available, use it and treat this as a cross-check only.';
        if (years <= 0 && months <= 0) {
            return {
                value: '--',
                label: 'Enter the age',
                description: 'Enter age in **whole years**, or — if the child is under 1 year — enter **months** and leave years at 0.\n\nThe formula (age/4) + 3.5 is not valid below 1 year and will oversize the tube.',
                colorVar: '--color-text-muted',
            };
        }
        // Hard reject: fractional years under 1. A 6-month-old entered as "6" computes a 5.0 mm
        // tube — grossly oversized, and forcing it causes subglottic injury.
        if (years > 0 && years < 1) {
            return {
                value: '⚠',
                label: 'Use the months field',
                description: `**${years} in the YEARS field is under 1 year.**\n\nThe formula does not work below 1 year. Set **years to 0** and enter the age in the **months** field instead.\n\nThis matters: a 6-month-old entered as "6" years computes a **5.0 mm** tube. That is grossly oversized for an infant, and forcing it causes subglottic injury.`,
                colorVar: '--color-danger',
            };
        }
        if (years < 1) {
            // Under 1 month: the NRP neonate sizing (weight and gestational age), not this table.
            if (months < 1) {
                return {
                    value: 'Neonate',
                    label: 'Under 1 month: use Neonate Numbers',
                    description: '**Under 1 month: use the [Neonate Numbers (<3 kg)](#/calculator/neo-numbers) tool.** Newborn tubes are uncuffed and sized by weight and gestational age (2.5 mm under 1 kg, 3.0 mm at 1 to under 2 kg, 3.5 mm at 2 to under 3 kg, 3.5-4.0 mm at 3 kg and over), with depth from the Kempley table.\n\nThis calculator\'s infant table starts at 1 month.',
                    colorVar: '--color-decision-active',
                };
            }
            // Fixed infant table (1-11 months), NOT formula-derived.
            const cuffed = '3.5';
            const uncuffed = '3.5–4.0';
            const depth = '10–11';
            return {
                value: `${cuffed} mm`,
                label: 'Infant 1–11 months — fixed size',
                description: `**CUFFED ETT ${cuffed} mm ID** — fixed size, **not** formula-derived.\n\n**UNCUFFED (if cuffed unavailable):** ${uncuffed} mm\n**DEPTH AT THE LIP:** **${depth} cm**\n\n**WHY NO FORMULA:** (age/4) + 3.5 extrapolates to 3.5 mm at birth and is simply wrong below 1 year. Infant sizing comes from a fixed table.\n\n**KIT:**\n• Suction catheter: **6–8 Fr**\n• Laryngoscope blade: **Miller 0–1** (straight blade preferred in infants)\n• Stylet, and one size above and below open at the bedside${commonTail}`,
                colorVar: '--color-decision-active',
            };
        }
        const cuffedID = Math.round(((years / 4) + 3.5) * 2) / 2;
        const uncuffedID = Math.round(((years / 4) + 4.0) * 2) / 2;
        const depthCm = Math.round(cuffedID * 3 * 10) / 10;
        const altDepth = Math.round(((years / 2) + 12) * 10) / 10;
        const suctionFr = Math.round(cuffedID * 2);
        const blade = years <= 2 ? 'Miller 1 / Mac 1' : years <= 8 ? 'Miller 2 / Mac 2' : 'Miller 2 / Mac 3';
        const altLine = years > 2
            ? `\n• Cross-check: (age/2) + 12 = **${altDepth} cm**`
            : '\n• The (age/2) + 12 cross-check is for age >2 years only — not applicable here';
        return {
            value: `${cuffedID.toFixed(1)} mm`,
            label: `Age ${years} — cuffed ETT`,
            description: `**PRIMARY: ${cuffedID.toFixed(1)} mm cuffed** — (age/4) + 3.5\n**BACKUP:** have **${(cuffedID - 0.5).toFixed(1)}** and **${(cuffedID + 0.5).toFixed(1)}** open at the bedside\n\n**UNCUFFED (if cuffed unavailable):** ${uncuffedID.toFixed(1)} mm — (age/4) + 4\n\n**DEPTH AT THE LIP: ${depthCm} cm** (3 × tube ID)${altLine}\n• **This estimate is wrong 15–25% of the time.** Confirm every time.\n• This is **lip** depth. Nasal placement runs 2–3 cm deeper.\n\n**KIT:**\n• Suction catheter: **${suctionFr} Fr** (2 × tube ID — French, not mm)\n• Laryngoscope blade: **${blade}**\n• Stylet, bougie, and one size above and below\n\n**TWO FORMULAS EXIST.** PALS/AHA uses (age/4) + 3.5, which is what this consult teaches. Khine (1997) proposed (age/4) + 3.0 and is still quoted by some references — a half-size difference.${commonTail}`,
            colorVar: '--color-decision-active',
        };
    },
};
