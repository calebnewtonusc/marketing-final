"""Build the no-writing drill pages from the recall renderer.

public/cram.html      every list (the 7 components, 3 audiences, StoryBrand 7...)
public/skeleton.html  the key words of each concept's What, Why and How

Both are loops: a miss or a first-letter cue resets that card and sends it back 3 cards
later; a card leaves after 2 clean passes. Progress saves in this browser.
"""
import json, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
renderer = (root / "src/exercises.js").read_text()
dump = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")

STYLE = """
body{margin:0;background:#0e0d0c;color:#f1ece4;font-family:Inter,ui-sans-serif,system-ui,sans-serif}
main{max-width:720px;margin:0 auto;padding:28px 18px 80px}
.top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:18px}
.top h1{font-size:22px;margin:0}.meta{color:#a59d92;font-size:15px}
.bar{height:6px;background:#ffffff14;border-radius:4px;overflow:hidden;margin-bottom:22px}.bar i{display:block;height:100%;background:#f4b24a}
.next{margin-top:16px;padding:12px 20px;background:#f4b24a;color:#211805;border:0;border-radius:9px;font:inherit;font-weight:700;cursor:pointer}
.ghost{background:none;color:#a59d92;border:0;text-decoration:underline;font:inherit;cursor:pointer;margin-top:28px;margin-right:16px}
a.home{color:#a59d92}.done{font-size:20px;line-height:1.5}
"""


def page(filename, title, items, key):
    html = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>ACAD 185: {title}</title><style>{STYLE}</style></head><body><main id="app"></main>
<script>
{renderer}
const ITEMS = {dump(items)};
const KEY = "{key}", TITLE = {dump(title)};
""" + """
let S = JSON.parse(localStorage.getItem(KEY) || "null");
const fresh = () => ({ queue: ITEMS.map(i => i.id).sort(() => Math.random() - 0.5), clean: {} });
if (!S || !Array.isArray(S.queue)) S = fresh();
S.queue = S.queue.filter(id => ITEMS.some(i => i.id === id));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const app = document.getElementById("app");
function paint() {
  app.innerHTML = "";
  const mastered = ITEMS.filter(i => (S.clean[i.id] || 0) >= 2).length;
  const top = document.createElement("div"); top.className = "top";
  top.innerHTML = `<h1>${TITLE}</h1><span class="meta">${mastered}/${ITEMS.length} locked in</span>`;
  const bar = document.createElement("div"); bar.className = "bar";
  bar.innerHTML = `<i style="width:${(100 * mastered / ITEMS.length).toFixed(1)}%"></i>`;
  app.append(top, bar);
  if (!S.queue.length) {
    const d = document.createElement("p"); d.className = "done";
    d.textContent = "All locked in twice. Run it once more right before bed and once tomorrow morning.";
    app.appendChild(d);
  } else {
    const task = ITEMS.find(i => i.id === S.queue[0]);
    let peeked = false;
    const card = renderExercise(task, (ok) => {
      const id = S.queue.shift();
      S.clean[id] = ok && !peeked ? (S.clean[id] || 0) + 1 : 0;
      if ((S.clean[id] || 0) < 2) S.queue.splice(Math.min(3, S.queue.length), 0, id);
      save();
      const next = document.createElement("button"); next.className = "next";
      next.textContent = S.queue.length ? "Next" : "Finish";
      next.onclick = paint; app.appendChild(next); next.focus();
    }, () => { peeked = true; });
    app.appendChild(card);
    const first = card.querySelector("input"); if (first) first.focus();
  }
  const reset = document.createElement("button"); reset.className = "ghost";
  reset.textContent = "Start the loop over";
  reset.onclick = () => { S = fresh(); save(); paint(); };
  const home = document.createElement("a"); home.className = "home"; home.href = "./"; home.textContent = "Back to the site";
  app.append(reset, home);
}
paint();
</script><script src="pace.js" data-block="Lists, then key words"></script></body></html>
"""
    (root / "public" / filename).write_text(html)
    print(filename, "built with", len(items), "cards")


page("cram.html", "Lock the lists", json.loads((root / "content/exercises-recall.json").read_text()), "acad185-cram-v1")

sk = root / "content/skeleton.json"
if sk.exists():
    cards = []
    for s in json.loads(sk.read_text()):
        cards.append({"id": s["id"], "concept": s["concept"], "type": "recall", "q": s["q"], "items": s["items"],
                      "why": s["model"], "hint": "Think about what a grader would circle in a full-credit answer.",
                      "cite": s.get("cite", "")})
    page("skeleton.html", "Answer skeletons: What / Why / How", cards, "acad185-skeleton-v1")
