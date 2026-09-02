import { PlayScene } from './PlayScene.js';

export function MenuScene(game) {
  let t = 0;
  return {
    opaque: true,
    update(dt) {
      t += dt;
      if (game.input.justPressed('confirm', 'Pointer')) {
        game.assets.unlockAudio(); // first user gesture: safe to start audio
        game.scenes.replace(PlayScene(game));
      }
    },
    render(g) {
      const { width, height } = g.canvas;
      g.fillStyle = '#181b26';
      g.fillRect(0, 0, width, height);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#fff';
      g.font = 'bold 48px sans-serif';
      g.fillText('TOWER DEFENSE', width / 2, height / 2 - 60);
      g.fillStyle = '#cfd3e6';
      g.font = '18px sans-serif';
      g.fillText('Capstone starter', width / 2, height / 2 - 20);
      g.globalAlpha = 0.6 + Math.sin(t * 4) * 0.4;
      g.fillText('Click or press Enter to start', width / 2, height / 2 + 50);
      g.globalAlpha = 1;
    },
  };
}
