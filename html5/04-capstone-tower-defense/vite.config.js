import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset paths so the build works from any sub-folder (GitHub Pages, itch.io).
  base: './',
  build: {
    target: 'es2022',
  },
});
