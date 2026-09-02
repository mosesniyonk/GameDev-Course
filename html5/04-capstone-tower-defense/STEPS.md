# Capstone milestones

Each milestone has a definition of done. Do not start the next one until the current one passes. Commit after each.

## Milestone 1: Read the engine (1 evening)

- Run `npm run dev`. Click through Boot -> Menu -> Play -> Esc (pause) -> Esc.
- Read every file in `src/engine/`. For each, write one sentence in your project README explaining what it does and where it is used.
- Place a few towers. Notice the yellow warning: there is no path yet.

Done when: you can explain the difference between `update(dt)` and `render(alpha)` and why `Pointer` is treated like a key.

## Milestone 2: Pathfinding (1-2 evenings)

- Implement A* in `src/game/pathfinding.js`.
- `npm test` must pass.
- In the game, the white path line appears and re-routes when you place towers. Try to wall off the goal: the last tower should refuse to place.

Done when: tests pass and the path re-routes live.

## Milestone 3: Enemies (2 evenings)

- `spawnSystem`: read `waves[state.waveIndex].groups`, spawn enemies from `enemies.json` on their intervals. Use the ECS: `position`, `enemy` (type, hp, speed, pathIndex), `velocity`.
- `movementSystem`: move each enemy toward `state.path[pathIndex + 1]`; advance the index when close. At the goal, `state.lives -= 1` and destroy the entity.
- Draw enemies as circles with a health bar above them.
- When the path changes, enemies already walking must re-target: simplest is to recompute each enemy's path from its current cell.

Done when: pressing a "start wave" key (add `startWave: ['Space']` to the bindings) sends a wave that walks to the goal and costs lives.

## Milestone 4: Towers shoot (2-3 evenings)

- `targetingSystem`: each tick, rebuild the spatial hash with enemy positions. Each tower with `cooldown <= 0` queries `range`, picks the nearest enemy, spawns a projectile from a **pool** (`engine/pool.js`), and resets `cooldown = 1 / fireRate`.
- `projectileSystem`: move toward the target; on hit apply `damage`. Cannon: damage every enemy within `splashRadius`. Frost: set a `slow` component with a timer; movement multiplies speed by `slow.factor` while it lasts.
- Killing an enemy awards `reward` gold.
- Hovering a placed tower shows its range circle.

Done when: a wave can be fully killed by towers and gold goes up.

## Milestone 5: Waves, win, lose (1 evening)

- `waveSystem`: a wave is over when all its groups are spawned and no enemies are alive. Wait `waves[i].delay` seconds (show a countdown) or let the player press Space to start early.
- Win when the last wave is cleared; lose when lives reach 0. Push a `ResultScene` (like `PauseScene`, but with a restart button).
- Right-click a tower to upgrade it using the `upgrade` block in `towers.json`. Show the cost.

Done when: you can win and lose the game, and restart from the result screen.

## Milestone 6: Persistence (1 evening)

- Save `{ gold, lives, waveIndex, towers: [...] }` to `localStorage` at the end of every wave; offer "Continue" on the menu.
- Save best wave reached. Show it on the menu.

Done when: reloading the page mid-game lets you continue.

## Milestone 7: Assets and audio (1-2 evenings)

- Replace the rectangles with sprites (e.g. [Kenney Tower Defense](https://kenney.nl/assets/tower-defense-top-down), CC0). Add them to the manifest in `BootScene`.
- Add shoot/hit/enemy-died/wave-start sounds via `assets.play()`. Confirm nothing plays before the first click.

Done when: the loading bar visibly progresses and the game has sound.

## Milestone 8: Ship it (1 evening)

- `npm run build`, then upload `dist/` to itch.io as an HTML game, or deploy to GitHub Pages.
- Write the project README using the template in `docs/03-project-ideas.md`.
- Add one "juice" pass: screen shake on cannon hits, floating gold numbers, particles on death.

Done when: a friend can play it from a URL without you standing next to them.

## Stretch goals

- Second level with a different layout; level select on the menu.
- Speed toggle (1x / 2x) by changing the loop's `step`. Note what breaks.
- A binary heap for the A* open set; measure the difference on a 60x40 grid.
- Enemy flying type that ignores towers when pathing.
- Offline play with a service worker.
