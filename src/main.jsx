import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import '@fontsource-variable/newsreader';
import './styles.css';
import App from './App.jsx';
import { initLiveUpdates } from './lib/ota.js';

// Fresh-start build (v1.0.1): clear any progress saved by earlier builds once.
// This removes previous Cambridge 19/20/21 attempts, mocks, drafts and sessions.
// After the marker is stored, new progress is saved normally.
try {
  const FRESH_START_KEY = 'ielts19.freshStart.v1';
  if (!localStorage.getItem(FRESH_START_KEY)) {
    Object.keys(localStorage)
      .filter((key) => key.startsWith('ielts19.'))
      .forEach((key) => localStorage.removeItem(key));
    localStorage.setItem(FRESH_START_KEY, 'cleared');
  }
} catch {
  // Storage unavailable — the app still works for this sitting.
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// Inside the Android app: confirm the active bundle is healthy, then quietly
// check GitHub Pages for a newer web bundle and queue it for the next launch.
initLiveUpdates();
