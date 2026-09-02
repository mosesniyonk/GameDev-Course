# 01 - Breakout

A paddle, a ball, fifty bricks. The classic first game because it touches every core mechanic at once: input, movement, collision, score, and win/lose states.

**Play it:** open `index.html` in a browser.

## Controls

- Mouse or `A`/`D` (arrow keys also work) to move the paddle
- `Space` or click to launch the ball / restart

## What it teaches

- **State machine.** `ready`, `playing`, `gameover`, `win`. Each state decides what `update` does and what `render` draws. Nearly every game is built this way; bigger games just have more states.
- **Circle vs. rectangle collision with side detection.** `circleVsRect()` finds the closest point on the box to the ball's centre, then uses the penetration depth on each axis to decide whether the ball hit a side or the top/bottom. Look at how bricks flip `vx` for side hits and `vy` otherwise.
- **Paddle "english".** The bounce angle depends on where the ball hits the paddle, which is what makes Breakout a skill game rather than a waiting game.
- **HUD drawing.** Text alignment, and drawing UI on top of the game every frame.

## Exercises

1. Speed the ball up by 5% every 10 bricks destroyed (cap it at some maximum).
2. Make bricks in the top two rows take two hits. Change their colour after the first hit.
3. Add a "power-up" brick that drops a capsule; catching it widens the paddle for 10 seconds.
4. Add a second level: when `win` is reached, rebuild the bricks in a different pattern (try a checkerboard) and continue with the same score.
5. Add sound with `new Audio('bounce.wav')` on each collision. Notice the browser autoplay restriction: audio only works after the first user interaction.
6. (Harder) Keep the ball "stuck" to the paddle in `ready` state while the paddle moves. It already does this. Now let the player aim by moving the paddle left/right *while* holding `Space` to launch at an angle.

## Common mistakes

- Resolving every brick collision in a single tick. If the ball overlaps two bricks at once and you flip `vy` twice, it goes straight through. This code `break`s after the first hit.
- Not pushing the ball out of the paddle after a hit (`ball.y = paddle.y - ball.r`). Without it the ball can register a second paddle hit next tick and jitter.
- Using `keydown` events to move the paddle directly. Key repeat rate is OS-controlled and stutters; poll `isDown` inside `update` instead.

## You're ready to move on when you can

- Add a new game state (e.g. `paused`) and wire it into both `update` and `render`.
- Explain, with a drawing, how `circleVsRect` decides which side was hit.
- Change the number of rows/columns of bricks without breaking the layout.

Next: [02-topdown-collect](../02-topdown-collect/)
