import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';
import { SLE_SOURCES } from '../new-content/sle-drugs.js';

export const SYSTEMIC_LUPUS_ERYTHEMATOSUS_NODES: DecisionNode[] = [
  {
    id: 'sle-start', type: 'question', module: 1, title: 'Lupus · what is changing today?',
    summary: 'Infection and flare can coexist. Stabilize first. Check for organ injury before treating isolated pain or rash.',
    body: 'Adults with known or suspected systemic lupus erythematosus (SLE). Ask what differs from prior flares, prior nephritis or thrombosis, current steroid dose, last infusion, missed medications and pregnancy or postpartum status.\n\nObtain BP, oxygen saturation and urine early. A reassuring creatinine can mask active nephritis. [First assessment](#/info/sle-steps) · [First presentation](#/info/sle-new)',
    citation: [1,2,3,5,6,11],
    options: [
      { label: 'Shock, hypoxia, confusion or rapid decline', next: 'sle-unstable', urgency: 'critical' },
      { label: 'Fever, infection or uncertain flare', next: 'sle-fever' },
      { label: 'Edema, hypertension, abnormal urine or AKI', next: 'sle-renal' },
      { label: 'Chest pain, dyspnea or effusion', next: 'sle-chest' },
      { label: 'Neuro, blood, thrombosis or abdominal pain', next: 'sle-organ' },
      { label: 'Pregnancy or postpartum', next: 'sle-ob' },
      { label: 'Drug toxicity or severe rash', next: 'sle-toxicity' },
      { label: 'Joint, skin or mouth symptoms only', next: 'sle-mild' },
    ],
  },
  {
    id: 'sle-unstable', type: 'result', module: 1, title: 'Resuscitate and identify the immediate threat',
    recommendation: 'Activate critical care and the relevant emergency teams now. Admit to ICU or transfer after stabilization.',
    body: '1. Support airway and oxygenation, monitor ECG and perfusion, obtain IV access, glucose, lactate, cultures and urgent organ-directed labs.\n2. Treat [probable sepsis or septic shock](#/tree/sepsis) immediately. Use bedside echo and lung ultrasound to look for tamponade, ventricular failure, RV strain or edema. Reassess fluids frequently.\n3. Ask about recent or chronic steroids. Review doses already given. With suspected [adrenal crisis](#/tree/adrenal-insufficiency), give IV fluids and immediate parenteral stress steroids if coverage is inadequate or uncertain, even during infection.\n\n**Hypoxia plus falling hemoglobin** → consider pulmonary hemorrhage even without hemoptysis. **Focal deficit** → activate [stroke](#/tree/stroke). **Pregnant or postpartum with seizure or severe hypertension** → urgent obstetric response.\n\nFor likely organ-threatening inflammation involve rheumatology alongside infection treatment. [Rescue treatment](#/info/sle-rescue)',
    citation: [1,6,7,8,9,11,15], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'sle-fever', type: 'question', module: 1, title: 'Flare, infection or both?',
    summary: 'Give antibiotics immediately for probable or definite sepsis or septic shock. Neither normal temperature nor a low CRP clears infection.',
    body: 'Obtain CBC with differential and ANC, metabolic panel, urine studies, targeted cultures and imaging. Assess skin, lines, lungs, joints and urinary tract. Check prior resistant organisms and recent immunosuppressants.\n\n| Finding | Interpretation |\n|---|---|\n| Rigors or focal source | Infection more likely |\n| Falling C3/C4 and rising anti-dsDNA | Supports activity, especially renal |\n| High CRP | Infection possible, also serositis |\n| Leukopenia | SLE, medication or infection |\n\nDo not delay antibiotics for cultures or serology. With severe neutropenia and fever start immediate IV antipseudomonal therapy per local protocol and admit. [How to use markers](#/info/sle-steps)',
    citation: [1,3,5,6,22],
    options: [
      { label: 'Unstable or new organ failure', next: 'sle-unstable' },
      { label: 'Infection likely or high-risk host', next: 'sle-infection' },
      { label: 'Stable but organ involvement possible', next: 'sle-organ' },
      { label: 'Low infection concern after assessment, skin or joints only', next: 'sle-mild' },
    ],
  },
  {
    id: 'sle-infection', type: 'result', module: 1, title: 'Treat infection and reassess for concurrent flare',
    recommendation: 'Admit for serious infection, febrile neutropenia, organ injury or unreliable reassessment. Involve infectious diseases early for opportunistic risk.',
    body: '**Septic shock or probable/definite sepsis** → empiric antimicrobials now, ideally within one hour. For possible sepsis without shock investigate rapidly and start within three hours of recognition if concern persists. Follow [sepsis care](#/tree/sepsis), source control and local renal dosing.\n\nDry cough with desaturation on prolonged steroids or combined therapy raises concern for Pneumocystis. Consider disseminated zoster, invasive fungi or CNS infection by presentation and exposure.\n\nCheck the last biologic or cytotoxic dose and call the prescriber about temporary holds. Preserve adrenal coverage. Avoid reflex steroid escalation for fever alone. Repeat perfusion, oxygenation, counts, creatinine and urine assessment. [When inflammatory injury cannot wait](#/info/sle-rescue)',
    citation: [1,5,6,7,15,17,18,19,22], safetyLevel: 'warning', confidence: 'recommended',
  },
  {
    id: 'sle-organ', type: 'question', module: 2, title: 'Which organ is threatened?',
    summary: 'Check for more than one process. Thrombosis, bleeding, infection and inflammation may occur together.',
    body: 'Review vital signs, urine output, blood counts and creatinine against baseline. A rapid change in several systems raises concern for severe infection, thrombotic microangiopathy or catastrophic antiphospholipid syndrome. [APS and pregnancy](#/info/sle-aps)',
    citation: [1,2,3,10,13],
    options: [
      { label: 'Unstable or deteriorating', next: 'sle-unstable' },
      { label: 'Kidney or blood pressure change', next: 'sle-renal' },
      { label: 'Heart, lung or pleural symptoms', next: 'sle-chest' },
      { label: 'Headache, seizure, confusion or deficit', next: 'sle-neuro' },
      { label: 'Anemia, bleeding or low counts', next: 'sle-blood' },
      { label: 'Thrombosis or multiorgan ischemia', next: 'sle-clot' },
      { label: 'Acute abdominal pain', next: 'sle-abdomen' },
      { label: 'Pregnancy or postpartum', next: 'sle-ob' },
    ],
  },
  {
    id: 'sle-renal', type: 'question', module: 2, title: 'Is there active lupus nephritis?',
    summary: 'Check BP and urine output → compare creatinine → examine sediment → quantify protein',
    body: 'Obtain a clean urine sample for microscopy and spot urine protein/creatinine ratio (UPCR). Check potassium, bicarbonate, albumin, CBC, C3/C4 and anti-dsDNA. Culture when infection is possible. Dysmorphic RBCs and RBC casts support glomerular inflammation. A bland sediment can accompany heavy protein loss.\n\n**UPCR above 0.5 g/g (500 mg/g)** or unexplained impaired kidney function warrants biopsy discussion. Active sediment or a rapid change deserves urgent review even below that level. This threshold does not determine admission. [Biopsy and treatment](#/info/sle-kidney)',
    citation: [3,4,11,12],
    options: [
      { label: 'AKI, active sediment, heavy protein loss or systemic illness', next: 'sle-renal-urgent' },
      { label: 'Pregnant or recently postpartum', next: 'sle-ob' },
      { label: 'Stable isolated urine abnormality', next: 'sle-renal-plan' },
    ],
  },
  {
    id: 'sle-renal-urgent', type: 'result', module: 2, title: 'Protect kidney function now',
    recommendation: 'Call nephrology and rheumatology now. Admit for new AKI, nephritic syndrome, serious nephrotic complications or hypertensive emergency.',
    body: 'Monitor BP, ECG, urine output, potassium, acid-base status and volume. Treat dangerous [hyperkalemia](#/tree/potassium), pulmonary edema and hypertensive emergency in parallel. Discuss urgent dialysis for refractory hyperkalemia, severe acidosis, edema or uremic complications.\n\nLook for sepsis, obstruction, drug toxicity and microangiopathy. Assess for thrombosis with nephrotic syndrome. Renally adjust drugs and avoid NSAIDs.\n\nWhen active nephritis is suspected, arrange prompt specialist-directed glucocorticoid treatment while awaiting biopsy. Assess and treat possible infection concurrently. [Induction and safety](#/info/sle-kidney)',
    citation: [2,3,4,10], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'sle-renal-plan', type: 'result', module: 2, title: 'Stable creatinine does not exclude nephritis',
    recommendation: 'Review new abnormalities with nephrology or rheumatology today. Secure a repeat sample, trend and biopsy plan before considering discharge.',
    body: 'Compare prior urine results. Consider menstruation, UTI, exercise, diabetes and chronic damage. Repeat a clean sample and quantify protein. Review BP, edema and albumin. A urine albumin/creatinine ratio is not the same as total UPCR.\n\nIf active nephritis remains likely, agree on prompt treatment while awaiting biopsy. Observe or admit for worsening findings, active sediment, uncertain access or inability to monitor. Avoid NSAIDs. Return for oliguria, edema, breathlessness, headache, fever or gross hematuria. [Kidney guide](#/info/sle-kidney)',
    citation: [3,4], confidence: 'recommended',
  },
  {
    id: 'sle-chest', type: 'question', module: 3, title: 'Chest pain or dyspnea · before calling it serositis',
    summary: 'Check oxygenation, ECG, troponin, chest imaging and echo. Exclude PE, ACS, infection, tamponade and pulmonary hemorrhage.',
    body: 'Obtain a CBC trend, renal function and bedside ultrasound. Assess VTE risk including APS, prior clot, pregnancy and heavy protein loss. Use appropriate PE imaging when indicated. A small effusion does not explain every symptom.\n\n**Unstable** → immediate resuscitation with cardiac and pulmonary support. Check for occult bleeding before empiric anticoagulation if diffuse infiltrates or falling hemoglobin.',
    citation: [1,7,8,10,11],
    options: [
      { label: 'Shock, effusion, abnormal troponin or arrhythmia', next: 'sle-heart' },
      { label: 'Hypoxia, infiltrates, hemoptysis or falling hemoglobin', next: 'sle-lung' },
      { label: 'Thromboembolism or APS concern', next: 'sle-clot' },
      { label: 'Stable pleuritis or pericarditis after emergency evaluation', next: 'sle-serosa' },
    ],
  },
  {
    id: 'sle-heart', type: 'result', module: 3, title: 'Tamponade, myocarditis or coronary ischemia',
    recommendation: 'Obtain urgent echo, ECG monitoring and cardiology assessment. Admit high-risk cases. Unstable tamponade requires immediate drainage.',
    body: '**Tamponade** → shock, tachycardia, venous distension or chamber collapse. Mobilize emergency pericardial drainage now. Avoid unnecessary positive pressure and preload reduction. If airway intervention is unavoidable, anticipate collapse and coordinate hemodynamic support.\n\n**Myocardial injury** → serial ECG and troponin, assess ventricular function and exclude ACS. New heart failure, ventricular arrhythmia or conduction block requires monitored care and early ICU assessment. Consider cardiac MRI after stabilization.\n\nFor suspected inflammatory [myocarditis](#/tree/myocarditis), discuss urgent combined immunosuppression with cardiology and rheumatology while assessing infection. [Rescue guide](#/info/sle-rescue)',
    citation: [1,2,8], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'sle-lung', type: 'result', module: 3, title: 'Diffuse alveolar hemorrhage can be silent',
    recommendation: 'New hypoxia, diffuse opacities and falling hemoglobin warrant ICU and pulmonary assessment now, even without hemoptysis.',
    body: '1. Support oxygenation and ventilation. Trend hemoglobin, platelets, blood gas, coagulation, renal function and urine sediment. Type and crossmatch. Review anticoagulants and address life-threatening bleeding.\n2. Evaluate bacterial and opportunistic infection, edema, PE, acute pneumonitis and pulmonary hemorrhage in parallel. Obtain cultures and start empiric antimicrobials promptly when indicated.\n3. Discuss bronchoscopy with sequential lavage and microbiology once safe. Progressively bloody aliquots support hemorrhage.\n\n**Likely immune capillaritis** → involve rheumatology immediately for [pulse and additional therapy](#/info/sle-rescue). Do not wait for all cultures to finalize when deterioration is rapid.',
    citation: [1,2,6,7], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'sle-serosa', type: 'result', module: 3, title: 'Treat confirmed inflammatory serositis',
    recommendation: 'Admit high-risk pericarditis or respiratory compromise. Discuss SLE-related pericarditis with cardiology and rheumatology before disposition.',
    body: 'Pleuritic pain, positional relief, a rub, diffuse ST changes or new effusion may support pericarditis. Check for myocardial injury. New sizeable or unexplained pleural fluid may require diagnostic sampling, especially with fever.\n\n**High risk** → fever, subacute course, large effusion, tamponade, immunosuppression, anticoagulation, myocardial involvement or failure of initial therapy.\n\n**Selected uncomplicated cases** → ACR favors an NSAID, colchicine or both initially over steroids alone. Check kidney function, pregnancy, bleeding risk and interactions. [Specific regimens and exclusions](#/info/sle-serositis). Escalate persistent inflammation with rheumatology. If discharged after specialist review, ensure close reassessment and return for fever, dyspnea, syncope or worsening pain.',
    citation: [1,8,21,24], confidence: 'recommended',
  },
  {
    id: 'sle-neuro', type: 'result', module: 4, title: 'New neurologic or behavioral change',
    recommendation: 'Treat stroke, seizure and possible CNS infection on their usual emergency timelines. Admit new major neurologic syndromes.',
    body: 'Check glucose, oxygenation, BP, medication changes, electrolytes, kidney function and pregnancy status. Record last known well. Activate [stroke](#/tree/stroke) for acute deficits and treat [ongoing seizures](#/tree/status-epilepticus).\n\n**Headache, confusion or seizure** → consider cerebral venous thrombosis, hemorrhage, PRES, meningitis, encephalitis, eclampsia and steroid psychosis. Select CT, angiography, venography or MRI by syndrome. Obtain CSF when safe. Never delay indicated [empiric CNS therapy](#/tree/meningitis) for LP.\n\n**Weakness with a sensory level or retention** → urgent spine MRI and neurology review. Suspected inflammatory myelitis needs urgent specialist treatment. Distinguish thrombotic APS from inflammatory CNS disease before choosing therapy. [Rescue guide](#/info/sle-rescue)',
    citation: [1,2,9,10,11], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'sle-blood', type: 'result', module: 4, title: 'Which blood cell line is falling?',
    recommendation: 'Call hematology immediately for suspected TTP, major bleeding or symptomatic rapid hemolysis. Admit severe or evolving cytopenias.',
    body: '| Pattern | Immediate concern |\n|---|---|\n| Schistocytes and low platelets | TTP or other microangiopathy |\n| Spherocytes and positive DAT | Autoimmune hemolysis |\n| Isolated platelet fall | Immune destruction or drugs |\n| Fever and severe neutropenia | Invasive infection |\n\nSend smear, reticulocytes, LDH, bilirubin, haptoglobin, DAT, coagulation, fibrinogen, creatinine and type and screen. Assess DIC, HELLP, APS and marrow toxicity.\n\n**High suspicion for [TTP](#/tree/ttp)** → draw ADAMTS13 before plasma if feasible. Arrange emergency plasma exchange and steroids without awaiting results. Avoid routine platelet transfusion in TTP.\n\n**Life-threatening immune bleeding or [hemolysis](#/tree/hemolytic-anemia)** → coordinate blood bank support and urgent immune treatment with hematology. Do not delay lifesaving red cells for perfect compatibility. Fever with severe neutropenia requires immediate IV antipseudomonal therapy.\n\nOther causes of anemia: [Anemia Workup](#/tree/anemia-workup)',
    citation: [1,10,11,13,22], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'sle-clot', type: 'result', module: 4, title: 'Thrombosis and catastrophic APS',
    recommendation: 'Treat acute thrombosis by site. Rapid organ failures with suspected small-vessel thrombosis require immediate ICU and hematology input.',
    body: 'Ask about prior VTE, arterial events, pregnancy morbidity, anticoagulants and missed doses. A prolonged aPTT from lupus anticoagulant does not protect against thrombosis.\n\nInvestigate the affected vascular bed urgently. Follow [PE treatment](#/tree/pe-treatment) or the [stroke pathway](#/tree/stroke) as appropriate. Do not reflexively anticoagulate a neurologic deficit, active hemorrhage or possible pulmonary bleeding.\n\n**Catastrophic APS** → consider with rapidly evolving renal, pulmonary, neurologic or skin ischemia over days. Check platelets, smear, hemolysis, coagulation and renal function. Treat infection and other triggers. Discuss immediate heparin if safe, high-dose glucocorticoids and plasma exchange and/or IVIG. Do not wait for repeat antibody testing. [APS testing](#/info/sle-aps) · [Multiorgan rescue](#/tree/antiphospholipid-syndrome/node/aps-caps)',
    citation: [2,10,13], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'sle-ob', type: 'result', module: 4, title: 'Pregnancy and postpartum · consider two diagnoses',
    recommendation: 'Involve obstetrics urgently for hypertension, neurologic symptoms, renal changes, thrombocytopenia or fetal concerns. Nephritis and preeclampsia can coexist.',
    body: 'Check gestation or postpartum interval, BP, neurologic findings, oxygenation, CBC, platelets, liver tests, creatinine, urine sediment and UPCR. Arrange fetal assessment as appropriate. Severe hypertension or seizure → [obstetric emergency care](#/tree/htn-pregnancy) now. Assess [PE](#/tree/pe-pregnancy) and infection when indicated.\n\nReview complements relative to pregnancy baseline and anti-dsDNA. Active sediment supports nephritis. Neither pattern excludes obstetric disease. Consider HELLP and TTP. [Medication exposures and APS](#/info/sle-aps)\n\nAdmit concerning maternal or fetal findings. Coordinate any outpatient plan with obstetrics and rheumatology.',
    citation: [3,10,11,12,13], safetyLevel: 'warning', confidence: 'recommended',
  },
  {
    id: 'sle-abdomen', type: 'result', module: 4, title: 'Acute abdominal pain · look for ischemia',
    recommendation: 'Urgent surgical assessment for peritonitis, shock or possible ischemia. Admit suspected enteritis, vasculitis or thrombosis.',
    body: 'Evaluate [surgical and medical causes](#/tree/abdominal-pain-hub), including pregnancy complications, infection, pancreatitis, medication toxicity and perforation. Steroids can blunt peritoneal signs.\n\nSevere pain out of proportion, GI bleeding or organ injury warrants urgent evaluation for mesenteric ischemia, including CTA when indicated. A normal lactate cannot exclude early disease. Bowel edema, layered enhancement and ascites can accompany lupus enteritis but are nonspecific.\n\nInvolve surgery and rheumatology early. Suspected life-threatening inflammatory vasculitis requires urgent [specialist-directed therapy](#/info/sle-rescue) alongside evaluation for infection and ischemic complications.',
    citation: [1,2,10,14], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'sle-mild', type: 'question', module: 5, title: 'Is this limited to skin or joints?',
    summary: 'Check vitals, function, CBC, creatinine and urine. A familiar rash or arthritis does not exclude hidden kidney injury.',
    body: 'Look for objective synovitis, photosensitive rash, alopecia and oral or nasal ulcers. Check for medication eruptions, disseminated zoster, extensive mucosal injury and infection. One unusually hot joint needs [septic arthritis evaluation](#/tree/septic-arthritis).\n\nReview adherence, photosensitivity, new drugs, steroid changes and pregnancy. [Possible first presentation](#/info/sle-new) · [Medication safety](#/info/sle-drugs)',
    citation: [1,2,3,5,23],
    options: [
      { label: 'Systemic or organ findings', next: 'sle-organ' },
      { label: 'Infection concern', next: 'sle-infection' },
      { label: 'Drug toxicity, painful rash or mucosal injury', next: 'sle-toxicity' },
      { label: 'Stable and limited after assessment', next: 'sle-dispo' },
    ],
  },
  {
    id: 'sle-toxicity', type: 'result', module: 5, title: 'Drug toxicity or a severe eruption',
    recommendation: 'Stop the suspected culprit in a severe reaction. Admit for major mucosal injury, skin detachment, systemic involvement or serious toxicity.',
    body: '**Airway swelling, bronchospasm or shock** → treat [anaphylaxis](#/tree/anaphylaxis) immediately. Stop any culprit infusion. For overdose or dosing errors contact Poison Control now (US 1-800-222-1222).\n\n**Painful skin, blisters, eye symptoms or mucosal erosions** → assess [SJS/TEN](#/tree/sjs-ten), airway and fluid losses. Call dermatology and ophthalmology urgently and arrange transfer for specialist supportive care as needed.\n\n**Fever, facial edema or systemic rash** → evaluate [DRESS](#/tree/dress-syndrome) and infection in parallel. Review new starts, restarts and dose changes over the preceding weeks. Check CBC with differential, electrolytes, liver and kidney tests, urine, ECG and additional tests by exposure. Document suspected agents and avoid rechallenge. Preserve needed adrenal coverage.',
    citation: [15,16,17,18,19,25,26], safetyLevel: 'critical', confidence: 'recommended',
  },
  {
    id: 'sle-dispo', type: 'result', module: 5, title: 'Discharge only after a low-risk assessment',
    recommendation: 'Home requires stable vitals, preserved function, no suspected serious infection or organ injury, and reliable early follow-up.',
    body: '**Observe, admit or transfer** for unexplained deterioration, new renal injury, hypoxia, neurologic change, severe cytopenia, unsafe mobility, inability to retain steroids or uncertain follow-up in a high-risk patient.\n\nFor isolated skin or joint symptoms use photoprotection, gentle activity and individualized analgesia. Avoid NSAIDs with possible nephritis, bleeding risk or pregnancy without specialist guidance. Continue prescribed hydroxychloroquine unless toxicity is suspected. Discuss short topical treatment for limited rash or a brief systemic bridge for disabling arthritis with the treating clinician. Avoid automatic steroid bursts.\n\nDocument next doses, pending cultures and urine results, callback responsibility and early rheumatology or primary care review. Return immediately for fever, chest pain, dyspnea, reduced urine, edema, weakness, confusion, bleeding or worsening rash.',
    citation: [1,2,3,5,11,15], confidence: 'recommended',
  },
];

export const SYSTEMIC_LUPUS_ERYTHEMATOSUS_MODULE_LABELS = ['Infection', 'Kidney', 'Chest', 'Organ threats', 'Disposition'];
export const SYSTEMIC_LUPUS_ERYTHEMATOSUS_CITATIONS: Citation[] = SLE_SOURCES.map((text, i) => ({ num: i + 1, text }));
