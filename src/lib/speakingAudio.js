// Temporary local storage for Speaking recordings waiting to be AI-graded.
// Blobs stay in memory during the session and are mirrored to IndexedDB so a
// page reload after a failed/queued AI grading request can still retry.
// They are deleted as soon as AI grading succeeds (or the result is deleted).

const DB_NAME = 'ielts-simulator-audio';
const DB_VERSION = 1;
const STORE = 'recordings';
const mem = new Map();

function normalizeItems(items) {
  return (Array.isArray(items) ? items : [])
    .map((r, i) => ({
      ...(r && typeof r === 'object' ? r : {}),
      id: r?.id || `rec_${i}`,
      label: r?.label || `Recording ${i + 1}`,
      mimeType: r?.mimeType || r?.blob?.type || 'audio/webm',
      blob: r?.blob,
    }))
    .filter((r) => r.blob && typeof r.blob.size === 'number' && r.blob.size > 0);
}

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    let req;
    try {
      req = indexedDB.open(DB_NAME, DB_VERSION);
    } catch (err) {
      reject(err);
      return;
    }
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('IndexedDB open failed'));
  });
}

async function withStore(mode, fn) {
  const db = await openDb();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const store = tx.objectStore(STORE);
      let result;
      try {
        result = fn(store);
      } catch (err) {
        reject(err);
        return;
      }
      tx.oncomplete = () => resolve(result && typeof result === 'object' && 'result' in result ? result.result : result);
      tx.onerror = () => reject(tx.error || new Error('IndexedDB transaction failed'));
      tx.onabort = () => reject(tx.error || new Error('IndexedDB transaction aborted'));
    });
  } finally {
    try { db.close(); } catch { /* ignore */ }
  }
}

export function stashSpeakingAudio(attemptId, items) {
  if (!attemptId) return 0;
  const normalized = normalizeItems(items);
  if (normalized.length) mem.set(attemptId, normalized);
  return normalized.length;
}

export async function saveSpeakingAudio(attemptId, items) {
  if (!attemptId) return 0;
  const normalized = normalizeItems(items);
  if (!normalized.length) return 0;
  mem.set(attemptId, normalized);
  try {
    await withStore('readwrite', (store) => { store.put(normalized, attemptId); return null; });
  } catch {
    // Memory stash is still available for the current session.
  }
  return normalized.length;
}

export async function loadSpeakingAudio(attemptId) {
  if (!attemptId) return [];
  if (mem.has(attemptId)) return mem.get(attemptId);
  try {
    const value = await withStore('readonly', (store) => store.get(attemptId));
    if (Array.isArray(value) && value.length) {
      mem.set(attemptId, value);
      return value;
    }
  } catch {
    // fall through
  }
  return [];
}

export async function deleteSpeakingAudio(attemptId) {
  if (!attemptId) return;
  mem.delete(attemptId);
  try {
    await withStore('readwrite', (store) => { store.delete(attemptId); return null; });
  } catch {
    // ignore
  }
}

export async function clearSpeakingAudio() {
  mem.clear();
  try {
    await withStore('readwrite', (store) => { store.clear(); return null; });
  } catch {
    // ignore
  }
}
