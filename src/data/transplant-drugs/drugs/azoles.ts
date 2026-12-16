import type { Cited, DrugClass, DrugEffectOverride, OncDrug, OncSource } from '../../onc-drugs/types.js';

// Azole antifungals for the Transplant Drugs Side-effects consult (class section "Prophylaxis"): fluconazole, voriconazole, posaconazole, isavuconazonium.
// Every line is paraphrased from the drug's own FDA label (DailyMed SPL XML saved in research/transplant-sources/dailymed/) and cites that label. Nothing from outside the labels. No doses.
// Line format: a short head, a colon, one hazard; 200 characters at most. None of the four labels has a boxed warning.
// interactions (own array): immunosuppressants first (Raises the other drug, Falls when it stops), then Avoid together, other drugs, Lowers the other drug, Lowers/Raises level.
// alsoOnLabel order: what changes care today; warned events with no row; overdose; contraindications; the rest.
// Class and source entries live in this file (CLASSES, SOURCES) so no shared file is touched.
const c = (v: string, ...cite: string[]): Cited => ({ v, cite });

const F = 'pi-diflucan';
const V = 'pi-vfend';
const P = 'pi-noxafil';
const I = 'pi-cresemba';
const ALL = [F, V, P, I];

const dm = (setid: string): string => `https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=${setid}`;

export const SOURCES: Record<string, OncSource> = {
  [F]: { key: F, kind: 'fda-pi', text: 'DIFLUCAN (fluconazole) tablets and powder for oral suspension, Pfizer Laboratories Div Pfizer Inc. Prescribing information (older format), DailyMed set ID f694c617-3383-416c-91b6-b94fda371204, SPL effective 2026-04-02.', url: dm('f694c617-3383-416c-91b6-b94fda371204'), revised: '3/2025' },
  [V]: { key: V, kind: 'fda-pi', text: 'VFEND (voriconazole) for injection, tablets and for oral suspension, Pfizer Laboratories Div Pfizer Inc. Prescribing information, DailyMed set ID ce3ef5cf-3087-4d92-9d94-9eb8287228db, SPL effective 2026-02-26.', url: dm('ce3ef5cf-3087-4d92-9d94-9eb8287228db'), revised: '1/2026' },
  [P]: { key: P, kind: 'fda-pi', text: 'NOXAFIL (posaconazole) injection, delayed-release tablets, oral suspension and PowderMix for delayed-release oral suspension, Merck Sharp & Dohme LLC. Prescribing information, DailyMed set ID b073b082-7b57-4423-8c06-4fd4263d6f84, SPL effective 2026-02-13.', url: dm('b073b082-7b57-4423-8c06-4fd4263d6f84'), revised: '1/2026' },
  [I]: { key: I, kind: 'fda-pi', text: 'CRESEMBA (isavuconazonium sulfate) capsules and for injection, Astellas Pharma US, Inc. Prescribing information, DailyMed set ID 8f7f73b8-586a-4df0-935f-fecd4696c16c, SPL effective 2025-04-25.', url: dm('8f7f73b8-586a-4df0-935f-fecd4696c16c'), revised: '12/2023' },
};

// Class effects only where EVERY member label supports them (liver injury is warned in all four labels).
export const CLASSES: DrugClass[] = [
  {
    id: 'tx-azole', name: 'Azole antifungals',
    mechanism: { v: 'Azole antifungal: blocks fungal ergosterol synthesis by inhibiting the enzyme lanosterol 14-alpha-demethylase.', cite: ALL },
    effects: [
      { tox: 'drug-hepatotoxicity', cite: ALL },
    ],
  },
];


const HEPATIC = (k: string, text: string): DrugEffectOverride => ({ tox: 'drug-hepatotoxicity', cite: [k], ask: [], quirk: c(text, k) });
const QT = (k: string, text: string): DrugEffectOverride => ({ tox: 'tx-qt-prolongation', cite: [k], ask: [], quirk: c(text, k) });
const SKIN = (k: string, text: string): DrugEffectOverride => ({ tox: 'drug-severe-skin', cite: [k], ask: [], quirk: c(text, k) });
const ADRENAL = (k: string, text: string): DrugEffectOverride => ({ tox: 'tx-adrenal-insufficiency', cite: [k], ask: [], quirk: c(text, k) });
const INFUSION = (k: string, text: string): DrugEffectOverride => ({ tox: 'tx-infusion-anaphylaxis', cite: [k], ask: [], quirk: c(text, k) });

// ------------------------------------------------------------------ fluconazole
const fluconazole: OncDrug = {
  id: 'fluconazole', generic: 'Fluconazole', brands: ['Diflucan'], aliases: ['fluconazole'], editorAliases: ['FLC'],
  pin: false, pharmacyDrugId: 'fluconazole',
  classIds: ['tx-azole'], cancers: [], label: F, tier: 'full',
  mechanism: c('Inhibits the fungal enzyme lanosterol 14-alpha-demethylase, stopping ergosterol production; fungistatic.', F),
  interactions: [
    c('Raises the other drug: cyclosporine: levels rise significantly in renal transplant patients (AUC up 92% in 8); label: monitor levels and creatinine; may be used with a cyclosporine dose reduction', F),
    c('Raises the other drug: tacrolimus: oral levels may rise up to 5 times (gut CYP3A4), not with IV; higher levels linked to nephrotoxicity; the label says decrease the oral dose by level', F),
    c('Raises the other drug: sirolimus: levels rise (CYP3A4 and P-glycoprotein inhibition); the label says the combination may be used with a sirolimus dose adjustment by effect and levels', F),
    c('Falls when it stops: prednisone: exposure presumably falls as CYP3A4 recovers; a liver transplant patient developed adrenal insufficiency after 3 months of fluconazole (1 case); monitor long-term', F),
    c('Avoid together: pimozide: contraindicated; fluconazole may raise pimozide levels, causing QT prolongation and rare torsade de pointes', F),
    c('Avoid together: quinidine: contraindicated; fluconazole may raise quinidine levels, causing QT prolongation and rare torsade de pointes', F),
    c('Avoid together: erythromycin: contraindicated (QT-prolonging, CYP3A4-metabolized); precautions: raises cardiotoxicity risk, including sudden heart death; should be avoided', F),
    c('Avoid together: voriconazole: the label says avoid; voriconazole exposure rises, so monitor for its toxicity, especially if it starts within 24 hours of the last fluconazole dose', F),
    c('Avoid together: abrocitinib: the label says avoid; exposure of abrocitinib and its active metabolites rises', F),
    c('Avoid together: lemborexant: the label says avoid; exposure rises and may bring somnolence', F),
    c('Avoid together: olaparib: concomitant use is not recommended; if unavoidable the label says reduce the olaparib dose', F),
    c('Raises the other drug: short-acting benzodiazepines (midazolam, triazolam): levels and sedation rise, more with oral than IV fluconazole and oral midazolam; label: consider decreasing the dose', F),
    c('Raises the other drug: fentanyl: elimination delayed; one fatal possible interaction; elevated levels may cause respiratory depression', F),
    c('Raises the other drug: alfentanil: clearance falls and half-life lengthens; the label says dose adjustment may be necessary', F),
    c('Raises the other drug: methadone: serum concentration may rise; the label says dose adjustment may be necessary', F),
    c('Raises the other drug: warfarin and coumarin-type anticoagulants: prothrombin time rises and bleeding events were reported after approval; the label says monitor prothrombin time and adjust the dose', F),
    c('Raises the other drug: phenytoin: levels rise; the label recommends careful monitoring of phenytoin concentrations', F),
    c('Raises the other drug: carbamazepine: serum level up 30% observed; toxicity risk; dose adjustment may be necessary by level', F),
    c('Raises the other drug: sulfonylureas (tolbutamide, glyburide, glipizide): clinically significant hypoglycemia, one fatality with glyburide; label: monitor glucose and adjust the dose', F),
    c('Raises the other drug: statins (atorvastatin, simvastatin, fluvastatin): myopathy, rhabdomyolysis; the label says monitor symptoms and creatine kinase; stop the statin if CK rises markedly', F),
    c('Raises the other drug: calcium channel blockers (nifedipine, isradipine, amlodipine, verapamil, felodipine): exposure may rise; the label recommends frequent monitoring for adverse events', F),
    c('Raises the other drug: NSAIDs (flurbiprofen, ibuprofen, celecoxib; potentially naproxen, meloxicam, diclofenac): exposure rises; the label says monitor frequently for toxicity and adjust the dose', F),
    c('Raises the other drug: tolvaptan: exposure rises (AUC +200%); risk of diuresis, dehydration and acute renal failure; the label says reduce the tolvaptan dose and monitor frequently', F),
    c('Raises the other drug: vinca alkaloids (vincristine, vinblastine): levels may rise (not studied), leading to neurotoxicity', F),
    c('Raises the other drug: theophylline: serum concentrations rise; the label recommends careful monitoring of theophylline levels', F),
    c('Raises the other drug: amitriptyline and nortriptyline: effect increases; the label says levels may be measured at start and after 1 week, and the dose adjusted', F),
    c('Raises the other drug: zidovudine: exposure rises; monitor for zidovudine adverse reactions; dose reduction may be considered', F),
    c('Raises the other drug: saquinavir: exposure rises (CYP3A4 and P-glycoprotein inhibition); dose adjustment may be necessary', F),
    c('Raises the other drug: rifabutin: levels rise (up to 80% in reports) and uveitis was reported; the label says monitor patients carefully', F),
    c('Raises the other drug: tofacitinib: exposure rises (AUC about 79%); the label says reduce the tofacitinib dose', F),
    c('Raises the other drug: ibrutinib: levels may rise with moderate CYP3A4 inhibitors such as fluconazole; reduce the ibrutinib dose and monitor frequently', F),
    c('Raises the other drug: ivacaftor and its combinations: exposure rises (3-fold); the label says reduce the ivacaftor dose as instructed in its label', F),
    c('Raises the other drug: lurasidone: levels may rise with moderate CYP3A4 inhibitors; if concomitant use cannot be avoided the label says reduce the lurasidone dose', F),
    c('Lowers the other drug: losartan: fluconazole blocks its conversion to the active form that does most of the receptor blocking; the label says monitor blood pressure continuously', F),
    c('Lowers level: rifampin enhances fluconazole metabolism (AUC down 23%); the label says consider increasing the fluconazole dose', F),
    c('Raises level: hydrochlorothiazide raises fluconazole levels by about 40%; the label says no change to the fluconazole regimen is needed', F),
    c('Other CYP substrates: fluconazole is a moderate CYP2C9 and CYP3A4 inhibitor and strong CYP2C19 inhibitor; the label says to monitor narrow-therapeutic-window drugs for adverse reactions', F),
    c('Cyclophosphamide: the label reports serum bilirubin and serum creatinine rise with the combination; it may be used with that risk in mind', F),
    c('Vitamin A (all-trans-retinoic acid): one case of pseudotumor cerebri that resolved after fluconazole stopped; the label says the combination may be used, bearing that in mind', F),
    c('Amiodarone: QT prolongation may increase; the label says use caution if the combination is necessary, notably with high-dose fluconazole', F),
  ],
  alsoOnLabel: [
    c('Inhibition persists: the label says the enzyme-inhibiting effect of fluconazole lasts 4 to 5 days after stopping, because of its long half-life', F),
    c('Anaphylaxis: reported in rare cases, including angioedema and face edema', F),
    c('Seizures and dizziness: may occur occasionally; the label says to take this into account when driving or operating machines', F),
    c('Overdose: hallucination and paranoid behavior reported; symptomatic treatment with supportive measures and gastric lavage if indicated; a 3-hour hemodialysis session lowers plasma levels by about 50%', F),
    c('Candida superinfection: non-albicans species not inherently susceptible (such as C. krusei) reported; such cases may need alternative antifungal therapy', F),
    c('Postmarketing blood and metabolic: leukopenia including neutropenia and agranulocytosis, thrombocytopenia, hypokalemia, hypercholesterolemia and hypertriglyceridemia', F),
    c('Renal dysfunction: the label says to give fluconazole with caution; anemia and acute renal failure reports were more frequent in patients 65 and older, with no causal link established', F),
    c('Pregnancy: use should be avoided except in severe or life-threatening fungal infection; a distinct pattern of congenital anomalies is described with high-dose use in the first trimester', F),
    c('Breastfeeding: fluconazole is present in breast milk at low levels after a single dose; the label says caution when giving it to a nursing woman', F),
    c('Oral suspension sucrose: the powder contains sucrose; do not use with hereditary fructose, glucose/galactose malabsorption or sucrase-isomaltase deficiency', F),
    c('Contraindications: hypersensitivity to fluconazole or its excipients; the label says use caution with hypersensitivity to other azoles', F),
  ],
  effects: [
    QT(F, 'QT prolongation: blocks the Ikr potassium current; rare torsade de pointes, mostly in seriously ill; hypokalemia and advanced heart failure add risk; the label says use caution.'),
    HEPATIC(F, 'Liver injury: rare serious hepatotoxicity including fatalities, mostly with serious underlying illness; the label says to discontinue if clinical signs of liver disease develop.'),
    SKIN(F, 'Severe skin reactions: exfoliative disorders incl. SJS, TEN, some fatal in serious illness; AGEP and DRESS also reported after approval; label: stop if lesions progress or rash attributable.'),
    ADRENAL(F, 'Adrenal insufficiency: reported with azoles including fluconazole, some reversible; a liver-transplant patient on prednisone developed it when fluconazole stopped; the label says monitor.'),
  ],
};

// ------------------------------------------------------------------ voriconazole
const voriconazole: OncDrug = {
  id: 'voriconazole', generic: 'Voriconazole', brands: ['Vfend'], aliases: ['voriconazole'], editorAliases: ['vori', 'VCZ'],
  pin: false, pharmacyDrugId: 'voriconazole',
  classIds: ['tx-azole'], cancers: [], label: V, tier: 'full',
  mechanism: c('Inhibits fungal cytochrome P-450 14-alpha-lanosterol demethylation, an essential step in ergosterol production.', V),
  interactions: [
    c('Raises the other drug: cyclosporine: exposure rises (AUC about 1.7 times in renal transplant patients); label: reduce the dose, monitor levels often when starting; high levels linked to nephrotoxicity', V),
    c('Raises the other drug: tacrolimus: exposure rises (Cmax 2-fold, AUC 3-fold in healthy subjects); label: reduce the dose, monitor levels often when starting; high levels linked to nephrotoxicity', V),
    c('Raises the other drug: sirolimus: contraindicated; sirolimus Cmax rose about 7-fold and AUC about 11-fold in healthy men', V),
    c('Raises the other drug: everolimus: levels likely to rise (not studied); the label says concomitant use is not recommended', V),
    c('Falls when it stops: cyclosporine: the label says that when voriconazole is discontinued, monitor cyclosporine concentrations frequently and increase the dose as necessary', V),
    c('Falls when it stops: tacrolimus: the label says that when voriconazole is discontinued, monitor tacrolimus concentrations frequently and increase the dose as necessary', V),
    c('Avoid together: pimozide: contraindicated, because of potential QT prolongation and rare torsade de pointes (not studied; levels likely to rise)', V),
    c('Avoid together: quinidine: contraindicated, because of potential QT prolongation and rare torsade de pointes (not studied; levels likely to rise)', V),
    c('Avoid together: ivabradine: contraindicated, because of potential QT prolongation and rare torsade de pointes (not studied; levels likely to rise)', V),
    c('Avoid together: ergot alkaloids (ergotamine, dihydroergotamine): contraindicated (not studied; levels likely to rise)', V),
    c('Avoid together: naloxegol: contraindicated (not studied; levels likely to rise)', V),
    c('Avoid together: tolvaptan: contraindicated (not studied; levels likely to rise)', V),
    c('Avoid together: lurasidone: contraindicated (not studied; levels likely to rise)', V),
    c('Avoid together: finerenone: contraindicated (not studied; levels likely to rise)', V),
    c('Avoid together: eplerenone: contraindicated (not studied; levels likely to rise)', V),
    c('Avoid together: voclosporin: contraindicated (not studied; levels likely to rise)', V),
    c('Avoid together: venetoclax: contraindicated at initiation and ramp-up in CLL or SLL (tumor lysis syndrome); in AML the label recommends dose reduction and safety monitoring', V),
    c('Avoid together: rifabutin: contraindicated both ways; it significantly lowers voriconazole and voriconazole significantly raises rifabutin', V),
    c('Avoid together: rifampin: contraindicated; it significantly lowers voriconazole levels', V),
    c('Avoid together: carbamazepine: contraindicated; not studied, but likely to cause a significant reduction in voriconazole', V),
    c('Avoid together: long-acting barbiturates (phenobarbital, mephobarbital): contraindicated; not studied, but likely to cause a significant reduction in voriconazole', V),
    c('Avoid together: St John’s wort: contraindicated; it significantly lowers voriconazole levels', V),
    c('Avoid together: efavirenz at the higher dosage: contraindicated both ways (lowers voriconazole; voriconazole significantly raises efavirenz); a combined adjusted regimen is given for the lower dosage', V),
    c('Avoid together: high-dose ritonavir: contraindicated, because it significantly lowers voriconazole levels', V),
    c('Avoid together: low-dose ritonavir: should be avoided, unless an assessment of the benefit/risk justifies voriconazole', V),
    c('Avoid together: fluconazole: the label says avoid; voriconazole levels rise significantly; monitor for toxicity, starting within 24 hours of the last fluconazole dose', V),
    c('Avoid together: lemborexant: the label says avoid concomitant use', V),
    c('Avoid together: tyrosine kinase inhibitors (axitinib, bosutinib, dasatinib, nilotinib, sunitinib, ibrutinib and others): avoid; if unavoidable the label recommends reducing the kinase inhibitor dose', V),
    c('Raises the other drug: methadone: levels rise, with toxicity including QT prolongation; frequent monitoring recommended; dose reduction may be needed', V),
    c('Raises the other drug: fentanyl: levels rise; the label says consider reducing the dose of fentanyl and other long-acting opiates and monitor longer and more often', V),
    c('Raises the other drug: alfentanil: significantly rises, with more delayed, persistent nausea and vomiting; the label says consider dose reduction and longer monitoring of breathing', V),
    c('Raises the other drug: sufentanil and other CYP3A4 opiates: the label says consider dose reduction and a longer monitoring period for opiate adverse reactions', V),
    c('Raises the other drug: oxycodone: levels significantly rise, with more visual effects (heterophoria, miosis); consider dose reduction and monitor opiate adverse reactions longer', V),
    c('Raises the other drug: midazolam: exposure significantly rises, with more risk of adverse reactions and toxicity; other benzodiazepines (triazolam, alprazolam) may rise in vitro: see their labels', V),
    c('Raises the other drug: warfarin: prothrombin time significantly rises; other oral coumarins likely to; the label says monitor prothrombin time or other tests closely and adjust the dose', V),
    c('Raises the other drug: phenytoin: levels significantly rise; label: monitor phenytoin concentrations and adverse effects frequently (phenytoin also lowers voriconazole; see Lowers level)', V),
    c('Raises the other drug: statins: levels may rise (in vitro), linked to rhabdomyolysis; the label says monitor frequently and adjust the dose as needed', V),
    c('Raises the other drug: dihydropyridine calcium channel blockers: levels may rise (in vitro); the label says monitor frequently and adjust the dose as needed', V),
    c('Raises the other drug: sulfonylureas: likely to rise (not studied); the label says monitor glucose and watch for hypoglycemia; the dose may need adjusting', V),
    c('Raises the other drug: NSAIDs (ibuprofen, diclofenac): levels rise; the label says monitor frequently and reduce the dose if needed', V),
    c('Raises the other drug: omeprazole: exposure significantly rises; other CYP2C19-metabolized proton pump inhibitors may also rise', V),
    c('Raises the other drug: vinca alkaloids: likely to rise (not studied); monitor for neurotoxicity; the label says reserve azoles for patients with no alternative antifungal option', V),
    c('Raises the other drug: oral contraceptives (ethinyl estradiol, norethindrone): levels rise; the label recommends monitoring for adverse reactions', V),
    c('Raises the other drug: tretinoin: may rise (not studied); the label says monitor frequently for pseudotumor cerebri or hypercalcemia', V),
    c('Raises the other drug: glasdegib: likely to rise (not studied); consider alternatives; if unavoidable, monitor for adverse reactions including QTc prolongation', V),
    c('Raises the other drug: eszopiclone: likely to rise (not studied), more sedation; the label recommends dose reduction', V),
    c('Raises the other drug: ivacaftor: likely to rise (not studied); the label recommends dose reduction', V),
    c('Raises the other drug: mavacamten: likely to rise (not studied), which may increase the risk of heart failure; see the mavacamten label', V),
    c('Raises the other drug: other HIV protease inhibitors: may rise in vitro; the label says frequent monitoring for adverse reactions and toxicity (indinavir: no dosage adjustment)', V),
    c('Raises the other drug: NNRTIs: efavirenz study shows potential for voriconazole to inhibit their metabolism; the label says frequent monitoring for adverse reactions and toxicity', V),
    c('Lowers level: phenytoin significantly lowers voriconazole; the label says increase the voriconazole maintenance dose', V),
    c('Lowers level: letermovir lowers voriconazole; if unavoidable the label says monitor for reduced effectiveness', V),
    c('Lowers level: efavirenz at the lower dosage: slight AUC decrease; the label says raise the voriconazole maintenance dose and lower the efavirenz dose', V),
    c('Lowers level: other NNRTIs: efavirenz study shows potential to lower voriconazole; the label says assess voriconazole effectiveness carefully', V),
    c('Raises level: oral contraceptives (ethinyl estradiol, norethindrone) raise voriconazole; the label recommends monitoring for voriconazole adverse reactions and toxicity', V),
    c('Raises level: other HIV protease inhibitors: in vitro potential to raise voriconazole; the label says frequent monitoring for voriconazole adverse reactions and toxicity', V),
    c('Raises level: delavirdine and other NNRTIs: in vitro potential to raise voriconazole; the label says frequent monitoring for voriconazole adverse reactions and toxicity', V),
    c('Corticosteroids: no significant effect on prednisolone exposure and no prednisolone dose change; other corticosteroids not studied but likely to rise; the label says monitor for adrenal dysfunction', V),
  ],
  alsoOnLabel: [
    c('Visual disturbances: blurred vision, color change, photophobia common (about 21% in trials); optic neuritis, papilledema reported; past 28 days monitor acuity, field, color', V),
    c('Photosensitivity: phototoxicity, pseudoporphyria, cutaneous lupus; SCC, melanoma reported long term; more with methotrexate; label: avoid sun; stop for premalignant lesion, SCC or melanoma', V),
    c('Kidney: acute renal failure observed in severely ill patients, who often also receive nephrotoxic drugs; the label says monitor serum creatinine', V),
    c('Hallucinations: 2.4% in adult trials; confusion, encephalopathy, convulsion and other neurologic reactions are listed among less common reactions (under 2%)', V),
    c('Embryo-fetal toxicity: can cause fetal harm; the label says to advise females of reproductive potential to use effective contraception during treatment', V),
    c('Fluorosis and periostitis: reported with long-term use; the label says stop voriconazole if skeletal pain and compatible radiologic findings develop', V),
    c('Driving: the patient information says not to drive at night while taking Vfend, and not to drive or operate machinery until you know how it affects you (vision changes)', V),
    c('Overdose: no known antidote; voriconazole and its IV vehicle SBECD are hemodialyzed, so hemodialysis may assist removal', V),
    c('Breastfeeding: no data on milk presence or effects; the label says weigh breastfeeding benefits against the mother’s clinical need for Vfend', V),
    c('Lactose: tablets contain lactose; not for rare hereditary galactose intolerance, Lapp lactase deficiency or glucose-galactose malabsorption', V),
    c('Contraindications: hypersensitivity to voriconazole or its excipients; no information on cross-sensitivity with other azoles', V),
  ],
  effects: [
    QT(V, 'QT prolongation: rare arrhythmias incl. torsade de pointes, cardiac arrest, sudden death, mostly in seriously ill patients; the label says use caution if proarrhythmic; correct K, Mg, Ca first.'),
    INFUSION(V, 'Infusion reactions: anaphylactoid-type (flushing, fever, tachycardia, chest tightness, dyspnea, rash) uncommonly, at the start of IV infusion; the label says consider stopping the infusion.'),
    HEPATIC(V, 'Liver injury: uncommon serious reactions incl. hepatitis, cholestasis, fulminant failure with deaths, mostly with serious illness; label: check transaminases and bilirubin at start.'),
    SKIN(V, 'Severe skin reactions: SJS, TEN and DRESS, which can be life-threatening or fatal; the label says to discontinue voriconazole if a severe cutaneous adverse reaction develops.'),
    ADRENAL(V, 'Adrenal dysfunction: reversible insufficiency with or without steroids; with corticosteroids CYP3A4 inhibition can cause steroid excess, Cushing’s; label: monitor during and after.'),
    { tox: 'drug-pancreatitis', cite: [V], ask: [], quirk: c('Pancreatitis: observed during treatment; the label says to monitor patients with risk factors such as recent chemotherapy or stem cell transplant.', V) },
  ],
};

// ------------------------------------------------------------------ posaconazole
const posaconazole: OncDrug = {
  id: 'posaconazole', generic: 'Posaconazole', brands: ['Noxafil'], aliases: ['posaconazole'], editorAliases: ['posa'],
  classIds: ['tx-azole'], cancers: [], label: P, tier: 'full',
  pin: false, pharmacyDrugId: 'posaconazole',
  mechanism: c('Blocks fungal ergosterol synthesis by inhibiting the enzyme lanosterol 14-alpha-demethylase.', P),
  interactions: [
    c('Raises the other drug: cyclosporine: trough levels rise (heart transplant recipients); nephrotoxicity, leukoencephalopathy and deaths with high levels; label: reduce the dose, monitor levels often', P),
    c('Raises the other drug: tacrolimus: trough levels rise (AUC up 358% in healthy subjects); nephrotoxicity, leukoencephalopathy and deaths with high levels; label: reduce the dose, monitor levels often', P),
    c('Raises the other drug: sirolimus: contraindicated; sirolimus blood concentrations rise about 9-fold and can cause sirolimus toxicity', P),
    c('Cyclosporine, on stopping posaconazole: the label says monitor cyclosporine whole blood trough concentrations frequently during and at discontinuation and modify the dose accordingly', P),
    c('Tacrolimus, on stopping posaconazole: the label says monitor tacrolimus whole blood trough concentrations frequently during and at discontinuation and modify the dose accordingly', P),
    c('Avoid together: pimozide: contraindicated (CYP3A4 substrate that prolongs QT; QTc prolongation and torsades de pointes)', P),
    c('Avoid together: quinidine: contraindicated (CYP3A4 substrate that prolongs QT; QTc prolongation and torsades de pointes)', P),
    c('Avoid together: atorvastatin, lovastatin, simvastatin: contraindicated, because raised levels can cause rhabdomyolysis', P),
    c('Avoid together: ergotamine, dihydroergotamine: contraindicated (may lead to ergotism)', P),
    c('Avoid together: venetoclax: contraindicated at initiation and ramp-up in CLL or SLL (tumor lysis syndrome); in AML the label recommends dose reduction and safety monitoring', P),
    c('Avoid together: phenytoin: avoid unless benefit outweighs risk; it lowers posaconazole (monitor for breakthrough infection); posaconazole raises phenytoin (monitor levels, consider reducing it)', P),
    c('Avoid together: rifabutin: avoid unless benefit outweighs risk; it lowers posaconazole and posaconazole raises rifabutin (monitor blood counts, uveitis, leukopenia)', P),
    c('Avoid together: efavirenz: avoid unless the benefit outweighs the risks, because it may reduce posaconazole exposure', P),
    c('Avoid together: cimetidine with the oral suspension: lowers posaconazole; avoid unless benefit outweighs risk, otherwise monitor closely for breakthrough fungal infections', P),
    c('Avoid together: esomeprazole with the oral suspension: lowers posaconazole; avoid unless benefit outweighs risk, otherwise monitor closely for breakthrough fungal infections', P),
    c('Avoid together: alcohol with PowderMix: not recommended; posaconazole releases faster, which may interfere with its delayed release', P),
    c('Raises the other drug: midazolam: about 5-fold; sedation potentiated and prolonged; the label says monitor closely and have a benzodiazepine receptor antagonist available', P),
    c('Raises the other drug: alprazolam, triazolam: CYP3A4 benzodiazepines; the label says monitor closely for adverse reactions of high levels and have a benzodiazepine receptor antagonist available', P),
    c('Raises the other drug: calcium channel blockers (verapamil, diltiazem, nifedipine, nicardipine, felodipine): the label says monitor frequently; dosage reduction may be needed', P),
    c('Raises the other drug: digoxin: raised levels reported; the label says monitor digoxin plasma concentrations', P),
    c('Raises the other drug: glipizide: glucose may fall in some patients; the label says increase glucose monitoring', P),
    c('Raises the other drug: ritonavir and atazanavir: levels rise; the label says monitor frequently for adverse reactions and toxicity', P),
    c('Raises the other drug: vinca alkaloids (vincristine, vinblastine): neurotoxicity, seizures, SIADH and paralytic ileus reported; the label says reserve azoles for patients with no alternative', P),
    c('Lowers level: fosamprenavir lowers posaconazole; if used together the label says monitor closely for breakthrough fungal infections', P),
    c('Lowers level: metoclopramide lowers posaconazole oral suspension; the label says monitor closely for breakthrough fungal infections', P),
    c('Other CYP3A4 substrates: posaconazole is a strong CYP3A4 inhibitor, so concomitant use may raise their plasma concentrations; the label says to consult the labeling of concomitantly used drugs', P),
  ],
  alsoOnLabel: [
    c('Electrolytes: the label says to monitor and correct potassium, magnesium and calcium before and during treatment', P),
    c('Pseudoaldosteronism (postmarketing): hypertension, hypokalemia, low renin and aldosterone; the label says monitor blood pressure and potassium; may mean stopping posaconazole', P),
    c('Formulations: oral suspension is not substitutable with delayed-release tablets or PowderMix; with severe diarrhea, vomiting or renal impairment, watch for breakthrough infection', P),
    c('Reported in trials: adrenal insufficiency, pancreatitis, hemolytic uremic syndrome, TTP, acute renal failure, pulmonary embolism: each in under 5% of treated patients; no further detail', P),
    c('Injection: avoid in moderate or severe renal impairment (eGFR below 50) unless benefit justifies it; the SBECD vehicle accumulates; if creatinine rises consider oral therapy', P),
    c('Injection: multiple doses through a peripheral catheter were associated with thrombophlebitis (60%); later studies used a central venous catheter', P),
    c('PowderMix and fructose: contraindicated in hereditary fructose intolerance (sorbitol may precipitate hypoglycemia, hypophosphatemia, lactic acidosis, hepatic failure)', P),
    c('Overdose: no experience with injection or delayed-release tablets; oral suspension overdose showed no different adverse reactions; posaconazole is not removed by hemodialysis', P),
    c('Pregnancy: may cause fetal harm based on animal data; human data are insufficient to establish a risk', P),
    c('Breastfeeding: no data on milk presence or effects; the label says weigh breastfeeding benefits against the mother’s clinical need for Noxafil', P),
    c('Contraindications: hypersensitivity to posaconazole or other azole antifungals', P),
  ],
  effects: [
    QT(P, 'QT prolongation: some azoles including posaconazole associated with it; torsades de pointes reported; the label says caution if proarrhythmic, correct K, Mg, Ca, and avoid QTc-prolonging CYP3A4 drugs.'),
    HEPATIC(P, 'Liver injury: usually reversible enzyme rises; severe cholestasis, hepatic failure and deaths in seriously ill patients; label: check liver tests at start; consider stopping with liver signs.'),
  ],
};

// ------------------------------------------------------------------ isavuconazonium
const isavuconazonium: OncDrug = {
  id: 'isavuconazonium', generic: 'Isavuconazonium sulfate', brands: ['Cresemba'], aliases: ['isavuconazonium', 'isavuconazole'], editorAliases: ['isavu'],
  classIds: ['tx-azole'], cancers: [], label: I, tier: 'full',
  pin: false, pharmacyDrugId: 'isavuconazonium',
  mechanism: c('Prodrug of isavuconazole, which blocks ergosterol synthesis by inhibiting lanosterol 14-alpha-demethylase.', I),
  interactions: [
    c('Raises the other drug: cyclosporine: exposure rises (no figure in text); the label lists use with caution: monitor cyclosporine concentrations and adjust the dose as needed', I),
    c('Raises the other drug: tacrolimus: exposure rises, about 2-fold for sensitive CYP3A4 substrates; the label lists use with caution: monitor tacrolimus concentrations and adjust the dose as needed', I),
    c('Raises the other drug: sirolimus: exposure rises, about 2-fold; the label lists use with caution (not contraindicated): monitor sirolimus concentrations and adjust the dose as needed', I),
    c('Raises the other drug: mycophenolate mofetil: exposure rises; the label lists use with caution: monitor for mycophenolic acid toxicities', I),
    c('Avoid together: strong CYP3A4 inhibitors such as ketoconazole or high-dose ritonavir: contraindicated; they can significantly raise isavuconazole levels (ketoconazole: more than 5-fold)', I),
    c('Avoid together: strong CYP3A4 inducers such as rifampin, carbamazepine, St John’s wort, long-acting barbiturates: contraindicated; they can significantly lower isavuconazole (rifampin: 97% decrease)', I),
    c('Avoid together: vincristine: the label says avoid concomitant use in adults and children; exposure may rise, raising the risk of vincristine reactions', I),
    c('Raises the other drug: midazolam: exposure rises, about 2-fold; the label lists use with caution: consider dose reduction', I),
    c('Raises the other drug: digoxin: exposure rises; the label lists use with caution: monitor serum digoxin concentrations and use them for titration', I),
    c('Raises the other drug: atorvastatin: exposure may rise; the label lists use with caution: monitor for typical atorvastatin adverse reactions', I),
    c('Lowers the other drug: bupropion: exposure falls; the label lists use with caution; a bupropion dose increase may be needed, not above the maximum', I),
    c('Lowers the other drug: lopinavir/ritonavir: exposure falls, which could cost antiviral effect; the label lists use with caution', I),
    c('Raises level: lopinavir/ritonavir raises isavuconazole exposure by 96%; the label advises caution', I),
    c('Other CYP3A4 substrates: isavuconazole is a moderate CYP3A4 inhibitor and a mild P-glycoprotein and OCT2 inhibitor, so substrates may rise; the label states no further action', I),
  ],
  alsoOnLabel: [
    c('QT shortening: Cresemba shortens the QTc interval in a concentration-related manner; additive effects with other QT-shortening drugs are not known', I),
    c('Severe skin reactions: SJS reported with other azole antifungals; the label says to discontinue Cresemba for a severe cutaneous reaction; monitor for hypersensitivity if allergic to other azoles', I),
    c('Embryo-fetal toxicity: may cause fetal harm based on animal data; the label says to use effective contraception during treatment and for 28 days after the final dose', I),
    c('Breastfeeding: no data on human milk; present in rat milk; the label says breastfeeding should be discontinued during treatment', I),
    c('Neurologic: confusional state, convulsion and epilepsy were among reasons for stopping in trials; encephalopathy, hallucination and syncope are listed in under 5%', I),
    c('Overdose: higher doses raised adverse reactions (headache, dizziness, paresthesia, somnolence, vomiting, palpitations, photophobia); not removed by hemodialysis; no specific antidote; supportive care', I),
    c('Particulates: diluted IV solution may form precipitate; the label says to give it through an in-line filter', I),
    c('Contraindications: hypersensitivity to isavuconazole; familial short QT syndrome', I),
  ],
  effects: [
    INFUSION(I, 'Infusion reactions and anaphylaxis: IV hypotension, dyspnea, chills, dizziness, paresthesia; anaphylaxis, some fatal, often soon after starting; the label says discontinue the infusion or drug.'),
    HEPATIC(I, 'Liver injury: usually reversible enzyme rises; severe hepatitis, cholestasis, hepatic failure and death in seriously ill patients; the label says discontinue if liver disease signs develop.'),
  ],
};

export const DRUGS: OncDrug[] = [fluconazole, voriconazole, posaconazole, isavuconazonium];
