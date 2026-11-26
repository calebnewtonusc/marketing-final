# Marketing final prep

Study app for the ACAD 185 (Analytics and Marketing, Prof Swain) final, Thu Dec 3. It teaches the 18 concepts on Swain's locked final list (W13S25 slide 9), one at a time: a short lesson, a say-it-back in What/Why/How form graded against Swain's points, quick checks, a drill mode that brings back misses, and a timed 11-question mock final. Every teach line and grading point cites the deck and page it came from.

- `content/*.json`: lessons, written from the slide PDFs page by page
- `src/app.html`: the app; `python3 tools/build.py` inlines the content into `public/index.html`
- `tools/verify_cites.py`: pulls each cited page and flags lines whose words don't appear there (image slides, checked by eye)
- `test/flow.mjs`: walks every flow in Chromium and WebKit at 390 and 1440

All glory to God! ✝️❤️
