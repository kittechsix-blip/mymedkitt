import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';
import { APS_SOURCES } from '../new-content/aps-info.js';

export const ANTIPHOSPHOLIPID_SYNDROME_NODES: DecisionNode[] = [
  {
    id: 'aps-start', type: 'question', module: 1, title: 'Clot, bleeding or pregnancy complication?',
    summary: 'Treat the threatened organ immediately. Several organs worsening over hours to days can signal catastrophic APS.',
    body: 'Adults with suspected or known antiphospholipid syndrome. Check vitals, oxygenation, glucose, perfusion, neurologic findings and bleeding. Ask about pregnancy or recent delivery, prior clots, lupus, platelet changes and last anticoagulant dose.\n\nActivate [stroke care](#/tree/stroke) for a sudden deficit. Treat shock and [suspected sepsis](#/tree/sepsis) in parallel. Do not wait for antibody testing.',
    citation: [1,2,3],
    options: [
      {label:'Rapid deterioration across organs or shock',next:'aps-caps',urgency:'critical'},
      {label:'Major bleeding or sudden platelet fall',next:'aps-bleed',urgency:'critical'},
      {label:'Focal deficit, chest pain or painful cold limb',next:'aps-artery',urgency:'critical'},
      {label:'Dyspnea or syncope with suspected lung clot',next:'aps-lung',urgency:'critical'},
      {label:'Swollen leg or other suspected venous clot',next:'aps-vein',urgency:'urgent'},
      {label:'Pregnant or recently postpartum',next:'aps-preg',urgency:'urgent'},
      {label:'New clot while taking anticoagulation',next:'aps-recur',urgency:'urgent'},
      {label:'Pregnancy losses, abnormal test or unexplained clot history',next:'aps-suspect'},
    ],
  },
  {
    id:'aps-caps', type:'result', module:1, title:'Suspect catastrophic APS',
    recommendation:'Call ICU, hematology, rheumatology and the plasma exchange service now. Arrange transfer early if exchange is unavailable.',
    body:'Kidney injury, hypoxemia, neurologic change, myocardial injury or painful mottled skin developing together suggest widespread thrombosis. Three or more organs within a week is classic. Escalate evolving cases before that threshold. Prior APS is not required.\n\n1. Support ventilation and perfusion. Treat infection and other triggers immediately. Look for hemorrhage, recent surgery and interrupted anticoagulation.\n2. Send [organ and hemolysis workup](#/node/aps-labs) in parallel. Evaluate [TTP, DIC and other mimics](#/info/aps-mimics).\n3. If safe, start specialist-directed therapeutic IV unfractionated heparin plus high-dose glucocorticoids and urgent plasma exchange and/or IVIG. [Rescue doses and hazards](#/info/aps-drugs) · [Heparin monitoring](#/info/aps-monitor).\n\nActive major bleeding, suspected heparin-induced thrombocytopenia or intracranial disease requires immediate individualized planning. Evidence is largely observational. Do not wait for biopsy or repeat antibodies.',
    citation:[2,3,4,5,8], confidence:'recommended',
  },
  {
    id:'aps-labs', type:'result', module:1, title:'First blood draw and organ survey',
    recommendation:'Draw in parallel with stabilization. Repeat the examination and organ markers as the illness evolves.',
    body:'| Question | Check now |\n|---|---|\n| Hemolysis? | CBC, platelets, smear, reticulocytes, LDH, bilirubin, haptoglobin |\n| Consumption? | PT/INR, aPTT, fibrinogen, D-dimer |\n| Organ injury? | Creatinine, electrolytes, liver tests, glucose, urine output and urinalysis |\n| Heart or lung? | ECG, troponin, chest imaging, focused echocardiography |\n\nAdd blood gas, lactate, cultures, pregnancy testing and type and screen as indicated. Obtain symptom-directed vascular or brain imaging.\n\nSend the [antibody panel](#/info/aps-panel) if feasible before treatment. If TTP possible, send ADAMTS13 before plasma and activate [urgent TTP care](#/tree/ttp). [Multiorgan rescue](#/node/aps-caps)',
    citation:[1,3,7],confidence:'recommended',
  },
  {
    id:'aps-bleed',type:'question',module:1,title:'Bleeding or platelets falling?',
    summary:'Assess for a critical bleed and thrombosis together. A long aPTT alone does not tell you whether a patient is bleeding.',
    body:'Identify drug, last dose, renal function and timing of any heparin exposure. Check coagulation, smear, platelet trajectory and hemolysis. Dyspnea with new infiltrates and falling hemoglobin can represent alveolar hemorrhage even without hemoptysis.',
    citation:[3,4,7,8],
    options:[
      {label:'Major or critical-site bleeding',next:'aps-major',urgency:'critical'},
      {label:'Falling or low platelets, with or without a clot or hemolysis',next:'aps-low',urgency:'critical'},
      {label:'Rapid injury to multiple organs',next:'aps-caps',urgency:'critical'},
      {label:'Isolated prolonged clotting test, clinically stable',next:'aps-isolated'},
    ],
  },
  {
    id:'aps-major',type:'result',module:1,title:'Control hemorrhage first',
    recommendation:'Resuscitate, hold anticoagulation during major bleeding and activate agent-specific reversal when indicated.',
    body:'Call critical care, hematology and procedural teams for source control. Obtain urgent imaging for suspected internal or intracranial bleeding. Use [anticoagulant reversal](#/tree/anticoag-reversal) based on the drug, timing, organ function and bleeding site.\n\nDo not reverse a lupus anticoagulant laboratory effect alone. Reassess thrombosis risk frequently and plan restart with the treating teams after hemostasis. Consider [catastrophic disease](#/node/aps-caps) if organs continue to fail.',
    citation:[1,3,4],confidence:'recommended',
  },
  {
    id:'aps-low',type:'result',module:1,title:'Falling platelets with or without thrombosis',
    recommendation:'Call hematology urgently. A falling platelet count can accompany life-threatening clotting.',
    body:'Check the percentage fall from baseline, timing of heparin including flushes, new thrombosis and other explanations. A heparin reaction can precede an obvious clot. Review smear and hemolysis. If heparin-induced thrombocytopenia is plausible, assess clinical probability immediately. With intermediate or high probability stop all heparin and arrange non-heparin therapy with hematology.\n\nSchistocytes with anemia require an urgent [TTP assessment](#/tree/ttp). Investigate [consumption, infection and pregnancy-associated disease](#/info/aps-mimics). Escalate [rapid multiorgan injury](#/node/aps-caps).',
    citation:[3,7,8],confidence:'recommended',
  },
  {
    id:'aps-artery',type:'result',module:2,title:'Possible arterial occlusion',
    recommendation:'Activate the time-critical organ pathway before deciding on anticoagulation.',
    body:'**Brain or eye** → document last known well and activate [stroke care](#/tree/stroke) for acute focal findings or sudden monocular vision loss. Exclude hemorrhage and assess reperfusion eligibility. Do not give empiric heparin for a new neurologic deficit.\n\n**Chest** → ECG, troponin and [immediate coronary evaluation](#/tree/chest-pain-hub). Also consider pulmonary embolism and dissection.\n\n**Cold limb or severe abdominal pain** → call vascular or surgical services now. Obtain urgent vascular imaging as appropriate.\n\nInvestigate cardiac emboli, endocarditis and atherosclerosis. Recheck other organs for [catastrophic disease](#/node/aps-caps). [Secondary prevention](#/info/aps-long)',
    citation:[1,2,3],confidence:'recommended',
  },
  {
    id:'aps-vein',type:'question',module:2,title:'Where is the suspected venous clot?',
    summary:'Use the usual objective clot pathway. Antibody results cannot diagnose or exclude acute thrombosis.',
    body:'Assess perfusion, oxygenation, chest pain, syncope and bleeding. Check current anticoagulant, kidney function and pregnancy. Suspected pulmonary embolism in pregnancy needs [pregnancy-specific evaluation](#/tree/pe-pregnancy).',
    citation:[1,2,4],
    options:[
      {label:'Chest symptoms, syncope or hypoxemia',next:'aps-lung',urgency:'critical'},
      {label:'Unilateral leg symptoms or confirmed venous thrombosis',next:'aps-dvt'},
      {label:'Possible recurrence on therapy',next:'aps-recur'},
      {label:'Several organs involved',next:'aps-caps',urgency:'critical'},
    ],
  },
  {
    id:'aps-lung',type:'result',module:2,title:'Suspected pulmonary embolism',
    recommendation:'Stabilize and obtain urgent objective evaluation. Activate the pulmonary embolism response team for shock or deterioration.',
    body:'Check for right heart strain and competing causes of shock. For stable nonpregnant patients use pretest probability to guide D-dimer testing or definitive imaging. In high probability proceed directly to imaging when feasible. For oral prevention in nonpregnant adults with established thrombotic APS, favor warfarin over direct oral anticoagulants. Arrange a supervised transition with hematology. For confirmed or high-probability disease follow the [pulmonary embolism treatment pathway](#/tree/pe-treatment) or [pregnancy pathway](#/tree/pe-pregnancy). Assess eligibility for anticoagulation and reperfusion immediately.\n\nDiffuse infiltrates with falling hemoglobin raise concern for [pulmonary hemorrhage](#/node/aps-major). Concomitant kidney, skin or brain injury raises concern for [catastrophic APS](#/node/aps-caps).',
    citation:[2,3,4,10],confidence:'recommended',
  },
  {
    id:'aps-dvt',type:'result',module:2,title:'Leg thrombosis or confirmed venous event',
    recommendation:'Use compression ultrasound and the validated clot pathway. Start indicated treatment promptly after reviewing bleeding risk.',
    body:'A painful blue swollen limb or loss of perfusion requires immediate vascular review. For oral prevention in nonpregnant adults with established thrombotic APS, favor warfarin over direct oral anticoagulants. Arrange a supervised transition with hematology. Follow [deep vein thrombosis care](#/tree/dvt). Check CBC, renal function, pregnancy, current therapy and recent heparin reactions.\n\nFor acute venous thrombosis in established APS, parenteral heparin is usual when safe. [Medication examples](#/info/aps-drugs) · [Assay pitfalls](#/info/aps-monitor). Avoid routine direct oral anticoagulant discharge in high-risk APS. Agree on [follow-up and transition](#/node/aps-dispo) before discharge.',
    citation:[1,2,4,6],confidence:'recommended',
  },
  {
    id:'aps-recur',type:'result',module:2,title:'New symptoms despite anticoagulation',
    recommendation:'Confirm a new clot with urgent imaging and comparison to prior studies. Escalate confirmed recurrence to hematology now.',
    body:'For oral prevention in nonpregnant adults with established thrombotic APS, favor warfarin over direct oral anticoagulants. Arrange a supervised transition with hematology. Activate the relevant [stroke](#/tree/stroke), [pulmonary embolism](#/tree/pe-treatment) or [leg clot](#/tree/dvt) pathway. Document last doses, interruptions, interactions, recent illness and renal function. Verify the [laboratory INR and monitoring method](#/info/aps-monitor).\n\nCheck for heparin-induced thrombocytopenia, cancer or [multiorgan involvement](#/node/aps-caps). Do not double doses, add aspirin or raise the INR target empirically. Establish a supervised [anticoagulation plan](#/info/aps-long).',
    citation:[1,2,4,8,10],confidence:'recommended',
  },
  {
    id:'aps-preg',type:'result',module:3,title:'Pregnancy or postpartum emergency',
    recommendation:'Call obstetrics early. Urgently assess hypertension, bleeding, pain, dyspnea, headache, vision change and fetal status.',
    body:'Check gestation or delivery date, blood pressure, oxygenation, platelets, hemolysis, renal and liver function and urine protein. Address ectopic pregnancy or obstetric hemorrhage when relevant. Activate [preeclampsia care](#/tree/htn-pregnancy), [eclampsia care](#/tree/eclampsia) or [pregnancy pulmonary embolism assessment](#/tree/pe-pregnancy) as indicated.\n\nConsider HELLP, TTP and [catastrophic APS](#/node/aps-caps) together if organs deteriorate. Review last anticoagulant dose, delivery timing and neuraxial procedures. Do not apply routine nonpregnant anticoagulant regimens. Acute thrombosis requires a treatment plan distinct from [pregnancy prophylaxis](#/node/aps-ob).',
    citation:[1,2,3,7],confidence:'recommended',
  },
  {
    id:'aps-ob',type:'result',module:3,title:'Pregnancy losses or placental disease',
    recommendation:'Review the actual pregnancy history and arrange maternal-fetal medicine and hematology follow-up. Treat current complications first.',
    body:'Ask about recurrent early losses, unexplained fetal death from 10 weeks onward and delivery before 34 weeks for severe preeclampsia or placental insufficiency. Evaluate other obstetric, genetic and anatomic causes. [Confirm persistent antibodies](#/info/aps-panel).\n\n**Established obstetric APS** → common specialist prevention for qualifying pregnancy losses is low-dose aspirin 75–100 mg orally daily plus prophylactic heparin in pregnancy. Prior thrombotic APS generally requires therapeutic heparin plus low-dose aspirin. Review bleeding, allergy, delivery timing and postpartum protection with obstetrics. Do not initiate solely for one positive test or an unexplained loss.\n\nUrgently review warfarin exposure with obstetrics and hematology. Avoid a gap in necessary anticoagulation.',
    citation:[1,2],confidence:'recommended',
  },
  {
    id:'aps-suspect',type:'question',module:4,title:'Could this be the first presentation?',
    summary:'Recurrent, unusual-site or unexplained clots and characteristic pregnancy complications warrant a focused history.',
    body:'Verify imaging and obstetric records. Review surgery, immobilization, estrogen, cancer, infection and family history. Thrombocytopenia, a netlike purple skin pattern or [lupus features](#/info/rheum-dx-sle) can increase suspicion but cannot confirm APS.\n\nUse [the three antibody groups](#/info/aps-panel). A prolonged aPTT may be absent. A positive lupus anticoagulant does not mean the patient has lupus.',
    citation:[1,2,4],
    options:[
      {label:'Previous pregnancy morbidity',next:'aps-ob'},
      {label:'Isolated positive test or abnormal aPTT',next:'aps-isolated'},
      {label:'Documented event, stable after initial treatment',next:'aps-dispo'},
      {label:'Rapid multiorgan injury',next:'aps-caps',urgency:'critical'},
      {label:'Organ survey and baseline laboratory evaluation',next:'aps-labs'},
    ],
  },
  {
    id:'aps-isolated',type:'result',module:4,title:'Abnormal test without an acute event',
    recommendation:'Confirm the test and context. An isolated positive antibody does not establish APS or mandate therapeutic anticoagulation.',
    body:'For unexplained prolonged aPTT check sample contamination, drug effect, factor deficiency or an inhibitor. Active bleeding needs urgent evaluation for an acquired factor inhibitor. Discuss mixing studies and confirmatory assays with the laboratory.\n\nCheck the [complete panel and repeat interval](#/info/aps-panel). Arrange specialist risk assessment for persistent positivity, especially lupus anticoagulant or multiple positive groups. Do not start aspirin or interrupt anticoagulation solely from one result.',
    citation:[1,2,4],confidence:'recommended',
  },
  {
    id:'aps-dispo',type:'result',module:4,title:'Disposition and follow-up',
    recommendation:'Admit organ injury, unstable thrombosis, bleeding, significant cytopenias, recurrence on therapy or an unsafe anticoagulant plan.',
    body:'**ICU or transfer** → suspected catastrophic APS, shock, respiratory compromise or rapidly worsening organ injury. Call the receiving team early about plasma exchange.\n\n**Outpatient care** → only after urgent disease is excluded or the clot pathway supports outpatient treatment. Confirm medication access, next dose, monitoring, responsible clinician and prompt follow-up. Document dates for [repeat antibody testing](#/info/aps-panel) at least 12 weeks after the first positive sample.\n\nReturn immediately for new dyspnea, chest pain, focal deficit, severe headache, painful swollen limb, significant bleeding or pregnancy warning symptoms.',
    citation:[1,2,3,4],confidence:'recommended',
  },
];
export const ANTIPHOSPHOLIPID_SYNDROME_MODULE_LABELS = ['Immediate threats','Thrombosis','Pregnancy','Diagnosis and follow-up'];
export const ANTIPHOSPHOLIPID_SYNDROME_CITATIONS: Citation[] = APS_SOURCES.map((text,i)=>({num:i+1,text}));
