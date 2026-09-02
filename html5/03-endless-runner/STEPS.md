# Building the Endless Runner step by step

Start from a copy of `00-starter/game.js`.

## Step 1: Ground and gravity

- Draw a ground line at `GROUND_Y`.
- Give the player `vy`. Every tick: `vy += GRAVITY * dt; y += vy * dt`. If `y >= GROUND_Y`, snap to the ground and set `grounded = true`.

Checkpoint: the player falls from the top and lands.

## Step 2: Jump

- On `justPressed(jump)` while grounded, set `vy = JUMP_VELOCITY`.
- If the jump key is *not* held while moving up, multiply `vy` by `JUMP_CUT`.

Checkpoint: tap for a short hop, hold for a full jump.

## Step 3: A moving world

- Add `speed`. Draw scrolling ground stripes offset by `(groundOffset + speed * dt) % 40`.
- Increase `speed` slowly each tick up to `MAX_SPEED`.

Checkpoint: stripes move and visibly accelerate over a minute.

## Step 4: Obstacles with a pool

- Write `createPool(factory, size)` with `get()`, `release()`, `forEachActive()`.
- Spawn an obstacle on a timer at `x = WIDTH + 40`; move it left by `speed * dt`; release it when off screen.
- AABB overlap between player hitbox and obstacle sets `state = 'dead'`.

Checkpoint: obstacles come, go, and kill you. Check `obstacles.items.length` never grows.

## Step 5: Difficulty curve

- Derive a `difficulty` 0..1 from `speed`.
- Use it to pick bigger blocks, more birds, and shorter spawn gaps.

Checkpoint: the first 20 seconds are easy, the next 60 get noticeably harder.

## Step 6: Parallax

- Draw 3 layers onto offscreen canvases twice the screen width.
- Scroll each by `speed * layer.speed * dt`, wrapping at `WIDTH`, and draw each twice.

Checkpoint: hills in the back move slower than hills in the front; no seams.

## Step 7: Polish

- Particles (same pool) on landing and death.
- Player tilt based on `vy`.
- States: `ready`, `playing`, `dead`. High score in `localStorage`.
- Touch and mouse mapped to a virtual `Jump` key.

Done. Play it on your phone.
