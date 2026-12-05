/* PEC 111 "Most likely" review path: the highest-yield questions, grouped into short topics.
   Each question carries its topic and the key idea, so the runner can teach while it tests:
   the topic shows above the question, the key idea is an optional nudge before answering,
   and it is always shown as "Remember" after answering. Questions are reused word for word
   so their recorded audio still plays. */
(function(){const S=APP.subjects.find(s=>s.key==="pec");if(!S)return;
const find=ref=>{const [id,i]=ref.split(".");const t=S.sets.find(x=>x.id===id);return t&&t.q[+i]};
const build=(id,title,chunks)=>{const q=[];chunks.forEach(([topic,key,refs])=>refs.forEach(r=>{const o=find(r);if(!o)return;const c=o.slice();c.topic=topic;c.key=key;q.push(c)}));
 return {id,tag:"★ Most likely",title,learn:true,notes:chunks.map(([t,k])=>"**"+t+":** "+k),q}};
S.eval.unshift("**Short on time?** Follow the review path at the top: the three Most likely sets, then Retry missed, then the mock exam. Each question shows its topic, offers the key idea as a nudge, and repeats it after you answer.");
const add=[
build("top1","Module 1: development, theories and the readings",[
 ["Global views of development","**UNICEF:** adolescence is **10–19**, a rights-based view. **UNESCO:** education access and workforce skills. **WHO:** biological stages from neonatal to adolescence.",["m1a.0","m1a.3","m1a.1","pd8.11"]],
 ["Nature, nurture and epigenetics","**Nature** = genes. **Nurture** = family, school, culture. **Epigenetics:** the environment switches genes on or off. Development comes from the **continuous interaction** of both.",["m1a.6","m1a.8","m1a.9","pas.6"]],
 ["The Miguel case","Not nature only, not nurture only, not discipline only. See the aggression as an **unmet need or skill gap**: teach regulation, build a warm relationship, work with the home.",["pas.3","pas.4"]],
 ["Life stages and Havighurst","**Prenatal** = fastest growth. Slides: early childhood **2–6**, adolescence **11–21**. **Havighurst:** middle childhood = literacy, arithmetic, peer cooperation; adolescence = emotional independence, career.",["m1b.0","m1b.1","m1b.3","m1b.4","m1b.5"]],
 ["The three domains","**Biological, cognitive, socio-emotional**, and they are **interconnected**: trouble in one shows up in the others.",["m1b.7","m1b.10"]],
 ["Piaget, Erikson and Vygotsky","**Piaget:** stages in leaps (**discontinuous**); egocentrism. **Erikson:** psychosocial, **8 stages**; teens = identity vs role confusion. **Vygotsky:** **ZPD**, **scaffolding**, **private speech**; learning leads development.",["m1c.1","m1c.2","m1c.6","pd2.5","m1c.8","m1c.9","pd1.12","m1c.12"]],
 ["The science of learning reading","The brain is **malleable**; emotions can **block or trigger** learning; **ACEs** harm learning. **MTSS:** tier 1 all, tier 2 some, tier 3 a few. Safety and relationships come first.",["m1d.0","m1d.1","m1d.3","m1d.4","pd3.2","pd3.7"]]]),
build("top2","Module 2: physical growth, the brain and teaching each stage",[
 ["Principles of growth","**Cephalocaudal** = head downward. **Proximodistal** = centre outward (arm before fingers, gross before fine). **Maturation rate:** the order is predictable, the timing varies.",["m2a.0","m2a.2","m2a.8","m2a.3","pas.8"]],
 ["Gross and fine motor skills","**Gross** = large muscles: run, kick, climb. **Fine** = small muscles: crayons, buttons, writing.",["pd4.5","pd4.6"]],
 ["Prenatal stages","**Germinal** (cell division, implantation) → **embryonic** (organs form) → **fetal** (growth and refinement).",["m2b.0","m2b.1","m2b.2"]],
 ["The brain and sleep","About **80%** of adult size by age 3. **Synaptic pruning** removes unused links; **neuroplasticity** rewires through practice. Sleep (about **10 hours**) consolidates memory.",["m2c.0","m2c.1","m2c.2","m2c.3","m2c.4"]],
 ["Teaching each stage","Young children: **movement breaks** and play. Middle childhood: **hands-on**, structured problems. Adolescents (**12–18**): abstract problems; social rewards and novelty lead to **risk-taking**. Groggy class: low-pressure warm-up. Early maturer: private check-in.",["m2c.5","m2c.7","m2c.8","m2c.9","m2c.10","psc.7","psc.8"]],
 ["Delays, videos and your reflection","**Adapt, Observe, Support:** observe and **refer early**. Science of Teaching video: **great teachers** matter most. Puberty begins **8–13** for girls, **9–15** for boys.",["m2c.11","m2d.0","pv2.9","pas.7"]]]),
build("top3","Module 3: Piaget, grit, PYD and engagement",[
 ["Piaget's basics","Founder of **constructivism**. **Schema** = a mental representation. The stages come in a **fixed order**; children move through them at different rates.",["m3a.1","m3a.2","m3a.12"]],
 ["Sensorimotor and preoperational","**Sensorimotor:** object permanence, the start of symbolic function. **Preoperational:** pretend play, **egocentrism**, no conservation yet.",["m3a.3","m3a.6","m3a.5","pd6.2"]],
 ["Concrete operational","Logical thinking about real things: **conservation**, **classification**, **seriation**, **reversibility**. Teach with hands-on materials.",["m3a.7","m3a.8","pd6.3","pd6.4","m3a.9"]],
 ["Formal operational","From about **12**: abstract and hypothetical thinking; forming and testing hypotheses.",["m3a.10","m3a.11"]],
 ["How schemas change","**Assimilation** = fit new into an old schema. **Accommodation** = change the schema. **Disequilibrium** = the confusion. **Equilibration** = balance restored.",["m3b.0","m3b.1","m3b.3","m3b.2"]],
 ["Grit","Perseverance and passion for long-term goals; often predicts success **better than intelligence**. Pillars: **perseverance of effort** and **consistency of interest**. Filipino context: **duty to family**.",["m3c.0","m3c.1","m3c.2","m3c.3","m3c.4","m3c.5"]],
 ["PYD and the Five Cs","**PYD** sees students as active participants, strengths first (the **deficit model** sees only weaknesses). **Five Cs:** Competence, Confidence, Connection, Character, Caring.",["m3d.0","m3d.1","m3d.3","m3d.4","m3d.5","m3d.6","pd7.6","pd7.7"]],
 ["Engagement and growth mindset","**Behavioural** = does the work; **emotional** = feels they belong. Boost it with **choice**, praise for **specific effort and strategy**, and 'not yet'. A capable student giving up? First check the task fits.",["m3d.7","m3d.9","m3d.10","m3d.12","m3d.11"]]])
];
S.sets.unshift(...add);
})();
