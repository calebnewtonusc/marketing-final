function renderExercise(task, onResult, onPeek = () => {}) {
  if (!document.getElementById("exercise-style")) {
    const style = document.createElement("style");
    style.id = "exercise-style";
    style.textContent = `.exercise-card{width:100%;min-width:0;text-align:left}.exercise-card h3{font-size:20px;line-height:1.35;margin:0 0 14px}.exercise-card button,.exercise-card select,.exercise-card input{font:inherit;min-height:44px}.exercise-card button{cursor:pointer}.exercise-card button:disabled{cursor:default}.exercise-card .ex-stage{margin:12px 0}.exercise-card .ex-option{display:block;width:100%;margin:8px 0;padding:12px;border:1px solid #ffffff35;border-radius:9px;background:#ffffff08;color:inherit;text-align:left;line-height:1.4}.exercise-card .ex-option:focus-visible,.exercise-card select:focus-visible,.exercise-card input:focus-visible{outline:2px solid #f4b24a;outline-offset:3px}.exercise-card .ex-option svg{display:block;width:100%;height:auto;max-height:150px}.exercise-card .ex-option[aria-pressed=true]{border-color:#f4b24a;background:#f4b24a20}.exercise-card .ex-result{padding:12px;border-radius:9px;border:1px solid #ffffff35;font-size:16px;line-height:1.45;margin:12px 0}.exercise-card .ex-result[data-ok=true]{border-color:#7bd88f}.exercise-card .ex-result[data-ok=false]{border-color:#ff7a66}.exercise-card .ex-hint{padding:10px 0;color:#e4d5b9;line-height:1.45;font-size:16px}.exercise-card .ex-help{font-size:14px;color:#c9c2b9;text-decoration:underline;margin-top:8px;line-height:1.4}.exercise-card .ex-check{padding:10px 18px;background:#f4b24a;color:#211805;border-radius:9px;font-weight:650;margin-top:12px}.exercise-card .ex-match{display:grid;grid-template-columns:minmax(80px,1fr) minmax(0,1.2fr);align-items:center;gap:10px;margin:10px 0;font-size:16px}.exercise-card select,.exercise-card input{width:100%;min-width:0;max-width:100%;background:#253139;color:#fff;border:1px solid #ffffff45;padding:8px;border-radius:7px}.exercise-card .ex-sequence{display:flex;flex-wrap:wrap;gap:7px;min-height:44px;padding:10px;background:#ffffff08;border-radius:9px}.exercise-card .ex-sequence span{background:#f4b24a20;padding:7px;border-radius:6px;font-size:14px}.exercise-card .ex-ad,.exercise-card .ex-landing{max-width:360px;margin:auto;padding:8px;background:#f1f2f3;color:#1d2429;border-radius:10px}.exercise-card .ex-target{width:100%;display:block;border:2px solid transparent;background:transparent;text-align:left;border-radius:5px;padding:8px;color:inherit;line-height:1.3}.exercise-card .ex-target:hover,.exercise-card .ex-target:focus-visible{border-color:#167e72;outline:none}.exercise-card .ex-ad-image{display:flex;align-items:center;justify-content:center;min-height:120px;background:#b7d6c9;border-radius:4px}.exercise-card .ex-ad-image svg{width:130px;height:90px}.exercise-card .ex-ad-foot{display:grid;grid-template-columns:1fr 95px;align-items:center;background:#e1e6e7}.exercise-card .ex-ad-small{font-size:14px}.exercise-card .ex-ad-cta{background:#c6cfd5;font-weight:650;text-align:center}.exercise-card .ex-landing{background:#153b36;color:#fff}.exercise-card .ex-landing .ex-target{text-align:center;border-color:#ffffff18}.exercise-card .ex-landing .ex-target:focus-visible,.exercise-card .ex-landing .ex-target:hover{border-color:#f4b24a}.exercise-card .ex-landing-action{background:#f4b24a!important;color:#211805!important;font-weight:650}.exercise-card .ex-error{color:#ffad9f;font-size:15px;line-height:1.4}.exercise-card .ex-cite{font-size:13px;color:#a9a297;margin:8px 0}.exercise-card .ex-choice-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:8px}.exercise-card .ex-color{height:76px;border-radius:6px;margin-bottom:8px;border:1px solid #ffffff35}.exercise-card .ex-label{font-size:14px;display:block;margin-top:6px}.exercise-card .ex-givens{font-size:16px;line-height:1.45;color:#d3d0c9;white-space:pre-wrap}`;
    document.head.appendChild(style);
  }
  const escape = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (character) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[character],
    );
  const create = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };
  const shuffle = (values) => {
    const result = [...values];
    for (let index = result.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [result[index], result[other]] = [result[other], result[index]];
    }
    return result;
  };
  const host = create("div", "exercise-card");
  host.dataset.exerciseId = task.id;
  host.appendChild(create("h3", "", task.q));
  if (task.givens) host.appendChild(create("p", "ex-givens", task.givens));
  const stage = create("div", "ex-stage");
  host.appendChild(stage);
  const error = create("p", "ex-error");
  error.setAttribute("role", "alert");
  host.appendChild(error);
  let submitted = false,
    peeked = false;
  function submit(ok) {
    if (submitted) return;
    submitted = true;
    error.textContent = "";
    host
      .querySelectorAll("button,input,select")
      .forEach((control) => (control.disabled = true));
    const result = create("div", "ex-result");
    result.dataset.ok = String(ok);
    result.setAttribute("role", "status");
    result.appendChild(create("strong", "", ok ? "Correct. " : "Not yet. "));
    result.appendChild(
      document.createTextNode(
        task.why || "Review the lesson and try a fresh attempt.",
      ),
    );
    host.appendChild(result);
    onResult(ok);
  }
  function button(label, handler, className = "ex-option") {
    const element = create("button", className, label);
    element.type = "button";
    element.onclick = (event) => {
      event.stopPropagation();
      handler();
    };
    return element;
  }
  function check(handler) {
    host.appendChild(button("Check answer", handler, "ex-check"));
  }
  function svgMarkup(markup) {
    // Authored exercise-bank SVG is still restricted to inert local drawing primitives.
    const parsed = new DOMParser().parseFromString(
      String(markup),
      "image/svg+xml",
    );
    const svg = parsed.documentElement;
    if (svg.localName !== "svg" || parsed.querySelector("parsererror"))
      return null;
    const allowed = new Set([
      "svg",
      "g",
      "path",
      "rect",
      "circle",
      "ellipse",
      "line",
      "polyline",
      "polygon",
      "text",
      "tspan",
      "defs",
      "linearGradient",
      "radialGradient",
      "stop",
      "clipPath",
      "title",
      "desc",
    ]);
    for (const element of [...svg.querySelectorAll("*")])
      if (!allowed.has(element.localName)) element.remove();
    for (const element of [svg, ...svg.querySelectorAll("*")])
      for (const attribute of [...element.attributes]) {
        if (
          /^on/i.test(attribute.name) ||
          /href/i.test(attribute.name) ||
          attribute.name === "style" ||
          /url\(\s*(?!#)/i.test(attribute.value)
        )
          element.removeAttribute(attribute.name);
      }
    return document.importNode(svg, true);
  }
  if (task.type === "tap") {
    function target(id, html, className = "ex-target") {
      const element = button("", () => submit(id === task.answer), className);
      element.dataset.target = id;
      element.innerHTML = html;
      return element;
    }
    if (task.scene === "ad") {
      const ad = create("div", "ex-ad");
      ad.appendChild(
        target(
          "page",
          '<b>CoolTrail</b><br><span class="ex-ad-small">Sponsored</span>',
        ),
      );
      ad.appendChild(
        target(
          "primary",
          "Stay cool on your next adventure. Meet the portable fan made for life outside.",
        ),
      );
      ad.appendChild(
        target(
          "image",
          '<div class="ex-ad-image"><svg viewBox="0 0 130 90" aria-label="Product photo illustration: portable fan" role="img"><circle cx="65" cy="37" r="29" fill="#f4b24a"/><circle cx="65" cy="37" r="21" fill="#21483d"/><path d="M65 37q-5-25 13-13t-13 13q25-5 13 13t-13-13q5 25-13 13t13-13" fill="#9fdaca"/><rect x="58" y="64" width="14" height="14" rx="3" fill="#21483d"/><rect x="41" y="77" width="48" height="8" rx="4" fill="#21483d"/></svg></div>',
        ),
      );
      const foot = create("div", "ex-ad-foot"),
        copy = create("div");
      copy.appendChild(target("headline", "<b>Your breeze. Anywhere.</b>"));
      copy.appendChild(
        target(
          "description",
          '<span class="ex-ad-small">Lightweight. Rechargeable.</span>',
        ),
      );
      foot.append(copy, target("cta", "Learn More", "ex-target ex-ad-cta"));
      ad.appendChild(foot);
      stage.appendChild(ad);
    } else if (task.scene === "landing") {
      const landing = create("div", "ex-landing");
      const sections = [
        [
          "hero",
          '<b>Dinner, split fairly.</b><br><span class="ex-ad-small">A simpler way to share the bill.</span>',
        ],
        ["cta1", "Get early access"],
        [
          "benefits",
          '<b>Pay for your own meal</b><br><span class="ex-ad-small">Choose your items. See your share.</span>',
        ],
        [
          "surprise",
          '<b>Even the receipt does the work</b><br><span class="ex-ad-small">A photo becomes an itemized split.</span>',
        ],
        [
          "usecase",
          '<b>Friday dinner, without the follow-up</b><br><span class="ex-ad-small">See your group settle in a few taps.</span>',
        ],
        [
          "mission",
          '<b>More time together.</b><br><span class="ex-ad-small">Less time chasing payments.</span>',
        ],
        ["cta2", "Reserve your place"],
      ];
      for (const [id, html] of sections)
        landing.appendChild(
          target(
            id,
            html,
            "ex-target" + (id.startsWith("cta") ? " ex-landing-action" : ""),
          ),
        );
      stage.appendChild(landing);
    } else {
      const grid = create("div", "ex-choice-grid");
      shuffle(task.choices || []).forEach((choice, index) => {
        const tile = button("", () => submit(choice.id === task.answer));
        tile.dataset.target = choice.id;
        if (choice.svg) {
          const drawing = svgMarkup(choice.svg);
          if (drawing) tile.appendChild(drawing);
        }
        if (choice.color) {
          const swatch = create("div", "ex-color");
          if (
            /^#[0-9a-f]{3,8}$/i.test(choice.color) ||
            /^(hsl|rgb)a?\([\d\s.,%+-]+\)$/i.test(choice.color)
          )
            swatch.style.backgroundColor = choice.color;
          tile.appendChild(swatch);
        }
        const label = create(
          "span",
          "ex-label",
          choice.label || `Picture ${index + 1}`,
        );
        tile.appendChild(label);
        tile.setAttribute("aria-label", choice.label || `Picture ${index + 1}`);
        grid.appendChild(tile);
      });
      stage.appendChild(grid);
    }
  } else if (task.type === "match") {
    const rightOptions = shuffle([
      ...new Set(task.pairs.map((pair) => pair[1])),
    ]);
    const fields = shuffle(
      task.pairs.map((pair, index) => ({ pair, index })),
    ).map(({ pair, index }) => {
      const row = create("label", "ex-match");
      row.appendChild(create("span", "", pair[0]));
      const select = create("select");
      select.setAttribute("aria-label", `Match ${pair[0]}`);
      select.dataset.pair = String(index);
      select.appendChild(new Option("Choose a match", ""));
      rightOptions.forEach((value) =>
        select.appendChild(new Option(value, value)),
      );
      row.appendChild(select);
      stage.appendChild(row);
      return { select, answer: pair[1] };
    });
    check(() => {
      if (fields.some((field) => !field.select.value)) {
        error.textContent = "Choose a match for each item first.";
        return;
      }
      submit(fields.every((field) => field.select.value === field.answer));
    });
  } else if (task.type === "order") {
    const sequence = create("div", "ex-sequence");
    sequence.setAttribute("aria-live", "polite");
    sequence.setAttribute("aria-label", "Your sequence");
    stage.appendChild(sequence);
    const pool = create("div");
    stage.appendChild(pool);
    let chosen = [];
    let positions = shuffle(task.items.map((_, index) => index));
    if (
      positions.length > 1 &&
      positions.every((value, index) => value === index)
    )
      positions.push(positions.shift());
    const paint = () => {
      sequence.replaceChildren(
        ...chosen.map((index, position) =>
          create("span", "", `${position + 1}. ${task.items[index]}`),
        ),
      );
      pool.replaceChildren();
      positions.forEach((index) => {
        if (!chosen.includes(index)) {
          const item = button(task.items[index], () => {
            chosen.push(index);
            paint();
          });
          item.dataset.orderItem = String(index);
          pool.appendChild(item);
        }
      });
    };
    paint();
    host.appendChild(
      button(
        "Start sequence over",
        () => {
          chosen = [];
          paint();
          error.textContent = "";
        },
        "ex-help",
      ),
    );
    check(() => {
      if (chosen.length !== task.items.length) {
        error.textContent = "Place every item in the sequence first.";
        return;
      }
      submit(chosen.every((value, index) => value === index));
    });
  } else if (task.type === "number") {
    const label = create(
      "label",
      "",
      task.unit ? `Your answer (${task.unit})` : "Your answer",
    );
    const input = create("input");
    input.type = "number";
    input.step = "any";
    input.inputMode = "decimal";
    input.setAttribute(
      "aria-label",
      task.unit ? `Your answer in ${task.unit}` : "Your answer",
    );
    label.appendChild(input);
    stage.appendChild(label);
    const assess = () => {
      const value = input.value.trim();
      if (!value || !Number.isFinite(Number(value))) {
        error.textContent = "Enter a number first.";
        return;
      }
      submit(
        Math.abs(Number(value) - Number(task.answer)) <=
          (task.tolerance ?? 0.01),
      );
    };
    check(assess);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        assess();
      }
    });
  } else if (task.type === "choice") {
    if (
      task.fig &&
      typeof FIG !== "undefined" &&
      typeof FIG[task.fig] === "function"
    ) {
      const figure = create("div");
      const rendered = FIG[task.fig]();
      if (typeof rendered === "string") {
        const drawing = svgMarkup(rendered);
        if (drawing) figure.appendChild(drawing);
      } else figure.appendChild(rendered);
      stage.appendChild(figure);
    }
    shuffle(task.o.map((label, index) => ({ label, index }))).forEach(
      ({ label, index }) => {
        const option = button(label, () => submit(index === task.a));
        option.dataset.answer = String(index);
        stage.appendChild(option);
      },
    );
  } else {
    stage.appendChild(
      create(
        "p",
        "ex-error",
        "This exercise could not load. Return to the lesson.",
      ),
    );
  }
  const help = button(
    "Help: show a hint (this attempt becomes assisted)",
    () => {
      if (submitted || peeked) return;
      peeked = true;
      help.disabled = true;
      host.appendChild(
        create(
          "p",
          "ex-hint",
          task.hint ||
            "Return to the lesson and compare the example with this question.",
        ),
      );
      onPeek();
    },
    "ex-help",
  );
  host.appendChild(help);
  if (task.cite) host.appendChild(create("p", "ex-cite", task.cite));
  host.addEventListener("click", (event) => event.stopPropagation());
  return host;
}
