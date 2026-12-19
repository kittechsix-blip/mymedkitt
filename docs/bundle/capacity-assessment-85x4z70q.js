import"./shared-701rcm59.js";var b=[{text:"Capacity is decision-specific - assess for THIS decision",nodeId:"cap-start"},{text:"Capacity != competency (competency is legal, capacity is clinical)",nodeId:"cap-definitions"},{text:"Four abilities: understand, appreciate, reason, communicate a choice",nodeId:"cap-aid4"},{text:"Document the specific decision, the process, and your reasoning",nodeId:"cap-documentation"}],a=[{id:"cap-start",type:"question",module:1,title:"Capacity Assessment",body:`**Why is capacity being questioned?**

**Common triggers:**
* Refusing recommended treatment
* Leaving AMA
* Consenting to high-risk procedure
* Signing DNR/POLST
* Psychotic, intoxicated, or delirious

**Key principle:**
**Capacity is decision-specific** - a patient may have capacity for one decision but not another.

*Example: A patient with mild dementia may have capacity to refuse blood draw but not to refuse life-saving surgery.*`,options:[{label:"Refusing Treatment",description:"Patient declining recommended care",next:"cap-refusing"},{label:"Leaving AMA",description:"Patient wants to leave against advice",next:"cap-ama"},{label:"Consenting to Procedure",description:"Ensuring valid informed consent",next:"cap-consent"},{label:"End-of-Life Decision",description:"DNR, hospice, withdrawal of care",next:"cap-eol"}],citation:[1],summary:"Capacity is decision-specific. Identify the specific decision being assessed."},{id:"cap-definitions",type:"info",module:1,title:"Capacity vs Competency",body:`**Important distinction:**

| Term | Definition | Who Determines |
|------|------------|----------------|
| **Capacity** | Clinical ability to make a specific decision | Physician |
| **Competency** | Legal status to make decisions | Court |

**Key points:**
* Patients are **presumed to have capacity** until proven otherwise
* **Diagnosis alone does not determine capacity** (dementia, psychosis, intoxication)
* A patient who makes a "bad" decision may still have capacity
* Capacity can fluctuate - reassess if condition changes
* When in doubt, treat the emergency first (implied consent)`,citation:[1,2],next:"cap-aid4",summary:"Capacity = clinical (physician). Competency = legal (court). Presume capacity exists."},{id:"cap-aid4",type:"info",module:2,title:"Four-Abilities Framework",body:`**Four abilities required for capacity:**

**1. Understanding**
* Can the patient describe the condition, recommended treatment, risks/benefits, and alternatives in their own words?
* *"Can you tell me what we are worried about and what treatment we recommend?"*

**2. Appreciation**
* Can they apply the information to their own situation?
* Do they believe the condition and consequences are personally relevant?
* *"What do you think will happen to you if you leave or decline treatment?"*

**3. Reasoning**
* Can they compare options and consequences using a coherent process?
* The decision may be risky or against advice and still have capacity if the reasoning is intact.
* *"What are the pros and cons of treatment?"*
* *"Why are you choosing this option?"*

**4. Communication of a choice**
* Can they state a clear, stable choice?
* *"What have you decided to do?"*

**Aid4 mapping:** Appreciate = appreciation, Infer = reasoning, Decide = communication, and the "4" informed-consent elements belong under understanding.`,citation:[2,3],next:"cap-questions",summary:"Capacity uses four abilities: understanding, appreciation, reasoning, and communication of a stable choice."},{id:"cap-questions",type:"info",module:2,title:"Assessment Questions",body:`**Structured questions for each domain:**

**Understanding:**
* *"Can you tell me in your own words what's wrong?"*
* *"What treatment did we recommend?"*
* *"What might happen without treatment?"*

**Appreciation:**
* *"Do you believe you have [condition]?"*
* *"Why do you think we're recommending this?"*
* *"What do you think will happen to YOU?"*

**Reasoning:**
* *"How did you arrive at your decision?"*
* *"What made you choose this over the alternatives?"*
* *"What concerns you about the treatment?"*

**Communication:**
* *"What is your final decision?"*
* *(Reassess later)* *"Have you changed your mind?"*`,citation:[2],next:"cap-assessment",summary:"Structured questions for understanding, appreciation, reasoning, communication."},{id:"cap-assessment",type:"question",module:2,title:"Capacity Determination",body:`**Assess each four-abilities domain:**

| Domain | Intact? | Notes |
|--------|---------|-------|
| **Understanding** of condition/options/risks | [ ] Yes [ ] No | |
| **Appreciation** of personal relevance | [ ] Yes [ ] No | |
| **Reasoning** about consequences/alternatives | [ ] Yes [ ] No | |
| **Communication** of a stable choice | [ ] Yes [ ] No | |

**Capacity present if:** All four abilities are sufficiently intact for this decision

**Lack of capacity if:** A significant, decision-relevant deficit prevents informed decision-making

**Gray zone?** Consider psychiatry consult, ethics consult, or more time to reassess.`,options:[{label:"Has Capacity",description:"All four domains intact",next:"cap-has-capacity"},{label:"Lacks Capacity",description:"Significant decision-relevant deficit in one or more domains",next:"cap-lacks-capacity"},{label:"Unclear / Borderline",description:"Need more assessment",next:"cap-unclear"}],citation:[2,3],summary:"All four abilities must be sufficiently intact; lack of capacity requires a significant decision-relevant deficit."},{id:"cap-refusing",type:"info",module:3,title:"Refusing Treatment",body:`**Patient refusing recommended treatment:**

**Higher stakes = higher bar for capacity:**
* Refusing Tylenol -> low threshold
* Refusing life-saving surgery -> thorough assessment

**If patient has capacity:**
* Respect the decision, even if you disagree
* Document capacity assessment thoroughly
* Ensure informed refusal (risks of declining)
* Offer alternatives, follow-up

**If lacks capacity:**
* Cannot refuse - proceed with surrogate decision-maker
* Emergency? Treat under implied consent

**Red flags suggesting lack of capacity:**
* Delusional reasoning
* Cannot articulate any risks
* Decision based on hallucinations
* Dramatic change from prior wishes`,citation:[1],next:"cap-definitions",summary:"Treatment refusal: higher stakes = higher bar. If has capacity, respect decision."},{id:"cap-ama",type:"info",module:3,title:"Leaving AMA",body:`**Patient leaving against medical advice:**

**Capacity assessment is REQUIRED before AMA:**
* Intoxication raises concern but does not automatically remove capacity - assess clinically and reassess when the decision can safely wait
* Delirious patients generally cannot leave AMA until delirium is addressed
* Psychiatric patients may require hold if they lack capacity or meet danger/grave disability criteria

**If patient HAS capacity:**
* They can leave, even if unsafe
* Document: capacity present, risks explained, offered alternatives
* Provide discharge instructions, prescriptions, follow-up
* **AMA does NOT mean "punishment"** - give standard care info

**If patient LACKS capacity:**
* Cannot leave AMA - they cannot consent to departure
* May need 1:1 sitter, security
* Consider medical hold, psych evaluation
* Restraints only if immediate safety risk`,citation:[4],next:"cap-definitions",summary:"AMA requires capacity assessment. If lacks capacity, patient cannot leave."},{id:"cap-consent",type:"info",module:3,title:"Consenting to Procedure",body:`**Ensuring valid informed consent:**

**Elements of informed consent:**
1. **Disclosure** - nature, risks, benefits, alternatives
2. **Capacity** - patient can understand and decide
3. **Voluntariness** - no coercion

**Capacity for consent requires:**
* Understanding the procedure
* Appreciating personal relevance
* Weighing risks vs benefits
* Communicating a choice

**Special situations:**
* Minors: parent/guardian consent (except emancipated, emergencies)
* Non-English speakers: professional interpreter required
* Intoxicated: delay elective procedures until the patient can clinically demonstrate the four abilities
* Emergency: implied consent if cannot wait`,citation:[1,5],next:"cap-definitions",summary:"Valid consent: disclosure + capacity + voluntariness. Interpreter if needed."},{id:"cap-eol",type:"info",module:3,title:"End-of-Life Decisions",body:`**DNR, hospice, withdrawal of care:**

**Higher bar for irreversible decisions:**
* Ensure patient fully understands implications
* Consider if decision is consistent with values
* Rule out depression affecting decision-making

**If patient HAS capacity:**
* Respect their autonomous decision
* Document thoroughly
* Involve palliative care if available
* Ensure family is informed (with patient permission)

**If patient LACKS capacity:**
* Use advance directive if exists
* Healthcare proxy / POA makes decision
* Substituted judgment: what would patient want?
* Best interest standard if wishes unknown

**Ethics consult** for complex or conflicted cases.`,citation:[5],next:"cap-definitions",summary:"End-of-life decisions: higher bar, check for depression, use surrogate if lacks capacity."},{id:"cap-has-capacity",type:"result",module:4,title:"Patient Has Capacity",body:`**Patient has decision-making capacity:**

**Next steps:**
* Respect their autonomous choice
* Ensure informed decision (risks, benefits, alternatives)
* Document your assessment

**Documentation should include:**
* The specific decision being assessed
* How you assessed understanding, appreciation, reasoning, and communication of a choice
* Patient's responses demonstrating capacity
* That you believe patient has capacity
* Risks were discussed and understood

**Even if you disagree with the decision:**
* Respect patient autonomy
* Offer alternatives, follow-up
* Keep the door open for changing their mind`,recommendation:"Patient has capacity. Respect autonomous decision. Document assessment thoroughly.",confidence:"recommended",summary:"Patient has capacity - respect decision, document assessment."},{id:"cap-lacks-capacity",type:"result",module:4,title:"Patient Lacks Capacity",body:`**Patient lacks decision-making capacity:**

**Identify surrogate decision-maker:**
1. **Healthcare proxy / POA** (if designated)
2. **Spouse**
3. **Adult children** (majority if multiple)
4. **Parents**
5. **Siblings**
6. **Other relatives / close friends**
*(Hierarchy varies by state)*

**Surrogate uses:**
* **Substituted judgment:** What would patient want?
* **Best interest:** If wishes unknown

**If emergency and no surrogate available:**
* Treat under implied consent
* Document that delay would harm patient

**If surrogate unavailable or disagrees:**
* Ethics consult
* Court-appointed guardian (takes time)`,recommendation:"Patient lacks capacity. Identify surrogate decision-maker. Use substituted judgment.",confidence:"recommended",summary:"Patient lacks capacity - use surrogate, substituted judgment or best interest."},{id:"cap-unclear",type:"info",module:4,title:"Unclear / Borderline Capacity",body:`**When capacity is unclear:**

**Options:**

**1. More time:**
* Repeat assessment when patient is sober, rested, less stressed
* Intoxication clears, delirium may improve with treatment

**2. Psychiatry consult:**
* Formal capacity evaluation
* Especially if underlying psychiatric illness
* May use MacCAT (MacArthur Competence Assessment Tool)

**3. Ethics consult:**
* Mediate complex situations
* Help when family disagrees
* Clarify ethical frameworks

**4. Court involvement:**
* Emergency guardianship if urgent
* Competency hearing for long-term incapacity

**Meanwhile:** Treat emergencies, presume capacity for low-stakes decisions.`,citation:[3],next:"cap-assessment",summary:"Unclear capacity: wait and reassess, psychiatry consult, ethics consult, or court."},{id:"cap-documentation",type:"info",module:4,title:"Documentation",body:`**Document your capacity assessment:**

**Include:**

1. **The specific decision** being assessed
2. **Clinical context** (why capacity was questioned)
3. **Mental status exam** findings
4. **Assessment of each ability:**
   * Understanding: *"Patient stated [X] when asked about condition/treatment/risks"*
   * Appreciation: *"Patient expressed [Y] about personal impact"*
   * Reasoning: *"Patient weighed options by considering [Z]"*
   * Communication: *"Patient consistently chose [decision]"*
5. **Your conclusion** and reasoning
6. **What information was provided** to patient
7. **Signature, date, time**

**Example phrasing:**
*"In my clinical judgment, this patient [has/lacks] capacity to [specific decision] because [reasoning]."*`,citation:[1,2],next:"cap-has-capacity",summary:"Document: specific decision, four-abilities assessment, conclusion with reasoning."}],c=["Fundamentals","Assessment","Scenarios","Outcomes"],d=[{num:1,text:"Appelbaum PS. Clinical practice: Assessment of patients' competence to consent to treatment. N Engl J Med 2007;357:1834-40."},{num:2,text:"Grisso T, Appelbaum PS. Assessing Competence to Consent to Treatment: A Guide for Physicians and Other Health Professionals. Oxford University Press, 1998."},{num:3,text:"Palmer BW, Harmell AL. Assessment of healthcare decision-making capacity. Arch Clin Neuropsychol 2016;31:530-40."},{num:4,text:`Alfandre DJ. "I'm going home": Discharges against medical advice. Mayo Clin Proc 2009;84:255-60.`},{num:5,text:"Lo B. Resolving Ethical Dilemmas: A Guide for Clinicians, 6th ed. Lippincott Williams & Wilkins, 2019."}],e=a.length;export{e as CAPACITY_ASSESSMENT_NODE_COUNT,a as CAPACITY_ASSESSMENT_NODES,c as CAPACITY_ASSESSMENT_MODULE_LABELS,b as CAPACITY_ASSESSMENT_CRITICAL_ACTIONS,d as CAPACITY_ASSESSMENT_CITATIONS};
