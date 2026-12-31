// Lightweight stack of overlay close handlers (modals, zoom viewers).
// The Android hardware/gesture back button closes the topmost overlay first,
// then falls back to normal in-app history navigation.
const handlers = [];

export function pushBackHandler(handler) {
  if (typeof handler !== 'function') return () => {};
  handlers.push(handler);
  return () => {
    const index = handlers.lastIndexOf(handler);
    if (index >= 0) handlers.splice(index, 1);
  };
}

export function closeTopOverlay() {
  const handler = handlers.pop();
  if (!handler) return false;
  handler();
  return true;
}
