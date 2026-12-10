// myMedKitt: Pulmonary Hypertension (critically ill) info pages: summary and image credits, pump emergency card, home PH drugs,
// do-no-harm list, RV triad targets, intubation checklist.
// Citation numbers match the tree's PULMONARY_HYPERTENSION_CITATIONS. Abstract-only and summary-read sources are labeled there.
// No vasopressor, inotrope or inhaled vasodilator doses are stated; they live on rhf-pressors and rhf-inhaled-vasodilators.
import { PULMONARY_HYPERTENSION_CITATIONS } from '../trees/pulmonary-hypertension.js';
const pick = (...nums) => PULMONARY_HYPERTENSION_CITATIONS.filter((c) => nums.includes(c.num));
export const PULMONARY_HYPERTENSION_INFO_PAGES = [
    {
        id: 'ph-summary',
        title: 'Pulmonary Hypertension, Critically Ill: Steps Summary',
        subtitle: 'Pump first, find the trigger, protect the RV, avoid the tube',
        sections: [
            { heading: '1 · First look', body: 'Is a home infusion pump or line involved? Interruption of an IV prostacyclin can cause rapid collapse, sometimes within minutes. [9] If so, go to the pump first. [7] Open [First look](#/node/ph-start).' },
            { heading: '2 · The pump', body: 'Do not turn off, prime, flush or bolus the pump line. Line or pump problem: start an IV in the arm, attach the pump tubing directly to it, confirm the pump is running, use a second IV for everything else, and call the PAH specialist. [7] Open [Pump rules](#/node/ph-pump-rules).' },
            { heading: '3 · Diagnosis and triggers', body: 'Bedside echo: RV:LV above 1, D-shaped LV, TAPSE under 17 mm, plethoric IVC. [2][17] Natriuretic peptide, troponin and lactate. [2] Hunt for infection, arrhythmia, PE, pump interruption, volume overload, anemia. [4][5] Open [Bedside echo](#/node/ph-pocus).' },
            { heading: '4 · Resuscitation, the RV triad', body: 'Pressure first with norepinephrine or vasopressin, MAP above 65 mmHg. [5] Avoid fluid boluses; diurese if congested. [2] Dobutamine or milrinone for low output. [5] Inhaled vasodilator for afterload. [3][6] Avoid hypoxia, hypercapnia and acidosis. [6] Open [RV triad](#/node/ph-resus).' },
            { heading: '5 · Airway', body: 'Avoid intubation if possible. [2] If it cannot be avoided: most experienced operator, vasopressor infusion and inhaled vasodilator ready, home infusion kept running, hemodynamically neutral induction, low PEEP. [3][5][6] Open [Airway](#/node/ph-airway-q).' },
            { heading: '6 · Rescue', body: 'Evaluate every decompensated patient for VA-ECMO candidacy and involve the PH center early. [5][16] Open [Rescue](#/node/ph-refractory).' },
            { heading: '7 · Do no harm and disposition', body: 'Ten-row list of what not to do. [2][3][4][5][6][7][11][12][13][14] Admit RV failure, syncope, low output or any pump interruption. [1][9] Open [Do no harm](#/node/ph-dnh).' },
            {
                heading: 'Evidence status',
                body: 'Read in long extracts: Arrigo 2024, Dodi 2025, Tilea 2021, Vahdatpour 2022, Lentz 2020, Farber 2016, BSE 2020. Labels read for quoted passages: Veletri, Remodulin, Revatio, Adempas, Tyvaso. Grey literature: PHA checklist, Stanford Wall Center, UMEM. Abstract only: Wilcox 2015, Hoeper 2011. The 2022 ESC/ERS guideline was read for definitions only; its ICU section (6.3.7.1, Recommendation Table 12) was not retrievable. [1][2][3][4][5][6][7][8][9][10][11][12][13][14][15][16][17][18]',
            },
            {
                heading: 'Not covered, because no verified source',
                body: 'ESC/ERS 2022 ICU recommendations and risk-table values; the Flolan, Ventavis, Uptravi and endothelin receptor antagonist labels; pump model troubleshooting (CADD, Remunity); high-flow nasal cannula in PH; peer-reviewed X-ray and ECG sign lists for chronic PH; a rule that MAP must exceed PA pressure; numeric ECMO cannulation criteria; antibiotic choice for PH line infection; and doses of pressors, inotropes and inhaled vasodilators (see the existing pressor and inhaled vasodilator cards).',
            },
            {
                heading: 'Image credits',
                body: 'Chest radiograph in severe pulmonary hypertension: Hellerhoff, CC BY-SA 4.0, Wikimedia Commons (File:Schwere_pulmonale_Hypertonie_51W_-_CR_pa_-_001.jpg). Resized.\n\nECG in pulmonary embolism (sinus tachycardia with right bundle branch block): Walter Serra, Giuseppe De Iaco, Claudio Reverberi, Tiziano Gherli, CC BY 2.0, Wikimedia Commons (File:Pulmonary_embolism_ECG.jpg). Resized.\n\nNormal heart versus right ventricular hypertrophy: Mariana Ruiz Villarreal (LadyofHats), public domain, Wikimedia Commons (File:Right_Ventricular_hypertrophy.svg). Rendered as PNG.',
            },
        ],
        citations: pick(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18),
    },
    {
        id: 'ph-pump-emergency',
        title: 'Home PH Pump Emergency Card',
        subtitle: 'Never stop, flush, prime or bolus; who to call; line infection',
        sections: [
            {
                heading: 'Never',
                body: 'Do not turn off the pump. It could be fatal. [7]\n\nDo not prime or flush the IV line. Do not give a large volume (bolus) of IV fluids. It can worsen heart failure. [7]\n\nDo not infuse other medication into the PH medication line. Use a second peripheral IV for additional medications or IV fluids. [7] Do not mix epoprostenol with other drugs or solutions. [11]\n\nDo not change the infusion pump without first talking to the patient\'s PAH specialist (unless the patient is capable). [7]\n\nDo not draw blood from the IV. [7]',
            },
            {
                heading: 'If there is a problem with the line or pump',
                body: 'Start an IV in the patient\'s arm. When the IV line is in place, attach the pump tubing directly to the IV, and make sure the pump is running. Pump tubing should be connected to as short as possible IV tubing. [7]\n\nInvolve a PAH specialist as soon as possible. [7]\n\nTreat an interrupted infusion as decompensated right heart failure. [9] Open [Line or pump failure](#/node/ph-line-steps).',
            },
            {
                heading: 'Why it is urgent',
                body: '**EPOPROSTENOL:** half-life no greater than 6 minutes. [11] Interruption can cause rapid symptomatic deterioration, and abrupt withdrawal can cause rebound PH. [11]\n\n**TREPROSTINIL:** terminal half-life about 4 hours (FDA label). [12] The label also says to avoid abrupt withdrawal or sudden large dose reductions. [12]\n\n**TIMING:** interruption can cause rapid cardiovascular collapse, sometimes within minutes. [9]',
            },
            {
                heading: 'Who to call',
                body: 'The PAH specialist and the specialty pharmacy. The PHA checklist has fields for both contacts, the patient\'s normal oxygen saturation range and oxygen needs. [7] Ask for the backup pump and infusion sets the patient should have. [11]',
            },
            {
                heading: 'Fever or drainage at the catheter',
                body: 'Can indicate a sudden, serious line infection. [7] Chronic IV treprostinil carries a risk of bloodstream infection and sepsis, which may be fatal. [12] Keep the drug running through a new IV and involve the PH team about the old line. [7][10] Culture from a separate site, not the pump line. Antibiotic choice is not stated: no source reviewed gives it. Open [Line infection](#/node/ph-line-infection).',
            },
            {
                heading: 'Peripheral IV is a bridge',
                body: 'Peripheral IV infusion of treprostinil for more than a few hours increases the risk of thrombophlebitis. [12] Plan central access with the PH team.',
            },
            {
                heading: 'Not stated',
                body: 'Which drug goes in which pump model and pump-specific alarm troubleshooting. No source reviewed verifies them.',
            },
        ],
        citations: pick(7, 9, 10, 11, 12),
    },
    {
        id: 'ph-home-meds',
        title: 'Home PH Drugs: What Each Is and the Stop Risk',
        subtitle: 'Prostacyclins, PDE5 inhibitors, riociguat, inhaled treprostinil',
        sections: [
            {
                heading: 'Epoprostenol IV (Flolan, Veletri)',
                body: '**HALF-LIFE:** no greater than 6 minutes. [11]\n\n**STOP RISK:** avoid abrupt withdrawal, including interruptions in drug delivery. [11] Even brief interruptions may cause rapid symptomatic deterioration. [11]\n\n**LINE:** do not mix with other drugs or solutions. [11] A delivery malfunction can cause an inadvertent bolus or a reduction, with symptoms of excess or insufficient drug. [11] Patient should have a backup pump and infusion sets. [11]\n\n**INTERACTION:** additional reductions in blood pressure may occur with diuretics. [11]\n\n**NOTE:** the Flolan label was not retrieved; the Veletri label covers the same molecule.\n\n**DRUG CARD:** [Epoprostenol](#/drug/epoprostenol)',
            },
            {
                heading: 'Treprostinil IV or subcutaneous (Remodulin)',
                body: '**HALF-LIFE:** terminal elimination half-life about 4 hours. [12] (A review table gives shorter figures; the FDA label figure is used here.)\n\n**STOP RISK:** avoid abrupt withdrawal or sudden large reductions in dosage; worsening PAH can follow. [12]\n\n**INFECTION:** chronic IV infusion carries a risk of bloodstream infection and sepsis, which may be fatal. [12]\n\n**PERIPHERAL IV:** use for more than a few hours increases the risk of thrombophlebitis. [12]\n\n**SET:** infusion sets with an in-line 0.22 or 0.2 micron filter should be used. [12]\n\n**DRUG CARD:** [Treprostinil](#/drug/treprostinil)',
            },
            {
                heading: 'Inhaled treprostinil (Tyvaso)',
                body: '**MISSED SESSION:** the label says to resume as soon as possible at the usual dose. [15]\n\n**BLOOD PRESSURE:** can cause symptomatic hypotension in patients with low systemic arterial pressure. [15]\n\n**DRUG CARD:** [Treprostinil](#/drug/treprostinil)',
            },
            {
                heading: 'Sildenafil (Revatio)',
                body: '**VASODILATION:** mild, transient decreases in blood pressure. [13]\n\n**NEVER WITH:** organic nitrates in any form, regularly or intermittently, and riociguat. [13]\n\n**DRUG CARD:** [Sildenafil](#/drug/sildenafil)',
            },
            {
                heading: 'Riociguat (Adempas)',
                body: '**NEVER WITH:** nitrates or nitric oxide donors in any form, and PDE5 inhibitors such as sildenafil, tadalafil or vardenafil. [14]\n\n**INTERRUPTED 3 DAYS OR MORE:** re-titrate. [14]\n\n**INHALED NITRIC OXIDE:** whether the nitric oxide donor contraindication covers inhaled nitric oxide was not verified. Ask the PH center or the pharmacist.\n\n**DRUG CARD:** [Riociguat](#/drug/riociguat)',
            },
            {
                heading: 'Selexipag, iloprost, endothelin receptor antagonists',
                body: 'Labels were not retrieved, so no facts are stated. One review says selexipag should not be discontinued in already treated patients. [4]',
            },
            {
                heading: 'In every case',
                body: 'All chronic PAH-specific therapies should be continued throughout intubation and not interrupted. [5] Involve the PAH specialist early. [7]',
            },
        ],
        citations: pick(4, 5, 7, 11, 12, 13, 14, 15),
    },
    {
        id: 'ph-do-no-harm',
        title: 'Pulmonary Hypertension: Do No Harm',
        subtitle: 'Ten things that hurt the failing RV',
        sections: [
            { heading: '1 · Stopping the pump', body: 'Do not turn off, prime, flush, bolus or piggyback the prostacyclin line. Abrupt withdrawal can be fatal. [7][11][12]' },
            { heading: '2 · Fluid boluses', body: 'Fluid may be harmful and needs the utmost caution in most patients. [2] Vasopressors and inotropes, rather than fluid boluses, are often required in shock. [16] The PHA checklist says a large bolus can worsen heart failure. [7]' },
            { heading: '3 · Low blood pressure', body: 'Hypotension is poorly tolerated by the right ventricle. [6] Many sedatives may exacerbate hemodynamic instability. [2] Propofol lowers contractility and SVR. [3]' },
            { heading: '4 · Systemic vasodilators', body: 'Milrinone and dobutamine have systemic vasodilatory effects. [5] Milrinone is preferred without systemic hypotension. [3] No source states a rule against other systemic vasodilators; treat any pressure-lowering drug as a risk because low pressure is poorly tolerated. [6]' },
            { heading: '5 · Hypoxia, hypercapnia, acidosis', body: 'Each leads to pulmonary vasoconstriction. [6] Avoid permissive hypercarbia. [5]' },
            { heading: '6 · High PEEP', body: 'PEEP extends the afterload effect of positive pressure through the respiratory cycle. [2] Use low PEEP and low tidal volume. [5][6] With high PEEP, alveolar distention may occur. [3]' },
            { heading: '7 · Nitrates with sildenafil or riociguat', body: 'Nitrates in any form are contraindicated with sildenafil. [13] Tadalafil is also a PDE5 inhibitor used in PAH [14]; its label was not reviewed, so apply the same rule. Riociguat is contraindicated with nitrates or nitric oxide donors and with PDE5 inhibitors. [14]' },
            { heading: '8 · Beta-blockers and calcium channel blockers', body: 'Less studied in PAH; use only in well-defined scenarios. [4]' },
            { heading: '9 · Casual intubation', body: 'Avoid intubation when possible. [2][16] If unavoidable, prepare first. Open [Prepare](#/node/ph-prep).' },
            { heading: '10 · Stopping chronic therapy', body: 'Continue all chronic PAH therapies and do not interrupt them. [5] Selexipag should not be discontinued in already treated patients, per one review. [4] Do not draw blood from or infuse other drugs into the pump line. [7]' },
        ],
        citations: pick(2, 3, 4, 5, 6, 7, 11, 12, 13, 14, 16),
    },
    {
        id: 'ph-rv-triad',
        title: 'RV Triad: Pressure, Volume, Contractility, Afterload',
        subtitle: 'What to do, why, and the numbers the sources give',
        sections: [
            {
                heading: 'Pressure',
                body: '**DO:** norepinephrine or vasopressin first-line. [5] Norepinephrine improves systemic hemodynamics and coronary perfusion with minimal effect on PVR. [2]\n\n**TARGET:** MAP above 65 mmHg [5]; systolic above 90 with MAP above 70 [4]. No guideline gives an optimal target. [3]\n\n**VASOPRESSIN:** data are lacking in acute RV failure. [2]\n\n**DOSES:** [Pressor reference card](#/info/rhf-pressors), [Norepinephrine calculator](#/calculator/norepi-calc).',
            },
            {
                heading: 'Volume',
                body: '**DO:** avoid boluses; fluid may be harmful. [2] Diuretics if venous congestion. [2] One review aims for urine output of 100 to 150 mL per hour in severe acute RV failure. [3]\n\n**WHY:** volume loading can overdistend the right heart and raise wall tension. [2]',
            },
            {
                heading: 'Contractility',
                body: '**DO:** dobutamine, milrinone or levosimendan may improve RV contractility; no data show a difference among them. [2]\n\n**CATCH:** systemic vasodilation, so restore pressure first. [5]\n\n**DOSES:** [Pressor reference card](#/info/rhf-pressors), [Dobutamine calculator](#/calculator/dobutamine-calc).',
            },
            {
                heading: 'Afterload',
                body: '**DO:** inhaled nitric oxide or inhaled prostacyclin analogs allow PVR reduction. [3][6]\n\n**DOSES:** [Inhaled Vasodilators page](#/info/rhf-inhaled-vasodilators).\n\n**CHECK:** riociguat label contraindicates nitrates and nitric oxide donors; inhaled nitric oxide not verified. [14]',
            },
            {
                heading: 'Oxygen and carbon dioxide',
                body: '**DO:** avoid hypoxia, hypercapnia and acidosis. [6] PaCO2 under 60 mmHg in ARDS ventilation. [2] Low tidal volume (6 mL/kg) in ARDS. [2] PEEP 10 cmH2O or less in PAH with ARDS, from one review. [4]',
            },
            {
                heading: 'Rhythm',
                body: '**DO:** cardioversion is the preferred first step and amiodarone the first-line antiarrhythmic in one ICU review. [3] Beta-blockers and calcium channel blockers are less studied; use in well-defined scenarios. [4]',
            },
        ],
        citations: pick(2, 3, 4, 5, 6, 14),
    },
    {
        id: 'ph-intubation-checklist',
        title: 'Pulmonary Hypertension: Intubation Checklist',
        subtitle: 'Avoid if possible; if not, prepare before induction',
        sections: [
            {
                heading: 'First: can you avoid it?',
                body: 'Intubation should be avoided when possible because many sedatives may exacerbate hemodynamic instability. [2] Trial and titrate noninvasive ventilation with aggressive medical management. [6] Awake intubation with topical anesthetics can preserve respiratory drive. [6]',
            },
            {
                heading: 'Before induction',
                body: '**OPERATOR:** the most experienced available; preferably an intensivist. [3]\n\n**PUMP:** keep the home PAH infusion running through intubation. [5] Give other drugs through a second IV. [7]\n\n**PRESSOR:** vasopressor infusion ready. Bolus or push-dose vasopressors risk dosing errors and lack a proven benefit over infusions. [6]\n\n**INHALED VASODILATOR:** inhaled nitric oxide or inhaled epoprostenol ready. [6] Doses: [Inhaled Vasodilators page](#/info/rhf-inhaled-vasodilators).\n\n**PREOXYGENATE:** noninvasive ventilation, head elevated, if the patient\'s condition allows. [6]',
            },
            {
                heading: 'Induction',
                body: 'Use hemodynamically neutral induction agents. [6] Etomidate and ketamine are commonly promoted first-line in decompensated PH. [5] Propofol can lower contractility and SVR. [3] No source reviewed shows that one agent is proven superior in PH.',
            },
            {
                heading: 'After the tube',
                body: 'Low PEEP and low tidal volume. [5][6] Avoid permissive hypercarbia. [5] Keep pressure up and the infusion running. [5] Positive pressure raises PVR, and PEEP extends that effect. [2]',
            },
            {
                heading: 'Why so careful',
                body: 'Postintubation cardiac arrest is reported in as many as 1 in 25 ED intubations (general ED data, not PH-specific). [6] In high-risk PE, mechanical ventilation was associated with a three-fold higher mortality (PE data). [2]',
            },
            {
                heading: 'More',
                body: '[Pre-intubation RV consult](#/tree/rv-assessment), [HOP Killers](#/tree/hop-killers), [Farkas RSI card](#/info/rhf-farkas-rsi), [HOP RV Failure Intubation calculator](#/calculator/hop-rv-failure-intubation).',
            },
        ],
        citations: pick(2, 3, 5, 6, 7),
    },
];
