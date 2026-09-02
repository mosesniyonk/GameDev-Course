import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    ignores: ['**/node_modules/**', '**/dist/**', 'playwright-report/**', 'test-results/**'],
  },
  {
    // Zero-install projects: classic scripts, browser globals.
    files: ['html5/0[0-3]-*/**/*.js'],
    languageOptions: {
      sourceType: 'script',
      ecmaVersion: 2022,
      globals: { ...globals.browser },
    },
  },
  {
    // Vite capstone: ES modules.
    files: ['html5/04-capstone-tower-defense/src/**/*.js', 'html5/04-capstone-tower-defense/vite.config.js'],
    languageOptions: {
      sourceType: 'module',
      ecmaVersion: 2022,
      globals: { ...globals.browser },
    },
  },
  {
    files: ['html5/04-capstone-tower-defense/tests/**/*.js', 'tests/**/*.js', 'eslint.config.js', 'playwright.config.js'],
    languageOptions: {
      sourceType: 'module',
      ecmaVersion: 2022,
      // Playwright specs run page.evaluate() callbacks in the browser.
      globals: { ...globals.node, ...globals.browser },
    },
  },
];
