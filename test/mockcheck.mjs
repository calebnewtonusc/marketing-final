// The mock must pull from the Swain-style bank, show each question's own math points, and credit the concepts it covers.
import pw from "/Users/joelnewton/node_modules/playwright/index.js";
const { chromium } = pw;
const [file, out] = process.argv.slice(2);
const b = await chromium.launch({ headless: true, channel: "chrome" });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
const errs = []; p.on("pageerror", (e) => errs.push(e.message));
await p.goto(file.startsWith("http") ? file : "file://" + file);
await p.locator(".link", { hasText: "Mock final" }).click();
await p.locator(".nav .cta").click();
const qs = [];
for (let i = 0; i < 11; i++) { qs.push(await p.locator(".card p").first().textContent()); await p.fill("textarea", "CTR = 180 / 12000 = 1.5% average"); await p.locator(".nav .cta").click(); }
const kp = await p.locator(".kp").count();
await p.screenshot({ path: `${out}/mockgrade.png` });
for (let i = 0; i < 11; i++) { await p.locator(".kp").first().click(); await p.locator(".nav .cta").click(); }
const lv = await p.evaluate(() => JSON.parse(localStorage.getItem("acad185final.v1")).miss);
console.log("bank questions seen:", qs.filter((q) => /You're|Name Swain|What are|What is|Walk|Explain|Label|An ad|Your/.test(q)).length, "of 11; first grade page points:", kp, "; concepts marked:", Object.keys(lv).filter((k) => !k.startsWith("q-")).length, "; errors:", errs.length ? errs : "none");
await b.close();
