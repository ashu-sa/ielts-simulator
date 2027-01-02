import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, CheckCircle2, KeyRound, Loader2, RefreshCw, Settings, Sparkles, TriangleAlert,
} from 'lucide-react';
import { formatDateTime } from '../lib/format.js';
import { getAiSettings } from '../lib/ai.js';

/**
 * Status / feedback banner for AI grading on Writing and Speaking results.
 * Shows configuration prompt, grading progress, errors with retry, or the
 * AI-graded badge + transcript once complete.
 */
export default function AiGradeBanner({ attempt, state, onRegrade }) {
  if (!attempt || (attempt.section !== 'writing' && attempt.section !== 'speaking')) return null;
  const section = attempt.section;
  const status = state?.status || 'idle';
  const settings = getAiSettings();
  const model = state?.ai?.model || attempt.ai?.model || settings.model;
  const isPart = attempt.scope === 'part' && attempt.partNo;
  const retakeLink = isPart ? `/part/${section}/${attempt.testId}/${attempt.partNo}` : `/exam/${section}/${attempt.testId}`;
  const sectionLabel = section === 'writing' ? 'Writing' : 'Speaking';

  if (status === 'disabled') {
    return (
      <div className="ai-banner ai-disabled">
        <span className="ai-banner-icon"><KeyRound size={19} /></span>
        <div className="ai-banner-main">
          <strong>AI grading is off</strong>
          <span>Add your OpenRouter API key in Settings to have an AI examiner grade your {sectionLabel} with criterion-by-criterion feedback. Your current {section === 'writing' ? 'offline estimate' : 'self-assessment'} is kept as a fallback.</span>
        </div>
        <Link to="/settings" className="btn btn-outline btn-sm"><Settings size={14} /> AI settings</Link>
      </div>
    );
  }

  if (status === 'idle') {
    if (section === 'speaking') {
      return (
        <div className="ai-banner ai-idle">
          <span className="ai-banner-icon"><Sparkles size={19} /></span>
          <div className="ai-banner-main">
            <strong>AI Speaking grading needs a recording</strong>
            <span>This attempt has no saved audio recording, so the AI examiner cannot listen to it. Retake Speaking and record at least one answer (Part 2 records automatically) to get an AI band.</span>
          </div>
          <Link to={retakeLink} className="btn btn-accent btn-sm">Retake &amp; record <ArrowRight size={14} /></Link>
        </div>
      );
    }
    return (
      <div className="ai-banner ai-idle">
        <span className="ai-banner-icon"><Sparkles size={19} /></span>
        <div className="ai-banner-main">
          <strong>Grade this Writing with AI</strong>
          <span>Send your answer{isPart && attempt.partNo === 1 ? ' and the Task 1 chart' : ''} to <code>{model}</code> on OpenRouter for an examiner-style band, four criterion scores and specific feedback. Your existing offline estimate is kept as a fallback.</span>
        </div>
        <button type="button" className="btn btn-accent btn-sm" onClick={() => onRegrade?.()}><Sparkles size={14} /> Grade with AI</button>
      </div>
    );
  }

  if (status === 'running' || status === 'pending') {
    return (
      <div className="ai-banner ai-running" role="status" aria-live="polite">
        <span className="ai-banner-icon"><Loader2 size={20} className="ai-spin" /></span>
        <div className="ai-banner-main">
          <strong>AI examiner is grading your {sectionLabel}…</strong>
          <span>
            {section === 'speaking'
              ? 'Listening to your recordings and scoring fluency, vocabulary, grammar and pronunciation — this can take 20–60 seconds.'
              : 'Scoring the four IELTS criteria against the official band descriptors — usually 10–30 seconds.'}
            {' '}Model: <code>{model}</code>
          </span>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    const message = state?.error || attempt.ai?.error || 'AI grading failed.';
    const audioProblem = section === 'speaking' && /recording|audio/i.test(message);
    return (
      <div className="ai-banner ai-error" role="alert">
        <span className="ai-banner-icon"><TriangleAlert size={20} /></span>
        <div className="ai-banner-main">
          <strong>AI grading failed</strong>
          <span>{message}</span>
          <small>{audioProblem ? 'Your self-assessment band is still shown.' : 'Your existing estimate is still shown until AI grading succeeds.'}</small>
        </div>
        <div className="ai-banner-actions">
          {audioProblem ? (
            <Link to={retakeLink} className="btn btn-accent btn-sm">Retake &amp; record <ArrowRight size={14} /></Link>
          ) : (
            <button type="button" className="btn btn-accent btn-sm" onClick={() => onRegrade?.()}><RefreshCw size={14} /> Retry AI grading</button>
          )}
          <Link to="/settings" className="btn btn-outline btn-sm"><Settings size={14} /> Settings</Link>
        </div>
      </div>
    );
  }

  if (status === 'done' && state?.ai) {
    const ai = state.ai;
    const audio = ai.audio;
    return (
      <div className="ai-banner ai-done">
        <span className="ai-banner-icon"><CheckCircle2 size={20} /></span>
        <div className="ai-banner-main">
          <strong>AI graded · Band {Number(ai.band).toFixed(1)} <small className="ai-model-pill">{ai.model}</small></strong>
          <span>
            {section === 'speaking'
              ? `Graded from ${audio?.recordings || 1} audio recording${(audio?.recordings || 1) === 1 ? '' : 's'}${audio?.seconds ? ` (~${Math.round(audio.seconds)}s)` : ''}${audio?.truncated ? ` · ${audio.skipped} recording(s) shortened/omitted for upload size` : ''} · Pronunciation, fluency and language assessed from your speech.`
              : 'Scored against the four official IELTS Writing criteria, including the Task 1 chart where applicable.'}
            {' '}· {formatDateTime(ai.gradedAt)} · <strong>AI practice estimate, not an official IELTS score.</strong>
          </span>
          {section === 'speaking' && ai.transcript && (
            <details className="ai-transcript">
              <summary>View AI transcript</summary>
              <p>{ai.transcript}</p>
            </details>
          )}
        </div>
        {section === 'writing' && (
          <div className="ai-banner-actions">
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onRegrade?.()}><RefreshCw size={14} /> Regrade</button>
          </div>
        )}
      </div>
    );
  }

  return null;
}
