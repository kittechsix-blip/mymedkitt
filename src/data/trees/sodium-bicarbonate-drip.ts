// MedKitt - Sodium Bicarbonate Drip Protocol
// Indication -> recipe -> monitoring -> toxicology targets -> stop conditions

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const SODIUM_BICARBONATE_DRIP_NODES: DecisionNode[] = [
  {
    id: 'bicarbdrip-start',
    type: 'info',
    module: 1,
    title: 'Sodium Bicarbonate Drip Protocol',
    body: '[Bicarbonate Drip Steps](#/info/bicarbdrip-steps)\n\nThis consult is for continuous sodium bicarbonate infusion, not reflex ampules during routine resuscitation.\n\nCommon ED/ICU indications:\n- Severe metabolic acidemia, especially pH <=7.20 with moderate-severe AKI or bicarbonate loss\n- Hyperkalemia with metabolic acidosis when isotonic bicarbonate can be used as resuscitative fluid\n- Salicylate toxicity requiring serum/urine alkalinization\n- Sodium-channel blocker toxicity after bolus therapy when QRS/pH targets require maintenance infusion\n\nDo not use bicarbonate drip as routine treatment for cardiac arrest, isolated lactic acidosis without severe acidemia/AKI, routine DKA, or primary respiratory acidosis.',
    citation: [1, 2, 3, 4],
    next: 'bicarbdrip-scenario',
    summary: 'Bicarbonate infusion is indication-specific; avoid routine use without severe acidemia, alkalinization target, or tox indication.',
    safetyLevel: 'critical',
  },
  {
    id: 'bicarbdrip-scenario',
    type: 'question',
    module: 1,
    title: 'Indication',
    body: 'Why are you starting a bicarbonate drip?',
    options: [
      { label: 'Severe metabolic acidemia / AKI', description: 'pH <=7.20, HCO3 low, AKI/uremia or bicarbonate loss physiology', next: 'bicarbdrip-metabolic', urgency: 'critical' },
      { label: 'Hyperkalemia + metabolic acidosis', description: 'Acidotic hyperkalemia, often AKI/volume depletion', next: 'bicarbdrip-hyperk', urgency: 'critical' },
      { label: 'Salicylate toxicity', description: 'Urinary/serum alkalinization and dialysis bridge', next: 'bicarbdrip-salicylate', urgency: 'critical' },
      { label: 'TCA / sodium-channel blocker', description: 'QRS widening, ventricular dysrhythmia, hypotension after boluses', next: 'bicarbdrip-sodium-channel', urgency: 'critical' },
      { label: 'Unclear or routine arrest/lactic/DKA', description: 'Stop and reassess indication', next: 'bicarbdrip-not-routine', urgency: 'critical' },
    ],
    citation: [1, 2, 3, 4],
    summary: 'The target and rate depend on whether the goal is pH correction, potassium shift, urine alkalinization, or sodium-channel rescue.',
  },
  {
    id: 'bicarbdrip-metabolic',
    type: 'info',
    module: 2,
    title: 'Severe Metabolic Acidemia / AKI',
    body: 'Consider bicarbonate infusion when severe metabolic acidemia is clinically important and reversible/supportable.\n\nBest-supported ICU phenotype:\n- pH <=7.20 with low bicarbonate and moderate-severe AKI\n- Uremic or non-anion-gap/bicarbonate-loss acidosis\n- Severe acidemia contributing to vasopressor resistance or cardiac dysfunction\n\nRecipe:\n- [Sodium bicarbonate](#/drug/sodium-bicarbonate/isotonic bicarbonate infusion) 150 mEq in 1 L D5W or sterile water per local pharmacy policy\n- Typical rate 100-250 mL/hr, or as resuscitative fluid if volume depleted\n- Target pH often >7.20 initially, then >7.30 when using BICAR-ICU-style endpoints\n\nTreat the cause and plan dialysis when acidosis is refractory or due to renal failure/toxin requiring clearance.',
    citation: [1, 2, 5],
    next: 'bicarbdrip-recipe',
    summary: 'Best evidence is severe acidemia with AKI; bicarbonate is a bridge, not source control.',
    safetyLevel: 'critical',
  },
  {
    id: 'bicarbdrip-hyperk',
    type: 'info',
    module: 2,
    title: 'Hyperkalemia + Metabolic Acidosis',
    body: 'Do not use bicarbonate routinely for acute hyperkalemia (UK Kidney Association Guideline 16.5, grade 2C): the potassium-lowering effect is weak and does not track baseline pH or bicarbonate. Reserve isotonic bicarbonate for patients with a separate indication, such as severe metabolic acidemia (pH <=7.20) with AKI, or hypovolemia needing resuscitation fluid.\n\nDo first if ECG changes/severe K:\n- Calcium for membrane stabilization\n- Insulin/dextrose and albuterol for rapid intracellular shift\n- Dialysis/diuresis/potassium binders for removal when appropriate\n\nBicarbonate strategy:\n- Use [Sodium bicarbonate](#/drug/sodium-bicarbonate/hyperkalemia with metabolic acidosis) isotonic infusion as resuscitative fluid when hypovolemic/acidotic\n- Recipe: 150 mEq in 1 L D5W or sterile water per policy\n- Rate: 500-1000 mL/hr initially if true resuscitation fluid is needed; slower if euvolemic or overload risk\n- Once serum bicarbonate is >24 and additional volume is needed, transition to balanced crystalloid\n\nDo not rely on bicarbonate alone for life-threatening hyperkalemia.',
    citation: [2, 6],
    next: 'bicarbdrip-recipe',
    summary: 'Isotonic bicarbonate can help acidotic hyperkalemia, but calcium/insulin/removal remain essential.',
    safetyLevel: 'critical',
  },
  {
    id: 'bicarbdrip-salicylate',
    type: 'info',
    module: 2,
    title: 'Salicylate Toxicity',
    body: 'Goal is serum and urine alkalinization, not correction of a bicarbonate number.\n\nInitial sequence:\n- Call poison center/toxicology and nephrology early\n- Give [Sodium bicarbonate](#/drug/sodium-bicarbonate/salicylate toxicity) 1-2 mEq/kg IV bolus if severe toxicity, acidemia, altered mental status, or before unavoidable intubation\n- Start infusion: 150 mEq sodium bicarbonate in 1 L D5W, typically 150-250 mL/hr\n- Add [Potassium chloride IV](#/drug/potassium-chloride-iv/severe hypokalemia) 30-40 mEq/L unless contraindicated; hypokalemia blocks urine alkalinization\n\nTargets:\n- Serum pH 7.45-7.55, avoid >7.60\n- Urine pH 7.5-8.0\n- Urine output 2-3 mL/kg/hr when feasible\n\nDo not use acetazolamide. Escalate to hemodialysis for severe poisoning or alkalinization failure.',
    citation: [3, 7],
    next: 'bicarbdrip-monitor',
    summary: 'Salicylate bicarbonate infusion targets urine pH and requires aggressive potassium support.',
    safetyLevel: 'critical',
  },
  {
    id: 'bicarbdrip-sodium-channel',
    type: 'info',
    module: 2,
    title: 'TCA / Sodium-Channel Blocker',
    body: 'Bicarbonate infusion is maintenance therapy after boluses when sodium-channel blockade persists.\n\nInitial therapy:\n- [Sodium bicarbonate](#/drug/sodium-bicarbonate/TCA Overdose — Sodium Channel Blockade) 1-2 mEq/kg IV bolus\n- Repeat boluses q3-5 min until QRS narrows, hypotension improves, or pH target reached\n- Target serum pH 7.50-7.55 and QRS <100 ms when feasible\n\nInfusion:\n- 150 mEq sodium bicarbonate in 1 L D5W at 150-250 mL/hr\n- Continue while QRS or hemodynamics require alkalinization\n- Monitor pH, potassium, ionized calcium, sodium, QRS width\n\nAvoid class IA/IC antiarrhythmics. Treat seizures with benzodiazepines and involve poison center/toxicology.',
    citation: [4, 8],
    next: 'bicarbdrip-monitor',
    summary: 'TCA/sodium-channel toxicity uses boluses first, then infusion to maintain pH/QRS targets.',
    safetyLevel: 'critical',
  },
  {
    id: 'bicarbdrip-not-routine',
    type: 'result',
    module: 1,
    title: 'Not Routine Bicarbonate Drip',
    body: 'Do not start bicarbonate infusion for:\n- Routine cardiac arrest/CPR without hyperkalemia or sodium-channel blocker toxicity\n- Isolated respiratory acidosis; improve ventilation instead\n- Routine lactic acidosis without severe acidemia/AKI or bicarbonate-loss physiology\n- Routine DKA; insulin/fluids/potassium are definitive. The 2024 ADA hyperglycemic crises consensus report recommends bicarbonate only in severe acidosis (pH <7.0), and even then no mortality benefit has been shown (the older 2009 ADA threshold was pH <6.9)\n- Metabolic alkalosis\n- Uncontrolled volume overload or severe hypernatremia unless benefit clearly outweighs risk\n\nIf pH is critically low, identify whether bicarbonate can be ventilated off as CO2; inadequate ventilation can worsen intracellular/respiratory acidosis.',
    recommendation: 'Hold bicarbonate drip and treat the underlying process unless a clear indication/target exists.',
    confidence: 'recommended',
    citation: [1, 4, 9, 10],
    summary: 'Bicarbonate infusion should not be reflexive for routine arrest, respiratory acidosis, DKA, or lactic acidosis.',
    safetyLevel: 'critical',
  },
  {
    id: 'bicarbdrip-recipe',
    type: 'info',
    module: 3,
    title: 'Recipe / Administration',
    body: 'Common isotonic bicarbonate recipe:\n- 150 mEq sodium bicarbonate = three 50 mEq ampules of 8.4% NaHCO3\n- Add to 1 L D5W or sterile water per local pharmacy policy\n- Final solution is approximately isotonic bicarbonate: about 130 mEq/L if the three ampules (150 mL) are added to a full 1 L bag (total ~1.15 L); 150 mEq/L only if 150 mL is withdrawn from the bag first\n\nRates:\n- Maintenance/metabolic acidosis: commonly 100-250 mL/hr\n- Hyperkalemic metabolic acidosis with hypovolemia: may run 500-1000 mL/hr as resuscitative fluid\n- Salicylate or sodium-channel toxicity: commonly 150-250 mL/hr, titrated to pH/urine/QRS targets\n\nLine considerations:\n- Use pump and label clearly\n- Central access preferred for repeated hypertonic ampules or concentrated preparations\n- Peripheral isotonic bicarbonate infusion is commonly used if IV is reliable and local policy allows',
    citation: [2, 3, 4, 6],
    next: 'bicarbdrip-monitor',
    summary: 'Standard drip recipe is 150 mEq sodium bicarbonate in 1 L D5W/sterile water, rate by indication.',
  },
  {
    id: 'bicarbdrip-monitor',
    type: 'info',
    module: 3,
    title: 'Monitoring',
    body: 'Core monitoring:\n- VBG/ABG q2-4 hr during active titration; q1-2 hr if unstable or target-dependent tox case\n- BMP q2-4 hr: sodium, potassium, bicarbonate, chloride, creatinine\n- Ionized calcium q4-6 hr or sooner if symptomatic/hypocalcemia risk\n- Volume status, pulmonary edema, urine output\n- Continuous ECG for hyperkalemia, TCA/sodium-channel toxicity, severe acidemia, or rapid shifts\n\nToxicology targets:\n- Salicylate: serum pH 7.45-7.55, urine pH 7.5-8.0, K often >=4.0-4.5\n- TCA/sodium-channel blocker: QRS narrowing and serum pH 7.50-7.55\n\nVentilation requirement:\n- Bicarbonate generates CO2. Ensure the patient can increase minute ventilation or is mechanically ventilated appropriately.',
    citation: [1, 3, 4, 8],
    next: 'bicarbdrip-complications',
    summary: 'Monitor pH, sodium, potassium, ionized calcium, volume, ECG, and ventilation.',
    safetyLevel: 'critical',
  },
  {
    id: 'bicarbdrip-complications',
    type: 'info',
    module: 4,
    title: 'Complications',
    body: 'Watch for:\n- Hypernatremia and hyperosmolality\n- Hypokalemia from intracellular shift\n- Lower ionized calcium with tetany, seizures, hypotension, or reduced contractility\n- Volume overload/pulmonary edema\n- Metabolic alkalosis\n- Increased CO2 load with worsening respiratory acidosis if ventilation is inadequate\n- Delayed dialysis when bicarbonate is used beyond its role as a bridge\n\nStop or slow the drip when targets are reached, adverse effects develop, or definitive therapy has taken over.',
    citation: [1, 4, 5],
    next: 'bicarbdrip-dispo',
    summary: 'Major risks are sodium/volume load, hypokalemia, low ionized calcium, alkalemia, and CO2 generation.',
  },
  {
    id: 'bicarbdrip-dispo',
    type: 'result',
    module: 4,
    title: 'Disposition / Handoff',
    body: 'Most bicarbonate drip patients need ICU, stepdown, or close monitored care.\n\nHandoff must include:\n- Indication and target: pH, urine pH, QRS, potassium, or bridge to dialysis\n- Recipe and current rate\n- Total bicarbonate/sodium administered\n- Latest pH, Na, K, ionized Ca, creatinine, urine output\n- Ventilation status and CO2 clearance\n- Stop criteria and next lab time\n- Toxicology/nephrology/poison center recommendations when applicable',
    recommendation: 'Continue only with a clear endpoint, monitoring schedule, and definitive treatment plan.',
    confidence: 'recommended',
    citation: [1, 2, 3, 4],
    summary: 'Bicarbonate drips require monitored disposition and explicit stop criteria.',
  },
];

export const SODIUM_BICARBONATE_DRIP_MODULE_LABELS = ['Indication', 'Use Case', 'Recipe', 'Monitor'];

export const SODIUM_BICARBONATE_DRIP_CITATIONS: Citation[] = [
  { num: 1, text: 'Jaber S, et al. Sodium bicarbonate therapy for patients with severe metabolic acidaemia in the ICU (BICAR-ICU). Lancet. 2018;392(10141):31-40.' },
  { num: 2, text: 'EMCrit/IBCC. Hyperkalemia and isotonic bicarbonate resuscitation. Accessed 2026.' },
  { num: 3, text: 'EMCrit/IBCC. Salicylate intoxication and urinary alkalinization. Accessed 2026.' },
  { num: 4, text: 'EMCrit/IBCC and toxicology reviews. Sodium-channel blocker/TCA bicarbonate management. Accessed 2026.' },
  { num: 5, text: 'Forsythe SM, Schmidt GA. Sodium bicarbonate for the treatment of lactic acidosis. Chest. 2000;117(1):260-267.' },
  { num: 6, text: 'EMCrit/IBCC. Fluid selection and pH-guided fluid resuscitation. Accessed 2026.' },
  { num: 7, text: 'American College of Medical Toxicology guidance and poison center practice patterns for salicylate alkalinization/hemodialysis. Accessed 2026.' },
  { num: 8, text: 'Hoffman RS, et al. Goldfrank\'s Toxicologic Emergencies. Sodium-channel blocker and salicylate poisoning chapters. 11th ed.' },
  { num: 9, text: 'Panchal AR, et al. 2020 AHA Guidelines for Adult Basic and Advanced Life Support. Circulation. 2020;142:S366-S468.' },
  { num: 10, text: 'Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic crises in adults with diabetes: a consensus report (ADA/EASD/JBDS/AACE/DTS). Diabetes Care. 2024;47(8):1257-1275. Bicarbonate considered only in severe acidosis pH <7.0.' },
];

export const SODIUM_BICARBONATE_DRIP_CRITICAL_ACTIONS = [
  { text: 'Confirm a clear bicarbonate indication and target before starting a drip.', nodeId: 'bicarbdrip-scenario' },
  { text: 'Use isotonic bicarbonate recipe deliberately: 150 mEq in 1 L D5W/sterile water per policy.', nodeId: 'bicarbdrip-recipe' },
  { text: 'For salicylate toxicity, add potassium support and target urine pH 7.5-8.0.', nodeId: 'bicarbdrip-salicylate' },
  { text: 'For sodium-channel blocker toxicity, bolus first and titrate to QRS narrowing/pH 7.50-7.55.', nodeId: 'bicarbdrip-sodium-channel' },
  { text: 'Do not use bicarbonate drip for routine arrest, respiratory acidosis, routine DKA, or unclear lactic acidosis.', nodeId: 'bicarbdrip-not-routine' },
];

export const SODIUM_BICARBONATE_DRIP_NODE_COUNT = SODIUM_BICARBONATE_DRIP_NODES.length;

