import { MenuScene } from './MenuScene.js';

/** Loads every asset in the manifest, drawing a progress bar meanwhile. */
export function BootScene(game) {
  let progress = 0;
  let error = null;

  return {
    opaque: true,
    async enter(scenes) {
      try {
        await game.assets.load(
          {
            json: {
              level1: 'data/level1.json',
              enemies: 'data/enemies.json',
              towers: 'data/towers.json',
              waves: 'data/waves.json',
            },
            // TODO(capstone milestone 7): add images and sounds here.
          },
          (done, total) => {
            progress = total ? done / total : 1;
          },
        );
        scenes.replace(MenuScene(game));
      } catch (e) {
        error = e;
      }
    },
    render(g) {
      const { width, height } = g.canvas;
      g.fillStyle = '#181b26';
      g.fillRect(0, 0, width, height);
      g.fillStyle = '#cfd3e6';
      g.font = '20px sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      if (error) {
        g.fillStyle = '#ef5350';
        g.fillText(`Failed to load: ${error.message}`, width / 2, height / 2);
        g.font = '14px sans-serif';
        g.fillText('Run this project with "npm run dev" (fetch() does not work from file://)', width / 2, height / 2 + 30);
        return;
      }
      g.fillText('Loading...', width / 2, height / 2 - 30);
      g.fillStyle = '#2b2e44';
      g.fillRect(width / 2 - 150, height / 2, 300, 12);
      g.fillStyle = '#4fc3f7';
      g.fillRect(width / 2 - 150, height / 2, 300 * progress, 12);
    },
  };
}
