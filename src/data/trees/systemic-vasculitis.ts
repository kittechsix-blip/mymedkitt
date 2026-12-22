import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';
import { VASC_SOURCES } from '../new-content/vasc-drugs.js';

export const SYSTEMIC_VASCULITIS_NODES: DecisionNode[] = [
  {
    id: 'vasc-start', type: 'question', module: 1, title: 'Vasculitis · which organ is at risk?',
    summary: 'Stabilize first. Check oxygenation, BP, creatinine and urine even with isolated purpura. Treat possible organ loss urgently.',
    body: 'Adults with first presentation or suspected relapse. Check the highest-risk problem first and assess other organs in parallel. Ask about recent infection, biologics, steroid exposure, new drugs and pregnancy. [First orders](#/info/vasc-steps) · [Compare syndromes](#/info/vasc-types)',
    citation: [1,2,3,4,6,11,14],
    options: [
      { label: 'Shock, confusion or rapid deterioration', next: 'vasc-unstable', urgency: 'critical' },
      { label: 'Hypoxia, infiltrates or coughing blood', next: 'vasc-lung', urgency: 'critical' },
      { label: 'Stridor, hoarseness, eye pain or vision change', next: 'vasc-ent', urgency: 'critical' },
      { label: 'AKI, blood or protein in urine', next: 'vasc-renal' },
      { label: 'Ischemia, chest or abdominal pain, new weakness', next: 'vasc-ischemia' },
      { label: 'Purpura, ulcers or other rash', next: 'vasc-skin' },
      { label: 'Fever, positive ANCA or possible relapse', next: 'vasc-mimics' },
      { label: 'Asthma, eosinophilia or sinus symptoms', next: 'vasc-pattern' },
    ],
  },
  {
    id: 'vasc-unstable', type: 'result', module: 1, title: 'Resuscitate and treat competing emergencies',
    recommendation: 'Call critical care now. Support oxygenation, ventilation and perfusion. Give immediate antimicrobials for probable sepsis or septic shock.',
    body: '1. Monitor ECG, oxygen and BP. Obtain IV access, glucose, gas, lactate, CBC, chemistries, coagulation studies, cultures and type and screen. Do not delay [sepsis treatment](#/tree/sepsis).\n2. Look for hemorrhage, myocarditis, tamponade, pulmonary embolism, acute aortic disease and renal failure. Reassess fluid tolerance with bedside ultrasound. Activate [stroke](#/tree/stroke) for focal deficits.\n3. Check prior steroid doses. Cover suspected [adrenal crisis](#/tree/adrenal-insufficiency) immediately if coverage is inadequate or uncertain. In pregnancy involve obstetrics urgently.\n\nAdmit to ICU or transfer after stabilization. Involve rheumatology and the affected organ team now. [When immune treatment cannot wait](#/info/vasc-rescue)',
    citation: [1,3,4,10,11,14], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'vasc-lung', type: 'result', module: 2, title: 'Diffuse alveolar hemorrhage (DAH)',
    recommendation: 'New bilateral opacities and hypoxia can be DAH even without hemoptysis. Call ICU and pulmonary now. Check for glomerulonephritis.',
    body: '1. Give oxygen and prepare for ventilatory support. Trend hemoglobin, gas, coagulation and oxygen needs. Crossmatch blood. Review anticoagulants and address major bleeding per protocol.\n2. Chest radiograph now, CT if stable. Check urine microscopy, protein, creatinine, PR3/MPO-ANCA and urgent anti-GBM antibodies. Evaluate infection, cardiogenic edema and PE concurrently. Treat likely infection promptly.\n3. Coordinate bronchoscopy when safe. Progressively bloodier lavage supports DAH. Send infectious studies. Do not delay stabilization or urgent therapy for lavage.\n\n**Pulmonary–renal syndrome** → call nephrology and rheumatology immediately, even if initial creatinine is normal. [Induction and plasma exchange](#/info/vasc-rescue)',
    citation: [1,2,3,4,5,14], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'vasc-renal', type: 'question', module: 2, title: 'Is kidney function deteriorating?',
    summary: 'Compare creatinine with baseline, measure urine output and BP, check potassium and look for dysmorphic RBCs or RBC casts.',
    body: 'Hematuria plus proteinuria suggests glomerular injury. A bland initial sediment does not clear rapidly worsening function. Repeat a clean specimen if contaminated. Quantify urine protein/creatinine and consider obstruction, infection, hemodynamic injury and microangiopathy. [Send urgent tests](#/info/vasc-steps)',
    citation: [2,3,4,5,8],
    options: [
      { label: 'Pulmonary infiltrates, hypoxia or bleeding', next: 'vasc-lung', urgency: 'critical' },
      { label: 'AKI, casts, oliguria, marked hypertension or edema', next: 'vasc-rpgn', urgency: 'critical' },
      { label: 'Stable function with unexplained blood or protein', next: 'vasc-urine' },
    ],
  },
  {
    id: 'vasc-rpgn', type: 'result', module: 2, title: 'Possible rapidly progressive glomerulonephritis',
    recommendation: 'Admit. Call nephrology now for urgent kidney biopsy and treatment. Transfer early if dialysis or plasma exchange may be needed.',
    body: 'Monitor ECG, potassium, acid–base status, fluid balance, BP and serial creatinine. Treat [hyperkalemia](#/tree/potassium) immediately. Escalate for refractory hyperkalemia, acidosis, pulmonary edema or symptomatic uremia. Avoid nephrotoxins and adjust renally cleared drugs.\n\nDraw PR3, MPO, anti-GBM and complements promptly. Discuss immediate treatment for rapidly declining function with compatible ANCA-associated vasculitis (AAV). **Suspected anti-GBM disease requires treatment before confirmation.** [Induction and exchange](#/info/vasc-rescue)',
    citation: [2,3,4,5], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'vasc-urine', type: 'result', module: 2, title: 'Preserved filtration can hide early nephritis',
    recommendation: 'Discuss new glomerular findings with nephrology today. Observe or admit if progression, systemic illness or follow-up uncertainty.',
    body: 'Repeat urine microscopy, quantify protein and compare BP and creatinine with prior values. Consider [lupus](#/tree/systemic-lupus-erythematosus), IgA vasculitis, infection-related nephritis and cryoglobulinemia.\n\nIf outpatient care is agreed, document who will review pending tests and recheck BP, creatinine and urine promptly. Return immediately for dyspnea, edema, visible blood, oliguria or systemic symptoms. [IgA follow-up](#/info/vasc-biopsy)',
    citation: [2,8,11,20], safetyLevel: 'warning', confidence: 'recommended',
  },
  {
    id: 'vasc-ent', type: 'result', module: 3, title: 'Airway or vision threat',
    recommendation: 'Call anesthesia and ENT now for stridor or worsening airway symptoms. Get emergency ophthalmology for eye pain, diplopia, proptosis or vision loss.',
    body: '**Noisy breathing or refractory wheeze** may reflect subglottic stenosis in granulomatosis with polyangiitis (GPA). Keep monitored with oxygen and an expert difficult-airway plan including surgical backup. Avoid repeated blind attempts. Do not send an unstable airway to CT.\n\n**Eye** → check acuity in each eye, pupils and movements. Consider scleritis, orbital inflammation, infection and retinal ischemia. Activate stroke evaluation for sudden monocular loss and use [GCA guidance](#/tree/giant-cell-arteritis-pmr) for suspected arteritis. Admit or transfer for threatened airway or sight.',
    citation: [1,3,10,11], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'vasc-ischemia', type: 'question', module: 3, title: 'Where is perfusion threatened?',
    summary: 'Check pulses, BP in both arms, ECG, neurologic exam and perfusion. Activate standard emergency pathways immediately.',
    body: 'Vasculitis, thrombosis, dissection, embolism and infection can overlap. A known autoimmune diagnosis does not explain a new deficit by itself. [Vessel patterns](#/info/vasc-types)',
    citation: [1,9,10,11,12,13],
    options: [
      { label: 'Sudden focal neurologic deficit → activate stroke now', next: 'vasc-neuro', urgency: 'critical' },
      { label: 'Severe abdominal pain, bleeding or peritonitis', next: 'vasc-bowel', urgency: 'critical' },
      { label: 'Cold limb, pulse deficit or acute aortic pain', next: 'vasc-aorta', urgency: 'critical' },
      { label: 'Chest pain, syncope or suspected myocarditis', next: 'vasc-heart', urgency: 'critical' },
      { label: 'Painful foot drop or asymmetric nerve deficits', next: 'vasc-neuro' },
    ],
  },
  {
    id: 'vasc-bowel', type: 'result', module: 3, title: 'Mesenteric ischemia or intestinal hemorrhage',
    recommendation: 'Call surgery now. Obtain urgent CTA for suspected mesenteric ischemia even with AKI. Peritonitis needs immediate operative assessment.',
    body: 'Keep NPO, resuscitate, crossmatch and give broad-spectrum antibiotics for suspected mesenteric ischemia. A normal early lactate cannot exclude it. Check for perforation, infarction or aneurysmal rupture.\n\nConsider polyarteritis nodosa (PAN) with livedo, neuropathy and hypertension. IgA vasculitis can cause GI bleeding, edema and intussusception. Admit with urgent surgical, vascular and rheumatology input. [PAN and IgA clues](#/info/vasc-types)',
    citation: [8,9,11,12,20], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'vasc-aorta', type: 'result', module: 3, title: 'Threatened limb or aortic emergency',
    recommendation: 'Activate vascular surgery and obtain emergency vascular imaging. Do not delay reperfusion assessment for inflammatory markers.',
    body: 'Document pain onset, temperature, motor function, sensation, Doppler signals and bilateral arm pressures. Abrupt chest or back pain, syncope or malperfusion → [aortic dissection](#/tree/aortic-dissection). Assess bleeding and dissection before anticoagulation.\n\nTakayasu arteritis can present with bruits, arm claudication and pulse differences. Stable disease mapping often uses MRI. Acute symptoms require immediate anatomy-directed assessment and admission. Consider infectious aortitis in febrile patients.',
    citation: [9,11,13], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'vasc-heart', type: 'result', module: 3, title: 'Cardiac injury and eosinophilic disease',
    recommendation: 'Evaluate ACS, PE and dissection immediately. With asthma and eosinophilia consider EGPA myocarditis. Admit to monitored care for suspected injury.',
    body: 'Obtain ECG, serial troponins, CBC with differential, natriuretic peptide and urgent echocardiography. Look for ventricular dysfunction, effusion and arrhythmia. Steroids can obscure eosinophilia. Involve cardiology and rheumatology urgently, ICU for instability. Discuss cardiac MRI after stabilization.\n\nCardiac involvement is severe EGPA. Mepolizumab alone is inadequate. [Severe disease treatment](#/info/vasc-rescue)',
    citation: [1,3,10,11], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'vasc-neuro', type: 'result', module: 3, title: 'Stroke or mononeuritis multiplex?',
    recommendation: 'Activate stroke response for sudden focal deficits. New asymmetric motor neuropathy needs admission and urgent neurology and rheumatology.',
    body: 'Check glucose, last known well and [stroke pathway](#/tree/stroke). Look for spinal cord compression with a sensory level or bladder symptoms.\n\nPain followed by stepwise weakness across separate peripheral nerves suggests ischemic nerve injury. Map motor, sensory and reflex deficits. Ask about foot or wrist drop, asthma, purpura and abdominal pain. Coordinate electrodiagnostics and targeted nerve with muscle biopsy if indicated. Progression may cause permanent disability.',
    citation: [1,3,9,11], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'vasc-skin', type: 'question', module: 4, title: 'Is purpura confined to the skin?',
    summary: 'Check platelets, BP, creatinine and urinalysis. Fever, rapidly spreading purpura, necrosis or systemic symptoms require urgent assessment.',
    body: 'Palpable dependent purpura suggests small-vessel inflammation. Retiform lesions, livedo, nodules or ulcers raise concern for occlusion or deeper disease. Assess mucosa, perfusion, abdomen, nerves, lungs and medication exposures. [Biopsy timing](#/info/vasc-biopsy)',
    citation: [6,7,8,9,11,14],
    options: [
      { label: 'Shock, toxicity or rapidly spreading febrile purpura', next: 'vasc-unstable', urgency: 'critical' },
      { label: 'Low platelets, hemolysis, fever or necrotic lesions', next: 'vasc-danger', urgency: 'critical' },
      { label: 'Abdominal pain, nerve deficit or cold limb', next: 'vasc-ischemia' },
      { label: 'New blood or protein in urine or AKI', next: 'vasc-renal' },
      { label: 'Stable, reassuring organ screen, skin only', next: 'vasc-dispo' },
    ],
  },
  {
    id: 'vasc-danger', type: 'result', module: 4, title: 'Purpura with systemic illness or necrosis',
    recommendation: 'Treat suspected invasive infection immediately. Admit for evolving necrosis, thrombocytopenia with hemolysis or systemic illness.',
    body: 'Check smear, LDH, bilirubin, haptoglobin, coagulation studies, fibrinogen, kidney function, lactate and cultures. Consider invasive meningococcal disease with fever and purpura. Isolate per protocol and give immediate empiric antibiotics. Severe pain or rapid tissue destruction → surgery now for possible necrotizing infection.\n\nThrombocytopenia with microangiopathic hemolysis → emergency hematology and [TTP pathway](#/tree/ttp). Evaluate DIC, emboli, antiphospholipid syndrome and drug reactions before immunosuppression.',
    citation: [6,7,11,14,21], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'vasc-pattern', type: 'question', module: 4, title: 'Which pattern fits the presentation?',
    summary: 'Sinus destruction suggests GPA. Asthma with eosinophilia suggests EGPA. Check urine and screen for silent cardiac or lung disease.',
    body: '| Pattern | Key concern |\n|---|---|\n| Nasal crusts, otitis, cavitating nodules | GPA, fungal disease, TB or cocaine injury |\n| Adult asthma, nasal polyps, eosinophilia | EGPA, parasites or drug reaction |\n| Nephritis plus lung hemorrhage | MPA, GPA or anti-GBM |\n\nObtain ECG and cardiac assessment including echo in newly diagnosed EGPA. [Full comparison](#/info/vasc-types)',
    citation: [1,3,4,10,11,21],
    options: [
      { label: 'Stridor, orbital pain or vision change', next: 'vasc-ent', urgency: 'critical' },
      { label: 'Chest symptoms or abnormal cardiac testing', next: 'vasc-heart' },
      { label: 'Neuropathy or abdominal symptoms', next: 'vasc-ischemia' },
      { label: 'Abnormal urine or renal function', next: 'vasc-renal' },
      { label: 'No organ threat identified', next: 'vasc-mimics' },
    ],
  },
  {
    id: 'vasc-mimics', type: 'question', module: 4, title: 'Relapse, infection or drug effect?',
    summary: 'ANCA positivity alone cannot establish relapse. Review infection, recent infusions, new medicines and prior organ damage.',
    body: 'Check CBC with differential, renal and liver function, urine and targeted cultures. Endocarditis may cause positive ANCA, nephritis and embolic lesions. Ask about hydralazine, propylthiouracil and cocaine exposure. Check for cytopenias after cyclophosphamide, opportunistic infection after rituximab and hepatic injury with avacopan. [Mimics and tests](#/info/vasc-steps) · [Drug risks](#/info/vasc-drugs)',
    citation: [1,2,3,10,11,16,17,19,21,22,23],
    options: [
      { label: 'Unstable, hypoxic or rapidly worsening', next: 'vasc-unstable', urgency: 'critical' },
      { label: 'Fever, suspected infection, toxicity or cytopenia', next: 'vasc-infection' },
      { label: 'New renal findings', next: 'vasc-renal' },
      { label: 'Reassuring screen and no organ threat', next: 'vasc-dispo' },
    ],
  },
  {
    id: 'vasc-infection', type: 'result', module: 5, title: 'Assess infection and treatment toxicity together',
    recommendation: 'Start immediate antibiotics for probable sepsis, shock or febrile neutropenia. Admit for serious infection or significant toxicity.',
    body: 'Obtain cultures without delaying therapy. For suspected endocarditis obtain multiple blood culture sets and echo. Follow [sepsis care](#/tree/sepsis) and local neutropenic fever protocol. Consider Pneumocystis with dry cough and hypoxia.\n\nReview last doses with the treating team before further immunosuppression. Preserve adrenal coverage. Jaundice on avacopan → promptly discontinue, obtain liver tests and call the prescriber urgently. [Medication safety](#/info/vasc-drugs) · [Concurrent organ threat](#/info/vasc-rescue)',
    citation: [1,3,10,14,15,16,17,19,21,22,23], safetyLevel: 'warning', confidence: 'recommended',
  },
  {
    id: 'vasc-dispo', type: 'result', module: 5, title: 'Safe disposition and repeat testing',
    recommendation: 'Home only with stable vitals, reassuring organ screen, no serious infection, controlled symptoms and reliable early reassessment.',
    body: '**Observe, admit or transfer** for organ involvement, progressive purpura, necrosis, GI bleeding, systemic illness, major drug toxicity or uncertain follow-up.\n\nFor mild skin-limited disease, elevate legs, use gentle wound care and review possible drug triggers with the prescriber. Avoid empiric steroid bursts and NSAIDs with renal or bleeding risk. Arrange prompt primary and specialty review, [fresh-lesion biopsy and serial urine checks](#/info/vasc-biopsy). Document pending tests and callback ownership.\n\nReturn immediately for fever, spreading rash, dyspnea, hemoptysis, dark or reduced urine, edema, severe abdominal pain, bleeding, weakness, eye pain or visual change.',
    citation: [3,6,7,8,11,20], confidence: 'recommended',
  },
];

export const SYSTEMIC_VASCULITIS_MODULE_LABELS = ['Triage', 'Lung and kidney', 'Ischemia', 'Patterns', 'Disposition'];
export const SYSTEMIC_VASCULITIS_CITATIONS: Citation[] = VASC_SOURCES.map((text, i) => ({ num: i + 1, text }));
