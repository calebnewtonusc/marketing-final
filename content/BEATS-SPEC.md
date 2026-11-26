# Beats spec (how every lesson is taught)

Model: Caleb's BISC midterm 2 app (~/code/school/bisc-101/midterm2/index.html, LESSONS array near line 3269), which he says "mogged". He rejected the paragraph cards: "a fat wall of text does nothing". He's starting from ZERO, forgot the whole midterm.

Each lesson = a sequence of BEATS shown one card at a time, each card with a picture.

Rules for a beat:
- ONE idea. 1 to 2 short sentences, MAX 28 words. Plain English a 15 year old gets. Contractions. Concrete example over abstraction.
- Bold the 1 to 3 key terms with <b>term</b>. Every bolded term must have an entry in "gloss" (lowercase key, definition under 20 words, plain English).
- Shorthand like Bio's is good: "More contrast = more intense. More affinity = calmer." ALL CAPS on the one word that matters is fine, sparingly.
- "fig": one figure id from the list below (or null). Pick the figure that SHOWS this beat. Most beats should have one.
- "cite": deck + page, from the existing lesson's cites or your own page check. Never invent a fact; only restate what's in the existing lesson JSON (already slide-checked) or a slide page you read.
- 8 to 14 beats per lesson, in teaching order: what it is, the pieces, Swain's example, how to use it, how it shows up on the exam.
- Then 2 to 3 "traps": exam traps/confusions, 1 sentence each, with cite.
- Then "say": 3 one-line prompts for a What, Why, How answer skeleton, e.g. {"what":"Contrast = ..., affinity = ...", "why":"...", "how":"..."} each under 25 words (memorize-able).
- No em dashes or en dashes anywhere. No emojis.

Figure ids (the app draws these; use exactly these strings):
validationLoop, sevenPillars, contrastAffinity, kikiBouba, lineDiag, linearMotif, hsb, colorWheel, colorArc, movement, rhythm, landingPage, funnelShape, persona, heroJourney, storybrand, oep, fbAd, tofu, superAd, audiences, audienceSize, zeroBudget, ctrCalc, cvrCalc, momTest, diffusion, cbbe, messaging, adMath

Output file per lesson group: JSON object keyed by concept id:
{ "<id>": { "beats": [{"h":"short heading","t":"text with <b>terms</b>","fig":"figId","cite":"W8S16 p20"}], "traps": [{"t":"...","cite":"..."}], "say": {"what":"","why":"","how":""}, "gloss": {"term":"definition"} } }
Validate with python3 json.load. Check word counts with a script (strip tags, split): every beat t <= 28 words.
