// Pace bar on every page, same idea as the biology site (bisc-101 f1c419d pace.js).
// Caleb 12/2 8:52pm: "I like the pace/time thing we had on the biology one". Tonight's plan, Dec 2 into Dec 3.
(function () {
  const BLOCKS = [
    ["Reset: shoulders, breathe", "2026-12-02T20:55", "2026-12-02T21:00"],
    ["Funnel math", "2026-12-02T21:00", "2026-12-02T21:20"],
    ["Concepts 8 to 18", "2026-12-02T21:20", "2026-12-02T22:50"],
    ["Visual 1 to 7, fast", "2026-12-02T22:50", "2026-12-02T23:10"],
    ["Lists, then key words", "2026-12-02T23:10", "2026-12-02T23:40"],
    ["Mini mock in chat", "2026-12-02T23:40", "2026-12-03T00:00"],
  ];
  const at = (iso) => new Date(`${iso}:00-08:00`).getTime();
  const clock = (iso) => {
    const [h, m] = iso.slice(11).split(":").map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2, "0")}`;
  };
  const me = document.currentScript && document.currentScript.dataset.block;
  const el = document.createElement("div");
  el.className = "pace";
  el.setAttribute("aria-live", "polite");
  const style = document.createElement("style");
  style.textContent = `.pace{position:fixed;left:12px;right:12px;bottom:12px;z-index:50;display:flex;justify-content:space-between;gap:8px;font:700 13px Inter,system-ui,sans-serif;color:#a59d92;padding:8px 12px;border-radius:10px;background:#161412;border:1px solid #ffffff24}.pace b{color:#f1ece4}.pace .ok{color:#7bd88f}.pace .bad{color:#ff7a66}body{padding-bottom:56px}`;
  document.head.append(style);
  function render() {
    const now = Date.now();
    const cur = BLOCKS.findIndex(([, a, b]) => now >= at(a) && now < at(b));
    const mine = BLOCKS.findIndex(([n]) => n === me);
    let left = "",
      right = "";
    if (now < at(BLOCKS[0][1])) {
      left = `Starts ${clock(BLOCKS[0][1])}`;
      right = '<span class="ok">Early</span>';
    } else if (now >= at(BLOCKS[BLOCKS.length - 1][2])) {
      left = "<b>Done for tonight</b>";
      right =
        '<span class="ok">Leave the library, sleep. Lists again at 8:45.</span>';
    } else if (cur >= 0) {
      const [n, , b] = BLOCKS[cur];
      const minsLeft = Math.max(0, Math.round((at(b) - now) / 60000));
      left = `<b>${n}</b> · til ${clock(b)}`;
      if (mine < 0 || mine === cur)
        right = `<span class="ok">On pace · ${minsLeft} min left</span>`;
      else if (mine < cur)
        right = `<span class="bad">${Math.round((now - at(BLOCKS[mine][2])) / 60000)} min behind: ${n} started</span>`;
      else
        right = `<span class="ok">Ahead · ${minsLeft} min left in ${n}</span>`;
    }
    el.innerHTML = `<span>${left}</span><span>${right}</span>`;
  }
  function mount() {
    document.body.append(el);
    render();
    setInterval(render, 20000);
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
