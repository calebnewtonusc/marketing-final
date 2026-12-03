// Source: W13S25 p11-16. Reports and people below are hypothetical practice data.
function metricStudio(kind, concept, memory, persist, complete) {
  const isCTR=kind==='ctr';
  let state={step:0,answers:{},feedback:null,passed:false,...memory};
  const host=document.createElement('section');host.className='studio metric-studio';
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const write=patch=>{state={...state,...patch};persist(patch);};
  const stages=isCTR?['Trace the action','Read the report','Build the fraction','Calculate the rate','Read the benchmark','Choose the next move','Run a fresh campaign']:['Trace the action','Count authentic signups','Build the fraction','Calculate the rate','Read the benchmark','Choose the next move','Run a fresh campaign'];
  if(!document.getElementById('metric-studio-style')){
    const style=document.createElement('style');style.id='metric-studio-style';style.textContent=`.metric-studio{max-width:1000px;margin:auto;color:var(--tx,#eee);font-size:16px}.metric-studio h3{font-size:24px;margin:8px 0 12px}.metric-studio p{line-height:1.45}.metric-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:22px}.metric-report{background:#15262c;border:1px solid #ffffff28;border-radius:14px;padding:14px;overflow:auto}.metric-report table{width:100%;border-collapse:collapse;font-size:14px}.metric-report th,.metric-report td{text-align:right;padding:8px 5px;border-bottom:1px solid #ffffff22;white-space:nowrap}.metric-report th:first-child,.metric-report td:first-child{text-align:left}.metric-flow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:16px 0}.metric-flow>div{padding:12px 5px;border-radius:9px;background:#263d45;text-align:center;font-size:13px}.metric-flow>div.active{background:#f4b24a;color:#201606}.metric-flow b{display:block;font-size:23px;margin-top:5px}.metric-controls{display:grid;gap:10px}.metric-controls label{display:grid;gap:5px;font-size:15px}.metric-controls select,.metric-controls input[type=number]{font:inherit;min-height:44px;padding:9px;border-radius:8px;background:#15262c;color:#eee;border:1px solid #ffffff45;width:100%;box-sizing:border-box}.metric-options{display:grid;gap:8px}.metric-options button,.metric-submit,.studio-next,.metric-back{min-height:44px;padding:10px 14px;border-radius:9px;border:1px solid #ffffff45;background:#263d45;color:#eee;font:inherit;cursor:pointer;text-align:left}.metric-options button[aria-pressed=true]{border-color:#f4b24a;background:#f4b24a22}.metric-submit,.studio-next{background:#f4b24a;color:#201606;font-weight:700;text-align:center}.metric-footer{display:flex;gap:10px;justify-content:flex-end;margin:16px 0}.metric-footer button:disabled{opacity:.45;cursor:default}.metric-feedback{padding:12px;border-left:3px solid #f4b24a;background:#ffffff08;margin-top:12px;line-height:1.4}.metric-feedback.good{border-color:#7bd88f}.metric-small{font-size:13px;color:#b9c4c8}.metric-fraction{display:grid;gap:5px;max-width:300px;margin:12px auto;text-align:center}.metric-fraction .bar{height:2px;background:#eee}.metric-record{display:flex!important;grid-template-columns:none!important;align-items:center;gap:9px!important;padding:9px;background:#ffffff08;border-radius:8px}.metric-record input{width:20px;height:20px;flex:none}.metric-benchmark{display:grid;grid-template-columns:repeat(2,1fr);gap:7px;font-size:14px}.metric-benchmark>span{padding:9px;border-radius:8px;background:#ffffff09}.metric-studio button:focus-visible,.metric-studio input:focus-visible,.metric-studio select:focus-visible{outline:2px solid #f4b24a;outline-offset:3px}@media(max-width:700px){.metric-grid{grid-template-columns:1fr;gap:14px}.metric-studio h3{font-size:21px}.metric-report{padding:10px}.metric-flow b{font-size:19px}.metric-report th,.metric-report td{padding:7px 3px;font-size:12px}}`;
    document.head.appendChild(style);
  }
  const report=(fresh=false)=>{
    const rows=isCTR?(fresh?[['Mon',6000,40,12],['Tue',4000,40,8]]:[['Mon',4000,120,12],['Tue',3000,90,9],['Wed',3000,90,9]]):(fresh?[['Mon',20000,120,39],['Tue',20000,120,38]]:[['Mon',5000,80,22],['Tue',5000,60,18]]);
    return `<div class="metric-report"><strong>${fresh?'New campaign / no worked answer':'Worked campaign'}</strong><p class="metric-small">Raw report: each impression is an ad display; a click arrives on the landing page.</p><table><thead><tr><th>Day</th><th>Impressions</th><th>Clicks / visits</th><th>${isCTR?'Real emails':'Signup rows'}</th></tr></thead><tbody>${rows.map(row=>`<tr>${row.map((v,i)=>`<${i?'td':'th'}>${typeof v==='number'?v.toLocaleString():v}</${i?'td':'th'}>`).join('')}</tr>`).join('')}</tbody></table>${!isCTR?`<p class="metric-small">Signup audit: ${fresh?'60 genuine unique emails; 8 duplicate rows; 4 invalid addresses; 5 team/test rows.':'28 genuine unique emails; 4 duplicate rows; 3 invalid addresses; 5 team/test rows.'} Only authentic target-user emails count.</p>`:''}</div>`;
  };
  const funnel=(active,fresh=false)=>{
    const values=isCTR?(fresh?['10,000','80','20']:['10,000','300','30']):(fresh?['40,000','240','60']:['10,000','140','28']);
    return `<div class="metric-flow" aria-label="Campaign funnel">${['Ad displays','Page arrivals','Authentic emails'].map((label,i)=>`<div class="${active.includes(i)?'active':''}">${label}<b>${values[i]}</b></div>`).join('')}</div>`;
  };
  const tiers=()=>isCTR?`<div class="metric-benchmark"><span>Under 1%: Needs revision</span><span>1-1.9%: Average</span><span>2-2.9%: High</span><span>3%+: Excellent</span></div>`:`<div class="metric-benchmark"><span>0-10%: Needs revision</span><span>11-19%: Medium, promising</span><span>20%+: High, validated</span></div>`;
  const saveAnswers=()=>{
    const answers={...state.answers};
    host.querySelectorAll('[data-field]').forEach(input=>{answers[input.dataset.field]=input.type==='checkbox'?input.checked:input.value;});
    write({answers,feedback:null,passed:false});
  };
  const select=(field,label,options)=>`<label>${label}<select data-field="${field}"><option value="">Choose</option>${options.map(([value,text])=>`<option value="${escape(value)}" ${String(state.answers[field])===String(value)?'selected':''}>${escape(text)}</option>`).join('')}</select></label>`;
  const number=(field,label)=>`<label>${label}<input data-field="${field}" type="number" inputmode="decimal" step="any" value="${escape(state.answers[field]??'')}" /></label>`;
  const numeric=(field,target)=>String(state.answers[field]??'').trim()!==''&&Math.abs(Number(state.answers[field])-target)<.011;
  const result=(ok,feedback)=>{write({passed:ok,feedback});paint();};
  function paint(){
    const step=Math.max(0,Math.min(6,Number(state.step)||0));
    host.dataset.stage=String(step);host.dataset.topic=kind;
    let lead='',exercise='',left=report(step===6),button='Check this step';
    if(step===0){
      lead=isCTR?'Follow what the ad did. CTR measures interest: an ad appeared, then someone clicked. Select the two events this rate connects.':'Follow what the page did. CVR measures intent: someone arrived, then took the requested action. Select that part of the funnel.';
      exercise=select('path','Which transition are we measuring?',[['ad-click','Ad displays to page arrivals'],['visit-email','Page arrivals to authentic emails'],['all-email','Ad displays to authentic emails']]);
      left+=funnel(isCTR?[0,1]:[1,2]);
    } else if(step===1){
      lead=isCTR?'Read the daily report. Count all campaign clicks across days. Impressions count appearances, so one person can create more than one.':'Not every signup row is a real lead. Select every group that should count as authentic target-user email signups.';
      if(isCTR)exercise=number('clickCount','Total clicks across the campaign');
      else exercise=`<div class="metric-controls">${[['genuine','28 genuine, unique target-user emails'],['duplicates','4 duplicate copies of existing rows'],['invalid','3 invalid email addresses'],['tests','5 team/test entries']].map(([key,label])=>`<label class="metric-record"><input type="checkbox" data-field="${key}" ${state.answers[key]?'checked':''}>${label}</label>`).join('')}</div>`;
    } else if(step===2){
      lead=isCTR?'Build the rate from the events it measures. The numerator is what happened; the denominator is the opportunity for it to happen.':'Build the rate from authentic signups and the visitors who could sign up. The ad-display count belongs to a different step.';
      const options=isCTR?[['clicks','Campaign clicks'],['impressions','Campaign impressions'],['emails','Authentic email signups']]:[['real','Authentic email signups'],['raw','All signup rows'],['visits','Page arrivals / clicks'],['impressions','Campaign impressions']];
      exercise=`<div class="metric-fraction">${select('numerator','Top of fraction',options)}<div class="bar"></div>${select('denominator','Bottom of fraction',options)}</div>`;
      left+=funnel(isCTR?[0,1]:[1,2]);
    } else if(step===3){
      lead='Now calculate it. Divide the count on top by the count below, then multiply by 100. Enter the percentage, without a percent symbol.';
      exercise=number('rate',isCTR?'CTR percentage':'CVR percentage');
      left+=funnel(isCTR?[0,1]:[1,2]);
    } else if(step===4){
      lead='A percentage needs a comparison. Use Swain\'s course benchmark to classify this worked campaign.';
      exercise=select('tier','Benchmark classification',isCTR?[['revision','Needs revision'],['average','Average'],['high','High'],['excellent','Excellent']]:[['revision','Needs revision'],['medium','Medium, promising'],['validated','High, validated']]);
      left+=tiers();
    } else if(step===5){
      lead=isCTR?'This campaign has strong ad interest, but only 10% of page visitors give a real email. That page percentage is CVR, conversion rate. Decide which step needs attention.':'Compare the steps. CTR is clicks as a share of ad displays. Here CTR is 0.6% and CVR is 25%: few displays become visits, but visitors sign up.';
      exercise=select('move','What should the team work on next?',[['ad','Ad creative, message, or targeting'],['page','Landing page or value proposition'],['ignore','Ignore the results and count more impressions']]);
      left+=isCTR?funnel([1,2]):`<div class="metric-flow"><div class="active">CTR<b>0.6%</b></div><div>Then</div><div class="active">CVR<b>25%</b></div></div>`;
    } else {
      lead='Run the whole measurement pipeline on this fresh report. Choose the counts, calculate, benchmark, and make a decision. Feedback appears after the entire pipeline is complete.';
      exercise=number('freshTop',isCTR?'Count on top: campaign clicks':'Count on top: authentic email signups')+number('freshBottom',isCTR?'Count below: campaign impressions':'Count below: page arrivals')+number('freshRate',isCTR?'CTR percentage':'CVR percentage')+select('freshTier','Swain benchmark',isCTR?[['revision','Needs revision'],['average','Average'],['high','High'],['excellent','Excellent']]:[['revision','Needs revision'],['medium','Medium, promising'],['validated','High, validated']])+select('freshMove',isCTR?'The page CVR is 25%. What needs work?':'The ad CTR is 0.6%. What needs work?',[['ad','Ad creative, message, or targeting'],['page','Landing page or value proposition'],['all','Change every part at once']]);
      button='Check the whole campaign';
    }
    host.innerHTML=`<p class="metric-small">${isCTR?'CTR: interest before the page':'CVR: intent at the page'} / step ${step+1} of 7</p><h3>${stages[step]}</h3><p>${lead}</p><div class="metric-grid"><div>${left}</div><div class="metric-controls">${exercise}<button class="metric-submit">${button}</button>${state.feedback?`<div class="metric-feedback ${state.passed?'good':''}" role="status">${escape(state.feedback)}</div>`:''}</div></div><p class="metric-small">Sources: W13S25 p11-16; campaign data here are practice examples.</p><div class="metric-footer">${step?'<button class="metric-back">Back</button>':''}<button class="studio-next" ${state.passed?'':'disabled'}>${step===6?'Continue to practice':'Continue'}</button></div>`;
    host.querySelectorAll('[data-field]').forEach(input=>{input.addEventListener('input',()=>{saveAnswers();const next=host.querySelector('.studio-next');if(next)next.disabled=true;});input.addEventListener('change',()=>{saveAnswers();const next=host.querySelector('.studio-next');if(next)next.disabled=true;});});
    host.querySelector('.metric-submit').onclick=()=>{
      saveAnswers();const a=state.answers;
      if(step===0)result(a.path===(isCTR?'ad-click':'visit-email'),isCTR?'CTR connects ad displays with clicks. That is interest in the message before the page.':'CVR connects page arrivals with authentic email signups. That is intent at the page.');
      if(step===1)result(isCTR?numeric('clickCount',300):a.genuine===true&&!a.duplicates&&!a.invalid&&!a.tests,isCTR?'120 + 90 + 90 = 300 campaign clicks. Count the same campaign across every day.':'Count the 28 real, unique target-user emails. Duplicate, invalid, and team/test rows do not establish authentic target-user intent.');
      if(step===2)result(isCTR?a.numerator==='clicks'&&a.denominator==='impressions':a.numerator==='real'&&a.denominator==='visits',isCTR?'Clicks belong on top; impressions belong below. Emails happen at the next funnel step.':'Authentic emails belong on top; page arrivals belong below. Using impressions would measure the wrong transition.');
      if(step===3)result(numeric('rate',isCTR?3:20),isCTR?'300 / 10,000 = 0.03. Multiply by 100: 3% CTR.':'28 / 140 = 0.20. Multiply by 100: 20% CVR.');
      if(step===4)result(a.tier===(isCTR?'excellent':'validated'),isCTR?'3% reaches Swain\'s Excellent tier. It signals strong interest in the ad.':'20% reaches Swain\'s High, validated tier for the course test. It is a signal of signup intent, not a universal guarantee.');
      if(step===5)result(a.move===(isCTR?'page':'ad'),isCTR?'The ad earns clicks, but the page loses intent. Work on the landing page or value proposition.':'The page converts its visitors, but the ad earns few clicks. Work on the ad creative, message, or targeting.');
      if(step===6){
        const required=['freshTop','freshBottom','freshRate','freshTier','freshMove'];
        if(required.some(key=>String(a[key]??'').trim()===''))return result(false,'Complete every part of the pipeline before checking it.');
        const ok=numeric('freshTop',isCTR?80:60)&&numeric('freshBottom',isCTR?10000:240)&&numeric('freshRate',isCTR ? 0.8 : 25)&&a.freshTier===(isCTR?'revision':'validated')&&a.freshMove==='ad';
        result(ok,ok?(isCTR?'80 clicks out of 10,000 impressions = 0.8%: Needs revision. The page CVR is strong, so improve the ad or audience.':'60 authentic emails out of 240 visits = 25%: High, validated. The 0.6% CTR points to the ad or audience as the weak step.'):'Recheck the whole chain: which real people count, which opportunity is the denominator, how the fraction becomes a percentage, then which step the paired rates diagnose.');
      }
    };
    const back=host.querySelector('.metric-back');if(back)back.onclick=()=>{write({step:step-1,feedback:null,passed:false});paint();};
    host.querySelector('.studio-next').onclick=()=>{if(!state.passed)return;if(step===6){write({step:6,done:true});complete();}else{write({step:step+1,feedback:null,passed:false});paint();}};
  }
  paint();return host;
}
STUDIOS.ctr=(concept,memory,persist,complete)=>metricStudio('ctr',concept,memory,persist,complete);
STUDIOS.cvr=(concept,memory,persist,complete)=>metricStudio('cvr',concept,memory,persist,complete);
