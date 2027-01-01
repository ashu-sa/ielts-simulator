import test from 'node:test';
import assert from 'node:assert/strict';

function makeStorage() {
  const store = new Map();
  return {
    get length() { return store.size; },
    key(i) { return [...store.keys()][i] ?? null; },
    getItem(k) { return store.has(k) ? store.get(k) : null; },
    setItem(k, v) { store.set(k, String(v)); },
    removeItem(k) { store.delete(k); },
    clear() { store.clear(); },
  };
}
globalThis.localStorage = makeStorage();
const storage = await import('../src/lib/storage.js');
const { MOCK_BREAK_SECONDS, mockNextPath, mockExamPath } = await import('../src/lib/mockFlow.js');

test('mock flow: break only between completed sections, skip when next section already started', () => {
  assert.equal(MOCK_BREAK_SECONDS, 120);
  const fresh = storage.startMock(19, 1, ['listening', 'reading', 'writing', 'speaking']);
  assert.equal(fresh.next, 'listening');
  assert.equal(mockNextPath(fresh), `/exam/listening/1?mock=${fresh.mockId}`);

  // One section completed, next section not started → mock-only break first.
  const started = {
    ...fresh,
    attempts: { listening: 'att_l' },
    next: 'reading',
  };
  assert.equal(mockNextPath(started), `/mock-break/${fresh.mockId}`);
  assert.equal(mockExamPath(started), `/exam/reading/1?mock=${fresh.mockId}`);

  // If the next section already has a saved in-progress session → resume it directly.
  storage.saveSession(19, 1, `reading@${fresh.mockId}`, { phase: 'exam', answers: { 1: 'x' } });
  assert.equal(mockNextPath(started), `/exam/reading/1?mock=${fresh.mockId}`);

  // Another book uses its own session namespace.
  assert.equal(mockNextPath({ ...started, book: 21 }), `/mock-break/${fresh.mockId}`);

  // Completed mock → report, never a break.
  assert.equal(mockNextPath({ ...fresh, next: 'complete' }), `/mock-report/${fresh.mockId}`);
});
