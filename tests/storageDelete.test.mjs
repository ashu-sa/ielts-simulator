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

const attempt = (id, book, section, band, date) => ({
  id, book, testId: 1, section, raw: 30, total: 40, band, date, results: [],
});

test('deleteAttempt removes one result, updates bests and linked mock, and keeps other books', () => {
  localStorage.clear();
  storage.saveAttempt(attempt('a1', 19, 'listening', 7, '2026-01-01T00:00:00Z'));
  storage.saveAttempt(attempt('a2', 19, 'reading', 7.5, '2026-01-02T00:00:00Z'));
  storage.saveAttempt(attempt('o1', 21, 'reading', 9, '2026-01-03T00:00:00Z'));
  const mock = storage.startMock(19, 1, ['listening', 'reading']);
  storage.recordMockAttempt(mock.mockId, 'listening', 'a1');
  storage.recordMockAttempt(mock.mockId, 'reading', 'a2');
  assert.equal(storage.getMockById(mock.mockId).next, 'complete');

  assert.equal(storage.deleteAttempt('missing'), false);
  assert.equal(storage.deleteAttempt('a1'), true);
  assert.deepEqual(storage.getAttempts(19).map((a) => a.id), ['a2']);
  assert.equal(storage.getBestBySection(19)[1].listening, undefined);
  assert.equal(storage.getBestBySection(19)[1].reading.id, 'a2');

  const after = storage.getMockById(mock.mockId);
  assert.deepEqual(after.attempts, { reading: 'a2' });
  assert.equal(after.next, 'listening');
  assert.equal(storage.getMock(19).mockId, mock.mockId);

  // Other Cambridge book untouched.
  assert.deepEqual(storage.getAttempts(21).map((a) => a.id), ['o1']);

  // Deleting the last linked section removes the now-empty mock record.
  assert.equal(storage.deleteAttempt('a2'), true);
  assert.equal(storage.getMockById(mock.mockId), null);
  assert.equal(storage.getAttempts(19).length, 0);
});

test('deleteAllAttemptsForBook clears one book and its mocks, keeping other books and standalone drafts', () => {
  localStorage.clear();
  storage.saveAttempt(attempt('b19a', 19, 'listening', 7, '2026-01-01T00:00:00Z'));
  storage.saveAttempt(attempt('b19b', 19, 'reading', 7.5, '2026-01-02T00:00:00Z'));
  storage.saveAttempt(attempt('b21', 21, 'reading', 8, '2026-01-03T00:00:00Z'));
  const mock = storage.startMock(19, 1, ['listening', 'reading']);
  storage.recordMockAttempt(mock.mockId, 'listening', 'b19a');
  storage.recordMockAttempt(mock.mockId, 'reading', 'b19b');
  storage.saveSession(19, 2, 'reading.p1', { answers: { 1: 'draft' } });
  storage.saveSession(19, 1, `reading@${mock.mockId}`, { answers: { 1: 'mock draft' } });
  storage.saveSession(21, 2, 'reading.p1', { answers: { 1: 'other book' } });

  const res = storage.deleteAllAttemptsForBook(19);
  assert.deepEqual(res, { attempts: 2, mocks: 1 });
  assert.equal(storage.getAttempts(19).length, 0);
  assert.deepEqual(storage.getAttempts(21).map((a) => a.id), ['b21']);
  assert.equal(storage.getMocks(19).length, 0);
  assert.equal(storage.getMocks(21).length, 0);

  // Standalone drafts survive in both books; the mock-scoped draft is removed.
  assert.deepEqual(storage.loadSession(19, 2, 'reading.p1').answers, { 1: 'draft' });
  assert.deepEqual(storage.loadSession(21, 2, 'reading.p1').answers, { 1: 'other book' });
  assert.equal(storage.loadSession(19, 1, `reading@${mock.mockId}`), null);
});
