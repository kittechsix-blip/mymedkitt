export const EPS_MODULE_LABELS = ['Steps', 'Patterns', 'Culprits', 'Rx', 'Mimics'];
export const EPS_CRITICAL_ACTIONS = [{ text: 'Stridor or voice change requires immediate airway assessment and support.', nodeId: 'eps-rx-dystonia' }, { text: 'Escalate systemic toxicity immediately.', nodeId: 'eps-urgent' }];
export const EPS_CITATIONS = [
    {
        num: 1,
        text: "Movement disorders by drug class • Duma & Fung https://australianprescriber.tg.org.au/articles/drug-induced-movement-disorders.html"
    },
    {
        num: 2,
        text: "Anticholinergic use & APA guidance • Vanegas-Arroyave et al. https://pmc.ncbi.nlm.nih.gov/articles/PMC10980662/"
    },
    {
        num: 3,
        text: "Dystonic reactions • StatPearls https://www.ncbi.nlm.nih.gov/books/NBK531466/"
    },
    {
        num: 4,
        text: "Acute dystonia treatment • Campbell https://australianprescriber.tg.org.au/articles/the-management-of-acute-dystonic-reactions.html"
    },
    {
        num: 5,
        text: "Diphenhydramine injection • DailyMed https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b39836d7-2d3a-4a0f-88dc-ca230c82d2a1"
    },
    {
        num: 6,
        text: "Akathisia assessment & treatment • Pringsheim et al. https://pmc.ncbi.nlm.nih.gov/articles/PMC6299189/"
    },
    {
        num: 7,
        text: "Akathisia network meta-analysis • Gerolymos et al. https://pubmed.ncbi.nlm.nih.gov/38451521/"
    },
    {
        num: 8,
        text: "Drug-induced parkinsonism • Shin & Chung https://pmc.ncbi.nlm.nih.gov/articles/PMC3325428/"
    },
    {
        num: 9,
        text: "Valbenazine prescribing information • DailyMed https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4c970164-cafb-421f-9eb5-c226ef0a3417"
    },
    {
        num: 10,
        text: "NMS vs serotonin toxicity • Medsafe https://www.medsafe.govt.nz/profs/PUArticles/Dec2012Neuroleptic.htm"
    },
    {
        num: 11,
        text: "Movement disorders secondary to drugs • Review https://pmc.ncbi.nlm.nih.gov/articles/PMC10453030/"
    },
    {
        num: 12,
        text: "Anaphylaxis • Australian Commission on Safety and Quality https://www.safetyandquality.gov.au/clinical-care-standards/acute-anaphylaxis"
    },
    {
        num: 13,
        text: "Benztropine IV administration • Galway University Hospitals https://www.medinfogalway.ie/ivguides/benzatropine-intravenous-adults"
    },
    {
        num: 14,
        text: "Propranolol tablets • DailyMed https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8cbac6dc-ef1d-6662-e053-2995a90af13f"
    },
    {
        num: 15,
        text: "Parkinsonism management • Feldman et al. https://pmc.ncbi.nlm.nih.gov/articles/PMC9789682/"
    },
    {
        num: 16,
        text: "Tardive syndrome management • Factor https://pmc.ncbi.nlm.nih.gov/articles/pmid/32720245/"
    },
    {
        num: 17,
        text: "Rabbit syndrome • Systematic review https://pmc.ncbi.nlm.nih.gov/articles/PMC11355986/"
    },
    {
        num: 18,
        text: "Catatonia • BAP guideline https://pmc.ncbi.nlm.nih.gov/articles/PMC10101189/"
    },
    {
        num: 19,
        text: "Lithium • DailyMed https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1c320bff-b4d5-42f2-b2b5-238564fe9589"
    },
    {
        num: 20,
        text: "Risperidone • DailyMed https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=24a02cd6-667c-4e03-8055-aaa094567864"
    },
    {
        num: 21,
        text: "Divalproex • DailyMed https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5e321145-01bd-2bb0-e063-6394a90aa077"
    },
    {
        num: 22,
        text: "Akinetic crisis • German Neurology Guideline https://pmc.ncbi.nlm.nih.gov/articles/PMC11447035/"
    },
    {
        num: 23,
        text: "Mirtazapine • DailyMed https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=222dfdde-6979-4b18-a7eb-ff1ad0a437c1"
    },
    {
        num: 24,
        text: "Mirtazapine trial • Poyurovsky et al. https://pubmed.ncbi.nlm.nih.gov/16497273/"
    },
    {
        num: 25,
        text: "Barnes Akathisia Rating Scale https://www.cambridge.org/core/books/abs/akathisia-and-restless-legs/barnes-1989-akathisia-rating-scale/C5D46739746BAD982B0BA5B513C487AC"
    },
    {
        num: 26,
        text: "TD monitoring • APA guidance https://www.guidelinecentral.com/guideline/307794/pocket-guide/1062063/"
    },
    {
        num: 27,
        text: "Benztropine injection • DailyMed https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=accd7e33-ca6e-46e6-a2ae-20b9bcd8fb89"
    }
];
export const EPS_NODES = [
    {
        id: "eps-start",
        type: "question",
        module: 1,
        title: "Extrapyramidal Symptoms (EPS) · Adult",
        body: "**Stridor, voice change or trouble swallowing?**\n\nCall airway support now. Monitor, oxygenate and assist ventilation as needed. Treat suspected laryngeal dystonia immediately while preparing for intubation. If anaphylaxis is suspected, give IM epinephrine immediately.\n\n[Airway guide](#/tree/dystonic-reaction/node/adr-airway)",
        citation: [
            3,
            12
        ],
        options: [
            {
                label: "Airway risk · Dystonia rescue",
                next: "eps-rx-dystonia",
                urgency: "urgent"
            },
            {
                label: "Fever, confusion, rigidity or clonus",
                next: "eps-urgent",
                urgency: "urgent"
            },
            {
                label: "Acute dystonia · Painful twist, fixed gaze or jaw spasm",
                next: "eps-dystonia"
            },
            {
                label: "Akathisia · Inner urge to move, pacing or rocking",
                next: "eps-akathisia"
            },
            {
                label: "Drug-induced parkinsonism · Slow, smaller movements with rigidity",
                next: "eps-parkinsonism"
            },
            {
                label: "Tardive dyskinesia · Repetitive chewing, tongue or limb movements",
                next: "eps-tardive"
            },
            {
                label: "Mixed or unclear",
                next: "eps-mimics"
            },
            {
                label: "Focused evaluation & handoff",
                next: "eps-exam"
            },
            {
                label: "Onset & mechanism",
                next: "eps-patterns"
            },
            {
                label: "Medication exposures",
                next: "eps-culprits"
            },
            {
                label: "Treatment guide",
                next: "eps-rx"
            }
        ]
    },
    {
        id: "eps-urgent",
        type: "result",
        module: 1,
        title: "Systemic toxicity or withdrawal",
        body: "**Escalate now.**  Hold suspected offending dopamine blockers or serotonergic agents. If interrupted Parkinson therapy triggered the crisis, involve neurology urgently to restore dopaminergic treatment safely. Do not abruptly stop levodopa. Stabilize ABCs, check glucose and core temperature, monitor ECG, cool actively if hyperthermic and give IV fluids as indicated. Check CK, electrolytes, renal function and urine for myoglobin. Engage toxicology and critical care early. Do not wait for fever or CK elevation. Avoid anticholinergic rescue for suspected NMS.\n\n[NMS](#/tree/nms) · [Serotonin toxicity](#/tree/serotonin-syndrome)",
        citation: [
            1,
            2,
            10,
            22
        ]
    },
    {
        id: "eps-exam",
        type: "result",
        module: 1,
        title: "Focused evaluation & handoff",
        body: "Confirm baseline with family or staff. Record exact drug, route, last injection, dose changes, missed doses and symptom onset. Check vital signs, attention, cranial movements, tone, reflexes, clonus and gait. Check glucose and pursue targeted labs, ECG, drug levels or imaging for atypical features. Isolated classic acute dystonia is a clinical diagnosis. Document response, function, safety, return precautions and who will revise therapy.\n\n[Psych Triage](#/tree/psych-triage) · [Acute dystonia](#/tree/dystonic-reaction)",
        citation: [
            1,
            3
        ]
    },
    {
        id: "eps-patterns",
        type: "question",
        module: 2,
        title: "When did it start?",
        body: "Typical onset after starting or increasing a dopamine blocker. Timing overlaps. Dose reduction can reveal tardive movements or provoke withdrawal akathisia. Syndromes can coexist.",
        citation: [
            1,
            2,
            6,
            8
        ],
        options: [
            {
                label: "Acute dystonia · Painful twist, fixed gaze or jaw spasm",
                next: "eps-dystonia"
            },
            {
                label: "Akathisia · Inner urge to move, pacing or rocking",
                next: "eps-akathisia"
            },
            {
                label: "Drug-induced parkinsonism · Slow, smaller movements with rigidity",
                next: "eps-parkinsonism"
            },
            {
                label: "Tardive dyskinesia · Repetitive chewing, tongue or limb movements",
                next: "eps-tardive"
            },
            {
                label: "Mechanism of action",
                next: "eps-mechanism"
            }
        ]
    },
    {
        id: "eps-mechanism",
        type: "result",
        module: 2,
        title: "Why the same drug looks different",
        body: "**Why the same drug looks different** **Nigrostriatal D2 blockade**\n\n↓ Dopamine signaling shifts striatal balance toward acetylcholine and increases indirect pathway inhibition of movement. This helps explain slowing and rigidity. Abrupt disruption can produce patterned spasms.\n\n**Restlessness**\n\nDopamine, serotonin and adrenergic circuits may contribute. The biology is incomplete, which helps explain why one rescue strategy does not fit every syndrome.\n\n**Long-term exposure**\n\nReceptor hypersensitivity and maladaptive plasticity are proposed mechanisms of TD. Less blockade may reveal the movements. More blockade can temporarily hide them.",
        citation: [
            2,
            6,
            8,
            16
        ]
    },
    {
        id: "eps-rx",
        type: "question",
        module: 4,
        title: "Treatment by syndrome",
        body: "**Benztropine is not a universal EPS treatment.**  It can worsen classic tardive dyskinesia and is inappropriate in NMS. Check cognition, glaucoma risk, urinary retention and cumulative anticholinergic exposure.",
        citation: [
            2
        ],
        options: [
            {
                label: "Systemic toxicity",
                next: "eps-urgent",
                urgency: "urgent"
            },
            {
                label: "Acute dystonia",
                next: "eps-rx-dystonia"
            },
            {
                label: "Akathisia",
                next: "eps-rx-akathisia"
            },
            {
                label: "Drug-induced parkinsonism",
                next: "eps-rx-parkinsonism"
            },
            {
                label: "Tardive dyskinesia",
                next: "eps-rx-tardive"
            }
        ]
    },
    {
        id: "eps-dystonia",
        type: "question",
        module: 2,
        title: "Acute dystonia",
        body: "**Sustained or intermittent patterned contraction.**  Often hours to days after a first dose, escalation or stopping protective anticholinergic therapy. One dose of an antiemetic can suffice. Awareness usually remains intact.\n\n**Eyes**  · Oculogyric crisis causes conjugate, often upward deviation. **Lids**  · Blepharospasm forces closure.\n\n**Face and mouth**  · Grimacing, trismus, jaw opening or deviation, tongue protrusion or a swollen-tongue sensation. Assess for true edema.\n\n**Neck**  · Torticollis rotates, retrocollis extends, anterocollis flexes and laterocollis tilts.\n\n**Axial and limb**  · Back arching (opisthotonus), trunk torsion or patterned hand and foot postures. Focal affects one region, segmental affects adjacent regions, generalized involves the trunk and other regions.\n\n**Pharynx or larynx**  · Choking, dysphonia or stridor can precede obstruction. Activate airway care immediately.",
        citation: [
            3,
            4
        ],
        options: [
            {
                label: "Acute dystonia treatment",
                next: "eps-rx-dystonia"
            },
            {
                label: "Compare mimics",
                next: "eps-mimics"
            }
        ]
    },
    {
        id: "eps-rx-dystonia",
        type: "result",
        module: 4,
        title: "Acute dystonia · Treatment & disposition",
        body: "**Threatened airway?**  Activate airway support now. Do not wait for drug response to ventilate or intubate. Hold the trigger. Choose ONE adult rescue agent with monitoring.\n\n**Diphenhydramine 50 mg IV**\n\nOver at least 2 minutes (maximum 25 mg/min). If no IV access, 50 mg deep IM. Expect sedation. Central antimuscarinic activity relieves spasm.\n\n**OR benztropine 1–2 mg IM or slow IV**  over at least 3 minutes for IV administration. Follow local formulary. If there is no response to IV benztropine at 10 minutes, reassess airway and diagnosis. If still convincing, repeat the IV dose once per local protocol. Do not apply this interval to IM dosing or stack the two agents.\n\n**Recheck**  breathing, voice, swallowing, posture and alertness continuously during rescue. Expect meaningful improvement within minutes to 30 minutes. Persistent signs require urgent diagnostic review. Consider a monitored benzodiazepine with expert support for refractory spasm. Watch for hypoventilation.\n\n**Prevent recurrence**  once swallowing is safe. If appropriate after benztropine rescue, benztropine 1–2 mg PO twice daily for 2–3 days. Check anticholinergic burden, delirium, angle-closure risk, ileus and retention first. Avoid routine long-term prophylaxis.\n\n**Disposition**  · After respiratory symptoms or oxygen requirement, expert review recommends monitored observation for 12–24 hours after symptom resolution. Admit for recurrent, persistent or severe symptoms. Discharge uncomplicated cases only after sustained recovery with safe swallowing, reliable supervision and a medication plan. Document the reaction and return immediately for recurrence or any airway symptom.\n\n[Airway guide](#/tree/dystonic-reaction/node/adr-airway)",
        citation: [
            2,
            3,
            4,
            5,
            13,
            27
        ]
    },
    {
        id: "eps-akathisia",
        type: "question",
        module: 2,
        title: "Akathisia",
        body: "**Ask “What happens if you try to sit still?”**  Look for shifting weight, marching in place or crossing and uncrossing the legs. Movement may briefly ease internal torment. A patient may suppress movement during examination. Ask directly about self-harm, impulsivity and ability to remain safe.\n\n**Acute**  often follows initiation or rapid titration within hours to weeks. **Chronic**  persists beyond three months. **Withdrawal**  follows reduction or cessation. **Tardive**  is a variable term for late or persistent symptoms, sometimes emerging on dose reduction. **Pseudoakathisia**  describes objective movements without a reported urge. Check communication and consider tardive movements.\n\n**Barnes assessment**  · Observe seated and standing during neutral conversation for at least two minutes each when safe. Document objective activity, subjective awareness, distress and global severity. Repeat after intervention. Do not escalate an antipsychotic solely for pacing.",
        citation: [
            6,
            25
        ],
        options: [
            {
                label: "Akathisia treatment",
                next: "eps-rx-akathisia"
            },
            {
                label: "Compare mimics",
                next: "eps-mimics"
            }
        ]
    },
    {
        id: "eps-rx-akathisia",
        type: "result",
        module: 4,
        title: "Akathisia · Treatment & disposition",
        body: "**First protect the patient.**  Assess suicidal thoughts, intolerable distress and impulse control. Unsafe patients need observation and urgent psychiatric evaluation. Review dose increases and polypharmacy. With psychiatry, slow titration, reduce dose or switch to a lower-risk agent when feasible.\n\n**Propranolol**  · Off-label adjunct if symptoms persist. Start 10 mg PO twice daily if suitable. Check supine and standing BP and pulse before and during titration. Avoid asthma, hypotension, bradycardia, significant AV block or decompensated heart failure. Beta blockade may reduce adrenergic contributions. Allow about five days to assess benefit if tolerated.\n\n**If unsuitable**  · Psychiatry may consider mirtazapine 15 mg PO at bedtime. Serotonin 5-HT2A antagonism may help. Contraindicated with MAOIs (including linezolid or IV methylene blue) or within 14 days of stopping an MAOI. Review bipolar history, sedation and fall risk. Evidence comes largely from short trials. Benzodiazepines are selective short-term options given dependence and respiratory risks. Avoid routine benztropine for isolated akathisia.\n\nReassess distress and safety before discharge. Arrange early prescriber contact and repeat Barnes assessment. Escalate if symptoms persist or the diagnosis is unclear.",
        citation: [
            2,
            6,
            7,
            14,
            23,
            24
        ]
    },
    {
        id: "eps-parkinsonism",
        type: "question",
        module: 2,
        title: "Drug-induced parkinsonism",
        body: "**Demonstrate decrement.**  Ask for rapid thumb-index taps on both sides. Watch for shrinking amplitude and slowing. Assess passive wrist and elbow tone, facial expression, voice, arm swing, turning and gait if safe.\n\nOften days to weeks after increased blockade, sometimes months. Bilateral rigidity and bradykinesia are classic. Rest tremor and asymmetry remain possible. Distinguish objective rigidity from depression or negative symptoms.\n\nAsk about previous tremor, anosmia, dream enactment and progression before drug exposure. Persistent or progressive signs may reflect unmasked Parkinson disease. Neurology may use dopamine transporter imaging if uncertainty persists.",
        citation: [
            8
        ],
        options: [
            {
                label: "Drug-induced parkinsonism treatment",
                next: "eps-rx-parkinsonism"
            },
            {
                label: "Compare mimics",
                next: "eps-mimics"
            }
        ]
    },
    {
        id: "eps-rx-parkinsonism",
        type: "result",
        module: 4,
        title: "Drug-induced parkinsonism · Treatment & disposition",
        body: "**Address the blocker first.**  Stop a dispensable antiemetic. Coordinate antipsychotic reduction or a switch with psychiatry. Quetiapine or specialist-managed clozapine may lower motor burden. Do not abruptly withdraw needed psychiatric treatment.\n\n**Function-limiting symptoms**  · Discuss amantadine with neurology, particularly when anticholinergics are poorly tolerated. It modulates glutamate and dopamine signaling. Adjust for renal function and watch for hallucinations, confusion and edema. Short-course benztropine may help selected younger patients by reducing relative cholinergic excess. Avoid in cognitive impairment, high anticholinergic burden and coexisting classic TD when possible.\n\nLevodopa is usually a poor fit for pure receptor blockade and can exacerbate psychosis. Evaluate swallowing, gait and falls. Admit if unsafe. Arrange PT, swallowing support and reassessment over weeks to months. Refer if progressive or persistent.",
        citation: [
            2,
            8,
            15
        ]
    },
    {
        id: "eps-tardive",
        type: "question",
        module: 2,
        title: "Tardive dyskinesia",
        body: "**Watch spontaneous movement before giving commands.**  Lip smacking, chewing, tongue darting, finger movements like piano playing, pelvic rocking or choreiform trunk and limb movements suggest classic TD. May emerge after months to years or become apparent after reducing a blocker. Shorter exposures can matter in older adults.\n\n**Other tardive patterns**  · Painful sustained retrocollis or jaw posturing suggests tardive dystonia. Late akathisia, tremor, tics and mixed syndromes also occur. New movements after taper may be transient withdrawal dyskinesia. Document and reassess before assigning permanence.\n\n**AIMS**  · Inspect face, mouth, limbs and trunk at rest and with activation. Ask about dentures, swallowing, speech, distress and function. Use the full validated scale at onset or change. Screen clinically every visit, formally at least every 6 months for high risk and 12 months otherwise during antipsychotic therapy. Higher risk includes age over 55, a prior movement reaction or high cumulative exposure. A score alone does not diagnose TD.",
        citation: [
            1,
            2,
            26
        ],
        options: [
            {
                label: "Tardive dyskinesia treatment",
                next: "eps-rx-tardive"
            },
            {
                label: "Compare mimics",
                next: "eps-mimics"
            }
        ]
    },
    {
        id: "eps-rx-tardive",
        type: "result",
        module: 4,
        title: "Tardive dyskinesia · Treatment & disposition",
        body: "**Document functional harm and AIMS findings.**  Address feeding, biting injury, speech, social disability and aspiration risk. Urgent assessment for breathing or swallowing impairment. Review the indication with psychiatry. Avoid increasing blockade to mask movements or suddenly withdrawing therapy.\n\n**Classic TD**  · For moderate, severe or disabling symptoms, discuss valbenazine or deutetrabenazine. Consider even mild TD if meaningful distress or impairment. VMAT2 inhibition decreases presynaptic monoamine packaging and dopamine release. This is longitudinal therapy.\n\n**Valbenazine example for adult TD**  · Start 40 mg PO daily, usually increase after one week to 80 mg daily. Depending on response and tolerance, 40 or 60 mg daily may suffice. Use 40 mg daily for moderate/severe hepatic impairment, known CYP2D6 poor metabolizers or strong CYP2D6 or CYP3A4 inhibition. Avoid strong CYP3A4 inducers and MAOIs. Review the full label before starting.\n\nCheck QT risk, interactions, sedation, falls and new parkinsonism. Avoid congenital long QT or arrhythmias associated with prolonged QT. Assess QT before escalation if at risk. Review mood and suicidality, especially the boxed warning in Huntington disease.\n\n**Phenotype matters.**  Anticholinergics may worsen classic TD. Review and taper chronic use with the prescriber. Tardive dystonia can respond differently. Neurology may use botulinum toxin for focal dystonia. Mixed TD and parkinsonism require specialist balancing.",
        citation: [
            2,
            9,
            16
        ]
    },
    {
        id: "eps-culprits",
        type: "question",
        module: 3,
        title: "Find the exposure",
        body: "Check new, stopped and as-needed drugs, including injections. Associations vary. This list includes mimics.",
        citation: [
            1,
            11
        ],
        options: [
            {
                label: "High-potency antipsychotics · Haloperidol",
                next: "eps-drug-0"
            },
            {
                label: "Second-generation antipsychotics · Risperidone",
                next: "eps-drug-1"
            },
            {
                label: "Akathisia risk · Aripiprazole",
                next: "eps-drug-2"
            },
            {
                label: "Antiemetics · Metoclopramide",
                next: "eps-drug-3"
            },
            {
                label: "Antidepressants · SSRIs",
                next: "eps-drug-4"
            },
            {
                label: "Mood stabilizers & antiseizure drugs · Lithium",
                next: "eps-drug-5"
            },
            {
                label: "Stimulants & other mimics · Stimulants",
                next: "eps-drug-6"
            },
            {
                label: "Dopamine therapy & depletion · Levodopa",
                next: "eps-drug-7"
            },
            {
                label: "Vertigo drugs & withdrawal · Flunarizine",
                next: "eps-drug-8"
            }
        ]
    },
    {
        id: "eps-drug-0",
        type: "result",
        module: 3,
        title: "High-potency antipsychotics",
        body: "**Haloperidol, fluphenazine, trifluoperazine**\n\nHigh-potency D2 antagonists. Rapid escalation, high dose and prior dystonia raise risk. Ask about IM injections and long-acting depot dates. A depot may outlast rescue therapy.\n\nSearch terms · haldol prolixin typical antipsychotic",
        citation: [
            1,
            2
        ]
    },
    {
        id: "eps-drug-1",
        type: "result",
        module: 3,
        title: "Second-generation antipsychotics",
        body: "**Risperidone, paliperidone, olanzapine, ziprasidone**\n\nSecond-generation agents retain D2 effects. Dose matters. Check concurrent antiemetics and recent changes that raise exposure. Quetiapine and clozapine generally have less parkinsonism liability, with other important risks.\n\nSearch terms · risperdal invega zyprexa geodon antipsychotic",
        citation: [
            8,
            15
        ]
    },
    {
        id: "eps-drug-2",
        type: "result",
        module: 3,
        title: "Akathisia risk",
        body: "**Aripiprazole, cariprazine, brexpiprazole, lurasidone**\n\nAsk specifically about internal restlessness. D2 partial agonism with the first three does not eliminate akathisia. Lurasidone is a D2 antagonist.\n\nSearch terms · abilify vraylar rexulti latuda antipsychotic",
        citation: [
            6,
            7
        ]
    },
    {
        id: "eps-drug-3",
        type: "result",
        module: 3,
        title: "Antiemetics",
        body: "**Metoclopramide, prochlorperazine, droperidol, promethazine**\n\nCheck ED, migraine, gastroparesis and postoperative PRNs. D2 blockade may cause eye deviation, jaw spasm or pacing after a single exposure. Repeated metoclopramide increases tardive risk.\n\nSearch terms · reglan compazine inapsine phenergan nausea antiemetic",
        citation: [
            1,
            3
        ]
    },
    {
        id: "eps-drug-4",
        type: "result",
        module: 3,
        title: "Antidepressants",
        body: "**SSRIs, SNRIs, fluoxetine, paroxetine, sertraline, venlafaxine**\n\nRestlessness or tremor can follow serotonergic changes. Consider akathisia. Look for clonus, hyperreflexia and co-exposures before dismissing serotonin toxicity. Fluoxetine and paroxetine can raise exposure to CYP2D6 substrates such as risperidone.\n\nSearch terms · prozac paxil zoloft effexor antidepressant",
        citation: [
            1,
            10,
            20
        ]
    },
    {
        id: "eps-drug-5",
        type: "result",
        module: 3,
        title: "Mood stabilizers & antiseizure drugs",
        body: "**Lithium, valproate, divalproex, phenytoin**\n\nPostural/action tremor is common with lithium or valproate. Both can cause parkinsonism. Coarse tremor, ataxia, confusion or GI symptoms on lithium demand urgent toxicity assessment, renal function, electrolytes and lithium levels. Consider valproate-associated hyperammonemia with encephalopathy.\n\nSearch terms · depakote dilantin mood stabilizer",
        citation: [
            11,
            19,
            21
        ]
    },
    {
        id: "eps-drug-6",
        type: "result",
        module: 3,
        title: "Stimulants & other mimics",
        body: "**Stimulants, cocaine, amphetamines, albuterol, caffeine, opioids**\n\nLook for sympathomimetic toxicity, stereotypies or chorea with stimulants. Beta agonists and caffeine exaggerate physiologic tremor. Opioids can cause shock-like myoclonus, particularly with accumulation. These are important mimics.\n\nSearch terms · adderall ventolin",
        citation: [
            1,
            11
        ]
    },
    {
        id: "eps-drug-7",
        type: "result",
        module: 3,
        title: "Dopamine therapy & depletion",
        body: "**Levodopa, dopamine agonists, tetrabenazine, deutetrabenazine, valbenazine, reserpine**\n\nPeak-dose flowing dyskinesia and painful off-period dystonia follow different dose relationships. Abrupt dopaminergic withdrawal can produce hyperpyrexia and rigidity. VMAT2 inhibitors or reserpine can cause parkinsonism by depleting monoamines.\n\nSearch terms · sinemet ingrezza austedo",
        citation: [
            1,
            9,
            15,
            22
        ]
    },
    {
        id: "eps-drug-8",
        type: "result",
        module: 3,
        title: "Vertigo drugs & withdrawal",
        body: "**Flunarizine, cinnarizine, prochlorperazine, withdrawal**\n\nAsk about imported vertigo medicines, recent anticholinergic discontinuation and dose reductions that uncover tardive movements. Verify the record with pharmacy or caregivers when the patient cannot recall names.\n\nSearch terms · vertigo",
        citation: [
            1,
            8
        ]
    },
    {
        id: "eps-mimics",
        type: "question",
        module: 5,
        title: "Look-alikes & emergencies",
        body: "Check vital signs, attention, tone, clonus and exposures first.",
        citation: [
            1,
            10
        ],
        options: [
            {
                label: "Systemic toxicity or withdrawal",
                next: "eps-urgent",
                urgency: "urgent"
            },
            {
                label: "NMS vs serotonin toxicity",
                next: "eps-compare-0"
            },
            {
                label: "Malignant catatonia vs parkinsonism",
                next: "eps-compare-1"
            },
            {
                label: "Anxiety, agitation, mania or restless legs?",
                next: "eps-compare-2"
            },
            {
                label: "Angioedema, seizure, tetany or tetanus?",
                next: "eps-compare-3"
            },
            {
                label: "Anticholinergic toxicity after rescue",
                next: "eps-compare-4"
            },
            {
                label: "Tremor, tics, myoclonus or oral TD?",
                next: "eps-compare-5"
            },
            {
                label: "Stroke or another neurologic disease",
                next: "eps-compare-6"
            }
        ]
    },
    {
        id: "eps-compare-0",
        type: "result",
        module: 5,
        title: "NMS vs serotonin toxicity",
        body: "**NMS**  · Recent dopamine blockade or dopaminergic withdrawal, diffuse rigidity, encephalopathy, autonomic instability and evolving hyperthermia. CK supports muscle injury but is nonspecific. **Serotonin toxicity**  · Often hours after serotonergic change, inducible, spontaneous or ocular clonus, brisk reflexes, sweating and diarrhea. Severe rigidity can mask clonus. Mixed exposures occur. Escalate either promptly.",
        citation: [
            10,
            22
        ]
    },
    {
        id: "eps-compare-1",
        type: "result",
        module: 5,
        title: "Malignant catatonia vs parkinsonism",
        body: "Mutism, negativism, waxy flexibility, echophenomena or preceding excitement support catatonia. Fever and autonomic instability demand emergency medical and psychiatric care. NMS may overlap. Avoid reflexive antipsychotic escalation. [Catatonia](#/tree/catatonia)",
        citation: [
            18
        ]
    },
    {
        id: "eps-compare-2",
        type: "result",
        module: 5,
        title: "Anxiety, agitation, mania or restless legs?",
        body: "Ask about an internal motor urge, drug timing and temporary relief with movement. Fear or goal-directed activity may dominate anxiety or mania. Restless legs favors evening rest, leg discomfort and relief with movement. Akathisia can coexist with psychosis. Check withdrawal, pain and delirium.",
        citation: [
            6
        ]
    },
    {
        id: "eps-compare-3",
        type: "result",
        module: 5,
        title: "Angioedema, seizure, tetany or tetanus?",
        body: "Inspect for actual edema, urticaria, wheezing or shock. Treat suspected anaphylaxis immediately. A stereotyped spell, altered awareness or postictal state suggests seizure, although awareness may be preserved. Paresthesias and carpopedal spasm prompt ionized calcium and magnesium. Trismus after a wound with stimulus-sensitive spasms raises tetanus concern.",
        citation: [
            3,
            12
        ]
    },
    {
        id: "eps-compare-4",
        type: "result",
        module: 5,
        title: "Anticholinergic toxicity after rescue",
        body: "Delirium, mydriasis, hot dry skin, tachycardia, retention and reduced bowel sounds suggest excess antimuscarinic activity. Stop further anticholinergics, monitor ECG and contact toxicology. Assess co-ingestion.",
        citation: [
            2,
            11
        ]
    },
    {
        id: "eps-compare-5",
        type: "result",
        module: 5,
        title: "Tremor, tics, myoclonus or oral TD?",
        body: "Rhythmic oscillation suggests tremor. Brief suppressible movements with a premonitory urge favor tics. Lightning-like jerks favor myoclonus. Rapid rhythmic vertical lip or jaw motion sparing the tongue suggests rabbit syndrome. Irregular chewing with tongue movements favors TD. Inspect dentition and dentures.",
        citation: [
            1,
            11,
            16
        ]
    },
    {
        id: "eps-compare-6",
        type: "result",
        module: 5,
        title: "Stroke or another neurologic disease",
        body: "Sudden unilateral weakness, aphasia, new ataxia, severe headache or persistent focal findings warrant urgent neurologic evaluation. Activate stroke pathways when indicated. Do not attribute focal deficits to psychiatric history.",
        citation: [
            1,
            3
        ]
    }
];
