# GameDev-Course

Learn game development from scratch with a practical beginner path: **HTML5** first, then **Unity**. Playable projects, step-by-step rebuild guides, exercises, and a capstone at the end of every phase.

**Play the HTML5 projects online:** https://mosesniyonk.github.io/GameDev-Course/html5/ (deployed from `main` by GitHub Actions)

## Who this is for

- Beginners starting from zero in game development
- Learners with a general IT/programming background who want a structured path
- Self-learners who want curated resources and a way to check their own progress

## Start here

1. Read the roadmap: [docs/00-roadmap.md](docs/00-roadmap.md) (five phases, week-by-week schedule)
2. Foundations capstone: [docs/capstones/foundations-capstone.md](docs/capstones/foundations-capstone.md)
3. HTML5 basics: [docs/01-html5-basics.md](docs/01-html5-basics.md) and the projects in [`html5/`](html5/)
4. HTML5 advanced: [docs/04-html5-advanced.md](docs/04-html5-advanced.md) and the [Tower Defense capstone](html5/04-capstone-tower-defense/)
5. Unity and C#: [docs/02-unity-basics.md](docs/02-unity-basics.md)
6. Portfolio: [docs/capstones/portfolio-capstone.md](docs/capstones/portfolio-capstone.md)

## Repository layout

```
docs/
  00-roadmap.md            phases, schedule, "ready when" checklists
  01-html5-basics.md       HTML5 track overview, exercises, mistakes, resources
  02-unity-basics.md       Unity track overview, exercises, mistakes, resources
  03-project-ideas.md      ideas by level + README template
  04-html5-advanced.md     timestep interpolation, scenes, ECS, spatial hash, assets, audio, perf, shipping
  glossary.md
  contributing.md
  capstones/               one graded project per phase
html5/
  00-starter/              canvas scaling, input, fixed-timestep loop
  01-breakout/             state machine, collision, HUD
  02-topdown-collect/      tilemap, camera, sprite sheets
  03-endless-runner/       gravity, spawning, pooling, parallax, touch
  04-capstone-tower-defense/  Vite starter: engine + scaffolding; the game is the exercise
  index.html               landing page (deployed to GitHub Pages)
tests/                     Playwright smoke test for the zero-install projects
```

Each `html5/` project has a `README.md` (what it teaches, exercises, common mistakes, ready-when checklist) and a `STEPS.md` (rebuild it yourself with checkpoints). Projects `00`-`03` open directly from `index.html`; the capstone uses Vite.

## Learning tracks

### 1) HTML5 Game Development

Core game logic in the browser with zero setup: game loops, input, collision, tilemaps, cameras, spawning, pooling. Then an advanced module (interpolation, scene stacks, ECS, spatial partitioning, asset pipeline, Web Audio, persistence, performance, Vite, deploying) that ends in a shippable tower defense.

See: [docs/01-html5-basics.md](docs/01-html5-basics.md), [docs/04-html5-advanced.md](docs/04-html5-advanced.md)

### 2) Unity Game Development

Editor, C#, prefabs, physics, tilemaps, animation, UI, audio, builds. Ends in a three-level 2D platformer.

See: [docs/02-unity-basics.md](docs/02-unity-basics.md)

## Capstones

| Phase | Capstone |
| --- | --- |
| Foundations | [Text adventure engine](docs/capstones/foundations-capstone.md) |
| HTML5 basics | [Space Invaders](docs/capstones/html5-basics-capstone.md) |
| HTML5 advanced | [Tower Defense](docs/capstones/html5-advanced-capstone.md) |
| Unity | [2D platformer, three levels](docs/capstones/unity-capstone.md) |
| Portfolio | [Publish two games](docs/capstones/portfolio-capstone.md) |

## Suggested beginner routine

- **Daily (60-90 mins):** learn one concept + implement a tiny feature
- **Weekly:** complete one row of the schedule in the roadmap
- **Per phase:** finish the capstone, tick its checklist, publish it

## Development

```bash
npm install
npm run lint     # eslint
npm test         # Playwright smoke test (needs: npx playwright install chromium)
npm run serve    # http://localhost:4173/html5/

cd html5/04-capstone-tower-defense
npm install && npm run dev
```

CI runs lint, the smoke test and the capstone build on every push and PR. GitHub Pages deploys `html5/` from `main`.

## Contributing resources

Want to add better tutorials, exercises, or fix a project? See [docs/contributing.md](docs/contributing.md).

## License

[MIT](LICENSE). Course text and code are free to use, copy and adapt.
