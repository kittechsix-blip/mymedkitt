// Expansion text is quoted from the breech consult nodes.
export const RAPID_BREECH_DELIVERY = {
    "treeId": "breech-delivery",
    "variants": [
        {
            "id": "breech-delivery",
            "label": "Breech delivery",
            "tiles": [
                {
                    "id": "call-help",
                    "layout": "steps",
                    "action": "Call for help",
                    "figure": "OB STAT",
                    "condition": "Confirm OR readiness",
                    "nodeIds": [
                        "breech-callhelp",
                        "breech-cord-check"
                    ],
                    "lines": [
                        {
                            "nodeId": "breech-callhelp",
                            "text": "OB STAT — need OR capability within minutes"
                        },
                        {
                            "nodeId": "breech-callhelp",
                            "text": "Pediatrics / NICU — neonate is at high risk for resuscitation"
                        },
                        {
                            "nodeId": "breech-callhelp",
                            "text": "Anesthesia — for possible emergent C-section"
                        },
                        {
                            "nodeId": "breech-cord-check",
                            "text": "Perform a sterile vaginal exam immediately to rule out cord prolapse."
                        }
                    ]
                },
                {
                    "id": "classify",
                    "layout": "steps",
                    "action": "Frank breech",
                    "figure": "Knees extended",
                    "condition": "Hips flexed",
                    "nodeIds": [
                        "breech-classify"
                    ],
                    "lines": [
                        {
                            "nodeId": "breech-classify",
                            "text": "Hips flexed, both knees extended"
                        },
                        {
                            "nodeId": "breech-classify",
                            "text": "Fetal feet up near face (\"pike position\")"
                        }
                    ]
                },
                {
                    "id": "body-spontaneous",
                    "layout": "steps",
                    "action": "Hands off",
                    "figure": "Maternal pushing",
                    "condition": "Keep the back anterior",
                    "nodeIds": [
                        "breech-body-spontaneous"
                    ],
                    "lines": [
                        {
                            "nodeId": "breech-body-spontaneous",
                            "text": "Buttocks crown and deliver — sacrum should be anterior (facing the mother's symphysis)"
                        },
                        {
                            "nodeId": "breech-body-spontaneous",
                            "text": "Body delivers to the umbilicus via maternal pushing"
                        }
                    ]
                },
                {
                    "id": "pinard",
                    "layout": "steps",
                    "action": "Pinard maneuver",
                    "figure": "Extended legs",
                    "condition": "Press behind the knee",
                    "nodeIds": [
                        "breech-pinard"
                    ],
                    "lines": [
                        {
                            "nodeId": "breech-pinard",
                            "text": "Introduce two fingers into the vagina alongside one extended fetal leg"
                        },
                        {
                            "nodeId": "breech-pinard",
                            "text": "Press behind the knee (popliteal fossa) — this causes reflex knee flexion"
                        },
                        {
                            "nodeId": "breech-pinard",
                            "text": "Sweep the foot laterally (abduct) and deliver the foot"
                        },
                        {
                            "nodeId": "breech-pinard",
                            "text": "Repeat on the contralateral leg"
                        }
                    ]
                },
                {
                    "id": "lovset",
                    "layout": "steps",
                    "action": "Løvset maneuver",
                    "figure": "Nuchal arms",
                    "condition": "Thumbs on sacrum, rotate 180°",
                    "nodeIds": [
                        "breech-lovset"
                    ],
                    "lines": [
                        {
                            "nodeId": "breech-lovset",
                            "text": "Two hands on fetal pelvis — thumbs on sacrum, fingers wrapped around the iliac crests. Never grip the abdomen."
                        },
                        {
                            "nodeId": "breech-lovset",
                            "text": "Back must remain anterior throughout (rotate the whole body, not just the shoulders)"
                        },
                        {
                            "nodeId": "breech-lovset",
                            "text": "This brings the previously-posterior arm anteriorly under the pubic arch."
                        },
                        {
                            "nodeId": "breech-lovset",
                            "text": "Two fingers along the humerus, sweep the arm across the face and chest downward."
                        }
                    ]
                },
                {
                    "id": "msv",
                    "layout": "steps",
                    "action": "Mauriceau-Smellie-Veit",
                    "figure": "Aftercoming head",
                    "condition": "Keep the head flexed",
                    "nodeIds": [
                        "breech-msv"
                    ],
                    "lines": [
                        {
                            "nodeId": "breech-msv",
                            "text": "Let the fetal body \"ride\" on the operator's dominant forearm (face-down, straddling the arm)"
                        },
                        {
                            "nodeId": "breech-msv",
                            "text": "Do NOT pull on the mandible — can dislocate the jaw"
                        }
                    ]
                },
                {
                    "id": "head-entrapment",
                    "layout": "steps",
                    "action": "Head entrapment",
                    "figure": "Escalate rapidly",
                    "condition": "True emergency",
                    "nodeIds": [
                        "breech-head-entrapment"
                    ],
                    "lines": [
                        {
                            "nodeId": "breech-head-entrapment",
                            "text": "IMMEDIATE RESCUE OPTIONS — escalate rapidly:"
                        }
                    ]
                }
            ]
        }
    ]
};
