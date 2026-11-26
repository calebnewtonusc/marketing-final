# Marketing final prep

Study app for the ACAD 185 (Analytics and Marketing, Prof Swain) final, Thu Dec 3. It teaches the 18 concepts on Swain's locked final list (W13S25 slide 9), one at a time: a short lesson, a say-it-back in What/Why/How form graded against Swain's points, quick checks, a drill mode that brings back misses, and a timed 11-question mock final. Every teach line and grading point cites the deck and page it came from.

- `content/*.json`: lessons, written from the slide PDFs page by page
- `src/app.html`: the app; `python3 tools/build.py` inlines the content into `public/index.html`
- `tools/verify_cites.py`: pulls each cited page and flags lines whose words don't appear there (image slides, checked by eye)
- `test/flow.mjs`: walks every flow in Chromium and WebKit at 390 and 1440


Checks to run before every push (all must pass):
- `node test/figaudit.mjs $PWD/public/index.html /tmp`: every label inside its box and canvas, no stroke or other label crossing it
- `node test/fit.mjs $PWD/public/index.html`: every lesson card fits above the bottom button at 390x844, 375x667, 1280x720, 1440x900
- `node test/flow.mjs $PWD/public/index.html /tmp`: every flow in Chromium and WebKit
Then look at `figsheet.png` yourself. On 2026-11-25 the scripts that existed passed while labels spilled out of boxes and the button covered cards on a laptop.

All glory to God! ✝️❤️
