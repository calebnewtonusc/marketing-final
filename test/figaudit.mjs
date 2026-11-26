// Measures every figure: each label must sit inside its box, inside the canvas, and clear of other labels and lines.
import { chromium } from "playwright";
const [file, out] = process.argv.slice(2);
const b = await chromium.launch({ headless: true, channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
await p.goto("file://" + file);
const res = await p.evaluate(() => {
  const ids = Object.keys(FIG), fails = [];
  const host = document.createElement("div");
  host.style.cssText = "position:fixed;left:0;top:0;width:1200px;display:grid;grid-template-columns:repeat(4,290px);gap:6px;background:#0e0d0c;z-index:99;padding:6px";
  document.body.appendChild(host);
  const inter = (a, c, pad = 0) => a.x < c.x + c.width - pad && c.x < a.x + a.width - pad && a.y < c.y + c.height - pad && c.y < a.y + a.height - pad;
  for (const id of ids) {
    const cell = document.createElement("div");
    cell.style.cssText = "background:#171513;border-radius:8px;padding:6px;color:#eee;font:10px Inter";
    cell.innerHTML = `<div>${id}</div>`;
    const o = FIG[id]();
    typeof o === "string" ? cell.insertAdjacentHTML("beforeend", o) : cell.appendChild(o);
    host.appendChild(cell);
    const svg = cell.querySelector("svg");
    if (!svg) continue;
    svg.style.width = "278px";
    const vb = svg.viewBox.baseVal;
    const texts = [...svg.querySelectorAll("text")].map((t) => ({ s: t.textContent, bb: t.getBBox() }));
    const rects = [...svg.querySelectorAll("rect")].map((r) => r.getBBox()).filter((r) => r.width < vb.width - 20);
    const lines = [...svg.querySelectorAll("line")].map((l) => l.getBBox());
    texts.forEach((t, i) => {
      const bb = t.bb;
      if (bb.x < 1 || bb.y < 0 || bb.x + bb.width > vb.width - 1 || bb.y + bb.height > vb.height) fails.push(`${id}: "${t.s}" leaves the canvas`);
      const cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
      const home = rects.filter((r) => cx > r.x && cx < r.x + r.width && cy > r.y && cy < r.y + r.height).sort((a, c) => a.width * a.height - c.width * c.height)[0];
      if (home && (bb.x < home.x + 2 || bb.x + bb.width > home.x + home.width - 2)) fails.push(`${id}: "${t.s}" spills out of its box (${bb.width.toFixed(0)} wide in ${home.width.toFixed(0)})`);
      texts.slice(i + 1).forEach((u) => { if (inter(bb, u.bb, 1)) fails.push(`${id}: "${t.s}" overlaps "${u.s}"`); });
      // Any stroke (line, circle edge, curve, box border) crossing a label, sampled on a grid inside the label.
      const shapes = [...svg.querySelectorAll("line,circle,path,rect,polyline")].filter((g) => (g.getAttribute("stroke") || "none") !== "none");
      for (const g of shapes) {
        let hit = false;
        for (let gx = 0; gx <= 8 && !hit; gx++) for (let gy = 1; gy <= 3 && !hit; gy++) {
          const pt = svg.createSVGPoint(); pt.x = bb.x + 1 + (bb.width - 2) * gx / 8; pt.y = bb.y + bb.height * gy / 4;
          if (g.isPointInStroke(pt)) hit = true;
        }
        if (hit) { fails.push(`${id}: a ${g.tagName} edge runs through "${t.s}"`); break; }
      }
      // Labels sitting on top of a filled mark that isn't their box (e.g. text over the bars).
      [...svg.querySelectorAll("rect,circle,path")].filter((g) => (g.getAttribute("stroke") || "none") === "none" && g.getAttribute("fill") !== "none").forEach((g) => { const gb = g.getBBox(); const cxin = cx > gb.x && cx < gb.x + gb.width && cy > gb.y && cy < gb.y + gb.height; if (!cxin && inter(bb, gb, 1.5)) fails.push(`${id}: "${t.s}" half covers a filled ${g.tagName}`); });
    });
  }
  return { n: ids.length, fails };
});
await p.screenshot({ path: `${out}/figsheet.png`, fullPage: true });
console.log(`${res.n} figures, ${res.fails.length} problems`);
res.fails.forEach((f) => console.log(" -", f));
await b.close();
process.exit(res.fails.length ? 1 : 0);
