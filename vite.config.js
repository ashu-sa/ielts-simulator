import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
// The workflow sets APP_BUILD_ID so the deployed web bundle and the OTA manifest
// share the same identifier. Local builds get a unique throwaway id.
const buildId = process.env.APP_BUILD_ID || `local-${pkg.version}-${Date.now().toString(36)}`;

export default defineConfig({
  plugins: [react()],
  // Relative base lets one production build work both on GitHub Pages
  // (https://<user>.github.io/ielts-simulator/) and in the Capacitor WebView
  // (https://localhost/). Hash routing keeps the document path unchanged.
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __APP_BUILD_ID__: JSON.stringify(buildId),
  },
  server: { host: '0.0.0.0', port: 5173 },
  build: { chunkSizeWarningLimit: 1200 },
});
