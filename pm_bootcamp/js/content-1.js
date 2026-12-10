/* Course content, part 1: modules 0-4. Each module: lessons, labs, reflection prompts, key terms and a quiz.
   Quiz item: {q, o:[options], a:index of correct option, x:explanation, d:domain override (optional)} */
window.MODULES = window.MODULES || [];

window.MODULES.push({
id:'orient', num:0, domain:'core', hours:2, capm:true,
title:'Orientation and the PMI mindset',
summary:'How the credentials work, how PMI writes situational questions, and the study habits that make this boot camp stick.',
objectives:[
 'Compare CAPM and PMP eligibility, format and content outlines',
 'Explain the "PMI mindset" that situational questions reward',
 'Apply a repeatable technique to read and answer scenario questions',
 'Build a study plan using retrieval practice, spacing and interleaving'
],
sections:[
{h:'How this boot camp works', body:`
<p>This course is a foundation. It gives new project professionals the vocabulary, judgment and core techniques of the discipline, and gives experienced people a structured refresher, before any formal certification course. Every module follows the same loop, because the loop is what turns reading into recall:</p>
<ol>
<li><b>Takeaways and lessons.</b> Each module opens with its key points in 60 seconds, then college-level explanations with worked examples, exam lenses and practitioner notes. Tick "I've got this" when you can explain a section without looking.</li>
<li><b>Labs.</b> Interactive drills on the keystone skills: critical path, earned value, risk analysis, contract math, agile metrics and many classification drills.</li>
<li><b>Reflect.</b> Prompts that connect the concept to work you have done or will do. Writing is retrieval practice in disguise.</li>
<li><b>Quiz.</b> Situational questions in the style of the exam, with an explanation for every answer. Missed questions are logged for later review.</li>
<li><b>Flashcards and notebook.</b> Every key term feeds a spaced-repetition deck. Your notes, reflections and highlights export as a study guide or an Anki/Quizlet deck.</li>
</ol>
<p>Examples throughout come from sawmill and timber projects: shutdowns, kiln and saw-line upgrades, greenfield mills and equipment contracts. The ideas apply to any industry.</p>
<p><b>New to project management?</b> Go in order. Do every lab and every reflection; they build the vocabulary the later modules assume.</p>
<p><b>Experienced practitioner?</b> Take the diagnostic on the Mock exam page first, then go straight to the quizzes of each module. Read only the lessons behind the questions you miss. Your biggest risk is answering "how we do it at my company" instead of "how PMI says it should be done".</p>
<div class="tip"><p>Highlight any sentence in a lesson and a button appears to drop it into your notes for that module. Your notes panel sits on the right (or behind the Notes button on smaller screens).</p></div>`},
{h:'The credentials: CAPM and PMP', body:`
<p>The <b>Certified Associate in Project Management (CAPM)</b> is the entry credential: it tests knowledge of terms, frameworks and processes. The <b>Project Management Professional (PMP)</b> is the experienced practitioner credential: it tests judgment in realistic situations across predictive, agile and hybrid environments.</p>
<div class="scroll"><table>
<thead><tr><th></th><th>CAPM</th><th>PMP</th></tr></thead>
<tbody>
<tr><td>Who it is for</td><td>Students, career changers, team members</td><td>People who have led projects</td></tr>
<tr><td>Education</td><td>Secondary diploma</td><td>Secondary diploma or four-year degree</td></tr>
<tr><td>Experience</td><td>None required</td><td>36 months leading projects in the last 8 years with a four-year degree; 60 months with a secondary diploma</td></tr>
<tr><td>Training</td><td>23 contact hours of project management education</td><td>35 contact hours (or an active CAPM)</td></tr>
<tr><td>Exam</td><td>150 questions, 3 hours</td><td>180 questions, 230 minutes, two 10-minute breaks</td></tr>
<tr><td>Content areas</td><td>PM fundamentals and core concepts; predictive methods; agile frameworks; business analysis frameworks</td><td>People, Process and Business Environment domains; about half the questions use agile or hybrid approaches</td></tr>
<tr><td>Question style</td><td>Mostly knowledge and application</td><td>Mostly situational: "what should the project manager do next?"</td></tr>
</tbody></table></div>
<p class="small">PMI revises its Exam Content Outlines (ECOs) periodically. The PMP outline introduced in 2026 rebalanced the domains toward People and Business Environment (roughly People 33%, Process 41%, Business Environment 26%) and aligns with the PMBOK Guide 8th edition. Download the current ECO for your exam from pmi.org and compare it to this course's module map before you book.</p>
<div class="lens"><p>The PMP does not ask you to recite process inputs and outputs. It asks what a competent, ethical project manager would do. Knowing the terms is necessary but not sufficient; you must know <i>why</i> each practice exists.</p></div>`},
{h:'The PMI mindset', body:`
<p>Situational questions are written from an idealized point of view. The right answer is the one a well-trained project manager in a well-run organization would choose. Internalize these tendencies:</p>
<ul>
<li><b>Assess before you act.</b> Gather facts, review the plan, talk to the people involved. "Analyze the impact" beats "immediately do X".</li>
<li><b>Lead as a servant.</b> Remove impediments, coach, facilitate and empower the team to decide how to do its work.</li>
<li><b>Solve problems at the lowest level first.</b> Talk to the person directly and privately before escalating to the sponsor or functional manager.</li>
<li><b>Respect change control.</b> In a predictive project, no one (including the sponsor) changes a baseline without an approved change request. In agile, new work goes into the backlog for the product owner to prioritize.</li>
<li><b>Be proactive about risk.</b> Look ahead; use the risk register; act on triggers.</li>
<li><b>Deliver value, not just output.</b> The goal is the business outcome in the business case, not merely the deliverable.</li>
<li><b>Tailor.</b> Choose the approach, ceremonies and documentation that fit the project, not "the way we always do it".</li>
<li><b>Act ethically.</b> Responsibility, respect, fairness and honesty win over convenience, every time.</li>
</ul>
<div class="lens"><p>Common wrong answers: escalate to the sponsor first, fire or replace someone, ignore the issue, do the work yourself, add scope the customer didn't ask for (gold plating), or change the baseline without approval.</p></div>`},
{h:'Reading situational questions', body:`
<p>Use the same five-step routine on every question until it is automatic:</p>
<ol>
<li><b>Find the ask.</b> Is it FIRST, NEXT, BEST, MOST likely or LEAST? "First" questions usually reward assessment or communication.</li>
<li><b>Locate the context.</b> Which life cycle (predictive, agile, hybrid)? Which phase? Who are you (project manager, scrum master, team member)?</li>
<li><b>Name the real problem.</b> Strip out the story. Is this a scope change, a conflict, a risk that has occurred, a quality problem, a stakeholder issue?</li>
<li><b>Eliminate two.</b> Usually two options are clearly wrong (unethical, reactive, outside your authority, or ignore the process).</li>
<li><b>Choose with the mindset.</b> Between the last two, choose the one that is proactive, collaborative, follows the agreed process and solves the root cause.</li>
</ol>
<div class="ex"><p><b>Scenario:</b> A key stakeholder emails you asking for a new report feature two weeks before release. What should you do first?</p><p>The problem is a scope change. "Add it, it's small" is gold plating without approval. "Refuse" ignores stakeholder needs. "Escalate to the sponsor" skips a step. "Assess the impact of the request and follow the change control process" is the PMI answer. In an agile setting the equivalent is "ask the product owner to add it to the backlog and prioritize it".</p></div>`},
{h:'Study science for adults with jobs', body:`
<p>Four evidence-based habits matter more than total hours:</p>
<ul>
<li><b>Retrieval practice.</b> Testing yourself beats rereading. Quiz first, read second when refreshing.</li>
<li><b>Spacing.</b> Short sessions spread across weeks beat cramming. The flashcard deck schedules cards you know less often.</li>
<li><b>Interleaving.</b> Mix topics. Mock exams draw from every module so you practise recognising which concept a question is really about.</li>
<li><b>Elaboration.</b> Explain why, in your own words, and link to your own experience. That is what the reflection prompts are for.</li>
</ul>
<p>A realistic plan is 6–10 hours a week for 7–10 weeks, then two or three full-length timed mock exams. Set your exam date and weekly hours on the Roadmap page to see your schedule.</p>`}
],
labs:[{type:'sorter', title:'PMI first move or not?', intro:'For each action, decide whether it is a sound PMI-style first response to a typical problem, or a classic distractor.',
buckets:['Good first move','Distractor'],
items:[
['Review the risk register to see whether the issue was anticipated',0,'Checking existing plans and analysis is assessment before action.'],
['Escalate the disagreement between two developers to their functional manager',1,'Escalation comes after the people involved have tried to resolve it, with your facilitation.'],
['Meet privately with a team member whose work quality has dropped',0,'Address performance issues directly and privately.'],
['Approve the sponsor\'s scope change because the sponsor funds the project',1,'Even sponsor requests go through integrated change control.'],
['Add an extra feature the customer will surely love',1,'That is gold plating: delivering more than the approved scope.'],
['Analyze the impact of a requested change on scope, schedule, cost and quality',0,'Impact analysis is always the step before a decision.'],
['Facilitate a session where the team decides how to solve a technical blocker',0,'Servant leadership: the team owns how the work is done.'],
['Quietly absorb a cost overrun so the sponsor stays happy',1,'This violates honesty. Report variances transparently.']
]}],
reflect:[
'Which credential are you targeting and why now? What will having it change for you in the next two years?',
'Think of a project problem you handled recently. Using the five-step routine, what would the PMI-style first move have been? Was it what you did?',
'When and where will you study each week? Name the specific time blocks and what might get in the way.'
],
terms:[
['CAPM','Certified Associate in Project Management: entry-level PMI credential with no experience requirement.'],
['PMP','Project Management Professional: PMI credential for experienced project leaders, tested with situational questions.'],
['Exam Content Outline (ECO)','PMI\'s published blueprint of domains, tasks and weightings for an exam. The authoritative scope of what is tested.'],
['Contact hours','Hours of formal project management education required to sit the exam: 23 for CAPM, 35 for PMP.'],
['Servant leadership','A leadership style focused on serving the team: removing impediments, coaching and enabling self-organization.'],
['Gold plating','Delivering more than the approved scope without a request, often to please the customer. Discouraged.'],
['Retrieval practice','Learning by recalling information from memory (quizzing), which strengthens retention more than rereading.']
],
quiz:[
{q:'During execution, a senior stakeholder tells you to add a feature because "it will only take a day". What should the project manager do FIRST?',o:['Add the feature since it is small','Decline because the scope is frozen','Evaluate the impact of the request and follow the change control process','Escalate the request to the sponsor'],a:2,x:'Requests for change are assessed for impact and then handled through integrated change control. Adding it is gold plating; refusing outright ignores a legitimate need; escalating skips analysis.'},
{q:'Two team members are in a heated disagreement over a design approach. What is the BEST first step?',o:['Ask their functional managers to decide','Meet with both of them to understand the issue and facilitate a resolution','Make the decision yourself to save time','Ignore it; mature professionals will work it out'],a:1,x:'PMI favours resolving conflict directly at the lowest level, with collaboration/problem solving. Escalation and forcing are later options; ignoring (withdrawing) rarely resolves the root cause.',d:'people'},
{q:'Which statement BEST describes how the PMP exam differs from the CAPM exam?',o:['The PMP covers only predictive methods','The PMP emphasizes situational judgment across predictive, agile and hybrid approaches','The PMP is open-book','The CAPM requires 36 months of experience'],a:1,x:'The PMP tests applied judgment in realistic scenarios; roughly half its questions involve agile or hybrid approaches. CAPM has no experience requirement.'},
{q:'A learner has led projects for ten years. Which study approach is MOST efficient?',o:['Read every lesson twice before any practice','Take a diagnostic, then focus study on missed areas and PMI terminology','Skip agile topics because they are well understood','Memorize all inputs and outputs of every process'],a:1,x:'Retrieval practice and targeted study are most efficient for experienced practitioners. The main risk is answering from company habit rather than PMI standards.'},
{q:'In a question asking what to do FIRST, which kind of answer is most often correct?',o:['Taking corrective action immediately','Escalating to senior management','Gathering information and assessing the situation','Updating the lessons learned register'],a:2,x:'"First" questions usually reward understanding the situation (assess, analyze, review the plan, meet the person) before taking action.'},
{q:'A team member reports they cannot proceed because a test environment is unavailable. As a servant leader, you should:',o:['Tell them to find another task until it is fixed','Work to remove the impediment, coordinating with whoever controls the environment','Log it and discuss it at the next monthly status meeting','Reassign the work to a more resourceful team member'],a:1,x:'Removing impediments promptly is a core servant-leadership responsibility.',d:'people'},
{q:'You discover the previous project manager reported the project as on budget when it was 12% over. What should you do?',o:['Keep reporting on budget until you can recover the variance','Report the true status to the appropriate stakeholders','Ask the team to work unpaid overtime to recover cost','Remove the cost section from the status report'],a:1,x:'The PMI Code of Ethics requires honesty: provide accurate, truthful information. Then plan corrective action transparently.',d:'business'},
{q:'Which habit gives the greatest improvement in long-term retention for the same study time?',o:['Rereading highlighted text','Self-testing spread over several weeks','Watching lecture videos at double speed','Copying the glossary by hand'],a:1,x:'Retrieval practice combined with spacing has the strongest evidence base for durable learning.'}
]
});

window.MODULES.push({
id:'found', num:1, domain:'core', hours:3, capm:true,
title:'Foundations of project management',
summary:'What makes work a project, how projects relate to programs, portfolios and operations, and the environment a project lives in.',
objectives:[
 'Define a project and distinguish it from operations',
 'Differentiate projects, programs and portfolios and their goals',
 'Compare organizational structures and the authority each gives the project manager',
 'Classify enterprise environmental factors and organizational process assets',
 'Select a development approach and life cycle that fits the work'
],
sections:[
{h:'What a project is', body:`
<p>A <b>project</b> is a temporary endeavor undertaken to create a unique product, service or result. Two words carry the definition:</p>
<ul>
<li><b>Temporary</b> means a definite beginning and end, not short. A project ends when its objectives are met, when it is terminated because they cannot be met, when the need no longer exists, or when funding or resources run out. The <i>result</i> may last for decades.</li>
<li><b>Unique</b> means the deliverable has not been produced in exactly this way before, even if it contains repetitive elements (the tenth mill built from the same template still has a unique site, crew, permits and log supply).</li>
</ul>
<p>Projects are elaborated <b>progressively</b>: plans become more detailed as information improves. They exist to create <b>value</b> and are triggered by needs such as market demand, a strategic opportunity, a customer request, a technological advance, a legal requirement or a social need.</p>
<p><b>Operations</b> are ongoing and repetitive (log-yard scaling, running the planer mill, payroll). Projects frequently hand their outputs to operations at closure (a new kiln is handed to the kiln operators), which is why transition planning matters.</p>`},
{h:'Projects, programs and portfolios', body:`
<div class="scroll"><table>
<thead><tr><th></th><th>Project</th><th>Program</th><th>Portfolio</th></tr></thead>
<tbody>
<tr><td>Definition</td><td>Temporary effort to create a unique result</td><td>Related projects and activities managed together to obtain benefits not available individually</td><td>Projects, programs and operations managed as a group to achieve strategic objectives</td></tr>
<tr><td>Focus</td><td>Deliverables, done right</td><td>Benefits, coordinated dependencies</td><td>Strategy, doing the right work</td></tr>
<tr><td>Success measure</td><td>Product quality, time, cost, satisfaction</td><td>Benefits realized</td><td>Aggregate investment performance and benefits</td></tr>
<tr><td>Change</td><td>Controlled within scope</td><td>Expected and managed as benefits evolve</td><td>Monitored in the wider environment</td></tr>
</tbody></table></div>
<p>Components of a portfolio need not be related to one another; components of a program must be. <b>Organizational project management (OPM)</b> is the framework that links portfolio, program and project management to strategy.</p>
<div class="lens"><p>If a scenario mentions aligning work with strategy, choosing which projects to fund or balancing investment risk, it is about portfolio management. Coordinating interdependent projects for shared benefits is program management.</p></div>`},
{h:'Organizational structures and the PMO', body:`
<p>The structure of the performing organization decides how much authority the project manager holds over budget and people.</p>
<div class="scroll"><table>
<thead><tr><th>Structure</th><th>PM authority</th><th>Who controls budget</th><th>PM role</th></tr></thead>
<tbody>
<tr><td>Functional</td><td>Little or none</td><td>Functional manager</td><td>Part-time coordinator or expeditor</td></tr>
<tr><td>Weak matrix</td><td>Low</td><td>Functional manager</td><td>Part-time, coordinator</td></tr>
<tr><td>Balanced matrix</td><td>Low to moderate</td><td>Shared</td><td>Full-time</td></tr>
<tr><td>Strong matrix</td><td>Moderate to high</td><td>Project manager</td><td>Full-time, with project staff</td></tr>
<tr><td>Projectized</td><td>High to almost total</td><td>Project manager</td><td>Full-time, team reports to PM</td></tr>
</tbody></table></div>
<p>In a <b>matrix</b>, team members have two bosses, which creates resource conflicts the PM must negotiate. A <b>composite</b> (hybrid) organization mixes structures.</p>
<p>A <b>project management office (PMO)</b> standardizes governance and shares resources. Its degree of control varies:</p>
<ul><li><b>Supportive</b>: consultative, provides templates and lessons learned; low control.</li>
<li><b>Controlling</b>: requires compliance with frameworks, templates and reviews; moderate control.</li>
<li><b>Directive</b>: directly manages projects; high control.</li></ul>`},
{h:'The project environment: EEFs and OPAs', body:`
<p><b>Enterprise environmental factors (EEFs)</b> are conditions not under the team's control that influence, constrain or direct the project. They can be internal (culture, infrastructure, existing resources, employee capability) or external (market conditions, regulations, social and cultural influences, physical environment, commercial databases).</p>
<p><b>Organizational process assets (OPAs)</b> are the plans, processes, policies, procedures and knowledge bases specific to the performing organization: templates, checklists, past project files, lessons learned repositories, issue and defect databases.</p>
<div class="ex"><p>An air-emissions condition in the kiln permit is an <b>EEF</b>. Your company's standard risk register template is an <b>OPA</b>. Organizational culture is an EEF (you cannot simply change it); the company's change control procedure is an OPA.</p></div>
<div class="lens"><p>Shortcut: if the team could open it as a document or reuse it from a previous project, it is probably an OPA. If it is a condition you must work within, it is an EEF.</p></div>`},
{h:'Life cycles and development approaches', body:`
<p>A <b>project life cycle</b> is the series of phases a project passes through. A <b>development approach</b> is the means used to create and evolve the product within that life cycle.</p>
<ul>
<li><b>Predictive</b> (waterfall): scope, time and cost determined early; change is managed carefully. Fits stable, well-understood requirements (construction, regulated work).</li>
<li><b>Iterative</b>: the solution is refined through repeated cycles; feedback improves understanding.</li>
<li><b>Incremental</b>: the deliverable is produced in successive pieces that add functionality.</li>
<li><b>Adaptive / agile</b>: iterative and incremental with short timeboxes, high customer involvement and requirements expected to change.</li>
<li><b>Hybrid</b>: a combination, for example a predictive hardware build alongside agile software development.</li>
</ul>
<p>The choice depends on requirement certainty, rate of change, risk, the ability to deliver incrementally, regulatory constraints, stakeholder availability and organizational culture. Phases often end with a <b>phase gate</b> (stage gate, kill point) where a go/no-go decision is made.</p>
<p>Do not confuse the <b>project life cycle</b> with the <b>product life cycle</b>, which runs from a product's conception to its retirement and may contain many projects.</p>`},
{h:'Roles and the PMI Talent Triangle', body:`
<ul>
<li><b>Sponsor</b>: provides resources and support, champions the project, approves the charter, makes decisions beyond the PM's authority.</li>
<li><b>Project manager</b>: the person assigned by the performing organization to lead the team responsible for achieving objectives.</li>
<li><b>Functional manager</b>: manages a department and often owns the resources the project borrows.</li>
<li><b>Project team</b>: the people who perform the work.</li>
<li><b>Customer / user</b>: will receive or use the result.</li>
</ul>
<p>PMI's <b>Talent Triangle</b> groups the skills a project professional needs: <b>Ways of Working</b> (predictive, agile, hybrid techniques), <b>Power Skills</b> (communication, collaboration, leadership, empathy) and <b>Business Acumen</b> (understanding strategy, value and the organization).</p>`}
],
labs:[
{type:'sorter', title:'Project, program, portfolio or operations?', intro:'Classify each piece of work.',
buckets:['Project','Program','Portfolio','Operations'],
items:[
['Building a new planer mill at an existing site',0,'Temporary and unique with a defined end.'],
['Daily log-yard scaling and inventory',3,'Ongoing and repetitive: operations.'],
['A modernization initiative coordinating saw-line, kiln and energy projects across several mills for shared output gains',1,'Related projects managed together for combined benefits.'],
['A capital committee deciding which of 40 mill upgrade proposals to fund this year',2,'Selecting and balancing work against strategy is portfolio management.'],
['Replacing the headrig with a new scanning and optimizing system',0,'Temporary effort with a unique result.'],
['Running the planer mill on three shifts',3,'Ongoing production.'],
['Rebuilding a sawmill after a fire',0,'Temporary and unique, even though it is very large.'],
['Managing all capital investments, maintenance and initiatives across the company\'s mills to support the five-year strategy',2,'A mix of projects, programs and operations aligned to strategy.']
]},
{type:'sorter', title:'EEF or OPA?', intro:'Is each item an enterprise environmental factor or an organizational process asset?',
buckets:['EEF','OPA'],
items:[
['New combustible wood-dust safety regulation',0,'External condition the team must comply with.'],
['Lessons learned repository from past projects',1,'A knowledge base owned by the organization.'],
['Organizational culture that discourages risk taking',0,'Internal condition outside the team\'s direct control.'],
['Standard work breakdown structure template',1,'Template = process asset.'],
['Lumber and log market prices',0,'Market conditions are external EEFs.'],
['Company change control procedure',1,'A defined procedure is a process asset.'],
['Remote mill site with a small local labor pool',0,'A condition the project must work within.'],
['Historical cost data from completed projects',1,'Organizational knowledge base.']
]}
],
reflect:[
'Describe a piece of work in your life (job, school, volunteering) that you would now classify as a project, and one you would classify as operations. What makes the difference?',
'What organizational structure do you work in, or expect to work in? How much authority would a project manager have there, and how would that change the way they lead?',
'Pick a project you know. Which development approach did it use, and would a different one have fit better? Why?'
],
terms:[
['Project','A temporary endeavor undertaken to create a unique product, service or result.'],
['Program','Related projects, subsidiary programs and activities managed in a coordinated way to obtain benefits not available from managing them individually.'],
['Portfolio','Projects, programs, subsidiary portfolios and operations managed as a group to achieve strategic objectives.'],
['Operations','Ongoing, repetitive work that sustains the organization.'],
['Progressive elaboration','Iteratively increasing the detail of a plan as more information becomes available.'],
['Enterprise environmental factors (EEFs)','Conditions not under the team\'s control that influence, constrain or direct the project.'],
['Organizational process assets (OPAs)','Plans, processes, policies, procedures and knowledge bases used by the performing organization.'],
['PMO','Project management office: a structure that standardizes governance; supportive, controlling or directive.'],
['Strong matrix','Structure where the project manager has moderate to high authority and controls the budget.'],
['Phase gate','A review at the end of a phase where a decision is made to continue, modify or stop.'],
['Predictive approach','Approach where scope, schedule and cost are determined early and change is carefully controlled.'],
['Hybrid approach','A combination of predictive and adaptive elements tailored to the project.'],
['Sponsor','Person or group who provides resources and support for the project and is accountable for enabling success.']
],
quiz:[
{q:'A mill runs the same planned maintenance shutdown every quarter, following an identical checklist. Which BEST describes this work?',o:['A project, because it has a start and end each quarter','A program of quarterly projects','Operations, because it is ongoing and repetitive','A portfolio component'],a:2,x:'Although each shutdown has dates, the same routine work is repeated, which defines operations. A one-off shutdown to install new equipment would be a project.'},
{q:'You are managing a project in a functional organization. A team member\'s functional manager wants to pull them onto another assignment. What is MOST likely true?',o:['You can deny the request because you control the team','The functional manager holds most of the authority over the resource','The sponsor must sign off on any resource change','The PMO will decide'],a:1,x:'In functional (and weak matrix) organizations the functional manager controls resources; the PM must negotiate.'},
{q:'Which is an example of an organizational process asset?',o:['Government labor law','Market demand for the product','The company\'s lessons learned repository','Available skills in the local labor market'],a:2,x:'Lessons learned repositories are organizational knowledge bases, a type of OPA. The others are EEFs.'},
{q:'An organization wants to ensure its projects collectively support its strategic objectives and to stop funding misaligned work. Which discipline addresses this?',o:['Project management','Program management','Portfolio management','Operations management'],a:2,x:'Portfolio management selects, prioritizes and balances work against strategy.'},
{q:'Requirements for a new shift-supervisor app are uncertain and supervisors want to see working features frequently. Which development approach fits BEST?',o:['Predictive','Adaptive','Waterfall with a long design phase','Fixed-scope predictive with phase gates only'],a:1,x:'High uncertainty, high change and frequent feedback favour an adaptive (agile) approach.'},
{q:'Which PMO type provides templates, training and best practices but requires little compliance?',o:['Directive','Controlling','Supportive','Projectized'],a:2,x:'A supportive PMO plays a consultative role with a low degree of control.'},
{q:'What makes a project "temporary"?',o:['It lasts less than one year','It has a definite beginning and end','Its deliverables are short-lived','Its team is made up of contractors'],a:1,x:'Temporary refers to a definite start and end, not to duration or to the longevity of the result.'},
{q:'A company must build a new kiln building and also roll out production-tracking software whose requirements will evolve with feedback from shift supervisors. Which approach is MOST appropriate?',o:['Fully predictive','Fully agile','Hybrid','No formal approach'],a:2,x:'The stable construction scope suits predictive; the evolving software suits adaptive. Combining them is a hybrid approach.'},
{q:'At a phase-end review, the sponsor decides the business case is no longer valid. What should happen?',o:['Complete the current phase and then reassess','Continue because the project charter is approved','The project may be terminated at the phase gate','The PM should revise the business case to keep it alive'],a:2,x:'Phase gates exist precisely to make continue/modify/stop decisions. A project ends when its need no longer exists.'}
]
});

window.MODULES.push({
id:'princ', num:2, domain:'core', hours:3, capm:true,
title:'Principles, value and performance domains',
summary:'The principle-based view of project management: twelve principles, eight performance domains, the value delivery system and tailoring.',
objectives:[
 'State the twelve project management principles and recognize each in a scenario',
 'Describe the eight project performance domains and their outcomes',
 'Explain the value delivery system and the difference between outputs, outcomes and benefits',
 'Apply tailoring to select approaches, processes and artifacts'
],
sections:[
{h:'From processes to principles', body:`
<p>Earlier editions of the PMBOK Guide were organized around processes (inputs, tools and techniques, outputs). The 7th edition (2021) moved to a <b>principle-based standard</b> because projects now use a spectrum of predictive, agile and hybrid approaches. Principles guide behaviour regardless of approach; processes are one way among many to deliver.</p>
<p>The process groups (Initiating, Planning, Executing, Monitoring and Controlling, Closing) remain essential vocabulary, especially for CAPM, and PMI's <i>Process Groups: A Practice Guide</i> still documents them. The PMBOK Guide 8th edition (2025) restructures the principles and domains again and brings process guidance back alongside them.</p>
<div class="lens"><p>For any edition, the exam rewards the same thinking: deliver value, lead the team, engage stakeholders, tailor the approach, manage uncertainty, and keep quality in the work. Learn the twelve principles below as a vocabulary of good judgment.</p></div>`},
{h:'The twelve principles', body:`
<div class="scroll"><table>
<thead><tr><th>Principle</th><th>What it looks like on the exam</th></tr></thead>
<tbody>
<tr><td>Be a diligent, respectful and caring <b>steward</b></td><td>Integrity, care for resources, compliance, transparency, trustworthiness</td></tr>
<tr><td>Create a collaborative project <b>team</b> environment</td><td>Team agreements, shared accountability, psychological safety</td></tr>
<tr><td>Effectively engage with <b>stakeholders</b></td><td>Proactive engagement, understanding interests and influence</td></tr>
<tr><td>Focus on <b>value</b></td><td>Continually check alignment with business objectives and benefits</td></tr>
<tr><td>Recognize, evaluate and respond to <b>system interactions</b></td><td>Systems thinking: a change in one area ripples into others</td></tr>
<tr><td>Demonstrate <b>leadership</b> behaviors</td><td>Adapt style to the situation; anyone can lead</td></tr>
<tr><td><b>Tailor</b> based on context</td><td>Choose "just enough" process for this project</td></tr>
<tr><td>Build <b>quality</b> into processes and deliverables</td><td>Prevention over inspection; meet acceptance criteria</td></tr>
<tr><td>Navigate <b>complexity</b></td><td>Human behaviour, system behaviour, ambiguity</td></tr>
<tr><td>Optimize <b>risk</b> responses</td><td>Responses that are timely, cost-effective, owned and agreed</td></tr>
<tr><td>Embrace <b>adaptability and resiliency</b></td><td>Learn from feedback, recover from setbacks</td></tr>
<tr><td>Enable <b>change</b> to achieve the envisioned future state</td><td>Organizational change management, helping people adopt the outcome</td></tr>
</tbody></table></div>
<p>The principles are deliberately not numbered by importance; they overlap and reinforce each other.</p>`},
{h:'The eight performance domains', body:`
<p>A <b>performance domain</b> is a group of related activities critical to delivering outcomes. They operate as an integrated system, not in sequence.</p>
<ol>
<li><b>Stakeholders</b>: productive working relationships and agreement on objectives.</li>
<li><b>Team</b>: shared ownership, high performance, leadership demonstrated by all.</li>
<li><b>Development approach and life cycle</b>: approach and cadence consistent with the deliverables.</li>
<li><b>Planning</b>: organized, coordinated progress with a holistic plan that evolves.</li>
<li><b>Project work</b>: efficient processes, managing physical resources, procurement and knowledge.</li>
<li><b>Delivery</b>: scope and quality delivered so the project contributes to business objectives.</li>
<li><b>Measurement</b>: reliable understanding of status, actionable data, timely decisions.</li>
<li><b>Uncertainty</b>: awareness of risk, ambiguity, complexity and volatility, and responses to them.</li>
</ol>
<div class="tip"><p>"VUCA" (volatility, uncertainty, complexity, ambiguity) is a handy shorthand for the uncertainty domain. Ambiguity is unclear meaning; uncertainty is unknown outcomes; volatility is rapid, unpredictable change; complexity is many interacting parts.</p></div>`},
{h:'The value delivery system', body:`
<p>Projects do not exist for their own sake. PMI describes a <b>value delivery system</b>: strategy drives portfolios, programs and projects; these produce <b>outputs</b> (deliverables) that enable <b>outcomes</b> (changed capabilities or behaviours) that create <b>benefits</b> (measurable gains) and ultimately <b>value</b> for the organization and its stakeholders.</p>
<div class="ex"><p>Output: a new optimizing edger with a board scanner. Outcome: operators run the optimized cut solution on every board. Benefit: lumber recovery rises 3%, about 1.35 MMBF more lumber a year from the same logs at a 45 MMBF mill. Value: higher margin per log and less waste, supporting the strategy.</p></div>
<p>Governance and feedback loops connect the layers: information from operations and benefits tracking informs future strategy and portfolio decisions.</p>`},
{h:'Tailoring and models, methods, artifacts', body:`
<p><b>Tailoring</b> is the deliberate adaptation of the approach, governance and processes to suit the environment and the work. A typical tailoring process: select an initial development approach, tailor for the organization, tailor for the project, then implement ongoing improvement (retrospectives and lessons learned).</p>
<p>The PMBOK Guide groups tools into:</p>
<ul><li><b>Models</b>: thinking strategies that explain a process or phenomenon (for example situational leadership, Tuckman, Kano).</li>
<li><b>Methods</b>: means for achieving an outcome (for example earned value analysis, daily standups, Monte Carlo simulation).</li>
<li><b>Artifacts</b>: templates, documents, outputs or deliverables (for example the charter, risk register, burndown chart).</li></ul>
<div class="lens"><p>When a question asks how to adapt a corporate methodology for a small, low-risk internal project, the answer involves tailoring, not skipping governance entirely and not applying every template blindly.</p></div>`}
],
labs:[{type:'sorter', title:'Which principle is in play?', intro:'Match each behaviour to the principle it best demonstrates. Pick from the drop-down.',
buckets:['Stewardship','Team','Stakeholders','Value','Systems thinking','Leadership','Tailoring','Quality','Complexity','Risk','Adaptability & resiliency','Change'],
items:[
['The PM refuses a vendor gift that could influence a contract decision',0,'Integrity and trustworthiness are stewardship.'],
['Mid-project, the team re-checks that the planned features still support the business case',3,'Continually evaluating alignment with business value.'],
['The PM realizes that shortening testing will increase support costs after launch',4,'Seeing how parts of the system interact over time.'],
['A small internal project uses a one-page charter instead of the full corporate template',6,'Adapting process to context.'],
['A training and communication plan helps sawyers adopt a new optimizer workflow',11,'Enabling people to change and reach the future state.'],
['The team drafts a working agreement on core hours and decision rules',1,'Building a collaborative team environment.'],
['After a failed launch, the team runs a retrospective and pivots its release approach',10,'Learning and recovering from setbacks.'],
['Defects are prevented through peer reviews rather than caught at the end',7,'Building quality into processes.'],
['The PM changes from directing to coaching as the team matures',5,'Adapting leadership behaviour to the situation.'],
['The PM meets an opposed community group early to understand their concerns',2,'Proactive stakeholder engagement.'],
['The team chooses to accept a low-impact threat rather than spend heavily on mitigation',9,'Responses proportionate to the risk.'],
['Unclear regulations and shifting dependencies prompt the team to run small experiments before committing',8,'Navigating complexity and ambiguity.']
]}],
reflect:[
'Which of the twelve principles is your natural strength, and which one do you most neglect? Give a concrete example of each.',
'Trace a project you know through the value delivery system: what were its outputs, outcomes and benefits? Were benefits ever measured?',
'Describe one thing you would tailor down (do less of) and one thing you would tailor up (do more of) on your current or next project.'
],
terms:[
['Principle','A fundamental norm or value that guides behaviour on projects regardless of approach.'],
['Performance domain','A group of related activities critical to the effective delivery of project outcomes.'],
['Value delivery system','The system by which strategy flows through portfolios, programs, projects and operations to create value.'],
['Output','A deliverable produced by a project.'],
['Outcome','The end result or consequence of a process or project, such as a new capability.'],
['Benefit','A measurable gain realized by the organization and beneficiaries as a result of the outcome.'],
['Tailoring','Deliberate adaptation of approach, governance and processes to suit the project and its environment.'],
['Systems thinking','Viewing the project as a system of interdependent parts whose interactions produce outcomes.'],
['VUCA','Volatility, uncertainty, complexity and ambiguity: dimensions of the uncertainty a project faces.'],
['Artifact','A template, document, output or project deliverable, such as a risk register or burndown chart.'],
['Stewardship','Acting with integrity, care, trustworthiness and compliance, within and outside the organization.']
],
quiz:[
{q:'A project delivers a new log-yard inventory system on time and on budget, but yard crews keep using paper tally sheets and inventory errors do not fall. What has the project failed to achieve?',o:['Its outputs','Its outcomes and benefits','Its schedule baseline','Its quality control'],a:1,x:'The output (the system) exists, but the outcome (changed behaviour) and benefit (fewer errors) were not realized. This points to the change and value principles.',d:'business'},
{q:'Your company\'s methodology requires 22 documents. Your project is a two-week, low-risk internal improvement. What should you do?',o:['Produce all 22 documents to stay compliant','Skip all documentation because the project is small','Tailor the methodology with the PMO to use the documents that add value','Ask the sponsor to cancel the methodology'],a:2,x:'Tailoring adapts process to context, working within governance (with the PMO) rather than ignoring it.'},
{q:'Which performance domain is MOST concerned with establishing reliable status information that supports timely decisions?',o:['Planning','Delivery','Measurement','Project work'],a:2,x:'The measurement domain covers assessing performance and acting to maintain acceptable performance.'},
{q:'A PM notices that accelerating construction will compress the commissioning window and raise safety risk for operations staff. Which principle is the PM applying?',o:['Tailoring','Systems thinking','Stewardship','Leadership'],a:1,x:'Recognizing how changes in one part ripple through the whole system is systems thinking.'},
{q:'Which is an example of a method rather than an artifact?',o:['Risk register','Burndown chart','Monte Carlo simulation','Project charter'],a:2,x:'Monte Carlo simulation is a means of achieving an outcome (a method). The others are artifacts.'},
{q:'Regulations affecting your product are being rewritten and nobody can say what the final rules will mean. This is BEST described as:',o:['Ambiguity','Volatility','A known risk','A constraint'],a:0,x:'Ambiguity is lack of clarity about meaning or cause; the rules exist but their meaning is unclear.'},
{q:'Which principle is MOST directly demonstrated by refusing to sign off a test report you know is incomplete?',o:['Value','Stewardship','Team','Complexity'],a:1,x:'Stewardship includes integrity, honesty and compliance.',d:'business'},
{q:'In the value delivery system, what typically links strategy to projects?',o:['Operations','Portfolios and programs','The project management plan','The procurement function'],a:1,x:'Strategy is executed through portfolios and programs, which authorize and coordinate projects.'}
]
});

window.MODULES.push({
id:'integ', num:3, domain:'process', hours:4, capm:true,
title:'Integration: initiating, planning and change control',
summary:'The glue of project management: business case, charter, the project management plan, integrated change control and closing.',
objectives:[
 'Explain the business case, benefits management plan and project charter and who owns each',
 'Identify the components of the project management plan and its baselines',
 'Execute the integrated change control process in the correct sequence',
 'Distinguish work performance data, information and reports',
 'Close a project or phase completely, including knowledge transfer'
],
sections:[
{h:'The five process groups', body:`
<p>Predictive project management organizes work into five process groups. They are not phases; they overlap and repeat in every phase.</p>
<ul>
<li><b>Initiating</b>: define a new project or phase and obtain authorization (charter, stakeholder identification).</li>
<li><b>Planning</b>: establish scope, refine objectives and define the course of action.</li>
<li><b>Executing</b>: complete the work defined in the plan.</li>
<li><b>Monitoring and Controlling</b>: track, review and regulate progress; identify and approve changes.</li>
<li><b>Closing</b>: formally complete or close the project, phase or contract.</li>
</ul>
<p><b>Integration management</b> coordinates all the knowledge areas so that trade-offs between scope, schedule, cost, quality, resources and risk are made deliberately. Integration is the one job the project manager cannot delegate.</p>`},
{h:'Business documents and the charter', body:`
<p>Before a project starts, two business documents usually exist:</p>
<ul>
<li><b>Business case</b>: the economic feasibility study justifying the investment. It documents the business need, analysis of the situation, options considered and a recommendation. Owned by the sponsor.</li>
<li><b>Benefits management plan</b>: describes how and when benefits will be delivered and measured: target benefits, timeframe, owner, metrics, assumptions and risks.</li>
</ul>
<p>Financial measures used to select projects include <b>net present value (NPV)</b> (higher is better; positive means value is created), <b>internal rate of return (IRR)</b> (higher is better), <b>payback period</b> (shorter is better) and <b>benefit-cost ratio (BCR)</b> (above 1 is favourable). <b>Opportunity cost</b> is the value of the option not chosen. Sunk costs are spent already and should not influence future decisions.</p>
<p>The <b>project charter</b> formally authorizes the project and gives the project manager authority to apply organizational resources. It is issued by the sponsor (or initiator) and typically contains: purpose, measurable objectives and success criteria, high-level requirements and risks, summary milestones, preapproved budget, key stakeholders, approval requirements, exit criteria, the assigned PM and their authority, and the sponsor's name.</p>
<div class="lens"><p>The PM should be assigned as early as possible, ideally while the charter is being developed, and helps write it. But the sponsor signs it. No charter means no authority: if you are asked to start work without one, getting the charter is the first step.</p></div>
<p>The <b>assumption log</b> begins at initiation, recording high-level assumptions and constraints from the business case and charter. Constraints are limiting factors (a fixed launch date); assumptions are things believed true without proof (the vendor will deliver on time).</p>`},
{h:'The project management plan', body:`
<p>The <b>project management plan</b> describes how the project will be executed, monitored, controlled and closed. It integrates:</p>
<ul>
<li><b>Subsidiary management plans</b>: scope, requirements, schedule, cost, quality, resource, communications, risk, procurement, stakeholder engagement, plus change and configuration management plans.</li>
<li><b>Baselines</b>: the approved <b>scope baseline</b> (scope statement, WBS, WBS dictionary), <b>schedule baseline</b> and <b>cost baseline</b>. Together they form the <b>performance measurement baseline</b> against which performance is measured.</li>
<li>Other components such as the performance measurement approach, development approach and life cycle description.</li>
</ul>
<p><b>Project documents</b> are separate: the issue log, risk register, assumption log, lessons learned register, requirements documentation and so on. Documents can be updated as you go; plan components and especially baselines change only through change control.</p>
<div class="tip"><p>A <b>kickoff meeting</b> marks the end of planning and start of execution in predictive projects: it aligns stakeholders on objectives, roles and the plan.</p></div>`},
{h:'Executing and monitoring: data to reports', body:`
<p><b>Direct and manage project work</b> produces deliverables, work performance data, the issue log and change requests. <b>Manage project knowledge</b> uses existing knowledge and creates new knowledge, both <b>explicit</b> (codified in documents) and <b>tacit</b> (in people's heads, shared through conversation, mentoring and communities of practice).</p>
<p>Performance information matures as it moves through the project:</p>
<ol>
<li><b>Work performance data</b>: raw observations (task 3.2 is 60% complete; $12,400 spent).</li>
<li><b>Work performance information</b>: data analysed against the plan (CPI 0.88; two weeks behind).</li>
<li><b>Work performance reports</b>: information compiled for decisions (status dashboard to the steering committee).</li>
</ol>
<p>Monitoring compares actual to planned performance and recommends <b>corrective action</b> (bring future performance back in line), <b>preventive action</b> (reduce the probability of future negative performance) or <b>defect repair</b> (fix a nonconforming product). All three are change requests.</p>`},
{h:'Integrated change control', body:`
<p>Any stakeholder can request a change. In a predictive project every change to an approved deliverable, plan component or baseline follows <b>Perform Integrated Change Control</b>:</p>
<ol>
<li>Identify the need for change (or receive the request).</li>
<li>Document it in a formal change request and log it in the change log.</li>
<li>Analyze the impact on scope, schedule, cost, quality, resources and risk, and consider options.</li>
<li>Submit to the decision maker: the PM within their authority, or the <b>change control board (CCB)</b>.</li>
<li>Decide: approve, reject or defer.</li>
<li>If approved, update the plan, baselines and documents.</li>
<li>Communicate the decision to stakeholders.</li>
<li>Implement the change (Direct and Manage Project Work) and verify it.</li>
</ol>
<p><b>Configuration management</b> controls the specifications of the product (versions, identification, status accounting, verification). <b>Change management</b> controls changes to the project and its baselines.</p>
<div class="lens"><p>In agile, changes to the product are expected: new requests go to the product backlog and the product owner prioritizes them. Sprint scope is protected during the sprint. Changes to the overall budget or end date in a hybrid project may still go through formal change control.</p></div>`},
{h:'Closing a project or phase', body:`
<p>Closing is skipped surprisingly often, which is why the exam likes it. <b>Close Project or Phase</b> includes:</p>
<ul>
<li>Confirming formal acceptance of deliverables (from Validate Scope).</li>
<li>Closing procurements and confirming contract terms are met.</li>
<li>Transferring the product to operations or the customer.</li>
<li>Finalizing and archiving records, updating OPAs.</li>
<li>Completing lessons learned and the final report (summarizing how scope, quality, cost, schedule and benefits objectives were met).</li>
<li>Releasing resources and celebrating with the team.</li>
</ul>
<p>Even a <b>terminated</b> project must be closed: document why, archive what was done and capture lessons.</p>`}
],
labs:[
{type:'sequence', title:'Run a change request', intro:'During construction of a greenfield mill, the owner asks to change the kiln door specification. Put the steps in the correct order, then check.',
items:['Change request is documented and logged','Impact on scope, schedule, cost, quality and risk is analysed','Request goes to the change control board','CCB approves the change','Baselines and plan components are updated','Decision is communicated to stakeholders','Change is implemented and verified']},
{type:'sorter', title:'Data, information or report?', intro:'Classify each item along the monitoring chain.',
buckets:['Work performance data','Work performance information','Work performance report'],
items:[
['Actual cost of the kiln foundations to date is $84,000',0,'A raw measurement.'],
['The project is 9% over budget for the work completed',1,'Data compared to the plan.'],
['Monthly dashboard sent to the steering committee',2,'Compiled for decision makers.'],
['37 boards were logged out of thickness tolerance this shift',0,'Raw observation.'],
['SPI of 0.92 indicates we are behind schedule',1,'Analysed in context.'],
['Executive status memo with forecasts and recommendations',2,'A report.']
]}
],
reflect:[
'Have you worked on a project that never had a charter, or had one nobody read? What problems did that cause, and what would a good charter have prevented?',
'Describe a change that went wrong because it skipped analysis or communication. Which step in the change control sequence was missed?',
'What does closing look like where you work? List three closing activities that usually get skipped and the cost of skipping each.'
],
terms:[
['Project charter','Document issued by the sponsor that formally authorizes the project and gives the PM authority to apply resources.'],
['Business case','Documented economic feasibility study establishing the validity of the benefits of a selected option.'],
['Benefits management plan','Describes how and when the benefits of a project will be delivered and measured.'],
['Assumption log','Records assumptions and constraints throughout the project.'],
['Project management plan','Integrated document describing how the project will be executed, monitored, controlled and closed.'],
['Performance measurement baseline','The integrated scope, schedule and cost baselines used to compare execution and measure performance.'],
['Change control board (CCB)','A formally constituted group responsible for reviewing and approving or rejecting changes.'],
['Change log','A comprehensive list of changes submitted and their current status.'],
['Corrective action','Activity that realigns the performance of project work with the plan.'],
['Preventive action','Activity that ensures future performance of project work is aligned with the plan.'],
['Defect repair','Activity to modify a nonconforming product or component.'],
['Tacit knowledge','Personal knowledge that is difficult to articulate, such as beliefs, experience and insight.'],
['NPV','Net present value: present value of future cash flows minus investment. Positive is good; higher is better.'],
['Sunk cost','Money already spent; it should not influence decisions about the future.'],
['Configuration management','Controls product specifications and versions to ensure the product matches what was agreed.']
],
quiz:[
{q:'A functional manager asks you to begin work on a new initiative tomorrow. No charter exists. What should you do FIRST?',o:['Start planning immediately to save time','Work with the sponsor to develop and approve a project charter','Create the work breakdown structure','Hold a kickoff meeting'],a:1,x:'Without a charter, the project is not authorized and the PM has no formal authority. Developing the charter is first.'},
{q:'Who is responsible for signing the project charter?',o:['The project manager','The project sponsor or initiator','The PMO','The customer\'s legal team'],a:1,x:'The sponsor (or initiator at an appropriate level) issues and signs the charter.'},
{q:'During execution, a team member discovers a design flaw that will cause a defect if not fixed. A fix would change the approved design. What should happen next?',o:['The team member fixes it immediately','The PM submits a change request and analyses its impact','The PM informs the customer that the product will have a defect','The PM updates the scope baseline'],a:1,x:'Fixing the design changes an approved deliverable, so a change request is raised and its impact analysed before approval.'},
{q:'Project A has an NPV of $120,000 over 4 years. Project B has an NPV of $95,000 over 2 years. Which should be selected based on NPV?',o:['Project B, because it is shorter','Project A, because it has the higher NPV','Neither; NPV must be divided by years','Project B, because shorter projects are less risky'],a:1,x:'NPV already accounts for the time value of money; select the higher NPV. Do not divide by the number of years.'},
{q:'The CCB approves a change to extend a deliverable\'s scope. What is the NEXT step?',o:['Implement the change','Update the project management plan and baselines, and communicate the decision','Run a quality audit','Close the change request'],a:1,x:'After approval, update the affected plans and baselines and communicate before implementing.'},
{q:'Which of these is work performance information?',o:['The team worked 320 hours this week','The CPI is 0.94, meaning we get $0.94 of value for each $1 spent','A status report emailed to the sponsor','The actual start date of activity 4.3'],a:1,x:'Information is data analysed in context. Raw hours and dates are data; an emailed status report is a report.'},
{q:'A project is terminated halfway through because the market collapsed. What should the project manager do?',o:['Release the team immediately and move on','Perform closing activities including documenting the reasons and lessons learned','Continue until the deliverables are complete','Wait for a new business case'],a:1,x:'Terminated projects are still closed formally: reasons documented, records archived, lessons captured, resources released.'},
{q:'In an agile project, the customer requests a new feature mid-sprint. What should the team do?',o:['Stop the sprint and start planning again','Add it to the product backlog for the product owner to prioritize','Submit a change request to the CCB','Add it to the current sprint because the customer asked'],a:1,x:'Agile embraces change through the backlog. The product owner prioritizes it; the current sprint goal is protected.'},
{q:'Which document set forms the scope baseline?',o:['Project charter, WBS and requirements documentation','Scope statement, WBS and WBS dictionary','Scope management plan and requirements traceability matrix','WBS and schedule baseline'],a:1,x:'The scope baseline is the approved scope statement, WBS and WBS dictionary.'},
{q:'Each mill start-up team keeps rediscovering how to tune the kiln controls because the commissioning expert left. Which practice would BEST prevent this?',o:['Writing a longer status report','Managing project knowledge, including capturing tacit knowledge through pairing and documentation','Adding the issue to the risk register only','Escalating to the PMO'],a:1,x:'Manage Project Knowledge addresses both explicit and tacit knowledge, so expertise is shared rather than lost.'}
]
});

window.MODULES.push({
id:'scope', num:4, domain:'process', hours:4, capm:true,
title:'Scope and requirements',
summary:'Collecting requirements, defining and decomposing scope, validating deliverables, and managing scope in agile backlogs.',
objectives:[
 'Select requirements elicitation techniques for a situation',
 'Build and judge a work breakdown structure using the 100% rule',
 'Distinguish Validate Scope from Control Quality and Control Scope',
 'Recognize scope creep and gold plating and respond appropriately',
 'Write user stories with acceptance criteria and apply INVEST and MoSCoW'
],
sections:[
{h:'Planning scope and collecting requirements', body:`
<p>The <b>scope management plan</b> describes how scope will be defined, validated and controlled. The <b>requirements management plan</b> describes how requirements will be analysed, documented, prioritized, traced and changed.</p>
<p>Requirements are conditions or capabilities that must be present. Typical categories: business, stakeholder, solution (functional and nonfunctional), transition and readiness, project, and quality requirements.</p>
<p>Common elicitation and decision techniques:</p>
<ul>
<li><b>Interviews</b> and <b>questionnaires/surveys</b> (surveys suit large, dispersed groups).</li>
<li><b>Focus groups</b>: pre-qualified stakeholders discussing expectations with a moderator.</li>
<li><b>Facilitated workshops</b>: cross-functional sessions such as JAD (joint application design) in software or QFD (quality function deployment, "voice of the customer") in manufacturing.</li>
<li><b>Brainstorming</b>, <b>nominal group technique</b> (brainstorm, then vote to rank), <b>affinity diagrams</b> (group ideas), <b>mind mapping</b>.</li>
<li><b>Observation / job shadowing</b>: when people cannot articulate how they work.</li>
<li><b>Prototypes</b> and <b>storyboarding</b>: tangible models to get early feedback.</li>
<li><b>Benchmarking</b>, <b>document analysis</b>, <b>context diagrams</b> (show system scope and interactions).</li>
<li><b>Decision making</b>: unanimity, majority (more than 50%), plurality (largest block, even if under 50%), autocratic (one person decides), multicriteria decision analysis (weighted criteria matrix). The <b>Delphi technique</b> gathers anonymous expert opinion in rounds to reach consensus without groupthink.</li>
</ul>
<p>The <b>requirements traceability matrix</b> links each requirement to its business objective, the deliverable that satisfies it and the tests that verify it, from origin to delivery.</p>`},
{h:'Defining scope and building the WBS', body:`
<p>The <b>project scope statement</b> describes the product scope, deliverables, acceptance criteria and, importantly, <b>exclusions</b> (what is out of scope), plus constraints and assumptions.</p>
<p>The <b>work breakdown structure (WBS)</b> is a hierarchical decomposition of the total scope of work to be carried out by the team. Key rules:</p>
<ul>
<li><b>100% rule</b>: the WBS includes all the work, and only the work; the children of any element add up to 100% of the parent.</li>
<li>It is <b>deliverable-oriented</b> (nouns, not verbs). Activities come later, in the schedule.</li>
<li>The lowest level is the <b>work package</b>, which can be estimated, scheduled, assigned and controlled. A common heuristic is 8 to 80 hours of effort.</li>
<li><b>Control accounts</b> are management control points above work packages where scope, budget and schedule are integrated and compared to earned value.</li>
<li>The <b>WBS dictionary</b> details each element: description, responsible organization, milestones, resources, cost estimates, acceptance criteria.</li>
<li><b>Rolling wave planning</b> decomposes near-term work in detail and leaves far-term work at a higher level (planning packages).</li>
</ul>
<p>The approved scope statement, WBS and WBS dictionary form the <b>scope baseline</b>.</p>`},
{h:'Validate scope versus control quality', body:`
<p>Two processes inspect deliverables, for different reasons:</p>
<div class="scroll"><table>
<thead><tr><th></th><th>Control Quality</th><th>Validate Scope</th></tr></thead>
<tbody>
<tr><td>Question</td><td>Is it correct? Does it meet the quality requirements?</td><td>Is it accepted? Does it meet the customer's acceptance criteria?</td></tr>
<tr><td>Who</td><td>Usually the team / quality function, internal</td><td>Customer or sponsor, external</td></tr>
<tr><td>When</td><td>Before validation</td><td>After quality control</td></tr>
<tr><td>Output</td><td>Verified deliverables</td><td>Accepted deliverables</td></tr>
</tbody></table></div>
<p><b>Control Scope</b> monitors the status of scope and manages changes to the scope baseline. It prevents <b>scope creep</b>: uncontrolled expansion of scope without adjustments to time, cost and resources. <b>Gold plating</b> is the team deliberately adding extras the customer didn't request.</p>
<div class="lens"><p>Sequence to memorize: deliverables are created (Direct and Manage Work) → verified (Control Quality) → accepted (Validate Scope) → handed over (Close Project or Phase).</p></div>`},
{h:'Scope in agile: backlogs and user stories', body:`
<p>In adaptive projects, scope emerges. Instead of a fixed scope baseline, the team maintains a <b>product backlog</b>: an ordered list of everything that might be needed, owned and prioritized by the <b>product owner</b>.</p>
<ul>
<li>A <b>user story</b> describes a need from the user's perspective: <i>As a [role], I want [capability] so that [benefit].</i></li>
<li><b>Acceptance criteria</b> define the conditions a story must satisfy to be accepted (often written as Given / When / Then).</li>
<li><b>INVEST</b>: good stories are Independent, Negotiable, Valuable, Estimable, Small and Testable.</li>
<li><b>Epics</b> are large stories that are split into smaller ones; <b>themes</b> group related stories.</li>
<li><b>Definition of Ready (DoR)</b>: when a story is clear enough to pull into a sprint. <b>Definition of Done (DoD)</b>: the shared quality standard every increment must meet.</li>
<li><b>MoSCoW</b> prioritization: Must have, Should have, Could have, Won't have (this time).</li>
<li><b>Minimum viable product (MVP)</b>: the smallest product that lets you learn from real users. <b>Minimum business increment (MBI)</b> or minimum marketable feature: the smallest unit that delivers value.</li>
<li><b>Backlog refinement</b> (grooming) is the ongoing activity of adding detail, estimates and order to backlog items.</li>
</ul>
<div class="ex"><p><b>Weak:</b> "The system shall show downtime."<br><b>Better:</b> "As a shift supervisor, I want to see stopped minutes by machine for my shift so that I can target the biggest losses first."<br><b>Acceptance:</b> Given a completed shift, when I open the downtime view, then each machine shows its total stopped minutes and top three causes, within 5 seconds.</p></div>`}
],
labs:[
{type:'sorter', title:'Which process is happening?', intro:'Classify each situation.',
buckets:['Control Quality','Validate Scope','Control Scope'],
items:[
['The controls engineer runs test sequences on the sorter PLC logic before the owner walkthrough',0,'Internal verification of correctness.'],
['The mill owner signs the acceptance certificate for the commissioned kiln',1,'Formal customer acceptance.'],
['The PM compares installed equipment against the scope baseline and finds an unapproved extra conveyor',2,'Monitoring scope and detecting creep.'],
['An inspector measures concrete strength samples',0,'Checking conformance to quality requirements.'],
['The sponsor reviews the deliverable against acceptance criteria and accepts it',1,'Acceptance by the sponsor.'],
['The PM analyses the scope impact of a requested second trimmer saw and submits a change request',2,'Managing changes to the scope baseline.']
]},
{type:'sorter', title:'Spot the INVEST problem', intro:'Each user story violates one INVEST quality. Which one?',
buckets:['Independent','Valuable','Estimable','Small','Testable'],
items:[
['"As a user, I want the system to be fast."',4,'No measurable condition to test against.'],
['"As a developer, I want to refactor the database layer."',1,'No stated benefit to a user or the business.'],
['"As a mill manager, I want a complete production system with scanning, grading, tally, maintenance and reporting."',3,'That is an epic; it should be split.'],
['"As a grader, I want the grade screen part 2, which only works once stories 41 and 42 ship together."',0,'Tightly coupled to other stories.'],
['"As an analyst, I want AI insights on everything." (nobody can say what it involves)',2,'Too vague to estimate.']
]}
],
reflect:[
'Recall a requirement that was misunderstood on a project. Which elicitation technique would have caught it earlier, and why?',
'Sketch (in your notes) the first two levels of a WBS for a project you know. Does it pass the 100% rule? What is missing?',
'Rewrite a vague requirement from your own work as a user story with two acceptance criteria.'
],
terms:[
['Requirements traceability matrix','Grid linking product requirements from their origin to the deliverables and tests that satisfy them.'],
['Scope statement','Description of project scope, major deliverables, acceptance criteria, exclusions, assumptions and constraints.'],
['Work breakdown structure (WBS)','Hierarchical decomposition of the total scope of work to accomplish objectives and create deliverables.'],
['Work package','The lowest level of the WBS, for which cost and duration can be estimated and managed.'],
['100% rule','The WBS represents all of the work and only the work; children sum to 100% of the parent.'],
['WBS dictionary','Document giving detailed deliverable, activity and scheduling information about each WBS component.'],
['Control account','Management control point where scope, budget, actual cost and schedule are integrated and compared to earned value.'],
['Scope baseline','Approved scope statement, WBS and WBS dictionary; changed only through formal change control.'],
['Validate Scope','Formalizing acceptance of completed deliverables with the customer or sponsor.'],
['Scope creep','Uncontrolled expansion of scope without adjustments to time, cost and resources.'],
['User story','Short description of value from a user\'s perspective: As a..., I want..., so that....'],
['INVEST','Independent, Negotiable, Valuable, Estimable, Small, Testable: criteria for good user stories.'],
['Definition of Done','Shared checklist of criteria an increment must meet to be considered complete.'],
['MoSCoW','Prioritization into Must have, Should have, Could have and Won\'t have this time.'],
['Delphi technique','Anonymous rounds of expert input converging on consensus while avoiding undue influence.'],
['Nominal group technique','Brainstorming followed by voting to rank the most useful ideas.'],
['Rolling wave planning','Planning near-term work in detail and future work at a higher level.']
],
quiz:[
{q:'A millwright suggests adding an extra walkway to the kiln because "the owner will love it". It was not in the requirements. This is an example of:',o:['Scope creep','Gold plating','Progressive elaboration','Rolling wave planning'],a:1,x:'Gold plating is the team adding unrequested extras. Scope creep is uncontrolled expansion typically driven by requests.'},
{q:'The customer has just inspected and formally accepted a deliverable. Which process was performed?',o:['Control Quality','Validate Scope','Control Scope','Define Scope'],a:1,x:'Formal acceptance of deliverables by the customer or sponsor is Validate Scope.'},
{q:'Which statement about the WBS is TRUE?',o:['It lists project activities in sequence','It is organized around deliverables and contains 100% of the project work','It is created by the sponsor before the charter','It contains only the work of external vendors'],a:1,x:'The WBS is deliverable-oriented and follows the 100% rule. Activities and sequencing belong to the schedule.'},
{q:'You need input from 300 equipment operators across ten mills about requirements for a new maintenance app. Which technique is MOST efficient?',o:['One-on-one interviews','Focus groups','Questionnaires and surveys','Job shadowing'],a:2,x:'Surveys collect information quickly from large, geographically dispersed groups.'},
{q:'Experts disagree strongly about a forecast and one senior expert tends to dominate meetings. Which technique BEST reduces this influence?',o:['Brainstorming','Delphi technique','Autocratic decision making','Majority voting'],a:1,x:'Delphi uses anonymous rounds, preventing domination by strong personalities.'},
{q:'In a group decision, option A gets 40% of votes, B gets 35% and C gets 25%. The group selects A. Which decision method was used?',o:['Unanimity','Majority','Plurality','Autocratic'],a:2,x:'Plurality chooses the largest block even without a majority (over 50%).'},
{q:'In an agile project, who is responsible for ordering the product backlog?',o:['The scrum master','The development team','The product owner','The project sponsor'],a:2,x:'The product owner is accountable for maximizing value, including ordering the product backlog.'},
{q:'A requirement in the matrix cannot be linked to any business objective. What should the PM do?',o:['Remove it immediately','Investigate with stakeholders whether it is needed and why','Implement it anyway','Add it to the risk register'],a:1,x:'Traceability exposes requirements without justification. Investigate rather than act unilaterally.'},
{q:'Which is the CORRECT order?',o:['Validate Scope, Control Quality, Close Project','Control Quality, Validate Scope, Close Project','Close Project, Validate Scope, Control Quality','Control Scope, Close Project, Validate Scope'],a:1,x:'Deliverables are verified internally (Control Quality), accepted by the customer (Validate Scope), then handed over during closing.'},
{q:'Which element of the scope statement BEST prevents misunderstandings about what will not be delivered?',o:['Acceptance criteria','Deliverables','Project exclusions','Assumptions'],a:2,x:'Exclusions explicitly state what is out of scope, managing stakeholder expectations.'}
]
});
