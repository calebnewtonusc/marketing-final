// One printable page per side: every concept's What/Why/How skeleton plus the formulas. For exam morning, not the exam (it's Lockdown Browser, no notes).
import pw from "/Users/joelnewton/node_modules/playwright/index.js";
import { readFileSync } from "fs";
const { chromium } = pw;
const root = new URL("..", import.meta.url).pathname;
const B = {};
for (const f of ["visual", "story", "ads", "traffic"]) Object.assign(B, JSON.parse(readFileSync(`${root}content/beats/${f}.json`, "utf8")));
const C = []; for (const f of ["visual", "story", "ads", "traffic"]) C.push(...JSON.parse(readFileSync(`${root}content/${f}.json`, "utf8")));
const ORDER = ["pillars","contrast-affinity","linear-motif","color","color-story","movement","rhythm","funnel","persona","hero","media","fb-ad","funnel-stages","super-ads","audiences","zero-budget","ctr","cvr"];
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
const rows = ORDER.map((id, i) => { const c = C.find((x) => x.id === id), s = B[id].say; return `<div class="c"><h3>${i + 1}. ${esc(c.title)} <span>${esc(c.cite)}</span></h3><p><b>What</b> ${esc(s.what)}</p><p><b>Why</b> ${esc(s.why)}</p><p><b>How</b> ${esc(s.how)}</p></div>`; }).join("");
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@page{size:Letter;margin:0.35in}body{font-family:Inter,Helvetica,Arial,sans-serif;color:#141414;margin:0}
h1{font-size:15px;margin:0 0 4px}.sub{font-size:9px;color:#666;margin-bottom:6px}
.g{columns:2;column-gap:14px}.c{break-inside:avoid;margin-bottom:5px;border-top:1px solid #ddd;padding-top:3px}
h3{font-size:9.6px;margin:0 0 1px}h3 span{color:#999;font-weight:500}p{font-size:8.4px;line-height:1.25;margin:0}p b{color:#b4741c;font-size:7.6px;letter-spacing:.04em;text-transform:uppercase;margin-right:3px}
.f{border:1.5px solid #b4741c;border-radius:6px;padding:5px 8px;font-size:9px;margin-top:6px;break-inside:avoid}
</style></head><body><h1>ACAD 185 final: every answer skeleton</h1><div class="sub">Thu 12/3 10am, SSL 301. Each answer: What, Why, How, then apply it to the scenario. From marketing-final.up.railway.app, every line sourced to Swain's slides.</div>
<div class="g">${rows}<div class="f"><b>CTR</b> = clicks ÷ impressions × 100. 3%+ excellent, 2 to 2.9% high, 1 to 1.9% average, under 1% revise.<br><b>CVR</b> = conversions ÷ clicks × 100. 20%+ validated, 11 to 19% medium, 10% or below revise.<br>High CTR + low CVR: fix the page. High CVR + low CTR: fix the ad or targeting. (W13S25)</div></div></body></html>`;
const b = await chromium.launch({ headless: true, channel: "chrome" });
const p = await b.newPage();
await p.setContent(html);
const out = "/Users/joelnewton/Downloads/ACAD 185 final answer skeletons.pdf";
await p.pdf({ path: out, format: "Letter", printBackground: true });
console.log(out);
await b.close();
