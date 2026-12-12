export const RAPID_AUB = {
    "treeId": "aub",
    "variants": [
        {
            "id": "shock",
            "label": "Hemorrhage",
            "tiles": [
                {
                    "id": "blood",
                    "layout": "steps",
                    "action": "Activate MTP",
                    "figure": "OB/GYN + anesthesia + OR",
                    "condition": "Emergency RBCs now · adult shock",
                    "nodeIds": [
                        "aub-rapid-blood"
                    ],
                    "lines": [
                        {
                            "nodeId": "aub-rapid-blood",
                            "text": "Activate massive transfusion and OR. Give emergency RBCs now. Call OB/GYN and anesthesia to bedside. Start transfer if unavailable."
                        },
                        {
                            "nodeId": "aub-rapid-blood",
                            "text": "Support airway and oxygenation. Two large IVs or IO. Give warmed emergency-release RBCs now, then balanced products per MTP. Do not wait for Hb."
                        },
                        {
                            "nodeId": "aub-rapid-blood",
                            "text": "Send type/cross, CBC, PT/INR, aPTT, fibrinogen, ionized calcium, lactate and stat hCG if pregnancy possible. Repeat during active loss."
                        },
                        {
                            "nodeId": "aub-rapid-blood",
                            "text": "Quantify ongoing loss. Recheck perfusion, temperature and calcium after each pack. Correct hypocalcemia per MTP. Alert IR and blood bank early."
                        },
                        {
                            "nodeId": "aub-rapid-blood",
                            "text": "Persistent shock or escalating blood needs → operative control now. Do not wait for imaging, reversal, balloon response or IR availability."
                        }
                    ]
                },
                {
                    "id": "source",
                    "layout": "steps",
                    "action": "Localize source",
                    "figure": "Pregnant or postpartum?",
                    "condition": "Exclude ectopic · no blind exam",
                    "nodeIds": [
                        "aub-rapid-source"
                    ],
                    "lines": [
                        {
                            "nodeId": "aub-rapid-source",
                            "text": "Check recent birth, miscarriage or procedure. Bedside US for free fluid, pregnancy location and uterine contents while blood runs."
                        },
                        {
                            "nodeId": "aub-rapid-source",
                            "text": "Early pregnancy or unknown location with shock → presume ruptured ectopic until excluded. Emergency laparoscopy or laparotomy even with scant vaginal loss."
                        },
                        {
                            "nodeId": "aub-rapid-source",
                            "text": "Later pregnancy → left uterine displacement for a large uterus, OB, neonatal team and urgent delivery assessment. No digital exam until previa excluded."
                        },
                        {
                            "nodeId": "aub-rapid-source",
                            "text": "Painful rigid uterus → consider abruption and DIC even with little visible blood. A normal ultrasound cannot exclude abruption."
                        },
                        {
                            "nodeId": "aub-rapid-source",
                            "text": "Loss or abortion with retained tissue → urgent suction evacuation by trained team. Suspected perforation → surgery. Sepsis → IV broad-spectrum antibiotics now."
                        },
                        {
                            "nodeId": "aub-rapid-source",
                            "text": "Nonpregnant → suction and speculum to distinguish vaginal injury, cervical mass and bleeding through the os. Apply direct pressure to a visible source."
                        },
                        {
                            "nodeId": "aub-rapid-source",
                            "text": "Postmenopausal bleeding → no empiric estrogen. Urgent GYN for exam under anesthesia, hemostasis and tissue diagnosis. Engage GYN oncology for a mass."
                        }
                    ]
                },
                {
                    "id": "pressure",
                    "layout": "steps",
                    "action": "Apply pressure",
                    "figure": "Pack vs uterine Foley",
                    "condition": "Nonpregnant · match device to source",
                    "nodeIds": [
                        "aub-rapid-pressure"
                    ],
                    "lines": [
                        {
                            "nodeId": "aub-rapid-pressure",
                            "text": "Vaginal tear → direct pressure and repair under visualization. Deep or expanding injury → OR. Friable tumor → avoid blind clamps or sutures."
                        },
                        {
                            "nodeId": "aub-rapid-pressure",
                            "text": "Vaginal or cervical bleeding → under vision pack continuous gauze firmly against the source. Consider TXA-soaked gauze per local protocol only."
                        },
                        {
                            "nodeId": "aub-rapid-pressure",
                            "text": "Topical TXA is off-label with limited evidence and no standard vaginal dose. Do not blindly pack the uterus. Place a urinary Foley for drainage."
                        },
                        {
                            "nodeId": "aub-rapid-pressure",
                            "text": "Count packs, leave a retrieval tail, record time and removal owner. Monitor for concealed loss. Persistent bleeding → immediate OR or arterial embolization."
                        },
                        {
                            "nodeId": "aub-rapid-pressure",
                            "text": "Refractory nonpregnant uterine bleeding through the os → GYN-guided intrauterine Foley as a bridge only. Limited case evidence."
                        },
                        {
                            "nodeId": "aub-rapid-pressure",
                            "text": "Exclude pregnancy, infection, perforation and distorted cavity. Trained operator under US guidance may pass a 30 mL balloon Foley through the cervix."
                        },
                        {
                            "nodeId": "aub-rapid-pressure",
                            "text": "Confirm intrauterine position, fill incrementally within rated volume to effect. Stop for resistance or pain. Monitor drainage and shock. GYN directs removal."
                        },
                        {
                            "nodeId": "aub-rapid-pressure",
                            "text": "GYN may perform hysteroscopy with D&C for intracavitary pathology. Suspected AVM → avoid curettage, call IR. Refractory loss → embolization or hysterectomy."
                        }
                    ]
                },
                {
                    "id": "aub",
                    "layout": "steps",
                    "action": "Screen before Rx",
                    "figure": "No empiric estrogen",
                    "condition": "Exclude pregnancy and menopause",
                    "nodeIds": [
                        "aub-rapid-aub"
                    ],
                    "lines": [
                        {
                            "nodeId": "aub-rapid-aub",
                            "text": "No empiric estrogen for postmenopausal or unexplained bleeding. Exclude pregnancy and recent delivery. Source control continues."
                        },
                        {
                            "nodeId": "aub-rapid-aub",
                            "text": "Before estrogen exclude organic disease, estrogen-sensitive cancer, liver disease and thrombophilia."
                        },
                        {
                            "nodeId": "aub-rapid-aub",
                            "text": "Avoid estrogen with current or prior VTE, stroke or MI. Screen for severe HTN, migraine with aura, smoking at age ≥35 and drug allergy."
                        },
                        {
                            "nodeId": "aub-rapid-aub",
                            "text": "Eligible hormonal AUB only → GYN may give conjugated estrogens 25 mg IV slowly. Label allows repeat in 6–12 h if needed. Plan progestin after control."
                        },
                        {
                            "nodeId": "aub-rapid-aub",
                            "text": "Selected nonpregnant AUB only, off-label TXA 10 mg/kg IV every 8 h (max 600 mg/dose, rate ≤100 mg/min) per MSF dosing. Check renal and clot risk."
                        },
                        {
                            "nodeId": "aub-rapid-aub",
                            "text": "Avoid TXA with active intravascular clotting, SAH or allergy. Never neuraxial. Avoid with estrogen. Oral TXA plus combined contraception is contraindicated."
                        },
                        {
                            "nodeId": "aub-rapid-aub",
                            "text": "Stable only → oral medroxyprogesterone 20 mg three times daily for 7 days then 20 mg daily for 3 weeks if eligible. No oral regimen rescues shock."
                        },
                        {
                            "nodeId": "aub-rapid-aub",
                            "text": "No MPA for unexplained bleeding, pregnancy, VTE or arterial events (even prior), breast or hormone-dependent cancer, liver disease or allergy."
                        }
                    ]
                },
                {
                    "id": "reverse",
                    "layout": "steps",
                    "action": "Reverse in parallel",
                    "figure": "Check last dose",
                    "condition": "Adult doses · more in source",
                    "nodeIds": [
                        "aub-rapid-reverse"
                    ],
                    "lines": [
                        {
                            "nodeId": "aub-rapid-reverse",
                            "text": "Hold anticoagulant. Call pharmacy and hematology. Warfarin → vitamin K + PCC if eligible. Dabigatran → idarucizumab. Check time, dose and renal function."
                        },
                        {
                            "nodeId": "aub-rapid-reverse",
                            "text": "Warfarin → vitamin K 10 mg IV over 30 min plus 4F-PCC. INR 2 to <4, 4–6, >6 → 25, 35, 50 units/kg IV respectively, cap weight at 100 kg. Recheck INR."
                        },
                        {
                            "nodeId": "aub-rapid-reverse",
                            "text": "If PCC unavailable use plasma for warfarin. Avoid Kcentra in HIT, DIC or severe component allergy. PCC carries thrombosis risk. Do not stack reversal agents."
                        },
                        {
                            "nodeId": "aub-rapid-reverse",
                            "text": "Active apixaban, rivaroxaban or edoxaban → 4F-PCC per protocol (UW example 2,000 units IV off-label). Andexxa sales ended in the US in 2025."
                        },
                        {
                            "nodeId": "aub-rapid-reverse",
                            "text": "Dabigatran → idarucizumab 5 g IV as two consecutive 2.5 g doses. Monitor rebound. If unavailable discuss dialysis or PCC with hematology."
                        },
                        {
                            "nodeId": "aub-rapid-reverse",
                            "text": "UFH → protamine 1 mg per 100 units just given, reduce for elapsed time. For either heparin give slowly IV, max 50 mg over 10 min. Watch for anaphylaxis."
                        },
                        {
                            "nodeId": "aub-rapid-reverse",
                            "text": "Enoxaparin <8 h → protamine 1 mg per mg, 8–12 h → 0.5 mg per mg. Dalteparin use same ratios per 100 units. Partial reversal. Check renal delay."
                        },
                        {
                            "nodeId": "aub-rapid-reverse",
                            "text": "PPH fibrinogen <200 mg/dL → cryoprecipitate to ≥200. Active microvascular bleeding with platelets <50,000/μL → platelets. Treat DIC trigger now."
                        }
                    ]
                },
                {
                    "id": "birth",
                    "layout": "steps",
                    "action": "Postpartum only",
                    "figure": "TXA ≤3 h from birth",
                    "condition": "Tone · trauma · tissue · thrombin",
                    "nodeIds": [
                        "aub-rapid-birth"
                    ],
                    "lines": [
                        {
                            "nodeId": "aub-rapid-birth",
                            "text": "PPH → assess tone, trauma, tissue and clotting. TXA within 3 h of birth if eligible. Replace inversion before uterotonics. Rupture → OR."
                        },
                        {
                            "nodeId": "aub-rapid-birth",
                            "text": "Boggy uterus → empty bladder, massage and bimanual compression. Oxytocin 10 units IM or 20–40 units in 1 L IV infusion per protocol. No rapid IV push."
                        },
                        {
                            "nodeId": "aub-rapid-birth",
                            "text": "PPH within 3 h of birth → TXA 1 g IV over 10 min now unless contraindicated. Repeat 1 g once if still bleeding at 30 min or rebleeding within 24 h."
                        },
                        {
                            "nodeId": "aub-rapid-birth",
                            "text": "Avoid TXA with known thromboembolic event in pregnancy, active clotting, SAH or allergy. Never neuraxial. Check renal impairment."
                        },
                        {
                            "nodeId": "aub-rapid-birth",
                            "text": "Persistent atony → methylergonovine 0.2 mg IM unless HTN or preeclampsia, or carboprost 250 mcg IM every 15–90 min up to 8 doses. Avoid in asthma."
                        },
                        {
                            "nodeId": "aub-rapid-birth",
                            "text": "Avoid carboprost in active cardiac, pulmonary, renal or hepatic disease. Misoprostol 800 mcg sublingual once is an alternative if oxytocin fails or unavailable."
                        },
                        {
                            "nodeId": "aub-rapid-birth",
                            "text": "Repair tears, remove retained tissue with OB. Do not force a nonseparating placenta. Escalate to balloon, compression sutures, ligation or hysterectomy."
                        }
                    ]
                },
                {
                    "id": "bakri",
                    "layout": "steps",
                    "action": "Bakri balloon",
                    "figure": "Refractory atony",
                    "condition": "Postpartum only · OR backup required",
                    "nodeIds": [
                        "aub-rapid-bakri"
                    ],
                    "lines": [
                        {
                            "nodeId": "aub-rapid-bakri",
                            "text": "Use only with trained staff, blood, continuous monitoring and immediate surgery available. Exclude retained tissue, trauma and rupture first."
                        },
                        {
                            "nodeId": "aub-rapid-bakri",
                            "text": "Do not use in pregnancy, DIC, purulent genital infection, cervical cancer, untreated uterine anomaly or an operative site preventing tamponade."
                        },
                        {
                            "nodeId": "aub-rapid-bakri",
                            "text": "Arterial source requiring surgery or embolization, or hysterectomy indicated → bypass balloon. Continue compression while arranging definitive care."
                        },
                        {
                            "nodeId": "aub-rapid-bakri",
                            "text": "After delivery and cavity clearance, pass deflated balloon fully above internal os under guidance. Place urinary Foley. Confirm position by ultrasound."
                        },
                        {
                            "nodeId": "aub-rapid-bakri",
                            "text": "Fill with sterile saline to effect per device instructions, maximum 500 mL, never gas. Connect drainage port to collection bag and verify patency."
                        },
                        {
                            "nodeId": "aub-rapid-bakri",
                            "text": "Track output, fundal height, vitals and urine. Shock despite low drainage may mean concealed loss. Escalate immediately for failure. Remove within 24 h."
                        }
                    ]
                }
            ]
        }
    ]
};
