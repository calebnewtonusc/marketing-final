(() => {
  const E = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const escape = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const svg = (body) =>
    `<svg viewBox="0 0 360 222" role="img" aria-label="Trailwell hiking campaign composition" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;max-height:244px;display:block;font-family:system-ui,sans-serif">${body}</svg>`;
  const text = (x, y, t, size = 13, color = "#eef3ed") =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}">${escape(t)}</text>`;
  function ad(state = {}) {
    const accent = state.accent || "#f4b24a",
      sky = state.sky || "#29444d",
      land = state.land || "#36534b";
    const trail =
      state.trail === "button"
        ? "M300 90Q230 80 180 140T80 198"
        : state.trail === "left"
          ? "M145 222Q120 165 38 135T13 86"
          : state.trail === "flat"
            ? "M10 175H345"
            : "M120 222Q120 166 235 159T300 100";
    const mountain = `<path d="M0 132L82 50L158 127L223 44L360 144V222H0Z" fill="${land}"/><path d="M49 85l33-35 32 33-30-9zM195 75l28-31 31 29-31-9z" fill="#cad6ca" opacity=".6"/>`;
    const tree = `<path d="M35 152V99m-17 35 17-29 17 29m-32 12 15-27 15 27M327 157V112m-16 28 16-24 16 24" stroke="#18362d" stroke-width="5" fill="none"/>`;
    let body = `<rect width="360" height="222" rx="12" fill="${sky}"/>${mountain}${tree}<path d="${trail}" fill="none" stroke="#b5a884" stroke-width="17"/>`;
    body += `<g class="${state.motion === "object" ? "studio-hiker" : ""}" style="transform-origin:190px 147px"><circle cx="185" cy="127" r="8" fill="#e9d4b9"/><path d="M185 137l-7 26m8-25 17 9m-23 15-12 18m12-18 12 18" stroke="${state.hiker || "#efb64e"}" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
    if (state.motion === "object")
      body += `<path d="M185 124L207 116m-8-2 8 2-4 7" fill="none" stroke="#fff0c5" stroke-width="2" stroke-dasharray="3 2"/><g opacity=".4"><circle cx="207" cy="119" r="8" fill="#e9d4b9"/><path d="M207 129l-7 26m8-25 17 9m-23 15-12 18m12-18 12 18" stroke="#efb64e" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
    body +=
      text(18, 27, "TRAILWELL", 12) +
      text(18, 49, state.headline || "Stay outside longer.", 22);
    body +=
      `<rect x="252" y="84" width="54" height="88" rx="11" fill="${accent}"/><rect x="265" y="76" width="27" height="12" rx="4" fill="#e9eadf"/>` +
      text(262, 132, "TW", 18, "#182b27");
    body +=
      `<rect x="18" y="188" width="125" height="24" rx="5" fill="${state.cta || accent}"/>` +
      text(34, 205, "Find your trail", 13, state.ctaInk || "#182b27");
    if (state.trace)
      body += `<path d="${trail}" fill="none" stroke="#ffe6a5" stroke-dasharray="7 4" stroke-width="3"/>`;
    if (state.focus === "button")
      body += `<rect x="13" y="183" width="135" height="34" rx="7" fill="none" stroke="#fff" stroke-width="3"/>`;
    if (state.focus === "product")
      body += `<circle cx="279" cy="126" r="52" fill="none" stroke="#fff" stroke-width="3"/>`;
    if (state.camera)
      body = `<g transform="translate(-74,-30) scale(1.35)">${body}</g>`;
    return svg(body);
  }
  function installStyle() {
    if (document.getElementById("studio-visual-style")) return;
    const style = E("style");
    style.id = "studio-visual-style";
    style.textContent = `.studio .studio-controls{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.studio .studio-control{min-height:44px;padding:10px 13px;border:1px solid #ffffff40;border-radius:9px;background:#ffffff09;color:inherit;font:inherit;line-height:1.3}.studio .studio-control[aria-pressed=true]{border-color:#f4b24a;background:#f4b24a25}.studio .studio-feedback{font-size:16px;line-height:1.4;min-height:2.8em}.studio .studio-next{min-height:44px;padding:10px 18px;background:#f4b24a;color:#211805;border-radius:9px;font:inherit;font-weight:650}.studio .studio-next:disabled{opacity:.4}.studio .studio-cite{font-size:13px;color:#aaa69d}.studio .studio-hiker{animation:studio-hike 2.4s ease-in-out infinite}@keyframes studio-hike{50%{transform:translate(22px,-8px)}}.studio .studio-shot{animation:studio-cut 6s steps(1,end) infinite}@keyframes studio-cut{0%,32%{opacity:1}33%,65%{opacity:.55}66%,100%{opacity:.9}}@media(prefers-reduced-motion:reduce){.studio .studio-hiker,.studio .studio-shot{animation:none}}`;
    document.head.appendChild(style);
  }
  function workshop(id, c, memory, persist, complete, stages) {
    installStyle();
    const host = E("div", "studio");
    let step = Math.min(
      Math.max(Number(memory.step) || 0, 0),
      stages.length - 1,
    );
    const answers = { ...(memory.answers || {}) };
    const revealed = { ...(memory.revealed || {}) };
    const bankOrders = { ...(memory.bankOrders || {}) };
    let bankSeed = Number.isInteger(memory.bankSeed)
      ? memory.bankSeed
      : Math.floor(Math.random() * 4294967296);
    function recallOrder(stage) {
      if (bankOrders[step]) return bankOrders[step];
      const order = [...stage.options];
      let seed = bankSeed;
      for (let i = order.length - 1; i > 0; i--) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const j = Math.floor((seed / 4294967296) * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      bankOrders[step] = order;
      persist({ bankSeed, bankOrders: { ...bankOrders } });
      return order;
    }
    function paint() {
      host.replaceChildren();
      host.dataset.stage = String(step);
      const stage = stages[step],
        picked = answers[step];
      host.appendChild(
        E("p", "step", `WORKSHOP ${step + 1} OF ${stages.length}`),
      );
      host.appendChild(E("h3", "", stage.title));
      host.appendChild(E("p", "", stage.goal));
      const picture = E("div", "studio-picture");
      picture.innerHTML = stage.draw(picked);
      host.appendChild(picture);
      const controls = E("div", "studio-controls");
      const feedback = E("p", "studio-feedback");
      feedback.setAttribute("aria-live", "polite");
      if (stage.recall) {
        const selected = new Set(Array.isArray(picked) ? picked : []);
        if (!revealed[step]) {
          const reveal = E(
            "button",
            "studio-control studio-reveal",
            "Reveal shuffled answer bank",
          );
          reveal.type = "button";
          reveal.onclick = () => {
            revealed[step] = true;
            persist({ revealed: { ...revealed } });
            paint();
          };
          controls.appendChild(reveal);
        } else
          recallOrder(stage).forEach((label) => {
            const button = E("button", "studio-control", label);
            button.type = "button";
            button.setAttribute("aria-pressed", String(selected.has(label)));
            button.onclick = () => {
              selected.has(label)
                ? selected.delete(label)
                : selected.add(label);
              answers[step] = [...selected];
              persist({ step, answers: { ...answers } });
              paint();
            };
            controls.appendChild(button);
          });
      } else
        stage.options.forEach((option) => {
          const button = E("button", "studio-control", option.label);
          button.type = "button";
          button.setAttribute("aria-pressed", String(picked === option.value));
          button.onclick = () => {
            answers[step] = option.value;
            persist({ step, answers: { ...answers } });
            paint();
          };
          controls.appendChild(button);
        });
      const hasAnswer = stage.recall
        ? Array.isArray(picked) && picked.length > 0
        : picked !== undefined;
      const correct = hasAnswer && stage.valid(picked);
      feedback.textContent = hasAnswer
        ? correct
          ? stage.why
          : stage.wrong
        : "Make a change, then look at what happened.";
      host.append(
        controls,
        feedback,
        E("p", "studio-cite", stage.cite || c.cite),
      );
      const nav = E("div", "studio-controls");
      if (step) {
        const back = E("button", "studio-control", "Previous action");
        back.type = "button";
        back.onclick = () => {
          step--;
          persist({ step, answers: { ...answers } });
          paint();
        };
        nav.appendChild(back);
      }
      const next = E(
        "button",
        "studio-next",
        step === stages.length - 1
          ? "Test this on new examples"
          : "Next action",
      );
      next.type = "button";
      next.disabled = !correct;
      next.onclick = () => {
        if (!stage.valid(answers[step])) return;
        if (step === stages.length - 1) {
          persist({ step, answers: { ...answers }, completed: true });
          complete();
        } else {
          step++;
          persist({ step, answers: { ...answers } });
          paint();
        }
      };
      nav.appendChild(next);
      host.appendChild(nav);
    }
    paint();
    return host;
  }
  const action = (title, goal, options, answer, draw, why, wrong, cite) => ({
    title,
    goal,
    options: options.map(([value, label]) => ({ value, label })),
    valid: (value) => value === answer,
    draw,
    why,
    wrong,
    cite,
  });

  STUDIOS["linear-motif"] = (c, m, p, done) =>
    workshop("linear-motif", c, m, p, done, [
      action(
        "Where does the trail send your eye?",
        "Your hiking ad needs people to notice the bottle. Trace the strongest line before changing anything.",
        [
          ["left", "Keep trail leading out left"],
          ["product", "Lead trail toward bottle"],
        ],
        "product",
        (v) =>
          ad({
            trail: v === "product" ? "product" : "left",
            trace: v !== undefined,
          }),
        "The trail is a line arrangement: a linear motif. Here it can guide attention to the product.",
        "This trail leads away from the bottle. Diagonal alone is not enough; its destination matters.",
        "W8S16 p39, p46",
      ),
      action(
        "Strip away the scenery",
        "Squint at the ad. Choose the overlay that exposes the dominant arrangement of lines.",
        [
          ["trace", "Trace the trail and target"],
          ["color", "Change the bottle color"],
        ],
        "trace",
        (v) =>
          ad({
            trace: v === "trace",
            accent: v === "color" ? "#79c5c2" : undefined,
          }),
        "A linear motif reduces a picture to its basic stationary or moving lines. That reveals direction and intensity.",
        "Changing color may affect attention, but it does not reveal the arrangement of lines.",
        "W8S16 p39",
      ),
      action(
        "Find a line that is not painted",
        "Ignore the trail. Follow the hiker's gaze and the aligned points. Where does your mind connect them?",
        [
          ["bottle", "Toward the bottle"],
          ["trees", "Toward the background trees"],
          ["none", "No drawn line means no line exists"],
        ],
        "bottle",
        (v) => {
          const base = ad({ trail: "left" });
          const points = `<circle cx="188" cy="125" r="2" fill="#182b27"/><circle cx="211" cy="125" r="3" fill="#f4e6bc"/><circle cx="233" cy="125" r="3" fill="#f4e6bc"/>`;
          const overlay =
            v === undefined
              ? ""
              : `<path d="M188 125H280" fill="none" stroke="#ffe6a5" stroke-width="3" stroke-dasharray="5 4"/>` +
                text(125, 72, "Your mind connects the points", 12);
          return base.replace("</svg>", points + overlay + "</svg>");
        },
        "Imaginary lines connect points of interest in the viewer's mind. Swain calls this perceptual process closure: the line was not physically drawn before the overlay.",
        "The gaze and aligned points lead toward the bottle, even while the painted trail points elsewhere. A motif can include imagined lines.",
        "W8S16 p38",
      ),
      action(
        "A different goal: orderly and calm",
        "Now this is a quiet trail-planning service. Reduce the line-based intensity rather than maximizing excitement.",
        [
          ["flat", "Use horizontal alignment"],
          ["angle", "Keep a strong diagonal"],
        ],
        "flat",
        (v) =>
          ad({
            headline: "Plan a quiet weekend.",
            trail: v === "flat" ? "flat" : "product",
            accent: "#8ac2b5",
          }),
        "Horizontal and vertical arrangements feel more orderly. Diagonals create stronger contrast against the screen frame.",
        "A diagonal adds energy here. The right direction depends on the goal, not a rule that diagonal is always best.",
        "W8S16 p41",
      ),
      action(
        "Move the target, rethink the lines",
        "The campaign now wants the signup action noticed. Choose the intervention that follows the attention goal.",
        [
          ["target", "Reframe toward the signup action"],
          ["random", "Add unrelated diagonal stripes"],
        ],
        "target",
        (v) =>
          ad({
            trail: v === "target" ? "button" : "product",
            trace: v === "target",
            focus: v === "target" ? "button" : undefined,
          }),
        "Audit where the dominant lines lead and recompose toward the important element. The composition must serve the desired action.",
        "More diagonal marks can add intensity without guiding the eye to the intended target.",
        "W8S16 p46",
      ),
    ]);
  STUDIOS["contrast-affinity"] = (c, m, p, done) =>
    workshop("contrast-affinity", c, m, p, done, [
      action(
        "Spend attention in one place",
        "The visitor should notice the signup button. Keep the scene calm and make that action distinct.",
        [
          ["all", "Brighten everything"],
          ["button", "Brighten just the action"],
        ],
        "button",
        (v) =>
          ad(
            v === "all"
              ? {
                  sky: "#aa4a71",
                  land: "#4e9d89",
                  accent: "#68c9ff",
                  cta: "#68c9ff",
                }
              : {
                  accent: "#6a9187",
                  cta: v === "button" ? "#f4b24a" : "#42695f",
                },
          ),
        "Contrast is difference. A selective difference directs attention; affinity keeps surrounding elements similar and predictable.",
        "When everything competes, nothing has a clear priority. More overall contrast is not always the right solution.",
        "W8S16 p20",
      ),
      action(
        "Change the desired feeling",
        "For a calm outdoor-wellness campaign, choose a coherent treatment rather than a dramatic reveal.",
        [
          ["similar", "Similar colors and regular alignment"],
          ["clash", "Clashing colors across the frame"],
        ],
        "similar",
        (v) =>
          ad(
            v === "clash"
              ? {
                  headline: "Care, without the rush.",
                  sky: "#9c4570",
                  land: "#7e9d43",
                  accent: "#df695b",
                }
              : {
                  headline: "Care, without the rush.",
                  sky: "#2c4e53",
                  land: "#426a65",
                  accent: "#98bfb0",
                },
          ),
        "Affinity means similarity and lowers intensity. It supports a calmer, more predictable frame.",
        "Clashing elements increase contrast and intensity, which conflicts with this calm goal.",
        "W8S16 p20",
      ),
      action(
        "Contrast can support a turning point",
        "An outdoor ad moves from the problem into a reveal. Decide where to use the strongest difference.",
        [
          ["reveal", "At the product reveal"],
          ["everywhere", "At every moment equally"],
        ],
        "reveal",
        (v) =>
          ad({
            headline:
              v === "reveal"
                ? "Meet your next adventure."
                : "Everything is shouting.",
            sky: v === "everywhere" ? "#be5868" : "#253d43",
            accent: "#f4b24a",
            focus: v === "reveal" ? "product" : undefined,
          }),
        "Manipulating contrast and affinity controls both attention and visual intensity. Use the change where the narrative needs emphasis.",
        "Unchanging maximum intensity removes the calm baseline that makes the reveal stand out.",
        "W8S16 p20",
      ),
      action(
        "Finish with a calmer frame",
        "After the energetic reveal, show the relaxed outcome without losing the next action.",
        [
          ["resolve", "Calm surroundings, distinct action"],
          ["noise", "Keep every element competing"],
        ],
        "resolve",
        (v) =>
          ad(
            v === "noise"
              ? {
                  sky: "#9d4e6d",
                  land: "#7d963f",
                  accent: "#5da6d9",
                  motion: "object",
                }
              : {
                  headline: "Find your quiet trail.",
                  sky: "#29494c",
                  land: "#3c6260",
                  accent: "#8fb3a4",
                  cta: "#f0d89e",
                },
          ),
        "Affinity can resolve intensity while selective contrast keeps the action visible. The emotional sequence and attention goal work together.",
        "Keeping all elements in conflict does not deliver the calmer outcome this frame needs.",
        "W8S16 p20",
      ),
    ]);
  STUDIOS["color"] = (c, m, p, done) =>
    workshop("color", c, m, p, done, [
      action(
        "One change at a time",
        "The product is green. Make it blue while preserving the same saturation and brightness.",
        [
          ["hue", "Change hue"],
          ["gray", "Remove saturation"],
          ["dark", "Lower brightness"],
        ],
        "hue",
        (v) =>
          ad({
            accent:
              v === "hue"
                ? "hsl(215 50% 55%)"
                : v === "gray"
                  ? "hsl(160 0% 55%)"
                  : v === "dark"
                    ? "hsl(160 50% 20%)"
                    : "hsl(160 50% 55%)",
          }),
        "Hue is which color, represented by position on the color wheel. Saturation and brightness are different controls.",
        "Gray changes purity; darker changes lightness. Neither alone changes green into a vivid blue.",
        "W9S18 p36-39",
      ),
      action(
        "Keep the hue, lower the energy",
        "The service needs a softer, more subdued palette. Keep the same hue family.",
        [
          ["muted", "Reduce saturation"],
          ["orange", "Switch to orange"],
        ],
        "muted",
        (v) =>
          ad({
            accent:
              v === "muted"
                ? "#91a6b3"
                : v === "orange"
                  ? "#e59a58"
                  : "#449fdb",
          }),
        "Saturation is color purity or vividness. Lower saturation approaches gray and softens the color energy.",
        "Changing the hue chooses a different color family. That is a different intervention.",
        "W9S18 p38",
      ),
      action(
        "Direct the eye with lightness",
        "Keep a blue brand palette. Make the action easier to notice through brightness.",
        [
          ["light", "Make the action lighter"],
          ["background", "Make only the background brighter"],
        ],
        "light",
        (v) =>
          ad({
            sky: v === "background" ? "#8baeb9" : "#253d43",
            accent: "#5e8fc4",
            cta: v === "light" ? "#badbfa" : "#35648b",
          }),
        "Brightness is relative lightness or darkness. Bright key elements can guide focus through a composition.",
        "Brightening the surroundings shifts attention away from the action you need noticed.",
        "W9S18 p39",
      ),
      action(
        "Coordinate all three controls",
        "Choose a coherent calm blue page with one clear action, rather than making every surface vivid.",
        [
          ["coherent", "Blue hue, muted setting, bright action"],
          ["noisy", "Many vivid hues, same brightness"],
        ],
        "coherent",
        (v) =>
          ad(
            v === "noisy"
              ? {
                  sky: "#9252b9",
                  land: "#6b993d",
                  accent: "#dc5f59",
                  cta: "#d4a73e",
                }
              : {
                  sky: "#293f51",
                  land: "#3d5669",
                  accent: "#80a4bb",
                  cta: "#d0e4f5",
                },
          ),
        "Hue aligns tone, saturation shapes energy, and brightness guides attention. Color authors the experience rather than merely decorating it.",
        "All three properties should support the goal. Unrelated vivid colors compete with the intended action.",
        "W9S18 p36",
      ),
    ]);
  STUDIOS["color-story"] = (c, m, p, done) =>
    workshop("color-story", c, m, p, done, [
      action(
        "Build calm continuity",
        "Keep the page within neighboring colors so the visitor feels guided through it.",
        [
          ["neighbors", "Blue, teal, green"],
          ["opposites", "Green, red, green"],
        ],
        "neighbors",
        (v) =>
          ad(
            v === "opposites"
              ? { sky: "#275e53", land: "#773c48", accent: "#d56773" }
              : { sky: "#2b4a63", land: "#32645d", accent: "#6fae98" },
          ),
        "Analogous colors are neighbors on the wheel. They minimize contrast and support continuity, calm, and flow.",
        "Opposing colors introduce more contrast. That can be useful, but it does not match this calm-continuity goal.",
        "W9S18 p40",
      ),
      action(
        "Now create one point of tension",
        "Preserve a green scene but make the product stand out with hue contrast.",
        [
          ["complement", "Use a red product"],
          ["neighbor", "Use another green product"],
        ],
        "complement",
        (v) =>
          ad({
            sky: "#214a42",
            land: "#396859",
            accent: v === "complement" ? "#db6474" : "#75a98d",
          }),
        "Complementary hues are opposites. A red-green pairing creates higher contrast, like Swain's red button on a green page.",
        "A neighboring green maintains affinity; it does not create the requested hue contrast.",
        "W9S18 p40-41",
      ),
      action(
        "Author a three-frame emotional arc",
        "Choose a deliberate palette progression for a story moving from isolation to help to connection.",
        [
          ["arc", "Cool isolation, transition, warm connection"],
          ["random", "Unrelated palettes with no story change"],
        ],
        "arc",
        (v) =>
          svg(
            [0, 1, 2]
              .map((j) => {
                const colors =
                  v === "random"
                    ? ["#a4b447", "#815b9d", "#4ba5a7"]
                    : ["#354d71", "#777076", "#c08751"];
                return (
                  `<rect x="${8 + j * 118}" y="30" width="110" height="150" rx="7" fill="${colors[j]}"/>` +
                  text(
                    18 + j * 118,
                    58,
                    ["Alone", "Help arrives", "Together"][j],
                    12,
                  ) +
                  `<circle cx="${63 + j * 118}" cy="105" r="12" fill="#e1d9c8"/>` +
                  `<path d="M${48 + j * 118} 153q0-31 15-31t15 31" fill="#e1d9c8"/>`
                );
              })
              .join(""),
          ),
        "Color can separate worlds and express character states. Plan its changes in relation to the story's emotional movement.",
        "A color change needs narrative purpose. Three different palettes alone do not communicate a coherent emotional arc.",
        "W9S18 p37, p42-43",
      ),
      action(
        "Separate two story worlds",
        "The ad cuts between a detached indoor life and an energizing outdoor one. Make the palette change purposeful.",
        [
          ["worlds", "Cool indoor world, warm outdoor world"],
          ["random", "Randomly change hues every cut"],
        ],
        "worlds",
        (v) =>
          svg(
            `<rect width="360" height="222" rx="12" fill="#20333d"/><rect x="12" y="30" width="162" height="160" rx="7" fill="${v === "random" ? "#844e9e" : "#3c5877"}"/><rect x="186" y="30" width="162" height="160" rx="7" fill="${v === "random" ? "#4fa4a2" : "#a47a49"}"/>` +
              text(28, 58, "INDOOR", 13) +
              text(201, 58, "OUTDOOR", 13) +
              `<rect x="43" y="100" width="90" height="55" fill="#afc1cd"/><path d="M201 162L247 91L325 162Z" fill="#e4c690"/>`,
          ),
        "Color can distinguish narrative worlds, as Swain's Traffic example separates cool and warm settings. The mapping supports the story.",
        "Unmotivated changes make the viewer track arbitrary color shifts instead of the two story worlds.",
        "W9S18 p42",
      ),
    ]);
  STUDIOS["movement"] = (c, m, p, done) =>
    workshop("movement", c, m, p, done, [
      action(
        "Move the subject, not the frame",
        "Make the hiker move through a stable scene. Keep the mountains and bottle fixed.",
        [
          ["object", "Move the hiker"],
          ["camera", "Move the camera"],
        ],
        "object",
        (v) =>
          ad({
            motion: v === "object" ? "object" : undefined,
            camera: v === "camera",
          }),
        "Object movement is physical movement within the frame. It can guide the eye, create rhythm, or convey depth.",
        "Moving the whole frame is camera movement, a different source of motion.",
        "W9S18 p44-46",
      ),
      action(
        "Reveal through the camera",
        "The product reveal needs closer framing while the product stays still.",
        [
          ["push", "Push the camera closer"],
          ["walk", "Move only the hiker"],
        ],
        "push",
        (v) =>
          ad({
            camera: v === "push",
            motion: v === "walk" ? "object" : undefined,
          }),
        "Camera movement changes the frame's relationship to the subject. A push-in can emphasize a detail or build intimacy and tension.",
        "Moving the hiker cannot reveal the same detail through closer framing.",
        "W9S18 p45",
      ),
      action(
        "Move attention without moving objects",
        "Guide the eye from product to action with a sequence of emphasis. No object needs to move.",
        [
          ["attention", "Emphasize the signup action next"],
          ["object", "Move the hiker again"],
        ],
        "attention",
        (v) =>
          ad({
            focus: v === "attention" ? "button" : "product",
            motion: v === "object" ? "object" : undefined,
          }),
        "Point-of-attention movement is the viewer's eye moving between important parts of a frame. It is distinct from object and camera motion.",
        "The viewer's attention can move even when the scene's objects stay still.",
        "W9S18 p47",
      ),
      action(
        "Match motion to a new goal",
        "A peaceful travel service needs continuity. Choose the relationship between moving subjects.",
        [
          ["matched", "Same direction and matched pace"],
          ["conflict", "Opposing directions and sudden speed shifts"],
        ],
        "matched",
        (v) =>
          svg(
            `<rect width="360" height="222" rx="12" fill="#29444d"/><path d="M30 90H330M30 150H330" stroke="#a9bcb8" stroke-dasharray="5 5"/>` +
              text(35, 42, "Follow the paths", 18) +
              `<path d="M55 90h230m-15-10 15 10-15 10" fill="none" stroke="#70cbb5" stroke-width="6"/><path d="${v === "conflict" ? "M285 150H55m15-10-15 10 15 10" : "M55 150h230m-15-10 15 10-15 10"}" fill="none" stroke="#f4b24a" stroke-width="6"/>`,
          ),
        "Consistent motion creates affinity, order, and flow. Conflicting directions or abrupt changes create contrast and tension.",
        "Opposing paths and sudden changes create conflict, which contradicts this continuity goal.",
        "W9S18 p49",
      ),
    ]);
  function rhythmScene(mode) {
    const durations =
      mode === "change"
        ? [1, 1, 1, 0.25, 0.25, 0.25, 0.25]
        : mode === "fast"
          ? Array(12).fill(0.5)
          : Array(6).fill(1);
    const total = durations.reduce((a, b) => a + b, 0);
    let elapsed = 0;
    const cuts =
      durations
        .map((duration, i) => {
          const offset = (elapsed / total) * 100;
          elapsed += duration;
          return `${offset}%{opacity:${i % 2 ? 0 : 1}}`;
        })
        .join("") + `100%{opacity:1}`;
    let x = 12;
    const strips = durations
      .map((duration, i) => {
        const width = (duration / total) * 336;
        const out =
          `<rect x="${x}" y="132" width="${width - 3}" height="35" fill="${i % 2 ? "#678d7d" : "#426881"}"/>` +
          text(x + 3, 154, String(i + 1), 11);
        x += width;
        return out;
      })
      .join("");
    const wide =
      `<g class="studio-cut-wide" style="animation:studio-cut-${mode} ${total}s steps(1,end) infinite"><rect x="12" y="38" width="336" height="80" fill="#36534b"/><path d="M12 118L78 58L144 112L225 46L348 118" fill="#7e9d91"/>` +
      text(24, 62, "WIDE SHOT", 12) +
      `<circle cx="185" cy="86" r="5" fill="#f4b24a"/><path d="M185 93v17" stroke="#f4b24a" stroke-width="7"/></g>`;
    const close =
      `<rect x="12" y="38" width="336" height="80" fill="#678d7d"/>` +
      text(24, 62, "CLOSE SHOT", 12) +
      `<circle cx="185" cy="75" r="17" fill="#edd2a2"/><path d="M159 118q0-31 26-31t26 31" fill="#f4b24a"/>`;
    return svg(
      `<style>@keyframes studio-cut-${mode}{${cuts}}@media(prefers-reduced-motion:reduce){.studio-cut-wide{animation:none!important}}</style><rect width="360" height="222" rx="12" fill="#20333d"/>` +
        text(15, 25, "Watch the cuts; compare the timeline.", 14) +
        close +
        wide +
        strips +
        text(
          15,
          190,
          mode === "change"
            ? "1s, 1s, 1s, then 0.25s cuts"
            : mode === "fast"
              ? "0.5s cuts throughout"
              : "1s cuts throughout",
          14,
        ) +
        text(15, 212, "Panel width = time spent in that shot", 12),
    );
  }
  STUDIOS["rhythm"] = (c, m, p, done) =>
    workshop("rhythm", c, m, p, done, [
      action(
        "Set a regular editing beat",
        "Create predictable timing in a hiking montage. Each panel is a shot; its width represents its duration.",
        [
          ["regular", "Equal one-second shots"],
          ["change", "Abruptly shorter shots"],
        ],
        "regular",
        (v) => rhythmScene(v || "regular"),
        "Consistent timing establishes affinity in rhythm. Rhythm can come from editing, moving objects, or stationary repetition.",
        "The sudden timing change disrupts the beat. Establish a consistent pattern first.",
        "W9S18 p50-51",
      ),
      action(
        "Fast can still be regular",
        "Make the montage faster while preserving a predictable beat.",
        [
          ["fast", "Twelve equal half-second shots"],
          ["change", "Three long shots, then short bursts"],
        ],
        "fast",
        (v) => rhythmScene(v || "regular"),
        "Tempo is pace: more events per second. A fast, steady tempo is still regular; speed alone is not a sudden contrast.",
        "The abrupt transition changes tempo. The goal here is faster but still consistent.",
        "W9S18 p52",
      ),
      action(
        "Make the turning point land",
        "A storm interrupts the hike. Break the established pace at that story moment.",
        [
          ["change", "Switch from long shots to a short burst"],
          ["fast", "Keep the same fast pace throughout"],
        ],
        "change",
        (v) => rhythmScene(v || "regular"),
        "A sudden change in timing creates contrast in tempo. The earlier steady beat makes the disruption noticeable.",
        "A consistently fast sequence can feel urgent, but does not show a change at this turning point.",
        "W9S18 p51-52",
      ),
      action(
        "Control the alternating views",
        "Wide / close / wide / close has established a pattern. Choose how to signal a new emotional disruption.",
        [
          ["break", "Interrupt the expected alternation"],
          ["same", "Keep every interval and shot pattern identical"],
        ],
        "break",
        (v) =>
          svg(
            `<rect width="360" height="222" fill="#20333d"/>` +
              [0, 1, 2, 3, 4]
                .map(
                  (j) =>
                    `<rect x="${10 + j * 69}" y="60" width="63" height="90" rx="4" fill="${v === "break" && j === 3 ? "#c7875c" : j % 2 ? "#678d7d" : "#426881"}"/>` +
                    text(
                      15 + j * 69,
                      108,
                      v === "break" && j === 3
                        ? "BREAK"
                        : j % 2
                          ? "Close"
                          : "Wide",
                      12,
                    ),
                )
                .join(""),
          ),
        "Alternation creates the baseline beat. Disrupting timing or the established visual pattern creates contrast and surprise.",
        "Unchanged timing and alternation preserve affinity rather than marking a disruption.",
        "W9S18 p53",
      ),
    ]);
  STUDIOS["pillars"] = (c, m, p, done) => {
    const names = [
      "Space",
      "Line",
      "Shape",
      "Tone",
      "Color",
      "Movement",
      "Rhythm",
    ];
    const stages = [
      action(
        "Decompose one complete ad",
        "A frame has several visual ingredients. Start by changing the brightness of the signup action.",
        [
          ["tone", "Make the action lighter"],
          ["move", "Move the hiker"],
        ],
        "tone",
        (v) =>
          ad({
            cta: v === "tone" ? "#e9efd7" : "#4e7368",
            motion: v === "move" ? "object" : undefined,
          }),
        "Tone is light and dark. The same complete page also contains space, lines, shapes, color, movement, and rhythm.",
        "Moving the hiker changes movement. Brightening a still button changes tone.",
        "W8S16 p19-20, p49",
      ),
      action(
        "A second intervention, same picture",
        "Now guide attention through the arrangement of lines, keeping the product and page intact.",
        [
          ["line", "Lead the trail toward the product"],
          ["hue", "Change only the product hue"],
        ],
        "line",
        (v) =>
          ad({
            trail: v === "line" ? "product" : "left",
            trace: v === "line",
            accent: v === "hue" ? "#7aa7dd" : undefined,
          }),
        "Line is one pillar; its arrangement helps guide attention. Different ingredients give different ways to affect one image.",
        "A hue change uses color. It does not change the lines guiding the eye.",
        "W8S16 p37-46",
      ),
      {
        title: "Reconstruct the whole framework",
        goal: "Try naming all seven before opening the bank. Then reveal the shuffled cues and select exactly the seven pillars.",
        recall: true,
        options: [...names, "Contrast", "Affinity", "Conversion", "Headline"],
        valid: (picked) =>
          Array.isArray(picked) &&
          picked.length === 7 &&
          names.every((name) => picked.includes(name)),
        draw: () => ad({ trace: true }),
        why: "This was cued reconstruction: space, line, shape, tone, color, movement, rhythm. Contrast and affinity are controls, not extra pillars.",
        wrong:
          "Separate ingredients from controls and outcomes. Select seven, including the still-image ingredients and the time-based ones.",
        cite: "W8S16 p19-20",
      },
      action(
        "Use the framework rather than just naming it",
        "For a calm page with one clear action, coordinate two interventions.",
        [
          ["combine", "Similar surroundings, brighter action"],
          ["scatter", "Conflicting changes everywhere"],
        ],
        "combine",
        (v) =>
          ad(
            v === "scatter"
              ? {
                  sky: "#9d4d6d",
                  land: "#7d963f",
                  accent: "#5da6d9",
                  motion: "object",
                  trace: true,
                }
              : {
                  sky: "#29494c",
                  land: "#3c6260",
                  accent: "#8fb3a4",
                  cta: "#f0d89e",
                },
          ),
        "The pillars are what you adjust. Contrast and affinity are how you adjust them to guide attention and emotional response.",
        "Naming all seven does not justify using all at maximum intensity. Coordinate them around the page's goal.",
        "W8S16 p20",
      ),
    ];
    return workshop("pillars", c, m, p, done, stages);
  };
})();
