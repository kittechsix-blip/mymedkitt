// MedKitt - Difficult Vascular Access: US-Guided PIV + IO
// ED access escalation: ultrasound PIV, intraosseous access, confirmation, complications.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const DIFFICULT_VASCULAR_ACCESS_NODES: DecisionNode[] = [
  {
    id: 'dva-start',
    type: 'info',
    module: 1,
    title: 'Difficult Vascular Access: US-PIV + IO',
    body: '[A-Line visual procedure](#/tree/arterial-line)\n\nUse this when peripheral access is delayed, repeated blind attempts are failing, or immediate resuscitation access is needed.\n\nOpen first:\n- [Access Steps](#/info/dva-steps)\n- [US-PIV Technique](#/info/dva-us-piv)\n- [IO Sites](#/info/dva-io-sites)\n- [Anatomy: IO placement](#/calculator/io-anatomy)\n- [Confirm / Use](#/info/dva-confirm)\n- [Stop / Complications](#/info/dva-stop)',
    citation: [1, 2, 3],
    images: [
      {
        src: 'images/difficult-vascular-access/intraosseous-infusion.png',
        alt: 'Intraosseous humeral head infusion contrast image',
        caption: 'Axial CT with EZ-IO needle in the right humeral head and contrast infusion. Intraosseous access provides rapid noncollapsible vascular access when IV access fails. Image: JasonRobertYoungMD, Wikimedia Commons, CC BY-SA 4.0.',
      },
    ],
    next: 'dva-urgency',
    summary: 'Escalate from failed blind IV to US-PIV or IO based on urgency.',
    safetyLevel: 'warning',
  },
  {
    id: 'dva-urgency',
    type: 'question',
    module: 1,
    title: 'How Urgent Is Access?',
    body: 'Access choice depends on whether the patient can tolerate more attempts.',
    options: [
      {
        label: 'Immediate resuscitation access needed',
        description: 'Arrest, peri-arrest, shock, status epilepticus, severe trauma, or time-critical medication',
        next: 'dva-io-sites',
        urgency: 'critical',
      },
      {
        label: 'Urgent but can tolerate US attempt',
        description: 'Difficult IV access with enough time for an ultrasound-guided attempt',
        next: 'dva-us-piv-scan',
        urgency: 'urgent',
      },
      {
        label: 'Stable / nonurgent access',
        description: 'Use fewer attempts, better setup, vascular access team, or oral/IM route when appropriate',
        next: 'dva-stable',
      },
    ],
    citation: [1, 2, 3],
    summary: 'Peri-arrest patients need IO; stable patients can get a controlled US-PIV attempt.',
  },
  {
    id: 'dva-us-piv-scan',
    type: 'info',
    module: 2,
    title: 'US-PIV: Choose The Vessel',
    body: 'Scan before puncture.\n\nTarget:\n- Compressible vein\n- Straight segment\n- Not directly adjacent to artery/nerve\n- Depth ideally within catheter length reserve\n- Diameter large enough for catheter and flow need\n\nAvoid tiny/deep/tortuous veins where most of the catheter will not sit inside the vessel.',
    citation: [1, 2],
    next: 'dva-us-piv-technique',
    summary: 'Pick a straight, compressible, adequately sized vein that matches catheter length.',
  },
  {
    id: 'dva-us-piv-technique',
    type: 'info',
    module: 2,
    title: 'US-PIV: Technique',
    body: 'Technique:\n1. Sterile gel/cover per local practice.\n2. Optimize probe, depth, gain, and needle visualization.\n3. Use long-axis or short-axis with dynamic needle tip tracking.\n4. Enter shallow enough to keep the catheter in vessel.\n5. Confirm wire/catheter tip in lumen before flushing.\n6. Secure well; deep US-PIVs fail from dislodgement.\n\nVideo reference: [US-guided long-axis antecubital IV cannulation](https://commons.wikimedia.org/wiki/File:Emergency-department-ultrasonography-guided-long-axis-antecubital-intravenous-cannulation-How-to-do-2036-7902-4-3-S3.ogv).',
    citation: [1, 2],
    next: 'dva-us-piv-result',
    summary: 'Dynamic needle tip tracking and catheter length in vein are the key steps.',
  },
  {
    id: 'dva-us-piv-result',
    type: 'question',
    module: 2,
    title: 'Did US-PIV Work?',
    body: 'Confirm before relying on the line for resuscitation.',
    options: [
      {
        label: 'Confirmed usable IV',
        description: 'Flushes easily, no swelling/pain, tip/lumen confirmed when possible',
        next: 'dva-confirm-use',
      },
      {
        label: 'Failed or access cannot wait',
        description: 'No line after controlled attempt or patient now unstable',
        next: 'dva-io-sites',
        urgency: 'critical',
      },
    ],
    citation: [1, 2, 3],
    summary: 'Failed US-PIV should not delay IO in unstable patients.',
  },
  {
    id: 'dva-io-sites',
    type: 'info',
    module: 3,
    title: 'IO Access: Site Selection',
    body: "[Anatomy: illustrated placement guide](#/calculator/io-anatomy)\n\n[IO Sites: all four visual guides](#/info/dva-io-sites)\n\n**Proximal tibia**\nExtend the leg. Support and stabilize the knee and lower leg. Palpate the tibial tuberosity and flat anteromedial tibial surface. In adults and larger children, target approximately 2 cm medial to the tuberosity. If the tuberosity is not palpable, identify the flat surface approximately 3 cm below the inferior patellar border. Confirm by palpation; these are approximate, size-dependent landmarks. Insert at 90° to the bone surface, through the flat anteromedial cortex. Do not aim toward the knee joint or growth plate.\nPediatric: In neonates and small children, target approximately 1 cm medial to the tibial tuberosity. If it is not palpable, use approximately 1–2 cm below the patella and approximately 1 cm medial, on the flat tibial surface. Identify the proximal tibial growth plate region and remain distal to it; do not use adult distances on a small child.\n\n**Distal tibia**\nSupport the ankle and expose the medial lower leg. Palpate the medial malleolus and both borders of the tibia. Target the flat medial tibial surface approximately 3 cm proximal to the most prominent part of the medial malleolus, centered between the anterior and posterior tibial borders. Insert at 90° to the bone surface. The approach is from the medial side, not from the front of the ankle.\nPediatric: In a neonate or small child, the target is approximately 1–2 cm proximal to the most prominent medial malleolus, centered on the flat medial tibia. Distances depend on child size; identify the bone rather than scaling a diagram.\n\n**Proximal humerus**\nAdduct the arm and internally rotate it. Place the hand over the abdomen, with the elbow close to the body. Keep this position while landmarking and inserting. Palpate the proximal humerus and identify the greater tubercle at the most prominent anterior-lateral aspect. Locate the surgical neck and target the greater tubercle above it. Do not use the acromion as the puncture site. Aim approximately 45° to the anterior plane, posteromedially toward the opposite hip. This is a three-dimensional direction; do not copy a screen angle or use the tibial 90° approach.\nPediatric: Use only when the greater tubercle and surgical neck can be confidently identified and tissue depth permits appropriate needle selection. The proximal humerus is not reliably landmarked in every small child; select another approved site when uncertain.\n\n**Distal femur · pediatric**\nExtend the knee. Stabilize the distal thigh and secure the leg so the knee does not bend during or after placement. Not an adult EZ-IO site. Use an approved tibial or humeral site in adults. Insert at 90° to the bone surface. The intended site is proximal to the distal femoral physis and knee joint; do not aim toward either.\nPediatric: In neonates and young children, palpate the superior patellar border. Target approximately 1–2 cm proximal to it and approximately 1 cm medial to the femoral midline, on the anterior distal femur. These distances are size-dependent young-child landmarks, not a universal rule for every pediatric age. The US IFU lists distal femur for pediatric patients (21 years or younger); age eligibility does not replace suitable anatomy and device-specific training.\n\nEZ-IO-specific guide. Confirm device labeling and local training. Do not use a fractured target bone, infected insertion site, a site with significant prior orthopedic surgery/prosthesis, a bone accessed or attempted within 48 hours, or a site where excessive tissue or unidentifiable landmarks prevent safe placement. Avoid burned skin when an alternative site is available. Distal femur is a pediatric EZ-IO site, not an adult site. Age alone does not establish landmark suitability.",
    citation: [3, 4, 5, 6, 7],
    images: [
  {
    "src": "images/difficult-vascular-access/io-proximal-tibia-anatomy.svg",
    "alt": "Proximal tibia landmarks and target; original schematic, not to scale",
    "caption": "Proximal tibia: confirm target by palpation; see Anatomy for placement details."
  },
  {
    "src": "images/difficult-vascular-access/io-distal-tibia-anatomy.svg",
    "alt": "Distal tibia landmarks and target; original schematic, not to scale",
    "caption": "Distal tibia: confirm target by palpation; see Anatomy for placement details."
  },
  {
    "src": "images/difficult-vascular-access/io-proximal-humerus-anatomy.svg",
    "alt": "Proximal humerus landmarks and target; original schematic, not to scale",
    "caption": "Proximal humerus: confirm target by palpation; see Anatomy for placement details."
  },
  {
    "src": "images/difficult-vascular-access/io-distal-femur-anatomy.svg",
    "alt": "Distal femur · pediatric landmarks and target; original schematic, not to scale",
    "caption": "Distal femur · pediatric: confirm target by palpation; see Anatomy for placement details."
  }
],
    next: 'dva-io-technique',
    summary: 'Choose tibial, humeral, or pediatric distal femur site and avoid fractured/infected bones.',
    safetyLevel: 'critical',
  },
  {
    id: 'dva-io-technique',
    type: 'info',
    module: 3,
    title: 'IO Insertion / First Use',
    body: 'Technique:\n1. Identify landmarks and stabilize limb.\n2. Prep skin; use device per manufacturer/local protocol.\n3. Confirm loss of resistance and stable needle hub.\n4. Aspirate marrow if possible, but absence does not exclude correct placement.\n5. Flush forcefully to open marrow space.\n6. Use pressure bag/pump for flow.\n7. For awake patients, consider [Lidocaine](#/drug/lidocaine/io-pain) before flush/infusion per local protocol.',
    citation: [3, 4],
    next: 'dva-confirm-use',
    summary: 'Correct IO use requires secure placement, forceful flush, and pressure-assisted infusion.',
  },
  {
    id: 'dva-confirm-use',
    type: 'info',
    module: 4,
    title: 'Confirm / Use The Line',
    body: 'Confirm usability:\n- Flushes without extravasation\n- No rapidly increasing swelling or pain\n- Stable catheter/needle\n- Expected clinical response to medication/fluids\n\nIO and US-PIV are bridges. Replace with durable peripheral/central access when resuscitation stabilizes.',
    citation: [1, 3, 4],
    next: 'dva-complication-check',
    summary: 'Use only after confirming flush, stability, and no extravasation.',
  },
  {
    id: 'dva-complication-check',
    type: 'question',
    module: 4,
    title: 'Any Access Complication?',
    body: 'Access complications become limb-threatening when missed during high-pressure infusion.',
    options: [
      {
        label: 'Line functioning safely',
        description: 'Continue resuscitation and plan durable access',
        next: 'dva-success',
      },
      {
        label: 'Extravasation / compartment concern',
        description: 'Swelling, tense compartment, severe pain, poor flow, distal neurovascular change',
        next: 'dva-stop-complication',
        urgency: 'critical',
      },
      {
        label: 'Repeated failure',
        description: 'US-PIV and IO not achievable or access inadequate',
        next: 'dva-escalate',
        urgency: 'critical',
      },
    ],
    citation: [1, 3, 4],
    summary: 'Monitor for extravasation, compartment syndrome, dislodgement, and inadequate flow.',
  },
  {
    id: 'dva-success',
    type: 'result',
    module: 5,
    title: 'Access Achieved',
    body: 'Secure the line, label access type/site/time, reassess frequently, and transition to durable IV/central access when feasible.\n\nDocument number of attempts, ultrasound use, IO site, confirmation, complications, and patient response.',
    recommendation: 'Use the line for urgent therapy, but continue planning durable access.',
    confidence: 'recommended',
    citation: [1, 3],
    summary: 'Secure, reassess, document, and replace with durable access when stable.',
  },
  {
    id: 'dva-escalate',
    type: 'result',
    module: 5,
    title: 'Escalate Access',
    body: 'Escalate when US-PIV/IO fails or does not meet resuscitation needs.\n\nOptions: central venous catheter, external jugular access, surgical/trauma access pathway, vascular access team, or alternate medication route when clinically acceptable.',
    recommendation: 'Do not let access attempts delay airway, hemorrhage control, seizure control, or shock treatment.',
    confidence: 'recommended',
    citation: [1, 3, 4],
    summary: 'Escalate to central/specialist/alternate route when access still fails.',
    safetyLevel: 'critical',
  },
  {
    id: 'dva-stop-complication',
    type: 'result',
    module: 5,
    title: 'Stop / Complication',
    body: 'Stop infusion through suspected infiltrated IV or IO immediately.\n\nActions:\n- Disconnect infusion\n- Leave catheter/needle in place briefly if antidote or aspiration is needed\n- Assess distal pulses, motor/sensory status, compartment firmness\n- Elevate limb when appropriate\n- Call surgery/orthopedics for compartment concern\n- Re-site access elsewhere',
    recommendation: 'Treat suspected IO/IV extravasation as a high-risk access complication until proven otherwise.',
    confidence: 'recommended',
    citation: [3, 4],
    summary: 'Stop infusion and reassess limb when extravasation or compartment syndrome is possible.',
    safetyLevel: 'critical',
  },
  {
    id: 'dva-stable',
    type: 'result',
    module: 5,
    title: 'Stable Difficult Access',
    body: 'Limit blind attempts and improve the next attempt: ultrasound, warmed extremity, lower probe pressure, longer catheter, experienced operator, or vascular access team.\n\nIf therapy is nonurgent, choose oral/IM/subcutaneous route when safe.',
    recommendation: 'Use the least harmful route that reliably delivers the needed therapy.',
    confidence: 'consider',
    citation: [1, 2],
    summary: 'Stable patients benefit from fewer attempts and better setup.',
  },
];

export const DIFFICULT_VASCULAR_ACCESS_CRITICAL_ACTIONS = [
  { text: 'Use IO immediately when access cannot wait.', nodeId: 'dva-urgency' },
  { text: 'US-PIV success depends on vein depth, catheter length, and needle tip tracking.', nodeId: 'dva-us-piv-technique' },
  { text: 'Avoid IO through fracture, infection/burn, or same-bone prior IO attempt.', nodeId: 'dva-io-sites' },
  { text: 'Flush forcefully and use pressure infusion for IO flow.', nodeId: 'dva-io-technique' },
  { text: 'Stop infusion immediately for extravasation or compartment concern.', nodeId: 'dva-stop-complication' },
];

export const DIFFICULT_VASCULAR_ACCESS_CITATIONS: Citation[] = [
  { num: 1, text: 'Egan G, Healy D, ONeill H, Clarke-Moloney M, Grace PA, Walsh SR. Ultrasound guidance for difficult peripheral venous access: systematic review and meta-analysis. Emerg Med J. 2013;30(7):521-526.' },
  { num: 2, text: 'Stolz LA, Cappa AR, Minckler MR, et al. Prospective evaluation of ultrasound-guided peripheral intravenous catheter survival. Am J Emerg Med. 2016;34(6):947-950.' },
  { num: 3, text: 'Petitpas F, Guenezan J, Vendeuvre T, Scepi M, Oriot D, Mimoz O. Use of intra-osseous access in adults: a systematic review. Crit Care. 2016;20:102.' },
  { num: 4, text: 'American Heart Association. 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2020;142(16_suppl_2):S366-S468.' },
  { num: 5, text: 'Teleflex. Arrow EZ-IO US Instructions for Use, 8049. https://www.teleflexvascular.com/files/ifu/8049.pdf' },
  { num: 6, text: 'Teleflex. Arrow EZ-IO Pocket Guide (2023), anatomical landmarks and insertion. https://www.teleflex.com/emea/en/product-areas/emergency-medicine/intraosseous-access/arrow-ez-io-system/literature/MCI-101184-EMS-BR-EZ-IO-PocketGuide-EMEA-2023-LR.pdf' },
  { num: 7, text: 'Teleflex. EZ-IO Proximal Humerus Insertion Site Identification. https://www.teleflex.com/usa/en/product-areas/emergency-medicine/intraosseous-access/arrow-ez-io-system/literature/EM_EZ-IO_Proximal-Humerus-Data-Sheet_MC-000620rev2b.pdf' },
];

export const DIFFICULT_VASCULAR_ACCESS_NODE_COUNT = DIFFICULT_VASCULAR_ACCESS_NODES.length;
export const DIFFICULT_VASCULAR_ACCESS_MODULE_LABELS = ['Urgency', 'US-PIV', 'IO', 'Confirm', 'Complications'];
