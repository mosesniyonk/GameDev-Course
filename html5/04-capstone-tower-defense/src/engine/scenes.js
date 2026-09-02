/**
 * Scene stack.
 *
 * Scenes are plain objects with optional hooks:
 *   enter(ctx)        called when pushed
 *   exit()            called when popped/replaced
 *   update(dt)        only the top scene updates
 *   render(g, alpha)  every scene renders bottom to top unless one sets `opaque = true`
 *
 * push(PauseScene) on top of PlayScene gives you a pause menu that still
 * shows the frozen game underneath, for free.
 */
export function createSceneStack() {
  const stack = [];

  const api = {
    get current() {
      return stack[stack.length - 1];
    },
    push(scene, data) {
      stack.push(scene);
      scene.enter?.(api, data);
    },
    pop(data) {
      const top = stack.pop();
      top?.exit?.();
      api.current?.resume?.(data);
      return top;
    },
    replace(scene, data) {
      const top = stack.pop();
      top?.exit?.();
      api.push(scene, data);
    },
    update(dt) {
      api.current?.update?.(dt);
    },
    render(g, alpha) {
      // Find the last opaque scene; nothing below it is visible.
      let start = 0;
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].opaque) {
          start = i;
          break;
        }
      }
      for (let i = start; i < stack.length; i++) stack[i].render?.(g, alpha);
    },
  };
  return api;
}
