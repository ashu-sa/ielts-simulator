import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getLatestBySection, startMock } from './storage.js';
import { mockNextPath } from './mockFlow.js';
import { SECTION_ORDER } from '../data/tests.js';

/**
 * Starts a full mock (all available sections of a test). If any of those
 * sections/chapters have been completed before in this Cambridge book, the
 * caller is shown a prompt to either skip the completed ones and continue with
 * the next chapter, view the combined report (if all are done), or retake all.
 */
export function useFullMockStart(book, getTest) {
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState(null);

  const requestFullMock = (testId) => {
    const test = getTest(testId);
    const available = test?.availableSections || SECTION_ORDER;
    const latest = getLatestBySection(book)[testId] || {};
    const previous = {};
    for (const s of available) {
      if (latest[s]) previous[s] = latest[s];
    }
    const remaining = available.filter((s) => !previous[s]);
    if (Object.keys(previous).length === 0) {
      const m = startMock(book, testId, available);
      navigate(mockNextPath(m));
      return;
    }
    setPrompt({ testId, available, previous, remaining, allDone: remaining.length === 0 });
  };

  const closePrompt = () => setPrompt(null);

  const skipDone = () => {
    if (!prompt) return;
    const prefill = Object.fromEntries(Object.entries(prompt.previous).map(([s, a]) => [s, a.id]));
    const m = startMock(book, prompt.testId, prompt.available, prefill);
    setPrompt(null);
    if (m.next === 'complete') navigate(`/mock-report/${m.mockId}`, { replace: true });
    else navigate(mockNextPath(m));
  };

  const retakeAll = () => {
    if (!prompt) return;
    const m = startMock(book, prompt.testId, prompt.available);
    setPrompt(null);
    navigate(mockNextPath(m), { replace: true });
  };

  return { prompt, requestFullMock, closePrompt, skipDone, retakeAll };
}
