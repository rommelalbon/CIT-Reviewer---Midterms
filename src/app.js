/* ================= engine ================= */
const $app=document.getElementById("app");
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
/* full names: the first time a theorist appears in a piece of text, show the full name */
const FULLN=[["Pavlov","Ivan"],["Thorndike","Edward L."],["Watson","John B."],["Skinner","Burrhus Frederic (B. F.)"],["Tolman","Edward C."],["Bandura","Albert"],["Ausubel","David P."],["Miller","George A."],["Atkinson","Richard"],["Shiffrin","Richard"],["Baddeley","Alan"],["Hitch","Graham"],["Tulving","Endel"],["Wertheimer","Max"],["Köhler","Wolfgang"],["Koffka","Kurt"],["Lewin","Kurt"],["Gardner","Howard"],["Piaget","Jean"],["Vygotsky","Lev"],["Erikson","Erik"],["Bronfenbrenner","Urie"],["Kohlberg","Lawrence"],["Freud","Sigmund"],["Bruner","Jerome"],["Bloom","Benjamin"],["Dale","Edgar"],["Flavell","John H."],["Havighurst","Robert J."],["Puentedura","Ruben"],["Mishra","Punya"],["Koehler","Matthew J."],["Heinich","Robert"],["Arinto","Patricia"],["Montessori","Maria"],["Churches","Andrew"]];
function fullNames(t){for(const [sur,first] of FULLN){const re=new RegExp("(^|[^A-Za-zÀ-ÿ.])"+sur+"(?![A-Za-zÀ-ÿ])");const m=re.exec(t);if(!m)continue;const at=m.index+m[1].length,before=t.slice(Math.max(0,at-28),at).replace(/\*+/g,"");
 const fw=first.split(" ")[0];if(/[A-Z]\.\s?$|\)\s$/.test(before)||before.endsWith(fw+" "))continue;t=t.slice(0,at)+first+" "+t.slice(at)}return t}
const rich=s=>esc(fullNames(String(s))).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
const S={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
/* where you left off, per subject: {setId,n,pos,ans,retryAns,seq,orders,streak,at} */
const runKey=k=>"cx-run-"+k;
function savedRun(k){const r=S.get(runKey(k),null);if(!r)return null;const s=BY[k];const i=s.sets.findIndex(st=>st.id===r.setId);if(i<0)return null;r.si=i;r.st=s.sets[i];return r}
function runLabel(r){const x=r.seq[r.pos]||{i:0};return x.retry?"second-chance questions":"question "+(x.i+1)+" of "+r.st.q.length}
function resumeSet(k,r){const st=r.st;runSet(k,{title:st.title,tag:st.tag,items:st.q.map(q=>q),setId:st.id,feedback:true,resume:r})}
const ICON={back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',home:'<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'};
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
const IC2={dl:'<svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',moon:'<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'};
const STANDALONE=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();window.__bip=e;const p=document.querySelector(".prefs");if(p)p.outerHTML=prefsBar()});
window.addEventListener("appinstalled",()=>{window.__bip=null;const p=document.querySelector(".prefs");if(p)p.outerHTML=prefsBar()});
function installHelp(){const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 const d=document.createElement("div");d.className="sheet";d.innerHTML='<div class="card" role="dialog" aria-label="Install the app"><h3>Install CIT Practice</h3>'+(ios?'<ol><li>Open this page in <b>Safari</b>.</li><li>Tap the <b>Share</b> button (square with an arrow).</li><li>Tap <b>Add to Home Screen</b>, then <b>Add</b>.</li></ol>':'<ol><li>Open the browser menu (⋮ or ⋯).</li><li>Choose <b>Install app</b> or <b>Add to Home screen</b>.</li><li>Confirm. The app opens from your home screen and works offline.</li></ol>')+'<div class="btnrow" style="margin-top:14px"><button class="btn" data-close="1">Got it</button></div></div>';
 d.onclick=e=>{if(e.target===d||e.target.closest("[data-close]"))d.remove()};document.body.appendChild(d)}
function prefsBar(){const dim=document.documentElement.dataset.theme==="dim",lg=document.documentElement.dataset.size==="lg";
 return '<div class="prefs">'+(STANDALONE()?'':'<button data-ui="install" aria-label="Install the app">'+IC2.dl+'Install</button>')+'<button data-ui="theme" aria-pressed="'+dim+'" aria-label="Switch to '+(dim?'warm white':'dim')+' display">'+(dim?IC2.sun+'Warm':IC2.moon+'Dim')+'</button><button data-ui="size" aria-pressed="'+lg+'" aria-label="'+(lg?'Normal':'Larger')+' text">'+(lg?'A':'A+')+'</button></div>'}
function setPref(k,v,attr){const el=document.documentElement;if(v)el.dataset[attr]=v;else delete el.dataset[attr];try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}
 const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=el.dataset.theme==="dim"?"#1d1a16":"#f6f1e7"}
document.addEventListener("click",e=>{const u=e.target.closest("[data-ui]");if(!u)return;e.stopPropagation();
 if(u.dataset.ui==="install"){if(window.__bip){window.__bip.prompt();window.__bip.userChoice.finally(()=>{window.__bip=null})}else installHelp();return}
 if(u.dataset.ui==="theme")setPref("cx-theme",document.documentElement.dataset.theme==="dim"?null:"dim","theme");
 else setPref("cx-size",document.documentElement.dataset.size==="lg"?null:"lg","size");
 const p=u.closest(".prefs");if(p)p.outerHTML=prefsBar()},true);
setPref("cx-theme",document.documentElement.dataset.theme||null,"theme");

/* ---------- home ---------- */
function home(){
 $app.style.removeProperty("--c");
 let h=prefsBar()+'<div class="eyebrow">Certificate in Teaching · First Wave</div><h1 style="margin-top:6px">CIT Exam Practice</h1><p class="muted" style="margin-top:8px">Short sets of exam-style questions, with quick notes before each set, instant feedback, a mistakes set and a timed mock exam. Ordered by exam date.</p><div class="stack" style="margin-top:18px">';
 const runs=SUBJ.map(s=>[s,savedRun(s.key)]).filter(x=>x[1]).sort((a,b)=>b[1].at-a[1].at);
 if(runs.length){const [rs,r]=runs[0];h+='<button class="card cont" data-resume="'+rs.key+'" style="--c:var(--'+rs.key+');--cs:var(--'+rs.key+'-soft)"><div style="min-width:0"><div class="eyebrow">Pick up where you left off</div><h3 style="margin-top:4px">'+esc(rs.short)+' · '+esc(r.st.tag)+': '+esc(fullNames(r.st.title))+'</h3><p class="muted" style="font-size:14px;margin-top:2px">Back to '+runLabel(r)+'</p></div><span class="go">'+ICON.next+'</span></button>'}
 const today=new Date();today.setHours(0,0,0,0);const past=s=>new Date(s.date+"T00:00:00")<today;
 SUBJ.slice().sort((a,b)=>past(a)-past(b)||a.date.localeCompare(b.date)).forEach(s=>{const d=new Date(s.date+"T00:00:00"),f=coverage(s),dn=past(s),isToday=+d===+today;
  h+='<button class="card subj'+(dn?' past':'')+'" data-go="'+s.key+'" style="--c:var(--'+s.key+');--cs:var(--'+s.key+'-soft)"><div class="cal"><b>'+MON[d.getMonth()]+'</b><span>'+d.getDate()+'</span></div><div style="min-width:0"><span class="prio">'+(dn?'Exam done':isToday?'Exam today':'Coming up')+'</span><h3 style="margin-top:6px">'+esc(s.code)+' · '+esc(s.short)+'</h3><p class="muted" style="font-size:14px">'+esc(s.when)+' · '+qCount(s)+' questions</p></div>'+ring(f,Math.round(f*100)+"%")+'</button>'});
 h+='</div><p class="footer">Progress is saved on this device only. Works offline once opened.<br>Updated '+APP.updated+'.</p>';
 show(h);$app.onclick=null;
}

/* ---------- subject ---------- */
function terms(k){
 stopAudio();document.onkeydown=null;const s=BY[k],T=s.terms;themed(s);
 let h=topbar("back",s.code+" · Theorists and terms")+'<h2>Theorists and technical terms</h2><p class="muted" style="margin-top:4px">Who said what, and what each term means. Type to filter.</p>';
 h+='<input id="tf" class="tfilter" type="search" placeholder="Filter, e.g. Piaget, schema, MTSS" aria-label="Filter terms">';
 h+='<h3 class="sec">Theorists and sources</h3><div class="stack" id="tl">'+T.theorists.map(([n,th,d])=>'<div class="card tcard" data-f="'+esc((n+' '+th+' '+d).toLowerCase())+'"><div class="eyebrow">'+esc(th)+'</div><h3 style="margin-top:4px">'+esc(n)+'</h3><p style="margin-top:6px;font-size:15px">'+rich(d)+'</p></div>').join('')+'</div>';
 T.groups.forEach(([g,items])=>{h+='<h3 class="sec">'+esc(g)+'</h3><div class="card"><dl class="terms">'+items.map(([w,d])=>'<div class="trow" data-f="'+esc((w+' '+d).toLowerCase())+'"><dt>'+esc(w)+'</dt><dd>'+rich(d)+'</dd></div>').join('')+'</dl></div>'});
 if(s.sets.some(x=>x.id==="top4"))h+='<button class="btn wide" data-act="drill" style="margin-top:18px">Drill these terms (review path step 5)</button>';
 show(h);
 const f=document.getElementById("tf");f.oninput=()=>{const v=f.value.trim().toLowerCase();document.querySelectorAll("[data-f]").forEach(el=>{el.style.display=!v||el.dataset.f.includes(v)?"":"none"})};
 $app.onclick=e=>{const a=e.target.closest("[data-act]");if(!a)return;if(a.dataset.act==="back")subject(k);else if(a.dataset.act==="drill"){const i=s.sets.findIndex(t=>t.id==="top4");if(i>=0)notes(k,i)}};
}
function subject(k){
 stopAudio();document.onkeydown=null;
 const s=BY[k];themed(s);const p=prog(k);const missN=Object.keys(p.miss).length;
 const nextI=s.sets.findIndex(st=>!(p.best[st.id]>=.75)),done=s.sets.filter(st=>p.best[st.id]>=.75).length;
 let h=topbar("home",s.code+" · "+s.short)+'<h2>'+esc(s.name)+'</h2><p class="muted" style="margin-top:4px">'+esc(s.when)+' · '+esc(s.format)+'</p>';
 const run=savedRun(k);
 const path=s.sets.map((st,i)=>[st,i]).filter(x=>x[0].learn);
 if(path.length){
  if(run)h+='<button class="card cont" data-act="resume"><div style="min-width:0"><div class="eyebrow">Resume where you left off</div><h3 style="margin-top:4px">'+esc(fullNames(run.st.title))+'</h3><p class="muted" style="font-size:14px;margin-top:2px">Back to '+runLabel(run)+'</p></div><span class="go">'+ICON.next+'</span></button>';
  const nextStep=path.findIndex(([st])=>!(p.best[st.id]>=.75));
  h+='<h3 class="sec">Your review path</h3><p class="muted sub">Do these in order. Each question shows its topic, offers the key idea as a nudge, and repeats it after you answer.</p><ol class="path">';
  const stepRow=(n,attr,title,sub,status,state)=>'<li><button class="card step '+state+'" '+attr+'><span class="num">'+(state==="done"?'✓':n)+'</span><span class="st"><b>'+title+'</b><span class="muted">'+sub+'</span></span><span class="stat">'+status+'</span></button></li>';
  path.forEach(([st,i],n)=>{const b=p.best[st.id],done=b>=.75;
   h+=stepRow(n+1,'data-set="'+i+'"',esc(fullNames(st.title)),st.q.length+' questions · '+[...new Set(st.q.map(q=>q.topic))].length+' topics',b!=null?starHTML(starsOf(b))+'<span class="pc">'+Math.round(b*100)+'%</span>':'',done?'done':n===nextStep?'now':'')});
  h+=stepRow(path.length+1,'data-act="miss"'+(missN?'':' disabled'),'Retry missed',missN?missN+' question'+(missN>1?'s':'')+' to fix':'Nothing missed yet','', '');
  h+=stepRow(path.length+2,'data-act="mock"','Mock exam',s.mock.n+' mixed questions · '+s.mock.min+' minutes, no hints',p.mock!=null?'<span class="pc">best '+p.mock+'%</span>':'',p.mock!=null?'done':'');
  h+='</ol>';
  if(s.quest)h+='<a class="card cont" href="'+esc(s.quest.href)+'" style="margin-top:14px;text-decoration:none;color:inherit"><div style="min-width:0"><div class="eyebrow">Play and review</div><h3 style="margin-top:4px">'+esc(s.quest.title)+'</h3><p class="muted" style="font-size:14px;margin-top:2px">'+esc(s.quest.blurb)+'</p></div></a>';
  if(s.terms)h+='<button class="card cont" data-act="terms" style="margin-top:14px"><div style="min-width:0"><div class="eyebrow">Cheat sheet</div><h3 style="margin-top:4px">Theorists and technical terms</h3><p class="muted" style="font-size:14px;margin-top:2px">'+s.terms.theorists.length+' theorists and sources · '+s.terms.groups.reduce((a,g)=>a+g[1].length,0)+' key terms, each explained in one line</p></div><span class="go">'+ICON.next+'</span></button>';
  if(s.podcast)h+='<div class="card pod"><div class="eyebrow">Listen on the go</div><h3 style="margin-top:4px">'+esc(s.podcast.title)+'</h3><p class="muted" style="font-size:14px;margin-top:2px">'+esc(s.podcast.blurb)+'</p><audio controls preload="none" src="'+s.podcast.src+'" title="'+esc(s.podcast.title)+'"></audio><a class="btn ghost wide" href="'+s.podcast.src+'" download>Download MP3 for offline listening</a></div>';
  const rest=s.sets.map((st,i)=>[st,i]).filter(x=>!x[0].learn);
  h+='<details class="card fold" style="margin-top:18px"><summary>Extra practice ('+rest.length+' more sets, only if you have time)</summary><div class="stack" style="margin-top:12px">';
  rest.forEach(([st,i])=>{const b=p.best[st.id];h+='<button class="card setrow mini" data-set="'+i+'"><div style="min-width:0"><div class="eyebrow">'+esc(st.tag)+' · '+st.q.length+'</div><div class="t">'+esc(fullNames(st.title))+'</div></div><div class="muted pc">'+(b!=null?Math.round(b*100)+'%':'')+'</div></button>'});
  h+='</div></details>';
  h+='<details class="card fold" style="margin-top:10px"><summary>What the exam will most likely test</summary><ul>'+s.eval.map(x=>'<li>'+rich(x)+'</li>').join("")+'</ul></details>';
  show(h);
  $app.onclick=e=>{const a=e.target.closest("[data-act]"),st=e.target.closest("[data-set]");
   if(a){if(a.dataset.act==="home"){location.hash="";home()}else if(a.dataset.act==="resume"&&run)resumeSet(k,run);else if(a.dataset.act==="mock")startMock(k);else if(a.dataset.act==="miss"&&missN)startMiss(k);else if(a.dataset.act==="terms")terms(k)}
   else if(st)notes(k,+st.dataset.set)};
  return}
 if(run)h+='<button class="card cont" data-act="resume"><div style="min-width:0"><div class="eyebrow">Resume where you left off</div><h3 style="margin-top:4px">'+esc(run.st.tag)+': '+esc(fullNames(run.st.title))+'</h3><p class="muted" style="font-size:14px;margin-top:2px">Back to '+runLabel(run)+'</p></div><span class="go">'+ICON.next+'</span></button>';
 else if(nextI>=0){const st=s.sets[nextI];h+='<button class="card cont" data-set="'+nextI+'"><div style="min-width:0"><div class="eyebrow">'+(done?'Continue · '+done+' of '+s.sets.length+' sets done':'Start here')+'</div><h3 style="margin-top:4px">'+esc(st.tag)+': '+esc(fullNames(st.title))+'</h3><p class="muted" style="font-size:14px;margin-top:2px">Quick notes, then '+st.q.length+' questions</p></div><span class="go">'+ICON.next+'</span></button>'}
 else h+='<div class="card cont"><div><div class="eyebrow">All sets done</div><h3 style="margin-top:4px">Now take the mock exam and clear your mistakes.</h3></div></div>';
 h+='<div class="special" style="margin-top:12px"><button class="card" data-act="mock"><span class="pill">Timed</span><h3 style="margin-top:6px">Mock exam</h3><p class="muted" style="font-size:14px">'+s.mock.n+' mixed questions · '+s.mock.min+' minutes'+(p.mock!=null?' · best '+p.mock+'%':'')+'</p></button>'+
  '<button class="card" data-act="miss"'+(missN?'':' disabled')+'><span class="pill">Mistakes</span><h3 style="margin-top:6px">Retry missed</h3><p class="muted" style="font-size:14px">'+(missN?missN+' question'+(missN>1?'s':'')+' to fix':'Nothing missed yet')+'</p></button></div>';
 h+='<details class="card fold" style="margin-top:12px"><summary>What the exam will most likely test</summary><ul>'+s.eval.map(x=>'<li>'+rich(x)+'</li>').join("")+'</ul></details>';
 if(s.plan)h+='<details class="card fold" style="margin-top:10px"><summary>Study plan and memory tricks</summary><ul>'+s.plan.map(x=>'<li>'+rich(x)+'</li>').join("")+'</ul></details>';
 h+='<h3 style="margin:22px 0 10px">All sets</h3><div class="stack">';
 s.sets.forEach((st,i)=>{const b=p.best[st.id];
  h+='<button class="card setrow" data-set="'+i+'"><div style="min-width:0"><div class="eyebrow">'+esc(st.tag)+' · '+st.q.length+' questions</div><h3 style="margin-top:4px">'+esc(fullNames(st.title))+'</h3>'+(b!=null?'<div class="bar" style="margin-top:8px"><i style="width:'+Math.round(b*100)+'%"></i></div>':'')+'</div><div style="text-align:right">'+starHTML(b!=null?starsOf(b):0)+'<div class="muted" style="font:600 12px var(--mono);margin-top:4px">'+(b!=null?Math.round(b*100)+'%':'New')+'</div></div></button>'});
 h+='</div>';
 show(h);
 $app.onclick=e=>{const a=e.target.closest("[data-act]"),st=e.target.closest("[data-set]");
  if(a){if(a.dataset.act==="home"){location.hash="";home()}else if(a.dataset.act==="resume"&&run)resumeSet(k,run);else if(a.dataset.act==="mock")startMock(k);else if(a.dataset.act==="miss"&&missN)startMiss(k)}
  else if(st)notes(k,+st.dataset.set)};
}

/* ---------- notes ---------- */
function notes(k,i){
 const s=BY[k],st=s.sets[i];themed(s);stopAudio();
 if(st.learn){const r=savedRun(k);if(r&&r.setId===st.id)resumeSet(k,r);else runSet(k,{title:st.title,tag:st.tag,items:st.q.map(q=>q),setId:st.id,feedback:true});return}
 show(topbar("sub",s.code+" · "+st.tag)+'<div class="card notes"><div class="eyebrow">Quick notes · read or listen first</div><h2 style="margin-top:4px">'+esc(fullNames(st.title))+'</h2><ul>'+st.notes.map(n=>'<li>'+rich(n)+'</li>').join("")+'</ul></div><p class="muted tip">Tip: say each bold term out loud and give your own classroom example before you start.</p>'+dock('',(()=>{const r=savedRun(k);return r&&r.setId===st.id?'<button class="btn ghost" data-act="go">Start over</button><button class="btn" data-act="resume">Resume, '+runLabel(r)+' '+ICON.next+'</button>':'<button class="btn" data-act="go">Start '+st.q.length+' questions '+ICON.next+'</button>'})()));
 document.querySelector(".screen").classList.add("has-dock");
 $app.onclick=e=>{const a=e.target.closest("[data-act]");if(!a)return;const act=a.dataset.act;
  if(act==="sub"){stopAudio();subject(k)}
  else if(act==="listen"){if(a.getAttribute("aria-pressed")==="true")stopAudio();else{const lis=[...document.querySelectorAll(".notes li")];playSeq(st.notes.map((n,x)=>[n,lis[x]]))}}
  else if(act==="rate")cycleRate();
  else if(act==="auto"){AU.auto=!AU.auto;S.set("cx-auto",AU.auto);a.setAttribute("aria-pressed",AU.auto)}
  else if(act==="resume"){stopAudio();const r=savedRun(k);if(r)resumeSet(k,r)}
  else if(act==="go"){stopAudio();if((savedRun(k)||{}).setId===st.id)S.del(runKey(k));runSet(k,{title:st.title,tag:st.tag,items:st.q.map(q=>q),setId:st.id,feedback:true})}};
}

/* ---------- audio (Kokoro clips, device voice as fallback) ---------- */
const AU={rate:S.get("cx-rate",1.8),auto:S.get("cx-auto",true),el:new Audio(),token:0,voice:null};
AU.el.preload="auto";try{AU.el.preservesPitch=true}catch(e){}
const RATES=[1,1.25,1.5,1.8,2];
function pickVoice(){if(!("speechSynthesis" in window))return null;const vs=speechSynthesis.getVoices().filter(v=>/^en(-|_)US/i.test(v.lang));
 const pref=["Samantha","Ava","Allison","Aria","Jenny","Google US English","Susan","Zira","Female"];for(const n of pref){const v=vs.find(v=>v.name.includes(n));if(v)return v}return vs[0]||null}
if("speechSynthesis" in window){AU.voice=pickVoice();speechSynthesis.onvoiceschanged=()=>{AU.voice=pickVoice()}}
const spokenText=t=>String(t).replace(/\*\*/g,"").replace(/…/g,"...").replace(/___+/g," blank ").replace(/→/g," leads to ").replace(/≥/g," at least ").replace(/±/g," plus or minus ").replace(/×/g," times ").replace(/·/g,", ");
function stopAudio(){AU.token++;try{AU.el.pause()}catch(e){}if("speechSynthesis" in window)speechSynthesis.cancel();document.querySelectorAll(".reading").forEach(x=>x.classList.remove("reading"));setPlayBtn(false)}
function playOne(text,tok){return new Promise(res=>{if(tok!==AU.token)return res(false);const id=CLIP.clipId(text);
 if(AUDIO_HAVE.has(id)){const el=AU.el;el.src="audio/"+id+".mp3";el.playbackRate=AU.rate;el.onended=()=>res(true);el.onerror=()=>speakTTS(text,tok).then(res);const pr=el.play();if(pr&&pr.catch)pr.catch(()=>res(false));return}
 speakTTS(text,tok).then(res)})}
function speakTTS(text,tok){return new Promise(res=>{if(!("speechSynthesis" in window)||tok!==AU.token)return res(false);const u=new SpeechSynthesisUtterance(spokenText(text));
 if(AU.voice){u.voice=AU.voice;u.lang=AU.voice.lang}else u.lang="en-US";u.rate=Math.min(2,AU.rate*0.9);u.onend=()=>res(true);u.onerror=()=>res(false);speechSynthesis.speak(u)})}
async function playSeq(parts){stopAudio();const tok=AU.token;setPlayBtn(true);
 for(const [text,el] of parts){if(tok!==AU.token)return;document.querySelectorAll(".reading").forEach(x=>x.classList.remove("reading"));if(el){el.classList.add("reading")}
  const ok=await playOne(text,tok);if(!ok&&tok!==AU.token)return;await new Promise(r=>setTimeout(r,120))}
 if(tok===AU.token){document.querySelectorAll(".reading").forEach(x=>x.classList.remove("reading"));setPlayBtn(false)}}
function setPlayBtn(on){const b=document.querySelector('[data-act="listen"]');if(b){b.innerHTML=on?ICON.pause+'<span>Stop</span>':ICON.play+'<span>Listen</span>';b.setAttribute("aria-pressed",on)}}
function cycleRate(){const i=RATES.indexOf(AU.rate);AU.rate=RATES[(i+1)%RATES.length];S.set("cx-rate",AU.rate);AU.el.playbackRate=AU.rate;const b=document.querySelector('[data-act="rate"]');if(b)b.textContent=AU.rate+"×"}
function dock(left,right){return '<div class="dock"><div class="dock-in"><div class="dock-l"><button class="dbtn" data-act="listen" aria-pressed="false">'+ICON.play+'<span>Listen</span></button><button class="dbtn rate" data-act="rate" aria-label="Reading speed">'+AU.rate+'×</button><button class="dbtn auto" data-act="auto" aria-pressed="'+AU.auto+'" title="Read each question aloud automatically">Auto</button>'+(left||'')+'</div><div class="dock-r">'+(right||'')+'</div></div></div>'}

/* ---------- glossary: what each option means ---------- */
const gnorm=t=>String(t).toLowerCase().replace(/\*\*/g,"").replace(/[’']/g,"'").replace(/[.:!?]+$/,"").replace(/^\d+\s+/,"").replace(/\s+/g," ").trim();
const GKEYS=Object.keys(GLOSS).sort((a,b)=>b.length-a.length);
function overlap(g,w){const ws=g.toLowerCase().match(/[a-z]{5,}/g)||[];if(!ws.length)return true;const W=w.toLowerCase();return ws.filter(x=>W.includes(x)).length/ws.length>=.4}
function gloss(opt){const n=gnorm(opt);if(GLOSS[n])return GLOSS[n];for(const k of GKEYS){if(k.length>=5&&(n===k||n.startsWith(k+" ")||n.startsWith(k+":")||n.startsWith(k+" (")))return GLOSS[k]}return null}

/* ---------- runner ---------- */
function prep(q){const fixed=q[1].map((o,j)=>/^(all of the above|none of the above)/i.test(o)?j:-1).filter(j=>j>=0);return shuffle([...q[1].keys()].filter(j=>!fixed.includes(j))).concat(fixed)}
function runSet(k,cfg){
 const s=BY[k];themed(s);stopAudio();
 const items=cfg.shuffleItems?shuffle(cfg.items):cfg.items;
 let orders=items.map(prep),ans=new Array(items.length).fill(null);
 // seq: first pass through every item; in practice sets, a missed item comes back once at the end
 let seq=items.map((_,i)=>({i,retry:false})),retryAns={};
 let pos=0,streak=0,end=cfg.minutes?Date.now()+cfg.minutes*60000:0;
 const R=cfg.resume;
 if(R&&Array.isArray(R.ans)&&Array.isArray(R.seq)){const n=Math.min(R.n,items.length);
  ans=items.map((_,i)=>i<n?R.ans[i]:null);orders=items.map((q,i)=>i<n&&R.orders[i]&&R.orders[i].length===q[1].length?R.orders[i]:prep(q));
  seq=R.seq.filter(x=>x.i<items.length);for(let i=R.n;i<items.length;i++)seq.splice(seq.findIndex(x=>x.retry)<0?seq.length:seq.findIndex(x=>x.retry),0,{i,retry:false});
  retryAns=R.retryAns||{};pos=Math.min(R.pos||0,seq.length-1);streak=R.streak||0}
 const persist=()=>{if(!cfg.setId)return;S.set(runKey(k),{setId:cfg.setId,n:items.length,pos,ans,retryAns,seq,orders,streak,at:Date.now()})};
 const finish=()=>{stopAudio();document.onkeydown=null;if(cfg.setId)S.del(runKey(k));result(k,cfg,items,ans)};
 const cur=()=>seq[pos];
 const draw=(autoRead)=>{
  const {i,retry}=cur(),q=items[i],ord=orders[i],picked=retry?retryAns[i]:ans[i],locked=cfg.feedback&&picked!=null,good=picked===q[2];
  const firstPass=seq.filter(x=>!x.retry).length;
  let h=topbar("quit",s.code+" · "+(cfg.tag||cfg.title));
  h+='<div class="qhead"><span class="qnum">'+(retry?'Second chance':'Question '+(i+1)+' of '+items.length)+'</span>'+(cfg.minutes?'<span class="timer" id="tm"></span>':(streak>1?'<span class="streak">🔥 '+streak+' in a row</span>':''))+'</div><div class="bar"><i style="width:'+(Math.min(pos+(locked?1:0),seq.length)/seq.length*100)+'%"></i></div>';
  if(retry)h+='<p class="retry-note">You missed this one earlier. Try it again now while it\'s fresh.</p>';
  if(q.topic){const fresh=!retry&&!cfg.miss&&(i===0||items[i-1].topic!==q.topic);const tn=[...new Set(items.map(x=>x.topic))],ti=tn.indexOf(q.topic)+1;
   h+='<div class="topic'+(fresh?' fresh':'')+'"><span class="tlbl">'+(cfg.miss?'Topic':(fresh?'New topic · ':'Topic ')+ti+' of '+tn.length)+'</span><b>'+esc(q.topic)+'</b></div>';
   if(!locked&&q.key)h+='<details class="hint"><summary>Need a nudge? Show the key idea</summary><p>'+rich(q.key)+'</p></details>'}
  h+='<div class="stem" id="stem">'+rich(q[0])+'</div><div class="opts" role="group" aria-label="Answer choices">';
  ord.forEach((j,p)=>{let cls="opt";if(locked){if(j===q[2])cls+=" right";else if(j===picked)cls+=" wrong";else cls+=" dim"}else if(picked===j)cls+=" sel";
   const mark=locked&&j===q[2]?'<span class="tick" aria-label="correct">✓</span>':locked&&j===picked?'<span class="tick x" aria-label="your answer">✗</span>':'';
   h+='<button class="'+cls+'" data-j="'+j+'"'+(locked?' disabled':'')+'><span class="k">'+"ABCD"[p]+'</span><span class="ot">'+rich(q[1][j])+'</span>'+mark+'</button>'});
  h+='</div>';
  if(locked){
   const gChosen=!good?gloss(q[1][picked]):null,gRight=gloss(q[1][q[2]]);
   const others=ord.filter(j=>j!==q[2]&&j!==picked).map(j=>[q[1][j],gloss(q[1][j])]).filter(x=>x[1]);
   h+='<div class="fb '+(good?'ok':'no')+'" id="fb"><div class="fbh">'+(good?'<span class="ic">✓</span>'+pick(["Correct!","You got it!","Exactly right.","Nice work."]):'<span class="ic">✗</span>Not quite')+'</div>'+
     '<p class="ans"><span class="lbl">Answer</span>'+rich(q[1][q[2]])+'</p>'+
     (q.key?'<div class="key"><span class="lbl">Remember</span>'+rich(q.key)+'</div>':'')+
     '<p class="why"><span class="lbl">Why</span>'+rich(q[3])+(gRight&&!overlap(gRight,q[3])?' <span class="gdef">'+esc(q[1][q[2]].replace(/\.$/,''))+': '+rich(gRight)+'</span>':'')+'</p>'+
     (gChosen?'<p class="chose"><span class="lbl">You chose</span><b>'+rich(q[1][picked])+'</b> <span class="gdef" style="display:inline">('+rich(gChosen)+')</span></p>':(!good?'<p class="chose"><span class="lbl">You chose</span>'+rich(q[1][picked])+'</p>':''))+
     (others.length?'<details class="cmp"><summary>Compare the other choices</summary><ul>'+others.map(([o,d])=>'<li><b>'+rich(o)+'</b>: '+rich(d)+'</li>').join('')+'</ul></details>':'')+
     '</div>';
  }
  const last=pos===seq.length-1;
  let right='';
  if(cfg.feedback){right=locked?'<button class="btn" data-act="next">'+(last?'See score':'Next')+' '+ICON.next+'</button>':''}
  else right='<button class="btn ghost" data-act="prev"'+(pos?'':' disabled')+'>Back</button><button class="btn" data-act="next">'+(last?'Finish':'Next')+' '+ICON.next+'</button>';
  if(!cfg.feedback)h+='<p class="muted" style="font-size:13px;margin-top:10px;text-align:center">'+ans.filter(a=>a!=null).length+' of '+items.length+' answered</p>';
  h+=dock('',right);
  stopAudio();$app.innerHTML='<div class="screen has-dock">'+h+'</div>';
  if(cfg.minutes)tick();
  if(locked){const fb=document.getElementById("fb");if(fb)fb.scrollIntoView({behavior:"smooth",block:"nearest"})}
  if(autoRead&&AU.auto)readNow();
 };
 const readNow=()=>{const {i,retry}=cur(),q=items[i],picked=retry?retryAns[i]:ans[i],locked=cfg.feedback&&picked!=null;
  if(locked){playSeq([[CLIP.explText(q),document.getElementById("fb")]]);return}
  const btns=[...document.querySelectorAll(".opt")];const ord=orders[i];
  playSeq([[q[0],document.getElementById("stem")]].concat(ord.map((j,p)=>[q[1][j],btns[p]])))};
 const tick=()=>{const el=document.getElementById("tm");if(!el)return;const left=Math.max(0,end-Date.now());const m=Math.floor(left/60000),sec=Math.floor(left/1000)%60;el.textContent=m+":"+String(sec).padStart(2,"0");el.classList.toggle("low",left<5*60000);if(left<=0){stopTimer();finish()}};
 if(cfg.minutes){stopTimer();timerId=setInterval(tick,1000)}
 const choose=j=>{const {i,retry}=cur();
  if(retry){if(retryAns[i]!=null)return;retryAns[i]=j;const p=prog(k);if(j===items[i][2])delete p.miss[items[i].id];saveProg(k,p);persist();draw(true);return}
  if(cfg.feedback&&ans[i]!=null)return;ans[i]=j;
  if(cfg.feedback){const ok=j===items[i][2];streak=ok?streak+1:0;const p=prog(k);if(ok)delete p.miss[items[i].id];else{p.miss[items[i].id]=1;if(!cfg.mock)seq.push({i,retry:true})}saveProg(k,p);persist();draw(true)}else draw(false)};
 const next=()=>{const {i,retry}=cur();if(cfg.feedback&&(retry?retryAns[i]:ans[i])==null)return;if(pos<seq.length-1){pos++;persist();draw(true);window.scrollTo(0,0)}else{stopTimer();finish()}};
 $app.onclick=e=>{const o=e.target.closest("[data-j]"),a=e.target.closest("[data-act]");
  if(o&&!o.disabled)choose(+o.dataset.j);
  else if(a){const act=a.dataset.act;
   if(act==="quit"){stopTimer();stopAudio();document.onkeydown=null;subject(k)}else if(act==="next")next();else if(act==="prev"&&pos){pos--;draw(false)}
   else if(act==="listen"){if(a.getAttribute("aria-pressed")==="true")stopAudio();else readNow()}
   else if(act==="rate")cycleRate();
   else if(act==="auto"){AU.auto=!AU.auto;S.set("cx-auto",AU.auto);a.setAttribute("aria-pressed",AU.auto);if(!AU.auto)stopAudio()}}};
 document.onkeydown=e=>{if(!document.querySelector(".opts")||e.target.closest("input,textarea"))return;const m={"1":0,"2":1,"3":2,"4":3,a:0,b:1,c:2,d:3}[e.key.toLowerCase()];
  if(m!=null&&!(e.metaKey||e.ctrlKey)){const btn=document.querySelectorAll(".opt")[m];if(btn&&!btn.disabled)btn.click()}
  else if(e.key==="Enter"){const n=document.querySelector('[data-act="next"]');if(n)n.click()}
  else if(e.key===" "||e.key.toLowerCase()==="l"){e.preventDefault();document.querySelector('[data-act="listen"]').click()}};
 persist();draw(true);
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
  h+='<h3 style="margin:20px 0 10px">By set</h3><div class="stack">'+s.sets.filter(st=>by[st.id]).map(st=>{const b=by[st.id];return '<div class="card" style="padding:12px 14px"><div style="display:flex;justify-content:space-between;gap:10px"><span style="font-weight:600">'+esc(fullNames(st.title))+'</span><span class="qnum">'+b[0]+'/'+b[1]+'</span></div><div class="bar" style="margin-top:8px"><i style="width:'+(b[0]/b[1]*100)+'%"></i></div></div>'}).join("")+'</div>'}
 h+='<div class="btnrow" style="margin-top:16px"><button class="btn" data-act="again">'+(cfg.mock?'New mock exam':'Try again')+'</button><button class="btn ghost" data-act="sub">Back to sets</button></div>';
 if(wrong.length)h+='<h3 style="margin:22px 0 10px">Review what you missed</h3><div class="review">'+wrong.map(([q,a])=>'<div class="card"><div class="q">'+rich(q[0])+'</div>'+(a!=null?'<div class="a">You chose: '+rich(q[1][a])+(gloss(q[1][a])?' <span class="muted">('+rich(gloss(q[1][a]))+')</span>':'')+'</div>':'<div class="a">Not answered</div>')+'<div class="a">Answer: <span>'+rich(q[1][q[2]])+'</span></div><div class="y">'+rich(q[3])+'</div></div>').join("")+'</div>';
 show(h);
 $app.onclick=e=>{const a=e.target.closest("[data-act]");if(!a)return;if(a.dataset.act==="sub")subject(k);else if(a.dataset.act==="again"){if(cfg.mock)startMock(k);else if(cfg.miss)startMiss(k);else{const i=s.sets.findIndex(x=>x.id===cfg.setId);runSet(k,{title:cfg.title,tag:cfg.tag,items:s.sets[i].q,setId:cfg.setId,feedback:true})}}};
}

/* ---------- mock and mistakes ---------- */
function startMock(k){
 const s=BY[k],pool=s.mockFrom?s.sets.filter(st=>s.mockFrom.includes(st.id)):s.sets.filter(st=>!st.learn),total=pool.reduce((a,st)=>a+st.q.length,0),n=Math.min(s.mock.n,total);
 let picked=[];pool.forEach(st=>{const share=Math.max(1,Math.round(n*st.q.length/total));picked=picked.concat(shuffle(st.q).slice(0,share))});
 const seen=new Set();picked=shuffle(picked).filter(q=>!seen.has(q[0])&&seen.add(q[0])).slice(0,n);
 picked=picked.map(q=>{const c=q.slice();if(q.topic)c.topic=q.topic;return c});
 runSet(k,{title:"Mock exam",tag:"Mock exam",items:picked,mock:true,feedback:false,minutes:s.mock.min});
}
function startMiss(k){
 const s=BY[k],p=prog(k),all=[];s.sets.forEach(st=>st.q.forEach(q=>{if(p.miss[q.id])all.push(q)}));
 if(!all.length){subject(k);return}
 runSet(k,{title:"Retry missed",tag:"Mistakes",items:all,miss:true,feedback:true,shuffleItems:true});
}

/* ---------- routing ---------- */
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){location.hash=g.dataset.go;subject(g.dataset.go);return}
 const rr=e.target.closest("[data-resume]");if(rr){const k=rr.dataset.resume,r=savedRun(k);history.pushState(null,"","#"+k);if(r)resumeSet(k,r);else subject(k)}});
window.addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(BY[h])subject(h);else if(!h)home()});
(()=>{const h=location.hash.slice(1);if(BY[h])subject(h);else home()})();

/* ---------- offline support ---------- */
if("serviceWorker" in navigator&&location.protocol==="https:"){window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}))}
