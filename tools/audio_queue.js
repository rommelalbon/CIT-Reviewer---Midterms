// Builds the TTS queue (priority order) and the list of clips already recorded.
// Usage: node tools/audio_queue.js [subjectKeys...]   (default: pck pec ict)
const fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..');
const APP={subjects:[]};for(const f of ['data_pck.js','data_pck2.js','data_pck3.js','data_pck4.js','data_pec.js','data_pec2.js','data_pec3.js','data_pec4.js','data_pec5.js','data_pec6.js','data_ict.js','data_ict2.js','data_ict3.js','data_expl.js'])eval(fs.readFileSync(path.join(R,'src',f),'utf8'));
const H=require(path.join(R,'src','hash.js'));
const spoken=t=>String(t).replace(/\*\*/g,'').replace(/<[^>]+>/g,'').replace(/…/g,'...').replace(/___+/g,' blank ').replace(/→/g,' leads to ').replace(/≥/g,' at least ').replace(/±/g,' plus or minus ')
 .replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/\be\.g\./g,'for example').replace(/\bi\.e\./g,'that is').replace(/\bvs\.?\b/g,'versus').replace(/·/g,', ').replace(/\s+/g,' ').trim();
const keys=process.argv.slice(2).length?process.argv.slice(2):['pck','pec','ict'];
const seen=new Set(),Q=[];const add=(raw,kind,sub)=>{const h=H.clipId(raw);if(seen.has(h))return;seen.add(h);Q.push({h,kind,sub,text:spoken(raw)})};
const phase=process.env.PHASE||'qo';
for(const k of keys){const s=APP.subjects.find(x=>x.key===k);
  s.sets.forEach(t=>t.q.forEach(q=>{ if(phase.includes('q'))add(q[0],'q',k); if(phase.includes('o'))q[1].forEach(o=>add(o,'o',k)); }));
  if(phase.includes('n'))s.sets.forEach(t=>t.notes.forEach(n=>add(n,'n',k)));
  if(phase.includes('e'))s.sets.forEach(t=>t.q.forEach(q=>add(H.explText(q),'e',k)));
}
const have=new Set(fs.readdirSync(path.join(R,'audio')).filter(f=>f.endsWith('.mp3')).map(f=>f.slice(0,-4)));
const todo=Q.filter(x=>!have.has(x.h));
fs.writeFileSync(path.join(R,'tools','queue.json'),JSON.stringify(todo));
console.log('queue',Q.length,'todo',todo.length,'chars',todo.reduce((a,b)=>a+b.text.length,0));
