import { createGrid } from '../grid.js';
import { findPath } from '../pathfinding.js';
import { createWorld } from '../../engine/ecs.js';
import { PauseScene } from './PauseScene.js';

/**
 * The game proper. What is here: the grid, a hover cursor, the HUD, pause,
 * and a path preview that lights up once findPath() works.
 *
 * What is NOT here is the capstone. Search for TODO(capstone) markers and read
 * STEPS.md for the milestone each one belongs to.
 */
export function PlayScene(game) {
  const level = game.assets.json('level1');
  const towerDefs = game.assets.json('towers');
  const enemyDefs = game.assets.json('enemies');
  const waves = game.assets.json('waves');

  const grid = createGrid(level);
  const world = createWorld();
  const T = grid.tileSize;

  const state = {
    gold: level.startingGold,
    lives: level.lives,
    waveIndex: 0,
    selectedTower: 'arrow',
    hover: null, // [col, row] or null
    path: null,
    status: 'building', // 'building' | 'wave' | 'won' | 'lost'
  };

  function recomputePath() {
    state.path = findPath(grid, grid.spawn, grid.goal);
  }
  recomputePath();

  // --- Systems -----------------------------------------------------------------
  // TODO(capstone milestone 3): spawnSystem(dt)     - read waves[state.waveIndex], spawn enemies on a timer
  // TODO(capstone milestone 3): movementSystem(dt)  - move enemies along state.path; reaching the goal costs a life
  // TODO(capstone milestone 4): targetingSystem(dt) - towers pick the nearest enemy in range (use engine/spatial.js)
  // TODO(capstone milestone 4): projectileSystem(dt)- move projectiles, apply damage/splash/slow on hit, award gold
  // TODO(capstone milestone 5): waveSystem(dt)      - advance waves, detect win/lose
  // TODO(capstone milestone 6): save/load with localStorage

  function tryPlaceTower(col, row) {
    const def = towerDefs[state.selectedTower];
    if (!grid.canBuild(col, row) || state.gold < def.cost) return false;

    // Never let the player wall off the goal completely.
    grid.placeTower(col, row);
    const newPath = findPath(grid, grid.spawn, grid.goal);
    if (newPath === null && state.path !== null) {
      grid.removeTower(col, row);
      return false;
    }

    state.path = newPath;
    state.gold -= def.cost;
    world.create({
      position: grid.toWorld(col, row),
      tower: { type: state.selectedTower, level: 1, cooldown: 0 },
    });
    return true;
  }

  return {
    opaque: true,

    update(dt) {
      const { input } = game;
      if (input.justPressed('cancel')) {
        game.scenes.push(PauseScene(game));
        return;
      }
      if (input.justPressed('tower1')) state.selectedTower = 'arrow';
      if (input.justPressed('tower2')) state.selectedTower = 'cannon';
      if (input.justPressed('tower3')) state.selectedTower = 'frost';

      const [c, r] = grid.toCell(input.pointer.x, input.pointer.y);
      state.hover = grid.inBounds(c, r) ? [c, r] : null;

      if (input.pointer.justDown && state.hover) tryPlaceTower(c, r);

      // TODO(capstone): call your systems here, in order, then world.flush().
      world.flush();
      void enemyDefs; // used by the spawn system once you write it
      void waves;
      void dt;
    },

    render(g) {
      const { width, height } = g.canvas;
      g.fillStyle = '#181b26';
      g.fillRect(0, 0, width, height);

      // Grid
      for (let r = 0; r < grid.rows; r++) {
        for (let c = 0; c < grid.cols; c++) {
          g.fillStyle = grid.isRock(c, r) ? '#37474f' : (c + r) % 2 ? '#2e7d32' : '#338a36';
          g.fillRect(c * T, r * T, T, T);
        }
      }

      // Spawn and goal
      const s = grid.toWorld(...grid.spawn);
      const e = grid.toWorld(...grid.goal);
      g.fillStyle = '#ffb300';
      g.fillRect(s.x - T / 2, s.y - T / 2, T, T);
      g.fillStyle = '#c62828';
      g.fillRect(e.x - T / 2, e.y - T / 2, T, T);

      // Path preview
      if (state.path) {
        g.strokeStyle = 'rgba(255,255,255,0.5)';
        g.lineWidth = 4;
        g.beginPath();
        state.path.forEach(([c, r], i) => {
          const p = grid.toWorld(c, r);
          if (i === 0) g.moveTo(p.x, p.y);
          else g.lineTo(p.x, p.y);
        });
        g.stroke();
      }

      // Towers
      for (const [, pos, tower] of world.query('position', 'tower')) {
        g.fillStyle = towerDefs[tower.type].color;
        g.fillRect(pos.x - T * 0.35, pos.y - T * 0.35, T * 0.7, T * 0.7);
      }

      // TODO(capstone milestone 3): draw enemies with health bars
      // TODO(capstone milestone 4): draw projectiles and range circles for the hovered tower

      // Hover cursor
      if (state.hover) {
        const [c, r] = state.hover;
        const ok = grid.canBuild(c, r) && state.gold >= towerDefs[state.selectedTower].cost;
        g.strokeStyle = ok ? '#fff' : '#ef5350';
        g.lineWidth = 2;
        g.strokeRect(c * T + 1, r * T + 1, T - 2, T - 2);
        if (ok) {
          const p = grid.toWorld(c, r);
          g.strokeStyle = 'rgba(255,255,255,0.25)';
          g.beginPath();
          g.arc(p.x, p.y, towerDefs[state.selectedTower].range, 0, Math.PI * 2);
          g.stroke();
        }
      }

      // HUD
      const hudY = grid.rows * T;
      g.fillStyle = '#101218';
      g.fillRect(0, hudY, width, height - hudY);
      g.fillStyle = '#fff';
      g.font = '16px monospace';
      g.textBaseline = 'middle';
      g.textAlign = 'left';
      g.fillText(`GOLD ${state.gold}   LIVES ${state.lives}   WAVE ${state.waveIndex + 1}/${waves.length}`, 16, hudY + 12);
      let x = 16;
      for (const [key, def] of Object.entries(towerDefs)) {
        const selected = key === state.selectedTower;
        g.fillStyle = selected ? '#fff' : '#8a8fa8';
        g.fillText(`${selected ? '>' : ' '}${def.name} (${def.cost}g)`, x, hudY + 34);
        x += 210;
      }
      if (!state.path) {
        g.textAlign = 'right';
        g.fillStyle = '#ffca28';
        g.fillText('findPath() not implemented - see STEPS.md milestone 2', width - 16, hudY + 12);
      }
      g.textAlign = 'right';
      g.fillStyle = '#8a8fa8';
      g.fillText(`${game.loop.stats.fps} fps / ${game.loop.stats.ups} ups`, width - 16, hudY + 34);
    },
  };
}
