import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { tanstackRouter } from '@tanstack/router-plugin/vite';

export const SITE_ORIGIN = 'https://scardinoandrea.github.io';
export const BASE = '/ember-to-react/';
const ASSETS = `${SITE_ORIGIN}${BASE}assets/`;

/** Path-scoped meta CSP (architecture 7.3), injected only into production HTML. */
export const CSP = [
  "default-src 'none'",
  `script-src ${ASSETS}`,
  `style-src ${ASSETS}`,
  `font-src ${ASSETS}fonts/`,
  `img-src ${ASSETS}`,
  `connect-src ${ASSETS}`,
  "base-uri 'none'",
  "form-action 'none'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

function securityHeadPlugin(): Plugin {
  return {
    name: 'e2r-security-head',
    apply: 'build',
    transformIndexHtml(html) {
      const sha = (process.env.BUILD_SHA ?? 'local').replace(/[^a-z0-9]/gi, '').slice(0, 40);
      // CSP must be the first child of <head> on every HTML file.
      return html.replace(
        '<head>',
        `<head>\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />\n    <meta name="build-sha" content="${sha}" />`,
      );
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  base: BASE,
  plugins: [
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    react(),
    securityHeadPlugin(),
  ],
  build: {
    outDir: isSsrBuild ? 'dist-ssr' : 'dist',
    emptyOutDir: true,
    manifest: !isSsrBuild,
    target: 'es2022',
    modulePreload: { polyfill: false },
    assetsInlineLimit: 0,
  },
}));
