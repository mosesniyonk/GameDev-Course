# 04 - HTML5 Advanced

The three basic projects teach you how to make a game. This module teaches you how to make a game that doesn't fall apart when it grows, runs the same on every machine, loads assets properly, and can be shipped. Everything here is used in the [Tower Defense capstone](../html5/04-capstone-tower-defense/).

Prerequisites: you have built (not just read) [01-breakout](../html5/01-breakout/), [02-topdown-collect](../html5/02-topdown-collect/) and [03-endless-runner](../html5/03-endless-runner/), and done at least two exercises from each.

Reference code for every section lives in `html5/04-capstone-tower-defense/src/engine/`.

## 1. Fixed timestep with interpolation

You already use a fixed timestep. The remaining problem: with 60 updates per second on a 144 Hz monitor, some frames render the same state twice, which looks like micro-stutter. The fix is to render *between* two states:

```js
// loop passes alpha = accumulator / step in [0, 1)
render(alpha) {
  const x = prev.x + (curr.x - prev.x) * alpha;
}
```

Keep `prev` and `curr` positions for anything that moves. `engine/loop.js` gives you `alpha`; storing the previous state is your job.

Read: [Fix Your Timestep! (Gaffer on Games)](https://gafferongames.com/post/fix_your_timestep/)

Exercise: add interpolation to the ball in Breakout. Record a slow-motion phone video of the screen before and after.

## 2. Scene stack

`if (state === 'menu') ... else if (state === 'playing')` stops scaling around the fourth state. A scene stack replaces it:

- Scenes are objects with `enter`, `exit`, `update`, `render`.
- Only the top scene updates; every scene down to the last *opaque* one renders.
- `push(PauseScene)` on top of `PlayScene` gives you a pause overlay with the frozen game visible underneath. `pop()` resumes.

See `engine/scenes.js`. Exercise: convert Breakout's state machine into scenes: `Menu`, `Play`, `Pause`, `GameOver`.

## 3. Input as actions

Game code should never say `KeyW`. Bind actions to inputs once (`{ jump: ['Space', 'KeyW', 'Pointer'] }`) and ask `input.justPressed('jump')`. Then adding gamepad support or a rebinding menu touches one file.

Also: pointer events unify mouse and touch. Use them instead of `mousedown`/`touchstart`.

See `engine/input.js`. Exercise: add gamepad support (`navigator.getGamepads()`) by polling in `endTick` and mapping button indices to actions.

## 4. Entity-component-system

Once you have enemies, towers, projectiles, particles and pickups, class hierarchies (`Enemy extends Entity`, `FlyingEnemy extends Enemy`...) become painful. ECS flips it:

- Entity: an id.
- Component: plain data (`position`, `health`, `slow`).
- System: a function that runs over every entity with a given set of components.

```js
for (const [id, pos, vel] of world.query('position', 'velocity')) {
  pos.x += vel.x * dt;
}
```

Adding "frost slows enemies" becomes: add a `slow` component to the enemy, and make the movement system multiply speed by `slow.factor` if present. No class changes.

See `engine/ecs.js` (about 80 lines, deliberately minimal). Read: [Game Programming Patterns - Component](https://gameprogrammingpatterns.com/component.html).

## 5. Spatial partitioning

"Which enemies are within 120 px of this tower?" checked naively is `towers x enemies` distance calculations per tick. A spatial hash buckets positions into cells; a range query only looks at neighbouring cells.

See `engine/spatial.js`. Rebuild it every tick (it's cheap); use the result as a *candidate list* and still do the precise distance check.

Exercise: spawn 2,000 moving circles and colour any that overlap. Measure with and without the hash.

## 6. Object pooling

You met this in the endless runner. The advanced version (`engine/pool.js`) keeps a free list instead of scanning for inactive items, can grow, and reports `activeCount`. Use it for projectiles, particles, floating text, anything created more than a few times per second.

## 7. Asset pipeline and audio

- A **manifest** lists everything to load. A loader returns a promise and reports progress so you can draw a loading bar.
- Images: `new Image()`, wait for `onload`.
- Audio: use the **Web Audio API**, not `<audio>` elements. Decode once into an `AudioBuffer`, create a cheap `BufferSource` per play. Supports overlapping sounds, volume, and pitch variation (`playbackRate`), which is the cheapest trick for making repeated sounds less annoying.
- The **autoplay policy**: an `AudioContext` starts suspended until a user gesture. Call `resume()` from your first click handler.
- Data (levels, waves, balance) as JSON. Designers, including future you, can tune the game without touching code.

See `engine/assets.js`. Free assets: [Kenney](https://kenney.nl/assets) (CC0), [OpenGameArt](https://opengameart.org/), [freesound](https://freesound.org/).

## 8. Persistence

- `localStorage`: strings only, ~5 MB, synchronous. Fine for settings and high scores. Always `JSON.parse` inside a `try`.
- `IndexedDB`: for anything bigger (save slots, level editors). Use a thin wrapper like [idb-keyval](https://github.com/jakearchibald/idb-keyval).
- Version your save format: `{ v: 2, ... }` and write a migration when it changes.

## 9. Performance

Measure before optimising. In Chrome DevTools:

- **Performance** tab: record 5 seconds; look for long frames (> 16.7 ms) and what's in them.
- **Memory** tab: a sawtooth means you allocate per frame; pool it.
- Common wins, in order of impact: cull off-screen drawing; avoid creating objects/arrays/closures in `update`; batch draw state changes (set `fillStyle` once, draw many); pre-render static layers to an offscreen canvas; use integer coordinates for `drawImage`.
- `OffscreenCanvas` + a Worker for heavy rendering is available but rarely needed for 2D.

## 10. Tooling and shipping

Up to now every project opened from disk. The capstone uses [Vite](https://vite.dev):

- ES modules (`import`/`export`) so code is split across files.
- `fetch()` for JSON works because there's a dev server.
- `npm run build` produces a minified `dist/` you can upload anywhere.

Deploying:

- **GitHub Pages**: this repo's workflow in `.github/workflows/pages.yml` deploys `html5/` on every push to `main`.
- **itch.io**: zip `dist/`, upload as an HTML game, set the viewport to your canvas size.
- Set Vite `base: './'` so asset paths are relative and work from any sub-folder.

Optional: a service worker with a cache-first strategy makes the game playable offline. Start with [Workbox](https://developer.chrome.com/docs/workbox).

## 11. Game feel ("juice")

Cheap techniques that make a game feel finished: screen shake (offset the camera by a decaying random vector), hit-stop (freeze `update` for 2-3 ticks on a big hit), squash-and-stretch (scale the sprite on jump/land), particles on every impact, floating damage numbers, easing on all UI motion. Watch [Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg) once and you'll never ship a flat game again.

## Recommended reading

- [Game Programming Patterns](https://gameprogrammingpatterns.com/) - free online. Read Game Loop, Update Method, Component, Object Pool, Spatial Partition, State.
- [Red Blob Games](https://www.redblobgames.com/) - interactive explanations of pathfinding, hex grids, procedural generation.
- [MDN Game Development](https://developer.mozilla.org/en-US/docs/Games) - Web API references for everything above.
- [Gaffer on Games](https://gafferongames.com/) - timestep and networking.

## Common mistakes

- Building the "engine" for months and never a game. Every piece above exists because the capstone needs it. Build the game; extract the engine afterwards.
- Interpolating *everything*. UI, tilemaps and anything that doesn't move between ticks don't need it.
- Premature ECS. Breakout does not need an ECS. Tower defense does.
- Not versioning saves. The first time you change a field, every existing player's save breaks.

## Capstone

Everything above comes together in the [Tower Defense capstone](capstones/html5-advanced-capstone.md). Starter code: [`html5/04-capstone-tower-defense/`](../html5/04-capstone-tower-defense/).

## You're ready for the capstone when you can

- Explain interpolation with a diagram.
- Write a scene stack from memory.
- Describe when an ECS helps and when it's overkill.
- Load an image and a sound with a progress bar, and explain the autoplay policy.
