import { createLoop } from './engine/loop.js';
import { createInput } from './engine/input.js';
import { createSceneStack } from './engine/scenes.js';
import { createAssets } from './engine/assets.js';
import { BootScene } from './game/scenes/BootScene.js';

const canvas = document.getElementById('game');
const g = canvas.getContext('2d');

function fitCanvasToWindow() {
  const scale = Math.min(window.innerWidth / canvas.width, (window.innerHeight * 0.92) / canvas.height);
  canvas.style.width = `${Math.floor(canvas.width * scale)}px`;
  canvas.style.height = `${Math.floor(canvas.height * scale)}px`;
}
window.addEventListener('resize', fitCanvasToWindow);
fitCanvasToWindow();

// Everything a scene might need, passed around as one object.
const game = {
  canvas,
  assets: createAssets(),
  input: createInput(canvas, {
    confirm: ['Enter', 'Space'],
    cancel: ['Escape'],
    tower1: ['Digit1'],
    tower2: ['Digit2'],
    tower3: ['Digit3'],
  }),
  scenes: createSceneStack(),
  loop: null,
};

game.loop = createLoop({
  update(dt) {
    game.scenes.update(dt);
    game.input.endTick();
  },
  render(alpha) {
    game.scenes.render(g, alpha);
  },
});

game.scenes.push(BootScene(game));
game.loop.start();
