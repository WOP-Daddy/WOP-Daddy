/* PM Foundations app: routing, progress, quizzes, mock exams, flashcards, notebook and export. */
{
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pct=(a,b)=>b?Math.round(a/b*100):0;
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const parseDay=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};

/* ---------- state ---------- */
const KEY='pmbc.v1';
const blank=()=>({track:'new',examDate:'',hrs:3,sec:{},labs:{},quiz:{},notes:{},refl:{},cards:{},qlog:{},missed:{},mocks:[],mycards:[],last:''});
let S=blank();
try{const raw=localStorage.getItem(KEY);if(raw)S=Object.assign(blank(),JSON.parse(raw))}catch(e){}
if(S.track==='pmp'||S.track==='capm')S.track='cert';
const B=Object.assign({name:'PM Foundations',org:'',primary:'',logo:''},window.BRAND||{});
const TK=window.TAKEAWAYS||{};
const words=h=>String(h).replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length;
const secMins=s=>Math.max(1,Math.round(words(s.body)/200));
const readMins=m=>m.sections.reduce((a,s)=>a+secMins(s),0);
/* realistic study time: reading at study pace, 15 min per lab, 1.5 min per quiz question, 5 min per reflection */
const estMins=(m,refresh)=>Math.round(refresh?readMins(m)*.5+m.quiz.length*1.5+10:readMins(m)*1.6+(m.labs||[]).length*15+m.quiz.length*1.5+m.reflect.length*5);
const hm=n=>n<60?n+' min':(Math.round(n/15)/4).toString().replace(/\.0+$/,'')+' h';
const TRACKS={new:'New to project management',refresh:'Refresher',cert:'Heading to certification'};
let saveT;const save=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},150)};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2200)};

/* ---------- content indexes ---------- */
const M=(window.MODULES||[]).slice().sort((a,b)=>a.num-b.num);
const byId=Object.fromEntries(M.map(m=>[m.id,m]));
const DOM={core:'Foundations',people:'People',process:'Process',business:'Business environment'};
const QS=[];
M.forEach(m=>m.quiz.forEach((q,i)=>QS.push({...q,id:`${m.id}-${i}`,mod:m.id,d:q.d||(m.domain==='core'?'process':m.domain)})));
(window.EXAM_BANK||[]).forEach((q,i)=>QS.push({...q,id:`x-${i}`,mod:'bank',d:q.d||'process'}));
const QBY=Object.fromEntries(QS.map(q=>[q.id,q]));
const TERMS=()=>[...M.flatMap(m=>m.terms.map(([t,d])=>({id:`${m.id}:${t}`,t,d,mod:m.id}))),...S.mycards.map((c,i)=>({id:`my:${i}:${c.t}`,t:c.t,d:c.d,mod:'mine'}))];
const FORMULAS=[
['Schedule','PERT (beta) estimate','(O + 4M + P) ÷ 6','Weighted toward most likely'],
['Schedule','Triangular estimate','(O + M + P) ÷ 3','Simple average'],
['Schedule','Standard deviation (PERT)','(P − O) ÷ 6','Spread of the estimate'],
['Schedule','Early finish','ES + duration','Forward pass (day-0 convention)'],
['Schedule','Late start','LF − duration','Backward pass'],
['Schedule','Total float','LS − ES  or  LF − EF','0 on the critical path'],
['Schedule','Free float','ES of successor − EF','Slip without delaying a successor'],
['Cost (EVM)','Earned value','% complete × BAC','Value of work done'],
['Cost (EVM)','Cost variance','CV = EV − AC','Negative = over budget'],
['Cost (EVM)','Schedule variance','SV = EV − PV','Negative = behind'],
['Cost (EVM)','Cost performance index','CPI = EV ÷ AC','Below 1 = over budget'],
['Cost (EVM)','Schedule performance index','SPI = EV ÷ PV','Below 1 = behind'],
['Cost (EVM)','EAC, typical variance','BAC ÷ CPI','Current efficiency continues'],
['Cost (EVM)','EAC, atypical variance','AC + (BAC − EV)','Rest at budgeted rate'],
['Cost (EVM)','EAC, cost and schedule','AC + (BAC − EV) ÷ (CPI × SPI)','Both indices drive the rest'],
['Cost (EVM)','EAC, new estimate','AC + bottom-up ETC','Original plan invalid'],
['Cost (EVM)','Estimate to complete','ETC = EAC − AC','Cost of remaining work'],
['Cost (EVM)','Variance at completion','VAC = BAC − EAC','Negative = forecast overrun'],
['Cost (EVM)','TCPI (to BAC)','(BAC − EV) ÷ (BAC − AC)','Above 1 = must improve'],
['Cost (EVM)','TCPI (to EAC)','(BAC − EV) ÷ (EAC − AC)','Efficiency to hit new target'],
['Cost','Project budget','Cost baseline + management reserve','Baseline includes contingency'],
['Risk','Expected monetary value','EMV = probability × impact','Threats negative, opportunities positive'],
['Risk','Risk score','Probability × impact','From the P-I matrix'],
['Procurement','Point of total assumption','(Ceiling − target price) ÷ buyer share + target cost','Seller absorbs overruns beyond this'],
['Procurement','FPIF seller fee','Target fee + seller share × (target cost − actual cost)','Price capped at ceiling'],
['Procurement','Make-or-buy break-even','Purchase cost ÷ (rent per day − running cost per day)','Days of use'],
['Communication','Communication channels','n(n − 1) ÷ 2','n includes the PM'],
['Agile','Sprints to finish','Remaining points ÷ average velocity','Round up; give a range'],
['Agile','Little\'s Law','Cycle time = WIP ÷ throughput','Lower WIP, faster flow'],
['Finance','Present value','FV ÷ (1 + r)^n','Time value of money'],
['Finance','Net present value','Σ PV of cash flows − investment','Higher is better; above 0 creates value'],
['Finance','Benefit-cost ratio','Benefits ÷ costs','Above 1 is favourable'],
['Finance','Return on investment','(Net benefit ÷ cost) × 100%','Higher is better'],
['Quality','Normal distribution','±1σ 68.27% · ±2σ 95.45% · ±3σ 99.73% · ±6σ 99.99966%','Control limits often ±3σ']
];

/* ---------- progress ---------- */
const modUnits=m=>m.sections.length+(m.labs||[]).length+1;
const modDone=m=>{const s=Object.keys(S.sec[m.id]||{}).length,l=Object.keys(S.labs[m.id]||{}).length,q=(S.quiz[m.id]?.best||0)>=70?1:0;return s+l+q};
const modPct=m=>pct(modDone(m),modUnits(m));
const domStats=()=>{const o={people:[0,0],process:[0,0],business:[0,0]};Object.entries(S.qlog).forEach(([id,v])=>{const q=QBY[id];if(q&&o[q.d]){o[q.d][1]++;o[q.d][0]+=v}});return o};

/* ---------- router ---------- */
let R=null,timerI=null,pendingDiag=false;
const view=$('#view');
function route(){
  clearInterval(timerI);R=null;hideSel();hideTip();
  const h=(location.hash||'#home').slice(1);
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===(h.startsWith('m-')?'modules':h)));
  if(h.startsWith('m-')&&byId[h.slice(2)]) renderModule(byId[h.slice(2)]);
  else ({modules:renderModules,cards:renderCards,exam:renderExam,formulas:renderFormulas,notebook:renderNotebook}[h]||renderHome)();
  // Every new page starts at the top, including module-to-module moves from the pager.
  window.scrollTo({top:0,left:0,behavior:'instant'});
}
window.addEventListener('hashchange',route);

/* ---------- home ---------- */
function plan(){
  const rows=M.map(m=>({m,h:estMins(m,S.track==='refresh')/60}));
  rows.push({m:{id:'mock',num:15,title:'Practice exam and review',domain:'core'},h:S.track==='cert'?6:1.5,mock:true});
  let t=0;rows.forEach(r=>{r.s=t;t+=r.h});
  const hrs=Math.max(1,+S.hrs||3),weeks=Math.max(1,Math.ceil(t/hrs));
  let examW=null;if(S.examDate){examW=(parseDay(S.examDate)-parseDay(today()))/864e5/7}
  return {rows,total:t,hrs,weeks,examW,span:Math.max(weeks,examW&&examW>0?Math.ceil(examW+.6):0)};
}
function renderHome(){
  const P=plan(),span=P.span,wk=100/span,ds=domStats(),done=M.filter(m=>modPct(m)===100).length;
  const qb=M.map(m=>S.quiz[m.id]?.best).filter(v=>v!=null),avg=qb.length?Math.round(qb.reduce((a,b)=>a+b,0)/qb.length):null;
  const mastered=TERMS().filter(c=>(S.cards[c.id]||0)>=4).length,mockBest=S.mocks.length?Math.max(...S.mocks.map(x=>x.score)):null;
  const next=M.find(m=>modPct(m)<100)||M[0],lastM=byId[S.last]||next;
  let warn='';
  if(P.examW!=null){if(P.examW<0)warn='Your target date is in the past. Update it to see a schedule.';
    else if(P.examW<P.weeks)warn=`At ${P.hrs} hours a week the plan needs ${P.weeks} weeks, but your target is ${Math.max(0,Math.floor(P.examW))} weeks away. Raise weekly hours to about ${Math.ceil(P.total/Math.max(.5,P.examW))}${S.track==='refresh'?'':' or, if you have prior experience, switch to the Refresher track'}.`}
  const labelW=span>14?2:1;
  view.innerHTML=`<section class="band"><div class="wrap">
  <div class="hero-top"><div><h1>Project management foundations</h1>
  <p class="lede">The groundwork every project professional needs, in fifteen short modules with hands-on labs, quick checks and a notebook you keep. Start here before formal CAPM or PMP preparation, or use it to get back up to speed.</p></div>
  <div class="panel"><b>Your track</b><div class="tracks" style="margin-top:8px">${Object.entries(TRACKS).map(([k,l])=>`<button data-track="${k}" class="${S.track===k?'on':''}">${l}</button>`).join('')}</div>
  <div class="ctrl"><label class="f">Target finish date<input type="date" id="examDate" value="${esc(S.examDate)}"></label><label class="f">Hours per week<input type="number" id="hrs" min="1" max="40" value="${esc(S.hrs)}"></label></div></div></div>
  <div class="row" style="justify-content:space-between;margin-bottom:8px"><h2 style="margin:0">Your ${P.weeks}-week plan, ${Math.round(P.total)} hours</h2><a class="btn pri" href="#m-${lastM.id}">${S.last?'Continue':'Start'}: Module ${lastM.num}</a></div>
  ${warn?`<div class="fb bad">${esc(warn)}</div>`:''}
  <div class="gantt" style="--wk:${wk}%">
   <div class="g-head"><div>Module</div><div class="g-weeks">${Array.from({length:span},(_,i)=>i%labelW===0?`<span class="${i%2?'alt':''}" style="left:${(i+.5)*wk}%"><i>Wk </i>${i+1}</span>`:'').join('')}</div></div>
   ${P.rows.map(r=>{const p=r.mock?pct(Math.min(S.mocks.length,3),3):modPct(r.m),c=`var(--${r.m.domain})`;return `<a class="g-row" href="${r.mock?'#exam':'#m-'+r.m.id}" title="${esc(r.m.title)}: about ${hm(Math.round(r.h*60))}"><div class="g-lab"><b>${String(r.m.num).padStart(2,'0')}</b>${esc(r.m.title)}</div><div class="g-track">
     <div class="g-bar" style="--c:${c};left:${r.s/P.hrs*wk}%;width:max(6px,${r.h/P.hrs*wk}%)"><i style="width:${p}%"></i></div>
     ${P.examW>0?`<div class="g-ms" style="left:${Math.min(P.examW,span)*wk}%">${r===P.rows[0]?'<span>Target</span>':''}</div>`:''}</div></a>`}).join('')}
  </div>
  <div class="legend"><span><i style="--c:var(--core)"></i>Foundations</span><span><i style="--c:var(--process)"></i>Process</span><span><i style="--c:var(--people)"></i>People</span><span><i style="--c:var(--business)"></i>Business environment</span><span>Solid fill shows your progress. Click any row to open it.</span></div>
  <div class="stats">
   <div class="stat"><b>${done}/${M.length}</b><span>modules complete</span></div>
   <div class="stat"><b>${avg==null?'–':avg+'%'}</b><span>average best quiz score</span></div>
   <div class="stat"><b>${mockBest==null?'–':mockBest+'%'}</b><span>best practice exam</span></div>
   <div class="stat"><b>${mastered}</b><span>flashcards mastered</span></div>
  </div></div></section>
  <section class="band zone"><div class="wrap grid2">
   <div><h2>Strength by domain</h2><p class="small">From every quiz and practice question you have answered, grouped the way PMI groups its exams. Above 75% in each area is a good sign you are ready for formal certification study.</p>
   ${['people','process','business'].map(k=>{const [r,n]=ds[k];return `<div class="mrow"><span>${DOM[k]}</span><div class="meter" style="--c:var(--${k})"><i style="width:${pct(r,n)}%"></i></div><b>${n?pct(r,n)+'%':'–'}</b></div><div class="small" style="margin:-4px 0 8px">${n} answered</div>`}).join('')}
   <div class="row" style="margin-top:12px"><a class="btn pri" href="#exam" data-diag>Check what you already know (20 questions)</a><button class="btn" data-report>Copy progress report</button></div><p class="small" style="margin-top:8px">The report is a short text summary of modules completed and scores, ready to paste into an email or chat to your manager.</p></div>
   <div><h2>How to use this course</h2>
   <p><b>New to project management:</b> one module at a time, in order. Read the 60-second takeaways first, then the lessons, then do the lab and the quick check. Most modules take about an hour, and every lesson is a few minutes' reading, so it fits around a working day.</p>
   <p><b>Coming back to it:</b> choose the Refresher track. Read each module's takeaways and take its quiz; open the lessons only for questions you miss.</p>
   <p><b>Heading to certification:</b> finish every module, then use the timed practice exams and flashcards. This course is a foundation, not a replacement for a formal CAPM or PMP prep course, which also supplies the documented contact hours PMI requires.</p>
   <p><b>Your notes travel with you:</b> the Notebook exports everything you write as a study guide.</p></div>
  </div></section>`;
}

/* ---------- module catalog ---------- */
function renderModules(){
  view.innerHTML=`<section class="band"><div class="wrap"><h1>Modules</h1><p class="lede">Each module opens with its key takeaways, then short lessons, a hands-on lab, reflection prompts and a quick check. A module is complete when every lesson is ticked, every lab is worked and the quiz is passed at 70% or higher.</p>
  <div class="grid2" style="margin-top:20px">${M.map(m=>{const p=modPct(m),q=S.quiz[m.id];return `<a class="panel" href="#m-${m.id}" style="text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:8px">
   <div class="row" style="justify-content:space-between"><span class="mnum">Module ${m.num}</span><span class="chip d-${m.domain}">${DOM[m.domain]}</span></div>
   <h3 style="margin:0">${esc(m.title)}</h3><p style="margin:0;color:var(--muted)">${esc(m.summary)}</p>
   <div class="small">About ${hm(estMins(m))} · ${m.sections.length} lessons · ${(m.labs||[]).length} lab${(m.labs||[]).length>1?'s':''} · ${m.quiz.length} questions</div>
   <div class="mrow" style="grid-template-columns:minmax(0,1fr) 46px;margin:0"><div class="meter"><i style="width:${p}%"></i></div><b>${p}%</b></div>
   ${q?`<div class="small">Quiz best ${q.best}% · ${q.n} attempt${q.n>1?'s':''}</div>`:''}</a>`}).join('')}</div></div></section>`;
}

/* ---------- module page ---------- */
function renderModule(m){
  S.last=m.id;save();
  const i=M.indexOf(m),prev=M[i-1],nxt=M[i+1],sec=S.sec[m.id]||{},lab=S.labs[m.id]||{},q=S.quiz[m.id];
  view.innerHTML=`<div class="mod">
  <nav class="outline" aria-label="Module outline"><h4>Module ${m.num}</h4>
   <a href="#m-${m.id}" data-go="top"><span>Overview</span></a>
   ${m.sections.map((s,j)=>`<a href="#m-${m.id}" data-go="s-${j}"><span>${esc(s.h)}</span>${sec[j]?'<span class="ok">✓</span>':''}</a>`).join('')}
   <h4>Practice</h4>
   ${(m.labs||[]).map((l,j)=>`<a href="#m-${m.id}" data-go="lab-${j}"><span>Lab: ${esc(l.title)}</span>${lab[j]?'<span class="ok">✓</span>':''}</a>`).join('')}
   <a href="#m-${m.id}" data-go="reflect"><span>Reflect</span></a>
   <a href="#m-${m.id}" data-go="terms"><span>Key terms</span></a>
   <a href="#m-${m.id}" data-go="quiz"><span>Quiz</span>${q&&q.best>=70?'<span class="ok">✓</span>':''}</a>
   <h4>Progress ${modPct(m)}%</h4><div class="meter" style="margin:0 10px"><i style="width:${modPct(m)}%"></i></div>
  </nav>
  <article id="top">
   <header class="mhead"><div class="row" style="justify-content:space-between"><span class="mnum">Module ${m.num} of ${M.length-1}</span><span class="row"><span class="chip d-${m.domain}">${DOM[m.domain]}</span><span class="small">${readMins(m)} min reading · about ${hm(estMins(m))} in total</span></span></div>
   <h1 style="margin-top:8px">${esc(m.title)}</h1><p class="lede">${esc(m.summary)}</p>
   ${TK[m.id]?`<div class="takeaways"><h3>In 60 seconds</h3><ul>${TK[m.id].map(t=>`<li>${esc(t)}</li>`).join('')}</ul>${S.track==='refresh'?`<p class="small" style="margin:8px 0 0">Refresher track: if these all feel familiar, <a href="#m-${m.id}" data-go="quiz">jump to the quiz</a> and come back to lessons behind anything you miss.</p>`:''}</div>`:''}
   <h4>By the end of this module you can</h4><ul class="obj">${m.objectives.map(o=>`<li>${esc(o)}</li>`).join('')}</ul></header>
   <div id="lessons">${m.sections.map((s,j)=>`<section class="lesson block" id="s-${j}"><h3>${esc(s.h)}</h3><p class="small" style="margin-top:-6px">${secMins(s)} min read</p>${s.body}<label class="got"><input type="checkbox" data-sec="${j}" ${sec[j]?'checked':''}> I can explain this without looking</label></section>`).join('')}</div>
   ${(m.labs||[]).map((l,j)=>`<section class="block" id="lab-${j}"><div class="lab"><div class="lab-h">Lab: ${esc(l.title)}<span>${lab[j]?'Completed ✓':'Interactive'}</span></div><div class="lab-b" data-lab="${j}"></div></div></section>`).join('')}
   <section class="block" id="reflect"><h2>Reflect</h2><p class="small">Answers save automatically and appear in your notebook export. Two or three honest sentences each beats a perfect paragraph you never write.</p>
   ${m.reflect.map((p,j)=>`<div class="reflect"><p>${esc(p)}</p><textarea data-refl="${j}" aria-label="Reflection ${j+1}" placeholder="Write your reflection…">${esc(S.refl[m.id]?.[j]||'')}</textarea></div>`).join('')}</section>
   <section class="block" id="terms"><h2>Key terms</h2><p class="small">All of these are in your flashcard deck.</p><div class="terms">${m.terms.map(([t,d])=>`<div class="term"><b>${esc(t)}</b>${esc(d)}</div>`).join('')}</div></section>
   <section class="block" id="quiz"><h2>Quiz</h2><div id="quizbox"></div></section>
   <div class="pager">${prev?`<a class="btn" href="#m-${prev.id}">← Module ${prev.num}: ${esc(prev.title)}</a>`:'<span></span>'}${nxt?`<a class="btn pri" href="#m-${nxt.id}">Module ${nxt.num}: ${esc(nxt.title)} →</a>`:`<a class="btn pri" href="#exam">Take a practice exam →</a>`}</div>
  </article>
  <aside class="notes" id="notes"><div class="hd"><h3 style="margin:0">My notes</h3><button class="btn sm fabx" data-closenotes aria-label="Close notes">Close</button></div>
   <p class="small" style="margin:0">Module ${m.num}. Highlight lesson text to add it here. Saved in this browser.</p>
   <textarea id="notes-ta" aria-label="Module notes" placeholder="Definitions in your own words, mnemonics, questions to revisit…">${esc(S.notes[m.id]||'')}</textarea>
   <div class="row"><span class="saved" id="nsaved"></span><a class="btn sm" href="#notebook" style="margin-left:auto">Open notebook</a></div></aside>
  </div><button class="btn pri fab" data-opennotes>Notes</button>`;
  (m.labs||[]).forEach((l,j)=>{const el=view.querySelector(`[data-lab="${j}"]`);const fn=window.LABS?.[l.type];
    if(!fn){el.textContent='This lab could not load.';return}
    try{fn(el,l,()=>{S.labs[m.id]=S.labs[m.id]||{};if(!S.labs[m.id][j]){S.labs[m.id][j]=1;save();const h=el.parentElement.querySelector('.lab-h span');if(h)h.textContent='Completed ✓';refreshOutline(m)}})}catch(e){el.textContent='This lab hit an error: '+e.message}});
  quizIntro(m);
  linkTerms(m);
}

/* ---------- hover definitions for key terms in lesson text ---------- */
/* Everyday words that are also glossary terms are only marked in the module that defines them. */
const GENERIC=new Set('project program portfolio operations lead lag output outcome benefit quality grade risk issue trigger avoid transfer mitigate exploit enhance noise claim compromise compliance artifact principle stakeholder increment developers spike verification sponsor milestone velocity sprint stewardship tailoring'.split(' '));
let GL=null;
function glossIndex(){
  if(GL)return GL;
  const forms=new Map();// lower-case form -> {key,acr,home,defs:{mod:def}}
  const add=(form,key,acr,home,mod,d)=>{const k=acr?form:form.toLowerCase();let e=forms.get(k);
    if(!e){e={form,key,acr,home,generic:!acr&&GENERIC.has(form.toLowerCase()),defs:{}};forms.set(k,e)}
    if(!e.defs[mod])e.defs[mod]={t:key,d,mod}};
  M.forEach(m=>m.terms.forEach(([t,d])=>{
    const isAcr=x=>/^[A-Z][A-Za-z]*$/.test(x)&&x.replace(/[^A-Z]/g,'').length>=2;
    const par=t.match(/^(.*?)\s*\(([^)]+)\)$/);let names=[t];
    if(par){names=[par[1]];if(isAcr(par[2])){names.push(par[2]);if(/[A-Z]s$/.test(par[2]))names.push(par[2].slice(0,-1))}}
    if(/ \/ /.test(t))names=[t];
    const ex={'Tuckman ladder':['Tuckman'],'Herzberg two-factor theory':['Herzberg'],'Code of Ethics values':['Code of Ethics'],'Agile Manifesto':['Manifesto for Agile Software Development']}[t]||[];
    [...names,...ex].forEach(n=>add(n,t,isAcr(n),m.id,m.id,d));
  }));
  const list=[...forms.values()].sort((a,b)=>b.form.length-a.form.length);
  const re=f=>f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/ /g,'[\\s\\u00a0]+');
  const ci=list.filter(e=>!e.acr),cs=list.filter(e=>e.acr);
  GL={forms,
    ci:new RegExp(`(?<![\\w-])(?:${ci.map(e=>re(e.form)).join('|')})(?:s|es)?(?![\\w-])`,'gi'),
    cs:new RegExp(`(?<![\\w-])(?:${cs.map(e=>re(e.form)).join('|')})s?(?![\\w-])`,'g')};
  return GL;
}
function glossLookup(txt){const g=glossIndex(),t=txt.replace(/\s+/g,' ');
  return g.forms.get(t)||g.forms.get(t.toLowerCase())||g.forms.get(t.replace(/(es|s)$/,''))||g.forms.get(t.toLowerCase().replace(/es$/,''))||g.forms.get(t.toLowerCase().replace(/s$/,''))}
function linkTerms(m){
  const g=glossIndex(),roots=[...document.querySelectorAll('.takeaways, #lessons .lesson')],seenGeneric=new Set();
  roots.forEach(root=>{
    const used=new Set(),nodes=[],w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('a,button,label,h3,h4,textarea,input,select,code,.gl,.small,svg')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
    while(w.nextNode())nodes.push(w.currentNode);
    nodes.forEach(n=>{
      const text=n.nodeValue,hits=[];
      for(const r of [g.cs,g.ci]){r.lastIndex=0;let x;while((x=r.exec(text))){const e=glossLookup(x[0]);
        if(!e||(e.generic&&e.home!==m.id))continue;
        if(hits.some(h=>x.index<h.i+h.s.length&&h.i<x.index+x[0].length))continue;
        hits.push({i:x.index,s:x[0],e})}}
      hits.sort((a,b)=>a.i-b.i);
      const keep=hits.filter(h=>{const k=h.e.key;if(used.has(k)||(h.e.generic&&seenGeneric.has(k)))return false;used.add(k);if(h.e.generic)seenGeneric.add(k);return true});
      if(!keep.length)return;
      const f=document.createDocumentFragment();let at=0;
      keep.forEach(h=>{f.append(text.slice(at,h.i));const sp=document.createElement('span');sp.className='gl';sp.tabIndex=0;
        sp.dataset.gl=h.e.acr?h.e.form:h.e.form.toLowerCase();sp.textContent=h.s;f.append(sp);at=h.i+h.s.length});
      f.append(text.slice(at));n.replaceWith(f);
    });
  });
}
let tipEl=null,tipFor=null;
function showTip(sp){
  const e=glossIndex().forms.get(sp.dataset.gl);if(!e)return;
  const def=e.defs[S.last]||Object.values(e.defs)[0],mod=byId[def.mod];
  if(!tipEl){tipEl=document.createElement('div');tipEl.id='gltip';tipEl.setAttribute('role','tooltip');document.body.append(tipEl)}
  tipEl.innerHTML=`<b>${esc(def.t)}</b><span>${esc(def.d)}</span><em>Key term · Module ${mod.num}: ${esc(mod.title)}</em>`;
  tipFor=sp;sp.setAttribute('aria-describedby','gltip');tipEl.classList.add('on');
  const r=sp.getBoundingClientRect(),tw=Math.min(340,innerWidth-16);tipEl.style.width=tw+'px';
  const left=Math.max(8,Math.min(innerWidth-tw-8,r.left+r.width/2-tw/2));
  const hdr=$('.strip')?.getBoundingClientRect().bottom||0,th=tipEl.offsetHeight,above=r.top-th-10>hdr+4;
  tipEl.style.left=left+scrollX+'px';tipEl.style.top=(above?r.top-th-8:r.bottom+8)+scrollY+'px';
}
function hideTip(){if(tipEl)tipEl.classList.remove('on');if(tipFor){tipFor.removeAttribute('aria-describedby');tipFor=null}}
let touchUI=false;
document.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')touchUI=false},{passive:true});
document.addEventListener('mouseover',e=>{if(touchUI)return;const sp=e.target.closest?.('.gl');if(sp&&sp!==tipFor)showTip(sp);else if(!sp&&tipFor&&!e.target.closest?.('#gltip'))hideTip()});
document.addEventListener('focusin',e=>{const sp=e.target.closest?.('.gl');if(sp){if(sp!==tipFor&&!touchUI)showTip(sp)}else hideTip()});
document.addEventListener('pointerdown',e=>{touchUI=e.pointerType!=='mouse';const sp=e.target.closest?.('.gl');if(sp&&touchUI){if(sp===tipFor)hideTip();else showTip(sp)}else if(!sp&&!e.target.closest?.('#gltip'))hideTip()});
addEventListener('scroll',()=>{if(tipFor&&!tipFor.matches(':hover,:focus'))hideTip()},{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTip()});

function refreshOutline(m){const o=$('.outline');if(!o)return;const sec=S.sec[m.id]||{},lab=S.labs[m.id]||{},q=S.quiz[m.id];
  o.querySelectorAll('[data-go]').forEach(a=>{const g=a.dataset.go;let ok=false;if(g.startsWith('s-'))ok=sec[g.slice(2)];else if(g.startsWith('lab-'))ok=lab[g.slice(4)];else if(g==='quiz')ok=q&&q.best>=70;
    const s=a.querySelector('.ok');if(ok&&!s)a.insertAdjacentHTML('beforeend','<span class="ok">✓</span>');if(!ok&&s)s.remove()});
  const p=modPct(m);o.querySelectorAll('h4')[2].textContent=`Progress ${p}%`;o.querySelector('.meter i').style.width=p+'%'}
function quizIntro(m){
  const q=S.quiz[m.id],box=$('#quizbox');
  box.innerHTML=`<div class="qz"><p>${m.quiz.length} scenario questions in practice mode: you get feedback and an explanation after each answer. Pass at 70% to complete the module. Missed questions are saved for review.</p>
  ${q?`<p><b>Best ${q.best}%</b> · last ${q.last}% · ${q.n} attempt${q.n>1?'s':''}</p>`:''}
  <div class="row"><button class="btn pri" data-startquiz>${q?'Retake quiz':'Start quiz'}</button><button class="btn" data-startquiz="exam">Exam conditions (no hints)</button></div></div>`;
}

/* ---------- quiz runner ---------- */
function startRunner(el,qs,opts){
  clearInterval(timerI);
  R={el,qs,ord:qs.map(q=>shuffle(q.o.map((_,i)=>i))),ans:[],ck:[],fl:[],i:0,mode:opts.mode||'practice',ctx:opts.ctx,limit:opts.limit||0,start:Date.now(),title:opts.title||'Quiz'};
  if(R.mode==='exam'&&R.limit){R.deadline=Date.now()+R.limit*1000;timerI=setInterval(tick,1000)}
  drawQ();el.scrollIntoView({behavior:'smooth',block:'start'});
}
const fmtT=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':':'')+String(m).padStart(h?2:1,'0')+':'+String(x).padStart(2,'0')};
function tick(){if(!R||!R.deadline)return;const left=(R.deadline-Date.now())/1000,t=$('#qtimer');if(t){t.textContent=fmtT(left);t.style.color=left<300?'var(--bad)':''}if(left<=0){clearInterval(timerI);toast('Time is up. Your exam was submitted.');finish()}}
function drawQ(){
  const q=R.qs[R.i],ord=R.ord[R.i],sel=R.ans[R.i],ck=R.mode==='practice'&&R.ck[R.i],n=R.qs.length,answered=R.ans.filter(v=>v!=null).length;
  const K='ABCDEF';
  R.el.innerHTML=`<div class="qz">
   <div class="row" style="justify-content:space-between"><b>${esc(R.title)} · Question ${R.i+1} of ${n}</b><span class="row">${R.mode==='exam'&&R.limit?`<span class="timer" id="qtimer">${fmtT((R.deadline-Date.now())/1000)}</span>`:''}<span class="chip d-${q.d}">${DOM[q.d]}</span></span></div>
   <div class="qbar"><i style="width:${pct(R.mode==='exam'?answered:R.i+(ck?1:0),n)}%"></i></div>
   <div class="qtext">${esc(q.q)}</div>
   <div role="radiogroup">${ord.map((oi,k)=>{let c='';if(sel===oi)c='sel';if(ck){if(oi===q.a)c='right';else if(sel===oi)c='wrong'}
     return `<button class="opt ${c}" data-opt="${oi}" role="radio" aria-checked="${sel===oi}" ${ck?'disabled':''}><span class="k">${K[k]}</span><span>${esc(q.o[oi])}</span></button>`}).join('')}</div>
   ${ck?`<div class="fb ${sel===q.a?'good':'bad'}"><b>${sel===q.a?'Correct.':'Not quite. The best answer is '+K[ord.indexOf(q.a)]+'.'}</b> ${esc(q.x)}</div>`:''}
   <div class="row" style="margin-top:12px;justify-content:space-between"><span class="row">
   ${R.mode==='exam'?`<button class="btn sm" data-qprev ${R.i===0?'disabled':''}>← Previous</button><button class="btn sm" data-qnext ${R.i===n-1?'disabled':''}>Next →</button><button class="btn sm" data-qflag>${R.fl[R.i]?'Unflag':'Flag for review'}</button>`
     :ck?`<button class="btn pri sm" data-qnext>${R.i===n-1?'See results':'Next question →'}</button>`:`<button class="btn pri sm" data-qcheck ${sel==null?'disabled':''}>Check answer</button>`}
   </span><span class="row">${R.mode==='exam'?`<button class="btn pri sm" data-qsubmit>Submit exam (${answered}/${n})</button>`:''}<button class="btn sm" data-qquit>Quit</button></span></div>
   ${R.mode==='exam'?`<div class="qnav" aria-label="Question navigator">${R.qs.map((_,k)=>`<button data-qgo="${k}" class="${R.ans[k]!=null?'a':''} ${R.fl[k]?'f':''} ${k===R.i?'cur':''}" aria-label="Question ${k+1}">${k+1}</button>`).join('')}</div><p class="small" style="margin-top:8px">Keys: A–D to answer, ← → to move. Flagged questions are outlined in orange.</p>`:'<p class="small" style="margin-top:10px">Keys: A–D to choose, Enter to check or continue.</p>'}
  </div>`;
}
function finish(){
  clearInterval(timerI);
  const r=R,n=r.qs.length;let right=0;const dom={};
  r.qs.forEach((q,i)=>{const ok=r.ans[i]===q.a;if(ok)right++;dom[q.d]=dom[q.d]||[0,0];dom[q.d][1]++;if(ok)dom[q.d][0]++;
    if(r.ans[i]!=null){S.qlog[q.id]=ok?1:0;if(ok)delete S.missed[q.id];else S.missed[q.id]=(S.missed[q.id]||0)+1}});
  const score=pct(right,n),secs=(Date.now()-r.start)/1000;
  if(r.ctx.kind==='module'){const o=S.quiz[r.ctx.id]||{best:0,n:0};S.quiz[r.ctx.id]={best:Math.max(o.best,score),last:score,n:o.n+1}}
  else S.mocks.push({date:today(),n,score,mode:r.mode,src:r.ctx.src||'mixed',secs:Math.round(secs),dom:Object.fromEntries(Object.entries(dom).map(([k,v])=>[k,pct(v[0],v[1])]))});
  save();
  const verdict=score>=85?['good','Strong result. You are ready to move on.']:score>=70?['good','Passing range. Review the explanations below for the ones you missed.']:['bad','Below target. Reread the lessons linked to the missed questions, then retake.'];
  r.el.innerHTML=`<div class="qz"><h3 style="margin-top:0">${esc(r.title)} results</h3>
   <div class="kpis"><div class="kpi ${verdict[0]}"><small>Score</small><b>${score}%</b><em>${right} of ${n} correct</em></div><div class="kpi"><small>Time</small><b>${fmtT(secs)}</b><em>${Math.round(secs/n)} s per question · PMP pace ≈ 77 s</em></div></div>
   <div class="fb ${verdict[0]}">${verdict[1]}</div>
   ${Object.entries(dom).map(([k,v])=>`<div class="mrow"><span>${DOM[k]}</span><div class="meter" style="--c:var(--${k})"><i style="width:${pct(v[0],v[1])}%"></i></div><b>${pct(v[0],v[1])}%</b></div>`).join('')}
   <div class="row" style="margin:14px 0"><button class="btn pri sm" data-qagain>Try again</button><label class="got" style="margin:0"><input type="checkbox" id="wrongonly"> Show only questions I missed</label></div>
   <div id="review">${r.qs.map((q,i)=>{const ok=r.ans[i]===q.a,m=byId[q.mod];return `<details class="${ok?'rv-ok':'rv-no'}" ${ok?'':'open'}><summary>${ok?'✓':'✗'} ${i+1}. ${esc(q.q.length>110?q.q.slice(0,110)+'…':q.q)}</summary>
     <p>${esc(q.q)}</p><p>Your answer: <b style="color:${ok?'var(--good)':'var(--bad)'}">${r.ans[i]==null?'(no answer)':esc(q.o[r.ans[i]])}</b><br>Best answer: <b>${esc(q.o[q.a])}</b></p><p>${esc(q.x)}</p>${m?`<p class="small">From <a href="#m-${m.id}">Module ${m.num}: ${esc(m.title)}</a></p>`:''}</details>`}).join('')}</div></div>`;
  R={...r,done:true};
  if(r.ctx.kind==='module'){const m=byId[r.ctx.id];refreshOutline(m)}
}
function startModuleQuiz(m,mode){startRunner($('#quizbox'),m.quiz.map((q,i)=>QBY[`${m.id}-${i}`]),{mode,ctx:{kind:'module',id:m.id},title:`Module ${m.num} quiz`})}

/* ---------- mock exam ---------- */
function pickQs(src,count){
  let pool=QS;
  if(src==='missed')pool=QS.filter(q=>S.missed[q.id]);
  else if(src==='people'||src==='process'||src==='business')pool=QS.filter(q=>q.d===src);
  else if(src==='diag'){const per={};shuffle(QS).forEach(q=>{per[q.mod]=per[q.mod]||[];per[q.mod].push(q)});const out=[];let round=0;while(out.length<count&&round<10){Object.values(per).forEach(a=>{if(a[round]&&out.length<count)out.push(a[round])});round++}return shuffle(out)}
  else if(byId[src])pool=QS.filter(q=>q.mod===src);
    return shuffle(pool).slice(0,count);
}
function renderExam(){
  const missed=Object.keys(S.missed).length;
  view.innerHTML=`<section class="band"><div class="wrap"><h1>Practice exams</h1>
  <p class="lede">Mix questions from every module plus a bank of extra situational items. Exam mode hides feedback until you submit and runs a clock at real exam pace.</p>
  <div id="runner"></div>
  <div class="grid2" id="examsetup" style="margin-top:12px">
   <div class="panel"><h3 style="margin-top:0">Set up a session</h3>
    <div class="ctrl">
     <label class="f">Questions from<select id="xsrc"><option value="all">All modules and exam bank</option><option value="diag">Diagnostic (spread across modules)</option><option value="missed" ${missed?'':'disabled'}>Questions I missed (${missed})</option><option value="people">People domain</option><option value="process">Process domain</option><option value="business">Business environment domain</option>${M.map(m=>`<option value="${m.id}">Module ${m.num}: ${esc(m.title)}</option>`).join('')}</select></label>
     <label class="f">How many<select id="xn">${[10,20,30,50,100,180].map(n=>`<option ${n===30?'selected':''}>${n}</option>`).join('')}</select></label>
     <label class="f">Mode<select id="xmode"><option value="exam">Exam: feedback at the end</option><option value="practice">Practice: feedback after each</option></select></label>
     <label class="f">Clock<select id="xpace"><option value="77">PMP pace (≈ 77 s per question)</option><option value="72">CAPM pace (72 s per question)</option><option value="0">Untimed</option></select></label>
    </div><div class="row" style="margin-top:14px"><button class="btn pri" data-xstart>Start session</button><button class="btn" data-xdiag>Quick diagnostic (20, untimed)</button></div>
    <p class="small" style="margin-top:10px">${QS.length} questions available. The real PMP has 180 questions in 230 minutes; the CAPM 150 in 3 hours. If a session asks for more questions than the pool holds, you get the whole pool.</p></div>
   <div class="panel"><h3 style="margin-top:0">Past sessions</h3>${S.mocks.length?`<div class="scroll"><table><thead><tr><th>Date</th><th>Source</th><th class="n">Qs</th><th class="n">Score</th><th class="n">People</th><th class="n">Process</th><th class="n">Business</th></tr></thead><tbody>${S.mocks.slice().reverse().slice(0,12).map(x=>`<tr><td>${esc(x.date)}</td><td>${esc(x.src)}</td><td class="n">${x.n}</td><td class="n"><b>${x.score}%</b></td>${['people','process','business'].map(k=>`<td class="n">${x.dom[k]!=null?x.dom[k]+'%':'–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<div class="empty">No sessions yet. Start with the diagnostic to find your weak areas.</div>'}</div>
  </div></div></section>`;
  if(pendingDiag){pendingDiag=false;startExam('diag',20,'exam',0)}
}
function startExam(src,n,mode,pace){
  const qs=pickQs(src,n);if(!qs.length){toast('No questions match that choice yet.');return}
  $('#examsetup').style.display='none';
  startRunner($('#runner'),qs,{mode,limit:pace?qs.length*pace:0,ctx:{kind:'mock',src},title:src==='diag'?'Diagnostic':'Practice exam'});
}

/* ---------- flashcards ---------- */
let FC=null;
function renderCards(){
  const all=TERMS(),box=[0,0,0,0,0,0];all.forEach(c=>box[S.cards[c.id]||0]++);
  view.innerHTML=`<section class="band"><div class="wrap"><h1>Flashcards</h1><p class="lede">${all.length} cards from every module plus your own. Cards you know move to higher boxes and come back less often (a Leitner system). Box 4 and 5 count as mastered.</p>
  <div class="boxes" style="margin:16px 0">${[['New',0],['Box 1',1],['Box 2',2],['Box 3',3],['Mastered',4]].map(([l,b])=>`<div><b>${b===4?box[4]+box[5]:box[b]}</b>${l}</div>`).join('')}</div>
  <div class="row"><label class="f">Deck<select id="fdeck"><option value="all">All cards</option><option value="weak">New and weak cards</option>${M.map(m=>`<option value="${m.id}">Module ${m.num}: ${esc(m.title)}</option>`).join('')}${S.mycards.length?'<option value="mine">My own cards</option>':''}</select></label><label class="f">Show first<select id="fside"><option value="t">Term</option><option value="d">Definition</option></select></label><button class="btn pri" data-fstart style="align-self:flex-end">Study 20 cards</button></div>
  <div id="fcard"></div>
  <h2 style="margin-top:40px">Glossary</h2><input type="text" id="gq" placeholder="Search ${all.length} terms…" aria-label="Search glossary" style="width:100%;max-width:520px"><div id="glist" class="terms" style="margin-top:14px"></div></div></section>`;
  glossary('');
}
function glossary(q){q=q.toLowerCase();const l=TERMS().filter(c=>!q||c.t.toLowerCase().includes(q)||c.d.toLowerCase().includes(q)).sort((a,b)=>a.t.localeCompare(b.t));
  $('#glist').innerHTML=l.length?l.map(c=>`<div class="term"><b>${esc(c.t)}</b>${esc(c.d)}<div class="small" style="margin-top:4px">${c.mod==='mine'?'My card':'Module '+byId[c.mod].num} · box ${S.cards[c.id]||'new'}</div></div>`).join(''):'<div class="empty">No terms match.</div>'}
function startCards(){
  const deck=$('#fdeck').value,side=$('#fside').value;let pool=TERMS();
  if(deck==='weak')pool=pool.filter(c=>(S.cards[c.id]||0)<3);else if(deck!=='all')pool=pool.filter(c=>c.mod===deck);
  pool=shuffle(pool).sort((a,b)=>(S.cards[a.id]||0)-(S.cards[b.id]||0)).slice(0,20);
  if(!pool.length){toast('No cards in that deck.');return}
  FC={pool,i:0,flip:false,side,right:0};drawCard();
}
function drawCard(){
  const el=$('#fcard');if(!FC){el.innerHTML='';return}
  if(FC.i>=FC.pool.length){el.innerHTML=`<div class="panel" style="margin-top:16px"><h3 style="margin-top:0">Session done</h3><p>${FC.right} of ${FC.pool.length} marked "got it". Come back tomorrow: spacing is what makes it stick.</p><button class="btn pri" data-fstart>Another 20</button></div>`;FC=null;return}
  const c=FC.pool[FC.i],front=FC.side==='t'?c.t:c.d,back=FC.side==='t'?c.d:c.t;
  el.innerHTML=`<p class="small" style="margin-top:16px">Card ${FC.i+1} of ${FC.pool.length} · ${c.mod==='mine'?'My card':'Module '+byId[c.mod].num} · box ${S.cards[c.id]||'new'}</p>
  <div class="card" data-flip tabindex="0" role="button" aria-label="Flip card">${FC.flip?`<div><div class="t" style="font-size:20px;color:var(--muted);margin-bottom:10px">${esc(front)}</div><div class="${FC.side==='t'?'d':'t'}">${esc(back)}</div></div>`:`<div class="${FC.side==='t'?'t':'d'}">${esc(front)}</div>`}</div>
  <div class="row">${FC.flip?`<button class="btn" data-fr="0">Again</button><button class="btn" data-fr="1">Hard</button><button class="btn pri" data-fr="2">Got it</button>`:`<button class="btn pri" data-flip>Show answer (space)</button>`}</div>`;
}
function rateCard(r){const c=FC.pool[FC.i],b=S.cards[c.id]||0;S.cards[c.id]=r===0?1:r===1?Math.max(1,b):Math.min(5,b+1);if(r===2)FC.right++;save();FC.i++;FC.flip=false;drawCard()}

/* ---------- formulas ---------- */
function renderFormulas(){
  const groups=[...new Set(FORMULAS.map(f=>f[0]))];
  view.innerHTML=`<section class="band"><div class="wrap"><h1>Formula sheet</h1><p class="lede">Every calculation the exams expect, in one place. Practise "brain dump" writing this from memory in five minutes; it is a common exam-day technique on scratch paper.</p>
  ${groups.map(g=>`<h2 style="margin-top:28px">${esc(g)}</h2><div class="scroll"><table><thead><tr><th>Measure</th><th>Formula</th><th>How to read it</th></tr></thead><tbody>${FORMULAS.filter(f=>f[0]===g).map(f=>`<tr><td>${esc(f[1])}</td><td><b>${esc(f[2])}</b></td><td>${esc(f[3])}</td></tr>`).join('')}</tbody></table></div>`).join('')}
  <div class="row" style="margin-top:24px"><button class="btn" data-copyformulas>Copy formula sheet</button></div></div></section>`;
}

/* ---------- notebook and export ---------- */
function renderNotebook(){
  const missed=Object.keys(S.missed).map(id=>QBY[id]).filter(Boolean);
  view.innerHTML=`<section class="band"><div class="wrap"><h1>Study notebook</h1>
  <p class="lede">Everything you have written, in one place: module notes, reflections and your own flashcards. Export it as a Markdown study guide (opens in Word, Google Docs, Notion or Obsidian) or as a CSV deck for Anki or Quizlet.</p>
  <div class="panel"><h3 style="margin-top:0">Export</h3>
   <div class="row" style="gap:16px;margin-bottom:10px">${[['xt','Key terms'],['xf','Formula sheet'],['xm','Missed questions'],['xe','Empty modules']].map(([id,l])=>`<label class="got" style="margin:0"><input type="checkbox" id="${id}" ${id==='xe'?'':'checked'}> ${l}</label>`).join('')}</div>
   <div class="row"><button class="btn pri" data-exp="md-dl">Download study guide (.md)</button><button class="btn" data-exp="md-copy">Copy study guide</button><button class="btn" data-exp="csv-dl">Download flashcards (.csv)</button><button class="btn" data-exp="csv-copy">Copy flashcards CSV</button></div>
   <p class="small" style="margin-top:8px">If a download does not start (some embedded viewers block downloads), use Copy and paste into a document. To print, paste the study guide into a document editor.</p></div>
  <div class="grid2" style="margin-top:20px">
   <div class="panel"><h3 style="margin-top:0">Add your own flashcard</h3><label class="f">Front (term or question)<input type="text" id="mct"></label><label class="f" style="margin-top:8px">Back (definition or answer)<textarea id="mcd" style="min-height:80px"></textarea></label><button class="btn pri sm" data-addcard style="margin-top:8px">Add card</button>
   ${S.mycards.length?`<ul style="margin-top:12px">${S.mycards.map((c,i)=>`<li><b>${esc(c.t)}</b>: ${esc(c.d)} <button class="btn sm" data-delcard="${i}" aria-label="Delete card">Delete</button></li>`).join('')}</ul>`:''}</div>
   <div class="panel"><h3 style="margin-top:0">Backup and restore</h3><p class="small">Progress lives in this browser. Copy the backup code to move it to another device or browser, then paste it here there.</p>
   <div class="row"><button class="btn sm" data-backup>Copy backup code</button><button class="btn sm" data-restore>Restore from code</button><button class="btn sm" data-wipe>Reset all progress</button></div><textarea id="bk" style="margin-top:10px;min-height:90px" placeholder="Paste a backup code here, then press Restore." aria-label="Backup code"></textarea></div>
  </div>
  <h2 style="margin-top:32px">Notes and reflections by module</h2>
  ${M.map(m=>{const r=S.refl[m.id]||{};return `<details ${S.notes[m.id]||Object.values(r).some(Boolean)?'open':''}><summary>Module ${m.num}: ${esc(m.title)} ${S.quiz[m.id]?`· quiz best ${S.quiz[m.id].best}%`:''}</summary>
   <label class="f" style="margin-top:10px">Notes<textarea data-nbnote="${m.id}">${esc(S.notes[m.id]||'')}</textarea></label>
   ${m.reflect.map((p,j)=>`<label class="f" style="margin-top:10px">${esc(p)}<textarea data-nbrefl="${m.id}:${j}" style="min-height:80px">${esc(r[j]||'')}</textarea></label>`).join('')}</details>`}).join('')}
  <h2 style="margin-top:32px">Missed questions (${missed.length})</h2>
  ${missed.length?`<p><a class="btn sm" href="#exam">Retry them on the Practice exam page</a></p>${missed.slice(0,40).map(q=>`<details><summary>${esc(q.q.slice(0,120))}${q.q.length>120?'…':''}</summary><p>${esc(q.q)}</p><p>Best answer: <b>${esc(q.o[q.a])}</b></p><p>${esc(q.x)}</p></details>`).join('')}`:'<div class="empty">No missed questions yet. Questions you miss in quizzes and practice exams collect here until you answer them correctly.</div>'}
  </div></section>`;
}
const strip=h=>h.replace(/<li>/g,'\n- ').replace(/<\/(p|h4|tr|div)>/g,'\n').replace(/<br>/g,'\n').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\n{3,}/g,'\n\n').trim();
function buildMD(){
  const t=$('#xt')?.checked!==false,f=$('#xf')?.checked!==false,mi=$('#xm')?.checked!==false,em=$('#xe')?.checked;
  let s=`# ${B.name}${B.org?' · '+B.org:''}: study notebook\n\nExported ${today()} · Track: ${TRACKS[S.track]||S.track}${S.examDate?` · Target date: ${S.examDate}`:''}\n\n`;
  s+=`## Progress\n\n| Module | Progress | Quiz best |\n|---|---|---|\n${M.map(m=>`| ${m.num}. ${m.title} | ${modPct(m)}% | ${S.quiz[m.id]?S.quiz[m.id].best+'%':'–'} |`).join('\n')}\n\n`;
  M.forEach(m=>{const n=(S.notes[m.id]||'').trim(),r=S.refl[m.id]||{},has=n||Object.values(r).some(v=>v&&v.trim());if(!has&&!em&&!t)return;
    s+=`## Module ${m.num}: ${m.title}\n\n`;
    if(TK[m.id])s+=`### Key takeaways\n\n${TK[m.id].map(x=>'- '+x).join('\n')}\n\n`;
    if(n)s+=`### My notes\n\n${n}\n\n`;
    const rs=m.reflect.map((p,j)=>r[j]&&r[j].trim()?`**${p}**\n\n${r[j].trim()}\n`:'').filter(Boolean);if(rs.length)s+=`### Reflections\n\n${rs.join('\n')}\n`;
    if(t)s+=`### Key terms\n\n${m.terms.map(([a,b])=>`- **${a}**: ${b}`).join('\n')}\n\n`;});
  if(S.mycards.length)s+=`## My flashcards\n\n${S.mycards.map(c=>`- **${c.t}**: ${c.d}`).join('\n')}\n\n`;
  if(mi){const ms=Object.keys(S.missed).map(id=>QBY[id]).filter(Boolean);if(ms.length)s+=`## Questions to review\n\n${ms.map((q,i)=>`${i+1}. ${q.q}\n   - Best answer: ${q.o[q.a]}\n   - Why: ${q.x}`).join('\n')}\n\n`}
  if(f)s+=`## Formula sheet\n\n| Area | Measure | Formula |\n|---|---|---|\n${FORMULAS.map(x=>`| ${x[0]} | ${x[1]} | ${x[2]} |`).join('\n')}\n`;
  return s;
}
function buildReport(){
  const done=M.filter(m=>modPct(m)===100).length,ds=domStats(),last=S.mocks[S.mocks.length-1];
  return `${B.name} progress report (${today()})\nTrack: ${TRACKS[S.track]||S.track}${S.examDate?` · target ${S.examDate}`:''}\nModules complete: ${done} of ${M.length}\n\n`+
   M.map(m=>`${String(m.num).padStart(2,' ')}. ${m.title}: ${modPct(m)}%${S.quiz[m.id]?`, quiz best ${S.quiz[m.id].best}%`:''}`).join('\n')+
   `\n\nStrength by domain: ${['people','process','business'].map(k=>`${DOM[k]} ${ds[k][1]?pct(ds[k][0],ds[k][1])+'%':'n/a'}`).join(' · ')}`+
   (last?`\nLatest practice exam: ${last.score}% on ${last.n} questions (${last.date})`:'')+
   `\nReflections written: ${Object.values(S.refl).reduce((a,o)=>a+Object.values(o).filter(v=>v&&v.trim()).length,0)} · Flashcards mastered: ${TERMS().filter(c=>(S.cards[c.id]||0)>=4).length}`;
}
const csvQ=v=>'"'+String(v).replace(/"/g,'""')+'"';
const buildCSV=()=>'Front,Back,Tags\n'+TERMS().map(c=>[c.t,c.d,c.mod==='mine'?'mine':'module'+byId[c.mod].num].map(csvQ).join(',')).join('\n');
async function copyText(s,msg){try{await navigator.clipboard.writeText(s);toast(msg||'Copied')}catch(e){const ta=document.createElement('textarea');ta.value=s;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand('copy')}catch(x){}ta.remove();toast(ok?(msg||'Copied'):'Copy was blocked here. Select the text manually.')}}
function download(name,text,type){try{const u=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('Download started. If nothing appears, use Copy.')}catch(e){toast('Downloads are blocked here. Use Copy instead.')}}

/* ---------- highlight to notes ---------- */
let selBtn=null;
function hideSel(){if(selBtn){selBtn.remove();selBtn=null}}
function onSel(){
  setTimeout(()=>{
    const s=window.getSelection(),txt=s?String(s).trim():'';
    if(!txt||txt.length<3||!s.rangeCount||!s.anchorNode||!$('#lessons')?.contains(s.anchorNode)){hideSel();return}
    const rc=s.getRangeAt(0).getBoundingClientRect();hideSel();
    selBtn=document.createElement('button');selBtn.className='selbtn';selBtn.textContent='Add to notes';
    selBtn.style.top=(window.scrollY+rc.bottom+8)+'px';selBtn.style.left=Math.max(8,Math.min(window.innerWidth-140,window.scrollX+rc.left))+'px';
    selBtn.onmousedown=e=>e.preventDefault();
    selBtn.onclick=()=>{const ta=$('#notes-ta'),id=S.last;if(!ta)return;const add=`> ${txt.replace(/\s+/g,' ')}\n\n`;ta.value=(ta.value&&!ta.value.endsWith('\n')?ta.value+'\n':ta.value)+add;S.notes[id]=ta.value;save();hideSel();window.getSelection().removeAllRanges();toast('Added to your module notes')};
    document.body.appendChild(selBtn);
  },10);
}
document.addEventListener('mouseup',onSel);document.addEventListener('touchend',onSel);

/* ---------- events ---------- */
document.addEventListener('click',e=>{
  const t=e.target,c=s=>t.closest(s);let x;
  if(x=c('[data-track]')){S.track=x.dataset.track;save();renderHome();return}
  if(c('[data-diag]')){pendingDiag=true;return}
  if(x=c('[data-go]')){e.preventDefault();const g=x.dataset.go,el=g==='top'?$('#top'):document.getElementById(g);el?.scrollIntoView({behavior:'smooth',block:'start'});return}
  if(c('[data-opennotes]')){$('#notes')?.classList.add('open');$('#notes-ta')?.focus();return}
  if(c('[data-closenotes]')){$('#notes')?.classList.remove('open');return}
  if(x=c('[data-startquiz]')){const m=byId[S.last];if(m)startModuleQuiz(m,x.dataset.startquiz==='exam'?'exam':'practice');return}
  if(R&&!R.done){
    if(x=c('[data-opt]')){if(R.mode==='practice'&&R.ck[R.i])return;R.ans[R.i]=+x.dataset.opt;drawQ();return}
    if(c('[data-qcheck]')){R.ck[R.i]=true;drawQ();return}
    if(c('[data-qnext]')){if(R.mode==='practice'&&R.i===R.qs.length-1){finish();return}R.i=Math.min(R.qs.length-1,R.i+1);drawQ();return}
    if(c('[data-qprev]')){R.i=Math.max(0,R.i-1);drawQ();return}
    if(c('[data-qflag]')){R.fl[R.i]=!R.fl[R.i];drawQ();return}
    if(x=c('[data-qgo]')){R.i=+x.dataset.qgo;drawQ();return}
    if(c('[data-qsubmit]')){const un=R.qs.length-R.ans.filter(v=>v!=null).length,fl=R.fl.filter(Boolean).length;
      if((un||fl)&&!R.confirm){R.confirm=true;toast(`${un} unanswered, ${fl} flagged. Press Submit again to finish.`);return}finish();return}
  }
  if(c('[data-qquit]')){clearInterval(timerI);if(R?.ctx?.kind==='module'){R=null;quizIntro(byId[S.last])}else{R=null;renderExam()}return}
  if(c('[data-qagain]')){const ctx=R?.ctx;if(ctx?.kind==='module'){R=null;quizIntro(byId[ctx.id])}else{R=null;renderExam()}return}
  if(c('[data-xstart]')){startExam($('#xsrc').value,+$('#xn').value,$('#xmode').value,+$('#xpace').value);return}
  if(c('[data-xdiag]')){startExam('diag',20,'exam',0);return}
  if(c('[data-fstart]')){if(!$('#fdeck')){renderCards()}startCards();return}
  if(c('[data-flip]')&&FC&&!FC.flip){FC.flip=true;drawCard();return}
  if(x=c('[data-fr]')){rateCard(+x.dataset.fr);return}
  if(c('[data-report]')){copyText(buildReport(),'Progress report copied');return}
  if(c('[data-copyformulas]')){copyText(FORMULAS.map(f=>`${f[0]} | ${f[1]}: ${f[2]} (${f[3]})`).join('\n'),'Formula sheet copied');return}
  if(x=c('[data-exp]')){const k=x.dataset.exp;if(k==='md-dl')download(`pm-bootcamp-notebook-${today()}.md`,buildMD(),'text/markdown');if(k==='md-copy')copyText(buildMD(),'Study guide copied');if(k==='csv-dl')download(`pm-bootcamp-flashcards-${today()}.csv`,buildCSV(),'text/csv');if(k==='csv-copy')copyText(buildCSV(),'Flashcards CSV copied');return}
  if(c('[data-addcard]')){const tt=$('#mct').value.trim(),dd=$('#mcd').value.trim();if(!tt||!dd){toast('Fill in both sides of the card.');return}S.mycards.push({t:tt,d:dd});save();renderNotebook();toast('Card added to your deck');return}
  if(x=c('[data-delcard]')){S.mycards.splice(+x.dataset.delcard,1);save();renderNotebook();return}
  if(c('[data-backup]')){copyText(JSON.stringify(S),'Backup code copied. Paste it somewhere safe.');$('#bk').value=JSON.stringify(S);return}
  if(c('[data-restore]')){try{const d=JSON.parse($('#bk').value);if(typeof d!=='object'||!d||!('sec' in d))throw 0;S=Object.assign(blank(),d);save();toast('Progress restored');renderNotebook()}catch(err){toast('That code is not a valid backup.')}return}
  if(x=c('[data-wipe]')){if(!x.dataset.sure){x.dataset.sure='1';x.textContent='Press again to erase everything';return}S=blank();save();toast('All progress reset');renderNotebook();return}
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.matches('[data-sec]')){const m=byId[S.last];S.sec[m.id]=S.sec[m.id]||{};if(t.checked)S.sec[m.id][t.dataset.sec]=1;else delete S.sec[m.id][t.dataset.sec];save();refreshOutline(m)}
  if(t.id==='examDate'){S.examDate=t.value;save();renderHome()}
  if(t.id==='hrs'){S.hrs=Math.max(1,Math.min(40,+t.value||8));save();renderHome()}
  if(t.id==='wrongonly'){document.querySelectorAll('#review details').forEach(d=>d.style.display=t.checked&&d.classList.contains('rv-ok')?'none':'')}
});
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.id==='notes-ta'){S.notes[S.last]=t.value;save();const s=$('#nsaved');if(s){s.textContent='Saved';clearTimeout(s.t);s.t=setTimeout(()=>s.textContent='',1200)}}
  if(t.dataset.refl!=null){const id=S.last;S.refl[id]=S.refl[id]||{};S.refl[id][t.dataset.refl]=t.value;save()}
  if(t.dataset.nbnote){S.notes[t.dataset.nbnote]=t.value;save()}
  if(t.dataset.nbrefl){const [id,j]=t.dataset.nbrefl.split(':');S.refl[id]=S.refl[id]||{};S.refl[id][j]=t.value;save()}
  if(t.id==='gq')glossary(t.value);
});
document.addEventListener('keydown',e=>{
  if(e.target.matches('input,textarea,select'))return;
  if(R&&!R.done){const k=e.key.toUpperCase(),idx='ABCDEF'.indexOf(k),num='123456'.indexOf(k),j=idx>=0?idx:num;
    if(j>=0&&j<R.ord[R.i].length&&!(R.mode==='practice'&&R.ck[R.i])){R.ans[R.i]=R.ord[R.i][j];drawQ();e.preventDefault();return}
    if(e.key==='Enter'&&R.mode==='practice'){if(R.ck[R.i]){if(R.i===R.qs.length-1)finish();else{R.i++;drawQ()}}else if(R.ans[R.i]!=null){R.ck[R.i]=true;drawQ()}e.preventDefault();return}
    if(R.mode==='exam'&&e.key==='ArrowRight'){R.i=Math.min(R.qs.length-1,R.i+1);drawQ()}
    if(R.mode==='exam'&&e.key==='ArrowLeft'){R.i=Math.max(0,R.i-1);drawQ()}
  }
  if(FC&&(e.key===' '||e.key==='Enter')&&!FC.flip&&$('#fcard .card')){FC.flip=true;drawCard();e.preventDefault()}
});
(function(){const root=document.documentElement,br=$('.brand');
  /* brand.js is a local settings file the course owner edits, so its logo SVG and theme values are trusted configuration */
  if(B.primary&&/^#[0-9a-f]{3,8}$/i.test(B.primary))root.style.setProperty('--cobalt',B.primary);
  Object.entries(B.theme||{}).forEach(([k,v])=>{if(/^--[a-z0-9-]+$/i.test(k))root.style.setProperty(k,String(v))});
  if(B.googleFonts){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+encodeURI(B.googleFonts)+'&display=swap';document.head.appendChild(l)}
  if(br){br.textContent=B.name;if(B.logoSvg){const sp=document.createElement('span');sp.innerHTML=B.logoSvg;sp.style.color=B.logoColor||'currentColor';br.prepend(sp)}
    else if(B.logo){const im=document.createElement('img');im.src=B.logo;im.alt='';im.style.cssText='height:28px;width:auto;vertical-align:middle;margin-right:10px';br.prepend(im)}}
  if(B.org)document.title=B.name+' · '+B.org;
  const f=$('#brandorg');if(f&&B.org)f.textContent=B.org+' · ';})();
route();
}
