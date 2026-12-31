import { App } from '@capacitor/app';
import { IS_NATIVE } from './assets.js';
import { closeTopOverlay } from './backHandlers.js';

/**
 * Handles the Android system back button / back gesture.
 *
 *  1. If a modal or zoom viewer is open, close it and stay on the current page.
 *  2. Otherwise go back one entry in the app's own history stack (React Router's
 *     hash history is also the WebView back-forward list).
 *  3. On the first screen (nothing left to go back to), send the app to the
 *     background instead of closing it, so the user keeps their place.
 *
 * Returns a cleanup function that removes the native listener.
 */
export async function registerNativeBackHandler() {
  if (!IS_NATIVE) return () => {};

  let listener = null;
  try {
    listener = await App.addListener('backButton', ({ canGoBack }) => {
      if (closeTopOverlay()) return;

      // React Router's hash history stores the entry index in history.state.idx.
      // (WebView.canGoBack() does not track same-document #/ hash navigations, so
      // it is only used as a fallback when no index is available.)
      const idx = window.history.state?.idx;
      const hasInAppHistory = typeof idx === 'number' ? idx > 0 : Boolean(canGoBack);

      if (hasInAppHistory) {
        window.history.back();
        return;
      }
      // On the very first entry: move the task to the background (do not finish).
      App.minimizeApp().catch(() => {});
    });
  } catch {
    return () => {};
  }

  return () => {
    try {
      listener?.remove?.();
    } catch {
      // Listener already removed.
    }
  };
}
