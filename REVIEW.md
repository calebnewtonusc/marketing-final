# Content review against the ACAD 185 slides

Scope: all 84 drill MCQs (72 in `content/{visual,story,ads,traffic}.json`, 12 in `content/beats/foundations.json`), every keyPoint, every beat/trap/say in `content/beats/*.json`, checked page by page against `second-brain/coursework/slides/ACAD-185/*.pdf` (text via pdftotext, image-only pages rendered and viewed). All math recomputed.

Result: **no drill has a wrong answer key.** Two drills have a defensible second answer, three facts are wrong or self-contradictory, four cites point at the wrong page, and three items on Swain's locked list (W13S25 p9) have no concept of their own.

---

## 1. Ambiguous drills (a distractor is also defensible)

### 1a. ads.json, `funnel-stages` drills[0] (HIGH)

- Text: "Someone has visited your pricing page three times but hasn't bought. Which ad fits them best?" Keyed: "BOFU urgent offer with proof". Distractor: "MOFU explainer".
- Problem: the keyed explanation rests on "revisiting a pricing page signals product aware". But W11S21 p36 lists MOFU awareness as "Problem Aware, Solution Aware, **Product Aware**". So a student can defend MOFU from the slide. The content's own trap (beats/ads.json funnel-stages traps[2]) says the stages overlap.
- Proof: W11S21 p33 (pricing page = product aware), p36 (MOFU includes Product Aware), p38 (BOFU = Product Aware, Most Aware; Hot Leads).
- Fix: replace option 1 `"MOFU explainer"` with `"TOFU broad value-driven video that educates or entertains"`, and replace the explanation with: `"Revisiting a pricing page signals product aware and ready to act. BOFU targets hot leads, people ready to take action, with urgency, proof and offers (W11S21 p33, p38). MOFU also includes Product Aware (p36), but its goal is trust, not the sale."`

### 1b. beats/foundations.json, `f-messaging` drills[0] (MEDIUM)

- Text: "Which of these is a PROOF POINT?" Distractor 0: "'Split costs without leaving iMessage'".
- Problem: W8S15 p36 defines proof points as "Data, testimonials, certifications, **or features** that prove the pillars are true." The distractor reads like a feature, so it is defensible.
- Proof: W8S15 p36.
- Fix: replace option 0 with `"'Kyber is the easiest way for friend groups to settle up' (the one-sentence hook)"`, so it is clearly the value proposition.

---

## 2. Wrong or self-contradictory facts

### 2a. traffic.json, `ctr` teach[6].body, plus `zero-budget` teach[5].body and cards[4].back (HIGH: wrong math)

- Text: "the zero-budget run had 149 link clicks on 8,686 impressions for a 6.32% CTR".
- Problem: 149 / 8,686 x 100 = **1.72%**, not 6.32%. The zero-budget table on p24 reuses the paid ad set's impressions and CTR: p25 shows 549 / 8,686 = 6.32%. A student who reproduces this line gets marked down for bad CTR math, in the concept the exam asks about by name ("CTR: how to calculate").
- Proof: W12S24 p24 (zero-budget table: 8,686 imps, 149 clicks, 6.32%), p25 (full ad set: 8,686 imps, 549 clicks, 6.32%).
- Fix, ctr teach[6].body: `"You are not required to measure CTR for A27 Zero Budget Traffic, but Swain shows how to calculate it. Careful with the ClarityBridge slide: its zero-budget column repeats the paid ad set's 8,686 impressions and 6.32% CTR (549 / 8,686). 149 clicks on 8,686 impressions would be 1.72%. The number to trust there is lead conversion: 42 / 149 = 28.19%. The slide's ideal rate key is CTR > 3%, L-CR > 20%."`
- Fix, zero-budget teach[5].body: replace `"8,686 impressions, 149 link clicks, 6.32% CTR,"` with `"149 link clicks,"`.
- Fix, zero-budget cards[4].back: replace `"149 clicks, 6.32% CTR,"` with `"149 clicks,"`.

### 2b. beats/visual.json, `color` beats[4].t (LOW)

- Text: "Black = luxury (Chanel, Nike)."
- Problem: Swain files Nike under black = **Strength**, not luxury. The luxury brands are Chanel, Saint Laurent and Nespresso.
- Proof: W9S18 p35.
- Fix: `"Red = energy, passion (Red Bull, Ferrari). Blue = trust, calm (Chase, PayPal). Green = growth, health (Acorns). Black = luxury and strength (Chanel, Nike)."`

### 2c. traffic.json `cvr` (teach[3], teach[4], why, how, keyPoints[3], cards[1]) and beats/traffic.json `cvr` (beats[8], say.why) (LOW: two slides disagree)

- Text: some lines say "0 to 10% Needs Revision" and others say "under 10%".
- Problem: W13S25 p14 says 0 to 10% is Needs Revision and 11 to 19% is Medium. W11S22 p27 says Needs Revision is "<10%". Neither slide covers 10.1% to 10.9%. A drill or exam answer that lands on 10% exactly reads differently depending on which line the student remembers.
- Proof: W13S25 p14 and W11S22 p27.
- Fix: standardize on the final-list deck and add one line to cvr teach[3].body: `"Use the W13S25 tiers: exactly 10% is still Needs Revision. Anything under 20% is not validated."` Change `"under 10%"` to `"10% or below"` in teach[4].body, how, and beats cvr say.why.

### 2d. beats/foundations.json, `f-metrics` beats[8].t (LOW, note only)

- Text: "CyberX: $2,000 ÷ 71 reservations = $28.16 per reservation. ÷ 30% = $93.86 CAC."
- Problem: these match the slide, but the slide truncates. 2000 / 71 = 28.169, which rounds to $28.17, and 28.169 / 0.30 = $93.90. If the student recomputes on the exam, either answer should pass. Keep the slide's figures and add the caveat so the student isn't thrown by a mismatch.
- Proof: W4S8 p53-54.
- Fix: append `" (Swain's slide truncates. Exact math gives $28.17 and about $93.90.)"`

---

## 3. Cites that point at the wrong page

| File, path                                     | Text                                                                                                | Cited      | Correct      |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------- | ---------- | ------------ |
| beats/visual.json `pillars` beats[9]           | "Tone is brightness, from black to white..."                                                        | W8S16 p37  | W8S16 p50    |
| beats/visual.json `contrast-affinity` beats[7] | "With tone, whichever image has the bigger gap between bright and dark is the higher contrast one." | W8S16 p41  | W8S16 p51-52 |
| beats/ads.json `funnel-stages` beats[6]        | Final Boss Sour "Hey kid, want some candy?"                                                         | W11S21 p34 | W11S21 p35   |
| beats/ads.json `funnel-stages` beats[10]       | review ad and "Free bag with your first order"                                                      | W11S21 p38 | W11S21 p39   |

---

## 4. Exam-list items with no concept of their own

Swain's locked list (W13S25 p9) has 21 items. The app has 18 concepts. These three are folded in somewhere else or left out:

- **#2 Basic Visual Elements (W8S16)** is merged into `pillars`. It's probably the same idea (W8S16 p19 titles the seven-element slide "Basic Visual Elements"), so add a line to the `pillars` oneLiner: `"Swain lists 'Basic Visual Elements' as its own exam item: it is these same seven components (W8S16 p19)."`
- **#4 Space -> Depth Cues -> Vanishing Point (W8S16)** sits inside `pillars` with no drill on the vanishing point itself. See the gaps for `pillars` below.
- **#12 Messaging and Direction Summary (W10S19)** only exists as the `f-messaging` foundation, with 2 drills and no what/why/how scenario. W10S19 holds no messaging content (p10 is a tweet, p11 is the A21 preview), so W8S15 p33-38 is the source. Promote it to a full concept, or at least add a scenario: `"What is a messaging framework, why does it matter, and how would you build one for your product?"`

---

## 5. Biggest gaps per concept (exam-relevant ideas on the slides that the content leaves out)

- **pillars / space (#4)**
  - Putting the subject at the center of the vanishing point raises intensity, and our eyes go there because "it is pleasing to us to look where we are going" (W8S16 p24-25). Add as a beat.
  - The Shining: the lines pull you to the vanishing point, you can't see what's ahead of the child, so it reads as intense (W8S16 p26). That's Swain's go-to vanishing-point example and it's missing everywhere.
- **contrast-affinity**
  - Limited space _decreases_ contrast and _increases_ affinity, keeping attention in one area (W8S16 p33). visual.json says it "mixes deep and flat cues" but never names the contrast/affinity direction, which is the exam angle.
- **color**
  - The hue map covers only red, blue, green and black. Orange (warm, friendly), yellow (joy, attention), purple (luxury, romance), pink (optimism), brown (trust, earthy) and white (cleanliness, science) are missing from beats (W9S18 p15-33). A "which hue for X brand" question can hit any of them.
- **hero**
  - The Performance & Judgment and Imagery & Feelings pro tips: quantify the pain ("Alex tracks 6 tools across 4 departments..."), show a tangible benefit, show why the user trusts it, then vivid imagery plus a named feeling (W10S20 p155-156). This is the "how to use" half of item #13. The content only says "mix left brain and right brain".
  - Storyboarding as the delivery method: Hitchcock edited in pre-production, and storyboards are for anyone who "wants tight control over the narrative" (W10S20 p18-27).
- **audiences**
  - Warby Parker built lookalikes from its first wave of buyers, and Duolingo built lookalikes from active learners (W11S21 p22-23). This is the only real-world proof of the Lookalike type. Duolingo appears in story.json only as a scenario prompt.
- **f-messaging (#12)**
  - Clay case: a platform that does many things is messaged narrowly as a Go To Market tool (W8S15 p38). Ask "what if they messaged it as a tool that can do anything?" It pairs with the VW Phaeton as the second case study.
  - The other "why messaging matters" bullets beyond the 80% stat: one shared framework aligns sales, marketing and support, and it builds emotional connection (W8S15 p34).

Every other concept (linear-motif, color-story, movement, rhythm, funnel, persona, media, fb-ad, funnel-stages, super-ads, zero-budget, ctr, cvr) covers its slides with no exam-relevant gap found.

---

## 6. Checked and correct (no action)

- All CTR and CVR drill math: 45/3,000 = 1.5%, 60/2,400 = 2.5%, 30/120 = 25%, 52/400 = 13%, 1,000/50,000 = 2%, 42/149 = 28.19%, 17/23 = 73.9%.
- Tier placements against W13S25 p12 and p14.
- Every film-to-concept pairing: La La Land/Mad Max, 2001/Whiplash, Her/Saving Private Ryan, Lost in Translation/Uncut Gems, Amélie, Traffic, Breaking Bad.
- StoryBrand mapping, Zero Breeze labels and numbers, FB ad layout and attention order, Meta audience types and meter, Dream 100, the four no-money channels (highlighted on W12S24 p19), Mom Test rules, adopter categories, CBBE order, 80/20.
