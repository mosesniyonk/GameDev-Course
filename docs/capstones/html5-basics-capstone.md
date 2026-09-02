# HTML5 basics capstone: Space Invaders

**Phase:** 2 - HTML5 basics
**Time:** 8-12 hours
**Prerequisites:** built [00-starter](../../html5/00-starter/), [01-breakout](../../html5/01-breakout/), [02-topdown-collect](../../html5/02-topdown-collect/), [03-endless-runner](../../html5/03-endless-runner/) plus at least two exercises from each.

## Why

Space Invaders combines everything from the three projects without introducing anything new: a player you control (Breakout), many moving entities with collision (Top-down), spawning and pooling (Runner), a state machine and a HUD. If you can build it without looking at the tutorial code, you own the basics.

## Spec

Start from a copy of `00-starter`. Nothing else may be copied.

### Required

- **Player** ship at the bottom, moves left/right, fires with `Space`. Maximum 1 player bullet on screen at a time (this is a real design constraint from the original and makes the game better).
- **Invaders**: a grid of at least 5x8. They move as a block, stepping sideways; when any reaches the screen edge the block drops one row and reverses. The block speeds up as invaders die.
- **Invader fire**: a random bottom-row invader fires downward every N seconds. Use an **object pool** for all bullets.
- **Shields**: at least 3 bunkers that are damaged by any bullet (erase a chunk on hit). Represent them as a small grid of blocks.
- **Collision**: bullet vs invader, bullet vs player, bullet vs shield, invader vs player (touching = game over).
- **States**: `title`, `playing`, `wave-clear`, `gameover`. Each wave starts the invaders one row lower.
- **HUD**: score, lives (3), wave number, high score in `localStorage`.
- **Sound**: at least shoot, invader-hit, player-hit. Respect the autoplay policy.
- **Fixed timestep** loop. Canvas scales to the window. Works with keyboard.

### Milestones

1. Player moves and shoots one bullet.
2. Invader grid moves as a block and reverses at edges.
3. Bullets kill invaders; score; block speeds up.
4. Invaders shoot back; player has lives.
5. Shields.
6. States, HUD, high score.
7. Sound and one "juice" effect (flash the screen on player hit, or particles on invader death).

## Checklist

- [ ] No `new` objects created inside `update` while playing (check with the Memory profiler).
- [ ] Movement and firing rates are in units per second, not per frame.
- [ ] Losing all lives shows a game over screen; `Space` restarts cleanly with no leftover bullets.
- [ ] Wave 3 is noticeably harder than wave 1.
- [ ] A friend can figure out the controls from the title screen alone.
- [ ] README follows the project template.

## Stretch

- The mystery UFO that crosses the top for bonus points.
- Touch controls (drag to move, tap to fire).
- A two-player mode alternating turns.
- Replace rectangles with a sprite sheet you drew yourself (8x8 pixel art is enough).

## What you should be able to explain afterwards

- Why one-bullet-at-a-time makes the game better.
- How you decided the block's speed curve.
- Where the remaining bugs are and why you left them.

Next phase: [04-html5-advanced.md](../04-html5-advanced.md)
