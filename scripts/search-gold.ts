/**
 * Gold question set for the Home question search (the TUNING set).
 *
 * Real questions an EM attending would type on shift, pinned to the page the
 * app should open. Same pin keys as search-heldout.ts:
 *   tree:<id>  node:<tree>/<node>  info:<id>  drug:<id>  calc:<id>
 *   sec:<page>#<anchor>  one section of an info page (the exact place the answer is)
 * Any one listed key at rank N counts as a hit. The ranker may be tuned against
 * this file; it may NOT be tuned against search-heldout.ts.
 */
import type { GoldQuestion } from './search-heldout.ts';

export const GOLD: GoldQuestion[] = [
  // The nine consults behind the Altered Mental Status Hub's differential
  { q: 'opioid overdose', expect: ['tree:opioid-toxicity'] },
  { q: 'benzo overdose', expect: ['tree:sedative-hypnotic-toxicity'] },
  { q: 'flumazenil dose', expect: ['tree:sedative-hypnotic-toxicity'] },
  { q: 'anticholinergic toxicity', expect: ['tree:anticholinergic-toxicity'] },
  { q: 'alcohol intoxication', expect: ['tree:alcohol-intoxication'] },
  { q: 'wernicke encephalopathy', expect: ['tree:wernicke-encephalopathy'] },
  { q: 'hepatic encephalopathy', expect: ['tree:hepatic-encephalopathy'] },
  { q: 'lactulose dose', expect: ['tree:hepatic-encephalopathy'] },
  { q: 'hypercapnic respiratory failure', expect: ['tree:hypercapnic-respiratory-failure'] },
  { q: 'co2 narcosis', expect: ['tree:hypercapnic-respiratory-failure'] },
  { q: 'brain abscess', expect: ['tree:brain-abscess'] },
  { q: 'autoimmune encephalitis', expect: ['tree:autoimmune-encephalitis'] },
  { q: 'nmda encephalitis', expect: ['tree:autoimmune-encephalitis', 'node:acute-psychosis/ap-nmda'] },
  { q: 'alcohol poisoning', expect: ['tree:alcohol-intoxication'] },
  { q: 'benadryl overdose', expect: ['tree:anticholinergic-toxicity'] },
  // End-Tidal CO2 (Capnography). A one-word query takes the alphabetical title-prefix path in index.search, so the capnography row is the two-word form;
  // the one-word form is proved against the full Home path (index.find) in scripts/etco2.test.ts.
  { q: 'etco2', expect: ['tree:etco2'] },
  { q: 'capnography waveform', expect: ['tree:etco2', 'info:etco2-atlas', 'node:etco2/etco2-patterns'] },
  { q: 'shark fin', expect: ['node:etco2/etco2-p-shark', 'info:etco2-atlas', 'tree:etco2'] },
  { q: 'curare cleft', expect: ['node:etco2/etco2-p-dips', 'info:etco2-atlas', 'tree:etco2'] },
  { q: 'etco2 cardiac arrest', expect: ['node:etco2/etco2-arrest', 'node:etco2/etco2-cpr-quality', 'info:etco2-arrest', 'info:ca-etco2-guide'] },
  { q: 'etco2 dka', expect: ['node:etco2/etco2-dka', 'calc:etco2-dka-screen', 'tree:etco2'] },
  // ATLS: Trauma Survey. A one-word query takes the alphabetical title-prefix path in index.search, so the
  // Gustilo row is the two-word form; the one-word form is proved against the full Home path (index.find) in scripts/atls.test.ts.
  // 'neurogenic shock vs spinal shock' and 'thoracotomy indications' are owned by existing consults whose titles say exactly that
  // (the home-consult rule ranks their cards first), so those pins also name the existing pages that answer the query.
  { q: 'atls', expect: ['tree:atls'] },
  { q: 'gustilo classification', expect: ['tree:atls', 'node:atls/atls-gustilo', 'info:atls-gustilo'] },
  { q: 'neurogenic shock vs spinal shock', expect: ['node:atls/atls-ns-vs-ss', 'info:atls-spinal-shock', 'tree:neurogenic-shock'] },
  { q: 'thoracotomy indications', expect: ['node:atls/atls-thoracotomy', 'calc:atls-thoracotomy', 'node:thoracotomy-procedure/thorac-indications-check'] },
  { q: 'chest tube size', expect: ['node:atls/atls-tube-size', 'info:atls-chest'] },
  { q: 'hemorrhage class', expect: ['node:atls/atls-class', 'calc:atls-shock-class', 'info:atls-numbers'] },
  { q: 'neck zones', expect: ['info:atls-neck-vascular', 'node:atls/atls-neck'] },
  { q: 'revised trauma score', expect: ['calc:revised-trauma-score', 'node:atls/atls-scores'] },
  // IVF complications
  { q: 'ivf', expect: ['tree:ivf'] },
  { q: 'egg retrieval bleeding', expect: ['tree:ivf', 'node:ivf/ivf-hemoperitoneum', 'node:ivf/ivf-bleed'] },
  { q: 'embryo transfer pain', expect: ['tree:ivf', 'node:ivf/ivf-early-preg'] },
  { q: 'heterotopic pregnancy', expect: ['info:ivf-heterotopic', 'node:ivf/ivf-heterotopic', 'tree:ivf'] },
  { q: 'progesterone in oil', expect: ['tree:ivf', 'info:ivf-meds', 'node:ivf/ivf-meds-effects'] },
  { q: 'hcg trigger', expect: ['node:ivf/ivf-hcg-false', 'tree:ivf', 'info:ivf-meds'] },
  // Toxicology
  { q: 'what is the antidote for acetaminophen overdose', expect: ['tree:acetaminophen', 'drug:n-acetylcysteine'] },
  { q: 'NAC dose for tylenol overdose', expect: ['drug:n-acetylcysteine', 'tree:acetaminophen'] },
  { q: 'tca overdose bicarb', expect: ['tree:tca-toxidrome'] },
  { q: 'INH overdose seizures pyridoxine', expect: ['tree:isoniazid-toxicity'] },
  { q: 'valproate overdose antidote', expect: ['tree:valproate-toxicity', 'node:valproate-toxicity/vpa-carnitine'] },
  { q: 'depakote toxicity', expect: ['tree:valproate-toxicity'] },
  { q: 'valproic acid overdose dialysis', expect: ['tree:valproate-toxicity', 'node:valproate-toxicity/vpa-extrip'] },
  { q: 'valproate hyperammonemia carnitine dose', expect: ['tree:valproate-toxicity', 'node:valproate-toxicity/vpa-carnitine', 'calc:vpa-l-carnitine'] },
  { q: 'depakote overdose', expect: ['tree:valproate-toxicity'] },
  // Pulm/Critical Care: pulmonary hypertension, critically ill
  { q: 'epoprostenol pump stopped', expect: ['tree:pulmonary-hypertension', 'node:pulmonary-hypertension/ph-pump-rules', 'info:ph-pump-emergency'] },
  { q: 'flolan line broken', expect: ['tree:pulmonary-hypertension', 'node:pulmonary-hypertension/ph-line-steps', 'info:ph-pump-emergency'] },
  { q: 'pulmonary hypertension intubation', expect: ['tree:pulmonary-hypertension', 'node:pulmonary-hypertension/ph-prep', 'info:ph-intubation-checklist'] },
  { q: 'rv failure pressor', expect: ['tree:pulmonary-hypertension', 'node:pulmonary-hypertension/ph-pressure', 'info:ph-rv-triad'] },
  { q: 'treprostinil half life', expect: ['info:ph-home-meds', 'node:pulmonary-hypertension/ph-pump-id', 'tree:pulmonary-hypertension'] },
  { q: 'pulmonary hypertension do not', expect: ['info:ph-do-no-harm', 'node:pulmonary-hypertension/ph-dnh', 'tree:pulmonary-hypertension'] },
  // Pituitary emergencies
  { q: 'pituitary apoplexy hydrocortisone', expect: ['tree:pituitary-emergencies', 'node:pituitary-emergencies/pit-ap-steroids', 'info:pit-steroid-card', 'calc:pit-apoplexy-check'] },
  { q: 'hyponatremia after pituitary surgery', expect: ['tree:pituitary-emergencies', 'node:pituitary-emergencies/pit-po-hypona', 'info:pit-postop-timeline'] },
  { q: 'levothyroxine before steroids central hypothyroidism', expect: ['tree:pituitary-emergencies', 'node:pituitary-emergencies/pit-hc-thyroid', 'info:pit-stop'] },
  { q: 'known diabetes insipidus desmopressin omitted', expect: ['tree:pituitary-emergencies', 'node:pituitary-emergencies/pit-avp-known', 'info:pit-avpd-safety'] },
  // Penile emergencies
  { q: 'paraphimosis reduction', expect: ['tree:penile-emergencies', 'node:penile-emergencies/pen-para-compress', 'info:pen-paraphimosis-ladder'] },
  { q: 'penile fracture', expect: ['tree:penile-emergencies', 'node:penile-emergencies/pen-fx-entry', 'node:penile-emergencies/pen-fx-repair', 'info:pen-fracture-check'] },
  { q: 'ring stuck on penis', expect: ['tree:penile-emergencies', 'node:penile-emergencies/pen-strang-ladder', 'info:pen-ring-removal'] },
  { q: 'max lidocaine penile block', expect: ['tree:penile-emergencies', 'info:pen-block', 'calc:pen-la-max'] },
  // Neurology: autonomic dysreflexia
  { q: 'autonomic dysreflexia', expect: ['tree:autonomic-dysreflexia'] },
  { q: 'autonomic dysreflexia next step after positioning', expect: ['tree:autonomic-dysreflexia', 'node:autonomic-dysreflexia/ad-bladder', 'node:autonomic-dysreflexia/ad-start', 'info:ad-steps'] },
  { q: 'spinal cord injury headache high blood pressure', expect: ['tree:autonomic-dysreflexia', 'node:autonomic-dysreflexia/ad-start', 'node:headache-hub/hh-ad-entry'] },
  { q: 'blocked catheter spinal cord injury', expect: ['tree:autonomic-dysreflexia', 'node:autonomic-dysreflexia/ad-cath-check', 'node:autonomic-dysreflexia/ad-cath-change', 'info:ad-catheter'] },
  { q: 'T6 injury hypertension', expect: ['tree:autonomic-dysreflexia'] },
  { q: 'AD nitropaste tadalafil', expect: ['tree:autonomic-dysreflexia', 'node:autonomic-dysreflexia/ad-drug', 'calc:ad-nitrate-check'] },
  // Peds: FPIES
  { q: 'FPIES', expect: ['tree:fpies'] },
  { q: 'food protein induced enterocolitis', expect: ['tree:fpies'] },
  { q: 'vomiting after oat cereal', expect: ['tree:fpies', 'node:fpies/fpies-history', 'node:fpies/fpies-start'] },
  { q: 'pale limp infant vomiting', expect: ['tree:fpies', 'node:fpies/fpies-severe', 'node:fpies/fpies-start'] },
  { q: 'FPIES acute reaction first line treatment', expect: ['tree:fpies', 'node:fpies/fpies-severe', 'node:fpies/fpies-well'] },
  { q: 'acute FPIES first line treatment', expect: ['tree:fpies', 'node:fpies/fpies-severe', 'node:fpies/fpies-well'] },
  // Peds: pyloric stenosis
  { q: 'projectile vomiting infant', expect: ['tree:pyloric-stenosis', 'node:pyloric-stenosis/ps-presentation'] },
  { q: 'pyloric stenosis electrolytes', expect: ['tree:pyloric-stenosis', 'node:pyloric-stenosis/ps-labs'] },
  { q: 'pyloric ultrasound criteria', expect: ['tree:pyloric-stenosis', 'node:pyloric-stenosis/ps-us-q', 'info:ps-us-criteria'] },
  { q: 'pyloric stenosis fluids', expect: ['tree:pyloric-stenosis', 'node:pyloric-stenosis/ps-bolus', 'node:pyloric-stenosis/ps-maint', 'calc:ps-fluids'] },
  { q: 'hypochloremic alkalosis infant', expect: ['tree:pyloric-stenosis', 'node:pyloric-stenosis/ps-labs'] },
  // Ortho: bursitis
  { q: 'septic olecranon bursitis workup', expect: ['tree:bursitis', 'node:bursitis/bur-workup', 'node:bursitis/bur-aspirate'] },
  { q: 'prepatellar bursitis antibiotics', expect: ['tree:bursitis', 'node:bursitis/bur-septic-rx', 'info:bursitis-antibiotics'] },
  { q: 'bursitis steroid injection', expect: ['tree:bursitis', 'node:bursitis/bur-steroid-q', 'info:bursitis-steroid'] },
  { q: 'who needs bursectomy', expect: ['tree:bursitis', 'node:bursitis/bur-surgery-q', 'info:bursitis-surgery'] },
  { q: 'bursal fluid wbc septic bursitis', expect: ['calc:bursitis-fluid', 'node:bursitis/bur-fluid', 'tree:bursitis'] },
  { q: 'how to aspirate an olecranon bursa', expect: ['info:bursitis-aspiration', 'node:bursitis/bur-technique', 'tree:bursitis'] },
  // Trauma/Surg: hemorrhoids
  { q: 'thrombosed external hemorrhoid', expect: ['tree:hemorrhoids', 'calc:hemorrhoids-72h', 'node:hemorrhoids/hemorrhoids-timing', 'node:hemorrhoids/hemorrhoids-start'] },
  { q: 'hemorrhoid excision', expect: ['tree:hemorrhoids', 'node:hemorrhoids/hemorrhoids-excision', 'info:hemorrhoids-excision'] },
  { q: 'hemorrhoid vs abscess', expect: ['tree:hemorrhoids', 'node:hemorrhoids/hemorrhoids-abscess', 'info:hemorrhoids-differential'] },
  { q: 'hemorrhoid banding', expect: ['tree:hemorrhoids', 'node:hemorrhoids/hemorrhoids-banding', 'node:hemorrhoids/hemorrhoids-grade'] },
  { q: 'hemorrhoids pregnancy', expect: ['tree:hemorrhoids', 'node:hemorrhoids/hemorrhoids-pregnancy'] },
  // Trauma/Surg: head trauma
  { q: 'who needs head ct', expect: ['tree:head-trauma', 'node:head-trauma/ht-ct-q', 'node:head-trauma/ht-cchr'] },
  { q: 'new orleans criteria', expect: ['calc:ht-new-orleans', 'node:head-trauma/ht-noc', 'tree:head-trauma'] },
  { q: 'blown pupil head injury', expect: ['tree:head-trauma', 'node:head-trauma/ht-herniation-now', 'node:head-trauma/ht-uncal'] },
  { q: 'reverse warfarin head bleed', expect: ['tree:head-trauma', 'node:head-trauma/ht-warfarin', 'info:ht-reversal-quickref'] },
  { q: 'mannitol dose head injury', expect: ['tree:head-trauma', 'node:head-trauma/ht-mannitol', 'node:head-trauma/ht-osmo'] },
  { q: 'battle sign', expect: ['tree:head-trauma', 'node:head-trauma/ht-basilar', 'info:ht-skull-fracture-signs'] },
  // Ortho: compartment syndrome
  { q: 'compartment syndrome', expect: ['tree:compartment-syndrome', 'node:compartment-syndrome/cs-start'] },
  { q: 'delta p', expect: ['calc:cs-delta-p', 'tree:compartment-syndrome', 'node:compartment-syndrome/cs-deltap'] },
  { q: 'compartment pressure measurement', expect: ['info:cs-measure-technique', 'tree:compartment-syndrome', 'node:compartment-syndrome/cs-technique'] },
  { q: 'pain out of proportion leg', expect: ['tree:compartment-syndrome', 'node:compartment-syndrome/cs-signs', 'node:compartment-syndrome/cs-start'] },
  // Single-word queries such as "fasciotomy" take the unchanged prefix path in index.search, so the gold row uses a two-word form; the one-word form reaches the top 3 through index.find (checked by hand).
  { q: 'who needs fasciotomy', expect: ['tree:compartment-syndrome', 'node:compartment-syndrome/cs-fasciotomy', 'node:compartment-syndrome/cs-surgery'] },
  { q: 'beta blocker overdose treatment', expect: ['tree:beta-blocker-od', 'calc:bb-agent-guide'] },
  { q: 'salicylate toxicity alkalinization', expect: ['tree:salicylate', 'calc:sal-tox-guide'] },
  { q: 'naloxone dose', expect: ['drug:naloxone', 'node:opioid-toxicity/opioid-toxicity-adult-dose'] },
  { q: 'which toxic alcohol is it', expect: ['calc:tox-alc-which', 'tree:toxic-alcohols'] },
  { q: 'sulfonylurea hypoglycemia octreotide', expect: ['tree:hypoglycemia', 'drug:octreotide'] },
  // Cardiology
  { q: 'stemi criteria', expect: ['tree:stemi', 'info:stemi-reperfusion-pathway'] },
  { q: 'rate control for afib with rvr', expect: ['tree:afib-rvr'] },
  { q: 'adenosine dose for svt', expect: ['tree:svt', 'drug:adenosine'] },
  { q: 'heart score', expect: ['calc:heart-score'] },
  { q: 'nstemi management', expect: ['tree:nstemi'] },
  { q: 'how do I treat wide complex tachycardia', expect: ['tree:wide-complex-tachycardia'] },
  { q: 'post rosc care targets', expect: ['tree:post-rosc'] },
  // Neurology
  { q: 'what is the nihss', expect: ['calc:nihss'] },
  { q: 'tpa window for ischemic stroke', expect: ['tree:stroke', 'tree:thrombolytic-protocols', 'info:stroke-contraindications'] },
  { q: 'who qualifies for tnk', expect: ['calc:stroke-reperfusion', 'info:stroke-eligibility-grid'] },
  { q: 'evt eligibility', expect: ['calc:stroke-reperfusion', 'info:stroke-eligibility-grid'] },
  { q: 'thrombectomy criteria', expect: ['calc:stroke-reperfusion', 'info:stroke-eligibility-grid'] },
  { q: 'stroke tpa contraindications', expect: ['calc:stroke-reperfusion', 'info:stroke-eligibility-grid'] },
  { q: 'dapt minor stroke', expect: ['calc:stroke-reperfusion', 'info:stroke-eligibility-grid'] },
  { q: 'stroke intervention calculator', expect: ['calc:stroke-reperfusion', 'info:stroke-eligibility-grid'] },
  { q: 'who gets tnk', expect: ['calc:stroke-reperfusion', 'info:stroke-eligibility-grid'] },
  { q: 'thrombectomy eligibility', expect: ['calc:stroke-reperfusion', 'info:stroke-eligibility-grid'] },
  { q: 'head of bed stroke', expect: ['info:stroke-hob', 'info:ich-hob'] },
  { q: 'hob ich', expect: ['info:ich-hob'] },
  { q: 'head of bed elevation intracerebral hemorrhage', expect: ['info:ich-hob'] },
  { q: 'migraine abortive treatment', expect: ['tree:migraine', 'calc:migraine-tx-algo'] },
  { q: 'canadian ct head rule', expect: ['calc:canadian-ct-head'] },
  { q: 'ottawa sah rule', expect: ['calc:ottawa-sah', 'node:sah/sah-ottawa'] },
  { q: 'myasthenic crisis versus cholinergic crisis', expect: ['info:mg-crisis', 'node:myasthenia-gravis/mg-crisis-vs-cholinergic'] },
  // Infectious disease
  { q: 'antibiotics for community acquired pneumonia', expect: ['tree:pneumonia'] },
  { q: 'curb 65', expect: ['calc:curb-65'] },
  { q: 'empiric antibiotics for meningitis', expect: ['calc:mening-abx', 'tree:meningitis'] },
  { q: 'hiv post exposure prophylaxis regimen', expect: ['tree:pep'] },
  { q: 'syphilis treatment', expect: ['tree:syphilis'] },
  { q: 'neurosyphilis workup csf', expect: ['tree:neurosyphilis'] },
  // Obstetrics
  { q: 'what are risks for ectopic pregnancy', expect: ['sec:ft-ectopic-risk#trick-major-risk-factors'] },
  { q: 'magnesium dose for eclampsia', expect: ['tree:eclampsia'] },
  { q: 'pph uterotonic ladder', expect: ['info:pph-uterotonic-ladder', 'tree:pph'] },
  { q: 'shoulder dystocia maneuvers', expect: ['tree:shoulder-dystocia', 'info:sd-summary'] },
  { q: 'when to give rhogam', expect: ['tree:rhogam-early-pregnancy', 'calc:rhogam-decision', 'drug:rh-immune-globulin'] },
  { q: 'severe hypertension in pregnancy treatment', expect: ['tree:htn-pregnancy', 'tree:eclampsia'] },
  // Trauma
  { q: 'parkland formula burn fluids', expect: ['tree:burns'] },
  { q: 'massive transfusion protocol ratios', expect: ['tree:massive-transfusion', 'calc:mtp-component'] },
  { q: 'c spine clearance rules', expect: ['calc:cspine-nexus', 'calc:cspine-ccr', 'info:ct-steps-summary'] },
  { q: 'pelvic fracture hemorrhage control', expect: ['tree:pelvic-fracture', 'info:pelvic-summary'] },
  { q: 'nexus criteria', expect: ['calc:cspine-nexus'] },
  // Pediatrics
  { q: 'croup dexamethasone dose', expect: ['tree:croup', 'drug:dexamethasone'] },
  { q: 'bronchiolitis management', expect: ['tree:bronchiolitis'] },
  { q: 'pediatric dka fluid', expect: ['calc:peds-dka-fluid-calc', 'tree:peds-dka'] },
  { q: 'pediatric skin and soft tissue infection antibiotics', expect: ['tree:peds-ssti'] },
  // Vancomycin infusion reaction
  { q: 'vancomycin flushing syndrome management', expect: ['info:vanc-infusion-reaction'] },
  { q: 'red man syndrome', expect: ['info:vanc-infusion-reaction'] },
  { q: 'vancomycin infusion reaction', expect: ['info:vanc-infusion-reaction'] },
  { q: 'vanc flushing rash', expect: ['info:vanc-infusion-reaction'] },
  { q: 'red man syndrome treatment', expect: ['info:vanc-infusion-reaction'] },
  // Drugs
  { q: 'etomidate dose', expect: ['drug:etomidate'] },
  { q: 'norepinephrine dose for septic shock', expect: ['drug:norepinephrine', 'tree:sepsis'] },
  { q: 'labetalol dosing', expect: ['drug:labetalol'] },
  { q: 'ceftriaxone dose for meningitis', expect: ['drug:ceftriaxone', 'calc:mening-abx'] },
  { q: 'how much naloxone for opioid overdose', expect: ['drug:naloxone', 'node:opioid-toxicity/opioid-toxicity-adult-dose'] },
  { q: 'push dose pressors', expect: ['tree:push-dose-pressors'] },
  // Calculators
  { q: 'calculate qtc', expect: ['calc:qtc-calculator'] },
  { q: 'corrected calcium for low albumin', expect: ['calc:corrected-calcium'] },
  { q: 'corrected sodium in hyperglycemia', expect: ['calc:corrected-na'] },
  { q: 'cluster vs migraine', expect: ['calc:cluster-migraine-tension-differentiator'] },
  // Typos and abbreviations
  { q: 'ectopc pregnancy risk factrs', expect: ['sec:ft-ectopic-risk#trick-major-risk-factors'] },
  { q: 'dka fluids', expect: ['tree:dka'] },
  { q: 'pe wells score', expect: ['calc:wells-pe'] },
  // Potassium before insulin in DKA/HHS (a route tag "(IV)" must not make every IV title a potassium/insulin match)
  { q: 'potassium insulin', expect: ['node:dka/dka-potassium-check', 'node:potassium-infusion/kclinf-dka', 'node:behavior-change-hub/beh-dka-verdict'] },
  { q: 'potassium before insulin', expect: ['node:dka/dka-potassium-check', 'node:potassium-infusion/kclinf-dka', 'node:behavior-change-hub/beh-dka-verdict'] },
  { q: 'hold insulin potassium', expect: ['node:dka/dka-potassium-check', 'node:potassium-infusion/kclinf-dka', 'node:behavior-change-hub/beh-dka-verdict'] },
  { q: 'insulin potassium hhs', expect: ['node:dka/dka-potassium-check', 'node:potassium-infusion/kclinf-dka', 'node:behavior-change-hub/beh-dka-verdict'] },
  { q: 'hyponatremia correction rate', expect: ['node:sodium/na-hypo-correction-limits', 'tree:sodium', 'tree:hypertonic-saline-protocol', 'calc:corrected-na'] },
  { q: 'acs chest pain risk stratification', expect: ['calc:heart-score', 'tree:nstemi'] },
  { q: 'afib rvr diltiazem dose', expect: ['tree:afib-rvr', 'drug:diltiazem'] },
  { q: 'afib rvr hfref what to give', expect: ['node:afib-rvr/afib-hfref-drugs'] },
  { q: 'afib rvr pulmonary edema rate control', expect: ['node:afib-rvr/afib-hfref-drugs'] },
  { q: 'sbp goal in sah', expect: ['tree:sah'] },
  // Febrile neutropenia (engine 1.6.0: fever after/on a treatment, ANC readings, neutropenic/neutropenia). Pins: the Febrile Neutropenia consult or the FN steps, never the afebrile card.
  { q: 'fever after chemo', expect: ['tree:febrile-neutropenia', 'node:oncological-emergencies/onc-fn-recognize', 'node:oncological-emergencies/onc-fn-high-risk'] },
  { q: 'neutropenic fever', expect: ['tree:febrile-neutropenia', 'node:oncological-emergencies/onc-fn-recognize', 'node:oncological-emergencies/onc-fn-high-risk'] },
  { q: 'febrile neutropenia', expect: ['tree:febrile-neutropenia', 'node:oncological-emergencies/onc-fn-recognize'] },
  { q: 'ANC 300 fever', expect: ['tree:febrile-neutropenia', 'node:oncological-emergencies/onc-fn-recognize', 'node:oncological-emergencies/onc-fn-high-risk'] },
  { q: 'fever ANC low', expect: ['tree:febrile-neutropenia', 'node:oncological-emergencies/onc-fn-recognize', 'node:oncological-emergencies/onc-fn-high-risk'] },
  { q: 'chemo patient fever what antibiotic', expect: ['tree:febrile-neutropenia', 'node:oncological-emergencies/onc-fn-high-risk', 'node:oncological-emergencies/onc-fn-recognize'] },
  { q: 'fever low ANC cefepime', expect: ['tree:febrile-neutropenia', 'node:oncological-emergencies/onc-fn-high-risk', 'node:oncological-emergencies/onc-fn-recognize'] },
  { q: 'fever on chemotherapy', expect: ['tree:febrile-neutropenia', 'node:oncological-emergencies/onc-fn-recognize', 'node:oncological-emergencies/onc-fn-high-risk'] },
  // Lyme disease
  { q: 'lyme carditis first line treatment', expect: ['node:lyme-disease/lyme-carditis-severe'] },
  { q: 'lyme carditis', expect: ['node:lyme-disease/lyme-carditis-recognize', 'node:lyme-disease/lyme-carditis-severe'] },
  { q: 'tick bite prophylaxis doxycycline', expect: ['node:lyme-disease/lyme-prophylaxis'] },
  { q: 'erythema migrans treatment', expect: ['node:lyme-disease/lyme-em-treatment'] },
  { q: 'lyme facial palsy', expect: ['node:lyme-disease/lyme-facial-palsy'] },
  { q: 'lyme arthritis treatment', expect: ['node:lyme-disease/lyme-arthritis'] },
  // DRESS syndrome
  { q: 'DRESS syndrome treatment dose', expect: ['node:dress-syndrome/dress-severe'] },
  { q: 'dress steroid taper', expect: ['node:dress-syndrome/dress-severe'] },
  { q: 'drug reaction with eosinophilia', expect: ['tree:dress-syndrome', 'node:dress-syndrome/dress-recognize'] },
  { q: 'DRESS syndrome', expect: ['tree:dress-syndrome'] },
  // generic task words ("next step") name what is asked, not the condition: the condition's own pages must lead
  { q: 'next step pneumothorax', expect: ['tree:pneumothorax', 'info:ptx-summary'] },
  { q: 'dka next step in management', expect: ['tree:dka'] },
  { q: 'workup syncope', expect: ['tree:syncope', 'info:syncope-summary'] },
];
