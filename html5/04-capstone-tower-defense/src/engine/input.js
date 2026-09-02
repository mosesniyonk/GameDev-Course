/**
 * Input manager: keyboard, mouse and touch, all in logical canvas coordinates.
 *
 * Actions are named ("confirm", "cancel") and bound to physical inputs so the
 * game code never mentions key codes. Call endTick() after every update.
 */
export function createInput(canvas, bindings = {}) {
  const held = new Set();
  const pressed = new Set();
  const released = new Set();
  const pointer = { x: 0, y: 0, down: false, justDown: false, justUp: false, inside: false };

  const codeToActions = new Map();
  for (const [action, codes] of Object.entries(bindings)) {
    for (const code of codes) {
      if (!codeToActions.has(code)) codeToActions.set(code, []);
      codeToActions.get(code).push(action);
    }
  }

  function press(code) {
    if (!held.has(code)) pressed.add(code);
    held.add(code);
    for (const a of codeToActions.get(code) ?? []) {
      if (!held.has(a)) pressed.add(a);
      held.add(a);
    }
  }
  function release(code) {
    held.delete(code);
    released.add(code);
    for (const a of codeToActions.get(code) ?? []) {
      held.delete(a);
      released.add(a);
    }
  }

  window.addEventListener('keydown', (e) => {
    press(e.code);
    if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
  });
  window.addEventListener('keyup', (e) => release(e.code));
  window.addEventListener('blur', () => held.clear());

  function toCanvas(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * canvas.width;
    pointer.y = ((clientY - rect.top) / rect.height) * canvas.height;
    pointer.inside = pointer.x >= 0 && pointer.y >= 0 && pointer.x < canvas.width && pointer.y < canvas.height;
  }
  canvas.addEventListener('pointermove', (e) => toCanvas(e.clientX, e.clientY));
  canvas.addEventListener('pointerdown', (e) => {
    toCanvas(e.clientX, e.clientY);
    pointer.down = true;
    pointer.justDown = true;
    press('Pointer');
  });
  window.addEventListener('pointerup', () => {
    pointer.down = false;
    pointer.justUp = true;
    release('Pointer');
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  return {
    pointer,
    isDown: (...keys) => keys.some((k) => held.has(k)),
    justPressed: (...keys) => keys.some((k) => pressed.has(k)),
    justReleased: (...keys) => keys.some((k) => released.has(k)),
    endTick() {
      pressed.clear();
      released.clear();
      pointer.justDown = false;
      pointer.justUp = false;
    },
  };
}
