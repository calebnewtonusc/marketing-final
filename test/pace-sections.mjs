import assert from 'node:assert/strict';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium,webkit} from 'playwright';
const repo=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');let checks=0;
for(const[name,engine]of[['chromium',chromium],['webkit',webkit]]){
 const b=await engine.launch({headless:true,...(name==='chromium'?{channel:'chrome'}:{})});
 try{
 const p=await b.newPage({viewport:{width:390,height:844}});const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route('https://fonts.googleapis.com/**',r=>r.abort());
 await p.addInitScript(()=>{window.__paceNow=Date.parse('2026-12-02T21:25:00-08:00');Date.now=()=>window.__paceNow;});
 await p.goto('file://'+repo+'/public/index.html',{waitUntil:'domcontentloaded'});
 for(const[id,time,text]of[['funnel','21:25','3m left · target 9:28'],['persona','21:34','3m left · target 9:37'],['hero','21:37','10m left · target 9:47'],['cvr','22:41','9m left · target 10:50'],['pillars','22:50','3m left · target 10:53'],['contrast-affinity','22:53','2m left · target 10:55']]){
 await p.evaluate(({id,time})=>{window.__paceNow=Date.parse(`2026-12-02T${time}:00-08:00`);go(()=>conceptPage(C.find(c=>c.id===id)));},{id,time});
 await p.waitForFunction(text=>document.querySelector('.pace-time')?.textContent===text,text);
 assert.match(await p.locator('.pace-current').innerText(),new RegExp(id==='cvr'?'CVR':id==='hero'?"Hero":id==='funnel'?'Funnel':id==='persona'?'persona':id==='pillars'?'Visual':'Contrast','i'));
 const box=await p.locator('.pace').boundingBox(),nav=await p.locator('#nav').boundingBox();assert(box.y+box.height<=nav.y);checks+=3;
 }
 await p.evaluate(()=>{window.__paceNow=Date.parse('2026-12-02T21:34:00-08:00');go(()=>conceptPage(C[7]));});await p.waitForFunction(()=>document.querySelector('.pace-time').textContent.includes('past target'));assert.match(await p.locator('.pace-expected').innerText(),/Scheduled now: 9. Target persona/);checks++;
 await p.evaluate(()=>go(home));await p.waitForFunction(()=>document.querySelectorAll('.pace-chip-target').length===18);assert(!/On pace/.test(await p.locator('.pace').innerText()));checks++;
 await p.evaluate(()=>{window.__paceNow=Date.parse('2026-12-03T00:00:00-08:00');go(home);});await p.waitForFunction(()=>document.querySelector('.pace-current').textContent==='Planned session ended');checks++;
 assert.deepEqual(errors,[]);checks++;await p.close();console.log(name+' per-section targets, boundaries, SPA changes and nav clearance pass');
 }finally{await b.close();}
}
console.log(checks+' pacing checks passed');
