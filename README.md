# Marketing final prep

Study app for Swain's revised 18-concept ACAD 185 final list (W14S27). The course assumes no prior knowledge and stays within that list.

Each concept combines a persistent changing diagram with short explanations and objective checks during teaching. Picture identification, matching, ordered sequences, calculations, and new scenarios require two correct unassisted passes in practice. Missed or hinted items return until cleared. The mixed test is automatically scored; prose writing stays outside the app.

Progress, lesson position, drafts, practice queues, and mock answers save in this browser. This version uses a fresh progress key and preserves the prior version's saved state.

- `content/*.json`: source-cited teaching and practice
- `content/beats/*.json`: short teaching steps
- `src/figs.js`: teaching diagrams
- `src/labs.js`: 18 interactive examples
- `src/guided.js`: meaning-based changes to the shared lesson picture
- `src/exercises.js`: objective exercise renderer
- `content/exercises-*.json`: cited practice banks
- `src/app.html`: study flow
- `python3 tools/build.py`: creates `public/index.html`
- `node test/learning.mjs`: Chromium and WebKit learning, retry, persistence, layout, and mock checks at phone and laptop sizes
- `node test/figaudit.mjs /absolute/path/public/index.html /output/directory`: figure-label geometry

The older `test/flow.mjs` and `test/fit.mjs` target the replaced foundation/flashcard flow; `test/learning.mjs` verifies the current flow. Tests verify the software, not learning outcomes.

The existing Railway service deploys on pushes to main. Caddy revalidates the HTML so a refresh picks up new lessons.

All glory to God! ✝️❤️
