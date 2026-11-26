"""One-off: insert the beats the 11/25 content review found missing (REVIEW.md section 5). Pure JSON edits, no network."""
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent / "content/beats"


def load(name):
    return json.loads((ROOT / name).read_text())


def save(name, data):
    (ROOT / name).write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")


v = load("visual.json")
P = v["pillars"]["beats"]
P.insert(7, {"h": "Vanishing point", "t": "Our eyes go to a <b>vanishing point</b>, since it's pleasing to look where we're going. Put the subject AT it for high intensity.", "fig": "vanishingPoint", "cite": "W8S16 p24-25"})
P.insert(8, {"h": "The Shining", "t": "The hallway lines pull you to the vanishing point, and you can't see what's ahead of the kid. That's why it feels so intense.", "fig": "vanishingPoint", "cite": "W8S16 p26"})
v["pillars"]["gloss"]["vanishing point"] = "the spot where parallel lines seem to meet in the distance, like train tracks"
v["pillars"].setdefault("traps", []).append({"t": "Swain lists 'Basic Visual Elements' as its own exam item. It's these same 7 components: space, line, shape, tone, color, movement, rhythm.", "cite": "W8S16 p19"})
CA = v["contrast-affinity"]["beats"]
CA.insert(6, {"h": "Limited space", "t": "<b>Limited space</b> mixes deep and flat cues with surface divisions. That DECREASES contrast and INCREASES affinity: calmer, more controlled.", "fig": "contrastAffinity", "cite": "W8S16 p33"})
v["contrast-affinity"]["gloss"]["limited space"] = "a frame that mixes deep and flat cues, split into sections, so it feels controlled and calm"
v["color"]["beats"].insert(5, {"h": "The rest of the hue map", "t": "Orange = warm, fun (Home Depot). Yellow = joy, attention (McDonald's). Purple = luxury, romance (Cadbury). Pink = optimism (Lyft). Brown = trust, earthy (UPS). White = clean, science (Apple).", "fig": "colorWheel", "cite": "W9S18 p15-33"})
save("visual.json", v)

s = load("story.json")
H = s["hero"]["beats"]
H.insert(13, {"h": "Pro tip: make it measurable", "t": "Quantify the pain: 'Alex tracks 6 tools and misses 1 deadline a month.' Show a tangible benefit, and WHY they trust it (data, social proof).", "fig": "storybrand", "cite": "W10S20 p155"})
H.insert(14, {"h": "Pro tip: make them feel it", "t": "Then add vivid imagery and name the feeling. Function alone feels flat, feeling alone feels fake. A good storyboard does both.", "fig": "storybrand", "cite": "W10S20 p156"})
save("story.json", s)

t = load("traffic.json")
t["audiences"]["beats"].insert(9, {"h": "Lookalikes in real life", "t": "Warby Parker built lookalikes from its first wave of online buyers. Duolingo built them from its active learners. Start from your BEST people.", "fig": "audiences", "cite": "W11S21 p22-23"})
save("traffic.json", t)

f = load("foundations.json")
M = f["f-messaging"]["beats"]
M.insert(9, {"h": "Say less, win more", "t": "Swain's case: a data platform that can do almost anything messages itself narrowly, as a tool for Go To Market campaigns. Narrow is clearer.", "fig": "messaging", "cite": "W8S15 p38"})
M.insert(2, {"h": "It aligns the team", "t": "One shared framework means sales, marketing and support all tell the SAME story. And simple, jargon-free words build trust.", "fig": "messaging", "cite": "W8S15 p34"})
save("foundations.json", f)
print("inserted")
