import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { transform as lightningTransform } from 'lightningcss';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

function firebaseAppletConfigVirtualPlugin(): Plugin {
  const virtualId = 'virtual:firebase-applet-config';
  const resolvedVirtualId = `\0${virtualId}`;
  const configPath = path.resolve(__dirname, 'firebase-applet-config.json');

  return {
    name: 'firebase-applet-config-virtual',
    enforce: 'pre',
    resolveId(source) {
      if (source === virtualId || /(?:^|\/)firebase-applet-config\.json(?:\?.*)?$/.test(source)) {
        return resolvedVirtualId;
      }
      return null;
    },
    load(id) {
      if (id === resolvedVirtualId) {
        const raw = fs.readFileSync(configPath, 'utf8');
        const parsed = JSON.parse(raw);
        return `export default ${JSON.stringify(parsed)};`;
      }
      return null;
    },
  };
}

function windows7CssCompatPlugin(): Plugin {
  const win7Targets = {
    chrome: 90 << 16,
    edge: 90 << 16,
    firefox: 90 << 16,
  };

  const downlevelCss = (css: string, filename: string, minify: boolean): string => {
    try {
      const result = lightningTransform({
        filename,
        code: Buffer.from(css, 'utf8'),
        minify,
        targets: win7Targets,
      });
      return result.code.toString();
    } catch {
      return css;
    }
  };

  return {
    name: 'windows7-css-compat',
    transform(code, id) {
      if (id.split('?')[0].endsWith('.css')) {
        return {
          code: downlevelCss(code, id, false),
          map: null,
        };
      }
      return null;
    },
    generateBundle(_, bundle) {
      for (const fileName of Object.keys(bundle)) {
        const asset = bundle[fileName];
        if (
          asset &&
          asset.type === 'asset' &&
          fileName.endsWith('.css') &&
          typeof asset.source === 'string'
        ) {
          asset.source = downlevelCss(asset.source, fileName, true);
        }
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      firebaseAppletConfigVirtualPlugin(),
      react(),
      tailwindcss(),
      windows7CssCompatPlugin(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      target: ['chrome90', 'firefox90', 'edge90', 'es2020'],
      cssTarget: ['chrome90', 'firefox90', 'edge90'],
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
