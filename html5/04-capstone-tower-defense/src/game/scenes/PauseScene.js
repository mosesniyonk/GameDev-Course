/** Pushed on top of PlayScene; PlayScene keeps rendering underneath because this is not opaque. */
export function PauseScene(game) {
  return {
    update() {
      if (game.input.justPressed('cancel', 'confirm')) game.scenes.pop();
    },
    render(g) {
      const { width, height } = g.canvas;
      g.fillStyle = 'rgba(0,0,0,0.6)';
      g.fillRect(0, 0, width, height);
      g.fillStyle = '#fff';
      g.font = 'bold 40px sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('PAUSED', width / 2, height / 2);
      g.font = '16px sans-serif';
      g.fillText('Esc or Enter to resume', width / 2, height / 2 + 40);
    },
  };
}
