import React from 'react';
import { Link } from 'react-router-dom';
import { Clock3, ShieldCheck } from 'lucide-react';
import { formatClock } from '../lib/format.js';

export default function ExamTopBar({
  section,
  testId,
  secondsLeft,
  answered,
  total,
  onSubmit,
  submitLabel = 'Finish section',
  submitDisabled = false,
  timerHint,
  warnAt = 300,
}) {
  const urgent = secondsLeft <= warnAt;
  const critical = secondsLeft <= Math.min(60, warnAt);
  return (
    <header className="exam-topbar">
      <div className="exam-top-left">
        <Link to={`/test/${testId}`} className="exam-logo" title="Tests are locked while the timer runs">
          <span className="logo-mark small"><i /><i /><i /></span>
          <span className="exam-logo-text">
            <strong>IELTS Simulator</strong>
            <small>Test {testId} · {section}</small>
          </span>
        </Link>
      </div>
      <div className={`exam-timer ${urgent ? 'urgent' : ''} ${critical ? 'critical' : ''}`} aria-live="off">
        <Clock3 size={17} />
        <span className="timer-value">{formatClock(secondsLeft)}</span>
        <span className="timer-label">{timerHint || 'time remaining'}</span>
      </div>
      <div className="exam-top-right">
        {typeof total === 'number' && (
          <div className="exam-progress">
            <span><strong>{answered}</strong> / {total}</span>
            <small>answered</small>
          </div>
        )}
        {onSubmit ? (
          <button type="button" className="btn btn-light btn-sm" onClick={onSubmit} disabled={submitDisabled}>
            {submitLabel}
          </button>
        ) : (
          <span className="exam-lock-note"><ShieldCheck size={14} /> Exam mode</span>
        )}
      </div>
    </header>
  );
}
