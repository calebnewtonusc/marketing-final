"""Inline content/*.json into src/app.html -> public/index.html."""
import json, pathlib, re, sys
root = pathlib.Path(__file__).resolve().parent.parent
data = []
for f in sorted((root / "content").glob("*.json")):
    if f.stem == "mock" or f.stem.startswith("exercises-"):
        continue
    data += json.loads(f.read_text())
ids = [d["id"] for d in data]
assert len(ids) == len(set(ids)), "duplicate ids"
need = {"id","title","cite","oneLiner","teach","what","why","how","keyPoints","kyber","drills","cards","scenario"}
for d in data:
    miss = need - d.keys()
    assert not miss, (d["id"], miss)
    for q in d["drills"]:
        assert 0 <= q["a"] < len(q["o"]), (d["id"], q["q"])
blob = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
FIGIDS = set(re.findall(r"^  (\w+): \(", (root / "src/figs.js").read_text(), re.M))
beats, found = {}, []
for f in sorted((root / "content/beats").glob("*.json")):
    d = json.loads(f.read_text())
    if f.stem == "foundations":
        for k, v in d.items():
            found.append({"id": k, "isF": True, **v})
    else:
        beats.update(d)
for k, v in list(beats.items()) + [(f["id"], f) for f in found]:
    bs = v["beats"]
    figs = [b.get("fig") for b in bs]
    for i, b in enumerate(bs):  # a card w no figure borrows the nearest one in its lesson, like the bio app
        if not b.get("fig"):
            near = [figs[j] for j in sorted(range(len(bs)), key=lambda j: abs(j - i)) if figs[j]]
            b["fig"] = near[0] if near else None
    for b in bs:
        if k == "media" and not b.get("fig"):
            b["fig"] = "oep"
        assert not b.get("fig") or b["fig"] in FIGIDS, (k, b.get("fig"))
        n = len(re.sub(r"<[^>]+>", "", b["t"]).split())
        assert n <= 32, (k, n, b["t"])
assert len(data) == 18, "final scope must have exactly 18 concepts"
missing = [d["id"] for d in data if d["id"] not in beats]
assert not missing, missing
print("beats for", len(beats), "of", len(data), "concepts; missing:", missing, "| foundations:", len(found))
src = (root / "src/app.html").read_text()
dump = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
src = re.sub(r"/\*BEATS\*/\s*\{\}", lambda m: dump(beats), src, count=1)
mock = json.loads((root / "content/mock.json").read_text())
assert len(mock) == 11, "mock must have 11 questions"
assert {cid for q in mock for cid in q["concepts"]} == set(ids), "mock must cover all 18 concepts"
for q in mock:
    assert all(c in ids for c in q["concepts"]), q["id"]
src = re.sub(r"/\*MOCKQ\*/\s*\[\]", lambda m: dump(mock), src, count=1)
src = re.sub(r"/\*FOUND\*/\s*\[\]", lambda m: "[]", src, count=1)
src = src.replace("/*FIGS*/", (root / "src/figs.js").read_text(), 1)
src = src.replace("/*LABS*/", (root / "src/labs.js").read_text(), 1)
exercises = []
for f in sorted((root / "content").glob("exercises-*.json")):
    exercises += json.loads(f.read_text())
assert len({t['id'] for t in exercises}) == len(exercises), "duplicate exercise ids"
assert {t['concept'] for t in exercises} == set(ids), "exercise bank must cover all 18"
for task in exercises:
    assert task['type'] in {'tap','match','order','number','choice'}, task['id']
    assert task.get('cite') and task.get('why') and task.get('hint'), task['id']
src = re.sub(r"/\*EXERCISES\*/\s*\[\]", lambda m: dump(exercises), src, count=1)
src = src.replace("/*EXERCISE_RENDERER*/", (root / "src/exercises.js").read_text(), 1)
src = src.replace("/*GUIDED*/", (root / "src/guided.js").read_text(), 1)
src = src.replace("/*STUDIOS*/", "\n".join((root / "src" / name).read_text() for name in ["studio-visual.js", "studio-strategy.js", "studio-ads.js", "studio-metrics.js"]), 1)
html, n = re.subn(r"/\*DATA\*/\s*\[\]", lambda m: blob, src, count=1)
assert n == 1, "DATA placeholder not found"
bad = [c for c in ("—", "–") if c in html]
assert not bad, f"dash chars in output: {bad}"
(root / "public/index.html").write_text(html)
print(f"built {len(data)} concepts: {', '.join(ids)}")
