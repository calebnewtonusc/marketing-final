"""Inline content/*.json into src/app.html -> public/index.html."""
import json, pathlib, re, sys
root = pathlib.Path(__file__).resolve().parent.parent
data = []
for f in sorted((root / "content").glob("*.json")):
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
src = (root / "src/app.html").read_text()
html, n = re.subn(r"/\*DATA\*/\s*\[\]", lambda m: blob, src, count=1)
assert n == 1, "DATA placeholder not found"
bad = [c for c in ("—", "–") if c in html]
assert not bad, f"dash chars in output: {bad}"
(root / "public/index.html").write_text(html)
print(f"built {len(data)} concepts: {', '.join(ids)}")
