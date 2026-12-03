// Teaching examples are illustrative applications of the cited lecture concepts.
const LAB_IDS = [
  "pillars",
  "contrast-affinity",
  "linear-motif",
  "color",
  "color-story",
  "movement",
  "rhythm",
  "funnel",
  "persona",
  "hero",
  "media",
  "fb-ad",
  "funnel-stages",
  "super-ads",
  "audiences",
  "zero-budget",
  "ctr",
  "cvr",
];

const LAB_CHECKS = {
  pillars: {
    q: "In this picture, making the button LIGHTER changes which pillar?",
    o: ["Tone", "Movement", "Rhythm"],
    a: 0,
    e: "Tone is lightness and darkness. A brighter button changes tone even when its shape and position stay the same.",
  },
  "contrast-affinity": {
    q: "Switch between the two designs. Why is the orange button easier to find?",
    o: [
      "It differs from its surroundings",
      "Every element has the same color",
      "The page has more words",
    ],
    a: 0,
    e: "Contrast means difference. A distinct button draws attention; similar surrounding elements create affinity.",
  },
  "linear-motif": {
    q: "Set the lines to Diagonal. What are they doing for the signup button?",
    o: [
      "Leading your eye toward it",
      "Hiding it behind a flat pattern",
      "Changing the product's price",
    ],
    a: 0,
    e: "The arrangement of lines is a linear motif. Their direction can guide the eye to the important object.",
  },
  color: {
    q: "Move Saturation to 0. What changes?",
    o: [
      "The color becomes gray",
      "The square changes position",
      "The hue becomes a complementary pair",
    ],
    a: 0,
    e: "Saturation controls color purity. At zero saturation, the hue disappears into gray.",
  },
  "color-story": {
    q: "Choose Complementary. Why does the button stand apart from the page?",
    o: [
      "Its hue is opposite the page hue",
      "Both hues are neighbors",
      "The button has no color",
    ],
    a: 0,
    e: "Complementary colors sit opposite each other on the wheel and make a higher-contrast pair.",
  },
  movement: {
    q: "Compare Same direction and Conflicting. Which would fit a calm meditation ad?",
    o: [
      "Same direction and matched pace",
      "Conflicting directions",
      "Sudden direction changes throughout",
    ],
    a: 0,
    e: "Consistent movement creates affinity, flow, and stability. Conflicting movement creates contrast and tension.",
  },
  rhythm: {
    q: "Choose Broken pattern. What makes the changed bar noticeable?",
    o: [
      "It breaks an established repetition",
      "It removes every repeated element",
      "It makes all spacing identical",
    ],
    a: 0,
    e: "A repeated pattern establishes an expectation. Breaking it creates contrast in rhythm and draws attention.",
  },
  funnel: {
    q: "Tap through the page. Which section gives the visitor an immediate next action after the hero?",
    o: [
      "CTA 1, the first signup button",
      "The mission, before the product",
      "A list of unrelated products",
    ],
    a: 0,
    e: "Swain's composition puts CTA 1 after the hero, then benefits, surprise, use case, mission, and CTA 2.",
  },
  persona: {
    q: "Switch from the student to the restaurant manager. Why does the headline change?",
    o: [
      "Their specific goals and pains differ",
      "A persona is just an age bracket",
      "Every audience needs identical features",
    ],
    a: 0,
    e: "A persona models a group of real users. Their needs, behaviors, and pain points shape features and messages.",
  },
  hero: {
    q: "In the storyboard, who gets from a problem to a better life?",
    o: ["The customer", "The logo", "The investor"],
    a: 0,
    e: "The customer is the hero, the problem is the villain, and the product or brand helps as the guide.",
  },
  media: {
    q: "Choose Friend shares. Who controls that free exposure?",
    o: [
      "The friend, so it is earned",
      "The brand, so it is owned",
      "An ad auction, so it is paid",
    ],
    a: 0,
    e: "A free share by another person is earned media. The brand's own page is owned; a purchased ad is paid.",
  },
  "fb-ad": {
    q: "Find the picture and the headline. Which is the viewer's usual attention order in Swain's model?",
    o: [
      "Image, headline, then primary text",
      "Description, page name, then image",
      "Primary text, CTA, then image",
    ],
    a: 0,
    e: "Physical layout and attention order differ: primary text sits above the image, but the image attracts attention first.",
  },
  "funnel-stages": {
    q: "Choose Left checkout. What should this person see next?",
    o: [
      "A clear offer with proof and a purchase action",
      "Only a broad introduction to the problem",
      "An unrelated audience survey",
    ],
    a: 0,
    e: "Someone who abandoned checkout is a hot lead. BOFU aims to drive action with direct offers and proof.",
  },
  "super-ads": {
    q: "Reveal all three lines. Why combine hook, reason, and offer in one ad?",
    o: [
      "A small validation budget can cover several funnel jobs",
      "It means no audience targeting is needed",
      "It guarantees every viewer buys",
    ],
    a: 0,
    e: "A Super Ad is a TOFU ad that incorporates MOFU and BOFU elements, useful when validation budgets are small.",
  },
  audiences: {
    q: "Choose Lookalike. Are the people on the right existing email subscribers?",
    o: [
      "No, they are NEW people resembling the seed group",
      "Yes, it is the same subscriber list",
      "No, they were picked only by age",
    ],
    a: 0,
    e: "A Custom Audience uses your own interaction data. A Lookalike uses that seed to find new similar people.",
  },
  "zero-budget": {
    q: "Choose Community. Why use a different tracked link for each source?",
    o: [
      "To see which source brought visitors and signups",
      "To make every click count as an email",
      "To guarantee that friends represent the market",
    ],
    a: 0,
    e: "Separate source links connect traffic to outcomes. Count real target-audience visitors, then authentic emails.",
  },
  ctr: {
    q: "The grid represents 100 impressions. Set clicks to 3. What is the CTR tier?",
    o: ["3%, Excellent", "30%, Average", "0.3%, Needs Revision"],
    a: 0,
    e: "3 clicks / 100 impressions x 100 = 3%. Swain's Excellent tier starts at 3%.",
  },
  cvr: {
    q: "The grid represents 100 page visitors. Set signups to 20. What does 20% describe?",
    o: [
      "20 of the visitors gave an email",
      "20 of all ad impressions became visitors",
      "The product makes 20% profit",
    ],
    a: 0,
    e: "CVR uses landing-page visitors as the denominator. It measures intent; 20% is Swain's course validation threshold.",
  },
};

function makeLab(id, onInteract = () => {}) {
  if (!LAB_IDS.includes(id)) throw new Error("Unknown visual lab: " + id);
  if (!document.getElementById("lab-style")) {
    const style = document.createElement("style");
    style.id = "lab-style";
    style.textContent = `.vlab{width:100%;min-width:0;text-align:left}.vlab .vscene{width:100%;max-width:420px;margin:auto;background:#121b20;border:1px solid #ffffff1f;border-radius:12px;overflow:hidden}.vlab svg{display:block;width:100%;height:auto;max-height:180px}.vlab .vcontrols{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px}.vlab .vcontrols button{padding:6px 10px;border:1px solid #ffffff35;border-radius:8px;font-size:14px;line-height:1.3;background:#ffffff08;color:#eee}.vlab .vcontrols button[aria-pressed=true]{border-color:#f4b24a;background:#f4b24a25;color:#f4b24a}.vlab .vnote{font-size:15px;line-height:1.4;margin:10px 0 0;color:#e5e1d8;min-height:2.8em}.vlab .vrange{display:grid;grid-template-columns:82px 1fr 35px;gap:7px;align-items:center;width:100%;font-size:14px}.vlab input[type=range]{width:100%;min-width:0;accent-color:#f4b24a}.vlab .vtrack{animation:lab-travel 3s linear infinite}.vlab .vreverse{animation-name:lab-travel-mirrored}.vlab .vpulse{animation:lab-pulse 1.6s ease-in-out infinite}@keyframes lab-travel{0%{transform:translateX(0)}50%{transform:translateX(110px)}100%{transform:translateX(0)}}@keyframes lab-travel-mirrored{0%{transform:translateX(110px)}50%{transform:translateX(0)}100%{transform:translateX(110px)}}@keyframes lab-pulse{0%,100%{opacity:.4}50%{opacity:1}}@media(prefers-reduced-motion:reduce){.vlab .vtrack,.vlab .vpulse{animation:none}}`;
    document.head.appendChild(style);
  }
  const host = document.createElement("div");
  host.className = "vlab";
  const scene = document.createElement("div");
  scene.className = "vscene";
  const controls = document.createElement("div");
  controls.className = "vcontrols";
  const note = document.createElement("p");
  note.className = "vnote";
  note.setAttribute("aria-live", "polite");
  host.append(scene, controls, note);
  const ink = "#eee8df",
    muted = "#b0b9bd",
    amber = "#f4b24a",
    teal = "#6bd8c1";
  const svg = (body) =>
    `<svg viewBox="0 0 360 180" role="img" aria-label="Interactive ${id.replaceAll("-", " ")} teaching example" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">${body}</svg>`;
  const text = (x, y, label, size = 13, color = ink, anchor = "middle") =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}">${label}</text>`;
  const rect = (x, y, w, h, fill, rx = 7) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
  const person = (x, y, color = teal) =>
    `<circle cx="${x}" cy="${y}" r="8" fill="${color}"/><path d="M${x - 12} ${y + 27}q0-23 12-23t12 23" fill="${color}"/>`;
  const arrow = (x, y, w = 50) =>
    `<path d="M${x} ${y}h${w}m-8-5 8 5-8 5" fill="none" stroke="${muted}" stroke-width="2"/>`;
  function choose(options, render, initial = 0) {
    let current = initial;
    options.forEach((label, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.onclick = (e) => {
        e.stopPropagation();
        current = index;
        paint();
        onInteract();
      };
      controls.appendChild(button);
    });
    function paint() {
      [...controls.children].forEach((b, i) =>
        b.setAttribute("aria-pressed", String(i === current)),
      );
      const out = render(current);
      scene.innerHTML = svg(out[0]);
      note.textContent = out[1];
    }
    paint();
  }
  function range(label, min, max, value, render) {
    const row = document.createElement("label");
    row.className = "vrange";
    const name = document.createElement("span");
    name.textContent = label;
    const input = document.createElement("input");
    input.type = "range";
    input.min = min;
    input.max = max;
    input.value = value;
    input.setAttribute("aria-label", label);
    const output = document.createElement("output");
    output.textContent = value;
    input.oninput = (e) => {
      e.stopPropagation();
      output.textContent = input.value;
      render(Number(input.value));
      onInteract();
    };
    row.append(name, input, output);
    controls.appendChild(row);
    return input;
  }
  const page = (button, background = "#214e49") =>
    rect(40, 14, 280, 152, background) +
    text(180, 43, "Dinner, split fairly", 19) +
    rect(78, 59, 204, 7, "#ffffff40") +
    rect(96, 74, 168, 7, "#ffffff28") +
    rect(100, 105, 160, 39, button) +
    text(180, 130, "Start a split", 15, button === amber ? "#201705" : ink);
  switch (id) {
    case "pillars": {
      const labels = [
        "Space",
        "Line",
        "Shape",
        "Tone",
        "Color",
        "Movement",
        "Rhythm",
      ];
      const notes = [
        "Space: the gaps and arrangement around objects change how a frame feels.",
        "Line: a diagonal can lead your eye to an important object.",
        "Shape: rounded and pointed silhouettes create different visual feelings.",
        "Tone: brightness and darkness separate the subject from the background.",
        "Color: hue and saturation change attention and emotional tone.",
        "Movement: a moving object attracts your attention before a still one.",
        "Rhythm: repeated shapes establish a pattern; breaking it attracts attention.",
      ];
      choose(labels, (i) => {
        let art = rect(22, 18, 316, 144, "#20323b");
        if (i === 0)
          art += rect(48, 58, 70, 70, teal) + rect(235, 65, 65, 56, amber);
        if (i === 1)
          art +=
            `<path d="M45 140L245 65" stroke="${amber}" stroke-width="5"/>` +
            rect(245, 45, 65, 42, teal);
        if (i === 2)
          art += `<circle cx="110" cy="90" r="42" fill="${teal}"/><path d="M245 39l47 103h-94z" fill="${amber}"/>`;
        if (i === 3)
          art +=
            rect(64, 56, 95, 75, "#62676b") + rect(201, 56, 95, 75, "#f4f3e9");
        if (i === 4)
          art +=
            rect(64, 56, 95, 75, "#6690ff") + rect(201, 56, 95, 75, "#ff8e5b");
        if (i === 5)
          art += `<path d="M50 95h225" stroke="#ffffff45" stroke-dasharray="5 5"/><circle class="vtrack" cx="75" cy="95" r="19" fill="${amber}"/>`;
        if (i === 6)
          art += [60, 108, 156, 210, 282]
            .map((x, j) =>
              rect(
                x,
                65,
                j === 3 ? 22 : 15,
                j === 3 ? 65 : 50,
                j === 3 ? amber : teal,
              ),
            )
            .join("");
        return [art, notes[i]];
      });
      break;
    }
    case "contrast-affinity":
      choose(["Similar button", "Distinct button"], (i) => [
        page(i ? amber : "#2a7169"),
        i
          ? "Difference creates contrast. The button stands out from the surrounding greens."
          : "Similarity creates affinity. The button blends into the calm, consistent page.",
      ]);
      break;
    case "linear-motif":
      choose(["Horizontal", "Diagonal"], (i) => {
        let art =
          rect(22, 18, 316, 144, "#20323b") +
          rect(238, 60, 86, 46, amber) +
          text(281, 88, "Sign up", 14, "#241a08");
        art += [0, 1, 2, 3]
          .map(
            (j) =>
              `<path d="M40 ${i ? 140 - j * 19 : 48 + j * 25}L${i ? 236 : 190} ${i ? 82 : 48 + j * 25}" stroke="${teal}" stroke-width="3" fill="none"/>`,
          )
          .join("");
        return [
          art,
          i
            ? "The diagonal lines converge toward the signup button. That arrangement guides the eye."
            : "Parallel horizontal lines repeat an orderly pattern, with less directional intensity.",
        ];
      });
      break;
    case "color": {
      const state = { h: 24, s: 80, l: 50 };
      const draw = () => {
        scene.innerHTML = svg(
          rect(30, 15, 300, 150, "#26353e") +
            rect(97, 35, 166, 104, `hsl(${state.h} ${state.s}% ${state.l}%)`) +
            text(
              180,
              160,
              `Hue ${state.h} | Saturation ${state.s} | Brightness ${state.l}`,
              12,
            ),
        );
        note.textContent =
          "Hue changes which color. Saturation changes vividness. Brightness changes light and dark. Move one slider at a time.";
      };
      range("Hue", 0, 360, state.h, (v) => {
        state.h = v;
        draw();
      });
      range("Saturation", 0, 100, state.s, (v) => {
        state.s = v;
        draw();
      });
      range("Brightness", 5, 95, state.l, (v) => {
        state.l = v;
        draw();
      });
      draw();
      break;
    }
    case "color-story":
      choose(["Analogous", "Complementary", "Story shift"], (i) => {
        if (i < 2)
          return [
            page(i ? "#ef815d" : "#62afa1", "#245e56"),
            i
              ? "Complementary hues sit opposite each other: green page, red-orange action. The difference adds tension and focus."
              : "Neighboring green and teal hues are analogous. They create continuity, calm, and flow.",
          ];
        return [
          ["Problem", "Turning point", "Better life"]
            .map(
              (x, j) =>
                rect(
                  14 + j * 117,
                  25,
                  108,
                  126,
                  ["#42576d", "#9b6f55", "#e6ad58"][j],
                ) + text(68 + j * 117, 155, x, 12),
            )
            .join(""),
          "Illustrative color arc: the palette changes as the customer's life changes. Color supports the story instead of decorating it.",
        ];
      });
      break;
    case "movement":
      choose(["Same direction", "Conflicting", "Camera push"], (i) => {
        let art = `<path d="M30 65h300M30 123h300" stroke="#ffffff35" stroke-dasharray="5 5"/>`;
        if (i < 2)
          art +=
            `<circle cx="65" cy="65" r="17" fill="${teal}" class="vtrack"/><circle cx="65" cy="123" r="17" fill="${amber}" class="vtrack ${i ? "vreverse" : ""}"/>` +
            arrow(130, 65) +
            (i
              ? `<path d="M230 123h-50m8-5-8 5 8 5" stroke="${muted}" fill="none" stroke-width="2"/>`
              : arrow(130, 123));
        else
          art =
            rect(95, 25, 170, 130, "#2c444f") +
            `<rect x="125" y="48" width="110" height="85" rx="7" fill="none" stroke="${amber}" stroke-width="3"/>` +
            person(180, 79) +
            text(180, 160, "Closer framing changes attention", 12);
        return [
          art,
          [
            "Matched direction and pace create affinity: continuity and flow. Arrows show the path even with animation reduced.",
            "Opposing movement creates contrast: conflict and tension. Compare the motion paths, not only speed.",
            "Camera movement is another source of movement. A push-in directs attention to the subject and can add intimacy or tension.",
          ][i],
        ];
      });
      break;
    case "rhythm":
      choose(["Regular pattern", "Broken pattern", "Fast tempo"], (i) => {
        const xs =
          i === 2
            ? Array.from({ length: 12 }, (_, j) => 35 + j * 25)
            : i === 1
              ? [35, 75, 115, 155, 220, 285]
              : [35, 85, 135, 185, 235, 285];
        return [
          xs
            .map((x, j) =>
              rect(
                x,
                45,
                i === 2 ? 9 : 20,
                i === 1 && j === 4 ? 100 : 70,
                i === 1 && j === 4 ? amber : teal,
              ),
            )
            .join("") +
            text(
              180,
              163,
              i === 2
                ? "More events in the same time = faster tempo"
                : "Read left to right",
              13,
            ),
          [
            "Consistent spacing and repeated shapes create affinity in rhythm: a predictable visual beat.",
            "The tall amber bar breaks the established beat. The change creates contrast and draws attention.",
            "Tempo means pace. Imagine each bar as an edit: more edits per second make a faster sequence.",
          ][i],
        ];
      });
      break;
    case "funnel": {
      const labels = [
        "Hero",
        "CTA 1",
        "Benefits",
        "Surprise",
        "Use case",
        "Mission",
        "CTA 2",
      ];
      const notes = [
        "An ad creates curiosity and sends someone to a landing page. The hero title and image set expectations.",
        "CTA means call to action: a clear next step. CTA 1 lets a ready visitor act immediately.",
        "Benefits show what the customer gains and fulfill expectations created by the hero.",
        "A surprising benefit breaks expectations and gives the reader another reason to care.",
        "A use case or testimonial helps the visitor imagine life with the product.",
        "The mission or brand story gives people a larger reason to connect.",
        "CTA 2 gives a convinced reader a final action, such as reserving the product.",
      ];
      choose(labels, (i) => [
        labels
          .map(
            (x, j) =>
              rect(94, 7 + j * 24, 172, 20, j === i ? amber : "#2b434c") +
              text(180, 21 + j * 24, x, 12, j === i ? "#211805" : ink),
          )
          .join("") + arrow(20, 90, 48),
        notes[i],
      ]);
      break;
    }
    case "persona":
      choose(["Student", "Restaurant manager"], (i) => [
        person(62, 55) +
          rect(105, 25, 235, 48, "#2b434c") +
          text(
            222,
            45,
            i ? "Goal: close tables quickly" : "Goal: split dinner fairly",
            13,
          ) +
          text(
            222,
            63,
            i ? "Pain: checkout delays" : "Pain: chasing friends",
            12,
            muted,
          ) +
          rect(35, 114, 290, 43, amber) +
          text(
            180,
            141,
            i
              ? "Faster checkout for your tables"
              : "Stop paying for everyone's dinner",
            14,
            "#241a08",
          ),
        i
          ? "A different user group has a different goal and pain. The message changes to match the manager's actual needs."
          : "A persona is a memorable model of similar real users: context, behaviors, goals, needs, and pain. It is more than an age range.",
      ]);
      break;
    case "hero": {
      const labels = [
        "Hero",
        "Problem",
        "Guide",
        "Plan",
        "Action",
        "Challenge",
        "Success",
      ];
      const details = [
        "A student wants a fair dinner split.",
        "Friends ordered different amounts.",
        "The split app helps as a guide.",
        "Photograph, assign items, request shares.",
        "The student photographs the receipt.",
        "The student assigns each person's items.",
        "Everyone pays fairly and returns to dinner.",
      ];
      choose(labels, (i) => [
        labels
          .map((x, j) =>
            rect(8 + j * 50, 16, 44, 12, j <= i ? amber : "#344951"),
          )
          .join("") +
          person(58, 76) +
          rect(101, 53, 241, 72, "#2b434c") +
          text(220, 78, labels[i], 18, amber) +
          text(220, 101, i === 2 ? "Brand = guide" : "Customer = hero", 13) +
          text(180, 159, `${i + 1} of 7 StoryBrand parts`, 13, muted),
        details[i] +
          " Campbell's broader journey is Departure, Initiation, Return. Show actions and challenges, then the changed life.",
      ]);
      break;
    }
    case "media":
      choose(["Brand website", "Friend shares", "Buy an ad"], (i) => [
        rect(15, 55, 95, 65, "#2b434c") +
          text(
            62,
            82,
            ["Your page", "Friend's post", "Paid placement"][i],
            12,
          ) +
          text(
            62,
            103,
            ["You control", "They choose", "You buy reach"][i],
            11,
            muted,
          ) +
          arrow(125, 88, 45) +
          person(202, 69) +
          arrow(230, 88, 32) +
          rect(274, 52, 76, 70, amber) +
          text(312, 91, ["OWNED", "EARNED", "PAID"][i], 13, "#241a08"),
        [
          "Owned media: channels the brand controls, including its site, blog, or own social account.",
          "Earned media: free attention from others, including shares, reviews, press, and mentions. A paid influencer would be paid instead.",
          "Paid media: purchased promotion, including ads, boosts, and sponsored posts. Paid can send people to owned; free shares then become earned.",
        ][i],
      ]);
      break;
    case "fb-ad": {
      const labels = [
        "Page name",
        "Primary text",
        "Image",
        "Headline",
        "Description",
        "CTA",
      ];
      const dims = [
        [45, 6, 270, 18],
        [45, 28, 270, 23],
        [45, 55, 270, 66],
        [45, 125, 190, 19],
        [45, 148, 190, 17],
        [245, 127, 70, 36],
      ];
      choose(labels, (i) => [
        dims
          .map(
            ([x, y, w, h], j) =>
              rect(x, y, w, h, j === i ? amber : "#2b434c") +
              text(
                x + w / 2,
                y + h / 2 + 4,
                labels[j],
                j === 2 ? 19 : 11,
                j === i ? "#241a08" : ink,
              ),
          )
          .join(""),
        [
          "The page name identifies who published the ad.",
          "Primary text sits above the image. It explains the message, but viewers usually notice the image and headline first.",
          "The image attracts attention FIRST. It needs to communicate before the viewer reads paragraphs.",
          "The headline is read SECOND, after the image. Primary text comes third.",
          "The description provides supporting detail below the headline.",
          "CTA means call to action. This button tells the viewer what to do next, such as Learn More.",
        ][i],
      ]);
      break;
    }
    case "funnel-stages":
      choose(["Never heard", "Visited site", "Left checkout"], (i) => [
        ["TOFU", "MOFU", "BOFU"]
          .map(
            (x, j) =>
              rect(
                35 + j * 110,
                25 + j * 20,
                100 - j * 13,
                85 - j * 5,
                j === i ? amber : "#2b434c",
              ) +
              text(85 + j * 104, 62 + j * 20, x, 16, j === i ? "#241a08" : ink),
          )
          .join(""),
        [
          "TOFU = top of funnel. Cold people need attention: useful, entertaining, or intriguing content that introduces the problem or possibility.",
          "MOFU = middle of funnel. Warm people need trust: explain the solution with education, demonstrations, and persuasive proof.",
          "BOFU = bottom of funnel. Hot leads need a clear action: a relevant offer, proof, and a direct purchase or signup request.",
        ][i],
      ]);
      break;
    case "super-ads":
      choose(["Hook", "Add reason", "Add offer"], (i) => [
        rect(30, 10, 300, 160, "#223a43") +
          rect(52, 29, 256, 32, amber) +
          text(180, 50, "Beat the heat", 18, "#241a08") +
          (i > 0
            ? rect(52, 71, 256, 32, teal) +
              text(180, 92, "Truly portable air conditioning", 14, "#10251f")
            : "") +
          (i > 1
            ? rect(52, 113, 256, 35, "#e6ddd0") +
              text(180, 135, "Sign up for a launch discount", 14, "#241a08")
            : ""),
        [
          "TOFU hook: attract attention. Swain's example begins with the customer's desire to beat the heat.",
          "Add MOFU: a reason this product is the right choice. Here, portability explains the value.",
          "Add BOFU: a clear action with an offer. One TOFU ad now performs several funnel jobs, useful on a small validation budget.",
        ][i],
      ]);
      break;
    case "audiences":
      choose(["Core", "Custom", "Lookalike"], (i) => [
        rect(12, 33, 122, 117, "#2b434c") +
          text(
            73,
            58,
            ["Traits you select", "Your own data", "Custom seed"][i],
            13,
          ) +
          [0, 1, 2]
            .map((j) => person(43 + j * 30, 80, j === 1 ? amber : teal))
            .join("") +
          arrow(145, 90, 45) +
          rect(207, 33, 140, 117, "#2b434c") +
          text(
            277,
            58,
            ["Matching people", "Known people", "NEW similar people"][i],
            12,
          ) +
          [0, 1, 2]
            .map((j) => person(240 + j * 32, 80, i === 2 ? "#89a9fb" : teal))
            .join(""),
        [
          "Core: manually select demographics, interests, and behaviors. Use it to test a persona when you have no customer data.",
          "Custom: use your email list, site visitors, or other interaction data. Reach known people again, or exclude existing customers.",
          "Lookalike: Meta finds NEW people who resemble your Custom Audience seed. Start at the closest-matching 1 to 2% audience in Swain's guidance.",
        ][i],
      ]);
      break;
    case "zero-budget":
      choose(["Content", "Creator", "Organic social", "Community"], (i) => [
        rect(16, 39, 102, 98, ["#4a4768", "#315e59", "#4f5a36", "#604d35"][i]) +
          text(
            67,
            80,
            [
              "Useful article",
              "Relevant creator",
              "Your own post",
              "Niche group",
            ][i],
            12,
          ) +
          text(67, 104, "$0 ad spend", 12, amber) +
          arrow(129, 90, 34) +
          rect(177, 44, 76, 90, "#2b434c") +
          text(215, 76, `Link ${i + 1}`, 14) +
          text(215, 101, "tracked", 12, muted) +
          arrow(260, 90, 24) +
          rect(294, 53, 55, 74, teal) +
          text(322, 84, "Page", 13, "#12251f") +
          text(322, 105, "emails", 11, "#12251f"),
        [
          "Content marketing: helpful content can bring real target users to your page. Track its link separately.",
          "Dream 100: identify who holds your target users' attention, build the relationship, then ask. A free feature or interview can earn sharing.",
          "Organic social: post without buying distribution. Give this source its own link so you can trace the outcome.",
          "Community engagement: add value in relevant groups before sharing. Count actual target visitors and emails, not just friendly likes.",
        ][i],
      ]);
      break;
    case "ctr":
    case "cvr": {
      const isCTR = id === "ctr";
      let count = isCTR ? 1 : 10;
      const draw = () => {
        // W13S25 p11-14 defines rates as fractions times 100; 100 dots make each highlighted dot one percentage point.
        const dots = Array.from(
          { length: 100 },
          (_, j) =>
            `<circle cx="${14 + (j % 20) * 12}" cy="${25 + Math.floor(j / 20) * 25}" r="4" fill="${j < count ? amber : "#40535c"}"/>`,
        ).join("");
        scene.innerHTML = svg(
          dots +
            text(301, 63, `${count}%`, 32, amber) +
            text(301, 88, isCTR ? "CTR" : "CVR", 15) +
            text(
              180,
              165,
              isCTR
                ? `${count} clicks / 100 impressions x 100`
                : `${count} emails / 100 visitors x 100`,
              14,
            ),
        );
        const tier = isCTR
          ? count >= 3
            ? "Excellent"
            : count >= 2
              ? "High"
              : count >= 1
                ? "Average"
                : "Needs revision"
          : count >= 20
            ? "High, validated"
            : count >= 11
              ? "Medium, promising"
              : "Needs revision";
        note.textContent = isCTR
          ? `An impression is one ad display. An amber dot clicked. ${count} of 100 = ${count}%. Swain's tier: ${tier}. CTR measures INTEREST.`
          : `A visitor arrived on the page. An amber dot gave an authentic email. ${count} of 100 = ${count}%. Swain's tier: ${tier}. CVR measures INTENT.`;
      };
      range(isCTR ? "Clicks" : "Signups", 0, isCTR ? 10 : 50, count, (v) => {
        count = v;
        draw();
      });
      draw();
      break;
    }
  }
  host.addEventListener("click", (e) => e.stopPropagation());
  return host;
}
