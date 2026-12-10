/* Course content, part 2: modules 5-9. */
window.MODULES = window.MODULES || [];

window.MODULES.push({
id:'sched', num:5, domain:'process', hours:5, capm:true,
title:'Schedule and the critical path',
summary:'Activities, dependencies, estimating, the critical path method, schedule compression, resource optimization and agile release planning.',
objectives:[
 'Sequence activities using the precedence diagramming method and dependency types',
 'Estimate durations with analogous, parametric, three-point and bottom-up techniques',
 'Perform forward and backward passes to find float and the critical path',
 'Choose between crashing, fast tracking, leveling and smoothing',
 'Forecast agile delivery with velocity and timeboxes'
],
sections:[
{h:'From work packages to activities', body:`
<p>The <b>schedule management plan</b> sets the scheduling method and tool, units of measure, level of accuracy, control thresholds and rules of performance measurement.</p>
<p><b>Define Activities</b> decomposes work packages into <b>activities</b>: the actions needed to produce the deliverables. Outputs include the activity list, activity attributes and the <b>milestone list</b>. A <b>milestone</b> is a significant point or event with <b>zero duration</b>.</p>
<p><b>Sequence Activities</b> uses the <b>precedence diagramming method (PDM)</b>, drawing activities as nodes (activity-on-node) connected by four relationship types:</p>
<ul>
<li><b>Finish-to-start (FS)</b>: B can't start until A finishes. By far the most common.</li>
<li><b>Start-to-start (SS)</b>: B can't start until A starts (pour concrete / level concrete).</li>
<li><b>Finish-to-finish (FF)</b>: B can't finish until A finishes (write document / edit document).</li>
<li><b>Start-to-finish (SF)</b>: B can't finish until A starts (old guard shift ends only when new shift starts). Rare.</li>
</ul>
<p>A <b>lead</b> lets a successor start early (overlap); a <b>lag</b> forces a delay (wait 3 days for concrete to cure).</p>
<p>Dependencies are classified as <b>mandatory</b> (hard logic, inherent in the work or contractually required), <b>discretionary</b> (soft, preferred or best-practice logic), <b>external</b> (involve non-project activities, such as a permit) and <b>internal</b> (within the project's control).</p>
<div class="lens"><p>Fast tracking can only overlap activities with discretionary dependencies. You cannot fast track a mandatory dependency: you cannot paint a wall before it is built.</p></div>`},
{h:'Estimating durations', body:`
<ul>
<li><b>Analogous</b> (top-down): uses a similar past project. Quick and cheap, less accurate. Good early with limited detail.</li>
<li><b>Parametric</b>: uses a statistical relationship (for example 25 m² per crew-day × 1,000 m²). Accurate when the model is sound.</li>
<li><b>Three-point</b>: uses optimistic (O), most likely (M) and pessimistic (P) estimates.
 <br>Triangular: (O + M + P) / 3. Beta / PERT: (O + 4M + P) / 6. Standard deviation (PERT): (P − O) / 6.</li>
<li><b>Bottom-up</b>: estimate the lowest-level components and roll up. Most accurate, most time-consuming.</li>
</ul>
<p>Estimates are improved by expert judgment, alternatives analysis, reserve analysis (contingency for known risks) and team-based estimating (planning poker in agile).</p>
<div class="tip"><p><b>Parkinson's law</b>: work expands to fill the time available. <b>Student syndrome</b>: people start at the last possible moment. Both argue for honest estimates and visible progress, not padding every task.</p></div>`},
{h:'The critical path method', body:`
<p>The <b>critical path</b> is the longest path through the network; it determines the shortest possible project duration. Activities on it have zero total float in a normally constructed schedule.</p>
<ul>
<li><b>Forward pass</b> (left to right): Early Start (ES) = the largest Early Finish of all predecessors. Early Finish (EF) = ES + duration.</li>
<li><b>Backward pass</b> (right to left): Late Finish (LF) = the smallest Late Start of all successors (the last activity's LF = project end). Late Start (LS) = LF − duration.</li>
<li><b>Total float</b> = LS − ES (or LF − EF): how long an activity can slip without delaying the project end.</li>
<li><b>Free float</b> = ES of the earliest successor − EF of the activity: how long it can slip without delaying any successor.</li>
</ul>
<div class="ex"><p>A saw-line upgrade during a planned shutdown, where every day of downtime costs production. A, teardown and lockout (3 days) → B, new edger foundations (4) and C, rewire the control panel (2). B → D, set and align the new edger (5). C → E, program the PLC and optimizer (3). D and E → F, commission and test cut (2).</p>
<p>Path A-B-D-F = 3+4+5+2 = <b>14 days</b> (critical). Path A-C-E-F = 3+2+3+2 = 10 days.</p>
<p>Forward pass: A 0–3, B 3–7, C 3–5, D 7–12, E 5–8, F starts at max(12, 8) = 12, ends 14. Backward pass from 14: F 12–14, D 7–12, E LS = 12−3 = 9, C LF = 9, LS = 7. Total float of C and E = 4 days. Load this network into the lab below and try changing durations.</p></div>
<p>This course counts days from 0 (ES of the first activity = 0). Some textbooks start at day 1 and subtract one from each finish; the float and the critical path come out the same. <b>Negative float</b> means the schedule cannot meet an imposed date without action. A <b>near-critical path</b> has very little float and deserves monitoring too.</p>`},
{h:'Compression and resource optimization', body:`
<p>When the schedule is too long, <b>compress</b> the critical path:</p>
<ul>
<li><b>Crashing</b>: add resources (overtime, extra crew) to critical activities. It <i>increases cost</i>. Crash the critical activity with the lowest crash cost per day first, and recheck the critical path after every step, because a new path may become critical.</li>
<li><b>Fast tracking</b>: perform activities in parallel that were planned in sequence. It <i>increases risk</i> and possible rework, and works only on discretionary dependencies.</li>
</ul>
<p>When resources are overallocated, <b>optimize</b> them:</p>
<ul>
<li><b>Resource leveling</b>: adjust start and finish dates to balance demand with supply. It <i>can change the critical path</i> and usually extends the schedule.</li>
<li><b>Resource smoothing</b>: adjust activities only within their float so the critical path and end date do not change. It may not fully resolve overallocation.</li>
</ul>
<div class="lens"><p>"The sponsor needs it sooner and has money but no tolerance for risk": crash. "No extra budget, can tolerate some risk": fast track. Either way, compress the <i>critical</i> path; shortening a non-critical activity buys nothing.</p></div>`},
{h:'Agile and hybrid scheduling', body:`
<p>Adaptive projects schedule with fixed <b>timeboxes</b> (iterations or sprints, often 1–4 weeks) and let scope flex. Key ideas:</p>
<ul>
<li><b>Release planning</b> sets a horizon of several iterations; <b>iteration planning</b> commits to a sprint goal and selected backlog items.</li>
<li><b>Velocity</b> is the amount of work (usually story points) a team completes per iteration. Use the average of recent sprints to forecast: sprints needed = remaining backlog ÷ average velocity.</li>
<li>Velocity is a team planning tool, not a productivity score. Never compare velocities between teams; story points are relative to each team.</li>
<li><b>Kanban / flow</b>-based scheduling pulls work as capacity allows, measuring <b>cycle time</b> and <b>throughput</b> rather than fixed iterations.</li>
<li><b>On-demand scheduling</b> and continuous delivery release value whenever it is ready.</li>
</ul>
<p>Hybrid schedules often show predictive milestones (regulatory approvals, hardware deliveries) with agile iterations in between.</p>
<p>Schedule presentations: <b>Gantt (bar) charts</b> for teams, <b>milestone charts</b> for executives, <b>network diagrams</b> for logic and critical path analysis.</p>`}
],
labs:[{type:'cpm', title:'Critical path calculator'},{type:'pert', title:'Three-point estimating'}],
reflect:[
'Think of a project that finished late. Was the delay on the critical path? What did people do that was effectively crashing or fast tracking, and what did it cost?',
'Which estimating technique does your organization use most? When would a different technique give a better estimate?',
'Using the lab, change one activity\'s duration so the critical path switches. Write down what you changed and what that teaches you about monitoring near-critical paths.'
],
terms:[
['Milestone','A significant point or event in a project, with zero duration.'],
['Precedence diagramming method (PDM)','Technique representing activities as nodes linked by logical relationships (FS, SS, FF, SF).'],
['Finish-to-start (FS)','Relationship where a successor cannot start until a predecessor finishes. The most common.'],
['Lead','Amount of time a successor can be advanced (overlap) relative to its predecessor.'],
['Lag','Amount of time a successor must be delayed relative to its predecessor.'],
['Mandatory dependency','Hard logic: required by contract or inherent in the nature of the work.'],
['Discretionary dependency','Soft or preferred logic established by best practice; can be changed for fast tracking.'],
['Critical path','The longest sequence of activities through the network; determines the shortest possible project duration.'],
['Total float','Time an activity can be delayed without delaying the project finish date (LS − ES).'],
['Free float','Time an activity can be delayed without delaying the early start of any successor.'],
['Crashing','Compressing the schedule by adding resources to critical activities, at increased cost.'],
['Fast tracking','Compressing the schedule by performing activities in parallel, at increased risk.'],
['Resource leveling','Adjusting dates to balance resource demand with supply; can extend the critical path.'],
['Resource smoothing','Adjusting activities within their float so the critical path is unchanged.'],
['PERT estimate','Beta distribution estimate: (O + 4M + P) / 6.'],
['Analogous estimating','Estimating using historical data from a similar activity or project.'],
['Parametric estimating','Estimating using a statistical relationship between variables, such as cost per square metre.'],
['Velocity','Amount of work a team completes in an iteration, used to forecast future delivery.'],
['Timebox','A fixed period of time to complete work, such as a two-week sprint.']
],
quiz:[
{q:'A saw-line shutdown has these activities: A(3) start; B(4) and C(2) follow A; D(5) follows B; E(3) follows C; F(2) follows D and E. What is the project duration?',o:['10 days','12 days','14 days','19 days'],a:2,x:'Path A-B-D-F = 14 days is the longest path; A-C-E-F = 10 days.'},
{q:'Using the same network (A3, B4, C2, D5, E3, F2), what is the total float of activity E?',o:['0 days','2 days','4 days','6 days'],a:2,x:'E: ES 5, EF 8. Backward pass: F LS 12, so E LF 12, LS 9. Float = 9 − 5 = 4.'},
{q:'An activity has optimistic 4 days, most likely 7 days and pessimistic 16 days. What is the PERT estimate?',o:['7 days','8 days','9 days','9.5 days'],a:1,x:'(4 + 4×7 + 16) / 6 = 48 / 6 = 8 days. Standard deviation = (16 − 4) / 6 = 2.'},
{q:'The sponsor needs the project finished two weeks earlier. Budget is available but the sponsor will not accept additional risk. What should you do?',o:['Fast track critical activities','Crash critical activities','Crash non-critical activities','Apply resource leveling'],a:1,x:'Crashing adds cost but not the rework risk of fast tracking. Only critical activities shorten the project.'},
{q:'Concrete must cure for five days before framing can start. How is this BEST modeled?',o:['A lead of 5 days','A finish-to-start relationship with a 5-day lag','A start-to-start relationship','A discretionary dependency'],a:1,x:'Curing is a forced wait between finishing one activity and starting the next: an FS relationship with lag.'},
{q:'After resource leveling, the project end date moves out by one week. Why?',o:['Leveling only affects non-critical activities','Leveling can change the critical path when resources are limited','The team estimated incorrectly','Smoothing was used instead'],a:1,x:'Leveling resolves overallocation even if it delays the schedule, potentially changing the critical path. Smoothing would stay within float.'},
{q:'Your schedule shows −6 days of float on the critical path. What does this mean?',o:['The project is six days ahead','The project cannot meet its required finish date without corrective action','Six activities are critical','Float has been used by non-critical activities'],a:1,x:'Negative float means the planned dates cannot meet an imposed deadline; compression or replanning is needed.'},
{q:'A team\'s last four sprints delivered 28, 32, 30 and 30 points. The remaining release backlog is 240 points. About how many sprints remain?',o:['6','8','10','12'],a:1,x:'Average velocity is 30; 240 ÷ 30 = 8 sprints.'},
{q:'Early in planning, with only limited information, management wants a quick duration estimate. Which technique is MOST appropriate?',o:['Bottom-up','Parametric','Analogous','Monte Carlo simulation'],a:2,x:'Analogous estimating is fast and uses historical similar projects, suitable when detail is limited.'},
{q:'Which statement about fast tracking is TRUE?',o:['It always increases cost more than crashing','It overlaps activities with discretionary dependencies and increases risk','It applies to mandatory dependencies','It reduces the number of activities'],a:1,x:'Fast tracking runs sequential activities in parallel where logic is discretionary, raising the risk of rework.'}
]
});

window.MODULES.push({
id:'cost', num:6, domain:'process', hours:5, capm:true,
title:'Cost and earned value management',
summary:'Estimating, building the cost baseline and budget with reserves, and measuring performance with earned value.',
objectives:[
 'Distinguish estimate types and their accuracy ranges',
 'Assemble a cost baseline and project budget, placing contingency and management reserves correctly',
 'Calculate and interpret all earned value measures',
 'Forecast estimate at completion under different assumptions',
 'Explain cost tracking in agile projects'
],
sections:[
{h:'Estimating costs', body:`
<p>Cost estimates are developed with the same techniques as durations (analogous, parametric, bottom-up, three-point) plus <b>vendor bid analysis</b> and <b>cost of quality</b>. Estimates are refined as the project progresses:</p>
<ul>
<li><b>Rough order of magnitude (ROM)</b>: −25% to +75%, used at initiation.</li>
<li><b>Budget estimate</b>: about −10% to +25%.</li>
<li><b>Definitive estimate</b>: −5% to +10%, once the work is well defined.</li>
</ul>
<p>Other cost concepts: <b>direct</b> costs (attributable to the project, such as team wages) versus <b>indirect</b> costs (shared overhead, such as office rent); <b>fixed</b> versus <b>variable</b> costs; <b>life cycle costing</b> (total cost of ownership including operations and disposal); and <b>value engineering</b> (achieving the same function at lower cost).</p>`},
{h:'Building the budget', body:`
<p>Budgets are built bottom up and include reserves in two different places:</p>
<ol>
<li>Activity cost estimates are summed into work package estimates.</li>
<li><b>Contingency reserves</b> are added for identified risks ("known-unknowns"). They are part of the <b>cost baseline</b> and the PM can usually use them as planned risks occur.</li>
<li>Work packages roll into control accounts; together with contingency they form the <b>cost baseline</b> (the time-phased budget, often drawn as an S-curve).</li>
<li><b>Management reserve</b> is added for unidentified risks ("unknown-unknowns"). It is <i>not</i> in the cost baseline but <i>is</i> in the <b>project budget</b>. Using it normally requires management approval and a change to the baseline.</li>
</ol>
<p><b>Funding limit reconciliation</b> compares planned spending with funding limits and may reschedule work to smooth cash flow. Funding is often released in steps, not continuously.</p>
<div class="lens"><p>Project budget = cost baseline + management reserve. Cost baseline = work package estimates + contingency reserves. Earned value is measured against the cost baseline (BAC), never against the management reserve.</p></div>`},
{h:'Earned value fundamentals', body:`
<p>Earned value management (EVM) integrates scope, schedule and cost to measure performance objectively. Three values are measured at a status date:</p>
<ul>
<li><b>Planned value (PV)</b>: the authorized budget for the work <i>scheduled</i> to be done by now.</li>
<li><b>Earned value (EV)</b>: the budgeted value of the work <i>actually completed</i> (% complete × BAC).</li>
<li><b>Actual cost (AC)</b>: what the completed work <i>actually cost</i>.</li>
</ul>
<p><b>Budget at completion (BAC)</b> is the total cost baseline.</p>
<div class="scroll"><table>
<thead><tr><th>Measure</th><th>Formula</th><th>Reading</th></tr></thead>
<tbody>
<tr><td>Cost variance (CV)</td><td>EV − AC</td><td>Negative = over budget</td></tr>
<tr><td>Schedule variance (SV)</td><td>EV − PV</td><td>Negative = behind schedule</td></tr>
<tr><td>Cost performance index (CPI)</td><td>EV ÷ AC</td><td>Below 1 = over budget</td></tr>
<tr><td>Schedule performance index (SPI)</td><td>EV ÷ PV</td><td>Below 1 = behind schedule</td></tr>
</tbody></table></div>
<p>Memory hook: <b>EV comes first</b> in every formula. Negative or below one is bad; positive or above one is good.</p>
<div class="ex"><p>A kiln control retrofit has BAC = $100,000 over 10 months. At month 5, 50% of the work was planned, 40% is done and $50,000 has been spent.</p>
<p>PV = $50,000; EV = 40% × 100,000 = $40,000; AC = $50,000.<br>CV = 40 − 50 = −$10,000 (over budget). SV = 40 − 50 = −$10,000 (behind).<br>CPI = 40/50 = 0.80: each dollar spent earns 80 cents of work. SPI = 0.80: progressing at 80% of plan.</p></div>`},
{h:'Forecasting', body:`
<p><b>Estimate at completion (EAC)</b> depends on what you believe about future performance:</p>
<ul>
<li>Current cost performance will continue (typical): <b>EAC = BAC ÷ CPI</b>.</li>
<li>The variance was a one-off; future work at budgeted rate (atypical): <b>EAC = AC + (BAC − EV)</b>.</li>
<li>Both cost and schedule performance will influence the rest: <b>EAC = AC + [(BAC − EV) ÷ (CPI × SPI)]</b>.</li>
<li>The original plan is no longer valid: <b>EAC = AC + bottom-up ETC</b>.</li>
</ul>
<p><b>Estimate to complete (ETC)</b> = EAC − AC. <b>Variance at completion (VAC)</b> = BAC − EAC (negative = expected overrun).</p>
<p><b>To-complete performance index (TCPI)</b> is the CPI you must achieve on the remaining work to hit a target: <b>(BAC − EV) ÷ (BAC − AC)</b> to finish on the original budget, or (BAC − EV) ÷ (EAC − AC) to finish at an approved EAC. A TCPI above 1 means you must perform better than planned.</p>
<div class="ex"><p>Continuing the example: EAC = 100,000 ÷ 0.8 = $125,000. ETC = 125 − 50 = $75,000. VAC = 100 − 125 = −$25,000. TCPI = (100 − 40) ÷ (100 − 50) = 1.20, meaning the team must earn $1.20 of work per dollar from now on, which is unlikely without changes.</p></div>
<div class="tip"><p>SPI drifts back toward 1.0 at the end of a late project because eventually all work is earned (EV = PV = BAC). For late-stage schedule analysis, look at the critical path or earned schedule, not SPI alone.</p></div>`},
{h:'Cost in agile projects', body:`
<p>Agile teams usually have a stable cost per iteration (team size × duration), so budget questions turn into scope questions: how much value can we deliver for this spend? Useful measures include <b>burn rate</b> (cost per sprint), <b>cost per story point</b>, and agile EVM, which uses completed story points against planned points to compute EV. Funding may be allocated incrementally per release, with go/no-go decisions based on value delivered.</p>`}
],
labs:[{type:'evm', title:'Earned value simulator'}],
reflect:[
'Your CPI is 0.85. Write the two-paragraph update you would give the sponsor, including what you believe caused it and a realistic EAC.',
'Where does your organization keep contingency and management reserve, if at all? What problems arise when reserves are hidden inside estimates (padding)?',
'Explain to a non-project person, in plain language, what EV means. Put the explanation in your notes.'
],
terms:[
['Planned value (PV)','Authorized budget assigned to scheduled work.'],
['Earned value (EV)','Measure of work performed expressed in terms of the budget authorized for that work.'],
['Actual cost (AC)','Realized cost incurred for the work performed.'],
['Budget at completion (BAC)','Sum of all budgets established for the work to be performed; the total cost baseline.'],
['Cost variance (CV)','EV − AC. Negative means over budget.'],
['Schedule variance (SV)','EV − PV. Negative means behind schedule.'],
['CPI','Cost performance index, EV ÷ AC. Below 1 means over budget.'],
['SPI','Schedule performance index, EV ÷ PV. Below 1 means behind schedule.'],
['Estimate at completion (EAC)','Expected total cost of completing all work; typically BAC ÷ CPI.'],
['Estimate to complete (ETC)','Expected cost to finish the remaining work; EAC − AC.'],
['Variance at completion (VAC)','BAC − EAC; projected budget surplus or deficit.'],
['TCPI','To-complete performance index: required cost efficiency on remaining work, (BAC − EV) ÷ (BAC − AC).'],
['Contingency reserve','Budget within the cost baseline for identified risks (known-unknowns).'],
['Management reserve','Budget outside the cost baseline for unidentified risks (unknown-unknowns); requires approval to use.'],
['Cost baseline','Approved time-phased budget, excluding management reserve.'],
['Rough order of magnitude (ROM)','Early estimate with an accuracy of about −25% to +75%.'],
['Life cycle costing','Considering total cost of ownership, including operation, maintenance and disposal.']
],
quiz:[
{q:'BAC is $200,000. PV is $80,000, EV is $70,000 and AC is $90,000. What is the project status?',o:['Ahead of schedule and under budget','Behind schedule and over budget','Behind schedule and under budget','Ahead of schedule and over budget'],a:1,x:'SV = 70 − 80 = −10k (behind). CV = 70 − 90 = −20k (over). CPI 0.78, SPI 0.875.'},
{q:'BAC is $500,000 and the current CPI is 0.8. If current performance continues, what is the EAC?',o:['$400,000','$580,000','$625,000','$650,000'],a:2,x:'EAC = BAC ÷ CPI = 500,000 ÷ 0.8 = $625,000.'},
{q:'BAC is $400,000, EV is $100,000 and AC is $120,000. The overrun was caused by a one-time equipment failure that will not recur. What is the EAC?',o:['$420,000','$480,000','$500,000','$520,000'],a:0,x:'Atypical variance: EAC = AC + (BAC − EV) = 120 + 300 = $420,000.'},
{q:'BAC is $100,000, EV is $40,000 and AC is $50,000. What is the TCPI to finish within BAC?',o:['0.83','1.00','1.20','1.50'],a:2,x:'TCPI = (BAC − EV) ÷ (BAC − AC) = 60,000 ÷ 50,000 = 1.20.'},
{q:'Where is the management reserve held?',o:['Inside the cost baseline','Inside each work package','In the project budget but outside the cost baseline','In the contingency reserve'],a:2,x:'Management reserve covers unknown-unknowns and is part of the project budget, not the cost baseline.'},
{q:'A project has SPI 1.10 and CPI 0.90. Which statement is correct?',o:['Ahead of schedule and over budget','Behind schedule and under budget','Ahead of schedule and under budget','Behind schedule and over budget'],a:0,x:'SPI above 1 means ahead; CPI below 1 means over budget, perhaps from overtime used to get ahead.'},
{q:'An estimate is made during initiation with very limited information. What accuracy range is typical?',o:['−5% to +10%','−10% to +25%','−25% to +75%','±1%'],a:2,x:'A rough order of magnitude estimate is typically −25% to +75%.'},
{q:'The VAC is −$40,000. What does this mean?',o:['The project is expected to finish $40,000 under budget','The project is expected to finish $40,000 over budget','The project has spent $40,000 more than planned to date','The schedule is 40 days late'],a:1,x:'VAC = BAC − EAC; a negative VAC is a projected overrun at completion.'},
{q:'A building project is estimated at $1,200 per square metre for 500 m². Which technique is this?',o:['Analogous','Parametric','Bottom-up','Three-point'],a:1,x:'A statistical rate multiplied by a quantity is parametric estimating.'},
{q:'An identified risk occurs and the PM uses part of the contingency reserve as planned. What is needed?',o:['A change request to the CCB to use management reserve','Nothing beyond normal reporting, since contingency is in the baseline for this purpose','Rebaselining the project','Sponsor approval to change the charter'],a:1,x:'Contingency reserves are part of the cost baseline for identified risks; using them as planned is within the PM\'s control. Management reserve needs approval.'}
]
});

window.MODULES.push({
id:'qual', num:7, domain:'process', hours:3, capm:true,
title:'Quality',
summary:'Quality versus grade, the cost of quality, planning, managing and controlling quality, and the seven basic quality tools.',
objectives:[
 'Distinguish quality from grade and precision from accuracy',
 'Classify costs of conformance and nonconformance',
 'Differentiate Plan Quality Management, Manage Quality and Control Quality',
 'Read control charts, Pareto charts and cause-and-effect diagrams',
 'Apply agile quality practices'
],
sections:[
{h:'Quality ideas you must know', body:`
<p><b>Quality</b> is the degree to which a set of inherent characteristics fulfils requirements. <b>Grade</b> is a category assigned to products with the same functional use but different technical characteristics. Lumber makes this concrete: a #2 stud is a lower grade than Select Structural, and that is fine if #2 is what the customer ordered. A pack sold as #2 that fails the grading rules, or arrives too wet, is a quality problem. Low grade can be fine; low quality never is.</p>
<p><b>Precision</b> means repeated measurements are close to each other; <b>accuracy</b> means the measured value is close to the true value. You can be precise but inaccurate (tight grouping, wrong spot).</p>
<p>Foundational thinkers whose ideas appear on the exam:</p>
<ul>
<li><b>W. Edwards Deming</b>: Plan-Do-Check-Act (PDCA) cycle; management is responsible for most quality problems.</li>
<li><b>Joseph Juran</b>: fitness for use; the Pareto principle applied to quality (vital few, trivial many).</li>
<li><b>Philip Crosby</b>: zero defects; "quality is free"; prevention over inspection.</li>
<li><b>Kaizen</b>: continuous small improvements. <b>Six Sigma</b>: reducing variation (DMAIC). <b>Lean</b>: eliminating waste.</li>
</ul>
<div class="lens"><p>PMI's position: <b>prevention over inspection</b>. Building quality in is cheaper than inspecting defects out. Management is responsible for providing the resources to achieve quality; everyone is responsible for quality.</p></div>`},
{h:'Cost of quality', body:`
<p>The <b>cost of quality (COQ)</b> is the total cost of all efforts related to quality over the product life cycle.</p>
<div class="scroll"><table>
<thead><tr><th>Cost of conformance (money spent to avoid failures)</th><th>Cost of nonconformance (money spent because of failures)</th></tr></thead>
<tbody>
<tr><td><b>Prevention</b>: training, documenting processes, equipment, time to do it right</td><td><b>Internal failure</b> (found by the project): rework, scrap</td></tr>
<tr><td><b>Appraisal</b>: testing, inspections, destructive testing loss</td><td><b>External failure</b> (found by the customer): liabilities, warranty work, lost business, reputation</td></tr>
</tbody></table></div>
<p>External failures are the most expensive. Investing in prevention usually lowers total COQ. Decisions about warranty and product life also cut across the project/operations boundary.</p>`},
{h:'Plan, manage and control quality', body:`
<ul>
<li><b>Plan Quality Management</b> identifies quality requirements and standards and documents how compliance will be demonstrated (quality management plan, quality metrics). Techniques: benefit-cost analysis, COQ, test and inspection planning, design of experiments.</li>
<li><b>Manage Quality</b> (formerly quality assurance) translates the plan into executable quality activities and checks that the <i>processes</i> are being followed and are effective. Tools: <b>quality audits</b>, process analysis, design for X, root cause analysis. It is about process, and everyone's responsibility.</li>
<li><b>Control Quality</b> monitors and records the results of quality activities on the <i>product</i> to verify that deliverables are correct. Tools: inspection, testing, statistical sampling, checksheets, control charts. Output: verified deliverables.</li>
</ul>
<p><b>Statistical sampling</b> inspects a representative subset rather than every unit. <b>Attribute sampling</b> asks pass/fail; <b>variable sampling</b> measures on a continuous scale.</p>
<div class="lens"><p>Process question (are we doing things the right way?) → Manage Quality. Product question (is this deliverable right?) → Control Quality.</p></div>`},
{h:'The seven basic quality tools', body:`
<ul>
<li><b>Cause-and-effect diagram</b> (Ishikawa, fishbone): traces a problem back to root causes, often grouped into categories such as methods, machines, materials, people, measurement and environment. "Five whys" is a related technique.</li>
<li><b>Flowchart</b>: shows process steps and decision points; useful to find where defects enter.</li>
<li><b>Checksheet</b> (tally sheet): organizes data collection.</li>
<li><b>Pareto chart</b>: a sorted bar chart of defect categories with a cumulative line. Focus on the few causes producing most problems (80/20).</li>
<li><b>Histogram</b>: shows the distribution of a variable.</li>
<li><b>Control chart</b>: shows process stability over time against a mean and control limits.</li>
<li><b>Scatter diagram</b>: shows the correlation between two variables.</li>
</ul>
<h4>Reading a control chart</h4>
<p><b>Control limits</b> (upper and lower, typically ±3 standard deviations from the mean) are calculated from the process and show its natural variation. <b>Specification limits</b> come from the customer's requirements. A process is <b>out of control</b> when:</p>
<ul><li>a point falls outside a control limit, or</li>
<li>the <b>rule of seven</b> applies: seven consecutive points on one side of the mean (a non-random pattern), or</li>
<li>other non-random patterns appear, such as a steady trend.</li></ul>
<p>An out-of-control process has a special (assignable) cause that should be investigated. Random variation within limits has common causes and should not be "fixed" point by point.</p>`},
{h:'Quality in agile teams', body:`
<p>Agile teams build quality in continuously: a strong <b>Definition of Done</b>, <b>test-driven development</b> (write the test first), <b>continuous integration</b>, pair programming, automated testing, frequent reviews with stakeholders and <b>retrospectives</b> that improve the process every iteration. Small batches surface defects earlier, when they are cheapest to fix.</p>`}
],
labs:[{type:'control', title:'Is the process in control?'},
{type:'sorter', title:'Classify the cost of quality', intro:'Where does each cost belong?',
buckets:['Prevention','Appraisal','Internal failure','External failure'],
items:[
['Training sawyers on the new cutting procedure',0,'Spent to prevent defects.'],
['Checking moisture content on a sample of kiln-dried packs',1,'Measuring conformance.'],
['Re-running boards through the planer after they came off out of tolerance',2,'Failure caught before the customer saw it.'],
['Credits paid to a customer for off-grade lumber',3,'Failure found by the customer.'],
['Writing clear saw-change work instructions',0,'Prevention through process documentation.'],
['Chipping boards that failed grade before shipping',2,'Internal failure.'],
['Losing a distributor after repeated moisture complaints',3,'External failure: lost business and reputation.'],
['Running a third-party grade-stamp audit',1,'Appraisal activity.']
]}],
reflect:[
'Describe a quality failure you have seen. Was it caught internally or by the customer? What prevention activity would have stopped it, and roughly what would it have cost?',
'Is your organization more prevention-minded or inspection-minded? Give evidence.',
'Pick a recurring problem at work and sketch a fishbone diagram in your notes with at least four categories of causes.'
],
terms:[
['Quality','Degree to which a set of inherent characteristics fulfils requirements.'],
['Grade','Category for products with the same functional use but different technical characteristics.'],
['Cost of quality','All costs incurred over the product life by investment in preventing nonconformance, appraising conformance and failing to meet requirements.'],
['Cost of conformance','Prevention and appraisal costs.'],
['Cost of nonconformance','Internal and external failure costs.'],
['Manage Quality','Translating the quality plan into executable activities and auditing processes; formerly quality assurance.'],
['Control Quality','Monitoring and recording results of quality activities to verify deliverables are correct.'],
['Quality audit','Structured, independent review to determine whether project activities comply with policies and procedures.'],
['Control chart','Chart showing process data over time against a mean and upper and lower control limits.'],
['Rule of seven','Seven consecutive points on one side of the mean indicate a process out of control.'],
['Pareto chart','Sorted bar chart showing which causes generate the most defects (80/20).'],
['Ishikawa diagram','Cause-and-effect (fishbone) diagram used to trace a problem to root causes.'],
['Specification limits','Customer-defined acceptable limits for a product characteristic.'],
['PDCA','Plan-Do-Check-Act improvement cycle popularized by Deming.'],
['Attribute sampling','Sampling where the result either conforms or does not (pass/fail).']
],
quiz:[
{q:'A control chart shows seven consecutive measurements above the mean, all within control limits. What should the PM conclude?',o:['The process is in control','The process is out of control and should be investigated','The specification limits are wrong','More samples are required before any action'],a:1,x:'The rule of seven: seven consecutive points on one side of the mean is non-random and signals an assignable cause.'},
{q:'A mill ships #3 common boards that consistently meet every grading rule and moisture specification for that grade. How would you describe them?',o:['Low quality, low grade','High quality, low grade','High quality, high grade','Low quality, high grade'],a:1,x:'Grade is the category; quality is meeting the requirements for it. Boards that reliably meet #3 rules are high quality, low grade.'},
{q:'Which is a cost of conformance?',o:['Rework','Warranty claims','Training','Scrap'],a:2,x:'Training is prevention, a cost of conformance. The others are failure costs.'},
{q:'A planer mill wants to focus improvement efforts on the defect types (wane, skip, snipe, split) that cause the most downgrades. Which tool is BEST?',o:['Scatter diagram','Pareto chart','Flowchart','Control chart'],a:1,x:'A Pareto chart ranks causes by frequency so the vital few can be addressed.'},
{q:'An independent review finds that the team is not following the organization\'s code review procedure. Which process is this part of?',o:['Control Quality','Manage Quality','Validate Scope','Plan Quality Management'],a:1,x:'Quality audits examine whether processes are followed: Manage Quality.'},
{q:'The team needs to know whether log diameter correlates with lumber recovery. Which tool should they use?',o:['Histogram','Scatter diagram','Fishbone diagram','Checksheet'],a:1,x:'Scatter diagrams show the relationship between two variables.'},
{q:'What is the main difference between control limits and specification limits?',o:['They are the same thing','Control limits come from the process; specification limits come from customer requirements','Specification limits are always wider','Control limits are set by the customer'],a:1,x:'Control limits reflect natural process variation (often ±3σ); specification limits reflect what the customer requires.'},
{q:'Repeated measurements of a part are tightly clustered but consistently 2 mm off the true value. The measurements are:',o:['Accurate but not precise','Precise but not accurate','Both precise and accurate','Neither precise nor accurate'],a:1,x:'Tight clustering is precision; being off target is inaccuracy.'},
{q:'Which statement reflects PMI\'s view of quality?',o:['Quality is inspected in at the end','Prevention is preferred over inspection','The quality department alone is responsible for quality','Higher grade always means higher quality'],a:1,x:'Prevention over inspection: it is cheaper to avoid defects than to find and fix them.'}
]
});

window.MODULES.push({
id:'team', num:8, domain:'people', hours:5, capm:true,
title:'Leading teams and managing resources',
summary:'Building, developing and leading high-performing teams: planning resources, team development, motivation, leadership, power and conflict.',
objectives:[
 'Plan resources with RACI charts and team charters',
 'Recognize Tuckman\'s stages and lead appropriately in each',
 'Apply motivation theories to real situations',
 'Choose an appropriate leadership style and source of power',
 'Select the right conflict resolution technique for a situation'
],
sections:[
{h:'Planning and acquiring resources', body:`
<p>The <b>resource management plan</b> covers how team and physical resources will be estimated, acquired, managed and released. Supporting artifacts:</p>
<ul>
<li><b>Responsibility assignment matrix (RAM)</b>: maps work to people. The <b>RACI</b> chart is the most common: Responsible (does the work), Accountable (owns the result and approves; <b>only one per task</b>), Consulted (two-way input), Informed (kept up to date).</li>
<li><b>Organizational breakdown structure (OBS)</b>: work arranged by department. <b>Resource breakdown structure (RBS)</b>: resources by category and type.</li>
<li><b>Team charter</b>: the team's values, working agreements, communication guidelines, decision-making process, conflict process and meeting guidelines. Agile teams often call this a <b>working agreement</b>.</li>
</ul>
<p>Resources are acquired through <b>pre-assignment</b> (named in the charter or proposal), <b>negotiation</b> with functional managers and other PMs, and hiring or contracting. <b>Virtual teams</b> widen the talent pool but raise communication planning needs. Avoid the <b>halo effect</b>: assuming someone great at one thing (a top engineer) will be great at another (managing).</p>`},
{h:'Developing the team', body:`
<p><b>Tuckman's ladder</b> describes stages most teams move through:</p>
<ol>
<li><b>Forming</b>: polite, uncertain, individuals learn the goals. Leader provides direction and clarity.</li>
<li><b>Storming</b>: conflict over approaches and roles. Leader coaches and facilitates conflict resolution.</li>
<li><b>Norming</b>: the team adjusts work habits and builds trust. Leader supports.</li>
<li><b>Performing</b>: interdependent, efficient, self-directed. Leader delegates.</li>
<li><b>Adjourning</b>: the work completes and the team is released.</li>
</ol>
<p>Teams can regress, for instance when a member joins or leaves. Development tools include <b>colocation</b> ("tight matrix", a team room), virtual collaboration technology, training, team-building activities, and <b>recognition and rewards</b> that are tied to desired behaviour and fit cultural expectations. Win-lose rewards (only one person can win) can damage cohesion.</p>
<p>Agile teams are <b>cross-functional</b> and <b>self-organizing</b>, ideally small (often cited as 3–9 developers), dedicated and stable. <b>T-shaped</b> people (deep in one skill, broad in many) or "generalizing specialists" reduce bottlenecks.</p>`},
{h:'Motivation theories', body:`
<ul>
<li><b>Maslow's hierarchy of needs</b>: physiological, safety, social/belonging, esteem, self-actualization. Lower needs must be met before higher ones motivate.</li>
<li><b>Herzberg's two-factor theory</b>: <i>hygiene factors</i> (salary, working conditions, job security, policies) prevent dissatisfaction but do not motivate; <i>motivators</i> (achievement, recognition, responsibility, growth) do.</li>
<li><b>McGregor's Theory X and Y</b>: X managers assume people dislike work and need control; Y managers assume people are self-motivated and seek responsibility. Agile and servant leadership assume Y.</li>
<li><b>McClelland's achievement theory</b>: people are driven by needs for achievement, affiliation or power.</li>
<li><b>Vroom's expectancy theory</b>: motivation depends on believing effort leads to performance, performance leads to reward, and the reward is valued.</li>
<li><b>Ouchi's Theory Z</b>: participative, long-term commitment and collective decision making increase loyalty.</li>
<li>Daniel Pink's <b>autonomy, mastery and purpose</b> as intrinsic motivators.</li>
</ul>`},
{h:'Leadership styles and power', body:`
<p>Effective leaders adapt. Styles you should recognise:</p>
<ul>
<li><b>Servant</b>: serves the team first, removes impediments, enables growth. Default for agile and favoured on the exam.</li>
<li><b>Transformational</b>: inspires through vision and ideals; encourages innovation.</li>
<li><b>Transactional</b>: rewards and corrective action based on performance (management by exception).</li>
<li><b>Laissez-faire</b>: hands-off; works only with highly capable, self-directed teams.</li>
<li><b>Charismatic</b>, <b>interactional</b> (blend of transformational, transactional and charismatic) and <b>autocratic</b>.</li>
<li><b>Situational leadership</b> (Hersey and Blanchard): match style to the follower's competence and commitment: directing → coaching → supporting → delegating.</li>
</ul>
<p>Sources of <b>power</b>:</p>
<ul>
<li><b>Formal / legitimate</b>: from position. <b>Reward</b>: giving desirable things. <b>Coercive / penalty</b>: imposing negative consequences (least effective).</li>
<li><b>Expert</b>: from skill and knowledge. <b>Referent</b>: from being respected or liked, or association with someone powerful.</li>
<li>Others: informational, situational, relational, persuasive, ingratiating.</li>
</ul>
<div class="lens"><p>Expert and reward power are described as the most effective; penalty (coercive) the least. A PM in a weak matrix relies on expert and referent power and on <b>influencing</b>, because formal power is limited.</p></div>
<p><b>Emotional intelligence</b> (self-awareness, self-management, social awareness, relationship management) underpins every leadership style and is tested directly.</p>`},
{h:'Managing conflict', body:`
<p>Conflict is inevitable and can be healthy. Common sources, in typical order: schedules, priorities, resources, technical opinions. Personality is usually the least frequent source. Resolution techniques:</p>
<div class="scroll"><table>
<thead><tr><th>Technique</th><th>Description</th><th>Result</th></tr></thead>
<tbody>
<tr><td><b>Collaborate / problem solve</b></td><td>Incorporate multiple viewpoints, open dialogue, address root cause</td><td>Win-win, lasting resolution. Preferred when time and trust allow.</td></tr>
<tr><td><b>Compromise / reconcile</b></td><td>Each party gives something up</td><td>Lose-lose but temporary relief</td></tr>
<tr><td><b>Smooth / accommodate</b></td><td>Emphasize agreement, play down differences</td><td>Preserves relationships short-term; root cause remains</td></tr>
<tr><td><b>Force / direct</b></td><td>Push one viewpoint at the expense of others</td><td>Win-lose; use in emergencies or for safety and ethics</td></tr>
<tr><td><b>Withdraw / avoid</b></td><td>Retreat or postpone</td><td>Unresolved; useful only to cool down or when the issue will resolve itself</td></tr>
</tbody></table></div>
<p>Address conflict early, privately and directly, focusing on issues not personalities. Escalate only after the people involved and the PM have tried to resolve it.</p>`},
{h:'Physical resources', body:`
<p><b>Control Resources</b> ensures physical resources (equipment, materials, facilities) are available as planned, monitors their use against plan and takes corrective action. Lean practices such as <b>just-in-time</b> inventory and <b>kaizen</b> reduce waste. Shortages discovered late should be analysed for schedule impact and handled through the plan or change control.</p>`}
],
labs:[
{type:'sorter', title:'Name the conflict technique', intro:'Which conflict resolution technique is each person using?',
buckets:['Collaborate','Compromise','Smooth','Force','Withdraw'],
items:[
['"Let\'s each give up one requirement so we can move on."',1,'Both sides give something up.'],
['"We\'ll use my design. Decision made."',3,'One viewpoint imposed.'],
['"Let\'s look at the data together and find an approach that satisfies both performance and cost."',0,'Open dialogue toward a win-win.'],
['"You both make great points, and really you agree on most things."',2,'Emphasizing agreement, downplaying differences.'],
['"Let\'s park this until after the release."',4,'Postponing the issue.'],
['A safety violation is stopped immediately over the crew lead\'s objection',3,'Forcing is appropriate for safety.'],
['The PM brings both leads together to agree on root cause before choosing a fix',0,'Problem solving.']
]},
{type:'sequence', title:'Tuckman\'s ladder', intro:'Put the stages of team development in order.',
items:['Forming','Storming','Norming','Performing','Adjourning']},
{type:'sorter', title:'Hygiene factor or motivator?', intro:'Classify each by Herzberg\'s two-factor theory.',
buckets:['Hygiene factor','Motivator'],
items:[
['Competitive salary',0,'Prevents dissatisfaction, does not motivate on its own.'],
['Recognition for a breakthrough solution',1,'Recognition is a motivator.'],
['Safe working conditions',0,'Hygiene.'],
['Opportunity to lead a new workstream',1,'Responsibility and growth.'],
['Clear company policies',0,'Hygiene.'],
['Sense of achievement on shipping a product',1,'Achievement.']
]}
],
reflect:[
'Which Tuckman stage is your current team in? What evidence tells you, and what should the leader do now?',
'Think of a conflict you handled. Which technique did you use, and would collaboration have been possible? What would it have taken?',
'What is your default leadership style under pressure? When has it helped and when has it hurt?',
'Which sources of power do you actually have at work? How could you build expert and referent power?'
],
terms:[
['RACI chart','Responsibility assignment matrix showing who is Responsible, Accountable, Consulted and Informed.'],
['Team charter','Document recording team values, agreements and operating guidelines.'],
['Tuckman ladder','Forming, storming, norming, performing, adjourning: stages of team development.'],
['Colocation','Placing team members in the same physical location to improve collaboration.'],
['Halo effect','Assuming that because someone is good at one thing they will be good at another.'],
['Herzberg two-factor theory','Hygiene factors prevent dissatisfaction; motivators create satisfaction.'],
['Theory Y','Belief that people are self-motivated and seek responsibility.'],
['Expectancy theory','Vroom: motivation depends on expected effort-performance-reward links and reward value.'],
['Servant leadership','Leadership that prioritizes the needs of the team, removes impediments and enables growth.'],
['Situational leadership','Adapting style (directing, coaching, supporting, delegating) to follower maturity.'],
['Expert power','Influence based on skill, knowledge or experience.'],
['Referent power','Influence based on respect, admiration or association.'],
['Collaborate / problem solve','Conflict technique incorporating multiple viewpoints to reach consensus and commitment; win-win.'],
['Compromise','Conflict technique where all parties give something up; lose-lose.'],
['Emotional intelligence','Ability to identify, assess and manage one\'s own emotions and those of others.'],
['Cross-functional team','Team with all the skills needed to deliver a working increment.'],
['T-shaped person','Someone with deep expertise in one area and broad skills across others.']
],
quiz:[
{q:'Team members are arguing about how to approach the architecture and who owns which components. Which stage are they in?',o:['Forming','Storming','Norming','Performing'],a:1,x:'Storming is marked by conflict over approaches and roles.',d:'people'},
{q:'Which conflict resolution technique is MOST likely to produce a lasting solution?',o:['Smoothing','Compromising','Collaborating','Forcing'],a:2,x:'Collaborating (problem solving) addresses the root cause and builds commitment.',d:'people'},
{q:'A team member says a pay raise would make them happier, but the PM knows from Herzberg that salary is:',o:['A motivator','A hygiene factor','A self-actualization need','Irrelevant'],a:1,x:'Salary is a hygiene factor: inadequate pay causes dissatisfaction, but pay alone does not motivate.',d:'people'},
{q:'In a RACI chart, how many people should be Accountable for a task?',o:['None','Exactly one','At least two','Everyone on the team'],a:1,x:'One person is accountable for each activity to avoid confusion about ownership.',d:'people'},
{q:'A new graduate joins the team with high enthusiasm but little experience. According to situational leadership, which style fits BEST?',o:['Delegating','Supporting','Directing','Laissez-faire'],a:2,x:'Low competence with high commitment calls for directing: clear instructions and close guidance.',d:'people'},
{q:'You lead a project in a weak matrix and have little formal authority. Which power source is MOST useful?',o:['Coercive','Formal','Expert','Penalty'],a:2,x:'With limited formal authority, expert (and referent) power and influencing skills are the PM\'s main tools.',d:'people'},
{q:'Two senior engineers repeatedly clash in meetings. What should the PM do FIRST?',o:['Escalate to HR','Meet with both privately to understand the issues and facilitate resolution','Remove one engineer from the team','Ask the team to vote on who is right'],a:1,x:'Address conflict directly and privately with the people involved before escalating.',d:'people'},
{q:'A team was performing well, then two new members joined. Productivity fell and debates resurfaced. What happened?',o:['The team skipped norming','The team regressed to an earlier stage of development','The new members are low performers','The PM used the wrong conflict technique'],a:1,x:'Membership changes often cause regression to forming or storming.',d:'people'},
{q:'A PM believes the team needs close supervision and detailed instructions because they avoid work. This reflects:',o:['Theory Y','Theory X','Theory Z','Expectancy theory'],a:1,x:'Theory X assumes people dislike work and need control. Agile leadership assumes Theory Y.',d:'people'},
{q:'The PM praises the whole team publicly for meeting a milestone and nominates a quiet tester for an award for finding a critical defect. This is BEST described as:',o:['Using coercive power','Recognition and rewards to develop the team','Smoothing','The halo effect'],a:1,x:'Recognition tied to desired behaviour is a key team development tool.',d:'people'}
]
});

window.MODULES.push({
id:'stake', num:9, domain:'people', hours:3, capm:true,
title:'Stakeholders and communication',
summary:'Identifying and analysing stakeholders, planning engagement, and designing communication that actually lands.',
objectives:[
 'Identify stakeholders early and analyse them with power/interest and salience models',
 'Use the stakeholder engagement assessment matrix to plan engagement',
 'Calculate communication channels and choose push, pull or interactive methods',
 'Apply the sender-receiver model and active listening',
 'Use agile communication practices such as information radiators'
],
sections:[
{h:'Identifying and analysing stakeholders', body:`
<p>A <b>stakeholder</b> is any individual, group or organization that may affect, be affected by, or perceive itself to be affected by the project. Identify them <b>early and continually</b>: new stakeholders appear and existing ones change.</p>
<p>The <b>stakeholder register</b> records identification information, assessment (requirements, expectations, influence) and classification. It is created during initiation.</p>
<p>Analysis models:</p>
<ul>
<li><b>Power/interest grid</b> (also power/influence, impact/influence): high power + high interest = <b>manage closely</b>; high power + low interest = <b>keep satisfied</b>; low power + high interest = <b>keep informed</b>; low power + low interest = <b>monitor</b>.</li>
<li><b>Salience model</b>: classifies stakeholders by <b>power</b> (ability to impose will), <b>urgency</b> (need for immediate attention) and <b>legitimacy</b> (appropriateness of involvement). Definitive stakeholders have all three.</li>
<li><b>Stakeholder cube</b>: combines grid dimensions into three dimensions. <b>Directions of influence</b>: upward (senior management), downward (team), outward (external) and sideward (peers).</li>
</ul>`},
{h:'Planning and managing engagement', body:`
<p>The <b>stakeholder engagement assessment matrix</b> compares current (C) and desired (D) engagement for each stakeholder on five levels:</p>
<ul><li><b>Unaware</b> of the project and its impacts.</li>
<li><b>Resistant</b>: aware and resistant to change.</li>
<li><b>Neutral</b>: aware but neither supportive nor resistant.</li>
<li><b>Supportive</b>: aware and supportive.</li>
<li><b>Leading</b>: aware and actively engaged in ensuring success.</li></ul>
<p>The gap between C and D drives the actions in the <b>stakeholder engagement plan</b>. Not everyone must be leading; the desired level depends on their role.</p>
<div class="ex"><p>Plant manager: C = Resistant, D = Supportive. Action: meet one-on-one to understand concerns about downtime, involve them in cutover planning, share pilot results from a sister plant.</p></div>
<p><b>Manage Stakeholder Engagement</b> works with stakeholders to meet needs, address issues and foster involvement, using negotiation, conflict management, cultural awareness, political awareness and feedback. <b>Monitor Stakeholder Engagement</b> checks relationships and adjusts strategies.</p>
<div class="lens"><p>A resistant stakeholder is a signal to engage more, not less. The PMI answer is to understand their concerns and involve them, not to go around them or escalate first.</p></div>`},
{h:'Planning communication', body:`
<p>Research consistently shows project managers spend most of their time communicating. The <b>communications management plan</b> states what information, to whom, when, how, by whom and in what format and language, plus escalation processes.</p>
<p><b>Communication channels</b> grow quickly with team size: <b>n(n − 1) / 2</b>, where n is the number of people (including you).</p>
<div class="ex"><p>A team grows from 8 to 12 people. Channels: 8×7/2 = 28 → 12×11/2 = 66. That is 38 more channels to manage.</p></div>
<p>Communication methods:</p>
<ul>
<li><b>Interactive</b>: real-time, multidirectional (meetings, calls, video). Most effective for ensuring common understanding and for urgent or sensitive topics.</li>
<li><b>Push</b>: sent to specific recipients (email, memos, reports). Ensures distribution, not understanding.</li>
<li><b>Pull</b>: recipients access information at their discretion (intranet, knowledge base, wiki). Best for large audiences and large volumes.</li>
</ul>
<p>Choose formal or informal, written or verbal based on audience and content. Contracts and legal matters are <b>formal written</b>.</p>`},
{h:'The communication model and skills', body:`
<p>The basic <b>sender-receiver model</b>: the sender <b>encodes</b> a message, <b>transmits</b> it through a medium, where <b>noise</b> (distance, jargon, culture, distraction) can distort it; the receiver <b>decodes</b> it, <b>acknowledges</b> receipt and gives <b>feedback</b>. The sender is responsible for clarity and for confirming understanding; the receiver for receiving fully and responding.</p>
<p>Acknowledging a message does not mean agreeing with it. Most meaning in face-to-face communication comes through nonverbal cues and tone, which is why sensitive matters belong in conversations, not email.</p>
<p>Key skills: <b>active listening</b> (paraphrase, ask clarifying questions), giving feedback, cultural awareness, <b>meeting management</b> (agenda, time limits, right attendees, minutes with action items), and presentations tailored to the audience.</p>`},
{h:'Agile and virtual communication', body:`
<ul>
<li><b>Information radiators</b> (big visible charts): task boards, burndown charts, displayed where everyone can see them.</li>
<li><b>Daily standups</b>: short synchronization meetings focused on progress toward the goal and impediments, not status reporting to a manager.</li>
<li><b>Osmotic communication</b>: information picked up by overhearing in a shared space; a benefit of colocation.</li>
<li><b>Sprint reviews</b> demonstrate working product to stakeholders for feedback.</li>
<li>Virtual teams need deliberate norms: overlapping core hours, video for relationship-building, a single source of truth, and clear response-time expectations across time zones.</li>
</ul>`}
],
labs:[{type:'channels', title:'Communication channels'},
{type:'sorter', title:'Where on the power/interest grid?', intro:'Place each stakeholder for a new continuous kiln at an operating sawmill and choose the matching strategy.',
buckets:['Manage closely','Keep satisfied','Keep informed','Monitor'],
items:[
['Mill general manager who sponsors the project and attends every steering meeting',0,'High power, high interest.'],
['Chief financial officer who approves capital but rarely asks about the project',1,'High power, low interest.'],
['Neighbouring residents\' group worried about kiln emissions and truck traffic, with no formal authority',2,'Low power, high interest.'],
['Janitorial contractor for the mill office',3,'Low power, low interest.'],
['State air-quality regulator who could halt start-up but only reviews at permit inspection',1,'High power, currently low interest.'],
['Kiln operators who will run it daily and have raised many questions',2,'High interest; their power is lower but their engagement is vital (and could rise).']
]}],
reflect:[
'List five stakeholders for a project you know and place them on the power/interest grid. Which one did the project under-engage, and what did it cost?',
'Recall a miscommunication. Where in the sender-receiver model did it break down: encoding, noise, decoding or feedback?',
'Which communication method do you overuse? Rewrite one recent email as an interactive conversation plan.'
],
terms:[
['Stakeholder','Individual, group or organization that may affect, be affected by, or perceive itself affected by the project.'],
['Stakeholder register','Document with identification, assessment and classification of project stakeholders.'],
['Power/interest grid','Groups stakeholders by authority and concern: manage closely, keep satisfied, keep informed, monitor.'],
['Salience model','Classifies stakeholders by power, urgency and legitimacy.'],
['Engagement assessment matrix','Compares current and desired engagement levels: unaware, resistant, neutral, supportive, leading.'],
['Communication channels','n(n − 1) / 2, the number of potential communication paths among n people.'],
['Interactive communication','Real-time multidirectional exchange; most effective for common understanding.'],
['Push communication','Information sent to specific recipients, such as emails and reports.'],
['Pull communication','Information placed where recipients can access it at their discretion, such as an intranet.'],
['Noise','Anything that interferes with transmission and understanding of a message.'],
['Active listening','Listening attentively, acknowledging, and clarifying to confirm understanding.'],
['Information radiator','Large, visible display of project information, such as a task board or burndown chart.'],
['Osmotic communication','Information absorbed by overhearing conversations in a shared workspace.']
],
quiz:[
{q:'A team grows from 8 to 12 members. How many communication channels are added?',o:['4','28','38','66'],a:2,x:'Channels go from 8×7/2 = 28 to 12×11/2 = 66, an increase of 38.',d:'people'},
{q:'A senior executive has high power over the project but shows little interest. What strategy is appropriate?',o:['Manage closely','Keep satisfied','Keep informed','Monitor'],a:1,x:'High power, low interest = keep satisfied.',d:'people'},
{q:'Midway through execution, you discover a regulatory body nobody had identified. What should you do FIRST?',o:['Ignore it because planning is complete','Add it to the stakeholder register and analyse its requirements and influence','Escalate to the sponsor to remove the requirement','Issue a change request to add budget'],a:1,x:'Stakeholder identification is continuous. Register and analyse first, then plan engagement and any changes.',d:'people'},
{q:'You need to share the project\'s technical documentation with 2,000 employees who will refer to it as needed. Which method is BEST?',o:['Interactive','Push','Pull','Formal verbal'],a:2,x:'Pull communication suits large audiences accessing large volumes at their discretion.',d:'people'},
{q:'In the engagement assessment matrix, a key stakeholder is marked C at Resistant and D at Supportive. What should the PM do?',o:['Remove them from communications to avoid negativity','Plan targeted engagement actions to understand and address their concerns','Escalate to the sponsor to overrule them','Mark them as neutral'],a:1,x:'The gap between current and desired drives specific engagement actions.',d:'people'},
{q:'Which communication method is BEST for a sensitive conversation about a team member\'s performance?',o:['Email','A report','A private face-to-face (or video) conversation','A message on the team chat'],a:2,x:'Sensitive issues need interactive, private communication where tone and nonverbal cues help understanding.',d:'people'},
{q:'In the communication model, who is responsible for ensuring the message is clear and understood?',o:['The receiver','The sender','The PMO','Both equally, with no distinction'],a:1,x:'The sender encodes clearly and confirms understanding; the receiver decodes and gives feedback.',d:'people'},
{q:'In the salience model, a stakeholder with power, urgency and legitimacy is called:',o:['Dormant','Dependent','Definitive','Demanding'],a:2,x:'Definitive stakeholders have all three attributes and require immediate attention.',d:'people'},
{q:'An agile team displays a large task board and burndown chart on the wall of its team room. These are examples of:',o:['Pull communication only','Information radiators','Work performance reports','Formal written communication'],a:1,x:'Big visible charts are information radiators that keep everyone aware of progress.',d:'people'}
]
});
