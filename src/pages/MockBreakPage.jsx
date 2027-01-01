import React, { useCallback, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Clock3, Hourglass, Layers3 } from 'lucide-react';
import IntroStickyNotes from '../components/StickyNotes.jsx';
import { SECTION_META, getTestByBook } from '../data/tests.js';
import { getMockById } from '../lib/storage.js';
import { MOCK_BREAK_SECONDS, mockExamPath } from '../lib/mockFlow.js';
import { useCountdown } from '../lib/hooks.js';
import { formatClock } from '../lib/format.js';

const SECTION_TONE = { listening: 'forest', reading: 'paper', writing: 'coral', speaking: 'sky' };

/**
 * Mock-only break between sections of a full mock or part mock.
 * Gives extra time (2 minutes by default) to skim the sticky notes for the
 * upcoming section. This does not exist in the real IELTS exam.
 */
export default function MockBreakPage() {
  const { mockId } = useParams();
  const navigate = useNavigate();
  const mock = useMemo(() => getMockById(mockId), [mockId]);
  const [deadline] = useState(() => Date.now() + MOCK_BREAK_SECONDS * 1000);
  const active = Boolean(mock && mock.next !== 'complete');
  const nextPath = active ? mockExamPath(mock) : null;
  const goNext = useCallback(() => {
    if (nextPath) navigate(nextPath, { replace: true });
  }, [navigate, nextPath]);
  const secondsLeft = useCountdown(deadline, goNext, active);

  if (!mock) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><Hourglass size={26} /></div>
        <h2>No mock found</h2>
        <p>This mock may have been deleted or was started in a different browser.</p>
        <Link to="/part-mocks" className="btn btn-primary">Open Part mocks</Link>
      </div>
    );
  }

  if (mock.next === 'complete') {
    return <Navigate to={`/mock-report/${mock.mockId}`} replace />;
  }

  const next = mock.next;
  const nextMeta = SECTION_META[next] || { label: next, durationLabel: '' };
  const test = getTestByBook(mock.book || 19, mock.testId);
  const isFull = mock.sections.length === 4;
  const tone = SECTION_TONE[next] || 'forest';
  const minutes = Math.round(MOCK_BREAK_SECONDS / 60);
  const elapsedPct = Math.max(0, Math.min(100, ((MOCK_BREAK_SECONDS - secondsLeft) / MOCK_BREAK_SECONDS) * 100));

  return (
    <div className={`intro-screen mock-break-screen tone-${tone}`}>
      <div className="intro-top">
        <Link to="/results" className="intro-back"><ArrowLeft size={16} /> Back to results</Link>
        <div className="intro-brand"><span className="logo-mark small"><i /><i /><i /></span> IELTS Simulator</div>
      </div>

      <div className="intro-card mock-break-card">
        <div className="intro-copy">
          <div className="eyebrow"><Hourglass size={14} /> Mock-only break · not in the real exam</div>
          <h1>Take a breath before {nextMeta.label}.</h1>
          <p className="intro-lead">
            In the real IELTS exam there is <strong>no break</strong>, no extra thinking time and no sticky-note preview between sections.
            This {minutes}-minute pause exists only in mock practice (full mock or part mock) so you can reset, skim the key sticky notes below and then move on to {nextMeta.label}.
          </p>
          <div className="mock-break-pills">
            <span><Clock3 size={15} /> Mock-only extra time: {minutes} min</span>
            <span><Layers3 size={15} /> {isFull ? 'Full mock' : 'Part mock'} · Test {mock.testId}</span>
            <span><BookOpen size={15} /> Next: {nextMeta.label}{nextMeta.durationLabel ? ` · ${nextMeta.durationLabel}` : ''}</span>
          </div>
          <div className="mock-break-timer-card">
            <div className="mock-break-timer-label">
              <Clock3 size={14} /> Extra time left <small>· mock practice only, not in the real exam</small>
            </div>
            <strong>{formatClock(secondsLeft)}</strong>
            <div
              className="mock-break-progress"
              role="progressbar"
              aria-label="Mock-only break time used"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(elapsedPct)}
            >
              <div className="mock-break-progress-fill" style={{ width: `${elapsedPct}%` }} />
            </div>
          </div>
          <div className="intro-actions">
            <button type="button" className="btn btn-accent btn-lg" onClick={goNext}>
              Move to {nextMeta.label} now <ArrowRight size={18} />
            </button>
            <Link to="/results" className="btn btn-ghost-dark">Back to results</Link>
          </div>
          <p className="mock-break-note">
            When the timer reaches 00:00 you move automatically to the {nextMeta.label} start screen. You still press Start there, and the real exam timer begins only then.
            Skim the sticky notes below — this extra time and these notes do not appear between sections in the normal IELTS exam.
          </p>
        </div>
        <div className="intro-art" aria-hidden="true">
          <div className="intro-art-orb"><Hourglass size={52} strokeWidth={1.5} /></div>
          <div className="intro-art-line">Mock-only extra time</div>
          <div className="intro-art-quote">“This break does not appear in the normal IELTS exam.”</div>
        </div>
      </div>

      {test && <IntroStickyNotes section={next} part={null} />}
      <p className="intro-foot">Cambridge IELTS {mock.book || 19} Academic · Mock-only sticky-note break · Not in the real exam</p>
    </div>
  );
}
