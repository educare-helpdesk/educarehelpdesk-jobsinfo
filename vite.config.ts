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

  const stripModernGradientColorSpace = (css: string): string => {
    // Tailwind v4 emits `--tw-gradient-position: to right in oklab;` which Chrome < 111
    // (including Windows 7 Chrome 109 / Edge 109) rejects entirely, dropping the gradient.
    return css
      .replace(
        /(--tw-gradient-position\s*:\s*[^;{}]+?)\s+in\s+(?:oklab|oklch|lab|lch|srgb(?:-linear)?|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz(?:-d50|-d65)?|hsl|hwb)(?:\s+(?:shorter|longer|increasing|decreasing)\s+hue)?(?=\s*[;}])/gi,
        '$1'
      )
      .replace(
        /((?:linear|radial|conic)-gradient\([^;{}]*?)\s+in\s+(?:oklab|oklch|lab|lch|srgb(?:-linear)?|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz(?:-d50|-d65)?|hsl|hwb)(?:\s+(?:shorter|longer|increasing|decreasing)\s+hue)?(?=\s*,)/gi,
        '$1'
      );
  };

  const downlevelCss = (css: string, filename: string, minify: boolean): string => {
    const compatCss = stripModernGradientColorSpace(css);
    try {
      const result = lightningTransform({
        filename,
        code: Buffer.from(compatCss, 'utf8'),
        minify,
        targets: win7Targets,
      });
      return stripModernGradientColorSpace(result.code.toString());
    } catch {
      return compatCss;
    }
  };

  return {
    name: 'windows7-css-compat',
    enforce: 'post',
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
