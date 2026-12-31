import { LiveUpdate } from '@capawesome/capacitor-live-update';
import { IS_NATIVE } from './assets.js';

// Published by the GitHub Pages workflow (see scripts/build-ota.mjs).
export const OTA_MANIFEST_URL = 'https://ashu-sa.github.io/ielts-simulator/ota/latest.json';
export const OTA_EVENT = 'ielts:ota-status';

export const APP_VERSION = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '0.0.0';
export const APP_BUILD_ID = typeof __APP_BUILD_ID__ !== 'undefined' ? __APP_BUILD_ID__ : 'local';

const RECHECK_AFTER_MS = 10 * 60 * 1000;

let state = {
  phase: IS_NATIVE ? 'starting' : 'web',
  message: '',
  progress: null,
  currentBundleId: null,
  nextBundleId: null,
  previousBundleId: null,
  rollback: false,
  manifest: null,
  error: null,
};
const listeners = new Set();

function setState(patch) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener(state));
}

export function getOtaState() {
  return state;
}

export function subscribeOta(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Handy for support / automated checks.
if (typeof window !== 'undefined') {
  window.__IELTS_OTA__ = () => state;
}

function errorText(error) {
  if (!error) return 'Unknown error';
  return String(error.message || error.errorMessage || error.code || error);
}

async function fetchManifest() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(`${OTA_MANIFEST_URL}?t=${Date.now()}`, {
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!data || typeof data.bundleId !== 'string' || !/^[A-Za-z0-9._-]+$/.test(data.bundleId)) {
      throw new Error('Invalid update manifest: bundleId');
    }
    if (typeof data.url !== 'string' || !data.url) throw new Error('Invalid update manifest: url');
    if (typeof data.checksum !== 'string' || !/^[0-9a-f]{64}$/i.test(data.checksum)) {
      throw new Error('Invalid update manifest: checksum');
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

let checking = false;
let lastCheckAt = 0;

async function checkForUpdate({ startup = false } = {}) {
  if (!IS_NATIVE || checking) return;
  checking = true;
  lastCheckAt = Date.now();
  try {
    const [cur, next] = await Promise.all([
      LiveUpdate.getCurrentBundle().catch(() => ({ bundleId: null })),
      LiveUpdate.getNextBundle().catch(() => ({ bundleId: null })),
    ]);
    const currentBundleId = cur?.bundleId ?? null;
    const nextBundleId = next?.bundleId ?? null;

    let manifest;
    try {
      manifest = await fetchManifest();
    } catch {
      // Offline or GitHub Pages unreachable: keep using the installed bundle.
      setState({
        phase: state.rollback ? 'rollback' : 'offline',
        currentBundleId,
        nextBundleId,
        message: '',
      });
      return;
    }

    let versionCode = null;
    try {
      versionCode = (await LiveUpdate.getVersionCode())?.versionCode ?? null;
    } catch {
      versionCode = null;
    }

    if (
      typeof manifest.nativeVersionCode === 'number' &&
      versionCode != null &&
      manifest.nativeVersionCode > versionCode
    ) {
      setState({
        phase: 'incompatible',
        manifest,
        currentBundleId,
        nextBundleId,
        message: 'A newer app version is needed for the latest update.',
        progress: null,
      });
      return;
    }

    if (manifest.bundleId === currentBundleId) {
      setState({
        phase: 'current',
        manifest,
        currentBundleId,
        nextBundleId,
        message: '',
        progress: null,
        error: null,
      });
      return;
    }

    if (manifest.bundleId === nextBundleId) {
      setState({
        phase: 'pending',
        manifest,
        currentBundleId,
        nextBundleId,
        message: 'Update downloaded — reopen the app to apply it.',
        progress: null,
      });
      return;
    }

    const existing = await LiveUpdate.getBundles().catch(() => ({ bundleIds: [] }));
    const alreadyDownloaded = (existing?.bundleIds || []).includes(manifest.bundleId);
    if (!alreadyDownloaded) {
      setState({
        phase: 'downloading',
        manifest,
        currentBundleId,
        nextBundleId,
        progress: 0,
        message: 'Downloading update…',
        error: null,
      });
      let handle = null;
      try {
        handle = await LiveUpdate.addListener('downloadBundleProgress', (event) => {
          if (event.bundleId !== manifest.bundleId) return;
          setState({
            phase: 'downloading',
            progress: Math.max(0, Math.min(100, Math.round((event.progress || 0) * 100))),
          });
        });
        await LiveUpdate.downloadBundle({
          bundleId: manifest.bundleId,
          url: new URL(manifest.url, OTA_MANIFEST_URL).href,
          checksum: manifest.checksum,
        });
      } catch (error) {
        if (error?.code !== 'BUNDLE_ALREADY_EXISTS') throw error;
      } finally {
        try {
          await handle?.remove?.();
        } catch {
          // Listener already gone.
        }
      }
    }

    await LiveUpdate.setNextBundle({ bundleId: manifest.bundleId });
    setState({
      phase: 'pending',
      manifest,
      currentBundleId,
      nextBundleId: manifest.bundleId,
      progress: null,
      error: null,
      message: 'Update downloaded — reopen the app to apply it.',
    });
  } catch (error) {
    setState({
      phase: 'error',
      progress: null,
      error: errorText(error),
      message: 'Update could not be installed. The app keeps working as it is.',
    });
  } finally {
    checking = false;
  }
}

let started = null;

/**
 * Called once when the app boots.
 *  1. ready() as early as possible so the plugin can confirm a live bundle is healthy
 *     (otherwise it rolls back to the bundle shipped in the APK).
 *  2. Compare the GitHub Pages update manifest with the bundle we are running.
 *  3. Download + verify a newer web bundle in the background and queue it for the
 *     next launch. It never interrupts an exam in progress.
 */
export function initLiveUpdates() {
  if (started) return started;
  if (!IS_NATIVE) {
    started = Promise.resolve();
    return started;
  }
  started = (async () => {
    let ready = null;
    try {
      ready = await LiveUpdate.ready();
    } catch (error) {
      setState({ phase: 'error', error: errorText(error) });
    }
    setState({
      currentBundleId: ready?.currentBundleId ?? null,
      previousBundleId: ready?.previousBundleId ?? null,
      nextBundleId: ready?.currentBundleId ?? null,
      rollback: Boolean(ready?.rollback),
      phase: ready?.rollback ? 'rollback' : 'current',
    });
    await checkForUpdate({ startup: true });

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && Date.now() - lastCheckAt > RECHECK_AFTER_MS) {
          checkForUpdate();
        }
      });
    }
  })();
  return started;
}

export { checkForUpdate };
