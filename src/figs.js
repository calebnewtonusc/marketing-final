// Figures for lesson beats. Each returns an SVG string or a DOM node (interactive).
// font-weight 500 repeats on purpose: it is the one body weight in the type scale (Inter 500 for captions, 600 for labels).
// weight 800 is the one display weight for big numerals and step numbers, same scale as above.
// Ink on the #1f1c19 card: every meaning-carrying mark is a light ramp color, never a hairline token.
const INK = "#e9e2d6",
  SOFT = "#a59d92",
  DIMI = "#7a7268",
  A = "#f4b24a",
  T = "#5fc4b8",
  R = "#ff7a66",
  B = "#7aa7ff",
  L = "#b79cff",
  G = "#7bd88f";
const sv = (body, h = 200) =>
  `<svg viewBox="0 0 320 ${h}" role="img" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif">${body}</svg>`;
const tx = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" fill="${o.c || INK}" font-size="${o.s || 11}" font-weight="${o.w || 600}" text-anchor="${o.a || "middle"}">${s}</text>`;
const box = (x, y, w, h, c, o = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 8}" fill="${o.f || c + "26"}" stroke="${c}" stroke-width="${o.sw || 1.5}"/>`;
const arrowDef = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${SOFT}"/></marker></defs>`;
const arr = (x1, y1, x2, y2, c = SOFT) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.6" marker-end="url(#ah)"/>`;

function slider(label, min, max, val, step, on) {
  const w = document.createElement("label");
  w.className = "sl";
  w.innerHTML = `<span>${label}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}"><b></b>`;
  const i = w.querySelector("input");
  i.addEventListener("input", (e) => {
    e.stopPropagation();
    on(+i.value);
  });
  i.addEventListener("click", (e) => e.stopPropagation());
  w.addEventListener("click", (e) => e.stopPropagation());
  return w;
}

const FIG = {
  validationLoop: () => {
    const steps = [
      ["1. Idea", A],
      ["2. Mom Test talks w real ppl", T],
      ["3. Build a landing page", B],
      ["4. Send traffic (ads, posts)", L],
      ["5. Count emails + $ reserved", G],
      ["6. Dashboard: build or pivot", R],
    ];
    let s = arrowDef;
    steps.forEach(([n, c], i) => {
      const y = 6 + i * 40;
      s += box(60, y, 200, 28, c) + tx(160, y + 18, n, { s: 10.5 });
      if (i < 5) s += arr(160, y + 29, 160, y + 39);
    });
    s += tx(160, 262, "Talk to ppl first, then measure. Data before money.", {
      c: SOFT,
      s: 10,
      w: 500,
    });
    return sv(s, 270);
  },
  sevenPillars: () => {
    const p = [
      ["Space", A],
      ["Line", T],
      ["Shape", B],
      ["Tone", L],
      ["Color", R],
      ["Movement", G],
      ["Rhythm", A],
    ];
    let s = "";
    p.forEach(([n, c], i) => {
      const x = 8 + (i % 4) * 78,
        y = i < 4 ? 30 : 100;
      s += box(x, y, 70, 50, c) + tx(x + 35, y + 30, n);
    });
    s += tx(160, 180, "Each one can be dialed toward CONTRAST or AFFINITY", {
      c: SOFT,
      s: 10,
      w: 500,
    });
    return sv(s);
  },
  contrastAffinity: () => {
    let s =
      box(8, 20, 146, 140, T, { f: "#5fc4b812" }) +
      box(166, 20, 146, 140, R, { f: "#ff7a6612" });
    [40, 80, 120].forEach((x) =>
      [60, 110].forEach(
        (y) => (s += `<circle cx="${x}" cy="${y}" r="16" fill="${T}"/>`),
      ),
    );
    s += `<circle cx="200" cy="58" r="20" fill="${R}"/><rect x="240" y="40" width="50" height="22" fill="${A}"/><path d="M190 140L215 95L240 140z" fill="${B}"/><rect x="258" y="96" width="14" height="48" fill="${INK}"/>`;
    s +=
      tx(81, 180, "AFFINITY: alike, calm", { c: T }) +
      tx(239, 180, "CONTRAST: different, intense", { c: R });
    return sv(s, 196);
  },
  kikiBouba: () =>
    sv(
      `<path d="M70 30L85 80L130 70L95 100L125 145L75 115L40 150L50 100L10 85L55 75z" fill="${A}"/><path d="M215 45C250 20 300 50 290 95C305 140 255 160 225 145C185 160 165 120 180 95C165 65 190 55 215 45z" fill="${T}"/>` +
        tx(70, 182, "Spiky: sharp, aggressive", { c: A }) +
        tx(240, 182, "Round: soft, friendly", { c: T }),
    ),
  lineDiag: () =>
    sv(
      `<rect x="10" y="20" width="140" height="130" rx="8" fill="none" stroke="${DIMI}"/>${[50, 85, 120].map((y) => `<line x1="25" y1="${y}" x2="135" y2="${y}" stroke="${T}" stroke-width="5"/>`).join("")}<rect x="170" y="20" width="140" height="130" rx="8" fill="none" stroke="${DIMI}"/>${[0, 35, 70].map((d) => `<line x1="${180 + d}" y1="140" x2="${230 + d}" y2="30" stroke="${R}" stroke-width="5"/>`).join("")}` +
        tx(80, 176, "Horizontal/vertical: calm", { c: T }) +
        tx(240, 176, "Diagonal: tension, energy", { c: R }),
    ),
  linearMotif: () => {
    let s = "";
    [0, 1, 2].forEach((i) => {
      const x = 10 + i * 104;
      s +=
        `<rect x="${x}" y="30" width="94" height="110" rx="8" fill="none" stroke="${DIMI}"/><line x1="${x + 10}" y1="130" x2="${x + 84}" y2="${40 + i * 6}" stroke="${A}" stroke-width="4"/>` +
        tx(x + 47, 158, `Shot ${i + 1}`, { c: SOFT });
    });
    s += tx(160, 186, "The SAME line repeats across shots: a linear motif", {
      c: SOFT,
      s: 10,
      w: 500,
    });
    return sv(s);
  },
  hsb: () => {
    const wrap = document.createElement("div");
    wrap.className = "fig-i";
    const sw = document.createElement("div");
    sw.className = "swatch";
    const cap = document.createElement("p");
    cap.className = "figcap";
    let h = 30,
      sat = 80,
      br = 90;
    const paint = () => {
      const v = br / 100,
        s0 = sat / 100,
        l = v * (1 - s0 / 2),
        sl = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l);
      sw.style.background = `hsl(${h} ${sl * 100}% ${l * 100}%)`;
      cap.textContent = `Hue = which color. Saturation = how vivid. Brightness = how light. Drag them.`;
      wrap
        .querySelectorAll(".sl b")
        .forEach((b, i) => (b.textContent = [h, sat + "%", br + "%"][i]));
    };
    wrap.append(
      sw,
      slider("Hue", 0, 360, h, 1, (v) => {
        h = v;
        paint();
      }),
      slider("Saturation", 0, 100, sat, 1, (v) => {
        sat = v;
        paint();
      }),
      slider("Brightness", 0, 100, br, 1, (v) => {
        br = v;
        paint();
      }),
      cap,
    );
    paint();
    return wrap;
  },
  colorWheel: () => {
    let s = "";
    for (let i = 0; i < 12; i++) {
      const a0 = ((i * 30 - 90) * Math.PI) / 180,
        a1 = (((i + 1) * 30 - 90) * Math.PI) / 180;
      s += `<path d="M90 100L${90 + 70 * Math.cos(a0)} ${100 + 70 * Math.sin(a0)}A70 70 0 0 1 ${90 + 70 * Math.cos(a1)} ${100 + 70 * Math.sin(a1)}z" fill="hsl(${i * 30} 75% 55%)"/>`;
    }
    s += `<line x1="90" y1="30" x2="90" y2="170" stroke="${INK}" stroke-width="2" stroke-dasharray="4 3"/>`;
    s +=
      tx(235, 60, "Opposite on the wheel", { c: R }) +
      tx(235, 76, "= complementary = CONTRAST", { s: 10, w: 500 }) +
      tx(235, 120, "Side by side", { c: T }) +
      tx(235, 136, "= analogous = AFFINITY", { s: 10, w: 500 });
    return sv(s);
  },
  colorArc: () => {
    const c = [
      "hsl(40 30% 60%)",
      "hsl(45 60% 55%)",
      "hsl(120 45% 45%)",
      "hsl(200 50% 45%)",
      "hsl(0 70% 50%)",
    ];
    let s = "";
    c.forEach(
      (f, i) =>
        (s +=
          `<rect x="${10 + i * 61}" y="40" width="55" height="80" rx="6" fill="${f}"/>` +
          tx(37 + i * 61, 140, `Act ${i + 1}`, { c: SOFT, s: 10 })),
    );
    s +=
      arr(20, 165, 300, 165) +
      tx(160, 190, "Color shifts as the story shifts (planned like a script)", {
        c: SOFT,
        s: 10,
        w: 500,
      });
    return sv(arrowDef + s);
  },
  movement: () =>
    sv(
      arrowDef +
        `<rect x="10" y="20" width="140" height="120" rx="8" fill="none" stroke="${DIMI}"/>${[45, 80, 115].map((y) => arr(30, y, 130, y, T)).join("")}<rect x="170" y="20" width="140" height="120" rx="8" fill="none" stroke="${DIMI}"/>${arr(190, 50, 290, 50, R)}${arr(290, 80, 190, 80, R)}${arr(230, 130, 260, 35, R)}` +
        tx(80, 165, "Same direction: affinity", { c: T }) +
        tx(240, 165, "Opposed directions: contrast", { c: R }) +
        tx(160, 190, "Movement is what grabs the eye FIRST", {
          c: SOFT,
          s: 10,
          w: 500,
        }),
    ),
  rhythm: () => {
    let s = "";
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(
      (i) =>
        (s += `<rect x="${20 + i * 36}" y="40" width="14" height="40" rx="3" fill="${T}"/>`),
    );
    [0, 1, 5, 6, 7, 10, 13, 14].forEach(
      (p) =>
        (s += `<rect x="${20 + p * 19}" y="${110 - (p % 3) * 6}" width="14" height="${40 + (p % 3) * 6}" rx="3" fill="${R}"/>`),
    );
    s +=
      tx(160, 26, "Even beats: affinity, steady", { c: T, s: 10 }) +
      tx(160, 185, "Changing tempo and spacing: contrast, building tension", {
        c: R,
        s: 10,
      });
    return sv(s);
  },
  landingPage: () => {
    const rows = [
      ["Hero: headline + picture + CTA", A, 34],
      ["Problem", R, 22],
      ["Solution / how it works", T, 22],
      ["Proof: testimonials, numbers", L, 22],
      ["Offer + email form (CTA)", G, 28],
    ];
    let s = `<rect x="70" y="8" width="180" height="186" rx="12" fill="none" stroke="${SOFT}"/>`,
      y = 18;
    rows.forEach(([n, c, h]) => {
      s +=
        box(80, y, 160, h, c, { r: 5 }) + tx(160, y + h / 2 + 4, n, { s: 9.5 });
      y += h + 8;
    });
    return sv(s);
  },
  funnelShape: () => {
    const r = [
      ["Saw it (impressions)", 300, A],
      ["Clicked to landing page", 230, T],
      ["Gave email (conversion)", 160, B],
      ["Reserved / paid", 90, G],
    ];
    let s = "";
    r.forEach(
      ([n, w, c], i) =>
        (s +=
          `<rect x="${160 - w / 2}" y="${14 + i * 44}" width="${w}" height="36" rx="6" fill="${c}33" stroke="${c}"/>` +
          tx(160, 36 + i * 44, n, { s: 10.5 })),
    );
    return sv(s, 196);
  },
  persona: () =>
    sv(
      box(10, 10, 300, 180, A, { f: "#f4b24a12" }) +
        `<circle cx="60" cy="60" r="32" fill="${A}55"/><circle cx="60" cy="52" r="12" fill="${INK}"/><path d="M38 84C42 66 78 66 82 84" fill="${INK}"/>` +
        tx(105, 46, 'Maya, 20, "the planner friend"', { a: "start", s: 12 }) +
        tx(105, 64, "USC junior, iPhone, 4 group chats", {
          a: "start",
          s: 10,
          w: 500,
          c: SOFT,
        }) +
        tx(24, 118, "Pain: fronts the Airbnb, chases ppl for a week", {
          a: "start",
          s: 10,
          w: 500,
        }) +
        tx(24, 140, "Goal: trip happens, nobody owes her money", {
          a: "start",
          s: 10,
          w: 500,
        }) +
        tx(24, 162, "Hangs out: iMessage, TikTok, Instagram", {
          a: "start",
          s: 10,
          w: 500,
        }) +
        tx(24, 182, "A NAME and a FACE so the team designs for 1 real person", {
          a: "start",
          s: 9,
          w: 500,
          c: A,
        }),
    ),
  heroJourney: () => {
    const st = [
      "Ordinary world",
      "Call to adventure",
      "Refuses call",
      "Meets mentor",
      "Crosses threshold",
      "Tests, allies",
      "Inmost cave",
      "Ordeal",
      "Reward",
      "Road back",
      "Resurrection",
      "Return w elixir",
    ];
    let s =
      `<circle cx="160" cy="100" r="66" fill="none" stroke="${DIMI}" stroke-width="2"/><line x1="96" y1="100" x2="224" y2="100" stroke="${DIMI}" stroke-dasharray="3 3"/>` +
      tx(160, 92, "Known world", { c: SOFT, s: 9 }) +
      tx(160, 114, "Unknown world", { c: SOFT, s: 9 });
    st.forEach((n, i) => {
      const a = ((-90 + i * 30) * Math.PI) / 180,
        x = 160 + 66 * Math.cos(a),
        y = 100 + 66 * Math.sin(a),
        lx = 160 + 76 * Math.cos(a),
        ly = 100 + 80 * Math.sin(a);
      s +=
        `<circle cx="${x}" cy="${y}" r="4.5" fill="${i < 5 ? A : i < 9 ? R : G}"/>` +
        tx(lx, ly + 3, `${i + 1} ${n}`, {
          s: 8,
          w: 500,
          a:
            Math.cos(a) > 0.3 ? "start" : Math.cos(a) < -0.3 ? "end" : "middle",
        });
    });
    return sv(s);
  },
  storybrand: () => {
    const p = [
      ["Hero", "the customer", A],
      ["Problem", "the villain", R],
      ["Guide", "the brand", T],
      ["Plan", "simple steps", B],
      ["Call to action", "", L],
      ["Avoids failure", "", R],
      ["Success", "", G],
    ];
    let s = "";
    p.forEach(([n, d, c], i) => {
      const x = 6 + (i % 4) * 79,
        y = i < 4 ? 24 : 108;
      s +=
        box(x, y, 70, 58, c) +
        tx(x + 35, y + 26, `${i + 1}. ${n}`, { s: 8.2 }) +
        (d ? tx(x + 35, y + 42, d, { s: 8.5, w: 500, c: SOFT }) : "");
    });
    s += tx(160, 190, "The CUSTOMER is the hero. The brand is the guide.", {
      c: A,
      s: 10,
    });
    return sv(s, 198);
  },
  oep: () =>
    sv(
      `<circle cx="112" cy="70" r="52" fill="${A}2e" stroke="${A}" stroke-width="1.5"/><circle cx="208" cy="70" r="52" fill="${T}2e" stroke="${T}" stroke-width="1.5"/><circle cx="160" cy="140" r="52" fill="${R}2e" stroke="${R}" stroke-width="1.5"/>` +
        tx(92, 62, "OWNED", { c: A, s: 12, w: 800 }) +
        tx(228, 62, "EARNED", { c: T, s: 12, w: 800 }) +
        tx(160, 170, "PAID", { c: R, s: 12, w: 800 }) +
        tx(160, 214, "Owned: your site, ur socials", { s: 10, w: 500, c: A }) +
        tx(160, 230, "Earned: shares, mentions, reviews", {
          s: 10,
          w: 500,
          c: T,
        }) +
        tx(160, 246, "Paid: ads, paid influencers", { s: 10, w: 500, c: R }),
      254,
    ),
  fbAd: () => {
    let s =
      `<rect x="20" y="6" width="170" height="190" rx="10" fill="#26221e" stroke="${SOFT}"/><circle cx="36" cy="22" r="7" fill="${A}"/>` +
      tx(48, 25, "Kyber · Sponsored", { a: "start", s: 8.5, c: SOFT });
    s +=
      `<rect x="30" y="36" width="150" height="22" rx="3" fill="${T}33" stroke="${T}"/>` +
      tx(105, 50, "Primary text", { s: 9 });
    s +=
      `<rect x="30" y="64" width="150" height="80" rx="3" fill="${A}33" stroke="${A}"/>` +
      tx(105, 107, "Image / video", { s: 10 });
    s +=
      `<rect x="30" y="150" width="100" height="16" rx="3" fill="${R}33" stroke="${R}"/>` +
      tx(80, 161, "Headline", { s: 9 }) +
      `<rect x="30" y="170" width="100" height="16" rx="3" fill="${L}33" stroke="${L}"/>` +
      tx(80, 181, "Description", { s: 8.5 }) +
      `<rect x="138" y="156" width="42" height="24" rx="5" fill="${G}33" stroke="${G}"/>` +
      tx(159, 171, "CTA", { s: 9 });
    s +=
      tx(205, 64, "Eye goes:", { a: "start", c: SOFT, s: 10 }) +
      tx(205, 84, "1. Image", { a: "start", c: A }) +
      tx(205, 102, "2. Headline", { a: "start", c: R }) +
      tx(205, 120, "3. Primary text", { a: "start", c: T }) +
      tx(205, 138, "4. CTA button", { a: "start", c: G });
    return sv(s);
  },
  tofu: () => {
    const r = [
      ["TOFU · top", "Cold: grab ATTENTION", 300, A],
      ["MOFU · middle", "Warm: build TRUST", 210, T],
      ["BOFU · bottom", "Hot: ask for ACTION", 120, G],
    ];
    let s = "";
    r.forEach(
      ([n, d, w, c], i) =>
        (s +=
          `<rect x="${160 - w / 2}" y="${12 + i * 60}" width="${w}" height="50" rx="7" fill="${c}30" stroke="${c}"/>` +
          tx(160, 34 + i * 60, n, { c }) +
          tx(160, 50 + i * 60, d, { s: 10, w: 500 })),
    );
    return sv(s, 196);
  },
  superAd: () =>
    sv(
      `<rect x="14" y="14" width="292" height="150" rx="10" fill="#26221e" stroke="${SOFT}"/><rect x="26" y="28" width="268" height="34" rx="4" fill="${A}33" stroke="${A}"/>` +
        tx(160, 49, 'TOP: hook for cold ppl ("Beat the heat")', { s: 10 }) +
        `<rect x="26" y="70" width="268" height="34" rx="4" fill="${T}33" stroke="${T}"/>` +
        tx(160, 91, 'MIDDLE: why trust us ("only truly portable")', { s: 10 }) +
        `<rect x="26" y="112" width="268" height="34" rx="4" fill="${G}33" stroke="${G}"/>` +
        tx(160, 133, 'BOTTOM: the ask ("sign up on Kickstarter")', { s: 10 }) +
        tx(160, 188, "ONE ad that does all 3 funnel stages = a Super Ad", {
          c: A,
          s: 10.5,
        }),
    ),
  audiences: () => {
    const a = [
      ["Saved / core", "pick age, place, interests", A],
      ["Custom", "ppl who already know you (visitors, email list)", T],
      ["Lookalike", "Meta finds ppl LIKE your custom list", L],
    ];
    let s = "";
    a.forEach(([n, d, c], i) => {
      const y = 14 + i * 60;
      s +=
        `<circle cx="40" cy="${y + 24}" r="20" fill="${c}40" stroke="${c}"/>` +
        tx(40, y + 28, `${i + 1}`, { c, s: 13, w: 800 }) +
        tx(74, y + 20, n, { a: "start", c, s: 12 }) +
        tx(74, y + 38, d, { a: "start", s: 9.5, w: 500 });
    });
    return sv(s, 196);
  },
  audienceSize: () =>
    sv(
      `<rect x="20" y="70" width="280" height="22" rx="11" fill="#2a2622"/><rect x="113" y="70" width="94" height="22" fill="${G}66"/>` +
        tx(60, 60, "Too small", { c: R }) +
        tx(160, 60, "500K to 3M", { c: G, s: 13, w: 800 }) +
        tx(260, 60, "Too broad", { c: R }) +
        tx(60, 116, "ads get pricey,", { s: 9.5, w: 500, c: SOFT }) +
        tx(60, 130, "not enough data", { s: 9.5, w: 500, c: SOFT }) +
        tx(260, 116, "wrong ppl,", { s: 9.5, w: 500, c: SOFT }) +
        tx(260, 130, "wasted spend", { s: 9.5, w: 500, c: SOFT }) +
        tx(160, 172, "Niche, but not tiny", { c: A, s: 11 }),
    ),
  zeroBudget: () => {
    const c = [
      ["Content marketing", "posts, videos, SEO", A],
      ["Influencers", "their audience, your link", T],
      ["Organic social", "show the value prop", B],
      ["Communities", "Reddit, Discord, groups", L],
    ];
    let s = "";
    c.forEach(([n, d, col], i) => {
      const x = 8 + (i % 2) * 156,
        y = 12 + Math.floor(i / 2) * 70;
      s +=
        box(x, y, 148, 60, col) +
        tx(x + 74, y + 26, n, { s: 11 }) +
        tx(x + 74, y + 44, d, { s: 9.5, w: 500, c: SOFT });
    });
    s +=
      tx(160, 168, "Dream 100: list who already has ur customers,", {
        s: 10,
        w: 500,
      }) + tx(160, 184, "give value first, THEN ask", { s: 10, w: 500 });
    return sv(s, 194);
  },
  ctrCalc: () =>
    calc(
      "CTR",
      "Impressions (saw it)",
      10000,
      100,
      50000,
      "Clicks",
      1750,
      0,
      5000,
      [
        [3, "Excellent", G],
        [2, "High", T],
        [1, "Average", A],
        [0, "Needs revision", R],
      ],
      "Clicks ÷ Impressions × 100",
    ),
  cvrCalc: () =>
    calc(
      "CVR",
      "Clicks (visitors)",
      1750,
      10,
      5000,
      "Emails collected",
      350,
      0,
      2000,
      [
        [20, "High: VALIDATED", G],
        [11, "Medium: promising", A],
        [0, "Needs revision", R],
      ],
      "Conversions ÷ Clicks × 100",
    ),
  momTest: () =>
    sv(
      tx(80, 24, "BAD (ppl lie to be nice)", { c: R }) +
        tx(240, 24, "GOOD (past facts)", { c: G }) +
        [
          ['"Would you use this?"', '"Last time, what did you do?"'],
          ['"Do you like the idea?"', '"What do you use now?"'],
          ['"How much would you pay?"', '"What have you spent on it?"'],
        ]
          .map(
            ([b, g], i) =>
              box(6, 38 + i * 50, 146, 42, R, { f: "#ff7a6614" }) +
              tx(79, 63 + i * 50, b, { s: 9.5, w: 500 }) +
              box(162, 38 + i * 50, 152, 42, G, { f: "#7bd88f14" }) +
              tx(238, 63 + i * 50, g, { s: 9, w: 500 }),
          )
          .join(""),
      196,
    ),
  diffusion: () => {
    const g = [
      ["Innovators", 2.5, L],
      ["Early adopters", 13.5, A],
      ["Early majority", 34, T],
      ["Late majority", 34, B],
      ["Laggards", 16, SOFT],
    ];
    let s = `<path d="M10 160C60 160 80 30 160 30C240 30 260 160 310 160" fill="none" stroke="${INK}" stroke-width="2"/>`,
      x = 10;
    g.forEach(([n, p, c], i) => {
      const w = p * 3;
      s +=
        `<rect x="${x}" y="166" width="${w - 2}" height="8" fill="${c}"/>` +
        tx(i === 0 ? x : x + w / 2, i === 0 ? 202 : 190, n, {
          s: 8,
          c,
          a: i === 0 ? "start" : "middle",
        });
      x += w;
    });
    s +=
      `<line x1="58" y1="50" x2="58" y2="160" stroke="${R}" stroke-dasharray="3 3"/>` +
      tx(14, 42, "the CHASM", { a: "start", c: R, s: 9 }) +
      tx(232, 18, "Beachhead = win a small group first", { c: A, s: 9.5 });
    return sv(s, 208);
  },
  cbbe: () => {
    const l = [
      ["Resonance: loyalty, community", 170, G],
      ["Judgements + Feelings", 210, T],
      ["Performance + Imagery", 250, B],
      ["Salience: who are you?", 290, A],
    ];
    let s = "";
    l.forEach(
      ([n, w, c], i) =>
        (s +=
          `<rect x="${160 - w / 2}" y="${12 + i * 42}" width="${w}" height="36" rx="5" fill="${c}33" stroke="${c}"/>` +
          tx(160, 34 + i * 42, n, { s: 10 })),
    );
    s += tx(160, 192, "Build from the BOTTOM up. Can't skip a level.", {
      c: SOFT,
      s: 10,
      w: 500,
    });
    return sv(s, 198);
  },
  messaging: () =>
    sv(
      box(10, 10, 300, 38, A) +
        tx(160, 34, "Target persona: who, their pain", { s: 11 }) +
        box(10, 56, 300, 38, T) +
        tx(160, 80, "Value prop: the ONE sentence hook", { s: 11 }) +
        [0, 1, 2]
          .map(
            (i) =>
              box(10 + i * 102, 102, 94, 38, B) +
              tx(57 + i * 102, 126, `Pillar ${i + 1}`, { s: 10.5 }),
          )
          .join("") +
        box(10, 148, 300, 38, G) +
        tx(160, 172, "Proof points: data, testimonials", { s: 11 }),
      196,
    ),
  vanishingPoint: () => {
    let s = `<rect x="20" y="10" width="280" height="160" rx="8" fill="none" stroke="${DIMI}"/>`;
    [
      [20, 10],
      [300, 10],
      [20, 170],
      [300, 170],
      [20, 90],
      [300, 90],
    ].forEach(
      ([x, y]) =>
        (s += `<line x1="${x}" y1="${y}" x2="160" y2="88" stroke="${SOFT}" stroke-width="1.2"/>`),
    );
    s +=
      `<circle cx="160" cy="88" r="9" fill="${A}"/>` +
      tx(160, 192, "Subject AT the vanishing point = high intensity", {
        c: A,
        s: 10.5,
      });
    return sv(s, 200);
  },
  adMath: () => {
    const rows = [
      ["Spend $1,000", A, "÷ CPM × 1000"],
      ["Impressions: ppl who saw it", T, "× CTR"],
      ["Clicks to the landing page", B, "× CVR"],
      ["Sign-ups (emails)", L, "× % who buy"],
      ["Customers", G, ""],
    ];
    let s = arrowDef;
    rows.forEach(([n, c, op], i) => {
      const y = 6 + i * 42;
      s += box(40, y, 200, 28, c) + tx(140, y + 18, n, { s: 10.5 });
      if (op)
        s +=
          arr(140, y + 29, 140, y + 41) +
          tx(150, y + 38, op, { a: "start", s: 9.5, c: SOFT, w: 500 });
    });
    s += tx(160, 226, "CAC = spend ÷ customers you actually got", {
      c: A,
      s: 11,
    });
    return sv(s, 236);
  },
};

function calc(name, la, va, mina, maxa, lb, vb, minb, maxb, bands, formula) {
  const wrap = document.createElement("div");
  wrap.className = "fig-i";
  const big = document.createElement("div");
  big.className = "calcbig";
  const cap = document.createElement("p");
  cap.className = "figcap";
  let a = va,
    b = vb;
  const paint = () => {
    const v = a ? (b / a) * 100 : 0,
      t = bands.find(([m]) => v >= m) || bands[bands.length - 1];
    big.innerHTML = `<span>${name}</span><b style="color:${t[2]}">${v.toFixed(1)}%</b><em style="color:${t[2]}">${t[1]}</em>`;
    cap.textContent = `${formula} = ${b.toLocaleString()} ÷ ${a.toLocaleString()} × 100. Drag to try ur own numbers.`;
    wrap
      .querySelectorAll(".sl b")
      .forEach((x, i) => (x.textContent = [a, b][i].toLocaleString()));
  };
  wrap.append(
    big,
    slider(la, mina, maxa, a, (maxa - mina) / 500 > 1 ? 10 : 1, (v) => {
      a = v;
      if (b > a) b = a;
      paint();
    }),
    slider(lb, minb, maxb, b, 1, (v) => {
      b = Math.min(v, a);
      paint();
    }),
    cap,
  );
  paint();
  return wrap;
}
