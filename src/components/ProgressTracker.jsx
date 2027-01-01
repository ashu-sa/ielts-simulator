import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, Clock3, Headphones, Layers3, Mic, PenLine, Play, RotateCcw, Trash2, Trophy,
} from 'lucide-react';
import { SectionIcon } from './Icons.jsx';
import { SECTION_META, SECTION_ORDER, getTestByBook } from '../data/tests.js';
import { useBook } from '../context/BookContext.jsx';
import {
  discardMock, getAttempt, getMocks, listInProgressSessions, removeMock, removeSessionByKey,
} from '../lib/storage.js';
import { bandColor, formatDateTime, relativeDate } from '../lib/format.js';
import { overallBand } from '../lib/band.js';
import { mockNextPath } from '../lib/mockFlow.js';
import { attemptLabel, partUnitLabel } from '../lib/labels.js';

const SPEAKING_STAGE_LABEL = {
  part1: 'Part 1 interview',
  'part2-prep': 'Part 2 preparation minute',
  'part2-talk': 'Part 2 long turn',
  part3: 'Part 3 discussion',
  assessment: 'Self-assessment waiting',
};

function sessionTitle(session, test) {
  const base = attemptLabel({
    section: session.section,
    testId: session.testId,
    scope: session.partNo ? 'part' : undefined,
    partNo: session.partNo,
  });
  return base;
}

function sessionProgress(session, test) {
  const { section, partNo, data } = session;
  if (section === 'speaking') {
    if (session.partNo) {
      return `${SPEAKING_STAGE_LABEL[data.stage] || 'In progress'} · self-rated at the end`;
    }
    return `${SPEAKING_STAGE_LABEL[data.stage] || 'In progress'} · all three parts`;
  }
  if (section === 'writing') {
    const words = Object.values(data.responses || {}).reduce((sum, text) => sum + String(text || '').trim().split(/\s+/).filter(Boolean).length, 0);
    const taskNote = session.partNo ? '' : data.activeTask ? ` · Task ${data.activeTask}` : '';
    return `${words} word${words === 1 ? '' : 's'} written${taskNote}`;
  }
  // Listening / Reading
  const answered = Object.values(data.answers || {}).reduce((sum, val) => {
    const s = String(val ?? '').trim();
    if (!s) return sum;
    return sum + (s.includes(',') ? s.split(',').filter(Boolean).length : 1);
  }, 0);
  let total = 40;
  if (session.partNo && test) {
    if (section === 'listening') {
      total = 10;
    } else if (test?.reading?.groups?.length) {
      total = test.reading.groups.filter((g) => g.passage === session.partNo).reduce((sum, g) => sum + (g.to - g.from + 1), 0);
    } else {
      const p = test?.reading?.passages?.[session.partNo - 1];
      total = p ? (p.to - p.from + 1) : 40;
    }
  }
  if (section === 'listening' && data.phase === 'review') return 'Recordings finished · review period';
  if (data.deadline && data.deadline < Date.now()) return `Time is up · ${answered} of ${total} answered · open to submit`;
  return `${answered} of ${total} answered`;
}

function sessionResumeLink(session) {
  if (session.partNo) return `/part/${session.section}/${session.testId}/${session.partNo}`;
  return `/exam/${session.section}/${session.testId}`;
}

export default function ProgressTracker({ showCompleted = true, limitCompleted = 5 }) {
  const { book } = useBook();
  const [version, setVersion] = useState(0);
  const mocks = useMemo(() => getMocks(book), [version, book]);
  const sessions = useMemo(() => listInProgressSessions(book), [version, book]);

  const activeMocks = mocks.filter((m) => m.next !== 'complete');
  const completedMocks = mocks.filter((m) => m.next === 'complete');
  const shownCompleted = completedMocks.slice(0, limitCompleted);

  if (!activeMocks.length && !sessions.length && !(showCompleted && shownCompleted.length)) return null;

  const reload = () => setVersion((v) => v + 1);

  const discardSession = (session) => {
    const ok = window.confirm(`Discard the in-progress ${sessionTitle(session).toLowerCase()}? Your saved answers for it will be removed.`);
    if (!ok) return;
    removeSessionByKey(session.key);
    reload();
  };

  const discard = (mock) => {
    const ok = window.confirm('Discard this in-progress mock? Its completed sections stay in Results, but unfinished answers are removed.');
    if (!ok) return;
    discardMock(mock.mockId);
    reload();
  };

  const mockBand = (mock) => {
    const scores = {};
    for (const s of mock.sections) {
      const a = mock.attempts?.[s] ? getAttempt(mock.attempts[s]) : null;
      if (a) scores[s] = a.band;
    }
    return overallBand(scores);
  };

  return (
    <section className="panel progress-tracker">
      <div className="panel-head tracker-head">
        <div>
          <div className="eyebrow"><Layers3 size={14} /> Keep track</div>
          <h2>Started &amp; saved for later</h2>
        </div>
        <span className="tracker-count">{activeMocks.length + sessions.length} in progress</span>
      </div>

      {activeMocks.length > 0 && (
        <div className="tracker-group">
          <h3 className="tracker-subtitle"><Clock3 size={14} /> Mocks in progress</h3>
          <div className="tracker-list">
            {activeMocks.map((mock) => {
              const done = mock.sections.filter((s) => mock.attempts?.[s]).length;
              const next = mock.next;
              const isFull = mock.sections.length === 4;
              return (
                <div className="tracker-row mock" key={mock.mockId}>
                  <span className="tracker-icon mock"><Layers3 size={19} /></span>
                  <div className="tracker-main">
                    <strong>{isFull ? 'Full mock' : 'Part mock'} · Test {mock.testId}</strong>
                    <span className="tracker-sub">{mock.sections.map((s) => SECTION_META[s].label).join(' + ')}</span>
                    <small>{done} of {mock.sections.length} sections done · Next: {SECTION_META[next].label} · updated {relativeDate(mock.updatedAt || mock.startedAt)}</small>
                    <div className="tracker-dots" aria-hidden="true">
                      {mock.sections.map((s) => {
                        const a = mock.attempts?.[s] ? getAttempt(mock.attempts[s]) : null;
                        return (
                          <span key={s} className={`tracker-dot ${a ? 'done' : s === next ? 'next' : ''}`} title={SECTION_META[s].label}>
                            {a ? a.band.toFixed(1) : SECTION_META[s].label.slice(0, 1)}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <div className="tracker-actions">
                    <Link to={mockNextPath(mock)} className="btn btn-accent btn-sm"><Play size={13} fill="currentColor" /> Resume · {SECTION_META[next].label}</Link>
                    <button type="button" className="tracker-trash" onClick={() => discard(mock)} aria-label="Discard in-progress mock" title="Discard in-progress mock"><Trash2 size={15} /></button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {sessions.length > 0 && (
        <div className="tracker-group">
          <h3 className="tracker-subtitle"><RotateCcw size={14} /> Single sections &amp; parts in progress</h3>
          <div className="tracker-list">
            {sessions.map((session) => {
              const test = getTestByBook(book, session.testId);
              const Icon = SectionIcon[session.section] || BookOpen;
              const title = sessionTitle(session, test);
              return (
                <div className="tracker-row" key={session.key}>
                  <span className={`tracker-icon ${session.section}`}><Icon size={18} /></span>
                  <div className="tracker-main">
                    <strong>{title}</strong>
                    <span className="tracker-sub">{sessionProgress(session, test)}</span>
                    <small>Started {relativeDate(session.startedAt)} · last saved {relativeDate(session.updatedAt)}</small>
                  </div>
                  <div className="tracker-actions">
                    <Link to={sessionResumeLink(session)} className="btn btn-primary btn-sm"><Play size={13} fill="currentColor" /> Resume</Link>
                    <button type="button" className="tracker-trash" onClick={() => discardSession(session)} aria-label="Discard in-progress session" title="Discard in-progress session"><Trash2 size={15} /></button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {showCompleted && shownCompleted.length > 0 && (
        <div className="tracker-group completed">
          <h3 className="tracker-subtitle"><Trophy size={14} /> Completed mocks</h3>
          <div className="tracker-completed-list">
            {shownCompleted.map((mock) => {
              const band = mockBand(mock);
              const isFull = mock.sections.length === 4;
              return (
                <div className="tracker-completed-row" key={mock.mockId}>
                  <span className="tracker-completed-icon"><Trophy size={15} /></span>
                  <div className="tracker-completed-main">
                    <strong>{isFull ? 'Full mock' : 'Part mock'} · Test {mock.testId}</strong>
                    <small>{mock.sections.map((s) => SECTION_META[s].label).join(' + ')} · {formatDateTime(mock.updatedAt || mock.startedAt)}</small>
                  </div>
                  <span className="tracker-completed-band" style={{ color: band == null ? undefined : bandColor(band) }}>{band == null ? '—' : band.toFixed(1)}</span>
                  <Link to={`/mock-report/${mock.mockId}`} className="btn btn-outline btn-sm">Report <ArrowRight size={13} /></Link>
                  <button type="button" className="tracker-trash" onClick={() => { removeMock(mock.mockId); reload(); }} aria-label="Remove completed mock from tracker" title="Remove report from tracker (attempt history stays)"><Trash2 size={14} /></button>
                </div>
              );
            })}
          </div>
          {completedMocks.length > shownCompleted.length && (
            <Link to="/part-mocks" className="tracker-more">View all {completedMocks.length} completed mocks <ArrowRight size={13} /></Link>
          )}
        </div>
      )}
    </section>
  );
}
