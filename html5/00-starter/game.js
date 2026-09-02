/*
  00 - Starter Kit
  ----------------
  Everything a small canvas game needs and nothing more:
    - a canvas that scales to the window while keeping its aspect ratio
    - an input manager (keyboard + mouse) with "held" and "just pressed" queries
    - a fixed-timestep game loop (update runs at exactly 60 Hz, render as fast as possible)
    - a tiny demo so you can see it working

  Every other project in html5/ starts from a copy of this file.
*/
(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Canvas setup
  // ---------------------------------------------------------------------------
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const WIDTH = canvas.width; // logical size; the CSS size may differ
  const HEIGHT = canvas.height;

  function fitCanvasToWindow() {
    const scale = Math.min(window.innerWidth / WIDTH, (window.innerHeight * 0.9) / HEIGHT);
    canvas.style.width = `${Math.floor(WIDTH * scale)}px`;
    canvas.style.height = `${Math.floor(HEIGHT * scale)}px`;
  }
  window.addEventListener('resize', fitCanvasToWindow);
  fitCanvasToWindow();

  // ---------------------------------------------------------------------------
  // Input
  // ---------------------------------------------------------------------------
  const input = {
    held: new Set(),
    pressed: new Set(),
    mouse: { x: 0, y: 0, down: false, clicked: false },

    isDown(...codes) {
      return codes.some((c) => this.held.has(c));
    },
    justPressed(...codes) {
      return codes.some((c) => this.pressed.has(c));
    },
    // Call once per update so "just pressed" only lasts a single tick.
    endTick() {
      this.pressed.clear();
      this.mouse.clicked = false;
    },
  };

  window.addEventListener('keydown', (e) => {
    if (!input.held.has(e.code)) input.pressed.add(e.code);
    input.held.add(e.code);
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  });
  window.addEventListener('keyup', (e) => input.held.delete(e.code));
  window.addEventListener('blur', () => input.held.clear());

  // Convert CSS pixel coordinates to logical canvas coordinates.
  function updateMouse(e) {
    const rect = canvas.getBoundingClientRect();
    input.mouse.x = ((e.clientX - rect.left) / rect.width) * WIDTH;
    input.mouse.y = ((e.clientY - rect.top) / rect.height) * HEIGHT;
  }
  canvas.addEventListener('mousemove', updateMouse);
  canvas.addEventListener('mousedown', (e) => {
    updateMouse(e);
    input.mouse.down = true;
    input.mouse.clicked = true;
  });
  window.addEventListener('mouseup', () => (input.mouse.down = false));

  // ---------------------------------------------------------------------------
  // Demo game state
  // ---------------------------------------------------------------------------
  const player = { x: WIDTH / 2, y: HEIGHT / 2, size: 32, speed: 240 };
  const ball = { x: 100, y: 100, r: 12, vx: 180, vy: 140 };
  let paused = false;
  let fps = 0;
  let frames = 0;
  let fpsTimer = 0;

  function update(dt) {
    if (input.justPressed('KeyP')) paused = !paused;
    if (paused) return;

    let dx = 0;
    let dy = 0;
    if (input.isDown('ArrowLeft', 'KeyA')) dx -= 1;
    if (input.isDown('ArrowRight', 'KeyD')) dx += 1;
    if (input.isDown('ArrowUp', 'KeyW')) dy -= 1;
    if (input.isDown('ArrowDown', 'KeyS')) dy += 1;
    if (dx && dy) {
      // Normalise diagonals so they are not faster than straight lines.
      dx *= Math.SQRT1_2;
      dy *= Math.SQRT1_2;
    }
    player.x += dx * player.speed * dt;
    player.y += dy * player.speed * dt;

    // Keep the player on screen.
    const half = player.size / 2;
    player.x = Math.max(half, Math.min(WIDTH - half, player.x));
    player.y = Math.max(half, Math.min(HEIGHT - half, player.y));

    if (input.mouse.clicked) {
      player.x = input.mouse.x;
      player.y = input.mouse.y;
    }

    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
    if (ball.x - ball.r < 0 || ball.x + ball.r > WIDTH) ball.vx *= -1;
    if (ball.y - ball.r < 0 || ball.y + ball.r > HEIGHT) ball.vy *= -1;
  }

  function render() {
    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    // Background grid so movement is easy to see.
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= WIDTH; x += 50) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, HEIGHT);
      ctx.stroke();
    }
    for (let y = 0; y <= HEIGHT; y += 50) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(WIDTH, y);
      ctx.stroke();
    }

    ctx.fillStyle = '#f5a623';
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#4fc3f7';
    ctx.fillRect(player.x - player.size / 2, player.y - player.size / 2, player.size, player.size);

    ctx.fillStyle = '#cfd3e6';
    ctx.font = '14px monospace';
    ctx.textBaseline = 'top';
    ctx.fillText(`FPS ${fps}`, 8, 8);
    ctx.fillText(`mouse ${input.mouse.x | 0}, ${input.mouse.y | 0}`, 8, 26);

    if (paused) {
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
      ctx.fillStyle = '#fff';
      ctx.font = '32px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('PAUSED', WIDTH / 2, HEIGHT / 2);
      ctx.textAlign = 'left';
    }
  }

  // ---------------------------------------------------------------------------
  // Fixed-timestep loop
  // ---------------------------------------------------------------------------
  // update() always receives STEP seconds, so physics behaves identically on a
  // 60 Hz laptop and a 144 Hz monitor. render() runs once per animation frame.
  const STEP = 1 / 60;
  const MAX_FRAME = 0.25; // if the tab was hidden, don't try to catch up forever
  let accumulator = 0;
  let last = performance.now();

  function frame(now) {
    const elapsed = Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    accumulator += elapsed;

    while (accumulator >= STEP) {
      update(STEP);
      input.endTick();
      accumulator -= STEP;
    }

    frames += 1;
    fpsTimer += elapsed;
    if (fpsTimer >= 1) {
      fps = frames;
      frames = 0;
      fpsTimer -= 1;
    }

    render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
