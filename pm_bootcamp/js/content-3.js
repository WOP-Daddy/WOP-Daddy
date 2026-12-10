/* Course content, part 3: modules 10-14 and the mixed exam bank. */
window.MODULES = window.MODULES || [];

window.MODULES.push({
id:'risk', num:10, domain:'process', hours:5, capm:true,
title:'Risk and uncertainty',
summary:'Identifying, analysing and responding to threats and opportunities, reserves, and quantitative tools like EMV and decision trees.',
objectives:[
 'Distinguish risks, issues, triggers, residual and secondary risks',
 'Perform qualitative analysis with a probability and impact matrix',
 'Calculate expected monetary value and solve a decision tree',
 'Select response strategies for threats, opportunities and overall project risk',
 'Explain risk appetite, thresholds and reserves'
],
sections:[
{h:'What risk is', body:`
<p>A <b>risk</b> is an uncertain event or condition that, if it occurs, has a positive or negative effect on one or more objectives. Negative risks are <b>threats</b>; positive risks are <b>opportunities</b>. An <b>issue</b> is a risk that has happened (or a current problem); it goes in the <b>issue log</b>.</p>
<p>PMI distinguishes <b>individual project risks</b> (specific events) from <b>overall project risk</b> (the effect of uncertainty on the project as a whole, including all sources). Other vocabulary:</p>
<ul>
<li><b>Risk appetite</b>: the degree of uncertainty an organization is willing to accept in anticipation of reward. <b>Risk threshold</b>: the measurable level of exposure beyond which action is required.</li>
<li><b>Trigger</b>: a warning sign that a risk is about to occur.</li>
<li><b>Risk owner</b>: the person responsible for monitoring the risk and implementing the response.</li>
<li><b>Residual risk</b>: what remains after a response is implemented. <b>Secondary risk</b>: a new risk created by a response.</li>
<li><b>Workaround</b>: an unplanned response to a risk that occurred and was not anticipated (or was accepted passively).</li>
<li><b>Known-unknowns</b> (identified risks, covered by contingency reserve) versus <b>unknown-unknowns</b> (unidentified, covered by management reserve). Emergent risks can only be recognized after they occur, which is why resilience matters.</li>
</ul>`},
{h:'Planning and identifying risks', body:`
<p>The <b>risk management plan</b> describes strategy, methodology, roles, funding, timing, risk categories (often as a <b>risk breakdown structure</b>), stakeholder risk appetite, definitions of probability and impact, the probability and impact matrix, and reporting formats.</p>
<p>Identification techniques: brainstorming, checklists from past projects, interviews, root cause analysis, assumption and constraint analysis, <b>SWOT</b> analysis, document analysis, prompt lists such as <b>PESTLE</b> (political, economic, social, technological, legal, environmental) and expert judgment. Everyone on the team should be encouraged to identify risks.</p>
<p>The main output is the <b>risk register</b>: list of identified risks, potential owners and potential responses. It is updated by every later risk process. A <b>risk report</b> summarizes overall project risk and individual risk information.</p>
<div class="tip"><p>Write risks in a three-part form: <i>Because of [cause], [uncertain event] may occur, which would lead to [effect on objectives].</i> Vague risks such as "the schedule might slip" can't be owned or managed.</p></div>`},
{h:'Qualitative analysis', body:`
<p><b>Perform Qualitative Risk Analysis</b> prioritizes individual risks by assessing their probability and impact, plus other factors such as urgency, proximity, manageability and connectivity. It is fast and done on every project.</p>
<p>A <b>probability and impact matrix</b> multiplies a probability rating by an impact rating to give a risk score, mapped to high, medium or low zones. A common scale uses probabilities of 0.1, 0.3, 0.5, 0.7, 0.9 and impacts of 0.05, 0.1, 0.2, 0.4, 0.8.</p>
<p>Low-priority risks go on a <b>watch list</b> for periodic review. Check <b>data quality</b>: a risk rated on poor information needs more investigation before you trust its score.</p>`},
{h:'Quantitative analysis', body:`
<p><b>Perform Quantitative Risk Analysis</b> numerically analyses the combined effect of risks on overall objectives. It is not required on every project; it is used for large, complex or strategically important ones.</p>
<ul>
<li><b>Expected monetary value (EMV)</b> = probability × impact. Threats are negative, opportunities positive. Sum the EMVs to size a contingency reserve.</li>
<li><b>Decision tree analysis</b>: choose between alternatives by calculating the EMV of each branch, net of the cost of the choice. Pick the best net value.</li>
<li><b>Monte Carlo simulation</b>: runs the schedule or cost model thousands of times with random values from estimate ranges to produce a probability distribution (an S-curve). It answers questions such as "what is the probability of finishing by 30 June?"</li>
<li><b>Sensitivity analysis</b> (often shown as a <b>tornado diagram</b>): which risks or variables have the most effect on outcomes.</li>
</ul>
<div class="ex"><p>Risk A: 30% chance of a $40,000 delay penalty → EMV −$12,000. Opportunity B: 20% chance of a $25,000 rebate → EMV +$5,000. Net EMV −$7,000: a starting point for contingency.</p></div>`},
{h:'Response strategies', body:`
<div class="scroll"><table>
<thead><tr><th>Threats</th><th>Opportunities</th></tr></thead>
<tbody>
<tr><td><b>Escalate</b>: outside the project's scope or the PM's authority; hand to the right owner (program, portfolio)</td><td><b>Escalate</b>: same logic</td></tr>
<tr><td><b>Avoid</b>: eliminate the threat (change the plan, remove the cause, extend the schedule, drop the risky feature)</td><td><b>Exploit</b>: make sure the opportunity happens (assign best talent, use new technology)</td></tr>
<tr><td><b>Transfer</b>: shift ownership and impact to a third party (insurance, warranties, fixed-price contract). Usually involves paying a premium.</td><td><b>Share</b>: give ownership to a third party best able to capture the benefit (joint venture, partnership)</td></tr>
<tr><td><b>Mitigate</b>: reduce probability and/or impact (more testing, redundant suppliers, prototypes)</td><td><b>Enhance</b>: increase probability and/or impact</td></tr>
<tr><td><b>Accept</b>: acknowledge without action. <i>Active</i> acceptance sets aside a contingency reserve; <i>passive</i> acceptance does nothing until it happens.</td><td><b>Accept</b>: take advantage if it happens, without pursuing it</td></tr>
</tbody></table></div>
<p><b>Contingent response strategies</b> are executed only if specific triggers occur (a fallback plan if the primary response fails). <b>Overall project risk</b> is addressed with the same family: avoid, exploit, transfer/share, mitigate/enhance and accept.</p>
<p><b>Implement Risk Responses</b> executes agreed plans; risk owners act. <b>Monitor Risks</b> tracks identified risks, watches triggers, identifies new risks, evaluates response effectiveness and runs <b>risk audits</b> and <b>reserve analysis</b>.</p>
<div class="lens"><p>If a risk the team identified has occurred, implement the planned response from the risk register. If an unidentified risk occurs, create a workaround, then add it to the register. In agile, risk is reduced through short iterations, spikes, early feedback and daily visibility of impediments.</p></div>`}
],
labs:[{type:'pim', title:'Probability and impact matrix'},{type:'emv', title:'Decision tree and EMV'},
{type:'sorter', title:'Name the response strategy', intro:'Which strategy does each action represent?',
buckets:['Avoid','Transfer','Mitigate','Accept','Exploit','Share','Enhance','Escalate'],
items:[
['Buying insurance against equipment theft',1,'Shifts impact to the insurer.'],
['Removing a risky, unproven component from scope',0,'Eliminates the threat entirely.'],
['Adding a second supplier to reduce the chance of a shortage',2,'Reduces probability.'],
['Setting aside a reserve and doing nothing else for a weather delay',3,'Active acceptance.'],
['Assigning the most skilled engineer to guarantee early completion and a bonus',4,'Ensures the opportunity happens.'],
['Forming a joint venture to win a large contract neither firm could win alone',5,'Shares ownership of the opportunity.'],
['Adding resources to increase the chance of finishing early enough to win a bonus',6,'Raises probability of the opportunity.'],
['Notifying the program manager of a currency risk that affects all projects in the program',7,'Outside the project\'s authority.']
]}],
reflect:[
'Write three risks for a project you know in cause-event-effect format. Rate each on probability and impact and choose a response with an owner.',
'Describe a time a "risk" was actually an issue (it had already happened). How did confusing the two affect the response?',
'What is your organization\'s risk appetite? Give evidence from how decisions are actually made.'
],
terms:[
['Risk','Uncertain event or condition that, if it occurs, has a positive or negative effect on objectives.'],
['Issue','A current condition or situation that may impact objectives; a risk that has occurred.'],
['Risk register','Repository of identified risks with analysis results and planned responses.'],
['Risk appetite','Degree of uncertainty an organization is willing to accept in anticipation of a reward.'],
['Risk threshold','Measure of acceptable variation around an objective, beyond which action is required.'],
['Trigger','Event or condition that indicates a risk is about to occur.'],
['Residual risk','Risk that remains after responses have been implemented.'],
['Secondary risk','Risk that arises as a direct result of implementing a risk response.'],
['Workaround','Unplanned response to an unanticipated risk event.'],
['Expected monetary value (EMV)','Probability × impact; summed to compare options or size reserves.'],
['Decision tree','Diagram that evaluates alternatives under uncertainty using EMV of each branch.'],
['Monte Carlo simulation','Running a model many times with random inputs to produce a distribution of possible outcomes.'],
['Tornado diagram','Bar chart from sensitivity analysis ranking variables by influence on outcomes.'],
['Watch list','List of low-priority risks to be reviewed periodically.'],
['Risk breakdown structure','Hierarchical representation of potential sources of risk.'],
['Avoid','Threat response that eliminates the threat or protects the project from its impact.'],
['Transfer','Threat response that shifts ownership and impact to a third party.'],
['Mitigate','Threat response that reduces probability and/or impact.'],
['Exploit','Opportunity response that ensures the opportunity is realized.'],
['Enhance','Opportunity response that increases probability and/or impact.']
],
quiz:[
{q:'A risk identified in the risk register has just occurred. What should the PM do?',o:['Create a workaround','Implement the planned risk response','Add it to the issue log and wait for the sponsor','Perform qualitative analysis'],a:1,x:'For identified risks, the planned response is executed by the risk owner. Workarounds are for unplanned events.'},
{q:'There is a 40% chance a supplier will deliver late, costing $50,000, and a 25% chance of a $20,000 early-completion bonus. What is the net EMV?',o:['−$15,000','−$20,000','+$5,000','−$25,000'],a:0,x:'Threat: 0.4 × −50,000 = −20,000. Opportunity: 0.25 × 20,000 = +5,000. Net = −15,000.'},
{q:'The team buys a fixed-price service contract from the vendor to cover the risk of a boiler breakdown during the first year. Which strategy is this?',o:['Avoid','Transfer','Mitigate','Accept'],a:1,x:'Shifting the financial impact to a third party is transfer.'},
{q:'After implementing a mitigation, some exposure still remains. This is called:',o:['Secondary risk','Residual risk','Workaround','Trigger'],a:1,x:'Residual risk remains after responses are implemented. A secondary risk is newly caused by a response.'},
{q:'Prefabricating kiln wall panels offsite to avoid winter-weather risk creates a new risk of transport delays to the mill site. The transport risk is a:',o:['Residual risk','Secondary risk','Trigger','Issue'],a:1,x:'A secondary risk arises directly from implementing a response.'},
{q:'Which tool shows which risks have the greatest potential influence on the project outcome?',o:['Tornado diagram','RACI chart','Pareto chart','Burndown chart'],a:0,x:'Sensitivity analysis displayed as a tornado diagram ranks variables by influence.'},
{q:'Option 1 costs $60,000 with a 70% chance of $150,000 revenue and 30% chance of $50,000. Option 2 costs $20,000 with a 70% chance of $90,000 and 30% chance of $40,000. Which has the higher net EMV?',o:['Option 1 ($60,000)','Option 2 ($55,000)','Option 1 ($75,000)','Both are equal'],a:0,x:'Option 1: 105k + 15k − 60k = 60k. Option 2: 63k + 12k − 20k = 55k. Option 1 is higher.'},
{q:'A risk affects the whole program, not just your project, and is beyond your authority. What should you do?',o:['Accept it','Escalate it to the program manager','Transfer it to a vendor','Ignore it since it is not your project\'s'],a:1,x:'Escalate risks outside the project\'s scope or the PM\'s authority to the appropriate owner, and note that it was escalated.'},
{q:'Which reserve covers unknown-unknowns?',o:['Contingency reserve','Management reserve','Schedule float','Activity buffer'],a:1,x:'Management reserve covers unidentified risks and sits outside the cost baseline.'},
{q:'The sponsor asks for the probability of finishing by a target date. Which technique gives that answer?',o:['Probability and impact matrix','Monte Carlo simulation','SWOT analysis','Expert judgment alone'],a:1,x:'Monte Carlo simulation produces a probability distribution of completion dates.'}
]
});

window.MODULES.push({
id:'proc', num:11, domain:'process', hours:3, capm:true,
title:'Procurement and contracts',
summary:'Make-or-buy, contract types and their risk allocation, procurement documents, source selection and contract administration.',
objectives:[
 'Perform make-or-buy analysis',
 'Match fixed-price, cost-reimbursable and time-and-material contracts to situations',
 'Calculate fees, final price and point of total assumption for incentive contracts',
 'Choose RFI, RFQ or RFP and run source selection',
 'Administer and close contracts, including claims and disputes'
],
sections:[
{h:'Plan procurement and make-or-buy', body:`
<p>The <b>procurement management plan</b> describes how goods and services will be acquired from outside the organization. <b>Make-or-buy analysis</b> compares the full cost of producing in-house (including indirect costs and opportunity cost) with buying, considering capability, capacity, control, risk and confidentiality.</p>
<div class="ex"><p>Buy a used telehandler for $24,000 plus $400/day running cost, or rent one for $1,000/day. Break-even: 24,000 ÷ (1,000 − 400) = 40 days. If you need it for more than 40 days, buy.</p></div>
<p>Procurement documents:</p>
<ul>
<li><b>Request for information (RFI)</b>: learn what the market offers.</li>
<li><b>Request for quotation (RFQ)</b>: price for a well-defined, standard item.</li>
<li><b>Request for proposal (RFP)</b>: proposed solution for a complex need where approaches differ.</li>
<li><b>Procurement statement of work (SOW)</b>: describes the item in enough detail for sellers to decide whether they can provide it. Types: performance (what it must achieve), functional (what it must do), design (exactly how to build it). Agile or service work often uses a <b>terms of reference (TOR)</b>.</li>
<li><b>Source selection criteria</b>: weighted criteria (technical approach, cost, past performance, financial capacity) used to evaluate proposals.</li>
<li><b>Independent cost estimates</b>: the buyer's own estimate to sanity-check bids.</li>
</ul>`},
{h:'Contract types', body:`
<p>Contract type decides who carries the cost risk.</p>
<div class="scroll"><table>
<thead><tr><th>Type</th><th>How it works</th><th>Risk sits with</th><th>Use when</th></tr></thead>
<tbody>
<tr><td><b>Firm fixed price (FFP)</b></td><td>Set price regardless of seller's cost</td><td>Seller (most)</td><td>Scope is well defined</td></tr>
<tr><td><b>Fixed price incentive fee (FPIF)</b></td><td>Target cost, target fee, share ratio and a ceiling price</td><td>Mostly seller</td><td>Defined scope with incentive for efficiency</td></tr>
<tr><td><b>Fixed price with economic price adjustment (FP-EPA)</b></td><td>Fixed price adjusted for inflation or commodity indices</td><td>Seller, with protection</td><td>Multi-year contracts</td></tr>
<tr><td><b>Time and material (T&M)</b></td><td>Hourly or unit rates, often with a not-to-exceed cap</td><td>Shared / buyer</td><td>Staff augmentation, uncertain scope, quick start</td></tr>
<tr><td><b>Cost plus incentive fee (CPIF)</b></td><td>Costs reimbursed plus a fee adjusted by share ratio vs target</td><td>Mostly buyer</td><td>Uncertain scope, want efficiency</td></tr>
<tr><td><b>Cost plus award fee (CPAF)</b></td><td>Costs plus a fee awarded subjectively against criteria</td><td>Buyer</td><td>Performance hard to measure objectively</td></tr>
<tr><td><b>Cost plus fixed fee (CPFF)</b></td><td>Costs plus a fixed fee amount</td><td>Buyer (most)</td><td>Research, highly uncertain scope</td></tr>
</tbody></table></div>
<p>Agile-friendly structures include <b>fixed-price increments</b>, <b>not-to-exceed T&M</b>, <b>capped time and materials</b>, early termination options and <b>"money for nothing, change for free"</b> clauses that let the buyer swap or drop backlog items.</p>`},
{h:'Incentive math and point of total assumption', body:`
<p>In an <b>FPIF</b> contract, savings or overruns against the target cost are shared using the <b>share ratio</b> (buyer/seller, for example 70/30). The seller's fee = target fee + seller share × (target cost − actual cost). The price paid = actual cost + fee, but never above the <b>ceiling price</b>.</p>
<p>The <b>point of total assumption (PTA)</b> is the cost above which the seller bears all further overrun:</p>
<p><b>PTA = ((ceiling price − target price) ÷ buyer's share ratio) + target cost</b></p>
<div class="ex"><p>Target cost $100,000, target fee $10,000 (target price $110,000), ceiling $120,000, share 70/30.</p>
<p>PTA = (120,000 − 110,000) ÷ 0.7 + 100,000 = <b>$114,286</b>.</p>
<p>If actual cost is $90,000: fee = 10,000 + 0.3 × 10,000 = $13,000; price = $103,000. If actual cost is $118,000: fee would be 10,000 − 0.3 × 18,000 = $4,600, price $122,600, capped at the $120,000 ceiling.</p></div>`},
{h:'Conduct, control and close procurements', body:`
<p><b>Conduct Procurements</b>: advertise, hold <b>bidder conferences</b> (all prospective sellers get the same information, no favouritism), evaluate proposals against source selection criteria, negotiate and award. Output: selected sellers and agreements.</p>
<p><b>Control Procurements</b>: manage the relationship, monitor performance, inspect and audit, approve payments, manage changes through the contract change control system and handle <b>claims</b> (contested changes). Preferred dispute resolution is negotiation, then <b>alternative dispute resolution (ADR)</b> such as mediation or arbitration, before litigation.</p>
<p>The contract is legally binding: only the person with authority (often the procurement administrator or contracting officer) can change it. Everything must be documented in writing.</p>
<p><b>Closing a procurement</b>: confirm all deliverables accepted, settle claims, make final payment, update records, issue formal written notice of completion and capture lessons learned. A contract can also be terminated early for cause (breach) or for convenience (as the contract allows).</p>
<div class="lens"><p>If a seller is late or underperforming, look first at what the contract says and talk to the seller. If the buyer asks for work outside the contract, it needs a formal contract change. Verbal instructions to vendor staff from your team are a classic trap.</p></div>`}
],
labs:[{type:'pta', title:'Incentive contract calculator'},
{type:'sorter', title:'Pick the contract type', intro:'Which contract type fits each situation best?',
buckets:['Firm fixed price','Cost plus fixed fee','Time and material','FP with economic price adjustment','Cost plus award fee'],
items:[
['Pouring a kiln pad to detailed, approved drawings',0,'Well-defined scope: seller can price it.'],
['Trialing an unproven AI log-scanning technology',1,'Scope is highly uncertain; buyer accepts cost risk.'],
['Adding two contract millwrights for three months starting next week',2,'Staff augmentation with a quick start.'],
['A five-year saw-blade steel supply contract in a volatile commodity market',3,'Protects both parties from price swings.'],
['A start-up support contract where the vendor\'s fee depends on the owner\'s rating of their help reaching nameplate',4,'Award based on subjective performance criteria.']
]}],
reflect:[
'Describe a vendor relationship you have seen go well or badly. Which contract type was used, and did it put the risk in the right place?',
'You are the buyer on an agile software engagement. Which contract structure would you propose and why?',
'Have you seen informal instructions to vendor staff create scope or cost problems? How should it have been handled?'
],
terms:[
['Make-or-buy analysis','Gathering and organizing data about requirements to decide whether to produce in-house or purchase.'],
['Statement of work (SOW)','Narrative description of products, services or results to be delivered under contract.'],
['RFP','Request for proposal: solicitation for proposed solutions to complex needs.'],
['RFQ','Request for quotation: solicitation for prices on standard, well-defined items.'],
['Bidder conference','Meeting with prospective sellers to ensure all have a clear, common understanding of the procurement.'],
['Firm fixed price','Contract where the price is set and the seller bears cost overrun risk.'],
['Cost plus fixed fee','Seller is reimbursed allowable costs plus a fixed fee; buyer bears most cost risk.'],
['Time and material','Hybrid contract paid by hourly or unit rates; often capped with a not-to-exceed amount.'],
['Fixed price incentive fee','Fixed-price contract with target cost, target fee, share ratio and ceiling price.'],
['Point of total assumption (PTA)','Cost point above which the seller absorbs all overruns: ((ceiling − target price) ÷ buyer share) + target cost.'],
['Share ratio','Split of savings or overruns between buyer and seller in incentive contracts.'],
['Claim','Request, demand or assertion of rights by seller or buyer, often over a contested change.'],
['Alternative dispute resolution (ADR)','Mediation or arbitration used to settle disputes without litigation.'],
['Termination for convenience','Contract clause allowing the buyer to end the contract at any time, typically with payment for work done.']
],
quiz:[
{q:'Which contract type places the MOST cost risk on the seller?',o:['Cost plus fixed fee','Time and material','Firm fixed price','Cost plus award fee'],a:2,x:'In a firm fixed-price contract, the seller absorbs any cost overrun.'},
{q:'An FPIF contract has target cost $100,000, target fee $10,000, ceiling price $120,000 and a share ratio of 70/30 (buyer/seller). What is the PTA?',o:['$110,000','$114,286','$117,143','$120,000'],a:1,x:'PTA = (120,000 − 110,000) ÷ 0.7 + 100,000 = $114,286.'},
{q:'Using an FPIF with target cost $100,000, target fee $10,000, share ratio 80/20 and actual cost $90,000, what is the seller\'s fee?',o:['$8,000','$10,000','$12,000','$18,000'],a:2,x:'Savings $10,000 × seller share 20% = $2,000. Fee = 10,000 + 2,000 = $12,000. Price = $102,000.'},
{q:'You need several contract electricians to start next week, and the scope is not yet defined. Which contract type is BEST?',o:['Firm fixed price','Time and material','Cost plus incentive fee','FP-EPA'],a:1,x:'T&M suits staff augmentation and quick starts with undefined scope; add a not-to-exceed cap.'},
{q:'During a bidder conference, one seller asks a question privately after the session. What should the buyer do?',o:['Answer privately to save time','Share the question and answer with all prospective sellers','Refuse to answer','Disqualify the seller'],a:1,x:'Bidder conferences ensure all sellers have equal information; answers must be shared with everyone.'},
{q:'A seller claims additional payment for work they believe was a change; the buyer disagrees. What is the preferred way to resolve this?',o:['Immediate litigation','Negotiation, then alternative dispute resolution if needed','Terminate the contract','Withhold all payments'],a:1,x:'Claims are resolved by negotiation first, then ADR (mediation, arbitration), with litigation as last resort.'},
{q:'Your site superintendent asks the sawmill-line vendor\'s installer to "just add" an extra roll case not in the contract. What is the issue?',o:['None, since the vendor works for the project','Changes to a contract must go through the contract change control process and the authorized person','The team lead should pay the vendor directly','The PM should update the SOW without telling the vendor'],a:1,x:'Contracts are legally binding; changes must be formal, documented and approved by those with authority.'},
{q:'Renting a forklift costs $500/day. Buying one costs $12,000 plus $100/day to run. For how many days of use is buying cheaper?',o:['More than 24 days','More than 30 days','More than 40 days','Buying is never cheaper'],a:1,x:'Break-even = 12,000 ÷ (500 − 100) = 30 days. Beyond 30 days, buy.'},
{q:'Which document is MOST appropriate to request detailed solutions from sellers for a complete sawmill line, where vendors will propose different layouts?',o:['RFI','RFQ','RFP','Purchase order'],a:2,x:'Requests for proposal invite sellers to propose approaches to complex needs.'}
]
});

window.MODULES.push({
id:'agile', num:12, domain:'process', hours:6, capm:true,
title:'Agile, Scrum, Kanban and hybrid delivery',
summary:'The Agile Manifesto, Scrum accountabilities, events and artifacts, Kanban flow, XP, Lean, scaling frameworks, agile estimating and metrics.',
objectives:[
 'State the four values of the Agile Manifesto and apply its principles',
 'Explain Scrum accountabilities, events, artifacts and commitments',
 'Use Kanban flow concepts including WIP limits and Little\'s Law',
 'Estimate with story points and interpret burndown, burnup and cumulative flow charts',
 'Choose and tailor a hybrid approach'
],
sections:[
{h:'The Agile Manifesto', body:`
<p>Published in 2001, the <b>Manifesto for Agile Software Development</b> values:</p>
<ul>
<li><b>Individuals and interactions</b> over processes and tools</li>
<li><b>Working software</b> over comprehensive documentation</li>
<li><b>Customer collaboration</b> over contract negotiation</li>
<li><b>Responding to change</b> over following a plan</li>
</ul>
<p>"While there is value in the items on the right, we value the items on the left more." Agile does not reject plans or documentation; it prioritizes.</p>
<p>The twelve principles behind it include: satisfy the customer through early and continuous delivery of valuable software; welcome changing requirements, even late; deliver working software frequently (weeks rather than months); business people and developers work together daily; build projects around motivated individuals and trust them; face-to-face conversation is the most efficient communication; working software is the primary measure of progress; sustainable pace; continuous attention to technical excellence; <b>simplicity, the art of maximizing the amount of work not done</b>; self-organizing teams produce the best architectures, requirements and designs; and regular reflection and adjustment.</p>`},
{h:'Scrum', body:`
<p>Scrum is a lightweight framework for complex work built on <b>empiricism</b> (transparency, inspection, adaptation) and <b>lean thinking</b>. Its values: commitment, focus, openness, respect and courage.</p>
<h4>Accountabilities (the Scrum Team)</h4>
<ul>
<li><b>Product Owner</b>: maximizes the value of the product; owns and orders the product backlog; one person, not a committee.</li>
<li><b>Scrum Master</b>: accountable for the team's effectiveness; coaches Scrum, removes impediments, facilitates as needed; a servant leader.</li>
<li><b>Developers</b>: create the usable increment each sprint; own the sprint backlog and how the work is done.</li>
</ul>
<h4>Events</h4>
<ul>
<li><b>Sprint</b>: a fixed-length container of one month or less. No changes that endanger the sprint goal.</li>
<li><b>Sprint Planning</b>: why (sprint goal), what (selected items) and how (plan). Up to 8 hours for a one-month sprint.</li>
<li><b>Daily Scrum</b>: 15 minutes for Developers to inspect progress toward the sprint goal and adapt the plan.</li>
<li><b>Sprint Review</b>: inspect the increment with stakeholders and adapt the backlog. Up to 4 hours.</li>
<li><b>Sprint Retrospective</b>: inspect how the sprint went (people, process, tools, DoD) and plan improvements. Up to 3 hours.</li>
</ul>
<h4>Artifacts and their commitments</h4>
<ul>
<li><b>Product Backlog</b> → <b>Product Goal</b></li>
<li><b>Sprint Backlog</b> → <b>Sprint Goal</b></li>
<li><b>Increment</b> → <b>Definition of Done</b></li>
</ul>
<p>Only the Product Owner can cancel a sprint, which happens if the sprint goal becomes obsolete.</p>
<div class="lens"><p>The scrum master does not assign tasks, and the daily scrum is not a status report to the scrum master. If a stakeholder tries to hand work directly to developers mid-sprint, the scrum master coaches them to go through the product owner.</p></div>`},
{h:'Kanban, Lean and XP', body:`
<p><b>Kanban</b> is a flow-based method. Core practices: <b>visualize</b> the workflow on a board, <b>limit work in progress (WIP)</b>, <b>manage flow</b>, make policies explicit, implement feedback loops and improve collaboratively. WIP limits expose bottlenecks: when a column is full, the team "stops starting and starts finishing".</p>
<p><b>Little's Law</b>: average cycle time = WIP ÷ throughput. Reduce WIP and cycle time falls. <b>Lead time</b> runs from customer request to delivery; <b>cycle time</b> from start of work to completion.</p>
<p><b>Lean</b> principles: eliminate waste (partially done work, extra features, relearning, handoffs, delays, task switching, defects), amplify learning, decide as late as responsibly possible, deliver fast, empower the team, build integrity in, see the whole. <b>Value stream mapping</b> finds waste in the flow from request to delivery.</p>
<p><b>Extreme Programming (XP)</b> engineering practices: pair programming, test-driven development, continuous integration, refactoring, simple design, collective code ownership, small releases, sustainable pace and an on-site customer.</p>`},
{h:'Estimating and metrics', body:`
<ul>
<li><b>Story points</b>: relative size combining effort, complexity and uncertainty, often on a Fibonacci-like scale (1, 2, 3, 5, 8, 13).</li>
<li><b>Planning poker</b>: team members reveal estimates simultaneously, discuss outliers and re-vote. Avoids anchoring.</li>
<li><b>Affinity estimating</b> and <b>T-shirt sizing</b> (S, M, L, XL) for quick, large-batch estimates.</li>
<li><b>Spike</b>: a timeboxed research activity to reduce uncertainty before estimating.</li>
<li><b>Burndown chart</b>: work remaining over time; the ideal line runs from commitment to zero.</li>
<li><b>Burnup chart</b>: work completed over time against a total scope line, making scope changes visible.</li>
<li><b>Cumulative flow diagram (CFD)</b>: bands for each workflow state; widening bands signal bottlenecks.</li>
<li><b>Velocity</b> and <b>throughput</b> for forecasting.</li>
</ul>
<div class="lens"><p>A flat burndown for several days means no work is being completed: investigate impediments (or items too large to finish). A burnup whose scope line keeps rising signals scope growth that needs a product owner conversation.</p></div>`},
{h:'Scaling, hybrid and tailoring', body:`
<p>When many teams build one product, they coordinate with frameworks such as <b>Scrum of Scrums</b>, <b>SAFe</b> (Scaled Agile Framework, with program increments and agile release trains), <b>LeSS</b> (Large-Scale Scrum) and <b>Disciplined Agile (DA)</b>, which PMI acquired and which emphasizes choosing your way of working.</p>
<p><b>Hybrid</b> approaches combine predictive and adaptive elements. Patterns include: agile development followed by predictive rollout; predictive overall governance with agile teams inside; or different components using different approaches. Consider the <b>suitability filter</b>: culture (buy-in, trust), team (size, experience, access to customer) and project (likelihood of change, criticality, delivery options).</p>
<p>When transitioning to agile, start with a pilot, train and coach, involve leadership, and let teams adapt practices through retrospectives. Agile is a mindset first, practices second.</p>`}
],
labs:[{type:'burndown', title:'Sprint burndown and release forecast'},
{type:'sorter', title:'Who owns it in Scrum?', intro:'Assign each responsibility to the Scrum accountability that owns it.',
buckets:['Product Owner','Scrum Master','Developers'],
items:[
['Ordering the product backlog',0,'The PO maximizes value through backlog ordering.'],
['Deciding how to turn backlog items into a working increment',2,'Developers self-manage the how.'],
['Coaching the organization in Scrum adoption',1,'Part of the scrum master\'s service to the organization.'],
['Creating the sprint backlog plan',2,'Developers own the sprint backlog.'],
['Removing an impediment the team cannot resolve',1,'Scrum master causes impediments to be removed.'],
['Accepting or rejecting whether work meets the Product Goal priorities',0,'PO represents stakeholders\' needs.'],
['Ensuring the increment meets the Definition of Done',2,'Developers are accountable for quality.'],
['Cancelling the sprint when its goal becomes obsolete',0,'Only the PO can cancel a sprint.']
]}],
reflect:[
'Which of the four Agile Manifesto values is hardest for your organization? What would a small experiment to shift it look like?',
'If you have used Scrum, which event is most often done badly and why? If not, which event do you think would be hardest to introduce?',
'Design a hybrid approach for a project with fixed regulatory milestones but evolving software features. Write it in your notes.'
],
terms:[
['Agile Manifesto','Four values and twelve principles for agile development published in 2001.'],
['Scrum','Lightweight framework built on empiricism and lean thinking with fixed-length sprints.'],
['Product Owner','Accountable for maximizing product value and ordering the product backlog.'],
['Scrum Master','Accountable for the Scrum Team\'s effectiveness; servant leader and coach.'],
['Developers','Scrum Team members committed to creating a usable increment each sprint.'],
['Sprint','Fixed-length event of one month or less during which an increment is created.'],
['Sprint Review','Event to inspect the increment with stakeholders and adapt the product backlog.'],
['Sprint Retrospective','Event to plan ways to increase quality and effectiveness.'],
['Daily Scrum','15-minute event for Developers to inspect progress toward the sprint goal.'],
['Increment','Concrete stepping stone toward the Product Goal that meets the Definition of Done.'],
['Kanban','Flow-based method that visualizes work and limits work in progress.'],
['WIP limit','Maximum number of items allowed in a workflow state at one time.'],
['Little\'s Law','Cycle time = work in progress ÷ throughput.'],
['Cycle time','Time from starting work on an item to completing it.'],
['Lead time','Time from customer request to delivery.'],
['Story points','Relative unit of estimate reflecting effort, complexity and uncertainty.'],
['Planning poker','Consensus estimating technique where estimates are revealed simultaneously.'],
['Spike','Timeboxed research to reduce uncertainty or answer a question.'],
['Burnup chart','Chart showing work completed against total scope over time.'],
['Cumulative flow diagram','Stacked chart of items in each workflow state over time; reveals bottlenecks.'],
['Disciplined Agile','PMI-owned toolkit for choosing and tailoring ways of working.'],
['SAFe','Scaled Agile Framework for coordinating many agile teams in release trains.']
],
quiz:[
{q:'During a sprint, a senior manager asks a developer directly to work on an urgent new feature. What should the scrum master do?',o:['Let the developer do it since the manager is senior','Coach the manager to bring the request to the product owner for prioritization','Cancel the sprint','Add the feature to the sprint backlog and extend the sprint'],a:1,x:'Work enters through the product owner and backlog. The scrum master protects the team and coaches stakeholders on Scrum.'},
{q:'Who can cancel a sprint?',o:['The scrum master','The Developers','The product owner','The sponsor'],a:2,x:'Only the product owner can cancel a sprint, typically when the sprint goal becomes obsolete.'},
{q:'The team\'s burndown chart has been flat for four days. What is the MOST likely meaning?',o:['The team is ahead of schedule','No work is being completed; there may be impediments or items too large','Scope has been reduced','The sprint is nearly done'],a:1,x:'A flat burndown means remaining work is not decreasing. Investigate impediments or oversized items.'},
{q:'A Kanban team has 12 items in progress and completes 4 items per week. What is the average cycle time?',o:['1.5 weeks','3 weeks','4 weeks','48 weeks'],a:1,x:'Little\'s Law: cycle time = WIP ÷ throughput = 12 ÷ 4 = 3 weeks.'},
{q:'Which Agile Manifesto value does "working software is the primary measure of progress" support MOST directly?',o:['Individuals and interactions over processes and tools','Working software over comprehensive documentation','Customer collaboration over contract negotiation','Responding to change over following a plan'],a:1,x:'The principle reinforces valuing working software over documentation as evidence of progress.'},
{q:'The team cannot estimate a story because it depends on an unfamiliar third-party API. What should they do?',o:['Assign the maximum story points','Run a timeboxed spike to learn more','Remove the story from the backlog','Ask the product owner to estimate it'],a:1,x:'A spike is a short, timeboxed investigation to reduce uncertainty.'},
{q:'Management wants to compare the velocities of three teams to decide which is most productive. As a servant leader you should:',o:['Publish a velocity league table','Explain that story points are team-relative and velocity is a planning tool, and suggest outcome-based measures','Normalize story points across teams by mandate','Ask teams to double their velocity'],a:1,x:'Velocity is not comparable across teams and should not be used as a productivity score.'},
{q:'During the sprint retrospective, the team should focus on:',o:['Demonstrating the increment to stakeholders','Inspecting how the sprint went and planning improvements','Re-estimating the product backlog','Reporting status to management'],a:1,x:'Retrospectives improve people, process, tools and the Definition of Done. Demos happen at the sprint review.'},
{q:'In a Kanban system the "Testing" column constantly hits its WIP limit while "Development" is idle. What should the team do?',o:['Raise the testing WIP limit','Have available developers help with testing ("stop starting, start finishing")','Start more development work','Remove WIP limits'],a:1,x:'WIP limits expose bottlenecks; the team swarms to finish work rather than starting more.'},
{q:'A project has firm regulatory approval milestones but software requirements that will evolve. What is the BEST approach?',o:['Pure predictive','Pure Scrum with no milestones','A hybrid approach with predictive milestones and agile iterations','Delay until requirements are fixed'],a:2,x:'Hybrid approaches tailor delivery: predictive for fixed regulatory gates, adaptive for evolving features.'}
]
});

window.MODULES.push({
id:'biz', num:13, domain:'business', hours:3, capm:false,
title:'Business environment, governance and ethics',
summary:'Compliance, governance, benefits realization, organizational change, the external environment and the PMI Code of Ethics.',
objectives:[
 'Plan and manage project compliance and governance',
 'Evaluate and deliver project benefits and value',
 'Respond to changes in the external business environment',
 'Support organizational change so outcomes are adopted',
 'Apply the PMI Code of Ethics and Professional Conduct'
],
sections:[
{h:'Governance and compliance', body:`
<p><b>Project governance</b> is the framework, functions and processes that guide project activities to create a unique product, service or result and meet organizational, strategic and operational goals. It defines decision rights, escalation paths, phase-gate reviews, reporting and oversight bodies such as steering committees.</p>
<p><b>Compliance</b> covers legal, regulatory, contractual, safety, security and policy requirements. The project manager should:</p>
<ul>
<li>identify compliance requirements early (regulatory, privacy, safety, accessibility, environmental);</li>
<li>classify compliance categories and assess the potential threats to compliance;</li>
<li>build compliance into plans, quality activities and acceptance criteria;</li>
<li>measure the extent to which the project is compliant, and analyse the consequences of noncompliance;</li>
<li>escalate when compliance issues exceed the PM's authority.</li>
</ul>
<div class="lens"><p>When a scenario reveals that a deliverable violates a regulation, the PMI answer never involves hiding it, shipping anyway or delaying disclosure. Stop, assess, inform the right stakeholders and fix it through the proper process.</p></div>`},
{h:'Benefits and value', body:`
<p>Projects are justified by benefits. The PM partners with the sponsor and business owners to:</p>
<ul>
<li>ensure benefits are identified and documented (business case, benefits management plan);</li>
<li>define ownership for benefits realization, which often happens after the project closes;</li>
<li>verify that measurement systems exist to track benefits;</li>
<li>evaluate delivery options that demonstrate value early (MVP, incremental releases);</li>
<li>appraise stakeholders of value gained throughout the project.</li>
</ul>
<p>Value can be tangible (revenue, cost savings, market share) or intangible (goodwill, brand recognition, strategic alignment, public benefit). <b>Benefit realization</b> may need operations to continue tracking long after the project team has disbanded, which is why the transition plan matters.</p>`},
{h:'The external environment', body:`
<p>Projects are exposed to changes outside them: regulations, markets, technology, geopolitics, social trends and the environment. A <b>PESTLE</b> scan (political, economic, social, technological, legal, environmental) helps detect them. The PM should survey for changes, assess and prioritize their impact on scope and backlog, and recommend options (change requests, backlog reprioritization, risk responses).</p>
<p><b>Sustainability</b> and <b>ESG</b> (environmental, social and governance) expectations increasingly shape projects: materials choices, carbon impact, community effects and supply chain ethics are all legitimate project considerations.</p>`},
{h:'Organizational change', body:`
<p>Outputs only create benefits if people adopt them. <b>Organizational change management</b> helps people move from the current to the future state. Common models:</p>
<ul>
<li><b>Kotter's 8 steps</b>: create urgency, build a guiding coalition, form a strategic vision, enlist a volunteer army, enable action by removing barriers, generate short-term wins, sustain acceleration, institute change.</li>
<li><b>ADKAR</b> (Prosci): Awareness, Desire, Knowledge, Ability, Reinforcement, for each individual.</li>
<li><b>Satir change model</b>: late status quo → disruption → chaos → transforming idea → practice and integration → new status quo. Performance often dips before it improves.</li>
<li><b>Bridges' transition model</b>: ending, neutral zone, new beginning; focuses on the psychological transition.</li>
</ul>
<p>The PM assesses organizational culture and readiness, evaluates the impact of the project on the organization, and plans training, communication and support.</p>`},
{h:'The PMI Code of Ethics', body:`
<p>The <b>PMI Code of Ethics and Professional Conduct</b> applies to all PMI members and certification holders. It rests on four values, each with <b>aspirational standards</b> (what we strive for) and <b>mandatory standards</b> (firm requirements; violations can lead to disciplinary action):</p>
<ul>
<li><b>Responsibility</b>: take ownership of decisions and their consequences; accept only assignments you are qualified for; keep commitments; protect proprietary and confidential information; uphold laws and regulations; report unethical or illegal conduct.</li>
<li><b>Respect</b>: listen to others' points of view; approach conflict directly; negotiate in good faith; do not exercise power to influence others for personal gain; do not act abusively.</li>
<li><b>Fairness</b>: make decisions impartially and objectively; disclose conflicts of interest and refrain from decision making where one exists; do not discriminate; do not favour friends or family when hiring or awarding work.</li>
<li><b>Honesty</b>: understand and tell the truth; provide accurate information in a timely manner; do not deceive others or make misleading statements.</li>
</ul>
<div class="lens"><p>On ethics questions, the answer is usually the one that discloses, reports or refuses, done respectfully and through proper channels. Cultural norms (such as gifts) must be considered, but never to the point of breaking law or policy.</p></div>`}
],
labs:[{type:'sorter', title:'Which ethics value applies?', intro:'Classify each behaviour by the Code of Ethics value it most directly concerns.',
buckets:['Responsibility','Respect','Fairness','Honesty'],
items:[
['Disclosing that your brother-in-law\'s company is bidding on your project',2,'Conflict of interest disclosure.'],
['Reporting accurate status even though it reveals a delay',3,'Truthful, timely information.'],
['Declining an assignment that requires skills you do not have',0,'Accept only assignments you are qualified for.'],
['Listening carefully to a team member who disagrees with you in public',1,'Respecting others\' views.'],
['Protecting a client\'s confidential design files',0,'Protect proprietary information.'],
['Not hiring a less qualified friend over a better candidate',2,'Impartial decisions.'],
['Correcting a sponsor who misquotes your test results in a board meeting',3,'Do not allow misleading statements.'],
['Negotiating in good faith with a vendor rather than exploiting their cash problems',1,'Good faith; no exploitation of power.']
]},
{type:'sequence', title:'Kotter\'s eight steps', intro:'Order Kotter\'s steps for leading change.',
items:['Create a sense of urgency','Build a guiding coalition','Form a strategic vision','Enlist a volunteer army','Enable action by removing barriers','Generate short-term wins','Sustain acceleration','Institute change']}],
reflect:[
'Describe an ethical grey area you have encountered at work. Which Code of Ethics value applies, and what would the mandatory standard require?',
'Pick a project you know. Who owned the benefits after it closed, and were they ever measured? What would you change?',
'Where would the people affected by your current project be on the Satir curve today? What support do they need?'
],
terms:[
['Project governance','Framework, functions and processes that guide project activities and decision making.'],
['Compliance','Adherence to legal, regulatory, contractual and policy requirements.'],
['Benefits realization','Ensuring that the outcomes of a project produce the intended measurable benefits.'],
['PESTLE','Political, economic, social, technological, legal and environmental scan of the external environment.'],
['ESG','Environmental, social and governance considerations in decisions.'],
['Kotter\'s 8 steps','Change model from creating urgency to instituting change in the culture.'],
['ADKAR','Awareness, Desire, Knowledge, Ability, Reinforcement: individual change model.'],
['Satir change model','Status quo, disruption, chaos, transforming idea, integration, new status quo.'],
['Code of Ethics values','Responsibility, respect, fairness and honesty.'],
['Mandatory standards','Firm requirements in the Code of Ethics whose violation can lead to disciplinary action.'],
['Aspirational standards','Conduct practitioners strive to uphold in the Code of Ethics.'],
['Conflict of interest','Situation where personal interests could improperly influence professional decisions.']
],
quiz:[
{q:'You are evaluating vendor bids and learn that one bidder is owned by your close friend. What should you do?',o:['Evaluate fairly and say nothing','Disclose the conflict of interest and remove yourself from the decision','Disqualify the friend\'s company','Ask the friend to lower their price'],a:1,x:'Fairness requires disclosing conflicts of interest and refraining from the decision.',d:'business'},
{q:'Mid-project, a new data-privacy regulation is announced that affects your product. What should the PM do FIRST?',o:['Ignore it until it is enforced','Assess its impact on the project and inform stakeholders','Stop the project immediately','Ask the team to work overtime to finish before it applies'],a:1,x:'Survey and assess changes in the external environment, then recommend options through the proper process.',d:'business'},
{q:'The project delivered a new production-tracking system on time, but six months later mill uptime has not improved. Who typically owns measuring this benefit after closure?',o:['The project team','The business or operations owner named in the benefits management plan','The PMO only','No one; the project is closed'],a:1,x:'Benefits are often realized after closure and are owned by the business, as defined in the benefits management plan.',d:'business'},
{q:'A client in another country offers you an expensive gift after a milestone. Local custom considers gifts normal, but your company policy prohibits them. What should you do?',o:['Accept to respect the culture','Politely decline, explaining your company\'s policy','Accept and give it to the team','Accept and report it later'],a:1,x:'Respect the culture, but follow law and policy. Decline graciously.',d:'business'},
{q:'Users resist a new workflow even though training is complete. According to change models, what is MOST likely needed?',o:['More detailed documentation','Addressing desire and reinforcement, not just knowledge','Mandating use with penalties','Ending the project'],a:1,x:'ADKAR shows knowledge alone is insufficient; people also need awareness of why, desire to change and reinforcement.',d:'business'},
{q:'You discover a deliverable does not meet a safety regulation, and the sponsor wants to ship it anyway to meet a launch date. What should you do?',o:['Ship it as the sponsor directs','Refuse to ship the noncompliant deliverable, document the issue and escalate through governance','Ship it and fix it later','Quietly fix the issue without telling anyone'],a:1,x:'Responsibility includes upholding laws and regulations. Compliance issues are escalated through governance, never hidden.',d:'business'},
{q:'Which is a mandatory standard under the Honesty value?',o:['Strive to understand the truth','Do not engage in behaviour designed to deceive others','Be truthful in all communications at all times','Seek to keep commitments'],a:1,x:'Not engaging in deception or making misleading statements is mandatory. "Strive to" items are aspirational.',d:'business'}
]
});

window.MODULES.push({
id:'ba', num:14, domain:'business', hours:3, capm:true,
title:'Business analysis for project professionals',
summary:'Needs assessment, stakeholder and requirements analysis, solution modelling, traceability and evaluating whether the solution delivers. Weighted heavily on the CAPM.',
objectives:[
 'Explain the relationship between the business analyst and project manager roles',
 'Conduct a needs assessment and gap analysis',
 'Classify requirements and choose modelling techniques',
 'Use product roadmaps, prioritization and traceability',
 'Evaluate solution performance against intended value'
],
sections:[
{h:'Why business analysis matters', body:`
<p><b>Business analysis</b> is the set of activities that support the delivery of solutions that align to business objectives and provide continuous value. Where the project manager focuses on delivering the project, the <b>business analyst (BA)</b> focuses on defining the right product. In agile teams much of this work is done by the <b>product owner</b> with the team.</p>
<p>The two roles collaborate closely: the BA leads requirements elicitation and analysis; the PM integrates those requirements into scope, schedule and cost and manages change. Conflicts arise when roles are unclear, so define them in the team charter or RACI.</p>`},
{h:'Needs assessment', body:`
<p>Before a project exists, business analysis helps define the problem or opportunity:</p>
<ul>
<li><b>Identify the problem or opportunity</b> and its <b>root cause</b> (five whys, fishbone).</li>
<li><b>Assess the current state</b> and define the <b>future state</b>; the difference is the <b>gap analysis</b>.</li>
<li>Determine <b>situation statements</b>: the problem of X has the effect of Y; a successful solution would Z.</li>
<li>Use <b>SWOT</b> (strengths, weaknesses, opportunities, threats), benchmarking and <b>feasibility analysis</b> (operational, technical, cost-effectiveness, time).</li>
<li>Recommend an action and contribute to the <b>business case</b>.</li>
</ul>`},
{h:'Requirements and models', body:`
<p>Requirement types (BABOK and PMI terminology):</p>
<ul>
<li><b>Business requirements</b>: higher-level needs of the organization (reduce churn by 10%).</li>
<li><b>Stakeholder requirements</b>: needs of a stakeholder group (call-centre agents need a single customer view).</li>
<li><b>Solution requirements</b>: <i>functional</i> (what the solution does: send password-reset emails) and <i>nonfunctional</i> (qualities: response time under 2 seconds, 99.9% availability, accessibility, security).</li>
<li><b>Transition requirements</b>: temporary needs to move from current to future state (data migration, training).</li>
</ul>
<p>Models make requirements visible and testable:</p>
<ul>
<li><b>Scope models</b>: context diagram, ecosystem map, feature model, goal model.</li>
<li><b>Process models</b>: process flows (swimlanes), use cases, user story maps.</li>
<li><b>Rule models</b>: business rules catalog, decision tables, decision trees.</li>
<li><b>Data models</b>: entity relationship diagrams, data flow diagrams, data dictionary.</li>
<li><b>Interface models</b>: wireframes, display-action-response, report tables.</li>
</ul>
<p>Prioritization techniques: MoSCoW, <b>Kano model</b> (basic, performance, excitement features; delighters become basics over time), weighted ranking, purpose alignment, buy-a-feature and 100-point method.</p>`},
{h:'Traceability and the roadmap', body:`
<p><b>Traceability</b> links each requirement backward to its business objective and forward to design, build and test. It lets the team analyse change impact, avoid gold plating and confirm every requirement is tested. Tools: the <b>requirements traceability matrix</b>, backlog links, and <b>baselining</b> requirements in predictive work.</p>
<p>A <b>product roadmap</b> shows the high-level vision and planned releases over time, linking features to goals. It is a communication tool that changes as learning happens, not a fixed contract.</p>
<p><b>Requirements validation</b> confirms the requirements meet business needs (are we building the right thing?). <b>Verification</b> confirms the product meets the specified requirements (are we building it right?).</p>`},
{h:'Evaluating the solution', body:`
<p>After (or during) delivery, business analysis evaluates whether the solution actually delivers value: compare <b>solution performance</b> against metrics in the business case, analyse variances, recommend actions (enhance, retire, replace) and obtain sign-off. Techniques include acceptance testing, user surveys, A/B tests, and comparing actual benefits to expected ones. This closes the loop with the benefits management plan.</p>`}
],
labs:[{type:'sorter', title:'Classify the requirement', intro:'What type is each requirement?',
buckets:['Business','Stakeholder','Functional','Nonfunctional','Transition'],
items:[
['Increase lumber recovery by 3% within a year',0,'High-level organizational goal.'],
['Shift supervisors need to see downtime by machine on one screen',1,'Need of a stakeholder group.'],
['The system shall record the grade of every board at the trimmer',2,'Behaviour of the solution.'],
['The scanner shall process 120 boards per minute',3,'Quality attribute.'],
['Migrate five years of production data from the old tally system',4,'Needed only to move to the future state.'],
['Screens shall be readable at 3 m in mill lighting and usable with gloves',3,'A quality constraint on the solution.'],
['Train 60 operators before first board',4,'Temporary transition need.']
]},
{type:'sorter', title:'Which model fits?', intro:'Pick the best model for each need.',
buckets:['Context diagram','Process flow (swimlane)','Decision table','Wireframe','Entity relationship diagram'],
items:[
['Show which external systems (scanners, ERP, shipping) exchange data with the production system',0,'Scope model.'],
['Show the handoffs between sales, credit and shipping for an order',1,'Process model with roles.'],
['Capture complex discount rules based on customer tier and order size',2,'Rule model.'],
['Agree on the layout of the sawyer\'s optimizer screen',3,'Interface model.'],
['Describe how customers, orders and products relate in the database',4,'Data model.']
]}],
reflect:[
'Write a situation statement for a problem you see at work: "The problem of ... has the effect of ...; a successful solution would ...".',
'Which features of a product you use daily are basic, performance and excitement features in the Kano model?',
'How do the BA and PM roles split where you work, or how would you want them to? Note one source of friction and how to prevent it.'
],
terms:[
['Business analysis','Activities that support delivery of solutions aligned to business objectives and providing continuous value.'],
['Needs assessment','Analysis of current business problems or opportunities to define what is needed.'],
['Gap analysis','Comparison of current state and desired future state to identify what must change.'],
['Situation statement','The problem of X has the effect of Y; a successful solution would Z.'],
['Feasibility analysis','Assessment of operational, technical, cost and time viability of options.'],
['Functional requirement','Describes a behaviour or function the solution must perform.'],
['Nonfunctional requirement','Describes a quality the solution must have, such as performance or security.'],
['Transition requirement','Temporary capability needed to move from current to future state.'],
['Kano model','Classifies features as basic, performance or excitement based on customer satisfaction.'],
['Product roadmap','High-level visual summary of product vision and planned releases over time.'],
['Context diagram','Scope model showing the solution and its interactions with external entities.'],
['Validation (requirements)','Confirming requirements meet the business need: building the right thing.'],
['Verification','Confirming the product meets specified requirements: building it right.']
],
quiz:[
{q:'"Response time must be under two seconds" is an example of which requirement type?',o:['Business','Functional','Nonfunctional','Transition'],a:2,x:'Performance is a quality attribute, a nonfunctional requirement.',d:'business'},
{q:'Which technique compares the current state with the desired future state?',o:['Gap analysis','Pareto analysis','Earned value analysis','Monte Carlo simulation'],a:0,x:'Gap analysis identifies the difference between current and future states.',d:'business'},
{q:'A stakeholder asks why a feature is being built. The BA traces it to a business objective. Which tool supports this?',o:['RACI chart','Requirements traceability matrix','Risk register','Burndown chart'],a:1,x:'The traceability matrix links requirements to business objectives and to tests.',d:'business'},
{q:'In the Kano model, a feature customers did not expect and that delights them is a(n):',o:['Basic feature','Performance feature','Excitement feature','Indifferent feature'],a:2,x:'Excitement (delighter) features create satisfaction when present but are not missed when absent.',d:'business'},
{q:'Data conversion from the legacy system is needed only during cutover. This is a:',o:['Business requirement','Stakeholder requirement','Transition requirement','Nonfunctional requirement'],a:2,x:'Transition requirements are temporary needs to move from the current to the future state.',d:'business'},
{q:'Confirming that the requirements truly meet the business need is called:',o:['Verification','Validation','Control Quality','Configuration management'],a:1,x:'Validation asks whether we are building the right thing; verification whether we built it right.',d:'business'},
{q:'Which model BEST shows the interactions between a new system and the people and systems around it?',o:['Context diagram','Entity relationship diagram','Decision table','Gantt chart'],a:0,x:'A context diagram is a scope model showing the solution and its external interactions.',d:'business'}
]
});

/* Mixed exam bank: extra situational questions used only in mock exams. */
window.EXAM_BANK = [
{q:'Your hybrid mill project has a predictive construction stream and an agile production-software stream. The kiln contractor reports a three-week delay in the kiln the software team needs for integration testing. What should you do FIRST?',o:['Tell the software team to stop work','Assess the impact on the integrated schedule and work with both teams on options','Crash the kiln installation','Escalate to the sponsor'],a:1,x:'Assess the impact across streams and collaborate on options (re-sequencing the backlog, testing against a simulator, compression) before escalating.',d:'process'},
{q:'A newly formed virtual team spans five time zones. Members complain they never know where decisions are recorded. What should the PM do?',o:['Require all communication by email','Facilitate a team charter that defines communication tools, core hours and where decisions are recorded','Move everyone to one time zone','Hold daily two-hour meetings'],a:1,x:'A team charter (working agreement) sets norms for virtual collaboration, including tools and a single source of truth.',d:'people'},
{q:'The sponsor asks you to remove a mandatory test phase to meet a date. Skipping it would breach industry regulations. What should you do?',o:['Remove it as instructed','Explain the compliance consequences and propose compliant alternatives such as compression or descoping','Remove it but document the sponsor\'s instruction','Resign from the project'],a:1,x:'Compliance cannot be traded away. Explain the consequences and offer compliant options.',d:'business'},
{q:'During sprint review, stakeholders say the increment works but does not solve their real problem. What should the team do?',o:['Defend the increment because it met the acceptance criteria','Use the feedback to adapt the product backlog with the product owner','Restart the project','Escalate to the sponsor'],a:1,x:'The review exists to inspect the increment and adapt the backlog based on feedback.',d:'process'},
{q:'A team member consistently misses deadlines. Other members have started complaining. What should the PM do FIRST?',o:['Report the person to their functional manager','Talk privately with the team member to understand the cause','Reassign their work to others','Discuss the problem in the next team meeting'],a:1,x:'Address performance issues privately and seek the root cause before taking further action.',d:'people'},
{q:'The project has CPI 1.05 and SPI 0.85. The sponsor is concerned about the deadline. Which option is MOST reasonable?',o:['Fast track or crash critical activities using some of the cost underrun','Reduce the budget','Remove quality activities','Do nothing; CPI is good'],a:0,x:'Behind schedule but under budget: some budget headroom may fund crashing, or fast track where logic allows.',d:'process'},
{q:'A functional manager wants to take back a key engineer for an operational emergency, which would delay your critical path. What should you do?',o:['Refuse the request','Negotiate with the functional manager, assess the impact and seek alternatives, escalating if needed','Let the engineer go without discussion','Complain to HR'],a:1,x:'In a matrix, negotiate resource needs, analyse impact and find alternatives; escalate only if unresolved.',d:'people'},
{q:'The product owner is often unavailable, so the team guesses at requirements and rework rises. What should the scrum master do?',o:['Act as product owner','Work with the product owner and management to increase availability or delegate decision authority','Stop the sprint','Ask the team to write their own requirements'],a:1,x:'The scrum master serves the product owner and organization by removing this impediment to value.',d:'process'},
{q:'Your project will replace a manual process in a union-represented workforce. What should you do early in the project?',o:['Wait until deployment to inform workers','Identify the union as a stakeholder, understand its concerns and plan engagement','Ask HR to manage it after launch','Exclude the union to avoid delays'],a:1,x:'Identify and engage stakeholders early, especially those affected by organizational change.',d:'people'},
{q:'You inherit a project mid-way. What should you review FIRST to understand how the project is to be managed?',o:['The lessons learned register','The project management plan','The issue log','The team calendar'],a:1,x:'The project management plan describes how the project is executed, monitored and controlled.',d:'process'},
{q:'A risk owner reports that a trigger condition for a major supplier risk has occurred. What should the PM ensure happens?',o:['The risk is closed','The planned risk response is implemented by the risk owner','A new risk analysis is started from scratch','The sponsor is asked for management reserve immediately'],a:1,x:'Triggers prompt implementing the planned response.',d:'process'},
{q:'Your agile team\'s velocity has dropped for three sprints. What should you do FIRST?',o:['Tell the team to increase velocity','Explore the causes with the team, for example in a retrospective','Add more people to the team','Change the sprint length'],a:1,x:'Investigate collaboratively; velocity is a team planning tool, not a target.',d:'people'},
{q:'A key stakeholder keeps asking for detailed status updates outside the agreed reporting cycle. What should the PM do?',o:['Ignore the requests','Review the communications management plan with the stakeholder and adjust it if their needs have changed','Send all project documents','Escalate to the sponsor'],a:1,x:'Communication needs evolve; revisit the plan to meet legitimate needs efficiently.',d:'people'},
{q:'Senior management wants an organization-wide shift to agile. Teams are sceptical. What is the BEST first step?',o:['Mandate Scrum across all teams immediately','Run a pilot with willing teams, provide coaching and share results','Send everyone a training video','Hire external teams to replace sceptics'],a:1,x:'Transitions succeed with pilots, coaching, leadership support and visible early wins.',d:'business'},
{q:'Two stakeholders give conflicting requirements for the same report. What should the PM do?',o:['Pick the senior stakeholder\'s version','Facilitate a meeting with both to understand needs and reach agreement, referencing business objectives','Implement both versions','Drop the report'],a:1,x:'Collaborative problem solving tied to business objectives resolves requirement conflicts.',d:'people'},
{q:'The team has finished all work packages, but the customer has not formally accepted one deliverable. What should the PM do before closing?',o:['Close the project anyway','Obtain formal acceptance through Validate Scope or document the open item','Give the deliverable to operations','Hold the final payment to the team'],a:1,x:'Closing requires formal acceptance of deliverables, or documentation of why not.',d:'process'},
{q:'A team member suggests a new tool that could cut testing time in half, but it has not been used in the company. How should this be treated?',o:['As an issue','As an opportunity to analyse and possibly exploit or enhance','As a threat to avoid','As a change request to reject'],a:1,x:'This is a positive risk (opportunity). Analyse it and choose a response such as exploit, enhance or share.',d:'process'},
{q:'You notice a colleague\'s PMP application overstated their experience. What should you do?',o:['Ignore it; it is not your business','Report it to PMI as the Code of Ethics requires','Tell other colleagues','Ask the colleague for a favour in exchange for silence'],a:1,x:'The Code requires reporting unethical conduct and violations to appropriate authorities.',d:'business'},
{q:'In a predictive project, the team discovers that a deliverable can meet the requirement more cheaply with a different material. What should happen?',o:['Switch materials immediately','Submit a change request with the analysis','Keep the original design because the baseline is fixed forever','Ask the vendor to decide'],a:1,x:'A change to an approved design goes through change control, even if it saves money.',d:'process'},
{q:'A team in the storming stage has frequent disagreements in meetings. Which leadership approach is MOST appropriate?',o:['Delegating','Coaching and facilitating conflict resolution','Laissez-faire','Coercive'],a:1,x:'Storming teams benefit from coaching and help resolving conflict constructively.',d:'people'},
{q:'A project\'s business case assumed a competitor would not enter the market. The competitor just launched. What should the PM do?',o:['Continue as planned','Inform the sponsor and reassess the business case and benefits','Speed up delivery without telling anyone','Cancel the project immediately'],a:1,x:'Changes that invalidate business case assumptions must be raised so the sponsor can reassess viability.',d:'business'},
{q:'Which artifact BEST helps a newly assigned team member learn who to involve in decisions about each deliverable?',o:['Risk register','RACI chart','Burndown chart','Scope statement'],a:1,x:'The RACI chart shows who is responsible, accountable, consulted and informed for each item.',d:'people'},
{q:'Quality inspections keep finding the same three defect types. What should the PM do to address the problem MOST effectively?',o:['Add more inspectors','Perform root cause analysis and improve the process','Lower the quality standard','Ask the customer to accept the defects'],a:1,x:'Prevention over inspection: find and fix the root cause in the process.',d:'process'},
{q:'A stakeholder on the project steering committee frequently undermines decisions after meetings. What should the PM do?',o:['Remove them from the committee','Meet the stakeholder privately to understand concerns and update the engagement approach','Publicly confront them at the next meeting','Ignore the behaviour'],a:1,x:'Understand the concerns of resistant stakeholders and engage them directly and respectfully.',d:'people'},
{q:'Your organization requires earned value reporting, but your project uses Scrum. What is the BEST approach?',o:['Refuse to report EVM','Tailor by using agile EVM based on completed story points against the release plan','Switch the project to predictive','Report fabricated EVM numbers'],a:1,x:'Tailoring lets you meet governance needs with agile-compatible measures such as agile EVM.',d:'business'},
{q:'The team estimates a work package at 120 hours. The PMO guideline for work packages is 8 to 80 hours. What should the PM consider?',o:['Leave it; guidelines do not matter','Decompose it further if that improves estimating and control','Split the hours across two people','Remove it from the WBS'],a:1,x:'Work packages should be small enough to estimate and control; the 8/80 heuristic suggests further decomposition.',d:'process'},
{q:'An agile team keeps missing its sprint goals because unplanned production support work interrupts it. What should the team consider?',o:['Ignoring support requests','Making support visible, reserving capacity for it, or adopting Kanban for that work','Extending every sprint','Blaming the operations team'],a:1,x:'Make interruptions visible and plan capacity (or use flow-based methods) so commitments are realistic.',d:'process'},
{q:'You realize your project\'s energy consumption will be far higher than the client\'s sustainability goals allow. What should you do?',o:['Proceed; sustainability is not a requirement','Raise it with the client, assess options and handle any change through the proper process','Hide the energy figures','Reduce quality testing to save energy'],a:1,x:'Business environment and stakeholder values matter; raise, assess and manage through change control.',d:'business'},
{q:'The project is complete and the product is in operation. Six months later operations reports benefits below the target. What should happen?',o:['Nothing; the project is closed','The benefit owner analyses variances and recommends actions, as the benefits management plan describes','Reopen the project automatically','Blame the project team'],a:1,x:'Benefits realization continues after closure under the benefit owner defined in the plan.',d:'business'},
{q:'A decision must be made quickly in an emergency, and safety is at risk. Which conflict approach is appropriate?',o:['Collaborate','Force / direct','Withdraw','Smooth'],a:1,x:'Forcing is appropriate when immediate action is needed for safety; follow up later to restore relationships.',d:'people'}
];
