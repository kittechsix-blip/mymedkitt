import"./shared-qab3xfew.js";var e=[{id:"avfb-start",type:"question",module:1,title:"Bleeding AV Fistula / Graft",body:`[Bleeding Access Steps](#/info/avfb-steps)

Dialysis access bleeding can rapidly become fatal. Treat brisk bleeding from an AV fistula or graft as arterialized venous hemorrhage until controlled.

Immediate priorities:
- PPE; expose the access fully
- Call vascular surgery/IR early for spontaneous, recurrent, aneurysmal, infected, or uncontrolled bleeding
- Apply precise focal pressure directly over the bleeding point
- Do not use the access arm for BP cuff, venipuncture, or IV access unless this is a life-over-limb/access emergency
- If shock or life-threatening hemorrhage: resuscitate in parallel and escalate to tourniquet/BP cuff bridge if focal pressure fails`,citation:[1,2,3],options:[{label:"Active brisk / pulsatile bleeding",description:"Immediate focal pressure + resuscitation; prepare tourniquet/BP cuff bridge.",next:"avfb-active-bleed",urgency:"critical"},{label:"Oozing after dialysis needle removal",description:"Controlled puncture-site bleeding pathway.",next:"avfb-puncture-ooze"},{label:"Scab, ulcer, shiny skin, aneurysm, pseudoaneurysm",description:"Sentinel lesion or impending rupture until proven otherwise.",next:"avfb-high-risk-lesion",urgency:"critical"},{label:"Bleeding controlled before arrival",description:"Risk stratify; do not dismiss spontaneous or recurrent bleeding.",next:"avfb-controlled-risk"}],summary:"Start with focal pressure. Escalate early for brisk, spontaneous, aneurysmal, infected, or recurrent access bleeding.",safetyLevel:"critical"},{id:"avfb-active-bleed",type:"info",module:1,title:"Active Hemorrhage",body:`[Pressure Technique](#/info/avfb-pressure-tool)

Control and resuscitation happen simultaneously.

Hemorrhage control:
1. One gloved finger or thumb directly over the bleeding hole; use folded gauze, hemostatic gauze, or a hard focal pressure device if available.
2. Hold uninterrupted pressure for 10-20 min. Do not repeatedly peek.
3. Elevate arm if feasible.
4. Avoid bulky circumferential wraps that hide ongoing bleeding or occlude the entire access.
5. If pressure fails or cannot be maintained during transfer/resuscitation -> [tourniquet/BP cuff bridge](#/node/avfb-tourniquet).

Resuscitation:
- Large-bore IV/IO away from access arm
- CBC, BMP/K, PT/INR, aPTT, fibrinogen, type/cross
- MTP if shock or ongoing major hemorrhage
- Assess anticoagulants/antiplatelets and last dialysis heparin
- Call vascular surgery/IR/nephrology now`,citation:[1,2,3,4],next:"avfb-pressure-response",summary:"Focal pressure over the exact hole; resuscitate and call vascular/IR early.",safetyLevel:"critical"},{id:"avfb-pressure-response",type:"question",module:2,title:"Response to Focal Pressure",body:"After uninterrupted focal pressure for 10-20 minutes, what is the status?",options:[{label:"Bleeding controlled, stable, simple needle site",description:"Observe, check thrill, decide safe disposition.",next:"avfb-controlled-risk"},{label:"Persistent bleeding from puncture site",description:"Add topical/local hemostasis; consider superficial suture only if localized.",next:"avfb-local-hemostasis",urgency:"urgent"},{label:"Bleeding uncontrolled or patient unstable",description:"Tourniquet/BP cuff bridge and emergent vascular control.",next:"avfb-tourniquet",urgency:"critical"},{label:"Aneurysm, ulcer, scab, infection, exposed graft",description:"High-risk lesion; do not discharge after temporary hemostasis.",next:"avfb-high-risk-lesion",urgency:"critical"}],citation:[1,2,3],summary:"Controlled simple puncture bleeding can be observed; uncontrolled or high-risk lesion needs vascular control."},{id:"avfb-puncture-ooze",type:"info",module:2,title:"Needle-Site Oozing",body:`For typical post-dialysis needle-site bleeding:
- Direct focal pressure over the hole for 10-20 min
- Confirm no expanding hematoma
- Review dialysis heparin exposure and anticoagulants
- Check platelet count/coags if prolonged, recurrent, or unexpected
- After hemostasis: confirm thrill/bruit and distal perfusion

Do not place a tight circumferential wrap and send the patient out without reassessment. Prolonged post-dialysis bleeding may signal stenosis, anticoagulation excess, or aneurysm/pseudoaneurysm risk.`,citation:[1,2,3],next:"avfb-pressure-response",summary:"Needle-site oozing gets focused pressure, reassessment, and evaluation for recurrent/prolonged bleeding drivers."},{id:"avfb-local-hemostasis",type:"info",module:2,title:"Local Hemostatic Adjuncts",body:`[Drug / Hemostasis Adjuncts](#/info/avfb-drugs-tool)

If focal pressure slows but does not stop a localized puncture-site bleed:
- Add hemostatic dressing if available: chitosan, kaolin, oxidized cellulose, gelatin/thrombin, or equivalent local protocol product
- Consider topical [Tranexamic Acid](#/drug/tranexamic-acid/topical access bleeding): 500-1000 mg on gauze/pledget held with focal pressure for 10-20 min
- If the source is a single superficial needle hole and vascular help is not immediately available, consider superficial figure-of-eight or purse-string suture around the skin puncture only
- Avoid deep bites into the fistula/graft; confirm thrill/bruit and distal perfusion after any suture/compression

If bleeding is from aneurysm, ulcerated skin, pseudoaneurysm, infection, or exposed graft, do not attempt definitive bedside closure; temporize and obtain vascular control.`,citation:[1,2,4,5,6],next:"avfb-vascular-call",summary:"Use topical/hemostatic adjuncts for localized puncture bleeding; high-risk structural lesions need vascular repair."},{id:"avfb-tourniquet",type:"info",module:2,title:"Tourniquet / BP Cuff Bridge",body:`[Tourniquet Criteria](#/info/avfb-tourniquet-tool)

Tourniquet is not first-line for routine oozing. Use it when bleeding is life-threatening and focal pressure is failing or cannot be maintained.

Indications:
- Brisk hemorrhage with shock or impending shock
- Spurting/pulsatile bleeding not immediately controlled by direct focal pressure
- Bleeding cannot be controlled during transfer, procedure setup, or resuscitation
- Need to free hands for airway/vascular access/MTP while vascular control is mobilized

Technique principles:
- Place proximal enough to stop inflow if using a commercial tourniquet
- BP cuff option: inflate above systolic pressure and titrate to hemostasis
- Document application time
- Reassess every few minutes; transition back to focal pressure/vascular control as soon as feasible
- Confirm distal perfusion and access thrill when loosened/removed if bleeding remains controlled

Priority is survival. Access thrombosis and limb ischemia are real risks, but uncontrolled access hemorrhage can be fatal within minutes.`,citation:[3,5,6],next:"avfb-vascular-call",summary:"Tourniquet/BP cuff is a bridge for life-threatening uncontrolled access hemorrhage.",safetyLevel:"critical"},{id:"avfb-high-risk-lesion",type:"info",module:3,title:"High-Risk Access Lesion",body:`These findings are not simple puncture bleeding:
- Spontaneous bleeding between dialysis sessions
- Scab over the access, especially recurrent or enlarging
- Ulcerated, necrotic, shiny, depigmented, or non-pinchable skin over aneurysm/pseudoaneurysm
- Rapidly expanding aneurysm/pseudoaneurysm
- Exposed graft material
- Infection: erythema, warmth, drainage, fever, tunnel tenderness
- Recurrent prolonged bleeding after dialysis

Management:
- Maintain focal pressure/hemostasis
- Vascular surgery or interventional radiology urgently
- Duplex or fistulogram if stable and it will not delay definitive control
- Avoid cannulation through aneurysm/ulcer/stent-graft segment
- Admit/transfer if no immediate access specialist capability

Temporary hemostasis is not definitive treatment for an access at risk of rupture.`,citation:[1,2,3],next:"avfb-vascular-call",summary:"Scab, ulcer, necrosis, infection, pseudoaneurysm, or spontaneous bleeding requires urgent access evaluation.",safetyLevel:"critical"},{id:"avfb-drug-reversal",type:"info",module:3,title:"Drug Adjuncts / Reversal",body:`Drugs are adjuncts after mechanical control is underway.

Local / hemostatic:
- [Tranexamic Acid](#/drug/tranexamic-acid/topical access bleeding) topical 500-1000 mg on gauze with pressure 10-20 min for localized bleeding
- IV TXA 1 g over 10 min only for major hemorrhage after weighing thrombosis/seizure risk and renal failure dosing concerns

Uremic platelet dysfunction / antiplatelets:
- [Desmopressin](#/drug/desmopressin/uremic bleeding) 0.3-0.4 mcg/kg IV over 20-30 min; one-time dose preferred
- Restrict free water and monitor sodium

Recent dialysis heparin or UFH:
- Stop heparin
- [Protamine](#/drug/protamine/heparin reversal) 1 mg per 100 units UFH received in prior 2-3 hr; max 50 mg; give slowly

Oral anticoagulants:
- Warfarin life-threatening bleed: [4F-PCC](#/drug/pcc-4factor/warfarin reversal) + [Vitamin K](#/drug/vitamin-k/warfarin reversal)
- Dabigatran: [Idarucizumab](#/drug/idarucizumab/dabigatran reversal); dialysis can remove dabigatran if needed
- Xa inhibitors: 4F-PCC per local protocol (andexanet alfa is no longer marketed in the US)`,citation:[4,7,8],next:"avfb-vascular-call",summary:"TXA, DDAVP, protamine, and anticoagulant reversal are adjuncts after mechanical bleeding control starts.",safetyLevel:"critical"},{id:"avfb-vascular-call",type:"question",module:3,title:"Definitive Access Plan",body:"Does this patient need urgent vascular surgery or interventional radiology?",options:[{label:"Uncontrolled bleeding, tourniquet, shock, transfusion",description:"Emergent vascular control; transfer if needed.",next:"avfb-emergent-vascular",urgency:"critical"},{label:"Aneurysm/pseudoaneurysm, skin erosion, scab, exposed graft, infection",description:"Urgent access repair/revision evaluation.",next:"avfb-urgent-vascular",urgency:"critical"},{label:"Simple puncture bleed controlled and low risk",description:"Observe, check access, arrange dialysis unit follow-up.",next:"avfb-dispo"}],citation:[1,2,3],summary:"Uncontrolled bleeding or high-risk access morphology needs urgent vascular/IR involvement."},{id:"avfb-emergent-vascular",type:"result",module:4,title:"Emergent Vascular Control",body:`Indications:
- Ongoing bleeding despite focal pressure/topical adjuncts
- Tourniquet/BP cuff required
- Hemodynamic instability, syncope, shock index elevation, transfusion/MTP
- Expanding hematoma or compartment concern
- Exposed graft, infected graft, pseudoaneurysm rupture

Actions:
- Continue focal pressure or tourniquet bridge
- Activate MTP as needed
- Reverse relevant anticoagulants without delaying source control
- Vascular surgery/IR for repair, revision, ligation, covered stent bridge, or operative control based on local expertise
- If local capability absent, transfer with pressure/tourniquet plan and blood availability`,recommendation:"Emergent vascular/IR source control. Do not discharge after temporary hemostasis.",confidence:"recommended",citation:[1,2,3,7],summary:"Tourniquet, shock, transfusion, rupture, or exposed/infected graft requires emergent vascular control.",safetyLevel:"critical"},{id:"avfb-urgent-vascular",type:"result",module:4,title:"Urgent Access Evaluation",body:`High-risk access lesions need urgent specialty evaluation even if bleeding stops.

Examples:
- Scab or ulcer over access
- Necrotic/shiny/non-pinchable skin over aneurysm/pseudoaneurysm
- Recurrent spontaneous bleeding
- Recurrent prolonged bleeding after dialysis
- Infection or drainage near access
- Large, symptomatic, or rapidly expanding aneurysm/pseudoaneurysm

Plan:
- Vascular surgery/IR/nephrology consult before discharge
- Avoid cannulation over lesion
- Consider duplex/fistulogram if stable
- Admit or transfer if urgent access evaluation cannot occur safely as outpatient
- Communicate dialysis access restrictions directly to dialysis unit`,recommendation:"Temporary hemostasis is not enough; arrange urgent access evaluation and avoid cannulation over the lesion.",confidence:"recommended",citation:[1,2,3],summary:"High-risk access lesions need urgent access specialist follow-up or admission/transfer.",safetyLevel:"critical"},{id:"avfb-controlled-risk",type:"question",module:4,title:"Controlled Bleeding: Risk Check",body:`Before disposition, check:
- Vitals stable without recurrent bleeding
- Hemoglobin acceptable or stable for clinical context
- Thrill/bruit present after hemostasis
- Distal perfusion and neuro exam intact
- No aneurysm, pseudoaneurysm, ulcer, scab, skin necrosis, infection, exposed graft, or expanding hematoma
- No supratherapeutic anticoagulation or recent high-dose heparin issue requiring monitoring
- Dialysis unit/nephrology follow-up is reachable

If any high-risk feature is present, do not treat as simple needle-site bleeding.`,citation:[1,2,3],options:[{label:"All low-risk criteria met",description:"Discharge with strict return precautions and dialysis follow-up.",next:"avfb-dispo"},{label:"Any high-risk feature",description:"Urgent specialty evaluation or admission/transfer.",next:"avfb-urgent-vascular",urgency:"urgent"}],summary:"Low-risk discharge requires controlled simple puncture bleeding, stable patient, intact access, and no lesion/infection/rebleed risk."},{id:"avfb-dispo",type:"result",module:4,title:"Disposition",body:`Discharge may be reasonable only when all are true:
- Simple needle-site bleeding, fully controlled after observation
- Stable vitals and no recurrent bleeding
- No high-risk access lesion or infection
- Thrill/bruit and distal perfusion intact
- No need for transfusion, tourniquet, reversal, or suture for structural lesion
- Dialysis unit/nephrology follow-up arranged; access site restrictions communicated

Return immediately for recurrent bleeding, expanding swelling, loss of thrill, hand ischemia symptoms, fever/drainage, syncope, or bleeding through dressing.

Admit/transfer for spontaneous bleeding, recurrent/prolonged bleeding, high-risk skin/aneurysm/graft findings, anticoagulation complications, anemia/shock, tourniquet use, transfusion, or inability to obtain urgent access follow-up.`,recommendation:"Discharge only truly low-risk simple puncture bleeds; high-risk lesions require urgent access evaluation.",confidence:"recommended",citation:[1,2,3],summary:"Disposition depends on access morphology, recurrence risk, anticoagulation, hemodynamics, and follow-up reliability."}],n=["Triage","Hemostasis","Adjuncts","Disposition"],i=[{num:1,text:"Lok CE, Huber TS, Lee T, et al. KDOQI Clinical Practice Guideline for Vascular Access: 2019 Update. Am J Kidney Dis. 2020;75(4 Suppl 2):S1-S164."},{num:2,text:"National Kidney Foundation KDOQI Vascular Access Implementation Tool 17. AV Access Aneurysm and Pseudoaneurysm Management. Accessed 2026."},{num:3,text:"Kidney Care UK. Controlling bleeds from a fistula or graft. Accessed 2026."},{num:4,text:"Eberle ML, Schechter-Perkins EM, Altawil Z. Topical tranexamic acid (TXA) for the management of a bleeding arteriovenous fistula. Am J Emerg Med. 2020;38(2):407.e5-407.e6. doi:10.1016/j.ajem.2019.158441."},{num:5,text:"Lai Q, Zhang H, Chen B, et al. A simple tourniquet technique for bleeding control after percutaneous hemodialysis fistula and graft interventions. BMC Nephrol. 2020;21:112. doi:10.1186/s12882-020-01784-y."},{num:6,text:"A simple technique to control a bleeding arteriovenous fistula. Ann R Coll Surg Engl. 2007;89(5):W12-W13."},{num:7,text:"EMCrit/IBCC. Anticoagulant reversal: protamine, DDAVP, TXA, PCC, DOAC reversal. Accessed 2026."},{num:8,text:"Desborough MJ, Oakland KA, Landoni G, et al. Desmopressin for treatment of platelet dysfunction and reversal of antiplatelet agents: systematic review and meta-analysis. J Thromb Haemost. 2017;15(2):263-272."},{num:9,text:"Evaluating the Emergency Management of Arteriovenous Fistula and Graft Bleeds. Ann Vasc Surg. 2025. doi:10.1016/j.avsg.2025.06.xxx. (>1/3 of ED AV access bleeds are life-threatening/high-risk requiring urgent operative intervention; up to 40% of fatal bleeds preceded by a herald bleed or infection; access salvage prioritized over tunneled-catheter conversion, which carries the poorest 1-yr outcomes.)"}],r=[{text:"Apply precise focal pressure directly over the bleeding access hole; do not rely on bulky wraps.",nodeId:"avfb-active-bleed"},{text:"Use tourniquet/BP cuff only as a life-saving bridge when hemorrhage is uncontrolled or pressure cannot be maintained.",nodeId:"avfb-tourniquet"},{text:"Do not discharge spontaneous bleeding, scab, ulcer, necrotic skin, infection, exposed graft, or aneurysm/pseudoaneurysm without urgent access evaluation.",nodeId:"avfb-high-risk-lesion"},{text:"Resuscitate and reverse anticoagulation adjunctively, but do not delay mechanical source control.",nodeId:"avfb-drug-reversal"},{text:"After hemostasis, confirm thrill/bruit and distal perfusion before disposition.",nodeId:"avfb-controlled-risk"}],a=e.length;export{a as BLEEDING_AV_FISTULA_NODE_COUNT,e as BLEEDING_AV_FISTULA_NODES,n as BLEEDING_AV_FISTULA_MODULE_LABELS,r as BLEEDING_AV_FISTULA_CRITICAL_ACTIONS,i as BLEEDING_AV_FISTULA_CITATIONS};
