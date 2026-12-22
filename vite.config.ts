import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves the site under the repository name.
  base: '/ascii-game/',
  build: {
    // Three.js alone is slightly over the default 500 kB warning limit.
    chunkSizeWarningLimit: 600,
  },
});
