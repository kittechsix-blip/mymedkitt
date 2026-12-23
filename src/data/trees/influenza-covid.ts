import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

const OSELTAMIVIR = '[Oseltamivir](#/drug/oseltamivir/influenza treatment)';

export const INFLUENZA_COVID_NODES: DecisionNode[] = [
  // ───────────── Module 1: Sick Check ─────────────
  {
    id: 'flu-start',
    type: 'question',
    module: 1,
    title: 'Influenza or COVID-19: How Sick?',
    body: '[Influenza & COVID-19 Steps](#/info/influenza-covid-steps)\n\n**First look**\n• Mask the patient and use droplet or airborne precautions per local policy.\n• Pulse oximetry, respiratory rate, blood pressure, mental status.\n• No fever does not exclude infection or sepsis: older, immunocompromised and steroid-treated patients may not mount one.\n\nTreat shock first with [Sepsis](#/tree/sepsis).',
    citation: [1, 5],
    options: [
      { label: 'Shock, respiratory failure or altered mentation', next: 'flu-severe', urgency: 'critical' },
      { label: 'Stable: hypoxemic, or likely to be admitted', next: 'flu-test', urgency: 'urgent' },
      { label: 'Stable: likely to go home', next: 'flu-test' },
    ],
    summary: 'Check oxygen, blood pressure and mentation first; do not let a missing fever reassure you.',
    safetyLevel: 'critical',
  },
  {
    id: 'flu-severe',
    type: 'info',
    module: 1,
    title: 'Critically Ill: Treat Before Results',
    body: '1. Oxygen and ventilatory support; [Sepsis](#/tree/sepsis) bundle if hypotensive.\n2. Send influenza and SARS-CoV-2 molecular tests, blood and respiratory cultures, chest imaging.\n3. Start empiric influenza antiviral without waiting for results: ' + OSELTAMIVIR + ' 75 mg by mouth or enteric tube twice daily (adjust for creatinine clearance).\n4. Extensive pneumonia, respiratory failure or hypotension: add antibiotics for bacterial coinfection, including S. aureus when suspected. See [Pneumonia](#/tree/pneumonia).\n\n**Critically ill adults:** a 2026 Lancet trial found no mortality benefit from oseltamivir and a signal of possible harm. CDC has not changed its recommendation as of December 2026 and is reviewing the data; decide with the ICU. [1]',
    citation: [1, 2],
    next: 'flu-test',
    summary: 'Support breathing and pressure, test, then treat for influenza and bacterial coinfection without waiting.',
    safetyLevel: 'critical',
  },

  // ───────────── Module 2: Testing ─────────────
  {
    id: 'flu-test',
    type: 'question',
    module: 2,
    title: 'Which Virus?',
    body: 'Use a molecular test for influenza and SARS-CoV-2 (single or combined). A positive test for one virus does not exclude the other. [1]\n\nDo not hold antiviral treatment for results in a hospitalized, severely ill or high-risk patient. [1]',
    citation: [1],
    options: [
      { label: 'Influenza confirmed or strongly suspected', next: 'flu-risk' },
      { label: 'COVID-19 positive', next: 'flu-covid-oxygen' },
      { label: 'Both negative or not the likely cause', next: 'flu-other' },
    ],
    summary: 'Test for both viruses; treat high-risk and admitted patients before results return.',
  },
  {
    id: 'flu-other',
    type: 'result',
    module: 2,
    title: 'Not Influenza or COVID-19: Keep Looking',
    body: 'Work up the source. [Pneumonia](#/tree/pneumonia) · [Adult Pharyngitis](#/tree/adult-pharyngitis) · [Myocarditis](#/tree/myocarditis) · [Meningitis](#/tree/meningitis) · [Sepsis](#/tree/sepsis) · [Tickborne Rickettsial Disease](#/tree/tickborne-rickettsial)\n\nIf clinical suspicion stays high in an admitted patient, repeat testing on a lower respiratory specimen.',
    citation: [1],
    recommendation: 'Look for another source. Keep treating a high-risk or admitted patient if influenza is still likely.',
    confidence: 'consider',
  },

  // ───────────── Module 3: Influenza ─────────────
  {
    id: 'flu-risk',
    type: 'question',
    module: 3,
    title: 'Influenza: Who Needs an Antiviral?',
    body: 'Treat as soon as possible if admitted, severely or progressively ill, or at higher risk. [1]\n\n**Higher risk (CDC)** [3]\n• Age 65 or older, or younger than 2\n• Pregnant, or within 2 weeks after pregnancy\n• Asthma, COPD or other lung disease\n• Heart, kidney, liver, blood, endocrine (including diabetes) or metabolic disease\n• Neurologic or neurodevelopmental condition, or prior stroke\n• Immunocompromise, including long-term steroids\n• BMI 40 or higher\n• Under 19 on long-term aspirin or salicylate\n• Nursing home or long-term care resident\n• Disability affecting cough, swallowing or breathing\n• Non-Hispanic Black, Hispanic or Latino, American Indian or Alaska Native (higher hospitalization risk)\n\n[Pediatric and renal dosing](#/node/flu-dosing)',
    citation: [1, 3],
    options: [
      { label: 'Admitted, severe or complicated', next: 'flu-flu-admit', urgency: 'urgent' },
      { label: 'Outpatient at higher risk or worsening', next: 'flu-flu-highrisk' },
      { label: 'Healthy outpatient, within 48 hours of onset', next: 'flu-flu-lowrisk' },
      { label: 'Healthy outpatient, more than 48 hours, improving', next: 'flu-flu-supportive' },
    ],
    summary: 'Admitted, severe or high-risk: treat now, even after 48 hours. Healthy: consider only within 48 hours.',
  },
  {
    id: 'flu-flu-admit',
    type: 'result',
    module: 3,
    title: 'Influenza, Admitted: Oseltamivir Now',
    body: OSELTAMIVIR + ' by mouth or enteric tube as soon as possible, even beyond 48 hours. Inhaled zanamivir, baloxavir and IV peramivir are not routinely recommended for admitted patients. [1]\n\n**Bacterial coinfection:** investigate and treat empirically if severe at presentation, worse after initial improvement, or not improving after 3 to 5 days of antiviral. [2] See [Pneumonia](#/tree/pneumonia).\n\nDo not give corticosteroids for influenza itself; give them only for another indication. [2]\n\nLonger courses may be needed if critically ill or immunocompromised. [1]\n\n[Dosing](#/node/flu-dosing) · [Disposition](#/node/flu-dispo)',
    citation: [1, 2],
    recommendation: 'Admitted with influenza: start oseltamivir now; add antibiotics if severe or worsening.',
    treatment: {
      firstLine: { drug: 'Oseltamivir', dose: '75 mg (child: see weight dosing)', route: 'PO or enteric tube', frequency: 'BID', duration: '5 days; longer if critically ill or immunocompromised', notes: 'Reduce for creatinine clearance 60 mL/min or less.' },
      monitoring: 'Oxygen need, renal function, and signs of bacterial pneumonia.',
    },
    confidence: 'recommended',
  },
  {
    id: 'flu-flu-highrisk',
    type: 'result',
    module: 3,
    title: 'Influenza, Higher-Risk Outpatient: Treat',
    body: OSELTAMIVIR + ' preferred, and the choice in pregnancy. [1] Start as soon as possible; do not wait for the test.\n\n**Alternatives (uncomplicated, within 2 days of onset):** baloxavir one dose, inhaled zanamivir, or IV peramivir one dose. [1]\n• No baloxavir in pregnancy, breastfeeding or severe immunosuppression.\n• No zanamivir with asthma or COPD.\n• Worsening illness or pneumonia after 2 days: use oseltamivir.\n\n[Dosing](#/node/flu-dosing) · [Disposition](#/node/flu-dispo)',
    citation: [1],
    recommendation: 'Higher-risk outpatient: oseltamivir 75 mg twice daily for 5 days, started now.',
    treatment: {
      firstLine: { drug: 'Oseltamivir', dose: '75 mg (child: see weight dosing)', route: 'PO', frequency: 'BID', duration: '5 days', notes: 'Preferred in pregnancy at the usual dose.' },
      alternative: { drug: 'Baloxavir', dose: '40 mg (20 to under 80 kg); 80 mg (80 kg or more)', route: 'PO', frequency: 'Once', duration: 'Single dose', notes: 'Age 5 and older. Not in pregnancy, breastfeeding or severe immunosuppression. Avoid dairy, antacids and mineral supplements with the dose.' },
      monitoring: 'Return for dyspnea, chest pain, confusion, dehydration or fever that comes back.',
    },
    confidence: 'recommended',
  },
  {
    id: 'flu-flu-lowrisk',
    type: 'result',
    module: 3,
    title: 'Influenza, Healthy Outpatient Within 48 Hours',
    body: 'An antiviral is optional; decide with the patient. It shortens fever and symptoms. [1]\n\nSupportive care: fluids, acetaminophen or ibuprofen. No aspirin for children or teenagers.\n\n[Dosing](#/node/flu-dosing) · [Disposition](#/node/flu-dispo)',
    citation: [1],
    recommendation: 'Offer an antiviral if it can start within 2 days of onset; otherwise supportive care.',
    treatment: {
      firstLine: { drug: 'Oseltamivir', dose: '75 mg (child: see weight dosing)', route: 'PO', frequency: 'BID', duration: '5 days', notes: 'Optional in a healthy patient.' },
      alternative: { drug: 'Baloxavir', dose: '40 mg (20 to under 80 kg); 80 mg (80 kg or more)', route: 'PO', frequency: 'Once', duration: 'Single dose' },
      monitoring: 'Return precautions for breathing difficulty, chest pain, confusion or relapse of fever.',
    },
    confidence: 'consider',
  },
  {
    id: 'flu-flu-supportive',
    type: 'result',
    module: 3,
    title: 'Influenza, Healthy and Improving: Supportive Care',
    body: 'Fluids, rest, acetaminophen or ibuprofen. No aspirin for children or teenagers. Antibiotics do not treat influenza.\n\n[Disposition](#/node/flu-dispo)',
    citation: [1],
    recommendation: 'Supportive care and return precautions.',
    confidence: 'recommended',
  },
  {
    id: 'flu-dosing',
    type: 'info',
    module: 3,
    title: 'Influenza Antiviral Dosing: Children and Kidneys',
    body: '**Oseltamivir treatment, children (5 days)** [1]\n\n| Age or weight | Dose twice daily |\n|---|---|\n| Under 1 year | 3 mg/kg |\n| 15 kg or less | 30 mg |\n| Over 15 to 23 kg | 45 mg |\n| Over 23 to 40 kg | 60 mg |\n| Over 40 kg | 75 mg |\n\nPremature infants need lower doses by postmenstrual age. [1]\n\n**Oseltamivir, adult renal dosing** [1]\n\n| Creatinine clearance | Treatment dose |\n|---|---|\n| 61 to 90 mL/min | 75 mg twice daily |\n| 31 to 60 mL/min | 30 mg twice daily |\n| 11 to 30 mL/min | 30 mg once daily |\n| Hemodialysis | 30 mg after each session |\n| Peritoneal dialysis | 30 mg once after an exchange |\n\n**Peramivir:** adult 600 mg IV once; 6 months to 12 years 12 mg/kg (max 600 mg). Reduce below creatinine clearance 50 mL/min. [1]',
    citation: [1],
    next: 'flu-dispo',
    summary: 'Oseltamivir by weight under 40 kg; reduce the adult dose at creatinine clearance 60 mL/min or less.',
  },

  // ───────────── Module 4: COVID-19 ─────────────
  {
    id: 'flu-covid-oxygen',
    type: 'question',
    module: 4,
    title: 'COVID-19: Oxygen Need?',
    body: 'Severe COVID-19 means SpO2 94% or lower on room air. Critical means ventilatory support, ECMO, or end-organ failure. [4]',
    citation: [4],
    options: [
      { label: 'No new oxygen need', next: 'flu-covid-risk' },
      { label: 'SpO2 94% or lower, or new oxygen need', next: 'flu-covid-severe', urgency: 'urgent' },
      { label: 'High-flow, noninvasive or invasive ventilation', next: 'flu-covid-critical', urgency: 'critical' },
    ],
    summary: 'Oxygen need decides the drug: antivirals early without it, dexamethasone only with it.',
  },
  {
    id: 'flu-covid-risk',
    type: 'question',
    module: 4,
    title: 'COVID-19 Outpatient: Risk and Timing',
    body: '**Risk factors for severe disease** [5]\n• Age over 65, rising sharply over 75\n• Not vaccinated or not up to date\n• Chronic heart, lung, kidney, liver or metabolic disease; more than one raises risk\n• Immunocompromise or immunosuppressive drugs\n\nStart nirmatrelvir-ritonavir within 5 days of symptom onset, remdesivir within 7 days. [5]',
    citation: [4, 5],
    options: [
      { label: 'At risk, within 5 days, interactions manageable', next: 'flu-covid-nirmatrelvir' },
      { label: 'At risk, cannot take it, within 7 days', next: 'flu-covid-remdesivir' },
      { label: 'No risk factors, or past the window', next: 'flu-covid-supportive' },
    ],
    summary: 'At risk: nirmatrelvir-ritonavir within 5 days, or 3 days of IV remdesivir within 7 days.',
  },
  {
    id: 'flu-covid-nirmatrelvir',
    type: 'result',
    module: 4,
    title: 'COVID-19: Nirmatrelvir-Ritonavir for 5 Days',
    body: '**Dose by kidney function** [6]\n\n| eGFR (mL/min) | Dose |\n|---|---|\n| 60 or more | 300 mg + 100 mg twice daily |\n| 30 to under 60 | 150 mg + 100 mg twice daily |\n| Under 30 or dialysis | Day 1: 300 mg + 100 mg once; days 2 to 5: 150 mg + 100 mg once daily |\n\nNot recommended in Child-Pugh C liver disease. Age 12 and older and at least 40 kg. [5,6]\n\n**Check every medication first.** Contraindicated examples: amiodarone, dronedarone, flecainide, propafenone, quinidine, ranolazine, ivabradine, eplerenone, lovastatin, simvastatin, ergots, lurasidone, pimozide, alfuzosin, silodosin, triazolam, oral midazolam, tolvaptan; colchicine with kidney or liver impairment. Also strong inducers: carbamazepine, phenytoin, phenobarbital, primidone, rifampin, rifapentine, apalutamide, enzalutamide, St. John\'s wort. [6] Many others (anticoagulants, immunosuppressants) need dose changes.\n\nSymptoms can rebound mildly 3 to 7 days after recovery. [5] [Disposition](#/node/flu-dispo)',
    citation: [4, 5, 6],
    recommendation: 'Nirmatrelvir-ritonavir twice daily for 5 days after an interaction check.',
    treatment: {
      firstLine: { drug: 'Nirmatrelvir-ritonavir', dose: '300 mg + 100 mg (eGFR 30 to under 60: 150 mg + 100 mg)', route: 'PO', frequency: 'BID', duration: '5 days', notes: 'eGFR under 30: once daily schedule. Start within 5 days of onset.' },
      alternative: { drug: 'Remdesivir', dose: '200 mg day 1, then 100 mg days 2 and 3 (40 kg or more)', route: 'IV', frequency: 'Daily', duration: '3 days', notes: 'Start within 7 days of onset.' },
      monitoring: 'Drug interactions, kidney function, return for hypoxia or worsening.',
    },
    confidence: 'recommended',
  },
  {
    id: 'flu-covid-remdesivir',
    type: 'result',
    module: 4,
    title: 'COVID-19: 3 Days of IV Remdesivir',
    body: 'Start within 7 days of symptom onset. [5] Check liver tests and prothrombin time before starting. [5]\n\nAge 28 days and older and at least 3 kg. Child 3 to under 40 kg: 5 mg/kg on day 1, then 2.5 mg/kg days 2 and 3. [4]\n\nMolnupiravir is a last choice for adults when neither drug can be used; avoid in pregnancy. [5]\n\n[Disposition](#/node/flu-dispo)',
    citation: [4, 5],
    recommendation: 'Remdesivir for 3 consecutive days.',
    treatment: {
      firstLine: { drug: 'Remdesivir', dose: '200 mg day 1, then 100 mg (child 3 to under 40 kg: 5 mg/kg, then 2.5 mg/kg)', route: 'IV', frequency: 'Daily', duration: '3 days' },
      monitoring: 'Liver tests, prothrombin time, infusion reactions.',
    },
    confidence: 'recommended',
  },
  {
    id: 'flu-covid-supportive',
    type: 'result',
    module: 4,
    title: 'COVID-19: Supportive Care',
    body: 'Fluids and over-the-counter antipyretics, analgesics or antitussives. [5] Do not give dexamethasone without an oxygen need. [4]\n\n[Disposition](#/node/flu-dispo)',
    citation: [4, 5],
    recommendation: 'Supportive care and return precautions; no steroid.',
    confidence: 'recommended',
  },
  {
    id: 'flu-covid-severe',
    type: 'result',
    module: 4,
    title: 'Severe COVID-19: Admit, Dexamethasone and Remdesivir',
    body: 'Admit. IDSA suggests both dexamethasone and remdesivir for severe disease. [4]\n\n• [Dexamethasone](#/drug/dexamethasone/covid-19) 6 mg IV or by mouth daily for 10 days or until discharge.\n• Remdesivir 200 mg IV day 1, then 100 mg daily; 5 days total on supplemental oxygen.\n• Rapidly rising oxygen need with high inflammatory markers: ask about baricitinib or tocilizumab.\n\nManage VTE prophylaxis by hospital protocol. Treat bacterial pneumonia if suspected: [Pneumonia](#/tree/pneumonia).',
    citation: [4],
    recommendation: 'Admit for oxygen, dexamethasone 6 mg daily and remdesivir.',
    treatment: {
      firstLine: { drug: 'Dexamethasone', dose: '6 mg', route: 'IV or PO', frequency: 'Daily', duration: '10 days or until discharge' },
      alternative: { drug: 'Remdesivir (add)', dose: '200 mg day 1, then 100 mg', route: 'IV', frequency: 'Daily', duration: '5 days' },
      monitoring: 'Oxygen need, glucose, liver tests.',
    },
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
  {
    id: 'flu-covid-critical',
    type: 'result',
    module: 4,
    title: 'Critical COVID-19: ICU and Dexamethasone',
    body: 'ICU. [Dexamethasone](#/drug/dexamethasone/covid-19) 6 mg daily for 10 days is a strong IDSA recommendation. [4]\n\nIDSA suggests against starting remdesivir on invasive ventilation or ECMO. [4] Discuss baricitinib or tocilizumab early. Ventilator settings: [ARDS](#/tree/ards). High-flow setup: [HFNC](#/tree/hfnc).',
    citation: [4],
    recommendation: 'ICU admission with dexamethasone; add immunomodulator with ICU and infectious disease.',
    treatment: {
      firstLine: { drug: 'Dexamethasone', dose: '6 mg', route: 'IV or PO', frequency: 'Daily', duration: '10 days or until discharge' },
      monitoring: 'Oxygenation, glucose, secondary infection.',
    },
    confidence: 'recommended',
    safetyLevel: 'critical',
  },

  // ───────────── Module 5: Disposition ─────────────
  {
    id: 'flu-dispo',
    type: 'result',
    module: 5,
    title: 'Disposition: Admit or Discharge',
    body: '**Admit:** hypoxemia or new oxygen need, shock, altered mentation, dehydration or unable to take medicines, pneumonia with high severity, or a decompensated chronic illness.\n\n**Score pneumonia:** [CURB-65](#/calculator/curb-65) · [PSI/PORT](#/calculator/psi-port)\n\n**Discharge:** stable on room air, drinking, with follow-up.\n\n**Return for:** trouble breathing, chest pain, confusion, fainting, blue lips, unable to keep fluids down, or fever that returns after improving.',
    citation: [1, 5],
    recommendation: 'Admit hypoxemic or unstable patients; discharge the rest with return precautions and isolation advice.',
    confidence: 'recommended',
  },
];

export const INFLUENZA_COVID_NODE_COUNT = INFLUENZA_COVID_NODES.length;

export const INFLUENZA_COVID_MODULE_LABELS = ['Sick Check', 'Testing', 'Influenza', 'COVID-19', 'Disposition'];

export const INFLUENZA_COVID_CRITICAL_ACTIONS = [
  { text: 'Admitted, severe or high-risk influenza: start oseltamivir now; do not wait for the test.', nodeId: 'flu-risk' },
  { text: 'Severe influenza: treat bacterial coinfection, including S. aureus when suspected.', nodeId: 'flu-severe' },
  { text: 'At-risk COVID-19: offer antiviral inside the 5 to 7 day window.', nodeId: 'flu-covid-risk' },
  { text: 'Dexamethasone for COVID-19 only when oxygen is needed.', nodeId: 'flu-covid-oxygen' },
];

export const INFLUENZA_COVID_CITATIONS: Citation[] = [
  { num: 1, text: 'CDC. Influenza Antiviral Medications: Summary for Clinicians. Updated December 18, 2026. https://www.cdc.gov/flu/hcp/antivirals/summary-clinicians.html' },
  { num: 2, text: 'Uyeki TM, Bernstein HH, Bradley JS, et al. Clinical Practice Guidelines by the Infectious Diseases Society of America: 2018 Update on Diagnosis, Treatment, Chemoprophylaxis, and Institutional Outbreak Management of Seasonal Influenza. Clin Infect Dis. 2019;68(6):e1-e47. https://pmc.ncbi.nlm.nih.gov/articles/PMC6653685/' },
  { num: 3, text: 'CDC. People at Increased Risk for Flu Complications. https://www.cdc.gov/flu/highrisk/index.htm' },
  { num: 4, text: 'Infectious Diseases Society of America. Guidelines on the Treatment and Management of Patients with COVID-19. https://www.idsociety.org/practice-guideline/covid-19-guideline-treatment-and-management/' },
  { num: 5, text: 'CDC. COVID-19 Treatment Clinical Care for Outpatients. Updated October 8, 2026. https://www.cdc.gov/covid/hcp/clinical-care/outpatient-treatment.html' },
  { num: 6, text: 'Pfizer. PAXLOVID (nirmatrelvir tablets; ritonavir tablets) Prescribing Information. https://labeling.pfizer.com/ShowLabeling.aspx?id=19599' },
];
