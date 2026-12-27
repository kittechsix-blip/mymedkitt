export const ATLANTA_SEVERITY_CALCULATOR = {
    id: 'atlanta-severity',
    title: 'Atlanta Classification',
    subtitle: 'Revised Atlanta Classification of Acute Pancreatitis Severity (2012)',
    description: 'Classifies acute pancreatitis into mild, moderately severe, and severe based on organ failure duration and local/systemic complications. Guides disposition and management intensity.',
    fields: [
        {
            name: 'organ_failure',
            label: 'Organ Failure',
            type: 'select',
            points: 0,
            description: 'Respiratory (PaO₂/FiO₂ ≤300), Renal (Cr ≥1.9), Cardiovascular (SBP <90 despite fluids)',
            selectOptions: [
                { label: 'No organ failure', points: 0 },
                { label: 'Transient organ failure (<48 hours)', points: 1 },
                { label: 'Persistent organ failure (≥48 hours)', points: 2 },
            ],
        },
        {
            name: 'local_complications',
            label: 'Local Complications',
            type: 'select',
            points: 0,
            description: 'Acute peripancreatic fluid collection, pancreatic pseudocyst, acute necrotic collection, walled-off necrosis',
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Present (fluid collection, necrosis, pseudocyst)', points: 1 },
            ],
        },
        {
            name: 'systemic_complications',
            label: 'Systemic Complications',
            type: 'select',
            points: 0,
            description: 'Exacerbation of pre-existing comorbidity (e.g., CAD → ACS, CKD → acute renal failure, COPD → respiratory failure)',
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Present (exacerbation of comorbidity)', points: 1 },
            ],
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 1,
            label: 'Mild',
            risk: 'Mild Acute Pancreatitis',
            mortality: 'No organ failure, no local or systemic complications. Mortality <1%. Floor admission. Early oral feeding. Same-admission cholecystectomy if gallstone etiology.',
            colorVar: '--color-primary',
        },
        {
            min: 1,
            max: 2,
            label: 'Moderately Severe',
            risk: 'Moderately Severe',
            mortality: 'Transient organ failure (<48h) AND/OR local/systemic complications. Mortality ~2-5%. Step-down or monitored bed. Serial reassessment for progression to severe.',
            colorVar: '--color-warning',
        },
        {
            min: 2,
            max: Infinity,
            label: 'Severe',
            risk: 'Severe Acute Pancreatitis',
            mortality: 'Persistent organ failure (≥48 hours). Mortality ~17-30%. ICU admission mandatory. Goal-directed resuscitation. Early enteral nutrition. Delay intervention for necrosis.',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'Severe AP (persistent organ failure ≥48h): ICU admission, aggressive monitoring, early enteral nutrition, delay surgical intervention for necrotizing complications.',
    citations: [
        'Banks PA, et al. Classification of acute pancreatitis—2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102-111.',
        'IAP/APA evidence-based guidelines for the management of acute pancreatitis. Pancreatology. 2013;13(4 Suppl 2):e1-e15.',
    ],
};
export const MODIFIED_MARSHALL_CALCULATOR = {
    id: 'modified-marshall',
    title: 'Modified Marshall Score',
    subtitle: 'Organ Failure Assessment for Acute Pancreatitis',
    description: 'Assesses organ failure in three systems (respiratory, renal, cardiovascular) on a 0-4 scale. Score ≥2 in any system defines organ failure. Used in the Revised Atlanta Classification to stratify severity. Simple enough for bedside use.',
    fields: [
        {
            name: 'respiratory',
            label: 'Respiratory — PaO₂/FiO₂',
            type: 'select',
            points: 0,
            description: 'PaO₂/FiO₂ ratio (normal >400)',
            selectOptions: [
                { label: '>400 — Normal', points: 0 },
                { label: '301-400 — Mild impairment', points: 1 },
                { label: '201-300 — Organ failure', points: 2 },
                { label: '101-200 — Severe failure', points: 3 },
                { label: '≤100 — Critical failure', points: 4 },
            ],
        },
        {
            name: 'renal',
            label: 'Renal — Creatinine (mg/dL)',
            type: 'select',
            points: 0,
            description: 'Serum creatinine',
            selectOptions: [
                { label: '≤1.4 — Normal', points: 0 },
                { label: '1.5-1.8 — Mild impairment', points: 1 },
                { label: '1.9-3.6 — Organ failure', points: 2 },
                { label: '3.7-4.9 — Severe failure', points: 3 },
                { label: '≥5.0 — Critical failure', points: 4 },
            ],
        },
        {
            name: 'cardiovascular',
            label: 'Cardiovascular — SBP (mmHg)',
            type: 'select',
            points: 0,
            description: 'Systolic blood pressure (not fluid-responsive)',
            selectOptions: [
                { label: '>90 — Normal', points: 0 },
                { label: '<90, fluid responsive', points: 1 },
                { label: '<90, not fluid responsive', points: 2 },
                { label: '<90, pH <7.3', points: 3 },
                { label: '<90, pH <7.2', points: 4 },
            ],
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 2,
            label: 'No Organ Failure',
            risk: 'No Organ Failure',
            mortality: 'No system scores ≥2. No organ failure by Modified Marshall criteria. Classify as mild AP if no local complications.',
            colorVar: '--color-primary',
        },
        {
            min: 2,
            max: 5,
            label: 'Organ Failure Present',
            risk: 'Organ Failure',
            mortality: 'Score ≥2 in at least one system = organ failure. If transient (<48h): moderately severe AP. If persistent (≥48h): severe AP. ICU disposition warranted.',
            colorVar: '--color-warning',
        },
        {
            min: 5,
            max: Infinity,
            label: 'Multi-Organ Failure',
            risk: 'Multi-Organ Failure',
            mortality: 'Multiple systems with score ≥2. Multi-organ failure carries mortality >30%. ICU mandatory. Consider early transfer to tertiary center with surgical and interventional capabilities.',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'Any system score ≥2 = organ failure. Reassess at 48 hours — transient (<48h) vs persistent (≥48h) organ failure determines Atlanta severity classification.',
    citations: [
        'Marshall JC, et al. Multiple organ dysfunction score: a reliable descriptor of a complex clinical outcome. Crit Care Med. 1995;23(10):1638-1652.',
        'Banks PA, et al. Classification of acute pancreatitis—2012: revision of the Atlanta classification. Gut. 2013;62(1):102-111.',
    ],
};
export const AP_FLUID_RATE_CALCULATOR = {
    id: 'ap-fluid-rate',
    title: 'AP Fluid Calculator',
    subtitle: 'Acute Pancreatitis Fluid Resuscitation',
    description: 'Calculates initial fluid resuscitation for acute pancreatitis based on current evidence. Lactated Ringer\'s preferred. Moderate approach: 3-4 L in first 24h. Avoids overresuscitation (associated with worse outcomes per WATERFALL trial).',
    fields: [
        {
            name: 'weight',
            label: 'Patient Weight (kg)',
            type: 'number',
            points: 0,
            unit: 'kg',
            description: 'Actual body weight in kilograms (used for rate calculation)',
        },
        {
            name: 'hypovolemic',
            label: 'Hypovolemia on Presentation',
            type: 'select',
            points: 0,
            description: 'Tachycardia, hypotension, decreased UOP, elevated BUN/Hct',
            selectOptions: [
                { label: 'No — euvolemic on presentation', points: 0 },
                { label: 'Yes — signs of hypovolemia', points: 1 },
            ],
        },
        {
            name: 'severity',
            label: 'Severity Classification',
            type: 'select',
            points: 0,
            description: 'Per Revised Atlanta Classification',
            selectOptions: [
                { label: 'Mild AP', points: 0 },
                { label: 'Moderately Severe AP', points: 1 },
                { label: 'Severe AP', points: 2 },
            ],
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 1,
            label: 'Standard Resuscitation',
            risk: 'Moderate Fluid Strategy',
            mortality: '',
            colorVar: '--color-primary',
        },
        {
            min: 1,
            max: 2,
            label: 'Aggressive Monitoring',
            risk: 'Goal-Directed Fluid Strategy',
            mortality: '',
            colorVar: '--color-warning',
        },
        {
            min: 2,
            max: Infinity,
            label: 'ICU Fluid Management',
            risk: 'ICU Goal-Directed Strategy',
            mortality: '',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'LR preferred over NS (de Madaria, Lancet Gastro Hepatol 2022). Moderate resuscitation (1.5 mL/kg/hr) superior to aggressive (3 mL/kg/hr) per WATERFALL trial. Bolus 10 mL/kg over 2h if hypovolemic. Goal: UOP >0.5 mL/kg/hr, decreasing BUN.',
    citations: [
        'de Madaria E, et al. Aggressive or Moderate Fluid Resuscitation in Acute Pancreatitis (WATERFALL). N Engl J Med. 2022;387(11):989-1000.',
        'ACG Clinical Guideline: Management of Acute Pancreatitis. Am J Gastroenterol. 2024;119(3):419-437.',
    ],
};
export const MCTSI_CALCULATOR = {
    id: 'mctsi',
    title: 'Modified CTSI',
    subtitle: 'Modified CT Severity Index for Acute Pancreatitis',
    description: 'Scores contrast-enhanced CT findings to predict severity, morbidity, and mortality in acute pancreatitis. Combines inflammation grade (0-4) with necrosis extent (0-4) and extrapancreatic complications (0-2). Total 0-10.',
    fields: [
        {
            name: 'inflammation',
            label: 'Pancreatic Inflammation',
            type: 'select',
            points: 0,
            description: 'CT findings of pancreatic and peripancreatic inflammation',
            selectOptions: [
                { label: 'Normal pancreas', points: 0 },
                { label: 'Intrinsic pancreatic abnormalities only (enlargement, edema)', points: 2 },
                { label: 'Peripancreatic fat stranding or fluid collection', points: 4 },
            ],
        },
        {
            name: 'necrosis',
            label: 'Pancreatic Necrosis',
            type: 'select',
            points: 0,
            description: 'Non-enhancing areas of pancreatic parenchyma on contrast CT',
            selectOptions: [
                { label: 'No necrosis', points: 0 },
                { label: '≤30% necrosis', points: 2 },
                { label: '>30% necrosis', points: 4 },
            ],
        },
        {
            name: 'extrapancreatic',
            label: 'Extrapancreatic Complications',
            type: 'select',
            points: 0,
            description: 'Pleural effusion, ascites, vascular complications, parenchymal complications, GI tract involvement',
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'One complication (e.g., pleural effusion OR ascites)', points: 2 },
            ],
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 3,
            label: 'MCTSI 0-2',
            risk: 'Mild',
            mortality: 'Mortality ~3%. Low morbidity. Supportive care. Likely edematous/interstitial pancreatitis.',
            colorVar: '--color-primary',
        },
        {
            min: 3,
            max: 5,
            label: 'MCTSI 4',
            risk: 'Moderate',
            mortality: 'Mortality ~6%. Moderate morbidity. Close monitoring. May develop local complications requiring delayed intervention.',
            colorVar: '--color-warning',
        },
        {
            min: 5,
            max: 7,
            label: 'MCTSI 6',
            risk: 'Moderately Severe',
            mortality: 'Mortality ~11%. Significant morbidity (organ failure, need for intervention ~40%). ICU/step-down admission.',
            colorVar: '--color-warning',
        },
        {
            min: 7,
            max: Infinity,
            label: 'MCTSI 8-10',
            risk: 'Severe',
            mortality: 'Mortality ~17%+. High morbidity (organ failure ~65%, intervention ~70%). ICU admission. Early GI/surgical consultation. Anticipate need for step-up approach.',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'MCTSI ≥6: High morbidity and mortality. ICU admission, close monitoring for organ failure, anticipate need for intervention (drain → debride if worsening). CT best obtained >72h from onset for accurate necrosis assessment.',
    citations: [
        'Mortele KJ, et al. A modified CT severity index for evaluating acute pancreatitis: improved correlation with patient outcome. AJR Am J Roentgenol. 2004;183(5):1261-1265.',
        'Bollen TL, et al. The Atlanta Classification of acute pancreatitis revisited. Br J Surg. 2008;95(1):6-21.',
    ],
};
export const INFECTED_NECROSIS_STEP_CALCULATOR = {
    id: 'infected-necrosis-step',
    title: 'Step-Up Decision Aid',
    subtitle: 'Step-Up Approach for Infected Pancreatic Necrosis',
    description: 'Guides the step-up approach to managing infected pancreatic necrosis: antibiotics → percutaneous/endoscopic drainage → minimally invasive necrosectomy → open necrosectomy. Based on the PANTER trial and subsequent evidence. Key principle: delay intervention and escalate only when the current step fails.',
    fields: [
        {
            name: 'abx_response',
            label: 'Response to IV Antibiotics',
            type: 'select',
            points: 0,
            description: 'Clinical response after 48-72 hours of appropriate IV antibiotics (carbapenems or fluoroquinolone + metronidazole)',
            selectOptions: [
                { label: 'Improving — decreasing fever, WBC, procalcitonin', points: 0 },
                { label: 'No improvement or worsening after 48-72h', points: 1 },
            ],
        },
        {
            name: 'collection_maturity',
            label: 'Collection Maturity',
            type: 'select',
            points: 0,
            description: 'Walled-off necrosis (WON) typically matures >4 weeks from onset',
            selectOptions: [
                { label: '<4 weeks — acute necrotic collection (not yet walled-off)', points: 0 },
                { label: '≥4 weeks — walled-off necrosis (WON) present', points: 1 },
            ],
        },
        {
            name: 'drain_response',
            label: 'Response to Drainage',
            type: 'select',
            points: 0,
            description: 'Clinical response to percutaneous or endoscopic drainage',
            selectOptions: [
                { label: 'Not yet drained / N/A', points: 0 },
                { label: 'Improving after drainage', points: 0 },
                { label: 'No improvement after drainage', points: 1 },
            ],
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 1,
            label: 'Step 1: Antibiotics',
            risk: 'Continue Antibiotics',
            mortality: 'Continue IV antibiotics. Carbapenems (meropenem/imipenem) first-line, or ciprofloxacin + metronidazole. ~35% of patients improve with antibiotics alone without drainage. Reassess in 48-72 hours.',
            colorVar: '--color-primary',
        },
        {
            min: 1,
            max: 2,
            label: 'Step 2: Drainage',
            risk: 'Percutaneous/Endoscopic Drainage',
            mortality: 'Antibiotics failed or collection mature enough for drainage. Preferred approaches: EUS-guided transmural drainage (endoscopic) or CT-guided percutaneous drainage. Wait for WON maturation (>4 weeks) if clinically stable. ~35% resolve with drain + antibiotics.',
            colorVar: '--color-warning',
        },
        {
            min: 2,
            max: Infinity,
            label: 'Step 3: Necrosectomy',
            risk: 'Surgical Necrosectomy',
            mortality: 'Drainage failed. Escalate to minimally invasive necrosectomy: video-assisted retroperitoneal debridement (VARD) or endoscopic necrosectomy. Open necrosectomy only as last resort. Mortality 15-40% at this stage. Multidisciplinary team essential.',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'DELAY is the key principle. The longer you can delay intervention, the better outcomes. Walled-off necrosis (>4 weeks) is much safer to approach than acute necrotic collections. Per PANTER trial: step-up approach reduces new-onset organ failure by 56% vs primary open necrosectomy.',
    citations: [
        'van Santvoort HC, et al. A Step-up Approach or Open Necrosectomy for Necrotizing Pancreatitis (PANTER). N Engl J Med. 2010;362(16):1491-1502.',
        'van Brunschot S, et al. Endoscopic or surgical step-up approach for infected necrotising pancreatitis (TENSION): a multicentre randomised trial. Lancet. 2018;391(10115):51-58.',
    ],
};
// -------------------------------------------------------------------
// Hepatitis / Elevated Liver Enzymes
// -------------------------------------------------------------------
export const HEP_R_FACTOR_CALCULATOR = {
    id: 'hep-r-factor',
    title: 'R-Factor (Liver Injury Pattern)',
    subtitle: 'Classify hepatocellular vs cholestatic vs mixed',
    description: 'R = (ALT ÷ ALT-ULN) ÷ (ALP ÷ ALP-ULN). >5 hepatocellular, 2–5 mixed, <2 cholestatic. Drives the differential branch.',
    fields: [
        { name: 'alt', label: 'ALT (patient value)', type: 'number', points: 0, unit: 'IU/L' },
        { name: 'alt-uln', label: 'ALT upper limit of normal (ULN)', type: 'number', points: 0, unit: 'IU/L', description: 'Lab-specific; commonly ~40' },
        { name: 'alp', label: 'ALP (patient value)', type: 'number', points: 0, unit: 'IU/L' },
        { name: 'alp-uln', label: 'ALP upper limit of normal (ULN)', type: 'number', points: 0, unit: 'IU/L', description: 'Lab-specific; commonly ~120' },
    ],
    results: [],
    thresholdNote: 'R >5 hepatocellular · 2–5 mixed · <2 cholestatic. Confirm cholestatic ALP source with GGT.',
    citations: [
        'Kwo PY, et al. ACG Clinical Guideline: Evaluation of Abnormal Liver Chemistries. Am J Gastroenterol. 2017;112(1):18-35.',
    ],
    computeResult: (values) => {
        const alt = values['alt'] || 0;
        const altUln = values['alt-uln'] || 0;
        const alp = values['alp'] || 0;
        const alpUln = values['alp-uln'] || 0;
        if (!alt || !altUln || !alp || !alpUln) {
            return { value: '—', label: 'Enter ALT, ALP, and both ULNs', description: 'All four values are required to compute R.', colorVar: '--color-muted' };
        }
        const r = (alt / altUln) / (alp / alpUln);
        const rStr = r.toFixed(1);
        if (r > 5) {
            return { value: `R = ${rStr}`, label: 'Hepatocellular pattern', description: 'R >5 → transaminase-predominant injury. Work the hepatocellular branch: viral, alcohol (AST:ALT >2:1), ischemic (ALT in thousands), drug/toxin (incl. APAP), MASLD, autoimmune, Wilson/hemochromatosis.', colorVar: '--color-danger' };
        }
        if (r < 2) {
            return { value: `R = ${rStr}`, label: 'Cholestatic pattern', description: 'R <2 → ALP-predominant. Confirm hepatic source with GGT, then split extrahepatic/obstructive (image ducts) vs intrahepatic (PBC, PSC, drug, infiltrative).', colorVar: '--color-warning' };
        }
        return { value: `R = ${rStr}`, label: 'Mixed pattern', description: 'R 2–5 → mixed. Most often DILI or evolving/resolving viral hepatitis. Manage by dominant features and recheck the LFT trend.', colorVar: '--color-primary' };
    },
};
export const HEP_GGT_SOURCE_CALCULATOR = {
    id: 'hep-ggt-source',
    title: 'GGT Source Interpreter',
    subtitle: 'Is an elevated ALP coming from the liver?',
    description: 'When ALP is high, GGT confirms whether the source is hepatobiliary or non-hepatic (bone, growth, placenta).',
    fields: [
        {
            name: 'alp',
            label: 'ALP',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'ALP normal', points: 1 },
                { label: 'ALP elevated', points: 2 },
            ],
        },
        {
            name: 'ggt',
            label: 'GGT',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'GGT normal', points: 1 },
                { label: 'GGT elevated', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'GGT confirms a hepatobiliary source for an elevated ALP. Normal GGT with high ALP → look outside the liver.',
    citations: [
        'Kwo PY, et al. ACG Clinical Guideline: Evaluation of Abnormal Liver Chemistries. Am J Gastroenterol. 2017;112(1):18-35.',
    ],
    computeResult: (values) => {
        const alp = values['alp'];
        const ggt = values['ggt'];
        if (!alp || !ggt) {
            return { value: '—', label: 'Select ALP and GGT status', description: 'Choose both to interpret the source.', colorVar: '--color-muted' };
        }
        if (alp === 2 && ggt === 2) {
            return { value: 'Hepatobiliary', label: 'ALP high + GGT high', description: 'Both elevated → hepatobiliary source confirmed. Pursue the cholestatic differential (extrahepatic obstruction vs intrahepatic PBC/PSC/drug/infiltrative).', colorVar: '--color-warning' };
        }
        if (alp === 2 && ggt === 1) {
            return { value: 'Non-hepatic ALP', label: 'ALP high + GGT normal', description: 'High ALP with a normal GGT points away from the liver: bone (Paget, fracture, mets, vitamin D deficiency), growth in children/adolescents, or placenta in pregnancy. Liver workup not indicated.', colorVar: '--color-success' };
        }
        if (alp === 1 && ggt === 2) {
            return { value: 'Isolated GGT', label: 'GGT high + ALP normal', description: 'Isolated GGT elevation is nonspecific — alcohol, enzyme-inducing drugs, or fatty liver. Correlate clinically; not diagnostic alone.', colorVar: '--color-primary' };
        }
        return { value: 'Normal', label: 'ALP + GGT normal', description: 'No biochemical evidence of cholestasis.', colorVar: '--color-success' };
    },
};
export const HEP_VIRAL_SEROLOGY_CALCULATOR = {
    id: 'hep-viral-serology',
    title: 'Viral Hepatitis Serology Interpreter',
    subtitle: 'Hep B & C panels → acute / chronic / immune / cleared',
    description: 'Enter the serology pattern to resolve Hep B status (acute, chronic, vaccinated, resolved, window) and Hep C activity.',
    fields: [
        {
            name: 'hbsag',
            label: 'HBsAg (surface antigen)',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Not tested / NA', points: 0 },
                { label: 'Negative', points: 1 },
                { label: 'Positive', points: 2 },
            ],
        },
        {
            name: 'anti-hbc',
            label: 'Anti-HBc (core antibody)',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Not tested / NA', points: 0 },
                { label: 'Negative', points: 1 },
                { label: 'Positive — IgM (acute)', points: 2 },
                { label: 'Positive — IgG/total', points: 3 },
            ],
        },
        {
            name: 'anti-hbs',
            label: 'Anti-HBs (surface antibody)',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Not tested / NA', points: 0 },
                { label: 'Negative', points: 1 },
                { label: 'Positive', points: 2 },
            ],
        },
        {
            name: 'hcv-ab',
            label: 'HCV antibody',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Not tested / NA', points: 0 },
                { label: 'Negative', points: 1 },
                { label: 'Positive', points: 2 },
            ],
        },
        {
            name: 'hcv-rna',
            label: 'HCV RNA (PCR)',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Not tested / NA', points: 0 },
                { label: 'Negative / undetectable', points: 1 },
                { label: 'Positive / detectable', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'HBsAg + anti-HBc IgM = acute B; HBsAg + anti-HBc IgG (>6 mo) = chronic; anti-HBs only = vaccinated; anti-HBs + anti-HBc = resolved. HCV Ab+ with RNA+ = active.',
    citations: [
        'Terrault NA, et al. AASLD 2018 Hepatitis B Guidance. Hepatology. 2018;67(4):1560-1599.',
        'AASLD-IDSA. HCV Guidance: Testing, Managing, and Treating Hepatitis C. hcvguidelines.org.',
    ],
    computeResult: (values) => {
        const hbsag = values['hbsag'] || 0;
        const hbc = values['anti-hbc'] || 0;
        const hbs = values['anti-hbs'] || 0;
        const hcvAb = values['hcv-ab'] || 0;
        const hcvRna = values['hcv-rna'] || 0;
        const lines = [];
        // Hep B interpretation
        if (hbsag === 2 && hbc === 2) {
            lines.push('HEP B: Acute infection (HBsAg+ / anti-HBc IgM+).');
        }
        else if (hbsag === 2 && hbc === 3) {
            lines.push('HEP B: Chronic infection (HBsAg+ / anti-HBc IgG+ >6 mo).');
        }
        else if (hbsag === 2) {
            lines.push('HEP B: HBsAg+ — active infection; clarify acute vs chronic with anti-HBc IgM.');
        }
        else if (hbsag === 1 && hbs === 2 && (hbc === 2 || hbc === 3)) {
            lines.push('HEP B: Resolved past infection (anti-HBs+ and anti-HBc+, HBsAg−).');
        }
        else if (hbsag === 1 && hbs === 2 && hbc === 1) {
            lines.push('HEP B: Immune from vaccination (anti-HBs+ only).');
        }
        else if (hbsag === 1 && hbs === 1 && (hbc === 2 || hbc === 3)) {
            lines.push('HEP B: Isolated anti-HBc — window period, occult infection, or false positive. Consider HBV DNA.');
        }
        else if (hbsag === 1 && hbs === 1 && hbc === 1) {
            lines.push('HEP B: Susceptible (all negative) — candidate for vaccination.');
        }
        // Hep C interpretation
        if (hcvAb === 2 && hcvRna === 2) {
            lines.push('HEP C: Active infection (Ab+ / RNA+).');
        }
        else if (hcvAb === 2 && hcvRna === 1) {
            lines.push('HEP C: Past/cleared or treated (Ab+ / RNA−).');
        }
        else if (hcvAb === 2 && hcvRna === 0) {
            lines.push('HEP C: Ab+ — confirm activity with HCV RNA.');
        }
        else if (hcvAb === 1) {
            lines.push('HEP C: No antibody detected (consider window period if recent high-risk exposure).');
        }
        if (lines.length === 0) {
            return { value: '—', label: 'Enter serology values', description: 'Select the available results to interpret. Leave untested markers as NA.', colorVar: '--color-muted' };
        }
        const active = lines.some((l) => l.includes('Acute') || l.includes('Chronic') || l.includes('Active') || l.includes('HBsAg+'));
        return {
            value: active ? 'Active' : 'Interpreted',
            label: 'Serology interpretation',
            description: lines.join('\n'),
            colorVar: active ? '--color-danger' : '--color-primary',
        };
    },
};
export const HEP_KINGS_COLLEGE_CALCULATOR = {
    id: 'hep-kings-college',
    title: "King's College Criteria (ALF)",
    subtitle: 'Transplant / transfer criteria for acute liver failure',
    description: "Identify acute liver failure patients who warrant emergency transplant evaluation. Separate criteria for acetaminophen vs non-acetaminophen etiology.",
    fields: [
        {
            name: 'etiology',
            label: 'Etiology',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Acetaminophen (paracetamol)', points: 1 },
                { label: 'Non-acetaminophen', points: 2 },
            ],
        },
        // Acetaminophen criteria
        { name: 'apap-ph', label: 'APAP: arterial pH <7.3 (after resuscitation)', type: 'toggle', points: 0 },
        { name: 'apap-inr', label: 'APAP: INR >6.5 (PT >100 s)', type: 'toggle', points: 0 },
        { name: 'apap-cr', label: 'APAP: creatinine >300 µmol/L (>3.4 mg/dL)', type: 'toggle', points: 0 },
        { name: 'apap-enceph', label: 'APAP: grade III/IV encephalopathy', type: 'toggle', points: 0 },
        // Non-APAP criteria
        { name: 'nonapap-inr', label: 'Non-APAP: INR >6.5 (PT >100 s)', type: 'toggle', points: 0 },
        { name: 'nonapap-etiology', label: 'Non-APAP minor: unfavorable etiology (non-A/non-B, drug, halothane)', type: 'toggle', points: 0 },
        { name: 'nonapap-age', label: 'Non-APAP minor: age <10 or >40', type: 'toggle', points: 0 },
        { name: 'nonapap-jaundice', label: 'Non-APAP minor: jaundice-to-encephalopathy >7 days', type: 'toggle', points: 0 },
        { name: 'nonapap-pt', label: 'Non-APAP minor: INR >3.5 (PT >50 s)', type: 'toggle', points: 0 },
        { name: 'nonapap-bili', label: 'Non-APAP minor: bilirubin >300 µmol/L (>17.5 mg/dL)', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'High specificity (~90%), modest sensitivity (~68%). Transfer early to a transplant center even if criteria are not fully met.',
    citations: [
        "O'Grady JG, et al. Early indicators of prognosis in fulminant hepatic failure. Gastroenterology. 1989;97(2):439-445.",
        'Lee WM, et al. AASLD Position Paper: Management of Acute Liver Failure: Update 2011. Hepatology. 2012;55(3):965-967.',
    ],
    computeResult: (values) => {
        const etiology = values['etiology'];
        if (!etiology) {
            return { value: '—', label: 'Select etiology', description: 'Choose acetaminophen or non-acetaminophen to apply the correct criteria.', colorVar: '--color-muted' };
        }
        if (etiology === 1) {
            const ph = !!values['apap-ph'];
            const inr = !!values['apap-inr'];
            const cr = !!values['apap-cr'];
            const enceph = !!values['apap-enceph'];
            const triad = inr && cr && enceph;
            const meets = ph || triad;
            const reason = ph
                ? 'Arterial pH <7.3 met.'
                : triad
                    ? 'INR >6.5 + creatinine >300 + grade III/IV encephalopathy all met.'
                    : 'Neither pH <7.3 nor the full INR+Cr+encephalopathy triad met.';
            return {
                value: meets ? 'CRITERIA MET' : 'Not met',
                label: meets ? 'Emergency transplant evaluation' : 'Criteria not met',
                description: `${reason}\n\nAcetaminophen ALF: list for transplant if pH <7.3 OR all three of INR >6.5 + Cr >300 µmol/L + grade III/IV encephalopathy. ${meets ? 'Refer for emergency transplant evaluation and transfer now.' : 'Continue NAC and supportive care; transfer early if deteriorating — criteria are specific but insensitive.'}`,
                colorVar: meets ? '--color-danger' : '--color-warning',
            };
        }
        // Non-APAP
        const major = !!values['nonapap-inr'];
        const minors = ['nonapap-etiology', 'nonapap-age', 'nonapap-jaundice', 'nonapap-pt', 'nonapap-bili'].reduce((n, k) => n + (values[k] ? 1 : 0), 0);
        const meets = major || minors >= 3;
        const reason = major
            ? 'Major criterion met (INR >6.5).'
            : `${minors} of 5 minor criteria met (need any 3).`;
        return {
            value: meets ? 'CRITERIA MET' : 'Not met',
            label: meets ? 'Emergency transplant evaluation' : 'Criteria not met',
            description: `${reason}\n\nNon-acetaminophen ALF: list for transplant if INR >6.5 alone, OR any 3 minors (unfavorable etiology, age <10 or >40, jaundice-to-encephalopathy >7 d, INR >3.5, bilirubin >300 µmol/L). ${meets ? 'Refer for emergency transplant evaluation and transfer now.' : 'Transfer early if deteriorating — criteria are specific but insensitive.'}`,
            colorVar: meets ? '--color-danger' : '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// PUQE Score — Pregnancy-Unique Quantification of Emesis (HG severity)
// -------------------------------------------------------------------
export const PUQE_CALCULATOR = {
    id: 'puqe',
    title: 'PUQE Score',
    subtitle: 'Pregnancy-Unique Quantification of Emesis',
    description: 'Grades nausea/vomiting-of-pregnancy severity over the last 24 hours. Three items scored 1–5, total 3 (none) to 15 (worst). Mild ≤6, Moderate 7–12, Severe ≥13.',
    fields: [
        {
            name: 'nausea',
            label: '1. Hours of nausea in the last 24h',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not at all', points: 1 },
                { label: '≤1 hour', points: 2 },
                { label: '2–3 hours', points: 3 },
                { label: '4–6 hours', points: 4 },
                { label: '>6 hours', points: 5 },
            ],
        },
        {
            name: 'vomiting',
            label: '2. Episodes of vomiting in the last 24h',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None', points: 1 },
                { label: '1–2 times', points: 2 },
                { label: '3–4 times', points: 3 },
                { label: '5–6 times', points: 4 },
                { label: '≥7 times', points: 5 },
            ],
        },
        {
            name: 'retching',
            label: '3. Episodes of retching/dry heaving in the last 24h',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None', points: 1 },
                { label: '1–2 times', points: 2 },
                { label: '3–4 times', points: 3 },
                { label: '5–6 times', points: 4 },
                { label: '≥7 times', points: 5 },
            ],
        },
    ],
    results: [
        { min: -Infinity, max: 7, label: 'Mild', risk: 'Mild NVP', mortality: 'Score ≤6 — usually managed with lifestyle measures + pyridoxine ± doxylamine.', colorVar: '--color-primary' },
        { min: 7, max: 13, label: 'Moderate', risk: 'Moderate NVP', mortality: 'Score 7–12 — add oral antiemetics; assess hydration and ketonuria.', colorVar: '--color-warning' },
        { min: 13, max: Infinity, label: 'Severe', risk: 'Severe NVP / HG', mortality: 'Score ≥13 — consider IV rehydration (thiamine before dextrose), IV antiemetics, and admission.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'HG is a clinical diagnosis of exclusion (NVP + >5% weight loss / ketonuria / electrolyte derangement); PUQE grades severity, it does not diagnose HG. Give thiamine before any dextrose in prolonged vomiting. Never delay dextrose for hypoglycemia.',
    citations: [
        'Koren G, Boskovic R, Hard M, et al. Motherisk-PUQE (pregnancy-unique quantification of emesis and nausea) scoring system for nausea and vomiting of pregnancy. Am J Obstet Gynecol. 2002;186(5 Suppl):S228-31.',
        'ACOG Practice Bulletin No. 189: Nausea and Vomiting of Pregnancy. Obstet Gynecol. 2018;131(1):e15-e30.',
    ],
};
// -------------------------------------------------------------------
// Cyclic Vomiting Syndrome — Rome IV Diagnostic Criteria
// -------------------------------------------------------------------
export const CVS_ROME_IV_CALCULATOR = {
    id: 'cvs-rome-iv',
    title: 'Rome IV CVS Criteria',
    subtitle: 'Cyclic Vomiting Syndrome',
    description: 'Rome IV requires ALL criteria for the last 3 months with symptom onset ≥6 months before diagnosis. Migraine history is supportive, not required.',
    fields: [
        { name: 'stereotypical', label: 'Stereotypical episodes of acute vomiting lasting <7 days', type: 'toggle', points: 1 },
        { name: 'frequency', label: '≥3 discrete episodes in the prior year AND ≥2 in the last 6 months', type: 'toggle', points: 1 },
        { name: 'interval', label: 'Episodes separated by ≥1 week of baseline health', type: 'toggle', points: 1 },
        { name: 'well-between', label: 'Absence of vomiting between episodes (mild interepisodic symptoms allowed)', type: 'toggle', points: 1 },
        { name: 'migraine', label: 'Supportive: personal/family history of migraine', type: 'toggle', points: 0 },
        { name: 'no-cannabis', label: 'No chronic heavy cannabis use / hot-water bathing (else consider CHS)', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'CVS is a diagnosis of exclusion — organic causes must be ruled out first. Always screen for cannabis: chronic use with hot-water bathing reclassifies to cannabinoid hyperemesis syndrome (CHS), which is cured by cessation.',
    citations: [
        'Stanghellini V, Chan FKL, Hasler WL, et al. Gastroduodenal disorders (Rome IV). Gastroenterology. 2016;150(6):1380-1392.',
        'Venkatesan T, Levinthal DJ, Tarbell SE, et al. Guidelines on management of cyclic vomiting syndrome in adults (ANMS/CVSA). Neurogastroenterol Motil. 2019;31(Suppl 2):e13604.',
    ],
    computeResult: (values) => {
        const core = ['stereotypical', 'frequency', 'interval', 'well-between'];
        const met = core.filter((k) => (values[k] || 0) > 0).length;
        const migraine = (values['migraine'] || 0) > 0;
        const noCannabis = (values['no-cannabis'] || 0) > 0;
        if (met < core.length) {
            return {
                value: `${met}/4 core criteria`,
                label: 'Criteria Not Met',
                description: `${met} of 4 required core criteria present. Rome IV requires ALL four for a CVS diagnosis. Continue to exclude organic causes and reconsider the differential.`,
                colorVar: '--color-text-muted',
            };
        }
        const cannabisNote = noCannabis
            ? ''
            : '\n\n**⚠ CANNABIS NOT EXCLUDED:** chronic heavy use ± hot-water bathing reclassifies to CHS — cessation is curative. Confirm before labeling CVS.';
        const migraineNote = migraine ? '\n\nMigraine history present — supports diagnosis; migraine-directed prophylaxis (amitriptyline, topiramate) is effective.' : '';
        return {
            value: 'Criteria Met',
            label: 'Meets Rome IV CVS',
            description: `All 4 core criteria met. **CVS is a diagnosis of exclusion** — ensure organic causes are ruled out.${migraineNote}${cannabisNote}`,
            colorVar: noCannabis ? '--color-primary' : '--color-warning',
        };
    },
};
// ===================================================================
// Wave D — Tier 2 scores/classifications (added 2026-08-24)
// Backfills dead calculatorLinks IDs. Spec: .research/calc-backfill/tier2-scores.md
//
// NOT BUILT (deliberate): 'strangulation-danger' — no such instrument exists.
// Blocked on owner decision re: DA-5 substitution + licensing.
// ===================================================================
// -------------------------------------------------------------------
// Pre-Endoscopy (Clinical) Rockall Score — id: 'rockall'
// Tree: upper-gi-bleed.ts → ugib-risk-stratify
// Pattern B so the full interpretation body can render; value is the sum.
// -------------------------------------------------------------------
export const ROCKALL_CALCULATOR = {
    id: 'rockall',
    title: 'Pre-Endoscopy Rockall Score',
    subtitle: 'Clinical Rockall — 30-day mortality in upper GI bleeding',
    description: 'The clinical (pre-endoscopy) Rockall score uses age, shock, and comorbidity to predict 30-day mortality after acute upper gastrointestinal haemorrhage. The full Rockall (0-11) additionally requires endoscopic diagnosis and stigmata of recent haemorrhage, which are not available to an ED clinician.',
    fields: [
        {
            name: 'age',
            label: 'Age',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '< 60 years', points: 0 },
                { label: '60-79 years', points: 1 },
                { label: '\u2265 80 years', points: 2 },
            ],
        },
        {
            name: 'shock',
            label: 'Shock',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No shock \u2014 SBP \u2265100 and HR <100', points: 0 },
                { label: 'Tachycardia \u2014 SBP \u2265100 and HR \u2265100', points: 1 },
                { label: 'Hypotension \u2014 SBP <100', points: 2 },
            ],
        },
        {
            name: 'comorbidity',
            label: 'Comorbidity',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No major comorbidity', points: 0 },
                { label: 'CHF, ischemic heart disease, or any other major comorbidity', points: 2 },
                { label: 'Renal failure, liver failure, or disseminated malignancy', points: 3 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Derived from 4,185 UK patients with acute UGIB (1993 national audit) and validated in a further 1,625; validated again by Vreeburg 1999 (n=1,882). Validated for NON-VARICEAL UGIB \u2014 its role in acute variceal bleeding is contested. Do NOT use this pre-endoscopy version in a patient who has already had endoscopy \u2014 use the full Rockall. Rockall predicts MORTALITY, not need for intervention, and performs poorly for rebleeding (Vreeburg 1999). Pre-endoscopy Rockall should NOT be used alone to select outpatient endoscopy: in one cohort 10.8% were labelled low risk yet 35.7% of those required intervention or died. The ABC score (AUROC 0.78) and GBS outperform clinical Rockall (AUROC 0.64) for 30-day mortality in modern comparisons.',
    citations: [
        'Rockall TA, Logan RF, Devlin HB, Northfield TC. Risk assessment after acute upper gastrointestinal haemorrhage. Gut. 1996;38(3):316-321. PMID 8675081. doi:10.1136/gut.38.3.316 \u2014 derivation',
        'Vreeburg EM, Terwee CB, Snel P, et al. Validation of the Rockall risk scoring system in upper gastrointestinal bleeding. Gut. 1999;44(3):331-335. PMID 10026316 \u2014 validation',
        'Laine L, Barkun AN, Saltzman JR, Martel M, Leontiadis GI. ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding. Am J Gastroenterol. 2021;116(5):899-917',
    ],
    computeResult: (values) => {
        const age = values['age'] || 0;
        const shock = values['shock'] || 0;
        const comorbidity = values['comorbidity'] || 0;
        const score = age + shock + comorbidity;
        // Rockall 1996 derivation cohort, n=4,185
        const mortality = ['0.2', '2.4', '5.6', '11.0', '24.6', '39.6', '48.9', '50.0'];
        const bands = [
            'Very Low Risk',
            'Low Risk',
            'Low-Moderate Risk',
            'Moderate Risk',
            'High Risk',
            'High Risk',
            'Very High Risk',
            'Very High Risk',
        ];
        const idx = Math.min(Math.max(score, 0), 7);
        const pct = mortality[idx];
        const band = bands[idx];
        let colorVar = '--color-primary';
        if (score >= 4)
            colorVar = '--color-danger';
        else if (score >= 2)
            colorVar = '--color-warning';
        let body = '**PRE-ENDOSCOPY ROCKALL SCORE: ' + score + '/7**\n\n';
        body += '**30-DAY MORTALITY: ' + pct + '%**\n\n';
        body += '**INTERPRETATION**\n';
        body += '\u2022 ' + band + '\n';
        body += '\u2022 Clinical (pre-endoscopy) Rockall uses age, shock, and comorbidity only\n';
        body += '\u2022 Full Rockall (0-11) adds endoscopic diagnosis and stigmata of recent haemorrhage\n\n';
        body += '**DISPOSITION**\n';
        body += '\u2022 Score 0: lowest-mortality group \u2014 consider early discharge with outpatient endoscopy **only in combination with GBS 0-1**\n';
        body += '\u2022 Score \u22653: admit, urgent GI consultation, endoscopy within 24 h\n';
        body += '\u2022 Score \u22655: consider ICU-level monitoring\n\n';
        body += '**PREFERRED ED TOOL**\n';
        body += '\u2022 **Glasgow-Blatchford Score outperforms clinical Rockall for the ED decision** (need for intervention). ACG 2021 recommends GBS \u22641 to identify very-low-risk patients for outpatient management.\n';
        body += '\u2022 GBS is already available in this app.';
        return {
            value: score + '/7',
            label: band + ' \u2014 30-day mortality ' + pct + '%',
            description: body,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Forrest Classification — id: 'forrest'
// Tree: upper-gi-bleed.ts → ugib-post-egd
// Descriptive endoscopic classification. NOT a score. Never summed.
// -------------------------------------------------------------------
export const FORREST_CALCULATOR = {
    id: 'forrest',
    title: 'Forrest Classification',
    subtitle: 'Endoscopic stigmata of recent haemorrhage \u2014 classification, not a score',
    description: 'Descriptive endoscopic classification of peptic-ulcer stigmata of recent haemorrhage. Requires direct endoscopic visualization. This is a classification, not a point score \u2014 there is no total.',
    fields: [
        {
            name: 'forrest-class',
            label: 'Endoscopic stigmata of recent haemorrhage',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '\u2014 Select endoscopic finding \u2014', points: 0 },
                { label: 'Ia \u2014 Active spurting arterial bleeding', points: 1 },
                { label: 'Ib \u2014 Active oozing bleeding', points: 2 },
                { label: 'IIa \u2014 Non-bleeding visible vessel', points: 3 },
                { label: 'IIb \u2014 Adherent clot', points: 4 },
                { label: 'IIc \u2014 Flat pigmented spot', points: 5 },
                { label: 'III \u2014 Clean ulcer base', points: 6 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Descriptive endoscopic classification of peptic-ulcer stigmata of recent haemorrhage (Forrest 1974). Rebleed percentages are from UNTREATED historical cohorts (Laine & Peterson 1994) and substantially overstate risk in the modern era of endoscopic hemostasis plus high-dose PPI. Requires direct endoscopic visualization \u2014 not usable by an ED clinician pre-endoscopy. Interobserver reliability among endoscopists is a documented weakness. Not validated for variceal bleeding, Dieulafoy lesions, or malignancy.',
    citations: [
        'Forrest JA, Finlayson ND, Shearman DJ. Endoscopy in gastrointestinal bleeding. Lancet. 1974;2(7877):394-397. PMID 4136718 \u2014 original classification',
        'Laine L, Peterson WL. Bleeding peptic ulcer. N Engl J Med. 1994;331(11):717-727. PMID 8058080 \u2014 pooled untreated rebleed rates',
        'Laine L, Freeman M, Cohen H. Lack of uniformity in evaluation of endoscopic prognostic features of bleeding ulcers. Gastrointest Endosc. 1994;40(4):411-417. PMID 7926528 \u2014 interobserver reliability',
        'de Groot NL, van Oijen MG, Kessels K, et al. Reassessment of the predictive value of the Forrest classification for peptic ulcer rebleeding and mortality. Endoscopy. 2014;46(1):46-52. PMID 24218308',
        'Laine L, Barkun AN, Saltzman JR, et al. ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding. Am J Gastroenterol. 2021;116(5):899-917',
    ],
    computeResult: (values) => {
        const sel = values['forrest-class'] || 0;
        if (sel === 0) {
            return {
                value: '\u2014',
                label: 'Select the endoscopic finding',
                description: '**FORREST CLASSIFICATION**\n\nSelect the endoscopic stigmata of recent haemorrhage seen at EGD.\n\n**NOTE**\n\u2022 Forrest is a **descriptive endoscopic classification, not a validated score**. It cannot be summed or totalled.\n\u2022 It requires direct endoscopic visualization \u2014 it cannot be applied pre-endoscopy.',
                colorVar: '--color-text-muted',
            };
        }
        const data = {
            1: {
                cls: 'Ia', rebleed: '~55-90',
                appearance: 'Active spurting arterial bleeding',
                therapy: '**Endoscopic hemostasis** \u2014 dual therapy (injection plus thermal or mechanical)',
                ppi: '**IV PPI infusion for 72 h** after successful hemostasis',
                dispo: 'Admit; monitored bed. Highest rebleed risk of any class.',
                colorVar: '--color-danger',
            },
            2: {
                cls: 'Ib', rebleed: '~50',
                appearance: 'Active oozing bleeding',
                therapy: '**Endoscopic hemostasis** \u2014 dual therapy',
                ppi: '**IV PPI infusion for 72 h** after successful hemostasis',
                dispo: 'Admit; monitored bed.',
                colorVar: '--color-danger',
            },
            3: {
                cls: 'IIa', rebleed: '~40-50',
                appearance: 'Non-bleeding visible vessel',
                therapy: '**Endoscopic hemostasis** \u2014 dual therapy',
                ppi: '**IV PPI infusion for 72 h** after successful hemostasis',
                dispo: 'Admit; monitored bed.',
                colorVar: '--color-danger',
            },
            4: {
                cls: 'IIb', rebleed: '~20-30',
                appearance: 'Adherent clot',
                therapy: 'Clot removal and treatment of the underlying lesion (**controversial**), or high-dose PPI alone',
                ppi: 'High-dose PPI; IV infusion if the clot is removed and a high-risk stigma is found underneath',
                dispo: 'Admit.',
                colorVar: '--color-warning',
            },
            5: {
                cls: 'IIc', rebleed: '~7-10',
                appearance: 'Flat pigmented spot',
                therapy: '**No endoscopic therapy indicated**',
                ppi: 'Oral PPI',
                dispo: 'Early feeding; consider early discharge.',
                colorVar: '--color-primary',
            },
            6: {
                cls: 'III', rebleed: '~3-5',
                appearance: 'Clean ulcer base',
                therapy: '**No endoscopic therapy indicated**',
                ppi: 'Oral PPI',
                dispo: 'Early feeding and early discharge.',
                colorVar: '--color-primary',
            },
        };
        const d = data[sel];
        let body = '**FORREST CLASS ' + d.cls + '**\n\n';
        body += '**UNTREATED REBLEED RISK: ' + d.rebleed + '%**\n\n';
        body += '**DESCRIPTION**\n\u2022 ' + d.appearance + '\n\n';
        body += '**MANAGEMENT**\n';
        body += '\u2022 ' + d.therapy + '\n';
        body += '\u2022 ' + d.ppi + '\n';
        body += '\u2022 ' + d.dispo + '\n\n';
        body += '**CAVEAT**\n';
        body += '\u2022 Forrest is a **descriptive endoscopic classification, not a validated score**. It cannot be summed or totalled.\n';
        body += '\u2022 Interobserver agreement between endoscopists is modest.\n';
        body += '\u2022 A 397-patient reassessment found the ordinal Ib > IIa > IIb > IIc ranking does NOT hold \u2014 Ib through IIc carried similar rebleed odds \u2014 and proposed collapsing to high (Ia) / increased (Ib-IIc) / low (III).\n';
        body += '\u2022 Rebleed percentages are from **untreated** historical cohorts and overstate risk in the era of endoscopic hemostasis plus high-dose PPI.';
        return {
            value: 'CLASS ' + d.cls,
            label: 'Forrest ' + d.cls + ' \u2014 untreated rebleed ' + d.rebleed + '%',
            description: body,
            colorVar: d.colorVar,
        };
    },
};
// -------------------------------------------------------------------
// GI Foreign Body Triage — id: 'gifb-object-risk'
// Tree: gi-foreign-body.ts → gifb-start
// ESGE 2016 / ASGE timing categories. Guideline consensus, NOT a score.
// -------------------------------------------------------------------
export const GIFB_OBJECT_RISK_CALCULATOR = {
    id: 'gifb-object-risk',
    title: 'GI Foreign Body Triage',
    subtitle: 'ESGE endoscopy timing categories \u2014 guideline consensus, not a score',
    description: 'Endoscopy timing triage for ingested foreign bodies based on object type and location. These are guideline consensus categories \u2014 there is no derivation cohort and no predictive statistic.',
    fields: [
        {
            name: 'object-type',
            label: 'Object type',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '\u2014 Select object type \u2014', points: 0 },
                { label: 'Button/disc battery', points: 1 },
                { label: 'Sharp-pointed object (bone, needle, blade, toothpick)', points: 2 },
                { label: 'Multiple magnets, or single magnet + metal', points: 3 },
                { label: 'Food bolus / blunt object', points: 4 },
                { label: 'Long object (>5-6 cm)', points: 5 },
                { label: 'Large object (>2-2.5 cm diameter)', points: 6 },
                { label: 'Narcotic packet (body packer)', points: 7 },
            ],
        },
        {
            name: 'location',
            label: 'Location on imaging',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '\u2014 Select location \u2014', points: 0 },
                { label: 'Esophagus', points: 1 },
                { label: 'Stomach', points: 2 },
                { label: 'Beyond the pylorus (duodenum or distal)', points: 3 },
            ],
        },
        {
            name: 'complete-obstruction',
            label: 'Complete esophageal obstruction',
            type: 'toggle',
            points: 1,
            description: 'Drooling, unable to handle secretions',
        },
        {
            name: 'symptomatic',
            label: 'Symptomatic',
            type: 'toggle',
            points: 1,
            description: 'Pain, vomiting, fever, GI bleeding, or peritoneal signs',
        },
    ],
    results: [],
    thresholdNote: 'ESGE 2016 and ASGE timing categories are GUIDELINE CONSENSUS RECOMMENDATIONS, NOT A VALIDATED RISK SCORE \u2014 there is no derivation cohort and no predictive statistic. Pediatric thresholds differ from adult: gastric button batteries are removed if \u226520 mm diameter OR age <5 years OR symptomatic; smaller batteries in asymptomatic children \u22655 may be observed with a repeat radiograph at 48 h. Honey and sucralfate are BRIDGING AGENTS ONLY \u2014 they must never delay emergent endoscopy, and honey is contraindicated below 12 months of age (infant botulism). Do not apply the observation pathway to any battery or to multiple magnets regardless of size or symptoms. Body packers require a separate protocol \u2014 endoscopic retrieval is contraindicated because of packet rupture risk.',
    citations: [
        'Birk M, Bauerfeind P, Deprez PH, et al. Removal of foreign bodies in the upper gastrointestinal tract in adults: European Society of Gastrointestinal Endoscopy (ESGE) Clinical Guideline. Endoscopy. 2016;48(5):489-496. PMID 26862844. doi:10.1055/s-0042-100456 \u2014 current ESGE guideline',
        'ASGE Standards of Practice Committee. Management of ingested foreign bodies and food impactions. Gastrointest Endosc. 2011;73(6):1085-1091. PMID 21628009',
        'ASGE Standards of Practice Committee. Update on the management of ingested foreign bodies and food impactions. Gastrointest Endosc. 2025;101(4):702-732. doi:10.1016/j.gie.2025.02.010',
        'Kramer RE, Lerner DG, Lin T, et al. Management of ingested foreign bodies in children: a clinical report of the NASPGHAN Endoscopy Committee. J Pediatr Gastroenterol Nutr. 2015;60(4):562-574. PMID 25611037',
        'Mubarak A, Benninga MA, Broekaert I, et al. Diagnosis, management, and prevention of button battery ingestion in childhood: ESPGHAN position paper. J Pediatr Gastroenterol Nutr. 2021;73(1):129-136. PMID 33720094',
        'National Capital Poison Center. Button Battery Ingestion Triage and Treatment Guideline. 2024',
    ],
    computeResult: (values) => {
        const obj = values['object-type'] || 0;
        const loc = values['location'] || 0;
        const obstruction = !!values['complete-obstruction'];
        const symptomatic = !!values['symptomatic'];
        const objLabels = ['', 'Button/disc battery', 'Sharp-pointed object', 'Multiple magnets or magnet + metal', 'Food bolus / blunt object', 'Long object (>5-6 cm)', 'Large object (>2-2.5 cm)', 'Narcotic packet (body packer)'];
        const locLabels = ['', 'Esophagus', 'Stomach', 'Beyond the pylorus'];
        if (obj === 0 || loc === 0) {
            return {
                value: '\u2014',
                label: 'Select object type and location',
                description: '**GI FOREIGN BODY TRIAGE**\n\nSelect the object type and its location on imaging.\n\n**NEVER OBSERVE**\n\u2022 **Any esophageal button battery** \u2014 endoscopy within 2 hours\n\u2022 **Multiple magnets, or a magnet plus ferrous metal** \u2014 regardless of size or symptoms\n\n**IMAGING**\n\u2022 Plain radiographs neck to pelvis. **Double-ring / halo sign = button battery**, not a coin.\n\u2022 CT if perforation is suspected or the object is radiolucent.',
                colorVar: '--color-text-muted',
            };
        }
        let tier;
        let timing;
        let colorVar;
        const actions = [];
        if (obj === 7) {
            tier = 'BODY PACKER \u2014 SEPARATE PROTOCOL';
            timing = 'do NOT attempt endoscopic retrieval';
            colorVar = '--color-danger';
            actions.push('**Endoscopic retrieval is contraindicated** \u2014 packet rupture risk');
            actions.push('Whole-bowel irrigation and observation per toxicology protocol; surgical retrieval if a packet ruptures or obstructs');
            actions.push('Consult toxicology and surgery early');
        }
        else if (obj === 3 && loc === 3) {
            tier = 'SURGICAL EMERGENCY';
            timing = 'immediate surgical consultation';
            colorVar = '--color-danger';
            actions.push('**Multiple magnets beyond endoscopic reach** \u2014 pressure necrosis, fistula, and perforation occur between the magnets across bowel loops');
            actions.push('Immediate surgical consultation; serial radiographs at best, laparotomy/laparoscopy if not progressing or symptomatic');
        }
        else if (symptomatic && loc === 3) {
            tier = 'SURGICAL EMERGENCY';
            timing = 'immediate surgical consultation';
            colorVar = '--color-danger';
            actions.push('**Symptomatic foreign body beyond endoscopic reach** \u2014 assume perforation or obstruction until proven otherwise');
            actions.push('CT abdomen/pelvis; immediate surgical consultation');
        }
        else if (obj === 1 && loc === 1) {
            tier = 'EMERGENT';
            timing = 'endoscopy preferably within 2 h, at the latest within 6 h';
            colorVar = '--color-danger';
            actions.push('**Esophageal button battery is a surgical emergency.** Liquefactive necrosis begins within 2 h');
            actions.push('Mobilize endoscopy now. Nothing else by mouth');
        }
        else if (obstruction) {
            tier = 'EMERGENT';
            timing = 'endoscopy preferably within 2 h, at the latest within 6 h';
            colorVar = '--color-danger';
            actions.push('**Complete esophageal obstruction** \u2014 the patient cannot handle secretions; aspiration risk');
            actions.push('Mobilize endoscopy now; protect the airway');
        }
        else if (obj === 2 && loc === 1) {
            tier = 'EMERGENT';
            timing = 'endoscopy preferably within 2 h, at the latest within 6 h';
            colorVar = '--color-danger';
            actions.push('**Sharp-pointed object in the esophagus** \u2014 highest perforation risk site');
            actions.push('Mobilize endoscopy now');
        }
        else if (loc === 1) {
            tier = 'URGENT';
            timing = 'endoscopy within 24 h';
            colorVar = '--color-warning';
            actions.push('Any esophageal foreign body should be removed within 24 h \u2014 impaction beyond that raises perforation risk');
            actions.push('Keep NPO; reassess for progression to complete obstruction');
        }
        else if (loc === 2 && (obj === 1 || obj === 2 || obj === 3 || obj === 5 || obj === 6)) {
            tier = 'URGENT';
            timing = 'endoscopy within 24 h';
            colorVar = '--color-warning';
            actions.push('**Gastric ' + objLabels[obj].toLowerCase() + '** \u2014 will not safely pass, or carries unacceptable risk if it does');
            actions.push('Endoscopic retrieval within 24 h');
        }
        else if (loc === 2) {
            tier = 'NON-URGENT';
            timing = 'endoscopy within 72 h';
            colorVar = '--color-primary';
            actions.push('Medium-sized blunt object in the stomach \u2014 retrieve within 72 h if it has not passed');
            actions.push('Repeat radiograph to confirm progression before committing to endoscopy');
        }
        else if (obj === 1 || obj === 3) {
            tier = 'URGENT';
            timing = 'urgent surgical/GI consultation';
            colorVar = '--color-warning';
            actions.push('**Batteries and magnets are never simply observed.** Beyond the pylorus, involve surgery and follow with serial radiographs');
            actions.push('Intervene for any symptom or for failure to progress');
        }
        else if (obj === 2) {
            tier = 'CLOSE FOLLOW-UP';
            timing = 'daily radiographs while the object is in transit';
            colorVar = '--color-warning';
            actions.push('Sharp object beyond endoscopic reach \u2014 **perforation risk up to 35%** if allowed to pass');
            actions.push('Daily radiographs; surgical consultation if it fails to progress over 3 days or the patient develops symptoms');
        }
        else {
            tier = 'OBSERVE';
            timing = 'outpatient observation';
            colorVar = '--color-primary';
            actions.push('Asymptomatic blunt object beyond the pylorus \u2014 **95% pass spontaneously**');
            actions.push('Strain stools; repeat radiograph if no progression over 3 days or if symptoms develop');
        }
        let body = '**' + tier + ': ' + timing + '**\n\n';
        body += '**OBJECT: ' + objLabels[obj] + ' \u00b7 LOCATION: ' + locLabels[loc] + '**\n';
        if (obstruction)
            body += '\u2022 Complete esophageal obstruction present\n';
        if (symptomatic)
            body += '\u2022 Symptomatic\n';
        body += '\n**ACTION**\n';
        for (const a of actions)
            body += '\u2022 ' + a + '\n';
        body += '\n**BUTTON BATTERY \u2014 ESOPHAGEAL**\n';
        body += '\u2022 **Surgical emergency. Endoscopic removal within 2 hours.** Liquefactive necrosis begins within 2 h; tracheoesophageal and aorto-esophageal fistula are described.\n';
        body += '\u2022 **Honey 10 mL PO q10min, up to 6 doses**, ONLY if less than 12 h since ingestion, the battery is esophageal, and age \u226512 months (botulism risk below 12 months).\n';
        body += '\u2022 Sucralfate 10 mL (1 g) q10min is an alternative if honey is unavailable (**NCPC 2024 lists up to 3 doses**).\n';
        body += '\u2022 **Nothing else by mouth. Do NOT induce vomiting.** Neither agent delays endoscopy.\n\n';
        body += '**MAGNETS**\n';
        body += '\u2022 **\u22652 magnets, or 1 magnet + ferrous metal = surgical emergency** (pressure necrosis, fistula, perforation). A single magnet alone is low risk.\n\n';
        body += '**SHARP OBJECTS**\n';
        body += '\u2022 Perforation or complication risk up to **35%** if allowed to pass. Remove endoscopically whenever within reach.\n\n';
        body += '**SIZE THRESHOLDS FOR SPONTANEOUS PASSAGE**\n';
        body += '\u2022 Passes the pylorus if **<2-2.5 cm wide and <5-6 cm long**\n';
        body += '\u2022 **95% of objects past the stomach pass spontaneously** \u2014 strain stools; intervene if no progression over 3 days or symptoms develop\n\n';
        body += '**IMAGING**\n';
        body += '\u2022 Plain radiographs neck to pelvis. **Double-ring / halo sign = button battery**, not a coin.\n';
        body += '\u2022 CT if perforation is suspected or the object is radiolucent.\n\n';
        body += '**NOTE**\n';
        body += '\u2022 These are **guideline triage categories, not a validated score.**\n';
        body += '\u2022 Pediatric thresholds differ: gastric button batteries are removed if \u226520 mm OR age <5 years OR symptomatic.';
        const shortMap = {
            'BODY PACKER \u2014 SEPARATE PROTOCOL': 'TOX/SURG',
            'SURGICAL EMERGENCY': 'SURGERY',
            'CLOSE FOLLOW-UP': 'SERIAL XR',
            'EMERGENT': '\u2264 2 H',
            'URGENT': '\u2264 24 H',
            'NON-URGENT': '\u2264 72 H',
            'OBSERVE': 'OBSERVE',
        };
        return {
            value: shortMap[tier] || tier,
            label: tier + ' \u2014 ' + timing,
            description: body,
            colorVar,
        };
    },
};
