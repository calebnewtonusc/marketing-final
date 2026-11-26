import { chromium, webkit } from "playwright";
const url = process.argv[2].startsWith("http") ? process.argv[2] : "file://" + process.argv[2];
const out = process.argv[3];
const errs = [];
for (const [name, engine] of [["chromium", chromium], ["webkit", webkit]]) {
  let b;
  try { b = await engine.launch({ headless: true, ...(name === "chromium" ? { channel: "chrome" } : {}) }); } catch (e) { console.log(name, "launch failed:", e.message.split("\n")[0]); continue; }
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on("pageerror", (e) => errs.push(`${name}${w} ${e.message}`));
    p.on("console", (m) => m.type() === "error" && errs.push(`${name}${w} console ${m.text()}`));
    await p.goto(url);
    const rows = await p.locator(".row").count();
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    if (name === "chromium") await p.screenshot({ path: `${out}/home-${w}.png`, fullPage: false });
    // learn flow
    await p.click(".hero-cta");
    let fsteps = 0;
    while (!/Quick check/.test(await p.locator(".nav .cta").textContent())) { await p.click(".nav .cta"); fsteps++; }
    await p.click(".nav .cta");
    while (await p.locator(".opt:not([disabled])").count()) { await p.locator(".opt").first().click(); await p.click(".nav .cta"); }
    const fdone = await p.locator(".big").textContent();
    await p.locator(".nav .ghost", { hasText: "Home" }).click();
    await p.locator(".row:not(.startrow)").first().click();
    let steps = 0;
    while (!/Say it back/.test(await p.locator(".nav .cta").textContent())) { await p.click(".nav .cta"); steps++; }
    if (name === "chromium" && w === 390) await p.screenshot({ path: `${out}/lesson-${w}.png` });
    await p.locator(".nav .cta", { hasText: "Say it back" }).click();
    await p.fill("textarea", "What: contrast is difference, affinity is similarity. Why: controls emotional intensity. How: increase contrast at the climax of an ad");
    await p.locator(".nav .cta", { hasText: "Check it" }).click();
    const kps = await p.locator(".kp").count();
    const hints = await p.locator(".kp.hint").count();
    await p.locator(".kp").first().click();
    if (name === "chromium" && w === 390) await p.screenshot({ path: `${out}/grade-${w}.png` });
    await p.click(".nav .cta");
    let checks = 0;
    while (await p.locator(".opt:not([disabled])").count()) { await p.locator(".opt").first().click(); checks++; await p.click(".nav .cta", { timeout: 4000 }).catch(async (e) => { console.log("STUCK", name, w, checks, await p.locator("#nav").getAttribute("class")); throw e; }); if (checks > 6) break; }
    if (name === "chromium" && w === 390) await p.screenshot({ path: `${out}/done-${w}.png` });
    // mock
    await p.locator(".nav .ghost", { hasText: "Home" }).click();
    await p.locator(".link", { hasText: "Mock final" }).click();
    await p.locator(".nav .cta", { hasText: "Start" }).click();
    for (let i = 0; i < 11; i++) { await p.fill("textarea", "answer " + i); await p.click(".nav .cta"); }
    for (let i = 0; i < 11; i++) { await p.locator(".kp").first().click(); await p.click(".nav .cta"); }
    const pct = await p.locator(".big").textContent();
    if (name === "chromium" && w === 390) await p.screenshot({ path: `${out}/mock-${w}.png` });
    await p.locator(".nav .cta", { hasText: "Home" }).click();
    await p.locator(".link", { hasText: "Drill" }).click();
    let d = 0;
    for (; d < 15; d++) { if (await p.locator(".opt").count()) { await p.locator(".opt").nth(1).click(); } else { await p.click(".flip"); } await p.locator(".nav .cta").click({ timeout: 4000 }).catch(async (e) => { console.log("DRILLSTUCK", name, w, d, await p.locator("#root").innerText()); throw e; }); }
    const dres = await p.locator(".big").textContent();
    await p.locator(".nav .ghost", { hasText: "Home" }).click();
    await p.locator(".link", { hasText: "Cheat sheet" }).click();
    const sheetCards = await p.locator(".card").count();
    console.log(`${name} ${w}: rows=${rows} scrollW=${sw} foundation=${fsteps}cards ${fdone} lessonCards=${steps} kps=${kps} hints=${hints} checks=${checks} mock=${pct} drill=${dres} sheet=${sheetCards}`);
    await p.close();
  }
  await b.close();
}
console.log("errors:", errs.length ? errs.join("\n") : "none");
