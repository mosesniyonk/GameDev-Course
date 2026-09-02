# Capstone - Tower Defense (exercise)

This folder is a **starter, not a finished game**. It contains the engine pieces taught in [docs/04-html5-advanced.md](../../docs/04-html5-advanced.md) and a scaffolded play scene with `TODO(capstone)` markers. Your job is to turn it into a complete, shippable tower defense game by following the milestones in [STEPS.md](STEPS.md).

The full specification and grading checklist is in [docs/capstones/html5-advanced-capstone.md](../../docs/capstones/html5-advanced-capstone.md).

## Run it

This project uses [Vite](https://vite.dev) because it loads JSON with `fetch()` and uses ES modules, neither of which work from `file://`.

```bash
cd html5/04-capstone-tower-defense
npm install
npm run dev        # http://localhost:5173
npm test           # runs tests/pathfinding.test.js (fails until milestone 2)
npm run build      # production build in dist/
```

## What you get

```
src/
  main.js                 wires canvas, input, assets, scenes and loop together
  engine/
    loop.js               fixed timestep + interpolation alpha
    input.js              named actions bound to keys/pointer, canvas-space coords
    scenes.js             scene stack (menu -> play -> pause overlay)
    assets.js             manifest loader with progress + Web Audio playback
    pool.js               object pool
    spatial.js            spatial hash for range queries
    ecs.js                minimal entity-component-system
  game/
    grid.js               level grid, build rules, cell <-> world conversion
    pathfinding.js        findPath() stub  <-- milestone 2
    scenes/
      BootScene.js        loading screen
      MenuScene.js        title screen
      PlayScene.js        grid, hover, placement, HUD, pause  <-- most TODOs live here
      PauseScene.js       transparent overlay
public/data/
  level1.json             map, spawn, goal, starting gold/lives
  towers.json             three tower types with upgrades
  enemies.json            four enemy types
  waves.json              eight waves
tests/
  pathfinding.test.js     node:test suite for findPath()
```

## Rules of the game you are building

- Enemies spawn at the orange cell and walk the shortest path to the red cell. Every enemy that arrives costs one life.
- The map is open: towers block cells, so **placing towers changes the path**. The player can never fully wall off the goal (the starter already enforces this).
- Towers auto-target enemies in range. Arrow = fast single target, Cannon = slow splash, Frost = slows.
- Killing enemies gives gold. Gold buys towers and upgrades.
- Eight waves. Survive them all to win; lose all lives to lose.

## Why this project

It forces you to use everything from the advanced module in one place: pathfinding, ECS, spatial queries, pooling for projectiles, data-driven design (all balance lives in JSON), a scene stack, an asset pipeline, persistence, and a real build/deploy step. When it's done you will have a game you can put on itch.io.

Next: [STEPS.md](STEPS.md)
