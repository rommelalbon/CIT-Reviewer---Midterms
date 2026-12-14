// Builds ict-finals.html (interactive ICT finals quest, Modules 4 to 6) from the app's finals data.
const fs=require('fs'),path=require('path');const R=path.join(__dirname,'..');
global.APP={subjects:[]};
for(const f of ['data_ict.js','data_ict2.js','data_ict3.js'])eval(fs.readFileSync(path.join(R,'src',f),'utf8'));
const S=APP.subjects.find(s=>s.key==='ict');
const topics=[];for(const id of ['fx1','fx2','fx3']){const set=S.sets.find(t=>t.id===id);const mod=id==='fx1'?'M4':id==='fx2'?'M5':'M6';
 for(const q of set.q){const name=mod+' · '+q.topic;let t=topics.find(x=>x.topic===name);if(!t){t={topic:name,key:q.key,q:[]};topics.push(t)}t.q.push([q[0],q[1],q[2],q[3]])}}
const terms=S.terms.groups.filter(g=>/^Finals/.test(g[0])).flatMap(g=>g[1].map(([a,b])=>[a,b]));
const sort=[
 {title:'Type of assessment',cats:['Diagnostic','Formative','Summative','Authentic'],items:[
  ['A pre-test on the first day of a new unit to see what students already know.','Diagnostic','Given before instruction to find strengths and weaknesses.'],
  ['A quick Wayground quiz halfway through the lesson.','Formative','During learning: an impromptu quiz gives feedback while learning is ongoing.'],
  ['The end-of-term exam.','Summative','After learning: measures achievement at the end of the grading period.'],
  ['Students present a website they built, scored with a rubric.','Authentic','A performance task rated with a rubric.'],
  ['An exit question before the bell to see who understood.','Formative','A check during the learning process.']]},
 {title:'Synchronous or asynchronous?',cats:['Synchronous','Asynchronous'],items:[
  ['A live Zoom class where everyone joins at 7 pm.','Synchronous','Everyone is present at the same time.'],
  ['A recorded YouTube lecture watched whenever you like.','Asynchronous','Self-paced and time-delayed.'],
  ['A printed module answered at home.','Asynchronous','Modules are self-directed and self-paced.'],
  ['Raising a virtual hand during a Google Meet lesson.','Synchronous','Real-time interaction.'],
  ['Replying to a threaded discussion on Canvas the next day.','Asynchronous','Threaded discussions are time-delayed.'],
  ['A live chat with the teacher during class.','Synchronous','Live chat happens in real time.']]},
 {title:'ADDIE phase',cats:['Analysis','Design','Development','Implementation','Evaluation'],items:[
  ['Finding out who the learners are and what problem needs solving.','Analysis','The basis for all other phases.'],
  ['Deciding how content will be organised, presented and measured.','Design','Planning the structure and delivery.'],
  ['Making the slides, worksheets and quiz.','Development','Producing the materials.'],
  ['Teaching the lesson to the class.','Implementation','The actual delivery of instruction.'],
  ['Checking whether the lesson met its objectives.','Evaluation','Collecting and analysing data on results.']]},
 {title:'Which collaborative tool?',cats:['Kahoot','Padlet','Flipgrid','MindMeister','Google Drive apps'],items:[
  ['A game-based quiz the whole class answers on their devices.','Kahoot','A game-based classroom response system.'],
  ['Students post ideas as notes on a shared wall.','Padlet','Share and integrate ideas comfortably.'],
  ['Students record short videos to share opinions.','Flipgrid','Discussion through video.'],
  ['A group brainstorms its project as a mind map.','MindMeister','Brainstorming to plan projects.'],
  ['The class edits one slide deck at the same time.','Google Drive apps','Students can contribute simultaneously.']]},
 {title:'Digital citizenship element (ISTE)',cats:['Digital law','Health and wellness','Digital security','Digital etiquette','Digital access'],items:[
  ['A rule: phones in bags during class, no plagiarism.','Digital law','Rules and policies for using the Internet.'],
  ['Reminding students to sit properly and limit screen time.','Health and wellness','Protecting physical and psychological well-being.'],
  ['Teaching students to spot scams and avoid viruses.','Digital security','Internet safety: privacy, viruses, scams, strangers.'],
  ['Treating everyone online with respect and not cyberbullying.','Digital etiquette','Respect and avoiding inappropriate conduct.'],
  ['Helping students from poor communities get online.','Digital access','Supporting disadvantaged students.']]},
 {title:'Plagiarism or copyright infringement?',cats:['Plagiarism','Copyright infringement'],items:[
  ['Copying a paragraph into your essay without citing it.','Plagiarism','Failure to give credit: an ethical violation.'],
  ['Selling copies of a film without the owner\'s permission.','Copyright infringement','Failure to get permission: a legal violation (piracy).'],
  ['Changing a few words but keeping the source\'s sentence structure, with no credit.','Plagiarism','Listed as plagiarism in the module.'],
  ['Posting a whole published book online without the publisher\'s permission.','Copyright infringement','Using protected work without permission.'],
  ['Using someone\'s idea in your report without saying where it came from.','Plagiarism','Using ideas without giving credit.']]},
 {title:'E-portfolio type',cats:['Developmental','Showcase','Assessment'],items:[
  ['A journal of drafts and reflections showing how a student improved.','Developmental','Focuses on process and reflection.'],
  ['A polished site of a student\'s best projects for a scholarship.','Showcase','Shows skills and achievements: a product.'],
  ['A collection the teacher uses to grade what students learnt during and at the end of the term.','Assessment','Documents learning for formative and summative assessment.']]},
 {title:'Bloom\'s revised level',cats:['Remember','Understand','Apply','Analyse','Evaluate','Create'],items:[
  ['List the parts of a computer.','Remember','Simple recall.'],
  ['Summarise a story in your own words.','Understand','Explaining and summarising.'],
  ['Use a formula to solve a new problem.','Apply','Using a skill in a new situation.'],
  ['Compare and contrast land and water animals.','Analyse','Breaking into parts and relating them.'],
  ['Judge which website is more reliable using criteria.','Evaluate','Judging against criteria and standards.'],
  ['Compose a poem or design a new app.','Create','Putting elements together into something new.']]}];
const meta={badge:'PEC 112 · ICT · Finals',title:'Modules 4 to 6 Finals Quest',back:'./#ict',store:'ictf_',closure:false,
 css:':root:not([data-theme="dark"]){--c:#1d6f67;--c2:#2f9a8c;--cs:#e0efe9}@media (prefers-color-scheme:dark){:root{--c:#7fcabd;--c2:#a6dcd2;--cs:#1d3532}}'};
const data=JSON.stringify({meta,topics,terms,sort}).replace(/</g,'\\u003c');
const tpl=fs.readFileSync(path.join(R,'src','module4_template.html'),'utf8');
fs.writeFileSync(path.join(R,'ict-finals-quest.html'),tpl.replace('/*TITLE*/Module 4 Quest','ICT Finals Quest').replace('/*DATA*/null',data));
console.log('ict-finals-quest.html',topics.length,'levels',topics.reduce((a,t)=>a+t.q.length,0),'questions',terms.length,'terms',sort.length,'sort rounds');
