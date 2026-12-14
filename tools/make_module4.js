// Builds module4.html (interactive Module 4 quest) from the app's Module 4 data.
const fs=require('fs'),path=require('path');const R=path.join(__dirname,'..');
global.APP={subjects:[]};
for(const f of ['data_pec.js','data_pec2.js','data_pec3.js','data_pec4.js','data_pec5.js','data_pec6.js'])eval(fs.readFileSync(path.join(R,'src',f),'utf8'));
const S=APP.subjects.find(s=>s.key==='pec');const m4=S.sets.find(t=>t.id==='m4');
const topics=[];for(const q of m4.q){let t=topics.find(x=>x.topic===q.topic);if(!t){t={topic:q.topic,key:q.key,q:[]};topics.push(t)}t.q.push([q[0],q[1],q[2],q[3]])}
const g=S.terms.groups.find(x=>/Module 4/.test(x[0]));
const terms=g[1].map(([a,b])=>[a,b]).concat([
 ['Goodness of fit','The match between a child\'s temperament and the classroom environment'],
 ['Psychological safety','Feeling safe to take learning risks without fear of punishment, rejection or embarrassment'],
 ['SEL 3 Signature Practices','Welcoming inclusion activity · engaging strategies · optimistic closure'],
 ['Optimistic closure','Ending a lesson with reflection on what was learnt and what\'s next. Not just a cheery ending.'],
 ['Think-pair-share','Think alone, discuss with a partner, share with the class: an engaging strategy'],
 ['SEL micro-lesson','A 3 to 5 minute lesson on a skill, taught right when it\'s needed: "Class, I noticed… and I want us to…"'],
 ['Thought coaching','Situation → meaning → emotion → behaviour. Help students find a more empowering meaning.'],
 ['Wise feedback','Quick, private feedback: high standards + confidence in the student + a specific suggestion'],
 ['SEL think-aloud','Saying out loud the thinking behind a skill, like staying focused or calming down']]);
const sort=[
 {title:'Social display rules',cats:['Minimising','Masking','Substituting'],items:[
  ['Not picked for the team, she smiles and says "It\'s fine!"','Substituting','She shows a different emotion (a smile) over disappointment.'],
  ['Teased in the group chat, he keeps a completely blank face.','Masking','A neutral face hides the real feeling.'],
  ['She tops the test but just quietly says "Okay lang".','Minimising','She softens her excitement instead of hiding it.'],
  ['He hates the gift but smiles and says thank you.','Substituting','A polite smile replaces the disappointment.'],
  ['She is furious but only frowns a little.','Minimising','The reaction is softened, not hidden.']]},
 {title:'Temperament',cats:['Easy','Difficult','Slow-to-warm'],items:[
  ['Fine with any new seating plan and usually cheerful.','Easy','Adapts easily, with a positive mood.'],
  ['Gets very upset when the class suddenly moves rooms.','Difficult','Struggles with transitions; intense reactions.'],
  ['Silent for the first two weeks, then slowly joins in.','Slow-to-warm','Quiet, with mild reactions to new people.'],
  ['Melts down whenever the routine changes.','Difficult','Irregular routines and strong negative reactions to change.'],
  ['Watches quietly before trying a new game.','Slow-to-warm','Low-key and takes time to warm up.']]},
 {title:'CASEL competencies',cats:['Self-awareness','Self-management','Social awareness','Relationship skills','Responsible decision-making'],items:[
  ['"I know I get angry fast when I lose."','Self-awareness','Recognising your own emotions and temperament.'],
  ['Counts to ten before replying to an angry message.','Self-management','Controlling the impulse to react.'],
  ['Notices a classmate has been quiet all week and checks in.','Social awareness','Empathy: reading how others feel.'],
  ['Sorts out who does what in a group project.','Relationship skills','Teamwork and handling conflict.'],
  ['Decides not to forward an embarrassing photo.','Responsible decision-making','Thinking about consequences for others.']]},
 {title:'SEL 3 Signature Practices',cats:['Welcoming inclusion','Engaging strategy','Optimistic closure'],items:[
  ['Greeting each student by name at the door.','Welcoming inclusion','Opening routines that make everyone feel seen.'],
  ['Think-pair-share in the middle of the lesson.','Engaging strategy','Used throughout the lesson to keep everyone thinking.'],
  ['The traffic light reflection at the end of class.','Optimistic closure','Red = stop, yellow = continue, green = start.'],
  ['A one-minute brain break with movement.','Engaging strategy','Brain breaks support attention and memory.'],
  ['An emotion check-in to start the day.','Welcoming inclusion','A quick check-in builds community at the start.'],
  ['One-minute accolades before the bell.','Optimistic closure','Ending with appreciation and reflection.']]},
 {title:'5 ways to integrate SEL',cats:['Psychological safety','SEL micro-lesson','Thought coaching','SEL think-aloud'],items:[
  ['"Mistakes are expected, respected, inspected and corrected."','Psychological safety','Mistake of the day makes errors safe.'],
  ['"Class, I noticed voices getting louder, and I want us to…"','SEL micro-lesson','A quick skill lesson right when it\'s needed.'],
  ['"What meaning did you choose? What\'s a more empowering one?"','Thought coaching','Changing the thought changes the feeling.'],
  ['The teacher explains out loud how she stays focused while reading.','SEL think-aloud','Showing the thinking behind a skill.'],
  ['"I don\'t know the answer, but let\'s find out together."','Psychological safety','The teacher goes first and models that it\'s okay not to know.']]}];
const data=JSON.stringify({topics,terms,sort}).replace(/</g,'\\u003c');
const tpl=fs.readFileSync(path.join(R,'src','module4_template.html'),'utf8');
fs.writeFileSync(path.join(R,'module4.html'),tpl.replace('/*TITLE*/','').replace('/*DATA*/null',data));
console.log('module4.html',topics.length,'levels',terms.length,'terms',sort.length,'sort rounds');
