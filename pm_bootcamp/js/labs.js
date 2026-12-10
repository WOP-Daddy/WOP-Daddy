/* Interactive labs. Each lab is LABS[type](el, cfg, done): it renders into el and calls done() once the learner has worked through it. */
window.LABS = (function(){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>!isFinite(n)?'—':(n<0?'−':'')+'$'+Math.abs(Math.round(n)).toLocaleString('en-US');
const num=(n,d=2)=>!isFinite(n)?'—':(n<0?'−':'')+Math.abs(n).toFixed(d);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const val=(el,id)=>parseFloat(el.querySelector('#'+id)?.value);
const observe=(box,draw)=>{const ro=new ResizeObserver(()=>draw());ro.observe(box);draw();return ro};

/* ---------- Classification drill ---------- */
function sorter(el,c,done){
  const items=shuffle(c.items.map((it,i)=>({t:it[0],a:it[1],w:it[2]||'',i})));
  const many=c.buckets.length>5;
  let ans={};
  const render=()=>{
    const n=Object.keys(ans).length, score=items.filter(it=>ans[it.i]===it.a).length;
    el.innerHTML=`<p>${esc(c.intro||'')}</p><div class="srt">${items.map(it=>{
      const r=ans[it.i];
      if(r==null){
        const ctl=many?`<select data-pick="${it.i}" aria-label="Choose a category"><option value="">Choose…</option>${c.buckets.map((b,j)=>`<option value="${j}">${esc(b)}</option>`).join('')}</select>`
          :c.buckets.map((b,j)=>`<button class="b" data-pick="${it.i}" data-v="${j}">${esc(b)}</button>`).join('');
        return `<div class="srt-i"><div>${esc(it.t)}</div><div class="row">${ctl}</div></div>`;
      }
      const ok=r===it.a;
      return `<div class="srt-i ${ok?'ok':'no'}"><div>${esc(it.t)}</div><div class="why"><b>${ok?'Correct':'Not quite, you chose '+esc(c.buckets[r])}.</b> Answer: ${esc(c.buckets[it.a])}. ${esc(it.w)}</div></div>`;
    }).join('')}</div>
    <div class="row" style="margin-top:12px"><b>${score} of ${n} correct${n<items.length?` · ${items.length-n} to go`:''}</b><button class="btn sm" data-reset>Start over</button></div>`;
    if(n===items.length) done();
  };
  const pick=(i,v)=>{if(v===''||isNaN(v))return;ans[i]=+v;render()};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-pick][data-v]');if(b)pick(+b.dataset.pick,+b.dataset.v);if(e.target.closest('[data-reset]')){ans={};render()}});
  el.addEventListener('change',e=>{const s=e.target.closest('select[data-pick]');if(s)pick(+s.dataset.pick,s.value)});
  render();
}

/* ---------- Ordering drill ---------- */
function sequence(el,c,done){
  let order=shuffle(c.items.map((t,i)=>i));
  while(order.length>1&&order.every((v,i)=>v===i)) order=shuffle(order);
  let checked=false;
  const render=()=>{
    const right=order.filter((v,i)=>v===i).length;
    el.innerHTML=`<p>${esc(c.intro||'')}</p><ol class="seq" style="padding-left:0;list-style:none">${order.map((v,i)=>`<li class="${checked?(v===i?'ok':'no'):''}"><b style="width:22px">${i+1}</b><span>${esc(c.items[v])}</span><button data-mv="${i}" data-d="-1" aria-label="Move up" ${i===0?'disabled':''}>↑</button><button data-mv="${i}" data-d="1" aria-label="Move down" ${i===order.length-1?'disabled':''}>↓</button></li>`).join('')}</ol>
    <div class="row"><button class="btn pri sm" data-check>Check order</button><button class="btn sm" data-shuf>Shuffle again</button>${checked?`<b>${right} of ${order.length} in the right place${right===order.length?'. Perfect.':''}</b>`:''}</div>`;
  };
  el.addEventListener('click',e=>{
    const m=e.target.closest('[data-mv]');
    if(m){const i=+m.dataset.mv,j=i+ +m.dataset.d;[order[i],order[j]]=[order[j],order[i]];checked=false;render();return}
    if(e.target.closest('[data-check]')){checked=true;render();if(order.every((v,i)=>v===i))done()}
    if(e.target.closest('[data-shuf]')){order=shuffle(order);checked=false;render()}
  });
  render();
}

/* ---------- Critical path ---------- */
const CPM_EX=[{id:'A',n:'Teardown and lockout',d:3,p:''},{id:'B',n:'New edger foundations',d:4,p:'A'},{id:'C',n:'Rewire control panel',d:2,p:'A'},{id:'D',n:'Set and align edger',d:5,p:'B'},{id:'E',n:'Program PLC and optimizer',d:3,p:'C'},{id:'F',n:'Commission and test cut',d:2,p:'D,E'}];
function cpmCalc(acts){
  const by={};acts.forEach(a=>{by[a.id]=a});
  for(const a of acts){ if(!a.id) return {err:'Every activity needs an ID.'}; if(!(a.d>=0)) return {err:`Activity ${a.id} needs a duration of zero or more.`};
    for(const p of a.preds) if(!by[p]) return {err:`Activity ${a.id} lists predecessor "${p}", which doesn't exist.`}; }
  if(Object.keys(by).length!==acts.length) return {err:'Activity IDs must be unique.'};
  const succ={};acts.forEach(a=>succ[a.id]=[]);acts.forEach(a=>a.preds.forEach(p=>succ[p].push(a.id)));
  const indeg={};acts.forEach(a=>indeg[a.id]=a.preds.length);
  const q=acts.filter(a=>!a.preds.length).map(a=>a.id),topo=[];
  while(q.length){const x=q.shift();topo.push(x);succ[x].forEach(s=>{if(--indeg[s]===0)q.push(s)})}
  if(topo.length!==acts.length) return {err:'The network has a loop. Check the predecessors.'};
  const r={};
  topo.forEach(id=>{const a=by[id];const es=a.preds.length?Math.max(...a.preds.map(p=>r[p].ef)):0;r[id]={es,ef:es+a.d}});
  const end=Math.max(...topo.map(id=>r[id].ef));
  [...topo].reverse().forEach(id=>{const a=by[id];const lf=succ[id].length?Math.min(...succ[id].map(s=>r[s].ls)):end;r[id].lf=lf;r[id].ls=lf-a.d});
  topo.forEach(id=>{const x=r[id];x.tf=x.ls-x.es;x.ff=(succ[id].length?Math.min(...succ[id].map(s=>r[s].es)):end)-x.ef});
  const paths=[];const walk=(id,path,len)=>{if(paths.length>60)return;const p=[...path,id],l=len+by[id].d;if(!succ[id].length)paths.push({p,l});else succ[id].forEach(s=>walk(s,p,l))};
  acts.filter(a=>!a.preds.length).forEach(a=>walk(a.id,[],0));
  paths.sort((a,b)=>b.l-a.l);
  return {r,end,topo,paths,by};
}
function cpm(el,c,done){
  let acts=CPM_EX.map(a=>({...a}));
  const read=()=>[...el.querySelectorAll('tr[data-row]')].map(tr=>({id:tr.querySelector('[data-f=id]').value.trim().toUpperCase(),n:tr.querySelector('[data-f=n]').value,d:parseFloat(tr.querySelector('[data-f=d]').value),p:tr.querySelector('[data-f=p]').value}));
  const out=()=>{
    acts=read();
    const res=cpmCalc(acts.map(a=>({...a,preds:a.p.split(/[ ,;]+/).map(s=>s.trim().toUpperCase()).filter(Boolean)})));
    const o=el.querySelector('#cpm-out');
    if(res.err){o.innerHTML=`<div class="fb bad">${esc(res.err)}</div>`;return}
    const {r,end,topo,paths,by}=res, crit=paths.filter(p=>p.l===end);
    o.innerHTML=`<div class="kpis"><div class="kpi"><small>Project duration</small><b>${end} days</b></div><div class="kpi"><small>Critical path${crit.length>1?'s':''}</small><b style="font-size:19px">${crit.map(p=>p.p.join('→')).join('<br>')}</b></div><div class="kpi"><small>Paths in network</small><b>${paths.length}</b></div></div>
    <div class="scroll"><table><thead><tr><th>Activity</th><th class="n">Dur</th><th class="n">ES</th><th class="n">EF</th><th class="n">LS</th><th class="n">LF</th><th class="n">Total float</th><th class="n">Free float</th></tr></thead><tbody>
    ${topo.map(id=>{const x=r[id];return `<tr${x.tf===0?' style="font-weight:700"':''}><td>${esc(id)} ${esc(by[id].n)}</td><td class="n">${by[id].d}</td><td class="n">${x.es}</td><td class="n">${x.ef}</td><td class="n">${x.ls}</td><td class="n">${x.lf}</td><td class="n" style="color:${x.tf===0?'var(--bad)':'inherit'}">${x.tf}</td><td class="n">${x.ff}</td></tr>`}).join('')}
    </tbody></table></div>
    <h4>Schedule bars</h4><p class="small">Solid bars run from early start to early finish; red bars are critical. The hatched tail shows total float.</p>
    <div>${topo.map(id=>{const x=r[id],w=v=>(v/end*100).toFixed(2)+'%';return `<div class="mrow" style="grid-template-columns:70px minmax(0,1fr) 60px"><span>${esc(id)}</span><div class="cbar" style="background:var(--zone);border-radius:4px"><i style="left:${w(x.es)};width:${w(by[id].d)};background:${x.tf===0?'var(--bad)':'var(--process)'}"></i>${x.tf>0?`<i style="left:${w(x.ef)};width:${w(x.tf)};background:repeating-linear-gradient(45deg,var(--line) 0 4px,transparent 4px 8px);border:1px dashed var(--muted)"></i>`:''}</div><b>${x.es}–${x.ef}</b></div>`}).join('')}</div>
    <h4>All paths</h4><ul>${paths.slice(0,12).map(p=>`<li>${p.p.join(' → ')}: <b>${p.l} days</b>${p.l===end?' (critical)':` (${end-p.l} days of slack on this path)`}</li>`).join('')}</ul>`;
  };
  const render=()=>{
    el.innerHTML=`<p>The example is a saw-line upgrade during a planned shutdown: every day the line is down costs production, so the critical path is what you manage. Edit activities, durations (days) and predecessors (comma-separated IDs); the forward and backward passes update as you type. Start counting at day 0.</p>
    <div class="scroll"><table><thead><tr><th>ID</th><th>Description</th><th class="n">Duration</th><th>Predecessors</th><th></th></tr></thead><tbody>
    ${acts.map((a,i)=>`<tr data-row><td><input data-f="id" type="text" value="${esc(a.id)}" style="width:64px" aria-label="ID"></td><td><input data-f="n" type="text" value="${esc(a.n)}" style="width:100%;min-width:140px" aria-label="Description"></td><td class="n"><input data-f="d" type="number" min="0" value="${esc(a.d)}" style="width:80px" aria-label="Duration"></td><td><input data-f="p" type="text" value="${esc(a.p)}" style="width:96px" aria-label="Predecessors"></td><td><button class="btn sm" data-del="${i}" aria-label="Remove activity">✕</button></td></tr>`).join('')}
    </tbody></table></div>
    <div class="row" style="margin-top:10px"><button class="btn sm" data-add>Add activity</button><button class="btn sm" data-ex>Reset to example</button></div>
    <div id="cpm-out"></div>
    <details><summary>Challenges on the example network</summary><ol>
    <li>C slips by 3 days (duration 5). Does the end date move? <i>No: C and E have 4 days of total float. The project is still 14 days.</i></li>
    <li>C slips by 6 days (duration 8). What happens? <i>Path A-C-E-F becomes 16 days and is now critical; the project ends on day 16.</i></li>
    <li>You can shorten one activity by 2 days. Which saves the most time? <i>Any critical activity (A, B, D or F) saves 2 days, giving 12, until A-C-E-F (10) is reached. Shortening C or E saves nothing.</i></li>
    </ol></details>`;
    out();
  };
  el.addEventListener('input',e=>{if(e.target.closest('tr[data-row]')){out();done()}});
  el.addEventListener('click',e=>{
    if(e.target.closest('[data-add]')){acts=read();const used=new Set(acts.map(a=>a.id));let id='G';for(let k=0;k<26;k++){const ch=String.fromCharCode(65+k);if(!used.has(ch)){id=ch;break}}acts.push({id,n:'New activity',d:1,p:acts.length?acts[acts.length-1].id:''});render();done()}
    const d=e.target.closest('[data-del]');if(d){acts=read();acts.splice(+d.dataset.del,1);if(!acts.length)acts=CPM_EX.map(a=>({...a}));render()}
    if(e.target.closest('[data-ex]')){acts=CPM_EX.map(a=>({...a}));render()}
  });
  render();
}

/* ---------- Three-point estimating ---------- */
function pert(el,c,done){
  el.innerHTML=`<p>Example: days to install a dry kiln. Crews have done it in 4 days, usually take 7, and once took 16 when parts arrived damaged. Change the estimates to see the beta (PERT) and triangular results and the confidence ranges.</p>
  <div class="row"><label class="f">Optimistic (O)<input id="po" type="number" value="4" min="0"></label><label class="f">Most likely (M)<input id="pm" type="number" value="7" min="0"></label><label class="f">Pessimistic (P)<input id="pp" type="number" value="16" min="0"></label></div><div id="pout"></div>`;
  const out=()=>{
    const O=val(el,'po'),M=val(el,'pm'),P=val(el,'pp'),o=el.querySelector('#pout');
    if(!(O<=M&&M<=P)){o.innerHTML='<div class="fb bad">Estimates should satisfy O ≤ M ≤ P.</div>';return}
    const b=(O+4*M+P)/6,t=(O+M+P)/3,sd=(P-O)/6,span=P-O||1,pos=v=>((v-O)/span*100).toFixed(1)+'%';
    o.innerHTML=`<div class="kpis"><div class="kpi"><small>PERT (beta) estimate</small><b>${num(b,2)}</b><em>(O + 4M + P) / 6</em></div><div class="kpi"><small>Triangular estimate</small><b>${num(t,2)}</b><em>(O + M + P) / 3</em></div><div class="kpi"><small>Standard deviation</small><b>${num(sd,2)}</b><em>(P − O) / 6</em></div></div>
    <div style="position:relative;height:64px;margin:18px 10px 6px;border-top:3px solid var(--line)">
      <div style="position:absolute;left:${pos(b-sd)};width:${(2*sd/span*100).toFixed(1)}%;top:-9px;height:15px;background:color-mix(in srgb,var(--process) 30%,transparent);border-radius:4px"></div>
      ${[['O',O],['M',M],['PERT',b],['P',P]].map(([k,v])=>`<div style="position:absolute;left:${pos(v)};top:-10px;transform:translateX(-50%);text-align:center;font-size:13px;white-space:nowrap"><div style="width:3px;height:16px;background:${k==='PERT'?'var(--bad)':'var(--ink)'};margin:0 auto"></div><b>${k}</b><br>${num(v,1)}</div>`).join('')}
    </div>
    <div class="scroll"><table><thead><tr><th>Confidence</th><th>Range</th></tr></thead><tbody>
    <tr><td>±1σ (about 68.3%)</td><td>${num(b-sd,2)} to ${num(b+sd,2)}</td></tr><tr><td>±2σ (about 95.5%)</td><td>${num(b-2*sd,2)} to ${num(b+2*sd,2)}</td></tr><tr><td>±3σ (about 99.7%)</td><td>${num(b-3*sd,2)} to ${num(b+3*sd,2)}</td></tr></tbody></table></div>
    <p class="small">A long pessimistic tail pulls the PERT estimate above the most likely value. Path standard deviation is the square root of the sum of activity variances (σ²), not the sum of σ.</p>`;
  };
  el.addEventListener('input',()=>{out();done()});out();
}

/* ---------- Earned value ---------- */
const EVM_PRESETS=[['Over budget, behind',100000,50000,40000,50000],['Under budget, ahead',100000,50000,60000,52000],['On plan',100000,50000,50000,50000],['Ahead but overspending',200000,80000,90000,110000]];
function evm(el,c,done){
  el.innerHTML=`<p>Example: a $100,000 kiln control retrofit. Set the budget at completion and the three status-date values; every earned value measure updates with a plain-language reading. Use the drill at the end to test yourself.</p>
  <div class="row" style="gap:6px">${EVM_PRESETS.map((p,i)=>`<button class="btn sm" data-pre="${i}">${esc(p[0])}</button>`).join('')}</div>
  <div class="ctrl" style="margin:12px 0">
  <label class="f">BAC (total budget)<input id="eb" type="number" min="0" step="1000" value="100000"></label>
  <label class="f">PV (planned value)<input id="ep" type="number" min="0" step="1000" value="50000"></label>
  <label class="f">EV (earned value)<input id="ee" type="number" min="0" step="1000" value="40000"></label>
  <label class="f">AC (actual cost)<input id="ea" type="number" min="0" step="1000" value="50000"></label></div>
  <div id="eout"></div>
  <h4>Drill: calculate it yourself</h4><div id="drill"></div>`;
  const out=()=>{
    const B=val(el,'eb'),P=val(el,'ep'),E=val(el,'ee'),A=val(el,'ea');
    const cv=E-A,sv=E-P,cpi=E/A,spi=E/P,eac=B/cpi,eac2=A+(B-E),eac3=A+(B-E)/(cpi*spi),etc=eac-A,vac=B-eac,tcpi=(B-E)/(B-A);
    const k=(l,v,f,good,em)=>`<div class="kpi ${good==null?'':good?'good':'bad'}"><small>${l}</small><b>${v}</b><em>${f}${em?' · '+em:''}</em></div>`;
    const max=Math.max(B,P,E,A,isFinite(eac)?eac:0)||1,bar=(l,v,col)=>`<div class="mrow"><span>${l}</span><div class="meter" style="--c:${col}"><i style="width:${Math.min(100,v/max*100)}%"></i></div><b>${isFinite(v)?Math.round(v/1000)+'k':'—'}</b></div>`;
    const reading=[cv<0?`over budget by ${money(-cv)} for the work done`:cv>0?`under budget by ${money(cv)} for the work done`:'exactly on budget for the work done',
      sv<0?`behind schedule by ${money(-sv)} worth of planned work`:sv>0?`ahead of schedule by ${money(sv)} worth of work`:'exactly on schedule'];
    el.querySelector('#eout').innerHTML=`<div class="fb ${cv<0||sv<0?'bad':'good'}">The project is <b>${reading[0]}</b> and <b>${reading[1]}</b>. ${isFinite(cpi)?`Each dollar spent is earning ${money(cpi*100).replace('$','')} cents of planned work.`:''} ${isFinite(tcpi)&&tcpi>1.1?'The TCPI says the remaining work must be done far more efficiently than so far to stay within BAC, which is rarely realistic: forecast with EAC instead.':''}</div>
    <div class="kpis">${k('Cost variance',money(cv),'EV − AC',cv>=0)}${k('Schedule variance',money(sv),'EV − PV',sv>=0)}${k('CPI',num(cpi),'EV ÷ AC',cpi>=1)}${k('SPI',num(spi),'EV ÷ PV',spi>=1)}
    ${k('EAC (typical)',money(eac),'BAC ÷ CPI',eac<=B)}${k('EAC (atypical)',money(eac2),'AC + (BAC − EV)',eac2<=B)}${k('EAC (CPI × SPI)',money(eac3),'AC + (BAC − EV) ÷ (CPI × SPI)',eac3<=B)}
    ${k('ETC',money(etc),'EAC − AC',null)}${k('VAC',money(vac),'BAC − EAC',vac>=0)}${k('TCPI to hit BAC',num(tcpi),'(BAC − EV) ÷ (BAC − AC)',tcpi<=1)}</div>
    ${bar('Planned (PV)',P,'var(--muted)')}${bar('Earned (EV)',E,'var(--process)')}${bar('Actual (AC)',A,'var(--people)')}${bar('Budget (BAC)',B,'var(--core)')}${bar('Forecast (EAC)',eac,eac>B?'var(--bad)':'var(--good)')}`;
  };
  let D;
  const newDrill=()=>{
    const B=(Math.floor(Math.random()*9)+2)*50000,pp=Math.floor(Math.random()*5+3)/10,ep=Math.max(.1,pp+(Math.floor(Math.random()*5)-2)/10),af=1+(Math.floor(Math.random()*7)-3)/20;
    const P=B*pp,E=B*Math.min(ep,.95),A=Math.round(E*af/1000)*1000;
    D={B,P,E,A,ans:{cpi:E/A,spi:E/P,eac:B/(E/A)}};
    el.querySelector('#drill').innerHTML=`<p>BAC is <b>${money(B)}</b>. By the status date, <b>${Math.round(pp*100)}%</b> of the work was scheduled, <b>${Math.round(E/B*100)}%</b> is complete and <b>${money(A)}</b> has been spent.</p>
    <div class="ctrl"><label class="f">CPI<input id="dc" type="number" step="0.01"></label><label class="f">SPI<input id="ds" type="number" step="0.01"></label><label class="f">EAC (typical)<input id="de" type="number" step="100"></label></div>
    <div class="row" style="margin-top:10px"><button class="btn pri sm" data-dchk>Check</button><button class="btn sm" data-dnew>New problem</button></div><div id="dres"></div>`;
  };
  const check=()=>{
    const c1=val(el,'dc'),s1=val(el,'ds'),e1=val(el,'de'),a=D.ans,ok=(x,y,t)=>Math.abs(x-y)<=t;
    const r=[['CPI',ok(c1,a.cpi,.011),num(a.cpi)],['SPI',ok(s1,a.spi,.011),num(a.spi)],['EAC',ok(e1,a.eac,Math.max(500,a.eac*.005)),money(a.eac)]];
    el.querySelector('#dres').innerHTML=`<div class="fb ${r.every(x=>x[1])?'good':'bad'}">${r.map(x=>`${x[0]}: ${x[1]?'correct':'expected '+x[2]}`).join(' · ')}<br><span class="small">PV = ${money(D.P)}, EV = ${money(D.E)}, AC = ${money(D.A)}.</span></div>`;
    done();
  };
  el.addEventListener('input',e=>{if(e.target.closest('.ctrl')&&!e.target.closest('#drill')){out();done()}});
  el.addEventListener('click',e=>{const p=e.target.closest('[data-pre]');if(p){const v=EVM_PRESETS[+p.dataset.pre];['eb','ep','ee','ea'].forEach((id,i)=>el.querySelector('#'+id).value=v[i+1]);out();done()}
    if(e.target.closest('[data-dchk]'))check();if(e.target.closest('[data-dnew]'))newDrill()});
  out();newDrill();
}

/* ---------- Control chart reader ---------- */
function rng(seed){let s=seed%2147483647;if(s<=0)s+=2147483646;return()=>(s=s*16807%2147483647)/2147483647}
const CC=[
 {k:0,why:'All points fall within the control limits with no non-random pattern: common-cause variation only. Do not adjust the process point by point.'},
 {k:1,why:'Point 14 is above the upper control limit. Look for an assignable (special) cause.'},
 {k:2,why:'Eight consecutive points sit above the mean while staying inside the limits. The rule of seven flags this non-random run.'},
 {k:3,why:'Seven or more points climb steadily. Even within limits, a trend signals a special cause such as tool wear.'},
 {k:1,why:'Point 6 falls below the lower control limit. Investigate what changed at that time.'}
];
function ccData(s,i){const r=rng(97+i*131),m=50,sd=2;const g=()=>{let x=0;for(let k=0;k<6;k++)x+=r();return (x-3)*1.1};
  let d=Array.from({length:20},()=>m+g()*sd*.85).map(v=>Math.max(45,Math.min(55,v)));
  if(s.k<2){let run=0,prev=0;d=d.map(v=>{const side=v>m?1:-1;run=side===prev?run+1:1;prev=side;if(run>=5){run=1;prev=-side;return 2*m-v}return v})}
  if(s.k===1&&i===1)d[13]=57.2; if(s.k===1&&i===4)d[5]=42.6;
  if(s.k===2)for(let j=8;j<16;j++)d[j]=m+.6+r()*3.2;
  if(s.k===3)for(let j=10;j<19;j++)d[j]=46.5+(j-10)*.95+r()*.4;
  return d}
function control(el,c,done){
  const opts=['In control','Out of control: point beyond a control limit','Out of control: rule of seven','Out of control: trend'];
  let order=shuffle(CC.map((s,i)=>i)),pos=0,ans=null,right=0,seen=0,ro=null;
  const render=()=>{
    const i=order[pos],s=CC[i],d=ccData(s,i);
    el.innerHTML=`<p>Rough-sawn board thickness sampled at the edger: target 50 mm, control limits at ±3σ (44 and 56 mm), customer specification limits at 42 and 58 mm. Is the sawing process in control?</p>
    <div class="fig" id="ccf" style="min-height:280px"><svg id="ccs" role="img" aria-label="Control chart"></svg></div>
    <div class="row" style="gap:6px">${opts.map((o,j)=>`<button class="btn sm ${ans===j?'pri':''}" data-cc="${j}" ${ans!=null?'disabled':''}>${esc(o)}</button>`).join('')}</div>
    ${ans!=null?`<div class="fb ${ans===s.k?'good':'bad'}"><b>${ans===s.k?'Correct.':'Not quite. Answer: '+esc(opts[s.k])+'.'}</b> ${esc(s.why)}</div><div class="row"><button class="btn pri sm" data-ccn>Next chart</button><span class="small">${right} of ${seen} right</span></div>`:''}`;
    const svg=el.querySelector('#ccs'),box=el.querySelector('#ccf');
    if(ro)ro.disconnect();
    ro=observe(box,()=>{const W=box.clientWidth,H=box.clientHeight,l=46,rr=16,t=14,b=26,y=v=>t+(60-v)/20*(H-t-b),x=j=>l+j*(W-l-rr)/19;
      const line=(v,col,dash,lab)=>`<line x1="${l}" x2="${W-rr}" y1="${y(v)}" y2="${y(v)}" stroke="${col}" stroke-width="1.5" ${dash?`stroke-dasharray="${dash}"`:''}/><text x="${l-6}" y="${y(v)+4}" text-anchor="end">${lab}</text>`;
      svg.innerHTML=line(58,'var(--muted)','2 4','USL')+line(56,'var(--bad)','6 4','UCL')+line(50,'var(--ink)','','Mean')+line(44,'var(--bad)','6 4','LCL')+line(42,'var(--muted)','2 4','LSL')+
      `<polyline fill="none" stroke="var(--process)" stroke-width="2" points="${d.map((v,j)=>x(j)+','+y(v)).join(' ')}"/>`+
      d.map((v,j)=>`<circle cx="${x(j)}" cy="${y(v)}" r="4.5" fill="${v>56||v<44?'var(--bad)':'var(--process)'}"/>`).join('')+
      (W>520?d.map((v,j)=>j%2===0?`<text x="${x(j)}" y="${H-6}" text-anchor="middle">${j+1}</text>`:'').join(''):'');});
  };
  el.addEventListener('click',e=>{const b=e.target.closest('[data-cc]');if(b&&ans==null){ans=+b.dataset.cc;seen++;if(ans===CC[order[pos]].k)right++;render();if(seen>=3)done()}
    if(e.target.closest('[data-ccn]')){pos=(pos+1)%order.length;if(pos===0)order=shuffle(order);ans=null;render()}});
  render();
}

/* ---------- Communication channels ---------- */
function channels(el,c,done){
  el.innerHTML=`<p>Drag the slider to see how communication paths multiply as a team grows: n(n − 1) / 2.</p>
  <div class="grid2"><div><label class="f">People on the project: <span id="chn">8</span><input id="chr" type="range" min="2" max="30" value="8"></label>
  <div class="kpis"><div class="kpi"><small>Channels</small><b id="chc">28</b></div></div>
  <h4>What if the team grows?</h4><div class="row"><label class="f">From<input id="cha" type="number" min="2" value="8" style="width:90px"></label><label class="f">To<input id="chb" type="number" min="2" value="12" style="width:90px"></label></div><p id="chd" style="margin-top:10px"></p></div>
  <div class="fig" id="chf" style="min-height:300px"><svg id="chs" role="img" aria-label="Network of communication channels"></svg></div></div>`;
  const ch=n=>n*(n-1)/2,box=el.querySelector('#chf'),svg=el.querySelector('#chs');
  const draw=()=>{const n=+el.querySelector('#chr').value,W=box.clientWidth,H=box.clientHeight,R=Math.min(W,H)/2-22,cx=W/2,cy=H/2;
    el.querySelector('#chn').textContent=n;el.querySelector('#chc').textContent=ch(n);
    const p=Array.from({length:n},(_,i)=>[cx+R*Math.cos(i/n*2*Math.PI-Math.PI/2),cy+R*Math.sin(i/n*2*Math.PI-Math.PI/2)]);
    let s='';for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)s+=`<line x1="${p[i][0]}" y1="${p[i][1]}" x2="${p[j][0]}" y2="${p[j][1]}" stroke="var(--process)" stroke-opacity="${n>16?.25:.45}"/>`;
    s+=p.map((q,i)=>`<circle cx="${q[0]}" cy="${q[1]}" r="${n>20?6:9}" fill="${i===0?'var(--people)':'var(--ink)'}"/>`).join('');svg.innerHTML=s};
  const diff=()=>{const a=Math.max(2,val(el,'cha')|0),b=Math.max(2,val(el,'chb')|0);el.querySelector('#chd').innerHTML=`${a} people = <b>${ch(a)}</b> channels. ${b} people = <b>${ch(b)}</b> channels. Change: <b>${ch(b)-ch(a)>0?'+':''}${ch(b)-ch(a)}</b>.`};
  observe(box,draw);diff();
  el.addEventListener('input',e=>{if(e.target.id==='chr')draw();else diff();done()});
}

/* ---------- Probability and impact matrix ---------- */
const PS=[.1,.3,.5,.7,.9],IS=[.05,.1,.2,.4,.8];
function pim(el,c,done){
  const risks=[['Transformer and switchgear deliver late',3,3],['Experienced head filer retires mid-project',1,4],['New air-permit rules change kiln scope',2,2],['Steel prices raise building cost',3,1],['Sawyers resist the new optimizer',2,3],['Scanner calibration errors at commissioning',4,2]];
  const zone=s=>s>=.18?['High','var(--bad)']:s>=.05?['Medium','var(--warn)']:['Low','var(--good)'];
  const render=()=>{
    const scored=risks.map((r,i)=>({i,n:r[0],p:r[1],im:r[2],s:PS[r[1]]*IS[r[2]]})).sort((a,b)=>b.s-a.s);
    let grid='';for(let pi=4;pi>=0;pi--){grid+=`<div class="ax">${PS[pi]}</div>`;for(let ii=0;ii<5;ii++){const s=PS[pi]*IS[ii],[,col]=zone(s);grid+=`<div style="background:color-mix(in srgb,${col} 26%,var(--bg))" title="Score ${s.toFixed(3)}">${risks.map((r,k)=>r[1]===pi&&r[2]===ii?`<span>${k+1}</span>`:'').join('')}</div>`}}
    grid+=`<div class="ax"></div>`+IS.map(v=>`<div class="ax" style="justify-content:center">${v}</div>`).join('');
    el.querySelector('#pimg').innerHTML=`<div class="heat">${grid}</div><p class="small" style="margin-top:6px">Rows: probability. Columns: impact. Zones (set in the risk management plan): high ≥ 0.18, medium 0.05–0.17, low &lt; 0.05.</p>`;
    el.querySelector('#pimt').innerHTML=`<table><thead><tr><th>Priority</th><th>Risk</th><th class="n">Score</th></tr></thead><tbody>${scored.map((x,k)=>{const [z,col]=zone(x.s);return `<tr><td>${k+1}</td><td>${x.i+1}. ${esc(x.n)}</td><td class="n" style="color:${col};font-weight:700">${x.s.toFixed(3)} ${z}</td></tr>`}).join('')}</tbody></table>`;
  };
  el.innerHTML=`<p>Risks for a greenfield mill build. Rate each risk's probability and impact. The matrix and priority list re-sort instantly. High risks get responses and owners; low risks go to the watch list.</p>
  <div class="scroll"><table><thead><tr><th>#</th><th>Risk</th><th>Probability</th><th>Impact</th></tr></thead><tbody>
  ${risks.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r[0])}</td><td><select data-r="${i}" data-k="1" aria-label="Probability">${PS.map((v,j)=>`<option value="${j}" ${j===r[1]?'selected':''}>${v}</option>`).join('')}</select></td><td><select data-r="${i}" data-k="2" aria-label="Impact">${IS.map((v,j)=>`<option value="${j}" ${j===r[2]?'selected':''}>${v}</option>`).join('')}</select></td></tr>`).join('')}
  </tbody></table></div><div class="grid2" style="margin-top:14px"><div id="pimg"></div><div id="pimt" class="scroll"></div></div>`;
  el.addEventListener('change',e=>{const s=e.target.closest('select[data-r]');if(s){risks[+s.dataset.r][+s.dataset.k]=+s.value;render();done()}});
  render();
}

/* ---------- Decision tree / EMV ---------- */
function emv(el,c,done){
  const T=[{n:'Buy a new continuous kiln',cost:2000000,o:[['Strong lumber market',.6,5000000],['Weak lumber market',.4,1600000]]},{n:'Rebuild the existing batch kiln',cost:1000000,o:[['Strong lumber market',.6,3000000],['Weak lumber market',.4,1200000]]}];
  const render=()=>{
    const ev=T.map(t=>t.o.reduce((s,o)=>s+o[1]*o[2],0)-t.cost),best=ev.indexOf(Math.max(...ev));
    el.querySelector('#emvo').innerHTML=T.map((t,i)=>{const ps=t.o.reduce((s,o)=>s+o[1],0);return `<div class="panel" style="margin-bottom:10px;${i===best?'border:2px solid var(--good)':''}"><b>${esc(t.n)}</b>: ${t.o.map(o=>`${Math.round(o[1]*100)}% × ${money(o[2])} = ${money(o[1]*o[2])}`).join(' + ')} − cost ${money(t.cost)} = <b style="color:${i===best?'var(--good)':'inherit'}">${money(ev[i])}</b>${i===best?' · best choice':''}${Math.abs(ps-1)>.001?`<div class="fb bad">Probabilities add to ${Math.round(ps*100)}%; they should add to 100%.</div>`:''}</div>`}).join('');
  };
  el.innerHTML=`<p>Should the mill buy a new continuous kiln or rebuild its batch kiln? Payoffs are extra margin over five years, and the lumber market is the uncertainty. A decision tree compares options under uncertainty. For each option: EMV = Σ (probability × payoff) − cost of the decision. Edit any value.</p>
  ${T.map((t,i)=>`<div class="panel" style="margin-bottom:12px"><div class="ctrl"><label class="f">Option ${i+1}<input type="text" data-t="${i}" data-f="n" value="${esc(t.n)}"></label><label class="f">Cost of this choice<input type="number" step="50000" data-t="${i}" data-f="cost" value="${t.cost}"></label></div>
  ${t.o.map((o,j)=>`<div class="ctrl"><label class="f">Outcome<input type="text" data-t="${i}" data-o="${j}" data-f="0" value="${esc(o[0])}"></label><label class="f">Probability (0–1)<input type="number" step="0.05" min="0" max="1" data-t="${i}" data-o="${j}" data-f="1" value="${o[1]}"></label><label class="f">Payoff<input type="number" step="1000" data-t="${i}" data-o="${j}" data-f="2" value="${o[2]}" step="50000"></label></div>`).join('')}</div>`).join('')}
  <h4>Result</h4><div id="emvo"></div><p class="small">For threats, payoffs are negative and the "best" option is the least negative. EMV assumes the organization is risk-neutral; a risk-averse sponsor may still prefer a lower-variance option.</p>`;
  el.addEventListener('input',e=>{const x=e.target;if(x.dataset.t==null)return;const t=T[+x.dataset.t];if(x.dataset.o!=null){const f=+x.dataset.f;t.o[+x.dataset.o][f]=f===0?x.value:parseFloat(x.value)||0}else t[x.dataset.f]=x.dataset.f==='n'?x.value:parseFloat(x.value)||0;render();done()});
  render();
}

/* ---------- FPIF / PTA ---------- */
function pta(el,c,done){
  el.innerHTML=`<p>A kiln vendor's fixed price incentive fee contract for installation. Change the actual cost to see how savings and overruns are shared, where the point of total assumption sits, and when the ceiling bites.</p>
  <div class="ctrl"><label class="f">Target cost<input id="tc" type="number" step="1000" value="100000"></label><label class="f">Target fee<input id="tf" type="number" step="1000" value="10000"></label><label class="f">Ceiling price<input id="cp" type="number" step="1000" value="120000"></label><label class="f">Buyer share %<input id="bs" type="number" min="1" max="99" value="70"></label></div>
  <label class="f" style="margin-top:14px">Actual cost: <span id="acv"></span><input id="ac" type="range" min="60000" max="140000" step="1000" value="90000"></label><div id="ptao"></div>`;
  const out=()=>{
    const TC=val(el,'tc'),TF=val(el,'tf'),CP=val(el,'cp'),B=val(el,'bs')/100,S=1-B,AC=val(el,'ac'),TP=TC+TF;
    const PTA=(CP-TP)/B+TC,fee=TF+S*(TC-AC),raw=AC+fee,price=Math.min(raw,CP),profit=price-AC;
    el.querySelector('#acv').textContent=money(AC);
    const lo=Math.min(60000,TC*.6),hi=Math.max(140000,PTA*1.15),p=v=>((v-lo)/(hi-lo)*100).toFixed(1)+'%';
    el.querySelector('#ptao').innerHTML=`<div class="kpis"><div class="kpi"><small>Target price</small><b>${money(TP)}</b><em>target cost + fee</em></div><div class="kpi"><small>Point of total assumption</small><b>${money(PTA)}</b><em>(ceiling − target price) ÷ buyer share + target cost</em></div>
    <div class="kpi"><small>Seller fee</small><b>${money(fee)}</b><em>target fee + ${Math.round(S*100)}% × (target − actual)</em></div><div class="kpi ${raw>CP?'bad':''}"><small>Buyer pays</small><b>${money(price)}</b><em>${raw>CP?'capped at ceiling':'actual cost + fee'}</em></div><div class="kpi ${profit<0?'bad':'good'}"><small>Seller profit</small><b>${money(profit)}</b></div></div>
    <div style="position:relative;height:58px;margin:10px 8px;border-top:3px solid var(--line)">
      <div style="position:absolute;left:${p(PTA)};right:0;top:-3px;height:3px;background:var(--bad)"></div>
      ${[['Target cost',TC,'var(--ink)'],['PTA',PTA,'var(--bad)'],['Actual',AC,'var(--process)']].map(([k,v,col],i)=>`<div style="position:absolute;left:${p(v)};top:${i===2?-14:-8}px;transform:translateX(-50%);text-align:center;font-size:13px;white-space:nowrap;color:${col}"><div style="width:3px;height:${i===2?20:14}px;background:${col};margin:0 auto"></div><b>${k}</b></div>`).join('')}
    </div>
    <div class="fb ${AC>PTA?'bad':'good'}">${AC<=TC?`The seller came in ${money(TC-AC)} under target and keeps ${Math.round(S*100)}% of the savings as extra fee.`:AC<=PTA?`The overrun of ${money(AC-TC)} is shared: the buyer still pays ${Math.round(B*100)}% of each extra dollar.`:`Past the PTA the seller absorbs every additional dollar of cost because the ceiling price is reached.`}</div>`;
  };
  el.addEventListener('input',()=>{out();done()});out();
}

/* ---------- Burndown and forecasting ---------- */
const BD={healthy:{t:'Healthy sprint',done:[2,4,5,4,3,5,4,5,4,4],add:[]},cliff:{t:'Flat, then a cliff',done:[0,1,0,0,2,0,3,8,12,10],add:[]},scope:{t:'Scope added mid-sprint',done:[3,4,4,3,4,4,3,4,3,4],add:[[4,10]]}};
function burndown(el,c,done){
  let cur='healthy';
  el.innerHTML=`<p>The mill's production-reporting software team runs 10-day sprints; this one has a 40-point commitment. Pick a pattern or edit the points completed each day, then read the chart.</p>
  <div class="row" style="gap:6px">${Object.entries(BD).map(([k,v])=>`<button class="btn sm" data-bd="${k}">${v.t}</button>`).join('')}</div>
  <div class="row" style="gap:4px;margin-top:10px" id="bdin"></div>
  <div class="fig" id="bdf" style="min-height:280px"><svg id="bds" role="img" aria-label="Sprint burndown chart"></svg></div><div id="bdr"></div>
  <h4>Release forecast</h4><div class="ctrl"><label class="f">Recent velocities<input id="vh" type="text" value="28, 32, 30, 30"></label><label class="f">Remaining backlog (points)<input id="vb" type="number" value="240"></label></div><p id="vout" style="margin-top:10px"></p>
  <h4>Little's Law</h4><div class="ctrl"><label class="f">Items in progress (WIP)<input id="lw" type="number" value="12"></label><label class="f">Throughput (items per week)<input id="lt" type="number" value="4"></label></div><p id="lout" style="margin-top:10px"></p>`;
  const box=el.querySelector('#bdf'),svg=el.querySelector('#bds');
  const inputs=()=>{const d=BD[cur];el.querySelector('#bdin').innerHTML=d.done.map((v,i)=>`<label class="f" style="width:64px">Day ${i+1}<input type="number" min="0" data-day="${i}" value="${v}" style="width:64px"></label>`).join('')};
  const series=()=>{const d=BD[cur];let rem=40,r=[40],scope=[40];for(let i=0;i<10;i++){const a=(d.add.find(x=>x[0]===i+1)||[0,0])[1];rem=rem+a-d.done[i];r.push(Math.max(0,rem));scope.push(scope[scope.length-1]+a)}return{r,scope}};
  const draw=()=>{const {r}=series(),W=box.clientWidth,H=box.clientHeight,l=40,rr=14,t=12,b=26,mx=Math.max(50,...r),x=i=>l+i*(W-l-rr)/10,y=v=>t+(1-v/mx)*(H-t-b);
    let s=`<line x1="${l}" y1="${y(0)}" x2="${W-rr}" y2="${y(0)}" stroke="var(--line)"/>`;
    for(let v=0;v<=mx;v+=10)s+=`<text x="${l-6}" y="${y(v)+4}" text-anchor="end">${v}</text><line x1="${l}" x2="${W-rr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-opacity=".5"/>`;
    for(let i=0;i<=10;i+=W>520?1:2)s+=`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${i}</text>`;
    s+=`<line x1="${x(0)}" y1="${y(40)}" x2="${x(10)}" y2="${y(0)}" stroke="var(--muted)" stroke-dasharray="6 5" stroke-width="2"/><text x="${x(5)+8}" y="${y(20)-8}">Ideal</text>`;
    s+=`<polyline fill="none" stroke="var(--process)" stroke-width="3" points="${r.map((v,i)=>x(i)+','+y(v)).join(' ')}"/>`+r.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="var(--process)"/>`).join('');
    svg.innerHTML=s;
    const end=r[10],flat=BD[cur].done.slice(0,4).filter(v=>v===0).length;
    el.querySelector('#bdr').innerHTML=`<div class="fb ${end>0?'bad':'good'}">Remaining at sprint end: <b>${end} points</b>. ${BD[cur].add.length?'The line jumps up when work is added mid-sprint: a burnup chart would show this scope change explicitly. Talk with the product owner about protecting the sprint goal.':flat>=2?'The early flat line means nothing was finishing: large items, hidden impediments or late integration. Slice stories smaller and swarm.':end>0?'Unfinished work returns to the product backlog for the product owner to reorder; it is not silently carried over.':'The team tracked close to the ideal line and met its commitment.'}</div>`;
  };
  const fc=()=>{const v=el.querySelector('#vh').value.split(/[ ,;]+/).map(Number).filter(n=>n>0),b=val(el,'vb');
    if(!v.length||!(b>0)){el.querySelector('#vout').textContent='Enter at least one velocity and a backlog size.';return}
    const avg=v.reduce((a,c)=>a+c,0)/v.length,mn=Math.min(...v),mx=Math.max(...v);
    el.querySelector('#vout').innerHTML=`Average velocity <b>${num(avg,1)}</b>. Forecast: <b>${Math.ceil(b/avg)} sprints</b> (range ${Math.ceil(b/mx)} to ${Math.ceil(b/mn)} using best and worst recent sprints). Forecast with a range, not a single date.`;
    const w=val(el,'lw'),t=val(el,'lt');el.querySelector('#lout').innerHTML=t>0?`Average cycle time = ${w} ÷ ${t} = <b>${num(w/t,1)} weeks</b>. Halve the WIP and cycle time halves too, at the same throughput.`:'Enter a throughput above zero.'};
  inputs();observe(box,draw);fc();
  el.addEventListener('click',e=>{const b=e.target.closest('[data-bd]');if(b){cur=b.dataset.bd;BD[cur]._orig=BD[cur]._orig||BD[cur].done.slice();inputs();draw();done()}});
  el.addEventListener('input',e=>{const d=e.target.dataset.day;if(d!=null){BD[cur].done[+d]=Math.max(0,parseFloat(e.target.value)||0);draw();done()}else{fc();done()}});
}

return {sorter,sequence,cpm,pert,evm,control,channels,pim,emv,pta,burndown,cpmCalc};
})();
