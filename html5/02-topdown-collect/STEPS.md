# Building Top-down Collect step by step

Start from a copy of `00-starter/game.js`.

## Step 1: Draw a tilemap

- Create `map.js` with an array of strings; `#` is wall, `.` is floor.
- Write `tileAt(col, row)` that returns `'#'` outside the map.
- Loop over every tile and draw a coloured square.

Checkpoint: the top-left corner of the map is visible; the rest is off screen (that's fine).

## Step 2: Player and camera

- Place the player at the `P` tile.
- Move with WASD (from the starter).
- Add `camera = { x, y }` centred on the player and clamped to `[0, MAP_W - WIDTH]`.
- Subtract the camera from every draw call.

Checkpoint: walking scrolls the map; the camera stops at the edges.

## Step 3: Wall collision

- Give the player a 20x20 hitbox.
- Write `collides(x, y)` that checks the four tiles the hitbox corners fall into.
- Move X, test, then move Y, test.

Checkpoint: you cannot walk through walls and you slide along them when pushing diagonally.

## Step 4: Cull off-screen tiles

- Compute the first/last visible column and row from the camera.
- Only loop over those tiles.

Checkpoint: same visuals, but drawing 350 tiles instead of 960. Verify with a counter.

## Step 5: Sprite sheet animation

- Draw a 4x4 sheet onto an offscreen canvas (or load a PNG).
- Track `dir` and `frame`. Advance `frame` every 0.12 s while moving.
- Draw with the 9-argument `drawImage`.

Checkpoint: the character faces the direction it moves and legs animate only while walking.

## Step 6: Coins and completion

- Read `o` tiles into a `coins` array.
- Collect when within 16 px. Show `COINS x/y` in a HUD bar.
- When all collected, enter `complete` state and show the time.

Checkpoint: collect everything, see the completion screen, `R` restarts.

## Step 7: Best time

- Save the best time with `localStorage.setItem` and read it on load.

Done. Design your own level before moving on.
