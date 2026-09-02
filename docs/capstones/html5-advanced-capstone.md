# HTML5 advanced capstone: Tower Defense

**Phase:** 3 - HTML5 advanced
**Time:** 20-30 hours
**Prerequisites:** [04-html5-advanced.md](../04-html5-advanced.md) read, and the [Space Invaders capstone](html5-basics-capstone.md) finished.
**Starter code:** [`html5/04-capstone-tower-defense/`](../../html5/04-capstone-tower-defense/) (engine + scaffolding, milestones in its `STEPS.md`).

## Why

Tower defense is the best single project for the advanced module because it needs all of it at once: pathfinding, an entity architecture, spatial queries, pooling, data-driven balance, a scene stack, an asset pipeline with audio, persistence, and a real build step. It is also small enough to finish, and finished tower defense games get played.

## Spec

Build a complete tower defense from the starter. The engine (`src/engine/`) is given; everything in `src/game/` with a `TODO(capstone)` is yours.

### Required

- **Pathfinding**: A* over the grid. Placing towers changes the path; the player can never fully block the goal. `npm test` passes.
- **Enemies**: the four types in `enemies.json`, following the path, with health bars. Reaching the goal costs a life. Enemies already walking re-route when the path changes.
- **Towers**: the three types in `towers.json`. Arrow (single target), Cannon (splash), Frost (slow). Auto-targeting with a spatial hash. Projectiles from a pool. Upgrades via right-click using the `upgrade` block.
- **Waves**: all eight from `waves.json`, with a countdown between waves and "start early". Win/lose result screen with restart.
- **Economy**: gold from kills; costs for towers and upgrades; you cannot place what you cannot afford.
- **Scenes**: Boot (loading bar), Menu, Play, Pause overlay, Result.
- **Assets**: sprites for towers, enemies, and ground; at least four sounds via Web Audio; nothing plays before the first click.
- **Persistence**: continue an in-progress run after reload; best wave reached shown on the menu. Save format is versioned.
- **Performance**: 60 fps with 100 enemies and 30 towers on a mid-range laptop. Prove it with a DevTools recording.
- **Build and deploy**: `npm run build` produces a `dist/` that runs on GitHub Pages or itch.io. Public URL in the README.

### Milestones

Follow `html5/04-capstone-tower-defense/STEPS.md` (eight milestones with definitions of done).

## Checklist

- [ ] All five pathfinding tests pass.
- [ ] All balance values (costs, hp, speeds, wave composition) are in JSON. Changing a number there changes the game without touching code.
- [ ] No per-tick allocations for projectiles or particles.
- [ ] Pausing freezes the game but keeps rendering it underneath the overlay.
- [ ] Refreshing mid-wave and pressing Continue restores towers, gold, lives and wave.
- [ ] Sound works on first click and never before.
- [ ] Wave 8 is beatable, and wave 1 with zero towers is losable.
- [ ] A friend played it from the URL and you fixed their top complaint.
- [ ] README: what you built, what you learned, what you'd improve, a screenshot, and the URL.

## Stretch

- Second map + level select.
- Flying enemies that ignore towers when pathing (but not when being shot).
- Binary heap for A*; measure it.
- 2x speed toggle.
- Offline support via a service worker.
- Gamepad support for the whole UI.

## What you should be able to explain afterwards

- Why the path is recalculated on tower placement and how you keep enemies from walking through towers.
- The cost of your targeting system with and without the spatial hash.
- Your save-format versioning strategy.
- One performance problem you found with the profiler and how you fixed it.

Next phase: [02-unity-basics.md](../02-unity-basics.md)
