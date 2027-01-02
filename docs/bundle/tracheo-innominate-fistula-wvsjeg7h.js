import"./shared-5v15kf1h.js";var a=[{id:"tif-start",type:"info",module:1,title:"Tracheo-Innominate Fistula",images:[{src:"images/tracheo-innominate-fistula/fistula-atlas.jpg",alt:"Paired cutaways of intact arterial and tracheal walls and a fistula carrying blood into the airway.",caption:"A defect between the innominate artery and anterior tracheal wall allows arterial blood to enter the airway. Schematic, not to scale. Original work, Kittech Six."}],body:`[TIF Steps Summary](#/info/tif-steps)

**Tracheo-Innominate Fistula (TIF)** is a catastrophic complication of tracheostomy with near-100% mortality without intervention and 50-70% mortality even with surgery. [1][2]

**Key Principle:** Massive hemorrhage occurring 3 days to 6 weeks after tracheostomy is **TIF until proven otherwise**. [1][3]

**Incidence:** 0.1-1% of tracheostomies; accounts for ~10% of significant tracheostomy bleeds. [2]

**This consult covers:**
- Recognizing the sentinel bleed (warning sign)
- Cuff hyperinflation technique
- Finger tamponade (Utley maneuver)
- Surgical activation
- Stabilization and airway management

**Time is critical.** A sentinel bleed precedes massive hemorrhage by only 24-48 hours. [1][4]`,citation:[1,2,3,4],next:"tif-timing-check",summary:"TIF is near-100% fatal without surgery; sentinel bleed precedes massive hemorrhage by 24-48 hours",skippable:!0},{id:"tif-timing-check",type:"question",module:1,title:"Timing of Bleeding",body:`**The timing of tracheostomy bleeding is critical for risk stratification.** [1][2]

**TIF time window:** 3 days to 6 weeks post-tracheostomy
- Peak incidence: 7-14 days (first 3 weeks = 72% of cases)
- Minimum development time: 48 hours post-procedure
- Late presentations (>1 year) documented but rare

**Early bleeding (<72 hours):** Usually benign [5]
- Suctioning trauma
- Manipulation injury
- Surgical site tracking
- Coagulopathy

**Late bleeding (>72 hours):** More concerning [5]
- Granulation tissue
- Stoma infection
- Tracheitis
- **TIF (3 days to 6 weeks)**

When was the tracheostomy placed?`,citation:[1,2,5],summary:"Stratify by time since tracheostomy: 3d-6wk is TIF window, <72h usually benign, >6wk less likely",options:[{label:"3 Days to 6 Weeks Ago",description:"HIGH RISK for TIF - proceed with TIF protocol",next:"tif-sentinel-bleed",urgency:"critical"},{label:"< 72 Hours Ago",description:"Lower risk - likely benign cause, but evaluate carefully",next:"tif-early-bleeding"},{label:"> 6 Weeks Ago",description:"Lower risk but TIF still possible - evaluate based on bleeding characteristics",next:"tif-late-bleeding"}]},{id:"tif-early-bleeding",type:"info",module:1,title:"Early Bleeding (<72h)",body:`**Early bleeding is usually benign but warrants evaluation.** [5]

**Common causes:**
- Suctioning trauma
- Manipulation/movement
- Surgical site oozing
- Coagulopathy
- Granulation tissue (forming)

**Management:**
- Gentle suctioning to assess source
- Check coagulation studies
- Evaluate for proper tube positioning
- Local hemostatic measures
- Optimize cuff pressure (20-25 cm H2O)

**Red flags requiring escalation:**
- Arterial-appearing blood
- Pulsatile bleeding
- More than 10 mL of bright red blood, or any active bleeding
- Not responding to conservative measures

**If concerning features present** or bleeding is significant, proceed with TIF workup despite early timing.`,citation:[5],next:"tif-sentinel-bleed",summary:"Early trach bleeding usually benign — suctioning, manipulation, coagulopathy; escalate if arterial or >50 mL",skippable:!0},{id:"tif-late-bleeding",type:"info",module:1,title:"Late Bleeding (>6 Weeks)",body:`**Late bleeding does not make TIF unlikely.** In a 2025 systematic review of 148 cases, the median time from tracheostomy to TIF was 79.5 days.

**Common causes:**
- Granulation tissue (most common)
- Stoma infection
- Tracheitis
- Mucosal erosion
- Malignancy (rare)

**Late TIF still occurs:**
- Case reports of TIF >1 year post-tracheostomy
- Risk factors: high cuff pressure, chronic inflammation

**Evaluate based on bleeding characteristics:**

**Low concern (granulation tissue):**
- Small volume, venous-appearing
- Associated with tube changes/suctioning
- Self-limited

**High concern (possible TIF):**
- Arterial-appearing, pulsatile
- Large volume
- Tube pulsating with heartbeat

**If ANY high-concern features** present, proceed with full TIF protocol.`,citation:[2],next:"tif-sentinel-bleed",summary:"Late trach bleeding often granulation tissue; arterial/pulsatile features still warrant full TIF protocol",skippable:!0},{id:"tif-sentinel-bleed",type:"question",module:1,title:"Sentinel Bleed Recognition",body:`**The sentinel bleed is your warning sign.** [1][4]

**Definition:** A brief, self-limited hemorrhage that spontaneously stops - preceding catastrophic massive hemorrhage by 24-48 hours.

**Key statistics:** [4]
- 50% of TIF patients have sentinel bleed before massive hemorrhage
- Only 35% exhibit the "pathognomonic triad"

**Pathognomonic triad:** [1]
1. Sentinel bleeding (small bleed that stops)
2. Pulsations of tracheostomy tube coinciding with heartbeat
3. Tracheostomy site bleeding

**Red flags for TIF:** [1][3]
- Pulsatile bleeding
- Arterial-appearing blood (bright red)
- Tube pulsating with heartbeat
- ANY bleeding in 3-day to 6-week window

**Diagnostic limitation:** A negative study does not exclude TIF. In a 2025 systematic review of 148 cases, imaging identified the fistula in 80% of cases studied and bronchoscopy in 31%. Never delay hemorrhage control or the surgical call for imaging; in a stable patient, CTA is decided with the surgeon.

What is the current bleeding status?`,citation:[1,3,4],summary:"50% of TIF patients have sentinel bleed; pulsating trach tube + bleeding = pathognomonic triad; CTA only 20-30% sensitive",safetyLevel:"critical",options:[{label:"Active Massive Hemorrhage",description:"Large volume, ongoing arterial bleeding",next:"tif-hyperinflate",urgency:"critical"},{label:"Sentinel Bleed (Small, Self-Limited)",description:"Brief bleed that stopped - CRITICAL: massive hemorrhage may follow",next:"tif-sentinel-management",urgency:"urgent"},{label:"Minor Bleeding, Low Concern",description:"Small volume, venous, self-limited, no red flags",next:"tif-low-risk"}]},{id:"tif-sentinel-management",type:"info",module:1,title:"Sentinel Bleed Management",body:`**A sentinel bleed is NOT reassuring - it is a WARNING.** [1][4]

**Sentinel bleed = imminent massive hemorrhage within 24-48 hours.** [4]

**IMMEDIATE actions:**
1. **Call surgery STAT** (CT surgery/vascular/trauma)
2. **Activate MTP** - have blood at bedside
3. **Type and crossmatch** - anticipate massive transfusion
4. **Keep patient NPO** - prepare for emergent OR
5. **Do NOT send for imaging** if it delays surgical consultation

**Monitoring:**
- Continuous observation
- Frequent vital signs
- Large-bore IV access x2
- Equipment at bedside: suction, oral ETT, extra trach

**2024 data:** Sentinel bleed presentation = 50% mortality vs 75% without warning (p=0.005). [4]

**Pearl:** The sentinel bleed gives you a narrow window to prepare for massive hemorrhage. Use it wisely.`,citation:[1,4],next:"tif-hyperinflate",summary:"Sentinel bleed = imminent hemorrhage; call surgery STAT, activate MTP, type & cross, NPO for OR",safetyLevel:"critical"},{id:"tif-low-risk",type:"result",module:1,title:"Lower Risk Bleeding",body:`**If bleeding is truly low-risk, conservative management may be appropriate.** [5]

**Low-risk features:**
- Small volume (<10 mL)
- Venous-appearing (dark)
- Associated with manipulation/suctioning
- Self-limited and non-recurrent
- No pulsatile component
- Tube NOT pulsating with heartbeat

**Management:**
- Gentle suctioning
- Check cuff pressure (20-25 cm H2O)
- Humidification optimization
- Evaluate for infection, granulation tissue
- Consult the surgeon or intensivist who placed the tracheostomy (or ENT) now; all tracheostomy bleeding is potentially serious

**HOWEVER - maintain vigilance:**
- Monitor closely for 48 hours minimum
- Return precautions to nursing/caregivers
- Lower threshold to escalate if recurs
- Any change in character = re-evaluate for TIF

**When in doubt, treat as TIF.**`,recommendation:"Conservative management appropriate if truly low-risk. Monitor closely for 48 hours. Any recurrence or change in bleeding character warrants immediate TIF workup.",confidence:"consider",citation:[5]},{id:"tif-hyperinflate",type:"info",module:2,title:"Hyperinflate Cuff - First Maneuver",body:`**Cuff hyperinflation is the FIRST-LINE maneuver for TIF bleeding.** [1][6]

**Technique:**
1. **Slowly add air** to the tracheostomy cuff balloon
2. **Target:** ~50 mL total volume (much higher than normal)
3. **Goal:** Tamponade the bleeding vessel by compressing against tracheal wall

**Success rate: 85%** [6]

**2024 data:** Cuff overinflation reduced mortality from 80% to 52.2% (p<0.001). [4]

**Critical points:**
- This is a **temporizing measure only**
- Even successful tamponade can fail with tube movement
- Continue to prepare for OR
- Surgery is still required for definitive management

**While hyperinflating:**
- Call surgery if not already done
- Activate MTP
- Prepare finger tamponade equipment
- Set up for oral intubation`,citation:[1,4,6],summary:"Hyperinflate trach cuff to ~50 mL as first maneuver — 85% success rate, temporizing only, prepare for OR",safetyLevel:"critical",images:[{src:"images/tracheo-innominate-fistula/cuff-hyperinflation.svg",alt:"Cuff hyperinflation technique showing tracheostomy cuff inflated to tamponade the innominate artery against the tracheal wall",caption:"Cuff hyperinflation: inflate cuff with ~50 mL air to tamponade the innominate artery. Original work, Kittech Six."}],next:"tif-hyperinflate-result"},{id:"tif-hyperinflate-result",type:"question",module:2,title:"Cuff Hyperinflation Result",body:`**Assess response to cuff hyperinflation.** [1][6]

**Monitor for:**
- Cessation of bleeding
- Reduction in bleeding volume
- Blood in suction catheter

**If bleeding continues:**
- Fistula may be **proximal to the cuff**
- Cuff may not be achieving adequate tamponade
- Proceed to finger tamponade (Utley maneuver)

**If bleeding stops:**
- **DO NOT relax vigilance**
- **DO NOT move the tube**
- Maintain cuff inflation
- Continue to OR for definitive surgery

**Pearl:** The tube is your friend. Do NOT remove unless proceeding to finger tamponade.

Did cuff hyperinflation control the bleeding?`,citation:[1,6],summary:"Assess cuff hyperinflation response; bleeding past cuff means fistula is proximal — proceed to Utley maneuver",options:[{label:"Yes - Bleeding Controlled",description:"Maintain cuff inflation, continue to OR",next:"tif-cuff-success"},{label:"No - Bleeding Continues",description:"Proceed to finger tamponade (Utley maneuver)",next:"tif-finger-tamponade",urgency:"critical"},{label:"Partial - Bleeding Reduced",description:"Consider adding ETT, prepare for finger tamponade",next:"tif-partial-control"}]},{id:"tif-cuff-success",type:"info",module:2,title:"Cuff Hyperinflation Successful",body:`**Bleeding controlled - but this is NOT definitive treatment.** [1][6]

**Maintain strict precautions:**

**DO:**
- Keep cuff hyperinflated
- Keep patient completely still
- Continue surgical preparation
- Maintain MTP activation
- Have finger tamponade equipment ready
- Keep oral ETT at bedside

**DO NOT:**
- Move the tracheostomy tube
- Deflate the cuff
- Suction aggressively or deep through the trach (gentle suction to keep the tube clear of blood and clot is appropriate)
- Send patient for imaging
- Delay surgical consultation

**Remember:** Even successful tamponade can fail with slight tube movement. Re-bleeding can occur at any moment.

**Proceed to OR** for definitive surgical management.`,citation:[1,6],next:"tif-surgical-alert",summary:"Cuff tamponade successful but NOT definitive — do not move tube, suction, or deflate; continue to OR",safetyLevel:"critical"},{id:"tif-partial-control",type:"info",module:2,title:"Partial Bleeding Control",body:`**If bleeding is reduced but not stopped:** [1][6]

**Option 1 - Add oral ETT:**
1. Have assistant continue to add air to trach cuff
2. Perform oral intubation with DEEP advancement
3. ETT cuff should be 2 cm past the stoma site
4. Inflate ETT cuff for additional tamponade
5. This provides backup airway if trach fails

**Option 2 - Replace trach with cuffed ETT through stoma:**
1. Remove tracheostomy tube
2. Insert cuffed ETT through stoma
3. Advance distal to bleeding site
4. Inflate cuff for tamponade

**If bleeding continues despite these measures:**
- Proceed immediately to finger tamponade (Utley maneuver)
- This is a time-critical decision

**Do not delay** if patient is deteriorating.`,citation:[1,6],next:"tif-finger-tamponade",summary:"Partial control: add oral ETT deep past stoma for additional tamponade, or replace trach with cuffed ETT",safetyLevel:"critical"},{id:"tif-finger-tamponade",type:"info",module:3,title:"Finger Tamponade - Utley Maneuver",body:`**The Utley maneuver is THE lifesaving bedside intervention when cuff hyperinflation fails.** [1][7]

**Success rate: >80%** for controlling hemorrhage via direct tamponade. [7]

**CRITICAL RULE:** The provider who performs this maneuver **MUST NOT MOVE THEIR FINGER until the patient is in the OR under surgical care.** [1][7]

**You will be physically attached to this patient during transport to OR.**

**Before starting:**
1. Ensure airway backup plan (oral ETT ready; after laryngectomy or with an obstructed upper airway, oral intubation is impossible, so have a cuffed tube ready to place through the stoma)
2. Have surgical team en route
3. Blood products running or ready
4. OR notified and preparing
5. Transport team assembled`,citation:[1,7],summary:"Utley maneuver is the lifesaving bedside intervention — >80% success; provider stays attached to patient until OR",safetyLevel:"critical",images:[{src:"images/tracheo-innominate-fistula/utley-maneuver.svg",alt:"Utley maneuver technique showing finger inserted through tracheostomy stoma compressing the innominate artery against the posterior sternum",caption:"Utley maneuver: finger through stoma compresses innominate artery against sternum. Original work, Kittech Six."}],next:"tif-utley-technique"},{id:"tif-utley-technique",type:"info",module:3,title:"Utley Maneuver - Step by Step",body:`**Finger Tamponade Technique:** [1][7]

**Step 1 - Secure Airway:**
- Deflate tracheostomy cuff
- Insert cuffed oral ETT **deep** (cuff 2 cm past stoma)
- Inflate ETT cuff
- Confirm ventilation

**Step 2 - Remove Tracheostomy:**
- With airway secured, remove tracheostomy tube
- May need to **extend stoma incision vertically** for access

**Step 3 - Insert Finger:**
- Insert index finger through stoma into **pretracheal space**
- Use blunt dissection to create space if needed
- Advance finger anteriorly

**Step 4 - Compress Artery:**
- Compress innominate artery **anteriorly against posterior sternum/manubrium**
- Apply firm, steady pressure

**Step 5 - External Counter-Pressure:**
- Place thumb in sternal notch
- "Pinch" the artery between finger and thumb

**Step 6 - MAINTAIN PRESSURE:**
- Do NOT release until patient is in OR under surgical care
- You are now attached to this patient`,citation:[1,7],images:[{src:"images/tracheo-innominate-fistula/utley-maneuver.svg",alt:"Utley maneuver step-by-step showing finger through stoma compressing the innominate artery against the posterior sternum",caption:"Utley maneuver: finger through stoma, compress artery anteriorly against sternum. Original work, Kittech Six."}],next:"tif-utley-considerations",summary:"Secure oral ETT first, remove trach, finger through stoma into pretracheal space, compress artery vs sternum",safetyLevel:"critical"},{id:"tif-utley-considerations",type:"info",module:3,title:"Utley Maneuver Considerations",body:`**Practical considerations for finger tamponade:** [1][7]

**Anatomic orientation:**
- Innominate artery crosses anterior to trachea
- Usually at rings 6-9, but can be higher (high-riding variant)
- Your finger compresses artery between itself and sternum

**Stoma too small?**
- Extend incision inferiorly with scalpel
- Blunt dissection of pretracheal space
- You need enough room to maneuver

**Alternative if cannot access pretracheal space:**
- Apply **external pressure at sternal notch**
- Less effective but may temporize

**During transport to OR:**
- Maintain continuous pressure
- Keep patient supine
- IV access must be secure
- Blood products running
- Clear path to OR

**Communication:**
- OR must know you are physically attached to patient
- Surgical team must be ready to take over immediately
- Anesthesia aware of airway situation`,citation:[1,7],next:"tif-surgical-alert",summary:"Extend stoma if too small; external sternal notch pressure as alternative; maintain pressure during OR transport"},{id:"tif-surgical-alert",type:"info",module:4,title:"Surgical Activation",body:`**TIF is a SURGICAL EMERGENCY.** [1][2][8]

**Mortality without surgery: ~100%** [2]
**Mortality with surgery: 50-70%** (but survival is possible) [4]

**Call IMMEDIATELY:**
- CT surgery / Cardiothoracic surgery
- Vascular surgery
- Trauma surgery (depending on institution)
- Anesthesia
- OR charge nurse

**Information for surgical team:**
- Time of tracheostomy placement
- Current bleeding status
- Interventions performed (cuff, finger tamponade)
- Blood products given/running
- Current airway status
- Patient stability

**OR preparation:**
- Sternotomy tray
- Vascular instruments
- Cell saver if available
- Blood products in room
- Perfusion on standby`,citation:[1,2,4,8],next:"tif-surgical-options",summary:"Mortality without surgery ~100%, with surgery 50-70%; call CT surgery/vascular STAT, prepare sternotomy tray",safetyLevel:"critical"},{id:"tif-surgical-options",type:"info",module:4,title:"Surgical Management Options",body:`**Definitive surgical management:** [2][8]

**Standard approach - Median sternotomy:**
1. Median sternotomy (or collar + partial upper sternotomy)
2. Identify innominate artery and fistula
3. **Ligate AND divide** innominate artery proximal and distal to fistula
4. Cover tracheal defect with muscle flap (usually pectoralis major)

**CRITICAL:** Ligation WITHOUT division is **contraindicated** - artery can re-fistulize. [8]

**Endovascular option (emerging):** [4]
- Stent-graft placement across fistula
- 2024 data: Equivalent mortality to open surgery (48.6% both)
- Lower complication rate (30% vs 50%, p=0.045)
- May temporize unstable patients before open repair
- Occlusion balloon can buy time for resuscitation

**Neurological risk of innominate ligation:** [8]
- Up to 10% incidence of right-sided neurological deficit
- Dependent on Circle of Willis retrograde flow
- Vigilant postoperative neuro monitoring required`,citation:[2,4,8],next:"tif-stabilize",summary:"Ligate AND divide innominate artery; ligation alone risks re-fistulization; endovascular stent-graft emerging option",safetyLevel:"critical"},{id:"tif-stabilize",type:"info",module:5,title:"Stabilization",body:`**Resuscitation while preparing for OR:** [1][3]

**Massive Transfusion Protocol:**
- Activate immediately
- Blood products at bedside
- Anticipate massive blood loss (liters)
- 1:1:1 ratio PRBCs:FFP:Platelets

**IV Access:**
- Large-bore IV x2 minimum
- Consider central line if time permits
- Rapid infuser ready

**Airway Management:**
- If trach in place with controlled bleeding: leave it
- If finger tamponade: oral ETT already placed
- Always have backup airway plan

**Medications:**
- Resuscitative medications ready
- TXA if institutional protocol
- Vasopressors if needed for blood pressure

**Team:**
- Multiple providers needed simultaneously
- Airway control AND hemorrhage control
- Respiratory therapy
- Blood bank liaison`,citation:[1,3],next:"tif-donts",summary:"Activate MTP with 1:1:1 ratio, large-bore IV x2, airway backup plan, TXA per protocol"},{id:"tif-donts",type:"info",module:5,title:"Critical DO NOTs",body:`**Actions that can be FATAL in TIF:** [1][3]

**DO NOT:**

1. **Remove the tracheostomy tube** unless proceeding to finger tamponade
   - The tube provides tamponade and airway

2. **Delay for imaging** if clinical suspicion is high
   - CTA/bronchoscopy only 20-30% sensitive
   - Clinical diagnosis is sufficient

3. **Attempt ligation without division**
   - Artery can re-fistulize
   - Must ligate AND divide

4. **Suction aggressively** through trach during active bleeding
   - May dislodge clot
   - May worsen bleeding

5. **Move the patient unnecessarily**
   - Especially with cuff tamponade
   - Direct transport to OR only

6. **Release finger tamponade** before surgical takeover
   - You are committed once you start
   - Maintain until surgeon is ready`,citation:[1,3],next:"tif-disposition",summary:"Never remove trach unless doing Utley; never delay for imaging; never ligate without division; never release finger tamponade",safetyLevel:"critical"},{id:"tif-disposition",type:"result",module:5,title:"Disposition",body:`**All TIF patients go directly to OR.** [1][2]

**There is no observation period for suspected TIF.**

**Disposition pathway:**
1. ED/ICU recognition
2. Immediate hemorrhage control (cuff/finger tamponade)
3. Surgical activation
4. Direct transport to OR
5. Postoperative ICU

**Postoperative considerations:** [8]
- ICU admission mandatory
- Vigilant neuro monitoring (right-sided deficits possible)
- Airway management (likely still intubated)
- Continue blood product resuscitation
- Watch for re-bleeding

**Survival:**
- Only 25-30% of patients who reach OR survive [2]
- Early recognition and intervention improve outcomes
- Sentinel bleed mortality 50% vs no warning 75% [4]

**Pearl:** The best outcome in TIF is recognizing the sentinel bleed and getting to OR before massive hemorrhage.`,recommendation:"Direct transport to OR for definitive surgical management. Postoperative ICU admission. Monitor for neurological deficits and re-bleeding.",confidence:"definitive",citation:[1,2,4,8]}],b=["Recognize Sentinel Bleed","Hyperinflate Cuff","Finger Tamponade","Surgical Alert","Stabilize"],c=[{num:1,text:"ACEP Now. How To Manage Tracheo-Innominate Fistula. acepnow.com"},{num:2,text:"Allan JS, Wright CD. Tracheoinnominate fistula: diagnosis and management. Chest Surg Clin N Am. 2003;13(2):331-341."},{num:3,text:"Jones JW, Reynolds M, Hewitt RL, Drapanas T. Tracheo-innominate artery erosion: successful surgical management. Ann Surg. 1976;184(2):194-204."},{num:4,text:"Ward K, et al. A Systematic Review of Mortality Associations in Patients who Develop Tracheoinnominate Artery Fistula Following Tracheostomy. Am Surg. 2024;90(6):1648-1656. PMID 38217444. Percentages from: Ward K, et al. J Vasc Surg. 2023;77(6):e164. doi:10.1016/j.jvs.2023.03.226"},{num:5,text:"Epstein SK. Late complications of tracheostomy. Respir Care. 2005;50(4):542-549."},{num:6,text:"Kondajji A, et al. Emergent Management of a Tracheoinnominate Fistula in the Community Hospital Setting. Cureus. 2020;12(6):e8403. doi:10.7759/cureus.8403"},{num:7,text:"Utley JR, et al. Definitive management of innominate artery hemorrhage complicating tracheostomy. JAMA. 1972;220(4):577-579."},{num:8,text:"Ailawadi G. Technique for Managing Tracheo-Innominate Artery Fistula. Oper Tech Thorac Cardiovasc Surg. 2009;14(1):66-72. doi:10.1053/j.optechstcvs.2009.02.003"}],d=[{text:"Bleeding 3 days to 6 weeks post-tracheostomy = TIF until proven otherwise",nodeId:"tif-timing-check"},{text:"Sentinel bleed precedes massive hemorrhage by 24-48 hours - ACT IMMEDIATELY",nodeId:"tif-sentinel-bleed"},{text:"HYPERINFLATE CUFF FIRST - add ~50 mL air, 85% success rate",nodeId:"tif-hyperinflate"},{text:"If cuff fails: Utley maneuver (finger through stoma, compress artery vs sternum)",nodeId:"tif-finger-tamponade"},{text:"Once finger tamponade started, DO NOT release until surgeon takes over in OR",nodeId:"tif-utley-technique"},{text:"DO NOT remove tracheostomy tube unless proceeding to finger tamponade",nodeId:"tif-donts"},{text:"DO NOT delay treatment for imaging - CTA/bronchoscopy only 20-30% sensitive",nodeId:"tif-sentinel-bleed"},{text:"Surgical ligation must include DIVISION of artery - ligation alone risks re-fistulization",nodeId:"tif-surgical-options"},{text:"Call CT surgery/vascular surgery STAT - mortality without surgery approaches 100%",nodeId:"tif-surgical-alert"}];export{a as TRACHEO_INNOMINATE_FISTULA_NODES,b as TRACHEO_INNOMINATE_FISTULA_MODULE_LABELS,d as TRACHEO_INNOMINATE_FISTULA_CRITICAL_ACTIONS,c as TRACHEO_INNOMINATE_FISTULA_CITATIONS};
