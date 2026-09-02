# 02 - Top-down Collect

Run around a tile-based level bigger than the screen and grab every coin. This is the skeleton of every Zelda-like, every roguelike, and most 2D RPGs.

**Play it:** open `index.html` in a browser.

## Controls

- `WASD` / arrow keys to move
- `R` to restart

## What it teaches

- **Tilemaps.** The level is a grid of characters in `map.js`. Tile coordinates (`col`, `row`) and world coordinates (`x`, `y`) are different things; `Math.floor(x / TILE)` converts one to the other.
- **Camera.** Everything is drawn at `worldPosition - camera`. The camera follows the player and is clamped so you never see outside the map. Only visible tiles are drawn.
- **Tile collision, one axis at a time.** Move on X, undo if blocked; move on Y, undo if blocked. This is why you slide along walls instead of sticking to them.
- **Sprite sheets.** `ctx.drawImage` with a source rectangle picks one frame out of a bigger image. The sheet here is drawn in code so there are no binary files in the repo, but swapping in a PNG is a two-line change.
- **Animation timing.** Frames advance on a timer, not per render call, so the walk cycle looks the same on every monitor.
- **Persistence.** Best time is saved to `localStorage`.

## Exercises

1. Edit `map.js` to design your own level. Add a second coin type (`$`) worth 5 coins.
2. Add a locked door tile (`D`) and a key (`k`). The door becomes floor once the key is collected.
3. Add a patrolling enemy that walks back and forth between two walls; touching it restarts the level.
4. Make the camera "lag" behind the player using linear interpolation: `camera.x += (targetX - camera.x) * 0.1`.
5. Replace the generated sprite sheet with a real PNG (e.g. from [Kenney](https://kenney.nl/assets)). Use `new Image()` and only start the game once it has loaded.
6. (Harder) Load `map.json` with `fetch()` instead of `map.js`. Run the project with `npx http-server` and explain why it no longer works when opened from disk.

## Common mistakes

- Moving on both axes and then checking collision once. You will get stuck on walls when moving diagonally.
- Forgetting to subtract the camera when drawing. The classic symptom is "my player walks off screen and the map doesn't move".
- Using the sprite's full 32x32 as the hitbox. A smaller hitbox makes corridors feel less sticky.
- Drawing all 960 tiles every frame. It works here, but a 200x200 map would not; always cull to the visible area.

## You're ready to move on when you can

- Convert between world pixels and tile coordinates in your head.
- Add a new tile type with custom behaviour.
- Explain why the collision code is split into an X step and a Y step.

Next: [03-endless-runner](../03-endless-runner/)
