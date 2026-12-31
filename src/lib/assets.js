import { Capacitor } from '@capacitor/core';

// True inside the Android/iOS Capacitor shell, false in a normal browser.
// Guarded so unit tests can import data modules directly in Node.
export const IS_NATIVE =
  typeof window !== 'undefined' && typeof Capacitor?.isNativePlatform === 'function'
    ? Capacitor.isNativePlatform()
    : false;

const BASE = import.meta.env?.BASE_URL || '/';

/**
 * Resolve a file from `public/` so the same build works:
 *  - on GitHub Pages under a sub-path (relative base `./`),
 *  - in the Vite dev server at the root,
 *  - inside the Capacitor app, including after an over-the-air web update.
 *
 * In the app, media is loaded from `/__bundled/...`. The native RouteProcessor
 * (MainActivity.java) serves the file from the active live-update bundle when
 * it contains one, otherwise from the audio/papers/images bundled in the APK.
 * That keeps OTA update bundles small and keeps the app fully offline.
 */
export function assetUrl(path) {
  const clean = String(path || '').replace(/^\/+/, '');
  if (IS_NATIVE) {
    return `/__bundled/${clean}`;
  }
  return `${BASE}${clean}`;
}
