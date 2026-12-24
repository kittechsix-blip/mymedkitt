import"./shared-qab3xfew.js";var a=[{text:'Use "Surprise Question": Would I be surprised if this patient died?',nodeId:"code-when"},{text:'MAKE A RECOMMENDATION (do not ask "do you want everything?")',nodeId:"code-recommend"},{text:'Explore patient values: "What matters most to you?"',nodeId:"code-explore"},{text:"Share prognosis honestly and pause to allow processing",nodeId:"code-reframe"},{text:"Explain CPR honestly: designed for sudden arrest in otherwise healthy patients",nodeId:"code-key-phrases"},{text:'Avoid phrases: "withdraw care", "do everything", "give up"',nodeId:"code-avoid"},{text:"Document: who present, capacity, prognosis shared, values expressed, recommendation made",nodeId:"code-documentation"},{text:"Communicate code status at ALL handoffs and update EMR orders",nodeId:"code-transitions"}],b=[{id:"code-start",type:"info",module:1,title:"Rapid Code Status Conversation",body:`**The "code status" conversation is really a goals-of-care conversation** — not just a checklist of procedures to accept or refuse.

**Key Principles:**
• Focus on what the patient VALUES, not procedures
• Make a recommendation when appropriate
• Avoid asking patients to make medical decisions
• Be honest about prognosis
• A conversation, not a form to fill out

**Remember:** This is hard. You're doing something important. [1][2]`,citation:[1,2],next:"code-when",summary:"Code status is a goals-of-care conversation — focus on values, make a recommendation"},{id:"code-when",type:"question",module:1,title:"When is This Needed?",body:`**Situations requiring rapid code status discussion:**

| Situation | Urgency |
|-----------|--------|
| Active deterioration / impending arrest | Immediate |
| ICU admission with poor prognosis | Within hours |
| Terminal diagnosis, new to patient | Early in visit |
| Chronic illness with acute decompensation | During ED stay |
| Patient/family initiates discussion | When ready |

**The "Surprise Question":**
> "Would I be surprised if this patient died in the next year/month/week?"

If NO → Goals of care conversation needed. [1][2][3]`,citation:[1,2,3],options:[{label:"Imminent deterioration — minutes to act",next:"code-rapid",urgency:"critical"},{label:"Serious illness — time for full conversation",next:"code-framework"},{label:"Uncertain prognosis — seeking guidance",next:"code-uncertain"}],summary:"Use Surprise Question: would I be surprised if this patient died in the next year?"},{id:"code-rapid",type:"info",module:1,title:"Rapid/Emergent Conversation",body:`**When you have seconds to minutes:**

**The 30-Second Conversation:**

"I'm Dr. [Name]. Your [mother/father/loved one] is very sick. I need to talk with you about what happens if [their] heart stops."

"Based on what I'm seeing, if we do CPR, I don't think it will help [them] survive, and it may cause more suffering. What I'd recommend is that we focus on keeping [them] comfortable and let [them] die peacefully."

"Is that okay? Do you have questions?"

**Don't ask:** "Do you want us to do everything?"
**Instead make a recommendation** based on medical judgment. [1][2]`,citation:[1,2],next:"code-key-phrases",summary:'The 30-second conversation — make a recommendation, do not ask "do you want everything?"'},{id:"code-framework",type:"info",module:2,title:"Goals-of-Care Framework",body:`**VitalTalk/REMAP Framework:**

**R** — Reframe: Set the stage
> "I wish we were meeting under different circumstances..."

**E** — Expect emotion, explore values
> "What's most important to you right now?"
> "What gives your life meaning?"

**M** — Map the future
> "Given what you've told me about what's important..."

**A** — Align
> "It sounds like what matters most is..."

**P** — Plan
> "Based on that, I'd recommend..."

**This takes 5-10 minutes when done well.** [1][2][4]`,citation:[1,2,4],next:"code-reframe",summary:"REMAP framework: Reframe, Expect emotion, Map future, Align, Plan — takes 5-10 minutes"},{id:"code-reframe",type:"info",module:2,title:"Reframe — Setting the Stage",body:`**Opening the Conversation:**

**Warning shot:**
> "I'm worried about what I'm seeing today..."
> "I have some serious news to discuss..."

**Assess understanding:**
> "What have the doctors told you about your condition?"
> "What's your understanding of where things are?"

**Share prognosis honestly:**
> "I wish I had better news. The cancer has spread despite treatment."
> "I'm worried that [they] may not survive this hospitalization."

**Pause.** Allow silence. Let them process. [1][2]`,citation:[1,2],next:"code-explore",summary:"Warning shot, assess understanding, share prognosis honestly — then PAUSE for processing"},{id:"code-explore",type:"info",module:2,title:"Explore Values",body:`**Understanding What Matters:**

**Key Questions:**
> "What's most important to you as you think about the future?"
> "What are you hoping for?"
> "What abilities are so important that you can't imagine living without them?"
> "What would be a fate worse than death for you?"

**For surrogates:**
> "If [they] could see [themselves] now, what would [they] say?"
> "What did [they] tell you about what [they'd] want?"
> "Knowing [them] as you do, what do you think [they] would choose?"

**Listen more than you talk.** [1][2][4]`,citation:[1,2,4],next:"code-recommend",summary:'Ask what matters most — for surrogates: "what would THEY want?" to relieve decision burden'},{id:"code-recommend",type:"info",module:2,title:"Make a Recommendation",body:`**Doctors SHOULD make recommendations:**

**Do NOT say:**
> "Do you want us to do everything?"
> "We can keep trying or we can stop."

This puts an impossible burden on families and implies false equivalence.

**DO say:**
> "Based on what you've told me about what's important to [them], I'd recommend..."
> "Given the situation, I think the best thing we can do is..."
> "In my medical opinion, CPR would not help [them] and would cause suffering."

**A recommendation is a gift**, not an imposition.
Families often feel relief when given clear guidance. [1][2][5]`,citation:[1,2,5],next:"code-key-phrases",summary:"Doctors SHOULD recommend — a recommendation is a gift, not an imposition on families"},{id:"code-key-phrases",type:"info",module:3,title:"Key Phrases",body:`**Language That Works:**

**On prognosis:**
> "I'm hoping for the best but preparing for the worst."
> "I wish the situation were different."
> "I'm worried this illness is very serious."

**On CPR:**
> "CPR is designed to restart a heart that stops suddenly in an otherwise healthy person. In [their] situation, it would not restore [them] to health."

**On ventilators:**
> "The breathing machine can buy time, but it can't fix the underlying problem."

**On comfort:**
> "Allow natural death" (not "withdraw care")
> "Focus on comfort" (not "do nothing")
> "We will never abandon you." [1][2][5]`,citation:[1,2,5],next:"code-avoid",summary:'CPR is for sudden arrest in otherwise healthy patients — say "allow natural death" not "withdraw care"',skippable:!0},{id:"code-avoid",type:"info",module:3,title:"Phrases to Avoid",body:`**Language That Harms:**

| Avoid | Why | Say Instead |
|-------|-----|-------------|
| "Do you want us to do everything?" | Implies CPR = "everything" | Make a recommendation |
| "Withdraw care" | Implies abandonment | "Shift focus to comfort" |
| "There's nothing more we can do" | Never true | "We'll keep you comfortable" |
| "Fight" or "give up" | War metaphors create guilt | "Allow natural death" |
| "Coding" (with family) | Medical jargon | "If the heart stops..." |
| "DNR means we won't treat you" | Untrue and frightening | Explain what WILL be done |

**Never ask permission to stop futile treatments.** Make a recommendation. [1][2]`,citation:[1,2],next:"code-scenarios",summary:'Never ask "do you want everything?" or say "withdraw care" — use "shift focus to comfort"'},{id:"code-scenarios",type:"question",module:4,title:"Common Scenarios",body:"**Select the scenario you're facing:**",options:[{label:"Patient with capacity — can speak for self",next:"code-capacity"},{label:"Surrogate decision-maker",next:"code-surrogate"},{label:"Family conflict / disagreement",next:"code-conflict"},{label:'Patient/family wants "everything"',next:"code-everything"}],summary:'Select scenario: patient with capacity, surrogate, family conflict, or wanting "everything"'},{id:"code-capacity",type:"info",module:4,title:"Patient with Capacity",body:`**Speaking directly with the patient:**

**Advantages:**
• Honors autonomy directly
• Avoids surrogate burden
• Patient knows their own values

**Approach:**
1. Assess understanding of illness
2. Share prognosis honestly
3. Explore values: "What matters most?"
4. Make a recommendation
5. Document carefully

**If patient doesn't want to discuss:**
> "I understand this is hard. I want to respect your wishes. Can you tell me who should make decisions if you become too sick to speak for yourself?"

**Always identify a surrogate** even when patient has capacity. [1][2]`,citation:[1,2],next:"code-documentation",summary:"Speaking directly with patient honors autonomy — always identify a surrogate even with capacity"},{id:"code-surrogate",type:"info",module:4,title:"Surrogate Decision-Maker",body:`**When the patient can't speak for themselves:**

**Key concept: Substituted judgment**
> "Our goal is to figure out what [they] would want, not what you want for them."

**Questions for surrogates:**
> "Did [they] ever tell you what [they] would want in a situation like this?"
> "If [they] could see [themselves] right now, what would [they] say?"
> "What did [they] value most in life?"

**Relieve the burden:**
> "You're not making this decision — you're helping us understand what [they] would want."
> "Whatever happens, you didn't cause this illness."

**Identify the legal decision-maker** (DPOA, next of kin by state law). [1][2][4]`,citation:[1,2,4],next:"code-documentation",summary:'Substituted judgment: "what would THEY want?" — relieve burden: "you did not cause this illness"'},{id:"code-conflict",type:"info",module:4,title:"Family Conflict",body:`**When family members disagree:**

**Strategies:**

1. **Refocus on the patient:**
   > "Let's step back and think about what [patient] would want."

2. **Identify the decision-maker:**
   > "Who is the person legally authorized to make decisions?"

3. **Hold a family meeting:**
   • Private room
   • All stakeholders present (or on phone)
   • Chaplain/social work if available

4. **Acknowledge the difficulty:**
   > "This is one of the hardest things families face. You all love [them]."

5. **Time-limited trial:**
   > "Let's try [intervention] for 72 hours and reassess."

**You cannot please everyone.** Focus on the patient. [1][2]`,citation:[1,2],next:"code-documentation",summary:"Refocus on the patient, identify legal decision-maker, consider time-limited trial — you cannot please everyone"},{id:"code-everything",type:"info",module:4,title:'"We Want Everything Done"',body:`**When family says "do everything":**

**First, understand why:**
> "Tell me more about what 'everything' means to you."

Often they mean:
• Don't give up / keep fighting
• Don't let them suffer
• Make sure nothing is missed

**Reframe:**
> "I hear you — you want us to do everything that will help. So do I. What I'm worried about is doing things that would hurt [them] without helping."

**Be honest:**
> "CPR is designed for hearts that stop suddenly. In [their] situation, it would not bring [them] back to the life [they] had. It would cause pain without helping."

**Offer alternatives:**
> "I will promise to do everything that will help. And I won't do anything that will only cause suffering." [1][2][5]`,citation:[1,2,5],next:"code-documentation",summary:'Understand why — often means "dont give up" — reframe: "I will do everything that will HELP"'},{id:"code-uncertain",type:"info",module:4,title:"Uncertain Prognosis",body:`**When you don't know the outcome:**

**It's okay to say:**
> "I wish I could tell you exactly what will happen. I can't. But I can tell you what I'm seeing and what I'm worried about."

**Consider a time-limited trial:**
> "Let's try [intervention] for [48-72 hours]. If we see improvement, we'll continue. If not, we'll talk again about what makes sense."

**Document the plan:**
• Clear goals for the trial
• Specific endpoints
• Who will reassess and when

**Revisit early and often.** Prognosis becomes clearer with time. [1][2]`,citation:[1,2],next:"code-documentation",summary:"Time-limited trial with clear goals and endpoints — revisit early and often as prognosis clarifies",skippable:!0},{id:"code-documentation",type:"info",module:5,title:"Documentation",body:`**Document thoroughly — this protects everyone:**

**Include:**
• Who was present at the conversation
• Patient's capacity (or why surrogate is speaking)
• Prognosis communicated
• Values and goals expressed
• Specific recommendation made
• Decision reached
• Questions/concerns addressed

**Code Status Orders:**
• Full Code
• DNR/DNI
• DNR only (intubation acceptable)
• Comfort measures only / Allow natural death

**Note:** Code status ≠ level of care. DNR patients can still receive aggressive treatment. [1][2]`,citation:[1,2],next:"code-polst",summary:"Document: who present, capacity, prognosis shared, values expressed, recommendation made, decision reached"},{id:"code-polst",type:"info",module:5,title:"POLST / MOLST Forms",body:`**POLST (Physician Orders for Life-Sustaining Treatment):**

**What it is:**
• A portable medical order (not an advance directive)
• Follows patient across settings
• Signed by physician/NP/PA AND patient/surrogate

**When to complete:**
• Serious illness with limited life expectancy
• Clear goals have been established
• Patient wants decisions documented as orders

**Not appropriate for:**
• Healthy patients
• Patients who haven't had goals conversation
• As a substitute for conversation

**POLST does not replace advance directives** — they complement each other. [1][2]`,citation:[1,2],next:"code-transitions",summary:"POLST is a portable medical order, not an advance directive — for serious illness with limited life expectancy"},{id:"code-transitions",type:"question",module:6,title:"Transitions of Care",body:`**After the conversation:**

• Communicate code status at all handoffs
• Update orders in EMR
• Complete POLST if appropriate
• Arrange follow-up conversation if goals are uncertain

**For palliative/hospice transitions:**
• Involve palliative care early if available
• Hospice can be consulted from ED
• Don't wait until "nothing more can be done"`,options:[{label:"Transition to comfort/hospice",next:"code-comfort"},{label:"Continue treatment with DNR",next:"code-dnr-treatment"},{label:"Full code with goals clarified",next:"code-full"}],summary:"Communicate code status at ALL handoffs — update EMR orders, arrange follow-up conversation"},{id:"code-comfort",type:"result",module:6,title:"Transition to Comfort",body:`**Comfort-focused care:**

**This IS active treatment:**
• Symptom management (pain, dyspnea, nausea)
• Emotional support
• Family presence
• Dignity and respect

**Do:**
• Continue medications for comfort
• Allow family at bedside
• Consider chaplain/spiritual care
• Treat distressing symptoms aggressively

**Consider:**
• Inpatient hospice
• Home hospice with rapid discharge
• Inpatient palliative care

**"We will never abandon you."** [1][2]`,recommendation:"Transition to comfort-focused care. Continue aggressive symptom management. Support family presence.",confidence:"recommended",citation:[1,2],summary:"Comfort care IS active treatment — aggressive symptom management, family presence, dignity"},{id:"code-dnr-treatment",type:"result",module:6,title:"DNR with Active Treatment",body:`**DNR does not mean "do not treat":**

**Continue as appropriate:**
• Antibiotics
• IV fluids
• Vasopressors (if aligned with goals)
• Dialysis
• Surgery
• ICU admission

**Clarify specific wishes:**
• Intubation preferences (DNI separate from DNR)
• Vasopressor preferences
• Dialysis preferences
• Feeding tube preferences

**Re-evaluate** as illness progresses. Goals may change. [1][2]`,recommendation:"DNR/DNI status does not preclude active treatment. Continue disease-directed therapy as appropriate.",confidence:"recommended",citation:[1,2],summary:'DNR does NOT mean "do not treat" — clarify intubation, pressors, dialysis, feeding tube preferences'},{id:"code-full",type:"result",module:6,title:"Full Code — Goals Clarified",body:`**Full code is appropriate when:**

• Patient/surrogate has clear understanding of prognosis
• Values align with aggressive intervention
• Reasonable chance of meaningful recovery
• Patient prefers to "try everything"

**Document:**
• That conversation occurred
• Understanding of prognosis was confirmed
• Values support full intervention
• Patient/surrogate voiced preference

**Plan to revisit** if situation changes or patient deteriorates.

Full code is not "default" — it's a choice. [1][2]`,recommendation:"Full code status confirmed after goals-of-care discussion. Revisit if clinical status changes.",confidence:"recommended",citation:[1,2],summary:"Full code after discussion is a choice, not a default — document conversation and plan to revisit"}],c=["When to Have","Framework","Key Phrases","Common Scenarios","Documentation","Transitions"],d=[{num:1,text:"VitalTalk. Communication skills training for serious illness. https://www.vitaltalk.org/"},{num:2,text:"Grudzen CR et al. Emergency Department Goals-of-Care Conversations. Ann Emerg Med. 2016;68(6):740-748."},{num:3,text:"Lynn J. The Surprise Question: A prognostic indicator for seriously ill patients. BMJ Supportive & Palliative Care. 2017."},{num:4,text:"Back AL et al. Approaching Difficult Communication Tasks in Oncology. CA Cancer J Clin. 2005;55(3):164-177."},{num:5,text:"EMCrit - End of Life Conversations in the ED. Weingart S. https://emcrit.org/emcrit/end-of-life/"}];export{b as CODE_STATUS_NODES,c as CODE_STATUS_MODULE_LABELS,a as CODE_STATUS_CRITICAL_ACTIONS,d as CODE_STATUS_CITATIONS};
