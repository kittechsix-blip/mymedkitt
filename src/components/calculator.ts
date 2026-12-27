import { ETCO2_GAP } from '../data/etco2-gap.js';
import { ETCO2_DKA_SCREEN } from '../data/etco2-dka-screen.js';
import { ATLS_SHOCK_CLASS } from '../data/atls-shock-class.js';
import { REVISED_TRAUMA_SCORE } from '../data/revised-trauma-score.js';
import { ATLS_THORACOTOMY } from '../data/atls-thoracotomy.js';
import { IVF_CYCLE_DAY } from '../data/ivf-cycle-day.js';
import { hcmGradient } from '../data/hcm-gradient.js';
import { packetClearance as PACKET_CLEARANCE_CALCULATOR } from '../data/packet-clearance.js';
import { MAOI_TOOLS } from '../data/maoi-tyramine-calculators.js';
import { HPI_MATERIAL, HPI_TETANUS, HPI_TRANSFER } from '../data/high-pressure-injection-calculators.js';
import { FACIAL_SWELLING_HUB_CALCULATORS } from '../data/facial-swelling-hub-calculators.js';
import { MUCORMYCOSIS_CALCULATORS } from '../data/mucormycosis-calculators.js';
import { SINUSITIS_COMPLICATIONS_CALCULATORS } from '../data/sinusitis-complications-calculators.js';
import { FACIAL_FRACTURES_CALCULATORS } from '../data/facial-fractures-calculators.js';
import { ODONTOGENIC_INFECTION_CALCULATORS } from '../data/odontogenic-infection-calculators.js';
import { PAROTITIS_MUMPS_CALCULATORS } from '../data/parotitis-mumps-calculators.js';
import { AGS_TIMELINE, AGS_DISCHARGE } from '../data/alpha-gal-calculators.js';
import { POLYDIPSIA_LABS, POLYDIPSIA_TREND } from '../data/polydipsia-calculators.js';
import { FIRST_TRIMESTER_LOSS_ASSESSMENT_CALCULATOR } from '../data/first-trimester-loss-assessment.js';
import { RENAL_COLIC_DISPOSITION_CALCULATOR } from '../data/renal-colic-disposition.js';
import { BELL_PALSY_PROGNOSIS_CALCULATOR } from '../data/bell-palsy-prognosis.js';
import { buildScaleModel, appendScoreScale } from './score-scale.js';
import { criteriaFirstEligible, mountScoreDock } from './score-dock.js';
import { syncNextStepKeys } from './next-step-keys.js';
import type { NextStepTarget } from './next-step-keys.js';
import { getAllCategories } from '../services/category-service.js';
import type { ScaleModel } from './score-scale.js';
import { HEARING_FORK_CALCULATOR } from './hearing-fork.js';
import { HG_PLAN_BUILDER_CALCULATOR, HG_BASAL_START_CALCULATOR, HG_BASAL_TITRATE_CALCULATOR, HG_MEAL_CORRECTION_CALCULATOR } from './hyperglycemia-calculators.js';
import { IO_ANATOMY_TOOL } from './io-anatomy.js';
import { PEDI_ZONE_CALCULATOR, PEDI_WEIGHT_CALCULATOR, PEDI_AIRWAY_CALCULATOR, PEDI_TUBES_CALCULATOR, PEDI_ARREST_CALCULATOR, PEDI_RSI_CALCULATOR, PEDI_SEIZURE_CALCULATOR, PEDI_SHOCK_CALCULATOR, NEO_NUMBERS_CALCULATOR } from './pedi-resus-ui.js';
import { US_IV_CALCULATOR } from './us-iv.js';
import { mountPedsWeightCard } from './peds-weight-card.js';
import { HTNE_BP_TARGET_CALCULATOR } from './htne-bp-target.js';
import { ARDS_PBW_TIDAL_VOLUME_CALCULATOR } from './ards-pbw-tidal-volume.js';
import { ARDS_PF_BERLIN_CALCULATOR } from './ards-pf-berlin.js';
import { ADROGUE_MADIAS_CALCULATOR } from './adrogue-madias.js';
import { FROSTBITE_CAUCHY_CALCULATOR, FROSTBITE_REPERFUSION_CALCULATOR, FROSTBITE_ILOPROST_RATE_CALCULATOR } from './frostbite-calculators.js';
import { HEMOLYSIS_LABS_CALCULATOR, RETIC_INDEX_CALCULATOR } from './hemolytic-anemia-calculators.js';
import { VKDB_TYPE_RISK_CALCULATOR, VKDB_LAB_PATTERN_CALCULATOR, VKDB_DOSES_CALCULATOR } from './vkdb-calculators.js';
import { floorVolume } from './la-combo-calculators.js';
import { LA_COMBO_CALCULATOR, laCapMg } from './la-combo-calculators.js';
import { KAWASAKI_CRITERIA_CALCULATOR, KAWASAKI_INCOMPLETE_CALCULATOR, KAWASAKI_HIGH_RISK_CALCULATOR, KAWASAKI_CORONARY_Z_CALCULATOR, KAWASAKI_DOSES_CALCULATOR } from './kawasaki-calculators.js';
import { RIBSCORE_CALCULATOR } from './ribscore.js';
import { RANSON_CALCULATOR } from './ranson.js';
import { AGE_ADJUSTED_DDIMER_CALCULATOR } from './age-adjusted-ddimer.js';
import { NM_INTUBATION_CALCULATOR } from './nm-intubation.js';
import { VACCINE_CALCULATOR } from './vaccine-ui.js';
import { PRIMARY_CARE_SCREENING_CALCULATOR } from './primary-care-screening-ui.js';
import { INH_PYRIDOXINE_CALCULATOR } from '../data/inh-pyridoxine.js';
import { VPA_L_CARNITINE_CALCULATOR, VPA_EXTRIP_CALCULATOR } from '../data/vpa-calculators.js';
import { BURSAL_FLUID_CALCULATOR } from '../data/bursitis-calculators.js';
import { CS_DELTA_P_CALCULATOR } from '../data/compartment-calculators.js';
import { AKI_KDIGO_CALCULATOR } from '../data/acute-kidney-injury-calculators.js';
import { CHILD_PUGH_CALCULATOR, MELD_3_CALCULATOR } from '../data/decompensated-cirrhosis-calculators.js';
import { PS_FLUIDS_CALCULATOR, PS_PREOP_CALCULATOR } from '../data/pyloric-calculators.js';
import { FPIES_DOSES_CALCULATOR, FPIES_CRITERIA_CALCULATOR } from '../data/fpies-calculators.js';
import { STROKE_REPERFUSION_CALCULATOR } from '../data/stroke-reperfusion.js';
import { AD_NITRATE_CALCULATOR, AD_PRESSURE_CALCULATOR } from '../data/ad-calculators.js';
import { PEN_LA_MAX_CALCULATOR } from '../data/penile-calculators.js';
import { PIT_APOPLEXY_CHECK_CALCULATOR } from '../data/pituitary-calculators.js';
import { NEW_ORLEANS_CALCULATOR, GCS_CALCULATOR } from '../data/head-trauma-calculators.js';
// MedKitt — Clinical Calculator Component
// Standalone calculators for scoring systems (PESI, sPESI, etc.)
// Renders interactive forms with real-time score computation.

import { mountTbsa, mountFluids, burnSession } from './burn-tools/tools.js';
import { renderDescription, markFormulaResult } from './formula-fraction.js';
import { markResultSheet } from './result-sheet.js';
import { markRxResult } from './rx-result.js';
import { markRangeBar } from './result-range-bar.js';
import { router } from '../services/router.js';
import { getFreshPatientContext, getContextFieldTime, setPatientContext, clearPatientContext, formatEnteredTime } from '../services/patient-context.js';
import { trackCalcOpen, trackCalcSubmit } from '../services/kittmd-analytics.js';
import { createCalcCarry, type CalcCarry } from './calc-carry-ui.js';
import { setConsultOnScreen, watchConsultFacts, type ConsultOrigin } from '../services/consult-origin.js';
import { renderBodyText, handleInlineLinkClick, showImageLightbox } from './text-renderer.js';
import { groupForDrawer, drawerCountText } from './calc-drawer.js';
import type { CalculatorField, CalculatorResultRange, CalculatorDefinition } from './calculator-types.js';
import { IPSS_CALCULATOR, PVR_INTERPRETATION_CALCULATOR, CAUDA_EQUINA_CHECKLIST_CALCULATOR, CATHETER_SIZING_GUIDE, MED_RETENTION_REFERENCE } from './calculators/urology.js';

export type { CalculatorDefinition };
export { MG_FVC_NIF_CALCULATOR };

// -------------------------------------------------------------------
// BAS (Bronchiolitis Assessment Score) Calculator Definition
// -------------------------------------------------------------------

const BAS_CALCULATOR: CalculatorDefinition = {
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
const TBSA_PEDS_CALCULATOR: CalculatorDefinition = {
  ...TBSA_ADULT_CALCULATOR, id: 'tbsa-peds', title: 'TBSA Calculator · Pediatric',
  customRender: (container) => {
    if (burnSession.tbsa === null) burnSession.mode = 'peds';
    mountTbsa(container, burnSession);
    dockBurnChrome(container);
  },
};
const PARKLAND_CALCULATOR: CalculatorDefinition = {
  id: 'burn-parkland', title: 'Fluid Resuscitation', subtitle: 'Parkland / Dell Seton / Rule of 10s',
  description: 'Uses the TBSA drawn in the burn tool. Review the selected protocol and actual fluid already given.',
  fields: [], results: [], thresholdNote: '', citations: [],
  customRender: (container) => { mountFluids(container, burnSession, 'parkland'); dockBurnChrome(container, true); },
};
const RULE_OF_10_CALCULATOR: CalculatorDefinition = {
  ...PARKLAND_CALCULATOR, id: 'burn-rule-of-10', title: 'Fluid Resuscitation · Rule of 10s',
  customRender: (container) => { mountFluids(container, burnSession, 'rule-of-10'); dockBurnChrome(container, true); },
};
const DELL_SETON_CALCULATOR: CalculatorDefinition = {
  ...PARKLAND_CALCULATOR, id: 'burn-dell-seton', title: 'Fluid Resuscitation · Dell Seton',
  customRender: (container) => { mountFluids(container, burnSession, 'dell-seton'); dockBurnChrome(container, true); },
};

const BSA_CALCULATOR: CalculatorDefinition = {
  id: 'bsa',
  title: 'Body Surface Area (BSA)',
  subtitle: 'Mosteller Formula',
  description: 'Calculates body surface area using the Mosteller formula. Used for pediatric hydrocortisone dosing in adrenal insufficiency, chemotherapy dosing, and other BSA-based calculations.',
  fields: [
    {
      name: 'height',
      label: 'Height',
      type: 'number',
      points: 0,
      valueIsPoints: true,
      unit: 'cm',
      description: 'Patient height in centimeters',
    },
    {
      name: 'weight',
      label: 'Weight',
      type: 'number',
      points: 0,
      valueIsPoints: true,
      unit: 'kg',
      description: 'Patient weight in kilograms',
    },
  ],
  results: [],
  thresholdNote: 'Pediatric HC dosing: Crisis = 50 mg/m² IV bolus. Maintenance = 6-10 mg/m²/day divided TID. Stress = 50-100 mg/m²/day.',
  citations: [
    'Mosteller RD. Simplified Calculation of Body-Surface Area. N Engl J Med. 1987;317(17):1098.',
    'Bornstein SR, et al. Diagnosis and Treatment of Primary Adrenal Insufficiency. JCEM. 2016;101(2):364-389.',
  ],
  computeResult: (values: Record<string, number>) => {
    const height = values['height'] || 0;
    const weight = values['weight'] || 0;

    if (height <= 0 || weight <= 0) {
      return {
        value: '--',
        label: 'Enter values',
        description: 'Enter height (cm) and weight (kg) to calculate BSA.',
        colorVar: '--color-text-muted',
      };
    }

    const bsa = Math.sqrt((height * weight) / 3600);
    const bsaRounded = Math.round(bsa * 100) / 100;
    const crisisDose = Math.round(bsaRounded * 50);
    const maintLow = Math.round(bsaRounded * 6);
    const maintHigh = Math.round(bsaRounded * 10);
    const stressLow = Math.round(bsaRounded * 50);
    const stressHigh = Math.round(bsaRounded * 100);

    return {
      value: bsaRounded + ' m\u00B2',
      label: 'Body Surface Area',
      description: 'BSA = \u221A(' + height + ' \u00D7 ' + weight + ' / 3600) = ' + bsaRounded + ' m\u00B2\n\nHydrocortisone Dosing:\n\u2022 Crisis: 50 mg/m\u00B2 = ' + crisisDose + ' mg IV bolus\n\u2022 Maintenance: 6-10 mg/m\u00B2/day = ' + maintLow + '-' + maintHigh + ' mg/day divided TID\n\u2022 Stress dose: 50-100 mg/m\u00B2/day = ' + stressLow + '-' + stressHigh + ' mg/day',
      colorVar: '--color-primary',
    };
  },
};

// -------------------------------------------------------------------
// Burch-Wartofsky Score (Thyroid Storm Diagnostic Criteria)
// -------------------------------------------------------------------

const BURCH_WARTOFSKY_CALCULATOR: CalculatorDefinition = {
  id: 'burch-wartofsky',
  title: 'Burch-Wartofsky Score',
  subtitle: 'Thyroid Storm Diagnostic Criteria',
  description: 'Grades severity of thyrotoxicosis symptoms to assess likelihood of thyroid storm. Score \u226545 is highly suggestive but NOT diagnostic \u2014 clinical judgment supersedes. Originally developed by Burch & Wartofsky (1993).',
  fields: [
    {
      name: 'temperature',
      label: 'Temperature',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: '< 99\u00B0F (37.2\u00B0C)', points: 0 },
        { label: '99-99.9\u00B0F (37.2-37.7\u00B0C)', points: 5 },
        { label: '100-100.9\u00B0F (37.8-38.2\u00B0C)', points: 10 },
        { label: '101-101.9\u00B0F (38.3-38.8\u00B0C)', points: 15 },
        { label: '102-102.9\u00B0F (38.9-39.4\u00B0C)', points: 20 },
        { label: '103-103.9\u00B0F (39.5-39.9\u00B0C)', points: 25 },
        { label: '\u2265 104\u00B0F (40\u00B0C)', points: 30 },
      ],
    },
    {
      name: 'cns-effects',
      label: 'CNS Effects',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Absent', points: 0 },
        { label: 'Mild agitation', points: 10 },
        { label: 'Delirium, psychosis, extreme lethargy', points: 20 },
        { label: 'Seizure or coma', points: 30 },
      ],
    },
    {
      name: 'gi-hepatic',
      label: 'GI-Hepatic Dysfunction',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Absent', points: 0 },
        { label: 'Diarrhea, nausea/vomiting, abdominal pain', points: 10 },
        { label: 'Unexplained jaundice', points: 20 },
      ],
    },
    {
      name: 'heart-rate',
      label: 'Heart Rate (bpm)',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: '< 100', points: 0 },
        { label: '100-109', points: 5 },
        { label: '110-119', points: 10 },
        { label: '120-129', points: 15 },
        { label: '130-139', points: 20 },
        { label: '\u2265 140', points: 25 },
      ],
    },
    {
      name: 'chf',
      label: 'Congestive Heart Failure',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Absent', points: 0 },
        { label: 'Mild \u2014 pedal edema', points: 5 },
        { label: 'Moderate \u2014 bibasilar rales', points: 10 },
        { label: 'Severe \u2014 pulmonary edema', points: 15 },
      ],
    },
    {
      name: 'afib',
      label: 'Atrial Fibrillation',
      type: 'toggle',
      points: 10,
    },
    {
      name: 'precipitant',
      label: 'Precipitant History',
      type: 'toggle',
      points: 10,
      description: 'Identifiable precipitant (infection, surgery, trauma, iodine load, medication change)',
    },
  ],
  results: [
    { min: -Infinity, max: 25, label: 'Score < 25', risk: 'Thyroid Storm Unlikely', mortality: 'Low likelihood of thyroid storm. Consider alternative diagnoses.', colorVar: '--color-primary' },
    { min: 25, max: 45, label: 'Score 25-44', risk: 'Impending Storm', mortality: 'Suggestive of impending thyroid storm. Consider initiating treatment.', colorVar: '--color-warning' },
    { min: 45, max: Infinity, label: 'Score \u226545', risk: 'Thyroid Storm', mortality: 'Highly suggestive of thyroid storm. Initiate aggressive multimodal treatment immediately.', colorVar: '--color-danger' },
  ],
  thresholdNote: 'The Burch-Wartofsky Score was developed in 1993 and has NOT been prospectively validated. It is sensitive but not specific \u2014 a high score does not prove thyroid storm (sepsis can score \u226545), and a low score does not exclude it. Use as a clinical framework, not a definitive diagnostic tool.',
  citations: [
    'Burch HB, Wartofsky L. Life-threatening thyrotoxicosis. Thyroid storm. Endocrinol Metab Clin North Am. 1993;22(2):263-277.',
    'Akamizu T et al. Diagnostic criteria, clinical features, and incidence of thyroid storm. Thyroid. 2012;22(7):661-679.',
  ],
};

// -------------------------------------------------------------------
// Steroid Equivalency Calculator (Formula-Based)
// -------------------------------------------------------------------

const STEROID_EQUIVALENCY_CALCULATOR: CalculatorDefinition = {
  id: 'steroid-equivalency',
  title: 'Steroid Equivalency Calculator',
  subtitle: 'Glucocorticoid Dose Conversion',
  description: 'Converts between equivalent doses of common glucocorticoids based on anti-inflammatory potency. Useful for switching between steroids or comparing dose intensity.',
  fields: [
    {
      name: 'steroid-type',
      label: 'Current Steroid',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Hydrocortisone (20 mg equiv)', points: 1 },
        { label: 'Cortisone (25 mg equiv)', points: 2 },
        { label: 'Prednisone / Prednisolone (5 mg equiv)', points: 3 },
        { label: 'Methylprednisolone (4 mg equiv)', points: 4 },
        { label: 'Triamcinolone (4 mg equiv)', points: 5 },
        { label: 'Dexamethasone (0.75 mg equiv)', points: 6 },
      ],
    },
    {
      name: 'dose',
      label: 'Current Dose',
      type: 'number',
      points: 0,
      unit: 'mg',
      description: 'Enter total daily dose in mg',
    },
  ],
  results: [],
  thresholdNote: 'These equivalencies are based on anti-inflammatory (glucocorticoid) potency only. Mineralocorticoid activity differs significantly between agents. Hydrocortisone has the highest mineralocorticoid activity; dexamethasone has essentially none.',
  citations: [
    'Bornstein SR et al. Diagnosis and Treatment of Primary Adrenal Insufficiency. JCEM. 2016;101(2):364-389.',
  ],
  computeResult: (values: Record<string, number>) => {
    const steroidId = values['steroid-type'] || 1;
    const dose = values['dose'] || 0;
    if (dose <= 0) {
      return { value: '--', label: 'Enter Dose', description: 'Enter a steroid dose above to calculate equivalencies.', colorVar: '--color-primary' };
    }
    // Map select index to actual equivalent dose in mg
    const equivDoses: Record<number, number> = { 1: 20, 2: 25, 3: 5, 4: 4, 5: 4, 6: 0.75 };
    const equivNames: Record<number, string> = { 1: 'Hydrocortisone', 2: 'Cortisone', 3: 'Prednisone/Prednisolone', 4: 'Methylprednisolone', 5: 'Triamcinolone', 6: 'Dexamethasone' };
    const equivalentDose = equivDoses[steroidId] || 20;
    const sourceName = equivNames[steroidId] || 'Hydrocortisone';
    // Calculate ratio: how many "units" of the base steroid
    const ratio = dose / equivalentDose;
    // Calculate all equivalents
    const hc = (ratio * 20).toFixed(1);
    const cortisone = (ratio * 25).toFixed(1);
    const pred = (ratio * 5).toFixed(1);
    const mp = (ratio * 4).toFixed(1);
    const tri = (ratio * 4).toFixed(1);
    const dex = (ratio * 0.75).toFixed(1);

    const desc = `**SOURCE:** ${sourceName} ${dose} mg/day\n\n**EQUIVALENT DOSES:**\n• Hydrocortisone: **${hc} mg**\n• Cortisone: **${cortisone} mg**\n• Prednisone/Prednisolone: **${pred} mg**\n• Methylprednisolone: **${mp} mg**\n• Triamcinolone: **${tri} mg**\n• Dexamethasone: **${dex} mg**\n\n**MINERALOCORTICOID ACTIVITY:**\n• High: Hydrocortisone, Cortisone\n• Low: Prednisone\n• None: Methylprednisolone, Dexamethasone, Triamcinolone`;

    return { value: pred + ' mg Pred', label: 'Steroid Equivalency', description: desc, colorVar: '--color-primary' };
  },
};

// -------------------------------------------------------------------
// Calculator Registry
// -------------------------------------------------------------------
// AUB TREATMENT CALCULATOR
// -------------------------------------------------------------------

const HEMORRHOIDS_72H: CalculatorDefinition = {
  id: 'hemorrhoids-72h',
  title: 'Thrombosed external hemorrhoid',
  subtitle: '72 h decision • adults',
  description: 'Exclude shock, major bleeding, sepsis and necrosis first. Count from pain onset. Complete the exam before selecting treatment.',
  fields: [
    { name: 'exam', label: 'Exam', type: 'select', points: 0, hideOptionPoints: true, selectOptions: [
      {label:'Select finding',points:0},{label:'Focal tender blue verge nodule',points:1},{label:'Possible abscess or deep infection',points:2},{label:'Prolapsed mucosa or bleeding',points:3},{label:'Uncertain, mixed or necrotic lesion',points:4},
    ] },
    { name: 'duration', label: 'Time since pain began', type:'select', points:0, hideOptionPoints:true, selectOptions:[
      {label:'Select time',points:0},{label:'Up to and including 72 h',points:1},{label:'Over 72 h',points:2},{label:'Uncertain',points:3},
    ] },
    { name:'pain',label:'Pain trajectory',type:'select',points:0,hideOptionPoints:true,selectOptions:[
      {label:'Select severity',points:0},{label:'Persistent severe pain',points:1},{label:'Tolerable or clearly improving',points:2},
    ] },
    { name:'context',label:'Bedside eligibility',description:'Review anticoagulation, coagulopathy, pregnancy, immune compromise, Crohn disease, exposure and follow-up.',type:'select',points:0,hideOptionPoints:true,selectOptions:[
      {label:'Select context',points:0},{label:'Low risk, trained and equipped',points:1},{label:'Risk, limited resources or uncertainty',points:2},
    ] },
  ],
  results: [],
  thresholdNote: '72 hours is a practical window. Clinical findings, pain trajectory and patient preference guide management.',
  citations: ['Tarasconi A, et al. Anorectal emergencies: WSES-AAST guidelines. World J Emerg Surg. 2021;16:48. PMC8447593.','Picciariello A, et al. Management and treatment of external hemorrhoidal thrombosis. Front Surg. 2022;9:898850. PMC9110961.','Zuber TJ. Hemorrhoidectomy for thrombosed external hemorrhoids. Am Fam Physician. 2002;65(8):1629-1632.','Hawkins AT, et al. ASCRS hemorrhoid guideline. Dis Colon Rectum. 2024. PMID 38294832 (text not reviewed).'],
  computeResult: ({exam, duration, pain, context}) => {
    const result = (value: string, description: string, colorVar = '--color-warning') => ({value, label:'Next step',description,colorVar});
    if (exam === 2) return result('Assess for abscess','Arrange prompt drainage evaluation. Assess for sepsis and deep infection.','--color-danger');
    if (exam === 3) return result('Assess bleeding and viability','Urgent surgical review for painful irreducible or ischemic prolapse. Investigate bleeding independently.');
    if (exam === 4) return result('Urgent surgical review','Defer bedside excision. Escalate necrosis immediately.','--color-danger');
    if (exam !== 1) return result('Check the lesion','Select an exam finding. Exclude emergencies first.');
    if (pain === 1 && (duration === 2 || duration === 3)) return result('Reassess now','Defer bedside excision. Exclude abscess, ischemia or necrosis and seek urgent surgical input.','--color-danger');
    if (context === 2) return result('Defer bedside excision','Seek specialist input for risk or uncertainty.');
    if (context !== 1 || ![1,2,3].includes(duration) || ![1,2].includes(pain)) return result('Complete assessment','Select time since onset, pain trajectory and eligibility.');
    if (pain === 2) return result('Conservative care','Stool softening, sitz baths and nonopioid analgesia. Reassess worsening pain.','--color-primary');
    return result('Offer elliptical excision','If the patient consents, excise the focal thrombosed plexus under local anesthesia. Avoid simple incision. Conservative care remains an option.','--color-primary');
  },
};

const AUB_TREATMENT_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

    let regimen: string = '';
    let dosing: string = '';
    let efficacy: string = '';
    let notes: string[] = [];
    let colorVar: string = '--color-text-secondary';

    if (vte === 1 || liver === 1 || breastCa === 1) {
      const action = 'Gynecology review before treatment';
      return {
        value: action, label: action, colorVar: '--color-urgent',
        description:
          'Exclude pregnancy. Withhold automatic hormonal dosing and individualize hemostasis with gynecology.\n' +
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
      } else {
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

      } else {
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
    if (estrogenContraindicated) notes.push('Avoid oral TXA with active or prior thrombosis or intrinsic thrombotic risk. Check renal dosing.');
    if (coag === 1) notes.push('Coordinate bleeding-disorder treatment with hematology and gynecology.');

    if (estrogenContraindicated) notes.unshift('Before any oral dose: Do not use oral medroxyprogesterone with active or prior DVT, PE or arterial thrombosis, suspected or prior/current breast cancer, liver impairment or disease, known or suspected pregnancy, undiagnosed genital bleeding, known or suspected estrogen- or progesterone-dependent neoplasia or prior anaphylaxis or angioedema with PROVERA.');

    // Age-based endometrial biopsy guidance
    if (age >= 45) {
      notes.push(`🔬 AGE ≥45: Endometrial biopsy INDICATED per ACOG (rule out hyperplasia/malignancy)`);
      notes.push('Arrange urgent GYN follow-up for biopsy within 1-2 weeks');
    } else if (age > 0 && age < 45 && (obesity === 1 || severity === 2)) {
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

// -------------------------------------------------------------------
// HF Acid Burns Treatment Protocol
// -------------------------------------------------------------------

const HF_TREATMENT_CALCULATOR: CalculatorDefinition = {
  id: 'hf-treatment',
  title: 'HF Acid Burns: Treatment Protocol',
  subtitle: 'Step-by-step calcium gluconate dosing & mixing',
  description: 'Hydrofluoric acid burn treatment ladder with exact calcium gluconate dosing, mixing instructions, and systemic monitoring requirements.',
  results: [],
  thresholdNote: '',
  citations: [
    'CDC NIOSH. Hydrogen Fluoride/Hydrofluoric Acid: Systemic Agent. Emergency Response Card 29750030.',
    'NPIS. Emergency treatment of hydrofluoric acid (HF) burns and injury. 2021.',
    'Bertolini JC. Hydrofluoric acid: a review of toxicity. J Emerg Med. 1992;10(2):163-8.',
  ],
  fields: [
    {
      name: 'burn-size',
      label: 'Burn surface area',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Small (<25 cm²)', points: 1 },
        { label: 'Large (≥25 cm²)', points: 2 },
      ],
    },
    {
      name: 'hf-concentration',
      label: 'HF concentration',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: '>50% (immediate pain)', points: 3 },
        { label: '20-50% (delayed 1-8h)', points: 2 },
        { label: '<20% (delayed up to 24h)', points: 1 },
      ],
    },
    {
      name: 'systemic-risk',
      label: 'Systemic toxicity risk',
      type: 'toggle',
      points: 1,
      description: 'Burns >25 cm² OR >50% HF concentration',
    },
  ],
  computeResult: (values) => {
    const burnSize = values['burn-size'] || 1;
    const concentration = values['hf-concentration'] || 1;
    const systemicRisk = values['systemic-risk'] || 0;

    // Treatment protocol - all patients get the same ladder, but systemic monitoring varies
    const protocol = [
      '**STEP 1: Immediate Decontamination**',
      '• Remove all contaminated clothing',
      '• Irrigate with copious water or saline × 15-30 minutes',
      '• Continue irrigation until calcium therapy available',
      '',
      '**STEP 2: Topical Calcium Gluconate 2.5% Gel**',
      '• Apply liberally to burn and surrounding area',
      '• Massage into skin with gloved hand × 15-30 minutes',
      '• Reapply every 15-30 minutes until pain relief',
      '',
      '**Mixing Instructions for 2.5% Gel:**',
      '• Option A: 3.5g calcium gluconate powder + 150 mL water-soluble lubricant (K-Y Jelly)',
      '• Option B: 1 ampule 10% calcium gluconate (10 mL) + 30 mL K-Y Jelly',
      '',
      '**STEP 3: Subcutaneous/Intradermal Injection**',
      '• Indication: Pain persists despite topical therapy',
      '• **Dose: 0.5 mL per cm² of affected skin**',
      '• Dilute 10% calcium gluconate to 5% with sterile saline (1:1)',
      '• Use 27-30 gauge needle',
      '• Maximum 0.5 mL per injection site',
      '• May repeat if pain recurs',
      '',
      '**STEP 4: Intra-Arterial Calcium (Hand/Digit Burns)**',
      '• Indication: Unresponsive to topical + subcutaneous',
      '• **Dose: 10 mL of 10% calcium gluconate in 40 mL NS**',
      '• Infuse via radial artery catheter over 4 hours',
      '• Requires vascular surgery or interventional radiology',
      '• Monitor for arterial spasm, compartment syndrome',
      '',
      '**STEP 5: Surgical Debridement**',
      '• Indication: All above measures fail',
      '• Excision of necrotic tissue',
      '• Burn surgery consultation',
    ];

    const systemicMonitoring = systemicRisk === 1 ? [
      '',
      '⚠️ **SYSTEMIC TOXICITY MONITORING REQUIRED**',
      '',
      '**Indications for systemic monitoring:**',
      '• Burns >25 cm² (size of patient\'s palm)',
      '• HF concentration >50%',
      '• Any signs of systemic toxicity',
      '',
      '**Monitoring protocol:**',
      '• Continuous cardiac telemetry',
      '• Serial ECG — watch for QT prolongation, widened QRS, bradycardia',
      '• Labs q2-4h: Ca, Mg, K, iCa',
      '• Treat hypocalcemia: calcium gluconate 10% IV 10-20 mL over 10 min',
      '• Treat hypomagnesemia: magnesium sulfate 2g IV',
      '• Treat hyperkalemia per standard protocol',
      '',
      '**Cardiac arrest risk:** Fluoride binds calcium/magnesium → severe electrolyte disturbances. Cardiac arrest from hypocalcemia, hyperkalemia, or dysrhythmia is the most common cause of death.',
    ] : [
      '',
      '✓ **Small burn, low systemic risk**',
      '• Outpatient management possible if pain controlled with topical therapy',
      '• Return precautions: worsening pain, paresthesias, weakness',
      '• Recheck in 24-48h to assess burn depth progression',
    ];

    const eyeProtocol = [
      '',
      '**EYE EXPOSURE (if applicable):**',
      '• Immediate irrigation with water or saline × 30 minutes',
      '• Follow with 1% calcium gluconate solution via Morgan lens × 20 min',
      '• **Mixing 1% solution:** 10 mL of 10% calcium gluconate + 90 mL sterile saline',
      '• Ophthalmology consult for slit lamp exam',
    ];

    const inhalationProtocol = [
      '',
      '**INHALATION EXPOSURE (if applicable):**',
      '• 100% O₂ via non-rebreather',
      '• Nebulized 2.5% calcium gluconate solution',
      '• **Mixing nebulizer solution:** 10 mL of 10% calcium gluconate + 30 mL sterile saline',
      '• Continuous monitoring for airway edema',
      '• Early intubation if stridor or respiratory distress',
    ];

    const fullProtocol = [
      ...protocol,
      ...systemicMonitoring,
      ...eyeProtocol,
      ...inhalationProtocol,
    ].join('\n');

    let colorVar = '--color-moderate';
    let riskLabel = 'Local Burn';

    if (systemicRisk === 1 || concentration === 3) {
      colorVar = '--color-critical';
      riskLabel = 'High Systemic Risk';
    } else if (burnSize === 2 || concentration === 2) {
      colorVar = '--color-severe';
      riskLabel = 'Moderate Risk';
    }

    return {
      value: riskLabel,
      label: 'HF Burn Protocol',
      description: fullProtocol,
      colorVar,
    };
  },
};

// -------------------------------------------------------------------
// Young-Burgess Classification (Pelvic Fracture)
// -------------------------------------------------------------------

const YOUNG_BURGESS_CALCULATOR: CalculatorDefinition = {
  id: 'young-burgess',
  title: 'Young-Burgess Classification',
  subtitle: 'Pelvic Fracture Mechanism-Based Classification',
  description: 'Classifies pelvic ring injuries by mechanism to predict hemorrhage risk and guide management. Based on mechanism of injury and fracture pattern.',
  fields: [
    {
      name: 'mechanism',
      label: 'Injury Mechanism / Pattern',
      type: 'select',
      points: 0,
      description: 'Select based on imaging and mechanism',
      selectOptions: [
        { label: 'LC-I: Transverse pubic rami + ipsilateral sacral compression', points: 1 },
        { label: 'LC-II: LC-I + ipsilateral iliac wing (crescent) fracture', points: 2 },
        { label: 'LC-III: LC injury ipsilateral + contralateral APC (windswept)', points: 3 },
        { label: 'APC-I: Symphysis diastasis <2.5 cm, SI ligaments intact', points: 4 },
        { label: 'APC-II: Symphysis >2.5 cm, anterior SI torn, posterior intact', points: 5 },
        { label: 'APC-III: Complete SI disruption (both anterior and posterior)', points: 6 },
        { label: 'VS: Vertical displacement of hemipelvis', points: 7 },
        { label: 'CM: Combined mechanism (mixed pattern)', points: 8 },
      ],
    },
  ],
  results: [],
  thresholdNote: '',
  citations: [
    'Young JW, et al. Pelvic fractures: value of plain radiography in early assessment and management. Radiology. 1986;160(2):445-451.',
    'Burgess AR, et al. Pelvic ring disruptions: effective classification system and treatment protocols. J Trauma. 1990;30(7):848-856.',
  ],
  computeResult: (values) => {
    const pattern = values['mechanism'] || 1;

    const results: Record<number, { label: string; stability: string; bleeding: string; management: string; colorVar: string }> = {
      1: {
        label: 'LC-I (Lateral Compression Type I)',
        stability: 'STABLE — Rotationally and vertically stable',
        bleeding: 'LOW bleeding risk — pelvic volume decreases',
        management: '**Management:**\n• Usually non-operative\n• Weight-bearing as tolerated\n• Pain control, DVT prophylaxis\n• Pelvic binder: use with CAUTION (may worsen displacement)\n\n**Associated injuries:** Lower GU injury rate vs APC',
        colorVar: '--color-primary',
      },
      2: {
        label: 'LC-II (Lateral Compression Type II)',
        stability: 'ROTATIONALLY UNSTABLE — Vertically stable',
        bleeding: 'MODERATE bleeding risk',
        management: '**Management:**\n• May require surgical fixation\n• Consider external fixation vs ORIF\n• Pelvic binder: use with CAUTION\n• Ortho consultation required\n\n**Key feature:** Crescent (iliac wing) fracture indicates posterior ring involvement',
        colorVar: '--color-warning',
      },
      3: {
        label: 'LC-III (Lateral Compression Type III)',
        stability: 'HIGHLY UNSTABLE — "Windswept pelvis"',
        bleeding: 'HIGH bleeding risk — bilateral ring disruption',
        management: '**Management:**\n• Surgical fixation required\n• Emergent hemorrhage control\n• Pelvic binder indicated (contralateral side is open-book)\n• High associated injury rate\n\n**Key feature:** Ipsilateral LC + contralateral APC = most unstable LC pattern',
        colorVar: '--color-danger',
      },
      4: {
        label: 'APC-I (Anterior-Posterior Compression Type I)',
        stability: 'STABLE — SI ligaments intact',
        bleeding: 'LOW bleeding risk',
        management: '**Management:**\n• Usually non-operative\n• Weight-bearing as tolerated\n• Pain control, DVT prophylaxis\n• Pelvic binder effective if symptomatic\n\n**Key feature:** Symphysis diastasis <2.5 cm',
        colorVar: '--color-primary',
      },
      5: {
        label: 'APC-II (Anterior-Posterior Compression Type II)',
        stability: 'ROTATIONALLY UNSTABLE — "Open book"',
        bleeding: 'HIGH bleeding risk — pelvic volume increases',
        management: '**Management:**\n• PELVIC BINDER highly effective\n• Surgical fixation typically required\n• High risk of venous plexus bleeding\n• MTP consideration for unstable patients\n\n**Key feature:** Symphysis >2.5 cm, posterior SI ligaments still intact (vertically stable)',
        colorVar: '--color-danger',
      },
      6: {
        label: 'APC-III (Anterior-Posterior Compression Type III)',
        stability: 'COMPLETELY UNSTABLE — Rotationally AND vertically',
        bleeding: 'VERY HIGH bleeding risk',
        management: '**Management:**\n• EMERGENT hemorrhage control\n• Pelvic binder + MTP\n• Consider PPP, angioembolization, REBOA\n• Definitive surgical fixation required\n\n**Key feature:** Complete SI joint disruption — highest mortality APC subtype',
        colorVar: '--color-danger',
      },
      7: {
        label: 'Vertical Shear (VS)',
        stability: 'COMPLETELY UNSTABLE — Highest instability',
        bleeding: 'HIGHEST bleeding risk of all patterns',
        management: '**Management:**\n• EMERGENT hemorrhage control\n• Pelvic binder + TRACTION (may need longitudinal)\n• MTP activation\n• PPP/angioembolization likely needed\n• Always requires operative fixation\n\n**Key features:**\n• Vertical hemipelvis displacement\n• Leg length discrepancy\n• L5 transverse process fractures common',
        colorVar: '--color-danger',
      },
      8: {
        label: 'Combined Mechanism (CM)',
        stability: 'VARIABLE — Usually unstable',
        bleeding: 'HIGH bleeding risk — unpredictable pattern',
        management: '**Management:**\n• Treat as unstable\n• Hemorrhage control based on hemodynamics\n• Individualized surgical approach\n• Early ortho/trauma surgery consultation\n\n**Key feature:** Mixed patterns — requires careful imaging review',
        colorVar: '--color-danger',
      },
    };

    const res = results[pattern];
    return {
      value: res.label.split(' (')[0],
      label: res.label,
      description: `**Stability:** ${res.stability}\n\n**Hemorrhage:** ${res.bleeding}\n\n---\n\n${res.management}`,
      colorVar: res.colorVar,
    };
  },
};

// -------------------------------------------------------------------
// Tile Classification (Pelvic Fracture)
// -------------------------------------------------------------------

const TILE_CLASSIFICATION_CALCULATOR: CalculatorDefinition = {
  id: 'tile-classification',
  title: 'Tile Classification',
  subtitle: 'Pelvic Fracture Stability-Based Classification',
  description: 'Classifies pelvic ring injuries based on stability to guide surgical decision-making. Type A = stable, Type B = rotationally unstable, Type C = completely unstable.',
  fields: [
    {
      name: 'type',
      label: 'Fracture Type',
      type: 'select',
      points: 0,
      description: 'Based on imaging findings',
      selectOptions: [
        { label: 'A1: Avulsion fractures (ASIS, AIIS, ischial tuberosity)', points: 1 },
        { label: 'A2: Stable iliac wing or minimally displaced pubic rami', points: 2 },
        { label: 'A3: Transverse sacral/coccyx fracture', points: 3 },
        { label: 'B1: Open book (external rotation, unilateral)', points: 4 },
        { label: 'B2: Lateral compression (internal rotation)', points: 5 },
        { label: 'B3: Bilateral B-type injuries', points: 6 },
        { label: 'C1: Unilateral complete SI disruption', points: 7 },
        { label: 'C2: Bilateral, one side B-type, one side C-type', points: 8 },
        { label: 'C3: Bilateral complete disruption', points: 9 },
      ],
    },
  ],
  results: [],
  thresholdNote: '',
  citations: [
    'Tile M. Pelvic ring fractures: should they be fixed? J Bone Joint Surg Br. 1988;70(1):1-12.',
    'Tile M. Acute pelvic fractures: I. Causation and classification. J Am Acad Orthop Surg. 1996;4(3):143-151.',
  ],
  computeResult: (values) => {
    const type = values['type'] || 1;

    const results: Record<number, { label: string; category: string; stability: string; surgery: string; colorVar: string }> = {
      1: {
        label: 'Type A1: Avulsion Fractures',
        category: 'Type A (STABLE)',
        stability: 'Rotationally stable, vertically stable',
        surgery: '**Management:** Non-operative\n• Weight-bearing as tolerated\n• Pain control\n• Return to activity when comfortable\n\n**Common locations:** ASIS (sartorius), AIIS (rectus femoris), ischial tuberosity (hamstrings)',
        colorVar: '--color-primary',
      },
      2: {
        label: 'Type A2: Stable Ring Fractures',
        category: 'Type A (STABLE)',
        stability: 'Rotationally stable, vertically stable',
        surgery: '**Management:** Non-operative\n• Weight-bearing as tolerated\n• Pain control, DVT prophylaxis\n• Ortho follow-up in 1-2 weeks\n\n**Includes:** Isolated iliac wing fractures, minimally displaced pubic rami',
        colorVar: '--color-primary',
      },
      3: {
        label: 'Type A3: Transverse Sacrococcygeal',
        category: 'Type A (STABLE)',
        stability: 'Rotationally stable, vertically stable',
        surgery: '**Management:** Usually non-operative\n• Pain control (may be severe)\n• Donut cushion for sitting\n• Bowel regimen (avoid straining)\n\n**Complications:** Persistent coccydynia in some patients',
        colorVar: '--color-primary',
      },
      4: {
        label: 'Type B1: Open Book (External Rotation)',
        category: 'Type B (ROTATIONALLY UNSTABLE)',
        stability: 'Rotationally unstable, VERTICALLY STABLE',
        surgery: '**Management:** Operative if symphysis >2.5 cm\n• Pelvic binder effective for stabilization\n• Symphyseal plating for definitive fixation\n• Posterior SI ligaments intact → vertical stability preserved\n\n**Hemorrhage risk:** Moderate-high (venous plexus disruption)',
        colorVar: '--color-warning',
      },
      5: {
        label: 'Type B2: Lateral Compression (Internal Rotation)',
        category: 'Type B (ROTATIONALLY UNSTABLE)',
        stability: 'Rotationally unstable, VERTICALLY STABLE',
        surgery: '**Management:** Variable\n• Many can be managed non-operatively\n• Consider fixation if significant displacement\n• Pelvic binder: use cautiously (may worsen displacement)\n\n**Hemorrhage risk:** Lower than open-book (pelvic volume decreases)',
        colorVar: '--color-warning',
      },
      6: {
        label: 'Type B3: Bilateral B-Type',
        category: 'Type B (ROTATIONALLY UNSTABLE)',
        stability: 'Rotationally unstable, VERTICALLY STABLE',
        surgery: '**Management:** Typically operative\n• Bilateral involvement increases complexity\n• Surgical fixation usually required\n• Higher morbidity than unilateral\n\n**Key point:** Both sides have rotational instability but posterior SI ligaments intact bilaterally',
        colorVar: '--color-warning',
      },
      7: {
        label: 'Type C1: Unilateral Complete Disruption',
        category: 'Type C (COMPLETELY UNSTABLE)',
        stability: 'Rotationally AND vertically UNSTABLE',
        surgery: '**Management:** Operative fixation REQUIRED\n• Emergent hemorrhage control (binder, MTP)\n• Definitive ORIF when patient stable\n• Anterior and posterior ring fixation needed\n\n**Highest risk injuries:** Hemorrhage, neurologic injury, mortality',
        colorVar: '--color-danger',
      },
      8: {
        label: 'Type C2: Bilateral Mixed (B + C)',
        category: 'Type C (COMPLETELY UNSTABLE)',
        stability: 'Rotationally AND vertically UNSTABLE',
        surgery: '**Management:** Operative fixation REQUIRED\n• Complex injury pattern\n• Staged surgical approach often needed\n• High associated injury rate\n\n**Key point:** One side completely unstable (C) + one side rotationally unstable (B)',
        colorVar: '--color-danger',
      },
      9: {
        label: 'Type C3: Bilateral Complete Disruption',
        category: 'Type C (COMPLETELY UNSTABLE)',
        stability: 'MOST UNSTABLE — Bilateral complete disruption',
        surgery: '**Management:** EMERGENT intervention\n• Life-threatening hemorrhage risk\n• Damage control resuscitation + stabilization\n• Staged definitive fixation\n• Highest mortality pelvic fracture pattern\n\n**Key point:** Both hemipelves completely unstable',
        colorVar: '--color-danger',
      },
    };

    const res = results[type];
    return {
      value: res.category,
      label: res.label,
      description: `**Category:** ${res.category}\n\n**Stability:** ${res.stability}\n\n---\n\n${res.surgery}`,
      colorVar: res.colorVar,
    };
  },
};

// -------------------------------------------------------------------
// Urethral Injury Risk Calculator
// -------------------------------------------------------------------

const URETHRAL_INJURY_RISK_CALCULATOR: CalculatorDefinition = {
  id: 'urethral-injury-risk',
  title: 'Urethral Injury Risk Assessment',
  subtitle: 'Pre-Foley Evaluation in Pelvic Trauma',
  description: 'Assesses clinical signs to determine risk of urethral injury and guide catheterization approach. Evaluate BEFORE attempting Foley placement.',
  fields: [
    { name: 'meatus', label: 'Blood at urethral meatus', type: 'toggle', points: 3, description: 'Visible blood at tip of urethra' },
    { name: 'prostate', label: 'High-riding or boggy prostate (DRE)', type: 'toggle', points: 3, description: 'Males only — indicates urethral disruption' },
    { name: 'scrotal', label: 'Scrotal/perineal hematoma or ecchymosis', type: 'toggle', points: 2, description: 'Butterfly pattern suggests urethral injury' },
    { name: 'void', label: 'Inability to void with full bladder', type: 'toggle', points: 2, description: 'Unable to urinate despite urge' },
    { name: 'symphysis', label: 'Pubic symphysis diastasis >2.5 cm', type: 'toggle', points: 1, description: 'Open-book injury increases risk' },
    { name: 'rami', label: 'Bilateral pubic rami fractures', type: 'toggle', points: 1, description: 'Straddle-type injury pattern' },
  ],
  results: [
    { min: -Infinity, max: 1, label: 'Low Risk', risk: 'Foley placement likely safe', mortality: 'Proceed with gentle single Foley attempt', colorVar: '--color-primary' },
    { min: 1, max: 3, label: 'Moderate Risk', risk: 'Consider RUG before Foley', mortality: 'RUG recommended if available', colorVar: '--color-warning' },
    { min: 3, max: Infinity, label: 'High Risk', risk: 'RUG required — do NOT attempt blind Foley', mortality: 'Retrograde urethrogram MANDATORY', colorVar: '--color-danger' },
  ],
  thresholdNote: 'Score ≥3 = HIGH RISK: Retrograde urethrogram REQUIRED before any urethral catheterization attempt. Blood at meatus or high-riding prostate alone should prompt RUG.',
  citations: [
    'Morey AF, et al. Urotrauma: AUA Guideline. J Urol. 2014;192(2):327-335.',
    'Kitrey ND, et al. EAU Guidelines on Urological Trauma. Eur Urol. 2020;78(5):725-734.',
  ],
};

// -------------------------------------------------------------------
// Pelvic Hemorrhage Source Identifier
// -------------------------------------------------------------------

const PELVIC_HEMORRHAGE_SOURCE_CALCULATOR: CalculatorDefinition = {
  id: 'pelvic-hemorrhage-source',
  title: 'Pelvic Hemorrhage Source Identifier',
  subtitle: 'Arterial vs Venous Bleeding Assessment',
  description: 'Identifies likely hemorrhage source based on injury pattern and CT findings to guide intervention (angioembolization vs preperitoneal packing).',
  fields: [
    {
      name: 'ctblush',
      label: 'CT Arterial Contrast Blush',
      type: 'select',
      points: 0,
      description: 'Active extravasation on CT angiography',
      selectOptions: [
        { label: 'No contrast blush on CT', points: 0 },
        { label: 'Contrast blush present', points: 10 },
        { label: 'CT not obtained (unstable)', points: 5 },
      ],
    },
    {
      name: 'pattern',
      label: 'Fracture Pattern',
      type: 'select',
      points: 0,
      description: 'Young-Burgess classification',
      selectOptions: [
        { label: 'LC (Lateral Compression)', points: 0 },
        { label: 'APC (Anterior-Posterior Compression)', points: 2 },
        { label: 'VS (Vertical Shear)', points: 3 },
        { label: 'CM (Combined Mechanism)', points: 2 },
      ],
    },
    {
      name: 'response',
      label: 'Response to Binder + Resuscitation',
      type: 'select',
      points: 0,
      description: 'Hemodynamic response',
      selectOptions: [
        { label: 'Responds and stabilizes', points: 0 },
        { label: 'Transient response, then deteriorates', points: 2 },
        { label: 'No response — refractory shock', points: 4 },
      ],
    },
  ],
  results: [],
  thresholdNote: '',
  citations: [
    'Costantini TW, et al. EAST Guidelines: Pelvic Fracture Hemorrhage. J Trauma Acute Care Surg. 2016;80(2):384-392.',
    'Tesoriero RB, et al. Angioembolization for Pelvic Fracture Hemorrhage. J Trauma Acute Care Surg. 2017;82(5):835-842.',
  ],
  computeResult: (values) => {
    const ctblush = values['ctblush'] || 0;
    const pattern = values['pattern'] || 0;
    const response = values['response'] || 0;

    // Arterial indicators: contrast blush, VS/APC pattern, refractory shock
    const arterialScore = ctblush + pattern + response;

    if (ctblush === 10) {
      // Definite contrast blush = arterial source confirmed
      return {
        value: 'ARTERIAL',
        label: 'Arterial Hemorrhage Confirmed',
        description: `**CT confirms ARTERIAL bleeding source.**\n\n**Recommended intervention:** ANGIOEMBOLIZATION\n\n**Key points:**\n• 10% of pelvic hemorrhage is arterial\n• Requires angiographic embolization\n• 80-100% success rate\n• Internal iliac branches most common source\n\n**If hemodynamically unstable:**\n• REBOA as bridge if available\n• Do NOT delay IR for unstable patient with blush\n• Consider hybrid OR if available\n\n**Post-embolization:**\n• ICU admission\n• Serial Hgb monitoring\n• Maintain pelvic binder\n• Consider repeat angio if ongoing bleeding`,
        colorVar: '--color-danger',
      };
    } else if (arterialScore >= 7) {
      // High suspicion for arterial
      return {
        value: 'LIKELY ARTERIAL',
        label: 'High Suspicion for Arterial Source',
        description: `**Clinical pattern suggests ARTERIAL bleeding likely.**\n\n**Recommended approach:**\n1. Preperitoneal packing first (faster) — OR\n2. Angioembolization if IR immediately available\n\n**Rationale:**\n• VS/APC patterns have higher arterial injury rates\n• Refractory to binder suggests non-venous source\n• Consider CTA if not yet obtained\n\n**If preperitoneal packing fails:**\n• Proceed to angiography\n• ~10-15% will need both PPP and angio\n\n**Consider REBOA as bridge if available.**`,
        colorVar: '--color-danger',
      };
    } else if (response >= 2) {
      // Ongoing bleeding but likely venous
      return {
        value: 'LIKELY VENOUS',
        label: 'Likely Venous — Ongoing Hemorrhage',
        description: `**Pattern suggests VENOUS bleeding, but ongoing hemorrhage.**\n\n**90% of pelvic hemorrhage is VENOUS.**\n\n**Recommended intervention:** PREPERITONEAL PACKING\n\n**Key points:**\n• Venous bleeding responds to tamponade\n• PPP achieves hemostasis in 80-90% of venous bleeding\n• Faster than angiography in most centers\n• Can be performed bedside or in OR\n\n**Technique:**\n• Extraperitoneal approach (Pfannenstiel or midline)\n• Pack space of Retzius toward SI joints\n• 3 packs per side\n• Remove packs in 24-48 hours\n\n**If PPP fails:** Proceed to angiography (arterial source)`,
        colorVar: '--color-warning',
      };
    } else {
      // Responding to conservative measures
      return {
        value: 'VENOUS — CONTROLLED',
        label: 'Venous Hemorrhage — Responding',
        description: `**VENOUS bleeding responding to conservative measures.**\n\n**Continue current management:**\n• Maintain pelvic binder\n• Continue MTP until targets met\n• Serial Hgb monitoring\n\n**Most pelvic hemorrhage (90%) is venous and self-limiting with:**\n• Pelvic binder (tamponade effect)\n• Damage control resuscitation\n• Correction of coagulopathy\n\n**CT when stable to:**\n• Characterize fracture pattern\n• Rule out occult arterial source\n• Plan definitive fixation\n\n**If deteriorates:** Reassess for arterial source or preperitoneal packing`,
        colorVar: '--color-primary',
      };
    }
  },
};

// -------------------------------------------------------------------
// ABC Score Calculator — MTP Prediction
// -------------------------------------------------------------------

const ABC_SCORE_CALCULATOR: CalculatorDefinition = {
  id: 'abc-score',
  title: 'ABC Score',
  subtitle: 'Assessment of Blood Consumption — MTP Prediction',
  description: 'The ABC Score predicts the need for massive transfusion in trauma patients. Each present variable scores 1 point. Score ≥2 indicates high likelihood of MTP need.',
  fields: [
    { name: 'mechanism', label: 'Penetrating mechanism', type: 'toggle', points: 1, description: 'Gunshot, stab, or impalement injury' },
    { name: 'sbp', label: 'Systolic BP ≤90 mmHg', type: 'toggle', points: 1, description: 'On ED arrival' },
    { name: 'hr', label: 'Heart rate ≥120 bpm', type: 'toggle', points: 1, description: 'On ED arrival' },
    { name: 'fast', label: 'Positive FAST exam', type: 'toggle', points: 1, description: 'Free fluid on bedside ultrasound' },
  ],
  results: [
    { min: -Infinity, max: 1, label: 'Score 0', risk: 'Low Risk', mortality: 'MTP unlikely (<5% probability)', colorVar: '--color-primary' },
    { min: 1, max: 2, label: 'Score 1', risk: 'Low-Moderate Risk', mortality: 'MTP ~10-15% probability', colorVar: '--color-primary' },
    { min: 2, max: 3, label: 'Score 2', risk: 'High Risk', mortality: 'MTP ~40-50% probability — Consider activation', colorVar: '--color-warning' },
    { min: 3, max: 4, label: 'Score 3', risk: 'Very High Risk', mortality: 'MTP ~70% probability — Activate MTP', colorVar: '--color-danger' },
    { min: 4, max: Infinity, label: 'Score 4', risk: 'Highest Risk', mortality: 'MTP >85% probability — Immediate MTP activation', colorVar: '--color-danger' },
  ],
  thresholdNote: 'ABC Score ≥2: Sensitivity 75%, Specificity 86% for MTP need. Activate MTP early — do not wait for lab confirmation of coagulopathy.',
  citations: [
    'Nunez TC, et al. Early prediction of massive transfusion in trauma: simple as ABC. J Trauma. 2009;66(2):346-352.',
    'Cotton BA, et al. Multicenter validation of a simplified score to predict massive transfusion. J Trauma. 2010;69 Suppl 1:S33-39.',
  ],
};

// -------------------------------------------------------------------
// MTP Component Calculator
// -------------------------------------------------------------------

const MTP_COMPONENT_CALCULATOR: CalculatorDefinition = {
  id: 'mtp-component',
  title: 'MTP Component Calculator',
  subtitle: '1:1:1 Ratio — Blood Product Calculation',
  description: 'Calculates the corresponding FFP and platelet units needed to maintain 1:1:1 ratio based on pRBC units given. Standard MTP cooler contains 6 pRBC : 6 FFP : 1 apheresis platelet.',
  fields: [
    {
      name: 'prbc-units',
      label: 'pRBC Units to Transfuse',
      type: 'number',
      points: 0,
      valueIsPoints: true,
      unit: 'units',
      description: 'Number of packed red blood cell units',
    },
  ],
  results: [],
  thresholdNote: 'PROPPR Trial: 1:1:1 ratio improved hemostasis and reduced death from exsanguination vs 1:1:2. Each apheresis platelet = ~6 random donor units.',
  citations: [
    'Holcomb JB, et al. PROPPR: Transfusion of plasma, platelets, and red blood cells in a 1:1:1 ratio. JAMA. 2015;313(5):471-482.',
    'Cannon JW, et al. Damage Control Resuscitation (EAST Guidelines). J Trauma. 2017;82(3):605-617.',
  ],
  computeResult: (values: Record<string, number>) => {
    const prbc = values['prbc-units'] || 0;

    if (prbc <= 0) {
      return {
        value: '--',
        label: 'Enter pRBC units',
        description: 'Enter the number of pRBC units to calculate corresponding FFP and platelets for 1:1:1 ratio.',
        colorVar: '--color-text-muted',
      };
    }

    const ffp = prbc; // 1:1 ratio
    const apheresisPlatelets = Math.ceil(prbc / 6); // 1 apheresis per 6 pRBC
    const randomDonorPlatelets = prbc; // Alternative: 6-pack per 6 pRBC = 1:1

    const calciumGrams = Math.ceil(prbc / 4); // 1g CaCl per 4 units
    const caGluconateGrams = calciumGrams * 3; // 3g Ca gluconate = 1g CaCl

    return {
      value: `${prbc}:${ffp}:${apheresisPlatelets}`,
      label: 'pRBC : FFP : Apheresis Platelets',
      description: `**For ${prbc} units pRBCs (1:1:1 ratio):**\n\n• **FFP:** ${ffp} units\n• **Platelets:** ${apheresisPlatelets} apheresis unit(s) OR ${randomDonorPlatelets} random donor units\n\n**Calcium replacement:**\n• CaCl: ${calciumGrams} gram(s) IV (central line)\n• Ca gluconate: ${caGluconateGrams} gram(s) IV (peripheral OK)\n\n**Standard MTP coolers:**\n• ${Math.ceil(prbc / 6)} cooler(s) needed\n• Each cooler: 6 pRBC + 6 FFP + 1 apheresis platelet`,
      colorVar: '--color-primary',
    };
  },
};

// -------------------------------------------------------------------
// Calcium Replacement Calculator
// -------------------------------------------------------------------

const CALCIUM_REPLACEMENT_CALCULATOR: CalculatorDefinition = {
  id: 'calcium-replacement',
  title: 'Calcium Replacement Calculator',
  subtitle: 'MTP — Citrate-Induced Hypocalcemia',
  description: 'Calculates calcium replacement needed during massive transfusion. Blood products contain citrate anticoagulant which chelates ionized calcium.',
  fields: [
    {
      name: 'units-transfused',
      label: 'Total Blood Product Units',
      type: 'number',
      points: 0,
      valueIsPoints: true,
      unit: 'units',
      description: 'Total pRBCs + FFP units transfused',
    },
    {
      name: 'access',
      label: 'IV Access Type',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Central line — CaCl preferred', points: 1 },
        { label: 'Peripheral IV — Ca gluconate only', points: 2 },
      ],
    },
  ],
  results: [],
  thresholdNote: 'Target iCa >1.0 mmol/L (ideally >1.1). Check iCa with each ABG during MTP. CaCl provides 3× more elemental calcium than Ca gluconate.',
  citations: [
    'Ho KM, Leonard AD. Concentration-dependent effect of hypocalcaemia on mortality in critical bleeding requiring massive transfusion. Anaesth Intensive Care. 2011;39(1):46-54.',
    'Giancarelli A, et al. Hypocalcemia in trauma patients receiving massive transfusion. J Surg Res. 2016;202(1):182-187.',
  ],
  computeResult: (values: Record<string, number>) => {
    const units = values['units-transfused'] || 0;
    const access = values['access'] || 1;

    if (units <= 0) {
      return {
        value: '--',
        label: 'Enter units transfused',
        description: 'Enter total blood product units to calculate calcium replacement.',
        colorVar: '--color-text-muted',
      };
    }

    const cacl = Math.ceil(units / 4); // 1g CaCl per 4 units
    const caGluconate = cacl * 3; // 3g Ca gluconate = 1g CaCl (same elemental Ca)

    if (access === 1) {
      return {
        value: `CaCl ${cacl}g`,
        label: 'Calcium Chloride (Central Line)',
        description: `**For ${units} blood product units:**\n\n• **Calcium Chloride:** ${cacl} gram(s) IV over 10-20 min\n  - Contains ~270 mg elemental Ca per gram\n  - **CENTRAL LINE REQUIRED** (severe tissue necrosis if extravasation)\n\n**Monitoring:**\n• Check iCa with each ABG\n• Target iCa >1.0 mmol/L (ideally >1.1)\n• Signs of hypocalcemia: QT prolongation, hypotension, tetany\n\n**Alternative:** ${caGluconate}g Ca gluconate IV (peripheral OK)`,
        colorVar: '--color-primary',
      };
    } else {
      return {
        value: `Ca Gluc ${caGluconate}g`,
        label: 'Calcium Gluconate (Peripheral OK)',
        description: `**For ${units} blood product units:**\n\n• **Calcium Gluconate:** ${caGluconate} gram(s) IV over 10-20 min\n  - Contains ~90 mg elemental Ca per gram\n  - Safe for peripheral IV administration\n  - Each gram = 10 mL of 10% solution\n\n**Why 3× the CaCl dose?**\nCa gluconate provides 1/3 the elemental calcium per gram.\n${caGluconate}g Ca gluconate ≈ ${cacl}g CaCl\n\n**Monitoring:**\n• Check iCa with each ABG\n• Target iCa >1.0 mmol/L (ideally >1.1)\n\n**If central access available:** ${cacl}g CaCl is more efficient`,
        colorVar: '--color-primary',
      };
    }
  },
};

// -------------------------------------------------------------------
// TEG/ROTEM Interpreter Calculator
// -------------------------------------------------------------------

const TEG_INTERPRETER_CALCULATOR: CalculatorDefinition = {
  id: 'teg-interpreter',
  title: 'TEG/ROTEM Interpreter',
  subtitle: 'Goal-Directed Transfusion — Viscoelastic Assay',
  description: 'Interprets TEG (thromboelastography) or ROTEM parameters and recommends specific blood product therapy. Select the abnormalities present.',
  fields: [
    { name: 'r-time', label: 'R-time (TEG) or CT (ROTEM) prolonged', type: 'toggle', points: 1, description: 'R >10 min or CT >79 sec — delayed clot initiation' },
    { name: 'k-time', label: 'K-time/alpha angle abnormal', type: 'toggle', points: 2, description: 'K >3 min or low alpha angle — poor fibrin polymerization' },
    { name: 'ma-low', label: 'MA (TEG) or MCF (ROTEM) low', type: 'toggle', points: 4, description: 'MA <50 mm or MCF <50 mm — weak clot strength' },
    { name: 'ly30', label: 'LY30 (TEG) or ML (ROTEM) elevated', type: 'toggle', points: 8, description: 'LY30 >3% or ML >15% — hyperfibrinolysis' },
  ],
  results: [],
  thresholdNote: 'TEG/ROTEM results guide specific component therapy. Multiple abnormalities are common in massive hemorrhage.',
  citations: [
    'Gonzalez E, et al. Goal-directed hemostatic resuscitation of trauma-induced coagulopathy. Ann Surg. 2016;263(6):1051-1059.',
    'Baksaas-Aasen K, et al. ITACTIC: Viscoelastic haemostatic assay augmented protocols for major trauma haemorrhage. Intensive Care Med. 2021;47(1):49-59.',
  ],
  computeResult: (values: Record<string, number>) => {
    const rProlonged = values['r-time'] === 1;
    const kAbnormal = values['k-time'] === 2;
    const maLow = values['ma-low'] === 4;
    const ly30High = values['ly30'] === 8;

    const recommendations: string[] = [];
    const abnormalities: string[] = [];

    if (rProlonged) {
      abnormalities.push('R-time/CT prolonged');
      recommendations.push('• **FFP 10-15 mL/kg** — factor deficiency impairing clot initiation');
    }

    if (kAbnormal) {
      abnormalities.push('K-time/alpha angle abnormal');
      recommendations.push('• **Cryoprecipitate 10 units** — low fibrinogen (target >150-200 mg/dL)');
    }

    if (maLow) {
      abnormalities.push('MA/MCF low');
      recommendations.push('• **Platelets 1 apheresis unit** — platelet contribution to clot is inadequate');
    }

    if (ly30High) {
      abnormalities.push('LY30/ML elevated');
      recommendations.push('• **TXA 1g IV now** — hyperfibrinolysis, clot is breaking down');
    }

    if (recommendations.length === 0) {
      return {
        value: 'NORMAL',
        label: 'No TEG/ROTEM Abnormalities Selected',
        description: '**If all parameters are normal:**\n\nCoagulation cascade is functional. Continue current resuscitation.\n\n**If still bleeding with normal TEG/ROTEM:**\n• Surgical/procedural bleeding source\n• Platelet dysfunction (hypothermia, uremia)\n• Consider DDAVP 0.3 mcg/kg for platelet function\n• Rewarm patient (target >36°C)',
        colorVar: '--color-primary',
      };
    }

    const abnormCount = recommendations.length;
    const colorVar = abnormCount >= 3 ? '--color-danger' : abnormCount >= 2 ? '--color-warning' : '--color-warning';

    return {
      value: `${abnormCount} ABNORMAL`,
      label: abnormalities.join(' | '),
      description: `**Abnormalities detected:**\n${abnormalities.map(a => `• ${a}`).join('\n')}\n\n**Recommended treatment:**\n${recommendations.join('\n')}\n\n**Repeat TEG/ROTEM:**\n• Every 30-60 min during active MTP\n• After each round of product administration\n• Until bleeding controlled and values normalized`,
      colorVar,
    };
  },
};

// -------------------------------------------------------------------
// Emergency Blood Selection Tool
// -------------------------------------------------------------------

const EMERGENCY_BLOOD_SELECTION_CALCULATOR: CalculatorDefinition = {
  id: 'emergency-blood-selection',
  title: 'Emergency Blood Selection',
  subtitle: 'ABO/Rh Compatibility — Product Selection',
  description: 'Recommends appropriate emergency release blood products based on patient sex, age, and Rh status. Helps conserve scarce O-negative blood.',
  fields: [
    {
      name: 'sex',
      label: 'Patient Sex',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Female', points: 1 },
        { label: 'Male', points: 2 },
      ],
    },
    {
      name: 'age',
      label: 'Age Group',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Childbearing potential (<50 years)', points: 10 },
        { label: 'Post-menopausal / ≥50 years', points: 20 },
        { label: 'Pediatric (<18 years)', points: 30 },
      ],
    },
    {
      name: 'rh-known',
      label: 'Rh Status',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Unknown', points: 0 },
        { label: 'Rh-positive confirmed', points: 100 },
        { label: 'Rh-negative confirmed', points: 200 },
      ],
    },
  ],
  results: [],
  thresholdNote: 'O-negative blood is scarce (~7% of population). Use judiciously. Switch to type-specific blood when ABO/Rh confirmed (~10-15 min).',
  citations: [
    'AABB Technical Manual. 20th ed. Bethesda, MD: AABB; 2020.',
    'Cid J, Lozano M, Klein HG. Rh immunoglobulin: indications, dosing, and mechanism of action. Transfusion. 2017;57(6):1399-1408.',
  ],
  computeResult: (values: Record<string, number>) => {
    const sex = values['sex'] || 0;
    const age = values['age'] || 0;
    const rhKnown = values['rh-known'] || 0;

    if (sex === 0 || age === 0) {
      return {
        value: '--',
        label: 'Enter patient information',
        description: 'Select sex, age group, and Rh status (if known) to get blood product recommendations.',
        colorVar: '--color-text-muted',
      };
    }

    const isFemale = sex === 1;
    const isChildbearing = age === 10;
    const isPediatric = age === 30;
    const rhPositive = rhKnown === 100;
    const rhNegative = rhKnown === 200;

    let rbcRec: string;
    let rbcRationale: string;

    // Decision logic
    if (rhPositive) {
      rbcRec = 'O-POSITIVE pRBCs';
      rbcRationale = 'Rh-positive confirmed — no risk of alloimmunization to D antigen.';
    } else if (rhNegative) {
      rbcRec = 'O-NEGATIVE pRBCs';
      rbcRationale = 'Rh-negative confirmed — must use Rh-negative products.';
    } else if (isFemale && isChildbearing) {
      rbcRec = 'O-NEGATIVE pRBCs';
      rbcRationale = 'Female of childbearing age with unknown Rh — use O-negative to prevent D alloimmunization and hemolytic disease of fetus in future pregnancies.';
    } else if (isPediatric) {
      rbcRec = 'O-NEGATIVE pRBCs';
      rbcRationale = 'Pediatric patient with unknown Rh — use O-negative until typing available.';
      if (isFemale) {
        rbcRationale += ' Especially important for females with future pregnancy potential.';
      }
    } else {
      // Male or postmenopausal female with unknown Rh
      rbcRec = 'O-POSITIVE pRBCs';
      rbcRationale = isFemale
        ? 'Post-menopausal female — Rh sensitization not a concern for future pregnancy. O-positive conserves O-negative supply.'
        : 'Male patient — Rh sensitization has no clinical consequence. O-positive conserves O-negative supply.';
    }

    // RhoGAM consideration
    const needsRhogam = isFemale && isChildbearing && !rhNegative && !rhPositive;

    const rhogamNote = needsRhogam
      ? `\n\n**RhoGAM consideration:**\nIf this patient is later confirmed Rh-negative and received Rh-positive products, give RhoGAM 300 mcg IM per 15 mL Rh-positive RBCs received (within 72 hours).`
      : '';

    return {
      value: rbcRec.includes('NEGATIVE') ? 'O-NEG' : 'O-POS',
      label: rbcRec,
      description: `**Recommended pRBCs:** ${rbcRec}\n\n**Rationale:** ${rbcRationale}\n\n**Plasma:** AB plasma (universal donor — no anti-A or anti-B antibodies)\n\n**Platelets:** ABO-matched preferred but not required. Rh-match for Rh-negative females of childbearing age.\n\n**Switch to type-specific:** As soon as ABO/Rh typing completed (~10-15 min). Fully crossmatched blood takes ~45-60 min — not practical for MTP.${rhogamNote}`,
      colorVar: rbcRec.includes('NEGATIVE') ? '--color-warning' : '--color-primary',
    };
  },
};

const TDD_ESTIMATOR_CALCULATOR: CalculatorDefinition = {
  id: 'tdd-estimator',
  title: 'Total Daily Dose (TDD) Estimator',
  subtitle: 'Estimate insulin requirements',
  description: 'Estimates total daily insulin dose for initiating or adjusting insulin therapy. Based on weight, diabetes type, and renal function.',
  fields: [
    { name: 'weight', label: 'Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg', description: 'Patient weight in kilograms' },
    {
      name: 'patient-type',
      label: 'Patient Type',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Insulin-naive (standard)', points: 1 },
        { label: 'Elderly (>65) or renal impairment', points: 2 },
        { label: 'Insulin-resistant (obese, steroids)', points: 3 },
        { label: 'High-dose steroids', points: 4 },
      ],
    },
  ],
  results: [],
  thresholdNote: 'These are starting estimates. Titrate based on glucose response. Reduce doses for renal impairment (CKD 4-5). Increase for steroid use.',
  citations: [
    'Umpierrez GE, et al. Management of Hyperglycemia in Hospitalized Patients. J Clin Endocrinol Metab. 2012;97(1):16-38.',
    'ElSayed NA, et al. Standards of Care in Diabetes - 2024. Diabetes Care. 2024;47(Suppl 1).',
  ],
  computeResult: (values: Record<string, number>) => {
    const weight = values['weight'] || 0;
    const patientType = values['patient-type'] || 1;

    if (weight <= 0) {
      return { value: '--', label: 'Enter weight', description: 'Enter patient weight to calculate TDD estimate.', colorVar: '--color-text-muted' };
    }

    let dosePerKg: number;
    let typeLabel: string;
    let notes: string;

    switch (patientType) {
      case 2: // Elderly/renal
        dosePerKg = 0.25;
        typeLabel = 'Elderly/Renal Impairment';
        notes = 'Reduced starting dose due to decreased insulin clearance and higher hypoglycemia risk. Monitor closely.';
        break;
      case 3: // Insulin-resistant
        dosePerKg = 0.55;
        typeLabel = 'Insulin-Resistant';
        notes = 'Higher starting dose for obesity or steroid use. May need further increases.';
        break;
      case 4: // High-dose steroids
        dosePerKg = 0.8;
        typeLabel = 'High-Dose Steroids';
        notes = 'May need up to 1 U/kg/day on high-dose steroids. Reduce proportionally as steroids taper.';
        break;
      default: // Standard
        dosePerKg = 0.45;
        typeLabel = 'Standard (Insulin-Naive)';
        notes = 'Typical starting dose for most patients. Adjust based on glucose trends.';
    }

    const tdd = Math.round(weight * dosePerKg);
    const basalDose = Math.round(tdd * 0.5);
    const bolusDose = Math.round(tdd * 0.5);
    const bolusPerMeal = Math.round(bolusDose / 3);
    const correctionFactor = Math.round(1800 / tdd);

    return {
      value: `${tdd} units/day`,
      label: typeLabel,
      description: `**Estimated TDD:** ${weight} kg x ${dosePerKg} U/kg = ${tdd} units/day\n\n**Distribution (50/50 split):**\n- Basal: ${basalDose} units (glargine once daily)\n- Bolus: ${bolusDose} units total (~${bolusPerMeal} units per meal)\n\n**Derived values:**\n- Correction Factor: 1800 / ${tdd} = ${correctionFactor} mg/dL per unit\n- Carb Ratio: 500 / ${tdd} = ${Math.round(500 / tdd)} g carbs per unit\n\n**Note:** ${notes}`,
      colorVar: '--color-primary',
    };
  },
};

const BASAL_BOLUS_CALCULATOR: CalculatorDefinition = {
  id: 'basal-bolus-calc',
  title: 'Basal/Bolus Calculator',
  subtitle: 'Split TDD into basal and bolus doses',
  description: 'Calculates basal and bolus insulin distribution from total daily dose using the 50/50 rule.',
  fields: [
    { name: 'tdd', label: 'Total Daily Dose', type: 'number', points: 0, valueIsPoints: true, unit: 'units', description: 'Total daily insulin dose' },
    {
      name: 'meals',
      label: 'Number of Meals',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: '3 meals per day', points: 3 },
        { label: '2 meals per day', points: 2 },
      ],
    },
  ],
  results: [],
  thresholdNote: 'Standard split is 50% basal / 50% bolus. Some protocols use 40% basal / 60% bolus for better post-meal coverage.',
  citations: [
    'Umpierrez GE, et al. Management of Hyperglycemia in Hospitalized Patients. J Clin Endocrinol Metab. 2012;97(1):16-38.',
  ],
  computeResult: (values: Record<string, number>) => {
    const tdd = values['tdd'] || 0;
    const meals = values['meals'] || 3;

    if (tdd <= 0) {
      return { value: '--', label: 'Enter TDD', description: 'Enter total daily dose to calculate basal/bolus distribution.', colorVar: '--color-text-muted' };
    }

    const basalDose = Math.round(tdd * 0.5);
    const bolusDose = Math.round(tdd * 0.5);
    const bolusPerMeal = Math.round(bolusDose / meals);
    const correctionFactor = Math.round(1800 / tdd);

    return {
      value: `${basalDose} / ${bolusDose}`,
      label: 'Basal / Bolus Split',
      description: `**From TDD of ${tdd} units:**\n\n**Basal Insulin:**\n- ${basalDose} units glargine (or detemir) once daily at bedtime\n\n**Bolus Insulin:**\n- ${bolusDose} units total\n- ${bolusPerMeal} units lispro/aspart with each of ${meals} meals\n\n**Correction Scale:**\n- Correction Factor: ${correctionFactor} mg/dL per unit\n- Add correction to mealtime dose based on pre-meal glucose\n\n**Hold bolus if:**\n- Patient is NPO\n- Eating less than 50% of meal\n- Glucose <100 mg/dL`,
      colorVar: '--color-primary',
    };
  },
};

const CARB_INSULIN_RATIO_CALCULATOR: CalculatorDefinition = {
  id: 'icr-calc',
  title: 'Carb-to-Insulin Ratio (ICR)',
  subtitle: 'Calculate insulin-to-carbohydrate ratio',
  description: 'Calculates grams of carbohydrates covered by 1 unit of rapid-acting insulin using the 500 rule.',
  fields: [
    { name: 'tdd', label: 'Total Daily Dose', type: 'number', points: 0, valueIsPoints: true, unit: 'units', description: 'Total daily insulin dose' },
  ],
  results: [],
  thresholdNote: '500 Rule: ICR = 500 / TDD. Example: TDD 50 units -> ICR = 10 (1 unit covers 10g carbs). Some use 450 rule for more aggressive coverage.',
  citations: [
    'ElSayed NA, et al. Standards of Care in Diabetes - 2024. Diabetes Care. 2024;47(Suppl 1).',
    'Walsh J, Roberts R. Pumping Insulin. 6th ed. Torrey Pines Press; 2016.',
  ],
  computeResult: (values: Record<string, number>) => {
    const tdd = values['tdd'] || 0;

    if (tdd <= 0) {
      return { value: '--', label: 'Enter TDD', description: 'Enter total daily dose to calculate carb ratio.', colorVar: '--color-text-muted' };
    }

    const icr500 = Math.round(500 / tdd);
    const icr450 = Math.round(450 / tdd);
    const correctionFactor = Math.round(1800 / tdd);

    return {
      value: `1:${icr500}`,
      label: 'Insulin-to-Carb Ratio',
      description: `**Using 500 Rule:**\n500 / ${tdd} = ${icr500}\n\n**ICR = 1:${icr500}** (1 unit covers ${icr500}g carbohydrates)\n\n**Alternative (450 rule):** 1:${icr450} for more aggressive coverage\n\n**Related calculation:**\n- Correction Factor: 1800 / ${tdd} = ${correctionFactor} mg/dL per unit\n\n**Example meal calculation:**\n- 60g carb meal\n- 60 / ${icr500} = ${Math.round(60 / icr500)} units bolus\n- Add correction dose if pre-meal glucose elevated`,
      colorVar: '--color-primary',
    };
  },
};

const HYPO_TREATMENT_CALCULATOR: CalculatorDefinition = {
  id: 'hypo-treatment',
  title: 'Hypoglycemia Treatment',
  subtitle: 'Calculate dextrose dose for hypoglycemia',
  description: 'Calculates appropriate dextrose dose (D50W or D10W) based on current glucose and patient weight. Includes oral glucose for alert patients.',
  fields: [
    { name: 'current-bg', label: 'Current Blood Glucose', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL', description: 'Point-of-care glucose' },
    { name: 'weight', label: 'Weight (optional)', type: 'number', points: 0, valueIsPoints: true, unit: 'kg', description: 'For weight-based dosing' },
    {
      name: 'mental-status',
      label: 'Mental Status',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Alert - can take oral', points: 1 },
        { label: 'Altered - needs IV/IM', points: 2 },
      ],
    },
  ],
  results: [],
  thresholdNote: 'Goal: Raise glucose to >100 mg/dL. Recheck in 15 minutes. Rule of 15: 15g glucose raises BG ~50 mg/dL in adults.',
  citations: [
    'Cryer PE, et al. Evaluation and Management of Hypoglycemic Disorders. J Clin Endocrinol Metab. 2009;94(3):709-728.',
    'American Diabetes Association Professional Practice Committee. Standards of Care in Diabetes - 2026. Diabetes Care. 2026;49(Suppl 1).',
  ],
  computeResult: (values: Record<string, number>) => {
    const currentBg = values['current-bg'] || 0;
    const mentalStatus = values['mental-status'] || 1;

    if (currentBg <= 0) {
      return { value: '--', label: 'Enter glucose', description: 'Enter current blood glucose.', colorVar: '--color-text-muted' };
    }

    if (currentBg >= 70) {
      return { value: 'Not Hypoglycemic', label: 'Glucose >= 70 mg/dL', description: 'Glucose is not in hypoglycemic range. No treatment indicated unless symptomatic.', colorVar: '--color-primary' };
    }

    const glucoseDeficit = 100 - currentBg;
    const severity = currentBg < 54 ? 'Severe (Level 2)' : 'Mild (Level 1)';
    const colorVar = currentBg < 54 ? '--color-danger' : '--color-warning';

    if (mentalStatus === 1) {
      // Alert patient - oral treatment
      const oralGlucoseG = Math.ceil(glucoseDeficit / 3); // Rough: 15g raises ~50 mg/dL
      const oralDose = Math.max(15, Math.min(30, oralGlucoseG));

      return {
        value: `${oralDose}g glucose PO`,
        label: severity,
        description: `**Current glucose:** ${currentBg} mg/dL\n**Goal:** Raise to >100 mg/dL\n\n**Treatment (alert patient):**\n- ${oralDose}g fast-acting carbohydrate PO\n- 4-5 glucose tablets, OR\n- 4-6 oz juice/regular soda, OR\n- 1 tablespoon honey\n\n**Rule of 15:**\n- Give 15-20g glucose\n- Recheck in 15 minutes\n- Repeat if still <70 mg/dL\n- Follow with snack when >70 mg/dL`,
        colorVar,
      };
    }

    // Altered mental status - IV/IM treatment
    const glucagonDose = 1; // mg

    return {
      value: 'D50W 50 mL IV',
      label: severity,
      description: `**Current glucose:** ${currentBg} mg/dL\n**Mental Status:** Altered - requires IV/IM treatment\n\n**IV Treatment (first-line):**\n- **D50W** 25-50 mL (12.5-25g dextrose) IV push, OR\n- **D10W** 100-250 mL IV over 10-15 min\n\n**No IV Access:**\n- **Glucagon** ${glucagonDose} mg IM/SC (lateral thigh), OR\n- **Glucagon intranasal** 3 mg (Baqsimi)\n\n**Thiamine** if alcoholic/malnourished:\n- Thiamine 100 mg IV before or with dextrose\n- Never delay dextrose for hypoglycemia\n\n**Recheck glucose in 15 min.** May need repeat dosing or D10W infusion.\n\n**Sulfonylurea-induced:** Extended monitoring required (12-72h). Consider octreotide.`,
      colorVar,
    };
  },
};

const HYPOGLYCEMIA_REBOUND_RISK_CALCULATOR: CalculatorDefinition = {
  id: 'hypoglycemia-rebound-risk',
  title: 'Hypoglycemia Rebound Risk',
  subtitle: 'Observation, infusion, octreotide, or discharge screen',
  description: 'Screens for features that make a corrected glucose unsafe for rapid discharge. Use after initial stabilization and before disposition.',
  fields: [
    { name: 'severe', label: 'Seizure, coma, prolonged AMS, or unsafe swallow', type: 'toggle', points: 3, description: 'Level 3 event or airway/aspiration concern' },
    { name: 'recurrent', label: 'Recurrent glucose <70 after initial treatment', type: 'toggle', points: 3, description: 'Any repeat low during ED observation' },
    { name: 'secretagogue', label: 'Sulfonylurea or meglitinide possible', type: 'toggle', points: 4, description: 'Glipizide, glyburide, glimepiride, repaglinide, nateglinide' },
    { name: 'long-acting-insulin', label: 'Long-acting insulin, pump error, or large insulin dose', type: 'toggle', points: 4, description: 'Basal insulin, concentrated insulin, pump malfunction, unknown dose' },
    { name: 'renal', label: 'Renal failure or missed dialysis', type: 'toggle', points: 2, description: 'Reduced insulin or medication clearance' },
    { name: 'critical-illness', label: 'Critical illness or endocrine cause possible', type: 'toggle', points: 3, description: 'Sepsis, liver failure, adrenal crisis, shock, hypothermia, malnutrition' },
    { name: 'poor-po', label: 'Poor oral intake, vomiting, NPO, or frailty', type: 'toggle', points: 2, description: 'Cannot reliably maintain carbohydrate intake' },
    { name: 'unsafe', label: 'Intentional overdose or unsafe follow-up/home setting', type: 'toggle', points: 3, description: 'Self-harm concern, medication confusion, no supplies or food access' },
  ],
  results: [],
  thresholdNote: 'Any secretagogue, long-acting insulin overdose, recurrent low, critical illness, poor intake, or unsafe follow-up should override a single normal glucose.',
  citations: [
    'American Diabetes Association Professional Practice Committee. Standards of Care in Diabetes - 2026. Diabetes Care. 2026;49(Suppl 1).',
    'Cryer PE, et al. Evaluation and Management of Adult Hypoglycemic Disorders. J Clin Endocrinol Metab. 2009;94(3):709-728.',
    'Klein-Schwartz W, Stassinos GL, Isbister GK. Treatment of sulfonylurea and insulin overdose. Br J Clin Pharmacol. 2016;81(3):496-504.',
    'EMCrit Project, Internet Book of Critical Care. Hypoglycemia.',
  ],
  computeResult: (values: Record<string, number>) => {
    const severe = values['severe'] || 0;
    const recurrent = values['recurrent'] || 0;
    const secretagogue = values['secretagogue'] || 0;
    const longActingInsulin = values['long-acting-insulin'] || 0;
    const renal = values['renal'] || 0;
    const criticalIllness = values['critical-illness'] || 0;
    const poorPo = values['poor-po'] || 0;
    const unsafe = values['unsafe'] || 0;
    const score = severe + recurrent + secretagogue + longActingInsulin + renal + criticalIllness + poorPo + unsafe;

    const flags: string[] = [];
    if (severe) flags.push('Level 3 or unsafe swallow event');
    if (recurrent) flags.push('recurrent low after treatment');
    if (secretagogue) flags.push('sulfonylurea/meglitinide exposure');
    if (longActingInsulin) flags.push('long-acting insulin, pump issue, or large insulin dose');
    if (renal) flags.push('renal failure or missed dialysis');
    if (criticalIllness) flags.push('critical illness or endocrine cause');
    if (poorPo) flags.push('poor oral intake, NPO status, vomiting, or frailty');
    if (unsafe) flags.push('intentional overdose or unsafe follow-up');

    if (score === 0) {
      return {
        value: 'Low rebound risk',
        label: 'Discharge may be reasonable',
        description: '**All screened high-risk features are absent.**\n\nDischarge can be considered if the patient is eating, serial glucose checks are stable after treatment, the cause is clear and reversible, medications are adjusted, glucose supplies are available, and follow-up is reliable.',
        colorVar: '--color-primary',
      };
    }

    if (secretagogue || longActingInsulin || recurrent || criticalIllness || score >= 5) {
      const octreotideLine = secretagogue
        ? '\n\n**Sulfonylurea/meglitinide:** add octreotide 50-100 mcg SC/IV q6h after dextrose correction and observe/admit.'
        : '';
      return {
        value: 'High rebound risk',
        label: 'Observe or admit',
        description: `**High-risk features:** ${flags.join('; ')}.\n\nRecommended ED plan:\n- Continue serial glucose monitoring.\n- Use D10W infusion if glucose is recurrent or oral intake is unreliable.\n- Address the cause, not only the glucose number.\n- Admit or observe until glucose remains stable after dextrose is weaned.${octreotideLine}`,
        colorVar: '--color-danger',
      };
    }

    return {
      value: 'Moderate rebound risk',
      label: 'Extended ED observation',
      description: `**Risk features:** ${flags.join('; ')}.\n\nObserve with serial glucose checks, confirm meal tolerance, correct medication or nutrition mismatch, and reassess before discharge. Escalate to admission if any recurrence occurs or the patient cannot maintain oral intake.`,
      colorVar: '--color-warning',
    };
  },
};

const SLIDING_SCALE_GENERATOR: CalculatorDefinition = {
  id: 'sliding-scale-gen',
  title: 'Sliding Scale Generator',
  subtitle: 'Generate correction scale from TDD or CF',
  description: 'Generates a sliding scale (correction scale) table based on correction factor. Designed as supplement to scheduled basal-bolus insulin, NOT as standalone therapy.',
  fields: [
    { name: 'tdd', label: 'Total Daily Dose', type: 'number', points: 0, valueIsPoints: true, unit: 'units', description: 'Enter TDD to calculate correction factor' },
    { name: 'cf-override', label: 'OR: Correction Factor (override)', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL per unit', description: 'Directly enter CF to override calculation' },
    { name: 'target', label: 'Target Glucose', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL', description: 'Target glucose (default 150)' },
  ],
  results: [],
  thresholdNote: 'SLIDING SCALE ALONE IS NOT RECOMMENDED. It is reactive, not proactive, and associated with worse glycemic control. Use as SUPPLEMENT to scheduled basal-bolus regimen.',
  citations: [
    'Umpierrez GE, et al. Management of Hyperglycemia in Hospitalized Patients. J Clin Endocrinol Metab. 2012;97(1):16-38.',
    'Umpierrez GE, et al. Randomized Study of Basal-Bolus Insulin Therapy in the Inpatient Management of Type 2 Diabetes (RABBIT 2 Trial). Diabetes Care. 2007;30(9):2181-6.',
  ],
  computeResult: (values: Record<string, number>) => {
    const tdd = values['tdd'] || 0;
    const cfOverride = values['cf-override'] || 0;
    const target = values['target'] || 150;

    let cf: number;
    let cfSource: string;

    if (cfOverride > 0) {
      cf = cfOverride;
      cfSource = 'user-provided';
    } else if (tdd > 0) {
      cf = Math.round(1800 / tdd);
      cfSource = `calculated (1800/${tdd})`;
    } else {
      return { value: '--', label: 'Enter TDD or CF', description: 'Enter total daily dose OR correction factor to generate sliding scale.', colorVar: '--color-text-muted' };
    }

    // Generate scale based on CF
    // Each "step" is roughly 1 unit
    const ranges: string[] = [];
    const doses: number[] = [];

    // Calculate glucose ranges for each dose
    for (let dose = 0; dose <= 8; dose++) {
      const low = target + (dose * cf);
      const high = target + ((dose + 1) * cf) - 1;

      if (dose === 0) {
        ranges.push(`<${low}`);
        doses.push(0);
      } else if (dose <= 6) {
        ranges.push(`${low}-${high}`);
        doses.push(dose);
      } else {
        ranges.push(`>${low}`);
        doses.push(dose);
        break;
      }
    }

    let scaleTable = '| Glucose (mg/dL) | Correction Dose |\n|-----------------|----------------|\n';
    for (let i = 0; i < ranges.length; i++) {
      const note = doses[i] >= 6 ? ' + notify MD' : '';
      scaleTable += `| ${ranges[i]} | ${doses[i]} units${note} |\n`;
    }

    return {
      value: `CF = ${cf}`,
      label: 'Correction Scale Generated',
      description: `**Correction Factor:** ${cf} mg/dL per unit (${cfSource})\n**Target Glucose:** ${target} mg/dL\n\n${scaleTable}\n**Instructions:**\n- Give with mealtime insulin (add to scheduled bolus)\n- Recheck glucose before next meal\n- If consistently needing >4 units correction, increase scheduled doses\n\n**WARNING:** Sliding scale ALONE is NOT recommended therapy. This should supplement scheduled basal-bolus insulin.`,
      colorVar: '--color-primary',
    };
  },
};

// -------------------------------------------------------------------
// Approach to Arthritis Calculators
// -------------------------------------------------------------------

const ARTH_INFLAMMATORY_MECHANICAL_CALCULATOR: CalculatorDefinition = {
  id: 'arth-inflammatory-mechanical',
  title: 'Inflammatory vs Mechanical',
  subtitle: 'Arthritis Pattern Recognition',
  description: 'Distinguishes inflammatory from mechanical/degenerative arthritis based on key clinical features. Helps guide workup and treatment approach.',
  fields: [
    {
      name: 'morning-stiffness',
      label: 'Morning Stiffness Duration',
      type: 'select',
      points: 0,
      description: 'Duration of stiffness after waking',
      selectOptions: [
        { label: '<30 minutes', points: 0 },
        { label: '30-60 minutes', points: 1 },
        { label: '>60 minutes', points: 2 },
      ],
    },
    {
      name: 'activity-effect',
      label: 'Effect of Activity',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Worsens with activity', points: 0 },
        { label: 'No clear pattern', points: 1 },
        { label: 'Improves with activity', points: 2 },
      ],
    },
    {
      name: 'rest-effect',
      label: 'Effect of Rest',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Improves with rest', points: 0 },
        { label: 'No clear pattern', points: 1 },
        { label: 'Stiffens with rest', points: 2 },
      ],
    },
    {
      name: 'swelling-type',
      label: 'Swelling Characteristics',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Bony enlargement only', points: 0 },
        { label: 'Minimal soft tissue swelling', points: 1 },
        { label: 'Soft tissue swelling/effusion', points: 2 },
      ],
    },
    { name: 'warmth', label: 'Joint Warmth or Erythema', type: 'toggle', points: 2, description: 'Palpable warmth or visible redness' },
    { name: 'systemic', label: 'Systemic Symptoms', type: 'toggle', points: 2, description: 'Fever, fatigue, weight loss, malaise' },
    { name: 'elevated-markers', label: 'Elevated ESR or CRP', type: 'toggle', points: 1, description: 'Inflammatory markers above normal' },
  ],
  results: [
    { min: 0, max: 3, label: 'Score 0-2', risk: 'Mechanical/Degenerative', mortality: 'Osteoarthritis pattern. Imaging, NSAIDs, physical therapy.', colorVar: '--color-primary' },
    { min: 3, max: 6, label: 'Score 3-5', risk: 'Indeterminate', mortality: 'Mixed features. Consider arthrocentesis if effusion present.', colorVar: '--color-warning' },
    { min: 6, max: Infinity, label: 'Score 6+', risk: 'Inflammatory', mortality: 'Inflammatory pattern. Arthrocentesis, labs, rheumatology referral.', colorVar: '--color-danger' },
  ],
  thresholdNote: 'Score ≥6 strongly suggests inflammatory arthritis. Morning stiffness >60 min is the most specific feature.',
  citations: [
    'Ma L, Cranney A, Holroyd-Leduc JM. Acute monoarthritis: what is the cause of my patient\'s painful swollen joint? CMAJ. 2009;180(1):59-65.',
    'Cush JJ. Approach to articular and musculoskeletal disorders. Harrison\'s Principles of Internal Medicine. 21st ed. 2022.',
  ],
};

const ARTH_SYNOVIAL_INTERPRETER_CALCULATOR: CalculatorDefinition = {
  id: 'arth-synovial-interpreter',
  title: 'Synovial Fluid Interpreter',
  subtitle: 'Comprehensive Analysis Guide',
  description: 'Interprets synovial fluid analysis results to distinguish normal, non-inflammatory, inflammatory, and septic patterns.',
  fields: [
    {
      name: 'appearance',
      label: 'Fluid Appearance',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Clear, yellow/straw', points: 0 },
        { label: 'Slightly cloudy', points: 1 },
        { label: 'Cloudy/turbid', points: 2 },
        { label: 'Purulent/opaque', points: 3 },
        { label: 'Bloody', points: 1 },
      ],
    },
    {
      name: 'wbc-count',
      label: 'WBC Count (/mm³)',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: '<200 (Normal)', points: 0 },
        { label: '200-2,000 (Non-inflammatory)', points: 1 },
        { label: '2,000-25,000 (Inflammatory)', points: 2 },
        { label: '25,000-50,000 (Highly Inflammatory)', points: 3 },
        { label: '50,000-100,000 (Likely Septic)', points: 4 },
        { label: '>100,000 (Septic)', points: 5 },
      ],
    },
    {
      name: 'pmn-percent',
      label: 'PMN Percentage',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: '<25%', points: 0 },
        { label: '25-50%', points: 1 },
        { label: '50-75%', points: 2 },
        { label: '75-90%', points: 3 },
        { label: '>90%', points: 4 },
      ],
    },
    { name: 'gram-stain', label: 'Gram Stain Positive', type: 'toggle', points: 5, description: 'Organisms seen on Gram stain' },
    { name: 'crystals-msu', label: 'MSU Crystals (Gout)', type: 'toggle', points: 0, description: 'Needle-shaped, negatively birefringent' },
    { name: 'crystals-cppd', label: 'CPPD Crystals', type: 'toggle', points: 0, description: 'Rhomboid, positively birefringent' },
    {
      name: 'lactate',
      label: 'Synovial Lactate (if available)',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Not measured', points: 0 },
        { label: '<5 mmol/L', points: 0 },
        { label: '5-10 mmol/L', points: 2 },
        { label: '>10 mmol/L', points: 5 },
      ],
    },
  ],
  results: [
    { min: 0, max: 2, label: 'Normal/Non-inflammatory', risk: 'Low Risk', mortality: 'OA, trauma, early inflammatory. Septic unlikely.', colorVar: '--color-primary' },
    { min: 2, max: 5, label: 'Inflammatory', risk: 'Moderate Risk', mortality: 'Crystal disease, inflammatory arthritis. Cannot exclude septic if WBC high.', colorVar: '--color-warning' },
    { min: 5, max: 8, label: 'Highly Inflammatory', risk: 'High Risk', mortality: 'Treat as septic until cultures return. Start empiric antibiotics.', colorVar: '--color-danger' },
    { min: 8, max: Infinity, label: 'Septic', risk: 'Critical', mortality: 'Septic arthritis. IV antibiotics + orthopedic consult.', colorVar: '--color-danger' },
  ],
  thresholdNote: 'WBC >50k with >90% PMNs: 90% specific for septic. BUT 39% of septic arthritis has WBC <50k. Lactate >10: essentially 100% specific. Crystals do NOT exclude infection.',
  citations: [
    'Carpenter CR, et al. Evidence-based diagnostics: adult septic arthritis. Acad Emerg Med. 2011;18(8):781-796.',
    'Margaretten ME, et al. Does this adult patient have septic arthritis? JAMA. 2007;297(13):1478-1488.',
  ],
};

const ARTH_SEPTIC_RISK_CALCULATOR: CalculatorDefinition = {
  id: 'arth-septic-risk',
  title: 'Septic Arthritis Risk',
  subtitle: 'Adult Risk Stratification',
  description: 'Assesses probability of septic arthritis in adults with acute monoarthritis based on clinical features. Does not replace clinical judgment.',
  fields: [
    { name: 'fever', label: 'Fever (>38°C / 100.4°F)', type: 'toggle', points: 1, description: 'Current or recent documented fever' },
    { name: 'joint-erythema', label: 'Joint Erythema', type: 'toggle', points: 1, description: 'Visible redness over joint' },
    { name: 'non-weight', label: 'Unable to Bear Weight', type: 'toggle', points: 1, description: 'Cannot walk on affected limb' },
    { name: 'acute-onset', label: 'Acute Onset (<24-48 hours)', type: 'toggle', points: 1, description: 'Rapid symptom development' },
    { name: 'dm', label: 'Diabetes Mellitus', type: 'toggle', points: 1, description: 'Known diabetes' },
    { name: 'ra', label: 'Rheumatoid Arthritis', type: 'toggle', points: 1, description: 'Established RA diagnosis' },
    { name: 'prosthetic', label: 'Prosthetic Joint', type: 'toggle', points: 2, description: 'Total joint replacement' },
    { name: 'immunocomp', label: 'Immunocompromised', type: 'toggle', points: 1, description: 'HIV, transplant, biologics, steroids' },
    { name: 'ivdu', label: 'IV Drug Use', type: 'toggle', points: 1, description: 'Active or recent IVDU' },
    { name: 'skin-infection', label: 'Overlying Skin Infection', type: 'toggle', points: 1, description: 'Cellulitis or wound over joint' },
    { name: 'recent-surgery', label: 'Recent Joint Surgery/Injection', type: 'toggle', points: 2, description: 'Within past 3 months' },
  ],
  results: [
    { min: 0, max: 2, label: 'Score 0-1', risk: 'Low Risk', mortality: 'Low probability. Consider observation if WBC and PMN low on aspirate.', colorVar: '--color-primary' },
    { min: 2, max: 4, label: 'Score 2-3', risk: 'Moderate Risk', mortality: 'Arthrocentesis required. Send cultures before antibiotics.', colorVar: '--color-warning' },
    { min: 4, max: 6, label: 'Score 4-5', risk: 'High Risk', mortality: 'Treat empirically while awaiting cultures. Ortho consult.', colorVar: '--color-danger' },
    { min: 6, max: Infinity, label: 'Score 6+', risk: 'Very High Risk', mortality: 'High probability. Empiric antibiotics + urgent ortho/ID consult.', colorVar: '--color-danger' },
  ],
  thresholdNote: 'No scoring system reliably rules out septic arthritis. When in doubt, tap the joint and start empiric treatment.',
  citations: [
    'Shirtliff ME, Mader JT. Acute septic arthritis. Clin Microbiol Rev. 2002;15(4):527-544.',
    'Mathews CJ, et al. Bacterial septic arthritis in adults. Lancet. 2010;375(9717):846-855.',
  ],
};

const ARTH_PATTERN_MATCHER_CALCULATOR: CalculatorDefinition = {
  id: 'arth-pattern-matcher',
  title: 'Joint Pattern Matcher',
  subtitle: 'Differential Generator',
  description: 'Generates differential diagnosis based on joint distribution pattern and associated clinical features.',
  fields: [
    {
      name: 'joint-count',
      label: 'Number of Joints Involved',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: '1 joint (Monoarticular)', points: 1 },
        { label: '2-4 joints (Oligoarticular)', points: 2 },
        { label: '5+ joints (Polyarticular)', points: 3 },
      ],
    },
    {
      name: 'symmetry',
      label: 'Pattern',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Symmetric', points: 1 },
        { label: 'Asymmetric', points: 2 },
        { label: 'Migratory', points: 3 },
      ],
    },
    {
      name: 'joint-size',
      label: 'Predominant Joint Size',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Large joints (knee, hip, shoulder)', points: 1 },
        { label: 'Small joints (MCP, PIP, wrist)', points: 2 },
        { label: 'Mixed', points: 3 },
      ],
    },
    { name: 'dip', label: 'DIP Involvement', type: 'toggle', points: 0, description: 'Distal interphalangeal joints affected' },
    { name: 'spine', label: 'Axial/Spine Involvement', type: 'toggle', points: 0, description: 'Back pain, SI joint tenderness' },
    { name: 'dactylitis', label: 'Dactylitis (Sausage Digit)', type: 'toggle', points: 0, description: 'Entire finger/toe swollen' },
    { name: 'enthesitis', label: 'Enthesitis', type: 'toggle', points: 0, description: 'Tendon insertion pain (heel, plantar)' },
    { name: 'skin-rash', label: 'Skin Findings', type: 'toggle', points: 0, description: 'Psoriasis, nodules, pustules, malar rash' },
    { name: 'recent-infection', label: 'Recent GI or GU Infection', type: 'toggle', points: 0, description: 'Diarrhea or urethritis in past 1-4 weeks' },
    { name: 'sexually-active', label: 'Sexually Active (STI Risk)', type: 'toggle', points: 0, description: 'Consider gonococcal if young adult' },
  ],
  results: [],
  thresholdNote: 'Pattern guides differential. Mono = septic/crystal. Oligo asymmetric = spondyloarthropathy. Poly symmetric small = RA/SLE.',
  citations: [
    'Ma L, Cranney A, Holroyd-Leduc JM. Acute monoarthritis: what is the cause of my patient\'s painful swollen joint? CMAJ. 2009;180(1):59-65.',
    'Cush JJ. Approach to articular and musculoskeletal disorders. Harrison\'s Principles of Internal Medicine. 21st ed. 2022.',
  ],
  computeResult: (values: Record<string, number>) => {
    const jointCount = values['joint-count'] || 0;
    const symmetry = values['symmetry'] || 0;
    const jointSize = values['joint-size'] || 0;
    const dip = values['dip'] || 0;
    const spine = values['spine'] || 0;
    const dactylitis = values['dactylitis'] || 0;
    const enthesitis = values['enthesitis'] || 0;
    const skinRash = values['skin-rash'] || 0;
    const recentInfection = values['recent-infection'] || 0;
    const sexuallyActive = values['sexually-active'] || 0;

    const ddx: string[] = [];
    let primaryPattern = '';

    // Monoarticular
    if (jointCount === 1) {
      primaryPattern = 'Monoarticular';
      ddx.push('Septic arthritis (rule out first)');
      ddx.push('Gout');
      ddx.push('Pseudogout (CPPD)');
      ddx.push('Trauma/hemarthrosis');
      if (sexuallyActive === 1) ddx.push('Gonococcal arthritis');
    }
    // Oligoarticular
    else if (jointCount === 2) {
      primaryPattern = 'Oligoarticular';
      if (symmetry === 2 || spine === 1 || enthesitis === 1) {
        ddx.push('Reactive arthritis');
        ddx.push('Psoriatic arthritis');
        ddx.push('Ankylosing spondylitis');
      }
      if (recentInfection === 1) ddx.push('Reactive arthritis (post-infectious)');
      if (sexuallyActive === 1) ddx.push('Gonococcal arthritis (migratory)');
      ddx.push('Early RA');
    }
    // Polyarticular
    else if (jointCount === 3) {
      primaryPattern = 'Polyarticular';
      if (symmetry === 1 && jointSize === 2) {
        ddx.push('Rheumatoid arthritis');
        ddx.push('SLE');
        ddx.push('Viral arthritis (Parvovirus, Hepatitis)');
      }
      if (dip === 1) ddx.push('Psoriatic arthritis (DIP pattern)');
      if (dip === 1 && jointSize === 2) ddx.push('Osteoarthritis');
      if (skinRash === 1) ddx.push('SLE, Psoriatic arthritis');
    }

    // Additional modifiers
    if (dactylitis === 1) ddx.push('Psoriatic arthritis, Reactive arthritis');
    if (spine === 1) ddx.push('Spondyloarthropathy (AS, PsA, Reactive)');

    if (ddx.length === 0) {
      return {
        value: '--',
        label: 'Select Pattern',
        description: 'Complete the fields to generate differential.',
        colorVar: '--color-text-muted',
      };
    }

    // Remove duplicates
    const uniqueDdx = [...new Set(ddx)];

    return {
      value: primaryPattern,
      label: 'Differential Diagnosis',
      description: uniqueDdx.slice(0, 5).join(' | '),
      colorVar: '--color-warning',
    };
  },
};

const ARTH_LAB_INTERPRETER_CALCULATOR: CalculatorDefinition = {
  id: 'arth-lab-interpreter',
  title: 'Arthritis Lab Interpreter',
  subtitle: 'RF, ANA, CCP, Uric Acid, ESR/CRP',
  description: 'Interprets common rheumatologic laboratory tests in the context of arthritis workup.',
  fields: [
    {
      name: 'rf',
      label: 'Rheumatoid Factor (RF)',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Not tested', points: 0 },
        { label: 'Negative', points: 0 },
        { label: 'Low positive (1-3x ULN)', points: 1 },
        { label: 'High positive (>3x ULN)', points: 2 },
      ],
    },
    {
      name: 'ccp',
      label: 'Anti-CCP Antibodies',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Not tested', points: 0 },
        { label: 'Negative', points: 0 },
        { label: 'Positive', points: 3 },
      ],
    },
    {
      name: 'ana',
      label: 'ANA (Antinuclear Antibody)',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Not tested', points: 0 },
        { label: 'Negative (<1:40)', points: 0 },
        { label: 'Low positive (1:40-1:80)', points: 1 },
        { label: 'Moderate positive (1:160-1:320)', points: 2 },
        { label: 'High positive (≥1:640)', points: 3 },
      ],
    },
    {
      name: 'uric-acid',
      label: 'Serum Uric Acid',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Not tested', points: 0 },
        { label: 'Normal (<6.8 mg/dL)', points: 0 },
        { label: 'Elevated (6.8-9 mg/dL)', points: 1 },
        { label: 'Markedly elevated (>9 mg/dL)', points: 2 },
      ],
    },
    {
      name: 'esr',
      label: 'ESR',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Not tested', points: 0 },
        { label: 'Normal', points: 0 },
        { label: 'Mildly elevated (20-40)', points: 1 },
        { label: 'Moderately elevated (40-100)', points: 2 },
        { label: 'Markedly elevated (>100)', points: 3 },
      ],
    },
    {
      name: 'crp',
      label: 'CRP',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Not tested', points: 0 },
        { label: 'Normal (<1 mg/dL)', points: 0 },
        { label: 'Elevated (1-5 mg/dL)', points: 1 },
        { label: 'Markedly elevated (>5 mg/dL)', points: 2 },
      ],
    },
  ],
  results: [],
  thresholdNote: 'Labs are supportive, not diagnostic. RF is 5% positive in healthy people. ANA is 15-20% positive in healthy individuals. Uric acid may be NORMAL during acute gout flare (20-40%).',
  citations: [
    'Nishimura K, et al. Meta-analysis: diagnostic accuracy of anti-cyclic citrullinated peptide antibody and rheumatoid factor for rheumatoid arthritis. Ann Intern Med. 2007;146(11):797-808.',
    'FitzGerald JD, et al. 2020 ACR Guideline for the Management of Gout. Arthritis Care Res. 2020;72(6):744-760.',
  ],
  computeResult: (values: Record<string, number>) => {
    const rf = values['rf'] || 0;
    const ccp = values['ccp'] || 0;
    const ana = values['ana'] || 0;
    const uricAcid = values['uric-acid'] || 0;
    const esr = values['esr'] || 0;
    const crp = values['crp'] || 0;

    const findings: string[] = [];

    // RF interpretation
    if (rf === 2) findings.push('High RF: suggests RA (also: Sjogren, HCV, cryoglobulinemia)');
    else if (rf === 1) findings.push('Low RF: nonspecific, seen in 5% healthy population');

    // Anti-CCP interpretation
    if (ccp === 3) findings.push('Anti-CCP+: highly specific for RA (>95%), can precede symptoms');

    // ANA interpretation
    if (ana >= 3) findings.push('High ANA: suggests SLE, drug-induced lupus, Sjogren, scleroderma');
    else if (ana === 2) findings.push('Moderate ANA: evaluate for connective tissue disease');
    else if (ana === 1) findings.push('Low ANA: often nonspecific, present in 15-20% healthy individuals');

    // Uric acid interpretation
    if (uricAcid === 2) findings.push('High uric acid: risk factor for gout but may be normal during flare');
    else if (uricAcid === 1) findings.push('Mildly elevated uric acid: monitor, consider dietary modification');

    // Inflammatory markers
    if (esr >= 2 || crp >= 2) findings.push('Elevated inflammatory markers: supports inflammatory process');
    if (esr === 3) findings.push('ESR >100: consider infection, malignancy, vasculitis');

    if (findings.length === 0) {
      return {
        value: '--',
        label: 'No Labs Entered',
        description: 'Enter lab values for interpretation.',
        colorVar: '--color-text-muted',
      };
    }

    // Determine overall pattern
    let pattern = 'Mixed findings';
    if (ccp === 3 || rf === 2) pattern = 'RA pattern';
    else if (ana >= 2) pattern = 'CTD screening positive';
    else if (uricAcid >= 1) pattern = 'Crystal disease risk';
    else if (esr >= 2 || crp >= 2) pattern = 'Inflammatory';

    return {
      value: pattern,
      label: 'Lab Interpretation',
      description: findings.join(' | '),
      colorVar: '--color-warning',
    };
  },
};

// -------------------------------------------------------------------
// Newman Criteria Calculator
// -------------------------------------------------------------------

const NEWMAN_CRITERIA_CALCULATOR: CalculatorDefinition = {
  id: 'newman-criteria',
  title: 'Newman Criteria',
  subtitle: 'Adult Septic Arthritis Diagnosis',
  description: 'Diagnostic criteria for septic arthritis in adults. Any positive criterion is diagnostic.',
  fields: [
    { name: 'gram-stain', label: 'Positive Gram stain', type: 'toggle', points: 1, description: 'Organisms seen on synovial fluid microscopy' },
    { name: 'culture', label: 'Positive synovial culture', type: 'toggle', points: 1, description: 'Growth on synovial fluid culture' },
    { name: 'purulent', label: 'Grossly purulent synovial fluid', type: 'toggle', points: 1, description: 'Visually purulent aspirate' },
    { name: 'blood-cx', label: 'Positive blood culture + clinical features', type: 'toggle', points: 1, description: 'Bacteremia with compatible joint findings' },
  ],
  results: [
    { min: 0, max: 1, label: 'Not Diagnostic', risk: 'Criteria Not Met', mortality: 'Does not rule out septic arthritis - treat if high clinical suspicion', colorVar: '--color-warning' },
    { min: 1, max: Infinity, label: 'Diagnostic', risk: 'Septic Arthritis Confirmed', mortality: 'Treat with IV antibiotics + orthopedic consultation for drainage', colorVar: '--color-danger' },
  ],
  thresholdNote: 'All acute monoarticular arthritis is septic arthritis until proven otherwise. Treat empirically while awaiting culture.',
  citations: [
    'Newman JH. Review of septic arthritis throughout the antibiotic era. Ann Rheum Dis. 1976;35(3):198-205.',
    'Sharff KA, et al. Acute septic arthritis in adults. Am Fam Physician. 2013;87(11):745-754.',
  ],
};

// -------------------------------------------------------------------
// CRP Trend Tracker (Peds Osteomyelitis)
// -------------------------------------------------------------------

const CRP_TREND_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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
    } else if (percentDecline >= 25) {
      return { value: `↓${percentDecline}%`, label: 'Slow Response', description: `CRP declined ${percentDecline}% by ${dayLabel}. Slower than expected. Continue current therapy, consider imaging for abscess.`, colorVar: '--color-warning' };
    } else if (percentDecline > 0) {
      return { value: `↓${percentDecline}%`, label: 'Poor Response', description: `CRP declined only ${percentDecline}% by ${dayLabel}. Consider: abscess needing drainage, resistant organism, wrong diagnosis.`, colorVar: '--color-danger' };
    } else {
      return { value: `↑${Math.abs(percentDecline)}%`, label: 'Rising CRP', description: `CRP increased ${Math.abs(percentDecline)}% by ${dayLabel}. Treatment failure. Reassess: broaden antibiotics, imaging for abscess, surgical consultation.`, colorVar: '--color-danger' };
    }
  },
};

// -------------------------------------------------------------------
// IV-to-Oral Transition Criteria (Peds Osteomyelitis)
// -------------------------------------------------------------------

const IV_ORAL_TRANSITION_CALCULATOR: CalculatorDefinition = {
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
// Gonococcal Arthritis Guide (Septic Arthritis)
// -------------------------------------------------------------------

const GC_ARTHRITIS_CALCULATOR: CalculatorDefinition = {
  id: 'gc-arthritis',
  title: 'Gonococcal vs Non-Gonococcal',
  subtitle: 'Septic Arthritis Differentiation',
  description: 'Distinguishes gonococcal (DGI) from non-gonococcal septic arthritis. Different treatment and prognosis.',
  fields: [
    { name: 'age', label: 'Age 15-40', type: 'toggle', points: 1, description: 'Sexually active age group' },
    { name: 'polyarticular', label: 'Polyarticular or migratory', type: 'toggle', points: 1, description: 'Multiple joints or migrating pattern' },
    { name: 'skin', label: 'Skin lesions', type: 'toggle', points: 1, description: 'Pustular or vesicular rash, often on extremities' },
    { name: 'tenosynovitis', label: 'Tenosynovitis', type: 'toggle', points: 1, description: 'Inflammation along tendon sheaths' },
    { name: 'risk', label: 'STI risk factors', type: 'toggle', points: 1, description: 'New partner, multiple partners, MSM, unprotected sex' },
  ],
  results: [
    { min: 4, max: Infinity, label: 'Likely GC', risk: 'Gonococcal Arthritis (DGI)', mortality: 'Classic triad: tenosynovitis, dermatitis, polyarthralgia. Treat with ceftriaxone + azithromycin.', colorVar: '--color-warning' },
    { min: 2, max: 4, label: 'Consider GC', risk: 'Possible Gonococcal', mortality: 'Test for GC (NAAT all sites). Add GC coverage empirically.', colorVar: '--color-warning' },
    { min: 0, max: 2, label: 'Non-GC Pattern', risk: 'Non-Gonococcal Arthritis', mortality: 'Classic bacterial: S. aureus most common. Gram-positive coverage.', colorVar: '--color-primary' },
  ],
  thresholdNote: 'GC: ceftriaxone 1g IV q24h + azithromycin 1g x1. Non-GC: vancomycin + ceftriaxone pending culture.',
  citations: [
    'CDC STI Treatment Guidelines 2021. Gonococcal Infections.',
    'Rice PA. Gonococcal arthritis (disseminated gonococcal infection). Infect Dis Clin North Am. 2005;19(4):853-861.',
  ],
};

// -------------------------------------------------------------------
// Extensor Tendon Tools
// -------------------------------------------------------------------

const EXTENSOR_ZONE_GUIDE_CALCULATOR: CalculatorDefinition = {
  id: 'extensor-zone-guide',
  title: 'Extensor Zone Guide',
  subtitle: 'Zone Classification & Management',
  description: 'Quick reference for extensor tendon zone classification, anatomy, and ED repairability.',
  fields: [],
  results: [],
  thresholdNote: 'Odd zones over joints, even zones between joints. Zones I, II, IV, V, VI often ED repairable.',
  citations: [
    'Roberts & Hedges Clinical Procedures in Emergency Medicine. 7th ed.',
    'Woo SH. Extensor Tendon Injuries. J Hand Surg Asian Pac Vol. 2019.',
  ],
  computeResult: () => {
    return {
      value: 'Zones I-VIII',
      label: 'Zone Reference',
      description: 'ZONE CLASSIFICATION:\n\nI (DIP) - Terminal tendon → MALLET FINGER\n• ED repair: Splint only (Stack splint 6-8 wks)\n\nII (Middle phalanx) - Lateral bands\n• ED repair: Yes, figure-of-8 suture\n\nIII (PIP) - Central slip → BOUTONNIERE\n• REFER: Complex anatomy, risk of boutonniere\n\nIV (Proximal phalanx) - Broad expansion\n• ED repair: Yes, horizontal mattress\n\nV (MCP) - Sagittal bands\n• ED repair: Yes, but rule out FIGHT BITE\n\nVI (Hand dorsum) - Juncturae tendinae\n• ED repair: Yes, modified Kessler\n\nVII (Wrist/retinaculum)\n• REFER: Complex, retinaculum involvement\n\nVIII (Forearm)\n• REFER: Muscle-tendon junction',
      colorVar: '--color-info',
    };
  },
};

const EXTENSOR_SUTURE_GUIDE_CALCULATOR: CalculatorDefinition = {
  id: 'extensor-suture-guide',
  title: 'Extensor Suture Selection',
  subtitle: 'Suture Technique by Zone',
  description: 'Recommended suture techniques and materials for extensor tendon repair by zone.',
  fields: [],
  results: [],
  thresholdNote: 'Use 4-0 or 5-0 nonabsorbable (nylon, prolene) for most repairs. Absorbable OK for pediatric.',
  citations: [
    'Roberts & Hedges Clinical Procedures in Emergency Medicine. 7th ed.',
    'Newport ML. Extensor tendon injuries in the hand. J Am Acad Orthop Surg. 1997;5(2):59-66.',
  ],
  computeResult: () => {
    return {
      value: 'Techniques',
      label: 'Suture Guide',
      description: 'SUTURE SELECTION BY ZONE:\n\nZONE I (Mallet):\n• NO suture - Stack splint 6-8 weeks\n• DIP in 0° extension (slight hyperextension OK)\n\nZONE II (Lateral bands):\n• 5-0 nonabsorbable\n• Figure-of-8 or horizontal mattress\n\nZONE IV-V (Phalanx/MCP):\n• 4-0 nonabsorbable\n• Horizontal mattress OR modified Kessler\n\nZONE VI (Hand):\n• 4-0 nonabsorbable\n• Modified Kessler core + epitendinous\n\nKEY PRINCIPLES:\n• Buried knots (away from tendon surface)\n• Minimal handling of tendon\n• Test repair with gentle ROM before splint',
      colorVar: '--color-primary',
    };
  },
};

const EXTENSOR_SPLINT_GUIDE_CALCULATOR: CalculatorDefinition = {
  id: 'extensor-splint-guide',
  title: 'Extensor Splint Protocol',
  subtitle: 'Immobilization by Zone',
  description: 'Splinting positions and durations for extensor tendon injuries by zone.',
  fields: [],
  results: [],
  thresholdNote: 'All extensor repairs require 4-6 weeks immobilization. Hand therapy follow-up essential.',
  citations: [
    'Evans RB. A study of the zone I flexor tendon injury and implications for treatment. J Hand Ther. 1990;3(3):133-148.',
    'Sameem M, et al. A systematic review of rehabilitation protocols for extensor tendon injuries. Plast Surg. 2009.',
  ],
  computeResult: () => {
    return {
      value: 'Splint Guide',
      label: 'Immobilization Protocol',
      description: 'SPLINTING BY ZONE:\n\nZONE I (Mallet):\n• Stack splint or aluminum\n• DIP 0° extension (PIP free)\n• 6-8 weeks continuous, then 2 weeks night only\n• NEVER let DIP flex during treatment\n\nZONE II:\n• DIP extension splint\n• 6 weeks\n\nZONE III (Boutonniere):\n• PIP extension splint (DIP free)\n• 6 weeks\n\nZONE IV-VI:\n• Dorsal wrist splint\n• Wrist 30-45° extension\n• MCP 15-20° flexion\n• IP joints free (for zones IV-V)\n• 4-6 weeks\n\nHAND THERAPY:\n• Refer all for supervised rehab\n• Controlled motion protocols reduce adhesions',
      colorVar: '--color-primary',
    };
  },
};

// -------------------------------------------------------------------
// Shoulder Dislocation Calculators
// -------------------------------------------------------------------

const ISIS_SCORE_CALCULATOR: CalculatorDefinition = {
  id: 'isis-score',
  title: 'ISIS Score',
  subtitle: 'Instability Severity Index Score',
  description: 'The ISIS (Instability Severity Index Score) predicts recurrence risk after arthroscopic Bankart repair. Helps guide surgical decision-making between arthroscopic vs augmented (Latarjet) repair.',
  fields: [
    { name: 'age', label: 'Age <20 years at surgery', type: 'toggle', points: 2 },
    { name: 'contact', label: 'Contact or forced overhead sport', type: 'toggle', points: 2, description: 'Rugby, wrestling, hockey, volleyball, etc.' },
    { name: 'competitive', label: 'Competitive sports participation', type: 'toggle', points: 2 },
    { name: 'hyperlaxity', label: 'Shoulder hyperlaxity', type: 'toggle', points: 1, description: 'Generalized ligamentous laxity' },
    { name: 'hill-sachs', label: 'Hill-Sachs on external rotation AP', type: 'toggle', points: 2, description: 'Visible on AP view in external rotation' },
    { name: 'glenoid-loss', label: 'Glenoid loss of contour on AP', type: 'toggle', points: 2, description: 'Bony Bankart or glenoid bone loss' },
  ],
  results: [
    { min: 0, max: 4, label: 'Low Risk', risk: 'Arthroscopic Bankart Appropriate', mortality: 'Recurrence after arthroscopic Bankart: ~4%', colorVar: '--color-primary' },
    { min: 4, max: 7, label: 'Moderate Risk', risk: 'Shared Decision-Making', mortality: 'Recurrence after arthroscopic Bankart: ~70%', colorVar: '--color-warning' },
    { min: 7, max: Infinity, label: 'High Risk', risk: 'Consider Latarjet/Augmented Repair', mortality: 'Arthroscopic Bankart NOT recommended', colorVar: '--color-danger' },
  ],
  thresholdNote: 'ISIS ≥4: 70% recurrence with arthroscopic Bankart alone. ISIS >6: Latarjet or augmented repair indicated.',
  citations: [
    'Balg F, Boileau P. The instability severity index score. J Bone Joint Surg Br. 2007;89(11):1470-1477.',
  ],
};

const SHOULDER_RECURRENCE_CALCULATOR: CalculatorDefinition = {
  id: 'shoulder-recurrence',
  title: 'Recurrence Risk',
  subtitle: 'Shoulder Dislocation Recurrence Prediction',
  description: 'Estimates 5-year recurrence risk after first-time anterior shoulder dislocation based on age and risk factors.',
  fields: [
    { name: 'age-group', label: 'Age at first dislocation', type: 'select', points: 0,
      selectOptions: [
        { label: '15-20 years', points: 10 },
        { label: '21-25 years', points: 8 },
        { label: '26-30 years', points: 6 },
        { label: '31-35 years', points: 4 },
        { label: '36-40 years', points: 2 },
        { label: '>40 years', points: 1 },
      ],
    },
    { name: 'male', label: 'Male sex', type: 'toggle', points: 2, description: 'OR 1.92 for recurrence' },
    { name: 'contact-sport', label: 'Contact/collision sport', type: 'toggle', points: 2, description: 'Rugby, football, hockey, wrestling' },
    { name: 'hyperlaxity', label: 'Generalized hyperlaxity', type: 'toggle', points: 1 },
    { name: 'manual-labor', label: 'Manual occupation', type: 'toggle', points: 1, description: 'Work involving overhead lifting' },
    { name: 'hill-sachs', label: 'Hill-Sachs lesion present', type: 'toggle', points: 1, description: 'On post-reduction imaging' },
    { name: 'bony-bankart', label: 'Bony Bankart lesion', type: 'toggle', points: 1, description: 'Glenoid bone loss' },
  ],
  results: [
    { min: 0, max: 5, label: 'Lower Risk', risk: 'Lower Recurrence Risk', mortality: '5-year recurrence: 10-30%', colorVar: '--color-primary' },
    { min: 5, max: 10, label: 'Moderate Risk', risk: 'Moderate Recurrence Risk', mortality: '5-year recurrence: 50-75%', colorVar: '--color-warning' },
    { min: 10, max: Infinity, label: 'High Risk', risk: 'High Recurrence Risk', mortality: '5-year recurrence: >75%', colorVar: '--color-danger' },
  ],
  thresholdNote: 'Age <25: Surgery reduces re-dislocation significantly (RR 0.14). High-risk patients warrant early surgical referral.',
  citations: [
    'Olds M, et al. Predicting recurrent instability of the shoulder (PRIS). JOSPT. 2020;50(8):431-437.',
    'Hovelius L, et al. Primary anterior dislocation of the shoulder in young patients: a ten-year prospective study. J Bone Joint Surg Am. 1996;78(11):1677-84.',
  ],
};

const QUEBEC_XRAY_CALCULATOR: CalculatorDefinition = {
  id: 'quebec-xray',
  title: 'Quebec Decision Rule',
  subtitle: 'Pre-Reduction Radiograph Decision Aid',
  description: 'Clinical decision aid for determining whether pre-reduction radiographs are necessary in anterior shoulder dislocation.',
  fields: [
    { name: 'age-40', label: 'Age >40 years', type: 'toggle', points: 3 },
    { name: 'first-episode', label: 'First episode (never dislocated before)', type: 'toggle', points: 2 },
    { name: 'high-energy', label: 'High-energy mechanism', type: 'toggle', points: 2, description: 'Fall >1 flight stairs, MVA, assault, fall from height' },
    { name: 'uncertain', label: 'Clinical uncertainty about dislocation', type: 'toggle', points: 2, description: 'Unclear if truly dislocated vs other pathology' },
    { name: 'different-mechanism', label: 'Different mechanism than usual (if recurrent)', type: 'toggle', points: 1 },
  ],
  results: [
    { min: 0, max: 2, label: 'May Defer', risk: 'Pre-Reduction Imaging Optional', mortality: 'Low fracture risk (<1%). May reduce without imaging.', colorVar: '--color-primary' },
    { min: 2, max: 4, label: 'Consider Imaging', risk: 'Consider Pre-Reduction Radiographs', mortality: 'Moderate fracture risk. Use clinical judgment.', colorVar: '--color-warning' },
    { min: 4, max: Infinity, label: 'Image First', risk: 'Pre-Reduction Imaging Recommended', mortality: 'Higher fracture risk. Obtain radiographs before reduction.', colorVar: '--color-danger' },
  ],
  thresholdNote: 'Pre-reduction radiographs add ~30 min to treatment. 37.5% of fractures only visible post-reduction. Clinical certainty by experienced provider may allow deferral.',
  citations: [
    'Hendey GW, et al. Selective radiography in 100 patients with suspected shoulder dislocation. J Emerg Med. 2006;31(1):23-28.',
    'Emond M, et al. Quebec clinical prediction rule for posterior shoulder dislocation. CJEM. 2009;11(6):543-549.',
  ],
};

// -------------------------------------------------------------------
// Pediatric Submersion — Szpilman Severity Classification
// -------------------------------------------------------------------

const PEDS_SUBMERSION_SEVERITY_CALCULATOR: CalculatorDefinition = {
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

    const gradeData: Record<number, { mortality: string; management: string; dispo: string; color: string }> = {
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

const PEDS_DROWNING_PROGNOSIS_CALCULATOR: CalculatorDefinition = {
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

const SUBMERSION_OBSERVATION_CALCULATOR: CalculatorDefinition = {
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

    const met: string[] = [];
    const notMet: string[] = [];

    for (const c of criteria) {
      if (values[c.key] === 1) {
        met.push(c.label);
      } else {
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
// Hemodialysis — Emergent Complications Triage
// -------------------------------------------------------------------

const HD_EMERGENCY_TRIAGE_CALCULATOR: CalculatorDefinition = {
  id: 'hd-emergency-triage',
  title: 'HD Emergency Triage',
  subtitle: 'AEIOU Complications Assessment',
  description: 'Rapid triage tool for hemodialysis patient emergencies using the AEIOU mnemonic: Access, Electrolytes, Infection, Overload, Uremia.',
  fields: [
    {
      name: 'primary',
      label: 'Primary Complaint Category',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Access problem (bleeding, clotted, swelling)', points: 1 },
        { label: 'Electrolyte/Cardiac (weakness, palpitations, arrhythmia)', points: 2 },
        { label: 'Infection (fever, access site redness)', points: 3 },
        { label: 'Overload (SOB, edema, HTN emergency)', points: 4 },
        { label: 'Uremia (AMS, pericarditis, bleeding)', points: 5 },
      ],
    },
    { name: 'missed', label: 'Missed dialysis (>1 session)', type: 'toggle', points: 1, description: 'Increases risk of electrolyte and overload emergencies' },
    { name: 'hypotension', label: 'Hypotensive (SBP <90)', type: 'toggle', points: 2 },
    { name: 'arrhythmia', label: 'ECG abnormality present', type: 'toggle', points: 2, description: 'Peaked T waves, wide QRS, arrhythmia' },
  ],
  results: [],
  thresholdNote: 'Life-threatening complications require emergent dialysis. Call nephrology early.',
  citations: [
    'Daugirdas JT. Handbook of Dialysis. 5th ed. Lippincott Williams & Wilkins; 2015.',
    'Patel N, et al. Dialysis disequilibrium syndrome. Semin Dial. 2008;21(4):493-498.',
  ],
  computeResult: (values) => {
    const primary = values['primary'] || 0;
    const missed = values['missed'] || 0;
    const hypotension = values['hypotension'] || 0;
    const arrhythmia = values['arrhythmia'] || 0;

    if (primary === 0) {
      return {
        value: '—',
        label: 'Select Primary Complaint',
        description: '**AEIOU Mnemonic for HD Emergencies:**\n\n• **A**ccess complications\n• **E**lectrolyte emergencies (K+, Ca++)\n• **I**nfection (line sepsis, endocarditis)\n• **O**verload (pulmonary edema, HTN emergency)\n• **U**remia (encephalopathy, pericarditis)',
        colorVar: '--color-text-secondary',
      };
    }

    const urgencyScore = primary + (missed * 2) + (hypotension * 3) + (arrhythmia * 3);
    let colorVar = '--color-warning';
    let urgency = 'URGENT';

    if (urgencyScore >= 6 || arrhythmia || (primary === 2 && hypotension)) {
      urgency = 'EMERGENT';
      colorVar = '--color-danger';
    }

    const managementByCategory: Record<number, string> = {
      1: `**ACCESS EMERGENCY**\n\n**Bleeding from access:**\n• Direct pressure 15-20 min\n• Do NOT use tourniquet proximal to fistula\n• Avoid excessive compression (thrombosis risk)\n• Suturing rarely needed\n\n**Clotted access:**\n• Time-sensitive — call vascular/IR urgently\n• tPA may be attempted (consult nephrology)\n• DO NOT use for dialysis until declotted\n\n**Steal syndrome:**\n• Pale, cool hand distal to access\n• Pain worse during dialysis\n• Emergent vascular surgery consult if severe`,
      2: `**ELECTROLYTE EMERGENCY — HYPERKALEMIA LIKELY**\n\n**Immediate ECG** — Look for:\n• Peaked T waves (earliest)\n• PR prolongation\n• QRS widening\n• Loss of P waves\n• Sine wave (pre-arrest)\n\n**Management:**\n1. **Cardiac membrane stabilization:**\n   • Calcium gluconate 1-2 g IV (onset 1-3 min)\n   • Repeat if persistent ECG changes\n\n2. **Shift K+ intracellularly:**\n   • Insulin 5 units IV + D50 25g (dialysis-dependent — 5 units, not 10)\n   • Fingerstick glucose at 30 min, 1 h, 2 h, 4 h and 6 h — delayed hypoglycemia is common in ESRD\n   • Albuterol 10-20 mg nebulized\n\n3. **EMERGENT DIALYSIS**\n   • Only definitive treatment in ESRD\n   • Call nephrology STAT\n\n**⚠️ Kayexalate is NOT emergent therapy**`,
      3: `**INFECTION/SEPSIS**\n\n**Catheter-related bloodstream infection:**\n• Blood cultures × 2 (peripheral + catheter)\n• Remove tunneled catheter if: septic shock, persistent bacteremia, metastatic infection\n\n**Empiric antibiotics (IDSA):**\n• Vancomycin 25 mg/kg (dosed after HD) PLUS\n• Cefepime 2g IV or gentamicin\n\n**HD-specific dosing:**\n• Vanc: 25 mg/kg, redose per level\n• Most antibiotics dosed AFTER dialysis\n\n**Consider endocarditis workup:**\n• S. aureus bacteremia → TTE +/- TEE\n• Prolonged bacteremia\n• New murmur`,
      4: `**VOLUME OVERLOAD / PULMONARY EDEMA**\n\n**Severe/Refractory cases:**\n• **EMERGENT DIALYSIS** is definitive\n• Contact nephrology immediately\n\n**Temporizing measures:**\n• High-flow O2 or NIPPV (BiPAP)\n• Nitrates (NTG 400 mcg SL, then drip)\n• Positioning (upright)\n\n**Diuretics?**\n• Generally ineffective in ESRD (no urine output)\n• High-dose furosemide MAY work if residual function\n\n**HTN Emergency:**\n• Nitroprusside or nicardipine drip\n• Target 20-25% MAP reduction in first hour\n• Avoid fluid boluses (worsen overload)`,
      5: `**UREMIC EMERGENCY**\n\n**Uremic encephalopathy:**\n• AMS, asterixis, myoclonus, seizures\n• EMERGENT DIALYSIS indicated\n• Avoid excessive ultrafiltration (DDS risk)\n\n**Uremic pericarditis:**\n• Chest pain, friction rub, ECG changes\n• DO NOT anticoagulate (hemorrhagic effusion risk)\n• Emergent dialysis WITHOUT heparin\n• Echo for tamponade assessment\n\n**Uremic bleeding:**\n• Platelet dysfunction\n• DDAVP 0.3 mcg/kg IV\n• Consider conjugated estrogens for prolonged effect\n• Emergent dialysis`,
    };

    let description = managementByCategory[primary] || '';

    if (missed) {
      description = `**⚠️ MISSED DIALYSIS — Higher risk of electrolyte and volume complications**\n\n${description}`;
    }

    if (hypotension) {
      description += `\n\n**⚠️ HYPOTENSIVE:**\n• Consider sepsis workup\n• Cautious fluid (250 mL bolus, reassess)\n• Pressors if refractory\n• May need dialysis with pressor support`;
    }

    return {
      value: urgency,
      label: ['', 'Access', 'Electrolyte', 'Infection', 'Overload', 'Uremia'][primary] + ' Emergency',
      description,
      colorVar,
    };
  },
};

// -------------------------------------------------------------------
// Hemodialysis — Hyperkalemia Quick Reference
// -------------------------------------------------------------------

const HD_HYPERKALEMIA_CALCULATOR: CalculatorDefinition = {
  id: 'hd-hyperkalemia',
  title: 'HD Hyperkalemia Protocol',
  subtitle: 'Emergent K+ Management in ESRD',
  description: 'Rapid management protocol for hyperkalemia in dialysis patients. Emergent dialysis is definitive therapy.',
  fields: [
    { name: 'k', label: 'Potassium (mEq/L)', type: 'number', valueIsPoints: true, points: 0 },
    { name: 'ecg-changes', label: 'ECG changes present', type: 'toggle', points: 0, description: 'Peaked T waves, wide QRS, arrhythmia' },
    { name: 'symptoms', label: 'Symptomatic (weakness, palpitations)', type: 'toggle', points: 0 },
  ],
  results: [],
  thresholdNote: 'K+ >6.5 or ANY ECG changes = emergent treatment needed. Dialysis is definitive.',
  citations: [
    'Clase CM, et al. Potassium homeostasis and management of dyskalemia in kidney diseases. Kidney Int. 2020;97(1):42-61.',
    'Daugirdas JT. Handbook of Dialysis. 5th ed. 2015.',
  ],
  computeResult: (values) => {
    const k = values['k'] || 0;
    const ecgChanges = values['ecg-changes'] || 0;
    const symptoms = values['symptoms'] || 0;

    if (k === 0) {
      return {
        value: '—',
        label: 'Enter Potassium Level',
        description: 'Enter serum potassium to generate treatment protocol.',
        colorVar: '--color-text-secondary',
      };
    }

    let severity = 'MILD';
    let colorVar = '--color-primary';
    let protocol = '';

    if (k >= 6.5 || ecgChanges) {
      severity = 'SEVERE';
      colorVar = '--color-danger';
      protocol = `**🚨 SEVERE HYPERKALEMIA (K+ ${k} mEq/L)**\n\n`;
      protocol += `**1. CARDIAC PROTECTION (Immediate):**\n`;
      protocol += `• Calcium gluconate 1-2 g IV over 2-3 min\n`;
      protocol += `• Onset: 1-3 minutes, duration 30-60 min\n`;
      protocol += `• May repeat if persistent ECG changes\n\n`;
      protocol += `**2. SHIFT K+ INTRACELLULARLY:**\n`;
      protocol += `• Regular insulin 5 units IV + D50 25g\n`;
      protocol += `  (5 units — dialysis-dependent; 10 units only with normal renal function AND adequate glucose)\n`;
      protocol += `  (Onset 15-30 min, duration 4-6 hr)\n`;
      protocol += `• Fingerstick glucose at 30, 60, 120 and 240 min\n`;
      protocol += `• Albuterol 10-20 mg nebulized\n`;
      protocol += `  (Onset 30 min, duration 2 hr)\n\n`;
      protocol += `**3. EMERGENT DIALYSIS:**\n`;
      protocol += `• Call nephrology STAT\n`;
      protocol += `• Only definitive treatment in ESRD\n`;
      protocol += `• Removes 25-50 mEq K+/hour\n\n`;
      protocol += `**⚠️ NOT EMERGENT (adjuncts only):**\n`;
      protocol += `• Kayexalate — hours to work, avoid in bowel disease\n`;
      protocol += `• Patiromer/SZC — not for acute use`;
    } else if (k >= 6.0 || symptoms) {
      severity = 'MODERATE';
      colorVar = '--color-warning';
      protocol = `**⚠️ MODERATE HYPERKALEMIA (K+ ${k} mEq/L)**\n\n`;
      protocol += `**1. CONTINUOUS CARDIAC MONITORING**\n\n`;
      protocol += `**2. SHIFT THERAPY:**\n`;
      protocol += `• Regular insulin 5 units IV + D50 25g\n`;
      protocol += `  (5 units — dialysis-dependent; 10 units only with normal renal function AND adequate glucose)\n`;
      protocol += `• Fingerstick glucose at 30, 60, 120 and 240 min\n`;
      protocol += `• Albuterol 10-20 mg nebulized (additive)\n\n`;
      protocol += `**3. CONTACT NEPHROLOGY:**\n`;
      protocol += `• Arrange urgent dialysis\n`;
      protocol += `• May need same-day HD\n\n`;
      protocol += `**Consider calcium gluconate if:**\n`;
      protocol += `• ECG changes develop\n`;
      protocol += `• Rapid rise expected\n`;
      protocol += `• Significant symptoms`;
    } else {
      protocol = `**K+ ${k} mEq/L — Close Monitoring**\n\n`;
      protocol += `• Continuous cardiac monitoring\n`;
      protocol += `• Repeat K+ in 2-4 hours\n`;
      protocol += `• Diet review with patient\n`;
      protocol += `• Schedule urgent dialysis if rising\n`;
      protocol += `• Contact nephrology for HD timing`;
    }

    return {
      value: `K+ ${k}`,
      label: severity,
      description: protocol,
      colorVar,
    };
  },
};

// -------------------------------------------------------------------
// Hemodialysis — Access Emergencies
// -------------------------------------------------------------------

const HD_ACCESS_EMERGENCY_CALCULATOR: CalculatorDefinition = {
  id: 'hd-access-emergency',
  title: 'HD Access Emergencies',
  subtitle: 'Fistula/Graft/Catheter Complications',
  description: 'Management of hemodialysis access complications including bleeding, thrombosis, and infection.',
  fields: [
    {
      name: 'access-type',
      label: 'Access Type',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'AV Fistula (AVF)', points: 1 },
        { label: 'AV Graft (AVG)', points: 2 },
        { label: 'Tunneled catheter (Permacath)', points: 3 },
        { label: 'Non-tunneled catheter (temp)', points: 4 },
      ],
    },
    {
      name: 'problem',
      label: 'Problem Type',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Bleeding from access site', points: 1 },
        { label: 'Suspected thrombosis (no thrill)', points: 2 },
        { label: 'Infection signs (redness, warmth, pus)', points: 3 },
        { label: 'Arm swelling/steal syndrome', points: 4 },
      ],
    },
    { name: 'hemo-unstable', label: 'Hemodynamically unstable', type: 'toggle', points: 5 },
    { name: 'fever', label: 'Fever present (temp >38°C)', type: 'toggle', points: 2 },
  ],
  results: [],
  thresholdNote: 'Access is lifeline — preserve if possible. Vascular surgery and nephrology consultation often needed.',
  citations: [
    'KDOQI Clinical Practice Guidelines for Vascular Access. Am J Kidney Dis. 2019.',
    'Lok CE, et al. Clinical practice guideline for vascular access. Am J Kidney Dis. 2020;75(4 Suppl 2):S1-S164.',
  ],
  computeResult: (values) => {
    const accessType = values['access-type'] || 0;
    const problem = values['problem'] || 0;
    const unstable = values['hemo-unstable'] || 0;
    const fever = values['fever'] || 0;

    if (accessType === 0 || problem === 0) {
      return {
        value: '—',
        label: 'Select Access Type and Problem',
        description: 'Choose access type and problem to see management guidance.',
        colorVar: '--color-text-secondary',
      };
    }

    let management = '';
    let colorVar = '--color-warning';
    let label = '';

    // Bleeding
    if (problem === 1) {
      label = 'ACCESS BLEEDING';
      management = `**BLEEDING FROM ${['', 'AVF', 'AVG', 'TUNNELED CATHETER', 'TEMP CATHETER'][accessType]}**\n\n`;
      management += `**Immediate management:**\n`;
      management += `• Direct pressure 15-20 minutes\n`;
      management += `• Elevate extremity\n`;
      management += `• **Do NOT tourniquet proximal to fistula**\n`;
      management += `• Avoid excessive compression (thrombosis risk)\n\n`;

      if (unstable) {
        colorVar = '--color-danger';
        management += `**⚠️ HEMODYNAMICALLY UNSTABLE:**\n`;
        management += `• Large bore IV in contralateral arm\n`;
        management += `• Crossmatch, transfuse PRN\n`;
        management += `• Vascular surgery STAT\n`;
        management += `• Consider interventional radiology\n\n`;
      }

      management += `**If bleeding controlled:**\n`;
      management += `• Observe 30-60 min\n`;
      management += `• Review anticoagulation status\n`;
      management += `• Contact HD unit for follow-up\n\n`;
      management += `**If rebleeding:**\n`;
      management += `• Suturing rarely helpful (may damage access)\n`;
      management += `• Vascular surgery consultation`;
    }

    // Thrombosis
    if (problem === 2) {
      label = 'ACCESS THROMBOSIS';
      colorVar = '--color-warning';
      management = `**THROMBOSED ${['', 'AVF', 'AVG', 'CATHETER', 'CATHETER'][accessType]}**\n\n`;
      management += `**Assessment:**\n`;
      management += `• No thrill or bruit = likely thrombosed\n`;
      management += `• Document when last worked\n`;
      management += `• Assess for backup access options\n\n`;
      management += `**Time-sensitive!** Best outcomes within 24-48 hours\n\n`;

      if (accessType <= 2) { // AVF or AVG
        management += `**Management:**\n`;
        management += `• Vascular surgery or IR consultation\n`;
        management += `• Thrombectomy/thrombolysis options\n`;
        management += `• May need temporary catheter for HD\n\n`;
      } else { // Catheter
        management += `**Catheter-specific:**\n`;
        management += `• tPA lock (2 mg in each lumen × 30-120 min)\n`;
        management += `• Consult nephrology for protocol\n`;
        management += `• May need catheter exchange\n\n`;
      }
      management += `**Contact nephrology for urgent HD arrangements**`;
    }

    // Infection
    if (problem === 3) {
      label = 'ACCESS INFECTION';
      colorVar = fever ? '--color-danger' : '--color-warning';
      management = `**INFECTED ${['', 'AVF', 'AVG', 'TUNNELED CATHETER', 'TEMP CATHETER'][accessType]}**\n\n`;

      if (accessType >= 3) { // Catheter
        management += `**Catheter infection protocol:**\n`;
        management += `• Blood cultures × 2 (peripheral + through catheter)\n`;
        management += `• Start empiric antibiotics:\n`;
        management += `  — Vancomycin 25 mg/kg (dose after HD)\n`;
        management += `  — + Cefepime 2g or gentamicin\n\n`;
        management += `**Remove catheter if:**\n`;
        management += `• Septic shock\n`;
        management += `• Tunnel infection (erythema along tract)\n`;
        management += `• Persistent bacteremia >72h on antibiotics\n`;
        management += `• Metastatic infection (endocarditis, osteomyelitis)\n`;
        management += `• S. aureus or fungemia\n\n`;
      } else { // AVF/AVG
        management += `**AVF/AVG infection:**\n`;
        management += `• Blood cultures × 2 (peripheral)\n`;
        management += `• Empiric antibiotics (vancomycin + coverage)\n`;
        management += `• DO NOT cannulate infected access\n`;
        management += `• Vascular surgery consult\n`;
        management += `• May need temporary catheter\n\n`;
      }
      management += `**Consider endocarditis workup:**\n`;
      management += `• S. aureus bacteremia → TTE +/- TEE\n`;
      management += `• Duration based on infection site`;
    }

    // Swelling/Steal
    if (problem === 4) {
      label = 'STEAL SYNDROME/SWELLING';
      management = `**${accessType <= 2 ? 'ACCESS-RELATED ISCHEMIA' : 'CENTRAL VENOUS STENOSIS'}**\n\n`;

      if (accessType <= 2) {
        management += `**Steal syndrome signs:**\n`;
        management += `• Pale, cool hand distal to access\n`;
        management += `• Pain, paresthesias, weakness\n`;
        management += `• Symptoms worse DURING dialysis\n`;
        management += `• Diminished pulses distally\n\n`;
        management += `**Severity grading:**\n`;
        management += `• Mild: Cool hand, no rest pain → monitor\n`;
        management += `• Moderate: Rest pain → urgent vascular\n`;
        management += `• Severe: Tissue loss → emergent vascular\n\n`;
        colorVar = '--color-warning';
      } else {
        management += `**Central venous stenosis signs:**\n`;
        management += `• Unilateral arm/facial swelling\n`;
        management += `• Collateral veins visible on chest\n`;
        management += `• Usually related to prior catheter\n\n`;
      }
      management += `**Vascular surgery/IR consultation needed**`;
    }

    return {
      value: problem === 1 ? 'BLEEDING' : (problem === 2 ? 'CLOTTED' : (problem === 3 ? 'INFECTED' : 'ISCHEMIC')),
      label,
      description: management,
      colorVar,
    };
  },
};

// -------------------------------------------------------------------
// Hemodialysis — Dialysis Disequilibrium Prevention
// -------------------------------------------------------------------

const HD_DDS_PREVENTION_CALCULATOR: CalculatorDefinition = {
  id: 'hd-dds-prevention',
  title: 'Dialysis Disequilibrium',
  subtitle: 'DDS Risk & Prevention',
  description: 'Dialysis disequilibrium syndrome (DDS) risk assessment and prevention strategies. More common with first dialysis or after prolonged interruption.',
  fields: [
    { name: 'first-hd', label: 'First ever dialysis session', type: 'toggle', points: 3 },
    { name: 'missed', label: 'Missed >1 week of dialysis', type: 'toggle', points: 2 },
    { name: 'bun', label: 'BUN > 150 mg/dL', type: 'toggle', points: 2 },
    { name: 'elderly', label: 'Age > 65', type: 'toggle', points: 1 },
    { name: 'neuro', label: 'Pre-existing neurologic disease', type: 'toggle', points: 1, description: 'Stroke, TBI, seizure disorder' },
    { name: 'pediatric', label: 'Pediatric patient', type: 'toggle', points: 2 },
    { name: 'hyponatremia', label: 'Severe hyponatremia', type: 'toggle', points: 1 },
  ],
  results: [
    { min: -Infinity, max: 2, label: 'Low Risk', risk: 'Standard HD protocol', mortality: 'DDS unlikely', colorVar: '--color-primary' },
    { min: 2, max: 4, label: 'Moderate Risk', risk: 'Modified HD parameters', mortality: 'DDS precautions indicated', colorVar: '--color-warning' },
    { min: 4, max: Infinity, label: 'High Risk', risk: 'Aggressive DDS prevention', mortality: 'Slow, gentle dialysis required', colorVar: '--color-danger' },
  ],
  thresholdNote: 'DDS: Cerebral edema from rapid urea clearance. Presents as headache → N/V → confusion → seizures → coma.',
  citations: [
    'Patel N, et al. Dialysis disequilibrium syndrome: a narrative review. Semin Dial. 2008;21(4):493-498.',
    'Arieff AI. Dialysis disequilibrium syndrome: current concepts. Kidney Int. 1994;45(3):629-635.',
  ],
  computeResult: (values) => {
    const score = (values['first-hd'] || 0) * 3 +
                  (values['missed'] || 0) * 2 +
                  (values['bun'] || 0) * 2 +
                  (values['elderly'] || 0) +
                  (values['neuro'] || 0) +
                  (values['pediatric'] || 0) * 2 +
                  (values['hyponatremia'] || 0);

    if (score === 0) {
      return {
        value: '—',
        label: 'Select Risk Factors',
        description: 'Check applicable risk factors to assess DDS risk and get prevention protocol.',
        colorVar: '--color-text-secondary',
      };
    }

    let risk = 'LOW';
    let colorVar = '--color-primary';
    let prevention = '';

    if (score >= 4) {
      risk = 'HIGH';
      colorVar = '--color-danger';
      prevention = `**🚨 HIGH DDS RISK — Aggressive Prevention Required**\n\n`;
      prevention += `**Modified HD parameters:**\n`;
      prevention += `• Short initial session: 2 hours max\n`;
      prevention += `• Low blood flow: 150-200 mL/min\n`;
      prevention += `• Low dialysate flow: 300 mL/min\n`;
      prevention += `• Target BUN reduction: <40% first session\n`;
      prevention += `• Small dialyzer surface area\n\n`;
      prevention += `**Osmotic agents:**\n`;
      prevention += `• Mannitol 0.5-1 g/kg IV during HD\n`;
      prevention += `• OR hypertonic saline (3%) PRN\n\n`;
      prevention += `**Monitoring:**\n`;
      prevention += `• Neuro checks q15-30 min\n`;
      prevention += `• Stop HD if: headache, N/V, confusion, seizure\n`;
      prevention += `• Daily sessions with gradual intensification`;
    } else if (score >= 2) {
      risk = 'MODERATE';
      colorVar = '--color-warning';
      prevention = `**⚠️ MODERATE DDS RISK — Precautions Indicated**\n\n`;
      prevention += `**Modified HD parameters:**\n`;
      prevention += `• Shorter session: 2-3 hours\n`;
      prevention += `• Reduced blood flow: 200-250 mL/min\n`;
      prevention += `• Target BUN reduction: 30-40%\n\n`;
      prevention += `**Monitoring:**\n`;
      prevention += `• Neuro checks during HD\n`;
      prevention += `• Have mannitol available\n`;
      prevention += `• Consider daily sessions initially`;
    } else {
      prevention = `**LOW DDS RISK**\n\n`;
      prevention += `• Standard HD parameters appropriate\n`;
      prevention += `• Routine monitoring sufficient\n`;
      prevention += `• Watch for symptoms (headache, N/V) and respond promptly`;
    }

    prevention += `\n\n**DDS Symptoms (escalating):**\n`;
    prevention += `• Headache, nausea, restlessness\n`;
    prevention += `• Vomiting, disorientation\n`;
    prevention += `• Muscle twitching, seizures\n`;
    prevention += `• Coma\n\n`;
    prevention += `**If DDS develops:** Stop HD immediately, supportive care, mannitol`;

    return {
      value: risk,
      label: `DDS Risk: ${risk}`,
      description: prevention,
      colorVar,
    };
  },
};

// -------------------------------------------------------------------
// Button Battery Risk Stratification Calculator
// -------------------------------------------------------------------

const BATTERY_RISK_STRATIFICATION_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
    // location: 10=esophageal, 3=gastric, 1=distal
    // size: 5=≥20mm, 3=15-19mm, 1=12-14mm, 0=<12mm
    // age: 3=<6y, 1=6-11y, 0=≥12y
    const location = values['location'] as number;
    const size = values['size'] as number;
    const age = values['age'] as number;
    const symptomatic = values['symptomatic'] ? 5 : 0;
    const magnet = values['magnet'] ? 5 : 0;

    const score = location + size + age + symptomatic + magnet;

    let risk: string;
    let action: string;
    let colorVar: string;

    if (location === 10) { // Esophageal - ALWAYS emergent
      risk = 'EMERGENT';
      action = `**ESOPHAGEAL BATTERY — TIME CRITICAL**

• Administer honey (if ≥12mo) or sucralfate every 10 min
• EMERGENT endoscopic removal (target <2 hours)
• NPO, IV access
• Call GI/ENT STAT
• Battery hotline: **1-800-498-8666**`;
      colorVar = '--color-danger';
    } else if (score >= 8) {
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
    } else if (score >= 3) {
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
    } else {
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

const NAT_TEN4_FACESP_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
    let count = 0;
    const findings: string[] = [];

    if (values['torso']) { count++; findings.push('Torso bruising'); }
    if (values['ear']) { count++; findings.push('Ear bruising'); }
    if (values['neck']) { count++; findings.push('Neck bruising'); }
    if (values['age4mo']) { count++; findings.push('Bruise in infant ≤4.99 months'); }
    if (values['frenulum']) { count++; findings.push('Frenulum tear'); }
    if (values['jaw']) { count++; findings.push('Angle of jaw bruising'); }
    if (values['cheek']) { count++; findings.push('Cheek bruising'); }
    if (values['eyelid']) { count++; findings.push('Eyelid/periorbital bruising'); }
    if (values['subconj']) { count++; findings.push('Subconjunctival hemorrhage'); }
    if (values['patterned']) { count++; findings.push('Patterned bruising'); }

    let result: string;
    let label: string;
    let colorVar: string;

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
    } else {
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

// =====================================================================
// LUMBAR PUNCTURE CALCULATORS
// =====================================================================

const LP_LAB_INTERPRETER_CALCULATOR: CalculatorDefinition = {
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

const LP_CT_CRITERIA_CALCULATOR: CalculatorDefinition = {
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
    const total = Object.values(values).reduce((sum: number, v) => sum + (Number(v) || 0), 0);

    if (total === 0) {
      return {
        value: 'LP OK',
        label: 'CT NOT Required Before LP',
        description: '**No high-risk criteria present**\n\n**Safe to proceed directly to LP without CT head**\n\nHasbun et al. (NEJM 2001) found that absence of ALL criteria had a 97% negative predictive value for abnormal CT.\n\n**Proceed to LP:**\n• Position patient (lateral decubitus preferred)\n• Sterile prep and drape\n• Use atraumatic (pencil-point) needle\n• Measure opening pressure\n\n**Remember:**\n• If meningitis suspected, give empiric antibiotics NOW (before LP)\n• Door-to-antibiotic <60 minutes reduces mortality',
        colorVar: '--color-primary',
      };
    }

    const criteria: string[] = [];
    if (values['age60']) criteria.push('Age >60');
    if (values['immunocomp']) criteria.push('Immunocompromised');
    if (values['cns_history']) criteria.push('CNS disease history');
    if (values['seizure']) criteria.push('New-onset seizure');
    if (values['ams']) criteria.push('Altered mental status');
    if (values['focal']) criteria.push('Focal neurological deficit');
    if (values['papilledema']) criteria.push('Papilledema');

    return {
      value: 'CT FIRST',
      label: 'CT Required Before LP',
      description: `**CT head is indicated BEFORE LP**\n\n**Criteria present:** ${criteria.join(', ')}\n\n⚠️ **CRITICAL ORDER OF OPERATIONS:**\n1. Blood cultures × 2 NOW\n2. **Empiric antibiotics NOW** (do NOT wait for CT!)\n3. CT head\n4. LP (if CT safe)\n5. Adjust antibiotics based on CSF\n\n**Empiric Antibiotics (give BEFORE CT):**\n• **Ceftriaxone** 2g IV + **Vancomycin** 15-20 mg/kg IV\n• **Dexamethasone** 0.15 mg/kg IV (before or with abx)\n• Add **Ampicillin** 2g IV if age >50 or immunocompromised\n\n**If CT shows mass effect or obstruction:**\n• Do NOT perform LP\n• Neurosurgery consult\n• Continue empiric treatment\n\n**Door-to-antibiotic time matters** — do NOT delay for CT!`,
      colorVar: '--color-warning',
    };
  },
};

const LP_OP_INTERPRETER_CALCULATOR: CalculatorDefinition = {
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

    const contextNotes: string[] = [];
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

const BH_INDICATION_CHECK_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

const BH_SIDE_SELECTOR_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

const BH_LANDMARK_GUIDE_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

const BH_PROCEDURE_CHECKLIST_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

// =====================================================================
// CERVICAL SPINE INJURY CALCULATORS
// =====================================================================

const CSPINE_CCR_CALCULATOR: CalculatorDefinition = {
  id: 'cspine-ccr',
  title: 'Canadian C-Spine Rule',
  subtitle: 'Clinical clearance decision',
  description: 'The Canadian C-Spine Rule (CCR) determines whether cervical spine imaging is required. Sensitivity 99-100%, more sensitive than NEXUS.',
  fields: [
    {
      name: 'high-risk',
      label: 'Any HIGH-RISK factor?',
      type: 'select',
      points: 0,
      description: 'Age ≥65, dangerous mechanism, paresthesias',
      selectOptions: [
        { label: 'No high-risk factors', points: 0 },
        { label: 'Yes — age ≥65 years', points: 1 },
        { label: 'Yes — dangerous mechanism', points: 1 },
        { label: 'Yes — paresthesias in extremities', points: 1 },
      ],
    },
    {
      name: 'low-risk',
      label: 'Any LOW-RISK factor allowing ROM assessment?',
      type: 'select',
      points: 0,
      description: 'Simple rear-end MVC, sitting in ED, ambulatory, delayed pain onset, no midline tenderness',
      selectOptions: [
        { label: 'No — no low-risk factors', points: 0 },
        { label: 'Yes — low-risk factor present', points: 1 },
      ],
    },
    {
      name: 'rom',
      label: 'Can actively rotate neck 45° L and R?',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Not assessed', points: 0 },
        { label: 'Yes — full ROM 45° both directions', points: 1 },
        { label: 'No — unable to rotate 45°', points: 2 },
      ],
    },
  ],
  results: [],
  thresholdNote: 'CCR sensitivity 99-100% — preferred over NEXUS. CCR includes mechanism and works in intoxicated alert patients.',
  citations: [
    'Stiell IG, et al. JAMA. 2001;286(15):1841-8.',
    'Stiell IG, et al. NEJM. 2003;349(26):2510-8.',
  ],
  computeResult: (values: Record<string, number>) => {
    const highRisk = values['high-risk'] || 0;
    const lowRisk = values['low-risk'] || 0;
    const rom = values['rom'] || 0;

    if (highRisk >= 1) {
      return {
        value: 'IMAGE',
        label: 'HIGH-RISK — Imaging required',
        description: '**Imaging Required**\n\nHigh-risk factor present:\n• Age ≥65 years, OR\n• Dangerous mechanism, OR\n• Paresthesias in extremities\n\n→ **Order CT C-spine** (occiput to T1)',
        colorVar: '--color-danger',
      };
    }

    if (lowRisk === 0) {
      return {
        value: 'IMAGE',
        label: 'No low-risk factors — Imaging required',
        description: '**Imaging Required**\n\nNo low-risk factors present to allow clinical clearance.\n\n→ **Order CT C-spine**',
        colorVar: '--color-warning',
      };
    }

    // Low-risk present, check ROM
    if (rom === 0) {
      return {
        value: 'ROM',
        label: 'Assess range of motion',
        description: '**Low-risk factors present**\n\nPatient can attempt active ROM:\n• Actively rotate neck 45° LEFT\n• Actively rotate neck 45° RIGHT\n\n⚠️ Patient must perform this actively.',
        colorVar: '--color-primary',
      };
    }

    if (rom === 1) {
      return {
        value: 'CLEAR',
        label: 'CLEARED — No imaging required',
        description: '**C-Spine Clinically Cleared**\n\n✅ No high-risk factors\n✅ Low-risk factor present\n✅ Full active ROM\n\n→ Remove collar\n→ Discharge with precautions',
        colorVar: '--color-success',
      };
    }

    return {
      value: 'IMAGE',
      label: 'Unable to rotate — Imaging required',
      description: '**Imaging Required**\n\nUnable to actively rotate neck 45° in both directions.\n\n→ **Order CT C-spine**',
      colorVar: '--color-warning',
    };
  },
};

const CSPINE_NEXUS_CALCULATOR: CalculatorDefinition = {
  id: 'cspine-nexus',
  title: 'NEXUS Criteria',
  subtitle: 'C-spine clinical clearance',
  description: 'NEXUS Low-Risk Criteria for cervical spine clearance. ALL 5 criteria must be met to clear clinically. Sensitivity 90.7% vs 99.4% for CCR in the head-to-head study (Stiell 2003).',
  fields: [
    {
      name: 'tenderness',
      label: 'Midline cervical tenderness?',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'No midline tenderness', points: 0 },
        { label: 'Yes — midline tenderness present', points: 1 },
      ],
    },
    {
      name: 'neuro',
      label: 'Focal neurologic deficit?',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'No focal deficit', points: 0 },
        { label: 'Yes — focal deficit present', points: 1 },
      ],
    },
    {
      name: 'alertness',
      label: 'Altered alertness?',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Normal alertness', points: 0 },
        { label: 'Yes — altered alertness', points: 1 },
      ],
    },
    {
      name: 'intoxication',
      label: 'Intoxication?',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Not intoxicated', points: 0 },
        { label: 'Yes — intoxicated', points: 1 },
      ],
    },
    {
      name: 'distraction',
      label: 'Painful distracting injury?',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'No distracting injury', points: 0 },
        { label: 'Yes — painful distracting injury', points: 1 },
      ],
    },
  ],
  results: [],
  thresholdNote: 'All 5 criteria must be met (score = 0) to clear clinically. NEXUS sensitivity 90.7% vs 99.4% for CCR in the head-to-head study (Stiell 2003) — consider CCR for higher sensitivity.',
  citations: [
    'Hoffman JR, et al. NEJM. 2000;343(2):94-9.',
    'Stiell IG, et al. The Canadian C-spine rule versus the NEXUS low-risk criteria in patients with trauma. N Engl J Med. 2003;349(26):2510-8.',
  ],
  computeResult: (values: Record<string, number>) => {
    const score = Object.values(values).reduce((sum, v) => sum + (v || 0), 0);

    if (score === 0) {
      return {
        value: 'CLEAR',
        label: 'All criteria met — Clinical clearance',
        description: '**C-Spine Clinically Cleared by NEXUS**\n\n✅ No midline tenderness\n✅ No focal neurologic deficit\n✅ Normal alertness\n✅ Not intoxicated\n✅ No distracting injury\n\n→ Remove collar\n→ Discharge with precautions\n\n⚠️ Note: NEXUS sensitivity 94% — less sensitive than CCR (99%)',
        colorVar: '--color-success',
      };
    }

    return {
      value: 'IMAGE',
      label: `${score} criterion/criteria not met — Imaging required`,
      description: '**Imaging Required**\n\nOne or more NEXUS criteria not met.\n\n→ **Order CT C-spine** (occiput to T1)',
      colorVar: '--color-warning',
    };
  },
};

const CSPINE_SLIC_CALCULATOR: CalculatorDefinition = {
  id: 'cspine-slic',
  title: 'SLIC Score',
  subtitle: 'Subaxial Injury Classification',
  description: 'Subaxial Cervical Spine Injury Classification (SLIC) score guides surgical vs conservative management for C3-C7 injuries.',
  fields: [
    {
      name: 'morphology',
      label: 'Injury morphology',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'No abnormality', points: 0 },
        { label: 'Compression fracture', points: 1 },
        { label: 'Burst fracture', points: 2 },
        { label: 'Distraction', points: 3 },
        { label: 'Rotation/Translation', points: 4 },
      ],
    },
    {
      name: 'dlc',
      label: 'Disco-ligamentous complex (DLC)',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Intact', points: 0 },
        { label: 'Indeterminate', points: 1 },
        { label: 'Disrupted', points: 2 },
      ],
    },
    {
      name: 'neuro',
      label: 'Neurologic status',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Intact', points: 0 },
        { label: 'Root injury', points: 1 },
        { label: 'Complete cord injury', points: 2 },
        { label: 'Incomplete cord injury', points: 3 },
      ],
    },
    {
      name: 'compression',
      label: 'Continuous cord compression?',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'No', points: 0 },
        { label: 'Yes — with neuro deficit', points: 1 },
      ],
    },
  ],
  results: [],
  thresholdNote: 'Score 1-3: Conservative. Score 4: Surgeon discretion. Score ≥5: Surgical.',
  citations: [
    'Vaccaro AR, et al. Spine. 2007;32(21):2365-74.',
  ],
  computeResult: (values: Record<string, number>) => {
    const score = Object.values(values).reduce((sum, v) => sum + (v || 0), 0);

    if (score >= 5) {
      return {
        value: score.toString(),
        label: 'SLIC ≥5 — Surgical stabilization',
        description: `**SLIC Score: ${score}**\n\n🔴 **Surgical stabilization recommended**\n\n→ Consult spine surgery urgently\n→ Maintain collar immobilization\n→ Monitor neuro status closely`,
        colorVar: '--color-danger',
      };
    }
    if (score === 4) {
      return {
        value: score.toString(),
        label: 'SLIC 4 — Surgeon discretion',
        description: `**SLIC Score: ${score}**\n\n⚠️ **Management at surgeon discretion**\n\nConsider:\n• Patient factors (age, comorbidities)\n• Specific injury pattern\n• MRI findings\n\n→ Consult spine surgery`,
        colorVar: '--color-warning',
      };
    }
    return {
      value: score.toString(),
      label: 'SLIC 1-3 — Conservative management',
      description: `**SLIC Score: ${score}**\n\n✅ **Conservative management appropriate**\n\n→ Rigid cervical collar\n→ Follow-up imaging\n→ Spine surgery follow-up`,
      colorVar: '--color-primary',
    };
  },
};

const CSPINE_ODONTOID_CALCULATOR: CalculatorDefinition = {
  id: 'cspine-odontoid-class',
  title: 'Odontoid Classification',
  subtitle: 'Anderson-D\'Alonzo types',
  description: 'Classification and management of odontoid (dens) fractures based on Anderson-D\'Alonzo system.',
  fields: [
    {
      name: 'type',
      label: 'Fracture type',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Type I — tip avulsion', points: 1 },
        { label: 'Type II — base of dens', points: 2 },
        { label: 'Type IIA — comminuted base', points: 3 },
        { label: 'Type III — extends into C2 body', points: 4 },
      ],
    },
    {
      name: 'displacement',
      label: 'Displacement (Type II)',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Not applicable / minimal', points: 0 },
        { label: '<5mm displacement', points: 0 },
        { label: '≥5mm displacement', points: 1 },
      ],
    },
    {
      name: 'age',
      label: 'Patient age',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: '<65 years', points: 0 },
        { label: '≥65 years', points: 1 },
      ],
    },
  ],
  results: [],
  thresholdNote: 'Type II is most common and has highest nonunion rate. Elderly patients have worse outcomes.',
  citations: [
    'Anderson LD, D\'Alonzo RT. J Bone Joint Surg Am. 1974;56(8):1663-74.',
  ],
  computeResult: (values: Record<string, number>) => {
    const type = values['type'] || 0;
    const displacement = values['displacement'] || 0;
    const age = values['age'] || 0;

    if (type === 1) {
      return {
        value: 'TYPE I',
        label: 'Type I — Tip avulsion — Usually stable',
        description: '**Type I Odontoid Fracture**\n\nAvulsion fracture above the transverse ligament.\n\n**Treatment:**\nRigid cervical collar\n\n**Prognosis:**\nGenerally stable, good healing',
        colorVar: '--color-primary',
      };
    }
    if (type === 2) {
      let rec = '**Type II Odontoid Fracture**\n\nFracture through the base of the dens.\n\n**Most common type — highest nonunion rate**\n\n';
      if (displacement === 1 || age === 1) {
        rec += '**Surgical fixation recommended:**\n';
        if (displacement === 1) rec += '• Displacement ≥5mm\n';
        if (age === 1) rec += '• Age ≥65 (22% mortality at 2 years in elderly)\n';
        return {
          value: 'TYPE II',
          label: 'Type II — Surgery likely indicated',
          description: rec + '\n**Options:**\n• Anterior odontoid screw\n• Posterior C1-C2 fusion',
          colorVar: '--color-danger',
        };
      }
      return {
        value: 'TYPE II',
        label: 'Type II — Non-displaced — Collar or halo',
        description: rec + '**Treatment Options:**\n• Rigid collar 8-12 weeks\n• Halo immobilization\n\n**Surgery if:**\n• Displacement >5mm\n• Angulation >10°\n• Gap >2mm\n• Nonunion',
        colorVar: '--color-warning',
      };
    }
    if (type === 3) {
      return {
        value: 'TYPE IIA',
        label: 'Type IIA — Comminuted — Usually surgical',
        description: '**Type IIA Odontoid Fracture**\n\nComminuted fracture at base of dens.\n\n**Treatment:**\nUsually requires surgical fixation due to instability and comminution.',
        colorVar: '--color-danger',
      };
    }
    if (type === 4) {
      return {
        value: 'TYPE III',
        label: 'Type III — Into C2 body — Usually stable',
        description: '**Type III Odontoid Fracture**\n\nFracture extends into C2 vertebral body.\n\n**Treatment:**\nUsually rigid collar — larger cancellous surface heals well\n\n**Surgery if:**\n• Significant displacement\n• Nonunion',
        colorVar: '--color-primary',
      };
    }

    return {
      value: '--',
      label: 'Select fracture type',
      description: 'Choose the fracture type for management guidance.',
      colorVar: '--color-text-muted',
    };
  },
};

const CSPINE_HANGMAN_CALCULATOR: CalculatorDefinition = {
  id: 'cspine-hangman-class',
  title: 'Hangman\'s Classification',
  subtitle: 'Levine-Edwards types',
  description: 'Classification and management of Hangman\'s fractures (C2 pars interarticularis) based on Levine-Edwards system.',
  fields: [
    {
      name: 'type',
      label: 'Fracture type',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Type I — <3mm subluxation, intact disc', points: 1 },
        { label: 'Type II — >4mm subluxation, disc disruption', points: 2 },
        { label: 'Type IIa — Flexion injury, angulation', points: 3 },
        { label: 'Type III — Bilateral facet dislocation', points: 4 },
      ],
    },
  ],
  results: [],
  thresholdNote: '⚠️ Type IIa: NO TRACTION — flexion injury worsens with distraction',
  citations: [
    'Levine AM, Edwards CC. J Bone Joint Surg Am. 1985;67(2):217-26.',
  ],
  computeResult: (values: Record<string, number>) => {
    const type = values['type'] || 0;

    if (type === 1) {
      return {
        value: 'TYPE I',
        label: 'Type I — Rigid collar 6-12 weeks',
        description: '**Type I Hangman\'s Fracture**\n\n<3mm subluxation, intact C2-C3 disc.\n\n**Treatment:**\nRigid cervical collar 6-12 weeks\n\n**Prognosis:**\n90% fusion rate with conservative treatment',
        colorVar: '--color-primary',
      };
    }
    if (type === 2) {
      return {
        value: 'TYPE II',
        label: 'Type II — Traction reduction, halo vs surgery',
        description: '**Type II Hangman\'s Fracture**\n\n>4mm subluxation, >11° angulation, disc disruption.\n\n**Treatment:**\n1. Cervical traction for reduction\n2. Halo immobilization, OR\n3. Surgical fixation\n\n**Prognosis:**\nGood with appropriate treatment',
        colorVar: '--color-warning',
      };
    }
    if (type === 3) {
      return {
        value: 'TYPE IIa',
        label: 'TYPE IIa — ⚠️ NO TRACTION',
        description: '**Type IIa Hangman\'s Fracture**\n\nMinimal translation, significant angulation, FLEXION injury.\n\n🔴 **DO NOT APPLY TRACTION**\n\nThis is a flexion injury — traction will worsen displacement!\n\n**Treatment:**\nHalo immobilization (not traction)',
        colorVar: '--color-danger',
      };
    }
    if (type === 4) {
      return {
        value: 'TYPE III',
        label: 'Type III — Surgical fixation required',
        description: '**Type III Hangman\'s Fracture**\n\nBilateral facet dislocation with C2-C3.\n\n**Treatment:**\nSurgical fixation required\n\nHighly unstable injury pattern.',
        colorVar: '--color-danger',
      };
    }

    return {
      value: '--',
      label: 'Select fracture type',
      description: 'Choose the fracture type for management guidance.',
      colorVar: '--color-text-muted',
    };
  },
};

// =====================================================================
// WRIST INJURY CALCULATORS
// =====================================================================

const WRIST_REDUCTION_CALC: CalculatorDefinition = {
  id: 'wrist-reduction-check',
  title: 'Post-Reduction Check',
  subtitle: 'Distal radius reduction adequacy',
  description: 'Assess whether distal radius post-reduction parameters are acceptable for non-operative management.',
  results: [],
  thresholdNote: '',
  citations: ['Distal Radius Fractures. StatPearls. 2024.', 'AAOS Management of Distal Radius Fractures. 2009.'],
  fields: [
    {
      name: 'radial-shortening',
      label: 'Radial shortening',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: '<3mm (acceptable)', points: 0 },
        { label: '3-5mm (borderline)', points: 1 },
        { label: '>5mm (unacceptable)', points: 2 },
      ],
    },
    {
      name: 'dorsal-tilt',
      label: 'Dorsal tilt (angulation)',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: '<10° (acceptable)', points: 0 },
        { label: '10-15° (borderline)', points: 1 },
        { label: '>15° (unacceptable)', points: 2 },
      ],
    },
    {
      name: 'intra-articular',
      label: 'Intra-articular step-off',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: '<2mm (acceptable)', points: 0 },
        { label: '2-3mm (borderline)', points: 1 },
        { label: '>3mm (unacceptable)', points: 2 },
      ],
    },
  ],
  computeResult(values) {
    const shortening = values['radial-shortening'] || 0;
    const tilt = values['dorsal-tilt'] || 0;
    const stepoff = values['intra-articular'] || 0;
    const total = shortening + tilt + stepoff;

    if (total === 0) {
      return {
        value: 'ACCEPTABLE',
        label: 'Acceptable reduction — conservative management',
        description: '✅ **ACCEPTABLE REDUCTION**\n\n• Radial shortening <3mm\n• Dorsal tilt <10°\n• Intra-articular step-off <2mm\n\n**Plan:**\n• Sugar tong splint\n• Routine ortho follow-up 3-5 days\n• Post-splint neurovascular check\n• Elevation, ice, analgesia',
        colorVar: '--color-success',
      };
    }

    if (total <= 2 && shortening < 2 && tilt < 2 && stepoff < 2) {
      return {
        value: 'BORDERLINE',
        label: 'Borderline reduction — close follow-up',
        description: '⚠️ **BORDERLINE REDUCTION**\n\n• One parameter at borderline\n• May be acceptable in elderly with low functional demands\n• Higher risk of loss of reduction\n\n**Plan:**\n• Sugar tong splint\n• **Urgent ortho follow-up 24-48h**\n• Repeat films at follow-up\n• Consider surgical referral if younger, high-demand patient',
        colorVar: '--color-warning',
      };
    }

    return {
      value: 'UNACCEPTABLE',
      label: 'Unacceptable reduction — URGENT ortho',
      description: '🚨 **UNACCEPTABLE REDUCTION**\n\n• Parameters outside acceptable range\n• High likelihood of operative fixation\n• Risk of malunion, arthritis, functional impairment\n\n**Actions:**\n• **URGENT orthopedic consultation (24-48h)**\n• Sugar tong splint for comfort\n• May require re-reduction or surgical fixation\n• Do not delay referral',
      colorVar: '--color-critical',
    };
  },
};

const WRIST_SCAPHOID_SUSPECT: CalculatorDefinition = {
  id: 'wrist-scaphoid-suspect',
  title: 'Scaphoid Clinical Suspicion',
  subtitle: 'Predict scaphoid fracture risk',
  description: 'Determine likelihood of scaphoid fracture based on clinical exam when X-rays are negative or equivocal.',
  results: [],
  thresholdNote: '',
  citations: ['Acute scaphoid fractures: guidelines. PMC. 2020.'],
  fields: [
    {
      name: 'snuffbox',
      label: 'Snuffbox tenderness',
      type: 'toggle',
      points: 2,
      description: 'Tenderness in anatomic snuffbox (dorsal radial wrist)',
    },
    {
      name: 'tubercle',
      label: 'Scaphoid tubercle tenderness',
      type: 'toggle',
      points: 2,
      description: 'Volar tenderness over scaphoid tubercle',
    },
    {
      name: 'axial-load',
      label: 'Pain with thumb axial loading',
      type: 'toggle',
      points: 1,
      description: 'Pain when pushing along thumb axis',
    },
    {
      name: 'foosh',
      label: 'FOOSH mechanism',
      type: 'toggle',
      points: 1,
      description: 'Fall on outstretched hand',
    },
  ],
  computeResult(values) {
    const snuffbox = values.snuffbox || 0;
    const tubercle = values.tubercle || 0;
    const axial = values['axial-load'] || 0;
    const foosh = values.foosh || 0;
    const score = snuffbox + tubercle + axial + foosh;

    if (score >= 4) {
      return {
        value: 'HIGH',
        label: 'HIGH suspicion — immobilize NOW',
        description: '🚨 **HIGH CLINICAL SUSPICION**\n\n• Snuffbox + tubercle tenderness = scaphoid fracture until proven otherwise\n• Plain X-rays only 70% sensitive\n\n**Actions:**\n1. **Thumb spica splint immediately** (even if X-rays negative)\n2. Arrange MRI or CT in 3-5 days\n3. Patient education on AVN risk\n4. Follow-up with hand specialist\n\n**Do NOT dismiss as sprain**',
        colorVar: '--color-critical',
      };
    }

    if (score >= 2) {
      return {
        value: 'MODERATE',
        label: 'MODERATE suspicion — splint and image',
        description: '⚠️ **MODERATE CLINICAL SUSPICION**\n\n• Some clinical features present\n• Cannot exclude scaphoid fracture\n\n**Actions:**\n1. Thumb spica splint\n2. Consider MRI/CT in 3-5 days OR\n3. Repeat X-rays in 10-14 days\n4. Ortho follow-up\n\n**Better to over-treat than miss it**',
        colorVar: '--color-warning',
      };
    }

    return {
      value: 'LOW',
      label: 'LOW suspicion — but still consider imaging',
      description: '**LOW CLINICAL SUSPICION**\n\n• Minimal clinical features\n• Lower probability of scaphoid fracture\n\n**Options:**\n• Volar splint for comfort\n• Return precautions: if pain worsens or persists >7 days → re-evaluate\n• Low threshold to splint and image if any doubt\n\n**Remember:** Missed scaphoid → AVN, nonunion, disability',
      colorVar: '--color-success',
    };
  },
};

const WRIST_DRUJ_STABILITY: CalculatorDefinition = {
  id: 'wrist-druj-stability',
  title: 'DRUJ Stability Test',
  subtitle: 'Distal radioulnar joint assessment',
  description: 'Assess DRUJ stability after reduction or with ulnar styloid fracture.',
  results: [],
  thresholdNote: '',
  citations: ['Distal Radioulnar Joint Instability. PMC. 2015.'],
  fields: [
    {
      name: 'laxity',
      label: 'DRUJ laxity with stress',
      type: 'select',
      points: 0,
      description: 'Ballottement test: push ulnar head dorsal/volar',
      selectOptions: [
        { label: 'Stable (minimal movement, solid endpoint)', points: 0 },
        { label: 'Mild laxity (some movement, firm endpoint)', points: 1 },
        { label: 'Gross instability (subluxates easily, no endpoint)', points: 2 },
      ],
    },
    {
      name: 'ulnar-styloid',
      label: 'Ulnar styloid fracture',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'None', points: 0 },
        { label: 'Tip fracture (<2mm displacement)', points: 0 },
        { label: 'Base fracture (>2mm displacement)', points: 2 },
      ],
    },
    {
      name: 'rotation',
      label: 'Forearm rotation limitation',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Full pronation/supination', points: 0 },
        { label: 'Mild limitation or pain', points: 1 },
        { label: 'Severe limitation or locked', points: 2 },
      ],
    },
  ],
  computeResult(values) {
    const laxity = values.laxity || 0;
    const styloid = values['ulnar-styloid'] || 0;
    const rotation = values.rotation || 0;
    const score = laxity + styloid + rotation;

    if (score >= 4 || laxity >= 2) {
      return {
        value: 'UNSTABLE',
        label: 'UNSTABLE DRUJ — URGENT ortho',
        description: '🚨 **UNSTABLE DRUJ**\n\n• Gross instability on exam\n• High likelihood of operative fixation\n• Cannot be managed conservatively\n\n**Actions:**\n1. Above-elbow splint in position of stability (supination for dorsal instability, pronation for volar)\n2. **URGENT orthopedic referral (24-48h)**\n3. May require K-wire fixation\n4. Do not delay — chronic instability is disabling',
        colorVar: '--color-critical',
      };
    }

    if (score >= 2) {
      return {
        value: 'BORDERLINE',
        label: 'Borderline stability — close follow-up',
        description: '⚠️ **BORDERLINE DRUJ STABILITY**\n\n• Some instability or concerning features\n• May be acceptable with immobilization\n• Risk of late instability\n\n**Actions:**\n1. Above-elbow splint\n2. **Urgent ortho follow-up (24-48h)**\n3. Repeat stability testing at follow-up\n4. Low threshold for surgical referral',
        colorVar: '--color-warning',
      };
    }

    return {
      value: 'STABLE',
      label: 'Stable DRUJ — conservative management',
      description: '✅ **STABLE DRUJ**\n\n• Minimal laxity on stress testing\n• Likely to do well with immobilization\n\n**Actions:**\n• Sugar tong splint (limits rotation)\n• Routine ortho follow-up 3-5 days\n• Re-assess stability at follow-up\n• Good prognosis for conservative management',
      colorVar: '--color-success',
    };
  },
};

const WRIST_CARPAL_TUNNEL_RISK: CalculatorDefinition = {
  id: 'wrist-cts-risk',
  title: 'Acute CTS Risk',
  subtitle: 'Carpal tunnel syndrome after wrist fracture',
  description: 'Predict risk of acute carpal tunnel syndrome after wrist fracture. Up to 20% of wrist fractures develop CTS.',
  results: [],
  thresholdNote: '',
  citations: ['Incidence of CTS after Distal Radius Fracture. PMC. 2022.', 'Acute CTS: Early Decompression. PMC. 2023.'],
  fields: [
    {
      name: 'median-symptoms',
      label: 'Median nerve symptoms',
      type: 'select',
      points: 0,
      description: 'Paresthesias in thumb/index/middle/radial ring finger',
      selectOptions: [
        { label: 'None', points: 0 },
        { label: 'Mild paresthesias', points: 2 },
        { label: 'Severe paresthesias or motor weakness', points: 4 },
      ],
    },
    {
      name: 'displacement',
      label: 'Fracture displacement',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Minimal displacement', points: 0 },
        { label: 'Moderate displacement', points: 1 },
        { label: 'Severe displacement or comminution', points: 2 },
      ],
    },
    {
      name: 'swelling',
      label: 'Soft tissue swelling',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Mild', points: 0 },
        { label: 'Moderate', points: 1 },
        { label: 'Severe/tense', points: 2 },
      ],
    },
    {
      name: 'dislocation',
      label: 'Associated dislocation',
      type: 'toggle',
      points: 2,
      description: 'Perilunate, lunate, or radiocarpal dislocation',
    },
  ],
  computeResult(values) {
    const median = values['median-symptoms'] || 0;
    const displacement = values.displacement || 0;
    const swelling = values.swelling || 0;
    const dislocation = values.dislocation || 0;
    const score = median + displacement + swelling + dislocation;

    if (median >= 2) {
      return {
        value: 'PRESENT',
        label: 'ACUTE CTS PRESENT — decompress NOW',
        description: '🚨 **ACUTE CARPAL TUNNEL SYNDROME**\n\n• Median nerve symptoms present\n• Urgent decompression improves outcomes\n• Best results if decompressed <40 hours\n\n**Actions:**\n1. **EMERGENT orthopedic consultation**\n2. Elevate, ice, loosen splint\n3. May require urgent carpal tunnel release + fracture fixation\n4. Do NOT delay — permanent nerve damage possible\n\n**Prognosis:** Worse than idiopathic CTS if not treated urgently',
        colorVar: '--color-critical',
      };
    }

    if (score >= 4) {
      return {
        value: 'HIGH RISK',
        label: 'HIGH RISK for acute CTS — monitor closely',
        description: '⚠️ **HIGH RISK FOR ACUTE CTS**\n\n• Multiple risk factors present\n• Up to 20% of wrist fractures develop CTS\n• Early recognition critical\n\n**Actions:**\n1. Educate patient on median nerve symptoms\n2. Strict elevation protocol\n3. Ice, analgesia\n4. **Close monitoring** — return immediately if numbness/tingling develops\n5. Consider urgent ortho referral (24-48h)\n\n**Symptoms to watch:** Thumb/index/middle finger numbness, thenar weakness',
        colorVar: '--color-warning',
      };
    }

    return {
      value: 'LOW RISK',
      label: 'Lower risk — but educate on symptoms',
      description: '**LOWER RISK FOR ACUTE CTS**\n\n• Fewer risk factors\n• Still possible (up to 20% overall incidence)\n\n**Discharge Instructions:**\n• Educate on median nerve symptoms\n• Strict elevation × 48-72 hours\n• Return precautions: numbness, tingling, weakness in thumb/index/middle fingers\n• Ice, analgesia\n\n**If symptoms develop → return immediately**',
      colorVar: '--color-success',
    };
  },
};

const WRIST_SPLINT_SELECTOR: CalculatorDefinition = {
  id: 'wrist-splint-selector',
  title: 'Splint Selector',
  subtitle: 'Choose the right wrist splint',
  description: 'Select appropriate splint type based on injury pattern.',
  results: [],
  thresholdNote: '',
  citations: ['Splints and Casts: Indications and Methods. AAFP. 2009.'],
  fields: [
    {
      name: 'injury-type',
      label: 'Injury type',
      type: 'select',
      points: 0,
      selectOptions: [
        { label: 'Distal radius fracture (Colles, Smith, Barton)', points: 1 },
        { label: 'Scaphoid fracture (confirmed or suspected)', points: 2 },
        { label: 'Other carpal fracture (triquetrum, lunate, hamate)', points: 3 },
        { label: 'Ulnar styloid or DRUJ injury', points: 4 },
        { label: 'Soft tissue injury / ligament sprain', points: 5 },
      ],
    },
  ],
  computeResult(values) {
    const type = values['injury-type'] || 1;

    if (type === 1) {
      return {
        value: 'SUGAR TONG',
        label: 'Sugar Tong Splint — limits rotation',
        description: '**SUGAR TONG SPLINT**\n\n**Best for:** Distal radius fractures (Colles, Smith, Barton)\n\n**Position:**\n• Forearm neutral rotation\n• Wrist neutral to 10-20° extension\n• Elbow 90° flexion\n\n**Coverage:** U-shaped from dorsal MCPs → around elbow → volar MCPs\n\n**Advantage:** Limits forearm rotation (pronation/supination)\n\n**Application:**\n• Stockinette + padding\n• 8-10 layers plaster OR 3-4 layers fiberglass\n• Cover 1/2 to 2/3 circumference\n• Smooth edges',
        colorVar: '--color-primary',
      };
    }

    if (type === 2) {
      return {
        value: 'THUMB SPICA',
        label: 'Thumb Spica — includes thumb IP joint',
        description: '**THUMB SPICA SPLINT**\n\n**Best for:** Scaphoid fractures (confirmed or suspected)\n\n**⚠️ CRITICAL:** Use even if X-rays negative but clinical suspicion high\n\n**Position:**\n• Forearm neutral\n• Wrist extended 20-30°\n• Thumb in "soda can" grasp position\n\n**Coverage:** Radial forearm to just past thumb IP joint\n\n**Why thumb IP included:** Scaphoid moves with thumb — immobilization reduces fracture motion and AVN risk\n\n**Application:**\n• Include thumb IP joint\n• Palmar crease free for finger flexion\n• Radial side only (not circumferential)',
        colorVar: '--color-primary',
      };
    }

    if (type === 3) {
      return {
        value: 'VOLAR SPLINT',
        label: 'Volar Splint — allows thumb motion',
        description: '**VOLAR SPLINT**\n\n**Best for:** Carpal fractures (triquetrum, lunate, hamate), soft tissue injuries\n\n**Position:**\n• Wrist 20° extension\n\n**Coverage:** Volar forearm from proximal forearm to just proximal to MCP joints\n\n**Advantage:** Allows free thumb motion (good for non-scaphoid carpal injuries)\n\n**Application:**\n• Stockinette + padding\n• Volar surface only\n• Smooth, rolled edges\n\n**Note:** Some carpal fractures (scaphoid, trapezium) require thumb spica instead',
        colorVar: '--color-primary',
      };
    }

    if (type === 4) {
      return {
        value: 'SUGAR TONG OR ABOVE-ELBOW',
        label: 'Sugar Tong or Above-Elbow Splint',
        description: '**SUGAR TONG OR ABOVE-ELBOW SPLINT**\n\n**Best for:** Ulnar styloid fractures, DRUJ injuries\n\n**Choice depends on DRUJ stability:**\n\n**Stable DRUJ:**\n• Sugar tong splint (limits rotation)\n• Forearm neutral rotation\n\n**Unstable DRUJ:**\n• **Above-elbow cast** in position of stability\n• Dorsal dislocation → supination\n• Volar dislocation → pronation\n• Elbow 90° flexion\n• Duration: 4-6 weeks\n\n**Application:** Same as sugar tong but may need above-elbow immobilization for unstable DRUJ',
        colorVar: '--color-primary',
      };
    }

    return {
      value: 'VOLAR',
      label: 'Volar Splint — for comfort',
      description: '**VOLAR SPLINT**\n\n**Best for:** Soft tissue injuries, sprains, suspected but unconfirmed fractures\n\n**Position:** Wrist 20° extension\n\n**Coverage:** Volar forearm to proximal to MCPs\n\n**Use for:**\n• Wrist sprains\n• Contusions\n• Comfort splinting while awaiting imaging\n• Non-displaced carpal fractures\n\n**Follow-Up:** Re-evaluate if symptoms persist >7 days or worsen',
      colorVar: '--color-primary',
    };
  },
};

const ATLANTA_SEVERITY_CALCULATOR: CalculatorDefinition = {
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

const MODIFIED_MARSHALL_CALCULATOR: CalculatorDefinition = {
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

const AP_FLUID_RATE_CALCULATOR: CalculatorDefinition = {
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

const MCTSI_CALCULATOR: CalculatorDefinition = {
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

const INFECTED_NECROSIS_STEP_CALCULATOR: CalculatorDefinition = {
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

const YEARS_ALGORITHM_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

const LMWH_PREGNANCY_DOSING_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

    let drug: string;
    let perDose: number;
    let unit: string;
    let freq: string;
    let dosesPerDay: number;
    let perKg: string;
    let antiXa: string;

    if (regimen === 1) {
      drug = 'Enoxaparin';
      // Enoxaparin: report to 0.1 mg.
      perDose = Math.round(weight * 1.0 * 10) / 10;
      unit = 'mg';
      freq = 'SC q12h';
      dosesPerDay = 2;
      perKg = '1 mg/kg';
      antiXa = '**0.6–1.0 U/mL** at 4 h post-dose (twice-daily target)';
    } else if (regimen === 2) {
      drug = 'Enoxaparin';
      perDose = Math.round(weight * 1.5 * 10) / 10;
      unit = 'mg';
      freq = 'SC once daily';
      dosesPerDay = 1;
      perKg = '1.5 mg/kg';
      antiXa = '**1.0–2.0 U/mL** at 4 h post-dose (once-daily target)';
    } else if (regimen === 3) {
      drug = 'Dalteparin';
      // Dalteparin: round to the nearest 100 units (syringe granularity).
      perDose = Math.round((weight * 100) / 100) * 100;
      unit = 'units';
      freq = 'SC q12h';
      dosesPerDay = 2;
      perKg = '100 U/kg';
      antiXa = '**0.6–1.0 U/mL** at 4 h post-dose (twice-daily target)';
    } else {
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

const PEDS_GCS_CALCULATOR: CalculatorDefinition = {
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
    ]},
    { name: 'verbal', label: 'Verbal Response (Modified)', type: 'select', points: 0, selectOptions: [
      { label: '5 - Coos, babbles, smiles appropriately', points: 5 },
      { label: '4 - Irritable cry, consolable', points: 4 },
      { label: '3 - Cries to pain, inconsolable', points: 3 },
      { label: '2 - Moans to pain', points: 2 },
      { label: '1 - None', points: 1 },
    ]},
    { name: 'motor', label: 'Motor Response', type: 'select', points: 0, selectOptions: [
      { label: '6 - Normal spontaneous movement', points: 6 },
      { label: '5 - Withdraws to touch', points: 5 },
      { label: '4 - Withdraws to pain', points: 4 },
      { label: '3 - Abnormal flexion (decorticate)', points: 3 },
      { label: '2 - Extension (decerebrate)', points: 2 },
      { label: '1 - None', points: 1 },
    ]},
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
// RhoGAM Early Pregnancy Calculators
// -------------------------------------------------------------------

const RHOGAM_DECISION_CALCULATOR: CalculatorDefinition = {
  id: 'rhogam-decision',
  title: 'RhoGAM Decision Tool',
  subtitle: '2024 ACOG Guidelines',
  description: 'Determine if RhoGAM is indicated based on gestational age and clinical scenario. Reflects 2024 ACOG Practice Advisory major practice change.',
  fields: [
    { name: 'rh-status', label: 'Patient Rh Status', type: 'select', points: 0, selectOptions: [
      { label: 'Rh Negative', points: 1 },
      { label: 'Rh Positive', points: 0 },
      { label: 'Unknown', points: 2 },
    ]},
    { name: 'ga', label: 'Gestational Age', type: 'select', points: 0, selectOptions: [
      { label: '< 12 weeks', points: 1 },
      { label: '12-20 weeks', points: 2 },
      { label: '> 20 weeks', points: 3 },
    ]},
    { name: 'scenario', label: 'Clinical Scenario', type: 'select', points: 0, selectOptions: [
      { label: 'Threatened miscarriage (bleeding, closed os)', points: 1 },
      { label: 'Completed/incomplete SAB', points: 2 },
      { label: 'Ectopic pregnancy', points: 3 },
      { label: 'Molar pregnancy', points: 10 },
      { label: 'Invasive procedure (CVS, amnio, cordocentesis)', points: 10 },
      { label: 'Abdominal trauma', points: 10 },
      { label: 'Routine 28-week prophylaxis', points: 5 },
      { label: 'Postpartum (Rh+ newborn)', points: 5 },
    ]},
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

const KB_DOSING_CALCULATOR: CalculatorDefinition = {
  id: 'kb-dosing',
  title: 'Kleihauer-Betke Dosing',
  subtitle: 'RhoGAM for Massive FMH',
  description: 'Calculate additional RhoGAM vials needed for massive fetomaternal hemorrhage based on Kleihauer-Betke result.',
  fields: [
    { name: 'kb-percent', label: 'KB Result (%)', type: 'number', points: 0, valueIsPoints: true, unit: '%', description: 'Percentage of fetal cells on KB smear' },
    { name: 'maternal-blood-vol', label: 'Maternal Blood Volume (mL)', type: 'number', points: 0, valueIsPoints: true, unit: 'mL', description: 'Estimate ~5000 mL for average adult' },
  ],
  results: [],
  thresholdNote: 'One 300 mcg RhoGAM vial covers 30 mL fetal whole blood (15 mL fetal RBCs). Round up and add 1 vial for safety.',
  citations: ['AABB Technical Manual, 20th Edition. 2020.'],
  computeResult: (values) => {
    const kbPercent = values['kb-percent'] || 0;
    const maternalVol = values['maternal-blood-vol'] || 5000;

    if (kbPercent === 0) {
      return { value: '1 vial', label: 'Standard Dose', description: 'KB negative or not performed. Give standard 300 mcg (1 vial) for routine indications.', colorVar: '--color-primary' };
    }

    // FMH (mL) = KB% × Maternal Blood Volume
    const fmhVolume = (kbPercent / 100) * maternalVol;
    // Vials needed = FMH / 30, round up, add 1
    const vialsRaw = fmhVolume / 30;
    const vialsNeeded = Math.ceil(vialsRaw) + 1;

    return {
      value: `${vialsNeeded} vials`,
      label: 'Massive FMH',
      description: `**Calculation:**\n• FMH Volume = ${kbPercent}% × ${maternalVol} mL = **${fmhVolume.toFixed(0)} mL**\n• Vials = ${fmhVolume.toFixed(0)} ÷ 30 = ${vialsRaw.toFixed(1)} → round up + 1 = **${vialsNeeded} vials**\n\n**Total RhoGAM:** ${vialsNeeded} × 300 mcg = **${vialsNeeded * 300} mcg**\n\n**Administration:**\n• Can give multiple vials IM at different sites\n• Or give IV RhoGAM if available (WinRho)\n• Repeat KB at 24 hours to confirm clearance`,
      colorVar: '--color-danger',
    };
  },
};

// -------------------------------------------------------------------
// OHSS Calculators
// -------------------------------------------------------------------

const OHSS_SEVERITY_CALCULATOR: CalculatorDefinition = {
  id: 'ohss-severity',
  title: 'OHSS Severity Classification',
  subtitle: 'Golan Classification',
  description: 'Classify ovarian hyperstimulation syndrome severity to guide management and disposition.',
  fields: [
    { name: 'abdominal', label: 'Abdominal distension/discomfort', type: 'select', points: 0, selectOptions: [
      { label: 'None/minimal', points: 0 },
      { label: 'Moderate (bloating, pants tight)', points: 1 },
      { label: 'Severe (tense ascites)', points: 3 },
    ]},
    { name: 'ovary-size', label: 'Ovarian size (if known)', type: 'select', points: 0, selectOptions: [
      { label: '< 8 cm', points: 0 },
      { label: '8-12 cm', points: 1 },
      { label: '> 12 cm', points: 2 },
    ]},
    { name: 'ascites', label: 'Ascites on ultrasound', type: 'select', points: 0, selectOptions: [
      { label: 'None', points: 0 },
      { label: 'Mild (small pockets)', points: 1 },
      { label: 'Moderate-severe (visible on exam)', points: 3 },
    ]},
    { name: 'hematocrit', label: 'Hematocrit', type: 'select', points: 0, selectOptions: [
      { label: '< 41%', points: 0 },
      { label: '41-45%', points: 2 },
      { label: '> 45%', points: 4 },
    ]},
    { name: 'wbc', label: 'WBC', type: 'select', points: 0, selectOptions: [
      { label: '< 15,000', points: 0 },
      { label: '15,000-25,000', points: 1 },
      { label: '> 25,000', points: 2 },
    ]},
    { name: 'creatinine', label: 'Creatinine', type: 'select', points: 0, selectOptions: [
      { label: '< 1.0 mg/dL', points: 0 },
      { label: '1.0-1.5 mg/dL', points: 2 },
      { label: '> 1.5 mg/dL', points: 4 },
    ]},
    { name: 'respiratory', label: 'Respiratory symptoms', type: 'select', points: 0, selectOptions: [
      { label: 'None', points: 0 },
      { label: 'Mild dyspnea', points: 2 },
      { label: 'Pleural effusion / ARDS', points: 5 },
    ]},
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

const OHSS_ADMISSION_CALCULATOR: CalculatorDefinition = {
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

// -------------------------------------------------------------------
// Diabetic Foot Wounds Calculators
// -------------------------------------------------------------------

const DFW_WAGNER_PEDIS_CALCULATOR: CalculatorDefinition = {
  id: 'dfw-wagner-pedis',
  title: 'Wagner / PEDIS Classification',
  subtitle: 'Wound Depth & Severity',
  description: 'Classify diabetic foot ulcer severity using Wagner and PEDIS systems.',
  fields: [
    { name: 'wagner-depth', label: 'Wound depth (Wagner)', type: 'select', points: 0, selectOptions: [
      { label: 'Grade 0: Pre-ulcerative or healed', points: 0 },
      { label: 'Grade 1: Superficial ulcer (partial thickness)', points: 1 },
      { label: 'Grade 2: Deep ulcer to tendon/capsule/bone', points: 2 },
      { label: 'Grade 3: Deep with abscess/osteomyelitis', points: 3 },
      { label: 'Grade 4: Localized gangrene (forefoot)', points: 4 },
      { label: 'Grade 5: Extensive gangrene (whole foot)', points: 5 },
    ]},
    { name: 'perfusion', label: 'PEDIS: Perfusion', type: 'select', points: 0, selectOptions: [
      { label: 'Grade 1: No PAD (ABI 0.9-1.1, palpable pulses)', points: 1 },
      { label: 'Grade 2: PAD, not critical (ABI 0.5-0.9)', points: 2 },
      { label: 'Grade 3: Critical limb ischemia (ABI <0.5)', points: 3 },
    ]},
    { name: 'extent', label: 'PEDIS: Extent (largest diameter)', type: 'select', points: 0, selectOptions: [
      { label: '< 1 cm', points: 1 },
      { label: '1-3 cm', points: 2 },
      { label: '> 3 cm', points: 3 },
    ]},
    { name: 'depth-pedis', label: 'PEDIS: Depth', type: 'select', points: 0, selectOptions: [
      { label: 'Grade 1: Superficial (skin only)', points: 1 },
      { label: 'Grade 2: Deep (below dermis)', points: 2 },
      { label: 'Grade 3: All layers including bone', points: 3 },
    ]},
    { name: 'sensation', label: 'PEDIS: Sensation', type: 'select', points: 0, selectOptions: [
      { label: 'Grade 1: No loss of protective sensation', points: 1 },
      { label: 'Grade 2: Loss of protective sensation', points: 2 },
    ]},
  ],
  results: [],
  thresholdNote: 'Wagner is simpler for quick grading. PEDIS is more comprehensive and includes perfusion/infection status.',
  citations: ['Wagner FW. Foot Ankle. 1981.', 'Lipsky BA et al. IDSA DFI Guidelines. CID. 2012.'],
  computeResult: (values) => {
    const wagner = values['wagner-depth'] || 0;
    const perfusion = values['perfusion'] || 1;
    const extent = values['extent'] || 1;
    const depth = values['depth-pedis'] || 1;
    const sensation = values['sensation'] || 1;

    let wagnerDesc = '';
    let risk = '';
    let colorVar = '--color-decision-active';

    if (wagner === 0) {
      wagnerDesc = '**Wagner Grade 0:** No open ulcer, high-risk foot\n\nFocus on prevention: offloading, foot care education, quarterly podiatry.';
      risk = 'LOW';
    } else if (wagner === 1) {
      wagnerDesc = '**Wagner Grade 1:** Superficial ulcer\n\nOffloading + wound care usually sufficient. Weekly f/u until healed.';
      risk = 'LOW';
    } else if (wagner === 2) {
      wagnerDesc = '**Wagner Grade 2:** Deep ulcer (tendon/capsule/bone exposed)\n\nProbe-to-bone test. Consider MRI if osteo suspected. Aggressive wound care.';
      risk = 'MODERATE';
      colorVar = '--color-warning';
    } else if (wagner === 3) {
      wagnerDesc = '**Wagner Grade 3:** Deep with abscess or osteomyelitis\n\nAdmit for IV antibiotics. Surgical consult for debridement. MRI to define extent.';
      risk = 'HIGH';
      colorVar = '--color-danger';
    } else if (wagner === 4) {
      wagnerDesc = '**Wagner Grade 4:** Localized gangrene (forefoot)\n\nEmergent vascular surgery consult. Assess for revascularization vs partial amputation.';
      risk = 'CRITICAL';
      colorVar = '--color-danger';
    } else if (wagner === 5) {
      wagnerDesc = '**Wagner Grade 5:** Extensive gangrene\n\nEmergent surgery. Likely requires major amputation. Sepsis workup.';
      risk = 'CRITICAL';
      colorVar = '--color-danger';
    }

    const pedisScore = perfusion + extent + depth + sensation;
    const pedisDesc = `\n\n**PEDIS Summary:**\n• Perfusion: Grade ${perfusion}\n• Extent: Grade ${extent}\n• Depth: Grade ${depth}\n• Sensation: Grade ${sensation}\n• **Total PEDIS:** ${pedisScore}/11`;

    return { value: `Wagner ${wagner}`, label: `Risk: ${risk}`, description: wagnerDesc + pedisDesc, colorVar };
  },
};

const DFW_IDSA_SEVERITY_CALCULATOR: CalculatorDefinition = {
  id: 'dfw-idsa-severity',
  title: 'IDSA Infection Severity',
  subtitle: 'Grade 1-4 Classification',
  description: 'Classify diabetic foot infection severity per IDSA/IWGDF guidelines.',
  fields: [
    { name: 'purulence', label: 'Purulence or drainage', type: 'toggle', points: 1 },
    { name: 'erythema', label: 'Erythema present', type: 'toggle', points: 1 },
    { name: 'erythema-size', label: 'If erythema, extent from wound edge', type: 'select', points: 0, selectOptions: [
      { label: 'None or < 0.5 cm', points: 0 },
      { label: '0.5-2 cm', points: 1 },
      { label: '> 2 cm', points: 2 },
    ]},
    { name: 'swelling', label: 'Local swelling or induration', type: 'toggle', points: 1 },
    { name: 'warmth', label: 'Local warmth', type: 'toggle', points: 1 },
    { name: 'pain', label: 'Pain or tenderness', type: 'toggle', points: 1 },
    { name: 'deep', label: 'Deep tissue involvement (abscess, osteo, septic joint)', type: 'toggle', points: 2 },
    { name: 'sirs', label: 'SIRS criteria met (≥2: T>38 or <36, HR>90, RR>20, WBC>12k or <4k)', type: 'toggle', points: 3 },
  ],
  results: [],
  thresholdNote: 'IDSA Grade 1 = uninfected. Grades 2-4 guide antibiotic and surgical decisions.',
  citations: ['Lipsky BA et al. IDSA DFI Guidelines. CID. 2012.', 'IWGDF Guidelines. 2023.'],
  computeResult: (values) => {
    const purulence = values['purulence'] || 0;
    const erythema = values['erythema'] || 0;
    const erythemaSize = values['erythema-size'] || 0;
    const swelling = values['swelling'] || 0;
    const warmth = values['warmth'] || 0;
    const pain = values['pain'] || 0;
    const deep = values['deep'] || 0;
    const sirs = values['sirs'] || 0;

    const localSigns = (purulence ? 1 : 0) + (erythema ? 1 : 0) + (swelling ? 1 : 0) + (warmth ? 1 : 0) + (pain ? 1 : 0);

    // Grade 4: SIRS present = severe/limb-threatening
    if (sirs) {
      return {
        value: 'Grade 4',
        label: 'SEVERE - Limb/Life Threatening',
        description: '**IDSA Grade 4: Severe Infection**\n\n• SIRS criteria met = systemic involvement\n• High risk of sepsis and limb loss\n\n**Action:**\n• Admit to hospital\n• IV broad-spectrum antibiotics immediately\n• Emergent surgical consult\n• Blood cultures, lactate, procalcitonin\n• Consider ICU if hemodynamically unstable',
        colorVar: '--color-danger',
      };
    }

    // Grade 3: Deep tissue or erythema > 2 cm
    if (deep || erythemaSize === 2) {
      return {
        value: 'Grade 3',
        label: 'MODERATE Infection',
        description: '**IDSA Grade 3: Moderate Infection**\n\n• Deep tissue involvement OR cellulitis > 2 cm from wound edge\n• No systemic signs\n\n**Action:**\n• Usually requires admission\n• IV antibiotics (cover Staph, Strep, ± GNR, ± anaerobes)\n• Surgical consult for deep debridement\n• MRI if osteomyelitis suspected\n• Transition to PO when improving',
        colorVar: '--color-warning',
      };
    }

    // Grade 2: At least 2 local signs, erythema ≤ 2 cm
    if (localSigns >= 2 || erythemaSize === 1) {
      return {
        value: 'Grade 2',
        label: 'MILD Infection',
        description: '**IDSA Grade 2: Mild Infection**\n\n• ≥ 2 local signs of inflammation\n• Cellulitis ≤ 2 cm from wound edge\n• No deep tissue involvement\n• No systemic signs\n\n**Action:**\n• Outpatient oral antibiotics (7-14 days)\n• Cover Staph and Strep\n• Wound care and offloading\n• Close follow-up in 2-3 days',
        colorVar: '--color-warning',
      };
    }

    // Grade 1: No infection
    return {
      value: 'Grade 1',
      label: 'UNINFECTED',
      description: '**IDSA Grade 1: Uninfected Wound**\n\n• Wound present but no signs of infection\n• < 2 local signs of inflammation\n\n**Action:**\n• No antibiotics needed\n• Focus on wound care\n• Offloading\n• Glycemic control\n• Vascular assessment if not healing',
      colorVar: '--color-decision-active',
    };
  },
};

const DFW_VASCULAR_INTERPRETER_CALCULATOR: CalculatorDefinition = {
  id: 'dfw-vascular-interpreter',
  title: 'Vascular Assessment Interpreter',
  subtitle: 'ABI / TBI / TcPO2',
  description: 'Interpret vascular studies to assess perfusion and healing potential.',
  fields: [
    { name: 'abi', label: 'Ankle-Brachial Index (ABI)', type: 'select', points: 0, selectOptions: [
      { label: 'Not available', points: 0 },
      { label: '> 1.3 (non-compressible)', points: 1 },
      { label: '0.9-1.3 (normal)', points: 2 },
      { label: '0.7-0.89 (mild PAD)', points: 3 },
      { label: '0.5-0.69 (moderate PAD)', points: 4 },
      { label: '< 0.5 (severe PAD / CLI)', points: 5 },
    ]},
    { name: 'tbi', label: 'Toe-Brachial Index (TBI)', type: 'select', points: 0, selectOptions: [
      { label: 'Not available', points: 0 },
      { label: '> 0.7 (normal)', points: 1 },
      { label: '0.5-0.7 (mild-moderate PAD)', points: 2 },
      { label: '< 0.5 (severe PAD / CLI)', points: 3 },
    ]},
    { name: 'tcpo2', label: 'Transcutaneous oxygen (TcPO2) mmHg', type: 'select', points: 0, selectOptions: [
      { label: 'Not available', points: 0 },
      { label: '> 40 mmHg (adequate for healing)', points: 1 },
      { label: '30-40 mmHg (borderline)', points: 2 },
      { label: '< 30 mmHg (inadequate for healing)', points: 3 },
    ]},
    { name: 'pulses', label: 'Pedal pulses', type: 'select', points: 0, selectOptions: [
      { label: 'Both DP and PT palpable', points: 1 },
      { label: 'One pulse palpable', points: 2 },
      { label: 'Neither palpable, Doppler signal present', points: 3 },
      { label: 'No pulses, no Doppler signal', points: 4 },
    ]},
  ],
  results: [],
  thresholdNote: 'TBI is more reliable than ABI in diabetics (medial calcinosis makes ABI falsely high). TcPO2 > 40 mmHg suggests adequate tissue oxygenation for healing.',
  citations: ['Mills JL et al. SVS WIfI Classification. J Vasc Surg. 2014.', 'Conte MS et al. GVG Guidelines. J Vasc Surg. 2019.'],
  computeResult: (values) => {
    const abi = values['abi'] || 0;
    const tbi = values['tbi'] || 0;
    const tcpo2 = values['tcpo2'] || 0;
    const pulses = values['pulses'] || 1;

    let interpretation = '';
    let healingPotential = '';
    let colorVar = '--color-decision-active';
    let vascReferral = false;

    // ABI interpretation
    if (abi === 1) {
      interpretation += '**ABI > 1.3:** Non-compressible arteries (medial calcinosis)\n→ ABI unreliable in this patient. Use TBI or TcPO2 instead.\n\n';
    } else if (abi === 2) {
      interpretation += '**ABI 0.9-1.3:** Normal perfusion at ankle level\n\n';
    } else if (abi === 3) {
      interpretation += '**ABI 0.7-0.89:** Mild PAD - usually adequate for healing\n\n';
      colorVar = '--color-warning';
    } else if (abi === 4) {
      interpretation += '**ABI 0.5-0.69:** Moderate PAD - compromised healing\n\n';
      colorVar = '--color-warning';
      vascReferral = true;
    } else if (abi === 5) {
      interpretation += '**ABI < 0.5:** Severe PAD / Critical Limb Ischemia\n→ High amputation risk without revascularization\n\n';
      colorVar = '--color-danger';
      vascReferral = true;
    }

    // TBI interpretation
    if (tbi === 1) {
      interpretation += '**TBI > 0.7:** Adequate toe perfusion for healing\n\n';
    } else if (tbi === 2) {
      interpretation += '**TBI 0.5-0.7:** Reduced toe perfusion - borderline for healing\n\n';
      colorVar = '--color-warning';
    } else if (tbi === 3) {
      interpretation += '**TBI < 0.5:** Severely reduced perfusion - poor healing expected\n→ Vascular referral for revascularization\n\n';
      colorVar = '--color-danger';
      vascReferral = true;
    }

    // TcPO2 interpretation
    if (tcpo2 === 1) {
      interpretation += '**TcPO2 > 40 mmHg:** Adequate tissue oxygenation for wound healing\n\n';
    } else if (tcpo2 === 2) {
      interpretation += '**TcPO2 30-40 mmHg:** Borderline oxygenation - healing may be delayed\n\n';
      colorVar = '--color-warning';
    } else if (tcpo2 === 3) {
      interpretation += '**TcPO2 < 30 mmHg:** Inadequate oxygenation - wound unlikely to heal\n→ Consider hyperbaric oxygen or revascularization\n\n';
      colorVar = '--color-danger';
      vascReferral = true;
    }

    // Pulses
    if (pulses === 1) {
      interpretation += '**Pulses:** Both pedal pulses palpable - reassuring\n';
    } else if (pulses === 2) {
      interpretation += '**Pulses:** Only one pedal pulse palpable - further testing recommended\n';
    } else if (pulses === 3) {
      interpretation += '**Pulses:** No palpable pulses, Doppler signal present - PAD likely\n';
      vascReferral = true;
    } else if (pulses === 4) {
      interpretation += '**Pulses:** No pulses, no Doppler signal - severe ischemia\n';
      colorVar = '--color-danger';
      vascReferral = true;
    }

    if (vascReferral) {
      healingPotential = '\n\n**Recommendation:** Vascular surgery referral for revascularization assessment';
    } else {
      healingPotential = '\n\n**Healing potential:** Adequate with proper wound care and offloading';
    }

    return { value: vascReferral ? 'IMPAIRED' : 'ADEQUATE', label: 'Perfusion Assessment', description: interpretation + healingPotential, colorVar };
  },
};

const DFW_OSTEO_PROBABILITY_CALCULATOR: CalculatorDefinition = {
  id: 'dfw-osteo-probability',
  title: 'Osteomyelitis Probability',
  subtitle: 'Clinical Risk Assessment',
  description: 'Estimate likelihood of osteomyelitis based on clinical and lab findings.',
  fields: [
    { name: 'probe-to-bone', label: 'Positive probe-to-bone test', type: 'toggle', points: 6, description: 'Metal probe touches bone through ulcer' },
    { name: 'ulcer-size', label: 'Ulcer size > 2 cm²', type: 'toggle', points: 2 },
    { name: 'ulcer-duration', label: 'Ulcer duration > 1-2 weeks', type: 'toggle', points: 1 },
    { name: 'esr', label: 'ESR > 70 mm/hr', type: 'toggle', points: 3, description: 'LR+ 11 for osteo' },
    { name: 'xray-changes', label: 'X-ray shows bone changes', type: 'toggle', points: 4, description: 'Cortical erosion, periosteal reaction, sequestrum' },
    { name: 'exposed-bone', label: 'Visible bone in wound', type: 'toggle', points: 10 },
    { name: 'sausage-toe', label: 'Sausage toe (diffuse swelling)', type: 'toggle', points: 2 },
    { name: 'recurrent', label: 'Recurrent infection same location', type: 'toggle', points: 2 },
  ],
  results: [
    { label: 'LOW probability', min: 0, max: 3, risk: 'Low Risk', mortality: 'Treat as soft tissue infection', colorVar: '--color-decision-active' },
    { label: 'MODERATE probability', min: 4, max: 8, risk: 'Moderate Risk', mortality: 'MRI recommended', colorVar: '--color-warning' },
    { label: 'HIGH probability', min: 9, max: 30, risk: 'High Risk', mortality: '6-week antibiotic course, surgery likely', colorVar: '--color-danger' },
  ],
  thresholdNote: 'Probe-to-bone: PPV 87% in high-risk wounds, 57% in low-risk. ESR > 70 has LR+ 11 for osteo. MRI is gold standard imaging.',
  citations: ['Butalia S et al. Probe-to-bone meta-analysis. JAMA. 2008.', 'Dinh MT et al. DFI meta-analysis. CID. 2008.'],
  computeResult: (values) => {
    const ptb = values['probe-to-bone'] || 0;
    const size = values['ulcer-size'] || 0;
    const duration = values['ulcer-duration'] || 0;
    const esr = values['esr'] || 0;
    const xray = values['xray-changes'] || 0;
    const exposed = values['exposed-bone'] || 0;
    const sausage = values['sausage-toe'] || 0;
    const recurrent = values['recurrent'] || 0;

    const total = ptb + size + duration + esr + xray + exposed + sausage + recurrent;

    let probability = '';
    let recommendation = '';
    let colorVar = '--color-decision-active';

    if (total >= 9 || exposed >= 1) {
      probability = 'HIGH';
      recommendation = '**High probability of osteomyelitis**\n\n**Findings:**\n';
      if (exposed) recommendation += '• Visible bone = definitive\n';
      if (ptb) recommendation += '• Positive probe-to-bone (PPV 87% in high-risk)\n';
      if (esr) recommendation += '• ESR > 70 (LR+ 11)\n';
      if (xray) recommendation += '• X-ray bone changes\n';
      recommendation += '\n**Action:**\n• MRI if surgical planning needed\n• Consider bone biopsy for culture\n• 6-week antibiotic course\n• Surgical debridement likely needed';
      colorVar = '--color-danger';
    } else if (total >= 4) {
      probability = 'MODERATE';
      recommendation = '**Moderate probability of osteomyelitis**\n\n**Action:**\n• Order MRI (93% sensitive, 75% specific)\n• If MRI positive → bone biopsy for culture before starting antibiotics\n• If MRI negative → soft tissue infection only, shorter antibiotic course';
      colorVar = '--color-warning';
    } else {
      probability = 'LOW';
      recommendation = '**Low probability of osteomyelitis**\n\n• Treat as soft tissue infection\n• 1-2 week antibiotic course\n• Repeat assessment if not improving\n• Consider MRI if high clinical suspicion despite low score';
    }

    return { value: total.toString(), label: `${probability} Probability`, description: recommendation, colorVar };
  },
};

const DFW_ABX_SELECTOR_CALCULATOR: CalculatorDefinition = {
  id: 'dfw-abx-selector',
  title: 'Antibiotic Selector',
  subtitle: 'By IDSA Grade',
  description: 'Select empiric antibiotics based on infection severity and patient factors.',
  fields: [
    { name: 'idsa-grade', label: 'IDSA Infection Grade', type: 'select', points: 0, selectOptions: [
      { label: 'Grade 1 (uninfected)', points: 1 },
      { label: 'Grade 2 (mild)', points: 2 },
      { label: 'Grade 3 (moderate)', points: 3 },
      { label: 'Grade 4 (severe)', points: 4 },
    ]},
    { name: 'mrsa-risk', label: 'MRSA risk factors', type: 'toggle', points: 1, description: 'Prior MRSA, nursing home, recent hospitalization' },
    { name: 'pseudomonas-risk', label: 'Pseudomonas risk factors', type: 'toggle', points: 1, description: 'Macerated wound, water exposure, prior Pseudomonas' },
    { name: 'anaerobe-concern', label: 'Anaerobe concern', type: 'toggle', points: 1, description: 'Foul smell, necrotic tissue, deep abscess' },
    { name: 'pcn-allergy', label: 'Penicillin allergy', type: 'toggle', points: 1 },
    { name: 'renal-impairment', label: 'Renal impairment (CrCl < 30)', type: 'toggle', points: 1 },
    { name: 'osteo', label: 'Osteomyelitis confirmed/suspected', type: 'toggle', points: 1 },
  ],
  results: [],
  thresholdNote: 'Empiric coverage: Mild = Staph/Strep. Moderate/Severe = add GNR ± anaerobes ± MRSA.',
  citations: ['Lipsky BA et al. IDSA DFI Guidelines. CID. 2012.', 'IWGDF Infection Guidelines. 2023.'],
  computeResult: (values) => {
    const grade = values['idsa-grade'] || 1;
    const mrsa = values['mrsa-risk'] || 0;
    const pseudomonas = values['pseudomonas-risk'] || 0;
    // anaerobe-concern is captured by the form but logic is handled inline in regimen strings
    const pcnAllergy = values['pcn-allergy'] || 0;
    const renal = values['renal-impairment'] || 0;
    const osteo = values['osteo'] || 0;

    // Grade 1: No antibiotics
    if (grade === 1) {
      return {
        value: 'NONE',
        label: 'No Antibiotics Needed',
        description: '**IDSA Grade 1: Uninfected Wound**\n\nNo antibiotics indicated.\n\n**Focus on:**\n• Wound care and debridement\n• Offloading\n• Glycemic control\n• Vascular assessment',
        colorVar: '--color-decision-active',
      };
    }

    let regimen = '';
    let duration = '';
    let colorVar = '--color-warning';

    // Grade 2: Mild - oral outpatient
    if (grade === 2) {
      regimen = '**IDSA Grade 2: Mild Infection**\n\n**Oral Outpatient Regimen:**\n';
      if (mrsa) {
        if (pcnAllergy) {
          regimen += '• **TMP-SMX DS** 1-2 tabs PO BID\n  OR\n• **Doxycycline** 100mg PO BID';
        } else {
          regimen += '• **TMP-SMX DS** 1-2 tabs PO BID\n  OR\n• **Doxycycline** 100mg PO BID';
        }
      } else {
        if (pcnAllergy) {
          regimen += '• **Cephalexin** 500mg PO QID (if mild allergy)\n  OR\n• **Clindamycin** 300-450mg PO TID';
        } else {
          regimen += '• **Amoxicillin-clavulanate** 875/125mg PO BID\n  OR\n• **Cephalexin** 500mg PO QID + Metronidazole 500mg TID (if anaerobe concern)';
        }
      }
      duration = '\n\n**Duration:** 1-2 weeks (reassess at 2-3 days)';
    }

    // Grade 3: Moderate - IV or high-dose oral, usually admit
    if (grade === 3) {
      colorVar = '--color-warning';
      regimen = '**IDSA Grade 3: Moderate Infection**\n\n**Usually requires admission for IV antibiotics:**\n';
      if (pcnAllergy) {
        regimen += '• **Vancomycin** 15-20 mg/kg IV q8-12h (adjust for renal)\n  PLUS\n• **Ciprofloxacin** 400mg IV q12h + **Metronidazole** 500mg IV q8h';
        if (renal) {
          regimen += '\n\n⚠️ Dose-adjust vanco and cipro for CrCl < 30';
        }
      } else {
        if (mrsa) {
          regimen += '• **Vancomycin** 15-20 mg/kg IV q8-12h\n  PLUS\n• **Piperacillin-tazobactam** 3.375g IV q6h';
        } else {
          regimen += '• **Ampicillin-sulbactam** 3g IV q6h\n  OR\n• **Piperacillin-tazobactam** 3.375g IV q6h';
        }
        if (pseudomonas) {
          regimen += '\n\n→ Use pip-tazo for Pseudomonas coverage';
        }
      }
      duration = '\n\n**Duration:** 2-3 weeks soft tissue, 4-6 weeks if osteo';
    }

    // Grade 4: Severe - broad-spectrum IV
    if (grade === 4) {
      colorVar = '--color-danger';
      regimen = '**IDSA Grade 4: Severe/Life-Threatening**\n\n**Broad-spectrum IV - emergent start:**\n';
      if (pcnAllergy) {
        regimen += '• **Vancomycin** 25-30 mg/kg loading then 15-20 mg/kg q8-12h\n  PLUS\n• **Ciprofloxacin** 400mg IV q8h\n  PLUS\n• **Metronidazole** 500mg IV q8h';
      } else {
        regimen += '• **Vancomycin** 25-30 mg/kg loading then 15-20 mg/kg q8-12h\n  PLUS\n• **Piperacillin-tazobactam** 4.5g IV q6h\n  OR\n• **Meropenem** 1g IV q8h (if ESBL risk)';
      }
      regimen += '\n\n**Also:**\n• Blood cultures before antibiotics\n• Emergent surgical consult\n• Source control is critical';
      duration = '\n\n**Duration:** 2-4 weeks after source control (4-6 weeks if osteo)';
    }

    // Add osteo note
    if (osteo) {
      duration += '\n\n⚠️ **Osteomyelitis:** Bone biopsy culture preferred before antibiotics. Rifampin may be added for staph osteo (never as monotherapy).';
    }

    return { value: grade === 4 ? 'SEVERE' : grade === 3 ? 'MODERATE' : 'MILD', label: 'Antibiotic Regimen', description: regimen + duration, colorVar };
  },
};

// -------------------------------------------------------------------
// Pediatric Arthritis Calculators
// -------------------------------------------------------------------

const PEDS_ARTH_KOCHER_CALCULATOR: CalculatorDefinition = {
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

const PEDS_ARTH_CAIRD_CALCULATOR: CalculatorDefinition = {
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

const PEDS_ARTH_PATTERN_MATCHER_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
    const age = values['age-group'] || 1;
    const pattern = values['joint-pattern'] || 1;
    const duration = values['duration'] || 1;
    const fever = values['fever'] || 0;
    const limp = values['limp'] || 0;
    const stiffness = values['morning-stiffness'] || 0;
    const recentIllness = values['recent-illness'] || 0;

    const ddx: string[] = [];
    let priority = '';

    // Fever + monoarticular = septic until proven otherwise
    if (fever && pattern === 1) {
      priority = '**PRIORITY: Rule out septic arthritis first**\n\n';
      ddx.push('Septic arthritis (must rule out)');
    }

    // Age-based differentials
    if (age === 1) { // Infant
      ddx.push('Septic arthritis', 'Osteomyelitis', 'Non-accidental injury', 'Congenital hip dysplasia');
    } else if (age === 2) { // Toddler
      if (pattern === 1 && recentIllness) ddx.push('Transient synovitis (most common)');
      ddx.push('Septic arthritis', 'Kingella kingae infection', 'Toddlers fracture', 'Leukemia');
    } else if (age === 3) { // Young child
      if (pattern === 1 && recentIllness) ddx.push('Transient synovitis');
      ddx.push('Legg-Calve-Perthes disease', 'Lyme arthritis (endemic areas)', 'HSP');
      if (duration === 3 && stiffness) ddx.push('JIA (oligoarticular)');
    } else if (age === 4) { // Adolescent
      ddx.push('SCFE (rule out in obese patient)', 'JIA (ERA subtype)', 'Osgood-Schlatter', 'Gonococcal arthritis');
      if (pattern === 3) ddx.push('Acute rheumatic fever');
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

const PEDS_ARTH_MALIGNANCY_FLAGS_CALCULATOR: CalculatorDefinition = {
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

const PEDS_ARTH_JONES_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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
    if (carditis) majorCount++;
    if (polyarthritis) majorCount++;
    if (chorea) majorCount++;
    if (erythema) majorCount++;
    if (nodules) majorCount++;
    // In high-risk populations, monoarthritis/polyarthralgia counts as major
    if (population === 2 && monoarthritis) majorCount++;

    // Count minor criteria
    let minorCount = 0;
    if (fever) minorCount++;
    if (esrCrp) minorCount++;
    // PR prolongation only counts if NO carditis
    if (prProlonged && !carditis) minorCount++;
    // In low-risk, monoarthritis is minor (in high-risk its already major)
    if (population === 1 && monoarthritis) minorCount++;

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
    } else {
      return {
        value: 'NOT MET',
        label: 'Criteria Not Met',
        description: `**Jones Criteria NOT MET for ARF**\n\n- Major criteria: ${majorCount} (need 2, or 1 + 2 minor)\n- Minor criteria: ${minorCount}\n\n**Consider:**\n- Post-streptococcal reactive arthritis (PSRA) if arthritis is non-migratory, prolonged, and slow NSAID response\n- Other causes of arthritis\n\n**If PSRA:** Treat GAS, consider 1-year secondary prophylaxis, get baseline echo.`,
        colorVar: '--color-warning',
      };
    }
  },
};

// -------------------------------------------------------------------
// Gout & Pseudogout Calculators
// -------------------------------------------------------------------

const GOUT_ACR_EULAR_CALCULATOR: CalculatorDefinition = {
  id: 'gout-acr-eular',
  title: 'ACR/EULAR Gout Classification',
  subtitle: '2015 Gout Classification Criteria',
  description: 'ACR/EULAR 2015 classification criteria for gout. Entry criterion: at least 1 episode of peripheral joint or bursal swelling, pain, or tenderness. Score ≥8 classifies as gout (Sensitivity 92%, Specificity 89%). If MSU crystals are identified, gout is confirmed without scoring.',
  fields: [
    { name: 'joint-pattern', label: 'Joint Pattern', type: 'select', points: 0, description: 'Pattern of joint/bursa involvement', selectOptions: [
        { label: 'Not scored / Other joints only', points: 0 },
        { label: 'Ankle or midfoot (as part of monoarticular/oligoarticular)', points: 1 },
        { label: '1st MTP involvement (as part of monoarticular/oligoarticular)', points: 2 },
      ],
    },
    { name: 'erythema', label: 'Erythema over affected joint', type: 'toggle', points: 1, description: 'Episode characteristic' },
    { name: 'cant-bear-touch', label: 'Can\'t bear touch or pressure', type: 'toggle', points: 1, description: 'Episode characteristic' },
    { name: 'walking-difficulty', label: 'Great difficulty walking or using joint', type: 'toggle', points: 1, description: 'Episode characteristic' },
    { name: 'time-course', label: 'Time Course', type: 'select', points: 0, description: 'Time to maximal pain (<24h), resolution (≤14d), complete between episodes', selectOptions: [
        { label: 'No typical episodes', points: 0 },
        { label: '1 typical episode', points: 1 },
        { label: 'Recurrent typical episodes', points: 2 },
      ],
    },
    { name: 'tophus', label: 'Tophus present', type: 'toggle', points: 4, description: 'Draining or chalk-like subcutaneous nodule' },
    { name: 'serum-urate', label: 'Serum Urate', type: 'select', points: 0, description: 'Highest measured urate', selectOptions: [
        { label: '< 4 mg/dL (<0.24 mmol/L)', points: -4 },
        { label: '4 - <6 mg/dL (0.24-<0.36)', points: 0 },
        { label: '6 - <8 mg/dL (0.36-<0.48)', points: 2 },
        { label: '8 - <10 mg/dL (0.48-<0.60)', points: 3 },
        { label: '≥10 mg/dL (≥0.60 mmol/L)', points: 4 },
      ],
    },
    { name: 'sf-analysis', label: 'Synovial Fluid Analysis', type: 'select', points: 0, description: 'Crystal analysis from symptomatic joint/bursa', selectOptions: [
        { label: 'Not performed', points: 0 },
        { label: 'MSU negative', points: -2 },
      ],
    },
    { name: 'imaging', label: 'Imaging Evidence', type: 'select', points: 0, description: 'US double contour OR DECT urate OR X-ray erosion', selectOptions: [
        { label: 'Not present / Not done', points: 0 },
        { label: 'Double contour sign (US) or DECT urate', points: 4 },
        { label: 'Gout-related erosion on X-ray', points: 4 },
      ],
    },
  ],
  results: [
    { min: -Infinity, max: 8, label: 'Does Not Classify as Gout', risk: 'Score <8', mortality: 'Consider alternative diagnoses', colorVar: '--color-warning' },
    { min: 8, max: Infinity, label: 'Classifies as Gout', risk: 'Score ≥8', mortality: 'Sensitivity 92%, Specificity 89%', colorVar: '--color-decision-active' },
  ],
  thresholdNote: 'Score ≥8 = Gout classification. If MSU crystals identified, gout is confirmed regardless of score.',
  citations: ['Neogi T, et al. 2015 Gout Classification Criteria. Arthritis Rheumatol. 2015;67(10):2557-2568.'],
};

const GOUT_TREATMENT_SELECTOR_CALCULATOR: CalculatorDefinition = {
  id: 'gout-treatment-selector',
  title: 'Gout Treatment Selector',
  subtitle: 'Acute Flare Treatment by Contraindications',
  description: 'Selects the appropriate acute gout treatment based on patient contraindications. Per ACR 2020 guidelines.',
  fields: [
    { name: 'renal', label: 'Renal impairment (CrCl <60)', type: 'toggle', points: 1, description: 'NSAIDs relatively contraindicated' },
    { name: 'gi', label: 'GI risk (ulcer, bleed, GERD)', type: 'toggle', points: 1, description: 'NSAIDs relatively contraindicated' },
    { name: 'cvd', label: 'Cardiovascular disease', type: 'toggle', points: 1, description: 'CHF, recent MI, uncontrolled HTN' },
    { name: 'anticoag', label: 'On anticoagulation', type: 'toggle', points: 1, description: 'Increased bleeding risk with NSAIDs' },
    { name: 'diabetes', label: 'Diabetes mellitus', type: 'toggle', points: 0, description: 'Steroids will cause hyperglycemia' },
    { name: 'infection', label: 'Active infection concern', type: 'toggle', points: 0, description: 'Steroids may mask infection' },
    { name: 'cyp3a4', label: 'On CYP3A4 inhibitor', type: 'toggle', points: 0, description: 'Clarithromycin, ketoconazole, ritonavir' },
    { name: 'onset', label: 'Symptom onset >36 hours', type: 'toggle', points: 0, description: 'Colchicine less effective after 36h' },
    { name: 'single-joint', label: 'Single joint with effusion', type: 'toggle', points: 0, description: 'IA steroid preferred if aspiratable' },
  ],
  results: [],
  thresholdNote: 'Decision-logic tool. Recommendations based on ACR 2020 guidelines.',
  citations: ['Long B, et al. West J Emerg Med. 2019;20:331-341. https://pmc.ncbi.nlm.nih.gov/articles/PMC6404712/', 'Ravn C, et al. SANJO guideline. 2023. https://jbji.copernicus.org/articles/8/29/2023/', 'FitzGerald JD, et al. 2020 ACR Guideline for Management of Gout. Arthritis Care Res. 2020;72(6):744-760.'],
  computeResult: (values: Record<string, number>) => {
    const renal = values['renal'] || 0;
    const gi = values['gi'] || 0;
    const cvd = values['cvd'] || 0;
    const anticoag = values['anticoag'] || 0;
    const diabetes = values['diabetes'] || 0;
    const infection = values['infection'] || 0;
    const cyp3a4 = values['cyp3a4'] || 0;
    const onset = values['onset'] || 0;
    const singleJoint = values['single-joint'] || 0;
    const nsaidContraindicated = renal || gi || cvd || anticoag;
    const colchicineContraindicated = cyp3a4 || (renal && onset);
    if (infection) return { value: 'SUSPECTED INFECTION', label: 'Use septic joint pathway', description: 'Crystals do not exclude infection. Prompt aspiration/cultures, empiric IV antibiotics when concern persists, urgent orthopedics and admission for drainage. In sepsis do not delay antibiotics for aspiration. Defer gout steroids until infection is reasonably excluded.', colorVar: '--color-danger' };
    if (singleJoint === 1) {
      return { value: 'IA Steroid', label: 'Intra-articular Corticosteroid Preferred', description: '**Single joint with effusion - IA steroid is first choice.**\n\n1. Aspirate joint (diagnostic + therapeutic)\n2. Send fluid for crystals AND culture\n3. Inject only after infection is reasonably excluded; sampling or a negative Gram stain alone is insufficient\n\n**Dosing:**\n• Large joint (knee): Triamcinolone 40mg\n• Medium (ankle, wrist): 20-30mg\n• Small (MTP, MCP): 10mg', colorVar: '--color-decision-active' };
    }
    if (!nsaidContraindicated) {
      return { value: 'NSAIDs', label: 'NSAIDs Recommended', description: '**NSAIDs are first-line for acute gout.**\n\n**Options (FULL anti-inflammatory doses):**\n• Naproxen 750mg x1, then 250mg q8h\n• Indomethacin 50mg TID x2-3d, then 25mg TID\n• Ibuprofen 800mg TID\n\n**Duration:** Until flare resolves (5-7 days)', colorVar: '--color-decision-active' };
    }
    if (nsaidContraindicated && !colchicineContraindicated && onset === 0) {
      return { value: 'Colchicine', label: 'Colchicine Recommended', description: '**Colchicine - best within 36h of onset.**\n\n**Low-dose protocol:**\n• 1.2mg x1, then 0.6mg 1 hour later\n• Day 2+: 0.6mg daily or BID until resolved\n\n**CrCl <30:** Same acute dose, do NOT repeat for 2 weeks.', colorVar: '--color-decision-active' };
    }
    if (nsaidContraindicated && (colchicineContraindicated || onset === 1)) {
      const diabetesWarning = diabetes ? '\n\n⚠️ DIABETES: Will cause hyperglycemia.' : '';
      return { value: 'Steroids', label: 'Corticosteroids Recommended', description: '**Corticosteroids - first choice when NSAID/colchicine contraindicated.**\n\n**Oral prednisone:**\n• 30-40mg daily x 5 days\n\n**IM option:**\n• Triamcinolone 60mg IM x1' + diabetesWarning, colorVar: '--color-decision-active' };
    }
    return { value: '—', label: 'Select contraindications', description: 'Check applicable contraindications to generate recommendation.', colorVar: '--color-text-muted' };
  },
};

const GOUT_COLCHICINE_DOSING_CALCULATOR: CalculatorDefinition = {
  id: 'gout-colchicine-dosing',
  title: 'Colchicine Dosing Calculator',
  subtitle: 'Renal-Adjusted Low-Dose Protocol',
  description: 'Calculates appropriate colchicine dosing for acute gout flare based on renal function and drug interactions.',
  fields: [
    { name: 'crcl', label: 'Creatinine Clearance (CrCl)', type: 'select', points: 0, description: 'Use Cockcroft-Gault', selectOptions: [
        { label: '>50 mL/min (normal)', points: 0 },
        { label: '30-50 mL/min (moderate CKD)', points: 1 },
        { label: '<30 mL/min (severe CKD)', points: 2 },
        { label: 'On hemodialysis', points: 3 },
      ],
    },
    { name: 'cyp3a4', label: 'On strong CYP3A4 inhibitor', type: 'toggle', points: 0, description: 'Clarithromycin, ketoconazole, ritonavir' },
    { name: 'pgp', label: 'On P-glycoprotein inhibitor', type: 'toggle', points: 0, description: 'Cyclosporine, ranolazine' },
    { name: 'onset', label: 'Time since symptom onset', type: 'select', points: 0, description: 'Colchicine most effective within 36h', selectOptions: [
        { label: '<12 hours', points: 0 },
        { label: '12-36 hours', points: 1 },
        { label: '>36 hours', points: 2 },
      ],
    },
    { name: 'prior-colch', label: 'Colchicine in past 14 days', type: 'toggle', points: 0, description: 'For prophylaxis or prior flare' },
  ],
  results: [],
  thresholdNote: 'Low-dose colchicine is as effective as high-dose with fewer side effects.',
  citations: ['FitzGerald JD, et al. 2020 ACR Guideline. Arthritis Care Res. 2020;72(6):744-760.', 'Terkeltaub RA, et al. Arthritis Rheum. 2010;62(4):1060-1068.'],
  computeResult: (values: Record<string, number>) => {
    const crcl = values['crcl'] || 0;
    const cyp3a4 = values['cyp3a4'] || 0;
    const pgp = values['pgp'] || 0;
    const onset = values['onset'] || 0;
    const priorColch = values['prior-colch'] || 0;
    if (cyp3a4 === 1 || pgp === 1) {
      const drug = cyp3a4 ? 'CYP3A4 inhibitor' : 'P-gp inhibitor';
      return { value: 'CONTRAINDICATED', label: 'Drug Interaction - Avoid Colchicine', description: `**On ${drug} - colchicine contraindicated.**\n\n**Risk:** Severe toxicity including bone marrow suppression, neuromyopathy, death.\n\n**Alternative:** Corticosteroids (prednisone 30-40mg daily x 5 days)`, colorVar: '--color-danger' };
    }
    if (onset === 2) {
      return { value: 'SUBOPTIMAL', label: 'Onset >36h - Consider Alternative', description: '**Colchicine is most effective within 36 hours.**\n\nConsider NSAIDs or corticosteroids instead.', colorVar: '--color-warning' };
    }
    if (priorColch === 1) {
      return { value: '0.6mg x1', label: 'Recent Colchicine - Reduced Dose', description: '**Recent colchicine use - give 0.6mg x1 only.**\n\nDo NOT give loading dose. Continue 0.6mg daily next day.', colorVar: '--color-warning' };
    }
    if (crcl === 0) {
      return { value: '1.2mg + 0.6mg', label: 'Standard Low-Dose Protocol', description: '**Day 1:** 1.2mg x1, then 0.6mg 1 hour later (total 1.8mg)\n**Day 2+:** 0.6mg once or twice daily until resolved', colorVar: '--color-decision-active' };
    }
    if (crcl === 1) {
      return { value: '1.2mg + 0.6mg', label: 'Standard Dose - Monitor Closely', description: '**CrCl 30-50:** Standard acute dose, then 0.6mg once daily (not BID).\n\nMonitor for GI symptoms, myopathy.', colorVar: '--color-decision-active' };
    }
    if (crcl === 2) {
      return { value: '1.2mg + 0.6mg x1', label: 'Severe CKD - Single Treatment', description: '**CrCl <30:** Give acute dose ONCE, then **do NOT repeat for 14 days.**\n\nUse steroids for ongoing treatment.', colorVar: '--color-warning' };
    }
    if (crcl === 3) {
      return { value: '0.6mg x1 ONLY', label: 'Hemodialysis - Single Reduced Dose', description: '**Hemodialysis:** Maximum 0.6mg single dose.\n**Do NOT repeat for 14 days.** Not removed by dialysis.', colorVar: '--color-warning' };
    }
    return { value: '—', label: 'Select renal function', description: 'Select CrCl to calculate appropriate dosing.', colorVar: '--color-text-muted' };
  },
};

const GOUT_SYNOVIAL_INTERPRETER_CALCULATOR: CalculatorDefinition = {
  id: 'gout-synovial-interpreter',
  title: 'Synovial Fluid Interpreter',
  subtitle: 'Joint Aspiration Analysis',
  description: 'Interprets synovial fluid analysis results to guide diagnosis and management.',
  fields: [
    { name: 'infection-concern', label: 'Clinical concern for infection persists', type: 'toggle', points: 0, description: 'Overrides reassuring crystals, Gram stain or WBC' },
    { name: 'wbc', label: 'Synovial WBC Count', type: 'select', points: 0, description: 'WBC per mm³', selectOptions: [
        { label: '<2,000/mm³', points: 0 },
        { label: '2,000 - 25,000/mm³', points: 1 },
        { label: '25,000 - 50,000/mm³', points: 2 },
        { label: '50,000 - 100,000/mm³', points: 3 },
        { label: '>100,000/mm³', points: 4 },
      ],
    },
    { name: 'crystals', label: 'Crystal Analysis', type: 'select', points: 0, description: 'Polarized microscopy result', selectOptions: [
        { label: 'No crystals seen', points: 0 },
        { label: 'MSU crystals (needle, neg birefringent)', points: 1 },
        { label: 'CPP crystals (rhomboid, pos birefringent)', points: 2 },
        { label: 'Both crystal types', points: 3 },
      ],
    },
    { name: 'gram', label: 'Gram Stain', type: 'select', points: 0, description: 'Gram stain result', selectOptions: [
        { label: 'Negative / No organisms', points: 0 },
        { label: 'Gram-positive cocci', points: 1 },
        { label: 'Gram-negative organisms', points: 2 },
      ],
    },
  ],
  results: [],
  thresholdNote: 'Crystals do NOT exclude septic arthritis. Infected joints can contain crystals.',
  citations: ['Long B, et al. West J Emerg Med. 2019;20:331-341. https://pmc.ncbi.nlm.nih.gov/articles/PMC6404712/', 'Ravn C, et al. SANJO guideline. 2023. https://jbji.copernicus.org/articles/8/29/2023/', 'Swan A, et al. Ann Rheum Dis. 2002;61(6):493-498.', 'Margaretten ME, et al. JAMA. 2007;297(13):1478-1488.'],
  computeResult: (values: Record<string, number>) => {
    const wbc = values['wbc'] || 0;
    const crystals = values['crystals'] || 0;
    const gram = values['gram'] || 0;
    const actions = 'Obtain synovial and blood cultures promptly before antibiotics if stable. Start empiric IV antibiotics when infection remains suspected; do not wait for toxicity or finalized cultures. Urgent orthopedics, admission and drainage planning. In sepsis, do not delay antibiotics for aspiration. Defer gout steroids until infection is reasonably excluded.';
    if (values['infection-concern'] || gram || wbc >= 3) return { value: 'URGENT SEPTIC EVALUATION', label: 'Infection cannot be excluded by crystals', description: 'A positive Gram stain or WBC ≥50,000 is concerning. A count of 78,000 is not reassuring because it is below 85,000. WBC alone is not diagnostic. ' + actions, colorVar: '--color-danger' };
    const finding = crystals === 1 ? 'MSU CRYSTALS' : crystals === 2 ? 'CPP CRYSTALS' : crystals === 3 ? 'MIXED CRYSTALS' : 'NO CRYSTALS SEEN';
    return { value: finding, label: 'Crystal result does not establish absence of infection', description: 'Low synovial WBC and negative Gram stain do not exclude septic arthritis. Interpret with the full clinical assessment. If concern persists: ' + actions, colorVar: '--color-warning' };
  },
};

const GOUT_VS_SEPTIC_CALCULATOR: CalculatorDefinition = {
  id: 'gout-vs-septic',
  title: 'Septic Joint Safety Checklist',
  subtitle: 'Clinical Checklist, Not a Validated Rule-Out Score',
  description: 'No combination of absent checklist findings rules out septic arthritis. Crystals do NOT exclude infection; clinical concern overrides this tool.',
  fields: [
    { name: 'infection-concern', label: 'Clinical concern for infection persists', type: 'toggle', points: 0 },
    { name: 'fever', label: 'Fever ≥38.5°C (101.3°F)', type: 'toggle', points: 1, description: 'Documented temperature elevation' },
    { name: 'rigor', label: 'Rigors/chills', type: 'toggle', points: 1, description: 'Suggests bacteremia' },
    { name: 'wbc', label: 'Serum WBC >10,000', type: 'toggle', points: 1, description: 'Peripheral leukocytosis' },
    { name: 'immunocompromised', label: 'Immunocompromised', type: 'toggle', points: 2, description: 'DM, HIV, steroids, chemotherapy' },
    { name: 'ivdu', label: 'IV drug use', type: 'toggle', points: 2, description: 'High risk for septic arthritis' },
    { name: 'prosthetic', label: 'Prosthetic joint', type: 'toggle', points: 2, description: 'Periprosthetic infection risk' },
    { name: 'skin-infection', label: 'Overlying skin infection', type: 'toggle', points: 2, description: 'Cellulitis over joint' },
    { name: 'bacteremia', label: 'Known/suspected bacteremia', type: 'toggle', points: 2, description: 'Endocarditis, line infection' },
    { name: 'podagra', label: 'Classic podagra (1st MTP)', type: 'toggle', points: 0, description: 'Favors gout' },
    { name: 'history-gout', label: 'Prior crystal-proven gout', type: 'toggle', points: 0, description: 'Still need to consider infection' },
  ],
  results: [],
  thresholdNote: 'High-risk features warrant arthrocentesis regardless of prior gout history.',
  citations: ['Long B, et al. West J Emerg Med. 2019;20:331-341. https://pmc.ncbi.nlm.nih.gov/articles/PMC6404712/', 'Ravn C, et al. SANJO guideline. 2023. https://jbji.copernicus.org/articles/8/29/2023/', 'Margaretten ME, et al. JAMA. 2007;297(13):1478-1488.'],
  computeResult: (values: Record<string, number>) => {
    const concerning = ['infection-concern','fever','rigor','wbc','immunocompromised','ivdu','prosthetic','skin-infection','bacteremia'].some(key => (values[key] || 0) > 0);
    if (concerning) return { value: 'ASSESS FOR INFECTION', label: 'Prompt aspiration and clinical reassessment', description: 'Risk factors prompt urgent evaluation, not a numerical diagnosis. If septic arthritis remains suspected: obtain synovial/blood cultures, start empiric IV antibiotics, consult orthopedics urgently and admit for drainage planning. Do not wait for toxic appearance or final cultures. In sepsis, do not delay antibiotics for aspiration. Defer gout steroids until infection is reasonably excluded.', colorVar: '--color-danger' };
    return { value: 'NOT EXCLUDED', label: 'No rule-out from this checklist', description: 'Absence of fever/risk factors, prior gout or podagra cannot exclude infection. Only use a gout-only treatment pathway after infection is reasonably excluded clinically. Persistent concern requires aspiration/cultures, empiric IV antibiotics, urgent orthopedics and admission.', colorVar: '--color-warning' };
  },
};

// =====================================================================
// PERIPARTUM CARDIOMYOPATHY CALCULATORS
// =====================================================================

const PPCM_SEVERITY_ASSESSMENT_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

const PPCM_MEDICATION_GUIDE_CALCULATOR: CalculatorDefinition = {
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

const PPCM_ANTICOAG_GUIDE_CALCULATOR: CalculatorDefinition = {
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
      if (lvef === 2) reasons.push('LVEF <30%');
      if (lvef === 1) reasons.push('LVEF 30-34%');
      if (bromocriptine === 1) reasons.push('On bromocriptine');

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

const PPCM_PROGNOSIS_FACTORS_CALCULATOR: CalculatorDefinition = {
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

    if (lvef === 2) unfavorable.push('LVEF <25%');
    else if (lvef === 0) favorable.push('LVEF 35-45%');

    if (lvedd === 2) unfavorable.push('Severely dilated LV (>60 mm)');
    else if (lvedd === 0) favorable.push('Normal LV size');

    if (timing === 1) unfavorable.push('Antepartum diagnosis');
    else favorable.push('Postpartum diagnosis');

    if (race === 1) unfavorable.push('African American race');
    else favorable.push('Non-African American race');

    if (rvdys === 1) unfavorable.push('RV dysfunction');
    else favorable.push('Preserved RV function');

    if (bnp === 2) unfavorable.push('BNP >1860 pg/mL');
    else if (bnp === 0) favorable.push('BNP <1000 pg/mL');

    const score = unfavorable.length;
    let prognosis = '';
    let colorVar = '';

    if (score >= 4) {
      prognosis = 'HIGH RISK - Poor Recovery Expected';
      colorVar = '--color-critical';
    } else if (score >= 2) {
      prognosis = 'INTERMEDIATE RISK - Variable Recovery';
      colorVar = '--color-warning';
    } else {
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

const PPCM_DELIVERY_GUIDE_CALCULATOR: CalculatorDefinition = {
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

// =====================================================================
// SPORTS INJURIES CALCULATORS
// =====================================================================

const SPORTS_OTTAWA_KNEE_CALCULATOR: CalculatorDefinition = {
  id: 'sports-ottawa-knee',
  title: 'Ottawa Knee Rule',
  subtitle: 'X-ray indicated if any criterion present',
  description: 'The Ottawa Knee Rule (Stiell 1995) identifies acute knee injury patients who can safely skip imaging. Sensitivity ~98-100% for clinically significant fracture. Validated for adults and children >2 years.',
  fields: [
    { name: 'age-55', label: 'Age 55 or older', type: 'toggle', points: 1 },
    { name: 'fibular-tender', label: 'Tenderness at fibular head', type: 'toggle', points: 1 },
    { name: 'patella-tender', label: 'Isolated tenderness at patella', type: 'toggle', points: 1 },
    { name: 'flexion-90', label: 'Inability to flex knee to 90 degrees', type: 'toggle', points: 1 },
    { name: 'weight-bear', label: 'Inability to bear weight 4 steps now and in ED', type: 'toggle', points: 1 },
  ],
  results: [
    { min: 0, max: 1, label: 'No X-ray Needed', risk: '0 criteria present', mortality: 'Clinically significant fracture extremely unlikely. Discharge home with conservative care, weight-bearing as tolerated, RICE, and follow-up.', colorVar: '--color-success' },
    { min: 1, max: Infinity, label: 'X-ray Indicated', risk: '1 or more criteria present', mortality: 'Obtain knee radiograph series (AP, lateral, +/- skyline/sunrise). Rule does not require imaging if zero criteria are met.', colorVar: '--color-warning' },
  ],
  thresholdNote: 'Any single positive finding triggers imaging. Validated in adults and children over 2 years. Does not address ligamentous or meniscal injury - clinical exam still drives ortho follow-up.',
  citations: [
    'Stiell IG, Greenberg GH, Wells GA, et al. Derivation of a decision rule for the use of radiography in acute knee injuries. Ann Emerg Med. 1995;26(4):405-413.',
    'Bachmann LM, Haberzeth S, Steurer J, ter Riet G. The accuracy of the Ottawa knee rule to rule out knee fractures: a systematic review. Ann Intern Med. 2004;140(2):121-124.',
  ],
};

const SPORTS_OTTAWA_ANKLE_CALCULATOR: CalculatorDefinition = {
  id: 'sports-ottawa-ankle',
  title: 'Ottawa Ankle Rule',
  subtitle: 'Ankle / midfoot X-ray decision support',
  description: 'The Ottawa Ankle Rule (Stiell 1992) decides who needs ankle vs. foot radiographs after acute injury. Sensitivity ~96-99% for clinically significant fracture. Validated in adults and children over 5.',
  fields: [
    { name: 'lat-mall', label: 'Bone tenderness at posterior edge or tip of lateral malleolus (distal 6 cm)', type: 'toggle', points: 1 },
    { name: 'med-mall', label: 'Bone tenderness at posterior edge or tip of medial malleolus (distal 6 cm)', type: 'toggle', points: 1 },
    { name: '5th-mt', label: 'Bone tenderness at base of 5th metatarsal', type: 'toggle', points: 1 },
    { name: 'navicular', label: 'Bone tenderness at navicular', type: 'toggle', points: 1 },
    { name: 'weight-bear', label: 'Inability to bear weight 4 steps both immediately and in ED', type: 'toggle', points: 1 },
  ],
  results: [
    { min: 0, max: 1, label: 'No X-ray Needed', risk: '0 criteria present', mortality: 'Clinically significant fracture unlikely. Treat as soft-tissue injury - RICE, supportive bracing, weight-bear as tolerated, follow-up if not improving in 5-7 days.', colorVar: '--color-success' },
    { min: 1, max: Infinity, label: 'X-ray Indicated', risk: '1 or more criteria present', mortality: 'Obtain ankle series if malleolar tenderness or weight-bearing failure; obtain foot series if midfoot tenderness or weight-bearing failure. Rule applies to malleolar zone (ankle) and midfoot zone (foot) separately.', colorVar: '--color-warning' },
  ],
  thresholdNote: 'Apply ankle and midfoot zones independently. Less reliable in patients with intoxication, distracting injury, or sensory deficit. Consider imaging anyway in high-risk mechanism.',
  citations: [
    'Stiell IG, Greenberg GH, McKnight RD, et al. A study to develop clinical decision rules for the use of radiography in acute ankle injuries. Ann Emerg Med. 1992;21(4):384-390.',
    'Bachmann LM, Kolb E, Koller MT, Steurer J, ter Riet G. Accuracy of Ottawa ankle rules to exclude fractures of the ankle and mid-foot: systematic review. BMJ. 2003;326(7386):417.',
  ],
};

// -------------------------------------------------------------------
// RESUSCITATIVE HYSTEROTOMY CALCULATORS
// -------------------------------------------------------------------

const APGAR_CALCULATOR: CalculatorDefinition = {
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

// =====================================================================
// FEBRILE SEIZURE CALCULATORS
// =====================================================================

const FEBSZ_CLASSIFIER_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

const FEBSZ_MENINGITIS_RISK_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

const FEBSZ_RECURRENCE_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
    const ageRecurrence = values['age-first'] || 20; // 50/30/20
    const fhxFs = (values['fhx-fs'] || 0) > 0 ? 1 : 0;
    const fhxEp = (values['fhx-epilepsy'] || 0) > 0 ? 1 : 0;
    const complex = (values['complex'] || 0) > 0 ? 1 : 0;
    const neurodev = (values['neurodev'] || 0) > 0 ? 1 : 0;

    // Recurrence: age band sets baseline, family hx of FS adds 10%
    let recurrence = ageRecurrence;
    if (fhxFs) recurrence += 10;
    if (recurrence > 75) recurrence = 75;

    // Epilepsy risk: simple FS no factors = 1.5%; ladder up by factor count.
    const epilepsyFactors = fhxEp + complex + neurodev;
    let epilepsy: string;
    if (epilepsyFactors === 0) epilepsy = '1-2%';
    else if (epilepsyFactors === 1) epilepsy = '~2.5%';
    else if (epilepsyFactors === 2) epilepsy = '~5-7%';
    else epilepsy = '~10%';

    let band: string;
    let colorVar: string;
    if (epilepsyFactors >= 2 || recurrence >= 50) {
      band = 'Higher Risk';
      colorVar = '--color-warning';
    } else if (epilepsyFactors === 1 || recurrence >= 30) {
      band = 'Modest Risk';
      colorVar = '--color-primary';
    } else {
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
// Peritoneal Dialysis Tools
// -------------------------------------------------------------------

const PD_PERITONITIS_DX_CALCULATOR: CalculatorDefinition = {
  id: 'pd-peritonitis-dx',
  title: 'PD Peritonitis Diagnosis',
  subtitle: 'ISPD 2-of-3 Criteria',
  description: 'Apply ISPD 2022 criteria for PD-associated peritonitis. Need 2 of 3 to diagnose.',
  fields: [
    { name: 'symptoms', label: 'Clinical features (cloudy effluent, abdominal pain, or fever)', type: 'toggle', points: 1 },
    { name: 'wbc', label: 'Effluent WBC >100/µL with >50% PMNs (after ≥2h dwell)', type: 'toggle', points: 1 },
    { name: 'culture', label: 'Positive effluent culture', type: 'toggle', points: 1 },
  ],
  results: [
    { min: 2, max: Infinity, label: 'Peritonitis confirmed', risk: 'Treat now', mortality: 'Start empiric IP antibiotics within 6 h. Cover gram-positive + gram-negative. Inoculate ≥5 mL effluent into blood culture bottles.', colorVar: '--color-danger' },
    { min: 1, max: 2, label: 'Indeterminate', risk: 'High suspicion', mortality: 'Single criterion is not enough but do not delay. If WBC pending or culture pending and patient looks sick — start empiric therapy.', colorVar: '--color-warning' },
    { min: 0, max: 1, label: 'No peritonitis', risk: 'Reassess', mortality: 'Look for non-infectious causes (eosinophilic peritonitis, chemical peritonitis, intra-abdominal pathology).', colorVar: '--color-primary' },
  ],
  thresholdNote: 'ISPD 2022: peritonitis diagnosed when 2 of 3 criteria are met. Effluent dwell must be ≥2 h for valid cell count.',
  citations: [
    'Li PK, et al. ISPD peritonitis guideline recommendations: 2022 update. Perit Dial Int. 2022;42(2):110-153.',
  ],
};

const PD_EMPIRIC_ABX_CALCULATOR: CalculatorDefinition = {
  id: 'pd-empiric-abx',
  title: 'PD Empiric IP Antibiotics',
  subtitle: 'ISPD 2022 dosing reference',
  description: 'IP antibiotic regimen for empiric PD peritonitis. Pick gram-positive + gram-negative coverage.',
  fields: [
    { name: 'mrsa', label: 'High MRSA prevalence center (>10% MRSA isolates)', type: 'toggle', points: 0 },
    { name: 'esbl', label: 'High ESBL prevalence center', type: 'toggle', points: 0 },
    { name: 'mono', label: 'Prefer monotherapy (cefepime)', type: 'toggle', points: 0 },
    { name: 'residual', label: 'Residual urine >100 mL/day', type: 'toggle', points: 0 },
  ],
  results: [],
  thresholdNote: 'Start within 6 h of diagnosis. Dwell ≥6 h for antibiotic-containing bag (CAPD) or daytime full-fill (APD).',
  citations: [
    'Li PK, et al. ISPD peritonitis guideline recommendations: 2022 update. Perit Dial Int. 2022;42(2):110-153.',
  ],
  computeResult: (values: Record<string, number>) => {
    const mrsa = values['mrsa'] || 0;
    const esbl = values['esbl'] || 0;
    const mono = values['mono'] || 0;
    const residual = values['residual'] || 0;

    if (mono) {
      const dose = residual ? '1.25 g IP once daily (loading + maintenance increased 25%)' : '1 g IP once daily';
      return {
        value: 'Cefepime mono',
        label: 'Cefepime Monotherapy',
        description: `**Cefepime ${dose}**\n\nNon-inferior to dual therapy in 2 RCTs. Add heparin 500 U/L to dialysate while effluent is cloudy. Dwell ≥6 h.`,
        colorVar: '--color-primary',
      };
    }

    const gp = mrsa ? 'Vancomycin IP 15-30 mg/kg every 5-7 days (load); trough 15-20 mg/L' : 'Cefazolin IP 15-20 mg/kg once daily';
    const gn = esbl ? 'Gentamicin IP 0.6 mg/kg once daily (avoid >3 weeks)' : 'Ceftazidime IP 1000-1500 mg once daily';
    const residualNote = residual ? '\n\n**Residual urine >100 mL/d:** increase loading + maintenance dose by 25%.' : '';

    return {
      value: 'Dual cover',
      label: 'Gram-positive + Gram-negative',
      description: `**Gram-positive:** ${gp}\n\n**Gram-negative:** ${gn}\n\nAdd heparin 500 U/L to dialysate while effluent is cloudy. Vancomycin + ceftazidime compatible in same 1 L bag but NEVER mix in same syringe.${residualNote}`,
      colorVar: '--color-primary',
    };
  },
};

const PD_HD_BRIDGE_CALCULATOR: CalculatorDefinition = {
  id: 'pd-hd-bridge',
  title: 'PD-to-HD Bridge Decision',
  subtitle: 'When to interrupt PD',
  description: 'Decide whether the patient needs to be bridged to hemodialysis now, or whether PD can continue with modifications.',
  fields: [
    { name: 'k', label: 'Severe hyperkalemia (K >6.5 + ECG changes)', type: 'toggle', points: 2 },
    { name: 'fluid', label: 'Refractory volume overload despite icodextrin/hypertonic exchanges', type: 'toggle', points: 2 },
    { name: 'refractory', label: 'Refractory peritonitis (no response after 5 days of appropriate IP abx)', type: 'toggle', points: 2 },
    { name: 'fungal', label: 'Fungal peritonitis confirmed', type: 'toggle', points: 2 },
    { name: 'leak', label: 'Symptomatic dialysate leak / large hydrothorax', type: 'toggle', points: 1 },
    { name: 'mechanical', label: 'Catheter failure not correctable in ED', type: 'toggle', points: 1 },
  ],
  results: [
    { min: 2, max: Infinity, label: 'Bridge to HD now', risk: 'Urgent', mortality: 'Place tunneled HD catheter or temporary internal jugular line. Continue treating the underlying cause; PD catheter removal indication if fungal or refractory peritonitis.', colorVar: '--color-danger' },
    { min: 1, max: 2, label: 'Consider HD bridge', risk: 'Likely', mortality: 'Discuss with nephrology. Most leak / mechanical issues can be temporized but if symptomatic, plan HD bridge while problem is corrected surgically.', colorVar: '--color-warning' },
    { min: 0, max: 1, label: 'Continue PD with modifications', risk: 'Low', mortality: 'Optimize current PD prescription. Add icodextrin, increase exchange frequency, treat underlying issue. No HD bridge required.', colorVar: '--color-primary' },
  ],
  thresholdNote: 'PD clears K+ at ~10-15 mEq/h vs HD 50-80 mEq/h. For life-threatening hyperkalemia, do not wait on PD.',
  citations: [
    'Li PK, et al. ISPD peritonitis guideline recommendations: 2022 update. Perit Dial Int. 2022;42(2):110-153.',
    'Mehrotra R, et al. The current state of peritoneal dialysis. J Am Soc Nephrol. 2016;27(11):3238-3252.',
  ],
};

// -------------------------------------------------------------------
// Pediatric Appendicitis Score (PAS) — Samuel 2002
// -------------------------------------------------------------------

const PEDS_APPENDICITIS_SCORE_CALCULATOR: CalculatorDefinition = {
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

const PRAM_SCORE_CALCULATOR: CalculatorDefinition = {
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

const PEDS_DKA_FLUID_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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
    } else if (weight <= 20) {
      maintHr = 40 + 2 * (weight - 10);
    } else {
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

const MUIR_CEREBRAL_EDEMA_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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
    } else if (majorCount >= 2) {
      diagnosed = true;
      triggerLabel = `${majorCount} major criteria`;
    } else if (majorCount >= 1 && minorCount >= 2) {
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
// Hepatitis / Elevated Liver Enzymes
// -------------------------------------------------------------------

const HEP_R_FACTOR_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

const HEP_GGT_SOURCE_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

const HEP_VIRAL_SEROLOGY_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
    const hbsag = values['hbsag'] || 0;
    const hbc = values['anti-hbc'] || 0;
    const hbs = values['anti-hbs'] || 0;
    const hcvAb = values['hcv-ab'] || 0;
    const hcvRna = values['hcv-rna'] || 0;

    const lines: string[] = [];

    // Hep B interpretation
    if (hbsag === 2 && hbc === 2) {
      lines.push('HEP B: Acute infection (HBsAg+ / anti-HBc IgM+).');
    } else if (hbsag === 2 && hbc === 3) {
      lines.push('HEP B: Chronic infection (HBsAg+ / anti-HBc IgG+ >6 mo).');
    } else if (hbsag === 2) {
      lines.push('HEP B: HBsAg+ — active infection; clarify acute vs chronic with anti-HBc IgM.');
    } else if (hbsag === 1 && hbs === 2 && (hbc === 2 || hbc === 3)) {
      lines.push('HEP B: Resolved past infection (anti-HBs+ and anti-HBc+, HBsAg−).');
    } else if (hbsag === 1 && hbs === 2 && hbc === 1) {
      lines.push('HEP B: Immune from vaccination (anti-HBs+ only).');
    } else if (hbsag === 1 && hbs === 1 && (hbc === 2 || hbc === 3)) {
      lines.push('HEP B: Isolated anti-HBc — window period, occult infection, or false positive. Consider HBV DNA.');
    } else if (hbsag === 1 && hbs === 1 && hbc === 1) {
      lines.push('HEP B: Susceptible (all negative) — candidate for vaccination.');
    }

    // Hep C interpretation
    if (hcvAb === 2 && hcvRna === 2) {
      lines.push('HEP C: Active infection (Ab+ / RNA+).');
    } else if (hcvAb === 2 && hcvRna === 1) {
      lines.push('HEP C: Past/cleared or treated (Ab+ / RNA−).');
    } else if (hcvAb === 2 && hcvRna === 0) {
      lines.push('HEP C: Ab+ — confirm activity with HCV RNA.');
    } else if (hcvAb === 1) {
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

const HEP_KINGS_COLLEGE_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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
// FACIAL PERIPHERAL NERVE BLOCK CALCULATORS (added 2026-06-20)
// -------------------------------------------------------------------

// 1) Maximum safe local-anesthetic dose (weight-based, by agent ± epinephrine)
const FNB_LA_MAX_DOSE_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
    const weight = values['weight'] || 0;
    const mgPerKg = (values['agent'] || 0) / 10; // 45→4.5, 70→7, 25→2.5, 30→3
    const mgPerMl = (values['conc'] || 0) / 10;   // 25→2.5, 50→5, 100→10, 200→20
    if (![weight, mgPerKg, mgPerMl].every(Number.isFinite) || weight <= 0 || mgPerKg <= 0 || mgPerMl <= 0) {
      return {
        value: '--',
        label: 'Enter values',
        description: 'Enter weight, agent, and concentration to calculate the maximum dose.',
        colorVar: '--color-text-muted',
      };
    }
    const validStrengths: Record<number, number[]> = { 45: [50, 100, 200], 70: [50, 100, 200], 25: [25, 50], 30: [25, 50] };
    if (!validStrengths[values.agent]?.includes(values.conc)) return { value: '--', label: 'Confirm agent and strength', description: 'Choose a listed strength matching the selected injectable anesthetic on the vial.', colorVar: '--color-warning' };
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
const FNB_LAST_LIPID_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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
    const bolusMl = Math.round(1.5 * weight * 10) / 10;        // 1.5 mL/kg
    const infRateMlMin = Math.round(0.25 * weight * 10) / 10;  // 0.25 mL/kg/min
    const maxMl = Math.round(12 * weight);                      // ~12 mL/kg upper limit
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
const FNB_BLOCK_SELECTOR_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
    const r = values['region'] || 0;
    if (r <= 0) {
      return { value: '--', label: 'Select a region', description: 'Choose the wound region to see the target nerve and landmark.', colorVar: '--color-text-muted' };
    }
    const map: Record<number, { block: string; nerve: string; landmark: string }> = {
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
const DNB_LA_MAX_DOSE_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
    const weight = values['weight'] || 0;
    const mgPerKg = (values['agent'] === 71 ? 70 : (values['agent'] || 0)) / 10; // 70→7, 45→4.5, 30→3
    const mgPerMl = (values['conc'] || 0) / 10;   // 50→5, 200→20, 400→40
    if (![weight, mgPerKg, mgPerMl].every(Number.isFinite) || weight <= 0 || mgPerKg <= 0 || mgPerMl <= 0) {
      return {
        value: '--',
        label: 'Enter values',
        description: 'Enter weight, agent, and concentration to calculate the maximum dose and cartridge count.',
        colorVar: '--color-text-muted',
      };
    }
    const validStrengths: Record<number, number[]> = { 45: [200], 70: [200], 71: [400], 30: [50] };
    if (!validStrengths[values.agent]?.includes(values.conc)) return { value: '--', label: 'Confirm agent and strength', description: 'Choose a listed strength matching the selected injectable anesthetic on the vial.', colorVar: '--color-warning' };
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
const DNB_VOLUME_TRACKER_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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
    const validStrengths: Record<number, number[]> = { 45: [200], 70: [200], 71: [400], 30: [50] };
    if (!validStrengths[values.agent]?.includes(values.conc)) return { value: '--', label: 'Confirm agent and strength', description: 'Choose a listed strength matching the selected injectable anesthetic on the vial.', colorVar: '--color-warning' };
    const capMg = values['agent'] === 30 ? 90 : laCapMg(values['agent'] === 71 ? 70 : (values['agent'] || 0));
    const capped = weight * mgPerKg > capMg;
    const maxMg = Math.min(weight * mgPerKg, capMg);
    const givenMg = cartridges * 1.8 * mgPerMl;
    const pct = Math.round((givenMg / maxMg) * 100);
    let label: string;
    let colorVar: string;
    if (pct < 50) { label = 'Well Within Limit'; colorVar = '--color-primary'; }
    else if (pct < 80) { label = 'Approaching Limit'; colorVar = '--color-warning'; }
    else if (givenMg < maxMg) { label = 'Near ceiling: reassess'; colorVar = '--color-danger'; }
    else { label = 'At / Over Limit: STOP'; colorVar = '--color-danger'; }
    return {
      value: `${pct}% of max`,
      label,
      description: `**GIVEN:** ${Math.round(givenMg)} mg (${cartridges} cartridges × 1.8 mL × ${mgPerMl} mg/mL)\n\n**MAXIMUM:** ${Math.round(maxMg)} mg (${capped ? 'adult cap' : `${weight} kg × ${mgPerKg} mg/kg`})\n\n**REMAINING CEILING:** ${floorVolume(Math.max(0, maxMg - givenMg) / mgPerMl)} mL (cc) = ${Math.max(0, maxMg - givenMg)} mg (~${Math.max(0, Math.floor((maxMg - givenMg) / (1.8 * mgPerMl)))} more cartridges)\n\n${givenMg >= maxMg ? '**WARNING:** At or over the maximum: stop injecting; watch for LAST.' : 'Continue to aspirate before every injection and use the smallest effective volume.'}`,
      colorVar,
    };
  },
};

// 3) LAST rescue — 20% lipid emulsion dosing (shared regimen)
const DNB_LAST_LIPID_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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
    const bolusMl = Math.round(1.5 * weight * 10) / 10;        // 1.5 mL/kg
    const infRateMlMin = Math.round(0.25 * weight * 10) / 10;  // 0.25 mL/kg/min
    const maxMl = Math.round(12 * weight);                      // ~12 mL/kg upper limit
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
const DNB_BLOCK_SELECTOR_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
    const r = values['region'] || 0;
    if (r <= 0) {
      return { value: '--', label: 'Select a tooth/region', description: 'Choose the tooth or region to see the target nerve and landmark.', colorVar: '--color-text-muted' };
    }
    const map: Record<number, { block: string; nerve: string; landmark: string }> = {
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

// -------------------------------------------------------------------
// PUQE Score — Pregnancy-Unique Quantification of Emesis (HG severity)
// -------------------------------------------------------------------

const PUQE_CALCULATOR: CalculatorDefinition = {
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

const CVS_ROME_IV_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

// -------------------------------------------------------------------
// Wave C — Tier 1 arithmetic calculators (added 2026-08-23)
// Backfills nine dead calculatorLinks IDs. All Pattern B (formula), results: [].
// Spec + anti-fabrication audit: .research/calc-backfill/tier1-arithmetic.md
// -------------------------------------------------------------------

// -------------------------------------------------------------------
// Gestational Age Calculator
// -------------------------------------------------------------------

const GESTATIONAL_AGE_CALCULATOR: CalculatorDefinition = {
  id: 'gestational-age',
  title: 'Gestational Age Calculator',
  subtitle: 'LMP, first-trimester CRL, or known EDD',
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
  computeResult: (values: Record<string, number>) => {
    const method = values['method'] || 1;
    const lmpDays = values['days-since-lmp'] || 0;
    const crl = values['crl'] || 0;
    const toEdd = values['days-to-edd'] || 0;

    const muted = (label: string, description: string) => ({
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

    let gaDays: number;
    let sourceLine: string;
    if (method === 2) {
      // Robinson-Fleming
      gaDays = 8.052 * Math.sqrt(crl * 1.037) + 23.73;
      sourceLine = `Robinson-Fleming from CRL **${crl} mm**`;
    } else if (method === 3) {
      gaDays = 280 - toEdd;
      sourceLine = `From a known EDD **${toEdd} day${Math.abs(toEdd) === 1 ? '' : 's'} away**`;
    } else {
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
    let thisPatient: string;
    let colorVar: string;
    if (wk >= 24) {
      thisPatient = '**≥24 weeks** — RhoGAM 300 mcg. Potentially viable: continuous fetal monitoring for at least 4 hours after trauma, and resuscitative hysterotomy is on the table in maternal arrest.';
      colorVar = '--color-decision-active';
    } else if (wk >= 20) {
      thisPatient = '**20–24 weeks** — RhoGAM 300 mcg. Viability grey zone: OB at the bedside, monitoring decisions are individualized.';
      colorVar = '--color-warning';
    } else if (wk >= 12) {
      thisPatient = '**12–20 weeks** — RhoGAM 300 mcg. Fetus is not viable: resuscitate the mother, and the mother only.';
      colorVar = '--color-primary';
    } else {
      thisPatient = '**<12 weeks** — RhoGAM 50 mcg is sufficient (300 mcg is also acceptable and is what most EDs stock). Fetus is not viable.';
      colorVar = '--color-primary';
    }

    // ACOG CO 700 Table 1 redating rule — only meaningful when both LMP and CRL are present.
    let redating = '';
    if (method === 1 && crl >= 10 && crl <= 84) {
      const crlDays = 8.052 * Math.sqrt(crl * 1.037) + 23.73;
      const discrepancy = Math.abs(crlDays - lmpDays);
      const lmpWk = lmpDays / 7;
      let allowed: number;
      if (lmpWk < 9) allowed = 5;
      else if (lmpWk < 16) allowed = 7;
      else if (lmpWk < 22) allowed = 10;
      else if (lmpWk < 28) allowed = 14;
      else allowed = 21;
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
// Pediatric ETT Size Calculator
// -------------------------------------------------------------------

const PEDS_ETT_SIZE_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

const ROCKALL_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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
    if (score >= 4) colorVar = '--color-danger';
    else if (score >= 2) colorVar = '--color-warning';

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

const FORREST_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
    const sel = values['forrest-class'] || 0;

    if (sel === 0) {
      return {
        value: '\u2014',
        label: 'Select the endoscopic finding',
        description: '**FORREST CLASSIFICATION**\n\nSelect the endoscopic stigmata of recent haemorrhage seen at EGD.\n\n**NOTE**\n\u2022 Forrest is a **descriptive endoscopic classification, not a validated score**. It cannot be summed or totalled.\n\u2022 It requires direct endoscopic visualization \u2014 it cannot be applied pre-endoscopy.',
        colorVar: '--color-text-muted',
      };
    }

    const data: Record<number, { cls: string; rebleed: string; appearance: string; therapy: string; ppi: string; dispo: string; colorVar: string }> = {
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
// PECARN Cervical Spine Rule — id: 'cspine-pecarn'
// Tree: cervical-spine.ts → cspine-pediatric
// HIERARCHICAL TIERED RULE, NOT A SUM. One high-risk factor overrides
// any number of intermediate factors.
// -------------------------------------------------------------------

const CSPINE_PECARN_CALCULATOR: CalculatorDefinition = {
  id: 'cspine-pecarn',
  title: 'PECARN C-Spine Rule',
  subtitle: 'Cervical spine imaging in children after blunt trauma (Leonard 2024)',
  description: 'Hierarchical imaging rule for cervical spine injury in children aged 0-17 after blunt trauma. This is NOT a point score \u2014 any single high-risk factor overrides any number of intermediate factors.',
  fields: [
    { name: 'gcs-3-8', label: 'HIGH RISK \u2014 GCS 3-8', type: 'toggle', points: 1 },
    { name: 'unresponsive', label: 'HIGH RISK \u2014 Unresponsive on AVPU (U)', type: 'toggle', points: 1 },
    { name: 'abc-abnormal', label: 'HIGH RISK \u2014 Abnormal airway, breathing, or circulation findings', type: 'toggle', points: 1 },
    { name: 'focal-deficit', label: 'HIGH RISK \u2014 Focal neurologic deficit', type: 'toggle', points: 1, description: 'Paresthesia, numbness, or weakness' },
    { name: 'neck-pain', label: 'INTERMEDIATE \u2014 Neck pain', type: 'toggle', points: 1 },
    { name: 'altered-ms', label: 'INTERMEDIATE \u2014 Altered mental status', type: 'toggle', points: 1, description: 'GCS 9-14, AVPU V or P, or other signs of AMS' },
    { name: 'substantial-head', label: 'INTERMEDIATE \u2014 Substantial head injury', type: 'toggle', points: 1, description: 'Substantial = requiring inpatient admission or surgical intervention' },
    { name: 'substantial-torso', label: 'INTERMEDIATE \u2014 Substantial torso injury', type: 'toggle', points: 1, description: 'Substantial = requiring inpatient admission or surgical intervention' },
    { name: 'midline-tender', label: 'INTERMEDIATE \u2014 Midline neck tenderness', type: 'toggle', points: 1 },
  ],
  results: [],
  thresholdNote: 'Derived and validated in 22,430 children aged 0-17 evaluated for blunt trauma at 18 PECARN EDs (Leonard 2024); CSI prevalence 1.9%. NO EXTERNAL VALIDATION YET \u2014 derivation and validation cohorts came from the same dataset. Do NOT apply to: penetrating-only trauma; children with predisposing conditions (trisomy 21, Klippel-Feil, achondroplasia, other congenital or acquired cervical spine anomalies); or suspected non-accidental trauma (not validated). Performance is lower when factors are assessed by EMS prehospital (sensitivity 88.5%). "Substantial" head or torso injury means injury requiring inpatient admission or surgical intervention. In the intermediate tier, plain radiographs \u2014 not CT \u2014 are the recommended first study. Not the same rule as PECARN head injury (Kuppermann 2009) or NEXUS. "Diving", "axial load", and "predisposing condition" appear in the 2011 case-control precursor and are NOT variables in the final 2024 rule.',
  citations: [
    'Leonard JC, Harding M, Cook LJ, et al. PECARN prediction rule for cervical spine imaging of children presenting to the emergency department with blunt trauma: a multicentre prospective observational study. Lancet Child Adolesc Health. 2024;8(7):482-490. PMID 38843852. (Erratum: Lancet Child Adolesc Health. 2024;8(12):e17) \u2014 derivation and validation',
    'Leonard JC, Kuppermann N, Olsen C, et al. Factors associated with cervical spine injury in children after blunt trauma. Ann Emerg Med. 2011;58(2):145-155. PMID 21035905 \u2014 precursor case-control study (superseded)',
    'Patel MB, Humble SS, Cullinane DC, et al. Cervical spine collar clearance in the obtunded adult blunt trauma patient: a systematic review and practice management guideline from EAST. J Trauma Acute Care Surg. 2015;78(2):430-441. PMID 25757133',
  ],
  computeResult: (values: Record<string, number>) => {
    const high: Array<[string, string]> = [
      ['gcs-3-8', 'GCS 3-8'],
      ['unresponsive', 'Unresponsive on AVPU (U)'],
      ['abc-abnormal', 'Abnormal airway, breathing, or circulation findings'],
      ['focal-deficit', 'Focal neurologic deficit'],
    ];
    const inter: Array<[string, string]> = [
      ['neck-pain', 'Neck pain'],
      ['altered-ms', 'Altered mental status'],
      ['substantial-head', 'Substantial head injury'],
      ['substantial-torso', 'Substantial torso injury'],
      ['midline-tender', 'Midline neck tenderness'],
    ];

    const highPresent = high.filter((f) => values[f[0]]).map((f) => f[1]);
    const interPresent = inter.filter((f) => values[f[0]]).map((f) => f[1]);

    let tier: string;
    let risk: string;
    let imaging: string;
    let colorVar: string;

    if (highPresent.length > 0) {
      tier = 'HIGH RISK';
      risk = '12.1';
      imaging = '**CT cervical spine**';
      colorVar = '--color-danger';
    } else if (interPresent.length > 0) {
      tier = 'INTERMEDIATE RISK';
      risk = '2.8';
      imaging = '**Plain cervical radiographs** \u2014 CT only if the radiographs are abnormal or technically inadequate';
      colorVar = '--color-warning';
    } else {
      tier = 'LOW RISK';
      risk = '0.2';
      imaging = '**No imaging** \u2014 clinical clearance';
      colorVar = '--color-primary';
    }

    let factors = '';
    if (highPresent.length > 0) {
      factors += '\u2022 **High risk:** ' + highPresent.join(', ') + '\n';
    }
    if (interPresent.length > 0) {
      factors += '\u2022 **Intermediate:** ' + interPresent.join(', ') + '\n';
    }
    if (factors === '') {
      factors = '\u2022 None selected \u2014 confirm you have assessed all nine variables before clearing the collar\n';
    }

    let body = '**PECARN C-SPINE RULE: ' + tier + '**\n\n';
    body += '**CERVICAL SPINE INJURY RISK: ' + risk + '%**\n\n';
    body += '**RECOMMENDED IMAGING**\n\u2022 ' + imaging + '\n\n';
    body += '**FACTORS PRESENT**\n' + factors + '\n';
    body += '**RULE PERFORMANCE**\n';
    body += '\u2022 Sensitivity **94.3%** \u00b7 Specificity **60.4%** \u00b7 NPV **99.9%**\n';
    body += '\u2022 Derived and validated in **22,430 children aged 0-17** at 18 PECARN emergency departments; 433 (1.9%) had cervical spine injury\n\n';
    body += '**IMPORTANT**\n';
    body += '\u2022 This is a **hierarchical rule, not a point score** \u2014 a single high-risk factor overrides any number of intermediate factors.\n';
    body += '\u2022 Not the same as the PECARN head injury rule or NEXUS.\n';
    body += '\u2022 No external validation yet \u2014 derivation and validation cohorts came from the same dataset.';

    return {
      value: tier === 'HIGH RISK' ? 'CT' : tier === 'INTERMEDIATE RISK' ? 'XR' : 'NO IMAGING',
      label: tier + ' \u2014 CSI risk ' + risk + '%',
      description: body,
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

const OHSS_VTE_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
    const primary: Array<[string, string]> = [
      ['severe-critical-ohss', 'Severe or critical OHSS'],
      ['admitted', 'OHSS requiring hospital admission'],
      ['outpatient-severe', 'Outpatient severe OHSS'],
    ];
    const modifiers: Array<[string, string]> = [
      ['pregnancy', 'Conception achieved / pregnancy ongoing'],
      ['reduced-mobility', 'Reduced mobility or bed rest'],
      ['thrombophilia', 'Known thrombophilia or personal/family history of VTE'],
      ['hemoconcentration', 'Hct >45% or WBC >15,000'],
      ['obesity', 'BMI >30'],
      ['age-35', 'Age >35'],
    ];

    const primPresent = primary.filter((f) => values[f[0]]).map((f) => f[1]);
    const modPresent = modifiers.filter((f) => values[f[0]]).map((f) => f[1]);

    let status: string;
    let label: string;
    let colorVar: string;

    if (primPresent.length > 0) {
      status = 'INDICATED';
      label = 'THROMBOPROPHYLAXIS INDICATED';
      colorVar = '--color-danger';
    } else if (modPresent.length >= 2) {
      status = 'CONSIDER';
      label = 'CONSIDER THROMBOPROPHYLAXIS \u2014 individualize';
      colorVar = '--color-warning';
    } else {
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

// -------------------------------------------------------------------
// GI Foreign Body Triage — id: 'gifb-object-risk'
// Tree: gi-foreign-body.ts → gifb-start
// ESGE 2016 / ASGE timing categories. Guideline consensus, NOT a score.
// -------------------------------------------------------------------

const GIFB_OBJECT_RISK_CALCULATOR: CalculatorDefinition = {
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
  computeResult: (values: Record<string, number>) => {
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

    let tier: string;
    let timing: string;
    let colorVar: string;
    const actions: string[] = [];

    if (obj === 7) {
      tier = 'BODY PACKER \u2014 SEPARATE PROTOCOL';
      timing = 'do NOT attempt endoscopic retrieval';
      colorVar = '--color-danger';
      actions.push('**Endoscopic retrieval is contraindicated** \u2014 packet rupture risk');
      actions.push('Whole-bowel irrigation and observation per toxicology protocol; surgical retrieval if a packet ruptures or obstructs');
      actions.push('Consult toxicology and surgery early');
    } else if (obj === 3 && loc === 3) {
      tier = 'SURGICAL EMERGENCY';
      timing = 'immediate surgical consultation';
      colorVar = '--color-danger';
      actions.push('**Multiple magnets beyond endoscopic reach** \u2014 pressure necrosis, fistula, and perforation occur between the magnets across bowel loops');
      actions.push('Immediate surgical consultation; serial radiographs at best, laparotomy/laparoscopy if not progressing or symptomatic');
    } else if (symptomatic && loc === 3) {
      tier = 'SURGICAL EMERGENCY';
      timing = 'immediate surgical consultation';
      colorVar = '--color-danger';
      actions.push('**Symptomatic foreign body beyond endoscopic reach** \u2014 assume perforation or obstruction until proven otherwise');
      actions.push('CT abdomen/pelvis; immediate surgical consultation');
    } else if (obj === 1 && loc === 1) {
      tier = 'EMERGENT';
      timing = 'endoscopy preferably within 2 h, at the latest within 6 h';
      colorVar = '--color-danger';
      actions.push('**Esophageal button battery is a surgical emergency.** Liquefactive necrosis begins within 2 h');
      actions.push('Mobilize endoscopy now. Nothing else by mouth');
    } else if (obstruction) {
      tier = 'EMERGENT';
      timing = 'endoscopy preferably within 2 h, at the latest within 6 h';
      colorVar = '--color-danger';
      actions.push('**Complete esophageal obstruction** \u2014 the patient cannot handle secretions; aspiration risk');
      actions.push('Mobilize endoscopy now; protect the airway');
    } else if (obj === 2 && loc === 1) {
      tier = 'EMERGENT';
      timing = 'endoscopy preferably within 2 h, at the latest within 6 h';
      colorVar = '--color-danger';
      actions.push('**Sharp-pointed object in the esophagus** \u2014 highest perforation risk site');
      actions.push('Mobilize endoscopy now');
    } else if (loc === 1) {
      tier = 'URGENT';
      timing = 'endoscopy within 24 h';
      colorVar = '--color-warning';
      actions.push('Any esophageal foreign body should be removed within 24 h \u2014 impaction beyond that raises perforation risk');
      actions.push('Keep NPO; reassess for progression to complete obstruction');
    } else if (loc === 2 && (obj === 1 || obj === 2 || obj === 3 || obj === 5 || obj === 6)) {
      tier = 'URGENT';
      timing = 'endoscopy within 24 h';
      colorVar = '--color-warning';
      actions.push('**Gastric ' + objLabels[obj].toLowerCase() + '** \u2014 will not safely pass, or carries unacceptable risk if it does');
      actions.push('Endoscopic retrieval within 24 h');
    } else if (loc === 2) {
      tier = 'NON-URGENT';
      timing = 'endoscopy within 72 h';
      colorVar = '--color-primary';
      actions.push('Medium-sized blunt object in the stomach \u2014 retrieve within 72 h if it has not passed');
      actions.push('Repeat radiograph to confirm progression before committing to endoscopy');
    } else if (obj === 1 || obj === 3) {
      tier = 'URGENT';
      timing = 'urgent surgical/GI consultation';
      colorVar = '--color-warning';
      actions.push('**Batteries and magnets are never simply observed.** Beyond the pylorus, involve surgery and follow with serial radiographs');
      actions.push('Intervene for any symptom or for failure to progress');
    } else if (obj === 2) {
      tier = 'CLOSE FOLLOW-UP';
      timing = 'daily radiographs while the object is in transit';
      colorVar = '--color-warning';
      actions.push('Sharp object beyond endoscopic reach \u2014 **perforation risk up to 35%** if allowed to pass');
      actions.push('Daily radiographs; surgical consultation if it fails to progress over 3 days or the patient develops symptoms');
    } else {
      tier = 'OBSERVE';
      timing = 'outpatient observation';
      colorVar = '--color-primary';
      actions.push('Asymptomatic blunt object beyond the pylorus \u2014 **95% pass spontaneously**');
      actions.push('Strain stools; repeat radiograph if no progression over 3 days or if symptoms develop');
    }

    let body = '**' + tier + ': ' + timing + '**\n\n';
    body += '**OBJECT: ' + objLabels[obj] + ' \u00b7 LOCATION: ' + locLabels[loc] + '**\n';
    if (obstruction) body += '\u2022 Complete esophageal obstruction present\n';
    if (symptomatic) body += '\u2022 Symptomatic\n';
    body += '\n**ACTION**\n';
    for (const a of actions) body += '\u2022 ' + a + '\n';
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

    const shortMap: Record<string, string> = {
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

const OHSS_FLUID_CALCULATOR: CalculatorDefinition = {
  id: 'ohss-fluid',
  title: 'OHSS Fluid & Electrolyte Guide',
  subtitle: 'Oral first \u00b7 never diuretics \u00b7 no invented volumes',
  description:
    'Fluid and electrolyte management in ovarian hyperstimulation syndrome. **She looks wet and is intravascularly dry.** This calculator deliberately prints no IV bolus volume, no albumin trigger, no paracentesis volume and no CVP target, because no guideline source for any of them was located \u2014 see the notes on each block.',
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
      description:
        'Able to drink to thirst and keep it down. RCOG: oral replacement guided by thirst is the most physiological approach; IV crystalloid is for women who cannot maintain adequate oral intake.',
    },
  ],
  results: [],
  thresholdNote:
    '**OHSS ascites is not volume overload \u2014 she looks wet and is intravascularly dry.** VEGF-mediated capillary leak means total body water is high while circulating volume is low. **Never give diuretics for OHSS ascites**: they deplete intravascular volume further, drive the haematocrit up, worsen hemoconcentration, convert prerenal azotaemia into AKI, and increase an already high arterial and venous thrombotic risk. RCOG allows one narrow exception \u2014 persistent oliguria despite adequate fluid replacement **and** drainage of ascites, **in a multidisciplinary setting only.** **Oral fluid guided by thirst is first-line**, at least ~1 litre/day; IV crystalloid is for women who cannot maintain oral intake, and vigorous crystalloid can worsen the ascites. **No guideline specifies an IV bolus volume in OHSS.** Albumin 25% 50-100 g over 4 hours, repeatable 4- to 12-hourly, is **RCOG evidence level 4 and ASRM Grade C** \u2014 an option rather than a mandate, and **no published threshold triggers it.** Haematocrit >45% is severe and >55% is critical (RCOG Table 3); **the creatinine bands come from Navot 1992, not from RCOG \u2014 RCOG Table 3 has no creatinine criterion.** Paracentesis is indicated for tense painful ascites, respiratory compromise, or oliguria despite adequate volume replacement \u2014 ultrasound-guided, with **no guideline-specified volume or rate.** No NSAIDs. VTE prophylaxis for all moderate-severe OHSS.',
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

    const reject = (label: string, description: string) => ({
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
      return reject(
        'Check the haematocrit units',
        '**CHECK THE HAEMATOCRIT UNITS**\n\nYou entered **' + hct + '**. Enter haematocrit as a percentage: **' + Math.round(hct * 100) + '**.\n\nRCOG Green-top 5 writes haematocrit in fraction notation (>0.45 severe, >0.55 critical). This field expects percent.',
      );
    }
    if (hct > 0 && (hct < 15 || hct > 70)) {
      return reject(
        'Haematocrit outside a plausible range',
        '**CHECK THE HAEMATOCRIT**\n\nYou entered **' + hct + '%**, which is outside the range this calculator will act on (15-70%). Re-check the value and the units before proceeding.',
      );
    }
    if (wt > 200) {
      return reject(
        'Check the weight units',
        '**CHECK THE WEIGHT UNITS**\n\nYou entered **' + wt + '**. That looks like pounds. Enter kilograms (lb \u00f7 2.205 \u2248 **' + Math.round(wt / 2.205) + ' kg**).',
      );
    }
    if (wt > 0 && wt < 35) {
      return reject(
        'Weight outside this population',
        '**CHECK THE WEIGHT**\n\nYou entered **' + wt + ' kg**, which is outside the post-ART adult population this consult describes. Re-check the value.',
      );
    }
    if (cr > 20) {
      return reject(
        'Check the creatinine units',
        '**CHECK THE CREATININE UNITS**\n\nYou entered **' + cr + '**. That looks like \u00b5mol/L. Enter mg/dL (\u00b5mol/L \u00f7 88.4 \u2248 **' + (cr / 88.4).toFixed(2) + ' mg/dL**).',
      );
    }

    // ---- GUARD --------------------------------------------------------------
    if (severity === 0 || hct <= 0 || wt <= 0) {
      const missing: string[] = [];
      if (severity === 0) missing.push('severity');
      if (hct <= 0) missing.push('haematocrit');
      if (wt <= 0) missing.push('weight');
      return {
        value: '\u2014',
        label: 'Enter severity, haematocrit and weight',
        description:
          '**ENTER SEVERITY, HAEMATOCRIT AND WEIGHT**\n\nMissing: **' + missing.join('**, **') + '**.\n\n' +
          'This calculator will not produce a partial fluid plan. OHSS fluid decisions turn on the haematocrit and the urine output together; either one alone is misleading.\n\n' +
          '**REGARDLESS OF THE NUMBERS \u2014 NO DIURETICS.** OHSS ascites is not volume overload. That decision does not wait for labs.',
        colorVar: '--color-text-muted',
      };
    }

    const sevName = severity === 4 ? 'CRITICAL' : severity === 3 ? 'SEVERE' : severity === 2 ? 'MODERATE' : 'MILD';
    const uopMeasured = uop !== 0 && uop !== 9;
    const oliguric = uopMeasured && uop >= 3;
    const anuric = uopMeasured && uop === 4;

    const parts: string[] = [];

    // ---- HEADER LINE --------------------------------------------------------
    const hdr: string[] = [];
    hdr.push('Haematocrit **' + hct + '%**' + (hct > 55 ? ' (RCOG **critical** >55%)' : hct > 45 ? ' (RCOG **severe** >45%)' : ' (below the RCOG severe threshold of 45%)'));
    if (cr > 0) {
      hdr.push(
        'Creatinine **' + cr + ' mg/dL**' +
          (cr > 1.6
            ? ' (**Navot 1992 critical band >1.6** \u2014 not an RCOG criterion)'
            : cr >= 1.0
              ? ' (**Navot 1992 severe band 1.0-1.5** \u2014 not an RCOG criterion)'
              : ''),
      );
    }
    if (uopMeasured) {
      hdr.push(
        'Urine output: **' +
          (uop === 4 ? 'anuria' : uop === 3 ? 'oliguria <30 mL/hr' : uop === 2 ? '<0.5 mL/kg/hr but \u226530 mL/hr' : 'adequate \u22650.5 mL/kg/hr') +
          '**' +
          (uop === 1 && wt > 0 ? ' (\u2265 ' + Math.round(wt * 0.5) + ' mL/hr at ' + wt + ' kg)' : ''),
      );
    }
    hdr.push('Weight **' + wt + ' kg**');
    parts.push(hdr.join(' \u00b7 '));

    // ---- STEP 1: DISPOSITION ------------------------------------------------
    let dispo: string;
    if (severity === 4) {
      dispo =
        '**CRITICAL OHSS \u2014 ADMIT, ALWAYS.** Critical OHSS is an absolute admission criterion (RCOG). Involve the fertility team and critical care.';
    } else if (severity === 3) {
      dispo =
        '**SEVERE OHSS.** RCOG: outpatient management is appropriate for mild or moderate OHSS **and in selected cases of severe OHSS.** Admit if she cannot achieve satisfactory pain control, cannot maintain adequate fluid intake because of nausea, is worsening despite outpatient intervention, or cannot attend regular outpatient follow-up.' +
        (oral ? '' : ' **She is not tolerating oral intake \u2014 that is an admission criterion in itself.**');
    } else {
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
    } else {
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
    parts.push(
      '**STEP 3 \u2014 DO NOT GIVE DIURETICS**\n' +
        '**She looks fluid-overloaded and she is intravascularly dry.** VEGF-driven capillary leak has moved fluid into the peritoneum and pleura: total body water is high, circulating volume is low. **OHSS ascites is not volume overload.**\n' +
        '\u2022 Diuresis raises the haematocrit further, worsens hemoconcentration, converts prerenal azotaemia into **acute kidney injury**, and increases an already elevated **arterial and venous** thrombotic risk\n' +
        '\u2022 RCOG (level 3): *"Diuretics should be avoided as they further deplete intravascular volume."*\n' +
        '\u2022 *Fine print, and no wider than this:* they *"may have a role in a multidisciplinary setting if oliguria persists despite adequate fluid replacement and drainage of ascites."* That means fertility plus nephrology or critical care \u2014 **not a solo ED or ward decision**, and not before ascites has been drained.',
    );

    // ---- STEP 4: ALBUMIN ----------------------------------------------------
    let alb =
      '**ALBUMIN IS AN OPTION, NOT A MANDATE \u2014 AND THIS CALCULATOR WILL NOT TELL YOU WHEN TO GIVE IT.**\n' +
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
    let para: string;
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
    } else {
      para =
        'Not indicated at ' + sevName.toLowerCase() + ' severity. The RCOG indications are tense painful ascites, respiratory compromise, or oliguria despite adequate volume replacement \u2014 all of which sit in severe or critical OHSS.';
    }
    parts.push('**STEP 5 \u2014 PARACENTESIS**\n' + para);

    // ---- STEP 6: LAB BANDS --------------------------------------------------
    parts.push(
      '**STEP 6 \u2014 WHICH NUMBERS MEAN WHAT, AND WHERE THEY COME FROM**\n' +
        '**RCOG Green-top 5 Table 3:** haematocrit **>45%** severe, **>55%** critical \u00b7 sodium **<135 mmol/l** \u00b7 potassium **>5 mmol/l** \u00b7 serum albumin **<35 g/l** \u00b7 osmolality **<282 mOsm/kg** \u00b7 WCC **>25,000/ml** critical \u00b7 urine output **<300 mL/day or <30 mL/hour** \u00b7 ovaries usually **>12 cm**.\n' +
        '**Navot 1992 (PMID 1633889), NOT RCOG:** creatinine **1.0-1.5 mg/dL** severe and **>1.6 mg/dL** critical \u00b7 creatinine clearance **<50 mL/min** critical \u00b7 WCC **>15,000** severe.\n' +
        '\u2022 **RCOG Table 3 contains no creatinine criterion at all.** Every creatinine number in this app traces to Navot, and is labelled that way above so you can weigh it accordingly.\n' +
        '\u2022 **No CVP target is shown.** CVP 8-12 mmHg appears in no OHSS guideline located, and CVP as a volume-responsiveness target is broadly discredited in general critical care.\n' +
        '\u2022 **No fluid deficit is calculated from the haematocrit.** There is no validated haematocrit-to-volume-deficit equation in OHSS, and capillary leak invalidates the usual hemoconcentration arithmetic. A weight \u00d7 \u0394haematocrit number would look legitimate and would be invented.',
    );

    // ---- STEP 7: MONITORING -------------------------------------------------
    parts.push(
      '**STEP 7 \u2014 MONITORING**\n' +
        '**RCOG, verbatim:** *"Body weight, abdominal girth, and fluid intake and output should be measured on a daily basis, along with full blood count, haematocrit, serum electrolytes, osmolality and liver function tests."* Inpatients *"should be assessed at least once daily."* Outpatient *"review every 2-3 days is likely to be adequate."*\n' +
        '\u2022 The more intensive schedule carried elsewhere in this consult \u2014 haematocrit q6-12h, hourly urine output, daily weights \u2014 is **practice-derived, not RCOG-sourced.** It is defensible ICU-level practice for critical OHSS; it is not a guideline requirement.' +
        (uopMeasured
          ? ''
          : '\n\u2022 **Start measuring urine output.** Every escalation decision below severity 4 turns on it.'),
    );

    // ---- STEP 8: ALWAYS-ON --------------------------------------------------
    parts.push(
      '**STEP 8 \u2014 ALWAYS, AT EVERY SEVERITY**\n' +
        '\u2022 **VTE prophylaxis** for all moderate-severe OHSS. RCOG defers the detail to Green-top 37a; the specific **enoxaparin 40 mg SC daily** carried in this consult was **not independently verified against 37a** in the research behind this calculator \u2014 treat it as this consult\u2019s number, and check it against your local thromboprophylaxis guidance.\n' +
        '\u2022 **NO NSAIDs.** RCOG: *"Analgesia with paracetamol and opiates, if required, is appropriate, while NSAIDs should be avoided as they may compromise renal function."*\n' +
        '\u2022 **Unilateral pain in an enlarged ovary is torsion until disproved.**\n' +
        '\u2022 **No dopamine dose is offered.** RCOG describes only *"small nonrandomised studies"*, and only *"in the multidisciplinary setting under close monitoring."*',
    );

    // ---- BADGE + COLOR ------------------------------------------------------
    const colorVar =
      severity === 4 || hct > 55 || anuric
        ? '--color-danger'
        : severity === 3 || hct > 45 || oliguric || cr >= 1.0 || !oral
          ? '--color-warning'
          : '--color-primary';

    const label =
      severity === 4
        ? 'Critical OHSS \u2014 admit'
        : severity === 3
          ? 'Severe OHSS' + (oral ? ' \u2014 oral fluid first' : ' \u2014 admit, not tolerating oral intake')
          : sevName.charAt(0) + sevName.slice(1).toLowerCase() + ' OHSS \u2014 oral fluid guided by thirst';

    return { value: sevName, label, description: parts.join('\n\n'), colorVar };
  },
};

import { IV_KPHOS } from './iv-potassium-phosphate.js';
import { dockBurnChrome } from './calculators/helpers.js';
import { PESI_CALCULATOR, SPESI_CALCULATOR, TIMI_CALCULATOR, FWD_CALCULATOR, CORRECTED_NA_CALCULATOR, TBSA_ADULT_CALCULATOR, OTTAWA_SAH_CALCULATOR, SGARBOSSA_CALCULATOR, ANION_GAP_CALCULATOR, WINTERS_FORMULA_CALCULATOR, OSMOLAR_GAP_CALCULATOR, RASS_CALCULATOR, FOUR_AT_CALCULATOR, ANAPHYLAXIS_CRITERIA_CALCULATOR, BICARB_DOSE_CALCULATOR, RUMACK_MATTHEW_CALCULATOR, NAC_DOSING_CALCULATOR, KINGS_COLLEGE_CALCULATOR, QSOFA_CALCULATOR, LRINEC_CALCULATOR, MAP_CALCULATOR, CIWA_AR_CALCULATOR, PCC_DOSING_CALCULATOR, PROTAMINE_DOSING_CALCULATOR, WSES_PELVIC_CALCULATOR, SHOCK_INDEX_CALCULATOR, CCB_HIET_CALCULATOR, MG_FVC_NIF_CALCULATOR, BOT_DDX_CALCULATOR, ECMO_VV_VA_SELECTOR_CALCULATOR, ECMO_SCAI_STAGES_CALCULATOR, ECMO_ECPR_CRITERIA_CALCULATOR, KOCHER_CRITERIA_CALCULATOR, SYNOVIAL_WBC_CALCULATOR, METHB_G6PD_RISK_CALCULATOR, MCMAHON_RHABDO_CALCULATOR, LEMON_SCORE_CALCULATOR, GBS_CALCULATOR, AIMS65_CALCULATOR, OAKLAND_SCORE_CALCULATOR, CURB_65_CALCULATOR, PSI_PORT_CALCULATOR, TET_PROPHYLAXIS_CALCULATOR, RV_RISK_ASSESSMENT_CALCULATOR, RV_ECHO_INTERPRETER_CALCULATOR, RV_TAPSE_CALCULATOR, HERN_MANNITOL_CALCULATOR, HERN_HTS_CALCULATOR, BISAP_CALCULATOR, QTC_CALCULATOR, CANADIAN_CT_HEAD_CALCULATOR, WELLS_PE_CALCULATOR, PERC_RULE_CALCULATOR, REVISED_GENEVA_CALCULATOR, BROSELOW_WEIGHT_CALCULATOR, PECARN_HEAD_CT_CALCULATOR, PEDS_BLOOD_VOLUME_CALCULATOR, STI_CDC_REGIMENS_CALCULATOR, STI_PREGNANCY_SAFETY_CALCULATOR, TIA_ABCD2_CALCULATOR, TIA_DAPT_PROTOCOL_CALCULATOR, UTI_CRCL_CALCULATOR, TT_TWIST_SCORE_CALCULATOR, WEIGHT_DOSE_CALCULATOR, PEDS_DOSE_CALCULATOR, WELLS_DVT_CALCULATOR, MASCC_SCORE_CALCULATOR, CORRECTED_CALCIUM_CALCULATOR, BOVA_CALCULATOR, HALF_DOSE_ALTEPLASE_CALCULATOR, CENTOR_MCISAAC_SCORE_CALCULATOR, AAS_SCORE_CALCULATOR, ALVARADO_CALCULATOR, LCC_IOP_CALCULATOR, NOREPI_CALCULATOR, DOBUTAMINE_CALCULATOR } from './calculators/shared.js';
import { COMP_RULE_1_CALCULATOR, COMP_RULE_2_CALCULATOR, COMP_RULE_3_CALCULATOR, COMP_RULE_4_CALCULATOR, COMP_RULE_5_CALCULATOR, COMP_RULE_6_CALCULATOR, PE_TREATMENT_CALCULATOR, INSULIN_CORRECTION_DOSE_CALCULATOR, VPS_ICP_MANAGEMENT_CALCULATOR, REDUCTION_TECHNIQUE_CALCULATOR, MRI_SCREEN_CALCULATOR, SNOOP10_CALCULATOR, CLUSTER_MIGRAINE_TENSION_CALCULATOR, TRIPTAN_ELIGIBILITY_CALCULATOR, STATUS_MIGRAINOSUS_COCKTAIL_CALCULATOR, CO_HGB_THRESHOLD_CALCULATOR, VERAPAMIL_CLUSTER_TITRATION_CALCULATOR, CBZ_TN_TITRATION_CALCULATOR, TN_RX_LADDER_CALCULATOR, CLUSTER_CRITERIA_CALCULATOR, TENSION_CRITERIA_CALCULATOR, FNB_VOLUME_TRACKER_CALCULATOR, FNB_ONSET_DURATION_CALCULATOR, DNB_ONSET_DURATION_CALCULATOR } from './calculators/general.js';
import { PAWSS_CALCULATOR } from './calculators/psychiatry.js';
import { CHA2DS2VASC_CALCULATOR, SFSR_CALCULATOR, CSRS_CALCULATOR, WCT_NA_BLOCKADE_CALCULATOR, CHF_NTG_CALCULATOR, CHF_BIPAP_CALCULATOR, CHF_LASIX_CALCULATOR, CHF_EHMRG_CALCULATOR, CHF_DISPO_CALCULATOR, BRUGADA_SHANGHAI_CALCULATOR, BRUGADA_VF_STORM_CALCULATOR, BRUGADA_DRUGS_AVOID_CALCULATOR, QT_DRUG_CHECKER_CALCULATOR, PM_DEVICE_ID_CALCULATOR, PM_NBG_DECODER_CALCULATOR, PM_MALFUNCTION_ID_CALCULATOR, PM_TCP_SETTINGS_CALCULATOR, PM_MAGNET_RATE_CALCULATOR, PM_SGARBOSSA_CALCULATOR, PM_ECG_PATTERN_CALCULATOR, PM_ICD_STORM_CALCULATOR, PERICARDITIS_DIAGNOSTIC_CALCULATOR, PERICARDITIS_RISK_CALCULATOR, ESMOLOL_CALCULATOR, COLCHICINE_DOSING_CALCULATOR, PERICARDITIS_NSAID_DOSE_CALCULATOR } from './calculators/cardiology.js';
import { DELTA_GAP_CALCULATOR, STEWART_SIG_CALCULATOR, EPI_INFUSION_CALCULATOR, PDP_EPI_QUICK_CARD, PDP_PHENYL_QUICK_CARD, ECMO_RESP_SCORE_CALCULATOR, ECMO_SAVE_SCORE_CALCULATOR, ECMO_MURRAY_SCORE_CALCULATOR, ECMO_CANNULA_SIZE_CALCULATOR, ROX_INDEX_CALCULATOR, COPD_SEVERITY_CALCULATOR, ANTHONISEN_CRITERIA_CALCULATOR, BIPAP_TITRATION_CALCULATOR, ADD_RS_CALCULATOR, AORTIC_ANTI_IMPULSE_CALCULATOR, AORTIC_TYPE_GUIDE_CALCULATOR, AAA_PERMISSIVE_HYPOTENSION_CALCULATOR, HFNC_SETTINGS_CALCULATOR, HFNC_ESCALATION_CALCULATOR, OXYGEN_SETTINGS_CALCULATOR, HEAT_INDEX_CALCULATOR, COOLING_RATE_CALCULATOR, RHABDO_RISK_CALCULATOR, HEAT_STROKE_FLUID_CALCULATOR, HEAT_DISCHARGE_SAFETY_CALCULATOR, SMART_COP_CALCULATOR, NEURO_SHOCK_DDX_CALCULATOR, NEURO_SHOCK_HEMORRHAGE_CALCULATOR, NEURO_SHOCK_PRESSOR_CALCULATOR, NEURO_SHOCK_BRADY_CALCULATOR, NEURO_SHOCK_MAP_CALCULATOR, HOP_HYPOTENSIVE_INTUBATION_CALCULATOR, HOP_HYPOXIC_INTUBATION_CALCULATOR, HOP_ACIDOTIC_INTUBATION_CALCULATOR, HOP_RV_FAILURE_INTUBATION_CALCULATOR, HOP_METABOLIC_INTUBATION_CALCULATOR, HOP_ELEVATED_ICP_INTUBATION_CALCULATOR, ANGIO_AIRWAY_RISK_CALCULATOR, ASTHMA_SEVERITY_CALCULATOR, PEF_PERCENT_PREDICTED_CALCULATOR, ASTHMA_BIPAP_SETTINGS_CALCULATOR, ASTHMA_VENT_SETTINGS_CALCULATOR, ASTHMA_IBW_CALCULATOR, PEF_PREDICTED_CALCULATOR, PE_RISK_CATEGORY_CALCULATOR, ALTEPLASE_PE_DOSING_CALCULATOR, PE_RESUS_CHECKLIST_CALCULATOR, IE_RATIO_CALCULATOR, VTI_CALCULATOR, VASOPRESSOR_EQUIVALENCE_CALCULATOR, TXA_HEMOPTYSIS_CALCULATOR } from './calculators/critical-care.js';
import { EXTUBATION_READINESS_CHECKLIST_CALCULATOR, AWAKE_WHO_NEEDS_CALCULATOR, AWAKE_TOPICAL_PREP_CALCULATOR, AWAKE_ATOMIZED_RECIPE_CALCULATOR, AWAKE_NASAL_STEPS_CALCULATOR, AWAKE_ORAL_STEPS_CALCULATOR, AWAKE_SEE_CORDS_GO_CALCULATOR } from './calculators/anesthesia-airway.js';
import { CVT_GS_CALCULATOR, ISCVT_RS_CALCULATOR, CERVICAL_MYELOPATHY_SCREEN_CALCULATOR, CERVICAL_REDFLAG_TRIAGE_CALCULATOR, CSSRS_SCREEN_CALCULATOR, SAFETY_PLAN_BUILDER_CALCULATOR, HEART_SCORE_CALCULATOR, ALVARADO_SCORE_CALCULATOR, MARSIPAN_RISK_CALCULATOR, BMI_SEVERITY_CALCULATOR, REFEEDING_RISK_CALCULATOR, HYPO_TEMP_CONVERTER_CALCULATOR, HYPO_KEY_TEMPS_CALCULATOR, HYPO_SWISS_STAGE_CALCULATOR, HYPO_RESUS_CRITERIA_CALCULATOR, HYPO_HOPE_SCORE_CALCULATOR, HYPO_REWARMING_CALCULATOR, HYPO_ECMO_TRANSPORT_CALCULATOR, PC_PTSD_5_CALCULATOR, PCL_5_CALCULATOR, ABI_IL_CALCULATOR, RUTHERFORD_ALI_CALCULATOR, SCORTEN_CALCULATOR, TEN_FLUID_CALCULATOR, SJS_TEN_CLASSIFIER_CALCULATOR, EXTRAORAL_TIME_CALCULATOR, ELECTROLYTE_REPLACEMENT_CALCULATOR, ELECTRICAL_MONITORING_CRITERIA_CALCULATOR, LIGHTNING_EXAM_CHECKLIST_CALCULATOR } from './calculators/emergency-medicine.js';
import { NIHSS_CALCULATOR, STROKE_SYNDROME_CALCULATOR, IVT_CONSENT_CALCULATOR, ICH_SCORE_CALCULATOR, FUNC_SCORE_CALCULATOR, HUNT_HESS_CALCULATOR, MODIFIED_FISHER_CALCULATOR, MIGRAINE_CRITERIA_CALCULATOR, MIGRAINE_TX_ALGO_CALCULATOR, DHE_PROTOCOL_CALCULATOR, GBS_FVC_NIF_CALCULATOR, GBS_EGRIS_CALCULATOR, GBS_IVIG_PLEX_CALCULATOR, GBS_LP_INTERP_CALCULATOR, GBS_VARIANTS_CALCULATOR, GBS_INTUBATION_CALCULATOR, MG_CRISIS_CALCULATOR, MG_DRUGS_AVOID_CALCULATOR, MG_MGFA_CALCULATOR, MG_ICE_TEST_CALCULATOR, MG_PYRIDOSTIGMINE_CALCULATOR, MG_IVIG_PLEX_CALCULATOR, B12_GRAY_ZONE_CALCULATOR, VPS_MALFUNCTION_CRITERIA_CALCULATOR, VPS_PUMP_TEST_CALCULATOR, MS_RELAPSE_VS_PSEUDO_CALCULATOR, MS_MCDONALD_CALCULATOR, MS_ONTT_RISK_CALCULATOR, MS_DMT_REFERENCE_CALCULATOR, CES_SCREENING_CALCULATOR, CES_PVR_CALCULATOR, CES_TIMING_CALCULATOR, HERN_ICP_CALCULATOR, HERN_CUSHING_CALCULATOR, TIA_CANADIAN_SCORE_CALCULATOR, TIA_WORKUP_CHECKLIST_CALCULATOR, TIA_DISPOSITION_CALCULATOR, TIA_DOT_SCORE_CALCULATOR, VERTIGO_CENTRAL_CHECKLIST_CALCULATOR, CAM_ICU_CALCULATOR } from './calculators/neurology.js';
import { AACG_IOP_CALCULATOR, AACG_TREATMENT_CALCULATOR, AACG_MEDS_CALCULATOR, CHEMBURN_PH_CALCULATOR, CHEMBURN_GRADE_CALCULATOR, CHEMBURN_TREATMENT_CALCULATOR, ORBITAL_CHANDLER_CALCULATOR, ORBITAL_ABX_CALCULATOR, ORBITAL_SURGERY_CALCULATOR, CRAO_WINDOW_CALCULATOR, CRAO_FUNDUS_CALCULATOR, CRAO_DISPO_CALCULATOR, GLOBE_OTS_CALCULATOR, GLOBE_EXAM_CALCULATOR, GLOBE_DISPO_CALCULATOR, OPOCUS_RUPTURE_SCREEN_CALCULATOR, OPOCUS_RD_VS_PVD_CALCULATOR, OPOCUS_ONSD_CALCULATOR, OPOCUS_CHECKLIST_CALCULATOR, OPOCUS_VH_GRADE_CALCULATOR, DIPLOPIA_MONO_VS_BINO_CALCULATOR, DIPLOPIA_CN3_RISK_CALCULATOR, DIPLOPIA_3STEP_CALCULATOR, DIPLOPIA_EXAM_CHECKLIST_CALCULATOR, DIPLOPIA_LOCALIZE_CALCULATOR, OTS_CALCULATOR, HYPHEMA_CALCULATOR, BETT_CALCULATOR, ROPER_HALL_DUA_CALCULATOR, CANTHOLYSIS_CALCULATOR } from './calculators/ophthalmology.js';
import { TRACH_ALGORITHM_CALCULATOR, TRACH_TUBE_SIZE_CALCULATOR, TRACH_BLEEDING_CALCULATOR, DNI_LUDWIG_CRITERIA_CALCULATOR, DNI_AIRWAY_DECISION_CALCULATOR, DNI_EMPIRIC_ABX_CALCULATOR, EARFB_TYPE_IDENTIFIER_CALCULATOR, EARFB_CONTRAINDICATION_CALCULATOR, EARFB_TECHNIQUE_GUIDE_CALCULATOR, EARFB_ENT_CRITERIA_CALCULATOR, SCHAEFER_FUHRMAN_CALCULATOR } from './calculators/ent.js';
import { RV_HEMODYNAMIC_CALCULATOR, RV_PUSH_DOSE_CALCULATOR, MRI_SAFETY_CHECKLIST_CALCULATOR, MRI_BLOOD_AGE_CALCULATOR } from './calculators/us-rads.js';
import { TOX_ALC_OSMOLAR_CALCULATOR, TOX_ALC_WHICH_CALCULATOR, TOX_ALC_FOMEPIZOLE_CALCULATOR, TOX_ALC_LETHAL_CALCULATOR, TOX_ALC_DIALYSIS_CALCULATOR, TOX_ALC_ETHANOL_CALCULATOR, SAL_TOX_GUIDE_CALCULATOR, QRS_RISK_CALCULATOR, ALT_APAP_PRODUCT_CALCULATOR, COWS_CALCULATOR, SNAKE_SEVERITY_CALCULATOR, SNAKE_ANTIVENOM_CALCULATOR, SNAKE_RECURRENCE_CALCULATOR, CORAL_SNAKE_CALCULATOR, ZARGAR_CALCULATOR, CAUSTIC_AGENT_CALCULATOR, DIG_FAB_DOSING_CALCULATOR, DIG_ECG_CALCULATOR, DIG_ACUTE_CHRONIC_CALCULATOR, DIG_ARRHYTHMIA_CALCULATOR, DIG_DRUG_INTERACTIONS_CALCULATOR, BB_HIET_CALCULATOR, BB_GLUCAGON_CALCULATOR, BB_INTRALIPID_CALCULATOR, BB_PRESSORS_CALCULATOR, BB_AGENT_GUIDE_CALCULATOR, CCB_SHOCK_TYPE_CALCULATOR, CCB_CALCIUM_CALCULATOR, CCB_PRESSORS_CALCULATOR, CCB_INTRALIPID_CALCULATOR, IRON_CALC_CALCULATOR, IRON_LEVEL_CALCULATOR, IRON_DFO_CALCULATOR, IRON_WBI_CALCULATOR, IRON_STAGES_CALCULATOR, CO_LEVEL_CALCULATOR, CO_HBO_CALCULATOR, CO_HALF_LIFE_CALCULATOR, CO_PREGNANCY_CALCULATOR, CO_CYANIDE_CALCULATOR, METHB_LEVEL_CALCULATOR, METHB_BLUE_DOSING_CALCULATOR, METHB_FUNCTIONAL_HB_CALCULATOR, MARINE_CREATURE_ID_CALCULATOR, MARINE_IRUKANDJI_SEVERITY_CALCULATOR, MARINE_HOT_WATER_CALCULATOR, MARINE_ADMISSION_CRITERIA_CALCULATOR, HUNTER_CRITERIA_CALCULATOR, SS_DRUG_LIST_CALCULATOR, SS_VS_NMS_CALCULATOR, CYPROHEPTADINE_DOSE_CALCULATOR, XYL_WOUND_STAGING_CALCULATOR, CIG_FISH_RISK_CALCULATOR, CIG_SYMPTOM_CALCULATOR, CIG_MANNITOL_CALCULATOR, CIG_DISPOSITION_CALCULATOR, XYL_WOUND_ANTIBIOTICS_CALCULATOR } from './calculators/toxicology.js';
import { SILC_CALCULATOR, CSF_CORRECTION_CALCULATOR, SYPHILIS_SEROLOGY_CALCULATOR, MENING_ABX_CALCULATOR, LP_INTERP_CALCULATOR, TB_RISK_CALCULATOR, TB_DRUG_CARD_CALCULATOR, TB_INTERACTION_CALCULATOR, TB_DURATION_CALCULATOR, BOT_TYPES_CALCULATOR, BOT_ANTITOXIN_CALCULATOR, BOT_TIMELINE_CALCULATOR, BOT_IVDU_CALCULATOR, BOT_INFANT_CALCULATOR, MEASLES_IMMUNITY_CALCULATOR, MEASLES_PEP_CALCULATOR, MEASLES_VITAMIN_A_CALCULATOR, TET_SPATULA_CALCULATOR, TET_SEVERITY_CALCULATOR, TET_MANAGEMENT_CALCULATOR, STI_SYNDROMIC_RX_CALCULATOR, STI_EPT_GENERATOR_CALCULATOR, STI_SYPHILIS_STAGING_CALCULATOR, STI_DOXYPEP_CALCULATOR, TI_GEOGRAPHIC_RISK_CALCULATOR, TI_INCUBATION_CALCULATOR, TI_SYNDROME_DDX_CALCULATOR, TI_MALARIA_PROPHYLAXIS_CALCULATOR, TI_EMPIRIC_TREATMENT_CALCULATOR, TI_ADMISSION_CRITERIA_CALCULATOR, TI_ISOLATION_PRECAUTIONS_CALCULATOR, TI_CDC_RESOURCES_CALCULATOR, MALARIA_SEVERITY_CALCULATOR, PARASITEMIA_CALC_CALCULATOR, ARTESUNATE_DOSING_CALCULATOR, PRIMAQUINE_SAFETY_CALCULATOR, UTI_UA_INTERPRETER_CALCULATOR, UTI_ABX_SELECTOR_CALCULATOR, SHAPIRO_CALCULATOR, DUKE_ISCVID_CALCULATOR, TYPHOID_ENDEMIC_REGIONS_CALCULATOR, TYPHOID_XDR_RISK_CALCULATOR, TYPHOID_ANTIBIOTIC_DOSING_CALCULATOR, STAPH_TSS_CDC_CALCULATOR, PID_CRITERIA_CALCULATOR } from './calculators/infectious-disease.js';
import { SCD_TRIAGE_CALCULATOR, FACTOR_DOSING_CALCULATOR, LEMS_DELTA_P_CALCULATOR, TTP_PLASMIC_CALCULATOR, TTP_TPE_VOLUME_CALCULATOR, TTP_TMA_DDX_CALCULATOR, DIC_ISTH_SCORE_CALCULATOR, DIC_JAAM_SCORE_CALCULATOR, DIC_SIC_SCORE_CALCULATOR, COAG_PATTERN_DECODER_CALCULATOR, COAG_MIXING_STUDY_CALCULATOR, COAG_DOAC_REVERSAL_CALCULATOR, TLS_CAIRO_BISHOP_CALCULATOR, HYPERCA_SEVERITY_CALCULATOR, CRS_GRADE_CALCULATOR, ICE_ICANS_CALCULATOR, MSCC_DECISION_CALCULATOR, ECOG_PERFORMANCE_CALCULATOR, TEG6S_INTERPRETER_CALCULATOR, TEG_FIBRINOLYSIS_CALCULATOR, TEG_FIBRINOGEN_DOSE_CALCULATOR, TEG_HEPARIN_CALCULATOR, TEG_PLATELETMAPPING_CALCULATOR } from './calculators/heme-onc.js';
import { HS_HURLEY_CALCULATOR, HS_IHS4_CALCULATOR, HS_COMORBIDITY_SCREEN_CALCULATOR } from './calculators/dermatology.js';
const CALCULATORS: Record<string, CalculatorDefinition> = {
  'iv-potassium-phosphate': IV_KPHOS,
  'ft-loss-assessment': FIRST_TRIMESTER_LOSS_ASSESSMENT_CALCULATOR,
  'renal-colic-disposition': RENAL_COLIC_DISPOSITION_CALCULATOR,
  'bell-palsy-prognosis': BELL_PALSY_PROGNOSIS_CALCULATOR,
  'hearing-fork': HEARING_FORK_CALCULATOR,
  'io-anatomy': IO_ANATOMY_TOOL,
  'pedi-zone': PEDI_ZONE_CALCULATOR,
  'pedi-weight': PEDI_WEIGHT_CALCULATOR,
  'pedi-airway': PEDI_AIRWAY_CALCULATOR,
  'pedi-tubes': PEDI_TUBES_CALCULATOR,
  'pedi-arrest': PEDI_ARREST_CALCULATOR,
  'pedi-rsi': PEDI_RSI_CALCULATOR,
  'pedi-seizure': PEDI_SEIZURE_CALCULATOR,
  'pedi-shock': PEDI_SHOCK_CALCULATOR,
  'neo-numbers': NEO_NUMBERS_CALCULATOR,
  'us-iv': US_IV_CALCULATOR,
  'htne-bp-target': HTNE_BP_TARGET_CALCULATOR,
  'ards-pbw-tidal-volume': ARDS_PBW_TIDAL_VOLUME_CALCULATOR,
  'ards-pf-berlin': ARDS_PF_BERLIN_CALCULATOR,
  'ribscore': RIBSCORE_CALCULATOR,
  'ranson': RANSON_CALCULATOR,
  'inh-pyridoxine': INH_PYRIDOXINE_CALCULATOR,
  'vpa-l-carnitine': VPA_L_CARNITINE_CALCULATOR,
  'vpa-extrip': VPA_EXTRIP_CALCULATOR,
  'bursitis-fluid': BURSAL_FLUID_CALCULATOR,
  'cs-delta-p': CS_DELTA_P_CALCULATOR,
  'ps-fluids': PS_FLUIDS_CALCULATOR,
  'ps-preop-ready': PS_PREOP_CALCULATOR,
  'fpies-doses': FPIES_DOSES_CALCULATOR,
  'fpies-criteria': FPIES_CRITERIA_CALCULATOR,
  'ad-nitrate-check': AD_NITRATE_CALCULATOR,
  'ad-pressure': AD_PRESSURE_CALCULATOR,
  'pen-la-max': PEN_LA_MAX_CALCULATOR,
  'pit-apoplexy-check': PIT_APOPLEXY_CHECK_CALCULATOR,
  'ht-new-orleans': NEW_ORLEANS_CALCULATOR,
  'ht-gcs': GCS_CALCULATOR,
  // Pericarditis (added 2026-07-19 — fixes dead calculatorLinks)
  'pericarditis-diagnostic': PERICARDITIS_DIAGNOSTIC_CALCULATOR,
  'pericarditis-risk': PERICARDITIS_RISK_CALCULATOR,
  // Dental / Intraoral Nerve Blocks (added 2026-06-20)
  'dnb-la-max-dose': DNB_LA_MAX_DOSE_CALCULATOR,
  'dnb-volume-tracker': DNB_VOLUME_TRACKER_CALCULATOR,
  'dnb-last-lipid': DNB_LAST_LIPID_CALCULATOR,
  'dnb-onset-duration': DNB_ONSET_DURATION_CALCULATOR,
  'dnb-block-selector': DNB_BLOCK_SELECTOR_CALCULATOR,
  // Facial Peripheral Nerve Block (added 2026-06-20)
  'fnb-la-max-dose': FNB_LA_MAX_DOSE_CALCULATOR,
  'fnb-volume-tracker': FNB_VOLUME_TRACKER_CALCULATOR,
  'fnb-last-lipid': FNB_LAST_LIPID_CALCULATOR,
  'fnb-onset-duration': FNB_ONSET_DURATION_CALCULATOR,
  'fnb-block-selector': FNB_BLOCK_SELECTOR_CALCULATOR,
  // TEG (Thromboelastography) — TEG 6s trauma cartridge
  'teg6s-interpreter': TEG6S_INTERPRETER_CALCULATOR,
  'teg-fibrinolysis': TEG_FIBRINOLYSIS_CALCULATOR,
  'teg-fibrinogen-dose': TEG_FIBRINOGEN_DOSE_CALCULATOR,
  'teg-heparin': TEG_HEPARIN_CALCULATOR,
  'teg-plateletmapping': TEG_PLATELETMAPPING_CALCULATOR,
  // Lateral Canthotomy (Orbital Compartment Syndrome)
  'lcc-iop': LCC_IOP_CALCULATOR,
  // Hepatitis / Elevated Liver Enzymes
  'hep-r-factor': HEP_R_FACTOR_CALCULATOR,
  'hep-ggt-source': HEP_GGT_SOURCE_CALCULATOR,
  'hep-viral-serology': HEP_VIRAL_SEROLOGY_CALCULATOR,
  'hep-kings-college': HEP_KINGS_COLLEGE_CALCULATOR,
  // SJS/TEN
  'scorten': SCORTEN_CALCULATOR,
  'ten-fluid': TEN_FLUID_CALCULATOR,
  'sjs-ten-classifier': SJS_TEN_CLASSIFIER_CALCULATOR,
  // Staphylococcal TSS
  'staph-tss-cdc': STAPH_TSS_CDC_CALCULATOR,
  // Ischemic Limb (Acute Limb Ischemia & PAD)
  'abi-il': ABI_IL_CALCULATOR,
  'rutherford-acute-limb': RUTHERFORD_ALI_CALCULATOR,
  // Typhoid Fever (Path #2 dead-calc fix)
  'typhoid-endemic-regions': TYPHOID_ENDEMIC_REGIONS_CALCULATOR,
  'typhoid-xdr-risk': TYPHOID_XDR_RISK_CALCULATOR,
  'typhoid-antibiotic-dosing': TYPHOID_ANTIBIOTIC_DOSING_CALCULATOR,
  // Adult Appendicitis (Path #2 dead-calc fix)
  'aas-score': AAS_SCORE_CALCULATOR,
  'alvarado': ALVARADO_CALCULATOR,
  // Weight-Based Dosing
  'weight-dose': WEIGHT_DOSE_CALCULATOR,
  'peds-dose': PEDS_DOSE_CALCULATOR,
  // Pediatric DKA
  'peds-dka-fluid-calc': PEDS_DKA_FLUID_CALCULATOR,
  'muir-cerebral-edema': MUIR_CEREBRAL_EDEMA_CALCULATOR,
  // Pacemaker / ICD
  'pm-device-id': PM_DEVICE_ID_CALCULATOR,
  'pm-nbg-decoder': PM_NBG_DECODER_CALCULATOR,
  'pm-malfunction-id': PM_MALFUNCTION_ID_CALCULATOR,
  'pm-tcp-settings': PM_TCP_SETTINGS_CALCULATOR,
  'pm-magnet-rate': PM_MAGNET_RATE_CALCULATOR,
  'pm-sgarbossa': PM_SGARBOSSA_CALCULATOR,
  'pm-ecg-pattern': PM_ECG_PATTERN_CALCULATOR,
  'pm-icd-storm': PM_ICD_STORM_CALCULATOR,
  // TIA Workup
  'tia-abcd2': TIA_ABCD2_CALCULATOR,
  'tia-canadian-score': TIA_CANADIAN_SCORE_CALCULATOR,
  'tia-dot-score': TIA_DOT_SCORE_CALCULATOR,
  'tia-workup-checklist': TIA_WORKUP_CHECKLIST_CALCULATOR,
  // Electrocution & Lightning
  'electrical-monitoring-criteria': ELECTRICAL_MONITORING_CRITERIA_CALCULATOR,
  'lightning-exam-checklist': LIGHTNING_EXAM_CHECKLIST_CALCULATOR,
  // MRI for Dummies
  'mri-safety-checklist': MRI_SAFETY_CHECKLIST_CALCULATOR,
  'mri-blood-age': MRI_BLOOD_AGE_CALCULATOR,
  // Hidradenitis Suppurativa
  'hs-hurley': HS_HURLEY_CALCULATOR,
  'hs-ihs4': HS_IHS4_CALCULATOR,
  'hs-comorbidity-screen': HS_COMORBIDITY_SCREEN_CALCULATOR,
  'tia-dapt-protocol': TIA_DAPT_PROTOCOL_CALCULATOR,
  'tia-disposition': TIA_DISPOSITION_CALCULATOR,
  // Peripartum Cardiomyopathy
  'ppcm-severity-assessment': PPCM_SEVERITY_ASSESSMENT_CALCULATOR,
  'ppcm-medication-guide': PPCM_MEDICATION_GUIDE_CALCULATOR,
  'ppcm-anticoag-guide': PPCM_ANTICOAG_GUIDE_CALCULATOR,
  'ppcm-prognosis-factors': PPCM_PROGNOSIS_FACTORS_CALCULATOR,
  'ppcm-prognosis': PPCM_PROGNOSIS_FACTORS_CALCULATOR,
  'ppcm-delivery-guide': PPCM_DELIVERY_GUIDE_CALCULATOR,
  // HOP Killers (Physiologically Difficult Airway)
  'hop-hypotensive-intubation': HOP_HYPOTENSIVE_INTUBATION_CALCULATOR,
  'hop-hypoxic-intubation': HOP_HYPOXIC_INTUBATION_CALCULATOR,
  'hop-acidotic-intubation': HOP_ACIDOTIC_INTUBATION_CALCULATOR,
  'hop-rv-failure-intubation': HOP_RV_FAILURE_INTUBATION_CALCULATOR,
  'hop-metabolic-intubation': HOP_METABOLIC_INTUBATION_CALCULATOR,
  'hop-elevated-icp-intubation': HOP_ELEVATED_ICP_INTUBATION_CALCULATOR,
  // Pediatric Arthritis
  'peds-arth-kocher': PEDS_ARTH_KOCHER_CALCULATOR,
  'peds-arth-caird': PEDS_ARTH_CAIRD_CALCULATOR,
  'peds-arth-pattern-matcher': PEDS_ARTH_PATTERN_MATCHER_CALCULATOR,
  'peds-arth-malignancy-flags': PEDS_ARTH_MALIGNANCY_FLAGS_CALCULATOR,
  'peds-arth-jones': PEDS_ARTH_JONES_CALCULATOR,
  // Diabetic Foot Wounds
  'dfw-wagner-pedis': DFW_WAGNER_PEDIS_CALCULATOR,
  'dfw-idsa-severity': DFW_IDSA_SEVERITY_CALCULATOR,
  'dfw-vascular-interpreter': DFW_VASCULAR_INTERPRETER_CALCULATOR,
  'dfw-osteo-probability': DFW_OSTEO_PROBABILITY_CALCULATOR,
  'dfw-abx-selector': DFW_ABX_SELECTOR_CALCULATOR,
  // Pediatric Submersion
  'peds-submersion-severity': PEDS_SUBMERSION_SEVERITY_CALCULATOR,
  'peds-drowning-prognosis': PEDS_DROWNING_PROGNOSIS_CALCULATOR,
  'submersion-observation': SUBMERSION_OBSERVATION_CALCULATOR,
  // Brugada Syndrome
  'brugada-shanghai': BRUGADA_SHANGHAI_CALCULATOR,
  'brugada-vf-storm': BRUGADA_VF_STORM_CALCULATOR,
  'brugada-drugs-avoid': BRUGADA_DRUGS_AVOID_CALCULATOR,
  // Hemodialysis Emergencies
  'hd-emergency-triage': HD_EMERGENCY_TRIAGE_CALCULATOR,
  'hd-hyperkalemia': HD_HYPERKALEMIA_CALCULATOR,
  'hd-access-emergency': HD_ACCESS_EMERGENCY_CALCULATOR,
  'hd-dds-prevention': HD_DDS_PREVENTION_CALCULATOR,
  // Shoulder Dislocation
  'isis-score': ISIS_SCORE_CALCULATOR,
  'shoulder-recurrence': SHOULDER_RECURRENCE_CALCULATOR,
  'quebec-xray': QUEBEC_XRAY_CALCULATOR,
  'reduction-technique': REDUCTION_TECHNIQUE_CALCULATOR,
  // CVST
  'cvt-gs': CVT_GS_CALCULATOR,
  'iscvt-rs': ISCVT_RS_CALCULATOR,
  // Rhabdomyolysis
  'mcmahon-rhabdo': MCMAHON_RHABDO_CALCULATOR,
  // HFNC & Oxygen Delivery
  'extubation-readiness-checklist': EXTUBATION_READINESS_CHECKLIST_CALCULATOR,
  'rox-index': ROX_INDEX_CALCULATOR,
  'hfnc-settings': HFNC_SETTINGS_CALCULATOR,
  'hfnc-escalation': HFNC_ESCALATION_CALCULATOR,
  'oxygen-settings': OXYGEN_SETTINGS_CALCULATOR,
  // Heat Stroke
  'heat-index': HEAT_INDEX_CALCULATOR,
  'cooling-rate': COOLING_RATE_CALCULATOR,
  'rhabdo-risk': RHABDO_RISK_CALCULATOR,
  'fluid-calculator': HEAT_STROKE_FLUID_CALCULATOR,
  'heat-discharge-safe': HEAT_DISCHARGE_SAFETY_CALCULATOR,
  // VP Shunt
  'vps-malfunction-criteria': VPS_MALFUNCTION_CRITERIA_CALCULATOR,
  'vps-pump-test': VPS_PUMP_TEST_CALCULATOR,
  'vps-icp-management': VPS_ICP_MANAGEMENT_CALCULATOR,
  // Measles
  'measles-immunity': MEASLES_IMMUNITY_CALCULATOR,
  'measles-pep': MEASLES_PEP_CALCULATOR,
  'measles-vitamin-a': MEASLES_VITAMIN_A_CALCULATOR,
  // Malaria
  'malaria-severity': MALARIA_SEVERITY_CALCULATOR,
  'parasitemia-calc': PARASITEMIA_CALC_CALCULATOR,
  'artesunate-dosing': ARTESUNATE_DOSING_CALCULATOR,
  'primaquine-safety': PRIMAQUINE_SAFETY_CALCULATOR,
  // Extensor Tendon
  'extensor-zone-guide': EXTENSOR_ZONE_GUIDE_CALCULATOR,
  'extensor-suture-guide': EXTENSOR_SUTURE_GUIDE_CALCULATOR,
  'extensor-splint-guide': EXTENSOR_SPLINT_GUIDE_CALCULATOR,
  // Trach Emergency
  'trach-algorithm': TRACH_ALGORITHM_CALCULATOR,
  'trach-tube-size': TRACH_TUBE_SIZE_CALCULATOR,
  'trach-bleeding': TRACH_BLEEDING_CALCULATOR,
  // Deep Neck Infection
  'dni-ludwig-criteria': DNI_LUDWIG_CRITERIA_CALCULATOR,
  'dni-airway-decision': DNI_AIRWAY_DECISION_CALCULATOR,
  'dni-empiric-abx': DNI_EMPIRIC_ABX_CALCULATOR,
  // Septic Arthritis / Peds Osteo
  'kocher-criteria': KOCHER_CRITERIA_CALCULATOR,
  'synovial-wbc': SYNOVIAL_WBC_CALCULATOR,
  'newman-criteria': NEWMAN_CRITERIA_CALCULATOR,
  'gc-arthritis': GC_ARTHRITIS_CALCULATOR,
  // Approach to Arthritis
  'arth-inflammatory-mechanical': ARTH_INFLAMMATORY_MECHANICAL_CALCULATOR,
  'arth-synovial-interpreter': ARTH_SYNOVIAL_INTERPRETER_CALCULATOR,
  'arth-septic-risk': ARTH_SEPTIC_RISK_CALCULATOR,
  'arth-pattern-matcher': ARTH_PATTERN_MATCHER_CALCULATOR,
  'arth-lab-interpreter': ARTH_LAB_INTERPRETER_CALCULATOR,
  // COPD
  'copd-severity': COPD_SEVERITY_CALCULATOR,
  'anthonisen-criteria': ANTHONISEN_CRITERIA_CALCULATOR,
  'bipap-titration': BIPAP_TITRATION_CALCULATOR,
  // Asthma Exacerbation
  'asthma-severity': ASTHMA_SEVERITY_CALCULATOR,
  'pef-percent': PEF_PERCENT_PREDICTED_CALCULATOR,
  'asthma-bipap': ASTHMA_BIPAP_SETTINGS_CALCULATOR,
  'asthma-vent': ASTHMA_VENT_SETTINGS_CALCULATOR,
  'asthma-ibw': ASTHMA_IBW_CALCULATOR,
  'ideal-body-weight': ASTHMA_IBW_CALCULATOR,
  // Peds Osteomyelitis
  'crp-trend': CRP_TREND_CALCULATOR,
  'iv-oral-transition': IV_ORAL_TRANSITION_CALCULATOR,
  // Methemoglobinemia
  'methb-level': METHB_LEVEL_CALCULATOR,
  'methb-blue-dosing': METHB_BLUE_DOSING_CALCULATOR,
  'methb-functional-hb': METHB_FUNCTIONAL_HB_CALCULATOR,
  'methb-g6pd-risk': METHB_G6PD_RISK_CALCULATOR,
  // Aortic Aneurysm
  'add-rs': ADD_RS_CALCULATOR,
  'aortic-anti-impulse': AORTIC_ANTI_IMPULSE_CALCULATOR,
  'aortic-type-guide': AORTIC_TYPE_GUIDE_CALCULATOR,
  'aaa-permissive-hypotension': AAA_PERMISSIVE_HYPOTENSION_CALCULATOR,
  // Push-Dose Pressors
  'pdp-epi-quick': PDP_EPI_QUICK_CARD,
  'pdp-phenyl-quick': PDP_PHENYL_QUICK_CARD,
  // Digoxin toxicity
  'dig-fab-dosing': DIG_FAB_DOSING_CALCULATOR,
  'dig-ecg': DIG_ECG_CALCULATOR,
  'dig-acute-chronic': DIG_ACUTE_CHRONIC_CALCULATOR,
  'dig-arrhythmia': DIG_ARRHYTHMIA_CALCULATOR,
  'dig-drug-interactions': DIG_DRUG_INTERACTIONS_CALCULATOR,
  // Beta-blocker OD
  'bb-hiet': BB_HIET_CALCULATOR,
  'bb-glucagon': BB_GLUCAGON_CALCULATOR,
  'bb-intralipid': BB_INTRALIPID_CALCULATOR,
  'bb-pressors': BB_PRESSORS_CALCULATOR,
  'bb-agent-guide': BB_AGENT_GUIDE_CALCULATOR,
  // CCB OD
  'ccb-shock-type': CCB_SHOCK_TYPE_CALCULATOR,
  'ccb-hiet': CCB_HIET_CALCULATOR,
  'ccb-calcium': CCB_CALCIUM_CALCULATOR,
  'ccb-pressors': CCB_PRESSORS_CALCULATOR,
  'ccb-intralipid': CCB_INTRALIPID_CALCULATOR,
  // Iron OD
  'iron-calc': IRON_CALC_CALCULATOR,
  'iron-level': IRON_LEVEL_CALCULATOR,
  'iron-dfo': IRON_DFO_CALCULATOR,
  'iron-wbi': IRON_WBI_CALCULATOR,
  'iron-stages': IRON_STAGES_CALCULATOR,
  // CO toxicity
  'co-level': CO_LEVEL_CALCULATOR,
  'co-hbo': CO_HBO_CALCULATOR,
  'co-half-life': CO_HALF_LIFE_CALCULATOR,
  'co-pregnancy': CO_PREGNANCY_CALCULATOR,
  'co-cyanide': CO_CYANIDE_CALCULATOR,
  // Guillain-Barré
  'gbs-fvc-nif': GBS_FVC_NIF_CALCULATOR,
  'gbs-egris': GBS_EGRIS_CALCULATOR,
  'gbs-ivig-plex': GBS_IVIG_PLEX_CALCULATOR,
  'gbs-lp-interp': GBS_LP_INTERP_CALCULATOR,
  'gbs-variants': GBS_VARIANTS_CALCULATOR,
  'gbs-intubation': GBS_INTUBATION_CALCULATOR,
  // Myasthenia Gravis
  'mg-crisis': MG_CRISIS_CALCULATOR,
  'mg-fvc-nif': MG_FVC_NIF_CALCULATOR,
  'mg-drugs-avoid': MG_DRUGS_AVOID_CALCULATOR,
  'mg-mgfa': MG_MGFA_CALCULATOR,
  'mg-ice-test': MG_ICE_TEST_CALCULATOR,
  'mg-pyridostigmine': MG_PYRIDOSTIGMINE_CALCULATOR,
  'mg-ivig-plex': MG_IVIG_PLEX_CALCULATOR,
  // Lambert-Eaton (LEMS)
  'lems-delta-p': LEMS_DELTA_P_CALCULATOR,
  // B12 Deficiency
  'b12-gray-zone': B12_GRAY_ZONE_CALCULATOR,
  // Botulism
  'bot-types': BOT_TYPES_CALCULATOR,
  'bot-ddx': BOT_DDX_CALCULATOR,
  'bot-antitoxin': BOT_ANTITOXIN_CALCULATOR,
  'bot-timeline': BOT_TIMELINE_CALCULATOR,
  'bot-ivdu': BOT_IVDU_CALCULATOR,
  'bot-infant': BOT_INFANT_CALCULATOR,
  // ECMO
  'ecmo-vv-va-selector': ECMO_VV_VA_SELECTOR_CALCULATOR,
  'ecmo-resp-score': ECMO_RESP_SCORE_CALCULATOR,
  'ecmo-save-score': ECMO_SAVE_SCORE_CALCULATOR,
  'ecmo-murray-score': ECMO_MURRAY_SCORE_CALCULATOR,
  'ecmo-cannula-size': ECMO_CANNULA_SIZE_CALCULATOR,
  'ecmo-scai-stages': ECMO_SCAI_STAGES_CALCULATOR,
  'ecmo-ecpr-criteria': ECMO_ECPR_CRITERIA_CALCULATOR,
  'ecpr-criteria': ECMO_ECPR_CRITERIA_CALCULATOR,
  'insulin-correction-dose': INSULIN_CORRECTION_DOSE_CALCULATOR,
  'hg-plan-builder': HG_PLAN_BUILDER_CALCULATOR,
  'hg-basal-start': HG_BASAL_START_CALCULATOR,
  'hg-basal-titrate': HG_BASAL_TITRATE_CALCULATOR,
  'hg-meal-correction': HG_MEAL_CORRECTION_CALCULATOR,
  'tdd-estimator': TDD_ESTIMATOR_CALCULATOR,
  'basal-bolus-calc': BASAL_BOLUS_CALCULATOR,
  'icr-calc': CARB_INSULIN_RATIO_CALCULATOR,
  'hypo-treatment': HYPO_TREATMENT_CALCULATOR,
  'hypoglycemia-rebound-risk': HYPOGLYCEMIA_REBOUND_RISK_CALCULATOR,
  'sliding-scale-gen': SLIDING_SCALE_GENERATOR,
  'abc-score': ABC_SCORE_CALCULATOR,
  'shock-index': SHOCK_INDEX_CALCULATOR,
  'mtp-component': MTP_COMPONENT_CALCULATOR,
  'calcium-replacement': CALCIUM_REPLACEMENT_CALCULATOR,
  'teg-interpreter': TEG_INTERPRETER_CALCULATOR,
  'emergency-blood-selection': EMERGENCY_BLOOD_SELECTION_CALCULATOR,
  'cows': COWS_CALCULATOR,
  'rass': RASS_CALCULATOR,
  '4at': FOUR_AT_CALCULATOR,
  'pesi': PESI_CALCULATOR,
  'spesi': SPESI_CALCULATOR,
  'pe-risk-category': PE_RISK_CATEGORY_CALCULATOR,
  'alteplase-pe-dosing': ALTEPLASE_PE_DOSING_CALCULATOR,
  'pe-resus-checklist': PE_RESUS_CHECKLIST_CALCULATOR,
  'cha2ds2vasc': CHA2DS2VASC_CALCULATOR,
  'silc-score': SILC_CALCULATOR,
  'nihss': NIHSS_CALCULATOR,
  'nihss-calculator': NIHSS_CALCULATOR,
  'stroke-syndrome-calculator': STROKE_SYNDROME_CALCULATOR,
  'stroke-reperfusion': STROKE_REPERFUSION_CALCULATOR,
  'syndrome-calculator': STROKE_SYNDROME_CALCULATOR,
  'ivt-consent': IVT_CONSENT_CALCULATOR,
  'stroke-ivt-consent': IVT_CONSENT_CALCULATOR,
  'thrombolysis-consent': IVT_CONSENT_CALCULATOR,
  'timi': TIMI_CALCULATOR,
  'bas': BAS_CALCULATOR,
  'fwd': FWD_CALCULATOR,
  'corrected-na': CORRECTED_NA_CALCULATOR,
  'adrogue-madias': ADROGUE_MADIAS_CALCULATOR,
  'frostbite-cauchy': FROSTBITE_CAUCHY_CALCULATOR,
  'frostbite-reperfusion': FROSTBITE_REPERFUSION_CALCULATOR,
  'frostbite-iloprost-rate': FROSTBITE_ILOPROST_RATE_CALCULATOR,
  'hemolysis-labs': HEMOLYSIS_LABS_CALCULATOR,
  'reticulocyte-index': RETIC_INDEX_CALCULATOR,
  'vkdb-type-risk': VKDB_TYPE_RISK_CALCULATOR,
  'vkdb-lab-pattern': VKDB_LAB_PATTERN_CALCULATOR,
  'vkdb-doses': VKDB_DOSES_CALCULATOR,
  'la-combo-max': LA_COMBO_CALCULATOR,
  'kawasaki-criteria': KAWASAKI_CRITERIA_CALCULATOR,
  'kawasaki-incomplete': KAWASAKI_INCOMPLETE_CALCULATOR,
  'kawasaki-high-risk': KAWASAKI_HIGH_RISK_CALCULATOR,
  'kawasaki-coronary-z': KAWASAKI_CORONARY_Z_CALCULATOR,
  'kawasaki-doses': KAWASAKI_DOSES_CALCULATOR,
  'tbsa-adult': TBSA_ADULT_CALCULATOR,
  'tbsa-peds': TBSA_PEDS_CALCULATOR,
  'burn-rule-of-10': RULE_OF_10_CALCULATOR,
  'burn-parkland': PARKLAND_CALCULATOR,
  'burn-dell-seton': DELL_SETON_CALCULATOR,
  'ich-score': ICH_SCORE_CALCULATOR,
  'func-score': FUNC_SCORE_CALCULATOR,
  'csf-correction': CSF_CORRECTION_CALCULATOR,
  'ottawa-sah': OTTAWA_SAH_CALCULATOR,
  'hunt-hess': HUNT_HESS_CALCULATOR,
  'modified-fisher': MODIFIED_FISHER_CALCULATOR,
  'sfsr': SFSR_CALCULATOR,
  'csrs': CSRS_CALCULATOR,
  'sgarbossa': SGARBOSSA_CALCULATOR,
  'anion-gap': ANION_GAP_CALCULATOR,
  'delta-gap': DELTA_GAP_CALCULATOR,
  'winters-formula': WINTERS_FORMULA_CALCULATOR,
  'osmolar-gap': OSMOLAR_GAP_CALCULATOR,
  // Toxic Alcohols
  'tox-alc-osmolar': TOX_ALC_OSMOLAR_CALCULATOR,
  'tox-alc-which': TOX_ALC_WHICH_CALCULATOR,
  'tox-alc-fomepizole': TOX_ALC_FOMEPIZOLE_CALCULATOR,
  'tox-alc-lethal': TOX_ALC_LETHAL_CALCULATOR,
  'tox-alc-dialysis-criteria': TOX_ALC_DIALYSIS_CALCULATOR,
  'tox-alc-ethanol': TOX_ALC_ETHANOL_CALCULATOR,
  'stewart-sig': STEWART_SIG_CALCULATOR,
  'comp-rule-1': COMP_RULE_1_CALCULATOR,
  'comp-rule-2': COMP_RULE_2_CALCULATOR,
  'comp-rule-3': COMP_RULE_3_CALCULATOR,
  'comp-rule-4': COMP_RULE_4_CALCULATOR,
  'comp-rule-5': COMP_RULE_5_CALCULATOR,
  'comp-rule-6': COMP_RULE_6_CALCULATOR,
  'bsa': BSA_CALCULATOR,
  'epi-infusion': EPI_INFUSION_CALCULATOR,
  'anaphylaxis-criteria': ANAPHYLAXIS_CRITERIA_CALCULATOR,
  'burch-wartofsky': BURCH_WARTOFSKY_CALCULATOR,
  'steroid-equivalency': STEROID_EQUIVALENCY_CALCULATOR,
  'syphilis-serology': SYPHILIS_SEROLOGY_CALCULATOR,
  'scd-triage': SCD_TRIAGE_CALCULATOR,
  'qrs-risk': QRS_RISK_CALCULATOR,
  'wct-na-blockade': WCT_NA_BLOCKADE_CALCULATOR,
  'bicarb-dose': BICARB_DOSE_CALCULATOR,
  'rumack-matthew': RUMACK_MATTHEW_CALCULATOR,
  'nac-dosing': NAC_DOSING_CALCULATOR,
  'kings-college': KINGS_COLLEGE_CALCULATOR,
  'alt-apap-product': ALT_APAP_PRODUCT_CALCULATOR,
  'sal-tox-guide': SAL_TOX_GUIDE_CALCULATOR,
  'qsofa': QSOFA_CALCULATOR,
  'lrinec': LRINEC_CALCULATOR,
  'map-calculator': MAP_CALCULATOR,
  'mening-abx': MENING_ABX_CALCULATOR,
  'lp-interp': LP_INTERP_CALCULATOR,
  'ivf-cycle-day': IVF_CYCLE_DAY,
  'etco2-gap': ETCO2_GAP,
  'etco2-dka-screen': ETCO2_DKA_SCREEN,
  'atls-shock-class': ATLS_SHOCK_CLASS,
  'revised-trauma-score': REVISED_TRAUMA_SCORE,
  'atls-thoracotomy': ATLS_THORACOTOMY,
  'hcm-gradient': hcmGradient,
  'packet-clearance': PACKET_CLEARANCE_CALCULATOR,
  'maoi-crisis': MAOI_TOOLS.crisis,
  'maoi-bp': MAOI_TOOLS.bp,
  'maoi-clues': MAOI_TOOLS.clues,
  'maoi-dispo': MAOI_TOOLS.dispo,
  'hpi-material': HPI_MATERIAL,
  'hpi-tetanus': HPI_TETANUS,
  'hpi-transfer': HPI_TRANSFER,
  'fs-face-map': FACIAL_SWELLING_HUB_CALCULATORS['fs-face-map'],
  'fs-mucor-screen': FACIAL_SWELLING_HUB_CALCULATORS['fs-mucor-screen'],
  'mucor-danger-screen': MUCORMYCOSIS_CALCULATORS['mucor-danger-screen'],
  'mucor-amb-dose': MUCORMYCOSIS_CALCULATORS['mucor-amb-dose'],
  'mucor-call-script': MUCORMYCOSIS_CALCULATORS['mucor-call-script'],
  'sinus-abrs': SINUSITIS_COMPLICATIONS_CALCULATORS['sinus-abrs'],
  'sinus-antibiotics': SINUSITIS_COMPLICATIONS_CALCULATORS['sinus-antibiotics'],
  'ffx-jaw-rule': FACIAL_FRACTURES_CALCULATORS['ffx-jaw-rule'],
  'ffx-orbit-check': FACIAL_FRACTURES_CALCULATORS['ffx-orbit-check'],
  'odi-space-finder': ODONTOGENIC_INFECTION_CALCULATORS['odi-space-finder'],
  'odi-airway-risk': ODONTOGENIC_INFECTION_CALCULATORS['odi-airway-risk'],
  'paro-mumps-clock': PAROTITIS_MUMPS_CALCULATORS['paro-mumps-clock'],
  'paro-which-swelling': PAROTITIS_MUMPS_CALCULATORS['paro-which-swelling'],
  'aki-kdigo': AKI_KDIGO_CALCULATOR,
  'child-pugh': CHILD_PUGH_CALCULATOR,
  'meld-3': MELD_3_CALCULATOR,
  'ags-timeline': AGS_TIMELINE,
  'ags-discharge': AGS_DISCHARGE,
  'polydipsia-labs': POLYDIPSIA_LABS,
  'polydipsia-trend': POLYDIPSIA_TREND,
  'hemorrhoids-72h': HEMORRHOIDS_72H,
  'aub-treatment': AUB_TREATMENT_CALCULATOR,
  'pe-treatment': PE_TREATMENT_CALCULATOR,
  'hf-treatment': HF_TREATMENT_CALCULATOR,
  'pawss': PAWSS_CALCULATOR,
  'ciwa-ar': CIWA_AR_CALCULATOR,
  'factor-dosing': FACTOR_DOSING_CALCULATOR,
  'tb-risk': TB_RISK_CALCULATOR,
  'tb-drug-card': TB_DRUG_CARD_CALCULATOR,
  'tb-interaction': TB_INTERACTION_CALCULATOR,
  'tb-duration': TB_DURATION_CALCULATOR,
  'pcc-dosing': PCC_DOSING_CALCULATOR,
  'protamine-dosing': PROTAMINE_DOSING_CALCULATOR,
  'chf-ntg-calc': CHF_NTG_CALCULATOR,
  'chf-bipap': CHF_BIPAP_CALCULATOR,
  'chf-lasix-calc': CHF_LASIX_CALCULATOR,
  'chf-ehmrg': CHF_EHMRG_CALCULATOR,
  'chf-dispo': CHF_DISPO_CALCULATOR,
  'migraine-criteria': MIGRAINE_CRITERIA_CALCULATOR,
  'migraine-tx-algo': MIGRAINE_TX_ALGO_CALCULATOR,
  'dhe-protocol': DHE_PROTOCOL_CALCULATOR,
  'snake-severity': SNAKE_SEVERITY_CALCULATOR,
  'snake-antivenom': SNAKE_ANTIVENOM_CALCULATOR,
  'snake-recurrence': SNAKE_RECURRENCE_CALCULATOR,
  'coral-snake': CORAL_SNAKE_CALCULATOR,
  'aacg-iop': AACG_IOP_CALCULATOR,
  'aacg-treatment': AACG_TREATMENT_CALCULATOR,
  'aacg-meds': AACG_MEDS_CALCULATOR,
  'chemburn-ph': CHEMBURN_PH_CALCULATOR,
  'chemburn-grade': CHEMBURN_GRADE_CALCULATOR,
  'chemburn-treatment': CHEMBURN_TREATMENT_CALCULATOR,
  'orbital-chandler': ORBITAL_CHANDLER_CALCULATOR,
  'orbital-abx': ORBITAL_ABX_CALCULATOR,
  'orbital-surgery': ORBITAL_SURGERY_CALCULATOR,
  'crao-window': CRAO_WINDOW_CALCULATOR,
  'crao-fundus': CRAO_FUNDUS_CALCULATOR,
  'crao-dispo': CRAO_DISPO_CALCULATOR,
  'globe-ots': GLOBE_OTS_CALCULATOR,
  'globe-exam': GLOBE_EXAM_CALCULATOR,
  'globe-dispo': GLOBE_DISPO_CALCULATOR,
  'zargar': ZARGAR_CALCULATOR,
  'caustic-agent': CAUSTIC_AGENT_CALCULATOR,
  'young-burgess': YOUNG_BURGESS_CALCULATOR,
  'tile-classification': TILE_CLASSIFICATION_CALCULATOR,
  'wses-pelvic': WSES_PELVIC_CALCULATOR,
  'urethral-injury-risk': URETHRAL_INJURY_RISK_CALCULATOR,
  'pelvic-hemorrhage-source': PELVIC_HEMORRHAGE_SOURCE_CALCULATOR,
  // ILE Dosing (alias for intralipid tree)
  'ile-dosing': BB_INTRALIPID_CALCULATOR,
  // Marine Envenomation
  'marine-creature-id': MARINE_CREATURE_ID_CALCULATOR,
  'marine-irukandji-severity': MARINE_IRUKANDJI_SEVERITY_CALCULATOR,
  'marine-hot-water': MARINE_HOT_WATER_CALCULATOR,
  'marine-admission-criteria': MARINE_ADMISSION_CRITERIA_CALCULATOR,
  // Button Battery
  'battery-risk-stratification': BATTERY_RISK_STRATIFICATION_CALCULATOR,
  // NAT Screening
  'nat-ten4-facesp': NAT_TEN4_FACESP_CALCULATOR,
  'nat-screening': NAT_TEN4_FACESP_CALCULATOR,
  // Difficult Airway
  'lemon-score': LEMON_SCORE_CALCULATOR,
  // Serotonin Syndrome
  'hunter-criteria': HUNTER_CRITERIA_CALCULATOR,
  'ss-drug-list': SS_DRUG_LIST_CALCULATOR,
  'ss-vs-nms': SS_VS_NMS_CALCULATOR,
  'cyproheptadine-dose': CYPROHEPTADINE_DOSE_CALCULATOR,
  // Xylazine Toxicity
  'xyl-wound-staging': XYL_WOUND_STAGING_CALCULATOR,
  // Acute Pancreatitis
  'bisap': BISAP_CALCULATOR,
  'atlanta-severity': ATLANTA_SEVERITY_CALCULATOR,
  'modified-marshall': MODIFIED_MARSHALL_CALCULATOR,
  'ap-fluid-rate': AP_FLUID_RATE_CALCULATOR,
  'mctsi': MCTSI_CALCULATOR,
  'infected-necrosis-step': INFECTED_NECROSIS_STEP_CALCULATOR,
  // Suicide Risk Assessment
  'cssrs-screen': CSSRS_SCREEN_CALCULATOR,
  'safety-plan-builder': SAFETY_PLAN_BUILDER_CALCULATOR,
  // Torsades de Pointes
  'qtc-calculator': QTC_CALCULATOR,
  'qt-drug-checker': QT_DRUG_CHECKER_CALCULATOR,
  // Imaging Safety
  'mri-screen': MRI_SCREEN_CALCULATOR,
  // CT Decision Support
  'canadian-ct-head': CANADIAN_CT_HEAD_CALCULATOR,
  'wells-pe': WELLS_PE_CALCULATOR,
  'perc-rule': PERC_RULE_CALCULATOR,
  'revised-geneva': REVISED_GENEVA_CALCULATOR,
  'years-algorithm': YEARS_ALGORITHM_CALCULATOR,
  'age-adjusted-ddimer': AGE_ADJUSTED_DDIMER_CALCULATOR,
  'nm-intubation': NM_INTUBATION_CALCULATOR,
  'lmwh-dosing': LMWH_PREGNANCY_DOSING_CALCULATOR,
  'heart-score': HEART_SCORE_CALCULATOR,
  'alvarado-score': ALVARADO_SCORE_CALCULATOR,
  // Pediatric Trauma
  'broselow-weight': BROSELOW_WEIGHT_CALCULATOR,
  'peds-gcs': PEDS_GCS_CALCULATOR,
  'pecarn-head-ct': PECARN_HEAD_CT_CALCULATOR,
  'peds-blood-volume': PEDS_BLOOD_VOLUME_CALCULATOR,
  // Eating Disorders
  'marsipan-risk': MARSIPAN_RISK_CALCULATOR,
  'bmi-severity': BMI_SEVERITY_CALCULATOR,
  'vaccine': VACCINE_CALCULATOR,
  'primary-care-screening': PRIMARY_CARE_SCREENING_CALCULATOR,
  'refeeding-risk': REFEEDING_RISK_CALCULATOR,
  // Urinary Sphincter
  'ipss': IPSS_CALCULATOR,
  'pvr-interpretation': PVR_INTERPRETATION_CALCULATOR,
  'cauda-equina-checklist': CAUDA_EQUINA_CHECKLIST_CALCULATOR,
  'cauda-equina-red-flags': CAUDA_EQUINA_CHECKLIST_CALCULATOR,
  'catheter-sizing': CATHETER_SIZING_GUIDE,
  'med-retention-reference': MED_RETENTION_REFERENCE,
  'retention-meds': MED_RETENTION_REFERENCE,
  // RhoGAM Early Pregnancy
  'rhogam-decision': RHOGAM_DECISION_CALCULATOR,
  'rhig-calculator': RHOGAM_DECISION_CALCULATOR,
  'kb-dosing': KB_DOSING_CALCULATOR,
  // OHSS
  'ohss-severity': OHSS_SEVERITY_CALCULATOR,
  'ohss-admission': OHSS_ADMISSION_CALCULATOR,
  // STI Comprehensive
  'sti-syndromic-rx': STI_SYNDROMIC_RX_CALCULATOR,
  'sti-cdc-regimens': STI_CDC_REGIMENS_CALCULATOR,
  'sti-ept-generator': STI_EPT_GENERATOR_CALCULATOR,
  'sti-syphilis-staging': STI_SYPHILIS_STAGING_CALCULATOR,
  'sti-pregnancy-safety': STI_PREGNANCY_SAFETY_CALCULATOR,
  'sti-doxypep': STI_DOXYPEP_CALCULATOR,
  // Gout & Pseudogout
  'gout-acr-eular': GOUT_ACR_EULAR_CALCULATOR,
  'gout-treatment-selector': GOUT_TREATMENT_SELECTOR_CALCULATOR,
  'gout-colchicine-dosing': GOUT_COLCHICINE_DOSING_CALCULATOR,
  'gout-synovial-interpreter': GOUT_SYNOVIAL_INTERPRETER_CALCULATOR,
  'gout-vs-septic': GOUT_VS_SEPTIC_CALCULATOR,
  // Hypothermia
  'hypo-temp-convert': HYPO_TEMP_CONVERTER_CALCULATOR,
  'hypo-key-temps': HYPO_KEY_TEMPS_CALCULATOR,
  'hypo-swiss-stage': HYPO_SWISS_STAGE_CALCULATOR,
  'hypo-resus-criteria': HYPO_RESUS_CRITERIA_CALCULATOR,
  'hypo-hope-score': HYPO_HOPE_SCORE_CALCULATOR,
  'hypo-rewarming': HYPO_REWARMING_CALCULATOR,
  'hypo-ecmo-transport': HYPO_ECMO_TRANSPORT_CALCULATOR,
  // Angioedema
  'angio-airway-risk': ANGIO_AIRWAY_RISK_CALCULATOR,
  // Awake Intubation
  'awake-who-needs': AWAKE_WHO_NEEDS_CALCULATOR,
  'awake-topical-prep': AWAKE_TOPICAL_PREP_CALCULATOR,
  'awake-atomized-recipe': AWAKE_ATOMIZED_RECIPE_CALCULATOR,
  'awake-nasal-steps': AWAKE_NASAL_STEPS_CALCULATOR,
  'awake-oral-steps': AWAKE_ORAL_STEPS_CALCULATOR,
  'awake-see-cords-go': AWAKE_SEE_CORDS_GO_CALCULATOR,
  // Ear Foreign Body Removal
  'earfb-type-identifier': EARFB_TYPE_IDENTIFIER_CALCULATOR,
  'earfb-contraindication': EARFB_CONTRAINDICATION_CALCULATOR,
  'earfb-technique-guide': EARFB_TECHNIQUE_GUIDE_CALCULATOR,
  'earfb-ent-criteria': EARFB_ENT_CRITERIA_CALCULATOR,
  // Ciguatera Fish Poisoning
  'cig-fish-risk': CIG_FISH_RISK_CALCULATOR,
  'cig-symptom-assessment': CIG_SYMPTOM_CALCULATOR,
  'cig-mannitol-protocol': CIG_MANNITOL_CALCULATOR,
  'cig-disposition': CIG_DISPOSITION_CALCULATOR,
  // Traveler Infections
  'ti-geographic-risk': TI_GEOGRAPHIC_RISK_CALCULATOR,
  'ti-incubation': TI_INCUBATION_CALCULATOR,
  'ti-syndrome-ddx': TI_SYNDROME_DDX_CALCULATOR,
  'ti-malaria-ppx': TI_MALARIA_PROPHYLAXIS_CALCULATOR,
  'ti-empiric-tx': TI_EMPIRIC_TREATMENT_CALCULATOR,
  'ti-admission': TI_ADMISSION_CRITERIA_CALCULATOR,
  'ti-isolation': TI_ISOLATION_PRECAUTIONS_CALCULATOR,
  'ti-cdc-resources': TI_CDC_RESOURCES_CALCULATOR,
  // Adult UTI
  'uti-ua-interp': UTI_UA_INTERPRETER_CALCULATOR,
  'uti-crcl': UTI_CRCL_CALCULATOR,
  'crcl-cockcroft-gault': UTI_CRCL_CALCULATOR,
  'uti-abx-select': UTI_ABX_SELECTOR_CALCULATOR,
  // TTP
  'ttp-plasmic': TTP_PLASMIC_CALCULATOR,
  'ttp-tpe-volume': TTP_TPE_VOLUME_CALCULATOR,
  'ttp-tma-ddx': TTP_TMA_DDX_CALCULATOR,
  // DIC
  'dic-isth-score': DIC_ISTH_SCORE_CALCULATOR,
  'dic-jaam-score': DIC_JAAM_SCORE_CALCULATOR,
  'dic-sic-score': DIC_SIC_SCORE_CALCULATOR,
  // Coagulation Cascade
  'coag-pattern-decoder': COAG_PATTERN_DECODER_CALCULATOR,
  'coag-mixing-study': COAG_MIXING_STUDY_CALCULATOR,
  'coag-doac-reversal': COAG_DOAC_REVERSAL_CALCULATOR,
  // Testicular Torsion
  'tt-twist-score': TT_TWIST_SCORE_CALCULATOR,
  // Sports Injuries
  'sports-ottawa-knee': SPORTS_OTTAWA_KNEE_CALCULATOR,
  'sports-ottawa-ankle': SPORTS_OTTAWA_ANKLE_CALCULATOR,
  // Upper GI Bleed
  'gbs': GBS_CALCULATOR,
  'aims65': AIMS65_CALCULATOR,
  // Lower GI Bleed
  'oakland-score': OAKLAND_SCORE_CALCULATOR,
  // Community-Acquired Pneumonia Severity
  'curb-65': CURB_65_CALCULATOR,
  'psi-port': PSI_PORT_CALCULATOR,
  'smart-cop': SMART_COP_CALCULATOR,
  // Lumbar Puncture
  'lp-lab-interpreter': LP_LAB_INTERPRETER_CALCULATOR,
  'lp-ct-criteria-calc': LP_CT_CRITERIA_CALCULATOR,
  'lp-op-interpreter': LP_OP_INTERPRETER_CALCULATOR,
  // Multiple Sclerosis
  'ms-relapse-vs-pseudo': MS_RELAPSE_VS_PSEUDO_CALCULATOR,
  'ms-mcdonald': MS_MCDONALD_CALCULATOR,
  'ms-ontt-risk': MS_ONTT_RISK_CALCULATOR,
  'ms-dmt-reference': MS_DMT_REFERENCE_CALCULATOR,
  // Tetanus
  'tet-prophylaxis': TET_PROPHYLAXIS_CALCULATOR,
  'tet-spatula': TET_SPATULA_CALCULATOR,
  'tet-severity': TET_SEVERITY_CALCULATOR,
  'tet-management': TET_MANAGEMENT_CALCULATOR,
  // Burr Hole
  'bh-indication-check': BH_INDICATION_CHECK_CALCULATOR,
  'bh-side-selector': BH_SIDE_SELECTOR_CALCULATOR,
  'bh-landmark-guide': BH_LANDMARK_GUIDE_CALCULATOR,
  'bh-procedure-checklist': BH_PROCEDURE_CHECKLIST_CALCULATOR,
  // RV Assessment (Pre-Intubation)
  'rv-risk-assessment': RV_RISK_ASSESSMENT_CALCULATOR,
  'rv-echo-interpreter': RV_ECHO_INTERPRETER_CALCULATOR,
  'rv-tapse': RV_TAPSE_CALCULATOR,
  'rv-hemodynamic-calc': RV_HEMODYNAMIC_CALCULATOR,
  'rv-push-dose-calc': RV_PUSH_DOSE_CALCULATOR,
  // Cervical Spine Injuries
  'cspine-ccr': CSPINE_CCR_CALCULATOR,
  'cspine-nexus': CSPINE_NEXUS_CALCULATOR,
  'cspine-slic': CSPINE_SLIC_CALCULATOR,
  'cspine-odontoid-class': CSPINE_ODONTOID_CALCULATOR,
  'cspine-hangman-class': CSPINE_HANGMAN_CALCULATOR,
  // Neurogenic Shock
  'neuro-shock-ddx': NEURO_SHOCK_DDX_CALCULATOR,
  'neuro-shock-hemorrhage-check': NEURO_SHOCK_HEMORRHAGE_CALCULATOR,
  'neuro-shock-pressor-calc': NEURO_SHOCK_PRESSOR_CALCULATOR,
  'neuro-shock-brady-protocol': NEURO_SHOCK_BRADY_CALCULATOR,
  'neuro-shock-map-calc': NEURO_SHOCK_MAP_CALCULATOR,
  // Cauda Equina Syndrome
  'ces-screening': CES_SCREENING_CALCULATOR,
  'ces-pvr': CES_PVR_CALCULATOR,
  'cervical-myelopathy-screen': CERVICAL_MYELOPATHY_SCREEN_CALCULATOR,
  'cervical-redflag-triage': CERVICAL_REDFLAG_TRIAGE_CALCULATOR,
  'ces-timing': CES_TIMING_CALCULATOR,
  // Brain Herniation
  'hern-icp': HERN_ICP_CALCULATOR,
  'hern-cushing': HERN_CUSHING_CALCULATOR,
  'hern-mannitol-dose': HERN_MANNITOL_CALCULATOR,
  'hern-hts-dose': HERN_HTS_CALCULATOR,
  // Wrist Injuries
  'wrist-reduction-check': WRIST_REDUCTION_CALC,
  'wrist-scaphoid-suspect': WRIST_SCAPHOID_SUSPECT,
  'wrist-druj-stability': WRIST_DRUJ_STABILITY,
  'wrist-cts-risk': WRIST_CARPAL_TUNNEL_RISK,
  'wrist-splint-selector': WRIST_SPLINT_SELECTOR,
  // Ocular POCUS
  'opocus-rupture-screen': OPOCUS_RUPTURE_SCREEN_CALCULATOR,
  'opocus-rd-vs-pvd': OPOCUS_RD_VS_PVD_CALCULATOR,
  'opocus-onsd-calc': OPOCUS_ONSD_CALCULATOR,
  'opocus-checklist': OPOCUS_CHECKLIST_CALCULATOR,
  'opocus-vh-grade': OPOCUS_VH_GRADE_CALCULATOR,
  // Diplopia
  'diplopia-mono-vs-bino': DIPLOPIA_MONO_VS_BINO_CALCULATOR,
  'diplopia-cn3-risk': DIPLOPIA_CN3_RISK_CALCULATOR,
  'diplopia-3step': DIPLOPIA_3STEP_CALCULATOR,
  'diplopia-exam-checklist': DIPLOPIA_EXAM_CHECKLIST_CALCULATOR,
  'diplopia-localize': DIPLOPIA_LOCALIZE_CALCULATOR,
  // Vertigo
  'vertigo-central-checklist': VERTIGO_CENTRAL_CHECKLIST_CALCULATOR,
  // Resuscitative Hysterotomy
  'apgar': APGAR_CALCULATOR,
  // DVT
  'wells-dvt': WELLS_DVT_CALCULATOR,
  // Blood Culture Stewardship
  'shapiro': SHAPIRO_CALCULATOR,
  // Infectious Endocarditis
  'duke-iscvid': DUKE_ISCVID_CALCULATOR,
  // Asthma
  'pef-predicted': PEF_PREDICTED_CALCULATOR,
  // Oncological Emergencies
  'mascc-score': MASCC_SCORE_CALCULATOR,
  'corrected-calcium': CORRECTED_CALCIUM_CALCULATOR,
  'ecog-performance': ECOG_PERFORMANCE_CALCULATOR,
  'tls-cairo-bishop': TLS_CAIRO_BISHOP_CALCULATOR,
  'hyperca-severity': HYPERCA_SEVERITY_CALCULATOR,
  'crs-grade': CRS_GRADE_CALCULATOR,
  'ice-icans': ICE_ICANS_CALCULATOR,
  'mscc-decision': MSCC_DECISION_CALCULATOR,
  // PTSD Screening
  'pc-ptsd-5': PC_PTSD_5_CALCULATOR,
  'pcl-5': PCL_5_CALCULATOR,
  // Right Heart Failure (spesi already registered above with PE calculators)
  'bova': BOVA_CALCULATOR,
  'half-dose-alteplase': HALF_DOSE_ALTEPLASE_CALCULATOR,
  // Ocular Trauma
  'ots': OTS_CALCULATOR,
  'hyphema-calc': HYPHEMA_CALCULATOR,
  'bett-classifier': BETT_CALCULATOR,
  'roper-hall-dua': ROPER_HALL_DUA_CALCULATOR,
  'cantholysis-decision': CANTHOLYSIS_CALCULATOR,
  // Febrile Seizure
  'febsz-classifier': FEBSZ_CLASSIFIER_CALCULATOR,
  'febsz-meningitis-risk': FEBSZ_MENINGITIS_RISK_CALCULATOR,
  'febsz-recurrence': FEBSZ_RECURRENCE_CALCULATOR,
  // Peritoneal Dialysis
  'pd-peritonitis-dx': PD_PERITONITIS_DX_CALCULATOR,
  'pd-empiric-abx': PD_EMPIRIC_ABX_CALCULATOR,
  'pd-hd-bridge': PD_HD_BRIDGE_CALCULATOR,
  // Pediatric Appendicitis
  'peds-appendicitis-score': PEDS_APPENDICITIS_SCORE_CALCULATOR,
  // Pediatric Acute Asthma
  'pram-score': PRAM_SCORE_CALCULATOR,
  // Adult Pharyngitis (Strep Throat)
  'centor-mcisaac-score': CENTOR_MCISAAC_SCORE_CALCULATOR,
  // Headache Hub (added 2026-05-22 — Phase 2)
  'snoop10': SNOOP10_CALCULATOR,
  'cluster-migraine-tension-differentiator': CLUSTER_MIGRAINE_TENSION_CALCULATOR,
  'triptan-eligibility': TRIPTAN_ELIGIBILITY_CALCULATOR,
  'status-migrainosus-cocktail': STATUS_MIGRAINOSUS_COCKTAIL_CALCULATOR,
  'co-hgb-threshold': CO_HGB_THRESHOLD_CALCULATOR,
  // ICHD-3 extension panels (gap-fill — paired with existing migraine-criteria)
  'cluster-criteria': CLUSTER_CRITERIA_CALCULATOR,
  'tension-criteria': TENSION_CRITERIA_CALCULATOR,
  // Cluster-Headache + Trigeminal-Neuralgia (added 2026-05-22 — Phase 2)
  'verapamil-cluster-titration': VERAPAMIL_CLUSTER_TITRATION_CALCULATOR,
  'cbz-tn-titration': CBZ_TN_TITRATION_CALCULATOR,
  'tn-rx-ladder': TN_RX_LADDER_CALCULATOR,
  // Recurrent & Cyclical Vomiting (hyperemesis consult, added 2026-07-03)
  'puqe': PUQE_CALCULATOR,
  'cvs-rome-iv': CVS_ROME_IV_CALCULATOR,
  // Wave C — Tier 1 arithmetic (added 2026-08-23 — backfills dead calculatorLinks)
  'gestational-age': GESTATIONAL_AGE_CALCULATOR,
  'peds-ett-size': PEDS_ETT_SIZE_CALCULATOR,
  'ie-ratio': IE_RATIO_CALCULATOR,
  'vti-calculator': VTI_CALCULATOR,
  'vasopressor-equivalence': VASOPRESSOR_EQUIVALENCE_CALCULATOR,
  'norepi-calc': NOREPI_CALCULATOR,
  'dobutamine-calc': DOBUTAMINE_CALCULATOR,
  'esmolol-calc': ESMOLOL_CALCULATOR,
  'extraoral-time': EXTRAORAL_TIME_CALCULATOR,
  // Wave D — Tier 2 scores/classifications (added 2026-08-24 — backfills dead calculatorLinks)
  'rockall': ROCKALL_CALCULATOR,
  'forrest': FORREST_CALCULATOR,
  'cspine-pecarn': CSPINE_PECARN_CALCULATOR,
  'cam-icu': CAM_ICU_CALCULATOR,
  'schaefer-fuhrman': SCHAEFER_FUHRMAN_CALCULATOR,
  'pid-criteria': PID_CRITERIA_CALCULATOR,
  'ohss-vte': OHSS_VTE_CALCULATOR,
  'gifb-object-risk': GIFB_OBJECT_RISK_CALCULATOR,
  // Wave D — Tier 3 dosing batch A (added 2026-08-24)
  'colchicine-dosing': COLCHICINE_DOSING_CALCULATOR,
  'pericarditis-nsaid-dose': PERICARDITIS_NSAID_DOSE_CALCULATOR,
  // Wave D — Tier 3 dosing batch B (added 2026-08-24)
  'electrolyte-replacement': ELECTROLYTE_REPLACEMENT_CALCULATOR,
  'txa-hemoptysis': TXA_HEMOPTYSIS_CALCULATOR,
  // Wave D — Tier 3 dosing batch C (added 2026-08-24)
  'xyl-wound-antibiotics': XYL_WOUND_ANTIBIOTICS_CALCULATOR,
  'ohss-fluid': OHSS_FLUID_CALCULATOR,
};

// -------------------------------------------------------------------
// Calculator Metadata (for list views)
// -------------------------------------------------------------------

export interface CalculatorMeta {
  id: string;
  title: string;
  subtitle: string;
}

/** Get all available calculators sorted alphabetically by title */
export function getAllCalculators(): CalculatorMeta[] {
  return Object.values(CALCULATORS)
    .map(c => ({ id: c.id, title: c.title, subtitle: c.subtitle }))
    .sort((a, b) => a.title.localeCompare(b.title));
}

/**
 * Every id that `#/calculator/<id>` can actually resolve — i.e. the REGISTRY
 * KEYS, which is exactly what renderCalculator() looks up via CALCULATORS[id].
 *
 * This is deliberately NOT the same as getAllCalculators().map(c => c.id).
 * Several calculators are registered under multiple alias keys pointing at one
 * definition object, e.g.:
 *     'ecmo-ecpr-criteria': ECMO_ECPR_CRITERIA_CALCULATOR,
 *     'ecpr-criteria':      ECMO_ECPR_CRITERIA_CALCULATOR,
 * Because the shared object's internal `.id` is 'ecmo-ecpr-criteria', mapping
 * over values SILENTLY DROPS the 'ecpr-criteria' alias — so link validators
 * built on getAllCalculators() report working buttons as broken.
 *
 * That false-positive class is dangerous: it was false positives that caused
 * earlier lint versions to exclude a whole reference channel, which is how the
 * pericarditis calculator shipped broken (2026-07-19). Validators must use this
 * function so they match the router's real resolution behaviour.
 */
export function getCalculatorIds(): string[] {
  return Object.keys(CALCULATORS).sort();
}

// -------------------------------------------------------------------
// Render: Calculator List (Medical Calculators category)
// -------------------------------------------------------------------

/**
 * Calculator-list search. Title-prefix matches first; for queries ≥ 2 chars,
 * also substring-match the subtitle so "appendicitis" finds Alvarado Score
 * (subtitle "Appendicitis Prediction") and "anion" finds Anion Gap +
 * Delta Gap. Title and subtitle carry all the metadata users actually search.
 */
function rankedCalcSearch(calcs: CalculatorMeta[], query: string): CalculatorMeta[] {
  const q = query.toLowerCase();
  const titlePrefix: CalculatorMeta[] = [];
  const otherMatches: CalculatorMeta[] = [];

  for (const calc of calcs) {
    const title = calc.title.toLowerCase();
    if (title.startsWith(q)) {
      titlePrefix.push(calc);
      continue;
    }
    if (q.length < 2) continue;
    const subtitle = (calc.subtitle || '').toLowerCase();
    if (title.includes(q) || subtitle.includes(q)) {
      otherMatches.push(calc);
    }
  }

  titlePrefix.sort((a, b) => a.title.localeCompare(b.title));
  otherMatches.sort((a, b) => a.title.localeCompare(b.title));
  return [...titlePrefix, ...otherMatches];
}

/** Render the calculator list view with search */
export function renderCalculatorList(container: HTMLElement): void {
  container.innerHTML = '';
  container.classList.remove('calculator-container--nihss', 'calculator-container--obsidian', 'calculator-container--criteria-first');

  // Back button
  const backBtn = document.createElement('button');
  backBtn.className = 'btn-text';
  backBtn.textContent = '\u2190 Categories';
  backBtn.addEventListener('click', () => router.navigate('/'));
  container.appendChild(backBtn);

  // Plate: header + count + search
  const plate = document.createElement('div');
  plate.className = 'calc-drawer-plate';

  const header = document.createElement('div');
  header.className = 'category-view-header';

  const name = document.createElement('h2');
  name.className = 'category-view-name';
  name.textContent = 'Medical Calculators';

  const countEl = document.createElement('span');
  countEl.className = 'calc-drawer-count';

  header.appendChild(name);
  header.appendChild(countEl);
  plate.appendChild(header);

  const searchWrap = document.createElement('div');
  searchWrap.className = 'calculator-search-wrap';

  const searchInput = document.createElement('input');
  searchInput.type = 'search';
  searchInput.className = 'calculator-search-input';
  searchInput.placeholder = 'Search calculators\u2026';
  searchInput.setAttribute('aria-label', 'Search calculators');

  searchWrap.appendChild(searchInput);
  plate.appendChild(searchWrap);
  container.appendChild(plate);

  // Calculator list
  const list = document.createElement('div');
  list.className = 'tree-list calc-drawer';
  container.appendChild(list);

  const allCalcs = getAllCalculators();

  function renderList(filter: string): void {
    list.innerHTML = '';
    const query = filter.toLowerCase().trim();
    const filtered = query
      ? rankedCalcSearch(allCalcs, query)
      : allCalcs;

    countEl.textContent = drawerCountText(filtered.length, query !== '');

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      const emptyText = document.createElement('p');
      emptyText.textContent = 'No calculators match your search.';
      empty.appendChild(emptyText);
      list.appendChild(empty);
      return;
    }

    groupForDrawer(filtered, query).forEach((group, gi) => {
      const section = document.createElement('section');
      section.className = 'calc-drawer-group' + (group.name.length > 1 ? ' calc-drawer-group--word' : '');
      const headId = `calc-drawer-h-${gi}`;
      section.setAttribute('aria-labelledby', headId);

      const head = document.createElement('div');
      head.className = 'calc-drawer-group__head';
      const letter = document.createElement('h3');
      letter.className = 'calc-drawer-group__letter';
      letter.id = headId;
      letter.textContent = group.name;
      const n = document.createElement('span');
      n.className = 'calc-drawer-group__n';
      n.textContent = String(group.items.length);
      head.appendChild(letter);
      head.appendChild(n);

      const keys = document.createElement('div');
      keys.className = 'calc-drawer-keys';

      for (const calc of group.items) {
        const card = document.createElement('button');
        card.className = 'tree-card';
        card.setAttribute('aria-label', `${calc.title} \u2014 ${calc.subtitle}`);

        card.addEventListener('click', () => {
          router.navigate(`/calculator/${calc.id}`);
        });

        const title = document.createElement('div');
        title.className = 'tree-card-title';
        title.textContent = calc.title;

        const subtitle = document.createElement('div');
        subtitle.className = 'tree-card-subtitle';
        subtitle.textContent = calc.subtitle;

        card.appendChild(title);
        card.appendChild(subtitle);
        keys.appendChild(card);
      }

      section.appendChild(head);
      section.appendChild(keys);
      list.appendChild(section);
    });
  }

  searchInput.addEventListener('input', () => {
    renderList(searchInput.value);
    // The plate stays on screen while scrolled deep; show the top of the new ranking, not its tail.
    container.scrollTop = 0;
  });
  renderList('');
}

// -------------------------------------------------------------------
// Render: Calculator
// -------------------------------------------------------------------

/** Render a clinical calculator into a container */
/** Add a persistent custom scroll indicator for iOS (which hides native scrollbars).
 *  The track is appended inside the scrollable container so it gets cleaned up
 *  automatically when the container's innerHTML is cleared on route change. */
function addScrollIndicator(scrollParent: HTMLElement): void {
  const track = document.createElement('div');
  track.className = 'calc-scroll-track';
  const thumb = document.createElement('div');
  thumb.className = 'calc-scroll-thumb';
  track.appendChild(thumb);

  // Append inside the scroll container — cleared automatically on route change
  scrollParent.appendChild(track);

  function update(): void {
    const el = scrollParent;
    const scrollH = el.scrollHeight;
    const clientH = el.clientHeight;
    if (scrollH <= clientH) {
      track.style.display = 'none';
      return;
    }
    track.style.display = 'block';
    const ratio = clientH / scrollH;
    const thumbH = Math.max(ratio * clientH, 40);
    const maxScroll = scrollH - clientH;
    const scrollPct = el.scrollTop / maxScroll;
    const maxTop = clientH - thumbH;
    thumb.style.height = `${thumbH}px`;
    thumb.style.top = `${scrollPct * maxTop}px`;
  }

  scrollParent.addEventListener('scroll', update, { passive: true });
  // Initial check after content renders
  setTimeout(update, 200);
  setTimeout(update, 800);
}

function shouldUseStickyScoreDisplay(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true;
  }

  return window.matchMedia('(min-width: 640px) and (hover: hover) and (pointer: fine)').matches;
}

/** Where a next-step key may point: a registered calculator, or a consult the category list still shows (hidden consults are already dropped there). */
function resolveNextStep(kind: 'calculator' | 'tree', id: string): NextStepTarget {
  if (kind === 'calculator') {
    const d = CALCULATORS[id];
    return d && d.title ? { title: d.title, subtitle: d.subtitle || '' } : null;
  }
  const t = getAllCategories().flatMap((c) => c.decisionTrees).find((x) => x.id === id);
  return t && t.title ? { title: t.title, subtitle: t.subtitle || '' } : null;
}

/** `opts.consult`: the consult this calculator was opened from (route handler), or null/absent for Med-Calc and links: then everything is as before. */
export function renderCalculator(container: HTMLElement, calculatorId: string, opts?: { consult?: ConsultOrigin | null }): void {
  const consult = opts?.consult ?? null;
  const calc = CALCULATORS[calculatorId];
  if (!calc) {
    renderCalcNotFound(container, calculatorId);
    return;
  }

  // Track calculator open for KittMD analytics
  trackCalcOpen(calculatorId);

  container.innerHTML = '';
  const isFastStrokeCalculator = calculatorId === 'nihss' || calculatorId === 'stroke-syndrome-calculator' || calculatorId === 'extubation-readiness-checklist';
  container.classList.toggle('calculator-container--nihss', isFastStrokeCalculator);
  container.classList.toggle('calculator-container--obsidian', !calc.customRender && !isFastStrokeCalculator);
  container.classList.toggle('calculator-container--scale', scaleModelOf(calc) !== null);
  const useStickyScoreDisplay = shouldUseStickyScoreDisplay() && !calc.dockAlways;
  const criteriaFirst = criteriaFirstEligible(calc, { fastStroke: isFastStrokeCalculator, sticky: useStickyScoreDisplay });
  container.classList.toggle('calculator-container--criteria-first', criteriaFirst);

  // Add custom scroll indicator for TBSA calculators (iOS hides native scrollbar)
  if (calculatorId.startsWith('tbsa')) {
    addScrollIndicator(container);
  }

  // Header: the raised plate. The Back key is its first child.
  const header = document.createElement('div');
  header.className = 'calculator-header calculator-header--plate';

  const backBtn = document.createElement('button');
  backBtn.className = 'btn-text calculator-plate-back';
  backBtn.setAttribute('aria-label', 'Back');
  const chev = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  chev.setAttribute('viewBox', '0 0 24 24');
  chev.setAttribute('class', 'calculator-plate-back__chev');
  chev.setAttribute('aria-hidden', 'true');
  chev.setAttribute('fill', 'none');
  chev.setAttribute('stroke', 'currentColor');
  chev.setAttribute('stroke-width', '2.2');
  chev.setAttribute('stroke-linecap', 'round');
  chev.setAttribute('stroke-linejoin', 'round');
  const chevPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  chevPath.setAttribute('d', 'M15 5l-7 7 7 7');
  chev.appendChild(chevPath);
  backBtn.appendChild(chev);
  backBtn.appendChild(document.createTextNode('Back'));
  backBtn.addEventListener('click', () => history.back());
  header.appendChild(backBtn);

  const title = document.createElement('h1');
  title.className = 'calculator-title';
  title.textContent = calc.title;
  header.appendChild(title);

  const subtitle = document.createElement('p');
  subtitle.className = 'calculator-subtitle';
  subtitle.textContent = calc.subtitle;
  header.appendChild(subtitle);

  container.appendChild(header);

  // Description
  const desc = document.createElement('p');
  desc.className = 'calculator-description';
  renderDescription(desc, calc.id, calc.description);
  container.appendChild(desc);

  if (calc.image) {
    const figure = document.createElement('figure');
    figure.className = 'wizard-image-figure calculator-figure';
    const imgEl = document.createElement('img');
    imgEl.src = calc.image.src;
    imgEl.alt = calc.image.alt;
    imgEl.className = 'wizard-image';
    imgEl.loading = 'lazy';
    const captionText = calc.image.caption || calc.image.alt;
    imgEl.setAttribute('role', 'button');
    imgEl.setAttribute('tabindex', '0');
    imgEl.setAttribute('aria-label', 'Open full size image: ' + calc.image.alt);
    const openImage = (): void => {
      if (document.querySelector('.image-lightbox-overlay')) return;
      showImageLightbox(imgEl.src, captionText);
    };
    imgEl.addEventListener('click', openImage);
    imgEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) openImage(); }
    });
    figure.appendChild(imgEl);
    if (calc.image.caption) {
      const cap = document.createElement('figcaption');
      cap.className = 'wizard-image-caption';
      cap.textContent = calc.image.caption;
      figure.appendChild(cap);
    }
    container.appendChild(figure);
  }

  if (calc.explainer) {
    const explain = document.createElement('p');
    explain.className = 'calculator-explainer';
    renderBodyText(explain, `[${calc.explainer.label}](#/info/${calc.explainer.infoPageId})`);
    explain.addEventListener('click', (event) => handleInlineLinkClick(event));
    container.appendChild(explain);
  }

  // Feature 1: Scroll sentinel for sticky score detection
  const sentinel = document.createElement('div');
  sentinel.className = 'calculator-scroll-sentinel';
  container.appendChild(sentinel);

  // Score display (will update in real-time) — only if calculator has computeResult
  const scoreDisplay = document.createElement('div');
  scoreDisplay.className = useStickyScoreDisplay
    ? 'calculator-score-display calculator-score-display--sticky'
    : 'calculator-score-display';
  if (calculatorId === 'nihss') {
    scoreDisplay.classList.add('nihss-fast-score-display');
  } else if (calculatorId === 'stroke-syndrome-calculator') {
    scoreDisplay.classList.add('syndrome-fast-score-display');
  } else if (calculatorId === 'extubation-readiness-checklist') {
    scoreDisplay.classList.add('extubation-fast-score-display');
  }
  scoreDisplay.id = 'calc-score-display';
  if (!calc.customRender || calc.computeResult) {
    container.appendChild(scoreDisplay);

    // Feature 1: Intersection observer for stuck state
    if (useStickyScoreDisplay) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          scoreDisplay.classList.toggle('calculator-score-display--stuck', !entry.isIntersecting);
        },
        { threshold: 0, rootMargin: '-56px 0px 0px 0px' }
      );
      observer.observe(sentinel);
    }
  }

  // Custom render path (e.g., SVG body diagrams)
  if (calc.customRender) {
    const customContainer = document.createElement('div');
    customContainer.className = 'calculator-form';
    container.appendChild(customContainer);

    calc.customRender(customContainer, (values: Record<string, number>) => {
      if (calc.computeResult) {
        const result = calc.computeResult(values);
        scoreDisplay.innerHTML = '';

        const scoreNum = document.createElement('div');
        scoreNum.className = 'calculator-score-number';
        scoreNum.textContent = result.value;
        scoreDisplay.appendChild(scoreNum);

        const labelEl = document.createElement('div');
        labelEl.className = 'calculator-result-label';
        labelEl.textContent = result.label;
        labelEl.style.color = `var(${result.colorVar})`;
        scoreDisplay.appendChild(labelEl);

        const descEl = document.createElement('div');
        descEl.className = 'calculator-result-risk';
        renderBodyText(descEl, result.description);
    descEl.addEventListener('click', (event) => handleInlineLinkClick(event));
        scoreDisplay.appendChild(descEl);
      }
    });

    // Threshold note
    const threshold = document.createElement('div');
    threshold.className = 'calculator-threshold';
    threshold.textContent = calc.thresholdNote;
    container.appendChild(threshold);

    // Citations
    const citationSection = document.createElement('details');
    citationSection.className = 'calculator-citations';

    const citSummary = document.createElement('summary');
    citSummary.textContent = `References (${calc.citations.length})`;
    citationSection.appendChild(citSummary);

    const citList = document.createElement('ol');
    citList.className = 'calculator-citation-list';
    for (const cit of calc.citations) {
      const li = document.createElement('li');
      li.textContent = cit;
      citList.appendChild(li);
    }
    citationSection.appendChild(citList);
    container.appendChild(citationSection);

    // Initial render with empty state
    if (calc.computeResult) {
      const initial = calc.computeResult({ '__tbsa': 0, '__tbsa_2nd': 0, '__tbsa_3rd': 0 });
      scoreDisplay.innerHTML = '';
      const scoreNum = document.createElement('div');
      scoreNum.className = 'calculator-score-number';
      scoreNum.textContent = initial.value;
      scoreDisplay.appendChild(scoreNum);
      const labelEl = document.createElement('div');
      labelEl.className = 'calculator-result-label';
      labelEl.textContent = initial.label;
      labelEl.style.color = `var(${initial.colorVar})`;
      scoreDisplay.appendChild(labelEl);
      const descEl = document.createElement('div');
      descEl.className = 'calculator-result-risk';
      descEl.textContent = initial.description;
      scoreDisplay.appendChild(descEl);
    }

    return;
  }

  // Form
  const form = document.createElement('div');
  form.className = 'calculator-form';

  // State for field values
  const fieldValues: Record<string, number> = {};
  for (const field of calc.fields) {
    fieldValues[field.name] = 0;
  }

  // Field callbacks only fire on real user input; the first one lifts the result band out of neutral.
  let dock: { sync(): void } | null = null;
  const onFieldChange = (): void => {
    scoreDisplay.dataset.touched = '1';
    updateScore(calc, fieldValues, scoreDisplay);
    syncNextStepKeys(scoreDisplay, calculatorId, resolveNextStep);
    dock?.sync();
  };

  // Opened from a consult: its numbers fill the boxes (services/calc-carry.ts). Inside a consult patient-context is never read or written.
  const carry: CalcCarry | null = consult
    ? createCalcCarry({ calcId: calculatorId, fields: calc.fields, origin: consult, values: fieldValues, display: scoreDisplay, onChange: onFieldChange })
    : null;
  if (consult && carry) {
    setConsultOnScreen(consult); // a drug window opened from here belongs to the same consult
    watchConsultFacts(() => carry.refresh());
  }

  // Render fields
  for (const field of calc.fields) {
    const fieldEl = document.createElement('div');
    fieldEl.className = 'calculator-field';

    if (calculatorId === 'hypo-hope-score' && field.name === 'temp') {
      renderHopeTemperature(fieldEl, fieldValues, onFieldChange);
    } else if (field.type === 'number') {
      const input = renderNumberField(fieldEl, field, fieldValues, onFieldChange, consult !== null);
      carry?.attach(field, input, fieldEl);
    } else if (field.type === 'select') {
      renderSelectField(fieldEl, field, fieldValues, onFieldChange);
    } else {
      renderToggleField(fieldEl, field, fieldValues, onFieldChange, Boolean(calc.computeResult));
    }

    form.appendChild(fieldEl);
  }

  container.appendChild(form);

  // Threshold note
  const threshold = document.createElement('div');
  threshold.className = 'calculator-threshold';
  threshold.textContent = calc.thresholdNote;
  container.appendChild(threshold);

  // Citations
  const citationSection = document.createElement('details');
  citationSection.className = 'calculator-citations';

  const citSummary = document.createElement('summary');
  citSummary.textContent = `References (${calc.citations.length})`;
  citationSection.appendChild(citSummary);

  const citList = document.createElement('ol');
  citList.className = 'calculator-citation-list';
  for (const cit of calc.citations) {
    const li = document.createElement('li');
    li.textContent = cit;
    citList.appendChild(li);
  }
  citationSection.appendChild(citList);
  container.appendChild(citationSection);

  // Initial score render. From a consult: a result shows on arrival only when every box was filled from it; otherwise the answer area is
  // drawn exactly as with empty boxes and the filled values are held, so the first control touched computes with them. Filling is not a use.
  const fills = carry ? Object.keys(carry.plan.fills).length > 0 : false;
  if (carry && fills && carry.plan.allCarried) carry.fill();
  updateScore(calc, fieldValues, scoreDisplay, !fills);
  if (carry && fills && !carry.plan.allCarried) carry.fill();
  if (criteriaFirst) dock = mountScoreDock(container, scoreDisplay);

  // Pediatric Dose Calculator: a weight gives the condition keys and the card for that weight (peds-weight-card.ts).
  if (calc.id === 'peds-dose') mountPedsWeightCard({ container, header, desc, sentinel, scoreDisplay, form, threshold, citations: citationSection, def: calc });
}

// -------------------------------------------------------------------
// Field Renderers
// -------------------------------------------------------------------

// HOPE always receives Celsius. Keep the measurement separate from the rounded display.
function renderHopeTemperature(container: HTMLElement, values: Record<string, number>, onChange: () => void): void {
  const label = document.createElement('label');
  label.className = 'calculator-field-label';
  const row = document.createElement('div');
  row.className = 'calculator-number-row';
  row.style.columnGap = '6px';
  const input = document.createElement('input');
  input.type = 'text';
  input.inputMode = 'decimal';
  input.autocomplete = 'off';
  input.className = 'calculator-number-input';
  input.id = 'hope-core-temp';
  label.htmlFor = input.id;
  const hint = document.createElement('div');
  hint.className = 'calculator-field-desc';
  hint.id = 'hope-temp-hint';
  hint.setAttribute('aria-live', 'polite');
  input.setAttribute('aria-describedby', hint.id);
  let unit: '°C' | '°F' = '°C';
  let celsius: number | undefined;
  let original = '';
  let enteredIn: '°C' | '°F' = '°C';
  delete values.temp;

  function button(text: string, action: () => void) {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = text;
    el.style.cssText = 'flex:0 0 46px;min-height:46px;border:1px solid #8a3324;border-radius:6px;font:bold 18px system-ui;padding:0';
    el.addEventListener('click', action);
    return el;
  }
  const sign = button('±', () => {
    input.value = input.value.startsWith('-') ? input.value.slice(1) : '-' + input.value;
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
    read();
  });
  sign.setAttribute('aria-label', 'Toggle negative temperature');
  const metric = button('°C', () => switchUnit('°C'));
  const imperial = button('°F', () => switchUnit('°F'));
  row.append(sign, input, metric, imperial);
  container.append(label, row, hint);

  function display(scale: string) {
    if (celsius === undefined) return '';
    const value = scale === '°C' ? celsius : celsius * 1.8 + 32;
    return String(Number(value.toFixed(4)));
  }
  function refresh() {
    label.textContent = 'Core temperature at admission (' + unit + ')';
    for (const [el, active] of [[metric, unit === '°C'], [imperial, unit === '°F'], [sign, input.value.startsWith('-')]] as const) {
      el.setAttribute('aria-pressed', String(active));
      el.style.backgroundColor = active ? '#8a3324' : '#fff';
      el.style.color = active ? '#fff' : '#70271b';
    }
    const other = unit === '°C' ? '°F' : '°C';
    hint.textContent = celsius === undefined
      ? (input.value && input.value !== '-' ? 'Enter a decimal temperature.' : 'Use ± to change the sign.')
      : display(other) + other + (celsius <= 0 || celsius >= 35 ? ' · Check core temperature and units.' : '');
  }
  function switchUnit(next: typeof unit) {
    if (next === unit) return;
    unit = next;
    if (celsius !== undefined) input.value = unit === enteredIn ? original : display(unit);
    refresh();
  }
  function read() {
    input.value = input.value.replace(/−/g, '-').replace(',', '.');
    original = input.value;
    enteredIn = unit;
    const valid = /^-?(?:\d{1,3}(?:\.\d{0,4})?|\.\d{1,4})$/.test(original);
    celsius = valid ? (unit === '°C' ? Number(original) : (Number(original) - 32) / 1.8) : undefined;
    if (celsius === undefined) delete values.temp;
    else values.temp = celsius;
    refresh();
    onChange();
  }
  input.addEventListener('input', read);
  refresh();
}

function renderNumberField(
  container: HTMLElement,
  field: CalculatorField,
  values: Record<string, number>,
  onChange: () => void,
  inConsult = false,
): HTMLInputElement {
  const label = document.createElement('label');
  label.className = 'calculator-field-label';
  label.textContent = field.label;
  container.appendChild(label);

  if (field.description) {
    const desc = document.createElement('span');
    desc.className = 'calculator-field-desc';
    desc.textContent = field.description;
    container.appendChild(desc);
  }

  const inputRow = document.createElement('div');
  inputRow.className = 'calculator-number-row';

  const input = document.createElement('input');
  input.type = 'number';
  input.className = 'calculator-number-input';
  // Use decimal keyboard for fields that accept fractional values (weight, dose/kg, etc.)
  input.inputMode = field.valueIsPoints ? 'decimal' : 'numeric';
  // Allow negative values for fields like base excess
  if (!field.allowNegative) {
    input.min = '0';
  }
  input.max = field.valueIsPoints ? '9999' : '150';
  input.step = field.valueIsPoints ? 'any' : '1';
  input.placeholder = field.allowNegative ? '' : '0';
  input.setAttribute('aria-label', field.label);

  let carryCaption: HTMLElement | null = null;

  input.addEventListener('input', () => {
    const val = field.valueIsPoints ? parseFloat(input.value) : parseInt(input.value, 10);
    values[field.name] = isNaN(val) ? 0 : val;
    carryCaption?.remove(); // typed over: no longer "from earlier"
    carryCaption = null;

    // Capture weight/age to patient context (never inside a consult: it holds that consult's own numbers)
    if (!inConsult) {
      if (field.name === 'weight' && val > 0) {
        setPatientContext({ weight: val });
      } else if (field.name === 'age' && val >= 0) {
        setPatientContext({ age: val });
      }
    }

    onChange();
  });

  // Auto-fill from patient context only when entered recently (<= 30 min), and say so below.
  const ctx = inConsult ? {} as ReturnType<typeof getFreshPatientContext> : getFreshPatientContext();
  let carryKey: 'weight' | 'age' | null = null;
  if (field.name === 'weight' && ctx.weight && ctx.weight > 0) {
    input.value = String(ctx.weight);
    values[field.name] = ctx.weight;
    carryKey = 'weight';
  } else if (field.name === 'age' && ctx.age !== undefined && ctx.age >= 0) {
    input.value = String(ctx.age);
    values[field.name] = ctx.age;
    carryKey = 'age';
  }

  inputRow.appendChild(input);

  if (field.unit) {
    const unit = document.createElement('span');
    unit.className = 'calculator-number-unit';
    unit.textContent = field.unit;
    inputRow.appendChild(unit);
  }

  container.appendChild(inputRow);

  if (carryKey) {
    const key = carryKey;
    const enteredAt = getContextFieldTime(key);
    const caption = document.createElement('div');
    caption.className = 'carry-caption';
    const text = document.createElement('span');
    text.textContent = enteredAt !== undefined
      ? `From earlier entry \u00B7 ${formatEnteredTime(enteredAt)}`
      : 'From earlier entry';
    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'carry-caption__clear';
    clearBtn.textContent = 'Clear';
    clearBtn.setAttribute('aria-label', `Clear earlier ${field.label}`);
    clearBtn.addEventListener('click', () => {
      input.value = '';
      values[field.name] = 0;
      clearPatientContext(key);
      caption.remove();
      carryCaption = null;
      onChange();
    });
    caption.appendChild(text);
    caption.appendChild(clearBtn);
    container.appendChild(caption);
    carryCaption = caption;
  }

  // Points indicator — only when the helper carries meaning.
  // valueIsPoints is overloaded: true scoring (age contributes 1 pt/year) AND
  // formula-input plumbing (Weight, TBSA, Sodium) where the value just feeds
  // computeResult. The "pts = age" helper is only correct for the age field;
  // for formula inputs the unit + label already explain the field, so omit
  // the points span entirely rather than mislabeling it.
  const isAgeScoring = field.valueIsPoints && field.name === 'age';
  const isFixedPointScoring = !field.valueIsPoints && field.points > 0;
  if (isAgeScoring || isFixedPointScoring) {
    const points = document.createElement('span');
    points.className = 'calculator-field-points';
    points.textContent = isAgeScoring ? 'pts = age' : `+${field.points} pts`;
    container.appendChild(points);
  }
  return input;
}

function renderToggleField(
  container: HTMLElement,
  field: CalculatorField,
  values: Record<string, number>,
  onChange: () => void,
  formulaMode = false,
): void {
  const row = document.createElement('div');
  row.className = 'calculator-toggle-row';

  const labelWrap = document.createElement('div');
  labelWrap.className = 'calculator-toggle-label-wrap';

  const label = document.createElement('span');
  label.className = 'calculator-field-label';
  label.textContent = field.label;
  labelWrap.appendChild(label);

  if (field.description) {
    const desc = document.createElement('span');
    desc.className = 'calculator-field-desc';
    desc.textContent = field.description;
    labelWrap.appendChild(desc);
  }

  row.appendChild(labelWrap);

  // Points badge. Formula-based calculators often use toggles as clinical
  // context flags rather than additive score variables, so showing "+0" or
  // "+1" is misleading there.
  if (!formulaMode) {
    const pointsBadge = document.createElement('span');
    pointsBadge.className = 'calculator-field-points';
    pointsBadge.textContent = `+${field.points}`;
    row.appendChild(pointsBadge);
  }

  // Toggle switch
  const toggleLabel = document.createElement('label');
  toggleLabel.className = 'calculator-toggle';
  toggleLabel.setAttribute('aria-label', `${field.label}: toggle`);

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'calculator-toggle-input';

  const slider = document.createElement('span');
  slider.className = 'calculator-toggle-slider';

  toggleLabel.appendChild(checkbox);
  toggleLabel.appendChild(slider);
  row.appendChild(toggleLabel);

  checkbox.addEventListener('change', () => {
    values[field.name] = checkbox.checked ? (formulaMode && field.points === 0 ? 1 : field.points) : 0;
    onChange();
  });

  container.appendChild(row);
}

function renderSelectField(
  container: HTMLElement,
  field: CalculatorField,
  values: Record<string, number>,
  onChange: () => void,
): void {
  const row = document.createElement('div');
  row.className = 'calculator-select-row';

  const labelWrap = document.createElement('div');
  labelWrap.className = 'calculator-toggle-label-wrap';

  const label = document.createElement('span');
  label.className = 'calculator-field-label';
  label.textContent = field.label;
  labelWrap.appendChild(label);

  if (field.description) {
    const desc = document.createElement('span');
    desc.className = 'calculator-field-desc';
    desc.textContent = field.description;
    labelWrap.appendChild(desc);
  }
  if (field.bullets?.length) {
    const ul = document.createElement('ul');
    ul.className = 'calculator-field-bullets';
    for (const b of field.bullets) {
      const li = document.createElement('li');
      li.textContent = b;
      ul.appendChild(li);
    }
    labelWrap.appendChild(ul);
  }

  row.appendChild(labelWrap);
  container.appendChild(row);

  const selectRow = document.createElement('div');
  selectRow.className = 'calculator-select-input-row';

  const select = document.createElement('select');
  select.className = 'calculator-select-input';
  select.setAttribute('aria-label', field.label);

  if (field.selectOptions) {
    for (const opt of field.selectOptions) {
      const option = document.createElement('option');
      option.value = String(opt.points);
      option.textContent = field.hideOptionPoints ? opt.label : `${opt.label} (${opt.points})`;
      select.appendChild(option);
    }
  }

  select.addEventListener('change', () => {
    values[field.name] = parseFloat(select.value);
    onChange();
  });

  // Initialize value with first option
  if (field.selectOptions && field.selectOptions.length > 0) {
    values[field.name] = field.selectOptions[0].points;
  }

  selectRow.appendChild(select);
  container.appendChild(selectRow);
}

// -------------------------------------------------------------------
// Score Computation & Display
// -------------------------------------------------------------------

export type ResultTone = 'red' | 'green' | 'neutral';

let ageSafeCache: boolean | null = null;
/** age is the only number the app carries between calculators; it is integer-safe only if no calculator's age box takes decimals as points. */
function ageIsIntegerSafe(): boolean {
  if (ageSafeCache === null) {
    ageSafeCache = Object.values(CALCULATORS).every((c) => (c.fields || []).every((f) => !(f.type === 'number' && f.name === 'age' && f.valueIsPoints)));
  }
  return ageSafeCache;
}

const SCALE_MODELS = new WeakMap<CalculatorDefinition, ScaleModel | null>();
function scaleModelOf(calc: CalculatorDefinition): ScaleModel | null {
  let m = SCALE_MODELS.get(calc);
  if (m === undefined) {
    m = buildScaleModel(calc, ageIsIntegerSafe());
    SCALE_MODELS.set(calc, m);
  }
  return m;
}

/** Test hook: the scale model the renderer uses for a registry calculator (null if it does not qualify). */
export function scoreScaleModel(calculatorId: string): ScaleModel | null {
  const calc = CALCULATORS[calculatorId];
  return calc ? scaleModelOf(calc) : null;
}

/** Test hook: the registry definition for a calculator id. */
export function calculatorDefinition(calculatorId: string): CalculatorDefinition | undefined {
  return CALCULATORS[calculatorId];
}

/** Test hook: registry keys that put their questions first with a docked result (phone layout). */
export function criteriaFirstIds(): string[] {
  return Object.keys(CALCULATORS).filter((k) => {
    const fastStroke = k === 'nihss' || k === 'stroke-syndrome-calculator' || k === 'extubation-readiness-checklist';
    return criteriaFirstEligible(CALCULATORS[k], { fastStroke, sticky: false });
  });
}

/** Test hook: registry keys that draw the scale. */
export function scoreScaleIds(): string[] {
  return Object.keys(CALCULATORS).filter((k) => scaleModelOf(CALCULATORS[k]) !== null);
}

/** Band tone from the colour variable the app's own result already carries. The number is never used. */
export function resultTone(colorVar: string | undefined): ResultTone {
  if (colorVar === '--color-danger' || colorVar === '--color-critical') return 'red';
  if (colorVar === '--color-success' || colorVar === '--color-decision-active') return 'green';
  return 'neutral';
}

const SCORE_NUMERAL = /^([<>~\u2264\u2265]?\s?[-\u2212]?[\d][\d.,]*(?:\s?[\u2013\u2014-]\s?[\d][\d.,]*)?)(\s?\S.*)?$/;

/** Splits a leading numeral from trailing unit text: same characters. */
export function splitScoreText(text: string): { num: string; unit: string } | { long: true } | null {
  if (text.length > 14) return { long: true };
  if (!/^[<>~\u2264\u2265]?\s?[-\u2212]?\d/.test(text)) return { long: true };
  const m = text.match(SCORE_NUMERAL);
  if (!m || !m[2]) return null;
  if (/\d/.test(m[2])) return { long: true };
  return { num: m[1], unit: m[2] };
}

function setScoreNumber(el: HTMLElement, text: string): void {
  const parts = splitScoreText(text);
  if (parts && 'long' in parts) {
    el.classList.add('calculator-score-number--long');
    el.textContent = text;
  } else if (parts) {
    el.textContent = '';
    el.appendChild(document.createTextNode(parts.num));
    const unit = document.createElement('span');
    unit.className = 'calculator-score-unit';
    unit.textContent = parts.unit;
    el.appendChild(unit);
  } else {
    el.textContent = text;
  }
}

// Present the existing result only. Copy and scoring still use the calculator definition.
function resultPart(tag: string, name: string, text = ''): HTMLElement {
  const node = document.createElement(tag);
  node.className = 'calc-readout-' + name;
  node.textContent = text;
  return node;
}

function showContributions(root: HTMLElement, fields: CalculatorField[], values: Record<string, number>): void {
  const receipt = resultPart('div', 'receipt');
  for (const field of fields) {
    if (field.type !== 'toggle' || !values[field.name]) continue;
    const line = resultPart('div', 'item');
    line.append(resultPart('span', 'name', field.label), resultPart('b', 'points', '+' + field.points));
    receipt.append(line);
  }
  if (receipt.childElementCount) {
    root.dataset.readout = 'wells-pe';
    root.append(receipt);
  }
}

function formatCalculatorReadout(id: string, root: HTMLElement): void {
  const rows = [...root.querySelectorAll<HTMLElement>(':scope > p')];
  const text = rows.map(p => p.textContent ?? '');
  if (!rows.length) return;

  // Only reflow complete, recognized lines. Preserve links, emphasis and original text.
  function split(start: number, patterns: RegExp[], name: string): boolean {
    const parts = patterns.map((pattern, i) => {
      const row = rows[start + i];
      if (!row || row.querySelector(':not(strong)')) return null;
      const match = text[start + i].match(pattern);
      if (!match || match.slice(1).join('') !== row.textContent) return null;
      const bold = [...row.querySelectorAll('strong')].map(el => el.textContent);
      const pieces = match.slice(1);
      if (bold.some(label => !pieces.some(s => s.trim() === label))) return null;
      return pieces.map((s, j) => resultPart(bold.includes(s.trim()) ? 'strong' : 'span', 'part' + j, s));
    });
    if (parts.includes(null)) return false;
    parts.forEach((nodes, i) => {
      if (!nodes) return;
      rows[start + i].replaceChildren(...nodes);
      rows[start + i].classList.add('calc-readout-' + name);
    });
    return true;
  }

  switch (id) {
    case 'co-half-life': {
      const times = text.slice(1, 4).map(t => Number(t.match(/~(\d+) min\b/)?.[1]));
      if (times.length !== 3 || !times.every(n => n > 0 && Number.isFinite(n))) return;
      const longest = Math.max(...times);
      times.forEach((v, i) => {
        rows[i + 1].classList.add('calc-readout-bar');
        rows[i + 1].style.setProperty('--len', 100 * v / longest + '%');
      });
      break;
    }
    case 'pdp-epi-quick': {
      const diluent = rows[1]?.querySelectorAll('strong')[1]?.textContent;
      const draw = rows[2]?.querySelector('strong')?.textContent;
      // The graduated illustration is specific to this exact preparation.
      if (diluent !== '9 mL NS' || draw !== '1 mL from cardiac epi amp' ||
          !text[4]?.startsWith('RESULT: 10 mL at ')) return;
      const mix = resultPart('div', 'mix');
      mix.setAttribute('aria-hidden', 'true');
      mix.append(resultPart('div', 'tube'), resultPart('span', 'diluent', diluent), resultPart('span', 'draw', draw));
      rows[4].before(mix);
      rows[4].classList.add('calc-readout-final');
      break;
    }
    case 'nac-dosing':
      if (!split(0, Array(3).fill(/^(Bag \d.*?:)( .+?)( over .+)$/), 'bag')) return;
      break;
    case 'corrected-na':
      if (!split(0, Array(3).fill(/^([^:]+:)( [+-]?[\d.]+ mEq\/L)(.*)$/), 'sum')) return;
      break;
    case 'epi-infusion':
      if (!split(0, [/^(.+? mcg\/min)( at .+? mcg\/mL)( = .+? mL\/min)( = .+ mL\/hr)$/], 'pump')) return;
      break;
    case 'steroid-equivalency':
      if (text[1] !== 'EQUIVALENT DOSES:' || rows.length < 8 ||
          !rows.slice(2, 8).every(p => p.textContent?.startsWith('•') && p.querySelector('strong'))) return;
      rows.slice(2, 8).forEach(p => p.classList.add('calc-readout-equiv'));
      break;
    case 'mtp-component':
      if (!split(1, [/^(• )(FFP:)( .+)$/, /^(• )(Platelets:)( .+?)( OR )(.*)$/], 'supply')) return;
      rows[0].classList.add('calc-readout-head');
      break;
    case 'bot-timeline':
      if (text[1] !== 'Typical Progression:' || !split(2, Array(6).fill(/^(- .+?:)( .+)$/), 'date')) return;
      break;
    case 'chf-bipap': {
      if (!/^START:/i.test(text[0]) || !/^TARGET:/i.test(text[1])) return;
      const pair = resultPart('div', 'settings');
      rows[0].before(pair);
      pair.append(rows[0], rows[1]);
      break;
    }
    default: return;
  }
  root.dataset.readout = id;
}

function updateScore(
  calc: CalculatorDefinition,
  values: Record<string, number>,
  display: HTMLElement,
  track = true,
): void {
  // Track calculator usage for KittMD analytics (field structure only, no actual values)
  const fieldNames = calc.fields.map(f => f.name);

  // Formula-based calculator override
  if (calc.computeResult) {
    const result = calc.computeResult(values);
    if (track) trackCalcSubmit(calc.id, fieldNames, result.label);
    display.innerHTML = '';
    display.dataset.tone = resultTone(result.colorVar);

    const scoreNum = document.createElement('div');
    scoreNum.className = 'calculator-score-number';
    setScoreNumber(scoreNum, result.value);
    display.appendChild(scoreNum);

    const labelEl = document.createElement('div');
    labelEl.className = 'calculator-result-label';
    labelEl.textContent = result.label;
    labelEl.style.color = `var(${result.colorVar})`;
    display.appendChild(labelEl);

    const descEl = document.createElement('div');
    descEl.className = 'calculator-result-risk';
    renderBodyText(descEl, result.description);
    markResultSheet(descEl, calc.fields);
    if (calc.id === 'stroke-reperfusion') markRxResult(descEl);
    descEl.addEventListener('click', (event) => handleInlineLinkClick(event));
    display.appendChild(descEl);
    markFormulaResult(display, result.value);
    markRangeBar(display, calc.id);
    formatCalculatorReadout(calc.id, descEl);

    // Feature 5: Copy Results Button (formula-based)
    addCopyButton(display, calc.title, result.label, result.description);

    return;
  }

  // Sum all field values
  let score = 0;
  for (const field of calc.fields) {
    if (field.valueIsPoints) {
      score += values[field.name]; // Number field: value IS the points
    } else {
      score += values[field.name]; // Toggle: 0 or field.points
    }
  }

  // Find matching result range
  let result: CalculatorResultRange | null = null;
  for (const r of calc.results) {
    if (score >= r.min && score < r.max) {
      result = r;
      break;
    }
  }

  // Render score display
  display.innerHTML = '';
  display.dataset.tone = resultTone(result?.colorVar);

  const scoreNum = document.createElement('div');
  scoreNum.className = 'calculator-score-number';
  setScoreNumber(scoreNum, String(score));
  display.appendChild(scoreNum);

  if (result) {
    // Track calculator result for KittMD analytics
    if (track) trackCalcSubmit(calc.id, fieldNames, result.label);

    const badge = document.createElement('div');
    badge.className = 'calculator-risk-badge';
    badge.style.borderColor = `var(${result.colorVar})`;
    badge.style.color = `var(${result.colorVar})`;

    const classLabel = document.createElement('span');
    classLabel.className = 'calculator-risk-class';
    classLabel.textContent = result.label;
    badge.appendChild(classLabel);

    const riskLabel = document.createElement('span');
    riskLabel.className = 'calculator-risk-level';
    riskLabel.textContent = result.risk;
    badge.appendChild(riskLabel);

    display.appendChild(badge);

    const mortality = document.createElement('div');
    mortality.className = 'calculator-mortality';
    mortality.textContent = result.mortality;
    display.appendChild(mortality);
    if (calc.id === 'wells-pe') showContributions(mortality, calc.fields, values);

    // Feature 5: Copy Results Button (standard sum-based)
    addCopyButton(display, calc.title, `${result.label} (${score} points)`, result.mortality);
  }

  // The whole score scale, with the band the app picked above lit.
  const scale = scaleModelOf(calc);
  if (scale) appendScoreScale(display, scale, result ? calc.results.indexOf(result) : -1, resultTone);
}

// Feature 5: Copy Results Button helper
function addCopyButton(display: HTMLElement, title: string, label: string, description: string): void {
  // Remove existing copy button if any
  const existing = display.querySelector('.calculator-copy-btn');
  if (existing) existing.remove();

  const copyBtn = document.createElement('button');
  copyBtn.className = 'calculator-copy-btn';
  const icon = document.createElement('span');
  icon.className = 'calculator-copy-btn__icon';
  icon.setAttribute('aria-hidden', 'true');
  const labelEl = document.createElement('span');
  labelEl.className = 'calculator-copy-btn__label';
  copyBtn.appendChild(icon);
  copyBtn.appendChild(labelEl);
  const setState = (state: 'copy' | 'done' | 'fail'): void => {
    copyBtn.dataset.state = state;
    labelEl.textContent = state === 'done' ? 'Copied!' : state === 'fail' ? 'Copy failed' : 'Copy Result';
  };
  setState('copy');
  copyBtn.addEventListener('click', async () => {
    const text = `${title}: ${label}\n${description}\n\nCalculated via myMedKitt`;
    try {
      await navigator.clipboard.writeText(text);
      setState('done');
    } catch {
      // Fallback for older browsers
      setState('fail');
    }
    setTimeout(() => setState('copy'), 2000);
  });
  display.appendChild(copyBtn);
}

// -------------------------------------------------------------------
// Not Found
// -------------------------------------------------------------------

function renderCalcNotFound(container: HTMLElement, id: string): void {
  container.innerHTML = '';

  const wrap = document.createElement('div');
  wrap.className = 'empty-state';

  const icon = document.createElement('div');
  icon.className = 'empty-state-icon';
  icon.textContent = '\u2753';

  const title = document.createElement('h3');
  title.textContent = 'Calculator Not Found';

  const sub = document.createElement('p');
  sub.textContent = `No calculator with ID "${id}" exists.`;

  const homeBtn = document.createElement('button');
  homeBtn.className = 'btn-primary';
  homeBtn.textContent = 'Go Home';
  homeBtn.style.marginTop = '16px';
  homeBtn.addEventListener('click', () => router.navigate('/'));

  wrap.appendChild(icon);
  wrap.appendChild(title);
  wrap.appendChild(sub);
  wrap.appendChild(homeBtn);
  container.appendChild(wrap);
}
