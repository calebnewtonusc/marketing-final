import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, webkit } from "playwright";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const url = process.argv[2] || `file://${repo}/public/index.html`;
const output = process.argv[3] || `${repo}/.ui-proof/teaching`;
await fs.mkdir(output, { recursive: true });
const failures = [];
let assertions = 0;
const check = (condition, message) => {
  assertions++;
  if (!condition) failures.push(message);
};
const expected = [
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

async function answer(page, text) {
  const options = page.locator(".opt:not([disabled])");
  const count = await options.count();
  for (let i = 0; i < count; i++) {
    if ((await options.nth(i).innerText()).trim() === text.trim()) {
      await options.nth(i).click();
      return;
    }
  }
  throw new Error(`Answer unavailable: ${text}`);
}

async function interact(page, locator) {
  const ranges = locator.locator('input[type="range"]');
  if (await ranges.count()) {
    await ranges.first().evaluate((input) => {
      const min = Number(input.min || 0),
        max = Number(input.max || 100);
      input.value = Number(input.value) === max ? String(min) : String(max);
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });
    return;
  }
  const buttons = locator.locator("button");
  const count = await buttons.count();
  assert(count > 0, "Every visual lab needs an actual control");
  await buttons.nth(count > 1 ? 1 : 0).click();
}

async function layout(page, name, width, id, step) {
  const metrics = await page.evaluate(() => {
    const nav = document.querySelector("#navin")?.getBoundingClientRect();
    const card = document
      .querySelector(".lcard:not(.lab-card):not(.picture-check)")
      ?.getBoundingClientRect();
    return {
      width: document.documentElement.scrollWidth,
      cardBottom: card?.bottom,
      navTop: nav?.top,
    };
  });
  check(
    metrics.width <= width,
    `${name} ${width} ${id} ${step}: horizontal overflow ${metrics.width}`,
  );
  if (metrics.cardBottom && metrics.navTop) {
    check(
      metrics.cardBottom <= metrics.navTop + 2,
      `${name} ${width} ${id} ${step}: teaching card obscured by navigation (${Math.round(metrics.cardBottom - metrics.navTop)}px)`,
    );
  }
}

for (const [browserName, engine] of [
  ["chromium", chromium],
  ["webkit", webkit],
]) {
  let browser;
  try {
    browser = await engine.launch({
      headless: true,
      ...(browserName === "chromium" ? { channel: "chrome" } : {}),
    });
  } catch (error) {
    failures.push(
      `${browserName}: browser unavailable: ${error.message.split("\n")[0]}`,
    );
    continue;
  }
  try {
    for (const [width, height] of [
      [390, 844],
      [1440, 900],
    ]) {
      const page = await browser.newPage({
        viewport: { width, height },
        reducedMotion: "reduce",
      });
      page.on("pageerror", (error) =>
        failures.push(`${browserName} ${width}: ${error.message}`),
      );
      page.on("console", (message) => {
        if (message.type() === "error")
          failures.push(`${browserName} ${width}: console ${message.text()}`);
      });
      try {
        await page.goto(url);
        const contents = await page.evaluate(() => ({
          ids: C.map((c) => c.id),
          mock: MOCKQ.map((q) => ({ id: q.id, concepts: q.concepts })),
          labs: LAB_IDS,
          checks: Object.keys(LAB_CHECKS),
        }));
        check(
          JSON.stringify(contents.ids) === JSON.stringify(expected),
          `${browserName} ${width}: final concept list drifted`,
        );
        check(
          contents.mock.length === 11,
          `${browserName} ${width}: mock must have 11 questions`,
        );
        const mockConcepts = new Set(contents.mock.flatMap((q) => q.concepts));
        check(
          expected.every((id) => mockConcepts.has(id)) &&
            mockConcepts.size === 18,
          `${browserName} ${width}: mock must cover precisely all 18 concepts`,
        );
        check(
          expected.every(
            (id) => contents.labs.includes(id) && contents.checks.includes(id),
          ),
          `${browserName} ${width}: each concept needs a visual lab and picture check`,
        );
        check(
          (await page.locator(".row").count()) === 18,
          `${browserName} ${width}: home must show 18 concept rows`,
        );
        check(
          (await page.locator(".startrow").count()) === 0,
          `${browserName} ${width}: unrelated midterm foundation detour remains`,
        );
        check(
          !/SSL 301|Thu 11\/26|Mon 11\/30|10am/.test(
            await page.locator("#root").innerText(),
          ),
          `${browserName} ${width}: stale exam or study schedule remains`,
        );

        // Exercise every lab outside its lesson to isolate visual controls from navigation.
        for (const id of expected) {
          const before = await page.evaluate((conceptId) => {
            document.querySelector("#qa-lab")?.remove();
            const host = document.createElement("div");
            host.id = "qa-lab";
            host.style.cssText =
              "position:relative;max-width:360px;margin:auto;background:#1f1c19";
            host.dataset.actions = "0";
            host.appendChild(
              makeLab(conceptId, () => {
                host.dataset.actions = String(Number(host.dataset.actions) + 1);
              }),
            );
            document.body.prepend(host);
            return host.innerHTML;
          }, id);
          const host = page.locator("#qa-lab");
          await interact(page, host);
          const after = await host.innerHTML();
          if (browserName === "chromium")
            await page.screenshot({ path: `${output}/lab-${id}-${width}.png` });
          check(
            before !== after,
            `${browserName} ${width} ${id}: lab control does not change the visual`,
          );
          check(
            Number(await host.getAttribute("data-actions")) > 0,
            `${browserName} ${width} ${id}: interaction not reported to lesson`,
          );
          await host.evaluate((element) => element.remove());
        }

        // Walk each complete teaching sequence and its picture check through real controls.
        for (const id of expected) {
          await page.evaluate(
            (conceptId) => go(() => learn(C.find((c) => c.id === conceptId))),
            id,
          );
          let reachedWriting = false;
          for (let step = 0; step < 60; step++) {
            await layout(page, browserName, width, id, step);
            if (await page.locator("textarea").count()) {
              reachedWriting = true;
              break;
            }
            const liveOptions = page.locator(".opt:not([disabled])");
            if (await liveOptions.count()) {
              const correct = await page.evaluate((conceptId) => {
                const q = LAB_CHECKS[conceptId];
                return q.o[q.a];
              }, id);
              await answer(page, correct);
            }
            const lab = page.locator(".lab-card .vlab").first();
            if (
              (await lab.count()) &&
              !(await page.evaluate(
                (conceptId) => !!S.labDone?.[conceptId],
                id,
              ))
            )
              await interact(page, lab);
            if (
              (await lab.count()) &&
              browserName === "chromium" &&
              ["color", "funnel", "ctr"].includes(id)
            ) {
              await page.screenshot({
                path: `${output}/teaching-lab-${id}-${width}.png`,
              });
            }
            const next = page.locator(".nav .cta");
            if (!(await next.count()))
              throw new Error(`${id} step ${step}: missing next action`);
            if (await next.isDisabled())
              throw new Error(
                `${id} step ${step}: next stays disabled after interaction/check`,
              );
            if (step === 2 && id === "pillars") {
              const saved = await page.evaluate(() => S.positions?.pillars);
              await page.reload();
              await page.evaluate(() => go(() => learn(C[0])));
              check(
                (await page.evaluate(() => S.positions?.pillars)) === saved,
                `${browserName} ${width}: reload discarded teaching position`,
              );
            }
            if (
              browserName === "chromium" &&
              ["color", "funnel", "ctr"].includes(id) &&
              step === 3
            )
              await page.screenshot({ path: `${output}/${id}-${width}.png` });
            await next.click();
          }
          check(
            reachedWriting,
            `${browserName} ${width} ${id}: teaching sequence never reached written practice`,
          );
          if (!reachedWriting) continue;
          if (id === "pillars") {
            await page.locator("textarea").fill("");
            const before = await page.evaluate(() => !!S.written?.pillars);
            const next = page.locator(".nav .cta");
            if ((await next.count()) && !(await next.isDisabled()))
              await next.click();
            check(
              (await page.evaluate(() => !!S.written?.pillars)) === before,
              `${browserName} ${width}: empty answer earned writing completion`,
            );
          }
        }

        // A missed practice question must return after the other questions, not disappear.
        await page.evaluate(() => {
          delete S.practice.pillars;
          go(() => drillsFor(C[0]));
        });
        const firstQuestion = await page
          .locator(".question")
          .first()
          .innerText();
        const firstCorrect = await page.evaluate(() => {
          const c = C[0];
          const i = S.practice[c.id].queue[0];
          const q = c.drills[i];
          return q.o[q.a];
        });
        const opts = page.locator(".opt:not([disabled])");
        for (let i = 0; i < (await opts.count()); i++) {
          if ((await opts.nth(i).innerText()).trim() !== firstCorrect.trim()) {
            await opts.nth(i).click();
            break;
          }
        }
        await page.locator(".nav .cta").click();
        let sawMissAgain = false;
        for (let step = 0; step < 15; step++) {
          if (!(await page.locator(".opt:not([disabled])").count())) break;
          if (
            (await page.locator(".question").first().innerText()) ===
            firstQuestion
          )
            sawMissAgain = true;
          const correct = await page.evaluate(() => {
            const c = C[0];
            const i = S.practice[c.id].queue[0];
            const q = c.drills[i];
            return q.o[q.a];
          });
          await answer(page, correct);
          await page.locator(".nav .cta").click();
        }
        check(
          sawMissAgain,
          `${browserName} ${width}: missed practice question never returned`,
        );
        check(
          await page.evaluate(() => S.practice.pillars.queue.length === 0),
          `${browserName} ${width}: correct retries did not finish practice`,
        );
        check(
          !(await page.evaluate(() => !!S.completed?.pillars)),
          `${browserName} ${width}: objective practice alone claimed full completion without written check`,
        );

        // Review is limited to learned concepts and keeps the exact missed queue across reload.
        await page.evaluate(() => {
          S.completed = { pillars: true };
          S.review = null;
          go(drill);
        });
        check(
          await page.evaluate(() =>
            S.review.queue.every((item) => item.id === "pillars"),
          ),
          `${browserName} ${width}: review tested an untaught concept`,
        );
        const reviewCorrect = await page.evaluate(() => {
          const item = S.review.queue[0];
          const question = C.find((c) => c.id === item.id).drills[item.index];
          return question.o[question.a];
        });
        const reviewOptions = page.locator(".opt:not([disabled])");
        for (let i = 0; i < (await reviewOptions.count()); i++) {
          if (
            (await reviewOptions.nth(i).innerText()).trim() !==
            reviewCorrect.trim()
          ) {
            await reviewOptions.nth(i).click();
            break;
          }
        }
        const savedReview = await page.evaluate(() => JSON.stringify(S.review));
        await page.reload();
        await page.evaluate(() => go(drill));
        check(
          (await page.evaluate(() => JSON.stringify(S.review))) === savedReview,
          `${browserName} ${width}: reload lost the review miss queue`,
        );
        for (
          let step = 0;
          step < 20 && (await page.locator(".opt:not([disabled])").count());
          step++
        ) {
          const correct = await page.evaluate(() => {
            const item = S.review.queue[0];
            const question = C.find((c) => c.id === item.id).drills[item.index];
            return question.o[question.a];
          });
          await answer(page, correct);
          await page.locator(".nav .cta").click();
        }
        check(
          await page.evaluate(() => S.review.queue.length === 0),
          `${browserName} ${width}: review misses never finished`,
        );

        // Saved drafts survive navigation and reload without being treated as verified answers.
        await page.evaluate(() => go(() => sayBack(C[1])));
        await page
          .locator("textarea")
          .fill("Draft: contrast means difference.");
        await page.reload();
        await page.evaluate(() => go(() => sayBack(C[1])));
        check(
          (await page.locator("textarea").inputValue()) ===
            "Draft: contrast means difference.",
          `${browserName} ${width}: draft was lost`,
        );
        await page.locator(".nav .cta").click();
        check(
          await page.locator(".nav .cta").isDisabled(),
          `${browserName} ${width}: written comparison can be skipped without acknowledgment`,
        );
        check(
          (await page.locator(".kp.on").count()) === 0,
          `${browserName} ${width}: shared words automatically marked writing correct`,
        );
        await page.locator(".compared").check();
        check(
          !(await page.locator(".nav .cta").isDisabled()),
          `${browserName} ${width}: acknowledged comparison cannot continue`,
        );
        await page.locator(".nav .cta").click();
        check(
          await page.evaluate(() => S.written["contrast-affinity"] === true),
          `${browserName} ${width}: written comparison was not saved`,
        );

        // The mock is an unaided response flow; rubric points are only shown after submission.
        await page.evaluate(() => go(mockStart));
        await page.locator(".nav .cta").click();
        for (let i = 0; i < 11; i++) {
          check(
            (await page.locator(".kp").count()) === 0,
            `${browserName} ${width}: mock leaked rubric before submission`,
          );
          await page
            .locator("textarea")
            .fill(`Independent practice response ${i + 1}`);
          await page.locator(".nav .cta").click();
        }
        for (let i = 0; i < 11; i++) {
          check(
            (await page.locator(".compared").count()) === 1,
            `${browserName} ${width}: mock question ${i + 1} missing honest self-check`,
          );
          await page.locator(".compared").check();
          await page.locator(".nav .cta").click();
        }
        check(
          /self-check/i.test(await page.locator("#root").innerText()),
          `${browserName} ${width}: mock result implies automatic grading`,
        );
        await page.evaluate(() => go(home));
        await page.screenshot({
          path: `${output}/home-${browserName}-${width}.png`,
          fullPage: false,
        });
        console.log(
          `${browserName} ${width}x${height}: all 18 lesson flows checked`,
        );
      } catch (error) {
        failures.push(`${browserName} ${width}: ${error.stack}`);
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
}
console.log(`${assertions} teaching assertions; ${failures.length} failures`);
for (const failure of failures) console.log(`FAIL ${failure}`);
process.exitCode = failures.length ? 1 : 0;
