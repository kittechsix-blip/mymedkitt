import type { DrugEntry } from '../drug-store.js';

const label = (id: string) => 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=' + id;
export const IIM_SOURCES = [
  'BSR idiopathic inflammatory myopathy guideline. https://pmc.ncbi.nlm.nih.gov/articles/PMC9398208/',
  'Classification and management of adult inflammatory myopathies. https://pmc.ncbi.nlm.nih.gov/articles/PMC11646336/',
  'Diagnosis and classification of idiopathic inflammatory myopathies. https://pmc.ncbi.nlm.nih.gov/articles/PMC5021058/',
  'Dermatomyositis, practical guidance and clinical photographs. https://pmc.ncbi.nlm.nih.gov/articles/PMC10924937/',
  'Antisynthetase syndrome spectrum. https://pmc.ncbi.nlm.nih.gov/articles/PMC8922626/',
  'Inclusion body myositis, diagnosis and treatment. https://pmc.ncbi.nlm.nih.gov/articles/PMC9551222/',
  'Toxic myopathies. https://pmc.ncbi.nlm.nih.gov/articles/PMC4346323/',
  'Anti-HMGCR necrotizing autoimmune myopathy. https://pmc.ncbi.nlm.nih.gov/articles/PMC4386794/',
  'Neuromuscular respiratory failure, general ICU warning signs. https://pmc.ncbi.nlm.nih.gov/articles/PMC7120052/',
  'SITC immune checkpoint inhibitor adverse events. https://pmc.ncbi.nlm.nih.gov/articles/PMC8237720/',
  'ACR/CHEST autoimmune interstitial lung disease treatment. https://pmc.ncbi.nlm.nih.gov/articles/PMC12646475/',
  'IMACS cancer screening guideline for adult myositis. https://pmc.ncbi.nlm.nih.gov/articles/PMC10834225/',
  'AAST rhabdomyolysis consensus. https://pmc.ncbi.nlm.nih.gov/articles/PMC8804685/',
  'DailyMed prednisolone. ' + label('9318c0a1-6871-45b2-86b1-953ac88a915f'),
  'DailyMed Solu-Medrol. ' + label('ea2f9b6f-2375-40a6-8b97-b607b9f3ac63'),
  'DailyMed Octagam 10%. ' + label('eb4c342b-122c-0072-1428-1747882e6c00'),
  'DailyMed methotrexate tablets. ' + label('aafd97c1-3a0a-42b2-845a-a9db9bb7d876'),
  'BSR systemic sclerosis guideline, renal crisis risk. https://academic.oup.com/rheumatology/article/63/11/2956/7750184',
];

const steroid = {
  drugClass: 'Glucocorticoid',
  cautions: ['Serious infection, hyperglycemia, psychiatric effects, hypertension, myopathy and adrenal suppression. Avoid in systemic fungal infection. Assess Strongyloides exposure and renal crisis risk in systemic sclerosis overlap.'],
  monitoring: 'Check infection, prior doses, BP, glucose, electrolytes and strength. Coordinate taper, bone protection and Pneumocystis prevention with the specialist.',
};

export const IIM_DRUGS: DrugEntry[] = [
  {
    ...steroid, id: 'prednisolone-iim', name: 'Prednisolone (active myositis)', genericName: 'Prednisolone (active myositis)',
    route: 'PO', indications: ['Adult active autoimmune muscle inflammation'],
    dosing: [{ indication: 'Active myositis · adult',
      regimen: 'Specialist induction for active muscle disease with safe swallowing. Typical adult range 40–60 mg PO once daily, individualized to weight and severity, followed by a supervised taper and steroid-sparing therapy. Do not use as a diagnostic trial, for steroid myopathy or routinely for inclusion body myositis.' }],
    citations: [IIM_SOURCES[0], IIM_SOURCES[13], IIM_SOURCES[17]],
  },
  {
    ...steroid, id: 'methylprednisolone-iim', name: 'Methylprednisolone (severe myositis)', genericName: 'Methylprednisolone sodium succinate (severe myositis)',
    route: 'IV', indications: ['Organ-threatening autoimmune muscle disease'],
    dosing: [{ indication: 'Severe myositis · adult',
      regimen: 'Specialist inpatient pulse example for severe autoimmune muscle involvement. Methylprednisolone sodium succinate 500–1,000 mg IV once daily for 3 days, then reassess for oral transition. Infuse over at least 30 minutes per local protocol. Rapid administration risks arrhythmia and arrest. Never use acetate IV. Follow separate oncology protocols for immune checkpoint toxicity.' }],
    citations: [IIM_SOURCES[1], IIM_SOURCES[14], IIM_SOURCES[17]],
  },
  {
    id: 'octagam-iim', name: 'Octagam 10% (dermatomyositis)', genericName: 'IVIG (dermatomyositis)',
    route: 'IV', drugClass: 'Immune globulin', indications: ['Adult dermatomyositis'],
    dosing: [{ indication: 'Dermatomyositis · adult five-day option',
      regimen: '0.4 g/kg IV once daily for 5 consecutive days every 4 weeks. This calculator covers one day of the five-day option only. Specialist-directed Octagam 10% for adult dermatomyositis. Labeled course 2 g/kg IV divided equally over 2–5 consecutive days. Never give the whole course as a single daily dose. Verify dosing weight and product-specific rate with pharmacy.',
      weightCalc: { dosePerKg: 0.4, unit: 'g', label: 'One day of the 5-day course only · pharmacy dosing weight' } }],
    cautions: ['Thrombosis, renal failure, hemolysis, aseptic meningitis and anaphylaxis. Contraindications include prior severe immune globulin reaction, IgA deficiency with anti-IgA and hypersensitivity history, and corn hypersensitivity. Maltose can cause falsely high bedside glucose readings. Use a glucose-specific method.'],
    monitoring: 'Assess renal function, volume and thrombosis risk. Ensure appropriate hydration and monitor vitals, urine output and infusion reactions. Use the lowest practicable rate in high-risk patients per product labeling.',
    citations: [IIM_SOURCES[0], IIM_SOURCES[15]],
  },
  {
    id: 'methotrexate-iim', name: 'Methotrexate (myositis maintenance)', genericName: 'Methotrexate (myositis maintenance)',
    route: 'PO', drugClass: 'Antifolate', indications: ['Steroid-sparing treatment of autoimmune muscle disease'],
    dosing: [{ indication: 'Myositis maintenance · adult',
      regimen: 'Off-label specialist range 10–25 mg PO ONCE WEEKLY. Never daily. Confirm the weekly day, dose and folate plan. No acute rescue role. Daily dosing error or mucositis with cytopenia needs emergency toxicology assessment.' }],
    cautions: ['Contraindicated for this indication in pregnancy. Marrow suppression, mucositis, liver injury, infection and pneumonitis. AKI increases toxicity. Avoid trimethoprim-sulfamethoxazole unless specifically managed by the specialist.'],
    monitoring: 'Check CBC, creatinine, transaminases, pregnancy status and interactions. Hold for suspected toxicity and evaluate new pulmonary symptoms urgently.',
    citations: [IIM_SOURCES[0], IIM_SOURCES[1], IIM_SOURCES[16]],
  },
];
