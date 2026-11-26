import { chromium } from "playwright";
const out = process.argv[3], errs = [];
const b = await chromium.launch({ headless: true, channel: "chrome" });
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
p.on("pageerror", (e) => errs.push(e.message));
await p.goto("file://" + process.argv[2]);
await p.screenshot({ path: `${out}/n-home.png` });
const rows = p.locator(".row:not(.startrow)");
for (const [idx, clicks] of [[1, 2], [3, 3], [9, 2], [11, 1], [16, 4], [17, 3]]) {
  await p.goto("file://" + process.argv[2]);
  await rows.nth(idx).click();
  for (let i = 0; i < clicks; i++) await p.locator(".nav .cta").click();
  const b0 = p.locator(".ltext b").first();
  if (await b0.count()) await b0.click();
  await p.screenshot({ path: `${out}/n-l${idx}.png` });
}
// step all cards of every lesson, count cards and figs
let tot = 0, figs = 0;
for (let i = 0; i < 18; i++) {
  await p.goto("file://" + process.argv[2]);
  await rows.nth(i).click();
  for (let g = 0; g < 40; g++) { tot++; if (await p.locator(".lfig").count()) figs++; const t = await p.locator(".nav .cta").textContent(); if (/Say it back/.test(t)) break; await p.locator(".nav .cta").click(); }
}
console.log("cards", tot, "with figure", figs, "errors", errs.length ? errs : "none");
await b.close();
