const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [w,n] of [[390,'m'],[1200,'d']]){const p=await b.newPage({viewport:{width:w,height:860}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(300);await p.screenshot({path:'a_'+n+'0.png'});
await p.click('[data-go="pck"]');await p.waitForTimeout(200);await p.screenshot({path:'a_'+n+'1.png'});
await p.click('[data-set="0"]');await p.waitForTimeout(150);await p.screenshot({path:'a_'+n+'2.png'});
await p.click('[data-act="go"]');await p.waitForTimeout(150);
for(let i=0;i<15;i++){await p.click('.opt >> nth=0');if(i===0)await p.screenshot({path:'a_'+n+'3.png'});await p.click('[data-act="next"]');}
await p.waitForTimeout(150);await p.screenshot({path:'a_'+n+'4.png'});
await p.click('[data-act="sub"]');await p.click('[data-act="mock"]');await p.waitForTimeout(200);await p.screenshot({path:'a_'+n+'5.png'});
const h=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);console.log(n,'hscroll',h,errs);}
await b.close()})();
