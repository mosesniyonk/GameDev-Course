# Contributing

Thanks for helping improve this learning hub.

## What to contribute

- Beginner-friendly tutorials (HTML5, Unity, art, audio, design, publishing)
- Free or affordable courses/books/videos
- Learning tips, exercises, and project ideas
- Fixes and improvements to the `html5/` projects
- New capstones or alternative capstones for a phase

## Resource guidelines

- Prefer high-quality, up-to-date resources
- Add one line of context for each resource: what it teaches, skill level, and how long it takes
- Keep this repository beginner-first and practical
- Avoid duplicate links when possible

## Code guidelines (`html5/`)

- Projects `00`-`03` must open directly from `index.html` with no build step. No modules, no `fetch()`, no npm.
- Every project keeps the same structure: `index.html`, `style.css`, `game.js`, `README.md`, `STEPS.md`.
- `README.md` must have: what it teaches, exercises, common mistakes, a "you're ready to move on when" list.
- `STEPS.md` must have numbered steps with a **checkpoint** each: something the learner can observe to know the step worked.
- Comments explain *why*, not *what*. The code is read by beginners; prefer clarity over cleverness.
- Run `npm run lint` and `npm test` from the repo root before opening a PR. CI runs both.

## Capstone guidelines (`docs/capstones/`)

A capstone doc has: why this project, a spec split into required/milestones, a self-grading checklist, stretch goals, and "what you should be able to explain afterwards". Time estimate and prerequisites at the top.

## Running the checks locally

```bash
npm install
npm run lint        # eslint on all JS
npm test            # Playwright smoke test: every game loads and draws
npm run serve       # local server on http://localhost:4173/html5/
```
