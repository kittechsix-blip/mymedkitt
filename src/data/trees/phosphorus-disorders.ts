// MedKitt - Phosphorous Disorders
// Hypophosphatemia and hyperphosphatemia: replacement, elimination, TLS/refeeding, CKD/dialysis caveats.

import type { DecisionNode } from '../../models/types.js';
import type { CriticalAction } from '../../services/tree-service.js';
import type { Citation } from './neurosyphilis.js';

export const PHOSPHORUS_DISORDERS_CRITICAL_ACTIONS: CriticalAction[] = [
  { text: 'Phos <1 mg/dL or symptomatic hypophosphatemia: use monitored IV phosphate replacement.', nodeId: 'phos-hypo-severe' },
  { text: 'Potassium phosphate requires K <4 mEq/L and renal clearance. If impaired, review replacement with pharmacy.', nodeId: 'phos-hypo-severe' },
  { text: 'Severe hyperphosphatemia with renal failure, symptomatic hypocalcemia, or TLS may require urgent dialysis.', nodeId: 'phos-hyper-acute' },
  { text: 'Do not reflexively give calcium for asymptomatic TLS-related hypocalcemia; treat phosphate and clinical instability.', nodeId: 'phos-stop' },
  { text: 'Refeeding/DKA/alcohol use: monitor phosphate, K, and Mg together; phosphate can crash quickly after insulin or nutrition.', nodeId: 'phos-refeeding' },
];

export const PHOSPHORUS_DISORDERS_NODES: DecisionNode[] = [
  {
    id: 'phos-start',
    type: 'question',
    module: 1,
    title: 'Phosphate Disorder',
    body: 'Serum phosphorus reflects phosphate concentration. Interpret with calcium, magnesium, potassium, renal function, acid-base status, insulin/nutrition exposure, and cell-lysis risk.\n\nWhich pathway fits?',
    citation: [1, 2, 3],
    options: [
      { label: 'Hypophosphatemia', description: 'Phos <2.5 mg/dL', next: 'phos-hypo-triage' },
      { label: 'Hyperphosphatemia', description: 'Elevated phosphate or Ca-phosphate problem', next: 'phos-hyper-triage' },
      { label: 'DKA / refeeding / TLS context', description: 'Dynamic phosphate shifts expected', next: 'phos-refeeding', urgency: 'urgent' },
    ],
    summary: 'Route to hypoPhos, hyperPhos, or dynamic shift context; always interpret with Ca/Mg/K/renal function.',
  },
  {
    id: 'phos-steps',
    type: 'info',
    module: 1,
    title: 'Phosphate Steps',
    body: '1. Confirm severity and symptoms.\n2. Check Ca, Mg, K, creatinine, glucose/insulin exposure, acid-base status, CK, uric acid, and nutrition/refeeding risk.\n3. Low phosphate: replace orally unless severe, symptomatic, unable to take PO, or critical illness requires IV.\n4. High phosphate: stop phosphate load, treat cell lysis/renal failure, avoid unnecessary calcium, and consider binders or dialysis.\n5. Recheck labs after therapy because phosphate treatment can move Ca, Mg, K, and renal risk in the wrong direction.',
    citation: [1, 2, 3],
    next: 'phos-start',
    summary: 'Confirm severity, check paired electrolytes and renal/cell-lysis context, replace or eliminate with close rechecks.',
    skippable: true,
  },
  {
    id: 'phos-hypo-triage',
    type: 'question',
    module: 2,
    title: 'Hypophosphatemia Severity',
    body: 'Symptoms usually emerge when phosphate is <1 mg/dL, but ICU, DKA, alcoholism, malnutrition, refeeding, sepsis, respiratory failure, rhabdomyolysis, hemolysis, or myocardial dysfunction lowers the treatment threshold.',
    citation: [1, 2],
    options: [
      { label: 'Severe / symptomatic', description: 'Phos <1, respiratory/cardiac/neuromuscular symptoms, rhabdo, hemolysis', next: 'phos-hypo-severe', urgency: 'critical' },
      { label: 'Mild-moderate / stable', description: 'Phos 1-2.5 and able to take PO', next: 'phos-hypo-stable' },
      { label: 'Refeeding or DKA', description: 'High-risk shift state; monitor K/Mg together', next: 'phos-refeeding', urgency: 'urgent' },
    ],
    summary: 'Severe or symptomatic hypophosphatemia needs monitored IV replacement; stable patients usually get oral replacement.',
  },
  {
    id: 'phos-hypo-severe',
    type: 'info',
    module: 2,
    title: 'Severe Hypophosphatemia: IV Potassium Phosphate Dosing',
    body: "Adult severe hypophosphatemia (P <1 mg/dL): initial IV potassium phosphate replacement dose [0.44–0.64 mmol/kg](#/calculator/iv-potassium-phosphate) phosphorus (maximum 45 mmol per dose).\n\n**Check before ordering**\n- K must be <4 mEq/L. If ≥4, consider [sodium phosphate](#/drug/sodium-phosphate/Severe hypophosphatemia) under its own protocol.\n- Normalize calcium first. Exclude AKI, anuria and ongoing potassium release. No [potassium phosphate](#/drug/potassium-phosphate/Severe hypophosphatemia) for eGFR <30 or ESRD. At stable eGFR 30 to <60 start at [0.44 mmol/kg](#/calculator/iv-potassium-phosphate).\n- Use actual weight. If substantially above ideal weight, discuss adjusted weight with pharmacy. Count potassium from all sources.\n\n**60 kg • normal renal function**\nStarting range 26.4–38.4 mmol. [0.50 mmol/kg](#/calculator/iv-potassium-phosphate) gives 30 mmol phosphorus + 44 mEq K. [0.60 mmol/kg](#/calculator/iv-potassium-phosphate) gives 36 mmol. Choose one dose.\n\n**30 mmol over 6 h • example order**\nVerify concentrate 3 mmol P + 4.4 mEq K per mL. Pharmacy prepares two sequential bags. For EACH bag use 5 mL concentrate (15 mmol P + 22 mEq K). Aseptically dilute with NS or D5W to the FINAL volume below. Mix and inspect. Stagger preparation. Finish each bag within 4 h of dilution at room temperature (Fresenius Kabi).\n- Peripheral: 250 mL over 3 h (≈83.3 mL/h) twice in sequence.\n- Central: 100 mL over 3 h (≈33.3 mL/h) twice in sequence.\n- Both deliver 5 mmol P/h and 7.33 mEq K/h. Pump by volume and time. No overlap, IV push, undiluted infusion or calcium co-infusion. Monitor ECG, P, K, Ca, Mg and renal function. Recheck before redosing.\n\n**Other indications**\nSevere symptoms, respiratory failure, myocardial dysfunction, rhabdomyolysis, hemolysis or inability to take PO may warrant IV therapy at higher phosphorus levels. Use the measured level and product-specific dosing table. Do not apply the severe range automatically. [Refeeding syndrome](#/tree/eating-disorders/node/ed-refeeding).",
    citation: [1, 2, 7, 8, 9, 10],
    next: 'phos-monitoring',
    summary: 'Adult P <1 mg/dL: check K, calcium and renal function before IV replacement. Open dosing below for the weight calculator and pump settings.',
    safetyLevel: 'critical',
  },
  {
    id: 'phos-hypo-stable',
    type: 'result',
    module: 2,
    title: 'Stable Hypophosphatemia',
    body: 'Use oral phosphate replacement when stable, asymptomatic/mildly symptomatic, and able to take PO. Treat the cause: refeeding, DKA/insulin shift, respiratory alkalosis, alcohol use, poor intake, antacids/binders, vitamin D deficiency, hyperparathyroidism, renal wasting/Fanconi, or iron infusion-related FGF23 effect.\n\nRecheck phosphate and paired electrolytes within the clinical timeframe of the trigger.',
    recommendation: 'Oral replacement is preferred for stable mild-moderate hypophosphatemia; admit when severe, symptomatic, recurrent, renal-risk, or shift-state physiology is active.',
    citation: [1, 2, 6],
    confidence: 'recommended',
  },
  {
    id: 'phos-monitoring',
    type: 'info',
    module: 2,
    title: 'IV Phosphate Monitoring',
    body: 'Monitor during and after IV replacement:\n- Phosphate, calcium/ionized calcium, magnesium, potassium, creatinine\n- ECG/telemetry for severe deficiency, K-containing replacement, or cardiac disease\n- Symptoms: weakness, respiratory failure, paresthesias/tetany, arrhythmia, rhabdo\n\nComplications of aggressive IV phosphate: hypocalcemia, hyperphosphatemia, hypomagnesemia, hyperkalemia with KPhos, soft-tissue precipitation, AKI, and hypotension with rapid infusion.',
    citation: [1, 2],
    next: 'phos-stop',
    summary: 'IV phosphate requires Ca/Mg/K/Cr monitoring and attention to hypocalcemia, hyperkalemia, precipitation, and AKI.',
    safetyLevel: 'warning',
  },
  {
    id: 'phos-hyper-triage',
    type: 'question',
    module: 3,
    title: 'Hyperphosphatemia Context',
    body: 'High phosphate is usually renal failure, cell lysis, phosphate load, or pseudohyperphosphatemia. Severity depends on trajectory, calcium symptoms, renal function, and TLS/rhabdo context.',
    citation: [3, 4, 5],
    options: [
      { label: 'Acute severe / TLS / rhabdo', description: 'Rapidly rising phosphate, AKI, hypocalcemia symptoms, cell lysis', next: 'phos-hyper-acute', urgency: 'critical' },
      { label: 'CKD / dialysis chronic pattern', description: 'Persistent hyperphosphatemia in CKD-MBD', next: 'phos-hyper-ckd' },
      { label: 'Medication or phosphate load', description: 'Phosphate enema/laxative, supplement, bowel prep, vitamin D toxicity', next: 'phos-hyper-acute', urgency: 'urgent' },
    ],
    summary: 'Hyperphosphatemia management depends on acute cell lysis/load versus chronic CKD-MBD.',
  },
  {
    id: 'phos-hyper-acute',
    type: 'info',
    module: 3,
    title: 'Acute Hyperphosphatemia',
    body: 'Immediate actions:\n1. Stop phosphate intake/load and offending bowel prep/enemas/supplements.\n2. Treat the driver: TLS, rhabdomyolysis, AKI, phosphate ingestion, vitamin D excess.\n3. Hydrate and promote renal excretion if kidney function and volume status permit.\n4. Use non-calcium phosphate binder such as [Sevelamer](#/drug/sevelamer/Hyperphosphatemia) when enteral therapy is appropriate.\n5. Call nephrology early for severe AKI, anuria, symptomatic hypocalcemia, Ca-phosphate precipitation concern, or rapidly rising phosphate; dialysis may be definitive.',
    citation: [3, 4, 5],
    next: 'phos-stop',
    summary: 'Stop phosphate load, treat cell lysis/AKI, use binder if enteral, and dialyze severe renal or symptomatic cases.',
    safetyLevel: 'critical',
  },
  {
    id: 'phos-hyper-ckd',
    type: 'result',
    module: 3,
    title: 'CKD-MBD Hyperphosphatemia',
    body: 'In CKD, do not manage phosphate as an isolated number. Review serial phosphate, calcium, PTH, alkaline phosphatase, diet, binder adherence, vitamin D/calcimimetic therapy, and dialysis adequacy.\n\nKDIGO recommends lowering persistently elevated phosphate toward normal, avoiding hypercalcemia, limiting calcium-based binders in adults receiving phosphate-lowering therapy, and using serial trends rather than one isolated value.',
    recommendation: 'Coordinate chronic CKD-MBD changes with nephrology; ED management focuses on severe symptoms, acute loads, missed dialysis, and dangerous Ca-phosphate physiology.',
    citation: [4],
    confidence: 'recommended',
  },
  {
    id: 'phos-refeeding',
    type: 'info',
    module: 4,
    title: 'Refeeding / DKA / Shift States',
    body: 'High-risk settings: malnutrition, alcohol use disorder, eating disorder, bariatric surgery, prolonged poor intake, DKA after insulin, respiratory alkalosis, sepsis, major burns, and post-operative critical illness.\n\nMonitor phosphate with potassium and magnesium. Replace before and during nutrition/insulin escalation when severe or falling rapidly. For established refeeding with precipitous or refractory electrolyte decline, reduce current calories/dextrose by about 50%, replace deficient phosphate/K/Mg, give thiamine and monitor closely [10]. [Open established refeeding treatment](#/tree/eating-disorders/node/ed-refeeding). This calorie-reduction guidance is for refeeding syndrome, not a substitute for DKA insulin/dextrose protocols.',
    citation: [1, 6, 10],
    next: 'phos-hypo-triage',
    summary: 'Refeeding/DKA states can rapidly shift phosphate intracellularly; monitor and replace phos/K/Mg together.',
    safetyLevel: 'warning',
  },
  {
    id: 'phos-stop',
    type: 'result',
    module: 4,
    title: 'STOP: Phosphate Pitfalls',
    body: '- Do not give IV phosphate without checking potassium and renal function.\n- Do not use potassium phosphate when hyperkalemic, anuric, or high-risk for potassium accumulation — it delivers a fixed 1.47 mEq of potassium per mmol of phosphorus (30 mmol P = 44 mEq K), and requires serum K below 4 mEq/L.\n- For potassium phosphate, check BOTH concentration and rate. Peripheral maximum 6.8 mmol/100 mL and 6.8 mmol/h (10 mEq K/h). Central maximum 18 mmol/100 mL and 15 mmol/h (22 mEq K/h). Continuous ECG above 10 mEq K/h. Never run with calcium-containing fluids — rapid infusion causes transient hyperphosphatemia, acute hypocalcemia and precipitation.\n- Do not give repeated IV calcium for asymptomatic hypocalcemia from severe hyperphosphatemia/TLS; treat phosphate and clinical instability.\n- Do not ignore magnesium; phosphate depletion and phosphate replacement can both worsen Mg problems.\n- Do not discharge severe, symptomatic, recurrent, renal-failure, TLS, rhabdo, DKA, or refeeding-risk phosphate disorders without a monitoring plan.',
    recommendation: 'Phosphate therapy is paired-electrolyte therapy: recheck Ca/Mg/K/Cr and treat the driver.',
    citation: [1, 2, 3, 5, 8, 10],
    confidence: 'recommended',
  },
];

export const PHOSPHORUS_DISORDERS_MODULE_LABELS = [
  'Start',
  'Low Phosphate',
  'High Phosphate',
  'Shift / Stop',
];

export const PHOSPHORUS_DISORDERS_CITATIONS: Citation[] = [
  { num: 1, text: 'Farkas J. Hypophosphatemia. Internet Book of Critical Care (IBCC). EMCrit. Updated 2025. https://emcrit.org/ibcc/hypophos/' },
  { num: 10, text: 'da Silva JSV et al. ASPEN Consensus Recommendations for Refeeding Syndrome. Nutr Clin Pract. 2020;35:178-195. https://doi.org/10.1002/ncp.10474' },
  { num: 2, text: 'Bansal VK, Khammash AJ, Hanoon AH. Hypophosphatemia. StatPearls. Updated 2024. NCBI Bookshelf.' },
  { num: 3, text: 'Reddy P, Mooradian AD. Hyperphosphatemia. StatPearls. Updated 2024. NCBI Bookshelf.' },
  { num: 4, text: 'KDIGO CKD-MBD Update Work Group. KDIGO 2017 Clinical Practice Guideline Update for CKD-MBD. Kidney Int Suppl. 2017;7:1-59.' },
  { num: 5, text: 'Howard SC, Jones DP, Pui CH. The Tumor Lysis Syndrome. N Engl J Med. 2011;364:1844-1854. doi:10.1056/NEJMra0904569.' },
  { num: 6, text: 'Farkas J. Refeeding syndrome. Internet Book of Critical Care (IBCC). EMCrit. Updated 2024. https://emcrit.org/ibcc/refeeding/' },
  { num: 7, text: 'Geerse DA, Bindels AJ, Kuiper MA, Roos AN, Spronk PE, Schultz MJ. Treatment of hypophosphatemia in the intensive care unit: a review. Crit Care. 2010;14(4):R147.' },
  { num: 8, text: 'Potassium Phosphates Injection, USP. FDA prescribing information. Fresenius Kabi USA. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fbbd8380-9848-4862-8c73-2f53fcdf7120' },
  { num: 10, text: 'Vanderbilt University Medical Center. Phosphorous Replacement, p. 3. https://www.vumc.org/trauma-and-scc/sites/default/files/public_files/Manual/Nurse%20Managed%20Electrolyte%20Imbalance%20Protocol.pdf#page=3' },
  { num: 9, text: 'Sodium Phosphates Injection, USP, 3 mM P/mL. FDA prescribing information. Hospira/Pfizer. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e6169d3b-39d2-47f9-8d5b-b53ec069a722' },
];

export const PHOSPHORUS_DISORDERS_NODE_COUNT = PHOSPHORUS_DISORDERS_NODES.length;
