/*
  02 - Top-down Collect
  ---------------------
  Built on top of 00-starter. New concepts:
    - a tilemap that is larger than the screen
    - a camera that follows the player and is clamped to the map
    - tile-based collision, resolved one axis at a time
    - sprite-sheet animation (the sheet is generated in code so the project has no image files)
    - collectibles, a timer, and a "level complete" state
*/
/* global MAP_DATA */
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
    if (e.code.startsWith('Arrow')) e.preventDefault();
  });
  window.addEventListener('keyup', (e) => input.held.delete(e.code));
  window.addEventListener('blur', () => input.held.clear());

  // --- Tilemap ---------------------------------------------------------------
  const TILE = 32;
  const MAP_COLS = MAP_DATA[0].length;
  const MAP_ROWS = MAP_DATA.length;
  const MAP_W = MAP_COLS * TILE;
  const MAP_H = MAP_ROWS * TILE;

  function tileAt(col, row) {
    if (col < 0 || row < 0 || col >= MAP_COLS || row >= MAP_ROWS) return '#';
    return MAP_DATA[row][col];
  }
  function isSolid(col, row) {
    return tileAt(col, row) === '#';
  }

  // --- Sprite sheet (generated) ---------------------------------------------
  // 4 rows (down, left, right, up) x 4 frames of 32x32. A real project would
  // load a PNG here; the drawing code that *uses* the sheet is identical.
  const FRAMES = 4;
  const DIR = { down: 0, left: 1, right: 2, up: 3 };
  const sheet = document.createElement('canvas');
  sheet.width = TILE * FRAMES;
  sheet.height = TILE * 4;
  {
    const s = sheet.getContext('2d');
    for (let dir = 0; dir < 4; dir++) {
      for (let f = 0; f < FRAMES; f++) {
        const ox = f * TILE;
        const oy = dir * TILE;
        // Legs: alternate offset so the walk cycle reads as steps.
        const legOffset = [0, 3, 0, -3][f];
        s.fillStyle = '#263238';
        s.fillRect(ox + 10, oy + 22 + Math.max(0, legOffset), 5, 8 - Math.max(0, legOffset));
        s.fillRect(ox + 17, oy + 22 + Math.max(0, -legOffset), 5, 8 - Math.max(0, -legOffset));
        // Body
        s.fillStyle = '#42a5f5';
        s.fillRect(ox + 8, oy + 12, 16, 12);
        // Head
        s.fillStyle = '#ffcc80';
        s.fillRect(ox + 10, oy + 3, 12, 10);
        // Eyes depend on facing direction
        s.fillStyle = '#212121';
        if (dir === DIR.down) {
          s.fillRect(ox + 12, oy + 7, 2, 2);
          s.fillRect(ox + 18, oy + 7, 2, 2);
        } else if (dir === DIR.left) {
          s.fillRect(ox + 11, oy + 7, 2, 2);
        } else if (dir === DIR.right) {
          s.fillRect(ox + 19, oy + 7, 2, 2);
        }
        // (facing up: no eyes visible)
      }
    }
  }

  // --- Coins (generated sprite) ----------------------------------------------
  const coinSprite = document.createElement('canvas');
  coinSprite.width = coinSprite.height = 16;
  {
    const c = coinSprite.getContext('2d');
    c.fillStyle = '#ffd54f';
    c.beginPath();
    c.arc(8, 8, 7, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ffb300';
    c.beginPath();
    c.arc(8, 8, 4, 0, Math.PI * 2);
    c.fill();
  }

  // --- Game state ------------------------------------------------------------
  const player = {
    x: 0,
    y: 0,
    w: 20, // hitbox, smaller than the sprite so corners feel forgiving
    h: 20,
    speed: 170,
    dir: DIR.down,
    frame: 0,
    animTimer: 0,
    moving: false,
  };
  const camera = { x: 0, y: 0 };
  let coins = [];
  let collected = 0;
  let time = 0;
  let state = 'playing'; // 'playing' | 'complete'
  let bestTime = Number(localStorage.getItem('topdown-best') || 0);

  function loadLevel() {
    coins = [];
    collected = 0;
    time = 0;
    state = 'playing';
    for (let row = 0; row < MAP_ROWS; row++) {
      for (let col = 0; col < MAP_COLS; col++) {
        const ch = MAP_DATA[row][col];
        const cx = col * TILE + TILE / 2;
        const cy = row * TILE + TILE / 2;
        if (ch === 'P') {
          player.x = cx;
          player.y = cy;
        } else if (ch === 'o') {
          coins.push({ x: cx, y: cy, taken: false });
        }
      }
    }
  }
  loadLevel();

  // --- Collision -------------------------------------------------------------
  // Returns true if the player's hitbox at (x, y) overlaps any solid tile.
  function collides(x, y) {
    const left = Math.floor((x - player.w / 2) / TILE);
    const right = Math.floor((x + player.w / 2 - 1) / TILE);
    const top = Math.floor((y - player.h / 2) / TILE);
    const bottom = Math.floor((y + player.h / 2 - 1) / TILE);
    for (let row = top; row <= bottom; row++) {
      for (let col = left; col <= right; col++) {
        if (isSolid(col, row)) return true;
      }
    }
    return false;
  }

  // --- Update ----------------------------------------------------------------
  function update(dt) {
    if (input.justPressed('KeyR')) loadLevel();
    if (state !== 'playing') return;

    time += dt;

    let dx = 0;
    let dy = 0;
    if (input.isDown('ArrowLeft', 'KeyA')) dx -= 1;
    if (input.isDown('ArrowRight', 'KeyD')) dx += 1;
    if (input.isDown('ArrowUp', 'KeyW')) dy -= 1;
    if (input.isDown('ArrowDown', 'KeyS')) dy += 1;
    if (dx && dy) {
      dx *= Math.SQRT1_2;
      dy *= Math.SQRT1_2;
    }
    player.moving = dx !== 0 || dy !== 0;

    if (dx < 0) player.dir = DIR.left;
    else if (dx > 0) player.dir = DIR.right;
    else if (dy < 0) player.dir = DIR.up;
    else if (dy > 0) player.dir = DIR.down;

    // Move one axis at a time so sliding along walls works.
    const nx = player.x + dx * player.speed * dt;
    if (!collides(nx, player.y)) player.x = nx;
    const ny = player.y + dy * player.speed * dt;
    if (!collides(player.x, ny)) player.y = ny;

    // Walk animation
    if (player.moving) {
      player.animTimer += dt;
      if (player.animTimer >= 0.12) {
        player.animTimer = 0;
        player.frame = (player.frame + 1) % FRAMES;
      }
    } else {
      player.frame = 0;
      player.animTimer = 0;
    }

    // Coins
    for (const coin of coins) {
      if (coin.taken) continue;
      const ddx = coin.x - player.x;
      const ddy = coin.y - player.y;
      if (ddx * ddx + ddy * ddy < 16 * 16) {
        coin.taken = true;
        collected += 1;
      }
    }
    if (collected === coins.length) {
      state = 'complete';
      if (!bestTime || time < bestTime) {
        bestTime = time;
        localStorage.setItem('topdown-best', String(bestTime));
      }
    }

    // Camera follows the player, clamped so we never show outside the map.
    camera.x = Math.max(0, Math.min(MAP_W - WIDTH, player.x - WIDTH / 2));
    camera.y = Math.max(0, Math.min(MAP_H - HEIGHT, player.y - HEIGHT / 2));
  }

  // --- Render ----------------------------------------------------------------
  function render() {
    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    // Only draw the tiles that are on screen.
    const camX = Math.round(camera.x);
    const camY = Math.round(camera.y);
    const firstCol = Math.floor(camX / TILE);
    const firstRow = Math.floor(camY / TILE);
    const lastCol = Math.min(MAP_COLS - 1, Math.ceil((camX + WIDTH) / TILE));
    const lastRow = Math.min(MAP_ROWS - 1, Math.ceil((camY + HEIGHT) / TILE));

    for (let row = firstRow; row <= lastRow; row++) {
      for (let col = firstCol; col <= lastCol; col++) {
        const sx = col * TILE - camX;
        const sy = row * TILE - camY;
        if (isSolid(col, row)) {
          ctx.fillStyle = '#37474f';
          ctx.fillRect(sx, sy, TILE, TILE);
          ctx.fillStyle = '#455a64';
          ctx.fillRect(sx + 2, sy + 2, TILE - 4, TILE - 4);
        } else {
          ctx.fillStyle = (col + row) % 2 ? '#2e7d32' : '#338a36';
          ctx.fillRect(sx, sy, TILE, TILE);
        }
      }
    }

    // Coins bob up and down with a sine wave.
    for (const coin of coins) {
      if (coin.taken) continue;
      const bob = Math.sin(time * 5 + coin.x * 0.05) * 3;
      ctx.drawImage(coinSprite, coin.x - 8 - camX, coin.y - 8 - camY + bob);
    }

    // Player: pick the frame from the sheet.
    ctx.drawImage(
      sheet,
      player.frame * TILE,
      player.dir * TILE,
      TILE,
      TILE,
      Math.round(player.x - TILE / 2 - camX),
      Math.round(player.y - TILE / 2 - camY),
      TILE,
      TILE,
    );

    // HUD
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(0, 0, WIDTH, 30);
    ctx.fillStyle = '#fff';
    ctx.font = '16px monospace';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(`COINS ${collected}/${coins.length}`, 12, 15);
    ctx.textAlign = 'center';
    ctx.fillText(`TIME ${time.toFixed(1)}s`, WIDTH / 2, 15);
    ctx.textAlign = 'right';
    ctx.fillText(bestTime ? `BEST ${bestTime.toFixed(1)}s` : 'BEST --', WIDTH - 12, 15);
    ctx.textAlign = 'left';

    if (state === 'complete') {
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
      ctx.fillStyle = '#ffd54f';
      ctx.font = '40px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('LEVEL COMPLETE', WIDTH / 2, HEIGHT / 2 - 20);
      ctx.fillStyle = '#fff';
      ctx.font = '18px sans-serif';
      ctx.fillText(`${time.toFixed(1)} seconds - press R to try again`, WIDTH / 2, HEIGHT / 2 + 24);
      ctx.textAlign = 'left';
    }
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
