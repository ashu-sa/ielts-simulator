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
const { mockNextPath } = await import('../src/lib/mockFlow.js');

test('startMock with prefilled previous attempts skips done sections and points to the next one', () => {
  localStorage.clear();
  const m = storage.startMock(19, 1, ['listening', 'reading', 'writing', 'speaking'], {
    listening: 'att_l', reading: 'att_r',
  });
  assert.deepEqual(m.attempts, { listening: 'att_l', reading: 'att_r' });
  assert.equal(m.next, 'writing');
  assert.equal(mockNextPath(m), `/mock-break/${m.mockId}`);

  // Once the Writing session has been started, resume goes straight to it.
  storage.saveSession(19, 1, `writing@${m.mockId}`, { answers: {} });
  assert.equal(mockNextPath(m), `/exam/writing/1?mock=${m.mockId}`);
});

test('startMock with every section prefilled completes the mock and leads to the combined report', () => {
  localStorage.clear();
  const m = storage.startMock(19, 1, ['listening', 'reading', 'writing', 'speaking'], {
    listening: 'att_l', reading: 'att_r', writing: 'att_w', speaking: 'att_s',
  });
  assert.equal(m.next, 'complete');
  assert.equal(mockNextPath(m), `/mock-report/${m.mockId}`);
});

test('a fresh mock (or a subset mock) with no prefilled attempts starts directly and respects chosen sections', () => {
  localStorage.clear();
  const full = storage.startMock(19, 1, ['listening', 'reading', 'writing', 'speaking']);
  assert.deepEqual(full.attempts, {});
  assert.equal(full.next, 'listening');
  assert.equal(mockNextPath(full), `/exam/listening/1?mock=${full.mockId}`);

  const sub = storage.startMock(20, 2, ['reading', 'listening'], { reading: 'att_r' });
  assert.deepEqual(sub.sections, ['listening', 'reading']);
  assert.deepEqual(sub.attempts, { reading: 'att_r' });
  assert.equal(sub.next, 'listening');
  assert.equal(mockNextPath(sub), `/mock-break/${sub.mockId}`);
});

test('getLatestBySection ignores individual part attempts (only full sections count as done)', () => {
  localStorage.clear();
  storage.saveAttempt({ id: 'l1', book: 19, testId: 1, section: 'listening', scope: 'part', partNo: 1, raw: 8, total: 10, band: 7.0, date: '2027-01-01T00:00:00Z', results: [] });
  storage.saveAttempt({ id: 'rfull', book: 19, testId: 1, section: 'reading', raw: 30, total: 40, band: 7.0, date: '2027-01-02T00:00:00Z', results: [] });
  const latest = storage.getLatestBySection(19);
  assert.equal(latest[1].listening, undefined);
  assert.equal(latest[1].reading.id, 'rfull');
  assert.equal(storage.getLatestBySection(20)?.[1], undefined);
});
