import { useCallback, useEffect, useRef, useState } from 'react';
import { getAiSettings, gradeSimulatorAttempt, isAiConfigured } from './ai.js';
import { loadSpeakingAudio } from './speakingAudio.js';
import { updateSimulatorAttempt } from './simulatorStorage.js';
import { getSimulatorVideo } from '../data/speakingSimulator.js';

function stateFromAttempt(attempt) {
  if (!attempt) return { status: 'idle' };
  if (attempt.ai?.status === 'done') return { status: 'done', ai: attempt.ai };
  if (attempt.ai?.status === 'error') return { status: 'error', error: attempt.ai.error || 'AI grading failed.' };
  const settings = getAiSettings();
  if (!isAiConfigured(settings)) return { status: 'disabled' };
  return { status: attempt.aiRequested ? 'pending' : 'idle' };
}

/**
 * AI grading hook for Speaking Simulator results. Uses the separate simulator
 * attempt store and the candidate's VAD-captured audio (kept in IndexedDB for
 * replay/retry). Does not touch Cambridge book attempts.
 */
export function useSimulatorGrading(attempt, onUpdated) {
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
    const settings = getAiSettings();
    if (!isAiConfigured(settings)) {
      setState({ status: 'disabled' });
      return;
    }
    runningRef.current = true;
    setState({ status: 'running' });
    try {
      const video = getSimulatorVideo(a.videoId);
      if (!video) throw new Error('This simulator video was not found in the playlist data.');
      const audio = await loadSpeakingAudio(a.id);
      if (!audio.length) {
        throw new Error('No saved voice recordings were found for this session. Retake the speaking simulator and speak when the examiner pauses.');
      }
      const ai = await gradeSimulatorAttempt(video, a, audio, settings);
      const updated = updateSimulatorAttempt(a.id, (cur) => ({ ...cur, band: ai.band, ai, aiRequested: true }));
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
      const updated = updateSimulatorAttempt(a.id, (cur) => ({ ...cur, ai: errorAi }));
      if (updated) onUpdatedRef.current?.(updated);
      setState({ status: 'error', error: message });
    } finally {
      runningRef.current = false;
    }
  }, []);

  useEffect(() => {
    if (!attempt) return;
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
  }, [attempt?.id, attempt?.ai?.status, attempt?.aiRequested, run]);

  return { state, run };
}
