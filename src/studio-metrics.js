// W13S25 p11-16: the course measurement model and benchmarks.
// W11S22 p25, p28: set success metrics before launch. Campaigns below are hypothetical.
function metricStudio(kind, concept, memory = {}, persist, complete) {
  const isCTR = kind === 'ctr';
  const stages = [
    ['target-plan', 'Set the target before launch'],
    ['trace-action', 'Trace the action'],
    ['read-report', isCTR ? 'Read the report' : 'Count authentic signups'],
    ['build-fraction', 'Build the fraction'],
    ['calculate-rate', 'Calculate the rate'],
    ['benchmark-result', 'Read the benchmark'],
    ['choose-intervention', 'Choose the next move'],
    ['independent-campaign', 'Assess a new campaign'],
  ];
  const oldStageKeys = stages.slice(1).map(([key]) => key);
  const named = stages.findIndex(([key]) => key === memory.stageKey);
  const hasLegacyEvidence = memory.revision === 1 || (memory.answers && Object.keys(memory.answers).length > 0) || !!memory.feedback || memory.done === true;
  const legacyKey = memory.revision === 2 || !hasLegacyEvidence ? null : oldStageKeys[Number(memory.step) || 0];
  const mapped = legacyKey ? stages.findIndex(([key]) => key === legacyKey) : -1;
  const initialStep = named >= 0 ? named : mapped >= 0 ? mapped : Math.max(0, Math.min(stages.length - 1, Number(memory.step) || 0));
  // The parent archives previous studio answers before passing a changed revision here.
  let state = { ...memory, revision: 2, step: initialStep, stageKey: stages[initialStep][0], answers: memory.revision === 2 ? { ...(memory.answers || {}) } : {}, feedback: memory.revision === 2 ? memory.feedback : null, passed: memory.revision === 2 && memory.passed === true };
  const host = document.createElement('section');
  host.className = 'studio metric-studio';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const write = patch => { state = { ...state, ...patch }; persist(patch); };
  persist({ revision: 2, step: state.step, stageKey: state.stageKey, answers: state.answers, feedback: state.feedback, passed: state.passed });
  if(!document.getElementById('metric-studio-style')){
    const style=document.createElement('style');style.id='metric-studio-style';style.textContent=`.metric-studio{max-width:1000px;margin:auto;color:var(--tx,#eee);font-size:16px}.metric-studio h3{font-size:24px;margin:8px 0 12px}.metric-studio p{line-height:1.45}.metric-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:22px}.metric-report{background:#15262c;border:1px solid #ffffff28;border-radius:14px;padding:14px;overflow:auto}.metric-report table{width:100%;border-collapse:collapse;font-size:14px}.metric-report th,.metric-report td{text-align:right;padding:8px 5px;border-bottom:1px solid #ffffff22;white-space:nowrap}.metric-report th:first-child,.metric-report td:first-child{text-align:left}.metric-flow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:16px 0}.metric-flow>div{padding:12px 5px;border-radius:9px;background:#263d45;text-align:center;font-size:13px}.metric-flow>div.active{background:#f4b24a;color:#201606}.metric-flow b{display:block;font-size:23px;margin-top:5px}.metric-controls{display:grid;gap:10px}.metric-controls label{display:grid;gap:5px;font-size:15px}.metric-controls select,.metric-controls input[type=number]{font:inherit;min-height:44px;padding:9px;border-radius:8px;background:#15262c;color:#eee;border:1px solid #ffffff45;width:100%;box-sizing:border-box}.metric-options{display:grid;gap:8px}.metric-options button,.metric-submit,.studio-next,.metric-back{min-height:44px;padding:10px 14px;border-radius:9px;border:1px solid #ffffff45;background:#263d45;color:#eee;font:inherit;cursor:pointer;text-align:left}.metric-options button[aria-pressed=true]{border-color:#f4b24a;background:#f4b24a22}.metric-submit,.studio-next{background:#f4b24a;color:#201606;font-weight:700;text-align:center}.metric-footer{display:flex;gap:10px;justify-content:flex-end;margin:16px 0}.metric-footer button:disabled{opacity:.45;cursor:default}.metric-feedback{padding:12px;border-left:3px solid #f4b24a;background:#ffffff08;margin-top:12px;line-height:1.4}.metric-feedback.good{border-color:#7bd88f}.metric-small{font-size:13px;color:#b9c4c8}.metric-fraction{display:grid;gap:5px;max-width:300px;margin:12px auto;text-align:center}.metric-fraction .bar{height:2px;background:#eee}.metric-record{display:flex!important;grid-template-columns:none!important;align-items:center;gap:9px!important;padding:9px;background:#ffffff08;border-radius:8px}.metric-record input{width:20px;height:20px;flex:none}.metric-benchmark{display:grid;grid-template-columns:repeat(2,1fr);gap:7px;font-size:14px}.metric-benchmark>span{padding:9px;border-radius:8px;background:#ffffff09}.metric-studio button:focus-visible,.metric-studio input:focus-visible,.metric-studio select:focus-visible{outline:2px solid #f4b24a;outline-offset:3px}@media(max-width:700px){.metric-grid{grid-template-columns:1fr;gap:14px}.metric-studio h3{font-size:21px}.metric-report{padding:10px}.metric-flow b{font-size:19px}.metric-report th,.metric-report td{padding:7px 3px;font-size:12px}}`;
    document.head.appendChild(style);
  }
  const cleanRecords = [
    ['r1', 'aria@campus.example', 'Public signup'],
    ['r2', 'ben@campus.example', 'Public signup'],
    ['r3', 'aria@campus.example', 'Public signup'],
    ['r4', 'team@campus.example', 'Internal test'],
    ['r5', 'mila', 'Public signup'],
    ['r6', 'ben@campus.example', 'Public signup'],
    ['r7', 'qa@campus.example', 'Internal test'],
    ['r8', 'leo@', 'Public signup'],
  ];
  const columns = [['reach', 'Unique reach'], ['impressions', 'Impressions'], ['clicks', 'Ad link clicks'], ['visits', 'Page visits'], ['rows', 'Signup rows'], ['authentic', 'Authentic emails']];
  const report = fresh => {
    const rows = fresh ? (isCTR ? [['Mon', 3100, 6000, 32, 30, 11], ['Tue', 2700, 4000, 48, 46, 14]] : [['Mon', 320, 400, 12, 10, 3], ['Tue', 380, 600, 18, 15, 5]]) : (isCTR ? [['Mon', 2000, 4000, 120, 120, 12], ['Tue', 1700, 3000, 90, 90, 9], ['Wed', 1800, 3000, 90, 90, 9]] : [['Mon', 3100, 5000, 80, 80, 22], ['Tue', 3200, 5000, 60, 60, 18]]);
    return `<div class="metric-report"><strong>${fresh ? 'New campaign: reconstruct the measurement' : 'Worked campaign'}</strong><p class="metric-small">Reach counts people; impressions count displays. Ad link clicks count link activations; page visits count recorded arrivals. This practice report separates the two.</p><table><thead><tr><th>Day</th><th>Reach</th><th>Impressions</th><th>Ad link clicks</th><th>Page visits</th><th>Signup rows</th></tr></thead><tbody>${rows.map(row => `<tr>${row.map((value, i) => `<${i ? 'td' : 'th'}>${typeof value === 'number' ? value.toLocaleString() : value}</${i ? 'td' : 'th'}>`).join('')}</tr>`).join('')}</tbody></table>${!fresh && !isCTR ? '<p class="metric-small">Worked audit: 28 genuine, unique target-user emails; 4 duplicate rows; 3 invalid addresses; 5 internal test rows. A duplicate is not a second lead.</p>' : ''}${fresh && isCTR ? '<p class="metric-small">A separate audit confirmed 19 authentic emails from the page visits. All signup counts are for the same campaign.</p>' : ''}</div>`;
  };
  const funnel = active => {
    const values = isCTR ? ['10,000', '300', '30'] : ['10,000', '140', '28'];
    return `<div class="metric-flow" aria-label="Campaign funnel">${['Ad displays', 'Page arrivals', 'Authentic emails'].map((label, i) => `<div class="${active.includes(i) ? 'active' : ''}">${label}<b>${values[i]}</b></div>`).join('')}</div>`;
  };
  const tiers = () => `${isCTR ? '<div class="metric-benchmark"><span>Under 1%: Needs revision</span><span>1-1.9%: Average</span><span>2-2.9%: High</span><span>3%+: Excellent</span></div>' : '<div class="metric-benchmark"><span>0-10%: Needs revision</span><span>11-19%: Medium, promising</span><span>20%+: High, validated</span></div>'}<p class="metric-small">These are the course slide\'s printed bands. No rounding convention is supplied for fractional gaps; our cases avoid those gaps.</p>`;
  const tierOptions = () => isCTR ? [['revision', 'Needs revision'], ['average', 'Average'], ['high', 'High'], ['excellent', 'Excellent']] : [['revision', 'Needs revision'], ['medium', 'Medium, promising'], ['validated', 'High, validated']];
  const moves = [
    ['ad', 'Keep the page; test a different ad message or audience'],
    ['page', 'Keep the working ad; test the page offer or signup friction'],
    ['budget', 'Increase the budget on the same combination before changing anything'],
    ['both', 'Change the ad and page together, then compare the combined result'],
  ];
  const saveAnswers = () => {
    const answers = { ...state.answers };
    host.querySelectorAll('[data-field]').forEach(input => { answers[input.dataset.field] = input.type === 'checkbox' ? input.checked : input.value; });
    write({ answers, feedback: null, passed: false });
  };
  const select = (field, label, options) => `<label>${label}<select data-field="${field}"><option value="">Choose</option>${options.map(([value, text]) => `<option value="${escape(value)}" ${String(state.answers[field]) === String(value) ? 'selected' : ''}>${escape(text)}</option>`).join('')}</select></label>`;
  const number = (field, label) => `<label>${label}<input data-field="${field}" type="number" inputmode="decimal" step="any" value="${escape(state.answers[field] ?? '')}"></label>`;
  // All required calculations terminate exactly; allow only floating-point noise, not a different rounded answer.
  const numeric = (field, target) => String(state.answers[field] ?? '').trim() !== '' && Number.isFinite(Number(state.answers[field])) && Math.abs(Number(state.answers[field]) - target) < 0.0001;
  const message = feedback => { write({ feedback, passed: false }); paint(); };
  const grade = (components, feedback) => {
    const ok = components.every(component => component.ok);
    write({ passed: ok, feedback, __attempt: { key: `${kind}:${state.stageKey}`, ok, components } });
    paint();
  };
  const component = (skill, ok) => ({ skill: `${kind}.${skill}`, ok: !!ok });
  const completeFields = fields => fields.every(field => String(state.answers[field] ?? '').trim() !== '');
  function paint() {
    const step = state.step;
    const key = stages[step][0];
    host.dataset.stage = String(step);
    host.dataset.stageKey = key;
    host.dataset.revision = '2';
    host.dataset.topic = kind;
    let lead = '', exercise = '', left = step === 0 ? '' : report(step === 7), button = 'Check this step';
    if (step === 0) {
      lead = isCTR ? 'Before running an ad, decide what success will mean. This experiment tests whether the message earns interest. Set a CTR target and keep the page goal separate.' : 'Before sending people to a page, decide what success will mean. This course test asks whether real visitors intend to sign up, beyond merely clicking an ad.';
      left = `<div class="metric-report"><strong>Experiment brief</strong><p>${isCTR ? 'A new service wants evidence that its ad message interests the intended audience.' : 'A new service wants evidence that the people arriving on its page want to leave a genuine email.'}</p>${tiers()}</div>`;
      exercise = select('targetPlan', 'Which prelaunch plan fits this question?', isCTR ? [['ctr', 'Aim for at least 2% CTR; evaluate page signup intent separately'], ['reach', 'Aim for 10,000 impressions; treat delivery volume as sufficient interest'], ['cvr', 'Aim for 20% page CVR; use that alone to judge the ad message']] : [['cvr', 'Aim for at least 20% page CVR; evaluate the ad CTR separately'], ['reach', 'Aim for 10,000 impressions; treat delivery volume as signup intent'], ['ctr', 'Aim for at least 2% CTR; use ad curiosity alone to validate the page']]);
    } else if (step === 1) {
      lead = isCTR ? 'CTR measures interest: an ad appeared, then someone clicked. Select the two events this rate connects.' : 'CVR measures intent at the page: someone arrived, then took the requested action. Select that part of the funnel.';
      exercise = select('path', 'Which transition are we measuring?', [['ad-click', 'Ad displays to clicks'], ['visit-email', 'Page arrivals to authentic emails'], ['all-email', 'Ad displays to authentic emails']]);
      left += funnel(isCTR ? [0, 1] : [1, 2]);
    } else if (step === 2) {
      lead = isCTR ? 'Count campaign clicks across the daily report. Impressions count appearances, so one person can create more than one.' : 'First separate real leads from rows. A repeated address is one lead; internal tests and unusable addresses do not show target-user signup intent.';
      exercise = isCTR ? number('clickCount', 'Total clicks across the campaign') : `<div class="metric-controls">${[['genuine', '28 genuine, unique target-user emails'], ['duplicates', '4 duplicate copies of existing rows'], ['invalid', '3 invalid email addresses'], ['tests', '5 internal test entries']].map(([field, label]) => `<label class="metric-record"><input type="checkbox" data-field="${field}" ${state.answers[field] ? 'checked' : ''}>${label}</label>`).join('')}</div>`;
    } else if (step === 3) {
      lead = isCTR ? 'Build the rate from the events it measures. The top count is what happened; the bottom count is the opportunity for it to happen.' : 'Build the rate from authentic signups and the page arrivals who could sign up. Impressions belong to an earlier funnel step.';
      const options = isCTR ? [['clicks', 'Campaign clicks'], ['impressions', 'Campaign impressions'], ['emails', 'Authentic email signups']] : [['real', 'Authentic email signups'], ['raw', 'All signup rows'], ['visits', 'Page arrivals'], ['impressions', 'Campaign impressions']];
      exercise = `<div class="metric-fraction">${select('numerator', 'Top of fraction', options)}<div class="bar"></div>${select('denominator', 'Bottom of fraction', options)}</div>`;
      left += funnel(isCTR ? [0, 1] : [1, 2]);
    } else if (step === 4) {
      lead = 'Divide the event count by its opportunity count, then multiply by 100. This worked campaign uses the measures you selected. Enter the percentage without a percent symbol.';
      exercise = number('rate', 'Result (%)');
      left += funnel(isCTR ? [0, 1] : [1, 2]);
    } else if (step === 5) {
      lead = 'Compare the result with the success target set before launch, then use the course benchmark to classify it.';
      exercise = select('tier', 'Benchmark classification', tierOptions()) + select('targetMet', 'Did the worked result meet our target?', [['yes', 'Yes'], ['no', 'No']]);
      left += tiers();
    } else if (step === 6) {
      lead = isCTR ? 'This ad earns strong interest, but only 10% of page visitors leave a real email. That page percentage is CVR, conversion rate. Choose a controlled next test.' : 'A separate campaign has 0.6% CTR and 25% CVR. CTR is clicks as a share of ad displays. Few displays become visits, but visitors sign up. Choose a controlled next test.';
      exercise = select('move', 'What should the team test next?', moves);
      left += isCTR ? funnel([1, 2]) : '<div class="metric-flow"><div class="active">CTR<b>0.6%</b></div><div>Then</div><div class="active">CVR<b>25%</b></div></div>';
    } else {
      lead = isCTR ? 'The prelaunch question was whether the ad earns interest, with a 2% target. Use the new report to reconstruct the measurement and choose a controlled next test. No feedback until the whole chain is complete.' : 'The prelaunch question was whether the page earns authentic signup intent, with a 20% target. Reconstruct the measurement from the report and individual records. No feedback until the whole chain is complete.';
      if (!isCTR) left += `<div class="metric-report" style="margin-top:12px"><strong>Raw signup records</strong><p class="metric-small">Select one usable public-signup record per unique address. The case assumes these public signups came from the target audience.</p>${cleanRecords.map(([id, email, source]) => `<label class="metric-record"><input type="checkbox" data-field="record_${id}" ${state.answers[`record_${id}`] ? 'checked' : ''}><span><strong>${escape(email)}</strong><br><span class="metric-small">${escape(source)}</span></span></label>`).join('')}</div>`;
      exercise = select('freshMeasure', 'Measure for the experiment', [['ctr', 'CTR'], ['cvr', 'CVR'], ['reach', 'Unique reach']]) + select('freshEvent', 'Event measured', columns) + number('freshEventCount', 'Event count') + select('freshOpportunity', 'Opportunity measured', columns) + number('freshOpportunityCount', 'Opportunity count') + number('freshRate', 'Result (%)') + select('freshTier', 'Course benchmark', tierOptions()) + select('freshTarget', 'Prelaunch target met?', [['yes', 'Yes'], ['no', 'No']]) + select('freshMove', 'Controlled next test', moves);
      button = 'Check the whole campaign';
    }
    host.innerHTML = `<p class="metric-small">${isCTR ? 'CTR: interest before the page' : 'CVR: intent at the page'} / step ${step + 1} of ${stages.length}</p><h3>${stages[step][1]}</h3><p>${lead}</p><div class="metric-grid"><div>${left}</div><div class="metric-controls">${exercise}<button class="metric-submit">${button}</button>${state.feedback ? `<div class="metric-feedback ${state.passed ? 'good' : ''}" role="status">${escape(state.feedback)}</div>` : ''}</div></div><p class="metric-small">Sources: W13S25 p11-16; W11S22 p25, p28. Data are hypothetical practice cases.</p><div class="metric-footer">${step ? '<button class="metric-back">Back</button>' : ''}<button class="studio-next" ${state.passed ? '' : 'disabled'}>${step === stages.length - 1 ? 'Continue to practice' : 'Continue'}</button></div>`;
    host.querySelectorAll('[data-field]').forEach(input => {
      const update = () => { saveAnswers(); host.querySelector('.studio-next').disabled = true; };
      input.addEventListener('input', update);
      input.addEventListener('change', update);
    });
    host.querySelector('.metric-submit').onclick = () => {
      saveAnswers();
      const a = state.answers;
      if (step === 0) {
        if (!completeFields(['targetPlan'])) return message('Choose a plan before checking it.');
        return grade([component('prelaunch-target', a.targetPlan === kind)], isCTR ? 'Set the ad-interest target before launch, then keep page conversion as a separate measure. At 2%, the ad reaches the course High tier.' : 'Set the page-intent target before launch. The course validation threshold is 20% CVR; ad curiosity is a separate measure.');
      }
      if (step === 1) {
        if (!completeFields(['path'])) return message('Choose a transition before checking it.');
        return grade([component('metric-transition', a.path === (isCTR ? 'ad-click' : 'visit-email'))], isCTR ? 'CTR connects ad displays with clicks: interest before the page.' : 'CVR connects page arrivals with authentic signups: intent at the page.');
      }
      if (step === 2) {
        if (isCTR && !completeFields(['clickCount'])) return message('Enter a count before checking it.');
        return grade([component(isCTR ? 'aggregate-events' : 'authentic-signups', isCTR ? numeric('clickCount', 300) : a.genuine === true && !a.duplicates && !a.invalid && !a.tests)], isCTR ? '120 + 90 + 90 = 300 campaign clicks. Reach is people; impressions are appearances.' : 'The 28 real, unique target-user addresses count. Duplicates, invalid addresses, and internal tests do not add authentic leads.');
      }
      if (step === 3) {
        if (!completeFields(['numerator', 'denominator'])) return message('Choose both parts before checking.');
        return grade([component('event-selection', a.numerator === (isCTR ? 'clicks' : 'real')), component('denominator-selection', a.denominator === (isCTR ? 'impressions' : 'visits'))], isCTR ? 'Divide clicks by impressions, then multiply by 100. Authentic emails belong to the next step.' : 'Divide authentic emails by page arrivals, then multiply by 100. All ad displays are not the opportunity set for page signup.');
      }
      if (step === 4) {
        if (!completeFields(['rate'])) return message('Enter the percentage before checking.');
        return grade([component('percentage-calculation', numeric('rate', isCTR ? 3 : 20))], isCTR ? '300 / 10,000 = 0.03; times 100 gives 3% CTR.' : '28 / 140 = 0.20; times 100 gives 20% CVR.');
      }
      if (step === 5) {
        if (!completeFields(['tier', 'targetMet'])) return message('Classify and compare with the target before checking.');
        return grade([component('benchmark', a.tier === (isCTR ? 'excellent' : 'validated')), component('target-comparison', a.targetMet === 'yes')], isCTR ? '3% is Excellent and clears the 2% prelaunch target.' : '20% reaches the course High, validated band and meets the 20% target. This is a course test signal, not a universal business guarantee.');
      }
      if (step === 6) {
        if (!completeFields(['move'])) return message('Choose a next test before checking.');
        return grade([component('paired-metric-diagnosis', a.move === (isCTR ? 'page' : 'ad'))], isCTR ? 'The ad earns clicks while page intent is weak. Keep the working ad and isolate a page or offer change.' : 'The page converts its visitors while ad interest is weak. Keep the page and isolate a creative or audience test. Changing both obscures which change helped.');
      }
      const required = ['freshMeasure', 'freshEvent', 'freshEventCount', 'freshOpportunity', 'freshOpportunityCount', 'freshRate', 'freshTier', 'freshTarget', 'freshMove'];
      if (!completeFields(required)) return message('Complete the entire measurement chain before checking it.');
      const recordSelection = cleanRecords.filter(([id]) => a[`record_${id}`] === true).map(([id]) => id);
      const recordOK = recordSelection.length === 2 && recordSelection.filter(id => id === 'r1' || id === 'r3').length === 1 && recordSelection.filter(id => id === 'r2' || id === 'r6').length === 1;
      const parts = [
        component('independent.measure', a.freshMeasure === kind),
        component('independent.event', a.freshEvent === (isCTR ? 'clicks' : 'authentic')),
        component('independent.event-count', numeric('freshEventCount', isCTR ? 80 : 2)),
        component('independent.denominator', a.freshOpportunity === (isCTR ? 'impressions' : 'visits')),
        component('independent.denominator-count', numeric('freshOpportunityCount', isCTR ? 10000 : 25)),
        component('independent.percentage', numeric('freshRate', isCTR ? 0.8 : 8)),
        component('independent.benchmark', a.freshTier === 'revision'),
        component('independent.target', a.freshTarget === 'no'),
        component('independent.intervention', a.freshMove === (isCTR ? 'ad' : 'page')),
      ];
      if (!isCTR) parts.push(component('independent.record-cleaning', recordOK));
      const ok = parts.every(part => part.ok);
      const feedback = ok ? (isCTR ? '80 ad clicks / 10,000 impressions = 0.8%: Needs revision and below the 2% target. The page has 19 authentic leads / 76 visits = 25%, so isolate an ad or audience test.' : 'Two unique usable public signups / 25 page visits = 8%: Needs revision and below the 20% target. The ad has 30 clicks / 1,000 impressions = 3%, so isolate a page or offer test.') : 'At least one link needs checking: measure, distinct events, opportunity set, genuine records, fraction, benchmark, prelaunch target, or next test. Reconstruct the chain from the report rather than borrowing a nearby count.';
      return grade(parts, feedback);
    };
    const back = host.querySelector('.metric-back');
    if (back) back.onclick = () => { write({ step: step - 1, stageKey: stages[step - 1][0], feedback: null, passed: false }); paint(); };
    host.querySelector('.studio-next').onclick = () => {
      if (!state.passed) return;
      if (step === stages.length - 1) { write({ done: true, revision: 2, stageKey: key }); complete(); }
      else { write({ step: step + 1, stageKey: stages[step + 1][0], feedback: null, passed: false }); paint(); }
    };
  }
  paint();
  return host;
}
STUDIOS.ctr = (concept, memory, persist, complete) => metricStudio('ctr', concept, memory, persist, complete);
STUDIOS.cvr = (concept, memory, persist, complete) => metricStudio('cvr', concept, memory, persist, complete);
