import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3, Headphones, Mic, PenLine, Sparkles, Trash2, TriangleAlert } from 'lucide-react';
import BandRing from '../components/BandRing.jsx';
import Modal from '../components/Modal.jsx';
import { SectionIcon } from '../components/Icons.jsx';
import { SECTION_META, SECTION_ORDER, getTestByBook } from '../data/tests.js';
import { deleteAttempt, getAttempt, getMockById, removeMock } from '../lib/storage.js';
import { mockNextPath } from '../lib/mockFlow.js';
import { bandColor, formatDate } from '../lib/format.js';
import { getBandDescriptor, overallBand } from '../lib/band.js';

export default function MockReport() {
  const { mockId } = useParams();
  const navigate = useNavigate();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const mock = useMemo(() => getMockById(mockId), [mockId]);
  const test = mock ? getTestByBook(mock.book || 19, mock.testId) : null;
  const sections = useMemo(() => {
    const chosen = Array.isArray(mock?.sections) ? SECTION_ORDER.filter((s) => mock.sections.includes(s)) : SECTION_ORDER;
    return chosen.length ? chosen : SECTION_ORDER;
  }, [mock]);
  const attempts = useMemo(() => {
    if (!mock) return {};
    const out = {};
    for (const s of SECTION_ORDER) {
      const id = mock.attempts?.[s];
      if (id) out[s] = getAttempt(id);
    }
    return out;
  }, [mock]);
  const isFull = sections.length === SECTION_ORDER.length;

  if (!mock || !test) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><Clock3 size={26} /></div>
        <h2>No mock report found</h2>
        <p>Start a mock test from any test page or the Part mocks hub. Your report appears here once every selected section is complete.</p>
        <Link to="/part-mocks" className="btn btn-primary">Open Part mocks</Link>
      </div>
    );
  }

  const completeCount = sections.filter((s) => attempts[s]).length;
  const complete = completeCount === sections.length && mock.next === 'complete';
  const handleDeleteMock = () => {
    const ids = Object.values(mock.attempts || {}).filter(Boolean);
    ids.forEach((id) => deleteAttempt(id));
    removeMock(mock.mockId);
    setDeleteOpen(false);
    navigate('/results', { replace: true });
  };
  const scores = {};
  for (const s of sections) if (attempts[s]) scores[s] = attempts[s].band;
  const overall = complete ? overallBand(scores) : null;

  if (!complete) {
    const next = mock.next !== 'complete' ? mock.next : sections.find((s) => !attempts[s]);
    return (
      <div className="empty-state">
        <div className="empty-icon"><Clock3 size={26} /></div>
        <h2>Your {isFull ? 'full ' : ''}mock is still in progress</h2>
        <p>{completeCount} of {sections.length} sections complete. {next ? `Next up: ${SECTION_META[next].label}.` : ''}</p>
        {next && <Link to={mockNextPath(mock)} className="btn btn-accent">Sticky-note break → {SECTION_META[next].label} <ArrowRight size={16} /></Link>}
        <Link to={`/test/${mock.testId}`} className="btn btn-outline">Back to Test {mock.testId}</Link>
      </div>
    );
  }

  return (
    <div className="mock-report-page">
      <div className="result-topline">
        <Link to="/results" className="back-link"><ArrowLeft size={15} /> All results</Link>
        <div className="result-topline-actions">
          <span className="result-section-chip"><Sparkles size={14} /> {isFull ? 'Full mock report' : 'Part mock report'} · Test {mock.testId}</span>
          <button type="button" className="result-delete-btn" onClick={() => setDeleteOpen(true)}><Trash2 size={14} /> Delete mock results</button>
        </div>
      </div>

      <section className="mock-hero">
        <div className="mock-hero-copy">
          <div className="eyebrow">Cambridge IELTS {mock.book || 19} Academic · {isFull ? 'Full mock' : `${sections.length}-section part mock`}</div>
          <h1>Test {mock.testId} is in the books.</h1>
          <p>{isFull
            ? 'All four sections completed under exam conditions. Here is how your skills compare — and where the next half-band is hiding.'
            : `You completed ${sections.map((s) => SECTION_META[s].label).join(', ')} under exam conditions. Your ${sections.length === 1 ? 'band comes from this single section' : 'overall band is the average of the sections you chose'}.`}</p>
          <div className="mock-hero-meta">
            <span><CheckCircle2 size={15} /> {sections.length} of {sections.length} sections complete</span>
            <span><Clock3 size={15} /> Started {formatDate(mock.startedAt)}</span>
            <span><Sparkles size={15} /> {getBandDescriptor(overall)}</span>
          </div>
          <div className="hero-actions">
            <Link to={`/test/${mock.testId}`} className="btn btn-ghost-dark"><ArrowLeft size={16} /> Back to Test {mock.testId}</Link>
            <Link to="/part-mocks" className="btn btn-light">Build another mock <ArrowRight size={16} /></Link>
          </div>
        </div>
        <div className="mock-ring-wrap">
          <BandRing value={overall} size={224} stroke={13} label={sections.length === 1 ? 'section band' : 'overall band'} sublabel={isFull ? 'average of four skills' : sections.length === 1 ? SECTION_META[sections[0]].label : `average of ${sections.length} sections`} color="var(--accent)" track="rgba(255,255,255,.13)" />
          <span className="ring-caption">Rounded to the nearest 0.5</span>
        </div>
      </section>

      <div className={`mock-section-grid cols-${sections.length}`}>
        {sections.map((s) => {
          const a = attempts[s];
          const meta = SECTION_META[s];
          const Icon = SectionIcon[s];
          const aiDone = a.ai?.status === 'done' && a.ai.kind === s;
          const t1Band = aiDone && s === 'writing' ? a.ai.tasks?.[1]?.band : a.writing?.evaluation?.tasks?.[1]?.band;
          const t2Band = aiDone && s === 'writing' ? a.ai.tasks?.[2]?.band : a.writing?.evaluation?.tasks?.[2]?.band;
          const extra = s === 'listening' || s === 'reading'
            ? `${a.raw} / ${a.total} correct${aiDone ? ' · AI graded' : ''}`
            : s === 'writing'
              ? `Task 1 ${Number(t1Band).toFixed(1)} · Task 2 ${Number(t2Band).toFixed(1)}${aiDone ? ' · AI graded' : ''}`
              : aiDone ? 'AI graded · 4 criteria' : 'Self-assessed · 4 criteria';
          return (
            <Link to={`/result/${a.id}`} className="mock-skill-card" key={s}>
              <div className="mock-skill-top">
                <span className="mock-skill-icon"><Icon size={20} /></span>
                <div><div className="eyebrow">{meta.label}</div><h3>{a.band.toFixed(1)} <small>band</small></h3></div>
              </div>
              <div className="bar-track"><div className="bar-fill" style={{ width: `${(a.band / 9) * 100}%`, background: bandColor(a.band) }} /></div>
              <div className="mock-skill-foot"><span>{extra}</span><span className="mock-link">Review <ArrowRight size={14} /></span></div>
            </Link>
          );
        })}
      </div>

      <div className="mock-summary-grid">
        <section className="panel">
          <div className="eyebrow">Score profile</div>
          <h2>Where to win your next half-band</h2>
          <div className="profile-list">
            {sections.map((s) => (
              <div className="profile-row" key={s}>
                <span className="profile-label">{SECTION_META[s].label}</span>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${(attempts[s].band / 9) * 100}%`, background: bandColor(attempts[s].band) }} /></div>
                <strong>{attempts[s].band.toFixed(1)}</strong>
              </div>
            ))}
          </div>
          {(() => {
            const sorted = [...sections].sort((a, b) => attempts[a].band - attempts[b].band);
            const weakest = sorted[0];
            return (
              <div className="mock-advice">
                <TargetIcon />
                <div>
                  <strong>Start with {SECTION_META[weakest].label}</strong>
                  <p>It is currently your lowest section at Band {attempts[weakest].band.toFixed(1)}. A 0.5 improvement here has the biggest effect on your overall score. Open its result, review every wrong answer, then retake just that section.</p>
                </div>
              </div>
            );
          })()}
        </section>
        <section className="panel mock-disclaimer">
          <div className="eyebrow">Good to know</div>
          <h2>About these bands</h2>
          <ul>
            {(sections.includes('listening') || sections.includes('reading')) && (
              <li><strong>Listening &amp; Reading:</strong> scored automatically against the official Cambridge IELTS {mock.book || 19} answer keys and converted with standard IELTS Academic band tables.</li>
            )}
            {sections.includes('writing') && (
              <li><strong>Writing:</strong> an offline estimate based on task coverage, length, organisation, vocabulary and grammar patterns — not an examiner’s judgement. Read the official sample answer and examiner comments for each task.</li>
            )}
            {sections.includes('speaking') && (
              <li><strong>Speaking:</strong> your own rating against the four IELTS criteria. The average is rounded to the nearest 0.5.</li>
            )}
            <li><strong>{isFull ? 'Overall' : 'Part-mock band'}:</strong> the mean of the {isFull ? 'four section bands' : sections.length === 1 ? 'section band (no averaging needed)' : `${sections.length} selected section bands`}, rounded to the nearest 0.5.</li>
          </ul>
          <Link to="/resources" className="btn btn-outline btn-sm">Band tables &amp; study resources <ArrowRight size={15} /></Link>
        </section>
      </div>

      <Modal
        open={deleteOpen}
        title="Delete this mock’s results?"
        onClose={() => setDeleteOpen(false)}
        footer={(
          <>
            <button type="button" className="btn btn-outline" onClick={() => setDeleteOpen(false)}>Cancel</button>
            <button type="button" className="btn btn-danger" onClick={handleDeleteMock}><Trash2 size={15} /> Delete mock results</button>
          </>
        )}
      >
        <p className="modal-lead">This permanently deletes all {sections.length} section result{sections.length === 1 ? '' : 's'} in this mock report and removes the mock from the progress tracker. Best bands update accordingly.</p>
        <p className="modal-warn"><TriangleAlert size={15} /> This cannot be undone. Your other results and Cambridge books are not affected.</p>
      </Modal>
    </div>
  );
}

function TargetIcon() {
  return (
    <span className="mock-advice-icon">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill="currentColor" /></svg>
    </span>
  );
}
