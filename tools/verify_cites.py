"""For every cite 'WxSy pN', pull page N of that deck and score word overlap with the line it backs."""
import json, pathlib, re, subprocess, glob
SL = pathlib.Path.home() / "second-brain/coursework/slides/ACAD-185"
root = pathlib.Path(__file__).resolve().parent.parent
cache = {}
def page(deck, n):
    k = (deck, n)
    if k not in cache:
        pdf = glob.glob(str(SL / f"{deck} *.pdf"))
        pdf = [p for p in pdf if not p.endswith(".new")]
        if not pdf: cache[k] = None
        else: cache[k] = subprocess.run(["pdftotext","-f",str(n),"-l",str(n),"-layout",pdf[0],"-"],capture_output=True,text=True).stdout.lower()
    return cache[k]
W = lambda s: {w for w in re.findall(r"[a-z]{5,}", s.lower())}
rows = []
for f in sorted((root/"content").glob("*.json")):
    for d in json.loads(f.read_text()):
        items = [(t["cite"], t["h"]+" "+t["body"]) for t in d["teach"]] + [(k["cite"], k["text"]) for k in d["keyPoints"]]
        for cite, text in items:
            pages = []
            for m in re.finditer(r"(W\d+S\d+)\s*pp?\.?\s*([\d,\- and]+)", cite):
                deck = m.group(1)
                for part in re.findall(r"\d+(?:-\d+)?", m.group(2)):
                    a, _, b = part.partition("-")
                    pages += [(deck, n) for n in range(int(a), int(b or a)+1)]
            if not pages: rows.append((d["id"], cite, 0.0, "NO PAGE", text[:70])); continue
            txt = " ".join(filter(None, (page(dk, n) for dk, n in pages)))
            w = W(text); hit = len([x for x in w if x in txt]) / max(len(w),1)
            rows.append((d["id"], cite, hit, "", text[:70]))
low = [r for r in rows if r[2] < 0.25]
print(f"{len(rows)} cited lines, {len(low)} below 25% word overlap with their page (image slides or paraphrase, read these):")
for r in low: print(f"  {r[0]:16} {r[1]:22} {r[2]:.2f} {r[3]} {r[4]}")
