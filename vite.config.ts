import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      target: ['chrome100', 'firefox100', 'edge100', 'es2020'],
      cssTarget: ['chrome100', 'firefox100', 'edge100'],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
      fs: {
        deny: [
          '.env',
          '.env.*',
          '**/src/server/**',
          '**/server.ts',
          '**/server.cjs',
          '**/server.cjs.map',
          '**/firestore.rules',
          '**/firebase-blueprint.json',
          '**/firebase-applet-config.json',
        ],
      },
    },
  };
});
