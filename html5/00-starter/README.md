# 00 - Starter Kit

The smallest useful foundation for a canvas game. Every other project in `html5/` is a copy of this folder with a game built on top.

**Play it:** open `index.html` in a browser (no build step, no install).

## What's inside

| File | Purpose |
| --- | --- |
| `index.html` | A single `<canvas>` and a script tag |
| `style.css` | Centers the canvas and turns off blurry scaling |
| `game.js` | Canvas scaling, input manager, fixed-timestep loop, demo scene |

## What it teaches

- **Logical vs. CSS size.** The canvas is always 800x450 "game pixels". CSS stretches it to fit the window, and mouse coordinates are converted back into game pixels. Your game code never has to think about screen size.
- **Input manager.** `input.isDown('KeyA')` for held keys, `input.justPressed('Space')` for single-tick presses. Look at `endTick()` to see why "just pressed" needs to be cleared every update.
- **Fixed-timestep loop.** `update(dt)` always receives 1/60 s. `render()` runs whenever the browser is ready to draw. This is the single most important pattern in the whole track; see `docs/04-html5-advanced.md` for the deeper version with interpolation.

## Exercises

1. Change `STEP` to `1 / 30`. What happens to movement? What happens to the FPS counter? Change it back.
2. Add a second player controlled with `IJKL` keys.
3. Make the ball bounce off the player square (hint: axis-aligned box vs circle; start by treating the circle as a box).
4. Add a `Shift` "sprint" that doubles `player.speed` while held.
5. Add gamepad support using `navigator.getGamepads()` (poll it at the start of `update`).

## You're ready to move on when you can

- Explain why `dt` is passed into `update` and why the loop uses an accumulator.
- Add a new key binding without looking at the docs.
- Draw a rectangle, a circle, and text at an arbitrary position from memory.

Next: [01-breakout](../01-breakout/)
