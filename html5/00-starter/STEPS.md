# Building the starter kit step by step

Do not copy `game.js`. Rebuild it from a blank file following these checkpoints, then compare with the finished version.

## Step 1: A canvas that fills the window

- Create `index.html` with `<canvas id="game" width="800" height="450">`.
- In `game.js`, grab the canvas and its `2d` context.
- Write `fitCanvasToWindow()` that sets `canvas.style.width/height` so the 800x450 canvas is as large as possible without changing its aspect ratio. Call it on load and on `resize`.

Checkpoint: resize the browser window; the canvas grows and shrinks but never distorts.

## Step 2: Draw something every frame

- Write `render()` that clears the canvas and draws a filled rectangle.
- Write `frame()` that calls `render()` then `requestAnimationFrame(frame)`.

Checkpoint: change the rectangle's colour in the code, reload, and it updates.

## Step 3: Move with time, not frames

- Add a `player` object with `x`, `y`, `speed`.
- Compute `dt` (seconds since the last frame) inside `frame()`.
- Move the player by `speed * dt` each frame.

Checkpoint: open DevTools > Performance, throttle the CPU 6x; the player still moves at the same speed per second, just less smoothly.

## Step 4: Input manager

- Track `keydown`/`keyup` into a `Set` of `e.code` values.
- Add `isDown(...codes)`.
- Add a second set for `justPressed`, cleared at the end of every update.
- Add mouse tracking that converts CSS coordinates to canvas coordinates with `getBoundingClientRect()`.

Checkpoint: the FPS/mouse readout in the corner matches where your cursor actually is, even after resizing the window.

## Step 5: Fixed timestep

- Introduce `STEP = 1/60` and an `accumulator`.
- Move all game logic into `update(STEP)` and run it in a `while (accumulator >= STEP)` loop.
- Clamp the elapsed time to `0.25` s so a hidden tab does not trigger hundreds of updates when it comes back.

Checkpoint: log a counter inside `update`; it increments exactly 60 times per second regardless of your monitor's refresh rate.

## Step 6: Pause and polish

- Add `P` to toggle a `paused` flag that skips `update` and draws an overlay.
- Add an FPS counter.

You now have the base for every project in this track.
