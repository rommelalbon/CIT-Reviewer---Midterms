/* ================= engine ================= */
const $app=document.getElementById("app");
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const rich=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
const S={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ICON={back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',home:'<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
const SUBJ=APP.subjects.slice().sort((a,b)=>a.priority-b.priority);
const BY={};SUBJ.forEach(s=>{BY[s.key]=s;s.sets.forEach((st,si)=>st.q.forEach((q,qi)=>q.id=st.id+":"+qi))});
const MON=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
const prog=k=>S.get("cx-"+k,{best:{},miss:{}});
const saveProg=(k,p)=>S.set("cx-"+k,p);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const r=Math.floor(Math.random()*(i+1));[a[i],a[r]]=[a[r],a[i]]}return a};
const starsOf=f=>f>=.9?3:f>=.75?2:f>=.5?1:0;
const starHTML=(n,cls)=>'<span class="'+(cls||"stars")+'" aria-label="'+n+' of 3 stars">'+[0,1,2].map(i=>'<i class="'+(i<n?"on":"")+'">★</i>').join("")+'</span>';
const qCount=s=>s.sets.reduce((a,b)=>a+b.q.length,0);
function ring(f,label){const r=20,c=2*Math.PI*r;return '<svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle class="bgc" cx="24" cy="24" r="'+r+'"/><circle class="fg" cx="24" cy="24" r="'+r+'" stroke-dasharray="'+(c*f)+' '+c+'"/><text x="24" y="24">'+label+'</text></svg>'}
function coverage(s){const p=prog(s.key);let done=0;s.sets.forEach(st=>{if(p.best[st.id]!=null)done+=st.q.length});return done/qCount(s)}
function themed(s){$app.style.setProperty("--c","var(--"+s.key+")");$app.style.setProperty("--cs","var(--"+s.key+"-soft)")}
function topbar(back,crumb){return '<div class="top">'+(back?'<button class="iconbtn" data-act="'+back+'" aria-label="Back">'+ICON.back+'</button>':'')+'<div class="crumb">'+esc(crumb)+'</div></div>'}
let timerId=null;const stopTimer=()=>{if(timerId){clearInterval(timerId);timerId=null}};
function show(html){stopTimer();$app.innerHTML='<div class="screen">'+html+'</div>';window.scrollTo(0,0)}


/* ---------- display preferences (warm default, dim, larger text) ---------- */
const IC2={sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',moon:'<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'};
function prefsBar(){const dim=document.documentElement.dataset.theme==="dim",lg=document.documentElement.dataset.size==="lg";
 return '<div class="prefs"><button data-ui="theme" aria-pressed="'+dim+'" aria-label="Switch to '+(dim?'warm white':'dim')+' display">'+(dim?IC2.sun+'Warm':IC2.moon+'Dim')+'</button><button data-ui="size" aria-pressed="'+lg+'" aria-label="'+(lg?'Normal':'Larger')+' text">'+(lg?'A':'A+')+'</button></div>'}
function setPref(k,v,attr){const el=document.documentElement;if(v)el.dataset[attr]=v;else delete el.dataset[attr];try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}
 const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=el.dataset.theme==="dim"?"#1d1a16":"#f6f1e7"}
document.addEventListener("click",e=>{const u=e.target.closest("[data-ui]");if(!u)return;e.stopPropagation();
 if(u.dataset.ui==="theme")setPref("cx-theme",document.documentElement.dataset.theme==="dim"?null:"dim","theme");
 else setPref("cx-size",document.documentElement.dataset.size==="lg"?null:"lg","size");
 const p=u.closest(".prefs");if(p)p.outerHTML=prefsBar()},true);
setPref("cx-theme",document.documentElement.dataset.theme||null,"theme");

/* ---------- home ---------- */
function home(){
 $app.style.removeProperty("--c");
 let h=prefsBar()+'<div class="eyebrow">Certificate in Teaching · First Wave</div><h1 style="margin-top:6px">CIT Exam Practice</h1><p class="muted" style="margin-top:8px">Short sets of exam-style questions, with quick notes before each set, instant feedback, a mistakes set and a timed mock exam. Ordered by priority.</p><div class="stack" style="margin-top:18px">';
 SUBJ.forEach(s=>{const d=new Date(s.date+"T00:00:00"),f=coverage(s);
  h+='<button class="card subj" data-go="'+s.key+'" style="--c:var(--'+s.key+');--cs:var(--'+s.key+'-soft)"><div class="cal"><b>'+MON[d.getMonth()]+'</b><span>'+d.getDate()+'</span></div><div style="min-width:0"><span class="prio">Priority '+s.priority+'</span><h3 style="margin-top:6px">'+esc(s.code)+' · '+esc(s.short)+'</h3><p class="muted" style="font-size:14px">'+esc(s.when)+' · '+qCount(s)+' questions</p></div>'+ring(f,Math.round(f*100)+"%")+'</button>'});
 h+='</div><p class="footer">Progress is saved on this device only. Works offline once opened.<br>Updated '+APP.updated+'.</p>';
 show(h);$app.onclick=null;
}

/* ---------- subject ---------- */
function subject(k){
 const s=BY[k];themed(s);const p=prog(k);const missN=Object.keys(p.miss).length;
 let h=topbar("home",s.code+" · "+s.short)+'<h2>'+esc(s.name)+'</h2><p class="muted" style="margin-top:4px">'+esc(s.when)+' · '+esc(s.format)+'</p>';
 h+='<div class="card evalbox" style="margin-top:14px"><h3>What the exam will most likely test</h3><ul>'+s.eval.map(x=>'<li>'+rich(x)+'</li>').join("")+'</ul></div>';
 if(s.plan)h+='<details class="card evalbox" style="margin-top:12px" open><summary style="cursor:pointer;font-weight:600;font-size:17px">Cram plan: Wed to Fri</summary><ul style="margin-top:10px">'+s.plan.map(x=>'<li>'+rich(x)+'</li>').join("")+'</ul></details>';
 h+='<div class="special" style="margin-top:12px"><button class="card" data-act="mock"><span class="pill">Timed</span><h3 style="margin-top:6px">Mock exam</h3><p class="muted" style="font-size:14px">'+s.mock.n+' mixed questions · '+s.mock.min+' minutes'+(p.mock!=null?' · best '+p.mock+'%':'')+'</p></button>'+
  '<button class="card" data-act="miss"'+(missN?'':' disabled')+'><span class="pill">Mistakes</span><h3 style="margin-top:6px">Retry missed</h3><p class="muted" style="font-size:14px">'+(missN?missN+' question'+(missN>1?'s':'')+' to fix':'Nothing missed yet')+'</p></button></div>';
 h+='<h3 style="margin:22px 0 10px">Sets</h3><div class="stack">';
 s.sets.forEach((st,i)=>{const b=p.best[st.id];
  h+='<button class="card setrow" data-set="'+i+'"><div style="min-width:0"><div class="eyebrow">'+esc(st.tag)+' · '+st.q.length+' questions</div><h3 style="margin-top:4px">'+esc(st.title)+'</h3>'+(b!=null?'<div class="bar" style="margin-top:8px"><i style="width:'+Math.round(b*100)+'%"></i></div>':'')+'</div><div style="text-align:right">'+starHTML(b!=null?starsOf(b):0)+'<div class="muted" style="font:600 12px var(--mono);margin-top:4px">'+(b!=null?Math.round(b*100)+'%':'New')+'</div></div></button>'});
 h+='</div>';
 show(h);
 $app.onclick=e=>{const a=e.target.closest("[data-act]"),st=e.target.closest("[data-set]");
  if(a){if(a.dataset.act==="home"){location.hash="";home()}else if(a.dataset.act==="mock")startMock(k);else if(a.dataset.act==="miss"&&missN)startMiss(k)}
  else if(st)notes(k,+st.dataset.set)};
}

/* ---------- notes ---------- */
function notes(k,i){
 const s=BY[k],st=s.sets[i];themed(s);
 show(topbar("sub",s.code+" · "+st.tag)+'<div class="card notes"><div class="eyebrow">Quick notes</div><h2 style="margin-top:4px">'+esc(st.title)+'</h2><ul>'+st.notes.map(n=>'<li>'+rich(n)+'</li>').join("")+'</ul></div><div class="btnrow" style="margin-top:14px"><button class="btn" data-act="go">Start '+st.q.length+' questions</button></div>');
 $app.onclick=e=>{const a=e.target.closest("[data-act]");if(!a)return;if(a.dataset.act==="sub")subject(k);else runSet(k,{title:st.title,tag:st.tag,items:st.q.map(q=>q),setId:st.id,feedback:true})};
}

/* ---------- runner ---------- */
function prep(q){const fixed=q[1].map((o,j)=>/^(all of the above|none of the above)/i.test(o)?j:-1).filter(j=>j>=0);return shuffle([...q[1].keys()].filter(j=>!fixed.includes(j))).concat(fixed)}
function runSet(k,cfg){
 const s=BY[k];themed(s);
 const items=cfg.shuffleItems?shuffle(cfg.items):cfg.items;
 const orders=items.map(prep),ans=new Array(items.length).fill(null);
 let idx=0,streak=0,end=cfg.minutes?Date.now()+cfg.minutes*60000:0;
 const finish=()=>result(k,cfg,items,ans);
 const draw=()=>{
  const q=items[idx],ord=orders[idx],picked=ans[idx],locked=cfg.feedback&&picked!=null;
  let h=topbar("quit",s.code+" · "+(cfg.tag||cfg.title));
  h+='<div class="qhead"><span class="qnum">Question '+(idx+1)+' of '+items.length+'</span>'+(cfg.minutes?'<span class="timer" id="tm"></span>':(streak>1?'<span class="streak">🔥 '+streak+' in a row</span>':''))+'</div><div class="bar"><i style="width:'+((idx+(locked?1:0))/items.length*100)+'%"></i></div>';
  h+='<div class="stem">'+rich(q[0])+'</div><div class="opts">';
  ord.forEach((j,pos)=>{let cls="opt";if(locked){if(j===q[2])cls+=" right";else if(j===picked)cls+=" wrong"}else if(picked===j)cls+=" sel";
   h+='<button class="'+cls+'" data-j="'+j+'"'+(locked?' disabled':'')+'><span class="k">'+"ABCD"[pos]+'</span><span>'+rich(q[1][j])+'</span></button>'});
  h+='</div>';
  if(locked)h+='<div class="fb '+(picked===q[2]?'ok':'no')+'"><b>'+(picked===q[2]?pick(["Correct!","You got it!","Exactly.","Nice work."]):'Not quite. The answer is '+"ABCD"[ord.indexOf(q[2])]+'.')+'</b>'+rich(q[3])+'</div>';
  const last=idx===items.length-1;
  if(cfg.feedback){if(locked)h+='<div class="next"><button class="btn wide" data-act="next">'+(last?'See score':'Next question')+'</button></div>'}
  else h+='<div class="btnrow next"><button class="btn ghost" data-act="prev"'+(idx?'':' disabled')+'>Previous</button><button class="btn" data-act="next">'+(last?'Finish exam':'Next')+'</button></div><p class="muted" style="font-size:13px;margin-top:8px;text-align:center">'+ans.filter(a=>a!=null).length+' of '+items.length+' answered</p>';
  $app.innerHTML='<div class="screen">'+h+'</div>';
  if(cfg.minutes)tick();
 };
 const tick=()=>{const el=document.getElementById("tm");if(!el)return;const left=Math.max(0,end-Date.now());const m=Math.floor(left/60000),sec=Math.floor(left/1000)%60;el.textContent=m+":"+String(sec).padStart(2,"0");el.classList.toggle("low",left<5*60000);if(left<=0){stopTimer();finish()}};
 if(cfg.minutes){stopTimer();timerId=setInterval(tick,1000)}
 const choose=j=>{if(cfg.feedback&&ans[idx]!=null)return;ans[idx]=j;if(cfg.feedback){const ok=j===items[idx][2];streak=ok?streak+1:0;const p=prog(k);if(ok)delete p.miss[items[idx].id];else p.miss[items[idx].id]=1;saveProg(k,p)}draw()};
 const next=()=>{if(cfg.feedback&&ans[idx]==null)return;if(idx<items.length-1){idx++;draw();window.scrollTo(0,0)}else{stopTimer();finish()}};
 $app.onclick=e=>{const o=e.target.closest("[data-j]"),a=e.target.closest("[data-act]");
  if(o&&!o.disabled)choose(+o.dataset.j);
  else if(a){const act=a.dataset.act;if(act==="quit"){stopTimer();subject(k)}else if(act==="next")next();else if(act==="prev"&&idx){idx--;draw()}}};
 document.onkeydown=e=>{if(!document.querySelector(".opts"))return;const m={"1":0,"2":1,"3":2,"4":3,a:0,b:1,c:2,d:3}[e.key.toLowerCase()];
  if(m!=null&&!(e.metaKey||e.ctrlKey)){const btn=document.querySelectorAll(".opt")[m];if(btn&&!btn.disabled)btn.click()}else if(e.key==="Enter"){const n=document.querySelector('[data-act="next"]');if(n)n.click()}};
 draw();
}
const pick=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- result ---------- */
function result(k,cfg,items,ans){
 stopTimer();const s=BY[k];themed(s);
 const right=items.filter((q,i)=>ans[i]===q[2]).length,f=items.length?right/items.length:0,n=starsOf(f);
 const p=prog(k);
 if(cfg.setId){if(p.best[cfg.setId]==null||f>p.best[cfg.setId])p.best[cfg.setId]=f}
 if(cfg.mock){const pc=Math.round(f*100);if(p.mock==null||pc>p.mock)p.mock=pc;items.forEach((q,i)=>{if(ans[i]===q[2])delete p.miss[q.id];else p.miss[q.id]=1})}
 saveProg(k,p);
 const wrong=items.map((q,i)=>[q,ans[i]]).filter(x=>x[1]!==x[0][2]);
 let h=topbar("sub",s.code+" · "+(cfg.tag||cfg.title))+'<div class="card" style="text-align:center;padding:24px 18px"><div class="eyebrow">'+esc(cfg.title)+'</div><div class="score" style="margin-top:10px">'+right+' / '+items.length+'</div>'+starHTML(n,"big-stars")+'<p style="margin-top:8px;font-weight:600">'+(f>=.9?"Excellent. You're ready for this part.":f>=.75?"Good. Fix the few below and you're there.":f>=.5?"Getting there. Review the notes, then retry.":"Read the quick notes again, then retry this set.")+'</p></div>';
 if(cfg.mock){const by={};items.forEach((q,i)=>{const t=q.id.split(":")[0];by[t]=by[t]||[0,0];by[t][1]++;if(ans[i]===q[2])by[t][0]++});
  h+='<h3 style="margin:20px 0 10px">By set</h3><div class="stack">'+s.sets.filter(st=>by[st.id]).map(st=>{const b=by[st.id];return '<div class="card" style="padding:12px 14px"><div style="display:flex;justify-content:space-between;gap:10px"><span style="font-weight:600">'+esc(st.title)+'</span><span class="qnum">'+b[0]+'/'+b[1]+'</span></div><div class="bar" style="margin-top:8px"><i style="width:'+(b[0]/b[1]*100)+'%"></i></div></div>'}).join("")+'</div>'}
 h+='<div class="btnrow" style="margin-top:16px"><button class="btn" data-act="again">'+(cfg.mock?'New mock exam':'Try again')+'</button><button class="btn ghost" data-act="sub">Back to sets</button></div>';
 if(wrong.length)h+='<h3 style="margin:22px 0 10px">Review what you missed</h3><div class="review">'+wrong.map(([q,a])=>'<div class="card"><div class="q">'+rich(q[0])+'</div>'+(a!=null?'<div class="a">You chose: '+rich(q[1][a])+'</div>':'<div class="a">Not answered</div>')+'<div class="a">Answer: <span>'+rich(q[1][q[2]])+'</span></div><div class="y">'+rich(q[3])+'</div></div>').join("")+'</div>';
 show(h);
 $app.onclick=e=>{const a=e.target.closest("[data-act]");if(!a)return;if(a.dataset.act==="sub")subject(k);else if(a.dataset.act==="again"){if(cfg.mock)startMock(k);else if(cfg.miss)startMiss(k);else{const i=s.sets.findIndex(x=>x.id===cfg.setId);runSet(k,{title:cfg.title,tag:cfg.tag,items:s.sets[i].q,setId:cfg.setId,feedback:true})}}};
}

/* ---------- mock and mistakes ---------- */
function startMock(k){
 const s=BY[k],total=qCount(s),n=Math.min(s.mock.n,total);
 let picked=[];s.sets.forEach(st=>{const share=Math.max(1,Math.round(n*st.q.length/total));picked=picked.concat(shuffle(st.q).slice(0,share))});
 picked=shuffle(picked).slice(0,n);
 runSet(k,{title:"Mock exam",tag:"Mock exam",items:picked,mock:true,feedback:false,minutes:s.mock.min});
}
function startMiss(k){
 const s=BY[k],p=prog(k),all=[];s.sets.forEach(st=>st.q.forEach(q=>{if(p.miss[q.id])all.push(q)}));
 if(!all.length){subject(k);return}
 runSet(k,{title:"Retry missed",tag:"Mistakes",items:all,miss:true,feedback:true,shuffleItems:true});
}

/* ---------- routing ---------- */
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){location.hash=g.dataset.go;subject(g.dataset.go)}});
window.addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(BY[h])subject(h);else if(!h)home()});
(()=>{const h=location.hash.slice(1);if(BY[h])subject(h);else home()})();

/* ---------- offline support ---------- */
if("serviceWorker" in navigator&&location.protocol==="https:"){window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}))}
