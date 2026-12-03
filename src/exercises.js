function renderExercise(task, onResult, onPeek = () => {}, options = {}) {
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
  function submit(ok, detail = {}) {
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
    onResult(ok, detail);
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
  if (task.type === "bundle") {
    const responses = { ...(options.responses || {}) };
    const changed = () =>
      options.onChange?.(JSON.parse(JSON.stringify(responses)));
    const drawing = task.svg && svgMarkup(task.svg);
    if (drawing) {
      drawing.style.width = "100%";
      drawing.style.height = "auto";
      stage.appendChild(drawing);
    }
    const fields = create("div", "ex-bundle");
    stage.appendChild(fields);
    task.parts.forEach((part, position) => {
      const group = create("fieldset", "ex-bundle-part");
      group.dataset.part = part.id;
      group.style.cssText =
        "border:1px solid #ffffff30;border-radius:9px;padding:12px;margin:14px 0;min-width:0";
      group.appendChild(create("legend", "", `${position + 1}. ${part.label}`));
      if (part.type === "number") {
        const input = create("input");
        input.type = "number";
        input.inputMode = "decimal";
        input.step = "any";
        input.dataset.field = part.id;
        input.setAttribute("aria-label", part.label);
        input.value = responses[part.id] ?? "";
        input.oninput = () => {
          responses[part.id] = input.value;
          changed();
        };
        group.appendChild(input);
      } else if (part.type === "choice") {
        const select = create("select");
        select.dataset.field = part.id;
        select.setAttribute("aria-label", part.label);
        select.appendChild(new Option("Choose", ""));
        shuffle(part.o.map((label, index) => ({ label, index }))).forEach(
          ({ label, index }) =>
            select.appendChild(new Option(label, String(index))),
        );
        select.value = responses[part.id] ?? "";
        select.onchange = () => {
          responses[part.id] = select.value;
          changed();
        };
        group.appendChild(select);
      } else if (part.type === "set") {
        const selected = new Set(
          Array.isArray(responses[part.id]) ? responses[part.id] : [],
        );
        shuffle(part.o.map((label, index) => ({ label, index }))).forEach(
          ({ label, index }) => {
            const choice = button(label, () => {
              selected.has(index)
                ? selected.delete(index)
                : selected.add(index);
              choice.setAttribute("aria-pressed", String(selected.has(index)));
              responses[part.id] = [...selected];
              changed();
            });
            choice.dataset.setItem = String(index);
            choice.setAttribute("aria-pressed", String(selected.has(index)));
            group.appendChild(choice);
          },
        );
      } else if (part.type === "order") {
        let order = Array.isArray(responses[part.id])
          ? [...responses[part.id]]
          : [];
        const sequence = create("div", "ex-sequence");
        const bank = create("div");
        const orderItems = shuffle(
          part.items.map((label, index) => ({ label, index })),
        );
        function paintOrder() {
          sequence.replaceChildren();
          bank.replaceChildren();
          order.forEach((index, slot) => {
            const item = button(`${slot + 1}. ${part.items[index]}`, () => {
              order.splice(slot, 1);
              responses[part.id] = [...order];
              changed();
              paintOrder();
            });
            item.dataset.slot = String(slot);
            sequence.appendChild(item);
          });
          orderItems.forEach(({ label, index }) => {
            const item = button(label, () => {
              order.push(index);
              responses[part.id] = [...order];
              changed();
              paintOrder();
            });
            item.dataset.orderItem = String(index);
            item.disabled = order.includes(index);
            bank.appendChild(item);
          });
        }
        group.append(sequence, bank);
        paintOrder();
      }
      fields.appendChild(group);
    });
    check(() => {
      const incomplete = task.parts.some((part) => {
        const value = responses[part.id];
        if (part.type === "set")
          return (
            !Array.isArray(value) ||
            !value.length ||
            new Set(value).size !== value.length ||
            value.some(
              (index) =>
                !Number.isInteger(index) || index < 0 || index >= part.o.length,
            )
          );
        if (part.type === "order")
          return (
            !Array.isArray(value) ||
            value.length !== part.items.length ||
            new Set(value).size !== value.length ||
            value.some(
              (index) =>
                !Number.isInteger(index) ||
                index < 0 ||
                index >= part.items.length,
            )
          );
        if (part.type === "number")
          return (
            value === undefined ||
            String(value).trim() === "" ||
            !Number.isFinite(Number(value))
          );
        if (part.type === "choice")
          return (
            value === undefined ||
            String(value).trim() === "" ||
            !Number.isInteger(Number(value)) ||
            Number(value) < 0 ||
            Number(value) >= part.o.length
          );
        return value === undefined || String(value).trim() === "";
      });
      if (incomplete) {
        error.textContent = "Complete every part before checking the case.";
        return;
      }
      const components = task.parts.map((part) => {
        const value = responses[part.id];
        let ok;
        if (part.type === "number")
          ok =
            Number.isFinite(Number(value)) &&
            Math.abs(Number(value) - part.answer) <= (part.tolerance ?? 0.01);
        else if (part.type === "choice") ok = Number(value) === part.a;
        else if (part.type === "set")
          ok =
            value.length === part.answers.length &&
            part.answers.every((index) => value.includes(index));
        else ok = value.every((index, slot) => index === slot);
        return { id: part.id, skill: part.skill, ok };
      });
      const detail = create("div", "ex-components");
      components.forEach((component, index) =>
        detail.appendChild(
          create(
            "p",
            "",
            `${component.ok ? "Correct" : "Revisit"}: ${task.parts[index].label}`,
          ),
        ),
      );
      host.appendChild(detail);
      submit(
        components.every((component) => component.ok),
        { components, responses: JSON.parse(JSON.stringify(responses)) },
      );
    });
  } else if (task.type === "tap") {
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
  } else if (task.type === "recall") {
    // Free recall of a list (e.g. the 7 visual components). Order does not matter.
    const norm = (v) => String(v).toLowerCase().replace(/[^a-z0-9%+]+/g, " ").trim();
    const hits = (typed, item) => {
      const t = norm(typed);
      if (!t) return false;
      return item.accept.some((a) => {
        const n = norm(a);
        return t === n || (n.length >= 4 && (t.includes(n) || (t.length >= 4 && n.includes(t))));
      });
    };
    stage.appendChild(create("p", "ex-givens", `Type all ${task.items.length} from memory, any order.`));
    const inputs = task.items.map((_, index) => {
      const input = create("input");
      input.type = "text";
      input.autocomplete = "off";
      input.setAttribute("aria-label", `Item ${index + 1}`);
      input.placeholder = `${index + 1}.`;
      input.style.margin = "4px 0";
      stage.appendChild(input);
      return input;
    });
    const assess = () => {
      if (inputs.every((input) => !input.value.trim())) {
        error.textContent = "Type at least one item first.";
        return;
      }
      const found = new Set();
      inputs.forEach((input) => {
        const index = task.items.findIndex((item, i) => !found.has(i) && hits(input.value, item));
        if (index >= 0) found.add(index);
      });
      const missed = task.items.filter((_, i) => !found.has(i)).map((item) => item.label);
      const report = create("p", "ex-givens");
      report.textContent = missed.length
        ? `Got ${found.size} of ${task.items.length}. Missed: ${missed.join(", ")}.`
        : `All ${task.items.length}: ${task.items.map((item) => item.label).join(", ")}.`;
      host.appendChild(report);
      submit(missed.length === 0, { missed });
    };
    // Cue ladder: first letters keep it recall, not recognition; counts as assisted so it returns later.
    host.appendChild(button("Show first letters (counts as assisted)", () => {
      if (submitted || peeked) return;
      peeked = true;
      inputs.forEach((input, i) => (input.placeholder = `${i + 1}. ${task.items[i].label.charAt(0)}...`));
      onPeek();
    }, "ex-help"));
    check(assess);
    inputs[inputs.length - 1].addEventListener("keydown", (event) => {
      if (event.key === "Enter") { event.preventDefault(); assess(); }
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
