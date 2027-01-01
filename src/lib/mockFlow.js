import { loadSession } from './storage.js';

// Extra sticky-note break between sections of a full mock or part mock.
// This does NOT exist in the real IELTS exam — it is mock-practice only.
export const MOCK_BREAK_SECONDS = 120;

export function mockExamPath(mock) {
  return `/exam/${mock.next}/${mock.testId}?mock=${mock.mockId}`;
}

/**
 * Where a "Continue / Resume" action for an in-progress mock should go:
 *  - no completed sections yet, or the next section was already started
 *    (it has a saved in-progress session) → straight to that section;
 *  - at least one section completed and the next one has not been started →
 *    the mock-only 2-minute sticky-note break first.
 */
export function mockNextPath(mock) {
  if (!mock) return '/part-mocks';
  if (mock.next === 'complete') return `/mock-report/${mock.mockId}`;
  const book = Number(mock.book) || 19;
  const completed = Object.values(mock.attempts || {}).filter(Boolean).length;
  const nextStarted = Boolean(loadSession(book, mock.testId, `${mock.next}@${mock.mockId}`));
  if (completed > 0 && !nextStarted) return `/mock-break/${mock.mockId}`;
  return mockExamPath(mock);
}
