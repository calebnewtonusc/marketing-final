import assert from 'node:assert/strict';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
const repo=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const url=process.argv[2]||'file://'+repo+'/public/index.html';
const browser=await chromium.launch({headless:true,channel:'chrome'});
const page=await browser.newPage({viewport:{width:390,height:844}});page.setDefaultTimeout(5000);
const errors=[];page.on('pageerror',e=>errors.push(e.message));
async function install(){await page.evaluate(()=>{window.__answer=task=>{const h=root.querySelector('.exercise-card');if(task.type==='choice')h.querySelector(`[data-answer="${task.a}"]`).click();else if(task.type==='tap')h.querySelector(`[data-target="${task.answer}"]`).click();else if(task.type==='number'){h.querySelector('input').value=task.answer;h.querySelector('.ex-check').click();}else if(task.type==='match'){h.querySelectorAll('select').forEach(s=>s.value=task.pairs[+s.dataset.pair][1]);h.querySelector('.ex-check').click();}else if(task.type==='order'){task.items.forEach((_,i)=>h.querySelector(`[data-order-item="${i}"]`).click());h.querySelector('.ex-check').click();}};});}
try{
await page.goto(url);await install();
await page.evaluate(()=>{go(()=>readLesson(C[3]));for(let i=0;i<3;i++){const h=root.querySelector('.exercise-card');if(h)window.__answer(EXERCISES.find(t=>t.id===h.dataset.exerciseId));navin.querySelector('.cta').click();}});
const saved=await page.evaluate(()=>({position:S.positions[C[3].id],text:root.textContent,title:C[3].title}));
const screen=await page.locator('#root').innerText();await page.reload();
assert.equal(await page.evaluate(()=>S.session.id), 'color');assert.equal(await page.evaluate(()=>S.positions.color),saved.position);assert.equal(await page.locator('#root').innerText(),screen,'refresh changed the current teaching screen');

assert.match(await page.locator('h2').innerText(),/Color/);
assert.equal(await page.locator('.hero-cta').count(),0,'refresh should restore the lesson directly');
await page.evaluate(()=>go(home));assert.match(await page.locator('.hero-cta').innerText(),/Color/);await page.locator('.hero-cta').click();assert.match(await page.locator('h2').innerText(),/Color/);
await install();await page.evaluate(()=>{S.positions.color=0;go(()=>readLesson(C[3]));});
for(let i=0;i<40&&!await page.locator('.flow-check').count();i++)await page.locator('.nav .cta').click();
const answeredId=await page.locator('.exercise-card').getAttribute('data-exercise-id');
await page.evaluate(()=>window.__answer(EXERCISES.find(t=>t.id===root.querySelector('.exercise-card').dataset.exerciseId)));
const afterAnswer=await page.evaluate(()=>S.positions.color);await page.reload();
assert.equal(await page.evaluate(()=>S.positions.color),afterAnswer);assert.notEqual(await page.locator('.exercise-card').count()?await page.locator('.exercise-card').getAttribute('data-exercise-id'):null,answeredId,'reload repeated a correctly answered check');
await install();
const last=await page.evaluate(()=>{const c=C.find(c=>exercisesFor(c).some(t=>t.after===BEATS[c.id].beats.length-1));if(!c)return null;const cards=[];BEATS[c.id].beats.forEach((b,i)=>{cards.push({beat:true});exercisesFor(c).filter(t=>t.after===i).forEach(t=>cards.push({task:t}));});S.positions[c.id]=cards.length-1;go(()=>readLesson(c));return{concept:c.id,task:cards.at(-1).task};});
assert(last,'the last-check resume branch needs a real curriculum case');await page.evaluate(task=>window.__answer(task),last.task);assert.equal(await page.evaluate(()=>S.session.stage),'practice');await page.reload();assert.equal(await page.evaluate(()=>S.session.stage),'practice');assert.match(await page.locator('.lesson-pace').innerText(),/PRACTICE/);
await page.evaluate(()=>go(home));
const title=await page.evaluate(()=>C[3].title);await page.getByRole('button',{name:'Mark done: '+title,exact:true}).click();assert(await page.evaluate(()=>S.completed.color===true));await page.reload();assert(await page.evaluate(()=>S.completed.color===true));
await page.evaluate(()=>{S.rounds.color={queue:[],total:6,cleared:6,attempts:7,correct:6};save();go(home);});
await page.getByRole('button',{name:'Mark not done: '+title,exact:true}).click();
assert(await page.evaluate(()=>S.completed.color===false&&!S.rounds.color&&S.roundArchive.color.at(-1).cleared===6));await page.reload();assert(await page.evaluate(()=>S.completed.color===false&&S.roundArchive.color.at(-1).cleared===6));
await page.evaluate(()=>go(()=>drillsFor(C[3])));assert(await page.evaluate(()=>S.rounds.color.queue.length>0&&S.rounds.color.cleared===0&&S.roundArchive.color.at(-1).cleared===6));
const shape=await page.evaluate(()=>EXERCISES.find(t=>t.id==='pillars-shape-feeling'));assert.equal(shape.answer,'rounded');assert.match(shape.q,/Buuba/);
assert.deepEqual(errors,[]);
const blocked=await browser.newPage({viewport:{width:390,height:844}});await blocked.addInitScript(()=>{Object.defineProperty(Storage.prototype,'getItem',{value(){throw new DOMException('Blocked','SecurityError')}});Object.defineProperty(Storage.prototype,'setItem',{value(){throw new DOMException('Blocked','SecurityError')}});});await blocked.goto(url);assert(await blocked.locator('#save-status').isVisible(),'blocked storage warning missing on first load');assert.match(await blocked.locator('#save-status').innerText(),/could not be saved/);await blocked.close();
console.log('PASS: concept4 refresh/active home CTA, completed-check skip, last-check practice resume, done/undone persistence with round archive, immediate blocked-storage warning, rounded Buuba source answer');
}finally{await page.close();await browser.close();}
