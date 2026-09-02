# 01 - HTML5 Game Development Basics

## Why start with HTML5?

- Fast feedback: save the file, refresh the browser
- No install, no build step, works on any OS
- The concepts (loop, input, collision, state) transfer directly to every engine

## Recommended stack

- HTML + CSS + JavaScript
- Canvas 2D API
- No framework yet. Phaser is great, but using it before understanding a game loop hides exactly the things you need to learn. It is introduced as an option after the capstone.

## The projects

All in [`html5/`](../html5/). Each folder has the finished game (`index.html`, open it), a `README.md` (what it teaches, exercises, common mistakes, "ready when" checklist), and a `STEPS.md` (rebuild it yourself with checkpoints).

| Project | Teaches | Play |
| --- | --- | --- |
| [00-starter](../html5/00-starter/) | Canvas scaling, input manager, fixed-timestep loop | [open](../html5/00-starter/index.html) |
| [01-breakout](../html5/01-breakout/) | State machine, circle-vs-box collision, HUD | [open](../html5/01-breakout/index.html) |
| [02-topdown-collect](../html5/02-topdown-collect/) | Tilemaps, camera, tile collision, sprite sheets | [open](../html5/02-topdown-collect/index.html) |
| [03-endless-runner](../html5/03-endless-runner/) | Gravity/jump, spawning, object pool, parallax, touch | [open](../html5/03-endless-runner/index.html) |

Work order: read the README, play the game for two minutes, then close `game.js` and rebuild it from `STEPS.md`. Compare at the end. Then do at least two exercises.

## What to learn first

1. Draw shapes and text on a canvas
2. A game loop (`requestAnimationFrame`, then fixed timestep)
3. Keyboard and mouse input in canvas coordinates
4. Axis-aligned collision, then circle-vs-box
5. Score, lives, and a game-state machine
6. Tilemaps and a camera
7. Gravity, jumping and spawning

## Exercises (beyond the ones in each project)

1. Make a "juice" pass on Breakout: screen flash when a life is lost, particles when a brick breaks, the paddle squashes when hit.
2. Add a title screen with a "best score" to all three games using one shared function you copy into each.
3. Port Breakout's paddle to touch: drag anywhere to move it.
4. Write a 300-word explanation of the fixed-timestep loop for someone who has never programmed. If you can't, you don't understand it yet.

## Common mistakes

- Moving things by a fixed amount per frame. Always multiply by `dt`.
- Putting game logic in event handlers. Handlers record input; `update` acts on it.
- One giant file with no functions. Even in these small games, `update`/`render`/helpers is the minimum.
- Starting a "real" game before the capstone. You will restart it three times. Finish the small things first.
- Reading tutorials instead of typing. You learn collision by getting it wrong, not by watching someone get it right.

## Good beginner resources

- [MDN Canvas Tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial) - the drawing API, complete and accurate. Read the first 4 chapters.
- [MDN Game Development](https://developer.mozilla.org/en-US/docs/Games) - "2D breakout game pure JavaScript" is a good second opinion on our Breakout.
- [Game Programming Patterns: Game Loop](https://gameprogrammingpatterns.com/game-loop.html) - the definitive explanation; free.
- [JavaScript.info](https://javascript.info/) - if your JS is rusty; chapters 1-6 are enough for this phase.
- [Kenney assets](https://kenney.nl/assets) - free, CC0 sprites and sounds for when you want to replace the rectangles.
- [Phaser](https://phaser.io/learn) - after the capstone, rebuild Breakout in Phaser to see what a framework buys you.

## Capstone

[Space Invaders](capstones/html5-basics-capstone.md): 8-12 hours, built from the starter alone, against a spec with a checklist.

## You're ready for the advanced module when you can

- Pass every "ready when" checklist in the three project READMEs.
- Build the Space Invaders capstone and tick every box.
- Look at any 2D arcade game and describe its state machine and its entities.

Next: [04-html5-advanced.md](04-html5-advanced.md)
