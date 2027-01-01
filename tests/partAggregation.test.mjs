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

const part = (id, section, partNo, raw, total, band, extra = {}) => ({
  id, book: 19, testId: 1, section, scope: 'part', partNo, raw, total, band,
  date: extra.date || '2027-01-01T00:00:00Z', results: [], partBreakdown: [], mockId: null, ...extra,
});

test('completing every part of a section contributes a combined section best (from parts)', () => {
  localStorage.clear();

  // Listening: 3 of 4 parts done → progress only, not a section band yet.
  storage.saveAttempt(part('l1', 'listening', 1, 8, 10, 7.0, { date: '2027-01-01T00:00:00Z' }));
  storage.saveAttempt(part('l2', 'listening', 2, 9, 10, 7.5, { date: '2027-01-02T00:00:00Z' }));
  storage.saveAttempt(part('l3', 'listening', 3, 7, 10, 6.5, { date: '2027-01-03T00:00:00Z' }));
  let progress = storage.getPartProgress(19)[1].listening;
  assert.equal(progress.done, 3);
  assert.equal(progress.allDone, false);
  assert.equal(storage.getBestBySection(19)[1]?.listening, undefined);

  // 4th part completes Listening: 8+9+7+6 = 30/40 → Band 7.0.
  storage.saveAttempt(part('l4', 'listening', 4, 6, 10, 6.0, { date: '2027-01-04T00:00:00Z' }));
  progress = storage.getPartProgress(19)[1].listening;
  assert.equal(progress.allDone, true);
  assert.equal(progress.band, 7.0);
  const listenBest = storage.getBestBySection(19)[1].listening;
  assert.equal(listenBest.fromParts, true);
  assert.equal(listenBest.band, 7.0);
  assert.equal(listenBest.raw, 30);
  assert.equal(listenBest.total, 40);

  // A better full-section attempt still wins over the parts-combined band.
  storage.saveAttempt({ id: 'full_l', book: 19, testId: 1, section: 'listening', raw: 35, total: 40, band: 8.0, date: '2027-01-05T00:00:00Z', results: [] });
  assert.equal(storage.getBestBySection(19)[1].listening.id, 'full_l');

  // Reading: 13 + 12 + 10 = 35/40 → Band 8.0.
  storage.saveAttempt(part('r1', 'reading', 1, 13, 13, 9.0));
  storage.saveAttempt(part('r2', 'reading', 2, 12, 13, 7.5));
  storage.saveAttempt(part('r3', 'reading', 3, 10, 14, 6.5));
  const readBest = storage.getBestBySection(19)[1].reading;
  assert.equal(readBest.fromParts, true);
  assert.equal(readBest.raw, 35);
  assert.equal(readBest.total, 40);
  assert.equal(readBest.band, 8.0);

  // Writing: Task 1 × 1/3 + Task 2 × 2/3 → 6.0/3 + 7.0×2/3 = 6.666… → 6.5.
  storage.saveAttempt(part('w1', 'writing', 1, null, 1, 6.0, { writing: { responses: {} } }));
  assert.equal(storage.getBestBySection(19)[1].writing, undefined);
  storage.saveAttempt(part('w2', 'writing', 2, null, 1, 7.0, { writing: { responses: {} } }));
  assert.equal(storage.getBestBySection(19)[1].writing.fromParts, true);
  assert.equal(storage.getBestBySection(19)[1].writing.band, 6.5);

  // Speaking: average of three part bands (6.5 + 7.0 + 7.5) / 3 = 7.0.
  storage.saveAttempt(part('s1', 'speaking', 1, null, 1, 6.5));
  storage.saveAttempt(part('s2', 'speaking', 2, null, 1, 7.0));
  storage.saveAttempt(part('s3', 'speaking', 3, null, 1, 7.5));
  assert.equal(storage.getBestBySection(19)[1].speaking.fromParts, true);
  assert.equal(storage.getBestBySection(19)[1].speaking.band, 7.0);

  // Other book unaffected and derived section results are not stored as attempts.
  assert.equal(storage.getBestBySection(21)?.[1], undefined);
  assert.equal(storage.getAttempts(19).some((a) => a.scope === 'section_from_parts'), false);
});
