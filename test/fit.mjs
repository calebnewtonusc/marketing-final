// Every lesson card must fit above the bottom button at phone, small laptop and desktop sizes.
import { chromium } from "playwright";
const [file] = process.argv.slice(2);
const b = await chromium.launch({ headless: true, channel: "chrome" });
const fails = []; let n = 0;
for (const [w, h] of (process.env.SIZES ? JSON.parse(process.env.SIZES) : [[390, 844], [375, 667], [1280, 720], [1440, 900]])) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(file.startsWith("http") ? file : "file://" + file);
  const rows = await p.locator(".row").count();
  for (let r = 0; r < rows; r++) {
    await p.goto(file.startsWith("http") ? file : "file://" + file);
    await p.locator(".row").nth(r).click();
    for (let g = 0; g < 40; g++) {
      n++;
      const m = await p.evaluate(() => { const c = document.querySelector(".lcard").getBoundingClientRect(), nv = document.querySelector("#navin").getBoundingClientRect(); return { bottom: c.bottom, navTop: nv.top, sw: document.documentElement.scrollWidth, title: document.querySelector("h2").textContent, k: document.querySelector(".nav .cta").textContent }; });
      if (m.bottom > m.navTop + 1) fails.push(`${w}x${h} ${m.title} card ${g + 1}: card ends ${Math.round(m.bottom - m.navTop)}px under the button`);
      if (m.sw > w) fails.push(`${w}x${h} ${m.title}: sideways scroll`);
      if (/Say it back|Quick check/.test(m.k)) break;
      await p.locator(".nav .cta").click();
    }
  }
  await p.close();
}
console.log(`${n} cards checked, ${fails.length} don't fit`);
const by = {}; fails.forEach((f) => { const k = f.split(" ")[0]; by[k] = (by[k] || 0) + 1; });
console.log(by); fails.slice(0, 25).forEach((f) => console.log(" -", f));
await b.close();
