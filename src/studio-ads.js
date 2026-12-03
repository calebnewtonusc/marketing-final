// Practice brands and product claims below are fictional teaching examples.
(function () {
  const E = (value) => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const names = {page:"Page name",primary:"Primary text",image:"Image",headline:"Headline",description:"Description",cta:"Call to action"};
  const definitions = {
    page:"The page name identifies who is speaking. It anchors the message to a brand rather than explaining the offer.",
    primary:"Primary text is above the image. It adds context after the image and headline have earned attention.",
    image:"The image is the first attention point. Show the product changing a situation the intended customer recognizes.",
    headline:"The headline is the short line below the image. It turns the visual into a clear promise the viewer can understand quickly.",
    description:"The description adds supporting detail below the headline. It supports the promise rather than carrying the entire explanation.",
    cta:"The call to action asks for a concrete next step. A visitor should know what happens after clicking."
  };
  function style() {
    if (document.getElementById("ads-studio-style")) return;
    const sheet=document.createElement("style");sheet.id="ads-studio-style";
    sheet.textContent=`.ads-studio{max-width:820px;margin:auto;display:grid;gap:16px}.ads-studio h3{font-size:24px;margin:0}.ads-studio p{font-size:16px;line-height:1.45;margin:0}.ads-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px;align-items:start}.ads-card{max-width:420px;margin:auto;background:#f7f8fa;color:#16212b;border-radius:14px;overflow:hidden;border:1px solid #bbc5cc}.ads-region{padding:10px 14px;position:relative;border:3px solid transparent;min-height:44px;font-size:14px;line-height:1.35}.ads-region.focus{border-color:#f4b24a;background:#fff2cf}.ads-region[data-part]{cursor:pointer}.ads-region[data-part]:focus-visible{outline:3px solid #3c7cb7;outline-offset:-3px}.ads-page{font-weight:750;display:flex;align-items:center;gap:8px}.ads-logo{display:inline-grid;place-items:center;background:#236757;color:white;border-radius:50%;width:30px;height:30px;font-size:13px}.ads-region svg{width:100%;display:block;max-height:210px}.ads-image{padding:0;background:#dce8df}.ads-bottom{display:grid;grid-template-columns:1fr auto;gap:4px;padding:9px 12px;background:#e7edf0}.ads-bottom .ads-region{padding:6px;min-height:36px}.ads-headline{font-weight:800}.ads-cta{display:grid;place-items:center;grid-column:2;grid-row:1 / span 2;font-weight:700;background:#d1dbe0;border-radius:7px}.ads-muted{font-size:12px;color:#5c6b76}.ads-work{display:grid;gap:12px}.ads-choices{display:grid;gap:8px}.ads-choice,.ads-studio .studio-next,.ads-reset{padding:12px 14px;min-height:44px;text-align:left;border:1px solid #82786b;border-radius:10px;background:#27231f;color:#f1ece4;font:inherit;cursor:pointer}.ads-choice.selected{border-color:#f4b24a;background:#3b3021}.ads-choice.correct{border-color:#7bd88f}.ads-choice.wrong{border-color:#ff7a66}.ads-feedback{padding:12px 14px;border-left:3px solid #f4b24a;background:#1b211e;min-height:44px}.ads-feedback.bad{border-color:#ff7a66;background:#2a1d1a}.ads-studio .studio-next{background:#f4b24a;color:#1c1204;font-weight:750;text-align:center}.ads-studio .studio-next:disabled{opacity:.45;cursor:default}.ads-bank{display:flex;gap:8px;flex-wrap:wrap}.ads-bank .ads-choice{flex:1 1 140px}.ads-progress{color:#c8bcac;font-size:14px}.ads-cite{font-size:13px!important;color:#b8ac9b}.ads-line{padding:14px;border-left:3px solid #8fa69b;background:#18221f;border-radius:8px;min-height:46px}.ads-line.focus{border-color:#f4b24a;background:#32291d}.ads-sequence{display:grid;gap:8px}.ads-reset{background:transparent;padding:8px 12px}.ads-part-name{display:block;color:#285647;font-weight:800;font-size:12px;margin-bottom:3px}.ads-assets{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.ads-asset{padding:12px;background:#202b29;border:1px solid #789287;border-radius:10px;min-width:0;display:grid;gap:10px}.ads-asset svg{width:100%;max-height:140px}.ads-comparison{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.ads-compact{padding:10px;border:1px solid #857b6b;border-radius:10px}.ads-compact .ads-card{max-width:340px}.ads-worked{display:grid;gap:8px;padding:14px;background:#182822;border-left:3px solid #8fc8a9}.ads-studio .ads-check{padding:12px 16px;background:#386f64;color:#fff;border:0;border-radius:9px;font:inherit;font-weight:700;cursor:pointer;min-height:44px}.ads-studio .ads-check:disabled{opacity:.5;cursor:default}.ads-studio select{width:100%;padding:12px;font:inherit;background:#211e1a;color:#f1ece4;border:1px solid #82786b;border-radius:8px}.ads-budget{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ads-budget span{padding:14px;background:#25211d;border:1px solid #655b4e;border-radius:9px;font-size:14px}.ads-studio button:focus-visible{outline:3px solid #f4b24a;outline-offset:3px}@media(max-width:680px){.ads-comparison{grid-template-columns:1fr}.ads-assets{gap:8px}.ads-asset{padding:9px}.ads-assets .ads-asset p{font-size:14px}.ads-layout{grid-template-columns:1fr}.ads-card{width:100%;max-width:380px}.ads-region svg{max-height:160px}.ads-studio h3{font-size:21px}.ads-studio{gap:12px}.ads-budget span{padding:9px}.ads-bank .ads-choice{flex-basis:100px}}`;
    document.head.appendChild(sheet);
  }
  function scene(weak=false,fresh=false) {
    if(weak && fresh)return `<svg viewBox="0 0 360 190" role="img" aria-label="A cook prepares a meal with fresh ingredients"><rect width="360" height="190" fill="#e9dfcc"/><rect x="30" y="24" width="95" height="85" rx="7" fill="#adbdac"/><path d="M77 24v85m-47-42h95" stroke="#f4eee1" stroke-width="7"/><circle cx="231" cy="63" r="23" fill="#aa7a5c"/><path d="M205 36q-16-27 5-27 15-17 29 0 23-2 22 22z" fill="#fffdf1"/><path d="M199 143l11-59h44l15 59" fill="#faf4e3"/><path d="M211 103l-35 20m76-17 34 18" stroke="#aa7a5c" stroke-width="13"/><rect x="20" y="140" width="320" height="13" rx="4" fill="#9a775b"/><path d="M123 125q20 39 49 0" fill="#64875b"/><circle cx="93" cy="130" r="11" fill="#bf6850"/><circle cx="288" cy="132" r="10" fill="#d4a251"/><path d="M39 128q24-31 37 1" fill="#648d4a"/><path d="M0 153h360v37H0z" fill="#c3ae8b"/></svg>`;
    if(weak)return `<svg viewBox="0 0 360 190" role="img" aria-label="An isolated cooling unit with no use context"><rect width="360" height="190" fill="#d4d9d8"/><path d="M133 143h94l-7-104h-80z" fill="#eff5f3" stroke="#778e88" stroke-width="3"/><rect x="147" y="58" width="66" height="28" rx="4" fill="#314d49"/><path d="M151 100h58m-58 9h58m-58 9h58" stroke="#718f85" stroke-width="4"/><ellipse cx="180" cy="154" rx="62" ry="8" fill="#abb7b2"/></svg>`;
    if(fresh)return `<svg viewBox="0 0 360 190" role="img" aria-label="A student reheats a prepared meal between classes"><rect width="360" height="190" fill="#e0eadb"/><path d="M0 140h360v50H0z" fill="#c0cab4"/><rect x="35" y="38" width="106" height="82" rx="8" fill="#566f65"/><rect x="47" y="51" width="72" height="55" fill="#d8e0d4"/><circle cx="72" cy="82" r="19" fill="#6b8e48"/><circle cx="96" cy="82" r="15" fill="#dd9d63"/><circle cx="250" cy="55" r="22" fill="#9c7159"/><path d="M219 140l5-54h45l14 54" fill="#49697c"/><path d="M226 104l-54 11" stroke="#9c7159" stroke-width="13"/><rect x="153" y="113" width="53" height="22" rx="6" fill="#faf0d3"/><path d="M165 111q-7-10 0-18m14 18q-7-10 0-18" stroke="#94a99a" stroke-width="3" fill="none"/></svg>`;
    return `<svg viewBox="0 0 360 190" role="img" aria-label="A portable cooler sends cool air into a campsite tent"><rect width="360" height="190" fill="#d7e7d4"/><circle cx="302" cy="34" r="20" fill="#efb44c"/><path d="M0 132l60-55 58 55 78-79 74 79 58-45 32 45v58H0" fill="#658775"/><path d="M21 162l78-98 82 98z" fill="#c18b50"/><path d="M76 162l25-67 29 67z" fill="#3c5c52"/><path d="M213 164h71l-5-83h-61z" fill="#edf4ed" stroke="#65877a" stroke-width="3"/><rect x="226" y="96" width="42" height="18" rx="3" fill="#38594f"/><path d="M226 128h42m-42 9h42m-42 9h42" stroke="#84a394" stroke-width="4"/><path d="M211 119q-24-19-48-4m48 17q-24-19-48-4m48 17q-24-19-48-4" stroke="#bbf1ee" stroke-width="6" fill="none"/><path d="M0 166h360v24H0z" fill="#476958"/></svg>`;
  }
  function ad({focus="",interactive=false,weak=false,fresh=false,teach=false,headline="",primary=""}={}) {
    const copy=fresh?{page:"Campus Kitchen",primary:"Good food should fit between classes. Pick up a ready-to-heat lunch on your route.",headline:"Lunch that fits your schedule.",description:"Fresh prep. Fast pickup.",cta:"See the menu"}:{page:"TrailAir Outdoors",primary:"Stay comfortable when the campsite has no power hookup. Explore portable cooling built for time outdoors.",headline:"Cool air. Off the grid.",description:"Portable cooling for campsite comfort.",cta:"Join the launch"};
    if(headline)copy.headline=headline; if(primary)copy.primary=primary;
    const region=(id,body,cls="")=>`<div class="ads-region ${cls} ${focus===id?"focus":""}" ${interactive?`data-part="${id}" role="button" tabindex="0" aria-label="Inspect this ad region"`:""}>${teach?`<span class="ads-part-name">${E(names[id])}</span>`:""}${body}</div>`;
    return `<div class="ads-card">${region("page",`<span class="ads-logo">${fresh?"CK":"TA"}</span><span>${copy.page}<br><span class="ads-muted">Sponsored</span></span>`,"ads-page")}${region("primary",E(copy.primary))}${region("image",scene(weak,fresh),"ads-image")}<div class="ads-bottom">${region("headline",E(copy.headline),"ads-headline")}${region("description",E(copy.description),"ads-muted")}${region("cta",E(copy.cta),"ads-cta")}</div></div>`;
  }
  const STAGES = {
    "fb-ad": ["fb-ad.worked", "fb-ad.reconstruct", "fb-ad.priority", "fb-ad.diagnose", "fb-ad.apply"],
    "super-ads": ["super-ads.worked", "super-ads.assemble", "super-ads.coherence", "super-ads.budget", "super-ads.reconstruct"]
  };
  const shuffle = items => {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };
  function mount(c, memory, persist, complete, id) {
    style();
    const state = memory;
    const stages = STAGES[id];
    const named = stages.indexOf(state.stageKey);
    let step = named >= 0 ? named : state.revision === 2 && Number.isInteger(state.step) && state.step >= 0 && state.step < stages.length ? state.step : 0;
    const host = document.createElement("div");
    host.className = "studio ads-studio";
    function save(patch) {
      const {__attempt, ...fields} = patch;
      Object.assign(state, fields);
      persist(patch);
    }
    save({revision: 2, stageKey: stages[step], step});
    function submit(key, ok, patch) {
      save({...patch, __attempt: {key, ok}});
      paint();
    }
    const note = (text, wrong = false) => `<div class="ads-feedback ${wrong ? "bad" : ""}" role="status">${E(text)}</div>`;
    const heading = (title, text, cite) => `<h3>${E(title)}</h3><p>${E(text)}</p>${cite ? `<p class="ads-cite">${E(cite)}</p>` : ""}`;
    function finishButton(ready, last = false) {
      const button = document.createElement("button");
      button.className = "studio-next";
      button.textContent = last ? "Continue to practice" : "Continue";
      button.disabled = !ready;
      button.onclick = () => {
        if (button.disabled) return;
        if (last) {
          save({finished: true, revision: 2, stageKey: stages[step], step});
          complete();
        } else {
          step++;
          save({revision: 2, stageKey: stages[step], step});
          paint();
        }
      };
      host.appendChild(button);
    }
    function show(html) {
      host.dataset.stage = String(step);
      host.dataset.stageKey = stages[step];
      host.innerHTML = html;
    }
    function choices(key, options, target = "[data-choices]") {
      const holder = host.querySelector(target);
      const orderKey = key + "Order";
      const ids = options.map(x => x[0]);
      if (!Array.isArray(state[orderKey]) || state[orderKey].length !== ids.length || state[orderKey].some(x => !ids.includes(x))) {
        save({[orderKey]: shuffle(ids)});
      }
      state[orderKey].forEach(value => {
        const option = options.find(x => x[0] === value);
        const button = document.createElement("button");
        button.className = "ads-choice" + (state[key] === value ? " selected" : "");
        button.textContent = option[1];
        button.dataset.choice = value;
        button.setAttribute("aria-pressed", String(state[key] === value));
        button.onclick = () => {
          save({[key]: value, [key + "Approved"]: false, [key + "Feedback"]: ""});
          paint();
        };
        holder.appendChild(button);
      });
    }
    function checkChoice(key, correct, whyCorrect, whyWrong, attemptKey = stages[step], last = false) {
      const approved = state[key + "Approved"] === true;
      const button = document.createElement("button");
      button.className = "ads-check";
      button.textContent = "Check reasoning";
      button.disabled = !state[key] || approved;
      button.onclick = () => {
        const ok = state[key] === correct;
        submit(attemptKey, ok, {[key + "Approved"]: ok, [key + "Feedback"]: ok ? whyCorrect : whyWrong});
      };
      host.appendChild(button);
      if (state[key + "Feedback"]) host.insertAdjacentHTML("beforeend", note(state[key + "Feedback"], !approved));
      finishButton(approved, last);
    }
    function ordering(key, items, correct, explanation, last) {
      const selected = Array.isArray(state[key]) ? state[key].filter(value => items.some(x => x[0] === value)).slice(0, correct.length) : [];
      host.insertAdjacentHTML("beforeend", `<div class="ads-sequence">${selected.map((value, i) => `<div class="ads-line">${i + 1}. ${E(items.find(x => x[0] === value)[1])}</div>`).join("")}</div><div class="ads-bank" data-order-bank></div>`);
      const holder = host.querySelector("[data-order-bank]");
      const orderKey = key + "Order";
      if (!state[orderKey]) save({[orderKey]: shuffle(items.map(x => x[0]))});
      state[orderKey].filter(value => !selected.includes(value)).forEach(value => {
        const item = items.find(x => x[0] === value);
        if (!item) return;
        const button = document.createElement("button");
        button.className = "ads-choice";
        button.textContent = item[1];
        button.disabled = selected.length >= correct.length;
        button.onclick = () => {
          save({[key]: [...selected, value], [key + "Approved"]: false, [key + "Feedback"]: ""});
          paint();
        };
        holder.appendChild(button);
      });
      const reset = document.createElement("button");
      reset.className = "ads-reset";
      reset.textContent = "Reset sequence";
      reset.onclick = () => { save({[key]: [], [key + "Approved"]: false, [key + "Feedback"]: ""}); paint(); };
      host.appendChild(reset);
      const check = document.createElement("button");
      check.className = "ads-check";
      check.textContent = "Check sequence";
      check.disabled = selected.length !== correct.length || state[key + "Approved"] === true;
      check.onclick = () => {
        const ok = selected.join("|") === correct.join("|");
        submit(stages[step], ok, {[key + "Approved"]: ok, [key + "Feedback"]: ok ? explanation : "Reconsider the dependency: earn attention, make the promise clear, then add context and the next step. Reset to reconstruct it."});
      };
      host.appendChild(check);
      if (state[key + "Feedback"]) host.insertAdjacentHTML("beforeend", note(state[key + "Feedback"], !state[key + "Approved"]));
      finishButton(state[key + "Approved"] === true, last);
    }
    function workedAd() {
      const scan = state.adWorkedView === "scan";
      show(heading("Six parts, two different orders", "This worked example separates where information sits from how a viewer first notices it.", "W11S21 p28, p31-32") +
        `<div class="ads-layout">${ad({teach: !scan, focus: scan ? "image" : ""})}<div class="ads-work"><div class="ads-worked"><p><b>Six parts:</b> page name identifies the speaker; primary text adds context; image shows the scene; headline states the promise; description adds detail; CTA asks for the next step.</p><p><b>Published position:</b> page name and primary text are above the visual. Headline, description, and CTA are below it.</p><p><b>Reasoning:</b> the image first makes campsite discomfort and the solution visible. The headline then turns that scene into a clear promise. Primary text can explain afterward.</p></div><button class="ads-choice" data-view>${scan ? "Show names and locations" : "Trace attention instead"}</button>${scan ? note("The primary text is physically above the image, but Swain's design priority is image, headline, primary text, then the supporting parts. Design priority is not page order.") : ""}</div></div>`);
      host.querySelector("[data-view]").onclick = () => { save({adWorkedView: scan ? "parts" : "scan", adWorkedSeen: true}); paint(); };
      finishButton(state.adWorkedSeen === true);
    }
    function reconstructAd() {
      const assets = [
        ["sender", "page", "Campus Kitchen"],
        ["context", "primary", "Made between lectures, picked up between yours. Choose a ready-to-heat lunch on your normal route."],
        ["visual", "image", scene(false, true)],
        ["promise", "headline", "Lunch that fits between classes."],
        ["detail", "description", "Fresh prep. Pickup beside campus."],
        ["action", "cta", "See the menu"]
      ];
      if (!state.assetOrderV2) save({assetOrderV2: shuffle(assets.map(x => x[0]))});
      const selected = state.assetRolesV2 || {};
      const positions = state.assetPositionsV2 || {};
      const roles = [...Object.entries(names), ["mission", "Brand mission"], ["testimonial", "Customer testimonial"]];
      show(heading("Reconstruct an unfamiliar ad", "These assets are in a creator's workspace, not in feed order. Assign each its role by what it does, without relying on its position.", "W11S21 p31-32") +
        `<div class="ads-assets">${state.assetOrderV2.map(assetId => { const asset = assets.find(x => x[0] === assetId); return `<div class="ads-asset">${assetId === "visual" ? asset[2] : `<p>${E(asset[2])}</p>`}<select data-asset="${assetId}" aria-label="Role for this asset"><option value="">Choose a role</option>${roles.map(([value, text]) => `<option value="${value}" ${selected[assetId] === value ? "selected" : ""}>${E(text)}</option>`).join("")}</select></div>`; }).join("")}</div>`);
      host.querySelectorAll("[data-asset]").forEach(select => select.onchange = () => {
        save({assetRolesV2: {...(state.assetRolesV2 || {}), [select.dataset.asset]: select.value}, assetApprovedV2: false, assetFeedbackV2: ""});
        paint();
      });
      const positionOptions = [
        ["above", "Which assets sit above the visual in the published feed?", [["page-primary", "Page name and primary text"], ["headline-description", "Headline and description"], ["primary-cta", "Primary text and CTA"]]],
        ["below", "Which assets sit below the visual?", [["headline-description-cta", "Headline, description, and CTA"], ["page-primary-cta", "Page name, primary text, and CTA"], ["page-headline-description", "Page name, headline, and description"]]]
      ];
      host.insertAdjacentHTML("beforeend", `<div class="ads-assets">${positionOptions.map(([key, label, options]) => `<label class="ads-asset">${E(label)}<select data-position="${key}"><option value="">Choose the group</option>${options.map(([value, text]) => `<option value="${value}" ${positions[key] === value ? "selected" : ""}>${E(text)}</option>`).join("")}</select></label>`).join("")}</div>`);
      host.querySelectorAll("[data-position]").forEach(select => select.onchange = () => {
        save({assetPositionsV2: {...(state.assetPositionsV2 || {}), [select.dataset.position]: select.value}, assetApprovedV2: false, assetFeedbackV2: ""});
        paint();
      });
      const check = document.createElement("button"); check.className = "ads-check"; check.textContent = "Check roles and placement";
      check.disabled = assets.some(asset => !selected[asset[0]]) || !positions.above || !positions.below || state.assetApprovedV2 === true;
      check.onclick = () => {
        const right = assets.filter(asset => selected[asset[0]] === asset[1]).length;
        const placed = positions.above === "page-primary" && positions.below === "headline-description-cta";
        const ok = right === assets.length && placed;
        submit("fb-ad.reconstruct", ok, {assetApprovedV2: ok, assetFeedbackV2: ok ? "You reconstructed roles and published placement from a differently arranged workspace. The page and primary text sit above the visual; the headline, supporting description, and CTA sit below it." : `${right} of 6 roles fit. ${placed ? "The placement groups are correct." : "Recheck the published placement groups."} Distinguish the promise from supporting detail, and physical position from attention priority.`});
      };
      host.appendChild(check);
      if (state.assetFeedbackV2) host.insertAdjacentHTML("beforeend", note(state.assetFeedbackV2, !state.assetApprovedV2));
      finishButton(state.assetApprovedV2 === true);
    }
    function diagnoseAds() {
      const selected = state.diagnosisV2 || {};
      show(heading("Find the first weak attention link", "Two complete ads target campers whose tents have no power hookup. Inspect what each actually shows and says. Choose the first attention link you would improve in each.", "W11S21 p28, p32") +
        `<div class="ads-comparison"><div class="ads-compact"><b>Ad A</b>${ad({weak: true})}</div><div class="ads-compact"><b>Ad B</b>${ad({headline: "72 Wh. Dual-fan architecture."})}</div></div><div class="ads-assets">${["A", "B"].map(label => `<label class="ads-asset">First change in Ad ${label}<select data-diagnose="${label}" aria-label="First change in Ad ${label}"><option value="">Choose the first link to improve</option>${[["image", "Image"], ["headline", "Headline"], ["primary", "Primary text"], ["cta", "Call to action"]].map(([value, text]) => `<option value="${value}" ${selected[label] === value ? "selected" : ""}>${text}</option>`).join("")}</select></label>`).join("")}</div>`);
      host.querySelectorAll("[data-diagnose]").forEach(select => select.onchange = () => { save({diagnosisV2: {...(state.diagnosisV2 || {}), [select.dataset.diagnose]: select.value}, diagnosisApprovedV2: false, diagnosisFeedbackV2: ""}); paint(); });
      const check = document.createElement("button"); check.className = "ads-check"; check.textContent = "Check both diagnoses"; check.disabled = !selected.A || !selected.B || state.diagnosisApprovedV2 === true;
      check.onclick = () => {
        const ok = selected.A === "image" && selected.B === "headline";
        submit("fb-ad.diagnose", ok, {diagnosisApprovedV2: ok, diagnosisFeedbackV2: ok ? "Ad A needs a visual that makes its use and benefit recognizable. Ad B already has that scene; its headline needs to express a customer promise rather than make the reader translate specifications." : "Use the attention chain on each ad separately. Improve the first element that fails to communicate a relevant benefit; more supporting copy cannot reliably repair an earlier weak link."});
      };
      host.appendChild(check);
      if (state.diagnosisFeedbackV2) host.insertAdjacentHTML("beforeend", note(state.diagnosisFeedbackV2, !state.diagnosisApprovedV2));
      finishButton(state.diagnosisApprovedV2 === true);
    }
    function applyAd() {
      show(heading("Choose for a specific viewer", "A lunch service targets students rushing between classes. Both concepts are credible: choose the image/headline pair most directly expressing that customer's immediate need.", "W11S21 p28, p32; W8S15 p19-21") +
        `<div class="ads-comparison"><div class="ads-compact"><b>Concept A</b>${ad({fresh: true, weak: true, headline: "Thoughtfully prepared. Quality you can trust.", primary: "Meet a lunch service focused on preparation, ingredients, and dependable quality."})}</div><div class="ads-compact"><b>Concept B</b>${ad({fresh: true})}</div></div><div class="ads-choices" data-choices></div>`);
      choices("adApplicationV2", [["A", "A: make preparation quality the first visible promise"], ["B", "B: make a fast, usable lunch between classes the first visible promise"]]);
      checkChoice("adApplicationV2", "B", "Quality matters in both concepts. For this stated time-pressure persona, B directly joins the depicted use with a benefit headline. The primary text can then explain pickup details.", "A is a credible quality position, but it requires the rushed student to infer whether the service fits the time available. The brief calls for making that immediate benefit visible first.", "fb-ad.apply", true);
    }
    function workedSuper() {
      const hidden = state.superWorkedView === "unlabeled";
      const lines = [["Attention", "Beat the heat at your campsite."], ["Why this product", "Portable cooling where there is no power hookup."], ["Action and offer", "Join the launch list for an early offer."]];
      show(heading("Make one ad move one person", "A Super Ad begins at the top of the funnel and can include middle- and bottom-of-funnel jobs. The same camper, problem, and solution must connect all three.", "W11S21 p40-44") +
        `<div class="ads-layout">${ad()}<div class="ads-work">${lines.map(([job, text]) => `<div class="ads-line">${hidden ? "" : `<b>${E(job)}</b><br>`}${E(text)}</div>`).join("")}<div class="ads-worked"><p>The hook makes heat relevant. The middle supplies a useful product difference. The offer asks for a measurable next action. An unrelated holiday prize could attract prize-seekers rather than people who want the cooler.</p></div><button class="ads-choice" data-super-view>${hidden ? "Show the reasoning labels" : "Read the ad without the labels"}</button></div></div>`);
      host.querySelector("[data-super-view]").onclick = () => { save({superWorkedView: hidden ? "labeled" : "unlabeled", superWorkedSeen: true}); paint(); };
      finishButton(state.superWorkedSeen === true);
    }
    function assembleSuper() {
      const assets = [
        ["hook", "Is your tent too hot to enjoy the evening?"],
        ["middle", "Portable cooling without a campsite power hookup."],
        ["offer", "Join the launch list for an early discount."],
        ["spec", "A compact shell built around two efficient fans."],
        ["cabin", "Bring quiet cooling to your powered cabin."],
        ["vague", "Make every outdoor moment more comfortable."]
      ];
      show(heading("Assemble a coherent campaign message", "The customer camps in a tent without electricity. Select three assets in the order you would publish them. The ad should earn attention, explain the choice, then invite action.", "W11S21 p40, p44"));
      ordering("superAssemblyV2", assets, ["hook", "middle", "offer"], "The three lines follow one customer's situation. Fan specifications may support the claim later; the powered-cabin line changes the use case, and the broad comfort line does not supply a specific reason or action.", false);
    }
    function coherenceSuper() {
      const lines = ["Read another chapter after the campsite goes dark.", "A motion sensor lights the whole campsite when someone passes.", "Join the launch list for an early discount."];
      const located = state.coherenceLocateV2Approved === true;
      show(heading("Three jobs can still tell the wrong story", "A reading lamp targets campers who want to keep reading while tent-mates sleep. Each line looks like a legitimate ad component. Find the line that breaks the customer's promised experience.", "W11S21 p40, p44; W8S15 p19-21") +
        `<div class="ads-sequence">${lines.map((line, i) => `<div class="ads-line">${i + 1}. ${E(i === 1 && state.coherenceRepairV2Approved ? "A focused beam lights your page without flooding the tent." : line)}</div>`).join("")}</div><div class="ads-choices" data-choices></div>`);
      if (!located) {
        choices("coherenceLocateV2", [["hook", "Replace the opening line"], ["middle", "Replace the middle line"], ["offer", "Replace the closing line"]]);
        const check = document.createElement("button"); check.className = "ads-check"; check.textContent = "Check the mismatch"; check.disabled = !state.coherenceLocateV2;
        check.onclick = () => {
          const ok = state.coherenceLocateV2 === "middle";
          submit("super-ads.coherence.locate", ok, {coherenceLocateV2Approved: ok, coherenceLocateV2Feedback: ok ? "The middle is specific, but for a different need: broad security lighting. Specificity is not enough; the useful difference must answer the customer's problem." : "The opening and offer still fit the reader. Examine which product behavior conflicts with keeping the rest of the tent dark."});
        };
        host.appendChild(check);
        if (state.coherenceLocateV2Feedback) host.insertAdjacentHTML("beforeend", note(state.coherenceLocateV2Feedback, !located));
        finishButton(false);
        return;
      }
      host.insertAdjacentHTML("beforeend", note(state.coherenceLocateV2Feedback || "The middle changes the use case. Repair it without abandoning the reader."));
      host.insertAdjacentHTML("beforeend", "<p>Choose the replacement that makes the same story coherent.</p>");
      choices("coherenceRepairV2", [["focused", "A focused beam lights your page without flooding the tent."], ["motion", "A wider motion-sensing beam reaches beyond the tent."], ["price", "A special launch discount makes the first order cheaper."]]);
      checkChoice("coherenceRepairV2", "focused", "Now the middle explains how the product helps this reader without disturbing tent-mates. A discount is an offer, not a replacement for that missing product reason.", "A larger security beam still solves a different problem. A price offer repeats the bottom job while leaving the middle's mismatch unresolved.", "super-ads.coherence.repair");
    }
    function budgetSuper() {
      show(heading("Choose the tradeoff, not a promise", "A new product has a small validation budget and no warm audience. It needs initial email demand, not just views. Which first test is the better fit?", "W11S21 p40-44") +
        `<div class="ads-budget"><span>One combined campaign</span><span>Three stage-specific campaigns</span><span>One awareness campaign</span></div><div class="ads-worked"><p>Swain's Zero Breeze case reported 50,000 leads in two weeks at under $0.25 per lead. It is an example of what this format achieved, not a forecast for a new product.</p></div><div class="ads-choices" data-choices></div>`);
      choices("superBudgetV2", [["one", "Test one coherent Super Ad, accepting less stage-specific tailoring"], ["three", "Run separate awareness, consideration, and conversion campaigns with tailored messages"], ["views", "Run an attention campaign first, then collect signup demand in a later test"]]);
      const approved = state.superBudgetV2Approved === true;
      const check = document.createElement("button"); check.className = "ads-check"; check.textContent = "Check the campaign decision"; check.disabled = !state.superBudgetV2 || approved;
      check.onclick = () => {
        const ok = state.superBudgetV2 === "one";
        submit("super-ads.budget", ok, {superBudgetV2Approved: ok, superBudgetV2Feedback: ok ? "The combined ad fits the budget and still gives a measurable action. The cost is less tailoring. Separate campaigns can become useful with more budget and warm-audience data; attention alone does not yet test signup demand." : "The alternatives have real benefits, but compare them with this brief: one small first test, no warm audience, and a need for email demand. Fragmenting delivery or deferring the ask weakens that immediate test."});
      };
      host.appendChild(check);
      if (state.superBudgetV2Feedback) host.insertAdjacentHTML("beforeend", note(state.superBudgetV2Feedback, !approved));
      if (approved) {
        host.insertAdjacentHTML("beforeend", `<p>What can you reasonably carry from the source case into this new campaign?</p><div class="ads-choices" data-evidence-choices></div>`);
        choices("superEvidenceV2", [["measure", "The format has worked in one case; our own response data must establish whether it works here"], ["benchmark", "Use the case's cost per lead as our expected result after copying its structure"], ["dismiss", "Treat the case as unusable evidence because the new product differs"]], "[data-evidence-choices]");
        const evidenceCheck = document.createElement("button"); evidenceCheck.className = "ads-check"; evidenceCheck.textContent = "Check the inference"; evidenceCheck.disabled = !state.superEvidenceV2 || state.superEvidenceV2Approved === true;
        evidenceCheck.onclick = () => {
          const ok = state.superEvidenceV2 === "measure";
          submit("super-ads.budget.inference", ok, {superEvidenceV2Approved: ok, superEvidenceV2Feedback: ok ? "The case shows that a combined ad can produce a response. It does not transfer its audience, product, execution, or cost per lead to a new campaign." : "A reported outcome is useful context, but it is neither a forecast nor worthless because the product differs. Keep the format hypothesis and test this audience's actual response."});
        };
        host.appendChild(evidenceCheck);
        if (state.superEvidenceV2Feedback) host.insertAdjacentHTML("beforeend", note(state.superEvidenceV2Feedback, !state.superEvidenceV2Approved));
      }
      finishButton(approved && state.superEvidenceV2Approved === true);
    }
    function paint() {
      if (id === "fb-ad") {
        if (step === 0) return workedAd();
        if (step === 1) return reconstructAd();
        if (step === 2) {
          show(heading("Plan the work from attention", "Reconstruct Swain's design priority without copying the physical feed layout. Choose what to develop first, second, third, and last.", "W11S21 p28, p32"));
          return ordering("adPriorityV2", [["primary", "Primary text"], ["image", "Image"], ["support", "Description, CTA, and other supporting parts"], ["headline", "Headline"]], ["image", "headline", "primary", "support"], "The image earns a glance; the headline clarifies the promise; primary text provides context; the rest supports the next step. This is design priority, not top-to-bottom position.", false);
        }
        if (step === 3) return diagnoseAds();
        return applyAd();
      }
      if (step === 0) return workedSuper();
      if (step === 1) return assembleSuper();
      if (step === 2) return coherenceSuper();
      if (step === 3) return budgetSuper();
      show(heading("Super Ads: reconstruct the logic", "From the topic cue alone, rebuild the three jobs that make a combined ad useful. Supporting information can exist, but do not substitute it for a necessary job.", "W11S21 p40, p44"));
      return ordering("superReconstructionV2", [["offer", "Concrete action with an offer"], ["reason", "Why this product is the right choice"], ["hook", "Attention hook for the intended customer"], ["specs", "Detailed technical specifications"], ["identity", "An extended company origin story"]], ["hook", "reason", "offer"], "Attention, a relevant product reason, and an action with an offer form one coherent message. The small-budget validation constraint explains why these jobs are combined.", true);
    }
    paint();
    return host;
  }
  STUDIOS["fb-ad"] = (c, memory, persist, complete) => mount(c, memory, persist, complete, "fb-ad");
  STUDIOS["super-ads"] = (c, memory, persist, complete) => mount(c, memory, persist, complete, "super-ads");
})();
