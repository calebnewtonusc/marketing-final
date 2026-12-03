import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium,webkit} from 'playwright';
const repo=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const url=process.argv[2]||'file://'+repo+'/public/index.html';
const out=process.argv[3]||repo+'/.ui-proof/refined';await fs.mkdir(out,{recursive:true});
let total=0;const failures=[];
async function install(page){await page.evaluate(()=>{
 window.__bundleAnswer=(task,{wrongPart=null,onlyPart=null}={})=>{
  for(const part of task.parts){if(onlyPart&&part.id!==onlyPart)continue;const group=root.querySelector(`[data-part="${part.id}"]`),wrong=part.id===wrongPart;
   if(part.type==='choice'){const input=group.querySelector('select');input.value=String(wrong?(part.a+1)%part.o.length:part.a);input.dispatchEvent(new Event('change',{bubbles:true}));}
   if(part.type==='number'){const input=group.querySelector('input');input.value=String(part.answer+(wrong?100:0));input.dispatchEvent(new Event('input',{bubbles:true}));}
   if(part.type==='set'){const desired=wrong?[part.o.findIndex((_,i)=>!part.answers.includes(i))].filter(i=>i>=0):part.answers;const selected=desired.length?desired:part.answers.slice(1);for(const button of group.querySelectorAll('[data-set-item]')){const choose=selected.includes(+button.dataset.setItem);if((button.getAttribute('aria-pressed')==='true')!==choose)button.click();}}
   if(part.type==='order'){for(let n=0;n<part.items.length&&group.querySelector('[data-slot]');n++)group.querySelector('[data-slot]').click();const order=part.items.map((_,i)=>i);if(wrong)[order[0],order[1]]=[order[1],order[0]];for(const index of order)group.querySelector(`[data-order-item="${index}"]`).click();}
  }
 };
 window.__answerVisible=(task,correct=true)=>{
  if(task.type==='bundle'){window.__bundleAnswer(task,{wrongPart:correct?null:task.parts.find(p=>p.type!=='set'||p.o.length>p.answers.length||p.answers.length>1).id});root.querySelector('.ex-check').click();return;}
  const host=root.querySelector('.exercise-card');
  if(task.type==='choice')host.querySelector(`[data-answer="${correct?task.a:task.o.findIndex((_,i)=>i!==task.a)}"]`).click();
  else if(task.type==='tap')[...host.querySelectorAll('[data-target]')].find(x=>correct?x.dataset.target===task.answer:x.dataset.target!==task.answer).click();
  else if(task.type==='number'){host.querySelector('input').value=String(Number(task.answer)+(correct?0:100));host.querySelector('input').dispatchEvent(new Event('input',{bubbles:true}));host.querySelector('.ex-check').click();}
  else if(task.type==='match'){host.querySelectorAll('select').forEach((input,index)=>{const answer=task.pairs[+input.dataset.pair][1];input.value=!correct&&index===0?[...input.options].find(o=>o.value&&o.value!==answer).value:answer;input.dispatchEvent(new Event('change',{bubbles:true}));});host.querySelector('.ex-check').click();}
  else if(task.type==='order'){const sequence=task.items.map((_,i)=>i);if(!correct)[sequence[0],sequence[1]]=[sequence[1],sequence[0]];sequence.forEach(i=>host.querySelector(`[data-order-item="${i}"]`).click());host.querySelector('.ex-check').click();}
 };
});}
for(const[name,engine]of[['chromium',chromium],['webkit',webkit]]){
 const browser=await engine.launch({headless:true,...(name==='chromium'?{channel:'chrome'}:{})});
 try{for(const[width,height]of[[390,844],[1440,900]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});page.setDefaultTimeout(5000);page.on('pageerror',e=>failures.push(name+width+' '+e.message));
  try{await page.goto(url);await install(page);
   const result=await page.evaluate(({width})=>{
    let count=0;const errors=[],check=(condition,message)=>{count++;if(!condition)errors.push(message)};
    check(TRANSFER.length===36,'reserved bank must contain36forms');check(new Set(TRANSFER.map(t=>t.id)).size===36,'reserved IDs unique');
    const practiceIds=new Set(C.flatMap(c=>practicePool(c).map(t=>t.id)));
    check(TRANSFER.every(t=>!practiceIds.has(t.id)),'reserved case leaked into practice');
    C.forEach(c=>check(TRANSFER.filter(t=>t.concept===c.id).map(t=>t.form).sort().join('')==='ab',c.id+' needs2caseforms'));
    const exerciseParts=new Set();
    for(const task of TRANSFER){
     let result=null,details=null,callbacks=0,partials={};
     const mount=()=>{root.replaceChildren(renderExercise(task,(ok,detail)=>{result=ok;details=detail;callbacks++},()=>{}, {responses:partials,onChange:responses=>{partials=responses}}));};
     mount();root.querySelector('.ex-check').click();check(result===null&&callbacks===0,task.id+' empty case was graded');
     for(const part of task.parts){exerciseParts.add(part.type);window.__bundleAnswer(task,{onlyPart:part.id});check(Object.hasOwn(partials,part.id),task.id+'/'+part.id+' response didnotpersist immediately');
      const saved=JSON.stringify(partials[part.id]);mount();check(JSON.stringify(partials[part.id])===saved,task.id+'/'+part.id+' partial changed onrerender');
      const group=root.querySelector(`[data-part="${part.id}"]`);
      if(part.type==='choice')check(group.querySelector('select').value===String(part.a),task.id+' restoredwrong choice');
      if(part.type==='number')check(Number(group.querySelector('input').value)===part.answer,task.id+' restoredwrong number');
      if(part.type==='set')check([...group.querySelectorAll('[aria-pressed="true"]')].length===part.answers.length,task.id+' restoredwrong set');
      if(part.type==='order')check(group.querySelectorAll('[data-slot]').length===part.items.length,task.id+' restoredwrong order');
     }
     check(!root.querySelector('textarea'),task.id+' proseinput introduced');check(document.documentElement.scrollWidth<=width,task.id+' horizontaloverflow');
     root.querySelector('.ex-check').click();check(result===true&&callbacks===1,task.id+' correct case notcorrect');
     check(details?.components.length===task.parts.length,task.id+' componentsmissing');check(details?.components.every((p,i)=>p.ok&&p.id===task.parts[i].id&&p.skill===task.parts[i].skill),task.id+' stable componentIDs/skills missing');check(JSON.stringify(details?.responses)===JSON.stringify(partials),task.id+' returnedresponses mismatched');
     result=null;callbacks=0;partials={};mount();window.__bundleAnswer(task,{wrongPart:task.parts.find(p=>p.type!=='set'||p.o.length>p.answers.length||p.answers.length>1).id});root.querySelector('.ex-check').click();check(result===false&&callbacks===1,task.id+' wrongcomponent didnotfail case');check(details.components.filter(p=>!p.ok).length===1,task.id+' wrongcomponent notisolated');
    }
    const fixture={id:'qa-validity',concept:'ctr',type:'bundle',q:'Validity boundary fixture',why:'Fixture',hint:'Fixture',parts:[{id:'choice',skill:'qa-choice',type:'choice',label:'Choose',o:['A','B'],a:0},{id:'number',skill:'qa-number',type:'number',label:'Number',answer:0},{id:'set',skill:'qa-set',type:'set',label:'Select',o:['A','B','C'],answers:[0,2]},{id:'order',skill:'qa-order',type:'order',label:'Order',items:['First','Second','Third']}]};
    const valid={choice:'0',number:'0',set:[0,2],order:[0,1,2]};
    for(const patch of[{choice:'99'},{choice:'NaN'},{number:'Infinity'},{number:'abc'},{set:[0,0,2]},{set:[0,99]},{order:[0,0,1]},{order:[0,1,99]}]){let graded=false;root.replaceChildren(renderExercise(fixture,()=>{graded=true},()=>{},{responses:{...valid,...patch}}));root.querySelector('.ex-check').click();check(!graded,'invalid restored response was graded: '+JSON.stringify(patch));check(!!root.querySelector('.ex-error').textContent,'invalid restored response needs actionable feedback');}
    let zeroPassed=false;root.replaceChildren(renderExercise(fixture,ok=>zeroPassed=ok,()=>{},{responses:valid}));root.querySelector('.ex-check').click();check(zeroPassed,'legitimate zero numeric response rejected');
    check(['choice','number','set','order'].every(type=>exerciseParts.has(type)),'bundlefieldtypecoverage missing');
    return{count,errors};
   },{width});total+=result.count;failures.push(...result.errors.map(e=>name+width+' '+e));
   await page.screenshot({path:`${out}/case-${name}-${width}.png`,fullPage:false});
   console.log(name+' '+width+': all36 reservedbundles controls,partials,componentgrading tested');
  }catch(e){failures.push(name+width+' '+e.stack);}finally{await page.close();}
 }}finally{await browser.close();}
}
console.log(total+' refined assertions; '+failures.length+' failures');failures.forEach(f=>console.log('FAIL '+f));process.exitCode=failures.length?1:0;
