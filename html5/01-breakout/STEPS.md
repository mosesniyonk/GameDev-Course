# Building Breakout step by step

Start from a copy of `00-starter/game.js`. Delete the demo `player`/`ball` code but keep the canvas, input and loop.

## Step 1: Paddle

- Add a `paddle` object (`x, y, w, h, speed`).
- In `update`, move it with `A`/`D` and clamp it to the screen.
- Draw it as a rectangle.

Checkpoint: the paddle slides left/right and stops at the edges.

## Step 2: Mouse control

- Track `mouse.x` in canvas coordinates (already in the starter).
- If no key is held, set `paddle.x = mouse.x - paddle.w / 2`.

Checkpoint: the paddle follows the mouse; keys still override it.

## Step 3: Ball and walls

- Add a `ball` (`x, y, r, vx, vy`). Give it a fixed velocity for now.
- Bounce off the left, right and top walls by flipping `vx`/`vy` **and** moving the ball back inside the wall.

Checkpoint: the ball bounces forever; it never gets stuck inside a wall.

## Step 4: Paddle collision

- Write `circleVsRect(circle, rect)` that returns `null` or the side that was hit.
- If the ball hits the paddle while moving down, compute the bounce angle from where it hit and set `vx/vy` from that angle.

Checkpoint: hitting the left edge of the paddle sends the ball left, the right edge sends it right.

## Step 5: Bricks

- Build a grid of brick objects with `alive: true`.
- Each tick, find the first alive brick the ball overlaps; kill it and reflect the ball based on the side hit. Then `break`.

Checkpoint: bricks disappear and the ball reflects believably off their sides.

## Step 6: Game states

- Add `state = 'ready'`. In `ready`, the ball sits on the paddle until `Space`.
- If the ball leaves the bottom, decrement `lives` and go to `ready` or `gameover`.
- When all bricks are dead, go to `win`.
- Draw a message for each non-playing state. `Space` restarts from `gameover`/`win`.

Checkpoint: you can lose three lives, see GAME OVER, and restart with a full set of bricks.

## Step 7: Score and HUD

- Give each row a point value and add it to `score` on hit.
- Draw score top-left and lives top-right.

Done. Now do at least two of the exercises in `README.md`.
