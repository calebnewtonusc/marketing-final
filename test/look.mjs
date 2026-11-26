import { chromium } from "playwright";
const [file, out] = process.argv.slice(2);
const b = await chromium.launch({ headless: true, channel: "chrome" });
for (const [w, h, tag] of [[1440, 900, "d"], [390, 844, "m"]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  for (const [r, k] of [[0, 0], [2, 3], [10, 2], [13, 2], [17, 5]]) {
    await p.goto("file://" + file);
    await p.locator(".row").nth(r).click();
    for (let i = 0; i < k; i++) await p.locator(".nav .cta").click();
    await p.waitForTimeout(450);
    await p.screenshot({ path: `${out}/lk-${tag}-${r}.png` });
  }
  await p.close();
}
await b.close();
