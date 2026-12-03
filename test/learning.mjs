import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium,webkit} from 'playwright';
const repo=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const url=process.argv[2]||'file://'+repo+'/public/index.html';
const output=process.argv[3]||repo+'/.ui-proof/learning';await fs.mkdir(output,{recursive:true});
let checks=0;const failures=[];
for(const [name,engine]of[['chromium',chromium],['webkit',webkit]]){
 const browser=await engine.launch({headless:true,...(name==='chromium'?{channel:'chrome'}:{})});
 try{for(const [width,height]of[[390,844],[1440,900]]){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
 page.on('pageerror',e=>failures.push(name+width+' '+e.message));page.on('console',m=>{if(m.type()==='error')failures.push(name+width+' console '+m.text())});
 try{await page.goto(url);
 const result=await page.evaluate(({width})=>{
  let count=0;const failures=[];const check=(condition,message)=>{count++;if(!condition)failures.push(message)};
  window.__exerciseAnswer=(task,correct=true)=>{
   const host=document.querySelector('.exercise-card');if(!host)throw new Error('No exercise '+task.id);
   if(task.type==='choice'){host.querySelector(`[data-answer="${correct?task.a:task.o.findIndex((_,i)=>i!==task.a)}"]`).click();}
   else if(task.type==='tap'){const buttons=[...host.querySelectorAll('[data-target]')];buttons.find(b=>correct?b.dataset.target===task.answer:b.dataset.target!==task.answer).click();}
   else if(task.type==='match'){const fields=[...host.querySelectorAll('select')];fields.forEach((f,i)=>{const right=task.pairs[+f.dataset.pair][1];f.value=!correct&&i===0?[...f.options].find(o=>o.value&&o.value!==right).value:right;f.dispatchEvent(new Event('change',{bubbles:true}));});host.querySelector('.ex-check').click();}
   else if(task.type==='order'){const order=task.items.map((_,i)=>i);if(!correct)[order[0],order[1]]=[order[1],order[0]];order.forEach(i=>host.querySelector(`[data-order-item="${i}"]`).click());host.querySelector('.ex-check').click();}
   else if(task.type==='number'){const input=host.querySelector('input');input.value=String(Number(task.answer)+(correct?0:100));input.dispatchEvent(new Event('input',{bubbles:true}));host.querySelector('.ex-check').click();}
  };
  check(C.length===18,'exactly18 concepts');check(EXERCISES.length>=73,'complete73taskbank');check(new Set(EXERCISES.map(t=>t.id)).size===EXERCISES.length,'unique taskids');
  for(const c of C){const ts=exercisesFor(c),beats=BEATS[c.id].beats;check(ts.length>=2,c.id+' needs multiple retrievals');check(ts.filter(t=>Number.isInteger(t.after)&&t.after<beats.length-1).length>=2,c.id+' needs2interleaved checks');check(ts.every(t=>t.after>=0&&t.after<beats.length),c.id+' taskplacement beyond lesson');}
  for(const task of EXERCISES){
   for(const correct of[false,true]){let result=null,callbacks=0;root.replaceChildren(renderExercise(task,ok=>{result=ok;callbacks++}));
    if(['match','order','number'].includes(task.type)){root.querySelector('.ex-check').click();check(result===null,task.id+' empty answer graded');check(!!root.querySelector('.ex-error').textContent,task.id+' empty answer lacks guidance');}
    window.__exerciseAnswer(task,correct);check(result===correct,task.id+' wrong assessment '+correct);check(callbacks===1,task.id+' duplicatecallback');check([...root.querySelectorAll('button,input,select')].every(x=>x.disabled),task.id+' fields unlocked after answer');check(document.documentElement.scrollWidth<=width,task.id+' horizontaloverflow');check(!root.querySelector('textarea'),task.id+' writing detour');
   }
   let hinted=0;root.replaceChildren(renderExercise(task,()=>{},()=>hinted++));const help=[...root.querySelectorAll('.ex-help')].find(b=>b.textContent.startsWith('Help:'));help.click();help.click();check(hinted===1&&!!root.querySelector('.ex-hint')?.textContent,task.id+' hint notrecorded exactlyonce');
  }
  const flows=[];
  for(const c of C){
   S.positions[c.id]=0;delete S.rounds[c.id];delete S.completed[c.id];learn(c);let steps=0,inline=0,wrongTested=false,originalLab=null;const states=new Set();
   while(S.session?.stage==='learn'&&steps++<150){
    check(!root.querySelector('textarea'),c.id+' textarea inlearn');check(document.documentElement.scrollWidth<=width,c.id+' learn overflow');
    const taskNode=root.querySelector('.flow-check .exercise-card');
    if(taskNode){const task=EXERCISES.find(t=>t.id===taskNode.dataset.exerciseId);inline++;
     if(!wrongTested){const position=S.positions[c.id];window.__exerciseAnswer(task,false);check(S.positions[c.id]===position,c.id+' wronganswer advanced');check(navin.querySelector('.cta')?.textContent==='Try again',c.id+' wronganswer cancontinue');navin.querySelector('.cta').click();wrongTested=true;}
     window.__exerciseAnswer(task,true);
    }else{const lab=root.querySelector('.guided-lab');if(lab){if(originalLab)check(lab===originalLab,c.id+' recreated diagram eachbeat');originalLab=lab;states.add(lab.querySelector('.vscene')?.innerHTML);}}
    const next=navin.querySelector('.cta');if(!next)throw new Error(c.id+' noNext atstep'+steps);next.click();
   }
   check(S.session?.stage==='practice',c.id+' neverreachedpractice');check(inline>=2,c.id+' nointerleavedchecks');check(states.size>1,c.id+' guidedpicture neverchanged');
   const pool=practicePool(c),run=S.rounds[c.id];check(run.total===pool.length*2,c.id+' nottwocorrectperskill');check(pool.every(t=>run.queue.filter(id=>id===t.id).length===2),c.id+' initialqueue nottwopertask');
   const first=run.queue[0];const firstTask=pool.find(t=>t.id===first);window.__exerciseAnswer(exerciseVariant(firstTask,run.attempts),false);check(run.queue.filter(id=>id===first).length===2&&run.cleared===0,c.id+' wronganswer clearedskill');navin.querySelector('.cta').click();
   const hintedId=run.queue[0],hintedTask=pool.find(t=>t.id===hintedId),cleared=run.cleared;[...root.querySelectorAll('.ex-help')].find(b=>b.textContent.startsWith('Help:')).click();window.__exerciseAnswer(exerciseVariant(hintedTask,run.attempts),true);check(run.cleared===cleared&&run.queue.includes(hintedId),c.id+' hintedanswer clearedskill');navin.querySelector('.cta').click();
   let attempts=0;while(run.queue.length&&attempts++<300){const task=pool.find(t=>t.id===run.queue[0]);window.__exerciseAnswer(exerciseVariant(task,run.attempts),true);if(run.queue.length)navin.querySelector('.cta').click();}
   check(run.queue.length===0&&run.cleared===run.total,c.id+' practiceround neverfinished');check(S.completed[c.id]===true,c.id+' completion missingbeforeFinish');flows.push({id:c.id,steps,inline,practice:run.total});
   navin.querySelector('.cta')?.click();
  }
  go(mixedStart);navin.querySelector('.cta').click();check(S.mixed.total===36,'mixedtest shouldsample2perconcept');const pool=allTasks();let mixed=0;while(S.mixed.queue.length&&mixed++<50){const task=pool.find(t=>t.id===S.mixed.queue[0]);window.__exerciseAnswer(exerciseVariant(task,S.mixed.answers.length),true);navin.querySelector('.cta').click();}check(S.mixed.answers.length===36,'mixednotfinished');check(!root.querySelector('textarea'),'mixedwritingdetour');check(root.textContent.includes('36/36'),'mixedautomaticresult wrong');
  return{count,failures,flows};
 },{width});checks+=result.count;failures.push(...result.failures.map(f=>name+width+' '+f));
 await page.evaluate(()=>{S.positions.pillars=0;go(()=>learn(C[0]));});
 await page.screenshot({path:`${output}/pillars-walk-${name}-${width}.png`});
 for(let step=0;step<30&&!await page.locator('.flow-check').count();step++) await page.locator('.nav .cta').click();
 await page.screenshot({path:`${output}/pillars-check-${name}-${width}.png`});
 // A reload resumes the exact partially completed exercise round and its assisted state.
 await page.evaluate(()=>{delete S.rounds.ctr;S.completed.ctr=false;drillsFor(C.find(c=>c.id==='ctr'));[...root.querySelectorAll('.ex-help')].find(b=>b.textContent.startsWith('Help:')).click();});
 const wasAssisted=await page.evaluate(()=>S.rounds.ctr.assisted===true);checks++;if(!wasAssisted)failures.push(name+width+' hint didnotmarkroundassisted');
 const before=await page.evaluate(()=>JSON.stringify(S.rounds.ctr));await page.reload();await page.locator('.hero-cta').click();const after=await page.evaluate(()=>JSON.stringify(S.rounds.ctr));checks++;if(before!==after)failures.push(name+width+' reload changed practicequeue');
 await page.screenshot({path:`${output}/practice-${name}-${width}.png`});
 console.log(name+' '+width+': '+result.flows.length+' complete0towritingfreepracticeflows; '+result.count+' assertions');
 }catch(e){failures.push(name+width+' '+e.stack);}finally{await page.close();}
 }}finally{await browser.close();}
}
console.log(checks+' learning assertions; '+failures.length+' failures');failures.forEach(f=>console.log('FAIL '+f));process.exitCode=failures.length?1:0;
