/*
  03 - Endless Runner
  -------------------
  Built on top of 00-starter. New concepts:
    - gravity and a variable-height jump (hold to jump higher)
    - procedural obstacle spawning with a difficulty curve
    - object pooling (obstacles and particles are reused, never re-allocated)
    - parallax background layers
    - persistent high score in localStorage
    - touch input
*/
(() => {
  'use strict';

  // --- Boilerplate from 00-starter -------------------------------------------
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const WIDTH = canvas.width;
  const HEIGHT = canvas.height;

  function fitCanvasToWindow() {
    const scale = Math.min(window.innerWidth / WIDTH, (window.innerHeight * 0.9) / HEIGHT);
    canvas.style.width = `${Math.floor(WIDTH * scale)}px`;
    canvas.style.height = `${Math.floor(HEIGHT * scale)}px`;
  }
  window.addEventListener('resize', fitCanvasToWindow);
  fitCanvasToWindow();

  const input = {
    held: new Set(),
    pressed: new Set(),
    isDown(...codes) {
      return codes.some((c) => this.held.has(c));
    },
    justPressed(...codes) {
      return codes.some((c) => this.pressed.has(c));
    },
    endTick() {
      this.pressed.clear();
    },
  };
  window.addEventListener('keydown', (e) => {
    if (!input.held.has(e.code)) input.pressed.add(e.code);
    input.held.add(e.code);
    if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
  });
  window.addEventListener('keyup', (e) => input.held.delete(e.code));
  window.addEventListener('blur', () => input.held.clear());
  // Mouse and touch are mapped onto a virtual "Jump" button.
  const pressJump = (e) => {
    e.preventDefault();
    if (!input.held.has('Jump')) input.pressed.add('Jump');
    input.held.add('Jump');
  };
  const releaseJump = () => input.held.delete('Jump');
  canvas.addEventListener('mousedown', pressJump);
  window.addEventListener('mouseup', releaseJump);
  canvas.addEventListener('touchstart', pressJump, { passive: false });
  window.addEventListener('touchend', releaseJump);

  // --- Constants -------------------------------------------------------------
  const GROUND_Y = HEIGHT - 60;
  const GRAVITY = 2200;
  const JUMP_VELOCITY = -720;
  const JUMP_CUT = 0.45; // releasing early multiplies upward velocity by this
  const START_SPEED = 320;
  const MAX_SPEED = 760;
  const SPEED_GAIN = 12; // pixels per second, per second

  // --- Object pool -----------------------------------------------------------
  // A pool hands out inactive objects instead of allocating new ones. In a
  // game that spawns things constantly this avoids garbage-collection stutter.
  function createPool(factory, size) {
    const items = Array.from({ length: size }, () => ({ active: false, ...factory() }));
    return {
      items,
      get() {
        const item = items.find((i) => !i.active);
        if (item) item.active = true;
        return item; // may be undefined if the pool is exhausted
      },
      release(item) {
        item.active = false;
      },
      forEachActive(fn) {
        for (const i of items) if (i.active) fn(i);
      },
    };
  }

  const obstacles = createPool(() => ({ x: 0, y: 0, w: 0, h: 0, type: 'block' }), 12);
  const particles = createPool(() => ({ x: 0, y: 0, vx: 0, vy: 0, life: 0 }), 64);

  // --- Parallax layers (generated) ------------------------------------------
  // Each layer is an offscreen canvas twice the screen width that we scroll
  // and wrap. Far layers scroll slower than near layers.
  function makeLayer(draw) {
    const c = document.createElement('canvas');
    c.width = WIDTH * 2;
    c.height = HEIGHT;
    draw(c.getContext('2d'), c.width);
    return c;
  }
  const layers = [
    {
      speed: 0.1,
      offset: 0,
      image: makeLayer((c, w) => {
        c.fillStyle = 'rgba(255,255,255,0.35)';
        for (let i = 0; i < 12; i++) {
          const x = (i / 12) * w + (i % 3) * 20;
          const y = 40 + ((i * 37) % 120);
          c.beginPath();
          c.ellipse(x, y, 40, 14, 0, 0, Math.PI * 2);
          c.ellipse(x + 25, y - 8, 28, 14, 0, 0, Math.PI * 2);
          c.fill();
        }
      }),
    },
    {
      speed: 0.3,
      offset: 0,
      image: makeLayer((c, w) => {
        c.fillStyle = '#5c6bc0';
        c.beginPath();
        c.moveTo(0, GROUND_Y);
        for (let x = 0; x <= w; x += 80) {
          c.lineTo(x + 40, GROUND_Y - 120 - Math.abs(Math.sin(x * 0.02)) * 90);
          c.lineTo(x + 80, GROUND_Y);
        }
        c.fill();
      }),
    },
    {
      speed: 0.6,
      offset: 0,
      image: makeLayer((c, w) => {
        c.fillStyle = '#3949ab';
        c.beginPath();
        c.moveTo(0, GROUND_Y);
        for (let x = 0; x <= w; x += 50) {
          c.lineTo(x + 25, GROUND_Y - 50 - Math.abs(Math.cos(x * 0.05)) * 40);
          c.lineTo(x + 50, GROUND_Y);
        }
        c.fill();
      }),
    },
  ];

  // --- Game state ------------------------------------------------------------
  const player = { x: 120, y: GROUND_Y, w: 34, h: 44, vy: 0, grounded: true, tilt: 0 };
  let speed = START_SPEED;
  let distance = 0;
  let spawnTimer = 0;
  let groundOffset = 0;
  let state = 'ready'; // 'ready' | 'playing' | 'dead'
  let highScore = Number(localStorage.getItem('runner-high') || 0);
  let elapsed = 0;

  function reset() {
    player.y = GROUND_Y;
    player.vy = 0;
    player.grounded = true;
    speed = START_SPEED;
    distance = 0;
    spawnTimer = 1.2;
    elapsed = 0;
    obstacles.items.forEach((o) => (o.active = false));
    particles.items.forEach((p) => (p.active = false));
    state = 'ready';
  }
  reset();

  function spawnObstacle() {
    const o = obstacles.get();
    if (!o) return;
    // Later in the run, taller and wider obstacles appear more often.
    const difficulty = Math.min(1, (speed - START_SPEED) / (MAX_SPEED - START_SPEED));
    const roll = Math.random();
    if (roll < 0.15 + difficulty * 0.25) {
      o.type = 'bird';
      o.w = 40;
      o.h = 24;
      o.y = GROUND_Y - 70 - Math.random() * 40;
    } else {
      o.type = 'block';
      o.w = 24 + Math.floor(Math.random() * (2 + difficulty * 3)) * 16;
      o.h = 36 + Math.floor(Math.random() * (1 + difficulty * 2)) * 18;
      o.y = GROUND_Y - o.h;
    }
    o.x = WIDTH + 40;
  }

  function burst(x, y, count, color) {
    for (let i = 0; i < count; i++) {
      const p = particles.get();
      if (!p) return;
      const a = Math.random() * Math.PI * 2;
      const s = 80 + Math.random() * 220;
      p.x = x;
      p.y = y;
      p.vx = Math.cos(a) * s;
      p.vy = Math.sin(a) * s - 100;
      p.life = 0.4 + Math.random() * 0.4;
      p.color = color;
    }
  }

  function overlaps(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  // --- Update ----------------------------------------------------------------
  function update(dt) {
    elapsed += dt;
    const jumpPressed = input.justPressed('Space', 'KeyW', 'ArrowUp', 'Jump');
    const jumpHeld = input.isDown('Space', 'KeyW', 'ArrowUp', 'Jump');

    if (state === 'ready') {
      if (jumpPressed) state = 'playing';
      return;
    }
    if (state === 'dead') {
      if (jumpPressed) reset();
      // Let particles finish.
      particles.forEachActive((p) => {
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += GRAVITY * 0.5 * dt;
        if (p.life <= 0) particles.release(p);
      });
      return;
    }

    // --- playing ---
    speed = Math.min(MAX_SPEED, speed + SPEED_GAIN * dt);
    distance += speed * dt;

    // Jump: press to launch; releasing early cuts the jump short.
    if (jumpPressed && player.grounded) {
      player.vy = JUMP_VELOCITY;
      player.grounded = false;
      burst(player.x + player.w / 2, GROUND_Y, 8, '#cfd8dc');
    }
    if (!jumpHeld && player.vy < 0) player.vy *= JUMP_CUT;

    player.vy += GRAVITY * dt;
    player.y += player.vy * dt;
    if (player.y >= GROUND_Y) {
      if (!player.grounded) burst(player.x + player.w / 2, GROUND_Y, 6, '#cfd8dc');
      player.y = GROUND_Y;
      player.vy = 0;
      player.grounded = true;
    }
    player.tilt = player.grounded ? 0 : Math.max(-0.3, Math.min(0.3, player.vy / 2000));

    // Scroll layers and ground.
    for (const layer of layers) layer.offset = (layer.offset + speed * layer.speed * dt) % WIDTH;
    groundOffset = (groundOffset + speed * dt) % 40;

    // Obstacles
    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnObstacle();
      // Gap in *seconds* shrinks as speed rises, but stays jumpable.
      const minGap = 0.75;
      const maxGap = 1.9 - (speed / MAX_SPEED) * 0.8;
      spawnTimer = minGap + Math.random() * Math.max(0.2, maxGap - minGap);
    }

    const hitbox = { x: player.x + 4, y: player.y - player.h + 4, w: player.w - 8, h: player.h - 6 };
    obstacles.forEachActive((o) => {
      o.x -= speed * dt;
      if (o.type === 'bird') o.y += Math.sin(elapsed * 6 + o.x * 0.02) * 20 * dt;
      if (o.x + o.w < -20) obstacles.release(o);
      else if (overlaps(hitbox, o)) {
        state = 'dead';
        burst(player.x + player.w / 2, player.y - player.h / 2, 30, '#ef5350');
        if (distance > highScore) {
          highScore = distance;
          localStorage.setItem('runner-high', String(Math.floor(highScore)));
        }
      }
    });

    particles.forEachActive((p) => {
      p.life -= dt;
      p.x += (p.vx - speed) * dt;
      p.y += p.vy * dt;
      p.vy += GRAVITY * 0.5 * dt;
      if (p.life <= 0) particles.release(p);
    });
  }

  // --- Render ----------------------------------------------------------------
  function render() {
    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    sky.addColorStop(0, '#1a237e');
    sky.addColorStop(1, '#7986cb');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Parallax: draw each layer twice so it wraps seamlessly.
    for (const layer of layers) {
      const x = -Math.floor(layer.offset);
      ctx.drawImage(layer.image, x, 0, WIDTH, HEIGHT, 0, 0, WIDTH, HEIGHT);
      ctx.drawImage(layer.image, x + WIDTH, 0, WIDTH, HEIGHT, 0, 0, WIDTH, HEIGHT);
    }

    // Ground with scrolling stripes
    ctx.fillStyle = '#263238';
    ctx.fillRect(0, GROUND_Y, WIDTH, HEIGHT - GROUND_Y);
    ctx.fillStyle = '#37474f';
    for (let x = -groundOffset; x < WIDTH; x += 40) ctx.fillRect(x, GROUND_Y, 20, 4);

    // Obstacles
    obstacles.forEachActive((o) => {
      if (o.type === 'bird') {
        ctx.fillStyle = '#ff7043';
        ctx.beginPath();
        ctx.ellipse(o.x + o.w / 2, o.y + o.h / 2, o.w / 2, o.h / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        const flap = Math.sin(elapsed * 20) * 8;
        ctx.fillRect(o.x + 8, o.y + o.h / 2 - 2 + flap, o.w - 16, 4);
      } else {
        ctx.fillStyle = '#8d6e63';
        ctx.fillRect(o.x, o.y, o.w, o.h);
        ctx.fillStyle = '#6d4c41';
        ctx.fillRect(o.x, o.y, o.w, 6);
      }
    });

    // Particles
    particles.forEachActive((p) => {
      ctx.globalAlpha = Math.max(0, p.life / 0.8);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
    });
    ctx.globalAlpha = 1;

    // Player (rotated slightly with vertical velocity)
    ctx.save();
    ctx.translate(player.x + player.w / 2, player.y - player.h / 2);
    ctx.rotate(player.tilt);
    ctx.fillStyle = state === 'dead' ? '#b71c1c' : '#4fc3f7';
    ctx.fillRect(-player.w / 2, -player.h / 2, player.w, player.h);
    ctx.fillStyle = '#e1f5fe';
    ctx.fillRect(player.w / 2 - 12, -player.h / 2 + 8, 6, 6);
    ctx.restore();

    // HUD
    ctx.fillStyle = '#fff';
    ctx.font = '18px monospace';
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillText(`${Math.floor(distance / 10)} m`, 12, 12);
    ctx.textAlign = 'right';
    ctx.fillText(`BEST ${Math.floor(highScore / 10)} m`, WIDTH - 12, 12);
    ctx.textAlign = 'center';

    if (state === 'ready') {
      ctx.font = '22px sans-serif';
      ctx.fillText('Press SPACE, click or tap to start', WIDTH / 2, HEIGHT / 2 - 60);
      ctx.font = '15px sans-serif';
      ctx.fillStyle = '#c5cae9';
      ctx.fillText('Hold jump for a higher jump. Speed increases over time.', WIDTH / 2, HEIGHT / 2 - 28);
    } else if (state === 'dead') {
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
      ctx.fillStyle = '#fff';
      ctx.font = '40px sans-serif';
      ctx.fillText('CRASHED', WIDTH / 2, HEIGHT / 2 - 50);
      ctx.font = '18px sans-serif';
      ctx.fillText(`You ran ${Math.floor(distance / 10)} m - press jump to retry`, WIDTH / 2, HEIGHT / 2);
    }
    ctx.textAlign = 'left';
  }

  // --- Loop (from 00-starter) ------------------------------------------------
  const STEP = 1 / 60;
  let accumulator = 0;
  let last = performance.now();
  function frame(now) {
    accumulator += Math.min((now - last) / 1000, 0.25);
    last = now;
    while (accumulator >= STEP) {
      update(STEP);
      input.endTick();
      accumulator -= STEP;
    }
    render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
