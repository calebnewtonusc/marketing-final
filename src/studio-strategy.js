/* Guided decisions use source-based rules; the small cases below are practice examples. */
(() => {
  const escStudio = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const nodeStudio = html => { const box = document.createElement('template'); box.innerHTML = html.trim(); return box.content.firstElementChild; };
  const pageStudio = (focus, sections = ['Quiet space between classes','Join the opening list','Sound stays out / book quickly','A booth that moves with your schedule','A student books before her next class','More room to think','Reserve your first session']) => `<div class="ss-page" aria-label="Study booth landing page">${sections.map((text, i) => `<div class="ss-band ${i === focus ? 'ss-focus' : ''}"><span>${i + 1}</span>${escStudio(text)}</div>`).join('')}</div>`;
  const storyStudio = (focus, showJobs = false) => {
    const jobs = ['Hero','Problem','Guide','Plan','Call to action','Overcomes the problem','Success'];
    return `<div class="ss-story">${['Student wants a calm dinner','One person fronts the bill','Split app offers help','Photo, assign, send','Student starts the split','Shared item corrected','Friends pay; dinner continues'].map((text, i) => `<div class="ss-frame ${i === focus ? 'ss-focus' : ''}"><b>${i + 1}</b><span>${showJobs ? `<strong>${escStudio(jobs[i])}</strong><br>` : ''}${escStudio(text)}</span></div>`).join('')}</div>`;
  };
  const campaignStudio = focus => `<div class="ss-campaign">${['CAFE publishes its own post','CAFE pays to boost that post','READER freely reposts it'].map((text, i) => `<div class="ss-event ${i === focus ? 'ss-focus' : ''}"><span>${['CAFE','CAFE + $','READER'][i]}</span><p>${escStudio(text)}</p></div>`).join('')}</div>`;
  const audienceStudio = target => `<div class="ss-network"><div class="ss-data">SAME DATA<br><b>200 email subscribers</b></div><div class="ss-people"><span class="${target === 'existing' ? 'ss-focus' : ''}">People on our list</span><span class="${target === 'similar' ? 'ss-focus' : ''}">NEW similar people</span><span class="${target === 'traits' ? 'ss-focus' : ''}">People matching traits</span></div></div>`;
  const observationsStudio = () => `<div class="ss-observations"><div><b>MAYA / organizer</b><p>Books dinner every Friday</p><p>Pays the table's bill</p><p>Sends three repayment reminders</p></div><div><b>LEO / guest</b><p>Orders one meal</p><p>Usually pays when reminded</p><p>Wants to know his exact share</p></div></div>`;
  const routeStudio = () => `<div class="ss-route"><span>Useful repair guide</span><span>Cycling community / creator</span><span>Source-specific link</span><span>Relevant visits</span><span>Authentic email signups</span></div>`;

  const choice = (id, label) => ({ id, label });
  const decision = (q, options, answer) => ({ q, options: options.map(([id,label]) => choice(id,label)), answer });
  const stage = (title, task, scene, decisions, explanation, cite) => ({ title, task, scene, decisions, explanation, cite });
  const sequence = (title, task, scene, options, answer, explanation, cite) => ({title,task,scene,options:options.map(([id,label])=>choice(id,label)),answer,explanation,cite,type:'sequence'});

  function studioStrategy(id, stages, memory, persist, complete) {
    const host = nodeStudio('<section class="studio ss-studio" data-stage="0"></section>');
    host.appendChild(nodeStudio(`<style>
      .ss-studio{width:100%;min-width:0}.ss-studio *{box-sizing:border-box}.ss-studio h3{margin:8px 0;font-size:clamp(20px,4.6vw,28px);line-height:1.2}.ss-studio .ss-task{font-size:16px;line-height:1.4;margin:10px 0}.ss-studio .ss-cite{font-size:12px;color:var(--mut,#b5b0a6);margin:10px 0}.ss-studio .ss-counter{font-size:12px;letter-spacing:.06em;color:var(--acc,#f4b24a)}.ss-scene{margin:14px 0;padding:12px;background:#171d24;border-radius:14px}.ss-band{padding:8px 10px;border:1px solid #66717e;border-radius:6px;font-size:13px;display:flex;gap:9px;margin:4px 0;min-height:34px}.ss-band span{color:#b8c2ca}.ss-focus{border-color:#f4b24a!important;background:#f4b24a18!important;box-shadow:inset 0 0 0 1px #f4b24a}.ss-frame,.ss-event{border:1px solid #596572;border-radius:8px;padding:10px;font-size:13px;min-width:0}.ss-frame{display:flex;gap:9px;align-items:flex-start}.ss-story{display:grid;grid-template-columns:1fr;gap:5px}.ss-frame b{color:#f4b24a}.ss-event p{margin:4px 0}.ss-campaign{display:grid;gap:7px}.ss-event>span{font-size:12px;color:#f4b24a}.ss-observations{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ss-observations>div{border:1px solid #596572;border-radius:8px;padding:9px;font-size:13px}.ss-observations p{margin:8px 0}.ss-observations b{font-size:12px;color:#f4b24a}.ss-data{padding:12px;background:#26323f;border-radius:8px;text-align:center;font-size:13px}.ss-data b{font-size:18px}.ss-people{display:grid;gap:6px;margin-top:10px}.ss-people span{padding:10px;border:1px solid #66717e;border-radius:7px;font-size:14px}.ss-route{display:grid;gap:5px}.ss-route>span{padding:9px;border:1px solid #66717e;border-radius:7px;font-size:14px}.ss-question{border:0;padding:0;margin:16px 0;min-width:0}.ss-question legend{font-weight:650;font-size:16px;margin-bottom:8px}.ss-options{display:grid;gap:7px}.ss-option,.ss-chip,.ss-slot{font:inherit;text-align:left;border:1px solid #596572;border-radius:8px;padding:11px 12px;color:inherit;background:#1c242d;min-height:44px;white-space:normal;line-height:1.3;font-size:15px;width:100%;overflow-wrap:anywhere}.ss-option[aria-pressed=true],.ss-chip[aria-pressed=true]{border-color:#f4b24a;background:#f4b24a18}.ss-option:focus-visible,.ss-chip:focus-visible,.ss-slot:focus-visible,.ss-check:focus-visible,.studio-next:focus-visible{outline:2px solid #f4b24a;outline-offset:3px}.ss-feedback{padding:12px;border-left:3px solid #f4b24a;background:#f4b24a12;font-size:15px;line-height:1.45;margin-top:14px}.ss-feedback strong{display:block;margin-bottom:5px}.ss-controls{display:flex;gap:10px;align-items:center;margin-top:16px;flex-wrap:wrap}.ss-check,.studio-next{font:inherit;background:#f4b24a;color:#191206;border-radius:9px;padding:12px 16px;min-height:44px;font-weight:700}.ss-check:disabled{opacity:.45;cursor:not-allowed}.ss-sequence{display:grid;gap:5px;margin:12px 0}.ss-slot{display:flex;gap:10px;align-items:center;background:#202b36}.ss-slot:disabled{opacity:1}.ss-slot em{font-size:12px;font-style:normal;color:#bbc7d3}.ss-bank{display:grid;gap:6px}.ss-chip:disabled{opacity:.38}.ss-small{font-size:13px;color:var(--mut,#b5b0a6);margin:7px 0}.ss-studio button{cursor:pointer}.ss-studio button:disabled{cursor:default}@media(min-width:700px){.ss-story{grid-template-columns:1fr 1fr}.ss-campaign{grid-template-columns:repeat(3,1fr)}.ss-people{grid-template-columns:repeat(3,1fr)}.ss-bank{grid-template-columns:1fr 1fr}}
    </style>`));
    const body = nodeStudio('<div class="ss-body"></div>');host.appendChild(body);
    const update = patch => { Object.assign(memory, patch); persist(patch); };
    const current = () => Math.max(0, Math.min(stages.length - 1, Number.isInteger(memory.step) ? memory.step : 0));
    function paint() {
      const index=current(),item=stages[index],states={...(memory.answers||{})};
      const state=states[index]||{picks:{},order:[],checked:false,correct:false};
      host.dataset.stage=String(index);body.innerHTML='';
      body.appendChild(nodeStudio(`<div class="ss-counter">${index+1} / ${stages.length} / ${escStudio(id.replaceAll('-',' '))}</div>`));
      body.appendChild(nodeStudio(`<h3>${escStudio(item.title)}</h3>`));
      body.appendChild(nodeStudio(`<p class="ss-task">${escStudio(item.task)}</p>`));
      if(item.scene)body.appendChild(nodeStudio(`<div class="ss-scene">${item.scene()}</div>`));
      const saveState=()=>{states[index]=state;update({answers:states});};
      const clearFeedback=()=>{state.checked=false;state.correct=false;saveState();};
      if(item.type==='sequence') {
        const selected=nodeStudio('<div class="ss-sequence" aria-label="Your sequence"></div>');
        for(let slot=0;slot<item.answer.length;slot++) {
          const option=item.options.find(o=>o.id===state.order[slot]);
          const button=nodeStudio(`<button class="ss-slot" type="button" ${option?'':'disabled'}><em>${slot+1}</em><span>${escStudio(option?option.label:'Choose the next piece below')}</span></button>`);
          button.onclick=()=>{state.order.splice(slot,1);clearFeedback();paint();};selected.appendChild(button);
        }
        body.appendChild(selected);body.appendChild(nodeStudio('<p class="ss-small">Choose pieces in order. Tap a placed piece to remove it. Some choices do not belong.</p>'));
        const bank=nodeStudio('<div class="ss-bank"></div>');
        // The bank order is deliberately unrelated to the requested sequence.
        const options=[...item.options].sort((a,b)=>a.label.localeCompare(b.label));
        options.forEach(option=>{
          const button=nodeStudio(`<button class="ss-chip" type="button" ${state.order.includes(option.id)||state.order.length>=item.answer.length?'disabled':''}>${escStudio(option.label)}</button>`);
          button.onclick=()=>{state.order.push(option.id);clearFeedback();paint();};bank.appendChild(button);
        });body.appendChild(bank);
      } else {
        item.decisions.forEach((question,qi)=>{
          const group=nodeStudio(`<fieldset class="ss-question"><legend>${escStudio(question.q)}</legend><div class="ss-options"></div></fieldset>`);
          const options=[...question.options].sort((a,b)=>a.label.localeCompare(b.label));
          options.forEach(option=>{
            const button=nodeStudio(`<button class="ss-option" type="button" aria-pressed="${state.picks[qi]===option.id}">${escStudio(option.label)}</button>`);
            button.onclick=()=>{state.picks[qi]=option.id;clearFeedback();paint();};group.lastElementChild.appendChild(button);
          });body.appendChild(group);
        });
      }
      const controls=nodeStudio('<div class="ss-controls"></div>');
      const check=nodeStudio('<button class="ss-check" type="button">Check my decision</button>');
      check.disabled=item.type==='sequence'?state.order.length!==item.answer.length:item.decisions.some((_,qi)=>!state.picks[qi]);
      check.onclick=()=>{state.checked=true;state.correct=item.type==='sequence'?state.order.every((value,slot)=>value===item.answer[slot]):item.decisions.every((question,qi)=>state.picks[qi]===question.answer);saveState();paint();};
      if(!state.correct)controls.appendChild(check);
      if(state.checked){
        body.appendChild(nodeStudio(`<div class="ss-feedback" role="status"><strong>${state.correct?'That works.':'Revise the decision.'}</strong>${escStudio(item.explanation)}</div>`));
        if(!state.correct)body.appendChild(nodeStudio('<p class="ss-small">Use the explanation to change your choices, then check again.</p>'));
      }
      if(state.correct){
        const next=nodeStudio(`<button class="studio-next" type="button">${index===stages.length-1?'Practice this concept':'Continue the case'}</button>`);
        next.onclick=()=>{if(index===stages.length-1){update({finished:true});complete();}else{update({step:index+1});paint();host.scrollIntoView({block:'start',behavior:'auto'});}};controls.appendChild(next);
      }
      body.appendChild(controls);body.appendChild(nodeStudio(`<p class="ss-cite">${escStudio(item.cite)} / Practice case, not an actual exam question</p>`));
    }
    paint();return host;
  }

  const funnelStages = [
    stage('Give the visitor somewhere to go','A funnel tests demand by moving curiosity toward action. A study-booth ad has earned a click. Build the next piece.',()=>`<div class="ss-route"><span>AD: Quiet space between classes</span><span>Interested student clicks Learn More</span><span>?</span></div>`,[
      decision('What should the click open?', [['page','A focused page explaining the booth and asking for signup'],['feed','The cafe\'s general social feed'],['form','A reservation form with no explanation of the booth']], 'page')
    ],'Swain\'s two pieces are an ad and a landing page. The ad creates curiosity; the page develops the promise and asks the visitor to act.','W9S18 p57-58'),
    stage('Answer the first two questions','The opening title and image are called the hero. They set expectations. CTA means call to action: ask the visitor to act while interest is fresh.',()=>pageStudio(0),[
      decision('The student asks, "What is this?" What belongs at the top?', [['hero','A booth image and Quiet space between classes'],['mission','A long statement about the founders\' educational mission'],['review','A testimonial that never identifies the product']], 'hero'),
      decision('What should follow that opening?', [['cta','A first signup invitation, CTA 1'],['story','The complete brand history'],['footer','A directory of every university room']], 'cta')
    ],'The hero establishes the promise. CTA 1 follows it. Benefits come after this first action invitation, not before the visitor understands the product.','W9S18 p58, p60-61'),
    stage('Make the middle earn its space','Benefits 1 and 2 fulfill the promise. Benefit 3 surprises. A use case lets the student imagine actually using the booth.',()=>pageStudio(2),[
      decision('Match "Why will this help?" to the right content.', [['benefit','Sound stays out; book quickly between classes'],['mission','Our founders believe in thinking'],['reserve','Pay now without seeing the booth']], 'benefit'),
      decision('What does "A booth that moves with your schedule" do after those benefits?', [['surprise','Adds an unexpected capability beyond the opening promise'],['repeat','Repeats the first signup ask without adding information'],['identity','Identifies which company made the booth']], 'surprise'),
      decision('Which item then helps the visitor picture daily life?', [['case','A student books a booth before her next class'],['stats','The founders list their fundraising history'],['nav','A list of unrelated campus links']], 'case')
    ],'Benefits fulfill expectations; the surprising third benefit breaks them. The use case helps visitors picture life with the product. Each section answers a different visitor question.','W9S18 p58'),
    stage('Connect purpose to the final ask','Near the end, a mission explains the shared reason to care. Then CTA 2 and the reservation button give the visitor a next step.',()=>pageStudio(5),[
      decision('Which section answers "Why do people like me care?"', [['mission','More room to think: the shared purpose'],['technical','A technical diagram repeating a feature'],['logo','A larger version of the logo']], 'mission'),
      decision('What closes the page?', [['cta','CTA 2 and a reservation action'],['new','A new unrelated product announcement'],['claim','A mission with no way to act']], 'cta')
    ],'The mission creates resonance and belonging. The second CTA and reservation convert the completed argument into an action.','W9S18 p58, p67-69'),
    sequence('Rebuild the page from the concept alone','Cue: Swain\'s landing-page composition. Rebuild its seven sections without consulting the finished page.',null,[['hero','Hero title and image'],['cta1','CTA 1'],['benefits','Benefits 1 and 2'],['surprise','Surprising benefit 3'],['case','Use case or testimonials'],['mission','Mission or brand story'],['cta2','CTA 2 and reservation'],['faq','FAQ as the mandatory opening section'],['history','Founder biography before identifying the product']],['hero','cta1','benefits','surprise','case','mission','cta2'],'The path is hero, first ask, benefits, surprise, use case, mission, final ask. Reconstructing the path tests more than recognizing it in a finished diagram.','W9S18 p58')
  ];

  const personaStages = [
    stage('Start with observations, not a fictional biography','A persona models real users with shared needs and behavior. Study what Maya and Leo actually do before choosing who to build for.',observationsStudio,[
      decision('Which statement is supported about Maya?', [['chase','She repeatedly spends effort chasing repayments'],['wealth','She has more disposable income than Leo'],['tech','She dislikes every existing payment app']], 'chase')
    ],'The repeated reminders support a repayment-chasing problem. Wealth and opinions about every app are not in the evidence. A useful persona begins with observed patterns.','W8S15 p17, p24, p31'),
    stage('Separate the goal from the pain','A goal is what the person wants. A pain point is what gets in the way. Similar-looking phrases should lead to a clear design problem.',observationsStudio,[
      decision('What is Maya\'s likely goal?', [['goal','Get the group\'s shares repaid without repeated reminders'],['pain','Send three reminders every dinner'],['growth','Make the app attractive to every possible diner']], 'goal'),
      decision('Which observation is the obstacle?', [['pain','Friends need repeated repayment reminders'],['goal','Maya wants to enjoy dinners'],['context','The group eats on Fridays']], 'pain')
    ],'The desired outcome is repayment without chasing. The repeated reminders are evidence of the pain. Friday dinners are useful context, but do not alone identify the problem.','W8S15 p19, p31'),
    stage('Let the persona change a product decision','Choose Maya as primary because the current problem concerns organizing and collecting. A primary persona is the main design target, not merely a name on a slide.',observationsStudio,[
      decision('Which first feature directly addresses the evidence?', [['request','A clear share request with repayment status for each guest'],['analytics','A complex investment dashboard before a bill can be split'],['social','A public restaurant-review feed with no repayment tools']], 'request'),
      decision('Leo wants to pay quickly. How should his secondary need fit?', [['fit','Offer a quick payment step without complicating Maya\'s organizing flow'],['replace','Replace Maya\'s collection flow with a guest-only product'],['ignore','Treat every secondary need as irrelevant']], 'fit')
    ],'A specific persona should change what you build. Secondary needs can be met when they do not undermine the primary user\'s experience.','W8S15 p19, p21, p29'),
    stage('Test whether another persona is genuinely different','New observation: Noor manages one monthly household rent bill, with fixed shares and a strict deadline. A second persona should represent a meaningful pattern, not just another photo.',()=>`<div class="ss-observations"><div><b>MAYA</b><p>Changing dinner bills</p><p>Different guests and amounts</p></div><div><b>NOOR</b><p>Fixed monthly rent shares</p><p>One recurring deadline</p></div></div>`,[
      decision('What makes a distinction useful?', [['behavior','The recurring fixed bill may require a different workflow from changing dinners'],['name','The names and profile photos differ'],['count','Two personas always look more professional than one']], 'behavior')
    ],'Activities, motivations, aptitudes, and skills reveal patterns. Keep personas distinct where those patterns change product needs. Do not add personas just to increase their number.','W8S15 p24-26'),
    sequence('Recover the research process','Cue: turning user research into useful personas. Choose the process in order. The bank includes attractive shortcuts that do not belong.',null,[['patterns','Identify meaningful patterns in research'],['models','Create named, memorable persona models'],['distinct','Check that the personas are distinct'],['primary','Designate primary and secondary personas'],['guess','Invent a preferred customer before research'],['everyone','Merge every need into an everyone persona']],['patterns','models','distinct','primary'],'Research patterns come first, then memorable models, a distinctness check, and primary/secondary design priorities.','W8S15 p24-29')
  ];

  const heroStages = [
    stage('Track a person who changes','Campbell\'s Hero\'s Journey has three broad stages. A customer story follows someone into a challenge and back with a changed outcome.',()=>`<div class="ss-route"><span>Leaves the familiar</span><span>Faces an unfamiliar challenge</span><span>Returns changed</span></div>`,[
      decision('Which story actually shows transformation?', [['change','A student enters a difficult bill split, learns to handle it, and returns to dinner without chasing friends'],['features','A company lists seven features beside its logo'],['happy','A group smiles with no problem or product action shown']], 'change')
    ],'Departure leaves the familiar; Initiation navigates unfamiliar challenges; Return brings the hero back transformed. A list of features is not that journey.','W10S20 p31-32'),
    stage('Assign the roles correctly','StoryBrand turns the journey into a seven-part product story. Keep the customer at the center of the change.',()=>storyStudio(0, true),[
      decision('Who is the hero here?', [['customer','The student trying to enjoy dinner and settle the bill'],['app','The payment app because it has useful technology'],['founder','The founder explaining why the company exists']], 'customer'),
      decision('What role does the app play?', [['guide','A guide helping the student overcome the bill problem'],['hero','The hero whose life is transformed'],['villain','The villain creating the unpaid bill']], 'guide')
    ],'The customer is the hero, the problem is the villain, and the brand is the guide. The product helps the customer act; it does not replace that customer as the protagonist.','W10S20 p37-38'),
    stage('Show the difficult action','A storyboard is a sequence of pictures. Swain asks for most frames where the customer acts and overcomes challenges. The audience needs proof, not just a promise.',()=>storyStudio(5, true),[
      decision('A shared appetizer makes the bill harder. Which panel earns its place?', [['solve','The student adjusts that item\'s shares and sends corrected requests'],['logo','The app logo grows larger while a narrator says effortless'],['ending','Skip straight from an untouched receipt to everyone smiling']], 'solve')
    ],'Showing the customer solve the shared-item complication proves the product helps. Action and overcoming challenges connect the plan to a credible outcome.','W10S20 p38-39, p58, p157'),
    sequence('Build the seven-part customer story','Cue: StoryBrand. Reconstruct its seven jobs. Do not insert a founder victory in place of the customer\'s change.',null,[['hero','Hero with a desire'],['problem','Has a problem'],['guide','Meets a guide'],['plan','Receives a plan'],['action','Is called to action'],['overcome','Overcomes the problem / avoids failure'],['success','Ends in success'],['funding','Founder announces a funding round'],['specs','List every technical specification']],['hero','problem','guide','plan','action','overcome','success'],'The sequence follows the customer from desire through problem, guide, plan, action, overcoming, and success. It should show both functional proof and emotional change.','W10S20 p38-39, p157'),
    stage('Repair a different story','A budgeting ad shows a worried student, introduces a planning app, and ends with the student relaxed. Something important is missing.',()=>`<div class="ss-route"><span>Student worries about overspending</span><span>Budgeting app appears</span><span>?</span><span>Student feels calm</span></div>`,[
      decision('What should fill the gap?', [['proof','Show the student following a plan and using the app to handle an actual spending decision'],['claim','Add a louder statement that the app is simple'],['founder','Show the founder celebrating the launch']], 'proof'),
      decision('Why does that repair matter?', [['synthesis','It connects proof of how the product works with the feeling of a changed life'],['length','It makes the ad longer regardless of what happens'],['brand','It makes the company the hero']], 'synthesis')
    ],'Feeling without functional proof is fluffy; functionality without human consequence is flat. Show the user doing the hard part and then experiencing a better outcome.','W10S20 p39, p157')
  ];

  const mediaStages = [
    stage('Follow one campaign, not three platforms','Owned, paid, and earned describe the relationship behind exposure. The same social platform can carry all three.',()=>campaignStudio(0),[
      decision('The cafe publishes a post on its own account. Who controls this channel?', [['brand','The cafe decides what to publish on its own account'],['reader','Every reader independently controls the cafe\'s account'],['newspaper','An independent newspaper decides the cafe\'s posts']], 'brand'),
      decision('Which category follows from that control?', [['owned','Owned'],['earned','Earned'],['paid','Paid']], 'owned')
    ],'Owned media are channels the brand directly controls. A platform does not have to be a website: the brand\'s own social account is owned media too.','W11S21 p18'),
    stage('Now the cafe buys distribution','The content stays the same. The cafe pays the platform to show it to more nearby people.',()=>campaignStudio(1),[
      decision('What changed the distribution relationship?', [['payment','The cafe purchased additional exposure'],['owner','Readers became owners of the cafe'],['independent','A journalist independently chose the story']], 'payment'),
      decision('Which category describes the purchased promotion?', [['paid','Paid'],['earned','Earned'],['owned','Owned only']], 'paid')
    ],'The original account remains owned, but the purchased promotion is paid media. Classify the particular exposure or action, rather than forcing an entire campaign into one bucket.','W11S21 p18'),
    stage('A reader shares it without payment','A reader voluntarily reposts the cafe\'s message. The cafe did not purchase or control this sharing.',()=>campaignStudio(2),[
      decision('Which category describes this new exposure?', [['earned','Earned'],['paid','Paid because the original campaign used a boost'],['owned','Owned because the cafe made the original picture']], 'earned'),
      decision('What fact decides it?', [['free','Someone else freely gave the brand attention'],['platform','Every action on a social platform is earned'],['origin','Whoever made the first image controls every later mention']], 'free')
    ],'Unpaid exposure through others is earned. Paying for an earlier ad does not make every subsequent independent share paid. The three can reinforce one another.','W11S21 p18'),
    stage('Classify the tricky creator deal','A creator agrees to post only if the cafe pays. The creator publishes on a personal account and uses their own words.',()=>`<div class="ss-route"><span>Cafe pays the creator</span><span>Creator publishes on a personal account</span><span>Followers see the cafe</span></div>`,[
      decision('How should the cafe classify the promotion?', [['paid','Paid: the cafe purchased this exposure'],['earned','Earned: the creator used a personal account'],['owned','Owned: the cafe approved the deal']], 'paid')
    ],'Payment makes this sponsored promotion paid. The creator\'s personal account and independent phrasing do not turn a purchased deal into free earned exposure.','W11S21 p18'),
    stage('Choose why to use the mix','The cafe needs a useful validation experiment, not just a large view count. Its page asks visitors to sign up.',()=>campaignStudio(-1),[
      decision('Why might it use targeted paid distribution?', [['measure','Reach a chosen audience on a small budget and measure response against targets'],['guarantee','Bought exposure guarantees that visitors want the product'],['ownership','Purchasing ads means independent reviews are controlled by the cafe']], 'measure'),
      decision('Which result best connects the channels?', [['mix','Paid promotion brings visits to the owned page; visitors freely share it as earned exposure'],['same','Calling all social traffic earned hides the difference between purchased and independent attention'],['views','Count only bought views and assume demand']], 'mix')
    ],'Swain uses paid media for precise targeting, low entry cost, and measurable feedback such as CTR and conversion. The marketing mix connects controlled channels, purchased reach, and independent sharing.','W11S21 p18-20')
  ];

  const funnelStageStages = [
    stage('Read what the person knows','Awareness runs from not knowing the problem, through knowing solutions and your product, to knowing and trusting it. Use behavior as evidence.',()=>`<div class="ss-route"><span>SEARCH: Why is my room so hot?</span><span>No visit to your fan\'s page yet</span></div>`,[
      decision('What does this search actually establish?', [['problem','The person recognizes a heat problem'],['product','The person knows and trusts your particular fan'],['most','The person only needs your checkout discount']], 'problem'),
      decision('What should an early message do?', [['attention','Earn attention with a relevant explanation or intriguing demonstration'],['close','Assume product trust and demand immediate purchase'],['renewal','Treat the person as a current subscriber']], 'attention')
    ],'A problem search supports Problem Aware, not Product Aware or Most Aware. TOFU means top of funnel and seeks attention from cold audiences.','W11S21 p33-34'),
    stage('Choose a goal and a message together','New behavior: the person has visited your fan page and is comparing it with another. Middle of funnel, MOFU, builds trust and explains why yours fits.',()=>`<div class="ss-route"><span>Reads your fan page</span><span>Compares noise and cooling performance</span><span>Has not purchased</span></div>`,[
      decision('Which goal fits this situation?', [['trust','Build trust and explain why this fan is the right choice'],['introduce','Only introduce that hot rooms exist'],['receipt','Confirm a purchase that has not happened']], 'trust'),
      decision('Which message serves that goal?', [['proof','Show a credible quiet-room demonstration and explain the relevant difference'],['vague','Post an unrelated joke with no connection to the cooling problem'],['receipt','Send the customer\'s order receipt']], 'proof')
    ],'The visitor knows the product but is still evaluating it. Educational, persuasive proof bridges the problem and your solution. Both the goal and the message must fit.','W11S21 p36'),
    stage('The person is ready for a next step','New behavior: someone knows and trusts your fan, revisits checkout, and asks whether a launch offer remains available. BOFU means bottom of funnel.',()=>`<div class="ss-route"><span>Trusts the product</span><span>Returns to checkout</span><span>Asks about the offer</span></div>`,[
      decision('Which goal now fits?', [['action','Make the next action clear and worthwhile'],['awareness','Only establish that cooling products exist'],['forget','Return to a generic entertaining post']], 'action'),
      decision('Which message matches?', [['offer','A clear launch offer, reassuring proof, and purchase action'],['definition','A long explanation of what a fan is'],['broad','An unrelated broad lifestyle story']], 'offer')
    ],'BOFU targets hot leads: Product Aware or Most Aware people. Clear offers and proof help drive a specific action; the message should match the visitor\'s readiness.','W11S21 p38'),
    stage('Do not force awareness into exclusive boxes','Swain\'s stages overlap. The chart shows which awareness levels he places at each stage. Read the overlapping sets before making the decisions.',()=>`<div class="ss-route" aria-label="Swain awareness levels by funnel stage"><span><b>TOFU / Attention</b><br>Unaware, Problem Aware, Solution Aware</span><span><b>MOFU / Trust</b><br>Problem Aware, Solution Aware, Product Aware</span><span><b>BOFU / Action</b><br>Product Aware, Most Aware</span></div>`,[
      decision('Which set belongs to TOFU?', [['top','Unaware, Problem Aware, Solution Aware'],['middle','Problem Aware, Solution Aware, Product Aware'],['bottom','Product Aware, Most Aware']], 'top'),
      decision('Which set belongs to MOFU?', [['top','Unaware, Problem Aware, Solution Aware'],['middle','Problem Aware, Solution Aware, Product Aware'],['bottom','Product Aware, Most Aware']], 'middle'),
      decision('Which set belongs to BOFU?', [['top','Unaware, Problem Aware, Solution Aware'],['middle','Problem Aware, Solution Aware, Product Aware'],['bottom','Product Aware, Most Aware']], 'bottom')
    ],'TOFU includes Unaware/Problem/Solution. MOFU includes Problem/Solution/Product. BOFU includes Product/Most. Overlap is intentional; do not equate a stage with just one awareness level.','W11S21 p34, p36, p38'),
    stage('Transfer the process to a different product','A repair-kit buyer has read the instructions, trusts the brand, and asks how to get the launch bundle. Decide without relying on a fan-related keyword.',()=>`<div class="ss-route"><span>Has read the repair instructions</span><span>Trusts the kit</span><span>Asks for the launch bundle</span></div>`,[
      decision('Which stage and goal fit?', [['bottom','BOFU: make the purchase action clear'],['top','TOFU: establish that bicycle punctures happen'],['middle','MOFU: start explaining that repair kits exist']], 'bottom'),
      decision('What should the ad provide?', [['bundle','The bundle offer, relevant reassurance, and the next action'],['joke','A broad unrelated entertainment hook only'],['survey','An introductory survey assuming no product awareness']], 'bundle')
    ],'Infer readiness from behavior, choose the goal, then choose content. This buyer needs a clear offer and action, not an introduction to the problem.','W11S21 p33, p38')
  ];

  const audienceStages = [
    stage('Keep the data fixed; change the goal','Meta audiences describe who will see an ad. You have 200 email subscribers. The first goal is to reach those same people again.',()=>audienceStudio('existing'),[
      decision('Which people should this campaign reach?', [['existing','The existing subscribers on our list'],['similar','New people resembling subscribers'],['traits','Anyone matching independently chosen interests']], 'existing'),
      decision('Which audience type fits that job?', [['custom','Custom: match people from our own interaction data'],['lookalike','Lookalike: find similar new people'],['core','Core: choose traits manually']], 'custom')
    ],'Custom uses your own data, such as email subscribers or website visitors. Retarget means showing another ad to people who already interacted. The goal here is those exact existing people.','W11S22 p23'),
    stage('Same list, different people to reach','Keep the 200-subscriber dataset. Now the goal is to find NEW people resembling a suitable customer seed. A seed is the starting group.',()=>audienceStudio('similar'),[
      decision('Which group should this second campaign reach?', [['similar','New people resembling the starting group'],['existing','Only the same people on the original list'],['random','New people selected without reference to traits or seed']], 'similar'),
      decision('Which type fits?', [['lookalike','Lookalike'],['custom','Custom retargeting alone'],['core','Core with unrelated broad traits']], 'lookalike')
    ],'A Lookalike uses a Custom seed to find new similar people. A Custom retargeting campaign and a Lookalike campaign can start with related data but serve different reach goals.','W11S22 p23-24'),
    stage('Test a separate persona hypothesis','You also want to test urban cyclists, independently of the subscriber list. Core means manually defining traits like location, interests, and behavior.',()=>audienceStudio('traits'),[
      decision('Which type directly tests that chosen set of traits?', [['core','Core audience'],['custom','Custom audience from the same subscribers'],['lookalike','Lookalike based only on the old seed']], 'core'),
      decision('Which setup is the better focused test?', [['relevant','Relevant service cities and two or three naturally overlapping cycling interests'],['global','Worldwide targeting with no relationship to service availability'],['tiny','Many restrictive traits unrelated to the actual cycling need']], 'relevant')
    ],'Core tests manually chosen persona traits and works without customer data. Swain recommends essential demographics, purposeful geography, and two or three relevant interests rather than excessive restrictions.','W11S22 p22, p44'),
    stage('Balance precision and reach','Swain suggests roughly 500,000 to 3,000,000 for this Core test. Lookalike sizes range from 1 to 10%; a smaller starting size emphasizes closer matches.',()=>`<div class="ss-route"><span>CORE: Too broad / Defined / Too specific</span><span>LOOKALIKE: closer matching at 1-2%; broader reach as size increases</span></div>`,[
      decision('A Core audience became too tiny after ten extra restrictions. What is the sensible response?', [['relax','Remove unsupported restrictions and check the Defined zone'],['restrict','Add more unrelated restrictions'],['global','Abandon relevance and target the entire world']], 'relax'),
      decision('For a suitable Lookalike seed, which plan follows Swain?', [['small','Start at 1-2% for accuracy, then broaden when pursuing more reach'],['large','Always start at 10%, regardless of the goal'],['same','A Lookalike percentage selects the exact same subscribers']], 'small')
    ],'Too broad wastes spend; too specific may not exit learning. Lookalike size is a precision/reach tradeoff. The percentage does not turn a new-person campaign into retargeting.','W11S22 p24, p42, p44'),
    stage('Choose a different goal from the same data','A campaign should seek new prospects and stop paying for ads to people who already signed up. Use the list for an exclusion, not another invitation.',()=>audienceStudio('existing'),[
      decision('What should the list do here?', [['exclude','Exclude matched subscribers from this new-prospect campaign'],['repeat','Ensure subscribers see the same signup ad repeatedly'],['erase','Discard the list because Custom only retargets']], 'exclude')
    ],'Custom data can support retargeting, exclusions, and Lookalike seeds. The correct use depends on the campaign goal, not just whether an email list exists.','W11S22 p23, p44')
  ];

  const zeroStages = [
    stage('Work within the actual constraint','Traffic means visitors. A repair kit has $0 for ads and needs relevant cyclists, not arbitrary views. Choose a distribution action that respects both limits.',routeStudio,[
      decision('Which first action fits?', [['community','Share a useful repair guide in a relevant cycling community with permission and a link'],['boost','Buy a small boost and describe it as organic traffic'],['unrelated','Post to a huge unrelated audience to maximize raw clicks']], 'community')
    ],'Zero-budget traffic can come from useful content, unpaid social, community engagement, and unpaid creator collaboration. Relevance matters; a large irrelevant audience is a weak test.','W12S24 p18-19'),
    stage('Pick the person holding the right attention','Dream 100 identifies people or communities already reaching your target customers. The best starting relationship is not automatically the largest audience.',()=>`<div class="ss-observations"><div><b>CYCLING CREATOR</b><p>20,000 engaged followers</p><p>Posts practical repairs</p></div><div><b>GENERAL CELEBRITY</b><p>Huge broad audience</p><p>No repair relevance or relationship</p></div></div>`,[
      decision('Which partner is the more useful first target?', [['micro','The relevant cycling creator'],['fame','The unrelated celebrity because follower count alone determines fit'],['any','Either is equally useful for every product']], 'micro')
    ],'Swain recommends relevant, accessible micro-influencers with 10,000 to 50,000 engaged followers over unrealistic celebrity targets. Start with who already holds your audience\'s attention.','W12S24 p20'),
    sequence('Build the relationship before the ask','The creator does not know the team yet. Reconstruct the Dream 100 process; do not jump straight to demanding distribution.',routeStudio,[['identify','Identify people holding the right audience\'s attention'],['value','Engage and add value before asking'],['ask','Ask for a relevant way to reach that audience'],['demand','Send an immediate mass demand to post the product'],['buy','Purchase promotion despite the zero-budget constraint']],['identify','value','ask'],'Identify, build the relationship, then ask. Dig your well before you are thirsty means contributing before requesting attention.','W12S24 p20'),
    stage('Make the invitation useful','You have contributed useful comments and repair tips. Now you can invite the creator into something relevant rather than only asking for a sales post.',routeStudio,[
      decision('Which invitation follows Swain\'s Trojan Horse method?', [['feature','Invite the creator to a useful repair interview you will publish'],['pitch','Demand that the creator posts a generic product pitch immediately'],['sponsor','Offer a required paid sponsorship while calling it free']], 'feature'),
      decision('How can this create traffic?', [['share','The creator may share the useful feature with their relevant audience'],['guarantee','Every invitation guarantees all followers will sign up'],['irrelevant','The content can ignore the audience because it includes a link']], 'share')
    ],'The Trojan Horse method features the creator in your own content, such as an interview. That gives a relevant reason to share. Sharing remains a possible outcome, not a guarantee.','W12S24 p20'),
    stage('Find which source actually helped','The community guide gets 80 visits and 8 authentic emails. The creator interview gets 40 visits and 12 authentic emails. Give each source its own tracked link.',()=>`<div class="ss-observations"><div><b>COMMUNITY GUIDE</b><p>80 tracked visits</p><p>8 authentic emails</p></div><div><b>CREATOR INTERVIEW</b><p>40 tracked visits</p><p>12 authentic emails</p></div></div>`,[
      decision('Which result is supported by these counts?', [['creator','The interview produced more signups from fewer visits in this test'],['guide','The guide must be better because it got more visits'],['combined','Only combined traffic matters; the source comparison is useless']], 'creator'),
      decision('Which measurement preserves that comparison?', [['links','Distinct tracked links for the community and creator, with signup counts by source'],['one','One untracked link and a total count of likes'],['views','Only each creator\'s follower count']], 'links')
    ],'Separate Bitly links or source-specific UTM tags identify where visits came from. Compare relevant visits and authentic actions; raw traffic alone does not establish which source helped.','W13S25 p13, p15')
  ];

  Object.assign(STUDIOS, {
    funnel:(c,memory,persist,complete)=>studioStrategy('funnel',funnelStages,memory,persist,complete),
    persona:(c,memory,persist,complete)=>studioStrategy('persona',personaStages,memory,persist,complete),
    hero:(c,memory,persist,complete)=>studioStrategy('hero',heroStages,memory,persist,complete),
    media:(c,memory,persist,complete)=>studioStrategy('media',mediaStages,memory,persist,complete),
    'funnel-stages':(c,memory,persist,complete)=>studioStrategy('funnel-stages',funnelStageStages,memory,persist,complete),
    audiences:(c,memory,persist,complete)=>studioStrategy('audiences',audienceStages,memory,persist,complete),
    'zero-budget':(c,memory,persist,complete)=>studioStrategy('zero-budget',zeroStages,memory,persist,complete)
  });
})();
