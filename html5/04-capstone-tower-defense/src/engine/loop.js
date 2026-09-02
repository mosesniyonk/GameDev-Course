/**
 * Fixed-timestep game loop with render interpolation.
 *
 * update(step) is called exactly `1 / step` times per second regardless of the
 * display refresh rate. render(alpha) is called once per animation frame with
 * alpha in [0, 1): how far we are between the previous and the next update.
 * Use it to interpolate positions (see docs/04-html5-advanced.md).
 */
export function createLoop({ update, render, step = 1 / 60, maxFrame = 0.25 }) {
  let accumulator = 0;
  let last = 0;
  let rafId = 0;
  let running = false;

  const stats = { fps: 0, ups: 0 };
  let frames = 0;
  let updates = 0;
  let statTimer = 0;

  function frame(now) {
    if (!running) return;
    const elapsed = Math.min((now - last) / 1000, maxFrame);
    last = now;
    accumulator += elapsed;

    while (accumulator >= step) {
      update(step);
      updates += 1;
      accumulator -= step;
    }

    render(accumulator / step);
    frames += 1;

    statTimer += elapsed;
    if (statTimer >= 1) {
      stats.fps = frames;
      stats.ups = updates;
      frames = updates = 0;
      statTimer -= 1;
    }

    rafId = requestAnimationFrame(frame);
  }

  return {
    stats,
    start() {
      if (running) return;
      running = true;
      last = performance.now();
      rafId = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(rafId);
    },
  };
}
