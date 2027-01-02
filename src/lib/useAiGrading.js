import { useCallback, useEffect, useRef, useState } from 'react';
import { getTestByBook } from '../data/tests.js';
import { getAiSettings, gradeSpeakingAttempt, gradeWritingAttempt, isAiConfigured } from './ai.js';
import { deleteSpeakingAudio, loadSpeakingAudio } from './speakingAudio.js';
import { updateAttempt } from './storage.js';

function stateFromAttempt(attempt) {
  if (!attempt) return { status: 'idle' };
  if (attempt.section !== 'writing' && attempt.section !== 'speaking') return { status: 'idle' };
  if (attempt.ai?.status === 'done') return { status: 'done', ai: attempt.ai };
  if (attempt.ai?.status === 'error') return { status: 'error', error: attempt.ai.error || 'AI grading failed.' };
  const settings = getAiSettings();
  if (!isAiConfigured(settings)) return { status: 'disabled' };
  return { status: attempt.aiRequested ? 'pending' : 'idle' };
}

/**
 * Adds AI grading to a Writing or Speaking result page.
 * - Attempts saved while AI was configured carry `aiRequested: true` and are
 *   graded automatically on first open.
 * - Older attempts without `aiRequested` can be graded manually via `run()`.
 * - On success the attempt is patched with `ai` and its `band` is replaced by
 *   the AI band, so best bands / part aggregation / reports update everywhere.
 */
export function useAiGrading(attempt, onUpdated) {
  const [state, setState] = useState(() => stateFromAttempt(attempt));
  const attemptRef = useRef(attempt);
  attemptRef.current = attempt;
  const onUpdatedRef = useRef(onUpdated);
  onUpdatedRef.current = onUpdated;
  const runningRef = useRef(false);
  const autoStartedRef = useRef(null);

  const run = useCallback(async () => {
    const a = attemptRef.current;
    if (!a || runningRef.current) return;
    if (a.section !== 'writing' && a.section !== 'speaking') return;
    const settings = getAiSettings();
    if (!isAiConfigured(settings)) {
      setState({ status: 'disabled' });
      return;
    }
    runningRef.current = true;
    setState({ status: 'running' });
    try {
      const test = getTestByBook(a.book || 19, a.testId);
      if (!test) throw new Error('Test data was not found for this attempt.');
      let ai;
      if (a.section === 'writing') {
        ai = await gradeWritingAttempt(test, a, settings);
      } else {
        const audio = await loadSpeakingAudio(a.id);
        if (!audio.length) {
          throw new Error('No audio recording was saved for this attempt. Retake Speaking and record at least one answer to use AI grading.');
        }
        ai = await gradeSpeakingAttempt(test, a, audio, settings);
        deleteSpeakingAudio(a.id).catch(() => {});
      }
      const updated = updateAttempt(a.id, (cur) => ({ ...cur, band: ai.band, ai, aiRequested: true }));
      if (updated) {
        onUpdatedRef.current?.(updated);
        setState({ status: 'done', ai });
      }
    } catch (err) {
      const message = err?.message || String(err) || 'AI grading failed.';
      const errorAi = {
        status: 'error',
        provider: settings.provider || 'openrouter',
        model: settings.model,
        error: message,
        failedAt: new Date().toISOString(),
      };
      const updated = updateAttempt(a.id, (cur) => ({ ...cur, ai: errorAi }));
      if (updated) onUpdatedRef.current?.(updated);
      setState({ status: 'error', error: message });
    } finally {
      runningRef.current = false;
    }
  }, []);

  useEffect(() => {
    if (!attempt || (attempt.section !== 'writing' && attempt.section !== 'speaking')) return;
    if (attempt.ai?.status === 'done') {
      setState({ status: 'done', ai: attempt.ai });
      return;
    }
    if (attempt.ai?.status === 'error') {
      setState({ status: 'error', error: attempt.ai.error || 'AI grading failed.' });
      return;
    }
    const settings = getAiSettings();
    if (!isAiConfigured(settings)) {
      setState({ status: 'disabled' });
      return;
    }
    if (attempt.aiRequested && settings.auto !== false) {
      if (autoStartedRef.current !== attempt.id) {
        autoStartedRef.current = attempt.id;
        run();
      }
    } else {
      setState({ status: 'idle' });
    }
  }, [attempt?.id, attempt?.ai?.status, attempt?.aiRequested, attempt?.section, run]);

  return { state, run };
}
