/* PEC 111 "Most likely" sets: the highest-yield questions from all other sets, grouped by module, placed first for last-minute study. Questions are reused word for word so their recorded audio still plays. */
(function(){const S=APP.subjects.find(s=>s.key==="pec");if(!S)return;
const find=ref=>{const [id,i]=ref.split(".");const t=S.sets.find(x=>x.id===id);return t&&t.q[+i]};
const pick=refs=>refs.map(find).filter(Boolean);
S.eval.unshift("**Short on time?** Do the three **Most likely** sets first (about 85 questions). They hold the core idea of every slide group once, plus the classroom situations most likely to appear. Then retry only the ones you got wrong.");
const add=[
{id:"top1",tag:"★ Most likely",title:"Module 1: development, theories and the readings",notes:[
"**UNICEF:** adolescence 10–19, rights-based view. **WHO:** biological stages, neonatal to adolescence. **UNESCO:** education access and workforce skills.",
"**Nature** = genes (blueprint, temperament). **Nurture** = family, school, culture. **Epigenetics** = they interact; environment switches genes on or off. Module 1 conclusion: development comes from **continuous interaction** of both.",
"**Slide stages:** prenatal (fastest growth) · infancy 0–2 · early childhood **2–6** · middle childhood 6–11 · adolescence **11–21**.",
"**Havighurst** developmental tasks: early childhood = walk, talk · middle childhood = literacy, arithmetic, peer cooperation, morality · adolescence = emotional independence, career preparation.",
"**Three domains:** biological, cognitive, socio-emotional. They are **interconnected** (bullied → grades drop).",
"**Continuous** = gradual. **Discontinuous** = leaps (Piaget). **Erikson:** psychosocial, **8 stages**; adolescence = identity vs role confusion. **Vygotsky:** sociocultural; **ZPD**, **scaffolding**, **private speech**, language is the main tool; learning leads development (Piaget: development comes first).",
"**Darling-Hammond et al. (2020):** brain is **malleable**; emotions can **block or trigger** learning; ACEs harm learning; four principles: supportive environment, productive instruction, social-emotional learning, integrated supports (**MTSS**: tier 1 all, tier 2 some, tier 3 few).",
"**Miguel case:** not 'nature only', not 'nurture only', not 'firmer discipline only'. See aggression as an **unmet need or skill gap**; teach regulation, build a warm relationship, work with home."],
q:pick(["m1a.0","m1a.3","m1a.1","pd8.11","m1a.6","m1a.8","m1a.9","pas.3","pas.4","pas.6","m1b.0","m1b.1","m1b.3","m1b.4","m1b.5","m1b.7","m1b.10","m1c.1","m1c.2","m1c.6","pd2.5","m1c.8","m1c.9","m1c.12","pd1.12","m1d.0","m1d.1","m1d.3","m1d.4","pd3.2","pd3.7"])},
{id:"top2",tag:"★ Most likely",title:"Module 2: physical growth, the brain and teaching each stage",notes:[
"**Cephalocaudal** = head downward (head control before walking). **Proximodistal** = centre outward (arm before fingers, gross before fine). **Maturation rate** = order predictable, timing varies.",
"**Gross motor:** run, jump, climb. **Fine motor:** crayons, scissors, writing.",
"**Prenatal order:** germinal (cell division, implantation) → **embryonic (organs form)** → fetal (growth, refinement).",
"**Brain:** about **80%** of adult size by age 3. **Synaptic pruning** removes unused links. **Neuroplasticity** = rewiring through practice. **Sleep** about **10 hours** for memory consolidation.",
"**Teaching:** young children = movement breaks about every 20 minutes, play, routines · middle childhood (7–11) = hands-on, structured problem-solving · adolescents (**12–18**) = abstract problems, identity; social rewards and novelty lead to risk-taking.",
"**Groggy class:** low-pressure warm-up. **Early-maturing student:** private, respectful check-ins. **Delay:** Adapt, Observe, Support → observe and refer early.",
"**Videos:** great teachers matter most (Science of Teaching). Puberty 8–13 girls, 9–15 boys, controlled by hormones."],
q:pick(["m2a.0","m2a.2","m2a.3","pd4.5","pd4.6","m2a.8","m2b.0","m2b.1","m2b.2","m2c.0","m2c.1","m2c.2","m2c.3","m2c.4","m2c.5","m2c.7","m2c.8","m2c.9","m2c.10","m2c.11","psc.7","psc.8","m2d.0","pv2.9","pas.7","pas.8"])},
{id:"top3",tag:"★ Most likely",title:"Module 3: Piaget, grit, PYD and engagement",notes:[
"**Piaget** = founder of **constructivism**; **schema** = mental representation. Order fixed, rates differ.",
"**Sensorimotor:** object permanence (and the start of symbolic function). **Preoperational:** symbols, pretend play, egocentrism, animism, no conservation. **Concrete operational:** conservation, classification, seriation, reversibility, hands-on learning. **Formal operational (about 12):** abstract, hypothetical, test hypotheses.",
"**Assimilation** = fit new into old schema (cow = doggy). **Accommodation** = change the schema. **Disequilibrium** = confusion. **Equilibration** = restoring balance.",
"**Grit** = perseverance and passion for long-term goals; often predicts success better than intelligence. Two pillars: **perseverance of effort** and **consistency of interest**. Filipino context: duty to family, spirituality, optimism.",
"**PYD** sees students as active participants (strengths first). **Deficit model** = only what they can't do.",
"**Five Cs:** Competence, Confidence, Connection, Character, Caring. (Not compliance, not control.)",
"**Engagement:** behavioural (does the work) vs emotional (feels they belong). Boost it with **choice (autonomy)**, praise of specific effort and strategy, growth mindset ('not yet'). If a capable student gives up, first check the task fits their level."],
q:pick(["m3a.1","m3a.2","m3a.3","m3a.6","m3a.5","pd6.2","m3a.7","m3a.8","pd6.3","pd6.4","m3a.9","m3a.10","m3a.11","m3a.12","m3b.0","m3b.1","m3b.3","m3b.2","m3c.0","m3c.1","m3c.2","m3c.3","m3c.4","m3c.5","m3d.0","m3d.1","m3d.3","m3d.4","m3d.5","m3d.6","pd7.6","pd7.7","m3d.7","m3d.9","m3d.10","m3d.12","m3d.11"])}
];
S.sets.unshift(...add);
})();
