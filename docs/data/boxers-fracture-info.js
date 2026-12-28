// A copy of the consult's reference list (a test holds them equal). Importing the tree here would
// split it into its own download for every consult.
const references = [
    {
        num: 1,
        text: 'Merck • Metacarpal neck fractures https://www.merckmanuals.com/professional/injuries-poisoning/fractures/metacarpal-neck-fractures'
    },
    {
        num: 2,
        text: 'BSSH • Human and animal bites https://www.bssh.ac.uk/_userfiles/pages/files/professionals/Trauma%20standards/8%20Bites.pdf'
    },
    {
        num: 3,
        text: 'NICE NG184 • Bite antibiotics https://www.nice.org.uk/guidance/ng184/chapter/Recommendations'
    },
    {
        num: 4,
        text: 'Padegimas et al. • Imaging and operative indications https://pmc.ncbi.nlm.nih.gov/articles/PMC5078834/'
    },
    {
        num: 5,
        text: 'StatPearls • Fifth metacarpal fracture, reduction and follow-up https://www.ncbi.nlm.nih.gov/books/NBK470428/'
    },
    {
        num: 6,
        text: 'Martínez-Catalán et al. • Randomized trial, 2020 https://pubmed.ncbi.nlm.nih.gov/32718787/'
    },
    {
        num: 7,
        text: 'van Aaken et al. • Multicenter randomized trial https://pubmed.ncbi.nlm.nih.gov/26559192/'
    },
    {
        num: 8,
        text: 'Merck • Buddy taping technique https://www.merckmanuals.com/professional/injuries-poisoning/how-to-splint-or-immobilize-an-upper-limb/how-to-buddy-tape-fingers'
    },
    {
        num: 9,
        text: 'Merck • Ulnar gutter technique https://www.merckmanuals.com/professional/injuries-poisoning/how-to-splint-or-immobilize-an-upper-limb/how-to-apply-an-ulnar-gutter-splint'
    },
    {
        num: 10,
        text: 'DBTH NHS • Healing and exercises https://www.dbth.nhs.uk/wp-content/uploads/2023/08/WPR45650-Neck-of-5th-metacarpal.pdf'
    },
    {
        num: 11,
        text: 'Sussex NHS • Early motion and advice https://www.uhsussex.nhs.uk/resources/neck-of-5th-metacarpal-fracture-2/'
    },
    {
        num: 12,
        text: 'Kaynak et al. • Splint comparison and figures 1 and 3, CC BY 4.0 https://doi.org/10.1186/s12891-019-2556-6'
    },
    {
        num: 13,
        text: 'Hellerhoff • Boxerfraktur, CC BY-SA 3.0 https://commons.wikimedia.org/wiki/File:Boxerfraktur.png'
    }
];
export const BOXER_INFO_PAGES = {
    "boxers-fracture-steps": {
        id: "boxers-fracture-steps",
        title: "Boxer’s Fracture • Steps",
        subtitle: "Adult fifth metacarpal neck",
        citations: references,
        sections: [
            { heading: "1. Exam", body: "Remove rings. Check color, temperature, refill and sensation now. New crossing of the little finger over or under the ring finger suggests malrotation. [1][4][5] [Rotation and tendons](#/node/boxer-rotation)" },
            { heading: "2. Films", body: "PA, oblique and true lateral hand films. Trace the metacarpal head, neck, shaft and base. [1][4][5] [Read the films](#/node/boxer-films)" },
            { heading: "3. Decide", body: "An angle alone neither mandates reduction nor guarantees safe discharge. [1][6][7] [Which pathway fits?](#/node/boxer-decide)" },
            { heading: "4. Reduce", body: "Flex the small-finger MCP and PIP to about 90°. Drive the head dorsally. Counter the apex. [4][5] [90–90 technique](#/node/boxer-jahss)" },
            { heading: "5. Splint", body: "Hold the MCP joints flexed as the slab sets. Obtain post-reduction films. [5][9] [Ulnar gutter](#/node/boxer-splint)" },
            { heading: "6. Follow-up", body: "Arrange hand review within a week for a reduced fracture with repeat radiographs to detect drift. [5][10][11] [Follow-up and motion](#/node/boxer-follow)" },
            { heading: "Image credits", body: "• **Fracture radiograph:** Boxerfraktur, Hellerhoff, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Boxerfraktur.png), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), unchanged.\n• **Measurement and ulnar gutter figures:** Kaynak et al., Figs. 3 and 1, [BMC Musculoskeletal Disorders](https://doi.org/10.1186/s12891-019-2556-6), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), unchanged." },
        ],
    },
    "boxers-fracture-stop": {
        id: "boxers-fracture-stop",
        title: "Boxer’s Fracture • Do NOT",
        subtitle: "Critical pitfalls to avoid",
        citations: references,
        sections: [
            { heading: "🛑 Do NOT force a fist", body: "Swelling can mimic overlap. Never force a fist. [1][4][5] [Rotation exam](#/node/boxer-rotation)" },
            { heading: "🛑 Do NOT probe blindly or close a bite wound primarily", body: "Avoid blind probing or primary closure. [2][3] [Fight bite](#/node/boxer-bite)" },
            { heading: "🛑 Do NOT rely on oral prophylaxis alone for a deep fight bite", body: "Simple oral prophylaxis alone is inadequate for suspected deep involvement. [2][3] [Fight bite](#/node/boxer-bite)" },
            { heading: "🛑 Do NOT let a normal film clear the joint", body: "A normal film cannot exclude joint penetration. [2][3] [Fight bite](#/node/boxer-bite)" },
            { heading: "🛑 Do NOT pull on the fingertip or hyperextend the MCP", body: "With broad contact on the flexed PIP, press along the long axis of the proximal phalanx toward the MCP. [4][5] [90–90 technique](#/node/boxer-jahss)" },
            { heading: "🛑 Do NOT repeat forceful attempts", body: "Persistent crossing, instability or a blocked reduction needs hand surgery. [4][5] [Stop and reassess](#/node/boxer-stop)" },
            { heading: "🛑 Do NOT clear malrotation on a straight film", body: "A straight film cannot clear clinical malrotation. [1][4][5] [Stop and reassess](#/node/boxer-stop)" },
            { heading: "🛑 Do NOT splint in a clenched fist", body: "Assess stability as the finger comes out of the maneuver. [4][5] [90–90 technique](#/node/boxer-jahss)" },
            { heading: "🛑 Do NOT assume a numb finger is simply the block", body: "Compare color, warmth, refill and sensation with baseline. [9][12] [Build the gutter](#/node/boxer-build)" },
            { heading: "🛑 Do NOT discharge with unresolved findings", body: "Pain with passive stretch or tense swelling can signal compartment syndrome even with a pulse. [5][9] [Splint complications](#/node/boxer-danger)" },
        ],
    },
};
