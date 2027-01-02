// Local persistence for attempts, drafts and the full-mock flow.

import { partBandEquivalent, rawToBand, roundHalf } from './band.js';
import { clearSpeakingAudio, deleteSpeakingAudio } from './speakingAudio.js';

const ATTEMPTS_KEY = 'ielts19.attempts.v1';
const MOCKS_KEY = 'ielts19.mocks.v1';
const MOCK_KEY = 'ielts19.mock.v1';
const SESSION_PREFIX = 'ielts19.session.v2.';
const LEGACY_SESSION_PREFIX = 'ielts19.session.v1.';
const DEFAULT_BOOK = 19;

const attemptBook = (a) => Number(a?.book) || DEFAULT_BOOK;
const mockBook = (m) => Number(m?.book) || DEFAULT_BOOK;
let legacyMigrated = false;

// Move sessions created before multi-book support into the Cambridge 19 namespace.
function migrateLegacySessions() {
  if (legacyMigrated) return;
  legacyMigrated = true;
  try {
    const moves = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key && key.startsWith(LEGACY_SESSION_PREFIX)) {
        const raw = localStorage.getItem(key);
        const nextKey = `${SESSION_PREFIX}19.${key.slice(LEGACY_SESSION_PREFIX.length)}`;
        moves.push([key, nextKey, raw]);
      }
    }
    for (const [oldKey, newKey, raw] of moves) {
      if (raw != null && localStorage.getItem(newKey) == null) {
        localStorage.setItem(newKey, raw);
        localStorage.removeItem(oldKey);
      }
    }
  } catch {
    // ignore
  }
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable or full; the app still works for this sitting.
  }
}

export function makeId(prefix = 'att') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

// ---------- Attempts ----------
export function getAttempts(book) {
  const list = readJson(ATTEMPTS_KEY, []);
  const arr = Array.isArray(list) ? list : [];
  if (book == null) return arr;
  return arr.filter((a) => attemptBook(a) === Number(book));
}

export function saveAttempt(attempt) {
  const saved = { ...attempt, book: Number(attempt.book) || DEFAULT_BOOK };
  const list = getAttempts();
  const next = [saved, ...list.filter((a) => a.id !== saved.id)].slice(0, 200);
  writeJson(ATTEMPTS_KEY, next);
  return saved;
}

export function getAttempt(id) {
  return getAttempts().find((a) => a.id === id) || null;
}

// Patch one attempt in place (used by AI grading to add the AI evaluation and
// updated band). Accepts an object or an updater function. Returns the saved
// attempt, or null when it no longer exists.
export function updateAttempt(id, patch) {
  if (!id) return null;
  const list = getAttempts();
  const idx = list.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  const current = list[idx];
  const next = typeof patch === 'function' ? patch(current) : { ...current, ...patch };
  if (!next || typeof next !== 'object') return null;
  const saved = { ...next, id: current.id, book: attemptBook(current) };
  list[idx] = saved;
  writeJson(ATTEMPTS_KEY, list);
  return saved;
}

const PART_TOTALS = { listening: 4, reading: 3, writing: 2, speaking: 3 };

// Combine the best part/passage/task attempts of one section into a single
// section result. Only used when every part has been completed.
function combinePartAttempts(section, parts) {
  if (!parts.length) return null;
  if (section === 'listening' || section === 'reading') {
    const raw = parts.reduce((sum, a) => sum + (Number(a.raw) || 0), 0);
    const total = parts.reduce((sum, a) => sum + (Number(a.total) || 0), 0);
    const band = total === 40 ? rawToBand(section, raw) : partBandEquivalent(section, raw, total);
    return { raw, total, band };
  }
  if (section === 'writing') {
    const t1 = parts.find((a) => Number(a.partNo) === 1);
    const t2 = parts.find((a) => Number(a.partNo) === 2);
    if (!t1 || !t2) return null;
    // Same weighting as a full Writing test: Task 1 × 1/3 + Task 2 × 2/3.
    return { raw: null, total: 2, band: roundHalf(Number(t1.band) * (1 / 3) + Number(t2.band) * (2 / 3)) };
  }
  if (section === 'speaking') {
    // Average of the parts, rounded to the nearest half band.
    return { raw: null, total: parts.length, band: roundHalf(parts.reduce((sum, a) => sum + Number(a.band), 0) / parts.length) };
  }
  return null;
}

// Best attempt per part/passage/task plus completion summaries for every
// test/section: { [testId]: { [section]: { parts: { [partNo]: attempt },
//   done, total, allDone, band, raw, totalRaw, date } } }.
export function getPartProgress(book) {
  const attempts = getAttempts(book);
  const out = {};
  for (const a of attempts) {
    if (a.scope !== 'part' || !a.partNo) continue;
    const total = PART_TOTALS[a.section];
    if (!total) continue;
    const partNo = Number(a.partNo);
    if (!Number.isInteger(partNo) || partNo < 1 || partNo > total) continue;
    if (!out[a.testId]) out[a.testId] = {};
    if (!out[a.testId][a.section]) {
      out[a.testId][a.section] = { parts: {}, done: 0, total, allDone: false, band: null, raw: null, totalRaw: null, date: null };
    }
    const entry = out[a.testId][a.section];
    const cur = entry.parts[partNo];
    if (!cur || a.band > cur.band || (a.band === cur.band && a.date > cur.date)) {
      entry.parts[partNo] = a;
    }
  }
  for (const testId of Object.keys(out)) {
    for (const section of Object.keys(out[testId])) {
      const entry = out[testId][section];
      const parts = Object.values(entry.parts).sort((a, b) => Number(a.partNo) - Number(b.partNo));
      entry.done = parts.length;
      entry.allDone = parts.length === entry.total;
      entry.date = parts.reduce((latest, a) => (a.date > latest ? a.date : latest), '');
      if (entry.allDone) {
        const combined = combinePartAttempts(section, parts);
        if (combined) {
          entry.band = combined.band;
          entry.raw = combined.raw;
          entry.totalRaw = combined.total;
        }
      }
    }
  }
  return out;
}

export function getBestBySection(book) {
  const attempts = getAttempts(book);
  const best = {};
  const consider = (a) => {
    if (!best[a.testId]) best[a.testId] = {};
    const cur = best[a.testId][a.section];
    if (!cur || a.band > cur.band || (a.band === cur.band && a.date > cur.date)) {
      best[a.testId][a.section] = a;
    }
  };
  for (const a of attempts) {
    // Individual part attempts are kept in their own part-best table; they
    // only become a section result when EVERY part has been completed
    // (combined below, flagged with fromParts: true).
    if (a.scope === 'part') continue;
    consider(a);
  }
  const partProgress = getPartProgress(book);
  for (const [testId, sections] of Object.entries(partProgress)) {
    for (const [section, entry] of Object.entries(sections)) {
      if (!entry.allDone || entry.band == null) continue;
      consider({
        id: `parts_${Number(book) || DEFAULT_BOOK}_${testId}_${section}`,
        book: Number(book) || DEFAULT_BOOK,
        testId: Number(testId),
        section,
        date: entry.date,
        raw: entry.raw,
        total: section === 'listening' || section === 'reading' ? entry.totalRaw : entry.total,
        band: entry.band,
        scope: 'section_from_parts',
        fromParts: true,
        autoSubmitted: false,
        mockId: null,
        readiness: null,
      });
    }
  }
  return best;
}

export function getLatestBySection(book) {
  const attempts = getAttempts(book);
  const latest = {};
  for (const a of attempts) {
    if (a.scope === 'part') continue;
    if (!latest[a.testId]) latest[a.testId] = {};
    if (!latest[a.testId][a.section] || a.date > latest[a.testId][a.section].date) {
      latest[a.testId][a.section] = a;
    }
  }
  return latest;
}

// Best single-part / passage / task / speaking-part attempt, keyed for the
// Part mocks hub and Test page chips: "<testId>.<section>.<partNo>".
export function getPartBest(book) {
  const attempts = getAttempts(book);
  const best = {};
  for (const a of attempts) {
    if (a.scope !== 'part' || !a.partNo) continue;
    const key = `${a.testId}.${a.section}.${a.partNo}`;
    const cur = best[key];
    if (!cur || a.band > cur.band || (a.band === cur.band && a.date > cur.date)) {
      best[key] = a;
    }
  }
  return best;
}

export function clearAllData() {
  try {
    const keys = Object.keys(localStorage).filter((k) => k.startsWith('ielts19.'));
    keys.forEach((k) => localStorage.removeItem(k));
  } catch {
    // ignore
  }
  clearSpeakingAudio().catch(() => {});
}

// ---------- In-progress section sessions ----------
// Full key: ielts19.session.v2.<book>.<testId>.<section>[.<pN|tN>][@<mockId>]
export function sessionKey(book, testId, section) {
  return `${SESSION_PREFIX}${Number(book) || DEFAULT_BOOK}.${testId}.${section}`;
}

export function loadSession(book, testId, section) {
  migrateLegacySessions();
  return readJson(sessionKey(book, testId, section), null);
}

export function saveSession(book, testId, section, data) {
  migrateLegacySessions();
  const key = sessionKey(book, testId, section);
  const prev = readJson(key, null);
  const now = Date.now();
  writeJson(key, {
    ...data,
    startedAt: data.startedAt ?? prev?.startedAt ?? now,
    updatedAt: now,
  });
}

export function clearSession(book, testId, section) {
  try {
    localStorage.removeItem(sessionKey(book, testId, section));
  } catch {
    // ignore
  }
}

export function removeSessionByKey(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

// Suffix after the prefix: "<book>.<testId>.<section>[.<pN|tN>][@<mockId>]".
export function parseSessionName(name) {
  const text = String(name);
  const at = text.indexOf('@');
  const mockId = at >= 0 ? text.slice(at + 1) : null;
  const left = at >= 0 ? text.slice(0, at) : text;
  const tokens = left.split('.');
  const book = Number(tokens[0]) || DEFAULT_BOOK;
  const testId = Number(tokens[1]);
  const section = tokens[2] || '';
  const suffix = tokens[3] || '';
  let partNo = null;
  if (suffix.startsWith('p') || suffix.startsWith('t')) {
    const n = Number(suffix.slice(1));
    if (Number.isInteger(n) && n > 0) partNo = n;
  }
  return { book, testId, section, partNo, mockId, base: tokens.slice(2).join('.') };
}

// Every standalone (non-mock) in-progress practice session for the selected
// Cambridge book, newest first. A session is kept until submitted, finished,
// or deliberately discarded.
export function listInProgressSessions(book) {
  migrateLegacySessions();
  const out = [];
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith(SESSION_PREFIX)) continue;
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      let data;
      try { data = JSON.parse(raw); } catch { continue; }
      if (!data || typeof data !== 'object') continue;
      const name = key.slice(SESSION_PREFIX.length);
      const parsed = parseSessionName(name);
      if (parsed.mockId) continue; // mock sessions are shown via the mocks tracker
      if (book != null && parsed.book !== Number(book)) continue;
      const fallbackTime = Date.now();
      out.push({
        key,
        name,
        ...parsed,
        data,
        startedAt: data.startedAt || data.updatedAt || fallbackTime,
        updatedAt: data.updatedAt || data.startedAt || fallbackTime,
      });
    }
  } catch {
    // localStorage unavailable
  }
  return out.sort((a, b) => b.updatedAt - a.updatedAt);
}

// ---------- Mock tests (full & custom part mocks) ----------
const MOCK_ORDER = ['listening', 'reading', 'writing', 'speaking'];

function normalizeMock(m) {
  if (!m || typeof m !== 'object') return null;
  const chosen = Array.isArray(m.sections) && m.sections.length
    ? MOCK_ORDER.filter((s) => m.sections.includes(s))
    : [...MOCK_ORDER];
  return {
    ...m,
    book: mockBook(m),
    sections: chosen.length ? chosen : [...MOCK_ORDER],
    attempts: m.attempts && typeof m.attempts === 'object' ? m.attempts : {},
  };
}

// All mocks ever started on this browser, newest activity first. Starting a new
// mock never deletes an older in-progress or completed one.
export function getMocks(book) {
  let list = readJson(MOCKS_KEY, null);
  if (!Array.isArray(list)) {
    const legacy = readJson(MOCK_KEY, null);
    list = legacy ? [legacy] : [];
    if (legacy) writeJson(MOCKS_KEY, list);
  }
  const sorted = list
    .map(normalizeMock)
    .filter(Boolean)
    .sort((a, b) => new Date(b.updatedAt || b.startedAt || 0) - new Date(a.updatedAt || a.startedAt || 0));
  if (book == null) return sorted;
  return sorted.filter((m) => m.book === Number(book));
}

// Most recently touched mock that is still in progress, for the selected book.
export function getMock(book) {
  return getMocks(book).find((m) => m.next !== 'complete') || null;
}

export function getActiveMockForTest(book, testId) {
  const id = Number(testId);
  return getMocks(book).find((m) => m.testId === id && m.next !== 'complete') || null;
}

export function startMock(book, testId, sections, prefilledAttempts = null) {
  const chosen = MOCK_ORDER.filter((s) => (!sections || sections.includes(s)));
  const selected = chosen.length ? chosen : [...MOCK_ORDER];
  const now = new Date().toISOString();
  // Optional: skip chapters already completed previously by pre-filling their
  // attempt IDs (used by the "skip done sections & continue" prompt).
  const attempts = {};
  if (prefilledAttempts && typeof prefilledAttempts === 'object') {
    for (const s of selected) {
      if (prefilledAttempts[s]) attempts[s] = prefilledAttempts[s];
    }
  }
  const mock = {
    mockId: makeId('mock'),
    book: Number(book) || DEFAULT_BOOK,
    testId: Number(testId),
    startedAt: now,
    updatedAt: now,
    sections: selected,
    next: selected.find((s) => !attempts[s]) || 'complete',
    attempts,
  };
  writeJson(MOCKS_KEY, [mock, ...getMocks()].slice(0, 60));
  return mock;
}

export function getMockById(mockId) {
  return getMocks().find((m) => m.mockId === mockId) || null;
}

function writeMocks(list) {
  writeJson(MOCKS_KEY, list.slice(0, 60));
}

export function updateMock(mock) {
  const next = getMocks().map((m) => (m.mockId === mock.mockId ? { ...mock, updatedAt: new Date().toISOString() } : m));
  writeMocks(next);
  return mock;
}

export function recordMockAttempt(mockId, section, attemptId) {
  const mocks = getMocks();
  const mock = mocks.find((m) => m.mockId === mockId);
  if (!mock) return null;
  const order = mock.sections;
  const updated = {
    ...mock,
    attempts: { ...mock.attempts, [section]: attemptId },
    updatedAt: new Date().toISOString(),
  };
  const next = order.find((s) => !updated.attempts[s]);
  updated.next = next || 'complete';
  writeMocks([updated, ...mocks.filter((m) => m.mockId !== mockId)]);
  return updated;
}

// Discard an in-progress mock and any mock-scoped section sessions. Completed
// attempt records remain in history.
export function discardMock(mockId) {
  writeMocks(getMocks().filter((m) => m.mockId !== mockId));
  try {
    const toRemove = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key && key.startsWith(SESSION_PREFIX) && key.endsWith(`@${mockId}`)) toRemove.push(key);
    }
    toRemove.forEach((k) => localStorage.removeItem(k));
  } catch {
    // ignore
  }
}

export function clearMock() {
  try {
    localStorage.removeItem(MOCK_KEY);
  } catch {
    // ignore
  }
}

// Remove a completed mock from the tracker and reports list (history attempts stay).
export function removeMock(mockId) {
  writeMocks(getMocks().filter((m) => m.mockId !== mockId));
}

// ---------- Deleting results ----------
function removeMockScopedSessions(mockId) {
  const suffix = `@${mockId}`;
  try {
    const keys = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key && key.startsWith(SESSION_PREFIX) && key.endsWith(suffix)) keys.push(key);
    }
    keys.forEach((key) => localStorage.removeItem(key));
  } catch {
    // ignore
  }
}

// When attempts are deleted, remove their links from mock records. A mock with
// no completed sections left is removed (along with its mock-scoped sessions);
// otherwise its next section becomes the first missing one.
function detachAttemptsFromMocks(removedIds) {
  if (!removedIds || removedIds.size === 0) return;
  const mocks = getMocks();
  let changed = false;
  const nextMocks = [];
  for (const mock of mocks) {
    const attempts = { ...(mock.attempts || {}) };
    let touched = false;
    for (const section of Object.keys(attempts)) {
      if (removedIds.has(attempts[section])) {
        delete attempts[section];
        touched = true;
      }
    }
    if (!touched) {
      nextMocks.push(mock);
      continue;
    }
    changed = true;
    if (Object.keys(attempts).length === 0) {
      removeMockScopedSessions(mock.mockId);
      continue;
    }
    const nextSection = mock.sections.find((section) => !attempts[section]) || 'complete';
    nextMocks.push({ ...mock, attempts, next: nextSection, updatedAt: new Date().toISOString() });
  }
  if (changed) writeMocks(nextMocks);
}

// Delete one completed attempt. Best bands, test-page chips, the progress
// tracker and any linked mock all update automatically (they are derived from
// the stored attempts/mocks). Returns true when the result existed.
export function deleteAttempt(id) {
  if (!id) return false;
  const list = getAttempts();
  if (!list.some((a) => a.id === id)) return false;
  writeJson(ATTEMPTS_KEY, list.filter((a) => a.id !== id));
  detachAttemptsFromMocks(new Set([id]));
  deleteSpeakingAudio(id).catch(() => {});
  return true;
}

// Delete every completed attempt for one Cambridge book, along with that
// book's mock records and mock-scoped sessions. Standalone in-progress sessions
// (not yet results) are kept, and other Cambridge books are untouched.
export function deleteAllAttemptsForBook(book) {
  const target = Number(book) || DEFAULT_BOOK;
  const list = getAttempts();
  const keep = list.filter((a) => attemptBook(a) !== target);
  const removedAttempts = list.length - keep.length;
  const removedIds = list.filter((a) => attemptBook(a) === target).map((a) => a.id);
  writeJson(ATTEMPTS_KEY, keep);
  removedIds.forEach((id) => { deleteSpeakingAudio(id).catch(() => {}); });
  const mocks = getMocks();
  const removedMocks = mocks.filter((m) => m.book === target);
  if (removedMocks.length) {
    writeMocks(mocks.filter((m) => m.book !== target));
    removedMocks.forEach((m) => removeMockScopedSessions(m.mockId));
  }
  return { attempts: removedAttempts, mocks: removedMocks.length };
}
