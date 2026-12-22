export const PEG_G_TUBE_CRITICAL_ACTIONS = [
    {
        text: "Stop tube use for suspected displacement, peritonitis or significant bleeding.",
        nodeId: "peg-urgent"
    },
    {
        text: "Never blindly cannulate an immature or uncertain tract.",
        nodeId: "peg-out"
    },
    {
        text: "Confirm position before use. Air auscultation alone is unreliable.",
        nodeId: "peg-replace"
    }
];
export const PEG_G_TUBE_MODULE_LABELS = [
    "Triage",
    "Access",
    "Problems",
    "Disposition"
];
export const PEG_G_TUBE_CITATIONS = [
    {
        num: 1,
        text: "ESGE enteral tubes guideline, Part 2 https://doi.org/10.1055/a-1331-8080"
    },
    {
        num: 2,
        text: "NSW ACI, accidental removal and tract maturity https://aci.health.nsw.gov.au/__data/assets/pdf_file/0006/273687/ACI-ECI-Immature-stoma-tract.pdf"
    },
    {
        num: 3,
        text: "NSW ACI, replacement and confirmation https://aci.health.nsw.gov.au/__data/assets/pdf_file/0005/273965/ACI-ECI-Confirmation-placement.pdf"
    },
    {
        num: 4,
        text: "PEG exchange and malposition https://pmc.ncbi.nlm.nih.gov/articles/PMC3547115/"
    },
    {
        num: 5,
        text: "NHS SPS, clearing enteral tube blockages https://sps.nhs.uk/articles/preventing-and-managing-enteral-feeding-tube-blockages/"
    },
    {
        num: 6,
        text: "Boeykens and Duysburgh, major complications https://pmc.ncbi.nlm.nih.gov/articles/PMC8098978/"
    },
    {
        num: 7,
        text: "Boeykens et al., minor complications https://pmc.ncbi.nlm.nih.gov/articles/PMC9297220/"
    }
];
export const PEG_G_TUBE_NODES = [
    {
        id: "peg-start",
        type: "question",
        module: 1,
        title: "PEG Tube / G-Tube · Adult",
        body: "**Hold feeds, medications and flushes** for suspected displacement, new pain with use, significant bleeding or an acute abdomen. Never test a questionable tract with a feed.\n\nWhat went wrong?",
        citation: [
            1,
            2,
            3,
            4
        ],
        options: [
            {
                label: "Unstable, peritonitic or bleeding",
                next: "peg-urgent",
                urgency: "urgent"
            },
            {
                label: "Tube out or partly displaced",
                next: "peg-out"
            },
            {
                label: "Tube will not flush",
                next: "peg-clog"
            },
            {
                label: "Leakage, pain, redness or bleeding",
                next: "peg-site"
            },
            {
                label: "Vomiting, distension or feed intolerance",
                next: "peg-vomit"
            },
            {
                label: "Identify the device",
                next: "peg-device"
            },
            {
                label: "Disposition and handoff",
                next: "peg-dispo"
            }
        ]
    },
    {
        id: "peg-urgent",
        type: "info",
        module: 1,
        title: "Emergency actions",
        body: "**Stop tube use. NPO. Resuscitate.** Assess airway and aspiration, monitor, establish IV access. Obtain CBC, chemistry, lactate, coagulation studies and type and screen as indicated. Review anticoagulants. Arrange alternate delivery of time-critical medications.\n\n\n**Guarding, sepsis, pain after replacement or feeds, suspected intraperitoneal leak:** call surgery now. Give IV fluids as indicated and broad IV enteric gram-negative and anaerobic coverage for suspected peritonitis. Involve GI or interventional radiology (IR). CT abdomen/pelvis if stable, with contrast strategy directed by radiology. Do not delay source control for imaging.\n\n\n**Major hemorrhage:** direct pressure for external bleeding, activate hemorrhage protocol as indicated and obtain urgent GI, IR or surgical control. Avoid blind removal. Shock or organ failure warrants ICU care.\n\n\n**Rapidly spreading pain, crepitus, bullae or toxicity:** emergency surgical evaluation and broad IV antibiotics for possible necrotizing infection.",
        citation: [
            1,
            4,
            6
        ],
        next: "peg-dispo"
    },
    {
        id: "peg-device",
        type: "info",
        module: 1,
        title: "Identify the device",
        body: "PEG describes endoscopic placement. A G-tube ends in the stomach. Check the procedure note, device label, original insertion date, last exchange, French size, usual external length, retention mechanism and balloon fill record. A low-profile button also needs a tract length.\n\nGJ and PEG-J devices have a jejunal extension. A J-tube enters small bowel. Do not apply a gastric exchange protocol to these devices. A balloon valve is never a feeding port.",
        citation: [
            2,
            3
        ],
        next: "peg-out"
    },
    {
        id: "peg-out",
        type: "info",
        module: 2,
        title: "Tube out · Act promptly",
        body: "Record the time out. An established tract can narrow within hours. Aim for replacement within two hours in a confirmed mature tract. Call the placing service now if delayed. Cover with clean gauze. Secure a partly displaced tube in place without advancing it.\n\nDo not select the favorable healing option if there is ascites, malnutrition, steroid-related delayed healing or any doubt about maturity.",
        citation: [
            1,
            2,
            3
        ],
        next: "peg-replace"
    },
    {
        id: "peg-replace",
        type: "info",
        module: 2,
        title: "Balloon G-tube replacement",
        body: "**Hold tube use until placement is confirmed.** Complete Tube Out before considering bedside insertion. New pain or clinical deterioration requires immediate reassessment.",
        citation: [
            1,
            2,
            3,
            4
        ],
        next: "peg-dispo"
    },
    {
        id: "peg-clog",
        type: "info",
        module: 3,
        title: "Blocked tube",
        body: "New pain, change in length, suspected migration or resistance at the stoma? Stop. Assess placement and buried bumper before attempting a flush.\n\n**Clear a simple lumen clog **\n\n• Pause feeding. Check clamps, kinks, caps, connectors and detachable extensions. Confirm the correct lumen, prescribed water allowance and established position.\n• For an adult with a confirmed gastric tube, draw **15–30 mL lukewarm water** into a **60 mL enteral syringe**. Use gentle alternating push and pull. Allow at least 30 minutes for the process. Stop for pain, leakage or resistance requiring force.\n• Do not use soda, acidic juice, hot water, high pressure or improvised wires. If unsuccessful, involve pharmacy or the tube service. Use bicarbonate or an off-label enzyme protocol only under local guidance. Enzymes may help feed protein clogs, not medication plugs.\n• If still blocked, arrange exchange. Use specialist care for GJ or J tubes. Protect hydration and essential medication delivery.\n\n**Prevent recurrence [5, 7]**\nFlush per feeding plan before and after feeds, before and after medicines, and between individual medications. Give each separately. Do not mix drugs into formula. Ask pharmacy about liquid formulations and jejunal suitability. Avoid crushing modified-release or enteric-coated products.",
        citation: [
            3,
            4,
            5,
            6,
            7
        ],
        next: "peg-dispo"
    },
    {
        id: "peg-site",
        type: "info",
        module: 3,
        title: "Stoma and tube complications",
        body: "New leakage with pain, systemic illness or a recent exchange can indicate a deep leak. Stop tube use and assess urgently.\n\n**Buried bumper or immobile PEG**\nPain with feeds, leakage, inability to infuse or a fixed internal bumper may signal pressure erosion. A patent lumen does not exclude it. Stop use. Do not force rotation, traction or advancement. Arrange urgent GI assessment and endoscopy. Escalate to surgery for peritonitis or abscess.\n\n**Leakage or skin breakdown**\nConfirm location and inspect for cracks, pressure, excess motion, balloon failure, infection, constipation or delayed emptying. Review balloon fill per device instructions only if safe. Protect skin with barrier film and absorbent dressing. Treat the cause. Avoid reflex upsizing, which enlarges the tract. Refer persistent leakage to GI and wound care.\n\n**Cellulitis, abscess or granulation tissue**\nSpreading erythema, warmth, tenderness or pus suggest infection. Treat cellulitis per local antimicrobial guidance. Assess for abscess and arrange drainage when indicated. Systemic illness requires urgent evaluation. Moist friable tissue with contact bleeding may be hypergranulation. Minimize friction and moisture. Refer for targeted treatment by trained staff.\n\n**Bleeding**\nGentle direct pressure for minor superficial oozing. Check anticoagulation and look for pressure injury. Persistent bleeding, hematemesis, melena or instability requires urgent evaluation.\n\n**Balloon will not deflate or tube is damaged**\nIdentify the retention mechanism and correct valve. Check the syringe connection and seek device-specific guidance. Never pull against a retained balloon or fixed bumper, rupture it by overinflation or cut an unidentified tube. Stop using a cracked device. Call GI or IR for controlled exchange.",
        citation: [
            4,
            6,
            7
        ],
        next: "peg-vomit"
    },
    {
        id: "peg-vomit",
        type: "info",
        module: 3,
        title: "Vomiting or feed intolerance",
        body: "Hold feeds. Protect the airway and evaluate for aspiration, ileus or obstruction. Compare the skin mark with baseline. Less external tubing can signal inward balloon migration into the pylorus or duodenum. More external tubing suggests outward displacement. Assess for pancreatitis if appropriate.\n\nFor GJ tubes, consider jejunal limb migration. Hold use and obtain specialist imaging. Avoid blind advancement or balloon manipulation.",
        citation: [
            4,
            6,
            7
        ],
        next: "peg-dispo"
    },
    {
        id: "peg-dispo",
        type: "result",
        module: 4,
        title: "Disposition and handoff",
        body: "**Admit or transfer** for suspected leak, peritonitis, significant bleeding, sepsis, severe pain, inability to verify position or inability to provide hydration, nutrition or critical medications safely. Obtain a definitive access plan from the placing service.\n\n**Consider discharge** only if clinically stable, position established, intended use tolerated without symptoms, device secure, supplies available and caregiver competent. Document device, size, fill, skin mark, confirmation method and use authorization. Arrange tube-team follow-up. Give immediate return precautions for dislodgement, pain, fever, vomiting, distension, bleeding, leakage or loss of function.",
        citation: [
            1,
            2,
            3,
            4
        ]
    }
];
