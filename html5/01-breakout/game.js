/*
  01 - Breakout
  -------------
  Built on top of 00-starter. New concepts:
    - a game state machine (ready -> playing -> gameover / win)
    - axis-aligned bounding box (AABB) collision with side detection
    - score, lives and a simple HUD
    - reflecting the ball's angle based on where it hits the paddle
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
    mouse: { x: WIDTH / 2, y: 0, moved: false },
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
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    input.mouse.x = ((e.clientX - rect.left) / rect.width) * WIDTH;
    input.mouse.moved = true;
  });
  canvas.addEventListener('mousedown', () => input.pressed.add('Space'));

  // --- Game data -------------------------------------------------------------
  const BRICK_COLS = 10;
  const BRICK_ROWS = 5;
  const BRICK_W = 70;
  const BRICK_H = 22;
  const BRICK_GAP = 6;
  const BRICK_TOP = 50;
  const BRICK_LEFT = (WIDTH - (BRICK_COLS * BRICK_W + (BRICK_COLS - 1) * BRICK_GAP)) / 2;
  const ROW_COLORS = ['#ef5350', '#ffa726', '#ffee58', '#66bb6a', '#42a5f5'];
  const ROW_POINTS = [50, 40, 30, 20, 10];

  const paddle = { w: 110, h: 14, x: WIDTH / 2 - 55, y: HEIGHT - 40, speed: 520 };
  const ball = { x: 0, y: 0, r: 8, vx: 0, vy: 0, speed: 380 };
  let bricks = [];
  let score = 0;
  let lives = 3;
  let state = 'ready'; // 'ready' | 'playing' | 'gameover' | 'win'

  function buildBricks() {
    bricks = [];
    for (let row = 0; row < BRICK_ROWS; row++) {
      for (let col = 0; col < BRICK_COLS; col++) {
        bricks.push({
          x: BRICK_LEFT + col * (BRICK_W + BRICK_GAP),
          y: BRICK_TOP + row * (BRICK_H + BRICK_GAP),
          w: BRICK_W,
          h: BRICK_H,
          color: ROW_COLORS[row],
          points: ROW_POINTS[row],
          alive: true,
        });
      }
    }
  }

  function resetBall() {
    ball.x = paddle.x + paddle.w / 2;
    ball.y = paddle.y - ball.r - 1;
    ball.vx = 0;
    ball.vy = 0;
  }

  function launchBall() {
    // Random-ish upward angle between 60 and 120 degrees.
    const angle = (-Math.PI / 2) + (Math.random() - 0.5) * (Math.PI / 3);
    ball.vx = Math.cos(angle) * ball.speed;
    ball.vy = Math.sin(angle) * ball.speed;
  }

  function newGame() {
    score = 0;
    lives = 3;
    buildBricks();
    resetBall();
    state = 'ready';
  }
  newGame();

  // --- Collision helpers -----------------------------------------------------
  // Circle vs AABB. Returns null or which side of the box was hit.
  function circleVsRect(c, r) {
    const closestX = Math.max(r.x, Math.min(c.x, r.x + r.w));
    const closestY = Math.max(r.y, Math.min(c.y, r.y + r.h));
    const dx = c.x - closestX;
    const dy = c.y - closestY;
    if (dx * dx + dy * dy > c.r * c.r) return null;
    // Decide side by comparing penetration depth on each axis.
    const overlapX = c.r - Math.abs(dx);
    const overlapY = c.r - Math.abs(dy);
    if (overlapX < overlapY) return dx < 0 ? 'left' : 'right';
    return dy < 0 ? 'top' : 'bottom';
  }

  // --- Update ----------------------------------------------------------------
  function update(dt) {
    // Paddle control: keyboard wins if it is being used, otherwise follow the mouse.
    let dir = 0;
    if (input.isDown('ArrowLeft', 'KeyA')) dir -= 1;
    if (input.isDown('ArrowRight', 'KeyD')) dir += 1;
    if (dir !== 0) {
      paddle.x += dir * paddle.speed * dt;
      input.mouse.moved = false;
    } else if (input.mouse.moved) {
      paddle.x = input.mouse.x - paddle.w / 2;
    }
    paddle.x = Math.max(0, Math.min(WIDTH - paddle.w, paddle.x));

    if (state === 'ready') {
      resetBall();
      if (input.justPressed('Space')) {
        launchBall();
        state = 'playing';
      }
      return;
    }

    if (state === 'gameover' || state === 'win') {
      if (input.justPressed('Space')) newGame();
      return;
    }

    // --- playing ---
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;

    // Walls
    if (ball.x - ball.r < 0) {
      ball.x = ball.r;
      ball.vx = Math.abs(ball.vx);
    } else if (ball.x + ball.r > WIDTH) {
      ball.x = WIDTH - ball.r;
      ball.vx = -Math.abs(ball.vx);
    }
    if (ball.y - ball.r < 0) {
      ball.y = ball.r;
      ball.vy = Math.abs(ball.vy);
    }

    // Fell off the bottom
    if (ball.y - ball.r > HEIGHT) {
      lives -= 1;
      state = lives > 0 ? 'ready' : 'gameover';
      return;
    }

    // Paddle: bounce angle depends on where the ball hit (center = straight up).
    if (ball.vy > 0 && circleVsRect(ball, paddle)) {
      const hit = (ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2); // -1 .. 1
      const angle = (-Math.PI / 2) + hit * (Math.PI / 3); // up to 60 degrees off vertical
      ball.vx = Math.cos(angle) * ball.speed;
      ball.vy = Math.sin(angle) * ball.speed;
      ball.y = paddle.y - ball.r;
    }

    // Bricks: only resolve the first hit per tick to avoid double-bounces.
    for (const brick of bricks) {
      if (!brick.alive) continue;
      const side = circleVsRect(ball, brick);
      if (!side) continue;
      brick.alive = false;
      score += brick.points;
      if (side === 'left' || side === 'right') ball.vx *= -1;
      else ball.vy *= -1;
      break;
    }

    if (bricks.every((b) => !b.alive)) state = 'win';
  }

  // --- Render ----------------------------------------------------------------
  function drawCenteredText(text, y, size = 28, color = '#fff') {
    ctx.fillStyle = color;
    ctx.font = `${size}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, WIDTH / 2, y);
    ctx.textAlign = 'left';
  }

  function render() {
    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    for (const b of bricks) {
      if (!b.alive) continue;
      ctx.fillStyle = b.color;
      ctx.fillRect(b.x, b.y, b.w, b.h);
    }

    ctx.fillStyle = '#e0e0e0';
    ctx.fillRect(paddle.x, paddle.y, paddle.w, paddle.h);

    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx.fill();

    // HUD
    ctx.fillStyle = '#cfd3e6';
    ctx.font = '16px monospace';
    ctx.textBaseline = 'top';
    ctx.fillText(`SCORE ${score}`, 12, 12);
    ctx.textAlign = 'right';
    ctx.fillText(`LIVES ${'♥'.repeat(lives)}`, WIDTH - 12, 12);
    ctx.textAlign = 'left';

    if (state === 'ready') {
      drawCenteredText('Press SPACE or click to launch', HEIGHT / 2 + 40, 20, '#cfd3e6');
    } else if (state === 'gameover') {
      drawCenteredText('GAME OVER', HEIGHT / 2, 40);
      drawCenteredText(`Final score ${score} - press SPACE to retry`, HEIGHT / 2 + 40, 18, '#cfd3e6');
    } else if (state === 'win') {
      drawCenteredText('YOU WIN!', HEIGHT / 2, 40, '#66bb6a');
      drawCenteredText(`Score ${score} - press SPACE to play again`, HEIGHT / 2 + 40, 18, '#cfd3e6');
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
