# Marketing final prep

Study app for Swain's revised 18-concept ACAD 185 final list (W14S27). The course assumes no prior knowledge and stays within that list.

Each concept has a short visual walkthrough, a hands-on diagram, a picture question, an unaided What/Why/How response, and scenario practice. Missed questions repeat until answered correctly. Written responses use an explicitly labeled self-check against cited slide points. The 11-question mock covers all 18 concepts and withholds the comparison until submission.

Progress, lesson position, drafts, practice queues, and mock answers save in this browser. This version uses a fresh progress key and preserves the prior version's saved state.

- `content/*.json`: source-cited teaching and practice
- `content/beats/*.json`: short teaching steps
- `src/figs.js`: teaching diagrams
- `src/labs.js`: 18 interactive examples and picture checks
- `src/app.html`: study flow
- `python3 tools/build.py`: creates `public/index.html`
- `node test/teaching.mjs`: Chromium and WebKit learning, retry, persistence, layout, and mock checks at phone and laptop sizes
- `node test/figaudit.mjs /absolute/path/public/index.html /output/directory`: figure-label geometry

The older `test/flow.mjs` and `test/fit.mjs` target the replaced foundation/flashcard flow; `test/teaching.mjs` verifies the current flow. Tests verify the software, not learning outcomes.

The existing Railway service deploys on pushes to main. Caddy revalidates the HTML so a refresh picks up new lessons.

All glory to God! ✝️❤️
