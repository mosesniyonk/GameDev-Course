# 03 - Endless Runner

Jump over blocks, duck under nothing (yet), survive as long as you can while the world speeds up. The Chrome dinosaur game, essentially, and a very good teacher.

**Play it:** open `index.html` in a browser. Works on phones too.

## Controls

- `Space` / `W` / `Up` / click / tap to jump. Hold for a higher jump, release early for a short hop.

## What it teaches

- **Gravity and variable jump height.** A constant downward acceleration plus an initial upward velocity. Releasing the button early multiplies the upward velocity by `JUMP_CUT`, which is how nearly every platformer gives you fine control.
- **Difficulty curve.** `speed` rises over time; spawn gaps shrink and bigger obstacles become more likely. All of it is driven from one number so it's easy to tune.
- **Object pooling.** `createPool()` pre-allocates obstacles and particles and reuses them. Watch the Memory tab in DevTools: no garbage-collection sawtooth.
- **Parallax.** Three background layers scroll at different fractions of the game speed and wrap seamlessly by being drawn twice.
- **Particles.** The same pool pattern gives you dust on landing and an explosion on death for almost no code.
- **Touch input.** Pointer events are mapped onto a virtual `Jump` key so the rest of the code doesn't care where input came from.
- **Persistence.** High score in `localStorage`.

## Exercises

1. Add a crouch (`S` / `Down`) that shrinks the hitbox so you can pass under birds.
2. Add coins that float in arcs above the ground; collecting them adds to the score. Use the pool.
3. Add a double jump. Then decide whether it makes the game better or worse and write down why.
4. Make the day turn into night every 500 m by interpolating the sky gradient colours.
5. Add a sound effect for jumping and one for crashing. Preload them, and play them only after the first input (autoplay policy).
6. Replace the block obstacles with a sprite sheet (the loader from `02-topdown-collect` exercise 5 applies here).
7. (Harder) Make obstacle spawning deterministic by using a seeded random number generator, so two players with the same seed see the same run. This is how "daily challenge" modes work.

## Common mistakes

- Spawning obstacles based on pixel distance instead of time, then increasing speed. The gaps become impossible because jump time is constant but the gap time shrinks. This code spawns on a timer for exactly this reason.
- Allocating a new object per particle. It works, until it stutters every few seconds.
- Not clamping the tilt/rotation and getting a spinning player when falling fast.
- Checking `keydown` for jump instead of `justPressed`. Holding the key would auto-jump every frame.

## You're ready to move on when you can

- Tune the jump so it feels right by changing only `GRAVITY`, `JUMP_VELOCITY` and `JUMP_CUT`, and explain what each one does to the arc.
- Add a third pooled object type without copying the pool code.
- Explain why the parallax layers are drawn twice.

Next: [docs/04-html5-advanced.md](../../docs/04-html5-advanced.md) and the [capstone](../04-capstone-tower-defense/).
